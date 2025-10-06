<template>
  <section class="jail-out-modal">
    <div class="container">
      <div>
        <p>
          {{ currPLayer.name }},
          {{ t('Você está em Parada Técnica, deseja pagar $100 ou tentar tirar dupla?') }}
        </p>
      </div>
      <div>
        <button @click="tryDouble">{{ t('Tentar dupla!') }}</button>
        <button @click="payToJail">{{ t('Pagar $100') }}</button>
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
  name: 'jail-out-modal',
  data() {
    return {}
  },
  computed: {
    currPLayer() {
      return this.$store.getters.currPLayer
    },
  },
  created() {},
  methods: {
    t: utilService.t,
    tryDouble() {
      this.$emit('tryDouble')
    },
    payToJail() {
      this.$emit('payToJail')
    },
  },
  components: {},
}
</script>

<style></style>
