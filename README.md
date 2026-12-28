# Interfaz de Eventos

Tablero web de una estación de sensores, basado en un proyecto académico de comunicación con MQTT.
Muestra el recorrido publicador → Mosquitto → Node-RED → tablero, lecturas, gráfico, histograma y mensajes.

La versión original usa Python, Mosquitto y Node-RED. Esta versión genera las lecturas en el navegador:
no se conecta a sensores ni a un broker.

## Uso
Abrir `index.html`.

## Estructura
    index.html       Interfaz
    css/estilo.css   Estilos y animaciones
    js/sensores.js   Sensores y generación de lecturas
    js/app.js        Publicación, tarjetas y gráficos

## Publicar en Vercel
Subir a GitHub e importar con el preset "Other", sin comandos.
