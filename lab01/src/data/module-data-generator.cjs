const fs = require('fs');

const count = Number(process.argv[2]) || 10; // odczyt liczby obiektów, domyślnie 10
let names = [];

// Sprawdzenie czy plik module-data.js już istnieje
if (fs.existsSync('./src/module-data.js')) {
    console.log('module-data.js already exists. Skipping generation.');
    process.exit(0);
}

fs.readFile('./src/data/names.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    
    // podział łańcucha z imionami na wiersze
    names = data.split("\n").map(s => s.trim()).filter(n => n.length != 0);
    console.log('Available names:', names);
    
    let content = "export const people = [\n";
    
    // Przechowywanie użytych imion do generowania unikalnych emaili
    const nameCounter = {};
    
    for(let i = 0; i < count; i++) {
        // losowanie imienia z biblioteki imion
        const name = names[Math.floor(Math.random() * names.length)];
        
        // Zliczanie wystąpień imienia
        nameCounter[name] = (nameCounter[name] || 0) + 1;
        
        // Generowanie email na podstawie imienia
        const emailName = name.toLowerCase();
        const emailNumber = nameCounter[name] > 1 ? nameCounter[name] : '';
        const email = `${emailName}${emailNumber}@wsei.edu.pl`;
        
        // Generowanie losowej daty urodzin (lata 1990-2005)
        const year = 1990 + Math.floor(Math.random() * 16);
        const month = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
        const day = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');
        const birthDate = `${year}-${month}-${day}`;
        
        // Generowanie losowego numeru telefonu
        const phone = `${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}`;
        
        // Generowanie URL i photo
        const url = `https://example.com/profile/${emailName}${emailNumber}`;
        const photo = `https://i.pravatar.cc/150?img=${(i % 70) + 1}`;
        
        content += `{\n`;
        content += `    id: ${i + 1},\n`;
        content += `    name: "${name}",\n`;
        content += `    birthDate: "${birthDate}",\n`;
        content += `    email: "${email}",\n`;
        content += `    phone: "${phone}",\n`;
        content += `    url: "${url}",\n`;
        content += `    photo: "${photo}",\n`;
        content += `    rating: 0,\n`;
        content += `    checked: false\n`;
        content += `}${i < count - 1 ? ',' : ''}\n`;
    }
    
    content += "];\n";
    
    // zapis łańcucha do pliku w katalogu src
    fs.writeFile('./src/module-data.js', content, (err) => {
        if (err) {
           console.error(err);
           return;
        }
        console.log("module-data.js generated with " + count + " people");
    });
});
