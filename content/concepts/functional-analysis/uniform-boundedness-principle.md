---
title: 고른 유계 원리
title_en: Uniform Boundedness Principle
aliases: [바나흐–슈타인하우스 정리, 균등 유계 원리, 가분 바나흐 공간의 고른 유계 원리, uniform boundedness principle, uniform boundedness theorem, Banach–Steinhaus theorem]
kind: theorem
field: functional-analysis
msc: ["46B20", "47A30", "46B26", "03E25"]
level: undergrad
summary: 가분 바나흐 공간에서 나가는 유계 작용소의 모임이 벡터마다 유계이면 작용소 노름으로도 한꺼번에 유계이다. 노름이 한꺼번에 유계가 아니면 값이 유계가 아닌 벡터가 있고, 그런 벡터는 조밀하게 있다. 벡터마다 수렴하는 유계 작용소의 수열의 극한은 유계 작용소이다.
requires: [normed-space, banach-space, bounded-linear-operator, space-of-bounded-operators, separable-normed-space, baire-category-theorem, space-of-bounded-functions-is-banach, finitely-supported-and-null-functions, linear-maps-over-a-field, metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, dense-subset, closure-in-a-metric-space, bounded-sequence-in-metric-space, cauchy-sequence-in-metric-space, convergence-in-metric-spaces, sequence-in-a-space, archimedean-property, limits-preserve-inequalities]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.5 Baire's Theorem and the uniform boundedness principle, Theorem 3.13, Corollary 3.4 (pp.71–72)"
    checked: original
    note: "Theorem 3.13 은 바나흐 공간에서 노름공간으로 가는 유계 작용소의 모임이 점마다 유계이면 노름이 유계라는 정리이다. (2)와 같은 진술이고 출처는 가분을 가정하지 않는다. 증명은 모든 작용소의 값이 m 이하인 벡터의 집합 A_m 에 베어 정리를 쓰는 것이고, (3)의 증명이 같은 길을 따른다. 출처는 A_m 에 드는 공의 중심을 원점으로 옮기며 상수 2m/r 을 얻고, (1)의 증명은 두 점의 차를 반으로 나누어 m/r 을 얻는다. Corollary 3.4 는 두 바나흐 공간 사이의 유계 작용소의 수열이 점마다 수렴하면 극한이 유계라는 것이다((4)). 출처는 이 정리가 Banach 와 Steinhaus 의 것이라고 적는다."
  - ref: fellhauer-three-theorems-and-choice
    loc: "3.1 Introduction, Theorem 3.1.1 (p.8); 3.4 The UBP for real-valued functions, Theorem 3.4.1, Theorem 3.4.2 (p.17)"
    checked: original
    note: "Theorem 3.1.1 은 가분을 가정하지 않은 꼴의 진술이다. Theorem 3.4.2 는 실수값 유계 범함수의 수열에 대한 꼴(Theorem 3.4.1)이 선택 공리 없는 집합론에서 가산 다중 선택 공리(axiom of countable multiple choice)와 동치라고 적는다."
  - ref: karagila-zornian-functional-analysis
    loc: "2.4 On consequences of the Baire Category Theorem (p.11)"
    checked: original
    note: "출처는 열린 사상 정리, 고른 유계 원리, 닫힌 그래프 정리의 증명이 베어 정리에 이미 들어 있는 것보다 더 많은 선택을 쓰지 않는다고 적는다."
  - ref: mathlib4-functional-analysis
    loc: "banach_steinhaus, Analysis/Normed/Operator/BanachSteinhaus.lean:37–41"
    checked: original
    note: "완비인 공간에서 나가는 연속 선형사상의 모임에 대한 (2)의 형식 증명이다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "8.5.4 (p.41)"
    checked: original
    note: "출처는 선택 공리 없는 집합론에서, 어떤 조건을 만족하는 집합 X 가 있으면 ℓ²(X) 위에 점마다 유계이지만 고르게 유계가 아닌 작용소의 수열이 있어 고른 유계 원리가 성립하지 않는다고 적는다. (2)는 가분인 공간에서만 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 것이다. 유계 작용소와 작용소 노름 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이고, 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 것이다. 아래에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $\mathcal{F}$는 $\mathscr{L}(X, Y)$의 부분집합이다. $\mathcal{F}$는 공집합이거나 무한집합이어도 된다.

$\mathcal{F}$가 **점마다 유계**(pointwise bounded)인 것은 정확히, 모든 $x \in X$에 대하여 실수 $M$이 있어 모든 $T \in \mathcal{F}$에서 $\lVert Tx \rVert_Y \le M$일 때이다. $M$은 $x$에 따라 달라도 된다.

