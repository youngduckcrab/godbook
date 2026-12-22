---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.2절 Variance of Discrete Random Variables, 연습문제 18번 (pp.265–266) — 문제 '두 값의 차로 쓴 표본분산'의 2번과 같은 사실(n − 1 로 나눈 표본분산의 기댓값이 분산이라는 것). 출처의 힌트는 표본평균에서 잰 차를 평균에서 잰 차로 푸는 것이고, 이 문제는 두 값의 차의 제곱으로 구한다"
  - ref: grinstead-snell-introduction-to-probability
    loc: "8.1절 Law of Large Numbers for Discrete Random Variables, 연습문제 6번 (p.312) — 문제 '비율의 상대오차'의 1번이 쓰는 어림(성공의 비율에 쓴 체비쇼프 부등식)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.2절 Variance of Discrete Random Variables, 연습문제 19번 (p.266) — 문제 '차의 절댓값의 평균으로 나누기'의 τ 와 같은 수(출처는 이것을 확률변수의 spread 라 부르고 독립인 합에서의 성질을 묻는다)"
added: 2026-12-22
---

:::exercise[값 다섯 개로 만든 구간]
어떤 결과 $\omega$에서 다섯 확률변수의 값이 $1, 3, 3, 5, 8$이라 하자. $\alpha = \tfrac1{20}$이고 $z = z_{\alpha/2}$이다.

