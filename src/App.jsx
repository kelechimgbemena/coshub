import { useEffect, useMemo, useState } from 'react';

const CATEGORY_LIST = [
  'All',
  'Attention Hooks',
  'Curiosity Hooks',
  'Relatable / POV Hooks',
  'Mistake Hooks',
  'Transformation Hooks',
  'Quick Win Hooks',
  'Authority Hooks',
  'Storytelling Hooks',
  'Saveable Hooks',
  'Product / Review Hooks',
  'Aspirational Hooks',
  'Caption Starters',
  'YouTube / Long-Form Hooks',
  'Sales / Offer Hooks',
  'Community / Engagement Hooks',
];

const BASE_HOOKS = [
  {
    hookTemplate: 'Stop posting {topic} like this — do this instead.',
    category: 'Attention Hooks',
    objective: 'Pattern interrupt to grab attention in first 2 seconds.',
    bestFor: 'Reels, Shorts, TikTok',
    example: 'Stop posting workout tips like this — show this 3-shot format instead.',
    captionPrompt: 'Give 5 ways creators post {topic} wrong and how to fix each in one line.',
  },
  {
    hookTemplate: 'Nobody talks about this in {niche}…',
    category: 'Curiosity Hooks',
    objective: 'Trigger curiosity gap for higher watch time.',
    bestFor: 'Reels, YouTube intros',
    example: 'Nobody talks about this in freelance design…',
    captionPrompt: 'Reveal 5 under-discussed truths about {topic} for {audience}.',
  },
  {
    hookTemplate: 'POV: You finally figured out how to {result} without {pain}.',
    category: 'Relatable / POV Hooks',
    objective: 'Create instant identity match with viewer.',
    bestFor: 'POV videos, B-roll content',
    example: 'POV: You finally figured out how to meal prep without losing Sunday.',
    captionPrompt: 'Create 10 POV hooks for {audience} trying to {goal}.',
  },
  {
    hookTemplate: 'The biggest mistake I made when learning {topic}…',
    category: 'Mistake Hooks',
    objective: 'Build trust through vulnerability and lessons.',
    bestFor: 'Educational and personal brands',
    example: 'The biggest mistake I made when learning email marketing…',
    captionPrompt: 'List the top 7 beginner mistakes in {topic} with one quick fix each.',
  },
  {
    hookTemplate: 'From {before} to {after} in {timeframe}: here\'s what changed.',
    category: 'Transformation Hooks',
    objective: 'Show proof and progress clearly.',
    bestFor: 'Fitness, finance, growth case studies',
    example: 'From 0 leads to 30/week in 90 days: here\'s what changed.',
    captionPrompt: 'Turn this transformation into 5 post angles for {platform}.',
  },
  {
    hookTemplate: 'Steal this 15-minute {topic} system.',
    category: 'Quick Win Hooks',
    objective: 'Offer immediate tactical value.',
    bestFor: 'Carousels, tutorial clips',
    example: 'Steal this 15-minute content planning system.',
    captionPrompt: 'Create a 3-step quick-win framework for {topic}.',
  },
  {
    hookTemplate: 'After {number}+ clients, this is what actually works for {goal}.',
    category: 'Authority Hooks',
    objective: 'Signal expertise while being practical.',
    bestFor: 'Consultants, coaches, agencies',
    example: 'After 200+ audits, this is what actually works for retention.',
    captionPrompt: 'Write 6 authority hooks backed by practical outcomes.',
  },
  {
    hookTemplate: 'Three years ago I was {old_state}. Today I\'m {new_state}.',
    category: 'Storytelling Hooks',
    objective: 'Increase emotional engagement with narrative.',
    bestFor: 'Personal brands and founder stories',
    example: 'Three years ago I was undercharging. Today I\'m fully booked.',
    captionPrompt: 'Turn this origin story into a 30-second opening hook.',
  },
  {
    hookTemplate: 'Save this before your next {topic} session.',
    category: 'Saveable Hooks',
    objective: 'Drive saves and long-term content utility.',
    bestFor: 'Checklist-style educational posts',
    example: 'Save this before your next filming session.',
    captionPrompt: 'Create a save-worthy mini checklist for {topic}.',
  },
  {
    hookTemplate: 'I tested {product/method} for {timeframe} — honest verdict.',
    category: 'Product / Review Hooks',
    objective: 'Create transparent review framing.',
    bestFor: 'UGC, affiliate content, review channels',
    example: 'I tested this creator camera for 30 days — honest verdict.',
    captionPrompt: 'Generate a balanced review outline with pros/cons for {product}.',
  },
  {
    hookTemplate: 'If you want {dream outcome}, start doing this weekly.',
    category: 'Aspirational Hooks',
    objective: 'Connect current action to ideal future identity.',
    bestFor: 'Mindset and growth topics',
    example: 'If you want a premium brand, start doing this weekly.',
    captionPrompt: 'Write aspirational hooks with one clear weekly action.',
  },
  {
    hookTemplate: 'Hot take: {opinion}.',
    category: 'Caption Starters',
    objective: 'Spark conversation in caption-first formats.',
    bestFor: 'Threads, LinkedIn, IG captions',
    example: 'Hot take: consistency beats creativity in month one.',
    captionPrompt: 'Give 12 polarizing but useful one-line hot takes in {niche}.',
  },
  {
    hookTemplate: 'Before you watch another {topic} tutorial, watch this.',
    category: 'YouTube / Long-Form Hooks',
    objective: 'Improve retention for long-form intros.',
    bestFor: 'YouTube and podcast clips',
    example: 'Before you watch another editing tutorial, watch this.',
    captionPrompt: 'Write 5 YouTube intro hooks with retention tease + promise.',
  },
  {
    hookTemplate: 'Want {result} without {pain}? Here\'s the exact offer I\'d launch.',
    category: 'Sales / Offer Hooks',
    objective: 'Bridge pain points with a monetizable offer.',
    bestFor: 'Launch content and sales posts',
    example: 'Want daily leads without cold DM burnout? Here\'s the exact offer I\'d launch.',
    captionPrompt: 'Draft 5 sales hook variants that feel helpful, not pushy.',
  },
  {
    hookTemplate: 'Comment "{keyword}" and I\'ll send the framework.',
    category: 'Community / Engagement Hooks',
    objective: 'Drive comments and conversation.',
    bestFor: 'Instagram, TikTok, LinkedIn engagement loops',
    example: 'Comment "HOOKS" and I\'ll send the framework.',
    captionPrompt: 'Create CTA hooks that invite comments from {audience}.',
  },
];

