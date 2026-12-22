/* Données fictives (générées à chaque ouverture, dates relatives à aujourd'hui). Aucune donnée réelle. */
(function () {
  var seed = 20260101;
  function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function gauss() { return (rnd() + rnd() + rnd() - 1.5) / 0.5; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  var today = new Date(); today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  function dayAgo(k) { var d = new Date(today); d.setDate(d.getDate() - k); return d; }
  var nights = [[], [], []], daily = [[], [], []], debt = 90, vit = { respiratory_rate: [], oxygen_saturation: [], skin_temperature: [] };
  for (var k = 179; k >= 0; k--) {
    var wi = Math.floor(k / 60);
    var d = dayAgo(k), date = iso(d), hrv = null, rhr = Math.round(61 + gauss() * 1.6), hasNight = rnd() > 0.1 || k === 0;
    if (hasNight) {
      var late = Math.max(-1.5, Math.min(2.5, gauss() * 0.9 + 0.25));
      var bedMin = Math.round(23 * 60 + late * 60); var bm = bedMin % 1440;
      var wakeMin = Math.round(5 * 60 + 20 + gauss() * 35 + 40); var wm = wakeMin % 1440;
      var inBed = (wakeMin + 1440 - bm) % 1440, awake = Math.max(4, Math.round(12 + Math.abs(gauss()) * 12));
      var asleep = Math.max(200, Math.min(540, inBed - awake));
      hrv = Math.round(41 - 2.6 * late + gauss() * 4.2);
      debt = Math.max(30, Math.round(debt + (420 - asleep) * 0.22));
      var deep = Math.round(asleep * (0.2 + gauss() * 0.02)), rem = Math.round(asleep * (0.23 + gauss() * 0.02));
      nights[wi].push({ date: date, bedtime: pad(Math.floor(bm / 60)) + ':' + pad(bm % 60), wake_time: pad(Math.floor(wm / 60)) + ':' + pad(wm % 60),
        asleep_min: asleep, deep_min: deep, rem_min: rem, light_min: asleep - deep - rem, awake_min: awake, in_bed_min: inBed,
        efficiency_pct: Math.round(asleep / inBed * 100), score: Math.max(40, Math.min(100, Math.round(asleep / 4.6))), hrv_ms: hrv,
        resting_hr: rhr, sleep_debt_min: debt });
    }
    var z = hrv == null ? null : Math.round((hrv - 40) / 6.5 * 100) / 100, rz = Math.round((rhr - 62) / 2.2 * 100) / 100;
    daily[wi].push({ date: date, steps: Math.round(2500 + rnd() * 6500), hrv: hrv, hrvBaseline60d: 40, restingHr: rhr, rhrBaseline60d: 62,
      hrvZScore: z, rhrZScore: rz, recoveryScore: Math.max(35, Math.min(98, Math.round(72 + (z || 0) * 12 - rz * 6))), burnPartial: k === 0,
      baselineSpread: { hrv: { mean: 40, sd: 6.5 }, restingHr: { mean: 62, sd: 2.2 } }, readinessVerdict: (z || 0) < -1 ? 'rest' : (z || 0) > 1 ? 'go_hard' : 'steady' });
    var row = daily[wi][daily[wi].length - 1]; row.activeKcal = Math.round(250 + row.steps * 0.055); row.bmrKcal = 2250 + (k * 37) % 180; if (k) row.burnKcal = row.activeKcal + row.bmrKcal;
    if (k <= 90 && hasNight) {
      vit.respiratory_rate.push({ date: date, breaths_per_min: Math.round((13.8 + Math.sin(k * 2.1) * 0.5) * 10) / 10 });
      vit.oxygen_saturation.push({ date: date, avg_pct: Math.round((96.2 + Math.sin(k * 1.3) * 0.7) * 10) / 10 });
      vit.skin_temperature.push({ date: date, deviation_c: Math.round(Math.sin(k * 1.7) * 60) / 100, typical_spread_c: 0.6 });
    }
  }
  var sessions = [];
  [[1, 'WALKING', 'Marche', 48, 86, 340, 2800], [3, 'POWERLIFTING', 'Dynamophilie', 52, 92, 280, null], [5, 'WALKING', 'Marche', 35, 90, 240, 2100], [9, 'OUTDOOR_BIKE', "Vélo à l'extérieur", 24, 118, 190, null], [13, 'WALKING', 'Marche', 22, 95, 160, 1350], [18, 'POWERLIFTING', 'Dynamophilie', 49, 88, 260, null], [24, 'WALKING', 'Marche', 31, 91, 215, 1900], [41, 'WALKING', 'Marche', 27, 93, 190, 1600]].forEach(function (s) {
    var d = dayAgo(s[0]);
    sessions.push({ date: iso(d), start: iso(d) + 'T18:' + pad(10 + s[0]) + ':00-05:00', type: s[1], name: s[2], active_min: s[3], avg_hr: s[4], calories_kcal: s[5], distance_m: s[6] });
  });
  var readings = [];
  for (var i = 0; i < 36; i++) {
    var k2 = 358 - i * 10, wd = dayAgo(Math.max(12, k2)), w = 108 - i * 0.28 + gauss() * 0.6;
    readings.push({ date: iso(wd), measured_at: iso(wd) + 'T12:30:00.000Z', weight_kg: Math.round(w * 20) / 20, body_fat_pct: Math.round((27.5 - i * 0.09 + gauss() * 0.2) * 10) / 10 });
  }
  window.MOCK = { vitals: vit, sleep: { nights: nights[0].slice().reverse() }, sleepB: { nights: nights[1].slice().reverse() }, sleepC: { nights: nights[2].slice().reverse() }, daily: { rows: daily[0] }, dailyB: { rows: daily[1] }, dailyC: { rows: daily[2] }, exercises: { sessions: sessions }, weight: { readings: readings.reverse() } };
})();
