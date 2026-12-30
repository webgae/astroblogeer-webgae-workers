// Función para crear un "slug" amigable para la URL a partir de un texto
export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Reemplaza espacios con -
    .replace(/[^\w-]+/g, '') // Elimina caracteres no válidos
    .replace(/--+/g, '-') // Reemplaza múltiples - con uno solo
    .replace(/^-+/, '') // Elimina - del inicio
    .replace(/-+$/, ''); // Elimina - del final
}

// Función para extraer la primera imagen del contenido HTML
export function getFirstImage(htmlContent: string) {
  if (!htmlContent) return null;
  const match = htmlContent.match(/<img[^>]+src="([^">]+)"/);
  if (match) {
    let src = match[1];
    // Mejorar calidad de la imagen si es de Blogger
    // Reemplazar /sXXX/ o /wXXX-hXXX/ por /s16000/
    src = src.replace(/\/s\d+(\-c)?\//g, '/s16000/');
    src = src.replace(/\/w\d+-h\d+(\-c)?\//g, '/s16000/');
    // Reemplazar =sXXX o =wXXX-hXXX por =s16000
    src = src.replace(/=s\d+(\-c)?/g, '=s16000');
    src = src.replace(/=w\d+-h\d+(\-c)?/g, '=s16000');
    return src;
  }
  return null;
}

// Función para limpiar el contenido HTML de Blogger
export function cleanBlogContent(content: string): string {
  if (!content) return "";

  let cleanedContent = content;

  // 1. Mejorar calidad de imágenes (Reemplazar sXXX, wXXX-hXXX por s16000)
  // Soporta URLs de blogger.googleusercontent.com y bp.blogspot.com

  // Caso 1: Parámetros con slashes (/s320/ o /w320-h200/)
  cleanedContent = cleanedContent.replace(
    /(src="https:\/\/[^"]+)(\/s\d+|\/w\d+-h\d+)(\/[^"]+")/g,
    '$1/s16000$3'
  );

  // Caso 2: Parámetros con igual (=s320 o =w320-h200)
  cleanedContent = cleanedContent.replace(
    /(src="https:\/\/[^"]+)(=s\d+|=w\d+-h\d+)([^"]*")/g,
    '$1=s16000$3'
  );

  // 2. Eliminar atributos width, height y style de las etiquetas img
  // Eliminamos width="..."
  cleanedContent = cleanedContent.replace(
    /(<img[^>]*?)\s+width="[^"]*"([^>]*?>)/gi,
    '$1$2'
  );
  // Eliminamos height="..."
  cleanedContent = cleanedContent.replace(
    /(<img[^>]*?)\s+height="[^"]*"([^>]*?>)/gi,
    '$1$2'
  );
  // Eliminamos style="..."
  cleanedContent = cleanedContent.replace(
    /(<img[^>]*?)\s+style="[^"]*"([^>]*?>)/gi,
    '$1$2'
  );

  // 3. Eliminar espaciadores vacíos generados por el editor de Blogger
  // (párrafos/div con solo &nbsp; o <br>, rachas de <br> y <hr> duplicados
  // justo antes de un encabezado, que ya lleva su propio borde superior).
  for (let pass = 0; pass < 3; pass++) {
    cleanedContent = cleanedContent
      .replace(/<p(?:\s[^>]*)?>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "")
      .replace(/<div(?:\s[^>]*)?>(?:\s|&nbsp;|<br\s*\/?>)*<\/div>/gi, "")
      .replace(/(?:<br\s*\/?>\s*){2,}/gi, "<br />");
  }
  cleanedContent = cleanedContent
    .replace(/(?:<br\s*\/?>\s*)+(?=<(?:p|div|h[1-6]|hr|ul|ol|table|blockquote|figure|pre)\b)/gi, "")
    .replace(/<\/p>\s*(?:<br\s*\/?>\s*)+/gi, "</p>")
    .replace(/<hr\s*\/?>\s*(?=<h[1-6]\b)/gi, "");

  // Limpiamos residuos de espacios dobles que puedan haber quedado
  cleanedContent = cleanedContent.replace(/\s{2,}/g, ' ');

  return cleanedContent;
}