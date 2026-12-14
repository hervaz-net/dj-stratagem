import type {opportunitySchema} from './opportunity.mjs'
export type Opportunity=ReturnType<typeof opportunitySchema.parse>
export type Profile={kind:'profile',id:string,name:string,phone:string,email:string,notes:string,trades:string,areas:string,projectTypes?:string,capacity?:string}
export type Contact={kind:'contact',id:string,name:string,phone:string,email:string,notes:string,company:string,stage:string,due:string}
export type Campaign={kind:'campaign',id:string,name:string,subject:string,message:string,stage:string,recipients:string[],reached:string[]}
export type Prospect={id:string,title:string,trade:string,city:string,company:string,scope:string,due:string,firm:string,private:number}
export type Data={opportunity?:Opportunity,profile:Profile|null,contacts:Contact[],campaigns:Campaign[],firms:{id:string,name:string,role:string}[],jobs:Prospect[]}
export type Project={id?:string,name:string,trade:string,city:string,amount:string,stage:string,vendor:string,due:string,notes:string,origin?:string,range?:string}
export type Listing={key:string,name:string,city:string,trade:string,due:string,deadline:string,notes:string,company:string,href:string,source:string}
export type ListingFeed={available:boolean,jobs:{title:string,url:string,due:string,when:string}[]}
export const stages=['Saved','Estimating','Submitted','Won','Lost']
export const cash=(n:number)=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2})
export const date=(s:string)=>s?new Date(s+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'Unscheduled'
export function localDay(d=new Date()){
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
export function listings(jobs:Prospect[],feed:ListingFeed|null):Listing[]{
  const network=jobs.map(j=>({
    name:j.title,trade:j.trade,city:j.city,company:j.company,notes:j.scope,deadline:j.due,
    key:'network-'+j.id,due:localDay(new Date(j.due)),source:j.private?'Invitation':'Trade network',
    href:'/network?'+new URLSearchParams({tab:j.private?'Invitations':'Opportunities',firm:j.firm,job:j.id})
  }))
  const city=(feed?.jobs||[]).map(j=>({
    name:j.title,trade:'',city:'Laguna Niguel',company:'City of Laguna Niguel',notes:'Check the city notice for the full scope and submission instructions.',
    deadline:j.due,key:j.url,due:localDay(new Date(j.due)),source:'Public works',href:j.url
  }))
  return [...network,...city].filter(j=>Date.parse(j.deadline)>Date.now()).sort((a,b)=>a.deadline.localeCompare(b.deadline))
}
const normalize=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const tokens=(s:string)=>s.split(/[,;\n]/).map(normalize).filter(Boolean)
const includes=(s:string,q:string)=>(' '+normalize(s)+' ').includes(' '+q+' ')
export function matchReasons(job:Listing,profile:Profile|Opportunity|null){
  if(!profile)return []
  // An invitation describes access, not whether the project is public or private.
  if(profile.kind==='opportunity'&&profile.sector==='Private'&&job.source==='Public works')return []
  const fields=[job.trade,job.name,job.notes].join(' ')
  const trade=tokens(profile.trades).find(t=>includes(fields,t))
  const areas=tokens(profile.areas)
  const near=areas.some(a=>includes(job.city,a))
  if(!trade||(areas.length&&!near))return []
  // Most sources have no structured project type. Highlight explicit matches
  // without filtering out relevant jobs that lack this detail.
  const type=tokens(profile.kind==='profile'?profile.projectTypes||'':'').find(t=>includes(job.name+' '+job.notes,t))
  return ['Trade · '+trade,...(near?['Service area · '+job.city]:[]),...(type?['Project type · '+type]:[])]
}
export function summary(rows:Project[]){
  const groups=stages.map(stage=>{
    const match=rows.filter(r=>r.stage===stage)
    return {stage,count:match.length,total:match.reduce((s,r)=>s+Number(r.amount||0),0)}
  })
  const [,estimated,submitted,won,lost]=groups
  const decided=won.count+lost.count
  return {groups,decided,open:estimated.total+submitted.total,won:won.total,rate:decided?Math.round(100*won.count/decided)+'%':'—'}
}
export function profileText(p:Profile){
  return [p.name,p.trades,p.areas&&'Serving '+p.areas,p.projectTypes&&'Project types · '+p.projectTypes,p.capacity&&'Capacity · '+p.capacity,p.notes,p.phone,p.email].filter(Boolean).join('\n')
}
