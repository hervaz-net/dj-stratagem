import {env} from 'cloudflare:workers'
import {chatGPTSignInPath,getChatGPTUser} from '../chatgpt-auth'
import {profileBuilderUrl} from '../../src/modules'
import {opportunitySchema} from '../../src/opportunity.mjs'
import type {Profile} from '../../src/growth'
import Builder from './Builder'
import './builder.css'

export const dynamic='force-dynamic'
export const metadata={title:'Build your opportunity profile | D&J Stratagem'}

export default async function OpportunityProfile(){
  const user=await getChatGPTUser()
  let existing=null,defaults
  if(user){
    const records=await env.DB!.prepare(
      "select kind,body from growth where owner=? and kind in ('opportunity','profile')"
    ).bind(user.userId).all<{kind:string,body:string}>()
    for(const row of records.results){
      if(row.kind==='opportunity')existing=opportunitySchema.parse(JSON.parse(row.body))
      else{
        const {trades,areas}=JSON.parse(row.body) as Profile
        defaults={trades,areas}
      }
    }
  }
  return <Builder signedIn={!!user} existing={existing} defaults={defaults}
    signInPath={chatGPTSignInPath(profileBuilderUrl+'?review=1')}/>
}
