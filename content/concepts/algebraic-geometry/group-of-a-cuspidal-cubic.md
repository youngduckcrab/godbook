---
title: 첨점이 있는 삼차곡선의 군
title_en: The Group of a Cuspidal Cubic
aliases: [첨점 삼차곡선의 군, 마디점이 있는 삼차곡선의 군, 특이점이 있는 삼차곡선의 군, group of a cuspidal cubic, group of a nodal cubic, additive and multiplicative group of a singular cubic]
kind: proposition
field: algebraic-geometry
msc: ["14H50", "14H52"]
level: undergrad
proof: full
summary: 아무 체 k 위에서, 곡선의 첨점이 있는 기약 삼차곡선의 단순점의 군은 덧셈군 k 와 동형이고, 마디점이 있는 기약 삼차곡선의 단순점의 군은 0이 아닌 원소의 곱셈군과 동형이다. 특이점과 잇는 직선으로 매긴 매개변수를 쓰면 한 직선 위의 세 점은 매개변수의 합이나 곱이 일정한 세 점이다.
requires: [field, characteristic-of-a-ring, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, binary-forms, projective-plane-over-a-field, projective-transformation, plane-algebraic-curve, line-and-plane-curve, multiplicity-of-a-point-on-a-curve, singular-point-examples, parametrization-of-singular-cubics, inflection-point, group-law-on-a-plane-cubic, group, group-isomorphism, number-groups, complex-field, nth-roots-of-complex-numbers, nth-root, injective-surjective-bijective]
sources:
  - ref: shifrin-differential-geometry
    loc: "1.1 Examples, Arclength Parametrization, Example 1의 (d), p.2"
    checked: original
    note: "출처는 실평면의 y² = x³('cuspidal cubic')과 y² = x³ + x²('nodal cubic')의 매개식을 든다. 두 곡선은 진술 (4)의 곡선과 예시 '$Y^2Z = X^3 + X^2Z$에서 곱이 $1$인 세 점'의 곡선이다. 출처는 군을 다루지 않고, 이 항목의 매개변수는 출처의 t 의 역수나 그것의 일차분수식이다."
  - ref: mathlib4-elliptic-curves
    loc: "Mathlib/AlgebraicGeometry/EllipticCurve/Affine/Point.lean, Point (Point.lean:474–480), AddCommGroup W.Point (Point.lean:809–816)"
    checked: original
    note: "출처는 바이어슈트라스 꼴의 식 W 에서 특이점이 아닌 점에 무한원점을 더한 집합에 아벨군의 구조를 주는데, W 에 특이점이 없다고 가정하지 않는다. 그래서 y² = x³ 처럼 특이점이 있는 곡선의 단순점의 군도 들어 있다. 이 항목은 그 군이 어떤 군인지를 직접 구한다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "3.4절 Examples, Example 1 과 Figure 1, 2, p.7–9"
    checked: original
    note: "출처는 두 곡선 y²z − x³ 과 y²z − x²(x + z) 의 교점과 중복도를 구한다. 진술 (4)의 곡선과 예시 '$Y^2Z = X^3 + X^2Z$에서 곱이 $1$인 세 점'의 곡선이다."
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 6.1, p.146"
    checked: original
    note: "연습문제는 −16(4a³ + 27b²) = 0 인 y² = x³ + ax + b 를 하나 적고, 그 해와 O 의 집합에 군 구조를 주려 할 때 무엇이 잘못되는지 묻는다. (4)의 y² = x³ 이 그런 방정식이고, 이 항목은 특이점을 뺀 점의 집합에 군을 준다."
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, E Implicitly defined curves, Exercise 1.8, p.14, curves.tex:267–272; 풀이 p.185, sol-new.tex:79–81"
    checked: original
    note: "출처는 실평면의 집합 y² = x³ 이 단순한 곡선인지, 매끄러운 곡선인지 묻고, 풀이에서 이 곡선을 'semicubical parabola' 라 부른다. (4)의 곡선이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $F \in S$가 [[plane-algebraic-curve|기약]]인 $3$차 곡선이고 $P \in \mathbb{P}^2(k)$가 $F$의 특이점이며 $\mathsf{m}_P(F) = 2$라 하자. 중복도, 단순점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], 마디점과 곡선의 첨점은 [[singular-point-examples|특이점의 예]]의 것이다. $M \in GL_3(k)$가 $M[0 : 0 : 1] = P$를 만족하면 $F \circ M = G_2Z + G_3$이고, 여기서 $G_2, G_3 \in k[X, Y]$와 함수 $\psi : \mathbb{P}^1(k) \to \mathbf{Z}_{\mathbb{P}}(F)$는 [[parametrization-of-singular-cubics|특이점이 있는 삼차곡선의 매개화]]의 (1)과 (4)의 것이다. 단순점의 집합 $\mathsf{Sm}(F)$, 덧셈 $+_O$, 직선과 $F$의 세 교점은 [[group-law-on-a-plane-cubic|삼차곡선 위의 군]]의 것이고, $(k, +)$는 $k$의 덧셈군, $k^{\times}$는 $k$의 $0$이 아닌 원소의 곱셈군이다.

