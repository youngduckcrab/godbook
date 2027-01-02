---
title: 블랙–숄스 식의 민감도
title_en: Sensitivities of the Black–Scholes Formula
aliases: [그릭스, 델타, 감마, 베가, Greeks, delta, gamma, vega, 옵션의 민감도]
kind: theorem
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 블랙–숄스의 식 C 와 P 를 지금의 가격, 남은 시간, 행사가격, 이율, 변동성으로 편미분한 식을 구한다. 밀도함수에 관한 등식 하나로 대부분의 항이 지워지고, 편도함수의 부호에서 C 와 P 의 증가와 감소, 볼록이 나온다.
requires: [pricing-in-the-binomial-model, black-scholes-formula, standard-normal-density, standard-normal-cumulative-function, partial-derivative, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, convexity-by-derivatives, convex-function, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 6.4 (p.107–108), Chapter 7, Sections 7.1–7.3, 7.7 (p.116–117, 121), Exercise 7.1 (p.122)"
    checked: original
    note: "출처는 델타, 감마, 세타, 베가를 포트폴리오의 값의 편도함수로 정의하고 콜의 값을 적으며, 계산 과정은 적지 않는다. Exercise 7.1 이 이율이 0 일 때의 델타, 감마, 베가를 직접 계산하게 한다. 이 항목은 t 를 만기까지 남은 시간으로 쓰므로 출처의 세타(시각에 대한 편도함수)는 여기의 t 에 대한 편도함수의 부호를 바꾼 것이다. 출처는 이 수들을 그리스 글자로 쓰고, 이 항목은 편도함수의 기호만 쓴다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "BlackScholes.pdf, Section 2, 식 (18) (p.5–6); Section 3 The Greeks (p.6–9)"
    checked: original
    note: "배당이 있는 식으로 콜의 델타, 감마, 베가, 세타를 적고, 콜과 풋의 감마와 베가가 같다는 것을 패리티에서 얻는다. 식 (18)은 행사가격에 대한 둘째 편도함수를 주식 가격의 밀도함수와 잇는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/BlackScholes/PDE.lean, bs_identity (73행), hasDerivAt_bsCallFormula_S (344행), hasDerivAt_deriv_bsCallFormula_S (394행), hasDerivAt_bsCallFormula_tau (405행), hasDerivAt_bsCallFormula_sigma (491행), hasDerivAt_bsCallFormula_r (527행); PriceGreeks.lean, hasDerivAt_bsCallPrice_K (151행), hasDerivAt_bsPutPrice_K (166행), hasDerivAt_deriv_bsCallPrice_K (174행), hasDerivAt_deriv_bsPutPrice_K (185행); PutGreeks.lean (48–132행); GreekSigns.lean (97–225행)"
    checked: original
    note: "bs_identity 가 (1)이고, 나머지가 (2)와 (3)의 편도함수이다. GreekSigns.lean 은 (4)의 증가와 감소에 해당하는 부호를 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$d_1$, $d_2$, $C$, $P$는 [[black-scholes-formula|블랙–숄스 공식]]의 것이다. 곧 $s$, $t$, $K$, $\sigma$는 양의 실수, $r$는 실수이고, $s$는 지금의 가격, $t$는 만기까지 남은 시간, $K$는 행사가격, $r$는 이율, $\sigma$는 변동성이며, $d_1$, $d_2$, $C$, $P$는 이 다섯 수의 함수이다. $\varphi$와 $\Phi$는 [[standard-normal-density|표준정규 밀도함수]]와 [[standard-normal-cumulative-function|표준정규 누적함수]]이다.

이 항목에서 $\partial_s$, $\partial_t$, $\partial_K$, $\partial_r$, $\partial_\sigma$는 그 문자에 대한 [[partial-derivative|편도함수]]이다. 곧 나머지 네 수를 고정하고 그 문자만의 함수로 보아 미분한 것이다. $\partial_s^2$은 $\partial_s$를 두 번 한 것이고 $\partial_K^2$도 같다.

**민감도.** $C$나 $P$의 이런 편도함수를 그 식의 **민감도**(sensitivity)라 한다. $\partial_s$를 **델타**, $\partial_s^2$을 **감마**, $\partial_\sigma$를 **베가**라 부른다. 이 이름의 감마는 감마함수와, 델타는 크로네커 델타와 아무 관계가 없다.

다음이 성립한다.

1. (밀도함수의 등식) $s\,\varphi(d_1) = Ke^{-rt}\varphi(d_2)$이다.
2. (**콜의 민감도**) 다음 편도함수가 모두 있다.
   $$
   \begin{aligned}
   \partial_s C &= \Phi(d_1), \\
   \partial_s^2 C &= \frac{\varphi(d_1)}{s\sigma\sqrt t}, \\
   \partial_\sigma C &= s\sqrt t\,\varphi(d_1), \\
   \partial_t C &= \frac{s\sigma\varphi(d_1)}{2\sqrt t} + rKe^{-rt}\Phi(d_2), \\
   \partial_r C &= Kte^{-rt}\Phi(d_2), \\
   \partial_K C &= -e^{-rt}\Phi(d_2), \\
   \partial_K^2 C &= \frac{e^{-rt}\varphi(d_2)}{K\sigma\sqrt t}
   \end{aligned}
   $$
3. (풋의 민감도) $\partial_s^2 P = \partial_s^2 C$, $\partial_\sigma P = \partial_\sigma C$, $\partial_K^2 P = \partial_K^2 C$이고
   $$
   \begin{aligned}
   \partial_s P &= -\Phi(-d_1), \\
   \partial_t P &= \frac{s\sigma\varphi(d_1)}{2\sqrt t} - rKe^{-rt}\Phi(-d_2), \\
   \partial_r P &= -Kte^{-rt}\Phi(-d_2), \\
   \partial_K P &= e^{-rt}\Phi(-d_2)
   \end{aligned}
   $$
   이다.
4. (증가, 감소, 볼록) 나머지 네 수를 고정하고 한 문자만의 함수로 보면 다음과 같다.
   - (i) $C$는 $s$, $\sigma$, $r$에 대하여 순증가이고 $K$에 대하여 순감소이다. $r \ge 0$이면 $t$에 대하여 순증가이다.
   - (ii) $P$는 $\sigma$, $K$에 대하여 순증가이고 $s$, $r$에 대하여 순감소이다. $r \le 0$이면 $t$에 대하여 순증가이다.
   - (iii) $C$와 $P$는 $s$에 대하여 순볼록이고 $K$에 대해서도 순볼록이다.
:::

:::english
$d_1$, $d_2$, $C$, $P$ are as in the entry on the Black–Scholes formula. That is, $s$, $t$, $K$, $\sigma$ are positive real numbers and $r$ is a real number; $s$ is the current price, $t$ the time remaining to maturity, $K$ the strike price, $r$ the interest rate, $\sigma$ the volatility, and $d_1$, $d_2$, $C$, $P$ are functions of these five numbers. $\varphi$ and $\Phi$ are the standard normal density function and the standard normal cumulative function.

In this entry $\partial_s$, $\partial_t$, $\partial_K$, $\partial_r$, $\partial_\sigma$ are the partial derivatives in the respective letters: the other four numbers are fixed and the function is differentiated as a function of that letter alone. $\partial_s^2$ is $\partial_s$ applied twice, and likewise $\partial_K^2$.

**Sensitivities.** Such a partial derivative of $C$ or $P$ is called a **sensitivity** of the formula. $\partial_s$ is called the **delta**, $\partial_s^2$ the **gamma**, and $\partial_\sigma$ the **vega**. These names have nothing to do with the gamma function or the Kronecker delta.

The following hold.

1. (An identity for the density) $s\,\varphi(d_1) = Ke^{-rt}\varphi(d_2)$.
2. (**Sensitivities of the call**) All of the following partial derivatives exist.
   $$
   \begin{aligned}
   \partial_s C &= \Phi(d_1), \\
   \partial_s^2 C &= \frac{\varphi(d_1)}{s\sigma\sqrt t}, \\
   \partial_\sigma C &= s\sqrt t\,\varphi(d_1), \\
   \partial_t C &= \frac{s\sigma\varphi(d_1)}{2\sqrt t} + rKe^{-rt}\Phi(d_2), \\
   \partial_r C &= Kte^{-rt}\Phi(d_2), \\
   \partial_K C &= -e^{-rt}\Phi(d_2), \\
   \partial_K^2 C &= \frac{e^{-rt}\varphi(d_2)}{K\sigma\sqrt t}
   \end{aligned}
   $$
3. (Sensitivities of the put) $\partial_s^2 P = \partial_s^2 C$, $\partial_\sigma P = \partial_\sigma C$, $\partial_K^2 P = \partial_K^2 C$, and
   $$
   \begin{aligned}
   \partial_s P &= -\Phi(-d_1), \\
   \partial_t P &= \frac{s\sigma\varphi(d_1)}{2\sqrt t} - rKe^{-rt}\Phi(-d_2), \\
   \partial_r P &= -Kte^{-rt}\Phi(-d_2), \\
   \partial_K P &= e^{-rt}\Phi(-d_2).
   \end{aligned}
   $$
4. (Increase, decrease, convexity) Fix four of the numbers and regard $C$ and $P$ as functions of the remaining letter.
   - (i) $C$ is strictly increasing in $s$, $\sigma$, and $r$, and strictly decreasing in $K$. If $r \ge 0$, it is strictly increasing in $t$.
   - (ii) $P$ is strictly increasing in $\sigma$ and $K$, and strictly decreasing in $s$ and $r$. If $r \le 0$, it is strictly increasing in $t$.
   - (iii) $C$ and $P$ are strictly convex in $s$, and strictly convex in $K$.
:::

## 직관

$C = s\Phi(d_1) - Ke^{-rt}\Phi(d_2)$에서 $s$는 앞에 곱해진 곳뿐 아니라 $d_1$과 $d_2$ 안에도 들어 있습니다. 그래서 $s$로 미분하면 항이 셋 나올 것 같지만, 안쪽을 미분한 두 항이 (1) 때문에 서로 지워지고 $\Phi(d_1)$만 남습니다. 다른 문자로 미분해도 같은 일이 일어납니다. 남는 것은 겉에 보이는 $s$와 $Ke^{-rt}$를 미분한 것, 그리고 두 수의 차 $d_1 - d_2 = \sigma\sqrt t$를 미분한 것뿐입니다. $\sigma$와 $t$만 이 차를 바꿉니다.

감마와 베가가 양수라는 것은 $C$의 그래프로 읽을 수 있습니다. $C$를 $s$의 함수로 그리면 아래로 볼록한 곡선이고, $\sigma$가 커지면 곡선 전체가 위로 올라갑니다. 콜과 풋은 $s$에 대한 일차식만큼 다르므로 두 번 미분한 것이 같습니다.

델타라는 이름은 [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 (2)에서 갖는 주식의 양 $\frac{v_{t+1}(us) - v_{t+1}(ds)}{us - ds}$와 이어집니다. 그 수는 가격이 두 갈래로 움직일 때 옵션의 값이 변한 비율이고, $\partial_s C$는 같은 비율의 극한 꼴입니다. 이 항목은 식의 미분만 다루고, 이 보유량으로 연속시간에 거래하는 일은 정의하지 않습니다.

## 증명

:::idea
어느 문자로 미분하든 곱의 미분법으로 네 항을 얻고, (1)로 밀도함수가 든 두 항을 묶습니다.
:::

:::hint
$d_1^2 - d_2^2 = (d_1 - d_2)(d_1 + d_2)$를 $s$, $t$, $K$, $r$로 쓰면 $\sigma$가 사라집니다.
:::

:::proof
**1의 증명.** $d_2 = d_1 - \sigma\sqrt t$이므로 [[laws-of-logarithm|로그의 성질]]과 함께
$$
\begin{aligned}
d_1^2 - d_2^2 &= \sigma\sqrt t\,(2d_1 - \sigma\sqrt t) \\
&= 2\Bigl(\ln\frac sK + \Bigl(r + \frac{\sigma^2}{2}\Bigr)t\Bigr) - \sigma^2t \\
&= 2\Bigl(\ln\frac sK + rt\Bigr)
\end{aligned}
$$
이다. 따라서 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]에 의해
$$
\frac{\varphi(d_2)}{\varphi(d_1)} = \exp\Bigl(\frac{d_1^2 - d_2^2}{2}\Bigr) = \frac sK\,e^{rt}
$$
이고, 양변에 $Ke^{-rt}\varphi(d_1)$을 곱하면 된다.

**2의 증명.** $x$를 다섯 문자 가운데 하나라 하자. 나머지를 고정하면 $s$, $Ke^{-rt}$, $\sigma\sqrt t$, $d_1$, $d_2$는 모두 $x$의 미분가능한 함수이다. $\Phi' = \varphi$([[standard-normal-cumulative-function|표준정규 누적함수]]의 (4))와 [[derivative-rules|미분의 사칙 연산]], [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
\partial_x C &= (\partial_x s)\,\Phi(d_1) - \partial_x(Ke^{-rt})\,\Phi(d_2) \\
&\quad + s\varphi(d_1)\,\partial_x d_1 \\
&\quad - Ke^{-rt}\varphi(d_2)\,\partial_x d_2
\end{aligned}
$$
이다. 여기서 $\partial_x s$는 $x$가 $s$이면 $1$, 아니면 $0$이다. (1)에 의해 아래 두 줄은 $s\varphi(d_1)\,\partial_x(d_1 - d_2) = s\varphi(d_1)\,\partial_x(\sigma\sqrt t)$이므로
$$
\begin{aligned}
\partial_x C &= (\partial_x s)\,\Phi(d_1) \\
&\quad - \partial_x(Ke^{-rt})\,\Phi(d_2) \\
&\quad + s\varphi(d_1)\,\partial_x(\sigma\sqrt t)
\end{aligned}
$$
이다. $x$에 $s$, $\sigma$, $t$, $r$, $K$를 넣으면 일계 편도함수의 식을 얻는다. $x = t$일 때는 $\partial_t(Ke^{-rt}) = -rKe^{-rt}$와 $\partial_t(\sigma\sqrt t) = \frac{\sigma}{2\sqrt t}$를 썼다.

$\partial_s d_1 = \frac{1}{s\sigma\sqrt t}$이므로 $\partial_s^2 C = \varphi(d_1)\,\partial_s d_1$은 진술의 값이다. $\partial_K d_2 = -\frac{1}{K\sigma\sqrt t}$이므로 $\partial_K^2 C = -e^{-rt}\varphi(d_2)\,\partial_K d_2$도 진술의 값이다.

**3의 증명.** [[black-scholes-formula|블랙–숄스 공식]]의 (1)에 의해 $P = C - s + Ke^{-rt}$이다. $s$, $\sigma$, $t$, $r$, $K$로 미분하고 $\Phi(x) - 1 = -\Phi(-x)$([[standard-normal-cumulative-function|표준정규 누적함수]]의 (3))를 쓴다. 예를 들어 $\partial_s P = \Phi(d_1) - 1 = -\Phi(-d_1)$이고 $\partial_K P = -e^{-rt}\Phi(d_2) + e^{-rt} = e^{-rt}\Phi(-d_2)$이다. $-s + Ke^{-rt}$는 $\sigma$에 무관하고 $s$와 $K$ 각각의 일차식이므로 나머지 세 등식도 나온다.

**4의 증명.** $\varphi$와 $\Phi$의 값은 모두 양수이다([[standard-normal-density|표준정규 밀도함수]]의 (1), [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)). 그래서 (2)와 (3)의 식에서 부호가 정해지고 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 (i)과 (ii)가 나온다. $\partial_t C$는 $r \ge 0$이면 양수와 $0$ 이상인 수의 합이고, $\partial_t P$는 $r \le 0$이면 그렇다. (iii)은 이계 편도함수가 양수이므로 [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에서 나온다.
:::

## 예시와 반례

:::example[다섯 수를 정해 계산하기]
$s = K = 100$, $t = 1$, $r = 0.05$, $\sigma = 0.2$이면 $d_1 = 0.35$, $d_2 = 0.15$입니다. 반올림한 값으로 $\Phi(d_1) \approx 0.6368$, $\varphi(d_1) \approx 0.3752$입니다. 따라서 콜의 델타는 약 $0.6368$, 풋의 델타는 약 $-0.3632$이고, 감마는 약 $\frac{0.3752}{20} \approx 0.0188$, 베가는 약 $37.52$입니다. $\sigma$를 $0.2$에서 $0.21$로 바꿀 때 $C$의 변화는 대략 $37.52 \times 0.01 \approx 0.375$입니다.
:::

:::example[두 겉보기 항으로 다시 쓰기]
(2)에 의해 $C = s\,\partial_s C + K\,\partial_K C$입니다. $s$와 $K$를 함께 $\lambda > 0$배 하면 $C$도 $\lambda$배가 된다는 사실과 맞습니다. 화폐의 단위를 바꾸어도 식의 꼴이 그대로라는 뜻입니다.
:::

:::counterexample[이율이 양수일 때 남은 시간과 풋]
(4)의 (ii)의 조건 $r \le 0$은 뺄 수 없습니다. $r > 0$이면 $0 < \Phi(-d_2) < 1$이고 $s\Phi(-d_1) > 0$이므로 $P(s, t) < Ke^{-rt}$입니다. $s = K = 100$, $r = 0.05$, $\sigma = 0.2$일 때 $P(100, 1) \approx 5.57$이지만 $P(100, 100) < 100e^{-5} < 0.7$입니다. 남은 시간이 길어졌는데 값이 작아졌으므로 $t$에 대하여 증가가 아닙니다.
:::

## 확인 질문

:::check[콜의 델타와 풋의 델타의 차는 왜 언제나 1인가?]
$C - P = s - Ke^{-rt}$를 $s$로 미분하면 $1$이기 때문입니다. 식으로도 $\Phi(d_1) + \Phi(-d_1) = 1$입니다.
:::

:::check[출처에서 흔히 "세타"라 부르는 시각에 대한 편도함수는 이 항목의 무엇인가?]
만기의 시각을 정해 두고 시각이 흐르면 남은 시간 $t$가 같은 만큼 줄어듭니다. 그래서 시각에 대한 편도함수는 $-\partial_t C$입니다. $r \ge 0$이면 콜에서 이 수는 음수입니다.
:::
