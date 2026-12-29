---
written_by: Claude
status: reviewed
sources:
  - ref: guney-theory-of-statistics
    loc: "Exercise 4.3 (p.33) — 문제 '지수표본의 최솟값에 표본의 크기를 곱하기'의 1과 겹친다(지수표본의 최솟값이 비율이 n 배인 지수분포를 따른다는 것). 출처는 이어서 순서통계량의 간격들의 분포를 구하고, 이 문제는 최솟값의 n 배를 표본평균과 견준다"
  - ref: guney-theory-of-statistics
    loc: "Corollary 17.14 (p.142) — 문제 '다음 관측이 들어갈 구간'과 발상이 겹친다(다음 관측의 구간). 출처는 선형회귀에서 다루고, 이 문제는 정규표본 하나에서 증명한다"
added: 2026-12-29
---

:::exercise[독립인 두 정규 통계량의 비교]
$U$ 위의 밀도 $p$는 연속이고 모든 값이 양수이며, $X, Y : U \to \mathbb{R}$는 밀도의 뜻으로 독립이고 $X$는 $N(1, 4)$를, $Y$는 $N(-2, 1)$을 따른다고 하자.

1. $2X - 3Y$가 따르는 분포를 구하고, $P(2X - 3Y > 13)$을 $\Phi$로 나타내어라.
2. $P(X < Y)$를 $\Phi$로 나타내어라.
3. $\mathbb{E}\bigl((2X - 3Y)^2\bigr)$을 구하여라.
:::

:::solution
$p$가 연속이고 값이 모두 양수이므로 [[normal-distribution|정규분포]]의 (4)의 되돌림 조건은 저절로 성립한다.

1. 정규분포의 (4)에 의해 $2X - 3Y$는 평균이 $2 \cdot 1 - 3 \cdot (-2) = 8$, 분산이 $4 \cdot 4 + 9 \cdot 1 = 25$인 정규분포 $N(8, 25)$를 따른다. 정규분포의 (2)에 의해
   $$
   \begin{aligned}
   &P(2X - 3Y > 13) \\
   &\quad = 1 - \Phi\Bigl(\frac{13 - 8}{5}\Bigr) \\
   &\quad = 1 - \Phi(1)
   \end{aligned}
   $$
   이다.

2. $X - Y$는 $N(3, 5)$를 따른다. 밀도를 가지는 통계량이 한 값과 같을 확률은 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (i)에 의해 $0$이므로
   $$
   \begin{aligned}
   P(X < Y) &= P(X - Y \le 0) \\
   &= \Phi\Bigl(-\frac{3}{\sqrt{5}}\Bigr)
   \end{aligned}
   $$
   이다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 이것은 $1 - \Phi(3/\sqrt5)$와 같다.

