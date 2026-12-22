---
title: 포아송분포의 정규 근사
title_en: Normal Approximation of the Poisson Distribution
aliases: [포아송 분포의 정규 근사]
kind: theorem
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: "모수가 λ 인 포아송분포를 따르는 확률변수를 표준화하면 그 누적분포함수와 표준정규 누적함수의 차는 어디서나 13/(2√λ) 이하이고, 따라서 λ 가 무한대로 발산하면 표준정규 누적함수로 분포수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, limit-of-sum-and-product, basic-limits, limits-preserve-inequalities, sequence-diverges-to-infinity, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, discrete-probability-space, product-probability-space, random-variable-and-its-distribution, independent-random-variables, poisson-distribution, expectation, expectation-from-distribution, expectations-of-standard-distributions, variance, variances-of-standard-distributions, cauchy-schwarz-inequality-for-expectations, sums-of-binomial-poisson-geometric, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-distribution, sums-of-random-signs, central-limit-theorem, berry-esseen-theorem, berry-esseen-for-identical-summands]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1 Important Distributions, Poisson Distribution 소절 p.188 과 Exercise 32 p.202; 6.2 Variance of Discrete Random Variables, Poisson Distribution 소절 p.263 과 Exercise 29 p.268; 9.1 Central Limit Theorem for Bernoulli Trials, Example 9.2 p.332; 9.2 Central Limit Theorem for Discrete Independent Trials, Theorem 9.4 p.343; 10.1 Generating Functions for Discrete Distributions, Example 10.4 p.368"
    checked: original
    note: "출처의 Theorem 9.4 는 같은 분포를 갖는 서로 독립인 이산 확률변수의 합에 대한 중심극한정리이다. 이 항목은 포아송분포를 모수가 λ/N 인 포아송분포를 따르는 항 N 개의 합의 분포로 적어 이 사이트의 베리–에센 어림을 쓰고, 왼쪽이 N 과 무관하다는 것으로 상수 13/2 를 얻는다. 넷째 적률은 이웃한 값의 비로 구한다. 출처는 분산이 λ 라는 것을 6.2절에서 이항분포로 짐작하고 그 증명을 Exercise 29 에 맡기며, 10.1절에서 적률생성함수로 평균과 분산이 모두 λ 임을 계산한다. 5.1절은 정해진 시간에 걸려 오는 전화의 수를 다루면서 시간을 길이가 같은 n 개의 조각으로 나누고, 조각마다의 수를 0 이나 1 로 보아 이항분포로 어림한다. 이 항목의 직관은 같은 보기를 쓰되 조각마다의 수가 포아송분포를 따르는 것으로 둔다. Exercise 32 는 독립이고 포아송분포를 따르는 두 수의 합이 모수를 더한 포아송분포를 따른다는 것을 보이라고 하며, 항 N 개로 나누는 것이 이 사실을 되풀이해 쓴 꼴이다. Example 9.2 는 동전 100번의 앞면이 40번 이상 60번 이하일 확률을 끝점을 39.5 와 60.5 로 옮겨 어림하고 실제 값과 견준다. 예시 '평균이 100 인 포아송분포에서 90 이상 110 이하일 확률'이 같은 보정을 포아송분포에서 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 포아송분포 $\psi_\lambda$와 $\mathbb{Z}_{\ge 0}$은 [[poisson-distribution|포아송분포]]의 것이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이며, 수열이 $\infty$로 발산한다는 것은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 것이다. $\omega$에서의 값이 $(X(\omega) - \lambda)^4$인 확률변수를 $(X - \lambda)^4$으로 쓰고, $|X|^3$과 $|X - \lambda|^3$은 [[sums-of-random-signs|공정한 부호의 합]]에서처럼 읽는다.

$\lambda$가 양의 실수이고, $X$가 이산 확률공간 $(\Omega, m)$ 위의 확률변수로서 포아송분포 $\psi_\lambda$를 따른다고 하자. $\mathbb{E}(X) = \lambda$이고 $\operatorname{Var}(X) = \lambda$이다. 다음이 성립한다.

1. (넷째와 셋째 적률) $\mathbb{E}(|X|^3) < \infty$이고
   $$
   \begin{aligned}
   \mathbb{E}\bigl((X - \lambda)^4\bigr) &= \lambda + 3\lambda^2, \\
   \mathbb{E}(|X - \lambda|^3) &\le \lambda\sqrt{1 + 3\lambda}
   \end{aligned}
   $$
   이다.
