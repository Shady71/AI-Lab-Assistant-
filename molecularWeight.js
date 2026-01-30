const aminoWeights = {
  A: 89.1, R: 174.2, N: 132.1, D: 133.1, C: 121.2,
  E: 147.1, Q: 146.2, G: 75.1, H: 155.2, I: 131.2,
  L: 131.2, K: 146.2, M: 149.2, F: 165.2, P: 115.1,
  S: 105.1, T: 119.1, W: 204.2, Y: 181.2, V: 117.2
};

function initMolecularWeight() {
  const input = document.getElementById('amino-input');
  if (!input) return;
  input.addEventListener('input', calculateMolecularWeight);
}

function calculateMolecularWeight() {
  const inputEl = document.getElementById('amino-input');
  const resultEl = document.getElementById('mw-result');
  if (!inputEl || !resultEl) return;

  const input = inputEl.value;
  if (!input.trim()) {
    resultEl.innerHTML = '<p style="color:#8b95a8;">Enter an amino acid sequence to calculate molecular weight</p>';
    return;
  }

  const sequence = input.replace(/[^A-Za-z]/g, '').toUpperCase();

  let weight = 0;
  let validCount = 0;
  const invalidChars = new Set();

  for (const ch of sequence) {
    if (aminoWeights[ch]) {
      weight += aminoWeights[ch];
      validCount++;
    } else {
      invalidChars.add(ch);
    }
  }

  // subtract water per peptide bond
  if (validCount > 1) weight -= (validCount - 1) * 18.015;

  let html = `
    <div style="text-align:left;">
      <div style="font-size:2rem;color:#667eea;margin-bottom:20px;text-align:center;">
        ${weight.toFixed(2)} Da
      </div>
      <div style="background:rgba(15,23,41,0.6);padding:15px;border-radius:8px;margin-bottom:10px;">
        <strong>Sequence Length:</strong> ${validCount} amino acids
      </div>
      <div style="background:rgba(15,23,41,0.6);padding:15px;border-radius:8px;margin-bottom:10px;">
        <strong>Molecular Weight:</strong> ${weight.toFixed(2)} Da (${(weight / 1000).toFixed(3)} kDa)
      </div>
  `;

  if (invalidChars.size > 0) {
    html += `
      <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);padding:15px;border-radius:8px;color:#ef4444;">
        <strong>Warning:</strong> Invalid characters found: ${Array.from(invalidChars).join(', ')}
      </div>
    `;
  }

  html += `</div>`;
  resultEl.innerHTML = html;
}

function clearAmino() {
  const inputEl = document.getElementById('amino-input');
  if (inputEl) inputEl.value = '';
  calculateMolecularWeight();
}
