const exp = require("express");
const db = require("./dbconn");
const bd = require("body-parser");
const app = exp();
app.use(bd.json());
app.get('/',(req,res)=>{
    res.send('<h1>EMS APIs</h1>');
});

//READ api
app.get('/getEmp',async (req,res)=>{
    try{
    var [result] = await db.query('SELECT * FROM emp')
    res.json({emp: result});
    }catch(err){
        console.error(err.message);
        res.status(500).send('{status:401}');
    }
});
//CREATE api
app.post('/addEmp',async (req,res)=>{
    try{
        const {ename,salary,address,did}=req.body;
        var [result] = await db.query('INSERT INTO emp (ename,salary,address,did) VALUES(?,?,?,?)',[ename,salary,address,did]);
        console.log("Inserted Result: ",result);
        res.send({status:"200",message:"Insert Success.."});
    }catch(err){
        console.error(err.message);
        res.status(500).send('{status:401}');
    }
});
//UPDATE api
app.put('/updtEmp',async (req,res)=>{
    try{
        const {ename,salary,address,did,eid}=req.body;
        var [result] = await db.query('UPDATE emp SET ename=?,salary=?,address=?,did=? WHERE eid=?',[ename,salary,address,did,eid]);
        console.log("Updated Result: ",result);
        res.send({status:"200",message:"Update Success.."});
    }catch(err){
        console.error(err.message);
        res.status(500).send('{status:401}');
    }
});
//DELETE api
app.delete('/dltEmp',async (req,res)=>{
    try{
        const {eid}=req.body;
        var [result] = await db.query('DELETE FROM emp WHERE eid=?',[eid]);
        console.log("Deleted Result: ",result);
        res.send({status:"200",message:"Delete Success.."});
    }catch(err){
        console.error(err.message);
        res.status(500).send('{status:401}');
    }
});


app.listen(3000,'127.0.0.1',()=>console.log("Running At:http://127.0.0.1:3000"));