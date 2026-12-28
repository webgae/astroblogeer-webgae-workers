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
export function cleanBlogContent(content: string) {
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

  // Limpiamos residuos de espacios dobles que puedan haber quedado
  cleanedContent = cleanedContent.replace(/\s{2,}/g, ' ');

  return cleanedContent;
}