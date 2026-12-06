import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express();
const PORT = 6969;


app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://roberttuhasu_db_user:V7ENMddUHSYhWsYQ@cluster0.c7ejjjx.mongodb.net/").then(() =>{
    console.log("da ma daa");
}).catch((e) => {
    console.error("MongoDB connection error:", e);
});

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String },
    email: { type: String },
    password: { type: String, required: true },
},
    {timestamps: true}
)

const USER = mongoose.model("users", userSchema);
const userModel = new mongoose.model('users', userSchema);

app.post("/user-post", async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({ message: "Nume si parola sunt necesare." });
    }

    const createdUser = await USER.create({
      name,
      phone,
      email,
      password,
    });

    return res.status(201).json({
      message: "User created",
      userId: createdUser._id,
    });
  } catch (error) {
    console.error("Error creating user:", error);
    return res.status(500).json({ message: "Failed to create user" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
