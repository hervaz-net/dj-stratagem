'use client'
import {useEffect,useRef,useState,type FormEvent,type MouseEvent} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,Building2,Check,ChevronDown,ClipboardList,Ellipsis,
  HardHat,LockKeyhole,Pencil,Plus,Printer,Truck,Wrench} from 'lucide-react'
import Link from 'next/link'
import {Wordmark} from '../../src/Brand'
import {productUrl,profileBuilderUrl} from '../../src/modules'
import {businesses,opportunitySchema,sectors,sizes} from '../../src/opportunity.mjs'
import type {Opportunity} from '../../src/growth'

type Props={
  signedIn:boolean
  existing:Opportunity|null
  defaults?:{trades:string,areas:string}
  signInPath:string
}
type Answers=Record<keyof Omit<Opportunity,'kind'>,string>
const empty:Answers={business:'',trades:'',areas:'',size:'',sector:'',years:'',certifications:'',licenses:''}
const icons=[Building2,HardHat,Truck,Wrench,ClipboardList,Ellipsis]
const trades=['Electrical','Plumbing','HVAC','Concrete','Roofing']
const steps=['Business','Projects','Experience']
const titles=['Tell us what you build','Which projects fit your business?','What experience do you bring?','Your opportunity profile']
const guidance=['We’ll build your opportunity profile.','Choose where you work and the kinds of projects you want to bid on.','Add your qualifications now or leave these details for later.']
const reviewKey='dj-opportunity-sign-in'
const split=(value:string)=>value.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean)
function tidy(value:string){
  const normalized=[...new Set(split(value))].join(', ')
  return normalized.length>500?value.trim():normalized
}
function matchSummary(answers:Answers){
  const trades=split(answers.trades),cities=split(answers.areas)
  const list=new Intl.ListFormat('en-US',{type:'disjunction'})
  const work=answers.trades.length>45?'your trades':list.format(trades)
  const places=answers.areas.length>45?'your service area':list.format(cities)
  return 'BidMatch looks for projects in '+places+' that mention '+work+'.'
}

