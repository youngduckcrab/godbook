---
title: 다포체
title_en: Polytope
aliases: [볼록 다포체, 다포체의 차원, 아핀 사상으로 옮긴 다포체, convex polytope, dimension of a polytope, d-polytope]
kind: definition
field: convex-geometry
msc: ["52B05", "52A20"]
level: undergrad
summary: "유클리드 공간의 공집합이 아닌 유한집합의 볼록 껍질을 다포체라 한다. 다포체는 공집합이 아닌 유계인 다면체와 같은 것이고 극점들의 볼록 껍질이다. d차원 다포체의 극점은 d + 1개 이상이고, 꼭 d + 1개인 것은 기하적 단체뿐이다. 차원이 1 이상인 다포체는 같은 차원의 유클리드 공간에 든 다포체를 단사인 아핀 사상으로 옮긴 것이다."
requires: [image-of-finite-set, number-of-elements-is-unique, sum-over-a-finite-set-in-an-abelian-group, maximum-of-finite-set, real-function-space, linear-map, linear-combination-and-span, linear-independence, dimension, dimension-of-subspace, kernel-and-range, isomorphism-and-bases, euclidean-metric-on-rn, compact-space, compact-metric-closed-and-bounded, convex-set, convex-hull-of-a-set, geometric-simplex, extreme-point, extreme-point-examples, direction-space-of-a-convex-set, componentwise-order-on-rn, polyhedron, extreme-points-of-a-polyhedron, bounded-polyhedron-is-a-convex-hull]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'The V-description', 'The H-description', Theorem 5.1.1, p.82; 차원의 정의, p.83"
    checked: original
    note: "출처는 유한 개의 점의 볼록 껍질을 convex polytope 라 하고, 그것이 유한 개의 반공간의 유계인 교집합과 같다는 것을 Theorem 5.1.1 로 증명 없이 적는다. (1)이 이에 해당한다. 점의 모임에서 공집합을 빼는 것은 이 항목의 약속이다. 두 다포체의 교집합이 다포체라는 것과 사영의 상이 다포체라는 것은 두 표현의 쓸모를 말하는 문장(p.82)에 있고, (5)는 거기에 공집합인 경우를 밝히고 한쪽을 다면체로 넓힌 것이다. 출처의 차원은 다포체가 펼치는 아핀 부분공간의 차원이고, 이 항목은 방향공간의 차원을 쓴다."
  - ref: gallier-convex-sets
    loc: "4.1 절 Definition 4.1, p.41; Proposition 4.2, p.43–44; 4.2 절 Theorem 4.7, p.50; Proposition 4.10, p.51"
    checked: original
    note: "출처는 유계인 다면체를 H-polytope, 유한집합의 볼록 껍질을 V-polytope 라 부르고, 둘이 같다는 것을 Theorem 4.7 로 증명한 뒤 polytope 라 한다. 아핀 사상의 상이 다포체라는 것은 Proposition 4.2 의 (1)과 Proposition 4.10 이다. p.42 와 p.44 는 다포체를 펼치는 아핀 부분공간 안에서 보아 차원이 공간의 차원과 같다고 가정하는 논법을 설명하고, (4)의 (iii)이 그 논법을 진술로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$, $d$는 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. $\operatorname{conv} S$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{ext} P$는 [[extreme-point|극점]] 전체의 집합, $\operatorname{Dir} P$와 $\dim P$는 볼록집합의 [[direction-space-of-a-convex-set|방향공간과 차원]]이다. [[polyhedron|다면체]]는 $\{x \in \mathbb{R}^n : Ax \le b\}$ 꼴의 집합이고, 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계]]이다.

**다포체.** $P \subseteq \mathbb{R}^n$이 **다포체**(polytope)인 것은 정확히 $P = \operatorname{conv} S$인 공집합이 아닌 유한집합 $S \subseteq \mathbb{R}^n$이 있을 때이다. $\dim P = d$이면 $P$를 **$d$차원 다포체**라 하고, $\dim P = 0$이면 $0$차원 다포체라 한다. 공집합은 다포체가 아니다.

