---
title: 방향이 있는 다양체
title_en: "Oriented Manifolds"
aliases: ["다양체의 방향", "방향을 줄 수 있는 다양체", "연속 틀", "가향 다양체", "orientable manifold", "orientation of a manifold", "continuous frame"]
kind: definition
field: low-dimensional-topology
msc: ["57R15", "58A05"]
level: undergrad
summary: "점마다 접공간의 방향을 정하되 근방마다 연속으로 변하는 양의 기저가 있게 한 것을 다양체의 방향이라 한다. 연결인 다양체의 방향은 없거나 정확히 두 개이고, 초곡면의 방향은 연속인 단위 법벡터장과 같다. 곱과 정칙값의 역상의 방향, 사상의 미분의 부호를 다룬다."
requires: [manifold-with-boundary, orientation-of-a-vector-space, smooth-manifold-in-rn, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, preimage-in-a-manifold-with-boundary, components-of-a-manifold, locally-constant-function, connected-space, connected-component, continuous-map, continuity-of-maps-into-rn, matrix-space-metric, smooth-map-on-a-subset, rn-identifications-and-concatenation, positive-definite-matrix, subspace-topology, standard-inner-product, unit-sphere-in-rn, smooth-manifold-examples, orthogonal-complement, dimension-of-subspace]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "2.9절, Proposition 2.16, Proposition 2.18, Lemma 2.19 와 그 앞뒤 (p.58–60); Remark 2.20 (p.61); 2.10절 (p.62), p.63–64; 대척 사상 (p.219); 초곡면의 방향 (p.245)"
    checked: original
    note: "출처는 행렬식 다발로 방향을 줄 수 있음을 정하고, 좌표 변환의 행렬식이 모두 양수인 좌표계의 모임으로도 말한다. 방향을 접공간의 방향의 'locally coherent' 한 장으로 볼 수 있다고 한다(p.60). 이 항목은 이 뜻을 연속인 틀로 적는다. 그러면 1차원 다양체의 경계점에서 매개화를 뒤집어야 하는 일이 생기지 않는다. p.63–64 는 f 와 경계로의 제한의 미분이 모두 전사일 때 역상의 방향을 정한다. 역상의 접공간의 기저를 앞에, 과녁의 기저를 끌어올린 것을 뒤에 놓는 규칙이고 (7)의 규칙과 같다. 이 규칙에 맞는 좌표계의 모임을 만들어 마무리하는 일은 독자에게 맡긴다. 연결 성분마다 따져도 된다는 것과 연결이면 방향이 둘이라는 것(p.59–60)은 (3)의 (iii)과 (ii)에 해당한다. p.245 는 법벡터를 앞에 놓는 (6)의 규칙으로 초곡면의 방향과 단위 법벡터장을 맞춘다. 예시 '구면과 대척 사상'의 사상은 p.219 에서 차수를 셈하는 대척 사상과 같다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Definition 2.6.1 과 그 뒤 (p.29–30)"
    checked: original
    note: "출처는 방향을 접공간의 방향을 매끄럽게 고른 것으로 정하고, 0차원에서는 부호 + 또는 − 로 한다. 부분다양체와 법다발, 역상의 방향을 벡터공간의 방향의 규칙으로 준다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, F Normal vector and orientation, p.88–89, first-order.tex:311–361"
    checked: original
    note: "출처는 공간 안의 곡면의 방향을 연속인 단위 법벡터장을 고르는 것으로 정하고, 방향을 줄 수 있는 곡면의 방향이 ν 와 −ν 둘이라고 적는다. 이 항목은 방향을 접공간의 방향으로 정하고, (6)에서 두 뜻이 같다는 것을 보인다."
  - ref: martelli-geometric-topology
    loc: "1.1.1 Differentiable manifolds, Definition 1.1.4, p.9"
    checked: original
    note: "좌표 변환의 미분의 행렬식이 모두 양수인 좌표계의 모임을 갖춘 다양체를 방향이 있는 다양체라 한다. (2)의 (iii)은 접공간의 방향을 매개화로 판정하는 것으로, 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체 $M$, 경계 $\operatorname{bdry} M$, 접공간 $T_pM$, 미분 $d_pf$, 늘린 매개화는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, $\operatorname{bdry} M = \emptyset$이면 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것과 같다. 벡터공간의 방향 $o$와 반대 방향 $-o$, 양의 기저, 표준 방향, 동형사상의 부호 $\operatorname{sgn}$, 핵의 방향, 직합의 방향은 [[orientation-of-a-vector-space|벡터공간의 방향]]의 것이다. $N$, $N'$은 자연수, $m$, $n$은 $0$ 이상인 정수이고 $M \subseteq \mathbb{R}^N$은 경계가 있는 $m$차원 다양체이다.

**연속 틀.** $m \ge 1$이고 $X$가 위상공간이며 $c : X \to M$이 연속이라 하자. 연속함수 $w_1, \dots, w_m : X \to \mathbb{R}^N$이 있어 모든 $x \in X$에서 $w(x) = (w_1(x), \dots, w_m(x))$가 $T_{c(x)}M$의 기저이면, $w$를 $c$를 따르는 **연속 틀**(continuous frame)이라 한다. $X \subseteq M$이고 $c(x) = x$이면 $X$ 위의 연속 틀이라 한다.

**다양체의 방향.** $M$의 점 $p$마다 $T_pM$의 방향 $o_p$를 주는 함수 $o$가 $M$의 **방향**(orientation)이라는 것은 정확히, $m = 0$이거나 다음이 성립할 때이다: 모든 $p \in M$에 대하여 $p$를 품고 $M$에서 열린집합인 $U$와 $U$ 위의 연속 틀 $w$가 있어, 모든 $x \in U$에서 $w(x)$가 $o_x$의 양의 기저이다. 방향 $o$를 하나 정한 $M$을 **방향이 있는 다양체**(oriented manifold)라 하고, $M$의 방향이 있으면 $M$에 **방향을 줄 수 있다**(orientable)고 한다. $m = 0$이면 방향은 점마다 $1$이나 $-1$을 주는 함수이고 아무 함수나 된다. $p$에서의 값이 $-o_p$인 함수를 $-o$로 쓴다.

