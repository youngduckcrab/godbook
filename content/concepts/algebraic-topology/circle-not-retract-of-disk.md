---
title: 원은 닫힌 원판의 수축이 아니다
title_en: The Circle Is Not a Retract of the Closed Disk
aliases: [원판에서 원으로 가는 수축사상은 없다, 수축사상이 없다는 정리, no-retraction theorem, circle is not a retract of the disk]
kind: theorem
field: algebraic-topology
msc: ["55M20"]
level: undergrad
summary: 닫힌 원판 C(0, 1) 에서 원 𝕋 로 가는 수축사상은 없고, 닫힌 원판을 품는 복소평면의 부분집합에서 𝕋 로 가는 수축사상도 없다. 또 닫힌 원판 C(a, r) 위의 연속함수가 0 을 값으로 갖지 않으면 경계의 원을 한 바퀴 돌 때 그 값의 0 둘레의 감는 수는 0 이고, 그래서 경계 위의 감는 수가 0 이 아니면 그 함수는 열린 원판 B(a, r) 안에 근을 갖는다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, interval, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, unit-circle-parametrization, circle-from-interval, continuous-path, fundamental-group, retraction, contractible-space, fundamental-group-of-circle, winding-number, properties-of-winding-number, dog-on-a-leash]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, 3.4 Applications of π₁(S¹), Theorem 3.6 의 (1)과 그 증명 (cc.tex:1112–1122, p. 9); Theorem 3.7 의 증명, p. 9"
    checked: original
    note: "출처 Theorem 3.6 (Brouwer's fixed point theorem)의 (1)은 원 S¹ 이 원판 D² 의 retract 가 아니라는 것이고, 증명은 포함함수가 유도하는 i_* : ℤ = π₁(S¹) → π₁(D²) = 0 이 단사가 아니므로 Corollary 1.7 에 의해 retract 일 수 없다는 한 줄이다. 이 항목의 (1)이 같은 진술이고 증명도 같은 길이며, 이 항목은 π₁(D²) = 0 을 '축약가능한 공간'의 (6)의 (iii)으로, π₁(S¹) 의 두 원소가 다르다는 것을 '원의 기본군'의 (1)로 짚는다. (2)와 (3)은 그 정리의 진술에 없다. (3)의 (i)은 출처 Theorem 3.7 의 증명이 근이 없는 다항식 p 에 대하여 p|S¹(R) 이 ℂ 를 거치므로 ℂ − {0} 안에서 nullhomotopic 이라고 하는 것과 같은 발상이다."
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.11 의 (a)와 (c) (155, 157)"
    checked: original
    note: "출처 연습문제 4.11 (c)의 힌트는 고정점이 없는 h 로 retraction r : D² → S¹ 을 만들어 (a)(retraction 이 유도하는 r_* 는 전사)와 어긋남을 이끌라고 한다. 곧 출처는 이 항목의 (1)을 (a)와 π₁ 의 계산에서 나오는 것으로 두고 따로 진술하지 않는다. 이 항목의 증명은 (a) 대신 포함함수 쪽의 단사를 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, Exercise 5.4.7 (p.139)"
    checked: original
    note: "출처 연습문제 5.4.7 은 영역 U 에서 g² = z − p 인 정칙함수 g 가 있으면 n(γ; p) = 1 인 닫힌 경로 γ 가 U 안에 없다는 것을 보이라고 하고, 정리 자체가 아니라 '정리의 동기'를 쓰라는 힌트를 준다. 영점이 없는 곳에서는 감는 수가 0 이 된다는 같은 쪽의 발상이고, 이 항목의 (3)의 (i)은 정칙성 없이 연속함수에 대하여 원판 위의 호모토피로 그것을 보인다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수, $\operatorname{Re}$은 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $\mathbb{C}$에는 그 항목의 거리위상을, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. 수축사상과 수축은 [[retraction|수축사상]]의 것이다. 연속 경로와 그 상은 [[continuous-path]]의 것이고, 닫힌 연속 경로 $\eta_n$은 [[fundamental-group-of-circle|원의 기본군]]의 것이며, 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 연속 경로의 상수배와 합 $c\gamma + b$는 [[properties-of-winding-number|감는 수의 성질]]에서처럼 값마다 정한 함수이다.

