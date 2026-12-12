// High-Performance Syntax Highlighter & Tokenizer for Keiko IDE
// Maps characters in code to semantic tokens across 12 programming languages

const KEYWORDS_BY_LANG = {
  python: new Set([
    'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def',
    'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if',
    'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise',
    'return', 'try', 'while', 'with', 'yield', 'True', 'False', 'None', 'self',
  ]),
  javascript: new Set([
    'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
    'debugger', 'default', 'delete', 'do', 'else', 'export', 'extends', 'finally',
    'for', 'function', 'if', 'import', 'in', 'instanceof', 'let', 'new', 'return',
    'super', 'switch', 'this', 'throw', 'try', 'typeof', 'var', 'void', 'while',
    'with', 'yield', 'true', 'false', 'null', 'undefined', 'static', 'of',
  ]),
  typescript: new Set([
    'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue',
    'debugger', 'default', 'delete', 'do', 'else', 'enum', 'export', 'extends',
    'finally', 'for', 'function', 'if', 'implements', 'import', 'in', 'interface',
    'let', 'new', 'package', 'private', 'protected', 'public', 'return', 'static',
    'super', 'switch', 'this', 'throw', 'try', 'type', 'typeof', 'var', 'void',
    'while', 'yield', 'true', 'false', 'null', 'undefined', 'readonly', 'as',
  ]),
  go: new Set([
    'break', 'default', 'func', 'interface', 'select', 'case', 'defer', 'go',
    'map', 'struct', 'chan', 'else', 'goto', 'package', 'switch', 'const',
    'fallthrough', 'if', 'range', 'type', 'continue', 'for', 'import', 'return',
    'var', 'nil', 'true', 'false',
  ]),
  rust: new Set([
    'as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'dyn', 'else',
    'enum', 'extern', 'false', 'fn', 'for', 'if', 'impl', 'in', 'let', 'loop',
    'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self', 'Self',
    'static', 'struct', 'super', 'trait', 'true', 'type', 'unsafe', 'use',
    'where', 'while', 'Some', 'None', 'Ok', 'Err',
  ]),
  java: new Set([
    'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char',
    'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum',
    'extends', 'final', 'finally', 'float', 'for', 'if', 'implements', 'import',
    'instanceof', 'int', 'interface', 'long', 'native', 'new', 'package',
    'private', 'protected', 'public', 'return', 'short', 'static', 'strictfp',
    'super', 'switch', 'synchronized', 'this', 'throw', 'throws', 'transient',
    'try', 'void', 'volatile', 'while', 'true', 'false', 'null',
  ]),
  cpp: new Set([
    'auto', 'bool', 'break', 'case', 'catch', 'char', 'class', 'const', 'continue',
    'default', 'delete', 'do', 'double', 'else', 'enum', 'explicit', 'export',
    'extern', 'false', 'float', 'for', 'friend', 'goto', 'if', 'inline', 'int',
    'long', 'mutable', 'namespace', 'new', 'noexcept', 'nullptr', 'operator',
    'private', 'protected', 'public', 'register', 'return', 'short', 'signed',
    'sizeof', 'static', 'struct', 'switch', 'template', 'this', 'throw', 'true',
    'try', 'typedef', 'typeid', 'typename', 'union', 'unsigned', 'using', 'virtual',
    'void', 'volatile', 'while', '#include', '#define',
  ]),
  csharp: new Set([
    'abstract', 'as', 'base', 'bool', 'break', 'byte', 'case', 'catch', 'char',
    'checked', 'class', 'const', 'continue', 'decimal', 'default', 'delegate',
    'do', 'double', 'else', 'enum', 'event', 'explicit', 'extern', 'false',
    'finally', 'fixed', 'float', 'for', 'foreach', 'goto', 'if', 'implicit', 'in',
    'int', 'interface', 'internal', 'is', 'lock', 'long', 'namespace', 'new',
    'null', 'object', 'operator', 'out', 'override', 'params', 'private',
    'protected', 'public', 'readonly', 'ref', 'return', 'sbyte', 'sealed',
    'short', 'sizeof', 'stackalloc', 'static', 'string', 'struct', 'switch',
    'this', 'throw', 'true', 'try', 'typeof', 'uint', 'ulong', 'unchecked',
    'unsafe', 'ushort', 'using', 'virtual', 'void', 'volatile', 'while', 'var',
  ]),
  php: new Set([
    '__halt_compiler', 'abstract', 'and', 'array', 'as', 'break', 'callable',
    'case', 'catch', 'class', 'clone', 'const', 'continue', 'declare', 'default',
    'die', 'do', 'echo', 'else', 'elseif', 'empty', 'enddeclare', 'endfor',
    'endforeach', 'endif', 'endswitch', 'endwhile', 'eval', 'exit', 'extends',
    'final', 'finally', 'fn', 'for', 'foreach', 'function', 'global', 'goto',
    'if', 'implements', 'include', 'include_once', 'instanceof', 'insteadof',
    'interface', 'isset', 'list', 'match', 'namespace', 'new', 'or', 'print',
    'private', 'protected', 'public', 'readonly', 'require', 'require_once',
    'return', 'static', 'switch', 'throw', 'trait', 'try', 'unset', 'use', 'var',
    'while', 'xor', 'yield', 'true', 'false', 'null',
  ]),
  ruby: new Set([
    'alias', 'and', 'BEGIN', 'begin', 'break', 'case', 'class', 'def', 'defined?',
    'do', 'else', 'elsif', 'END', 'end', 'ensure', 'false', 'for', 'if', 'in',
    'module', 'next', 'nil', 'not', 'or', 'redo', 'rescue', 'retry', 'return',
    'self', 'super', 'then', 'true', 'undef', 'unless', 'until', 'when', 'while',
    'yield',
  ]),
  sql: new Set([
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'FULL',
    'CROSS', 'ON', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC', 'LIMIT',
    'OFFSET', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE',
    'TABLE', 'INDEX', 'VIEW', 'DROP', 'ALTER', 'ADD', 'COLUMN', 'PRIMARY',
    'KEY', 'FOREIGN', 'REFERENCES', 'NOT', 'NULL', 'UNIQUE', 'DEFAULT', 'CHECK',
    'AND', 'OR', 'IN', 'IS', 'LIKE', 'BETWEEN', 'EXISTS', 'AS', 'UNION', 'ALL',
    'DISTINCT', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'CASE', 'WHEN', 'THEN',
    'ELSE', 'END', 'CAST', 'COALESCE',
  ]),
  bash: new Set([
    'if', 'then', 'else', 'elif', 'fi', 'case', 'esac', 'for', 'while', 'until',
    'do', 'done', 'in', 'function', 'select', 'time', 'echo', 'exit', 'return',
    'source', 'alias', 'export', 'local', 'readonly', 'set', 'unset', 'shift',
  ]),
};

