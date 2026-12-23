---
title: ℓᵖ 공간의 완비성
title_en: Completeness of the Spaces ℓᵖ
aliases: ["ℓᵖ 는 바나흐 공간이다", "ℓ² 의 칸토어 완비성", 좌표별 수렴, completeness of sequence spaces, coordinatewise convergence]
kind: theorem
field: functional-analysis
msc: ["46B45", "46B25", "46C05", "03E25"]
level: undergrad
summary: 아무 집합을 번호로 쓰는 ℓᵖ 공간이 바나흐 공간임을 증명한다. 집합들의 감소열을 좌표마다 잘라 극한의 좌표를 하나씩 정하므로 점을 고르지 않는다. 노름으로 수렴하는 것과 좌표마다 수렴하는 것의 관계도 밝힌다.
requires: [set, subset, function, lp-space-on-a-set, normed-space, banach-space, cantor-complete-metric-space, space-of-bounded-functions-is-banach, function-space-on-a-finite-set, sum-over-a-finite-set, finite-set, number-of-elements-is-unique, maximum-of-finite-set, diameter, closed-set, interior-and-closure, closure-in-a-metric-space, bounded-maps-and-uniform-metric, sequence-in-a-space, convergence-in-metric-spaces, cauchy-sequence-in-metric-space, recursion-theorem, linear-maps-over-a-field, injective-surjective-bijective, cantor-intersection-theorem]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "3절 Orthonormal Bases and ℓ²-Spaces, 3.0.4 Proposition, p.7–8"
    checked: original
    note: "아무 집합 X 에 대하여 복소수 스칼라의 ℓ²(X) 가 σ-complete, 곧 이 사이트의 칸토어 완비라는 명제이고 증명이 있다. 출처도 좌표마다 폐포의 감소열을 한 점 c_x 로 좁힌 뒤 유한 부분집합 F 로 자른다. 출처는 F 에 대응하는 유한차원 부분공간으로의 직교사영과 그 부분공간의 완비를 쓰고, 이 항목은 직교사영 대신 작은 집합의 원소 하나와 유한 합의 민코프스키 부등식을 써서 1 이상인 모든 p 를 함께 다룬다."
  - ref: sandoval-romero-measure-and-integration
    loc: "7.3 The spaces Lᵖ, Theorem 7.20 (Riesz–Fischer) 와 증명 (p.209–211), Corollary 7.22 (p.212)"
    checked: original
    note: "측도공간 위의 Lᵖ 가 코시 수열의 뜻으로 바나흐 공간이라는 리스–피셔 정리이고, Corollary 7.22 가 실수열의 공간의 경우이다. (1)에서 I = ℕ, 𝕂 = ℝ 이고 완비를 코시 수열로 읽은 것이다. 출처는 빠르게 다가가는 부분수열과 그 차의 급수로 극한을 만들고, 이 항목은 닫힌집합의 감소열을 좌표마다 좁힌다."
  - ref: trench-real-analysis
    loc: "8.1 Introduction to Metric Spaces, 연습문제 8.1.26 (b), 8.1.29 (b), trench_real_analysis.tex:37979–38008; 8.2 Compact Sets in a Metric Space, 연습문제 8.2.4 (b), tex:38650–38664"
    checked: original
    note: "실수열의 공간 ℓ_∞ 와 ℓ_p 가 코시 수열의 뜻으로 완비임을 보이라는 문제이다((1)). 연습문제 8.2.4 (b)는 ℓ_∞ 에서 한 번호의 값만 1 인 수열 전체가 유계이지만 완전유계가 아님을 보이라는 것이고, (4)의 (iv)의 e_n 과 같은 수열을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]]의 것이고, $\ell^p(I)$와 그 노름, 좌표 $x(s)$, 한 점의 함수 $e_s$, $\ell^2(I)$의 내적은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이다. 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 지름 $\operatorname{diam}$은 [[diameter|지름]]의 것이다. 집합의 감소하는 수열과 그 교집합은 [[cantor-intersection-theorem|칸토어 교집합 정리]]의 뜻으로 쓴다. 아래에서 $I$는 아무 집합이고, 따로 말이 없으면 $1 \le p \le \infty$이다. 값 $x_n(s)$의 수렴은 $\mathbb{K}$에서의 수렴이다.

다음이 성립한다.