다음이 성립한다.

1. (닫힌 원판) $\mathbb{T} \subseteq C(0, 1)$이고, $C(0, 1)$에서 $\mathbb{T}$로의 수축사상은 없다. 곧 $\mathbb{T}$는 $C(0, 1)$의 수축이 아니다.
2. (닫힌 원판을 품는 집합) $S$가 $C(0, 1) \subseteq S \subseteq \mathbb{C}$인 집합이면 $\mathbb{T} \subseteq S$이고, $\mathbb{T}$는 $S$의 수축이 아니다. 특히 $\mathbb{T}$는 $\mathbb{C}$의 수축이 아니고, $1 < R$인 모든 실수 $R$에 대하여 $B(0, R)$의 수축이 아니다.
3. (원판 위의 근) $a$가 복소수이고 $r$가 양의 실수이며 $f : C(a, r) \to \mathbb{C}$가 연속이라 하자. $t \in [0, 1]$에서의 값이 $a + r\eta_1(t)$인 함수 $a + r\eta_1$은 값이 모두 $C(a, r)$에 들고, 공역을 $C(a, r)$로 둔 그것과 $f$의 합성 $f \circ (a + r\eta_1)$은 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이다.
   - (i) $f$의 값이 모두 $0$이 아니면 $W\bigl(f \circ (a + r\eta_1), 0\bigr) = 0$이다.
   - (ii) $0$이 $f \circ (a + r\eta_1)$의 상에 들지 않고 $W\bigl(f \circ (a + r\eta_1), 0\bigr) \ne 0$이면, $f(z) = 0$인 $z \in B(a, r)$가 있다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus as in the entry on the modulus. The open ball $B(a, r)$ and the closed ball $C(a, r)$ are as in the entry on the metric of the complex plane; $\mathbb{C}$ carries the metric topology of that entry and subsets of $\mathbb{C}$ carry the subspace topology. The circle $\mathbb{T}$ is as in the entry on the parametrization of the circle $\mathbb{T}$. Retractions and retracts are as in the entry on retractions. Paths and their images are as in the entry on continuous paths, the closed paths $\eta_n$ as in the entry on the fundamental group of the circle, and the winding number $W(\gamma, a)$ as in the entry on the winding number. Constant multiples and sums $c\gamma + b$ of paths are the functions defined value by value, as in the entry on properties of the winding number.

Then the following hold.

1. (Closed disk) $\mathbb{T} \subseteq C(0, 1)$, and there is no retraction from $C(0, 1)$ to $\mathbb{T}$. That is, $\mathbb{T}$ is not a retract of $C(0, 1)$.
2. (Sets containing the closed disk) If $S$ is a set with $C(0, 1) \subseteq S \subseteq \mathbb{C}$, then $\mathbb{T} \subseteq S$ and $\mathbb{T}$ is not a retract of $S$. In particular, $\mathbb{T}$ is not a retract of $\mathbb{C}$, nor of $B(0, R)$ for any real number $R$ with $1 < R$.
3. (Roots in a disk) Let $a$ be a complex number, $r$ a positive real number and $f : C(a, r) \to \mathbb{C}$ continuous. The function $a + r\eta_1$ whose value at $t \in [0, 1]$ is $a + r\eta_1(t)$ takes all its values in $C(a, r)$, and the composite $f \circ (a + r\eta_1)$ of $f$ with it, regarded with codomain $C(a, r)$, is a path in $\mathbb{C}$ whose initial and terminal points coincide.
   - (i) If no value of $f$ is $0$, then $W\bigl(f \circ (a + r\eta_1), 0\bigr) = 0$.
   - (ii) If $0$ does not lie in the image of $f \circ (a + r\eta_1)$ and $W\bigl(f \circ (a + r\eta_1), 0\bigr) \ne 0$, then there is $z \in B(a, r)$ with $f(z) = 0$.
:::

## 직관

