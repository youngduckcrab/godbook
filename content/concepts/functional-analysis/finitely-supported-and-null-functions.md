---
title: 유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수
title_en: Finitely Supported Functions and Null Functions
aliases: ["c₀ 공간", "c₀₀ 공간", "ℓᵖ 의 가분성", 유한 받침, finitely supported function, null sequence, the space c0, separability of sequence spaces]
kind: definition
field: functional-analysis
msc: ["46B45", "46B26", "46A35"]
level: undergrad
summary: 유한 개의 점 밖에서 0 인 함수의 공간과 큰 값이 유한 개뿐인 함수의 공간을 정한다. 유한 부분집합 밖을 잘라 내어 벡터를 어림하고, 그것으로 조밀성과 폐포, 한 점의 함수로 정해지는 유계 작용소, 수열공간이 가분일 조건을 얻는다.
requires: [set, subset, function, lp-space-on-a-set, completeness-of-lp-spaces, absolutely-summable-scalar-function, sum-of-nonnegative-terms-over-a-set, normed-space, banach-space, space-of-bounded-functions-is-banach, bounded-linear-operator, space-of-bounded-operators, extension-from-a-dense-subspace, separable-normed-space, normed-space-examples, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, finite-set, subset-of-finite-set, image-of-finite-set, maximum-of-finite-set, natural-numbers-are-infinite, span-and-independence-over-a-field, dimension-over-a-field, dense-subset, interior-and-closure, closure-in-a-metric-space, convergence-in-metric-spaces, countably-infinite-set, operations-on-countable-sets, well-ordering-principle, injective-surjective-bijective, p-series, harmonic-series-diverges, reals-are-not-countably-infinite]
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.8, Theorem 3.8 앞의 문단, Exercise 3.10 (i), p.63"
    checked: original
    note: "Exercise 3.8 은 유한집합 밖에서 0 인 복소수열의 공간을 ℓ_c 로 쓴다. 이 항목의 c₀₀(I) 는 그 뜻을 아무 집합으로 넓힌 것이다. Theorem 3.8 앞의 문단은 'ℓ¹(ℕ) is separable, ℓ^∞(ℕ) is not' 이라 적고, Exercise 3.10 (i)은 ℓ^∞(ℕ) 이 가분이 아니고 1 ≤ p < ∞ 이면 ℓᵖ(ℕ) 이 가분임을 보이라는 문제이다. (7)에서 I = ℕ 인 경우이다."
  - ref: arcozzi-functional-analysis
    loc: "1.2 Borel measures, 1.2.1 Borel measures on the real line, p.6"
    checked: original
    note: "국소 콤팩트 공간 X 위의 연속함수 가운데 양수 ε 마다 어떤 콤팩트 집합 밖에서 절댓값이 ε 보다 작은 것 전체를 C₀(X) 로 쓰고, 고른 노름으로 바나흐 공간이며 콤팩트 받침을 갖는 연속함수의 공간 C_c(X) 가 거기서 조밀하다고 적는다. I 에 이산위상을 주면 콤팩트 부분집합이 유한 부분집합이고 모든 함수가 연속이어서, 이 항목의 c₀(I) 와 c₀₀(I), (4)의 마지막 문장이 된다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "3절 Orthonormal Bases and ℓ²-Spaces, 3.0.5, p.8"
    checked: original
    note: "ℓ²(X) 의 벡터 η 를 ξ_x 의 η(x) 배의 합으로 쓰고, 그 합을 유한 부분집합 위의 합이 노름으로 수렴한다는 뜻으로 읽는다. (3)에서 p = 2 인 경우이고 출처의 ξ_x 가 이 항목의 e_s 이다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, 연습문제 8.1.27, 8.1.28, trench_real_analysis.tex:37987–37999"
    checked: original
    note: "수렴하는 실수열의 공간과 0 으로 수렴하는 실수열의 공간이 고른 노름으로 완비임을 보이라는 두 문제이다. 뒤의 것이 (4)에서 I = ℕ, 𝕂 = ℝ 이고 완비를 코시 수열로 읽은 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$와 노름공간, 급수의 합은 [[normed-space|노름공간]]의 것이고, $\ell^p(I)$와 그 노름, 한 점의 함수 $e_s$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이다. $\mathbb{K}^I$는 [[function-space-on-a-finite-set|함수의 공간]], 유한집합은 [[finite-set|유한집합과 원소의 개수]], 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 벡터공간의 원소를 유한집합 위에서 더하는 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 바나흐 공간은 [[banach-space|바나흐 공간]], 유계 작용소의 공간 $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 가분은 [[separable-normed-space|가분 노름공간]], 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 것이다. 아래에서 $I$는 아무 집합이다.

