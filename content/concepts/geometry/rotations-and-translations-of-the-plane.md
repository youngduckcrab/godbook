---
title: 회전과 평행이동
title_en: Rotations and Translations of the Plane
aliases: [회전각, 점대칭, 점에 대한 반사, 두 반사의 합성, 회전의 합성, rotation about a point, translation, point reflection, half-turn, composition of two reflections]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "평행이동 trs_v 는 v 를 더하는 사상이고, 회전 turn_{P,θ}는 점 P 를 그대로 두고 P 에서 뻗은 벡터에 exp(iθ)를 곱하는 사상이다. 도는 방향을 지키는 등거리사상은 이 둘뿐이다. 만나는 두 직선에 대한 반사를 이어서 하면 두 직선이 이루는 각의 두 배만큼 도는 회전이 되고, 평행한 두 직선이면 거리의 두 배만큼 가는 평행이동이 된다."
requires: [real-number-arithmetic, order-properties-of-reals, function-composition, inverse-function, complex-field, complex-conjugate, modulus-of-complex-number, periodicity-of-trigonometric-functions, unit-circle-parametrization, addition-law-of-complex-exponential, polar-form, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, directed-angle, perpendicular-lines-and-feet, parallel-lines-and-transversals, isometries-of-the-plane, reflection-in-a-line]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "2 Axioms, F Reflection across a point, 2.13 Lemma, 2.14 Proposition, p.22–23; 5 Perpendicular lines, D Reflection across a line, 5.9 Exercise, p.39; 7 Parallel lines, A Reflection across a point, 7.6 Proposition, 7.7 Exercise, 7.8 Theorem, p.51"
    checked: original
    note: "2.13 뒤의 정의는 점 O 에 대한 반사를 O 가 두 점의 중점이 되는 것으로 정하고, 2.14 는 그것이 motion 임을 증명한다. (5)의 점대칭이다. 5.9 는 P 를 두 직선 (AB), (BC)에 대해 반사한 점 X, Y 에 대하여 ∡XBY ≡ 2·∡ABC 임을 보이라는 연습문제이고, (3)의 (i)이 말하는 회전각과 같은 사실이다. 7.6 은 점에 대한 반사가 direct motion 이라는 것, 7.7 은 직각을 이루는 두 직선에 대한 반사의 합성이 점에 대한 반사라는 것으로 (5)에 해당한다. 7.8 은 점 Q 를 지나는 직선과 점 P 를 지나는 직선이 평행한 것이 [PQ]의 중점에 대해 서로 반사인 것과 같다는 정리로, (5)의 직선에 관한 말과 견줄 수 있다."
  - ref: hol-light-plane-geometry
    loc: "REFLECT2D_COMPOSE, rotate_about, REFLECT_ACROSS_COMPOSE, 100/morley.ml:15–47"
    checked: original
    note: "점 a 둘레로 t 만큼 도는 회전을 a + rotate2d t (x − a)로 정의하고, a 를 지나는 두 직선에 대한 반사의 합성이 a 둘레로 편각의 두 배만큼 도는 회전임을 증명한다. (3)의 (i)과 같은 진술이다."
  - ref: planetmath-geometry
    loc: "determining rotations and reflections in ℝ², 51A15-DeterminingRotationsAndReflectionsInmathbbR2.tex:33–49; Euclidean transformation, 51A10-EuclideanTransformation.tex:64–84"
    checked: original
    note: "앞의 항목은 한 점 둘레의 회전의 좌표 식을, 그 점을 원점으로 옮겨 돌리고 되돌리는 방법으로 구한다. 뒤의 항목은 평행이동을 벡터 하나를 더하는 변환으로, 회전을 행렬식이 1 인 직교변환으로 설명한다."
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, H Elementary transformations, p.152"
    checked: original
    note: "출처는 z ↦ z + w 를 parallel translation, z ↦ w·z 를 중심이 0 인 rotational homothety 라 부른다. |w| = 1 이면 뒤의 사상이 0 둘레의 회전이다."
  - ref: mathlib4-euclidean-geometry
    loc: "Equiv.pointReflection_midpoint_left, Mathlib/LinearAlgebra/AffineSpace/Midpoint.lean:69; Orientation.rotation_rotation, rotation_pi, rotation_oangle_eq_iff_norm_eq, Mathlib/Geometry/Euclidean/Angle/Oriented/Rotation.lean:143, 129, 269"
    checked: original
    note: "첫 정리는 중점에 대한 점대칭이 한 끝점을 다른 끝점으로 옮긴다는 것으로 (5)의 첫 부분이다. 나머지는 벡터의 회전에 관한 것으로, 차례로 회전각이 더해진다는 (2)의 (ii), π 만큼 도는 회전이 부호를 바꾸는 것이라는 (5), 길이가 같은 두 벡터를 옮기는 회전에 관한 (4)를 중심이 0 일 때 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 방향각 $\operatorname{dang}$은 [[directed-angle|방향각]], 수선의 발은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 등거리사상과 도는 방향을 지킨다는 말은 [[isometries-of-the-plane|평면의 등거리사상]], 반사 $\operatorname{Ref}_\ell$은 [[reflection-in-a-line|직선에 대한 반사]]의 것이다. 편각 전체의 집합 $\arg z$는 [[polar-form|극형식과 편각]], $2\pi\mathbb{Z}$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다. 합성 $f \circ g$는 $g$를 먼저 하고 $f$를 나중에 하는 것이다.

