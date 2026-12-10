// =====================================================================
//  PREGUNTAS DEL JUEGO
//  Edita este archivo para cambiar preguntas, respuestas o puntos.
//  Cada respuesta es: ["Texto", puntos]
//  (Si cambias el número de rondas o de preguntas, el juego guardado
//   se reinicia automáticamente al abrirlo.)
// =====================================================================

const CONFIG = {
  // Logo de la portada: [número, nombre, subtítulo]
  logo: ["100", "Colimenses", "Dijeron"],
  equipos: ["Equipo 1", "Equipo 2"],
  jugadores: ["Jugador 1", "Jugador 2"],
  segundosPunosRapidos: 40,
  metaPunosRapidos: 200, // puntos que necesita CADA jugador
};

// 1RA PARTE: rondas de puntos normales, dobles y triples
const RONDAS = [
  {
    pregunta: "Menciona una de las civilizaciones más antiguas",
    multiplicador: 1,
    respuestas: [["Egipcia", 30], ["Romana", 25], ["Griega", 20], ["Maya", 15], ["Azteca", 10]],
  },
  {
    pregunta: "Menciona un país famoso por su gastronomía",
    multiplicador: 1,
    respuestas: [["México", 30], ["Italia", 25], ["Japón", 20], ["Francia", 15], ["China", 10]],
  },
  {
    pregunta: "Menciona un órgano vital del cuerpo",
    multiplicador: 1,
    respuestas: [["Corazón", 30], ["Cerebro", 25], ["Pulmones", 20], ["Hígado", 15], ["Riñones", 10]],
  },
  {
    pregunta: "Menciona un deporte famoso",
    multiplicador: 1,
    respuestas: [["Fútbol", 30], ["Básquetbol", 25], ["Tenis", 20], ["Béisbol", 15], ["F1", 10]],
  },
  {
    pregunta: "Menciona un superhéroe famoso",
    multiplicador: 1,
    respuestas: [["Spider-Man", 30], ["Batman", 25], ["Superman", 20], ["Iron Man", 15], ["Hulk", 10]],
  },
  {
    pregunta: "Menciona un científico relacionado con un descubrimiento famoso",
    multiplicador: 1,
    respuestas: [["Albert Einstein", 30], ["Isaac Newton", 25], ["Charles Darwin", 20], ["Marie Curie", 15], ["Galileo Galilei", 10]],
  },
  {
    pregunta: "Menciona una obra literaria clásica",
    multiplicador: 1,
    respuestas: [["Don Quijote de la Mancha", 30], ["Romeo y Julieta", 25], ["La Odisea", 20], ["La Divina Comedia", 15], ["El Principito", 10]],
  },
  {
    pregunta: "Menciona un elemento químico de la tabla periódica",
    multiplicador: 2, // PUNTOS DOBLES
    respuestas: [["Oxígeno", 30], ["Hidrógeno", 25], ["Oro", 20], ["Hierro", 15], ["Carbono", 10]],
  },
  {
    pregunta: "Menciona una de las películas más taquilleras de la historia",
    multiplicador: 3, // PUNTOS TRIPLES
    respuestas: [["Avengers: Endgame", 30], ["Avatar", 25], ["Spider-Man: Brand New Day", 20], ["Avatar: El camino del agua", 15], ["Titanic", 10]],
  },
];

// RONDA DE PUÑOS RÁPIDOS: pasa un jugador por equipo; cada uno necesita 200 puntos
// (máximo 300 por jugador). Si los dos llegan, gana el que tenga más.
const PUNOS_RAPIDOS = [
  {
    pregunta: "Menciona un país al que la gente sueña con viajar",
    respuestas: [["Francia", 50], ["Japón", 40], ["Italia", 30], ["Estados Unidos", 20], ["España", 10]],
  },
  {
    pregunta: "Menciona algo que haces al despertar",
    respuestas: [["Apagar la alarma", 50], ["Revisar el celular", 40], ["Ir al baño", 30], ["Bañarse", 20], ["Desayunar", 10]],
  },
  {
    pregunta: "Menciona un alimento que no puede faltar en una fiesta",
    respuestas: [["Pastel", 50], ["Pizza", 40], ["Tacos", 30], ["Botanas", 20], ["Refresco", 10]],
  },
  {
    pregunta: "Menciona un animal que produzca miedo",
    respuestas: [["Serpiente", 50], ["Tiburón", 40], ["Araña", 30], ["León", 20], ["Cocodrilo", 10]],
  },
  {
    pregunta: "Menciona algo que llevarías a una isla desierta",
    respuestas: [["Agua", 50], ["Comida", 40], ["Cuchillo", 30], ["Celular", 20], ["Encendedor", 10]],
  },
  {
    pregunta: "Menciona una profesión famosa",
    respuestas: [["Médico", 50], ["Abogado", 40], ["Empresario", 30], ["Futbolista", 20], ["Ingeniero", 10]],
  },
];