3. [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (3)의 (i)에 의해 분산에 기댓값의 제곱을 더하면 $25 + 8^2 = 89$이다.
:::

:::exercise[정규 통계량의 지수함수]
$\mu$는 실수, $\sigma$는 양의 실수이고 $T : U \to \mathbb{R}$가 $N(\mu, \sigma^2)$를 따른다고 하자.

1. 모든 실수 $s$에서 $\mathbb{E}(e^{sT}) = e^{\mu s + \sigma^2s^2/2}$임을 보여라.
2. $S = e^T$의 기댓값과 분산을 구하여라.
3. $P(S \le c) = \tfrac12$인 $c > 0$를 구하고, $c < \mathbb{E}(S)$임을 확인하여라.
:::

:::solution
1. $e^{st}$는 $t$의 연속함수이므로 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (2)에 의해 $\mathbb{E}(e^{sT}) = \int_{\mathbb{R}} e^{st}\varphi_{\mu,\sigma^2}(t)\,dt$이다. $m = \mu + s\sigma^2$으로 두고 제곱을 완성하면
   $$
   \begin{aligned}
   &st - \frac{(t - \mu)^2}{2\sigma^2} \\
   &\quad = -\frac{(t - m)^2}{2\sigma^2} + \mu s + \frac{\sigma^2s^2}{2}
   \end{aligned}
   $$
   이다. 따라서 적분할 함수는 $e^{\mu s + \sigma^2s^2/2}\,\varphi_{m,\sigma^2}(t)$이고, [[normal-distribution|정규분포]]의 (1)에 의해 $\varphi_{m,\sigma^2}$의 적분은 $1$이다.

2. 1에 $s = 1$을 넣으면 $\mathbb{E}(S) = e^{\mu + \sigma^2/2}$이고, $S^2 = e^{2T}$이므로 $s = 2$를 넣으면 $\mathbb{E}(S^2) = e^{2\mu + 2\sigma^2} < \infty$이다. 따라서 $S$의 분산이 있고
   $$
   \begin{aligned}
   \operatorname{Var}(S) &= e^{2\mu + 2\sigma^2} - e^{2\mu + \sigma^2} \\
   &= e^{2\mu + \sigma^2}\bigl(e^{\sigma^2} - 1\bigr)
   \end{aligned}
   $$
   이다.

3. $c > 0$이면 $\{S \le c\} = \{T \le \ln c\}$이므로 정규분포의 (2)에 의해 $P(S \le c) = \Phi\bigl((\ln c - \mu)/\sigma\bigr)$이다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3), (4)에 의해 $\Phi$는 순증가이고 $\Phi(0) = \tfrac12$이므로 구하는 값은 $c = e^\mu$ 하나이다. $\sigma > 0$이므로 $e^\mu < e^{\mu + \sigma^2/2} = \mathbb{E}(S)$이다.
:::

:::exercise[지수표본의 최솟값에 표본의 크기를 곱하기]
$\lambda > 0$이고 $X_1, \dots, X_n$을 지수밀도 $\gamma_{1,\lambda}$에서 뽑은 크기 $n$인 표본이라 하자. $M_n$을 $X_1, \dots, X_n$ 가운데 가장 작은 값이라 하고 $T_n = nM_n$으로 둔다.

1. $M_n$은 $\gamma_{1,n\lambda}$를, $T_n$은 $\gamma_{1,\lambda}$를 밀도로 가짐을 보여라.
2. $T_n$과 표본평균 $\overline{X}_n$의 기댓값과 분산을 견주어라.
3. $\bigl|T_n - \tfrac1\lambda\bigr| \ge \tfrac{1}{2\lambda}$일 확률을 구하고, $\overline{X}_n$에 대한 같은 확률은 $n$이 커질 때 $0$으로 수렴함을 보여라.
:::