1. (접선의 개수와 좌표)
   - (i) $P$가 곡선의 첨점인 것은 정확히 $P$에서 $F$의 접선이 하나일 때이다. 이때 $G_2 = \alpha Y^2$이고 $\alpha \ne 0$이 되게 $M$을 잡을 수 있고, 그러면 $G_3$의 $X^3$의 계수는 $0$이 아니다.
   - (ii) $P$가 마디점인 것은 정확히 $P$에서 $F$의 접선이 둘일 때이다. 이때 $G_2 = \alpha XY$이고 $\alpha \ne 0$이 되게 $M$을 잡을 수 있고, 그러면 $G_3$의 $X^3$의 계수와 $Y^3$의 계수는 $0$이 아니다.
2. (첨점이 있을 때) $P$가 곡선의 첨점이고 $M$이 (1)의 (i)의 것이라 하자. $G_3$의 $X^3$, $X^2Y$의 계수를 $c$, $d$라 하고 $s = -dc^{-1}$이라 하자.
   - (i) $t$에 $\psi([t : 1])$을 대응시키는 함수 $\Theta : k \to \mathsf{Sm}(F)$는 [[injective-surjective-bijective|전단사]]이다.
   - (ii) $t_1, t_2, t_3 \in k$에 대하여 $\Theta(t_1), \Theta(t_2), \Theta(t_3)$이 어떤 직선과 $F$의 세 교점인 것은 정확히 $t_1 + t_2 + t_3 = s$일 때이다.
   - (iii) $t_0 \in k$이고 $O = \Theta(t_0)$이면, $t$를 $\Theta(t_0 + t)$로 보내는 함수는 $(k, +)$에서 $(\mathsf{Sm}(F), +_O)$로의 [[group-isomorphism|동형사상]]이다.
3. (마디점이 있을 때) $P$가 마디점이고 $M$이 (1)의 (ii)의 것이라 하자. $G_3$의 $X^3$, $Y^3$의 계수를 $c$, $f$라 하고 $s = -fc^{-1}$이라 하자. $s \in k^{\times}$이다.
   - (i) $t$에 $\psi([t : 1])$을 대응시키는 함수 $\Theta : k^{\times} \to \mathsf{Sm}(F)$는 전단사이다.
   - (ii) $t_1, t_2, t_3 \in k^{\times}$에 대하여 $\Theta(t_1), \Theta(t_2), \Theta(t_3)$이 어떤 직선과 $F$의 세 교점인 것은 정확히 $t_1t_2t_3 = s$일 때이다.
   - (iii) $t_0 \in k^{\times}$이고 $O = \Theta(t_0)$이면, $t$를 $\Theta(t_0t)$로 보내는 함수는 $k^{\times}$에서 $(\mathsf{Sm}(F), +_O)$로의 동형사상이다.
4. ($Y^2Z - X^3$) $F = Y^2Z - X^3$이면 $M = I_3$으로 둘 수 있고 $\Theta(t) = [t : 1 : t^3]$, $s = 0$이다. $O = [0 : 1 : 0]$은 $F$의 변곡점이고, $\Theta$는 $(k, +)$에서 $(\mathsf{Sm}(F), +_O)$로의 동형사상이다.
5. ([[inflection-point|변곡점]]의 개수)
   - (i) (2)에서 $\Theta(t)$가 $F$의 변곡점인 것은 정확히 $3 \cdot t = s$일 때이다. 따라서 $k$의 [[characteristic-of-a-ring|표수]]가 $3$이 아니면 변곡점은 정확히 하나이다. 표수가 $3$이면, $s = 0$일 때 단순점이 모두 변곡점이고 $s \ne 0$일 때 변곡점은 없다.
   - (ii) (3)에서 $\Theta(t)$가 $F$의 변곡점인 것은 정확히 $t^3 = s$일 때이다. 따라서 변곡점은 $k = \mathbb{C}$이면 정확히 셋, $k = \mathbb{R}$이면 정확히 하나이다.
