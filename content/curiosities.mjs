/** Curiosities about learning languages. Every text is an [English, Portuguese] pair; *stars* mark English words.
 *  Only add a finding after reading the source, and link to it. */

export const zib = {
  start: ['This is a zib. Now there are two of them. There are two…', 'Este é um zibo. Agora são dois. São dois…'],
  options: [['zibs', 'zibos', true], ['zibes', 'zibões'], ['zib', 'zibo']],
  again: ['That works for other words. What does your ear say?', 'Isso funciona com outras palavras. O que o seu ouvido diz?'],
  title: ['See? You used grammar without studying it.', 'Viu? Você usou gramática sem estudar.'],
  why: ['The word doesn’t exist, and nobody told you its plural. In a famous 1958 experiment, young children also got the plural of made-up words right. They hadn’t studied the rule. They had heard a lot of language.', 'A palavra não existe, e ninguém contou o plural para você. Em um experimento famoso de 1958, crianças pequenas também acertaram o plural de palavras inventadas. Elas não tinham estudado a regra. Tinham ouvido muito a língua.'],
  source: ['https://doi.org/10.1080/00437956.1958.11659661', 'Berko, 1958'],
};

export const grammar = [
  { icon: 'brain-circuit', title: ['With rules or with examples', 'Com regras ou com exemplos'],
    text: ['Adults learned a small invented language. One group studied its rules. The other learned from examples, in a way closer to immersion. Both did equally well on the tests, but only the second group’s brain activity became typical of native speakers.', 'Adultos aprenderam uma pequena língua inventada. Um grupo estudou as regras. O outro aprendeu com exemplos, de um jeito mais parecido com a imersão. Os dois foram igualmente bem nos testes, mas só no segundo grupo a atividade do cérebro ficou típica de falantes nativos.'],
    source: ['https://doi.org/10.1162/jocn_a_00119', ['Morgan-Short and others, 2012', 'Morgan-Short e outros, 2012']] },
  { icon: 'book-open', title: ['A flood of stories', 'Uma enchente de histórias'],
    text: ['In Fiji, students who read lots of fun storybooks in English improved their reading and listening at twice the rate of students who didn’t.', 'Em Fiji, alunos que leram muitos livros de histórias divertidas em inglês melhoraram a leitura e a escuta no dobro do ritmo de alunos que não leram.'],
    source: ['https://doi.org/10.2307/747337', ['Elley and Mangubhai, 1983', 'Elley e Mangubhai, 1983']] },
  { icon: 'scale', title: ['Rules help too', 'As regras também ajudam'],
    text: ['A review of many studies found that clear explanations work well and that the gains last. The authors also warn that the type of test affects the results.', 'Uma revisão de muitos estudos viu que explicações claras funcionam bem e que os ganhos duram. Os autores também avisam que o tipo de teste influencia os resultados.'],
    source: ['https://doi.org/10.1111/0023-8333.00136', ['Norris and Ortega, 2000', 'Norris e Ortega, 2000']] },
];

/** One hundred words in each language. {2:word|invented} is unknown to someone who knows 98% of them or less, and so on:
 *  2 words at 98%, 3 more at 95%, 5 more at 90%, 10 more at 80%. The build checks the counts. */
