---
title: 블랙–숄스 공식
title_en: The Black–Scholes Formula
aliases: [블랙–숄스 식, 블랙 숄스 공식, Black–Scholes formula, 유럽형 옵션의 극한 가격]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60F05"]
level: undergrad
summary: 시기를 잘게 나눈 이항 모형에서 콜과 풋의 차익거래 없는 가격이 수렴하고, 그 극한이 표준정규 누적함수로 쓴 블랙–숄스의 식과 같음을 증명한다. 콜의 가격을 두 확률로 나누어 적으면 각 확률의 극한이 바로 나온다.
requires: [binomial-parameters-and-log-price, binomial-model, pricing-in-the-binomial-model, weighted-reflection-principle, standard-normal-cumulative-function, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, real-power, square-root-exists, limit-of-sequence, limit-of-sum-and-product, absolute-value, properties-of-probability]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 6.4, 식 (6.18)–(6.20) (p.107)"
    checked: original
    note: "출처는 연속시간의 모형에서 편미분방정식의 해로 두 식을 얻는다. 출처의 T − t 를 여기서는 남은 시간 하나로 쓴다. 이 항목은 이항 모형의 가격의 극한으로 얻는다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "BlackScholes.pdf, 식 (9) (p.2)"
    checked: original
    note: "출처도 편미분방정식의 해로 콜의 식을 적고, 풋의 식은 패리티에서 나온다고 말한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/CRRCharFun.lean, binomialPrice_put_tendsto_bs (467행), binomialPrice_call_tendsto_bs (497행); CRRClosedForm.lean, binomialPrice_put_tendsto_bs_closed (109행), binomialPrice_call_tendsto_bs_closed (126행); CRRDigital.lean, binomialPrice_cash_or_nothing_tendsto_bs (96행)"
    checked: original
    note: "출처도 이항 모형의 가격의 극한으로 두 식을 얻는다. 467행과 497행은 극한을 적분으로 적고, 109행과 126행이 Φ 로 적은 (2)의 꼴이다. 96행은 (3)의 첫째 극한이다. 출처는 분포의 수렴을 유계인 풋의 보수에 쓰고 콜은 패리티로 얻으며, 이 항목은 가격을 두 확률로 나누어 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]이고 $\ln$은 [[natural-logarithm|자연로그]]이다. $a^+ = \max\{a, 0\}$이다([[absolute-value|절댓값]]의 $\max$).

**블랙–숄스의 식.** $s$, $t$, $K$, $\sigma$가 양의 실수이고 $r$가 실수일 때
$$
\begin{aligned}
d_1 &= \frac{\ln(s/K) + (r + \sigma^2/2)\,t}{\sigma\sqrt t}, \\
d_2 &= d_1 - \sigma\sqrt t
\end{aligned}
$$
로 두고
$$
\begin{aligned}
C(s, t) &= s\,\Phi(d_1) - Ke^{-rt}\,\Phi(d_2), \\
P(s, t) &= Ke^{-rt}\,\Phi(-d_2) - s\,\Phi(-d_1)
\end{aligned}
$$
로 정한다. 이 네 수는 $s$, $t$, $K$, $r$, $\sigma$의 함수이고, $K$, $r$, $\sigma$를 정해 두었을 때 $C(s, t)$, $P(s, t)$로 쓴다. $s$는 지금의 가격, $t$는 **만기까지 남은 시간**, $K$는 행사가격, $r$는 연속이율, $\sigma$는 변동성으로 읽는다. $C$와 $P$를 콜과 풋의 **블랙–숄스의 식**(Black–Scholes formula)이라 한다.

다음이 성립한다.

1. (두 식의 차) $C(s, t) - P(s, t) = s - Ke^{-rt}$이다. 또
   $$
   d_2 = \frac{\ln(s/K) + (r - \sigma^2/2)\,t}{\sigma\sqrt t}
   $$
   이다.

(2)와 (3)에서 $S_0$, $T$는 양의 실수이고, $n$은 $n > r^2T/\sigma^2$인 자연수이며, $n$시기의 [[binomial-model|이항 모형]]은 [[binomial-parameters-and-log-price|이항 모형의 모수와 로그가격의 극한]]의 $u_n$, $u_n^{-1}$, $R_n$과 처음 가격 $S_0$으로 정한 것이다. 이 모형에는 차익거래가 없다. 시각 $n$의 주식 가격을 $S_n$으로 쓴다.

