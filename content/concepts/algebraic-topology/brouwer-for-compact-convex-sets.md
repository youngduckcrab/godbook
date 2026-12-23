---
title: 콤팩트 볼록집합의 브라우어 고정점 정리
title_en: Brouwer Fixed Point Theorem for Compact Convex Sets
aliases: [볼록집합의 고정점 정리, 콤팩트 볼록집합의 고정점, 단체의 곱의 고정점, fixed point theorem for compact convex sets, Brouwer theorem for convex sets]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M20", "47H10", "52A20"]
level: undergrad
summary: 공집합이 아닌 콤팩트 볼록집합에서 자기 자신으로 가는 연속함수는 고정점을 갖는다. 성분을 몇 묶음으로 나누어 묶음마다 합이 1 인 음이 아닌 벡터 전체가 그런 집합임을 보이고, 콤팩트와 볼록과 공집합이 아니라는 가정을 하나씩 뺀 예를 든다.
requires: [brouwer-fixed-point-theorem, projection-onto-a-closed-convex-set, convex-set, heine-borel-in-rn, compact-metric-closed-and-bounded, compact-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, closed-set, subspace-topology, subspace-and-continuity, composition-of-continuous-maps, continuous-map, continuity-of-maps-into-rn, contraction-mapping, retraction, homeomorphism, polyhedron, componentwise-order-on-rn, matrix, matrix-vector-product, matrix-game, standard-basis, real-function-space, norm-in-inner-product-space, sum-over-a-finite-set, finite-set, injective-surjective-bijective, well-ordering-principle, rn-identifications-and-concatenation]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.31, p.68"
    checked: original
    note: "이 항목의 증명이 쓰는 공의 경우의 브라우어 고정점 정리이다. (1)은 공을 볼록집합으로 옮기는 사상과 합성해 이 정리에서 얻는다."
  - ref: bjorner-brouwer
    loc: "1.2 The Brouwer fixed point theorem, Theorem 1.4 의 증명 뒤의 마지막 문단, p.8"
    checked: original
    note: "출처는 브라우어 고정점 정리가 공과 위상동형인 정의역의 자기 사상에도 적용된다고 적는다. 이 항목의 (1)은 볼록집합이 공과 위상동형이라는 것을 쓰지 않고, 가장 가까운 점으로 보내는 사상을 써서 증명한다. 확인 질문 '볼록이 아닌 집합에는 고정점이 없는 연속함수가 늘 있을까요?' 의 답은 출처가 말하는 위상동형인 정의역의 경우이다."
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, Brouwer's fixed-point theorem, p.21"
    checked: original
    note: "출처는 단체에서 자기 자신으로 가는 연속함수가 고정점을 갖는다고 진술한다. (2)에서 N = 1 인 경우의 집합이 단체의 한 예이다."
  - ref: apt-strategic-games
    loc: "4 Mixed extension, Theorem 4.3 (Kakutani), p.13"
    checked: original
    note: "출처는 공집합이 아닌 콤팩트 볼록집합 A 에서 A 의 부분집합들로 가는 함수의 정리(카쿠타니)를 증명 없이 적고 내시의 정리에 쓴다. 이 항목은 점에서 점으로 가는 연속함수만 다룬다."
  - ref: roughgarden-barbados-lectures
    loc: "2.3.1 Brouwer's Fixed-Point Theorem, Theorem 2.2 와 각주 6, p.25"
    checked: original
    note: "Theorem 2.2 가 (1)의 꼴의 진술이다(공집합이 아니라는 말은 적혀 있지 않다). 각주 6 은 볼록, 유계, 닫힘, 연속을 하나씩 뺄 때의 예를 든다. 유계를 뺀 예 x + 1 은 (3)의 (i)에서 n = 1 인 경우와 같고, 볼록을 뺀 예는 원환의 회전, 닫힘을 뺀 예는 (0, 1] 위의 x/2 이다. 연속을 뺀 예는 [0, 1] 위의 (x + 1/2) mod 1 이고, 반례 '연속이 아닌 함수' 가 같은 구간의 다른 함수로 같은 현상을 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 콤팩트 부분집합은 [[compact-space|콤팩트 공간]]의 것이고, 볼록은 [[convex-set|볼록집합]]의 것이다. 함수 $f : K \to K$의 고정점은 [[contraction-mapping|축소 사상과 고정점]]에서와 같이 $f(x) = x$인 $x \in K$이다. $x \in \mathbb{R}^n$의 $k$번째 값은 $x_k$, 영벡터는 $0_{\mathbb{R}^n}$이고, $e_1$은 [[standard-basis|표준기저]]의 첫째 항, $B(q, r)$는 [[open-ball|열린 공]]이다.

