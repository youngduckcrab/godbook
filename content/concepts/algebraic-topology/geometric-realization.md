---
title: 기하적 실현
title_en: Geometric Realization
aliases: [실현, 다면체, 운반 단체, 운반 집합, 단체의 기하적 단체, 부분 복합체의 실현, geometric realization, polytope, underlying space, carrier]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 공집합이 아닌 단체 복합체 K 의 꼭짓점 v 를 표준기저 벡터 e_{v − m + 1} (m 은 가장 작은 꼭짓점)로 놓고, 단체마다 그 꼭짓점들이 펼치는 기하적 단체를 모은 합집합을 K 의 기하적 실현이라 한다. 실현이 좌표가 0 이상이고 합이 1 이며 0 이 아닌 좌표의 꼭짓점들이 K 의 단체를 이루는 점 전체라는 것, 두 단체의 기하적 단체는 공통 꼭짓점의 기하적 단체에서만 만난다는 것, 부분 복합체의 실현이 그 안에 놓인다는 것을 보인다. 빈 복합체의 실현은 공집합이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, family-of-sets, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, real-function-space, standard-basis, sum-over-a-finite-set, euclidean-metric-on-rn, metric-space-examples, topology-examples, subspace-topology, metric-subspace-topology, abstract-simplicial-complex, subcomplex-and-skeleton, geometric-simplex]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.4, Definition 4.1.6, p.53; Definition 4.1.7, p.54; Example 4.1.2 뒤 문단, p.55"
    checked: original
    note: "출처의 Definition 4.1.4 는 ℝⁿ 안의 단체 복합체를 '모든 단체의 face 가 다시 원소이고 두 단체의 교집합이 각각의 face 인 단체들의 모임'으로 정의하고, Definition 4.1.6 은 그 단체들의 합집합을 polytope 또는 underlying space 라 하며 |K| 로 쓴다. 이 항목은 추상 복합체에서 출발해 그 꼭짓점을 표준기저 벡터로 놓아 그런 모임을 직접 만들고, 두 기하적 단체의 교집합이 공통 꼭짓점의 기하적 단체라는 것은 (3)에서 증명한다. 기호 |K| 는 이 사이트에서 원소의 개수이므로 실현을 X_K 로 쓴다. Definition 4.1.7 은 |K| 의 점이 꼭짓점이거나 정확히 하나의 단체의 내부에 있다고 말하고, 그 단체의 꼭짓점에서의 양수 계수를 그 점의 무게중심 좌표 t_v 로, 나머지 꼭짓점에서는 0 으로 정한다. (2)의 (iii)은 이 '정확히 하나의 단체'를 운반 단체로 진술하고 증명하며, (1)의 (iii)에 의해 이 항목의 좌표 x_{v − m_K + 1} 이 출처의 t_v 이다. Example 4.1.2 뒤 문단(p.55)은 추상 단체 복합체의 꼭짓점이 N + 1 개이면 ℝ^N 의 원점과 N 개의 표준기저 벡터에 꼭짓점의 이름을 붙이고 단체마다 대응하는 점들로 단체를 만들어, 추상 복합체를 처음 정의한 뜻의 복합체로 나타낼 수 있다고 적는다. 출처는 이것을 두 종류의 복합체 사이의 'pairing' 이라 부른다. 이 항목은 원점을 쓰지 않고 정수 꼭짓점 v 를 e_{v − m_K + 1} 에 놓으므로, 꼭짓점 사이에 빠진 정수가 있으면 꼭짓점의 개수보다 많은 좌표를 쓴다(그 좌표는 실현에서 늘 0 이다)."
  - ref: robins-algebraic-topology
    loc: "Simplicial complexes 소절, arxiv_version.tex:340, 348–352"
    checked: original
    note: "출처는 기하적으로 독립인 k + 1 개 점의 볼록 껍질을 oriented k-simplex 라 하고(340행), 유한 추상 복합체는 충분히 큰 ℝ^m 에 넣을 수 있으며 그렇게 넣은 복합체를 geometric realization 이라 부르고(348–349행), 단체들의 합집합을 polytope 또는 polyhedron |C| 라 한다(350행). 넣는 방법은 적지 않는다. 352행은 원이 삼각형의 경계와 위상동형이어서 세 꼭짓점과 세 1-단체가 원의 삼각분할이 된다고 적는다. 예시 '삼각형의 테두리'가 같은 복합체의 실현이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.1 의 증명 문단과 표준기저 실현 문단을 원문으로, 빈 복합체 경우를 확인"
updated: 2026-12-17
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, 단체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 최댓값 $\max$와 최솟값 $\min$은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이다. $\mathbb{R}^n$, $x_k$, $e_k$, 볼록 껍질 $\operatorname{conv}$, 기하적 단체와 무게중심 좌표는 [[geometric-simplex|기하적 단체]]의 것이고, 실수의 합 $\sum_{k=1}^{n} x_k$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상([[topology-examples]]의 (4))을 준다.

