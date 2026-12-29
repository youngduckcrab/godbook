---
title: 닫힌 볼록함수의 최소점
title_en: Minimizers of Closed Convex Functions
aliases: [최소점, 최소점의 존재, minimizer, existence of a minimizer, coercivity]
kind: theorem
field: optimization
msc: ["90C25", "49J45"]
level: undergrad
summary: 에피그래프가 닫힌집합인 함수는 값이 어떤 수 이하인 점의 집합 하나가 공집합이 아니고 유계이면 최솟값을 갖는다. 닫힌 볼록함수에서는 그런 집합 하나가 유계이면 모두 유계이고 함수가 멀리서 일차함수 이상으로 커진다. 최소점 전체는 닫힌 볼록집합이다.
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, compact-metric-closed-and-bounded, epigraph-and-closed-convex-function, heine-borel-in-rn, cantor-intersection-theorem, convex-function, convexity-by-derivatives, exponential-function]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "1.2 Preliminaries on convexity and smoothness, Lemma 1.7 과 증명 p.9, 6.1 Convex analysis, Lemma 6.6 p.42"
    checked: original
    note: "Lemma 1.7 은 연속이고 값이 어떤 수 이하인 점의 집합이 유계인 함수에 최소점이 있다는 것이고, Lemma 6.6 은 연속을 아래로 반연속으로 바꾼 것이다. 두 증명은 값이 하한으로 가는 점의 열을 잡아 수렴하는 부분수열을 고른다. (1)은 공집합이 아니고 유계인 집합 하나만 가정하고, 열을 고르는 대신 콤팩트 집합의 감소열의 교집합을 쓴다."
  - ref: habring-convex-optimization
    loc: "1.3 Functions, Definition 1.37, Theorem 1.38 과 증명 pp.13–14"
    checked: original
    note: "Theorem 1.38 은 노름이 커지면 값이 끝없이 커지는 함수(출처의 coercive)가 아래로 반연속이면 최솟값을 갖는다는 것이다. 그 가정 아래에서는 (1)의 집합이 모두 유계이다. 이 항목은 가정을 유계로 적고, 볼록일 때는 (2)에서 거꾸로 값이 멀리서 커진다는 것을 증명한다."
  - ref: optlib-lean
    loc: "Optlib/Function/MinimaClosedFunction.lean:68, 94"
    checked: original
    note: "아래로 반연속이고 값이 어떤 수 이하인 점의 집합 하나가 공집합이 아니고 콤팩트이면, 68행은 최소점이 있다는 것, 94행은 최소점 전체의 집합이 콤팩트라는 것이다. 68행이 (1)에 해당하고, 값이 하한으로 가는 열에서 수렴하는 부분수열을 고르는 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이고, $\operatorname{epi} f$와 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 것이다. $K$는 $\mathbb{R}^n$의 공집합이 아닌 부분집합이고 $f : K \to \mathbb{R}$는 함수이다. 실수 $\beta$에 대하여 이 항목에서
$$
S_\beta = \{x \in K : f(x) \le \beta\}
$$
로 쓴다.

**최소점.** $p \in K$가 $f$의 **최소점**(minimizer)인 것은 정확히 모든 $x \in K$에서 $f(p) \le f(x)$일 때이다. 이때 $f(p)$는 값의 집합 $\{f(x) : x \in K\}$의 최솟값이고, $f$가 최솟값을 갖는다고 한다. 최소점은 없을 수도 있고 여럿일 수도 있다. 값의 집합이 아래로 유계이면 하한은 늘 있지만, 하한은 최소점이 있을 때에만 최솟값이다.

다음이 성립한다.

1. (존재) $\operatorname{epi} f$가 닫힌집합이고, $S_\beta$가 공집합이 아니고 유계인 실수 $\beta$가 있으면, $f$는 최소점을 갖는다. $f$가 볼록이라고 가정하지 않는다. 특히 $\operatorname{epi} f$가 닫힌집합이고 $K$가 유계이면 $f$는 최소점을 갖는다.
2. (하나가 유계이면 모두 유계) $f$가 닫힌 볼록함수이고 $S_\beta$가 공집합이 아니고 유계인 실수 $\beta$가 있다고 하자.
   - (i) $p$가 $f$의 최소점이면 양수 $c$, $R$가 있어, $\lVert x - p \rVert \ge R$인 모든 $x \in K$에서 $f(x) \ge f(p) + c\lVert x - p \rVert$이다.
   - (ii) 모든 실수 $\gamma$에서 $S_\gamma$는 유계이고 닫힌집합이다.