1. (고정점) $K$가 $\mathbb{R}^n$의 공집합이 아닌 콤팩트 부분집합이고 볼록이며 $f : K \to K$가 [[continuous-map|연속]]이면, $f$는 고정점을 갖는다.
2. (묶음마다 합이 $1$인 벡터) $N$이 자연수이고 $p : \{1, \dots, n\} \to \{1, \dots, N\}$이 [[injective-surjective-bijective|전사]]라 하자. 모든 $k \in \{1, \dots, n\}$에서 $0 \le z_k$이고 모든 $i \in \{1, \dots, N\}$에서
   $$
   \sum_{k \in \{1, \dots, n\},\ p(k) = i} z_k = 1
   $$
   인 $z \in \mathbb{R}^n$ 전체의 집합을 $\operatorname{Mix}_p$로 쓴다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.
   - (i) $\operatorname{Mix}_p$는 공집합이 아닌 $\mathbb{R}^n$의 콤팩트 부분집합이고 볼록이다. 따라서 연속함수 $\operatorname{Mix}_p \to \operatorname{Mix}_p$는 고정점을 갖는다.
   - (ii) $N = 1$이면 $\operatorname{Mix}_p$는 [[matrix-game|행렬 게임]]의 $\operatorname{Mix}_n$이다.
3. (가정을 뺀 경우) 다음 연속함수에는 고정점이 없다.
   - (i) $\mathbb{R}^n$은 공집합이 아닌 닫힌 볼록집합이지만 유계가 아니다. $f(x) = x + e_1$인 $f : \mathbb{R}^n \to \mathbb{R}^n$.
   - (ii) $B(0_{\mathbb{R}^n}, 1)$은 공집합이 아니고 유계이며 볼록이지만 $\mathbb{R}^n$에서 닫혀 있지 않다. $f(x) = \frac{1}{2}(x + e_1)$인 $f : B(0_{\mathbb{R}^n}, 1) \to B(0_{\mathbb{R}^n}, 1)$.
   - (iii) $\{e_1, -e_1\}$은 공집합이 아닌 콤팩트 부분집합이지만 볼록이 아니다. $f(x) = -x$인 $f : \{e_1, -e_1\} \to \{e_1, -e_1\}$.
   - (iv) $\emptyset$은 콤팩트 부분집합이고 볼록이다. 빈 함수 $f : \emptyset \to \emptyset$.
:::

:::english
Let $n$ be a natural number. Give $\mathbb{R}^n$ the topology of the Euclidean metric, and give its subsets the subspace topology. Compact subsets are those of the entry on compact spaces, and convex is meant as in the entry on convex sets. As in the entry on contractions and fixed points, a fixed point of a function $f : K \to K$ is an $x \in K$ with $f(x) = x$. The $k$-th value of $x \in \mathbb{R}^n$ is $x_k$, the zero vector is $0_{\mathbb{R}^n}$, $e_1$ is the first member of the standard basis, and $B(q, r)$ is an open ball.

1. (Fixed point) If $K$ is a nonempty compact convex subset of $\mathbb{R}^n$ and $f : K \to K$ is continuous, then $f$ has a fixed point.
2. (Vectors whose blocks have sum $1$) Let $N$ be a natural number and let $p : \{1, \dots, n\} \to \{1, \dots, N\}$ be surjective. We write $\operatorname{Mix}_p$ for the set of all $z \in \mathbb{R}^n$ such that $0 \le z_k$ for every $k \in \{1, \dots, n\}$ and
   $$
   \sum_{k \in \{1, \dots, n\},\ p(k) = i} z_k = 1
   $$
   for every $i \in \{1, \dots, N\}$. The sums are sums over finite sets.
   - (i) $\operatorname{Mix}_p$ is a nonempty compact convex subset of $\mathbb{R}^n$. Hence every continuous function $\operatorname{Mix}_p \to \operatorname{Mix}_p$ has a fixed point.
   - (ii) If $N = 1$, then $\operatorname{Mix}_p$ is the set $\operatorname{Mix}_n$ of the entry on matrix games.
