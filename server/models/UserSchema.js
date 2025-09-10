const mongoose=require('mongoose')

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    number:String,
    gender:String

})

const User = new mongoose.model('User', userSchema);

module.exports=User;