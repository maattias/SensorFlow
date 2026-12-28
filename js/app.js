const $ = (id) => document.getElementById(id);
let historial = [], reloj = null, elegido = "te";

$("serie").innerHTML = SENSORES.map(([k, n]) => `<option value="${k}">${n}</option>`).join("");
$("sensores").innerHTML = SENSORES.map(([k, n, u]) => `<button class="sensor" data-k="${k}">${n}<b id="v-${k}">—</b>${u}</button>`).join("");

function graficar() {
  const c = $("linea"), w = (c.width = c.clientWidth), h = (c.height = c.clientHeight), g = c.getContext("2d");
  const v = historial.map((l) => l.sensores[elegido]);
  g.fillStyle = "#8fb0ac";
  g.font = "11px sans-serif";
  if (!v.length) return g.fillText("Esperando lecturas…", 10, 20);
  const min = Math.min(...v) - 1, max = Math.max(...v) + 1;
  const X = (i) => 40 + (i * (w - 50)) / 29, Y = (n) => h - 14 - ((n - min) / (max - min)) * (h - 28);
  g.fillText(max.toFixed(1), 2, 16);
  g.fillText(min.toFixed(1), 2, h - 12);
  g.strokeStyle = "#4fd1c5";
  g.lineWidth = 2.5;
  g.beginPath();
  v.forEach((n, i) => (i ? g.lineTo(X(i), Y(n)) : g.moveTo(X(i), Y(n))));
  g.stroke();
  g.fillStyle = "#4fd1c5";
  v.forEach((n, i) => { g.beginPath(); g.arc(X(i), Y(n), 3, 0, 7); g.fill(); });
}

function mostrar() {
  const ultima = historial.at(-1);
  SENSORES.forEach(([k]) => {
    const el = $("v-" + k);
    el.textContent = ultima ? ultima.sensores[k] : "—";
    const t = el.parentElement;
    t.classList.toggle("sel", k === elegido);
    t.classList.remove("nuevo");
    void t.offsetWidth;
    t.classList.add("nuevo");
  });
  $("histo").innerHTML = HISTOGRAMA.map(([k, n]) => { const v = ultima?.sensores[k] ?? 0; return `<div>${v ? Math.round(v) : ""}<i style="height:${Math.max(0, (v - 950) * 1.8)}px"></i>${n}</div>`; }).join("");
  graficar();
}

// Recorrido del mensaje: sensor → broker → Node-RED → tablero
function publicar() {
  const lectura = generarLectura(), cables = document.querySelectorAll(".cable");
  [0, 1, 2, 3].forEach((i) => setTimeout(() => {
    const n = $("n" + i);
    n.classList.add("activo");
    setTimeout(() => n.classList.remove("activo"), 350);
    if (i < 3) { cables[i].classList.remove("pasa"); void cables[i].offsetWidth; cables[i].classList.add("pasa"); }
    else {
      historial = [...historial, lectura].slice(-30);
      $("consola").textContent = `[${new Date().toLocaleTimeString("es-CL")}] sensores ${JSON.stringify(lectura)}\n` + $("consola").textContent.split("\n").slice(0, 40).join("\n");
      mostrar();
    }
  }, i * 400));
}

function correr(activo) {
  clearInterval(reloj);
  reloj = activo ? setInterval(publicar, +$("ritmo").value) : null;
  $("iniciar").textContent = activo ? "⏸ Pausar" : "▶ Publicar";
}
$("iniciar").onclick = () => correr(!reloj);
$("uno").onclick = publicar;
$("ritmo").onchange = () => reloj && correr(true);
$("limpiar").onclick = () => { historial = []; $("consola").textContent = ""; mostrar(); };
$("serie").onchange = (e) => { elegido = e.target.value; mostrar(); };
$("sensores").onclick = (e) => { const t = e.target.closest(".sensor"); if (t) { elegido = $("serie").value = t.dataset.k; mostrar(); } };
$("ayuda-btn").onclick = () => document.querySelector("dialog").showModal();
window.addEventListener("resize", graficar);

mostrar();
publicar();
correr(true);
