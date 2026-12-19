// sha-256 de una bandera, para el campo "flag" de un ejercicio: node tools/hash.mjs "flag{...}"
import { createHash } from 'node:crypto';
console.log(createHash('sha256').update(process.argv[2].trim()).digest('hex'));
