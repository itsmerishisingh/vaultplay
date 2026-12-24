const s=require('../lib/store');
module.exports=(req,res)=>{try{
if(req.method==='GET')return res.status(200).json({playlists:s.listPlaylists()});
if(req.method==='POST')return res.status(201).json({playlist:s.addPlaylist((req.body||{}).name)});
res.status(405).json({error:'method not allowed'})}catch(e){res.status(400).json({error:e.message})}};