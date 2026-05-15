# Render Mermaid Markdown

A lightweight markdown viewer with mermaid flowchart support.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- Render markdown files with beautiful styling
- Support for mermaid flowchart diagrams with white background
- CLI tool for quick preview
- VSCode extension available

## Installation

```bash
# Install globally
npm install -g render-mermaid-markdown

# Or use npx without installation
npx render-mermaid-markdown preview your-file.md
```

## Usage

### Preview a markdown file (opens browser)

```bash
mmv preview your-file.md
```

### Start server without opening browser

```bash
mmv serve your-file.md --port 3000
```

### Command Options

| Option | Description | Default |
|--------|-------------|---------|
| `-p, --port <number>` | Port number | 3000 |
| `-o, --open` | Open browser automatically | false (serve), true (preview) |
| `-V, --version` | Show version number | - |
| `-h, --help` | Show help | - |

## npx Usage

Run without installation:

```bash
npx render-mermaid-markdown preview your-file.md
npx render-mermaid-markdown serve your-file.md --port 8080 --no-open
```

## Examples

```bash
# Preview README.md in browser
mmv preview README.md

# Serve on port 8080 without opening browser
mmv serve "README.md" --port 8080 --no-open
```

## License

MIT

## Additional Resources

- [README_VS.md](README_VS.md) - VSCode Extension documentation
- [DEVELOPMENT.md](DEVELOPMENT.md) - Development and publishing guide

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## Repository

[GitHub](https://github.com/PengJunchen/render-mermaid-markdown)

## Links

- [npm Package](https://www.npmjs.com/package/render-mermaid-markdown)
- [VSCode Extension](https://marketplace.visualstudio.com/items?itemName=PJCMICE.render-mermaid-markdown-view)
