---
title: 최적 정지의 예
title_en: Examples of Optimal Stopping
aliases: [주사위 멈추기, 비서 문제, 가장 좋은 것 고르기, 결혼 문제, secretary problem, best-choice problem]
kind: theorem
field: probability
msc: ["60G40"]
level: undergrad
summary: 거꾸로 셈하기로 두 가지 최적 정지를 끝까지 푼다. 서로 독립이고 분포가 같은 값을 하나씩 보고 하나를 고르는 문제에서는 남은 횟수마다 기준값이 정해지고, 순위만 견주어 가장 좋은 것을 고르는 문제에서는 처음 몇을 보내고 그 뒤에 나온 첫 기록을 고르는 것이 최적이다.
requires: [optimal-stopping-in-finite-time, snell-envelope, finite-supermartingale, optional-stopping-theorem, finite-martingale, conditional-expectation-as-a-function, inversion-code-of-permutation, independent-random-variables, expectation-from-distribution, expectation, linearity-of-expectation, uniform-distribution, discrete-probability-space, random-variable-and-its-distribution, product-probability-space, finite-sum-of-reals, symmetric-group, mathematical-induction, absolute-value]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Appendix B, Theorem 15 의 (a), 식 (16), (17) (p.25)"
    checked: original
    note: "거꾸로 셈하는 식과, 그 값이 보수와 처음 만나는 시각에 멈추는 것이 최적이라는 것을 출처의 Theorem 15 에서 가져온다. 두 문제와 그 풀이는 이 항목에서 그 정리를 쓰는 예로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
역사의 자료와 시각 $t$까지로 정해진다는 말은 [[finite-martingale|유한 시각의 마팅게일]]의 것이고, 멈춤 시각과 멈춘 값은 [[optional-stopping-theorem|선택적 멈춤 정리]]의 것이며, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것, 같은 분포를 갖는다는 말은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 유한 합과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

1. (**독립인 값을 하나씩 보고 고르기**) $(\Omega, m)$은 $\Omega$가 유한집합이고 모든 $\omega \in \Omega$에서 $m(\omega) > 0$인 [[discrete-probability-space|이산 확률공간]], $N$은 자연수이고, $X_1, \dots, X_N$은 그 위의 서로 독립이고 같은 분포를 갖는 확률변수라 하자. 역사의 자료는 $Z_0 = 0$(상수함수), $1 \le t \le N$에서 $Z_t = X_t$이다. 실수 $a_1, a_2, \dots$를
   $$
   \begin{aligned}
   a_1 &= \mathbb{E}(X_1), \\
   a_{k+1} &= \mathbb{E}\bigl(\max\{X_1, a_k\}\bigr)
   \end{aligned}
   $$
   로 정한다.
   - (i) 모든 자연수 $k$에서 $a_k \le a_{k+1}$이다.
   - (ii) 값이 모두 $1$ 이상인 모든 멈춤 시각 $\tau$에서 $\mathbb{E}(X_\tau) \le a_N$이다. $1 \le t < N$이고 $X_t(\omega) \ge a_{N-t}$인 $t$가 있으면 그 가운데 가장 작은 것, 없으면 $N$을 $\sigma(\omega)$로 정하면, $\sigma$는 멈춤 시각이고 $\mathbb{E}(X_\sigma) = a_N$이다.
2. (주사위) (1)에서 $X_1$이 $\{1, 2, 3, 4, 5, 6\}$ 위의 [[uniform-distribution|균등 분포]]를 따르면
   $$
   a_1 = \frac72, \quad a_2 = \frac{17}{4}, \quad a_3 = \frac{14}{3}
   $$
   이다. 따라서 $N = 3$일 때 (1)의 (ii)의 $\sigma$는 첫째 눈이 $5$ 이상이면 $1$, 그렇지 않고 둘째 눈이 $4$ 이상이면 $2$, 그 밖에는 $3$이다.
