<template>
  <section class="luxury-tax-cmp" :title="t('Taxa de Qualidade Premium')">
    <div class="containerr">
      <span class="luxury">{{ t('Qualidade') }}</span>
      <span class="tax">{{ t('Taxa') }}</span>
      <div class="logoo">f</div>
    </div>
    <div class="footer">
      <p>{{ t('Pagar') }}</p>
      <p>{{ tile.price }}$</p>
    </div>

    <div v-if="tile.players.length" class="players">
      <div class="player" v-for="player in tile.players" :key="player">
        <font-awesome-icon
          :style="{ color: player.colorToken }"
          class="token-player"
          icon="chess-pawn"
        />
      </div>
    </div>
  </section>
</template>

<script>
import { utilService } from '@/services/util.service.js'
export default {
  props: {
    tile: Object,
  },
  name: 'luxury-tax-cmp',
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
