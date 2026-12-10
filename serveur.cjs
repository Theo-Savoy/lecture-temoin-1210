const http=require("node:http"),fs=require("node:fs");
const docs=new Map([["/",[fs.readFileSync("index.html"),"text/html"]],["/robots.txt",[fs.readFileSync("robots.txt"),"text/plain"]]]);
http.createServer((req,res)=>{
 const doc=docs.get(new URL(req.url,"http://local").pathname);
 if(!doc||!["GET","HEAD"].includes(req.method)){res.writeHead(404);res.end();return;}
 const [body,type]=doc;
 res.writeHead(200,{"Content-Type":type+"; charset=utf-8","Content-Length":body.length,"Cache-Control":"public, max-age=60"});
 res.end(req.method==="HEAD"?undefined:body);
}).listen(Number(process.env.PORT)||8080,"0.0.0.0");