**꼭짓점의 자리.** $K$가 공집합이 아닌 단체 복합체라 하자. [[abstract-simplicial-complex|단체 복합체]]의 (1)에 의해 $V(K)$는 공집합이 아닌 $\mathbb{Z}$의 유한 부분집합이므로 최솟값과 최댓값을 갖는다.
$$
\begin{aligned}
m_K &= \min V(K), \\
n_K &= \max V(K) - m_K + 1
\end{aligned}
$$
로 두면 $n_K$는 자연수이다. $m_K \le v \le \max V(K)$인 정수 $v$에 대하여 $v - m_K + 1 \in \{1, \dots, n_K\}$를 $v$의 **자리**라 하고, $v \in V(K)$이면
$$
e_{K,v} = e_{v - m_K + 1} \in \mathbb{R}^{n_K}
$$
로 둔다. 단체 $\sigma \in K$에 대하여
$$
\operatorname{conv}_K \sigma = \operatorname{conv}\{e_{K,v} : v \in \sigma\}
$$
를 $\sigma$의 **기하적 단체**라 한다.

**기하적 실현.** $K \ne \emptyset$이면 집합족 $\{\operatorname{conv}_K \sigma : \sigma \in K\}$의 합집합
$$
X_K = \bigcup_{\sigma \in K} \operatorname{conv}_K \sigma \subseteq \mathbb{R}^{n_K}
$$
에 $\mathbb{R}^{n_K}$의 [[subspace-topology|부분공간 위상]]을 준 위상공간을 $K$의 **기하적 실현**(geometric realization), 줄여서 **실현**이라 한다. [[metric-subspace-topology|거리공간의 부분공간 위상]]의 (1)에 의해 이 위상은 $X_K$에 부분공간 거리([[metric-space-examples]]의 (3))를 준 거리위상과 같다. 빈 복합체의 실현 $X_\emptyset$은 공집합 $\emptyset$에 위상 $\{\emptyset\}$을 준 공간이다. 실현을 $|K|$로 쓰지 않는다($|K|$는 $K$의 원소의 개수이다).

**운반 집합.** $K \ne \emptyset$이고 $x \in \mathbb{R}^{n_K}$이면
$$
\begin{aligned}
\operatorname{car}_K(x) = \{v \in \mathbb{Z} :{} & m_K \le v, \\
& v \le \max V(K), \\
& x_{v - m_K + 1} \ne 0\}
\end{aligned}
$$
를 $x$의 **운반 집합**(carrier)이라 한다. 곧 $x$의 $0$이 아닌 좌표의 자리를 갖는 정수 전체이다. $x \in X_K$이면 아래 (2)에 의해 $\operatorname{car}_K(x)$는 $K$의 단체이고, 이것을 $x$의 **운반 단체**라고도 한다.

**부분 복합체의 실현.** $K \ne \emptyset$이고 $L$이 $K$의 부분 복합체이면
$$
X_K(L) = \bigcup_{\sigma \in L} \operatorname{conv}_K \sigma \subseteq X_K
$$
로 둔다($L = \emptyset$이면 $X_K(\emptyset) = \emptyset$이다). 이것은 $L$의 실현 $X_L$과 다른 공간 $\mathbb{R}^{n_L}$ 안의 집합일 수 있다.

다음이 성립한다. 아래에서 $K$는 공집합이 아닌 단체 복합체이다.

1. (꼭짓점의 점과 단체의 기하적 단체)
   - (i) $v, w \in V(K)$이고 $e_{K,v} = e_{K,w}$이면 $v = w$이다.
   - (ii) $\sigma \in K$이면 $\{e_{K,v} : v \in \sigma\}$는 원소를 $|\sigma|$개 갖고 기하적으로 독립이다. 따라서 $\operatorname{conv}_K \sigma$는 차원이 $|\sigma| - 1$인 기하적 단체이고, 그 꼭짓점은 $e_{K,v}$($v \in \sigma$)이다.
   - (iii) $\sigma \in K$이면 $\operatorname{conv}_K \sigma$는 모든 $k$에서 $x_k \ge 0$이고 $\sum_{k=1}^{n_K} x_k = 1$이며 $\operatorname{car}_K(x) \subseteq \sigma$인 $x \in \mathbb{R}^{n_K}$ 전체의 집합이다. $x \in \operatorname{conv}_K \sigma$의 $e_{K,v}$($v \in \sigma$)에서의 무게중심 좌표는 $x_{v - m_K + 1}$이다.
