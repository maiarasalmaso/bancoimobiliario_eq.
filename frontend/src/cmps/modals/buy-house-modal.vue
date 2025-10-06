<template>
  <section class="buy-house-modal">
    <div class="modal-container">
      <div class="title">
        <p>
          {{ currPLayer.name }},
          {{ t('Deseja adquirir um {item} nesta Etapa de Produção?', { item: houseHotelStr }) }}
        </p>
        <p>{{ t('Equipamentos instalados') }}: {{ installedEquipments }}</p>
        <p>{{ t('Preço total') }}: $ {{ totalCost }}</p>
      </div>

      <div class="body-modal">
        <div>
          <component :is="'propertyCard'" :card="card" />
        </div>

        <div class="quantity-container">
          <p>{{ t('Quantidade') }}: {{ selectedQty }}</p>
          <div class="quantity-options">
            <button
              v-for="q in maxQty"
              :key="q"
              class="qty-btn"
              :class="{ active: selectedQty === q }"
              @click="setQty(q)"
            >
              {{ q }}x — ${{ q * card.houseCost }}
            </button>
          </div>
        </div>

        <div class="btns-container">
          <button :disabled="hasHotel || maxQty === 0" @click="buyHouse(card._id)">{{ purchaseLabel }}</button>
          <button @click="closeModal">{{ t('Não') }}</button>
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
  name: 'buy-house-modal',
  data() {
    return {
      selectedQty: 1,
    }
  },
  computed: {
    currPLayer() {
      return this.$store.getters.currPLayer
    },
    houseHotelStr() {
      if (this.card.houses > 3) return 'Linha de Produção Otimizada'
      return 'Equipamento'
    },
    hasHotel() {
      return this.card.houses === 5
    },
    installedEquipments() {
      return Math.min(this.card.houses, 4)
    },
    // Quantidade máxima de equipamentos restantes até 4
    maxQty() {
      if (this.hasHotel) return 0
      const remaining = 4 - this.installedEquipments
      return Math.max(0, remaining)
    },
    totalCost() {
      if (this.card.houses > 4) return this.card.hotelCost
      const qty = Math.min(this.selectedQty, this.maxQty)
      return qty * this.card.houseCost
    },
    purchaseLabel() {
      const qty = Math.min(this.selectedQty, this.maxQty)
      return this.t('Comprar {qty} Equipamentos', { qty }) + ` ($${this.totalCost})`
    },
  },
  created() {},
  methods: {
    t: utilService.t,
    closeModal() {
      this.$emit('closeModal')
    },
    setQty(q) {
      this.selectedQty = q
    },
    buyHouse(cardId) {
      const quantity = Math.min(this.selectedQty, this.maxQty)
      if (quantity <= 0) return
      this.$emit('buyHouse', { cardId, quantity })
    },
  },
  components: {
    propertyCard,
  },
}
</script>

<style></style>
