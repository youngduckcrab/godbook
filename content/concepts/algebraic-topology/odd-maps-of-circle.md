---
title: 원 위의 홀함수
title_en: Odd Maps of the Circle
aliases: [원의 홀함수, 대척점을 대척점으로 보내는 함수, 1차원 보르수크–울람 정리, 보르수크–울람 정리, odd map of the circle, antipodal map, Borsuk–Ulam theorem in dimension one]
kind: theorem
field: algebraic-topology
msc: ["55M25", "55M20"]
level: undergrad
summary: 원 𝕋 위의 연속함수 f 가 모든 z 에서 f(−z) = −f(z) 이고 값이 0 이 아니면, 원을 한 바퀴 돌 때 f 의 값은 0 둘레를 홀수 번 돈다. 따라서 그런 f 는 ℂ − {0} 으로 가는 사상으로서 영호모토픽이 아니다. 끝 번호로, 𝕋 에서 ℝ 로 가는 연속함수는 어떤 대척점 쌍에서 같은 값을 갖는다는 1차원 보르수크–울람 정리를 둔다.
requires: [set, function, function-composition, injective-surjective-bijective, even-and-odd, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, interval, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, max-metric-and-product-topology, connected-space, connected-subsets-of-reals, intermediate-value-theorem-for-connected-spaces, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, complex-exponential-function, addition-law-of-complex-exponential, periodicity-of-trigonometric-functions, unit-circle-parametrization, circle-from-interval, continuous-path, homotopy-of-maps, covering-map, exponential-covering-of-circle, fundamental-group-of-circle, winding-number, properties-of-winding-number]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, 3.4 Applications of π₁(S¹), 홀사상의 정의와 Lemma 3.8 과 그 증명 (cc.tex:1178–1212, pp. 9–10), Proposition 3.10 과 그 증명 (cc.tex:1238–1250, p. 10)"
    checked: original
    note: "출처는 모든 x ∈ S¹ 에서 f(−x) = −f(x) 인 사상 f : S¹ → S¹ 을 odd 라 하고, Lemma 3.8 에서 홀사상 f 에 Rf(1) = 1 이 되게 회전 R 을 합성하면 (Rf)_* 가 홀수 배이고 따라서 f 는 영호모토픽이 아니라고 한다. 출처의 증명은 ω₁ 의 들어올림 ω̃ 에 대해 ω̃(s + 1/2) = ω̃(s) + q/2 (q 는 'some odd integer') 이고 [0, 1/2] 의 연결성으로 q 가 s 에 따르지 않으므로 ω̃(1) = q 라고 한다. 이 항목의 (1)과 (2)가 그 내용이고, 값이 ℂ − {0} 에 드는 f 로 넓혀 감는 수로 진술하며, 회전 R 대신 아무 들어올림의 끝점의 차(감는 수)를 쓴다. 증명은 차 ũ(t + ½) − ũ(t) − ½ 가 정수값 연속함수라는 것으로 하고, 그 정수를 q 라 하면 감는 수가 2q + 1 이어서 홀수라는 것이 따른다(출처의 q 는 이 항목의 2q + 1 이다). 출처 Proposition 3.10(Borsuk–Ulam theorem for n = 1)은 연속 f : S¹ → ℝ 에 f(x) = f(−x) 인 x 가 있다는 것이고, g(x) = f(x) − f(−x) 가 홀이어서 양의 값과 음의 값을 갖거나 0 이며 연결성으로 0 을 갖는다고 증명한다. 이 항목의 (3)이 같은 진술이고 증명도 같은 길이다. 출처가 그 뒤에 적는 'S¹ 에서 ℝ 로 가는 단사 사상은 없다'는 이 항목의 (3)의 둘째 문장이다. 출처는 홀사상의 정의 바로 뒤에 원의 회전과 반사는 선형이므로 홀이라고 적는다. 예시 '거듭제곱과 켤레'의 켤레(반사)와 확인 질문 '$f(z) = iz$로 정한 $f : \\mathbb{T} \\to \\mathbb{T}$는 영호모토픽인가?'의 회전이 그 경우이고, 그 확인 질문의 결론은 Lemma 3.8 의 결론(f 는 영호모토픽이 아니다)을 회전에 쓴 것과 같다."
  - ref: fuglede-basic-topology
    loc: "exercises.tex 의 Set #2, 연습문제 2.13 (91)"
    checked: original
    note: "출처 연습문제 2.13 은 연속 f : S¹ → ℝ 에 f(x) = f(−x) 인 점 x ∈ S¹ 이 있음을 보이라고 한다. 이 항목의 (3)의 첫 문장과 같은 진술이다. 출처는 이것을 연결성 단원의 연습문제로 두고, 이 항목의 (3)의 증명도 기본군이나 감는 수를 쓰지 않고 연결성과 사잇값 정리만 쓴다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 주며, $\mathbb{R}$에는 보통 위상을 준다. 연속 경로 $\eta_1$은 [[fundamental-group-of-circle|원의 기본군]]의 것이고 값이 모두 $\mathbb{T} \subseteq \mathbb{C}$에 드는 $\mathbb{C}$의 연속 경로로 보며, 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]], 영호모토픽은 [[homotopy-of-maps|사상의 호모토피]]의 것이다. 홀수는 [[even-and-odd|짝수와 홀수]]의 것이다. $z \in \mathbb{T}$이면 $|-z| = |z| = 1$이므로 $-z \in \mathbb{T}$이다.

