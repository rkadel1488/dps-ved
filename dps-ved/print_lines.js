const fs = require('fs');
const lintResults = JSON.parse(fs.readFileSync('lint_results.json', 'utf8'));

for (const result of lintResults) {
    let content = null;
    
    for (const msg of result.messages) {
        if (msg.ruleId === 'react/no-unescaped-entities') {
            if (!content) content = fs.readFileSync(result.filePath, 'utf8').split('\n');
            const lineIdx = msg.line - 1;
            console.log(`${result.filePath}:${msg.line}`);
            console.log(content[lineIdx]);
        }
    }
}
