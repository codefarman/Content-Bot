import User from "../database/models/userModels.js";

export const userSignUpService = async (data) => {
  try {
    const user = new User(data);

    return await user.save();
  } catch (error){
    throw error;
  }
};

export const userLoginService = async (data) => {
     try{
        const user = new User(data);

        return await user.save();
     }catch(error){
        throw error;
     }
};