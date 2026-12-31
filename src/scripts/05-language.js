/* Language: messages written by scripts, and the PT/EN link */
const pt = document.documentElement.lang === 'pt-BR';
const PT = {
  'Undo': 'Desfazer',
  'Switch to light mode': 'Mudar para o modo claro', 'Switch to dark mode': 'Mudar para o modo escuro',
  'This browser is blocking storage, so settings will reset when you leave.': 'Este navegador bloqueia o armazenamento, então as configurações voltam ao padrão quando você sair.',
  'Default settings restored.': 'Configurações padrão restauradas.',
  'Learned': 'Aprendida', 'Mark as learned': 'Marcar como aprendida', 'Marked as learned.': 'Marcada como aprendida.', 'Moved back to not learned.': 'Voltou para não aprendida.',
  'This browser is blocking storage, so progress can’t be saved.': 'Este navegador bloqueia o armazenamento, então o progresso não pode ser salvo.',
  'You haven’t marked any lessons yet.': 'Você ainda não marcou nenhuma lição.',
  'Cleared 1 learned lesson.': '1 lição voltou para não aprendida.', 'Cleared {0} learned lessons.': '{0} lições voltaram para não aprendidas.',
  'Search didn’t load. Check your connection and try again.': 'A busca não carregou. Confira sua conexão e tente de novo.',
  'Search in English or Portuguese.': 'Busque em português ou em inglês.',
  'Nothing for “{0}”. Try a shorter word.': 'Nada para “{0}”. Tente uma palavra mais curta.',
  'Top {0} of {1} results. Press Enter to open one.': 'Primeiros {0} de {1} resultados. Aperte Enter para abrir.',
  '1 result': '1 resultado', '{0} results': '{0} resultados',
  '1 lesson': '1 lição', '{0} lessons': '{0} lições', '1 method': '1 método', '{0} methods': '{0} métodos', '{0} for “{1}”': '{0} para “{1}”',
  'Open a lesson and choose “Mark as learned” at the end. It will show up here.': 'Abra uma lição e escolha “Marcar como aprendida” no final. Ela vai aparecer aqui.',
  'Try a shorter word, or remove a filter.': 'Tente uma palavra mais curta ou tire um filtro.',
  'No English voice is installed on this device.': 'Nenhuma voz em inglês está instalada neste aparelho.',
  'Show translation': 'Mostrar tradução', 'Hide translation': 'Esconder tradução',
  'That’s right.': 'Isso mesmo.', 'Not this one. Try another answer.': 'Não é esta. Tente outra resposta.',
  'Not this time. The right answer is marked.': 'Não foi desta vez. A resposta certa está marcada.', '{0} of {1} answered.': '{0} de {1} respondidas.', 'You got {0} of {1}.': 'Você acertou {0} de {1}.',
  'Hide exercise': 'Ocultar exercício', 'Show exercise': 'Mostrar exercício',
  'Open all topics': 'Abrir todos os tópicos', 'Close all topics': 'Fechar todos os tópicos',
  'Open all answers': 'Abrir todas as respostas', 'Close all answers': 'Fechar todas as respostas',
};
function tr(text, ...values) { return ((pt && PT[text]) || text).replace(/\{(\d)\}/g, (_, n) => values[n]); }
const plural = (n, one, many) => tr(n === 1 ? one : many, n);

$$('[data-lang]').forEach((link) => link.addEventListener('click', () => {
  store.set('em:lang', link.dataset.lang);
  // Keep the filters, the search and the section when the language changes.
  link.href = link.href.split(/[?#]/)[0] + location.search + location.hash;
}));
