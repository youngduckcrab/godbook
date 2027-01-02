---
title: 블랙–숄스 공식의 예
title_en: Examples for the Black–Scholes Formula
aliases: [등가격 옵션의 어림, 0.4 어림, at-the-money approximation]
kind: theorem
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 행사가격이 지금의 가격에 이자를 붙인 값과 같을 때 블랙–숄스의 식이 간단해지는 것과 그 양쪽 어림을 증명한다. 한 가지 수에서 콜과 풋의 값을 증명된 부등식으로 가두고, 한 시기와 두 시기의 이항 모형의 가격이 그 값의 양쪽에 있음을 보인다.
requires: [black-scholes-formula, binomial-parameters-and-log-price, binomial-model, pricing-in-the-binomial-model, standard-normal-cumulative-function, power-series-of-normal-cumulative-function, numerical-integration-examples, exponential-function, laws-of-exponential-function, exponential-power-series, natural-logarithm, derivative-and-monotonicity, square-root-exists, finite-sum-of-reals, order-properties-of-reals]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 6.4, 식 (6.18)–(6.20) (p.107)"
    checked: original
    note: "출처의 식에 수를 넣은 것이다. (1)의 양쪽 어림과 (2)의 부등식은 이 사이트의 누적함수의 부분합으로 새로 계산했다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "for_swap_fut-options.pdf, 식 (15)와 그 뒤의 글 (p.16)"
    checked: original
    note: "(3)의 이항 모형의 모수는 출처의 것과 같다. 한 시기와 두 시기의 값은 이 항목에서 계산했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$C(s, t)$, $P(s, t)$, $d_1$, $d_2$는 [[black-scholes-formula|블랙–숄스 공식]]의 것이다. $s$, $t$, $K$, $\sigma$는 양의 실수이고 $r$는 실수이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]이다.

다음이 성립한다.

1. (**행사가격이 이자를 붙인 지금의 가격일 때**) $K = se^{rt}$이면
   $$
   \begin{aligned}
   C(s, t) &= P(s, t) \\
   &= s\Bigl(2\Phi\bigl(\tfrac{\sigma\sqrt t}{2}\bigr) - 1\Bigr)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   \frac{s\sigma\sqrt t}{\sqrt{2\pi}}\Bigl(1 - \frac{\sigma^2t}{24}\Bigr) &\le C(s, t) \\
   &\le \frac{s\sigma\sqrt t}{\sqrt{2\pi}}
   \end{aligned}
   $$
   이다. $s = 100$, $\sigma = \frac15$, $t = 1$이면 $7.96 < C(s, t) < 7.99$이다.
2. (한 가지 수) $s = K = 100$, $r = \frac1{20}$, $\sigma = \frac15$, $t = 1$이면 $d_1 = \frac7{20}$, $d_2 = \frac3{20}$이고
   $$
   \begin{aligned}
   10.44 &< C(100, 1) < 10.46, \\
   5.56 &< P(100, 1) < 5.58
   \end{aligned}
   $$
   이다.
3. (한 시기와 두 시기의 이항 모형) $K = S_0 > 0$, $T > 0$이라 하고, $u_n$, $R_n$은 [[binomial-parameters-and-log-price|이항 모형의 모수와 로그가격의 극한]]의 것, $C_n$은 블랙–숄스 공식의 (2)의 $n$시기의 이항 모형의 콜의 가격이라 하자.
   - (i) $|r|\sqrt T < \sigma$이면
     $$
     C_1 = S_0\,\frac{u_1 - R_1^{-1}}{u_1 + 1}
     $$
     이다.
   - (ii) $|r|\sqrt{T/2} < \sigma$이면
     $$
     C_2 = S_0\,\frac{(u_2 - R_2^{-1})^2}{u_2^2 - 1}
     $$
     이다.
   - (iii) $S_0 = 100$, $r = \frac1{20}$, $\sigma = \frac15$, $T = 1$이면 $C_2 < 9.7 < C(100, 1) < 12.1 < C_1$이다. 따라서 수열 $C_1, C_2, \dots$는 단조가 아니다.
:::

:::english
$C(s, t)$, $P(s, t)$, $d_1$, $d_2$ are as in the entry on the Black–Scholes formula. $s$, $t$, $K$, $\sigma$ are positive real numbers and $r$ is a real number. $\Phi$ is the standard normal cumulative function.

The following hold.