1. (공 하나에서의 어림) $T \in \mathscr{L}(X, Y)$이고 $a \in X$이며 $r > 0$, $m \ge 0$이 실수라 하자. 모든 $x \in B(a, r)$에서 $\lVert Tx \rVert_Y \le m$이면 $\lVert T \rVert_{\mathrm{op}} \le m/r$이다. $X$는 가분이거나 바나흐 공간이 아니어도 된다.
2. (**고른 유계 원리**, uniform boundedness principle) $X$가 가분 바나흐 공간이고 $\mathcal{F}$가 점마다 유계이면, 실수 $C$가 있어 모든 $T \in \mathcal{F}$에서 $\lVert T \rVert_{\mathrm{op}} \le C$이다.
3. (유계가 아닌 벡터) $X$가 가분 바나흐 공간이고, 모든 실수 $C$에 대하여 $\lVert T \rVert_{\mathrm{op}} > C$인 $T \in \mathcal{F}$가 있다고 하자. 그러면 다음을 만족하는 $x \in X$가 있고, 그런 $x$ 전체의 집합은 $X$에서 조밀하다: 모든 실수 $M$에 대하여 $\lVert Tx \rVert_Y > M$인 $T \in \mathcal{F}$가 있다.
4. (점마다 수렴하는 수열) $X$가 가분 바나흐 공간이고, $(T_n)$이 $\mathscr{L}(X, Y)$의 수열이며, 모든 $x \in X$에서 $Y$의 수열 $(T_n x)$가 수렴한다고 하자. $(T_n x)$의 극한을 $Tx$라 하면 다음이 성립한다.
   - (i) 모든 자연수 $n$에서 $\lVert T_n \rVert_{\mathrm{op}} \le C$인 실수 $C$가 있다.
   - (ii) $T \in \mathscr{L}(X, Y)$이고, (i)의 $C$마다 $\lVert T \rVert_{\mathrm{op}} \le C$이다.
5. (조밀한 부분집합에서 수렴하면) $Y$가 바나흐 공간이고, $(T_n)$이 $\mathscr{L}(X, Y)$의 수열이며, $C$가 모든 $n$에서 $\lVert T_n \rVert_{\mathrm{op}} \le C$인 실수라 하자. $X$의 조밀한 부분집합 $D$가 있어 모든 $x \in D$에서 $(T_n x)$가 수렴하면, 모든 $x \in X$에서 $(T_n x)$가 수렴하고 그 극한을 $Tx$라 하면 $T \in \mathscr{L}(X, Y)$, $\lVert T \rVert_{\mathrm{op}} \le C$이다. $X$는 가분이거나 바나흐 공간이 아니어도 된다.
:::

:::english
The scalars $\mathbb{K}$ and normed spaces are as in the entry on normed spaces, Banach spaces as in the entry on Banach spaces, and separability as in the entry on separable metric spaces. Bounded operators and the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ are as in the entry on bounded operators, $\mathscr{L}(X, Y)$ as in the entry on the space of bounded operators, and density as in the entry on dense subsets. Below, $X$ and $Y$ are normed spaces over $\mathbb{K}$ and $\mathcal{F}$ is a subset of $\mathscr{L}(X, Y)$. $\mathcal{F}$ may be empty or infinite.

$\mathcal{F}$ is **pointwise bounded** exactly when for every $x \in X$ there is a real number $M$ such that $\lVert Tx \rVert_Y \le M$ for every $T \in \mathcal{F}$. The number $M$ may depend on $x$.

1. (An estimate from one ball) Let $T \in \mathscr{L}(X, Y)$, let $a \in X$ and let $r > 0$ and $m \ge 0$ be real numbers. If $\lVert Tx \rVert_Y \le m$ for every $x \in B(a, r)$, then $\lVert T \rVert_{\mathrm{op}} \le m/r$. Here $X$ need not be separable or a Banach space.
2. (**Uniform boundedness principle**) If $X$ is a separable Banach space and $\mathcal{F}$ is pointwise bounded, then there is a real number $C$ with $\lVert T \rVert_{\mathrm{op}} \le C$ for every $T \in \mathcal{F}$.
3. (Vectors of unboundedness) Let $X$ be a separable Banach space and suppose that for every real number $C$ there is a $T \in \mathcal{F}$ with $\lVert T \rVert_{\mathrm{op}} > C$. Then there is an $x \in X$ with the following property, and the set of all such $x$ is dense in $X$: for every real number $M$ there is a $T \in \mathcal{F}$ with $\lVert Tx \rVert_Y > M$.
4. (Pointwise convergent sequences) Let $X$ be a separable Banach space and let $(T_n)$ be a sequence in $\mathscr{L}(X, Y)$ such that the sequence $(T_n x)$ in $Y$ converges for every $x \in X$. Writing $Tx$ for the limit of $(T_n x)$, the following hold.
   - (i) There is a real number $C$ with $\lVert T_n \rVert_{\mathrm{op}} \le C$ for every natural number $n$.
   - (ii) $T \in \mathscr{L}(X, Y)$, and $\lVert T \rVert_{\mathrm{op}} \le C$ for each $C$ as in (i).
