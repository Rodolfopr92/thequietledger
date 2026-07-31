(() => {
  'use strict';

  const registry = window.QuietLedgerCharacterCards;
  if (!registry) throw new Error('Character-card schema is missing.');

  const $ = id => document.getElementById(id);
  const clone = value => JSON.parse(JSON.stringify(value));
  let state = clone(registry.sample);
  let mounted = false;

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }

  function nextId() {
    return `f${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  }

  function meterValue(value) {
    const number = Number.parseFloat(value);
    if (!Number.isFinite(number)) return 50;
    return Math.max(0, Math.min(100, number));
  }

  function renderField(field) {
    const value = escapeHtml(field.value || '—');
    const label = escapeHtml(field.label || 'FIELD');
    const meter = field.type === 'meter'
      ? `<div class="card-meter"><i style="--meter:${meterValue(field.value)}%"></i></div>`
      : '';
    return `<article class="card-field" data-type="${escapeHtml(field.type)}"><small>${label}</small><b>${value}</b>${meter}</article>`;
  }

  function chartPoints(values) {
    const clean = (values || []).map(value => Math.max(0, Math.min(100, Number(value) || 0)));
    if (clean.length < 2) return '30,420 960,95';
    const left = 30;
    const right = 960;
    const top = 60;
    const bottom = 460;
    return clean.map((value, index) => {
      const x = left + (right - left) * index / (clean.length - 1);
      const y = bottom - (bottom - top) * value / 100;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  }

  function renderPreview() {
    $('cardTitleOut').textContent = state.name || 'UNTITLED';
    $('cardSubtitleOut').textContent = state.subtitle || '—';
    $('cardStatusOut').textContent = state.status || '—';
    $('cardPortraitOut').src = state.portrait;
    $('cardChartLine').setAttribute('points', chartPoints(state.chart));

    for (const region of registry.regions) {
      const node = $(`cardRegion${region[0].toUpperCase()}${region.slice(1)}`);
      if (!node) continue;
      node.innerHTML = state.fields.filter(field => field.region === region).map(renderField).join('');
    }
  }

  function fieldRow(field) {
    const row = document.createElement('div');
    row.className = 'field-row';
    row.dataset.fieldId = field.id;
    row.innerHTML = `
      <input aria-label="Field label" value="${escapeHtml(field.label)}" data-field-key="label" />
      <input aria-label="Field value" value="${escapeHtml(field.value)}" data-field-key="value" />
      <select aria-label="Field type" data-field-key="type">
        ${registry.fieldTypes.map(type => `<option value="${type}"${type === field.type ? ' selected' : ''}>${type.toUpperCase()}</option>`).join('')}
      </select>
      <select aria-label="Field region" data-field-key="region">
        ${registry.regions.map(region => `<option value="${region}"${region === field.region ? ' selected' : ''}>${region.toUpperCase()}</option>`).join('')}
      </select>
      <button type="button" aria-label="Remove field">×</button>
    `;

    row.querySelectorAll('[data-field-key]').forEach(control => {
      control.addEventListener('input', () => {
        const target = state.fields.find(item => item.id === field.id);
        if (!target) return;
        target[control.dataset.fieldKey] = control.value;
        renderPreview();
      });
    });
    row.querySelector('button').addEventListener('click', () => {
      state.fields = state.fields.filter(item => item.id !== field.id);
      renderEditor();
      renderPreview();
    });
    return row;
  }

  function renderEditor() {
    const editor = $('cardFieldEditor');
    editor.innerHTML = '';
    state.fields.forEach(field => editor.appendChild(fieldRow(field)));
  }

  function bindIdentity() {
    const bindings = [
      ['cardNameInput', 'name'],
      ['cardSubtitleInput', 'subtitle'],
      ['cardStatusInput', 'status'],
      ['cardPortraitInput', 'portrait']
    ];
    bindings.forEach(([id, key]) => {
      $(id)?.addEventListener('input', event => {
        state[key] = event.target.value;
        renderPreview();
      });
    });
  }

  function syncIdentityInputs() {
    $('cardNameInput').value = state.name;
    $('cardSubtitleInput').value = state.subtitle;
    $('cardStatusInput').value = state.status;
    $('cardPortraitInput').value = state.portrait;
  }

  function exportJson() {
    const payload = {
      schemaVersion: registry.schemaVersion,
      ...state
    };
    const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(state.name || 'character-card').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function setup() {
    if (mounted) return true;
    if (!$('characterCardPreview')) return false;
    mounted = true;
    bindIdentity();
    $('addCardField')?.addEventListener('click', () => {
      state.fields.push({ id: nextId(), label: 'New field', value: 'Editable value', type: 'text', region: 'footer' });
      renderEditor();
      renderPreview();
      $('cardFieldEditor')?.lastElementChild?.querySelector('input')?.focus();
    });
    $('resetCard')?.addEventListener('click', () => {
      state = clone(registry.sample);
      syncIdentityInputs();
      renderEditor();
      renderPreview();
    });
    $('exportCard')?.addEventListener('click', exportJson);
    renderEditor();
    renderPreview();
    return true;
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', setup, { once: true });
  } else {
    queueMicrotask(setup);
  }
  window.QuietLedgerCharacterCardRuntime = Object.freeze({ getState: () => clone(state), start: setup });
})();