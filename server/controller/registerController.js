import User from '../models/User.js'

import bcrypt from 'bcrypt'
const handleNewUser = async (req,res)=>{
   console.log( "New request recieved: ",req.body)
 const { user , pwd} = req.body;
 if(!user||!pwd) return res.status(400).json({'message': 'Username and password are required'});
 // check for duplicate usernames in the data base
 const duplicate = await User.findOne({ username: user}).exec();

 if(duplicate){
    res.sendStatus(409); //conflict
 }
 try{
    //encrypt the password
    const hashedPwd = await bcrypt.hash(pwd, 10);
    //store the new user
    const result = await User.create({ 
      "username" : user, 
      "password" : hashedPwd 
   });

   
   console.log("New user added :",result);


    res.status(201).json({'success': `New user ${user} created!`})
 } catch(err){
    res.status(500).json({'message': err.message})
 }
 
}
export default   handleNewUser 