3. (최소점 전체) $f$가 닫힌 볼록함수이면 $f$의 최소점 전체의 집합은 닫힌 볼록집합이다. 이 집합은 공집합일 수 있다. 공집합이 아니고 유계이면 (2)의 결론이 성립한다.
4. (가정을 뺀 경우)
   - (i) $\mathbb{R}$에서 $f(x) = \exp(x)$는 닫힌 볼록함수이고 값의 집합의 하한은 $0$이지만 최소점이 없다.
   - (ii) $(0, 1)$에서 $f(x) = x$는 볼록이고 정의역이 유계이며 값의 집합의 하한은 $0$이지만 최소점이 없다. $\operatorname{epi} f$는 닫힌집합이 아니다.
   - (iii) $\mathbb{R}$에서 $f(x) = x^2(1 + x^4)^{-1}$은 에피그래프가 닫힌집합이고 $S_0 = \{0\}$이지만 $S_{1/2} = \mathbb{R}$이다. $f$는 볼록이 아니다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the norm $\lVert \cdot \rVert$ and the euclidean metric. Bounded sets are as in the entry on boundedness and compactness in metric spaces, and $\operatorname{epi} f$ and closed convex functions are as in the entry on epigraphs and closed convex functions. $K$ is a nonempty subset of $\mathbb{R}^n$ and $f : K \to \mathbb{R}$ is a function. For a real number $\beta$ we write in this entry
$$
S_\beta = \{x \in K : f(x) \le \beta\}.
$$

**Minimizer.** $p \in K$ is a **minimizer** of $f$ exactly when $f(p) \le f(x)$ for all $x \in K$. Then $f(p)$ is the minimum of the set of values $\{f(x) : x \in K\}$, and we say that $f$ attains its minimum. There may be no minimizer, and there may be several. If the set of values is bounded below, it always has an infimum, but the infimum is a minimum only when there is a minimizer.

The following hold.

1. (Existence) If $\operatorname{epi} f$ is closed and there is a real $\beta$ such that $S_\beta$ is nonempty and bounded, then $f$ has a minimizer. Convexity of $f$ is not assumed. In particular, if $\operatorname{epi} f$ is closed and $K$ is bounded, then $f$ has a minimizer.
2. (If one is bounded, all are) Let $f$ be a closed convex function and suppose there is a real $\beta$ such that $S_\beta$ is nonempty and bounded.
   - (i) If $p$ is a minimizer of $f$, there are positive numbers $c$, $R$ such that $f(x) \ge f(p) + c\lVert x - p \rVert$ for all $x \in K$ with $\lVert x - p \rVert \ge R$.
   - (ii) For every real $\gamma$, $S_\gamma$ is bounded and closed.
3. (The set of minimizers) If $f$ is a closed convex function, the set of all minimizers of $f$ is a closed convex set. This set may be empty. If it is nonempty and bounded, the conclusions of (2) hold.
4. (Dropping hypotheses)
   - (i) On $\mathbb{R}$, $f(x) = \exp(x)$ is a closed convex function and the infimum of its values is $0$, but it has no minimizer.
   - (ii) On $(0, 1)$, $f(x) = x$ is convex, its domain is bounded and the infimum of its values is $0$, but it has no minimizer. $\operatorname{epi} f$ is not closed.
   - (iii) On $\mathbb{R}$, the epigraph of $f(x) = x^2(1 + x^4)^{-1}$ is closed and $S_0 = \{0\}$, but $S_{1/2} = \mathbb{R}$. $f$ is not convex.
:::

## 직관

최솟값이 없을 때 생기는 일은 둘입니다. 값이 줄어드는 쪽으로 따라가면 점이 끝없이 멀리 달아나거나, 어떤 점으로 다가가는데 그 점이 정의역에 없거나 그 점에서 값이 위로 튀어 있습니다. (4)의 (i)과 (ii)가 두 경우입니다. (1)의 두 가정은 이 둘을 하나씩 막습니다. $S_\beta$가 유계라는 것은 달아날 데가 없다는 것이고, 에피그래프가 닫혀 있다는 것은 도착점이 있고 그 값이 튀지 않는다는 것입니다.

$S_\beta$는 산에 높이 $\beta$까지 물을 채웠을 때 물에 잠기는 땅입니다. 볼록이 아닌 함수에서는 물을 조금 더 채우자 갑자기 온 세상이 잠길 수 있습니다. (4)의 (iii)이 그렇습니다. 볼록함수의 그릇은 그러지 못합니다. 바닥 $p$에서 거리 $R$인 곳의 둑이 바닥보다 조금이라도 높으면, 막대 규칙 때문에 그 너머의 땅은 적어도 같은 기울기로 계속 올라갑니다. 그래서 (2)처럼 웅덩이 하나가 유계라는 것만으로 모든 웅덩이가 유계입니다.