**원 위의 홀함수.** $\mathbb{T}$에서 $\mathbb{C}$의 부분집합으로 가는 함수 $f$가 **홀함수**(odd function)라는 것은 정확히 모든 $z \in \mathbb{T}$에서 $f(-z) = -f(z)$일 때이다. 이것은 강의 "푸리에 급수"의 홀함수와 같은 조건을, 정의역이 $0$에 대해 대칭인 $\mathbb{R}$의 부분집합이 아니라 $\mathbb{T}$일 때 쓴 것이다. 함수 $f$가 $\mathbb{T}$에서 정의되었을 때 $f \circ \eta_1$은 $t \in [0, 1]$에서의 값이 $f(\eta_1(t))$인 함수이다.

다음이 성립한다.

1. (감는 수는 홀수) $f : \mathbb{T} \to \mathbb{C}$가 연속인 홀함수이고 모든 $z \in \mathbb{T}$에서 $f(z) \ne 0$이면, $f \circ \eta_1$은 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않으며 $W(f \circ \eta_1, 0)$은 홀수이다.
2. (영호모토픽이 아니다) $\mathbb{C} - \{0\}$에 부분공간 위상을 주자. $f : \mathbb{T} \to \mathbb{C} - \{0\}$가 연속인 홀함수이면 $f$는 영호모토픽이 아니다. 특히 $f : \mathbb{T} \to \mathbb{T}$가 연속인 홀함수이면 $f$는 $\mathbb{T}$에서 $\mathbb{T}$로의 연속함수로서도, 공역을 $\mathbb{C} - \{0\}$로 둔 연속함수로서도 영호모토픽이 아니다.
3. (1차원 보르수크–울람 정리) $f : \mathbb{T} \to \mathbb{R}$가 연속이면 $f(z) = f(-z)$인 $z \in \mathbb{T}$가 있다. 따라서 $\mathbb{T}$에서 $\mathbb{R}$로 가는 연속함수는 단사가 아니다.
:::

:::english
Complex numbers are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus as in the entry on the modulus. The circle $\mathbb{T}$ is as in the entry on the parametrization of $\mathbb{T}$; $\mathbb{C}$ carries the metric topology of the entry on the metric of the complex plane, subsets of $\mathbb{C}$ carry the subspace topology, and $\mathbb{R}$ carries the standard topology. The path $\eta_1$ is as in the entry on the fundamental group of the circle, regarded as a path in $\mathbb{C}$ with all values in $\mathbb{T} \subseteq \mathbb{C}$; the winding number $W(\gamma, a)$ is as in the entry on winding numbers, and null-homotopic as in the entry on homotopies of maps. Odd integers are as in the entry on even and odd numbers. If $z \in \mathbb{T}$, then $|-z| = |z| = 1$, so $-z \in \mathbb{T}$.