2. (**블랙–숄스 공식**) 행사가격이 $K$이고 만기가 시각 $n$인 유럽형 콜과 풋, 곧 보수가 $(S_n - K)^+$와 $(K - S_n)^+$인 청구권의 시각 $0$의 차익거래 없는 가격을 $C_n$과 $P_n$이라 하자. $n$이 커질 때
   $$
   \begin{aligned}
   C_n &\to C(S_0, T), \\
   P_n &\to P(S_0, T)
   \end{aligned}
   $$
   이다.
3. (두 조각) 보수가 "$S_n > K$이면 $1$, 아니면 $0$"인 청구권의 시각 $0$의 가격은 $e^{-rT}\Phi(d_2)$로 수렴하고, 보수가 "$S_n > K$이면 $S_n$, 아니면 $0$"인 청구권의 시각 $0$의 가격은 $S_0\Phi(d_1)$로 수렴한다. 여기서 $d_1$, $d_2$는 $s = S_0$, $t = T$일 때의 것이다. $S_n > K$를 $S_n \ge K$로 바꾸어도 극한은 같다.
:::

:::english
$\Phi$ is the standard normal cumulative function and $\ln$ is the natural logarithm. We put $a^+ = \max\{a, 0\}$ (with $\max$ as in the entry on absolute value).

**The Black–Scholes formula.** For positive real numbers $s$, $t$, $K$, $\sigma$ and a real number $r$ put
$$
\begin{aligned}
d_1 &= \frac{\ln(s/K) + (r + \sigma^2/2)\,t}{\sigma\sqrt t}, \\
d_2 &= d_1 - \sigma\sqrt t
\end{aligned}
$$
and define
$$
\begin{aligned}
C(s, t) &= s\,\Phi(d_1) - Ke^{-rt}\,\Phi(d_2), \\
P(s, t) &= Ke^{-rt}\,\Phi(-d_2) - s\,\Phi(-d_1).
\end{aligned}
$$
These four numbers are functions of $s$, $t$, $K$, $r$, $\sigma$; when $K$, $r$, $\sigma$ are fixed we write $C(s, t)$ and $P(s, t)$. We read $s$ as the current price, $t$ as the **time remaining to maturity**, $K$ as the strike price, $r$ as the continuously compounded rate, and $\sigma$ as the volatility. $C$ and $P$ are called the **Black–Scholes formula** for the call and the put.

The following hold.

1. (The difference of the two) $C(s, t) - P(s, t) = s - Ke^{-rt}$. Moreover
   $$
   d_2 = \frac{\ln(s/K) + (r - \sigma^2/2)\,t}{\sigma\sqrt t}.
   $$

In (2) and (3), $S_0$ and $T$ are positive real numbers, $n$ is a natural number with $n > r^2T/\sigma^2$, and the binomial model with $n$ periods is the one given by $u_n$, $u_n^{-1}$, $R_n$ of the entry on binomial parameters and the limit of the log-price and the initial price $S_0$. This model has no arbitrage. We write $S_n$ for the stock price at time $n$.

2. (**The Black–Scholes formula**) Let $C_n$ and $P_n$ be the arbitrage-free prices at time $0$ of the European call and put with strike price $K$ and maturity at time $n$, that is, of the claims with payoffs $(S_n - K)^+$ and $(K - S_n)^+$. As $n$ grows,
   $$
   \begin{aligned}
   C_n &\to C(S_0, T), \\
   P_n &\to P(S_0, T).
   \end{aligned}
   $$
3. (Two pieces) The time-$0$ price of the claim paying $1$ if $S_n > K$ and $0$ otherwise converges to $e^{-rT}\Phi(d_2)$, and the time-$0$ price of the claim paying $S_n$ if $S_n > K$ and $0$ otherwise converges to $S_0\Phi(d_1)$. Here $d_1$, $d_2$ are those for $s = S_0$, $t = T$. The limits are the same if $S_n > K$ is replaced by $S_n \ge K$.
:::

## 직관