const TYPES_SET = new Set([
  'int', 'float', 'double', 'char', 'string', 'boolean', 'bool', 'void', 'byte',
  'short', 'long', 'usize', 'isize', 'u8', 'u16', 'u32', 'u64', 'u128', 'i8',
  'i16', 'i32', 'i64', 'i128', 'f32', 'f64', 'str', 'String', 'Vec', 'Option',
  'Result', 'Array', 'Map', 'Set', 'Promise', 'Record', 'Tuple', 'Any', 'Object',
  'Number', 'Boolean', 'Integer', 'Float', 'VARCHAR', 'TEXT', 'INTEGER', 'NUMERIC',
  'TIMESTAMP', 'DATE', 'BOOLEAN',
]);

/**
 * Tokenizes a code snippet and returns an array of token types corresponding
 * to each character index in the code string.
 *
 * Token types:
 * - 'keyword'
 * - 'string'
 * - 'comment'
 * - 'number'
 * - 'function'
 * - 'type'
 * - 'operator'
 * - 'punctuation'
 * - 'plain'
 */
export function tokenizeCode(code, language = 'python') {
  if (!code) return [];

  const langKey = language.toLowerCase();
  const keywords = KEYWORDS_BY_LANG[langKey] || KEYWORDS_BY_LANG.python;
  const tokenArray = new Array(code.length).fill('plain');

  let i = 0;
  const len = code.length;

  while (i < len) {
    const ch = code[i];

    // 1. Comments
    if (
      (langKey === 'python' || langKey === 'ruby' || langKey === 'bash') && ch === '#' ||
      (langKey === 'sql' && ch === '-' && code[i + 1] === '-') ||
      (ch === '/' && code[i + 1] === '/')
    ) {
      const start = i;
      while (i < len && code[i] !== '\n') {
        tokenArray[i] = 'comment';
        i++;
      }
      continue;
    }

    // Multi-line comment /* ... */
    if (ch === '/' && code[i + 1] === '*') {
      const start = i;
      tokenArray[i] = 'comment';
      tokenArray[i + 1] = 'comment';
      i += 2;
      while (i < len && !(code[i - 1] === '*' && code[i] === '/')) {
        tokenArray[i] = 'comment';
        i++;
      }
      if (i < len) {
        tokenArray[i] = 'comment';
        i++;
      }
      continue;
    }

    // 2. Strings ('...', "...", `...`, f"...")
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      tokenArray[i] = 'string';
      i++;
      while (i < len) {
        tokenArray[i] = 'string';
        if (code[i] === '\\' && i + 1 < len) {
          i++;
          tokenArray[i] = 'string';
        } else if (code[i] === quote) {
          i++;
          break;
        } else if (code[i] === '\n' && quote !== '`') {
          break;
        }
        i++;
      }
      continue;
    }

    // Python f-string or raw string prefix: f"...", r"...", b"..."
    if (
      (ch === 'f' || ch === 'r' || ch === 'b' || ch === 'F') &&
      (code[i + 1] === '"' || code[i + 1] === "'")
    ) {
      tokenArray[i] = 'keyword';
      i++;
      const quote = code[i];
      tokenArray[i] = 'string';
      i++;
      while (i < len) {
        tokenArray[i] = 'string';
        if (code[i] === '\\' && i + 1 < len) {
          i++;
          tokenArray[i] = 'string';
        } else if (code[i] === quote) {
          i++;
          break;
        } else if (code[i] === '\n') {
          break;
        }
        i++;
      }
      continue;
    }

    // 3. Numbers (0-9, hex 0x...)
    if (/[0-9]/.test(ch) && (i === 0 || /[^a-zA-Z0-9_]/.test(code[i - 1]))) {
      while (i < len && /[0-9a-fA-FxX._]/.test(code[i])) {
        tokenArray[i] = 'number';
        i++;
      }
      continue;
    }

    // 4. Identifiers, Keywords, Functions, Types
    if (/[a-zA-Z_$]/.test(ch) || (langKey === 'sql' && /[A-Z]/.test(ch))) {
      const start = i;
      while (i < len && /[a-zA-Z0-9_$]/.test(code[i])) {
        i++;
      }
      const word = code.slice(start, i);
      const isSqlKeyword = langKey === 'sql' && keywords.has(word.toUpperCase());
      const isKeyword = keywords.has(word) || isSqlKeyword;
      const isType = TYPES_SET.has(word);

      // Check if followed by '(' -> function call or declaration
      let peek = i;
      while (peek < len && (code[peek] === ' ' || code[peek] === '\t')) {
        peek++;
      }
      const isFunc = !isKeyword && peek < len && code[peek] === '(';

      let tokenType = 'plain';
      if (isKeyword) tokenType = 'keyword';
      else if (isType) tokenType = 'type';
      else if (isFunc) tokenType = 'function';

      for (let k = start; k < i; k++) {
        tokenArray[k] = tokenType;
      }
      continue;
    }

    // 5. Operators & Punctuation
    if (/[+\-*\/%=&|<>!^~?:;.,]/.test(ch)) {
      tokenArray[i] = 'operator';
      i++;
      continue;
    }

    if (/[{}()[\]]/.test(ch)) {
      tokenArray[i] = 'punctuation';
      i++;
      continue;
    }

    // Whitespace / default
    tokenArray[i] = 'plain';
    i++;
  }

  return tokenArray;
}

