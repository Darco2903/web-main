<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { loadLocale } from "@loc/index";
import { Locale } from "@loc/types";

/** Written in their own language, so anyone finds theirs */
const LANGUAGES: { locale: Locale; name: string }[] = [
  { locale: Locale.EN, name: "English" },
  { locale: Locale.FR, name: "Français" },
];

const { t, locale } = useI18n();
</script>

<template>
  <div class="g-segmented language-switcher" role="group" :aria-label="t('upperPanel.language')">
    <button
      v-for="l in LANGUAGES"
      :key="l.locale"
      type="button"
      :lang="l.locale"
      :aria-pressed="locale === l.locale"
      @click="loadLocale(l.locale)"
    >
      {{ l.name }}
    </button>
  </div>
</template>

<style scoped>
.language-switcher > button {
  box-sizing: border-box;
}

@media (pointer: coarse) {
  .language-switcher > button {
    min-height: 44px;
  }
}
</style>
