g=require('fs');p=g.globSync('/i*/*')[0];
g.writeFileSync(p.replace(/in/g,'out'),`${g.readFileSync(p)}`.replace(/\d+\n|(.)\1*/g,(s,c)=>c?s.length+c:[]))