export const story = [
  'Last Sunday my grandmother decided to {20:teach|trop} me her famous chocolate cake. She said the {20:secret|plimmer} was patience. I broke the {20:eggs|dorves}, {10:burned|glinted} the {5:butter|mavel} and dropped {2:flour|snerd} on the {20:cat|bliff}, who ran out of the {20:kitchen|torvel} like a {5:ghost|quandle}. We {10:laughed|sprolled} so much that we {20:forgot|yunded} the {10:oven|crimp}. When we finally remembered, the cake was {20:black|frume} and the house smelled of {5:smoke|drell}. My grandmother looked at it, {20:smiled|pludged} and put a {2:candle|wistel} on top anyway. We {10:ordered|zanted} a {20:pizza|gommet}, sat on the {10:floor|harple} and told old family stories until {20:midnight|clorn}. It was the best cake I have never eaten.',
  'No domingo minha avó resolveu me {20:ensinar|trompar} o famoso bolo de chocolate dela. Ela disse que o {20:segredo|plímero} era ter paciência. Eu quebrei os {20:ovos|dorves}, {10:queimei|glintei} a {5:manteiga|mavela} e derrubei {2:farinha|esnerda} no {20:gato|blifo}, que saiu correndo da {20:cozinha|torvela} como um {5:fantasma|quândalo}. A gente {10:riu|esprolou} tanto que {20:esqueceu|iundou} o {10:forno|crimpo}. Quando finalmente lembramos, o bolo estava {20:preto|frumo} e a casa inteira cheirava a {5:fumaça|drela}. Minha avó olhou para ele, {20:sorriu|pludou} e colocou uma {2:vela|vístula} em cima mesmo assim. {10:Pedimos|Zantamos} uma {20:lasanha|gometa}, sentamos no {10:chão|harplo} e contamos histórias da família até {20:meia-noite|clorna}. Foi o melhor bolo que eu nunca comi na vida.',
];
export const levels = [
  [80, ['One word in five is strange. You catch pieces, but the story gets away.', 'Uma palavra em cada cinco é estranha. Você pega pedaços, mas a história escapa.']],
  [90, ['One in ten. The idea starts to appear, with a few holes.', 'Uma em cada dez. A ideia começa a aparecer, com alguns buracos.']],
  [95, ['One in twenty. You follow the story and can guess some of the new words.', 'Uma em cada vinte. Você acompanha a história e já adivinha algumas palavras novas.']],
  [98, ['One in fifty. You read with ease, and the story itself explains what’s new.', 'Uma em cada cinquenta. Você lê com facilidade, e a própria história explica o que é novo.']],
];

