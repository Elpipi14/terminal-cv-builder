import type { Language } from '../types/cv'

const es = {
  appName: 'Terminal CV Builder', privacy: 'Privado por diseño. Tus datos no salen de este navegador.',
  about: 'Sobre mí', experience: 'Experiencia', education: 'Educación', skills: 'Habilidades', projects: 'Proyectos', contact: 'Contacto', design: 'Diseño', cv: 'CV', help: 'Ayuda',
  uiLanguage: 'Interfaz', cvLanguage: 'Documento', spanish: 'ES', english: 'EN', status: 'ESTADO CV', preview: 'Vista previa', editor: 'Volver al editor', skipToEditor: 'Saltar al editor',
  commandLabel: 'Comando de navegacion', commandPlaceholder: 'Escribe /help o /cv', commandHint: 'Enter para navegar', unknownCommand: 'Comando desconocido. Usa /help.',
  firstName: 'Nombre', lastName: 'Apellido', professionalTitle: 'Título profesional', summary: 'Perfil profesional',
  designTitle: 'Diseña tu CV', templates: 'Plantillas', templateDescription: 'Elige una base visual. El contenido no cambia.', format: 'Formato', atsCompatibility: 'Compatibilidad ATS', atsHigh: 'Alta', atsMedium: 'Media',
  harvardDescription: 'Una columna, sobrio y optimizado para lectura y ATS.', minimalDescription: 'Una estructura moderna con acentos sutiles y alta legibilidad.', creativeDescription: 'Más visual, con foto opcional y mayor protagonismo de proyectos.', harvardNote: 'Diseño optimizado para lectura, impresión y ATS. No utiliza fotografía ni colores personalizados.', creativeAtsNote: 'Los diseños visuales pueden ser menos compatibles con algunos ATS.',
  accentColor: 'Color de acento', customAccent: 'Personalizado', header: 'Cabecera', headerCentered: 'Centrada', headerCompact: 'Compacta', headerSplit: 'Dividida', headerStacked: 'Apilada', density: 'Densidad', comfortable: 'Cómoda', compact: 'Compacta', separators: 'Separadores', quiet: 'Sutiles', line: 'Línea', accent: 'Acentuados', sectionOrder: 'Orden de secciones', moveUp: 'Subir', moveDown: 'Bajar',
  photo: 'Foto de perfil', profilePhoto: 'Foto de perfil', choosePhoto: 'Seleccionar foto', replacePhoto: 'Reemplazar foto', removePhoto: 'Quitar foto', photoHint: 'JPG, PNG o WebP. Máximo 3 MB. Solo permanece en esta pestaña.', photoErrorType: 'Selecciona una imagen JPG, PNG o WebP.', photoErrorSize: 'La imagen debe pesar como máximo 3 MB.', photoErrorInvalid: 'No se pudo leer la imagen. Prueba con otro archivo.', invalidAccent: 'El color no tiene suficiente contraste sobre el documento.',
  email: 'Email', phone: 'Teléfono', location: 'Ciudad o ubicación', linkedin: 'LinkedIn', github: 'GitHub', portfolio: 'Portfolio',
  company: 'Empresa', role: 'Cargo', startDate: 'Desde', endDate: 'Hasta', current: 'Actualidad', description: 'Descripción', achievements: 'Logros (uno por línea)',
  institution: 'Institución', degree: 'Carrera o título', details: 'Estado o información adicional',
  projectName: 'Nombre del proyecto', technologies: 'Tecnologías', link: 'Enlace', repository: 'Repositorio',
  addExperience: 'Agregar experiencia', addEducation: 'Agregar estudio', addProject: 'Agregar proyecto', addSkill: 'Agregar habilidad', skillPlaceholder: 'Ej. TypeScript', duplicateSkill: 'Esa habilidad ya fue agregada.', remove: 'Eliminar',
  emptyExperience: 'Todavía no agregaste experiencias.', emptyEducation: 'Todavía no agregaste estudios.', emptyProjects: 'Los proyectos son opcionales.', emptySkills: 'Agrega habilidades relevantes como texto.',
  downloadPdf: 'Descargar PDF', preparingPdf: 'Preparando PDF...', pdfError: 'No se pudo preparar el PDF.',
  helpTitle: 'Navega como prefieras', helpText: 'Usa los botones, la tecla Tab o escribe uno de estos comandos. Los comandos solo cambian la seccion activa.',
  professionalSummary: 'PERFIL PROFESIONAL', experienceHeading: 'EXPERIENCIA', educationHeading: 'EDUCACIÓN', skillsHeading: 'HABILIDADES', projectsHeading: 'PROYECTOS', present: 'Actualidad',
} as const

