---
title: 에피그래프와 닫힌 볼록함수
title_en: Epigraphs and Closed Convex Functions
aliases: [에피그래프, 닫힌 볼록함수, epigraph, closed convex function, lower semicontinuous convex function]
kind: definition
field: convex-geometry
msc: ["52A41", "26B25"]
level: undergrad
summary: 함수의 그래프와 그 위쪽을 모은 집합을 에피그래프라 하고, 에피그래프가 닫힌집합인 볼록함수를 닫힌 볼록함수라 한다. 에피그래프가 닫혀 있다는 조건을 값이 어떤 수 이하인 점의 집합으로, 또 점 가까이의 값으로 바꾸어 적고, 합과 배수, 아핀 사상과의 합성, 상한에서 이 성질이 지켜지는 것을 증명한다.
requires: [euclidean-metric-on-rn, open-set-in-metric-space, convex-set, convex-function, rn-identifications-and-concatenation, linear-map, continuity-of-maps-into-rn, least-upper-bound-property, closed-set, convexity-by-derivatives, exponential-function, square-root-exists]
sources:
  - ref: habring-convex-optimization
    loc: "1.3 Functions, Definition 1.31, Exercise 1.32, 1.33, Definition 1.34, Lemma 1.35 와 증명 p.12, Lemma 1.36 p.13"
    checked: original
    note: "에피그래프와 닫힌 함수의 정의는 Definition 1.31 이다. 출처는 벡터공간 전체에서 정의되고 +∞ 를 값으로 가질 수 있는 함수로 적고, 이 항목은 공집합이 아닌 집합 K 와 실숫값 함수의 짝으로 적는다. Lemma 1.35 는 닫힌 함수라는 것과 수열의 하극한으로 적은 조건이 같은 말이라고 하고 수열로 증명한다. 이 항목의 (2)는 같은 조건을 양수 δ 로 적어 수열을 고르지 않고 증명하며, 수열로 적은 결론은 (3)에 따로 둔다. Lemma 1.36 은 정의역이 닫혀 있고 연속이면 닫힌 함수라는 것이고 증명을 연습으로 남긴다. (4)의 (i)이 그 증명이다. Exercise 1.33 은 닫힌 함수의 정의역이 닫혀 있는지를 묻는다. (7)의 (i)이 그렇지 않은 예이다. Exercise 1.32 는 닫힌집합의 지시함수가 닫힌 함수라는 것이고, (4)의 (i)에서 값이 0 인 함수의 경우이다."
  - ref: chewi-lectures-on-optimization
    loc: "6.1 Convex analysis, Definition 6.1–6.3 과 (6.2) p.40, Definition 6.4 와 그 아래 문단 p.41, 6 의 연습문제 Exercise 6.1 p.56"
    checked: original
    note: "Definition 6.2 는 함수가 볼록이라는 것과 에피그래프가 볼록집합이라는 것이 같은 말이라고 적는다. (1)이 그 증명이다. 41쪽은 에피그래프가 닫힌 볼록집합인 것이 볼록이면서 아래로 반연속인 것과 같다고 하고, 이 성질이 상한에서 지켜진다고 적는다. (6)이 뒤의 사실이다. Exercise 6.1 은 (2)의 (a)와 (b)에 해당하는 것과 (6)을 증명하라는 문제이고, (6.2)의 함수가 언제 아래로 반연속인지도 묻는다. (6.2)는 공의 경계에서 0 이상인 값을 마음대로 정해도 볼록이라는 예이고, (7)의 (iii)은 같은 생각을 구간의 끝점 하나에 쓴 것이다."
  - ref: bubeck-convex-optimization
    loc: "1.2 Basic properties of convexity, Proposition 1.1 다음 문단 p.235, p.236 의 마지막 문단"
    checked: original
    note: "p.235 는 에피그래프를 정의하고 함수가 볼록인 것과 에피그래프가 볼록집합인 것이 같은 말이라고 증명 없이 적는다. (1)이 이것이다. 정의역이 정해진 실숫값 함수로 적는 것도 이 항목과 같다. p.236 은 에피그래프가 닫힌집합인 볼록함수를 닫힌 볼록함수라 부른다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.4"
    checked: original
    note: "에피그래프를 정의하고, 함수의 볼록과 닫힘을 에피그래프의 것으로 정하며, 닫힘이 아래로 반연속과 같은 말이라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 닫힌집합은 [[open-set-in-metric-space]]의 것이고, 볼록집합과 볼록함수는 [[convex-set|볼록집합]]과 [[convex-function|볼록함수]]의 것이다. $x \in \mathbb{R}^n$과 실수 $\beta$에 대하여 $x \frown \beta e_1$은 $x$ 뒤에 성분 $\beta$를 하나 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이고 $\mathbb{R}^{n+1}$의 원소이다. 아래에서 $K$는 $\mathbb{R}^n$의 공집합이 아닌 부분집합이고 $f : K \to \mathbb{R}$는 함수이다.