3. (**가장 좋은 것 고르기**) $n$을 자연수라 하고, $\{1, \dots, n\}$의 순열 전체의 집합 $S_n$([[symmetric-group|대칭군]]) 위의 균등 확률공간에서 $\omega \in S_n$을 차례로 나타나는 $n$개의 대상의 점수의 열로 읽는다. $t$번째 대상의 점수가 $\omega(t)$이고 가장 좋은 점수는 $n$이다. $c_1, \dots, c_n$은 [[inversion-code-of-permutation|순열의 역전표]]의 것이다. 곧 $c_t(\omega)$는 $t$번째보다 앞에 나온 대상 가운데 $t$번째보다 점수가 높은 것의 개수이다. 역사의 자료는 $Z_0 = 0$, $1 \le t \le n$에서 $Z_t = c_t$이다. $1 \le t \le n$인 정수 $t$에서
   $$
   h_t = \sum_{s=t}^{n-1} \frac{1}{s}
   $$
   로 두고($h_n = 0$은 빈 합이다), $h_t \le 1$인 $t$ 가운데 가장 작은 것을 $r$라 하자. $r = 1$이면 $v_n = \frac1n$, $r \ge 2$이면 $v_n = \frac{r-1}{n}\,h_{r-1}$로 둔다.
   - (i) 값이 모두 $1$ 이상인 모든 멈춤 시각 $\tau$에서, $\tau$번째 대상의 점수가 $n$일 확률 $P(\{\omega : \omega(\tau(\omega)) = n\})$은 $v_n$ 이하이다.
   - (ii) $r \le t \le n$이고 $c_t(\omega) = 0$인 $t$가 있으면 그 가운데 가장 작은 것, 없으면 $n$을 $\sigma(\omega)$로 정하면, $\sigma$는 멈춤 시각이고 그 확률은 $v_n$이다. 곧 처음 $r - 1$개는 고르지 않고, 그 뒤에 앞의 것보다 모두 좋은 대상이 처음 나오면 고른다.
   - (iii) $n = 4$이면 $r = 2$, $v_4 = \frac{11}{24}$이고, $n = 10$이면 $r = 4$, $v_{10} = \frac{3349}{8400}$이다.
:::

:::english
History data and being determined by time $t$ are as in the entry on finite-time martingales; stopping times and stopped values are as in the entry on the optional stopping theorem; mutual independence is as in the entry on independent random variables, and having the same distribution is as in the entry on random variables and their distributions. Finite sums and empty sums are as in the entry on finite sums of real numbers.

1. (**Choosing among independent values seen one at a time**) Let $(\Omega, m)$ be a discrete probability space with $\Omega$ finite and $m(\omega) > 0$ for all $\omega \in \Omega$, let $N$ be a natural number, and let $X_1, \dots, X_N$ be mutually independent random variables on it having the same distribution. The history data are $Z_0 = 0$ (a constant function) and $Z_t = X_t$ for $1 \le t \le N$. Define real numbers $a_1, a_2, \dots$ by
   $$
   \begin{aligned}
   a_1 &= \mathbb{E}(X_1), \\
   a_{k+1} &= \mathbb{E}\bigl(\max\{X_1, a_k\}\bigr).
   \end{aligned}
   $$
   - (i) $a_k \le a_{k+1}$ for all natural numbers $k$.
   - (ii) $\mathbb{E}(X_\tau) \le a_N$ for all stopping times $\tau$ whose values are all at least $1$. Let $\sigma(\omega)$ be the least $t$ with $1 \le t < N$ and $X_t(\omega) \ge a_{N-t}$ if there is one, and $N$ otherwise; then $\sigma$ is a stopping time and $\mathbb{E}(X_\sigma) = a_N$.
