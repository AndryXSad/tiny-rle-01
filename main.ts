var{MAKEFUN_INPUT_DIR:a='/input',MAKEFUN_OUTPUT_DIR:b='/output'}=process.env
r=require('fs')
i=r.readdirSync(a)+''
r.writeFileSync(`${b}/${i.slice(0,-2)}out`,(''+r.readFileSync(a+'/'+i)).replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