1. 이 결과에서 표본평균과 표본분산의 값을 구하여라. 표본분산은 정의와 [[sample-variance|표본분산]]의 (1)의 (i)로 두 번 구하여라.
2. [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (4)만 써서, 이 결과의 [[asymptotic-confidence-interval|평균의 근사 신뢰구간]]에 $6$이 들고 $6.4$는 들지 않음을 보여라.
3. 모든 값을 $10$배 하고 $7$을 더하면 이 결과의 구간은 어떻게 바뀌는가?
:::

:::solution
1. 표본평균은 $\tfrac{20}{5} = 4$이다. 정의로 셈하면 $\tfrac14(9 + 1 + 1 + 1 + 16) = 7$이고, (1)의 (i)로 셈하면 $\tfrac14(1 + 9 + 9 + 25 + 64 - 5 \cdot 16) = \tfrac{28}{4} = 7$이다.

2. 구간은 $|x - 4| \le z\sqrt{7/5}$인 $x$ 전체이다. $1.18^2 = 1.3924 < \tfrac75 < 1.4161 = 1.19^2$이고 $1.95 < z < 1.97$이므로
   $$
   \begin{gathered}
   z\sqrt{7/5} > 1.95 \cdot 1.18 = 2.301, \\
   z\sqrt{7/5} < 1.97 \cdot 1.19 = 2.3443
   \end{gathered}
   $$
   이다. $|6 - 4| = 2 < 2.301$이므로 $6$은 구간에 들고, $|6.4 - 4| = 2.4 > 2.3443$이므로 $6.4$는 들지 않는다.

3. 표본평균은 $47$이 되고, 값과 표본평균의 차가 모두 $10$배가 되므로 표본분산은 $700$이 된다. 새 구간은 $|y - 47| \le 10z\sqrt{7/5}$인 $y$ 전체이다. $y = 10x + 7$로 쓰면 $|y - 47| = 10|x - 4|$이므로, 새 구간은 처음 구간의 원소 $x$마다 $10x + 7$을 모은 것이다.
:::

:::exercise[두 값의 차로 쓴 표본분산]
$n \ge 2$이고 $X_1, \dots, X_n$이 이산 확률공간 위의 확률변수라 하자. $\overline{S}$와 $V$는 그 표본평균과 [[sample-variance|표본분산]]이다.

1. 모든 $\omega$에서
   $$
   \begin{aligned}
   &V(\omega) = \frac{1}{2n(n - 1)} \\
   &\quad \cdot \sum_{i=1}^{n}\sum_{j=1}^{n} \bigl(X_i(\omega) - X_j(\omega)\bigr)^2
   \end{aligned}
   $$
   임을 보여라.
2. $X_1, \dots, X_n$이 쌍마다 독립이고 모두 기댓값이 $\mu$, 분산이 $v$이면 $\mathbb{E}(V) = v$임을 1로 보여라.
3. $a \le b$이고 모든 $i$에서 $a \le X_i(\omega) \le b$이면
   $$
   V(\omega) \le \frac{n}{n - 1} \cdot \frac{(b - a)^2}{4}
   $$
   임을 보여라. $n = 2$일 때 등호가 성립하는 값을 하나 찾아라.
:::

:::solution
1. $x_i = X_i(\omega)$, $\overline{x} = \overline{S}(\omega)$로 쓰자. $i$를 고정하고 $j$에 대해 더하면
   $$
   \begin{aligned}
   &\sum_{j=1}^{n}(x_i - x_j)^2 \\
   &= nx_i^2 - 2nx_i\overline{x} + \sum_{j=1}^{n}x_j^2
   \end{aligned}
   $$
   이다. 이것을 $i$에 대해 더하면 $2n\sum_{i=1}^{n}x_i^2 - 2n^2\,\overline{x}^2$이고, 표본분산의 (1)의 (i)에 의해 $2n(n - 1)V(\omega)$이다.

2. $i \ne j$이면 $X_i - X_j$의 기댓값은 $0$이고, [[variance-of-a-sum|합의 분산]]의 (1)에 의해 분산은 $2v$이다. 따라서 $\mathbb{E}((X_i - X_j)^2) = 2v$이다. $i = j$이면 $0$이다. $i \ne j$인 순서쌍은 $n(n - 1)$개이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (5)에 의해
   $$
   \mathbb{E}(V) = \frac{n(n - 1) \cdot 2v}{2n(n - 1)} = v
   $$
   이다.

3. $a \le x_i \le b$이므로 $(b - x_i)(x_i - a) \ge 0$, 곧 $x_i^2 \le (a + b)x_i - ab$이다. $i$에 대해 더하고 $n\overline{x}^2$을 빼면
   $$
   \begin{aligned}
   &(n - 1)V(\omega) \\
   &\quad \le n\bigl((a + b)\overline{x} - ab - \overline{x}^2\bigr) \\
   &\quad = n(b - \overline{x})(\overline{x} - a)
   \end{aligned}
   $$
   이다. $b - \overline{x}$와 $\overline{x} - a$의 합은 $b - a$이므로 두 수의 곱은
   $$
   \frac{(b - a)^2}{4} - \Bigl(\overline{x} - \frac{a + b}{2}\Bigr)^2
   $$
   이고 $\tfrac{(b - a)^2}{4}$ 이하이다. 양변을 $n - 1$로 나누면 된다. $n = 2$이고 두 값이 $a$, $b$이면 $V(\omega) = \tfrac{(b - a)^2}{2}$이고, 오른쪽도 $2 \cdot \tfrac{(b - a)^2}{4}$이어서 등호가 성립한다.
:::

:::exercise[한쪽만 막은 신뢰한계]
[[central-limit-theorem|중심극한정리]]의 가정과 $v > 0$을 두고, $V_n$을 표본분산, $0 < \alpha < 1$이라 하자. $n \ge 2$에서 $\omega$에서의 값이
$$
U_n(\omega) = \overline{S}_n(\omega) + z_\alpha\sqrt{V_n(\omega)/n}
$$
인 확률변수 $U_n$을 생각한다.

1. $P_n(\mu \le U_n)$이 $1 - \alpha$로 수렴함을 보여라. $V_n(\omega) = 0$인 결과를 빠뜨리지 마라.
2. $\alpha = \tfrac{1}{20}$일 때, $V_n(\omega) > 0$인 결과에서 $U_n(\omega)$와 [[asymptotic-confidence-interval|평균의 근사 신뢰구간]]의 오른쪽 끝 가운데 어느 것이 더 큰가?
3. $X_{2,1}$, $X_{2,2}$가 서로 독립인 공정한 부호이면 $P_2(0 \le U_2)$는 얼마인가? $\alpha \le \tfrac12$인 경우와 $\alpha > \tfrac12$인 경우를 나누어라.
:::

:::solution
1. $Q_n$을 [[studentized-central-limit-theorem|표본분산으로 나눈 중심극한정리]]의 (2)의 확률변수라 하자. $V_n(\omega) > 0$이면 $\mu \le U_n(\omega)$인 것은 정확히 $\sqrt{n}(\overline{S}_n(\omega) - \mu) \ge -z_\alpha\sqrt{V_n(\omega)}$일 때, 곧 $Q_n(\omega) \ge -z_\alpha$일 때이다. 따라서 두 사건 $\{\mu \le U_n\}$과 $\{Q_n \ge -z_\alpha\}$는 $V_n(\omega) = 0$인 결과에서만 다를 수 있고
   $$
   \begin{aligned}
   &|P_n(\mu \le U_n) - P_n(Q_n \ge -z_\alpha)| \\
   &\quad \le P_n(V_n = 0)
   \end{aligned}
   $$
   이다. 오른쪽은 [[sample-variance|표본분산]]의 (5)에 의해 $0$으로 수렴한다. $Q_n$은 $\Phi$로 분포수렴하므로 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)에 의해 $P_n(Q_n \ge -z_\alpha)$는
   $$
   1 - \Phi(-z_\alpha) = \Phi(z_\alpha) = 1 - \alpha
   $$
   로 수렴한다. [[squeeze-lemma|조임 정리]]에 의해 $P_n(\mu \le U_n)$의 극한도 같다.

