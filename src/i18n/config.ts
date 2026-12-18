// TODO: Añadir "en" cuando se agregue soporte en inglés.
export const locales = ["es"] as const;

export const hasLocale: (value: string) => boolean = (value: string) =>
  (locales as readonly string[]).includes(value);
