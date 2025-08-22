import dotenv from "dotenv";
dotenv.config();
import express from "express";
import axios from "axios";
import cors from "cors";
import mongoose from "mongoose";
import MovieModel from "./models/Movie.js";
import userModel from "./models/User.js";
import router from './routes/register.js';
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/signup',router);

app.get("/explore/mylist", async (req, res) => {
  try {
    const movies = await MovieModel.find();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.delete("/explore/mylist", async (req, res) => {
     try {
    const { id } = req.body;

    if (!id) return res.status(400).json({ message: "ID is required" });

    const deleted = await MovieModel.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ message: "Movie not found" });

    res.status(200).json({ message: "Movie deleted", movie: deleted });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
})

app.post("/explore/search", async (req, res) => {
  try {
    const { Mname } = req.body;

    const response = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
      params: {
        api_key: 'a3c0cb62b71fa79c4f35c17df5161564',
        query: Mname
      }
    });

    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to Fetch Data" });
  }
});

app.get("/explore/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}`,
      {
        params: {
          api_key: "a3c0cb62b71fa79c4f35c17df5161564",
          id: id,
          append_to_response: "videos,credits,images",
        },
      }
    );
    const data = response.data;
    const genres = data.genres || [];
    res.json({ data, genres }); // Send only needed data if you want
  } catch (err) {
    console.error("Error fetching :", err.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});




app.post("/api/list", async (req, res) => {
  try {
    const movie = req.body;
    const saved = await MovieModel.create(movie); // MONGO INSERT
    res.status(201).json({ message: "Movie added!", data: saved });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save movie" });
  }
});

app.listen(PORT, () =>
  console.log(`🌩️ Backend running on http://localhost:${PORT}`)
);
