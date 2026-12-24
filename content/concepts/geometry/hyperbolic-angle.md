---
title: 쌍곡 각
title_en: Hyperbolic Angle
aliases: [쌍곡 직선 사이의 각, 두 쌍곡 반직선 사이의 각, 한 점에서 향한 방향, 쌍곡 직선의 수직, hyperbolic angle, angle between hyperbolic rays, perpendicular hyperbolic lines]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "상반평면의 한 점에서 시작하는 두 쌍곡 반직선 사이의 각을, 그 점을 원판의 중심에 놓았을 때의 두 반지름 사이의 각으로 정의한다. 이 각은 그림에서 보이는 두 곡선의 접벡터 사이의 각과 같고, 일차분수변환과 허수축에 대한 대칭으로 옮겨도 변하지 않는다. 각이 0 이나 π 인 때를 가려내고, 각을 이어 더하는 등식과 각이 같은 두 쌍의 반직선을 옮기는 사상을 구한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, interval, derivative-and-monotonicity, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, unit-circle-parametrization, hyperbolic-tangent-and-inverses, derivative-of-complex-valued-function, holomorphic-functions-preserve-angles, biholomorphic-function, extended-complex-plane, special-linear-group, upper-half-plane, cayley-transform, disk-automorphisms, half-plane-automorphisms, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, disc-model-of-hyperbolic-distance]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, A The conformal disc model, Hyperbolic angles, 12.5 Exercise, p.93; C Auxiliary statements, 12.7 Main observation (c), p.94–95; D Axioms, 12.16 Claim, 12.17 Claim, p.99; 13 Geometry of the h-plane, D Hyperbolic triangles, 13.12 Exercise, p.109"
    checked: original
    note: "출처는 원판에서 두 h-half-line 의 꼭짓점에서의 접선 사이의 유클리드 각을 h-angle measure 로 정한다. 출처의 각은 부호가 있고 2π 의 정수배를 빼고 센다. 이 항목의 각은 0 이상 π 이하의 실수이고, 꼭짓점을 원판의 중심으로 옮긴 뒤 두 반지름의 방향으로 정한다. (4)가 두 정의를 잇는다. 12.7 의 (c)는 absolute 와 직교하는 원에 대한 반전이 각의 부호를 바꾼다는 것이고, (3)의 ref₀ 에 관한 부분과 같은 내용이다. 12.16 은 주어진 각의 반직선이 하나라는 것으로 (5)와, 12.17 은 부호 있는 각의 덧셈으로 (7)과 통한다. 13.12 는 각을 보존하는 전단사가 거리도 보존한다는 연습문제이다. 12.5 는 h-line 밖의 점에서 그 h-line 에 수직인 h-line 이 하나라는 연습문제이고, (8)의 마지막 문장은 점이 직선 위에 있는 경우이다."
  - ref: martelli-geometric-topology
    loc: "2.1.6 The Poincaré disc, Proposition 2.1.16 뒤의 설명, p.51; 3.2.3 Polygons, 첫 문단, p.80"
    checked: original
    note: "출처는 원판 모형의 계량이 유클리드 계량의 양수배이므로 이웃한 두 벡터 사이의 각이 유클리드 각과 같다고 적는다. (4)의 내용이다. 3.2.3 은 이상점인 꼭짓점의 안쪽 각을 0 으로 정의하고, 이 항목의 약속도 같다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, C Uniqueness of a perpendicular, 5.6 Theorem, p.38–39"
    checked: original
    note: "주어진 점을 지나고 주어진 직선에 수직인 직선이 정확히 하나라는 정리이고, 유클리드 평면과 쌍곡평면에 함께 통한다. 점이 직선 위에 있는 경우가 (8)의 마지막 문장이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.95"
    checked: original
    note: "출처는 행렬식이 1 인 실수 계수의 일차분수변환이 실수축과 각을 보존한다고 적는다. (3)의 h_A 에 관한 부분이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], $h_A$와 $\operatorname{ref}_0$은 [[hyperbolic-isometry|쌍곡 등거리사상]], 쌍곡 직선과 이상점의 집합 $\partial_\infty\mathfrak{H}$는 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분 $[Q, R]_{\mathfrak{H}}$와 쌍곡 반직선은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 것이다. $P \in \mathfrak{H}$에 대한 $\operatorname{Cay}_P$는 [[cayley-transform|케일리 변환]], $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], $\jmath(z) = [z : 1]$은 [[extended-complex-plane|확장된 복소평면]], $\arccos$는 [[inverse-cosine|아크코사인]], $SL_2(\mathbb{R})$는 [[special-linear-group|특수선형군]]의 것이다. $0$이 아닌 두 복소수 사이의 각 $\angle(v, w)$는 [[holomorphic-functions-preserve-angles|정칙함수와 각]]의 것이다.

**방향.** $P \in \mathfrak{H}$라 하고, $X$를 $P$와 다른 $\mathfrak{H}$의 점이거나 이상점이라 하자. $P$에서 시작하는 쌍곡 반직선 가운데, $X \in \mathfrak{H}$이면 $X$를 지나는 것, $X$가 이상점이면 $X$로 가는 것이 정확히 하나 있다. 이것을 **$P$에서 $X$를 향한 쌍곡 반직선**이라 한다. [[disc-model-of-hyperbolic-distance|원판 모형]]의 (7)에 의해 이 반직선을 $\operatorname{Cay}_P$로 옮긴 집합은 정확히 하나의 $\zeta \in \mathbb{T}$에 대한 $\{t\zeta : 0 \le t < 1\}$이다. 이 $\zeta$를 $\operatorname{aim}_P(X)$로 쓰고 $P$에서 $X$를 향한 **방향**이라 한다.

