"use client"

import { useState, useEffect } from "react"
import { Check, Copy, Play, RefreshCw, Code, FileCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Define template presets
const TEMPLATES = {
  basic: {
    html: `<div class="container">
  <h1>Hello World</h1>
  <p>Start editing to see some magic happen!</p>
  <button class="btn">Click me</button>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 2rem;
  background-color: #f9fafb;
  color: #111827;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

h1 {
  color: #4f46e5;
  margin-top: 0;
}

.btn {
  background-color: #4f46e5;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
}

.btn:hover {
  background-color: #4338ca;
}`,
    js: `document.querySelector('.btn').addEventListener('click', function() {
  alert('Button clicked!');
});`,
  },
  animated: {
    html: `<div class="container">
  <div class="box"></div>
  <button class="btn">Animate</button>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 2rem;
  background-color: #f9fafb;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}

.container {
  text-align: center;
}

.box {
  width: 100px;
  height: 100px;
  background-color: #4f46e5;
  margin: 0 auto 2rem;
  border-radius: 8px;
  transition: transform 0.5s ease, background-color 0.5s ease;
}

.box.animated {
  transform: rotate(45deg) scale(1.2);
  background-color: #ec4899;
}

.btn {
  background-color: #4f46e5;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  font-weight: 500;
}`,
    js: `const box = document.querySelector('.box');
const btn = document.querySelector('.btn');

btn.addEventListener('click', function() {
  box.classList.toggle('animated');
  
  if (box.classList.contains('animated')) {
    btn.textContent = 'Reset';
  } else {
    btn.textContent = 'Animate';
  }
});`,
  },
  responsive: {
    html: `<div class="container">
  <header>
    <h1>Responsive Layout</h1>
    <nav>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <section class="card">
      <h2>Card 1</h2>
      <p>This is a responsive card layout that will adjust based on screen size.</p>
    </section>
    <section class="card">
      <h2>Card 2</h2>
      <p>Try resizing the preview to see how the layout changes.</p>
    </section>
    <section class="card">
      <h2>Card 3</h2>
      <p>On mobile, these cards will stack vertically.</p>
    </section>
  </main>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f9fafb;
  color: #111827;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

h1 {
  color: #4f46e5;
  margin: 0;
}

nav ul {
  display: flex;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 1.5rem;
  flex-wrap: wrap;
}

nav a {
  color: #4b5563;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

nav a:hover {
  color: #4f46e5;
}

main {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.card {
  background-color: white;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #4f46e5;
  margin-top: 0;
}

@media (max-width: 768px) {
  header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  nav ul {
    gap: 1rem;
  }
}`,
    js: `// Add a class to highlight the current page
const navLinks = document.querySelectorAll('nav a');
navLinks[0].classList.add('active');

// Add some interactivity to the cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  card.addEventListener('click', function() {
    this.style.transform = 'scale(1.02)';
    setTimeout(() => {
      this.style.transform = 'scale(1)';
    }, 200);
  });
});`,
  },
  header: {
    html: `<header class="site-header">
  <div class="logo">
    <a href="#">Brand</a>
  </div>
  <nav class="main-nav">
    <ul>
      <li><a href="#" class="active">Home</a></li>
      <li><a href="#">Features</a></li>
      <li><a href="#">Pricing</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  </nav>
  <div class="header-actions">
    <button class="btn-secondary">Log in</button>
    <button class="btn-primary">Sign up</button>
  </div>
  <button class="mobile-toggle">☰</button>
</header>
<main class="content">
  <h1>Modern Header Example</h1>
  <p>This is a responsive header with navigation and action buttons.</p>
</main>`,
    css: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f9fafb;
  color: #111827;
}

.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background-color: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo a {
  font-size: 1.5rem;
  font-weight: 700;
  color: #4f46e5;
  text-decoration: none;
}

.main-nav ul {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.main-nav a {
  color: #4b5563;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 0;
  position: relative;
}

.main-nav a:hover {
  color: #4f46e5;
}

.main-nav a.active {
  color: #4f46e5;
}

.main-nav a.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #4f46e5;
}

.header-actions {
  display: flex;
  gap: 1rem;
}

.btn-primary, .btn-secondary {
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  font-weight: 500;
  cursor: pointer;
  border: none;
}

.btn-primary {
  background-color: #4f46e5;
  color: white;
}

.btn-secondary {
  background-color: transparent;
  color: #4b5563;
  border: 1px solid #d1d5db;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #4b5563;
}

.content {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 2rem;
}

@media (max-width: 768px) {
  .main-nav, .header-actions {
    display: none;
  }
  
  .mobile-toggle {
    display: block;
  }
}`,
    js: `const mobileToggle = document.querySelector('.mobile-toggle');

mobileToggle.addEventListener('click', function() {
  const nav = document.querySelector('.main-nav');
  const actions = document.querySelector('.header-actions');
  
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  actions.style.display = actions.style.display === 'flex' ? 'none' : 'flex';
  
  if (nav.style.display === 'flex') {
    nav.style.position = 'absolute';
    nav.style.flexDirection = 'column';
    nav.style.top = '100%';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.backgroundColor = 'white';
    nav.style.padding = '1rem';
    nav.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    
    const navUl = nav.querySelector('ul');
    navUl.style.flexDirection = 'column';
    navUl.style.gap = '1rem';
    
    actions.style.position = 'absolute';
    actions.style.flexDirection = 'column';
    actions.style.top = nav.offsetHeight + nav.offsetTop + 'px';
    actions.style.left = '0';
    actions.style.right = '0';
    actions.style.backgroundColor = 'white';
    actions.style.padding = '1rem';
    actions.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
  }
});

// Add window resize handler to reset mobile menu
window.addEventListener('resize', function() {
  if (window.innerWidth > 768) {
    const nav = document.querySelector('.main-nav');
    const actions = document.querySelector('.header-actions');
    
    nav.style = '';
    actions.style = '';
    
    const navUl = nav.querySelector('ul');
    navUl.style = '';
  }
});`,
  },
  footer: {
    html: `<div class="content">
  <h1>Footer Example</h1>
  <p>Scroll down to see the footer at the bottom of the page.</p>
  <div class="spacer"></div>
</div>

<footer class="site-footer">
  <div class="footer-content">
    <div class="footer-section">
      <h3>About Us</h3>
      <p>We are a company dedicated to creating amazing web experiences.</p>
    </div>
    
    <div class="footer-section">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Portfolio</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>
    
    <div class="footer-section">
      <h3>Contact</h3>
      <p>Email: info@example.com</p>
      <p>Phone: (123) 456-7890</p>
      <p>Address: 123 Web Dev St, Internet City</p>
    </div>
    
    <div class="footer-section">
      <h3>Connect</h3>
      <div class="social-links">
        <a href="#" class="social-link">FB</a>
        <a href="#" class="social-link">TW</a>
        <a href="#" class="social-link">IG</a>
        <a href="#" class="social-link">LI</a>
      </div>
    </div>
  </div>
  
  <div class="footer-bottom">
    <p>&copy; 2023 Your Company. All rights reserved.</p>
  </div>
</footer>`,
    css: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f9fafb;
  color: #111827;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.spacer {
  height: 50vh;
}

.site-footer {
  background-color: #1f2937;
  color: #f9fafb;
  padding: 3rem 2rem 1rem;
  margin-top: auto;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-section h3 {
  color: white;
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.25rem;
}

.footer-section p {
  margin: 0.5rem 0;
  color: #d1d5db;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section li {
  margin-bottom: 0.5rem;
}

.footer-section a {
  color: #d1d5db;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-section a:hover {
  color: white;
}

.social-links {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  background-color: #374151;
  color: white;
  border-radius: 9999px;
  text-decoration: none;
  transition: background-color 0.2s;
}

.social-link:hover {
  background-color: #4f46e5;
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  margin-top: 2rem;
  border-top: 1px solid #374151;
  color: #9ca3af;
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}`,
    js: `// Add hover effect to social links
const socialLinks = document.querySelectorAll('.social-link');

socialLinks.forEach(link => {
  link.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px)';
  });
  
  link.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// Add current year to copyright text
const year = new Date().getFullYear();
const copyright = document.querySelector('.footer-bottom p');
copyright.textContent = copyright.textContent.replace('2023', year);`,
  },
}

