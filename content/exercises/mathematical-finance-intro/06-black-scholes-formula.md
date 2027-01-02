---
written_by: Claude
status: reviewed
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/BlackScholes/American/PremiumStrict.lean, bsPutFormula_lt_intrinsic_of_deep_in_the_money (90행) — 문제 '바로 행사할 때의 보수보다 작은 풋의 값'의 1과 같은 부등식"
  - ref: haugh-foundations-of-financial-engineering
    loc: "BlackScholes.pdf, Section 3 The Greeks, p.9 — 문제 '베가가 가장 큰 곳'과 같은 발상(이율이 0 일 때 베가가 행사가격 근처에서 가장 큰 까닭을 묻는다)"
added: 2027-01-02
---

:::exercise[네 시기의 모형과 극한]
$S_0 = 8$, $K = 20$, $T = 4$, $\sigma = \ln 2$, $r = \ln\frac54$라 하고, $n$시기의 이항 모형을 [[binomial-parameters-and-log-price|이항 모형의 모수와 로그가격의 극한]]의 $u_n$, $u_n^{-1}$, $R_n$으로 정하자. 시각 $n$의 주식 가격을 $S_n$으로 쓴다.

1. $n = 4$일 때, 보수가 $(S_4 - 20)^+$인 청구권과 "$S_4 > 20$이면 $1$, 아니면 $0$"인 청구권의 시각 $0$의 가격을 구하라.
2. $n$이 커질 때 1의 두 청구권의 가격의 극한을 $\Phi$로 나타내라.
3. 보수가 "$8 < S_n \le 20$이면 $1$, 아니면 $0$"인 청구권의 가격은 $n = 4$일 때 $0$이지만, $n$이 커질 때의 극한은 양수임을 보여라.
:::

