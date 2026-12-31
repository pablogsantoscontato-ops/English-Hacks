/** Curiosities about learning languages. Every text is an [English, Portuguese] pair; *stars* mark English words.
 *  Only add a finding after reading the source, and link to it. */

export const zib = {
  start: ['This animal is a zib. What do you call two of them?', 'Este bichinho é um zibo. Como você chama dois deles?'],
  options: [['zibs', 'zibos', true], ['zibes', 'zibões'], ['zib', 'zibo']],
  again: ['Not this one. Think of *cat* and *cats*, then try another answer.', 'Não é essa. Pense em “gato” e “gatos” e tente outra resposta.'],
  title: ['That’s it! You used a rule without thinking about it.', 'Isso! Você usou uma regra sem pensar nela.'],
  why: ['This word was invented, but you still knew how to make its plural. In a famous 1958 experiment, young children did the same with invented words in English. They learned the pattern by hearing the language.', 'Essa palavra foi inventada, mas mesmo assim você soube fazer o plural. Em um experimento famoso de 1958, crianças pequenas fizeram o mesmo com palavras inventadas em inglês. Elas aprenderam o padrão ouvindo a língua.'],
  source: ['https://doi.org/10.1080/00437956.1958.11659661', 'Berko, 1958'],
};

export const grammar = [
  { icon: 'brain-circuit', title: ['Examples teach grammar too', 'Exemplos também ensinam gramática'],
    text: ['Adults learned a small invented language. One group studied its rules. The other learned from examples only. Both groups got similar scores. In the examples group, the brain also began to react to mistakes the way a native speaker’s does.', 'Adultos aprenderam uma pequena língua inventada. Um grupo estudou as regras. O outro aprendeu só com exemplos. Os dois grupos tiveram notas parecidas. No grupo dos exemplos, o cérebro também passou a reagir aos erros como o de um falante nativo.'],
    source: ['https://doi.org/10.1162/jocn_a_00119', ['Morgan-Short and others, 2012', 'Morgan-Short e outros, 2012']] },
  { icon: 'book-open', title: ['Reading stories speeds things up', 'Ler histórias acelera o aprendizado'],
    text: ['In Fiji, students who read lots of fun storybooks in English improved in reading and listening twice as fast as students who didn’t read them.', 'Em Fiji, alunos que leram muitos livros de histórias divertidas em inglês melhoraram na leitura e na escuta duas vezes mais rápido do que alunos que não leram esses livros.'],
    source: ['https://doi.org/10.2307/747337', ['Elley and Mangubhai, 1983', 'Elley e Mangubhai, 1983']] },
  { icon: 'scale', title: ['Explaining the rule also helps', 'Explicar a regra também ajuda'],
    text: ['A review of many studies found that clear explanations help and that the results last. So studying grammar isn’t wrong. It just isn’t enough on its own.', 'Uma revisão de muitos estudos concluiu que explicações claras ajudam e que o resultado dura. Então estudar gramática não é errado. Só não basta sozinho.'],
    source: ['https://doi.org/10.1111/0023-8333.00136', ['Norris and Ortega, 2000', 'Norris e Ortega, 2000']] },
];

/** One hundred words in each language. {2:word|invented} is unknown to someone who knows 98% of them or less, and so on:
 *  2 words at 98%, 3 more at 95%, 5 more at 90%, 10 more at 80%. The build checks the counts. */
