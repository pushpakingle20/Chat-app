const fs = require('fs');
let c = fs.readFileSync('./src/components/UsersList.jsx', 'utf8');
c = c.replace(/status: 'online' },\n },\n]/g, "status: 'online' },]");
fs.writeFileSync('./src/components/UsersList.jsx', c);
console.log('Fixed!');
