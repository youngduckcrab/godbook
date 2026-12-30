---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.2절 연습문제 28 (p.428–429) — 문제 '셋을 차례로 맞힐 때까지 걸리는 시간'과 같은 발상(시각마다 새 사람이 들어와 정해진 무늬에 계속 거는 공정한 내기로 무늬가 처음 나올 때까지의 평균 시간을 구한다)"
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/07-Absorption-and-Reward.Rmd:472–479 — 문제 '셋을 차례로 맞힐 때까지 걸리는 시간'과 주제가 같다(길이가 3인 무늬가 처음 나올 때까지 던지는 횟수의 평균. 출처는 공정한 동전이고 흡수까지의 평균으로 푼다)"
added: 2026-12-30
---

:::exercise[한 주사위를 보고 두 눈 가운데 큰 것 맞히기]
공정한 주사위 둘을 던져 첫째 눈을 $Y$, 두 눈 가운데 작지 않은 것을 $X$라 하자.

1. $1 \le k \le 6$일 때 $\mathbb{E}(X \mid Y = k) = \dfrac{42 + k^2 - k}{12}$임을 보이고 $\mathbb{E}(X)$를 구하여라.
2. $Y$의 함수 $W$로 $X$를 예측할 때 $\mathbb{E}\bigl((X - W)^2\bigr)$의 최솟값을 구하여라. 상수로만 예측할 때의 최솟값과 견주어라.
:::

