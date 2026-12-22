---
title: 표준정규의 상위 α 분위수
title_en: Upper Quantiles of the Standard Normal
aliases: [정규분위수, 표준정규 분위수, 상위 분위수, "z_α", upper quantile, critical value, normal quantile]
kind: definition
field: probability
msc: ["60E05", "62E15"]
level: undergrad
summary: "0 과 1 사이의 실수 α 에 대하여 Φ(z) = 1 − α 인 실수 z 가 정확히 하나 있고, 그것을 상위 α 분위수 z_α 라 한다. 존재는 사잇값 정리로, 유일성은 Φ 가 순증가라는 것으로 보인다. −z 와 z 사이에서 Φ 의 차가 1 − α 가 되는 양수 z 는 α/2 의 분위수이다. α = 1/20 일 때 그 값이 1.95 와 1.97 사이라는 것을 급수로 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, interval, continuous-function, intermediate-value-theorem, derivative-and-monotonicity, limit-at-infinity, factorial-from-zero, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, trigonometric-values-and-pi-estimates, standard-normal-cumulative-function, power-series-of-normal-cumulative-function]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, Figure 9.4 (p.331), 소절 Applications to Statistics 의 Example 9.4 (p.334), 연습문제 12 (p.339)"
    checked: original
    note: "Example 9.4 는 95% 를 위해 표준편차의 두 배를 쓰고 그 확률을 약 .954 로 적는다. 이 항목의 말로는 z_{1/40} 자리에 2 를 쓴 것이고, (4)는 z_{1/40} 이 1.95 와 1.97 사이에 있음을 보인다. 연습문제 12 는 동전 400번에서 앞면의 수가 200 − x 와 200 + x 사이에 있을 확률이 약 .80 이 되는 x 를 찾게 하는데, (3)을 α = 1/5 에 쓰는 문제이다. 예시 '2 를 대신 쓰면'이 Example 9.4 와 같은 어림을 다룬다. Figure 9.4 는 0 부터 z 까지의 넓이를 .1 간격으로 적은 표이고 z = 1.9 에서 .4713, z = 2.0 에서 .4772 이다. 가운데 넓이가 .95 가 되는 z 는 이 표에서도 그 사이에 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표준정규 누적함수 $\Phi(x)$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $\alpha$는 $0 < \alpha < 1$인 실수이다.

**상위 $\alpha$ 분위수.** $\Phi(z) = 1 - \alpha$인 실수 $z$가 정확히 하나 있다(아래 (1)). 이 $z$를 표준정규의 **상위 $\alpha$ 분위수**(upper $\alpha$ quantile)라 하고 $z_\alpha$로 쓴다. 곧 $z_\alpha$는
$$
1 - \Phi(z_\alpha) = \alpha
$$
인 하나뿐인 실수이다. "상위"는 $z_\alpha$의 오른쪽 넓이가 $\alpha$라는 뜻이다. $\alpha \le 0$이거나 $\alpha \ge 1$이면 $z_\alpha$를 정하지 않는다. $z$는 실수이고, 아래첨자가 붙은 $z_\alpha$는 늘 이 뜻으로 쓴다.

다음이 성립한다. $\beta$도 $0 < \beta < 1$인 실수이다.

1. (존재와 유일성) $\Phi(z) = 1 - \alpha$인 실수 $z$가 정확히 하나 있다.
2. (순서와 대칭) $\alpha < \beta$이면 $z_\beta < z_\alpha$이다. $z_{1 - \alpha} = -z_\alpha$이고 $z_{1/2} = 0$이다. $z_\alpha > 0$인 것은 정확히 $\alpha < 1/2$일 때이다.
3. (가운데 넓이) $z_{\alpha/2} > 0$이고
   $$
   \Phi(z_{\alpha/2}) - \Phi(-z_{\alpha/2}) = 1 - \alpha
   $$
   이다. 양의 실수 $z$가 $\Phi(z) - \Phi(-z) = 1 - \alpha$를 만족하면 $z = z_{\alpha/2}$이다.
4. ($\alpha/2 = 1/40$일 때의 어림) $\dfrac{39}{20} < z_{1/40} < \dfrac{197}{100}$이다. 곧 $1.95 < z_{0.025} < 1.97$이다.
:::

