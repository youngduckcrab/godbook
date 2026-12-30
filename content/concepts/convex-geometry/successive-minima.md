---
title: 연속 최소
title_en: Successive Minima
aliases: [축차 최소, 격자의 연속 최소, 볼록체의 연속 최소, 대칭 볼록체, 대칭 볼록체의 노름, 격자의 가장 짧은 벡터, successive minima, symmetric convex body, gauge of a symmetric convex body, shortest vector of a lattice]
kind: definition
field: convex-geometry
msc: ["11H06", "52C07", "52A21"]
level: undergrad
summary: "내부가 공집합이 아니고 원점에 대해 대칭인 콤팩트 볼록집합 K 를 키울 때, 일차독립인 격자의 점 i 개가 처음으로 모두 드는 배율이 i 번째 연속 최소이다. 이 값이 있다는 것, 그 배율에서 차례로 얻는 일차독립인 격자의 점이 있다는 것, 격자와 K 를 함께 옮기면 값이 변하지 않는다는 것을 증명한다."
proof: full
requires: [set, subset, function, finite-set, subset-of-finite-set, maximum-of-finite-set, well-ordering-principle, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, upper-bound-and-supremum, real-function-space, norm-in-inner-product-space, subspace, linear-combination-and-span, linear-independence, basis, dimension, dimension-of-subspace, independent-and-spanning-bounds, independent-list-extension, linear-map, invertible-linear-maps, orthogonal-map, orthogonal-matrix, matrix-vector-product, matrix-of-a-linear-map, determinant, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, interior-and-closure, compact-space, heine-borel-in-rn, convex-set, jordan-measurable-set, volume-under-linear-map, bounded-convex-set-is-jordan-measurable, minkowski-convex-body-theorem, lattice-in-rn, short-independent-lattice-vectors, square-and-hexagonal-lattices, lattice-in-a-subspace]
sources:
  - ref: henk-successive-minima-and-lattice-points
    loc: "1절, Definition 1.1 과 그 뒤의 문단 (pp.1–2), 2절, ℤ^d 로 옮기는 식 (p.3)과 식 (2.2) (pp.3–4)"
    checked: original
    note: "원점에 대해 대칭이고 내부가 공집합이 아닌 볼록체 K 와 격자 Λ 에 대하여 λ_i(K, Λ) 를 λK 가 일차독립인 격자의 점 i 개를 품는 가장 작은 λ ≥ 0 으로 정한다. 최솟값이 있다는 것은 증명하지 않고, λ₁ ≤ … ≤ λ_d 와 λ₁ 의 뜻을 바로 뒤에 적는다. 2절에서 선형사상으로 K 와 Λ 를 함께 옮겨도 연속 최소가 같다는 것과, λ_iK 의 내부에 드는 격자의 점이 앞의 i − 1 개의 벡터가 생성하는 부분공간에 든다는 것을 쓴다. 차례로 (5)의 (i)과 (3)의 (ii)이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 Successive minima and covering radius 절, 정의와 예와 그 뒤의 문단, chapter04-dual-fourier.tex:144–193, 연습문제 3, chapter04-dual-fourier.tex:926–928"
    checked: original
    note: "이 절은 공의 경우를 정의한다. λ_j 는 반지름이 r 인 공 안의 격자의 점이 생성하는 부분공간의 차원이 j 이상인 가장 작은 r 이고, 노름이 λ_j 인 일차독립인 벡터 v_1, …, v_d 를 잡을 수 있다고 적는다. 최솟값이 있다는 것은 연습문제로 낸다. 이 항목은 K 의 노름으로 두 가지를 함께 증명한다. 절의 첫 Example 은 대각선 성분이 1 과 3 인 격자에서 λ₁ = 1, λ₂ = 3 을 적고, 뒤의 문단은 λ₂ 가 둘째로 짧은 벡터의 길이일 필요가 없다고 적는다. 예시 '가로 $1$, 세로 $3$인 직사각 격자'와 같은 격자이고 같은 말이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "1장, 가장 짧은 벡터의 Corollary 와 Notation, chapter01-basics.tex:151–162"
    checked: original
    note: "{0} 이 아닌 격자에는 0 이 아닌 가장 짧은 벡터가 있고 그 길이를 λ₁ 로 적는다. (6)에 해당한다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "6장 The polar of a convex body 절, chapter06-lattice-enumeration.tex:241–247"
    checked: original
    note: "연속 최소를 대칭 볼록체 K 의 노름으로 넓혀 정한다. 이 항목의 λ_i(K, 𝔏) 와 같다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Definition 3.7 과 Remark 3.8, pp.35–36"
    checked: original
    note: "길이의 제곱의 절반으로 연속 최소를 정한다. 유계인 부분에 드는 격자의 점이 유한 개이므로 최솟값이 있다는 것과, 앞의 벡터들을 고정하고 차례로 다음 것을 정해도 같은 값이라는 것을 적는다. K 가 공일 때의 (2)와 (4)에 해당한다."
  - ref: peikert-lattices-in-cryptography
    loc: "10강 Smoothing Parameter 절, i 번째 연속 최소의 정의, src/lec10 - Smoothing Parameter.tex:179–189"
    checked: original
    note: "공의 경우를 두 가지로 적는다. 하나는 일차독립인 벡터의 개수, 하나는 생성하는 부분공간의 차원으로 센다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 노름 $\lVert \cdot \rVert$를 준다. $\mathfrak{L}$은 [[lattice-in-rn|ℝⁿ 의 격자]]이다. 콤팩트는 [[compact-space|콤팩트 공간]], 볼록집합은 [[convex-set|볼록집합]], 내부 $\operatorname{Int}$는 [[interior-and-closure|내부와 폐포]], 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], $\operatorname{span}$은 [[linear-combination-and-span|생성]], [[linear-independence|일차독립]]은 같은 이름의 항목의 것이다. 원점에 대해 대칭이라는 말은 [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 것이다. $0$ 이상인 실수 $t$에 대하여 $tK = \{tx : x \in K\}$이다.

