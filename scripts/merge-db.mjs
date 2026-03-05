import {readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');

const collections = {
  subastas: 'subastas.json',
  familias: 'familias.json',
  productos: 'productos.json',
  preciosubasta: 'preciosubasta.json',
};

async function readJsonArray(filePath, collectionName) {
  const content = await readFile(filePath, 'utf-8');
  const parsed = JSON.parse(content);

  if (!Array.isArray(parsed)) {
    throw new Error(`El archivo de ${collectionName} debe contener un array JSON`);
  }

  return parsed;
}

async function mergeDataFiles() {
  const result = {};

  for (const [collectionName, fileName] of Object.entries(collections)) {
    const filePath = path.join(dataDir, fileName);
    result[collectionName] = await readJsonArray(filePath, collectionName);
  }

  const outputPath = path.join(rootDir, 'db.json');
  await writeFile(outputPath, `${JSON.stringify(result, null, 2)}\n`, 'utf-8');

  console.log(`db.json generado en ${outputPath}`);
  console.log(
    `Colecciones: ${Object.entries(result)
      .map(([key, value]) => `${key}(${value.length})`)
      .join(', ')}`,
  );
}

mergeDataFiles().catch((error) => {
  console.error('Error fusionando archivos JSON:', error.message);
  process.exit(1);
});
