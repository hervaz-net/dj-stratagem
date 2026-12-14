import {Search} from 'lucide-react'
import {profileBuilderUrl, finderLabel} from './modules'

export const howLink = {label:'See How It Works', href:'#how-it-works'}

export function FindProjects({compact=false}){
  return <a className={compact?'find-projects compact':'find-projects'} href={profileBuilderUrl}>
    {!compact&&<Search aria-hidden="true" size={17}/>}{finderLabel}
  </a>
}

export default function ProjectActions(){
  return <div className="project-actions">
    <FindProjects/>
    <a className="how-link" href={howLink.href}>{howLink.label}</a>
  </div>
}