**대칭 볼록체.** $K \subseteq \mathbb{R}^n$이 **대칭 볼록체**(symmetric convex body)인 것은 정확히 $K$가 콤팩트이고 볼록이며 원점에 대해 대칭이고 $\operatorname{Int} K \ne \emptyset$일 때이다.

**노름.** $K$가 대칭 볼록체이고 $x \in \mathbb{R}^n$일 때
$$
\begin{aligned}
&\lVert x \rVert_K \\
&\quad = \min\{t \in \mathbb{R} : t \ge 0,\ x \in tK\}
\end{aligned}
$$
로 둔다. 아래 (1)에 의해 이 최솟값은 있다.

**연속 최소.** $K$가 대칭 볼록체이고 $i \in \{1, \dots, n\}$일 때, $tK$가 일차독립인 $\mathfrak{L}$의 점 $i$개를 품는 실수 $t > 0$ 가운데 가장 작은 것을 $\lambda_i(K, \mathfrak{L})$로 쓰고 $K$에 관한 $\mathfrak{L}$의 $i$번째 **연속 최소**(successive minimum)라 한다. 아래 (2)에 의해 이 최솟값은 있다. $K = C(0, 1)$이면 $\lambda_i(\mathfrak{L})$로 쓴다.

**가장 짧은 벡터.** $W$가 $\mathbb{R}^n$의 $\{0\}$이 아닌 부분공간이고 $M$이 $W$의 [[lattice-in-a-subspace|격자]]라 하자. $v \in M$이 $M$의 **가장 짧은 벡터**(shortest vector)인 것은 정확히 $v \ne 0$이고 $0$이 아닌 모든 $x \in M$에서 $\lVert v \rVert \le \lVert x \rVert$일 때이다. $W = \mathbb{R}^2$이면 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]에서 쓴 말과 같다.

다음이 성립한다. $K$는 대칭 볼록체이고, $i$는 $1$ 이상 $n$ 이하인 정수이다.

1. (대칭 볼록체의 노름)
   - (i) $C(0, r) \subseteq K \subseteq C(0, R)$인 양수 $r$, $R$이 있다. 그런 $r$, $R$과 모든 $x \in \mathbb{R}^n$에서 $\lVert x \rVert_K$가 정해지고 $R^{-1}\lVert x \rVert \le \lVert x \rVert_K \le r^{-1}\lVert x \rVert$이다.
   - (ii) $x, y \in \mathbb{R}^n$이고 $c$가 실수이면, $\lVert x \rVert_K = 0$인 것은 정확히 $x = 0$일 때이고 $\lVert cx \rVert_K = |c|\lVert x \rVert_K$이며 $\lVert x + y \rVert_K \le \lVert x \rVert_K + \lVert y \rVert_K$이다.
   - (iii) $t \ge 0$이면 $tK = \{x : \lVert x \rVert_K \le t\}$이고, $t > 0$이면 $\operatorname{Int}(tK) = \{x : \lVert x \rVert_K < t\}$이다.
   - (iv) $K$는 조르당 가측이고 $\operatorname{vol}(K) > 0$이다. $t > 0$이면 $tK$도 대칭 볼록체이고 $\operatorname{vol}(tK) = t^n \operatorname{vol}(K)$이다.
   - (v) $R > 0$이면 $C(0, R)$는 대칭 볼록체이고 $\lVert x \rVert_{C(0, R)} = R^{-1}\lVert x \rVert$이다.
