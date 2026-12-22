---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1절 Important Distributions, Negative Binomial Distribution 소절 (pp.186–187) — 문제 '성공 횟수로 바꾸어 쓴 음이항분포'의 1번이 쓰는 셈(x 번째가 r 번째 성공인 것은 앞의 x − 1 번에 성공이 r − 1 번이고 x 번째가 성공일 때라는 것)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1절 Permutations, Records 소절과 Definition 3.4 (p.83) — 문제 '역전표 읽기와 마지막 기록', '뒤쪽 절반의 자리에서 나오는 기록'의 기록의 정의"
added: 2026-12-22
---

:::exercise[역전표 읽기와 마지막 기록]
순열은 값의 열 $\sigma(1)\,\sigma(2) \cdots \sigma(n)$으로 적는다. 기호는 [[inversion-code-of-permutation|순열의 역전표]]의 것이다.

1. 순열 $4\,1\,6\,3\,5\,2$의 역전표, 역전의 수, 기록을 구하여라.
2. 역전표가 $(0, 1, 1, 0, 2, 5)$인 순열을 구하여라.
3. $n \ge 2$이고 $S_n$ 위의 균등 확률공간에서 생각하자. $n - 1$과 $n$이 모두 기록일 확률을 구하여라. 또 $1 \le k \le n$인 모든 $k$에서, 가장 큰 기록이 $k$일 확률이 $\tfrac1n$임을 보여라.
:::

:::solution
1. 자리마다 앞에 있는 더 큰 값을 세면 역전표는 $(0, 1, 0, 2, 1, 4)$이다. 예를 들어 넷째 자리의 $3$ 앞에는 더 큰 값 $4$, $6$이 있다. 역전의 수는 합 $8$이고, 기록은 역전표가 $0$인 자리 $1$, $3$이다.

2. 순열의 역전표의 (1)의 (i)에 의해 $\sigma(6) = 6 - 5 = 1$이다. 남은 값 $2, 3, 4, 5, 6$ 가운데 $\sigma(5)$보다 큰 것이 $2$개이므로 $\sigma(5) = 4$이다. 남은 $2, 3, 5, 6$ 가운데 $\sigma(4)$보다 큰 것이 없으므로 $\sigma(4) = 6$이다. 남은 $2, 3, 5$ 가운데 $\sigma(3)$보다 큰 것이 $1$개이므로 $\sigma(3) = 3$이다. 남은 $2, 5$ 가운데 $\sigma(2)$보다 큰 것이 $1$개이므로 $\sigma(2) = 2$이고 $\sigma(1) = 5$이다. 순열은 $5\,2\,3\,6\,4\,1$이다.

3. (4)의 (iii)에 의해 $E_1, \dots, E_n$의 지시확률변수는 서로 독립이고 $P(E_k) = \tfrac1k$이다. 따라서 $n - 1$과 $n$이 모두 기록일 확률은 $\tfrac{1}{n(n - 1)}$이다. 가장 큰 기록이 $k$라는 것은 $k$가 기록이고 $k < j \le n$인 $j$는 모두 기록이 아니라는 뜻이다. 그 확률은
   $$
   \begin{aligned}
   &\frac1k \cdot \frac{k}{k + 1} \cdot \frac{k + 1}{k + 2} \cdots \frac{n - 1}{n} \\
   &\quad = \frac1k \cdot \frac{k}{n} = \frac1n
   \end{aligned}
   $$
   이다. $k = n$이면 곱은 첫 인수 $\tfrac1n$뿐이고 역시 $\tfrac1n$이다. 가장 큰 기록은 값 $n$이 놓인 자리이므로, 이것은 그 자리가 고르게 나온다는 말이다.
:::

:::exercise[평균이 900 인 포아송분포]
$X$가 포아송분포 $\psi_{900}$을 따른다고 하자.

1. $P(X \le 930)$과 $P(870 \le X \le 930)$의 정규 근사값을 $\Phi$로 나타내고, $\Phi(1)$이 약 $0.8413$임을 써서 소수로 어림하여라.
2. [[normal-approximation-of-poisson|포아송분포의 정규 근사]]가 증명해 주는 것은 $P(X \le 930)$이 어느 두 수 사이에 있다는 것인가? 프로그램으로 셈한 값은 약 $0.8453$이다.
3. 이 항목의 (2)로 모든 실수 $x$에서 차가 $\tfrac{1}{20}$ 이하임을 보장할 수 있는 $\lambda$의 범위를 구하여라.
:::

