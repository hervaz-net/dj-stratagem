import {Search,FolderKanban,ScanSearch,Megaphone,Building2,ChartNoAxesColumn,ContactRound} from 'lucide-react'

export const profileBuilderUrl='/opportunity-profile'
export const finderLabel='Find Construction Projects'
export const positioning='Construction Growth & Bid Intelligence Platform'
export const products=[
  {id:'bidfinder',name:'BidFinder',icon:Search,task:'Search open construction projects',title:'See what’s open for bid.',copy:'Search project requests and local public works by trade, location, or keyword. Save the ones worth pricing to BidTracker.'},
  {id:'bidtracker',name:'BidTracker',icon:FolderKanban,task:'Manage opportunities',title:'Keep every bid on schedule.',copy:'Track deadlines, estimates, and decisions from the day you save a project to the day you win or lose it.'},
  {id:'bidmatch',name:'BidMatch',icon:ScanSearch,task:'Match projects to your company',title:'Find work that fits your crew.',copy:'Compare open projects with your trades and service areas. See what matched and decide which jobs to pursue.'},
  {id:'marketreach',name:'MarketReach',icon:Megaphone,task:'Plan marketing campaigns',title:'Introduce your company to buyers.',copy:'Build a list from CRM, prepare a message about your services, and open individual drafts in your email app.'},
  {id:'profile',name:'Company Profile',icon:Building2,task:'Showcase your business',title:'Show buyers what you do.',copy:'Put your trades, coverage, capabilities, and contact information on one page. Print it or save a PDF to share.'},
  {id:'analytics',name:'Analytics',icon:ChartNoAxesColumn,task:'Measure pipeline and performance',title:'Know where your bids stand.',copy:'See the value in each stage, your win rate on decided bids, and which trades bring in the most work.'},
  {id:'crm',name:'CRM',icon:ContactRound,task:'Manage leads and relationships',title:'Keep track of the next conversation.',copy:'Save the people behind each opportunity. Record notes, set follow-up dates, and see the bids tied to each company.'}
] as const
export type ProductId=typeof products[number]['id']
export const productUrl=(id:ProductId)=>'/workspace?module='+id
