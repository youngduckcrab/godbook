---
title: SO(3) 의 기본군에서 따르는 것
title_en: Consequences of the Fundamental Group of SO(3)
aliases: [회전의 축을 연속으로 고를 수 없다, SO(3) 는 구면과 위상동형이 아니다, 두 겹 피복에는 전체 단면이 없다, no continuous choice of rotation axis, no global section of the double cover]
kind: corollary
field: algebraic-topology
msc: ["57M05", "55R10", "22E15"]
level: undergrad
summary: SO(3) 은 어느 차원의 단위구면과도 위상동형이 아니다. 모든 회전에 대하여 그리로 가는 단위 사원수를 연속으로 하나씩 고를 수 없고, 고정되는 단위벡터인 축을 연속으로 하나씩 고를 수도 없다. 한 축 둘레의 회전으로 이루어진 원은 SO(3) 의 수축이 아니다.
requires: [real-function-space, standard-inner-product, unit-quaternions, conjugation-by-unit-quaternions, su2-to-so3, su2-covers-so3, fundamental-group-of-rotation-group, rotation-group, rotation-about-an-axis, euler-rotation-theorem, rotation-group-is-path-connected, matrix-space-metric, continuity-of-maps-into-rn, trace, cross-product, orthonormal-list, complex-number, unit-circle-parametrization, cosine-and-sine, plane-and-complex-plane, unit-sphere-in-rn, sphere-is-simply-connected, group-homomorphism, group-isomorphism, external-direct-product, finite-set, connected-space, continuous-image-of-connected, homeomorphism, composition-of-continuous-maps, subspace-and-continuity, product-topology, maps-into-a-product, path-homotopy, fundamental-group, induced-homomorphism, simply-connected-space, fundamental-group-of-circle, fundamental-group-of-a-product, retraction]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "Lemma 7.26, p.27; 8절의 Lemma 8.3, p.28"
    checked: original
    note: "Lemma 7.26 은 조건이 좋은 밑공간 X 위의 피복 공간의 단면이, 한 점 위의 섬유에서 π₁(X, x) 의 작용으로 움직이지 않는 점과 짝지어진다고 진술한다. Lemma 8.3 의 피복 Sp(1) → SO(3) 에 쓰면 (2)의 (i)이 나온다. 이 항목은 그 정리를 쓰지 않고 유도 준동형의 합성으로 증명한다."
  - ref: etingof-lie-groups
    loc: "3.2절 Coverings of Lie groups, Exercise 3.9 (ii), p.24"
    checked: original
    note: "출처는 SU(2) = S³ 이 단일연결이라는 것을 쓰고 π₁(SO(3)) = Z/2 를 끌어내라고 한다. (1)의 n = 3 인 경우는 이 둘을 견준 것이다. 같은 문제의 SO(3) 과 RP³ 의 관계는 이 강의가 다루지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{SO}(3)$은 [[rotation-group|회전군]]이고 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를 준다. $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]], $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]이고, 따라서 $\mathbb{S}^2$는 $\mathbb{R}^3$의 단위벡터 전체의 집합이다. 기본군은 [[fundamental-group|기본군]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]], 수축은 [[retraction|수축사상]]의 것이다.

1. (구면이 아니다) $n \ge 0$인 모든 정수 $n$에서 $\operatorname{SO}(3)$은 $\mathbb{S}^n$과 [[homeomorphism|위상동형]]이 아니다. 특히 $\operatorname{SO}(3)$은 $\operatorname{SU}(2)$와 위상동형이 아니다.
2. (연속으로 고를 수 없는 것) $Y$가 위상공간이고, 모든 $y \in Y$와 $b \in \pi_1(Y, y)$에서 $b^2$이 항등원이면 $b$도 항등원이라 하자. $f : Y \to \operatorname{SO}(3)$이 연속이면, 모든 $Q \in \operatorname{SO}(3)$에서 $f(s(Q)) = Q$인 연속함수 $s : \operatorname{SO}(3) \to Y$는 없다. 단일연결 공간 $Y$는 이 가정을 만족한다. 특히 다음이 성립한다.
   - (i) (단위 사원수) 모든 $Q$에서 $\Phi_{\mathrm{rot}}(s(Q)) = Q$인 연속함수 $s : \operatorname{SO}(3) \to \operatorname{SU}(2)$는 없다.
   - (ii) (축) 모든 $Q$에서 $Q\,u(Q) = u(Q)$인 연속함수 $u : \operatorname{SO}(3) \to \mathbb{S}^2$는 없다.
   - (iii) (축과 각) 모든 $Q$에서 $\operatorname{Rot}(u(Q), \theta(Q)) = Q$인 연속함수 $u : \operatorname{SO}(3) \to \mathbb{S}^2$와 $\theta : \operatorname{SO}(3) \to \mathbb{R}$의 쌍은 없다.
