import { readonly, ref } from "vue";
import { defineStore } from "pinia";
import { THEMES, loadSetting, saveSetting, type Theme } from "@darco2903/web-common";

export type { Theme };

export const useThemeStore = defineStore("theme", () => {
    const theme = ref<Theme>("system");

    function setTheme(newTheme: Theme, save: boolean = true) {
        theme.value = newTheme;

        if (save) {
            saveSetting("theme", newTheme);
        }

        if (newTheme === "system") {
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            newTheme = prefersDark ? "dark" : "light";
        }
        applyTheme(newTheme);
    }

    /**
     * Elements transition only some of their properties (background fades, text and gradients
     * switch at once), so a theme change shows a mix of both themes for a moment.
     * Transitions are turned off during the switch, and the page crossfades instead when supported.
     */
    function applyTheme(resolved: "light" | "dark") {
        const root = document.documentElement;
        const current = root.getAttribute("data-theme");
        if (current === resolved) return;

        const swap = () => root.setAttribute("data-theme", resolved);
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        root.classList.add("theme-switching");

        if (current !== null && !reducedMotion && "startViewTransition" in document) {
            document.startViewTransition(swap).finished.finally(() => root.classList.remove("theme-switching"));
        } else {
            swap();
            // apply the new theme with transitions still off, then turn them back on
            getComputedStyle(root).color;
            requestAnimationFrame(() => root.classList.remove("theme-switching"));
        }
    }

    /** The theme saved in the domain cookie, shared with the other apps */
    function getTheme(): Theme {
        return loadSetting("theme", THEMES) ?? "system";
    }

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ({ matches }) => {
        if (theme.value !== "system") return;
        // re-apply only, saving would overwrite a theme another app may have set in the cookie meanwhile
        applyTheme(matches ? "dark" : "light");
    });

    return {
        // state
        theme: readonly(theme),

        // actions
        setTheme,
        getTheme,
    };
});
