<template>
  <section class="railroad-modal">
    <div class="modal-container">
      <div class="title">
        <p>
          {{ currPLayer.name }},
          {{ t('Deseja adquirir esta etapa de Logística ({title}) por ${price}?', { title: card.title, price: card.price }) }}
        </p>
      </div>

      <div class="body-modal">
        <div>
          <component :is="'readingRailroadCard'" :card="card" />
        </div>

        <div class="btns-container">
          <button @click="buyRailroadCard(card._id)">{{ t('Sim') }}</button>
          <button @click="closeModal">{{ t('Não') }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import readingRailroadCard from '../cards/reading-railroad-card.vue'
import { utilService } from '../../services/util.service'
export default {
  props: {
    card: Object,
  },
  name: 'railroad-modal',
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
    closeModal() {
      this.$emit('closeModal')
    },
    buyRailroadCard(cardId) {
      this.$emit('buyRailroadCard', cardId)
    },
  },
  components: {
    readingRailroadCard,
  },
}
</script>

<style></style>