:::solution
1. $\sqrt{900} = 30$이므로 $X \le 930$은 $\tfrac{X - 900}{30} \le 1$이고, $870 \le X \le 930$은 $-1 \le \tfrac{X - 900}{30} \le 1$이다. 근사값은 $\Phi(1)$, 약 $0.841$과 $\Phi(1) - \Phi(-1) = 2\Phi(1) - 1$, 약 $0.683$이다. 이것은 어림이고, 실제 확률과 얼마나 다른지는 아직 말하지 않았다.

2. (2)에 의해 차는 $\tfrac{13}{2 \cdot 30} = \tfrac{13}{60}$ 이하이다. 따라서
   $$
   \begin{aligned}
   \Phi(1) - \tfrac{13}{60} &\le P(X \le 930) \\
   &\le \Phi(1) + \tfrac{13}{60}
   \end{aligned}
   $$
   이다. 왼쪽은 약 $0.625$이고 오른쪽은 $1$보다 크므로, 증명된 것은 이 확률이 약 $0.625$ 이상이라는 것이다. 셈한 값과 $\Phi(1)$의 차는 약 $0.004$로 훨씬 작지만, 그것은 이 정리가 아니라 직접 셈해서 안 것이다.

3. $\tfrac{13}{2\sqrt{\lambda}} \le \tfrac{1}{20}$인 것은 정확히 $\sqrt{\lambda} \ge 130$, 곧 $\lambda \ge 16900$일 때이다.
:::

:::exercise[지수급수를 n 에서 끊을 때의 세 경우]
양의 실수 $c$와 자연수 $n$에 대하여
$$
r_n(c) = \exp(-cn)\sum_{k=0}^{n}\frac{(cn)^k}{k!}
$$
로 두자.

1. $c < 1$이면 $r_n(c)$가 $1$로, $c = 1$이면 $\tfrac12$로, $c > 1$이면 $0$으로 수렴함을 보여라.
2. $a$를 실수라 하자. $n > a^2$인 자연수 $n$에서 $\lambda_n = n + a\sqrt{n}$으로 두면 $\lambda_n > 0$이고, $n$이 커질 때
   $$
   \exp(-\lambda_n)\sum_{k=0}^{n}\frac{\lambda_n^k}{k!}
   $$
   이 $\Phi(-a)$로 수렴함을 보여라.
:::

:::solution
$X$가 $\psi_\lambda$를 따르면 $P(X \le n) = \exp(-\lambda)\sum_{k=0}^{n}\tfrac{\lambda^k}{k!}$이다. $X \le n$은 $\tfrac{X - \lambda}{\sqrt{\lambda}} \le \tfrac{n - \lambda}{\sqrt{\lambda}}$와 같으므로, [[normal-approximation-of-poisson|포아송분포의 정규 근사]]의 (2)에 의해
$$
\begin{aligned}
&\Bigl|P(X \le n) - \Phi\Bigl(\frac{n - \lambda}{\sqrt{\lambda}}\Bigr)\Bigr| \\
&\quad \le \frac{13}{2\sqrt{\lambda}}
\end{aligned}
$$
이다. 이 어림은 모든 $\lambda > 0$에서 성립하므로 $\lambda$가 $n$과 함께 바뀌어도 된다.

1. $\lambda = cn$으로 두면 오른쪽은 $0$으로 수렴하고
   $$
   \frac{n - cn}{\sqrt{cn}} = \frac{1 - c}{\sqrt{c}}\sqrt{n}
   $$
   이다. $c < 1$이면 이 수열은 $\infty$로, $c > 1$이면 $-\infty$로 발산하고, $c = 1$이면 모든 항이 $0$이다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)와 $\Phi(0) = \tfrac12$에 의해 $\Phi$의 값은 차례로 $1$, $0$, $\tfrac12$로 수렴하고 $r_n(c)$도 그러하다. $c = 1$인 경우는 [[poisson-median-limit|지수급수의 앞부분이 차지하는 비율의 극한]]의 (2)이다.

