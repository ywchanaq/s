<script setup lang="ts">
import { computed } from 'vue';

// 1. Define strict TypeScript props for configuration
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  disabled: false
});

// 2. Define custom events to emit back to the user
const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>();

// 3. Compute dynamic classes cleanly
const buttonClasses = computed(() => [
  'base-button',
  `btn-${props.variant}`
]);

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) emit('click', event);
};
</script>

<template>
  <button 
    :class="buttonClasses" 
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: background-color 0.2s;
}
.btn-primary { background-color: #42b883; color: white; } /* Vue Green */
.btn-secondary { background-color: #35495e; color: white; }
.btn-danger { background-color: #e06c75; color: white; }
.base-button:disabled { opacity: 0.6; cursor: not-allowed; }
</style>