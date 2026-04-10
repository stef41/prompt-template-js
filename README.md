# prompt-template-js
Safe prompt templating with injection guards.
## Installation
```bash
npm install prompt-template-js
```
## Usage
```js
const { PromptTemplate } = require('prompt-template-js');
const t = new PromptTemplate('Hello {{name}}, you are a {{role}}');
t.render({ name: 'Alice', role: 'helper' });
```
## License
MIT
