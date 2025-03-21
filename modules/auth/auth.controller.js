import User from "../users/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; //importojme jwt per te krijuar tokenin  lavda na vet ne projekt
import dotenv from "dotenv"; //importojme dotenv per te pasur akses ne .env file

dotenv.config();
const secretKey = process.env.SECRET_KEY;

export const login = async (req, res) => {
    try {
        const {email, password} = req.body; //destrukturojme req.body
        // const email = req.body.email;
        // const password = req.body.password;
        const user = await User.findOne({email})  //me gjet dikon qe e ka qat email
        if (!user){
            return res.status(401).json({message:"Invalid Credentials"}); //401 unauthorized
        }
        const isMatch = await bcrypt.compare(password, user.password); //krahaso passwordin qe vjen me ate qe eshte ne db
        if (!isMatch){ //nese nuk perputhet
            return res.status(401).json({message: "Invalid Credentials"});  //401 unauthorized
        }

        const payLoad = { //krijon tokenin me keto te dhena qe do i ruhen ne token 
            id: user._id, 
            role: user.role, 
        }

        const token = jwt.sign(payLoad, secretKey, {expiresIn: "8h"}); //krijon tokenin me secretKey dhe expiresIn 8 ore
        res.status(200).json({token}); //kthen tokenin
    } catch (error) {
        res.status(500).json({message:"Server Error", error});
        
    }
}