**정의.** $v$, $P$, $Z$가 복소수이고 $\theta$가 실수라 하자.
$$
\begin{aligned}
\operatorname{trs}_v(Z) &= Z + v, \\
\operatorname{turn}_{P,\theta}(Z) &= P + \exp(i\theta)(Z - P)
\end{aligned}
$$
로 두고, 함수 $\operatorname{trs}_v : \mathbb{C} \to \mathbb{C}$를 $v$만큼의 **평행이동**(translation), $\operatorname{turn}_{P,\theta} : \mathbb{C} \to \mathbb{C}$를 $P$ 둘레의 **회전**(rotation), $P$를 그 **중심**, $\theta$를 그 **회전각**이라 한다. $\operatorname{turn}_{P,\theta} = \operatorname{turn}_{P,\theta'}$인 것은 정확히 $\theta - \theta' \in 2\pi\mathbb{Z}$일 때이다. $\operatorname{trs}_0$과 $\operatorname{turn}_{P,0}$은 항등함수이다.

다음이 성립한다. $P$, $Q$, $A$, $A'$, $Z$는 평면의 점, $v$, $w$는 복소수, $\theta$, $\varphi$는 실수, $\ell$, $\ell'$은 직선이다.

1. (**도는 방향을 지키는 등거리사상**) 평행이동과 회전은 도는 방향을 지키는 등거리사상이다. 거꾸로 $u \in \mathbb{T}$이고 모든 점 $Z$에서 $f(Z) = uZ + v$라 하자. $u = 1$이면 $f = \operatorname{trs}_v$이다. $u \ne 1$이면
   $$
   \begin{gathered}
   f = \operatorname{turn}_{P,\theta}, \\
   P = \frac{v}{1 - u}, \quad \theta \in \arg u
   \end{gathered}
   $$
   이다. $v \ne 0$이면 $\operatorname{trs}_v$에는 고정점이 없고, $\theta \notin 2\pi\mathbb{Z}$이면 $\operatorname{turn}_{P,\theta}$의 고정점은 $P$ 하나뿐이다.
2. (합성)
   - (i) $\operatorname{trs}_v \circ \operatorname{trs}_w = \operatorname{trs}_{v + w}$이고 $\operatorname{trs}_v$의 역함수는 $\operatorname{trs}_{-v}$이다.
   - (ii) $\operatorname{turn}_{P,\theta} \circ \operatorname{turn}_{P,\varphi} = \operatorname{turn}_{P,\theta + \varphi}$이고 $\operatorname{turn}_{P,\theta}$의 역함수는 $\operatorname{turn}_{P,-\theta}$이다.
   - (iii) $\theta + \varphi \notin 2\pi\mathbb{Z}$이면 $\operatorname{turn}_{P,\theta} \circ \operatorname{turn}_{Q,\varphi}$는 회전각이 $\theta + \varphi$인 회전이다. $\theta + \varphi \in 2\pi\mathbb{Z}$이면 이 합성은 $(1 - \exp(i\theta))(P - Q)$만큼의 평행이동이다.
   - (iv) $\theta \notin 2\pi\mathbb{Z}$이면 $\operatorname{trs}_v \circ \operatorname{turn}_{P,\theta}$와 $\operatorname{turn}_{P,\theta} \circ \operatorname{trs}_v$는 모두 회전각이 $\theta$인 회전이다.
3. (**두 반사의 합성**)
   - (i) $\ell$과 $\ell'$이 모두 $P$를 지나고 방향이 $d$, $d'$이며 $\theta \in \arg(d'/d)$이면 $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{turn}_{P,2\theta}$이다.
   - (ii) $\ell$과 $\ell'$이 평행하고, $A$가 $\ell$의 점이며 $A'$이 $A$에서 $\ell'$에 내린 수선의 발이면 $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{trs}_{2(A' - A)}$이다.
   - (iii) 거꾸로 $\ell$이 $P$를 지나는 직선이면 $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{turn}_{P,\theta}$인 직선 $\ell'$이 있다. $v \ne 0$이고 $\ell$이 $iv$를 방향으로 갖는 직선이면 $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{trs}_v$인 직선 $\ell'$이 있다.
