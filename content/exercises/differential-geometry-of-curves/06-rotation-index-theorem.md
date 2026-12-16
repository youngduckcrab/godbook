---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, E Total curvature, 3.11 Fenchel's theorem, p.31, curve-curvature-new.tex:173–177 — 문제 '단순 주기 곡선의 전곡률의 아래 어림'의 부등식은 출처의 펜첼 정리(닫힌 매끄러운 공간 곡선의 전곡률은 2π 이상이다)를 평면의 단순 주기 곡선으로 좁힌 경우이다. 출처는 접선 지표의 길이로 증명하고, 이 문제는 회전 지수 정리로 푼다."
added: 2026-12-16
---

:::exercise[반바퀴 보조정리로 재는 두 경로]
$s \in [0, 1]$에서의 값이
$$
\begin{aligned}
c(s) &= (1 - 2s) - 2\sqrt{s - s^2}\; i, \\
d(s) &= 2\sqrt{s - s^2} + (1 - 2s)\, i
\end{aligned}
$$
인 두 함수 $c, d : [0, 1] \to \mathbb{C}$를 생각한다.

1. $c$와 $d$의 값이 모두 $\mathbb{T}$에 들고, $c$, $d$를 $[0, 1]$에서 $\mathbb{T}$로의 함수로 본 것이 연속임을 보여라. 또 $c(0)$, $c(1)$, $d(0)$, $d(1)$을 구하라.
2. $\tilde c$가 $c$의 $e$를 통한 들어올림이면 $\tilde c(1) - \tilde c(0) = -\tfrac{1}{2}$임을 보여라.
3. $\tilde d$가 $d$의 $e$를 통한 들어올림이면 $\tilde d(1) - \tilde d(0) = -\tfrac{1}{2}$임을 보여라.
:::

:::solution
**1.** $s \in [0, 1]$이면 $s - s^2 = s(1 - s) \ge 0$이므로 제곱근이 뜻이 있고, [[square-root-exists]]의 (1)에 의해 $\bigl(\sqrt{s - s^2}\bigr)^2 = s - s^2$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해
$$
\begin{aligned}
&|c(s)|^2 = |d(s)|^2 \\
&\quad = (1 - 2s)^2 + 4(s - s^2) = 1
\end{aligned}
$$
이고, 같은 항목의 (1)에서 $|c(s)| \ge 0$이므로 $|c(s)| = |d(s)| = 1$이다. 곧 값은 모두 $\mathbb{T}$에 든다. [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (2)와 [[composition-of-continuous-functions|연속함수의 합성]]의 (2), (3)에 의해 $s$에서의 값이 $\sqrt{s - s^2}$인 함수는 $[0, 1]$에서 연속이고, 실수부와 허수부가 연속이므로 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (ii), (iii)에 의해 $c$, $d$는 $\mathbb{T}$로의 연속함수이다. 값은 $c(0) = 1$, $c(1) = -1$, $d(0) = i$, $d(1) = -i$이다.

**2.** 모든 $s$에서 $\operatorname{Im} c(s) = -2\sqrt{s - s^2} \le 0$이다. [[half-turn-lemma|반바퀴 보조정리]]의 (5)에 의해 $[0, 1]$은 연결공간이므로 같은 항목의 (4)의 (i)을 $z = 0$, $z' = 1$에 쓰면 $\tilde c(1) - \tilde c(0) = -\tfrac{1}{2}$이다.

**3.** 모든 $s$에서 $\operatorname{Re} d(s) = 2\sqrt{s - s^2} \ge 0$이므로 $d(s) \ne -1$이다. 반바퀴 보조정리의 (2)에 의해 $-1 = -e(0)$이므로 (1)이 $t = 0$에서 성립하고, (1)의 (ii)에 의해
$$
\tilde d(1) - \tilde d(0) = \psi_0(-i) - \psi_0(i)
$$
이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)과 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해 $e(-\tfrac{1}{4}) = \exp(-i\pi/2) = i^{-1} = -i$이고, 반바퀴 보조정리의 (2)에 의해 $e(\tfrac{1}{4}) = i$이다. $\pm\tfrac{1}{4}$은 $V_0 = (-\tfrac{1}{2}, \tfrac{1}{2})$에 들므로 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (ii)에 의해 $\psi_0(-i) = -\tfrac{1}{4}$, $\psi_0(i) = \tfrac{1}{4}$이다. 따라서 차는 $-\tfrac{1}{2}$이다. $d$는 $i$에서 오른쪽 반원을 따라 $-i$로 시계 방향으로 가므로 음의 반바퀴이다.
:::

:::exercise[타원의 할선 사상과 왼쪽 변]
$\gamma(t) = (2\cos t, \sin t)$로 정한 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 주기 $L = 2\pi$와 시작점 $a = 0$으로 본다.