:::solution
1. $M_n$은 $(0, \infty)^n$에서 $(0, \infty)$로 가는 연속함수이다. $c > 0$이라 하자. $M_n > c$인 것은 정확히 모든 $i$에서 $X_i > c$일 때이고, $M_n \ge c$인 것은 정확히 모든 $i$에서 $X_i \ge c$일 때이다. [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (5)의 (ii)에 의해 $\{X_i > c\}$와 $\{X_i \ge c\}$는 사건이므로, 그 교집합의 여집합인 $\{M_n \le c\}$와 $\{M_n < c\}$도 사건이다. $\chi_{\{X_1 > c\}}, \dots, \chi_{\{X_n > c\}}$에 밀도의 뜻으로 독립인 통계량의 (4)의 (i)을 쓰고 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (5)를 쓰면
   $$
   P(M_n > c) = \bigl(e^{-\lambda c}\bigr)^n = e^{-n\lambda c}
   $$
   이다. 감마밀도의 (5)에 의해 $(0, \infty)$의 점 가운데 $c$ 이하인 것 전체의 $\gamma_{1,n\lambda}$에 관한 확률도 $1 - e^{-n\lambda c}$이므로, [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (ii)에 의해 $\gamma_{1,n\lambda}$는 $M_n$의 밀도이다. 감마밀도의 (5)의 척도에 관한 말에 의해 $nM_n$의 밀도는 $\gamma_{1,n\lambda/n} = \gamma_{1,\lambda}$이다.

2. 감마밀도의 (4)에 의해 $\mathbb{E}(T_n) = 1/\lambda$, $\operatorname{Var}(T_n) = 1/\lambda^2$이다. 표본평균은 밀도의 뜻으로 독립인 통계량의 (6)의 (i)에 의해 $\mathbb{E}(\overline{X}_n) = 1/\lambda$, $\operatorname{Var}(\overline{X}_n) = 1/(n\lambda^2)$이다. 기댓값은 같지만 $T_n$의 분산은 $n$이 커져도 줄지 않는다.

3. $T_n$의 밀도가 $\gamma_{1,\lambda}$이고 한 값과 같을 확률은 $0$이므로
   $$
   \begin{aligned}
   &P\Bigl(\Bigl|T_n - \frac1\lambda\Bigr| \ge \frac{1}{2\lambda}\Bigr) \\
   &\quad = P\Bigl(T_n \le \frac{1}{2\lambda}\Bigr) \\
   &\qquad + P\Bigl(T_n \ge \frac{3}{2\lambda}\Bigr) \\
   &\quad = 1 - e^{-1/2} + e^{-3/2}
   \end{aligned}
   $$
   이다. 이 값은 $n$과 $\lambda$에 따르지 않는 양수이고 약 $0.617$이다. 표본평균에서는 밀도의 뜻으로 독립인 통계량의 (6)의 (iii)에 의해 같은 확률이 $\tfrac{1}{n\lambda^2} \cdot 4\lambda^2 = \tfrac4n$ 이하이므로 $0$으로 수렴한다.
:::

:::exercise[표본분산의 역수의 기댓값]
$n \ge 2$이고 $V_n$을 정규밀도 $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $n$인 표본의 표본분산이라 하자. $V_n = 0$인 점들을 뺀 곳에서 $1/V_n$을 생각한다.

1. $n \ge 4$이면 $\mathbb{E}(1/V_n) = \dfrac{n - 1}{(n - 3)\sigma^2}$임을 보여라.
2. $n = 2$이거나 $n = 3$이면 $\mathbb{E}(1/V_n) = \infty$임을 보여라.
3. $n \ge 4$일 때 모든 $\mu$와 $\sigma$에서 $\mathbb{E}(c/V_n) = 1/\sigma^2$이 되는 상수 $c$를 구하여라.
:::

:::solution
[[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (2)에 의해 $V_n = 0$인 점들은 뺄 수 있는 집합을 이루고, 그 밖에서 $V_n$은 $a = \tfrac{n-1}{2}$, $\lambda = \tfrac{n-1}{2\sigma^2}$인 감마밀도 $\gamma_{a,\lambda}$를 밀도로 가진다.

1. $n \ge 4$이면 $a \ge \tfrac32 > 1$이므로 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (4)에 의해
   $$
   \begin{aligned}
   \mathbb{E}\Bigl(\frac{1}{V_n}\Bigr) &= \frac{\lambda}{a - 1} \\
   &= \frac{n-1}{2\sigma^2} \cdot \frac{2}{n-3} \\
   &= \frac{n-1}{(n-3)\sigma^2}
   \end{aligned}
   $$
   이다.

2. $n = 2$이면 $a = \tfrac12$, $n = 3$이면 $a = 1$이다. $a \le 1$이므로 감마밀도의 (4)에 의해 기댓값은 $\infty$이다.

3. 1에 의해 $\mathbb{E}(c/V_n) = \tfrac{c(n-1)}{(n-3)\sigma^2}$이므로 $c = \tfrac{n-3}{n-1}$이다. $\mathbb{E}(V_n) = \sigma^2$이지만 $\mathbb{E}(1/V_n)$은 $1/\sigma^2$보다 크다.
:::

:::exercise[다음 관측이 들어갈 구간]
$n \ge 2$이고 $X_1, \dots, X_{n+1}$을 정규밀도 $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $n + 1$인 표본이라 하자. $\overline{X}_n$과 $V_n$은 앞의 $n$개로 만든 표본평균과 표본분산이고, $N$은 $V_n = 0$인 점 전체의 집합이다. $0 < \alpha < 1$이다.

1. $N$이 $\mathbb{R}^{n+1}$에서 뺄 수 있는 집합이고, $\mathbb{R}^{n+1} - N$ 위에서 $\overline{X}_n$, $V_n$, $X_{n+1}$이 밀도의 뜻으로 독립임을 보여라.
2. $\mathbb{R}^{n+1} - N$ 위에서
   $$
   \frac{X_{n+1} - \overline{X}_n}{\sqrt{V_n(1 + 1/n)}}
   $$
   이 $t_{n-1}$을 따름을 보여라.
3. $X_{n+1}$이 양 끝이 $\overline{X}_n \pm t_{n-1,\alpha/2}\sqrt{V_n(1 + 1/n)}$인 구간에 속할 확률을 구하여라. 이 구간의 길이는 같은 $n$개의 관측으로 만든 $\mu$의 정확한 신뢰구간의 길이의 몇 배인가?
:::

:::solution
1. $N_0$을 $\mathbb{R}^n$에서 표본분산이 $0$인 점 전체의 집합이라 하면 $N = N_0 \frown \mathbb{R}$이다. [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (2)에 의해 $N_0$은 $\mathbb{R}^n$에서 뺄 수 있는 집합이고, [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (1)의 (iii)에 의해 $N$은 $\mathbb{R}^{n+1}$에서 뺄 수 있는 집합이며 $\mathbb{R}^{n+1} - N = (\mathbb{R}^n - N_0) \frown \mathbb{R}$이다. 이 위의 밀도는 $\varphi_{\mu,\sigma^2}^{(n)}$을 $\mathbb{R}^n - N_0$으로 제한한 것과 $\varphi_{\mu,\sigma^2}$의 곱밀도이므로, [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (5)의 (i)에 의해 $(X_1, \dots, X_n)$과 $X_{n+1}$은 독립이다.

   정규표본의 표본평균과 표본분산의 (3)에 의해 $\mathbb{R}^n - N_0$ 위에서 $(\overline{X}_n, V_n)$은 $\overline{X}_n$의 밀도 $q$와 $V_n$의 밀도 $r$의 곱밀도 $q \otimes r$를 밀도로 가진다. 밀도의 뜻으로 독립인 통계량의 (3)의 (ii)에 의해 $(\overline{X}_n, V_n)$과 $X_{n+1}$은 독립이고, 따라서 $(\overline{X}_n, V_n, X_{n+1})$은 $q \otimes r \otimes \varphi_{\mu,\sigma^2}$를 밀도로 가진다. 이것이 세 통계량이 독립이라는 뜻이다.

2. $\tau = \sigma\sqrt{1 + 1/n}$이라 하고
   $$
   \begin{aligned}
   Z &= \frac{X_{n+1} - \overline{X}_n}{\tau}, \\
   W &= \frac{(n-1)V_n}{\sigma^2}
   \end{aligned}
   $$
   로 두자. $\overline{X}_n$은 $N(\mu, \sigma^2/n)$을 따르고 $X_{n+1}$과 독립이다. 표본의 밀도는 연속이고 값이 모두 양수이므로 [[normal-distribution|정규분포]]의 (4)에 의해 $X_{n+1} - \overline{X}_n$은 $N(0, \sigma^2 + \sigma^2/n)$, 곧 $N(0, \tau^2)$를 따르고, $Z$는 $N(0, 1)$을 따른다. $W$는 $\chi^2_{n-1}$을 따른다. 1과 밀도의 뜻으로 독립인 통계량의 (2)의 (iii), (3)의 (i)에 의해 $(X_{n+1}, \overline{X}_n)$과 $V_n$은 독립이고, (3)의 (ii)에 의해 그 함수인 $Z$와 $W$도 독립이다. [[student-t-and-f-distributions|t분포와 F분포]]의 (2)에 의해
   $$
   \frac{Z}{\sqrt{W/(n-1)}} = \frac{X_{n+1} - \overline{X}_n}{\sqrt{V_n(1 + 1/n)}}
   $$
   은 $t_{n-1}$을 따른다.

3. $X_{n+1}$이 그 구간에 속하는 것은 $N$ 밖에서는 정확히 2의 통계량의 절댓값이 $t_{n-1,\alpha/2}$ 이하일 때이다. [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 (2)의 (i)에 의해 그 확률은 $1 - \alpha$이고, [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (8)의 (i)에 의해 $N$을 넣어도 확률은 같다.

   $\mu$의 신뢰구간은 분위수와 정확한 신뢰구간의 (4)의 (ii)에 의해 양 끝이 $\overline{X}_n \pm t_{n-1,\alpha/2}\sqrt{V_n/n}$이다. $V_n(1 + 1/n) = (n + 1)V_n/n$이므로 길이는 $\sqrt{n+1}$배이다. $n$이 커지면 $\mu$의 구간은 좁아지지만, 다음 관측의 구간은 관측 하나의 흩어짐이 남으므로 그만큼 좁아지지 않는다.
:::

:::exercise[두 정규표본의 분산의 비]
$m, n \ge 2$이고, $X_1, \dots, X_m, Y_1, \dots, Y_n$은 $\mathbb{R}^{m+n}$의 좌표이며 밀도의 뜻으로 독립이고 $X_i$는 모두 $N(\mu, \sigma^2)$를, $Y_j$는 모두 $N(\nu, \tau^2)$를 따른다고 하자. $V$는 $X_i$들의, $W$는 $Y_j$들의 표본분산이고, $V = 0$이거나 $W = 0$인 점들을 뺀 곳에서 생각한다.

1. $R = \dfrac{V/\sigma^2}{W/\tau^2}$가 $F_{m-1,n-1}$을 따름을 보여라.
2. $m = n = 3$이면 모든 $x > 0$에서 $P(R \le x) = \dfrac{x}{1 + x}$이고, $F_{2,2,\alpha} = \dfrac{1 - \alpha}{\alpha}$임을 보여라($0 < \alpha < 1$).
3. $m = n = 3$일 때, 확률 $\tfrac{9}{10}$으로 $\sigma^2/\tau^2$을 담는 구간을 $V/W$의 상수배를 양 끝으로 하여 만들어라.
:::

:::solution
1. 앞의 $m$개의 좌표의 묶음과 뒤의 $n$개의 좌표의 묶음은 독립이고, 표본의 밀도는 두 곱밀도의 곱이다. $V = 0$인 점들과 $W = 0$인 점들은 [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (2)와 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (1)의 (iii)에 의해 뺄 수 있는 집합이고, 그 합집합도 그렇다. 이것을 뺀 곳은 $\mathbb{R}^m$의 열린집합과 $\mathbb{R}^n$의 열린집합을 이어 붙인 것이고 밀도는 여전히 곱밀도이다. 정규표본의 (2)에 의해 $V_1 = (m-1)V/\sigma^2$은 $\chi^2_{m-1}$을, $V_2 = (n-1)W/\tau^2$은 $\chi^2_{n-1}$을 따르고, [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (3)의 (ii)에 의해 둘은 독립이다. 밀도가 연속이고 값이 모두 양수이므로 [[student-t-and-f-distributions|t분포와 F분포]]의 (3)에 의해
   $$
   \frac{V_1/(m-1)}{V_2/(n-1)} = R
   $$
   는 $F_{m-1,n-1}$을 따른다.

2. $\operatorname{Beta}(1, 1) = 1$이므로 $F_{2,2}$의 밀도는 $f_{2,2}(x) = (1 + x)^{-2}$이다. $x/(1 + x)$의 도함수가 $(1 + x)^{-2}$이고 $x$가 $0$으로 갈 때 $x/(1 + x)$는 $0$으로 수렴하므로 $P(R \le x) = x/(1 + x)$이다. $P(R > x) = 1/(1 + x) = \alpha$를 풀면 $x = (1 - \alpha)/\alpha$이다.

3. $\alpha = \tfrac{1}{10}$이라 하자. 2에 의해
   $$
   \begin{aligned}
   F_{2,2,\alpha/2} &= \frac{19/20}{1/20} = 19, \\
   F_{2,2,1-\alpha/2} &= \frac{1/20}{19/20} = \frac{1}{19}
   \end{aligned}
   $$
   이고, [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 (1)의 (ii)에 의해 $\tfrac{1}{19} \le R \le 19$일 확률은 $\tfrac{9}{10}$이다. $R = \tfrac{V}{W} \cdot \tfrac{\tau^2}{\sigma^2}$이므로 이 부등식은
   $$
   \frac{1}{19} \cdot \frac{V}{W} \le \frac{\sigma^2}{\tau^2} \le 19 \cdot \frac{V}{W}
   $$
   와 같은 말이다. 관측이 세 개씩뿐이면 구간의 양 끝의 비가 $361$이나 된다.
:::

:::exercise[독립이라는 가정을 빼면]
$\varphi$는 표준정규 밀도함수이다.

1. $\mathbb{R}$ 위의 밀도 $\varphi$에 관해 $X(x) = x$, $Y(x) = -x$라 하자. $X$와 $Y$는 모두 $N(0, 1)$을 따르지만 $X + Y$는 어떤 정규분포도 따르지 않음을 보여라.
2. $\mathbb{R} - \{0\}$ 위의 밀도 $\varphi|_{\mathbb{R} - \{0\}}$에 관해 $Z(x) = x$, $V(x) = x^2$이라 하자. $Z$는 $N(0, 1)$을, $V$는 $\chi^2_1$을 따르지만 $Z/\sqrt{V/1}$은 $t_1$을 따르지 않음을 보여라.
3. 1과 2에서, [[normal-distribution|정규분포]]의 (4)와 [[student-t-and-f-distributions|t분포와 F분포]]의 (2)의 가정 가운데 성립하지 않는 것은 무엇인가?
:::

:::solution
1. $X$는 $N(0, 1)$을 따르고, 정규분포의 (2)에 의해 $-X = Y$도 $N(0, 1)$을 따른다. $X + Y$는 값이 $0$인 상수함수이다. $X + Y$가 밀도를 가진다면 [[density-of-a-statistic|연속인 통계량의 밀도]]의 (7)의 (i)에 의해 $P(X + Y = 0) = 0$이어야 하는데, 이 확률은 $1$이다. 따라서 $X + Y$는 밀도를 가지지 않고 어떤 정규분포도 따르지 않는다.

2. 한 점은 뺄 수 있는 집합이므로 통계량의 밀도의 (8)의 (i)에 의해 $Z$는 $N(0, 1)$을 따른다. [[chi-squared-distribution|카이제곱분포]]의 (3)을 $k = 1$에 쓰면 $V$는 $\chi^2_1$을 따른다. 그런데 $Z/\sqrt{V} = x/|x|$는 $x > 0$에서 $1$, $x < 0$에서 $-1$이다. 이 함수는 $\mathbb{R} - \{0\}$에서 연속이고 값 $1$을 가질 확률이 $1 - \Phi(0) = \tfrac12$이므로, 1에서처럼 밀도를 가지지 않는다. 따라서 $t_1$을 따르지 않는다.

3. 두 경우 모두 밀도 $\varphi$는 연속이고 값이 모두 양수이다. 1에서 $(X, Y)$가 독립이었다면 $(X, Y)$가 밀도를 가지므로 정규분포의 (4)의 되돌림 조건도 성립하고, $X + Y$는 $N(0, 2)$를 따라야 한다. 2에서도 $Z$와 $V$가 독립이었다면 t분포와 F분포의 (2)에 의해 비가 $t_1$을 따라야 한다. 따라서 성립하지 않는 것은 밀도의 뜻으로 독립이라는 가정이다. 두 통계량이 각각 따르는 분포만으로는 합이나 비의 분포가 정해지지 않는다.
:::
