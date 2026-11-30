import fs from 'node:fs';
import path from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const fortune = 'The screen opens the world; a face gives you a place in it.';

// The screen's reach turns into belonging when a nearby face enters the frame.
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), fortune, 'utf8');
