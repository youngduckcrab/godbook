---
title: 콤팩트 작용소의 유한 계수 어림
title_en: Finite-Rank Approximation of Compact Operators
aliases: [유한 계수 작용소로 어림하기, 수반작용소의 콤팩트성, 샤우데르 정리의 힐베르트 공간판, finite-rank approximation, adjoint of a compact operator]
kind: theorem
field: functional-analysis
msc: ["47B07", "47A58", "46C05", "03E25"]
level: undergrad
summary: 내적공간으로 가는 유계 작용소가 콤팩트인 것은 상이 유한차원인 작용소로 얼마든지 가까이 어림될 때임을, 유한 개의 점이 생성하는 부분공간으로의 직교사영으로 증명한다. 이것으로 작용소와 그 수반작용소가 함께 콤팩트임을 보이고, 유계이고 약하게 수렴하는 수열이 콤팩트 작용소로 노름 수렴하는 수열이 된다는 것을 얻는다.
requires: [compact-operator, normed-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, orthogonal-decomposition-of-a-hilbert-space, distance-to-a-set, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, hilbert-space-adjoint, self-adjoint-operator, orthonormal-basis-exists, complex-gram-schmidt-process, operators-on-sequence-spaces, weak-convergence-in-a-hilbert-space, weakly-convergent-subsequence, bounded-sequence-in-metric-space, interior-and-closure]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7.1 Compact Operators, 7.1.4 Proposition 과 증명 (p.32), 7.1.5 Corollary (p.33)"
    checked: original
    note: "7.1.4 의 증명의 마지막 부분이 (1)에서 콤팩트인 작용소를 어림하는 방향이다. 출처는 닫힌 단위 공의 상을 공으로 덮고 그 중심이 생성하는 부분공간으로의 직교사영 P 로 ‖PT − T‖ < ε 을 얻는다. (1)의 증명이 같은 길이고, 이 항목은 정의역을 노름공간, 공역을 내적공간으로 둔다. (2)는 콤팩트 작용소 전체가 유한 계수 작용소 전체의 노름 폐포라는 7.1.4 의 문장이다. 7.1.5 는 T 가 콤팩트이면 T* 도 콤팩트라는 따름정리이고 증명을 적지 않는다. (4)의 앞부분이다."
  - ref: arcozzi-functional-analysis
    loc: "4.1.2 Compact operators: generalities, Theorem 4.1 과 증명 (pp.94–95); 4.2.1 Compactness vs. finite rank, Theorem 4.3 과 증명 (pp.95–96); 7.9.2 Compact self-adjoint operators and their inverses, (ii) (p.231)"
    checked: original
    note: "Theorem 4.3 은 가분 힐베르트 공간 위의 콤팩트 작용소에 대하여 유한 계수 작용소의 수열이 작용소 노름으로 수렴한다고 진술하고, 정규직교 기저의 처음 n 개가 생성하는 부분공간으로의 사영을 T 보다 먼저 적용한다. 이 항목은 가분을 가정하지 않고 사영을 T 다음에 적용하며, 양의 실수마다 어림이 하나 있다는 꼴로 진술한다. Theorem 4.1 은 콤팩트 작용소가 약하게 수렴하는 수열을 노름으로 수렴하는 수열로 보낸다는 정리이다. 출처는 고른 유계 원리로 수열이 유계임을 얻고 부분수열의 부분수열로 귀류한다. (5)의 (i)은 유계를 가정하고 (1)의 사영으로 어림한다. 7.9.2 의 (ii)는 자기수반작용소가 콤팩트인 것과 자기수반인 유한 계수 작용소의 수열로 노름으로 어림되는 것이 같다는 진술이고, 출처는 스펙트럼 측도에서 이것을 얻는다. (2)와 가까우며, 어림하는 작용소도 자기수반이라는 점이 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$, 노름공간과 $\mathbb{K}$ 위의 내적공간은 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 콤팩트 작용소와 유한 계수 작용소는 [[compact-operator|콤팩트 작용소]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $\mathscr{L}(X, Y)$와 합성 $ST$는 [[space-of-bounded-operators|유계 작용소의 공간]], 직교사영 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]], 수반작용소 $T^*$는 [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 것이다. $X$는 $\mathbb{K}$ 위의 노름공간, $V$는 $\mathbb{K}$ 위의 내적공간, $H_1$, $H_2$는 $\mathbb{K}$ 위의 힐베르트 공간이다.

