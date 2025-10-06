<template>
  <section class="income-cmp" :title="t('Income tax')">
    <p>{{ t('Income tax') }}</p>
    <p>{{ t('PAY 10%') }}</p>
    <p>{{ t('OR $200') }}</p>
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
  name: 'income-cmp',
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
