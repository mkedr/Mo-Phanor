import type { ReactNode } from 'react'

// Check if content is HTML (from rich text editor) or plain markdown (legacy)
function isHtmlContent(content: string): boolean {
  return content.includes('<p>') || content.includes('<h2>') || content.includes('<h3>') || content.includes('<ul>') || content.includes('<ol>')
}

// Render article content - supports both HTML (new) and markdown (legacy)
export function ArticleContent({ content }: { content: string }) {
  if (!content) return null
  
  // If content is HTML, render it directly with proper styling
  if (isHtmlContent(content)) {
    return (
      <div 
        className="article-content"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    )
  }
  
  // Legacy markdown parsing for older articles
  const lines = content.split('\n')
  const elements: ReactNode[] = []
  let currentParagraph: string[] = []
  let key = 0
  
  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const text = currentParagraph.join(' ').trim()
      if (text) {
        elements.push(
          <p key={key++} className="leading-relaxed mb-6">
            {parseInlineFormatting(text)}
          </p>
        )
      }
      currentParagraph = []
    }
  }
  
  for (const line of lines) {
    const trimmedLine = line.trim()
    
    if (!trimmedLine) {
      flushParagraph()
      continue
    }
    
    if (trimmedLine === '---') {
      flushParagraph()
      elements.push(<hr key={key++} className="my-8 border-border" />)
      continue
    }
    
    if (trimmedLine.startsWith('## ')) {
      flushParagraph()
      elements.push(
        <h2 key={key++} className="font-heading text-2xl md:text-3xl font-bold text-foreground mt-10 mb-4">
          {trimmedLine.slice(3)}
        </h2>
      )
      continue
    }
    
    if (trimmedLine.startsWith('### ')) {
      flushParagraph()
      elements.push(
        <h3 key={key++} className="font-heading text-xl md:text-2xl font-semibold text-foreground mt-8 mb-3">
          {trimmedLine.slice(4)}
        </h3>
      )
      continue
    }
    
    currentParagraph.push(trimmedLine)
  }
  
  flushParagraph()
  return <>{elements}</>
}

// Parse inline formatting for legacy markdown content
function parseInlineFormatting(text: string): ReactNode {
  const parts: ReactNode[] = []
  let lastIndex = 0
  let key = 0
  
  const regex = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g
  let match
  
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    
    if (match[1]) {
      parts.push(<strong key={key++} className="font-semibold">{match[1]}</strong>)
    } else if (match[2]) {
      parts.push(<em key={key++} className="italic text-foreground/80">{match[2]}</em>)
    } else if (match[3] && match[4]) {
      parts.push(
        <a 
          key={key++} 
          href={match[4]} 
          className="text-primary hover:underline"
          target={match[4].startsWith('http') ? '_blank' : undefined}
          rel={match[4].startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {match[3]}
        </a>
      )
    }
    
    lastIndex = match.index + match[0].length
  }
  
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }
  
  return parts.length > 0 ? parts : text
}
