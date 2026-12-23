import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// jsdom does not implement native modal dialogs.
HTMLDialogElement.prototype.showModal ??= function (): void {
  this.setAttribute('open', '');
};
HTMLDialogElement.prototype.close ??= function (): void {
  this.removeAttribute('open');
};

afterEach((): void => {
  cleanup();
  vi.unstubAllGlobals();
});
