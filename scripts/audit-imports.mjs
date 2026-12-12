import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const extensions = ['.ts', '.tsx', '.js', '.jsx', '.json', '.css'];
const sourceFile = name => ['.ts', '.tsx', '.js', '.jsx'].includes(path.posix.extname(name));

// This checkout uses quoted, static imports. Read source lines without loading
// the modules. Dynamic imports, exports and package internals are not audited.
function quotedValue(value) {
  const text = value.trimStart();
  const quote = text[0];
  if (quote !== '"' && quote !== "'") return null;
  const end = text.indexOf(quote, 1);
  return end > 1 ? text.slice(1, end) : null;
}

function fromValue(line) {
  const isSpace = character => character === ' ' || character === '\t';
  for (let start = 0; start + 4 < line.length; start++) {
    if (start && !isSpace(line[start - 1]) && line[start - 1] !== '}') continue;
    if (line.startsWith('from', start) && isSpace(line[start + 4])) {
      const value = quotedValue(line.slice(start + 4));
      if (value !== null) return value;
    }
  }
  return null;
}

export function staticImports(source) {
  const imports = [];
  let pending = false;
  for (const [index, raw] of source.split('\n').entries()) {
    const line = raw.trim();
    if (line.startsWith('//') || line.startsWith('*')) continue;
    const isImport = line.startsWith('import ') || line.startsWith('import\t');
    if (!pending && !isImport) continue;
    const quoted = isImport ? quotedValue(line.slice(6)) : null;
    const from = quoted ? null : fromValue(line);
    const specifier = quoted ?? from;
    if (specifier) imports.push({ line: index + 1, specifier });
    if (isImport) pending = !specifier && line.includes('{');
    else if (from || line.startsWith('}')) pending = false;
  }
  return imports;
}

export function auditImports(files, manifest, config) {
  const exact = new Set(files.keys());
  const folded = new Map([...exact].map(name => [name.toLowerCase(), name]));
  const declared = new Set(Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }));
  const options = config.compilerOptions ?? {};
  const aliases = options.paths?.['@/*'] ?? [];
  const issues = [];

  for (const [file, content] of files) {
    if (!sourceFile(file)) continue;
    for (const item of staticImports(content)) {
      const what = { file, ...item };
      const spec = item.specifier;
      const targets = [];
      if (spec.startsWith('.')) {
        targets.push(path.posix.join(path.posix.dirname(file), spec));
      } else if (spec.startsWith('@/')) {
        if (!aliases.length) {
          issues.push({ ...what, kind: 'unconfigured-alias' });
          continue;
        }
        for (const pattern of aliases) {
          targets.push(path.posix.join(options.baseUrl ?? '.', pattern.replace('*', spec.slice(2))));
        }
      } else {
        const parts = spec.split('/');
        const name = spec.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
        if (!declared.has(name)) issues.push({ ...what, kind: 'undeclared-package' });
        continue;
      }

      const candidates = targets.flatMap(target => [
        target,
        ...extensions.map(ext => target + ext),
        ...extensions.map(ext => path.posix.join(target, 'index' + ext))
      ]);
      if (candidates.some(name => exact.has(name))) continue;
      const similar = candidates.map(name => folded.get(name.toLowerCase())).find(Boolean);
      issues.push({ ...what, kind: similar ? 'path-case' : 'missing-local', ...(similar ? { actual: similar } : {}) });
    }
  }
  return issues;
}

function sourceInventory(root) {
  const files = new Map();
  function visit(relative) {
    const entries = readdirSync(path.join(root, relative), { withFileTypes: true });
    for (const entry of entries) {
      const name = path.posix.join(relative, entry.name);
      if (entry.isDirectory()) visit(name);
      else if (entry.isFile()) files.set(name, sourceFile(name) ? readFileSync(path.join(root, name), 'utf8') : '');
    }
  }
  visit('src');
  return files;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const json = name => JSON.parse(readFileSync(path.join(root, name), 'utf8'));
  const issues = auditImports(sourceInventory(root), json('package.json'), json('tsconfig.json'));
  for (const issue of issues) {
    console.log(`${issue.file}:${issue.line} ${issue.kind} ${issue.specifier}${issue.actual ? ' → ' + issue.actual : ''}`);
  }
  console.log(`${issues.length} static import issue(s). This does not run a build.`);
  process.exitCode = issues.length ? 1 : 0;
}
