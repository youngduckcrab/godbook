---
title: 가분 거리공간과 가분 노름공간
title_en: Separable Metric Spaces and Separable Normed Spaces
aliases: [가분, 가분 공간, 가분 노름공간, 가분 거리공간, separable, separable space, separable normed space]
kind: definition
field: functional-analysis
msc: ["46B26", "54D65", "03E25"]
level: undergrad
summary: 값 전체가 조밀한 점의 수열이 있는 거리공간을 가분이라 한다. 가분이면 완비와 칸토어 완비가 같은 말이다. 연속 사상의 상, 열린 부분집합, 칸토어 완비인 가분 공간의 닫힌 부분집합, 두 공간의 곱이 가분이고, 벡터의 수열이 생성하는 부분공간이 조밀하면 노름공간이 가분임을 선택 없이 증명한다.
requires: [normed-space, cantor-complete-metric-space, banach-space, space-of-bounded-functions-is-banach, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, open-ball-is-open, topology-examples, closed-set, interior-and-closure, closure-in-a-metric-space, dense-subset, complete-metric-space, diameter, continuous-map, continuity-in-metric-spaces, lipschitz-map, sequence-in-a-space, recursion-theorem, well-ordering-principle, archimedean-property, pairing-of-natural-numbers, rationals-are-countable, rationals-are-dense, countably-infinite-set, reals-are-not-countably-infinite, cartesian-product, image-and-preimage, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, finite-sums-in-a-ring, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, mathematical-induction, order-properties-of-reals]
sources:
  - ref: arcozzi-functional-analysis
    loc: "2.2.3 Orthonormal basis in separable Hilbert spaces, 2.2.3.1 Gram-Schmidt algorithm (p.47); 3.3 The dual of a Banach space, Exercise 3.10 (iii), (v) (p.64)"
    checked: original
    note: "출처는 가분을 'if it has a countable, dense set' 이라는 말로 정한다. 이 항목은 조밀한 수열로 정하고 두 말의 관계를 (1)에 적는다. Exercise 3.10 (iii)은 C[0, 1] 이 고른 노름으로 가분임을 보이라는 문제이고 (8)의 (ii)에 해당한다. Exercise 3.10 (v)는 가분인 공간 Y 에 유계인 포함사상으로 들어가는 가분이 아닌 X 를 찾으라는 문제이다. 둘째 확인 질문의 끝에 적은, 약한 쪽 노름으로 가분이라는 것에서 거꾸로 가는 물음에 답하는 예가 된다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "4절 4.1.1, Theorem 4.1.2 와 증명 (p.9)"
    checked: original
    note: "Theorem 4.1.2 (ii)는 가분 힐베르트 공간의 닫힌 부분공간이 가분이라는 것을 직교사영과, 가분 공간의 연속 상이 가분이라는 것((3)의 (i))으로 증명한다. (5)는 사영이 없는 거리공간에서의 꼴이고 증명이 다르다. 같은 정리의 마지막 부분의 증명은 기저 벡터의 유리수 계수(ℚ + ℚi) 일차결합이 선택 없이 열거된다고 적으며, (7)의 증명과 발상이 같다. 4.1.1 은 유한차원 힐베르트 공간이 가분이라고 적는다((8)의 (i))."
  - ref: lebl-basic-analysis-2
    loc: "11.7.1 Weierstrass approximation, Corollary 11.7.2 (p.182); 11.6 Equicontinuity and the Arzelà–Ascoli theorem, Proposition 11.6.8 (p.174)"
    checked: original
    note: "C([a, b], ℝ)과 C([a, b], ℂ)이 가산 조밀 부분집합을 갖는다는 것((8)의 (ii))을 유리수 계수 다항식으로 증명한다. Proposition 11.6.8 은 콤팩트 거리공간이 가산 조밀 부분집합을 갖는다는 것이고, 증명은 자연수 n 마다 반지름 1/n 인 유한 개의 공을 잡는다. 이 항목은 콤팩트 공간의 경우를 진술하지 않는다."
  - ref: lebl-basic-analysis
    loc: "7.3.4 Exercises, Exercise 7.3.7 (p.277)"
    checked: original
    note: "조밀한 부분집합을 정하고 ℝⁿ 이 가산 조밀 부분집합을 가짐을 보이라는 문제이다. (8)의 (i)의 좌표공간이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]]의 것이고, 거리공간에는 거리위상([[topology-examples|위상의 예]])을 준다. 조밀하다는 것은 [[dense-subset|조밀한 부분집합]], 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 것이고, "완비"는 [[complete-metric-space|완비 거리공간]]의 뜻이다. 부분집합에는 부분공간 거리를 준다.