1. (**When the strike price is the current price with interest**) If $K = se^{rt}$, then
   $$
   \begin{aligned}
   C(s, t) &= P(s, t) \\
   &= s\Bigl(2\Phi\bigl(\tfrac{\sigma\sqrt t}{2}\bigr) - 1\Bigr)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   \frac{s\sigma\sqrt t}{\sqrt{2\pi}}\Bigl(1 - \frac{\sigma^2t}{24}\Bigr) &\le C(s, t) \\
   &\le \frac{s\sigma\sqrt t}{\sqrt{2\pi}}.
   \end{aligned}
   $$
   For $s = 100$, $\sigma = \frac15$, $t = 1$ we have $7.96 < C(s, t) < 7.99$.
2. (One set of numbers) If $s = K = 100$, $r = \frac1{20}$, $\sigma = \frac15$, $t = 1$, then $d_1 = \frac7{20}$, $d_2 = \frac3{20}$, and
   $$
   \begin{aligned}
   10.44 &< C(100, 1) < 10.46, \\
   5.56 &< P(100, 1) < 5.58.
   \end{aligned}
   $$
3. (Binomial models with one and two periods) Let $K = S_0 > 0$ and $T > 0$, let $u_n$, $R_n$ be as in the entry on binomial parameters and the limit of the log-price, and let $C_n$ be the price of the call in the $n$-period binomial model of (2) of the Black–Scholes formula.
   - (i) If $|r|\sqrt T < \sigma$, then
     $$
     C_1 = S_0\,\frac{u_1 - R_1^{-1}}{u_1 + 1}.
     $$
   - (ii) If $|r|\sqrt{T/2} < \sigma$, then
     $$
     C_2 = S_0\,\frac{(u_2 - R_2^{-1})^2}{u_2^2 - 1}.
     $$
   - (iii) If $S_0 = 100$, $r = \frac1{20}$, $\sigma = \frac15$, $T = 1$, then $C_2 < 9.7 < C(100, 1) < 12.1 < C_1$. Hence the sequence $C_1, C_2, \dots$ is not monotone.
:::

## 직관

$K = se^{rt}$이면 로그와 이율이 서로 지워져 $d_1$과 $d_2$가 $0$의 양쪽에 같은 거리로 놓입니다. 그래서 값은 밀도함수 아래의 가운데 넓이에 $s$를 곱한 것이 되고, 그 폭은 $\sigma\sqrt t$입니다. 폭이 작을 때 넓이는 거의 폭에 $\frac{1}{\sqrt{2\pi}} \approx 0.4$를 곱한 직사각형입니다. (1)은 이 어림의 오차가 상대적으로 $\frac{\sigma^2t}{24}$ 이하라고 말합니다.

(2)는 어림한 수가 아니라 증명한 부등식입니다. 누적함수의 부분합이 참값을 양쪽에서 가두기 때문에, 분수의 계산만으로 구간을 얻습니다.

(3)은 이항 모형의 가격이 극한으로 갈 때 한쪽에서만 다가가지 않을 수 있음을 보여 줍니다. 시기가 하나이면 마지막 가격이 행사가격의 위와 아래로 하나씩이고, 둘이면 가운데 갈래가 행사가격과 정확히 같습니다. 행사가격이 갈래들 사이의 어디에 놓이는지가 시기의 수에 따라 달라집니다.

## 증명

:::idea
누적함수의 부분합을 홀수 번째와 짝수 번째에서 끊으면 참값의 아래와 위를 얻습니다. 나머지는 $\pi$와 지수함수의 어림을 넣는 계산입니다.
:::

:::hint
$\kappa = \frac{1}{\sqrt{2\pi}}$로 묶으면 (2)의 값은 $50(1 - e^{-1/20})$에 $\kappa$의 양수 배를 더한 것입니다.
:::

:::proof
$\kappa = \frac{1}{\sqrt{2\pi}}$로 쓴다. $w_k(x)$와 부분합 $A_N(x)$는 [[power-series-of-normal-cumulative-function|표준정규 누적함수의 멱급수]]의 것이다. 그 (3)에 의해 $0 \le x$, $x^2 \le 6$이면
$$
\begin{aligned}
x - \frac{x^3}{6} &\le \frac{\Phi(x) - \frac12}{\kappa} \le x, \\
\alpha(x) - \frac{x^7}{336} &\le \frac{\Phi(x) - \frac12}{\kappa} \le \alpha(x)
\end{aligned}
$$
이다. 여기서 $\alpha(x) = x - \frac{x^3}{6} + \frac{x^5}{40}$이다. 이것을 (★)이라 하자.

**수의 어림.** [[numerical-integration-examples|수치적분의 예]]의 (1)에 의해 $3.1394 < \pi < 3.1437$이다. $2 \cdot 3.1437 \cdot 0.3988^2 < 1 < 2 \cdot 3.1394 \cdot 0.3991^2$이므로 $0.3988 < \kappa < 0.3991$이다.