4. (점을 옮기는 회전) $A \ne P$라 하자. $\operatorname{turn}_{P,\theta}(A) = A'$인 것은 정확히 $|A' - P| = |A - P|$이고 $\theta \in \operatorname{dang}_P(A, A')$일 때이다.
5. (**점대칭**) $\operatorname{turn}_{P,\pi}(Z) = 2P - Z$이다. 곧 $P$는 $Z$와 $\operatorname{turn}_{P,\pi}(Z)$의 중점이다. $\operatorname{turn}_{P,\pi}$를 $P$에 대한 **점대칭**(point reflection)이라 한다.
   - (i) $\operatorname{turn}_{P,\pi} \circ \operatorname{turn}_{Q,\pi} = \operatorname{trs}_{2(P - Q)}$이다.
   - (ii) $\ell$과 $\ell'$이 $P$에서 수직으로 만나면 $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{turn}_{P,\pi}$이다.
   - (iii) $\operatorname{turn}_{P,\pi}$는 $\ell$을 $\ell$과 평행한 직선으로 옮긴다. 이 직선이 $\ell$과 같은 것은 정확히 $P$가 $\ell$ 위에 있을 때이다.
6. (등거리사상으로 옮기기) $f$가 평면의 등거리사상이라 하자. $f$가 도는 방향을 지키면 $\varepsilon = 1$, 뒤집으면 $\varepsilon = -1$로 두면
   $$
   \begin{aligned}
   f \circ \operatorname{turn}_{P,\theta} \circ f^{-1} &= \operatorname{turn}_{f(P),\varepsilon\theta}, \\
   f \circ \operatorname{trs}_v \circ f^{-1} &= \operatorname{trs}_{f(v) - f(0)}
   \end{aligned}
   $$
   이다.
:::

:::english
Points of the plane and midpoints are as in "Segments and Rays in the Plane", directions of a line as in "Three Equations of a Line", directed angles $\operatorname{dang}$ as in "Directed Angles", feet of perpendiculars as in "Perpendicular Lines and Feet", parallel lines as in "Parallel Lines and Transversals", isometries and "direct" as in "Isometries of the Plane", and reflections $\operatorname{Ref}_\ell$ as in "Reflection in a Line". The set $\arg z$ of all arguments is that of "Polar Form and Arguments". The composite $f \circ g$ means $g$ first and $f$ second.

**Definition.** Let $v$, $P$, $Z$ be complex numbers and $\theta$ a real number. Put
$$
\begin{aligned}
\operatorname{trs}_v(Z) &= Z + v, \\
\operatorname{turn}_{P,\theta}(Z) &= P + \exp(i\theta)(Z - P).
\end{aligned}
$$
The function $\operatorname{trs}_v : \mathbb{C} \to \mathbb{C}$ is the **translation** by $v$; $\operatorname{turn}_{P,\theta} : \mathbb{C} \to \mathbb{C}$ is a **rotation** about $P$, with **centre** $P$ and **angle of rotation** $\theta$. We have $\operatorname{turn}_{P,\theta} = \operatorname{turn}_{P,\theta'}$ precisely when $\theta - \theta' \in 2\pi\mathbb{Z}$. Both $\operatorname{trs}_0$ and $\operatorname{turn}_{P,0}$ are the identity function.

The following hold. $P$, $Q$, $A$, $A'$, $Z$ are points of the plane, $v$, $w$ complex numbers, $\theta$, $\varphi$ real numbers, and $\ell$, $\ell'$ lines.

1. (**Direct isometries**) Translations and rotations are direct isometries. Conversely, let $u \in \mathbb{T}$ and $f(Z) = uZ + v$ for every point $Z$. If $u = 1$, then $f = \operatorname{trs}_v$. If $u \ne 1$, then
   $$
   \begin{gathered}
   f = \operatorname{turn}_{P,\theta}, \\
   P = \frac{v}{1 - u}, \quad \theta \in \arg u.
   \end{gathered}
   $$
   If $v \ne 0$, then $\operatorname{trs}_v$ has no fixed point, and if $\theta \notin 2\pi\mathbb{Z}$, the only fixed point of $\operatorname{turn}_{P,\theta}$ is $P$.
2. (Composition)
   - (i) $\operatorname{trs}_v \circ \operatorname{trs}_w = \operatorname{trs}_{v + w}$, and the inverse of $\operatorname{trs}_v$ is $\operatorname{trs}_{-v}$.
   - (ii) $\operatorname{turn}_{P,\theta} \circ \operatorname{turn}_{P,\varphi} = \operatorname{turn}_{P,\theta + \varphi}$, and the inverse of $\operatorname{turn}_{P,\theta}$ is $\operatorname{turn}_{P,-\theta}$.
   - (iii) If $\theta + \varphi \notin 2\pi\mathbb{Z}$, then $\operatorname{turn}_{P,\theta} \circ \operatorname{turn}_{Q,\varphi}$ is a rotation with angle $\theta + \varphi$. If $\theta + \varphi \in 2\pi\mathbb{Z}$, it is the translation by $(1 - \exp(i\theta))(P - Q)$.
   - (iv) If $\theta \notin 2\pi\mathbb{Z}$, both $\operatorname{trs}_v \circ \operatorname{turn}_{P,\theta}$ and $\operatorname{turn}_{P,\theta} \circ \operatorname{trs}_v$ are rotations with angle $\theta$.
3. (**Composition of two reflections**)
   - (i) If $\ell$ and $\ell'$ both pass through $P$, have directions $d$ and $d'$, and $\theta \in \arg(d'/d)$, then $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{turn}_{P,2\theta}$.
   - (ii) If $\ell$ and $\ell'$ are parallel, $A$ is a point of $\ell$ and $A'$ is the foot of the perpendicular from $A$ to $\ell'$, then $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{trs}_{2(A' - A)}$.
   - (iii) Conversely, if $\ell$ is a line through $P$, there is a line $\ell'$ with $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{turn}_{P,\theta}$. If $v \ne 0$ and $\ell$ is a line with direction $iv$, there is a line $\ell'$ with $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{trs}_v$.
4. (Rotations moving a point) Let $A \ne P$. Then $\operatorname{turn}_{P,\theta}(A) = A'$ precisely when $|A' - P| = |A - P|$ and $\theta \in \operatorname{dang}_P(A, A')$.
5. (**Point reflection**) $\operatorname{turn}_{P,\pi}(Z) = 2P - Z$; that is, $P$ is the midpoint of $Z$ and $\operatorname{turn}_{P,\pi}(Z)$. The function $\operatorname{turn}_{P,\pi}$ is called the **point reflection** in $P$.
   - (i) $\operatorname{turn}_{P,\pi} \circ \operatorname{turn}_{Q,\pi} = \operatorname{trs}_{2(P - Q)}$.
   - (ii) If $\ell$ and $\ell'$ meet perpendicularly at $P$, then $\operatorname{Ref}_{\ell'} \circ \operatorname{Ref}_\ell = \operatorname{turn}_{P,\pi}$.
   - (iii) $\operatorname{turn}_{P,\pi}$ carries $\ell$ to a line parallel to $\ell$. This line equals $\ell$ precisely when $P$ is on $\ell$.
6. (Moving by an isometry) Let $f$ be an isometry of the plane, and put $\varepsilon = 1$ if $f$ is direct and $\varepsilon = -1$ if $f$ is indirect. Then
   $$
   \begin{aligned}
   f \circ \operatorname{turn}_{P,\theta} \circ f^{-1} &= \operatorname{turn}_{f(P),\varepsilon\theta}, \\
   f \circ \operatorname{trs}_v \circ f^{-1} &= \operatorname{trs}_{f(v) - f(0)}.
   \end{aligned}
   $$
:::

## 직관

종이를 뒤집지 않고 옮기는 방법은 밀기와 돌리기뿐입니다. (1)이 하는 말입니다. 밀면서 동시에 돌려도 마지막 자리만 보면 어떤 한 점에 핀을 꽂고 돌린 것과 같습니다. 핀을 꽂을 자리가 바로 고정점 $v/(1 - u)$입니다. 돌리지 않고 밀기만 했을 때만 핀을 꽂을 자리가 없습니다.

(3)은 거울 두 장으로 하는 실험입니다. 거울 두 장을 책처럼 세워 놓고 물건을 한 거울에 비춘 뒤 그 모습을 다시 다른 거울에 비추면, 뒤집힌 것이 다시 뒤집혀 제 모양이 되고, 자리만 돌아가 있습니다. 돌아간 각은 두 거울이 벌어진 각의 두 배입니다. 두 배가 되는 까닭은 이렇습니다. 첫 거울에서 $\alpha$만큼 떨어진 점은 거울 건너 $\alpha$만큼 떨어진 곳으로 갑니다. 두 거울 사이의 각이 $\theta$이면 둘째 거울까지의 각은 $\theta + \alpha$이고, 다시 비추면 둘째 거울 건너 $\theta + \alpha$만큼 떨어진 곳으로 갑니다. 처음 자리에서 보면 $2(\theta + \alpha) - 2\alpha = 2\theta$만큼 간 것이어서 $\alpha$가 지워집니다. 두 거울이 평행하면 각 대신 거리에서 같은 일이 일어나 거리의 두 배만큼 밀립니다.

두 거울 사이의 각은 $\theta$로도, $\theta + \pi$로도 잴 수 있습니다. 직선은 양쪽으로 뻗어 있어 방향을 $d'$으로 잡아도 $-d'$으로 잡아도 되기 때문입니다. 그래도 두 배를 하면 차이가 $2\pi$가 되어 같은 회전입니다.

## 증명

:::idea
모두 식으로 확인한다. $uZ + v$에서 고정점의 방정식 $Z = uZ + v$를 풀고, 두 반사의 합성에서는 켤레가 두 번 나와 지워지고 두 방향수의 비가 남는다. 이 비가 $\exp(2i\theta)$이다.
:::

:::hint[(1)]
$u \ne 1$일 때 $uP + v = P$를 만족하는 $P$는 무엇인가? $f(Z) - f(P)$를 계산해 보라.
:::

:::hint[(3)의 (i)]
$x = d'/d$라 하면 $\operatorname{dn}(\ell')/\operatorname{dn}(\ell) = x/\overline{x}$이다. $x$를 극형식으로 적어 보라.
:::