**아핀 사상.** $L : \mathbb{R}^n \to \mathbb{R}^m$이 [[linear-map|선형사상]]이고 $b \in \mathbb{R}^m$일 때, $x$에서의 값이 $Lx + b$인 함수 $T : \mathbb{R}^n \to \mathbb{R}^m$을 **아핀 사상**(affine map)이라 한다. $T$가 단사인 것은 정확히 $L$이 단사일 때이다.

다음이 성립한다. $P \subseteq \mathbb{R}^n$은 다포체이다.

1. (다면체로 보기)
   - (i) $\mathbb{R}^n$의 부분집합이 다포체인 것은 정확히 그것이 공집합이 아닌 유계인 다면체일 때이다. 다포체는 볼록이고 $\mathbb{R}^n$의 콤팩트 부분집합이다.
   - (ii) $\operatorname{ext} P$는 공집합이 아닌 유한집합이고 $P = \operatorname{conv}(\operatorname{ext} P)$이다. $S$가 $\operatorname{conv} S = P$인 유한집합이면 $\operatorname{ext} P \subseteq S$이다.
2. (차원이 $0$, $1$인 경우) $\dim P = 0$인 것은 정확히 $P$가 한 점 집합일 때이다. $\dim P = 1$인 것은 정확히 $P = \operatorname{conv}\{x, y\}$이고 $x \ne y$인 $x, y \in \mathbb{R}^n$이 있을 때이고, 이때 $\operatorname{ext} P = \{x, y\}$이다.
3. (극점의 개수)
   - (i) $k \ge 0$이 정수이고 $P = \operatorname{conv}\{v_0, v_1, \dots, v_k\}$이면 $\operatorname{Dir} P = \operatorname{span}(v_1 - v_0, \dots, v_k - v_0)$이다. $v_0, \dots, v_k$ 가운데 같은 것이 있어도 된다.
   - (ii) $|\operatorname{ext} P| \ge \dim P + 1$이다. 등호가 성립하는 것은 정확히 $P$가 [[geometric-simplex|기하적 단체]]일 때이다.
4. (아핀 사상으로 옮기기) $T : \mathbb{R}^n \to \mathbb{R}^m$이 $T(x) = Lx + b$인 아핀 사상이라 하자.
   - (i) $T(P)$는 다포체이고, 유한집합 $S$에 대하여 $P = \operatorname{conv} S$이면 $T(P) = \operatorname{conv} T(S)$이다. 또 $\operatorname{Dir} T(P) = L(\operatorname{Dir} P)$이고 $\dim T(P) \le \dim P$이다.
   - (ii) $T$가 단사이면 $\dim T(P) = \dim P$이고 $\operatorname{ext} T(P) = T(\operatorname{ext} P)$이다.
   - (iii) $\dim P = d \ge 1$이면, $P = T'(P')$인 $d$차원 다포체 $P' \subseteq \mathbb{R}^d$와 단사인 아핀 사상 $T' : \mathbb{R}^d \to \mathbb{R}^n$이 있다.
5. (교집합) $Q \subseteq \mathbb{R}^n$이 다면체이면 $P \cap Q$는 공집합이거나 다포체이다. 특히 두 다포체의 교집합은 공집합이거나 다포체이다.
:::

:::english
$n$, $m$, $d$ are natural numbers, and $\mathbb{R}^n$ carries the Euclidean metric and its metric topology. $\operatorname{conv} S$ is the convex hull, $\operatorname{ext} P$ the set of all extreme points, and $\operatorname{Dir} P$ and $\dim P$ are the direction space and the dimension of a convex set. A polyhedron is a set of the form $\{x \in \mathbb{R}^n : Ax \le b\}$, and bounded means bounded in the metric space.

