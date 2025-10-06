<template>
  <section class="send-to-jail-cmp" :title="t('Send To Jail')">
    <div class="containerr">
      <span>{{ t('Go to') }}</span>
      <i class="drawing fa fa-gavel"></i>
      <span>{{ t('Jail') }}</span>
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
import { utilService } from '../../services/util.service'
export default {
  props: {
    tile: Object,
  },
  name: 'send-to-jail-cmp',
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
