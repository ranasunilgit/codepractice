const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

async function connect(){
    try{
        await client.connect()
        console.log('mongoDB connected ')
        const db = client.db('pwc')
        const employees = db.collection("employees");
        const newEmployee = {
      name: "Aradhya Rana",
      age: 8,
      city: "Bangalore",
      salary: 500000
    };

    const result = await employees.insertOne(newEmployee);

    console.log("Employee inserted with ID:", result.insertedId);
        
    } 
    catch(err){
        console.log(err)
    }
    finally{
        console.log('i am a final close');
        await client.close()
    }
}
connect()