**Polytopes.** A set $P \subseteq \mathbb{R}^n$ is a **polytope** exactly when $P = \operatorname{conv} S$ for some nonempty finite set $S \subseteq \mathbb{R}^n$. If $\dim P = d$, $P$ is called a **$d$-dimensional polytope**, and if $\dim P = 0$, a $0$-dimensional polytope. The empty set is not a polytope.

**Affine maps.** For a linear map $L : \mathbb{R}^n \to \mathbb{R}^m$ and $b \in \mathbb{R}^m$, the function $T : \mathbb{R}^n \to \mathbb{R}^m$ whose value at $x$ is $Lx + b$ is called an **affine map**. $T$ is injective exactly when $L$ is injective.

The following hold. $P \subseteq \mathbb{R}^n$ is a polytope.

1. (As polyhedra)
   - (i) A subset of $\mathbb{R}^n$ is a polytope exactly when it is a nonempty bounded polyhedron. A polytope is convex and is a compact subset of $\mathbb{R}^n$.
   - (ii) $\operatorname{ext} P$ is a nonempty finite set and $P = \operatorname{conv}(\operatorname{ext} P)$. If $S$ is a finite set with $\operatorname{conv} S = P$, then $\operatorname{ext} P \subseteq S$.
2. (Dimensions $0$ and $1$) $\dim P = 0$ exactly when $P$ is a one-point set. $\dim P = 1$ exactly when $P = \operatorname{conv}\{x, y\}$ for some $x, y \in \mathbb{R}^n$ with $x \ne y$, and then $\operatorname{ext} P = \{x, y\}$.
3. (Number of extreme points)
   - (i) If $k \ge 0$ is an integer and $P = \operatorname{conv}\{v_0, v_1, \dots, v_k\}$, then $\operatorname{Dir} P = \operatorname{span}(v_1 - v_0, \dots, v_k - v_0)$. Some of $v_0, \dots, v_k$ may be equal.
   - (ii) $|\operatorname{ext} P| \ge \dim P + 1$. Equality holds exactly when $P$ is a geometric simplex.
4. (Images under affine maps) Let $T : \mathbb{R}^n \to \mathbb{R}^m$ be the affine map $T(x) = Lx + b$.
   - (i) $T(P)$ is a polytope, and if $P = \operatorname{conv} S$ for a finite set $S$, then $T(P) = \operatorname{conv} T(S)$. Moreover $\operatorname{Dir} T(P) = L(\operatorname{Dir} P)$ and $\dim T(P) \le \dim P$.
   - (ii) If $T$ is injective, then $\dim T(P) = \dim P$ and $\operatorname{ext} T(P) = T(\operatorname{ext} P)$.
   - (iii) If $\dim P = d \ge 1$, there are a $d$-dimensional polytope $P' \subseteq \mathbb{R}^d$ and an injective affine map $T' : \mathbb{R}^d \to \mathbb{R}^n$ with $P = T'(P')$.
5. (Intersections) If $Q \subseteq \mathbb{R}^n$ is a polyhedron, then $P \cap Q$ is empty or a polytope. In particular the intersection of two polytopes is empty or a polytope.
:::

## 직관

판에 못을 몇 개 박고 고무줄로 둘러쌉니다. 고무줄 안쪽이 다포체이고, 못의 자리가 유한집합 $S$입니다. 고무줄이 꺾이는 자리의 못이 극점입니다. 안쪽에 박힌 못이나 두 못 사이의 변 위에 박힌 못은 뽑아도 고무줄의 모양이 그대로이지만, 극점의 못을 뽑으면 모양이 달라집니다. (1)의 (ii)에서 $\operatorname{ext} P$가 $P$를 볼록 껍질로 갖는 가장 작은 유한집합이라는 것이 이 말입니다.

(1)의 (i)은 같은 도형을 두 가지로 적을 수 있다고 말합니다. 점의 목록으로 적으면 아핀 사상으로 옮긴 모양을 알기 쉽고((4)), 부등식의 목록으로 적으면 교집합을 알기 쉽습니다((5)). 앞으로 다포체의 면을 다룰 때 두 가지를 번갈아 씁니다.