1. (유한차원 부분공간으로의 사영) $T \in \mathscr{L}(X, V)$에 대하여, $T$가 콤팩트 작용소인 것은 정확히 양의 실수 $\varepsilon$마다
   $$
   \lVert T - \operatorname{proj}_M T \rVert_{\mathrm{op}} < \varepsilon
   $$
   인 $V$의 유한차원 부분공간 $M$이 있을 때이다.
2. (유한 계수 작용소로 어림하기) $T \in \mathscr{L}(X, V)$에 대하여, $T$가 콤팩트 작용소인 것은 정확히 양의 실수 $\varepsilon$마다 $\lVert T - S \rVert_{\mathrm{op}} < \varepsilon$인 유한 계수 작용소 $S \in \mathscr{L}(X, V)$가 있을 때이다. 곧 콤팩트 작용소 전체의 집합은 $\mathscr{L}(X, V)$에서 유한 계수 작용소 전체의 집합의 [[interior-and-closure|폐포]]이다.
3. (유한 계수 작용소의 꼴) $S \in \mathscr{L}(H_1, H_2)$가 유한 계수 작용소인 것은 정확히, 정수 $n \ge 0$과 $H_1$의 벡터의 열 $u_1, \dots, u_n$, $H_2$의 벡터의 열 $v_1, \dots, v_n$이 있어 모든 $x \in H_1$에서
   $$
   Sx = \sum_{k=1}^{n} \langle x, u_k \rangle v_k
   $$
   일 때이다. 이때 모든 $y \in H_2$에서 $S^*y = \sum_{k=1}^{n} \langle y, v_k \rangle u_k$이다. 따라서 $S$가 유한 계수 작용소인 것은 정확히 $S^*$가 유한 계수 작용소일 때이다. $v_1, \dots, v_n$은 정규직교 열로 잡을 수 있다.
4. (수반작용소) $T \in \mathscr{L}(H_1, H_2)$에 대하여 $T$, $T^*$, $T^*T$ 가운데 하나가 콤팩트 작용소이면 나머지 둘도 콤팩트 작용소이다.
5. (약하게 수렴하는 수열) $T \in \mathscr{L}(H_1, H_2)$가 콤팩트 작용소이고 $(x_n)$이 $H_1$의 [[bounded-sequence-in-metric-space|유계]]인 수열이라 하자.
   - (i) $(x_n)$이 $x \in H_1$로 [[weak-convergence-in-a-hilbert-space|약하게 수렴]]하면 $(Tx_n)$은 $Tx$로 노름으로 수렴한다.
   - (ii) $(Tx_n)$은 노름으로 수렴하는 부분수열을 갖는다.
:::

:::english
The convention on scalars $\mathbb{K}$, normed spaces and inner product spaces over $\mathbb{K}$ are as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. Compact operators and finite-rank operators are as in the entry on compact operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, $\mathscr{L}(X, Y)$ and the composition $ST$ are as in the entry on the space of bounded operators, the orthogonal projection $\operatorname{proj}_M$ is as in the entry on orthogonal decomposition of a Hilbert space, and the adjoint operator $T^*$ is as in the entry on the Hilbert space adjoint. $X$ is a normed space over $\mathbb{K}$, $V$ is an inner product space over $\mathbb{K}$, and $H_1$, $H_2$ are Hilbert spaces over $\mathbb{K}$.

