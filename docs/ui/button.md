# Button

A customizable button component with multiple visual variants and sizes. Designed for consistent actions throughout your application.

## Installation

Install the Button component using the Vague CLI:

```bash
vague add button
```

## Usage

Import the Button component:

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/Button";
</script>

<template>
  <Button>
    Click me
  </Button>
</template>
```

## Variants

Button supports four visual variants.

| Variant | Description |
|---|---|
| `default` | Dark background with subtle border. |
| `ghost` | Transparent background with hover effect. |
| `outline` | Outlined button with transparent background. |
| `danger` | Red styling for destructive actions. |

### Examples

```vue
<template>
  <div class="flex gap-3">
    <Button variant="default">Default</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="danger">Delete</Button>
  </div>
</template>
```

## Sizes

Button supports three sizes.

| Size | Description |
|---|---|
| `sm` | Small button. |
| `md` | Medium button (default). |
| `lg` | Large button. |

### Examples

```vue
<template>
  <div class="flex items-center gap-3">
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </div>
</template>
```

## Props

| Prop | Type | Default |
|---|---|---|
| `variant` | `ButtonVariant` | `default` |
| `size` | `ButtonSize` | `md` |

### TypeScript Types

```ts
type ButtonVariant =
  | "default"
  | "ghost"
  | "outline"
  | "danger";

type ButtonSize =
  | "sm"
  | "md"
  | "lg";
```

## Combining Variants and Sizes

You can combine any supported variant with any supported size.

```vue
<template>
  <Button variant="danger" size="lg">
    Delete account
  </Button>
</template>
```

## Component Structure

```text
Button/
├── Button.vue
├── index.ts
├── button.types.ts
└── button.variants.ts
```

## Notes

- Button uses Vue's default slot for its content.
- The default variant is `default`.
- The default size is `md`.
- Variants and sizes are defined using Tailwind CSS utility classes.
