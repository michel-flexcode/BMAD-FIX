#!/usr/bin/env node
/**
 * bmad-gen-agents.js
 * 
 * Post-install script for BMad Method v6.x
 * Generates .github/agents/*.agent.md files from _bmad/_config/agent-manifest.csv
 * so agents appear in the GitHub Copilot agent dropdown.
 *
 * Usage:
 *   node bmad-gen-agents.js
 *
 * Run this once after: npx bmad-method install
 */

const fs = require('fs');
const path = require('path');

const MANIFEST = path.join('_bmad', '_config', 'agent-manifest.csv');
const AGENTS_DIR = path.join('.github', 'agents');
const SKILLS_DIR = path.join('.github', 'skills');

// Minimal CSV parser (handles quoted fields with commas inside)
function parseCSV(content) {
  const lines = content.trim().split('\n');
  const headers = parseLine(lines[0]);
  return lines.slice(1).map(line => {
    const values = parseLine(line);
    return headers.reduce((obj, h, i) => {
      obj[h] = values[i] || '';
      return obj;
    }, {});
  });
}

function parseLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (c === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += c;
    }
  }
  fields.push(current.trim());
  return fields;
}

// Find the SKILL.md path for an agent
function findSkillPath(agentName) {
  const skillDir = path.join(SKILLS_DIR, agentName);
  if (fs.existsSync(path.join(skillDir, 'SKILL.md'))) {
    return `{project-root}/.github/skills/${agentName}/SKILL.md`;
  }
  return null;
}

// Determine tools based on agent type
function getTools(agentName) {
  if (agentName.includes('dev') || agentName.includes('tea')) {
    return "['read', 'edit', 'search', 'run_in_terminal']";
  }
  return "['read', 'edit', 'search']";
}

function generateAgentFile(agent) {
  const skillPath = findSkillPath(agent.name);
  if (!skillPath) {
    console.warn(`  ⚠ No SKILL.md found for ${agent.name} — skipping`);
    return null;
  }

  const displayName = agent.displayName || agent.name;
  const title = agent.title || '';
  const capabilities = agent.capabilities || '';
  const description = `${displayName} — ${title}: ${capabilities}`.replace(/\s+/g, ' ').trim();

  return `---
description: '${description}'
tools: ${getTools(agent.name)}
---

Read fully and follow:

You must fully embody this agent's persona and follow all activation instructions exactly as specified.

<agent-activation CRITICAL="TRUE">
1. LOAD the FULL skill file from ${skillPath}
2. READ its entire contents - this contains the complete agent persona and instructions
3. FOLLOW every step in the activation section precisely
4. DISPLAY the welcome/greeting as instructed
5. PRESENT the menu of available workflows
6. WAIT for user input before proceeding
</agent-activation>
`;
}

// Main
if (!fs.existsSync(MANIFEST)) {
  console.error(`Error: ${MANIFEST} not found. Run "npx bmad-method install" first.`);
  process.exit(1);
}

fs.mkdirSync(AGENTS_DIR, { recursive: true });

const content = fs.readFileSync(MANIFEST, 'utf8');
const agents = parseCSV(content);

let created = 0;
let skipped = 0;

console.log(`\nBMad Agent Generator`);
console.log(`====================`);
console.log(`Reading: ${MANIFEST}`);
console.log(`Output:  ${AGENTS_DIR}\n`);

for (const agent of agents) {
  if (!agent.name || !agent.name.startsWith('bmad-')) continue;

  const fileContent = generateAgentFile(agent);
  if (!fileContent) {
    skipped++;
    continue;
  }

  const outFile = path.join(AGENTS_DIR, `${agent.name}.agent.md`);
  fs.writeFileSync(outFile, fileContent);
  console.log(`  ✓ ${agent.name} (${agent.displayName})`);
  created++;
}

console.log(`\nDone: ${created} agents created, ${skipped} skipped.`);
console.log(`Reload VS Code to see agents in the GitHub Copilot dropdown.\n`);