2. 신뢰구간의 오른쪽 끝은 $\overline{S}_n(\omega) + z_{\alpha/2}\sqrt{V_n(\omega)/n}$이다. $\tfrac{\alpha}{2} < \alpha$이므로 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (2)에 의해 $z_\alpha < z_{\alpha/2}$이고, 신뢰구간의 오른쪽 끝이 더 크다. 왼쪽을 막지 않는 대신 오른쪽을 더 좁게 막을 수 있다.

3. 두 값이 모두 $1$이면(확률 $\tfrac14$) $V_2 = 0$이고 $U_2 = 1 \ge 0$이다. 모두 $-1$이면(확률 $\tfrac14$) $U_2 = -1 < 0$이다. 두 값이 다르면(확률 $\tfrac12$) $\overline{S}_2 = 0$, $V_2 = 2$이고 $U_2 = z_\alpha$이다. 상위 α 분위수의 (2)에 의해 $\alpha \le \tfrac12$이면 $z_\alpha \ge 0$이므로 확률은 $\tfrac34$이고, $\alpha > \tfrac12$이면 $z_\alpha < 0$이므로 확률은 $\tfrac14$이다. 극한 $1 - \alpha$와는 상관없이 두 값만 나온다.
:::

:::exercise[포아송분포의 모수에 대한 구간]
$\lambda > 0$이고, 자연수 $n$마다 $X_{n,1}, \dots, X_{n,n}$이 서로 독립이고 모두 [[poisson-distribution|포아송분포와 이항분포의 극한]]의 $\psi_\lambda$를 따르며 값은 모두 $0$ 이상이라 하자. $z$는 양의 실수이다.

1. $\sqrt{\overline{S}_n}$이 $\sqrt{\lambda}$로 확률수렴함을 보이고, $n$번째 항이
   $$
   P_n\Bigl(|\overline{S}_n - \lambda| \le z\sqrt{\overline{S}_n/n}\Bigr)
   $$
   인 수열이 $\Phi(z) - \Phi(-z)$로 수렴함을 보여라.
