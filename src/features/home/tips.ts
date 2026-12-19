// Consejos generales; la portada muestra tres distintos cada día.
export const TIPS = [
  'Practica ataques solo en sistemas tuyos o hechos para eso (como este curso o los CTF). En sistemas ajenos es delito.',
  'Predice antes de correr: si tu predicción falla, ahí está lo que todavía no entiendes.',
  'Ante cada sistema pregúntate qué quieres proteger: el secreto, la integridad o la disponibilidad.',
  'Una contraseña larga y única por sitio vale más que una corta llena de símbolos.',
  'Lee el error de abajo hacia arriba: la última línea dice qué pasó y la de arriba, en qué línea.',
  'Nunca confíes en una entrada: todo lo que llega de afuera puede estar armado para romperte.',
  'Si te atoras más de 15 minutos, pide una pista. En práctica no es trampa; en el examen no habrá.',
  'Repasa un poco cada día: 20 minutos diarios rinden más que 3 horas un domingo.',
  'Cuando algo funcione, explícatelo en voz alta. Si no puedes explicarlo, todavía no lo dominas.',
  'Descarga tu respaldo cada semana: tu avance vive solo en este navegador.',
];

export function tipsOfTheDay(date: Date, count = 3): string[] {
  const day = Math.floor(date.getTime() / 86_400_000);
  return Array.from({ length: count }, (_, i) => TIPS[(day * count + i) % TIPS.length]);
}