3. (한 축의 회전은 수축이 아니다) $u \in \mathbb{R}^3$이 단위벡터이고
   $$
   \mathcal{A}_u = \{\operatorname{Rot}(u, \theta) : \theta \in \mathbb{R}\}
   $$
   라 하자. $\mathcal{A}_u$는 $\operatorname{SO}(3)$의 수축이 아니다. 곧 모든 $Q \in \mathcal{A}_u$에서 $r(Q) = Q$인 연속함수 $r : \operatorname{SO}(3) \to \mathcal{A}_u$는 없다.
:::

:::english
$\operatorname{SO}(3)$ is the rotation group with the metric of the matrix space. $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is that of the entry on conjugation by unit quaternions, and $\operatorname{Rot}(u, \theta)$ is the rotation given by an axis and an angle. $\mathbb{S}^n$ is the unit sphere in $\mathbb{R}^{n+1}$, so $\mathbb{S}^2$ is the set of all unit vectors of $\mathbb{R}^3$. The fundamental group, simply connected spaces and retracts are those of the corresponding entries.

1. (Not a sphere) For every integer $n \ge 0$, $\operatorname{SO}(3)$ is not homeomorphic to $\mathbb{S}^n$. In particular $\operatorname{SO}(3)$ is not homeomorphic to $\operatorname{SU}(2)$.
2. (What cannot be chosen continuously) Let $Y$ be a topological space such that for all $y \in Y$ and $b \in \pi_1(Y, y)$, if $b^2$ is the identity then $b$ is the identity. If $f : Y \to \operatorname{SO}(3)$ is continuous, then there is no continuous function $s : \operatorname{SO}(3) \to Y$ with $f(s(Q)) = Q$ for all $Q \in \operatorname{SO}(3)$. Every simply connected space $Y$ satisfies the hypothesis. In particular the following hold.
   - (i) (Unit quaternions) There is no continuous function $s : \operatorname{SO}(3) \to \operatorname{SU}(2)$ with $\Phi_{\mathrm{rot}}(s(Q)) = Q$ for all $Q$.
   - (ii) (Axis) There is no continuous function $u : \operatorname{SO}(3) \to \mathbb{S}^2$ with $Q\,u(Q) = u(Q)$ for all $Q$.
   - (iii) (Axis and angle) There is no pair of continuous functions $u : \operatorname{SO}(3) \to \mathbb{S}^2$ and $\theta : \operatorname{SO}(3) \to \mathbb{R}$ with $\operatorname{Rot}(u(Q), \theta(Q)) = Q$ for all $Q$.
3. (Rotations about one axis do not form a retract) Let $u \in \mathbb{R}^3$ be a unit vector and $\mathcal{A}_u = \{\operatorname{Rot}(u, \theta) : \theta \in \mathbb{R}\}$. Then $\mathcal{A}_u$ is not a retract of $\operatorname{SO}(3)$. That is, there is no continuous function $r : \operatorname{SO}(3) \to \mathcal{A}_u$ with $r(Q) = Q$ for all $Q \in \mathcal{A}_u$.
:::

## 직관

$\operatorname{SO}(3)$에서는 한 바퀴 도는 경로가 풀리지 않고 두 바퀴 도는 경로는 풀립니다. 세 결과가 모두 여기에서 나옵니다.

