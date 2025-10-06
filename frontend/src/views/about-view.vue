<template>
  <section class="about-view">
    <div class="allCards">
      <div class="container" v-if="cards">
        <div class="cards">
          <propertyCard
            v-for="card in cards.propertyCards"
            :key="card._id"
            :card="card"
          />

          <utilityCard
            v-for="card in cards.utilitiesCards"
            :key="card._id"
            :card="card"
          />

          <readingRailroadCard
            v-for="card in cards.railroadsCards"
            :key="card._id"
            :card="card"
          />

          <communityChestCard
            v-for="card in cards.communityChestCards"
            :key="card._id"
            :card="card"
          />

          <chanceCards
            v-for="card in cards.chanceCards"
            :key="card._id"
            :card="card"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import propertyCard from '../cmps/cards/property-card.vue'
import utilityCard from '../cmps/cards/utility-card.vue'
import readingRailroadCard from '../cmps/cards/reading-railroad-card.vue'
import communityChestCard from '../cmps/cards/community-chest-card.vue'
import chanceCards from '../cmps/cards/chance-card.vue'
import { boardService } from '../services/board/board-service'
export default {
  name: 'about-view',
  data() {
    return {}
  },
  computed: {
    cards() {
      return this.$store.getters.cards
    },
  },
  async created() {
    await this.ensureBoard()
  },
  methods: {
    async ensureBoard() {
      try {
        if (!this.$store.getters.board) {
          const boards = await this.$store.dispatch({ type: 'getBoards' })
          if (boards && boards.length) {
            await this.$store.dispatch({ type: 'getBoardById', boardId: boards[0]._id })
          } else {
            const players = [
              boardService.getNewPlayer('Jogador 1'),
              boardService.getNewPlayer('Jogador 2'),
            ]
            await this.$store.dispatch({ type: 'getNewBoard', players })
          }
        }
      } catch (err) {
        console.error('Falha ao carregar o tabuleiro para a página Sobre:', err)
      }
    },
  },
  components: {
    propertyCard,
    utilityCard,
    readingRailroadCard,
    communityChestCard,
    chanceCards,
  },
}
</script>

<style>
.cards {
  width: 90%;

  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
}
</style>