:::hint[(3)의 (ii)]
$A' - A$는 $\ell$의 방향 $d$에 $i$와 실수를 곱한 것이다. $\operatorname{dn}(\ell)\,\overline{(A' - A)}$는 무엇인가?
:::

:::proof
실수를 복소수 자리에 쓰면 허수부가 $0$인 복소수로 읽는다. $\exp(i\theta)\exp(i\varphi) = \exp(i(\theta + \varphi))$이고([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)) $|\exp(i\theta)| = 1$이다(같은 항목의 (5)). 아래에서 "등거리 (1)" 등은 [[isometries-of-the-plane|평면의 등거리사상]]의 번호이다.

**회전각이 정하는 것.** $\operatorname{turn}_{P,\theta} = \operatorname{turn}_{P,\theta'}$이면 $P + 1$에서의 값이 같으므로 $\exp(i\theta) = \exp(i\theta')$이고, 거꾸로도 성립한다. 이것은 $\theta - \theta' \in 2\pi\mathbb{Z}$와 같다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)).

**1의 증명.** $\operatorname{trs}_v(Z) = 1 \cdot Z + v$이고 $\operatorname{turn}_{P,\theta}(Z) = \exp(i\theta)Z + (1 - \exp(i\theta))P$이므로 등거리 (1)의 (i)의 꼴이다. $u \ne 1$이고 $f(Z) = uZ + v$이면 $f(Z) = Z$인 것은 $(1 - u)Z = v$, 곧 $Z = v/(1 - u) = P$인 것과 같다. $f(Z) = f(Z) - f(P) + P = P + u(Z - P)$이고, $\theta \in \arg u$이면 $|u| = 1$이므로 $u = \exp(i\theta)$이다([[polar-form|극형식과 편각]]의 (1)). 고정점에 관한 말은 여기에 들어 있다. $\theta \notin 2\pi\mathbb{Z}$이면 $\exp(i\theta) \ne 1$이기 때문이다. $v \ne 0$이면 $Z + v \ne Z$이다.

