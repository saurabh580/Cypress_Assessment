require('dotenv').config();
import { writeFileSync } from 'fs';
const envArg = process.env.ENV || 'production';

const envMap = {
  local: process.env.LOCAL_URL,
  staging: process.env.STAGING_URL,
  production: process.env.PRODUCTION_URL
};

const baseUrl = envMap[envArg] || envMap['production'];

export const e2e = {
  baseUrl,
  setupNodeEvents(on, config) {
    // Custom task to write CSV files (Node side)
    on('task', {
      writeCSV({ filename, content }) {
        writeFileSync(filename, content);
        return null; 
      }
    });
  }
};