2. (A die) If $X_1$ in (1) follows the uniform distribution on $\{1, 2, 3, 4, 5, 6\}$, then
   $$
   a_1 = \frac72, \quad a_2 = \frac{17}{4}, \quad a_3 = \frac{14}{3}.
   $$
   Hence for $N = 3$ the $\sigma$ of (1)(ii) is $1$ if the first throw is at least $5$, otherwise $2$ if the second throw is at least $4$, and $3$ in the remaining cases.
3. (**Choosing the best**) Let $n$ be a natural number. On the uniform probability space on the set $S_n$ of all permutations of $\{1, \dots, n\}$, read $\omega \in S_n$ as the sequence of scores of $n$ objects appearing in order: the score of the $t$-th object is $\omega(t)$, and the best score is $n$. Let $c_1, \dots, c_n$ be as in the entry on the inversion code of a permutation; that is, $c_t(\omega)$ is the number of objects appearing before the $t$-th whose score is higher than that of the $t$-th. The history data are $Z_0 = 0$ and $Z_t = c_t$ for $1 \le t \le n$. For integers $t$ with $1 \le t \le n$ put
   $$
   h_t = \sum_{s=t}^{n-1} \frac{1}{s}
   $$
   ($h_n = 0$ is an empty sum), and let $r$ be the least $t$ with $h_t \le 1$. Put $v_n = \frac1n$ if $r = 1$, and $v_n = \frac{r-1}{n}\,h_{r-1}$ if $r \ge 2$.
   - (i) For all stopping times $\tau$ whose values are all at least $1$, the probability $P(\{\omega : \omega(\tau(\omega)) = n\})$ that the $\tau$-th object has score $n$ is at most $v_n$.
   - (ii) Let $\sigma(\omega)$ be the least $t$ with $r \le t \le n$ and $c_t(\omega) = 0$ if there is one, and $n$ otherwise; then $\sigma$ is a stopping time and this probability is $v_n$. That is, the first $r - 1$ objects are not chosen, and after that the first object better than all earlier ones is chosen.
   - (iii) If $n = 4$, then $r = 2$ and $v_4 = \frac{11}{24}$; if $n = 10$, then $r = 4$ and $v_{10} = \frac{3349}{8400}$.
:::

## 직관

두 문제 모두 "한 번 지나가면 돌아갈 수 없다"는 조건에서 언제 멈출지를 정합니다. 마지막 기회에는 고를 것이 없으므로 거기서부터 거꾸로 셈합니다.

첫째 문제에서 $a_k$는 앞으로 $k$번 더 볼 수 있을 때, 아직 하나도 보지 않은 상태에서 기대할 수 있는 값입니다. 지금 눈이 $a_{N-t}$ 이상이면 멈추고, 작으면 더 봅니다. 기회가 많이 남을수록 기준이 낮아지지 않는다는 것이 (1)의 (i)입니다.

둘째 문제에서는 점수를 모르고 앞의 것들과 견준 순서만 압니다. 지금 대상이 앞의 것보다 모두 좋을 때, 그것이 전체에서도 가장 좋을 확률은 $\tfrac{t}{n}$입니다. 일찍 나온 기록은 뒤에 깨지기 쉬우므로 처음에는 보내고, 늦게 나온 기록은 고릅니다. 경계는 $\tfrac1t + \dots + \tfrac1{n-1}$이 $1$ 이하로 내려오는 곳입니다.

## 증명

:::idea
독립이므로 다음 값의 조건부 기댓값은 역사에 달려 있지 않은 상수입니다. 그래서 거꾸로 셈하기가 수의 점화식이 됩니다.
:::

:::hint
(3)에서는 $\omega(t) = n$인 것이 정확히 $c_t(\omega) = 0$이고 $s > t$에서 $c_s(\omega) \ne 0$일 때임을 먼저 보이고, 이긴다는 사건을 시각 $t$까지로 정해지는 보수로 바꾸세요.
:::