**쌍곡 각.** $P \in \mathfrak{H}$이고 $X$, $Y$가 각각 $P$와 다른 $\mathfrak{H}$의 점이거나 이상점일 때
$$
\begin{aligned}
&\angle_P(X, Y) \\
&\quad = \arccos \operatorname{Re}\bigl(\overline{\operatorname{aim}_P(X)}\operatorname{aim}_P(Y)\bigr)
\end{aligned}
$$
를 $P$를 **꼭짓점**으로 하는 $X$와 $Y$ 사이의 **쌍곡 각**(hyperbolic angle)이라 한다. $P$에서 시작하는 두 쌍곡 반직선 사이의 각은 두 반직선의 방향으로 같은 식을 쓴 것이다. 꼭짓점 $P$가 이상점이면 $\angle_P(X, Y)$를 정의하지 않는다. 다만 이상점을 꼭짓점으로 갖는 도형에서 "이상점인 꼭짓점의 각"을 말할 때는 그 값을 $0$으로 약속한다.

**사상으로 옮긴 이상점.** $f = h_A$이거나 $f = \operatorname{ref}_0 \circ h_A$($A$는 성분이 실수이고 $\det A > 0$)이고 $X$가 이상점일 때, $f = h_A$이면 $f(X) = AX$로, $f = \operatorname{ref}_0 \circ h_A$이고 $AX = [s : t]$이면 $f(X) = [-s : t]$로 쓴다. 이것은 이상점이고, $f$는 $P$에서 $X$를 향한 쌍곡 반직선을 $f(P)$에서 $f(X)$를 향한 쌍곡 반직선으로 보낸다.

**수직.** 한 점 $P$에서 만나는 서로 다른 두 쌍곡 직선 $L$, $L'$이 **수직**이라는 것은 $P$에서 시작하는 $L$의 쌍곡 반직선 하나와 $L'$의 쌍곡 반직선 하나 사이의 각이 $\pi/2$라는 뜻이다. 아래 (8)에 의해 반직선을 어떻게 고르든 같다.

다음이 성립한다. 아래에서 $P \in \mathfrak{H}$이고 $X$, $Y$는 각각 $P$와 다른 $\mathfrak{H}$의 점이거나 이상점이며, $Q$, $R$, $S$는 $P$와 다른 $\mathfrak{H}$의 점이다.

1. (계산하는 식) $u = \operatorname{Cay}_P(Q)$, $v = \operatorname{Cay}_P(R)$이면 $\operatorname{aim}_P(Q) = u/|u|$이고
   $$
   \cos \angle_P(Q, R) = \frac{\operatorname{Re}(\overline{u}v)}{|u|\,|v|}
   $$
   이다. $\operatorname{aim}_P([1 : 0]) = 1$이고, $x$가 실수이면 $\operatorname{aim}_P(\jmath(x)) = \dfrac{x - P}{x - \overline{P}}$이다. $0 \le \angle_P(X, Y) \le \pi$이고 $\angle_P(X, Y) = \angle_P(Y, X)$이며 $\angle_P(X, X) = 0$이다. $\angle_P(X, Y)$는 $P$에서 $X$, $Y$를 향한 두 쌍곡 반직선만으로 정해진다.
2. (**각이 $0$이나 $\pi$일 때**)
   - (i) $\angle_P(X, Y) = 0$인 것은 정확히 $P$에서 $X$를 향한 쌍곡 반직선과 $Y$를 향한 쌍곡 반직선이 같을 때이다. $\angle_P(Q, R) = 0$인 것은 정확히 $Q \in [P, R]_{\mathfrak{H}}$이거나 $R \in [P, Q]_{\mathfrak{H}}$일 때이다.
   - (ii) $\angle_P(X, Y) = \pi$인 것은 정확히 두 반직선이 $P$를 지나는 한 쌍곡 직선에서 $P$가 나누는 서로 다른 두 반직선일 때이다. $\angle_P(Q, R) = \pi$인 것은 정확히 $P \in [Q, R]_{\mathfrak{H}}$일 때이다.
   - (iii) $0 < \angle_P(Q, R) < \pi$인 것은 정확히 $P$, $Q$, $R$를 모두 원소로 갖는 쌍곡 직선이 없을 때이다.
3. (**옮겨도 같은 각**) $A$의 성분이 실수이고 $\det A > 0$이면, $\lambda \in \mathbb{T}$가 있어 $P$와 다른 $\mathfrak{H}$의 모든 점과 모든 이상점 $X$에서
   $$
   \operatorname{aim}_{h_A(P)}(h_A(X)) = \lambda \operatorname{aim}_P(X)
   $$
   이다. $h_A(P) = P$이면 $\lambda = h_A'(P)$이다. 또
   $$
   \begin{aligned}
   &\operatorname{aim}_{\operatorname{ref}_0(P)}(\operatorname{ref}_0(X)) \\
   &\quad = \overline{\operatorname{aim}_P(X)}
   \end{aligned}
   $$
   이다. 따라서 $f$가 $h_A$이거나 $\operatorname{ref}_0 \circ h_A$이면 $\angle_{f(P)}(f(X), f(Y)) = \angle_P(X, Y)$이다.
4. (**접벡터 사이의 각**) $0$ 이상인 실수 $t$에 대하여 $P$에서 $X$를 향한 쌍곡 반직선의 점 가운데 $P$에서의 쌍곡 거리가 $t$인 점을 $\sigma_X(t)$라 하자. 함수 $\sigma_X : \{t \in \mathbb{R} : 0 \le t\} \to \mathbb{C}$는 $0$에서 미분가능하고 $\sigma_X'(0) \ne 0$이며
   $$
   \angle_P(X, Y) = \angle(\sigma_X'(0), \sigma_Y'(0))
   $$
   이다.
