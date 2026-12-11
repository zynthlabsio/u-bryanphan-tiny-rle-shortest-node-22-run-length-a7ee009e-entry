f=require("fs"),f.writeFileSync('/output/'+(a=''+f.globSync('/input/*')).slice(7,-2)+'out',(''+f.readFileSync(a)).replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
