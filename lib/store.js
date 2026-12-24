const videos=new Map(),playlists=new Map();let seq=1;
function addVideo(v){if(!v||!v.title)throw new Error('title required');const id=v.id||('v'+seq++);const rec={id,title:String(v.title).slice(0,120),playlist:v.playlist||'',size:+v.size||0,created:Date.now()};videos.set(id,rec);return rec}
function listVideos(){return[...videos.values()]}
function getVideo(id){return videos.get(id)||null}
function deleteVideo(id){return videos.delete(id)}
function addPlaylist(name){if(!name)throw new Error('name required');const p={id:'p'+seq++,name:String(name).slice(0,80),videoIds:[]};playlists.set(p.id,p);return p}
function listPlaylists(){return[...playlists.values()]}
function health(){return{ok:true,videos:videos.size,playlists:playlists.size,storage:'demo in-memory metadata; files stay on user device'}}
module.exports={addVideo,listVideos,getVideo,deleteVideo,addPlaylist,listPlaylists,health};