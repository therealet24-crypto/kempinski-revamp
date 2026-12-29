export function triggerPrintDocument(): void {
  document.body.classList.add('printing-document');

  const cleanup = () => {
    document.body.classList.remove('printing-document');
    window.removeEventListener('afterprint', cleanup);
  };

  window.addEventListener('afterprint', cleanup);
  window.print();

  // Safety fallback in browsers where afterprint may not fire reliably
  window.setTimeout(cleanup, 1500);
}
