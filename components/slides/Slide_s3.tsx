import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- **1st‑party Generator**: Auto‑creates \`llms.txt\` at build/deploy, syncs \`robots.txt\`, emits headers/meta, and is environment‑aware
- **Addons for compliance + monetization**: AI Crawler Monitor, Edge/WAF Rules Pack, Provenance Injector (C2PA), Licensing Broker, Compliance Scanner
- **Policy‑as‑code workflow**: Commit \`policy.yml\`; generator produces \`llms.txt\`, synchronized \`robots.txt\`, and an AI sitemap with license annotations
- **Business outcomes**: Faster compliance, auditable policies, and partner‑ready licensing endpoints

\`\`\`yaml
# policy.yml (repo)
default:
  train: disallow
  inference: allow
  attribution: required
contact: mailto:ai-licensing@example.com
user_agents:
  - agent: GPTBot
    train: disallow
    inference: allow
  - agent: ClaudeBot
    train: disallow
    inference: allow
\`\`\`

\`\`\`yaml
# Generated llms.txt (deploy)
version: 0.1
scope: site
policies:
  default:
    train: disallow
    inference: allow
    attribution: required
    contact: mailto:ai-licensing@example.com
  user_agents:
    - agent: GPTBot
      inference: allow
    - agent: ClaudeBot
      inference: allow
sitemaps:
  - https://example.com/ai-sitemap.xml
\`\`\`

\`\`\`mermaid
flowchart LR
Dev["Developer"] --> P["policy.yml (policy-as-code)"]
P --> G["LLMs.txt Generator (build/deploy)"]
G --> L["llms.txt"]
G --> R["robots.txt (AI agents mirrored)"]
G --> H["Headers 'X-Robots-Tag' + 'rel=ai-policy'"]
G --> S["AI Sitemap"]
L --> A["Addons"]
R --> A
H --> A
S --> A
A --> M["AI Crawler Monitor"]
A --> W["Edge/WAF Rules"]
A --> C["Provenance Injector (C2PA)"]
A --> B["Licensing Broker"]
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>Proposed App Platform Feature: Generator + Addons for Compliance and Monetization</h1>
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          code({node, inline, className, children, ...props}: any) {
            const match = /language-(\w+)/.exec(className || '');
            const language = match ? match[1] : '';
            
            // Handle inline code
            if (inline) {
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            }
            
            // Handle mermaid diagrams
            if (language === 'mermaid') {
              return (
                <Mermaid chart={String(children).replace(/\n$/, '')} />
              );
            }
            
            // Handle code blocks with syntax highlighting
            if (language) {
              return (
                <SyntaxHighlighter
                  language={language}
                  style={atomDark}
                  showLineNumbers={true}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              );
            }
            
            // Default code block without highlighting
            return (
              <pre>
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            );
          }
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}