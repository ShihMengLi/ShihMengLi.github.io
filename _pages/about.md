---
layout: research
permalink: /
title: "Meng-Li Shih"
excerpt: "I study how to reconstruct 3D scenes and generate new viewpoints from everyday photographs and handheld videos."
redirect_from:
  - /about/
  - /about.html
  - /home/
  - /home.html
---

<header class="intro">
  <div class="identity">
    <h1>{{ site.name }}</h1>
    <p class="topics"><span>{{ site.author.bio | replace: ' · ', '</span> <span>' }}</span></p>
  </div>
  <div class="bio" markdown="1">
I'm a Ph.D. student in [GRAIL](https://grail.cs.washington.edu/) at the University of Washington, advised by [Prof. Brian Curless](https://homes.cs.washington.edu/~curless/).

I reconstruct 3D scenes and motion from everyday photos and handheld videos. I use this geometry to guide video generation and render views the camera never captured. I'm especially interested in how these methods can support creative tools, augmented reality, and robotics.

I'm looking for **research or engineering roles** in 3D vision and video generation.
  </div>
  <div class="portrait">
    <img src="{{ site.author.avatar | prepend: '/images/' | relative_url }}" width="192" height="192" alt="Meng-Li Shih">
    <span>{{ site.author.location }}</span>
  </div>
</header>

<section class="research" aria-labelledby="research-heading">
  <div class="section-heading">
    <h2 id="research-heading">From everyday captures to new perspectives</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
  </div>
  {% for paper in site.data.papers %}
  {% if paper.demo %}
  {% assign demo = paper.demo %}
  <article class="feature" id="{{ demo.title | slugify }}">
    <figure>
      <div class="demo">
        {% if demo.still %}<img src="{{ '/assets/demos/' | relative_url }}{{ demo.still }}" alt="" loading="lazy" width="{{ demo.width }}" height="{{ demo.height }}">{% endif %}
        <video controls muted loop playsinline preload="none" width="{{ demo.width }}" height="{{ demo.height }}"
               aria-label="{{ demo.title }}. {{ demo.left }} on the left, {{ demo.right | downcase }} on the right."
               poster="{{ '/assets/demos/' | relative_url }}{{ demo.clip }}.jpg"
               src="{{ '/assets/demos/' | relative_url }}{{ demo.clip }}.mp4"></video>
      </div>
      <figcaption><span>{{ demo.left }}</span><span>{{ demo.right }}</span></figcaption>
    </figure>
    <div>
      <p class="venue">{{ paper.venue }} <span>·</span> {{ paper.year }}</p>
      <h3><a href="{{ paper.project }}">{{ demo.title }}</a></h3>
      <p>{{ demo.summary }}</p>
      {% include paper-links.html %}
    </div>
  </article>
  {% endif %}
  {% endfor %}
</section>

<section class="background" markdown="1">
## Background

I've also worked with [Prof. Min Sun](https://aliensunmin.github.io/) at National Tsing Hua University, [Prof. Jia-Bin Huang](https://jbhuang0604.github.io/) at Virginia Tech, and [Dr. Johannes Kopf](https://johanneskopf.de/) at Facebook.
</section>

<script defer src="{{ '/assets/js/demos.js' | relative_url }}"></script>