**2의 증명.** (i)과 (ii)는 식에 바로 넣으면 나온다. (iii)과 (iv)의 합성은 도는 방향을 지키는 등거리사상이고(등거리 (2)), 그 식에서 $Z$에 곱해진 수는 (iii)에서 $\exp(i(\theta + \varphi))$, (iv)에서 $\exp(i\theta)$이다. 이 수가 $1$이 아니면 (1)에 의해 진술한 회전각의 회전이다. (iii)에서 $\exp(i(\theta + \varphi)) = 1$이면
$$
\begin{aligned}
&\operatorname{turn}_{P,\theta}(\operatorname{turn}_{Q,\varphi}(Z)) \\
&\quad = P + \exp(i\theta)(Q - P) \\
&\qquad + (Z - Q) \\
&\quad = Z + (1 - \exp(i\theta))(P - Q)
\end{aligned}
$$
이다.

**3의 증명.** (i) $\delta = \operatorname{dn}(\ell)$, $\delta' = \operatorname{dn}(\ell')$이라 하자. $\overline{\delta} = 1/\delta$이므로
$$
\begin{aligned}
&\operatorname{Ref}_{\ell'}(\operatorname{Ref}_\ell(Z)) \\
&\quad = P + \delta'\,\overline{\delta\,\overline{(Z - P)}} \\
&\quad = P + \frac{\delta'}{\delta}(Z - P)
\end{aligned}
$$
이다. $x = d'/d$라 하면 $\delta'/\delta = x/\overline{x}$이고, $\theta \in \arg x$이면 [[polar-form|극형식과 편각]]의 (5)에 의해 $x = |x|\exp(i\theta)$, $\overline{x} = |x|\exp(-i\theta)$이므로 이 비는 $\exp(2i\theta)$이다.

(ii) $d$를 $\ell$의 방향이라 하자. 평행하므로 $d$는 $\ell'$의 방향이기도 하고 $\operatorname{dn}(\ell') = \operatorname{dn}(\ell) = d/\overline{d}$이다. [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)에 의해 $\operatorname{dot}(d, A - A') = 0$이므로 $A' - A = t \cdot id$인 실수 $t$가 있다([[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (5)의 (ii)). 따라서
$$
\begin{aligned}
\frac{d}{\overline{d}}\,\overline{(A' - A)} &= \frac{d}{\overline{d}}\,(-it\,\overline{d}) \\
&= -(A' - A)
\end{aligned}
$$
이다. $W = \operatorname{Ref}_\ell(Z)$라 하면 $\frac{d}{\overline{d}}\,\overline{(W - A)} = Z - A$이므로
$$
\begin{aligned}
&\operatorname{Ref}_{\ell'}(W) \\
&\quad = A' + \frac{d}{\overline{d}}\,\overline{(W - A)} \\
&\qquad - \frac{d}{\overline{d}}\,\overline{(A' - A)} \\
&\quad = A' + (Z - A) \\
&\qquad + (A' - A) \\
&\quad = Z + 2(A' - A)
\end{aligned}
$$
이다.

(iii) $d$가 $\ell$의 방향이면 $\ell'$을 $P$를 지나고 $\exp(i\theta/2)d$를 방향으로 갖는 직선으로 잡는다. $\theta/2 \in \arg\exp(i\theta/2)$이므로 (i)에 의해 합성은 $\operatorname{turn}_{P,\theta}$이다. $\ell$이 $iv$를 방향으로 가지면 $\ell$의 점 $A$를 잡고, $\ell'$을 $A' = A + \tfrac{1}{2}v$를 지나고 $iv$를 방향으로 갖는 직선으로 잡는다. $\operatorname{dot}(iv, v) = \operatorname{crs}(v, v) = 0$이므로 $A'$은 $A$에서 $\ell'$에 내린 수선의 발이고, (ii)에 의해 합성은 $\operatorname{trs}_v$이다.

**4의 증명.** $\operatorname{turn}_{P,\theta}(A) = A'$은 $A' - P = \exp(i\theta)(A - P)$라는 말이다. [[directed-angle|방향각]]의 (1)의 (i)에 의해 $\theta \in \operatorname{dang}_P(A, A')$인 것은 $A' - P = r\exp(i\theta)(A - P)$이고 $r = |A' - P|/|A - P|$라는 말과 같고, 거리가 같은 것은 $r = 1$과 같다.

**5의 증명.** $\exp(i\pi) = -1$이므로 $\operatorname{turn}_{P,\pi}(Z) = P - (Z - P) = 2P - Z$이다. (i)은 $2P - (2Q - Z) = Z + 2(P - Q)$이다. (ii) $\ell$의 방향이 $d$이면 $id$가 $\ell'$의 방향이고([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)의 (i)) $\pi/2 \in \arg i$이므로 (3)의 (i)에 의해 합성은 $\operatorname{turn}_{P,\pi}$이다. (iii) 등거리 (3)의 (ii)에서 $u = -1$이므로 옮긴 직선의 방향수는 $\ell$의 것과 같고 두 직선은 평행하다. $P$가 $\ell$ 위에 있으면 $\operatorname{turn}_{P,\pi}(P) = P$이므로 두 직선은 한 점을 함께 지나 같은 직선이다. 거꾸로 두 직선이 같으면 $\ell$의 점 $Z$에 대하여 $2P - Z$도 $\ell$ 위에 있고, 두 점의 중점 $P$도 $\ell$ 위에 있다.

**6의 증명.** 등거리 (1)에 의해 $f(Z) = uZ + v_0$이거나 $f(Z) = u\overline{Z} + v_0$이다. $\overline{\exp(i\theta)} = \exp(-i\theta)$이므로 두 경우 모두
$$
\begin{aligned}
&f(P + \exp(i\theta)(Z - P)) \\
&\quad = f(P) \\
&\qquad + \exp(i\varepsilon\theta)(f(Z) - f(P))
\end{aligned}
$$
이다. $Z = f^{-1}(W)$를 넣으면 첫 식이다. 또 $f(Z + v) - f(Z)$는 $uv$이거나 $u\overline{v}$이고, 이것은 $f(v) - f(0)$이다. 여기에 $Z = f^{-1}(W)$를 넣으면 둘째 식이다.
:::

## 예시와 반례

:::example[밀면서 돌린 것은 한 점 둘레의 회전]
$f(Z) = iZ + 14$는 $0$ 둘레로 $\pi/2$만큼 돌린 뒤 $14$만큼 민 것입니다. (1)에 의해 이것은 회전각이 $\pi/2$인 회전이고 중심은 $\tfrac{14}{1 - i} = 7 + 7i$입니다. $0$은 $14$로 가는데, 중심에서 두 점까지의 거리는 모두 $7\sqrt{2}$입니다.
:::

:::example[두 거울]
$\ell$이 실수축이고 $\ell'$이 $0$과 $1 + i$를 지나는 직선이면 방향으로 $1$과 $1 + i$를 쓸 수 있고 $\pi/4 \in \arg(1 + i)$입니다. $\operatorname{Ref}_\ell(Z) = \overline{Z}$, $\operatorname{Ref}_{\ell'}(Z) = i\overline{Z}$이므로 합성은 $iZ$, 곧 $0$ 둘레로 $\pi/2$만큼 도는 회전입니다. 실수부가 $0$인 직선에 대한 반사 뒤에 실수부가 $3$인 직선에 대한 반사를 하면 $-\overline{Z}$를 거쳐 $6 + Z$가 됩니다. 두 직선 사이의 거리 $3$의 두 배만큼 오른쪽으로 갑니다.
:::

:::counterexample[합성의 차례]
중심이 다른 두 회전은 차례를 바꾸면 다른 사상이 될 수 있습니다. $0$ 둘레로 $\pi/2$ 돌린 뒤 $14$ 둘레로 $\pi/2$ 돌리면 $-Z + 14 - 14i$이고, 차례를 바꾸면 $-Z + 14 + 14i$입니다. 둘 다 점대칭이지만 중심이 $7 - 7i$와 $7 + 7i$로 다릅니다.
:::

:::counterexample[두 회전의 합성이 회전이 아닌 경우]
$0$ 둘레로 $\pi/2$ 돌린 뒤 $14$ 둘레로 $-\pi/2$ 돌리면 $-i(iZ - 14) + 14 = Z + 14 + 14i$입니다. 회전각의 합이 $0$이므로 (2)의 (iii)에 의해 평행이동이고, 고정점이 없습니다.
:::

## 확인 질문

:::check[$C$, $B$, $A$에 대한 점대칭을 이 차례로 하면 어떤 사상인가? $A = 0$, $B = 14$, $C = 5 + 12i$일 때 구해 보라.]
$2A - (2B - (2C - Z)) = 2(A - B + C) - Z$이므로 점 $A - B + C$에 대한 점대칭입니다. 이 삼각형에서는 $-9 + 12i$에 대한 점대칭입니다.
:::

:::check[직선 $\ell$에 대한 반사 뒤에 $\ell$에 수직인 직선에 대한 반사를 하는 것과, 차례를 바꾸어 하는 것은 같은가?]
같습니다. (5)의 (ii)에 의해 두 합성 모두 만나는 점에 대한 점대칭입니다. 수직이라는 관계는 두 직선의 차례와 상관이 없습니다.
:::
