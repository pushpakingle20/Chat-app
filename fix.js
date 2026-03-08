
const fs = require('fs');
let c = fs.readFileSync('d:/Upzeix/realtime-chat/src/components/UsersList.jsx', 'utf8');
c = c.split("'online' },\n ],\n]").join("'online' },]");
fs.writeFileSync('d:/Upzeix/realtime-chat/src/components/UsersList.jsx', c);

