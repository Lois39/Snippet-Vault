import { ComponentDetail } from "@/components/component-detail"
import { LivePlayground } from "@/components/examples/experimental/live-playground"

export default function LivePlaygroundPage() {
  return (
    <ComponentDetail
      title="Code Editor"
      description="A simple code editor for HTML, CSS, and JavaScript with template examples."
      component={<LivePlayground />}
      snippet={`"use client"

import { useState, useEffect } from "react"
import { Check, Copy, Play, RefreshCw, Code, FileCode } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function LivePlayground() {
  const [htmlCode, setHtmlCode] = useState('<div>Hello World</div>')
  const [cssCode, setCssCode] = useState('body { font-family: sans-serif; }')
  const [jsCode, setJsCode] = useState('console.log("Hello World");')
  const [output, setOutput] = useState("")
  const [activeTab, setActiveTab] = useState("html")
  const [copied, setCopied] = useState(null)
  
  // Update output when code changes
  useEffect(() => {
    updateOutput()
  }, [htmlCode, cssCode, jsCode])
  
  const updateOutput = () => {
    const combinedOutput = \`
      <style>\${cssCode}</style>
      \${htmlCode}
      <script>\${jsCode}</script>
    \`
    setOutput(combinedOutput)
  }

  const handleCopy = (tab: string) => {
    let code = "";
    if (tab === "html") {
      code = htmlCode;
    } else if (tab === "css") {
      code = cssCode;
    } else {
      code = jsCode;
    }

    navigator.clipboard.writeText(code);
    setCopied(tab);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="w-full max-w-5xl">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 p-4">
            <div className="flex w-full space-x-2">
              <button
                onClick={() => setActiveTab("html")}
                className={\`flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md \${
                  activeTab === "html"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }\`}
              >
                <FileCode className="h-4 w-4" />
                HTML
              </button>
              <button
                onClick={() => setActiveTab("css")}
                className={\`flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md \${
                  activeTab === "css"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }\`}
              >
                <Code className="h-4 w-4" />
                CSS
              </button>
              <button
                onClick={() => setActiveTab("js")}
                className={\`flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md \${
                  activeTab === "js"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }\`}
              >
                <FileCode className="h-4 w-4" />
                JavaScript
              </button>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopy(activeTab)}
              className="ml-2 h-8 gap-1 text-xs"
            >
              {copied === activeTab ? (
                <Check className="h-3 w-3" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copied === activeTab ? "Copied!" : "Copy"}
            </Button>
          </div>
          <div className="flex-1">
            {activeTab === "html" && (
              <textarea
                value={htmlCode}
                onChange={(e) => setHtmlCode(e.target.value)}
                className="h-full w-full resize-none bg-gray-50 p-4 font-mono text-sm focus:outline-none"
                spellCheck="false"
                rows={15}
              />
            )}
            {activeTab === "css" && (
              <textarea
                value={cssCode}
                onChange={(e) => setCssCode(e.target.value)}
                className="h-full w-full resize-none bg-gray-50 p-4 font-mono text-sm focus:outline-none"
                spellCheck="false"
                rows={15}
              />
            )}
            {activeTab === "js" && (
              <textarea
                value={jsCode}
                onChange={(e) => setJsCode(e.target.value)}
                className="h-full w-full resize-none bg-gray-50 p-4 font-mono text-sm focus:outline-none"
                spellCheck="false"
                rows={15}
              />
            )}
          </div>
        </div>

        <div className="flex flex-col rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-200 p-4">
            <h3 className="font-medium">Output</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={updateOutput}
              className="h-8 gap-1 text-xs"
            >
              <Play className="h-3 w-3" /> Run
            </Button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <iframe
              srcDoc={output}
              title="output"
              sandbox="allow-scripts"
              className="h-[300px] w-full overflow-auto rounded border-0 bg-white"
            />
          </div>
        </div>
      </div>
    </div>
  )
}`}
    />
  )
}
