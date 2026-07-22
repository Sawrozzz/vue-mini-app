import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'

export function mount(container: HTMLElement) {
  const app = createApp(App)
  app.mount(container)
  ;(container as any).__vue_app__ = app
}

export function unmount(container: HTMLElement) {
  ;(container as any).__vue_app__?.unmount()
}