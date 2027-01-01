# Markdown Table Formatter

Paste CSV, TSV, or a messy Markdown table and get a clean, aligned Markdown table. Runs entirely in your browser — nothing is uploaded.

**Live demo:** https://anicedream-abq.github.io/markdown-table-formatter/

## Usage

1. Paste comma-, tab-, or pipe-separated data.
2. The formatted table updates as you type.
3. Click **Copy result** and paste into GitHub, GitLab, or any Markdown editor.

## Example

Input:

```csv
Name,City
Ada,London
```

Output:

```markdown
| Name | City   |
| ---- | ------ |
| Ada  | London |
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server.

## Tests

```bash
node test.js
```

## License

MIT — see [LICENSE](LICENSE).

---
Built by [A Nice Dream](https://anicedream.org).
