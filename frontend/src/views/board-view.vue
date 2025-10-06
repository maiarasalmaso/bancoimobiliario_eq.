<template>
  <section>
    <section class="board-view" v-if="board">
      <div class="board-container">
        <component
          :is="cmp"
          :class="'tile tile-' + idx"
          v-for="(cmp, idx) in board.cmpsOrder"
          :key="idx"
          :tile="board.tiles[idx]"
          :tileIdx="idx"
        />
        <div class="center">
          <div v-if="!board.isGameOver">{{ t('Turn') }}: {{ currPLayer.name }}</div>
          <div v-else class="game-over">{{ t('Game Over') }} - {{ t('Winner') }}: {{ (board.winner && board.winner.name) || t('Unknown') }}</div>
          <!-- <button class="pass-dice" @click="swichToNextPlayer">
            {{ t('Pass the dice') }}
          </button> -->
          <div class="center-action">
            <button class="bottom-buy-equipment" :disabled="!canCenterBuyEquipment" :title="equipmentBuyTooltip" @click="centerBuyEquipment">
              {{ t('Comprar Equipamento') }}
            </button>
          </div>
        </div>

        <div class="chance">
          <div class="cards-chance">
            <p>{{ t('Chance') }}</p>
          </div>
        </div>

        <div class="communiyt">
          <div class="cards-community">
            <p>{{ t('Community chest') }}</p>
          </div>
        </div>

        <div class="logo">
          <!-- <img src="../styles/icon/Monopoly-Logo.svg" alt="" /> -->
        </div>

        <button class="pass-dice" @click="swichToNextPlayer" v-if="!board.isGameOver">
          {{ t('Pass the dice') }}
        </button>

        <diceCmp :currDice="currDice" @throwDice="throwDice" v-if="!board.isGameOver" />
      </div>

      <playersListCmp :players="board.players" />

      <updateMsgModal :updates="updates" v-if="updates.length" />

      <div>
        <div class="bg" v-if="currCard.type || msg">
          <modal
            :card="currCard"
            :msg="msg"
            @closePropertyModal="closePropertyModal"
            @buyPropertyCard="buyPropertyCard"
            @closeModal="closeModal"
            @buyRailroadCard="buyRailroadCard"
            @buyUtilityCard="buyUtilityCard"
            @doChanceTask="doChanceTask"
            @doCommunityTask="doCommunityTask"
            @buyHouse="buyHouse"
            @tryDouble="tryDouble"
            @payToJail="payToJail"
            @quizCompleted="quizCompleted"
            @quizPassed="quizPassed"
          />
        </div>
      </div>
      <router-view></router-view>
    </section>
  </section>
</template>

