import { icon } from './primitives.mjs';

const GROUPS = [
  {
    title: 'Appearance', icon: 'sun',
    controls: [{ key: 'theme', label: 'Theme', options: [['light', 'Light'], ['dark', 'Dark'], ['system', 'System default']] }],
  },
  { title: 'Typography', icon: 'type', controls: [{ key: 'scale', label: 'Text size', stepper: true }] },
  {
    title: 'Animations', icon: 'audio-lines',
    controls: [{
      key: 'motion', label: 'Motion', stacked: true, help: 'motion',
      options: [
        ['full', 'Enable animations', 'Entrances, transitions and hover movement.'],
        ['reduced', 'Reduce animations', 'Short fades only. Nothing slides or grows.'],
        ['none', 'Disable non-essential animations', 'Changes happen instantly.'],
      ],
    }],
  },
  {
    title: 'Reading experience', icon: 'book-open',
    controls: [
      { key: 'font', label: 'Reading typeface', options: [['serif', 'Serif'], ['sans', 'Sans serif']] },
      { key: 'contrast', label: 'Text contrast', options: [['soft', 'Soft'], ['standard', 'Standard'], ['high', 'High']] },
      { key: 'leading', label: 'Line spacing', options: [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['relaxed', 'Relaxed']] },
      { key: 'measure', label: 'Reading width', options: [['narrow', 'Narrow'], ['comfortable', 'Comfortable'], ['wide', 'Wide']] },
      { key: 'translations', label: 'Portuguese translations', options: [['show', 'Always show'], ['tap', 'Tap to reveal']] },
    ],
  },
];

function control(c, prefix) {
  if (c.stepper) {
    return `<div class="setting"><span class="setting-label" id="${prefix}-scale">Text size</span>
<div class="stepper" role="group" aria-labelledby="${prefix}-scale">
<button type="button" data-scale="-1" aria-label="Decrease text size">${icon('minus')}</button>
<output data-scale-value aria-live="polite">100%</output>
<button type="button" data-scale="1" aria-label="Increase text size">${icon('plus')}</button>
<button type="button" class="stepper-reset" data-scale="0">Default size</button>
</div></div>`;
  }
  const opts = c.options.map(([value, label, hint]) =>
    `<label class="opt"><input type="radio" name="${prefix}-${c.key}" value="${value}" data-setting="${c.key}"><span>${label}${hint ? `<small>${hint}</small>` : ''}</span></label>`).join('');
  return `<fieldset class="setting"><legend class="setting-label">${c.label}</legend>
<div class="${c.stacked ? 'choices' : 'segmented'}">${opts}</div>${c.help ? `<p class="setting-help" data-motion-note hidden>Your device asks for reduced motion, so this starts on Reduce animations. You can change it here.</p>` : ''}</fieldset>`;
}

export function settingsPanel(prefix, heading = 'h2') {
  return `<div class="settings">${GROUPS.map((g) => `<section class="settings-group"><${heading} class="settings-title">${icon(g.icon)}${g.title}</${heading}>${g.controls.map((c) => control(c, prefix)).join('')}</section>`).join('')}
<section class="settings-group"><${heading} class="settings-title">${icon('rotate-ccw')}Preferences</${heading}>
<p class="setting-help">Every change is saved in this browser as soon as you make it.</p>
<div class="button-row"><button type="button" class="btn btn-quiet" data-reset-settings>Restore default settings</button><button type="button" class="btn btn-quiet" data-clear-progress>Clear learned lessons</button></div></section></div>`;
}