**조밀한 수열과 가분.** $(X, d)$가 거리공간이라 하자. $X$의 수열 $s : \mathbb{N} \to X$가 $X$에서 **조밀한 수열**(dense sequence)인 것은 정확히 값 전체의 집합 $s(\mathbb{N})$이 $X$에서 조밀할 때, 곧 모든 $x \in X$와 양의 실수 $\varepsilon$에 대하여 $d(x, s(k)) < \varepsilon$인 자연수 $k$가 있을 때이다. $(X, d)$가 **가분**(separable)인 것은 정확히 $X$에서 조밀한 수열이 있을 때이다. 노름공간이 가분이라는 것은 노름이 정하는 거리로 가분이라는 뜻이다. 공집합으로 가는 함수 $\mathbb{N} \to \emptyset$은 없으므로 $\emptyset$은 이 뜻으로 가분이 아니다.

다음이 성립한다. $(X, d)$와 $(Y, d_Y)$는 거리공간이다.

1. (가산 조밀 부분집합) $X \ne \emptyset$이면, $X$가 가분인 것은 정확히 $X$에서 조밀한 [[countably-infinite-set|가산]] 부분집합이 있을 때이다.
2. (완비와 칸토어 완비) $X$가 가분이면, $X$가 칸토어 완비인 것은 정확히 완비일 때이다. 따라서 가분 노름공간이 [[banach-space|바나흐 공간]]인 것은 정확히 완비일 때이다.
3. (조밀한 상)
   - (i) $X$가 가분이고 $f : X \to Y$가 연속이며 상 $f(X)$가 $Y$에서 조밀하면 $Y$는 가분이다. $s$가 $X$에서 조밀한 수열이면 $f \circ s$가 $Y$에서 조밀한 수열이다. 특히 $f$가 연속인 전사이면 $Y$는 가분이다.
   - (ii) $D \subseteq X$가 $X$에서 조밀하고 $D$가 가분이면 $X$는 가분이다. $D$에서 조밀한 수열은 $X$에서도 조밀한 수열이다.
4. (열린 부분집합) $s$가 $X$에서 조밀한 수열이고 $U$가 $X$의 공집합이 아닌 열린집합이라 하자. 모든 $x \in U$와 양의 실수 $\varepsilon$에 대하여 $s(k) \in U$이고 $d(x, s(k)) < \varepsilon$인 자연수 $k$가 있다. 또 $U$는 가분이다. 특히 이것은 열린 공 $U = B(p, r)$에서 성립한다.
5. (닫힌 부분집합) $X$가 가분이고 칸토어 완비이며 $F$가 $X$의 공집합이 아닌 닫힌집합이면 $F$는 가분이다. 따라서 가분 바나흐 공간의 닫힌 부분공간은 가분 바나흐 공간이다.
6. (곱) $X$와 $Y$가 가분이면 최대 거리를 준 $X \times Y$는 가분이다. 따라서 두 가분 노름공간의 곱은 가분이다.
7. (생성하는 수열) $V$가 $\mathbb{K}$ 위의 노름공간이고 $(v_n)$이 $V$의 수열이라 하자. 모든 $x \in V$와 양의 실수 $\varepsilon$에 대하여
   $$
   \Bigl\lVert x - \sum_{k=1}^{n} \alpha_k v_k \Bigr\rVert_V < \varepsilon
   $$
   인 자연수 $n$과 $\alpha_1, \dots, \alpha_n \in \mathbb{K}$가 있으면 $V$는 가분이다.