<script>
import startCmp from '../cmps/tiles/start-cmp.vue'
import tileCmp from '../cmps/tiles/tile-cmp.vue'
import communityCmp from '../cmps/tiles/community-cmp.vue'
import incomeCmp from '../cmps/tiles/income-cmp.vue'
import railroadCmp from '../cmps/tiles/railroad-cmp.vue'
import chanceCmp from '../cmps/tiles/chancee-cmp.vue'
import jailCmp from '../cmps/tiles/jail-cmp.vue'
import electricCmp from '../cmps/tiles/electric-cmp.vue'
import parkingCmp from '../cmps/tiles/parking-cmp.vue'
import waterWorkCmp from '../cmps/tiles/water-work-cmp.vue'
import sendToJailCmp from '../cmps/tiles/send-to-jail-cmp.vue'
import luxuryTaxCmp from '../cmps/tiles/luxury-tax-cmp.vue'
import diceCmp from '../cmps/tiles/dice-cmp.vue'
import propertyCard from '../cmps/cards/property-card.vue'
import utilityCard from '../cmps/cards/utility-card.vue'
import readingRailroadCard from '../cmps/cards/reading-railroad-card.vue'
import playersListCmp from '../cmps/players-list-cmp.vue'
import modal from '../cmps/modals/modal-cmps.vue'
import updateMsgModal from '../cmps/modals/update-msg-modal.vue'
import { utilService } from '../services/util.service'
export default {
  name: 'board-view',
  data() {
    return {
      updates: [],
      msg: '',
      turn: null,
      currCard: {},
      isNextPayByDice: {
        isTrue: false,
        payTo: null,
      },
      pendingPurchase: null,
    }
  },
  computed: {
    board() {
      return this.$store.getters.board
    },
    players() {
      return this.$store.getters.players
    },
    cards() {
      return this.$store.getters.cards
    },
    currPLayer() {
      return this.$store.getters.currPLayer
    },
    playerIdx() {
      return this.$store.getters.playerIdx
    },
    currDice() {
      return this.$store.getters.currDice
    },
    doubleCount() {
      return this.$store.getters.doubleCount
    },
    canCenterBuyEquipment() {
      try {
        let currTile = this.board.tiles[this.currPLayer.position]
        if (!currTile || currTile.type !== 'city') return false
        const playerId = this.board.currPLayer._id
        const playerIdx = this.board.players.findIndex(
          (player) => player._id === playerId
        )
        const currCard =
          this.board.players[playerIdx].propertyCards.find(
            (card) => card.title.toLowerCase() === currTile.name.toLowerCase()
          )
        if (!currCard) return false
        const cardsInCity =
          this.board.players[playerIdx].propertyCards.filter(
            (card) => card.color === currCard.color
          )
        const hasAll = cardsInCity.length === currCard.quantity
        if (!hasAll) return false
        const otherCardsInCity = cardsInCity.filter(
          (card) => card._id !== currCard._id
        )
        const isAllowed = otherCardsInCity.every((card) => {
          return card.houses >= currCard.houses
        })
        return isAllowed
      } catch (e) {
        return false
      }
    },
    equipmentBuyTooltip() {
      return this.canCenterBuyEquipment
        ? this.t('Clique para comprar Equipamento')
        : this.equipmentBuyDisabledReason
    },
    equipmentBuyDisabledReason() {
      try {
        const currTile = this.board.tiles[this.currPLayer.position]
        if (!currTile || currTile.type !== 'city')
          return this.t('Você só pode comprar Equipamento em uma Etapa (cidade).')

        const playerId = this.board.currPLayer._id
        const playerIdx = this.board.players.findIndex((player) => player._id === playerId)
        const currCard = this.board.players[playerIdx].propertyCards.find(
          (card) => card.title.toLowerCase() === currTile.name.toLowerCase()
        )
        if (!currCard) return this.t('Você não possui esta Etapa.')

        const cardsInCity = this.board.players[playerIdx].propertyCards.filter(
          (card) => card.color === currCard.color
        )
        const hasAll = cardsInCity.length === currCard.quantity
        if (!hasAll) return this.t('Você precisa possuir todas as Etapas desta cor.')

        const otherCardsInCity = cardsInCity.filter((card) => card._id !== currCard._id)
        const isAllowed = otherCardsInCity.every((card) => card.houses >= currCard.houses)
        if (!isAllowed)
          return this.t('Respeite a regra de construção uniforme: construa primeiro nas Etapas com menos Equipamentos.')

        return ''
      } catch (e) {
        return this.t('Condição não encontrada')
      }
    },
  },
  async created() {
    const boardId = this.$route.params.boardId
    console.log(boardId)
    await this.$store.dispatch({ type: 'getBoardById', boardId })
    // await this.$store.dispatch({
    //   type: 'doSteps',
    //   newPosition: 10,
    // })
    const updateMsg = `${this.currPLayer?.name} ${this.t('is playing now')}`
    this.showUpdate(updateMsg)
  },

  methods: {
    t: utilService.t,
    tryDouble() {
      console.log('try double')

      this.closeModal()
      // this.throwDice()
    },
    async payToJail() {
      console.log('pay to jail')
      await this.$store.dispatch({
        type: 'payMoney',
        playerIdx: this.playerIdx,
        amount: 100,
      })
      await this.$store.dispatch({
        type: 'getOutOfJail',
        playerIdx: this.playerIdx,
      })
      this.showUpdate(this.t('you just get out from jail, throw dice !'))
      this.closeModal()
    },
    showUpdate(update, delay = 7000) {
      this.updates.push(update)
      setTimeout(() => this.updates.shift(), delay)
    },
    showMsg(msg, delay = 7000) {
      this.msg = msg
      setTimeout(() => (this.msg = null), delay)
    },
    async swichToNextPlayer() {
      await this.$store.dispatch({
        type: 'swichToNextPlayer',
      })
      // limpar estado de compra pendente ao alternar
      this.pendingPurchase = null
      if (this.currPLayer.isInJail) {
        this.showUpdate(
          `${this.currPLayer.name}, ${this.t('You are in jail, try to get double or pay $100')}`
        )
        this.currCard.type = 'jail'
      }
    },
    async throwDice() {
      let isDubble = false
      if (this.currDice) {
        isDubble = this.currDice[0] === this.currDice[1]
        if (!isDubble) {
          if (this.currPLayer.isInJail) this.showUpdate(this.t('Maybe next time'))
          return
        }
      }
      const dice = [
        utilService.getRandomInt(1, 7),
        utilService.getRandomInt(1, 7),
      ]
      // var dice = [1, 1]

      await this.$store.dispatch({ type: 'throwDice', dice })
      if (this.isNextPayByDice?.isTrue) {
        this.payByDice()
        return
      }
      const isThreeTimesDouble = this.checkDubbleCount()
      if (isThreeTimesDouble) {
        this.goToJail()
        return
      }
      this.doSteps()
    },
    checkDubbleCount() {
      if (this.currDice[0] === this.currDice[1]) {
        if (this.doubleCount >= 2) {
          this.showUpdate(this.t('3 times double.. you are going to jail'))
          return true
        }
        this.showUpdate(this.t('Double ! play again.'))
        return false
      }
    },
    async payByDice(times = 10) {
      let payTo = this.isNextPayByDice.payTo
      await this.$store.dispatch({ type: 'payByDice', times, payTo })
      this.isNextPayByDice = {}
    },
    async doSteps() {
      let newPosition =
        this.currPLayer.position + this.currDice[0] + this.currDice[1]
      if (newPosition > 39) newPosition -= 40

      await this.$store.dispatch({
        type: 'doSteps',
        newPosition,
      })
      this.checkCondition()
    },
    async buyPropertyCardAndBuild(cardId) {
      const blockedPos = this.currPLayer?.blockedPurchaseAtPos
      if (typeof blockedPos === 'number' && blockedPos === this.currPLayer.position) {
        this.showUpdate(this.t('Compra bloqueada nesta etapa neste turno devido a erro no quiz.'))
        return
      }
      const card = this.cards.propertyCards.find((c) => c._id === cardId)
      const purchaseAmount = card?.price || this.currCard?.price || null
      this.pendingPurchase = { type: 'propertyCard', cardId, price: purchaseAmount, title: card?.title, buildAfter: true }
      this.openQuiz({ stageType: 'propertyCard', context: 'purchase', purchaseAmount })
    },
    async buyPropertyCard(cardId) {
      const blockedPos = this.currPLayer?.blockedPurchaseAtPos
      if (typeof blockedPos === 'number' && blockedPos === this.currPLayer.position) {
        this.showUpdate(this.t('Compra bloqueada nesta etapa neste turno devido a erro no quiz.'))
        return
      }
      const card = this.cards.propertyCards.find((c) => c._id === cardId)
      const purchaseAmount = card?.price || this.currCard?.price || null
      this.pendingPurchase = { type: 'propertyCard', cardId, price: purchaseAmount, title: card?.title }
      this.openQuiz({ stageType: 'propertyCard', context: 'purchase', purchaseAmount })
    },
    async buyRailroadCard(cardId) {
      const blockedPos = this.currPLayer?.blockedPurchaseAtPos
      if (typeof blockedPos === 'number' && blockedPos === this.currPLayer.position) {
        this.showUpdate(this.t('Compra bloqueada nesta etapa neste turno devido a erro no quiz.'))
        return
      }
      const card = this.cards.railroadsCards.find((c) => c._id === cardId)
      const purchaseAmount = card?.price || this.currCard?.price || null
      this.pendingPurchase = { type: 'railroadCard', cardId, price: purchaseAmount, title: card?.title }
      this.openQuiz({ stageType: 'railroadCard', context: 'purchase', purchaseAmount })
    },
    async buyUtilityCard(cardId) {
      const blockedPos = this.currPLayer?.blockedPurchaseAtPos
      if (typeof blockedPos === 'number' && blockedPos === this.currPLayer.position) {
        this.showUpdate(this.t('Compra bloqueada nesta etapa neste turno devido a erro no quiz.'))
        return
      }
      const card = this.cards.utilitiesCards.find((c) => c._id === cardId)
      const purchaseAmount = card?.price || this.currCard?.price || null
      this.pendingPurchase = { type: 'utilityCard', cardId, price: purchaseAmount, title: card?.title }
      this.openQuiz({ stageType: 'utilityCard', context: 'purchase', purchaseAmount })
    },
    closePropertyModal() {
      this.currCard = {}
    },
    openCommunityModal() {
      const length = this.cards.communityChestCards.length
      let cardIdx = utilService.getRandomInt(0, length)
      // let cardIdx = 13
      this.currCard = this.cards.communityChestCards[cardIdx]
    },
    openChanceModal() {
      const length = this.cards.chanceCards.length
      let cardIdx = utilService.getRandomInt(0, length)
      // let cardIdx = 0
      this.currCard = this.cards.chanceCards[cardIdx]
    },
    async doCommunityTask() {
      const playerPosBefore = this.currPLayer.position
      await this.$store.dispatch({
        type: 'doCommunityTask',
        card: this.currCard,
      })
      this.currCard = {}
      const playerPosAfter = this.currPLayer.position
      const isPlayerMoved = playerPosAfter !== playerPosBefore
      if (isPlayerMoved) this.checkCondition()
    },
    async doChanceTask() {
      const playerPosBefore = this.currPLayer.position
      await this.$store.dispatch({
        type: 'doChanceTask',
        card: this.currCard,
      })
      this.currCard = {}
      const playerPosAfter = this.currPLayer.position
      const isPlayerMoved = playerPosAfter !== playerPosBefore
      if (isPlayerMoved) this.checkCondition()
    },
    openRailroadModal(name) {
      const cardIdx = this.cards.railroadsCards.findIndex((card) => {
        console.log(card.title + '===' + name)
        return card.title === name
      })
      this.currCard = { ...this.cards.railroadsCards[cardIdx], type: 'railroadCard' }
    },
    openUtilityModal(name) {
      const cardIdx = this.cards.utilitiesCards.findIndex(
        (card) => card.name === name
      )
      this.currCard = { ...this.cards.utilitiesCards[cardIdx], type: 'utilityCard' }
    },
    openPropertyModal(name) {
      const cardIdx = this.cards.propertyCards.findIndex(
        (card) => card.title === name
      )
      this.currCard = { ...this.cards.propertyCards[cardIdx], type: 'propertyCard' }
    },
    closeModal() {
      this.currCard = {}
      this.msg = ''
    },
    // Abre diretamente o modal de construção para a etapa atual
    centerBuyEquipment() {
      try {
        let currTile = this.board.tiles[this.currPLayer.position]
        if (!currTile) return
        this.openBuyHouseModal(currTile.name)
      } catch (e) {}
    },
    // Abre o Quiz com contexto e tipo de etapa
    openQuiz({ stageType, context, taxAmount, purchaseAmount }) {
      this.currCard = {
        type: 'quiz',
        stageType,
        context,
        taxAmount: taxAmount || null,
        purchaseAmount: purchaseAmount || null,
      }
    },
    // Resultado do Quiz
    async quizCompleted({ outcome, correctCount, stageType, context, passed }) {
      const correct = outcome === 'correct'
      if (context === 'tax') {
        const base = this.currCard?.taxAmount || 0
        const modulated = correct ? Math.floor(base * 0.5) : Math.floor(base * 1.5)
        await this.$store.dispatch({ type: 'payTax', pay: modulated })
        const msg = correct
          ? this.t('Acerto! Taxa de Processamento com desconto de {amount}$', { amount: modulated })
          : this.t('Erro! Taxa de Processamento com penalidade de {amount}$', { amount: modulated })
        this.showUpdate(msg, 7000)
      } else if (context === 'purchase') {
        const purchase = this.pendingPurchase
        if (correct && purchase) {
          if (purchase.type === 'propertyCard') {
            await this.$store.dispatch({ type: 'buyPropertyCard', cardId: purchase.cardId })
            if (purchase.buildAfter) this.openBuyHouseModal(purchase.title)
          } else if (purchase.type === 'railroadCard') {
            await this.$store.dispatch({ type: 'buyRailroadCard', cardId: purchase.cardId })
          } else if (purchase.type === 'utilityCard') {
            await this.$store.dispatch({ type: 'buyUtilityCard', cardId: purchase.cardId })
          }
          await this.$store.dispatch({ type: 'setBlockedPurchaseAtPos', playerIdx: this.playerIdx, pos: null })
          await this.$store.dispatch({ type: 'collectMoney', playerIdx: this.playerIdx, amount: 100 })
          this.showUpdate(this.t('Compra confirmada após acerto no quiz. Bônus +$100.'))
          await this.$store.dispatch({
            type: 'addHistoryEntry',
            playerIdx: this.playerIdx,
            entry: {
              kind: 'purchase',
              title: purchase.title,
              amount: purchase.price,
              outcome: 'correct',
              note: `Quiz correto em compra de ${purchase.title}`,
            },
          })
        } else if (!correct && purchase) {
          const penalty = Math.floor((purchase.price || 0) * 0.2)
          if (penalty > 0) {
            await this.$store.dispatch({ type: 'payMoney', playerIdx: this.playerIdx, amount: penalty })
          }
          await this.$store.dispatch({ type: 'setBlockedPurchaseAtPos', playerIdx: this.playerIdx, pos: this.currPLayer.position })
          await this.$store.dispatch({
            type: 'addHistoryEntry',
            playerIdx: this.playerIdx,
            entry: {
              kind: 'purchase_blocked',
              title: purchase.title,
              amount: -penalty,
              outcome: 'wrong',
              note: `Quiz errado. Compra bloqueada e penalidade de $${penalty}.`,
            },
          })
          this.showUpdate(this.t('Compra bloqueada por erro no quiz. Penalidade aplicada de {amount}$.', { amount: penalty }))
        }
      }
      this.currCard = {}
      this.msg = ''
      this.pendingPurchase = null
    },
    // Passar o risco para o próximo jogador
    quizPassed() {
      // Fecha modal e continua sem pagamento imediato; o próximo jogador assumirá o risco em seu turno
      this.currCard = {}
      this.msg = ''
      this.showUpdate(this.t('Desafio passado. Ganhos limitados, risco transferido.'))
    },
    async payTax(taxType) {
      let pay
      if (taxType === 'Income tax') pay = 200
      else if (taxType === 'Luxury Tax') pay = 75
      else if (taxType === 'Water  Works') pay = 100
      // Abrir quiz antes do pagamento de taxa
      this.openQuiz({ stageType: 'tax', context: 'tax', taxAmount: pay })
      // Mensagem informativa
      this.msg = this.t('{taxType}, taxa base {amount}$', { taxType, amount: pay })
    },
    async collectMoney() {
      await this.$store.dispatch({
        type: 'collectMoney',
        playerIdx: this.playerIdx,
        amount: 200,
      })
    },
    async goToJail() {
      console.log(this.playerIdx)
      await this.$store.dispatch({
        type: 'goToJail',
        playerIdx: this.playerIdx,
      })
    },
    checkCondition() {
      let currTile = this.board.tiles[this.currPLayer.position]
      const isTileFree = !currTile.owner || !Object.keys(currTile.owner).length
      const isMyTail = currTile.owner?._id === this.currPLayer._id
      if (isTileFree) {
        switch (currTile.type) {
          case 'go':
            console.log('go / swich')
            // this.collectMoney()
            break
          case 'city':
            console.log('city / swich')
            this.openPropertyModal(currTile.name)
            break
          case 'chance':
            this.openChanceModal()
            break
          case 'jail':
            console.log('jail / swich')
            this.showUpdate(this.t('You are going to jail..'))
            this.goToJail()
            break
          case 'visit':
            console.log('visit / swich')
            break
          case 'railroad':
            console.log('Railroad / swich')
            this.openRailroadModal(currTile.name)
            break
          case 'utility':
            console.log('utility / swich')
            this.openUtilityModal(currTile.name)

            break
          case 'tax':
            console.log('tax / swich')
            this.payTax(currTile.name)
            break
          case 'communityChest':
            this.openCommunityModal()
            break
          case 'parking':
            console.log('parking / swich')
            break
          default:
            // some code
            this.$alert('Condition not found')
        }
      } else if (isMyTail) {
        if (currTile.type === 'city') {
          // this.showUpdate('Your city')
          const hasAllCities = this.hasAllCities()
          const isCanBuyMore = this.isAllowedToBuyHouse()
          if (!hasAllCities) {
            // this.showUpdate('')

            if (!isCanBuyMore) this.showUpdate('')
          }
          if (hasAllCities & isCanBuyMore) this.openBuyHouseModal(currTile.name)
        }
      } else {
        // TILE IS NOT FREE..
        const isNextPayByDice = this.board.currPLayer.isNextPayByDice?.isTrue
        if (isNextPayByDice) {
          this.isNextPayByDice.isTrue = true //maybe save this on state ??
          this.isNextPayByDice.payTo = currTile.owner
          // this.$alert(this.t('Throw dice for pay !'))
          this.showUpdate(this.t('Throw dice for pay !'))
        } else if (
          currTile.type === 'city' ||
          currTile.type === 'railroad' ||
          currTile.type === 'utility'
        ) {
          console.log('payRent')
          this.payRent(currTile)
        }
      }
    },
    async payRent(currTile) {
      const amount = await this.$store.dispatch({
        type: 'payRent',
        currTile,
      })
      const msg = `${this.currPLayer.name} ${this.t('pays')} $${amount} ${this.t('rent')}, ${this.t('to')} ${currTile.owner.name}`
      this.showUpdate(msg, 7000)
    },
    openBuyHouseModal(name) {
      const cardIdx = this.board.players[
        this.playerIdx
      ].propertyCards.findIndex((card) => card.title === name)
      this.currCard = {
        ...this.board.players[this.playerIdx].propertyCards[cardIdx],
      }
      this.currCard.type = 'buyHouse'
    },
    async buyHouse(payload) {
      const { cardId, quantity } = typeof payload === 'object' ? payload : { cardId: payload, quantity: 1 }
      for (let i = 0; i < quantity; i++) {
        await this.$store.dispatch({
          type: 'buyHouse',
          cardId,
          playerIdx: this.playerIdx,
        })
      }
      this.currCard = {}
    },
    hasAllCities() {
      let currTile = this.board.tiles[this.currPLayer.position]
      const playerId = this.board.currPLayer._id
      const playerIdx = this.board.players.findIndex(
        (player) => player._id === playerId
      )
      const currCard =
        this.board.players[playerIdx].propertyCards.find(
          (card) => card.title.toLowerCase() === currTile.name.toLowerCase()
        ) || ''
      const cardsInCity =
        this.board.players[playerIdx].propertyCards.filter(
          (card) => card.color === currCard.color
        ) || ' '
      return cardsInCity.length === currCard.quantity
    },
    isAllowedToBuyHouse() {
      let currTile = this.board.tiles[this.currPLayer.position]
      const playerId = this.board.currPLayer._id
      const playerIdx = this.board.players.findIndex(
        (player) => player._id === playerId
      )
      const currCard =
        this.board.players[playerIdx].propertyCards.find(
          (card) => card.title.toLowerCase() === currTile.name.toLowerCase()
        ) || ''
      const cardsInCity =
        this.board.players[playerIdx].propertyCards.filter(
          (card) => card.color === currCard.color
        ) || ' '

      const otherCardsInCity = cardsInCity.filter(
        (card) => card._id !== currCard._id
      )

      const isAllowed = otherCardsInCity.every((card) => {
        return card.houses >= currCard.houses
      })
      return isAllowed
    },
  },
  watch: {
    '$route.params.boardId'() {
      const boardId = this.$route.params.boardId
      if (!boardId) return
      this.$store.dispatch({ type: 'getBoardById', boardId })
    },
    'board.isGameOver'(val) {
      if (!val) return
      const winnerName = (this.board && this.board.winner && this.board.winner.name) || this.t('Unknown')
      const endMsg = this.t('Game Over! Winner: {name}', { name: winnerName })
      this.showMsg(endMsg, 15000)
      this.showUpdate(endMsg, 15000)
    },
  },
  components: {
    startCmp,
    tileCmp,
    communityCmp,
    incomeCmp,
    railroadCmp,
    chanceCmp,
    jailCmp,
    electricCmp,
    parkingCmp,
    waterWorkCmp,
    sendToJailCmp,
    luxuryTaxCmp,
    diceCmp,
    propertyCard,
    utilityCard,
    readingRailroadCard,
    modal,
    updateMsgModal,
    playersListCmp,
  },
}
</script>

<style>
.bg {
  inset: 0 0 0 0;
  position: fixed;
  background-color: rgba(0, 0, 0, 0.422);
  /* z-index: 15; */
  /* cursor: pointer; */
  z-index: 15;
  /* pointer-events: none; */
}

.pass-dice {
  grid-column: 8/10;
  grid-row: 4/4;
  z-index: 6;
  border-radius: 5px;
  border: 1px solid black;
  cursor: pointer;
}
.game-over { font-weight: bold; color: #b00020; }
</style>

<style scoped>
.center-buy-equipment {
  margin-top: 8px;
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #333;
  cursor: pointer;
  background: #f7f7f7;
}
.center-buy-equipment:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
