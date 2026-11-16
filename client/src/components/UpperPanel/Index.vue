<script setup lang="ts">
import { RouterLink } from "vue-router";
import { useStore as useUserStore } from "@store/user";
import { STATUS_SERVER_ORIGIN } from "@mod/config";

import SettingsMenu from "@comp/UpperPanel/SettingsMenu.vue";
import UserAccount from "@comp/UpperPanel/Account/Index.vue";

// as an <img>: inline, its gradient id would clash with the one in icon-cdn.svg
import mainIconUrl from "@assets/icon-main.svg?url";

const userStore = useUserStore();
</script>

<template>
  <header id="upper-panel" class="g-navbar g-glass">
    <div class="upper-panel-left">
      <RouterLink to="/" class="logo" aria-label="Home">
        <img :src="mainIconUrl" alt="" />
      </RouterLink>

      <nav class="upper-panel-nav">
        <a
          :href="STATUS_SERVER_ORIGIN"
          class="g-btn g-btn-ghost g-btn-sm"
          v-show="userStore.isAdmin()"
          target="_blank"
          rel="noopener noreferrer"
          >Status</a
        >
      </nav>
    </div>

    <div class="upper-panel-right">
      <SettingsMenu />
      <UserAccount />
    </div>
  </header>
</template>

<style scoped>
#upper-panel {
  position: sticky;
  top: 16px;
  z-index: 100;
}

@media (max-width: 480px) {
  #upper-panel {
    top: 10px;
    gap: 8px;
    padding: 10px 12px;
  }
}

.upper-panel-left {
  display: flex;
  align-items: center;
  gap: 24px;
  min-width: 0;
}

.upper-panel-nav {
  display: flex;
  gap: 4px;
  min-width: 0;
}

.logo {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  /* 44px hit area around the 40px icon, the negative margin keeps the layout of a 40px box */
  padding: 2px;
  margin: -2px;
  border-radius: 50%;
  outline: none;
  transition:
    transform var(--g-duration),
    box-shadow var(--g-duration);

  img {
    width: 40px;
    height: 40px;
  }

  @media (hover: hover) {
    &:hover {
      transform: scale(1.06);
    }
  }

  &:focus-visible {
    box-shadow: var(--g-ring);
  }
}

.upper-panel-right {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

@media (max-width: 480px) {
  .upper-panel-left,
  .upper-panel-right {
    gap: 8px;
  }
}
</style>
