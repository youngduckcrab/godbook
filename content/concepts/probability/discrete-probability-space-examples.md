---
title: 이산 확률공간의 예
title_en: Examples of Discrete Probability Spaces
aliases: [기하 꼴의 확률 질량 함수, 망원 꼴의 확률 질량 함수, examples of probability mass functions]
kind: proposition
field: probability
msc: ["60A05"]
level: undergrad
summary: 값이 결과에 비례하는 네 결과의 확률공간, 자연수 위에서 n 에서의 값이 (1 − r) r 의 (n − 1) 제곱인 기하 꼴의 확률공간, 0 이상인 정수 위에서 n 에서의 값이 1/((n + 1)(n + 2)) 인 망원 꼴의 확률공간, 동전을 세 번 던진 결과와 앞면의 개수라는 같은 실험의 두 표본공간을 다루고, 사건의 확률을 계산한다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sequence, limit-of-sequence, basic-limits, tail-of-a-sequence, limit-of-sum-and-product, subsequence, series-and-partial-sums, sum-of-a-series, series-indexed-from-zero, telescoping-sum, finite-sum-of-reals, extended-nonnegative-reals, series-in-extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, operations-on-countable-sets, discrete-probability-space, properties-of-probability, uniform-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, Example 1.10 (p.24), Definition 1.3 뒤 문단 (p.26), Example 1.13 (p.29), 연습문제 4 (p.35), 6 (p.35), 21, 22 (p.37), 23 (p.38); 5.1절 Important Distributions, 소절 Geometric Distribution (p.184–185), Example 5.1 (p.186); 6.1절 Example 6.1 (p.226); 6.2절 연습문제 9 (p.264); 10.2절 Branching Processes, 연습문제 8 (p.393)
    checked: original
    note: "(1)의 '값이 결과에 비례하는' 질량은 출처 1.2절 연습문제 6(p.35)의 눈의 수에 비례하는 주사위와 같은 발상이다(여기서는 결과 네 개). (2)는 출처 Example 1.13(p.29)의 m(n) = 1/2ⁿ(r = 1/2)과 그 짝수 번째의 확률 1/3, 연습문제 22(p.37)의 (5/6)ⁿ⁻¹(1/6)(r = 5/6), 연습문제 21(p.37)의 열째·열한째·열두째 번째를 일반 r 로 한 것이고, 연습문제 23(p.38)은 같은 꼴의 질량을 {0, 1, 2, …} 위에 둔다. 출처 5.1절(p.184–185)은 0 < p < 1 인 기하분포 P(T = j) = q^{j−1}p 를 무한 번의 베르누이 시행으로 도입하는데, (2)는 r = q 이고 r = 0 을 허락하며 표본공간 ℕ 위의 질량으로 직접 둔다. (2)의 (i)은 출처 Example 5.1(p.186)의 P(T > k) = q^k 에서 k 를 하나 옮긴 것과 같다. (1)과 같은 발상의 주사위(눈의 수에 비례하는 확률)는 출처 6.2절 연습문제 9(p.264)에도 나온다. (3)의 질량은 출처 10.2절 연습문제 8 의 (b)(p.393)의 1/n(n + 1) 을 번호를 하나 옮겨 0 부터 매긴 것과 같다. (4)는 출처 Example 1.10(p.24)의 세 번 던진 동전의 여덟 결과와 연습문제 4(p.35)의 여덟 결과의 표본공간과 같은 대상이고, 앞면의 개수만 적은 표본공간을 함께 두는 것은 출처 p.26 이 두 번 던진 동전에 대해 {0, 1, 2} 위의 질량 1/4, 1/2, 1/4 를 두는 것과 같은 발상이다. (4)의 (ii)의 질량 1/8, 3/8, 3/8, 1/8 은 출처 6.1절 Example 6.1(p.226)이 세 번 던진 동전의 앞면의 개수 0, 1, 2, 3 에 주는 확률과 같다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(가산 가법성이 출처에 명제로 없다는 메모를 원문 대조). 자기 검토에서 틀린 출처 메모 3건과 범위가 넓던 일반 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
