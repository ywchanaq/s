import type { App } from 'vue';
import Button from './components/Button.vue';

// Export individual components so users can tree-shake and import only what they need
export { Button };

// Export a default plugin function so users can do `app.use(MyLibrary)` if they want global registration
export default {
  install: (app: App) => {
    app.component('CustomButton', Button);
  }
};