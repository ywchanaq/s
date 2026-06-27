import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from './Button.vue';

describe('Button.vue', () => {
  // Test 1: Content rendering
  it('renders the slot content correctly', () => {
    const wrapper = mount(Button, {
      slots: { default: 'Click Me' }
    });
    expect(wrapper.text()).toBe('Click Me');
  });

  // Test 2: Dynamic props/classes
  it('applies the correct variant class', () => {
    const wrapper = mount(Button, {
      props: { variant: 'danger' }
    });
    expect(wrapper.classes()).toContain('btn-danger');
  });

  // Test 3: Interactivity (Emitting events)
  it('emits a click event when clicked', async () => {
    const wrapper = mount(Button);
    await wrapper.trigger('click');
    expect(wrapper.emitted()).toHaveProperty('click');
  });

  // Test 4: Disabled state protection
  it('does not emit a click event when disabled', async () => {
    const wrapper = mount(Button, {
      props: { disabled: true }
    });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });
});