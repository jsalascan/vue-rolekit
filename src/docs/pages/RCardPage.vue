<script setup lang="ts">
import { RCard, RButton, RBadge, RAvatarGroup } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const team = [{ name: 'Ana López' }, { name: 'Bruno Díaz' }, { name: 'Carla Méndez' }, { name: 'David Ruiz' }, { name: 'Elena Torres' }]
const code = {
  full: `<RCard title="Rediseño de la web" subtitle="Actualizado hace 2 h" icon="folder">
  <template #actions><RButton variant="ghost" size="sm" icon="more" icon-only aria-label="Más" /></template>
  Nueva portada, sistema de componentes y modo oscuro.
  <template #footer>
    <RAvatarGroup :people="team" size="sm" :max="3" />
    <RButton size="sm" icon-right="arrow-right">Abrir</RButton>
  </template>
</RCard>`,
  variants: `<RCard title="Default" />
<RCard variant="outline" title="Outline" />
<RCard variant="accent" title="Accent" />
<RCard variant="inverse" title="Inverse" />`,
  interactive: `<RCard href="/guia">
  <span class="kicker">Guía · 2 min</span>
  <strong class="titulo">Empieza en dos minutos</strong>
  <span>Instala, importa la hoja de estilos y pinta tu primer botón.</span>
</RCard>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Completa" description="Cabecera con icono, acciones, cuerpo y pie con borde." :code="code.full">
      <RCard title="Rediseño de la web" subtitle="Actualizado hace 2 h" icon="folder" style="width: min(400px, 100%)">
        <template #actions><RButton variant="ghost" size="sm" icon="more" icon-only aria-label="Más" /></template>
        <p style="margin: 0; color: var(--rk-muted)">Nueva portada, sistema de componentes y modo oscuro.</p>
        <div class="demo-row" style="gap: 6px"><RBadge tone="accent">Diseño</RBadge><RBadge>Q1</RBadge></div>
        <template #footer>
          <RAvatarGroup :people="team" size="sm" :max="3" style="margin-right: auto" />
          <RButton size="sm" icon-right="arrow-right">Abrir</RButton>
        </template>
      </RCard>
    </DocExample>
    <DocExample title="Variantes" description="accent e inverse sirven para destacar una tarjeta entre otras, como en el portfolio." :code="code.variants" align="stretch">
      <div class="demo-grid">
        <RCard title="Default" subtitle="Superficie grafito" icon="grid" />
        <RCard variant="outline" title="Outline" subtitle="Solo borde" icon="grid" />
        <RCard variant="accent" title="Accent" subtitle="Relleno lima" icon="zap" />
        <RCard variant="inverse" title="Inverse" subtitle="Contraste máximo" icon="moon" />
      </div>
    </DocExample>
    <DocExample title="Interactiva" description="Con href o interactive es un enlace: el borde se tiñe y la flecha gira hacia el destino." :code="code.interactive">
      <div class="links">
        <RCard href="#interactiva">
          <span class="links__kicker">Guía · 2 min</span>
          <strong class="links__title">Empieza<br />en dos minutos</strong>
          <span class="links__text">Instala, importa la hoja de estilos y pinta tu primer botón.</span>
        </RCard>
        <RCard href="#interactiva" variant="accent">
          <span class="links__kicker">Referencia · 53</span>
          <strong class="links__title">Todos los<br />componentes</strong>
          <span class="links__text">Props, eventos y slots de cada uno, con ejemplos que puedes copiar.</span>
        </RCard>
      </div>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'title / subtitle', type: 'string', description: 'Cabecera.' },
          { name: 'icon', type: 'IconName', description: 'Icono en un chip junto al título.' },
          { name: 'variant', type: `'default' | 'outline' | 'accent' | 'inverse'`, default: `'default'`, description: 'Estilo.' },
          { name: 'padding', type: `'none' | 'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Relleno interior.' },
          { name: 'interactive', type: 'boolean', default: 'false', description: 'Efecto al pasar el ratón.' },
          { name: 'href', type: 'string', description: 'La tarjeta entera es un enlace.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[
        { name: 'default', description: 'Cuerpo.' },
        { name: 'header', description: 'Sustituye título y subtítulo.' },
        { name: 'actions', description: 'Botones a la derecha de la cabecera.' },
        { name: 'media', description: 'Imagen a sangre arriba.' },
        { name: 'footer', description: 'Pie con borde superior.' },
      ]" />
    </template>
  </DocPage>
</template>

<style scoped>
.links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  width: min(640px, 100%);
}
@media (max-width: 640px) {
  .links { grid-template-columns: 1fr; }
}
.links__kicker {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.7;
}
.links__title {
  margin-top: 18px;
  font-family: var(--rk-font-display);
  font-size: 1.7rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.045em;
}
.links__text {
  font-size: 0.875rem;
  line-height: 1.5;
  opacity: 0.72;
}
</style>
