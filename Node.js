import express from "express";
import mongoose from "mongoose";
import User from "./user.js";

const app = express();
const PORT = 5300;
app.use(express.json());

app.use((req, res, next) => {
  console.log(`Incoming -> Method: ${req.method}, URL: ${req.originalUrl}`);

  res.on("finish", () => {
    console.log(`Completed -> Method: ${req.method}, URL: ${req.originalUrl}, Status: ${res.statusCode}`);
  });

  next();
});

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/test");

const db = mongoose.connection;

// test database with users collection will be successful when it is connected to database

db.on("open", () => {
  console.log("✅ test data base Connection successful");

  // Start server only after DB is connected
  app.listen(PORT, () => {
    console.log(`Server port number is running at http://localhost:${PORT}/`);
  });
});

db.on("error", (err) => {
  console.error("❌ Connection failed", err);
});




// GET all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    console.log("✅ Fetched users:", users);

    if (!users.length) {
      return res.status(404).json({ message: "No users found in database" });
    }

    res.status(200).json(users);
  } catch (err) {
    console.error("❌ Error fetching users:", err);
    res.status(500).json({ message: "Error fetching users", error: err.message });
  }
});

// GET user by ID
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findOne({ id: Number(req.params.id) }); // search by custom id field

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});
app.post("/user",async(req,res)=>{
  const{id,firstName,lastName,hobby} = req.body;
  
  
  const newUser= await User.create({
    id:id,
    firstName:firstName,
    lastName:lastName,
    hobby:hobby
  })
  res.status(201).json(newUser);
  

  console.log("insertedUser",newUser);
})

app.put("/user/:id", async (req, res) => {
  try {
    
    const user = await User.findOne({ id: Number(req.params.id) });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const keys = Object.keys(req.body);
    keys.forEach((key) => {
      user[key] = req.body[key];
    });

    const updatedUser = await user.save();

   
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

app.delete("/user/:id",async(req,res)=>{
  try{
    
    const deletedUser = await User.deleteOne({id:Number(req.params.id)});

    if(deletedUser.deletedCount === 0){
      res.status(400).json({message:"User not found"});
    }
    
    const allUsers =  await User.find();
    res.status(200).json(allUsers);


  }
  catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
})