8. (예)
   - (i) $\mathbb{K}$ 위에서 유한차원인 모든 노름공간은 가분이다. 특히 $\mathbb{K}$, $\mathbb{K}^n$($n$은 자연수), $\{0_V\}$는 가분이다.
   - (ii) $a < b$이면 고른 노름을 준 $C([a, b], \mathbb{K})$([[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (5))는 가분이다.
:::

:::english
$\mathbb{K}$ and normed spaces are as in the entry on normed spaces, and a metric space carries its metric topology (see the entry on examples of topologies). Density is as in the entry on dense subsets, Cantor completeness as in the entry on Cantor complete metric spaces, and "complete" is meant in the sense of the entry on complete metric spaces. Subsets carry the subspace metric.

**Dense sequences and separability.** Let $(X, d)$ be a metric space. A sequence $s : \mathbb{N} \to X$ in $X$ is a **dense sequence** in $X$ exactly when its set of values $s(\mathbb{N})$ is dense in $X$, that is, when for every $x \in X$ and every positive real number $\varepsilon$ there is a natural number $k$ with $d(x, s(k)) < \varepsilon$. $(X, d)$ is **separable** exactly when there is a dense sequence in $X$. A normed space is called separable if it is separable with the metric given by the norm. Since there is no function $\mathbb{N} \to \emptyset$, $\emptyset$ is not separable in this sense.

The following hold. $(X, d)$ and $(Y, d_Y)$ are metric spaces.

1. (Countable dense subsets) If $X \ne \emptyset$, then $X$ is separable exactly when $X$ has a countable dense subset.
2. (Completeness and Cantor completeness) If $X$ is separable, then $X$ is Cantor complete exactly when it is complete. Hence a separable normed space is a Banach space exactly when it is complete.
3. (Dense images)
   - (i) If $X$ is separable, $f : X \to Y$ is continuous and the image $f(X)$ is dense in $Y$, then $Y$ is separable. If $s$ is a dense sequence in $X$, then $f \circ s$ is a dense sequence in $Y$. In particular, if $f$ is a continuous surjection, then $Y$ is separable.
   - (ii) If $D \subseteq X$ is dense in $X$ and $D$ is separable, then $X$ is separable. A dense sequence in $D$ is also a dense sequence in $X$.
4. (Open subsets) Let $s$ be a dense sequence in $X$ and let $U$ be a nonempty open set of $X$. For every $x \in U$ and every positive real number $\varepsilon$ there is a natural number $k$ with $s(k) \in U$ and $d(x, s(k)) < \varepsilon$. Moreover, $U$ is separable. In particular, this holds for open balls $U = B(p, r)$.
5. (Closed subsets) If $X$ is separable and Cantor complete and $F$ is a nonempty closed set of $X$, then $F$ is separable. Hence a closed subspace of a separable Banach space is a separable Banach space.
6. (Products) If $X$ and $Y$ are separable, then $X \times Y$ with the max metric is separable. Hence the product of two separable normed spaces is separable.
7. (Generating sequences) Let $V$ be a normed space over $\mathbb{K}$ and let $(v_n)$ be a sequence in $V$. If for every $x \in V$ and every positive real number $\varepsilon$ there are a natural number $n$ and $\alpha_1, \dots, \alpha_n \in \mathbb{K}$ with
   $$
   \Bigl\lVert x - \sum_{k=1}^{n} \alpha_k v_k \Bigr\rVert_V < \varepsilon,
   $$
   then $V$ is separable.
8. (Examples)
   - (i) Every normed space that is finite-dimensional over $\mathbb{K}$ is separable. In particular, $\mathbb{K}$, $\mathbb{K}^n$ ($n$ a natural number) and $\{0_V\}$ are separable.
   - (ii) If $a < b$, then $C([a, b], \mathbb{K})$ with the uniform norm (see (5) of the entry on the space of bounded functions) is separable.
:::

## 직관

가분이라는 것은 번호가 붙은 점들만으로 공간 전체를 얼마든지 촘촘히 덮을 수 있다는 뜻입니다. 실수에서는 유리수가 그런 점들입니다. 어떤 실수든 그 옆에 유리수가 있고, 유리수에는 번호를 붙일 수 있습니다.

번호가 있으면 무엇이 좋을까요. "이 조건을 만족하는 점이 있다"에서 "번호가 가장 작은 그런 점"으로 넘어갈 수 있습니다. 점을 하나 고르는 일이 계산으로 바뀌는 것입니다. 이 강의는 선택 공리를 쓰지 않으므로, 점을 한없이 여러 번 정해야 하는 자리에서 이 방법을 씁니다. 가분이라는 가정이 붙은 정리가 있는 것은 그 때문입니다.

(5)에서 조심할 점이 있습니다. $X$에 촘촘한 점들이 있어도 그 점들이 $F$ 안에 하나도 없을 수 있습니다. $F$ 가까이에 있는 점은 얻지만 $F$에 드는 점을 하나 정하는 일이 남습니다. 증명에서는 $F$의 작은 조각에서 출발해, 번호가 가장 작은 점의 둘레로 조각을 거듭 줄여 갑니다. 칸토어 완비이므로 조각들은 $F$의 점 하나로 좁혀지고, 그 점이 정해집니다.

(7)은 벡터공간에서 가분을 확인하는 보통의 방법입니다. 일차결합의 계수를 유리수(복소수이면 실수부와 허수부가 유리수인 수)로 조금 바꾸어도 벡터는 조금만 바뀝니다. 유리수 계수의 일차결합에는 번호를 붙일 수 있습니다.

## 증명

:::proof
$\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)의 것이다. $m$이 모든 자연수일 때 $(\kappa_1(m), \kappa_2(m))$은 자연수의 순서쌍을 모두 한 번씩 갖는다. 따라서 자연수 $k$, $l$마다 점 $t(k, l)$이 정해져 있으면 $m$번째 항이 $t(\kappa_1(m), \kappa_2(m))$인 수열의 값은 정확히 모든 $t(k, l)$이다. 이것을 "두 번호를 한 번호로 늘어놓는다"고 하자.

정의의 "곧"은 [[closure-in-a-metric-space|거리공간의 폐포에 관한 정리]]의 (1)이다.

**(1).** $s$가 조밀한 수열이면 $s(\mathbb{N})$은 자연수에서 오는 전사 $\mathbb{N} \to s(\mathbb{N})$이 있으므로 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (1)의 (iv)에 의해 가산이다. 거꾸로 $D$가 조밀한 가산 부분집합이면 $X \ne \emptyset$이므로 조밀한 부분집합의 (1)에 의해 $D \ne \emptyset$이고, 같은 항목의 (2)에 의해 전사 $\mathbb{N} \to D$가 있다. 이것이 조밀한 수열이다.

**(2).** 칸토어 완비인 거리공간의 (2)와 (3)이다.

**(3).** (i) $y \in Y$이고 $\varepsilon$이 양의 실수라 하자. $d_Y(y, f(x)) < \varepsilon / 2$인 $x \in X$가 있고, $f$의 연속에 의해 $d(x, x') < \delta$이면 $d_Y(f(x), f(x')) < \varepsilon / 2$인 실수 $\delta > 0$이 있다([[continuity-in-metric-spaces|거리공간에서의 연속]]). $d(x, s(k)) < \delta$인 $k$를 잡으면 $d_Y(y, f(s(k))) < \varepsilon$이다.

