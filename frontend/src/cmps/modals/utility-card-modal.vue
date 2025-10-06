<template>
  <section class="utility-card-modal">
    <div class="modal-container">
      <div class="title">
        <!-- <p>{{ currPLayer.name }}, do you want to buy this company?</p> -->
        <p>
          {{ currPLayer.name }},
          {{ t('Would you like to purchase {title} for ${price}?', { title: card.title, price: card.price }) }}
        </p>
        <!-- <p>{{ card.price }}$</p> -->
      </div>

      <div class="body-modal">
        <div>
          <component :is="'utilityCard'" :card="card" />
        </div>

        <div class="btns-container">
          <button @click="buyUtilityCard(card._id)">{{ t('Yes') }}</button>
          <button @click="closeModal">{{ t('No') }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import utilityCard from '../cards/utility-card.vue'
import { utilService } from '../../services/util.service'
export default {
  props: {
    card: Object,
  },
  name: 'utility-card-modal',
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
    buyUtilityCard(cardId) {
      this.$emit('buyUtilityCard', cardId)
    },
  },
  components: {
    utilityCard,
  },
}
</script>

<style></style>
