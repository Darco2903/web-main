<script setup lang="ts">
import { nextTick, onUnmounted, ref, useId, watch } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";

import ThemeSwitcher from "@comp/UpperPanel/ThemeSwitcher.vue";
import LanguageSwitcher from "@comp/UpperPanel/LanguageSwitcher.vue";

const { t } = useI18n();
const route = useRoute();

const menuId = useId();
const open = ref(false);
const root = ref<HTMLElement>();
const button = ref<HTMLButtonElement>();
const menu = ref<HTMLElement>();

function openMenu() {
  open.value = true;
  // the current choice first, so it is what gets announced
  nextTick(() => {
    const target =
      menu.value?.querySelector<HTMLElement>('[aria-pressed="true"]') ?? menu.value?.querySelector("button");
    target?.focus();
  });
}

/** Focus goes back to the button, unless the menu closes because something else was picked */
function closeMenu(returnFocus: boolean) {
  if (!open.value) return;
  open.value = false;
  if (returnFocus) button.value?.focus();
}

function toggle() {
  if (open.value) closeMenu(true);
  else openMenu();
}

function onPointerDown(e: PointerEvent) {
  if (!root.value?.contains(e.target as Node)) closeMenu(false);
}

// on the document: Safari doesn't focus buttons on click, so focus may not be inside the menu
function onKeydown(e: KeyboardEvent) {
  if (e.key !== "Escape") return;
  e.preventDefault();
  closeMenu(true);
}

// tabbing out closes it; relatedTarget is null when focus goes nowhere (click on the menu padding)
function onFocusOut(e: FocusEvent) {
  const next = e.relatedTarget as Node | null;
  if (next && !root.value?.contains(next)) closeMenu(false);
}

function removeListeners() {
  document.removeEventListener("pointerdown", onPointerDown, true);
  document.removeEventListener("keydown", onKeydown);
}

watch(open, (isOpen) => {
  if (isOpen) {
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeydown);
  } else {
    removeListeners();
  }
});

watch(
  () => route.fullPath,
  () => closeMenu(false),
);

onUnmounted(removeListeners);
</script>

<template>
  <div ref="root" class="settings" @focusout="onFocusOut">
    <button
      ref="button"
      type="button"
      class="g-btn g-btn-ghost g-btn-icon g-btn-sm settings-button"
      :aria-label="t('upperPanel.settings')"
      :title="t('upperPanel.settings')"
      aria-haspopup="dialog"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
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
        <circle cx="12" cy="12" r="3" />
        <path
          d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
        />
      </svg>
    </button>

    <Transition name="settings-menu">
      <div
        v-show="open"
        :id="menuId"
        ref="menu"
        class="settings-menu g-glass-strong"
        role="dialog"
        :aria-label="t('upperPanel.settings')"
      >
        <!-- the groups carry the same names as aria-label -->
        <div class="settings-field">
          <span class="g-label" aria-hidden="true">{{ t("common.theme.label") }}</span>
          <ThemeSwitcher />
        </div>

        <div class="settings-field">
          <span class="g-label" aria-hidden="true">{{ t("upperPanel.language") }}</span>
          <LanguageSwitcher />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.settings {
  position: relative;
  display: flex;
}

.g-btn.settings-button {
  svg {
    width: 18px;
    height: 18px;
  }

  &[aria-expanded="true"] {
    background: var(--g-hover);
  }
}

@media (pointer: coarse) {
  .g-btn.settings-button {
    width: 44px;
    height: 44px;
  }
}

/* inside the navbar, whose backdrop-filter keeps a nested one from blurring the page: opaque */
.settings-menu.g-glass-strong {
  position: absolute;
  top: calc(100% + 24px);
  right: 0;
  /* above the navbar content, the navbar itself (z-index 100) stays under the Confirm dialog */
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-sizing: border-box;
  width: max-content;
  max-width: calc(100vw - 16px);
  padding: 14px;
  border-radius: var(--g-radius-lg);
  background: var(--g-surface-solid);
  transform-origin: top right;
}

/* the button is not at the right edge of the navbar there: anchored to the navbar instead
   (sticky, so it is the containing block) to stay inside the screen */
@media (max-width: 480px) {
  .settings {
    position: static;
  }

  .settings-menu.g-glass-strong {
    top: calc(100% + 8px);
    max-width: 100%;
  }
}

.settings-field {
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  .g-segmented {
    align-self: stretch;
  }

  /* the segmented buttons, in the child components */
  :deep(button) {
    flex: 1;
  }
}

.settings-menu-enter-active,
.settings-menu-leave-active {
  transition:
    opacity 120ms,
    transform 120ms;
}

.settings-menu-enter-from,
.settings-menu-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .settings-menu-enter-active,
  .settings-menu-leave-active {
    transition: none;
  }
}
</style>
