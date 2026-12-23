---
title: 구간 위의 열방정식의 예와 시간을 거슬러 푸는 문제
title_en: Examples for the Heat Equation on an Interval and the Backward Problem
aliases: [열방정식의 예, 거꾸로 푸는 열방정식, 역방향 열방정식, 시간을 거슬러 푸는 열방정식, backward heat equation, examples for the heat equation]
kind: proposition
field: partial-differential-equations
msc: ["35K05", "35R25"]
level: undergrad
summary: "처음 온도가 x(π − x) 인 막대와 sin³x 인 막대의 온도를 구하고, 앞의 막대에서 첫째 항만 남겼을 때의 오차를 어림한다. 어떤 시각의 온도에서 처음 온도를 되찾는 문제는 답이 많아야 하나이지만, 온도의 작은 차가 처음 온도의 큰 차에서 올 수 있고, 포물선 모양의 온도 x(π − x) 처럼 어떤 처음 온도에서도 나오지 않는 온도가 있다."
requires: [heat-equation-on-an-interval, sine-series-solution-of-the-heat-equation, cosine-and-sine-series-examples, decay-for-the-heat-equation, alternating-series-test, trigonometric-addition-formulas, laws-of-exponential-function]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.2 소절 Separation of variables, Example 4.6.1 (p.235–238), Example 4.6.2 (p.238), 4.6.4 소절 Exercises, Exercise 4.6.101 (p.242)"
    checked: original
    note: "길이 1, 계수 0.003, 처음 온도 50x(1 − x) 인 막대의 급수해를 구하고, 가운데의 온도를 첫 항으로 어림해 최고 온도가 절반이 되는 시각을 구한다. (1)은 길이 π, 계수 1, 처음 온도 x(π − x) 인 같은 종류의 문제이고, 첫 항의 오차를 부등식으로 적는다. Example 4.6.2 와 Exercise 4.6.101 은 처음 온도가 사인 둘의 합이어서 계수를 바로 읽는 문제이다. (2)는 sin³x 를 그런 합으로 고쳐 쓴 뒤 같은 방법을 쓴다."
  - ref: trench-differential-equations-bvp
    loc: "12.1절 The Heat Equation, Exercises, book/chapters/12/12.1.tex:524 (Exercise 12.1.8)"
    checked: original
    note: "길이 1, 계수 1, 끝값 0, 처음 온도 x(1 − x) 인 문제의 급수해를 묻는다. 길이를 π 로 바꾸면 (1)과 상수배만 다른 문제이다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Addendum 절, heat.tex:1793–1800"
    checked: original
    note: "열방정식이 t → −t 로 바꾸어도 같은 꼴인 방정식이 아니라는 것과 시간을 거슬러 갈 수 없다는 것을 말로 적는다. (4)와 (5)는 그 가운데 식으로 증명되는 두 사실이고, (3)은 거슬러 가는 답이 있으면 하나라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$S = [0, \pi] \times [0, \infty)$이고, 디리클레 문제의 해는 [[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]], 사인 계수 $b_n(\varphi)$는 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 것이다. 끝값이 $0$인 연속함수 $[0, \pi] \to \mathbb{R}$ 전체의 집합을 $C_0$으로 쓴다. 이 기호는 이 항목에서만 쓴다. $f \in C_0$을 초깃값으로 하는 디리클레 문제의 해를 $u_f : S \to \mathbb{R}$로 쓰고, $t \ge 0$에 대하여 $x$에서의 값이 $u_f(x, t)$인 함수를 $u_f(\cdot, t)$로 쓴다. $u_f(\cdot, t) \in C_0$이다.