export const guesses = [
  { icon: 'baby', truth: false, claim: ['Children always learn a new language faster than adults.', 'Crianças sempre aprendem uma língua nova mais rápido que adultos.'],
    why: ['English speakers of different ages were followed while they learned Dutch in the Netherlands. In the first months, teenagers and adults moved fastest, and the 3 to 5-year-olds had the lowest scores. Starting young helps in the long run, but adults can take off quickly.', 'Pesquisadores acompanharam falantes de inglês de várias idades que aprendiam holandês na Holanda. Nos primeiros meses, adolescentes e adultos avançaram mais rápido, e as crianças de 3 a 5 anos tiveram as notas mais baixas. Começar cedo ajuda no longo prazo, mas o adulto pode arrancar rápido.'],
    source: ['https://doi.org/10.2307/1128751', ['Snow and Hoefnagel-Höhle, 1978', 'Snow e Hoefnagel-Höhle, 1978']] },
  { icon: 'bed', truth: true, claim: ['Sleeping soon after you study helps you remember new words.', 'Dormir pouco depois de estudar ajuda a lembrar palavras novas.'],
    why: ['High school students remembered vocabulary better when they slept within a few hours of learning it. Your bedtime review is a good idea.', 'Estudantes do ensino médio lembraram melhor o vocabulário quando dormiram poucas horas depois de aprender. Aquela revisão antes de dormir é uma boa ideia.'],
    source: ['https://doi.org/10.1101/lm.132106', ['Gais and others, 2006', 'Gais e outros, 2006']] },
  { icon: 'video', truth: false, claim: ['Babies learn the sounds of a new language equally well from people and from videos.', 'Bebês aprendem os sons de uma língua nova tão bem com vídeos quanto com pessoas.'],
    why: ['Nine-month-old American babies kept the ability to tell Mandarin sounds apart after playing with people who spoke it. With recordings of the same people, nothing changed. This was a study with babies, but it’s a nice reminder to talk with real people too.', 'Bebês americanos de nove meses mantiveram a capacidade de diferenciar sons do mandarim depois de conviver com pessoas que falavam a língua. Com gravações das mesmas pessoas, nada mudou. O estudo é com bebês, mas é um bom lembrete para conversar com gente de verdade também.'],
    source: ['https://doi.org/10.1073/pnas.1532872100', ['Kuhl and others, 2003', 'Kuhl e outros, 2003']] },
  { icon: 'brain', truth: true, claim: ['Learning a language can change the size of parts of an adult brain.', 'Aprender uma língua pode mudar o tamanho de partes do cérebro adulto.'],
    why: ['Researchers measured the brains of military interpreters in Sweden before and after three months of intense study. Areas linked to language and memory had grown. Few people study that hard, but it shows that adult brains still adapt.', 'Pesquisadores mediram o cérebro de intérpretes militares na Suécia antes e depois de três meses de estudo intenso. Áreas ligadas à linguagem e à memória tinham crescido. Pouca gente estuda tanto assim, mas isso mostra que o cérebro adulto ainda se adapta.'],
    source: ['https://doi.org/10.1016/j.neuroimage.2012.06.043', ['Mårtensson and others, 2012', 'Mårtensson e outros, 2012']] },
  { icon: 'gauge', truth: false, claim: ['Languages that are spoken faster deliver more information per second.', 'Línguas faladas mais rápido passam mais informação por segundo.'],
    why: ['In 17 languages, the fast ones carried less information in each syllable, and the slow ones carried more. In the end they were all close to 39 bits per second. English isn’t in a hurry to confuse you.', 'Em 17 línguas, as rápidas levavam menos informação em cada sílaba, e as lentas levavam mais. No fim, todas ficavam perto de 39 bits por segundo. O inglês não está com pressa para confundir você.'],
    source: ['https://doi.org/10.1126/sciadv.aaw2594', ['Coupé and others, 2019', 'Coupé e outros, 2019']] },
  { icon: 'music', truth: true, claim: ['Singing phrases can help you learn them.', 'Cantar frases pode ajudar a aprender.'],
    why: ['Adults who sang short phrases in Hungarian did better overall on tests right after than those who only spoke them. You have a scientific excuse to sing in the shower.', 'Adultos que cantaram frases curtas em húngaro foram melhor no conjunto dos testes feitos logo depois do que aqueles que só falaram. Você tem uma desculpa científica para cantar no chuveiro.'],
    source: ['https://doi.org/10.3758/s13421-013-0342-5', ['Ludke and others, 2014', 'Ludke e outros, 2014']] },
  { icon: 'repeat', truth: false, claim: ['Once you know a word, reading it again is the best way to keep it.', 'Depois que você sabe uma palavra, reler é o melhor jeito de não esquecer.'],
    why: ['Students learned words in a foreign language. After they knew a word, studying it again made no difference later. Trying to remember it made a big one. So hide the answer first, as you do with a flashcard.', 'Estudantes aprenderam palavras de uma língua estrangeira. Depois que já sabiam a palavra, estudar de novo não fez diferença mais tarde. Tentar lembrar fez muita. Então esconda a resposta primeiro, como em um flashcard.'],
    source: ['https://doi.org/10.1126/science.1152408', ['Karpicke and Roediger, 2008', 'Karpicke e Roediger, 2008']] },
  { icon: 'scale', truth: true, claim: ['People may choose differently when they think in another language.', 'As pessoas podem fazer escolhas diferentes quando pensam em outra língua.'],
    why: ['The same problem, told as a gain or as a loss, changed people’s choices in their own language. In a foreign one, that effect disappeared. The authors think a second language gives you some emotional distance.', 'O mesmo problema, contado como ganho ou como perda, mudava as escolhas das pessoas na língua delas. Em uma língua estrangeira, esse efeito sumiu. Os autores acham que a segunda língua dá uma certa distância emocional.'],
    source: ['https://doi.org/10.1177/0956797611432178', ['Keysar and others, 2012', 'Keysar e outros, 2012']] },
];

