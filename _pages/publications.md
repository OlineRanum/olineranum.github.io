---
layout: research
title: "Publications"
permalink: /publications/
description: "Publications by Oline Ranum on sign language recognition, translation, data and evaluation."
---

{% include base_path %}
{% assign pubs = site.publications | sort: "date" | reverse %}
{% assign years = pubs | group_by_exp: "p", "p.date | date: '%Y'" %}
{% for year in years %}
<section class="pub-year">
<h2>{{ year.name }}</h2>
<ul>
{% for p in year.items %}<li><strong><a href="{{ p.paperurl }}">{{ p.title | escape }}</a></strong><span>{{ p.authors }}</span><span>{{ p.venue }}</span></li>
{% endfor %}</ul>
</section>
{% endfor %}

<p class="thanks">Also on <a href="{{ site.author.googlescholar }}">Google Scholar</a>.</p>
