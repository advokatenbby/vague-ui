# Progress

The Progress component provides visual feedback about the completion of a task or process.

Vague UI includes two progress indicators:

- `LinearProgress` – A horizontal progress bar.
- `CircularProgress` – A circular progress indicator.

Both components support custom colors and progress values.

## Installation

Install the component using the Vague CLI:

```bash
vague add progress
```

## Import

Import the progress components:

```ts
import {
  LinearProgress,
  CircularProgress,
} from '@/components/ui/Progress'
```

## Linear Progress

The LinearProgress component displays progress as a horizontal bar.

### Basic Usage

```vue
<script setup lang="ts">
import { LinearProgress } from '@/components/ui/Progress'
</script>

<template>
  <LinearProgress :model-value="65" />
</template>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `modelValue` | `number` | `0` | Progress value between 0 and 100. |
| `height` | `number` | `10` | Height of the progress bar in pixels. |
| `color` | `string` | Theme progress color | Color of the progress indicator. |
| `trackColor` | `string` | Theme elevated background | Background color of the progress track. |
| `showLabel` | `boolean` | `false` | Displays the current percentage above the bar. |
| `indeterminate` | `boolean` | `false` | Enables an animated progress indicator. |
| `rounded` | `boolean` | `true` | Controls whether the progress bar has rounded corners. |

### Show Percentage

Set `showLabel` to `true` to display the current progress percentage.

```vue
<LinearProgress
  :model-value="75"
  :show-label="true"
/>
```

### Custom Colors and Height

You can customize the progress color, track color, and height.

```vue
<LinearProgress
  :model-value="60"
  :height="14"
  color="#8B5CF6"
  track-color="#27272A"
/>
```

### Indeterminate Progress

Use `indeterminate` when the completion percentage is unknown, such as while loading data.

```vue
<LinearProgress
  :indeterminate="true"
  :height="8"
/>
```

The indicator animates continuously instead of representing a specific percentage. The percentage label is hidden while indeterminate.

### Square Corners

Set `rounded` to `false` for square corners.

```vue
<LinearProgress
  :model-value="80"
  :rounded="false"
/>
```

## Circular Progress

The CircularProgress component displays progress using a circular indicator.

### Basic Usage

```vue
<script setup lang="ts">
import { CircularProgress } from '@/components/ui/Progress'
</script>

<template>
  <CircularProgress :model-value="65" />
</template>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `modelValue` | `number` | `0` | Progress value between 0 and 100. |
| `size` | `number` | `100` | Width and height of the indicator in pixels. |
| `strokeWidth` | `number` | `6` | Thickness of the circular progress stroke. |
| `color` | `string` | Theme progress color | Color of the progress indicator. |
| `trackColor` | `string` | Theme elevated background | Background color of the circular track. |
| `showLabel` | `boolean` | `true` | Controls whether the center slot content is displayed. |

### Custom Size

Adjust `size` and `strokeWidth` to change the appearance of the indicator.

```vue
<CircularProgress
  :model-value="75"
  :size="140"
  :stroke-width="10"
/>
```

### Custom Colors

Customize the progress and track colors.

```vue
<CircularProgress
  :model-value="85"
  color="#8B5CF6"
  track-color="#27272A"
/>
```

### Custom Label

CircularProgress supports a default slot for displaying content in the center of the indicator.

```vue
<CircularProgress :model-value="65">
  65%
</CircularProgress>
```

You can also use custom content:

```vue
<CircularProgress :model-value="90">
  <span>90%</span>
</CircularProgress>
```

Set `showLabel` to `false` to hide the center content.

```vue
<CircularProgress
  :model-value="65"
  :show-label="false"
/>
```

## Dynamic Progress

Both components accept a reactive `modelValue` prop, allowing progress to update when your application state changes.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  LinearProgress,
  CircularProgress,
} from '@/components/ui/Progress'

const progress = ref(0)

function increaseProgress() {
  progress.value = Math.min(progress.value + 10, 100)
}
</script>

<template>
  <div>
    <LinearProgress
      :model-value="progress"
      :show-label="true"
    />

    <CircularProgress :model-value="progress">
      {{ progress }}%
    </CircularProgress>

    <button @click="increaseProgress">
      Increase progress
    </button>
  </div>
</template>
```

## Important Notes

- Progress values are automatically limited to a range of 0–100.
- Both components default to a progress value of `0`.
- `LinearProgress` has `showLabel` disabled by default.
- `CircularProgress` has `showLabel` enabled by default.
- `LinearProgress` supports indeterminate animation.
- `CircularProgress` supports custom content through its default slot.
- Both components use the Vague theme colors by default but allow custom colors.
- `modelValue` is a prop; the current implementation does not expose `v-model` update events.