**에피그래프.**
$$
\begin{aligned}
&\operatorname{epi} f = \{x \frown \beta e_1 : \\
&\quad x \in K,\ \beta \in \mathbb{R},\ f(x) \le \beta\}
\end{aligned}
$$
를 $f$의 **에피그래프**(epigraph)라 한다. $\mathbb{R}^{n+1}$의 부분집합이다.

**닫힌 볼록함수.** $f$가 **닫힌 볼록함수**(closed convex function)인 것은 정확히 $K$가 볼록집합이고 $f$가 볼록이며 $\operatorname{epi} f$가 $\mathbb{R}^{n+1}$의 닫힌집합일 때이다. $K$가 닫힌집합이라는 말은 들어 있지 않다.

**$\mathbb{R}$ 위의 함수.** $K \subseteq \mathbb{R}$이면 $x \in K$를 $xe_1 \in \mathbb{R}^1$로 바꾸어 이 말들을 쓴다. 곧 $f : K \to \mathbb{R}$가 닫힌 볼록함수라는 것은 $xe_1$에서의 값이 $f(x)$인 함수 $\{xe_1 : x \in K\} \to \mathbb{R}$가 그렇다는 뜻이다. $x$를 $xe_1$로 보내는 사상은 선형이고 거리를 보존하는 전단사이므로 아래의 번호들은 $\mathbb{R}^n$을 $\mathbb{R}$로 바꾸어도 성립한다.

다음이 성립한다.

1. (볼록과 에피그래프) $\operatorname{epi} f$가 볼록집합인 것은 정확히 $K$가 볼록집합이고 $f$가 볼록일 때이다.
2. (에피그래프가 닫혀 있다는 조건) 다음 네 조건은 서로 같은 말이다. $K$나 $f$가 볼록이라고 가정하지 않는다.
   - (a) $\operatorname{epi} f$는 $\mathbb{R}^{n+1}$의 닫힌집합이다.
   - (b) 모든 실수 $\beta$에서 $\{x \in K : f(x) \le \beta\}$는 $\mathbb{R}^n$의 닫힌집합이다.
   - (c) $x \in \mathbb{R}^n$과 실수 $\beta$에 대하여, 모든 양수 $\delta$마다 $\lVert y - x \rVert < \delta$이고 $f(y) \le \beta + \delta$인 $y \in K$가 있으면, $x \in K$이고 $f(x) \le \beta$이다.
   - (d) $x \in \mathbb{R}^n$과 실수 $\alpha$에 대하여, $x \notin K$이거나 $\alpha < f(x)$이면, 양수 $\delta$가 있어 $\lVert y - x \rVert < \delta$인 모든 $y \in K$에서 $\alpha < f(y)$이다.
3. (수열로 쓰기) $\operatorname{epi} f$가 닫힌집합이고, $K$의 수열 $(x_k)$가 $x \in \mathbb{R}^n$으로 수렴하고 실수열 $(\beta_k)$가 $\beta$로 수렴하며 모든 $k$에서 $f(x_k) \le \beta_k$이면, $x \in K$이고 $f(x) \le \beta$이다.
4. (연속함수와 제한)
   - (i) $K$가 닫힌집합이고 $f$가 연속이면 $\operatorname{epi} f$는 닫힌집합이다. 특히 $K$가 한 점 집합이면 $f$는 닫힌 볼록함수이다.
   - (ii) $\operatorname{epi} f$가 닫힌집합이고 $D \subseteq \mathbb{R}^n$이 닫힌집합이며 $K \cap D \ne \emptyset$이면, 제한 $f|_{K \cap D}$의 에피그래프는 닫힌집합이다.