:::english
The standard normal cumulative distribution function $\Phi(x)$ is that of its entry, and $\alpha$ is a real number with $0 < \alpha < 1$.

**Upper $\alpha$ quantile.** There is exactly one real number $z$ with $\Phi(z) = 1 - \alpha$, by (1) below. It is called the **upper $\alpha$ quantile** of the standard normal and written $z_\alpha$. Thus $z_\alpha$ is the only real number with
$$
1 - \Phi(z_\alpha) = \alpha.
$$
The word "upper" means that the area to the right of $z_\alpha$ is $\alpha$. If $\alpha \le 0$ or $\alpha \ge 1$, then $z_\alpha$ is not defined. The letter $z$ is a real number, and $z_\alpha$ with a subscript always has this meaning.

The following hold, where $\beta$ is also a real number with $0 < \beta < 1$.

1. (Existence and uniqueness) There is exactly one real number $z$ with $\Phi(z) = 1 - \alpha$.
2. (Order and symmetry) If $\alpha < \beta$, then $z_\beta < z_\alpha$. Moreover $z_{1 - \alpha} = -z_\alpha$ and $z_{1/2} = 0$, and $z_\alpha > 0$ exactly when $\alpha < 1/2$.
3. (Central area) $z_{\alpha/2} > 0$ and
   $$
   \Phi(z_{\alpha/2}) - \Phi(-z_{\alpha/2}) = 1 - \alpha.
   $$
   If a positive real number $z$ satisfies $\Phi(z) - \Phi(-z) = 1 - \alpha$, then $z = z_{\alpha/2}$.
4. (Bounds when $\alpha/2 = 1/40$) $\dfrac{39}{20} < z_{1/40} < \dfrac{197}{100}$, that is, $1.95 < z_{0.025} < 1.97$.
:::

## 직관

$\Phi$는 자리 $x$를 주면 왼쪽 넓이를 돌려줍니다. 분위수는 이것을 거꾸로 묻습니다. 넓이를 먼저 정하고, 그 넓이가 되는 자리를 찾는 것입니다. $\Phi$는 끊어지지 않고 $0$ 가까이에서 $1$ 가까이까지 올라가므로 그런 자리가 있고, 쉬지 않고 올라가기만 하므로 하나뿐입니다. 존재에는 연속이, 유일성에는 순증가가 쓰입니다.

(3)은 신뢰구간에서 쓰는 꼴입니다. 가운데에 넓이 $1 - \alpha$를 남기려면 양쪽에서 $\alpha/2$씩 잘라야 합니다. 그래서 $z_\alpha$가 아니라 $z_{\alpha/2}$가 나옵니다.

$z_{0.025}$는 약 $1.960$입니다. 표나 계산기의 값을 옮기면 되지만, 이 강의는 증명에 쓰는 수치를 부등식으로 확인합니다. (4)는 $1.95$와 $1.97$에서 $\Phi$의 값이 $0.975$의 어느 쪽에 있는지를 급수의 유한 합으로 가립니다. 두 점에서 $\Phi$의 값의 차가 약 $0.001$뿐이라 $\sqrt{2\pi}$도 세 자리까지 알아야 하고, 그 때문에 $\pi$를 $3.138$과 $3.144$ 사이에 끼우는 일을 먼저 합니다.

## 성질의 증명

:::proof
"누적 (3)"처럼 쓴 것은 표준정규 누적함수의 번호이다.

**1의 증명.** $0 < 1 - \alpha < 1$이다. 누적 (5)에 의해 표준정규 누적함수는 $-\infty$에서 $0$으로, $\infty$에서 $1$로 수렴하므로, [[limit-at-infinity|무한대에서의 극한]]의 정의에 의해 $\Phi(a) < 1 - \alpha$인 실수 $a$와 $1 - \alpha < \Phi(b)$인 실수 $b$가 있다. 누적 (4)에 의해 표준정규 누적함수는 순증가이므로 $a < b$이다. 같은 (4)의 부등식 $|\Phi(x) - \Phi(y)| \le |x - y|/\sqrt{2\pi}$에 의해 이 함수는 연속이므로, [[intermediate-value-theorem|사잇값 정리]]의 (3)과 (1)에 의해 $\Phi(z) = 1 - \alpha$인 $z$가 $a$와 $b$ 사이에 있다. $z < z'$이면 $\Phi(z) < \Phi(z')$이므로 그런 실수는 하나뿐이다.

