'use strict';
function decodeText(bytes){const b=Buffer.isBuffer(bytes)?bytes:Buffer.from(bytes);if(b.length>=2&&b[0]===255&&b[1]===254)return b.subarray(2).toString('utf16le');if(b.length>=2&&b[0]===254&&b[1]===255){const flipped=Buffer.from(b.subarray(2));if(flipped.length%2)throw Error('Invalid UTF-16 length.');flipped.swap16();return flipped.toString('utf16le');}return new TextDecoder('utf-8',{fatal:true}).decode(b).replace(/^\uFEFF/,'');}
function readJSON(file){return JSON.parse(decodeText(require('node:fs').readFileSync(file)));}
module.exports={decodeText,readJSON};