6. (두 군은 동형이 아니다) 어느 체 $k$에서나 $(k, +)$와 $k^{\times}$는 동형이 아니다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$. Let $F \in S$ be an irreducible curve of degree $3$ and $P \in \mathbb{P}^2(k)$ a singular point of $F$ with $\mathsf{m}_P(F) = 2$. Multiplicities, simple points and tangent lines are those of the entry on the multiplicity of a point on a curve; nodes and cusps of a curve are those of the entry on examples of singular points. If $M \in GL_3(k)$ satisfies $M[0 : 0 : 1] = P$, then $F \circ M = G_2Z + G_3$, where $G_2, G_3 \in k[X, Y]$ and the map $\psi : \mathbb{P}^1(k) \to \mathbf{Z}_{\mathbb{P}}(F)$ are those of (1) and (4) of the entry on the parametrization of singular cubics. The set $\mathsf{Sm}(F)$ of simple points, the addition $+_O$ and the three intersection points of a line and $F$ are those of the entry on the group law on a plane cubic; $(k, +)$ is the additive group of $k$ and $k^{\times}$ the multiplicative group of its nonzero elements.

1. (Number of tangent lines and coordinates)
   - (i) $P$ is a cusp of the curve if and only if $F$ has exactly one tangent line at $P$. In this case $M$ can be chosen so that $G_2 = \alpha Y^2$ with $\alpha \ne 0$, and then the coefficient of $X^3$ in $G_3$ is nonzero.
   - (ii) $P$ is a node if and only if $F$ has two tangent lines at $P$. In this case $M$ can be chosen so that $G_2 = \alpha XY$ with $\alpha \ne 0$, and then the coefficients of $X^3$ and $Y^3$ in $G_3$ are nonzero.
2. (Cusp) Let $P$ be a cusp of the curve and $M$ as in (1)(i). Let $c$, $d$ be the coefficients of $X^3$, $X^2Y$ in $G_3$ and $s = -dc^{-1}$.
   - (i) The map $\Theta : k \to \mathsf{Sm}(F)$ sending $t$ to $\psi([t : 1])$ is a bijection.
   - (ii) For $t_1, t_2, t_3 \in k$, the points $\Theta(t_1), \Theta(t_2), \Theta(t_3)$ are the three intersection points of some line and $F$ if and only if $t_1 + t_2 + t_3 = s$.
   - (iii) If $t_0 \in k$ and $O = \Theta(t_0)$, the map sending $t$ to $\Theta(t_0 + t)$ is an isomorphism from $(k, +)$ to $(\mathsf{Sm}(F), +_O)$.
3. (Node) Let $P$ be a node and $M$ as in (1)(ii). Let $c$, $f$ be the coefficients of $X^3$, $Y^3$ in $G_3$ and $s = -fc^{-1}$. Then $s \in k^{\times}$.
   - (i) The map $\Theta : k^{\times} \to \mathsf{Sm}(F)$ sending $t$ to $\psi([t : 1])$ is a bijection.
   - (ii) For $t_1, t_2, t_3 \in k^{\times}$, the points $\Theta(t_1), \Theta(t_2), \Theta(t_3)$ are the three intersection points of some line and $F$ if and only if $t_1t_2t_3 = s$.
   - (iii) If $t_0 \in k^{\times}$ and $O = \Theta(t_0)$, the map sending $t$ to $\Theta(t_0t)$ is an isomorphism from $k^{\times}$ to $(\mathsf{Sm}(F), +_O)$.
4. ($Y^2Z - X^3$) If $F = Y^2Z - X^3$, we may take $M = I_3$, and then $\Theta(t) = [t : 1 : t^3]$ and $s = 0$. The point $O = [0 : 1 : 0]$ is an inflection point of $F$, and $\Theta$ is an isomorphism from $(k, +)$ to $(\mathsf{Sm}(F), +_O)$.
5. (Number of inflection points)
   - (i) In (2), $\Theta(t)$ is an inflection point of $F$ if and only if $3 \cdot t = s$. Hence there is exactly one inflection point if the characteristic of $k$ is not $3$. If the characteristic is $3$, all simple points are inflection points when $s = 0$, and there is no inflection point when $s \ne 0$.
   - (ii) In (3), $\Theta(t)$ is an inflection point of $F$ if and only if $t^3 = s$. Hence there are exactly three inflection points if $k = \mathbb{C}$ and exactly one if $k = \mathbb{R}$.
