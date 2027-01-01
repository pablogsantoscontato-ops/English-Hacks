/** Which words to learn first: frequent words, word families and what "90%" really means. Text is [English, Portuguese]. */
import { esc, smart, inline } from '../lib/markdown.mjs';
import { icon, speakButton } from '../components/primitives.mjs';

const NATION = 'https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf';
const LIST = 'https://www.newgeneralservicelist.com/ngsl-spoken';

/** Coverage of spoken English in Nation, 2006. The first figure is "over 80%". */
const coverage = [
  ['1,000', '1.000', 81, ['over 80', 'mais de 80']],
  ['2,000', '2.000', 89, ['about 89', 'cerca de 89']],
  ['3,000', '3.000', 96, ['about 96, counting people’s and places’ names', 'cerca de 96, contando nomes de pessoas e lugares']],
];

/** Every word here, in the lists and in the phrases, is in the NGSL-Spoken list. Check it there before adding one. */
const groups = [
  [['To name people and things', 'Para falar de pessoas e coisas'], 'I, you, we, they, it, this, that', [['What is this?', 'O que é isto?'], ['We like it here.', 'A gente gosta daqui.']]],
  [['To say what you do and want', 'Para dizer o que você faz e quer'], 'be, have, do, get, go, want, need, know, think', [['I need to go.', 'Eu preciso ir.'], ['I don’t think so.', 'Acho que não.']]],
  [['To ask questions', 'Para fazer perguntas'], 'what, where, when, who, why, how', [['How does it work?', 'Como funciona?'], ['Where do you live?', 'Onde você mora?']]],
  [['To connect ideas', 'Para ligar ideias'], 'and, but, so, because, if, or', [['I want to go, but I have to work.', 'Eu quero ir, mas tenho que trabalhar.'], ['Call me if you need help.', 'Me ligue se precisar de ajuda.']]],
  [['To say when', 'Para dizer quando'], 'now, today, already, still, yet, soon, always', [['I’m still here.', 'Ainda estou aqui.'], ['We already know.', 'Nós já sabemos.']]],
  [['To show what you think', 'Para mostrar o que você pensa'], 'really, actually, maybe, probably, just, sure', [['Actually, I changed my mind.', 'Na verdade, mudei de ideia.'], ['Are you sure?', 'Tem certeza?']]],
];

/** The part in brackets is what was added to the base word. */
const families = [
  ['help', ['to help, or the help you get', 'ajudar, ajuda'], [
    ['help[s], help[ed], help[ing]', ['the verb in other forms', 'o verbo em outras formas'], 'She helped me a lot.', 'Ela me ajudou muito.'],
    ['help[ful]', ['that helps', 'que ajuda, prestativo'], 'That was really helpful.', 'Isso ajudou muito.'],
    ['help[less]', ['not able to do anything', 'sem poder fazer nada, indefeso'], 'I felt helpless.', 'Eu me senti sem poder fazer nada.'],
  ]],
  ['use', ['to use, or the use of something', 'usar, uso'], [
    ['use[s], us[ed], us[ing]', ['the verb in other forms', 'o verbo em outras formas'], 'Are you using this chair?', 'Você está usando esta cadeira?'],
    ['use[r]', ['a person who uses something', 'pessoa que usa, usuário'], 'I’m a new user.', 'Sou um usuário novo.'],
    ['use[ful]', ['that you can use, practical', 'útil'], 'This app is useful.', 'Este aplicativo é útil.'],
    ['use[less]', ['that doesn’t work or help', 'inútil'], 'This map is useless.', 'Este mapa é inútil.'],
    ['[re]use', ['to use again', 'usar de novo, reutilizar'], 'You can reuse the bag.', 'Você pode reutilizar a sacola.'],
  ]],
  ['care', ['to think something matters, or attention', 'se importar, cuidado'], [
    ['care[s], care[d], car[ing]', ['the verb in other forms', 'o verbo em outras formas'], 'He cares about you.', 'Ele se importa com você.'],
    ['care[ful]', ['paying attention', 'cuidadoso'], 'Be careful.', 'Tome cuidado.'],
    ['care[fully]', ['with attention', 'com cuidado'], 'Listen carefully.', 'Escute com atenção.'],
    ['care[less]', ['without attention', 'descuidado'], 'It was a careless mistake.', 'Foi um erro por falta de atenção.'],
  ]],
  ['agree', ['to have the same opinion', 'concordar'], [
    ['agree[s], agree[d], agree[ing]', ['the verb in other forms', 'o verbo em outras formas'], 'We agreed to wait.', 'Nós concordamos em esperar.'],
    ['agree[ment]', ['a decision people make together', 'acordo'], 'We have an agreement.', 'Nós temos um acordo.'],
    ['[dis]agree', ['to have a different opinion', 'discordar'], 'I disagree with you.', 'Eu discordo de você.'],
  ]],
  ['happy', ['feeling good', 'feliz'], [
    ['happ[ier], happ[iest]', ['used to compare', 'formas para comparar: mais feliz, o mais feliz'], 'I’m happier now.', 'Estou mais feliz agora.'],
    ['[un]happy', ['not happy', 'infeliz'], 'They look unhappy.', 'Eles parecem infelizes.'],
    ['happ[iness]', ['the feeling', 'felicidade'], 'Money isn’t happiness.', 'Dinheiro não é felicidade.'],
  ]],
];

