const assert=require('assert');
const {formatMarkdownTable,parseRows}=require('./app.js');
assert.strictEqual(formatMarkdownTable('Name,City\nAda,London'),'| Name | City   |\n| ---- | ------ |\n| Ada  | London |');
assert.deepStrictEqual(parseRows('| A | B |\n|---|---|\n| 1 | 2 |'),[['A','B'],['1','2']]);
assert.strictEqual(formatMarkdownTable(''), '');
assert.deepStrictEqual(parseRows('a\tb\n1\t2'),[['a','b'],['1','2']]);
console.log('All tests passed');
