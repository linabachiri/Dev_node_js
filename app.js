const express=require('express');
const data=require('./data.json');
const port=5000;
const app=express();

app.get("/etudiant/:id",(req,res)=>{
    const id = parseInt(req.params.id); 
    const etudiant = data.find(e => e.id === id); 
    if (etudiant) {
        res.json(etudiant);
    } else {
        res.status(404).json({ message: "Étudiant non trouvé" });
    }
});

app.get('/',(rep,res)=>{
    res.send('<h1>hello</h1>')
})

app.get('/json',(req,res)=> {
    res.json({"message":"hello world"})
})

app.get('/test',(req,res)=>{
res.write('hello world')
res.end()
})

app.listen(port,()=>{
 console.log(` running on http://localhost:${port}`);
})