3. (Dropping a hypothesis) The following continuous functions have no fixed point.
   - (i) $\mathbb{R}^n$ is a nonempty closed convex set, but it is not bounded. Take $f : \mathbb{R}^n \to \mathbb{R}^n$ with $f(x) = x + e_1$.
   - (ii) $B(0_{\mathbb{R}^n}, 1)$ is nonempty, bounded and convex, but it is not closed in $\mathbb{R}^n$. Take $f : B(0_{\mathbb{R}^n}, 1) \to B(0_{\mathbb{R}^n}, 1)$ with $f(x) = \frac{1}{2}(x + e_1)$.
   - (iii) $\{e_1, -e_1\}$ is a nonempty compact subset, but it is not convex. Take $f : \{e_1, -e_1\} \to \{e_1, -e_1\}$ with $f(x) = -x$.
   - (iv) $\emptyset$ is a compact subset and is convex. Take the empty function $f : \emptyset \to \emptyset$.
:::

## 직관

[[brouwer-fixed-point-theorem|브라우어 고정점 정리]]는 둥근 공에 대한 정리입니다. 그런데 실제로 만나는 집합은 삼각형, 정육면체, 삼각형과 선분의 곱처럼 모난 것이 많습니다. 이런 집합을 공으로 부풀리는 위상동형사상을 하나하나 만들 수도 있지만, 더 쉬운 길이 있습니다.

$K$를 품는 큰 공을 잡고, 공의 점마다 $K$에서 가장 가까운 점으로 보냅니다. $K$가 닫힌 볼록집합이면 가장 가까운 점이 하나뿐이고, 이 사상은 두 점 사이의 거리를 늘리지 않으므로 연속입니다. $K$의 점은 제자리에 있으니 이것은 공에서 $K$로의 [[retraction|수축사상]]입니다. 이제 공의 점을 먼저 $K$로 보내고 이어서 $f$를 쓰면 공에서 공으로 가는 연속함수가 됩니다. 공의 정리가 주는 고정점은 $f$의 값이므로 $K$에 들고, $K$의 점은 첫 단계에서 움직이지 않으므로 $f$만의 고정점이기도 합니다.

(2)의 집합은 확률을 여러 묶음 적은 것으로 읽을 수 있습니다. $p(k) = i$인 자리들이 $i$번째 묶음이고, 묶음마다 성분이 $0$ 이상이고 합이 $1$입니다. 묶음이 둘이고 크기가 $3$과 $2$라면 삼각형의 점과 선분의 점을 하나씩 이어 적은 것입니다. $p$가 전사라는 가정은 빈 묶음이 없다는 뜻입니다. 빈 묶음이 있으면 그 합은 $0$이라 $1$이 될 수 없습니다.

## 증명

:::idea
$K$를 큰 닫힌 공에 넣고, 가장 가까운 점으로 보내는 사상과 $f$를 합성해 공에서 공으로 가는 연속함수를 만든다. 그 고정점은 $K$의 점이다. (2)는 $\operatorname{Mix}_p$가 유계인 다면체임을 본다.
:::

:::hint
$K$를 품는 닫힌 공의 점을 $K$의 점으로 보내되 $K$의 점은 움직이지 않는 연속함수가 있을까요?
:::

:::hint
$\rho$가 그런 함수일 때 $x = f(\rho(x))$이면 $x$는 어느 집합의 원소입니까? 그때 $\rho(x)$는 무엇입니까?
:::

:::hint
$\operatorname{Mix}_p$를 정하는 조건은 일차방정식 $N$개와 일차부등식 $n$개입니다. 한 성분은 그 성분이 든 묶음의 합보다 클 수 있을까요?
:::

