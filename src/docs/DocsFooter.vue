<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <p class="footer__big">Hecho con Vue, <span class="caja">a mano.</span></p>
    <div class="footer__row">
      <p>© {{ year }} Jose Antonio Salas · Licencia MIT</p>
      <p>
        <a class="enlace" href="https://github.com/jsalascan/vue-rolekit" target="_blank" rel="noopener">GitHub</a>
        ·
        <a class="enlace" href="https://www.npmjs.com/package/vue-rolekit" target="_blank" rel="noopener">npm</a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 96px;
  padding: 40px 0 48px;
  border-top: 1px solid var(--rk-rule);
}
.footer__big {
  margin: 0 0 28px;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: clamp(2rem, 1.4rem + 2.2vw, 3.25rem);
  line-height: 0.95;
  letter-spacing: -0.045em;
}
.footer__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  font-size: 0.875rem;
  color: var(--rk-muted);
}
.footer__row p {
  margin: 0;
}
</style>