const pieces = [
  ['-ful', ['full of, or that causes', 'cheio de, ou que causa'], ['care', 'careful']],
  ['-less', ['without', 'sem'], ['use', 'useless']],
  ['-er', ['a person who does it', 'pessoa que faz'], ['teach', 'teacher']],
  ['-ly', ['in this way, often like *-mente* in Portuguese', 'de certo modo, quase sempre como “-mente”'], ['slow', 'slowly']],
  ['-ness', ['the name of a quality or feeling', 'o nome de uma qualidade ou sentimento'], ['kind', 'kindness']],
  ['-able', ['that can be done', 'que pode ser feito, como “-ável”'], ['wash', 'washable']],
  ['un-, dis-', ['not, the opposite', 'não, o contrário'], ['happy', 'unhappy']],
  ['re-', ['again', 'de novo'], ['write', 'rewrite']],
];

/** Ten words each, nine of them common. */
const gaps = [
  [['Here the context helps', 'Aqui o contexto ajuda'], 'I was so hungry that I ____ a whole pizza.', 'devoured', ['*Devoured* means “ate very quickly”. Even without the word, you understood that the person ate the pizza.', '*Devoured* quer dizer “devorei”. Mesmo sem conhecer a palavra, você entendeu que a pessoa comeu a pizza.']],
  [['Here you miss the main information', 'Aqui falta a informação principal'], 'He told me that the meeting tomorrow morning was ____.', 'postponed', ['*Postponed* means “moved to a later date”. Without this word, you don’t know what happened to the meeting. The best thing to do is ask.', '*Postponed* quer dizer “adiada”. Sem essa palavra, você não sabe o que aconteceu com a reunião. O melhor é perguntar.']],
];

const studies = [
  ['list', ['721 words: up to 90%', '721 palavras: até 90%'], ['The NGSL-Spoken list brings together the words that appear most in spontaneous spoken English. Each word counts together with its grammatical forms, such as *go, goes* and *went*. The list is free.', 'A lista NGSL-Spoken reúne as palavras que mais aparecem no inglês falado espontâneo. Cada palavra conta junto com as suas formas gramaticais, como *go, goes* e *went*. A lista é grátis.'], LIST, ['Open the list by Browne and Culligan', 'Abrir a lista de Browne e Culligan']],
  ['users', ['2,000 families: about 89%', '2.000 famílias: cerca de 89%'], ['Paul Nation measured how much of spoken English the most common word families cover. The chart at the top of this page uses his numbers.', 'Paul Nation mediu quanto do inglês falado as famílias de palavras mais comuns cobrem. O gráfico no começo desta página usa os números dele.'], NATION, ['Read Nation, 2006', 'Ler Nation, 2006']],
  ['ear', ['90% can be enough for a simple story', '90% pode bastar para uma história simples'], ['In a listening study, most people understood informal stories well enough knowing 90% of the words. Among learners, though, the results varied a lot. With 95%, they varied much less.', 'Em um estudo de escuta, a maioria entendeu bem o suficiente histórias informais conhecendo 90% das palavras. Mas, entre os estudantes, os resultados variaram bastante. Com 95%, variaram bem menos.'], 'https://doi.org/10.1093/applin/ams074', ['Read van Zeeland and Schmitt, 2013', 'Ler van Zeeland e Schmitt, 2013']],
];

