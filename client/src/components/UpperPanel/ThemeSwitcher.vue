<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useThemeStore, type Theme } from "@store/theme";

const themeStore = useThemeStore();
const { t } = useI18n();

const themes: Theme[] = ["system", "light", "dark"];
</script>

<template>
  <div class="g-segmented theme-switcher" role="group" :aria-label="t('common.theme.label')">
    <button
      v-for="theme in themes"
      :key="theme"
      type="button"
      :aria-pressed="themeStore.theme === theme"
      :aria-label="t(`common.theme.${theme}`)"
      :title="t(`common.theme.${theme}`)"
      @click="themeStore.setTheme(theme)"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <template v-if="theme === 'system'">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </template>
        <template v-else-if="theme === 'light'">
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
          />
        </template>
        <path v-else d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.theme-switcher > button {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 6px 10px;

  svg {
    width: 16px;
    height: 16px;
  }
}

@media (pointer: coarse) {
  .theme-switcher > button {
    min-width: 44px;
    min-height: 44px;
  }
}
</style>
