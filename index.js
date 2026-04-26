// Page Navigation //
  function showPage(id, btn) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
    window.scrollTo(0, 0);
  }

  // Tool 1: Unit Converter //
  const LEN = { m:1, km:1000, mi:1609.344, ft:0.3048, cm:0.01 };
  const WGT = { kg:1, lb:0.453592, g:0.001 };

  function convertUnit() {
    const val  = parseFloat(document.getElementById('uc-val').value);
    const from = document.getElementById('uc-from').value;
    const to   = document.getElementById('uc-to').value;
    const out  = document.getElementById('uc-result');

    if (isNaN(val)) { out.textContent = 'Please enter a number.'; return; }

    const TEMP = ['c', 'f', 'k'];
    if (TEMP.includes(from) || TEMP.includes(to)) {
      if (!TEMP.includes(from) || !TEMP.includes(to)) {
        out.textContent = 'Pick units from the same group.'; return;
      }
      let celsius = from === 'c' ? val : from === 'f' ? (val-32)*5/9 : val-273.15;
      let result  = to   === 'c' ? celsius : to === 'f' ? celsius*9/5+32 : celsius+273.15;
      out.textContent = val + ' ' + from.toUpperCase() + ' = ' + +result.toFixed(4) + ' ' + to.toUpperCase();
      return;
    }

    if (LEN[from] && LEN[to]) {
      out.textContent = val + ' ' + from + ' = ' + +(val * LEN[from] / LEN[to]).toFixed(5) + ' ' + to;
    } else if (WGT[from] && WGT[to]) {
      out.textContent = val + ' ' + from + ' = ' + +(val * WGT[from] / WGT[to]).toFixed(5) + ' ' + to;
    } else {
      out.textContent = 'Please pick units from the same group.';
    }
  }

  //Tool 2: Password Generator//
  function generatePwd() {
    const len   = +document.getElementById('pg-len').value;
    const chars = (document.getElementById('pg-up').checked ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' : '')
                + (document.getElementById('pg-lo').checked ? 'abcdefghijklmnopqrstuvwxyz' : '')
                + (document.getElementById('pg-nu').checked ? '0123456789' : '')
                + (document.getElementById('pg-sy').checked ? '!@#$%^&*()-_=+[]{}|;:,.<>?' : '');

    if (!chars) { document.getElementById('pg-out').value = 'Select at least one option.'; return; }

    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    document.getElementById('pg-out').value = Array.from(arr, n => chars[n % chars.length]).join('');
  }

  function copyPwd() {
    const val = document.getElementById('pg-out').value;
    if (!val) return;
    navigator.clipboard.writeText(val).then(() => {
      alert('Password copied to clipboard!');
    });
  }

  // Tool 3: Text Analyzer //
  function analyzeText() {
    const txt   = document.getElementById('ta-in').value;
    const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    const secs  = Math.ceil(words / 200 * 60);

    document.getElementById('ta-w').textContent = words;
    document.getElementById('ta-c').textContent = txt.length;
    document.getElementById('ta-s').textContent = txt.trim() ? (txt.match(/[.!?]+/g) || []).length : 0;
    document.getElementById('ta-r').textContent = secs < 60 ? secs + 's'
      : Math.floor(secs/60) + 'm ' + (secs%60 ? secs%60+'s' : '');
  }