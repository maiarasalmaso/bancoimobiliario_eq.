<template>
  <section class="quiz-modal">
    <div class="quiz-card">
      <header>
        <h3>{{ title }}</h3>
        <p class="subtitle">{{ subtitle }}</p>
      </header>

      <section v-if="phase === 'decision'" class="decision">
        <p>
          Você tem 15 segundos para decidir: responde o desafio ou PASSA o risco
          para o próximo jogador.
        </p>
        <div class="timer">Tempo restante: {{ decisionTimeLeft }}s</div>
        <div class="actions">
          <button class="primary" @click="startQuiz">Responder</button>
          <button class="secondary" @click="passChallenge">Passar</button>
        </div>
      </section>

      <section v-else class="questions">
        <div class="question-header">
          <div>Questão {{ currIdx + 1 }} / 1</div>
          <div class="timer">Tempo: {{ answerTimeLeft }}s</div>
        </div>
        <div class="question-body">
          <p class="q">{{ currQuestion.q }}</p>
          <ul class="options">
            <li v-for="opt in currQuestion.options" :key="opt.key">
              <button
                :class="['option', selected === opt.key ? 'selected' : '']"
                @click="selectAnswer(opt.key)"
              >
                {{ opt.key }}) {{ opt.txt }}
              </button>
            </li>
          </ul>
        </div>
        <footer class="footer" v-if="selected !== null">
          <button class="primary" @click="next">Confirmar</button>
        </footer>
        <div class="feedback" v-if="showFeedback">
          <strong>Você marcou {{ feedback.chosen }}; correto é {{ feedback.correct }}</strong>
        </div>
      </section>
    </div>
  </section>
</template>