2. (실현과 운반 단체)
   - (i) $X_K$는 모든 $k$에서 $x_k \ge 0$이고 $\sum_{k=1}^{n_K} x_k = 1$이며 $\operatorname{car}_K(x) \in K$인 $x \in \mathbb{R}^{n_K}$ 전체의 집합이다.
   - (ii) $x \in X_K$이고 $\sigma \in K$이면, $x \in \operatorname{conv}_K \sigma$인 것은 정확히 $\operatorname{car}_K(x) \subseteq \sigma$일 때이다.
   - (iii) $x \in X_K$이면 $\operatorname{car}_K(x)$는 $x \in \operatorname{conv}_K \sigma$인 $K$의 단체 $\sigma$ 가운데 가장 작은 것이다. 또 $\operatorname{car}_K(x)$는 $x \in \operatorname{conv}_K \sigma$이고 $x$의 $\operatorname{conv}_K \sigma$에서의 무게중심 좌표가 모두 양수인 $K$의 단체 $\sigma$로서 하나뿐인 것이다.
   - (iv) $v \in V(K)$이면 $e_{K,v} \in X_K$이고 $\operatorname{car}_K(e_{K,v}) = \{v\}$이다.
3. (두 단체의 기하적 단체) $\sigma, \tau \in K$라 하자. $\sigma \cap \tau \ne \emptyset$이면 $\sigma \cap \tau \in K$이고
   $$
   \begin{aligned}
   &\operatorname{conv}_K \sigma \cap \operatorname{conv}_K \tau \\
   &\quad = \operatorname{conv}_K(\sigma \cap \tau)
   \end{aligned}
   $$
   이다. $\sigma \cap \tau = \emptyset$이면 $\operatorname{conv}_K \sigma \cap \operatorname{conv}_K \tau = \emptyset$이다. 또 $\operatorname{conv}_K \tau \subseteq \operatorname{conv}_K \sigma$인 것은 정확히 $\tau \subseteq \sigma$일 때이고, 특히 $\operatorname{conv}_K \sigma = \operatorname{conv}_K \tau$이면 $\sigma = \tau$이다.
4. (부분 복합체) $L$, $L_1$, $L_2$가 $K$의 부분 복합체라 하자.
   - (i) $X_K(L)$은 $\operatorname{car}_K(x) \in L$인 $x \in X_K$ 전체의 집합이다. $X_K(K) = X_K$이다.
   - (ii) $L_1 \subseteq L_2$이면 $X_K(L_1) \subseteq X_K(L_2)$이다. 또 $X_K(L_1 \cup L_2) = X_K(L_1) \cup X_K(L_2)$이고 $X_K(L_1 \cap L_2) = X_K(L_1) \cap X_K(L_2)$이다.
   - (iii) $\sigma \in K$이고 $L$이 $\{\sigma\}$가 생성하는 부분 복합체이면 $X_K(L) = \operatorname{conv}_K \sigma$이다. 특히 $K$가 $\{\sigma\}$가 생성하는 단체 복합체이면 $X_K = \operatorname{conv}_K \sigma$이다.
:::

:::english
Simplicial complexes, vertex sets $V(K)$ and simplices are as in the entry on simplicial complexes, and subcomplexes are as in the entry on subcomplexes and skeleta. The maximum $\max$ and minimum $\min$ are as in the entry on the maximum and minimum of a finite set. $\mathbb{R}^n$, $x_k$, $e_k$, the convex hull $\operatorname{conv}$, geometric simplices and barycentric coordinates are as in the entry on geometric simplices, and the real sum $\sum_{k=1}^{n} x_k$ is as in the entry on sums over a finite set. $\mathbb{R}^n$ carries the euclidean metric and its metric topology.

**Positions of vertices.** Let $K$ be a nonempty simplicial complex. By (1) of the entry on simplicial complexes, $V(K)$ is a nonempty finite subset of $\mathbb{Z}$, so it has a minimum and a maximum. Put
$$
\begin{aligned}
m_K &= \min V(K), \\
n_K &= \max V(K) - m_K + 1;
\end{aligned}
$$
then $n_K$ is a natural number. For an integer $v$ with $m_K \le v \le \max V(K)$, the number $v - m_K + 1 \in \{1, \dots, n_K\}$ is called the **position** of $v$, and for $v \in V(K)$ we put
$$
e_{K,v} = e_{v - m_K + 1} \in \mathbb{R}^{n_K}.
$$
For a simplex $\sigma \in K$,
$$
\operatorname{conv}_K \sigma = \operatorname{conv}\{e_{K,v} : v \in \sigma\}
$$
is called the **geometric simplex** of $\sigma$.

