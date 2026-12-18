<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './button.types'
import { buttonVariants, buttonSizes } from './button.variants'

const props = withDefaults(defineProps<ButtonProps>(), {
    variant: 'default',
    size: 'md',
    type: 'button',
    disabled: false,
    loading: false,
    fullWidth: false,
})

const classes = computed(() => [
    'inline-flex items-center justify-center',
    'rounded-sm border font-medium',
    'transition-colors duration-150',
    'select-none whitespace-nowrap',
    'focus-visible:outline-none',
    'focus-visible:ring-2 focus-visible:ring-white/30',
    'disabled:pointer-events-none disabled:opacity-50',

    props.fullWidth ? 'w-full' : '',
    props.disabled || props.loading ? 'cursor-not-allowed' : 'cursor-pointer',

    buttonSizes[props.size],
    buttonVariants[props.variant],
])
</script>

<template>
    <button :type="type" :class="classes" :disabled="disabled || loading" :aria-busy="loading || undefined">
        <span v-if="loading" class="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            aria-hidden="true" />

        <slot />
    </button>
</template>
