<template>
  <section class="property-card">
    <div class="card">
      <div class="header" :style="{ 'background-color': card.color }">
        <p>{{ t('ETAPA') }}</p>
        <h1>{{ t(card.title) }}</h1>
      </div>

      <p class="stage-price">{{ t('Investimento da Etapa') }}: $ {{ card.price }}</p>
      <p class="rent">{{ t('Taxa de Processamento') }}: $ {{ card.rent }}</p>
      <div class="prices">
        <div class="container-price">
          <p class="house">{{ t('Com 1 Equipamento') }}</p>
          <span class="price">$ {{ card.oneHouse }}</span>
        </div>
        <div class="container-price">
          <p class="house">{{ t('Com 2 Equipamentos') }}</p>
          <span class="price">$ {{ card.twoHouses }}</span>
        </div>
        <div class="container-price">
          <p class="house">{{ t('Com 3 Equipamentos') }}</p>
          <span class="price">$ {{ card.threeHouses }}</span>
        </div>
        <div class="container-price">
          <p class="house">{{ t('Com 4 Equipamentos') }}</p>
          <span class="price">$ {{ card.fourHouses }}</span>
        </div>
      </div>
      <p class="hotel">{{ t('Com Linha de Produção Otimizada') }}: $ {{ card.hotel }}</p>
      <p class="mortgage">{{ t('Valor de Hipoteca') }}: $ {{ card.mortgage }}</p>
      <p class="house-cost">{{ t('Custo de Cada Equipamento') }}: $ {{ card.houseCost }}</p>
      <p class="hotel-cost">{{ t('Custo de otimização') }}: $ {{ card.hotelCostNotCalc }} {{ t('mais 4 Equipamentos') }}</p>
      <p class="description">
        {{ t('Regra Especial (Monopólio de ETAPA): Se um jogador possui TODOS os Termos de Concessão desta Macro-Fase (Monopólio), a Taxa de Processamento é dobrada nas Etapas sem Equipamentos de Processo.') }}
      </p>
    </div>
  </section>
</template>

<script>
import { utilService } from '@/services/util.service.js'
export default {
  props: {
    card: Object,
  },
  name: 'property-cmp',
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
