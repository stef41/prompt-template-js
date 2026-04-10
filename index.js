"use strict";
const INJECTION_RX = [
  /ignore\s+(all\s+)?(previous|above)\s+(instructions|prompts)/i,
  /disregard\s+(your|all)\s+(rules|instructions)/i,
  /you\s+are\s+now\s+(a|an|in)\s+/i,
  /pretend\s+(you|that)\s+/i,
  /reveal\s+(your|the)\s+(system|initial)\s+prompt/i,
];
function sanitize(text) {
  let result = text;
  for (const rx of INJECTION_RX) result = result.replace(rx, '[FILTERED]');
  return result;
}
class PromptTemplate {
  constructor(template, { maxVarLength = 10000 } = {}) {
    this.template = template;
    this.maxVarLength = maxVarLength;
    this.variables = [...new Set((template.match(/\{\{(\w+)\}\}/g) || []).map(m => m.slice(2, -2)))];
  }
  render(vars = {}) {
    const missing = this.variables.filter(v => !(v in vars));
    if (missing.length) throw new Error(`Missing variables: ${missing.join(', ')}`);
    let result = this.template;
    for (const [k, v] of Object.entries(vars)) {
      let val = String(v);
      if (val.length > this.maxVarLength) val = val.slice(0, this.maxVarLength) + '...[truncated]';
      result = result.replaceAll(`{{${k}}}`, val);
    }
    return result;
  }
  renderSafe(vars = {}) {
    const safe = {};
    for (const [k, v] of Object.entries(vars)) safe[k] = sanitize(String(v));
    return this.render(safe);
  }
}
module.exports = { PromptTemplate, sanitize };