## 증명

:::idea
(1)은 값이 $m + 1/k$ 이하인 점의 집합들이 콤팩트이고 줄어든다는 것을 써서 모두에 드는 점을 찾는다. (2)는 $p$를 중심으로 하는 구면 위에서 값이 $f(p)$보다 일정한 양만큼 크다는 것을 같은 방법으로 보이고, 구면 밖의 점은 $p$와 이은 선분이 구면을 지나는 점에서 볼록 부등식을 쓴다.
:::

:::hint
(2)에서 $S_\beta$를 품는 $p$ 둘레의 공의 반지름을 $R$라 하면, 구면 $\lVert x - p \rVert = R$ 위의 $K$의 점은 $S_\beta$에 들지 않으므로 최소점이 아닙니다.
:::

:::proof
$\operatorname{epi} f$가 닫힌집합이면 닫힌 볼록함수의 (2)에 의해 모든 $S_\beta$는 닫힌집합이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $S_\beta$ 가운데 유계인 것과, 그것과 닫힌집합의 교집합은 콤팩트이다. 공집합이 아닌 콤팩트 집합의 감소하는 수열은 [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 공통의 점을 갖는다.

**(1).** $S_\beta$가 공집합이 아니고 유계라 하자. $S_\beta$에서 $f$의 값이 아래로 유계가 아니면, 자연수 $k$마다 $S_\beta \cap S_{-k}$는 공집합이 아니고 콤팩트이며 $k$가 커지면 줄어든다. 칸토어 교집합 정리에 의해 모든 $k$에서 $f(x) \le -k$인 $x$가 있어 모순이다. 따라서 $m = \inf\,\{f(x) : x \in S_\beta\}$가 있다. $S_\beta \cap S_{m + 1/k}$는 하한의 정의에 의해 공집합이 아니고 콤팩트이며 $k$가 커지면 줄어든다. 칸토어 교집합 정리에 의해 모두에 드는 점 $p$가 있고, 모든 $k$에서 $f(p) \le m + 1/k$이므로 $f(p) \le m$이다. $x \in S_\beta$이면 $f(p) \le m \le f(x)$이고, $x \in K$가 $S_\beta$에 들지 않으면 $f(p) \le \beta < f(x)$이다. 곧 $p$는 최소점이다. $K$가 유계이면 $x_0 \in K$를 하나 잡아 $\beta = f(x_0)$으로 둔다.

**(2)의 (i).** $p$가 최소점이라 하고 $m = f(p)$로 두자. $S_\beta \ne \emptyset$이므로 $m \le \beta$이다. $S_\beta$가 유계이므로 $S_\beta \subseteq B(p, R)$인 $R > 0$이 있다. $\Sigma = \{x \in \mathbb{R}^n : \lVert x - p \rVert = R\}$은 콤팩트이다.

어떤 자연수 $k$에서 $\Sigma \cap S_{m + 1/k} = \emptyset$이다. 그렇지 않으면 이 집합들은 공집합이 아닌 콤팩트 집합의 감소하는 수열이므로, 칸토어 교집합 정리에 의해 $x \in \Sigma \cap K$이고 모든 $k$에서 $f(x) \le m + 1/k$인 $x$가 있다. 그러면 $f(x) \le m \le \beta$이므로 $x \in S_\beta \subseteq B(p, R)$인데 $\lVert x - p \rVert = R$이므로 모순이다. 이런 $k$를 하나 잡고 $\eta = 1/k$로 두면 모든 $x \in \Sigma \cap K$에서 $f(x) > m + \eta$이다.

$x \in K$이고 $r = \lVert x - p \rVert \ge R$라 하자. $t = R/r$로 두면 $0 < t \le 1$이고 $y = (1 - t)p + tx \in \Sigma \cap K$이다. 볼록 부등식에 의해
$$
\begin{aligned}
m + \eta &< f(y) \\
&\le (1 - t)m + tf(x)
\end{aligned}
$$
이므로 $f(x) - m > \eta/t = (\eta/R)r$이다. $c = \eta/R$로 두면 된다.

**(2)의 (ii).** (1)에 의해 최소점 $p$가 있다. (i)의 $c$, $R$에 대하여 $x \in S_\gamma$이면 $\lVert x - p \rVert < R$이거나 $\lVert x - p \rVert \le (\gamma - f(p))/c$이므로 $S_\gamma$는 유계이다. 닫힌집합이라는 것은 처음에 보았다.

**(3).** 최소점이 없으면 공집합이고, 공집합은 닫힌 볼록집합이다. $p$가 최소점이면 최소점 전체는 $S_{f(p)}$이다. 이것은 닫힌집합이고 [[convex-function|볼록함수]]의 (4)에 의해 볼록이다. 이것이 유계이면 $\beta = f(p)$로 (2)를 쓴다.

**(4)의 (i).** $\exp$는 [[convexity-by-derivatives|도함수로 하는 볼록 판정]]의 (5)의 (i)에 의해 볼록이고 연속이며 $\mathbb{R}$은 닫힌집합이므로, 닫힌 볼록함수의 (4)의 (i)에 의해 닫힌 볼록함수이다. 값의 집합의 하한이 $0$이고 $0$이 값이 아니라는 것은 [[exponential-function|지수함수]]의 (4)이다.

**(4)의 (ii).** $0 < x < 1$이면 $0 < \tfrac{1}{2}x < x$이므로 $x$는 최소점이 아니고, 하한은 $0$이다. $K$가 유계이므로 $\operatorname{epi} f$가 닫힌집합이라면 (1)에 어긋난다.

**(4)의 (iii).** $f$는 $\mathbb{R}$에서 연속이므로 에피그래프는 닫힌집합이다. $f(x) \ge 0$이고 $f(x) = 0$인 것은 $x = 0$뿐이다. $1 + x^4 - 2x^2 = (1 - x^2)^2 \ge 0$이므로 모든 $x$에서 $f(x) \le \tfrac{1}{2}$이다. $f$가 볼록이라면 $S_0$이 공집합이 아니고 유계이므로 (2)에 의해 $S_{1/2}$도 유계여야 한다.
:::

## 예시와 반례

:::example[최소점이 여럿인 경우]
$\mathbb{R}$에서 $f(x) = \max\{0, |x| - 1\}$은 연속인 볼록함수이고 최소점 전체는 $[-1, 1]$입니다. $p = 0$에서 (2)의 (i)은 예를 들어 $R = 2$, $c = \tfrac{1}{2}$로 성립합니다. $|x| \ge 2$이면 $|x| - 1 \ge \tfrac{1}{2}|x|$이기 때문입니다.
:::

:::example[최소점 전체가 직선인 경우]
$\mathbb{R}^2$에서 $f(x) = x_1^2$은 닫힌 볼록함수이고 최소점 전체는 직선 $x_1 = 0$입니다. $S_\beta$는 $\beta \ge 0$이면 띠 $|x_1| \le \sqrt{\beta}$이고 $\beta < 0$이면 공집합이므로, 공집합이 아닌 $S_\beta$는 모두 유계가 아닙니다. 최소점이 있다고 해서 (1)의 가정이 성립하는 것은 아닙니다. (1)은 최소점이 있기 위한 충분조건입니다.
:::

:::counterexample[아래로 유계가 아닌 볼록함수]
$\mathbb{R}$에서 $f(x) = x$는 닫힌 볼록함수이지만 값의 집합이 아래로 유계가 아니어서 하한도 없습니다. $S_\beta = \{x : x \le \beta\}$는 모두 유계가 아닙니다. $\mathbb{R}_{>0}$에서 $-\ln x$도 그렇습니다.
:::

## 확인 질문

:::check[정의역이 한 점일 때]
$K = \{p\}$이면 (1)과 (2)는 무엇을 말합니까?

---

$p$가 최소점이고, $S_\gamma$는 $\gamma < f(p)$이면 공집합, 아니면 $\{p\}$이므로 모두 유계입니다. (2)의 (i)은 $\lVert x - p \rVert \ge R$인 $x \in K$가 없으므로 아무 양수 $c$, $R$로 성립합니다.
:::

:::check[닫힌 볼록함수의 합]
$f$는 $\mathbb{R}^n$에서 닫힌 볼록함수이고 $S_\beta$ 하나가 공집합이 아니고 유계이며, $g$는 $\mathbb{R}^n$에서 $0$ 이상인 닫힌 볼록함수입니다. $f + g$는 최소점을 갖습니까?

---

그렇습니다. $f + g$는 닫힌 볼록함수입니다. 점 $x_0$을 하나 잡고 $\gamma = f(x_0) + g(x_0)$이라 하면 $f(x) + g(x) \le \gamma$인 점에서 $f(x) \le \gamma$이므로, 이런 점의 집합은 (2)의 (ii)에 의해 유계인 $S_\gamma$에 포함됩니다. 공집합이 아니므로 (1)을 쓸 수 있습니다.
:::