:::solution
**1.** $\eta_4 = 1$이므로 $u_4 = 2$, $R_4 = \frac54$이고 $\hat p_4 = \frac{5/4 - 1/2}{3/2} = \frac12$이다. $S_4$의 값은 $128$, $32$, $8$, $2$, $\frac12$이고 위험중립 확률은 차례로 $\frac{1}{16}$, $\frac{4}{16}$, $\frac{6}{16}$, $\frac{4}{16}$, $\frac{1}{16}$이다. $20$보다 큰 값은 $128$과 $32$뿐이다. [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 (3)에 의해 가격은 차례로
$$
\begin{aligned}
\Bigl(\frac45\Bigr)^4 \cdot \frac{108 + 4 \cdot 12}{16} &= \frac{2496}{625}, \\
\Bigl(\frac45\Bigr)^4 \cdot \frac{1 + 4}{16} &= \frac{16}{125}
\end{aligned}
$$
이다.

**2.** $0 < r < \sigma$이고 $T = 4$이므로 $n \ge 4$이면 $n > r^2T/\sigma^2$이다. [[black-scholes-formula|블랙–숄스 공식]]의 (1)의 식에 $s = 8$, $t = 4$를 넣으면 $\sigma\sqrt t = 2\ln 2$이고
$$
\begin{aligned}
\ln\frac{8}{20} + 4\ln\frac54 &= \ln\Bigl(\frac25 \cdot \frac{625}{256}\Bigr) \\
&= \ln\frac{125}{128}
\end{aligned}
$$
이므로
$$
\begin{aligned}
d_2 &= \frac{\ln(125/128)}{2\ln 2} - \ln 2, \\
d_1 &= \frac{\ln(125/128)}{2\ln 2} + \ln 2
\end{aligned}
$$
이다. $e^{-rT} = \bigl(\frac45\bigr)^4 = \frac{256}{625}$이다. 블랙–숄스 공식의 (2)와 (3)에 의해 콜의 가격은 $8\,\Phi(d_1) - \frac{1024}{125}\,\Phi(d_2)$로, 둘째 청구권의 가격은 $\frac{256}{625}\,\Phi(d_2)$로 수렴한다.

**3.** $n = 4$이면 $8 < S_4 \le 20$인 값이 없으므로 보수가 늘 $0$이고 가격도 $0$이다.

이 보수는 "$S_n > 8$이면 $1$"인 보수에서 "$S_n > 20$이면 $1$"인 보수를 뺀 것이고, 가격은 기댓값을 할인한 것이므로 가격도 그렇게 뺀 것이다. 행사가격을 $8$로 바꾼 $d_2$를 $d_2'$이라 하면
$$
d_2' - d_2 = \frac{\ln(20/8)}{2\ln 2} > 0
$$
이다. 블랙–숄스 공식의 (3)과 [[limit-of-sum-and-product|극한의 합과 곱]]의 (2)에 의해 극한은 $\frac{256}{625}\bigl(\Phi(d_2') - \Phi(d_2)\bigr)$이다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)에 의해 $\Phi$는 순증가이므로 이 수는 양수이다.
:::

:::exercise[지금의 가격과 행사가격의 자리 바꾸기]
$s$, $t$, $K$, $\sigma$는 양의 실수, $r$는 실수이다. 블랙–숄스의 식을 행사가격까지 적어 $C(s, t; K)$, $P(s, t; K)$로 쓰자. $r$와 $\sigma$는 고정한다.

1. $P(s, t; K) = C(Ke^{-rt}, t; se^{rt})$임을 보여라.
2. $\lambda > 0$이면 $C(\lambda s, t; \lambda K) = \lambda C(s, t; K)$임을 보여라.
3. $r = 0$이면 $P(s, t; K) = \frac Ks\,C\bigl(s, t; \frac{s^2}{K}\bigr)$임을 보여라.
:::

:::solution
**1.** $s' = Ke^{-rt}$, $K' = se^{rt}$이라 하고 이것으로 만든 [[black-scholes-formula|블랙–숄스 공식]]의 두 수를 $d_1'$, $d_2'$이라 하자. [[laws-of-logarithm|로그의 법칙]]의 (1)과 (2)에 의해 $\ln(s'/K') = -\ln(s/K) - 2rt$이므로
$$
\begin{aligned}
d_1' &= \frac{-\ln(s/K) - rt + \sigma^2t/2}{\sigma\sqrt t} \\
&= -d_2
\end{aligned}
$$
이다. 여기서 블랙–숄스 공식의 (1)의 $d_2$의 식을 썼다. 또 $d_2' = d_1' - \sigma\sqrt t = -d_2 - \sigma\sqrt t = -d_1$이다. $K'e^{-rt} = s$이므로
$$
\begin{aligned}
&C(s', t; K') \\
&\quad = s'\Phi(d_1') - K'e^{-rt}\Phi(d_2') \\
&\quad = Ke^{-rt}\Phi(-d_2) - s\,\Phi(-d_1)
\end{aligned}
$$
이고, 이것은 $P(s, t; K)$의 정의이다.

**2.** $\ln\frac{\lambda s}{\lambda K} = \ln\frac sK$이므로 $d_1$과 $d_2$는 바뀌지 않는다. $C$의 식에서 $s$와 $K$가 모두 $\lambda$배가 되므로 값도 $\lambda$배가 된다.

**3.** 1에 $r = 0$을 넣으면 $P(s, t; K) = C(K, t; s)$이다. 2를 $\lambda = \frac Ks$와 행사가격 $\frac{s^2}{K}$에 쓰면 $\frac Ks \cdot s = K$이고 $\frac Ks \cdot \frac{s^2}{K} = s$이므로 $C(K, t; s) = \frac Ks\,C\bigl(s, t; \frac{s^2}{K}\bigr)$이다.
:::

:::exercise[베가가 가장 큰 곳]
$t$, $\sigma$는 양의 실수, $r$는 실수로 고정한다. 베가는 [[black-scholes-sensitivities|블랙–숄스 식의 민감도]]의 $\partial_\sigma C$이다.

1. $s > 0$도 고정하자. 베가가 가장 큰 행사가격 $K$는 정확히 하나임을 보이고, 그 $K$와 그때의 베가를 구하라.
2. 이번에는 $K > 0$을 고정하자. 베가가 가장 큰 지금의 가격 $s$는 정확히 하나임을 보이고, 그 $s$와 그때의 베가를 구하라.
:::

:::solution
**1.** 블랙–숄스 식의 민감도의 (2)에 의해 베가는 $s\sqrt t\,\varphi(d_1)$이다. [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 $\varphi(d_1) \le \frac{1}{\sqrt{2\pi}}$이고, 등호는 정확히 $d_1 = 0$일 때 성립한다. $s\sqrt t$는 $K$와 관계없다. $d_1 = 0$은 $\ln\frac Ks = \bigl(r + \frac{\sigma^2}{2}\bigr)t$와 같은 말이므로, 베가가 가장 큰 행사가격은
$$
K = s\,e^{(r + \sigma^2/2)t}
$$
하나이고 그때의 베가는 $s\sqrt{\frac{t}{2\pi}}$이다.

**2.** $s\sqrt t$가 $s$에 따라 변하므로 1의 식을 그대로 쓸 수 없다. 블랙–숄스 식의 민감도의 (1)에 의해 $s\,\varphi(d_1) = Ke^{-rt}\varphi(d_2)$이므로 베가는 $Ke^{-rt}\sqrt t\,\varphi(d_2)$이기도 하다. $Ke^{-rt}\sqrt t$는 $s$와 관계없으므로 베가는 정확히 $d_2 = 0$일 때 가장 크다. [[black-scholes-formula|블랙–숄스 공식]]의 (1)의 $d_2$의 식에서 이것은 $\ln\frac sK = -\bigl(r - \frac{\sigma^2}{2}\bigr)t$와 같은 말이다. 따라서 그런 지금의 가격은
$$
s = K\,e^{-(r - \sigma^2/2)t}
$$
하나이고 그때의 베가는 $Ke^{-rt}\sqrt{\frac{t}{2\pi}}$이다.
:::

:::exercise[콜과 풋의 합이 가장 작은 곳]
$t$, $K$, $\sigma$는 양의 실수, $r$는 실수로 고정하고 $s > 0$에서 $F(s) = C(s, t) + P(s, t)$라 하자. $F$가 최솟값을 갖는 $s$가 정확히 하나임을 보이고, 그 $s$와 최솟값을 구하라.
:::

:::solution
[[black-scholes-sensitivities|블랙–숄스 식의 민감도]]의 (2)와 (3), [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해
$$
\begin{aligned}
F'(s) &= \Phi(d_1) - \Phi(-d_1) \\
&= 2\Phi(d_1) - 1
\end{aligned}
$$
이다. $\Phi(0) = \frac12$이고 $\Phi$는 순증가이므로 $F'(s)$의 부호는 $d_1$의 부호와 같다. $d_1$은 $s$의 순증가함수이고 $d_1 = 0$인 것은 정확히
$$
s = s_0 = K\,e^{-(r + \sigma^2/2)t}
$$
일 때이다. 따라서 $s < s_0$이면 $F'(s) < 0$이고 $s > s_0$이면 $F'(s) > 0$이다.

$0 < s < s_0$이라 하자. [[mean-value-theorem|평균값 정리]]에 의해 $s < \xi < s_0$이고 $F(s_0) - F(s) = F'(\xi)(s_0 - s)$인 $\xi$가 있으므로 $F(s_0) < F(s)$이다. $s > s_0$일 때도 $F(s) - F(s_0) = F'(\xi)(s - s_0)$인 $\xi \in (s_0, s)$가 있어 $F(s_0) < F(s)$이다. 그러므로 $F$는 $s_0$에서만 최솟값을 갖는다.

$s = s_0$이면 $d_1 = 0$, $d_2 = -\sigma\sqrt t$이다. 일반으로
$$
\begin{aligned}
F(s) &= s\bigl(\Phi(d_1) - \Phi(-d_1)\bigr) \\
&\quad + Ke^{-rt}\bigl(\Phi(-d_2) - \Phi(d_2)\bigr)
\end{aligned}
$$
이고 $s_0$에서 첫 항은 $0$이므로 최솟값은
$$
F(s_0) = Ke^{-rt}\bigl(2\Phi(\sigma\sqrt t) - 1\bigr)
$$
이다. 이 값은 양수이다.
:::

:::exercise[한 시기의 이항 모형의 가격과 내재변동성]
[[binomial-model|이항 모형]]에서 $N = 1$, $S_0 = 100$, $u = \frac32$, $d = \frac12$, $R = 1$이라 하고, $K > 0$일 때 행사가격이 $K$인 콜의 시각 $0$의 가격을 $c(K)$라 하자. 이 가격의 [[implied-volatility|내재변동성]]을 $s = 100$, $t = 1$, $r = 0$으로 구하려 한다.

1. $c(K)$를 구하라.
2. $c(K)$의 내재변동성이 있는 $K$를 모두 구하라.
3. $K = 100$일 때의 내재변동성을 $\sigma$라 하자. $\Phi\bigl(\frac\sigma2\bigr) = \frac58$이고 $\sigma \ge \frac{\sqrt{2\pi}}{4}$임을 보여라.
:::

:::solution
**1.** $\hat p = \frac12$이고 마지막 가격은 $150$과 $50$이다. [[pricing-in-the-binomial-model|이항 모형의 가격과 복제]]의 (3)에 의해 $c(K) = \frac12\bigl((150 - K)^+ + (50 - K)^+\bigr)$이다. 곧
$$
\begin{aligned}
c(K) &= 100 - K && (K \le 50), \\
c(K) &= \frac{150 - K}{2} && (50 < K < 150), \\
c(K) &= 0 && (K \ge 150)
\end{aligned}
$$
이다.

**2.** 내재변동성의 (2)에 의해, 내재변동성이 있는 것은 정확히 $m < c(K) < 100$이고 $m = (100 - K)^+$일 때이다.

- $0 < K \le 50$이면 $c(K) = 100 - K = m$이므로 없다.
- $K \ge 150$이면 $c(K) = 0 = m$이므로 없다.
- $50 < K < 150$이면 $c(K) = \frac{150 - K}{2}$이다. 이 수는 양수이고, $c(K) - (100 - K) = \frac{K - 50}{2} > 0$이며, $c(K) < 50 < 100$이다. 따라서 $m < c(K) < 100$이고 내재변동성이 있다.

답은 $50 < K < 150$이다. 차익거래가 없는 모형의 가격이라고 해서 언제나 내재변동성이 있는 것은 아니다.

**3.** $c(100) = 25$이다. $r = 0$이고 $K = s$이면 $K = se^{rt}$이므로 [[black-scholes-examples|블랙–숄스 공식의 예]]의 (1)에 의해 $25 = 100\bigl(2\Phi(\frac\sigma2) - 1\bigr)$이고, $\Phi(\frac\sigma2) = \frac58$이다. 같은 곳의 위쪽 어림에 의해 $25 \le \frac{100\sigma}{\sqrt{2\pi}}$이므로 $\sigma \ge \frac{\sqrt{2\pi}}{4}$이다.
:::

:::exercise[남은 시간에 따라 변하지 않는 해]
$\sigma$는 양의 실수, $r$는 실수이다.

1. $(s, t)$에서의 값이 $s^\alpha$인 함수가 $Q = \{(s, t) : s > 0,\ t > 0\}$에서 [[black-scholes-equation|블랙–숄스 방정식]]의 해인 실수 $\alpha$를 모두 구하라.
2. $\alpha = -\frac{2r}{\sigma^2}$이라 하자. 모든 $s, t > 0$에서
   $$
   \begin{aligned}
   &e^{-rt}\int_{-\infty}^{\infty} \\
   &\ \Bigl(s\,e^{(r - \sigma^2/2)t + \sigma\sqrt t\,x}\Bigr)^{\alpha}\varphi(x)\,dx \\
   &= s^\alpha
   \end{aligned}
   $$
   임을 적분을 계산하지 않고 보여라.
:::

:::solution
**1.** $v(s, t) = s^\alpha$라 하자. [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 $\partial_1 v = \alpha s^{\alpha - 1}$, $\partial_1\partial_1 v = \alpha(\alpha - 1)s^{\alpha - 2}$이고 $\partial_2 v = 0$이다. 이 함수들은 모두 연속이다. 방정식의 오른쪽은
$$
\begin{aligned}
&\frac{\sigma^2}{2}\alpha(\alpha - 1)s^\alpha + r\alpha s^\alpha - rs^\alpha \\
&\quad = (\alpha - 1)\Bigl(\frac{\sigma^2}{2}\alpha + r\Bigr)s^\alpha
\end{aligned}
$$
이다. $s^\alpha > 0$이므로 $v$가 해인 것은 정확히 $\alpha = 1$이거나 $\alpha = -\frac{2r}{\sigma^2}$일 때이다. $r = -\frac{\sigma^2}{2}$이면 두 수가 같다.

**2.** $t > 0$을 정하고 $T = t$로 두자. $2a\sigma^2T < 1$인 $a > 0$을 하나 잡는다. 모든 실수 $y$에서 $a\bigl(y - \frac{\alpha}{2a}\bigr)^2 \ge 0$이므로 $\alpha y \le ay^2 + \frac{\alpha^2}{4a}$이다. $y = \ln s$를 넣으면 $A = \exp\bigl(\frac{\alpha^2}{4a}\bigr)$에 대하여
$$
0 < s^\alpha = e^{\alpha\ln s} \le A\exp\bigl(a(\ln s)^2\bigr)
$$
이다. 따라서 연속함수 $g(s) = s^\alpha$는 [[black-scholes-uniqueness|블랙–숄스 방정식의 해의 유일성]]의 가정을 만족한다.

$\overline{Q}_T$의 점 $(s, t')$에서 $\tilde v(s, t') = s^\alpha$로 두면 $\tilde v$는 연속이고 $\tilde v(s, 0) = g(s)$이며, 1에 의해 $Q_T$에서 블랙–숄스 방정식의 해이다. 위의 부등식에서 $B = A$, $b = a$로 두면 그 항목의 (2)의 조건도 만족한다. 그러므로 $\tilde v$는 (1)의 적분으로 정한 $v$와 같다. $(s, T) = (s, t)$에서의 값을 견주면 원하는 등식이다.
:::

:::exercise[바로 행사할 때의 보수보다 작은 풋의 값]
$t$, $K$, $\sigma$는 양의 실수, $r$는 실수로 고정하고 $P(s, t)$를 풋의 블랙–숄스의 식이라 하자.

1. $r > 0$이고 $0 < s \le K(1 - e^{-rt})$이면 $P(s, t) < K - s$임을 보여라.
2. $r > 0$이면 $0 < s^{\ast} < K$인 실수 $s^{\ast}$가 정확히 하나 있어, $0 < s < s^{\ast}$이면 $P(s, t) < K - s$이고 $s > s^{\ast}$이면 $P(s, t) > K - s$임을 보여라.
3. $r \le 0$이면 모든 $s > 0$에서 $P(s, t) > K - s$임을 보여라.
:::

:::solution
**1.** [[implied-volatility|내재변동성]]의 (1)에 의해 $P(s, t) < Ke^{-rt}$이다. $s \le K - Ke^{-rt}$이므로 $Ke^{-rt} \le K - s$이고, 따라서 $P(s, t) < K - s$이다.

**2.** $s > 0$에서 $h(s) = P(s, t) + s$라 하자. [[black-scholes-sensitivities|블랙–숄스 식의 민감도]]의 (3)과 [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3), (5)에 의해
$$
h'(s) = 1 - \Phi(-d_1) = \Phi(d_1) > 0
$$
이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $h$는 순증가이다. $h$는 미분가능하므로 연속이다.

$s_1 = K(1 - e^{-rt})$로 두면 $0 < s_1 < K$이고, 1에 의해 $h(s_1) < K$이다. 또 내재변동성의 (1)에 의해 $P(K, t) > 0$이므로 $h(K) > K$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)에 의해 $s_1 < s^{\ast} < K$이고 $h(s^{\ast}) = K$인 $s^{\ast}$가 있다. $h$가 순증가이므로 $s < s^{\ast}$이면 $h(s) < K$이고 $s > s^{\ast}$이면 $h(s) > K$이다. 이것이 원하는 부등식이다. 이런 성질을 갖는 $s^{\ast}$가 둘이면 그 사이의 $s$에서 $P(s, t)$가 $K - s$보다 작으면서 커야 하므로 하나뿐이다.

**3.** 내재변동성의 (1)에 의해 $P(s, t) > (Ke^{-rt} - s)^+ \ge Ke^{-rt} - s$이다. $r \le 0$이면 $e^{-rt} \ge 1$이므로 $P(s, t) > K - s$이다.
:::