다포체는 자신이 든 공간보다 차원이 낮을 수 있습니다. 공간에 놓인 납작한 삼각형은 $\mathbb{R}^3$의 $2$차원 다포체이고 $\mathbb{R}^3$에서의 내부는 공집합입니다. (4)의 (iii)은 차원이 $1$ 이상이면 그런 다포체도 자기 차원의 공간에 든 다포체의 복사본이라고 말합니다. 그래서 내부가 공집합이 아닌 다포체에 대해 증명한 것을, 단사인 아핀 사상으로 옮겨도 변하지 않는 성질이라면 모든 다포체로 옮길 수 있습니다.

## 증명

:::idea
(1)은 볼록집합과 선형계획법에서 증명한 두 표현의 일치이다. 나머지는 극점 하나를 원점처럼 삼아 다른 극점까지의 벡터를 보면 선형대수의 말이 된다. 벡터 $k$개가 생성하는 공간의 차원은 $k$ 이하이고, 꼭 $k$인 것은 일차독립일 때이다.
:::

:::hint
(3)에서는 극점 $v_0$을 하나 정하고 $v - v_0$들이 $\operatorname{Dir} P$를 생성한다는 것을 먼저 보입니다.
:::

:::hint
(4)의 (iii)에서는 $\operatorname{Dir} P$의 기저 $w_1, \dots, w_d$로 $\mathbb{R}^d$에서 $\operatorname{Dir} P$로 가는 동형사상을 만들고, 거기에 $P$의 점 하나를 더합니다.
:::

:::proof
$T(x) = T(y)$인 것과 $Lx = Ly$인 것은 같으므로 $T$가 단사인 것은 정확히 $L$이 단사일 때이다.

**(1)의 증명.** $S$가 공집합이 아닌 유한집합이면 [[bounded-polyhedron-is-a-convex-hull|유계인 다면체는 볼록 껍질이다]]의 (2)에 의해 $\operatorname{conv} S$는 유계인 다면체이고, 볼록 껍질의 (2)의 (i)에 의해 $S \subseteq \operatorname{conv} S$이므로 공집합이 아니다. 거꾸로 $P$가 공집합이 아닌 유계인 다면체이면 유계인 다면체는 볼록 껍질이다의 (1)에 의해 $\operatorname{ext} P$는 공집합이 아닌 유한집합이고 $P = \operatorname{conv}(\operatorname{ext} P)$이므로 $P$는 다포체이다. 이것으로 (i)의 첫 문장과 (ii)의 첫 문장을 얻는다. 다포체는 볼록 껍질의 (2)의 (i)에 의해 볼록이고, 볼록 껍질의 (1)의 (i)과 [[geometric-simplex|기하적 단체]]의 (5)에 의해 콤팩트이다. (ii)의 둘째 문장은 극점의 (5)의 (i)이다.

**(3)의 (i)의 증명.** $E = \operatorname{span}(v_1 - v_0, \dots, v_k - v_0)$으로 두자. $v_0, \dots, v_k \in P$이므로 방향공간과 차원의 (1)에 의해 $v_i - v_0 \in \operatorname{Dir} P$이고, [[linear-combination-and-span|일차결합과 생성]]의 (N3)에 의해 $E \subseteq \operatorname{Dir} P$이다. 거꾸로 $x \in P$이면 볼록 껍질의 (3)의 (ii)에 의해 $x = \sum_{i \in \{0, \dots, k\}} t(i)\,v_i$인 볼록 계수 $t$가 있다. $\sum_{i} t(i) = 1$이므로
$$
\begin{aligned}
x - v_0 &= \sum_{i \in \{0, \dots, k\}} t(i)(v_i - v_0) \\
&= \sum_{i \in \{1, \dots, k\}} t(i)(v_i - v_0)
\end{aligned}
$$
이고 이것은 $E$의 원소이다. $v_0 \in P$이므로 방향공간과 차원의 (1)에 의해 $\operatorname{Dir} P \subseteq E$이다.

