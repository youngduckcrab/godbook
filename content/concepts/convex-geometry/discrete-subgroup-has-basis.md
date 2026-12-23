---
title: 이산 부분군의 기저
title_en: Discrete Subgroups Have Bases
aliases: [ℝᵐ 의 이산 부분군, 이산 부분군의 구조, 이산 부분군과 격자, discrete subgroup of ℝᵐ, discrete additive subgroup]
kind: theorem
field: convex-geometry
msc: ["11H06", "22E40"]
level: undergrad
summary: "ℝᵐ 의 덧셈 부분군이 모든 유계집합과 유한 개의 점에서만 만나면 이산이라 한다. 이산 부분군에는 정수 위의 기저가 있고, 그 기저는 실수 위에서도 일차독립이다. 부분군이 ℝⁿ 의 격자인 것은 이산이면서 ℝⁿ 의 기저를 담을 때이다. 부분공간 안에 놓인 이산 부분군이 그 부분공간의 기저를 담으면 정수 위의 기저의 길이는 부분공간의 차원이다."
proof: full
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, finite-set, subset-of-finite-set, image-of-finite-set, number-of-functions, maximum-of-finite-set, even-and-odd, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, floor-function, real-function-space, finite-sum-of-vectors, vector-space, subspace, norm-in-inner-product-space, linear-combination-and-span, linear-independence, basis, basis-iff-independent-and-spanning, dimension, independent-and-spanning-bounds, group, number-groups, subgroup, left-coset, lagrange-theorem, quotient-group, order-divides-group-order, module-homomorphism, modules-vector-spaces-and-abelian-groups, submodule, generated-submodule, independence-and-basis-of-modules, rank-of-free-module-over-a-domain, euclidean-domain, submodules-of-free-module-over-euclidean-domain, euclidean-metric-on-rn, compact-metric-closed-and-bounded, heine-borel-in-rn, lattice-in-rn]
sources:
  - ref: stein-algebraic-number-theory
    loc: "6.1절 Viewing O_K as a Lattice in a Real Vector Space, Lemma 6.1.2 와 Lemma 6.1.3 (p.70)"
    checked: original
    note: "Lemma 6.1.2 는 L 의 부분공간 위상이 이산위상인 것과 모든 H > 0 에서 성분의 절댓값이 H 이하인 L 의 원소가 유한 개인 것이 같은 말임을 콤팩트성으로 증명한다. 이 항목은 뒤의 조건을 정의로 삼고, 0 가까이에 다른 원소가 없다는 조건과 같음을 (1)에서 좁은 칸으로 나누어 증명한다. (2)의 길이가 부분공간의 차원이라는 부분이 Lemma 6.1.3 이다. 그 진술은 L 이 자유 아벨군이라고 가정하고, 증명은 L/M 이 무한이면 M 의 fundamental domain 에 드는 L 의 원소가 무한히 많다는 것이다. 이 항목은 같은 생각을 잉여류마다 기본 칸의 원소가 있다는 꼴로 쓰고, 기저가 있다는 것까지 부분가군 정리로 얻는다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Optional: Proof that 𝒪_K is a free ℤ-module 절의 Third proof 소절, alg-NT/classgrp.tex:1013–1117"
    checked: original
    note: "정수환이 자유 ℤ-가군이라는 것의 세 번째 증명이다. 0 이 아닌 원소가 들지 않는 0 둘레의 공이 있다는 조건에서 시작하는데, 이것이 (1)의 조건이다. 출처는 격자에 들지 않는 원소를 격자의 원소만큼 옮겨 좌표의 절댓값이 1/2 이하가 되게 한 뒤 기저의 원소와 바꾸어 격자의 mesh 를 절반 이하로 줄이는 일을 되풀이한다. 이 항목은 옮긴 원소가 유한 개라는 것에서 지표가 유한함을 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$m$은 자연수이다. $\mathbb{R}^m$은 [[real-function-space|실숫값 함수의 공간]]의 것이고 노름 $\lVert x \rVert$는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 것이며 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계]]의 것이다. 부분공간은 [[subspace|부분공간]], 벡터공간의 기저는 [[basis|기저]], 일차독립은 [[linear-independence|일차독립]], 차원은 [[dimension|차원]]의 것이다. 부분군은 [[subgroup|부분군]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이고, $\operatorname{span}_{\mathbb{Z}}$는 [[generated-submodule|생성한 부분가군]]의 것이다. 격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이다. $\mathbb{Z}$-기저라는 말은 $\mathbb{R}^m$의 모든 덧셈 부분군에 쓴다.