2. (있다는 것과 순서)
   - (i) $\lambda_i(K, \mathfrak{L})$은 있고 $0 < \lambda_1(K, \mathfrak{L}) \le \lambda_2(K, \mathfrak{L}) \le \cdots \le \lambda_n(K, \mathfrak{L})$이다.
   - (ii) $\lambda_1(K, \mathfrak{L})$은 $0$이 아닌 $x \in \mathfrak{L}$에 대한 $\lVert x \rVert_K$의 최솟값이다.
3. (차례로 얻는 벡터)
   - (i) 모든 $i \in \{1, \dots, n\}$에서 $\lVert v_i \rVert_K = \lambda_i(K, \mathfrak{L})$인 일차독립인 $\mathfrak{L}$의 원소의 열 $v_1, \dots, v_n$이 있다.
   - (ii) $v_1, \dots, v_n$이 (i)과 같은 열이고 $x \in \mathfrak{L}$이며 $\lVert x \rVert_K < \lambda_i(K, \mathfrak{L})$이면 $x \in \operatorname{span}(v_1, \dots, v_{i-1})$이다. $i = 1$이면 오른쪽은 $\{0\}$이다.
4. (공일 때) $\mathfrak{L}$의 원소의 열 $v_1, \dots, v_n$이 일차독립이고 모든 $i$에서 $\lVert v_i \rVert = \lambda_i(\mathfrak{L})$인 것은 정확히 [[short-independent-lattice-vectors|짧은 일차독립 격자 벡터]]의 (1)과 (2)를 만족할 때이다.
5. (옮기기) $c$가 양수이고 $T : \mathbb{R}^n \to \mathbb{R}^n$이 가역인 선형사상이라 하자.
   - (i) $T(K)$는 대칭 볼록체이고, 모든 $x$에서 $\lVert Tx \rVert_{T(K)} = \lVert x \rVert_K$이며, $\lambda_i(T(K), T(\mathfrak{L})) = \lambda_i(K, \mathfrak{L})$이다.
   - (ii) $\lambda_i(cK, \mathfrak{L}) = c^{-1}\lambda_i(K, \mathfrak{L})$이고 $\lambda_i(K, c\mathfrak{L}) = c\,\lambda_i(K, \mathfrak{L})$이다.
   - (iii) $U$가 [[orthogonal-matrix|직교행렬]]이면 $\lambda_i(T_U(\mathfrak{L})) = \lambda_i(\mathfrak{L})$이다. $T_U$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 것이다.
