<template>
  <section class="property-modal">
    <div class="modal-container">
      <div class="title">
        <!-- <p>{{ currPLayer.name }}, do you want to buy this city?</p> -->
        <p>
          {{ currPLayer.name }},
          {{ t('Would you like to purchase {title} for ${price}?', { title: card.title, price: card.price }) }}
        </p>
        <!-- <p>{{ card.price }}$</p> -->
      </div>

      <div class="body-modal">
        <div>
          <component :is="'propertyCard'" :card="card" />
        </div>

        <div class="btns-container">
          <button @click="buyPropertyCard(card._id)">{{ t('Purchase') }}</button>
          <button @click="closePropertyModal">{{ t('Cancel') }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import propertyCard from '../cards/property-card.vue'
import { utilService } from '../../services/util.service'

export default {
  props: {
    card: Object,
  },
  name: 'city-modal',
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
    closePropertyModal() {
      this.$emit('closePropertyModal')
    },
    buyPropertyCard(cardId) {
      this.$emit('buyPropertyCard', cardId)
    },
    buyPropertyCardAndBuild(cardId) {
      this.$emit('buyPropertyCardAndBuild', cardId)
    },
  },
  components: {
    propertyCard,
  },
}
</script>

<style></style>
