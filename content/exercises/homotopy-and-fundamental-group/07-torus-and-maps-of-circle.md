---
written_by: Claude
status: reviewed
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, 3.4 Applications of π₁(S¹), Lemma 3.8 과 증명 (cc.tex:1182–1212, p. 10) — 문제 '짝함수 $f : \\mathbb{T} \\to \\mathbb{T}$의 감는 수'와 같은 방법(출처는 홀함수 f 에서 들어올림이 ω̃(s + 1/2) = ω̃(s) + q/2 를 만족하고 q 가 [0, 1/2] 의 연결성으로 상수임을 써서 감는 수가 홀수임을 보인다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "2절 Covering spaces, Theorem 2.12 (Lifting Theorem) 의 (2) (cc.tex:889–907, p. 8) — 문제 '실수로 들어올려지는 원 위의 사상'과 같은 내용의 특별한 경우(출처는 경로연결이고 국소 경로연결인 B 에서 f : B → X 가 피복 사상 p : Y → X 를 통해 들어올려지는 것이 정확히 f_*π₁(B) ⊂ p_*π₁(Y) 일 때임을 보인다)"
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절, 3.4 Applications of π₁(S¹), Corollary 3.5 와 증명 (cc.tex:1100–1109, p. 9) — 문제 '전사이지만 유도 준동형은 전사가 아닌 $q_2$'에서 쓰는 사실(출처는 z ↦ zⁿ 이 기본군에 n제곱 준동형을 유도함을 보인다)"
added: 2026-12-08
---

:::exercise[$-(\overline{z})^2$을 값으로 하는 사상]
$z \in \mathbb{T}$에서의 값이 $f(z) = -(\overline{z})^2$인 함수 $f$를 생각한다.

1. $f : \mathbb{T} \to \mathbb{T}$가 연속이고 $f \circ e_0 = -\eta_{-2}$임을 보여라. $f$의 감는 수를 구하고, $f$와 호모토픽인 $q_n$을 찾아라.
2. $f \circ f$를 식으로 나타내고 그 감는 수를 구하여라. 그 값이 [[degree-of-circle-map|원 위의 사상의 감는 수]]의 (6)과 맞는지 확인하여라.
:::

:::solution
"감는 수의 ($n$)"은 [[degree-of-circle-map|원 위의 사상의 감는 수]]의 번호이고, "거듭제곱의 ($n$)"은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 번호이다.

**1.** $z \in \mathbb{T}$이면 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{z} = z^{-1}$이므로 거듭제곱의 (3)의 (ii)에 의해 $f(z) = -(z^{-1})^2 = -z^{-2} = -q_{-2}(z)$이다. 감는 수의 (2)에 의해 $q_{-2}(z) \in \mathbb{T}$이고, 원 𝕋 의 매개화의 (1)에 의해 $-1 \in \mathbb{T}$이며 $\mathbb{T}$는 곱에 닫혀 있으므로 $f(z) \in \mathbb{T}$이다. 감는 수의 (2)에 의해 $q_{-2}$는 연속이므로, 그것을 $\mathbb{C}$로 가는 함수로 본 것의 $-1$배가 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $f : \mathbb{T} \to \mathbb{T}$가 연속이다. 감는 수의 (2)의 $q_{-2} \circ e_0 = \eta_{-2}$에 의해 $f \circ e_0 = -\eta_{-2}$이다.

[[properties-of-winding-number|감는 수의 성질]]의 (1)을 $c = -1$, $b = 0$, $a = 0$으로 쓰고 (5)의 (ii)를 쓰면
$$
\begin{aligned}
W(f \circ e_0, 0) &= W(-\eta_{-2}, 0) \\
&= W(\eta_{-2}, 0) = -2
\end{aligned}
$$
이다. 감는 수의 (3)의 (ii)에 의해 $f$는 $q_{-2}$와 호모토픽이고 다른 $q_m$과는 호모토픽이 아니다. ($f(1) = -1 \ne 1$이므로 감는 수의 (4), (5)는 이 $f$에 바로 쓰지 않는다.)

**2.** $z \in \mathbb{T}$이면 $f(z) = -z^{-2}$이고 $f(z) \in \mathbb{T}$이므로, 거듭제곱의 (3)의 (ii)에 의해
$$
\begin{aligned}
f(f(z)) &= -\bigl((-1)\, z^{-2}\bigr)^{-2} \\
&= -(-1)^{-2} z^{4} = -z^4
\end{aligned}
$$
이다($(-1)^{-2} = \bigl((-1)^2\bigr)^{-1} = 1$). 곧 $f \circ f = -q_4$이고, 1과 같은 방법으로 $(f \circ f) \circ e_0 = -\eta_4$이며 $W((f \circ f) \circ e_0, 0) = W(\eta_4, 0) = 4$이다. 감는 수의 (6)에 의해서도 $(-2) \cdot (-2) = 4$이므로 맞는다.

(수치 확인: $f \circ e_0$과 $(f \circ f) \circ e_0$을 $20$만 등분해 들어올리면 끝점의 차가 각각 $-2.0000$, $4.0000$이었다.)
:::

:::exercise[짝함수 $f : \mathbb{T} \to \mathbb{T}$의 감는 수]
$f : \mathbb{T} \to \mathbb{T}$가 연속이고 모든 $z \in \mathbb{T}$에서 $f(-z) = f(z)$라 하자. $f$의 감는 수 $W(f \circ e_0, 0)$이 짝수임을 보이고, $f$가 항등함수 $q_1$과 호모토픽이 아님을 보여라.
:::

:::solution
"감는 수의 ($n$)"은 [[degree-of-circle-map|원 위의 사상의 감는 수]]의 번호이다.

*들어올림.* $u = f \circ e_0$은 $\mathbb{T}$의 연속 경로이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iv)에 의해 $e(y_0) = u(0)$인 실수 $y_0$이 있고, [[path-lifting|경로 들어올림]]의 (1)에 의해 $y_0$에서 시작하는 $u$의 $e$를 통한 들어올림 $\tilde u : [0, 1] \to \mathbb{R}$가 있다. 감는 수의 (1)의 (i)에 의해 $W(u, 0) = \tilde u(1) - \tilde u(0)$이다.

