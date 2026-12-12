import {getChatGPTUser} from '../../chatgpt-auth'
import {env} from 'cloudflare:workers'
import {handle} from './core'
export const dynamic='force-dynamic'
async function run(req:Request){
 const u=await getChatGPTUser()
 return u?handle(req,u.userId,env.DB,env.BUCKET):Response.json({message:'Sign in to access your companies.'},{status:401})
}
export const GET=run
export const POST=run
