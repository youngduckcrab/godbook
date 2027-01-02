---
title: 마주르 정리
title_en: Mazur's Theorem
aliases: [볼록집합의 약폐포, 마주르의 보조정리, 약하게 수렴하는 수열의 볼록 결합, 볼록함수의 약한 아래 반연속, Mazur's theorem, Mazur's lemma, weak closure of a convex set, weakly lower semicontinuous convex function]
kind: theorem
field: functional-analysis
msc: ["46B10", "46A55", "52A07"]
level: grad
summary: 정렬 가분 노름공간의 볼록집합은 노름의 폐포와 약폐포가 같다. 그래서 수열이 약하게 수렴하면 그 항들의 볼록 결합으로 같은 극한에 노름으로 수렴하는 수열을 만들 수 있고, 닫힌 볼록집합 위의 연속인 볼록함수는 약한 극한에서 값이 커지지 않는다.
requires: [weak-and-weak-star-topology, locally-convex-topology, separation-of-convex-sets-in-a-normed-space, well-orderably-separable-space, normed-space, convex-set, convex-hull-of-a-set, convex-function, limit-superior-and-inferior, closure-by-neighborhoods, closed-set, well-ordering-principle, norm-preserving-extension-theorem, self-pairing-set, continuity-criteria, duals-of-lp-spaces, lp-space-on-a-set]
proof: full
sources:
  - ref: ramesh-weak-topologies
    loc: "2.2절 Definition 2.19 와 그 뒤의 문장 (p.10), Proposition 2.24 와 증명 (pp.10–11), Corollary 2.25 (p.11); 연습문제 (6) (p.19)"
    checked: original
    note: "Proposition 2.24 는 볼록집합이 닫힌집합인 것과 약닫힌집합인 것이 같다는 진술이고((1)), 한–바나흐 분리 정리로 증명한다. Corollary 2.25 는 약하게 수렴하는 수열의 볼록 결합으로 노름 수렴하는 수열을 얻는다((2)의 (ii)에서 번호가 k 이상이라는 조건을 뺀 꼴). 출처는 공간에 가정을 두지 않는다. 이 항목은 볼록 결합을 유리수 계수의 목록에서 가장 앞의 것으로 정한다. Definition 2.19 는 약하게 수렴하는 수열로 적은 하반연속이고, 노름이 그런 함수라고 적는다((3)의 노름인 경우). 연습문제 (6)의 정규직교 기저는 반례 '볼록이 아닌 집합'과 같은 대상이다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Analysis/LocallyConvex/WeakSpace.lean:42 (Convex.toWeakSpace_closure)"
    checked: original
    note: "볼록집합의 폐포와 약폐포가 같다는 (1)의 형식 증명이다. 국소볼록공간에서 진술한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
약위상, 약폐포, 약닫힌집합과 약하게 수렴한다는 말은 [[weak-and-weak-star-topology|약위상과 약\*위상]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]], 볼록집합은 [[convex-set|볼록집합]], 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. $\mathbb{C}$ 위의 노름공간에서는 스칼라를 실수로 제한한 벡터공간에서 볼록을 말한다. 아래에서 $X$는 $\mathbb{K}$ 위의 정렬 가분 [[normed-space|노름공간]]이다.

1. (볼록집합의 폐포) $C \subseteq X$가 볼록집합이면 $C$의 노름의 폐포와 약폐포는 같다. 따라서 $C$가 노름으로 닫힌집합인 것은 정확히 약닫힌집합일 때이다. 특히 $X$의 부분공간에서 그렇다.
2. (볼록 결합의 수열)
   - (i) $S \subseteq X$이고 $x$가 $S$의 약폐포의 점이면 $x$는 $\operatorname{conv} S$의 노름의 폐포의 점이다.
   - (ii) $X$의 수열 $(x_n)$이 $x$로 약하게 수렴하면, 모든 자연수 $k$에서
     $$
     \begin{gathered}
     y_k \in \operatorname{conv}\{x_n : n \ge k\}, \\
     \lVert y_k - x \rVert_X < \frac{1}{k}
     \end{gathered}
     $$
     인 수열 $(y_k)$가 있다. $(y_k)$는 $(x_n)$과 $x$만으로 정해진다.
3. (볼록함수와 약한 극한) $C$가 $X$의 공집합이 아닌 닫힌 볼록집합이고 $f : C \to \mathbb{R}$가 노름의 위상에 대하여 연속인 [[convex-function|볼록함수]]라 하자.
   - (i) 모든 실수 $t$에서 $\{x \in C : f(x) \le t\}$는 약닫힌집합이다.
   - (ii) $C$의 수열 $(x_n)$이 $x \in X$로 약하게 수렴하면 $x \in C$이다. 여기에 더해 $(f(x_n))$이 유계이면 $f(x) \le \liminf_{n \to \infty} f(x_n)$이다.
4. (가분인 경우) $X$가 가분이면 (1)–(3)이 아무 가정 없이 성립한다.
:::

