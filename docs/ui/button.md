# Button

The `Button` component provides a consistent way to trigger actions throughout your application. It supports multiple visual variants, sizes, loading states, and full-width layouts.

## Import

```ts
import Button from '@/components/ui/Button/Button.vue'
```

## Basic usage

```vue
<Button>Click me</Button>
```

## Variants

Buttons support four visual variants:

| Variant | Description |
|---|---|
| `default` | Standard button style |
| `outline` | Transparent background with a border |
| `ghost` | Minimal button without a visible border |
| `danger` | Used for destructive or potentially dangerous actions |

```vue
<Button variant="default">Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Delete</Button>
```

The default variant is `default`.

## Sizes

Three sizes are available:

| Size | Description |
|---|---|
| `sm` | Small button |
| `md` | Medium button (default) |
| `lg` | Large button |

```vue
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

## Full width

Use the `fullWidth` prop to make a button take up the full width of its parent container.

```vue
<Button fullWidth>
  Continue
</Button>
```

By default, `fullWidth` is `false`.

## Loading state

Use `loading` to indicate that an action is currently being processed.

A loading spinner is displayed automatically, and the button becomes disabled while loading.

```vue
<Button loading>
  Saving...
</Button>
```

## Disabled state

Use `disabled` to prevent user interaction.

```vue
<Button disabled>
  Unavailable
</Button>
```

## Button type

The component supports native HTML button types:

- `button`
- `submit`
- `reset`

The default type is `button`.

```vue
<form>
  <Button type="submit">
    Submit
  </Button>
</form>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `ButtonVariant` | `default` | Visual style of the button |
| `size` | `ButtonSize` | `md` | Button size |
| `type` | `ButtonType` | `button` | Native HTML button type |
| `disabled` | `boolean` | `false` | Disables the button |
| `loading` | `boolean` | `false` | Shows a loading spinner and disables interaction |
| `fullWidth` | `boolean` | `false` | Makes the button fill its parent's width |

## Complete example

```vue
<template>
  <div class="flex flex-col gap-3">
    <Button>Continue</Button>

    <Button variant="outline">
      Cancel
    </Button>

    <Button variant="danger">
      Delete account
    </Button>

    <Button fullWidth>
      Get started
    </Button>

    <Button loading>
      Saving...
    </Button>
  </div>
</template>
```

## Notes

- Button content is provided through the default slot.
- Loading buttons are automatically disabled.
- Use `type="submit"` when submitting forms.
- Use the danger variant for destructive actions.
