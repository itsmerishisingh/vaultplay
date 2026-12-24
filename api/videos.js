const s=require('../lib/store');
module.exports=(req,res)=>{try{
if(req.method==='GET'){const id=req.query&&req.query.id;return res.status(200).json(id?{video:s.getVideo(id)}:{videos:s.listVideos()})}
if(req.method==='POST')return res.status(201).json({video:s.addVideo(req.body||{})});
if(req.method==='DELETE')return res.status(200).json({deleted:s.deleteVideo(req.query.id)});
res.status(405).json({error:'method not allowed'})}catch(e){res.status(400).json({error:e.message})}};