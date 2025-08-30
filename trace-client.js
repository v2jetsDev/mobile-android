// trace-client.js
const madge = require('madge');
const path = require('path');

(async () => {
  const entryFile = path.resolve(__dirname, 'index.js'); // or index.js if that's your entry
  const targetModule = path.resolve(__dirname, 'src/repo/Client.ts'); // Adjust if .tsx

  try {
    const result = await madge(entryFile, {
      baseDir: __dirname,
      fileExtensions: ['ts', 'tsx', 'js', 'jsx'],
      alias: {
        // Same as your babel/tsconfig alias
        models: './src/models',
        config: './src/config',
        utils: './src/utils',
        repo: './src/repo',
        // Add all aliases you use
      },
      tsConfig: path.resolve(__dirname, 'tsconfig.json'),
    });

    const chain = result.depends(targetModule);
    if (!chain.length) {
      console.log(`No imports found for ${targetModule}`);
    } else {
      console.log(`\nImport chain to ${targetModule}:\n`);
      chain.forEach(file => console.log(file));
    }
  } catch (err) {
    console.error(err);
  }
})();
