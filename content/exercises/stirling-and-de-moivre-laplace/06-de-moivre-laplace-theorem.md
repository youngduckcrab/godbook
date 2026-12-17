---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, 연습문제 9 의 (c) (p.339) — 문제 '$np$에서 $\\sqrt{n}$ 안에 드는 확률'과 같은 발상(성공 횟수가 $np$에서 $\\sqrt{n}$의 상수배만큼 떨어진 범위의 확률의 극한을 표준화한 자리의 범위로 바꿔 구한다). 출처는 $p = 0.8$에서 한쪽 범위 $S_n < 0.8n + 0.8\\sqrt{n}$을 묻고, 이 문제는 모든 $p$에서 양쪽 범위 $|k - np| \\le \\sqrt{n}$의 극한과 그 $p$에 대한 최솟값을 묻는다"
added: 2026-12-17
---

:::exercise[동전 $16$번에서 두 확률]
공정한 동전을 $16$번 던지는 베르누이 시행($n = 16$, $p = 1/2$)에서 성공 횟수를 $k$라 하자.

1. $-1 \le (k - 8)/2 \le 1$일 확률과 $-1 < (k - 8)/2 < 1$일 확률을 기약분수로 구하라.
2. 두 확률이 $\Phi(1) - \Phi(-1)$의 서로 반대쪽에 있음을 보여라.
3. $a = -1$, $b = 1$에서 [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (2)의 가정이 $n = 16$에서 성립하지만 그 오른쪽은 $1$보다 큼을 보여라.
:::

:::solution
$np = 8$이고 $\sqrt{npq} = \sqrt{4} = 2$이다.

**1.** $-1 \le (k - 8)/2 \le 1$인 것은 정확히 $6 \le k \le 10$일 때이고, $-1 < (k - 8)/2 < 1$인 것은 정확히 $6 < k < 10$, 곧 정수로 $7 \le k \le 9$일 때이다. [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (1)에 의해 각 확률은 그 $k$에서의 $b_{16,1/2}(k) = C(16, k)/2^{16}$의 합이다. $C(16, 6) = C(16, 10) = 8008$, $C(16, 7) = C(16, 9) = 11440$, $C(16, 8) = 12870$이므로
$$
\begin{aligned}
P\Bigl(-1 \le \frac{k - 8}{2} \le 1\Bigr) &= \frac{51766}{65536} \\
&= \frac{25883}{32768}, \\
P\Bigl(-1 < \frac{k - 8}{2} < 1\Bigr) &= \frac{35750}{65536} \\
&= \frac{17875}{32768}
\end{aligned}
$$
이다. 소수로는 $0.78988\ldots$과 $0.54550\ldots$이다.

**2.** [[normal-cumulative-function-values|표준정규 누적함수의 값의 어림]]의 (3)에 의해 $2/3 < \Phi(1) - \Phi(-1) < 3/4$이다. $25883 > 24576 = \frac34 \cdot 32768$이므로 첫째 확률은 $3/4$보다 크고, $3 \cdot 17875 = 53625 < 65536 = 2 \cdot 32768$이므로 둘째 확률은 $2/3$보다 작다. 따라서
$$
\frac{17875}{32768} < \Phi(1) - \Phi(-1) < \frac{25883}{32768}
$$
이다. 같은 정리의 (3)에 의해 두 확률의 수열은 $n$이 커질 때 같은 극한 $\Phi(1) - \Phi(-1)$로 가지만, $n = 16$에서는 끝점의 격자 점 $k = 6$, $10$이 들어가는지에 따라 극한의 양쪽으로 갈라진다.

**3.** $A = \max(1, 1) = 1$이고 $\sqrt{npq} = 2 \ge 2A$이므로 가정이 성립한다. $s = 2$이므로 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 $B_{16}(1) = (3/2 + 1)/2 + 1/24 = 31/24$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $\exp(31/24) - 1 \ge 31/24$이고, 표준정규 누적함수의 값의 어림의 (1)에 의해 $1/\sqrt{2\pi} > 39/100$이다. 따라서 (2)의 오른쪽의 첫째 항만으로도
$$
\begin{aligned}
&\frac{\exp(31/24) - 1}{\sqrt{2\pi}}\Bigl(2 + \frac12\Bigr) \\
&\quad > \frac{31}{24} \cdot \frac{39}{100} \cdot \frac52 = \frac{6045}{4800} > 1
\end{aligned}
$$
이고, 둘째 항은 양수이므로 오른쪽은 $1$보다 크다. 이 $n$에서 정리의 명시적 어림은 아무것도 보장하지 않는다.
:::

:::exercise[가운데가 격자 점이 아닌 격자 합]
[[binomial-sums-as-riemann-sums|표준정규 밀도함수의 격자 합]]의 기호를 $s = 4$, $c = 21/2$, $a = -1$, $b = 3/5$에 쓴다.

1. $k_0$, $k_1$, $K$와 격자 점 $x_k$($k \in K$)를 구하고, 그 항목의 (1)의 (ii)와 (iii)의 부등식을 확인하라.
2. $\frac{1}{s}\sum_{k \in K}\varphi(x_k)$를 $\varphi$의 값 네 개로 나타내고, 그 값과 $\Phi(3/5) - \Phi(-1)$의 차를 계산해 그 항목의 (2)의 위 끝과 견주어라.
:::

:::solution
**1.** $c + as = 21/2 - 4 = 13/2$이므로 $k_0 = -\lfloor -13/2 \rfloor = -(-7) = 7$이고, $c + bs = 21/2 + 12/5 = 129/10$이므로 $k_1 = \lfloor 129/10 \rfloor = 12$이다. 여기서 [[floor-function|바닥 함수]]의 (1)에 의해 $-7 \le -13/2 < -6$, $12 \le 129/10 < 13$이다. 그 항목의 (1)의 (i)과 (iii)에 의해 $K = \{7, 8, \dots, 12\}$이고 $|K| = 6$이다. $x_k = (k - 21/2)/4 = (2k - 21)/8$이므로 격자 점은 차례로
$$
-\frac78,\ -\frac58,\ -\frac38,\ -\frac18,\ \frac18,\ \frac38
$$
이다. (1)의 (ii): $a = -1 \le -7/8 < -1 + 1/4 = -3/4$이고 $b - 1/s = 7/20 < 3/8 \le 3/5 = b$이다. (1)의 (iii): $|K| = 6 \le (b - a)s + 1 = \frac85 \cdot 4 + 1 = \frac{37}{5}$이다.

**2.** [[standard-normal-density|표준정규 밀도함수]]의 (1)에 의해 $\varphi(-x) = \varphi(x)$이므로
$$
\begin{aligned}
&\frac14\sum_{k \in K}\varphi(x_k) \\
&\quad = \frac14\Bigl(2\varphi\bigl(\tfrac18\bigr) + 2\varphi\bigl(\tfrac38\bigr) \\
&\qquad\quad + \varphi\bigl(\tfrac58\bigr) + \varphi\bigl(\tfrac78\bigr)\Bigr)
\end{aligned}
$$
이다. 계산하면 이 값은 $0.533900\ldots$이고 $\Phi(3/5) - \Phi(-1) = 0.567091\ldots$이어서 차는 $-0.033191\ldots$이다. 그 항목의 (2)가 허락하는 차는 $(b - a + 3)/(s\sqrt{2\pi}) = 4.6/(4\sqrt{2\pi}) = 0.458783\ldots$이다. 격자 점 $3/8$에서 오른쪽 끝 $3/5$까지는 격자 간격 $1/4$의 절반($1/8$)보다 넓은 $9/40$이 남아, 합이 그 부분의 넓이를 덜 센다.
:::

:::exercise[공정한 동전에서 절반 이하일 확률]
$n$을 자연수라 하고, [[one-sided-de-moivre-laplace|드무아브르–라플라스 정리의 한쪽 꼴]]의 집합 $J_n(0)$을 $p = 1/2$에 쓴다.

1. $n$이 홀수이면 $\sum_{k \in J_n(0)} b_{n,1/2}(k) = 1/2$이고, $n$이 짝수이면 $\sum_{k \in J_n(0)} b_{n,1/2}(k) = \frac12 + \frac12\,b_{n,1/2}(n/2)$임을 보여라.
2. 1과 그 항목의 (2)로, $n$번째 항이 $\sum_{k \in J_n(0)} b_{n,1/2}(k)$인 수열이 $1/2$로 수렴함을 보여라. 이 길은 표준정규 누적함수의 값을 쓰지 않는다.
:::

:::solution
$b = b_{n,1/2}$로 쓴다. $x_k = (k - n/2)/s$이고 $s > 0$이므로 $x_k \le 0$인 것은 정확히 $k \le n/2$일 때이다. 따라서 $L = J_n(0) = \{k \in \{0, \dots, n\} : k \le n/2\}$이다. $R = \{k \in \{0, \dots, n\} : k \ge n/2\}$, $M = L \cap R = \{k \in \{0, \dots, n\} : k = n/2\}$로 둔다. 아래에서 합의 성질은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**1.** $k \in \{0, \dots, n\}$이면 [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(n, k) = C(n, n - k)$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (i)에 의해 $(1/2)^k(1/2)^{n-k} = (1/2)^n$이므로 $b(k) = C(n, k)(1/2)^n = b(n - k)$이다.

$k$에 $n - k$를 대응시키는 함수는 $L$에서 $R$로 가는 함수이고($k \le n/2$이면 $n - k \ge n/2$), 같은 식이 $R$에서 $L$로 가는 역함수를 주므로 전단사이다. 유한집합 위의 합의 (3)에 의해
$$
\sum_{k \in R} b(k) = \sum_{k \in L} b(n - k) = \sum_{k \in L} b(k)
$$
이다. 또 $L$과 $R - L = \{k : k > n/2\}$는 서로소이고 합집합이 $\{0, \dots, n\}$이며, $R - L$과 $M$은 서로소이고 합집합이 $R$이다. 유한집합 위의 합의 (5)의 (i)과 [[binomial-distribution|베르누이 분포와 이항분포]]의 (2)의 (iii)에 의해
$$
\begin{aligned}
1 &= \sum_{k \in L} b(k) + \sum_{k \in R - L} b(k), \\
\sum_{k \in R} b(k) &= \sum_{k \in R - L} b(k) + \sum_{k \in M} b(k)
\end{aligned}
$$
이다. 세 식을 합치면 $\sum_{k \in L} b(k) = 1 - \sum_{k \in L} b(k) + \sum_{k \in M} b(k)$, 곧
$$
\sum_{k \in L} b(k) = \frac12 + \frac12\sum_{k \in M} b(k)
$$
이다. $n$이 홀수이면 $n/2$는 정수가 아니므로([[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $n = 2a$인 정수 $a$가 없다) $M = \emptyset$이고 합은 $0$이다(유한집합 위의 합의 (1)의 (ii)). $n$이 짝수이면 $M = \{n/2\}$이고 합은 $b(n/2)$이다(같은 항목의 (1)의 (iii)).

**2.** $M = \{k \in \{0, \dots, n\} : x_k = 0\}$이고, 이것은 그 항목의 (2)의 집합 $J_n(0) - J^<_n(0)$이다. 그 항목의 (2)에 의해 $n$번째 항이 $\sum_{k \in M} b_{n,1/2}(k)$인 수열은 $0$으로 수렴한다. 1에 의해 구하는 수열의 $n$번째 항은 $\frac12 + \frac12\sum_{k \in M} b_{n,1/2}(k)$이므로, [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 그 수열은 $\frac12 + \frac12 \cdot 0 = \frac12$로 수렴한다.

계산하면 $n = 8$에서 합은 $\frac12 + \frac12 \cdot \frac{70}{256} = \frac{163}{256}$이고, $n = 9$에서는 정확히 $\frac12$이다.
:::

:::exercise[$np$에서 $\sqrt{n}$ 안에 드는 확률]
$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하고, 자연수 $n$마다 성공 확률이 $p$인 $n$번의 베르누이 시행에서 성공 횟수를 $k$라 하자.

1. $n$번째 항이 $P(|k - np| \le \sqrt{n})$인 수열이 $2\Phi\bigl(1/\sqrt{pq}\bigr) - 1$로 수렴함을 보여라. 여기서 $P(|k - np| \le \sqrt{n})$는 사건 $\{\omega : |k(\omega) - np| \le \sqrt{n}\}$의 확률이다.
2. 1의 극한은 모든 $p$에서 $2\Phi(2) - 1$ 이상이고, 등호는 정확히 $p = 1/2$일 때임을 보여라. 따라서 어느 $p$에서든 충분히 큰 $n$에서 $P(|k - np| \le \sqrt{n}) > 15/16$이다.
:::

:::solution
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

**1.** $c = 1/\sqrt{pq}$로 두자. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{npq} = \sqrt{n}\sqrt{pq}$이므로 $\sqrt{n} = c\sqrt{npq}$이다. $\sqrt{npq} > 0$이므로 $|k(\omega) - np| \le \sqrt{n}$은 $\bigl|(k(\omega) - np)/\sqrt{npq}\bigr| \le c$와 같은 조건이고, [[absolute-value|절댓값]]의 (7)에 의해 이것은 다시
$$
-c \le \frac{k(\omega) - np}{\sqrt{npq}} \le c
$$
와 같은 조건이다. 곧 두 사건은 같은 집합이다. $-c < c$이므로 [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (3)에 의해 그 확률의 수열은 $\Phi(c) - \Phi(-c)$로 수렴하고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 이것은 $\Phi(c) - (1 - \Phi(c)) = 2\Phi(c) - 1$이다.

**2.** $\frac14 - pq = \frac14 - p + p^2 = \bigl(p - \frac12\bigr)^2 \ge 0$이므로 $0 < pq \le 1/4$이고, 등호는 정확히 $p = 1/2$일 때이다. 제곱근의 존재의 (2)에 의해 $\sqrt{pq} \le \sqrt{1/4} = 1/2$(등호도 같은 조건)이므로 $c = 1/\sqrt{pq} \ge 2$이고, 등호는 정확히 $p = 1/2$일 때이다. 표준정규 누적함수의 (4)에 의해 $\Phi$는 순증가이므로 $2\Phi(c) - 1 \ge 2\Phi(2) - 1$이고, 등호는 정확히 $c = 2$, 곧 $p = 1/2$일 때이다.

[[normal-cumulative-function-values|표준정규 누적함수의 값의 어림]]의 (4)에 의해 $\Phi(2) - \Phi(-2) > 15/16$이고, 이것은 표준정규 누적함수의 (3)에 의해 $2\Phi(2) - 1$이다. 따라서 극한 $L_p = 2\Phi(c) - 1$은 $15/16$보다 크다. $\varepsilon = L_p - 15/16 > 0$으로 두면 1의 수렴에 의해 자연수 $N$이 있어 $n \ge N$이면 $P(|k - np| \le \sqrt{n}) > L_p - \varepsilon = 15/16$이다.

계산하면 $p = 1/2$에서 극한은 $0.954499\ldots$, $p = 3/10$에서 $c = 2.18217\ldots$이고 극한은 $0.970903\ldots$이다. $p = 3/10$, $n = 2500$에서 실제 확률은 $0.972500\ldots$이다.
:::

:::exercise[$np$에서 상수만큼 옮긴 한쪽 확률]
$p$를 $0 < p < 1$인 실수, $q = 1 - p$, $c$를 실수라 하고, 자연수 $n$마다
$$
\begin{gathered}
S_n = \sum_{k \in E_n} b_{n,p}(k), \\
E_n = \{k \in \{0, \dots, n\} : k \le np + c\}
\end{gathered}
$$
로 두자. $(S_n)$이 $1/2$로 수렴함을 보여라. 곧 $np$를 고정된 수만큼 옮긴 자리 아래의 확률은 $c$에 상관없이 $1/2$로 간다.
:::

:::solution
$s = \sqrt{npq}$, $x_k = (k - np)/s$로 쓰고, $J_n(\cdot)$은 [[one-sided-de-moivre-laplace|드무아브르–라플라스 정리의 한쪽 꼴]]의 것이다. $s > 0$이므로 $k \le np + c$인 것은 정확히 $x_k \le c/s$일 때이다. 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

$\varepsilon$을 양의 실수라 하고 $\delta = \varepsilon$으로 둔다.

*$s$가 큰 $n$.* $N_1 = \lfloor c^2/(\delta^2 pq) \rfloor + 1$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $N_1$은 자연수이고 $n \ge N_1$이면 $npq > c^2/\delta^2$이므로 $s\delta > |c|$이다(양변이 $0$ 이상이므로 [[square-root-exists|제곱근의 존재]]의 (2)). 따라서 $-\delta < c/s < \delta$이다.

*포함 관계.* $n \ge N_1$이면 $x_k \le -\delta$인 $k$는 $x_k \le c/s$이고, $x_k \le c/s$인 $k$는 $x_k \le \delta$이므로 $J_n(-\delta) \subseteq E_n \subseteq J_n(\delta)$이다. [[binomial-distribution|베르누이 분포와 이항분포]]의 (1)에 의해 이항확률은 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해
$$
\sum_{k \in J_n(-\delta)} b_{n,p}(k) \le S_n \le \sum_{k \in J_n(\delta)} b_{n,p}(k)
$$
이다.

*극한.* 그 항목의 (3)에 의해 양쪽의 수열은 $\Phi(-\delta)$와 $\Phi(\delta)$로 수렴하므로, 자연수 $N_2$가 있어 $n \ge N_2$이면 왼쪽은 $\Phi(-\delta) - \varepsilon$보다 크고 오른쪽은 $\Phi(\delta) + \varepsilon$보다 작다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 $\Phi(0) = 1/2$이고, 그 (4)에 의해 $|\Phi(\pm\delta) - \Phi(0)| \le \delta/\sqrt{2\pi} < \delta$이다($\sqrt{2\pi} > 1$). 따라서 $n \ge \max(N_1, N_2)$이면
$$
\frac12 - 2\varepsilon < S_n < \frac12 + 2\varepsilon
$$
이다. $\varepsilon$은 아무 양수였으므로 $(S_n)$은 $1/2$로 수렴한다.

계산하면 $p = 1/2$, $c = 3$에서 $S_{100} = 0.757940\ldots$, $S_{10000} = 0.527902\ldots$, $S_{10^6} = 0.502792\ldots$이다. 수렴은 느리다. $c/s$가 $0$으로 가는 빠르기가 $1/\sqrt{n}$이기 때문이다.
:::

:::exercise[꼬리의 어림 $1/A^2$이 등호가 되는 경우]
$p$를 $0 < p < 1$인 실수, $n$을 자연수, $A$를 양의 실수라 하고, [[one-sided-de-moivre-laplace|드무아브르–라플라스 정리의 한쪽 꼴]]의 (1)의 합
$$
T = \sum_{k \in \{0, \dots, n\},\ |x_k| \ge A} b_{n,p}(k)
$$
을 생각한다($x_k = (k - np)/\sqrt{npq}$). 그 항목의 (1)에 의해 $T \le 1/A^2$이다.

1. $T = 1/A^2$인 것은 정확히 $(n, p, A)$가 $(1, 1/2, 1)$이거나 $(2, 1/2, \sqrt{2})$일 때임을 보여라.
2. $(n, p, A) = (2, 1/2, \sqrt2)$이면 $T$는 극한의 꼬리 $2\bigl(1 - \Phi(\sqrt2)\bigr)$보다 큼을 보여라. 따라서 "모든 $n$에서 $T \le 2(1 - \Phi(A))$"는 성립하지 않는다.
:::

:::solution
**1.** $s = \sqrt{npq}$로 두고, 이산 확률공간 $(\{0, \dots, n\}, b_{n,p})$의 확률을 $P$, $j$에서의 값이 $j$인 함수를 $X$로 쓴다. $\{0, \dots, n\}$의 부분집합 $B$에서 $\{X \in B\} = B$이므로 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $P(X \in B) = \sum_{j \in B} b_{n,p}(j)$이고, 특히 $X$는 이항분포 $b_{n,p}$를 따른다. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)에 의해 $\mu = \mathbb{E}(X) = np$이고, [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}(X) = s^2$이다. $\varepsilon = As > 0$으로 두면 $|x_j| \ge A$인 것은 정확히 $|j - \mu| \ge \varepsilon$일 때이므로 $T = P(|X - \mu| \ge \varepsilon)$이다.

$T = 1/A^2$인 것은 정확히 $\varepsilon^2 T = s^2 = \operatorname{Var}(X)$일 때이고, [[chebyshev-inequality|체비쇼프 부등식]]의 (3)에 의해 이것은 정확히 $P(X \in S) = 1$일 때이다. 여기서 $S = \{\mu - \varepsilon, \mu, \mu + \varepsilon\}$이다. [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (2)에 의해 모든 $j \in \{0, \dots, n\}$에서 $b_{n,p}(j) > 0$이다. 그런 $j$ 하나가 $S$에 들지 않으면 $\{X \in S\} = \{0, \dots, n\} \cap S$는 $\{0, \dots, n\} - \{j\}$의 부분집합이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)과 (ii), (1)의 (iii)에 의해 $P(X \in S) \le 1 - b_{n,p}(j) < 1$이다. 거꾸로 $\{0, \dots, n\} \subseteq S$이면 $\{X \in S\}$는 표본공간 전체이므로 $P(X \in S) = 1$이다. 따라서 $T = 1/A^2$인 것은 정확히 $\{0, \dots, n\} \subseteq S$일 때이다.

$S$의 원소는 많아야 셋이고 $\{0, \dots, n\}$의 원소는 $n + 1$개이므로 $n \ge 3$이면 포함되지 않는다.

*$n = 1$.* $\mu = p$는 $0$도 $1$도 아니므로 $0$과 $1$은 $\mu - \varepsilon$이나 $\mu + \varepsilon$이어야 하고, $0 < 1$이므로 $0 = p - \varepsilon$, $1 = p + \varepsilon$이다. 곧 $p = 1/2$, $\varepsilon = 1/2$이다. $s = \sqrt{1/4} = 1/2$이므로 $A = \varepsilon/s = 1$이다. 거꾸로 $(1, 1/2, 1)$이면 $S = \{0, 1/2, 1\} \supseteq \{0, 1\}$이다.

*$n = 2$.* 세 원소 $0 < 1 < 2$가 모두 $S$에 들어야 하므로 $S = \{0, 1, 2\}$이고 순서를 맞추면 $\mu - \varepsilon = 0$, $\mu = 1$, $\mu + \varepsilon = 2$이다. 곧 $2p = 1$, $\varepsilon = 1$이다. $s = \sqrt{1/2}$이므로 $A = 1/\sqrt{1/2} = \sqrt2$이다. 거꾸로 $(2, 1/2, \sqrt2)$이면 $S = \{0, 1, 2\}$이다.

**2.** $(2, 1/2, \sqrt2)$이면 $x_0 = -\sqrt2$, $x_1 = 0$, $x_2 = \sqrt2$이므로 $T = b_{2,1/2}(0) + b_{2,1/2}(2) = 1/4 + 1/4 = 1/2$이다. 한편 [[gaussian-tail-bounds|정규분포의 꼬리 어림]]의 (2)에 의해
$$
1 - \Phi(\sqrt2) \le \frac{\varphi(\sqrt2)}{\sqrt2} = \frac{\exp(-1)}{\sqrt{2\pi}\,\sqrt2}
$$
이다. [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e = \exp(1) > 2$이므로 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(-1) = e^{-1} < 1/2$이고, [[normal-cumulative-function-values|표준정규 누적함수의 값의 어림]]의 (1)에 의해 $1/\sqrt{2\pi} < 5/12$이며, $1 < \sqrt2$이다. 따라서 $1 - \Phi(\sqrt2) < 5/24$이고 $2\bigl(1 - \Phi(\sqrt2)\bigr) < 5/12 < 1/2 = T$이다.

계산하면 $2\bigl(1 - \Phi(\sqrt2)\bigr) = 0.157299\ldots$이다. 체비쇼프의 위 끝 $1/A^2$은 어떤 $n$에서는 그대로 맞으므로, 모든 $n$에서 성립하는 위 끝으로서는 더 줄일 수 없다.
:::
