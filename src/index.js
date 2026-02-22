const express = require('express');
const app = express();
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const main = require('./config/db');
const cookieparser =  require('cookie-parser');

app.use(express.json());
app.use(cookieparser());

main()
.then(()=>{
    app.listen(process.env.PORT,()=>{
    console.log("Server is running at Port " + process.env.PORT);
})
})
.catch((err)=>{
console.log("error occur in connecting database "+err);
})