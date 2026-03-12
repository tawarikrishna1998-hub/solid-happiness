const state = {
  user: null,
  mode: 'farmer',
  mix: []
};

const el = (id) => document.getElementById(id);

function roundInt(v) {
  return Math.max(0, Math.round(v));
}

function initAuth() {
  el('registerBtn').addEventListener('click', () => {
    const username = el('username').value.trim();
    const password = el('password').value;
    if (!username || !password) return;
    const users = JSON.parse(localStorage.getItem('agrimix_users') || '{}');
    users[username] = { password, recipes: [] };
    localStorage.setItem('agrimix_users', JSON.stringify(users));
    el('authStatus').textContent = 'Registered. Please login.';
  });

  el('loginBtn').addEventListener('click', () => {
    const username = el('username').value.trim();
    const password = el('password').value;
    const users = JSON.parse(localStorage.getItem('agrimix_users') || '{}');
    if (users[username]?.password === password) {
      state.user = username;
      el('authSection').classList.add('hidden');
      el('appSection').classList.remove('hidden');
      loadRecipes();
    } else {
      el('authStatus').textContent = 'Invalid username/password';
    }
  });
}

function fillBasics() {
  Object.keys(cropProfiles).forEach((crop) => {
    const opt = document.createElement('option');
    opt.value = crop;
    opt.textContent = crop;
    el('cropSelect').appendChild(opt);
  });

  chemicalDatabase.forEach((chem, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = chem.name;
    el('chemicalSelect').appendChild(opt);
  });

  renderDatabase();
}

function renderDatabase() {
  const q = (el('searchChem').value || '').toLowerCase();
  const rows = chemicalDatabase
    .filter((c) => `${c.name} ${c.category}`.toLowerCase().includes(q))
    .map((c) => `<tr><td>${c.name}</td><td>${c.category}</td><td>${c.n}-${c.p}-${c.k}</td><td>${c.micros}</td><td>${c.solubility}</td><td>${c.sprayMax}</td><td>${c.purityMin}-100%</td></tr>`)
    .join('');
  el('dbTable').innerHTML = rows;
}

function renderMix() {
  el('mixTable').innerHTML = state.mix
    .map((m) => `<tr><td>${m.name}</td><td>${m.category}</td><td>${m.amount} g/ml</td><td>${m.solublePct}%</td><td>${m.notes}</td></tr>`)
    .join('');
  evaluateCompatibility();
  runCalculations();
}

function evaluateCompatibility() {
  const warnings = [];
  for (let i = 0; i < state.mix.length; i += 1) {
    for (let j = i + 1; j < state.mix.length; j += 1) {
      const a = state.mix[i];
      const b = state.mix[j];
      compatibilityRules.forEach((rule) => {
        if (rule.when(a, b)) {
          warnings.push(`⚠️ ${rule.name}: ${a.name} + ${b.name}. ${rule.message}`);
        }
      });
    }
  }
  warnings.push('Safety warnings: avoid inhalation/skin contact; use gloves, mask, eye protection; keep away from children; avoid spray in heat >32°C.');
  el('compatibilityWarnings').innerHTML = warnings.map((w) => `<div>${w}</div>`).join('');
}

function runCalculations() {
  const totalAmount = state.mix.reduce((s, m) => s + m.amount, 0);
  const totalWater = Math.max(1, state.mix.reduce((s, m) => s + m.water, 0));
  const npk = state.mix.reduce((acc, m) => {
    acc.n += (m.amount * m.n / 100) * m.purity / 100;
    acc.p += (m.amount * m.p / 100) * m.purity / 100;
    acc.k += (m.amount * m.k / 100) * m.purity / 100;
    return acc;
  }, { n: 0, p: 0, k: 0 });

  const waterNeedPerKg = roundInt((1000 / Math.max(1, totalAmount)) * totalWater);
  const waterNeedPerL = roundInt(totalAmount / totalWater);
  const solublePct = roundInt((state.mix.reduce((s, m) => s + m.solublePct, 0) / Math.max(1, state.mix.length)));

  const ec = (totalAmount / totalWater) * 0.0018;
  const osmoticPressure = ec * 0.36;
  const burnProb = Math.min(100, roundInt(ec * 22 + (solublePct > 70 ? 10 : 0)));
  const safeSalt = ec < 2.0 ? 'Safe' : ec < 3.2 ? 'Caution' : 'High Risk';

  el('calcResult').innerHTML = `
    <strong>Total Nutrients:</strong> N ${roundInt(npk.n)} g, P ${roundInt(npk.p)} g, K ${roundInt(npk.k)} g<br>
    <strong>Water Need:</strong> ${waterNeedPerKg} L water per kg mix, ${waterNeedPerL} g/ml chemical per litre solution<br>
    <strong>Avg Water Soluble:</strong> ${solublePct}%
  `;

  el('safetyResult').innerHTML = `
    <strong>EC:</strong> ${ec.toFixed(2)} mS/cm<br>
    <strong>Osmotic Pressure:</strong> ${osmoticPressure.toFixed(2)} bar<br>
    <strong>Crop Burn Probability:</strong> ${burnProb}%<br>
    <strong>Safe Salt Load:</strong> ${safeSalt}<br>
    <em>This is an advisory estimate. Always run a jar test and trial patch.</em>
  `;
}

