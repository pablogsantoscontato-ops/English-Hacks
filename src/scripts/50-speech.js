/* Listen buttons, using the voices installed on the device */
if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
  const synth = window.speechSynthesis;
  const voice = () => {
    const voices = synth.getVoices().filter((v) => /^en/i.test(v.lang));
    return voices.find((v) => /^en[-_]US/i.test(v.lang) && v.default) || voices.find((v) => /^en[-_]US/i.test(v.lang)) || voices[0];
  };
  synth.getVoices(); // some browsers load the list only after the first request
  const speak = (text, button) => {
    const wasPlaying = button.classList.contains('is-speaking');
    synth.cancel();
    $$('.is-speaking').forEach((b) => b.classList.remove('is-speaking'));
    if (wasPlaying) return;
    const chosen = voice();
    if (!chosen) return toast(tr('No English voice is installed on this device.'));
    const line = new SpeechSynthesisUtterance(text);
    line.voice = chosen;
    line.lang = chosen.lang;
    line.rate = 0.95;
    const stop = () => button.classList.remove('is-speaking');
    line.onend = stop;
    line.onerror = stop;
    button.classList.add('is-speaking');
    synth.speak(line);
  };
  $$('[data-speak]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => speak(b.dataset.speak, b)); });
  const benchListen = $('[data-bench-listen]');
  if (benchListen) {
    benchListen.hidden = false;
    benchListen.addEventListener('click', () => speak($('.bench-panel:not([hidden])').dataset.speakText, benchListen));
  }
  window.addEventListener('pagehide', () => synth.cancel());
}