북의 가죽이 테에 붙어 있다고 합시다. 가죽을 찢지 않고 연속으로 움직여서 가죽 전체를 테 위로 옮기되, 처음부터 테에 붙어 있던 가장자리는 움직이지 않게 할 수 있을까요? (1)은 그럴 수 없다고 말합니다. "찢지 않고"가 수축사상의 연속이고, "가장자리는 그대로"가 $\mathbb{T}$의 점을 제자리에 두는 조건입니다. 비유와 다른 점은, 수축사상은 시간에 따라 옮겨 가는 과정이 아니라 처음과 끝만 잇는 함수 하나라는 것입니다.

기본군으로 보면 까닭이 짧습니다. 원 위를 한 바퀴 도는 $\eta_1$은 원 안에서는 한 점으로 오므라들지 않지만, 원판 안에서는 오므라듭니다. 수축사상이 있으면 원판 안에서 오므린 과정을 수축사상으로 원 위에 옮겨 원 안에서도 오므릴 수 있게 되어 어긋납니다. 이것이 [[retraction|수축사상]]의 (2)의 "포함함수가 유도하는 준동형은 단사"입니다.

(3)은 같은 생각을 근을 찾는 데 씁니다. 원판 위의 연속함수 $f$가 근을 갖지 않으면, 원판을 중심 쪽으로 오므리는 과정이 $0$을 지나지 않는 호모토피가 되어 경계 위의 감는 수가 상수 경로의 감는 수 $0$과 같아집니다. 그래서 경계 위의 감는 수가 $0$이 아니면 원판 안 어딘가에서 $f$는 $0$이 됩니다. 그 역은 성립하지 않습니다(반례 '감는 수가 $0$인데 근이 있는 예').

## 증명

:::idea
(1)은 수축사상이 유도하는 준동형의 단사성으로 원의 기본군을 원판의 기본군 안에 넣으면, 원소가 하나뿐인 군에 서로 다른 두 원소가 들어가 어긋난다는 것입니다. (3)은 $f(a + tr\eta_1(s))$라는 호모토피를 감는 수의 호모토피 불변에 넣습니다.
:::

:::hint
$\pi_1(\mathbb{T}, 1)$에서 서로 다른 두 원소를 찾아 보십시오. $[\eta_0]$과 $[\eta_1]$은 들어올림 대응에서 어디로 갑니까?
:::

:::hint
(3)에서 $t$를 $0$부터 $1$까지 움직일 때 $s$에서의 값이 $f(a + tr\eta_1(s))$인 함수는 어떤 연속 경로에서 어떤 연속 경로로 바뀝니까?
:::

:::proof
아래에서 "부분공간 연속 (2)"처럼 쓴 것은 [[subspace-and-continuity]]의 번호이고, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의, "절댓값 (3)"은 [[modulus-of-complex-number]]의, "성질 (2)"는 [[properties-of-winding-number|감는 수의 성질]]의 번호이다. [[subspace-topology]]의 (4)에 의해 $\mathbb{C}$의 부분집합 $A \subseteq B$에서 $A$에 $B$의 부분공간 위상을 주어도 $\mathbb{C}$의 부분공간 위상을 주어도 같으므로, 아래의 부분집합의 위상은 모두 $\mathbb{C}$의 부분공간 위상이다.

**(1).** $z \in \mathbb{T}$이면 $|z - 0| = |z| = 1 \le 1$이므로 [[complex-plane-as-metric-space|복소평면의 거리]]의 (3)에 의해 $z \in C(0, 1)$이다. 따라서 $\mathbb{T} \subseteq C(0, 1)$이다.

$C(0, 1)$에서 $\mathbb{T}$로의 수축사상 $\rho$가 있다고 하자. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $1 \in \mathbb{T}$이므로, [[retraction|수축사상]]의 (2)를 $X = C(0, 1)$, $A = \mathbb{T}$, 점 $1$에 쓰면 포함함수 $j : \mathbb{T} \to C(0, 1)$이 유도하는 $j_* : \pi_1(\mathbb{T}, 1) \to \pi_1(C(0, 1), 1)$은 단사이다.

