var path = require('path'),
  fs = require('fs');

async function fromDir(startPath, filter) {
  //console.log('Starting from dir '+startPath+'/');

  if (!fs.existsSync(startPath)) {
    console.log('no dir ', startPath);
    return;
  }

  var files = fs.readdirSync(startPath);
  for (var i = 0; i < files.length; i++) {
    var filename = path.join(startPath, files[i]);
    var stat = fs.lstatSync(filename);
    if (stat.isDirectory()) {
      fromDir(filename, filter); //recurse
    } else if (filename.includes(filter)) {
      console.log(i);
      const a = fs.readFileSync('../src/' + filename, 'utf8');
      fs.writeFileSync(
        './messages/messages' +
          Math.floor(Math.random() * i * new Date().getTime()) +
          '.ts',
        a,
      );
    }
  }
}

fromDir('../src', 'messages.ts');