5. (합, 배수, 아핀 사상과의 합성) $\operatorname{epi} f$가 닫힌집합이라 하자.
   - (i) $D \subseteq \mathbb{R}^n$이고 $g : D \to \mathbb{R}$의 에피그래프가 닫힌집합이며 $K \cap D \ne \emptyset$이면, $x$에서의 값이 $f(x) + g(x)$인 함수 $f + g : K \cap D \to \mathbb{R}$의 에피그래프는 닫힌집합이다.
   - (ii) $c$가 양수이면 $cf$의 에피그래프는 닫힌집합이다.
   - (iii) $m$이 자연수이고 $T : \mathbb{R}^m \to \mathbb{R}^n$이 [[linear-map|선형사상]], $b \in \mathbb{R}^n$이며 $D = \{w \in \mathbb{R}^m : Tw + b \in K\}$가 공집합이 아니면, $w$에서의 값이 $f(Tw + b)$인 함수 $D \to \mathbb{R}$의 에피그래프는 닫힌집합이다.

   $f$와 $g$가 닫힌 볼록함수이면 이 세 함수는 모두 닫힌 볼록함수이다.
6. (상한) $S$가 공집합이 아닌 집합이고 $s \in S$마다 공집합이 아닌 $K_s \subseteq \mathbb{R}^n$과 함수 $f_s : K_s \to \mathbb{R}$가 정해져 있다고 하자. 모든 $s$에서 $x \in K_s$이고 $\{f_s(x) : s \in S\}$가 위로 유계인 $x \in \mathbb{R}^n$ 전체의 집합을 $K$라 하고, $K \ne \emptyset$이라 하자. $f(x) = \sup\,\{f_s(x) : s \in S\}$로 정한 $f : K \to \mathbb{R}$에 대하여, 모든 $\operatorname{epi} f_s$가 닫힌집합이면 $\operatorname{epi} f$도 닫힌집합이다. 모든 $f_s$가 닫힌 볼록함수이면 $f$도 닫힌 볼록함수이다.
7. (한 변수의 예)
   - (i) $\mathbb{R}_{>0}$에서 $f(x) = -\ln x$는 닫힌 볼록함수이다. 정의역은 닫힌집합이 아니다.
   - (ii) 열린구간 $(0, 1)$에서 값이 $0$인 함수는 볼록이지만 닫힌 볼록함수가 아니다.
   - (iii) $[0, 1]$에서 $f(0) = 1$이고 $0 < x \le 1$이면 $f(x) = 0$인 함수는 볼록이지만 닫힌 볼록함수가 아니다. 정의역은 닫힌집합이다.
   - (iv) $\{x \in \mathbb{R} : 0 \le x\}$에서 $f(x) = -\sqrt{x}$는 닫힌 볼록함수이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the euclidean metric and its metric topology. Closed sets are as in the entry on open sets in a metric space, and convex sets and convex functions are as in their own entries. For $x \in \mathbb{R}^n$ and a real number $\beta$, $x \frown \beta e_1$ is the concatenated vector obtained by appending one component $\beta$ to $x$; it is an element of $\mathbb{R}^{n+1}$. Below, $K$ is a nonempty subset of $\mathbb{R}^n$ and $f : K \to \mathbb{R}$ is a function.

**Epigraph.** The set
$$
\begin{aligned}
&\operatorname{epi} f = \{x \frown \beta e_1 : \\
&\quad x \in K,\ \beta \in \mathbb{R},\ f(x) \le \beta\}
\end{aligned}
$$
is called the **epigraph** of $f$. It is a subset of $\mathbb{R}^{n+1}$.

**Closed convex function.** $f$ is a **closed convex function** exactly when $K$ is a convex set, $f$ is convex, and $\operatorname{epi} f$ is a closed subset of $\mathbb{R}^{n+1}$. This does not say that $K$ is closed.

**Functions on $\mathbb{R}$.** If $K \subseteq \mathbb{R}$, these words are used after replacing $x \in K$ by $xe_1 \in \mathbb{R}^1$. That is, $f : K \to \mathbb{R}$ is a closed convex function when the function $\{xe_1 : x \in K\} \to \mathbb{R}$ whose value at $xe_1$ is $f(x)$ is one. The map sending $x$ to $xe_1$ is a linear distance-preserving bijection, so the items below hold with $\mathbb{R}^n$ replaced by $\mathbb{R}$.

