---
layout: default
title: Sean Moran
---

<article class="home-page">
  <header class="home-hero">
    <div class="hero-text">
      <h1>Hi, I’m Sean.</h1>
      <p class="lede">I build AI systems for a living. Outside work I try new models and tools as they land, pick a question I can’t stop thinking about, build the smallest thing that answers it, and write up what I find. Lately those questions are mostly about AI safety: systems whose decisions we can explain, and that keep working when the data shifts.</p>
      <p class="speaking">I’m happy to speak at academic and industry conferences in London, and I don’t charge a fee. {% include email.html subject="Speaking invitation" %} me.</p>
</div>
    <figure class="hero-figure">
      <p class="hero-title">Animated research: relevance models <button type="button" class="hero-next" aria-label="Show the next animation">Next →</button></p>
      <canvas id="simplex" aria-label="Interactive triangle: each corner is a word, documents are points, and overlapping hills show which word mixes are likely. A new document follows the pointer; clicking adds it." role="img"></canvas>
      <figcaption>Each corner is a word; every point inside is a mix of the three. Each document sits at its own mix and spreads a little probability around itself, so the hills show what text in the collection looks like. To search, weight each document by how likely it is to have produced the query, blend their mixes into a relevance model, and rank documents by how close they sit to it. Move to try a document, click to add it, double-click to reset. From the 2004 thesis of Victor Lavrenko, my PhD supervisor at Edinburgh, where we worked on image annotation and <a href="/research/">learning to hash</a>.</figcaption>
      <a class="scroll-cue" href="#recently">Recently ↓</a>
    </figure>
    <figure class="hero-figure" hidden>
      <p class="hero-title">Animated research: image annotation <button type="button" class="hero-next" aria-label="Show the next animation">Next →</button></p>
      <canvas id="genmodel" tabindex="0" aria-label="Interactive graphical model: a hidden theta, one training image, generates three words and three picture regions. Left alone it draws samples; clicking a region, or pressing 1, 2 or 3, makes it guess the words for those regions instead." role="img"></canvas>
      <figcaption>A picture and its caption share a hidden θ: one training image. Left alone, the model picks an image and draws words and regions from it. Click a region to run it backwards: images likely to have produced those regions get more weight, and their captions blend into the words on the left. Here each word is picked on its own; in my <a href="/pdfs/bscrm_bmvc_paper.pdf">BMVC 2011</a> paper with Victor Lavrenko we chose the whole tag set together with a beam search, which recovered more rare words.</figcaption>
      <a class="scroll-cue" href="#recently">Recently ↓</a>
    </figure>
    <figure class="hero-figure" hidden>
      <p class="hero-title">Animated research: kernel density <button type="button" class="hero-next" aria-label="Show the next animation">Next →</button></p>
      <canvas id="kde" tabindex="0" aria-label="Interactive plot: three region feature vectors from one training image, each with a Gaussian bump. Generated regions appear as dots, each one a training region plus random noise. Click or press Enter to draw one; the slider sets the bump width." role="img"></canvas>
      <label class="hero-control" for="kde-sigma">Bump width σ <input id="kde-sigma" type="range" min="0.02" max="0.2" step="0.01" value="0.07"> <span id="kde-sigma-val">0.07</span></label>
      <figcaption>One training image, tiger in grass, stores its regions as points in feature space with a Gaussian bump on each. A generated region is one of those points plus random noise, so the dots fill in the bumps. Click to draw one, double-click to clear. In my <a href="/pdfs/bscrm_bmvc_paper.pdf">BMVC 2011</a> paper with Victor Lavrenko, a peakier, heavier-tailed bump raised annotation F1 on Corel from 17% to 23%.</figcaption>
      <a class="scroll-cue" href="#recently">Recently ↓</a>
    </figure>
    <figure class="hero-figure" hidden>
      <p class="hero-title">Animated research: three-charge equilibria <button type="button" class="hero-next" aria-label="Show the next animation">Next →</button></p>
      <canvas id="charges" aria-label="Contour map of the potential of three positive charges at the corners of a triangle, with each equilibrium point marked by type. The list below the controls gives each equilibrium's type and coordinates." aria-describedby="charges-status" role="img"></canvas>
      <ul class="charges-legend" aria-hidden="true">
        <li><span class="charges-key charges-key-min"></span>minimum</li>
        <li><span class="charges-key charges-key-saddle"></span>saddle</li>
        <li><span class="charges-key charges-key-degenerate"></span>degenerate</li>
        <li><span class="charges-key charges-key-source"></span>charge</li>
      </ul>
      <p id="charges-status" class="charges-status" aria-live="polite"></p>
      <div class="charges-controls">
        <label class="hero-control" for="charges-alpha">Exponent α <input id="charges-alpha" type="range" min="0.1" max="3" step="0.01" value="0.5"> <span id="charges-alpha-val">0.50</span></label>
        <label class="hero-control" for="charges-q">Apex charge q <span class="charges-range"><input id="charges-q" type="range" min="0" max="300" step="1" value="150"><span class="charges-ticks" aria-hidden="true"><span>q<sub>h</sub></span><span>q<sub>*</sub></span></span></span> <span id="charges-q-val"></span></label>
      </div>
      <div id="charges-presets" class="charges-presets" role="group" aria-label="Presets for the apex charge">
        <button type="button" data-u="20" aria-pressed="false">2: weak q</button>
        <button type="button" data-u="100" aria-pressed="false">q = q<sub>h</sub></button>
        <button type="button" data-u="150" aria-pressed="false">4 equilibria</button>
        <button type="button" data-u="200" aria-pressed="false">q = q<sub>*</sub></button>
        <button type="button" data-u="280" aria-pressed="false">2: strong q</button>
        <button type="button" data-reset>Reset</button>
      </div>
      <ol id="charges-list" class="charges-list" aria-label="Equilibrium points"></ol>
      <figcaption>Equilibria are where the forces cancel. Minima and saddles are classified within the plane. Two charges of 1 sit at the base and a charge q at the apex, each with potential q/r<sup>2α</sup>; α = 0.5 gives the ordinary Coulomb 1/r. Three positive charges can have at most four equilibria, and when four occur there is one minimum and three saddles. Slide q to watch points appear, merge and disappear at q<sub>h</sub> and q<sub>*</sub>. The theorem covers every α &gt; 0; the slider explores 0.1 to 3, and the positions shown are computed numerically. From my <a href="/research/riesz-charges/">2026 manuscript</a> with Francesco Cordella.</figcaption>
      <a class="scroll-cue" href="#recently">Recently ↓</a>
    </figure>
    <script>
      // Show one hero figure: a random one on arrival, or the one a #id deep link points into. "Next" cycles
      // through them. Each widget script initialises only if its figure is visible when it runs, so a
      // figure shown for the first time gets its script run again.
      (function () {
        var f = document.querySelectorAll('.hero-figure'), h = location.hash.slice(1), t = h && document.getElementById(h), k = -1;
        for (var i = 0; i < f.length; i++) if (t && f[i].contains(t)) k = i;
        if (k < 0) k = Math.floor(Math.random() * f.length);
        for (i = 0; i < f.length; i++) { f[i].hidden = i !== k; if (i === k) f[i].dataset.ready = '1'; }
        function show(n) {
          var fig = f[n], c = fig.querySelector('canvas');
          for (var i = 0; i < f.length; i++) f[i].hidden = i !== n;
          if (!fig.dataset.ready) {
            fig.dataset.ready = '1';
            var old = document.querySelector('script[src*="/assets/js/' + c.id + '.js"]');
            if (old) { var s = document.createElement('script'); s.src = old.src; document.body.appendChild(s); }
          } else {
            window.dispatchEvent(new Event('resize'));
          }
          fig.querySelector('.hero-next').focus({ preventScroll: true });
        }
        document.addEventListener('click', function (e) {
          if (!e.target.closest('.hero-next')) return;
          for (var i = 0; i < f.length; i++) if (!f[i].hidden) return show((i + 1) % f.length);
        });
      })();
    </script>
  </header>

  <section class="content-section" aria-labelledby="recently">
    <h2 id="recently">Recently</h2>
    <ul class="card-grid" data-show="4">
      <li class="card">
        <a class="card-img" href="https://aiadvances.org/what-anthropics-workforce-data-says-about-ai-at-work-67103329c989" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/anthropic-employment.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://aiadvances.org/what-anthropics-workforce-data-says-about-ai-at-work-67103329c989" target="_blank" rel="noopener">What Anthropic’s workforce data says about AI at work</a></h3>
        <p>Junior technical hires fell from 27% to 9% while the company tripled, and agents spend about 80% of interactive sessions waiting for a person.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://medium.com/@sean.j.moran/finding-the-riemann-zeros-in-a-fourier-transform-of-the-primes-11a1cb7fae10" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/riemann-zeros-fft.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://medium.com/@sean.j.moran/finding-the-riemann-zeros-in-a-fourier-transform-of-the-primes-11a1cb7fae10" target="_blank" rel="noopener">Finding the Riemann zeros in a Fourier transform of the primes</a></h3>
        <p>A Fourier transform of the prime counts up to a trillion recovers all 79 zeta zeros below 200.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://medium.com/@sean.j.moran/looking-for-an-edge-in-the-uk-lotto-no-ball-bias-a-54p-loss-per-1-and-must-be-won-draws-05774c7f257b" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/uk-lotto-edge.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://medium.com/@sean.j.moran/looking-for-an-edge-in-the-uk-lotto-no-ball-bias-a-54p-loss-per-1-and-must-be-won-draws-05774c7f257b" target="_blank" rel="noopener">Looking for an edge in the UK Lotto</a></h3>
        <p>Three ways a player might beat it, tested on 32 years of draws: the balls look fair, avoiding popular numbers is worth a third of a penny per pound, and about 3 in 10 Must Be Won draws since 2018 were worth slightly more than a ticket.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://towardsdatascience.com/timestral-t0-tabby-and-morpheus-20-compared-on-gift-eval/" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/tsfm-four-way.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://towardsdatascience.com/timestral-t0-tabby-and-morpheus-20-compared-on-gift-eval/" target="_blank" rel="noopener">Timestral, t0, Tabby, and Morpheus-2.0 compared on GIFT-Eval</a></h3>
        <p>I re-ran three open time-series foundation models and reproduced their published scores. All four models scale, patch and predict quantiles; the real split is how series share information. <a href="https://github.com/sjmoran/tsfm-gifteval-rerun" target="_blank" rel="noopener">Code</a>.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://towardsdatascience.com/what-openais-719-math-papers-mean-for-data-science/" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/openai-719-maths-papers.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://towardsdatascience.com/what-openais-719-math-papers-mean-for-data-science/" target="_blank" rel="noopener">What OpenAI’s 719 Math Papers Mean for Data Science</a></h3>
        <p>OpenAI released 719 machine-generated math papers in 372 groups of related results.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://towardsdatascience.com/how-a-frontier-model-gets-built-read-from-the-kimi-k3-report/" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/kimi-k3-report.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://towardsdatascience.com/how-a-frontier-model-gets-built-read-from-the-kimi-k3-report/" target="_blank" rel="noopener">How a Frontier Model Gets Built, Read from the Kimi K3 Report</a></h3>
        <p>Moonshot's Kimi K3 is a 2.8-trillion-parameter open-weight model that ranks near the top of third-party leaderboards — yet the report shows most of the work isn't the architecture.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://medium.com/towards-artificial-intelligence/tokenops-ai-token-spend-is-infrastructure-not-impact-8fefadd99574" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/tokenops-delivery-stack.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://medium.com/towards-artificial-intelligence/tokenops-ai-token-spend-is-infrastructure-not-impact-8fefadd99574" target="_blank" rel="noopener">Measuring Agentic AI Spend Against Delivery</a></h3>
        <p>Attributing AI spend to the work it supported, the way FinOps attributed cloud spend to business value.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://medium.com/data-science-collective/effective-claude-code-workflows-in-2026-what-changed-and-what-works-now-c93ebc6f8f50" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/claude-workflows-2026.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://medium.com/data-science-collective/effective-claude-code-workflows-in-2026-what-changed-and-what-works-now-c93ebc6f8f50" target="_blank" rel="noopener">Effective Claude Code Workflows in 2026: What Changed and What Works Now</a></h3>
        <p>How to get the most out of Claude Code today, why the harness around the model matters more than the model alone, and what to drop from the 2025 playbook.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://medium.com/@sean.j.moran/ai-agents-need-more-than-job-orchestration-43e493bb4749" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/agent-orchestration.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://medium.com/@sean.j.moran/ai-agents-need-more-than-job-orchestration-43e493bb4749" target="_blank" rel="noopener">AI Agents Need More Than Job Orchestration</a></h3>
        <p>Not all agents are jobs with a clear endpoint.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://medium.com/@sean.j.moran/llm-agents-are-still-in-the-age-of-phone-whistling-4fc2b4758477" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/phone-whistling.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://medium.com/@sean.j.moran/llm-agents-are-still-in-the-age-of-phone-whistling-4fc2b4758477" target="_blank" rel="noopener">Prompt Injection Is an In-Band Signalling Problem</a></h3>
        <p>A false alarm in Claude Code, a 1960s phone whistle, and why the agent harness, not the model, has to keep instructions apart from untrusted content.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://medium.com/@sean.j.moran/before-chatgpt-the-2017-openai-emails-are-a-time-capsule-from-the-pre-transformer-agi-race-8f3a5d2a597c" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/writing/before-chatgpt.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://medium.com/@sean.j.moran/before-chatgpt-the-2017-openai-emails-are-a-time-capsule-from-the-pre-transformer-agi-race-8f3a5d2a597c" target="_blank" rel="noopener">Before ChatGPT: The 2017 OpenAI Emails Are a Time Capsule from the Pre-Transformer AGI Race</a></h3>
        <p>The released OpenAI emails, read as a record of how AGI strategy looked in the year before the transformer architecture reshaped the field.</p>
      </li>
    </ul>
    <p class="more-link"><a href="/writing/">All writing</a></p>
  </section>

  <section class="content-section" aria-labelledby="built">
    <h2 id="built">Things I’ve built</h2>
    <ul class="card-grid" data-show="3">
      <li class="card">
        <a class="card-img" href="https://sjmoran.github.io/bitbudget/" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/projects/bitbudget.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://sjmoran.github.io/bitbudget/" target="_blank" rel="noopener">BitBudget</a></h3>
        <p>An open benchmark of retrieval quality per byte. One-bit codes with re-ranking match full precision at 32× compression. <a href="https://github.com/sjmoran/bitbudget" target="_blank" rel="noopener">Code</a>.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://huggingface.co/spaces/sjmoran/the-corpus-is-the-model" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/projects/corpus-is-the-model.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://huggingface.co/spaces/sjmoran/the-corpus-is-the-model" target="_blank" rel="noopener">The Corpus is the Model</a></h3>
        <p>A training-free image tagger whose every prediction traces back to examples in the corpus. Runs in the browser; give it a few seconds to wake up.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://github.com/sjmoran/claude-academic-prose" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/projects/claude-academic-prose.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://github.com/sjmoran/claude-academic-prose" target="_blank" rel="noopener">claude-academic-prose</a></h3>
        <p>A Claude Code skill that strips hype from scientific writing and ties each claim to its evidence.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://github.com/sjmoran/deep_local_parametric_filters" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/projects/deeplpf.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://github.com/sjmoran/deep_local_parametric_filters" target="_blank" rel="noopener">DeepLPF</a></h3>
        <p>Image enhancement with learned graduated, elliptical and polynomial filters, so you can see what the network chose to do. CVPR 2020.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://github.com/jpmorganchase/codequest" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/projects/codequest.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://github.com/jpmorganchase/codequest" target="_blank" rel="noopener">CodeQUEST</a></h3>
        <p>An LLM loop that evaluates code quality and then improves the code. ISSREW 2025.</p>
      </li>
      <li class="card">
        <a class="card-img" href="https://huggingface.co/datasets/sjmoran/arxiv-tagged-papers" target="_blank" rel="noopener" aria-hidden="true" tabindex="-1"><img src="/img/projects/arxiv.jpg" alt="" loading="lazy"></a>
        <h3><a href="https://huggingface.co/datasets/sjmoran/arxiv-tagged-papers" target="_blank" rel="noopener">arxiv-tagged-papers</a></h3>
        <p>Semantic keyword tags for 3M+ arXiv papers, as an open dataset.</p>
      </li>
    </ul>
    <p class="more-link"><a href="/talks/">More code, datasets and talks</a></p>
  </section>

  <section class="content-section" aria-labelledby="worked">
    <h2 id="worked">Where I’ve worked</h2>
    <ol class="timeline">
      <li><span class="when">2025–now</span><div><strong>Vergence AI</strong>, the joint venture of Palantir and Altren AI, an enterprise AI transformation company spun out of TWG Global. Head of AI (UK). My team builds AI systems with clients and ships them to production.</div></li>
      <li><span class="when">2020–2025</span><div><strong>J.P. Morgan.</strong> Co-founded the CTO Applied Research group, now <a href="https://www.jpmorganchase.com/about/technology/research/applied-research" target="_blank" rel="noopener">Global Technology Applied Research</a>, then founded a production-AI team that grew to 45+ people.</div></li>
      <li><span class="when">2018–2020</span><div><strong>Huawei</strong>, London research lab. Image-enhancement models for phones, including <a href="https://arxiv.org/abs/2003.13985" target="_blank" rel="noopener">DeepLPF</a> (CVPR 2020).</div></li>
      <li><span class="when">2016–2018</span><div><strong>Synpromics.</strong> First ML hire at a gene-therapy startup, later acquired by AskBio.</div></li>
      <li><span class="when">2010–2016</span><div><strong>University of Edinburgh.</strong> Research contracts and a PhD in AI with Victor Lavrenko, on learning to hash for large-scale retrieval.</div></li>
      <li><span class="when">2005–2008</span><div><strong>Deutsche Bank.</strong> Software engineer in Commodities Technology, building power-scheduling and gas-trading systems.</div></li>
    </ol>
    <p class="more-link"><a href="/research/">Research</a> (40+ papers, 20+ US patents) · <a href="{{ site.cv_pdf }}">Full CV</a> · <a href="{{ site.linkedin_url }}" target="_blank" rel="noopener">LinkedIn</a></p>
  </section>



</article>

<script src="/assets/js/simplex.js?v={{ site.github.build_revision }}" defer></script>
<script src="/assets/js/genmodel.js?v={{ site.github.build_revision }}" defer></script>
<script src="/assets/js/kde.js?v={{ site.github.build_revision }}" defer></script>
<script src="/assets/js/charges-math.js?v={{ site.github.build_revision }}" defer></script>
<script src="/assets/js/charges.js?v={{ site.github.build_revision }}" defer></script>
