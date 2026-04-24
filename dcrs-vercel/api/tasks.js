let taska=[];
 export default function handler(req, res){
    if(req.method==="POST"){
        const{type,location}=JSON.parse(req.body);
         tasks.push({
            id:Date.now(),
            type,
            location,
            status:"pending"
         });
         res.status(200).json({message:"added"});
    }
    if(req.method=="GET"){
        res.status(200).json(tasks);
    } 
 }