# conversion

A TypeScript package built with tsdown for creating modular, type-safe libraries.

## Features

- ⚡️ Fast builds with [tsdown](https://github.com/egoist/tsdown)
- 🧪 Testing with [Vitest](https://vitest.dev/)
- 📦 ESM module support
- 🔍 TypeScript strict mode
- 🎨 Code formatting with Prettier
- 🐛 Linting with ESLint
- 🪝 Git hooks with Husky

## Installation

Install dependencies:

```bash
pnpm install
```

## Development

### Build

Build the library:

```bash
pnpm build
```

Build in watch mode:

```bash
pnpm dev
```

### Testing

Run unit tests:

```bash
pnpm test
```

### Type Checking

Check TypeScript types:

```bash
pnpm typecheck
```

### Code Quality

Lint the code:

```bash
pnpm lint
```

Fix linting issues automatically:

```bash
pnpm lint:fix
```

Format code with Prettier:

```bash
pnpm format
```

Check code formatting:

```bash
pnpm format:check
```

## Project Structure

```
conversion/
├── src/              # Source files
│   └── index.ts      # Main entry point
├── tests/            # Test files
│   └── index.test.ts # Unit tests
├── dist/             # Build output (generated)
├── tsconfig.json     # TypeScript configuration
├── tsdown.config.ts  # Build configuration
└── package.json      # Package configuration
```

## Scripts

- `build` - Build the library for production
- `dev` - Build in watch mode for development
- `test` - Run unit tests with Vitest
- `typecheck` - Type check without emitting files
- `lint` - Run ESLint
- `lint:fix` - Run ESLint and fix issues
- `format` - Format code with Prettier
- `format:check` - Check code formatting

## Git Hooks

This project uses Husky for git hooks. Pre-commit hooks automatically run linting and formatting on staged files.

## License

MIT
