# Tabs

The Tabs component allows users to switch between different sections of related content without leaving the current page.

It consists of a main `Tabs` component, a `TabList` for navigation, individual `Tab` triggers, and matching `TabPanel` components for displaying content.

## Installation

Install the component using the Vague CLI:

```bash
vague add tabs
```

## Import

Import the Tabs components:

```ts
import {
  Tabs,
  Tab,
  TabList,
  TabPanel,
} from '@/components/ui/Tabs'
```

## Basic Usage

Create a Tabs component by wrapping your tab triggers and panels inside `Tabs`.

Each `Tab` and its corresponding `TabPanel` must have the same `value`.

```vue
<script setup lang="ts">
import {
  Tabs,
  Tab,
  TabList,
  TabPanel,
} from '@/components/ui/Tabs'
</script>

<template>
  <Tabs defaultValue="account">
    <TabList>
      <Tab value="account">Account</Tab>
      <Tab value="password">Password</Tab>
      <Tab value="settings">Settings</Tab>
    </TabList>

    <TabPanel value="account">
      <h3>Account</h3>
      <p>Manage your account information.</p>
    </TabPanel>

    <TabPanel value="password">
      <h3>Password</h3>
      <p>Change your account password.</p>
    </TabPanel>

    <TabPanel value="settings">
      <h3>Settings</h3>
      <p>Manage your preferences.</p>
    </TabPanel>
  </Tabs>
</template>
```

## Props

### Tabs

| Prop | Type | Default | Description |
|---|---|---|---|
| `defaultValue` | `string` | `undefined` | Sets the initially active tab. |
| `variant` | `TabsVariant` | `"underline"` | Controls the visual style of the tabs. |

### Tab

| Prop | Type | Required | Description |
|---|---|---|---|
| `value` | `string` | Yes | Unique identifier used to connect the tab to its panel. |

### TabPanel

| Prop | Type | Required | Description |
|---|---|---|---|
| `value` | `string` | Yes | Identifies which tab controls this panel. |

`TabList` currently has no configurable props.

## Variants

The Tabs component supports three visual variants.

### Underline

The default variant. The active tab is highlighted with an animated underline indicator.

```vue
<Tabs defaultValue="overview" variant="underline">
  <!-- Tabs content -->
</Tabs>
```

### Ghost

A minimal style where the active tab receives a subtle background.

```vue
<Tabs defaultValue="overview" variant="ghost">
  <!-- Tabs content -->
</Tabs>
```

### Outline

A bordered style that groups the tab triggers inside an outlined container.

```vue
<Tabs defaultValue="overview" variant="outline">
  <!-- Tabs content -->
</Tabs>
```

## Component Structure

| Component | Description |
|---|---|
| `Tabs` | Main wrapper that manages the active tab and variant. |
| `TabList` | Container for tab triggers and the underline indicator. |
| `Tab` | Clickable button used to select a tab. |
| `TabPanel` | Displays content associated with the active tab. |

## Important Notes

- Always provide a `defaultValue` that matches one of your `Tab` values.
- Each `Tab` should have a corresponding `TabPanel` with the same `value`.
- Only the active `TabPanel` is rendered.
- The default variant is `underline`.
- Available variants are `underline`, `ghost`, and `outline`.
- Tab values should be unique within the same Tabs component.
