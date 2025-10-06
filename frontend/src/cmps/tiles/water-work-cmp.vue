<template>
  <section class="water-work-cmp">
    <div class="containerr" :title="t('Waterworks')">
      <span class="waterwoks"> {{ t('Waterworks') }} </span>
      <i class="drawing fa fa-tint"></i>
    </div>
    <p class="price">{{ tile.price }}$</p>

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
import { utilService } from '../../services/util.service'
export default {
  props: {
    tile: Object,
  },
  name: 'water-work-cmp',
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
