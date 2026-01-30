const unitConversions = {
  volume: {
    L: { name: 'Liters', toBase: 1 },
    mL: { name: 'Milliliters', toBase: 0.001 },
    'µL': { name: 'Microliters', toBase: 0.000001 },
    nL: { name: 'Nanoliters', toBase: 0.000000001 }
  },
  mass: {
    kg: { name: 'Kilograms', toBase: 1 },
    g: { name: 'Grams', toBase: 0.001 },
    mg: { name: 'Milligrams', toBase: 0.000001 },
    'µg': { name: 'Micrograms', toBase: 0.000000001 },
    ng: { name: 'Nanograms', toBase: 0.000000000001 }
  },
  concentration: {
    M: { name: 'Molar', toBase: 1 },
    mM: { name: 'Millimolar', toBase: 0.001 },
    'µM': { name: 'Micromolar', toBase: 0.000001 },
    nM: { name: 'Nanomolar', toBase: 0.000000001 }
  },
  temperature: {
    C: { name: 'Celsius', toBase: null },
    F: { name: 'Fahrenheit', toBase: null },
    K: { name: 'Kelvin', toBase: null }
  },
  length: {
    m: { name: 'Meters', toBase: 1 },
    cm: { name: 'Centimeters', toBase: 0.01 },
    mm: { name: 'Millimeters', toBase: 0.001 },
    'µm': { name: 'Micrometers', toBase: 0.000001 },
    nm: { name: 'Nanometers', toBase: 0.000000001 }
  }
};

let currentCategory = 'volume';

function initUnitConverter() {
  buildUnitSelects(currentCategory);
  updateUnitChips();
  const cat = document.getElementById('current-category');
  if (cat) cat.textContent = 'Volume';
}

function showConverterTab(category, btnEl) {
  currentCategory = category;

  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  const title = document.getElementById('current-category');
  if (title) title.textContent = category.charAt(0).toUpperCase() + category.slice(1);

  buildUnitSelects(category);
  updateUnitChips();

  const fromVal = document.getElementById('from-value');
  const toVal = document.getElementById('to-value');
  if (fromVal) fromVal.value = '';
  if (toVal) toVal.value = '';
}

function buildUnitSelects(category) {
  const fromUnit = document.getElementById('from-unit');
  const toUnit = document.getElementById('to-unit');
  if (!fromUnit || !toUnit) return;

  fromUnit.innerHTML = '';
  toUnit.innerHTML = '';

  const units = unitConversions[category];
  const unitKeys = Object.keys(units);

  unitKeys.forEach(u => {
    fromUnit.add(new Option(u, u));
    toUnit.add(new Option(u, u));
  });

  fromUnit.value = unitKeys[0];
  toUnit.value = unitKeys[1] || unitKeys[0];
}

function updateUnitChips() {
  const chips = document.getElementById('unit-chips');
  if (!chips) return;

  chips.innerHTML = '';
  const units = unitConversions[currentCategory];

  Object.entries(units).forEach(([symbol, data]) => {
    const chip = document.createElement('div');
    chip.className = 'unit-chip';
    chip.innerHTML = `<span class="unit-name">${symbol}</span><span class="unit-full">${data.name}</span>`;
    chips.appendChild(chip);
  });
}

function convertUnits() {
  const fromValueRaw = document.getElementById('from-value')?.value;
  const fromUnit = document.getElementById('from-unit')?.value;
  const toUnit = document.getElementById('to-unit')?.value;
  const toValueInput = document.getElementById('to-value');
  if (!toValueInput) return;

  const fromValue = parseFloat(fromValueRaw);
  if (!fromValueRaw || Number.isNaN(fromValue)) {
    toValueInput.value = '';
    return;
  }

  const units = unitConversions[currentCategory];

  // Temperature special case
  if (currentCategory === 'temperature') {
    let celsius;
    if (fromUnit === 'C') celsius = fromValue;
    else if (fromUnit === 'F') celsius = (fromValue - 32) * 5 / 9;
    else celsius = fromValue - 273.15;

    let result;
    if (toUnit === 'C') result = celsius;
    else if (toUnit === 'F') result = celsius * 9 / 5 + 32;
    else result = celsius + 273.15;

    toValueInput.value = result.toFixed(2);
    return;
  }

  // Standard conversion (through base)
  const baseValue = fromValue * units[fromUnit].toBase;
  const result = baseValue / units[toUnit].toBase;

  // Display nicely
  const abs = Math.abs(result);
  toValueInput.value = (abs !== 0 && (abs < 0.001 || abs > 1e6))
    ? result.toExponential(3)
    : result.toFixed(6).replace(/\.?0+$/, '');
}