1. (바나흐 공간) $\ell^p(I)$는 바나흐 공간이다.
2. (교집합의 점의 좌표) $(A_n)$이 $\ell^p(I)$의 공집합이 아니고 유계인 닫힌집합들의 감소하는 수열이고 $(\operatorname{diam} A_n)$이 $0$으로 수렴한다고 하자. 모든 $A_n$에 드는 점 $x$가 정확히 하나 있다. $s \in I$마다 $x(s)$는 모든 자연수 $n$에서 $\{g(s) : g \in A_n\}$의 폐포에 드는 하나뿐인 스칼라이다. $g \in A_n$이면 $\lVert g - x \rVert_{\ell^p} \le \operatorname{diam} A_n$이다.
3. ($p = 2$) $\ell^2(I)$는 내적 $\langle x, y \rangle = \sum_{s \in I} x(s)\,\overline{y(s)}$이 정하는 거리로 칸토어 완비이다.
4. (좌표마다의 수렴) $(x_n)$이 $\ell^p(I)$의 수열이라 하자.
   - (i) $(x_n)$이 $\ell^p(I)$에서 $x$로 수렴하면 모든 $s \in I$에서 $(x_n(s))$가 $x(s)$로 수렴한다.
   - (ii) $x \in \mathbb{K}^I$이고 모든 $s \in I$에서 $(x_n(s))$가 $x(s)$로 수렴하며, 모든 $n$에서 $\lVert x_n \rVert_{\ell^p} \le M$인 실수 $M$이 있으면, $x \in \ell^p(I)$이고 $\lVert x \rVert_{\ell^p} \le M$이다.
   - (iii) $x \in \mathbb{K}^I$이고 모든 $s \in I$에서 $(x_n(s))$가 $x(s)$로 수렴하며 $(x_n)$이 $\ell^p(I)$의 코시 수열이면, $x \in \ell^p(I)$이고 $(x_n)$은 $\ell^p(I)$에서 $x$로 수렴한다.
   - (iv) $I = \mathbb{N}$이면 모든 $s$에서 $(e_n(s))$는 $0$으로 수렴한다. 그러나 $m \ne n$이면 $\lVert e_m - e_n \rVert_{\ell^p} \ge 1$이고, $\ell^p(\mathbb{N})$에서 수렴하는 $(e_n)$의 부분수열은 없다.
5. (번호의 일부만 쓰는 부분공간) $J \subseteq I$이면, 모든 $s \in I - J$에서 $x(s) = 0$인 $x \in \ell^p(I)$ 전체의 집합 $W$는 $\ell^p(I)$의 닫힌 부분공간이고 바나흐 공간이다. $x \in W$를 $J$로의 제한 $x|_J$로 보내는 사상 $W \to \ell^p(J)$는 노름을 보존하는 전단사 선형사상이다.
:::

:::english
$\mathbb{K}$ and normed spaces are those of the entry on normed spaces, and $\ell^p(I)$ and its norm, the coordinates $x(s)$, the functions $e_s$ of one point and the inner product of $\ell^2(I)$ are those of the entry on the space $\ell^p$ on a set. Cantor completeness, Banach spaces and the diameter $\operatorname{diam}$ are those of the corresponding entries. Decreasing sequences of sets and their intersections are used in the sense of the Cantor intersection theorem. Below, $I$ is any set, and $1 \le p \le \infty$ unless stated otherwise. Convergence of values $x_n(s)$ is convergence in $\mathbb{K}$.

The following hold.

1. (Banach space) $\ell^p(I)$ is a Banach space.
2. (Coordinates of the point of the intersection) Let $(A_n)$ be a decreasing sequence of nonempty bounded closed subsets of $\ell^p(I)$ such that $(\operatorname{diam} A_n)$ converges to $0$. There is exactly one point $x$ that lies in every $A_n$. For each $s \in I$, $x(s)$ is the only scalar that lies in the closure of $\{g(s) : g \in A_n\}$ for every natural number $n$. If $g \in A_n$, then $\lVert g - x \rVert_{\ell^p} \le \operatorname{diam} A_n$.
3. ($p = 2$) $\ell^2(I)$ is Cantor complete in the metric determined by the inner product $\langle x, y \rangle = \sum_{s \in I} x(s)\,\overline{y(s)}$.
4. (Coordinatewise convergence) Let $(x_n)$ be a sequence in $\ell^p(I)$.
   - (i) If $(x_n)$ converges to $x$ in $\ell^p(I)$, then $(x_n(s))$ converges to $x(s)$ for every $s \in I$.
   - (ii) If $x \in \mathbb{K}^I$, $(x_n(s))$ converges to $x(s)$ for every $s \in I$, and there is a real number $M$ with $\lVert x_n \rVert_{\ell^p} \le M$ for all $n$, then $x \in \ell^p(I)$ and $\lVert x \rVert_{\ell^p} \le M$.
   - (iii) If $x \in \mathbb{K}^I$, $(x_n(s))$ converges to $x(s)$ for every $s \in I$, and $(x_n)$ is a Cauchy sequence in $\ell^p(I)$, then $x \in \ell^p(I)$ and $(x_n)$ converges to $x$ in $\ell^p(I)$.
   - (iv) If $I = \mathbb{N}$, then $(e_n(s))$ converges to $0$ for every $s$. But $\lVert e_m - e_n \rVert_{\ell^p} \ge 1$ if $m \ne n$, and no subsequence of $(e_n)$ converges in $\ell^p(\mathbb{N})$.
