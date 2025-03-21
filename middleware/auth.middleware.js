import jwt from "jsonwebtoken"; //importojme jwt per te krijuar token
import dotenv from "dotenv"; //importojme dotenv per te pasur akses ne .env file

dotenv.config();

const secretKey = process.env.JWT_SECRET;

export const isAuthenticated = (req, res, next) => {  //middleware qe do te beje verifikimin e tokenit
    const authHeader = req.headers.authorization; //marrim tokenin nga headers
    if (!authHeader) { //nese nuk ka token
        return res.status(401).json({ message: "Token is required" }); //401 unauthorized
    }
    console.log(authHeader, "authHeader");
    const token = authHeader.split(" ")[1]; //ndajme tokenin nga stringu qe vjen ne headers

    try {
        const decoded = jwt.verify(token, secretKey); //verifikojme tokenin
        req.user = decoded; //ruajme te dhenat e tokenit ne req.user
        next(); //vazhdo ekzekutimin e funksionit tjeter
    } catch (error) {
        res.status(401).json({ message: "Token is invalid" }); //401 unauthorized
    }
};
export const authorize = (roles = [] ) => { //middleware qe do te beje verifikimin e roleve
    if (typeof roles === "string") { //nese roles eshte string
        roles = [roles]; //ktheje ne array
    }

    return (req, res, next) => { //kthejme nje funksion
        if (!req.user) { //nese nuk ka user
            return res.status(401).json({ message: "Access denied, insufficient permissions"}); //401 unauthorized
        }

        if(roles.length && !roles.includes(req.user.role)){ //nese ka role dhe nuk perputhet me role te userit
            return res.status(403).json({ message: "Access denied, insufficient permissions"}); //403 forbidden
        }
    };

};