**이산 부분군.** 덧셈군 $\mathbb{R}^m$의 부분군 $G$가 **이산**(discrete)인 것은 정확히 $\mathbb{R}^m$의 모든 유계집합 $D$에 대하여 $G \cap D$가 유한집합일 때이다.

다음이 성립한다. 아래에서 $G$는 덧셈군 $\mathbb{R}^m$의 부분군이다.

1. (0 가까이에서 보는 판정) $G$가 이산인 것은 정확히 실수 $\varepsilon > 0$이 있어 $\lVert g \rVert < \varepsilon$인 $g \in G$가 $0$뿐일 때이다.
2. (부분공간 안의 이산 부분군) $V$가 $\mathbb{R}^m$의 부분공간이고 $d = \dim V$라 하자. $G$가 이산이고 $G \subseteq V$이며, $G$의 원소의 열 $v_1, \dots, v_d$가 $V$의 기저라 하자.
   - (i) $G$에서 $\operatorname{span}_{\mathbb{Z}}(v_1, \dots, v_d)$의 지표는 유한하다.
   - (ii) $G$에는 $\mathbb{Z}$-기저가 있다. $G$의 모든 $\mathbb{Z}$-기저는 길이가 $d$이고 $V$의 기저이다.
3. (이산 부분군의 $\mathbb{Z}$-기저) $G$가 이산이면 $G$에는 길이가 $m$ 이하인 $\mathbb{Z}$-기저가 있고, $G$의 모든 $\mathbb{Z}$-기저는 $\mathbb{R}$ 위에서 일차독립이다.
4. (격자의 판정) $G$가 $\mathbb{R}^m$의 격자인 것은 정확히 $G$가 이산이고 $G$의 원소로 된 $\mathbb{R}^m$의 기저가 있을 때이다.
:::

:::english
$m$ is a natural number. $\mathbb{R}^m$, its norm, boundedness, subspaces, bases, linear independence, dimension, subgroups, the index and $\operatorname{span}_{\mathbb{Z}}$ are as in the corresponding entries. Lattices and $\mathbb{Z}$-bases are as in the entry on lattices; the term $\mathbb{Z}$-basis is used for every additive subgroup of $\mathbb{R}^m$.

**Discrete subgroup.** A subgroup $G$ of the additive group $\mathbb{R}^m$ is **discrete** if and only if $G \cap D$ is a finite set for every bounded subset $D$ of $\mathbb{R}^m$.

The following hold, where $G$ is a subgroup of the additive group $\mathbb{R}^m$.

1. (Criterion near $0$) $G$ is discrete if and only if there is a real number $\varepsilon > 0$ such that $0$ is the only $g \in G$ with $\lVert g \rVert < \varepsilon$.
2. (Discrete subgroups inside a subspace) Let $V$ be a subspace of $\mathbb{R}^m$ and $d = \dim V$. Suppose that $G$ is discrete, that $G \subseteq V$, and that the finite sequence $v_1, \dots, v_d$ of elements of $G$ is a basis of $V$.
   - (i) $\operatorname{span}_{\mathbb{Z}}(v_1, \dots, v_d)$ has finite index in $G$.
   - (ii) $G$ has a $\mathbb{Z}$-basis. Every $\mathbb{Z}$-basis of $G$ has length $d$ and is a basis of $V$.