1. (Projection to a finite-dimensional subspace) For $T \in \mathscr{L}(X, V)$, $T$ is a compact operator exactly when for every positive real number $\varepsilon$ there is a finite-dimensional subspace $M$ of $V$ with
   $$
   \lVert T - \operatorname{proj}_M T \rVert_{\mathrm{op}} < \varepsilon.
   $$
2. (Approximation by finite-rank operators) For $T \in \mathscr{L}(X, V)$, $T$ is a compact operator exactly when for every positive real number $\varepsilon$ there is a finite-rank operator $S \in \mathscr{L}(X, V)$ with $\lVert T - S \rVert_{\mathrm{op}} < \varepsilon$. That is, the set of all compact operators is the closure in $\mathscr{L}(X, V)$ of the set of all finite-rank operators.
3. (The form of finite-rank operators) $S \in \mathscr{L}(H_1, H_2)$ is a finite-rank operator exactly when there are an integer $n \ge 0$, a list $u_1, \dots, u_n$ of vectors of $H_1$ and a list $v_1, \dots, v_n$ of vectors of $H_2$ such that for every $x \in H_1$
   $$
   Sx = \sum_{k=1}^{n} \langle x, u_k \rangle v_k.
   $$
   In that case $S^*y = \sum_{k=1}^{n} \langle y, v_k \rangle u_k$ for every $y \in H_2$. Hence $S$ is a finite-rank operator exactly when $S^*$ is a finite-rank operator. The list $v_1, \dots, v_n$ can be taken to be orthonormal.
4. (Adjoints) For $T \in \mathscr{L}(H_1, H_2)$, if one of $T$, $T^*$, $T^*T$ is a compact operator, then so are the other two.
5. (Weakly convergent sequences) Let $T \in \mathscr{L}(H_1, H_2)$ be a compact operator and $(x_n)$ a bounded sequence in $H_1$.
   - (i) If $(x_n)$ converges weakly to $x \in H_1$, then $(Tx_n)$ converges in norm to $Tx$.
   - (ii) $(Tx_n)$ has a subsequence that converges in norm.
:::

## 직관

콤팩트 작용소가 단위 공에서 내는 값은 오차 $\varepsilon$ 안에서 유한 개의 점으로 대신할 수 있습니다. 그 유한 개의 점은 유한차원 부분공간 하나 안에 있습니다. 공역이 내적공간이면 값마다 그 부분공간에서 가장 가까운 점이 하나 있고, 그 점으로 보내는 직교사영은 선형입니다. 그래서 작용소 전체가 유한차원 부분공간으로 가는 작용소로 한꺼번에 어림됩니다. 공역의 내적은 이 사영을 얻는 데 쓰입니다.

이 어림은 콤팩트 작용소에 관한 물음을 유한 합 $\sum_{k=1}^{n} \langle x, u_k \rangle v_k$에 관한 물음으로 바꿉니다. (4)에서 $T$의 콤팩트성이 $T^*$로 넘어가는 것이 그렇습니다. 유한 합에서 수반작용소를 구하는 것은 두 열의 자리를 바꾸는 것입니다. (5)도 같습니다. 약하게 수렴하는 수열은 내적의 값마다 수렴하므로, 내적의 값 유한 개로 정해지는 작용소를 거치면 노름으로 수렴합니다.

## 증명

:::idea
단위 공의 상을 덮는 공들의 중심이 생성하는 부분공간을 $M$으로 잡는다. $\operatorname{proj}_M$은 가장 가까운 점을 주므로 중심까지의 거리보다 멀지 않다. (4)는 $T^*$를 $T^*\operatorname{proj}_M$으로, (5)는 $T$를 $\operatorname{proj}_M T$로 어림한다.
:::

:::hint
(1)에서 $\lVert Tx - \operatorname{proj}_M Tx \rVert$는 $Tx$와 $M$ 사이의 거리이다.
:::