The following hold.

1. (Convexity and the epigraph) $\operatorname{epi} f$ is a convex set exactly when $K$ is a convex set and $f$ is convex.
2. (Conditions for a closed epigraph) The following four conditions are equivalent. Neither $K$ nor $f$ is assumed convex.
   - (a) $\operatorname{epi} f$ is a closed subset of $\mathbb{R}^{n+1}$.
   - (b) For every real $\beta$, $\{x \in K : f(x) \le \beta\}$ is a closed subset of $\mathbb{R}^n$.
   - (c) For $x \in \mathbb{R}^n$ and a real $\beta$: if for every positive $\delta$ there is $y \in K$ with $\lVert y - x \rVert < \delta$ and $f(y) \le \beta + \delta$, then $x \in K$ and $f(x) \le \beta$.
   - (d) For $x \in \mathbb{R}^n$ and a real $\alpha$: if $x \notin K$ or $\alpha < f(x)$, then there is a positive $\delta$ such that $\alpha < f(y)$ for all $y \in K$ with $\lVert y - x \rVert < \delta$.
3. (In terms of sequences) If $\operatorname{epi} f$ is closed, a sequence $(x_k)$ in $K$ converges to $x \in \mathbb{R}^n$, a real sequence $(\beta_k)$ converges to $\beta$, and $f(x_k) \le \beta_k$ for all $k$, then $x \in K$ and $f(x) \le \beta$.
4. (Continuous functions and restrictions)
   - (i) If $K$ is closed and $f$ is continuous, then $\operatorname{epi} f$ is closed. In particular, if $K$ is a one-point set then $f$ is a closed convex function.
   - (ii) If $\operatorname{epi} f$ is closed, $D \subseteq \mathbb{R}^n$ is closed and $K \cap D \ne \emptyset$, then the epigraph of the restriction $f|_{K \cap D}$ is closed.
5. (Sums, multiples, composition with affine maps) Let $\operatorname{epi} f$ be closed.
   - (i) If $D \subseteq \mathbb{R}^n$, the epigraph of $g : D \to \mathbb{R}$ is closed and $K \cap D \ne \emptyset$, then the epigraph of the function $f + g : K \cap D \to \mathbb{R}$ whose value at $x$ is $f(x) + g(x)$ is closed.
   - (ii) If $c$ is positive, the epigraph of $cf$ is closed.
   - (iii) If $m$ is a natural number, $T : \mathbb{R}^m \to \mathbb{R}^n$ is a linear map, $b \in \mathbb{R}^n$, and $D = \{w \in \mathbb{R}^m : Tw + b \in K\}$ is nonempty, then the epigraph of the function $D \to \mathbb{R}$ whose value at $w$ is $f(Tw + b)$ is closed.

   If $f$ and $g$ are closed convex functions, then all three of these functions are closed convex functions.
6. (Suprema) Let $S$ be a nonempty set and let a nonempty $K_s \subseteq \mathbb{R}^n$ and a function $f_s : K_s \to \mathbb{R}$ be given for each $s \in S$. Let $K$ be the set of all $x \in \mathbb{R}^n$ such that $x \in K_s$ for all $s$ and $\{f_s(x) : s \in S\}$ is bounded above, and suppose $K \ne \emptyset$. For $f : K \to \mathbb{R}$ defined by $f(x) = \sup\,\{f_s(x) : s \in S\}$: if all $\operatorname{epi} f_s$ are closed, then $\operatorname{epi} f$ is closed. If all $f_s$ are closed convex functions, then so is $f$.
7. (Examples in one variable)
   - (i) $f(x) = -\ln x$ on $\mathbb{R}_{>0}$ is a closed convex function. Its domain is not a closed set.
   - (ii) The function with value $0$ on the open interval $(0, 1)$ is convex but is not a closed convex function.
   - (iii) The function on $[0, 1]$ with $f(0) = 1$ and $f(x) = 0$ for $0 < x \le 1$ is convex but is not a closed convex function. Its domain is a closed set.
   - (iv) $f(x) = -\sqrt{x}$ on $\{x \in \mathbb{R} : 0 \le x\}$ is a closed convex function.
:::

## 직관