:::english
The weak topology, weak closures, weakly closed sets, weak convergence, well-orderable separability, convex sets and the convex hull $\operatorname{conv} S$ are as in their entries. In a normed space over $\mathbb{C}$, convexity refers to the vector space with scalars restricted to the reals. Below, $X$ is a well-orderably separable normed space over $\mathbb{K}$.

1. (Closures of convex sets) If $C \subseteq X$ is convex, the norm closure and the weak closure of $C$ are equal. Hence $C$ is norm closed if and only if it is weakly closed. In particular this holds for linear subspaces of $X$.
2. (Sequences of convex combinations)
   - (i) If $S \subseteq X$ and $x$ is a point of the weak closure of $S$, then $x$ is a point of the norm closure of $\operatorname{conv} S$.
   - (ii) If a sequence $(x_n)$ in $X$ converges weakly to $x$, then there is a sequence $(y_k)$ with
     $$
     \begin{gathered}
     y_k \in \operatorname{conv}\{x_n : n \ge k\}, \\
     \lVert y_k - x \rVert_X < \frac{1}{k}
     \end{gathered}
     $$
     for every natural number $k$. The sequence $(y_k)$ is determined by $(x_n)$ and $x$ alone.
3. (Convex functions and weak limits) Let $C$ be a nonempty closed convex subset of $X$ and $f : C \to \mathbb{R}$ a convex function that is continuous for the norm topology.
   - (i) For every real $t$ the set $\{x \in C : f(x) \le t\}$ is weakly closed.
   - (ii) If a sequence $(x_n)$ in $C$ converges weakly to $x \in X$, then $x \in C$. If in addition $(f(x_n))$ is bounded, then $f(x) \le \liminf_{n \to \infty} f(x_n)$.
4. (The separable case) If $X$ is separable, (1)–(3) hold without further assumptions.
:::

## 직관

약위상은 열린집합이 적으므로 닫힌집합도 적습니다. 노름으로 닫힌집합이 약한 뜻으로는 닫혀 있지 않을 수 있습니다. 무한차원의 단위 구면이 그렇습니다. 구면의 점들이 약하게는 공의 안쪽으로 다가갑니다.

볼록집합은 이런 일이 생기지 않습니다. 닫힌 볼록집합은 반공간으로 깎아 낸 조각입니다. 반공간 하나는 부등식 $\operatorname{Re} \varphi(x) \le t$이고, 이것은 계기 $\varphi$ 하나의 눈금만 보고 아는 조건입니다. 눈금으로만 정해지는 집합은 눈금의 극한에서도 지켜집니다.

(2)는 약한 수렴을 노름 수렴으로 바꾸는 값을 알려 줍니다. 항 하나하나는 극한에서 멀 수 있습니다. 그러나 여러 항을 알맞은 비율로 섞으면 노름으로도 가까워집니다. 서로 직교하는 단위벡터들의 평균을 내면 길이가 줄어드는 것과 같은 일입니다.

## 증명

:::idea
닫힌 볼록집합은 닫힌 반공간들의 교집합이고, 닫힌 반공간은 약닫힌집합이다. (2)와 (3)은 알맞은 볼록집합에 (1)을 쓴다.
:::

:::hint
(3)에서 $\{x \in C : f(x) \le t\}$는 어떤 집합인가?
:::

