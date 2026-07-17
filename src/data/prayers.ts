import { Prayer } from '../types'

export const DEFAULT_PRAYERS: Prayer[] = [
  {
    id: 'pai-nosso',
    title: 'Pai Nosso',
    text: `Pai Nosso que estais nos Céus,
santificado seja o Vosso nome,
venha a nós o Vosso reino,
seja feita a Vossa vontade,
assim na terra como no Céu.

O pão nosso de cada dia nos dai hoje,
perdoai as nossas ofensas,
assim como nós perdoamos
a quem nos tem ofendido,
e não nos deixeis cair em tentação,
mas livrai-nos do mal.

Amém.`,
    category: 'general',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'ave-maria',
    title: 'Ave Maria',
    text: `Ave Maria, cheia de graça,
o Senhor é convosco,
bendita sois vós entre as mulheres
e bendito é o fruto do vosso ventre, Jesus.

Santa Maria, Mãe de Deus,
rogai por nós, pecadores,
agora e na hora de nossa morte.

Amém.`,
    category: 'general',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'gloria-ao-pai',
    title: 'Glória ao Pai',
    text: `Glória ao Pai e ao Filho
e ao Espírito Santo,
como era no princípio,
agora e sempre,
por todos os séculos dos séculos.

Amém.`,
    category: 'general',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'anjo-da-guarda-manha',
    title: 'Oração ao Anjo da Guarda (Manhã)',
    text: `Santo Anjo do Senhor,
meu zeloso guardador,
se a ti me confiou a piedade divina,
sempre me rege, guarda, governa e ilumina.

Neste novo dia que começa,
acompanhai-me em cada passo,
protegei-me do mal
e guiai-me pelos caminhos do bem.

Amém.`,
    category: 'morning',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'oracao-manha',
    title: 'Oração da Manhã',
    text: `Senhor, mais um dia começa
e meu coração se enche de gratidão.
Obrigado pela vida, pela saúde
e por mais uma chance de servi-Lo.

Abençoai este dia que se inicia.
Que eu possa realizar tudo com amor,
paciência e dedicação.
Que minha vida seja um testemunho
do Vosso amor para todos ao meu redor.

Guiai meus passos, iluminai minha mente
e fortalecei meu coração.

Amém.`,
    category: 'morning',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'oracao-refeicoes',
    title: 'Oração antes das Refeições',
    text: `Abençoai, Senhor,
este alimento que vamos tomar.
Dai pão a quem tem fome
e fome de justiça a quem tem pão.

Amém.`,
    category: 'meals',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'acao-gracas-refeicao',
    title: 'Ação de Graças pelas Refeições',
    text: `Obrigado, Senhor, pelo alimento
que nos destes para nutrir nosso corpo.
Que não nos esqueçamos
de todos aqueles que sofrem a fome.
Que possamos partilhar
do que recebemos com generosidade.

Amém.`,
    category: 'meals',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'oracao-trabalho',
    title: 'Oração antes do Trabalho',
    text: `Senhor Jesus,
que trabalhaste como carpinteiro em Nazaré,
abençoai o trabalho que realizarei hoje.

Que eu possa ser instrumento de bondade,
de competência e de serviço.
Que meu trabalho contribua
para o bem de todos.

Guardai-me da preguiça, da inveja
e de qualquer desonestidade.
Que eu trabalhe com alegria
e dedique tudo à Vossa glória.

Amém.`,
    category: 'work',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'oracao-academia',
    title: 'Oração para a Academia',
    text: `Senhor, meu Deus,
Vós criastes este corpo que habito.
Ajudai-me a cuidar dele com responsabilidade,
pois é templo do Espírito Santo.

Que este exercício me fortaleça
não apenas no corpo, mas também no espírito.
Que eu tenha disciplina, determinação
e a sabedoria de conhecer meus limites.

Protegei-me de lesões
e que eu use a saúde conquistada
para melhor servir ao próximo.

Amém.`,
    category: 'exercise',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'oracao-dormir',
    title: 'Oração antes de Dormir',
    text: `Senhor, o dia chegou ao fim.
Obrigado por tudo que me concedestes:
as alegrias, os desafios e até os momentos difíceis,
pois em tudo há uma lição.

Perdoai-me pelos erros que cometi hoje,
pelas palavras ditas sem amor,
pelos momentos em que me esqueci de Vós.

Enquanto descanso, guardai-me em Vosso amor.
Que meu sono seja tranquilo
e que ao despertar eu possa servir-Vos com renovado vigor.

Em Vossas mãos entrego minha vida.

Amém.`,
    category: 'sleep',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'sao-francisco',
    title: 'Oração de São Francisco',
    text: `Senhor, fazei-me instrumento de Vossa paz.
Onde houver ódio, que eu leve o amor;
onde houver ofensa, que eu leve o perdão;
onde houver discórdia, que eu leve a união;
onde houver dúvida, que eu leve a fé;
onde houver erro, que eu leve a verdade;
onde houver desespero, que eu leve a esperança;
onde houver tristeza, que eu leve a alegria;
onde houver trevas, que eu leve a luz.

Ó Mestre, fazei que eu procure mais
consolar do que ser consolado;
compreender do que ser compreendido;
amar do que ser amado.

Pois é dando que se recebe,
é perdoando que se é perdoado,
e é morrendo que se vive para a vida eterna.

Amém.`,
    category: 'general',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'salmo-23',
    title: 'Salmo 23 – O Senhor é meu Pastor',
    text: `O Senhor é meu pastor, nada me faltará.
Em verdes pastagens ele me faz repousar
e me conduz a águas tranquilas;
ele restaura minhas forças.

Pelos caminhos retos ele me guia,
por amor ao seu nome.

Mesmo que eu caminhe pelo vale da sombra da morte,
não temerei mal nenhum, pois estais comigo;
Vosso cajado e Vosso báculo
me enchem de confiança.

Preparais uma mesa à minha frente,
diante de meus inimigos;
ungis com óleo a minha cabeça,
meu cálice transborda.

Bondade e misericórdia me acompanharão
todos os dias da minha vida,
e habitarei na casa do Senhor
por longos dias.`,
    category: 'general',
    isCustom: false,
    createdAt: 0,
  },
  {
    id: 'acao-gracas-geral',
    title: 'Oração de Ação de Graças',
    text: `Obrigado, Senhor, por tudo.
Pela vida que Vós me destes,
pela família e pelos amigos,
pela saúde e pelo sustento.

Obrigado pelos momentos difíceis
que me fizeram crescer,
pelas bênçãos que muitas vezes
não soube reconhecer.

Que meu coração seja sempre
transbordante de gratidão,
e que eu nunca esqueça
de Vosso amor infinito por mim.

Amém.`,
    category: 'gratitude',
    isCustom: false,
    createdAt: 0,
  },
]

export const CATEGORY_LABELS: Record<string, string> = {
  morning: 'Manhã',
  meals: 'Refeições',
  work: 'Trabalho',
  exercise: 'Exercício',
  sleep: 'Dormir',
  general: 'Geral',
  gratitude: 'Gratidão',
  evening: 'Noite',
}