에피그래프는 그래프를 바닥으로 삼아 그 위를 모두 채운 집합입니다. 함수 하나가 한 차원 높은 공간의 집합 하나로 바뀌므로, 볼록집합에 관한 정리를 함수에 쓸 수 있게 됩니다. (1)이 그 첫걸음입니다. 그래프의 두 점을 이은 막대가 그래프보다 아래로 내려가지 않는다는 것은, 채운 집합 안에서 막대가 벗어나지 않는다는 것과 같습니다.

볼록함수는 정의역의 가장자리에서 값이 이상할 수 있습니다. (7)의 (iii)은 $0$에서만 값이 위로 튀어 있습니다. 튄 점을 두고 보면 $0$에 다가가는 점들의 값은 모두 $0$인데 정작 $0$에서의 값은 $1$입니다. 닫힌 볼록함수라는 조건은 이런 일을 막습니다. (2)의 (d)를 말로 옮기면 "$x$에서의 값보다 조금 낮은 수를 하나 정하면, $x$ 가까이의 값은 모두 그 수보다 크다"입니다. 가까이의 값이 $x$에서의 값보다 갑자기 높은 것은 괜찮고, 갑자기 낮은 것은 안 됩니다.

(d)의 $x \notin K$인 경우도 눈여겨볼 만합니다. 정의역에 들지 않는 점으로 다가가면 값이 어떤 수보다도 커져야 합니다. $-\ln x$는 $0$으로 다가갈 때 끝없이 커지므로 정의역이 $0$을 빠뜨려도 에피그래프가 닫혀 있고, (7)의 (ii)의 함수는 끝점으로 다가가도 값이 $0$에 머물러 있어 닫혀 있지 않습니다. 빠진 끝점 앞에 벽이 서 있는지가 두 경우를 가릅니다.

## 성질의 증명

:::proof
실수 $\beta$에 대하여 $S_\beta(f) = \{x \in K : f(x) \le \beta\}$로 쓴다. "이어 붙이기 (4)"는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)이다. 그 (i)에 의해 $x \frown \beta e_1 \in \operatorname{epi} f$인 것은 정확히 $x \in S_\beta(f)$일 때이다. 이어 붙이기 (4)의 (ii), (iii)에 의해
$$
\begin{aligned}
&\lVert y - x \rVert,\ |\gamma - \beta| \\
&\quad \le \lVert y \frown \gamma e_1 - x \frown \beta e_1 \rVert \\
&\quad \le \lVert y - x \rVert + |\gamma - \beta|
\end{aligned}
$$
이다. 집합이 닫혀 있는지는 [[open-set-in-metric-space|거리공간의 열린집합]]의 (3)으로, 곧 집합 밖의 점마다 집합과 만나지 않는 열린 공이 있는지로 판정한다.

**(1).** $\operatorname{epi} f$가 볼록집합이라 하자. $x, y \in K$, $0 \le t \le 1$이면 $x \frown f(x)e_1$과 $y \frown f(y)e_1$이 $\operatorname{epi} f$에 들므로, 이어 붙이기 (4)의 (ii)에 의해
$$
\begin{aligned}
&\bigl((1 - t)x + ty\bigr) \\
&\quad \frown \bigl((1 - t)f(x) + tf(y)\bigr)e_1
\end{aligned}
$$
도 $\operatorname{epi} f$에 든다. 곧 $(1 - t)x + ty \in K$이고 $f((1 - t)x + ty) \le (1 - t)f(x) + tf(y)$이다. 거꾸로 $K$가 볼록집합이고 $f$가 볼록이라 하자. $f(x) \le \beta$, $f(y) \le \gamma$이면 $f((1 - t)x + ty) \le (1 - t)f(x) + tf(y) \le (1 - t)\beta + t\gamma$이므로 $x \frown \beta e_1$과 $y \frown \gamma e_1$의 볼록 결합은 $\operatorname{epi} f$에 든다.

**(2).** (a)이면 (c)이다. (c)의 $x$, $\beta$가 가정을 만족하는데 $x \frown \beta e_1 \notin \operatorname{epi} f$라 하자. $x \frown \beta e_1$을 중심으로 하고 $\operatorname{epi} f$와 만나지 않는 반지름 $r > 0$인 열린 공이 있다. $\delta = r/2$에 대한 $y$를 잡으면 $y \frown (\beta + \delta)e_1 \in \operatorname{epi} f$이고, 이 점과 $x \frown \beta e_1$의 거리는 $\lVert y - x \rVert + \delta < r$ 이하이다. 이것은 모순이다.

