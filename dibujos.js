// Marco para todos los dibujos (PNG cuadrado con el centro transparente).
// Ejemplo: 'img/marcos/marco1.png'. Vacío = sin marco.
const MARCO_GENERAL = '';

// PARA AÑADIR UN DIBUJO: copia un bloque { ... }, pégalo AL FINAL de la lista
// (antes del "];") y cambia los datos. El último aparece primero en la página.
// Si un dibujo lleva un marco distinto, agrégale:  marco: 'img/marcos/otro.png',
const DIBUJOS = [
  {
    imagen: 'img/dibujos/dibujo3.png',   
    titulo: 'Vuelta al ruedo',
    descripcion: 'Una obra histórica digna de ser guardada en el tiempo. Era mi primera vez usando un programa que no fuera paint para hacer un recolor. Descansen en paz Millie y Mill',
    fecha: '2019.--.-- (fecha pendiente)',
  },
  {
    imagen: 'img/dibujos/dibujo2.png',
    titulo: 'Xylo',
    descripcion: 'Mi oc de deltarune Xylophone. Mi hijx de diseño mas creativo, que pena que no lo dibujo nunca.',
    fecha: '2025.06.15',
  },
  {
    imagen: 'img/dibujos/dibujo1.png',   // ejemplo usando un gif de tu página
    titulo: 'Mori',
    descripcion: 'Uno de los primeros dibujos que hice de Mori, aunque ya no me gusta tanto creo que el sombreado sigue siendo interesante.',
    fecha: '2023.06.09',
  },
];