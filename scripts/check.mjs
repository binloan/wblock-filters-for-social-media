// Validate dist/*.txt: every rule parses as AdGuard syntax, scriptlets exist,
// no uBO-only leftovers, `$path` regex is Safari-safe. Exit 1 on any problem.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RuleParser } from '@adguard/agtree';
import { isValidScriptletRule } from '@adguard/scriptlets/validators';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');

const UBO_ONLY = [':has-text(', ':matches-path(', ':xpath(', ':min-text-length(', ':watch-attr(', '##+js(', '#@#+js('];
// Safari's content-blocker regex has no lookaround, backreferences or lazy/named groups.
const SAFARI_UNSAFE_REGEX = /\(\?[!=<:]|\\[1-9]|\(\?P?<|[*+?}]\?/;

// Approximation of wBlock/SafariConverterLib routing: extended CSS (#?#), scriptlets/JS (#%#),
// CSS injection (#$#) and `$path` rules go to the wBlock Scripts extension, which iOS does not
// run in Home Screen web apps. Plain `##` rules (incl. :has on Safari 16.4+) stay native.
export function needsExtension(rule) {
  return /#\?#|#%#|#\$#|#\$\?#/.test(rule) || rule.startsWith('[$path');
}

export function checkRule(rule) {
  const errs = [];
  for (const tok of UBO_ONLY) if (rule.includes(tok)) errs.push(`uBO-only syntax ${tok}`);
  try {
    RuleParser.parse(rule);
  } catch (e) {
    errs.push(`parse error: ${e.message}`);
  }
  const path = rule.match(/^\[\$path=\/(.*)\/\]/);
  if (path && SAFARI_UNSAFE_REGEX.test(path[1])) errs.push(`$path regex not Safari-safe: /${path[1]}/`);
  if (rule.includes('#%#//scriptlet(')) {
    if (!isValidScriptletRule(rule)) errs.push('invalid scriptlet rule');
    if (/'propsToMatch'/.test(rule)) errs.push("uBO keyword form 'propsToMatch' left in scriptlet args");
  }
  return errs;
}

function main() {
  const files = fs.readdirSync(DIST).filter((f) => f.endsWith('.txt'));
  if (!files.length) { console.error('dist/ has no lists; run build first'); process.exit(1); }
  let bad = 0;
  let rules = 0;
  const split = {}; // list -> [native, extension-only]
  for (const f of files) {
    for (const line of fs.readFileSync(path.join(DIST, f), 'utf8').split('\n')) {
      if (!line.trim() || line.startsWith('!')) continue;
      rules++;
      (split[f] ??= [0, 0])[needsExtension(line) ? 1 : 0]++;
      for (const e of checkRule(line)) { bad++; console.error(`${f}: ${e}\n    ${line.slice(0, 160)}`); }
    }
  }
  console.log(`${files.length} lists, ${rules} rules checked, ${bad} problem(s)`);
  console.log('Native (also in iOS Home Screen web apps) / extension-only (Safari tabs only):');
  for (const [f, [n, e]] of Object.entries(split)) console.log(`  ${f.padEnd(34)} ${n} / ${e}`);
  process.exit(bad ? 1 : 0);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