**Odd functions on the circle.** A function $f$ from $\mathbb{T}$ to a subset of $\mathbb{C}$ is called **odd** precisely when $f(-z) = -f(z)$ for all $z \in \mathbb{T}$. This is the condition defining odd functions in the course on Fourier series, used on $\mathbb{T}$ instead of on a subset of $\mathbb{R}$ symmetric about $0$. For a function $f$ defined on $\mathbb{T}$, $f \circ \eta_1$ is the function whose value at $t \in [0, 1]$ is $f(\eta_1(t))$.

Then the following hold.

1. (The winding number is odd) If $f : \mathbb{T} \to \mathbb{C}$ is a continuous odd function and $f(z) \ne 0$ for all $z \in \mathbb{T}$, then $f \circ \eta_1$ is a path in $\mathbb{C}$ whose initial and terminal points coincide, $0$ does not lie on its image, and $W(f \circ \eta_1, 0)$ is odd.
2. (Not null-homotopic) Give $\mathbb{C} - \{0\}$ the subspace topology. If $f : \mathbb{T} \to \mathbb{C} - \{0\}$ is a continuous odd function, then $f$ is not null-homotopic. In particular, if $f : \mathbb{T} \to \mathbb{T}$ is a continuous odd function, then $f$ is not null-homotopic, neither as a continuous function from $\mathbb{T}$ to $\mathbb{T}$ nor as a continuous function with codomain $\mathbb{C} - \{0\}$.
3. (Borsuk–Ulam theorem in dimension one) If $f : \mathbb{T} \to \mathbb{R}$ is continuous, then there is $z \in \mathbb{T}$ with $f(z) = f(-z)$. Hence no continuous function from $\mathbb{T}$ to $\mathbb{R}$ is injective.
:::

## 직관

$z$와 $-z$는 원의 지름의 두 끝, 곧 대척점입니다. 홀함수는 대척점의 값을 서로 반대 방향으로 보내므로, 원을 반 바퀴 돌 때 $f$의 값의 방향도 "반 바퀴 더하기 정수 바퀴"만큼 돕니다. 나머지 반 바퀴에서도 같은 양만큼 돌므로 한 바퀴 동안 돈 횟수는 $2q + 1$, 곧 홀수입니다. 홀수는 $0$이 아니므로, $f$를 상수함수로 연속하게 바꿀 수 없습니다. 상수함수의 감는 수는 $0$이기 때문입니다.

(3)은 기본군 없이 연결성만으로 나옵니다. $h(z) = f(z) - f(-z)$는 $h(-z) = -h(z)$이므로, $h(1)$이 $0$이 아니면 $h(1)$과 $h(-1)$은 부호가 반대이고, 원이 연결이므로 그 사이 어딘가에서 $h$는 $0$이 됩니다. 지구의 적도를 따라 기온을 재면 정반대 쪽 두 지점의 기온이 같은 곳이 있다는 이야기로 소개되곤 합니다.

## 증명

:::idea
$f \circ \eta_1$을 원으로 옮긴 연속 경로의 들어올림 $\tilde u$에서 $\tilde u(t + \tfrac{1}{2}) - \tilde u(t) - \tfrac{1}{2}$은 $[0, \tfrac{1}{2}]$ 위의 정수값 연속함수이므로 상수 $q$이고, 그러면 감는 수는 $2q + 1$입니다.
:::

:::hint
$\eta_1(t + \tfrac{1}{2}) = -\eta_1(t)$이고 $e(\tfrac{1}{2}) = -1$입니다. $e\bigl(\tilde u(t + \tfrac{1}{2}) - \tilde u(t) - \tfrac{1}{2}\bigr)$을 계산해 보십시오.
:::

:::hint
(2)는 영호모토피를 $\eta_1$과 합성해, 감는 수의 호모토피 불변에 넣으십시오.
:::

:::proof
아래에서 "부분공간 연속 ($n$)"은 [[subspace-and-continuity]]의 번호이고, "연산 ($n$)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의, "지수 법칙 ($n$)"은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의, "성질 ($n$)"은 [[properties-of-winding-number|감는 수의 성질]]의, "원 ($n$)"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이다. 함수 $e$는 원 ($n$)의 것이고, 들어올림은 [[covering-map|피복 사상]]의 뜻이다. 실수의 계산은 [[real-number-arithmetic]], 부등식은 [[order-properties-of-reals]]로 하고, 정수는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z8)로 다룬다. $[0, 1]$과 $[0, \tfrac{1}{2}]$에는 $\mathbb{R}$의 부분공간 위상을 준다.

