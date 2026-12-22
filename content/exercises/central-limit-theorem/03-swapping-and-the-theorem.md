---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.2절 Central Limit Theorem for Discrete Independent Trials, 연습문제 9번 (p.355) — 문제 '기댓값에서 떨어진 문턱'과 같은 발상('Prove the Law of Large Numbers using the Central Limit Theorem'). 이 문제는 제곱근보다 빨리 멀어지는 문턱 bₙ 의 확률의 극한을 구하고, bₙ 이 n 의 상수배인 경우를 따로 말하지 않는다"
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, 연습문제 7번 (p.151) — 문제 '쌍마다 독립인 부호의 합'에서 k = 2 인 경우와 같은 발상(동전 두 번에서 쌍마다 독립이지만 서로 독립은 아닌 세 사건). 이 문제는 부호 k 개로 만든 곱 2ᵏ − 1 개의 합의 분포를 구해 중심극한정리의 결론이 깨지는 것을 보인다"
added: 2026-12-22
---

:::exercise[값이 0, 1, 4 인 확률변수의 합]
$T = \{0, 1, 4\}$이고 $\nu(0) = \tfrac12$, $\nu(1) = \tfrac13$, $\nu(4) = \tfrac16$이라 하자. $S_n$은 [[central-limit-theorem|중심극한정리]]의 가정과 같이 서로 독립이고 $(T, \nu)$를 따르는 확률변수 $n$개의 합이다.

1. $\mu$와 $v$를 구하여라.
2. $P_n(S_n \le n + \sqrt{2n})$의 극한을 $\Phi$의 값으로 나타내어라. $n = 2$일 때 이 확률의 정확한 값을 구하여라.
3. $P_n\bigl(S_n > \tfrac n2\bigr)$의 극한을 구하여라.
:::

:::solution
1. $\mu = \tfrac13 + \tfrac46 = 1$이고, $\sum_{t \in T} t^2\,\nu(t) = \tfrac13 + \tfrac{16}{6} = 3$이므로 [[variance|분산]]의 (5)의 (ii)에 의해 $v = 3 - 1 = 2$이다.

2. $\sigma\sqrt{n} = \sqrt{2n}$이므로 $S_n \le n + \sqrt{2n}$인 것은 정확히 표준화한 합이 $1$ 이하일 때이다. 중심극한정리의 (1)에 의해 극한은 $\Phi(1)$이다.

   $n = 2$이면 $n + \sqrt{2n} = 4$이다. 두 확률변수를 $X$, $Y$라 하면 $X + Y > 4$인 것은 정확히 두 값 가운데 하나가 $4$이고 다른 하나가 $1$이거나, 둘 다 $4$일 때이다. 그 확률은
   $$
   2 \cdot \frac16 \cdot \frac13 + \frac16 \cdot \frac16 = \frac{5}{36}
   $$
   이므로 $P_2(S_2 \le 4) = \tfrac{31}{36}$이다.

3. $S_n \le \tfrac n2$이면 $\tfrac1nS_n \le \tfrac12$이고 $\bigl|\tfrac1nS_n - 1\bigr| \ge \tfrac12$이다. [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)을 $\varepsilon = \tfrac12$에 쓰면 $P_n(S_n \le \tfrac n2) \le \tfrac{2}{n/4} = \tfrac8n$이므로 $P_n(S_n > \tfrac n2) \ge 1 - \tfrac8n$이고, 극한은 $1$이다. 문턱을 $n$의 상수배만큼 옮기면 극한은 $\Phi$의 값이 아니라 $0$이나 $1$이 된다.
:::

:::exercise[앞쪽 절반의 합과 뒤쪽 절반의 합]
$(T, \nu)$, $\mu$, $v$, $\sigma$는 [[central-limit-theorem|중심극한정리]]의 것이고 $v > 0$이라 하자. 자연수 $n$마다 이산 확률공간 위에 서로 독립이고 모두 $(T, \nu)$를 따르는 확률변수 $X_{n,1}, \dots, X_{n,2n}$이 정해져 있다고 하고
$$
\begin{aligned}
A_n &= X_{n,1} + \cdots + X_{n,n}, \\
B_n &= X_{n,n+1} + \cdots + X_{n,2n}
\end{aligned}
$$
으로 두자.