1. (포물선 모양의 처음 온도) $f(x) = x(\pi - x)$이면 $S$의 모든 점에서
   $$
   \begin{aligned}
   &u_f(x, t) \\
   &= \frac{8}{\pi}\sum_{k=1}^{\infty} \frac{\exp(-(2k - 1)^2t)}{(2k - 1)^3} \\
   &\qquad\quad \cdot \sin((2k - 1)x)
   \end{aligned}
   $$
   이고, 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   0 &\le \frac{8}{\pi}\exp(-t) - u_f\Bigl(\frac{\pi}{2}, t\Bigr) \\
   &\le \frac{8}{27\pi}\exp(-9t)
   \end{aligned}
   $$
   이다.
2. (사인의 세제곱) $f(x) = \sin^3 x$이면 $S$의 모든 점에서
   $$
   \begin{aligned}
   u_f(x, t) &= \frac{3}{4}\exp(-t)\sin x \\
   &\quad - \frac{1}{4}\exp(-9t)\sin(3x)
   \end{aligned}
   $$
   이다.
3. (거슬러 가는 답은 많아야 하나) $f, \tilde{f} \in C_0$이고 어떤 $t_0 > 0$에서 $u_f(\cdot, t_0) = u_{\tilde{f}}(\cdot, t_0)$이면 $f = \tilde{f}$이다.
4. (거슬러 가면 안정성이 없다) 모든 $t_0 > 0$, $\eta > 0$, $A > 0$에 대하여, $\max|u_f(\cdot, t_0)| \le \eta$이고 $\max|f| \ge A$인 $f \in C_0$이 있다.
5. (거슬러 갈 수 있는 온도) $\varphi \in C_0$이고 $t_0 > 0$이라 하자.
   - (i) $u_f(\cdot, t_0) = \varphi$인 $f \in C_0$이 있으면, 실수 $B$가 있어 모든 자연수 $n$에서 $|b_n(\varphi)| \le B\exp(-n^2t_0)$이다.
   - (ii) $n$번째 항이 $\exp(n^2t_0)|b_n(\varphi)|$인 급수가 수렴하면, $u_f(\cdot, t_0) = \varphi$인 $f \in C_0$이 있다.
   - (iii) $\varphi(x) = x(\pi - x)$이면, 어떤 $t_0 > 0$에서도 $u_f(\cdot, t_0) = \varphi$인 $f \in C_0$은 없다.
:::

:::english
Let $S = [0, \pi] \times [0, \infty)$, and let $C_0$ be the set of continuous functions $[0, \pi] \to \mathbb{R}$ with end values $0$ (notation of this entry only). For $f \in C_0$ let $u_f$ be the solution of the Dirichlet problem for the heat equation with initial value $f$, and let $u_f(\cdot, t)$ be the function with value $u_f(x, t)$ at $x$. The $b_n$ are the real sine coefficients.

1. (Parabola) If $f(x) = x(\pi - x)$, then on $S$ the solution $u_f(x, t)$ is $\frac{8}{\pi}$ times the sum over $k \ge 1$ of $(2k - 1)^{-3}\exp(-(2k - 1)^2t)\sin((2k - 1)x)$, and $0 \le \frac{8}{\pi}\exp(-t) - u_f(\frac{\pi}{2}, t) \le \frac{8}{27\pi}\exp(-9t)$ for all $t \ge 0$.
2. (Cube of the sine) If $f(x) = \sin^3 x$, then $u_f(x, t) = \frac{3}{4}\exp(-t)\sin x - \frac{1}{4}\exp(-9t)\sin(3x)$ on $S$.
3. (Going back: at most one answer) If $f, \tilde{f} \in C_0$ and $u_f(\cdot, t_0) = u_{\tilde{f}}(\cdot, t_0)$ for some $t_0 > 0$, then $f = \tilde{f}$.
4. (Going back: no stability) For all $t_0, \eta, A > 0$ there is $f \in C_0$ with $\max|u_f(\cdot, t_0)| \le \eta$ and $\max|f| \ge A$.
5. (Which temperatures have a past) Let $\varphi \in C_0$ and $t_0 > 0$. (i) If $u_f(\cdot, t_0) = \varphi$ for some $f \in C_0$, there is a real $B$ with $|b_n(\varphi)| \le B\exp(-n^2t_0)$ for all $n$. (ii) If the series with terms $\exp(n^2t_0)|b_n(\varphi)|$ converges, there is $f \in C_0$ with $u_f(\cdot, t_0) = \varphi$. (iii) For $\varphi(x) = x(\pi - x)$ there is no such $f$ for any $t_0 > 0$.
:::

