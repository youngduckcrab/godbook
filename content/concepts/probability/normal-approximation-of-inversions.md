---
title: 역전의 수의 정규 근사
title_en: Normal Approximation of the Number of Inversions
aliases: []
kind: theorem
field: probability
msc: ["60F05", "05A05"]
level: undergrad
summary: "1 부터 n 까지의 순열을 고르게 뽑을 때 역전의 수의 기댓값은 n(n − 1)/4, 분산은 n(n − 1)(2n + 5)/72 이고, 표준화한 역전의 수의 누적분포함수와 표준정규 누적함수의 차는 24/√n 이하이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, limit-of-sum-and-product, basic-limits, linearity-and-order-of-finite-sums, sum-of-integers-and-squares, symmetric-group, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, independent-random-variables, expectation, expectations-of-standard-distributions, linearity-of-expectation, variance, variance-of-a-sum, variances-of-standard-distributions, standard-normal-cumulative-function, convergence-in-distribution, berry-esseen-theorem, inversion-code-of-permutation]
proof: full
sources:
  - ref: kahle-stump-inversions-descents
    loc: "1 Introduction p.2; 3 The Mahonian distribution, Theorem 3.1 p.5, Corollary 3.2 와 Proposition 3.3 p.6; 6 Limit theorems, Theorem 6.1 p.18 과 Corollary 6.5 p.19; 6.1절의 Proposition 6.12 와 Lemma 6.13 p.21; 6.2절의 식 (6.1) 과 Proof of Theorem 6.1 p.22"
    checked: original
    note: "출처는 유한 콕세터 군의 역전의 수를 다루고, 대칭군은 A 형이다. Theorem 3.1 은 평균과 분산을 군의 차수 d_k 로 적고, Corollary 3.2 는 A_n 형에서 평균 n(n + 1)/4, 분산 (2n³ + 9n² + 7n)/72 를 적는다. n 을 n − 1 로 바꾸면 이 항목의 (1)이다. Theorem 6.1 은 표준화한 역전의 수가 표준정규분포로 분포수렴하는 것이 d_n/s_n → 0 과 같다는 정리이고, 그 증명은 (6.1)의 균등한 확률변수들의 합에 린데베르그 조건을 쓴다(Proposition 6.12). 이 항목은 같은 합에 베리–에센 정리를 써서 n 하나에서의 어림을 얻는다. 출처는 이 분포를 'Mahonian probability distribution' 이라 부른다(p.3). (1)을 균등 분포의 평균 (d − 1)/2 와 분산 (d² − 1)/12 을 더해 얻는 것은 출처의 Proposition 3.3 의 증명과 같은 계산이다. 출처의 1절은 대칭군에서 역전의 수의 중심극한정리가 이미 알려져 있고 여러 증명이 있다고 적는다(p.2). Corollary 6.5 는 바일 군의 열에서 역전의 수가 중심극한정리를 만족한다는 것이고, (3)이 대칭군인 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$을 자연수라 하자. 대칭군 $S_n$의 원소인 순열 $\sigma$와 그 역전의 수 $\operatorname{inv}(\sigma)$는 [[inversion-code-of-permutation|순열의 역전표]]의 것이다. $S_n$ 위의 [[uniform-distribution|균등 확률공간]]의 확률, 기댓값, 분산을 $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$으로 쓰고, $\operatorname{inv}$를 그 위의 확률변수로 본다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다.

1. (평균과 분산)
   $$
   \begin{aligned}
   \mathbb{E}_n(\operatorname{inv}) &= \frac{n(n - 1)}{4}, \\
   \operatorname{Var}_n(\operatorname{inv}) &= \frac{n(n - 1)(2n + 5)}{72}
   \end{aligned}
   $$
   이다. $n = 1$이면 두 수 모두 $0$이다.

아래에서 $n \ge 2$라 하고 $s_n = \sqrt{\operatorname{Var}_n(\operatorname{inv})} > 0$,
$$
W_n = \frac{\operatorname{inv} - n(n - 1)/4}{s_n}
$$
으로 둔다.

2. (어림) 모든 실수 $x$에서
   $$
   |P_n(W_n \le x) - \Phi(x)| \le \frac{24}{\sqrt{n}}
   $$
   이다. $\le x$를 $< x$로 바꾸어도 성립하고, $x \le y$이면
   $$
   \begin{aligned}
   &|P_n(x \le W_n \le y) \\
   &\quad - (\Phi(y) - \Phi(x))| \le \frac{48}{\sqrt{n}}
   \end{aligned}
   $$
   이다.