다음이 성립한다.

1. (연속 틀과 방향) $m \ge 1$이라 하자.
   - (i) 모든 $p \in M$에 대하여, $p$를 품고 $M$에서 열린집합인 어떤 $U$ 위에 연속 틀이 있다.
   - (ii) $o$가 $M$의 방향이고 $w$가 연속함수 $c : X \to M$을 따르는 연속 틀이면, $w(x)$가 $o_{c(x)}$의 양의 기저인 $x$ 전체의 집합과 음의 기저인 $x$ 전체의 집합은 $X$에서 열린집합이다. 따라서 $X$가 [[connected-space|연결공간]]이면 $w(x)$는 모든 $x \in X$에서 양의 기저이거나 모든 $x \in X$에서 음의 기저이다.
2. (매개화로) $m \ge 1$이고 $M$에 방향이 있다고 하자.
   - (i) $\psi : U \to \mathbb{R}^N$이 다양체 $M - \operatorname{bdry} M$의 $m$차원 [[local-parametrization-of-a-manifold|국소 매개화]]이고 $U$가 연결이면, $(D\psi(u)e_1, \dots, D\psi(u)e_m)$은 모든 $u \in U$에서 $T_{\psi(u)}M$의 양의 기저이거나 모든 $u \in U$에서 음의 기저이다. 앞의 경우 $\psi$가 **방향을 지킨다**고 하고 뒤의 경우 **방향을 뒤집는다**고 한다. $p \in M - \operatorname{bdry} M$이고 $O \subseteq \mathbb{R}^N$이 $p$를 품는 열린집합이면, $\psi(0_{\mathbb{R}^m}) = p$이고 상이 $O$에 포함되며 방향을 지키는 국소 매개화 $\psi : B(0_{\mathbb{R}^m}, 1) \to \mathbb{R}^N$이 있다.
   - (ii) $m \ge 2$이고 $p \in \operatorname{bdry} M$이면, $\psi(u) \in M$인 모든 $u$에서 $(D\psi(u)e_1, \dots, D\psi(u)e_m)$이 양의 기저인 $p$ 근방의 늘린 매개화 $\psi$가 있다. $m = 1$이고 $p \in \operatorname{bdry} M$이면 $p$ 근방의 모든 늘린 매개화 $\psi$에서 $D\psi(0)e_1$은 안쪽 벡터이므로, 이 벡터가 양의 기저인지 음의 기저인지는 $\psi$를 바꾸어도 달라지지 않는다.
   - (iii) 거꾸로 $\operatorname{bdry} M = \emptyset$이고 $o$가 $M$의 점마다 접공간의 방향을 주는 함수이며, 모든 $p \in M$에 대하여 $p$ 근방의 국소 매개화 $\psi : U \to \mathbb{R}^N$으로서 모든 $u \in U$에서 $(D\psi(u)e_1, \dots, D\psi(u)e_m)$이 양의 기저인 것이 있으면 $o$는 $M$의 방향이다.
3. (방향의 개수)
   - (i) $o$가 $M$의 방향이면 $-o$도 $M$의 방향이다. $M'$이 $M$에서 열린집합이면 $o$를 $M'$으로 제한한 것은 $M'$의 방향이다.
   - (ii) $M$이 연결이고 $M$의 두 방향 $o$, $o'$이 한 점에서 같으면 $o = o'$이다. 따라서 $M$이 공집합이 아니고 연결이면 $M$의 방향은 없거나 정확히 두 개이고, $o$가 하나이면 다른 하나는 $-o$이다.
   - (iii) $M$의 점마다 접공간의 방향을 주는 함수 $o$가 $M$의 방향인 것은 정확히, $M$의 모든 [[connected-component|연결 성분]] $C$에서 $o$를 $C$로 제한한 것이 $C$의 방향일 때이다.
