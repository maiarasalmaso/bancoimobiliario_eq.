<template>
  <section
    class="utilitie-card"
    :style="{ 'background-color': card.background }"
  >
    <div class="containerr">
      <div class="container-logo">
        <font-awesome-icon
          v-if="t(card.title) === 'ÁGUA'"
          class="logo"
          icon="faucet-drip"
        />
        <font-awesome-icon
          v-if="t(card.title) === 'ENERGIA'"
          class="logo"
          icon="bolt-lightning"
        />
      </div>
      <h1 class="title">{{ t(card.title) }}</h1>
      <div class="description">
        <p v-if="t(card.title) === 'ENERGIA'">
          {{ t('Se apenas a ENERGIA for possuída (1 Utilidade): 4 vezes o valor mostrado nos dados.') }}
        </p>
        <p v-else>
          {{ t('Se apenas a ÁGUA for possuída (1 Utilidade): 4 vezes o valor mostrado nos dados.') }}
        </p>
        <p>
          {{ t('Se ambas as Utilidades (ÁGUA e ENERGIA) forem possuídas: 10 vezes o valor mostrado nos dados.') }}
        </p>
      </div>
      <div class="mortgage">
        <p>{{ t('Valor de Hipoteca') }}</p>
        <p class="price">$ {{ card.mortgage }}</p>
      </div>
    </div>
  </section>
</template>

<script>
import { utilService } from '@/services/util.service.js'
export default {
  props: {
    card: Object,
  },
  name: 'waterwork-card-cmp',
  data() {
    return {}
  },
  created() {},
  methods: {
    t: utilService.t,
  },
}
</script>

<style></style>
