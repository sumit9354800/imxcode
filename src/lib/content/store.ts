/**
 * Words on the site that can be changed in the admin (Admin › Pages).
 *
 * The site's own text stays in the code as the default. A change saved in the
 * admin is kept in MongoDB and laid over it here:
 * - tx(key, text) for a piece of text written in a component
 * - editable(key, value) around the lists and blocks in src/data
 *
 * Works the same on the server and in the browser: the page loads the saved
 * changes first (ensureContent on the server, ContentProvider in the browser).
 */

export type ContentOverrides = Record<string, unknown>;

const RAW = Symbol.for("imx.content.raw");

const state = globalThis as unknown as { __imxContent?: ContentOverrides };

export function setContentOverrides(overrides: ContentOverrides | undefined) {
  state.__imxContent = overrides ?? {};
}

function current(): ContentOverrides {
  return state.__imxContent ?? {};
}

/** A piece of text: the saved version if there is one, else the text in the code */
export function tx(key: string, fallback: string): string {
  const saved = current()[key];
  if (typeof saved !== "string" || saved.trim() === "") return fallback;
  // Keep the spaces around the original, which join it to the words beside it
  return (fallback.match(/^\s*/)?.[0] ?? "") + saved.trim() + (fallback.match(/\s*$/)?.[0] ?? "");
}

/**
 * Lays a saved version over the default, keeping the default's shape: fields
 * the admin can't edit (icons, functions) always come from the default, and
 * a field of the wrong kind is ignored.
 */
export function mergeContent(base: unknown, saved: unknown): unknown {
  if (saved === undefined || saved === null) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(saved)) return base;
    // New items take the first default item as their template
    return saved.map((item, index) => mergeContent(base[index] ?? base[0], item));
  }
  if (base && typeof base === "object") {
    if (typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(saved as Record<string, unknown>)) {
      if (key in out) out[key] = mergeContent(out[key], value);
    }
    return out;
  }
  if (typeof base === "string" || typeof base === "number" || typeof base === "boolean") {
    return typeof saved === typeof base ? saved : base;
  }
  return base;
}

/**
 * Wraps a list or block from src/data so it reads the saved version, when
 * there is one, every time it is used.
 */
export function editable<T>(key: string, value: T): T {
  if (!value || typeof value !== "object") return value;
  let seen: ContentOverrides | undefined;
  let merged: object = value;
  const resolve = (): object => {
    const all = current();
    if (all !== seen) {
      seen = all;
      merged = key in all ? (mergeContent(value, all[key]) as object) : (value as object);
    }
    return merged;
  };
  return new Proxy(value as object, {
    get(_target, prop) {
      if (prop === RAW) return value;
      return Reflect.get(resolve(), prop);
    },
    has: (_target, prop) => Reflect.has(resolve(), prop),
    ownKeys: () => Reflect.ownKeys(resolve()),
    getOwnPropertyDescriptor(_target, prop) {
      const descriptor = Reflect.getOwnPropertyDescriptor(resolve(), prop);
      return descriptor ? { ...descriptor, configurable: prop === "length" ? descriptor.configurable : true } : undefined;
    },
  }) as T;
}

/**
 * A list kept in its own MongoDB collection and edited in its own admin tab
 * (team, blog, testimonials). Uses the saved list when there is one, else the
 * list in the code. Saved under "@name".
 */
export function fromDatabase<T extends object>(name: string, fallback: T): T {
  const key = `@${name}`;
  const resolve = (): object => (current()[key] as object | undefined) ?? fallback;
  return new Proxy(fallback, {
    get(_target, prop) {
      if (prop === RAW) return fallback;
      return Reflect.get(resolve(), prop);
    },
    has: (_target, prop) => Reflect.has(resolve(), prop),
    ownKeys: () => Reflect.ownKeys(resolve()),
    getOwnPropertyDescriptor(_target, prop) {
      const descriptor = Reflect.getOwnPropertyDescriptor(resolve(), prop);
      return descriptor ? { ...descriptor, configurable: prop === "length" ? descriptor.configurable : true } : undefined;
    },
  }) as T;
}

/** The value as written in the code, without saved changes */
export function rawContent<T>(value: T): T {
  return ((value as Record<symbol, unknown> | null)?.[RAW] as T | undefined) ?? value;
}
