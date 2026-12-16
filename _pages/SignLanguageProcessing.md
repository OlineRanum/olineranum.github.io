---
layout: research
title: "Research"
permalink: /SignLanguageProcessing/
lede: "My research is about how computers can recognise, translate and produce sign languages. I focus on adapting models to natural signed discourse, including the grammatical use of space, productive signing and non-lexical structures. The majority of my work centres around the question:"
description: "Oline Ranum's research on sign language processing: adapting data, models and evaluation for sign language recognition, translation and production to natural signed discourse."
---

<div class="text core">
  <p class="guiding">How can we ground sign language models in the full depth of visual languages?</p>
</div>

<section id="why">
  <div class="section-head"><h2>Adapting technology to sign language</h2></div>
  <div class="text">
    <p>Language technology should support people in the way they already communicate, rather than asking them to adjust to the technology. Responsible sign language technology therefore needs to accommodate the full range of ways people sign, so as not to undermine the languages and cultures it is intended to support.</p>
    <p>Current trends in AI research are not yet well aligned with this idea, with what we know from sign language linguistics, or with <a href="https://arxiv.org/abs/2610.00881">the interests of Deaf communities</a>. Linguistic research on sign languages is still young, but it already describes a broad span of semiotic strategies, such as depicting shapes and movements, re-enacting actions and scenes, and using the signing space to organise and reference information. Many of these strategies have no fixed mapping between form and meaning, and are understood from context and visual resemblance.</p>
    <p>Sign language models, in contrast, have largely inherited methods made for spoken and written language, where a sentence can be treated as a sequence of words from a known vocabulary. Grounding them in the full depth of visual languages means aligning the research with the languages themselves, and with the people who use them.</p>
  </div>
</section>

<section id="pipeline">
  <div class="section-head"><h2>What we ask models to learn</h2></div>
  <div class="text">
    <p>The gap is easiest to see in how most current systems are set up. A video goes in and is processed by a neural network, typically a transformer or a graph network. A sequence of words comes out, or of glosses, which are written labels for individual signs.</p>
  </div>
  <div class="pipe" role="img" aria-label="The standard pipeline: a sign language video goes into a model, typically a transformer or graph network, which outputs a sequence of words or glosses.">
    <div class="io"><i class="fa-solid fa-film" aria-hidden="true"></i><strong>Video</strong><span>frames or body poses</span></div>
    <div class="arrow" aria-hidden="true"></div>
    <div class="box"><strong>Model</strong><span>transformer or graph network</span></div>
    <div class="arrow" aria-hidden="true"></div>
    <div class="io"><span class="tokens" aria-hidden="true"><b></b><b></b><b></b><b></b></span><strong>Words or glosses</strong><span>one after another</span></div>
  </div>
  <div class="learns">
    <div><strong>What it is trained to do</strong>Produce the same words or glosses as a reference.</div>
    <div><strong>What is left implicit</strong>How the hands, face, body and space work together to express the meaning.</div>
  </div>
  <div class="text">
    <p>How signing carries meaning is left for the model to work out on its own. This is difficult for several reasons:</p>
  </div>
  <ul class="issues">
    <li><strong>The labels are underspecified.</strong> Sentences and glosses are only a projection of what was signed, and do not capture everything that was conveyed.</li>
    <li><strong>Signing is simultaneous and non-linear.</strong> Information is conveyed simultaneously and connected through space, not only linearly and sequentially.</li>
    <li><strong>Productive signing does not repeat.</strong> It is created anew each time and depends on context and visual resemblance. Without repeated examples, it is difficult for models to learn.</li>
    <li><strong>There are easier ways to score well.</strong> A model can match a reference sentence by learning which words are likely. We then cannot tell which models are getting better at understanding signing, and which are only getting better at mimicking spoken language.</li>
  </ul>
</section>

<section id="foundations">
  <div class="section-head"><h2>Shared foundations</h2></div>
  <div class="text">
    <p>No one solves this alone. Two joint efforts lay the groundwork: a review of where the field stands, and a toolkit that makes it easier to build on.</p>
  </div>
  <ul class="work">
    <li style="--c:#4A6750;--l:#e8ede1">
      <img src="{{ base_path }}/images/projects/icons/review.svg" alt="">
      <div>
        <p class="venue">Annual Review of Linguistics</p>
        <h3><a href="https://arxiv.org/abs/2610.00881">Machine Translation for Sign Languages</a></h3>
        <p>New to the field? This review covers the linguistics of sign languages, how recognition, translation and production have developed, and the ethics of data and community involvement.</p>
        <p class="with">Mercanoglu Sincan, Pelykh, Fish, Walsh, Low, Sahin, Ranum, Asasi, Emery, Bowden</p>
      </div>
    </li>
    <li style="--c:#1d4ed8;--l:#e7eef9">
      <img src="{{ base_path }}/images/projects/icons/vlt.svg" alt="">
      <div>
        <p class="venue">LREC 2026 Workshop · SignGPT</p>
        <h3><a href="{{ base_path }}/SignGPT/">Visual Language Toolkit</a></h3>
        <p>Existing sign language models, data processing and metrics in one Python package, so that each researcher does not have to rebuild the same foundations. Part of the SignGPT project.</p>
        <p class="with">Brown, Ranum, Fish, Proctor, Woll, Bowden, Cormier</p>
      </div>
    </li>
  </ul>
</section>

