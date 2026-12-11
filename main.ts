f=require("fs"),a=''+f.globSync('/input/*')
f.writeFileSync('/output/'+a.slice(7,-2)+'out',(''+f.readFileSync(a)).replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