(c)이면 (d)이다. $x \notin K$이거나 $\alpha < f(x)$라 하자. 모든 양수 $\delta$마다 $\lVert y - x \rVert < \delta$이고 $f(y) \le \alpha$인 $y \in K$가 있다면 (c)에 의해 $x \in K$이고 $f(x) \le \alpha$이므로 모순이다. 따라서 그런 $y$가 없는 양수 $\delta$가 있다.

(d)이면 (b)이다. $x \notin S_\beta(f)$이면 $x \notin K$이거나 $\beta < f(x)$이다. $\alpha = \beta$로 둔 (d)의 $\delta$에 대하여 $B(x, \delta) \cap S_\beta(f) = \emptyset$이다.

(b)이면 (a)이다. $x \frown \beta e_1 \notin \operatorname{epi} f$라 하자. $x \notin K$이면 $\beta' = \beta + 1$, $x \in K$이면 $\beta < f(x)$이므로 $\beta' = \tfrac{1}{2}(\beta + f(x))$로 둔다. 두 경우 모두 $\beta < \beta'$이고 $x \notin S_{\beta'}(f)$이다. (b)에 의해 $B(x, r) \cap S_{\beta'}(f) = \emptyset$인 $r > 0$이 있다. $\rho = \min\{r, \beta' - \beta\}$라 하자. $y \frown \gamma e_1 \in \operatorname{epi} f$가 $x \frown \beta e_1$에서 거리 $\rho$ 안에 있다면 $\lVert y - x \rVert < r$이고 $f(y) \le \gamma < \beta'$이므로 $y \in B(x, r) \cap S_{\beta'}(f)$가 되어 모순이다.

**(3).** $\delta$가 양수이면, 충분히 큰 $k$에서 $\lVert x_k - x \rVert < \delta$이고 $f(x_k) \le \beta_k < \beta + \delta$이다. (2)의 (c)를 쓴다.

**(4)의 (i).** (d)를 확인한다. $x \notin K$이면 $K$가 닫힌집합이므로 $K$와 만나지 않는 $B(x, \delta)$가 있고, 확인할 $y$가 없다. $x \in K$이고 $\alpha < f(x)$이면 $f$가 $x$에서 연속이므로 양수 $\delta$가 있어 $\lVert y - x \rVert < \delta$인 모든 $y \in K$에서 $|f(y) - f(x)| < f(x) - \alpha$이고, 이때 $\alpha < f(y)$이다. 한 점 집합은 닫힌 볼록집합이고 그 위의 함수는 연속이며 볼록이다.

**(4)의 (ii).** $\{x \in K \cap D : f(x) \le \beta\} = S_\beta(f) \cap D$는 닫힌집합 두 개의 교집합이다. (b)를 쓴다.

**(5)의 (i).** $f + g$에 대하여 (d)를 확인한다. $x \in \mathbb{R}^n$이고 $\alpha$가 실수이며 $x \notin K \cap D$이거나 $\alpha < f(x) + g(x)$라 하자.

- $x \in K \cap D$이면 $\varepsilon = \tfrac{1}{2}(f(x) + g(x) - \alpha)$로 둔다. $\varepsilon > 0$이므로 $f$와 $g$의 (d)에 의해, $x$에서 거리 $\delta$ 안에 있는 모든 $y \in K \cap D$에서 $f(x) - \varepsilon < f(y)$이고 $g(x) - \varepsilon < g(y)$인 양수 $\delta$가 있다. 더하면 $\alpha < f(y) + g(y)$이다.
- $x \notin K$이면, $x \in D$일 때 $c = g(x) - 1$, $x \notin D$일 때 $c = 0$으로 둔다. $g$의 (d)에 의해 $x$ 가까이의 모든 $y \in D$에서 $c < g(y)$이고, $x \notin K$이므로 $f$의 (d)에 의해 $x$ 가까이의 모든 $y \in K$에서 $\alpha - c < f(y)$이다. 두 양수 $\delta$ 가운데 작은 것을 쓰면 $\alpha < f(y) + g(y)$이다.
- $x \in K$이고 $x \notin D$이면 $f$와 $g$를 바꾸어 바로 앞의 논법을 쓴다.

