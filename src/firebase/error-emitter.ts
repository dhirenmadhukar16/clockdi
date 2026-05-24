'use client';

import { FirestorePermissionError } from './errors';

type Listener = (error: FirestorePermissionError) => void;

class ErrorEmitter {
  private listeners: Set<Listener> = new Set();

  on(event: 'permission-error', listener: Listener): this {
    this.listeners.add(listener);
    return this;
  }

  off(event: 'permission-error', listener: Listener): this {
    this.listeners.delete(listener);
    return this;
  }

  emit(event: 'permission-error', error: FirestorePermissionError): boolean {
    this.listeners.forEach((listener) => listener(error));
    return this.listeners.size > 0;
  }
}

export const errorEmitter = new ErrorEmitter();
