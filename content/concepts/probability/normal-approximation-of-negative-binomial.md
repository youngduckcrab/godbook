---
title: 음이항분포의 정규 근사
title_en: Normal Approximation of the Negative Binomial Distribution
aliases: []
kind: corollary
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: "성공 확률 p 가 0 과 1 사이에 고정되어 있을 때, r번째 성공까지의 시행 횟수의 분포인 음이항분포를 표준화하면 r 이 커질 때 표준정규 누적함수로 분포수렴하고, 그 차는 √r 에 반비례하는 명시적인 수 이하이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, limit-of-sum-and-product, basic-limits, ratio-test-for-series, absolutely-summable-function, discrete-probability-space, product-probability-space, random-variable-and-its-distribution, independent-random-variables, geometric-distribution, expectation, expectation-from-distribution, expectations-of-standard-distributions, linearity-of-expectation, variance, variance-of-a-sum, variances-of-standard-distributions, cauchy-schwarz-inequality-for-expectations, sums-of-binomial-poisson-geometric, standard-normal-cumulative-function, convergence-in-distribution, central-limit-theorem, berry-esseen-for-identical-summands]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1 Important Distributions, Negative Binomial Distribution 소절 p.186–187; 6.2 Variance of Discrete Random Variables, Example 6.19 p.262 와 Exercise 26 p.267–268; 7.1 Sums of Discrete Random Variables p.289; 9.2 Central Limit Theorem for Discrete Independent Trials, Theorem 9.4 p.343 과 Exercise 5 p.354"
    checked: original
    note: "출처는 k번째 앞면이 나올 때까지 던진 횟수의 분포를 음이항분포라 하고(p.187), 이것을 'the sum of k outcomes of a geometrically distributed experiment with parameter p' 로 이해할 수 있다고 적는다. 이 항목은 그 합에 같은 분포를 갖는 항의 중심극한정리(출처의 Theorem 9.4)와 상수를 밝힌 베리–에센 어림을 쓴다. 출처의 k 가 이 항목의 r 이다. 출처의 9.2절 Exercise 5(p.354)는 주사위 눈의 합이 700 이상이 될 때까지 던진 횟수의 확률을 정규 근사로 어림하는 문제로, 정해진 양에 이를 때까지의 횟수를 다룬다는 점이 비슷하다. 7.1절도 모수가 같은 기하분포 k 개의 합성곱이 음이항분포라고 적는다(p.289). 6.2절 Exercise 26 은 (j − 1)번째 성공 뒤 j 번째 성공까지의 시행 횟수 X_j 를 더한 T_n 의 기댓값과 분산을 구하고, 동전의 앞면이 n 번 나올 때까지 던진 횟수에 쓰라고 한다. (2)의 평균과 분산, 예시 '앞면이 100번 나올 때까지 던진 횟수'가 다루는 것과 같은 대상이다. Example 6.19 는 기하분포의 분산을 기하급수를 거듭 미분해 구한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
기하분포 $g_p$는 [[geometric-distribution|기하분포]]의 것이고, 음이항분포 $\eta_{r,p}$는 [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 것이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. $0 < p < 1$이고 $q = 1 - p$라 하자. $r$은 자연수이다.

1. (기하분포의 넷째 적률) $X$가 이산 확률공간 위의 확률변수로서 기하분포 $g_p$를 따르면 $\mathbb{E}(|X|^3) < \infty$이고
   $$
   \begin{aligned}
   &\mathbb{E}\Bigl(\Bigl(X - \frac1p\Bigr)^4\Bigr) \\
   &\quad = \frac{q(p^2 + 9q)}{p^4}
   \end{aligned}
   $$
   이다.
2. (어림) $S$가 이산 확률공간 위의 확률변수로서 음이항분포 $\eta_{r,p}$를 따르면
   $$
   \mathbb{E}(S) = \frac{r}{p}, \qquad \operatorname{Var}(S) = \frac{rq}{p^2}
   $$
   이고, 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - r/p}{\sqrt{rq}/p} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{13}{2\sqrt{r}}\sqrt{9 + \frac{p^2}{q}}
   \end{aligned}
   $$
   이다.
3. (분포수렴) $p$를 고정하고, 자연수 $r$마다 이산 확률공간과 그 위에서 $\eta_{r,p}$를 따르는 확률변수 $S_r$이 정해져 있다고 하자. $r$이 커질 때 $S_r$을 표준화한 $\bigl(S_r - r/p\bigr)\big/\bigl(\sqrt{rq}/p\bigr)$는 $\Phi$로 분포수렴한다.
4. ($p = 1$인 경우) $p = 1$이고 $S$가 $\eta_{r,1}$을 따르면 $P(S = r) = 1$이고 $\operatorname{Var}(S) = 0$이어서 $S$를 표준화할 수 없다.
:::