5. (Convergence on a dense subset) Let $Y$ be a Banach space, let $(T_n)$ be a sequence in $\mathscr{L}(X, Y)$, and let $C$ be a real number with $\lVert T_n \rVert_{\mathrm{op}} \le C$ for every $n$. If there is a dense subset $D$ of $X$ such that $(T_n x)$ converges for every $x \in D$, then $(T_n x)$ converges for every $x \in X$, and, writing $Tx$ for the limit, $T \in \mathscr{L}(X, Y)$ and $\lVert T \rVert_{\mathrm{op}} \le C$. Here $X$ need not be separable or a Banach space.
:::

## 직관

작용소가 여러 개 있을 때 "유계"는 두 가지로 말할 수 있습니다. 하나는 벡터를 먼저 정하고 그 벡터의 상들이 유계인지 묻는 것이고, 다른 하나는 모든 작용소가 단위 공을 한꺼번에 같은 크기의 공 안으로 보내는지 묻는 것입니다. 둘째 말이 첫째 말보다 훨씬 강해 보입니다. 이 정리는 $X$가 가분 바나흐 공간이면 둘이 같다고 말합니다.

까닭은 베어 범주 정리입니다. 모든 작용소의 값이 $m$ 이하인 벡터를 모은 집합을 $A_m$이라 합시다. 점마다 유계라는 것은 $A_1$, $A_2$, …가 $X$를 덮는다는 뜻입니다. $A_m$은 닫힌집합이므로 그 가운데 하나는 공을 포함합니다. 선형사상은 공 하나에서 어림되면 어디에서나 어림됩니다. 어느 공이든 옮기고 늘이면 단위 공이 되기 때문입니다.

쓸 때는 (3)의 꼴이 편할 때가 많습니다. 어떤 현상이 일어나는 벡터를 직접 만드는 대신, 작용소들의 노름이 유계가 아니라는 것만 계산하면 그런 벡터가 있다는 결론이 나옵니다.

(4)는 $T_n$이 작용소 노름으로 수렴한다고 말하지 않습니다. 벡터마다 수렴하기만 해도 극한이 유계 작용소라는 것입니다.

## 증명

:::idea
모든 $T \in \mathcal{F}$의 값이 $m$ 이하인 벡터의 집합 $A_m$은 닫힌집합이다. 이 집합들이 공 하나를 덮으면 베어 범주 정리에 의해 어느 $A_m$이 공을 포함하고, (1)이 노름을 한꺼번에 어림한다.
:::

:::hint
(1)에서는 $a + tu$와 $a - tu$를 함께 본다. 두 벡터의 차의 반은 $tu$이다.
:::

:::proof
유계 작용소와 작용소 노름의 (2)의 (i)을 "기본 어림"이라 부르자.

**(1).** $u \in X$이고 $\lVert u \rVert_X \le 1$이라 하자. $0 < t < r$이면 $a + tu$와 $a - tu$는 $B(a, r)$에 속하고 $tu = \tfrac{1}{2}\bigl((a + tu) - (a - tu)\bigr)$이므로
$$
\begin{aligned}
&t\, \lVert Tu \rVert_Y \\
&\quad \le \tfrac{1}{2} \lVert T(a + tu) \rVert_Y \\
&\qquad + \tfrac{1}{2} \lVert T(a - tu) \rVert_Y \\
&\quad \le m
\end{aligned}
$$
이다. $r$보다 작은 모든 양수 $t$에서 $t\, \lVert Tu \rVert_Y \le m$이므로 $r\, \lVert Tu \rVert_Y \le m$이다. 작용소 노름은 이런 $\lVert Tu \rVert_Y$의 상한이므로 $m/r$ 이하이다.