**Geometric realization.** If $K \ne \emptyset$, the union of the family $\{\operatorname{conv}_K \sigma : \sigma \in K\}$,
$$
X_K = \bigcup_{\sigma \in K} \operatorname{conv}_K \sigma \subseteq \mathbb{R}^{n_K},
$$
equipped with the subspace topology of $\mathbb{R}^{n_K}$, is called the **geometric realization** of $K$, or the **realization** for short. By (1) of the entry on the subspace topology of a metric space, this topology equals the metric topology of the subspace metric on $X_K$. The realization $X_\emptyset$ of the empty complex is the empty set $\emptyset$ with the topology $\{\emptyset\}$. We do not write the realization as $|K|$ ($|K|$ is the number of elements of $K$).

**Carrier.** If $K \ne \emptyset$ and $x \in \mathbb{R}^{n_K}$,
$$
\begin{aligned}
\operatorname{car}_K(x) = \{v \in \mathbb{Z} :{} & m_K \le v, \\
& v \le \max V(K), \\
& x_{v - m_K + 1} \ne 0\}
\end{aligned}
$$
is called the **carrier** of $x$; it is the set of integers whose position is the position of a nonzero coordinate of $x$. If $x \in X_K$, then by (2) below $\operatorname{car}_K(x)$ is a simplex of $K$, also called the **carrier simplex** of $x$.

**Realization of a subcomplex.** If $K \ne \emptyset$ and $L$ is a subcomplex of $K$, put
$$
X_K(L) = \bigcup_{\sigma \in L} \operatorname{conv}_K \sigma \subseteq X_K
$$
($X_K(\emptyset) = \emptyset$ when $L = \emptyset$). This may be a set in a different space from the space $\mathbb{R}^{n_L}$ containing the realization $X_L$ of $L$.

The following hold, where $K$ is a nonempty simplicial complex.

1. (Vertex points and geometric simplices of simplices)
   - (i) If $v, w \in V(K)$ and $e_{K,v} = e_{K,w}$, then $v = w$.
   - (ii) If $\sigma \in K$, then $\{e_{K,v} : v \in \sigma\}$ has $|\sigma|$ elements and is geometrically independent. Hence $\operatorname{conv}_K \sigma$ is a geometric simplex of dimension $|\sigma| - 1$ with vertices $e_{K,v}$ ($v \in \sigma$).
   - (iii) If $\sigma \in K$, then $\operatorname{conv}_K \sigma$ is the set of all $x \in \mathbb{R}^{n_K}$ with $x_k \ge 0$ for all $k$, $\sum_{k=1}^{n_K} x_k = 1$ and $\operatorname{car}_K(x) \subseteq \sigma$. The barycentric coordinate of $x \in \operatorname{conv}_K \sigma$ at $e_{K,v}$ ($v \in \sigma$) is $x_{v - m_K + 1}$.
2. (Realizations and carriers)
   - (i) $X_K$ is the set of all $x \in \mathbb{R}^{n_K}$ with $x_k \ge 0$ for all $k$, $\sum_{k=1}^{n_K} x_k = 1$ and $\operatorname{car}_K(x) \in K$.
   - (ii) If $x \in X_K$ and $\sigma \in K$, then $x \in \operatorname{conv}_K \sigma$ exactly when $\operatorname{car}_K(x) \subseteq \sigma$.
   - (iii) If $x \in X_K$, then $\operatorname{car}_K(x)$ is the smallest simplex $\sigma$ of $K$ with $x \in \operatorname{conv}_K \sigma$. Moreover, $\operatorname{car}_K(x)$ is the only simplex $\sigma$ of $K$ such that $x \in \operatorname{conv}_K \sigma$ and all barycentric coordinates of $x$ in $\operatorname{conv}_K \sigma$ are positive.
   - (iv) If $v \in V(K)$, then $e_{K,v} \in X_K$ and $\operatorname{car}_K(e_{K,v}) = \{v\}$.
3. (Geometric simplices of two simplices) Let $\sigma, \tau \in K$. If $\sigma \cap \tau \ne \emptyset$, then $\sigma \cap \tau \in K$ and
   $$
   \begin{aligned}
   &\operatorname{conv}_K \sigma \cap \operatorname{conv}_K \tau \\
   &\quad = \operatorname{conv}_K(\sigma \cap \tau).
   \end{aligned}
   $$
   If $\sigma \cap \tau = \emptyset$, then $\operatorname{conv}_K \sigma \cap \operatorname{conv}_K \tau = \emptyset$. Moreover $\operatorname{conv}_K \tau \subseteq \operatorname{conv}_K \sigma$ exactly when $\tau \subseteq \sigma$; in particular $\operatorname{conv}_K \sigma = \operatorname{conv}_K \tau$ implies $\sigma = \tau$.
