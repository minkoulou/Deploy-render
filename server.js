import dotenv from 'dotenv/config'
import app from "./src/app.js";


const PORT = process.env.PORT || 3000


app.listen(PORT, ()=>{
    console.log(`Le serveur tourne sur http://localhost:${PORT}`);
})





// import express from 'express'
// import dotenv from 'dotenv/config'

// const PORT = process.env.PORT


// const app = express()
// app.use(express.json())

// let blogs = [
//     {
//         id: 1,
//         auteur: "Paul biya",
//         titre: "la voix de l'esperance",
//         description: "Le pays va bien, on ne soffre pas",
//         postAt: 2019
//     },
//     {
//         id: 2,
//         auteur: "Fredy",
//         titre: "l'art d'etre max",
//         description: "Le pays va bien, on ne soffre pas",
//         postAt: 2023
//     },
// ]


// app.get('/blogs', (req, res)=>{
//     res.json(blogs)
// })
// app.get('/blogs/:id', (req, res)=>{
//     const id = parseInt(req.params.id)
//     const blog = blogs.find(b => b.id === id)

//     if (!blog) {
//         res.status(404).json({error: "Blog introuvable"})
//     }
//     res.json(blog)
// })


// app.post('/blogs', (req, res)=>{
//     const {auteur, titre, description, postAt} = req.body

//     if (!auteur || !titre || !description || !postAt) {
//         return res.status(400).json({error: "tous les champs sont obligatoires"})
//     }
//     const newBlog = {
//         id: blogs.length + 1,
//         auteur,
//         titre,
//         description,
//         postAt
//     }

//     blogs.push(newBlog)
//     res.status(201).json(newBlog)

// })

// app.put('/blogs/:id', (req, res)=>{
//     const id = parseInt(req.params.id)
//     const blog = blogs.find(b => b.id === id)

//      if (!blog) {
//         res.status(404).json({error: "Blog introuvable"})
//     }

//     const {auteur, titre, description, postAt} = req.body

//     if (auteur) blog.auteur = auteur
//     if (titre) blog.titre = titre
//     if (description) blog.description = description
//     if (postAt) blog.postAt = postAt

//     return res.json(blog)

// })

// app.delete('/blogs/:id', (req, res)=>{
//     const id = parseInt(req.params.id)
//     const index = blogs.findIndex(b => b.id === id)

//     if (index === -1) {
//         return res.status(404).json({error: 'Blog introuvable'})
//     }

//     blogs.splice(index, 1)
//     res.json(`le blog avec l'id ${id} a ete supprime avec succes`)  
// })


// app.listen(PORT, ()=>{
//     console.log(`le serveur demarre sur http://localhost:${PORT}`);
    
// })




// model blog {
//   id    String @id @default(uuid()) @map("_id")
//   auteur String
//   titre String?  @unique
//   description String
//   postAt DateTime @default(now())
// }