**(3).** 결론의 성질을 갖는 $x$ 전체의 집합을 $E$라 하고, $E$가 조밀하지 않다고 하자. [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)에 의해 $B(a, r) \cap E = \emptyset$인 $a \in X$와 실수 $r > 0$이 있다. 자연수 $m$에 대하여
$$
\begin{aligned}
A_m = \{x \in X :\ &\text{모든 } T \in \mathcal{F} \text{에서} \\
&\lVert Tx \rVert_Y \le m\}
\end{aligned}
$$
이라 하자. $x \in X - E$이면 모든 $T \in \mathcal{F}$에서 $\lVert Tx \rVert_Y \le M$인 실수 $M$이 있고, $M \le m$인 자연수 $m$에 대하여 $x \in A_m$이다. 따라서 $B(a, r) \subseteq \bigcup \{A_m : m \in \mathbb{N}\}$이다.

$A_m$은 닫힌집합이다. $x \notin A_m$이면 $\lVert Tx \rVert_Y > m$인 $T \in \mathcal{F}$가 있다. $\delta = (\lVert Tx \rVert_Y - m)(\lVert T \rVert_{\mathrm{op}} + 1)^{-1}$은 양수이고, $\lVert x' - x \rVert_X < \delta$이면 기본 어림에 의해
$$
\begin{aligned}
&\lVert Tx' \rVert_Y \\
&\quad \ge \lVert Tx \rVert_Y - \lVert T(x' - x) \rVert_Y > m
\end{aligned}
$$
이므로 $x' \notin A_m$이다. [[open-set-in-metric-space|거리공간의 열린집합]]의 (3)에 의해 $A_m$은 닫힌집합이다.

$X$는 가분이고 완비이므로 [[baire-category-theorem|베어 범주 정리]]의 (2)를 $U = B(a, r)$에 쓰면 $B(b, \rho) \subseteq A_m$인 자연수 $m$과 $b \in X$와 실수 $\rho > 0$이 있다. (1)에 의해 모든 $T \in \mathcal{F}$에서 $\lVert T \rVert_{\mathrm{op}} \le m/\rho$이다. 이것은 가정에 어긋난다. 따라서 $E$는 조밀하다. $X \ne \emptyset$이므로 조밀한 부분집합의 (1)에 의해 $E \ne \emptyset$이다.

**(2).** 그런 $C$가 없으면 (3)의 가정이 성립하므로, 값이 유계가 아닌 $x \in X$가 있다. 이것은 $\mathcal{F}$가 점마다 유계라는 것에 어긋난다.

**(4).** (i) 수렴하는 수열은 유계이므로([[bounded-sequence-in-metric-space|거리공간의 유계인 수열]]의 (3)) $\{T_n : n \in \mathbb{N}\}$은 점마다 유계이다. (2)를 쓴다.

(ii) $x, x' \in X$이고 $\alpha \in \mathbb{K}$이면 노름공간의 (3)의 (ii)에 의해 $(T_n(\alpha x + x')) = (\alpha T_n x + T_n x')$은 $\alpha Tx + Tx'$으로 수렴한다. 극한은 하나이므로 $T(\alpha x + x') = \alpha Tx + Tx'$이고 $T$는 선형이다. 같은 (ii)에 의해 $(\lVert T_n x \rVert_Y)$는 $\lVert Tx \rVert_Y$로 수렴하고 모든 항이 $C \lVert x \rVert_X$ 이하이므로 $\lVert Tx \rVert_Y \le C \lVert x \rVert_X$이다([[limits-preserve-inequalities|극한과 부등식]]). $0 \le \lVert T_1 \rVert_{\mathrm{op}} \le C$이므로 유계 작용소와 작용소 노름의 (2)의 (ii)에 의해 $\lVert T \rVert_{\mathrm{op}} \le C$이다.

**(5).** $x \in X$이고 $\varepsilon$이 양의 실수라 하자. $C \ge 0$이다. $\lVert x - z \rVert_X < \varepsilon\, (3C + 3)^{-1}$인 $z \in D$가 있다. $(T_n z)$는 수렴하므로 코시 수열이고([[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (3)), 자연수 $N$이 있어 $n, k \ge N$이면 $\lVert T_n z - T_k z \rVert_Y < \varepsilon / 3$이다. 이때
$$
\begin{aligned}
&\lVert T_n x - T_k x \rVert_Y \\
&\quad \le \lVert T_n(x - z) \rVert_Y + \lVert T_n z - T_k z \rVert_Y \\
&\qquad + \lVert T_k(z - x) \rVert_Y \\
&\quad < \varepsilon
\end{aligned}
$$
이다. $Y$는 완비이므로 $(T_n x)$는 수렴한다. 나머지는 (4)의 (ii)의 증명과 같다. 그 증명은 (i)의 $C$와 점마다의 수렴만 썼다.
:::

## 예시와 반례

:::example[0 에서 오른쪽으로 미분할 수 없는 연속함수]
$X = C([0, 1], \mathbb{R})$에 [[space-of-bounded-functions-is-banach|고른 노름]]을 주고 $T_n f = n\bigl(f(1/n) - f(0)\bigr)$으로 둡시다. $X$는 [[separable-normed-space|가분]] 바나흐 공간입니다. $|T_n f| \le 2n \lVert f \rVert_\infty$입니다. $f(0) = -1$이고 $[0, 1/n]$에서 일차식이며 $[1/n, 1]$에서 $1$인 함수는 노름이 $1$이고 $T_n f = 2n$입니다. 그래서 $\lVert T_n \rVert_{\mathrm{op}} = 2n$이고, 이 노름들은 유계가 아닙니다.

(3)에 의해 수열 $(T_n f)$가 유계가 아닌 연속함수 $f$가 $X$에서 조밀하게 있습니다. 그런 $f$는 $0$에서 미분가능하지 않습니다. 이 경우에는 직접 찾을 수도 있습니다. $f(t) = \sqrt{t}$이면 $T_n f = \sqrt{n}$입니다.
:::

:::counterexample[완비가 아닌 공간의 점마다 유계인 수열]
유한 개의 번호에서만 $0$이 아닌 함수 $x : \mathbb{N} \to \mathbb{K}$ 전체의 공간 $\mathrm{c}_{00}(\mathbb{N})$([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]])에 고른 노름을 줍시다. $n$에서 값이 $1$이고 다른 점에서 $0$인 함수들의 일차결합이 $\mathrm{c}_{00}(\mathbb{N})$의 원소 전부이므로, [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (7)에 의해 $\mathrm{c}_{00}(\mathbb{N})$은 가분입니다.

$T_n x = n\, x(n)$으로 둡시다. $x \in \mathrm{c}_{00}(\mathbb{N})$이면 충분히 큰 $n$에서 $x(n) = 0$이므로 $\{T_n x : n \in \mathbb{N}\}$은 유한집합이고 유계입니다. 그런데 $\lVert T_n \rVert_{\mathrm{op}} = n$입니다. (2)에서 $X$가 바나흐 공간이라는 가정을 그냥 뺄 수는 없습니다.
:::

:::counterexample[점마다의 극한이 유계가 아닌 경우]
같은 공간 $\mathrm{c}_{00}(\mathbb{N})$에서 $S_n x = \sum_{k=1}^{n} x(k)$로 둡시다. $|S_n x| \le n \lVert x \rVert_\infty$이므로 $S_n$은 유계 작용소입니다. $x \in \mathrm{c}_{00}(\mathbb{N})$이면 $(S_n x)$는 어느 번호부터 일정하므로 수렴합니다. 그 극한 $Sx$는 $x$의 값을 모두 더한 것입니다. $1, \dots, m$에서 $1$이고 다른 번호에서 $0$인 함수는 노름이 $1$이고 $S$의 값이 $m$이므로 $S$는 유계 작용소가 아닙니다. (4)도 $X$가 바나흐 공간이 아니면 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[(4)에서 수열이 작용소 노름으로도 $T$로 수렴하는가?]
그렇지 않을 수 있습니다. $C([0, 1], \mathbb{K})$에서 $T_n f = f(1/n)$, $Tf = f(0)$으로 둡시다. $f$가 $0$에서 연속이므로 $(T_n f)$는 $Tf$로 수렴합니다. 그런데 $f(0) = -1$이고 $f(1/n) = 1$이며 노름이 $1$인 $f$가 있으므로 모든 $n$에서 $\lVert T_n - T \rVert_{\mathrm{op}} = 2$입니다.
:::

:::check[$\mathcal{F}$가 유한집합이면 (2)에서 $X$에 관한 가정이 필요한가?]
필요하지 않습니다. 유한 개의 실수 $\lVert T \rVert_{\mathrm{op}}$ 가운데 가장 큰 것을 $C$로 잡으면 됩니다. $\mathcal{F} = \emptyset$이면 아무 실수나 됩니다. (2)는 $\mathcal{F}$가 무한집합일 때 뜻이 있는 정리입니다.
:::
