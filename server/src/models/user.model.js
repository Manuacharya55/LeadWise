import {Schema,model} from "mongoose";

const UserSchema = new Schema({
    name : {
        type : String,
        require : true,
        trim : true,
        minlength : 3,
        maxlength : 50
    },
    email : {
        type : String,
        require : true,
        trim : true,
        unique : true,
        lowercase : true
    },
    password : {
        type : String,
        require : true,
        trim : true,
        minlength : 6,
        maxlength : 25
    },
})

const User = model("User",UserSchema);
export default User;