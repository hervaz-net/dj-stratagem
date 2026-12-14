import {getChatGPTUser} from '../../chatgpt-auth'
import {env} from 'cloudflare:workers'
import {growth} from './core'
export const dynamic='force-dynamic'
async function run(req:Request){
  const user=await getChatGPTUser()
  return growth(req,user?.userId||'',env.DB!)
}
export const GET=run
export const POST=run
