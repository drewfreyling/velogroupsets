export function photoButton(src: string, alt: string, thumbnail?: HTMLImageElement) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.photoSrc = src;
  button.dataset.alt = alt;
  button.setAttribute('aria-haspopup', 'dialog');
  if (thumbnail) {
    button.className = 'block w-full cursor-zoom-in rounded-lg';
    button.setAttribute('aria-label', `Enlarge photo: ${alt}`);
    button.append(thumbnail);
  } else {
    button.className = 'text-link';
    button.textContent = 'View reported photo';
  }
  return button;
}
