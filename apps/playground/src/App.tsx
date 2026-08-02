import { useState, useEffect, useMemo, useCallback } from 'react';
import { LayoutTemplate, Settings, Code, Sun, Moon, RotateCcw, Share2, Download, Copy, Check } from 'lucide-react';
import { TextInput } from './components/controls/TextInput';
import { SelectBox } from './components/controls/SelectBox';
import { ToggleSwitch } from './components/controls/ToggleSwitch';
import { SvgPreview } from './components/preview/SvgPreview';
import { CodeBlock } from './components/code/CodeBlock';
import './index.css';

function App() {
  const [username, setUsername] = useState(() => new URLSearchParams(window.location.search).get('username') || 'github');
  const [theme, setTheme] = useState(() => new URLSearchParams(window.location.search).get('theme') || 'default');
  const [width, setWidth] = useState(() => new URLSearchParams(window.location.search).get('width') || '450');
  const [height, setHeight] = useState(() => new URLSearchParams(window.location.search).get('height') || '');
  const [locale, setLocale] = useState(() => new URLSearchParams(window.location.search).get('locale') || 'en');
  const [hideBorder, setHideBorder] = useState(() => new URLSearchParams(window.location.search).get('hide_border') === 'true');
  const [hideIcons, setHideIcons] = useState(() => new URLSearchParams(window.location.search).get('hide_icons') === 'true');
  const [hideRank, setHideRank] = useState(() => new URLSearchParams(window.location.search).get('hide_rank') === 'true');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  const handleCopy = (text: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error('Failed to fetch SVG');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${username}-github-stats.svg`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error(err);
      alert('Failed to download SVG');
    }
  };

  const resetToDefaults = useCallback(() => {
    setUsername('github');
    setTheme('default');
    setWidth('450');
    setHeight('');
    setLocale('en');
    setHideBorder(false);
    setHideIcons(false);
    setHideRank(false);
  }, []);

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (username) params.set('username', username); else params.delete('username');
    if (theme !== 'default') params.set('theme', theme); else params.delete('theme');
    if (width) params.set('width', width); else params.delete('width');
    if (height) params.set('height', height); else params.delete('height');
    if (locale !== 'en') params.set('locale', locale); else params.delete('locale');
    if (hideBorder) params.set('hide_border', 'true'); else params.delete('hide_border');
    if (hideIcons) params.set('hide_icons', 'true'); else params.delete('hide_icons');
    if (hideRank) params.set('hide_rank', 'true'); else params.delete('hide_rank');
    
    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [username, theme, width, height, locale, hideBorder, hideIcons, hideRank]);

  useEffect(() => {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Construct URL based on state
  const apiUrl = useMemo(() => {
    // In production we should use the actual host, but for local playground this is ok.
    const baseUrl = import.meta.env.VITE_API_URL || (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
      ? 'http://localhost:4000/api/v1/stats' 
      : `${window.location.origin}/api/v1/stats`);
    
    const params = new URLSearchParams();
    
    if (username) params.append('username', username);
    if (theme !== 'default') params.append('theme', theme);
    if (locale !== 'en') params.append('locale', locale);
    if (width && !isNaN(Number(width))) params.append('width', width);
    if (height && !isNaN(Number(height))) params.append('height', height);
    if (hideBorder) params.append('hide_border', 'true');
    if (hideIcons) params.append('hide_icons', 'true');
    if (hideRank) params.append('hide_rank', 'true');

    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }, [username, theme, width, height, locale, hideBorder, hideIcons, hideRank]);

  const markdownSnippet = `[![${username}'s GitHub stats](${apiUrl})](https://github.com/${username})`;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutTemplate className="w-6 h-6 text-blue-600 dark:text-blue-500" />
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              GitProfileX Playground
            </h1>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-gray-400 hover:text-white" /> : <Moon className="w-5 h-5 text-gray-600 hover:text-black" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Controls */}
          <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">
            <div className="bg-gray-50 dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                <Settings className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                <h2 className="text-lg font-semibold">Configuration</h2>
              </div>
              
              <div className="flex flex-col gap-4">
                <TextInput
                  label="GitHub Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. torvalds"
                />

                <SelectBox
                  label="Card Type"
                  value="stats"
                  onChange={() => {}}
                  options={[
                    { value: 'stats', label: 'GitHub Stats' }
                  ]}
                  disabled
                />

                <SelectBox
                  label="Locale"
                  value={locale}
                  onChange={(e) => setLocale(e.target.value)}
                  options={[
                    { value: 'en', label: 'English' },
                    { value: 'zh-CN', label: 'Chinese (Simplified)' },
                    { value: 'es', label: 'Spanish' },
                    { value: 'pt-BR', label: 'Portuguese (Brazil)' },
                    { value: 'ja', label: 'Japanese' }
                  ]}
                />

                <SelectBox
                  label="Theme"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  options={[
                    { value: 'default', label: 'Default' },
                    { value: 'dracula', label: 'Dracula' },
                    { value: 'github-dark', label: 'GitHub Dark' }
                  ]}
                />

                <div className="grid grid-cols-2 gap-3">
                  <TextInput
                    label="Width"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder="Auto"
                    type="number"
                  />
                  <TextInput
                    label="Height"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Auto"
                    type="number"
                  />
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <ToggleSwitch
                    label="Hide Border"
                    checked={hideBorder}
                    onChange={setHideBorder}
                  />
                  <ToggleSwitch
                    label="Hide Icons"
                    checked={hideIcons}
                    onChange={setHideIcons}
                  />
                  <ToggleSwitch
                    label="Hide Rank Badge"
                    checked={hideRank}
                    onChange={setHideRank}
                  />
                </div>
                
                <button
                  onClick={resetToDefaults}
                  className="mt-4 flex items-center justify-center gap-2 w-full py-2 px-4 bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset to Defaults
                </button>
              </div>
            </div>
          </aside>

          {/* Preview & Export */}
          <section className="flex-1 flex flex-col gap-6 min-w-0">
            {/* Live Preview */}
            <div className="bg-white dark:bg-gray-950 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col h-full min-h-[400px]">
              <div className="px-5 py-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                <h2 className="text-sm font-semibold flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  Live Preview
                </h2>
              </div>
              <div className="flex-1 p-6 flex items-center justify-center overflow-auto bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTI4LCAxMjgsIDEyOCwgMC4yKSIvPjwvc3ZnPg==')] dark:bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKSIvPjwvc3ZnPg==')]">
                <SvgPreview url={apiUrl} />
              </div>
            </div>

            {/* Export Code */}
            <div className="bg-gray-50 dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <h2 className="text-lg font-semibold">Export</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleCopy(apiUrl, setCopiedUrl)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    {copiedUrl ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Share2 className="w-3.5 h-3.5" />}
                    {copiedUrl ? 'Copied URL' : 'Copy URL'}
                  </button>
                  <button 
                    onClick={handleDownload}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 border border-transparent rounded-md transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download SVG
                  </button>
                </div>
              </div>
              
              <div className="flex flex-col gap-5">
                <div className="relative">
                  <CodeBlock label="Direct URL" code={apiUrl} />
                </div>
                <div className="relative group">
                  <CodeBlock label="Markdown" code={markdownSnippet} />
                  <button 
                    onClick={() => handleCopy(markdownSnippet, setCopiedMarkdown)}
                    className="absolute top-2 right-2 p-1.5 text-gray-500 hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-sm opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                    title="Copy Markdown"
                    aria-label="Copy Markdown snippet"
                  >
                    {copiedMarkdown ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;
