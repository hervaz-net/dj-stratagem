import {z} from 'zod'

export const businesses=/** @type {const} */ ([
  'General Contractor','Subcontractor','Supplier',
  'Specialty Contractor','Construction Consultant','Other'
])
export const sizes=/** @type {const} */ ([
  'Under $50K','$50K – $250K','$250K – $1M','$1M – $5M','$5M – $20M','$20M+','Any size'
])
export const sectors=/** @type {const} */ (['Public','Private','Both'])

const list=z.string().trim().max(500).regex(/[a-z0-9]/i)
const optional=z.string().trim().max(500)
export const opportunitySchema=z.object({
  kind:z.literal('opportunity'),
  business:z.enum(businesses),trades:list,areas:list,
  size:z.enum(sizes),sector:z.enum(sectors),
  years:z.string().trim().regex(/^\d{0,3}$/),
  certifications:optional,licenses:optional
})