6. (가장 짧은 벡터) $W$와 $M$이 위의 정의와 같다고 하자.
   - (i) $M$에는 가장 짧은 벡터가 있고 그 개수는 유한하다. $M = \mathfrak{L}$이면 그 노름은 $\lambda_1(\mathfrak{L})$이다.
   - (ii) $W'$이 어떤 자연수 $n'$에 대한 $\mathbb{R}^{n'}$의 부분공간이고 $T : W \to W'$이 [[orthogonal-map|직교사상]]이며 동형사상이면, $v \in M$이 $M$의 가장 짧은 벡터인 것은 정확히 $Tv$가 $T(M)$의 가장 짧은 벡터일 때이다.
:::

:::english
$n$ is a natural number, $\mathbb{R}^n$ carries the Euclidean metric and its norm $\lVert \cdot \rVert$, and $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$. Compactness, convexity, the interior, closed balls $C(p, r)$, $\operatorname{vol}$, spans, linear independence and symmetry about the origin are as in the corresponding entries. For a real number $t \ge 0$, $tK = \{tx : x \in K\}$.

**Symmetric convex bodies.** $K \subseteq \mathbb{R}^n$ is a **symmetric convex body** if and only if $K$ is compact, convex, symmetric about the origin and $\operatorname{Int} K \ne \emptyset$.

**The norm.** For a symmetric convex body $K$ and $x \in \mathbb{R}^n$ put
$$
\begin{aligned}
&\lVert x \rVert_K \\
&\quad = \min\{t \in \mathbb{R} : t \ge 0,\ x \in tK\}.
\end{aligned}
$$
The minimum exists by (1).

**Successive minima.** For a symmetric convex body $K$ and $i \in \{1, \dots, n\}$, the smallest real number $t > 0$ such that $tK$ contains $i$ linearly independent points of $\mathfrak{L}$ is written $\lambda_i(K, \mathfrak{L})$ and called the $i$th **successive minimum** of $\mathfrak{L}$ with respect to $K$. The minimum exists by (2). For $K = C(0, 1)$ we write $\lambda_i(\mathfrak{L})$.

**Shortest vectors.** Let $W \ne \{0\}$ be a subspace of $\mathbb{R}^n$ and $M$ a lattice in $W$. $v \in M$ is a **shortest vector** of $M$ if and only if $v \ne 0$ and $\lVert v \rVert \le \lVert x \rVert$ for every nonzero $x \in M$. For $W = \mathbb{R}^2$ this agrees with the earlier use of the term.

The following hold, where $K$ is a symmetric convex body and $i$ is an integer with $1 \le i \le n$.

1. (The norm of a symmetric convex body)
   - (i) There are positive numbers $r$, $R$ with $C(0, r) \subseteq K \subseteq C(0, R)$. For such $r$, $R$ and every $x \in \mathbb{R}^n$, $\lVert x \rVert_K$ is defined and $R^{-1}\lVert x \rVert \le \lVert x \rVert_K \le r^{-1}\lVert x \rVert$.
   - (ii) For $x, y \in \mathbb{R}^n$ and a real number $c$: $\lVert x \rVert_K = 0$ if and only if $x = 0$; $\lVert cx \rVert_K = |c|\lVert x \rVert_K$; and $\lVert x + y \rVert_K \le \lVert x \rVert_K + \lVert y \rVert_K$.
   - (iii) $tK = \{x : \lVert x \rVert_K \le t\}$ for $t \ge 0$, and $\operatorname{Int}(tK) = \{x : \lVert x \rVert_K < t\}$ for $t > 0$.
   - (iv) $K$ is Jordan measurable and $\operatorname{vol}(K) > 0$. For $t > 0$, $tK$ is also a symmetric convex body and $\operatorname{vol}(tK) = t^n \operatorname{vol}(K)$.
   - (v) For $R > 0$, $C(0, R)$ is a symmetric convex body and $\lVert x \rVert_{C(0, R)} = R^{-1}\lVert x \rVert$.
2. (Existence and order)
   - (i) $\lambda_i(K, \mathfrak{L})$ exists, and $0 < \lambda_1(K, \mathfrak{L}) \le \lambda_2(K, \mathfrak{L}) \le \cdots \le \lambda_n(K, \mathfrak{L})$.
   - (ii) $\lambda_1(K, \mathfrak{L})$ is the minimum of $\lVert x \rVert_K$ over the nonzero $x \in \mathfrak{L}$.
3. (Vectors attaining the minima)
   - (i) There is a linearly independent sequence $v_1, \dots, v_n$ of elements of $\mathfrak{L}$ with $\lVert v_i \rVert_K = \lambda_i(K, \mathfrak{L})$ for every $i \in \{1, \dots, n\}$.
   - (ii) If $v_1, \dots, v_n$ is as in (i), $x \in \mathfrak{L}$ and $\lVert x \rVert_K < \lambda_i(K, \mathfrak{L})$, then $x \in \operatorname{span}(v_1, \dots, v_{i-1})$. For $i = 1$ the right-hand side is $\{0\}$.
4. (Balls) A sequence $v_1, \dots, v_n$ of elements of $\mathfrak{L}$ is linearly independent with $\lVert v_i \rVert = \lambda_i(\mathfrak{L})$ for every $i$ if and only if it satisfies (1) and (2) of the entry on short independent lattice vectors.
5. (Transport) Let $c$ be a positive number and $T : \mathbb{R}^n \to \mathbb{R}^n$ an invertible linear map.
   - (i) $T(K)$ is a symmetric convex body, $\lVert Tx \rVert_{T(K)} = \lVert x \rVert_K$ for every $x$, and $\lambda_i(T(K), T(\mathfrak{L})) = \lambda_i(K, \mathfrak{L})$.
   - (ii) $\lambda_i(cK, \mathfrak{L}) = c^{-1}\lambda_i(K, \mathfrak{L})$ and $\lambda_i(K, c\mathfrak{L}) = c\,\lambda_i(K, \mathfrak{L})$.
   - (iii) If $U$ is an orthogonal matrix, then $\lambda_i(T_U(\mathfrak{L})) = \lambda_i(\mathfrak{L})$.
6. (Shortest vectors) Let $W$ and $M$ be as in the definition.
   - (i) $M$ has a shortest vector, and the number of shortest vectors is finite. If $M = \mathfrak{L}$, their norm is $\lambda_1(\mathfrak{L})$.
   - (ii) If $W'$ is a subspace of $\mathbb{R}^{n'}$ for some natural number $n'$ and $T : W \to W'$ is an orthogonal map and an isomorphism, then $v \in M$ is a shortest vector of $M$ if and only if $Tv$ is a shortest vector of $T(M)$.