(ii) $x$를 $x$로 보내는 사상 $D \to X$는 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (6)의 (ii), (3)에 의해 연속이고 상이 $D$이므로 (i)이다.

**(4).** $x \in U$이면 $B(x, r) \subseteq U$인 실수 $r > 0$이 있다. $\rho = \min\{r, \varepsilon\}$에 대하여 $d(x, s(k)) < \rho$인 $k$를 잡으면 $s(k) \in U$이다. 이것이 첫 문장이다. $U \ne \emptyset$이므로 $s(k) \in U$인 $k$가 있고, 그 가운데 가장 작은 것을 $k_0$이라 하자. $s(k) \in U$이면 $u(k) = s(k)$, 그렇지 않으면 $u(k) = s(k_0)$으로 정한 수열 $u : \mathbb{N} \to U$는 첫 문장에 의해 $U$에서 조밀한 수열이다. 열린 공은 [[open-ball-is-open|열린집합]]이고 중심을 원소로 갖는다.

**(5).** $s$를 $X$에서 조밀한 수열이라 하고, $F$의 원소 $b$를 하나 잡아 둔다. 자연수 $k$, $l$에 대하여 $E_{k,l} = F \cap C(s(k), 1/l)$로 두고 점 $t(k, l) \in F$를 다음과 같이 정한다.

$E_{k,l} = \emptyset$이면 $t(k, l) = b$이다. $E_{k,l} \ne \emptyset$이면 $X$의 부분집합의 열 $(K_i)$를
$$
\begin{aligned}
K_1 &= E_{k,l}, \\
K_{i+1} &= K_i \cap C\bigl(s(j_i),\ 1/(i+1)\bigr)
\end{aligned}
$$
로 정한다. 여기서 $j_i$는 오른쪽이 공집합이 아니게 하는 가장 작은 자연수이다. $K_i \ne \emptyset$이면 $K_i$의 원소 $a$에 대하여 $d(a, s(j)) < 1/(i+1)$인 $j$가 있으므로 그런 자연수가 있고, [[well-ordering-principle|정렬 원리]]에 의해 $j_i$가 정해진다. 따라서 $X$의 공집합이 아닌 부분집합 전체의 집합에서 [[recursion-theorem|재귀 정리]]를 쓰면 $(K_i)$가 정해진다. 모든 $K_i$는 공집합이 아닌 닫힌집합이고, $(K_i)$는 감소하며, $i \ge 2$이면 $K_i$가 반지름 $1/i$인 닫힌 공에 포함되므로 [[diameter|지름]]의 (4), (5)에 의해 $\operatorname{diam} K_i \le 2/i$이다. $K_1$도 닫힌 공에 포함되므로 유계이다. $X$가 칸토어 완비이므로 칸토어 완비인 거리공간의 (1)에 의해 모든 $K_i$에 드는 점이 하나 있고 하나뿐이다. 그 점을 $t(k, l)$로 정한다. $t(k, l) \in K_1 = E_{k,l}$이다.