:::proof
**(1).** 약위상과 약\*위상의 (3)의 (i)에 의해 약위상은 노름의 위상에 포함되므로 약닫힌집합은 노름으로 닫힌집합이고, 노름의 폐포 $\overline{C}$는 약폐포에 포함된다. [[locally-convex-topology|반노름이 정하는 위상]]의 (7)과 (1)의 (iii)에 의해 $\overline{C}$는 볼록이다. [[separation-of-convex-sets-in-a-normed-space|노름공간의 볼록집합의 분리]]의 (4)에 의해 $\overline{C}$는 $\{x \in X : \operatorname{Re} \varphi(x) \le t\}$($\varphi \in X'$, $t \in \mathbb{R}$)의 꼴인 집합들의 교집합이다. $\operatorname{Re} \varphi$는 약위상에서 연속이므로 이 집합들은 약닫힌집합이고, 그 교집합 $\overline{C}$도 그렇다. 따라서 약폐포는 $\overline{C}$에 포함된다.

**(2).** (i) $x$는 $S$를 포함하는 $\operatorname{conv} S$의 약폐포의 점이고, (1)에 의해 그것은 노름의 폐포이다.

(ii) $k$를 정하자. 모든 약근방이 $n \ge k$인 어떤 $x_n$을 원소로 가지므로 $x$는 $S_k = \{x_n : n \ge k\}$의 약폐포의 점이고, (i)에 의해 $\lVert y - x \rVert_X < 1/k$인 $y \in \operatorname{conv} S_k$가 있다. $y = \sum_{i=0}^{m} t_i x_{k+i}$($t_i \ge 0$, $\sum_i t_i = 1$)로 쓸 수 있다. $N$이 자연수일 때 $a_i$를 $N t_i$ 이상인 가장 작은 정수라 하고 $A = \sum_i a_i$라 하면 $N \le A \le N + m + 1$이므로 $N$이 커질 때 $a_i / A$는 $t_i$로 수렴한다. 따라서 $0$ 이상이고 모두 $0$은 아닌 정수 $a_0, \dots, a_m$으로서
$$
\begin{gathered}
\Bigl\lVert \frac{1}{A} \sum_{i=0}^{m} a_i x_{k+i} - x \Bigr\rVert_X < \frac{1}{k}, \\
A = a_0 + \dots + a_m
\end{gathered}
$$
인 것이 있다. [[self-pairing-set|짝지을 수 있는 집합]]의 (2)와 (5)에 의해 자연수의 유한열 전체와 $\mathbb{N}$ 사이에 전단사가 있으므로, $0$ 이상인 정수의 유한열 전체에 번호를 붙이는 전단사를 하나 정해 둘 수 있다(이 전단사는 $X$나 $(x_n)$과 관계없다). 위의 부등식을 만족하는 열 가운데 번호가 가장 작은 것([[well-ordering-principle|정렬 원리]])으로 $y_k$를 정한다.

**(3).** (i) $f$가 볼록이므로 $E_t = \{x \in C : f(x) \le t\}$는 볼록이다. $f$가 연속이고 $C$가 닫힌집합이므로 $E_t$는 $X$의 노름으로 닫힌집합이다. (1)에 의해 약닫힌집합이다.

(ii) (1)에 의해 $C$는 약닫힌집합이므로 $x \in C$이다. $r = \liminf_{n \to \infty} f(x_n)$이라 하고 $\varepsilon > 0$이라 하자. [[limit-superior-and-inferior|상극한과 하극한]]의 (4)에 의해 모든 $k$마다 $n \ge k$이고 $f(x_n) < r + \varepsilon$인 $n$이 있다. $f(x) > r + \varepsilon$이면 $X - E_{r+\varepsilon}$은 $x$를 원소로 갖는 약열린집합이므로 어떤 번호부터 $x_n \notin E_{r + \varepsilon}$이어서 모순이다. 따라서 $f(x) \le r + \varepsilon$이고 $\varepsilon$은 임의이다.

**(4).** 정렬 가분 공간의 (1)의 (i)에 의해 가분이면 정렬 가분이다.
:::

## 예시와 반례

:::example[단위벡터의 평균]
$X = \ell^2(\mathbb{N})$에서 $e_n$은 $0$으로 약하게 수렴하지만 노름으로는 수렴하지 않습니다. 평균 $y_k = \frac{1}{m}(e_k + \dots + e_{k+m-1})$의 노름은 $1/\sqrt{m}$이므로 $m = k^2 + 1$로 두면 $\lVert y_k \rVert < 1/k$입니다.
:::

:::example[노름의 거듭제곱]
$f(x) = \lVert x \rVert_X^2$은 $X$에서 연속인 볼록함수입니다. (3)에 따르면 유계인 $(x_n)$이 $x$로 약하게 수렴할 때 $\lVert x \rVert_X^2 \le \liminf_{n \to \infty} \lVert x_n \rVert_X^2$입니다. 등호가 아닐 수 있다는 것은 위의 $e_n$이 보여 줍니다.
:::

:::counterexample[볼록이 아닌 집합]
$\ell^2(\mathbb{N})$의 $S = \{e_n : n \in \mathbb{N}\}$은 서로 다른 두 점의 거리가 $\sqrt{2}$이므로 노름으로 닫힌집합입니다. 그러나 $0$이 약폐포에 들어 약닫힌집합이 아닙니다.
:::

:::counterexample[쌍대공간의 약\*위상]
$X = \mathrm{c}_0(\mathbb{N})$의 쌍대공간을 $\ell^1(\mathbb{N})$으로 보고 $M = \{y \in \ell^1(\mathbb{N}) : \sum_k y(k) = 0\}$이라 합시다. $M$은 노름으로 닫힌 부분공간입니다. $e_1 - e_n$은 $M$의 원소이고 $e_1$로 약\*수렴하지만 $e_1 \notin M$입니다. 약위상을 약\*위상으로 바꾸면 (1)은 성립하지 않습니다.
:::

## 확인 질문

:::check[$C = \emptyset$이면 (1)은 무엇을 말하는가?]
공집합은 어느 위상에서나 닫힌집합이므로 두 폐포가 모두 공집합입니다.
:::

:::check[(3)에서 $f$가 볼록이 아니면 어떻게 되는가?]
성립하지 않을 수 있습니다. $\ell^2(\mathbb{N})$에서 $f(x) = -\lVert x \rVert$는 연속이지만, $e_n$은 $0$으로 약하게 수렴하고 $f(0) = 0$은 $\liminf_{n \to \infty} f(e_n) = -1$보다 큽니다.
:::
