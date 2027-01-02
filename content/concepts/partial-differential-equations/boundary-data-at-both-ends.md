---
title: 양 끝의 경계 자료
title_en: Boundary Data at Both Ends
aliases: [끝을 흔드는 유한한 줄, 경계에서의 공명, 양 끝의 비동차 경계조건, wave equation with boundary data at both ends, boundary resonance]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20", "35B34"]
level: grad
summary: 유한한 줄의 한끝을 흔들고 다른 끝을 붙잡으면 해는 오고 가는 신호들의 유한한 합이다. 처음 모양과 속도, 양 끝의 자료가 모두 있을 때 두 번 연속미분가능한 해가 있을 조건을 정확히 구한다. 끝을 줄의 고유진동수로 흔들면 진폭이 시각에 비례해 커지고, 다른 진동수로 흔들면 유계이다.
requires: [boundary-data-on-a-half-line, laplace-transform-method-for-waves, vibrating-string, energy-of-the-wave-equation, standing-waves-in-a-box, fourier-method-for-the-wave-equation, wave-equation-in-several-dimensions, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, integration-by-parts, parameter-integrals-over-open-sets, p-series, continuously-differentiable]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Over a Finite Interval 소절, wave_equ.tex:303–387"
    checked: original
    note: "출처는 양 끝의 값이 주어진 줄의 해를 평행사변형의 꼭짓점의 값으로 칸마다 구하고, 구석에서의 세 등식이 성립하면 해가 C² 라고 말한다. (2)는 그 조건이 필요충분임을 다른 방법으로 증명한 것이다. (1)의 합의 식, (3)과 (4)의 급수의 수렴은 이 사이트에서 증명했다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.4절, 식 (428)–(437) (pp.159–160)"
    checked: original
    note: "경계 조건을 만족하는 함수를 빼서 경계값이 0 인 문제로 바꾸는 방법을 일반의 방정식에 대해 적고, 양 끝의 값이 주어진 열방정식에서 일차함수로 이은 (434)를 뺀다. (4)는 이 길을 파동방정식에 쓴 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$와 $\ell$은 양의 실수이고 $E = \{(x, t) : 0 \le x \le \ell,\ t \ge 0\}$이다. 점 $(x, t)$, $\partial_t$는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고 $x$에 대한 편도함수는 $\partial_x$로 쓴다. 연속함수 $u : E \to \mathbb{R}$가 $0 < x < \ell$, $t > 0$에서 $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$의 해이고 이계 이하의 편도함수가 모두 $E$의 연속함수로 넓혀질 때, 이 항목에서는 $u$를 **구간의 해**라 한다. 넓힌 함수는 같은 기호로 쓰고, 초깃값은 $u(x, 0)$과 $\partial_tu(x, 0)$이다. 구간의 끝점에서의 미분계수는 구간 안에서만 잡은 것이다.

(1), (3), (4)에서 $p : [0, \infty) \to \mathbb{R}$는 두 번 [[continuously-differentiable|연속미분가능]]하고 $p(0) = p'(0) = p''(0) = 0$이며, $\tilde{p}$는 $t \ge 0$에서 $p(t)$, $t < 0$에서 $0$인 함수이다. $u$는 초깃값이 $0$이고 모든 $t \ge 0$에서 $u(0, t) = p(t)$, $u(\ell, t) = 0$인 구간의 해이다.

다음이 성립한다.

1. (**한끝을 흔들기**) 그런 $u$는 정확히 하나 있고
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \sum_{k=0}^{\infty} \Bigl(\tilde{p}\Bigl(t - \frac{2k\ell + x}{c}\Bigr) \\
   &\quad - \tilde{p}\Bigl(t - \frac{2(k + 1)\ell - x}{c}\Bigr)\Bigr)
   \end{aligned}
   $$
   이다. $T > 0$이면 $0 \le t \le T$에서 $0$이 아닌 항의 번호는 $2k\ell < cT$를 만족한다.