function suggestByTarget() {
  const tN = Number(el('targetN').value) || 0;
  const tP = Number(el('targetP').value) || 0;
  const tK = Number(el('targetK').value) || 0;
  const basis = 1000;

  const urea = chemicalDatabase.find((c) => c.name === 'Urea');
  const mkp = chemicalDatabase.find((c) => c.name.includes('MKP'));
  const kno3 = chemicalDatabase.find((c) => c.name === 'Potassium Nitrate');

  const ureaAmt = roundInt((tN / Math.max(1, urea.n)) * basis);
  const mkpAmt = roundInt((tP / Math.max(1, mkp.p)) * basis);
  const kno3Amt = roundInt((tK / Math.max(1, kno3.k)) * basis);

  el('calcResult').innerHTML = `Suggested formula (integer, no decimals): Urea ${ureaAmt} g + MKP ${mkpAmt} g + Potassium Nitrate ${kno3Amt} g per 1000 g basis.`;
}

function suggestMixtureByCrop() {
  const acre = Math.max(1, Number(el('acreInput').value) || 1);
  const crop = el('cropSelect').value;
  const tank = Number(el('tankSize').value);
  const profile = cropProfiles[crop] || cropProfiles.Rice;
  const sprayDose = profile.sprayDose;

  const urea = roundInt(acre * sprayDose * 10);
  const mkp = roundInt(acre * sprayDose * 8);
  const seaweed = roundInt(acre * sprayDose * 3);
  const water = roundInt(acre * tank * 8);

  el('recommendation').innerHTML = `
    <strong>${crop} recommendation for ${acre} acre:</strong><br>
    Urea: ${urea} g, MKP: ${mkp} g, Seaweed: ${seaweed} ml, Water: ${water} L.<br>
    Tank mode (${tank}L): per tank use Urea ${roundInt(urea / Math.max(1, (water / tank)))} g, MKP ${roundInt(mkp / Math.max(1, (water / tank)))} g, Seaweed ${roundInt(seaweed / Math.max(1, (water / tank)))} ml.<br>
    Region note: adjust ±10% based on local weather, soil EC and crop stage.
  `;
}

function saveRecipe() {
  const recipeName = el('recipeName').value.trim();
  if (!state.user || !recipeName || state.mix.length === 0) return;
  const users = JSON.parse(localStorage.getItem('agrimix_users') || '{}');
  const recipes = users[state.user].recipes || [];
  recipes.push({ name: recipeName, mix: state.mix });
  users[state.user].recipes = recipes;
  localStorage.setItem('agrimix_users', JSON.stringify(users));
  loadRecipes();
}

function loadRecipes() {
  const users = JSON.parse(localStorage.getItem('agrimix_users') || '{}');
  const recipes = users[state.user]?.recipes || [];
  el('recipeSelect').innerHTML = recipes.map((r, i) => `<option value="${i}">${r.name}</option>`).join('');
}

function wireEvents() {
  document.querySelectorAll('input[name="mode"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.mode = e.target.value;
      el('modeHint').textContent = state.mode === 'farmer'
        ? 'Farmer mode: simple language, fewer fields, clear warnings.'
        : 'Expert mode: complete database, target formula and safety analytics.';
      document.body.classList.toggle('farmer', state.mode === 'farmer');
    });
  });

  el('addChemicalBtn').addEventListener('click', () => {
    const chem = chemicalDatabase[Number(el('chemicalSelect').value)];
    const amount = roundInt(Number(el('amountInput').value) || 0);
    const water = roundInt(Number(el('waterInput').value) || 0);
    const purity = Math.min(100, Math.max(98, Number(el('purityInput').value) || 99));
    if (!chem || amount <= 0 || water <= 0) return;
    const solublePct = roundInt(Math.min(100, chem.solubility / 10));

    state.mix.push({
      ...chem,
      amount,
      water,
      purity,
      solublePct,
      notes: `${purity}% purity, spray max ${chem.sprayMax} g/L`
    });
    renderMix();
  });

  el('clearMixBtn').addEventListener('click', () => {
    state.mix = [];
    renderMix();
  });

  el('calculateMixBtn').addEventListener('click', runCalculations);
  el('suggestTargetBtn').addEventListener('click', suggestByTarget);
  el('recommendBtn').addEventListener('click', suggestMixtureByCrop);
  el('saveRecipeBtn').addEventListener('click', saveRecipe);
  el('loadRecipeBtn').addEventListener('click', () => {
    const idx = Number(el('recipeSelect').value);
    const users = JSON.parse(localStorage.getItem('agrimix_users') || '{}');
    const r = users[state.user]?.recipes?.[idx];
    if (r) {
      state.mix = r.mix;
      renderMix();
    }
  });
  el('searchChem').addEventListener('input', renderDatabase);
}

initAuth();
fillBasics();
wireEvents();