**두 공간.** $\mathbb{K}^I$의 원소 $x$ 가운데 $\{s \in I : x(s) \ne 0\}$이 유한집합인 것 전체의 집합을 $\mathrm{c}_{00}(I)$로 쓰고, 그 원소를 $I$ 위의 **유한 개의 점 밖에서 $0$인 함수**라 한다. 모든 양의 실수 $\varepsilon$에 대하여 $\{s \in I : |x(s)| \ge \varepsilon\}$이 유한집합인 $x \in \mathbb{K}^I$ 전체의 집합을 $\mathrm{c}_0(I)$로 쓰고, 그 원소를 $I$ 위의 **$0$으로 가는 함수**(null function)라 한다. 아래 (1)에 의해 $\mathrm{c}_0(I) \subseteq \ell^\infty(I)$이다. $\mathrm{c}_0(I)$를 노름공간이라 하면 노름 $\lVert \cdot \rVert_{\ell^\infty}$를 준 것이다.

**자르기.** $x \in \mathbb{K}^I$이고 $E \subseteq I$이면, $s \in E$에서 값이 $x(s)$이고 $s \in I - E$에서 값이 $0$인 함수를 $x_E \in \mathbb{K}^I$로 쓴다.

다음이 성립한다.

1. (포함 관계) $\mathrm{c}_{00}(I)$와 $\mathrm{c}_0(I)$는 $\mathbb{K}^I$의 부분공간이고, $1 \le p < \infty$이면
   $$
   \mathrm{c}_{00}(I) \subseteq \ell^p(I) \subseteq \mathrm{c}_0(I) \subseteq \ell^\infty(I)
   $$
   이다. $I$가 유한집합이면 넷이 모두 $\mathbb{K}^I$이다. $I$가 무한집합이면 값이 모두 $1$인 함수는 $\ell^\infty(I)$에 속하고 $\mathrm{c}_0(I)$에 속하지 않는다. $I = \mathbb{N}$이면 세 포함 관계는 모두 진부분집합 관계이다.
2. (한 점의 함수의 일차결합) $x \in \mathrm{c}_{00}(I)$이고 $F$가 $\{s \in I : x(s) \ne 0\}$을 포함하는 $I$의 유한 부분집합이면 $x = \sum_{s \in F} x(s)\,e_s$이다. 거꾸로 $I$의 유한 부분집합 $F$와 함수 $\alpha : F \to \mathbb{K}$에 대하여 $\sum_{s \in F} \alpha(s)\,e_s \in \mathrm{c}_{00}(I)$이다. $\mathrm{c}_{00}(I)$가 유한차원인 것은 정확히 $I$가 유한집합일 때이다.
3. (유한 부분집합으로 자르기) $X$가 어떤 $1 \le p \le \infty$에 대한 $\ell^p(I)$이거나 $\mathrm{c}_0(I)$라 하자.
   - (i) $x \in X$이고 $E \subseteq I$이면 $x_E \in X$이고 $\lVert x_E \rVert_X \le \lVert x \rVert_X$이다. $x$를 $x_E$로 보내는 사상 $X \to X$는 유계 작용소이다.
   - (ii) $X = \ell^p(I)$이고 $p < \infty$이거나 $X = \mathrm{c}_0(I)$라 하자. $x \in X$와 양의 실수 $\varepsilon$에 대하여, $F_0 \subseteq E \subseteq I$인 모든 $E$에서 $\lVert x - x_E \rVert_X < \varepsilon$인 유한집합 $F_0 \subseteq I$가 있다. 특히 $F_0 \subseteq F$인 $I$의 모든 유한 부분집합 $F$에서 $\bigl\lVert x - \sum_{s \in F} x(s)\,e_s \bigr\rVert_X < \varepsilon$이다.
4. (조밀성과 폐포) $1 \le p < \infty$이면 $\mathrm{c}_{00}(I)$는 $\ell^p(I)$에서 조밀하다. $\ell^\infty(I)$에서 $\mathrm{c}_{00}(I)$의 폐포는 $\mathrm{c}_0(I)$이다. 따라서 $\mathrm{c}_0(I)$는 바나흐 공간이고 $\mathrm{c}_{00}(I)$는 $\mathrm{c}_0(I)$에서 조밀하다.
5. (한 점의 함수에서 정해지는 작용소) $X = \ell^p(I)$이고 $1 \le p < \infty$이거나 $X = \mathrm{c}_0(I)$라 하고, $Y$가 $\mathbb{K}$ 위의 노름공간이라 하자.
   - (i) $T, T' \in \mathscr{L}(X, Y)$이고 모든 $s \in I$에서 $Te_s = T'e_s$이면 $T = T'$이다.
   - (ii) $Y$가 바나흐 공간이고 $w : I \to Y$가 함수이며 $c \ge 0$이 실수라 하자. 모든 $x \in \mathrm{c}_{00}(I)$에서, $x$가 $0$이 아닌 점 전체의 집합을 $F$라 할 때 $\bigl\lVert \sum_{s \in F} x(s)\,w(s) \bigr\rVert_Y \le c\, \lVert x \rVert_X$이면, 모든 $s \in I$에서 $Te_s = w(s)$인 $T \in \mathscr{L}(X, Y)$가 정확히 하나 있고 $\lVert T \rVert_{\mathrm{op}} \le c$이다.
