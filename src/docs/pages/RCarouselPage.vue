<script setup lang="ts">
import { ref } from 'vue'
import { RCarousel, RImage, RCard, RAvatar, RRating } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const base = import.meta.env.BASE_URL
const slides = ['lima', 'grafito', 'ondas', 'rejilla'].map((n) => ({ src: `${base}demo/${n}.jpg`, alt: `Ilustración ${n}` }))
const quotes = [
  { name: 'Ana García', role: 'Front-end en Acme', text: 'Los dejé en producción en una tarde. El teclado funciona en todo.' },
  { name: 'Luis Pérez', role: 'Diseñador', text: 'Por fin una librería Vue que no parece una plantilla.' },
  { name: 'Marta Ruiz', role: 'CTO en Nube', text: 'Las docs con vídeos nos ahorraron muchas preguntas.' },
  { name: 'Iván Sanz', role: 'Freelance', text: 'Tokens claros, modo oscuro gratis y cero dependencias.' },
]
const i = ref(0)
const code = {
  basic: `<RCarousel v-model="i" :items="slides" :autoplay="4000" v-slot="{ item }">
  <RImage :src="item.src" :alt="item.alt" ratio="16/10" />
</RCarousel>`,
  multi: `<RCarousel :items="quotes" :per-view="2" :loop="false" v-slot="{ item }">
  <RCard>…</RCard>
</RCarousel>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Galería con autoplay" description="Arrastra, usa ← → o los puntos. Se para al pasar el ratón; el punto activo se llena con el tiempo." :code="code.basic" align="stretch">
      <RCarousel v-slot="{ item }" v-model="i" :items="slides" :autoplay="4000" label="Galería">
        <RImage :src="item.src" :alt="item.alt" ratio="16/10" :lazy="false" />
      </RCarousel>
    </DocExample>
    <DocExample title="Varios por vista" :code="code.multi" align="stretch">
      <RCarousel v-slot="{ item }" :items="quotes" :per-view="2" :loop="false" label="Opiniones">
        <RCard style="height: 100%">
          <RRating :model-value="5" readonly size="sm" />
          <p class="quote">«{{ item.text }}»</p>
          <div class="who">
            <RAvatar :name="item.name" size="sm" />
            <span class="who__text"><strong>{{ item.name }}</strong><small>{{ item.role }}</small></span>
          </div>
        </RCard>
      </RCarousel>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'items', type: 'T[]', description: 'Elementos; cada uno se pinta con el slot.' },
          { name: 'modelValue', type: 'number', default: '0', description: 'Índice actual (v-model).' },
          { name: 'perView', type: 'number', default: '1', description: 'Visibles a la vez (1 en móvil).' },
          { name: 'gap', type: 'number', default: '16', description: 'Separación en px.' },
          { name: 'autoplay', type: 'number', default: '0', description: 'Avance automático en ms.' },
          { name: 'loop', type: 'boolean', default: 'true', description: 'Vuelve al principio.' },
          { name: 'arrows / dots', type: 'boolean', default: 'true', description: 'Controles.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'default', type: '{ item, index, active }', description: 'Contenido de cada diapositiva.' }]" />
    </template>
  </DocPage>
</template>

<style scoped>
.quote {
  margin: 12px 0 16px;
  font-size: 1rem;
  line-height: 1.5;
}
.who {
  display: flex;
  align-items: center;
  gap: 10px;
}
.who__text {
  display: flex;
  flex-direction: column;
  font-size: 0.875rem;
}
.who small {
  color: var(--rk-muted);
}
</style>
