---
title: 타원곡선의 덧셈과의 일치
title_en: Agreement with the Addition on an Elliptic Curve
aliases: [타원곡선과 삼차곡선의 군, 타원곡선 덧셈의 기하, 사영평면에서 본 타원곡선, plane cubic and elliptic curve, geometric group law on an elliptic curve]
kind: theorem
field: algebraic-geometry
msc: ["14H52"]
level: undergrad
proof: full
summary: 표수가 2도 3도 아닌 체 위의 타원곡선 (a, b)의 점에 삼차곡선 Y²Z = X³ + aXZ² + bZ³ 의 점을 대응시키는 전단사는, 식으로 정한 타원곡선의 덧셈을 직선의 셋째 교점으로 정한 덧셈으로 옮기는 군의 동형사상이다. 변곡점이 있고 특이점이 없는 삼차곡선의 군은 모두 어떤 타원곡선의 군과 동형이다.
requires: [field, characteristic-of-a-ring, ring-homomorphism, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, binary-forms, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, plane-algebraic-curve, line-and-plane-curve, multiplicity-of-a-point-on-a-curve, inflection-point, weierstrass-form-of-a-cubic, group-law-on-a-plane-cubic, change-of-origin-on-a-cubic, hessian-curve, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, group, group-isomorphism, injective-surjective-bijective]
sources:
  - ref: nuida-group-law-elliptic-curves
    loc: "2절 Preliminaries, p.3 마지막 두 문단과 p.4, 식 (1), (2)"
    checked: original
    note: "출처는 사영평면의 바이어슈트라스 꼴 곡선에서 무한원점 O = [0 : 1 : 0] 과 셋째 교점 P ∗ Q 를 쓰고, −P = P ∗ O 를 좌표로 적은 식 (1)을 준다. a₁ = a₃ = 0 이면 이 항목에서 𝐨, R, −R 이 한 직선 위에 있다는 것과 같다. 출처는 P ∗ Q 의 좌표의 식을 쓰지 않는다고 적으므로, 좌표의 식으로 정한 덧셈과 맞추는 계산은 이 항목이 직접 한다."
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, Theorem 6.2.2 뒤의 문단과 Proposition 6.2.4, p.126–127; 6.6절 Exercises, 6.1, p.146"
    checked: original
    note: "출처는 식으로 정한 덧셈을, 두 점을 지나는 직선과 곡선의 셋째 교점을 x축에 대해 뒤집은 것으로 풀이하고, 두 점의 x좌표가 다를 때를 명제로 증명한다. 두 점 가운데 하나가 무한원점일 때, 서로 역원일 때, 두 점이 같을 때는 'suitable interpretation' 이 필요하다고 적는다. 이 항목은 사영평면과 중복도로 그 경우까지 한꺼번에 진술한다. 연습문제 6.1 은 −16(4a³ + 27b²) = 0 인 방정식의 해와 O 의 집합에 군 구조를 주려 할 때 무엇이 잘못되는지 묻는다. 반례 '특이점이 있는 $C_{0,0}$'이 그런 방정식이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., p.45, Exercise 2"
    checked: original
    note: "연습문제 2 는 y²z = (x − α₁z)(x − α₂z)(x − α₃z) 와 O = (0 : 1 : 0) 에서 A + B 의 좌표를 직선의 매개식과 근의 합으로 구하게 한다. (2)의 증명에서 두 점의 x좌표가 다른 경우의 계산이 이것과 같은 방법이다."
  - ref: mathlib4-projective-space
    loc: "Mathlib/AlgebraicGeometry/EllipticCurve/Projective/Point.lean, toAffineLift_add (Point.lean:556–558), toAffineAddEquiv (Point.lean:562–580)"
    checked: original
    note: "출처는 사영 좌표로 쓴 점의 군과 좌표평면의 점에 무한원점을 더한 군 사이의 덧셈을 지키는 전단사를 형식적으로 증명한다. 출처의 사영 쪽 덧셈은 좌표의 식으로 정한 것이고, 이 항목의 사영 쪽 덧셈은 셋째 교점으로 정한 것이다."
  - ref: zwegers-group-law
    loc: "2절의 Lemma 1.1 의 증명, p.2; 4절의 첫 문단, p.5"
    checked: original
    note: "출처는 두 점을 지나는 직선(두 점이 같으면 접선)의 셋째 교점이 −(P₁ + P₂) 이고, 두 점이 서로 역원이면 세로 직선의 셋째 교점이 무한원점 O 라고 풀이한다. Lemma 1.1 의 증명은 직선의 식을 넣은 삼차식의 근으로 셋째 점을 얻는다. (2)의 증명과 같은 방법이다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, 사영평면의 곡선 C_A 와 덧셈의 좌표식, p.2–3"
    checked: original
    note: "출처는 곡선 y²z = x³ − A²xz² 의 덧셈을 셋째 교점으로 정한 뒤 좌표의 식을 적는다. (2)에서 (a, b) = (−A², 0) 인 경우이다."
  - ref: li-mordell-weil
    loc: "1절 Basic Properties of Elliptic Curves, Definition 1.3, p.2; Remark 1, p.4"
    checked: original
    note: "출처는 덧셈을 셋째 교점으로 정하고, Remark 1 에서 일반 바이어슈트라스 꼴의 좌표식을 계산 없이 적는다. a₁ = a₂ = a₃ = 0 이면 (2)가 맞추는 두 덧셈이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $k$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 점의 집합 $E_{a,b}(k)$, 무한원점 $\mathbf{o}$, 좌표를 갖는 점, $\varphi_*$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈과 정수배는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. 삼차곡선