*반 바퀴.* 실수 $a$, $b$에서 $e(a + b) = e(a)e(b)$이다([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (6)의 준동형 $E$에 대하여 $e(t) = E(2\pi t)$이다). [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(\tfrac{1}{2}) = \exp(i\pi) = -1$이므로, $s \in [0, \tfrac{1}{2}]$이면 $e(s + \tfrac{1}{2}) = -e(s)$이고
$$
\begin{aligned}
e\bigl(\tilde u(s + \tfrac{1}{2})\bigr) &= f\bigl(e(s + \tfrac{1}{2})\bigr) \\
&= f\bigl(-e(s)\bigr) = f(e(s)) \\
&= e\bigl(\tilde u(s)\bigr)
\end{aligned}
$$
이다. 닫힌구간의 두 끝을 붙인 원의 (1)의 (ii)에 의해 $d(s) = \tilde u(s + \tfrac{1}{2}) - \tilde u(s)$는 정수이다.

*상수.* $d : [0, \tfrac{1}{2}] \to \mathbb{R}$는 $s$를 $s + \tfrac{1}{2}$로 보내는 연속함수와 $\tilde u$의 합성에서 $\tilde u$의 제한을 뺀 것이므로 연속이다([[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)). $[0, \tfrac{1}{2}]$는 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 연결공간이므로, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (3)의 (i)에 의해 $d$는 상수이다. 그 값을 $k$라 하면
$$
\begin{aligned}
W(u, 0) &= \bigl(\tilde u(1) - \tilde u(\tfrac{1}{2})\bigr) \\
&\quad + \bigl(\tilde u(\tfrac{1}{2}) - \tilde u(0)\bigr) \\
&= d(\tfrac{1}{2}) + d(0) = 2k
\end{aligned}
$$
이므로 짝수이다.

*항등함수.* 감는 수의 (2)에 의해 $q_1$의 감는 수는 $1$이고 $1 = 2 \cdot 0 + 1$은 홀수이다. [[even-and-odd|짝수와 홀수]]에 의해 짝수이면서 홀수인 정수는 없으므로 $2k \ne 1$이고, 감는 수의 (3)의 (i)에 의해 $f$는 $q_1$과 호모토픽이 아니다. 같은 (3)의 (ii)에 의해 $f$는 $q_{2k}$와 호모토픽이다.
:::

:::exercise[$f(z) \ne -g(z)$인 두 사상]
$f, g : \mathbb{T} \to \mathbb{T}$가 연속이라 하자.

1. 모든 $z \in \mathbb{T}$에서 $f(z) \ne -g(z)$이면 $f$와 $g$가 호모토픽임을 보여라.
2. $f$의 감는 수가 $1$이 아니면 $f(z) = -z$인 $z \in \mathbb{T}$가 있음을 보여라.
3. 문제 2의 짝함수 $f$에는 $f(z) = -z$인 $z$가 있음을 보여라.
:::

:::solution
"감는 수의 ($n$)"은 [[degree-of-circle-map|원 위의 사상의 감는 수]]의 번호이고, "삼각부등식의 ($n$)"은 [[complex-triangle-inequality|복소수의 삼각부등식]]의 번호이다.

**1.** $\gamma = f \circ e_0$, $\delta = g \circ e_0$으로 두면 감는 수의 (1)의 (i)에 의해 둘 다 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고, 값이 $\mathbb{T}$에 들어 $|\gamma(t)| = |\delta(t)| = 1$이다. 삼각부등식의 (2)에 의해
$$
|\delta(t) - \gamma(t)| \le |\delta(t)| + |\gamma(t)| = 2
$$
이다. 여기서 등호가 성립한다고 하자. $\delta(t) - \gamma(t) = \delta(t) + (-\gamma(t))$이고 $|-\gamma(t)| = 1$이며([[modulus-of-complex-number|복소수의 절댓값]]의 (2)) $-\gamma(t) \ne 0$이므로, 삼각부등식의 (3)에 의해 $0 \le c$이고 $\delta(t) = c(-\gamma(t))$인 실수 $c$가 있다. 절댓값을 취하면 $1 = c$이므로 $g(e_0(t)) = -f(e_0(t))$가 되어 가정과 어긋난다. 따라서 모든 $t$에서
$$
\begin{aligned}
&|\delta(t) - \gamma(t)| < 2 \\
&\quad = |\gamma(t) - 0| + |\delta(t) - 0|
\end{aligned}
$$
이다. [[dog-on-a-leash|목줄 보조정리]]의 (1)에 의해 $W(\delta, 0) = W(\gamma, 0)$이고, 감는 수의 (3)의 (i)에 의해 $f$와 $g$는 호모토픽이다.

**2.** 대우를 보인다. 모든 $z$에서 $f(z) \ne -z$라 하자. $q_1$은 항등함수이므로(감는 수의 (2)) 모든 $z$에서 $f(z) \ne -q_1(z)$이고, 1에 의해 $f$는 $q_1$과 호모토픽이다. 감는 수의 (3)의 (i)과 (2)에 의해 $f$의 감는 수는 $q_1$의 감는 수 $1$과 같다.

**3.** 문제 2에 의해 짝함수 $f$의 감는 수는 짝수이고, 짝수이면서 홀수인 정수는 없으므로([[even-and-odd|짝수와 홀수]]) 홀수 $1$이 아니다. 2에 의해 $f(z) = -z$인 $z$가 있다.

예를 들어 $f = q_2$이면 $z^2 = -z$, 곧 $z = -1$에서 그렇다($(-1)^2 = 1 = -(-1)$).
:::

:::exercise[원환면의 맞바꾸기와 비틀기]
$\mathbb{T} \times \mathbb{T}$ 위의 함수 $\tau$와 $\rho$를
$$
\begin{gathered}
\tau(z, w) = (w, z), \\
\rho(z, w) = (z, zw)
\end{gathered}
$$
로 정한다. 기본군은 밑점 $(1, 1)$에서 생각한다.

1. $\tau, \rho : \mathbb{T} \times \mathbb{T} \to \mathbb{T} \times \mathbb{T}$가 연속이고 $(1, 1)$을 $(1, 1)$로 보냄을 보여라.
2. $a \in \pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$이고 $\Lambda(a) = (m, n)$이면 $\Lambda(\tau_*(a)) = (n, m)$이고 $\Lambda(\rho_*(a)) = (m, m + n)$임을 보여라.
3. $\tau_*$와 $\rho_*$가 동형사상임을 보여라.
4. $\tau$도 $\rho$도 $\mathbb{T} \times \mathbb{T}$의 항등함수와 호모토픽이 아님을 보여라.
:::

:::solution
"원환면의 ($n$)"은 [[fundamental-group-of-torus|원환면의 기본군]]의 번호이고, "곱으로 가는 함수의 ($n$)"은 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 번호이다. [[fundamental-group-of-a-product|곱공간의 기본군]]에서처럼 $X = Y = \mathbb{T}$일 때의 첫째 사영과 둘째 사영을 $p_X, p_Y : \mathbb{T} \times \mathbb{T} \to \mathbb{T}$로 쓴다.

**1.** 곱으로 가는 함수의 (5)에 의해 $\tau$는 위상동형사상이므로 연속이다. $\rho$에 대하여: $p_X \circ \rho = p_X$은 곱으로 가는 함수의 (1)의 (i)에 의해 연속이다. 포함함수 $j : \mathbb{T} \to \mathbb{C}$는 연속이므로([[subspace-and-continuity|부분공간 위상과 연속]]의 (1)) $j \circ p_X$와 $j \circ p_Y$는 연속이고, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)을 $Z = \mathbb{T} \times \mathbb{T}$로 쓰면 $(z, w)$를 $zw$로 보내는 함수가 연속이다. $\mathbb{T}$는 곱에 닫혀 있으므로([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)) 값이 $\mathbb{T}$에 들고, 부분공간 위상과 연속의 (3)의 (i)에 의해 $p_Y \circ \rho : \mathbb{T} \times \mathbb{T} \to \mathbb{T}$가 연속이다. 곱으로 가는 함수의 (2)에 의해 $\rho$는 연속이다. $\tau(1, 1) = (1, 1)$이고 $\rho(1, 1) = (1, 1 \cdot 1) = (1, 1)$이다.

**2.** $a = [\gamma]$인 $(1, 1)$에서의 닫힌 연속 경로 $\gamma$를 잡는다. 원환면의 (1)의 (i)에 의해 성분 $\gamma_1$, $\gamma_2$는 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고, 원환면의 (2)에 의해 $(m, n) = (W(\gamma_1, 0), W(\gamma_2, 0))$이다. [[induced-homomorphism|연속사상이 유도하는 준동형]]의 정의에 의해 $\tau_*(a) = [\tau \circ \gamma]$이고 $\rho_*(a) = [\rho \circ \gamma]$이다.

$\tau \circ \gamma$의 $s$에서의 값은 $(\gamma_2(s), \gamma_1(s))$이므로 그 성분은 $\gamma_2$, $\gamma_1$이고, $\Lambda(\tau_*(a)) = (n, m)$이다.

$\rho \circ \gamma$의 $s$에서의 값은 $(\gamma_1(s), \gamma_1(s)\gamma_2(s))$이므로 그 성분은 $\gamma_1$과 [[properties-of-winding-number|감는 수의 성질]]의 기호로 $\gamma_1\gamma_2$이다. $0$은 $\gamma_1$, $\gamma_2$의 상에 들지 않으므로 성질의 (4)에 의해 $W(\gamma_1\gamma_2, 0) = m + n$이고, $\Lambda(\rho_*(a)) = (m, m + n)$이다.

**3.** $\sigma(m, n) = (n, m)$, $\kappa(m, n) = (m, m + n)$으로 정한 함수 $\sigma, \kappa : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z} \times \mathbb{Z}$는 전단사이다. $\sigma \circ \sigma$는 항등함수이고, $(m, n)$을 $(m, n - m)$으로 보내는 함수가 $\kappa$의 역함수이기 때문이다. 원환면의 (2)에 의해 $\Lambda$는 전단사이므로 2에 의해
$$
\begin{gathered}
\tau_* = \Lambda^{-1} \circ \sigma \circ \Lambda, \\
\rho_* = \Lambda^{-1} \circ \kappa \circ \Lambda
\end{gathered}
$$
이고, 전단사의 합성으로서 $\tau_*$와 $\rho_*$는 전단사이다. 유도 준동형의 (2)에 의해 둘 다 준동형이므로 동형사상이다([[group-isomorphism|군의 동형]]).

**4.** $\tau$가 항등함수 $i = i_{\mathbb{T} \times \mathbb{T}}$와 호모토픽이라 하자. [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)에 의해 $i$도 $\tau$와 호모토픽이므로 $i$에서 $\tau$로의 호모토피 $F$가 있다. [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (2)를 $x_0 = (1, 1)$에 쓰면 $F$의 $(1, 1)$에서의 자취 $\alpha$에 대하여 $\tau_* = \beta_\alpha \circ i_*$이다. $\alpha$는 $i(1, 1) = (1, 1)$에서 $\tau(1, 1) = (1, 1)$로 가므로 $(1, 1)$에서의 닫힌 연속 경로이고, 원환면의 (3)의 (iii)에 의해 $\pi_1(\mathbb{T} \times \mathbb{T}, (1, 1))$은 아벨군이므로 [[change-of-base-point|밑점 바꾸기]]의 (8)에 의해 $\beta_\alpha$는 항등함수이다. 유도 준동형의 (3)에 의해 $i_*$도 항등함수이므로 $\tau_*$는 항등함수이다. 그런데 원환면의 (2)에 의해 $\Lambda([\eta_{1,0}]) = (1, 0)$이므로 2에 의해 $\Lambda(\tau_*([\eta_{1,0}])) = (0, 1) \ne (1, 0)$이고, 따라서 $\tau_*([\eta_{1,0}]) \ne [\eta_{1,0}]$이다. 모순이므로 $\tau$는 $i$와 호모토픽이 아니다.

$\rho$도 같다. $\rho$가 $i$와 호모토픽이면 같은 논법으로 $\rho_*$가 항등함수인데, $\Lambda(\rho_*([\eta_{1,0}])) = (1, 1) \ne (1, 0)$이다.
:::

:::exercise[실수로 들어올려지는 원 위의 사상]
$f : \mathbb{T} \to \mathbb{T}$가 연속이라 하자.

1. $f$의 감는 수가 $0$인 것은 정확히 연속함수 $F : \mathbb{T} \to \mathbb{R}$로서 $e \circ F = f$인 것이 있을 때임을 보여라.
2. 1의 $F$가 있으면 $(z, t)$에서의 값이 $e\bigl((1 - t)F(z)\bigr)$인 함수가 $f$에서 상수함수로의 호모토피임을 보여라.
:::

:::solution
"감는 수의 ($n$)"은 [[degree-of-circle-map|원 위의 사상의 감는 수]]의 번호이고, "원의 ($n$)"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이다.

**1.** *($\Leftarrow$)* $F$가 있다고 하자. $F \circ e_0 : [0, 1] \to \mathbb{R}$는 연속이고 $e \circ (F \circ e_0) = f \circ e_0$이므로 [[covering-map|피복 사상]]의 뜻으로 $f \circ e_0$의 $e$를 통한 들어올림이다. 원의 (1)의 (ii)에 의해 $e_0(0) = e_0(1) = 1$이므로 감는 수의 (1)의 (i)에 의해
$$
\begin{aligned}
W(f \circ e_0, 0) &= F(e_0(1)) - F(e_0(0)) \\
&= 0
\end{aligned}
$$
이다.

*($\Rightarrow$)* $W(f \circ e_0, 0) = 0$이라 하자. 원의 (1)의 (iv)와 [[path-lifting|경로 들어올림]]의 (1)에 의해 $f \circ e_0$의 들어올림 $\tilde u : [0, 1] \to \mathbb{R}$가 있고, 감는 수의 (1)의 (i)에 의해 $\tilde u(1) - \tilde u(0) = 0$이다. $s, s' \in [0, 1]$이고 $e_0(s) = e_0(s')$이면 원의 (2)에 의해 $s = s'$이거나 $\{s, s'\} \subseteq \{0, 1\}$이고, 어느 경우나 $\tilde u(s) = \tilde u(s')$이다. 원의 (3)에 의해 $e_0$은 몫사상이므로, [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)의 (i), (ii)에 의해 $F \circ e_0 = \tilde u$인 함수 $F : \mathbb{T} \to \mathbb{R}$가 있고, $\tilde u$가 연속이므로 $F$는 연속이다. 모든 $s$에서 $e(F(e_0(s))) = e(\tilde u(s)) = f(e_0(s))$이고, 원의 (1)의 (iv)에 의해 $e_0$은 전사이므로 $e \circ F = f$이다.

**2.** 함수를 $G : \mathbb{T} \times [0, 1] \to \mathbb{T}$라 하자. [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)에 의해 두 사영은 연속이므로 $(z, t)$를 $F(z)$로 보내는 함수와 $1 - t$로 보내는 함수는 연속이고, [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 그 곱이 연속이며, 원의 (1)의 (i)에 의해 $e$와의 합성 $G$가 연속이다. $G(z, 0) = e(F(z)) = f(z)$이고 $G(z, 1) = e(0) = 1$이므로, $G$는 [[homotopy-of-maps|연속사상의 호모토피]]의 뜻으로 $f$에서 모든 값이 $1$인 상수함수로의 호모토피이다. 이것은 감는 수의 (3)의 (iii)을 이 경우에 직접 보인 것이다.

예를 들어 $q_1$의 감는 수는 $1$이므로, 1에 의해 $\mathbb{T}$ 위에는 $e \circ F$가 항등함수인 연속함수 $F : \mathbb{T} \to \mathbb{R}$가 없다.
:::

:::exercise[전사이지만 유도 준동형은 전사가 아닌 $q_2$]
$q_2 : \mathbb{T} \to \mathbb{T}$, 곧 $z$를 $z^2$으로 보내는 사상을 생각한다.

1. $q_2$는 전사이지만 단사가 아님을 보여라.
2. $(q_2)_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}, 1)$은 단사이지만 전사가 아님을 보여라.
3. [[retraction|수축사상]]의 (2)는 수축사상 $r$의 $r_*$가 전사라고 말한다. 이 결론에서 "$r$이 수축사상"을 "$r$이 연속인 전사"로 바꿀 수 없음을 설명하여라.
:::

