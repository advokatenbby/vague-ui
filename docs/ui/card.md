# Card

The Card component provides a container for grouping related content. It is built from smaller composable components, allowing you to structure headers, titles, descriptions, content, and footers.

## Installation

Install the component using the Vague CLI:

```bash
vague add card
```

## Import

Import the Card components and theme colors:

```ts
import {
  Card,
  CardHeader,
  CardTitle,
  CardSubtitle,
  CardDesc,
  CardContent,
  CardFooter,
} from '@/components/ui/Card'

```

## Basic Usage

```vue
<script setup lang="ts">
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/Card'

</script>

<template>
  <Card width="320" height="200">
    <CardHeader>
      <CardTitle>Welcome</CardTitle>
    </CardHeader>

    <CardContent>
      <p>This is a simple card component.</p>
    </CardContent>
  </Card>
</template>
```

## Card Structure

| Component | Description |
|---|---|
| `Card` | Main card container. |
| `CardHeader` | Container for the card heading. |
| `CardTitle` | Displays the card title. |
| `CardSubtitle` | Displays secondary text below the title. |
| `CardDesc` | Displays descriptive text. |
| `CardContent` | Main content area of the card. |
| `CardFooter` | Footer area, commonly used for actions. |

## Props

### Card

| Prop | Type | Required | Description |
|---|---|---|---|
| `width` | `string` | Yes | Card width in pixels. |
| `height` | `string` | Yes | Card height in pixels. |

Both values are converted to pixel values internally.

Example:

```vue
<Card width="400" height="250">
  <!-- Card content -->
</Card>
```

## Examples

### Card with a subtitle and description

```vue
<Card width="350" height="220">
  <CardHeader>
    <CardTitle>Account Overview</CardTitle>
    <CardSubtitle>Your account information</CardSubtitle>
  </CardHeader>

  <CardContent>
    <CardDesc>
      Manage your account settings and preferences.
    </CardDesc>
  </CardContent>
</Card>
```

### Card with a footer

```vue
<Card width="350" height="250">
  <CardHeader>
    <CardTitle>Subscription</CardTitle>
    <CardSubtitle>Manage your plan</CardSubtitle>
  </CardHeader>

  <CardContent>
    <CardDesc>
      You are currently using the free plan.
    </CardDesc>
  </CardContent>

  <CardFooter>
    <button>Upgrade plan</button>
  </CardFooter>
</Card>
```

## Notes

- Import the theme colors when you need to use them in your components.
- `Card` requires both `width` and `height`.
- Width and height are interpreted as pixel values.
- All card subcomponents accept content through their default slots.
- Subcomponents can be combined as needed; you do not have to use every section.
