import type { SpriteName } from '@/ui/sprites';

/** Mini jefe del examen de cada módulo (M00 = 0) y lo que enseña. */
export const MINI_BOSSES: { sprite: SpriteName; name: string; meaning: string }[] = [
  { sprite: 'esfinge', name: 'Esfinge de la Tríada', meaning: 'Solo te deja pasar si sabes qué rompe cada ataque: el secreto, la integridad o la disponibilidad.' },
  { sprite: 'termita', name: 'Termita Binaria', meaning: 'Muerde los datos bit a bit. Todo en la computadora son unos y ceros, aunque lo veas como texto.' },
  { sprite: 'cardumen', name: 'Cardumen de Paquetes', meaning: 'Viajan en grupo por la red, cada uno con su dirección y su puerto. Si no sabes leer sus etiquetas, se te escapan.' },
  { sprite: 'piedra', name: 'Piedra Shell', meaning: 'Solo obedece comandos exactos. En la terminal no hay botones: o sabes el comando, o no pasas.' },
  { sprite: 'ermitano', name: 'Cangrejo de las Contraseñas', meaning: 'Cambia de concha cada vez que lo atrapas. Una contraseña larga y única es una concha que no se rompe.' },
  { sprite: 'uroboros', name: 'Uróboros del Alfabeto', meaning: 'Da vueltas al alfabeto como César: después de la Z vuelve la A.' },
  { sprite: 'burbuja', name: 'Pez Hash', meaning: 'Si cambias una sola letra del mensaje, su huella cambia por completo.' },
  { sprite: 'nubarron', name: 'Nubarrón del Phishing', meaning: 'Parece un correo de tu banco, pero el enlace lleva a otra parte. Lee el remitente antes de hacer clic.' },
  { sprite: 'muralla', name: 'Muralla Cortafuegos', meaning: 'Deja pasar solo lo que sus reglas permiten, en orden, y la primera regla que coincide manda.' },
  { sprite: 'libro', name: 'Libro de Registros', meaning: 'Anota todo lo que pasa. Quien sabe leerlo encuentra al atacante en sus líneas.' },
  { sprite: 'chispa', name: 'Chispa del Navegador', meaning: 'Viaja en cada petición HTTP con sus cookies. Si alguien la roba, se hace pasar por ti.' },
  { sprite: 'sierpe', name: 'Sierpe del SQL', meaning: 'Se cuela en las consultas armadas pegando texto. Las consultas con parámetros la dejan afuera.' },
  { sprite: 'cuervo', name: 'Cuervo del Script', meaning: 'Deja código en las páginas de otros. Si escapas el HTML, solo deja texto inofensivo.' },
  { sprite: 'golem', name: 'Gólem del Código Seguro', meaning: 'No confía en ninguna entrada. Valida todo lo que llega antes de usarlo.' },
  { sprite: 'pluma', name: 'Pluma de los Metadatos', meaning: 'Una foto cuenta más de lo que ves: cuándo, dónde y con qué se tomó.' },
  { sprite: 'mimico', name: 'Mímico del CTF', meaning: 'Esconde la bandera en un cofre que se abre con todo lo que aprendiste.' },
];
