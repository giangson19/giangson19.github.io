---
layout: default
permalink: /publications/
title: Publications
# description: coming soon.
nav: true
nav_order: 2
publication_index: true
---
<div class="post publications-page">
  <h1 class="sr-only">{{ page.title }}</h1>
  <article>
    {% include bib_search.liquid %}

    <div class="publications">
      {% bibliography %}
    </div>
  </article>
</div>
