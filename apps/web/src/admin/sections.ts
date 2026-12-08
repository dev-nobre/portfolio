import { FileText, FolderGit2, NotebookPen, UserRound, type LucideIcon } from 'lucide-react'

export type AdminSection = {
  path: string
  label: string
  description: string
  Icon: LucideIcon
  iconClassName: string
}

export const adminSections: AdminSection[] = [
  {
    path: 'projetos',
    label: 'Projetos',
    description: 'Repositórios do GitHub: publicar, despublicar e escolher a categoria.',
    Icon: FolderGit2,
    iconClassName: 'text-violet',
  },
  {
    path: 'conhecimento',
    label: 'Conhecimento',
    description: 'Anotações em Markdown com prévia, publicadas na base de conhecimento.',
    Icon: NotebookPen,
    iconClassName: 'text-secondary',
  },
  {
    path: 'curriculos',
    label: 'Currículos',
    description: 'Currículo público em PDF e gerador de currículos personalizados.',
    Icon: FileText,
    iconClassName: 'text-accent',
  },
  {
    path: 'perfil',
    label: 'Perfil',
    description: 'Dados pessoais, formação, cursos e habilidades usados nos currículos.',
    Icon: UserRound,
    iconClassName: 'text-secondary',
  },
]