$y \ge 0$에서 $e^{-y} \le 1$이다. $0$에서의 값이 $0$이고 도함수가 $0$ 이상인 함수는 $y \ge 0$에서 $0$ 이상이라는 것([[derivative-and-monotonicity|도함수와 증가·감소]])을 세 번 쓰면 차례로 $e^{-y} \ge 1 - y$와
$$
\begin{aligned}
1 - y + \frac{y^2}{2} - \frac{y^3}{6} &\le e^{-y} \\
&\le 1 - y + \frac{y^2}{2}
\end{aligned}
$$
을 얻는다. $y = \frac1{20}$을 넣으면 $0.95122 < e^{-1/20} \le 0.95125$이다.

**1의 증명.** $\ln(s/K) = -rt$이므로 $d_1 = \frac{\sigma\sqrt t}{2}$이고 $d_2 = -\frac{\sigma\sqrt t}{2}$이다. $Ke^{-rt} = s$이므로 $x = \frac{\sigma\sqrt t}{2}$로 두면
$$
\begin{aligned}
C(s, t) &= s\bigl(\Phi(x) - \Phi(-x)\bigr) \\
&= s\bigl(2\Phi(x) - 1\bigr)
\end{aligned}
$$
이고, $C(s, t) - P(s, t) = s - Ke^{-rt} = 0$이다.

누적함수의 (4)에 의해 $\Phi(x) - \frac12 \le \kappa x$이므로 위쪽 어림이 나온다. $x^2 \le 6$, 곧 $\sigma^2t \le 24$이면 (★)의 첫째 줄에서
$$
\begin{aligned}
C(s, t) &\ge 2s\kappa\Bigl(x - \frac{x^3}{6}\Bigr) \\
&= s\kappa\sigma\sqrt t\,\Bigl(1 - \frac{\sigma^2t}{24}\Bigr)
\end{aligned}
$$
이다. $\sigma^2t > 24$이면 아래쪽 어림은 음수이고 $\Phi(x) > \frac12$이므로 $C(s, t) > 0$이다.

$s = 100$, $\sigma = \frac15$, $t = 1$이면 $20 \cdot 0.3988 \cdot \frac{599}{600} > 7.96$이고 $20 \cdot 0.3991 < 7.99$이다.

**2의 증명.** $\ln(s/K) = 0$이므로 $d_1 = \frac{1/20 + 1/50}{1/5} = \frac7{20}$이고 $d_2 = \frac7{20} - \frac15 = \frac3{20}$이다. $a = \frac{\Phi(7/20) - 1/2}{\kappa}$, $b = \frac{\Phi(3/20) - 1/2}{\kappa}$로 두면 (★)의 둘째 줄에서
$$
\begin{aligned}
0.34298 &< a < 0.34299, \\
0.14943 &< b < 0.14944
\end{aligned}
$$
이다. $\epsilon = e^{-1/20}$으로 두면
$$
\begin{aligned}
C(100, 1) &= 50(1 - \epsilon) \\
&\quad + 100\kappa(a - \epsilon b)
\end{aligned}
$$
이다. $0.34298 - 0.95125 \cdot 0.14944 > 0.20082$이고 $0.34299 - 0.95122 \cdot 0.14943 < 0.20086$이므로 $0.20082 < a - \epsilon b < 0.20086$이다. 따라서
$$
\begin{aligned}
C(100, 1) &> 2.4375 + 39.88 \cdot 0.20082 \\
&> 10.44, \\
C(100, 1) &< 2.439 + 39.91 \cdot 0.20086 \\
&< 10.46
\end{aligned}
$$
이다. 풋은 $P(100, 1) = C(100, 1) - 100(1 - \epsilon) = -50(1 - \epsilon) + 100\kappa(a - \epsilon b)$이므로
$$
\begin{aligned}
P(100, 1) &> -2.439 + 39.88 \cdot 0.20082 \\
&> 5.56, \\
P(100, 1) &< -2.4375 + 39.91 \cdot 0.20086 \\
&< 5.58
\end{aligned}
$$
이다.

**3의 증명.** 모형에 차익거래가 없을 조건은 [[binomial-parameters-and-log-price|이항 모형의 모수와 로그가격의 극한]]의 (1)이다. $u = u_n$, $R = R_n$으로 쓰면
$$
\hat p_n = \frac{R - u^{-1}}{u - u^{-1}} = \frac{uR - 1}{u^2 - 1}
$$
이다. (i) $n = 1$이면 보수는 오를 때 $S_0(u - 1)$, 내릴 때 $0$이므로
$$
\begin{aligned}
C_1 &= R^{-1}\hat p_1S_0(u - 1) \\
&= S_0\,\frac{u - R^{-1}}{u + 1}
\end{aligned}
$$
이다. (ii) $n = 2$이면 마지막 가격은 $S_0u^2$, $S_0$, $S_0u^{-2}$이고 보수는 첫째에서만 $0$이 아니므로
$$
\begin{aligned}
C_2 &= R^{-2}\hat p_2^{\,2}\,S_0(u^2 - 1) \\
&= S_0\,\frac{(u - R^{-1})^2}{u^2 - 1}
\end{aligned}
$$
이다.

