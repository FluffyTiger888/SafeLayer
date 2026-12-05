# Contributing

## Workflow

1. Fork the repository.
2. Create a branch: `git checkout -b feature/short-name`
3. Make your change.
4. Commit: `git commit -m "feat: describe the change"`
5. Push and open a pull request.

## Commit Prefixes

| Prefix | Use for |
|---|---|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation |
| `style:` | Visual or formatting change |
| `refactor:` | Code change with no behaviour change |

## Code Guidelines

- Use 4 spaces for indentation.
- Add every new interface string in both English and Bangla.
- Escape user input with `escapeHTML` before using `innerHTML`.
- Keep data in `assets/js/data/`.

## Before Opening a Pull Request

- Test in both languages.
- Test on a narrow mobile screen and on desktop.
- Check that the browser console shows no errors.
