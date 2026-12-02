import User, { UserDoc } from "../models/user.model.js";

class UserRepository {
  findUserByemail(email: string) {
    return User.findOne({ email });
  }

  findUserById(id: string) {
    return User.findById(id);
  }

  createUser(user: Partial<UserDoc>) {
    return User.create(user);
  }
}

export default new UserRepository();
