document.addEventListener("DOMContentLoaded", function () {

  const LEMBUR = 43200;

  const namaHari = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
  const namaBulan = ["Januari","Februari","Maret","April","Mei","Juni",
                     "Juli","Agustus","September","Oktober","November","Desember"];

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  const prevMonth = currentMonth - 1 < 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth - 1 < 0 ? currentYear - 1 : currentYear;

  const daysInPrev = new Date(prevYear, prevMonth + 1, 0).getDate();
  const daysInNow = new Date(currentYear, currentMonth + 1, 0).getDate();

  const calendarPrevEl = document.getElementById("calendarPrev");
  const calendarNowEl = document.getElementById("calendarNow");
  const infoEl = document.getElementById("infoHariKerja");
  const hasilEl = document.getElementById("hasil");
const pesanEstimasiEl = document.getElementById("pesanEstimasi");
  document.getElementById("bulanSebelumnya").textContent =
    `${namaBulan[prevMonth]} ${prevYear}`;

  document.getElementById("bulanSekarang").textContent =
    `${namaBulan[currentMonth]} ${currentYear}`;

let selectedDays = new Map(); 
// value: 1 = kerja biasa, 2 = libur nasional

  function buatKalender(tahun, bulan, jumlahHari, targetEl) {

    targetEl.innerHTML = "";

    // Header hari
    namaHari.forEach(h => {
      const header = document.createElement("div");
      header.textContent = h;
      header.classList.add("header-day");
      targetEl.appendChild(header);
    });

    const firstDay = new Date(tahun, bulan, 1).getDay();

    // Offset kosong sebelum tanggal 1
    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement("div");
      targetEl.appendChild(empty);
    }

    for (let i = 1; i <= jumlahHari; i++) {
      const dayEl = document.createElement("div");
      const date = new Date(tahun, bulan, i);
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const idHari = `${tahun}-${bulan}-${i}`;

      dayEl.textContent = i;
      dayEl.classList.add("day");
      if (isWeekend) dayEl.classList.add("weekend");

      dayEl.addEventListener("click", () => {

  const currentStatus = selectedDays.get(idHari) || 0;

  if (currentStatus === 0) {
    selectedDays.set(idHari, 1);
    dayEl.classList.add("active");
  } 
  else if (currentStatus === 1) {
    selectedDays.set(idHari, 2);
    dayEl.classList.remove("active");
    dayEl.classList.add("holiday");
  } 
  else {
    selectedDays.delete(idHari);
    dayEl.classList.remove("active");
    dayEl.classList.remove("holiday");
  }

  updateInfo();
});

      targetEl.appendChild(dayEl);
    }
  }

  function updateInfo() {

  let kerjaBiasa = 0;
  let liburNasional = 0;
  let lemburWeekend = 0;

  selectedDays.forEach((status, idHari) => {

    const [y, m, d] = idHari.split("-").map(Number);
    const date = new Date(y, m, d);
    const day = date.getDay();

    const isWeekendLogic = (day === 0 || day === 6 || day === 1);

    if (status === 1) {
      kerjaBiasa++;
      if (isWeekendLogic) lemburWeekend++;
    }

    if (status === 2) {
      liburNasional++;
      if (isWeekendLogic) lemburWeekend++;
    }

  });

  infoEl.textContent =
    `Kerja: ${kerjaBiasa} | Libur Nasional (x2): ${liburNasional} | Lembur: ${lemburWeekend}`;
}

function hitungGaji() {

  const gajiHarian = parseInt(document.getElementById("gajiHarian").value) || 0;
  const bonusPremi = parseInt(document.getElementById("bonusPremi").value) || 0;
  const bonusLain = parseInt(document.getElementById("bonusLain").value) || 0;

  let kerjaBiasa = 0;
  let liburNasional = 0;
  let lemburWeekend = 0;

  selectedDays.forEach((status, idHari) => {

    const [y, m, d] = idHari.split("-").map(Number);
    const date = new Date(y, m, d);
    const day = date.getDay();

    const isWeekendLogic = (day === 0 || day === 6 || day === 1);

    if (status === 1) {
      kerjaBiasa++;
      if (isWeekendLogic) lemburWeekend++;
    }

    if (status === 2) {
      liburNasional++;
      if (isWeekendLogic) lemburWeekend++;
    }

  });

  const total =
    (gajiHarian * kerjaBiasa) +
    (gajiHarian * 2 * liburNasional) +
    (LEMBUR * lemburWeekend) +
    bonusPremi +
    bonusLain;

  hasilEl.textContent =
    `Estimasi total Penghasilan: Rp ${total.toLocaleString('id-ID')}`;
  pesanEstimasiEl.textContent =
  "Hitungan bersifat estimasi hitungan belum termasuk potongan. Tidak 100% akurat";

  const modal = document.getElementById("modalGaji");
const modalHasil = document.getElementById("modalHasil");

modalHasil.textContent =
  `Total Penghasilan: Rp ${total.toLocaleString('id-ID')}`;

modal.style.display = "block";

}

  document.getElementById("btnHitung").addEventListener("click", hitungGaji);

const modal = document.getElementById("modalGaji");
const closeModal = document.getElementById("closeModal");

closeModal.addEventListener("click", function() {
  modal.style.display = "none";
});

window.addEventListener("click", function(e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

  // Generate kalender
  buatKalender(prevYear, prevMonth, daysInPrev, calendarPrevEl);
  buatKalender(currentYear, currentMonth, daysInNow, calendarNowEl);

});