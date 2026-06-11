const fs = require('fs');

const srcDir = 'c:/Users/gader/OneDrive/Documents/Main-Site/boilerplate-web-app/src/pages';

const walkSync = function(dir, filelist) {
  let files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    if (fs.statSync(dir + '/' + file).isDirectory()) {
      filelist = walkSync(dir + '/' + file, filelist);
    } else if (file.endsWith('.jsx')) {
      filelist.push(dir + '/' + file);
    }
  });
  return filelist;
};

const allFiles = walkSync(srcDir);

const oldPattern1 = "className={`col-start-1 row-start-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${hovered || copied ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'} whitespace-nowrap`}";
const newPattern1 = "className={`col-start-1 row-start-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'} ${hovered && !copied ? 'sm:opacity-0 sm:-translate-y-3' : ''} whitespace-nowrap`}";

const oldPattern2 = "className={`col-start-1 row-start-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${(hovered && !copied) ? 'opacity-100 translate-y-0' : copied ? 'opacity-0 -translate-y-3' : 'opacity-0 translate-y-3'} whitespace-nowrap`}";
const newPattern2 = "className={`col-start-1 row-start-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${copied ? 'opacity-0 -translate-y-3' : 'opacity-0 translate-y-3'} ${hovered && !copied ? 'sm:opacity-100 sm:translate-y-0' : ''} whitespace-nowrap hidden sm:block`}";

let totalReplaced = 0;

allFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes(oldPattern1) || content.includes(oldPattern2)) {
    content = content.replace(oldPattern1, newPattern1);
    content = content.replace(oldPattern2, newPattern2);
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
    totalReplaced++;
  }
});

console.log(`Updated ${totalReplaced} files.`);
