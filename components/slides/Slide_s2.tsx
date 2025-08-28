import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../../components/Mermaid';

export default function Slide() {
  const markdown = `- **llms.txt in a nutshell:** Root-level policy file for AI use at \`/llms.txt\`; declares train vs. inference, commercial use, caching, attribution; complements—not replaces—\`robots.txt\`
- **How they work together:** \`robots.txt\` controls crawl/index; \`llms.txt\` scopes AI behaviors; HTTP headers/meta enforce per-response hints; AI sitemaps advertise allowlists with licenses
- **Granular control:** Per-agent and per-path rules (e.g., \`GPTBot\`, \`Google-Extended\`, \`CCBot\`, \`ClaudeBot\`); default deny training, allow limited inference with attribution
- **Platform fit:** Auto-generate and sync \`llms.txt\`, \`robots.txt\`, headers, and AI sitemap at deploy; versioned, environment-aware, with policy-as-code
\`\`\`yaml
# llms.txt (minimal)
version: 0.1
scope: site
policies:
  default:
    crawl: allow
    train: disallow
    inference: allow
    attribution: required
    license: https://example.com/licenses/content-terms
  user_agents:
    - agent: GPTBot
      train: disallow
      inference: allow
paths:
  - path: /docs/
    inference: allow
\`\`\`
\`\`\`txt
# robots.txt (sync highlights)
User-agent: Google-Extended
Disallow: /
User-agent: GPTBot
Allow: /docs/
\`\`\`
\`\`\`http
# HTTP headers/meta
X-Robots-Tag: noai, noimageai
Link: <https://example.com/llms.txt>; rel="ai-policy"
\`\`\`
\`\`\`xml
<!-- ai-sitemap.xml (excerpt) -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/docs/</loc>
    <license>https://example.com/licenses/content-terms</license>
  </url>
</urlset>
\`\`\`
\`\`\`mermaid
flowchart LR
Agent["AI agent request"] --> CDN["Edge/CDN"] --> Policies["Policy stack"]
Policies --> Robots["robots.txt: crawl allow/deny"]
Policies --> LLMS["llms.txt: train/inference/licensing"]
Policies --> Headers["HTTP headers/meta: X-Robots-Tag, noai"]
Policies --> Sitemap["AI sitemap: URLs + licenses"]
Gen["App Platform Generator"] --> Robots
Gen --> LLMS
Gen --> Headers
Gen --> Sitemap
\`\`\``;
  
  return (
    <div className="slide markdown-slide">
      <h1>What llms.txt Is and How It Complements Robots, Headers, and Sitemaps</h1>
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