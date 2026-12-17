---
layout: research
title: "Sitemap"
permalink: /sitemap/
---

{% include base_path %}
<div class="text">
<h2>Pages</h2>
<ul>
{% for l in site.data.navigation.main %}<li><a href="{{ base_path }}{{ l.url }}">{{ l.title }}</a></li>
{% endfor %}<li><a href="{{ base_path }}/publications/">Publications</a></li>
<li><a href="{{ base_path }}/terms/">Terms and privacy</a></li>
</ul>
<h2>Projects</h2>
<ul>
<li><a href="https://olineranum.github.io/beyondBLEU/">Beyond BLEU</a></li>
<li><a href="https://olineranum.github.io/WhatsThePoint/">What's the Point?</a></li>
<li><a href="{{ base_path }}/SignGPT/">SignGPT and the Visual Language Toolkit</a></li>
<li><a href="https://olineranum.github.io/GMVISR/">NGT200</a></li>
<li><a href="https://olineranum.github.io/SAPA/">3D-LEX</a></li>
</ul>
<h2>Posts</h2>
<ul>
{% for post in site.posts %}<li><a href="{{ base_path }}{{ post.url }}">{{ post.title | escape }}</a></li>
{% endfor %}</ul>
</div>