2. (**일반 자료**)
   - (i) 초깃값이 $0$이고 $u(0, t) = 0$, $u(\ell, t) = p(t)$인 구간의 해는 (1)의 해에서 $x$를 $\ell - x$로 바꾼 것 하나뿐이다.
   - (ii) $f, g : [0, \ell] \to \mathbb{R}$와 $p_1, p_2 : [0, \infty) \to \mathbb{R}$라 하자. 초깃값이 $f$, $g$이고 모든 $t \ge 0$에서 $u(0, t) = p_1(t)$, $u(\ell, t) = p_2(t)$인 구간의 해가 있는 것은 정확히, $f$, $p_1$, $p_2$가 두 번, $g$가 한 번 연속미분가능하고
     $$
     \begin{aligned}
     &p_1(0) = f(0),\ p_1'(0) = g(0), \\
     &p_1''(0) = c^2f''(0), \\
     &p_2(0) = f(\ell), \\
     &p_2'(0) = g(\ell), \\
     &p_2''(0) = c^2f''(\ell)
     \end{aligned}
     $$
     일 때이다. 그 해는 하나뿐이다.
3. (**경계에서의 공명**) $\omega > 0$, $t_1 > 0$이고 $t \ge t_1$에서 $p(t) = \sin\omega t$라 하자. $M$을 $[0, t_1]$에서 $|p|$의 최댓값이라 하고 $N = 1 + \frac{ct_1}{2\ell}$로 둔다.
   - (i) $\dfrac{\omega\ell}{\pi c}$가 정수가 아니면 $E$에서
     $$
     \begin{aligned}
     &|u(x, t)| \\
     &\quad \le \frac{2}{|\sin(\omega\ell/c)|} + 2MN
     \end{aligned}
     $$
     이다.
   - (ii) $j$가 자연수이고 $\omega = \dfrac{\pi cj}{\ell}$이면 $E$에서
     $$
     \begin{aligned}
     &\Bigl|u(x, t) + \frac{ct}{\ell}\sin\frac{\pi jx}{\ell}\cos\omega t\Bigr| \\
     &\quad \le 2(1 + M)N
     \end{aligned}
     $$
     이다. 따라서 $u$는 유계가 아니고 진폭은 시각에 비례해 커진다.
4. (**경계값을 빼는 길**) $w(x, t) = u(x, t) - \bigl(1 - \frac{x}{\ell}\bigr)p(t)$는 초깃값과 양 끝의 값이 $0$이고 $\partial_t\partial_tw = c^2\,\partial_x\partial_xw - \bigl(1 - \frac{x}{\ell}\bigr)p''(t)$를 만족한다. $\omega_n = \frac{n\pi c}{\ell}$로 두면 $E$에서
   $$
   \begin{aligned}
   &u(x, t) = \Bigl(1 - \frac{x}{\ell}\Bigr)p(t) \\
   &\quad - \sum_{n=1}^{\infty} \frac{2}{n\pi\omega_n}\sin\frac{n\pi x}{\ell} \\
   &\qquad \cdot \int_0^t \sin(\omega_n(t - s))\,p''(s)\,ds
   \end{aligned}
   $$
   이고 급수는 절대수렴한다.
:::

:::english
Let $c, \ell > 0$ and $E = \{(x, t) : 0 \le x \le \ell,\ t \ge 0\}$. A continuous $u : E \to \mathbb{R}$ that solves $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$ for $0 < x < \ell$, $t > 0$, and all of whose partial derivatives of order at most two extend continuously to $E$, is called a **solution on the interval**. Derivatives at endpoints are one-sided.

In (1), (3), (4) let $p : [0, \infty) \to \mathbb{R}$ be twice continuously differentiable with $p(0) = p'(0) = p''(0) = 0$, let $\tilde{p}$ be $p(t)$ for $t \ge 0$ and $0$ for $t < 0$, and let $u$ be the solution on the interval with initial data $0$, $u(0, t) = p(t)$ and $u(\ell, t) = 0$ for all $t \ge 0$.

