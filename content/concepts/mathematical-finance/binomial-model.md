---
title: 이항 모형
title_en: Binomial Model
aliases: [이항 나무, 콕스–로스–루빈스타인 모형, binomial tree, Cox–Ross–Rubinstein model, CRR model]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G42"]
level: undergrad
summary: 주식의 가격이 한 시기에 u 배나 d 배가 되고 현금이 R 배가 되는 N 시기의 시장을 정한다. 차익거래가 없는 것은 정확히 d < R < u 일 때이고, 그때 완비 시장이며 위험중립 확률은 걸음마다 독립으로 (R − d)/(u − d) 의 확률로 오르는 것 하나뿐이다. 이 확률에서 오른 횟수는 이항분포를 따른다.
requires: [multi-period-market, fundamental-theorem-multi-period, complete-multi-period-market, simple-walk-on-integers, weighted-reflection-principle, finite-martingale, conditional-expectation, independent-random-variables, binomial-distribution, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 5.1 Pricing in the Binomial Model (p.19–20), Proposition 13 (p.19), 식 (9), (10) (p.19); for_swap_fut-options.pdf, Theorem 1 (p.12)과 그 증명 (p.13)"
    checked: original
    note: "(1)이 Proposition 13 이다. 출처는 시기마다의 한 시기 모형에 자산가격 기본정리를 써서 오를 확률을 식 (10)으로 구하고, 그 값이 어느 마디에서나 같은 하나의 수이므로 차익거래가 없고 완비라고 적는다(p.20). 이 항목은 모든 시기의 시장의 마팅게일 조건을 역사마다 풀어 같은 식을 얻고, 그것으로 위험중립 확률이 하나뿐임과 걸음의 독립을 보인다. Theorem 1 은 한 시기일 때이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "3.2절 N-step binomial model, 식 (3.6) (p.49), p.50; 3.2.2절 (p.52–54); 3.3 Exercises, Exercise 3.1 (p.61); 4.1절, Definition 4.1.1 뒤의 설명 (p.67–68)"
    checked: original
    note: "출처의 1 + r 가 이 항목의 R 이다. 출처는 동전의 앞뒤로 된 열을 상태로 두고 0 < d < 1 + r < u 를 가정하며, 이 조건이 차익거래가 없음을 보장한다고 적는다(p.50). 현금의 처음 값은 B_0 이고 이 항목에서는 1 이다. 3.2.2절은 할인한 포트폴리오의 값이 마팅게일이라는 조건에서 오를 확률을 (1 + r − d)/(u − d) 로 얻는다. Exercise 3.1 은 1 + r 가 u 보다 크거나 d 보다 작은 한 시기의 모형에서 비용 없이 늘 이득을 내는 포트폴리오를 묻고, 4.1절은 d 보다 작은 경우의 차익거래를 적는다. (1)과 반례 '$R = d$이면 차익거래가 있다'와 같은 발상이며, 반례는 등호일 때이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/MultiPeriodFTAP.lean, noArbitrage_horizonSpot_iff (343–346줄), existsUnique_isEMM_horizonSpot (555–557줄), isCompleteMarket_horizonSpot (594–597줄)"
    checked: original
    note: "출처는 현금의 배율을 exp(r) 로 적고 동전을 독립으로 던지는 확률을 둔 여러 시기의 이항 모형에서, 차익거래가 없는 것이 d < exp(r) < u 와 같다는 것, 위험중립 확률이 독립인 동전 던지기 하나뿐이라는 것, 모든 청구권을 복제할 수 있다는 것을 증명한다. (1)과 (2)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유한 시장과 그 역사의 자료, 거래 전략, 차익거래, 다음 역사, 시각 $t$까지로 정해지는 함수 $Y$의 역사 $k$에서의 값 $Y(k)$는 [[multi-period-market|여러 시기의 유한 시장]]의 것이다. 위험중립 확률의 집합 $\mathcal{M}$은 [[fundamental-theorem-multi-period|여러 시기의 자산가격 기본정리]], 완비 시장은 [[complete-multi-period-market|여러 시기의 완비 시장]]의 것이다. 걸음의 열의 집합 $\mathsf{W}_N = \{1, -1\}^{\{1, \dots, N\}}$과 위치 $s_t(\omega) = \sum_{i=1}^{t} \omega(i)$는 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이다.

**이항 모형.** $N$은 자연수이고 $S_0$, $u$, $d$, $R$는 $S_0 > 0$, $0 < d < u$, $R > 0$인 실수이다. 다음으로 정한 $N$시기의 유한 시장을 **이항 모형**(binomial model)이라 한다.

- 상태의 집합은 $\Omega = \mathsf{W}_N$이다. 역사의 자료는 $Z_0 = 0$이고 $1 \le t \le N$에서 $Z_t(\omega) = \omega(t)$이다.
- 자산은 둘이다. 자산 $0$은 가격이 $S^0_t = R^t$인 **현금**이고, 자산 $1$은 가격이
  $$
  S_t(\omega) = S_0\,u^{(t + s_t(\omega))/2}\,d^{(t - s_t(\omega))/2}
  $$
  인 **주식**이다($0 \le t \le N$).

$\omega(1), \dots, \omega(t)$ 가운데 $1$의 개수가 $(t + s_t(\omega))/2$이고 $-1$의 개수가 $(t - s_t(\omega))/2$이므로, $S_t$는 시각 $t$까지로 정해진다. 또 $1 \le t \le N$일 때 $S_t(\omega)$는 $\omega(t) = 1$이면 $u\,S_{t-1}(\omega)$이고 $\omega(t) = -1$이면 $d\,S_{t-1}(\omega)$이다. $\omega(t) = 1$이면 $t$번째 시기에 주식이 오른다고 하고 $\omega(t) = -1$이면 내린다고 한다. $u > 1$이나 $d < 1$을 가정하지 않으므로 이것은 두 경우의 이름일 뿐이다.

$0 \le t < N$이고 $h$가 시각 $t$까지의 역사이면 $h$의 다음 역사는 둘이다. 다음 걸음이 $1$인 것을 $h^+$, $-1$인 것을 $h^-$로 쓴다.

다음이 성립한다.

1. (**차익거래가 없을 조건**) 이항 모형에 차익거래가 없는 것은 정확히 $d < R < u$일 때이다.

(2)–(4)에서는 $d < R < u$라 하고
$$
\hat{p} = \frac{R - d}{u - d}
$$
로 둔다. $0 < \hat{p} < 1$이고 $\hat{p}u + (1 - \hat{p})d = R$이다.

2. (**위험중립 확률**) 이항 모형은 완비 시장이고 $\mathcal{M}$의 원소는
   $$
   \begin{aligned}
   q(\omega) &= \hat{p}^{\,(N + s_N(\omega))/2} \\
   &\quad \cdot (1 - \hat{p})^{(N - s_N(\omega))/2}
   \end{aligned}
   $$
   하나뿐이다. $(\Omega, q)$는 [[weighted-reflection-principle|무게를 단 걷기의 반사 원리]]의 무게를 단 걷기로, 걸음의 수가 $N$이고 오른쪽으로 갈 확률이 $\hat{p}$인 것이다. 곧 $q$에서 $N$개의 걸음 $\omega(1), \dots, \omega(N)$은 서로 독립이고 각 걸음이 $1$일 확률은 $\hat{p}$이다.
3. (한 걸음의 조건부 기댓값) $0 \le t < N$이고 $Y : \Omega \to \mathbb{R}$가 시각 $t + 1$까지로 정해지면, 시각 $t$까지의 모든 역사 $h$에서
   $$
   \begin{aligned}
   &\mathbb{E}_q(Y \mid Z_{\le t} = h) \\
   &\quad = \hat{p}\,Y(h^+) + (1 - \hat{p})\,Y(h^-)
   \end{aligned}
   $$
   이다.
4. (가격의 분포) $0 \le t \le N$, $0 \le k \le t$인 정수 $t$, $k$에서
   $$
   \begin{aligned}
   &q\bigl(S_t = S_0u^kd^{t-k}\bigr) \\
   &\quad = C(t, k)\,\hat{p}^{\,k}(1 - \hat{p})^{t-k}
   \end{aligned}
   $$
   이다. $S_t$의 값은 이 $t + 1$개의 서로 다른 수뿐이다.
:::

:::english
The finite market, its history data, trading strategies, arbitrage, next histories, and the value $Y(k)$ at a history $k$ of a function $Y$ determined by time $t$ are those of the entry on multi-period finite markets. The set $\mathcal{M}$ of risk-neutral probabilities and complete markets are those of the corresponding entries. $\mathsf{W}_N = \{1, -1\}^{\{1, \dots, N\}}$ is the set of step sequences and $s_t(\omega) = \sum_{i=1}^{t} \omega(i)$ the position.

**Binomial model.** Let $N$ be a natural number and $S_0$, $u$, $d$, $R$ real numbers with $S_0 > 0$, $0 < d < u$, $R > 0$. The finite market with $N$ periods given by the following is called the **binomial model**.

- The set of states is $\Omega = \mathsf{W}_N$. The history data are $Z_0 = 0$ and $Z_t(\omega) = \omega(t)$ for $1 \le t \le N$.
- There are two assets. Asset $0$ is **cash**, with price $S^0_t = R^t$. Asset $1$ is the **stock**, with price
  $$
  S_t(\omega) = S_0\,u^{(t + s_t(\omega))/2}\,d^{(t - s_t(\omega))/2}
  $$
  for $0 \le t \le N$.

Among $\omega(1), \dots, \omega(t)$ the number of $1$'s is $(t + s_t(\omega))/2$ and the number of $-1$'s is $(t - s_t(\omega))/2$, so $S_t$ is determined by time $t$. For $1 \le t \le N$, $S_t(\omega)$ is $u\,S_{t-1}(\omega)$ if $\omega(t) = 1$ and $d\,S_{t-1}(\omega)$ if $\omega(t) = -1$. We say that the stock goes up in period $t$ if $\omega(t) = 1$ and down if $\omega(t) = -1$. Neither $u > 1$ nor $d < 1$ is assumed, so these are only names of the two cases.

If $0 \le t < N$ and $h$ is a history up to time $t$, then $h$ has two next histories. The one whose next step is $1$ is written $h^+$ and the one whose next step is $-1$ is written $h^-$.

The following hold.

1. (**No-arbitrage condition**) The binomial model has no arbitrage if and only if $d < R < u$.

In (2)–(4) we assume $d < R < u$ and put
$$
\hat{p} = \frac{R - d}{u - d}.
$$
Then $0 < \hat{p} < 1$ and $\hat{p}u + (1 - \hat{p})d = R$.

2. (**The risk-neutral probability**) The binomial model is complete, and the only element of $\mathcal{M}$ is
   $$
   \begin{aligned}
   q(\omega) &= \hat{p}^{\,(N + s_N(\omega))/2} \\
   &\quad \cdot (1 - \hat{p})^{(N - s_N(\omega))/2}.
   \end{aligned}
   $$
   $(\Omega, q)$ is the $N$-step weighted walk with probability $\hat{p}$ of a step to the right. That is, under $q$ the $N$ steps $\omega(1), \dots, \omega(N)$ are mutually independent and each is $1$ with probability $\hat{p}$.
3. (One-step conditional expectation) If $0 \le t < N$ and $Y : \Omega \to \mathbb{R}$ is determined by time $t + 1$, then for every history $h$ up to time $t$
   $$
   \begin{aligned}
   &\mathbb{E}_q(Y \mid Z_{\le t} = h) \\
   &\quad = \hat{p}\,Y(h^+) + (1 - \hat{p})\,Y(h^-).
   \end{aligned}
   $$
4. (Distribution of the price) For integers $0 \le t \le N$ and $0 \le k \le t$,
   $$
   \begin{aligned}
   &q\bigl(S_t = S_0u^kd^{t-k}\bigr) \\
   &\quad = C(t, k)\,\hat{p}^{\,k}(1 - \hat{p})^{t-k}.
   \end{aligned}
   $$
   The values of $S_t$ are exactly these $t + 1$ distinct numbers.
:::

## 직관

시기마다 주식에는 두 갈래의 길이 있습니다. 오르면 $u$배, 내리면 $d$배입니다. 현금은 어느 갈래에서나 $R$배입니다. $R$가 두 배율 사이에 있지 않으면 한쪽 자산이 다른 쪽보다 나쁠 때가 없으므로 둘을 바꾸는 것만으로 차익거래가 생깁니다.

$R$가 두 배율 사이에 있으면 $R$는 $u$와 $d$의 가중평균입니다. 그 무게가 $\hat{p}$와 $1 - \hat{p}$입니다. 이 무게는 지금까지의 역사와 주식의 가격에 따라 달라지지 않습니다. 그래서 위험중립 확률은 시기마다 같은 치우친 동전을 독립으로 던지는 것이 됩니다.

$\hat{p}$는 주식이 오를 가능성을 조사해서 얻은 수가 아닙니다. 모형은 상태의 확률을 말하지 않고, $\hat{p}$는 $u$, $d$, $R$만으로 정해집니다.

시기마다 오르내림이 두 가지이므로 상태는 $2^N$개이지만, 시각 $t$의 가격은 오른 횟수로 정해지므로 $t + 1$가지뿐입니다. 올랐다가 내린 것과 내렸다가 오른 것의 가격이 같기 때문입니다.

## 증명

:::idea
모든 상태에 양수를 주는 확률 $q$에서 할인가격이 마팅게일이라는 조건을 역사마다 적으면, 다음에 오를 조건부 확률에 관한 일차방정식 하나이다. 그 해는 $(R - d)/(u - d)$이다. 조건부 확률을 모두 곱하면 $q$가 정해진다.
:::

:::hint
$X_t = S_t/R^t$라 하고, 역사 $h$가 주어졌을 때 다음 걸음이 $1$일 조건부 확률을 $a$라 해 보세요. $X_{t+1}$의 조건부 기댓값은 $X_t$의 몇 배입니까?
:::

:::proof
주식의 할인가격을 $X_t = S_t/R^t$로 쓴다. $X_t > 0$이다. 자산 $0$의 할인가격은 상수 $1$이므로, $\Omega$ 위의 확률 질량 함수 $q$가 $\mathcal{M}$의 원소인 것은 정확히 $q > 0$이고 $X_0, \dots, X_N$이 $(\Omega, q)$ 위의 마팅게일일 때이다.

**걸음마다의 조건.** $q$를 $\Omega$ 위의 확률 질량 함수로 $q > 0$인 것이라 하자. $0 \le t < N$이고 $h$가 시각 $t$까지의 역사이면 사건 $\{Z_{\le t} = h\}$의 확률은 양수이다. 이 사건이 주어졌을 때 $\omega(t + 1) = 1$인 조건부 확률을 $a_h$로 쓰자. 이 사건 안에 $\omega(t + 1) = 1$인 상태와 $\omega(t + 1) = -1$인 상태가 모두 있으므로 $0 < a_h < 1$이다.

$Y$가 시각 $t + 1$까지로 정해지면, 이 사건의 상태 $\omega$에서 $Y(\omega)$는 $\omega(t + 1) = 1$이면 $Y(h^+)$이고 아니면 $Y(h^-)$이다. 따라서 [[conditional-expectation|조건부 기댓값]]의 (1)의 (iii)과 (3)에 의해
$$
\begin{aligned}
&\mathbb{E}_q(Y \mid Z_{\le t} = h) \\
&\quad = a_h\,Y(h^+) + (1 - a_h)\,Y(h^-)
\end{aligned}
$$
이다. 이것을 (A)라 하자. $Y = X_{t+1}$에서 $X_{t+1}(h^+) = (u/R)\,X_t(h)$이고 $X_{t+1}(h^-) = (d/R)\,X_t(h)$이므로
$$
\begin{aligned}
&\mathbb{E}_q(X_{t+1} \mid Z_{\le t} = h) \\
&\quad = \frac{a_hu + (1 - a_h)d}{R}\,X_t(h)
\end{aligned}
$$
이다. [[finite-martingale|유한 시각의 마팅게일]]의 (2)에 의해 $X_0, \dots, X_N$이 마팅게일인 것은 정확히 이 값이 모든 $t$와 $h$에서 $X_t(h)$일 때이고, $X_t(h) > 0$이므로 정확히 모든 $t$와 $h$에서
$$
a_h = \frac{R - d}{u - d}
$$
일 때이다. 이것을 (B)라 하자.

**(1)의 증명.** 차익거래가 없다고 하자. 여러 시기의 자산가격 기본정리의 (2)에 의해 $q \in \mathcal{M}$이 있다. $t = 0$과 $Z_0$의 값으로 된 역사 $h$에서 (B)와 $0 < a_h < 1$에 의해 $0 < (R - d)/(u - d) < 1$이므로 $d < R < u$이다.

거꾸로 $d < R < u$라 하자. $0 < \hat{p} < 1$이므로 $\Omega = \mathsf{W}_N$ 위에 무게를 단 걷기 $q = w_{N,\hat{p}}$가 있고 $q > 0$이다. 무게를 단 걷기의 반사 원리의 (1)의 (ii)에 의해 걸음들은 서로 독립이고 $1$일 확률이 $\hat{p}$이다. 유한 시각의 마팅게일의 (7)의 (i)을 $X_i = \omega(i)$인 확률변수와 $c = 0$, 사건 $\{Z_{\le t} = h\}$, $\varphi(1) = 1$이고 그 밖에서 $0$인 $\varphi$에 쓰면 $a_h = \hat{p}$이다. 따라서 (B)가 성립하여 $q \in \mathcal{M}$이고, 자산가격 기본정리의 (2)에 의해 차익거래가 없다.

**(2)의 증명.** $d < R < u$이면 방금 보인 대로 $w_{N,\hat{p}} \in \mathcal{M}$이다. $q \in \mathcal{M}$을 아무 원소라 하자. (B)에 의해 모든 $h$에서 $a_h = \hat{p}$이다. $0 \le t \le N$인 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 시각 $t$까지의 모든 역사 $h$에서 사건 $\{Z_{\le t} = h\}$의 확률이 $\hat{p}^{\,k}(1 - \hat{p})^{t-k}$임을 보인다. 여기서 $k$는 $h$의 걸음 가운데 $1$의 개수이다. $t = 0$이면 역사는 하나이고 확률은 $1$이다. $t$에서 참이면, $\{Z_{\le t+1} = h^+\}$의 확률은 $\{Z_{\le t} = h\}$의 확률에 $a_h = \hat{p}$를 곱한 것이고 $\{Z_{\le t+1} = h^-\}$의 확률은 $1 - \hat{p}$를 곱한 것이므로 $t + 1$에서도 참이다. $t = N$이면 역사 하나는 상태 하나이므로 $q = w_{N,\hat{p}}$이다.

서로 다른 상태는 마지막 역사가 다르고 $\mathcal{M}$의 원소가 하나뿐이므로, 여러 시기의 완비 시장의 (1)에 의해 완비 시장이다. 걸음의 독립은 무게를 단 걷기의 반사 원리의 (1)의 (ii)이다.

**(3)의 증명.** (2)의 $q$에서 $a_h = \hat{p}$이므로 (A)가 그 식이다.

**(4)의 증명.** $\omega(1), \dots, \omega(t)$ 가운데 $1$의 개수를 $U_t(\omega)$로 쓰면 $S_t = S_0u^{U_t}d^{t - U_t} = S_0d^t(u/d)^{U_t}$이다. $u/d > 1$이므로 $U_t$의 값이 다르면 $S_t$의 값도 다르다. 또 $U_t$는 $0, \dots, t$의 모든 값을 가진다. 따라서 $\{S_t = S_0u^kd^{t-k}\} = \{U_t = k\}$이다. $t = 0$이면 양변이 $1$이다. $t \ge 1$이면 $(\omega(i) + 1)/2$는 $q$에서 성공 확률이 $\hat{p}$인 베르누이 분포를 따르고, $1 \le i \le t$에서 서로 독립이며([[independent-random-variables|독립인 확률변수]]의 (4)) 합이 $U_t$이다. [[binomial-distribution|이항분포]]의 (4)에 의해 $U_t$는 시행 횟수가 $t$이고 성공 확률이 $\hat{p}$인 이항분포를 따른다.
:::

## 예시와 반례

:::example[$S_0 = 8$, $u = 2$, $d = \frac{1}{2}$, $R = \frac{5}{4}$, $N = 2$]
$\frac{1}{2} < \frac{5}{4} < 2$이므로 차익거래가 없고 $\hat{p} = \frac{5/4 - 1/2}{2 - 1/2} = \frac{1}{2}$입니다. 시각 $2$의 가격은 $32$, $8$, $2$이고 확률은 $\frac{1}{4}$, $\frac{1}{2}$, $\frac{1}{4}$입니다. 할인한 가격의 평균은 $\frac{16}{25}\bigl(\frac{32}{4} + \frac{8}{2} + \frac{2}{4}\bigr) = \frac{16}{25} \cdot \frac{25}{2} = 8$로 처음 가격입니다.
:::

:::example[두 배율이 모두 $1$보다 커도 된다]
$u = \frac{6}{5}$, $d = \frac{11}{10}$, $R = \frac{23}{20}$이면 $d < R < u$이고 $\hat{p} = \frac{1}{2}$입니다. 주식의 가격은 어느 상태에서나 커지지만 차익거래는 없습니다. 비교할 것은 $1$이 아니라 현금의 배율 $R$입니다.
:::

:::counterexample[$R = d$이면 차익거래가 있다]
시각 $0$에 현금을 $S_0$만큼 빌려 주식 하나를 사고 시각 $1$에 팝니다. 처음 비용은 $0$입니다. 시각 $1$에 갚을 돈은 $RS_0 = dS_0$이므로, 주식이 내리면 남는 것이 $0$이고 오르면 $(u - d)S_0 > 0$입니다. 남은 것을 현금으로 시각 $N$까지 가지고 있으면 차익거래입니다. $R = u$이면 반대로 주식을 공매도하고 그 돈을 현금으로 가지면 됩니다. 따라서 (1)의 두 부등호는 모두 등호 없이 적어야 합니다.
:::

:::remark[상태의 확률]
모형의 자료에는 상태의 확률이 없습니다. 상태마다 양수인 확률을 하나 더 정하더라도 차익거래의 정의와 위의 결론에는 들어가지 않습니다.
:::

## 확인 질문

:::check[$u = 2$, $d = \frac{1}{2}$, $R = 1$이면 $\hat{p}$는 얼마입니까? 주식이 오르고 내리는 것이 대등해 보이는데 왜 $\frac{1}{2}$이 아닙니까?]
$\hat{p} = \frac{1 - 1/2}{2 - 1/2} = \frac{1}{3}$입니다. 오를 때 늘어나는 양 $S_0$은 내릴 때 줄어드는 양 $\frac{S_0}{2}$의 두 배입니다. 평균이 처음 가격과 같으려면 내리는 쪽의 확률이 두 배여야 합니다.
:::

:::check[$N = 3$일 때 상태는 몇 개이고 시각 $3$의 가격은 몇 가지입니까?]
상태는 $2^3 = 8$개이고 가격은 $3 + 1 = 4$가지입니다.
:::
