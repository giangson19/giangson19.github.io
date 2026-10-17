---
layout: distill
title: "Encountering Massive Activations in Gemma 3"
description: "Dealing with an extremely large dimension in Gemma 3 models."
thumbnail: assets/img/posts/massive_activations/activation_steering_example.jpg
date: 2026-10-17
tags: machine-learning, deep-learning, interpretability, llm, ai
categories: research
giscus_comments: true
thumbnail: assets/img/posts/massive_activations/activation_steering_example.jpg

authors:
  - name: Giang Son Nguyen
    url: "https://giangson19.github.io/"
    affiliations:
      - url: "https://www.ntu.edu.sg/"
        logo: "/assets/img/ntu_favicon.png"
        logoAlt: "NTU"
  - name: Claude Opus
    url: "https://claude.ai/"
bibliography: massive-activations.bib

toc:
  - name: Preliminaries
  - name: Representation and Steering
  - name: Massive Activations
---

**TL;DR:** While working with Gemma 3 models <d-cite key="gemma3"></d-cite>, I encountered "massive activation" dimensions whose magnitude is about 2000$\times$ the median value. I found exactly one such dimension per model (at the layer I analyzed) in Gemma 3 1B, 4B and 12B, but none in Qwen <d-cite key="qwen3"></d-cite> or Llama <d-cite key="llama3"></d-cite>. These massive activations don't seem to have any causal importance, but their values distort representational analysis by inflating cosine similarity, making every direction look the same (i.e. they make every vector look like it points in the same direction).

## Preliminaries

**Transformers.** LLMs are typically decoder-only transformers <d-cite key="vaswani2017attention"></d-cite>, with many layers of transformer blocks stacked one after another. These models typically take in a sequence of text, tokenize it, and convert each token into a high-dimensional embedding vector in $\mathbb{R}^{d_{model}}$. For a sequence of $n$ tokens, this gives $X \in \mathbb{R}^{n \times d_{model}}$.

**The residual stream.** Conceptually, an LLM can be thought of as a multi-layer model that reads representations, then computes and applies updates to them, then reads the final representations to produce the output. In particular, a transformer block, which itself contains an attention layer and a feed-forward layer, reads from these embeddings, performs some black-box computation, then applies the change to the input embeddings via a residual connection. We call the output of a transformer block an activation vector $h_l \in \mathbb{R}^{d_{model}}$. The outputs of all layers are also called the "residual stream" <d-cite key="elhage2021mathematical"></d-cite>, because information gets read from and written to this stream. Note that $X$ is also $h_0$, i.e. the token embedding is the first step in the residual stream.

<div class="l-page">
  <iframe src="{{ '/assets/html/massive-activations/fig1_residual_stream.html' | relative_url }}" frameborder="0" scrolling="no" height="880px" width="100%"></iframe>
</div>

**Interpretability.** It turns out that the activation vectors are not mere numbers; they contain information about what the LLM has learnt, i.e. how models "represent" the input data. That is to say, if we read the activation vectors, we can identify geometric structures that correspond to human concepts. So, we also sometimes refer to activation vectors as "model representations", especially if we can find specific vectors that seem to represent actual concepts.

## Representation and Steering

**Linear representations.** The most popular realization of this idea is the linear representation hypothesis <d-cite key="mikolov2013linguistic,park2024linear"></d-cite>, which says that LLMs represent concepts as linear directions, i.e. a single vector. The implication of this is that we can use simple vector arithmetic to manipulate and control LLM behavior.

**Linear activation steering.** Let's say the model is processing some negative input $X^{neg}$, has some negative representation $h^{neg}$, and outputs some negative token $Y^{neg}$, but we want a positive output instead. We can directly intervene on $h$ by adding a steering vector $v^{neg \rightarrow pos}$ which points from negative to positive, so that $h^{neg} + v \rightarrow h^{pos}$. The later layers will then read from this representation and produce the positive output $Y^{pos}$ <d-cite key="turner2023activation,zou2023representation"></d-cite>. In practice, this typically works well for concepts that have clear opposites, such as harmful → harmless, or hate → love, but less well for concepts with no clear polarity, such as numbers.

<div class="l-page">
  <iframe src="{{ '/assets/html/massive-activations/fig2_steering.html' | relative_url }}" frameborder="0" scrolling="no" height="700px" width="100%"></iframe>
</div>

This activation steering technique is what I'm working with. To sum up, we can manipulate a model's behavior by directly changing its activation vector, and we can do this by adding a steering vector. How the steering vector is computed is another topic, but typically it's a difference-in-means over some dataset, as in Contrastive Activation Addition (CAA) <d-cite key="rimsky2024steering"></d-cite>.

**Representation analysis.** Another thing we can do is measure how similarly an LLM represents two concepts. And we would reasonably expect model representations to reflect the real world. For example, if we take the representations for coffee and tea, we would expect their similarity to be higher than, say, between coffee and bread, but lower than between coffee and cà phê (the Vietnamese word for coffee). We typically measure similarity by cosine, which has a value between −1 and 1. The closer cosine is to 1, the more similar the representations; 0 means unrelated, and −1 means they point in opposite directions.

## Massive Activations

**How I found them.** In my project, I computed one steering vector per language (four languages in total) for the concept I'm studying. I wanted to know whether the model uses a similar direction for this concept across languages, so the first thing I did was compute the cosine similarity between each pair of language vectors.

