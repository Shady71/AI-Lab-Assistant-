let sequenceType = 'DNA';

function initSequenceCleaner() {
  const input = document.getElementById('sequence-input');
  if (!input) return;
  input.addEventListener('input', cleanSequence);
}

function setSequenceType(type) {
  sequenceType = type;

  const dnaBtn = document.getElementById('dna-btn');
  const rnaBtn = document.getElementById('rna-btn');

  if (dnaBtn) dnaBtn.classList.toggle('active', type === 'DNA');
  if (rnaBtn) rnaBtn.classList.toggle('active', type === 'RNA');

  cleanSequence();
}

function cleanSequence() {
  const inputEl = document.getElementById('sequence-input');
  const outputEl = document.getElementById('sequence-output');
  if (!inputEl || !outputEl) return;

  const input = inputEl.value;
  if (!input.trim()) {
    outputEl.value = '';
    return;
  }

  // remove FASTA header lines
  let sequence = input.replace(/^>.*$/gm, '');
  // keep letters only, uppercase
  sequence = sequence.replace(/[^A-Za-z]/g, '').toUpperCase();

  // validate based on DNA/RNA
  if (sequenceType === 'DNA') sequence = sequence.replace(/[^ATGC]/g, '');
  else sequence = sequence.replace(/[^AUGC]/g, '');

  outputEl.value = sequence;
}

function clearSequence() {
  const inputEl = document.getElementById('sequence-input');
  const outputEl = document.getElementById('sequence-output');
  if (inputEl) inputEl.value = '';
  if (outputEl) outputEl.value = '';
}

async function copySequence(btnEl) {
  const outputEl = document.getElementById('sequence-output');
  if (!outputEl) return;

  const text = outputEl.value || '';
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    if (btnEl) {
      const original = btnEl.innerHTML;
      btnEl.innerHTML = '✓ Copied!';
      setTimeout(() => (btnEl.innerHTML = original), 1500);
    }
  } catch {
    // fallback
    outputEl.select();
    document.execCommand('copy');
  }
}
