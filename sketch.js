let cols, rows;
// Aumentamos la escala para que haya más "aire" entre los símbolos
let scl = 22; 
let spacing = 1.3; // Espaciado horizontal extra
let xoff = 0; // Desplazamiento horizontal para el viento
let zoff = 0; // Tercera dimensión para la "evolución" de la nube
// Caracteres: solo símbolos, empezando por mucho espacio vacío
// Agregamos espacios al principio para "vaciar" el cielo
let characters = "      ....-:///+++"; 

function setup() {
  // Usamos P2D para un renderizado más rápido
  createCanvas(windowWidth, windowHeight, P2D); 
  
  cols = floor(width / (scl * spacing));
  rows = floor(height / scl);
  
  textFont('monospace'); // Fuente monoespaciada para alineación perfecta
  textSize(scl * 0.9);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(0); // Fondo negro
  fill(255); // Símbolos blancos
  
  let windX = xoff; 
  
  for (let x = 0; x < cols; x++) {
    // La variable yoff controla la textura vertical. 
    // Un incremento pequeño hace nubes más "estiradas".
    let yoff = 0; 
    for (let y = 0; y < rows; y++) {
      
      // Obtenemos el valor de ruido de Perlin
      let r = noise(windX, yoff, zoff);
      
      // --- CLAVE PARA ESPACIOS VACÍOS ---
      // Mapeamos el ruido a un rango más amplio que el índice del string.
      // Usamos un valor de entrada 'cut-off' alto (0.4) para el mapeo.
      // Esto significa que cualquier valor de ruido por debajo de 0.4
      // resultará en un índice negativo o 0, pintando un espacio vacío.
      
      let charIndex = floor(map(r, 0.4, 0.9, 0, characters.length));
      
      // Aseguramos que el índice esté dentro del rango del string
      charIndex = constrain(charIndex, 0, characters.length - 1);
      
      // Obtenemos el carácter (muchos serán espacios en blanco)
      let c = characters.charAt(charIndex);
      
      // Calculamos la posición con el espaciado
      let posX = x * scl * spacing + (scl * spacing) / 2;
      let posY = y * scl + scl / 2;
      
      // Solo dibujamos si no es un espacio vacío para ahorrar recursos
      if (c !== ' ') {
          text(c, posX, posY);
      }
      
      yoff += 0.09; // Suavidad vertical de la nube
    }
    windX += 0.09; // Suavidad horizontal de la nube
  }
  
  // --- Controles de animación (Viento y Evolución) ---
  
  // Velocidad del desplazamiento horizontal (viento)
  xoff += 0.006; 

  // Velocidad a la que cambian de forma las nubes
  zoff += 0.003; 
}

// Ajustar el lienzo si se cambia el tamaño de la ventana
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  cols = floor(width / (scl * spacing));
  rows = floor(height / scl);
}