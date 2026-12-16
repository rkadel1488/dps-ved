const fs = require('fs');
const lintResults = JSON.parse(fs.readFileSync('lint_results.json', 'utf8'));

for (const result of lintResults) {
    let content = null;
    let fileModified = false;
    
    for (const msg of result.messages) {
        if (msg.ruleId === 'react/no-unescaped-entities') {
            if (!content) content = fs.readFileSync(result.filePath, 'utf8').split('\n');
            const lineIdx = msg.line - 1;
            // Restore all &apos; to ' on the affected lines
            if (content[lineIdx].includes('&apos;')) {
                content[lineIdx] = content[lineIdx].replace(/&apos;/g, "'");
                
                // Now safely replace known patterns
                content[lineIdx] = content[lineIdx].replace(/Student's/g, "Student&apos;s");
                content[lineIdx] = content[lineIdx].replace(/Father's/g, "Father&apos;s");
                content[lineIdx] = content[lineIdx].replace(/Mother's/g, "Mother&apos;s");
                content[lineIdx] = content[lineIdx].replace(/Guardian's/g, "Guardian&apos;s");
                fileModified = true;
            }
        }
    }

    if (fileModified) {
        fs.writeFileSync(result.filePath, content.join('\n'), 'utf8');
        console.log(`Restored and safely replaced in: ${result.filePath}`);
    }
}
