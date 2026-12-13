/** Só permite links web e de e-mail vindos do conteúdo editável. */
export const safeHref = (url: string) => (/^(https:\/\/|mailto:)/i.test(url.trim()) ? url.trim() : undefined);

export const safeImage = (src: string) =>
  /^(data:image\/(png|jpe?g|webp|gif);|https:\/\/|\/(?!\/))/i.test(src) ? src : undefined;