:::proof
**(1).** $\mathbb{R}^n$의 부분집합의 연속은 부분공간 위상의 것이다.

*공에 넣기.* [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $K$는 닫힌집합이고 [[compact-metric-closed-and-bounded|유계]]이다. 그 정리의 (2)에 의해 $K$를 포함하는 반지름 $r_0 > 0$인 닫힌 상자가 있고, 그 상자는 $X = C(0_{\mathbb{R}^n}, nr_0)$에 포함된다. $nr_0 > 0$이므로 $X$는 닫힌 공이고 $K \subseteq X$이다.

*가장 가까운 점으로 보내기.* $K$는 공집합이 아닌 닫힌 볼록집합이므로 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (1)의 $\operatorname{near}_K(x) \in K$가 모든 $x \in \mathbb{R}^n$에서 정해진다. 그 항목의 (3)에 의해 $x$를 $\operatorname{near}_K(x)$로 보내는 사상 $\mathbb{R}^n \to \mathbb{R}^n$은 연속이고, $x \in K$이면 $\operatorname{near}_K(x) = x$이다. 이 사상을 $X$로 제한하고 공역을 $K$로 줄인 것을 $\rho : X \to K$라 하면, [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)의 (i)에 의해 $\rho$는 연속이다.

*공의 정리 쓰기.* $f : K \to K$는 연속이고, 부분공간 위상과 연속의 (3)의 (i)에 의해 $f$는 $K$에서 $\mathbb{R}^n$으로의 함수로도, $K \subseteq X$이므로 $K$에서 $X$로의 함수로도 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $x$에서의 값이 $f(\rho(x))$인 함수 $\varphi : X \to X$는 연속이다. 브라우어 고정점 정리의 (2)에 의해 $\varphi(x) = x$인 $x \in X$가 있다. $x = f(\rho(x)) \in K$이므로 $\rho(x) = x$이고, 따라서 $f(x) = f(\rho(x)) = x$이다.

**(2).** (i) *볼록이고 닫혀 있다.* $E$를 $(i, k)$ 성분이 $p(k) = i$이면 $1$, 아니면 $0$인 $N \times n$ [[matrix|행렬]]이라 하자. $z \in \mathbb{R}^n$이면 [[matrix-vector-product|행렬과 벡터의 곱]] $Ez$의 $i$번째 값은 $k$에서의 값이 $E$의 $(i, k)$ 성분과 $z_k$의 곱인 함수의 $\{1, \dots, n\}$ 위의 합이다. $p(k) \ne i$인 $k$의 항은 $0$이므로 유한집합 위의 합의 (5)의 (iii)에 의해 이것은 $p(k) = i$인 $k$에 대한 $z_k$의 합과 같다. 따라서 모든 값이 $1$인 벡터를 $\mathbf{1}_N \in \mathbb{R}^N$이라 하면
$$
\begin{aligned}
&\operatorname{Mix}_p \\
&\quad = \{z \in \mathbb{R}^n : Ez = \mathbf{1}_N,\ z \ge 0\}
\end{aligned}
$$
이다. 여기서 $z \ge 0$은 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것으로, 모든 $k$에서 $z_k \ge 0$이라는 말이다. [[polyhedron|다면체]]의 (4)의 (ii)에 의해 $\operatorname{Mix}_p$는 다면체이고, (5)에 의해 볼록이고 닫힌집합이다.

*유계이다.* $z \in \operatorname{Mix}_p$이고 $k \in \{1, \dots, n\}$이라 하자. $i = p(k)$로 두면 $z$의 성분이 모두 $0$ 이상이므로, 유한집합 위의 합의 (1)의 (iii)과 (5)의 (iii)에 의해 $z_k$는 $p(l) = i$인 $l$에 대한 $z_l$의 합 $1$ 이하이다. 곧 $0 \le z_k \le 1$이다. 따라서 $\operatorname{Mix}_p$는 반지름 $1$인 닫힌 상자에 포함되고, 하이네–보렐 정리의 (2)와 (3)에 의해 유계이고 콤팩트이다.

*공집합이 아니다.* $i \in \{1, \dots, N\}$이면 $p$가 전사이므로 $\{k : p(k) = i\}$는 공집합이 아니고, [[well-ordering-principle|정렬 원리]]에 의해 최소 원소 $k_i$를 갖는다. $k$에서의 값이, $k = k_{p(k)}$이면 $1$이고 아니면 $0$인 $z \in \mathbb{R}^n$을 잡자. $i$마다 $p(k) = i$인 $k$ 가운데 $z_k \ne 0$인 것은 $k_i$ 하나이고 $z_{k_i} = 1$이므로 유한집합 위의 합의 (5)의 (iii)과 (1)의 (iii)에 의해 그 합은 $1$이다. 곧 $z \in \operatorname{Mix}_p$이다.

이제 (1)을 $K = \operatorname{Mix}_p$에 쓰면 둘째 문장이 나온다.

(ii) $N = 1$이면 모든 $k$에서 $p(k) = 1$이므로 조건은 "모든 $k$에서 $z_k \ge 0$이고 $z_1 + \cdots + z_n = 1$"이다(유한집합 위의 합의 (2)). 이것은 $\operatorname{Mix}_n$의 조건이다.

**(3).** (i) $\mathbb{R}^n$은 [[closed-set|닫힌집합]]이고 볼록이며, 하이네–보렐 정리의 (3)에 의해 콤팩트가 아니므로 유계가 아니다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $f$는 연속이고, $x + e_1 = x$이면 $e_1 = 0_{\mathbb{R}^n}$이 되어 어긋난다.

(ii) $\lVert 0_{\mathbb{R}^n} \rVert = 0 < 1$이므로 이 공은 공집합이 아니다. 볼록집합의 (3)에 의해 볼록이고, 유계와 콤팩트 항목의 (1)의 (iv)에 의해 유계이다. $\lVert x \rVert < 1$이면 [[norm-in-inner-product-space|노름]]의 삼각부등식에 의해
$$
\bigl\lVert \tfrac{1}{2}(x + e_1) \bigr\rVert \le \tfrac{1}{2}(\lVert x \rVert + 1) < 1
$$
이므로 $f$의 값은 이 공에 들고, ℝᵐ 값 함수의 연속의 (3), (5)와 부분공간 위상과 연속의 (3)의 (i)에 의해 $f$는 연속이다. $\frac{1}{2}(x + e_1) = x$이면 $x = e_1$인데 $\lVert e_1 \rVert = 1$이므로 $x$는 이 공의 원소가 아니다. 이 공이 닫힌집합이면 하이네–보렐 정리의 (3)에 의해 콤팩트이고 (1)에 의해 $f$에 고정점이 있어야 하므로, 이 공은 닫힌집합이 아니다.

(iii) 한 점 집합 $\{e_1\}$과 $\{-e_1\}$은 다면체의 (3)과 (5)에 의해 닫혀 있으므로 닫힌집합의 (3)에 의해 $\{e_1, -e_1\}$은 닫힌집합이다. 유한집합이므로 유계와 콤팩트 항목의 (1)의 (v)에 의해 유계이다. 따라서 하이네–보렐 정리의 (3)에 의해 콤팩트이다. 두 점을 잇는 선분의 점 $\frac{1}{2}e_1 + \frac{1}{2}(-e_1) = 0_{\mathbb{R}^n}$이 이 집합의 원소가 아니므로 볼록이 아니다. $f$는 ℝᵐ 값 함수의 연속의 (3), (5)에 의해 연속이고, $-x = x$이면 $x = 0_{\mathbb{R}^n}$이 되어 어긋난다.

(iv) $\emptyset$은 닫힌집합이고 유계이므로 콤팩트이고, 볼록집합의 (2)의 (i)에 의해 볼록이다. 빈 함수는 연속이고(열린집합의 역상은 $\emptyset$이다), $\emptyset$에 원소가 없으므로 고정점이 없다.
:::

## 예시와 반례

:::example[직각삼각형에서 자기 자신으로 가는 함수]
$K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 \ge 0,\ x_1 + x_2 \le 1\}$은 공집합이 아닌 콤팩트 볼록집합입니다. $f(x) = \bigl(\frac{1}{2}x_2, \frac{1}{2}(1 - x_1)\bigr)$로 정하면 $x \in K$일 때 두 성분이 $0$ 이상이고 합이 $\frac{1}{2}(1 + x_2 - x_1) \le 1$이므로 $f(x) \in K$입니다. (1)에 의해 고정점이 있습니다. 이 경우는 직접 구할 수도 있습니다. $x_1 = \frac{1}{2}x_2$와 $x_2 = \frac{1}{2}(1 - x_1)$을 풀면 $x = \bigl(\frac{1}{5}, \frac{2}{5}\bigr)$입니다.
:::