## 직관

(1)과 (2)는 처음 온도를 사인의 합으로 적은 다음 물결마다 $\exp(-n^2t)$를 곱하는 계산입니다. (2)처럼 처음 온도가 사인의 유한 합이면 급수도 유한 합입니다. (1)에서는 물결이 무한히 많지만, 셋째 물결부터는 처음부터 작고 빨리 사라지므로 첫째 항만으로도 온도를 잘 압니다.

뒤의 셋은 거꾸로 묻습니다. 지금의 온도 $\varphi$를 알 때 시간 $t_0$만큼 전의 온도를 알 수 있을까요? 앞으로 갈 때 $n$번째 계수에 $\exp(-n^2t_0)$를 곱했으므로, 거슬러 갈 때에는 $\exp(n^2t_0)$를 곱해야 합니다. 이 수는 $n$이 커지면 매우 빨리 커집니다.

곱할 수가 정해져 있으므로 답이 있으면 하나뿐입니다. 그것이 (3)입니다. 그러나 진동수가 큰 물결은 지금 아주 작아도 전에는 아주 컸을 수 있습니다. 온도를 재는 데에 조금이라도 오차가 있으면 되찾은 처음 온도는 크게 틀릴 수 있다는 것이 (4)입니다. 답이 아예 없을 수도 있습니다. 조금이라도 식은 막대에서는 진동수가 큰 물결이 거의 다 사라졌으므로, 그 온도의 사인 계수는 매우 빨리 줄어야 합니다. 포물선 $x(\pi - x)$의 사인 계수는 $1/n^3$의 크기로만 줄어듭니다. 그래서 (5)의 (iii)에 의해 두 끝이 $0$도인 막대를 어떻게 식혀도 이 모양은 나오지 않습니다.

## 증명

:::idea
시각 $t$에서의 사인 계수가 $b_n(f)\exp(-n^2t)$라는 것과, 끝값이 $0$인 연속함수가 사인 계수로 정해진다는 것이 모든 번호에 쓰입니다. (4)는 $f$를 사인 하나로 잡으면 되고, (5)의 (iii)은 $\exp$가 거듭제곱보다 빨리 커진다는 것입니다.
:::

:::hint
$x = \pi/2$에서 $\sin((2k - 1)x) = (-1)^{k-1}$이므로 교대급수입니다.
:::

:::hint
$\sin(3x) = 3\sin x - 4\sin^3 x$입니다.
:::

:::hint
$y \ge 0$이면 $\exp(y) = \exp(y/2)^2 \ge y^2/4$입니다.
:::

:::proof
**1의 증명.** [[cosine-and-sine-series-examples|코사인 급수와 사인 급수의 예]]의 (1)의 (i)과 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (ii)에 의해, $b_n(f)$는 $n$이 홀수이면 $8/(\pi n^3)$이고 짝수이면 $0$이다. $t > 0$이면 구간 위의 열방정식의 초기–경계값 문제의 (1)이 급수의 식을 준다. $|b_n(f)|$의 급수는 수렴하므로 $t = 0$에서는 [[decay-for-the-heat-equation|열방정식의 해가 줄어드는 속도]]의 (1)의 (iii)에 의해 같은 식이 성립한다. 짝수 번째 항이 $0$이므로 $2K$번째까지의 합은 홀수 번째 항 $K$개의 합이고, $K \to \infty$로 보내면 (1)의 식이다.