2. $n > a^2$이면 $\sqrt{n} > |a|$이므로 $\lambda_n = \sqrt{n}(\sqrt{n} + a) > 0$이다. $(\lambda_n)$은 $\infty$로 발산하므로 어림의 오른쪽은 $0$으로 수렴한다. 또
   $$
   \begin{aligned}
   \frac{n - \lambda_n}{\sqrt{\lambda_n}} &= \frac{-a\sqrt{n}}{\sqrt{n + a\sqrt{n}}} \\
   &= \frac{-a}{\sqrt{1 + a/\sqrt{n}}}
   \end{aligned}
   $$
   는 $-a$로 수렴하고 $\Phi$는 연속이므로 $\Phi$의 값은 $\Phi(-a)$로 수렴한다. $a = 0$이면 1의 $c = 1$인 경우이다. 1의 세 값 $1$, $\tfrac12$, $0$ 사이를 $\sqrt{n}$ 크기의 차이가 잇는다.
:::

:::exercise[성공 횟수로 바꾸어 쓴 음이항분포]
$r \le N$인 자연수 $r$, $N$과 $0 < p \le 1$, $q = 1 - p$를 두고, $S$는 음이항분포 $\eta_{r,p}$를, $Y$는 이항분포 $b_{N,p}$를 따른다고 하자.

1. $P(S \le N) = P(Y \ge r)$임을 보여라. $N$번의 베르누이 시행에서 $r$번째 성공이 나온 자리로 나누어라.
2. $p = \tfrac12$이면 $P(S \le 2r - 1) = \tfrac12$이고
   $$
   P(S \le 2r) = \frac12 + \frac{C(2r, r)}{2 \cdot 4^r}
   $$
   임을 보여라.
3. [[normal-approximation-of-negative-binomial|음이항분포의 정규 근사]]의 (3)과 2를 써서 $r$이 커질 때 $\tfrac{C(2r, r)}{4^r}$이 $0$으로 수렴함을 보여라.
:::

:::solution
1. 성공 확률이 $p$인 $N$번의 베르누이 시행의 확률공간에서 $r \le x \le N$인 정수 $x$마다, 앞의 $x - 1$번에 성공이 꼭 $r - 1$번이고 $x$번째가 성공인 사건을 $F_x$라 하자. 성공이 $r$번 이상인 결과는 $r$번째 성공이 나온 자리가 하나로 정해지므로, $F_r, \dots, F_N$은 어느 둘도 만나지 않고 그 합집합은 성공이 $r$번 이상인 사건이다. $x \ge 2$이면 앞의 $x - 1$번의 성공 횟수는 $b_{x-1,p}$를 따르고([[binomial-distribution|베르누이 분포와 이항분포]]의 (4)) $x$번째 시행과 독립이므로([[independent-random-variables|독립인 확률변수]]의 (4)의 (i)과 (5))
   $$
   \begin{aligned}
   &P(F_x) \\
   &= C(x - 1, r - 1)\,p^{r-1}q^{x-r} \cdot p \\
   &= \eta_{r,p}(x)
   \end{aligned}
   $$
   이다. $x = 1$이면 $r = 1$이고 $P(F_1) = p = \eta_{1,p}(1)$이다. 모두 더하면 왼쪽은 $P(Y \ge r)$이고 오른쪽은 $P(S \le N)$이다.

2. $N = 2r - 1$이면 $b_{N,1/2}(j) = C(N, j)/2^N$이고, [[binomial-coefficient|이항계수]]의 (3)에 의해 $b_{N,1/2}(j) = b_{N,1/2}(N - j)$이다. $j \ge r$인 것은 정확히 $N - j \le r - 1$일 때이므로 $P(Y \ge r) = P(Y \le r - 1)$이고, 두 확률의 합은 $1$이다. 따라서 1에 의해 $P(S \le 2r - 1) = \tfrac12$이다. 또
   $$
   \begin{aligned}
   P(S = 2r) &= \eta_{r,1/2}(2r) \\
   &= \frac{C(2r - 1, r - 1)}{4^r}
   \end{aligned}
   $$
   이다. 파스칼 규칙과 대칭에 의해
   $$
   \begin{aligned}
   &C(2r, r) \\
   &= C(2r - 1, r - 1) \\
   &\quad + C(2r - 1, r) \\
   &= 2\,C(2r - 1, r - 1)
   \end{aligned}
   $$
   이므로 $P(S = 2r) = \tfrac{C(2r, r)}{2 \cdot 4^r}$이다.

3. $p = \tfrac12$이면 $\eta_{r,1/2}$를 따르는 확률변수의 기댓값은 $2r$이다. (3)에 의해 $r$이 커질 때 $P(S \le 2r)$은 $\Phi(0) = \tfrac12$로 수렴한다. 2에 의해 $\tfrac{C(2r, r)}{2 \cdot 4^r}$은 $0$으로 수렴한다.
:::