:::example[자리가 셋이고 묶음이 둘일 때]
$n = 3$, $N = 2$이고 $p(1) = p(2) = 1$, $p(3) = 2$라 합시다. $\operatorname{Mix}_p$는 $z_1 + z_2 = 1$이고 $z_3 = 1$인, 성분이 $0$ 이상인 벡터 전체, 곧 $0 \le t \le 1$인 $(t, 1 - t, 1)$ 전체입니다. 원소가 하나뿐인 묶음의 성분은 $1$로 정해집니다. 앞의 두 성분을 바꾸는 연속함수의 고정점은 $\bigl(\frac{1}{2}, \frac{1}{2}, 1\bigr)$입니다.
:::

:::example[닫힌구간]
실수 $a < b$에 대하여 $h : [a, b] \to [a, b]$가 연속이라 합시다. $K = \{te_1 : a \le t \le b\}$는 $\mathbb{R}^1$의 공집합이 아닌 콤팩트 볼록집합이고, $t$를 $te_1$로 보내는 함수는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 거리를 보존합니다. 그래서 $te_1$을 $h(t)e_1$로 보내는 함수 $K \to K$는 연속이고, (1)이 주는 고정점 $te_1$에서 $h(t) = t$입니다. $K$가 $0_{\mathbb{R}^1}$을 원소로 갖지 않아도 됩니다.
:::