**$e$와 $\eta_1$의 셈.** 실수 $x$, $y$에 대하여 지수 법칙 (1)에 의해 $e(x + y) = e(x)e(y)$이고, 지수 법칙 (2)에 의해 $e(-x) = e(x)^{-1}$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(\tfrac{1}{2}) = \exp(i\pi) = -1$이다. [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $\eta_1 = e_0$이므로, $t \in [0, \tfrac{1}{2}]$이면 $t + \tfrac{1}{2} \in [0, 1]$이고
$$
\eta_1(t + \tfrac{1}{2}) = e(t)\,e(\tfrac{1}{2}) = -\eta_1(t)
$$
이다. 또 원의 기본군의 (1)에 의해 $\eta_1$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이다.

**(1).** $\gamma = f \circ \eta_1$로 두자. 부분공간 연속 (3)의 (i)과 [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $\gamma : [0, 1] \to \mathbb{C}$는 연속이고, $\gamma(0) = f(\eta_1(0)) = f(\eta_1(1)) = \gamma(1)$이며, $f$의 값이 $0$이 아니므로 $0$은 $\gamma$의 상에 들지 않는다. [[winding-number|감는 수]]의 정의의 $u = u_{\gamma,0}$, 곧 $t$에서의 값이 $\gamma(t)/|\gamma(t)|$인 함수 $[0, 1] \to \mathbb{T}$를 두고, 그 항목의 (1)의 (ii)에 의해 $u$의 $e$를 통한 들어올림 $\tilde u : [0, 1] \to \mathbb{R}$를 하나 잡는다. 감는 수의 정의에 의해 $W(\gamma, 0) = \tilde u(1) - \tilde u(0)$이다.

$t \in [0, \tfrac{1}{2}]$이면 $f$가 홀함수이므로 $\gamma(t + \tfrac{1}{2}) = f(-\eta_1(t)) = -\gamma(t)$이고, $|-\gamma(t)| = |\gamma(t)|$([[modulus-of-complex-number]]의 (2))이므로 $u(t + \tfrac{1}{2}) = -u(t)$이다. $t \in [0, \tfrac{1}{2}]$에서의 값이
$$
k(t) = \tilde u(t + \tfrac{1}{2}) - \tilde u(t) - \tfrac{1}{2}
$$
인 함수 $k : [0, \tfrac{1}{2}] \to \mathbb{R}$를 둔다. 위의 셈에 의해
$$
\begin{aligned}
e(k(t)) &= e\bigl(\tilde u(t + \tfrac{1}{2})\bigr)\, e\bigl(\tilde u(t)\bigr)^{-1} \\
&\quad \cdot e(\tfrac{1}{2})^{-1} \\
&= u(t + \tfrac{1}{2})\, u(t)^{-1} \cdot (-1) \\
&= (-u(t))\, u(t)^{-1} \cdot (-1) \\
&= 1 = e(0)
\end{aligned}
$$
이므로 원 (1)의 (ii)에 의해 $k(t) = k(t) - 0$은 정수이다. $t$에서의 값이 $t + \tfrac{1}{2}$인 함수 $[0, \tfrac{1}{2}] \to [0, 1]$은 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)과 부분공간 연속 (1)의 (i), (3)의 (i)에 의해 연속이므로, 연속사상의 합성 (1)과 최대 거리와 곱위상의 (3)에 의해 $k$는 연속이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, \tfrac{1}{2}]$은 연결공간이므로, [[exponential-covering-of-circle|원의 지수 피복]]의 (3)의 (i)에 의해 $k$는 상수이다. 그 값을 정수 $q$라 하자. $k(0) = q$와 $k(\tfrac{1}{2}) = q$에서
$$
\begin{aligned}
W(\gamma, 0) &= \bigl(\tilde u(1) - \tilde u(\tfrac{1}{2})\bigr) \\
&\quad + \bigl(\tilde u(\tfrac{1}{2}) - \tilde u(0)\bigr) \\
&= (q + \tfrac{1}{2}) + (q + \tfrac{1}{2}) \\
&= 2q + 1
\end{aligned}
$$
이다. 따라서 $W(\gamma, 0)$은 홀수이다.