1. (**Shaking one end**) There is exactly one such $u$, namely $u(x, t) = \sum_{k=0}^{\infty} (\tilde{p}(t - \frac{2k\ell + x}{c}) - \tilde{p}(t - \frac{2(k + 1)\ell - x}{c}))$. If $T > 0$, the indices of the terms that are not $0$ for $0 \le t \le T$ satisfy $2k\ell < cT$.
2. (**General data**)
   - (i) The only solution on the interval with initial data $0$, $u(0, t) = 0$ and $u(\ell, t) = p(t)$ is obtained from that of (1) by replacing $x$ by $\ell - x$.
   - (ii) Let $f, g : [0, \ell] \to \mathbb{R}$ and $p_1, p_2 : [0, \infty) \to \mathbb{R}$. A solution on the interval with initial data $f$, $g$ and $u(0, t) = p_1(t)$, $u(\ell, t) = p_2(t)$ for all $t \ge 0$ exists exactly when $f$, $p_1$, $p_2$ are twice and $g$ once continuously differentiable, $p_1(0) = f(0)$, $p_1'(0) = g(0)$, $p_1''(0) = c^2f''(0)$, and $p_2(0) = f(\ell)$, $p_2'(0) = g(\ell)$, $p_2''(0) = c^2f''(\ell)$. It is unique.
3. (**Resonance at the boundary**) Let $\omega > 0$, $t_1 > 0$ and $p(t) = \sin\omega t$ for $t \ge t_1$. Let $M$ be the maximum of $|p|$ on $[0, t_1]$ and $N = 1 + \frac{ct_1}{2\ell}$.
   - (i) If $\frac{\omega\ell}{\pi c}$ is not an integer, then $|u(x, t)| \le \frac{2}{|\sin(\omega\ell/c)|} + 2MN$ on $E$.
   - (ii) If $j$ is a natural number and $\omega = \frac{\pi cj}{\ell}$, then $|u(x, t) + \frac{ct}{\ell}\sin\frac{\pi jx}{\ell}\cos\omega t| \le 2(1 + M)N$ on $E$. Hence $u$ is unbounded and its amplitude grows in proportion to time.
4. (**Subtracting the boundary values**) The function $w(x, t) = u(x, t) - (1 - \frac{x}{\ell})p(t)$ has initial data and values at both ends $0$ and satisfies $\partial_t\partial_tw = c^2\,\partial_x\partial_xw - (1 - \frac{x}{\ell})p''(t)$. With $\omega_n = \frac{n\pi c}{\ell}$, on $E$ we have $u(x, t) = (1 - \frac{x}{\ell})p(t) - \sum_{n=1}^{\infty} \frac{2}{n\pi\omega_n}\sin\frac{n\pi x}{\ell}\int_0^t \sin(\omega_n(t - s))\,p''(s)\,ds$, and the series converges absolutely.
:::

## 직관

한끝을 벽에 묶은 줄의 다른 끝을 손으로 흔듭니다. 손이 만든 신호는 벽까지 가서 뒤집혀 돌아오고, 손에 닿으면 다시 뒤집혀 나갑니다. 손은 정해진 대로 움직이므로 돌아온 파동에게는 고정된 벽과 같기 때문입니다. 한 번 왕복하면 부호가 두 번 바뀌어 처음과 같은 신호가 되고, 손은 그동안에도 새 신호를 보냅니다. (1)의 합은 지금 줄 위를 지나가고 있는 신호들을 나가는 것과 돌아오는 것으로 나눠 적은 것입니다.

왕복에 걸리는 시간 $2\ell/c$ 동안 손이 정확히 정수 번 흔들리면, 돌아온 신호와 새 신호의 마루가 겹칩니다. 왕복할 때마다 같은 것이 하나씩 더해져 줄은 점점 크게 흔들립니다. 손의 박자가 어긋나면 겹치는 자리가 매번 달라져 서로 지웁니다.

