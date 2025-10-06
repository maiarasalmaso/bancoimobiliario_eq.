export const utilService = {
  makeId,
  debounce,
  getRandomInt,
  getRandomColor,
  getLoremIpsum,
  loadFromStorage,
  saveToStorage,
  loadFromSessionStorage,
  saveToSessionStorage,
  delay,
  t,
  setLocale,
  getLocale,
  initI18n,
}
function makeId(length = 5) {
  var txt = ''
  var possible =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  for (var i = 0; i < length; i++) {
    txt += possible.charAt(Math.floor(Math.random() * possible.length))
  }
  return txt
}

function delay(ms = 1500) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function debounce(func, wait) {
  let timeout

  return function executedFunction(...args) {
    //rest-makes the args to an array
    const later = () => {
      clearTimeout(timeout)
      func(...args) //spread-from array to vars
    }

    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function getRandomColor() {
  var color = '#'
  for (var i = 0; i < 6; i++) {
    color += Math.floor(Math.random() * 10)
  }
  return color
}

function getRandomInt(min, max) {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min) + min) //The maximum is exclusive and the minimum is inclusive
}

function getLoremIpsum(length = 5) {
  const words = [
    'The sky',
    'above',
    'the port',
    'was',
    'the color of television',
    'tuned',
    'to',
    'a dead channel',
    '.',
    'All',
    'this happened',
    'more or less',
    '.',
    'I',
    'had',
    'the story',
    'bit by bit',
    'from various people',
    'and',
    'as generally',
    'happens',
    'in such cases',
    'each time',
    'it',
    'was',
    'a different story',
    '.',
    'It',
    'was',
    'a pleasure',
    'to',
    'burn',
  ]
  let sentence = ''
  while (length > 0) {
    sentence += words[getRandomInt(0, words.length - 1)] + ' '
    length--
  }
  return sentence.trim()
}

function loadFromStorage(key) {
  var val = localStorage.getItem(key)
  return val ? JSON.parse(val) : null
}

function saveToStorage(key, val) {
  localStorage[key] = JSON.stringify(val)
}

function loadFromSessionStorage(key) {
  var val = sessionStorage.getItem(key)
  return val ? JSON.parse(val) : null
}

function saveToSessionStorage(key, val) {
  sessionStorage[key] = JSON.stringify(val)
}

