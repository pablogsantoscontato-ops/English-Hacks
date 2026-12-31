/** Three extra questions for the lessons on basic grammar, by lesson. The first option is always the right one; the page mixes them.
 *  [sentence with ___, [right, wrong, wrong], Portuguese meaning, [why in English, why in Portuguese]] */
export const drills = {
  'verb-to-be': [
    ['She ___ my sister.', ['is', 'are', 'am'], 'Ela é minha irmã.', ['With *he, she* and *it*, use `is`.', 'Com *he, she* e *it*, use `is`.']],
    ['___ you at home yesterday?', ['Were', 'Was', 'Are'], 'Você estava em casa ontem?', ['Yesterday is the past, and *you* goes with `were`.', 'Ontem é passado, e com *you* se usa `were`.']],
    ['I ___ hungry.', ['am not', 'not am', 'don’t'], 'Eu não estou com fome.', ['`Not` comes after the verb: *I am not, I’m not*.', '`Not` vem depois do verbo: *I am not, I’m not*.']],
  ],
  'statements-and-questions': [
    ['Where ___?', ['do you live', 'you live', 'you do live'], 'Onde você mora?', ['After *where*, use `do` and then the person.', 'Depois de *where*, use `do` e depois a pessoa.']],
    ['___ she speak English?', ['Does', 'Do', 'Is'], 'Ela fala inglês?', ['For a question with *she*, use `does`.', 'Para perguntar com *she*, use `does`.']],
    ['He ___ tired.', ['isn’t', 'doesn’t', 'don’t'], 'Ele não está cansado.', ['*Tired* isn’t a verb, so use `is` and *not*.', '*Tired* não é verbo, então use `is` e *not*.']],
  ],
  'do-and-does': [
    ['She ___ in a bank.', ['works', 'work', 'working'], 'Ela trabalha em um banco.', ['With *he, she* and *it*, the verb gets an -s.', 'Com *he, she* e *it*, o verbo ganha um -s.']],
    ['___ you like pizza?', ['Do', 'Does', 'Are'], 'Você gosta de pizza?', ['For a question with *you*, use `do`.', 'Para perguntar com *you*, use `do`.']],
    ['He ___ coffee.', ['doesn’t drink', 'don’t drink', 'doesn’t drinks'], 'Ele não bebe café.', ['`Doesn’t` already has the -s, so *drink* doesn’t need one.', '`Doesn’t` já tem o -s, então *drink* fica sem -s.']],
  ],
  'modal-verbs': [
    ['She can ___ very well.', ['swim', 'to swim', 'swims'], 'Ela sabe nadar muito bem.', ['After a modal, use the base form of the verb: no *to* and no -s.', 'Depois de um modal, use a forma básica do verbo, sem *to* e sem -s.']],
    ['___ me, please?', ['Can you help', 'You can help', 'Do you can help'], 'Você pode me ajudar, por favor?', ['Put `can` before *you*. Modals don’t need *do*.', 'Coloque `can` antes de *you*. Modais não precisam de *do*.']],
    ['It’s not allowed. You ___ smoke here.', ['can’t', 'don’t can', 'can’t to'], 'Não é permitido. Você não pode fumar aqui.', ['The negative goes on the modal: `can’t`.', 'A negativa fica no próprio modal: `can’t`.']],
  ],
  'present-perfect-vs-past-simple': [
    ['___ you ever been to Canada?', ['Have', 'Did', 'Are'], 'Você já foi ao Canadá?', ['To ask, put `have` before *you*.', 'Para perguntar, coloque `have` antes de *you*.']],
    ['I have never ___ sushi.', ['eaten', 'ate', 'eat'], 'Nunca comi sushi.', ['After `have`, use the third form: *eat, ate, eaten*.', 'Depois de `have`, use a terceira forma: *eat, ate, eaten*.']],
    ['I ___ her yesterday.', ['saw', 'have seen', 'have saw'], 'Eu a vi ontem.', ['You said when, so use the simple past.', 'Você disse quando, então use o *simple past*.']],
  ],
  'gerunds-and-infinitives': [
    ['I want ___ home.', ['to go', 'going', 'go'], 'Quero ir para casa.', ['After *want*, use `to`.', 'Depois de *want*, use `to`.']],
    ['She enjoys ___.', ['reading', 'to read', 'read'], 'Ela gosta de ler.', ['After *enjoy*, use -ing.', 'Depois de *enjoy*, use -ing.']],
    ['Thanks for ___ me.', ['helping', 'help', 'to help'], 'Obrigado por me ajudar.', ['After a preposition such as *for*, use -ing.', 'Depois de uma preposição como *for*, use -ing.']],
  ],
  'prepositions-in-on-at': [
    ['My birthday is ___ May.', ['in', 'on', 'at'], 'Meu aniversário é em maio.', ['With months and years, use `in`.', 'Com meses e anos, use `in`.']],
    ['The meeting is ___ 3 p.m.', ['at', 'on', 'in'], 'A reunião é às 15h.', ['With clock times, use `at`.', 'Com horários, use `at`.']],
    ['See you ___ Friday.', ['on', 'in', 'at'], 'Até sexta.', ['With days, use `on`.', 'Com dias, use `on`.']],
  ],
  'some-any-no': [
    ['There isn’t ___ milk left.', ['any', 'many', 'a few'], 'Não sobrou leite.', ['You can’t count milk, so *many* and *a few* don’t work. In negatives, use `any`.', 'Leite não se conta, então *many* e *a few* não servem. Em frases negativas, use `any`.']],
    ['I have ___ idea.', ['no', 'any', 'none'], 'Não faço ideia.', ['The verb is positive, so use `no` to make it negative.', 'O verbo é afirmativo, então use `no` para negar.']],
    ['I don’t have ___ to do.', ['anything', 'nothing', 'something'], 'Não tenho nada para fazer.', ['*Don’t* is already negative, so use `anything`.', '*Don’t* já é negativo, então use `anything`.']],
  ],
  'uncountable-nouns': [
    ['I need some ___.', ['information', 'informations', 'an information'], 'Preciso de algumas informações.', ['*Information* has no plural and no *an*.', '*Information* não tem plural nem aceita *an*.']],
    ['How ___ eggs do we need?', ['many', 'much', 'any'], 'De quantos ovos precisamos?', ['You can count eggs, so use `many`.', 'Dá para contar ovos, então use `many`.']],
    ['Can you give me ___?', ['some advice', 'an advice', 'some advices'], 'Você pode me dar um conselho?', ['*Advice* can’t be counted in English.', '*Advice* não é contável em inglês.']],
  ],
};
