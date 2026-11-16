import { DOMAIN, setCookie } from "@darco2903/web-common";

/**
 * Settings shared by every app of the domain (theme, language), kept in cookies of the parent
 * domain so a choice made in one app applies to all of them. The cookie is the source of truth,
 * localStorage is only read once to migrate the value saved by older versions.
 */
export type SharedSetting = "theme" | "lang";

const MAX_AGE = 365 * 24 * 60 * 60; // 1 year, in seconds

/** web-common's getCookie matches by prefix, "lang" would also match a "language" cookie */
function readCookie(name: string): string | undefined {
    const prefix = name + "=";
    const row = document.cookie.split(/;\s*/).find((row) => row.startsWith(prefix));
    return row?.slice(prefix.length);
}

export function saveSetting(name: SharedSetting, value: string) {
    setCookie(name, value, {
        path: "/",
        domain: DOMAIN,
        maxAge: MAX_AGE,
        sameSite: "Lax",
        secure: window.location.protocol === "https:",
    });
}

/** The saved value when it is one of `values`, migrating it from localStorage if needed */
export function loadSetting<T extends string>(name: SharedSetting, values: readonly T[]): T | undefined {
    const isValid = (value: string | null | undefined): value is T => values.includes(value as T);

    const cookie = readCookie(name);
    if (isValid(cookie)) return cookie;

    const stored = localStorage.getItem(name);
    if (isValid(stored)) {
        saveSetting(name, stored);
        localStorage.removeItem(name);
        return stored;
    }
    return undefined;
}