$$
\begin{aligned}
C_{a,b} &= Y^2Z - X^3 \\
&\quad - aXZ^2 - bZ^3
\end{aligned}
$$
은 [[weierstrass-form-of-a-cubic|변곡점이 있는 삼차곡선의 꼴]]의 것이고, 단순점의 집합 $\mathsf{Sm}$, 셋째 교점 $\mathsf{t}$, 덧셈 $+_O$, "직선과 곡선의 세 교점"은 [[group-law-on-a-plane-cubic|삼차곡선 위의 군]]의 것이다. $O = [0 : 1 : 0]$이라 하자. $\mathbf{o}$는 체 $k$마다 정한 대상이고 $O$는 [[projective-plane-over-a-field|사영평면]] $\mathbb{P}^2(k)$의 점이므로 둘을 같다고 하지 않는다.

1. (점의 대응) $C_{a,b}$는 기약이고 특이점이 없으며 $\mathsf{Sm}(C_{a,b}) = \mathbf{Z}_{\mathbb{P}}(C_{a,b})$이다. $O$는 $C_{a,b}$의 [[inflection-point|변곡점]]이다. 함수 $\Psi : E_{a,b}(k) \to \mathsf{Sm}(C_{a,b})$를
   $$
   \begin{aligned}
   \Psi(\mathbf{o}) &= [0 : 1 : 0], \\
   \Psi((x, y)) &= [x : y : 1]
   \end{aligned}
   $$
   로 정하면 $\Psi$는 [[injective-surjective-bijective|전단사]]이다.
2. (덧셈의 일치) $\Psi$는 군 $(E_{a,b}(k), +)$에서 군 $(\mathsf{Sm}(C_{a,b}), +_O)$로의 [[group-isomorphism|동형사상]]이다. 곧 모든 $P, Q \in E_{a,b}(k)$에서
   $$
   \Psi(P + Q) = \Psi(P) +_O \Psi(Q)
   $$
   이다. 또 $\Psi(-P) = \mathsf{t}(O, \Psi(P))$이고 $\Psi(-(P + Q)) = \mathsf{t}(\Psi(P), \Psi(Q))$이다.
3. (한 직선 위의 세 점) $P, Q, R \in E_{a,b}(k)$에 대하여 $P + Q + R = \mathbf{o}$인 것은 정확히 $\Psi(P), \Psi(Q), \Psi(R)$이 어떤 직선과 $C_{a,b}$의 세 교점일 때이다. $3 \cdot P = \mathbf{o}$인 것은 정확히 $\Psi(P)$가 $C_{a,b}$의 변곡점일 때이다.
4. (체를 옮기기) $K$가 체이고 $\varphi : k \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이며 $\Psi_K$가 $K$ 위의 타원곡선 $(\varphi(a), \varphi(b))$에 대한 (1)의 함수이면, 모든 $P \in E_{a,b}(k)$에서 $\Psi_K(\varphi_*(P)) = \varphi(\Psi(P))$이다.
5. (변곡점이 있는 삼차곡선) $C \in k[X, Y, Z]$가 $3$차 곡선이고 $k$ 위에서 특이점이 없으며 변곡점 $O_1$이 있다고 하자. 그러면 $C$는 기약이고, $M[0 : 1 : 0] = O_1$이고 $C \circ M = e\,C_{a',b'}$인 $M \in GL_3(k)$와 $e \ne 0$, $k$ 위의 타원곡선 $(a', b')$이 있다. $(a', b')$에 대한 (1)의 함수를 $\Psi'$이라 하면, $P$를 $M\Psi'(P)$로 보내는 함수는 $(E_{a',b'}(k), +)$에서 $(\mathsf{Sm}(C), +_{O_1})$로의 동형사상이다. 따라서 $C$ 위의 모든 점 $O'$에 대하여 $(\mathsf{Sm}(C), +_{O'}) \cong E_{a',b'}(k)$이다.
:::