6. (The two groups are not isomorphic) For every field $k$, the groups $(k, +)$ and $k^{\times}$ are not isomorphic.
:::

## 직관

특이점 $P$가 있는 삼차곡선에서는 $P$를 지나는 직선마다 다른 교점이 많아야 하나이므로, 단순점에 직선의 방향을 번호로 붙일 수 있습니다. 접선의 방향에는 단순점이 없습니다. 접선이 하나이면 방향 $\mathbb{P}^1(k)$에서 하나를 뺀 $k$가 남고, 둘이면 $k^{\times}$이 남습니다. 두 집합에는 덧셈과 곱셈이라는 군이 이미 있습니다. 이 항목은 직선으로 정한 덧셈이 바로 그 군이라고 말합니다.

까닭은 삼차식의 근과 계수의 관계입니다. $P$를 지나지 않는 직선을 $z = -ax - by$로 쓰고 $G_2Z + G_3$에 넣으면, 직선을 바꿀 때 바뀌는 것은 $G_2$에 일차식을 곱한 부분뿐입니다. $G_2 = \alpha Y^2$이면 이차항과 삼차항의 계수가 직선과 무관하므로 세 근의 합이 일정합니다. $G_2 = \alpha XY$이면 삼차항과 상수항이 직선과 무관하므로 세 근의 곱이 일정합니다.

"곡선의 첨점"은 중복도가 $2$이고 접선이 하나인 특이점을 가리키는 말이고, 모듈러 형식의 첨점과는 다른 말입니다. $P$에서의 접선이 $k$ 위에 하나도 없는 경우에는 (2)도 (3)도 쓸 수 없고, 이 항목은 그 군을 구하지 않습니다.

## 증명

:::idea
$P$를 지나지 않는 직선의 식을 $z = -ax - by$로 두고, 매개변수가 $t_1$, $t_2$, $t_3$인 세 점을 지나게 $a$와 $b$를 정한다. 계수를 비교하면 남는 조건이 합이나 곱에 관한 등식 하나이다. 셋째 교점이 하나뿐이라는 것으로 역을 얻고, 덧셈의 정의에 넣는다.
:::

:::hint
$G_3 - (aU + bV)G_2$가 $c(U - t_1V)(U - t_2V)(U - t_3V)$와 같아지게 $a$와 $b$를 정해 보십시오. 네 계수 가운데 $a$와 $b$로 맞출 수 없는 것은 무엇입니까?
:::

:::proof
"매개화 항목"은 특이점이 있는 삼차곡선의 매개화, "군 항목"은 삼차곡선 위의 군, "중복도 항목"은 점에서 곡선의 중복도, 특이점과 접선을 뜻한다. $F$가 기약이고 $3$차이므로 직선의 식은 $F$를 나누지 않는다(변곡점의 (4)의 (iii)).

