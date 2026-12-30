---
title: 회프딩 부등식
title_en: Hoeffding's Inequality
aliases: [회프딩 보조정리, 호에프딩 부등식, 유계인 독립 확률변수의 합의 꼬리, 표본평균의 집중, Hoeffding's lemma, Hoeffding inequality, tail bound for sums of bounded independent random variables]
kind: theorem
field: probability
msc: ["60E15", "60G42", "60G50"]
level: undergrad
summary: "저마다 정해진 구간에 값을 갖는 독립인 확률변수의 합이 평균에서 벗어날 확률을 구간의 길이의 제곱의 합으로 어림한다. 평균이 영인 유계 확률변수의 지수의 평균에 관한 회프딩 보조정리를 증명하고, 다음 값이 움직일 수 있는 폭만 아는 마팅게일로 넓힌다."
requires: [discrete-probability-space, expectation, linearity-of-expectation, markov-inequality-for-random-variables, independent-random-variables, finite-martingale, optional-stopping-theorem, laws-of-exponential-function, exponential-function, natural-logarithm, derivative-rules, chain-rule, derivative-and-monotonicity, infimum-exists, azuma-hoeffding-inequality, chernoff-bound]
proof: full
sources:
  - ref: mathlib4-martingales-and-concentration
    loc: "SubGaussian.lean:779, SubGaussian.lean:838"
    checked: original
    note: "838 은 회프딩 보조정리이고 (1)과 같은 상수를 준다. 출처는 지수로 무게를 바꾼 확률에서의 분산을 어림하고, 이 항목은 같은 계산을 두 끝점의 값만으로 적은 함수의 도함수로 한다. 779 는 지수의 평균이 눌리는 독립인 확률변수의 합의 꼬리이며, 보조정리와 합치면 (3)의 첫 부등식이 된다."
  - ref: afp-markov-chains-and-martingales
    loc: "McDiarmid_Inequality.thy:32, McDiarmid_Inequality.thy:93"
    checked: original
    note: "평균이 0 이고 거의 확실히 구간 [a, b] 에 드는 확률변수에 대한 회프딩 보조정리의 진술이다. 이 진술은 l > 0 인 경우이고, 93행의 보조정리는 l 의 부호를 가정하지 않고 구간의 폭 c 로 적은 것이다. (1)도 모든 실수 s 에서 적는다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절, Example 9.4 (p.333–335)"
    checked: original
    note: "여론조사에서 오차 3% 의 95% 신뢰구간을 얻는 표본의 크기를 정규근사로 구해 n ≥ 1111 을 얻고 1200 명을 예로 든다. 예시 '여론조사의 표본 크기'는 같은 물음을 회프딩 부등식으로 푼 것이고, 근사를 쓰지 않는 대신 더 큰 n 을 준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]], 기댓값은 [[expectation|기댓값]], 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 역사의 자료, 시각 $t$까지의 역사 $Z_{\le t}$와 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]]의 것이다. $(\Omega, m)$은 이산 확률공간이고 $\lambda$는 $0$ 이상인 실수이다.

다음이 성립한다.

1. (회프딩 보조정리) $a \le b$인 실수 $a$, $b$와 확률변수 $X$에 대하여 $P(a \le X \le b) = 1$이고 $\mathbb{E}(X) = 0$이면, 모든 실수 $s$에서
   $$
   \mathbb{E}(\exp(sX)) \le \exp\Bigl(\frac{s^2(b - a)^2}{8}\Bigr)
   $$
   이다.
2. (움직이는 폭으로 어림하기) $N$이 자연수이고 $M_0, \dots, M_N$이 역사의 자료 $Z_0, \dots, Z_N$에 관한 마팅게일이라 하자. $c_1, \dots, c_N$은 $0$ 이상인 실수이고, $1 \le t \le N$인 모든 $t$와, $m(\omega) > 0$, $m(\omega') > 0$, $Z_{\le t-1}(\omega) = Z_{\le t-1}(\omega')$인 모든 $\omega, \omega' \in \Omega$에서
   $$
   |M_t(\omega) - M_t(\omega')| \le c_t
   $$
   라 하자. $v = c_1^2 + \dots + c_N^2 > 0$이면
   $$
   \begin{aligned}
   &P\Bigl(\max_{0 \le t \le N} (M_t - M_0) \ge \lambda\Bigr) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P\Bigl(\max_{0 \le t \le N} |M_t - M_0| \ge \lambda\Bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{v}\Bigr)
   \end{aligned}
   $$
   이다. $v = 0$이면 확률 $1$로 $M_0 = M_1 = \dots = M_N$이다.
3. (회프딩 부등식) $X_1, \dots, X_n$이 서로 독립인 확률변수이고, $a_i \le b_i$인 실수들에 대하여 모든 $i$에서 $P(a_i \le X_i \le b_i) = 1$이며 $v = \sum_{i=1}^{n} (b_i - a_i)^2 > 0$이라 하자. $S = X_1 + \dots + X_n$이면
   $$
   \begin{aligned}
   &P(S - \mathbb{E}(S) \ge \lambda) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P(|S - \mathbb{E}(S)| \ge \lambda) \\
   &\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{v}\Bigr)
   \end{aligned}
   $$
   이다.
4. (표본평균) (3)에서 모든 $[a_i, b_i]$가 $a < b$인 같은 $[a, b]$이고 모든 $\mathbb{E}(X_i)$가 같은 수 $\mu$이면, $\varepsilon \ge 0$일 때
   $$
   \begin{aligned}
   &P\Bigl(\Bigl|\frac{S}{n} - \mu\Bigr| \ge \varepsilon\Bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{2n\varepsilon^2}{(b - a)^2}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Discrete probability spaces, expectation, mutual independence, data of histories, the history $Z_{\le t}$ up to time $t$ and martingales are as in the entries on discrete probability spaces, expectation, independent random variables and martingales in finite time. $(\Omega, m)$ is a discrete probability space and $\lambda$ is a nonnegative real number.

The following hold.

1. (Hoeffding's lemma) Let $a \le b$ be real numbers and $X$ a random variable with $P(a \le X \le b) = 1$ and $\mathbb{E}(X) = 0$. Then for every real $s$
   $$
   \mathbb{E}(\exp(sX)) \le \exp\Bigl(\frac{s^2(b - a)^2}{8}\Bigr).
   $$
2. (Estimate by the range of movement) Let $N$ be a natural number and $M_0, \dots, M_N$ a martingale with respect to the data of histories $Z_0, \dots, Z_N$. Let $c_1, \dots, c_N$ be nonnegative real numbers such that
   $$
   |M_t(\omega) - M_t(\omega')| \le c_t
   $$
   for all $1 \le t \le N$ and all $\omega, \omega' \in \Omega$ with $m(\omega) > 0$, $m(\omega') > 0$ and $Z_{\le t-1}(\omega) = Z_{\le t-1}(\omega')$. If $v = c_1^2 + \dots + c_N^2 > 0$, then
   $$
   \begin{aligned}
   &P\Bigl(\max_{0 \le t \le N} (M_t - M_0) \ge \lambda\Bigr) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P\Bigl(\max_{0 \le t \le N} |M_t - M_0| \ge \lambda\Bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{v}\Bigr).
   \end{aligned}
   $$
   If $v = 0$, then $M_0 = M_1 = \dots = M_N$ with probability $1$.
3. (Hoeffding's inequality) Let $X_1, \dots, X_n$ be mutually independent random variables and $a_i \le b_i$ real numbers with $P(a_i \le X_i \le b_i) = 1$ for all $i$ and $v = \sum_{i=1}^{n} (b_i - a_i)^2 > 0$. If $S = X_1 + \dots + X_n$, then
   $$
   \begin{aligned}
   &P(S - \mathbb{E}(S) \ge \lambda) \\
   &\quad \le \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr), \\
   &P(|S - \mathbb{E}(S)| \ge \lambda) \\
   &\quad \le 2\exp\Bigl(-\frac{2\lambda^2}{v}\Bigr).
   \end{aligned}
   $$
4. (Sample mean) If in (3) all $[a_i, b_i]$ are the same $[a, b]$ with $a < b$ and all $\mathbb{E}(X_i)$ are the same number $\mu$, then for $\varepsilon \ge 0$
   $$
   \begin{aligned}
   &P\Bigl(\Bigl|\frac{S}{n} - \mu\Bigr| \ge \varepsilon\Bigr) \\
   &\quad \le 2\exp\Bigl(-\frac{2n\varepsilon^2}{(b - a)^2}\Bigr).
   \end{aligned}
   $$
:::

## 직관

여론조사에서 $n$명에게 찬반을 물으면 찬성의 비율은 참값에서 얼마나 벗어날까요? 한 사람의 답은 $0$이나 $1$이므로 폭이 $1$입니다. (4)는 $\varepsilon$ 이상 벗어날 확률이 $2\exp(-2n\varepsilon^2)$ 이하라고 답합니다. 참값이 얼마인지, 인구가 얼마나 되는지는 식에 나오지 않습니다. 표본의 크기와 허용할 오차만 있으면 됩니다.

[[azuma-hoeffding-inequality|아주마–회프딩 부등식]]에서는 증분의 크기가 $c$ 이하라는 것을 썼습니다. 그것은 증분이 길이 $2c$인 구간 $[-c, c]$에 든다는 뜻입니다. 회프딩 보조정리는 구간이 $0$을 가운데에 두지 않아도 길이만으로 같은 어림을 줍니다. 길이가 $2c$이면 두 결과가 같습니다. 예를 들어 찬성 비율이 $0.1$이면 한 사람의 답에서 평균을 뺀 값은 $-0.1$이나 $0.9$입니다. 크기의 한도로 보면 $0.9$이지만 폭으로 보면 $1$이고, 폭으로 보는 쪽이 $\exp$의 지수를 $3.24$배로 키웁니다.

(2)는 마팅게일에서 같은 일을 합니다. 지금까지의 역사가 정해졌을 때 다음 값이 움직일 수 있는 폭만 알면 됩니다. 구간의 위치는 역사마다 달라도 되고, 위치를 몰라도 됩니다. 여러 변수의 함수를 다루는 [[mcdiarmid-inequality|맥디아미드 부등식]]에 쓰는 것이 이 꼴입니다.

이름이 비슷한 [[concentration-inequality-for-sums|합의 집중 부등식]]은 독립인 확률변수의 합이 정해진 좁은 구간에 들 확률이 크지 않다는 것이어서 반대쪽을 말합니다. 하나는 합이 너무 퍼지지 않는다고 하고, 다른 하나는 너무 뭉치지 않는다고 합니다.

## 증명

:::idea
보조정리는 $X$를 두 끝점 $a$, $b$에만 값을 갖는 확률변수로 바꾸어도 평균이 커지기만 한다는 데서 시작한다. 그 뒤에는 한 변수의 함수의 부등식이고, 두 번 미분하면 $w(1 - w) \le \tfrac14$로 끝난다. 마팅게일에서는 역사마다 증분이 드는 구간의 왼쪽 끝을 하한으로 정한다.
:::

:::hint
$p = -\tfrac{a}{b - a}$, $u = s(b - a)$로 두면 두 끝점에서의 평균은 $\exp(-pu)(1 - p + p\exp(u))$이다. 이것의 로그를 미분한다.
:::

:::hint
(2)에서 $\exp(sD_t)$를 역사로 정해지는 수를 계수로 하는 $D_t$의 일차식으로 누르면, 일차항의 평균은 마팅게일의 성질로 $0$이 된다.
:::

:::proof
**두 끝점의 부등식.** $c > 0$, $a \le 0 \le a + c$이고 $s$가 실수라 하자. $p = -a/c$로 두면 $0 \le p \le 1$이다. 먼저
$$
\begin{aligned}
&(1 - p)\exp(sa) + p\exp(s(a + c)) \\
&\quad \le \exp\Bigl(\frac{s^2c^2}{8}\Bigr)
\end{aligned}
$$
임을 보인다. $u = sc$라 하면 $sa = -pu$이므로 왼쪽은 $\exp(-pu)\,(1 - p + p\exp(u))$이다. $0 \le p \le 1$이므로 $h(u) = 1 - p + p\exp(u)$는 모든 실수 $u$에서 양수이다. 함수
$$
g(u) = \frac{u^2}{8} + pu - \ln h(u)
$$
는 $g(0) = 0$이고, $w(u) = p\exp(u)/h(u)$로 두면 $g'(u) = \tfrac{u}{4} + p - w(u)$, $g'(0) = 0$이다([[derivative-rules|미분법]], [[chain-rule|연쇄 법칙]], [[natural-logarithm|자연로그]]). $w' = w(1 - w)$이고 모든 실수 $w$에서 $w(1 - w) = \tfrac14 - (w - \tfrac12)^2 \le \tfrac14$이므로 $g'$의 도함수 $\tfrac14 - w(1 - w)$는 $0$ 이상이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $g'$은 단조증가이고, $g'(0) = 0$이므로 $u \ge 0$에서 $g' \ge 0$, $u \le 0$에서 $g' \le 0$이다. 같은 (3)을 두 반직선에서 쓰면 모든 $u$에서 $g(u) \ge g(0) = 0$이다. 곧 $-pu + \ln h(u) \le \tfrac{u^2}{8}$이고, 양쪽에 $\exp$를 취하면 원하는 부등식이다.

이제 $a \le d \le a + c$라 하자. $\theta = (d - a)/c = p + \tfrac{d}{c}$는 $0$ 이상 $1$ 이하이고 $(1 - \theta)a + \theta(a + c) = d$이다. $\exp(y) \ge \exp(sd)(1 + y - sd)$를 $y = sa$와 $y = s(a + c)$에 쓰고([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1), (4)) 무게 $1 - \theta$, $\theta$로 더하면
$$
\begin{aligned}
&\exp(sd) \\
&\ \le (1 - \theta)\exp(sa) \\
&\quad + \theta\exp(s(a + c)) \\
&\ = (1 - p)\exp(sa) \\
&\quad + p\exp(s(a + c)) \\
&\quad + q\,d
\end{aligned}
$$
이다. 여기서 $q = \tfrac{1}{c}\bigl(\exp(s(a + c)) - \exp(sa)\bigr)$이다. 따라서
$$
\exp(sd) \le \exp\Bigl(\frac{s^2c^2}{8}\Bigr) + q\,d
$$
이다. 이것을 (*)라 하자. $a$와 $a + c$의 크기는 $c$ 이하이므로 $|q| \le \tfrac{2}{c}\exp(|s|c)$이다.

**(1)** $a = b$이면 확률 $1$로 $X = a$이고 $\mathbb{E}(X) = 0$이므로 $a = 0$이며 양쪽이 $1$이다. $a < b$이면 $a \le \mathbb{E}(X) \le b$에서 $a \le 0 \le b$이다. $c = b - a$로 두고 (*)를 $d = X(\omega)$에 쓴 뒤 기댓값을 셈하면 $\mathbb{E}(X) = 0$이므로 (1)이다([[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (3)의 (iii)).

**(2)** $\Omega^+ = \{\omega : m(\omega) > 0\}$으로 두면 $P(\Omega^+) = 1$이다. $D_t = M_t - M_{t-1}$이라 하자. $\omega \in \Omega$에 대하여 $Z_{\le t-1}(\omega') = Z_{\le t-1}(\omega)$인 $\omega' \in \Omega^+$가 있으면 그런 $\omega'$ 전체에서 $D_t(\omega')$의 하한을 $a_t(\omega)$라 하고, 없으면 $a_t(\omega) = 0$으로 둔다. 역사가 같은 $\omega', \omega''$에서 $M_{t-1}$의 값이 같으므로 $|D_t(\omega') - D_t(\omega'')| = |M_t(\omega') - M_t(\omega'')| \le c_t$이다. 따라서 하한이 있고([[infimum-exists|하한의 존재]]의 (4)) $\omega \in \Omega^+$이면
$$
a_t(\omega) \le D_t(\omega) \le a_t(\omega) + c_t
$$
이다. $a_t$는 시각 $t - 1$까지로 정해지는 확률변수이다. 또 모든 $\omega$에서 $a_t(\omega) \le 0 \le a_t(\omega) + c_t$이다. 그런 $\omega'$이 없으면 $a_t(\omega) = 0$이다. 있으면 $A = \{Z_{\le t-1} = Z_{\le t-1}(\omega)\}$의 확률은 양수이고 $A$ 위에서 $a_t$는 상수이다. 마팅게일의 정의에 의해 $\mathbb{E}(D_t\chi_A) = 0$이므로 $a_t(\omega)P(A) \le 0 \le (a_t(\omega) + c_t)P(A)$이다. 특히 $\Omega^+$ 위에서 $|D_t| \le c_t$이다.

$s$를 실수, $W_t = \exp(s(M_t - M_0))$이라 하자. $C = c_1 + \dots + c_N$으로 두고, $M_{t-1} - M_0$이 $C$보다 크면 $C$, $-C$보다 작으면 $-C$로 바꾼 것을 $L$, $Y = \exp(sL)$이라 하자. $Y$는 시각 $t - 1$까지로 정해지는 유계인 확률변수이고 $\Omega^+$ 위에서 $Y = W_{t-1}$이다. $c_t > 0$이면 $a = a_t(\omega)$, $c = c_t$, $d = D_t(\omega)$에 (*)를 쓸 수 있고, 이때의 $q$를 $q_t(\omega)$라 하면 $q_t$는 시각 $t - 1$까지로 정해지며 유계이다. 따라서
$$
\begin{aligned}
\mathbb{E}(W_t) &= \mathbb{E}(Y\exp(sD_t)) \\
&\le \exp\Bigl(\frac{s^2c_t^2}{8}\Bigr)\,\mathbb{E}(Y) \\
&\quad + \mathbb{E}(Yq_tD_t)
\end{aligned}
$$
이다. [[finite-martingale|유한 시각의 마팅게일]]의 (3)의 (i)을 유계인 $Yq_t$에 쓰면 마지막 항은 $0$이다. $c_t = 0$이면 $\Omega^+$ 위에서 $D_t = 0$이다. 어느 경우에나 $\mathbb{E}(W_t) \le \exp(s^2c_t^2/8)\,\mathbb{E}(W_{t-1})$이고, $\mathbb{E}(W_0) = 1$이므로
$$
\mathbb{E}\bigl(\exp(s(M_N - M_0))\bigr) \le \exp\Bigl(\frac{s^2v}{8}\Bigr)
$$
이다. $v = 0$이면 $\Omega^+$ 위에서 모든 $D_t = 0$이다. $v > 0$이고 $\lambda > 0$이면 $s = 4\lambda/v$로 두고 [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (1)을 쓰면
$$
\begin{aligned}
&P(M_N - M_0 \ge \lambda) \\
&\quad \le \exp\Bigl(-s\lambda + \frac{s^2v}{8}\Bigr) \\
&\quad = \exp\Bigl(-\frac{2\lambda^2}{v}\Bigr)
\end{aligned}
$$
이다. $\lambda = 0$이면 오른쪽이 $1$이다. 이것을 (★)라 하자.

최댓값은 [[azuma-hoeffding-inequality|아주마–회프딩 부등식]]의 (3)의 증명처럼 옮긴다. $M_t - M_0 \ge \lambda$인 가장 작은 $t$, 없으면 $N$을 $\tau$라 하고 $M'_t = M_{\min\{\tau, t\}}$로 두면, [[optional-stopping-theorem|선택적 멈춤 정리]]의 (1)의 (iii)과 (2)에 의해 $M'_0, \dots, M'_N$은 마팅게일이고, 최댓값이 $\lambda$ 이상인 사건은 $\{M'_N - M'_0 \ge \lambda\}$이다. $M'$도 같은 $c_t$로 (2)의 가정을 만족한다. $\Omega^+$의 $\omega$, $\omega'$의 시각 $t - 1$까지의 역사가 같다고 하자. 그 정리의 (1)의 (i)에 의해 $\{\tau \ge t\}$는 시각 $t - 1$까지로 정해지므로 둘이 함께 $\tau \ge t$이거나 함께 $\tau < t$이다. 앞의 경우에는 $M'_t = M_t$이고, 뒤의 경우에는 $M'_t = M'_{t-1}$이어서 두 값이 같다. $M'$에 (★)를 쓰면 첫 부등식이고, $-M_0, \dots, -M_N$에도 써서 더하면 둘째 부등식이다.

**(3)** 확률 $1$로 유계이므로 $X_i$의 기댓값이 있다. 유한 시각의 마팅게일의 (7)의 (ii)에 의해 $M_t = \sum_{i=1}^{t} (X_i - \mathbb{E}(X_i))$는 $Z_0$이 상수이고 $Z_t = X_t$인 역사의 자료에 관한 마팅게일이고 $M_0 = 0$, $M_n = S - \mathbb{E}(S)$이다. 시각 $t - 1$까지의 역사가 같은 $\omega, \omega' \in \Omega^+$에서 $|M_t(\omega) - M_t(\omega')| = |X_t(\omega) - X_t(\omega')| \le b_t - a_t$이다. (2)를 $c_t = b_t - a_t$에 쓰고 $M_n - M_0$이 최댓값 이하임을 쓰면 된다.

**(4)** (3)에서 $v = n(b - a)^2$, $\lambda = n\varepsilon$으로 둔다.
:::

## 예시와 반례

:::example[여론조사의 표본 크기]
찬성이면 $1$, 반대이면 $0$인 답을 서로 독립으로 $n$개 얻는다. 오차가 $0.03$ 이상일 확률을 $0.05$ 이하로 하려면 $2\exp(-2n \cdot 0.0009) \le 0.05$이면 충분하다. $n \ge \ln(40)/0.0018$, 곧 $n = 2050$이면 된다. 찬성의 참 비율이 무엇이든 이 $n$이 통한다.
:::

:::example[체르노프 부등식과 견주기]
$X_i$가 $0$이나 $1$이고 $X_i = 1$일 확률이 $p$이면 [[chernoff-bound|체르노프 부등식]]도 쓸 수 있다. $n = 10000$, $p = 0.01$이면 합의 평균은 $100$이다. 합이 $150$ 이상일 확률을 회프딩 부등식은 $\exp(-2 \cdot 50^2/10000) = \exp(-0.5)$, 곧 약 $0.61$로 어림한다. 체르노프 부등식의 간단한 꼴은 $\exp(-0.25 \cdot 100/3)$, 곧 약 $0.00024$를 준다. 확률이 작은 사건을 셀 때 회프딩 부등식은 분산이 작다는 것을 쓰지 못한다. 거꾸로 $p = \tfrac12$이면 회프딩 부등식이 더 낫다. $n = 100$이고 합이 $60$ 이상일 확률에 대하여 $\exp(-2)$, 곧 약 $0.14$와 $\exp(-0.04 \cdot 50/3)$, 곧 약 $0.51$이다.
:::

:::counterexample[독립이 아닐 때]
$X_1$이 $0$과 $1$을 확률 $\tfrac12$로 갖고 $X_2 = \dots = X_n = X_1$이라 하자. 모든 $X_i$는 $[0, 1]$에 들지만 $S = nX_1$이고 $P(S - \mathbb{E}(S) \ge \tfrac{n}{2}) = \tfrac12$이다. (3)의 오른쪽은 $\exp(-2(\tfrac{n}{2})^2/n) = \exp(-\tfrac{n}{2})$이고 $n \ge 2$이면 $\tfrac12$보다 작다. 독립이라는 가정은 뺄 수 없다.
:::

## 확인 질문

:::check[(1)의 상수 $\tfrac18$을 더 작은 수로 바꿀 수 있는가?]
없다. $X$가 $\tfrac12$과 $-\tfrac12$을 확률 $\tfrac12$로 가지면 $b - a = 1$이고 $\mathbb{E}(X^2) = \tfrac14$이다. $s$가 작을 때 $\mathbb{E}(\exp(sX))$는 $1 + \tfrac{s^2}{8}$에 $s^4$ 정도의 항을 더한 것이므로, $k < \tfrac18$이면 $0$에 가까운 $s \ne 0$에서 $\exp(ks^2)$보다 크다.
:::

:::check[(2)의 가정에서 $m(\omega) > 0$인 $\omega$만 보는 까닭은?]
확률이 $0$인 결과에서의 값은 어떤 확률이나 기댓값에도 영향을 주지 않는다. 특히 조건부 기댓값을 함수로 볼 때 확률 $0$인 역사에서는 값을 $0$으로 정해 두었으므로, 그런 곳까지 조건을 요구하면 쓸 수 없는 경우가 생긴다.
:::