:::english
Let $k$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $k$. The set of points $E_{a,b}(k)$, the point at infinity $\mathbf{o}$, points with coordinates, and $\varphi_*$ are those of the entry on points of an elliptic curve; addition and integer multiples are those of the entry on the group law on an elliptic curve. The cubic $C_{a,b} = Y^2Z - X^3 - aXZ^2 - bZ^3$ is that of the entry on cubics with an inflection point; the set $\mathsf{Sm}$ of simple points, the third intersection point $\mathsf{t}$, the addition $+_O$, and "the three intersection points of a line and a curve" are those of the entry on the group law on a plane cubic. Let $O = [0 : 1 : 0]$. Since $\mathbf{o}$ is an object chosen for each field $k$ while $O$ is a point of the projective plane $\mathbb{P}^2(k)$, we do not identify the two.

1. (Correspondence of points) $C_{a,b}$ is irreducible and has no singular point, and $\mathsf{Sm}(C_{a,b}) = \mathbf{Z}_{\mathbb{P}}(C_{a,b})$. The point $O$ is an inflection point of $C_{a,b}$. The map $\Psi : E_{a,b}(k) \to \mathsf{Sm}(C_{a,b})$ defined by $\Psi(\mathbf{o}) = [0 : 1 : 0]$ and $\Psi((x, y)) = [x : y : 1]$ is a bijection.
2. (Agreement of the additions) $\Psi$ is an isomorphism from the group $(E_{a,b}(k), +)$ to the group $(\mathsf{Sm}(C_{a,b}), +_O)$. That is, $\Psi(P + Q) = \Psi(P) +_O \Psi(Q)$ for all $P, Q \in E_{a,b}(k)$. Moreover $\Psi(-P) = \mathsf{t}(O, \Psi(P))$ and $\Psi(-(P + Q)) = \mathsf{t}(\Psi(P), \Psi(Q))$.
3. (Three points on a line) For $P, Q, R \in E_{a,b}(k)$ we have $P + Q + R = \mathbf{o}$ if and only if $\Psi(P), \Psi(Q), \Psi(R)$ are the three intersection points of some line and $C_{a,b}$. We have $3 \cdot P = \mathbf{o}$ if and only if $\Psi(P)$ is an inflection point of $C_{a,b}$.
4. (Change of field) Let $K$ be a field, $\varphi : k \to K$ a ring homomorphism with $\varphi(1) = 1$, and $\Psi_K$ the map of (1) for the elliptic curve $(\varphi(a), \varphi(b))$ over $K$. Then $\Psi_K(\varphi_*(P)) = \varphi(\Psi(P))$ for every $P \in E_{a,b}(k)$.
5. (Cubics with an inflection point) Let $C \in k[X, Y, Z]$ be a curve of degree $3$ that has no singular point over $k$ and has an inflection point $O_1$. Then $C$ is irreducible, and there are $M \in GL_3(k)$ with $M[0 : 1 : 0] = O_1$, an element $e \ne 0$, and an elliptic curve $(a', b')$ over $k$ such that $C \circ M = e\,C_{a',b'}$. If $\Psi'$ is the map of (1) for $(a', b')$, then the map sending $P$ to $M\Psi'(P)$ is an isomorphism from $(E_{a',b'}(k), +)$ to $(\mathsf{Sm}(C), +_{O_1})$. Hence $(\mathsf{Sm}(C), +_{O'}) \cong E_{a',b'}(k)$ for every point $O'$ of $C$.
:::

## 직관

[[addition-on-elliptic-curve|타원곡선의 덧셈]]은 경우를 셋으로 나누어 식으로 정했습니다. 삼차곡선 위의 군은 직선을 두 번 긋는 것으로 정했습니다. 둘이 같은 덧셈이라는 것이 이 항목입니다.

식으로 정한 덧셈의 경우 나누기는 사영평면에서 보면 직선의 종류를 나눈 것입니다. 두 점의 합이 $\mathbf{o}$가 되는 경우 (나)는 세로 직선이고, 세로 직선은 모두 무한원점 $[0 : 1 : 0]$을 지납니다. 무한원점과 자기 자신을 더할 때의 직선은 그 점에서의 접선인 무한원직선입니다. 기울기가 있는 직선이 경우 (다)입니다. 어느 직선에서든 세 교점을 중복도까지 세어 합하면 항등원이 됩니다.

(다)에서 셋째 점의 $y$좌표의 부호를 바꾸는 까닭도 보입니다. $\Psi(P)$와 $\Psi(Q)$의 셋째 교점은 합이 아니라 합의 부호를 바꾼 점입니다. $O$와 이 점을 잇는 직선은 세로이므로, 한 번 더 셋째 교점을 잡으면 $y$좌표의 부호가 바뀝니다.

증명은 $E_{a,b}(k)$의 결합법칙을 쓰지 않습니다. $\Psi$가 덧셈을 덧셈으로 옮기는 전단사라는 것만 확인하면 결합법칙이 삼차곡선 쪽에서 넘어오므로, 케일리–바카라크 정리에서 얻는 타원곡선의 결합법칙의 다른 증명이 됩니다.

## 증명

:::idea
모든 $P$, $Q$에서 $\Psi(P)$, $\Psi(Q)$, $\Psi(-(P + Q))$가 한 직선과의 세 교점이라는 것을 직선의 매개식을 넣어 확인한다. $O$가 변곡점이므로 이 세 점의 합은 $O$이고, $Q = \mathbf{o}$를 넣으면 $\Psi(-P)$가 $\Psi(P)$의 역원임을 얻는다.
:::

:::hint
$P + Q$를 바로 비교하지 말고 $-(P + Q)$를 비교해 보십시오. 세 점 $P$, $Q$, $-(P + Q)$를 지나는 직선은 어떤 직선입니까? $P$나 $Q$가 $\mathbf{o}$일 때는 세 점이 $\mathbf{o}$, $R$, $-R$ 꼴이 됩니다.
:::

:::proof
$C = C_{a,b}$로 쓴다. "꼴 항목"은 변곡점이 있는 삼차곡선의 꼴, "군 항목"은 삼차곡선 위의 군을 뜻한다.

**(1)** 꼴 항목의 (2)에 의해 $C$는 기약이고, $(a, b)$가 타원곡선이므로 그 (3)의 (i)에 의해 특이점이 없다. 그래서 $C$ 위의 점은 모두 [[multiplicity-of-a-point-on-a-curve|단순점]]이다. 꼴 항목의 (1)에 의해 $O$는 변곡점이고, $C$ 위의 점은 $O$와 $y^2 = x^3 + ax + b$인 $[x : y : 1]$이 전부이며, $O$의 셋째 좌표는 $0$이다. 서로 다른 $(x, y)$는 서로 다른 점 $[x : y : 1]$을 준다(사영평면의 (3)의 (i)). 그러므로 $\Psi$는 전단사이다.

**세 교점.** 모든 $P, Q \in E_{a,b}(k)$에서

$$
\Psi(P),\ \Psi(Q),\ \Psi(-(P + Q))
$$

가 어떤 직선과 $C$의 세 교점임을 보인다. [[line-and-plane-curve|직선과 곡선의 교점]]의 표기로, 서로 다른 두 점 $[p]$, $[q]$를 지나는 [[lines-in-the-projective-plane|직선]]의 매개식을 넣은 $C_{p,q} \in k[U, V]$를 구한다. $C_{p,q}$가 $0$이 아니고 일차식 셋의 곱에 상수를 곱한 것이면, 직선의 식은 $C$를 나누지 않고(그 항목의 (2)), 직선 위에서 $[sp + tq]$에서의 $C$의 중복도는 $C_{p,q}$에서 $[s : t]$의 중복도(그 항목의 (4)), 곧 세 일차식 가운데 $[s : t]$를 영점으로 갖는 것의 개수이다([[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (1)과 (3)의 (i)). 따라서 세 일차식의 영점이 정하는 세 점이 직선과 $C$의 세 교점이다.

*경우 1. $P = Q = \mathbf{o}$.* $P + Q = \mathbf{o}$이므로 세 점은 모두 $O$이다. $p = (1, 0, 0)$, $q = (0, 1, 0)$이면 $C_{p,q} = -U^3$이다. $U$의 영점은 $[0 : 1]$이고 이것은 $[q] = O$이다.

*경우 2. $P$와 $Q$ 가운데 하나만 $\mathbf{o}$이거나, 둘 다 좌표를 갖고 $Q = -P$이다.* 좌표를 갖는 점 $R = (x_0, y_0)$에 대하여 세 점 $P$, $Q$, $-(P + Q)$는 순서를 빼면 $\mathbf{o}$, $R$, $-R$이다. 실제로 $P = \mathbf{o}$이면 $P + Q = Q$이고, $Q = \mathbf{o}$이면 $P + Q = P$이며, $Q = -P$이면 $P + Q = \mathbf{o}$이고 $-\mathbf{o} = \mathbf{o}$이다. $p = (0, 1, 0)$, $q = (x_0, 0, 1)$로 두면

$$
\begin{aligned}
C_{p,q} &= C(x_0V, U, V) \\
&= U^2V - (x_0^3 + ax_0 + b)V^3 \\
&= V(U - y_0V)(U + y_0V)
\end{aligned}
$$

이다. $V$, $U - y_0V$, $U + y_0V$의 영점은 $[1 : 0]$, $[y_0 : 1]$, $[-y_0 : 1]$이고, 이들이 정하는 점은 차례로 $O = \Psi(\mathbf{o})$, $[x_0 : y_0 : 1] = \Psi(R)$, $[x_0 : -y_0 : 1] = \Psi(-R)$이다. $y_0 = 0$이면 뒤의 두 점이 같고 그 중복도가 $2$이다.

*경우 3. $P = (x_1, y_1)$, $Q = (x_2, y_2)$가 좌표를 갖고 $Q \ne -P$이다.* $\lambda = \lambda(P, Q)$와 $x_3$, $y_3$을 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 것이라 하면 $P + Q = (x_3, y_3)$이고 $-(P + Q) = (x_3, -y_3)$이다. $\nu = y_1 - \lambda x_1$이라 하자. 그 항목의 (1)에 의해 $k[X]$에서

$$
\begin{aligned}
&(\lambda X + \nu)^2 - X^3 - aX - b \\
&\ = -(X - x_1)(X - x_2)(X - x_3)
\end{aligned}
$$

이다. $p = (1, \lambda, 0)$, $q = (0, \nu, 1)$로 두면

$$
\begin{aligned}
C_{p,q} &= C(U, \lambda U + \nu V, V) \\
&= (\lambda U + \nu V)^2V - U^3 \\
&\quad - aUV^2 - bV^3
\end{aligned}
$$

이다. 이것과 $-(U - x_1V)(U - x_2V)(U - x_3V)$는 둘 다 $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이고, $U$에 $X$를, $V$에 $1$을 넣으면 위의 등식의 양쪽이 된다. $3$차 동차다항식의 계수는 이렇게 얻은 다항식의 계수가 정하므로 둘은 같다. 일차식의 영점 $[x_i : 1]$이 정하는 점은 $[x_i : \lambda x_i + \nu : 1]$이다. $\lambda x_i + \nu = y_1 + \lambda(x_i - x_1)$이므로 그 항목의 (1)과 (2)에 의해 이 값은 $i = 1, 2, 3$에서 차례로 $y_1$, $y_2$, $-y_3$이다. 따라서 세 점은 $\Psi(P)$, $\Psi(Q)$, $\Psi(-(P + Q))$이다.

**(2)** $+_O$를 $+$로 쓴다. $O$가 변곡점이므로 군 항목의 (5)의 (ii)에 의해 모든 $P$, $Q$에서

$$
\begin{aligned}
&\Psi(P) + \Psi(Q) \\
&\quad + \Psi(-(P + Q)) = O
\end{aligned}
$$

이다. $Q = \mathbf{o}$이면 $\Psi(Q) = O$이고 $P + Q = P$이므로 $\Psi(-P) = -\Psi(P)$이다. $P$ 자리에 $P + Q$를 넣으면 $\Psi(-(P + Q)) = -\Psi(P + Q)$이다. 그러므로 위의 등식에서 $\Psi(P + Q) = \Psi(P) + \Psi(Q)$가 나온다. (1)에 의해 $\Psi$는 전단사이므로 동형사상이다.

군 항목의 (5)의 (ii)에 의해 $-\Psi(P) = \mathsf{t}(\Psi(P), O)$이고 그 (1)의 (ii)에 의해 $\mathsf{t}$의 두 점은 바꾸어도 되므로 $\Psi(-P) = \mathsf{t}(O, \Psi(P))$이다. 마지막 등식은 위에서 보인 세 교점과 $\mathsf{t}$의 정의이다.

**(3)** (2)에 의해 $P + Q + R = \mathbf{o}$는 $\Psi(P) + \Psi(Q) + \Psi(R) = O$와 같고, 군 항목의 (5)의 (ii)에 의해 이것은 $\Psi(P)$, $\Psi(Q)$, $\Psi(R)$이 어떤 직선과 $C$의 세 교점이라는 것과 같다. 또 $3 \cdot P = \mathbf{o}$는 $3 \cdot \Psi(P) = O = \mathsf{t}(O, O)$와 같으므로, 군 항목의 (5)의 (i)에 의해 $\Psi(P)$가 변곡점이라는 것과 같다.

**(4)** $\varphi(\Psi(\mathbf{o})) = [0 : 1 : 0]$이고 이것은 $K$의 무한원점의 $\Psi_K$에서의 값이다. $P = (x, y)$이면 양쪽이 모두 $[\varphi(x) : \varphi(y) : 1]$이다.

**(5)** 꼴 항목의 (5)에 의해 $C$는 기약이고, (4)에 의해 진술의 $M$, $e$, $a'$, $b'$이 있다. $C$에 특이점이 없으므로 같은 항목의 (5)에 의해 $4a'^3 + 27b'^2 \ne 0$이고 $(a', b')$은 타원곡선이다. (2)에 의해 $\Psi'$은 $(\mathsf{Sm}(C_{a',b'}), +_O)$로의 동형사상이다. $e\,C_{a',b'}$과 $C_{a',b'}$은 같은 집합과 같은 덧셈을 정하고, $M$이 정하는 [[projective-transformation|사영변환]]은 $(\mathsf{Sm}(C \circ M), +_O)$에서 $(\mathsf{Sm}(C), +_{O_1})$로의 동형사상이다(군 항목의 (6)의 (i)). 둘을 합성한 것이 진술의 함수이고, 동형사상의 합성은 동형사상이다([[group-isomorphism|군의 동형]]의 (2)). $O'$이 $C$ 위의 점이면 특이점이 없으므로 단순점이고, [[change-of-origin-on-a-cubic|삼차곡선에서 항등원으로 삼는 점의 변경]]의 (2)에 의해 $(\mathsf{Sm}(C), +_{O_1}) \cong (\mathsf{Sm}(C), +_{O'})$이다.
:::

## 예시와 반례

:::example[$y^2 = x^3 - 21x + 29$에서 두 덧셈]
$k = \mathbb{Q}$, $(a, b) = (-21, 29)$라 합시다. $4a^3 + 27b^2 = -14337 \ne 0$입니다. $P = (1, 3)$, $Q = (4, 3)$이면 기울기가 $0$이므로 식으로 구한 합은 $x_3 = 0 - 1 - 4 = -5$, $y_3 = -3$에서 $P + Q = (-5, -3)$입니다.

사영평면에서는 $[1 : 3 : 1]$과 $[4 : 3 : 1]$을 지나는 직선이 $y = 3z$이고, $C_{a,b}$에 $Y = 3Z$를 넣으면

$$
\begin{aligned}
&-X^3 + 21XZ^2 - 20Z^3 \\
&\ = -(X - Z)(X - 4Z)(X + 5Z)
\end{aligned}
$$

이므로 셋째 교점은 $[-5 : 3 : 1]$입니다. 이 점과 $[0 : 1 : 0]$을 지나는 직선 $x = -5z$의 셋째 교점은 $[-5 : -3 : 1]$이고, 이것이 $\Psi(P + Q)$입니다.
:::

:::example[같은 곡선에서 접선과 다른 항등원]
앞의 예에서 $P = (1, 3)$의 기울기는 $\lambda(P, P) = \frac{3 - 21}{6} = -3$이고 접선은 $y = -3x + 6z$입니다. 셋째 교점은 $[7 : -15 : 1]$이므로 $2 \cdot P = (7, 15)$입니다. 실제로 $343 - 147 + 29 = 225 = 15^2$입니다.

이번에는 $O' = \Psi(P)$를 항등원으로 합시다. $Q = (4, 3)$, $R = (-5, 3)$이라 하면 $P$, $Q$, $R$의 상이 한 직선과의 세 교점이므로 $\mathsf{t}(\Psi(Q), \Psi(R)) = \Psi(P)$이고, $\Psi(Q) +_{O'} \Psi(R) = \mathsf{t}(\Psi(P), \Psi(P)) = [7 : -15 : 1]$입니다. $[0 : 1 : 0]$을 항등원으로 하면 $\Psi(Q) +_O \Psi(R) = \Psi(-P) = [1 : -3 : 1]$이므로 값이 다릅니다. (5)의 마지막 문장은 두 군이 동형이라는 것이지 같은 덧셈이라는 것이 아닙니다.
:::

:::counterexample[유리수점은 있지만 유리수 변곡점이 없는 곡선]
$\mathbb{Q}$ 위의 $C = X^3 + 2Y^3 - 3Z^3$은 $[1 : 1 : 1]$을 지납니다. 편도함수 $3X^2$, $6Y^2$, $-9Z^2$이 한 점에서 모두 $0$이 되는 일이 없으므로 특이점이 없습니다. $D_C$는 대각성분이 $6X$, $12Y$, $-18Z$인 대각행렬이므로 헤세 행렬식은 $-1296XYZ$이고, 변곡점이 있다면 $x$, $y$, $z$ 가운데 $0$이 있습니다([[hessian-curve|헤세 곡선과 변곡점]]의 (5)). 그런데 $2$, $3$, $\frac{3}{2}$은 유리수의 세제곱이 아니고 부호를 바꾸어도 그러므로 그런 유리수점은 없습니다. 이 곡선에는 (5)의 가정이 성립하지 않아, (5)는 이 곡선의 군에 대해 아무것도 말하지 않습니다.
:::

:::counterexample[특이점이 있는 $C_{0,0}$]
$Y^2Z = X^3$에서는 $4a^3 + 27b^2 = 0$이므로 $(0, 0)$은 타원곡선이 아니고 $E_{0,0}(k)$가 정의되지 않습니다. $y^2 = x^3$의 해 전체에 무한원점을 더한 집합을 써도 (1)이 그대로 성립하지 않습니다. $(0, 0)$에 대응하는 $[0 : 0 : 1]$이 특이점이라 $\mathsf{Sm}(C_{0,0})$에 들지 않기 때문입니다.
:::

## 확인 질문

:::check[$\Psi(\mathbf{o})$ 대신 $\Psi(\mathbf{o}) = \mathbf{o}$라고 쓰면 안 되는 까닭은 무엇입니까?]
$\mathbf{o}$는 $k \times k$에 들지 않는다는 성질만 쓰려고 체마다 하나 정해 둔 대상이고, $[0 : 1 : 0]$은 $k^3 - \{0\}$의 [[projective-plane-over-a-field|동치류]]이기 때문입니다. 둘이 같은지는 정의에서 따질 일이 아니고, $\Psi$가 하나를 다른 하나로 보낸다는 것으로 충분합니다. (4)가 말하는 것도 체를 옮길 때 이 대응이 어긋나지 않는다는 것입니다.
:::

:::check[$y$좌표가 $0$인 점 $R$에서 $\Psi(R)$을 지나는 접선은 어떤 직선입니까?]
$R = (x_0, 0)$이면 $-R = R$이므로 $\mathbf{o}$, $R$, $R$의 상이 직선 $x = x_0z$와 $C_{a,b}$의 세 교점입니다(증명의 경우 2). 이 직선 위에서 $\Psi(R)$의 중복도가 $2$이므로 이것이 접선입니다. 좌표평면에서 보면 세로 접선이고, $2 \cdot R = \mathbf{o}$라는 것과 같은 말입니다.
:::