:::

## 직관

원점을 가운데 둔 풍선을 천천히 키워 봅시다. 처음에는 풍선 안의 격자점이 원점뿐입니다. 어느 순간 $0$이 아닌 점이 처음 닿습니다. 그때의 배율이 $\lambda_1$입니다. 계속 키우면 점이 더 들어오지만, 이미 닿은 점과 한 직선 위에 있는 점은 새로운 방향을 주지 않습니다. 새 방향이 처음 생기는 순간의 배율이 $\lambda_2$이고, 방향이 셋이 되는 순간이 $\lambda_3$입니다. $\lambda_i$는 $i$번째로 들어온 점의 크기가 아니라 $i$번째로 생긴 방향의 크기입니다.

풍선의 모양이 달라지면 무엇을 짧다고 하는지도 달라집니다. $\lVert x \rVert_K$는 $x$에 닿으려면 풍선을 몇 배로 키워야 하는지를 나타내는 수입니다. 풍선이 단위공이면 보통의 길이이고, 정육면체이면 성분의 절댓값 가운데 가장 큰 것입니다. 풍선이 볼록이라는 것이 삼각부등식으로, 대칭이라는 것이 $\lVert -x \rVert_K = \lVert x \rVert_K$로 나타납니다.

(3)의 (ii)는 연속 최소를 쓸 때 가장 자주 꺼내는 성질입니다. $\lambda_i$에 못 미치는 격자점은 모두 앞에서 얻은 $i - 1$개의 방향 안에 갇혀 있습니다.

## 증명

:::idea
연속 최소가 있다는 것과 (3)의 (i)을 한꺼번에 증명합니다. 앞에서 고른 벡터들의 생성 밖에 있는 격자점 가운데 $\lVert \cdot \rVert_K$가 가장 작은 것을 차례로 고르면, 그 크기가 바로 $\lambda_i$입니다.
:::

:::hint
(3)의 (ii)에서 $\lambda_{i-1} = \lambda_i$이면 $v_{i-1}$의 크기는 $\lambda_i$보다 작지 않습니다. $\lambda_j = \lambda_i$인 가장 작은 $j$에서 시작해 보십시오.
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]]의 번호이다.

**1의 증명.** (i) $\operatorname{Int} K \ne \emptyset$이므로 $B(p, s) \subseteq K$인 $p \in \mathbb{R}^n$과 $s > 0$이 있다. $\lVert u \rVert < s$이면 $p + u \in K$이고, $p - u \in K$와 대칭에서 $-p + u \in K$이므로 $u = \frac{1}{2}(p + u) + \frac{1}{2}(-p + u) \in K$이다. 따라서 $r = \frac{s}{2}$로 두면 $C(0, r) \subseteq K$이다. $K$는 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 닫혀 있고 유계이므로 $K \subseteq C(0, R)$인 $R > 0$이 있다.

