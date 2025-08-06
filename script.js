function calculate() {
  const inr = parseFloat(document.getElementById("inr").value);
  const bleeding = document.getElementById("bleeding").value;
  const dose = parseFloat(document.getElementById("currentDose").value);
  const weeks = parseInt(document.getElementById("weeks").value);

  let recommendation = '';
  let newDose = dose;

  if (bleeding === 'yes') {
    recommendation = "มีเลือดออก: ให้ Vitamin K₁ 10 mg IV + FFP";
  } else if (inr < 1.5) {
    newDose = dose * 1.15;
    recommendation = "เพิ่มขนาดยา 10–20%";
  } else if (inr < 2.0) {
    newDose = dose * 1.075;
    recommendation = "เพิ่มขนาดยา 5–10%";
  } else if (inr <= 3.0) {
    recommendation = "ให้ขนาดยาเท่าเดิม";
  } else if (inr <= 3.9) {
    newDose = dose * 0.925;
    recommendation = "ลดขนาดยา 5–10%";
  } else if (inr <= 4.9) {
    newDose = dose * 0.9;
    recommendation = "หยุดยา 1 วัน แล้วลดขนาดยา 10%";
  } else if (inr <= 8.9) {
    recommendation = "หยุดยา 1–2 วัน และให้ Vit K₁ 1 mg oral";
  } else {
    recommendation = "Vit K₁ 5–10 mg oral";
  }

  const perDay = newDose / 7;
  let plan = '<ul>';
  let total2 = 0, total3 = 0;

  for (let i = 0; i < 7; i++) {
    let doseToday = perDay;
    let count3 = Math.floor(doseToday / 3);
    let remainder = doseToday - count3 * 3;
    let count2 = Math.round(remainder / 2);

    total2 += count2;
    total3 += count3;

    plan += `<li>วัน ${['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'][i]}: ` +
            `<span class="pill orange">${count2 ? count2 : ''}</span> ` +
            `<span class="pill blue">${count3 ? count3 : ''}</span></li>`;
  }
  plan += '</ul>';

  const output = document.getElementById("output");
  output.innerHTML = `<strong>${recommendation}</strong><br>` +
                     `ขนาดยาใหม่ประมาณ: ${newDose.toFixed(1)} mg/wk<br>` +
                     `<strong>แผนรายวัน:</strong> ${plan}` +
                     `<br><strong>จำนวนเม็ดรวม:</strong><br>` +
                     `Warfarin 2 mg: ${total2 * weeks} เม็ด<br>` +
                     `Warfarin 3 mg: ${total3 * weeks} เม็ด<br>`;
}
