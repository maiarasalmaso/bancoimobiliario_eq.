<template>
  <section class="community-cmp" :title="t('Community chest')">
    <p>{{ t('Community chest') }}</p>

    <i class="drawing fa fa-cube"></i>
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
  name: 'community-cmp',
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
