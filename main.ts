r=require('fs'),d='/input/'
i=r.readdirSync(d)[0]
r.writeFileSync(`/output/${i.slice(0,-2)}out`,(''+r.readFileSync(d+i)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
