const test=require('node:test'),assert=require('node:assert'),s=require('../lib/store');
test('add and list video',()=>{const v=s.addVideo({title:'My clip'});assert.ok(v.id);assert.ok(s.listVideos().length>=1)});
test('title required',()=>assert.throws(()=>s.addVideo({})));
test('playlist create',()=>{const p=s.addPlaylist('Family');assert.equal(p.name,'Family')});
test('delete video',()=>{const v=s.addVideo({title:'Temp'});assert.equal(s.deleteVideo(v.id),true);assert.equal(s.getVideo(v.id),null)});
test('health',()=>assert.equal(s.health().ok,true));