const load = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [savedHooks, setSavedHooks] = useState(() => load('creator-vault-saved', []));
  const [customHooks, setCustomHooks] = useState(() => load('creator-vault-custom', []));
  const [promptInput, setPromptInput] = useState({
    niche: '', audience: '', platform: '', topic: '', goal: '', tone: '', hookCategory: '',
  });
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [newHook, setNewHook] = useState({ hookText: '', category: 'Attention Hooks', notes: '' });

  useEffect(() => localStorage.setItem('creator-vault-saved', JSON.stringify(savedHooks)), [savedHooks]);
  useEffect(() => localStorage.setItem('creator-vault-custom', JSON.stringify(customHooks)), [customHooks]);

  const combinedHooks = useMemo(
    () => [...BASE_HOOKS, ...customHooks.map((item) => ({
      hookTemplate: item.hookText,
      category: item.category,
      objective: item.notes || 'Custom hook from your vault.',
      bestFor: 'Custom workflow',
      example: item.hookText,
      captionPrompt: item.notes || 'Expand this hook into 10 variants.',
    }))],
    [customHooks],
  );

  const filteredHooks = useMemo(() => combinedHooks.filter((hook) => {
    const catMatch = activeCategory === 'All' || hook.category === activeCategory;
    const term = search.toLowerCase();
    const textMatch = [hook.hookTemplate, hook.objective, hook.example, hook.bestFor]
      .join(' ').toLowerCase().includes(term);
    return catMatch && textMatch;
  }), [activeCategory, combinedHooks, search]);

  const categoriesCount = new Set(combinedHooks.map((hook) => hook.category)).size;

  const addSavedHook = (hook) => {
    if (!savedHooks.some((item) => item.hookTemplate === hook.hookTemplate)) {
      setSavedHooks((prev) => [...prev, hook]);
    }
  };

  const buildPrompt = () => {
    const p = `Act as my viral hook strategist. I create content in the ${promptInput.niche || '[niche]'} niche for ${promptInput.audience || '[audience]'} on ${promptInput.platform || '[platform]'}.\n\nMy content topic is: ${promptInput.topic || '[topic]'}\nMy goal is: ${promptInput.goal || '[goal]'}\nTone: ${promptInput.tone || '[tone]'}\nHook category to focus on: ${promptInput.hookCategory || '[hook category]'}\n\nGive me:\n1) 20 high-performing hook variations\n2) 5 stronger rewritten versions of the best hook\n3) 5 CTA endings I can test\n4) 3 caption starters that match the same angle\n\nFormat clearly for copy/paste.`;
    setGeneratedPrompt(p);
  };

  const exportCsv = () => {
    const rows = [
      ['hookTemplate', 'category', 'objective', 'bestFor', 'example', 'captionPrompt'],
      ...savedHooks.map((h) => [h.hookTemplate, h.category, h.objective, h.bestFor, h.example, h.captionPrompt]),
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'creator-hook-vault-saved-hooks.csv';
    link.click();
  };

  const addCustomHook = (e) => {
    e.preventDefault();
    if (!newHook.hookText.trim()) return;
    setCustomHooks((prev) => [...prev, newHook]);
    setNewHook({ hookText: '', category: 'Attention Hooks', notes: '' });
  };

  return (
    <div className="min-h-screen text-espresso">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="rounded-3xl bg-espresso p-8 text-cream shadow-soft">
          <p className="text-sm uppercase tracking-[0.2em] text-tan">Commercial-Ready Creator Tool</p>
          <h1 className="mt-3 font-serifDisplay text-4xl leading-tight sm:text-5xl">The Creator Hook Vault™</h1>
          <p className="mt-3 max-w-3xl text-lg text-[#f5e6d0]">A ChatGPT-ready viral hook database for creators across every niche.</p>
          <p className="mt-4 inline-block rounded-full bg-[#563626] px-4 py-2 text-sm text-[#f8e8cf]">Use this with the ChatGPT account you already have. No API key or setup required.</p>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Total hooks', combinedHooks.length],
            ['Categories', categoriesCount],
            ['Saved hooks', savedHooks.length],
            ['Custom hooks', customHooks.length],
          ].map(([label, value]) => (
            <article key={label} className="rounded-2xl border border-[#e4cfb5] bg-cream p-5 shadow-soft">
              <p className="text-sm text-[#8a664b]">{label}</p>
              <p className="mt-2 text-3xl font-semibold">{value}</p>
            </article>
          ))}
        </section>

        <section className="mt-10 rounded-3xl border border-[#ead9c5] bg-cream p-6 shadow-soft">
          <h2 className="font-serifDisplay text-2xl">Hook Library</h2>
          <input
            className="mt-4 w-full rounded-xl border border-[#ddc6a9] bg-white px-4 py-3"
            placeholder="Search hooks, outcomes, or use-cases..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORY_LIST.map((category) => (
              <button
                type="button"
                key={category}
                className={`rounded-full px-3 py-1.5 text-sm ${activeCategory === category ? 'bg-espresso text-white' : 'bg-[#f4e7d6] text-[#6f4d34]'}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredHooks.map((hook) => (
              <article key={`${hook.category}-${hook.hookTemplate}`} className="rounded-2xl border border-[#e5d3bf] bg-[#fffcf7] p-4">
                <p className="text-xs uppercase tracking-wide text-[#9e7758]">{hook.category}</p>
                <h3 className="mt-2 font-medium">{hook.hookTemplate}</h3>
                <p className="mt-2 text-sm"><strong>Objective:</strong> {hook.objective}</p>
                <p className="mt-1 text-sm"><strong>Best for:</strong> {hook.bestFor}</p>
                <p className="mt-1 text-sm"><strong>Example:</strong> {hook.example}</p>
                <p className="mt-2 rounded-lg bg-[#f7ead9] p-2 text-xs">Prompt seed: {hook.captionPrompt}</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" className="rounded-lg bg-espresso px-3 py-2 text-sm text-white" onClick={() => navigator.clipboard.writeText(hook.hookTemplate)}>Copy hook</button>
                  <button type="button" className="rounded-lg bg-[#d9b897] px-3 py-2 text-sm" onClick={() => addSavedHook(hook)}>Save hook</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#ead9c5] bg-cream p-6 shadow-soft">
            <h2 className="font-serifDisplay text-2xl">ChatGPT Prompt Builder</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ['niche', 'Niche'],
                ['audience', 'Audience'],
                ['platform', 'Platform'],
                ['topic', 'Content topic'],
                ['goal', 'Goal'],
                ['tone', 'Tone'],
                ['hookCategory', 'Hook category'],
              ].map(([key, label]) => (
                <input
                  key={key}
                  value={promptInput[key]}
                  onChange={(e) => setPromptInput((prev) => ({ ...prev, [key]: e.target.value }))}
                  placeholder={label}
                  className="rounded-xl border border-[#ddc6a9] bg-white px-3 py-2"
                />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={buildPrompt} className="rounded-lg bg-espresso px-4 py-2 text-sm text-white">Build Prompt</button>
              <button type="button" onClick={() => navigator.clipboard.writeText(generatedPrompt)} className="rounded-lg bg-[#d9b897] px-4 py-2 text-sm">Copy Prompt</button>
              <a href="https://chat.openai.com/" target="_blank" rel="noreferrer" className="rounded-lg bg-[#b8875e] px-4 py-2 text-sm text-white">Open ChatGPT</a>
            </div>
            <textarea readOnly value={generatedPrompt} className="mt-4 min-h-48 w-full rounded-xl border border-[#ddc6a9] bg-[#fffdf9] p-3 text-sm" placeholder="Your generated prompt will appear here..." />
          </article>

          <article className="rounded-3xl border border-[#ead9c5] bg-cream p-6 shadow-soft">
            <h2 className="font-serifDisplay text-2xl">Add Your Own Hook</h2>
            <form className="mt-4 space-y-3" onSubmit={addCustomHook}>
              <textarea
                required
                value={newHook.hookText}
                onChange={(e) => setNewHook((prev) => ({ ...prev, hookText: e.target.value }))}
                className="w-full rounded-xl border border-[#ddc6a9] bg-white p-3"
                placeholder="Hook text"
              />
              <select value={newHook.category} onChange={(e) => setNewHook((prev) => ({ ...prev, category: e.target.value }))} className="w-full rounded-xl border border-[#ddc6a9] bg-white p-3">
                {CATEGORY_LIST.filter((cat) => cat !== 'All').map((cat) => <option key={cat}>{cat}</option>)}
              </select>
              <input
                value={newHook.notes}
                onChange={(e) => setNewHook((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full rounded-xl border border-[#ddc6a9] bg-white p-3"
                placeholder="Notes/source"
              />
              <button type="submit" className="rounded-lg bg-espresso px-4 py-2 text-sm text-white">Add to My Vault</button>
            </form>
          </article>
        </section>

        <section className="mt-10 rounded-3xl border border-[#ead9c5] bg-cream p-6 shadow-soft">
          <h2 className="font-serifDisplay text-2xl">Saved Hooks</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="rounded-lg bg-espresso px-3 py-2 text-sm text-white" onClick={exportCsv}>Export saved hooks as CSV</button>
            <button
              type="button"
              className="rounded-lg bg-[#e8cfb5] px-3 py-2 text-sm"
              onClick={() => {
                if (window.confirm('Clear all saved hooks?')) setSavedHooks([]);
              }}
            >
              Clear saved hooks
            </button>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {savedHooks.length === 0 && <p className="text-sm text-[#7f5c40]">No saved hooks yet — save from the Hook Library above.</p>}
            {savedHooks.map((hook) => (
              <article key={`saved-${hook.hookTemplate}`} className="rounded-2xl border border-[#e5d3bf] bg-[#fffdf9] p-4">
                <p className="text-xs text-[#9e7758]">{hook.category}</p>
                <p className="mt-1 font-medium">{hook.hookTemplate}</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" className="rounded-lg bg-espresso px-3 py-1.5 text-xs text-white" onClick={() => navigator.clipboard.writeText(hook.hookTemplate)}>Copy</button>
                  <button type="button" className="rounded-lg bg-[#e5c3a0] px-3 py-1.5 text-xs" onClick={() => setSavedHooks((prev) => prev.filter((item) => item.hookTemplate !== hook.hookTemplate))}>Remove</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-10 border-t border-[#d9bfa4] py-6 text-center text-sm text-[#7a5a41]">
          Creator Hook Vault™ — No API setup required.
        </footer>
      </div>
    </div>
  );
}