3. ($\mathbb{Z}$-bases of discrete subgroups) If $G$ is discrete, then $G$ has a $\mathbb{Z}$-basis of length at most $m$, and every $\mathbb{Z}$-basis of $G$ is linearly independent over $\mathbb{R}$.
4. (Criterion for lattices) $G$ is a lattice in $\mathbb{R}^m$ if and only if $G$ is discrete and there is a basis of $\mathbb{R}^m$ consisting of elements of $G$.
:::

## 직관

격자는 규칙적으로 흩어진 점들입니다. 이 정리는 거꾸로 묻습니다. 덧셈과 뺄셈에 닫혀 있고 점들이 어디서도 몰려 있지 않으면, 그것만으로 규칙적인 배열이 되는가? 그렇다는 것이 답입니다.

$G$ 안에서 $V$의 기저 $v_1, \dots, v_d$를 하나 잡으면 그것이 만드는 성긴 배열이 $G$ 안에 있습니다. $G$의 나머지 원소는 정수배를 빼서 $v_1, \dots, v_d$의 기본 칸 안으로 옮길 수 있습니다. 칸은 유계이고 $G$는 이산이므로 칸 안에 드는 원소는 유한 개입니다. 그래서 $G$는 성긴 배열보다 유한 배만큼만 촘촘하고, 분모 하나로 모두 정리됩니다. 처음 잡은 $v_1, \dots, v_d$가 $G$의 $\mathbb{Z}$-기저일 필요는 없습니다.

이산이라는 가정이 없으면 기본 칸 안의 원소가 무한히 많을 수 있고, 지표가 유한하다는 결론이 무너집니다.

[[dimension-of-a-matrix-group|행렬군의 차원]]에서는 행렬의 곱으로 된 군이 이산이라는 말을 단위행렬 가까이에 다른 원소가 없다는 뜻으로 씁니다. (1)은 덧셈군에서 그와 같은 꼴의 조건이 이 항목의 정의와 같은 말임을 보입니다. 두 말은 서로 다른 연산으로 된 군에 쓰는 말입니다.

## 증명

:::idea
(2)는 $H = \operatorname{span}_{\mathbb{Z}}(v_1, \dots, v_d)$의 잉여류마다 기본 칸 안의 원소가 있다는 것에서 시작합니다. 지표가 $N$이면 $N$배가 $G$를 $H$ 안으로 옮기므로, $G$는 기저가 있는 $\mathbb{Z}$-가군의 부분가군과 같은 모양이 됩니다. (3)은 $G$의 원소로 된 가장 긴 일차독립인 열을 잡아 (2)로 돌립니다.
:::

:::hint
$g \in G$의 좌표가 $t_1, \dots, t_d$일 때 $g$에서 $\lfloor t_1 \rfloor v_1 + \cdots + \lfloor t_d \rfloor v_d$를 뺀 것은 어디에 있습니까?
:::

:::hint
지표가 $N$이면 모든 $g \in G$에서 $Ng \in H$입니다. $g$를 $Ng$로 보내는 함수는 단사입니다.
:::

:::proof
"거리 ($n$)"은 [[euclidean-metric-on-rn]], "가군기저 ($n$)"은 [[independence-and-basis-of-modules]], "길이 ($n$)"은 [[independent-and-spanning-bounds]], "격자 ($n$)"은 [[lattice-in-rn]]의 번호이다. $\mathbb{R}^m$의 부분군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본다. 그 스칼라배는 정수배이다.

**1의 증명.** $G$가 이산이라 하자. 닫힌 공 $C(0, 1)$은 유계이므로 $X = G \cap C(0, 1)$은 유한집합이다. $X - \{0\}$이 공집합이면 $\varepsilon = 1$로 둔다. 공집합이 아니면 그 원소의 노름 전체의 집합은 양수로 된 공집합이 아닌 유한집합이고, $\varepsilon$을 그 최솟값으로 둔다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]에 의해 $\varepsilon > 0$이다. $\varepsilon \le 1$이므로 $\lVert g \rVert < \varepsilon$인 $g \in G$는 $X$의 원소이고, $\varepsilon$을 정한 방법에 의해 $0$이다.