5. (**각이 주어진 반직선**) $\zeta = \operatorname{aim}_P(X)$, $0 \le \theta \le \pi$라 하자. $P$에서 시작하고 $P$에서 $X$를 향한 반직선과의 각이 $\theta$인 쌍곡 반직선은 방향이 $\zeta(\cos\theta + i\sin\theta)$이거나 $\zeta(\cos\theta - i\sin\theta)$인 것이다. $\theta = 0$이거나 $\theta = \pi$이면 하나이고 $0 < \theta < \pi$이면 둘이다. $P$에서 $X$를 향한 반직선을 포함하는 쌍곡 직선을 $L$이라 하면, $z \in \mathfrak{H}$에 대하여 $z \in L$인 것은 정확히 $\operatorname{Im}\bigl(\overline{\zeta}\operatorname{Cay}_P(z)\bigr) = 0$일 때이다. $0 < \theta < \pi$일 때 두 반직선의 $P$가 아닌 점에서 이 허수부는 한 반직선에서는 양수, 다른 반직선에서는 음수이다.
6. (**각이 같은 반직선의 쌍을 옮기기**) $P' \in \mathfrak{H}$이고 $X'$, $Y'$이 각각 $P'$과 다른 $\mathfrak{H}$의 점이거나 이상점이며 $\angle_P(X, Y) = \angle_{P'}(X', Y')$이라 하자. 그러면 $P$를 $P'$으로, $P$에서 $X$, $Y$를 향한 쌍곡 반직선을 각각 $P'$에서 $X'$, $Y'$을 향한 쌍곡 반직선으로 보내는 함수 $f$ 가운데, $B \in SL_2(\mathbb{R})$에 대한 $h_B$이거나 $\operatorname{ref}_0 \circ h_B$인 것이 있다. 각이 $0$도 $\pi$도 아니면 그런 $f$는 정확히 하나이고, $0$이나 $\pi$이면 $h_B$ 꼴 하나와 $\operatorname{ref}_0 \circ h_B$ 꼴 하나로 정확히 둘이다.
7. (**각의 덧셈**) $X \ne Y$라 하고 집합 $J$를 다음과 같이 정한다. $X$, $Y$가 둘 다 $\mathfrak{H}$의 점이면 $J = [X, Y]_{\mathfrak{H}}$이고, 하나만 이상점이면 $J$는 $\mathfrak{H}$의 점인 쪽에서 이상점인 쪽을 향한 쌍곡 반직선이며, 둘 다 이상점이면 $J$는 $X$, $Y$를 이상점으로 갖는 쌍곡 직선이다. $S \in J$이고 $S \ne P$이면
   $$
   \begin{aligned}
   &\angle_P(X, S) + \angle_P(S, Y) \\
   &\quad = \angle_P(X, Y)
   \end{aligned}
   $$
   이다. $P \in J$이고 $P$가 $X$도 $Y$도 아니면, $\mathfrak{H}$의 $P$와 다른 점이나 이상점 $Z$마다 $\angle_P(X, Z) + \angle_P(Z, Y) = \pi$이다.
8. (**만나는 두 직선의 네 각**) 서로 다른 두 쌍곡 직선 $L$, $L'$이 $P$에서 만난다고 하자. $P$에서 시작하는 $L$의 두 반직선 가운데 하나와 $L'$의 두 반직선 가운데 하나 사이의 각을 $\theta$라 하면 $0 < \theta < \pi$이고, 네 쌍의 각은 $\theta$가 둘, $\pi - \theta$가 둘이다. $L$이 쌍곡 직선이고 $P \in L$이면 $P$를 지나고 $L$과 수직인 쌍곡 직선은 정확히 하나이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$, the maps $h_A$ and $\operatorname{ref}_0$, hyperbolic lines, the set $\partial_\infty\mathfrak{H}$ of ideal points, hyperbolic segments $[Q, R]_{\mathfrak{H}}$ and hyperbolic rays, $\operatorname{Cay}_P$ for $P \in \mathfrak{H}$, the set $\mathbb{T}$, $\jmath(z) = [z : 1]$, $\arccos$, $SL_2(\mathbb{R})$, and the angle $\angle(v, w)$ between two nonzero complex numbers are those of their entries.

**Direction.** Let $P \in \mathfrak{H}$ and let $X$ be a point of $\mathfrak{H}$ other than $P$ or an ideal point. Among the hyperbolic rays starting at $P$ there is exactly one that passes through $X$ if $X \in \mathfrak{H}$, or goes to $X$ if $X$ is an ideal point. It is called the **hyperbolic ray from $P$ toward $X$**. By (7) of the disc model entry, the image of this ray under $\operatorname{Cay}_P$ is $\{t\zeta : 0 \le t < 1\}$ for exactly one $\zeta \in \mathbb{T}$. We write $\operatorname{aim}_P(X)$ for this $\zeta$ and call it the **direction** from $P$ toward $X$.

**Hyperbolic angle.** Let $P \in \mathfrak{H}$ and let each of $X$, $Y$ be a point of $\mathfrak{H}$ other than $P$ or an ideal point. The number
$$
\begin{aligned}
&\angle_P(X, Y) \\
&\quad = \arccos \operatorname{Re}\bigl(\overline{\operatorname{aim}_P(X)}\operatorname{aim}_P(Y)\bigr)
\end{aligned}
$$
is called the **hyperbolic angle** between $X$ and $Y$ with **vertex** $P$. The angle between two hyperbolic rays starting at $P$ is given by the same formula with the directions of the two rays. If the vertex $P$ is an ideal point, $\angle_P(X, Y)$ is not defined. However, when we speak of "the angle at an ideal vertex" of a figure having an ideal point as a vertex, we agree that its value is $0$.

**Images of ideal points.** Let $f = h_A$ or $f = \operatorname{ref}_0 \circ h_A$, where $A$ has real entries and $\det A > 0$, and let $X$ be an ideal point. If $f = h_A$ we write $f(X) = AX$, and if $f = \operatorname{ref}_0 \circ h_A$ and $AX = [s : t]$ we write $f(X) = [-s : t]$. This is an ideal point, and $f$ maps the hyperbolic ray from $P$ toward $X$ to the hyperbolic ray from $f(P)$ toward $f(X)$.

**Perpendicular lines.** Two distinct hyperbolic lines $L$, $L'$ meeting at a point $P$ are **perpendicular** if the angle between a hyperbolic ray of $L$ and a hyperbolic ray of $L'$, both starting at $P$, is $\pi/2$. By (8) below, this does not depend on the choice of the rays.

The following hold. Below, $P \in \mathfrak{H}$, each of $X$, $Y$ is a point of $\mathfrak{H}$ other than $P$ or an ideal point, and $Q$, $R$, $S$ are points of $\mathfrak{H}$ other than $P$.

1. (Formulas) If $u = \operatorname{Cay}_P(Q)$ and $v = \operatorname{Cay}_P(R)$, then $\operatorname{aim}_P(Q) = u/|u|$ and
   $$
   \cos \angle_P(Q, R) = \frac{\operatorname{Re}(\overline{u}v)}{|u|\,|v|}.
   $$
   We have $\operatorname{aim}_P([1 : 0]) = 1$, and $\operatorname{aim}_P(\jmath(x)) = \dfrac{x - P}{x - \overline{P}}$ for real $x$. Moreover $0 \le \angle_P(X, Y) \le \pi$, $\angle_P(X, Y) = \angle_P(Y, X)$ and $\angle_P(X, X) = 0$. The angle $\angle_P(X, Y)$ is determined by the two hyperbolic rays from $P$ toward $X$ and $Y$.
2. (**When the angle is $0$ or $\pi$**)
   - (i) $\angle_P(X, Y) = 0$ if and only if the hyperbolic rays from $P$ toward $X$ and toward $Y$ are equal. $\angle_P(Q, R) = 0$ if and only if $Q \in [P, R]_{\mathfrak{H}}$ or $R \in [P, Q]_{\mathfrak{H}}$.
   - (ii) $\angle_P(X, Y) = \pi$ if and only if the two rays are the two distinct rays into which $P$ divides a hyperbolic line through $P$. $\angle_P(Q, R) = \pi$ if and only if $P \in [Q, R]_{\mathfrak{H}}$.
   - (iii) $0 < \angle_P(Q, R) < \pi$ if and only if no hyperbolic line contains all of $P$, $Q$, $R$.
3. (**Invariance of angles**) If $A$ has real entries and $\det A > 0$, there is $\lambda \in \mathbb{T}$ such that for every point $X$ of $\mathfrak{H}$ other than $P$ and every ideal point $X$,
   $$
   \operatorname{aim}_{h_A(P)}(h_A(X)) = \lambda \operatorname{aim}_P(X).
   $$
   If $h_A(P) = P$, then $\lambda = h_A'(P)$. Also
   $$
   \begin{aligned}
   &\operatorname{aim}_{\operatorname{ref}_0(P)}(\operatorname{ref}_0(X)) \\
   &\quad = \overline{\operatorname{aim}_P(X)}.
   \end{aligned}
   $$
   Hence if $f$ is $h_A$ or $\operatorname{ref}_0 \circ h_A$, then $\angle_{f(P)}(f(X), f(Y)) = \angle_P(X, Y)$.
4. (**Angle between tangent vectors**) For real $t \ge 0$ let $\sigma_X(t)$ be the point of the hyperbolic ray from $P$ toward $X$ at hyperbolic distance $t$ from $P$. The function $\sigma_X : \{t \in \mathbb{R} : 0 \le t\} \to \mathbb{C}$ is differentiable at $0$, $\sigma_X'(0) \ne 0$, and
   $$
   \angle_P(X, Y) = \angle(\sigma_X'(0), \sigma_Y'(0)).
   $$
5. (**Rays with a given angle**) Let $\zeta = \operatorname{aim}_P(X)$ and $0 \le \theta \le \pi$. The hyperbolic rays that start at $P$ and make the angle $\theta$ with the ray from $P$ toward $X$ are those with direction $\zeta(\cos\theta + i\sin\theta)$ or $\zeta(\cos\theta - i\sin\theta)$. There is one if $\theta = 0$ or $\theta = \pi$, and there are two if $0 < \theta < \pi$. If $L$ is the hyperbolic line containing the ray from $P$ toward $X$, then for $z \in \mathfrak{H}$ we have $z \in L$ if and only if $\operatorname{Im}\bigl(\overline{\zeta}\operatorname{Cay}_P(z)\bigr) = 0$. If $0 < \theta < \pi$, then at the points other than $P$ of the two rays this imaginary part is positive on one ray and negative on the other.
6. (**Moving a pair of rays with the same angle**) Let $P' \in \mathfrak{H}$, let each of $X'$, $Y'$ be a point of $\mathfrak{H}$ other than $P'$ or an ideal point, and suppose $\angle_P(X, Y) = \angle_{P'}(X', Y')$. Then among the functions $f$ that map $P$ to $P'$ and map the hyperbolic rays from $P$ toward $X$, $Y$ to the hyperbolic rays from $P'$ toward $X'$, $Y'$ respectively, there is one of the form $h_B$ or $\operatorname{ref}_0 \circ h_B$ with $B \in SL_2(\mathbb{R})$. If the angle is neither $0$ nor $\pi$, there is exactly one such $f$; if it is $0$ or $\pi$, there are exactly two, one of the form $h_B$ and one of the form $\operatorname{ref}_0 \circ h_B$.
7. (**Addition of angles**) Let $X \ne Y$ and define a set $J$ as follows. If $X$ and $Y$ are both points of $\mathfrak{H}$, then $J = [X, Y]_{\mathfrak{H}}$; if exactly one is an ideal point, then $J$ is the hyperbolic ray from the one in $\mathfrak{H}$ toward the ideal one; if both are ideal points, then $J$ is the hyperbolic line with ideal points $X$, $Y$. If $S \in J$ and $S \ne P$, then
   $$
   \begin{aligned}
   &\angle_P(X, S) + \angle_P(S, Y) \\
   &\quad = \angle_P(X, Y).
   \end{aligned}
   $$
   If $P \in J$ and $P$ is neither $X$ nor $Y$, then $\angle_P(X, Z) + \angle_P(Z, Y) = \pi$ for every point $Z$ of $\mathfrak{H}$ other than $P$ and every ideal point $Z$.
8. (**The four angles of two meeting lines**) Suppose two distinct hyperbolic lines $L$, $L'$ meet at $P$. If $\theta$ is the angle between one of the two rays of $L$ starting at $P$ and one of the two rays of $L'$ starting at $P$, then $0 < \theta < \pi$, and of the four pairs two have angle $\theta$ and two have angle $\pi - \theta$. If $L$ is a hyperbolic line and $P \in L$, there is exactly one hyperbolic line through $P$ perpendicular to $L$.
:::

## 직관

한 점 $P$에 서서 두 곳을 바라볼 때 고개를 얼마나 돌려야 하는지가 각입니다. $P$를 원판의 중심에 놓고 그리면 $P$에서 뻗는 쌍곡 반직선은 모두 곧은 반지름이 되므로, 두 반지름 사이의 보통 각을 그대로 읽으면 됩니다. 바라보는 곳이 상반평면의 점이든 이상점이든 반직선은 하나로 정해지니, 각도 같은 식으로 정해집니다.

원판으로 옮기지 않고 상반평면의 그림에서 두 원호가 $P$에서 이루는 각을 재어도 됩니다. 케일리 변환은 정칙함수이고, 미분계수가 $0$이 아닌 정칙함수는 각을 바꾸지 않기 때문입니다. (4)가 이 말입니다. 거리는 그림과 다르지만 각은 그림에서 보이는 그대로입니다.

이상점은 상반평면 바깥에 있으므로 그 점에 서서 바라볼 수 없습니다. 같은 이상점으로 가는 두 쌍곡 직선은 그림에서 그 점에 맞닿듯이 다가가고, 두 곡선이 서로 벌어지는 정도가 없어 보입니다. 그런 꼭짓점의 각을 $0$으로 약속하는 까닭입니다.

각에는 방향이 없습니다. 시계 방향으로 잰 것과 반대 방향으로 잰 것을 구별하지 않고 $0$ 이상 $\pi$ 이하의 수 하나로 적습니다. 그래서 각이 $\theta$인 반직선은 대개 양쪽에 하나씩 둘이고, 뒤집는 사상 $\operatorname{ref}_0$도 각을 보존합니다.

## 증명

:::idea
(1)–(6)은 꼭짓점을 원판의 중심에 놓으면 원 $\mathbb{T}$ 위의 두 점에 관한 말이 된다. (7)이 꼭짓점 하나로 끝나지 않는 유일한 부분이다. $J$가 놓인 쌍곡 직선을 허수축으로 옮기면, $P$에서 $it$를 향한 방향은 $P^2 + t^2$의 방향이다. $t$가 커질 때 $P^2 + t^2$은 가로로 곧게 움직이므로 방향이 한쪽으로만 돈다.
:::

:::hint
$|\zeta| = |\eta| = 1$일 때 $\operatorname{Re}(\overline{\zeta}\eta)$가 $1$이거나 $-1$이면 $\eta$는 무엇인가?
:::

:::hint
$P \in \mathfrak{H}$, $t > 0$일 때 $\operatorname{Cay}_P(it)$의 분자와 분모에 $\overline{it - \overline{P}}$를 곱해 보라.
:::

:::proof
"직선 (6)"은 [[hyperbolic-line|쌍곡 직선]], "반직선 (4)"는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], "원판 (7)"은 [[disc-model-of-hyperbolic-distance|원판 모형]], "등거리 (4)"는 [[hyperbolic-isometry|쌍곡 등거리사상]], "아크 (1)"은 [[inverse-cosine|아크코사인]]의 번호이다. $\zeta = \operatorname{aim}_P(X)$, $\eta = \operatorname{aim}_P(Y)$, $\delta = \overline{\zeta}\eta$로 둔다. $|\delta| = 1$이므로 $-1 \le \operatorname{Re}\delta \le 1$이고 각이 정해진다. 반직선이 하나씩 있다는 것은 반직선 (5)이다.

**사상으로 옮긴 이상점.** $AX$가 이상점인 것은 직선 (6)의 (i), $[-s : t]$가 이상점이고 대표를 고르는 것과 무관한 것은 정의에서 분명하다. 반직선을 옮긴다는 것은 반직선 (6)이다.

**1의 증명.** $Q$에 관한 식은 원판 (7)의 마지막 부분이고, $\overline{u/|u|} \cdot v/|v| = \overline{u}v/(|u|\,|v|)$이다. 원판 (7)에 의해 이상점 $X$를 향한 방향 $\zeta$는 $N_PX = \jmath(\zeta)$인 수이다. 케일리 변환의 (4)에 의해 $N_P[1 : 0] = \jmath(1)$이고 $N_P\jmath(x) = \jmath(\operatorname{Cay}_P(x))$이며 $\jmath$는 단사이다. 각의 범위는 $\arccos$의 정의이고, $\operatorname{Re}\overline{\delta} = \operatorname{Re}\delta$이므로 대칭이며, $X = Y$이면 $\delta = 1$이고 $\arccos 1 = 0$이다(아크 (3)). 방향은 반직선으로 정해지므로 각도 그렇다.

**2의 증명.** $|\delta| = 1$이므로 $\operatorname{Re}\delta = 1$인 것은 $\delta = 1$, 곧 $\eta = \zeta$인 것과 같고, $\operatorname{Re}\delta = -1$인 것은 $\eta = -\zeta$인 것과 같다. 아크 (3)과 $\arccos$가 단사라는 것에서 $\angle_P(X, Y) = 0$은 $\eta = \zeta$, $\angle_P(X, Y) = \pi$는 $\eta = -\zeta$와 같다.

(i) 원판 (7)에 의해 방향이 같은 것은 반직선이 같은 것과 같다. $Q$, $R$가 $P$에서 시작하는 한 반직선에 들면, $\sigma(0) = P$인 거리 매개 $\sigma$로 $Q = \sigma(s)$, $R = \sigma(t)$($s$, $t > 0$)로 쓸 수 있고, $s \le t$이면 반직선 (2)의 (i)에 의해 $Q \in [P, R]_{\mathfrak{H}}$, $t \le s$이면 $R \in [P, Q]_{\mathfrak{H}}$이다. 거꾸로 $Q \in [P, R]_{\mathfrak{H}}$이면 반직선 (5)에 의해 $Q$는 $P$에서 $R$를 향한 반직선에 든다.

(ii) $L$이 $P$를 지나는 쌍곡 직선이면 원판 (6)에 의해 $\operatorname{Cay}_P(L) = \{t\zeta_1 : -1 < t < 1\}$인 $\zeta_1 \in \mathbb{T}$가 있다. $\{t\zeta_1 : 0 \le t < 1\}$과 $\{-t\zeta_1 : 0 \le t < 1\}$은 $P$에서 시작하는 두 반직선에 대응하고 $L$에 들므로, 반직선 (4)에 의해 이 둘이 $P$에서 시작하는 $L$의 반직선 전부이다. 따라서 한 쌍곡 직선에서 $P$가 나누는 두 반직선의 방향은 서로 반대이다. 거꾸로 $\eta = -\zeta$이면 $\{t\zeta : -1 < t < 1\}$은 원판 (6)에 의해 쌍곡 직선의 상이고($\alpha = 0$, $\beta = \operatorname{Im}\zeta$, $\gamma = -\operatorname{Re}\zeta$), 두 반직선은 그 직선에서 $P$가 나누는 것이다. $Q$, $R$에 대해서는, 이 직선의 거리 매개로 $P = \sigma(0)$, $Q = \sigma(s)$, $R = \sigma(-t)$($s$, $t > 0$)로 쓰면 반직선 (2)의 (i)에 의해 $P \in [Q, R]_{\mathfrak{H}}$이다. 거꾸로 $P \in [Q, R]_{\mathfrak{H}}$이고 $P$가 $Q$, $R$와 다르면 세 점은 한 쌍곡 직선에 있고 $P$의 매개변수가 두 점의 매개변수 사이에 있으므로 $Q$, $R$는 $P$가 나누는 서로 다른 반직선에 든다.

(iii) 반직선 (2)의 (iv)에 의해 세 점이 한 쌍곡 직선에 드는 것은 셋 가운데 하나가 나머지 둘의 쌍곡 선분에 드는 것과 같고, 그것은 (i), (ii)에 의해 각이 $0$이거나 $\pi$인 것과 같다.

**3의 증명.** $P' = h_A(P)$로 두자. $h_A$는 $\mathfrak{H}$의 쌍정칙 자기동형이므로([[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1)) $g = \operatorname{Cay}_{P'} \circ h_A \circ \operatorname{Cay}_P^{-1}$은 $\mathbb{D}$의 쌍정칙 자기동형이고 $g(0) = 0$이다. [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (3)에 의해 $g$는 어떤 $\lambda \in \mathbb{T}$를 곱하는 함수이다. 곧 $\operatorname{Cay}_{P'}(h_A(z)) = \lambda\operatorname{Cay}_P(z)$이다. $h_A$는 $P$에서 $X$를 향한 반직선을 $P'$에서 $h_A(X)$를 향한 반직선으로 보내고, 이것을 $\operatorname{Cay}_{P'}$로 옮긴 집합은 $\{t\lambda\zeta : 0 \le t < 1\}$이므로 첫 식이 나온다. $P' = P$이면 원판 (4)에 의해 $\lambda = h_A'(P)$이다. $z \in \mathfrak{H}$에서
$$
\begin{aligned}
\operatorname{Cay}_{-\overline{P}}(-\overline{z}) &= \frac{-\overline{z} + \overline{P}}{-\overline{z} + P} \\
&= \overline{\operatorname{Cay}_P(z)}
\end{aligned}
$$
이므로 $\operatorname{ref}_0$에 관한 식도 같은 방법으로 나온다. $\overline{\lambda\zeta}\,\lambda\eta = \overline{\zeta}\eta$이고 $\zeta\overline{\eta}$의 실수부는 $\overline{\zeta}\eta$의 실수부와 같으므로 각은 변하지 않는다.

**4의 증명.** 원판 (3)에 의해 $\operatorname{Cay}_P(\sigma_X(t)) = \tanh\dfrac{t}{2} \cdot \zeta$이다. $k = \operatorname{Cay}_P^{-1} : \mathbb{D} \to \mathfrak{H}$는 정칙함수이고 쌍정칙 함수의 역함수이므로 $k'(0) \ne 0$이다. $t$에서의 값이 $\tanh\dfrac{t}{2} \cdot \zeta$인 함수는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)에 의해 $0$에서 미분가능하고 미분계수는 $\tfrac{1}{2}\zeta$이다. $\sigma_X$는 이 함수와 $k$의 합성이고 $\sigma_Y$도 그러므로, [[holomorphic-functions-preserve-angles|정칙함수와 각]]의 (2)에 의해 $\sigma_X'(0) = \tfrac{1}{2}k'(0)\zeta$는 $0$이 아니고
$$
\begin{aligned}
\angle(\sigma_X'(0), \sigma_Y'(0)) &= \angle\bigl(\tfrac{1}{2}\zeta, \tfrac{1}{2}\eta\bigr) \\
&= \arccos\operatorname{Re}(\overline{\zeta}\eta)
\end{aligned}
$$
이다. 마지막 등호는 정칙함수와 각의 (1)의 $\cos\angle(v, w) = \operatorname{Re}\operatorname{dir}(v, w)$와 $0 \le \angle(v, w) \le \pi$이다.

**5의 증명.** 각이 $\theta$인 것은 $\operatorname{Re}\delta = \cos\theta$인 것과 같다. $|\delta| = 1$이므로 이것은 $(\operatorname{Im}\delta)^2 = (\sin\theta)^2$, 곧 $\delta = \cos\theta + i\sin\theta$이거나 $\delta = \cos\theta - i\sin\theta$인 것과 같다. 아크 (1)의 (ii)에 의해 두 수는 $\theta$가 $0$이나 $\pi$일 때만 같다. $\operatorname{Cay}_P(L) = \{t\zeta : -1 < t < 1\}$이고, 절댓값이 $1$보다 작은 $u$가 $t\zeta$($t$는 실수) 꼴인 것은 $\overline{\zeta}u$가 실수인 것과 같으므로 $L$에 관한 말이 나온다. 방향이 $\eta$인 반직선의 $P$가 아닌 점에서 $\overline{\zeta}\operatorname{Cay}_P(z) = t\overline{\zeta}\eta$($0 < t < 1$)이고 그 허수부는 $t\sin\theta$이거나 $-t\sin\theta$이다.

**6의 증명.** $Q$, $Q'$을 $P$에서 $X$를 향한 반직선과 $P'$에서 $X'$을 향한 반직선에서 시작점까지의 거리가 $1$인 점이라 하자. 등거리 (4)에 의해 $h_B(P) = P'$이고 $h_B(Q) = Q'$인 함수 $f_1 = h_B$가 정확히 하나 있고, $P$, $Q$를 $\operatorname{ref}_0(P')$, $\operatorname{ref}_0(Q')$으로 보내는 $h_C$도 정확히 하나 있다. $f_2 = \operatorname{ref}_0 \circ h_C$로 두면 $f_2$는 $\operatorname{ref}_0 \circ h_B$ 꼴 가운데 $P$, $Q$를 $P'$, $Q'$으로 보내는 유일한 함수이고, 등거리 (5)에 의해 $f_1 \ne f_2$이다. 등거리사상이 $P$를 $P'$으로 보낼 때, $P$에서 $X$를 향한 반직선을 $P'$에서 $X'$을 향한 반직선으로 보내는 것은 $Q$를 $Q'$으로 보내는 것과 같다(반직선 (4), (5), (6)). 따라서 찾는 $f$는 $f_1$과 $f_2$ 가운데 있다.

$\zeta'$, $\eta'$을 $P'$에서 $X'$, $Y'$을 향한 방향, $\delta' = \overline{\zeta'}\eta'$이라 하자. $f_1$, $f_2$에 (3)을 쓰면 $\lambda$, $\mu \in \mathbb{T}$가 있어 $f_1$은 방향 $\omega$를 $\lambda\omega$로, $f_2$는 $\mu\overline{\omega}$로 옮기고, $\lambda\zeta = \zeta' = \mu\overline{\zeta}$이다. $\overline{\zeta'}\lambda\eta = \delta$이고 $\overline{\zeta'}\mu\overline{\eta} = \overline{\delta}$이므로, $f_1$이 $Y$를 향한 반직선을 $Y'$을 향한 반직선으로 보내는 것은 $\delta' = \delta$, $f_2$가 그러는 것은 $\delta' = \overline{\delta}$와 같다. 두 각이 같으므로 (5)의 증명에 의해 $\delta'$은 $\delta$이거나 $\overline{\delta}$이다. 각이 $0$도 $\pi$도 아니면 $\delta \ne \overline{\delta}$이므로 정확히 하나만 되고, $0$이나 $\pi$이면 $\delta = \overline{\delta}$이므로 둘 다 된다.

**7의 증명.** $J$를 포함하는 쌍곡 직선을 $L$이라 하자. $P \in L$이면 $\sigma(0) = P$인 $L$의 거리 매개 $\sigma$를 잡는다. $P$에서 시작하는 $L$의 두 반직선을 $R_+ = \{\sigma(t) : 0 \le t\}$와 $R_- = \{\sigma(-t) : 0 \le t\}$라 하자. $P$에서 $X$, $Y$, $S$를 향한 반직선은 이 둘 가운데 하나이다(이상점에는 반직선 (4)를 쓴다). $P \in J$이고 $P$가 $X$도 $Y$도 아니면 $X$를 향한 것과 $Y$를 향한 것이 다르므로 $\angle_P(X, Y) = \pi$이고, $S$를 향한 것은 둘 가운데 하나와 같으므로 (2)에 의해 두 각 $\angle_P(X, S)$, $\angle_P(S, Y)$는 $0$과 $\pi$가 하나씩이다. 이때 $\operatorname{aim}_P(Y) = -\zeta$이므로 $\operatorname{aim}_P(Z) = \omega$이면 $\operatorname{Re}(\overline{\omega}\,(-\zeta)) = -\operatorname{Re}(\overline{\zeta}\omega)$이고, 아크 (3)의 $\arccos(-y) = \pi - \arccos y$가 마지막 문장을 준다. $P \in L$이고 $P \notin J$이면 $J$는 $R_+$나 $R_-$ 하나에 들고 $X$, $Y$, $S$를 향한 반직선이 모두 같으므로 세 각이 모두 $0$이다.

$P \notin L$이라 하자. 직선 (6)의 (iii)에 의해 $h_B(L)$이 허수축인 $B$가 있고, (3)에 의해 $h_B$는 각을 보존하며 $J$를 같은 꼴의 집합으로 옮긴다. 그러므로 $L$이 허수축이라 해도 된다. $P = x + yi$($x$, $y$는 실수, $y > 0$)로 쓰면 $x \ne 0$이고, 필요하면 $\operatorname{ref}_0$으로 옮겨 $x > 0$이라 해도 된다. $t \ge 0$일 때
$$
\begin{aligned}
\frac{it - P}{it - \overline{P}} &= \frac{(it - P)(-it - P)}{|it - \overline{P}|^2} \\
&= \frac{P^2 + t^2}{|it - \overline{P}|^2}
\end{aligned}
$$
이다. 왼쪽은 $t > 0$이면 $\operatorname{Cay}_P(it)$이고, $t = 0$이면 (1)에 의해 $\operatorname{aim}_P(\jmath(0))$이다. $P^2 + t^2 = (x^2 - y^2 + t^2) + 2xyi$이므로 $b(t) = x^2 - y^2 + t^2$, $h = 2xy > 0$으로 두면, $P$에서 $it$(또는 $t = 0$일 때 $\jmath(0)$)를 향한 방향은 $\bigl(b(t) + hi\bigr)/\sqrt{b(t)^2 + h^2}$이다.
$$
\theta(t) = \arccos\frac{b(t)}{\sqrt{b(t)^2 + h^2}}
$$
로 두면 아크 (4)의 (i)과 $h > 0$에 의해 이 방향은 $\cos\theta(t) + i\sin\theta(t)$이다. 실수 $b$에서의 값이 $b/\sqrt{b^2 + h^2}$인 함수의 미분계수는 $\dfrac{h^2}{(b^2 + h^2)\sqrt{b^2 + h^2}} > 0$이므로 이 함수는 순증가이고([[derivative-and-monotonicity|도함수와 증가·감소]]) 값이 $1$보다 작다. 따라서 $\theta$는 $\{t \in \mathbb{R} : 0 \le t\}$에서 순감소이고 $0 < \theta(t) < \pi$이다. $[1 : 0]$을 향한 방향은 $1 = \cos 0 + i\sin 0$이므로, 허수축의 이상점 $[1 : 0]$에는 $0$을 대응시킨다.

이렇게 $L$의 점과 이상점에 $[0, \pi]$의 수를 하나씩 대응시켰고, $\jmath(0)$에서 $it$를 거쳐 $[1 : 0]$으로 갈수록 그 수는 작아진다. 두 대상에 대응하는 수가 $\theta_1$, $\theta_2$이면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 두 방향 $\omega_1$, $\omega_2$에서 $\operatorname{Re}(\overline{\omega_1}\omega_2) = \cos(\theta_1 - \theta_2)$이고, $|\theta_1 - \theta_2| \le \pi$이므로 둘 사이의 각은 $|\theta_1 - \theta_2|$이다. $S \in J$이면 $S$의 매개변수는 $X$와 $Y$의 매개변수 사이에 있거나 끝과 같으므로(반직선 (2)의 (i)), $S$에 대응하는 수도 $X$, $Y$에 대응하는 두 수 사이에 있거나 끝과 같다. 따라서 두 차의 절댓값의 합은 전체의 차의 절댓값이다.

**8의 증명.** (2)의 증명에 의해 $L$의 두 반직선의 방향은 $\zeta$, $-\zeta$이고 $L'$의 것은 $\eta$, $-\eta$이다. $L \ne L'$이므로 $\eta$는 $\zeta$도 $-\zeta$도 아니고 $0 < \theta < \pi$이다. 네 쌍의 $\operatorname{Re}(\overline{\pm\zeta}(\pm\eta))$는 $\cos\theta$가 둘, $-\cos\theta$가 둘이므로 아크 (3)에 의해 각은 $\theta$가 둘, $\pi - \theta$가 둘이다. $\theta = \pi/2$이면 넷이 모두 $\pi/2$이다. $P \in L$이고 $L$의 한 반직선의 방향이 $\zeta$이면, 수직인 직선의 반직선의 방향은 (5)에 의해 $i\zeta$와 $-i\zeta$뿐이고, $\{ti\zeta : -1 < t < 1\}$이 주는 쌍곡 직선 하나가 있다.
:::

## 예시와 반례

:::example[$i$에서 $2i$와 $1 + 2i$를 바라보는 각]
$\operatorname{Cay}_i(2i) = \tfrac{1}{3}$이고 $\operatorname{Cay}_i(1 + 2i) = \dfrac{1 + i}{1 + 3i} = \tfrac{1}{5}(2 - i)$입니다. 따라서
$$
\cos\angle_i(2i, 1 + 2i) = \frac{2}{\sqrt{5}}
$$
이고 각은 약 $0.4636$입니다. $i$에서 두 점으로 그은 유클리드 선분 사이의 각은 $\pi/4 \approx 0.7854$입니다. $i$에서 $1 + 2i$로 가는 쌍곡 선분은 처음에 유클리드 선분보다 더 위로 향하는 원호이기 때문에 각이 더 작습니다.
:::

:::example[단위원 위의 점에서 세 이상점을 바라보는 각]
$0 < \theta < \pi$이고 $P = \cos\theta + i\sin\theta$라 합시다. (1)에 의해 $\operatorname{aim}_P([1 : 0]) = 1$이고
$$
\begin{aligned}
\operatorname{aim}_P(\jmath(1)) &= \frac{1 - P}{1 - \overline{P}} = -P, \\
\operatorname{aim}_P(\jmath(-1)) &= \frac{1 + P}{1 + \overline{P}} = P
\end{aligned}
$$
입니다. 따라서 $\angle_P([1 : 0], \jmath(1)) = \pi - \theta$이고 $\angle_P([1 : 0], \jmath(-1)) = \theta$입니다. 두 각의 합은 $\pi$입니다. $\jmath(1)$과 $\jmath(-1)$은 $P$를 지나는 쌍곡 직선 $|z| = 1$의 두 이상점이기 때문입니다.
:::

:::counterexample[선분 밖의 점에서는 깨지는 각의 덧셈]
$P = i$에서 방향이 $1$, $\omega$, $\overline{\omega}$($\omega = \cos\tfrac{2\pi}{3} + i\sin\tfrac{2\pi}{3}$)인 세 반직선에서 점 $X$, $S$, $Y$를 하나씩 잡읍시다. 셋 가운데 어느 둘 사이의 각도 $\tfrac{2\pi}{3}$이므로 $\angle_P(X, S) + \angle_P(S, Y) = \tfrac{4\pi}{3}$이고, 이것은 $\angle_P(X, Y) = \tfrac{2\pi}{3}$이 아닙니다. $S$가 $[X, Y]_{\mathfrak{H}}$의 점이 아니어서 (7)을 쓸 수 없는 경우입니다.
:::

## 확인 질문

:::check[$\angle_P(X, Y) = \pi/2$이고 $L$이 $P$에서 $X$를 향한 반직선을 포함하는 쌍곡 직선일 때, $P$를 지나고 $L$과 수직인 쌍곡 직선은 $P$에서 $Y$를 향한 반직선을 포함하는가?]
포함합니다. $P$에서 $Y$를 향한 반직선을 포함하는 쌍곡 직선은 $L$과 다르고 정의에 의해 $L$과 수직입니다. (8)에 의해 그런 직선은 하나뿐입니다.
:::

:::check[$[1 : 0]$으로 가는 두 쌍곡 직선 $\operatorname{Re} z = 0$과 $\operatorname{Re} z = 1$ 사이의 각을 이 항목의 식으로 구할 수 있는가?]
구할 수 없습니다. 두 직선은 $\mathfrak{H}$에서 만나지 않고, 함께 갖는 점은 이상점 $[1 : 0]$뿐입니다. 꼭짓점이 이상점이면 $\angle_P$를 정의하지 않습니다. 이 이상점을 꼭짓점으로 갖는 도형을 말할 때 그 각을 $0$으로 세는 것은 약속입니다.
:::
