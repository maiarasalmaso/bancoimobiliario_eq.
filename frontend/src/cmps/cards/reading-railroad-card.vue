<template>
  <section class="reading-railroad-card">
    <div class="containerr">
      <div class="container-logo">
        <i class="logo drawing fa fa-subway"></i>
      </div>
      <h1 class="title">{{ t(card.title) }}</h1>
      <div class="rent">
        <p>{{ t('Rent:') }}</p>
        <p>{{ card.rent }}$</p>
      </div>

      <div class="if">
        <p>{{ t('If 2 railroads are owned') }}</p>
        <p>{{ card.ifTwoCards }}$</p>
      </div>

      <div class="if">
        <p>{{ t('If 3 railroads are owned') }}</p>
        <p>{{ card.ifthreeCards }}$</p>
      </div>
      <div class="if">
        <p>{{ t('If 4 railroads are owned') }}</p>
        <p>{{ card.ifFourCards }}$</p>
      </div>

      <div class="mortgage">
        <p>{{ t('Mortgage') }}</p>
        <p>{{ card.mortgage }}$</p>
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
  name: 'reading-railroad-card',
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