:::exercise[역전의 수가 짝수인 순열만 볼 때]
$n \ge 2$이고 $S_n$ 위의 균등 확률공간에서 생각하자. $\operatorname{inv}$와 그 평균 $\tfrac{n(n - 1)}{4}$, 표준편차 $s_n$, 표준화한 $W_n$은 [[normal-approximation-of-inversions|역전의 수의 정규 근사]]의 것이고, $c_k$는 [[inversion-code-of-permutation|순열의 역전표]]의 것이다. $R = \operatorname{inv} - c_2$로 두고, $R(\sigma)$가 짝수이면 $e(\sigma) = 0$, 홀수이면 $e(\sigma) = 1$이라 하자.

1. $c_2$와 $R$가 독립임을 보이고, 모든 $B \subseteq \mathbb{R}$에서 $P_n(c_2 = e,\ R \in B) = \tfrac12P_n(R \in B)$임을 보여라.
2. $\operatorname{inv}(\sigma)$가 짝수인 것은 정확히 $c_2(\sigma) = e(\sigma)$일 때임을 보이고, 역전의 수가 짝수일 확률을 구하여라.
3. $G_n$을 역전의 수가 짝수인 사건이라 하자. 모든 실수 $x$에서 $n$번째 항이 [[conditional-probability|조건부 확률]] $P_n(W_n \le x \mid G_n)$인 수열이 $\Phi(x)$로 수렴함을 보여라.
:::