:::proof
[[finite-martingale|유한 시각의 마팅게일]]의 (7)의 (i)을 "독립의 등식"이라 부르자. 서로 독립인 확률변수 $X_1, \dots, X_N$과 그것이 정하는 역사의 자료에서, $E$가 시각 $t$까지로 정해지는 사건이고 $0 \le t < N$이면 $\mathbb{E}(\varphi(X_{t+1})\,\chi_E) = \mathbb{E}(\varphi(X_{t+1}))\,P(E)$라는 것이다. $E = \{Z_{\le t} = h\}$로 두고 $P(E) > 0$으로 나누면, 결과의 확률이 모두 양수인 유한한 공간에서
$$
\mathbb{E}\bigl(\varphi(X_{t+1}) \mid Z_{\le t}\bigr) = \mathbb{E}\bigl(\varphi(X_{t+1})\bigr)
$$
라는 상수의 등식이 된다([[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 (1)의 (ii)). [[optimal-stopping-in-finite-time|유한 시각의 최적 정지]]의 번호를 "정지의 (1)"처럼 쓴다.

**1의 증명.** (i) $X_1 \le \max\{X_1, a_1\}$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)에 의해 $a_1 \le a_2$이다. $a_k \le a_{k+1}$이면 $\max\{X_1, a_k\} \le \max\{X_1, a_{k+1}\}$이므로 $a_{k+1} \le a_{k+2}$이다. [[mathematical-induction|귀납법]]으로 나온다.

(ii) $Y_0 = 0$, $1 \le t \le N$에서 $Y_t = X_t$로 두고 그 [[snell-envelope|스넬 포락]]을 $U_0, \dots, U_N$이라 하자. $1 \le t < N$이면
$$
\begin{aligned}
&\mathbb{E}(U_{t+1} \mid Z_{\le t}) = a_{N-t}, \\
&U_t = \max\{X_t, a_{N-t}\}
\end{aligned}
$$
임을 $t = N - 1$에서 시작해 거꾸로 가는 귀납법으로 보인다. 둘째 식은 첫째 식과 스넬 포락의 정의에서 나온다. $t = N - 1$이면 $U_N = X_N$이므로 독립의 등식에 의해 조건부 기댓값은 $\mathbb{E}(X_N) = \mathbb{E}(X_1) = a_1$이다. $t < N - 1$이고 $t + 1$에서 성립하면 $U_{t+1} = \max\{X_{t+1}, a_{N-t-1}\}$이므로 조건부 기댓값은 $\mathbb{E}(\max\{X_{t+1}, a_{N-t-1}\}) = a_{N-t}$이다. 여기서 같은 분포를 갖는 확률변수의 함수는 기댓값이 같다는 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)를 썼다.