1. $\gamma$가 연속미분가능한 단순 $2\pi$-주기 정칙 곡선임을 보여라.
2. 할선 사상의 값 $S_0(0, \pi/2)$, $S_0(0, \pi)$, $S_0(\pi/2, 3\pi/2)$, $S_0(\pi, 2\pi)$를 구하라.
3. 모든 $w \in [0, 1]$에서 $\operatorname{Re} G_0(0, w) \le 0$임을 보이고, $G_0(0, 0)$과 $G_0(0, 1)$을 구하라.
4. $w$에서의 값이 $G_0(0, w)$인 함수 $[0, 1] \to \mathbb{T}$의 $e$를 통한 들어올림을 $\tilde g$라 하면 $\tilde g(1) - \tilde g(0) = \tfrac{1}{2}$임을 보여라.
:::

:::solution
**1.** [[examples-of-rotation-index|회전 지수의 예]]의 (4)를 가로 $2$, 세로 $1$에 쓰면 $\gamma$는 연속미분가능한 $2\pi$-주기 정칙 곡선이다. $0 \le s < t < 2\pi$이고 $\gamma(s) = \gamma(t)$라 하자. 첫째 성분을 $2$로 나누면 $\cos s = \cos t$이고 둘째 성분에서 $\sin s = \sin t$이므로, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $t - s \in 2\pi\mathbb{Z}$인데 $0 < t - s < 2\pi$이므로 그럴 수 없다. 곧 $\gamma$는 단순 $2\pi$-주기 곡선이다.

**2.** 주기성의 (1)에 의해 $\gamma(0) = (2, 0)$, $\gamma(\pi/2) = (0, 1)$, $\gamma(\pi) = (-2, 0)$, $\gamma(3\pi/2) = (0, -1)$, $\gamma(2\pi) = (2, 0)$이다. 네 점 $(s, t)$는 모두 $0 \le s < t \le 2\pi$이고 구석점 $(0, 2\pi)$가 아니므로 [[secant-map-of-periodic-curve|주기 곡선의 할선 사상]]의 정의의 첫 경우이다.
$$
\begin{aligned}
S_0(0, \tfrac{\pi}{2}) &= \tfrac{1}{\sqrt{5}}(-2, 1), \\
S_0(0, \pi) &= \tfrac{1}{2}(-4, 0) = (-1, 0), \\
S_0(\tfrac{\pi}{2}, \tfrac{3\pi}{2}) &= \tfrac{1}{2}(0, -2) = (0, -1), \\
S_0(\pi, 2\pi) &= \tfrac{1}{4}(4, 0) = (1, 0)
\end{aligned}
$$
이다.

