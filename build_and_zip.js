const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver'); // We might not have archiver, so fallback to powershell for zipping

const projectRoot = __dirname;
const distPath = path.join(projectRoot, 'dist');
const zipPath = path.join(projectRoot, 'zip', 'PandaPlus_Final.zip');
const zipDir = path.join(projectRoot, 'zip');

console.log('--- STARTING BUILD AND ZIP PROCESS ---');

// 1. Clean dist
console.log('Cleaning dist...');
try {
    fs.rmSync(distPath, { recursive: true, force: true });
} catch (e) {}

// 2. Build
console.log('Running ng build...');
try {
    execSync('npx ng build', { stdio: 'inherit', cwd: projectRoot });
} catch (e) {
    console.error('Build failed:', e);
    process.exit(1);
}

// 3. Check files
if (!fs.existsSync(distPath)) {
    console.error('ERROR: dist folder does not exist after build!');
    process.exit(1);
}

const files = fs.readdirSync(distPath);
console.log('Build files:', files);

if (files.length === 0) {
    console.error('ERROR: dist folder is empty!');
    process.exit(1);
}

// 4. Ensure zip dir
if (!fs.existsSync(zipDir)) {
    fs.mkdirSync(zipDir, { recursive: true });
}

// 5. Zip using PowerShell (reliable on Windows without extra deps)
console.log(`Zipping to ${zipPath}...`);
try {
    // Delete existing zip
    if (fs.existsSync(zipPath)) {
        fs.unlinkSync(zipPath);
    }
    
    const psCommand = `Compress-Archive -Path "${distPath}\\*" -DestinationPath "${zipPath}" -Force`;
    execSync(`powershell -Command "${psCommand}"`, { stdio: 'inherit' });
    
    if (fs.existsSync(zipPath)) {
        const stats = fs.statSync(zipPath);
        console.log(`SUCCESS! Zip file created. Size: ${stats.size} bytes`);
        console.log(`Location: ${zipPath}`);
    } else {
        console.error('ERROR: Zip file was not created.');
    }

} catch (e) {
    console.error('Zip failed:', e);
}
console.log('--- DONE ---');


