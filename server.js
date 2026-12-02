const express = require("express");
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 10000;
const SECRET = process.env.ZALO_SECRET_TOKEN || "";
app.get("/", (_req,res)=>res.status(200).send("Khang Zalo webhook is running."));
app.post("/webhook",(req,res)=>{
  const supplied = req.get("X-Bot-Api-Secret-Token") || "";
  if (SECRET && supplied !== SECRET) return res.sendStatus(401);
  console.log("Zalo webhook update received:", JSON.stringify(req.body));
  return res.sendStatus(200);
});
app.listen(PORT,"0.0.0.0",()=>console.log("Webhook server listening on "+PORT));