**(3)의 (ii)의 증명.** (1)의 (ii)에 의해 $|\operatorname{ext} P| = k + 1$인 정수 $k \ge 0$이 있고, $\operatorname{ext} P = \{v_0, \dots, v_k\}$로 서로 다르게 적을 수 있다. (i)과 [[dimension-of-subspace|부분공간의 차원]]의 4에 의해 $\dim P \le k$이다.

$\dim P = k$라 하자. 같은 번호에 의해 $v_1 - v_0, \dots, v_k - v_0$은 [[linear-independence|일차독립]]이다. 함수 $c : \operatorname{ext} P \to \mathbb{R}$가 $\sum_{v} c(v) = 0$이고 $\sum_{v} c(v)\,v = 0$을 만족하면
$$
\begin{aligned}
0 &= \sum_{v \in \operatorname{ext} P} c(v)\,v - \Bigl(\sum_{v \in \operatorname{ext} P} c(v)\Bigr)v_0 \\
&= \sum_{i \in \{1, \dots, k\}} c(v_i)(v_i - v_0)
\end{aligned}
$$
이므로 $i \ge 1$에서 $c(v_i) = 0$이고, 값의 합이 $0$이므로 $c(v_0) = 0$이다. 따라서 $\operatorname{ext} P$는 기하적으로 독립이고 $P = \operatorname{conv}(\operatorname{ext} P)$는 기하적 단체이다.

거꾸로 $P = \operatorname{conv} A$이고 $A$가 기하적으로 독립인 공집합이 아닌 유한집합이면, 극점의 (5)의 (iii)에 의해 $\operatorname{ext} P = A$이고 방향공간과 차원의 (5)에 의해 $\dim P = |A| - 1 = |\operatorname{ext} P| - 1$이다.

**(2)의 증명.** 첫 문장은 방향공간과 차원의 (2)의 (ii)이다. $x \ne y$이고 $P = \operatorname{conv}\{x, y\}$이면 기하적 단체의 (3)에 의해 $\{x, y\}$는 기하적으로 독립이므로, 극점의 (5)의 (iii)과 방향공간과 차원의 (5)에 의해 $\operatorname{ext} P = \{x, y\}$이고 $\dim P = 1$이다.

거꾸로 $\dim P = 1$이라 하자. [[dimension|차원]]의 2에 의해 $\operatorname{Dir} P$에는 길이 $1$인 기저 $w$가 있다. $v_0 \in \operatorname{ext} P$를 하나 잡으면 $v \in \operatorname{ext} P$마다 $v - v_0 = s(v)w$인 실수 $s(v)$가 하나뿐이다. [[image-of-finite-set|유한집합의 상]]의 1과 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1에 의해 $s$의 값이 가장 작은 $x \in \operatorname{ext} P$와 가장 큰 $y \in \operatorname{ext} P$가 있다. $s(x) = s(y)$이면 $s$가 상수이므로 $\operatorname{ext} P$가 한 점이고 $P = \operatorname{conv}(\operatorname{ext} P)$도 한 점이 되어 $\dim P = 1$에 어긋난다. 따라서 $s(x) < s(y)$이고 $x \ne y$이다. $v \in \operatorname{ext} P$이면 $s(v) = (1 - \lambda)s(x) + \lambda s(y)$이고 $0 \le \lambda \le 1$인 $\lambda$가 있고, 이때 $v = (1 - \lambda)x + \lambda y$이므로 $v \in \operatorname{conv}\{x, y\}$이다. 볼록 껍질의 (2)의 (ii)에 의해 $P = \operatorname{conv}(\operatorname{ext} P) \subseteq \operatorname{conv}\{x, y\} \subseteq P$이다.

**(4)의 증명.** (i) $P = \operatorname{conv} S$이고 $S$가 유한집합이면 $S \ne \emptyset$이고, 볼록 껍질의 (4)를 $L$과 $b$에 차례로 쓰면 $T(P) = \operatorname{conv} T(S)$이다. 유한집합의 상의 1에 의해 $T(S)$는 유한집합이므로 $T(P)$는 다포체이다. $x, y \in P$이고 $s$가 실수이면 $s(T(x) - T(y)) = L(s(x - y))$이므로 $\operatorname{Dir} T(P) = L(\operatorname{Dir} P)$이다.

