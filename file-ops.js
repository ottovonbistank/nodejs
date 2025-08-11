const fs = require('fs');

// Write "Hello Node" to welcome.txt
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('welcome.txt created with content.');

  // Read content from hello.txt
  fs.readFile('hello.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading hello.txt:', err.message);
    } else {
      console.log('Contents of hello.txt:', data);
    }
  });
});