(1)에서는 이것을 구면과 견줍니다. $\mathbb{S}^2$부터는 한 바퀴가 바로 풀리고, 원 $\mathbb{S}^1$에서는 몇 바퀴를 돌아도 풀리지 않습니다.

(2)를 봅시다. 회전마다 단위 사원수를 연속으로 하나씩 고르는 규칙 $s$가 있다면, 한 바퀴 도는 경로를 $s$로 옮길 수 있습니다. 옮긴 경로는 $\operatorname{SU}(2)$ 안에서 닫혀 있으니 풀립니다. 푸는 과정을 다시 $\Phi_{\mathrm{rot}}$로 내려보내면 원래의 한 바퀴가 풀려 버립니다. 그럴 수는 없습니다. 축을 고르는 규칙이 있을 때도 사정은 비슷합니다. 축이 정해지면 각도 원 위의 점으로 정해지고, 축과 각의 쌍이 사는 공간 $\mathbb{S}^2 \times \mathbb{T}$에도 두 번 이으면 풀리는데 한 번으로는 풀리지 않는 경로가 없습니다.

회전을 숫자로 저장할 때 이 일을 만나게 됩니다. 축과 각으로 적거나 단위 사원수 하나로 적으면, 적은 값이 회전을 따라 연속으로 변하지 않는 곳이 반드시 있습니다. 식을 잘 고르면 피할 수 있는 결함이 아닙니다. 다만 (2)는 $\operatorname{SO}(3)$ 전체에서 한꺼번에 고르는 규칙만 금합니다. 일부에서만 고르거나 움직임을 따라가며 고르는 것은 됩니다.

## 증명

:::idea
(2)는 유도 준동형으로 본다. $f \circ s$가 항등이면 기본군에서도 $f_* \circ s_*$가 항등인데, 한 바퀴의 경로류는 제곱하면 항등원이므로 $s_*$가 이미 항등원으로 보낸다. (ii)는 축을 고르는 함수에서 $\mathbb{S}^2 \times \mathbb{T}$로 가는 $s$를 만든다. (3)은 두 바퀴의 경로를 원으로 옮겨 본다.
:::

:::hint
(ii)에서 $Q = \operatorname{Rot}(u, \theta)$이고 $u$를 알고 있으면 $\cos\theta$와 $\sin\theta$를 $Q$의 성분과 $u$의 식으로 적을 수 있는가? $Q - Q^T$를 보자.
:::

:::hint
(3)에서 두 바퀴의 경로는 $\operatorname{SO}(3)$에서 풀린다. 푸는 경로 호모토피를 $r$로 $\mathcal{A}_u$에 옮기면 어떻게 되는가?
:::

:::proof
$a$를 $\pi_1(\operatorname{SO}(3), I_3)$에서 항등원이 아닌 원소라 하자. [[fundamental-group-of-rotation-group|SO(3) 의 기본군]]의 (1), (2)에 의해 그런 $a$가 정확히 하나 있고 $a^2$은 항등원이다.