거꾸로 그런 $\varepsilon$이 있다고 하고 $D$를 유계집합이라 하자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K > m/\varepsilon$인 자연수 $K$를 잡는다. $x \in \mathbb{R}^m$에 대하여 $k$에서의 값이 $\lfloor K x_k \rfloor$인 $\{1, \dots, m\}$에서 $\mathbb{Z}$로의 함수를 $\gamma(x)$라 하자. $g, h \in G$이고 $\gamma(g) = \gamma(h)$이면 [[floor-function|바닥 함수]]의 (1)에 의해 모든 $k$에서 $|K g_k - K h_k| < 1$, 곧 $|g_k - h_k| < 1/K$이다. 거리 (3)의 (iii)에 의해 $\lVert g - h \rVert < m/K < \varepsilon$이고, $g - h \in G$이므로 $g = h$이다. 따라서 $\gamma$는 $G \cap D$ 위에서 단사이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (2)에 의해 $D$의 모든 점의 모든 성분의 절댓값이 $r$ 이하인 실수 $r > 0$이 있다. $Kr < M$인 자연수 $M$을 잡으면 $x \in D$에서 $\gamma(x)$의 값은 모두 $-M$ 이상 $M$ 이하인 정수이다. 이런 함수는 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한 개이므로, 유한집합 안으로 단사인 함수가 있는 $G \cap D$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)과 [[finite-set]]의 (F3), (F4)).

**2의 증명.** $d = 0$이면 $V = \{0\}$이고 $G = \{0\}$이다. 빈 열이 생성하는 부분군은 $\{0\}$이므로 지표는 $1$이다. 가군기저 (4)의 (i)과 (iii)에 의해 $\{0\}$의 $\mathbb{Z}$-기저는 빈 열뿐이고, [[basis|기저]]의 (Q1)에 의해 빈 열은 $V$의 기저이다. 이제 $d \ge 1$이라 하고 $H = \operatorname{span}_{\mathbb{Z}}(v_1, \dots, v_d)$라 하자. $v_1, \dots, v_d$가 $G$의 원소이므로 $H$는 $G$의 부분군이다.

(i) $P$를 모든 $i$에서 $0 \le t_i < 1$인 실수 $t_1, \dots, t_d$에 대한 $t_1 v_1 + \cdots + t_d v_d$ 전체의 집합이라 하자. [[norm-in-inner-product-space|노름]]의 삼각부등식을 되풀이해 쓰면 $P$의 원소의 노름은 $\lVert v_1 \rVert + \cdots + \lVert v_d \rVert$ 이하이므로 $P$는 유계이고, $G$가 이산이므로 $X = G \cap P$는 유한집합이다. $g \in G$라 하고 $V$의 기저 $v_1, \dots, v_d$에 관한 $g$의 좌표를 $t_1, \dots, t_d$라 하자. $h = \lfloor t_1 \rfloor v_1 + \cdots + \lfloor t_d \rfloor v_d$는 $H$의 원소이고, $g - h$의 좌표는 $t_i - \lfloor t_i \rfloor$이므로 바닥 함수의 (1)에 의해 $g - h \in P$이다. $g - h \in G$이므로 $g - h \in X$이고, $g$의 잉여류 $g + H$는 $(g - h) + H$이다. 따라서 $x \in X$를 $x + H$로 보내는 함수 $X \to G/H$는 전사이고, [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $G/H$는 유한집합이다.

(ii) $N = [G : H]$라 하자. [[quotient-group|몫군]]의 (5)와 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 모든 $g \in G$에서 $N \cdot (g + H)$는 $G/H$의 항등원이고, 곧 $Ng \in H$이다. $g$를 $Ng$로 보내는 함수 $\mu : G \to H$는 $\mathbb{Z}$-준동형이고, $N \ne 0$이므로 벡터공간 $\mathbb{R}^m$에서 $Ng = 0$이면 $g = 0$이다. 곧 $\mu$는 단사이다. 그 상 $N G = \{Ng : g \in G\}$는 $H$의 부분가군이고 $\mu$는 $G$에서 $NG$로의 동형사상이다.

$v_1, \dots, v_d$는 $\mathbb{R}$ 위에서 일차독립이므로 $\mathbb{Z}$ 위에서도 일차독립이고, 따라서 $H$의 $\mathbb{Z}$-기저이다. $\mathbb{Z}$는 유클리드 정역이므로([[euclidean-domain|유클리드 정역]]의 (2)) [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위 자유 가군의 부분가군]]의 (1)에 의해 $NG$에는 길이가 $d$ 이하인 $\mathbb{Z}$-기저가 있고, 가군기저 (6)의 (iv)에 의해 $G$에도 같은 길이의 $\mathbb{Z}$-기저가 있다.

