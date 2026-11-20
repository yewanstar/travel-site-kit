import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
const result=spawnSync(process.execPath,[resolve('tools/node_modules/wrangler/bin/wrangler.js'),...process.argv.slice(2)],{stdio:'inherit',env:{...process.env,WRANGLER_SEND_METRICS:'false'}});process.exit(result.status??1);
