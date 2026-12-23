---
title: 2차원 브라우어 고정점 정리
title_en: Brouwer Fixed Point Theorem in Dimension Two
aliases: [브라우어 고정점 정리, 원판의 고정점 정리, Brouwer fixed point theorem, Brouwer's fixed-point theorem for the disk]
kind: theorem
field: algebraic-topology
msc: ["55M20"]
level: undergrad
summary: 닫힌 원판 C(a, r) 에서 자기 자신으로 가는 연속함수는 고정점을 갖는다. 고정점이 없다면 h(z) 에서 z 로 가는 반직선이 원과 만나는 점으로 원판에서 원으로 가는 수축사상을 만들 수 있어, 원이 닫힌 원판의 수축이 아니라는 정리와 어긋난다.
requires: [set, function, function-composition, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, power-function-is-continuous, continuity-agrees-with-analysis, metric-subspace-topology, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, contraction-mapping, max-metric-and-product-topology, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, unit-circle-parametrization, continuous-path, retraction, fundamental-group-of-circle, winding-number, properties-of-winding-number, dog-on-a-leash, circle-not-retract-of-disk]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, 3.4 Applications of π₁(S¹), Theorem 3.6 의 (2)와 그 증명 (cc.tex:1112–1127, p. 9)"
    checked: original
    note: "출처 Theorem 3.6 의 (2)는 원판 D² 에서 자기 자신으로 가는 사상이 고정점을 갖는다는 것이고, 증명은 '고정점이 없는 사상의 도움으로 D² 에서 S¹ 로의 retraction 을 만들 수 있는데 그런 것은 없다'는 두 문장뿐이며 수축사상의 식을 적지 않는다. 이 항목의 (1)이 같은 진술이고, 증명은 수축사상을 이차방정식의 근 τ(z) 로 식으로 정하고 연속성과 원 위에서 제자리라는 것을 보인다."
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #4, 연습문제 4.11 (c)와 그 뒤 문단 (157–159)"
    checked: original
    note: "출처 연습문제 4.11 (c)는 연속함수 h : D² → D² 가 고정점을 가짐을 보이라고 하고, 고정점이 없다고 가정해 h 로 retraction r : D² → S¹ 을 만들어 (a)와 어긋남을 이끌라는 힌트를 준다. 이 항목의 (1)과 증명의 길이 그것이다. 출처는 그 문장에서 D² 를 'the unit disk in ℝ³' 이라 하는데, 같은 출처 homeomorphisms.tex:178–181 이 Dⁿ 을 ℝⁿ 의 닫힌 단위 공으로 정의하므로 ℝ² 의 오식이다. 출처의 그 뒤 문단(159)은 이것이 콤팩트이고 볼록인 A ⊂ ℝⁿ 위의 연속함수 A → A 에 대한 Brouwer 고정점 정리의 특별한 경우이고, A = [0, 1] 인 경우가 연습문제 Brouwer-interval-exercise(exercises.tex:92)라고 적는다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $\mathbb{C}$에는 그 항목의 거리위상을, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 함수 $h : X \to X$에 대하여 $h(z) = z$인 $z \in X$를 $h$의 **고정점**(fixed point)이라 한다. 이것은 [[contraction-mapping|축소 사상과 고정점]]의 고정점과 같은 뜻이다.

다음이 성립한다.

1. (단위 원판) $h : C(0, 1) \to C(0, 1)$가 연속이면 $h$는 고정점을 갖는다. 곧 $h(z) = z$인 $z \in C(0, 1)$이 있다.
2. (아무 닫힌 원판) $a$가 복소수이고 $r$가 양의 실수이며 $h : C(a, r) \to C(a, r)$가 연속이면 $h$는 고정점을 갖는다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the conjugate $\overline{z}$ as in the entry on complex conjugates; the modulus as in the entry on the modulus. The closed ball $C(a, r)$ is as in the entry on the metric of the complex plane; $\mathbb{C}$ carries the metric topology of that entry and subsets of $\mathbb{C}$ carry the subspace topology. For a function $h : X \to X$, a point $z \in X$ with $h(z) = z$ is called a **fixed point** of $h$. This is the same notion as the fixed point in the entry on contraction mappings and fixed points.

Then the following hold.

1. (Unit disk) If $h : C(0, 1) \to C(0, 1)$ is continuous, then $h$ has a fixed point. That is, there is $z \in C(0, 1)$ with $h(z) = z$.
2. (Any closed disk) If $a$ is a complex number, $r$ is a positive real number and $h : C(a, r) \to C(a, r)$ is continuous, then $h$ has a fixed point.
:::

## 직관

컵에 든 커피를 저어도, 저은 뒤 처음과 같은 자리에 있는 커피 알갱이가 적어도 하나 있다는 이야기로 자주 소개됩니다. 컵의 바닥을 원판으로, 젓기 전 알갱이의 자리 $z$에 저은 뒤의 자리 $h(z)$를 대응시키는 것이 $h$이고, 알갱이가 흩어지지 않고 이웃끼리 이웃으로 간다는 것이 연속입니다. 비유와 다른 점은, 정리는 $h$가 전단사이기를 요구하지 않는다는 것입니다. 원판 전체를 한 점으로 모으는 함수에도 고정점이 있습니다.

까닭은 [[circle-not-retract-of-disk|원은 닫힌 원판의 수축이 아니다]]에 있습니다. 모든 점 $z$에서 $h(z) \ne z$라면, $h(z)$에서 출발해 $z$를 지나는 반직선을 따라가다 원 $\mathbb{T}$를 만나는 점을 $\rho(z)$라 할 수 있습니다. $z$가 처음부터 원 위에 있으면 그 점은 $z$ 자신이므로 $\rho$는 원의 점을 제자리에 두고, $h$가 연속이면 $\rho$도 연속이어서 원판에서 원으로 가는 수축사상이 됩니다. 증명은 이 "만나는 점"을 이차방정식의 근으로 식에 담습니다. 닫힌구간 $[0, 1]$에서 자기 자신으로 가는 연속함수의 고정점은 사잇값 정리만으로 나오고, 그 예는 [[intermediate-value-theorem-for-connected-spaces|연결공간의 사잇값 정리]]에 있습니다.

## 증명

:::idea
고정점이 없다고 하고 $u(z) = z - h(z)$로 둡니다. $|z + \tau u(z)|^2 = 1$을 $\tau$에 관한 이차방정식으로 보고 $0$ 이상인 근 $\tau(z)$를 근의 공식으로 정하면 $\rho(z) = z + \tau(z)u(z)$가 원판에서 원으로 가는 수축사상이 됩니다.
:::

:::hint
$|z + \tau u|^2$를 $\tau$의 이차식 $|u|^2\tau^2 + 2b\tau + (|z|^2 - 1)$로 전개하십시오. 여기서 $b = \operatorname{Re}(z\overline{u})$입니다. $|z| \le 1$이면 근의 공식의 근호 안은 $0$ 이상입니까?
:::

:::hint
$|z| = 1$이면 $b = 1 - \operatorname{Re}(z\overline{h(z)})$입니다. $|h(z)| \le 1$에서 $b$의 부호는 무엇이고, 그때 $\tau(z)$는 얼마입니까?
:::

:::proof
아래에서 "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호이고, "부분공간 연속 (3)"은 [[subspace-and-continuity]]의, "켤레 (2)"는 [[complex-conjugate]]의, "절댓값 (2)"는 [[modulus-of-complex-number]]의 번호이다. 실수의 계산은 [[real-number-arithmetic]], 부등식은 [[order-properties-of-reals]]로 한다. [[subspace-topology]]의 (4)에 의해 $\mathbb{T} \subseteq C(0, 1)$에 $C(0, 1)$의 부분공간 위상을 주어도 $\mathbb{C}$의 부분공간 위상을 주어도 같다.

**(1).** $h : C(0, 1) \to C(0, 1)$가 연속이고 고정점이 없다고 하자. 부분공간 연속 (3)의 (i)에 의해 공역을 $\mathbb{C}$로 둔 $h$도 연속이고, 부분공간 연속 (1)의 (i)에 의해 포함함수 $C(0, 1) \to \mathbb{C}$도 연속이다. $z \in C(0, 1)$에서의 값이 다음과 같은 함수들을 둔다.
$$
\begin{aligned}
u(z) &= z - h(z), \\
A(z) &= |u(z)|^2, \\
b(z) &= \operatorname{Re}\bigl(z\,\overline{u(z)}\bigr), \\
c(z) &= 1 - |z|^2, \\
m(z) &= b(z)^2 + A(z)\,c(z).
\end{aligned}
$$
$u$는 $\mathbb{C}$로, 나머지는 $\mathbb{R}$로 가는 함수이다.

*부호.* $h(z) \ne z$이므로 $u(z) \ne 0$이고, 절댓값 (1)에 의해 $0 < |u(z)|$, 따라서 $0 < A(z)$이다. $z \in C(0, 1)$이면 $0 \le |z| \le 1$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)에 의해 $|z|^2 \le 1$, 곧 $0 \le c(z)$이다. 따라서 $0 \le b(z)^2$와 함께 $0 \le m(z)$이다. [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{m(z)}$가 정해지고
$$
\begin{aligned}
\tau(z) &= \frac{-b(z) + \sqrt{m(z)}}{A(z)}, \\
\rho(z) &= z + \tau(z)\,u(z)
\end{aligned}
$$
로 실숫값 함수 $\tau$와 복소숫값 함수 $\rho : C(0, 1) \to \mathbb{C}$를 둔다.

*$|\rho(z)| = 1$.* $z \in C(0, 1)$이고 $\tau = \tau(z)$, $u = u(z)$라 하자. 절댓값 (2)와 켤레 (2), (4)에 의해
$$
\begin{aligned}
|z + \tau u|^2 &= (z + \tau u) \\
&\quad \cdot (\overline{z} + \tau\overline{u}) \\
&= |z|^2 + \tau\bigl(z\overline{u} + \overline{z\overline{u}}\bigr) \\
&\quad + \tau^2|u|^2
\end{aligned}
$$
이고, 켤레 (3)에 의해 $z\overline{u} + \overline{z\overline{u}} = 2\operatorname{Re}(z\overline{u}) = 2b(z)$이다. 따라서 $|\rho(z)|^2 = |z|^2 + 2b\tau + A\tau^2$이다(여기서 $b = b(z)$, $A = A(z)$, $m = m(z)$). $A\tau = -b + \sqrt{m}$이고 $\sqrt{m}\sqrt{m} = m$이므로
$$
\begin{aligned}
A\tau^2 + 2b\tau &= \tau\,(A\tau + 2b) \\
&= \frac{(\sqrt{m} - b)(\sqrt{m} + b)}{A} \\
&= \frac{m - b^2}{A} = c(z)
\end{aligned}
$$
이다. 그러면 $|\rho(z)|^2 = |z|^2 + 1 - |z|^2 = 1$이고, $0 \le |\rho(z)|$이므로 실수의 거듭제곱 (6)의 (iii)을 $|\rho(z)|$와 $1$에 쓰면($1^2 = 1$) $|\rho(z)| = 1$, 곧 $\rho(z) \in \mathbb{T}$이다.

*원 위에서 제자리.* $z \in \mathbb{T}$이면 $|z| = 1$이므로 $c(z) = 0$이고 $m(z) = b(z)^2$이다. 켤레 (2)와 절댓값 (2)에 의해 $z\overline{u(z)} = z\overline{z} - z\overline{h(z)} = 1 - z\overline{h(z)}$이므로, [[modulus-of-complex-number]]의 (6), (3)과 $|\overline{h(z)}| = |h(z)| \le 1$(절댓값 (2)와 $h(z) \in C(0, 1)$)에 의해
$$
\begin{aligned}
b(z) &= 1 - \operatorname{Re}\bigl(z\overline{h(z)}\bigr) \\
&\ge 1 - |z|\,|h(z)| \ge 0
\end{aligned}
$$
이다. 따라서 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{m(z)} = \sqrt{b(z)b(z)} = b(z)$이고 $\tau(z) = 0$, 곧 $\rho(z) = z$이다.

*연속.* 연산 (3)에 의해 $u$, $\overline{u}$, $z\overline{u}$, $|u|$, $|z|$가 연속이고, 연산 (1)에 의해 $b$가 연속이다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 실숫값 연속함수의 합과 곱은 연속이므로 $A$, $c$, $m$이 연속이다. $T = \{x \in \mathbb{R} : 0 \le x\}$로 두면 $m$의 값은 모두 $T$에 들므로 부분공간 연속 (3)의 (i)에 의해 공역을 $T$로 둔 $m$은 연속이다. [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (2)에 의해 $x \in T$에서의 값이 $\sqrt{x}$인 함수는 해석학 입문의 뜻으로 연속이고, [[metric-subspace-topology]]의 (2)와 [[continuity-agrees-with-analysis]]의 (3)에 의해 $T$에 부분공간 위상을 줄 때 위상의 뜻으로도 연속이다. [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $z$에서의 값이 $\sqrt{m(z)}$인 함수가 연속이다. 연산 (2)의 $\iota$와 합성하면 $\iota(-b + \sqrt{m})$과 $\iota(A)$가 $\mathbb{C}$로 가는 연속함수이고 $\iota(A)$의 값은 $0$이 아니므로, 연산 (4)의 (i)에 의해 $\iota(\tau) = \iota(-b + \sqrt{m})/\iota(A)$가 연속이고, 연산 (3)에 의해 $\rho = z + \iota(\tau)u$가 연속이다. $\rho$의 값은 모두 $\mathbb{T}$에 들므로 부분공간 연속 (3)의 (i)에 의해 공역을 $\mathbb{T}$로 둔 $\rho : C(0, 1) \to \mathbb{T}$는 연속이다.

이 $\rho$는 연속이고 $\mathbb{T}$의 점을 제자리에 두므로 [[retraction|수축사상]]의 정의에 의해 $C(0, 1)$에서 $\mathbb{T}$로의 수축사상이다. 이것은 [[circle-not-retract-of-disk|원은 닫힌 원판의 수축이 아니다]]의 (1)과 어긋난다. 따라서 $h$는 고정점을 갖는다.

**(2).** $z \in C(0, 1)$에서의 값이 $\varphi(z) = a + rz$인 함수와 $w \in C(a, r)$에서의 값이 $\psi(w) = (w - a)/r$인 함수를 둔다. 절댓값 (4), (5)에 의해 $|\varphi(z) - a| = r|z| \le r$이고 $|\psi(w)| = |w - a|/r \le 1$이므로 $\varphi : C(0, 1) \to C(a, r)$와 $\psi : C(a, r) \to C(0, 1)$가 정해지고, 연산 (2), (3)과 부분공간 연속 (1)의 (i), (3)의 (i)에 의해 둘 다 연속이다. 또 $\varphi(\psi(w)) = w$이다. 연속사상의 합성 (1)에 의해 $g = \psi \circ h \circ \varphi : C(0, 1) \to C(0, 1)$은 연속이고, (1)에 의해 $g(z) = z$인 $z \in C(0, 1)$이 있다. $w = \varphi(z)$로 두면 $\psi(h(w)) = z$이므로 $h(w) = \varphi(\psi(h(w))) = \varphi(z) = w$이다. 따라서 $w$는 $h$의 고정점이다.
:::

:::remark[감는 수로 하는 다른 증명]
(1)은 감는 수로도 증명됩니다. $f(z) = z - h(z)$로 두면 $f : C(0, 1) \to \mathbb{C}$는 연속이고, [[circle-not-retract-of-disk|원은 닫힌 원판의 수축이 아니다]]의 (3)에서 $a = 0$, $r = 1$로 두면 $a + r\eta_1 = \eta_1$이고 $f \circ \eta_1 = \eta_1 + g$이며 $g$는 $t$에서의 값이 $-h(\eta_1(t))$인 연속 경로입니다($\eta_n$은 [[fundamental-group-of-circle|원의 기본군]]의 것). $h$에 고정점이 없다면 $\eta_1 + g$의 값은 모두 $0$이 아니고, 모든 $t$에서
$$
\begin{aligned}
|g(t)| &= |h(\eta_1(t))| \le 1 \\
&< 1 + |\eta_1(t) + g(t)|
\end{aligned}
$$
이므로 $(\eta_1 + g) - \eta_1 = g$에 대하여 [[dog-on-a-leash|목줄 보조정리]]의 (1)의 가정($\gamma = \eta_1$, $\delta = \eta_1 + g$, $a = 0$)이 성립합니다. 따라서 $W(\eta_1 + g, 0) = W(\eta_1, 0) = 1$([[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii))이고, [[circle-not-retract-of-disk|원은 닫힌 원판의 수축이 아니다]]의 (3)의 (i)에 의해 $f$의 값이 모두 $0$이 아닐 수는 없습니다. 이것은 고정점이 없다는 가정과 어긋납니다.
:::

## 예시와 반례

:::example[경계에서 만나는 고정점]
$h(z) = (z^2 + 1)/2$로 두면 $z \in C(0, 1)$에서 [[complex-triangle-inequality|복소수의 삼각부등식]]과 [[power-of-a-complex-number]]의 (4)에 의해 $|h(z)| \le (|z|^2 + 1)/2 \le 1$이므로 $h : C(0, 1) \to C(0, 1)$는 연속함수입니다. 고정점은 $z^2 + 1 = 2z$, 곧 $(z - 1)^2 = 0$의 해이므로 $z = 1$ 하나뿐이고, 이것은 경계 $\mathbb{T}$ 위에 있습니다. 정리는 고정점이 원판의 안쪽에 있다고는 말하지 않습니다.
:::

:::counterexample[열린 원판에서는 고정점이 없을 수 있다]
열린 원판 $B(0, 1)$ 위의 $h(z) = (z + 1)/2$를 봅시다. $|z| < 1$이면 $|h(z)| \le (|z| + 1)/2 < 1$이므로 $h : B(0, 1) \to B(0, 1)$는 연속입니다. 그러나 $h(z) = z$이면 $z + 1 = 2z$, 곧 $z = 1$이고 $1 \notin B(0, 1)$이므로 이 $h$는 고정점이 없습니다. 원판이 닫혀 있다는 가정이 빠지면 결론이 깨질 수 있습니다.
:::

:::counterexample[원환의 반바퀴 회전]
$A = \{z \in \mathbb{C} : 1 \le |z| \le 2\}$ 위의 $h(z) = -z$는 $|{-z}| = |z|$이므로 $A$에서 $A$로 가는 연속함수입니다. $-z = z$이면 $z = 0 \notin A$이므로 이 $h$는 고정점이 없습니다. $A$는 닫혀 있고 유계이지만 가운데에 구멍이 있어 닫힌 원판과 위상동형이 아닙니다(이 반례 자체가 그 증거입니다. 위상동형사상이 있다면 (2)의 증명처럼 그것으로 옮겨, $A$에서 $A$로 가는 모든 연속함수가 고정점을 가져야 하기 때문입니다).
:::

## 역사와 맥락

Fuglede 는 연습문제 4.11 (c) 뒤에서 이 정리가, 콤팩트이고 볼록인 $A \subset \mathbb{R}^n$ 위의 연속함수 $A \to A$ 가 고정점을 갖는다는 Brouwer 고정점 정리의 특별한 경우라고 적습니다. 이 항목은 $n = 2$, 곧 복소평면의 닫힌 원판만 다룹니다. 모든 차원의 닫힌 공은 [[brouwer-fixed-point-theorem|브라우어 고정점 정리]]가, 공집합이 아닌 콤팩트 볼록집합은 뒤의 강의 "게임이론 입문"의 항목 "콤팩트 볼록집합의 브라우어 고정점 정리"가 다룹니다.

## 확인 질문

:::check[$C(0, 1)$ 위의 $h(z) = z + \tfrac{1}{2}$에 (1)을 쓸 수 있는가?]
쓸 수 없습니다. $h(1) = \tfrac{3}{2}$이고 $|\tfrac{3}{2}| > 1$이므로 $h$는 $C(0, 1)$에서 $C(0, 1)$로 가는 함수가 아닙니다. 실제로 $z + \tfrac{1}{2} = z$인 $z$는 없으므로 $h$는 고정점이 없습니다.
:::

:::check[$C(0, 1)$ 위의 $h(z) = \overline{z}$의 고정점 전체는 무엇인가?]
[[complex-conjugate]]의 (4)에 의해 $\overline{z} = z$인 것은 정확히 $z$가 실수인 복소수일 때이므로, 고정점 전체는 $-1 \le x \le 1$인 실수 $x$를 옮긴 $\iota(x)$ 전체입니다. 고정점은 하나일 수도 있고(예시 '경계에서 만나는 고정점') 이처럼 무한히 많을 수도 있습니다.
:::
