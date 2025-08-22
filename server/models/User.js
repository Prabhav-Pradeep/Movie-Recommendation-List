import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({
    username:{
        type: String,
        unique: true,
        required:true,
        trim:true,
        minlength:3
    },
    password:{
        type:String,
        required:true,
        minlength: 6
    }
})
const userModel = mongoose.model('User', UserSchema);
export default userModel;