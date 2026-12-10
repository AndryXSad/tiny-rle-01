r=require('fs'),e=process.env
a=e.MAKEFUN_INPUT_DIR||'/input'
b=e.MAKEFUN_OUTPUT_DIR||'/output'
i=r.readdirSync(a)+''
r.writeFileSync(`${b}/${i.slice(0,-2)}out`,(''+r.readFileSync(a+'/'+i)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
