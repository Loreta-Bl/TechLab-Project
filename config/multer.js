import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null,"uploads/")
},
filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);

}
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    console.log(file, "file");
    console.log(file.originalname, "file.originalname");
    const extname = allowedTypes.test(
        path.extname(file.originalname).toLowerCase()
    );
    console.log(extname, "extname");
    console.log(file.mimetype, "file.mimetype");
    const mimetype = allowedTypes.test(file.mimetype);
    console.log(mimetype, "mimetype");

    if (extname && mimetype){
        return cb(null,true);
    }else{
        cb(new Error("Only images are allowed( jpeg, jpg, png)"));
    }   
};
const upload = multer({storage, fileFilter});
export default upload;