5. (Subspaces using only some of the indices) If $J \subseteq I$, then the set $W$ of all $x \in \ell^p(I)$ with $x(s) = 0$ for all $s \in I - J$ is a closed subspace of $\ell^p(I)$ and a Banach space. The map $W \to \ell^p(J)$ sending $x \in W$ to its restriction $x|_J$ to $J$ is a norm-preserving bijective linear map.
:::

## 직관

벡터들의 집합 $A_n$이 점점 작아져 한 점으로 좁혀진다고 합시다. 그 점을 어떻게 찾을까요? 좌표를 하나씩 봅니다. $s$번째 좌표만 모으면 스칼라들의 집합이 되고, 이 집합도 점점 작아집니다. 스칼라에는 빈틈이 없으므로 한 수로 좁혀집니다. 그 수를 $x(s)$라 하면 벡터 $x$의 후보가 생깁니다. 좌표마다 수가 하나로 정해지기 때문에 번호가 아무리 많아도 고르는 일이 없습니다.

어려운 것은 이렇게 좌표마다 만든 $x$가 정말로 $\ell^p(I)$ 안에 있고 $A_n$들에 가까운지입니다. 좌표마다의 오차는 작지만 좌표가 무한히 많으면 작은 오차도 쌓일 수 있습니다. 그래서 유한 개의 좌표 $F$만 먼저 봅니다. 아주 작은 집합 $A_m$에서 벡터 $h$를 **하나만** 꺼내면, $h$는 $F$의 모든 좌표에서 한꺼번에 $x$와 가깝습니다. $F$를 고정했으므로 $A_m$을 더 작게 잡아 그 오차의 합을 얼마든지 줄일 수 있습니다. 남는 것은 $A_n$의 지름뿐이고 이것은 $F$와 상관이 없습니다. $F$가 임의이므로 전체 좌표에서도 같은 어림이 성립합니다.

(4)는 노름으로 가까워지는 것이 좌표마다 가까워지는 것보다 강하다는 말입니다. $e_1, e_2, e_3, \dots$는 높이가 $1$인 봉우리가 옆으로 옮겨 가는 모습입니다. 어느 한 자리에서 보면 봉우리는 곧 지나가 버리고 $0$만 남지만, 벡터의 크기는 줄지 않습니다.

## 증명

:::idea
좌표마다 감소열을 한 점으로 좁혀 $x$를 정한다. 유한 부분집합 $F$ 위에서 $x$와 $A_n$의 원소 $g$의 차를 재되, 훨씬 작은 집합 $A_m$의 원소 $h$ 하나를 사이에 끼운다.
:::

:::hint
$|g(s) - h(s)| \le \lVert g - h \rVert_{\ell^p}$이므로 $\{g(s) : g \in A_n\}$의 지름은 $\operatorname{diam} A_n$ 이하이다.
:::

:::hint
$F$의 원소가 $k$개이고 $F$의 모든 $s$에서 $|x(s) - h(s)| \le \varepsilon$이면, $F$ 위에서 잰 $x - h$의 노름은 $k^{1/p} \varepsilon$ 이하이다. $F$를 고정하고 $\varepsilon$을 줄여 보라.
:::