**(2).** $f : \mathbb{T} \to \mathbb{C} - \{0\}$가 연속인 홀함수이고, $w_0 \in \mathbb{C} - \{0\}$과 $f$에서 값이 모두 $w_0$인 상수함수로의 호모토피 $H : \mathbb{T} \times [0, 1] \to \mathbb{C} - \{0\}$이 있다고 하자. $[0, 1] \times [0, 1]$의 점 $(s, t)$에서의 값이 $(\eta_1(s), t)$인 함수는 [[maps-into-a-product|곱으로 가는 함수]]의 (4)의 (i)과 (1)의 (i)에 의해 연속이다($[0, 1] \times [0, 1]$과 $\mathbb{T} \times [0, 1]$에는 [[product-topology|곱위상]]을 준다). 그것과 $H$, 포함함수 $\mathbb{C} - \{0\} \to \mathbb{C}$(부분공간 연속 (1)의 (i))를 합성한
$$
K(s, t) = H(\eta_1(s), t)
$$
는 연속함수 $K : [0, 1] \times [0, 1] \to \mathbb{C}$이고, $\eta_1(0) = \eta_1(1)$이므로 모든 $t$에서 $K(0, t) = K(1, t)$이며, $0$은 $K$의 상에 들지 않는다. 성질 (2)의 (i)에 의해 $W(K_0, 0) = W(K_1, 0)$이다. $K_0 = f \circ \eta_1$이고 $K_1$은 값이 모두 $w_0 \ne 0$인 상수 연속 경로이므로 성질 (5)의 (i)에 의해 $W(K_1, 0) = 0$이다. 한편 공역을 $\mathbb{C}$로 둔 $f$는 부분공간 연속 (3)의 (i)에 의해 연속이고 값이 $0$이 아닌 홀함수이므로, (1)에 의해 $W(f \circ \eta_1, 0)$은 홀수이다. $0 = 2 \cdot 0$은 짝수이고, [[even-and-odd|짝수와 홀수]]에 의해 짝수이면서 홀수인 정수는 없으므로 어긋난다. 따라서 $f$는 영호모토픽이 아니다.

$f : \mathbb{T} \to \mathbb{T}$가 연속인 홀함수라 하자. $z \in \mathbb{T}$이면 $|z| = 1$이므로 $z \ne 0$이고, $\mathbb{T} \subseteq \mathbb{C} - \{0\}$이다. 부분공간 연속 (3)의 (i)과 [[subspace-topology]]의 (4)에 의해 공역을 $\mathbb{C} - \{0\}$로 둔 $f$는 연속인 홀함수이므로 앞 문단에 의해 영호모토픽이 아니다. $f : \mathbb{T} \to \mathbb{T}$가 값이 모두 $w_0 \in \mathbb{T}$인 상수함수와 호모토픽이라면, 포함함수 $j : \mathbb{T} \to \mathbb{C} - \{0\}$(부분공간 연속 (1)의 (i))에 [[homotopy-of-maps|사상의 호모토피]]의 (3)을 쓰면 $j \circ f$가 값이 모두 $w_0$인 상수함수와 호모토픽이다. $j \circ f$는 공역을 $\mathbb{C} - \{0\}$로 둔 $f$이므로 앞 문단과 어긋난다.

**(3).** $f : \mathbb{T} \to \mathbb{R}$가 연속이라 하자. $z \in \mathbb{T}$에서의 값이 $-z$인 함수 $n : \mathbb{T} \to \mathbb{T}$는 연산 (3)과 부분공간 연속 (1)의 (i), (3)의 (i)에 의해 연속이다. $z \in \mathbb{T}$에서의 값이 $h(z) = f(z) - f(-z)$인 함수 $h : \mathbb{T} \to \mathbb{R}$는 연속사상의 합성 (1)과 최대 거리와 곱위상의 (3)에 의해 연속이고, 모든 $z \in \mathbb{T}$에서 $h(-z) = f(-z) - f(z) = -h(z)$이다. $h(1) = 0$이면 $z = 1$이 $f(z) = f(-z)$를 만족한다. $h(1) \ne 0$이면 $h(-1) = -h(1)$이므로 $h(1)$과 $h(-1)$ 가운데 하나는 음수이고 다른 하나는 양수이다. 원 (4)에 의해 $\mathbb{T}$는 연결공간이므로 [[intermediate-value-theorem-for-connected-spaces|연결공간의 사잇값 정리]]의 (1)을 $c = 0$에 쓰면 $h(z) = 0$, 곧 $f(z) = f(-z)$인 $z \in \mathbb{T}$가 있다.

