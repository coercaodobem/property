'use strict';

(() => {
  const units = window.PropertyNanoUnits;
  if (!units) return;
  const pt = document.documentElement.lang === 'pt-BR';
  const tr = (en, br) => pt ? br : en;
  const panel = document.getElementById('compare');
  const fields = [...panel.querySelectorAll('textarea')];
  const unit = document.getElementById('unit');
  const result = panel.querySelector('output');
  const labels = fields.map(field => document.getElementById(field.id + '-unit'));
  const modes = { XNO: [false, false], raw: [true, true], mixed: [false, true], reverse: [true, false] };
  let mode = 'XNO';

  function amount(text, raw) {
    const value = text.trim();
    if (!value) return null;
    if (value.length > 80) throw new Error();
    if (raw && !/^\d+$/.test(value)) throw new Error();
    const n = BigInt(raw ? value : units.xnoToRaw(value));
    if (n >= 2n ** 128n) throw new Error();
    return n;
  }

  function decimal(n) {
    const value = units.rawToXno(n);
    return pt ? value.replace('.', ',') : value;
  }

  function read() {
    return fields.map((field, i) => {
      try {
        const value = amount(field.value, modes[mode][i]);
        field.removeAttribute('aria-invalid');
        return value;
      } catch {
        field.setAttribute('aria-invalid', 'true');
        return undefined;
      }
    });
  }

  function render() {
    const values = read();
    if (values.includes(undefined)) {
      result.textContent = modes[mode][values.indexOf(undefined)]
        ? tr('Use a non-negative whole raw amount within the Nano range.', 'Use um valor inteiro em raw, sem sinal e dentro do limite da rede Nano.')
        : tr('Check the XNO amount, decimal places and range.', 'Confira o valor em XNO, as casas decimais e o limite da rede.');
      return;
    }
    if (values.includes(null)) {
      result.textContent = tr('Enter both amounts to compare.', 'Preencha os dois valores para comparar.');
      return;
    }
    const delta = values[1] - values[0];
    if (delta === 0n) {
      result.textContent = tr('Equal amounts · 0 raw difference', 'Valores iguais · diferença de 0 raw');
      return;
    }
    const direction = delta > 0n ? tr('Above', 'A mais') : tr('Below', 'A menos');
    const diff = delta > 0n ? delta : -delta;
    result.textContent = direction + ' · ' + diff + ' raw\n' + decimal(diff) + ' XNO';
  }

  function set(next, values) {
    mode = next;
    unit.value = mode;
    fields.forEach((field, i) => {
      const raw = modes[mode][i];
      labels[i].textContent = raw ? 'raw' : 'XNO';
      field.inputMode = raw ? 'numeric' : 'decimal';
      field.value = values[i] === null ? '' : raw ? values[i].toString() : decimal(values[i]);
    });
    render();
  }

  unit.addEventListener('change', () => {
    const values = read();
    if (values.includes(undefined)) {
      unit.value = mode;
      render();
      fields[values.indexOf(undefined)].focus();
      return;
    }
    if (Object.hasOwn(modes, unit.value)) set(unit.value, values);
    else unit.value = mode;
  });
  fields.forEach(field => field.addEventListener('input', render));
  document.getElementById('example').addEventListener('click', () => {
    const quoted = BigInt(units.xnoToRaw('0.005'));
    set(mode, [quoted, quoted + 1n]);
  });
  document.getElementById('clear').addEventListener('click', () => {
    set(mode, [null, null]);
    fields[0].focus();
  });
  set(mode, [null, null]);
  panel.hidden = false;
})();
