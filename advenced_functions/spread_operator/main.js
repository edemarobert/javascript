function getFile(url, name, mime) {
    console.log(`url: ${url}, name: ${name}, mime: ${mime}`);
}
let parameters = ['https://localhost/files', 'test.json', 'application/json'];
getFile(...parameters); 
let parameters_1 = {name: 'test.json', url: 'https://localhost/files', mime: 'application/json'};
getFile(parameters_1); 
getFile({mime: 'image/jpeg', url: 'http://test.com/rest', name: 'id.jpg'}); 
