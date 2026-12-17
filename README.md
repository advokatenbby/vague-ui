# Vague UI

**A modern Vue 3 component library focused on clean design, customization, and developer experience.**

Vague UI is a collection of reusable Vue components that you can install directly into your project using the Vague CLI.

Instead of installing an entire component library as a dependency, Vague lets you add only the components you need and keep their source code inside your project.

## Features

- **Vue 3:** Built specifically for Vue 3.
- **Composable components:** Build interfaces using smaller, reusable components.
- **Customizable:** Components are designed to be adapted to your project.
- **CLI-powered:** Search, install, update, and remove components through the Vague CLI.
- **Local source code:** Installed components become part of your project.
- **Lightweight:** Only install the components you actually need.

## Getting Started

### 1. Initialize Vague

Inside your Vue project, run:

```bash
vague init
```

This initializes Vague in your project and creates the necessary configuration files.

### 2. Install a component

Install individual components using:

```bash
vague add button
```

For example, to install a Card component:

```bash
vague add card
```

### 3. Use your component

Once installed, import the component into your Vue application:

```vue
<script setup lang="ts">
import { Button } from '@/components/ui/Button'
</script>

<template>
  <Button>
    Get Started
  </Button>
</template>
```

Import paths depend on your project configuration and component location.

## Available Components

Vague UI components are organized into categories.

| Component | Category | Description |
|---|---|---|
| Button | UI | Interactive button component. |
| Card | UI | Composable content container. |
| Tabs | UI | Switch between different content panels. |
| Input | UI | User input component. |
| Select | UI | Selection component. |
| Progress | UI | Linear and circular progress indicators. |
| Form | Feedback | Form handling and validation utilities. |
| Container | Layout | Layout container component. |
| Spacer | Layout | Controls spacing between elements. |
| Theme | Theme | Theme colors and radius definitions. |

To see all available components, run:

```bash
vague list
```

## CLI Commands

Vague UI works together with the Vague CLI.

| Command | Description |
|---|---|
| `vague init` | Initialize Vague in your project. |
| `vague add <name>` | Install a component. |
| `vague remove <name>` | Remove an installed component. |
| `vague list` | List available components. |
| `vague search <query>` | Search for components. |
| `vague installed` | Show installed components. |
| `vague info <name>` | Show component information. |
| `vague update` | Update installed components. |
| `vague outdated` | Check for outdated components. |
| `vague doctor` | Check your Vague project setup. |

## Documentation

Each component has its own documentation with installation instructions, available props, and usage examples.

You can find the documentation in the [`docs`](./docs) directory.

### Component Documentation

- [Button](./docs/ui/button.md)
- [Card](./docs/ui/card.md)
- [Tabs](./docs/ui/tabs.md)
- [Progress](./docs/ui/progress.md)

More component documentation will be added as Vague UI grows.

## Project Structure

The repository is organized by component category:

```text
vague-ui/
├── components/
│   ├── ui/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Tabs/
│   │   ├── Input/
│   │   ├── Select/
│   │   └── Progress/
│   │
│   ├── feedback/
│   │   └── Form/
│   │
│   ├── layout/
│   │   ├── Container/
│   │   └── Spacer/
│   │
│   └── theme/
│
├── docs/
│   └── ui/
│
└── registry.json
```

## How It Works

Vague UI uses a component registry to keep track of available components.

Each registry entry contains information such as:

- Component name
- Category
- Description
- Version
- Component files
- Documentation path (when available)

When you run `vague add`, the CLI retrieves the component files from this repository and installs them into your project.

## Contributing

Contributions, suggestions, and improvements are welcome!

If you want to contribute:

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes.
4. Test your components.
5. Submit a pull request.

When adding a new component, make sure to:

- Follow the existing project structure.
- Include all required component files.
- Add an entry to `registry.json`.
- Write documentation for the component.
- Include usage examples where appropriate.

## Roadmap

Some things planned for Vague UI:

- [ ] More UI components.
- [ ] More layout components.
- [ ] More feedback components.
- [ ] Expanded component documentation.
- [ ] Improved customization options.
- [ ] More examples and usage guides.

## License

Add your chosen license here before publishing the project.

---

**Built with Vue 3.**