// i18n: Simple localization utilities
let _locale = loadFromStorage('locale') || 'pt'
const i18nMap = {
  pt: {
    'Game Over': 'Fim do Jogo',
    Winner: 'Vencedor',
    'Game Over! Winner: {name}': 'Fim do Jogo! Vencedor: {name}',
    Unknown: 'Desconhecido',

    'Taxa de Processamento': 'Taxa de Processamento',
    Equipamento: 'Equipamento',
    'Linha de Produção Otimizada': 'Linha de Produção Otimizada',
    'Parada Técnica': 'Parada Técnica',
    'Etapa de Logística': 'Etapa de Logística',

    Chance: 'Sorte',
    'Community chest': 'Cofre Comunitário',
    'Community Chest': 'Cofre Comunitário',
    'Income tax': 'Tributo de Produção',
    'Luxury Tax': 'Taxa de Qualidade Premium',
    Go: 'Partida',
    jail: 'Parada Técnica',
    'Send To Jail': 'Ir para Parada Técnica',
    Parking: 'Estacionamento',
    'Reading Railroad': 'Ferrovia Reading',
    'B. & O. Railroad': 'Ferrovia B. & O.',
    'Short Line': 'Linha Curta',
    'Pennsylvania Railroad': 'Ferrovia Pennsylvania',
    'Electric Company': 'ENERGIA',
    'Water  Works': 'ÁGUA',
    Waterworks: 'ÁGUA',
    Free: 'Livre',
    Just: 'Apenas',
    Visiting: 'Visitando',
    In: 'Na',
    Jail: 'Parada Técnica',
    'Jail / just visit': 'Parada Técnica / apenas visitando',
    'Go to': 'Vá para',
    'PAY 10%': 'PAGUE 10%',
    'OR $200': 'OU $200',
    'Throw dice': 'Rolar dados',
    Luxury: 'Luxo',
    Tax: 'Taxa',
    Pay: 'Pagar',
    'name:': 'nome:',
    'balance:': 'caixa:',
    'Would you like to buy a {item} in this city?': 'Gostaria de comprar um(a) {item} nesta cidade?',
    house: 'casa',
    hotel: 'hotel',

    'Pass the dice': 'Passe os dados',
    Turn: 'Turno',
    'Throw dice for pay !': 'Jogue os dados para pagar! ',
    'Double ! play again.': 'Dupla! Jogue novamente.',
    '3 times double.. you are going to jail': '3 duplas seguidas... você entrou em Parada Técnica',
    'You are going to jail..': 'Você entrou em Parada Técnica...',
    'Maybe next time': 'Talvez da próxima vez',
    'Condition not found': 'Condição não encontrada',
    pay: 'pague',
    pays: 'paga',
    rent: 'Taxa de Processamento',
    to: 'para',
    'is playing now': 'está jogando agora',
    'You are in jail, try to get double or pay $100': 'Você está em Parada Técnica, tente tirar dupla ou pague $100',
    'you just get out from jail, throw dice !': 'Você saiu da Parada Técnica, jogue os dados!',
    '{taxType}, pay {amount}$': '{taxType}, pague {amount}$',

    'Would you like to purchase {title} for ${price}?': 'Deseja adquirir esta Etapa de Logística ({title}) por ${price}?',
    Purchase: 'Comprar',
    Cancel: 'Cancelar',
    Yes: 'Sim',
    No: 'Não',

    DEED: 'ESCRITURA',
    Rent: 'Aluguel',
    'With 1 house': 'Com 1 casa',
    'With 2 houses': 'Com 2 casas',
    'With 3 houses': 'Com 3 casas',
    'With 4 houses': 'Com 4 casas',
    'With HOTEL': 'Com HOTEL',
    'Mortgage Value': 'Valor de Hipoteca',
    'Each house costs': 'Cada casa custa',
    'Hotels, {amount}$ plus 4 houses.': 'Hotéis, {amount}$ mais 4 casas.',
    'If a player owns ALL the lots of any color group, the rent is doubled on unimproved lots in that group.':
      'Se um jogador possui TODOS os lotes de qualquer grupo de cor, o aluguel é dobrado nos lotes sem construções desse grupo.',

    'If one Utility is owned, rent is 4 times the dice roll.':
      'Se uma "Utilidade" for possuída, o aluguel é 4 vezes o valor mostrado nos dados.',
    'If both Utilities are owned, rent is 10 times the dice roll.':
      'Se ambas as "Utilidades" forem possuídas, o aluguel é 10 vezes o valor mostrado nos dados.',

    'Se apenas a ENERGIA for possuída (1 Utilidade): 4 vezes o valor mostrado nos dados.':
      'Se apenas a ENERGIA for possuída (1 Utilidade): 4 vezes o valor mostrado nos dados.',
    'Se apenas a ÁGUA for possuída (1 Utilidade): 4 vezes o valor mostrado nos dados.':
      'Se apenas a ÁGUA for possuída (1 Utilidade): 4 vezes o valor mostrado nos dados.',
    'Se ambas as Utilidades (ÁGUA e ENERGIA) forem possuídas: 10 vezes o valor mostrado nos dados.':
      'Se ambas as Utilidades (ÁGUA e ENERGIA) forem possuídas: 10 vezes o valor mostrado nos dados.',

    Mortgage: 'Valor de Hipoteca',
    'Rent:': 'Taxa de Logística:',
    'If 2 railroads are owned': 'Se 2 Etapas de Logística forem possuídas',
    'If 3 railroads are owned': 'Se 3 Etapas de Logística forem possuídas',
    'If 4 railroads are owned': 'Se 4 Etapas de Logística forem possuídas',

    'Regras de Investimento e Desenvolvimento (ETAPA)': 'Regras de Investimento e Desenvolvimento (ETAPA)',
    'Com 1 Equipamento': 'Com 1 Equipamento',
    'Com 2 Equipamentos': 'Com 2 Equipamentos',
    'Com 3 Equipamentos': 'Com 3 Equipamentos',
    'Com 4 Equipamentos': 'Com 4 Equipamentos',
    'Custo de Cada Equipamento': 'Custo de Cada Equipamento',
    'mais 4 Equipamentos': 'mais 4 Equipamentos',
    'Regra Especial (Monopólio de ETAPA): Se um jogador possui TODOS os Termos de Concessão desta Macro-Fase (Monopólio), a Taxa de Processamento é dobrada nas Etapas sem Equipamentos de Processo.':
      'Regra Especial (Monopólio de ETAPA): Se um jogador possui TODOS os Termos de Concessão desta Macro-Fase (Monopólio), a Taxa de Processamento é dobrada nas Etapas sem Equipamentos de Processo.',
    'Equipamentos instalados': 'Equipamentos instalados',
    'Custo para construir': 'Custo para construir',
    'Preço total': 'Preço total',
    'Quantidade': 'Quantidade',
    'Comprar Equipamento': 'Comprar Equipamento',
    'Comprar {qty} Equipamentos': 'Comprar {qty} Equipamentos',
    'Posição atual': 'Posição atual',
  },
}

function setLocale(locale) {
  _locale = locale
  saveToStorage('locale', _locale)
}

function getLocale() {
  return _locale
}

function t(key, params = null) {
  const dict = i18nMap[_locale] || {}
  let res = dict[key] || key
  if (params) {
    for (const k in params) {
      res = res.replace(new RegExp(`\\{${k}\\}`, 'g'), params[k])
    }
  }
  return res
}

function initI18n(locale = _locale) {
  setLocale(locale)
}
