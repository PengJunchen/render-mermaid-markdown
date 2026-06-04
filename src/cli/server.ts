import express from 'express';
import { marked, Renderer } from 'marked';
import fs from 'fs';
import path from 'path';
import open from 'open';

const renderer = new Renderer();
const mermaidBlocks: { id: string; code: string }[] = [];

renderer.code = function(code: string, infostring?: string) {
  const lang = infostring?.split(' ')[0];
  if (lang && lang.toLowerCase() === 'mermaid') {
    const id = 'mermaid-' + mermaidBlocks.length;
    mermaidBlocks.push({ id, code: code.trim() });
    return `<div id="${id}" class="mermaid-container">Loading diagram...</div>`;
  }
  return `<pre><code>${code}</code></pre>`;
};

marked.setOptions({ renderer });

export async function serveMarkdown(filePath: string, port: number = 3000, openBrowser: boolean = true): Promise<void> {
  const absolutePath = path.resolve(filePath);
  
  if (!fs.existsSync(absolutePath)) {
    console.error(`Error: File not found - ${absolutePath}`);
    process.exit(1);
  }

  const app = express();

  app.get('/', (req, res) => {
    try {
      const markdownContent = fs.readFileSync(absolutePath, 'utf-8');
      const htmlContent = renderMarkdown(markdownContent);
      res.send(htmlContent);
    } catch (error) {
      res.status(500).send(`Error reading file: ${error}`);
    }
  });

  app.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log(`Markdown Mermaid Viewer is running at ${url}`);
    console.log(`Serving file: ${absolutePath}`);
    
    if (openBrowser) {
      open(url);
    }
  });
}

function renderMarkdown(content: string): string {
  // 重置 mermaid 块数组
  mermaidBlocks.length = 0;
  
  const htmlContent = marked(content);
  
  // 将 mermaid 块转换为 JSON 字符串，用于前端渲染
  const mermaidData = JSON.stringify(mermaidBlocks);
  
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown Mermaid Viewer</title>
  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs';
    const mermaidBlocks = ${mermaidData};
    
    document.addEventListener('DOMContentLoaded', async () => {
      mermaid.initialize({ 
        startOnLoad: false,
        theme: 'neutral',
        securityLevel: 'loose',
        mindmap: {
          useMaxWidth: true,
          padding: 15
        },
        themeVariables: {
          backgroundColor: '#ffffff',
          primaryColor: '#333333',
          primaryTextColor: '#333333',
          secondaryColor: '#666666',
          secondaryTextColor: '#666666',
          tertiaryColor: '#999999',
          tertiaryTextColor: '#999999',
          edgeColor: '#666666',
          nodeBorder: '#cccccc',
          mainBkg: '#ffffff',
          textBkg: '#ffffff',
          cardBorderColor: '#cccccc',
          titleColor: '#333333',
          noteBkgColor: '#f8f9fa',
          noteTextColor: '#333333',
          noteBorderColor: '#cccccc',
          lineColor: '#666666'
        }
      });
      
      for (let i = 0; i < mermaidBlocks.length; i++) {
        const block = mermaidBlocks[i];
        const container = document.getElementById(block.id);
        if (container) {
          try {
            const { svg } = await mermaid.render('mermaid-svg-' + i, block.code);
            container.innerHTML = svg;
          } catch (error) {
            console.error('Mermaid 渲染失败:', error);
            let errMsg = 'Unknown error';
            if (error) {
              if (typeof error === 'object' && 'message' in error) {
                errMsg = error.message;
              } else {
                errMsg = '' + error;
              }
            }
            container.innerHTML = '<div style="color: red; padding: 10px; border: 1px solid red; background: #fff;">Mermaid 渲染错误: ' + errMsg + '</div>';
          }
        }
      }
    });
  </script>
  <style>
    * { box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; 
      padding: 40px 20px; 
      max-width: 1000px; 
      margin: 0 auto; 
      background: #f8f9fa;
      line-height: 1.6;
    }
    .container { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.1); }
    pre { 
      background: #1e1e1e; 
      padding: 20px; 
      border-radius: 8px; 
      overflow-x: auto;
      margin: 16px 0;
    }
    code { 
      font-family: 'Fira Code', 'Consolas', 'Monaco', monospace; 
      font-size: 14px;
    }
    pre code { background: none; color: #d4d4d4; }
    table { 
      border-collapse: collapse; 
      width: 100%; 
      margin: 20px 0;
      border-radius: 8px;
      overflow: hidden;
    }
    th, td { 
      border: 1px solid #e0e0e0; 
      padding: 12px 16px; 
      text-align: left; 
    }
    th { 
      background: #f5f5f5; 
      font-weight: 600;
      border-bottom: 2px solid #ddd;
    }
    tr:hover { background: #fafafa; }
    blockquote { 
      border-left: 4px solid #007bff; 
      margin: 0; 
      padding: 12px 20px; 
      color: #666; 
      background: #f8f9fa;
      border-radius: 0 8px 8px 0;
    }
    img { 
      max-width: 100%; 
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    h1 { 
      border-bottom: 3px solid #007bff; 
      padding-bottom: 12px; 
      color: #1a1a1a;
    }
    h2 { 
      border-bottom: 2px solid #eee; 
      padding-bottom: 8px; 
      color: #2a2a2a;
      margin-top: 32px;
    }
    h3 { color: #333; margin-top: 24px; }
    h4, h5, h6 { color: #444; }
    a { color: #007bff; text-decoration: none; }
    a:hover { text-decoration: underline; }
    ul, ol { padding-left: 24px; }
    li { margin: 8px 0; }
    .mermaid-container { 
      max-width: 100%; 
      margin: 20px 0;
      display: flex;
      justify-content: center;
      background-color: #ffffff;
      padding: 16px;
      border-radius: 8px;
      border: 1px solid #e0e0e0;
    }
    .mermaid-container svg { max-width: 100%; height: auto; background-color: #ffffff; }
  </style>
</head>
<body>
  <div class="container">
    ${htmlContent}
  </div>
</body>
</html>`;
}
