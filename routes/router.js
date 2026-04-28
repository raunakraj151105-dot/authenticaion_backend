const express = require('express');
//REQUIRE CONTROLLER TAKI API KE LOGIC KO USE KAR SKE
const authcontroller = require('../controller/auth.controller');
//ROUTER BANAYENGE TAKI HUM APNE API KE ENDPOINTS KO DEFINE KAR SKE
const router = express.Router();

router.post('/register', /* LOGIC API KA  */ authcontroller.register);

router.get('/test' , (req, res) => {
   console.log(req.cookies)
   res.status(200).json({
    message : 'Test API is working',
    cookies :req.cookies
   })
})

module.exports = router;
// EXPORT KARNA HAI ROUTER KO TAKI HUM APNE APP.JS ME USE KAR SKE
//bina export ke hum apne router ko app.js me use nhi kar skenge