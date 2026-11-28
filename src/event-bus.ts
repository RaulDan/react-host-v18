export interface EventBus {
  on(event: 'goals:changed', handler: () => void): () => void
  emit(event: 'goals:changed'): void
}

const target = new EventTarget()

export const eventBus: EventBus = {
  on(event, handler) {
    target.addEventListener(event, handler)
    return () => target.removeEventListener(event, handler)
  },
  emit(event) {
    target.dispatchEvent(new Event(event))
  },
}