$a \in F$이고 $\varepsilon$이 양의 실수라 하자. $2/l < \varepsilon$인 자연수 $l$과 $d(a, s(k)) < 1/l$인 $k$를 잡으면 $a \in E_{k,l}$이므로 $t(k, l) \in C(s(k), 1/l)$이고
$$
\begin{aligned}
&d(a, t(k, l)) \\
&\quad \le d(a, s(k)) + d(s(k), t(k, l)) \\
&\quad < \frac{2}{l} < \varepsilon
\end{aligned}
$$
이다. 두 번호를 한 번호로 늘어놓으면 $F$에서 조밀한 수열을 얻는다. 뒤 문장은 이것과 바나흐 공간의 (3)의 (i)이다.

**(6).** $s$, $u$가 각각 $X$, $Y$에서 조밀한 수열이라 하자. $(x, y) \in X \times Y$와 양의 실수 $\varepsilon$에 대하여 $d(x, s(k)) < \varepsilon$이고 $d_Y(y, u(l)) < \varepsilon$인 $k$, $l$이 있고, 최대 거리로 $(x, y)$와 $(s(k), u(l))$ 사이는 $\varepsilon$보다 작다. $t(k, l) = (s(k), u(l))$을 한 번호로 늘어놓는다. 뒤 문장은 노름공간의 (7)에 의한 것이다.

**(7).** *스칼라의 조밀한 수열.* $q : \mathbb{N} \to \mathbb{Q}$를 유리수 전체는 가산 무한 집합이다의 (4)의 전사라 하자. $\mathbb{K} = \mathbb{R}$이면 $r(m) = q(m)$, $\mathbb{K} = \mathbb{C}$이면 $r(m) = q(\kappa_1(m)) + q(\kappa_2(m))\, i$로 둔다. $r$는 $\mathbb{K}$에서 조밀한 수열이다. $\mathbb{K} = \mathbb{R}$이면 [[rationals-are-dense|유리수의 조밀성]]이고, $\mathbb{K} = \mathbb{C}$이면 $\alpha = x + yi$에 대하여 $|x - q(k)| < \varepsilon / 2$, $|y - q(l)| < \varepsilon / 2$인 $k$, $l$을 잡고 $m$을 $\kappa_1(m) = k$, $\kappa_2(m) = l$인 수로 하면 $|\alpha - r(m)| \le |x - q(k)| + |y - q(l)| < \varepsilon$이다.

*일차결합의 열거.* 수열 $e_n : \mathbb{N} \to V$를 $n$에 대한 재귀로
$$
\begin{aligned}
e_1(k) &= r(k)\, v_1, \\
e_{n+1}(k) &= e_n(\kappa_1(k)) + r(\kappa_2(k))\, v_{n+1}
\end{aligned}
$$
로 정한다($V$의 수열 전체의 집합에서 재귀 정리를 쓴다). 다음을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. 모든 $\alpha_1, \dots, \alpha_n \in \mathbb{K}$와 양의 실수 $\varepsilon$에 대하여 $\lVert \sum_{j=1}^{n} \alpha_j v_j - e_n(k) \rVert_V < \varepsilon$인 자연수 $k$가 있다.

