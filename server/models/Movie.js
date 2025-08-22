import mongoose from 'mongoose';
const movieSchema = new mongoose.Schema({
  id: {
    type: Number, unique: true},
  title: String,
  backdrop_path: String,
  overview: String
});

const MovieModel = mongoose.model('Movie', movieSchema);

export default MovieModel;