$e = \dim P$라 하고 $\operatorname{Dir} P$의 기저 $w_1, \dots, w_e$를 잡으면, [[kernel-and-range|핵과 상]]의 2에 의해 $L(\operatorname{Dir} P) = \operatorname{span}(Lw_1, \dots, Lw_e)$이고 부분공간의 차원의 4에 의해 그 차원은 $e$ 이하이다.

(ii) $T$가 단사이면 $L$도 단사이므로 [[isomorphism-and-bases|동형사상과 기저]]의 1에 의해 $Lw_1, \dots, Lw_e$는 일차독립이고, 부분공간의 차원의 4에 의해 $\dim T(P) = e$이다. 극점에 관한 식은 극점의 (8)이다.

(iii) $v_0 \in P$를 하나 잡고 $w_1, \dots, w_d$를 $\operatorname{Dir} P$의 기저라 하자. 동형사상과 기저의 5에 의해 $u$에서의 값이 $u_1w_1 + \cdots + u_dw_d$인 함수는 $\mathbb{R}^d$에서 $\operatorname{Dir} P$로의 동형사상이다. 이것을 $\mathbb{R}^n$으로 가는 사상으로 본 것을 $L'$이라 하고 $T'(u) = L'u + v_0$으로 두면 $T'$은 단사인 아핀 사상이다. $x \in P$이면 $x - v_0 \in \operatorname{Dir} P$이므로 $x = T'(u)$인 $u$가 있다. 곧 $P \subseteq T'(\mathbb{R}^d)$이다.