2. $n = 25$이고 어떤 결과에서 값의 합이 $100$이면, $|\overline{S}_n(\omega) - x| \le z_{1/40}\sqrt{\overline{S}_n(\omega)/n}$인 $x$ 전체는 어떤 구간인가? 끝을 소수 둘째 자리까지 어림하여라.
3. 모든 $n$에서 1의 확률이 $n\lambda$ 이하임을 보여라. 이것은 1의 극한과 어긋나는가?
:::

:::solution
1. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (3)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (3)에 의해 $\psi_\lambda$를 따르는 확률변수의 기댓값과 분산은 모두 $\lambda$이다. [[convergence-in-probability|확률수렴]]의 (6)에 의해 $\overline{S}_n$은 $\lambda$로 확률수렴하고, $\overline{S}_n \ge 0$이므로 [[sample-variance|표본분산]]의 (4)에 의해 $\sqrt{\overline{S}_n}$은 $\sqrt{\lambda}$로 확률수렴한다. $\sqrt{\lambda}$는 바로 이 분포의 표준편차이다. 그러므로 $D_n = \sqrt{\overline{S}_n}$에 [[studentized-central-limit-theorem|표본분산으로 나눈 중심극한정리]]의 (4)를 쓸 수 있고, 결론이 구하는 것이다. 여기서는 표본분산을 셈하지 않아도 된다.