3. (분포수렴) $W_n$은 $\Phi$로 분포수렴한다.
4. (역전인 쌍의 비율) $\frac{n(n - 1)}{2}$은 $1 \le i < j \le n$인 순서쌍 $(i, j)$의 개수이다. 모든 양의 실수 $c$에 대하여 $n$번째 항이
   $$
   P_n\Bigl(\Bigl|\frac{\operatorname{inv}}{n(n - 1)/2} - \frac12\Bigr| \le \frac{c}{\sqrt{n}}\Bigr)
   $$
   인 수열은 $2\,\Phi(3c) - 1$로 수렴한다.
:::

:::english
Let $n$ be a natural number. Permutations $\sigma$, the elements of the symmetric group $S_n$, and their number of inversions $\operatorname{inv}(\sigma)$ are as in the entry on the inversion code of a permutation. We write $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$ for the probability, expectation and variance on the uniform probability space on $S_n$, and regard $\operatorname{inv}$ as a random variable on it. $\Phi$ is the standard normal cumulative distribution function, and convergence in distribution to $\Phi$ is as in the entry on convergence in distribution to a continuous distribution function.

1. (Mean and variance)
   $$
   \begin{aligned}
   \mathbb{E}_n(\operatorname{inv}) &= \frac{n(n - 1)}{4}, \\
   \operatorname{Var}_n(\operatorname{inv}) &= \frac{n(n - 1)(2n + 5)}{72}.
   \end{aligned}
   $$
   Both are $0$ if $n = 1$.

Below, let $n \ge 2$, put $s_n = \sqrt{\operatorname{Var}_n(\operatorname{inv})} > 0$ and
$$
W_n = \frac{\operatorname{inv} - n(n - 1)/4}{s_n}.
$$

2. (Bound) For every real $x$,
   $$
   |P_n(W_n \le x) - \Phi(x)| \le \frac{24}{\sqrt{n}}.
   $$
   The same holds with $\le x$ replaced by $< x$, and if $x \le y$ then
   $$
   \begin{aligned}
   &|P_n(x \le W_n \le y) \\
   &\quad - (\Phi(y) - \Phi(x))| \le \frac{48}{\sqrt{n}}.
   \end{aligned}
   $$
3. (Convergence in distribution) $W_n$ converges in distribution to $\Phi$.
4. (Proportion of inverted pairs) $\frac{n(n - 1)}{2}$ is the number of ordered pairs $(i, j)$ with $1 \le i < j \le n$. For every positive real $c$, the sequence whose $n$th term is
   $$
   P_n\Bigl(\Bigl|\frac{\operatorname{inv}}{n(n - 1)/2} - \frac12\Bigr| \le \frac{c}{\sqrt{n}}\Bigr)
   $$
   converges to $2\,\Phi(3c) - 1$.
:::

## 직관

순열을 아무렇게나 뽑으면 큰 수가 작은 수보다 앞에 오는 쌍은 전체 쌍의 절반쯤일 것입니다. 이 정리는 절반에서 얼마나 벗어나는지를 말합니다. 역전의 수는 쌍마다 하나씩, 모두 $n(n - 1)/2$개의 지시확률변수의 합이지만 $n \ge 3$이면 이 확률변수들은 서로 독립이 아닙니다. $(1, 2)$와 $(2, 3)$이 모두 역전이면 $(1, 3)$도 반드시 역전이기 때문입니다.

역전표가 이 어려움을 없앱니다. 역전의 수는 역전표의 자리 $n$개의 합이고, 이 $n$개의 수는 서로 독립입니다. $k$번째 수는 $0$부터 $k - 1$까지 고르게 분포하므로 자리마다 분포가 다르고 뒤로 갈수록 크게 흔들립니다. 그래서 같은 분포를 따르는 항의 중심극한정리는 쓸 수 없고, 분포가 달라도 되는 베리–에센 정리를 씁니다. 가장 크게 흔들리는 자리도 평균에서 $(n - 1)/2$보다 멀리 가지 않는데, 합의 표준편차는 $n\sqrt{n}/6$쯤이어서 한 자리가 합을 좌우하지 못합니다.

$n\sqrt{n}/6$을 쌍의 개수 $n(n - 1)/2$로 나누면 $1/(3\sqrt{n})$쯤입니다. 그래서 (4)의 비율은 $\frac12$에서 $1/\sqrt{n}$ 크기로 벗어나고, 극한에 $3c$가 나타납니다.

## 증명

