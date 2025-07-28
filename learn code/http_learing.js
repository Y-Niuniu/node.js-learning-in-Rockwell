const fs = require('fs');
const http = require('http');
const url = require('url');
const slugify = require('slugify');
const replaceTemplate = require('../1-node-farm/final/modules/replaceTemplate.js');
//////////////////////////
//SEVER blocking way
// const sever = http.createServer((req, res) => {

//     const pathName = req.url;

//     if (pathName === '/' || pathName === '/overview') {

//         res.end('This is the OVERVIEW');
//     } else if (pathName === '/product') {
//         res.end('This is the PRODUCT');
//     } else if (pathName === '/api') {
//         fs.readFile(`${__dirname}/1-node-farm/starter/dev-data/data.json`, 'utf-8', (err, data) => {
//             const productdata = JSON.parse(data)
//             res.writeHead(200, {
//                 'Content-Type': 'application/json'});

//              res.end(data);
//         });

//     } else {
//         res.writeHead(404, {
//             'Content-Type': 'text/html'

//         });

//         res.end('<h1>PAGE NOT FOUND</h1>');
//     }


// });

// sever.listen(8000, '192.168.102.224', () => {
//     console.log('listen to request on port 8000');
// });

//non-blocking way
module.exports = (temp, product) => {
    if (!product.organic) output = output.replace(/{%NOT_ORGANIC%}/g, 'not-organic');
    return output;
}
const tempOverview = fs.readFileSync(`${__dirname}/../1-node-farm/final/templates/template-overview.html`, 'utf-8');
const tempCard = fs.readFileSync(`${__dirname}/../1-node-farm/final/templates/template-card.html`, 'utf-8');
const tempProduct = fs.readFileSync(`${__dirname}/../1-node-farm/final/templates/template-product.html`, 'utf-8');
const data = fs.readFileSync(`${__dirname}/../1-node-farm/final/dev-data/data.json`, 'utf-8');
const dataobj = JSON.parse(data)
const slugs = dataobj.map(el => slugify(el.productName, { lower: true }));
console.log(slugs);
console.log(slugify('Fresh Avocados', {lowervase:true}));
const sever = http.createServer((req, res) => {
    
  const {query,pathname} =url.parse(req.url,true);
    
    

    if (pathname === '/' || pathname === '/overview') {
        
        res.writeHead(200, { 'Content-Type': 'text/html' });
        const cardsHtml = dataobj.map(el => replaceTemplate(tempCard, el)).join('');;
        const output = tempOverview.replace(/{%PRODUCT_CARDS%}/g, cardsHtml);
        res.end(output);

    } else if (pathname === '/product') {
       
        res.writeHead(200, { 'Content-Type': 'text/html' });
        const product = dataobj[query.id];
        const output = replaceTemplate(tempProduct, product);
        res.end(output);
    } else if (pathname === '/api') {


        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(data);

    } else {
        res.writeHead(404, {
            'Content-Type': 'text/html'

        });

        res.end('<h1>PAGE NOT FOUND</h1>');
    }


});

sever.listen(8000, '192.168.102.224', () => {
    console.log('listen to request on port 8000');
});