6. ($I = \mathbb{N}$) $\mathrm{c}_0(\mathbb{N})$은 $0$으로 수렴하는 $\mathbb{K}$의 수열 전체의 집합이다. $X = \ell^p(\mathbb{N})$이고 $1 \le p < \infty$이거나 $X = \mathrm{c}_0(\mathbb{N})$이면, 모든 $x \in X$에서 $x(n)\,e_n$의 급수가 $X$에서 $x$로 수렴한다. 곧 $x = \sum_{n=1}^{\infty} x(n)\,e_n$이다. $\mathrm{c}_{00}(\mathbb{N})$은 어떤 $1 \le p \le \infty$의 노름 $\lVert \cdot \rVert_{\ell^p}$로도 바나흐 공간이 아니다.
7. (가분)
   - (i) $I$가 가산집합이면, $1 \le p < \infty$일 때 $\ell^p(I)$는 가분이고 $\mathrm{c}_0(I)$도 가분이다.
   - (ii) 거꾸로 어떤 $1 \le p \le \infty$에 대하여 $\ell^p(I)$가 가분이거나 $\mathrm{c}_0(I)$가 가분이면 $I$는 가산집합이다.
   - (iii) $\ell^\infty(I)$가 가분인 것은 정확히 $I$가 유한집합일 때이다.
:::

:::english
$\mathbb{K}$, normed spaces and sums of series are those of the entry on normed spaces, and $\ell^p(I)$ and its norm and the functions $e_s$ of one point are those of the entry on the space $\ell^p$ on a set. $\mathbb{K}^I$, finite sets, countable sets, and sums over a finite set of elements of a vector space are those of the corresponding entries. So are Banach spaces, the space $\mathscr{L}(X, Y)$ of bounded operators, separability and density. Below, $I$ is any set.

**Two spaces.** We write $\mathrm{c}_{00}(I)$ for the set of all $x \in \mathbb{K}^I$ such that $\{s \in I : x(s) \ne 0\}$ is finite, and call its elements the **finitely supported functions** on $I$. We write $\mathrm{c}_0(I)$ for the set of all $x \in \mathbb{K}^I$ such that $\{s \in I : |x(s)| \ge \varepsilon\}$ is finite for every positive real number $\varepsilon$, and call its elements the **null functions** on $I$. By (1) below, $\mathrm{c}_0(I) \subseteq \ell^\infty(I)$. As a normed space, $\mathrm{c}_0(I)$ carries the norm $\lVert \cdot \rVert_{\ell^\infty}$.

**Truncation.** For $x \in \mathbb{K}^I$ and $E \subseteq I$, we write $x_E \in \mathbb{K}^I$ for the function with value $x(s)$ at $s \in E$ and value $0$ at $s \in I - E$.

The following hold.

1. (Inclusions) $\mathrm{c}_{00}(I)$ and $\mathrm{c}_0(I)$ are subspaces of $\mathbb{K}^I$, and if $1 \le p < \infty$, then
   $$
   \mathrm{c}_{00}(I) \subseteq \ell^p(I) \subseteq \mathrm{c}_0(I) \subseteq \ell^\infty(I).
   $$
   If $I$ is finite, all four are $\mathbb{K}^I$. If $I$ is infinite, the function whose values are all $1$ belongs to $\ell^\infty(I)$ and not to $\mathrm{c}_0(I)$. If $I = \mathbb{N}$, all three inclusions are proper.
2. (Linear combinations of functions of one point) If $x \in \mathrm{c}_{00}(I)$ and $F$ is a finite subset of $I$ containing $\{s \in I : x(s) \ne 0\}$, then $x = \sum_{s \in F} x(s)\,e_s$. Conversely, $\sum_{s \in F} \alpha(s)\,e_s \in \mathrm{c}_{00}(I)$ for every finite subset $F$ of $I$ and every function $\alpha : F \to \mathbb{K}$. The space $\mathrm{c}_{00}(I)$ is finite-dimensional if and only if $I$ is finite.
3. (Truncating to finite subsets) Let $X$ be $\ell^p(I)$ for some $1 \le p \le \infty$, or $\mathrm{c}_0(I)$.
   - (i) If $x \in X$ and $E \subseteq I$, then $x_E \in X$ and $\lVert x_E \rVert_X \le \lVert x \rVert_X$. The map $X \to X$ sending $x$ to $x_E$ is a bounded operator.
   - (ii) Let $X = \ell^p(I)$ with $p < \infty$, or $X = \mathrm{c}_0(I)$. For $x \in X$ and a positive real number $\varepsilon$ there is a finite set $F_0 \subseteq I$ such that $\lVert x - x_E \rVert_X < \varepsilon$ for every $E$ with $F_0 \subseteq E \subseteq I$. In particular, $\bigl\lVert x - \sum_{s \in F} x(s)\,e_s \bigr\rVert_X < \varepsilon$ for every finite subset $F$ of $I$ with $F_0 \subseteq F$.