한편 [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $\eta_0$과 $\eta_1$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고 $\phi_0([\eta_0]) = 0$, $\phi_0([\eta_1]) = 1$이다. $\phi_0$은 함수이고 $0 \ne 1$이므로 $[\eta_0] \ne [\eta_1]$이다. $j_*$가 단사이므로 $j_*([\eta_0]) \ne j_*([\eta_1])$이고, 둘은 $\pi_1(C(0, 1), 1)$의 원소이다. 그런데 $1 \in C(0, 1)$이므로 [[contractible-space|축약가능한 공간]]의 (6)의 (iii)을 $a = 0$, $r = 1$, $z_0 = 1$에 쓰면 $\pi_1(C(0, 1), 1)$의 원소는 하나뿐이다. 이것은 어긋난다. 따라서 $C(0, 1)$에서 $\mathbb{T}$로의 수축사상은 없다.

**(2).** (1)에 의해 $\mathbb{T} \subseteq C(0, 1) \subseteq S$이다. $S$에서 $\mathbb{T}$로의 수축사상 $\rho$가 있다고 하자. 부분공간 연속 (2)에 의해 제한 $\rho|_{C(0, 1)} : C(0, 1) \to \mathbb{T}$는 연속이고, $\mathbb{T}$의 모든 점 $w$에서 $\rho|_{C(0, 1)}(w) = \rho(w) = w$이다. 따라서 $\rho|_{C(0, 1)}$은 $C(0, 1)$에서 $\mathbb{T}$로의 수축사상이고, (1)과 어긋난다. 따라서 $\mathbb{T}$는 $S$의 수축이 아니다.

$S = \mathbb{C}$는 조건을 만족한다. $1 < R$이면 $z \in C(0, 1)$에서 $|z| \le 1 < R$이므로 $z \in B(0, R)$이고, $S = B(0, R)$도 조건을 만족한다.

**(3)의 앞부분.** [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $\eta_1 = e_0$이고, [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (i)에 의해 $e_0 : [0, 1] \to \mathbb{T}$는 연속이므로 부분공간 연속 (3)의 (i)에 의해 공역을 $\mathbb{C}$로 둔 $\eta_1$도 연속이다. $t \in [0, 1]$이면 $\eta_1(t) \in \mathbb{T}$이므로 절댓값 (3), (5)에 의해
$$
|(a + r\eta_1(t)) - a| = |r|\,|\eta_1(t)| = r
$$
이고, 따라서 $a + r\eta_1(t) \in C(a, r)$이다. 연산 (2)와 (3)에 의해 $a + r\eta_1 : [0, 1] \to \mathbb{C}$는 연속이고, 부분공간 연속 (3)의 (i)에 의해 공역을 $C(a, r)$로 둔 것도 연속이다. [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $f \circ (a + r\eta_1) : [0, 1] \to \mathbb{C}$는 연속이고, $\eta_1(0) = \eta_1(1)$이므로 시작점과 끝점이 같다.

**(3)의 (i).** $[0, 1] \times [0, 1]$에 곱위상([[product-topology|두 공간의 곱위상]])을 주고, $(s, t)$에서의 값이
$$
K(s, t) = a + (tr)\,\eta_1(s)
$$
인 함수 $K : [0, 1] \times [0, 1] \to \mathbb{C}$를 둔다. [[maps-into-a-product|곱공간으로 가는 함수]]의 (1)의 (i)에 의해 두 사영 $\pi_1$, $\pi_2 : [0, 1] \times [0, 1] \to [0, 1]$은 연속이다. 연속사상의 합성 (1)에 의해 $\eta_1 \circ \pi_1$이 연속이고, 부분공간 연속 (1)의 (i)과 연산 (2)에 의해 $[0, 1]$에서 $\mathbb{R}$로의 포함함수와 $\iota$가 연속이므로 $(s, t)$에서의 값이 $\iota(t)$인 함수가 연속이다. 상수 $\iota(r)$, $a$의 상수함수도 연산 (2)에 의해 연속이다. 따라서 연산 (2), (3)에 의해 $K$는 연속이다. 절댓값 (3), (5)와 $|\eta_1(s)| = 1$에 의해 $|K(s, t) - a| = tr\,|\eta_1(s)| = tr \le r$이므로 $K$의 값은 모두 $C(a, r)$에 들고, 부분공간 연속 (3)의 (i)과 연속사상의 합성 (1)에 의해
$$
H(s, t) = f\bigl(K(s, t)\bigr)
$$
로 정한 $H : [0, 1] \times [0, 1] \to \mathbb{C}$는 연속이다.

$t \in [0, 1]$이면 $\eta_1(0) = \eta_1(1) = 1$이므로 $K(0, t) = a + tr = K(1, t)$이고, 따라서 $H(0, t) = H(1, t)$이다. $f$의 값이 모두 $0$이 아니므로 $0$은 $H$의 상에 들지 않는다. 성질 (2)의 (i)에 의해 $W(H_1, 0) = W(H_0, 0)$이다. 여기서 $H_0$은 $s$에서의 값이 $f(K(s, 0)) = f(a)$인 함수, 곧 $f(a)$의 상수 연속 경로([[continuous-path]]의 (1))이고, $f(a) \ne 0$이므로 성질 (5)의 (i)에 의해 $W(H_0, 0) = 0$이다. $H_1$은 $s$에서의 값이 $f(a + r\eta_1(s))$인 함수, 곧 $f \circ (a + r\eta_1)$이다. 따라서 $W\bigl(f \circ (a + r\eta_1), 0\bigr) = 0$이다.

**(3)의 (ii).** $f$의 값이 모두 $0$이 아니면 (i)에 의해 $W\bigl(f \circ (a + r\eta_1), 0\bigr) = 0$이어서 가정과 어긋나므로, $f(z) = 0$인 $z \in C(a, r)$가 있다. $|z - a| = r$이라 하자. $w = (z - a)/r$로 두면 절댓값 (4), (5)에 의해 $|w| = 1$이므로 $w \in \mathbb{T}$이고, [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iv)에 의해 $e_0(s) = w$인 $s \in [0, 1]$이 있다. 그러면 $\eta_1(s) = w$이고 $z = a + r\eta_1(s)$이므로 $0 = f(z)$는 $f \circ (a + r\eta_1)$의 상에 든다. 이것은 가정과 어긋난다. 따라서 $|z - a| \ne r$이고, $|z - a| \le r$이므로 $|z - a| < r$, 곧 $z \in B(a, r)$이다.
:::

## 예시와 반례

:::example[원점을 뺀 평면에서는 수축된다]
[[retraction|수축사상]]의 (5)의 (iv)에 의해 $z$를 $z/|z|$로 보내는 함수 $\mathbb{C} - \{0\} \to \mathbb{T}$는 수축사상이고, $\mathbb{T}$는 $\mathbb{C} - \{0\}$의 수축입니다. $\mathbb{C} - \{0\}$은 $0 \in C(0, 1)$을 품지 않으므로 (2)의 가정을 만족하지 않습니다. 원판에서 단 한 점 $0$을 빼는 것만으로 수축사상이 생기고, 그 수축사상은 $0$ 가까이에서 방향 $z/|z|$를 따라 원의 모든 점으로 갈라집니다.
:::

:::example[경계에서 감는 수를 재어 근을 찾기]
$C(0, 1)$ 위의 함수 $f(z) = 2z + \overline{z}^2 - \tfrac{1}{2}$를 생각합시다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3)에 의해 $f$는 연속입니다. (3)에서 $a = 0$, $r = 1$이면 $a + r\eta_1 = \eta_1$이고 $f \circ \eta_1 = 2\eta_1 + g$이며, $g$는 $t$에서의 값이 $\overline{\eta_1(t)}^2 - \tfrac{1}{2}$인 연속 경로입니다. [[complex-triangle-inequality|복소수의 삼각부등식]]과 [[modulus-of-complex-number]]의 (2), [[power-of-a-complex-number]]의 (4)에 의해 모든 $t$에서
$$
\begin{aligned}
|g(t)| &\le |\eta_1(t)|^2 + \tfrac{1}{2} = \tfrac{3}{2} \\
&< 2 = |2\eta_1(t)|
\end{aligned}
$$
이고 $g(0) = g(1)$이므로, [[dog-on-a-leash|목줄 보조정리]]의 (3)에 의해 $0$은 $2\eta_1 + g$의 상에 들지 않고 $W(2\eta_1 + g, 0) = W(2\eta_1, 0)$입니다. [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)에 의해 $W(0 + 2\eta_1, 0) = 1 \ne 0$이므로, (3)의 (ii)에 의해 $f$는 $B(0, 1)$ 안에 근을 갖습니다. 실제로 실수 $x$에서 $f(x) = x^2 + 2x - \tfrac{1}{2}$이므로 $x = -1 + \sqrt{3/2} \approx 0.2247$이 그런 근입니다.
:::

:::counterexample[감는 수가 $0$인데 근이 있는 예]
$C(0, 1)$ 위의 함수 $f(z) = |z|^2 - \tfrac{1}{4}$(실수를 복소수로 옮겨 읽습니다)는 연속이고 $f(\tfrac{1}{2}) = 0$입니다. 그런데 경계에서는 $|\eta_1(t)| = 1$이므로 (3)의 $f \circ (a + r\eta_1)$, 곧 $a = 0$, $r = 1$일 때의 $f \circ \eta_1$은 $\tfrac{3}{4}$의 상수 연속 경로이고, [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (i)에 의해 그 $0$ 둘레의 감는 수는 $0$입니다. 곧 (3)의 (ii)의 거꾸로, "근이 있으면 경계 위의 감는 수가 $0$이 아니다"는 이 $f$에서 거짓입니다.
:::

:::counterexample[원환에서 원으로 가는 수축사상]
$A = \{z \in \mathbb{C} : 1 \le |z| \le 2\}$는 닫혀 있고 유계이며 $\mathbb{T}$를 품지만, (1)과 달리 $\mathbb{T}$는 $A$의 수축입니다. $A \subseteq \mathbb{C} - \{0\}$이므로 [[retraction|수축사상]]의 (5)의 (iv)의 수축사상을 $A$로 제한한 함수, 곧 $z$에서의 값이 $z/|z|$인 함수 $A \to \mathbb{T}$는 [[subspace-and-continuity]]의 (2)에 의해 연속이고 $\mathbb{T}$의 점을 제자리에 둡니다. $A$는 $0$을 품지 않으므로 (2)의 가정 $C(0, 1) \subseteq A$가 깨집니다.
:::

## 역사와 맥락

Møller 는 강의록의 Theorem 3.6 을 "Brouwer's fixed point theorem"이라 부르고, 그 (1)로 원이 원판의 retract 가 아니라는 것을, (2)로 원판에서 자기 자신으로 가는 사상이 고정점을 갖는다는 것을 진술합니다. 이 사이트는 (2)를 [[brouwer-fixed-point-theorem-dim-2|2차원 브라우어 고정점 정리]]로 따로 둡니다.

## 확인 질문

:::check[$\mathbb{T}$는 닫힌 원판 $C(0, 2)$의 수축인가?]
아닙니다. $z \in C(0, 1)$이면 $|z| \le 1 \le 2$이므로 $C(0, 1) \subseteq C(0, 2) \subseteq \mathbb{C}$이고, (2)를 $S = C(0, 2)$에 쓰면 $\mathbb{T}$는 $C(0, 2)$의 수축이 아닙니다.
:::

:::check[$C(0, 1)$ 위의 $f(z) = \overline{z}$에 (3)을 쓰면 무엇을 얻는가?]
$a = 0$, $r = 1$일 때의 $f \circ (a + r\eta_1) = f \circ \eta_1$은 $t$에서의 값이 $\overline{\eta_1(t)}$인 연속 경로입니다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\mathbb{T}$의 원소 $w$에서 $\overline{w} = w^{-1}$이므로 이것은 $1/\eta_1$이고, $0$은 그 상에 들지 않습니다. [[properties-of-winding-number|감는 수의 성질]]의 (4)와 (5)의 (ii)에 의해 $W(1/\eta_1, 0) = -W(\eta_1, 0) = -1 \ne 0$이므로 (3)의 (ii)에 의해 $\overline{z} = 0$인 $z \in B(0, 1)$이 있습니다. 실제로 $z = 0$입니다.
:::
