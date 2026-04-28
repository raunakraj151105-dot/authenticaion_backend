// ISS FILE ME API KE LOGIC LIKHENGE , MTLB KI JO BHI API KE LOGIC HOGA WO YAHAN LIKHENGE

const usermodel = require('../db/models/datamode');
const jwt = require('jsonwebtoken');

async function register(req, res) {
    const { username, password, email } = req.body; 
    //DATA DAALNE SE PHLE CHECK KARNE KA LOGIC LIKHENGE TAKI SAME EMAIL SE DO USER NA BAN SKE
    const existingUser = await usermodel.findOne({ email })
    if (existingUser) {//AGR SAME EMAIL SE USER MILTA HAI TOH ERROR DE DENGE KI EMAIL PEHLE SE REGISTER HAI
    return res.status(400).json({ message: 'Email already registered!' })
}
    const user = await  usermodel.create(
        {
        username, password, email });
        // DATABASE ME USER BAN GYA



//AB TOKEN CREATE KARNE KA LOGIC LIKHENGE TAKI USER KO LOGIN KARNE KE BAD SERVER TOKEN DE SKE
//EK PACKAGE INSTALL KARNA HOGA JO KI JWT TOKEN CREATE KREGA , USKA NAM HAI JSONWEBTOKEN NPM PACKAGE HAI , USKO INSTALL KARNE KE LIYE COMMAND HAI
//npm install jsonwebtoken
        const token = jwt.sign({ //USER ki unique id  OR EK JWT SECRET DENA PADTA HAI
            //JISSE TOKEN BANA SAKE , SIGN FUNCTION CRYPTOGRAPHY SE TOKEN GEN KRWATA HAI, UNPREDICTABLE
            id : user._id
        } , process.env.JWT_SECRET)

        res.cookie('token', token) //TOKEN KO COOKIES ME STORE krenge
    
        res.status(201).json({
            message: 'User registered successfully',
            
            user  
            
        })

        }

        

module.exports = {register};

// AT LAST EK OBJECT EXPORT KARNA HAI 
// JISME HUM APNE FUNCTION  KO EXPORT KARENGE JISSE KI HUM APNE ROUTER ME USE KAR SKE
// KUKI BINA EXPORT KE HUM APNE FUNCTION KO ROUTER ME USE NHI KAR SKEGE