2. (어림) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{X - \lambda}{\sqrt{\lambda}} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{13}{2\sqrt{\lambda}}
   \end{aligned}
   $$
   이다.
3. (진짜 부등호와 구간) (2)의 $\le x$를 $< x$로 바꾸어도 같은 어림이 성립한다. $x \le y$인 모든 실수 $x$, $y$에서
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(x \le \frac{X - \lambda}{\sqrt{\lambda}} \le y\Bigr) \\
   &\qquad - (\Phi(y) - \Phi(x))\Bigr| \le \frac{13}{\sqrt{\lambda}}
   \end{aligned}
   $$
   이다.
4. (분포수렴) $(\lambda_n)$이 $\infty$로 발산하는 양의 실수의 수열이고, 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위에서 포아송분포 $\psi_{\lambda_n}$을 따르는 확률변수 $X_n$이 정해져 있으면, $(X_n - \lambda_n)/\sqrt{\lambda_n}$은 $\Phi$로 분포수렴한다.
:::

:::english
Discrete probability spaces are as in the entry on them, and the Poisson distribution $\psi_\lambda$ and $\mathbb{Z}_{\ge 0}$ are as in the entry on the Poisson distribution. $\Phi$ is the standard normal cumulative distribution function, convergence in distribution to $\Phi$ is as in the entry on convergence in distribution to a continuous distribution function, and divergence of a sequence to $\infty$ is as in the entry on that notion. We write $(X - \lambda)^4$ for the random variable whose value at $\omega$ is $(X(\omega) - \lambda)^4$, and read $|X|^3$ and $|X - \lambda|^3$ as in the entry on sums of random signs.

Let $\lambda$ be a positive real number, and let $X$ be a random variable on a discrete probability space $(\Omega, m)$ that follows the Poisson distribution $\psi_\lambda$. Then $\mathbb{E}(X) = \lambda$ and $\operatorname{Var}(X) = \lambda$. The following hold.

1. (Fourth and third moments) $\mathbb{E}(|X|^3) < \infty$, and
   $$
   \begin{aligned}
   \mathbb{E}\bigl((X - \lambda)^4\bigr) &= \lambda + 3\lambda^2, \\
   \mathbb{E}(|X - \lambda|^3) &\le \lambda\sqrt{1 + 3\lambda}.
   \end{aligned}
   $$
2. (Bound) For every real $x$,
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{X - \lambda}{\sqrt{\lambda}} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{13}{2\sqrt{\lambda}}.
   \end{aligned}
   $$
3. (Strict inequality and intervals) The same bound holds with $\le x$ replaced by $< x$ in (2). For all real $x \le y$,
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(x \le \frac{X - \lambda}{\sqrt{\lambda}} \le y\Bigr) \\
   &\qquad - (\Phi(y) - \Phi(x))\Bigr| \le \frac{13}{\sqrt{\lambda}}.
   \end{aligned}
   $$
4. (Convergence in distribution) If $(\lambda_n)$ is a sequence of positive real numbers diverging to $\infty$, and for each natural number $n$ we are given a discrete probability space $(\Omega_n, m_n)$ and a random variable $X_n$ on it that follows the Poisson distribution $\psi_{\lambda_n}$, then $(X_n - \lambda_n)/\sqrt{\lambda_n}$ converges in distribution to $\Phi$.
:::

## 직관

포아송분포는 드문 일이 몇 번 일어나는지를 세는 분포입니다. 하루에 걸려 오는 전화의 수를 떠올리면, 하루를 $N$개의 짧은 시간으로 나누어 시간마다의 전화의 수를 더해도 하루의 수가 됩니다. 서로 독립이고 포아송분포를 따르는 확률변수들의 합은 다시 포아송분포를 따르므로, $\psi_\lambda$는 모수가 $\lambda/N$인 포아송분포를 따르는 $N$개의 독립인 확률변수의 합의 분포이기도 합니다. 이렇게 합으로 적으면 베리–에센 어림을 쓸 수 있습니다.

그런데 $N$은 우리가 고르는 수입니다. 확률 $P\bigl((X - \lambda)/\sqrt\lambda \le x\bigr)$는 $N$과 아무 관계가 없으므로, 어림이 $N$마다 하나씩 생기고 모두 참입니다. $N$을 키우면 조각 하나의 모수 $\lambda/N$이 작아지고 어림의 오른쪽은 $13/(2\sqrt\lambda)$로 내려갑니다. 그래서 조각의 수가 사라진 깨끗한 어림이 남습니다.