$g_1, \dots, g_l$이 $G$의 아무 $\mathbb{Z}$-기저라 하자. $G$에는 길이가 $d$ 이하인 $\mathbb{Z}$-기저가 있으므로 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 $l \le d$이다. $v_1, \dots, v_d$는 모두 $g_1, \dots, g_l$의 정수 계수 일차결합이므로, $V$의 모든 벡터는 $g_1, \dots, g_l$의 실수 계수 일차결합이다. 길이 (2)에 의해 $l \ge d$이다. 그러므로 $l = d$이고 길이 (4)에 의해 $g_1, \dots, g_d$는 $V$의 기저이다.

**3의 증명.** $G$의 원소로 된 길이 $l$인 $\mathbb{R}$ 위에서 일차독립인 열이 있는 정수 $l \ge 0$ 전체의 집합을 $J$라 하자. 빈 열이 일차독립이므로 $0 \in J$이고, 길이 (1)과 $\dim \mathbb{R}^m = m$에 의해 $J \subseteq \{0, \dots, m\}$이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 $J$에는 최대 원소가 있다. 그것을 $d$라 하고, $G$의 원소로 된 길이 $d$인 일차독립인 열 $v_1, \dots, v_d$를 잡자. $V = \operatorname{span}(v_1, \dots, v_d)$로 두면 이 열은 $V$의 기저이고([[basis-iff-independent-and-spanning|기저와 일차독립·생성]]) $\dim V = d$이다.

$G \subseteq V$임을 보인다. $g \in G$라 하자. $v_1, \dots, v_d, g$는 $G$의 원소로 된 길이 $d + 1$인 열이므로 $d$를 정한 방법에 의해 일차종속이다. 곧 모두 $0$은 아닌 실수 $\alpha_1, \dots, \alpha_d, \beta$에 대하여 $\alpha_1 v_1 + \cdots + \alpha_d v_d + \beta g = 0$이다. $\beta = 0$이면 $v_1, \dots, v_d$의 일차독립성에 의해 $\alpha_i$도 모두 $0$이 되어 모순이므로 $\beta \ne 0$이고, $g = -\beta^{-1}(\alpha_1 v_1 + \cdots + \alpha_d v_d) \in V$이다.

이제 (2)의 (ii)에 의해 $G$에는 $\mathbb{Z}$-기저가 있고, $G$의 모든 $\mathbb{Z}$-기저는 길이가 $d \le m$이며 $V$의 기저이므로 $\mathbb{R}$ 위에서 일차독립이다.

**4의 증명.** $G$가 격자이면 격자 (3)에 의해 이산이고, 격자의 정의에 의해 $G$의 원소로 된 $\mathbb{R}^m$의 기저가 있다. 거꾸로 $G$가 이산이고 $G$의 원소로 된 $\mathbb{R}^m$의 기저가 있으면, (2)를 $V = \mathbb{R}^m$, $d = m$에 쓴다. $G$에는 $\mathbb{R}^m$의 기저인 $\mathbb{Z}$-기저가 있고, $G$는 그 기저가 정하는 격자이다.
:::