이산 확률공간, 확률 질량 함수, 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$은 [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 것이다. 거듭제곱은 [[power-of-a-real-number]]의 것이고 $r^0 = 1$이다.

다음이 성립한다.

1. (값이 결과에 비례하는 유한 표본공간) $\Omega = \{1, 2, 3, 4\}$이고 $m(k) = k/10$이면 $(\Omega, m)$은 이산 확률공간이고 $P(\{2, 4\}) = 3/5$이다.
2. (자연수 위의 기하 꼴) $r$이 $0 \le r < 1$인 실수이고 자연수 $n$에서 $m(n) = (1 - r)\,r^{n-1}$이면 $(\mathbb{N}, m)$은 이산 확률공간이다. 그 확률 $P$에 대하여
   - (i) 모든 자연수 $k$에서 $P(\{n \in \mathbb{N} : k \le n\}) = r^{k-1}$이다.
   - (ii) 짝수인 자연수 전체의 집합 $\{2j : j \in \mathbb{N}\}$의 확률은 $r/(1 + r)$이다.
3. ($0$ 이상인 정수 위의 망원 꼴) $0$ 이상인 정수 $n$에서 $m(n) = \dfrac{1}{(n + 1)(n + 2)}$이면 $(\mathbb{Z}_{\ge 0}, m)$은 이산 확률공간이고, $0$ 이상인 모든 정수 $k$에서 $P(\{n \in \mathbb{Z}_{\ge 0} : k \le n\}) = \dfrac{1}{k + 1}$이다.
4. (같은 실험의 두 표본공간) $\Omega$를 $\{1, 2, 3\}$에서 $\{0, 1\}$로의 함수 전체의 집합이라 하자. $g \in \Omega$마다 $g(i) = 1$인 $i \in \{1, 2, 3\}$의 개수를 $c(g)$로 쓰고, $k \in \{0, 1, 2, 3\}$마다 $H_k = \{g \in \Omega : c(g) = k\}$로 둔다.
   - (i) $\Omega$는 원소가 $8$개인 유한집합이고, $\Omega$ 위의 균등 확률공간에서 $P(H_0) = P(H_3) = 1/8$, $P(H_1) = P(H_2) = 3/8$이다.
   - (ii) $\bar\Omega = \{0, 1, 2, 3\}$ 위에서 $\bar m(k) = P(H_k)$로 정하면 $(\bar\Omega, \bar m)$은 이산 확률공간이고, 그 확률 $\bar P$는 모든 $E \subseteq \bar\Omega$에서 $\bar P(E) = P(\{g \in \Omega : c(g) \in E\})$를 만족한다.
:::

:::english
Discrete probability spaces, probability mass functions, and the probability $P$ are as in the entry on discrete probability spaces, and uniform probability spaces as in the entry on the uniform distribution. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ is as in (10) of the entry on sums of nonnegative terms over a set. Powers are as in the entry on powers of reals, and $r^0 = 1$.

The following hold.

1. (A finite sample space with mass proportional to the outcome) If $\Omega = \{1, 2, 3, 4\}$ and $m(k) = k/10$, then $(\Omega, m)$ is a discrete probability space and $P(\{2, 4\}) = 3/5$.
2. (Geometric type on the natural numbers) If $r$ is a real number with $0 \le r < 1$ and $m(n) = (1 - r)\,r^{n-1}$ for natural numbers $n$, then $(\mathbb{N}, m)$ is a discrete probability space. For its probability $P$:
   - (i) $P(\{n \in \mathbb{N} : k \le n\}) = r^{k-1}$ for every natural number $k$.
   - (ii) The set $\{2j : j \in \mathbb{N}\}$ of even natural numbers has probability $r/(1 + r)$.
3. (Telescoping type on the nonnegative integers) If $m(n) = \dfrac{1}{(n + 1)(n + 2)}$ for integers $n \ge 0$, then $(\mathbb{Z}_{\ge 0}, m)$ is a discrete probability space, and $P(\{n \in \mathbb{Z}_{\ge 0} : k \le n\}) = \dfrac{1}{k + 1}$ for every integer $k \ge 0$.
4. (Two sample spaces for the same experiment) Let $\Omega$ be the set of all functions from $\{1, 2, 3\}$ to $\{0, 1\}$. For $g \in \Omega$ let $c(g)$ be the number of $i \in \{1, 2, 3\}$ with $g(i) = 1$, and for $k \in \{0, 1, 2, 3\}$ put $H_k = \{g \in \Omega : c(g) = k\}$.
   - (i) $\Omega$ is a finite set with $8$ elements, and in the uniform probability space on $\Omega$, $P(H_0) = P(H_3) = 1/8$ and $P(H_1) = P(H_2) = 3/8$.
   - (ii) If $\bar m(k) = P(H_k)$ on $\bar\Omega = \{0, 1, 2, 3\}$, then $(\bar\Omega, \bar m)$ is a discrete probability space, and its probability $\bar P$ satisfies $\bar P(E) = P(\{g \in \Omega : c(g) \in E\})$ for all $E \subseteq \bar\Omega$.
:::

## 직관

이산 확률공간을 하나 정하는 일은 결과마다 $0$ 이상인 수를 주고 그 합이 $1$인지 확인하는 일입니다. 결과가 유한 개이면 유한 합을 계산하면 되고((1)), 결과가 끝없이 많으면 급수의 합이 $1$인지를 봅니다((2), (3)). (2)는 "처음으로 성공할 때까지 시도한 횟수"처럼 다음 수의 질량이 언제나 앞 수의 질량의 $r$배인 질량, 곧 $m(n + 1) = r\,m(n)$인 질량이고, (3)은 다음 수의 질량이 앞 수의 질량의 $(n + 1)/(n + 3)$배여서 그 배율이 $n$이 커질수록 $1$에 가까워지는 질량입니다.

한 실험에 표본공간을 하나만 잡아야 하는 것은 아닙니다. 동전을 세 번 던진 결과를 순서까지 모두 적으면 결과가 $8$개이고, 앞면의 개수만 적으면 $4$개입니다((4)). 뒤의 표본공간의 질량을 앞의 표본공간에서 셈으로 얻으면, 앞면의 개수에 관한 사건의 확률은 어느 표본공간에서 계산해도 같습니다((4)의 (ii)). 사진을 확대해서 보든 줄여서 보든 같은 장면인 것과 같습니다. 줄인 사진(앞면의 개수)으로는 "첫째 던지기가 앞면"이라는 사건을 말할 수 없다는 것이 다릅니다.

## 증명

:::idea
각 경우에 값이 $0$ 이상임을 보고, 전체의 합이 $1$임을 유한 합이나 급수의 합으로 계산한다. 무한 표본공간에서 사건의 확률은 그 사건을 늘어놓은 첨자열로 급수의 합을 계산한다.
:::

:::hint
(2)의 (ii)에서 $r^{2j-1} = r\,(r^2)^{j-1}$이므로 짝수 번째 항만 모은 급수는 공비가 $r^2$인 등비급수이다.
:::

:::hint
(3)에서 $\dfrac{1}{(n + 1)(n + 2)} = \dfrac{1}{n + 1} - \dfrac{1}{n + 2}$이므로 부분합은 망원 합이다.
:::

:::proof
[[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (10)"처럼, [[series-in-extended-nonnegative-reals|확장된 실수의 합 항목]]의 번호를 "확장 합의 (7)"처럼, [[discrete-probability-space]]의 번호를 "확률공간의 (3)"처럼 쓴다.

**1의 증명.** 값 $k/10$은 $0$보다 크다. $\Omega$는 유한집합이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 $\sum_{\omega \in \Omega} m(\omega) = 1/10 + 2/10 + 3/10 + 4/10 = 1$이고, 확률공간의 (3)에 의해 이산 확률공간이다. 같은 방식으로 $P(\{2, 4\}) = 2/10 + 4/10 = 3/5$이다.

**2의 증명.** $0 \le r$이므로 [[power-of-a-real-number|거듭제곱]]의 (6)의 (i)에 의해 $0 \le r^{n-1}$이고 $0 < 1 - r$이므로 $0 \le m(n)$이다. [[sum-of-a-series]]의 (6)의 (i)($a = 1 - r$, $|r| < 1$)에 의해 $n$번째 항이 $m(n)$인 수열의 급수는 수렴하고 합이 $(1 - r)/(1 - r) = 1$이다. 음 아닌 합의 (10)의 (ii)에 의해 $\sum_{n \in \mathbb{N}} m(n) = 1$이고, $\mathbb{N}$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 가산이므로 이산 확률공간이다.

(i) $A_k = \{n \in \mathbb{N} : k \le n\}$이라 하자. $p_j = j + k - 1$은 $p_j < p_{j+1}$이므로 [[subsequence]]의 첨자열이고 그 값의 집합이 $A_k$이다. 음 아닌 합의 (10)의 (i)과 확장 합의 (7)의 (iii)에 의해 $P(A_k) = \sum_{j=1}^{\infty} m(j + k - 1)$($[0, \infty]$의 원소열의 합)이다. [[sum-of-a-series]]의 (6)의 (ii)를 $K = k - 1$, $a = 1 - r$에 쓰면 $n \ge k$에서 정해진 항 $(1 - r) r^{n-1}$의 급수는 수렴하고 합이 $(1 - r) r^{k-1} / (1 - r) = r^{k-1}$이다. 그 급수는 정의에 의해 $j$번째 항이 $m(j + k - 1)$인 수열의 급수이므로, 확장 합의 (3)의 (i)에 의해 $P(A_k) = r^{k-1}$이다.

(ii) $q_j = 2j$는 첨자열이고 그 값의 집합이 짝수인 자연수 전체이다. 같은 방식으로 그 확률은 $j$번째 항이 $m(2j) = (1 - r) r^{2j-1}$인 원소열의 합이다. 거듭제곱의 (1)과 (2)의 (i)(ii)에 의해 $r^{2j-1} = r^{1 + 2(j-1)} = r\,(r^2)^{j-1}$이고, (6)의 (i)(ii)에 의해 $0 \le r^2 < 1$이므로, [[sum-of-a-series]]의 (6)의 (i)($a = (1 - r) r$, 공비 $r^2$)에 의해 이 급수는 수렴하고 합이
$$
\frac{(1 - r)\,r}{1 - r^2} = \frac{(1 - r)\,r}{(1 - r)(1 + r)} = \frac{r}{1 + r}
$$
이다($1 - r \ne 0$). 확장 합의 (3)의 (i)에 의해 이것이 그 확률이다.

**3의 증명.** $m(n)$은 양수이다. 자연수 $j$에서 $y_j = m(j - 1) = \dfrac{1}{j(j + 1)} = \dfrac{1}{j} - \dfrac{1}{j + 1}$이다. $x_i = -1/i$인 수열에 [[telescoping-sum|망원 합]]의 (3)을 쓰면 모든 자연수 $J$에서
$$
\begin{aligned}
\sum_{j=1}^{J} y_j &= \sum_{j=1}^{J} (x_{j+1} - x_j) \\
&= x_{J+1} - x_1 = 1 - \frac{1}{J + 1}
\end{aligned}
$$
이다. $J$번째 항이 $1/(J + 1)$인 수열은 $n$번째 항이 $n^{-1}$인 수열의 $1$-꼬리이므로 [[basic-limits]]의 (2)와 [[tail-of-a-sequence|꼬리]]의 (1)에 의해 $0$으로 수렴하고, [[limit-of-sum-and-product]]의 (5)에 의해 부분합은 $1$로 수렴한다. 그래서 $(y_j)$의 급수의 합은 $1$이고, [[series-indexed-from-zero]]의 정의에 의해 $(m(n))_{n \ge 0}$의 급수가 수렴하고 합이 $1$이다. 음 아닌 합의 (10)의 (iii)에 의해 $\sum_{n \in \mathbb{Z}_{\ge 0}} m(n) = 1$이고, $\mathbb{Z}_{\ge 0}$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 가산이므로 이산 확률공간이다.

$k = 0$이면 사건은 $\mathbb{Z}_{\ge 0}$ 자신이고 확률은 $1 = 1/(0 + 1)$이다. $k \ge 1$이면 $B = \{n \in \mathbb{Z} : 0 \le n \le k - 1\}$은 유한집합이고, 음 아닌 합의 (2)의 (i), [[absolutely-summable-function|절대합가능한 함수]]의 (1)의 (i)과 (9)의 (iv), [[series-indexed-from-zero]]의 범위에서만 정해진 항의 합의 정의에 의해 $P(B) = \sum_{n=0}^{k-1} m(n) = \sum_{j=1}^{k} y_j = 1 - 1/(k + 1)$이다. 구하는 사건은 $\mathbb{Z}_{\ge 0} - B$이므로 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 그 확률은 $1 - (1 - 1/(k + 1)) = 1/(k + 1)$이다.

**4의 증명.** (i) $g \in \Omega$를 값을 차례로 적은 글자열 $g(1)g(2)g(3)$으로 나타낸다. 함수의 같음에 의해 두 원소가 같은 것은 정확히 세 값이 모두 같을 때이고, 각 값은 $0$이나 $1$이므로 $\Omega$의 원소는
$$
\begin{gathered}
000,\ 100,\ 010,\ 001, \\
110,\ 101,\ 011,\ 111
\end{gathered}
$$
의 여덟 개이며 서로 다르다. 그래서 이 차례로 번호를 붙인 함수 $\{1, \dots, 8\} \to \Omega$는 전단사이고 $\Omega$는 원소가 $8$개이다. $c$의 값은 차례로 $0, 1, 1, 1, 2, 2, 2, 3$이므로 $H_0 = \{000\}$, $H_1 = \{100, 010, 001\}$, $H_2 = \{110, 101, 011\}$, $H_3 = \{111\}$이고, [[uniform-distribution|균등 분포]]의 (2)에 의해 확률은 $1/8$, $3/8$, $3/8$, $1/8$이다.

(ii) $\bar m$의 값은 $0$ 이상이고 [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 합이 $1/8 + 3/8 + 3/8 + 1/8 = 1$이므로 확률공간의 (3)에 의해 이산 확률공간이다. $E \subseteq \bar\Omega$에서 $G = \{g \in \Omega : c(g) \in E\}$라 하고, $g \in G$에서 값이 $c(g)$인 함수 $G \to E$에 음 아닌 합의 (8)을 쓰면 조각은 $k \in E$에서 $H_k$이므로 $P(G) = \sum_{k \in E} P(H_k) = \sum_{k \in E} \bar m(k) = \bar P(E)$이다.
:::

## 예시와 반례

:::example[기하 꼴에서 r 가 0 인 경우]
(2)에서 $r = 0$이면 $m(1) = 1 \cdot 0^0 = 1$이고 $n \ge 2$에서 $m(n) = 0$입니다. 늘 결과 $1$이 나오는 확률공간이고, (2)의 (i)은 $P(\{n : 1 \le n\}) = 0^0 = 1$, $k \ge 2$에서 $0^{k-1} = 0$을 주며, (2)의 (ii)는 짝수의 확률 $0/(1 + 0) = 0$을 줍니다. 경계의 값에서도 공식이 그대로 맞습니다.
:::

:::counterexample[앞면의 개수의 표본공간에 균등 분포를 주면 (4)의 질량과 다르다]
$\bar\Omega = \{0, 1, 2, 3\}$ 위의 균등 분포는 모든 값이 $1/4$이므로 (4)의 (ii)의 $\bar m$과 다릅니다($\bar m(1) = 3/8 \ne 1/4$). [[discrete-probability-space|이산 확률공간]]의 (5)에 의해 두 확률도 다르고, 실제로 사건 $\{1\}$에 $1/4$과 $3/8$을 줍니다. 둘 다 이산 확률공간이지만, (4)의 (ii)의 등식 $\bar P(E) = P(\{g : c(g) \in E\})$를 만족하는 것은 $\bar m$ 쪽뿐입니다.
:::

## 확인 질문

:::check[$\Omega = \{1, 2, 3\}$에서 $m(k) = c\,k^2$이 확률 질량 함수가 되는 실수 $c$는? 그때 $P(\{3\})$은?]
합이 $c(1 + 4 + 9) = 14c$이므로 $c = 1/14$일 때뿐이고, 이 $c$는 양수여서 값이 $0$ 이상입니다. 그때 $P(\{3\}) = 9/14$입니다.
:::

:::check[(2)에서 $r = 2/3$일 때 처음 성공까지 네 번 이상 걸릴 확률은?]
$P(\{n : 4 \le n\}) = (2/3)^{3} = 8/27$입니다((2)의 (i), $k = 4$).
:::
