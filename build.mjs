import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const runtime = await readFile('node_modules/three/build/three.min.js');
const digest = createHash('sha256').update(runtime).digest('hex');
if (digest !== '170c6789f43217c96b3170f4b42fafe135de7f7cd48497a4218f9757ee1d49fa') {
  throw new Error('Unexpected three@0.160.0 runtime');
}
await mkdir('site/vendor', {recursive:true});
await writeFile('site/vendor/three.min.js', runtime);
await writeFile('site/vendor/LICENSE-three.txt', await readFile('node_modules/three/LICENSE'));