$N$을 키운다고 어림이 $0$으로 가지는 않습니다. 조각이 많아지는 만큼 조각 하나는 거의 언제나 $0$이고 드물게 $1$인 치우친 확률변수가 되기 때문입니다. 정규 근사가 좋아지는 것은 조각의 수가 아니라 $\lambda$가 클 때입니다.

## 증명

:::idea
포아송분포의 이웃한 값의 비 $(k + 1)\,\psi_\lambda(k + 1) = \lambda\,\psi_\lambda(k)$로 적률을 하나씩 구한다. 그다음 $\psi_\lambda$를 모수가 $\lambda/N$인 분포를 따르는 $N$개의 독립인 확률변수의 합의 분포로 보고 같은 분포일 때의 베리–에센 어림을 쓴 뒤, 왼쪽이 $N$에 따라 달라지지 않으므로 오른쪽에서만 $N$을 키운다.
:::

:::hint
$\sum_k k^{j+1}\psi_\lambda(k)$에서 $k\,\psi_\lambda(k)$를 $\lambda\,\psi_\lambda(k - 1)$로 바꾸면 차수가 하나 낮은 합이 된다. 셋째 적률은 넷째와 둘째 적률로 눌러 볼 수 있다.
:::

:::hint
모수가 $\lambda/N$인 항 $N$개를 더하면 베리–에센 어림의 $L/\sqrt{N}$은 얼마 이하인가? $N$이 커질 때 이 수는 어디로 가는가?
:::

:::proof
$\mathbb{E}(X) = \lambda$와 $\operatorname{Var}(X) = \lambda$는 [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (3)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (3)이다.

**1의 증명.** $0$ 이상인 정수 $j$마다 $[0, \infty]$의 원소
$$
M_j = \sum_{k \in \mathbb{Z}_{\ge 0}} k^j\,\psi_\lambda(k)
$$
를 생각하자($k^0 = 1$). $M_0 = 1$이다. 포아송분포의 (3)에 의해 $(i + 1)\,\psi_\lambda(i + 1) = \lambda\,\psi_\lambda(i)$이다. $k = 0$인 항은 $0^{j+1} = 0$이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3)에 의해 $k \ge 1$인 항만 더해도 되고, 같은 항목의 (7)로 $k = i + 1$로 옮기면
$$
\begin{aligned}
&M_{j+1} \\
&= \sum_{i \in \mathbb{Z}_{\ge 0}} (i + 1)^{j}(i + 1)\,\psi_\lambda(i + 1) \\
&= \lambda \sum_{i \in \mathbb{Z}_{\ge 0}} (i + 1)^{j}\,\psi_\lambda(i)
\end{aligned}
$$
이다. $(i + 1)^j$을 전개하고 같은 항목의 (4)를 쓰면 차례로
$$
\begin{aligned}
M_1 &= \lambda, \\
M_2 &= \lambda(M_1 + 1) = \lambda^2 + \lambda, \\
M_3 &= \lambda(M_2 + 2M_1 + 1) \\
&= \lambda^3 + 3\lambda^2 + \lambda, \\
M_4 &= \lambda(M_3 + 3M_2 + 3M_1 + 1) \\
&= \lambda^4 + 6\lambda^3 + 7\lambda^2 + \lambda
\end{aligned}
$$
이고 모두 실수이다. $M_3 < \infty$이므로 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해 $\mathbb{E}(|X|^3) = M_3 < \infty$이다.

$(k - \lambda)^4 = k^4 - 4\lambda k^3 + 6\lambda^2k^2 - 4\lambda^3k + \lambda^4$이므로 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (3)과 분포로 구하는 기댓값의 (4)의 (ii)에 의해 $(X - \lambda)^4$의 기댓값이 있고
$$
\begin{aligned}
&\mathbb{E}\bigl((X - \lambda)^4\bigr) \\
&= M_4 - 4\lambda M_3 + 6\lambda^2M_2 \\
&\quad - 4\lambda^3M_1 + \lambda^4
\end{aligned}
$$
이다. $\lambda^4$의 계수는 $1 - 4 + 6 - 4 + 1 = 0$, $\lambda^3$의 계수는 $6 - 12 + 6 = 0$, $\lambda^2$의 계수는 $7 - 4 = 3$, $\lambda$의 계수는 $1$이므로 이 수는 $\lambda + 3\lambda^2$이다.

