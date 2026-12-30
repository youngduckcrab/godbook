---
title: 아주마–회프딩 부등식
title_en: Azuma–Hoeffding Inequality
aliases: [아주마 부등식, 아즈마 부등식, 마팅게일의 집중 부등식, 증분이 유계인 마팅게일의 꼬리, Azuma's inequality, Azuma-Hoeffding inequality, concentration of martingales, bounded difference martingale]
kind: theorem
field: probability
msc: ["60G42", "60E15"]
level: undergrad
summary: "증분의 크기가 정해진 한도를 넘지 않는 마팅게일이 처음 값에서 멀리 벗어날 확률은 벗어난 거리의 제곱에 대하여 지수적으로 작다. 마지막 값뿐 아니라 도중의 최댓값에도 같은 상계가 성립하고, 무한 시각에서는 시각으로 나눈 값이 거의 확실히 영으로 간다."
requires: [discrete-probability-space, expectation, linearity-of-expectation, markov-inequality-for-random-variables, finite-martingale, optional-stopping-theorem, laws-of-exponential-function, natural-logarithm, tail-bound-for-random-signs, martingale-on-a-path-space, expectation-on-a-path-space, events-with-determined-probability, p-series, properties-of-probability]
proof: full
sources:
  - ref: mathlib4-martingales-and-concentration
    loc: "SubGaussian.lean:905, SubGaussian.lean:924"
    checked: original
    note: "정리 measure_sum_ge_le_of_hasCondSubgaussianMGF 는 증분의 지수의 조건부 평균이 정규분포의 것으로 눌린다는 가정에서 합의 한쪽 꼬리를 어림한다. 증분이 유계이면 이 가정이 성립하므로 (2)의 첫 부등식은 그 특수한 경우이다. 출처는 905행의 보조정리로 합의 지수의 평균을 어림한 뒤 꼬리로 옮긴다. 이 항목은 유계인 증분에서 바로 시작한다. 최댓값의 부등식은 선택적 멈춤 정리의 멈춘 과정으로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 기댓값은 [[expectation|기댓값]]의 것이고, 역사의 자료와 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]], 지수함수 $\exp$의 법칙은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 것이다. (1)–(3)에서 $(\Omega, m)$은 이산 확률공간, $N$은 자연수, $Z_0, \dots, Z_N$은 역사의 자료이고, $M_0, \dots, M_N$은 그것에 관한 마팅게일이다. $c_1, \dots, c_N$은 $0$ 이상인 실수이고, $1 \le t \le N$인 모든 $t$에서
$$
P\bigl(|M_t - M_{t-1}| \le c_t\bigr) = 1
$$
이라 하자. $v = c_1^2 + \dots + c_N^2$으로 둔다.

다음이 성립한다. $\lambda$는 $0$ 이상인 실수이다.

1. (지수의 평균) 모든 실수 $s$에서 $\exp(s(M_N - M_0))$의 기댓값이 있고
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(\exp(s(M_N - M_0))\bigr) \\
   &\quad \le \exp\Bigl(\frac{s^2 v}{2}\Bigr)
   \end{aligned}
   $$
   이다.
2. (꼬리) $v > 0$이면
   $$
   \begin{aligned}
   &P(M_N - M_0 \ge \lambda) \\
   &\quad \le \exp\Bigl(-\frac{\lambda^2}{2v}\Bigr), \\
   &P(M_N - M_0 \le -\lambda) \\
   &\quad \le \exp\Bigl(-\frac{\lambda^2}{2v}\Bigr), \\
   &P(|M_N - M_0| \ge \lambda) \\
   &\quad \le 2\exp\Bigl(-\frac{\lambda^2}{2v}\Bigr)
   \end{aligned}
   $$
   이다. $v = 0$이면 $P(M_N = M_0) = 1$이다.
3. (도중의 최댓값) $v > 0$이면
   $$
   \begin{aligned}
   &P\Bigl(\max_{0 \le t \le N} (M_t - M_0) \ge \lambda\Bigr) \\
   &\quad \le \exp\Bigl(-\frac{\lambda^2}{2v}\Bigr), \\
   &P\Bigl(\max_{0 \le t \le N} |M_t - M_0| \ge \lambda\Bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{\lambda^2}{2v}\Bigr)
   \end{aligned}
   $$
   이다.
4. (무한 시각) $(M_n)_{n \ge 0}$이 [[martingale-on-a-path-space|무한 시각의 마팅게일]]이고, 양의 실수 $c$가 있어 모든 자연수 $n$에서 $P(|M_n - M_{n-1}| \le c) = 1$이라 하자. 그러면 거의 확실히, 어떤 번호부터 모든 $n$에서
   $$
   |M_n - M_0| < 2c\sqrt{n \ln n}
   $$
   이다. 특히 거의 확실히 $\dfrac{M_n}{n} \to 0$이다.
:::

:::english
Discrete probability spaces, expectation, data of histories and martingales, and the laws of $\exp$ are as in the entries on discrete probability spaces, expectation, martingales in finite time and the laws of the exponential function. In (1)–(3), $(\Omega, m)$ is a discrete probability space, $N$ is a natural number, $Z_0, \dots, Z_N$ are data of histories, and $M_0, \dots, M_N$ is a martingale with respect to them. Let $c_1, \dots, c_N$ be nonnegative real numbers such that
$$
P\bigl(|M_t - M_{t-1}| \le c_t\bigr) = 1
$$
for all $1 \le t \le N$. Put $v = c_1^2 + \dots + c_N^2$.

The following hold. $\lambda$ is a nonnegative real number.

1. (Mean of the exponential) For every real $s$ the expectation of $\exp(s(M_N - M_0))$ exists and
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(\exp(s(M_N - M_0))\bigr) \\
   &\quad \le \exp\Bigl(\frac{s^2 v}{2}\Bigr).
   \end{aligned}
   $$
2. (Tails) If $v > 0$, then
   $$
   \begin{aligned}
   &P(M_N - M_0 \ge \lambda) \\
   &\quad \le \exp\Bigl(-\frac{\lambda^2}{2v}\Bigr), \\
   &P(M_N - M_0 \le -\lambda) \\
   &\quad \le \exp\Bigl(-\frac{\lambda^2}{2v}\Bigr), \\
   &P(|M_N - M_0| \ge \lambda) \\
   &\quad \le 2\exp\Bigl(-\frac{\lambda^2}{2v}\Bigr).
   \end{aligned}
   $$
   If $v = 0$, then $P(M_N = M_0) = 1$.
3. (Maximum along the way) If $v > 0$, then
   $$
   \begin{aligned}
   &P\Bigl(\max_{0 \le t \le N} (M_t - M_0) \ge \lambda\Bigr) \\
   &\quad \le \exp\Bigl(-\frac{\lambda^2}{2v}\Bigr), \\
   &P\Bigl(\max_{0 \le t \le N} |M_t - M_0| \ge \lambda\Bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{\lambda^2}{2v}\Bigr).
   \end{aligned}
   $$
4. (Infinite time) Let $(M_n)_{n \ge 0}$ be a martingale on a path space, and let $c$ be a positive real number with $P(|M_n - M_{n-1}| \le c) = 1$ for every natural number $n$. Then almost surely, from some index on, every $n$ satisfies
   $$
   |M_n - M_0| < 2c\sqrt{n \ln n}.
   $$
   In particular, almost surely $\dfrac{M_n}{n} \to 0$.
:::

## 직관

한 판에 많아야 $c$원이 오가는 공정한 내기를 $N$판 합니다. 최악의 경우 $cN$원을 잃을 수 있지만, 그러려면 모든 판에서 같은 쪽으로 움직여야 합니다. 보통은 오르내림이 서로 지워지고, 처음 값에서 벗어나는 거리는 $c\sqrt{N}$ 정도입니다. 이 부등식은 "보통은"을 수로 바꿉니다. 거리가 $c\sqrt{N}$의 $r$배를 넘을 확률은 $2\exp(-r^2/2)$ 이하입니다. $r = 5$이면 십만분의 일보다 작습니다.

[[doob-maximal-inequality|두브의 최대 부등식]]도 벗어날 확률의 상계를 주지만, 제곱의 평균만 쓰므로 $1/r^2$까지만 작아집니다. 증분이 유계라는 정보를 모두 쓰면 상계가 지수적으로 작아집니다. 방법은 값 대신 $\exp(s(M_t - M_0))$의 평균을 보는 것입니다. 한 판이 지날 때마다 이 평균이 많아야 $\exp(s^2c_t^2/2)$배가 되고, 마지막에 가장 유리한 $s$를 고릅니다.

독립이라는 가정이 없다는 점이 중요합니다. 다음 판의 크기와 분포가 지금까지의 결과에 따라 달라져도 됩니다. 필요한 것은 판마다 평균이 $0$이고 한도가 있다는 것뿐입니다. 그래서 [[tail-bound-for-random-signs|공정한 부호의 합의 꼬리 어림]]과 같은 상계가 훨씬 넓은 곳에서 성립합니다.

(3)은 한 걸음 더 나아갑니다. 마지막 순간만이 아니라 도중에 한 번이라도 멀리 벗어날 확률도 같은 수로 눌립니다. 멀리 벗어난 순간에 멈추는 규칙을 쓰면 멈춘 과정도 같은 한도를 가진 마팅게일이기 때문입니다.

## 증명

:::idea
$|d| \le c$이면 $\exp(sd)$의 그래프는 두 끝점을 잇는 선분 아래에 있다. 선분의 식은 $d$의 일차식이고 증분의 평균은 $0$이므로, 평균을 내면 두 끝점의 값의 평균만 남는다. 이것이 $\exp(s^2c^2/2)$ 이하이다. 최댓값은 처음 $\lambda$만큼 벗어난 시각에 멈춘 과정의 마지막 값으로 바꾼다.
:::

:::hint
$\exp(y) \ge \exp(x)(1 + y - x)$를 $x = sd$, $y = \pm sc$에 쓰고 알맞은 무게로 평균한다.
:::

:::hint
$\exp(s(M_t - M_0)) = \exp(s(M_{t-1} - M_0))\,\exp(s(M_t - M_{t-1}))$이고 앞의 것은 시각 $t - 1$까지로 정해진다.
:::

:::proof
**한 걸음의 부등식.** $c > 0$, $|d| \le c$이고 $s$가 실수라 하자. $\theta = \tfrac{1}{2}(1 + \tfrac{d}{c})$로 두면 $0 \le \theta \le 1$이고 $\theta c - (1 - \theta)c = d$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)과 (4)에 의해 모든 실수 $x$, $y$에서 $\exp(y) \ge \exp(x)(1 + y - x)$이다. $x = sd$로 두고 $y = sc$에 무게 $\theta$, $y = -sc$에 무게 $1 - \theta$를 주어 더하면, 오른쪽의 합은 $\exp(sd)(1 + sd - sd) = \exp(sd)$이다. 곧
$$
\begin{aligned}
&\exp(sd) \\
&\ \le \theta\exp(sc) + (1 - \theta)\exp(-sc) \\
&\ = \frac{\exp(sc) + \exp(-sc)}{2} \\
&\quad + d \cdot \frac{\exp(sc) - \exp(-sc)}{2c}
\end{aligned}
$$
이다. [[tail-bound-for-random-signs|공정한 부호의 합의 꼬리 어림]]의 (1)에 의해 첫 항은 $\exp(s^2c^2/2)$ 이하이므로, $q = \frac{\exp(sc) - \exp(-sc)}{2c}$로 두면
$$
\exp(sd) \le \exp\Bigl(\frac{s^2c^2}{2}\Bigr) + q\,d
$$
이다. 이것을 (*)라 하자. $q$는 $s$와 $c$만으로 정해지는 수이다.