2. $\overline{S}_n(\omega) = 4$이고 $\sqrt{4/25} = 0.4$이므로 $|x - 4| \le 0.4z_{1/40}$이다. [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (4)에 의해 $0.78 < 0.4z_{1/40} < 0.788$이다. 따라서 구간의 왼쪽 끝은 $3.212$와 $3.22$ 사이, 오른쪽 끝은 $4.78$과 $4.788$ 사이에 있다. 프로그램으로 셈한 $z_{1/40}$의 어림값 $1.96$을 쓰면 구간은 약 $[3.22, 4.78]$이다.

3. $S_n = X_{n,1} + \cdots + X_{n,n}$은 [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (2)에 의해 $\psi_{n\lambda}$를 따르므로 $P_n(S_n = 0) = \exp(-n\lambda)$이다. $S_n(\omega) = 0$이면 부등식은 $\lambda \le 0$이 되어 거짓이다. 따라서 1의 확률은
   $$
   1 - \exp(-n\lambda) \le n\lambda
   $$
   이하이다. 마지막은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)의 $1 - n\lambda \le \exp(-n\lambda)$이다. 어긋나지 않는다. 1은 $\lambda$를 정해 놓고 $n$을 키운 극한이고, 3은 $n$을 정해 놓고 $\lambda$가 $\tfrac1n$보다 훨씬 작을 때 쓸모가 있다.
:::

:::exercise[세 번의 시행으로 만든 비율의 구간]
기호는 [[confidence-interval-for-a-proportion|비율의 근사 신뢰구간]]의 것이고 $0 < p < 1$, $q = 1 - p$이다. $z = z_{\alpha/2}$로 쓴다.

1. 모든 자연수 $n$과 $0 < \alpha < 1$인 모든 $\alpha$에서 $P_n(p \in \operatorname{CP}_n) \le 1 - p^n - q^n$임을 보여라.
2. $n = 3$이면 이 확률이 모든 $p$에서 $3pq$ 이하이고, 따라서 $\tfrac34$ 이하임을 보여라. $\alpha = \tfrac{1}{20}$, $p = \tfrac12$이면 꼭 $\tfrac34$임을 보여라.
3. $\alpha = \tfrac{1}{20}$, $p = \tfrac12$에서 이 확률이 $\tfrac{19}{20}$ 이상이려면 $n \ge 6$이어야 함을 보여라. $n = 6$이면 충분한가?
:::

:::solution
1. 모두 실패하면 $\overline{S}_n = 0$이고 $\operatorname{CP}_n = \{0\}$, 모두 성공하면 $\overline{S}_n = 1$이고 $\operatorname{CP}_n = \{1\}$이다. $0 < p < 1$이므로 두 경우 모두 $p$를 포함하지 않는다. $n \ge 1$이므로 두 사건은 서로소이고 그 확률은 $q^n$과 $p^n$이다.

2. $p + q = 1$이므로 $1 = (p + q)^3 = p^3 + q^3 + 3pq$이고, 1의 오른쪽은 $3pq$이다. $pq = \tfrac14 - (p - \tfrac12)^2 \le \tfrac14$이므로 $3pq \le \tfrac34$이다. $p = \tfrac12$이고 $\overline{S}_3$이 $\tfrac13$이나 $\tfrac23$이면 $|p - \overline{S}_3| = \tfrac16$이고
   $$
   \begin{aligned}
   \Bigl(z\sqrt{\tfrac13 \cdot \tfrac13 \cdot \tfrac23}\Bigr)^2 &= \frac{2z^2}{27} \\
   &> \frac{2}{27} > \frac{1}{36}
   \end{aligned}
   $$
   이다. $z > 1$은 [[upper-normal-quantile|표준정규의 상위 α 분위수]]의 (4)에서 나온다. 따라서 두 경우 모두 $p$가 구간에 들고, 확률은 $1 - \tfrac18 - \tfrac18 = \tfrac34$이다.

3. $p = \tfrac12$이면 1의 오른쪽은 $1 - \tfrac{1}{2^{n-1}}$이다. 이것이 $\tfrac{19}{20}$ 이상이려면 $2^{n-1} \ge 20$, 곧 $n - 1 \ge 5$여야 한다. $n = 6$으로는 충분하지 않다. $\overline{S}_6 = \tfrac16$이면 $|p - \overline{S}_6| = \tfrac13$인데
   $$
   \begin{aligned}
   \Bigl(z\sqrt{\tfrac16 \cdot \tfrac16 \cdot \tfrac56}\Bigr)^2 &= \frac{5z^2}{216} \\
   &< \frac{20}{216} < \frac19
   \end{aligned}
   $$
   이므로($z < 2$) $p$가 구간에 들지 않는다. $\overline{S}_6 = \tfrac56$일 때도 같다. 그래서 $n = 6$에서의 확률은 $1 - \tfrac{2 + 12}{64} = \tfrac{25}{32}$ 이하이고 $\tfrac{19}{20}$보다 작다.
:::

:::exercise[비율의 상대오차]
기호는 [[confidence-interval-for-a-proportion|비율의 근사 신뢰구간]]의 것이고 $0 < p < 1$, $q = 1 - p$, $0 < r < 1$, $0 < \alpha < 1$이라 하자. 비율 $\overline{S}_n$이 $p$에서 $p$의 $r$배보다 많이 벗어나지 않게 하고 싶다.

1. $n \ge \dfrac{q}{\alpha r^2p}$이면 $P_n(|\overline{S}_n - p| < rp) \ge 1 - \alpha$임을 보여라. $\alpha = \tfrac{1}{20}$, $r = \tfrac{1}{10}$일 때 $p = \tfrac12$과 $p = \tfrac{1}{100}$에서 이 조건은 무엇인가?
2. 모든 $n$에서 $P_n(|\overline{S}_n - p| < rp) \le np$임을 보여라. 따라서 $n$이 무엇이든, $0 < p < 1$인 모든 $p$에서 이 확률이 $1 - \alpha$ 이상일 수는 없다. 오차를 $e$로 고정한 [[sample-size-examples|표본의 크기]]의 (4)와 무엇이 다른가?
3. $r \ge 1$이면 2의 논법은 어디에서 막히는가?
:::

:::solution
1. $\overline{S}_n$의 기댓값은 $p$, 분산은 $\tfrac{pq}{n}$이다. [[chebyshev-inequality|체비쇼프 부등식]]의 (1)을 $\varepsilon = rp$에 쓰면
   $$
   \begin{aligned}
   &P_n(|\overline{S}_n - p| < rp) \\
   &\quad \ge 1 - \frac{pq}{n r^2p^2} = 1 - \frac{q}{n r^2p}
   \end{aligned}
   $$
   이고, 조건 아래 오른쪽은 $1 - \alpha$ 이상이다. $\alpha = \tfrac{1}{20}$, $r = \tfrac{1}{10}$이면 $\tfrac{1}{\alpha r^2} = 2000$이다. $p = \tfrac12$이면 $\tfrac{q}{p} = 1$이어서 $n \ge 2000$이고, $p = \tfrac{1}{100}$이면 $\tfrac{q}{p} = 99$여서 $n \ge 198000$이다.

2. $\overline{S}_n = 0$이면 $|\overline{S}_n - p| = p > rp$이다. 따라서 확률은 $1 - q^n$ 이하이고, 이것은 비율의 근사 신뢰구간의 (3)에 의해 $np$ 이하이다. $n$을 정해 놓고 $p$를 $\tfrac{1 - \alpha}{n}$보다 작게 잡으면 확률은 $1 - \alpha$보다 작다. 표본의 크기의 (4)가 모든 $p$에서 통한 것은 $pq \le \tfrac14$이어서 오차 $e$가 $p$와 상관없을 때 분산을 한꺼번에 누를 수 있었기 때문이다. 상대오차에서는 허용하는 오차 $rp$도 $p$와 함께 작아진다.

3. $r \ge 1$이면 $\overline{S}_n = 0$일 때 $|\overline{S}_n - p| = p \le rp$이다. $r > 1$이면 이 결과는 $|\overline{S}_n - p| < rp$를 만족하므로 놓치는 결과가 아니다. $r = 1$이면 $<$로 쓴 사건에서는 여전히 놓치는 결과이므로 2의 부등식이 성립하지만, $\le$로 쓴 사건에서는 놓치지 않는다. 비율이 $p$의 두 배를 넘지 않으면 된다는 느슨한 요구는 성공이 없는 결과를 받아들인다.
:::

:::exercise[차의 절댓값의 평균으로 나누기]
$(T, \nu)$는 이산 확률공간이고 $T \subseteq \mathbb{R}$, $\sum_{t \in T}|t|\,\nu(t) < \infty$라 하자. 자연수 $n$마다 $X_{n,1}, \dots, X_{n,n}$은 서로 독립이고 모두 $(T, \nu)$를 따른다. $\mu$는 그 기댓값, $\overline{S}_n$은 표본평균이고
$$
\begin{aligned}
\tau &= \sum_{t \in T}|t - \mu|\,\nu(t), \\
B_n &= \frac1n\sum_{i=1}^{n}|X_{n,i} - \overline{S}_n|
\end{aligned}
$$
으로 둔다.

1. $B_n$이 $\tau$로 확률수렴함을 보여라.
2. 이제 $(T, \nu)$를 따르는 확률변수의 분산이 $\sigma^2 > 0$($\sigma > 0$)이라 하자. $0 < \tau \le \sigma$임을 보이고, $\tau = \sigma$인 것은 정확히 $\nu(t) > 0$인 모든 $t \in T$에서 $|t - \mu| = \sigma$일 때임을 보여라.
3. 2의 가정 아래, $B_n(\omega) > 0$이면 $R_n(\omega) = \sqrt{n}\,(\overline{S}_n(\omega) - \mu)/B_n(\omega)$, $B_n(\omega) = 0$이면 $R_n(\omega) = 0$이라 하자. 모든 실수 $t$에서 $P_n(R_n \le t)$가 $\Phi(t\tau/\sigma)$로 수렴함을 보여라. $T = \{-1, 0, 1\}$ 위의 균등 분포에서 $R_n$은 $\Phi$로 분포수렴하는가?
:::

:::solution
1. $Y_{n,i} = |X_{n,i} - \mu|$로 두자. $n$마다 $Y_{n,1}, \dots, Y_{n,n}$은 서로 독립이고([[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)) 모든 $n$, $i$에서 같은 분포를 가지며, $Y_{n,i} \le |X_{n,i}| + |\mu|$이므로 기댓값이 있고 그 값은 $\tau$이다. [[law-of-large-numbers-with-finite-mean|기댓값만 있을 때의 큰 수의 법칙]]의 (3)에 의해 $A_n = \tfrac1n(Y_{n,1} + \cdots + Y_{n,n})$은 $\tau$로, $\overline{S}_n$은 $\mu$로 확률수렴한다. 모든 $\omega$와 $i$에서 $|X_{n,i} - \overline{S}_n|$과 $|X_{n,i} - \mu|$의 차는 절댓값이 $|\overline{S}_n - \mu|$ 이하이므로, 평균을 내면
   $$
   |B_n - A_n| \le |\overline{S}_n - \mu|
   $$
   이다. [[convergence-in-probability|확률수렴]]의 (1)의 (v)에 의해 $B_n - A_n$은 $0$으로 확률수렴하고, 그 (3)에 의해 $B_n$은 $\tau$로 확률수렴한다.

2. $X$를 $(T, \nu)$를 따르는 확률변수, $Y = |X - \mu|$라 하자. $\mathbb{E}(Y) = \tau$이고 $\mathbb{E}(Y^2) = \sigma^2$이므로 [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(Y) = \sigma^2 - \tau^2 \ge 0$이고 $\tau \le \sigma$이다. $\tau = 0$이면 [[expectation|기댓값]]의 (1)의 (ii)에 의해 $X = \mu$가 확률 $1$로 성립하여 $\sigma = 0$이 되므로 $\tau > 0$이다. $\tau = \sigma$인 것은 정확히 $\operatorname{Var}(Y) = 0$일 때이고, 분산의 (4)의 (i)에 의해 이것은 $P(Y = \tau) = 1$과 같다. $\tau = \sigma$이면 $\nu(t) > 0$인 모든 $t$에서 $|t - \mu| = \sigma$이다. 거꾸로 이 조건이 성립하면 $\tau = \sum_{t \in T}\sigma\,\nu(t) = \sigma$이다.

3. $D_n = \tfrac{\sigma}{\tau}B_n$으로 두면 $D_n \ge 0$이고, 1과 확률수렴의 (3)에 의해 $D_n$은 $\sigma$로 확률수렴한다. [[studentized-central-limit-theorem|표본분산으로 나눈 중심극한정리]]의 (1)을 이 $D_n$에 쓰면 그 $R_n$은 여기서의 $\tfrac{\tau}{\sigma}R_n$이고, 이것이 $\Phi$로 분포수렴한다. 따라서
   $$
   \begin{aligned}
   P_n(R_n \le t) &= P_n\Bigl(\frac{\tau}{\sigma}R_n \le \frac{t\tau}{\sigma}\Bigr) \\
   &\to \Phi\Bigl(\frac{t\tau}{\sigma}\Bigr)
   \end{aligned}
   $$
   이다. $\{-1, 0, 1\}$ 위의 균등 분포에서는 $\mu = 0$, $\tau = \tfrac23$, $\sigma^2 = \tfrac23$이므로 $\tfrac{\tau}{\sigma} = \sqrt{2/3} < 1$이다. $\Phi$는 순증가이므로 $t = 1$에서의 극한 $\Phi(\sqrt{2/3})$은 $\Phi(1)$보다 작고, $R_n$은 $\Phi$로 분포수렴하지 않는다. 두 수는 약 $0.793$과 $0.841$이다.
:::