4. (Density and closure) If $1 \le p < \infty$, then $\mathrm{c}_{00}(I)$ is dense in $\ell^p(I)$. The closure of $\mathrm{c}_{00}(I)$ in $\ell^\infty(I)$ is $\mathrm{c}_0(I)$. Hence $\mathrm{c}_0(I)$ is a Banach space and $\mathrm{c}_{00}(I)$ is dense in $\mathrm{c}_0(I)$.
5. (Operators determined on functions of one point) Let $X = \ell^p(I)$ with $1 \le p < \infty$, or $X = \mathrm{c}_0(I)$, and let $Y$ be a normed space over $\mathbb{K}$.
   - (i) If $T, T' \in \mathscr{L}(X, Y)$ and $Te_s = T'e_s$ for all $s \in I$, then $T = T'$.
   - (ii) Let $Y$ be a Banach space, $w : I \to Y$ a function and $c \ge 0$ a real number. Suppose that for every $x \in \mathrm{c}_{00}(I)$, with $F$ the set of all points at which $x$ is not $0$, we have $\bigl\lVert \sum_{s \in F} x(s)\,w(s) \bigr\rVert_Y \le c\, \lVert x \rVert_X$. Then there is exactly one $T \in \mathscr{L}(X, Y)$ with $Te_s = w(s)$ for all $s \in I$, and $\lVert T \rVert_{\mathrm{op}} \le c$.
6. ($I = \mathbb{N}$) $\mathrm{c}_0(\mathbb{N})$ is the set of all sequences in $\mathbb{K}$ converging to $0$. If $X = \ell^p(\mathbb{N})$ with $1 \le p < \infty$, or $X = \mathrm{c}_0(\mathbb{N})$, then for every $x \in X$ the series with terms $x(n)\,e_n$ converges to $x$ in $X$, that is, $x = \sum_{n=1}^{\infty} x(n)\,e_n$. For no $1 \le p \le \infty$ is $\mathrm{c}_{00}(\mathbb{N})$ a Banach space in the norm $\lVert \cdot \rVert_{\ell^p}$.
7. (Separability)
   - (i) If $I$ is countable, then $\ell^p(I)$ is separable for $1 \le p < \infty$, and so is $\mathrm{c}_0(I)$.
   - (ii) Conversely, if $\ell^p(I)$ is separable for some $1 \le p \le \infty$, or $\mathrm{c}_0(I)$ is separable, then $I$ is countable.
   - (iii) $\ell^\infty(I)$ is separable if and only if $I$ is finite.
:::

## 직관

컴퓨터에 담을 수 있는 벡터는 유한 개의 좌표만 $0$이 아닌 벡터입니다. $\mathrm{c}_{00}(I)$가 그런 벡터의 공간입니다. 이 공간의 벡터는 $e_s$ 유한 개의 일차결합이라 다루기 쉽지만, 극한을 취하면 밖으로 나갑니다. 그러면 극한까지 모두 담은 공간은 무엇일까요? 답은 노름에 따라 다릅니다. $p$가 유한한 노름 $\lVert \cdot \rVert_{\ell^p}$로 재면 $\ell^p(I)$이고, 고른 노름으로 재면 $\mathrm{c}_0(I)$입니다.

$p < \infty$일 때 절댓값의 $p$제곱의 합이 유한하면 그 합의 대부분은 유한 개의 좌표가 차지합니다. 나머지 좌표를 모두 $0$으로 바꾸어도 노름으로는 조금만 달라집니다. 고른 노름에서는 유한 개의 좌표 밖에서 값이 한꺼번에 작아야 그렇게 할 수 있는데, 그 조건을 그대로 적은 것이 $\mathrm{c}_0(I)$의 정의입니다. 값이 모두 $1$인 함수는 번호가 무한히 많으면 어디를 잘라도 오차가 $1$로 남습니다.

이 어림이 주는 이득은 두 가지입니다. 첫째, 유계 작용소는 $e_s$들에서의 값만 알면 정해집니다. 유한차원에서 행렬의 열이 하던 일과 같습니다. 둘째, 번호가 가산이면 가분입니다. 거꾸로 번호가 가산이 아니면 $e_s$들이 서로 $1$ 이상 떨어진 채 너무 많이 있어서, 수열 하나로는 그 모두에 다가갈 수 없습니다.

## 성질의 증명

:::hint
(3)의 (ii)에서 $\ell^p(I)$는 $s$에서의 값이 $|x(s)|^p$인 함수의 합을, $\mathrm{c}_0(I)$는 $\{s : |x(s)| \ge \varepsilon / 2\}$를 보라.
:::

