'use client'
import {useEffect,useState} from 'react'
import {Plus,Network,ClipboardList,Truck,WalletCards,Home,ChevronDown} from 'lucide-react'
import {Wordmark} from '../../src/Brand'
import {products,productUrl,type ProductId} from '../../src/modules'
import {examples} from '../../src/projects'
import {listings,type Data,type ListingFeed,type Project} from '../../src/growth'
import {Finder,Tracker,Analytics,Company,Reach,Contacts,type Editor,type Context} from '../workspace/Modules'
import {Edit} from '../workspace/Edit'
import '../workspace/workspace.css'

const initialData:Data={jobs:[],contacts:[],profile:null,campaigns:[],firms:[]}
const pages={bidtracker:Tracker,analytics:Analytics,crm:Contacts,profile:Company,marketreach:Reach}
const links=[
  {label:'Trade network',compact:'Network',url:'/network',icon:Network},
  {label:'GC projects',compact:'GC projects',url:'/network?tab=Projects',icon:ClipboardList},
  {label:'Purchase orders',compact:'Orders',url:'/network?tab=Orders',icon:Truck},
  {label:'Billing',compact:'Billing',url:'/network?tab=Billing',icon:WalletCards}
]
function current(){
  const params=new URLSearchParams(location.search)
  return products.find(p=>p.id===params.get('module'))?.id||'bidtracker'
}
async function read<T>(path:string):Promise<T>{
  const res=await fetch(path,{cache:'no-store'})
  if(!res.ok)throw Error(res.status===401?'Sign in to access your private workspace.':'We couldn’t load your workspace. Please retry.')
  return res.json() as Promise<T>
}
export default function Workspace(){
  const [active,setActive]=useState<ProductId>('bidtracker')
  const [rows,setRows]=useState<Project[]>([]),[data,setData]=useState<Data>(initialData)
  const [feed,setFeed]=useState<ListingFeed|null>(null),[dialog,setDialog]=useState<Editor|null>(null)
  const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false)
  const [issue,setIssue]=useState(''),[error,setError]=useState(''),[notice,notify]=useState('')
  const selected=products.find(p=>p.id===active)!
  const jobs=listings(data.jobs,feed)
  function edit(item:Editor){setError('');notify('');setDialog(item)}
  function switchTo(id:ProductId){
    notify('');setActive(id);setDialog(null)
    window.scrollTo({top:0})
  }
  function visit(id:ProductId){
    if(active!==id)history.pushState(history.state,'',productUrl(id))
    switchTo(id)
  }
  useEffect(()=>{
    let mounted=true
    const back=()=>switchTo(current())
    window.addEventListener('popstate',back)
    setActive(current())
    const key=new URLSearchParams(location.search).get('project')
    Promise.all([read<Project[]>('/api/desk'),read<Data>('/api/growth')]).then(([projects,details])=>{
      if(!mounted)return
      setRows(projects);setData(details)
      const sample=examples[Number(key)-1]
      if(key==='new'||sample){
        edit({kind:'project',value:sample?(projects.find((r:Project)=>r.name===sample.name)||sample):undefined})
        history.replaceState(history.state,'','/workspace')
      }
    }).catch(e=>{if(mounted)setIssue(e.message)}).finally(()=>{if(mounted)setLoading(false)})
    return ()=>{mounted=false;window.removeEventListener('popstate',back)}
  },[])
  useEffect(()=>{
    document.title=selected.name+' | D&J Stratagem'
    if(active!=='bidfinder'&&active!=='bidmatch')return
    let mounted=true
    read<ListingFeed>('/api/feed').then(f=>{if(mounted)setFeed(f)}).catch(()=>{if(mounted)setFeed({available:false,jobs:[]})})
    return ()=>{mounted=false}
  },[active,selected])
  useEffect(()=>{
    if(!notice)return
    const t=setTimeout(()=>notify(''),4500)
    return ()=>clearTimeout(t)
  },[notice])
  async function save(kind:Editor['kind'],values:Record<string,unknown>){
    if(busy)return
    const project=kind==='project'
    setBusy(true);setError('');notify('')
    try{
      const res=await fetch(project?'/api/desk':'/api/growth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(project?values:{...values,kind})})
      if(!res.ok)throw Error(((await res.json().catch(()=>null)) as {message?:string}|null)?.message||'Check your entries and try again.')
      const saved:any=await res.json()
      if(project){
        const next=rows.filter(p=>p.id!==values.id)
        setRows(values.remove?next:[{...values,id:saved.id} as Project,...next])
      }else if(kind==='profile')setData(d=>({...d,profile:values.remove?null:saved}))
      else{
        const key=kind==='contact'?'contacts':'campaigns'
        const remaining=data[key].filter(p=>p.id!==values.id)
        setData({...data,[key]:values.remove?remaining:[saved,...remaining]})
      }
      setDialog(null)
      if(project)visit('bidtracker')
      if(kind==='campaign'&&active!=='marketreach')visit('marketreach')
      notify(values.remove?'Deleted.':project?'Saved to BidTracker.':kind==='profile'?'Company profile saved.':kind==='campaign'?'Campaign saved.':'Contact saved.')
    }catch(e){const msg=e instanceof Error?e.message:'Unable to save.';if(dialog)setError(msg);else notify(msg)}
    finally{setBusy(false)}
  }
  const ctx:Context={rows,data,feed,jobs,edit,visit,busy,notify,log:c=>save('campaign',{...c})}
  const Panel=active==='bidfinder'||active==='bidmatch'?null:pages[active]
  const action=active==='crm'?{label:'Add contact',open:()=>edit({kind:'contact'})}:
    active==='marketreach'?{label:'New campaign',open:()=>edit({kind:'campaign'})}:
    active==='profile'?{label:data.profile?'Edit profile':'Create profile',open:()=>edit({kind:'profile',value:data.profile||undefined})}:
    active==='analytics'?{label:'Open BidTracker',open:()=>visit('bidtracker')}:
    active==='bidmatch'?{label:'Company Profile',open:()=>visit('profile')}:
    {label:'New project',open:()=>edit({kind:'project'})}
  return <div className="dj-desk">
    <aside>
      <a className="brand" href="/"><Wordmark/></a>
      <label className="mobile-switch"><selected.icon/><select aria-label="Workspace module" value={active} onChange={e=>visit(e.target.value as ProductId)}>
        {products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
      </select><ChevronDown/></label>
      <nav aria-label="Workspace modules">
        <div className="eyeline">Workspace</div>
        {products.map(p=><a key={p.id} href={productUrl(p.id)} aria-current={p.id===active?'page':undefined}
          onClick={e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();visit(p.id)}}}><p.icon/>{p.name}</a>)}
      </nav>
      <nav aria-label="Network and billing">{links.map(l=><a key={l.label} href={l.url}><l.icon/><span className="long">{l.label}</span><span className="short">{l.compact}</span></a>)}</nav>
      <a className="home" href="/"><Home/>Platform home</a>
    </aside>
    <main>
      <header><div><h1>{selected.name}</h1><p>{selected.task}</p></div>
        {!loading&&!issue&&!(active==='crm'&&!data.contacts.length||active==='marketreach'&&!data.campaigns.length||active==='profile'&&!data.profile)&&<button className="primary" onClick={action.open}>{['bidfinder','bidtracker','crm','marketreach'].includes(active)&&<Plus/>}{action.label}</button>}
      </header>
      {notice&&<div className="toast" role="status">{notice}</div>}
      {loading?<p role="status">Opening workspace…</p>:issue?<div className="sheet"><p role="alert">{issue}</p><button className="secondary" onClick={()=>location.reload()}>Retry</button></div>:
        Panel?<Panel {...ctx}/>:<Finder ctx={ctx} key={active} match={active==='bidmatch'}/>}
    </main>
    {dialog&&<Edit entry={dialog} data={data} jobs={jobs} busy={busy} error={error} close={()=>setDialog(null)} save={save}/>}
  </div>
}
