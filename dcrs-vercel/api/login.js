export default function handler(req, res){
    const{email}=JSON.parse(req.body);

    res.status(200).json({
        role:email.includes("admin")?
"admin":"agency"
    })
}