4. (가장 큰 차원) $m = N$이면 모든 $p \in M$에서 $T_pM = \mathbb{R}^m$이고, 모든 점에서 $\mathbb{R}^m$의 표준 방향을 주는 함수는 $M$의 방향이다. 이것을 $M$의 **표준 방향**이라 한다.
5. (곱의 방향) $L \subseteq \mathbb{R}^{N'}$이 $\ell$차원 다양체이고 $\operatorname{bdry} M = \emptyset$이며 $o$, $o'$이 $M$, $L$의 방향이라 하자. $m, \ell \ge 1$이면 곱 $M \frown L$의 방향 $o \frown o'$이 정확히 하나 있어, $(v_1, \dots, v_m)$이 $T_pM$의 양의 기저이고 $(w_1, \dots, w_\ell)$이 $T_qL$의 양의 기저이면
   $$
   \begin{aligned}
   &(v_1 \frown 0, \dots, v_m \frown 0, \\
   &\quad 0 \frown w_1, \dots, 0 \frown w_\ell)
   \end{aligned}
   $$
   이 $T_{p \frown q}(M \frown L)$의 양의 기저이다. $m$이나 $\ell$이 $0$이면 이 열에서 그 쪽의 벡터는 없고, 그 쪽의 방향인 수가 $-1$이면 열이 정하는 방향의 반대 방향을 준다. $m = \ell = 0$이면 두 수의 곱을 준다. 어느 경우에나 $o$와 $o'$ 가운데 하나만 반대로 바꾸면 $o \frown o'$이 반대로 바뀐다.
6. (초곡면) $N \ge 2$이고 $M$이 $N - 1$차원 다양체라 하자($\operatorname{bdry} M = \emptyset$). 연속함수 $\nu : M \to \mathbb{R}^N$이 모든 $p \in M$에서 $\lVert \nu(p) \rVert = 1$이고 $\nu(p)$가 $T_pM$의 모든 벡터와 직교하면 $\nu$를 $M$의 **연속 단위 법벡터장**이라 한다. $\nu$에 대하여 $o^\nu_p$를, $(w_1, \dots, w_{N-1})$이 $T_pM$의 양의 기저인 것이 정확히
   $$
   (\nu(p), w_1, \dots, w_{N-1})
   $$
   이 $\mathbb{R}^N$의 표준 방향의 양의 기저인 것과 같게 하는 방향이라 하면, $o^\nu$는 $M$의 방향이다. $\nu$를 $o^\nu$로 보내는 것은 $M$의 연속 단위 법벡터장 전체에서 $M$의 방향 전체로의 전단사이고 $o^{-\nu} = -o^\nu$이다. 특히 $M$에 방향을 줄 수 있는 것은 정확히 $M$의 연속 단위 법벡터장이 있을 때이다. $M$의 연속 단위 법벡터장은 모두 매끄럽다.
7. (정칙값의 역상) $M$에 방향이 있고 $P \subseteq \mathbb{R}^{N'}$이 방향이 있는 $n$차원 다양체이며, $f : M \to P$가 매끄럽고 $y \in P$가 $f$와 $f|_{\operatorname{bdry} M}$의 [[preimage-in-a-manifold-with-boundary|정칙값]]이라 하자. $m \ge n$이면 $S = f^{-1}(y)$의 점 $x$마다 전사인 $d_xf : T_xM \to T_yP$가 정하는 $T_xS = \operatorname{Ker} d_xf$의 핵의 방향을 주는 함수는 $S$의 방향이다. 이것을 $f$가 정하는 **역상의 방향**이라 한다. $m = n$이면 $x$에서의 값은 수 $\operatorname{sgn} d_xf$이다. $M$과 $P$ 가운데 하나의 방향만 반대로 바꾸면 역상의 방향이 반대로 바뀐다.
8. (미분의 부호) $P \subseteq \mathbb{R}^{N'}$도 경계가 있는 $m$차원 다양체이고, $M$과 $P$에 방향이 있으며, $f : M \to P$가 매끄럽다고 하자.
   - (i) $d_xf : T_xM \to T_{f(x)}P$가 동형사상인 $x$ 전체의 집합 $M_0$은 $M$에서 열린집합이고, $x$에서의 값이 $\operatorname{sgn} d_xf$인 함수 $M_0 \to \{1, -1\}$은 [[locally-constant-function|국소 상수 함수]]이다.
   - (ii) $f$가 매끄러운 미분동형이고 모든 $x \in M$에서 $\operatorname{sgn} d_xf = 1$이면 $f$가 **방향을 지킨다**, 모든 $x \in M$에서 $\operatorname{sgn} d_xf = -1$이면 **방향을 뒤집는다**고 한다. $M$이 연결이면 매끄러운 미분동형 $f$는 방향을 지키거나 뒤집는다.
   - (iii) $h : M \to X$가 매끄러운 미분동형이고 $M$에 방향이 있으면, $h$가 방향을 지키게 하는 $X$의 방향이 정확히 하나 있다.
:::

:::english
Let $N$, $N'$ be natural numbers, $m$, $n$ non-negative integers, and $M \subseteq \mathbb{R}^N$ an $m$-dimensional manifold with boundary; $\operatorname{bdry} M = \emptyset$ is allowed.

**Continuous frames.** Let $m \ge 1$, let $X$ be a topological space and $c : X \to M$ continuous. If $w_1, \dots, w_m : X \to \mathbb{R}^N$ are continuous and $w(x) = (w_1(x), \dots, w_m(x))$ is a basis of $T_{c(x)}M$ for every $x \in X$, then $w$ is a **continuous frame** along $c$. If $X \subseteq M$ and $c(x) = x$, it is a continuous frame on $X$.

**Orientation of a manifold.** A function $o$ assigning to each $p \in M$ an orientation $o_p$ of $T_pM$ is an **orientation** of $M$ exactly when $m = 0$ or the following holds: for every $p \in M$ there are a set $U$ containing $p$ and open in $M$ and a continuous frame $w$ on $U$ such that $w(x)$ is a positive basis for $o_x$ for every $x \in U$. A manifold with a chosen orientation is an **oriented manifold**, and $M$ is **orientable** if it has an orientation. If $m = 0$, an orientation is any function assigning $1$ or $-1$ to each point. The function with value $-o_p$ at $p$ is written $-o$.

The following hold.

1. (Frames and orientations) Let $m \ge 1$.
   - (i) Every $p \in M$ has a neighbourhood $U$, open in $M$, with a continuous frame on $U$.
   - (ii) If $o$ is an orientation of $M$ and $w$ is a continuous frame along a continuous $c : X \to M$, then the set of $x$ at which $w(x)$ is positive for $o_{c(x)}$ and the set of $x$ at which it is negative are open in $X$. Hence if $X$ is connected, $w(x)$ is positive for all $x \in X$ or negative for all $x \in X$.
2. (By parametrizations) Let $m \ge 1$ and let $M$ be oriented.
   - (i) If $\psi : U \to \mathbb{R}^N$ is an $m$-dimensional local parametrization of the manifold $M - \operatorname{bdry} M$ and $U$ is connected, then $(D\psi(u)e_1, \dots, D\psi(u)e_m)$ is a positive basis of $T_{\psi(u)}M$ for all $u \in U$ or a negative basis for all $u \in U$. We say that $\psi$ **preserves** or **reverses orientation**, respectively. If $p \in M - \operatorname{bdry} M$ and $O \subseteq \mathbb{R}^N$ is an open set containing $p$, there is an orientation-preserving local parametrization $\psi : B(0_{\mathbb{R}^m}, 1) \to \mathbb{R}^N$ with $\psi(0_{\mathbb{R}^m}) = p$ and image in $O$.
   - (ii) If $m \ge 2$ and $p \in \operatorname{bdry} M$, there is an extended parametrization $\psi$ near $p$ such that $(D\psi(u)e_1, \dots, D\psi(u)e_m)$ is a positive basis for every $u$ with $\psi(u) \in M$. If $m = 1$ and $p \in \operatorname{bdry} M$, then $D\psi(0)e_1$ is an inward vector for every extended parametrization $\psi$ near $p$, so whether it is a positive or a negative basis does not depend on $\psi$.
   - (iii) Conversely, let $\operatorname{bdry} M = \emptyset$ and let $o$ assign to each point an orientation of the tangent space. If every $p \in M$ has a local parametrization $\psi : U \to \mathbb{R}^N$ near $p$ such that $(D\psi(u)e_1, \dots, D\psi(u)e_m)$ is a positive basis for every $u \in U$, then $o$ is an orientation of $M$.
3. (Number of orientations)
   - (i) If $o$ is an orientation of $M$, so is $-o$. If $M'$ is open in $M$, the restriction of $o$ to $M'$ is an orientation of $M'$.
   - (ii) If $M$ is connected and two orientations $o$, $o'$ of $M$ agree at one point, then $o = o'$. Hence a nonempty connected $M$ has either no orientation or exactly two, and if $o$ is one of them the other is $-o$.
   - (iii) A function $o$ assigning to each point an orientation of the tangent space is an orientation of $M$ exactly when its restriction to every connected component $C$ of $M$ is an orientation of $C$.
4. (Top dimension) If $m = N$, then $T_pM = \mathbb{R}^m$ for every $p \in M$, and giving every point the standard orientation of $\mathbb{R}^m$ is an orientation of $M$, called the **standard orientation** of $M$.
5. (Products) Let $L \subseteq \mathbb{R}^{N'}$ be an $\ell$-dimensional manifold, $\operatorname{bdry} M = \emptyset$, and let $o$, $o'$ be orientations of $M$, $L$. If $m, \ell \ge 1$, there is exactly one orientation $o \frown o'$ of the product $M \frown L$ such that, whenever $(v_1, \dots, v_m)$ is a positive basis of $T_pM$ and $(w_1, \dots, w_\ell)$ is a positive basis of $T_qL$,
   $$
   \begin{aligned}
   &(v_1 \frown 0, \dots, v_m \frown 0, \\
   &\quad 0 \frown w_1, \dots, 0 \frown w_\ell)
   \end{aligned}
   $$
   is a positive basis of $T_{p \frown q}(M \frown L)$. If $m$ or $\ell$ is $0$, the vectors of that factor are absent, and if the number orienting that factor is $-1$ we take the opposite of the orientation given by the list. If $m = \ell = 0$, we take the product of the two numbers. In every case, reversing exactly one of $o$ and $o'$ reverses $o \frown o'$.
6. (Hypersurfaces) Let $N \ge 2$ and let $M$ be an $(N - 1)$-dimensional manifold ($\operatorname{bdry} M = \emptyset$). A continuous $\nu : M \to \mathbb{R}^N$ such that $\lVert \nu(p) \rVert = 1$ and $\nu(p)$ is orthogonal to every vector of $T_pM$ for all $p \in M$ is a **continuous unit normal field** on $M$. For such $\nu$ let $o^\nu_p$ be the orientation for which $(w_1, \dots, w_{N-1})$ is a positive basis of $T_pM$ exactly when
   $$
   (\nu(p), w_1, \dots, w_{N-1})
   $$
   is a positive basis for the standard orientation of $\mathbb{R}^N$. Then $o^\nu$ is an orientation of $M$. Sending $\nu$ to $o^\nu$ is a bijection from the continuous unit normal fields on $M$ to the orientations of $M$, and $o^{-\nu} = -o^\nu$. In particular $M$ is orientable exactly when it has a continuous unit normal field. Every continuous unit normal field on $M$ is smooth.
7. (Preimage of a regular value) Let $M$ be oriented, $P \subseteq \mathbb{R}^{N'}$ an oriented $n$-dimensional manifold, $f : M \to P$ smooth, and $y \in P$ a regular value of $f$ and of $f|_{\operatorname{bdry} M}$. If $m \ge n$, assigning to each $x \in S = f^{-1}(y)$ the orientation of the kernel $T_xS = \operatorname{Ker} d_xf$ determined by the surjective map $d_xf : T_xM \to T_yP$ gives an orientation of $S$, called the **preimage orientation** determined by $f$. If $m = n$, its value at $x$ is the number $\operatorname{sgn} d_xf$. Reversing exactly one of the orientations of $M$ and $P$ reverses it.
8. (Sign of the derivative) Let $P \subseteq \mathbb{R}^{N'}$ also be an $m$-dimensional manifold with boundary, let $M$ and $P$ be oriented, and let $f : M \to P$ be smooth.
   - (i) The set $M_0$ of all $x$ for which $d_xf : T_xM \to T_{f(x)}P$ is an isomorphism is open in $M$, and the function $M_0 \to \{1, -1\}$ with value $\operatorname{sgn} d_xf$ at $x$ is locally constant.
   - (ii) Let $f$ be a diffeomorphism. It **preserves orientation** if $\operatorname{sgn} d_xf = 1$ for all $x \in M$ and **reverses orientation** if $\operatorname{sgn} d_xf = -1$ for all $x \in M$. If $M$ is connected, a diffeomorphism $f$ does one or the other.
   - (iii) If $h : M \to X$ is a diffeomorphism and $M$ is oriented, there is exactly one orientation of $X$ for which $h$ preserves orientation.
:::

## 직관

곡면 위에 사는 개미가 "반시계 방향"을 정하고 돌아다닌다고 합시다. 한 점에서 정한 도는 방향은 조금 옆의 점으로 자연스럽게 옮겨집니다. 다양체의 방향은 모든 점에서 이런 약속을 정하되 이웃한 점의 약속이 서로 맞게 한 것입니다. "서로 맞는다"는 것을 연속으로 변하는 기저가 어디서나 양의 기저라는 말로 적습니다.

매개화 대신 연속 틀로 정의하는 데에는 까닭이 있습니다. 경계가 있는 $1$차원 다양체의 경계점에서는 늘린 매개화가 언제나 안쪽으로 출발합니다. 구간 $[0, 1]$에 왼쪽에서 오른쪽으로 가는 방향을 주면, 왼쪽 끝에서는 매개화가 방향을 지키지만 오른쪽 끝에서는 뒤집습니다. 어느 매개화를 골라도 그렇습니다. $2$차원 이상이면 경계를 따라 놓인 좌표 하나를 뒤집어 맞출 수 있지만 $1$차원에는 그런 좌표가 없습니다. 연속 틀에는 이런 제약이 없습니다.

방향을 이어 가는 데에 막힘이 없으면 한 점에서 고른 것이 연결된 전체를 정합니다. 그래서 연결인 다양체의 방향은 많아야 둘입니다. 이어 가다 제자리로 돌아왔을 때 처음과 반대가 되는 길이 있으면 방향을 줄 수 없습니다.

공간 안의 곡면에서는 방향을 주는 일이 앞면을 고르는 일과 같습니다. 법벡터가 나오는 쪽을 앞면으로 보고, 앞에서 내려다본 반시계 방향을 양의 방향으로 합니다. (6)은 이것이 모든 차원의 초곡면에서 성립한다고 말합니다.

역상의 방향은 "핵의 벡터를 앞에, 과녁으로 올라가는 벡터를 뒤에" 놓는 약속입니다. 역상이 점들이면 이 약속은 점마다 $1$이나 $-1$을 붙이는 일이 됩니다.

## 증명

:::idea
두 기저가 같은 방향인지는 내적으로 만든 행렬의 행렬식의 부호로 판정할 수 있고, 연속 틀에서는 이 행렬식이 $0$이 되지 않는 연속함수이다. 그래서 연속 틀의 부호는 국소 상수이다. 나머지는 연속 틀을 하나씩 만들어 이 사실을 쓰는 것이다.
:::

:::hint
연결인 $M$ 위의 두 방향 $o$, $o'$이 같은 점 전체의 집합과 다른 점 전체의 집합은 각각 어떤 집합인가?
:::

:::hint
역상 $S$의 한 점 $x_0$ 근방에서, $d_{x_0}f$로 $T_yP$의 기저에 옮겨지는 벡터들을 $x_0$ 근처의 $x \in S$로 연속으로 늘려 보라.
:::

:::proof
아래에서 "공간의 방향"은 [[orientation-of-a-vector-space|벡터공간의 방향]], "경계 다양체"는 [[manifold-with-boundary|경계가 있는 다양체]], "국소 매개화"는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]을 가리킨다. 연속 틀이 모든 점에서 양의 기저이면 양의 틀이라 한다. 성분이 연속인 행렬의 행렬식이 연속이라는 것은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)이다.

**(1).** (i) $p \notin \operatorname{bdry} M$이면 $M - \operatorname{bdry} M$의 $p$ 근방의 국소 매개화 $\psi : U_0 \to \mathbb{R}^N$을 잡는다. 상 $U = \psi(U_0)$은 $M$에서 열려 있고, $w_i(x) = D\psi(\psi^{-1}(x))e_i$는 $x$에 대해 연속이며 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (2)에 의해 $T_xM$의 기저를 이룬다. $p \in \operatorname{bdry} M$이면 경계 다양체의 (3)의 늘린 매개화 $\psi : B \to L$을 잡고 $U = L \cap M$에서 같은 식으로 $w_i$를 정한다. $\psi$는 $m$차원 다양체 $L$의 국소 매개화이므로 $w(x)$는 $T_xL$의 기저이다. $M \cap L$은 $L$에 포함된 경계가 있는 $m$차원 다양체이고 $M$에서 열려 있으므로, 경계 다양체의 (5)의 (iii)에 의해 $T_xM = T_x(M \cap L) \subseteq T_xL$이고 차원이 같아 $T_xM = T_xL$이다.

(ii) $x_0 \in X$라 하자. $c(x_0)$을 품고 $M$에서 열린집합인 $U$와 $U$ 위의 연속 틀 $w^0$이 있어 $w^0(z)$는 모든 $z \in U$에서 $o_z$의 양의 기저이다. $x_0$을 품는 열린집합 $c^{-1}(U)$의 점 $x$에서 $(j, k)$ 성분이 $\langle w^0_j(c(x)), w_k(x) \rangle$인 행렬의 행렬식을 $g(x)$라 하면, $g$는 연속이고 공간의 방향의 (4)에 의해 $g(x) \ne 0$이며 $w(x)$가 양의 기저인 것은 정확히 $g(x) > 0$일 때이다. $x_0$ 근방에서 $g$의 부호는 $g(x_0)$의 부호와 같으므로 두 집합은 모두 열린집합이다. 두 집합은 서로 만나지 않고 합집합이 $X$이므로, $X$가 연결이면 하나는 $X$이고 하나는 공집합이다.

**(2).** (i) $u$에서의 값이 $D\psi(u)e_i$인 함수들은 $\psi$를 따르는 연속 틀이므로 앞부분은 (1)의 (ii)이다. 뒷부분은 국소 매개화의 (6)의 $\psi$를 잡는다. 공 $B(0_{\mathbb{R}^m}, 1)$은 연결이므로 $\psi$는 방향을 지키거나 뒤집는다. 뒤집으면 $\psi$ 대신 $u$에서의 값이 $\psi(-u_1, u_2, \dots, u_m)$인 함수를 쓴다. 틀의 첫째 벡터의 부호만 바뀌므로 공간의 방향의 (2)의 (ii)에 의해 이것은 방향을 지킨다.

(ii) $\psi : B \to L$이 $p$ 근방의 늘린 매개화이면 $\psi(u) \in M$인 $u \in B$ 전체의 집합은 $\{u \in B : u_1 \ge 0\}$이고 볼록하므로 연결이다. 그 위에서 $D\psi(u)e_i$들은 $\psi$를 따르는 연속 틀이므로 모두 양의 기저이거나 모두 음의 기저이다. 음의 기저이고 $m \ge 2$이면 $u_2$의 부호를 바꾼 $\psi$를 쓴다. $u_1$은 그대로이므로 이것도 늘린 매개화이다. $m = 1$이면 경계 다양체의 (6)에 의해 $D\psi(0)e_1$은 안쪽 벡터이다. $T_pM$은 $1$차원이므로 두 안쪽 벡터는 서로 $0$이 아닌 실수배이고, 안쪽 벡터의 음수배는 바깥쪽 벡터이므로 그 실수는 양수이다. 따라서 모든 안쪽 벡터는 같은 방향이다.

(iii) $\psi(U)$ 위에서 $w_i(x) = D\psi(\psi^{-1}(x))e_i$가 정의의 연속 틀이다.

**(3).** $m = 0$이면 (i)과 (iii)은 정의에서 나오고, 연결인 $0$차원 다양체는 점이 많아야 하나이므로([[components-of-a-manifold|다양체의 연결 성분]]의 (4)) (ii)도 성립한다. $m \ge 1$이라 하자.

(i) 양의 틀 $w$의 첫째 벡터를 $-w_1$로 바꾸면 $-o$에 대한 양의 틀이다. $M'$에서는 $U \cap M'$으로 제한한 틀을 쓴다. 이때 $x \in M'$에서 $T_xM' = T_xM$이다(경계 다양체의 (5)의 (iii)).

(ii) $x$에서의 값이 $o_x = o'_x$이면 $1$, 아니면 $0$인 함수를 $g : M \to \{0, 1\}$이라 하자. $p \in M$ 근방의 $o$에 대한 양의 틀 $w$를 $p$를 품는 열린집합 $U$ 위에서 잡으면 $x \in U$에서 $g(x) = 1$인 것은 정확히 $w(x)$가 $o'_x$의 양의 기저일 때이다. (1)의 (ii)를 $o'$과 $w$에 쓰면 $g$는 $U$에서 국소 상수이다. 따라서 $g$는 국소 상수이고, $M$이 연결이므로 국소 상수 함수의 (3)에 의해 상수이다. 한 점에서 $1$이면 어디서나 $1$이다. $M \ne \emptyset$이고 $o$가 방향이면 $-o$는 $o$와 다른 방향이고, 방향 $o'$은 한 점 $p$에서 $o_p$이거나 $-o_p$이므로 $o$이거나 $-o$이다.

(iii) 다양체의 연결 성분의 (2)에 의해 성분 $C$는 $M$에서 열려 있고 경계가 있는 $m$차원 다양체이다. 그러므로 $C$에서 열린집합은 $M$에서 열린집합이고, $C$의 점마다 있는 양의 틀은 그대로 $M$의 양의 틀이다. 반대쪽은 (i)이다.

**(4).** $T_pM$은 $\mathbb{R}^m$의 $m$차원 부분공간이므로 $\mathbb{R}^m$이고, $w_i(x) = e_i$가 $M$ 전체의 양의 틀이다.

**(5).** $m, \ell \ge 1$이라 하자. 다양체의 접공간의 (6)에 의해 $V = T_{p \frown q}(M \frown L)$은 $\{v \frown 0 : v \in T_pM\}$과 $\{0 \frown w : w \in T_qL\}$의 직합이다. $v$를 $v \frown 0$으로, $w$를 $0 \frown w$로 보내는 동형사상으로 두 부분공간에 방향을 옮기고 공간의 방향의 (7)을 쓰면 조건을 만족하는 $V$의 방향이 정확히 하나 있다. $p_0$ 근방의 $M$의 양의 틀 $v$와 $q_0$ 근방의 $L$의 양의 틀 $w$로 만든 $v_i(p) \frown 0$, $0 \frown w_j(q)$는 $p \frown q$에 대해 연속이고 양의 기저이므로 이것은 $M \frown L$의 방향이다. $m = 0$이고 $\ell \ge 1$이면 $p_0$을 품고 $M$에서 열린집합 $\{p_0\}$이 있으므로, $\{p_0\} \frown L$ 위에서 $0 \frown w_j(q)$가, $o_{p_0} = -1$이면 그 첫째 벡터의 부호를 바꾼 것이 양의 틀이다. $\ell = 0$일 때도 같고, $m = \ell = 0$이면 확인할 것이 없다. 마지막 문장은 공간의 방향의 (7)과 약속에서 나온다.

**(6).** $p \in M$이라 하자. $T_pM$은 $N - 1$차원이므로 그 [[orthogonal-complement|직교 여공간]]은 $1$차원이고, $T_pM$과 직교하는 단위벡터는 정확히 둘이며 서로 부호가 반대이다. $\nu(p)$가 그 가운데 하나이면 $\nu(p)$가 양의 기저인 직선과 $T_pM$의 직합에 공간의 방향의 (7)을 써서 $o^\nu_p$가 정해지고, $\nu(p)$를 $-\nu(p)$로 바꾸면 $o^\nu_p$가 반대로 바뀐다.

*국소 단위 법벡터장.* 국소 매개화의 (1)의 (ii)와 (2)에 의해, $p$를 품는 열린집합 $W \subseteq \mathbb{R}^N$과 매끄러운 $g : W \to \mathbb{R}$가 있어 $W \cap M = \{x \in W : g(x) = 0\}$이고 모든 $x \in W$에서 $Dg(x)$가 전사이다. $\zeta(x) = (Dg(x)e_1, \dots, Dg(x)e_N)$으로 두면 $\zeta$는 매끄럽고 $Dg(x)v = \langle \zeta(x), v \rangle$이며, $Dg(x) \ne 0$이므로 $\zeta(x)$는 영벡터가 아니다. $x \in W \cap M$이면 다양체의 접공간의 (3)에 의해 $T_xM = \{v : \langle \zeta(x), v \rangle = 0\}$이다. 그러므로 $\eta(x) = \lVert \zeta(x) \rVert^{-1}\zeta(x)$는 $W \cap M$ 위의 매끄러운 단위 법벡터장이다.

*$o^\nu$는 방향이다.* (1)의 (i)에 의해 $p$ 근방의 연속 틀 $w$가 있다. 첫째 열이 $\nu(x)$이고 나머지 열이 $w_1(x), \dots, w_{N-1}(x)$인 행렬의 행렬식은 $x$에 대해 연속이고 $0$이 아니므로 $p$ 근방에서 부호가 일정하다. 양수이면 $w$가, 음수이면 $w_1$의 부호를 바꾼 것이 $p$ 근방에서 $o^\nu$에 대한 양의 틀이다.

*전단사이다.* $o$가 $M$의 방향이라 하자. 각 $x$에서 $T_xM$과 직교하는 두 단위벡터 가운데 $o_x$를 주는 것이 정확히 하나 있다. 이것을 $\nu(x)$라 하자. $p$ 근방의 $o$에 대한 양의 틀 $w$와 위의 $\eta$를 잡으면, 첫째 열이 $\eta(x)$이고 나머지 열이 $w_i(x)$인 행렬의 행렬식의 부호는 $p$ 근방에서 일정하다. 양수이면 그 근방에서 $\nu = \eta$이고 음수이면 $\nu = -\eta$이다. 그러므로 $\nu$는 매끄럽고 특히 연속이며 $o^\nu = o$이다. 이런 $\nu$는 점마다 하나뿐이므로 $\nu$를 $o^\nu$로 보내는 것은 전단사이다. 연속 단위 법벡터장 $\nu$는 $o^\nu$에서 이렇게 얻은 것과 같으므로 매끄럽다.

**(7).** 경계가 있을 때 정칙값의 역상의 (2)에 의해 $S$는 경계가 있는 $m - n$차원 다양체이고 $T_xS = \operatorname{Ker} d_xf$이다. $m = n$이면 $S$는 $0$차원이므로 확인할 것이 없고, 값은 공간의 방향의 (6)의 (iii)이다. $m > n = 0$이면 $\{y\}$가 $P$에서 열려 있으므로 $S$는 $M$에서 열려 있고, $S$의 방향은 $M$의 방향을 제한한 것이거나 그 반대이므로 (3)의 (i)이다.

$m > n \ge 1$이라 하고 $x_0 \in S$라 하자. $(e'_1, \dots, e'_n)$을 $T_yP$의 양의 기저라 하고, $d_{x_0}f(u^0_j) = e'_j$인 $u^0_j \in T_{x_0}M$을 잡는다. $x_0$ 근방의 $M$의 연속 틀 $w$로 $u^0_j = \sum_i c_{i,j}w_i(x_0)$이라 쓰고 $u_j(x) = \sum_i c_{i,j}w_i(x)$로 두면 $u_j(x) \in T_xM$이다. $F$를 $x_0$ 근방에서의 $f$의 매끄러운 연장이라 하면, 경계 다양체의 (5)의 (i)에 의해 $x_0$ 근방의 $x \in S$에서 $d_xf(u_j(x)) = DF(x)u_j(x)$이고 이것은 $x$에 대해 연속이다. $(i, j)$ 성분이 $\langle e'_i, d_xf(u_j(x)) \rangle$인 행렬의 행렬식은 $x_0$에서 공간의 방향의 (4)에 의해 양수이므로 $x_0$ 근방에서도 양수이다. $E'$과 $A'$이 $e'_i$와 $d_xf(u_j(x))$를 열로 하는 행렬이면 이 행렬은 $E'^TA'$이고, 가역이므로 $A'$의 열은 일차독립이다. 따라서 $(d_xf(u_j(x)))_j$는 $T_yP$의 기저이고 공간의 방향의 (4)에 의해 양의 기저이다.

$a = (a_1, \dots, a_{m-n})$을 $x_0$을 품고 $S$에서 열린집합인 $X$ 위의 $S$의 연속 틀이라 하자. $X$를 줄여 위의 말이 $X$에서 모두 성립하게 하면, 공간의 방향의 (6)의 (i)에 의해 $(a(x), u(x))$는 $T_xM$의 기저이고, $X \subseteq M$ 위의 $M$의 연속 틀이다. (1)의 (ii)에 의해 이 틀의 부호는 $x_0$ 근방에서 일정하고, 그 부호는 $a(x)$가 핵의 방향의 양의 기저인지 음의 기저인지와 같다. 음이면 $a_1$의 부호를 바꾸어 $x_0$ 근방의 양의 틀을 얻는다. 마지막 문장은 공간의 방향의 (6)의 마지막 문장이다.

**(8).** (i) $m = 0$이면 $M_0 = M$이고 $M$의 점은 모두 고립점이므로 성립한다. $m \ge 1$이고 $x_0 \in M_0$이라 하자. $x_0$을 품고 $M$에서 열린집합인 $U$ 위의 양의 틀 $w$와 $f$의 매끄러운 연장 $F$를 잡고 $w'_i(x) = DF(x)w_i(x) = d_xf(w_i(x))$로 둔다. $w'_i$는 연속이고, $k$번째 열이 $w'_k(x)$인 행렬을 $A(x)$라 하면 $\det(A(x)^TA(x))$는 연속이다. $x_0$에서 $A(x_0)$의 열은 일차독립이므로 [[positive-definite-matrix|양의 정부호 행렬]]의 (9)와 (6)에 의해 이 값은 양수이고, $x_0$ 근방에서도 양수이다. 그러면 $A(x)$의 열은 일차독립이고 $d_xf$는 기저를 기저로 보내므로 동형사상이다. 따라서 $M_0$은 열려 있다. $U \cap M_0$ 위에서 $w'$은 $f$를 따르는 $P$의 연속 틀이므로 (1)의 (ii)에 의해 그 부호는 국소 상수이고, 이 부호가 $\operatorname{sgn} d_xf$이다.

(ii) 매끄러운 미분동형의 미분은 모두 동형사상이므로(경계 다양체의 (5)의 (ii)) $M_0 = M$이다. $M$이 연결이면 국소 상수 함수의 (3)에 의해 부호가 상수이다.

(iii) $h(x)$에서 $d_xh$가 방향을 지키게 하는 방향은 하나뿐이다. $m \ge 1$이면 $M$의 양의 틀 $w$를 $z$에서의 값이 $d_{h^{-1}(z)}h(w_i(h^{-1}(z)))$인 틀로 옮긴 것이 양의 틀이다. $h$의 매끄러운 연장으로 쓰면 연속임을 안다.
:::

## 예시와 반례

:::example[원의 두 방향]
$\mathbb{S}^1$의 점 $x$에서 $T_x\mathbb{S}^1$은 $Jx = (-x_2, x_1)$의 실수배 전체입니다. $Jx$는 $x$에 대해 연속이므로 $\mathbb{S}^1$ 전체 위의 연속 틀입니다. $Jx$를 양의 기저로 하는 방향과 $-Jx$를 양의 기저로 하는 방향이 있고, $\mathbb{S}^1$은 연결이므로 (3)에 의해 이 둘이 전부입니다. 앞의 것이 반시계 방향입니다. $\det[x \; Jx] = x_1^2 + x_2^2 = 1$이므로, 이것은 (6)에서 $\nu(x) = x$로 준 방향이기도 합니다.
:::

:::example[구면과 대척 사상]
$n \ge 1$이면 $\nu(x) = x$는 $\mathbb{S}^n$의 연속 단위 법벡터장이므로 (6)에 의해 $\mathbb{S}^n$에 방향을 줄 수 있습니다. 이 방향에서 $f(x) = -x$로 정한 $f : \mathbb{S}^n \to \mathbb{S}^n$의 부호를 셉시다. $(w_1, \dots, w_n)$이 $T_x\mathbb{S}^n$의 양의 기저이면 $(x, w_1, \dots, w_n)$은 $\mathbb{R}^{n+1}$의 양의 기저입니다. $d_xf(w_i) = -w_i$이고 $-x$에서의 법벡터는 $-x$이므로 볼 것은 $(-x, -w_1, \dots, -w_n)$의 부호이고, 그것은 $(-1)^{n+1}$입니다. $n$이 홀수이면 방향을 지키고 짝수이면 뒤집습니다.
:::

:::counterexample[이웃한 점의 방향이 맞지 않는 함수]
$\mathbb{S}^1$에서 $x_2 > 0$이면 $Jx$를, $x_2 \le 0$이면 $-Jx$를 양의 기저로 하는 함수 $o$는 점마다 접공간의 방향을 주지만 $\mathbb{S}^1$의 방향이 아닙니다. 방향이라면 연속 틀 $Jx$의 부호가 연결공간 $\mathbb{S}^1$에서 일정해야 하는데 $e_2$와 $-e_2$에서 서로 다릅니다.
:::

:::counterexample[구간의 끝에서 뒤집을 수 없는 매개화]
$M = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$에 $e_1$이 양의 기저인 표준 방향을 줍시다. $e_1$에서 안쪽 벡터는 $se_1$ ($s < 0$)이므로, (2)의 (ii)에 의해 $e_1$ 근방의 모든 늘린 매개화 $\psi$에서 $D\psi(0)e_1$은 음의 기저입니다. 그래서 "방향을 지키는 늘린 매개화가 점마다 있다"를 방향의 정의로 삼으면 이 구간의 표준 방향이 빠집니다.
:::

## 확인 질문

:::check[$M$이 서로 만나지 않는 두 원의 합집합이면 $M$의 방향은 몇 개인가?]
네 개입니다. 두 원이 연결 성분이고, (3)의 (iii)에 의해 성분마다 두 방향 가운데 하나를 따로 고를 수 있습니다. $M$이 연결이 아니면 방향이 둘보다 많을 수 있습니다.
:::

:::check[$M = \emptyset$이면 방향은 몇 개인가?]
하나입니다. 정의역이 공집합인 함수는 하나뿐이고 조건은 저절로 성립합니다. 이때는 $-o = o$입니다. 그래서 (3)의 (ii)의 뒷부분에서 $M$이 공집합이 아니라고 가정합니다.
:::
