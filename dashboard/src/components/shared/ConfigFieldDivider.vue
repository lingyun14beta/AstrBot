<template>
  <v-divider class="config-field-divider" />
</template>

<style scoped>
.config-field-divider {
  margin: 0 16px;
  max-width: calc(100% - 32px);
  border-color: color-mix(in srgb, var(--astrbot-color-text) 8%, transparent);
  opacity: 1;
}

:global(html[data-theme="dark"] .config-field-divider) {
  border-color: color-mix(in srgb, var(--astrbot-color-text) 14%, transparent);
}

@media (max-width: 600px) {
  .config-field-divider {
    display: none;
  }
}
</style>