:::hint
(7)의 (ii)에서는 조밀한 수열 $(x_n)$이 있을 때 $s$마다 $\lVert x_n - e_s \rVert < 1/2$인 가장 작은 $n$을 대응시켜 보라.
:::

:::proof
"ℓᵖ (n)"은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 번호이고, "합 (n)"은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 번호이다. 유한집합의 부분집합은 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 (1)), 두 유한집합의 합집합은 유한집합이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iv)).

**(1).** $x, y \in \mathbb{K}^I$, $\alpha \in \mathbb{K}$라 하자. $x(s) + \alpha y(s) \ne 0$이면 $x(s) \ne 0$이거나 $y(s) \ne 0$이므로 $\mathrm{c}_{00}(I)$는 부분공간이다. $x, y \in \mathrm{c}_0(I)$이고 $\varepsilon > 0$이라 하자. $|x(s) + \alpha y(s)| \ge \varepsilon$이면 $|x(s)| \ge \varepsilon / 2$이거나 $|\alpha|\,|y(s)| \ge \varepsilon / 2$이다. 뒤의 경우에는 $\alpha \ne 0$이고 $|y(s)| \ge \varepsilon / (2|\alpha|)$이다. 따라서 그런 $s$ 전체는 유한집합이고, $\mathrm{c}_0(I)$는 부분공간이다.

*포함 관계.* $x \in \mathrm{c}_{00}(I)$이고 $F = \{s : x(s) \ne 0\}$이라 하자. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3)과 (1)의 (i)에 의해 $\sum_{s \in I} |x(s)|^p = \sum_{s \in F} |x(s)|^p < \infty$이다. $x \in \ell^p(I)$이고 $\varepsilon > 0$이면 ℓᵖ (1)에 의해 $|x(s)| \ge \varepsilon$인 것은 정확히 $|x(s)|^p \ge \varepsilon^p$일 때이고, 합 (7)에 의해 그런 $s$는 유한 개이다. $x \in \mathrm{c}_0(I)$이면 $G = \{s : |x(s)| \ge 1\}$은 유한집합이고, $1$과 $G$에서의 $|x(s)|$ 가운데 가장 큰 수([[maximum-of-finite-set|유한집합의 최댓값]])가 모든 $|x(s)|$의 상계이다.

$I$가 유한집합이면 모든 $x \in \mathbb{K}^I$에서 $\{s : x(s) \ne 0\}$이 유한집합이다. $I$가 무한집합이고 $x$의 값이 모두 $1$이면 $\{s : |x(s)| \ge 1\} = I$는 유한집합이 아니다.

$I = \mathbb{N}$이라 하자. 마지막 포함이 등호가 아니라는 것은 방금 보았다. 값이 $n^{-2}$인 함수를 $x$라 하면, 모든 값이 $0$이 아니고 $\mathbb{N}$은 무한집합이므로([[natural-numbers-are-infinite|자연수의 집합은 무한집합]]) $x \notin \mathrm{c}_{00}(\mathbb{N})$이다. [[p-series|p-급수]]의 (1)에 의해 $n^{-2}$의 급수가 수렴하므로, 집합 위의 $0$ 이상인 항의 합의 (10)의 (ii)에 의해 $x \in \ell^1(\mathbb{N})$이고 ℓᵖ (5)에 의해 $x \in \ell^p(\mathbb{N})$이다. 값이 $n^{-1/p}$인 함수를 $y$라 하면 p-급수의 (5)에 의해, 양의 실수 $\varepsilon$에 대하여 $M$ 이상인 모든 $n$에서 $|y(n)| < \varepsilon$인 자연수 $M$이 있으므로 $y \in \mathrm{c}_0(\mathbb{N})$이다. $|y(n)|^p = n^{-1}$의 급수는 [[harmonic-series-diverges|조화급수의 발산]]의 (2)에 의해 수렴하지 않으므로 $y \notin \ell^p(\mathbb{N})$이다.

**(2).** $t \in I$에서 두 쪽의 값을 견준다. [[function-space-on-a-finite-set|함수의 공간]]의 (2)에 의해 오른쪽의 값은 $\sum_{s \in F} x(s)\,e_s(t)$이다. $t \in F$이면 $s = t$인 항만 남아 $x(t)$이고, $t \notin F$이면 $0 = x(t)$이다. 거꾸로 $\sum_{s \in F} \alpha(s)\,e_s$는 $F$ 밖에서 $0$이다.