콜을 가진 사람은 만기에 가격이 $K$보다 높으면 주식을 받고 $K$를 냅니다. 그래서 콜의 보수는 "높을 때만 주식을 받는 계약"에서 "높을 때만 $K$를 받는 계약"을 뺀 것입니다. 식의 두 항이 이 두 계약의 값이고, (3)이 그것을 따로 적은 것입니다.

두 계약에 나오는 $\Phi(d_2)$와 $\Phi(d_1)$은 둘 다 "만기의 가격이 $K$보다 높다"는 사건의 확률의 극한입니다. 다만 확률을 재는 자가 다릅니다. $\Phi(d_2)$는 이자를 붙인 돈을 기준으로 한 위험중립 확률 $\hat p_n$에서 나오고, $\Phi(d_1)$은 주식을 기준으로 한 확률 $\tilde p_n$에서 나옵니다. 중심이 $\sigma^2T$만큼 다르고, 그 차이를 $\sigma\sqrt T$로 나눈 것이 $d_1 - d_2 = \sigma\sqrt T$입니다. 둘 다 실제로 가격이 오를 확률이 아닙니다. 모형에 그런 확률은 들어 있지 않습니다.

이 정리는 이산 모형의 가격의 극한을 말합니다. 연속시간의 시장을 정의하지 않으므로, $C$와 $P$가 그런 시장의 가격이라고 말하지 않습니다.

## 증명

:::idea
이항 모형의 콜의 가격은 이미 두 확률의 일차결합으로 쓰여 있습니다. 사건 $S_n > K$를 로그로 옮기고 로그가격의 극한을 두 번 씁니다.
:::

:::hint
$S_n > K$는 $X_n > \ln(K/S_0)$과 같습니다. 여사건의 확률을 쓰고 $1 - \Phi(x) = \Phi(-x)$로 정리하세요.
:::

:::proof
**1의 증명.** $\Phi(-x) = 1 - \Phi(x)$([[standard-normal-cumulative-function|표준정규 누적함수]]의 (3))이므로
$$
\begin{aligned}
P(s, t) &= Ke^{-rt}\bigl(1 - \Phi(d_2)\bigr) \\
&\quad - s\bigl(1 - \Phi(d_1)\bigr) \\
&= C(s, t) - s + Ke^{-rt}
\end{aligned}
$$
이다. $\sigma\sqrt t = \frac{\sigma^2t}{\sigma\sqrt t}$이므로 $d_2$의 식이 나온다.

**3의 증명.** [[binomial-parameters-and-log-price|이항 모형의 모수와 로그가격의 극한]]의 (1)에 의해 모형에 차익거래가 없고 위험중립 확률은 $\hat p_n$으로 정해진다. 그 (4)에서처럼 $S_n = S_0e^{X_n}$으로 쓰고 $x = \ln(K/S_0)$으로 두면 $S_n > K$는 $X_n > x$와 같다. 오른쪽으로 갈 확률이 $\hat p_n$, $\tilde p_n$인 $n$걸음의 [[weighted-reflection-principle|무게를 단 걷기]]의 확률을 각각 $\hat P_n$, $\tilde P_n$으로 쓰자. 그 항목의 (3)과 (4)에 의해
$$
\begin{aligned}
&\hat P_n(S_n > K) = 1 - \hat P_n(X_n \le x) \\
&\quad \to 1 - \Phi\Bigl(\frac{x - (r - \sigma^2/2)T}{\sigma\sqrt T}\Bigr) \\
&\quad = 1 - \Phi(-d_2) = \Phi(d_2)
\end{aligned}
$$
이고, 같은 방법으로 $\tilde P_n(S_n > K) \to 1 - \Phi(-d_1) = \Phi(d_1)$이다. 여기서 $-x = \ln(S_0/K)$이고 (1)의 $d_2$의 식과 $d_1$의 정의를 썼다. $S_n \ge K$이면 $\hat P_n(X_n \le x)$ 대신 $\hat P_n(X_n < x)$를 쓰며 극한은 같다.