1. $1 \le i \le n$인 $i$에서 $D_{n,i} = X_{n,i} - X_{n,n+i}$로 두면, $D_{n,1}, \dots, D_{n,n}$은 서로 독립이고 모든 $n$, $i$의 $D_{n,i}$가 같은 분포를 가지며 기댓값이 $0$, 분산이 $2v$임을 보여라.
2. $\dfrac{A_n - B_n}{\sigma\sqrt{2n}}$이 $\Phi$로 분포수렴함을 보여라.
3. $P_n(A_n > B_n)$과 $P_n(A_n = B_n)$의 극한을 구하여라.
:::

:::solution
1. $1 \le i \le n$마다 $I_i = \{i, n + i\}$로 두면 이 집합들은 어느 둘도 만나지 않는다. $g$에서의 값이 $g(i) - g(n + i)$인 함수는 [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 (1)의 (iii)에 의해 $I_i$의 좌표로 정해지므로, 그 (2)에 의해 $D_{n,1}, \dots, D_{n,n}$은 서로 독립이다.

   모든 $n$, $i$와 $x, y \in T$에서 $P_n(X_{n,i} = x, X_{n,n+i} = y) = \nu(x)\,\nu(y)$이므로 두 확률변수의 결합분포는 $n$과 $i$에 따라 달라지지 않는다. [[joint-distribution|결합분포와 주변분포]]의 (4)에 의해 그 차 $D_{n,i}$의 분포도 그렇다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 기댓값은 $\mu - \mu = 0$이고, [[variance-of-a-sum|합의 분산]]의 (1)에 의해 분산은 $v + v = 2v$이다.

2. $T'$을 $D_{1,1}$의 값의 집합, $\nu'$을 그 분포라 하자. 1과 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (i)에 의해 모든 $D_{n,i}$가 $(T', \nu')$을 따르고, $D_{1,1}$의 분산이 있으므로 $\sum_{t \in T'} t^2\,\nu'(t) < \infty$이다. $A_n - B_n = D_{n,1} + \cdots + D_{n,n}$이므로 중심극한정리의 (1)을 기댓값 $0$, 분산 $2v > 0$인 $(T', \nu')$에 쓰면 $(A_n - B_n)/(\sqrt{2v}\sqrt{n})$이 $\Phi$로 분포수렴한다. $\sqrt{2v}\sqrt{n} = \sigma\sqrt{2n}$이다.

3. 2와 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)을 $t = 0$에 쓰면 $P_n(A_n > B_n)$은 $1 - \Phi(0) = \tfrac12$로, $P_n(A_n = B_n)$은 $0$으로 수렴한다.
:::

:::exercise[값의 범위로 누르는 절대 셋째 적률]
$X$를 이산 확률공간 위의 확률변수, $\mu = \mathbb{E}(X)$라 하고, 실수 $A$가 모든 $\omega$에서 $|X(\omega) - \mu| \le A$를 만족한다고 하자. $\sigma^2 = \operatorname{Var}(X) > 0$이라 하자($\sigma > 0$).

1. $\mathbb{E}(|X - \mu|^3) \le A\sigma^2$이고 $\sigma \le A$임을 보여라.
2. $X_1, \dots, X_n$이 서로 독립이고 모두 $X$와 같은 분포를 가지며 $W = \tfrac{1}{\sigma\sqrt{n}}(X_1 + \cdots + X_n - n\mu)$라 하자. $T_n$을 서로 독립인 공정한 부호 $n$개의 합, $h$를 $|h'''| \le B_3$인 시험함수라 하면
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}(h(W)) - \mathbb{E}'\Bigl(h\Bigl(\frac{T_n}{\sqrt{n}}\Bigr)\Bigr)\Bigr| \\
   &\quad \le \frac{B_3\,A}{3\,\sigma\sqrt{n}}
   \end{aligned}
   $$
   임을 보여라. $\mathbb{E}'$은 $T_n$이 있는 확률공간의 기댓값이다.
3. $X$가 $\{1, \dots, 11\}$ 위의 균등 분포를 따르고 $h$가 코사인일 때, 2의 오른쪽이 $\tfrac1{100}$ 이하가 되는 가장 작은 $n$을 구하여라.
:::

:::solution
1. 모든 $\omega$에서 $|X(\omega) - \mu|^3 \le A\,(X(\omega) - \mu)^2$이고 $(X(\omega) - \mu)^2 \le A^2$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)에 의해 기댓값을 잡으면 $\mathbb{E}(|X - \mu|^3) \le A\sigma^2$이고 $\sigma^2 \le A^2$이다. $A \ge 0$이고 $\sigma > 0$이므로 $\sigma \le A$이다.

2. $Y_i = (X_i - \mu)/\sigma$로 두자. [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $Y_1, \dots, Y_n$은 서로 독립이고, 모두 같은 분포를 가지며, $\mathbb{E}(Y_1) = 0$, $\mathbb{E}(Y_1^2) = 1$이고 $W = \tfrac{1}{\sqrt{n}}(Y_1 + \cdots + Y_n)$이다. 1과 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해
   $$
   \begin{aligned}
   \beta &= \mathbb{E}(|Y_1|^3) \\
   &= \frac{\mathbb{E}(|X - \mu|^3)}{\sigma^3} \le \frac{A}{\sigma}
   \end{aligned}
   $$
   이다. [[smooth-central-limit-estimate|같은 분포의 합과 시험함수]]의 (3)에 의해 왼쪽은 $\tfrac{B_3\beta}{3\sqrt{n}}$ 이하이고, 여기에 $\beta \le \tfrac A\sigma$를 넣으면 된다.

3. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (4)와 [[variances-of-standard-distributions|여러 분포의 분산]]의 (4)에 의해 $\mu = 6$, $\sigma^2 = \tfrac{121 - 1}{12} = 10$이다. $X$의 값이 $1$ 이상 $11$ 이하라고 보면 $A = 5$이다. ($X$가 이 밖의 값을 갖는 결과가 있어도 그 확률은 $0$이므로 그 값을 $6$으로 바꾸어도 분포가 달라지지 않는다.) 코사인의 셋째 도함수는 사인이므로 $B_3 = 1$이다. 조건은
   $$
   \frac{5}{3\sqrt{10}\sqrt{n}} \le \frac{1}{100}
   $$
   곧 $\sqrt{n} \ge \tfrac{500}{3\sqrt{10}}$이고, 제곱하면 $n \ge \tfrac{250000}{90} = \tfrac{25000}{9}$이다. $2777 < \tfrac{25000}{9} < 2778$이므로 가장 작은 $n$은 $2778$이다.
:::

:::exercise[기댓값에서 떨어진 문턱]
[[central-limit-theorem|중심극한정리]]의 가정과 $v > 0$을 두고, $(b_n)$을 실수의 수열이라 하자.

1. $n$번째 항이 $b_n/\sqrt{n}$인 수열이 $\infty$로 발산하면 $P_n(S_n \le n\mu + b_n)$이 $1$로 수렴함을 보여라.
2. $n$번째 항이 $b_n/\sqrt{n}$인 수열이 $-\infty$로 발산하면 $P_n(S_n \le n\mu + b_n)$이 $0$으로 수렴함을 보여라.
3. $b_n$이 $\sqrt{n}\ln n$일 때, $\ln n$일 때, $-n^{2/3}$일 때 $P_n(S_n \le n\mu + b_n)$의 극한을 각각 구하여라.
:::

:::solution
$W_n$을 표준화한 합이라 하면 $S_n \le n\mu + b_n$인 것은 정확히 $W_n \le \tfrac{b_n}{\sigma\sqrt{n}}$일 때이다.

1. $\varepsilon$을 양의 실수라 하자. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $\Phi(c) > 1 - \varepsilon$인 실수 $c$가 있다. $b_n/\sqrt{n}$이 $\infty$로 발산하므로 어떤 번호부터 $b_n/\sqrt{n} \ge c\sigma$이고, 그런 $n$에서
   $$
   \begin{aligned}
   &P_n(W_n \le c) \\
   &\quad \le P_n(S_n \le n\mu + b_n) \le 1
   \end{aligned}
   $$
   이다. 중심극한정리의 (1)에 의해 왼쪽은 $\Phi(c) > 1 - \varepsilon$으로 수렴하므로, 어떤 번호부터 가운데 확률은 $1 - \varepsilon$보다 크다. $\varepsilon$은 임의의 양수이므로 극한은 $1$이다.

2. $\varepsilon$을 양의 실수라 하고 $\Phi(c) < \varepsilon$인 실수 $c$를 잡자. 어떤 번호부터 $b_n/\sqrt{n} \le c\sigma$이므로 $0 \le P_n(S_n \le n\mu + b_n) \le P_n(W_n \le c)$이고, 오른쪽은 $\Phi(c) < \varepsilon$으로 수렴한다. 따라서 극한은 $0$이다.

3. $b_n = \sqrt{n}\ln n$이면 $b_n/\sqrt{n} = \ln n$이고, 이것은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\infty$로 발산한다. 1에 의해 극한은 $1$이다.

   $b_n = \ln n$이면 같은 항목의 (5)에 의해 $b_n/\sqrt{n}$은 $0$으로 수렴하고, $t_n = \tfrac{b_n}{\sigma\sqrt{n}}$도 $0$으로 수렴한다. [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (2)에 의해 $P_n(W_n \le t_n)$은 $\Phi(0) = \tfrac12$로 수렴한다.

   $b_n = -n^{2/3}$이면 $b_n/\sqrt{n} = -n^{1/6}$이고, 같은 항목의 (3)에 의해 이것은 $-\infty$로 발산한다. 2에 의해 극한은 $0$이다.
:::

:::exercise[가장 큰 항 하나를 뺀 합]
[[central-limit-theorem|중심극한정리]]의 가정과 $v > 0$을 두고, $n$마다 $M_n$을 $|X_{n,1}|, \dots, |X_{n,n}|$ 가운데 가장 큰 값, $H_n$을 $X_{n,1}, \dots, X_{n,n}$ 가운데 가장 큰 값인 확률변수라 하자.

1. $\delta$가 양의 실수이면
   $$
   \begin{aligned}
   &P_n(M_n > \delta\sqrt{n}) \\
   &\quad \le \frac{1}{\delta^2}\,\mathbb{E}_1\bigl(X^2\chi_{\{|X| > \delta\sqrt{n}\}}\bigr)
   \end{aligned}
   $$
   임을 보여라. 여기서 $X = X_{1,1}$이다.
2. $M_n/\sqrt{n}$이 $0$으로 확률수렴함을 보여라.
3. $\dfrac{S_n - H_n - n\mu}{\sigma\sqrt{n}}$이 $\Phi$로 분포수렴함을 보여라.
:::

:::solution
1. $M_n(\omega) > \delta\sqrt{n}$이면 어떤 $i$에서 $|X_{n,i}(\omega)| > \delta\sqrt{n}$이다. [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 왼쪽은 $P_n(|X_{n,i}| > \delta\sqrt{n})$을 $1 \le i \le n$에서 더한 것 이하이고, 모든 $X_{n,i}$가 $X$와 같은 분포를 가지므로 그 합은 $n\,P_1(|X| > \delta\sqrt{n})$이다. $|X(\omega)| > \delta\sqrt{n}$이면 $1 \le \tfrac{X(\omega)^2}{\delta^2n}$이므로
   $$
   \begin{aligned}
   &n\,P_1(|X| > \delta\sqrt{n}) \\
   &= n\,\mathbb{E}_1\bigl(\chi_{\{|X| > \delta\sqrt{n}\}}\bigr) \\
   &\le \frac{n}{\delta^2n}\,\mathbb{E}_1\bigl(X^2\chi_{\{|X| > \delta\sqrt{n}\}}\bigr)
   \end{aligned}
   $$
   이다.

2. $X$의 분산이 있으므로 [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 (5)에 의해 1의 오른쪽은 모든 양의 실수 $\delta$에서 $0$으로 수렴한다. $M_n \ge 0$이므로 [[convergence-in-probability|확률수렴]]의 (1)의 (i)에 의해 $M_n/\sqrt{n}$은 $0$으로 확률수렴한다.

3. 모든 $\omega$에서 $H_n(\omega)$는 $X_{n,1}(\omega), \dots, X_{n,n}(\omega)$ 가운데 하나이므로 $|H_n(\omega)| \le M_n(\omega)$이다. 2와 확률수렴의 (1)의 (v)에 의해 $H_n/\sqrt{n}$은 $0$으로 확률수렴하고, 그 (3)에 의해 $D_n = -\tfrac{H_n}{\sigma\sqrt{n}}$도 $0$으로 확률수렴한다. 중심극한정리의 (1)과 [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (1)에 의해
   $$
   \begin{aligned}
   &\frac{S_n - H_n - n\mu}{\sigma\sqrt{n}} \\
   &\quad = \frac{S_n - n\mu}{\sigma\sqrt{n}} + D_n
   \end{aligned}
   $$
   은 $\Phi$로 분포수렴한다. 분산이 있다는 가정만으로, 어느 한 항도 합의 요동에서 눈에 띄는 몫을 차지하지 않는다는 것을 알 수 있다.
:::

:::exercise[두 합 가운데 큰 것의 기댓값]
문제 '앞쪽 절반의 합과 뒤쪽 절반의 합'의 가정과 기호를 그대로 쓰고, 그 문제의 결과를 써도 된다. $G_n$을 $\omega$에서의 값이 $\max\{A_n(\omega), B_n(\omega)\}$인 확률변수라 하자.

1. 두 실수 $x$, $y$에서 $\max\{x, y\} = \tfrac12(x + y + |x - y|)$임을 써서 $\mathbb{E}_n(G_n) = n\mu + \tfrac12\mathbb{E}_n(|A_n - B_n|)$임을 보여라.
2. $\dfrac{\mathbb{E}_n(G_n) - n\mu}{\sigma\sqrt{n}}$이 $\dfrac{1}{\sqrt{\pi}}$로 수렴함을 보여라.
3. 두 사람이 공정한 부호를 $n$개씩 더한 점수를 얻는다고 하자(모든 부호는 서로 독립이다). $n = 1$일 때 두 점수 가운데 큰 것의 기댓값의 정확한 값을 구하고, $\tfrac{1}{\sqrt\pi}$과 비교하여라.
:::

:::solution
1. $x \ge y$이면 $\tfrac12(x + y + x - y) = x$이고, $x < y$이면 $\tfrac12(x + y + y - x) = y$이다. $A_n$과 $B_n$의 분산이 있으므로 $A_n - B_n$의 기댓값이 있고, [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (5)에 의해
   $$
   \begin{aligned}
   &\mathbb{E}_n(G_n) \\
   &= \tfrac12\bigl(n\mu + n\mu \\
   &\qquad + \mathbb{E}_n(|A_n - B_n|)\bigr) \\
   &= n\mu + \tfrac12\mathbb{E}_n(|A_n - B_n|)
   \end{aligned}
   $$
   이다.

2. 문제 '앞쪽 절반의 합과 뒤쪽 절반의 합'의 1과 2의 풀이에 의해 $A_n - B_n$은 서로 독립이고 같은 분포 $(T', \nu')$을 따르는 $n$개의 합이고, 그 분포의 기댓값은 $0$, 분산은 $2v > 0$이다. [[convergence-of-absolute-mean|표준화한 합의 절댓값의 평균]]의 (2)에 의해
   $$
   \lim_{n \to \infty} \frac{\mathbb{E}_n(|A_n - B_n|)}{\sqrt{2}\,\sigma\sqrt{n}} = \sqrt{\frac2\pi}
   $$
   이다. 1에 의해 문제의 수열은 이 분수의 $\tfrac{\sqrt2}{2}$배이므로
   $$
   \frac{\sqrt2}{2} \cdot \sqrt{\frac2\pi} = \frac{1}{\sqrt\pi}
   $$
   로 수렴한다.

3. $\mu = 0$, $\sigma = 1$이다. $n = 1$이면 큰 것이 $-1$인 것은 정확히 두 부호가 모두 $-1$일 때이고 그 확률은 $\tfrac14$이다. 따라서 기댓값은 $\tfrac34 - \tfrac14 = \tfrac12$이고 $\tfrac{\mathbb{E}_1(G_1) - \mu}{\sigma} = \tfrac12$이다. $\pi < 4$이므로 $\tfrac12 < \tfrac{1}{\sqrt\pi}$이다. ($\tfrac{1}{\sqrt\pi}$은 약 $0.564$이다.)
:::

:::exercise[쌍마다 독립인 부호의 합]
$k$를 자연수, $\zeta_1, \dots, \zeta_k$를 서로 독립인 공정한 부호라 하고 $n = 2^k - 1$로 두자. $\{1, \dots, k\}$의 공집합이 아닌 부분집합 $J$는 $n$개이다. $J$마다 $i \in J$인 $\zeta_i$를 모두 곱한 확률변수를 $Y_J$라 하고, $n$개의 $Y_J$를 모두 더한 것을 $R_k$라 하자. $\zeta_i$의 값은 모두 $1$이나 $-1$이라고 한다.

1. 모든 $Y_J$가 공정한 부호이고, $J \ne J'$이면 $Y_J$와 $Y_{J'}$이 독립임을 보여라.
2. $1 + R_k = (1 + \zeta_1)(1 + \zeta_2) \cdots (1 + \zeta_k)$임을 써서 $R_k$의 분포를 구하여라.
3. $\mathbb{E}(R_k/\sqrt{n}) = 0$, $\operatorname{Var}(R_k/\sqrt{n}) = 1$이지만, $k$가 커질 때 $R_k/\sqrt{n}$은 $\Phi$로 분포수렴하지 않음을 보여라. [[central-limit-theorem|중심극한정리]]의 어느 가정이 빠졌는가?
:::

:::solution
1. $j \in J$를 하나 잡고 $J$의 나머지 원소의 $\zeta_i$를 모두 곱한 것을 $Q$라 하자($J = \{j\}$이면 $Q$는 값이 $1$인 상수이다). $Y_J = \zeta_jQ$이고, [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 (3)에 의해 $\zeta_j$와 $Q$는 독립이다. $Q$의 값은 $1$이나 $-1$이므로
   $$
   \begin{aligned}
   &P(Y_J = 1) \\
   &= P(\zeta_j = 1)\,P(Q = 1) \\
   &\quad + P(\zeta_j = -1) \\
   &\qquad \cdot P(Q = -1) \\
   &= \tfrac12
   \end{aligned}
   $$
   이다. 곧 $Y_J$는 공정한 부호이다.

   $J \ne J'$이면 둘 가운데 하나에만 드는 원소 $i$가 있다. 독립은 두 함수의 순서와 상관없으므로 $i \in J'$, $i \notin J$라 해도 된다. $J'$에서 $i$를 뺀 원소들의 $\zeta$를 모두 곱한 것을 $Q'$이라 하면 $Y_{J'} = \zeta_iQ'$이고, $Y_J$와 $Q'$은 $i$ 아닌 좌표로 정해지므로 둘을 묶은 $(Y_J, Q')$은 $\zeta_i$와 독립이다. $a$, $b$가 $1$이나 $-1$이면
   $$
   \begin{aligned}
   &P(Y_J = a,\, Y_{J'} = b) \\
   &= P(Y_J = a,\, Q' = 1,\, \zeta_i = b) \\
   &\quad + P(Y_J = a,\, Q' = -1, \\
   &\qquad\qquad \zeta_i = -b) \\
   &= \tfrac12P(Y_J = a) = \tfrac14
   \end{aligned}
   $$
   이고, 이것은 $P(Y_J = a)\,P(Y_{J'} = b)$와 같다. [[independent-random-variables|독립인 확률변수]]의 (1)의 (i)에 의해 두 확률변수는 독립이다.

2. 오른쪽의 곱을 전개하면 인수마다 $1$이나 $\zeta_i$를 하나씩 골라 곱한 것의 합이고, $\zeta_i$를 고른 번호의 집합이 공집합이면 $1$, $J$이면 $Y_J$가 나온다. 따라서 등식이 성립한다. $\zeta_i$가 모두 $1$이면 오른쪽은 $2^k$이고, 하나라도 $-1$이면 $0$이다. 그러므로
   $$
   \begin{gathered}
   P(R_k = 2^k - 1) = \frac{1}{2^k}, \\
   P(R_k = -1) = 1 - \frac{1}{2^k}
   \end{gathered}
   $$
   이다.

3. 1에 의해 $\mathbb{E}(R_k) = 0$이고, 쌍마다 독립이므로 [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $\operatorname{Var}(R_k) = n$이다. $\sqrt{n}$으로 나누면 기댓값은 $0$, 분산은 $1$이다. 그런데 2에 의해
   $$
   P\Bigl(\frac{R_k}{\sqrt{n}} \le 0\Bigr) = 1 - \frac{1}{2^k}
   $$
   이고 이것은 $1$로 수렴한다. $\Phi(0) = \tfrac12$이므로 $R_k/\sqrt{n}$은 $\Phi$로 분포수렴하지 않는다.

   빠진 것은 서로 독립이라는 가정이다. $n$개의 $Y_J$는 모두 같은 분포를 갖고 쌍마다 독립이지만, $k \ge 2$이면 서로 독립이 아니다. 예를 들어 $Y_{\{1\}}$, $Y_{\{2\}}$의 값은 $Y_{\{1,2\}}$의 값을 정한다. 쌍마다 독립이면 약한 큰 수의 법칙에는 충분하지만 중심극한정리에는 모자란다.
:::
