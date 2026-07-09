const SELECTED = ["USD", "EUR", "RUB", "GBP", "CNY"];

const cardsEl = document.querySelector("#cards");
const loadingEl = document.querySelector("#loading");
const errorEl = document.querySelector("#error");

async function loadRates() {
  try {
    const res = await fetch("https://cbu.uz/ru/arkhiv-kursov-valyut/json/");
    if (!res.ok) throw new Error("So'rov xato: " + res.status);
    const data = await res.json();

    const filtered = SELECTED
      .map(code => data.find(item => item.Ccy === code))
      .filter(Boolean);

    loadingEl.classList.add("hidden");
    renderCards(filtered);
  } catch (err) {
    loadingEl.classList.add("hidden");
    errorEl.textContent = "Ma'lumotni olishda xatolik: " + err.message;
    errorEl.classList.remove("hidden");
  }
}

function renderCards(list) {
  cardsEl.innerHTML = list.map(item => {
    const rate = parseFloat(item.Rate).toLocaleString("ru-RU");

    return `
      <div class="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
        <div class="mb-3">
          <span class="text-sm font-medium text-slate-500">${item.Ccy}</span>
        </div>
        <p class="text-slate-800 text-lg">
          1 ${item.CcyNm_UZ || item.Ccy} = <span class="font-semibold">${rate}</span> so'm
        </p>
      </div>
    `;
  }).join("");
}

loadRates();