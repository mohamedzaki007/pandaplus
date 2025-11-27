const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const sourceDir = path.join(__dirname, 'dist');
const destFile = path.join(require('os').homedir(), 'Desktop', 'PandaPlus_Final.zip');

try {
  console.log('Starting zip process...');
  // Using PowerShell via Node to ensure command execution
  execSync(`powershell -Command "Compress-Archive -Path '${sourceDir}\\*' -DestinationPath '${destFile}' -Force"`);
  
  if (fs.existsSync(destFile)) {
    console.log(`SUCCESS: Zip file created at: ${destFile}`);
  } else {
    console.error('ERROR: File was not created.');
  }
} catch (error) {
  console.error('An error occurred:', error);
}