확률변수 $|X - \lambda|$와 $(X - \lambda)^2$의 제곱의 기댓값은 $\operatorname{Var}(X) = \lambda$와 $\lambda + 3\lambda^2$이므로 둘 다 분산이 있다. 두 확률변수의 곱은 $|X - \lambda|^3$이다. [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (1)에 의해
$$
\begin{aligned}
&\mathbb{E}(|X - \lambda|^3)^2 \\
&\quad \le \lambda(\lambda + 3\lambda^2) = \lambda^2(1 + 3\lambda)
\end{aligned}
$$
이고, 제곱근을 얻으면 (1)의 마지막 식이다.

**2의 증명.** $N$을 자연수라 하고 $\theta = \lambda/N$으로 두자. $(\mathbb{Z}_{\ge 0}, \psi_\theta)$ $N$개의 [[product-probability-space|곱 확률공간]]의 좌표 함수 $Y_1, \dots, Y_N$은 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 서로 독립이고 모두 $\psi_\theta$를 따른다. $S = Y_1 + \cdots + Y_N$이라 하면 $N\theta = \lambda$이므로 [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (2)에 의해 $S$는 $\psi_\lambda$를 따른다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)의 (ii)에 의해 $S$와 $X$는 같은 분포를 가지므로, 같은 항목의 (5)의 (i)에 의해
$$
\begin{aligned}
&P\Bigl(\frac{X - \lambda}{\sqrt\lambda} \le x\Bigr) \\
&\quad = P'\Bigl(\frac{S - \lambda}{\sqrt\lambda} \le x\Bigr)
\end{aligned}
$$
이다. $P'$은 곱 확률공간의 확률이다.

$(T, \nu) = (\mathbb{Z}_{\ge 0}, \psi_\theta)$에 [[berry-esseen-for-identical-summands|같은 분포일 때의 베리–에센 어림]]의 (1)을 자연수 $N$ 하나에서 쓰자. (1)을 $\theta$에 쓰면 $\sum_t |t|^3\,\nu(t) < \infty$이고, 평균과 분산은 모두 $\theta$이며 $\theta > 0$이다. 그 항목의 $L$은
$$
L \le \frac{\theta\sqrt{1 + 3\theta}}{\theta\sqrt{\theta}} = \frac{\sqrt{1 + 3\theta}}{\sqrt{\theta}}
$$
를 만족한다. $\sqrt\theta\,\sqrt{N} = \sqrt\lambda$이므로 [[central-limit-theorem|표준화한 합]]은 $(S - \lambda)/\sqrt\lambda$이고 $L/\sqrt{N} \le \sqrt{1 + 3\lambda/N}/\sqrt\lambda$이다. $t \ge 0$이면 $\sqrt{1 + t} \le 1 + t$이므로
$$
\begin{aligned}
&\Bigl|P\Bigl(\frac{X - \lambda}{\sqrt\lambda} \le x\Bigr) - \Phi(x)\Bigr| \\
&\quad \le \frac{13}{2\sqrt\lambda}\Bigl(1 + \frac{3\lambda}{N}\Bigr)
\end{aligned}
$$
이다. 왼쪽은 $N$에 따라 달라지지 않고 이 부등식은 모든 자연수 $N$에서 성립한다. 오른쪽을 $N$번째 항으로 하는 수열은 [[basic-limits|기본 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 합과 곱]]의 (5)에 의해 $13/(2\sqrt\lambda)$로 수렴하므로, [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 왼쪽은 $13/(2\sqrt\lambda)$ 이하이다.

**3의 증명.** 확률변수 하나 $X$는 독립인 확률변수의 (1)의 (iii)에 의해 서로 독립이고, 그 합은 $X$ 자신이며 평균은 $\lambda$, 표준편차는 $\sqrt\lambda > 0$이다. 따라서 [[berry-esseen-theorem|베리–에센 정리]]의 (4)를 항이 $X$ 하나인 합에 쓸 수 있다. $B = 13/(2\sqrt\lambda)$로 두면 그 가정은 (2)이고, 결론이 (3)이다.

**4의 증명.** $\varepsilon > 0$이라 하자. $(\lambda_n)$이 $\infty$로 발산하므로 자연수 $M$이 있어 $M$ 이상인 모든 $n$에서 $\lambda_n > \bigl(\frac{13}{2\varepsilon}\bigr)^2$이고, 이때 $\frac{13}{2\sqrt{\lambda_n}} < \varepsilon$이다. (2)에 의해 $M$ 이상인 모든 $n$과 모든 실수 $x$에서
$$
\begin{aligned}
&\Bigl|P_n\Bigl(\frac{X_n - \lambda_n}{\sqrt{\lambda_n}} \le x\Bigr) - \Phi(x)\Bigr| \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 특히 각 $x$에서 확률의 수열이 $\Phi(x)$로 수렴한다.
:::

## 예시와 반례

:::example[λ 에 따른 실제 차와 어림]
$\Delta$를 (2)의 왼쪽의 $x$에 관한 상한이라 하고 직접 계산하면 다음과 같습니다. 마지막 열은 (2)의 어림 $13/(2\sqrt\lambda)$이고, 수는 모두 약값입니다.

| $\lambda$ | $\Delta$ | $\sqrt\lambda\,\Delta$ | 어림 |
|---|---|---|---|
| $1$ | $0.236$ | $0.236$ | $6.5$ |
| $4$ | $0.129$ | $0.258$ | $3.25$ |
| $25$ | $0.0529$ | $0.265$ | $1.3$ |
| $100$ | $0.0266$ | $0.266$ | $0.65$ |
| $400$ | $0.0133$ | $0.266$ | $0.325$ |

이 표에서 실제 차는 어림의 $25$분의 $1$쯤입니다. $\lambda$가 $4$배가 될 때 어림은 꼭 절반이 되고, 실제 차도 거의 절반이 됩니다. 확률은 $1$을 넘지 않으므로 어림이 $1$ 이상인 $\lambda \le 42.25$에서는 (2)가 새로 알려 주는 것이 없습니다.
:::

:::example[평균이 100 인 포아송분포에서 90 이상 110 이하일 확률]
$X$가 $\psi_{100}$을 따르면 $90 \le X \le 110$은 $-1 \le (X - 100)/10 \le 1$과 같습니다. $\Phi(1) - \Phi(-1)$은 약 $0.6827$이고 실제 확률은 약 $0.7065$입니다. $X$의 값이 정수이므로 $89.5 \le X \le 110.5$로 적어도 같은 사건이고, 이 끝점으로 반 칸 보정한 값 $\Phi(1.05) - \Phi(-1.05)$는 약 $0.7063$으로 실제 확률에 훨씬 가깝습니다. (3)의 어림은 $1.3$이어서 이 가까움을 설명해 주지는 않습니다.
:::

:::counterexample[모수가 0 으로 가는 포아송분포]
$\lambda_n = 1/n$이고 $X_n$이 $\psi_{1/n}$을 따른다고 합시다. $X_n = 0$이면 $X_n - \lambda_n < 0$이므로
$$
\begin{aligned}
&P_n\Bigl(\frac{X_n - \lambda_n}{\sqrt{\lambda_n}} \le 0\Bigr) \\
&\quad \ge P_n(X_n = 0) = \exp(-1/n)
\end{aligned}
$$
이고, 오른쪽은 $1$로 수렴합니다. $\Phi(0) = 1/2$이므로 표준화한 확률변수는 $\Phi$로 분포수렴하지 않습니다. (4)에서 $(\lambda_n)$이 $\infty$로 발산한다는 가정을 없앨 수 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 N 을 λ 이상인 가장 작은 자연수 하나로 고정하면 어떤 어림을 얻는가?]
$3\lambda/N \le 3$이므로 $\sqrt{1 + 3\lambda/N} \le 2$이고 어림은 $13/\sqrt\lambda$입니다. 이것도 맞지만 (2)의 두 배입니다. 왼쪽이 $N$과 무관하므로 $N$ 하나를 고집할 까닭이 없습니다.
:::

:::check[λ 가 자연수가 아니어도 (2)를 쓸 수 있는가?]
쓸 수 있습니다. 증명에서 나누는 것은 $\lambda$이고 자연수인 것은 조각의 수 $N$뿐입니다. $\lambda = 1/2$이면 조각의 모수가 $1/(2N)$이 될 뿐 증명의 어느 단계도 달라지지 않습니다.
:::
