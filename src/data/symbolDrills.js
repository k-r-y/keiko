// Developer Symbol Blitz Gym - Targeted drills for programming symbols and operators
// Designed to eliminate the 50% typing speed drop when entering code delimiters and syntax tokens

export const SYMBOL_DRILLS = [
  {
    id: 'sym-01-brackets',
    title: 'Brackets & Delimiters Sprint',
    category: 'Symbol Blitz',
    difficulty: 'Intermediate',
    language: 'javascript',
    task: 'Drill nested brackets, parentheses, curly braces, and array indexes at high speed.',
    concept: 'Muscle memory for Shift+9, Shift+0, [, ], {, }, and angle brackets <> without looking down.',
    content: `const lookup = { [keys[i]]: (arr[index] || {}) };\nconst values = items.filter(x => (x.id !== null && x.active));\nconst matrix = [[1, 2], [3, 4], [{ status: "ok" }]];`,
    expectedOutput: `Executed brackets & delimiters benchmark.`
  },
  {
    id: 'sym-02-operators',
    title: 'Logical & Comparison Operators',
    category: 'Symbol Blitz',
    difficulty: 'Intermediate',
    language: 'typescript',
    task: 'Master equality, nullish coalescing, optional chaining, and ternary operators.',
    concept: 'Drill ===, !==, &&, ||, ??, ?., +=, -=, and arrow functions =>.',
    content: `const isValid = (user?.role === "admin" && user?.age >= 21) || (guest?.token !== null);\nconst count = prevCount ?? (fallback !== undefined ? fallback : 0);\nconst fn = (a: number, b: number): boolean => a !== b && a > 0;`,
    expectedOutput: `Executed logical operators benchmark.`
  },
  {
    id: 'sym-03-rust-pointers',
    title: 'Rust & C++ References & Lifetimes',
    category: 'Symbol Blitz',
    difficulty: 'Advanced',
    language: 'rust',
    task: 'Build muscle memory for ampersands, asterisks, turbofishes, and lifetimes.',
    concept: 'Drill &, *ptr, ::<T>, ->, =>, std::sync::Arc, and Result<Option<&T>, E>.',
    content: `let node: Option<Box<Node>> = match &self.head {\n    Some(ref mut n) => Some(Box::new((*n).clone())),\n    None => None,\n};\nlet result: Result<&str, Error> = data.as_ref().map(|x| &x[..]);`,
    expectedOutput: `Executed Rust references benchmark.`
  },
  {
    id: 'sym-04-python-dunder',
    title: 'Python Dunders & F-String Slices',
    category: 'Symbol Blitz',
    difficulty: 'Intermediate',
    language: 'python',
    task: 'Type underscores, dictionary keys, and f-string format specifiers rapidly.',
    concept: 'Drill __init__, __repr__, __len__, f"{val:.2f}", and [::-1] slice notation.',
    content: `def __init__(self, _id: int, **kwargs) -> None:\n    self.__cache: dict[str, list[int]] = {}\n    self._records = {k: v for k, v in kwargs.items() if k.startswith("_")}\n    print(f"[{self.__class__.__name__}]: count={len(self._records):04d}")`,
    expectedOutput: `Executed Python dunder & slice benchmark.`
  },
  {
    id: 'sym-05-sql-analytics',
    title: 'SQL Expressions, Aggregations & Joins',
    category: 'Symbol Blitz',
    difficulty: 'Advanced',
    language: 'sql',
    task: 'Type uppercase SQL keywords, parentheses, commas, and comparison operators.',
    concept: 'Drill COUNT(*), SUM(x), OVER(PARTITION BY ...), and CASE WHEN conditions.',
    content: `SELECT u.id, COUNT(DISTINCT o.order_id) AS total_orders,\n       COALESCE(SUM(o.amount), 0.00) AS revenue,\n       ROW_NUMBER() OVER (PARTITION BY u.org_id ORDER BY SUM(o.amount) DESC) AS rank\nFROM users u\nLEFT JOIN orders o ON (u.id = o.user_id AND o.status = 'COMPLETED');`,
    expectedOutput: `Executed SQL analytics benchmark.`
  },
  {
    id: 'sym-06-bash-pipes',
    title: 'Bash Pipes, Redirections & Expansions',
    category: 'Symbol Blitz',
    difficulty: 'Advanced',
    language: 'bash',
    task: 'Drill command substitutions, pipes, grep regex, and file descriptors.',
    concept: 'Drill |, >, >>, 2>&1, $(command), ${VAR:-default}, &&, and ||.',
    content: `set -euo pipefail\nFILE_PATH="\${1:-/tmp/data.log}"\nTOTAL=$(cat "\${FILE_PATH}" 2>/dev/null | grep -E "^(ERR|WARN)" | awk '{print $2}' | wc -l)\necho "Processed: \${TOTAL} entries at $(date +'%Y-%m-%d %H:%M:%S')"`,
    expectedOutput: `Executed Bash pipes benchmark.`
  }
];

/**
 * Generates an adaptive custom drill focused on a user's top problem keys.
 */
export function generateWeakKeysDrill(problemKeys = []) {
  const keys = problemKeys.slice(0, 5).map(p => p.char).filter(Boolean);
  if (keys.length === 0) {
    return SYMBOL_DRILLS[0];
  }

  // Create targeted sentences rich in those specific problem keys
  const lines = [];
  keys.forEach((k) => {
    switch (k) {
      case '_':
      case '__':
        lines.push('def _private_method(self, _arg_one, _arg_two=None):');
        lines.push('    self.__secret_key = f"token_{_arg_one}_{_arg_two}"');
        break;
      case '{':
      case '}':
        lines.push('const payload = { user: { id: 101, details: { active: true } } };');
        lines.push('export const handler = ({ req, res }) => { return { status: 200 }; };');
        break;
      case '[':
      case ']':
        lines.push('const matrix = [[0, 1], [2, 3]];');
        lines.push('const target = matrix[i][j] ?? arr[arr.length - 1];');
        break;
      case '(':
      case ')':
        lines.push('const result = (Math.max(0, (a + b) * (c - d)) / Math.min(10, x));');
        break;
      case ';':
        lines.push('let count = 0; let total = 100; const step = 5;');
        lines.push('for (let i = 0; i < total; i += step) { count++; };');
        break;
      case ':':
        lines.push('interface UserProfile: Record<string, { id: number; name: string }>;');
        break;
      case '"':
      case "'":
        lines.push('const greeting = "Hello, \\"World\\"!"; const mode = \'strict\';');
        break;
      case '=':
      case '>':
      case '<':
        lines.push('const isMatch = (a === b && c !== d && x >= 10 && y <= 20);');
        break;
      case '$':
        lines.push('const url = `https://api.example.com/v1/users/${userId}?query=${encode(q)}`;');
        break;
      case '/':
      case '\\':
        lines.push('const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;');
        break;
      default:
        lines.push(`const test_${k} = "${k}" + String(${k}) + '${k}';`);
        break;
    }
  });

  return {
    id: `weak-keys-${Date.now()}`,
    title: `Weak Keys Targeted Gym (${keys.join(', ')})`,
    category: 'Weak Key Gym',
    difficulty: 'Adaptive',
    language: 'typescript',
    task: `Targeted precision exercise designed for your highest-mistake keys: ${keys.map(k => `"${k}"`).join(', ')}.`,
    concept: 'Deliberate practice on weak fingers to rebuild neuro-motor pathways and eliminate muscle pause.',
    content: lines.slice(0, 6).join('\n'),
    expectedOutput: `Completed weak keys rehabilitation drill. Precision restored.`
  };
}