같은 문제를 고유함수로 볼 수도 있습니다. 끝의 움직임을 줄 전체에 고르게 나눠 빼 버리면 양 끝이 붙잡힌 줄에 바깥에서 힘이 가해지는 문제가 됩니다. 박자가 고유진동수와 같을 때 커진다는 것은 외력의 공명과 같은 일입니다. 두 길의 답은 같지만 쓰임이 다릅니다. 신호의 합은 시각이 짧으면 몇 항으로 정확히 끝나고, 사인 급수는 대개 무한히 많은 항을 더해야 합니다.

## 증명

:::idea
(1)은 나가는 파동과 돌아오는 파동의 합이므로 해이고, 끝의 값은 망원 합이다. (2)는 구석에서 어긋난 이차까지의 부분을 다항식 해로 먼저 빼서 붙잡힌 줄과 (1)로 돌린다. (3)은 (1)의 합에서 사인의 항들만 모으는 것이다. 위상이 $2\omega\ell/c$씩 밀리므로 등비급수처럼 더하고, 밀림이 $2\pi$의 배수이면 항의 수를 센다.
:::

:::hint[1]
$x = 0$에서 (1)의 $k$번째 괄호의 둘째 항과 $k + 1$번째 괄호의 첫 항을 비교하라.
:::

:::hint[2]
(2)의 (ii)에서 $A$가 삼차 이하의 다항식이고 $B$가 일차 이하의 다항식이면 $A(x) + B(x)t + \frac{c^2}{2}A''(x)t^2$은 파동방정식의 해이다.
:::

:::hint[3]
(3)에서 $2\sin\delta\,\sin(\theta - 2k\delta)$를 코사인의 차로 적으면 $k$에 대한 합이 망원 합이 된다.
:::

:::proof
**1의 증명.** $p$의 조건에 의해 $\tilde{p}$는 $\mathbb{R}$에서 두 번 연속미분가능하다. $0 \le t \le T$이면 $2k\ell \ge cT$인 $k$번째 괄호의 두 항은 모두 $0$이므로($0 \le x \le \ell$이면 $2(k + 1)\ell - x \ge 2k\ell$이다) 합은 유한 합이고, $T$마다 하나의 유한 합이 $0 \le t \le T$에서 통한다. 각 항은 $x - ct$나 $x + ct$의 두 번 연속미분가능한 함수이므로 합은 구간의 해이다. $t = 0$이면 모든 항과 그 시각 도함수가 $0$이다. $x = 0$이면 합은 $\sum_k \bigl(\tilde{p}(t - 2k\ell/c) - \tilde{p}(t - 2(k + 1)\ell/c)\bigr) = \tilde{p}(t) = p(t)$이고, $x = \ell$이면 괄호마다 두 항이 같아 $0$이다. 하나뿐이라는 것은 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]의 (4)이다.

**2의 증명.** (i) $x$를 $\ell - x$로 바꾸어도 방정식이 그대로이므로 (1)에서 나온다.

(ii) 해가 있으면 [[boundary-data-on-a-half-line|반직선의 경계에서 보낸 신호]]의 (2)의 증명의 앞부분과 같이 매끄러움이 나오고, 두 구석에서 $u$, $\partial_tu$의 값을 두 가지로 읽고 $\partial_t\partial_tu = c^2\,\partial_x\partial_xu$를 쓰면 여섯 등식이 나온다.

