const EVENT = "contact:subject";

/** Prefills the contact form's subject, used by the services list. */
export function startMessageAbout(subject: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: subject }));
}

export function onMessageAbout(handler: (subject: string) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