:::english
The geometric distribution $g_p$ is as in the entry on it, and the negative binomial distribution $\eta_{r,p}$ is as in the entry on sums of binomial, Poisson and geometric random variables. $\Phi$ is the standard normal cumulative distribution function, and convergence in distribution to $\Phi$ is as in the entry on convergence in distribution to a continuous distribution function. Let $0 < p < 1$ and $q = 1 - p$. Here $r$ is a natural number.

1. (Fourth moment of the geometric distribution) If a random variable $X$ on a discrete probability space follows the geometric distribution $g_p$, then $\mathbb{E}(|X|^3) < \infty$ and
   $$
   \begin{aligned}
   &\mathbb{E}\Bigl(\Bigl(X - \frac1p\Bigr)^4\Bigr) \\
   &\quad = \frac{q(p^2 + 9q)}{p^4}.
   \end{aligned}
   $$
2. (Bound) If a random variable $S$ on a discrete probability space follows the negative binomial distribution $\eta_{r,p}$, then
   $$
   \mathbb{E}(S) = \frac{r}{p}, \qquad \operatorname{Var}(S) = \frac{rq}{p^2},
   $$
   and for every real $x$,
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{S - r/p}{\sqrt{rq}/p} \le x\Bigr) - \Phi(x)\Bigr| \\
   &\quad \le \frac{13}{2\sqrt{r}}\sqrt{9 + \frac{p^2}{q}}.
   \end{aligned}
   $$
3. (Convergence in distribution) Fix $p$, and suppose that for each natural number $r$ we are given a discrete probability space and a random variable $S_r$ on it that follows $\eta_{r,p}$. As $r$ grows, the standardized variable $\bigl(S_r - r/p\bigr)\big/\bigl(\sqrt{rq}/p\bigr)$ converges in distribution to $\Phi$.
4. (The case $p = 1$) If $p = 1$ and $S$ follows $\eta_{r,1}$, then $P(S = r) = 1$ and $\operatorname{Var}(S) = 0$, so $S$ cannot be standardized.
:::

## 직관

성공 확률이 $p$인 시행을 되풀이하면서 $r$번째 성공까지 몇 번 시행했는지를 셉니다. 첫 성공까지의 횟수, 첫 성공 뒤 둘째 성공까지의 횟수, 이렇게 구간을 나누면 구간의 길이는 저마다 기하분포를 따르고, 시행 횟수는 길이 $r$개의 합입니다. 음이항분포가 기하분포를 따르는 독립인 확률변수 $r$개의 합의 분포라는 것은 이산 확률 강의에서 증명했으므로, 중심극한정리를 바로 쓸 수 있습니다.

기하분포는 오른쪽으로 긴 꼬리를 가진 치우친 분포입니다. 하지만 셋째 적률이 유한하므로 베리–에센 어림도 쓸 수 있고, 넷째 적률을 정확히 구하면 어림이 $p$와 $r$의 식으로 나옵니다. $p$가 $1$에 가까우면 $p^2/q$가 커져 어림이 나빠집니다. 거의 언제나 한 번에 성공하므로 합이 상수에 가깝고, 표준화할 흩어짐이 거의 없기 때문입니다.

## 증명

:::idea
기하분포에서 첫 시행이 성공인 경우와 아닌 경우를 나누면, 값의 함수의 합이 한 칸 옮긴 함수의 합으로 표현된다. 이 관계로 넷째 중심적률을 구하고, 합으로 적은 음이항분포에 같은 분포일 때의 베리–에센 어림을 쓴다.
:::

:::hint
$h : \mathbb{N} \to \mathbb{R}$의 합 $\sum_j h(j)\,g_p(j)$에서 $j = 1$인 항을 떼고 나머지를 한 칸 옮기면 $g_p(j + 1) = q\,g_p(j)$ 때문에 무엇이 나오는가?
:::

:::hint
셋째 절대 중심적률은 둘째와 넷째 중심적률의 곱의 제곱근 이하이다.
:::

