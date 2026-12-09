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
  metaPunosRapidos: 200,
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

// RONDA DE PUÑOS RÁPIDOS (2 concursantes, meta 200, máximo 360)
const PUNOS_RAPIDOS = [
  {
    pregunta: "Menciona un país al que la gente sueña con viajar",
    respuestas: [["Francia", 30], ["Japón", 25], ["Italia", 20], ["Estados Unidos", 15], ["España", 10]],
  },
  {
    pregunta: "Menciona algo que haces al despertar",
    respuestas: [["Apagar la alarma", 30], ["Revisar el celular", 25], ["Ir al baño", 20], ["Bañarse", 15], ["Desayunar", 10]],
  },
  {
    pregunta: "Menciona un alimento que no puede faltar en una fiesta",
    respuestas: [["Pastel", 30], ["Pizza", 25], ["Tacos", 20], ["Botanas", 15], ["Refresco", 10]],
  },
  {
    pregunta: "Menciona un animal que produzca miedo",
    respuestas: [["Serpiente", 30], ["Tiburón", 25], ["Araña", 20], ["León", 15], ["Cocodrilo", 10]],
  },
  {
    pregunta: "Menciona algo que llevarías a una isla desierta",
    respuestas: [["Agua", 30], ["Comida", 25], ["Cuchillo", 20], ["Celular", 15], ["Encendedor", 10]],
  },
  {
    pregunta: "Menciona una profesión famosa",
    respuestas: [["Médico", 30], ["Abogado", 25], ["Empresario", 20], ["Futbolista", 15], ["Ingeniero", 10]],
  },
];