export default function Builder({signedIn,existing,defaults,signInPath}:Props){
  const [answers,setAnswers]=useState<Answers>(existing||{...empty,...defaults})
  const [step,setStep]=useState(existing?3:0)
  const [editing,setEditing]=useState(false)
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const [expired,setExpired]=useState(false)
  const [confirmDelete,setConfirmDelete]=useState(false)
  const beforeEdit=useRef(answers)
  const heading=useRef<HTMLHeadingElement>(null)
  const firstLoad=useRef(true)
  const review=step===3
  const isSaved=!!existing&&Object.keys(empty).every(k=>answers[k as keyof Answers]===existing[k as keyof Answers])
  const activeTrades=split(answers.trades)
  const set=(key:keyof Answers,value:string)=>{
    setAnswers(current=>({...current,[key]:value}))
    setError('')
  }
  function move(to:number,edit=false){
    setError('');setConfirmDelete(false);setEditing(edit);setStep(to)
  }
  useEffect(()=>{
    if(firstLoad.current){firstLoad.current=false;return}
    heading.current?.focus({preventScroll:true})
    window.scrollTo({top:0,behavior:'instant'})
  },[step])

  // Hand off only the completed preview, in the same tab, on an explicit sign-in.
  useEffect(()=>{
    if(new URLSearchParams(location.search).get('review')!=='1')return
    const restore=requestAnimationFrame(()=>{
      history.replaceState(history.state,'',profileBuilderUrl)
      try{
        const pending=JSON.parse(sessionStorage.getItem(reviewKey)||'null')
        sessionStorage.removeItem(reviewKey)
        if(!pending||pending.expiry<Date.now())throw Error()
        setAnswers(opportunitySchema.parse(pending.profile))
        setStep(3)
      }catch{setError('The draft expired or couldn’t be restored. Please review your details.')}
    })
    return ()=>cancelAnimationFrame(restore)
  },[])
  function remember(e:MouseEvent<HTMLAnchorElement>){
    try{
      sessionStorage.setItem(reviewKey,JSON.stringify({profile:{...answers,kind:'opportunity'},expiry:Date.now()+1800000}))
    }catch{
      e.preventDefault()
      setError('Allow tab storage to keep your answers during sign-in, or print a copy now.')
    }
  }
  function next(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const result=opportunitySchema.safeParse({...answers,kind:'opportunity'})
    const fields=[['business','trades'],['areas','size','sector'],['years','certifications','licenses']][step]
    const issue=!result.success&&result.error.issues.find(i=>fields.includes(String(i.path[0])))
    if(issue){
      const field=String(issue.path[0])
      setError(field==='trades'?'Enter at least one trade.':field==='areas'?'Enter at least one city.':'Review your entries to continue.')
      e.currentTarget.querySelector<HTMLInputElement>('[name="'+field+'"]')?.focus()
      return
    }
    setAnswers({...answers,trades:tidy(answers.trades),areas:tidy(answers.areas),
      years:answers.years?String(Number(answers.years)):'',certifications:answers.certifications.trim(),licenses:answers.licenses.trim()})
    move(editing?3:step+1)
  }
  async function save(remove=false){
    if(busy)return
    setBusy(true);setError('')
    try{
      const res=await fetch('/api/growth',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(remove?{kind:'opportunity',remove:true,id:'opportunity'}:{...answers,kind:'opportunity'})})
      if(res.status===401){setExpired(true);throw Error('Please sign in again to manage your saved profile.')}
      if(!res.ok)throw Error('We couldn’t update your profile. Check your entries and try again.')
      location.assign(productUrl('bidmatch'))
    }catch(err){
      setError(err instanceof Error?err.message:'We couldn’t update your profile. Please try again.')
      setBusy(false)
    }
  }
  const groups=[
    [['Business Type',answers.business],['Primary Trades',answers.trades]],
    [['Service Area',answers.areas],['Typical Project Size',answers.size],['Project Sector',answers.sector==='Both'?'Public and private':answers.sector]],
    [['Years in Business',answers.years==='0'?'Less than 1':answers.years],['Certifications',answers.certifications],['Licenses',answers.licenses]]
  ]
  return <div className="opportunity-builder">
    <header><Link prefetch={false} href="/"><Wordmark/></Link>
      {signedIn?<a href={productUrl('bidfinder')}>Open BidFinder <ArrowUpRight/></a>:<Link prefetch={false} href="/"><ArrowLeft/>Home</Link>}
    </header>
    <main>
      <section className="intro">
        <div>
          <h1 ref={heading} tabIndex={-1}>{titles[step]}{(step===0||review)&&<span>.</span>}</h1>
          <p>{review?matchSummary(answers):guidance[step]}</p>
        </div>
      </section>
      <section className="panel" aria-label={review?'Profile summary':'Build your profile'}>
        {!review?<form method="post" onSubmit={next}>
          <ol aria-label="Profile progress">{steps.map((name,i)=>
            <li key={name} aria-current={step===i?'step':undefined} className={step>=i?'active':''}>
              {i<step?<Check/>:<span>0{i+1}</span>}{name}
            </li>)}</ol>
          {step===0&&<>
            <fieldset><legend>Business Type</legend>
              <div className="choices">
                {businesses.map((label,i)=>{
                  const Icon=icons[i]
                  return <label key={label}><input type="radio" name="business" required value={label}
                    checked={label===answers.business} onChange={()=>set('business',label)}/>
                    <span><Icon aria-hidden/>{label}</span>
                  </label>
                })}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="trades">Primary Trades</label>
              <input name="trades" id="trades" required maxLength={500} value={answers.trades} onChange={e=>set('trades',e.target.value)}
                placeholder="Enter trades, separated by commas"/>
              <div className="suggestions">{trades.map(label=>{
                const selected=activeTrades.some(t=>t.toLowerCase()===label.toLowerCase())
                const value=(selected?activeTrades.filter(t=>t.toLowerCase()!==label.toLowerCase()):[...activeTrades,label]).join(', ')
                return <button type="button" key={label} aria-pressed={selected} disabled={value.length>500}
                  onClick={()=>set('trades',value)}>{selected?<Check/>:<Plus/>}{label}</button>
              })}</div>
            </div>
          </>}
          {step===1&&<>
            <div className="field">
              <label htmlFor="areas">Service Area</label>
              <input id="areas" name="areas" maxLength={500} required placeholder="Pasadena, Glendale, Los Angeles"
                aria-describedby="cities-help" value={answers.areas} onChange={e=>set('areas',e.target.value)}/>
              <small id="cities-help">Separate the cities you serve with commas.</small>
            </div>
            <div className="field">
              <label htmlFor="size">Typical Project Size</label>
              <div className="select"><select id="size" name="size" value={answers.size} required onChange={e=>set('size',e.target.value)}>
                <option disabled value="">Select a project value</option>{sizes.map(s=><option key={s}>{s}</option>)}
              </select><ChevronDown/></div>
            </div>
            <fieldset><legend>Project Sector</legend>
              <div className="choices sectors">{sectors.map(label=><label key={label}>
                <input type="radio" name="sector" required value={label} checked={answers.sector===label} onChange={()=>set('sector',label)}/>
                <span>{label}</span></label>)}
              </div>
            </fieldset>
          </>}
          {step===2&&<>
            <div className="field">
              <label htmlFor="years">Years in Business</label>
              <input name="years" id="years" inputMode="numeric" pattern="[0-9]{1,3}" title="Enter a whole number of years" maxLength={3}
                value={answers.years} onChange={e=>set('years',e.target.value)} placeholder="Enter 0 for less than one year"/>
            </div>
            <div className="field">
              <label htmlFor="certifications">Certifications</label>
              <input name="certifications" id="certifications" maxLength={500} value={answers.certifications}
                onChange={e=>set('certifications',e.target.value)} placeholder="DBE, MBE, WBE"/>
            </div>
            <div className="field">
              <label htmlFor="licenses">Licenses</label>
              <input name="licenses" id="licenses" maxLength={500} value={answers.licenses} aria-describedby="license-help"
                onChange={e=>set('licenses',e.target.value)} placeholder="C-10 Electrical, B General Building"/>
              <small id="license-help">Enter license types only. Leave out license numbers.</small>
            </div>
          </>}
          {error&&<p role="alert">{error}</p>}
          <div className="actions">
            {editing?<button type="button" onClick={()=>{setAnswers(beforeEdit.current);move(3)}}><ArrowLeft/>Cancel</button>:
            step>0?<button type="button" onClick={()=>move(step-1)}><ArrowLeft/>Back</button>:
            <small><LockKeyhole/>Preview before saving</small>}
            <button className="primary" type="submit">{editing?'Update preview':step===2?'Build my profile':'Continue'}<ArrowRight/></button>
          </div>
        </form>:<div className="preview">
          <div className="status"><Check/>{isSaved?'Saved in your workspace':'Profile preview'}</div>
          {groups.map((group,i)=><div key={i} className="group">
            <dl>{group.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value||'Not provided'}</dd></div>)}</dl>
            <button type="button" aria-label={'Edit '+steps[i]} disabled={busy} onClick={()=>{beforeEdit.current=answers;move(i,true)}}><Pencil/>Edit</button>
          </div>)}
          {error&&<p role="alert">{error}</p>}
          <div className="actions">
            <button onClick={()=>window.print()}><Printer/>Print or save PDF</button>
            {!signedIn||expired?<a href={signInPath} target="_top" className="primary" onClick={remember}>Sign in to save<ArrowRight/></a>:
              isSaved?<a href={productUrl('bidmatch')} className="primary">View matches<ArrowRight/></a>:
              <button disabled={busy} className="primary" onClick={()=>save()}>{busy?'Saving…':'Save & view matches'}<ArrowRight/></button>}
          </div>
          <small>Check the project value, sector, and required credentials in each listing.</small>
          {existing&&!isSaved&&<small>Saving will update your existing opportunity profile.</small>}
          {existing&&!expired&&!confirmDelete&&<button className="remove" disabled={busy} onClick={()=>setConfirmDelete(true)}>Delete saved profile</button>}
          {confirmDelete&&!expired&&<div className="confirm"><p>Delete your saved opportunity profile? Your company profile will stay intact.</p>
            <button disabled={busy} onClick={()=>setConfirmDelete(false)}>Cancel</button>
            <button disabled={busy} onClick={()=>save(true)}>Delete profile</button></div>}
        </div>}
      </section>
    </main>
  </div>
}