type TranslationKey = keyof typeof es

const en: Record<TranslationKey, string> = {
  appName: 'Terminal CV Builder', privacy: 'Private by design. Your data never leaves this browser.',
  about: 'About', experience: 'Experience', education: 'Education', skills: 'Skills', projects: 'Projects', contact: 'Contact', design: 'Design', cv: 'CV', help: 'Help',
  uiLanguage: 'Interface', cvLanguage: 'Document', spanish: 'ES', english: 'EN', status: 'CV STATUS', preview: 'Preview', editor: 'Back to editor', skipToEditor: 'Skip to editor',
  commandLabel: 'Navigation command', commandPlaceholder: 'Type /help or /cv', commandHint: 'Enter to navigate', unknownCommand: 'Unknown command. Use /help.',
  firstName: 'First name', lastName: 'Last name', professionalTitle: 'Professional title', summary: 'Professional summary',
  designTitle: 'Design your CV', templates: 'Templates', templateDescription: 'Choose a visual foundation. Your content stays unchanged.', format: 'Format', atsCompatibility: 'ATS compatibility', atsHigh: 'High', atsMedium: 'Medium',
  harvardDescription: 'Single-column, restrained and optimized for reading and ATS.', minimalDescription: 'A modern structure with subtle accents and high readability.', creativeDescription: 'More visual, with an optional photo and stronger project focus.', harvardNote: 'Optimized for reading, printing and ATS. No photography or custom colors.', creativeAtsNote: 'Visual designs may be less compatible with some ATS.',
  accentColor: 'Accent color', customAccent: 'Custom', header: 'Header', headerCentered: 'Centered', headerCompact: 'Compact', headerSplit: 'Split', headerStacked: 'Stacked', density: 'Density', comfortable: 'Comfortable', compact: 'Compact', separators: 'Separators', quiet: 'Quiet', line: 'Line', accent: 'Accent', sectionOrder: 'Section order', moveUp: 'Move up', moveDown: 'Move down',
  photo: 'Profile photo', profilePhoto: 'Profile photo', choosePhoto: 'Choose photo', replacePhoto: 'Replace photo', removePhoto: 'Remove photo', photoHint: 'JPG, PNG or WebP. Maximum 3 MB. It stays only in this tab.', photoErrorType: 'Choose a JPG, PNG or WebP image.', photoErrorSize: 'The image must be no larger than 3 MB.', photoErrorInvalid: 'The image could not be read. Try another file.', invalidAccent: 'This color does not have enough contrast on the document.',
  email: 'Email', phone: 'Phone', location: 'City or location', linkedin: 'LinkedIn', github: 'GitHub', portfolio: 'Portfolio',
  company: 'Company', role: 'Role', startDate: 'From', endDate: 'To', current: 'Present', description: 'Description', achievements: 'Achievements (one per line)',
  institution: 'Institution', degree: 'Degree', details: 'Status or additional information',
  projectName: 'Project name', technologies: 'Technologies', link: 'Link', repository: 'Repository',
  addExperience: 'Add experience', addEducation: 'Add education', addProject: 'Add project', addSkill: 'Add skill', skillPlaceholder: 'E.g. TypeScript', duplicateSkill: 'That skill has already been added.', remove: 'Remove',
  emptyExperience: 'No experience entries yet.', emptyEducation: 'No education entries yet.', emptyProjects: 'Projects are optional.', emptySkills: 'Add relevant skills as text.',
  downloadPdf: 'Download PDF', preparingPdf: 'Preparing PDF...', pdfError: 'The PDF could not be prepared.',
  helpTitle: 'Navigate your way', helpText: 'Use the buttons, the Tab key, or type one of these commands. Commands only change the active section.',
  professionalSummary: 'PROFESSIONAL SUMMARY', experienceHeading: 'EXPERIENCE', educationHeading: 'EDUCATION', skillsHeading: 'SKILLS', projectsHeading: 'PROJECTS', present: 'Present',
}

export const translations: Record<Language, Record<TranslationKey, string>> = { es, en }
export type { TranslationKey }