For Gemma-3-4B and 12B, the mean pairwise cosine was around 0.96. I initially took this at face value and read it as evidence that the model uses a largely shared, language-independent representation for this concept.

Later, I asked ChatGPT to proofread my draft. Besides the language edits, it noted that 0.96 seemed high for four quite different languages, and asked whether something else could be driving the number. This was a reasonable question, especially since Qwen and Llama were at around 0.66–0.68.

So I looked at the individual dimensions of the vectors. In each Gemma model, one dimension was much larger than the rest. In Gemma-3-4B and 12B, it was over 2000$\times$ larger than the median dimension.

This phenomenon has been reported before, under names such as "outlier dimensions", "rogue dimensions" and "massive activations" <d-cite key="kovaleva2021bert,timkey2021bark,sun2024massive"></d-cite>. I'll call them massive-activation dimensions (MADs).

**Detecting them.** The procedure is simple:

1. For each dimension, compute its average absolute value across the four language vectors.
2. Rank the dimensions by this value.
3. For the top-ranked dimension, compare its value to the median dimension, and compute the fraction of each vector's squared length that it accounts for.

| Model | Ratio to median | Share of squared length |
|---|---|---|
| Gemma-3-1B | 525× | 0.2–52.7% (varies by language) |
| Gemma-3-4B | 2093× | 85.5–92.6% |
| Gemma-3-12B | 2198× | 83.9–93.2% |
| Qwen3-4B | 54× | 0.1–3.8% |
| Qwen3.5-9B | 166× | 0.0–1.3% |
| Llama-3.1-8B | 38× | 0.1–1.9% |

In Gemma-3-4B and 12B, this single dimension accounts for roughly 90% of the vector's squared length. In Qwen and Llama, the top-ranked dimension accounts for at most a few percent.

**Effect on cosine similarity.** Recall that the cosine similarity between two vectors $a$ and $b$ is

$$
\cos(a, b) = \frac{a \cdot b}{\|a\| \, \|b\|}
$$

We can split each vector into two parts: its value in the massive dimension ($M_a$ and $M_b$), and the remaining dimensions ($a'$ and $b'$). Then

$$
\cos(a, b) = \frac{M_a M_b + a' \cdot b'}{\sqrt{M_a^2 + \|a'\|^2}\,\sqrt{M_b^2 + \|b'\|^2}}
$$

When $M_a$ and $M_b$ are both large and have the same sign, the $M$ terms dominate both the numerator and the denominator, and the cosine approaches 1. The term $a' \cdot b'$, which reflects how the vectors differ in the remaining dimensions, contributes very little.

As a toy example, take $a = [1000, 1, 2]$ and $b = [1000, -2, 1]$. In the last two dimensions, these vectors are orthogonal (cosine 0). The full cosine, however, is above 0.99999.

The opposite can also happen. If $M_a$ is large but $M_b$ is small, $a$ points mostly along the massive dimension while $b$ does not, and the cosine is pulled down instead. This is the case for Gemma-3-1B, discussed below.

<div class="l-page">
  <iframe src="{{ '/assets/html/massive-activations/fig3_cosine.html' | relative_url }}" frameborder="0" scrolling="no" height="1100px" width="100%"></iframe>
</div>

After zeroing the massive dimension, the mean pairwise cosine changed as follows:

- Gemma-3-4B: 0.960 → 0.643
- Gemma-3-12B: 0.965 → 0.673
- Qwen and Llama: changed by at most 0.002

After this correction, the Gemma models are in a similar range to Qwen and Llama. Most of the high similarity I first observed came from this one dimension.

Gemma-3-1B behaves differently. Its MAD is large in some languages and small in others (between 0.2% and 52.7% of the squared length), so it makes the language vectors look less similar. Zeroing it raises the mean cosine from 0.540 to 0.642.

This is consistent with earlier observations that a few dominant dimensions can strongly affect cosine similarity between representations <d-cite key="ethayarajh2019contextual,timkey2021bark"></d-cite>.

**Effect on steering.** A large magnitude does not necessarily mean the dimension matters for the model's behavior. To check this, I zeroed the MAD in each steering vector, rescaled the vector to its original norm (so that the overall strength of the intervention stays the same), and re-ran the within-language and cross-language steering experiments.

The results barely changed. The steering success rate (how often steering flips the model's output) changed by less than 1 percentage point on average, and by at most 4 points.

| Model | Mean change | Max change |
|---|---|---|
| Gemma-3-1B | 0.7 pp | 3 pp |
| Gemma-3-4B | 0.4 pp | 2 pp |
| Gemma-3-12B | 0.5 pp | 4 pp |

This suggests that the part of the steering vector responsible for the effect lies in the other dimensions, not in the MAD.

**What I do now.**

- For similarity analysis, I zero the MAD before computing cosine similarity.
- For steering, I leave the vectors unchanged, since the MAD does not affect the results.

**Open questions.** I don't yet know why these dimensions appear in Gemma but not in Qwen or Llama (at least at the layers I checked), or what role they play. Sun et al. <d-cite key="sun2024massive"></d-cite> suggest that massive activations act similarly to bias terms, which would be consistent with them carrying little concept-specific information. I leave this for future work. The practical takeaway for me is to inspect the individual dimensions of a vector before interpreting cosine similarity, especially when the values seem unusually high.