이 $z$에서 $z \ne -z$이다($z = -z$이면 $2z = 0$이어서 $z = 0 \notin \mathbb{T}$). 따라서 서로 다른 두 점 $z$, $-z$에서 $f$의 값이 같으므로 $f$는 단사가 아니다.
:::

## 예시와 반례

:::example[거듭제곱과 켤레]
$m$이 홀수인 자연수이면 $f(z) = z^m$은 $\mathbb{T}$에서 $\mathbb{T}$로 가는 연속인 홀함수입니다($(-z)^m = -z^m$). $f \circ \eta_1 = \eta_1^m$이므로 [[properties-of-winding-number|감는 수의 성질]]의 (4)와 (5)의 (ii)에 의해 감는 수는 $m$이고, (1)대로 홀수입니다. 켤레 $f(z) = \overline{z}$도 홀함수이고, $\mathbb{T}$ 위에서 $\overline{z} = z^{-1}$이므로 감는 수는 $W(1/\eta_1, 0) = -1$입니다. 홀수에는 음수도 있습니다.
:::

:::counterexample[짝함수는 감는 수가 짝수일 수 있다]
$f(z) = z^2$은 $f(-z) = f(z)$인 함수이고 홀함수가 아닙니다. 감는 수는 $W(\eta_1^2, 0) = 2$로 짝수입니다. 값이 모두 $1$인 상수함수도 $1 \ne -1$이므로 홀함수가 아니고 감는 수는 $0$입니다. (1)에서 홀함수라는 가정이 빠지면 감는 수가 홀수라는 결론은 성립하지 않을 수 있습니다.
:::

:::counterexample[값이 $0$이 되는 홀함수]
$z \in \mathbb{T}$에서의 값이 $\iota(\operatorname{Re} z)$인 함수는 연속인 홀함수이지만 $z = \pm i$에서 값이 $0$입니다. 그래서 $0$이 $f \circ \eta_1$의 상에 들어 감는 수 $W(f \circ \eta_1, 0)$이 정해지지 않습니다. (1)의 가정 "$f(z) \ne 0$"은 감는 수가 뜻을 갖기 위해 필요합니다.
:::

## 역사와 맥락

보르수크–울람 정리의 일반형은 $n$차원 구면 $S^n$에서 $\mathbb{R}^n$으로 가는 연속함수가 어떤 대척점 쌍에서 같은 값을 갖는다는 것입니다. Møller 의 강의록은 $n = 2$인 경우를 (1)과 같은 홀사상의 보조정리로 증명하는데, $S^2$의 반구가 축약가능하다는 것을 씁니다. 이 항목은 원 위의 함수만 다루므로 $n = 1$인 경우만 (3)으로 둡니다.

## 확인 질문

:::check[$f(z) = \operatorname{Re} z$로 정한 $f : \mathbb{T} \to \mathbb{R}$에서 $f(z) = f(-z)$인 점은 어디인가?]
$\operatorname{Re}(-z) = -\operatorname{Re} z$이므로 조건은 $\operatorname{Re} z = -\operatorname{Re} z$, 곧 $\operatorname{Re} z = 0$입니다. $\mathbb{T}$에서 그런 점은 $z = i$와 $z = -i$입니다. (3)이 보장하는 점이 실제로 있고, 서로 대척점인 두 점이 함께 나옵니다.
:::

:::check[$f(z) = iz$로 정한 $f : \mathbb{T} \to \mathbb{T}$는 영호모토픽인가?]
아닙니다. $f(-z) = -iz = -f(z)$이므로 연속인 홀함수이고, (2)에 의해 영호모토픽이 아닙니다. 실제로 $f \circ \eta_1 = i\eta_1$의 감는 수는 [[properties-of-winding-number|감는 수의 성질]]의 (1)에 의해 $W(\eta_1, 0) = 1$입니다.
:::
