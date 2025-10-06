<template>
  <section class="rules-view">
    <div class="header"></div>
    <div class="container">
      <div class="content-card">


        <ol class="instructions">
          <li>Lance o dado e mova seu peão pelo tabuleiro.</li>
          <li>Ao chegar em uma Etapa do processo livre, você pode iniciar a compra; um Quiz será apresentado antes de concluir.</li>
          <li>Se acertar o Quiz de compra, a compra será efetuada e você recebe um bônus de $100; se errar, a compra será bloqueada nesta Etapa até o próximo turno e uma penalidade de 20% do valor é aplicada.</li>
          <li>Complete a categoria para instalar Equipamentos de forma uniforme nas suas Etapas.</li>
          <li>Instale de 1 a 4 Equipamentos em cada Etapa, sempre de forma uniforme entre as Etapas da mesma categoria.</li>
          <li>Pague ou receba Aluguel conforme a quantidade de Equipamentos instalados na Etapa.</li>
          <li>Aplique Taxas e custos operacionais conforme indicado nas cartas de Etapa e em eventos do jogo. Em eventos de Taxa, um Quiz pode conceder desconto por acerto ou penalidade por erro.</li>
          <li>Só instale Equipamentos quando cair novamente em uma Etapa de sua posse e tiver saldo suficiente.</li>
          <li>Realize compras e pagamentos sempre respeitando seu saldo; negocie vendas se necessário para evitar a falência.</li>
          <li>Vença ao acumular patrimônio e manter eficiência sem quebrar.</li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'rules-view',
}
</script>

<style scoped>
.rules-view {
  height: 100vh;
  width: 100vw;
  background: url('https://images-na.ssl-images-amazon.com/images/S/pv-target-images/aa22f7bd40726af6afd9c54799b3cbe996ade4542b502f08f8d64e832f2e18b1._RI_.jpg');
  background-size: cover;
  background-position: center;
}
.header { height: 10vh; }
.container {
  display: flex;
  min-height: 80vh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.content-card {
  width: 92%;
  max-width: 900px;
  background: #ffffffcc;
  backdrop-filter: blur(2px);
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.18);
  padding: 20px 24px;
  text-align: center;
  line-height: 1.5;
}
.subtitle { color: #333; margin: 12px 0 18px; }
.instructions {
  list-style: decimal inside;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}
.instructions li {
  width: 100%;
  max-width: 760px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0,0,0,0.12);
  padding: 12px 14px;
}
</style>