$I$가 유한집합이면 $\mathrm{c}_{00}(I) = \mathbb{K}^I$는 함수의 공간의 (4)에 의해 유한차원이다. $\mathrm{c}_{00}(I)$가 유한차원이라 하고 기저를 $b_1, \dots, b_d$라 하자. $b_1, \dots, b_d$가 $0$이 아닌 점 전체의 집합 $F$는 유한 개의 유한집합의 합집합이므로 유한집합이다. $\mathrm{c}_{00}(I)$의 모든 원소는 $b_1, \dots, b_d$의 일차결합이므로 $F$ 밖에서 $0$이다. $t \in I$이면 $e_t \in \mathrm{c}_{00}(I)$이고 $e_t(t) = 1$이므로 $t \in F$이다. 따라서 $I = F$는 유한집합이다.

**(3).** (i) 모든 $s$에서 $|x_E(s)| \le |x(s)|$이다. $\ell^p(I)$에서는 ℓᵖ (4)의 (ii)를 쓴다. $x \in \mathrm{c}_0(I)$이면 $\{s : |x_E(s)| \ge \varepsilon\} \subseteq \{s : |x(s)| \ge \varepsilon\}$이므로 $x_E \in \mathrm{c}_0(I)$이고, 노름의 부등식은 $p = \infty$인 경우이다. 점마다 보면 $(x + \alpha y)_E = x_E + \alpha y_E$이므로 이 사상은 선형이고 유계 작용소이다.

(ii) $F_0 \subseteq E \subseteq I$이면 $x - x_E$는 $E$에서 $0$이고 $I - E$에서 $x$와 같다. $X = \ell^p(I)$이면 $s$에서의 값이 $|x(s)|^p$인 함수는 절대합가능하므로, 합 (4)의 (ii)에 의해 $F_0 \subseteq E \subseteq I$인 모든 $E$에서
$$
\begin{aligned}
\lVert x - x_E \rVert_{\ell^p}^p &= \sum_{s \in I - E} |x(s)|^p \\
&< \varepsilon^p
\end{aligned}
$$
인 유한집합 $F_0$이 있다. $X = \mathrm{c}_0(I)$이면 $F_0 = \{s : |x(s)| \ge \varepsilon / 2\}$로 둔다. $F_0 \subseteq E$이면 모든 $s$에서 $|(x - x_E)(s)| \le \varepsilon / 2$이므로 $\lVert x - x_E \rVert_{\ell^\infty} \le \varepsilon / 2 < \varepsilon$이다. $F$가 유한집합이면 (2)에 의해 $x_F = \sum_{s \in F} x(s)\,e_s$이다.

**(4).** $x \in \ell^p(I)$이고 $p < \infty$이면, (3)의 (ii)의 $F_0$에 대하여 $x_{F_0} \in \mathrm{c}_{00}(I)$이고 $\lVert x - x_{F_0} \rVert_{\ell^p} < \varepsilon$이다. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $\mathrm{c}_{00}(I)$는 조밀하다. $x \in \mathrm{c}_0(I)$일 때도 같은 논법으로 $x$는 $\ell^\infty(I)$에서 $\mathrm{c}_{00}(I)$의 폐포에 든다. 거꾸로 $x \in \ell^\infty(I)$가 그 폐포에 든다고 하자. $\varepsilon > 0$에 대하여 $\lVert x - y \rVert_{\ell^\infty} < \varepsilon$인 $y \in \mathrm{c}_{00}(I)$가 있다. $y(s) = 0$이면 $|x(s)| = |x(s) - y(s)| < \varepsilon$이므로 $\{s : |x(s)| \ge \varepsilon\}$은 유한집합 $\{s : y(s) \ne 0\}$에 포함된다. 따라서 $x \in \mathrm{c}_0(I)$이다.

폐포는 닫힌집합이므로 $\mathrm{c}_0(I)$는 [[completeness-of-lp-spaces|바나흐 공간]] $\ell^\infty(I)$의 닫힌 부분공간이고, 바나흐 공간의 (3)의 (i)에 의해 바나흐 공간이다. $\mathrm{c}_0(I)$의 모든 점에 $\mathrm{c}_{00}(I)$의 점이 얼마든지 가까이 있으므로 $\mathrm{c}_{00}(I)$는 $\mathrm{c}_0(I)$에서 조밀하다.

