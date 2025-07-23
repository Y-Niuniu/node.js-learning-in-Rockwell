const fs = require ('fs');
const server= require ('http').createServer();
server.on("request",(req, res)=>{
//  // Solution 1
//  fs.readFile("test-file.txt",(err, data) =>{
//   if (err) console.log(err);
   
//  res.end(data);
//  });
 
//  //solutio2
// const readable= fs.createReadStream('test-file.txt')
// readable.on('data',chunk=>{
//      res.write(chunk);
// })
// readable.on('end',()=>{res.end();})
// });

const readable=fs.createReadStream('test-file.txt');
readable.pipe(res);
});
server.listen(8000,'192.168.102.224',()=>{
    console.log('Litening...');
});
console.log('Server started on port 8000');