:::hint
(4)에서 $T^*T$가 콤팩트일 때는 $\lVert Tz \rVert^2 = \langle T^*Tz, z \rangle$를 두 벡터의 차 $z$에 쓰라.
:::

:::hint
(5)의 (i)에서 $\operatorname{proj}_M T$는 (3)의 꼴이다. $\langle x_n - x, u_k \rangle$는 $k$마다 $0$으로 간다.
:::

:::proof
$M$이 $V$의 유한차원 부분공간이면 힐베르트 공간의 직교분해의 (2), (3)에 의해 $P = \operatorname{proj}_M \in \mathscr{L}(V)$가 정해지고, 모든 $y \in V$와 $m \in M$에서 $\lVert y - Py \rVert = \operatorname{dist}(y, M) \le \lVert y - m \rVert$이다. $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]이다. $P$는 유한 계수 작용소이므로 콤팩트 작용소의 (6)에 의해 $PT$도 유한 계수 작용소이다.

**(1), (2).** $T$가 콤팩트라 하고 $\varepsilon > 0$이라 하자. $C$를 $X$의 닫힌 단위 공이라 하면, $V$의 유한 부분집합 $F$가 있어 모든 $x \in C$에 대하여 $\lVert Tx - m \rVert < \frac{\varepsilon}{2}$인 $m \in F$가 있다. $M = \operatorname{span}_{\mathbb{K}} F$로 두면 $M$은 유한차원이고 $F \subseteq M$이다. $P = \operatorname{proj}_M$이라 하면 모든 $x \in C$에서
$$
\begin{aligned}
\lVert Tx - PTx \rVert &\le \lVert Tx - m \rVert \\
&< \tfrac{\varepsilon}{2}
\end{aligned}
$$
이므로 $\lVert T - PT \rVert_{\mathrm{op}} \le \frac{\varepsilon}{2} < \varepsilon$이다. 이것이 (1)의 한 방향이고, $S = PT$로 두면 (2)의 한 방향이다.

거꾸로 (2)의 조건이 성립하면, 콤팩트 작용소의 (6)에 의해 유한 계수 작용소는 콤팩트이므로 그 (5)에 의해 $T$는 콤팩트이다. (1)의 조건이 성립하면 $S = \operatorname{proj}_M T$로 (2)의 조건이 성립한다. (2)의 마지막 문장은 이것을 폐포로 쓴 것이다.