4. (Subcomplexes) Let $L$, $L_1$, $L_2$ be subcomplexes of $K$.
   - (i) $X_K(L)$ is the set of all $x \in X_K$ with $\operatorname{car}_K(x) \in L$, and $X_K(K) = X_K$.
   - (ii) If $L_1 \subseteq L_2$, then $X_K(L_1) \subseteq X_K(L_2)$. Moreover $X_K(L_1 \cup L_2) = X_K(L_1) \cup X_K(L_2)$ and $X_K(L_1 \cap L_2) = X_K(L_1) \cap X_K(L_2)$.
   - (iii) If $\sigma \in K$ and $L$ is the subcomplex generated by $\{\sigma\}$, then $X_K(L) = \operatorname{conv}_K \sigma$. In particular, if $K$ is the simplicial complex generated by $\{\sigma\}$, then $X_K = \operatorname{conv}_K \sigma$.
:::

## 직관

단체 복합체는 "어느 꼭짓점들이 한 조각을 이루는가"의 목록일 뿐이어서 그 자체로는 점도 거리도 없습니다. 실현은 이 목록대로 실제 도형을 조립합니다. 꼭짓점마다 좌표축 하나를 주어 꼭짓점 $v$를 그 축의 단위벡터 $e_{K,v}$에 놓고, 단체 $\sigma$마다 그 꼭짓점들이 펼치는 기하적 단체를 채운 뒤 모두 합칩니다. 꼭짓점이 정수이므로 가장 작은 꼭짓점 $m_K$를 첫째 축에 두고 $v$를 $v - m_K + 1$번째 축에 두면 꼭짓점이 음수여도 자리가 정해집니다. 꼭짓점 사이에 빠진 정수가 있으면 그 축은 쓰이지 않고 실현에서 그 좌표는 늘 $0$입니다.

축이 모두 서로 다르므로 어느 꼭짓점들을 골라도 기하적으로 독립이고, 그래서 조각들이 서로 엉뚱하게 겹치지 않습니다. 점 $x$의 좌표가 곧 무게중심 좌표여서, $x$가 어느 조각에 있는지는 $0$이 아닌 좌표의 자리, 곧 운반 단체 $\operatorname{car}_K(x)$를 보면 바로 압니다((2)). 두 조각은 공통 꼭짓점이 펼치는 조각에서만 만나고, 공통 꼭짓점이 없으면 만나지 않습니다((3)). 기하적 단체들을 모아 직접 복합체를 정의할 때는 이것을 조건으로 요구하지만(출처 메모 참고), 이 항목에서는 증명할 사실이 됩니다.

이 방법은 꼭짓점의 개수만큼(또는 그보다 많은) 차원을 써서 낭비가 큽니다. 삼각형 하나도 $\mathbb{R}^3$ 안에 놓입니다. 대신 모든 복합체에 같은 규칙이 통하고, 실현의 점을 좌표의 조건 하나로 적을 수 있습니다((2)의 (i)).

## 증명

:::idea
모든 것은 [[geometric-simplex|기하적 단체]]의 (4)의 (ii), 곧 "표준기저의 점들이 펼치는 단체는 좌표가 $0$ 이상이고 합이 $1$이며 지정된 자리 밖에서 $0$인 점 전체"를 꼭짓점의 자리로 옮겨 적는 것이다. 운반 집합은 그 "지정된 자리"를 꼭짓점의 이름으로 다시 쓴 것이다.
:::

:::hint
(1)의 (iii)에서 $S = \{v - m_K + 1 : v \in \sigma\}$로 두면 $\{e_{K,v} : v \in \sigma\} = E_S$이고, "$S$ 밖의 자리에서 $x_k = 0$"이 "$\operatorname{car}_K(x) \subseteq \sigma$"와 같습니다. 자리 $k$를 갖는 정수는 $k + m_K - 1$ 하나뿐입니다.
:::

