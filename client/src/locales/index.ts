import { createI18n } from "vue-i18n";
import { loadSetting, saveSetting } from "@darco2903/web-common";
import { Locale } from "./types";

import en from "./en/index";
import fr from "./fr/index";

const LOCALES = Object.values(Locale);

function isLocale(lang: string | undefined): lang is Locale {
    return LOCALES.includes(lang as Locale);
}

/** The language saved in the domain cookie, else the browser one when there are texts for it */
function initialLocale(): Locale {
    const saved = loadSetting("lang", LOCALES);
    if (saved) return saved;
    const browser = navigator.language.split("-")[0];
    return isLocale(browser) ? browser : Locale.EN;
}

export const i18n = createI18n({
    legacy: false,
    locale: initialLocale(),
    fallbackLocale: Locale.EN,
    messages: {
        en,
        fr,
    },
});

/** Only an explicit choice is saved, so the browser language keeps applying until then */
export async function loadLocale(lang: Locale) {
    i18n.global.locale.value = lang;
    document.documentElement.lang = lang;
    saveSetting("lang", lang);
}

document.documentElement.lang = i18n.global.locale.value;