**(5).** (i) (2)에 의해 $T$와 $T'$은 $\mathrm{c}_{00}(I)$에서 같다. (4)에 의해 $\mathrm{c}_{00}(I)$는 $X$에서 조밀하고 $T$, $T'$은 연속이므로, [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (1)에 의해 $T = T'$이다.

(ii) $x \in \mathrm{c}_{00}(I)$에 대하여 $T_0 x = \sum_{s \in F} x(s)\,w(s)$로 둔다. 여기서 $F = \{s : x(s) \ne 0\}$이다. $F$를 더 큰 유한 부분집합으로 바꾸어도 더해지는 항은 $0_Y$이므로 값이 같다. $x, y \in \mathrm{c}_{00}(I)$와 $\alpha \in \mathbb{K}$에 대하여, $x$와 $y$가 $0$이 아닌 점을 모두 포함하는 유한집합 하나로 $T_0 x$, $T_0 y$, $T_0(x + \alpha y)$를 쓰면 $T_0(x + \alpha y) = T_0 x + \alpha T_0 y$이다. 가정에 의해 $T_0 : \mathrm{c}_{00}(I) \to Y$는 유계 작용소이고 $\lVert T_0 \rVert_{\mathrm{op}} \le c$이며, $T_0 e_s = w(s)$이다. 조밀한 부분집합에서의 연장의 (4)에 의해 $T_0$을 연장하는 $T \in \mathscr{L}(X, Y)$가 있고 $\lVert T \rVert_{\mathrm{op}} = \lVert T_0 \rVert_{\mathrm{op}} \le c$이다. 유일성은 (i)이다.

**(6).** $x \in \mathbb{K}^{\mathbb{N}}$이라 하자. $x$가 $0$으로 수렴하면 $\varepsilon > 0$에 대하여 $n \ge N$인 모든 $n$에서 $|x(n)| < \varepsilon$인 $N$이 있고, $\{n : |x(n)| \ge \varepsilon\}$은 유한집합 $\{1, \dots, N\}$에 포함된다. 거꾸로 이 집합이 유한집합이면, 공집합일 때는 $N = 1$, 아닐 때는 가장 큰 원소에 $1$을 더한 수를 $N$으로 두어 $n \ge N$이면 $|x(n)| < \varepsilon$이다.

$x \in X$이고 $\varepsilon > 0$이라 하자. (3)의 (ii)의 $F_0$을 잡고, $F_0 \subseteq \{1, \dots, N_0\}$인 자연수 $N_0$을 잡는다. $N \ge N_0$이면 $x(n)\,e_n$의 급수의 $N$번째 부분합은 $E = \{1, \dots, N\}$으로 자른 $x_E$이고 $F_0 \subseteq E$이므로 $x$와의 거리가 $\varepsilon$보다 작다.

$p < \infty$이면 $\mathrm{c}_{00}(\mathbb{N})$은 $\ell^p(\mathbb{N})$에서 조밀하고, (1)에 의해 $\ell^p(\mathbb{N})$과 다르므로 $\ell^p(\mathbb{N})$의 닫힌집합이 아니다. $p = \infty$이면 (4)와 (1)에 의해 폐포 $\mathrm{c}_0(\mathbb{N})$이 $\mathrm{c}_{00}(\mathbb{N})$과 다르므로 닫힌집합이 아니다. 바나흐 공간의 (3)의 (ii)에 의해 $\mathrm{c}_{00}(\mathbb{N})$은 어느 노름으로도 바나흐 공간이 아니다.

**(7).** (i) $I$가 유한집합이면 두 공간은 $\mathbb{K}^I$이고 유한차원이므로 [[separable-normed-space|가분 노름공간]]의 (8)의 (i)에 의해 가분이다. $I$가 가산 무한이라 하고 전단사 $a : \mathbb{N} \to I$를 잡자. $x \in X$와 $\varepsilon > 0$에 대하여 (3)의 (ii)의 $F_0$을 잡는다. $\{a^{-1}(s) : s \in F_0\}$은 [[image-of-finite-set|유한집합의 상]]이므로 유한집합이고, $F_0 \subseteq \{a(1), \dots, a(n)\}$인 자연수 $n$이 있다. 이 집합을 $E$라 하면 $x_E = \sum_{k=1}^{n} x(a(k))\,e_{a(k)}$이고 $\lVert x - x_E \rVert_X < \varepsilon$이다. 가분 노름공간의 (7)을 $v_k = e_{a(k)}$인 수열에 쓴다.

(ii) $X$를 이 두 종류의 공간 가운데 하나라 하고 $(x_n)$을 $X$에서 조밀한 수열이라 하자. $s \in I$마다 $\lVert x_n - e_s \rVert_X < 1/2$인 자연수 $n$이 있고, 그 가운데 가장 작은 것을 $\nu(s)$라 하자([[well-ordering-principle|정렬 원리]]). $\nu(s) = \nu(t) = n$이면
$$
\begin{aligned}
&\lVert e_s - e_t \rVert_X \\
&\quad \le \lVert e_s - x_n \rVert_X + \lVert x_n - e_t \rVert_X \\
&\quad < 1
\end{aligned}
$$
이다. $s \ne t$이면 $e_s - e_t$의 $s$번째 좌표가 $1$이므로 ℓᵖ (4)의 (i)에 의해 $\lVert e_s - e_t \rVert_X \ge 1$이다. 따라서 $s = t$이고 $\nu : I \to \mathbb{N}$은 단사이다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에 의해 $I$는 가산이다.

(iii) $I$가 유한집합이면 (i)처럼 가분이다. $\ell^\infty(I)$가 가분이면 (ii)에 의해 $I$는 가산이다. $I$가 무한집합이라 하면 전단사 $a : \mathbb{N} \to I$가 있고, ℓᵖ (8)에 의해 $x$를 $x \circ a$로 보내는 사상은 $\ell^\infty(I)$에서 $\ell^\infty(\mathbb{N})$으로의 노름을 보존하는 전사이다. 가분 노름공간의 (3)의 (i)에 의해 $\ell^\infty(\mathbb{N})$이 가분인데, 이것은 ℓᵖ (3)에 의해 고른 노름을 준 $\operatorname{Bd}(\mathbb{N}, \mathbb{K})$이므로 [[normed-space-examples|노름공간의 예]]의 (6)에 어긋난다. 따라서 $I$는 유한집합이다.
:::

## 예시와 반례

:::example[등비수열을 잘라 낸 오차]
$x \in \mathbb{K}^{\mathbb{N}}$을 $x(n) = 2^{-n}$으로 정하고 $E = \{1, \dots, N\}$으로 자릅시다. $\lVert x - x_E \rVert_{\ell^1} = \sum_{n > N} 2^{-n} = 2^{-N}$입니다. $\ell^2$에서는 $\sum_{n > N} 4^{-n} = 4^{-N}/3$이므로 $\lVert x - x_E \rVert_{\ell^2} = 2^{-N}/\sqrt{3}$이고, $\ell^\infty$에서는 남은 값 가운데 가장 큰 $2^{-(N+1)}$입니다. 오차가 $1/100$보다 작아지는 가장 작은 $N$은 $\ell^1$에서 $7$이고, $\ell^2$와 $\ell^\infty$에서는 $6$입니다.
:::

:::example[번호가 실수인 함수]
$I = \mathbb{R}$로 두고, $q \in \mathbb{N}$이면 $x(1/q) = 1/q$이고 나머지 실수에서는 $0$인 함수 $x : \mathbb{R} \to \mathbb{K}$를 생각합시다. $|x(s)| \ge \varepsilon$인 $s$는 $q \le 1/\varepsilon$인 $1/q$뿐이므로 $x \in \mathrm{c}_0(\mathbb{R})$입니다. 정의에 실수의 순서나 거리는 쓰이지 않습니다. $0$으로 가는 함수라는 말은 $s$가 커질 때의 극한에 관한 말이 아니라, 큰 값을 갖는 번호가 유한 개라는 말입니다. $\mathbb{R}$는 무한집합이고 [[reals-are-not-countably-infinite|가산 무한이 아니므로]] (7)의 (ii)에 의해 $\mathrm{c}_0(\mathbb{R})$는 가분이 아닙니다.
:::

:::counterexample[고른 노름에서 수렴하지 않는 급수]
$x \in \ell^\infty(\mathbb{N})$의 값이 모두 $1$이라 합시다. $x(n)\,e_n = e_n$의 급수의 $N$번째 부분합을 $x_N$이라 하면 $\lVert x - x_N \rVert_{\ell^\infty} = 1$이므로 부분합은 $x$로 다가가지 않습니다. 서로 다른 두 부분합의 거리도 $1$이어서 이 급수는 $\ell^\infty(\mathbb{N})$의 어떤 벡터로도 수렴하지 않습니다. (6)의 등식에서 $X = \ell^\infty(\mathbb{N})$이 빠진 까닭입니다.
:::

## 확인 질문

:::check[$x \in \mathbb{K}^{\mathbb{N}}$이 $n$이 짝수이면 $x(n) = 1/n$, 홀수이면 $x(n) = 0$이라 하자. $\mathrm{c}_{00}(\mathbb{N})$, $\ell^1(\mathbb{N})$, $\ell^2(\mathbb{N})$, $\mathrm{c}_0(\mathbb{N})$ 가운데 어디에 속하는가?]
$\ell^2(\mathbb{N})$과 $\mathrm{c}_0(\mathbb{N})$에 속합니다. $0$이 아닌 값이 무한히 많으므로 $\mathrm{c}_{00}(\mathbb{N})$에는 속하지 않습니다. 절댓값의 합은 $\sum_{k} 1/(2k)$인데 조화급수의 절반이므로 유한하지 않고, 제곱의 합은 $\sum_{k} 1/(4k^2)$이므로 유한합니다. $0$으로 수렴하는 수열이므로 $\mathrm{c}_0(\mathbb{N})$의 원소입니다.
:::

:::check[$I = \emptyset$이면 (4)와 (7)은 무엇을 말하는가?]
$\mathbb{K}^\emptyset$의 원소는 빈 함수 하나이므로 $\mathrm{c}_{00}(\emptyset)$, $\ell^p(\emptyset)$, $\mathrm{c}_0(\emptyset)$, $\ell^\infty(\emptyset)$이 모두 영공간입니다. (4)는 영공간이 자기 자신에서 조밀하고 바나흐 공간이라는 말이고, (7)은 영공간이 가분이라는 말입니다. 공집합은 유한집합이므로 (7)의 세 문장과 어긋나지 않습니다.
:::
