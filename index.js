// import  json server
const JSONserver= require('json-server')
//create server for running json file 
const RBuilderserver= JSONserver.create()
//create middleware
const middilware=JSONserver.defaults()
//import db.json file
const router=JSONserver.router("db.json")
//define port to run the server
const PORT=3000 || process.env.PORT
//use middleware
RBuilderserver.use(middilware)
//use router
RBuilderserver.use(router)
//tell server to listen client request
RBuilderserver.listen(PORT,()=>{
    console.log(`tabletrack started at port  ${PORT}`);
    
})
