import f from"fs"
let[n]=f.readdirSync("/input")
f.writeFileSync("/output/"+n.slice(0,-3)+".out",`${f.readFileSync("/input/"+n)}`.replace(/[^\n]+/g,m=>[...m].reverse().join``).replace(/[^\n]$/,`$&
`))