$n = 1$이면 $|\alpha_1 - r(k)| < \varepsilon (\lVert v_1 \rVert_V + 1)^{-1}$인 $k$를 잡는다. $n$에서 성립한다고 하고 $\alpha_1, \dots, \alpha_{n+1}$과 $\varepsilon$을 잡자. 가정에 의해 $\lVert \sum_{j=1}^{n} \alpha_j v_j - e_n(k') \rVert_V < \varepsilon / 2$인 $k'$이 있고, $|\alpha_{n+1} - r(l)| < 2^{-1} \varepsilon (\lVert v_{n+1} \rVert_V + 1)^{-1}$인 $l$이 있다. $\kappa_1(k) = k'$, $\kappa_2(k) = l$인 $k$에 대하여 삼각부등식에 의해 $\lVert \sum_{j=1}^{n+1} \alpha_j v_j - e_{n+1}(k) \rVert_V < \varepsilon$이다.

*마무리.* $x \in V$와 양의 실수 $\varepsilon$에 대하여, 가정에 의해 $\lVert x - \sum_{j=1}^{n} \alpha_j v_j \rVert_V < \varepsilon / 2$인 $n$과 $\alpha_j$가 있고 방금 보인 것에 의해 $\lVert \sum_{j=1}^{n} \alpha_j v_j - e_n(k) \rVert_V < \varepsilon / 2$인 $k$가 있다. 따라서 $\lVert x - e_n(k) \rVert_V < \varepsilon$이다. $t(n, k) = e_n(k)$를 한 번호로 늘어놓으면 $V$에서 조밀한 수열을 얻는다.

**(8).** (i) $V$가 유한차원이면 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 기저 $b_1, \dots, b_N$($N \ge 0$)이 있다. $k \le N$이면 $v_k = b_k$, $k > N$이면 $v_k = 0_V$로 두자. $n = N + 1$이면 모든 $x \in V$가 $\sum_{k=1}^{n} \alpha_k v_k$ 꼴이므로 (7)을 쓴다.

(ii) $v_k = p_{k-1}$로 두면 유계 함수의 공간의 (5)의 (ii)에 의해 (7)의 가정이 성립한다.
:::

## 예시와 반례

:::example[평면의 유리수 점]
$\mathbb{R}^2$에 유클리드 거리를 주면 두 좌표가 모두 유리수인 점들이 조밀합니다. 원 $F = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 = 3\}$에는 두 좌표가 모두 유리수인 점이 하나도 없습니다. 있다면 분모를 없애 $a^2 + b^2 = 3c^2$이고 $a$, $b$, $c$가 모두 $0$은 아니며 공약수가 $1$뿐인 정수를 얻는데, 제곱수를 $3$으로 나눈 나머지는 $0$이나 $1$이므로 $a$, $b$가 모두 $3$의 배수이고, 그러면 $c$도 $3$의 배수여서 어긋납니다. 그래도 $F$는 닫힌집합이므로 (5)에 의해 가분입니다. 조밀한 수열을 $F$와의 교집합으로 얻을 수는 없습니다.
:::

:::counterexample[이산 거리를 준 실수]
$\mathbb{R}$에 이산 거리를 주면 $s : \mathbb{N} \to \mathbb{R}$가 조밀한 수열일 때 모든 $x$에 대하여 $d(x, s(k)) < 1$, 곧 $s(k) = x$인 $k$가 있어야 합니다. 그러면 $s$는 $\mathbb{N}$에서 $\mathbb{R}$로의 전사이고, $\mathbb{R}$은 무한집합이므로 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (1)의 (iv)에 의해 가산 무한이 됩니다. 이것은 [[reals-are-not-countably-infinite|실수 집합은 가산 무한이 아니다]]와 어긋납니다. 따라서 이 공간은 가분이 아닙니다. 이 공간은 칸토어 완비인 거리공간의 (10)에 의해 칸토어 완비이므로, 칸토어 완비라는 것만으로 가분이 되지는 않습니다.
:::

## 확인 질문

:::check[가분 노름공간 $X$ 위에 동치인 다른 노름을 주면 그 노름으로도 가분인가?]
그렇습니다. 동치인 두 노름은 같은 위상을 정하므로([[normed-space|노름공간]]의 (9)의 (i)) 항등사상이 연속인 전사이고, (3)의 (i)을 쓰면 됩니다. 같은 수열이 두 노름 모두에서 조밀합니다.
:::

:::check[한쪽 방향의 부등식만 있어도 되는가? 한 벡터공간 위의 두 노름이 모든 $x$에서 $\lVert x \rVert_b \le c\, \lVert x \rVert_a$($c$는 양의 실수)를 만족하고 첫째 노름 $\lVert \cdot \rVert_a$로 가분이면 둘째 노름으로도 가분인가?]
그렇습니다. 첫째 노름을 준 공간에서 둘째 노름을 준 공간으로의 항등사상은 $c$-립시츠이므로 연속이고 전사입니다. (3)의 (i)에 의해 둘째 노름으로도 가분입니다. 거꾸로 둘째 노름으로 가분이라는 것에서 첫째 노름으로 가분이라는 것은 이 논법으로 나오지 않습니다.
:::
