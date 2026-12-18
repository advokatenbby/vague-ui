<script setup lang="ts">
import { computed } from 'vue'
import type { CardProps } from './card.types'
import { colors } from '@/components/theme'

const props = withDefaults(defineProps<CardProps>(), {
    width: '100%',
    height: 'auto',
    padding: '24px',
    gap: '16px',
    radius: '4px',
    variant: 'default',
    clickable: false,
})

const emit = defineEmits<{
    click: [event: MouseEvent | KeyboardEvent]
}>()

const variants = {
    default: 'border',
    outlined: 'border bg-transparent',
    elevated: 'border border-transparent shadow-md',
    ghost: 'border border-transparent bg-transparent',
}

const cardClasses = computed(() => [
    'flex flex-col box-border',
    'transition-all duration-200',
    variants[props.variant],

    props.clickable
        ? [
            'cursor-pointer',
            'hover:shadow-md',
            'active:scale-[0.99]',
            'focus-visible:outline',
            'focus-visible:outline-2',
            'focus-visible:outline-offset-2',
        ]
        : '',
])

const cardStyle = computed(() => ({
    width: props.width,
    height: props.height,
    padding: props.padding,
    gap: props.gap,
    borderRadius: props.radius,

    backgroundColor:
        props.variant === 'outlined' || props.variant === 'ghost'
            ? 'transparent'
            : colors.background.DEFAULT,

    borderColor: colors.border.DEFAULT,
}))

function handleKeydown(event: KeyboardEvent) {
    if (!props.clickable) return

    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        emit('click', event)
    }
}
</script>

<template>
    <div :class="cardClasses" :style="cardStyle" :role="clickable ? 'button' : undefined"
        :tabindex="clickable ? 0 : undefined" @click="clickable && emit('click', $event)" @keydown="handleKeydown">
        <slot />
    </div>
</template>
