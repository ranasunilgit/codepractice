const express = require('express')

const app = express();
const port = 8000;

app.get('/test/:userId',(req,res)=>{
	console.log(req.params)
	const id = req.params.userId;
	res.send('Hello node js:-'+id)
})
app.get('/test/:userId/:postId/:action', (req, res) => {
  console.log(req.params);
  console.log(req.query)
  console.log(req.query.city)
  res.send(req.params);
  
});
app.listen(port,()=>{
	console.log('server running at'+ port)
})