const steps = [
  [['Start with the words you’re missing', 'Comece pelas palavras que faltam'], ['Open the free list and mark the words you already know. You probably know many of them. Study the others first.', 'Abra a lista grátis e marque as palavras que você já conhece. Provavelmente são muitas. Estude primeiro as outras.'], LIST, ['Open the list', 'Abrir a lista']],
  [['Learn each word in a phrase', 'Aprenda cada palavra em uma frase'], ['Choose a short phrase that you’d really say. When you learn a word, look at its family too.', 'Escolha uma frase curta que você realmente diria. Quando aprender uma palavra, veja também a família dela.'], 'lessons/learn-phrases.html', ['Learn phrases, not single words', 'Aprender frases, não palavras soltas']],
  [['Review, listen and use', 'Revise, escute e use'], ['Review with flashcards for ten minutes a day. Then listen, read and speak, so that you meet the same words in real situations.', 'Revise com flashcards por dez minutos por dia. Depois escute, leia e fale, para encontrar as mesmas palavras em situações reais.'], 'lessons/spaced-review.html', ['Review with flashcards', 'Revisar com flashcards']],
];

export function vocabularyPage({ lang = 0 }) {
  const say = (pair) => inline(smart(pair[lang]));
  const t = (en, pt) => say([en, pt]);
  const out = (href, pair) => `<a class="study-link" href="${esc(href)}" target="_blank" rel="noopener">${say(pair)}${icon('external-link')}<span class="sr-only"> ${t('(in English, opens in a new tab)', '(em inglês, abre em outra aba)')}</span></a>`;
  const go = (href, pair) => (href.startsWith('http') ? out(href, pair) : `<a class="find-go" href="${href}">${say(pair)}</a>`);
  const parts = (word) => esc(word).replace(/\[([^\]]+)\]/g, '<b>$1</b>');
  const phrase = ([en, pt]) => `<li>${speakButton(en)}<div><p class="ex-en" lang="en">${esc(smart(en))}</p><p class="v-pt" lang="pt-BR">${esc(smart(pt))}</p></div></li>`;
  const start = coverage[1];

  const body = `<div class="wrap page-top"><div class="digest-hero">
<header class="page-head"><h1>${t('Which words to learn first', 'Que palavras aprender primeiro')}</h1><p class="lede">${t('The same words come up in almost every conversation. Start with them. With the most common words and their families, you can recognize about 90% of the words people say.', 'As mesmas palavras aparecem em quase toda conversa. Comece por elas. Com as palavras mais usadas e as famílias delas, você consegue reconhecer cerca de 90% das palavras que as pessoas dizem.')}</p><div class="button-row"><a class="btn btn-primary" href="#words">${t('See the most used words', 'Ver as palavras mais usadas')}</a><a class="btn btn-quiet" href="#families">${t('Understand word families', 'Entender as famílias de palavras')}</a></div></header>
<section class="v-lab" data-coverage aria-labelledby="v-ask"><h2 id="v-ask">${t('How many words would you recognize?', 'Quantas palavras você reconheceria?')}</h2>
<p class="v-hint">${t('Choose how many word families you know.', 'Escolha quantas famílias de palavras você conhece.')}</p>
<div class="v-picks" role="group" aria-labelledby="v-ask">${coverage.map((c) => `<button type="button" aria-pressed="${c === start}" data-known="${c[2]}" data-label="${esc(c[3][lang])}">${c[lang]}</button>`).join('')}</div>
<div class="v-dots" aria-hidden="true">${Array.from({ length: 100 }, (_, i) => `<span${i < start[2] ? ' class="is-known"' : ''} style="--i:${i}"></span>`).join('')}</div>
<p class="v-result" aria-live="polite">${t('Of every 100 words in a conversation, you’d recognize', 'De cada 100 palavras em uma conversa, você reconheceria')} <strong data-coverage-now>${start[3][lang]}</strong>.</p>
${out(NATION, ['Numbers from Nation, 2006', 'Números de Nation, 2006'])}</section></div></div>

<section class="section wrap" id="words" data-reveal><div class="section-head"><h2>${t('The most used words in conversation', 'As palavras mais usadas na conversa')}</h2><p>${t('They’re short and simple, and you need them in almost every sentence. Here are some of them, grouped by what they do. Listen to the phrases and repeat them.', 'Elas são curtas e simples, e você precisa delas em quase toda frase. Aqui estão algumas, separadas pelo que fazem. Escute as frases e repita.')}</p></div>
<ul class="v-groups">${groups.map(([name, words, phrases]) => `<li><h3>${say(name)}</h3><p class="v-words" lang="en">${words}</p><ul class="v-phrases">${phrases.map(phrase).join('')}</ul></li>`).join('')}</ul>
<p class="v-more">${t('Every word in these phrases is in the NGSL-Spoken list, which has the 721 most used words in spoken English.', 'Todas as palavras destas frases estão na lista NGSL-Spoken, que reúne as 721 palavras mais usadas no inglês falado.')} ${out(LIST, ['Open the full list, free', 'Abrir a lista completa, grátis'])}</p></section>

<section class="section section-tint" id="families" data-reveal><div class="wrap"><div class="section-head"><h2>${t('What is a word family?', 'O que é uma família de palavras?')}</h2><p>${t('It’s a word and the forms made from it. If you know the base word, you can learn the others faster, because part of the meaning is the same. Choose a word to see its family.', 'É uma palavra e as formas criadas a partir dela. Se você conhece a palavra base, aprende as outras mais rápido, porque parte do significado é a mesma. Escolha uma palavra para ver a família dela.')}</p></div>
<div class="v-families" data-families><div class="v-bases" role="group" aria-label="${t('Base words', 'Palavras base')}">${families.map(([base], i) => `<button type="button" aria-pressed="${!i}" aria-controls="family-${base}" data-family="${base}" lang="en">${base}</button>`).join('')}</div>
${families.map(([base, gloss, forms]) => `<div class="v-family" id="family-${base}"><h3><span lang="en">${base}</span> <small>${say(gloss)}</small></h3><ul>${forms.map(([word, meaning, en, pt]) => `<li><p class="v-form" lang="en">${parts(word)}</p><p class="v-mean">${say(meaning)}</p><div class="v-use">${speakButton(en)}<p><span class="ex-en" lang="en">${esc(smart(en))}</span><span class="v-pt" lang="pt-BR">${esc(smart(pt))}</span></p></div></li>`).join('')}</ul></div>`).join('')}</div>
<div class="section-head map-head"><h2>${t('Endings and beginnings that help you guess', 'Finais e começos que ajudam a adivinhar')}</h2><p>${t('When you find a new word, look for a part you already know.', 'Quando encontrar uma palavra nova, procure uma parte que você já conhece.')}</p></div>
<dl class="v-pieces">${pieces.map(([piece, meaning, [from, to]]) => `<div><dt lang="en">${piece}</dt><dd><span>${say(meaning)}</span><span class="v-from" lang="en">${from}${icon('arrow-right')}<strong>${to}</strong></span></dd></div>`).join('')}</dl>
<p class="keep-note"><strong>${t('Be careful:', 'Atenção:')}</strong> ${t('this helps you guess, but it doesn’t always work. *Hardly* looks like *hard*, but it means “almost not”. Check before you use a form you’ve never seen.', 'isso ajuda a adivinhar, mas nem sempre funciona. *Hardly* parece *hard* (difícil), mas quer dizer “quase não”. Confira antes de usar uma forma que você nunca viu.')}</p></div></section>

<section class="section wrap" id="ninety" data-reveal><div class="section-head"><h2>${t('Is knowing 90% of the words the same as understanding 90% of conversations?', 'Conhecer 90% das palavras é o mesmo que entender 90% das conversas?')}</h2><p>${t('No. It means that one word in every ten is still new to you. Sometimes you can understand without it, and sometimes you can’t. Each sentence below has ten words, and one is missing.', 'Não. Quer dizer que uma palavra em cada dez ainda é nova para você. Às vezes dá para entender sem ela, às vezes não. Cada frase abaixo tem dez palavras, e falta uma.')}</p></div>
<ul class="v-gaps">${gaps.map(([title, sentence, word, why]) => `<li><h3>${say(title)}</h3><p class="v-sentence" lang="en">${esc(sentence).replace('____', '<span class="v-blank" aria-hidden="true"></span><span class="sr-only">blank</span>')}</p><details><summary>${t('Show the missing word', 'Mostrar a palavra que falta')}${icon('plus')}</summary><p class="v-answer" lang="en">${word}</p><p>${say(why)}</p></details></li>`).join('')}</ul>
<p class="keep-note"><strong>${t('In short:', 'Resumindo:')}</strong> ${t('knowing the most used words is the best start, and it lets you follow a large part of many conversations. To understand and speak well, you also need to', 'conhecer as palavras mais usadas é o melhor começo e permite acompanhar boa parte de muitas conversas. Para entender e falar bem, você também precisa')} <a href="lessons/connected-speech.html">${t('get used to fast speech', 'se acostumar com a fala rápida')}</a>, <a href="lessons/phrasal-verbs.html">${t('learn phrasal verbs', 'aprender phrasal verbs')}</a> ${t('and', 'e')} <a href="methods/conversation-practice.html">${t('practice conversation', 'praticar conversação')}</a>.</p></section>

<section class="section section-tint" id="how" data-reveal><div class="wrap"><div class="section-head"><h2>${t('How to learn these words', 'Como aprender essas palavras')}</h2><p>${t('Three steps, a little every day.', 'Três passos, um pouco por dia.')}</p></div>
<ol class="daily">${steps.map(([title, text, href, label]) => `<li><h3>${say(title)}</h3><p>${say(text)}</p>${go(href, label)}</li>`).join('')}</ol>
<p class="keep-note"><strong>${t('How many a day?', 'Quantas por dia?')}</strong> ${t('Five new words a day add up to 1,825 in a year. You’ll forget some, and that’s normal. It’s better to review than to rush.', 'Cinco palavras novas por dia somam 1.825 em um ano. Você vai esquecer algumas, e isso é normal. É melhor revisar do que ter pressa.')}</p></div></section>

<section class="section wrap" id="studies" data-reveal><div class="section-head"><h2>${t('Where these numbers come from', 'De onde vêm esses números')}</h2><p>${t('The numbers aren’t identical because each study used different recordings and its own way of counting words. All of them point the same way: start with the most used words.', 'Os números não são iguais porque cada estudo usou gravações diferentes e um jeito próprio de contar as palavras. Todos apontam para o mesmo lado: comece pelas mais usadas.')}</p></div>
<ul class="findings">${studies.map(([ic, title, text, href, label]) => `<li><span class="tile">${icon(ic)}</span><h3>${say(title)}</h3><p>${say(text)}</p>${out(href, label)}</li>`).join('')}</ul></section>

<section class="wrap why-end" data-reveal><div class="closing"><h2>${t('Learn five words today.', 'Aprenda cinco palavras hoje.')}</h2><p>${t('Choose five from the list, put each one in a phrase and say the phrases out loud.', 'Escolha cinco da lista, coloque cada uma em uma frase e diga as frases em voz alta.')}</p><div class="button-row"><a class="btn btn-primary" href="${LIST}" target="_blank" rel="noopener">${t('Open the word list', 'Abrir a lista de palavras')}<span class="sr-only"> ${t('(in English, opens in a new tab)', '(em inglês, abre em outra aba)')}</span></a><a class="btn btn-quiet" href="lessons/acquire-vocabulary.html">${t('Read the vocabulary lesson', 'Ler a lição de vocabulário')}</a></div></div></section>`;
  return {
    path: 'vocabulary.html', active: 'vocabulary', title: ['Which words to learn first', 'Que palavras aprender primeiro'][lang], bodyClass: 'page-vocabulary', body,
    description: ['The most used words in English conversation, what word families are and what knowing 90% of the words really means, with studies.', 'As palavras mais usadas na conversa em inglês, o que são famílias de palavras e o que significa conhecer 90% das palavras, com estudos.'][lang],
  };
}
