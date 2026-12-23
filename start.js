// Local shared prototype. Run with Node.js 18 or later.
const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const {randomUUID}=require('node:crypto');
const dir=process.env.AITUBE_DATA_DIR||path.join(__dirname,'data'), media=path.join(dir,'media');
fs.mkdirSync(media,{recursive:true});
const dbFile=path.join(dir,'catalog.json');
let db={videos:[],clients:{}};
if(fs.existsSync(dbFile))db=JSON.parse(fs.readFileSync(dbFile,'utf8'));
function save(){fs.writeFileSync(dbFile,JSON.stringify(db))}
const files={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/art.js':'art.js','/app.js':'app.js'};
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
function json(res,value,status=200){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(value))}
async function body(req){const chunks=[];for await(const chunk of req)chunks.push(chunk);return JSON.parse(Buffer.concat(chunks).toString('utf8'))}
http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost'),route=url.pathname;
    if(route==='/api/accounts'&&req.method==='POST'){
      const data=await body(req),name=String(data.name||'').trim(),client=String(data.client||'');
      if(name.length<2||name.length>32||!client)return json(res,{error:'Некорректное имя'},400);
      db.accounts ||= [];
      const key=name.toLocaleLowerCase('ru'),existing=db.accounts.find(a=>a.key===key);
      if(existing&&existing.client!==client)return json(res,{error:'Это имя уже занято'},409);
      if(!existing){db.accounts.push({key,name,client,created:new Date().toISOString()});save()}
      return json(res,{name,key});
    }
    if(route==='/api/community'&&req.method==='GET'){
      const except=url.searchParams.get('client');
      const votes=Object.entries(db.clients).filter(([id])=>id!==except).flatMap(([,v])=>Object.values(v.votes||{}));
      return json(res,{videos:db.videos,votes});
    }
    if(route==='/api/profile'&&req.method==='POST'){
      const data=await body(req);db.clients[data.client]={votes:data.votes||{},feedback:data.feedback||[]};save();return json(res,{ok:true});
    }
    if(route==='/api/feedback'&&req.method==='GET')return json(res,Object.values(db.clients).flatMap(v=>v.feedback||[]));
    if(route==='/api/comments'&&req.method==='GET')return json(res,(db.comments||{})[url.searchParams.get('video')]||[]);
    if(route==='/api/comments'&&req.method==='POST'){
      const data=await body(req);
      if(!data.video||!data.author||!data.text||data.text.length>2000)return json(res,{error:'Некорректный комментарий'},400);
      db.comments ||= {};
      const list=db.comments[String(data.video)] ||= [];
      const comment={id:randomUUID(),author:String(data.author).slice(0,32),text:String(data.text),date:new Date().toISOString()};
      list.unshift(comment);save();return json(res,comment);
    }
    if(route==='/api/videos'&&req.method==='POST'){
      const data=await body(req),id='u'+randomUUID(),file=path.join(media,id);
      fs.writeFileSync(file,Buffer.from(data.content,'base64'));
      const v={...data.meta,id,url:'/media/'+id,mime:data.mime||'video/mp4'};
      db.videos.unshift(v);save();return json(res,v);
    }
    if(route.startsWith('/media/')&&req.method==='GET'){
      const v=db.videos.find(v=>v.url===route);if(!v)return json(res,{error:'Not found'},404);
      const file=path.join(media,v.id),size=fs.statSync(file).size;
      const range=req.headers.range;
      if(range){
        const match=/^bytes=(\d+)-(\d*)$/.exec(range);
        if(match){
          const start=Number(match[1]),end=match[2]?Math.min(Number(match[2]),size-1):size-1;
          if(start>=size||end<start){res.writeHead(416);return res.end()}
          res.writeHead(206,{'Content-Type':v.mime,'Content-Range':'bytes '+start+'-'+end+'/'+size,'Accept-Ranges':'bytes','Content-Length':end-start+1});
          return fs.createReadStream(file,{start,end}).pipe(res);
        }
      }
      res.writeHead(200,{'Content-Type':v.mime,'Content-Length':size,'Accept-Ranges':'bytes'});return fs.createReadStream(file).pipe(res);
    }
    const file=files[route];if(!file)return json(res,{error:'Not found'},404);
    res.writeHead(200,{'Content-Type':types[path.extname(file)]});fs.createReadStream(path.join(__dirname,file)).pipe(res);
  }catch{if(!res.headersSent)json(res,{error:'Не удалось обработать запрос'},500);else res.end()}
}).listen(Number(process.env.PORT)||4173,process.env.PORT?'0.0.0.0':'127.0.0.1',()=>console.log('AITube: http://127.0.0.1:'+(process.env.PORT||4173)));