$S' = \{u \in \mathbb{R}^d : T'(u) \in \operatorname{ext} P\}$로 두자. $T'$은 $S'$에서 $\operatorname{ext} P$로의 전단사이므로 $S'$은 공집합이 아닌 유한집합이고, (i)에 의해 $P' = \operatorname{conv} S'$은 $T'(P') = \operatorname{conv}(\operatorname{ext} P) = P$인 다포체이다. (ii)에 의해 $\dim P' = \dim P = d$이다.

**(5)의 증명.** (1)의 (i)에 의해 $P$는 유계인 다면체이므로, 다면체의 (4)의 (i)에 의해 $P \cap Q$는 다면체이고 거리공간의 유계의 (1)의 (i)에 의해 유계이다. $P \cap Q \ne \emptyset$이면 (1)의 (i)에 의해 다포체이다. 다포체는 다면체이므로 둘째 문장은 첫 문장의 특별한 경우이다.
:::

## 예시와 반례

:::example[점으로 적기와 부등식으로 적기]
$S = \{(0, 0), (3, 0), (2, 2), (0, 2), (1, 1)\}$이고 $P = \operatorname{conv} S$라 합시다. $Q$를 $x_1 \ge 0$, $x_2 \ge 0$, $x_2 \le 2$, $2x_1 + x_2 \le 6$인 $x \in \mathbb{R}^2$ 전체의 집합이라 하면 $P = Q$입니다. 이유는 다음과 같습니다.

$Q$는 다면체이고 $0 \le x_1 \le 3$, $0 \le x_2 \le 2$이므로 유계입니다. [[extreme-points-of-a-polyhedron|다면체의 극점]]의 (3)에 의해 $Q$의 극점은 네 부등식 가운데 행이 일차독립인 둘의 등호가 정하는 점 가운데 $Q$에 드는 것입니다. 그런 짝은 다섯이고, 정하는 점은 $(0, 0)$, $(0, 2)$, $(0, 6)$, $(3, 0)$, $(2, 2)$입니다. $(0, 6)$은 $x_2 \le 2$를 어기므로 극점은 나머지 넷입니다. $(1, 1) \in Q$이므로 $\operatorname{ext} Q \subseteq S \subseteq Q$이고, 볼록 껍질을 취하면 $Q = \operatorname{conv}(\operatorname{ext} Q) \subseteq P \subseteq Q$입니다. $P$는 극점이 넷인 $2$차원 다포체이고, $(1, 1)$은 $S$에서 빼도 되는 점입니다.
:::

:::example[공간에 놓인 삼각형]
$P = \operatorname{conv}\{(1, 1, 0), (1, 3, 1), (2, 1, 5)\} \subseteq \mathbb{R}^3$이라 합시다. (3)의 (i)에 의해 $\operatorname{Dir} P = \operatorname{span}((0, 2, 1), (1, 0, 5))$이고 두 벡터는 일차독립이므로 $\dim P = 2$입니다. 단사인 아핀 사상 $T'(u) = (1 + u_2,\ 1 + 2u_1,\ u_1 + 5u_2)$는 $(0, 0)$, $(1, 0)$, $(0, 1)$을 차례로 세 점으로 옮깁니다. (4)의 (i)에 의해 $P$는 $\mathbb{R}^2$의 삼각형 $\operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$을 $T'$으로 옮긴 것입니다.
:::

:::counterexample[원판과 반평면]
원판 $C((0, 0), 1) \subseteq \mathbb{R}^2$는 콤팩트 볼록집합이지만 다포체가 아닙니다. [[extreme-point-examples|극점의 예]]의 (2)에 의해 노름이 $1$인 점이 모두 극점이므로 극점이 무한히 많고, 이것은 (1)의 (ii)에 어긋납니다. 반평면 $\{x \in \mathbb{R}^2 : x_1 \le 0\}$은 다면체이지만 유계가 아니므로 (1)의 (i)에 의해 다포체가 아닙니다.
:::

:::counterexample[단사가 아닌 아핀 사상과 극점]
$P = \operatorname{conv}\{(0, 0), (1, 1), (2, 0)\}$이고 $T : \mathbb{R}^2 \to \mathbb{R}^1$이 $x$를 첫째 값이 $x_1$인 원소로 보내는 선형사상이라 합시다. $T(P)$는 값이 $0$ 이상 $2$ 이하인 원소 전체이고 그 극점의 값은 $0$과 $2$입니다. $P$의 극점 $(1, 1)$은 극점이 아닌 점으로 옮겨지고, 차원은 $2$에서 $1$로 줄어듭니다.
:::

## 확인 질문

:::check[극점이 넷인 다포체의 차원]
$P \subseteq \mathbb{R}^5$가 극점이 꼭 넷인 다포체입니다. $\dim P$로 가능한 값은 무엇입니까?

---

$2$와 $3$입니다. (3)의 (ii)에 의해 $\dim P \le 3$이고, (2)에 의해 차원이 $0$이면 극점이 하나, $1$이면 둘입니다. 앞의 예시 '점으로 적기와 부등식으로 적기'의 다포체를 단사인 아핀 사상으로 $\mathbb{R}^5$에 옮기면 차원 $2$가 나오고, 기하적으로 독립인 네 점의 볼록 껍질에서 차원 $3$이 나옵니다.
:::

:::check[극점의 수가 차원보다 하나 많은 다포체]
$P$가 $\mathbb{R}^n$의 $n$차원 다포체이고 극점이 $n + 2$개입니다. 극점 하나를 빼고 나머지로 만든 볼록 껍질은 반드시 기하적 단체입니까?

---

아닙니다. $\mathbb{R}^3$에서 $\operatorname{conv}\{(0, 0, 0), (1, 0, 0), (0, 1, 0), (1, 1, 0), (0, 0, 1)\}$은 극점이 다섯인 $3$차원 다포체입니다. 극점 $(0, 0, 1)$을 빼면 한 평면에 든 네 점의 볼록 껍질이 남습니다. 그 극점은 넷이고 차원은 $2$이므로 (3)의 (ii)에 의해 기하적 단체가 아닙니다.
:::
