import { assert } from 'chai';
import { parse } from 'graphql';
import { collapseWhitespace, normalize } from './normalize';

function formatSource(source: string) {
  return JSON.stringify(source).replace(/\u00a0/g, '\\u00a0').replace(/\uFEFF/g, '\\uFEFF');
}

function assertKeys(first: string, second: string, expected: 'equal' | 'distinct') {
  const firstKey = normalize(first);
  const secondKey = normalize(second);
  assert(expected === 'equal' ? firstKey === secondKey : firstKey !== secondKey,
    'Expected ' + expected + ' normalized keys.' +
    '\n  First input   ' + formatSource(first) +
    '\n  First key     ' + formatSource(firstKey) +
    '\n  Second input  ' + formatSource(second) +
    '\n  Second key    ' + formatSource(secondKey));
}

describe('normalize', () => {
  const equivalent = [
    ['outer whitespace and commas', '{a}', '\r\n,\t{ a, }\n'],
    ['BOM between names', '{a b}', '\uFEFF{a\uFEFFb}'],
    ['arguments, variables, lists and directives',
      'query Q($x:Int!=1){f(xs:[$x])@skip(if:false)}',
      'query Q ( $ x : Int ! = 1 ) { f ( xs : [ $ x ] ) @ skip ( if : false ) }'],
    ['union members', 'union U=A|B', 'union U = A | B'],
    ['interfaces', 'type T implements A&B{x:Int}', 'type T implements A & B { x: Int }'],
    ['spacing before a spread', '{a...F}', '{a ...F}'],
    ['spacing after a spread', '{...F}', '{... F}'],
    ['inline fragment', '{...on T{a}}', '{... on T {a}}'],
    ['block string boundary blank lines', '{f(x:"""\nx\n""")}', '{f(x:"""\n\nx\n\n""")}'],
    ['empty and whitespace-only block strings', '{f(x:"""""")}', '{f(x:""" \t """)}'],
    ['block string line endings', '{f(x:"""a\nb""")}', '{f(x:"""a\r\nb""")}'],
    ['different comment text', '{a # first\nb}', '{a # second, with  spacing\n   b }'],
    ['comment at the end of the input', '{a}', '{a} # trailing'],
    ['block string common indentation', '{f(x:"""\n  a\n  b\n""")}', '{f(x:"""\n    a\n    b\n""")}'],
    ['common indentation with a whitespace-only interior line',
      '{f(x:"""\n    a\n \t\n    b""")}', '{f(x:"""\n  a\n\n  b""")}'],
  ];
  for (const end of ['\r', '\n', '\r\n']) {
    equivalent.push(['indentation after comment ending ' + JSON.stringify(end),
      '{a#note\nb}', '{a#note' + end + '  b}']);
  }

  for (const [label, a, b] of equivalent) {
    it('produces equal keys for ' + label, () => {
      assertKeys(a, b, 'equal');
    });
  }

  const distinct = [
    ['quote at the boundary between adjacent block strings',
      '{f(x:[' + '"""a"\n"""' + '"""b"""' + '])}',
      '{f(x:[' + '"""a"""' + '""""b"""' + '])}'],
    ['trailing space in a block string', '{f(x:"""x""")}', '{f(x:"""x """)}'],
    ['trailing tab in a block string', '{f(x:"""x""")}', '{f(x:"""x\t""")}'],
    ['separate field names', '{a b}', '{ab}'],
    ['commented-out argument',
      'query Orders { orders # only open orders\n(status: "open")\n{ id total } }',
      'query Orders { orders # only open orders (status: "open")\n{ id total } }'],
    ['comment before a block string', '{f(x:[#c\n"""hi"""#d\n])}', '{f(x:[#c"""hi"""#d\n])}'],
    ['comma inside a string', '{search(text:"New, York"){id}}', '{search(text:"New York"){id}}'],
    ['newline inside a block string', '{post(body:"""line one\nline two""")}', '{post(body:"""line one line two""")}'],
    ['space inside a block string', '{f(x: """hi""")}', '{f(x:""" hi""")}'],
    ['single-line block string contents', '{f(x:"""cat""")}', '{f(x:"""car""")}'],
    ['first line above an indented continuation', '{f(x:"""ax\n  z""")}', '{f(x:"""ay\n  z""")}'],
    ['field following a block string', '{f(x:"""hello""") a}', '{f(x:"""hello""") b}'],
    ['two literal quotes inside a block string', '{f(x:"""a""x y""")}', '{f(x:"""a""x  y""")}'],
    ['escaped triple quote followed by a literal quote', '{f(x:"""a\\""""x y""")}', '{f(x:"""a\\""""x  y""")}'],
    ['escaped quote inside a string', '{f(x:"a\\"x y")}', '{f(x:"a\\"x  y")}'],
    ['three empty strings versus one empty block string', '{f(x:["" "" ""])}', '{f(x:[""""""])}'],
  ];
  for (const [label, a, b] of distinct) {
    it('produces distinct keys for ' + label, () => {
      assertKeys(a, b, 'distinct');
    });
  }

  it('closes an ordinary string after an even run of backslashes', () => {
    const literal = '"' + '\\'.repeat(4) + '"';
    assertKeys('{f(x:' + literal + ') a}', '{f(x:' + literal + ')   a}', 'equal');
  });

  it('keeps an escaped triple quote inside a block string after two backslashes', () => {
    const prefix = '{f(x:"""' + '\\'.repeat(2) + '"""';
    assertKeys(prefix + 'x y""")}', prefix + 'x  y""")}', 'distinct');
  });

  const invalid = [
    '\u00a0{a}',
    ...['. . .', '. ..', '.. .'].map(dots => '{' + dots + 'F}'),
    ...['1 .25', '1. 25', '1 . 25'].map(number => '{f(x:' + number + ')}'),
  ];
  for (const malformed of invalid) {
    it('throws the same syntax error as parse for ' + formatSource(malformed), () => {
      let parseError: Error | undefined;
      try {
        parse(malformed);
      } catch (error) {
        parseError = error as Error;
      }
      assert.instanceOf(parseError, Error);
      assert.throws(() => normalize(malformed), parseError!.message);
    });
  }
});

describe('collapseWhitespace', () => {
  it('collapses whitespace and commas for graphql versions before 14.3', () => {
    assert.equal(collapseWhitespace('\n{ a,\n  b(x: "New,  York") }\n'), '{ a b(x: "New York") }');
  });
});