## 예시와 반례

:::example[평면 $x_1 + x_2 + x_3 = 0$ 위의 정수점]
$\mathbb{R}^3$에서 $V = \{x : x_1 + x_2 + x_3 = 0\}$이라 하고, 성분이 모두 정수인 $V$의 점 전체를 $G$라 합시다. $G$는 $\mathbb{Z}^3$의 부분군이므로 이산입니다. $V$는 $2$차원이고 $v_1 = (1, -1, 0)$, $v_2 = (1, 1, -2)$는 $G$의 원소로 된 $V$의 기저입니다. (2)에 의해 $G$에는 길이 $2$인 $\mathbb{Z}$-기저가 있습니다. $v_1$, $v_2$ 자신은 $\mathbb{Z}$-기저가 아닙니다. $(1, 0, -1) = \frac{1}{2}v_1 + \frac{1}{2}v_2$가 $G$의 원소이기 때문입니다. $\mathbb{Z}$-기저로는 $(1, -1, 0)$, $(0, 1, -1)$이 있습니다. $x \in G$이면 $x = x_1(1, -1, 0) + (x_1 + x_2)(0, 1, -1)$입니다. $\operatorname{span}_{\mathbb{Z}}(v_1, v_2)$의 지표는 $2$입니다.
:::

:::counterexample[직선 위에서 몰려 있는 $\{(a + b\sqrt{2})e_1 : a, b \in \mathbb{Z}\}$]
$\mathbb{R}^1$의 이 부분군을 $G$라 합시다. $\sqrt{2}$가 무리수이므로 $e_1$, $\sqrt{2}e_1$은 $G$의 $\mathbb{Z}$-기저입니다. 그런데 $\mathbb{R}$ 위에서는 일차종속이고 길이 $2$는 $\dim \mathbb{R}^1 = 1$보다 큽니다. (3)에 의해 $G$는 이산이 아닙니다. 실제로 $0 < \sqrt{2} - 1 < \frac{1}{2}$이므로 $(\sqrt{2} - 1)^k e_1$이 모두 $G$에 들면서 $0$으로 다가갑니다. $\mathbb{Z}$-기저가 있다는 것만으로는 이산이 되지 않습니다.
:::

:::counterexample[$\mathbb{Z}$-기저가 없는 부분군 $\{qe_1 : q \in \mathbb{Q}\}$]
$\mathbb{R}^1$의 부분군 $G = \{qe_1 : q \in \mathbb{Q}\}$에는 $\mathbb{Z}$-기저가 없습니다. 유한 개의 유리수의 정수 계수 일차결합은 분모가 정해진 수의 약수뿐이어서 모든 유리수를 만들지 못하기 때문입니다. $G$는 이산이 아니므로 (3)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $G$의 원소로 된 $V$의 기저가 있다는 가정을 빼면 무엇이 달라지는가?]
$G$가 $V$보다 작은 부분공간 안에 놓일 수 있습니다. 예를 들어 $V = \mathbb{R}^2$이고 $G = \{ke_1 : k \in \mathbb{Z}\}$이면 $G$는 이산이고 $\mathbb{Z}$-기저의 길이는 $1$입니다. (3)에 의해 $\mathbb{Z}$-기저는 여전히 있지만 길이가 $\dim V$라는 결론은 나오지 않습니다.
:::

:::check[격자가 아닌 이산 부분군도 있는가?]
있습니다. $\{0\}$은 $\mathbb{R}^m$의 이산 부분군이고 $\mathbb{Z}$-기저는 빈 열입니다. $m$은 자연수이므로 $\mathbb{R}^m$의 기저를 담지 못하고, (4)에 의해 격자가 아닙니다. $m \ge 2$이면 $\{ke_1 : k \in \mathbb{Z}\}$도 그렇습니다.
:::
