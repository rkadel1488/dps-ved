const fs = require('fs');

const lintResults = JSON.parse(fs.readFileSync('lint_results.json', 'utf8'));
const filesToFix = new Map();
const setStateIssues = [];

for (const result of lintResults) {
    let content = null;
    let fileModified = false;
    
    // Sort messages in reverse so string replacement line/col doesn't shift for earlier errors on the same line
    const messages = result.messages.sort((a, b) => {
        if (a.line !== b.line) return b.line - a.line;
        return b.column - a.column;
    });

    for (const msg of messages) {
        if (msg.ruleId === 'react/no-unescaped-entities') {
            if (!content) content = fs.readFileSync(result.filePath, 'utf8').split('\n');
            const lineIdx = msg.line - 1;
            // A simple fix for '
            content[lineIdx] = content[lineIdx].replace(/'/g, '&apos;');
            fileModified = true;
        } else if (msg.ruleId === 'react-hooks/set-state-in-effect') {
            setStateIssues.push({
                file: result.filePath.split('/').pop(),
                line: msg.line,
                col: msg.column,
                source: msg.source || ''
            });
        }
    }

    if (fileModified) {
        fs.writeFileSync(result.filePath, content.join('\n'), 'utf8');
        console.log(`Fixed unescaped entities in: ${result.filePath}`);
    }
}

console.log("\nSet State in Effect Issues:");
setStateIssues.forEach(i => console.log(`${i.file}:${i.line} - ${i.source.trim()}`));