$r$, $R$이 그런 수라 하자. $0 = 0 \cdot 0 \in 0K$이므로 $\lVert 0 \rVert_K = 0$이다. $x \ne 0$이라 하고 $N = \{t \ge 0 : x \in tK\}$라 하자. $0K = \{0\}$이므로 $0 \notin N$이고, $t > 0$일 때 $t \in N$인 것은 정확히 $t^{-1}x \in K$일 때이다. $t \ge r^{-1}\lVert x \rVert$이면 $\lVert t^{-1}x \rVert \le r$이므로 $t \in N$이다. $t \in N$이면 $\lVert t^{-1}x \rVert \le R$이므로 $t \ge R^{-1}\lVert x \rVert > 0$이다. $t \in N$이고 $t' \ge t$이면
$$
\begin{aligned}
t'^{-1}x = {}&\frac{t}{t'}(t^{-1}x) \\
&+ \Bigl(1 - \frac{t}{t'}\Bigr)0 \in K
\end{aligned}
$$
이므로 $t' \in N$이다. $\tau = \inf N$으로 두면 $\tau \ge R^{-1}\lVert x \rVert > 0$이고, $t > \tau$인 모든 $t$는 $N$의 원소이다. $\tau^{-1}x \notin K$라면 $K$가 닫혀 있으므로 $B(\tau^{-1}x, \varepsilon) \cap K = \emptyset$인 $\varepsilon > 0$이 있다. 그런데 $t > \tau$를 $\tau$에 가깝게 잡으면 $\lVert t^{-1}x - \tau^{-1}x \rVert = (\tau^{-1} - t^{-1})\lVert x \rVert < \varepsilon$이고 $t^{-1}x \in K$이므로 모순이다. 따라서 $\tau \in N$이고 $\lVert x \rVert_K = \tau$이다. 부등식도 위에서 보였다.

(iii) $t \ge 0$이라 하자. $x \in tK$이면 정의에 의해 $\lVert x \rVert_K \le t$이다. 거꾸로 $\lVert x \rVert_K \le t$이면, $x = 0$일 때는 분명하고 $x \ne 0$일 때는 위에서 본 것에 의해 $t \in N$이다. 내부에 대한 주장은 (ii) 뒤에 보인다.

(ii) 첫째 주장은 (i)의 부등식이다. $c = 0$이면 둘째 등식은 분명하다. $c \ne 0$이면 $K$가 원점에 대해 대칭이므로 $x \in tK$인 것은 정확히 $cx \in |c|tK$일 때이고, 둘째 등식을 얻는다. $x$나 $y$가 $0$이면 셋째 부등식은 분명하다. 아니면 $s = \lVert x \rVert_K > 0$, $t = \lVert y \rVert_K > 0$으로 둘 때 $x = sa$, $y = tb$인 $a, b \in K$가 있고
$$
\begin{aligned}
x + y = (s + t)\Bigl(&\frac{s}{s + t}a \\
&+ \frac{t}{s + t}b\Bigr)
\end{aligned}
$$
에서 괄호 안은 $K$의 원소이므로 $\lVert x + y \rVert_K \le s + t$이다.

(iii)의 나머지. $t > 0$이라 하자. $\lVert x \rVert_K < t$이고 $\lVert y - x \rVert < r(t - \lVert x \rVert_K)$이면 (i)과 (ii)에 의해 $\lVert y \rVert_K \le \lVert x \rVert_K + r^{-1}\lVert y - x \rVert < t$이므로 $y \in tK$이다. 곧 $x \in \operatorname{Int}(tK)$이다. 거꾸로 $x \in \operatorname{Int}(tK)$라 하자. $x = 0$이면 $\lVert x \rVert_K = 0 < t$이다. $x \ne 0$이면 $(1 + \delta)x \in tK$인 $\delta > 0$이 있으므로 $\lVert x \rVert_K \le \frac{t}{1 + \delta} < t$이다.

(iv) [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]]의 (1)과 (2)에 의해 $K$는 조르당 가측이고 $\operatorname{vol}(K) > 0$이다. 행렬이 $tI_n$인 가역인 선형사상으로 옮긴 것이 $tK$이므로, $tK$가 대칭 볼록체라는 것은 (5)의 (i)의 첫 주장이고 부피의 등식은 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)이다.

(v) $C(0, R)$는 하이네–보렐 정리의 (3)에 의해 콤팩트이고 [[convex-set|볼록집합]]의 (3)에 의해 볼록이며, 원점에 대해 대칭이고 $B(0, R)$를 포함한다. (i)에서 $r$과 $R$을 모두 이 $R$로 잡으면 $\lVert x \rVert_{C(0, R)} = R^{-1}\lVert x \rVert$이다.

**2와 3의 (i)의 증명.** 먼저 $U$가 $\mathbb{R}^n$과 다른 부분공간이면 $\mathfrak{L}$의 점 가운데 $U$에 들지 않으면서 $\lVert \cdot \rVert_K$가 가장 작은 것이 있음을 보이자. $\mathfrak{L}$은 $\mathbb{R}^n$의 기저를 품으므로 $U$에 들지 않는 $w \in \mathfrak{L}$이 있다. (1)의 (i)과 격자 (3)에 의해 $\lVert x \rVert_K \le \lVert w \rVert_K$이고 $x \notin U$인 $x \in \mathfrak{L}$은 유한 개이고, $w$가 그 하나이다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 그 가운데 $\lVert x \rVert_K$가 가장 작은 것이 있고, 그것이 찾는 점이다.

$i = 1, \dots, n$의 차례로, 앞에서 고른 $v_1, \dots, v_{i-1}$에 대하여 $\operatorname{span}(v_1, \dots, v_{i-1})$에 들지 않는 $\mathfrak{L}$의 점 가운데 $\lVert \cdot \rVert_K$가 가장 작은 것을 하나 골라 $v_i$라 하자. $i - 1 < n$이므로 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 2에 의해 이 생성은 $\mathbb{R}^n$과 다르고 $v_i$가 있다. [[independent-list-extension|일차독립인 열의 확장]]의 1에 의해 $v_1, \dots, v_n$은 일차독립이다. $i < n$이면 $v_{i+1}$은 $\operatorname{span}(v_1, \dots, v_{i-1})$에도 들지 않으므로 $\lVert v_i \rVert_K \le \lVert v_{i+1} \rVert_K$이다.

