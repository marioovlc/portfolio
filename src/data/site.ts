export const site = {
  name: 'Mario Fernández',
  email: 'mariotorrent2005@gmail.com',
  github: 'https://github.com/marioovlc',
  linkedin: 'https://linkedin.com/in/mariofernandez-dev',
  // Pon el PDF en public/assets/ con este nombre: así no cambia la URL que ya has enviado.
  cv: 'assets/CV_Mario_Fernandez.pdf',
  revision: '11/2026',
  version: 'v2.0',
};

/** Une la ruta base del sitio (/portfolio) con una ruta interna. */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}
