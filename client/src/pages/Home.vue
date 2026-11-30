<script setup lang="ts">
import { useI18n } from "vue-i18n";
import {
  CDN_SERVER_ORIGIN,
  MANAGER_SERVER_ORIGIN,
  ALTV_SERVER_ORIGIN,
  SHARE_SERVER_ORIGIN,
  MIXMATCH_SERVER_ORIGIN,
  FINANCE_SERVER_ORIGIN,
} from "@mod/config";

import AltvIcon from "@assets/icon-altv.svg";
import CdnIcon from "@assets/icon-cdn.svg";
import FinanceIcon from "@assets/icon-finance.svg";
import ManagerIcon from "@assets/icon-manager.svg";
import MixmatchIcon from "@assets/icon-mixmatch.svg";
import ShareIcon from "@assets/icon-share.svg";

const { t } = useI18n();

const sites = [
  { label: "CDN", url: `${CDN_SERVER_ORIGIN}/app/`, icon: CdnIcon },
  { label: "Server Manager", url: MANAGER_SERVER_ORIGIN, icon: ManagerIcon },
  { label: "Music Player", url: ALTV_SERVER_ORIGIN, icon: AltvIcon },
  { label: "Share", url: SHARE_SERVER_ORIGIN, icon: ShareIcon },
  { label: "Mixmatch", url: MIXMATCH_SERVER_ORIGIN, icon: MixmatchIcon },
  { label: "Finance", url: FINANCE_SERVER_ORIGIN, icon: FinanceIcon },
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
      >
        <component :is="site.icon" class="site-icon" />
        <span class="site-label">{{ site.label }}</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
/* 2 tiles per row on small screens, up to 4 on wide screens, an incomplete last row is centered */
.sites {
  /* resting tile shadow stays inside the gap: Opera mis-draws a glass tile's blur where the
     shadow of the tile above overlaps it (light strip at its top while the navbar repaints) */
  --g-shadow: var(--g-shadow-sm);
  --sites-gap: 32px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--sites-gap);
  max-width: calc(4 * 250px + 3 * var(--sites-gap));
  margin: 40px auto 0;
}

.site {
  flex: 0 1 calc((100% - var(--sites-gap)) / 2);
  max-width: 250px;
}

@media (min-width: 900px) {
  .site {
    flex-basis: calc((100% - 3 * var(--sites-gap)) / 4);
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

/* Mixmatch logo uses its dark variant on the dark theme */
:root[data-theme="dark"] .sites {
  --mixmatch-logo-bg: #5b2482;
}

.site-label {
  font-size: 1.1em;
  font-weight: 700;
  text-align: center;
  overflow-wrap: break-word;
}

@media (max-width: 480px) {
  .sites {
    --sites-gap: 16px;
    margin-top: 16px;
  }

  .site {
    gap: 12px;
    padding: 16px;
  }
}
</style>