/** The word that gets the weight changes what the listener understands. */
export const stress = [
  ['I', ['Someone else said it.', 'Outra pessoa disse isso.']],
  ['didn’t', ['No, that’s not true. I never said it.', 'Não, não é verdade. Eu nunca disse isso.']],
  ['say', ['Maybe I thought it or hinted at it.', 'Talvez eu tenha pensado ou dado a entender.']],
  ['she', ['Another person took it.', 'Foi outra pessoa que pegou.']],
  ['took', ['Maybe you gave it to her.', 'Talvez você tenha dado para ela.']],
  ['your', ['It was someone else’s money.', 'O dinheiro era de outra pessoa.']],
  ['money', ['She took something else.', 'Ela pegou outra coisa.']],
];
export const accent = [
  { icon: 'ear', title: ['Your ear trains your mouth', 'O ouvido treina a boca'],
    text: ['Japanese adults practiced only hearing the difference between R and L in English. Their pronunciation of those sounds improved too.', 'Adultos japoneses treinaram só ouvir a diferença entre R e L em inglês. A pronúncia desses sons também melhorou.'],
    source: ['https://doi.org/10.1121/1.418276', ['Bradlow and others, 1997', 'Bradlow e outros, 1997']], link: ['methods/pronunciation-training.html', ['Train your ear', 'Treinar o ouvido']] },
  { icon: 'mic', title: ['Imitating helps you understand', 'Imitar ajuda a entender'],
    text: ['People who imitated an unfamiliar accent improved the most at understanding it. So shadowing isn’t only for speaking.', 'Quem imitou um sotaque desconhecido foi quem mais melhorou em entendê-lo. Então o shadowing não serve só para a fala.'],
    source: ['https://doi.org/10.1177/0956797610389192', ['Adank and others, 2010', 'Adank e outros, 2010']], link: ['methods/shadowing.html', ['Practice shadowing', 'Praticar shadowing']] },
  { icon: 'message-circle', title: ['An accent isn’t a mistake', 'Sotaque não é erro'],
    text: ['In one study, speech with a strong accent was sometimes understood perfectly. Aim to be clear. You don’t need to sound like someone else.', 'Em um estudo, a fala com sotaque forte às vezes foi entendida perfeitamente. Procure ser claro. Você não precisa soar como outra pessoa.'],
    source: ['https://doi.org/10.1111/j.1467-1770.1995.tb00963.x', ['Munro and Derwing, 1995', 'Munro e Derwing, 1995']], link: ['lessons/sentence-stress.html', ['Learn sentence stress', 'Aprender onde pôr a força na frase']] },
];

/** English words that came through Portuguese, checked in Merriam-Webster. */
export const travelers = [
  ['cashew', ['The nut', 'A castanha'], ['From *caju*, which Portuguese took from Tupi, a language of Brazil.', 'Veio de caju, que o português pegou do tupi.']],
  ['cobra', ['The snake', 'A naja'], ['From “cobra de capelo”, a snake with a hood.', 'Veio de “cobra de capelo”, a cobra com capuz.']],
  ['marmalade', ['The orange jam', 'A geleia de laranja'], ['From *marmelada*, which was first made from quince.', 'Veio de marmelada, o doce de marmelo.']],
  ['piranha', ['The fish', 'O peixe'], ['From Portuguese, which got it from Tupi words for “fish” and “tooth”.', 'Veio do português, que pegou do tupi: “peixe” e “dente”.']],
  ['dodo', ['The extinct bird', 'A ave extinta'], ['From *doudo*, an old form of *doido*, which means “crazy” or “silly”.', 'Veio de doudo, uma forma antiga de doido.']],
  ['palaver', ['A long, tiring talk', 'Uma conversa longa e cansativa'], ['From *palavra*, which simply means “word”.', 'Veio de palavra. Só isso mesmo.']],
];
