import type { Language } from '../types/cv'

const es = {
  appName: 'Terminal CV Builder', privacy: 'Privado por diseño. Tus datos no salen de este navegador.',
  about: 'Sobre mí', experience: 'Experiencia', education: 'Educación', skills: 'Habilidades', projects: 'Proyectos', contact: 'Contacto', cv: 'CV', help: 'Ayuda',
  uiLanguage: 'Interfaz', cvLanguage: 'Documento', spanish: 'ES', english: 'EN', status: 'ESTADO CV', preview: 'Vista previa', editor: 'Volver al editor', skipToEditor: 'Saltar al editor',
  commandLabel: 'Comando de navegacion', commandPlaceholder: 'Escribe /help o /cv', commandHint: 'Enter para navegar', unknownCommand: 'Comando desconocido. Usa /help.',
  firstName: 'Nombre', lastName: 'Apellido', professionalTitle: 'Título profesional', summary: 'Perfil profesional',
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
  about: 'About', experience: 'Experience', education: 'Education', skills: 'Skills', projects: 'Projects', contact: 'Contact', cv: 'CV', help: 'Help',
  uiLanguage: 'Interface', cvLanguage: 'Document', spanish: 'ES', english: 'EN', status: 'CV STATUS', preview: 'Preview', editor: 'Back to editor', skipToEditor: 'Skip to editor',
  commandLabel: 'Navigation command', commandPlaceholder: 'Type /help or /cv', commandHint: 'Enter to navigate', unknownCommand: 'Unknown command. Use /help.',
  firstName: 'First name', lastName: 'Last name', professionalTitle: 'Professional title', summary: 'Professional summary',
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