**(5)의 (ii), (iii).** $S_\beta(cf) = S_{\beta/c}(f)$이므로 (b)에 의해 (ii)가 성립한다. (iii)에서 새 함수를 $h$라 하자. [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 사상의 연속]]의 (4)의 (iii)에 의해 $\lVert Tw' - Tw \rVert \le C\lVert w' - w \rVert$인 $C \ge 0$이 있다. $w \notin D$이거나 $\alpha < h(w)$이면 $x = Tw + b$는 $f$에 대한 (d)의 가정을 만족한다. 그 $\delta$에 대하여, $\lVert w' - w \rVert < \delta(C + 1)^{-1}$인 $w' \in D$에서 $\lVert (Tw' + b) - x \rVert < \delta$이므로 $\alpha < h(w')$이다.

$f$와 $g$가 볼록이면 볼록집합의 (2)의 (ii)에 의해 $K \cap D$는 볼록이고, 볼록함수의 (2)의 (i), (iii), (v)에 의해 세 함수는 볼록이다.

**(6).** $x \in K$이면 $\{f_s(x) : s \in S\}$는 공집합이 아니고 위로 유계이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 상한이 있다. $x \in \mathbb{R}^n$과 실수 $\beta$에 대하여, $x \in K$이고 $f(x) \le \beta$인 것은 정확히 모든 $s$에서 $x \in K_s$이고 $f_s(x) \le \beta$일 때이다. 곧 $\operatorname{epi} f$는 $\operatorname{epi} f_s$ 전체의 교집합이다. 닫힌집합들의 교집합은 [[closed-set|닫힌집합]]의 (2)에 의해 닫힌집합이고, 볼록집합들의 교집합은 볼록집합의 (2)의 (ii)에 의해 볼록이다. 모든 $f_s$가 볼록이면 (1)에 의해 $\operatorname{epi} f_s$가 모두 볼록이므로 $\operatorname{epi} f$가 볼록이고, 다시 (1)에 의해 $K$와 $f$가 볼록이다.

**(7).** (b)를 쓴다. $\mathbb{R}$에서 $\{x : a \le x\}$와 $\{x : a \le x \le b\}$는 닫힌집합이다.

- (i) $\ln$은 [[convexity-by-derivatives|도함수로 하는 볼록 판정]]의 (5)의 (ii)에 의해 순오목이므로 $-\ln$은 볼록이다. $-\ln x \le \beta$인 것은 [[exponential-function|지수함수]]의 (1), (2)에 의해 정확히 $\exp(-\beta) \le x$일 때이므로 $S_\beta(f) = \{x : \exp(-\beta) \le x\}$이다. $\mathbb{R}_{>0}$은 $0$을 원소로 갖지 않지만 $0$을 중심으로 하는 모든 열린 공과 만나므로 닫힌집합이 아니다.
- (ii) 상수함수이므로 볼록이고, $S_0(f) = (0, 1)$은 같은 까닭으로 닫힌집합이 아니다.
- (iii) $x \ne y$이고 $0 < t < 1$이면 $(1 - t)x + ty$는 $0$이 아니므로 $f((1 - t)x + ty) = 0$이고, 이것은 $(1 - t)f(x) + tf(y)$ 이하이다. 볼록함수의 (1)에 의해 $f$는 볼록이다. $S_0(f) = \{x : 0 < x \le 1\}$은 닫힌집합이 아니다.
- (iv) $x, y \ge 0$, $0 \le t \le 1$이고 $a = \sqrt{x}$, $b = \sqrt{y}$라 하자. 볼록함수의 (5)의 (iii)에 의해 $((1 - t)a + tb)^2 \le (1 - t)a^2 + tb^2 = (1 - t)x + ty$이므로, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $(1 - t)\sqrt{x} + t\sqrt{y} \le \sqrt{(1 - t)x + ty}$이다. 곧 $f$는 볼록이다. $-\sqrt{x} \le \beta$인 것은 정확히 $-\beta \le \sqrt{x}$일 때이므로, $S_\beta(f)$는 $\beta \ge 0$이면 $\{x : 0 \le x\}$이고 $\beta < 0$이면 $\{x : \beta^2 \le x\}$이다.
:::

## 예시와 반례