:::solution
"감는 수의 ($n$)"은 [[degree-of-circle-map|원 위의 사상의 감는 수]]의 번호이고, "원의 기본군의 ($n$)"은 [[fundamental-group-of-circle|원의 기본군]]의 번호이다.

**1.** $w \in \mathbb{T}$이면 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iv)에 의해 $w = e(t)$인 실수 $t$가 있다. 실수 $a$, $b$에서 $e(a + b) = e(a)e(b)$이므로([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (6)의 준동형 $E$에 대하여 $e(s) = E(2\pi s)$이다) $q_2(e(t/2)) = e(t/2)e(t/2) = e(t) = w$이다. 따라서 $q_2$는 전사이다. $-1 \ne 1$이고 $q_2(-1) = 1 = q_2(1)$이므로 단사가 아니다.

**2.** 감는 수의 (2)에 의해 $q_2(1) = 1$이고 $q_2$의 감는 수는 $2$이므로, 감는 수의 (5)에 의해 모든 $a \in \pi_1(\mathbb{T}, 1)$에서 $(q_2)_*(a) = a^2$이다. 원의 기본군의 (3)에 의해 $\phi_0$은 동형사상이므로 $\phi_0(a^2) = 2\phi_0(a)$이다.

*단사.* $(q_2)_*(a) = (q_2)_*(b)$이면 $2\phi_0(a) = \phi_0(a^2) = \phi_0(b^2) = 2\phi_0(b)$이므로 $\phi_0(a) = \phi_0(b)$이고, $\phi_0$이 단사이므로 $a = b$이다.

*전사가 아님.* $(q_2)_*(a) = [\eta_1]$인 $a$가 있다고 하자. 원의 기본군의 (1)에 의해 $\phi_0([\eta_1]) = 1$이므로 $1 = 2\phi_0(a)$가 짝수가 된다. $1 = 2 \cdot 0 + 1$은 홀수이고 [[even-and-odd|짝수와 홀수]]에 의해 짝수이면서 홀수인 정수는 없으므로 모순이다. 따라서 $[\eta_1]$은 $(q_2)_*$의 상에 들지 않는다.

**3.** $q_2$는 $\mathbb{T}$에서 $\mathbb{T}$로 가는 연속인 전사이지만 2에 의해 $(q_2)_*$는 전사가 아니다. 따라서 수축사상의 (2)의 결론은 "연속인 전사"만으로는 따르지 않는다. $q_2$는 $\mathbb{T}$에서 $\mathbb{T}$로의 수축사상이 아니다. 수축사상이라면 $\mathbb{T}$의 모든 점을 고정해야 하는데 $q_2(-1) = 1 \ne -1$이기 때문이다. 수축사상의 (2)의 증명이 쓰는 것은 전사라는 사실이 아니라 $r \circ j$가 항등함수라는 것이다.
:::
