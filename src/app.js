const express = require('express');
const router  = require('../routes/router');
const dummypost = require('../routes/dummypost');
const app = express();
const cookies = require('cookie-parser');

// COOKIES KO USE KARNE KE LIYE MIDDLEWARE LAGAYENGE TAKI HUM APNE API ME COOKIES KO READ KAR SKE
app.use(cookies());
// EXPRESS KO USE KARNE KE LIYE MIDDLEWARE LAGAYENGE TAKI HUM JSON DATA KO READ KAR SKE
//TEXT KE LIYE EXPRESS.JSON , IMAGES KE LIYE MULTER , JO KI BUFFER DEGA
//USS BUFFER KO IMAGEKIT ME UPLOAD KRKE URL LENGE  TAKI DATABASE ME URL STORE KAR SKE
app.use(express.json());

// ROUTER KO USE KARNE KE LIYE MIDDLEWARE LAGAYENGE TAKI HUM APNE API KE ENDPOINTS KO DEFINE KAR SKE
//AGR API KA LOGIC APP ME HI LIKHTE TO KOI JRURAT NAHI THI PREFIX KI 
//BUT LOGIC KAHI OR FOLDER ME LIKH RHE TO PREFIX USE KRNA MANDATORY HAI , KIND OF MIDDLEWARE HAI 
app.use('/api/auth', router);
app.use('/api/dummypost', dummypost);



module.exports = app;