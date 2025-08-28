import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- Quick sim: commit policy.yml, push; Addon compiles to llms.txt, syncs AI user-agents in robots.txt, and builds ai-sitemap.xml
- Default posture: training disallowed, inference allowed with attribution; per-agent overrides (GPTBot, Google-Extended)
- Environment-aware: preview diffs in CI before publish; versioned policies
- Verify live: /llms.txt, /robots.txt, /ai-sitemap.xml
\`\`\`mermaid
flowchart LR
A["policy.yml (repo)"] --> B["Generator (at deploy)"]
B --> C["llms.txt (site root)"]
B --> D["robots.txt (AI agents synced)"]
B --> E["ai-sitemap.xml (licensed URLs)"]
\`\`\`
\`\`\`yaml
# policy.yml
version: 0.1
scope: site
default:
  crawl: allow
  train: disallow
  inference: allow
  attribution: required
  license: https://example.com/licenses/content-terms
  contact: mailto:ai-licensing@example.com
agents:
  - agent: GPTBot
    train: disallow
    inference: allow
  - agent: Google-Extended
    train: disallow
paths:
  - path: /docs/
    inference: allow
  - path: /private/
    crawl: disallow
sitemaps:
  - https://example.com/sitemap.xml
\`\`\`
\`\`\`txt
# generated: llms.txt (snippet)
version: 0.1
policies:
  default:
    train: disallow
    inference: allow
    attribution: required
    license: https://example.com/licenses/content-terms
    contact: mailto:ai-licensing@example.com
  user_agents:
    - agent: GPTBot
      train: disallow
      inference: allow
    - agent: Google-Extended
      train: disallow
paths:
  - path: /private/
    crawl: disallow
\`\`\`
\`\`\`txt
# synced robots.txt (snippet)
User-agent: GPTBot
Allow: /docs/
Disallow: /private/

User-agent: Google-Extended
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: *
Disallow: /private/
\`\`\`
\`\`\`xml
<!-- ai-sitemap.xml (snippet) -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:ai="https://example.com/ns/ai-policy">
  <url>
    <loc>https://example.com/docs/</loc>
    <ai:policy inference="allow" train="disallow" license="https://example.com/licenses/content-terms"/>
  </url>
</urlset>
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>60-Second Demo: policy.yml to llms.txt, Synced Robots, and AI Sitemap at Deploy</h1>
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