(iii) $u_1 = e^{1/5} \ge 1 + \frac15 + \frac1{50} = 1.22$이고([[exponential-power-series|지수함수의 멱급수]]의 (3)) $R_1^{-1} = \epsilon \le 0.95125$이다. $\frac{u_1 - \epsilon}{u_1 + 1} = 1 - \frac{1 + \epsilon}{u_1 + 1} \ge 1 - \frac{1.95125}{2.22} > 0.121$이므로 $C_1 > 12.1$이다.

$u_2 = e^{y}$, $y = \frac{\sqrt2}{10}$이고 $0.1414 < y < 0.1415$이다. $e^y \ge 1 + y + \frac{y^2}{2} > 1.151$이고, 위의 어림에서 $e^{-y} \ge 1 - y + \frac{y^2}{2} - \frac{y^3}{6} > 1 - 0.1415 + 0.0099 - 0.0005 = 0.8679$이므로 $u_2 < 1.1523$이다. 또 $R_2^{-1} = e^{-1/40} \ge 0.975$이다. 따라서
$$
\begin{aligned}
C_2 &< 100 \cdot \frac{(1.1523 - 0.975)^2}{1.151^2 - 1} \\
&< 9.7
\end{aligned}
$$
이다. (2)와 합치면 부등식들이 나온다. $C_2 < C_1$인데 $C_n$은 $C_2$보다 큰 $C(100, 1)$로 수렴하므로 수열은 단조감소도 단조증가도 아니다.
:::

## 예시와 반례

:::example[시기의 수에 따른 값]
(2)의 수에서 이항 모형의 콜의 가격을 반올림해 적으면 다음과 같습니다. 증명에 쓰지 않는 계산값입니다.

| $n$ | $C_n$ | $n$ | $C_n$ |
|---|---|---|---|
| $1$ | $12.1623$ | $2$ | $9.5405$ |
| $3$ | $11.0439$ | $4$ | $9.9705$ |
| $5$ | $10.8059$ | $10$ | $10.2534$ |
| $11$ | $10.6112$ | $20$ | $10.3513$ |
| $21$ | $10.5344$ | $50$ | $10.4107$ |
| $51$ | $10.4850$ | $100$ | $10.4306$ |

극한은 반올림해 $10.4506$입니다. 이 표에서 홀수 $n$의 값은 모두 극한보다 크고 짝수 $n$의 값은 모두 작습니다. 표에 없는 $n$에 대해서는 말하지 않습니다.
:::

:::example[네 번째 자리까지의 어림]
(1)에서 $\frac{1}{\sqrt{2\pi}} \approx 0.398942$를 쓰면 $s = 100$, $\sigma = 0.2$, $t = 1$일 때 위쪽 어림은 약 $7.9788$, 아래쪽 어림은 약 $7.9655$입니다. 참값은 반올림해 $7.9656$으로 아래쪽에 훨씬 가깝습니다. 다음 항이 $\frac{x^5}{40}$으로 작기 때문입니다.
:::

:::counterexample[행사가격이 지금의 가격과 같기만 할 때]
(1)의 조건은 $K = s$가 아니라 $K = se^{rt}$입니다. (2)에서는 $K = s$이고 $r > 0$이며, 콜의 값은 $10.44$보다 크고 풋의 값은 $5.58$보다 작습니다. 두 값이 같지 않고, $\frac{s\sigma\sqrt t}{\sqrt{2\pi}} < 7.99$는 콜의 위쪽 어림이 되지 못합니다.
:::

## 확인 질문

:::check[(1)에서 남은 시간을 네 배로 하면 값은 네 배가 되는가?]
아닙니다. $\sqrt t$가 두 배가 되므로 위쪽 어림이 두 배가 됩니다. $\Phi$는 $0$ 이상에서 순오목이라 값 자체는 두 배보다 작습니다.
:::

:::check[두 시기의 모형에서 행사가격이 처음 가격과 같을 때 가운데 갈래는 왜 콜의 가격에 나오지 않는가?]
한 번 오르고 한 번 내리면 가격이 $S_0u_2u_2^{-1} = S_0 = K$로 돌아오고 보수가 $0$입니다. 그래서 두 번 오르는 갈래만 남습니다.
:::
