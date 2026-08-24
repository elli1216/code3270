import { createFileRoute } from '@tanstack/react-router'
import { Sidebar } from '../components/layout/Sidebar'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { SETUP_GUIDE_MARKDOWN } from '../data/setupGuide'

export const Route = createFileRoute('/setup')({
  component: SetupGuide,
})

function SetupGuide() {
  return (
    <div className="flex h-screen bg-[#0a0f12] text-slate-300 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto py-12 px-6 sm:px-8 lg:px-12">
          <div className="prose prose-invert prose-emerald max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {SETUP_GUIDE_MARKDOWN}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  )
}
