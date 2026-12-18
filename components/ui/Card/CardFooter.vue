<script setup lang="ts">
withDefaults(defineProps<{
    align?: 'start' | 'center' | 'end'
}>(), {
    align: 'start',
})
</script>

<template>
    <div class="flex items-center gap-2" :class="{
        'justify-start': align === 'start',
        'justify-center': align === 'center',
        'justify-end': align === 'end',
    }">
        <slot />
    </div>
</template>