$t \ge 0$이라 하고 $x_k = \exp(-(2k - 1)^2t)/(2k - 1)^3$으로 두자. $(x_k)$는 단조감소이고 $0$으로 수렴한다. $\sin((2k - 1)\pi/2) = (-1)^{k-1}$이므로
$$
u_f\Bigl(\frac{\pi}{2}, t\Bigr) = -\frac{8}{\pi}\sum_{k=1}^{\infty} (-1)^kx_k
$$
이고, [[alternating-series-test|교대급수 판정법]]의 (1)에 의해 이 급수의 합은 $-x_1$ 이상이고 $-x_1 + x_2$ 이하이다. 따라서 $0 \le \frac{8}{\pi}x_1 - u_f(\frac{\pi}{2}, t) \le \frac{8}{\pi}x_2$이다.

**2의 증명.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4)에 의해 $\sin(3x) = 3\sin x - 4\sin^3 x$이므로 $f(x) = \frac{3}{4}\sin x - \frac{1}{4}\sin(3x)$이다. 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (iii)에 의해 $b_1(f) = 3/4$, $b_3(f) = -1/4$이고 나머지는 $0$이다. $t > 0$에서는 구간 위의 열방정식의 초기–경계값 문제의 (1)이고, $t = 0$에서는 $f$의 식이다.

**3의 증명.** 열방정식의 해가 줄어드는 속도의 (2)에 의해 모든 $n$에서
$$
\begin{aligned}
&b_n(f)\exp(-n^2t_0) \\
&\quad = b_n(\tilde{f})\exp(-n^2t_0)
\end{aligned}
$$
이고 $\exp(-n^2t_0) \ne 0$이므로 $b_n(f) = b_n(\tilde{f})$이다. 그 항목의 (1)의 (ii)에 의해 $f = \tilde{f}$이다.

**4의 증명.** $n^2t_0 \ge A/\eta$인 자연수 $n$을 하나 잡고 $f(x) = \eta\exp(n^2t_0)\sin(nx)$라 하자. $u_f(x, t) = \eta\exp(n^2(t_0 - t))\sin(nx)$이므로 $u_f(\cdot, t_0)$의 값은 $\eta\sin(nx)$이고 그 절댓값은 $\eta$ 이하이다. $x = \pi/(2n)$에서 $\sin(nx) = 1$이므로 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해
$$
\begin{aligned}
\max|f| &= \eta\exp(n^2t_0) \\
&\ge \eta(1 + n^2t_0) \ge A
\end{aligned}
$$
이다.

**5의 증명.** (i) 열방정식의 해가 줄어드는 속도의 (2)에 의해 $b_n(\varphi) = b_n(f)\exp(-n^2t_0)$이고, 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (i)에 의해 $|b_n(f)| \le 2\max|f|$이다. $B = 2\max|f|$로 둔다.

(ii) $\beta_n = \exp(n^2t_0)b_n(\varphi)$라 하자. 사인 급수와 코사인 급수로 만든 열방정식의 해의 (3)을 $\alpha_n = 0$과 이 $\beta_n$으로 쓰면, $n$번째 항이 $\beta_n\exp(-n^2t)\sin(nx)$인 급수의 합 $z(x, t)$는 $\mathbb{R} \times [0, \infty)$에서 연속이다. 그 항목의 (1)과 (4)의 (i)에 의해 $z$는 $t > 0$에서 열방정식의 해이고 $x = 0$과 $x = \pi$에서 $0$이다. $f(x) = z(x, 0)$으로 $f : [0, \pi] \to \mathbb{R}$를 정하면 $f \in C_0$이고, $z$의 $S$로의 제한은 $f$를 초깃값으로 하는 디리클레 문제의 해의 네 조건을 만족하므로 $u_f$이다. $u_f(x, t_0) = \sum_{n=1}^{\infty} b_n(\varphi)\sin(nx)$이다. $|b_n(\varphi)| \le |\beta_n|$이므로 $|b_n(\varphi)|$의 급수는 수렴하고, 열방정식의 해가 줄어드는 속도의 (1)의 (iii)에 의해 오른쪽은 $\varphi(x)$이다.

