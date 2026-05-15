#!/usr/bin/env node

import { Command } from 'commander';
import { serveMarkdown } from './server';
import * as path from 'path';
import * as fs from 'fs';

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '../package.json'), 'utf-8'));
const version = pkg.version;

const program = new Command();

program
  .name('mmv')
  .description('Markdown Mermaid Viewer - Preview markdown files with mermaid flowchart support')
  .version(version);

program
  .command('serve <file>')
  .description('Start a local server to preview markdown file')
  .option('-p, --port <number>', 'Port number', '3000')
  .option('-o, --open', 'Open browser automatically', false)
  .action(async (file: string, options: { port: string; open: boolean }) => {
    await serveMarkdown(file, parseInt(options.port), options.open);
  });

program
  .command('preview <file>')
  .description('Preview markdown file (alias for serve)')
  .option('-p, --port <number>', 'Port number', '3000')
  .option('-o, --open', 'Open browser automatically', true)
  .action(async (file: string, options: { port: string; open: boolean }) => {
    await serveMarkdown(file, parseInt(options.port), options.open);
  });

program.parse();
