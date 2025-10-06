<template>
  <section class="community-chest-card">
    <div class="containerr">
      <p class="title">{{ t(card.title) }}</p>
      <div class="container-desc">
        <h1 class="description">
          {{ t(card.description) }}
        </h1>
      </div>
      <div class="img-container">
        <img class="img-cc" src="../../styles/images/1.png" alt="" />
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
  name: 'community-chest-card',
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