export const story = [
  'Last Sunday my grandmother decided to {20:teach|trop} me her famous chocolate cake. She said the {20:secret|plimmer} was patience. I broke the {20:eggs|dorves}, {10:burned|glonted} the {5:butter|mavel} and dropped {2:flour|snerd} on the {20:cat|bliff}, who ran out of the {20:kitchen|torvel} like a {5:ghost|quandle}. We {10:laughed|sprolled} so much that we {20:forgot|yunded} the {10:oven|crimbel}. When we finally remembered, the cake was {20:black|frume} and the house smelled of {5:smoke|drell}. My grandmother looked at it, {20:smiled|pludged} and put a {2:candle|wistel} on top anyway. We {10:ordered|zanted} a {20:pizza|gommet}, sat on the {10:floor|harple} and told old family stories until {20:midnight|clorn}. Nobody ate the cake, but we had great fun.',
  'No domingo minha avó resolveu me {20:ensinar|plonar} o famoso bolo de chocolate dela. Ela disse que o {20:segredo|plímero} era ter paciência. Eu quebrei os {20:ovos|dorves}, {10:queimei|glintei} a {5:manteiga|mavela} e derrubei {2:farinha|esnerda} no {20:gato|blifo}, que saiu correndo da {20:cozinha|torvela} como um {5:fantasma|quândalo}. A gente {10:riu|esprolou} tanto que {20:esqueceu|iundou} o {10:forno|crimpo}. Quando finalmente lembramos, o bolo estava {20:preto|frumo} e a casa inteira cheirava a {5:fumaça|drela}. Minha avó olhou para ele, {20:sorriu|pludou} e colocou uma {2:vela|vintola} em cima mesmo assim. {10:Pedimos|Zantamos} uma {20:lasanha|gometa}, sentamos no {10:chão|harplo} e contamos histórias da família até {20:meia-noite|clorna}. Ninguém comeu o bolo, mas foi um dia muito feliz.',
];
export const levels = [
  [80, ['You don’t know 1 word in every 5. It’s hard to follow the story.', 'Você não conhece 1 em cada 5 palavras. Fica difícil acompanhar a história.']],
  [90, ['You don’t know 1 word in every 10. You get the general idea, but you miss details.', 'Você não conhece 1 em cada 10 palavras. Dá para pegar a ideia geral, mas faltam detalhes.']],
  [95, ['You don’t know 1 word in every 20. You follow the story and can guess some new words.', 'Você não conhece 1 em cada 20 palavras. Você acompanha a história e consegue adivinhar algumas palavras novas.']],
  [98, ['You don’t know 1 word in every 50. You read easily and can guess the new words from the story.', 'Você não conhece 1 em cada 50 palavras. Você lê com facilidade e adivinha as palavras novas pela história.']],
];

