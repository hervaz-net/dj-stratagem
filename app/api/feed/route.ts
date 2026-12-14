export const dynamic='force-dynamic'
export async function GET(){
 const source='https://www.cityoflagunaniguel.org/Bids.aspx'
 const jobs:any[]=[]
 try{
 const res=await fetch(source,{signal:AbortSignal.timeout(8000)})
 if(!res.ok)throw Error()
 const html=await res.text()
 if(!/bid postings/i.test(html))throw Error()
 for(const row of html.split(/<\/tr>/i)){
 const a=row.match(/<a[^>]+href=["']([^"']*bids?\.aspx\?[^"']*bidid=\d+[^"']*)["'][^>]*>([\s\S]*?)<\/a>/i)
 const clean=(s:string)=>s.replace(/<[^>]*>/g,' ').replace(/&nbsp;/gi,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()
 const date=clean(row).match(/Open\s+(\d{1,2}\/\d{1,2}\/\d{4})\s+(\d+:\d+\s*[AP]M)/i)
 if(!a||!date)continue
 const link=new URL(a[1],source)
 const [month,day,year]=date[1].split('/').map(Number)
 const [,hour,minute,period]=date[2].match(/(\d+):(\d+)\s*([AP]M)/i)!
 const base=Date.UTC(year,month-1,day,+hour%12+(period.toUpperCase()==='PM'?12:0),+minute)
 const summer=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',timeZoneName:'short'}).format(base+8*3600000).includes('PDT')
 const due=base+(summer?7:8)*3600000
 if(link.origin===new URL(source).origin&&due>Date.now())jobs.push({title:clean(a[2]),due:new Date(due).toISOString(),when:date[1]+' '+date[2],url:link.href})
 }
 return Response.json({source,jobs,available:true})
 }catch{return Response.json({source,jobs:[],available:false})}
}
