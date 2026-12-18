---
layout: page
title: Research Archive
permalink: /research/
description: Cybersecurity and threat intelligence research published by marktsec.
---
<div class="font-mono text-xs text-horo-gold font-semibold mb-5">ARCHIVE // RESEARCH PUBLICATIONS</div>
<h1 class="text-3xl md:text-5xl font-serif font-bold text-white leading-tight">Research <span class="gold-gradient-text italic">archive</span></h1>
<p class="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl mt-5">Technical analysis, threat intelligence reports, malware research, ransomware investigations, and defensive research notes.</p>

<section class="mt-8 flex flex-col gap-3 border-y border-horo-gold/20 py-4 font-mono text-xs" aria-label="Filter research">
  <div class="flex items-center space-x-3 overflow-x-auto pb-1" role="group" aria-label="Filter by topic">
    <span class="text-slate-400 uppercase tracking-wider shrink-0">Topic:</span>
    <button type="button" data-filter="all" aria-pressed="true" class="cat-btn active px-4 py-2 rounded-full border border-horo-gold bg-horo-gold/15 text-horo-gold font-semibold whitespace-nowrap">All Research</button>
    <button type="button" data-filter="threat-intelligence" aria-pressed="false" class="cat-btn px-4 py-2 rounded-full border border-white/10 bg-horo-900/60 text-slate-300 whitespace-nowrap">Threat Intelligence</button>
    <button type="button" data-filter="malware" aria-pressed="false" class="cat-btn px-4 py-2 rounded-full border border-white/10 bg-horo-900/60 text-slate-300 whitespace-nowrap">Malware Analysis</button>
    <button type="button" data-filter="ransomware" aria-pressed="false" class="cat-btn px-4 py-2 rounded-full border border-white/10 bg-horo-900/60 text-slate-300 whitespace-nowrap">Ransomware</button>
    <button type="button" data-filter="detection-engineering" aria-pressed="false" class="cat-btn px-4 py-2 rounded-full border border-white/10 bg-horo-900/60 text-slate-300 whitespace-nowrap">Detection Engineering</button>
  </div>
  <div class="flex items-center space-x-3 overflow-x-auto pb-1" role="group" aria-label="Filter by source">
    <span class="text-slate-400 uppercase tracking-wider shrink-0">Source:</span>
    <button type="button" data-source="all" aria-pressed="true" class="source-btn active px-3.5 py-1.5 rounded-full border border-horo-gold bg-horo-gold/15 text-horo-gold font-semibold whitespace-nowrap">All Sources</button>
    <button type="button" data-source="original" aria-pressed="false" class="source-btn px-3.5 py-1.5 rounded-full border border-white/10 bg-horo-900/60 text-slate-300 whitespace-nowrap">Original</button>
    <button type="button" data-source="external" aria-pressed="false" class="source-btn px-3.5 py-1.5 rounded-full border border-white/10 bg-horo-900/60 text-slate-300 whitespace-nowrap">External Publications</button>
    <button type="button" data-source="archived" aria-pressed="false" class="source-btn px-3.5 py-1.5 rounded-full border border-white/10 bg-horo-900/60 text-slate-300 whitespace-nowrap">Portfolio Archive</button>
  </div>
</section>
<p id="filter-status" class="sr-only" aria-live="polite" aria-atomic="true"></p>