$t_i = \lVert v_i \rVert_K$로 두면 $t_i > 0$이고, (1)의 (iii)에 의해 $t_i K$는 일차독립인 점 $v_1, \dots, v_i$를 품는다. $0 < t < t_i$이고 $x \in \mathfrak{L} \cap tK$이면 $\lVert x \rVert_K < \lVert v_i \rVert_K$이므로 $x \in \operatorname{span}(v_1, \dots, v_{i-1})$이다. 이 부분공간의 차원은 $i - 1$이므로 $tK$는 일차독립인 $\mathfrak{L}$의 점 $i$개를 품지 않는다. 따라서 $\lambda_i(K, \mathfrak{L})$은 있고 $t_i$와 같다. 이것으로 (2)의 (i)과 (3)의 (i)을 얻는다. $v_1$은 $\{0\}$에 들지 않는 $\mathfrak{L}$의 점 가운데 $\lVert \cdot \rVert_K$가 가장 작은 것이므로 (2)의 (ii)도 얻는다.

**3의 (ii)의 증명.** $\lambda_i = \lambda_i(K, \mathfrak{L})$로 줄여 쓴다. $\lambda_j = \lambda_i$인 가장 작은 $j \in \{1, \dots, i\}$를 잡으면 $j' < j$인 모든 $j' \ge 1$에서 $\lambda_{j'} < \lambda_j$이다. $x \notin \operatorname{span}(v_1, \dots, v_{j-1})$이라면 $v_1, \dots, v_{j-1}, x$는 일차독립인 $\mathfrak{L}$의 점 $j$개이고, $0$이 아닌 이 점들의 $\lVert \cdot \rVert_K$의 최댓값 $t$는 $0 < t < \lambda_j$를 만족한다. $tK$가 이들을 품으므로 $\lambda_j$의 정의와 어긋난다. 따라서 $x \in \operatorname{span}(v_1, \dots, v_{j-1}) \subseteq \operatorname{span}(v_1, \dots, v_{i-1})$이다.

**4의 증명.** (1)의 (v)에 의해 $K = C(0, 1)$이면 $\lVert \cdot \rVert_K = \lVert \cdot \rVert$이다. $v_1, \dots, v_n$이 일차독립이고 $\lVert v_i \rVert = \lambda_i(\mathfrak{L})$이라 하자. $x \in \mathfrak{L}$이고 $x \notin \operatorname{span}(v_1, \dots, v_{i-1})$이면 (3)의 (ii)에 의해 $\lVert x \rVert \ge \lambda_i(\mathfrak{L}) = \lVert v_i \rVert$이다. 이것이 짧은 일차독립 격자 벡터의 (2)이다. 거꾸로 그 항목의 (1)과 (2)를 만족하는 열은 위에서 (3)의 (i)을 보일 때 차례로 고른 열의 조건을 만족하므로 $\lVert v_i \rVert = \lambda_i(\mathfrak{L})$이다.

**5의 증명.** (i) 가역인 선형사상 $T$와 $T^{-1}$은 연속이므로 $T(K)$는 콤팩트이고 $T(\operatorname{Int} K)$는 $T(K)$에 포함되는 공집합이 아닌 열린집합이다. $T(K)$는 볼록집합의 (2)의 (iii)에 의해 볼록이고, $T(-x) = -Tx$이므로 원점에 대해 대칭이다. $x \in tK$인 것은 정확히 $Tx \in tT(K)$일 때이므로 노름의 등식을 얻는다. $T(\mathfrak{L})$은 격자 (4)에 의해 격자이고, 일차독립인 $\mathfrak{L}$의 점 $i$개가 $tK$에 드는 것은 정확히 그 상이 일차독립인 $T(\mathfrak{L})$의 점 $i$개로서 $tT(K)$에 드는 것이므로 마지막 등식을 얻는다.

(ii) $t(cK) = (tc)K$이므로 첫째 등식을 얻는다. $T$를 $x$에서의 값이 $cx$인 사상으로 두면 (i)과 첫째 등식에 의해 $\lambda_i(K, c\mathfrak{L}) = \lambda_i(c(c^{-1}K), c\mathfrak{L}) = \lambda_i(c^{-1}K, \mathfrak{L}) = c\,\lambda_i(K, \mathfrak{L})$이다.

(iii) $T_U$는 노름을 보존하는 전단사이므로 $T_U(C(0, 1)) = C(0, 1)$이다. (i)을 쓴다.

**6의 증명.** (ii) $T$는 노름을 보존하고 $T(0) = 0$이며, $T(M)$은 [[lattice-in-a-subspace|부분공간의 격자]]의 (3)의 (ii)에 의해 $W'$의 격자이다. $0$이 아닌 $M$의 원소와 $0$이 아닌 $T(M)$의 원소가 $T$로 하나씩 짝지어지므로 주장이 성립한다.

(i) $k = \dim W \ge 1$로 두면 같은 항목의 (3)의 (i)에 의해 직교사상이며 동형사상인 $T : W \to \mathbb{R}^k$가 있고, (3)의 (ii)와 (2)에 의해 $T(M)$은 $\mathbb{R}^k$의 격자이다. (2)의 (ii)를 $T(M)$과 $C(0, 1) \subseteq \mathbb{R}^k$에 쓰면 $T(M)$에 노름이 $\lambda_1(T(M))$인 가장 짧은 벡터가 있다. 가장 짧은 벡터는 모두 노름이 같으므로 격자 (3)에 의해 유한 개이다. (ii)에 의해 $M$에서도 그렇다. $M = \mathfrak{L}$이면 (2)의 (ii)에 의해 가장 짧은 벡터의 노름은 $\lambda_1(\mathfrak{L})$이다.
:::

## 예시와 반례

:::example[가로 $1$, 세로 $3$인 직사각 격자]
$e_1$과 $3e_2$가 정하는 $\mathbb{R}^2$의 격자 $\mathfrak{L}$에서 $\lambda_1(\mathfrak{L}) = 1$이고 $\lambda_2(\mathfrak{L}) = 3$입니다. $0$이 아닌 점 가운데 노름이 둘째로 작은 값은 $\lVert 2e_1 \rVert = 2$이지만, $2e_1$은 $e_1$과 한 직선 위에 있어 새 방향을 주지 않습니다.
:::

:::example[풍선의 모양을 바꾸면]
$\mathbb{Z}^2$에서 $K = \{x : |x_1 - x_2| \le 1,\ |x_1 + x_2| \le 3\}$을 봅시다. $\lVert x \rVert_K$는 $|x_1 - x_2|$와 $\frac{1}{3}|x_1 + x_2|$ 가운데 큰 것입니다. $(1, 1)$에서 이 값은 $\frac{2}{3}$이고 $(1, 0)$에서는 $1$입니다. $x_1 \ne x_2$인 정수점에서는 $|x_1 - x_2| \ge 1$이므로 $\lambda_1(K, \mathbb{Z}^2) = \frac{2}{3}$, $\lambda_2(K, \mathbb{Z}^2) = 1$입니다. 보통의 길이로는 $(1, 0)$이 $(1, 1)$보다 짧습니다.
:::

:::counterexample[대칭이라는 가정을 빼면]
$\mathbb{R}^1$에서 $K = \{te_1 : -1 \le t \le 2\}$는 콤팩트이고 볼록이며 $0$이 내부에 있지만 원점에 대해 대칭이 아닙니다. $e_1 \in tK$인 가장 작은 $t$는 $\frac{1}{2}$이고 $-e_1 \in tK$인 가장 작은 $t$는 $1$입니다. (1)의 (ii)의 둘째 등식이 $c = -1$에서 깨집니다.
:::

## 확인 질문

:::check[$\lambda_1(K, \mathfrak{L}) = \lambda_n(K, \mathfrak{L})$이면 $\operatorname{Int}(\lambda_n(K, \mathfrak{L})K)$에는 어떤 격자점이 있는가?]
$0$뿐입니다. (1)의 (iii)에 의해 그런 점은 $\lVert x \rVert_K < \lambda_n(K, \mathfrak{L}) = \lambda_1(K, \mathfrak{L})$을 만족하므로 (2)의 (ii)에 의해 $x = 0$입니다.
:::

:::check[(3)의 (i)의 열은 하나뿐인가?]
아닙니다. $v_i$의 부호를 바꾸어도 조건을 만족합니다. 크기가 같은 벡터의 순서를 바꾸어도 됩니다. $\mathbb{Z}^2$과 $C(0, 1)$에서는 $e_1, e_2$와 $-e_2, e_1$이 모두 됩니다. 그래서 (3)의 (ii)는 그런 열 모두에 대하여 진술했습니다.
:::
