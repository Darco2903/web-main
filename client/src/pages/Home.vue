<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { CDN_SERVER_ORIGIN, MANAGER_SERVER_ORIGIN, ALTV_SERVER_ORIGIN, SHARE_SERVER_ORIGIN } from "@mod/config";

import AltvIcon from "@assets/icon-altv.svg";
import CdnIcon from "@assets/icon-cdn.svg";
import ManagerIcon from "@assets/icon-manager.svg";
import ShareIcon from "@assets/icon-share.svg";

const { t } = useI18n();

const sites = [
  { label: "CDN", url: `${CDN_SERVER_ORIGIN}/app/`, icon: CdnIcon },
  { label: "Server Manager", url: MANAGER_SERVER_ORIGIN, icon: ManagerIcon },
  { label: "Music Player", url: ALTV_SERVER_ORIGIN, icon: AltvIcon },
  { label: "Share", url: SHARE_SERVER_ORIGIN, icon: ShareIcon },
];
</script>

<template>
  <div id="home-content">
    <!-- <span class="g-text-muted">{{ t("home.welcomeMessage") }}</span> -->

    <div class="sites">
      <a
        v-for="site in sites"
        :key="site.label"
        class="site g-glass g-card g-card-hover"
        :href="site.url"
        target="_blank"
      >
        <component :is="site.icon" class="site-icon" />
        <span class="site-label">{{ site.label }}</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
/* 2 tiles per row on small screens, a single row of 4 on wide screens */
.sites {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 250px));
  justify-content: center;
  gap: 32px;
  margin-top: 40px;
}

@media (min-width: 900px) {
  .sites {
    grid-template-columns: repeat(4, minmax(0, 250px));
  }
}

.site {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  min-width: 0;
  color: var(--g-text);
  text-decoration: none;
  user-select: none;
  outline: none;

  &:focus-visible {
    box-shadow: var(--g-highlight), var(--g-ring);
  }
}

/* Icon scales with the tile width */
.site-icon {
  width: 100%;
  max-width: 160px;
  height: auto;
  aspect-ratio: 1 / 1;
}

.site-label {
  font-size: 1.1em;
  font-weight: 700;
  text-align: center;
  overflow-wrap: break-word;
}

@media (max-width: 480px) {
  .sites {
    gap: 16px;
    margin-top: 16px;
  }

  .site {
    gap: 12px;
    padding: 16px;
  }
}
</style>