**(3).** 그런 꼴이면 상은 $v_1, \dots, v_n$의 생성에 포함되므로 유한차원이다. 거꾸로 $S$가 유한 계수 작용소이고 $M = \operatorname{Ran} S$라 하자. $\mathbb{K} = \mathbb{R}$이면 [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (3), (4), $\mathbb{K} = \mathbb{C}$이면 [[complex-gram-schmidt-process|복소 그람–슈미트 과정과 정규직교 기저의 존재]]의 (8)에 의해, $M$의 정규직교 기저 $v_1, \dots, v_n$이 있고 모든 $y \in H_2$에서 $\operatorname{proj}_M y = \sum_{k=1}^{n} \langle y, v_k \rangle v_k$이다. $Sx \in M$이므로
$$
\begin{aligned}
Sx &= \sum_{k=1}^{n} \langle Sx, v_k \rangle v_k \\
&= \sum_{k=1}^{n} \langle x, S^*v_k \rangle v_k
\end{aligned}
$$
이다. $u_k = S^*v_k$로 둔다.

$S$가 이 꼴이면 모든 $x \in H_1$, $y \in H_2$에서
$$
\begin{aligned}
\langle Sx, y \rangle &= \sum_{k=1}^{n} \langle x, u_k \rangle \langle v_k, y \rangle \\
&= \Bigl\langle x, \sum_{k=1}^{n} \langle y, v_k \rangle u_k \Bigr\rangle
\end{aligned}
$$
이다. 둘째 자리의 스칼라 $\langle y, v_k \rangle$가 켤레 $\langle v_k, y \rangle$로 나오기 때문이다. 수반작용소의 (1)의 유일성에 의해 $S^*$의 식을 얻는다. $S^*$도 같은 꼴이므로 유한 계수 작용소이고, $(S^*)^* = S$이므로 거꾸로도 성립한다.

**(4).** $T$가 콤팩트라 하고 $\varepsilon > 0$이라 하자. (1)의 $M$을 잡고 $P = \operatorname{proj}_M$이라 하자. [[self-adjoint-operator|자기수반작용소]]의 (8)에 의해 $P^* = P$이므로 수반작용소의 (2), (3)에 의해
$$
\begin{aligned}
\lVert T^* - T^*P \rVert_{\mathrm{op}} &= \lVert (T - PT)^* \rVert_{\mathrm{op}} \\
&= \lVert T - PT \rVert_{\mathrm{op}} \\
&< \varepsilon
\end{aligned}
$$
이다. $T^*P$는 유한 계수 작용소 $P$와 $T^*$의 합성이므로 유한 계수 작용소이다. (2)에 의해 $T^*$는 콤팩트이다. $(T^*)^* = T$이므로 $T^*$가 콤팩트이면 $T$도 콤팩트이다. $T$가 콤팩트이면 콤팩트 작용소의 (3)에 의해 $T^*T$도 콤팩트이다.

$T^*T$가 콤팩트라 하고 $\varepsilon > 0$이라 하자. $C$를 $H_1$의 닫힌 단위 공이라 하면, 콤팩트 작용소의 (1)의 (c)에 의해 $C$의 유한 부분집합 $G$가 있어 모든 $x \in C$에 대하여 $\lVert T^*Tx - T^*Tg \rVert < \frac{\varepsilon^2}{2}$인 $g \in G$가 있다. $\lVert x - g \rVert \le 2$이므로
$$
\begin{aligned}
&\lVert Tx - Tg \rVert^2 \\
&\quad = \langle T^*T(x - g), x - g \rangle \\
&\quad \le 2\, \lVert T^*T(x - g) \rVert \\
&\quad < \varepsilon^2
\end{aligned}
$$
이다. 같은 (1)에 의해 $T$는 콤팩트이고, 따라서 $T^*$도 콤팩트이다.

**(5).** (i) 모든 $n$에서 $\lVert x_n - x \rVert \le c$인 실수 $c > 0$이 있다. $\varepsilon > 0$에 대하여 $\lVert T - PT \rVert_{\mathrm{op}} < \frac{\varepsilon}{2c}$인 $P = \operatorname{proj}_M$을 (1)로 잡고, $PT$를 (3)의 꼴로 써서 $u_1, \dots, u_m$, $v_1, \dots, v_m$을 얻는다. 그러면
$$
\begin{aligned}
&\lVert Tx_n - Tx \rVert \\
&\quad \le \lVert (T - PT)(x_n - x) \rVert \\
&\qquad + \lVert PT(x_n - x) \rVert \\
&\quad \le \frac{\varepsilon}{2} \\
&\qquad + \sum_{k=1}^{m} |\langle x_n - x, u_k \rangle|\, \lVert v_k \rVert
\end{aligned}
$$
이다. 약한 수렴의 정의에 의해 마지막 유한 합은 $n$이 커질 때 $0$으로 가므로, 어떤 번호부터 $\frac{\varepsilon}{2}$보다 작다. 그 번호부터 $\lVert Tx_n - Tx \rVert < \varepsilon$이다.

(ii) [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (3)에 의해 $(x_n)$에는 약하게 수렴하는 부분수열이 있다. 그 부분수열도 유계이므로 (i)에 의해 $T$로 옮긴 수열은 노름으로 수렴하고, 그것은 $(Tx_n)$의 부분수열이다.
:::

## 예시와 반례

:::example[곱셈 작용소의 어림]
$a(n) = \frac{1}{n}$이고 $T = \mathsf{M}_a$가 $\ell^2(\mathbb{N})$ 위의 [[operators-on-sequence-spaces|곱셈 작용소]]라 합시다. $M$을 $e_1, \dots, e_N$의 생성으로 잡으면 $\operatorname{proj}_M T$는 처음 $N$개의 자리만 남긴 곱셈 작용소이고 $\lVert T - \operatorname{proj}_M T \rVert_{\mathrm{op}} = \frac{1}{N+1}$입니다. (3)의 꼴로는 $\operatorname{proj}_M Tx = \sum_{n=1}^{N} \frac{1}{n} \langle x, e_n \rangle e_n$입니다.
:::

:::example[유한 계수 작용소의 수반]
$\mathbb{C}^2$에서 $u = (1, i)$, $v = (2, 0)$이고 $Sx = \langle x, u \rangle v$라 합시다. $\langle x, u \rangle = x_1 - i x_2$이므로 $Sx = (2x_1 - 2i x_2,\ 0)$입니다. (3)에 의해 $S^*y = \langle y, v \rangle u = 2y_1 (1, i) = (2y_1,\ 2i y_1)$입니다. 행렬로 보면 $S$의 행렬 $\begin{pmatrix} 2 & -2i \\ 0 & 0 \end{pmatrix}$의 켤레전치가 $S^*$의 행렬 $\begin{pmatrix} 2 & 0 \\ 2i & 0 \end{pmatrix}$입니다.
:::

:::counterexample[항등함수로 옮긴 정규직교 수열]
$\ell^2(\mathbb{N})$의 항등함수를 $T$라 합시다. 수열 $(e_n)$은 유계이고 $0$으로 약하게 수렴합니다. 그러나 $\lVert Te_n \rVert = 1$이므로 $(Te_n)$은 $0$으로 노름으로 수렴하지 않습니다. $T$는 콤팩트 작용소가 아닙니다.
:::

:::counterexample[점마다만 가까워지는 유한 계수 작용소]
$\ell^2(\mathbb{N})$에서 $P_N$을 $e_1, \dots, e_N$의 생성으로의 직교사영이라 합시다. 모든 $x$에서 $P_N x$는 $x$로 수렴합니다. 그러나 $\lVert (i - P_N) e_{N+1} \rVert = 1$이므로 $\lVert i - P_N \rVert_{\mathrm{op}} = 1$입니다. 여기서 $i$는 $\ell^2(\mathbb{N})$의 항등함수이고 콤팩트 작용소가 아닙니다. (2)의 어림은 점마다의 어림이 아니라 작용소 노름으로 하는 어림입니다.
:::

## 확인 질문

:::check[$T = o$일 때 (1)의 $M$과 (3)의 $n$은 무엇으로 잡을 수 있는가?]
$M = \{0_V\}$, $n = 0$이면 됩니다. $\operatorname{proj}_M$은 영사상이고 빈 합은 영벡터입니다. $n$을 더 크게 잡고 모든 $u_k$를 영벡터로 두어도 되므로 (3)의 꼴은 하나로 정해지지 않습니다.
:::

:::check[$T \in \mathscr{L}(H_1, H_2)$이고 $TT^*$가 콤팩트이면 $T$는 콤팩트인가?]
그렇습니다. $R = T^*$라 하면 $R^*R = TT^*$입니다. (4)를 $R$에 쓰면 $R = T^*$와 $R^* = T$가 모두 콤팩트입니다.
:::

:::check[(5)의 (i)에서 콤팩트를 유계로 바꾸면 무엇이 남는가?]
$(Tx_n)$이 $Tx$로 약하게 수렴한다는 것이 남습니다. $\langle Tx_n, y \rangle = \langle x_n, T^*y \rangle$이기 때문입니다. 노름으로 수렴한다는 것은 앞의 반례에서처럼 나오지 않을 수 있습니다.
:::
