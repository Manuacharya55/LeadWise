import User from "../models/user.model.js";


class UserRepository{

    findUserByemail(email){
        return User.findOne({email});
    }

    findUserById(id){
        return User.findById(id);
    }

    createUser(user){
        return User.create(user);
    }
}

export default new UserRepository();