export function LivePlayground() {
  const [htmlCode, setHtmlCode] = useState(TEMPLATES.basic.html)
  const [cssCode, setCssCode] = useState(TEMPLATES.basic.css)
  const [jsCode, setJsCode] = useState(TEMPLATES.basic.js)
  const [activeTab, setActiveTab] = useState("html")
  const [copied, setCopied] = useState<string | null>(null)
  const [template, setTemplate] = useState("basic")
  const [lineNumbers, setLineNumbers] = useState(true)
  const [output, setOutput] = useState("")

  const handleCopy = (type: string) => {
    let content = ""
    switch (type) {
      case "html":
        content = htmlCode
        break
      case "css":
        content = cssCode
        break
      case "js":
        content = jsCode
        break
    }

    navigator.clipboard.writeText(content).then(() => {
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    })
  }

  const loadTemplate = (templateName: string) => {
    if (TEMPLATES[templateName as keyof typeof TEMPLATES]) {
      const selectedTemplate = TEMPLATES[templateName as keyof typeof TEMPLATES]
      setHtmlCode(selectedTemplate.html)
      setCssCode(selectedTemplate.css)
      setJsCode(selectedTemplate.js)
      setTemplate(templateName)
    }
  }

  const resetCode = () => {
    const currentTemplate = TEMPLATES[template as keyof typeof TEMPLATES]
    setHtmlCode(currentTemplate.html)
    setCssCode(currentTemplate.css)
    setJsCode(currentTemplate.js)
  }

  const toggleLineNumbers = () => {
    setLineNumbers(!lineNumbers)
  }

  const updateOutput = () => {
    const combinedOutput = `
    <style>${cssCode}</style>
    ${htmlCode}
    <script>${jsCode}</script>
  `
    setOutput(combinedOutput)
  }

  useEffect(() => {
    updateOutput()
  }, [htmlCode, cssCode, jsCode])

  return (
    <div className="w-full max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Select value={template} onValueChange={loadTemplate}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="basic">Basic Example</SelectItem>
              <SelectItem value="animated">Animation Example</SelectItem>
              <SelectItem value="responsive">Responsive Layout</SelectItem>
              <SelectItem value="header">Header Component</SelectItem>
              <SelectItem value="footer">Footer Component</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={toggleLineNumbers} className="h-9 gap-1">
            {lineNumbers ? "Hide Line Numbers" : "Show Line Numbers"}
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={resetCode} className="h-9 gap-1" title="Reset to template">
            <RefreshCw className="h-4 w-4" />
            <span>Reset</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={updateOutput}
            className="h-9 gap-1 bg-primary text-primary-foreground hover:bg-primary/90"
            title="Run code"
          >
            <Play className="h-4 w-4 mr-1" /> Run
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
            <div className="flex w-full space-x-2">
              <button
                onClick={() => setActiveTab("html")}
                className={`flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md ${
                  activeTab === "html" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <FileCode className="h-4 w-4" />
                HTML
              </button>
              <button
                onClick={() => setActiveTab("css")}
                className={`flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md ${
                  activeTab === "css" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <Code className="h-4 w-4" />
                CSS
              </button>
              <button
                onClick={() => setActiveTab("js")}
                className={`flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md ${
                  activeTab === "js" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <FileCode className="h-4 w-4" />
                JavaScript
              </button>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(activeTab)}
                className="ml-2 h-8 gap-1 text-xs"
              >
                {copied === activeTab ? (
                  <>
                    <Check className="h-3 w-3" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy
                  </>
                )}
              </Button>
            </div>
          </div>
          <div className="flex-1">
            {activeTab === "html" && (
              <div className={cn("relative h-full", lineNumbers && "pl-8")}>
                {lineNumbers && (
                  <div className="absolute left-0 top-0 h-full w-8 overflow-hidden border-r border-gray-200 bg-gray-50 text-right font-mono text-xs text-gray-400 dark:border-gray-700 dark:bg-gray-900">
                    {htmlCode.split("\n").map((_, i) => (
                      <div key={i} className="px-2 py-[3.2px]">
                        {i + 1}
                      </div>
                    ))}
                  </div>
                )}
                <textarea
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  className="h-full w-full resize-none bg-gray-50 p-4 font-mono text-sm focus:outline-none dark:bg-gray-900"
                  spellCheck="false"
                  rows={20}
                />
              </div>
            )}
            {activeTab === "css" && (
              <div className={cn("relative h-full", lineNumbers && "pl-8")}>
                {lineNumbers && (
                  <div className="absolute left-0 top-0 h-full w-8 overflow-hidden border-r border-gray-200 bg-gray-50 text-right font-mono text-xs text-gray-400 dark:border-gray-700 dark:bg-gray-900">
                    {cssCode.split("\n").map((_, i) => (
                      <div key={i} className="px-2 py-[3.2px]">
                        {i + 1}
                      </div>
                    ))}
                  </div>
                )}
                <textarea
                  value={cssCode}
                  onChange={(e) => setCssCode(e.target.value)}
                  className="h-full w-full resize-none bg-gray-50 p-4 font-mono text-sm focus:outline-none dark:bg-gray-900"
                  spellCheck="false"
                  rows={20}
                />
              </div>
            )}
            {activeTab === "js" && (
              <div className={cn("relative h-full", lineNumbers && "pl-8")}>
                {lineNumbers && (
                  <div className="absolute left-0 top-0 h-full w-8 overflow-hidden border-r border-gray-200 bg-gray-50 text-right font-mono text-xs text-gray-400 dark:border-gray-700 dark:bg-gray-900">
                    {jsCode.split("\n").map((_, i) => (
                      <div key={i} className="px-2 py-[3.2px]">
                        {i + 1}
                      </div>
                    ))}
                  </div>
                )}
                <textarea
                  value={jsCode}
                  onChange={(e) => setJsCode(e.target.value)}
                  className="h-full w-full resize-none bg-gray-50 p-4 font-mono text-sm focus:outline-none dark:bg-gray-900"
                  spellCheck="false"
                  rows={20}
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
            <h3 className="font-medium">Output</h3>
            <Button variant="outline" size="sm" onClick={updateOutput} className="h-8 gap-1 text-xs" title="Run code">
              <Play className="h-3 w-3" /> Run
            </Button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <iframe
              srcDoc={output}
              title="output"
              sandbox="allow-scripts"
              className={cn(
                "h-full w-full overflow-auto rounded border-0 bg-white",
                "dark:bg-gray-900 dark:text-gray-100",
              )}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
