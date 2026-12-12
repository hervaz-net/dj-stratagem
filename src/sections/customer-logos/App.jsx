import {Zap, Blocks, Fan, Pipette, PaintRoller, Hammer} from 'lucide-react'
const trades = [[Zap,'Electrical'],[Blocks,'Concrete'],[Fan,'Mechanical'],[Pipette,'Plumbing'],[PaintRoller,'Painting'],[Hammer,'Carpentry']]

export default function Trades(){
  return <div className="frame" aria-label="Construction trades">
    {trades.map(([Icon,name])=><span key={name}><Icon strokeWidth={1.6}/>{name}</span>)}
  </div>
}