**(1)** 중복도 항목의 (4)의 (i)과 (5)의 (i)에 의해 $P$에서의 접선 위에서 $P$에서의 $F$의 중복도는 $2$보다 크고, $3$ 이하이므로([[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 (ii)) $3$이고, 접선의 식은 $F$를 나누지 않는다. 그러므로 첨점의 정의의 조건 가운데 접선이 하나라는 것 말고는 저절로 성립한다. 마디점은 중복도가 $2$이고 접선이 둘인 점이고, 접선은 많아야 둘이다(중복도 항목의 (5)의 (ii)).

접선이 $\ell$ 하나라 하자. $M[0 : 0 : 1] = P$이고 $M$이 직선 $y = 0$을 $\ell$로 옮기는 $M$이 있다([[projective-transformation|사영변환]]의 (4)의 (ii)). 중복도 항목의 (5)의 (i)에 의해, $(u, v) \ne (0, 0)$일 때 $uX + vY \mid G_2$인 것은 정확히 직선 $ux + vy = 0$을 $M$으로 옮긴 직선이 접선일 때이다. 그러므로 $G_2 = Y(uX + vY)$인 $(u, v) \ne (0, 0)$이 있고, 직선 $ux + vy = 0$도 접선으로 옮겨지므로 $y = 0$과 같은 직선이다. 따라서 $u = 0$이고 $G_2 = vY^2$, $v \ne 0$이다. $G_3$의 $X^3$의 계수가 $0$이면 $Y \mid G_3$이고 $Y \mid F \circ M$이 되어, $F \circ M$이 기약이라는 것([[homogenization|동차화]]의 (7)의 (iv))에 어긋난다.

접선이 $\ell_1 \ne \ell_2$ 둘이라 하자. $\ell_1$ 위의 점 $[p_1] \ne P$와 $\ell_2$ 위의 점 $[p_2] \ne P$를 잡으면, 두 직선은 $P$에서만 만나므로 $[p_1]$, $[p_2]$, $P$는 한 직선 위에 있지 않다. 사영변환의 (4)의 (i)에 의해 $M[1 : 0 : 0] = [p_1]$, $M[0 : 1 : 0] = [p_2]$, $M[0 : 0 : 1] = P$인 $M$이 있고, $M$은 $y = 0$을 $\ell_1$로, $x = 0$을 $\ell_2$로 옮긴다. $Y \mid G_2$이고 $X \mid G_2$이므로 $G_2 = \alpha XY$, $\alpha \ne 0$이다. $X \nmid G_3$이고 $Y \nmid G_3$이므로 $Y^3$과 $X^3$의 계수는 $0$이 아니다.

**(2)와 (3)의 (i)** 매개화 항목의 (1)에 의해 $F$의 특이점은 $P$ 하나이므로 $\mathsf{Sm}(F) = \mathbf{Z}_{\mathbb{P}}(F) - \{P\}$이다. 그 (4)의 (iii)에 의해 $\psi$는 $G_2(u, v) \ne 0$인 $[u : v]$ 전체의 집합에서 $\mathsf{Sm}(F)$로의 전단사이다. $G_2 = \alpha Y^2$이면 이 집합은 $\{[t : 1] : t \in k\}$이고, $G_2 = \alpha XY$이면 $\{[t : 1] : t \in k^{\times}\}$이다. 서로 다른 $t$는 서로 다른 $[t : 1]$을 준다([[projective-plane-over-a-field|체 위의 사영평면]]의 (3)의 (iii)).

**(2)와 (3)의 (ii)** $E = F \circ M = G_2Z + G_3$이라 하자. $M$이 정하는 사영변환은 직선을 직선으로 옮기고 직선 위의 중복도를 지키므로(직선과 곡선의 교점의 (7)의 (ii)) 직선과 $E$의 세 교점을 직선과 $F$의 세 교점으로 옮기고, 역도 그렇다. 그러므로 $E$에서 보이면 된다. $E$에서 매개변수 $t$의 점은

$$
\begin{aligned}
\Theta_E(t) = [&tG_2(t, 1) : G_2(t, 1) \\
&: -G_3(t, 1)]
\end{aligned}
$$

이고 $\Theta(t) = M\Theta_E(t)$이다. $G_3 = cX^3 + dX^2Y + eXY^2 + fY^3$으로 쓴다.

$a, b \in k$에 대하여 직선 $z = -ax - by$ 위의 두 점 $p = (1, 0, -a)$, $q = (0, 1, -b)$를 쓰면 직선과 곡선의 교점의 표기로

$$
\begin{aligned}
E_{p,q} &= G_3(U, V) \\
&\quad - (aU + bV)G_2(U, V)
\end{aligned}
$$

이다. $U^3$, $U^2V$, $UV^2$, $V^3$의 계수는 차례로

- $G_2 = \alpha Y^2$이면 $c$, $d$, $e - \alpha a$, $f - \alpha b$이고,
- $G_2 = \alpha XY$이면 $c$, $d - \alpha a$, $e - \alpha b$, $f$이다.

$c(U - t_1V)(U - t_2V)(U - t_3V)$의 계수는 $c$, $-c(t_1 + t_2 + t_3)$, $c(t_1t_2 + t_1t_3 + t_2t_3)$, $-ct_1t_2t_3$이다. $\alpha \ne 0$이므로 $a$와 $b$가 든 두 계수는 $a$와 $b$를 알맞게 잡아 맞출 수 있다. 그러므로 (2)에서 $t_1 + t_2 + t_3 = s$이면, 또 (3)에서 $t_1t_2t_3 = s$이면,

$$
\begin{aligned}
E_{p,q} = c&(U - t_1V)(U - t_2V) \\
&\cdot (U - t_3V)
\end{aligned}
$$

인 $a, b$가 있다. $E_{p,q} \ne 0$이므로 이 직선의 식은 $E$를 나누지 않고, 일차식 $U - t_iV$의 영점은 $[t_i : 1]$이므로([[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (1), (3)의 (i)) 이 직선과 $E$의 세 교점은 $i = 1, 2, 3$에 대한 $R_i = [t_i : 1 : -at_i - b]$이다. $R_i$는 둘째 좌표가 $0$이 아니므로 $[0 : 0 : 1]$이 아닌 $E$ 위의 점이다. 매개화 항목의 (4)의 (iii)을 $E$와 $I_3$에 쓰면 이런 점 $[x : y : z]$는 $[x : y]$에서의 매개식의 값이므로 $R_i = \Theta_E(t_i)$이다.

거꾸로 $\Theta(t_1), \Theta(t_2), \Theta(t_3)$이 어떤 직선과 $F$의 세 교점이라 하자. (2)에서는 $t' = s - t_1 - t_2$, (3)에서는 $t' = s(t_1t_2)^{-1}$이라 하면 방금 보인 것에 의해 $\Theta(t_1), \Theta(t_2), \Theta(t')$도 어떤 직선과 $F$의 세 교점이다. 셋째 교점은 하나뿐이므로(군 항목의 (1)의 (i)) $\Theta(t_3) = \Theta(t')$이고, $\Theta$가 단사이므로 $t_3 = t'$이다.

**(2)와 (3)의 (iii)** (ii)에 의해 (2)에서는 $\mathsf{t}(\Theta(t_1), \Theta(t_2)) = \Theta(s - t_1 - t_2)$이다. $u, v \in k$에 대하여

$$
\begin{aligned}
&\Theta(t_0 + u) +_O \Theta(t_0 + v) \\
&\ = \mathsf{t}\bigl(\Theta(t_0), \Theta(s - 2 \cdot t_0 - u - v)\bigr) \\
&\ = \Theta(t_0 + u + v)
\end{aligned}
$$

이다. (3)에서는 $\mathsf{t}(\Theta(t_1), \Theta(t_2)) = \Theta(s(t_1t_2)^{-1})$이고, $u, v \in k^{\times}$에 대하여

$$
\begin{aligned}
&\Theta(t_0u) +_O \Theta(t_0v) \\
&\ = \mathsf{t}\bigl(\Theta(t_0), \Theta(s(t_0^2uv)^{-1})\bigr) \\
&\ = \Theta(t_0uv)
\end{aligned}
$$

이다. $t$를 $t_0 + t$로 보내는 함수는 $k$에서 $k$로, $t$를 $t_0t$로 보내는 함수는 $k^{\times}$에서 $k^{\times}$로의 전단사이고 $\Theta$도 전단사이므로 두 함수는 동형사상이다.

**(4)** 매개화 항목의 (2)의 (i)에 의해 $F$는 기약이고(두 식 $Y^2$과 $-X^3$을 모두 나누는 상수가 아닌 다항식은 없다) $[0 : 0 : 1]$은 특이점의 예의 (2)에 의해 중복도가 $2$인 특이점이다. $M = I_3$으로 두면 $G_2 = Y^2$, $G_3 = -X^3$이므로 $c = -1$, $d = 0$, $s = 0$이고 $\Theta(t) = [t : 1 : t^3]$이다. $\Theta(0) = [0 : 1 : 0]$이고 $0 + 0 + 0 = s$이므로 $\mathsf{t}(O, O) = O$이며, 군 항목의 (1)의 (iii)에 의해 $O$는 변곡점이다. 나머지는 (2)의 (iii)에 $t_0 = 0$을 넣은 것이다.

**(5)** 군 항목의 (1)의 (iii)에 의해 단순점 $Q$가 변곡점인 것은 정확히 $\mathsf{t}(Q, Q) = Q$일 때, 곧 $Q, Q, Q$가 어떤 직선과 $F$의 세 교점일 때이다. (ii)에 $t_1 = t_2 = t_3 = t$를 넣으면 조건은 (2)에서 $3 \cdot t = s$, (3)에서 $t^3 = s$이다. 표수가 $3$이 아니면 $k$에서 $3 \cdot 1 \ne 0$이므로 $3 \cdot t = s$인 $t$는 정확히 하나이다. 표수가 $3$이면 모든 $t$에서 $3 \cdot t = 0$이다. $s \ne 0$이므로 $\mathbb{C}$에서 $t^3 = s$인 $t$는 정확히 셋이다([[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (1)). $\mathbb{R}$에서 $t^3$의 부호는 $t$의 부호와 같으므로, $s > 0$이면 $t^3 = s$인 실수는 $\sqrt[3]{s}$ 하나이고 $s < 0$이면 $-\sqrt[3]{-s}$ 하나이다([[nth-root|n제곱근]]의 (1)).

**(6)** 동형사상은 $x \ne 0$이고 $2 \cdot x = 0$인 원소를 $y \ne 1$이고 $y^2 = 1$인 원소로 옮긴다. $k$의 표수가 $2$가 아니면 $k^{\times}$에는 $(-1)^2 = 1$인 $-1 \ne 1$이 있지만, $(k, +)$에서 $2 \cdot x = 0$이면 $x = 0$이다. 표수가 $2$이면 $(k, +)$에는 $2 \cdot 1 = 0$인 $1 \ne 0$이 있지만, $k^{\times}$에서 $y^2 = 1$이면 $(y - 1)^2 = 0$이므로 $y = 1$이다. 어느 경우에나 두 군은 동형이 아니다.
:::

## 예시와 반례

:::example[$Y^2Z = X^3$에서 합이 $0$인 세 점]
$k = \mathbb{Q}$라 합시다. $\Theta(t) = [t : 1 : t^3]$은 $t \ne 0$이면 좌표평면의 점 $(t^{-2}, t^{-3})$입니다. $t = 1$, $2$, $-3$의 점은 $(1, 1)$, $\bigl(\frac{1}{4}, \frac{1}{8}\bigr)$, $\bigl(\frac{1}{9}, -\frac{1}{27}\bigr)$입니다. 앞의 두 점을 지나는 직선의 기울기는 $\frac{7}{8} \div \frac{3}{4} = \frac{7}{6}$이고, $x = \frac{1}{9}$에서 직선의 $y$는 $1 - \frac{7}{6} \cdot \frac{8}{9} = -\frac{1}{27}$입니다. $1 + 2 - 3 = 0$이므로 세 점은 한 직선 위에 있습니다. $(1, 1)$에서의 접선은 $t = -2$인 점 $\bigl(\frac{1}{4}, -\frac{1}{8}\bigr)$을 지납니다.
:::

:::example[$Y^2Z = X^3 + X^2Z$에서 곱이 $1$인 세 점]
$k$의 표수가 $2$가 아니고 $F = Y^2Z - X^3 - X^2Z$라 합시다. $[0 : 0 : 1]$에서 접선은 $y = x$와 $y = -x$입니다. $X$에 $\frac{1}{2}(X - Y)$를, $Y$에 $\frac{1}{2}(X + Y)$를 대입하면 $G_2 = XY$, $G_3 = -\frac{1}{8}(X - Y)^3$이 되므로 $c = -\frac{1}{8}$, $f = \frac{1}{8}$, $s = 1$입니다. 원래 좌표로 쓰면

$$
\begin{aligned}
\Theta(t) = [&4t(t - 1) : 4t(t + 1) \\
&: (t - 1)^3]
\end{aligned}
$$

이고, $y \ne x$인 점 $[x : y : z]$에서 $t = \frac{y + x}{y - x}$입니다. $\Theta(1) = [0 : 1 : 0]$이므로 이 점을 항등원으로 하면 $\Theta$ 자체가 $k^{\times}$에서의 동형사상입니다.

$k = \mathbb{Q}$에서 $t = 2$, $3$, $\frac{1}{6}$의 점은 $(8, 24)$, $(3, 6)$, $\bigl(\frac{24}{25}, -\frac{168}{125}\bigr)$이고 세 점은 직선 $18x - 5y = 24$ 위에 있습니다. $t = -1$의 점은 $(-1, 0)$이고, $(-1)^2 = 1$이므로 군에서 위수가 $2$입니다.
:::

:::example[$\mathbb{Z}_5$ 위의 두 군]
$\mathbb{Z}_5$에서 $Y^2Z = X^3$의 단순점은 $5$개이고 군은 $(\mathbb{Z}_5, +)$와 동형입니다. $Y^2Z = X^3 + X^2Z$의 단순점은 $4$개이고 군은 $\mathbb{Z}_5^{\times}$과 동형입니다. 뒤의 단순점은 $t = 1, 2, 3, 4$에서 차례로 $[0 : 1 : 0]$, $[3 : 4 : 1]$, $[3 : 1 : 1]$, $[4 : 0 : 1]$이고, $2^2 = 4$이므로 $[3 : 4 : 1]$의 두 배는 $[4 : 0 : 1]$입니다.
:::

:::counterexample[표수가 $3$일 때 변곡점이 없는 곡선]
$k = \mathbb{Z}_3$이고 $F = Y^2Z - X^3 - X^2Y$라 합시다. $G_2 = Y^2$이고 $G_3 = -X^3 - X^2Y$이므로 $c = d = -1$이고 $s = -1 \ne 0$입니다. $G_3$이 $Y$로 나누어떨어지지 않으므로 $F$는 기약입니다. $\Theta(t) = [t : 1 : t^3 + t^2]$이고 단순점은 $[0 : 1 : 0]$, $[1 : 1 : 2]$, $[2 : 1 : 0]$ 셋입니다. (5)의 (i)에 의해 변곡점은 없습니다. 예를 들어 $[0 : 1 : 0]$에서의 접선 $z = 0$은 $[2 : 1 : 0]$에서 $F$와 한 번 더 만납니다. 군은 여전히 $(\mathbb{Z}_3, +)$와 동형이지만, 한 직선과의 세 교점의 합이 항등원이 되게 $O$를 잡을 수는 없습니다. 첨점이 있는 기약 삼차곡선에는 늘 변곡점이 있다는 말은 표수가 $3$이면 틀립니다.
:::

:::counterexample[실수에서 접선이 없는 특이점]
$\mathbb{R}$ 위의 $F = (X^2 + Y^2)Z - X^3$은 [[parametrization-of-singular-cubics|특이점이 있는 삼차곡선의 매개화]]의 예에서 본 기약 곡선이고, 특이점 $[0 : 0 : 1]$에서 접선이 하나도 없습니다. 이 점은 $\mathbb{R}$ 위에서 마디점도 곡선의 첨점도 아니므로 (2)와 (3)은 이 군에 대해 말하지 않습니다. $\mathbb{C}$로 옮기면 접선이 $x = iy$와 $x = -iy$의 둘이 되어 마디점이고, 그때의 군은 $\mathbb{C}^{\times}$과 동형입니다.
:::

## 확인 질문

:::check[(4)에서 매개변수 $t$는 점 $[x : y : z]$의 무엇입니까?]
$t = \frac{x}{y}$입니다. $\Theta(t) = [t : 1 : t^3]$의 첫째와 둘째 좌표의 비입니다. 원점과 그 점을 잇는 직선의 기울기 $\frac{y}{x}$의 역수이고, 무한원점 $[0 : 1 : 0]$에서는 $0$입니다. $\mathsf{Sm}(F)$의 점에서는 $y \ne 0$이므로 늘 정해집니다.
:::

:::check[(2)에서 $s = 0$이 되게 $M$을 다시 잡을 수 있습니까?]
표수가 $3$이 아니면 잡을 수 있습니다. $X$ 자리에 $X - \frac{d}{3c}Y$를 넣으면 $G_2 = \alpha Y^2$은 그대로이고 $G_3$의 $X^2Y$의 계수가 $0$이 됩니다. 표수가 $3$이고 $d \ne 0$이면 잡을 수 없습니다. $s = 0$이면 (5)의 (i)에 의해 단순점이 모두 변곡점인데, 변곡점인지는 $M$과 관계없는 성질이고 $s \ne 0$인 $M$에서 변곡점이 없다는 것이 나오기 때문입니다.
:::

:::check[마디점이 있는 곡선에서 $[1 : 0]$과 $[0 : 1]$에 대응하는 점은 왜 군에 없습니까?]
$G_2 = \alpha XY$가 이 두 방향에서 $0$이므로 $\psi$의 값이 특이점 $P$입니다. 두 방향은 마디점에서의 두 접선이고, 접선은 $P$에서 이미 세 번 만나 다른 교점을 갖지 않습니다. 매개변수로 보면 $t$가 $0$인 자리와 $\mathbb{P}^1(k)$에서 $k$에 들지 않는 자리입니다.
:::