[[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 (4)의 (i)에 의해 첫째 청구권의 가격은 $R_n^{-n}\,\hat P_n(S_n > K)$이고, $R_n^{-n} = e^{-rT}$이므로 $e^{-rT}\Phi(d_2)$로 수렴한다. 그 (4)의 (ii)에 의해 둘째 청구권의 가격은 $S_0\tilde P_n(S_n > K)$이므로 $S_0\Phi(d_1)$로 수렴한다. $S_n \ge K$일 때도 가격은 같은 꼴이다. 좌표 가운데 $1$이 $k$개인 $\omega$마다
$$
\begin{aligned}
&R_n^{-n}\,S_0u_n^ku_n^{-(n-k)}\,\hat p_n^{\,k}(1 - \hat p_n)^{n-k} \\
&\quad = S_0\,\tilde p_n^{\,k}(1 - \tilde p_n)^{n-k}
\end{aligned}
$$
이기 때문이다($\tilde p_n = \hat p_nu_n/R_n$이고 $1 - \tilde p_n = (1 - \hat p_n)u_n^{-1}/R_n$이다).

**2의 증명.** 모든 실수 $z$에서 $(z - K)^+$는 "$z > K$이면 $z$, 아니면 $0$"에서 "$z > K$이면 $K$, 아니면 $0$"을 뺀 것이다. 가격은 위험중립 확률에서의 할인한 기댓값이므로 보수에 대하여 선형이고, (3)에 의해
$$
\begin{aligned}
C_n &\to S_0\Phi(d_1) - Ke^{-rT}\Phi(d_2) \\
&= C(S_0, T)
\end{aligned}
$$
이다. [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 (4)의 (iii)에 의해 $C_n - P_n = S_0 - KR_n^{-n}$이므로 $P_n = C_n - S_0 + Ke^{-rT}$이다. (1)에 의해 이것은 $P(S_0, T)$로 수렴한다.
:::

## 예시와 반례

:::example[이율이 0 이고 행사가격이 지금의 가격과 같을 때]
$r = 0$, $K = s$이면 $d_1 = \frac{\sigma\sqrt t}{2} = -d_2$이므로 $C(s, t) = P(s, t) = s\bigl(2\Phi(\tfrac{\sigma\sqrt t}{2}) - 1\bigr)$입니다. 값은 $s$에 비례하고 $\sigma$와 $t$는 $\sigma\sqrt t$라는 묶음으로만 들어갑니다. 변동성을 두 배로 하는 것과 남은 시간을 네 배로 하는 것이 같은 값을 줍니다.
:::

:::example[두 시기에서의 어림]
$S_0 = K = 100$, $T = 1$, $r = 0.05$, $\sigma = 0.2$이면 반올림한 값으로 $C(100, 1) \approx 10.4506$, $P(100, 1) \approx 5.5735$입니다. 이항 모형의 콜의 가격은 $n = 1$에서 약 $12.1623$, $n = 2$에서 약 $9.5405$, $n = 100$에서 약 $10.4306$, $n = 1000$에서 약 $10.4486$입니다. 정리는 극한만 말하고, 어느 $n$에서 얼마나 가까운지는 말하지 않습니다.
:::

:::counterexample[다른 확률로 평균하기]
이항 모형의 좌표에 위험중립 확률이 아닌 확률 $p_n$을 주고 보수를 평균해 할인하면 차익거래 없는 가격이 나오지 않을 수 있습니다. $r = 0$이고 $p_n = \frac12$이면 $S_n$의 기댓값은 $S_0\bigl(\frac{u_n + u_n^{-1}}{2}\bigr)^n > S_0$입니다. 보수가 $S_n$ 자신인 청구권의 가격은 $S_0$이므로, 이 평균은 그 가격이 아닙니다.
:::

## 확인 질문

:::check[지금의 가격이 행사가격을 이율로 할인한 것과 같으면 콜과 풋의 값은 어떤 관계인가?]
$s = Ke^{-rt}$이면 (1)에 의해 $C(s, t) = P(s, t)$입니다. 이때 $\ln(s/K) = -rt$이므로 $d_1 = \frac{\sigma\sqrt t}{2}$, $d_2 = -\frac{\sigma\sqrt t}{2}$입니다.
:::

:::check[주가가 오르는 경향이 크다는 정보는 식의 어디에 들어가는가?]
들어가지 않습니다. 식에 들어가는 것은 $s$, $t$, $K$, $r$, $\sigma$뿐이고, 이항 모형의 가격도 오르내리는 비율과 이율로만 정해집니다. 경향에 대한 정보가 지금의 가격 $s$를 바꾼다면 $s$를 통해서만 식에 영향을 줍니다.
:::