**(1)** $C = c_1 + \dots + c_N$, $D_t = M_t - M_{t-1}$로 두고 $W_t = \exp(s(M_t - M_0))$이라 하자. 확률 $1$로 모든 $t$에서 $|M_t - M_0| \le C$이므로 $W_t \le \exp(|s|C)$이고 $W_t$의 기댓값이 있다. $1 \le t \le N$이라 하자. $M_{t-1} - M_0$이 $C$보다 크면 $C$, $-C$보다 작으면 $-C$로 바꾼 확률변수를 $L$이라 하고 $Y = \exp(sL)$로 두자. $Y$는 시각 $t - 1$까지로 정해지고 유계이며 $Y > 0$이고, 확률 $1$로 $Y = W_{t-1}$이다. $c_t > 0$이면 확률 $1$로 (*)가 $d = D_t$, $c = c_t$에서 성립하므로
$$
\begin{aligned}
\mathbb{E}(W_t) &= \mathbb{E}\bigl(Y\exp(sD_t)\bigr) \\
&\le \exp\Bigl(\frac{s^2c_t^2}{2}\Bigr)\,\mathbb{E}(Y) \\
&\quad + q\,\mathbb{E}(Y D_t)
\end{aligned}
$$
이다([[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (3)의 (iii)). [[finite-martingale|유한 시각의 마팅게일]]의 (3)의 (i)에 의해 $\mathbb{E}(M_tY) = \mathbb{E}(M_{t-1}Y)$이므로 $\mathbb{E}(YD_t) = 0$이다. $c_t = 0$이면 확률 $1$로 $W_t = W_{t-1}$이다. 어느 경우에나
$$
\mathbb{E}(W_t) \le \exp\Bigl(\frac{s^2c_t^2}{2}\Bigr)\,\mathbb{E}(W_{t-1})
$$
이고 $\mathbb{E}(W_0) = 1$이다. $t = 1, \dots, N$에서 차례로 쓰면 (1)이다.

**(2)** $v = 0$이면 모든 $c_t = 0$이므로 확률 $1$로 모든 $t$에서 $M_t = M_{t-1}$이다. $v > 0$이라 하자. $\lambda = 0$이면 오른쪽이 $1$ 이상이다. $\lambda > 0$이면 $s = \lambda/v$로 둔다. $M_N - M_0 \ge \lambda$인 것은 정확히 $W_N \ge \exp(s\lambda)$일 때이므로 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)과 위의 (1)에 의해
$$
\begin{aligned}
&P(M_N - M_0 \ge \lambda) \\
&\ \le \exp(-s\lambda)\,\mathbb{E}(W_N) \\
&\ \le \exp\Bigl(-s\lambda + \frac{s^2v}{2}\Bigr) \\
&\ = \exp\Bigl(-\frac{\lambda^2}{2v}\Bigr)
\end{aligned}
$$
이다. 유한 시각의 마팅게일의 (6)에 의해 $-M_0, \dots, -M_N$도 마팅게일이고 같은 $c_t$로 가정을 만족하므로 둘째 부등식이 나온다. 셋째는 두 부등식을 더한 것이다.

**(3)** 사건 $E_t = \{M_t - M_0 \ge \lambda\}$는 시각 $t$까지로 정해진다. $\omega \in E_t$인 가장 작은 $t$, 없으면 $N$을 $\tau(\omega)$라 하면 [[optional-stopping-theorem|선택적 멈춤 정리]]의 (1)의 (iii)에 의해 $\tau$는 멈춤 시각이고, (2)에 의해 $M'_t = M_{\min\{\tau, t\}}$로 둔 $M'_0, \dots, M'_N$은 마팅게일이다. $M'_t - M'_{t-1}$은 $\tau \ge t$이면 $M_t - M_{t-1}$, 아니면 $0$이므로 확률 $1$로 크기가 $c_t$ 이하이다. $M'_0 = M_0$이고 $M'_N = M_\tau$이다. $\omega \in E_t$인 $t$가 있으면 $M'_N - M'_0 = M_\tau - M_0 \ge \lambda$이다. 거꾸로 $M_\tau - M_0 \ge \lambda$이면 $\omega \in E_{\tau(\omega)}$이다. 따라서 최댓값이 $\lambda$ 이상인 사건은 $\{M'_N - M'_0 \ge \lambda\}$와 같고, $M'_0, \dots, M'_N$에 (2)를 쓰면 첫 부등식이 나온다. $-M_0, \dots, -M_N$에도 쓰고 더하면 둘째 부등식이다.

**(4)** 자연수 $n$에 대하여 $\lambda_n = 2c\sqrt{n\ln n}$, $E_n = \{|M_n - M_0| \ge \lambda_n\}$으로 두자. $E_n$은 $\{0, \dots, n\}$으로 정해지는 집합이다. [[martingale-on-a-path-space|무한 시각의 마팅게일]]의 (1)에 의해 $M_0, \dots, M_n$은 이산 확률공간 위의 유한 시각의 마팅게일로 읽을 수 있고, 유한 시각의 함수로 정해지는 확률은 두 공간에서 같다([[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (3)의 (i)). (2)를 $N = n$, $v = nc^2$에 쓰면
$$
\begin{aligned}
P(E_n) &\le 2\exp\Bigl(-\frac{4c^2 n\ln n}{2nc^2}\Bigr) \\
&= 2\exp(-2\ln n) = \frac{2}{n^2}
\end{aligned}
$$
이다. [[p-series|p-급수]] $\sum_{n=1}^{\infty} \frac{1}{n^2}$은 수렴한다. $E_n$은 유한 시각으로 정해지는 집합들이므로 급수 표현의 족은 저절로 주어지고, [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iii)에 의해 거의 확실히 $x \in E_n$인 $n$은 유한 개뿐이다. 곧 어떤 번호부터 $|M_n(x) - M_0(x)| < \lambda_n$이다.

$1 + y \le \exp(y)$에 $y = \ln\sqrt{n}$을 넣으면 $\ln\sqrt{n} \le \sqrt{n}$이므로 $\ln n \le 2\sqrt{n}$이다. 따라서 $\lambda_n/n \le 2c\sqrt{2}\,n^{-1/4} \to 0$이고, 그런 $x$에서 $M_n(x)/n \to 0$이다.
:::

## 예시와 반례

:::example[결과를 보고 거는 돈을 바꾸는 내기]
공정한 동전에 매번 $1$원 이하를 거는데, 거는 돈과 거는 쪽을 지금까지의 결과를 보고 정한다. $100$판 뒤의 돈은 처음 돈에서 시작하는 마팅게일이고 $c_t = 1$, $v = 100$이다. 어떤 전략을 쓰더라도 $100$판 안에 한 번이라도 $40$원 이상 따고 있을 확률은 (3)에 의해 $\exp(-1600/200) = \exp(-8)$ 이하이고, 이것은 $0.0004$보다 작다. 전략마다 판들이 서로 독립이 아닐 수 있지만 상계는 같다.
:::

:::example[두 가지 상계의 비교]
$c_t = 1$이고 $N = 100$인 마팅게일이 처음 값에서 $30$ 이상 벗어날 확률을 두 방법으로 누른다. $\mathbb{E}((M_N - M_0)^2)$은 증분의 제곱의 평균의 합이므로 $100$ 이하이고, 제곱의 평균만 쓰면 $100/900$, 곧 약 $0.11$이다. (2)를 쓰면 $2\exp(-900/200) = 2\exp(-4.5)$, 곧 약 $0.022$이다. $50$ 이상이면 $0.04$와 $2\exp(-12.5)$로 차이가 훨씬 커진다. 뒤의 수는 백만분의 $8$보다 작다.
:::

:::counterexample[평균이 $0$이라는 조건이 없을 때]
$c_t = 1$이라는 한도만 있고 마팅게일이 아니면 결론이 성립하지 않는다. $M_t = t$이면 $|M_t - M_{t-1}| = 1$이지만 $P(M_N - M_0 \ge N) = 1$이고, $\exp(-N^2/(2N)) = \exp(-N/2)$는 $1$보다 작다.
:::

:::counterexample[한도가 없는 증분]
한도가 없으면 꼬리가 이렇게 작지 않을 수 있다. 자연수 $r$에 대하여 한 판짜리 마팅게일 $M_0 = 0$, $P(M_1 = r) = P(M_1 = -r) = \tfrac{1}{2r^2}$, $P(M_1 = 0) = 1 - \tfrac{1}{r^2}$을 생각하자. $\mathbb{E}(M_1^2) = 1$이지만 $P(|M_1| \ge r) = \tfrac{1}{r^2}$이다. $r = 5$이면 $0.04$이고, $c_1 = 1$일 때의 상계 $2\exp(-12.5)$보다 훨씬 크다. 제곱의 평균이 같아도 증분의 크기에 한도가 있는지에 따라 꼬리가 다르다.
:::

## 확인 질문

:::check[(4)에서 증분이 독립인 공정한 걷기를 넣으면 무엇이 나오는가?]
거의 확실히 $S_n/n \to 0$이다. 큰 수의 강법칙의 한 경우인데, 얼마나 빨리 $0$으로 가는지까지 알려 준다. 어떤 번호부터 $|S_n| < 2\sqrt{n\ln n}$이다. 독립이 아니어도 마팅게일이고 증분이 유계이면 같은 결론이다.
:::

:::check[(2)의 증명에서 $s = \lambda/v$로 고른 까닭은?]
$-s\lambda + \tfrac{s^2v}{2} = \tfrac{v}{2}\bigl(s - \tfrac{\lambda}{v}\bigr)^2 - \tfrac{\lambda^2}{2v}$이므로 $s = \lambda/v$에서 가장 작다. 모든 $s > 0$에서 상계를 얻으므로 그 가운데 가장 작은 것을 고른 것이다.
:::