:::example[절댓값의 에피그래프]
$f(x) = |x|$의 에피그래프는 평면에서 $|x_1| \le x_2$인 점 전체, 곧 두 반직선 사이의 부채꼴입니다. $|x|$는 연속이고 $\mathbb{R}$은 닫힌집합이므로 (4)의 (i)에 의해 닫힌 볼록함수입니다. 이 부채꼴은 $x_1 \le x_2$와 $-x_1 \le x_2$의 두 반평면의 교집합이기도 한데, 이것은 $|x| = \max\{x, -x\}$에 (6)을 쓴 모습입니다.
:::

:::example[상한으로 정의역이 줄어드는 경우]
자연수 $k$마다 $\mathbb{R}$에서 $f_k(x) = kx$라 합시다. $x > 0$이면 $kx$는 위로 유계가 아니므로 (6)의 $K$는 $\{x : x \le 0\}$이고, 이 위에서 상한은 $f(x) = x$입니다($k = 1$일 때 가장 큽니다). $f_k$는 모두 $\mathbb{R}$ 전체에서 정의되지만 상한은 반직선에서만 정의됩니다. 그 반직선이 닫힌집합이고 $f$가 연속이므로 $\operatorname{epi} f$가 닫혀 있는 것을 바로 볼 수도 있습니다.
:::

:::counterexample[볼록이 아니어도 에피그래프가 닫힐 수 있다]
$\mathbb{R}$에서 $f(0) = 0$이고 $x \ne 0$이면 $f(x) = 1$이라 합시다. $\{x : f(x) \le \beta\}$는 $\beta < 0$이면 공집합, $0 \le \beta < 1$이면 $\{0\}$, $1 \le \beta$이면 $\mathbb{R}$이므로 (2)의 (b)에 의해 $\operatorname{epi} f$는 닫힌집합입니다. 그러나 $f$는 $0$에서 연속이 아니고 볼록도 아닙니다. 볼록이 아닌 것은 $x = 0$, $y = 2$, $t = \tfrac{1}{2}$에서 왼쪽이 $1$, 오른쪽이 $\tfrac{1}{2}$인 데서 보입니다. 값이 $0$에서 아래로 떨어지는 것은 에피그래프가 닫히는 것을 막지 않습니다.
:::

:::counterexample[영을 곱하면 닫힘이 깨질 수 있다]
(5)의 (ii)에서 $c = 0$은 빠져 있습니다. $\mathbb{R}_{>0}$에서 $f(x) = -\ln x$는 닫힌 볼록함수이지만, $0$을 곱한 함수는 $\mathbb{R}_{>0}$에서 값이 $0$인 함수이고 $\{x \in \mathbb{R}_{>0} : 0 \le 0\} = \mathbb{R}_{>0}$이 닫힌집합이 아니므로 닫힌 볼록함수가 아닙니다. 값이 끝없이 커지며 세우던 벽이 사라졌기 때문입니다.
:::

## 확인 질문

:::check[끝점의 값을 고치기]
(7)의 (iii)의 함수에서 $f(0)$의 값만 바꾸어 닫힌 볼록함수가 되게 하려면 $f(0)$을 얼마로 해야 합니까?

---

$0$입니다. $f(0) = v$라 하면 볼록이려면 $0$과 $1$의 가운데 점에서 $0 \le \tfrac{1}{2}v$여야 하므로 $v \ge 0$입니다. $v > 0$이면 $\{x : f(x) \le 0\} = \{x : 0 < x \le 1\}$이 닫혀 있지 않습니다. $v = 0$이면 $f$는 닫힌 구간에서 값이 $0$인 함수이므로 (4)의 (i)에 의해 닫힌 볼록함수입니다.
:::

:::check[정의역을 줄이면]
$f$가 닫힌 볼록함수이고 $D$가 공집합이 아닌 볼록집합이며 $D \subseteq K$이면 $f|_D$도 닫힌 볼록함수입니까?

---

아닐 수 있습니다. $f$가 $[0, 1]$에서 값이 $0$인 함수이고 $D = (0, 1)$이면 $f|_D$는 (7)의 (ii)의 함수입니다. $D$가 닫힌집합이면 (4)의 (ii)와 볼록함수의 (2)의 (v)에 의해 $f|_D$도 닫힌 볼록함수입니다.
:::