export const guesses = [
  { icon: 'baby', truth: false, claim: ['Children always learn a new language faster than adults.', 'Crianças sempre aprendem uma língua nova mais rápido que adultos.'],
    why: ['Researchers followed English speakers of several ages who were learning Dutch in the Netherlands. In the first months, teenagers and adults learned the fastest. Children aged 3 to 5 had the lowest scores. People who start young tend to get further over the years, but adults often start faster.', 'Pesquisadores acompanharam falantes de inglês de várias idades que aprendiam holandês na Holanda. Nos primeiros meses, adolescentes e adultos aprenderam mais rápido. As crianças de 3 a 5 anos tiveram as notas mais baixas. Quem começa cedo costuma ir mais longe com os anos, mas o adulto pode aprender mais rápido no começo.'],
    source: ['https://doi.org/10.2307/1128751', ['Snow and Hoefnagel-Höhle, 1978', 'Snow e Hoefnagel-Höhle, 1978']] },
  { icon: 'bed', truth: true, claim: ['Studying and then going to sleep helps you remember new words.', 'Estudar e ir dormir em seguida ajuda a lembrar palavras novas.'],
    why: ['High school students remembered more words when they went to sleep within a few hours of studying. A short review before bed is a good idea.', 'Estudantes do ensino médio lembraram mais palavras quando foram dormir nas horas seguintes ao estudo. Uma revisão curta antes de dormir é uma boa ideia.'],
    source: ['https://doi.org/10.1101/lm.132106', ['Gais and others, 2006', 'Gais e outros, 2006']] },
  { icon: 'video', truth: false, claim: ['For a baby, hearing a new language on video works as well as hearing it from a person.', 'Para um bebê, ouvir uma língua nova em vídeo funciona tão bem quanto ouvir de uma pessoa.'],
    why: ['Nine-month-old American babies learned to notice the sounds of Mandarin when a person spoke to them. With video or audio of the same people, they didn’t learn. The study only shows this for babies. For adults, videos do help, and talking to people is still important.', 'Bebês americanos de nove meses aprenderam a perceber os sons do mandarim quando uma pessoa falava com eles. Com vídeo ou áudio das mesmas pessoas, não aprenderam. O estudo só mostra isso em bebês. Para adultos, vídeos ajudam, e conversar com pessoas continua sendo importante.'],
    source: ['https://doi.org/10.1073/pnas.1532872100', ['Kuhl and others, 2003', 'Kuhl e outros, 2003']] },
  { icon: 'brain', truth: true, claim: ['Studying a language can make parts of an adult’s brain grow.', 'Estudar um idioma pode fazer partes do cérebro de um adulto crescerem.'],
    why: ['Researchers measured the brains of military interpreters in Sweden before and after three months of intense study. Areas linked to language and memory had grown. Their training was much harder than a normal course, but it shows that an adult’s brain still changes.', 'Pesquisadores mediram o cérebro de intérpretes militares na Suécia antes e depois de três meses de estudo intenso. Áreas ligadas à linguagem e à memória tinham crescido. O treino deles era bem mais puxado que um curso comum, mas mostra que o cérebro adulto ainda muda.'],
    source: ['https://doi.org/10.1016/j.neuroimage.2012.06.043', ['Mårtensson and others, 2012', 'Mårtensson e outros, 2012']] },
  { icon: 'gauge', truth: false, claim: ['People who speak a fast language say more in the same amount of time.', 'Quem fala uma língua rápida diz mais coisas no mesmo tempo.'],
    why: ['Researchers compared 17 languages. In the fast ones, each syllable carries less information. In the slow ones, each syllable carries more. In the end, they all pass on about the same amount of information per second.', 'Pesquisadores compararam 17 línguas. Nas rápidas, cada sílaba traz menos informação. Nas lentas, cada sílaba traz mais. No fim, todas passam mais ou menos a mesma quantidade de informação por segundo.'],
    source: ['https://doi.org/10.1126/sciadv.aaw2594', ['Coupé and others, 2019', 'Coupé e outros, 2019']] },
  { icon: 'music', truth: true, claim: ['Singing phrases in another language can help you learn them.', 'Cantar frases em outro idioma pode ajudar a aprendê-las.'],
    why: ['Adults listened to short phrases in Hungarian and repeated them. On tests right after, the ones who sang the phrases did better than the ones who only spoke them.', 'Adultos ouviram frases curtas em húngaro e repetiram. Nos testes feitos logo depois, quem repetiu cantando foi melhor do que quem repetiu só falando.'],
    source: ['https://doi.org/10.3758/s13421-013-0342-5', ['Ludke and others, 2014', 'Ludke e outros, 2014']] },
  { icon: 'repeat', truth: false, claim: ['The best way not to forget a word is to read it many times.', 'O melhor jeito de não esquecer uma palavra é reler várias vezes.'],
    why: ['In a study with foreign words, rereading the ones students had already learned didn’t help them remember later. Trying to remember without looking helped a lot. So, with a flashcard, answer before you turn it over.', 'Em um estudo com palavras estrangeiras, reler as que os estudantes já tinham aprendido não ajudou a lembrar delas mais tarde. Tentar lembrar sem olhar ajudou muito. Por isso, no flashcard, responda antes de virar.'],
    source: ['https://doi.org/10.1126/science.1152408', ['Karpicke and Roediger, 2008', 'Karpicke e Roediger, 2008']] },
  { icon: 'scale', truth: true, claim: ['Thinking in another language can change a decision.', 'Pensar em outro idioma pode mudar uma decisão.'],
    why: ['In their own language, people changed their choice depending on whether the same problem talked about gaining or losing. When they read it in a foreign language, that stopped happening. The authors think emotions weigh less in a second language.', 'Na própria língua, as pessoas mudavam de escolha quando o mesmo problema falava em ganhar ou em perder. Quando liam em uma língua estrangeira, isso deixava de acontecer. Os autores acham que a emoção pesa menos em uma segunda língua.'],
    source: ['https://doi.org/10.1177/0956797611432178', ['Keysar and others, 2012', 'Keysar e outros, 2012']] },
];

