'use client'
import {useState,useRef,useEffect,type FormEvent} from 'react'
import {X} from 'lucide-react'
import type {Editor} from './Modules'
import {stages,profileText,type Data,type Listing} from '../../src/growth'

export function Edit({entry,data,jobs,busy,error,close,save}:{
  entry:Editor,data:Data,jobs:Listing[],busy:boolean,error:string,close:()=>void,
  save:(kind:Editor['kind'],values:Record<string,unknown>)=>void
}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [confirm,ask]=useState(false)
  const [message,write]=useState(entry.kind==='campaign'?entry.value?.message||'':'')
  const id=entry.value?.id
  const title=entry.kind==='profile'?'Company Profile':entry.kind==='project'&&entry.value?.range?'Sample project':(id?'Edit ':'New ')+entry.kind
  useEffect(()=>{const el=dialog.current!;el.showModal();return ()=>el.close()},[])
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    if(busy)return
    const form=new FormData(e.currentTarget)
    const values:Record<string,unknown>={...Object.fromEntries(form),id}
    if(entry.kind==='campaign'){
      const ids=form.getAll('recipients').map(String)
      values.recipients=ids
      values.reached=entry.value?.reached?.filter(s=>ids.includes(s))||[]
    }
    if(entry.kind==='project'){
      values.origin=entry.value?.origin
      if(typeof values.name==='string')values.name=values.name.trim()
    }
    save(entry.kind,values)
  }
  function field(label:string,key:string,required=false,type='text',placeholder='',maxLength=120){
    const raw=entry.value as Record<string,unknown>|undefined
    const value=String(raw?.[key]??(key==='name'&&entry.kind==='profile'&&!id?data.firms[0]?.name||'':''))
    const common={name:key,required,defaultValue:value,maxLength,placeholder}
    return <label>{label}{type==='textarea'?<textarea {...common} rows={4}/>:<input {...common} type={type}
      step={type==='number'?'0.01':undefined} min={type==='number'?0:undefined} max={type==='number'?999999999999:undefined}
      list={key==='vendor'?'companies':undefined}/>}</label>
  }
  function stage(options:string[]){
    const current=entry.kind!=='profile'?entry.value?.stage:undefined
    return <label>Status<select name="stage" defaultValue={current||options[0]}>{options.map(s=><option key={s}>{s}</option>)}</select></label>
  }
  const source=entry.kind==='project'&&jobs.find(j=>j.key===entry.value?.origin)
  return <dialog ref={dialog} aria-labelledby="edit-title" onCancel={e=>{e.preventDefault();if(!busy)close()}}>
    <div className="split"><h2 id="edit-title">{title}</h2><button aria-label="Close" type="button" disabled={busy} onClick={close}><X/></button></div>
    <form onSubmit={submit}>
      {entry.kind==='project'&&<>
        {entry.value?.range&&<p>Estimated scope · ${entry.value.range}</p>}
        {source&&<a href={source.href} target="_blank" rel="noreferrer">View original listing</a>}
        {field('Project name','name',true,'text','',500)}
        <div className="pair">{field('City','city',true,'text','',500)}{field('Trade','trade',true,'text','',500)}</div>
        <div className="pair">{field('Bid deadline','due',false,'date')}{field('Your bid ($)','amount',false,'number')}</div>
        <div className="pair">{field('Vendor or client','vendor')}{stage(stages)}</div>
        <datalist id="companies">{[...new Set(data.contacts.map(p=>p.company||p.name))].map(c=><option key={c} value={c}/>)}</datalist>
        {field('Scope and notes','notes',false,'textarea','',2999)}
        <small>Saving a project does not submit a bid.</small>
      </>}
      {entry.kind==='profile'&&<>
        <small>Separate trades, cities, and project types with commas. {data.opportunity?'BidMatch uses your separate opportunity profile.':'Leave cities blank to match work anywhere.'}</small>
        {field('Company name','name',true)}
        {field('Trades or keywords','trades',true,'text','Electrical, lighting, panel upgrades',500)}
        {field('Service cities','areas',false,'text','Pasadena, Glendale, Los Angeles',500)}
        {field('Preferred project types','projectTypes',false,'text','Office renovations, schools, retail',500)}
        {field('Crew capacity','capacity',false,'text','Two crews available for projects up to $500,000')}
        <div className="pair">{field('Business email','email',false,'email','',254)}{field('Phone','phone',false,'tel')}</div>
        {field('Capabilities','notes',false,'textarea','Describe your specialties and experience.',2500)}
      </>}
      {entry.kind==='contact'&&<>
        {field('Contact name','name',true)}{field('Company','company')}
        <div className="pair">{field('Email','email',false,'email','',254)}{field('Phone','phone',false,'tel')}</div>
        <div className="pair">{stage(['Lead','In conversation','Client','Partner','Inactive'])}{field('Follow-up date','due',false,'date')}</div>
        {field('Relationship notes','notes',false,'textarea','',2500)}
      </>}
      {entry.kind==='campaign'&&<>
        <div className="pair">{field('Campaign name','name',true)}{stage(['Draft','Active','Complete'])}</div>
        {field('Email subject','subject',true,'text','',160)}
        <label>Message<textarea name="message" required value={message} onChange={e=>write(e.target.value)} placeholder="Each draft starts with a personal greeting." maxLength={2500} rows={5}/></label>
        {data.profile&&<button type="button" className="text" onClick={()=>write([message,profileText(data.profile!)].filter(Boolean).join('\n\n').slice(0,2500))}>Insert company profile</button>}
        <fieldset><legend>CRM contacts</legend>
          {!data.contacts.length&&<small>Save your draft now. Add contacts in CRM to choose recipients later.</small>}
          {data.contacts.map(p=><label className="check" key={p.id}><input type="checkbox" name="recipients" value={p.id} defaultChecked={entry.value?.recipients?.includes(p.id)}/>{p.name}{p.company&&' · '+p.company}</label>)}
        </fieldset>
        <small>Save a campaign, then open each email draft to review and send.</small>
      </>}
      {error&&<p role="alert">{error}</p>}
      {confirm?<div className="notice"><strong>Delete this {entry.kind}?</strong>
        <div className="buttons"><button type="button" onClick={()=>ask(false)}>Cancel</button>
        <button type="button" disabled={busy} className="primary" onClick={()=>save(entry.kind,{id,remove:true})}>Confirm delete</button></div></div>
      :<div className="buttons"><button type="submit" className="primary" disabled={busy}>{busy?'Saving…':id?'Save changes':entry.kind==='project'?'Save to BidTracker':'Save '+entry.kind}</button>
        {id&&<button className="text" type="button" onClick={()=>ask(true)} disabled={busy}>Delete</button>}</div>}
    </form>
  </dialog>
}
