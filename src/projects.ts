export const examples=[
 ['Pasadena Office Renovation','Pasadena','Electrical','280k–340k','2027-01-18','Replace tenant lighting and branch circuits across two floors. Include testing and after-hours tie-ins.'],
 ['Harbor Logistics Center','Long Beach','Concrete','450k–610k','2027-01-23','Price a reinforced slab and loading apron. Include forming, finish work and curing.'],
 ['Westside Learning Center','Santa Monica','Mechanical','125k–180k','2027-02-04','Replace rooftop units and classroom ductwork. Include controls and commissioning.']
].map(([name,city,trade,range,due,notes])=>({name,city,trade,range,due,notes,stage:'Saved',amount:'',vendor:''}))

export const photos = ['/brand/office.jpg','/brand/harbor.jpg','/brand/school.jpg']