:::proof
"ℓᵖ (n)"은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 번호이고 "칸토어 완비 (n)"은 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 번호이다. $p < \infty$이고 $F$가 유한집합이면 $u \in \mathbb{K}^F$에 대하여
$$
\lVert u \rVert_F = \Bigl(\sum_{s \in F} |u(s)|^p\Bigr)^{1/p}
$$
로 쓴다. ℓᵖ (9)에 의해 이것은 $\ell^p(F) = \mathbb{K}^F$의 노름이다. $F \subseteq I$이고 $u \in \mathbb{K}^I$이면 $\lVert u \rVert_F$는 $u$의 $F$로의 제한의 노름이고, $u \in \ell^p(I)$이면 ℓᵖ (8)에 의해 $\lVert u \rVert_F \le \lVert u \rVert_{\ell^p}$이다. $F$가 원소를 $k$개 갖고 모든 $s \in F$에서 $|u(s)| \le \varepsilon$이면, 합이 $k \varepsilon^p$ 이하이므로 ℓᵖ (1)에 의해 $\lVert u \rVert_F \le k^{1/p} \varepsilon$이다. 이것을 (가)라 부른다.

**(1).** $p = \infty$이면 ℓᵖ (3)에 의해 $\ell^\infty(I)$는 고른 노름을 준 $\operatorname{Bd}(I, \mathbb{K})$이고, [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (3)에 의해 바나흐 공간이다.

$p < \infty$라 하자. $(A_n)$을 (2)의 가정을 만족하는 수열이라 하고 $\delta_n = \operatorname{diam} A_n$으로 둔다.

*좌표를 정한다.* $s \in I$에 대하여 $B_n^s = \{g(s) : g \in A_n\}$으로 둔다. $(B_n^s)$는 $\mathbb{K}$의 공집합이 아닌 부분집합들의 감소하는 수열이다. $g, h \in A_n$이면 ℓᵖ (4)의 (i)에 의해 $|g(s) - h(s)| \le \lVert g - h \rVert_{\ell^p} \le \delta_n$이므로, 지름의 (1)과 (2)의 (iii)에 의해 $B_n^s$는 유계이고 $\operatorname{diam} B_n^s \le \delta_n$이다. $\mathbb{K}$는 칸토어 완비 (7)에 의해 칸토어 완비이므로, 칸토어 완비 (1)의 (i)에 의해 모든 $n$에서 $B_n^s$의 폐포에 드는 점이 정확히 하나 있다. 그 점을 $x(s)$라 하면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $x \in \mathbb{K}^I$가 정해진다. 칸토어 완비 (1)의 (ii)에 의해, 모든 자연수 $n$, 모든 $g \in A_n$, 모든 $s \in I$에서
$$
|g(s) - x(s)| \le \delta_n
$$
이다.

*유한 부분집합 위의 어림.* 자연수 $n$, $g \in A_n$, $I$의 유한 부분집합 $F$를 잡고 $F$가 원소를 $k$개 갖는다고 하자. 양의 실수 $\varepsilon$에 대하여 $m \ge n$이고 $\delta_m < \varepsilon$인 $m$과 $A_m$의 원소 $h$를 잡는다. $A_m \subseteq A_n$이므로 $\lVert h - g \rVert_{\ell^p} \le \delta_n$이고, 위 부등식에 의해 모든 $s \in F$에서 $|x(s) - h(s)| \le \delta_m < \varepsilon$이다. $\ell^p(F)$의 삼각부등식과 (가)에 의해
$$
\begin{aligned}
\lVert x - g \rVert_F &\le \lVert x - h \rVert_F + \lVert h - g \rVert_F \\
&\le k^{1/p} \varepsilon + \delta_n
\end{aligned}
$$
이다. 왼쪽과 $k$, $\delta_n$은 $\varepsilon$에 따라 달라지지 않으므로 $\lVert x - g \rVert_F \le \delta_n$이고, ℓᵖ (1)에 의해 $\sum_{s \in F} |x(s) - g(s)|^p \le \delta_n^p$이다. $F$는 $I$의 임의의 유한 부분집합이므로 ℓᵖ (4)의 (iii)에 의해 $x - g \in \ell^p(I)$이고 $\lVert x - g \rVert_{\ell^p} \le \delta_n$이다. $\ell^p(I)$는 부분공간이므로 $x = g + (x - g) \in \ell^p(I)$이다.

*$x$는 모든 $A_n$에 든다.* 자연수 $n$과 양의 실수 $\varepsilon$에 대하여 $m \ge n$이고 $\delta_m < \varepsilon$인 $m$과 $g \in A_m$을 잡으면, $g \in A_n$이고 $\lVert x - g \rVert_{\ell^p} \le \delta_m < \varepsilon$이다. [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $x \in \overline{A_n} = A_n$이다. 따라서 모든 $A_n$의 교집합은 공집합이 아니고, $\ell^p(I)$는 칸토어 완비이다.

**(2).** (1)과 칸토어 완비 (1)의 (i)에 의해 모든 $A_n$에 드는 점 $x$가 정확히 하나 있고, (ii)에 의해 $g \in A_n$이면 $\lVert g - x \rVert_{\ell^p} \le \operatorname{diam} A_n$이다. $s \in I$라 하자. $x \in A_n$이므로 $x(s)$는 $\{g(s) : g \in A_n\}$의 원소이고, 따라서 그 폐포의 원소이다. 모든 $n$에서 이 폐포에 드는 스칼라가 하나뿐이라는 것은 (1)의 증명에서 좌표를 정할 때와 같다. 그 부분은 $p = \infty$에서도 그대로 성립한다.

**(3).** ℓᵖ (6)에 의해 이 내적이 정하는 노름은 $\lVert \cdot \rVert_{\ell^2}$이므로 (1)의 $p = 2$인 경우이다.

**(4).** (i) ℓᵖ (4)의 (i)에 의해 $|x_n(s) - x(s)| \le \lVert x_n - x \rVert_{\ell^p}$이다.

(ii) $0 \le \lVert x_1 \rVert_{\ell^p} \le M$이다. $p = \infty$이면 모든 $s$와 $n$에서 $|x(s)| \le |x(s) - x_n(s)| + M$이고, $n$을 크게 하면 첫 항을 얼마든지 작게 할 수 있으므로 $|x(s)| \le M$이다. ℓᵖ (4)의 (iii)을 쓴다.

$p < \infty$라 하자. $F$를 원소가 $k$개인 $I$의 유한 부분집합, $\varepsilon$을 양의 실수라 하자. $s \in F$마다, $n \ge N_s$인 모든 $n$에서 $|x(s) - x_n(s)| \le \varepsilon$인 가장 작은 자연수 $N_s$가 있다. 유한 개의 $N_s$보다 작지 않은 $n$을 하나 잡으면([[maximum-of-finite-set|유한집합의 최댓값]]. $F = \emptyset$이면 $n = 1$을 잡는다) (가)에 의해
$$
\begin{aligned}
\lVert x \rVert_F &\le \lVert x - x_n \rVert_F + \lVert x_n \rVert_F \\
&\le k^{1/p} \varepsilon + M
\end{aligned}
$$
이다. $\varepsilon$이 임의이므로 $\lVert x \rVert_F \le M$, 곧 $\sum_{s \in F} |x(s)|^p \le M^p$이다. ℓᵖ (4)의 (iii)을 쓴다.

(iii) 양의 실수 $\varepsilon$에 대하여, $n, m \ge N$이면 $\lVert x_n - x_m \rVert_{\ell^p} \le \varepsilon$인 자연수 $N$이 있다. $n \ge N$을 고정하고 $j$번째 항이 $x_n - x_{N + j}$인 수열을 보자. 그 항들의 노름은 $\varepsilon$ 이하이고, $s$번째 좌표는 $x_n(s) - x(s)$로 수렴한다. (ii)에 의해 $x_n - x \in \ell^p(I)$이고 $\lVert x_n - x \rVert_{\ell^p} \le \varepsilon$이다. 따라서 $x = x_n - (x_n - x) \in \ell^p(I)$이고, $(x_n)$은 $x$로 수렴한다.

(iv) $n > s$이면 $e_n(s) = 0$이므로 첫 문장이 성립한다. $m \ne n$이면 $e_m - e_n$의 $m$번째 좌표는 $1$이므로 ℓᵖ (4)의 (i)에 의해 $\lVert e_m - e_n \rVert_{\ell^p} \ge 1$이다. 그래서 $(e_n)$의 [[sequence-in-a-space|부분수열]]의 서로 다른 두 항의 거리는 $1$ 이상이고, 어떤 부분수열도 코시 수열이 아니다. [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (3)에 의해 수렴하는 수열은 코시 수열이므로 수렴하는 부분수열이 없다.

**(5).** $W$는 영벡터를 원소로 갖고 합과 스칼라배에 닫혀 있으므로 부분공간이다. $x$가 $W$의 폐포의 원소이고 $s \in I - J$라 하자. 양의 실수 $\varepsilon$마다 $\lVert x - w \rVert_{\ell^p} < \varepsilon$인 $w \in W$가 있고, $|x(s)| = |x(s) - w(s)| < \varepsilon$이다. 따라서 $x(s) = 0$이고 $x \in W$이다. $W$는 닫힌집합이므로 (1)과 바나흐 공간의 (3)의 (i)에 의해 바나흐 공간이다. 제한하는 사상은 선형이고, ℓᵖ (8)을 $J$의 원소를 그대로 $I$의 원소로 보내는 단사 $J \to I$에 쓰면 노름을 보존하는 전사이다. 노름을 보존하는 선형사상의 핵은 $\{0\}$이므로 단사이다.
:::

## 예시와 반례

:::example[좁아지는 닫힌 공과 등비수열]
$\ell^1(\mathbb{N})$에서 $x_n = \sum_{k=1}^{n} 2^{-k} e_k$라 하고 $A_n$을 중심이 $x_n$이고 반지름이 $2^{-n}$인 닫힌 공이라 합시다. $\lVert x_{n+1} - x_n \rVert_{\ell^1} = 2^{-(n+1)}$이므로 $A_{n+1}$의 점과 $x_n$의 거리는 $2^{-(n+1)} + 2^{-(n+1)} = 2^{-n}$ 이하이고, $A_{n+1} \subseteq A_n$입니다. 지름은 $2^{1-n}$ 이하이므로 (2)의 가정이 성립합니다.

교집합의 점을 좌표마다 찾아 봅시다. $n \ge s$이면 $x_n(s) = 2^{-s}$이고 $x_n \in A_n$이므로, 그 $s$번째 좌표는 $2^{-s}$입니다. 실제로 $x(s) = 2^{-s}$로 두면 $\lVert x - x_n \rVert_{\ell^1} = \sum_{k > n} 2^{-k} = 2^{-n}$이어서 $x$는 모든 $A_n$에 듭니다. 어느 $A_n$에서나 공의 가장자리에 있습니다.
:::

:::counterexample[지름이 0 으로 가지 않는 닫힌집합의 감소열]
$1 \le p \le \infty$일 때 $\ell^p(\mathbb{N})$에서 $K_n = \{e_k : k \ge n\}$이라 합시다. 서로 다른 두 원소의 거리가 $1$ 이상이므로 $K_n$은 닫힌집합이고, 모든 원소의 노름이 $1$이므로 유계입니다. $(K_n)$은 감소하지만 $e_k$는 $K_{k+1}$에 들지 않으므로 교집합은 공집합입니다. $\operatorname{diam} K_n \ge 1$이어서 (2)의 가정이 깨집니다. 공간에 빈틈이 있어서 생긴 일이 아닙니다.
:::

:::counterexample[노름이 유계가 아닌 수열의 좌표마다의 극한]
$\ell^1(\mathbb{N})$에서 $x_n = \sum_{k=1}^{n} e_k$라 하면 모든 $s$에서 $x_n(s)$는 $1$로 수렴합니다. 값이 모두 $1$인 함수는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (9)에 의해 $\ell^1(\mathbb{N})$에 들지 않습니다. $\lVert x_n \rVert_{\ell^1} = n$이므로 (4)의 (ii)에서 요구하는 $M$이 없습니다. 같은 수열을 $\ell^\infty(\mathbb{N})$에서 보면 $M = 1$로 충분하고, 극한도 $\ell^\infty(\mathbb{N})$의 원소입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $F$의 좌표마다 $x(s)$에 가까운 $A_m$의 원소를 따로 잡으면 무엇이 문제인가?]
$s$마다 다른 원소 $h_s$를 쓰면 $\lVert x - g \rVert_F \le \lVert x - h \rVert_F + \lVert h - g \rVert_F$의 $h$로 쓸 벡터가 없습니다. $h(s) = h_s(s)$로 이어 붙인 함수는 $A_m$의 원소라는 보장이 없으므로 $\lVert h - g \rVert_F \le \delta_n$을 말할 수 없습니다. 좌표에 관한 부등식 $|x(s) - h(s)| \le \delta_m$이 $A_m$의 모든 원소와 모든 $s$에서 한꺼번에 성립하므로 원소 하나로 충분합니다.
:::

:::check[(4)의 (ii)에서 $\lVert x \rVert_{\ell^p}$가 모든 $\lVert x_n \rVert_{\ell^p}$보다 작을 수 있는가?]
그럴 수 있습니다. $\ell^p(\mathbb{N})$에서 $x_n = e_n$이면 좌표마다의 극한은 $0$이고 노름은 $0$인데, 모든 $n$에서 $\lVert e_n \rVert_{\ell^p} = 1$입니다. (ii)는 $x$의 노름을 위에서만 어림합니다.
:::