(iii) 그런 $f$와 $t_0$이 있다고 하자. (i)의 $B$에 대하여 모든 홀수 $n$에서
$$
\frac{8}{\pi n^3}\exp(n^2t_0) \le B
$$
이다. $y \ge 0$이면 지수함수의 덧셈 법칙의 (1)과 (4)에 의해 $\exp(y) = \exp(y/2)^2 \ge (1 + y/2)^2 \ge y^2/4$이므로, $y = n^2t_0$으로 두면 왼쪽은
$$
\frac{8}{\pi n^3} \cdot \frac{n^4t_0^2}{4} = \frac{2nt_0^2}{\pi}
$$
이상이다. 홀수 $n$을 크게 잡으면 이것은 $B$보다 크므로 모순이다.
:::

## 예시와 반례

:::example[포물선 모양의 온도와 첫째 항]
(1)에서 가운데의 온도 $u_f(\pi/2, t)$와 첫째 항 $\frac{8}{\pi}\exp(-t)$를 반올림해 적으면 다음과 같습니다.

| $t$ | 가운데의 온도 | 첫째 항 |
|---|---|---|
| $0$ | $2.46740$ | $2.54648$ |
| $0.25$ | $1.97330$ | $1.98320$ |
| $0.5$ | $1.54347$ | $1.54452$ |
| $1$ | $0.936786$ | $0.936797$ |

$t = 0$의 온도는 $\pi^2/4$입니다. (1)의 어림은 $t = 1$에서 두 값의 차가 $0.0000117$ 이하라고 말합니다.
:::

:::example[두 물결로 된 온도]
(2)에서 가운데의 온도는 $\frac{1}{4}\bigl(3\exp(-t) + \exp(-9t)\bigr)$입니다. 처음에는 $1$이고, $t = 1$에서는 약 $0.27594$입니다. 이때 둘째 물결이 보태는 양은 약 $0.00003$입니다.
:::

:::counterexample[작은 온도와 큰 과거]
$\varphi_n(x) = \frac{1}{n}\sin(nx)$라 하면 $\max|\varphi_n| = 1/n$은 $0$으로 갑니다. $t_0 = 0.1$만큼 전의 온도는
$$
\frac{\exp(0.1n^2)}{n}\sin(nx)
$$
입니다. $n = 10$이면 지금의 온도는 $0.1$을 넘지 않지만 전의 온도의 최댓값은 $\exp(10)/10$, 곧 약 $2203$입니다. 온도가 $0$인 막대의 과거는 $0$이므로, $\varphi_n$이 $0$에 고르게 가까워져도 과거는 $0$에 가까워지지 않습니다.
:::

## 확인 질문

:::check[시각의 방향을 바꾼 함수는 어떤 방정식의 해인가?]
$u$가 열방정식의 해일 때 $v(x, t) = u(x, t_0 - t)$로 두면 $\partial_2 v = -\partial_1\partial_1 v$입니다. 열방정식과 부호가 다른 방정식입니다. $\exp(n^2t)\sin(nx)$가 이 방정식의 해이고, 진동수가 큰 물결일수록 빨리 커집니다.
:::

:::check[(5)의 (i)과 (ii)를 sin x 의 배수에 쓰면 무엇을 얻는가?]
$\varphi(x) = c\sin x$이면 $b_1(\varphi) = c$이고 나머지는 $0$이므로 모든 $t_0 > 0$에서 (ii)의 급수가 수렴합니다. $f(x) = c\exp(t_0)\sin x$입니다. 사인의 유한 합은 모두 이렇게 얼마든지 거슬러 갈 수 있습니다.
:::