:::proof
$K \ne \emptyset$이라 하고 $M = \max V(K)$, $m = m_K$, $n = n_K$로 줄여 쓴다. [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $V(K)$의 모든 원소 $v$는 $m \le v \le M$이고 $m \le M$이므로 $n = M - m + 1 \ge 1$이다. $m \le v \le M$인 정수 $v$를 자리 $v - m + 1$로 보내는 함수는 $\{v \in \mathbb{Z} : m \le v \le M\}$에서 $\{1, \dots, n\}$으로의 전단사이고, 역함수는 $k$를 $k + m - 1$로 보낸다. 따라서 $v \in V(K)$의 자리는 $\{1, \dots, n\}$에 들어 $e_{K,v}$가 정해진다.

**(1)의 증명.** (i) $e_{K,v} = e_{K,w}$이면 [[geometric-simplex|기하적 단체]]의 (4)의 (i)에 의해 $v - m + 1 = w - m + 1$이므로 $v = w$이다.

(ii), (iii) $\sigma \in K$이면 $\sigma \subseteq V(K)$이고 $\sigma \ne \emptyset$이다. $S = \{v - m + 1 : v \in \sigma\}$로 두면 $S$는 $\{1, \dots, n\}$의 공집합이 아닌 부분집합이고, 위의 전단사에 의해 $\sigma$와 $S$ 사이에 전단사가 있어 $|S| = |\sigma|$이며, $\{e_{K,v} : v \in \sigma\} = \{e_k : k \in S\} = E_S$이다. [[geometric-simplex|기하적 단체]]의 (4)의 (i)에 의해 $E_S$는 원소를 $|S| = |\sigma|$개 갖고 기하적으로 독립이므로 (ii)가 성립한다.

(iii)을 위해 $x \in \mathbb{R}^n$에 대하여 "$S$에 들지 않는 모든 $k$에서 $x_k = 0$"(가)와 "$\operatorname{car}_K(x) \subseteq \sigma$"(나)가 같은 말임을 보인다. (가)를 가정하고 $v \in \operatorname{car}_K(x)$라 하면 $k = v - m + 1$에서 $x_k \ne 0$이므로 $k \in S$이고, $k = w - m + 1$인 $w \in \sigma$가 있어 전단사의 단사성에 의해 $v = w \in \sigma$이다. (나)를 가정하고 $k \in \{1, \dots, n\}$이 $S$에 들지 않는다고 하자. $x_k \ne 0$이면 $v = k + m - 1$은 $m \le v \le M$이고 자리가 $k$이므로 $v \in \operatorname{car}_K(x) \subseteq \sigma$이고, 그러면 $k = v - m + 1 \in S$가 되어 어긋난다. 따라서 $x_k = 0$이다. 이제 [[geometric-simplex|기하적 단체]]의 (4)의 (ii)가 그대로 (iii)이 된다. 무게중심 좌표는 그 항목에서 $e_k$($k \in S$)에서의 좌표가 $x_k$라는 것을 $k = v - m + 1$로 옮긴 것이다.

**(2)의 증명.** 먼저 "(다) $x_k \ge 0$($1 \le k \le n$)이고 $\sum_{k=1}^{n} x_k = 1$이면 $\operatorname{car}_K(x) \ne \emptyset$"을 본다. $\operatorname{car}_K(x) = \emptyset$이면 위의 전단사에 의해 모든 $k$에서 $x_k = 0$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 그 합이 $0 \ne 1$이기 때문이다.

(i) $x \in X_K$이면 $x \in \operatorname{conv}_K \sigma$인 $\sigma \in K$가 있고, (1)의 (iii)에 의해 $x$의 좌표는 $0$ 이상이고 합이 $1$이며 $\operatorname{car}_K(x) \subseteq \sigma$이다. (다)에 의해 $\operatorname{car}_K(x)$는 $\sigma$의 공집합이 아닌 부분집합이므로 [[abstract-simplicial-complex|단체 복합체]]의 조건 (ii)에 의해 $\operatorname{car}_K(x) \in K$이다. 거꾸로 $x$가 세 조건을 만족하면 $\tau = \operatorname{car}_K(x) \in K$에 대하여 (1)의 (iii)에 의해 $x \in \operatorname{conv}_K \tau \subseteq X_K$이다.

(ii) $x \in X_K$이면 (i)에 의해 좌표의 두 조건이 성립하므로, (1)의 (iii)에 의해 $x \in \operatorname{conv}_K \sigma$인 것은 정확히 $\operatorname{car}_K(x) \subseteq \sigma$일 때이다.

(iii) $x \in X_K$이고 $\tau = \operatorname{car}_K(x)$라 하자. (i)에 의해 $\tau \in K$이고, (ii)에 의해 $x \in \operatorname{conv}_K \tau$이며, $x \in \operatorname{conv}_K \sigma$인 모든 $\sigma \in K$에서 $\tau \subseteq \sigma$이다. 따라서 $\tau$가 가장 작다. $x$의 $\operatorname{conv}_K \tau$에서의 무게중심 좌표는 (1)의 (iii)에 의해 $v \in \tau$에서 $x_{v - m + 1}$이고, $v \in \tau = \operatorname{car}_K(x)$이므로 이 값은 $0$이 아니며 $0$ 이상이므로 양수이다. 거꾸로 $\sigma \in K$이고 $x \in \operatorname{conv}_K \sigma$이며 좌표가 모두 양수이면, (ii)에 의해 $\tau \subseteq \sigma$이고, $v \in \sigma$마다 $x_{v - m + 1} > 0$이므로 $v \in \tau$이다. 따라서 $\sigma = \tau$이다.

(iv) $v \in V(K)$이면 $\{v\} \in K$이고, [[geometric-simplex|기하적 단체]]의 (1)의 (iii)에 의해 $\operatorname{conv}_K \{v\} = \{e_{K,v}\}$이므로 $e_{K,v} \in X_K$이다. $e_{K,v}$의 좌표는 $v$의 자리에서만 $0$이 아니므로 위의 전단사에 의해 $\operatorname{car}_K(e_{K,v}) = \{v\}$이다.

**(3)의 증명.** $\sigma \cap \tau \ne \emptyset$이면 $\sigma \cap \tau$는 $\sigma$의 공집합이 아닌 부분집합이므로 $K$의 단체이다. $x \in \operatorname{conv}_K \sigma \cap \operatorname{conv}_K \tau$이면 $x \in X_K$이고 (2)의 (ii)에 의해 $\operatorname{car}_K(x) \subseteq \sigma \cap \tau$인데, (2)의 (i)과 (다)에 의해 $\operatorname{car}_K(x) \ne \emptyset$이다. 따라서 $\sigma \cap \tau = \emptyset$이면 그런 $x$는 없고, $\sigma \cap \tau \ne \emptyset$이면 (2)의 (ii)에 의해 $x \in \operatorname{conv}_K(\sigma \cap \tau)$이다. 거꾸로 $x \in \operatorname{conv}_K(\sigma \cap \tau)$이면 (1)의 (iii)에 의해 좌표의 두 조건과 $\operatorname{car}_K(x) \subseteq \sigma \cap \tau$가 성립하므로, 같은 (iii)에 의해 $x$는 $\operatorname{conv}_K \sigma$와 $\operatorname{conv}_K \tau$에 든다.

$\tau \subseteq \sigma$이면 위와 같이 (1)의 (iii)에 의해 $\operatorname{conv}_K \tau \subseteq \operatorname{conv}_K \sigma$이다. 거꾸로 $\operatorname{conv}_K \tau \subseteq \operatorname{conv}_K \sigma$이고 $v \in \tau$이면, (2)의 (iv)와 (1)의 (iii)에 의해 $e_{K,v} \in \operatorname{conv}_K \tau \subseteq \operatorname{conv}_K \sigma$이고, (2)의 (ii)에 의해 $\{v\} = \operatorname{car}_K(e_{K,v}) \subseteq \sigma$이다. 따라서 $\tau \subseteq \sigma$이다. 두 기하적 단체가 같으면 양쪽 포함에서 $\sigma = \tau$이다.

**(4)의 증명.** (i) $x \in X_K(L)$이면 $x \in \operatorname{conv}_K \sigma$인 $\sigma \in L$이 있고, (2)의 (ii)에 의해 $\operatorname{car}_K(x)$는 $\sigma$의 부분집합이며 (2)의 (i)에 의해 공집합이 아닌 $K$의 단체이므로, [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (i)에 의해 $\operatorname{car}_K(x) \in L$이다. 거꾸로 $x \in X_K$이고 $\operatorname{car}_K(x) \in L$이면 (2)의 (ii)에 의해 $x \in \operatorname{conv}_K \operatorname{car}_K(x) \subseteq X_K(L)$이다. $X_K(K) = X_K$는 두 정의가 같은 집합족의 합집합이기 때문이다.

(ii) 첫 문장은 합집합의 정의에서 나온다. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (2)에 의해 $L_1 \cup L_2$와 $L_1 \cap L_2$는 $K$의 부분 복합체이다. (i)에 의해 $x \in X_K$가 $X_K(L_1 \cup L_2)$에 드는 것은 정확히 $\operatorname{car}_K(x) \in L_1 \cup L_2$, 곧 $\operatorname{car}_K(x) \in L_1$이거나 $\operatorname{car}_K(x) \in L_2$일 때이고, 이것은 $x \in X_K(L_1) \cup X_K(L_2)$와 같다. 교집합도 같다.

(iii) $L$은 $\sigma$의 공집합이 아닌 부분집합 전체이다. $\tau \in L$이면 $\tau \subseteq \sigma$이므로 (3)에 의해 $\operatorname{conv}_K \tau \subseteq \operatorname{conv}_K \sigma$이고, $\sigma \in L$이다. 따라서 $X_K(L) = \operatorname{conv}_K \sigma$이다. $K$가 $\{\sigma\}$가 생성하는 복합체이면 $L = K$이고 (i)에 의해 $X_K = X_K(K) = \operatorname{conv}_K \sigma$이다.
:::

## 예시와 반례

:::example[삼각형의 테두리]
$\{0, 1, 2\}$의 공집합이 아니고 $\{0, 1, 2\}$와 다른 부분집합 여섯 개로 이루어진 복합체를 $K$라 합시다. $m_K = 0$, $n_K = 3$이고 $e_{K,v} = e_{v+1}$입니다. (2)의 (i)에 의해 $X_K$는 $\mathbb{R}^3$에서 좌표가 $0$ 이상이고 합이 $1$이며 $\operatorname{car}_K(x) \in K$, 곧 $\operatorname{car}_K(x) \ne \{0, 1, 2\}$인 점, 다시 말해 좌표 가운데 $0$인 것이 하나 이상 있는 점 전체입니다. 이것은 $\operatorname{conv}\{e_1, e_2, e_3\}$의 세 변의 합집합입니다. 점 $(1/2, 0, 1/2)$의 운반 단체는 $\{0, 2\}$이고 이 점은 변 $\operatorname{conv}_K\{0, 2\}$ 위에 있습니다. 변 $\operatorname{conv}_K\{0, 1\}$과 $\operatorname{conv}_K\{1, 2\}$는 (3)에 의해 $\operatorname{conv}_K\{1\} = \{e_2\}$에서 만납니다.
:::

:::example[꼭짓점 사이에 빈 정수가 있는 선분]
$K = \{\{2\}, \{5\}, \{2, 5\}\}$이면 $m_K = 2$, $n_K = 5 - 2 + 1 = 4$이고, $e_{K,2} = e_1$, $e_{K,5} = e_4$입니다. (4)의 (iii)에 의해 $X_K = \operatorname{conv}_K\{2, 5\}$이고, 이것은 $0 \le \tau \le 1$인 $\tau$로 $(1 - \tau, 0, 0, \tau)$의 꼴인 $\mathbb{R}^4$의 점 전체입니다. 둘째와 셋째 좌표의 자리에 해당하는 정수 $3$, $4$는 꼭짓점이 아니어서 그 좌표는 실현에서 늘 $0$입니다.
:::

:::example[음수 꼭짓점과 떨어진 두 점]
$K = \{\{-1\}, \{1\}\}$이면 $m_K = -1$, $n_K = 3$이고 $e_{K,-1} = e_1$, $e_{K,1} = e_3$입니다. $X_K = \{e_1, e_3\}$은 두 점이고, 두 단체가 공통 꼭짓점을 갖지 않으므로 (3)에 의해 $\operatorname{conv}_K\{-1\}$과 $\operatorname{conv}_K\{1\}$은 만나지 않습니다.
:::

:::counterexample[삼각형 테두리의 실현에 들지 않는 점]
첫 예시의 $K$에서 점 $x = (1/3, 1/3, 1/3)$은 좌표가 $0$ 이상이고 합이 $1$이지만 $\operatorname{car}_K(x) = \{0, 1, 2\} \notin K$이므로 $x \notin X_K$입니다. 좌표의 두 조건만으로는 실현이 정해지지 않고, 운반 집합이 $K$의 단체여야 한다는 조건이 테두리와 속이 찬 삼각형을 구별합니다.
:::

## 확인 질문

:::check[꼭짓점 하나인 복합체]
$v$가 정수이고 $K = \{\{v\}\}$일 때 $n_K$와 $X_K$는 무엇입니까?

---

$m_K = v = \max V(K)$이므로 $n_K = 1$이고 $e_{K,v} = e_1 \in \mathbb{R}^1$입니다. (2)의 (iv)와 (4)의 (iii)에 의해 $X_K = \operatorname{conv}_K\{v\} = \{e_1\}$, 곧 $1$에서의 값이 $1$인 $\mathbb{R}^1$의 원소 하나로 이루어진 집합입니다.
:::

:::check[운반 집합과 운반 단체]
$K$가 첫 예시의 삼각형의 테두리일 때, $\mathbb{R}^3$의 점 $y = (1/2, 1/2, 1/2)$의 운반 집합은 무엇이고 $y$는 $X_K$에 듭니까?

---

세 좌표가 모두 $0$이 아니므로 $\operatorname{car}_K(y) = \{0, 1, 2\}$입니다. 이것은 $K$의 단체가 아니고, 좌표의 합도 $3/2 \ne 1$이므로 $y \notin X_K$입니다. 운반 집합은 $\mathbb{R}^{n_K}$의 모든 점에 정해지지만 $K$의 단체가 되는 것은 $X_K$의 점에서뿐입니다.
:::

:::check[부분 복합체의 실현]
첫 예시의 $K$에서 $L = \{\{0\}, \{1\}, \{0, 1\}\}$일 때 $X_K(L)$과 $X_L$은 같은 집합입니까?

---

$X_K(L) = \operatorname{conv}_K\{0, 1\} = \operatorname{conv}\{e_1, e_2\}$는 $\mathbb{R}^3$의 부분집합이고, $L$에서는 $m_L = 0$, $n_L = 2$이므로 $X_L = \operatorname{conv}\{e_1, e_2\}$는 $\mathbb{R}^2$의 부분집합입니다. $\mathbb{R}^3$과 $\mathbb{R}^2$는 서로 다른 함수의 집합이므로 두 집합은 같지 않습니다. 둘을 잇는 것은 다음 항목들이 다루는 사상입니다.
:::