**3.** 할선 사상의 (5)의 (iii)에 의해 $G_0(0, w) = \varpi\bigl(S_0(0, 2\pi w)\bigr)$이다. $0 < w < 1$이면 $(0, 2\pi w)$는 대각선 위의 점도 구석점도 아니므로
$$
\begin{aligned}
&\operatorname{Re} G_0(0, w) \\
&\quad = \frac{2\cos(2\pi w) - 2}{\lVert \gamma(2\pi w) - \gamma(0) \rVert} \le 0
\end{aligned}
$$
이다([[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\cos(2\pi w) \le 1$이고, 분모는 양수이다). 끝점에서는 (5)의 (iii)의 "특히"에 의해 $G_0(0, 0) = \varpi(\mathbf{t}_\gamma(0))$, $G_0(0, 1) = -\varpi(\mathbf{t}_\gamma(0))$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\gamma'(0) = (-2\sin 0, \cos 0) = (0, 1)$이므로 $\mathbf{t}_\gamma(0) = (0, 1)$이고, $G_0(0, 0) = i$, $G_0(0, 1) = -i$이다. 두 끝에서도 실수부는 $0 \le 0$이다.

**4.** 3에 의해 $G_0(0, w)$는 실수부가 $1$인 $1$을 값으로 갖지 않는다. [[half-turn-lemma|반바퀴 보조정리]]의 (2)에 의해 $1 = -e(\tfrac{1}{2})$이고, 할선 사상의 (5)의 (ii)에 의해 이 함수는 연속이며, 반바퀴 보조정리의 (5)에 의해 $[0, 1]$은 연결공간이다. 반바퀴 보조정리의 (1)의 (ii)를 $t = \tfrac{1}{2}$에 쓰면
$$
\tilde g(1) - \tilde g(0) = \psi_{1/2}(-i) - \psi_{1/2}(i)
$$
이다. 반바퀴 보조정리의 (2)에 의해 $-i = e(\tfrac{3}{4})$, $i = e(\tfrac{1}{4})$이고 $\tfrac{1}{4}, \tfrac{3}{4} \in V_{1/2} = (0, 1)$이므로, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (ii)에 의해 $\psi_{1/2}(-i) = \tfrac{3}{4}$, $\psi_{1/2}(i) = \tfrac{1}{4}$이다. 따라서 차는 $\tfrac{1}{2}$이다. 가장 오른쪽 점에서 다른 점으로 긋는 현은 늘 왼쪽을 향하므로, 그 방향은 위($i$)에서 왼쪽 반원을 지나 아래($-i$)로 반 바퀴 돈다.
:::

:::exercise[가장 오른쪽 점의 단위 접벡터]
$L$이 양수이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$가 연속미분가능한 단순 $L$-주기 정칙 곡선이며 $m$이 주기 $L$에 대한 회전 지수라 하자.

1. 모든 실수 $t$에서 $\gamma_1(t) \le \gamma_1(b)$인 실수 $b$가 있음을 보이고, 그런 $b$마다 $\mathbf{t}_\gamma(b) = (0, m)$임을 보여라.
2. 모든 실수 $t$에서 $\gamma_1(a) \le \gamma_1(t)$인 $a$마다 $\mathbf{t}_\gamma(a) = (0, -m)$임을 보여라.
3. 타원 $(2\cos t, \sin t)$에서 1을 확인하라.
:::

:::solution
**1.** $t$에서의 값이 $\eta(t) = J\gamma(t)$인 곡선 $\eta$를 둔다. [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (5)의 (i)에 의해 $J$는 직교행렬 $A$로 주어지고 $\det A = 1$이므로, $J$는 직교행렬 부분이 $A$인 강체 운동이다. [[rotation-index|회전 지수]]의 (6)의 (iii)에 의해 $\eta$는 연속미분가능한 $L$-주기 정칙 곡선이고 회전 지수는 $(\det A)m = m$이다. ℝ² 와 ℂ 의 (5)의 (iii)에 의해 $J$는 단사이므로, $\eta(s) = \eta(t)$인 것은 정확히 $\gamma(s) = \gamma(t)$일 때이고, [[periodic-curve|주기 곡선]]의 (6)의 (i)에 의해 $\eta$도 단순 $L$-주기 곡선이다.

$J(x_1, x_2) = (-x_2, x_1)$이므로 $\eta_2 = \gamma_1$이다. [[rotation-index-theorem|회전 지수 정리]]의 (3)을 $\eta$에 쓰면 모든 $t$에서 $\gamma_1(t) = \eta_2(t) \le \eta_2(b) = \gamma_1(b)$인 $b$가 있고, 그런 $b$마다 $\mathbf{t}_\eta(b) = (-m, 0)$이다.

ℝ² 와 ℂ 의 (8)의 (ii)에 의해 $\eta' = J\gamma'$이고 (5)의 (iv)에 의해 $\lVert \eta' \rVert = \lVert \gamma' \rVert$이므로, $J$의 선형성으로 $\mathbf{t}_\eta = J\mathbf{t}_\gamma$이다. (5)의 (iii)에 의해
$$
\begin{aligned}
\mathbf{t}_\gamma(b) &= -J\bigl(J\mathbf{t}_\gamma(b)\bigr) = -J(-m, 0) \\
&= -(0, -m) = (0, m)
\end{aligned}
$$
이다.

**2.** 회전 지수 정리의 (2)를 $\eta$에 쓰면, $\gamma_1$이 $a$에서 가장 작은 것은 $\eta_2$가 $a$에서 가장 작은 것이므로 $\mathbf{t}_\eta(a) = (m, 0)$이고, 1과 같이 $\mathbf{t}_\gamma(a) = -J(m, 0) = (0, -m)$이다.

**3.** 앞 문제의 1에 의해 이 타원은 연속미분가능한 단순 $2\pi$-주기 정칙 곡선이고 회전 지수는 [[examples-of-rotation-index|회전 지수의 예]]의 (4)에 의해 $1$이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $2\cos t \le 2 = 2\cos 0$이므로 $b = 0$이 가장 오른쪽 점이고, $\gamma'(0) = (0, 1)$이므로 $\mathbf{t}_\gamma(0) = (0, 1) = (0, m)$이다.
:::

:::exercise[단순 주기 곡선의 전곡률의 아래 어림]
$L$이 양수이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$가 $2$번 연속미분가능한 단순 $L$-주기 정칙 곡선이라 하자.

1. 모든 실수 $a$에서 다음을 보여라.
   $$
   \int_a^{a + L} \lVert \gamma' \rVert\, |k_\gamma| \ge 2\pi
   $$
2. 모든 $t$에서 $k_\gamma(t) \ge 0$이면 1의 부등식이 등호임을 보여라.
:::

:::solution
**1.** [[consequences-of-rotation-index-theorem|회전 지수 정리의 따름]]의 (3)에 의해 $\int_a^{a + L} \lVert \gamma' \rVert\, k_\gamma$는 $2\pi$이거나 $-2\pi$이다. 피적분함수는 연속이므로 적분가능하고([[signed-curvature|부호 곡률]]의 (3)과 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)), $\lVert \gamma'(t) \rVert > 0$이므로 $\bigl|\lVert \gamma'(t) \rVert k_\gamma(t)\bigr| = \lVert \gamma'(t) \rVert\, |k_\gamma(t)|$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (5)에 의해
$$
\begin{aligned}
2\pi &= \Bigl|\int_a^{a + L} \lVert \gamma' \rVert\, k_\gamma\Bigr| \\
&\le \int_a^{a + L} \lVert \gamma' \rVert\, |k_\gamma|
\end{aligned}
$$
이다.

**2.** $k_\gamma \ge 0$이면 $|k_\gamma| = k_\gamma$이므로 1의 오른쪽은 $\int_a^{a + L} \lVert \gamma' \rVert\, k_\gamma$이고, 회전 지수 정리의 따름의 (4)의 (i)에 의해 이것은 $2\pi$이다.
:::

:::exercise[주기를 줄일 수 없는 회전 지수 2 인 곡선]
$\gamma : \mathbb{R} \to \mathbb{R}^2$를 모든 실수 $t$에서 $\varpi(\gamma(t)) = \exp(2it) + \exp(-it)$인 곡선으로 둔다.

1. $\gamma$가 연속미분가능한 $2\pi$-주기 정칙 곡선이고 주기 $2\pi$에 대한 회전 지수가 $2$임을 보여라.
2. $\gamma$는 어떤 자연수 $j$에 대해서도 단순 $(2\pi/j)$-주기 곡선이 아님을 보여라.
3. $\gamma(\pi/3) = \gamma(\pi)$임을 직접 확인하라.
:::

:::solution
**1.** $z(t) = \exp(2it) + \exp(-it)$로 두자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8), (4)에 의해 $z$는 연속미분가능하고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)과 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)($i = \exp(i\pi/2)$)에 의해
$$
\begin{aligned}
z'(t) &= 2i\exp(2it) - i\exp(-it) \\
&= \exp\Bigl(i\Bigl(2t + \frac{\pi}{2}\Bigr)\Bigr) \\
&\quad \cdot \bigl(2 - \exp(-3it)\bigr)
\end{aligned}
$$
이다. [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (1), (8)의 (i)에 의해 $\gamma$는 연속미분가능하고 $\varpi(\gamma') = z'$이다. 주기성의 (2)에 의해 $z(t + 2\pi) = z(t)$이므로 $\gamma$는 $2\pi$-주기이다. $w(t) = 2 - \exp(-3it)$는 연속이고 $2\pi$-주기이며, [[cosine-and-sine|코사인과 사인]]의 (1), (3), (4)에 의해 $\operatorname{Re} w(t) = 2 - \cos 3t \ge 1 > 0$이다. 따라서 $z'(t) \ne 0$이어서 $\gamma$는 정칙 곡선이고, [[examples-of-rotation-index|회전 지수의 예]]의 (1)을 $L = 2\pi$, $m = 2$, $\alpha = \pi/2$에 쓰면 회전 지수는 $2$이다.

**2.** $j$가 자연수이고 $\gamma$가 단순 $(2\pi/j)$-주기 곡선이라 하자. [[consequences-of-rotation-index-theorem|회전 지수 정리의 따름]]의 (2)에 의해 $2 = j$이거나 $2 = -j$이므로 $j = 2$이다. 그러면 $\gamma$는 $\pi$-주기 곡선이어야 한다. 그런데 주기성의 (1)에 의해 $\exp(2i\pi) = 1$, $\exp(-i\pi) = -1$이므로 덧셈 법칙의 (1)에 의해
$$
z(t + \pi) = \exp(2it) - \exp(-it)
$$
이고 $z(t + \pi) - z(t) = -2\exp(-it) \ne 0$이다(덧셈 법칙의 (2)). 곧 $\gamma(t + \pi) \ne \gamma(t)$이어서 모순이다. 따라서 어떤 $j$에 대해서도 단순 $(2\pi/j)$-주기 곡선이 아니다. 특히 $j = 1$이면 회전 지수 정리의 따름의 (1)이 바로 같은 결론을 준다.

**3.** 덧셈 법칙의 (1)과 주기성의 (1)에 의해 $\exp(-i\pi/3) = \exp(2i\pi/3)\exp(-i\pi) = -\exp(2i\pi/3)$이므로 $z(\pi/3) = 0$이다. 또 $z(\pi) = 1 + (-1) = 0$이다. 따라서 $\gamma(\pi/3) = \gamma(\pi) = (0, 0)$이고, $0 \le \pi/3 < \pi < 2\pi$이므로 이것이 단순 $2\pi$-주기 곡선이 아니라는 직접의 증거이다.
:::
