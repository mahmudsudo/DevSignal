const assert=require('node:assert/strict');
const {analyze}=require('./engine.js');
const result=analyze([{service:'api',message:'timeout',severity:'error'},{service:'api',message:'timeout',severity:'warn'},{service:'db',message:'down',severity:'critical'}]);
assert.equal(result[0].service,'db');
assert.equal(result[1].count,2);
assert.equal(result[1].severity,'error');
assert.deepEqual(analyze([]),[]);
assert.throws(()=>analyze([{}]));
console.log('All tests passed');
