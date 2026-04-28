const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const usermodel = require('../db/models/datamode');

router.post('/createpost', async (req, res) => {
      const token = req.cookies.token; //TOKEN KO COOKIES ME SE READ KARNE KA LOGIC LIKHENGE TAKI USER KO AUTHENTICATE KAR SKE KI WO LOGIN HAI YA NHI
      if (token) {
        try {
             jwt.verify(token , process.env.JWT_SECRET) //TOKEN KO VERIFY KARNE KA LOGIC LIKHENGE TAKI DEKHE KI TOKEN VALID HAI YA NHI , AGR TOKEN VALID HAI TO POST CREATE KAR SKE
      }catch(err){
        return res.status(409).json({
            message : 'Invalid token'
        })
      }
      



    res.status(201).json({
        message: 'Post created successfully',
       
    });

      } 
      else {
        res.status(401).json({
            message : 'Unauthorized'
        })
      }
    )
    
module.exports = router;