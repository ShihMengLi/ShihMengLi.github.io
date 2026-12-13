---
layout: research
title: "Publications"
permalink: /publications/
excerpt: "Research papers by Meng-Li Shih, with project pages, code, and demos."
---

<h1>Publications</h1>
{% for paper in site.data.papers %}
<article class="publication">
  <a class="thumbnail" href="{{ paper.project | default: paper.paper }}" aria-label="{{ paper.title | escape }}">
    <img src="{{ paper.image | relative_url }}" alt="" loading="lazy">
  </a>
  <div>
    <p class="venue">{{ paper.venue }} <span>·</span> {{ paper.year }}</p>
    <h2><a href="{{ paper.paper }}">{{ paper.title | escape }}</a></h2>
    <div class="authors">{{ paper.authors | markdownify }}</div>
    {% include paper-links.html %}
  </div>
</article>
{% endfor %}
