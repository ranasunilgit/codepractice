const cluster = require('cluster');
const os = require('os');   
const numCPUs = os.cpus().length;

console.log(`Number of CPUs is ${numCPUs}`);

if (cluster.isMaster) {
  console.log(`Master ${process.pid} is running`);
    // Fork workers.
    for (let i = 0; i < numCPUs; i++) { 
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`worker ${worker.process.pid} died`);
    });
} else {
 // require('./index.js');
 const app = require('express')();
 const port = 3002;
    app.get('/', (req, res) => {
        res.send(`Hello World kk ${port}-${process.pid }`);
    });

    app.listen(port, () => {
        console.log(`Example app listening at http://localhost:${port}-${process.pid }`);
    });
}
