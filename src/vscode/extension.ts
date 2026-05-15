import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export function activate(context: vscode.ExtensionContext) {
  console.log('Render Mermaid Markdown extension activated');
  
  let disposable = vscode.commands.registerCommand('render-mermaid-markdown.preview', async (uri: vscode.Uri | undefined) => {
    console.log('Command render-mermaid-markdown.preview triggered');
    try {
      let document: vscode.TextDocument | undefined;
      let activeEditor = vscode.window.activeTextEditor;
      
      if (uri) {
        console.log(`Opening document from URI: ${uri.fsPath}`);
        document = await vscode.workspace.openTextDocument(uri);
      } else if (activeEditor) {
        console.log('Using active editor document');
        document = activeEditor.document;
      }
      
      if (!document) {
        vscode.window.showErrorMessage('No markdown file selected or open');
        return;
      }

      if (document.languageId !== 'markdown' && !document.fileName.endsWith('.md')) {
        vscode.window.showErrorMessage('Selected file is not a markdown file');
        return;
      }

      const markdownContent = document.getText();
      console.log(`Rendering markdown content, length: ${markdownContent.length}`);
      renderMarkdown(markdownContent, document.fileName);
      
    } catch (error) {
      console.error(`Preview error: ${error}`);
      vscode.window.showErrorMessage(`Preview failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {
  console.log('Render Mermaid Markdown extension deactivated');
}

function renderMarkdown(markdownContent: string, fileName: string) {
  const panel = vscode.window.createWebviewPanel(
    'markdownMermaidPreview',
    `Preview: ${path.basename(fileName)}`,
    vscode.ViewColumn.Beside,
    {
      enableScripts: true,
      localResourceRoots: []
    }
  );

  panel.webview.html = getWebviewContent(markdownContent);
}

function getWebviewContent(markdownContent: string): string {
  const templatePath = path.join(__dirname, '../template.html');
  const template = fs.readFileSync(templatePath, 'utf-8');
  const escapedContent = JSON.stringify(markdownContent);
  return template.replace('__MARKDOWN_CONTENT__', escapedContent);
}