<section id="directions">
  <div class="section-head"><h2>Towards natural signing</h2></div>
  <div class="text">
    <p>In my own research, I work on bringing models closer to natural signing from three sides:</p>
  </div>
  <div class="areas">
    <a href="#data"><span class="n">1</span><strong>Data</strong><span>What should datasets capture to support the task they are built for?</span></a>
    <a href="#modelling"><span class="n">2</span><strong>Modelling</strong><span>How can models learn from natural signing, with all its strategies and structures?</span></a>
    <a href="#evaluation"><span class="n">3</span><strong>Evaluation</strong><span>How do we measure how much of the signed content a model has understood, and what it misses?</span></a>
  </div>
  <div class="text">
    <p>The three depend on each other. What is not annotated is hard to model, and what is not measured cannot be shown to improve.</p>
  </div>

  <h3 class="dir" id="data">1. Data</h3>
  <div class="text">
    <p>Most benchmarks are built from interpreted broadcasts or narrow topics, which differ from everyday conversation between Deaf people. Models trained and tested on them tell us little about natural signing.</p>
    <p>Linguistic corpora offer a better starting point. They contain conversations between Deaf people, recorded with informed consent, with parts annotated in far greater detail, including structures beyond the lexicon. They are small for the range of language they cover, and none is yet an established benchmark for translation. Part of my work is to help change this, with corpora such as:</p>
  </div>
  <ul class="corpora">
    <li><a href="https://bslcorpusproject.org/">
      <span class="name"><strong>BSL Corpus</strong>British Sign Language</span>
      <span class="stats"><span><b>249</b> people</span><span><b>125</b> hours</span><span><b>8</b> cities</span><em>Conversations, interviews and stories</em></span>
    </a></li>
    <li><a href="https://www.corpusngt.nl/">
      <span class="name"><strong>Corpus NGT</strong>Sign Language of the Netherlands</span>
      <span class="stats"><span><b>100</b> people</span><span><b>72</b> hours</span><span><b>~2007</b> recorded</span><em>Stories and discussions in pairs</em></span>
    </a></li>
    <li><a href="https://www.sign-lang.uni-hamburg.de/meinedgs/ling/start_en.html">
      <span class="name"><strong>Public DGS Corpus</strong>German Sign Language</span>
      <span class="stats"><span><b>330</b> people</span><span><b>50</b> hours public</span><span><b>13</b> regions</span><em>Free conversation, discussions and stories</em></span>
    </a></li>
    <li><a href="https://www.nii.ac.jp/dsc/idr/en/rdata/JSL/">
      <span class="name"><strong>JSL Corpus</strong>Japanese Sign Language</span>
      <span class="stats"><span><b>122</b> people</span><span><b>7</b> prefectures</span><span><b>2012–16</b> recorded</span><em>Dialogues and stories in pairs</em></span>
    </a></li>
  </ul>

  <h3 class="dir" id="modelling">2. Modelling</h3>
  <div class="text">
    <p>In natural signing, people point to locations in space to refer back to someone or something, use depicting signs to show shape and movement, and shift into the role of others. It is largely unknown what current models learn about structures like these. I started with pointing signs, which are frequent and comparatively tractable.</p>
  </div>
  <ul class="work one">
    <li style="--c:#85561b;--l:#f4ecdc">
      <img src="{{ base_path }}/images/projects/icons/whatsthepoint.svg" alt="">
      <div>
        <p class="venue pending">Under review</p>
        <h3><a href="https://olineranum.github.io/WhatsThePoint/">What's the Point?</a></h3>
        <p class="key"><b>96% to 49%</b> error on pointing signs</p>
        <p>A strong recogniser for British Sign Language misses almost all pointing signs, even when its overall score looks competitive. We add an expert that detects pointing signs and tracks the entities they refer to. It roughly halves the error, without retraining the recogniser.</p>
        <p class="with">Ranum, Hadfield, Bowden</p>
      </div>
    </li>
  </ul>

  <h3 class="dir" id="evaluation">3. Evaluation</h3>
  <div class="text">
    <p>In language learning, we rarely ask for an exact phrasing. We ask what was conveyed: who acted, what happened, and under what conditions. Sign language translation should be evaluated in the same way.</p>
  </div>
  <ul class="work one">
    <li style="--c:#6d28d9;--l:#f1ecf8">
      <img src="{{ base_path }}/images/projects/icons/beyondbleu.svg" alt="">
      <div>
        <p class="venue">WACV 2027</p>
        <h3><a href="https://olineranum.github.io/beyondBLEU/">Beyond BLEU</a></h3>
        <p class="key"><b>7.3 BLEU-4</b> with hands and face masked</p>
        <p>With the signer's hands and face both masked, gloss-free systems still score 7.3 on Phoenix-2014T, about three times the gap that separates current systems. A gain in BLEU-4 is therefore not proof of better sign understanding. We propose a question-answering protocol that measures how much of the salient content a translation preserves.</p>
        <p class="with">Ranum, Fish, Hadfield, Bowden</p>
      </div>
    </li>
  </ul>
  <p class="open"><strong>In progress:</strong> bringing this kind of evaluation to natural conversation, with benchmarks built on the linguistic corpora above.</p>
</section>

<section id="earlier">
  <div class="section-head"><h2>Earlier work</h2></div>
  <div class="text">
    <p>During my master's at the University of Amsterdam, I worked on 3D data for sign language. <a href="https://olineranum.github.io/SAPA/">3D-LEX</a> captures 2,000 signs with motion capture, and <a href="https://olineranum.github.io/GMVISR/">NGT200</a> tests how well models recognise signs from different angles.</p>
  </div>
</section>

<div class="closing">
  <p class="side-label">In short</p>
  <p class="q">By expanding the task into its full depth, we can ground our models in an understanding that begins to reflect the vast and rich landscapes of visual languages.</p>
</div>

<p class="thanks">My current work is at the <a href="https://cogvis-cvssp.github.io/">CogVis Lab</a>, University of Surrey, and within SignGPT with the University of Oxford and University College London. <a href="{{ base_path }}/bio/">More about my background</a></p>
