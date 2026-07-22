'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownRendererProps {
	content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
	return (
		<article className="prose prose-invert prose-slate max-w-none">
			<ReactMarkdown
				remarkPlugins={[remarkGfm]}
				components={{
					table: ({ children }) => (
						<div className="border-border mb-4 overflow-x-auto rounded-lg border">
							<table className="w-full border-collapse text-sm">
								{children}
							</table>
						</div>
					),
					thead: ({ children }) => (
						<thead className="bg-muted text-foreground">
							{children}
						</thead>
					),
					tbody: ({ children }) => (
						<tbody className="divide-border divide-y">
							{children}
						</tbody>
					),
					tr: ({ children }) => (
						<tr className="border-border">{children}</tr>
					),
					th: ({ children }) => (
						<th className="text-foreground px-4 py-2 text-left font-semibold">
							{children}
						</th>
					),
					td: ({ children }) => (
						<td className="text-muted-foreground px-4 py-2">
							{children}
						</td>
					),

					h1: ({ children }) => (
						<h1 className="text-foreground mb-6 text-3xl font-bold">
							{children}
						</h1>
					),
					h2: ({ children }) => (
						<h2 className="border-border text-foreground mt-8 mb-4 border-b pb-2 text-2xl font-semibold">
							{children}
						</h2>
					),
					h3: ({ children }) => (
						<h3 className="text-foreground mt-6 mb-3 text-xl font-semibold">
							{children}
						</h3>
					),
					p: ({ children }) => (
						<p className="text-muted-foreground mb-4 leading-relaxed">
							{children}
						</p>
					),
					ul: ({ children }) => (
						<ul className="text-muted-foreground mb-4 list-inside list-disc space-y-2">
							{children}
						</ul>
					),
					ol: ({ children }) => (
						<ol className="text-muted-foreground mb-4 list-inside list-decimal space-y-2">
							{children}
						</ol>
					),
					li: ({ children }) => (
						<li className="leading-relaxed">{children}</li>
					),
					strong: ({ children }) => (
						<strong className="text-foreground font-semibold">
							{children}
						</strong>
					),
					code: ({ children }) => (
						<code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-sm">
							{children}
						</code>
					),
					pre: ({ children }) => (
						<pre className="bg-muted mb-4 overflow-x-auto rounded-lg p-4">
							{children}
						</pre>
					),
					blockquote: ({ children }) => (
						<blockquote className="border-primary text-muted-foreground my-4 border-l-4 pl-4 italic">
							{children}
						</blockquote>
					),
					a: ({ href, children }) => (
						<a
							href={href}
							className="text-primary hover:text-primary/80 underline underline-offset-4"
						>
							{children}
						</a>
					),
					hr: () => <hr className="border-border my-8" />,
				}}
			>
				{content}
			</ReactMarkdown>
		</article>
	)
}
