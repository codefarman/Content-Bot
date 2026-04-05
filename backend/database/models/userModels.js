import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs"; 


const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: function(){
            // only required if user is NOT using Google login
            return !this.isGoogleUser;
        },
    },
    
    isGoogleUser: {
        type: Boolean,
        default: false,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    }
},{timestamps:true});


UserSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

export default model("User", UserSchema);

















// {
//     id: {
//       type: DataTypes.INTEGER,
//       autoIncrement: true,
//       primaryKey: true,
//       allowNull: false,
//     },
//     userId: {
//       type: DataTypes.INTEGER,
//       references: {
//         model: User,
//         key: "id",
//       },
//       onDelete: "CASCADE",
//       allowNull: false,
//     },
//     content: {
//       type: DataTypes.TEXT,
//       allowNull: false,
//     },
//     imageUrl: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     tags: {
//       type: DataTypes.ARRAY(DataTypes.STR
