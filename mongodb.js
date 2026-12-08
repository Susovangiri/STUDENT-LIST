import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';
import path from 'path';
const dbName = "college";
const url ="mongodb://localhost:27017"
const client = new MongoClient(url);
const app = express();
app.set('view engine','ejs')

const publicPath = path.resolve('public');
app.use(express.static(publicPath))

app.use(express.urlencoded({extended:false}));
app.use(express.json());

app.get("/",async(req,resp)=>{
 await client.connect();
 const db = client.db(dbName);
 const collection = db.collection('students')
  const result = await collection.find().toArray();
  resp.send(result);
})
app.get("/ui",async(req,resp)=>{
 await client.connect();
 const db = client.db(dbName);
 const collection = db.collection('students')
  const result = await collection.find().toArray();
resp.render('student' ,{result})
})

app.get("/add",(req,resp)=>{
    resp.render('form')
})

app.post("/submit",async(req,resp)=>{
  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection('students');
  const result =await collection.insertOne(req.body); 
   if(result){
    resp.redirect("/ui")
   }  
})

app.post("/submit-api",async(req,resp)=>{
   await client.connect();
   const db = client.db(dbName);
   const collection = db.collection('students');
   const result = await collection.insertOne(req.body)
   console.log(result);
   resp.send({messege:"success"})
   
})

app.delete("/delete/:id",async(req,resp)=>{
    console.log(req.params.id);
   await client.connect();
   const db = client.db(dbName);
   const collection = db.collection('students');
   const result = await collection.deleteOne({_id:new ObjectId(req.params.id)})
 if(result){
    resp.send({
        messege:"data deleted successfully",
        success:true
    })
 } 
 else{
    resp.send({
        messege:"data not deleted",
        success:false
    })
 }
})
app.get("/ui/delete/:id",async(req,resp)=>{
   await client.connect();
   const db = client.db(dbName);
   const collection = db.collection('students');
   const result = await collection.deleteOne({_id:new ObjectId(req.params.id)})
 if(result){
    resp.redirect("/ui")
 } 

})

app.get("/ui/update/:id",async(req,resp)=>{
   await client.connect();
   const db = client.db(dbName);
   const collection = db.collection('students');
   const result = await collection.findOne({_id:new ObjectId(req.params.id)})    
    resp.render('updateData',{result})
})

app.post("/ui/update/:id", async (req, resp) => {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection('students');
    const result = await collection.updateOne(
        { _id: new ObjectId(req.params.id) },
        {
            $set: {
                name: req.body.name,
                age: Number(req.body.age),
                email: req.body.email
            }
        }
    );

    if (result) {
        resp.redirect("/ui");
    } 
});
app.use((req,resp)=>{
    resp.status(404).render('404');
})

app.listen(3500);