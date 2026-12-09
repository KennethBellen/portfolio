// skills
import { GrMysql } from 'react-icons/gr'
import { TbBrandCSharp } from 'react-icons/tb'
import {
  SiCplusplus,
  SiCss,
  SiExpo,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiPhp,
  SiReact,
  SiSqlite,
  SiSupabase,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

export const skillGroups = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'PHP', icon: SiPhp, color: '#8892BF' },
      { name: 'C++', icon: SiCplusplus, color: '#659AD2' },
      { name: 'C#', icon: TbBrandCSharp, color: '#9B4F96' },
      { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', icon: SiCss, color: '#2965F1' },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'React Native', icon: SiReact, color: '#61DAFB' },
      { name: 'Expo', icon: SiExpo, color: 'var(--text)' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
    ],
  },
  {
    title: 'Backend & data',
    skills: [
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'MySQL', icon: GrMysql, color: '#4479A1' },
      { name: 'SQLite', icon: SiSqlite, color: '#0F80CC' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: 'var(--text)' },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
    ],
  },
]

export const learning = [{ name: 'React for the web', icon: SiReact, color: '#61DAFB' }]

// all skills, for the logo strip
export const allSkills = skillGroups.flatMap((group) => group.skills)