거꾸로 조건이 성립한다고 하자. $B$를 $B(0) = p_1'(0)$, $B(\ell) = p_2'(0)$인 일차 이하의 다항식이라 하고, $A$를
$$
\begin{gathered}
A(0) = p_1(0), \quad A(\ell) = p_2(0), \\
c^2A''(0) = p_1''(0), \quad c^2A''(\ell) = p_2''(0)
\end{gathered}
$$
인 삼차 이하의 다항식이라 하자. $A''$은 두 점의 값으로 정해지는 일차 이하의 다항식이고, 두 번 적분한 뒤 남는 일차식으로 $A(0)$, $A(\ell)$을 맞추면 되므로 그런 $A$가 있다.
$$
\begin{aligned}
w_0(x, t) &= A(x) + B(x)t \\
&\quad + \tfrac{c^2}{2}A''(x)t^2
\end{aligned}
$$
은 $A'''' = 0$, $B'' = 0$이므로 $\partial_t\partial_tw_0 = c^2A'' = c^2\,\partial_x\partial_xw_0$을 만족한다. $x = 0$에서 그 값은 $p_1(0) + p_1'(0)t + \frac12p_1''(0)t^2$이고 $x = \ell$에서는 $p_2$의 같은 식이다.

$f - A$는 두 번, $g - B$는 한 번 연속미분가능하고, 조건에 의해 양 끝에서 $f - A = 0$, $g - B = 0$, $f'' - A'' = 0$이다. [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)에 의해 이것들을 처음 모양과 처음 속도로 하는 $\mathbb{R}^2$의 해 $w_1$이 있고 양 끝에서 $0$이다. $p_i(t) - p_i(0) - p_i'(0)t - \frac12p_i''(0)t^2$은 $0$에서 값과 두 도함수가 $0$이므로, (1)과 (i)에 의해 이것들을 왼쪽 끝과 오른쪽 끝의 값으로 하는 초깃값 $0$의 해의 합 $w_2$가 있다. $u = w_0 + w_1 + w_2$가 구하는 해이다. 하나뿐이라는 것은 에너지와 해의 유일성의 (4)이다.

**3의 증명.** $(x, t) \in E$를 고정한다. (1)의 항의 인수를 $\tau_k = t - (2k\ell + x)/c$와 $\tau_k' = t - (2(k + 1)\ell - x)/c$로 쓴다. 두 열은 모두 $2\ell/c$씩 작아진다. 그러므로 $0 < \tau_k < t_1$인 $k$는 $\frac{ct_1}{2\ell} + 1 = N$개 이하이고 $\tau_k'$도 그렇다. 이런 항들의 합의 절댓값은 $2MN$ 이하이다. 인수가 $0$ 이하인 항은 $0$이고, 나머지 항은 $\sin\omega\tau_k$와 $-\sin\omega\tau_k'$이다.

(i) $\delta = \omega\ell/c$로 두면 $\omega\tau_k = \omega\tau_0 - 2k\delta$이다. $\tau_k \ge t_1$인 $k$가 $0, \dots, K$이면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해 모든 실수 $\theta$에서 $2\sin\delta\sin(\theta - 2k\delta) = \cos(\theta - (2k + 1)\delta) - \cos(\theta - (2k - 1)\delta)$이므로
$$
\begin{aligned}
&2\sin\delta\sum_{k=0}^{K} \sin(\theta - 2k\delta) \\
&\ = \cos(\theta - (2K + 1)\delta) - \cos(\theta + \delta)
\end{aligned}
$$
이다. $\delta/\pi$가 정수가 아니므로 $\sin\delta \ne 0$이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)), 합의 절댓값은 $1/|\sin\delta|$ 이하이다. $\tau_k'$의 합도 같다.

(ii) 이때 $2\delta = 2\pi j$이므로 $\sin\omega\tau_k = \sin(\omega(t - x/c))$이고 $\sin\omega\tau_k' = \sin(\omega(t + x/c))$이다. $\tau_k \ge t_1$인 $k \ge 0$의 개수를 $K_1$, $\tau_k' \ge t_1$인 $k \ge 0$의 개수를 $K_2$라 하자. $\tau_k \ge t_1$은 $k \le y_1$, $\tau_k' \ge t_1$은 $k \le y_2$와 같다. 여기서
$$
\begin{aligned}
y_1 &= \frac{ct}{2\ell} - \frac{ct_1 + x}{2\ell}, \\
y_2 &= \frac{ct}{2\ell} - \frac{ct_1 - x}{2\ell} - 1
\end{aligned}
$$
이다. $y_i \ge 0$이면 $y_i < K_i \le y_i + 1$이고, $y_i < 0$이면 $K_i = 0$이다. $0 \le x \le \ell$이므로 $\frac{ct}{2\ell} - N \le y_i$이고 $y_i + 1 \le \frac{ct}{2\ell} + 1$이다. 따라서 어느 경우에나 $\bigl|K_i - \frac{ct}{2\ell}\bigr| \le N$이다($y_i < 0$이면 $0 \le \frac{ct}{2\ell} < N$이다). 사인인 항들의 합은 $K_1\sin(\omega(t - x/c)) - K_2\sin(\omega(t + x/c))$이므로
$$
\begin{aligned}
&\frac{ct}{2\ell}\Bigl(\sin\bigl(\omega(t - \tfrac{x}{c})\bigr) - \sin\bigl(\omega(t + \tfrac{x}{c})\bigr)\Bigr) \\
&\ = -\frac{ct}{\ell}\sin\frac{\omega x}{c}\cos\omega t
\end{aligned}
$$
와의 차의 절댓값은 $2N$ 이하이다. $\omega x/c = \pi jx/\ell$이다. 나머지 항의 $2MN$을 더하면 적은 어림이다. $x = \frac{\ell}{2j}$이고 $\omega t \in 2\pi\mathbb{N}$인 시각을 넣으면 $|u| \ge \frac{ct}{\ell} - 2(1 + M)N$이므로 유계가 아니다.

**4의 증명.** $1 - \frac{x}{\ell}$은 $x$의 일차식이므로 $w$의 방정식은 대입하면 나오고, 초깃값과 끝의 값은 $p(0) = p'(0) = 0$과 $u$의 조건에서 나온다. $w$의 이계 이하의 편도함수는 $E$까지 이어진다. $w_n(t) = \frac{2}{\ell}\int_0^\ell w(x, t)\sin\frac{n\pi x}{\ell}\,dx$로 두자. 적분 안에서 두 번 미분하고([[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)) 방정식을 넣은 뒤, $x$에 대해 [[integration-by-parts|부분적분]]을 두 번 하면 $w$와 사인이 양 끝에서 $0$이므로 $w_n'' + \omega_n^2w_n = -a_n\,p''(t)$이다. 여기서
$$
\begin{aligned}
a_n &= \frac{2}{\ell}\int_0^\ell \Bigl(1 - \frac{x}{\ell}\Bigr)\sin\frac{n\pi x}{\ell}\,dx \\
&= \frac{2}{n\pi}
\end{aligned}
$$
이다. $w_n(0) = w_n'(0) = 0$이다. $p''(0) = 0$이므로 $w_n$과 $p''$을 $t < 0$에서 $0$으로 넓히면 방정식이 $\mathbb{R}$에서 성립하고, [[fourier-method-for-the-wave-equation|파동방정식의 푸리에 변환법]]의 (1)에 의해
$$
\begin{aligned}
&w_n(t) = -\frac{2}{n\pi\omega_n} \\
&\quad \cdot \int_0^t \sin(\omega_n(t - s))\,p''(s)\,ds
\end{aligned}
$$
이다. $|w_n(t)| \le \frac{2\ell}{n^2\pi^2c}\int_0^t |p''|$이므로 $|w_n(t)|$의 급수는 수렴한다([[p-series|p-급수]]의 (1)). [[standing-waves-in-a-box|상자의 정상파]]의 (6)을 $n = 1$로 쓰면 $[0, \ell]$의 모든 점에서 $w(x, t) = \sum_n w_n(t)\sin\frac{n\pi x}{\ell}$이다.
:::

## 예시와 반례

:::example[다섯 신호의 합]
$\ell = c = 1$이고 $p(t) = t^3e^{-t}$라 합시다. $u(0.3, 5.3)$을 (1)로 구합니다. 나가는 신호의 인수는 $5$, $3$, $1$이고 돌아오는 신호의 인수는 $3.6$, $1.6$입니다. 다음 인수 $5.3 - 5.7$부터는 음수이므로 $0$입니다.
$$
\begin{aligned}
&u(0.3, 5.3) = p(5) - p(3.6) \\
&\quad + p(3) - p(1.6) + p(1) \\
&\ = 0.45258\ldots
\end{aligned}
$$
다섯 항으로 끝나는 정확한 값입니다. 이 합을 변환의 기하급수에서 얻는 계산은 [[laplace-transform-method-for-waves|파동방정식의 라플라스 변환법]]의 마지막 예에 있습니다. (4)의 사인 급수를 유한 항에서 끊으면 근삿값을 얻습니다.
:::

:::example[공명을 만드는 손]
$\chi(s) = 10s^3 - 15s^4 + 6s^5$이고, $0 \le t \le t_1$에서 $p(t) = \chi(t/t_1)\sin\omega t$, $t \ge t_1$에서 $p(t) = \sin\omega t$라 합시다. $\chi(1) = 1$, $\chi'(1) = \chi''(1) = 0$이므로 $p$는 두 번 연속미분가능하고, $0$에서는 $t^4$의 크기로 작으므로 (1)의 조건을 만족합니다. $\omega = \frac{\pi c}{\ell}$이면 줄의 한가운데에서
$$
u\bigl(\tfrac{\ell}{2}, t\bigr) \approx -\frac{ct}{\ell}\cos\omega t
$$
이고 차는 시각이 지나도 (3)의 (ii)의 상수를 넘지 않습니다. 손의 진폭은 $1$인데 가운데의 진폭은 왕복 시간 $2\ell/c$마다 $2$씩 커집니다.
:::

:::counterexample[공명하는 진동수에서도 커지지 않는 점]
(3)의 (ii)에서 $j = 2$이면 $x = \frac{\ell}{2}$에서 $\sin\frac{2\pi x}{\ell} = 0$이므로 그 점의 $|u|$는 모든 시각에서 $2(1 + M)N$ 이하입니다. 커지는 것은 줄 전체의 최댓값이지 모든 점의 값이 아닙니다. 손이 잡은 끝 $x = 0$도 물론 커지지 않습니다.
:::

:::counterexample[한쪽 구석만 맞는 자료]
$f = g = 0$이고 $p_1 = 0$, $p_2(t) = t^2$이라 합시다. 왼쪽 구석의 세 등식은 모두 성립하지만 오른쪽 구석에서 $p_2''(0) = 2 \ne c^2f''(\ell) = 0$입니다. (2)의 (ii)에 의해 구간의 해는 없습니다. (1)과 (2)의 (i)의 식에 그대로 넣으면 이계 편도함수가 $x = \ell - ct$에서 뛰고, 그 뜀은 벽에서 반사되며 줄 위를 계속 오갑니다.
:::

## 확인 질문

:::check[(1)에서 $t < \ell/c$이면 해는 어떤 모양입니까?]
돌아오는 신호의 인수 $t - (2\ell - x)/c$가 모두 $0$보다 작으므로 $u(x, t) = \tilde{p}(t - x/c)$ 하나입니다. 신호가 아직 맞은편 끝에 닿지 않아 반직선과 구별되지 않습니다.
:::

:::check[(3)의 (i)의 상한은 $\omega$가 고유진동수에 가까워지면 어떻게 됩니까?]
$|\sin(\omega\ell/c)|$가 $0$에 가까워지므로 상한이 얼마든지 커집니다. 진동수마다는 유계이지만 모든 진동수에 통하는 상한은 이 식에서 나오지 않습니다.
:::