:::solution
1. 순열의 역전표의 (2)에 의해 $c_1, \dots, c_n$은 서로 독립이다. $c_1 = 0$이므로 $R$는 $c_1$과 $c_3, \dots, c_n$의 합이고($n = 2$이면 $R = 0$), [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 (3)에 의해 $c_2$와 $R$는 독립이다. $c_2$는 $0$과 $1$을 확률 $\tfrac12$씩으로 갖는다. $B$의 원소 가운데 짝수의 집합을 $B_0$, 홀수의 집합을 $B_1$이라 하면
   $$
   \begin{aligned}
   &P_n(c_2 = e,\ R \in B) \\
   &= P_n(c_2 = 0,\ R \in B_0) \\
   &\quad + P_n(c_2 = 1,\ R \in B_1) \\
   &= \tfrac12P_n(R \in B_0) \\
   &\quad + \tfrac12P_n(R \in B_1) \\
   &= \tfrac12P_n(R \in B)
   \end{aligned}
   $$
   이다. $R$의 값은 정수이므로 마지막 등식이 성립한다.

2. $\operatorname{inv} = R + c_2$이고 $R + e$는 짝수이다. $c_2$와 $e$의 값은 $0$이나 $1$이므로, $\operatorname{inv}(\sigma)$가 짝수인 것은 정확히 $c_2(\sigma) = e(\sigma)$일 때이다. 1에서 $B = \mathbb{R}$로 두면 그 확률은 $\tfrac12$이다.

3. $M = \tfrac{n(n - 1)}{4}$, $R' = R + e$로 두자. $R'$은 $R$의 함수이고, $G_n$ 위에서는 $\operatorname{inv} = R'$이다. 1을 $\tfrac{R' - M}{s_n} \le x$가 되는 $R$의 값의 집합 $B$에 쓰면
   $$
   \begin{aligned}
   &P_n(W_n \le x \mid G_n) \\
   &= 2P_n\Bigl(c_2 = e,\ \frac{R' - M}{s_n} \le x\Bigr) \\
   &= P_n\Bigl(\frac{R' - M}{s_n} \le x\Bigr)
   \end{aligned}
   $$
   이다. 그런데 $R' - \operatorname{inv} = e - c_2$의 절댓값은 $1$ 이하이므로 $\tfrac{R' - M}{s_n} = W_n + D_n$이고 $|D_n| \le \tfrac{1}{s_n}$이다. 역전의 수의 정규 근사의 (1)에 의해 $s_n$은 $\infty$로 발산하므로 $D_n$은 $0$으로 확률수렴한다. $W_n$은 그 항목의 (3)에 의해 $\Phi$로 분포수렴하므로, [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (1)에 의해 $W_n + D_n$도 그렇다. 순열의 절반만 골라 보아도 극한은 달라지지 않는다.
:::

:::exercise[뒤쪽 절반의 자리에서 나오는 기록]
자연수 $n$마다 $S_{2n}$ 위의 균등 확률공간에서, $n < k \le 2n$인 기록 $k$의 개수를 $Z_n$이라 하자.

1. $P_n(Z_n = 0) = \tfrac12$임을 보여라.
2. $0 < \operatorname{Var}_n(Z_n) < 1$임을 보이고, $Z_n$을 표준화한 확률변수가 $\Phi$로 분포수렴하지 않음을 보여라.
3. $n \ge 2$에서 $S_{n^2}$ 위의 균등 확률공간을 쓰고 $n < k \le n^2$인 기록 $k$의 개수를 $Z'_n$이라 하자. $Z'_n$의 분산이 $\ln n - \tfrac2n$보다 큼을 보이고, $Z'_n$을 표준화한 확률변수가 $\Phi$로 분포수렴함을 보여라.
:::

:::solution
[[inversion-code-of-permutation|순열의 역전표]]의 (4)에 의해, 기록의 개수는 $k$가 기록인 사건의 지시확률변수의 합이고, 이 지시확률변수들은 서로 독립이며 $k$가 기록일 확률은 $\tfrac1k$이다.

1. $n < k \le 2n$인 $k$가 모두 기록이 아닐 확률은
   $$
   \begin{aligned}
   &\frac{n}{n + 1} \cdot \frac{n + 1}{n + 2} \cdots \frac{2n - 1}{2n} \\
   &\quad = \frac{n}{2n} = \frac12
   \end{aligned}
   $$
   이다.

2. [[variance-of-a-sum|합의 분산]]의 (3)에 의해 분산은 $n < k \le 2n$에서 $\tfrac1k - \tfrac{1}{k^2}$을 더한 것이다. $k \ge 2$이므로 각 항은 양수이고, 항은 $n$개이며 모두 $\tfrac{1}{n + 1}$보다 작으므로 합은 $1$보다 작다. $W_n$을 $Z_n$을 표준화한 확률변수, $t_n$을 $Z_n = 0$일 때의 $W_n$의 값이라 하면, 모든 $n$에서 $P_n(W_n = t_n) = \tfrac12$이다. $W_n$이 $\Phi$로 분포수렴한다고 하자. [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (1)에 의해 어떤 $n$에서는 모든 실수 $t$에서 $|P_n(W_n \le t) - \Phi(t)| \le \tfrac18$이다. 이 $n$에서 $s < t_n$이면
   $$
   \begin{aligned}
   \tfrac12 &\le P_n(W_n \le t_n) \\
   &\quad - P_n(W_n \le s) \\
   &\le \Phi(t_n) - \Phi(s) + \tfrac14
   \end{aligned}
   $$
   이다. $\Phi$는 연속이므로 $s$를 $t_n$에 가깝게 잡으면 $\Phi(t_n) - \Phi(s) < \tfrac14$이 되어 어긋난다.

3. 분산은 $n < k \le n^2$에서 $\tfrac1k - \tfrac{1}{k^2}$을 더한 것이고, $n \ge 2$이면 그런 $k$가 있으므로 양수이다. [[harmonic-sum-and-euler-constant|조화수와 오일러–마스케로니 상수]]의 (2)에 의해
   $$
   \begin{aligned}
   \sum_{k=n+1}^{n^2}\frac1k &> \ln(n^2) + \gamma_E \\
   &\quad - \Bigl(\ln n + \gamma_E + \frac1n\Bigr) \\
   &= \ln n - \frac1n
   \end{aligned}
   $$
   이다. 또 $\tfrac{1}{k^2} < \tfrac{1}{k - 1} - \tfrac1k$이므로 $\tfrac{1}{k^2}$의 합은 $\tfrac1n - \tfrac{1}{n^2} < \tfrac1n$이다. 따라서 분산은 $\ln n - \tfrac2n$보다 크고 $\infty$로 발산한다. 지시확률변수와 그 기댓값의 차는 절댓값이 $1$ 이하이므로, 표준편차를 $s$라 하면 [[berry-esseen-theorem|베리–에센 정리]]의 (3)에 의해 표준화한 확률변수의 누적분포함수와 $\Phi$의 차는 모든 점에서 $\tfrac{8}{s}$ 이하이다. 이것이 $0$으로 수렴하므로 $\Phi$로 분포수렴한다. 자리를 $n$에서 $2n$까지 보면 기록이 너무 드물고, $n^2$까지 보면 기록의 개수의 분산이 끝없이 커진다.
:::
