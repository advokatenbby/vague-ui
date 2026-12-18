# Card

The `Card` component provides a flexible container for grouping related content. It supports customizable dimensions, spacing, visual variants, and optional click interaction.

## Import

```ts
import {
  Card,
  CardHeader,
  CardTitle,
  CardDesc,
  CardContent,
  CardFooter,
} from '@/components/ui/Card'
```

## Basic usage

```vue
<Card>
  <CardHeader>
    <CardTitle>Card title</CardTitle>
    <CardDesc>
      A short description of the card.
    </CardDesc>
  </CardHeader>

  <CardContent>
    Your content goes here.
  </CardContent>
</Card>
```

## Card sections

Cards can be composed using the following components:

| Component | Description |
|---|---|
| `CardHeader` | Groups the card's heading content |
| `CardTitle` | Displays the card title |
| `CardDesc` | Displays descriptive text |
| `CardContent` | Wraps the main card content |
| `CardFooter` | Groups footer actions or additional content |

All sections are optional. Use the ones that fit your layout.

## Variants

The Card component supports four variants:

| Variant | Description |
|---|---|
| `default` | Standard card appearance |
| `outlined` | Transparent background with a border |
| `elevated` | Card with a shadow |
| `ghost` | Minimal appearance without a visible border |

```vue
<Card variant="default">
  Default card
</Card>

<Card variant="outlined">
  Outlined card
</Card>

<Card variant="elevated">
  Elevated card
</Card>

<Card variant="ghost">
  Ghost card
</Card>
```

The default variant is `default`.

## Dimensions and spacing

You can customize the card's dimensions and internal spacing.

```vue
<Card
  width="400px"
  height="auto"
  padding="24px"
  gap="16px"
  radius="12px"
>
  Card content
</Card>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `string` | `100%` | Card width |
| `height` | `string` | `auto` | Card height |
| `