:::idea
역전의 수를 역전표의 합으로 적어 평균과 분산을 더한다. 각 항이 평균에서 $(n - 1)/2$ 넘게 벗어나지 않으므로 베리–에센 정리의 (3)을 쓴다.
:::

:::hint
$c_k + 1$은 $\{1, \dots, k\}$ 위의 균등 분포를 따른다. 이 분포의 평균과 분산은 이미 구해 두었다.
:::

:::hint
$8A/s_n$의 제곱을 $n$의 식으로 적고 $2(n - 1) \le 2n + 5$를 써 보라.
:::

:::proof
$c_1, \dots, c_n$을 순열의 역전표의 확률변수라 하자. 그 항목의 (2)에 의해 $c_1, \dots, c_n$은 [[independent-random-variables|서로 독립]]이고, $a$가 $0 \le a \le k - 1$인 정수이면 $P_n(c_k = a) = 1/k$이다. 그 항목의 (3)에 의해 $\operatorname{inv} = c_1 + \cdots + c_n$이다.

**1의 증명.** $c_k + 1$은 $\{1, \dots, k\}$ 위의 [[random-variable-and-its-distribution|균등 분포를 따른다]]. [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (4)와 [[variances-of-standard-distributions|여러 분포의 분산]]의 (4)에 의해 그 기댓값은 $(k + 1)/2$, 분산은 $(k^2 - 1)/12$이므로, [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 [[variance|분산]]의 (3)에 의해
$$
\begin{aligned}
\mathbb{E}_n(c_k) &= \frac{k - 1}{2}, \\
\operatorname{Var}_n(c_k) &= \frac{k^2 - 1}{12}
\end{aligned}
$$
이다. 기댓값의 선형성의 (5)의 (ii)와 [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (3)에 의해
$$
\mathbb{E}_n(\operatorname{inv}) = \frac12\sum_{k=1}^{n}(k - 1) = \frac{n(n - 1)}{4}
$$
이고, [[variance-of-a-sum|합의 분산]]의 (3)과 제곱의 합의 (2)에 의해
$$
\begin{aligned}
&\operatorname{Var}_n(\operatorname{inv}) = \frac{1}{12}\sum_{k=1}^{n}(k^2 - 1) \\
&= \frac{1}{12}\Bigl(\frac{n(n + 1)(2n + 1)}{6} - n\Bigr) \\
&= \frac{n(2n^2 + 3n - 5)}{72} \\
&= \frac{n(n - 1)(2n + 5)}{72}
\end{aligned}
$$
이다.

**2의 증명.** $n \ge 2$이면 (1)의 분산은 양수이다. $0 \le c_k \le k - 1$이므로 $|c_k - \mathbb{E}_n(c_k)| \le \frac{k - 1}{2} \le \frac{n - 1}{2}$이다. [[berry-esseen-theorem|베리–에센 정리]]의 (3)을 $A = \frac{n - 1}{2}$로 쓰면 차는 $8A/s_n = 4(n - 1)/s_n$ 이하이다. 그 제곱은
$$
\begin{aligned}
&\frac{16(n - 1)^2 \cdot 72}{n(n - 1)(2n + 5)} \\
&= \frac{576}{n}\cdot\frac{2(n - 1)}{2n + 5} \le \frac{576}{n}
\end{aligned}
$$
이므로 $8A/s_n \le 24/\sqrt{n}$이다. $< x$와 구간의 꼴은 베리–에센 정리의 (4)를 $B = 24/\sqrt{n}$으로 쓴 것이다.

**3의 증명.** $24/\sqrt{n}$은 $\varepsilon > 0$이고 $n > (24/\varepsilon)^2$이면 $\varepsilon$보다 작다. (2)에 의해 모든 $x$에서 $P_n(W_n \le x)$는 $\Phi(x)$로 수렴한다.

**4의 증명.** $j$마다 $i < j$인 $i$가 $j - 1$개이므로 쌍의 개수는 $\sum_{j=1}^{n}(j - 1) = n(n - 1)/2$이다. $n \ge 2$에서 양의 실수
$$
t_n = \frac{c}{\sqrt{n}}\cdot\frac{n(n - 1)}{2s_n}
$$
를 생각하자. $\bigl|\operatorname{inv}/\frac{n(n - 1)}{2} - \frac12\bigr| \le \frac{c}{\sqrt{n}}$에 $\frac{n(n - 1)}{2s_n}$을 곱하면 $|W_n| \le t_n$이므로 두 사건은 같다. (1)에 의해
$$
\begin{aligned}
t_n^2 &= \frac{c^2}{n}\cdot\frac{n^2(n - 1)^2}{4} \\
&\quad \cdot\frac{72}{n(n - 1)(2n + 5)} \\
&= \frac{18c^2(n - 1)}{2n + 5} \\
&= \frac{18c^2(1 - 1/n)}{2 + 5/n}
\end{aligned}
$$
이고, [[basic-limits|기본 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 합과 곱]]에 의해 $t_n^2$은 $9c^2$으로 수렴한다. $|t_n - 3c| = |t_n^2 - 9c^2|/(t_n + 3c) \le |t_n^2 - 9c^2|/(3c)$이므로 $t_n$은 $3c$로 수렴한다. (2)의 구간의 꼴과 $\Phi(-t_n) = 1 - \Phi(t_n)$([[standard-normal-cumulative-function|표준정규 누적함수]]의 (3))에 의해
$$
\begin{aligned}
&|P_n(-t_n \le W_n \le t_n) \\
&\quad - (2\,\Phi(t_n) - 1)| \le \frac{48}{\sqrt{n}}
\end{aligned}
$$
이다. 표준정규 누적함수의 (4)에 의해 $|\Phi(t_n) - \Phi(3c)| \le |t_n - 3c|/\sqrt{2\pi}$이므로 $2\,\Phi(t_n) - 1$은 $2\,\Phi(3c) - 1$로 수렴하고, 확률도 같은 수로 수렴한다.
:::

## 예시와 반례

:::example[역전의 수의 실제 차]
$W_n$의 누적분포함수와 $\Phi$의 차의 상한을 직접 계산하면 $n = 5$에서 약 $0.096$, $n = 10$에서 약 $0.037$, $n = 20$에서 약 $0.014$, $n = 50$에서 약 $0.0038$입니다. (2)의 어림은 $n = 50$에서도 약 $3.4$여서 $1$을 넘습니다. 계산한 값은 $n$이 $10$에서 $20$으로 두 배가 될 때 절반보다 더 줄어, $1/\sqrt{n}$보다 빠르게 작아지는 것으로 보입니다. 어림 $24/\sqrt{n}$은 수렴을 증명하기에는 넉넉하지만 실제 크기를 알려 주지는 않습니다.
:::

:::example[50개의 수에서 역전인 쌍의 비율]
$n = 50$이면 쌍은 $1225$개이고 역전의 수의 평균은 $612.5$, 표준편차는 약 $59.8$입니다. $c = 1/3$으로 두면 $c/\sqrt{50}$은 약 $0.047$이고, 역전인 쌍의 비율이 $0.453$과 $0.547$ 사이일 확률은 약 $0.666$입니다. (4)의 극한은 $2\,\Phi(1) - 1$, 약 $0.683$입니다. $n = 100$이면 같은 $c$에서 확률은 약 $0.675$입니다.
:::

:::counterexample[자리마다의 값을 그대로 더한 합]
균등한 순열에서 $k$번째 자리의 값 $\sigma(k)$는 모두 $\{1, \dots, n\}$ 위의 균등 분포를 따르고 $n \ge 2$이면 분산이 양수입니다. 그러나 그 합 $\sigma(1) + \cdots + \sigma(n)$은 언제나 $n(n + 1)/2$이어서 분산이 $0$입니다. 이 값들은 서로 독립이 아니기 때문입니다. 항이 고르게 분포한다는 것만으로는 합의 정규 근사가 나오지 않고, 역전표를 쓴 까닭은 독립을 얻는 데 있습니다.
:::

## 확인 질문

:::check[n = 2 일 때 W₂ 의 값과 (2)의 양쪽은 어떻게 되는가?]
역전의 수는 $0$이나 $1$이고 확률은 $\frac12$씩입니다. 평균은 $\frac12$, 분산은 $\frac{2\cdot 1\cdot 9}{72} = \frac14$이므로 $W_2$의 값은 $-1$과 $1$입니다. 차의 상한은 $\Phi(1) - \frac12$, 약 $0.341$이고 오른쪽은 약 $17$입니다.
:::

:::check[역전이 아닌 쌍의 개수에 대해서도 같은 어림이 성립하는가?]
성립합니다. 역전이 아닌 쌍의 개수는 $\frac{n(n - 1)}{2} - \operatorname{inv}$이고, 표준화하면 $-W_n$입니다. $P_n(-W_n \le x) = 1 - P_n(W_n < -x)$이고 $\Phi(x) = 1 - \Phi(-x)$이므로 (2)의 $<$ 꼴에서 같은 어림이 나옵니다.
:::
