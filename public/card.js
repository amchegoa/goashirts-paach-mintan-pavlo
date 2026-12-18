export function drawShareCard(canvas, result) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#121212";
  ctx.lineWidth = 18;
  ctx.strokeRect(46, 46, w - 92, h - 92);
  ctx.lineWidth = 3;
  ctx.strokeRect(78, 78, w - 156, h - 156);

  ctx.fillStyle = "#121212";
  ctx.textAlign = "center";
  ctx.font = "700 78px Poppins, sans-serif";
  ctx.fillText("goashirts", w / 2, 210);

  ctx.font = "500 26px Jost, sans-serif";
  ctx.fillText("GOAN TEES, KONKANI LINES", w / 2, 268);

  const pavlo = result.finishState === "PAVLO";
  const title = pavlo ? "PAVLO!" : "FALYA YETAM";
  ctx.font = pavlo ? "700 92px Poppins, sans-serif" : "700 68px Poppins, sans-serif";
  const boxW = pavlo ? 640 : 820;
  const boxH = 150;
  const boxX = (w - boxW) / 2;
  const boxY = 360;
  if (pavlo) {
    ctx.fillStyle = "#121212";
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(title, w / 2, boxY + 102);
  } else {
    ctx.strokeStyle = "#121212";
    ctx.lineWidth = 8;
    ctx.strokeRect(boxX, boxY, boxW, boxH);
    ctx.fillStyle = "#121212";
    ctx.fillText(title, w / 2, boxY + 98);
  }

  ctx.fillStyle = "#121212";
  ctx.font = "700 120px Poppins, sans-serif";
  ctx.fillText(Number(result.score || 0).toLocaleString("en-IN"), w / 2, 680);

  ctx.font = "500 34px Jost, sans-serif";
  const bits = [result.timeText, result.town, result.comboText].filter(Boolean);
  ctx.fillText(bits.join("   ·   "), w / 2, 760);

  ctx.font = "600 40px Poppins, sans-serif";
  ctx.fillText(result.rankText || "THE DAILY LANE", w / 2, 860);

  drawScooterMark(ctx, w / 2, 1000);

  ctx.font = "600 32px Poppins, sans-serif";
  ctx.fillText("paach mintan pavlo", w / 2, 1110);
  ctx.font = "500 26px Jost, sans-serif";
  ctx.fillText(result.dateText || "", w / 2, 1156);
  ctx.font = "500 28px Jost, sans-serif";
  ctx.fillText("goashirts.com/pages/play", w / 2, 1204);
}

function drawScooterMark(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "#121212";
  ctx.fillStyle = "#121212";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(-150, 20);
  ctx.quadraticCurveTo(-40, -70, 40, -30);
  ctx.quadraticCurveTo(90, -10, 150, 20);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-90, 28, 36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(110, 28, 36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-20, -20);
  ctx.lineTo(-50, -70);
  ctx.lineTo(10, -78);
  ctx.stroke();
  ctx.restore();
}
