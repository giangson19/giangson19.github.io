---
layout: default
permalink: /blog/
title: Blog
nav: true
nav_order: 1
pagination:
  enabled: false
  collection: posts
  permalink: /page/:num/
  per_page: 5
  sort_field: date
  sort_reverse: true
  trail:
    before: 1 # The number of links before the current page
    after: 3 # The number of links after the current page
---

<div class="post blog-page">
  <h1 class="sr-only">Writing</h1>
  <header class="writing-header">
    {% if site.display_tags.size > 0 or site.display_categories.size > 0 %}
      <nav class="writing-topics" aria-label="Writing topics">
        {% for tag in site.display_tags %}
          <a href="{{ tag | slugify | prepend: '/blog/tag/' | relative_url }}">#{{ tag }}</a>
        {% endfor %}
        {% for category in site.display_categories %}
          <a href="{{ category | slugify | prepend: '/blog/category/' | relative_url }}">{{ category }}</a>
        {% endfor %}
      </nav>
    {% endif %}
  </header>

  {% if page.pagination.enabled %}
    {% assign postlist = paginator.posts %}
  {% else %}
    {% assign postlist = site.posts %}
  {% endif %}
  {% assign post_groups = postlist | group_by_exp: 'post', "post.date | date: '%Y'" %}
  {% for group in post_groups %}
    <section class="writing-year" aria-labelledby="writing-{{ group.name }}">
      <h2 id="writing-{{ group.name }}">{{ group.name }}</h2>
      <ul class="post-list">
        {% for post in group.items %}
          {% if post.external_source == blank %}
            {% assign read_time = post.content | strip_html | number_of_words | divided_by: 180 | plus: 1 %}
          {% else %}
            {% assign read_time = post.feed_content | strip_html | number_of_words | divided_by: 180 | plus: 1 %}
          {% endif %}
          {% assign post_link = post.url | relative_url %}
          {% if post.redirect contains '://' %}
            {% assign post_link = post.redirect %}
          {% elsif post.redirect != blank %}
            {% assign post_link = post.redirect | relative_url %}
          {% endif %}
          <li>
            <article class="writing-entry{% if post.thumbnail and post.thumbnail != empty %} has-thumbnail{% endif %}">
              <div>
                <h3><a class="post-title" href="{{ post_link }}">{{ post.title }}</a></h3>
                {% if post.description %}<p class="post-description">{{ post.description }}</p>{% endif %}
                <p class="post-meta">
                  <time datetime="{{ post.date | date: '%Y-%m-%d' }}">{{ post.date | date: '%b %-d' }}</time>
                  &middot; {{ read_time }} min read
                  {% if post.featured %}&middot; Selected{% endif %}
                  {% if post.external_source %}&middot; {{ post.external_source }}{% endif %}
                </p>
              </div>
              {% if post.thumbnail and post.thumbnail != empty %}
                <a href="{{ post_link }}" tabindex="-1" aria-hidden="true">
                  <img class="post-thumbnail" src="{{ post.thumbnail | relative_url }}" alt="" loading="lazy" decoding="async">
                </a>
              {% endif %}
            </article>
          </li>
        {% endfor %}
      </ul>
    </section>
  {% endfor %}

  {% if page.pagination.enabled %}{% include pagination.liquid %}{% endif %}
</div>