<script>
export default {
  name: 'quiz-modal',
  props: {
    card: Object,
  },
  data() {
    return {
      phase: 'decision',
      decisionTimeLeft: 15,
      answerTimeLeft: 10,
      decisionTimer: null,
      answerTimer: null,
      questions: [],
      currIdx: 0,
      selected: null,
      correctCount: 0,
      showFeedback: false,
      feedback: { chosen: null, correct: null },
      feedbackTimer: null,
      isFinalizing: false,
    }
  },
  computed: {
    stageType() {
      // card.stageType: 'propertyCard' | 'railroadCard' | 'utilityCard' | 'tax'
      return this.card?.stageType || 'propertyCard'
    },
    passed() {
      return !!this.card?.passed
    },
    context() {
      // 'purchase' | 'payment'
      return this.card?.context || 'purchase'
    },
    title() {
      const map = {
        propertyCard: 'Quiz: Etapa de Produção',
        railroadCard: 'Quiz: Etapa de Logística',
        utilityCard: 'Quiz: Utilidades e Eficiência',
        tax: 'Quiz: Taxa de Processamento',
      }
      return map[this.stageType] || 'Quiz do Processo'
    },
    subtitle() {
      return this.passed
        ? 'Desafio transferido. Ganhos potenciais são limitados.'
        : 'Acerto: -50% na Taxa de Processamento (se estiver pagando) ou bonificação de capital. Erro: +50% na Taxa de Processamento.'
    },
    currQuestion() {
      return this.questions[this.currIdx] || { q: '', options: [] }
    },
  },
  created() {
    this.setupQuestions()
    this.startDecisionTimer()
  },
  beforeUnmount() {
    clearInterval(this.decisionTimer)
    clearInterval(this.answerTimer)
    clearInterval(this.feedbackTimer)
  },
  methods: {
    setupQuestions() {
      const qSets = {
        propertyCard: [
          { q: 'Qual o objetivo do malte no processo de produção de cerveja?', a: 'b', options: [
            { key: 'a', txt: 'Adicionar aroma cítrico' },
            { key: 'b', txt: 'Fornecer açúcares fermentáveis' },
            { key: 'c', txt: 'Atuar como conservante' },
            { key: 'd', txt: 'Colorir o lúpulo' },
          ]},
          { q: 'O que a mosturação controla principalmente?', a: 'c', options: [
            { key: 'a', txt: 'Pressão do tanque' },
            { key: 'b', txt: 'Tempo de fervura' },
            { key: 'c', txt: 'Perfil enzimático e conversão de amidos' },
            { key: 'd', txt: 'Carbonatação final' },
          ]},
          { q: 'Qual etapa impacta diretamente na claridade da cerveja?', a: 'a', options: [
            { key: 'a', txt: 'Filtração e cold crash' },
            { key: 'b', txt: 'Pasteurização' },
            { key: 'c', txt: 'Oxidação' },
            { key: 'd', txt: 'Moagem do grão' },
          ]},
          { q: 'Fermento saudável precisa de:', a: 'd', options: [
            { key: 'a', txt: 'Baixa temperatura sempre' },
            { key: 'b', txt: 'Excesso de oxigênio' },
            { key: 'c', txt: 'pH neutro (7.0)' },
            { key: 'd', txt: 'Nutrientes e oxigenação inicial correta' },
          ]},
          { q: 'Qual prática reduz risco de off-flavors?', a: 'b', options: [
            { key: 'a', txt: 'Exposição prolongada ao ar' },
            { key: 'b', txt: 'Sanitização rigorosa' },
            { key: 'c', txt: 'Ferver menos tempo' },
            { key: 'd', txt: 'Transbordar mosto' },
          ]},
        ],
        railroadCard: [
          { q: 'Qual KPI é crítico para logística de cerveja?', a: 'a', options: [
            { key: 'a', txt: 'OTIF (On Time In Full)' },
            { key: 'b', txt: 'IBU' },
            { key: 'c', txt: 'SRM' },
            { key: 'd', txt: 'ABV' },
          ]},
          { q: 'O que minimiza desperdício no transporte?', a: 'd', options: [
            { key: 'a', txt: 'Rotas aleatórias' },
            { key: 'b', txt: 'Cargas semi-cheias' },
            { key: 'c', txt: 'Desconsiderar temperaturas' },
            { key: 'd', txt: 'Planejamento de rotas e cadeia fria' },
          ]},
          { q: 'Consolidação de cargas ajuda a:', a: 'b', options: [
            { key: 'a', txt: 'Aumentar custos fixos' },
            { key: 'b', txt: 'Reduzir custo por unidade' },
            { key: 'c', txt: 'Piorar lead time' },
            { key: 'd', txt: 'Aumentar devoluções' },
          ]},
          { q: 'Rastreabilidade em tempo real melhora:', a: 'c', options: [
            { key: 'a', txt: 'Somente o marketing' },
            { key: 'b', txt: 'A qualidade do malte' },
            { key: 'c', txt: 'Resposta a incidentes e visibilidade' },
            { key: 'd', txt: 'Oxidação da cerveja' },
          ]},
          { q: 'Gestão de riscos considera:', a: 'a', options: [
            { key: 'a', txt: 'Variabilidade de demanda e clima' },
            { key: 'b', txt: 'Número de lúpulos usados' },
            { key: 'c', txt: 'Somente custos variáveis' },
            { key: 'd', txt: 'Tamanho da garrafa' },
          ]},
        ],
        utilityCard: [
          { q: 'Qual utilidade é mais crítica para a produção?', a: 'c', options: [
            { key: 'a', txt: 'Ar comprimido' },
            { key: 'b', txt: 'Internet' },
            { key: 'c', txt: 'Água de qualidade controlada' },
            { key: 'd', txt: 'Gás de cozinha' },
          ]},
          { q: 'Eficiência energética reduz:', a: 'b', options: [
            { key: 'a', txt: 'ABV' },
            { key: 'b', txt: 'Custo operacional' },
            { key: 'c', txt: 'Carbonatação' },
            { key: 'd', txt: 'OTIF' },
          ]},
          { q: 'Tratamento de água controla:', a: 'd', options: [
            { key: 'a', txt: 'IBU' },
            { key: 'b', txt: 'Fermentação' },
            { key: 'c', txt: 'Rotas' },
            { key: 'd', txt: 'pH e dureza' },
          ]},
          { q: 'CO2 alimentado corretamente garante:', a: 'a', options: [
            { key: 'a', txt: 'Carbonatação estável' },
            { key: 'b', txt: 'Temperatura da sala' },
            { key: 'c', txt: 'Rótulo bem colado' },
            { key: 'd', txt: 'Maior SRM' },
          ]},
          { q: 'Monitoramento de utilidades previne:', a: 'c', options: [
            { key: 'a', txt: 'Melhoria de sabor' },
            { key: 'b', txt: 'Mais vendas' },
            { key: 'c', txt: 'Paradas técnicas inesperadas' },
            { key: 'd', txt: 'Aumento de IBU' },
          ]},
        ],
        tax: [
          { q: 'Taxa de Processamento aumenta principalmente por:', a: 'b', options: [
            { key: 'a', txt: 'Uso de mais malte' },
            { key: 'b', txt: 'Ineficiências e desperdícios' },
            { key: 'c', txt: 'Mais rótulos' },
            { key: 'd', txt: 'Menos fermento' },
          ]},
          { q: 'Desconto de 50% pode vir de:', a: 'a', options: [
            { key: 'a', txt: 'Boas práticas e acertos no quiz' },
            { key: 'b', txt: 'Ignorar sanitização' },
            { key: 'c', txt: 'Atrasar transporte' },
            { key: 'd', txt: 'Ferver menos' },
          ]},
          { q: 'Tempo de resposta sob pressão exige:', a: 'd', options: [
            { key: 'a', txt: 'Passar sempre' },
            { key: 'b', txt: 'Chutar qualquer opção' },
            { key: 'c', txt: 'Não decidir' },
            { key: 'd', txt: 'Atenção focada e conhecimento' },
          ]},
          { q: 'Passar transfere o risco de:', a: 'c', options: [
            { key: 'a', txt: 'Ganho ilimitado' },
            { key: 'b', txt: 'Desconto automático' },
            { key: 'c', txt: 'Penalidade na Taxa de Processamento' },
            { key: 'd', txt: 'Coleta de dinheiro' },
          ]},
          { q: 'Timer do Quiz é de:', a: 'b', options: [
            { key: 'a', txt: '5s decidir, 5s responder' },
            { key: 'b', txt: '15s decidir, 10s responder' },
            { key: 'c', txt: '30s decidir, 30s responder' },
            { key: 'd', txt: 'Sem limite' },
          ]},
        ],
      }
      const set = qSets[this.stageType] || qSets.propertyCard
      const idx = Math.floor(Math.random() * set.length)
      this.questions = [set[idx]]
      this.currIdx = 0
      this.correctCount = 0
    },
    startDecisionTimer() {
      this.decisionTimer = setInterval(() => {
        this.decisionTimeLeft--
        if (this.decisionTimeLeft <= 0) {
          clearInterval(this.decisionTimer)
          this.passChallenge()
        }
      }, 1000)
    },
    startQuiz() {
      clearInterval(this.decisionTimer)
      this.phase = 'quiz'
      this.startAnswerTimer()
    },
    passChallenge() {
      this.$emit('quizPassed', {
        context: this.context,
        stageType: this.stageType,
      })
    },
    startAnswerTimer() {
      this.answerTimeLeft = 10
      clearInterval(this.answerTimer)
      this.answerTimer = setInterval(() => {
        this.answerTimeLeft--
        if (this.answerTimeLeft <= 0) {
          clearInterval(this.answerTimer)
          // count as wrong
          this.next(true)
        }
      }, 1000)
    },
    selectAnswer(key) {
      this.selected = key
    },
    next(timeoutWrong = false) {
      if (this.isFinalizing) return
      this.isFinalizing = true
      const prevSelected = this.selected
      const correctKey = this.currQuestion.a
      const isCorrect = prevSelected === correctKey
      if (isCorrect) this.correctCount++
      clearInterval(this.answerTimer)
      this.feedback = { chosen: prevSelected || 'nenhuma', correct: correctKey }
      this.showFeedback = true
      this.selected = null
      clearInterval(this.feedbackTimer)
      this.feedbackTimer = setTimeout(() => {
        this.showFeedback = false
        const outcome = isCorrect ? 'correct' : 'wrong'
        this.$emit('quizCompleted', {
          outcome,
          correctCount: this.correctCount,
          context: this.context,
          stageType: this.stageType,
          passed: this.passed,
        })
      }, 1800)
    },
  },
}
</script>

<style scoped>
.quiz-modal {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 20;
}
.quiz-card {
  background: #fff;
  border-radius: 8px;
  width: 520px;
  max-width: 92vw;
  box-shadow: 0 8px 24px rgba(0,0,0,0.25);
  padding: 16px 20px;
}
header h3 {
  margin: 0;
}
.subtitle {
  margin: 4px 0 12px;
  color: #555;
  font-size: 0.95rem;
}
.decision .actions {
  display: flex;
  gap: 12px;
}
.timer { font-weight: 600; margin: 8px 0; }
.primary { background: #2b7; color: #fff; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; }
.secondary { background: #eee; color: #333; border: 1px solid #ccc; padding: 8px 12px; border-radius: 6px; cursor: pointer; }
.questions .options { list-style: none; padding: 0; margin: 10px 0; }
.option { display: block; width: 100%; text-align: left; padding: 8px 10px; border: 1px solid #ddd; border-radius: 6px; margin-bottom: 8px; background: #fafafa; cursor: pointer; }
.option.selected { background: #dff5e1; border-color: #2b7; }
.footer { display: flex; justify-content: flex-end; }
</style>