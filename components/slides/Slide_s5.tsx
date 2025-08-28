import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- **Roadmap**: *MVP* generator (llms.txt + robots.txt sync, AI sitemap), *Beta* validation & env-aware policies, *GA* Edge/WAF rules, telemetry, and APIs
- **Validation**: CI linter, per-PR diffs, known AI agent registry updates, staging vs prod policy checks
- **Partner integrations**: Licensing Broker, Compliance Scanner, CMS Connectors for per-page policies and attribution
- **Call to action**: Join the beta, contribute to the agent registry, propose partner addons
\`\`\`yaml
# policy.yml (policy-as-code)
llms:
  version: 0.1
  default:
    train: false
    inference: true
    commercial_use: false
    attribution: required
  user_agents:
    - agent: GPTBot
      train: false
      inference: true
    - agent: CCBot
      crawl: false
      train: false
  paths:
    - path: /docs/**
      inference: true
      train: false
\`\`\`
\`\`\`bash
# CI steps
app-platform llms generate --from policy.yml
app-platform llms validate --strict --env=staging
app-platform llms diff --from staging --to prod
\`\`\`
\`\`\`mermaid
flowchart LR
Dev["Dev sets policy.yml"] --> Gen["LLMs.txt Generator (build/deploy)"]
Gen --> Artifacts["llms.txt + robots.txt + AI sitemap + headers"]
Artifacts --> Val["Validation & CI Linter"]
Val --> Edge["Edge/WAF Rules"]
Edge --> Mon["AI Crawler Monitor"]
Mon --> Partners["Partner Addons (Licensing, Compliance, CMS)"]
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>Actionable Next Steps: Roadmap, Validation, and Partner Integrations</h1>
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