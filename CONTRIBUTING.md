# Contributing

Thanks for your interest in contributing to `number-fmt`. We're happy to have you here.

Please take a moment to review this document before submitting your first pull request. We also strongly recommend that you check for open issues and pull requests to see if someone else is working on something similar.

## About this repository

This repository contains the `number-fmt` library - a TypeScript library for converting numbers between Indian and International number formatting systems.

- We use [pnpm](https://pnpm.io) for package management.
- We use [tsdown](https://github.com/egoist/tsdown) for building the library.
- We use [changesets](https://github.com/changesets/changesets) for managing releases.
- We use [Vitest](https://vitest.dev) for testing.

## Structure

This repository is structured as follows:

```
.
├── src/
│   ├── index.ts                    # Main entry point
│   └── plugins/                    # Conversion plugins
│       ├── convertToIndianFormat/  # Indian format converter
│       ├── convertToInternationalFormat/  # International format converter
│       └── README.md               # Plugin documentation
├── tests/                          # Test files
└── dist/                           # Build output (generated)
```

## Development

### Fork this repo

You can fork this repo by clicking the fork button in the top right corner of this page.

### Clone on your local machine

```bash
git clone https://github.com/your-username/number-fmtfmt.git
```

### Navigate to project directory

```bash
cd number-fmt
```

### Create a new Branch

```bash
git checkout -b my-new-branch
```

### Install dependencies

```bash
pnpm install
```

### Development workflow

1. To build the library:

```bash
pnpm build
```

1. To watch for changes during development:

```bash
pnpm dev
```

1. To run tests:

```bash
pnpm test
```

1. To run type checking:

```bash
pnpm typecheck
```

1. To lint the code:

```bash
pnpm lint
```

1. To format the code:

```bash
pnpm format
```

## Documentation

The documentation for this project is located in the [README](./README.md). For detailed plugin usage examples, see the [Plugins README](./src/plugins/README.md).

## Commit Convention

Before you create a Pull Request, please check whether your commits comply with
the commit conventions used in this repository.

When you create a commit we kindly ask you to follow the convention
`category(scope or module): message` in your commit message while using one of
the following categories:

- `feat / feature`: all changes that introduce completely new code or new
  features
- `fix`: changes that fix a bug (ideally you will additionally reference an
  issue if present)
- `refactor`: any code related change that is not a fix nor a feature
- `docs`: changing existing or creating new documentation (i.e. README, docs for
  usage of a lib or cli usage)
- `build`: all changes regarding the build of the software, changes to
  dependencies or the addition of new dependencies
- `test`: all changes regarding tests (adding new tests or changing existing
  ones)
- `ci`: all changes regarding the configuration of continuous integration (i.e.
  github actions, ci system)
- `chore`: all changes to the repository that do not fit into any of the above
  categories

  e.g. `feat: add new config options to the plugin`

If you are interested in the detailed specification you can visit
[conventionalcommits.org](https://www.conventionalcommits.org/) or check out the
[Angular Commit Message Guidelines](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md#-commit-message-guidelines).

## Changesets

We handle releases with [Changesets](https://github.com/changesets/changesets).
If your change affects the library (adds new features, fixes bugs, or changes the API), do remember to run the following command and proceed respectively.

```bash
pnpm dlx @changesets/cli
```

This will help you create a changeset describing your changes, which will be used during the next release.

## Testing

Tests are written using [Vitest](https://vitest.dev). You can run all the tests from the root of the repository.

```bash
pnpm test
```

Please ensure that the tests are passing when submitting a pull request. If you're adding new features, please include tests.

The test files are located in the `tests/` directory and follow the same structure as the source code:

- `tests/plugins/convertToIndianFormat.test.ts` - Tests for Indian format conversion
- `tests/plugins/convertToInternationalFormat.test.ts` - Tests for International format conversion