:::proof
**1의 증명.** $\mathbb{N}$ 위에서 $j^4g_p(j) = j^4q^{j-1}p$는 양수이고, 이웃한 두 항의 비 $\bigl(1 + \frac1j\bigr)^4q$는 [[basic-limits|기본 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 합과 곱]]에 의해 $q < 1$로 수렴한다. [[ratio-test-for-series|급수의 비 판정법]]의 (2)와 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (9)의 (i)에 의해 $j$에서의 값이 $j^4g_p(j)$인 함수는 $\mathbb{N}$ 위에서 절대합가능하다. $0 \le i \le 4$이면 $j^i \le j^4$이므로, 같은 항목의 (4)의 (iii)과 (3)에 의해 차수가 $4$ 이하인 모든 다항식 $h(j)$에서 $h(j)\,g_p(j)$도 절대합가능하다. 그 합을 $I(h)$로 쓰자. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해 $h(X)$의 기댓값이 있고 $\mathbb{E}(h(X)) = I(h)$이다. 같은 진술에서 $\mathbb{E}(|X|^3) = \sum_{j}j^3g_p(j) < \infty$이다.

$h^{+1}(j) = h(j + 1)$로 두자. [[geometric-distribution|기하분포]]의 (1)에 의해 $g_p(1) = p$이고 $g_p(j + 1) = q\,g_p(j)$이므로, 절대합가능한 함수의 (5)로 $j = 1$을 떼고 (6)으로 한 칸 옮기면
$$
I(h) = p\,h(1) + q\,I(h^{+1})
$$
이다. $a = 1/p$, $h_i(j) = (j - a)^i$, $M_i = I(h_i)$라 하자. $M_0 = 1$이고, [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (2)와 [[variances-of-standard-distributions|여러 분포의 분산]]의 (2)에 의해 $M_1 = 0$, $M_2 = q/p^2$이다. $h_i(1) = (1 - a)^i = (-q/p)^i$이고 $h_i^{+1}(j) = \bigl((j - a) + 1\bigr)^i$을 전개할 수 있다. $i = 3$이면 $1 - q = p$이므로
$$
\begin{aligned}
pM_3 &= -\frac{q^3}{p^2} + q(1 + 3M_1 + 3M_2) \\
&= \frac{q(p^2 + 3q - q^2)}{p^2} \\
&= \frac{q(1 + q)}{p^2}
\end{aligned}
$$
이다. 마지막 등호는 $p^2 = 1 - 2q + q^2$에서 나온다. $i = 4$이면
$$
\begin{aligned}
pM_4 &= \frac{q^4}{p^3} \\
&\quad + q(1 + 4M_1 + 6M_2 + 4M_3)
\end{aligned}
$$
이고, $M_3 = q(1 + q)/p^3$을 넣어 통분하면
$$
\begin{aligned}
pM_4 = \frac{q}{p^3}\bigl(&q^3 + p^3 + 6pq \\
&+ 4q(1 + q)\bigr)
\end{aligned}
$$
이다. $p = 1 - q$이므로 $q^3 + p^3 = 1 - 3q + 3q^2$이고 $6pq = 6q - 6q^2$이며, 괄호 안은 $1 + 7q + q^2 = p^2 + 9q$이다. 따라서 $M_4 = q(p^2 + 9q)/p^4$이다.

**2의 증명.** $(\mathbb{N}, g_p)$ $r$개의 [[product-probability-space|곱 확률공간]]의 좌표 함수 $X_1, \dots, X_r$은 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 서로 독립이고 모두 $g_p$를 따른다. 이항·포아송·기하 확률변수의 합의 (4)의 (iii)에 의해 $S' = X_1 + \cdots + X_r$은 $\eta_{r,p}$를 따르고, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5)에 의해 $S$와 $S'$은 같은 분포를 가지며 두 확률변수가 실수의 집합 하나에 들 확률은 서로 같다. [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $S'$의 기댓값은 $r/p$, 분산은 $rq/p^2$이고, 분포로 구하는 기댓값의 (5)와 [[variance|분산]]의 (5)의 (iii)에 의해 $S$에서도 같다.

$X$가 $g_p$를 따른다고 하자. $|X - a|$와 $(X - a)^2$의 제곱의 기댓값은 $q/p^2$와 $M_4$이므로 [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (1)에 의해
$$
\begin{aligned}
\mathbb{E}(|X - a|^3) &\le \sqrt{\frac{q}{p^2}\cdot\frac{q(p^2 + 9q)}{p^4}} \\
&= \frac{q\sqrt{p^2 + 9q}}{p^3}
\end{aligned}
$$
이다. $\sigma = \sqrt{q}/p > 0$이므로 $\sigma^3 = q\sqrt{q}/p^3$이고, [[berry-esseen-for-identical-summands|같은 분포일 때의 베리–에센 어림]]의 $L$은
$$
L \le \frac{\sqrt{p^2 + 9q}}{\sqrt{q}} = \sqrt{9 + \frac{p^2}{q}}
$$
를 만족한다. (1)에 의해 그 항목의 셋째 적률의 가정이 성립하고, $\sigma\sqrt{r} = \sqrt{rq}/p$이므로 그 (1)을 자연수 $r$ 하나에서 $S'$에 쓰면 $S'$에 대한 어림을 얻는다. 확률이 같으므로 $S$에 대해서도 성립한다.

**3의 증명.** $c = \frac{13}{2}\sqrt{9 + p^2/q}$는 $r$에 따라 달라지지 않는 수이다. $\varepsilon > 0$이고 $r > (c/\varepsilon)^2$이면 (2)의 오른쪽 $c/\sqrt{r}$은 $\varepsilon$보다 작다. 따라서 모든 $x$에서 확률의 수열이 $\Phi(x)$로 수렴한다. ([[central-limit-theorem|중심극한정리]]의 (1)을 $S'$에 쓰고 분포수렴의 (2)로 $S_r$에 옮겨도 된다.)

**4의 증명.** 이항·포아송·기하 확률변수의 합의 (5)에 의해 $\eta_{r,1}(r) = 1$이므로 $P(S = r) = 1$이다. 분산의 (4)의 (ii)에 의해 $\operatorname{Var}(S) = 0$이다.
:::

## 예시와 반례

:::example[앞면이 100번 나올 때까지 던진 횟수]
$p = 1/2$, $r = 100$이면 평균은 $200$, 분산은 $200$이고 표준편차는 약 $14.14$입니다. $220$번 안에 끝날 확률은 약 $0.9217$이고, $\Phi(20/\sqrt{200})$은 약 $0.9214$입니다. $200$번 안에 끝날 확률은 약 $0.5282$이고 $\Phi(0) = 0.5$입니다. 끝점을 $200.5$로 옮겨 반 칸 보정하면 약 $0.5141$이 되어 조금 가까워지지만, 분포가 치우쳐 있어 차가 다 없어지지는 않습니다. (2)의 어림은 $r = 100$에서 약 $2.0$이므로 이 수들의 가까움을 보장하지 않습니다.
:::

:::example[p 에 따른 어림]
(2)의 어림에서 $\sqrt{r}$ 앞의 수 $\frac{13}{2}\sqrt{9 + p^2/q}$는 $p = 1/6$이면 약 $19.5$, $p = 1/2$이면 약 $20.0$, $p = 0.99$이면 약 $67$입니다. $p$가 작을 때에는 $19.5$에 가깝고 $p$가 $1$에 다가가면 끝없이 커집니다. $p = 1/2$에서 어림이 $1$보다 작아지려면 $r \ge 402$여야 합니다. 실제 차의 상한은 $p = 1/2$일 때 $r = 20$에서 약 $0.063$, $r = 100$에서 약 $0.028$입니다.
:::

:::counterexample[성공 확률이 r 과 함께 1 로 가는 경우]
$r \ge 2$에서 $p_r = 1 - 1/r^2$이고 $S_r$이 $\eta_{r,p_r}$을 따른다고 합시다. $P(S_r = r) = p_r^r \ge 1 - r\cdot\frac{1}{r^2} = 1 - \frac1r$입니다(시행 $r$번 가운데 한 번이라도 실패할 확률은 실패 확률의 합 이하이기 때문입니다). $r < r/p_r$이므로 $S_r$을 표준화한 것이 $0$ 이하일 확률은 $1 - \frac1r$ 이상이고, $\Phi(0) = \frac12$로 수렴하지 않습니다. (3)에서 $p$를 고정한다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[r = 1 이면 (2)는 무엇을 말하는가?]
$\eta_{1,p} = g_p$이므로 기하분포 하나에 대한 어림입니다. 오른쪽은 $\frac{13}{2}\cdot 3$보다 커서 $1$을 넘으므로 아무것도 알려 주지 않습니다. 기하분포를 따르는 확률변수 하나는 정규 근사가 잘 맞는 확률변수가 아닙니다.
:::

:::check[실패의 횟수 S − r 의 정규 근사는 어떻게 되는가?]
$S - r$의 기댓값은 $r/p - r = rq/p$이고 분산은 $S$와 같은 $rq/p^2$입니다. $S$에서 상수를 뺀 것이므로 표준화하면 $S$를 표준화한 것과 같은 확률변수가 되고, (2)와 (3)이 그대로 성립합니다.
:::
