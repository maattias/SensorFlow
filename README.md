// Sensores y distribuciones normales tomados de enviar_http_nodered.py
const SENSORES = [["te","Temperatura","°C",20,2.1],["hu","Humedad","%",70,2.1],["pa","Presión","hPa",900,10.1],["co1","MP 1.0","µg/m³",20,2.1],["co2","MP 2.5","µg/m³",30,2.1],["p10","MP 10","µg/m³",40,2.1]];
const HISTOGRAMA = [["h02","0.3 µm"],["h05","0.5 µm"],["h20","2.0 µm"],["h25","2.5 µm"],["h50","5.0 µm"],["h10","10 µm"]];
const normal = (media, desv) => +(media + desv * Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())).toFixed(2);
function generarLectura() {
  const datos = {};
  SENSORES.forEach(([k, , , m, d]) => (datos[k] = normal(m, d)));
  HISTOGRAMA.forEach(([k]) => (datos[k] = normal(1000, 10.1)));
  return { id_estacion: "S1", timestamp: Date.now(), sensores: datos };
}