**(1)의 증명.** $n = 0$이면 $\mathbb{S}^0$은 단위구면의 (1)에 의해 연결이 아니다. $\operatorname{SO}(3)$은 [[rotation-group-is-path-connected|회전군의 경로연결성]]의 (2)에 의해 연결이고 연결공간의 연속 상은 연결이므로([[continuous-image-of-connected|연결공간의 연속 상]]의 (1)) 둘은 위상동형이 아니다. $n = 1$이면 $\mathbb{S}^1$은 단위구면의 (5)에 의해 $\mathbb{T}$와 위상동형이고, [[fundamental-group-of-circle|원의 기본군]]의 (6)에 의해 $\mathbb{T}$의 기본군은 어느 밑점에서나 무한군이다. $\operatorname{SO}(3)$이 $\mathbb{T}$와 위상동형이면 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 (4)에 의해 원소가 둘인 군이 무한군과 동형이 되어 모순이다. $n \ge 2$이면 [[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)에 의해 $\mathbb{S}^n$은 단일연결이고, 기본군의 정리의 (5)에 의해 $\operatorname{SO}(3)$은 단일연결이 아니다. 단일연결 공간의 (3)에 의해 둘은 위상동형이 아니다. $\operatorname{SU}(2)$는 [[unit-quaternions|단위 사원수와 SU(2)]]의 (2)에 의해 $\mathbb{S}^3$과 위상동형이므로 마지막 문장은 $n = 3$인 경우이다.

**(2)의 증명.** 그런 $s$가 있다고 하자. $y_0 = s(I_3)$이라 하면 $f(y_0) = I_3$이다. $I_3$에서의 $s_*$와 $y_0$에서의 $f_*$에 대하여 유도 준동형의 (3)에 의해 $f_* \circ s_* = (f \circ s)_*$는 $\pi_1(\operatorname{SO}(3), I_3)$ 위의 항등함수이다. $b = s_*(a)$라 하면 $b^2 = s_*(a^2)$은 $\pi_1(Y, y_0)$의 항등원이다. $Y$의 가정에 의해 $b$는 항등원이고, 따라서 $a = f_*(b)$도 항등원이다. 이것은 $a$를 잡은 것과 어긋난다.

$Y$가 단일연결이면 모든 $\pi_1(Y, y)$의 원소가 하나뿐이므로 가정이 성립한다. $\operatorname{SU}(2)$는 [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (4)에 의해 단일연결이므로 $f = \Phi_{\mathrm{rot}}$로 두면 (i)이다.

(ii) $Y = \mathbb{S}^2 \times \mathbb{T}$에 [[product-topology|곱위상]]을 준다. 먼저 $Y$가 가정을 만족함을 보이자. $(x, z) \in Y$라 하자. [[fundamental-group-of-a-product|곱공간의 기본군]]의 (3)에 의해
$$
\begin{aligned}
&\pi_1(Y, (x, z)) \\
&\quad \cong \pi_1(\mathbb{S}^2, x) \times \pi_1(\mathbb{T}, z)
\end{aligned}
$$
이다. $\pi_1(\mathbb{S}^2, x)$의 원소는 하나뿐이고 $\pi_1(\mathbb{T}, z) \cong \mathbb{Z}$이다. 정수 $m$이 $2m = 0$이면 $m = 0$이므로 오른쪽 군에서 제곱이 항등원인 원소는 항등원뿐이고, 동형인 $\pi_1(Y, (x, z))$에서도 그렇다.

$(x, z) \in Y$에서의 값이
$$
\begin{aligned}
f(x, z) &= I_3 + (\operatorname{Im} z)K_x \\
&\quad + (1 - \operatorname{Re} z)K_xK_x
\end{aligned}
$$
인 함수를 보자. $K_x$는 축과 각으로 정한 회전의 외적의 행렬이고 그 성분은 $0$이거나 $x$의 값이거나 그 부호를 바꾼 것이다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $z = \exp(i\theta)$인 실수 $\theta$가 있고, 그러면 $\operatorname{Re} z = \cos\theta$, $\operatorname{Im} z = \sin\theta$이므로 $f(x, z) = \operatorname{Rot}(x, \theta) \in \operatorname{SO}(3)$이다. $f$의 성분은 $x$의 값들과 $\operatorname{Re} z$, $\operatorname{Im} z$의 합과 곱이므로 $f : Y \to \operatorname{SO}(3)$은 연속이다(행렬 공간의 노름과 거리의 (3)의 (ii), (4)의 (i)).

이제 (ii)의 함수 $u$가 있다고 하자. $Q \in \operatorname{SO}(3)$에 대하여
$$
\begin{aligned}
g(Q) &= \tfrac{1}{2}\bigl(Q_{3,2} - Q_{2,3}, \\
&\qquad Q_{1,3} - Q_{3,1}, \\
&\qquad Q_{2,1} - Q_{1,2}\bigr) \in \mathbb{R}^3
\end{aligned}
$$
로 둔다. [[euler-rotation-theorem|오일러의 회전축 정리]]의 (2)에 의해 $Q = \operatorname{Rot}(u(Q), \theta)$인 실수 $\theta$가 있다. 축과 각으로 정한 회전의 (4)에 의해 $\cos\theta = \frac{1}{2}(\operatorname{tr} Q - 1)$이고, (5)의 (ii)에 의해 $Q - Q^T = 2(\sin\theta)K_{u(Q)}$이다. 이 식의 $(3, 2)$, $(1, 3)$, $(2, 1)$ 성분을 읽으면 $g(Q) = (\sin\theta)u(Q)$이고, $u(Q)$가 단위벡터이므로 $\langle g(Q), u(Q) \rangle = \sin\theta$이다. 따라서
$$
\begin{aligned}
\zeta(Q) &= \tfrac{1}{2}(\operatorname{tr} Q - 1) \\
&\quad + \langle g(Q), u(Q) \rangle\, i
\end{aligned}
$$
는 $\exp(i\theta)$와 같고 $\mathbb{T}$에 든다. 실수부와 허수부가 $Q$의 연속함수이므로 $\zeta : \operatorname{SO}(3) \to \mathbb{T}$는 연속이다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3), [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (iii)). $Q$에서의 값이 $(u(Q), \zeta(Q))$인 함수 $s : \operatorname{SO}(3) \to Y$는 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (i)에 의해 연속이고, $f(s(Q)) = \operatorname{Rot}(u(Q), \theta) = Q$이다. 이것은 앞에서 증명한 것과 어긋난다.

(iii) $\operatorname{Rot}(u(Q), \theta(Q)) = Q$이면 축과 각으로 정한 회전의 (2)에 의해 $Q\,u(Q) = u(Q)$이므로 (ii)에 의해 그런 쌍은 없다.

**(3)의 증명.** 그런 $r$이 있다고 하자. $\langle u, v \rangle = 0$인 단위벡터 $v$를 하나 잡고 $w = u \times v$라 하자. $Q \in \mathcal{A}_u$에서의 값이 $\langle Qv, v \rangle + \langle Qv, w \rangle i$인 함수 $\chi$를 보자. 축과 각으로 정한 회전의 (3)에 의해 $v, w$는 정규직교 열이고 $\operatorname{Rot}(u, \theta)v = (\cos\theta)v + (\sin\theta)w$이므로
$$
\begin{aligned}
\chi(\operatorname{Rot}(u, \theta)) &= \cos\theta + (\sin\theta)i \\
&= \exp(i\theta)
\end{aligned}
$$
이다. 따라서 $\chi$의 값은 $\mathbb{T}$에 들고, 실수부와 허수부가 $Q$의 성분의 일차식이므로 $\chi : \mathcal{A}_u \to \mathbb{T}$는 연속이다.

$\varrho_{u,2}$를 기본군의 정리의 두 바퀴 도는 경로라 하자. 그 정리의 (3)에 의해 $\varrho_{u,2}$는 $\operatorname{SO}(3)$에서 상수 연속 경로와 경로 호모토픽이다. [[path-homotopy|경로 호모토피와 경로류]]의 (3)에 의해 $\chi \circ r \circ \varrho_{u,2}$는 $\mathbb{T}$에서 상수 연속 경로와 경로 호모토픽이다. 그런데 $\varrho_{u,2}$의 값은 모두 $\mathcal{A}_u$에 들어 $r$이 움직이지 않으므로 $\chi(r(\varrho_{u,2}(t))) = \exp(4\pi i t)$이다. 이것은 원의 기본군의 경로 $\eta_2$이고, 그 항목의 (1)과 (2)에 의해 상수 연속 경로 $\eta_0$과 경로 호모토픽이 아니다. 모순이다.
:::

## 예시와 반례

:::example[세 각으로 회전 적기]
실수 $\alpha$, $\beta$, $\gamma$에 대하여
$$
\begin{aligned}
&f((\alpha, \beta), \gamma) \\
&= \operatorname{Rot}(e_3, \alpha)\operatorname{Rot}(e_1, \beta)\operatorname{Rot}(e_3, \gamma)
\end{aligned}
$$
라 하면 $f : (\mathbb{R} \times \mathbb{R}) \times \mathbb{R} \to \operatorname{SO}(3)$은 연속입니다. $\mathbb{R}$이 단일연결이므로 [[fundamental-group-of-a-product|곱공간의 기본군]]의 (5)를 두 번 쓰면 정의역도 단일연결입니다. (2)에 의해 회전 $Q$에서 세 각을 연속으로 되찾는 함수는 $\operatorname{SO}(3)$ 전체에서는 없습니다. 세 축을 다른 것으로 바꾸어도 마찬가지입니다.
:::

:::example[축을 연속으로 고를 수 있는 곳]
[[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (6)의 열린집합 $\mathcal{U}$에서 $I_3$을 빼고, $\sigma_{\mathrm{rot}}(Q)$의 벡터부 $w$로 $u(Q) = \lVert w \rVert^{-1}w$라 합시다. $Q \ne I_3$이면 $w \ne 0$이고, 이 $u$는 $\mathcal{U} - \{I_3\}$에서 연속이며 $Q\,u(Q) = u(Q)$입니다. $0 < \theta < \pi$이면 $\operatorname{Rot}(e_3, \theta)$에서의 값은 $e_3$이고 $\operatorname{Rot}(e_3, 2\pi - \theta)$에서의 값은 $-e_3$입니다. $\theta$가 $\pi$에 가까워지면 두 회전은 서로 가까워지지만 축은 반대쪽을 가리킵니다.
:::

:::counterexample[제곱이 항등원인 원소가 있는 $Y$]
$Y = \operatorname{SO}(3)$이고 $f$가 항등함수이면 $s$도 항등함수로 두어 $f(s(Q)) = Q$가 됩니다. (2)의 결론이 깨집니다. $\pi_1(\operatorname{SO}(3), I_3)$에 제곱이 항등원이지만 항등원이 아닌 $a$가 있기 때문입니다.
:::

:::counterexample[$\mathbb{S}^2 \times \mathbb{T}$ 안의 원]
$\mathbb{S}^2 \times \mathbb{T}$에서 $\{e_3\} \times \mathbb{T}$는 수축입니다. $(x, z)$를 $(e_3, z)$로 보내면 됩니다. 축과 각의 쌍이 사는 공간에서는 축을 $e_3$으로 바꾸는 이 함수가 연속이지만, (3)에 의해 이것을 회전의 공간으로 옮긴 함수는 만들 수 없습니다. 각이 $0$이면 축이 달라도 같은 회전이고, 각 $\theta$인 회전과 축을 뒤집은 각 $-\theta$인 회전도 같은 회전이어서, 회전 하나에 여러 쌍이 대응하기 때문입니다.
:::

## 확인 질문

:::check[$\operatorname{SO}(3)$은 $\mathbb{S}^2 \times \mathbb{T}$와 위상동형인가?]
아닙니다. (2)의 증명에서 본 대로 $\mathbb{S}^2 \times \mathbb{T}$의 기본군은 어느 밑점에서나 $\mathbb{Z}$와 동형이라 무한군입니다. $\operatorname{SO}(3)$의 기본군은 원소가 둘입니다. 회전마다 축과 각이 있다고 해서 회전의 공간이 축의 공간과 각의 공간의 곱이 되는 것은 아닙니다.
:::

:::check[연속으로 움직이는 회전 $\gamma(t)$ 하나를 따라가며 단위 사원수를 연속으로 고를 수 있는가?]
고를 수 있습니다. [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (5)의 들어올림이 그것입니다. (2)의 (i)과 어긋나지 않습니다. 들어올림은 시각 $t$의 함수이지 회전 $Q$의 함수가 아닙니다. 한 바퀴 도는 경로에서는 $\gamma(0) = \gamma(1) = I_3$인데 고른 사원수는 $\mathbf{1}$과 $-\mathbf{1}$로 다릅니다.
:::