따라서 $\mathbb{E}(U_1) = a_N$이다. $N = 1$이면 $U_1 = X_1$이고, $N \ge 2$이면 $U_1 = \max\{X_1, a_{N-1}\}$이기 때문이다. $\tau$의 값이 모두 $1$ 이상이면 $Y_\tau = X_\tau$이고, 정지의 (1)의 (i)을 $t = 1$에 쓰고 기댓값을 취하면 [[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 (1)의 (iv)에 의해 $\mathbb{E}(X_\tau) \le \mathbb{E}(U_1) = a_N$이다. 정지의 (1)의 (ii)에 의해 $\tau_1$에서 등호가 성립한다. $\tau_1(\omega)$는 $1 \le s \le N$이고 $U_s(\omega) = X_s(\omega)$인 가장 작은 $s$이다. $s < N$에서 이 등식은 $X_s(\omega) \ge a_{N-s}$와 같고 $s = N$에서는 늘 성립하므로 $\tau_1 = \sigma$이다.

**2의 증명.** $a_1 = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac72$이다. $a_2$에서는 눈이 $3$ 이하이면 $\frac72$, $4$ 이상이면 눈이므로 $a_2 = \frac16\bigl(3 \cdot \frac72 + 4 + 5 + 6\bigr) = \frac{17}{4}$이다. $4 < \frac{17}{4} < 5$이므로 $a_3 = \frac16\bigl(4 \cdot \frac{17}{4} + 5 + 6\bigr) = \frac{28}{6} = \frac{14}{3}$이다. $N = 3$이면 첫째 눈의 기준은 $a_2 = \frac{17}{4}$이고 둘째 눈의 기준은 $a_1 = \frac72$이며, 눈은 정수이므로 각각 $5$ 이상, $4$ 이상과 같다.

**3의 증명.** [[inversion-code-of-permutation|순열의 역전표]]의 (2)에 의해 $c_1, \dots, c_n$은 서로 독립이고 $P(c_t = 0) = \frac1t$이다. 균등 확률공간이므로 결과의 확률은 모두 양수이다.

(이기는 사건) $\omega(t) = n$인 것은 정확히 $c_t(\omega) = 0$이고 $t < s \le n$인 모든 $s$에서 $c_s(\omega) \ne 0$일 때이다. $\omega(t) = n$이면 $t$번째보다 점수가 높은 대상이 없으므로 $c_t(\omega) = 0$이고, $s > t$이면 앞에 나온 $t$번째가 $s$번째보다 높으므로 $c_s(\omega) \ge 1$이다. 거꾸로 오른쪽이 성립한다고 하고 $\omega(u) = n$이라 하자. 방금 보인 것에 의해 $c_u(\omega) = 0$이므로 $u \le t$이다. $u < t$이면 $u$번째가 $t$번째보다 높아 $c_t(\omega) \ge 1$이 되어 모순이다. 따라서 $u = t$이다.

(보수로 바꾸기) $Y_0 = 0$, $1 \le t \le n$에서 $Y_t = \frac{t}{n}\,\chi_{\{c_t = 0\}}$으로 두자. 이것은 적응된 열이다. $\tau$가 값이 모두 $1$ 이상인 멈춤 시각이면
$$
P(\{\omega : \omega(\tau(\omega)) = n\}) = \mathbb{E}(Y_\tau)
$$
임을 보인다. $1 \le t \le n$에서 $E = \{\tau = t\} \cap \{c_t = 0\}$은 시각 $t$까지로 정해진다. $t \le s \le n$인 $s$에서
$$
E_s = E \cap \{c_{t+1} \ne 0\} \cap \dots \cap \{c_s \ne 0\}
$$
으로 두면($E_t = E$), $E_s$는 시각 $s$까지로 정해지고, $s < n$이면 독립의 등식에 의해 $P(E_{s+1}) = \bigl(1 - \frac{1}{s+1}\bigr)P(E_s) = \frac{s}{s+1}\,P(E_s)$이다. 귀납법에 의해 $P(E_s) = \frac{t}{s}\,P(E)$이고, $s = n$이면
$$
\begin{aligned}
&P(\{\tau = t\} \cap \{\omega : \omega(t) = n\}) \\
&\quad = P(E_n) = \frac{t}{n}\,P(E) \\
&\quad = \mathbb{E}(Y_t\,\chi_{\{\tau = t\}})
\end{aligned}
$$
이다. $1 \le t \le n$에서 모두 더하면 주장이 나온다.

(거꾸로 셈하기) $Y_0, \dots, Y_n$의 스넬 포락을 $U_0, \dots, U_n$이라 하자. 실수 $w_n, w_{n-1}, \dots, w_0$을 $w_n = 0$과, $1 \le t \le n$에서
$$
w_{t-1} = \frac1t\max\Bigl\{\frac tn,\ w_t\Bigr\} + \Bigl(1 - \frac1t\Bigr)w_t
$$
로 정한다. 모두 $0$ 이상이다. $0 \le t \le n$에서 $U_t = \max\{Y_t, w_t\}$임을 거꾸로 가는 귀납법으로 보인다. $t = n$이면 $Y_n \ge 0$이므로 맞다. $1 \le t$에서 맞으면 $U_t$는 $c_t = 0$일 때 $\max\{\frac tn, w_t\}$, 그 밖에 $w_t$이므로 $c_t$의 함수이고, 독립의 등식에 의해 $\mathbb{E}(U_t \mid Z_{\le t-1}) = w_{t-1}$이다. 따라서 $t - 1$에서도 맞다. 특히 $\mathbb{E}(U_1) = w_0$이다.

(값) 먼저 $r - 1 \le t \le n$이고 $t \ge 1$이면 $w_t = \frac tn\,h_t$이다. $t = n$이면 양쪽이 $0$이다. $r \le t \le n$이고 $t \ge 2$이며 $t$에서 성립한다고 하자. $h_t$는 $t$가 커질 때 늘지 않으므로 $h_t \le h_r \le 1$이고 $w_t \le \frac tn$이다. 따라서
$$
\begin{aligned}
w_{t-1} &= \frac1n + \frac{t-1}{t} \cdot \frac tn\,h_t \\
&= \frac{t-1}{n}\Bigl(\frac{1}{t-1} + h_t\Bigr) \\
&= \frac{t-1}{n}\,h_{t-1}
\end{aligned}
$$
이다.

$r = 1$이면 $w_1 = \frac1n\,h_1 \le \frac1n$이므로 $w_0 = \max\{\frac1n, w_1\} = \frac1n = v_n$이다. $r \ge 2$이면 $w_{r-1} = \frac{r-1}{n}\,h_{r-1} = v_n$이고, $r$를 고른 방법에 의해 $h_{r-1} > 1$이므로 $w_{r-1} > \frac{r-1}{n}$이다. $1 \le t \le r - 1$이고 $w_t = w_{r-1}$이면 $\frac tn \le \frac{r-1}{n} < w_t$이므로 $w_{t-1} = \frac1t\,w_t + (1 - \frac1t)\,w_t = w_t$이다. 귀납법에 의해 $0 \le t \le r - 1$에서 $w_t = v_n$이다. 어느 경우에나 $w_0 = v_n$이다.

(i) $\tau$의 값이 모두 $1$ 이상이면 정지의 (1)의 (i)을 $t = 1$에 쓰고 기댓값을 취해 $\mathbb{E}(Y_\tau) \le \mathbb{E}(U_1) = w_0 = v_n$이다.

(ii) 정지의 (1)의 (ii)에 의해 $\tau_1$에서 등호가 성립한다. $\tau_1 = \sigma$임을 보이자. $U_s(\omega) = Y_s(\omega)$인 것은 정확히 $Y_s(\omega) \ge w_s$일 때이다. $1 \le s \le r - 1$이면 $Y_s(\omega) \le \frac sn < v_n = w_s$이므로 성립하지 않는다. $r \le s \le n$이면 $w_s = \frac sn\,h_s \le \frac sn$이므로 $c_s(\omega) = 0$일 때 성립한다. $c_s(\omega) \ne 0$이면 $Y_s(\omega) = 0$이므로 $w_s = 0$, 곧 $h_s = 0$일 때만 성립하고, $s < n$이면 $h_s \ge \frac1s > 0$이므로 $s = n$일 때뿐이다. 따라서 $\tau_1(\omega)$는 $s \ge r$이고 $c_s(\omega) = 0$인 가장 작은 $s$이고, 없으면 $n$이다.

(iii) $n = 4$이면 $h_1 = 1 + \frac12 + \frac13 = \frac{11}{6} > 1$, $h_2 = \frac56 \le 1$이므로 $r = 2$이고 $v_4 = \frac14 \cdot \frac{11}{6} = \frac{11}{24}$이다. $n = 10$이면 통분하여
$$
\begin{aligned}
h_4 &= \frac14 + \frac15 + \dots + \frac19 = \frac{2509}{2520} \le 1, \\
h_3 &= \frac13 + h_4 = \frac{3349}{2520} > 1
\end{aligned}
$$
이고, $h_t$는 $t$가 커질 때 늘지 않으므로 $r = 4$이다. 따라서 $v_{10} = \frac{3}{10} \cdot \frac{3349}{2520} = \frac{3349}{8400}$이다.
:::

## 예시와 반례

:::example[주사위를 네 번까지 던질 수 있을 때]
$\frac{14}{3}$은 $4$보다 크고 $5$보다 작으므로 $a_4 = \frac16\bigl(4 \cdot \frac{14}{3} + 5 + 6\bigr) = \frac{89}{18}$입니다. 첫 눈의 기준은 $a_3 = \frac{14}{3}$이어서 $5$ 이상이면 멈추고, 그다음부터는 세 번 던질 때와 같습니다. 한 번 더 던질 수 있게 되어도 첫 눈에서 멈추는 기준은 세 번일 때와 같이 $5$ 이상입니다.

주사위 $N$개의 눈의 열 위의 [[product-probability-space|곱 확률공간]]에서 좌표 함수가 (1)의 가정을 만족합니다([[independent-random-variables|독립인 확률변수]]의 (6)의 (i)).
:::

:::example[대상이 셋일 때 모든 차례를 적기]
$n = 3$이면 $h_1 = \frac32 > 1$, $h_2 = \frac12$이므로 $r = 2$이고 $v_3 = \frac13 \cdot \frac32 = \frac12$입니다. 첫째를 보내고 그 뒤에 나온 첫 기록을 고르며, 기록이 없으면 셋째를 고릅니다.

| 점수의 차례 | 고르는 점수 |
|---|---|
| $1, 2, 3$ | $2$ |
| $1, 3, 2$ | $3$ |
| $2, 1, 3$ | $3$ |
| $2, 3, 1$ | $3$ |
| $3, 1, 2$ | $2$ |
| $3, 2, 1$ | $1$ |

여섯 가운데 셋에서 $3$을 고릅니다. 무조건 첫째를 고르면 여섯 가운데 둘입니다.
:::

:::counterexample[점수의 평균을 크게 하는 규칙과의 차이]
(3)의 규칙은 가장 좋은 것을 고를 확률을 가장 크게 할 뿐, 고른 점수의 평균까지 가장 크게 하지는 않을 수 있습니다. $n = 5$이면 $r = 3$이고, 차례 $120$가지를 모두 세면 (3)의 규칙으로 고른 점수의 평균은 $\frac{19}{5}$입니다. 둘째나 셋째가 기록이면 그때 고르고, 아니면 앞의 것 가운데 더 좋은 것이 하나 이하인 넷째를 고르고, 그것도 아니면 다섯째를 고르는 규칙에서는 평균이 $\frac{79}{20}$로 더 큽니다.
:::

## 확인 질문

:::check[공정한 동전을 세 번까지 던져 앞면이면 1, 뒷면이면 0을 받고 그만둘 때, (1)의 기댓값은 얼마인가?]
$a_1 = \frac12$, $a_2 = \frac12(1 + \frac12) = \frac34$, $a_3 = \frac12(1 + \frac34) = \frac78$입니다. 앞면이 나오면 그만두고 뒷면이면 계속하는 규칙이고, $\frac78$은 세 번 가운데 앞면이 한 번이라도 나올 확률입니다.
:::

:::check[대상이 둘이면 첫째를 고르는 것과 둘째를 고르는 것 가운데 어느 쪽이 나은가?]
같습니다. $h_1 = 1$이므로 $r = 1$이고, (3)의 (ii)의 규칙은 언제나 기록인 첫째를 고르며 확률은 $v_2 = \frac12$입니다. 언제나 둘째를 고르는 상수인 멈춤 시각에서도 확률은 $\frac12$입니다. 최적 멈춤 시각은 하나가 아닐 수 있습니다.
:::