**2의 증명.** $\alpha < \beta$이면 $\Phi(z_\beta) = 1 - \beta < 1 - \alpha = \Phi(z_\alpha)$이다. $z_\alpha \le z_\beta$라면 순증가에 의해 $\Phi(z_\alpha) \le \Phi(z_\beta)$이어서 어긋나므로 $z_\beta < z_\alpha$이다. 누적 (3)에 의해 $\Phi(-z_\alpha) = 1 - \Phi(z_\alpha) = \alpha = 1 - (1 - \alpha)$이므로 유일성에 의해 $z_{1-\alpha} = -z_\alpha$이다. 누적 (3)의 $\Phi(0) = 1/2$에 의해 $z_{1/2} = 0$이다. $\alpha < 1/2$이면 $z_\alpha > z_{1/2} = 0$이고, $\alpha \ge 1/2$이면 $z_\alpha \le 0$이다.

**3의 증명.** $0 < \alpha/2 < 1/2$이므로 (2)에 의해 $z_{\alpha/2} > 0$이다. 누적 (3)에 의해 모든 실수 $z$에서 $\Phi(z) - \Phi(-z) = 2\Phi(z) - 1$이다. 이것이 $1 - \alpha$인 것은 정확히 $\Phi(z) = 1 - \alpha/2$, 곧 $z = z_{\alpha/2}$일 때이다.

**4의 증명.** *$\pi$의 어림.* [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 열린구간 $(-\pi/2, \pi/2)$에서 코사인은 양수이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 사인은 이 구간에서 순증가이다. 원주율의 (4)에 의해 $1 < \pi/2$이므로 $\pi/6$과 $0.523$, $0.524$는 모두 이 구간에 든다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)에 의해 $\sin(\pi/6) = 1/2$이다.

$t = 0.523$이라 하자. 코사인과 사인의 도함수의 (4)의 (i)을 $n = 4$에 쓰면 $\sin t \le t - t^3/6 + t^5/120$이다. $t^3 = 0.143055667$이므로 $t^3/6 > 0.02384$이고, $t^5 < 0.0392$이므로 $t^5/120 < 0.000327$이다. 따라서
$$
\begin{aligned}
\sin(0.523) &< 0.523 - 0.02384 \\
&\quad + 0.000327 \\
&= 0.499487 < \tfrac12
\end{aligned}
$$
이고 $0.523 < \pi/6$이다. $t = 0.524$이면 같은 항목의 (4)의 (iii)에 의해 $\sin t \ge t - t^3/6$이고, $t^3 = 0.143877824$에서 $t^3/6 < 0.02398$이므로 $\sin(0.524) > 0.50002 > \tfrac12$이다. 따라서 $\pi/6 < 0.524$이다. 곧
$$
3.138 < \pi < 3.144
$$
이다.

*$\sqrt{2\pi}$의 어림.* $2.505^2 = 6.275025 < 6.276 < 2\pi$이고 $2\pi < 6.288 < 6.290064 = 2.508^2$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $2.505 < \sqrt{2\pi} < 2.508$이다. $0.475 = \tfrac{39}{40} - \tfrac12$를 곱하면
$$
\begin{aligned}
1.1898 &< 0.475\sqrt{2\pi} \\
&< 1.1913
\end{aligned}
$$
이다.

*급수.* [[power-series-of-normal-cumulative-function|표준정규 누적함수의 멱급수]]의 $w_k(x)$와 $A_N(x)$를 쓰고 $B_N(x) = \sum_{k=0}^{N}(-1)^k w_k(x)$로 두면 $A_N(x) = \tfrac12 + B_N(x)/\sqrt{2\pi}$이다. $1.95^2$과 $1.97^2$은 $6$보다 작으므로 그 항목의 (3)을 쓸 수 있고, $\Phi(1.95) \le A_8(1.95)$, $A_7(1.97) \le \Phi(1.97)$이다. $w_k(x) = x^{2k+1}/\bigl(2^k\,k!\,(2k+1)\bigr)$의 값을 소수 다섯째 자리에서 아래 표처럼 올리거나 내린다. 표의 부등호는 유리수의 계산이다.