/** The word that gets the weight changes what the listener understands. */
export const stress = [
  ['I', ['It wasn’t me who said that. It was someone else.', 'Não fui eu que disse isso. Foi outra pessoa.']],
  ['didn’t', ['That’s not true. I never said that.', 'Não é verdade. Eu nunca disse isso.']],
  ['say', ['I didn’t say it. I only thought it.', 'Eu não disse. Eu só pensei.']],
  ['she', ['Someone took it, but I didn’t say it was her.', 'Alguém pegou, mas eu não disse que foi ela.']],
  ['took', ['She has your money, but maybe you gave it to her.', 'Ela está com o seu dinheiro, mas talvez você tenha dado para ela.']],
  ['your', ['She took someone’s money, but not yours.', 'Ela pegou o dinheiro de alguém, mas não o seu.']],
  ['money', ['She took something of yours, but not money.', 'Ela pegou algo seu, mas não foi dinheiro.']],
];
export const accent = [
  { icon: 'ear', title: ['Training your ear improves your pronunciation', 'Treinar o ouvido melhora a pronúncia'],
    text: ['Japanese adults only trained their ears to tell R from L in English. Without any speaking practice, their pronunciation of those sounds got better too.', 'Adultos japoneses treinaram só o ouvido para diferenciar o R do L em inglês. Mesmo sem treinar a fala, eles passaram a pronunciar melhor esses sons.'],
    source: ['https://doi.org/10.1121/1.418276', ['Bradlow and others, 1997', 'Bradlow e outros, 1997']], link: ['methods/pronunciation-training.html', ['Train your ear', 'Treinar o ouvido']] },
  { icon: 'mic', title: ['Imitating an accent helps you understand it', 'Imitar um sotaque ajuda a entendê-lo'],
    text: ['People who imitated a new accent came to understand it better than people who didn’t. In *shadowing*, you repeat along with the audio, so it’s a good way to try this.', 'Pessoas que imitaram um sotaque novo passaram a entendê-lo melhor do que as que não imitaram. No *shadowing*, você repete junto com o áudio, então é um bom jeito de testar isso.'],
    source: ['https://doi.org/10.1177/0956797610389192', ['Adank and others, 2010', 'Adank e outros, 2010']], link: ['methods/shadowing.html', ['Practice shadowing', 'Praticar shadowing']] },
  { icon: 'message-circle', title: ['You can have an accent and be understood', 'Dá para ter sotaque e ser entendido'],
    text: ['In one study, some people had a strong accent and were still understood perfectly. You don’t need to lose your accent. Work on being clear.', 'Em um estudo, algumas pessoas tinham sotaque forte e mesmo assim foram entendidas perfeitamente. Você não precisa perder o sotaque. Trabalhe para falar com clareza.'],
    source: ['https://doi.org/10.1111/j.1467-1770.1995.tb00963.x', ['Munro and Derwing, 1995', 'Munro e Derwing, 1995']], link: ['lessons/sentence-stress.html', ['Learn which words to say stronger', 'Aprender quais palavras falar mais forte']] },
];

/** English words that came through Portuguese, checked in Merriam-Webster. */
export const travelers = [
  ['cashew', ['a kind of nut', 'castanha de caju'], ['It came from the Portuguese word “caju”, which came from Tupi, an Indigenous language of Brazil.', 'Veio de “caju”, palavra que o português pegou do tupi.']],
  ['cobra', ['a snake with a hood', 'naja'], ['It came from “cobra de capelo”, which means “snake with a hood”. In Portuguese, “cobra” is any snake.', 'Veio de “cobra de capelo”, que quer dizer “cobra com capuz”. Cuidado: em inglês, *cobra* é só a naja. Para as outras, use *snake*.']],
  ['marmalade', ['orange jam', 'geleia de laranja'], ['It came from “marmelada”, a sweet made from quince, a fruit called “marmelo” in Portuguese.', 'Veio de “marmelada”, que é feita de marmelo. Em inglês, a palavra passou a ser usada para geleia de laranja.']],
  ['piranha', ['a fish with sharp teeth', 'o peixe de dentes afiados'], ['It came from Portuguese, which got it from Tupi. In Tupi, it joins the words for “fish” and “tooth”.', 'Veio do português, que pegou a palavra do tupi. Em tupi, ela junta “peixe” e “dente”.']],
  ['dodo', ['an extinct bird', 'dodô, uma ave extinta'], ['It came from “doudo”, an old form of “doido”, which means “crazy” in Portuguese.', 'Veio de “doudo”, uma forma antiga de “doido”.']],
  ['palaver', ['long, useless talk', 'conversa longa e inútil'], ['It came from “palavra”, which means “word” in Portuguese.', 'Veio de “palavra”.']],
];
