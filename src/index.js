const express = require('express');
const app = express();

app.listen(process.env.PORT,()=>{
    console.log("Server is runnign at Port 3000");
})