<section data-filter-section class="mt-10 space-y-4">
{% for post in site.posts %}{% assign cats = post.categories | join: ' ' | downcase %}{% assign src = 'original' %}{% if post.origin == 'cybereason-archive' %}{% assign src = 'archived' %}{% endif %}
<article class="article-card archive-card gold-border rounded-xl p-6 md:p-7 group" data-categories="{{ cats }}" data-source="{{ src }}"><div class="flex flex-col md:flex-row md:items-start gap-5"><div class="md:w-32 shrink-0 font-mono text-xs space-y-1"><div class="text-slate-400">{{ post.date | date: "%b %d, %Y" }}</div><div>{% if post.origin == 'cybereason-archive' %}<span class="text-horo-gold/80 font-semibold whitespace-nowrap">◆ ARCHIVED</span>{% else %}<span class="text-emerald-400 font-semibold whitespace-nowrap">◆ ORIGINAL</span>{% endif %}</div></div><div class="flex-1"><div class="flex flex-wrap gap-2 mb-3">{% for category in post.categories %}<span class="px-2 py-1 rounded border border-horo-gold/30 bg-horo-gold/10 text-horo-gold font-mono text-[10px] uppercase">{{ category | replace: '-', ' ' }}</span>{% endfor %}</div><h2 class="font-serif text-xl md:text-2xl font-bold text-white group-hover:text-horo-gold transition-colors"><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>{% if post.excerpt %}<p class="text-slate-300 text-sm leading-relaxed mt-2 max-w-3xl">{{ post.excerpt | strip_html | normalize_whitespace | truncate: 240 }}</p>{% endif %}<div class="flex flex-wrap gap-3 mt-4 font-mono text-xs text-slate-400">{% for tag in post.tags limit:5 %}<span>#{{ tag }}</span>{% endfor %}</div></div><a href="{{ post.url | relative_url }}" class="text-horo-gold font-mono text-xs font-semibold whitespace-nowrap">READ →</a></div></article>
{% else %}<div class="gold-border rounded-xl p-8 text-center text-slate-400 font-mono text-sm">No research has been published yet.</div>{% endfor %}
</section>

{% if site.data.external_articles.size > 0 %}
<section id="external-publications" data-filter-section class="mt-14 space-y-6">
  <div class="border-b border-horo-gold/20 pb-4">
    <div class="font-mono text-xs text-horo-gold font-semibold tracking-widest mb-2">EXTERNAL // PUBLICATIONS</div>
    <h2 class="text-2xl md:text-3xl font-serif font-bold text-white">External <span class="gold-gradient-text italic">Publications</span></h2>
    <p class="text-slate-300 text-sm leading-relaxed mt-2 max-w-3xl">Selected threat intelligence and malware research published externally on LevelBlue.</p>
  </div>
  <div class="space-y-4">
  {% assign external_posts = site.data.external_articles | sort: "date" | reverse %}{% for item in external_posts %}{% assign ext_cats = item.categories | join: ' ' | downcase %}
  <article class="article-card archive-card gold-border rounded-xl p-6 md:p-7 group" data-categories="{{ ext_cats }}" data-source="external"><div class="flex flex-col md:flex-row md:items-start gap-5"><div class="md:w-32 shrink-0 font-mono text-xs space-y-1"><div class="text-slate-400">{{ item.date | date: "%b %d, %Y" }}</div><div><span class="text-horo-goldLight font-semibold whitespace-nowrap">◆ EXTERNAL</span></div></div><div class="flex-1"><div class="flex flex-wrap gap-2 mb-3">{% for category in item.categories %}<span class="px-2 py-1 rounded border border-horo-gold/30 bg-horo-gold/10 text-horo-gold font-mono text-[10px] uppercase">{{ category | replace: '-', ' ' }}</span>{% endfor %}</div><h3 class="font-serif text-xl md:text-2xl font-bold text-white group-hover:text-horo-gold transition-colors"><a href="{{ item.url }}" target="_blank" rel="noopener noreferrer">{{ item.title | escape }}</a></h3>{% if item.excerpt %}<p class="text-slate-300 text-sm leading-relaxed mt-2 max-w-3xl">{{ item.excerpt | strip_html | normalize_whitespace | truncate: 240 }}</p>{% endif %}<div class="flex flex-wrap gap-3 mt-4 font-mono text-xs text-slate-400">{% for tag in item.tags limit:5 %}<span>#{{ tag }}</span>{% endfor %}</div></div><a href="{{ item.url }}" target="_blank" rel="noopener noreferrer" class="text-horo-gold font-mono text-xs font-semibold whitespace-nowrap">READ ARTICLE ↗</a></div></article>
  {% endfor %}
  </div>
</section>
{% endif %}

<div id="no-filter-results" class="hidden mt-10 gold-border rounded-xl p-8 text-center text-slate-400 font-mono text-sm">No research publications match the selected filters.</div>
