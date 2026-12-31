/** Three quick questions for each grammar topic. The first option is always the right one; the page mixes them.
 *  [sentence with ___, [right, wrong, wrong], Portuguese meaning, [why in English, why in Portuguese]] */
export const quizzes = {
  'to-be': [
    ['She ___ my sister.', ['is', 'are', 'am'], 'Ela é minha irmã.', ['*He, she* and *it* go with `is`.', '*He, she* e *it* andam com `is`.']],
    ['___ you at home yesterday?', ['Were', 'Was', 'Are'], 'Você estava em casa ontem?', ['Yesterday is the past, and *you* goes with `were`.', 'Ontem é passado, e *you* anda com `were`.']],
    ['I ___ hungry.', ['’m not', 'not am', 'don’t'], 'Eu não estou com fome.', ['`Not` comes after the verb: *I am not, I’m not*.', '`Not` vem depois do verbo: *I am not, I’m not*.']],
  ],
  'simple-present': [
    ['She ___ in a bank.', ['works', 'work', 'working'], 'Ela trabalha em um banco.', ['With *he, she* and *it*, the verb gets an -s.', 'Com *he, she* e *it*, o verbo ganha um -s.']],
    ['___ you like pizza?', ['Do', 'Does', 'Are'], 'Você gosta de pizza?', ['*You* asks with `do`.', '*You* pergunta com `do`.']],
    ['He ___ coffee.', ['doesn’t drink', 'don’t drink', 'doesn’t drinks'], 'Ele não bebe café.', ['`Doesn’t` already carries the -s, so *drink* stays simple.', '`Doesn’t` já leva o -s, então *drink* fica simples.']],
  ],
  'present-continuous': [
    ['I ___ dinner right now.', ['am making', 'making', 'am make'], 'Estou fazendo o jantar agora.', ['You need both parts: `am` and `-ing`.', 'Você precisa das duas partes: `am` e `-ing`.']],
    ['What ___ doing?', ['are you', 'you are', 'do you'], 'O que você está fazendo?', ['In a question, `are` comes before *you*.', 'Na pergunta, `are` vem antes de *you*.']],
    ['They ___ to the party.', ['aren’t coming', 'don’t coming', 'aren’t come'], 'Eles não vêm para a festa.', ['The negative is `aren’t` plus the verb with -ing.', 'A negativa é `aren’t` mais o verbo com -ing.']],
  ],
  'simple-past': [
    ['We ___ a movie last night.', ['watched', 'watch', 'have watched'], 'Vimos um filme ontem à noite.', ['*Last night* is over, so use the simple past.', '*Last night* já acabou, então use o *simple past*.']],
    ['Did you ___ my message?', ['see', 'saw', 'seen'], 'Você viu minha mensagem?', ['`Did` already shows the past, so *see* stays simple.', '`Did` já mostra o passado, então *see* fica simples.']],
    ['I ___ to work yesterday.', ['didn’t go', 'didn’t went', 'don’t go'], 'Eu não fui trabalhar ontem.', ['After `didn’t`, the verb stays simple: *go*.', 'Depois de `didn’t`, o verbo fica simples: *go*.']],
  ],
  'past-continuous': [
    ['I was ___ when you called.', ['sleeping', 'sleep', 'slept'], 'Eu estava dormindo quando você ligou.', ['After `was`, use the verb with -ing.', 'Depois de `was`, use o verbo com -ing.']],
    ['What ___ doing at eight last night?', ['were you', 'was you', 'you were'], 'O que você estava fazendo às oito, ontem à noite?', ['*You* goes with `were`, and `were` comes first.', '*You* anda com `were`, e `were` vem antes.']],
    ['They ___ listening.', ['weren’t', 'wasn’t', 'didn’t'], 'Eles não estavam ouvindo.', ['*They* goes with `were`.', '*They* anda com `were`.']],
  ],
  future: [
    ['I ___ call you tomorrow.', ['will', 'going to', 'am'], 'Eu te ligo amanhã.', ['`Will` works alone. The other way needs *am*: *I’m going to call you.*', '`Will` funciona sozinho. O outro jeito precisa de *am*: *I’m going to call you.*']],
    ['___ you going to travel this year?', ['Are', 'Will', 'Do'], 'Você vai viajar este ano?', ['`Going to` always comes with *am, is* or *are*.', '`Going to` sempre vem com *am, is* ou *are*.']],
    ['I ___ forget. I promise.', ['won’t', 'don’t will', 'willn’t'], 'Não vou esquecer. Prometo.', ['`Will` and *not* become `won’t`.', '`Will` e *not* viram `won’t`.']],
  ],
  'present-perfect': [
    ['___ you ever been to Canada?', ['Have', 'Did', 'Are'], 'Você já foi ao Canadá?', ['`Have` trades places with *you* to make the question.', '`Have` troca de lugar com *you* para formar a pergunta.']],
    ['I have never ___ sushi.', ['eaten', 'ate', 'eat'], 'Nunca comi sushi.', ['After `have`, use the third form: *eat, ate, eaten*.', 'Depois de `have`, use a terceira forma: *eat, ate, eaten*.']],
    ['I ___ her yesterday.', ['saw', 'have seen', 'have saw'], 'Eu a vi ontem.', ['You said when, so use the simple past.', 'Você disse quando, então use o *simple past*.']],
  ],
  modals: [
    ['She can ___ very well.', ['swim', 'to swim', 'swims'], 'Ela sabe nadar muito bem.', ['After a modal, the verb stays simple.', 'Depois de um modal, o verbo fica simples.']],
    ['___ me, please?', ['Can you help', 'You can help', 'Do you can help'], 'Você pode me ajudar, por favor?', ['Swap *you* and `can`. Modals don’t need *do*.', 'Troque *you* e `can` de lugar. Modais não precisam de *do*.']],
    ['It’s not allowed. You ___ smoke here.', ['can’t', 'don’t can', 'can’t to'], 'Não é permitido. Você não pode fumar aqui.', ['The negative goes on the modal: `can’t`.', 'A negativa fica no próprio modal: `can’t`.']],
  ],
  questions: [
    ['Where ___?', ['do you live', 'you live', 'you do live'], 'Onde você mora?', ['After *where*, bring `do` and then the person.', 'Depois de *where*, traga `do` e depois a pessoa.']],
    ['___ she speak English?', ['Does', 'Do', 'Is'], 'Ela fala inglês?', ['*She* asks with `does`.', '*She* pergunta com `does`.']],
    ['He ___ tired.', ['isn’t', 'doesn’t', 'don’t'], 'Ele não está cansado.', ['*Tired* isn’t a verb, so use `is` and *not*.', '*Tired* não é verbo, então use `is` e *not*.']],
  ],
  articles: [
    ['It takes about ___ hour.', ['an', 'a', 'the'], 'Leva mais ou menos uma hora.', ['The h is silent, so *hour* starts with a vowel sound.', 'O h é mudo, então *hour* começa com som de vogal.']],
    ['___ sun is really hot today.', ['The', 'A', 'An'], 'O sol está muito quente hoje.', ['Everybody knows which sun you mean.', 'Todo mundo sabe de qual sol você fala.']],
    ['In general, I like ___.', ['dogs', 'the dogs', 'a dog'], 'Em geral, eu gosto de cachorros.', ['To talk in general, use the plural with no article.', 'Para falar em geral, use o plural sem artigo.']],
  ],
  prepositions: [
    ['My birthday is ___ May.', ['in', 'on', 'at'], 'Meu aniversário é em maio.', ['Months and years go with `in`.', 'Meses e anos andam com `in`.']],
    ['The meeting is ___ 3 p.m.', ['at', 'on', 'in'], 'A reunião é às 15h.', ['Clock times go with `at`.', 'Horas do relógio andam com `at`.']],
    ['Happy birthday! This gift is ___ you.', ['for', 'to', 'at'], 'Feliz aniversário! Este presente é para você.', ['`For` shows who it’s meant for.', '`For` mostra para quem é.']],
  ],
  countable: [
    ['I need some ___.', ['information', 'informations', 'an information'], 'Preciso de algumas informações.', ['*Information* has no plural and no *an*.', '*Information* não tem plural nem aceita *an*.']],
    ['How ___ eggs do we need?', ['many', 'much', 'any'], 'De quantos ovos precisamos?', ['You can count eggs, so use `many`.', 'Dá para contar ovos, então use `many`.']],
    ['Can you give me ___?', ['some advice', 'an advice', 'some advices'], 'Você pode me dar um conselho?', ['*Advice* can’t be counted in English.', '*Advice* não é contável em inglês.']],
  ],
  quantifiers: [
    ['There isn’t ___ milk left.', ['any', 'many', 'a few'], 'Não sobrou leite.', ['Milk is a mass, and negatives go with `any`.', 'Leite é massa, e a negativa anda com `any`.']],
    ['I have ___ friends in Canada.', ['a few', 'a little', 'much'], 'Tenho alguns amigos no Canadá.', ['You can count friends, so use `a few`.', 'Dá para contar amigos, então use `a few`.']],
    ['How ___ does it cost?', ['much', 'many', 'few'], 'Quanto custa?', ['Money and prices ask with `how much`.', 'Dinheiro e preço perguntam com `how much`.']],
  ],
  pronouns: [
    ['Can you call ___?', ['me', 'I', 'my'], 'Você pode me ligar?', ['After the verb, use the object: `me`.', 'Depois do verbo, use o objeto: `me`.']],
    ['This phone is ___.', ['mine', 'my', 'me'], 'Este celular é meu.', ['With no noun after it, use `mine`.', 'Sem substantivo depois, use `mine`.']],
    ['___ is raining.', ['It', 'There', 'He'], 'Está chovendo.', ['Weather always needs `it` as the subject.', 'O clima sempre precisa de `it` como sujeito.']],
  ],
  comparatives: [
    ['This bag is ___ than mine.', ['bigger', 'more big', 'biggest'], 'Esta bolsa é maior que a minha.', ['Short words get -er.', 'Palavras curtas ganham -er.']],
    ['She’s ___ person I know.', ['the nicest', 'the nicer', 'most nice'], 'Ela é a pessoa mais legal que eu conheço.', ['One out of the whole group: `the` and -est.', 'Uma entre todas: `the` e -est.']],
    ['My English is ___ than before.', ['better', 'gooder', 'more good'], 'Meu inglês está melhor que antes.', ['*Good* changes completely: *good, better, the best*.', '*Good* muda por completo: *good, better, the best*.']],
  ],
  'gerund-infinitive': [
    ['I want ___ home.', ['to go', 'going', 'go'], 'Quero ir para casa.', ['*Want* asks for `to`.', '*Want* pede `to`.']],
    ['She enjoys ___.', ['reading', 'to read', 'read'], 'Ela gosta de ler.', ['*Enjoy* asks for -ing.', '*Enjoy* pede -ing.']],
    ['Thanks for ___ me.', ['helping', 'help', 'to help'], 'Obrigado por me ajudar.', ['After a preposition such as *for*, use -ing.', 'Depois de uma preposição como *for*, use -ing.']],
  ],
  conditionals: [
    ['If it ___, we’ll stay home.', ['rains', 'will rain', 'rained'], 'Se chover, vamos ficar em casa.', ['After `if`, use the present. *Will* goes in the other half.', 'Depois de `if`, use o presente. *Will* fica na outra metade.']],
    ['If I ___ rich, I’d travel the world.', ['were', 'am', 'will be'], 'Se eu fosse rico, viajaria pelo mundo.', ['It’s imagined, so use the past form with `would`.', 'É imaginário, então use a forma do passado com `would`.']],
    ['If you need help, ___ me.', ['call', 'calls', 'to call'], 'Se precisar de ajuda, me ligue.', ['To tell someone what to do, use the simple verb.', 'Para dizer a alguém o que fazer, use o verbo simples.']],
  ],
  passive: [
    ['This phone was ___ in China.', ['made', 'make', 'making'], 'Este celular foi feito na China.', ['After `was`, use the third form: *make, made, made*.', 'Depois de `was`, use a terceira forma: *make, made, made*.']],
    ['___ the tickets sold online?', ['Are', 'Do', 'Did'], 'Os ingressos são vendidos online?', ['The passive asks with *to be*.', 'A voz passiva pergunta com *to be*.']],
    ['My bag ___ stolen.', ['was', 'did', 'is been'], 'Minha bolsa foi roubada.', ['Something happened to the bag: `was` and the third form.', 'Algo aconteceu com a bolsa: `was` e a terceira forma.']],
  ],
  relative: [
    ['I have a friend ___ lives in Boston.', ['who', 'which', 'what'], 'Tenho um amigo que mora em Boston.', ['For people, use `who`.', 'Para pessoas, use `who`.']],
    ['This is the book ___ I told you about.', ['that', 'what', 'who'], 'Este é o livro de que eu te falei.', ['For things, use `that` or `which`, never *what*.', 'Para coisas, use `that` ou `which`, nunca *what*.']],
    ['The woman ___ called you is here.', ['who', 'she', 'which'], 'A mulher que te ligou está aqui.', ['`Who` links the two ideas about the same person.', '`Who` liga as duas ideias sobre a mesma pessoa.']],
  ],
  'used-to': [
    ['I ___ live here, but I moved.', ['used to', 'use to', 'am used to'], 'Eu morava aqui, mas me mudei.', ['A past habit that is over: `used to`.', 'Um hábito do passado que acabou: `used to`.']],
    ['Did you ___ play soccer?', ['use to', 'used', 'using to'], 'Você jogava futebol?', ['`Did` already shows the past, so write *use to*.', '`Did` já mostra o passado, então escreva *use to*.']],
    ['She ___ like coffee. Now she loves it.', ['didn’t use to', 'doesn’t use to', 'isn’t used to'], 'Ela não gostava de café. Agora ela adora.', ['It was true before and it changed.', 'Era verdade antes e mudou.']],
  ],
};