:::counterexample[연속이 아닌 함수]
$f$가 연속이라는 가정을 빼면 고정점이 없을 수 있습니다. $K = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$에서 $t \le \frac{1}{2}$이면 $f(te_1) = e_1$, $t > \frac{1}{2}$이면 $f(te_1) = 0_{\mathbb{R}^1}$로 정합시다. $t \le \frac{1}{2}$이면 $t \ne 1$이고 $t > \frac{1}{2}$이면 $t \ne 0$이므로 고정점이 없습니다. 값이 $\frac{1}{2}e_1$에서 갑자기 바뀌어 $f$는 연속이 아닙니다.
:::

## 확인 질문

:::check[볼록이 아닌 집합에는 고정점이 없는 연속함수가 늘 있을까요?]
그렇지 않습니다. $\mathbb{R}^2$에서 $L = \{se_1 : 0 \le s \le 1\} \cup \{se_2 : 0 \le s \le 1\}$은 $e_1$과 $e_2$를 원소로 갖지만 $\frac{1}{2}(e_1 + e_2)$를 원소로 갖지 않으므로 볼록이 아닙니다. 그런데 $L$은 $\mathbb{R}^1$의 닫힌 공 $C(0_{\mathbb{R}^1}, 1)$과 [[homeomorphism|위상동형]]입니다. $te_1$을 $\bigl(\max\{-t, 0\}, \max\{t, 0\}\bigr)$으로 보내는 함수와 $x \in L$을 $(x_2 - x_1)e_1$로 보내는 함수가 서로 역함수이고 둘 다 연속이기 때문입니다. 따라서 브라우어 고정점 정리의 (2)에 의해 $L$에서 $L$로 가는 연속함수에는 고정점이 있습니다. (1)의 가정은 고정점이 있기 위한 충분조건입니다.
:::

:::check[$K$가 한 점 집합이면 (1)은 무엇을 말합니까?]
$K = \{q\}$는 볼록이고 콤팩트이며, $K$에서 $K$로 가는 함수는 $q$를 $q$로 보내는 것 하나뿐입니다. 고정점은 $q$입니다. 증명에서는 $K$를 품는 공의 모든 점이 $q$로 보내지고, $\varphi$는 값이 $q$인 상수함수가 됩니다.
:::
