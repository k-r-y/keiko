# Keiko IDE ⚡ Learn Programming by Typing Real Code

A modern, minimalist, Awwwards-inspired **interactive IDE typing platform**. Designed specifically for people who want to learn programming from scratch, build muscle memory, and understand whether they are doing things right—by **typing real code, seeing real output, and learning by doing**.

Built with **React 19**, **Tailwind CSS v4**, and **Vite** (pure modern JavaScript / JSX, no TypeScript).

---

## 🎯 The Core Philosophy: Learn by Doing in an Authentic IDE

Most typing tests drill random English words or out-of-context phrases. Most coding tutorials force you to passively watch videos without building typing muscle memory.

**Keiko IDE** unifies both worlds:
1. **You practice typing by typing actual code.**
2. **You learn programming step-by-step (Easy → Advanced).**
3. **An integrated terminal console executes and visualizes your code output.**

---

## 💻 Authentic IDE Workspace Architecture

- **Token-Level Syntax Highlighting**:
  - Full syntactic coloring for keywords, strings, functions, numbers, types, and comments across 12 languages. Pending code displays subtle muted syntax tones; typed characters glow vibrantly.
- **Smart Indentation Engine**:
  - Automatically handles leading whitespace and indentation levels upon pressing `Enter` or `Tab`. Toggleable between *Smart Indent* and *Raw Muscle Memory*.
- **Visual Touch-Typing Keyboard Guide (`⌘J`)**:
  - Docked on-screen mechanical keyboard matrix showing active finger placement (`Left Pinky`, `Right Index`, etc.), tactile home-row bumps, and Shift-key requirements.
- **Ghost Cursor (Personal Best Race)**:
  - Races against your previous personal best pace in real time with a glowing split-time indicator.
- **Symbol Blitz Gym & Weak-Key Rehabilitation**:
  - Specialized drills for programming delimiters (`{}`, `[]`, `()`, `=>`, `!==`, `&&`, `||`, `??`).
  - Adaptive algorithm that analyzes your specific error keys and generates personalized training sessions.
- **Integrated Terminal & Output Console**:
  - Live in-browser JavaScript/TypeScript execution, WebAssembly Pyodide Python support, and formatted SQL result grids.
- **Daily Coding Streaks & Verified GitHub Badges**:
  - Consecutive day streak tracking (`🔥 3d`).
  - Instant generation of Markdown speed badges for GitHub profile `README.md` files and shareable verification cards for Twitter/LinkedIn.

---

## 📚 Structured Learning Curriculum (Easy → Advanced)

| Level | File Name | Core Concept | What You Build & Visualize |
| :--- | :--- | :--- | :--- |
| **01** | `01_hello_print.py` | Printing & Basics | `print()` strings and console dividers |
| **02** | `02_variables_types.py` | Variables & F-Strings | Declare strings, integers, floats, booleans |
| **03** | `03_conditionals_logic.py` | Conditionals | `if`, `elif`, `else` branch decision logic |
| **04** | `04_create_functions.py` | Functions & Return | `def calculate_total(price, tax_rate)` |
| **05** | `05_loops_and_lists.py` | Loops & Lists | `for` loops, iterating items & calculating averages |
| **06** | `06_methods_and_dicts.py` | Dictionaries & Methods | Key-value mapping for fast $O(1)$ lookups |
| **07** | `07_oop_classes.py` | OOP & Methods | Class blueprints, `__init__`, instance methods |
| **08** | `08_algorithm_bubble_sort.py` | Algorithms: Sorting | Classic Bubble Sort in-place swapping |
| **09** | `09_algorithm_binary_search.py` | Algorithms: Searching | $O(\log n)$ Binary Search with pointers |
| **10** | `10_database_sqlite.py` | Databases & SQL | In-memory SQLite tables, inserts, and queries |

*(Tracks also available for **JavaScript**, **TypeScript**, **Go**, **Rust**, **Java**, **C++**, **C#**, **PHP**, **Ruby**, **SQL**, and **Bash**)*.

---

## ⌨️ Shortcuts & Controls
- **`Enter`**: Execute / Advance to next lesson upon completion; auto-indents on newlines.
- **`Tab`**: Auto-complete block indentation to next tab stop.
- **`Esc`**: Reset current file.
- **`⌘B` / `Ctrl+B`**: Toggle File Explorer sidebar.
- **`⌘I` / `Ctrl+I`**: Toggle Lesson Guide educational panel.
- **`⌘J` / `Ctrl+J`**: Toggle On-Screen Touch-Typing Keyboard Visualizer.
- **`⌘K` / `Ctrl+K`**: Spotlight Command Palette (search syntax, algorithms, files).
- **`⌘Enter` / `Ctrl+Enter`**: Run code in the terminal console.

---

## 🚀 Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