/**
 * Returns CSS color classes for a token type based on whether it is pending (dimmed syntax)
 * or typed (vibrant syntax)
 */
export function getTokenStyle(tokenType, isPending, highContrast = false) {
  if (isPending) {
    if (highContrast) {
      switch (tokenType) {
        case 'keyword': return 'text-[#b392f0] opacity-90';
        case 'string': return 'text-[#a5d6ff] opacity-90';
        case 'comment': return 'text-[#8b949e] opacity-75 italic';
        case 'number': return 'text-[#ffab70] opacity-90';
        case 'function': return 'text-[#79c0ff] opacity-90';
        case 'type': return 'text-[#7ee787] opacity-90';
        case 'operator': return 'text-[#f0883e] opacity-85';
        case 'punctuation': return 'text-[#d2a8ff] opacity-85';
        default: return 'text-[#f5f5f7] opacity-80';
      }
    }
    // Elegant, non-distracting dimmed syntax colors for pending code
    switch (tokenType) {
      case 'keyword': return 'text-[#bf5af2]/60';
      case 'string': return 'text-[#30d158]/55';
      case 'comment': return 'text-[#86868b]/45 italic';
      case 'number': return 'text-[#ff9f0a]/60';
      case 'function': return 'text-[#2997ff]/60';
      case 'type': return 'text-[#64d2ff]/60';
      case 'operator': return 'text-[#ff69b4]/50';
      case 'punctuation': return 'text-[#ffd60a]/50';
      default: return 'text-[#86868b]/70';
    }
  }

  // Active typed correct styling - vibrant with specular clarity
  switch (tokenType) {
    case 'keyword': return 'text-[#d2a8ff] font-semibold drop-shadow-[0_0_8px_rgba(210,168,255,0.4)]';
    case 'string': return 'text-[#7ee787] font-semibold drop-shadow-[0_0_8px_rgba(126,231,135,0.4)]';
    case 'comment': return 'text-[#8b949e] italic';
    case 'number': return 'text-[#ffab70] font-semibold drop-shadow-[0_0_8px_rgba(255,171,112,0.4)]';
    case 'function': return 'text-[#79c0ff] font-semibold drop-shadow-[0_0_8px_rgba(121,192,255,0.4)]';
    case 'type': return 'text-[#56d364] font-semibold drop-shadow-[0_0_8px_rgba(86,211,100,0.4)]';
    case 'operator': return 'text-[#ff7b72] font-semibold';
    case 'punctuation': return 'text-[#e3b341] font-medium';
    default: return 'text-[#f5f5f7] font-medium';
  }
}
