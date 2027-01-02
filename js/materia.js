// materia.js — lo que distingue a esta plataforma de las demás del Aula Virtual.
// Fechas del calendario oficial ITES 27-2 (ejecutivo). Si la coordinación mueve un examen,
// basta con cambiar «cortes» (y la fecha del evento en data/curso.json).
export const MATERIA = {
  id: 'metodologia-programacion',
  nombre: 'Metodología de la Investigación',
  grupo: '8.º cuatrimestre · Programación · turno ejecutivo',
  area: 'programacion',
  prefijo: 'mp',
  carrera: 'Programación',
  // Constructor del protocolo: true = ruta completa (con aplicación, análisis y reporte);
  // false = hasta el diseño del instrumento, sin aplicarlo.
  protocoloCompleto: false,
  turno: 'ejecutivo',
  parciales: ["p1", "final"],
  // Clases hasta esta fecha (inclusive) cuentan para ese parcial; después, para el Examen Final.
  cortes: [["2027-01-20", "p1"]],
  inicio: '2027-01-06',
  fin: '2027-02-17',
  // Meta de participaciones en clase para los 10 puntos de cada parcial.
  metaParticipacion: {"p1": 4, "final": 4},
  // Temas cuyas actividades de aprendizaje cuentan (15 pts) en cada parcial. Vacío = aún sin asignar.
  actividadesParcial: { p1: [1, 2, 3, 4, 5, 6, 7, 8], final: [9, 10, 11, 12, 13, 14, 15, 16] },
  // Lo terminado después de esta fecha ya no suma a la participación de ese parcial.
  cierreActividades: { p1: '2027-01-19T23:59', final: '2027-02-16T23:59' },
  // Examen Final (ejecutivo): el 40 % de «examen o proyecto» se reparte en examen 20 y protocolo 20.
  finalEjecutivo: { examen: 20, proyecto: 20, entregas: { entregaFinal: 20 } },
};
export const PARCIALES_M = MATERIA.parciales;
export const NOMBRE_P = { p1: 'Parcial 1', p2: 'Parcial 2', final: 'Examen Final' };
export const parcialDeFecha = f => {
  if (!f) return PARCIALES_M[0];
  const c = MATERIA.cortes.find(([hasta]) => f <= hasta);
  return c ? c[1] : 'final';
};
// El Examen Final con estructura propia (80/15/5) solo existe en el turno escolarizado.
export const finalEspecial = p => p === 'final' && MATERIA.turno !== 'ejecutivo';