:::solution
**1.** $Y = k$이면 둘째 눈이 $k$ 이하일 때 $X = k$이고, 둘째 눈이 $j > k$일 때 $X = j$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}(X \mid Y = k) \\
&\quad = \frac{k^2 + (k + 1) + \dots + 6}{6} \\
&\quad = \frac{1}{6}\Bigl(k^2 + 21 - \frac{k(k+1)}{2}\Bigr) \\
&\quad = \frac{42 + k^2 - k}{12}
\end{aligned}
$$
이다. $k = 1, \dots, 6$에서 값은 $\tfrac{42}{12}$, $\tfrac{44}{12}$, $\tfrac{48}{12}$, $\tfrac{54}{12}$, $\tfrac{62}{12}$, $\tfrac{72}{12}$이다. [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 (1)의 (i)에 의해 $\mathbb{E}(X)$는 이 값들의 평균 $\tfrac{322}{72} = \tfrac{161}{36}$이다.

**2.** $\hat{X} = \mathbb{E}(X \mid Y)$로 두면 같은 항목의 (6)에 의해 최솟값은 $\mathbb{E}\bigl((X - \hat{X})^2\bigr)$이고, (6)에서 $W = 0$으로 두면 이것은 $\mathbb{E}(X^2) - \mathbb{E}(\hat{X}^2)$이다. $X = j$일 확률이 $\tfrac{2j - 1}{36}$이므로
$$
\begin{gathered}
\mathbb{E}(X^2) = \sum_{j=1}^{6} \frac{j^2(2j - 1)}{36} = \frac{791}{36}, \\
\mathbb{E}(\hat{X}^2) = \frac{17948}{6 \cdot 144} = \frac{4487}{216}
\end{gathered}
$$
이다. $17948$은 $42, 44, 48, 54, 62, 72$의 제곱의 합이다. 최솟값은
$$
\frac{4746 - 4487}{216} = \frac{259}{216} \approx 1.20
$$
이다. 상수함수도 $Y$의 함수이고, (6)에서 $W = c$로 두면 $\mathbb{E}\bigl((\hat{X} - c)^2\bigr)$을 가장 작게 하는 $c = \mathbb{E}(\hat X) = \mathbb{E}(X)$가 가장 좋다. 이때 값은 $X$의 분산 $\tfrac{791}{36} - \bigl(\tfrac{161}{36}\bigr)^2 = \tfrac{2555}{1296} \approx 1.97$이다. 첫째 눈을 보면 오차의 제곱의 평균이 $0.77$쯤 줄어든다.
:::

:::exercise[합이 백에 이를 때까지 주사위 던지기]
공정한 주사위를 되풀이해 던져 $n$번째 눈을 $X_n$, $S_n = X_1 + \dots + X_n$이라 하고, $S_n \ge 100$인 가장 작은 $n$을 $\tau$라 하자.

1. $\tfrac{200}{7} \le \mathbb{E}(\tau) \le 30$임을 보여라.
2. $P\bigl(|S_\tau - \tfrac72 \tau| \ge 35\bigr) \le \tfrac1{14}$임을 보이고, 이로부터 $P(19 \le \tau \le 39) \ge \tfrac{13}{14}$을 얻어라.
:::

:::solution
눈은 $1$ 이상이므로 언제나 $\tau \le 100$이고, $\tau$는 $\{S_n \ge 100\}$이 처음 일어나는 시각이므로 멈춤 시각이다([[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]의 (1)의 (ii)). $\mathbb{E}(\tau) \le 100$이므로 [[walds-equation|왈드 등식]]을 쓸 수 있다. 눈의 평균은 $\tfrac72$, 분산은 $\tfrac{91}{6} - \tfrac{49}{4} = \tfrac{35}{12}$이다.

**1.** 멈추기 바로 전의 합은 $99$ 이하이고 마지막 눈은 $6$ 이하이므로 $100 \le S_\tau \le 105$이다. 왈드 등식의 (1)에 의해 $\mathbb{E}(S_\tau) = \tfrac72\,\mathbb{E}(\tau)$이므로
$$
\begin{gathered}
100 \le \frac72\,\mathbb{E}(\tau) \le 105, \\
\frac{200}{7} \le \mathbb{E}(\tau) \le 30
\end{gathered}
$$
이다.

**2.** $D = S_\tau - \tfrac72 \tau$로 두면 왈드 등식의 (2)와 1에 의해
$$
\mathbb{E}(D^2) = \frac{35}{12}\,\mathbb{E}(\tau) \le \frac{35}{12} \cdot 30 = \frac{175}{2}
$$
이다. $\tau \le 100$이므로 $D$는 유한 시각의 함수이고 이산 확률공간 위의 확률변수로 볼 수 있다. [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (3)에 의해
$$
P(|D| \ge 35) \le \frac{175}{2 \cdot 35^2} = \frac1{14}
$$
이다. $|D| < 35$이면
$$
\begin{aligned}
65 &\le S_\tau - 35 < \frac72 \tau \\
&< S_\tau + 35 \le 140
\end{aligned}
$$
이므로 $18.5 < \tau < 40$, 곧 $19 \le \tau \le 39$이다. 따라서 그 확률은 $\tfrac{13}{14}$ 이상이다.
:::

:::exercise[영에 닿은 상방 마팅게일]
$(M_n)$이 상방 마팅게일이고 모든 $M_n \ge 0$이라 하자.

1. $m \le n$이면 $P(M_m = 0,\ M_n > 0) = 0$임을 보여라.
2. 거의 확실히, $M_m = 0$인 $m$이 있으면 $n \ge m$인 모든 $n$에서 $M_n = 0$임을 보여라.
3. 값이 $0$ 이상이라는 가정과 상방 마팅게일이라는 가정을 각각 빼면 1이 성립하지 않을 수 있음을 공정한 걷기로 보여라.
:::

:::solution
**1.** $Y = \chi_{\{M_m = 0\}}$은 $\{0, \dots, m\}$의 함수이고 값이 $0$이나 $1$이다. [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (2)에 의해
$$
0 \le \mathbb{E}(M_n Y) \le \mathbb{E}(M_m Y) = 0
$$
이다. $M_n Y$는 $0$ 이상인 유한 시각의 함수이고 기댓값이 $0$이다. [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (1)의 (i)에 의해 이 기댓값은 $0$ 이상인 항의 합이므로 모든 항이 $0$이고, $M_n Y > 0$일 확률은 $0$이다. $M_n Y > 0$인 것은 정확히 $M_m = 0$이고 $M_n > 0$일 때이다.

**2.** 결론이 깨지는 경로는 $m \le n$인 어떤 $(m, n)$에서 $M_m = 0$이고 $M_n > 0$인 경로이다. 이런 집합은 $(m, n)$마다 유한 시각으로 정해지고 확률이 $0$이며 $(m, n)$은 가산 개이다. [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (i)에 의해 합집합의 확률도 $0$이다.

**3.** 상태의 집합이 $\{1, -1\}$이고 좌표 $X_0, X_1, \dots$가 서로 독립이며 저마다 $1$과 $-1$을 $\tfrac12$씩의 확률로 가질 때 $S_0 = 0$, $S_n = X_1 + \dots + X_n$이라 하자. $(S_n)$은 마팅게일이므로 상방 마팅게일이지만 음수도 되고, $P(S_0 = 0,\ S_1 > 0) = \tfrac12$이다. $(|S_n|)$은 $0$ 이상이고 하방 마팅게일이지만(무한 시각의 마팅게일의 (4)) $\mathbb{E}(|S_1|) = 1 > 0 = \mathbb{E}(|S_0|)$이므로 상방 마팅게일이 아니고, $P(|S_0| = 0,\ |S_1| > 0) = 1$이다.
:::

:::exercise[분산은 같지만 한쪽만 수렴하는 두 급수]
상태의 집합이 $\mathbb{Z}$이고 좌표 $X_0, X_1, X_2, \dots$가 서로 독립이며, 자연수 $n$마다
$$
\begin{gathered}
P(X_n = n) = P(X_n = -n) = \frac{1}{2n^2}, \\
P(X_n = 0) = 1 - \frac1{n^2}
\end{gathered}
$$
이라 하자. $M_0 = 0$, $M_n = X_1 + \dots + X_n$이다.

1. $\mathbb{E}(X_n) = 0$, $\mathbb{E}(X_n^2) = 1$이고 $(M_n)$이 마팅게일이며 $\mathbb{E}(M_n^2) = n$임을 보여라.
2. 거의 확실히 $(M_n)$은 어떤 번호부터 변하지 않음을 보여라.
3. 상태의 집합을 $\{1, -1\}$로 바꾸고 서로 독립인 좌표가 $1$과 $-1$을 $\tfrac12$씩의 확률로 갖게 하면 1의 등식은 그대로이지만 어떤 경로에서도 부분합이 수렴하지 않음을 보여라. 이 두 예는 [[square-bounded-martingales|제곱의 평균이 유계인 마팅게일]]의 (3)에 대하여 무엇을 말하는가?
:::

:::solution
**1.** $\mathbb{E}(X_n) = \tfrac{n - n}{2n^2} = 0$이고 $\mathbb{E}(X_n^2) = n^2 \cdot \tfrac{1}{n^2} = 1$이다. [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (7)의 (ii)에 의해 $(M_n)$은 마팅게일이다. $M_n^2 \le n(X_1^2 + \dots + X_n^2)$이므로 $M_n^2$은 적분가능하고, 같은 항목의 (5)에 의해 $\mathbb{E}(M_n^2)$은 $\mathbb{E}(X_k^2)$($1 \le k \le n$)의 합 $n$이다.

**2.** $P(X_n \ne 0) = \tfrac1{n^2}$이고 이 합은 유한하다([[comparison-test|비교 판정법]]의 (6)). [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iii)에 의해 거의 확실히 $X_n \ne 0$인 $n$은 유한 개뿐이고, 그 뒤로 $M_n$은 변하지 않는다.

**3.** 이때에도 평균은 $0$, 제곱의 평균은 $1$이므로 1의 계산이 그대로 통한다. 그러나 이웃한 두 부분합의 차가 언제나 $1$이거나 $-1$이므로 부분합은 어떤 경로에서도 수렴하지 않는다.

제곱의 평균이 유계인 마팅게일의 (3)은 $\sum_{n=1}^{\infty} \mathbb{E}(\xi_n^2) < \infty$이면 급수가 거의 확실히 수렴한다고 말한다. 첫째 예는 이 합이 $\infty$여도 급수가 거의 확실히 수렴할 수 있음을 보이고, 둘째 예는 수렴하지 않을 수도 있음을 보인다. 합이 $\infty$일 때에는 제곱의 평균만 보고 수렴을 정할 수 없다.
:::

:::exercise[곱으로 만든 두 마팅게일의 극한]
상태의 집합이 $\{1, -1\}$이고 좌표 $X_0, X_1, X_2, \dots$가 서로 독립이며 저마다 $1$과 $-1$을 $\tfrac12$씩의 확률로 갖는다고 하자. 다음 두 경우에 $M_0 = 1$, $M_n = \xi_1 \cdots \xi_n$은 $0$ 이상인 마팅게일임을 보이고 $\mathbb{E}(M_\infty)$를 구하여라. $M_\infty$는 [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 것이다.

1. $\xi_n = 1 + \tfrac12 X_n$
2. $\xi_n = 1 + 2^{-n} X_n$
:::

:::solution
두 경우 모두 $\xi_n > 0$이고 $\mathbb{E}(\xi_n) = 1$이므로 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (7)의 (iii)에 의해 $(M_n)$은 $0$ 이상인 마팅게일이다. 마팅게일 수렴 정리의 (2)에 의해 거의 확실히 $M_n \to M_\infty$이고 $M_\infty \ge 0$이다.

**1.** 모든 $n$에서
$$
c = \mathbb{E}\bigl(\sqrt{\xi_n}\bigr) = \frac12\Bigl(\sqrt{\tfrac32} + \sqrt{\tfrac12}\Bigr)
$$
이고 $c^2 = \tfrac14(2 + \sqrt3) < 1$이므로 $c < 1$이다. 무한 시각의 마팅게일의 (7)의 (i)을 되풀이하면 $\mathbb{E}\bigl(\sqrt{M_n}\bigr) = c^n$이고, 이것은 $0$으로 수렴한다. 제곱근은 연속이므로 거의 확실히 $\sqrt{M_n} \to \sqrt{M_\infty}$이다. 양의 실수 $\varepsilon$이 무엇이든 $\mathbb{E}\bigl(\sqrt{M_n}\bigr) \le \varepsilon$인 $n$이 끝없이 많으므로 [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 (6)에 의해 $\sqrt{M_\infty}$는 적분가능하고 $\mathbb{E}\bigl(\sqrt{M_\infty}\bigr) \le \varepsilon$이다. 따라서 이 기댓값은 $0$이고, [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (5)에 의해 거의 확실히 $M_\infty = 0$이다. 모든 $n$에서 $\mathbb{E}(M_n) = 1$이지만 $\mathbb{E}(M_\infty) = 0$이다.

**2.** $\mathbb{E}(\xi_n^2) = 1 + 4^{-n}$이고 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $1 + 4^{-n} \le \exp(4^{-n})$이다. 1과 같이 (7)의 (i)을 되풀이하면
$$
\begin{aligned}
\mathbb{E}(M_n^2) &= \prod_{k=1}^{n} (1 + 4^{-k}) \\
&\le \exp\Bigl(\sum_{k=1}^{n} 4^{-k}\Bigr) \le \exp\bigl(\tfrac13\bigr)
\end{aligned}
$$
이다. 제곱의 평균이 유계이므로 [[square-bounded-martingales|제곱의 평균이 유계인 마팅게일]]의 (1)의 (iii)에 의해 $\mathbb{E}(M_\infty) = \mathbb{E}(M_0) = 1$이다. 곱하는 수가 $1$에 충분히 빨리 가까워지면 평균이 극한까지 남는다.
:::

:::exercise[다음 세대가 앞 세대에서 하나씩 베끼는 집단]
$N \ge 2$이고 한 집단에는 언제나 $N$명이 있다. 저마다 A형이거나 B형이다. 다음 세대의 $N$명은 서로 독립으로 앞 세대에서 한 명을 고르게 골라 그 사람의 형을 그대로 받는다. $n$세대의 A형의 수를 $X_n$이라 하면 $(X_n)$은 상태의 집합이 $S = \{0, 1, \dots, N\}$이고
$$
\begin{aligned}
p(i, j) &= C(N, j) \Bigl(\frac{i}{N}\Bigr)^{j} \\
&\quad \cdot \Bigl(1 - \frac{i}{N}\Bigr)^{N-j}
\end{aligned}
$$
인 마르코프 연쇄이다($0^0 = 1$로 둔다). $i$명에서 시작한다.

1. $(X_n)$이 마팅게일이고, 거의 확실히 어떤 세대부터 $X_n$이 변하지 않음을 보여라.
2. $\mathbb{E}_i\bigl(X_n(N - X_n)\bigr) = i(N - i)\bigl(1 - \tfrac1N\bigr)^n$임을 보여라.
3. 거의 확실히 언젠가 모두 A형이거나 모두 B형이 되고, 모두 A형이 될 확률이 $\tfrac iN$임을 보여라.
4. $N = 10$, $i = 5$일 때 두 형이 모두 남아 있을 확률이 $\tfrac1{100}$ 이하가 되는 세대를 하나 찾아라.
:::

:::solution
**1.** $p(i, \cdot)$는 시행 횟수가 $N$이고 성공 확률이 $\tfrac iN$인 이항분포이므로 평균이 $N \cdot \tfrac iN = i$이다([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)). $X_n$의 값은 유한 개뿐이어서 적분가능하므로 [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (6)에 의해 $(X_n)$은 마팅게일이다. 값이 $0$ 이상인 정수이므로 [[martingale-convergence-theorem|마팅게일 수렴 정리]]의 (4)에 의해 거의 확실히 어떤 번호부터 변하지 않는다.

**2.** 이 이항분포의 분산은 $i\bigl(1 - \tfrac iN\bigr) = \tfrac{i(N - i)}{N}$이므로([[variances-of-standard-distributions|여러 분포의 분산]]의 (1)) 제곱의 평균은 $\tfrac{i(N-i)}{N} + i^2$이고
$$
\begin{aligned}
&\sum_{j=0}^{N} p(i, j)\,j(N - j) \\
&\quad = Ni - i^2 - \frac{i(N - i)}{N} \\
&\quad = \Bigl(1 - \frac1N\Bigr)\,i(N - i)
\end{aligned}
$$
이다. 곧 $h(j) = j(N - j)$로 두면 $ph = \bigl(1 - \tfrac1N\bigr)h$이다. [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (3)의 (ii)에 의해 $\mathbb{E}_i(h(X_n)) = (p_n h)(i)$이고, 귀납법으로 $p_n h = \bigl(1 - \tfrac1N\bigr)^n h$이다.

**3.** 거의 확실히 $X_n \to X_\infty$라 하자. $0 \le h(X_n) \le N^2$이고 거의 확실히 $h(X_n) \to h(X_\infty)$이므로 [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]]의 (5)의 (ii)와 2에 의해
$$
\begin{aligned}
&\mathbb{E}_i(h(X_\infty)) \\
&\quad = \lim_{n \to \infty} \Bigl(1 - \frac1N\Bigr)^n h(i) = 0
\end{aligned}
$$
이다. $h(X_\infty) \ge 0$이므로 거의 확실히 $h(X_\infty) = 0$이다([[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 (5)). 곧 $X_\infty$는 $0$이거나 $N$이고, 1에 의해 $X_n$은 언젠가부터 그 값이다. 따라서 거의 확실히 $\chi_{\{X_\infty = N\}} = \tfrac1N X_\infty$이므로 $\{X_\infty = N\}$의 확률이 정해진다. 유계인 마팅게일이므로 마팅게일 수렴 정리의 (3)에 의해 $\mathbb{E}_i(X_\infty) = i$이고, 그 확률은 $\tfrac iN$이다.

**4.** $0 < j < N$이면 $h(j) \ge N - 1$이다. $j(N - j) - (N - 1) = (j - 1)(N - 1 - j) \ge 0$이기 때문이다. 따라서 $(N - 1)\,P_i(0 < X_n < N) \le \mathbb{E}_i(h(X_n))$이고
$$
P_5(0 < X_n < 10) \le \frac{25}{9} \Bigl(\frac{9}{10}\Bigr)^n
$$
이다. $n = 54$이면 오른쪽은 약 $0.0094$이므로 $54$세대이면 충분하다.
:::

:::exercise[셋을 차례로 맞힐 때까지 걸리는 시간]
상태의 집합이 $\{0, 1\}$이고 좌표 $X_0, X_1, X_2, \dots$가 서로 독립이며 $P(X_n = 1) = \tfrac13$, $P(X_n = 0) = \tfrac23$이라 하자. $n \ge 3$이고 $(X_{n-2}, X_{n-1}, X_n) = (1, 0, 1)$인 가장 작은 $n$을 $\tau$라 하고, 없으면 $\tau = \infty$라 한다.

1. $n \ge 0$에서 $P(\tau > 3n) \le \bigl(\tfrac{25}{27}\bigr)^n$임을 보이고 $\mathbb{E}(\tau) < \infty$임을 보여라.
2. 자연수 $j$마다 $j$번째 사람이 $j$번째 결과가 나오기 직전에 $1$원을 들고 들어온다. 그 사람은 $j$, $j + 1$, $j + 2$번째 결과가 $1$, $0$, $1$이라는 데에 차례로 가진 돈을 모두 건다. $1$을 맞히면 건 돈의 $3$배를, $0$을 맞히면 $\tfrac32$배를 돌려받고, 틀리면 모두 잃는다. 셋을 다 맞히면 더 걸지 않는다. $n$번째 결과까지 들어온 사람들이 그때 가진 돈의 합을 $L_n$이라 하자($L_0 = 0$). $M_n = L_n - n$이 마팅게일임을 보여라.
3. $\mathbb{E}(\tau)$를 구하여라.
4. $(1, 0, 1)$을 $(1, 1, 0)$으로 바꾸면 평균은 얼마인가? 한 자리에서 나올 확률은 두 무늬가 모두 $\tfrac2{27}$인데 평균이 다른 까닭은 무엇인가?
:::

:::solution
**1.** 처음 $3n$개의 결과를 셋씩 묶으면 $\tau > 3n$일 때 어느 묶음도 $(1, 0, 1)$이 아니다. 묶음들은 서로 독립이고 한 묶음이 $(1, 0, 1)$일 확률은 $\tfrac13 \cdot \tfrac23 \cdot \tfrac13 = \tfrac2{27}$이므로 부등식을 얻는다. $P(\tau > n)$은 $n$이 커질 때 늘지 않으므로
$$
\begin{aligned}
\mathbb{E}(\tau) &= \sum_{n=0}^{\infty} P(\tau > n) \\
&\le 3 \sum_{n=0}^{\infty} \Bigl(\frac{25}{27}\Bigr)^n < \infty
\end{aligned}
$$
이다.

**2.** $L_n$은 처음 $n$개의 결과로 정해지고 유계이다. 처음 $n$개의 결과를 하나 정하고 $n + 1$번째 결과를 보자. 새로 들어온 사람을 포함해, 돈을 거는 사람마다 돌려받는 돈의 평균은 $1$에 걸면 $\tfrac13 \cdot 3 = 1$배, $0$에 걸면 $\tfrac23 \cdot \tfrac32 = 1$배로 건 돈과 같다. 걸지 않는 사람의 돈은 그대로이다. $X_{n+1}$은 앞의 결과와 독립이므로, $n$번째까지의 결과 $u$가 무엇이든 새로 들어온 $1$원을 더해
$$
\mathbb{E}(L_{n+1}\,\chi_{[u]}) = \mathbb{E}\bigl((L_n + 1)\,\chi_{[u]}\bigr)
$$
이다([[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (7)의 (i)). 양쪽에서 $(n + 1)P([u])$를 빼면 마팅게일의 조건 (c)이다.

**3.** 한 번에 돈을 거는 사람은 많아야 셋이고, 저마다 결과가 나오기 전이나 뒤에 가진 돈은 $\tfrac{27}2$원 이하이다. 따라서 $|M_{n+1} - M_n|$은 $n$에 관계없는 수 이하이다. 1과 [[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]의 (3)의 (c)에 의해 $\mathbb{E}(M_\tau) = M_0 = 0$이다. 시각 $\tau$에 누가 돈을 가지고 있는지 보자. 그 전에는 무늬가 나온 적이 없으므로 $\tau - 2$번째보다 먼저 온 사람은 모두 잃었다.

- $\tau - 2$번째 사람은 셋을 다 맞혀 $3 \cdot \tfrac32 \cdot 3 = \tfrac{27}2$원을 가진다.
- $\tau - 1$번째 사람은 $1$에 걸었는데 $X_{\tau-1} = 0$이므로 잃었다.
- $\tau$번째 사람은 첫 $1$을 맞혀 $3$원을 가진다.

거의 확실히 $\tau < \infty$이고 $L_\tau = \tfrac{27}2 + 3 = \tfrac{33}2$이므로 $\mathbb{E}(\tau) = \tfrac{33}2$이다.

**4.** 거는 차례를 $1$, $1$, $0$으로 바꾸면 1, 2와 3의 앞부분이 그대로 통한다. 무늬가 처음 나온 시각에 $\tau - 2$번째 사람은 $3 \cdot 3 \cdot \tfrac32 = \tfrac{27}2$원을 가진다. $\tau - 1$번째 사람은 첫 $1$은 맞히지만 다음 $1$에 걸고 $0$이 나와 잃고, $\tau$번째 사람은 $1$에 걸고 $0$이 나와 잃는다. 따라서 평균은 $\tfrac{27}2$이다. $(1, 0, 1)$은 끝의 $1$이 다음 무늬의 첫 $1$이 될 수 있어 연달아 겹쳐 나오기 쉽다. 정해진 자리에 나올 확률이 같으면 뭉쳐 나오는 무늬일수록 처음 나올 때까지 오래 걸린다.
:::
