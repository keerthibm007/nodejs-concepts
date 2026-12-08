# Node.js Core Fundamentals – Modules, FS, OS, Path & HTTP

A collection of small, numbered Node.js scripts that walk through the core concepts of the runtime — globals, the CommonJS module system, built-in modules (`os`, `path`, `fs`, `http`), synchronous vs. asynchronous file I/O, and using npm packages. Each file is self-contained and can be run on its own.

## What's Covered

| File | Topic | What it demonstrates |
| --- | --- | --- |
| `1_into.js` | Basics | Running a simple conditional script with Node |
| `2_globals.js` | Globals | `__filename`, `__dirname`, `require`, `module`, `process`; a repeating `setInterval` |
| `3_modules.js` | CommonJS modules | Importing values and functions from local modules |
| `4_names.js` | Named exports | Exporting multiple values with `module.exports = { ... }` while keeping others private |
| `5_utils.js` | Default export | Exporting a single function (`sayHi`) |
| `6_alternate-flavor.js` | Export syntax | Attaching exports via `module.exports.<name>` |
| `7_adding-value.js` | Module side effects | Code that runs immediately when a module is `require`d |
| `8_os-module.js` | `os` module | OS type, release, total and free memory, current user info |
| `9_path_modules.js` | `path` module | `path.sep`, `path.join`, `path.basename`, `path.resolve` |
| `10_fs-Sync.js` | `fs` (sync) | `readFileSync` / `writeFileSync` with append flag |
| `11_fs-Async.js` | `fs` (async) | Callback-based `readFile` / `writeFile` and execution order |
| `12_http.js` | `http` module | Minimal web server with `/`, `/about`, and a fallback "not found" page on port 5000 |
| `app.js` | npm packages | Using `lodash` (`_.flattenDeep`) installed as a local dependency |

## Tech Stack

- **Node.js** (CommonJS modules)
- **npm**
- **lodash** – used in `app.js`

## Project Structure

```
Nodejs/
├── 1_into.js … 12_http.js    # Numbered lesson scripts
├── app.js                    # npm / lodash example
├── content/
│   ├── text.txt
│   └── subfolder/
│       ├── first.txt         # Input for fs examples
│       ├── second.txt        # Input for fs examples
│       ├── result-Sync.txt   # Output of 10_fs-Sync.js
│       └── result-aSync.txt  # Output of 11_fs-Async.js
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) and npm

### Installation

```bash
git clone https://github.com/keerthibm007/Nodejs.git
cd Nodejs
npm install
```

### Running the Examples

Run any script with `node`:

```bash
node 3_modules.js        # module system demo
node 8_os-module.js      # OS information
node 10_fs-Sync.js       # synchronous file read/write
node 11_fs-Async.js      # asynchronous file read/write
node app.js              # lodash example
```

Notes:

- `2_globals.js` prints "hello world" every second — stop it with `Ctrl + C`.
- `12_http.js` starts a server at <http://localhost:5000> (try `/` and `/about`); stop it with `Ctrl + C`.
- Run the `fs` examples from the project root, since they use paths relative to the current directory. `10_fs-Sync.js` appends to its output file on each run.

## Future Improvements

- Add examples for the `events` module, streams, and `fs/promises` with `async/await`.
- Add npm scripts in `package.json` for each lesson.
- Extend the HTTP example into a small Express.js server.