| $k$ | $w_k(1.95)$ | $w_k(1.97)$ |
|---|---|---|
| $0$ | $= 1.95$ | $= 1.97$ |
| $1$ | $> 1.23581$ | $< 1.27423$ |
| $2$ | $< 0.70488$ | $> 0.74177$ |
| $3$ | $> 0.31908$ | $< 0.34271$ |
| $4$ | $< 0.11797$ | $> 0.12930$ |
| $5$ | $> 0.03669$ | $< 0.04106$ |
| $6$ | $< 0.00984$ | $> 0.01123$ |
| $7$ | $> 0.00231$ | $< 0.00270$ |
| $8$ | $< 0.00049$ | |

짝수 번째는 더하고 홀수 번째는 빼므로
$$
\begin{aligned}
B_8(1.95) &< 2.78318 - 1.59389 \\
&= 1.18929 < 1.1898, \\
B_7(1.97) &> 2.85230 - 1.66070 \\
&= 1.19160 > 1.1913
\end{aligned}
$$
이다. 따라서 $B_8(1.95) < 0.475\sqrt{2\pi} < B_7(1.97)$이고
$$
\begin{aligned}
\Phi(1.95) &\le \tfrac12 + \frac{B_8(1.95)}{\sqrt{2\pi}} \\
&< \tfrac{39}{40} \\
&< \tfrac12 + \frac{B_7(1.97)}{\sqrt{2\pi}} \\
&\le \Phi(1.97)
\end{aligned}
$$
이다. $\Phi(z_{1/40}) = \tfrac{39}{40}$이고 표준정규 누적함수는 순증가이므로 $1.95 < z_{1/40} < 1.97$이다.
:::

## 예시와 반례

:::example[자주 쓰는 값]
$z_{0.05}$는 약 $1.645$, $z_{0.025}$는 약 $1.960$, $z_{0.005}$는 약 $2.576$입니다. (3)에 넣으면 $\alpha = 0.1$, $0.05$, $0.01$일 때 가운데 넓이가 $0.9$, $0.95$, $0.99$가 되는 자리입니다.
:::

:::example[2 를 대신 쓰면]
$z_{0.025}$ 대신 $2$를 쓰는 일이 많습니다. (4)에 의해 $z_{0.025} < 2$이므로 $\Phi(2) - \Phi(-2) > 0.95$입니다. 그 값은 약 $0.9545$입니다.
:::

:::counterexample[α = 1 과 분위수]
$\Phi(z) = 0$인 실수 $z$는 없습니다. 표준정규 누적함수의 (5)에 의해 모든 실수 $x$에서 $0 < \Phi(x) < 1$이기 때문입니다. 그래서 $\alpha = 1$일 때와 $\alpha = 0$일 때는 $z_\alpha$를 정하지 않습니다.
:::

:::counterexample[계단 모양의 누적분포함수에서 넓이가 0.7 인 자리]
공정한 동전의 앞면의 수 $X$(값은 $0$과 $1$)의 누적분포함수는 $0$, $1/2$, $1$ 세 값만 갖습니다. $F_X(z) = 0.7$인 $z$는 없고, $F_X(z) = 1/2$인 $z$는 $0 \le z < 1$인 모든 실수입니다. 존재에는 연속이, 유일성에는 순증가가 필요하다는 것을 함께 보여 줍니다.
:::

## 확인 질문

:::check[상위 0.975 분위수는 얼마쯤인가?]
(2)에 의해 $z_{0.975} = -z_{0.025}$이므로 $-1.97$과 $-1.95$ 사이입니다.
:::

:::check[가운데 넓이를 0.95 로 하려고 상위 0.05 분위수를 쓰면 무엇이 잘못되는가?]
$\Phi(z_{0.05}) - \Phi(-z_{0.05}) = 1 - 2 \cdot 0.05 = 0.9$입니다. 양쪽 꼬리를 하나씩 잘라 내므로 자를 넓이를 둘로 나누어야 합니다.
:::

:::check[(4)의 증명에서 1.95 에는 N = 8 인 합을, 1.97 에는 N = 7 인 합을 쓴 까닭은?]
$1.95$에서는 $\Phi$의 위 끝이, $1.97$에서는 아래 끝이 필요합니다. 부호가 번갈아 바뀌므로 $N$이 짝수인 $A_N$은 위 끝을, 홀수인 $A_N$은 아래 끝을 줍니다.
:::
