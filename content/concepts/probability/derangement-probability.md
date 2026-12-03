---
title: 고정점이 없는 치환의 확률
title_en: The Probability That a Random Permutation Has No Fixed Point
aliases: [모자 문제, 모자 확인 문제, 몽모르의 문제, 교란순열의 확률, hat check problem, problème des rencontres, probability of a derangement]
kind: theorem
field: probability
msc: ["60C05"]
level: undergrad
summary: 원소가 n 개인 집합의 치환 전체 위의 균등 확률공간에서, 고정점이 없을 확률은 0 부터 n 까지의 (−1)^j/j! 의 합이고 n 이 커지면 exp(−1) 로 수렴하며, 그 차는 1/(n+1)! 이하이고 부호가 번갈아 바뀐다. 정한 점들이 고정될 확률과 고정점이 정확히 k 개일 확률도 구한다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, factorial-from-zero, sequence, limit-of-sequence, basic-limits, squeeze-lemma, tail-of-a-sequence, limit-of-sum-and-product, series-and-partial-sums, linearity-of-series, sum-of-a-series, series-indexed-from-zero, alternating-series-test, exponential-power-series, exponential-function, discrete-probability-space, properties-of-probability, uniform-distribution, counting-by-fibres, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, derangement]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 3.2절 Combinations, 소절 Hat Check Problem, Example 3.12 (p.105–106), Table 3.9 (p.106); 3.1절 Permutations, 소절 Fixed Points (p.82), 연습문제 21 (p.91), Historical Remarks 의 모자 문제 문단 (p.85–86); 4.1절 연습문제 34 (p.155); 6.1절 Example 6.8 (p.232), 연습문제 14 (p.248–249); 6.2절 연습문제 15 (p.265)
    checked: original
    note: "출처 Example 3.12(p.105–106)는 확률의 포함배제 원리로 P(Ai) = (n − 1)!/n! = 1/n, P(Ai ∩ Aj) = (n − 2)!/n! 을 구하고 'Continuing in this way' 로 P(no fixed point) = 1/2! − 1/3! + ⋯ + (−1)^n/n! 을 얻는다. 이 항목의 (1)은 그 계산의 P(Ai), P(Ai ∩ Aj) 를 정한 점들의 임의의 집합 K 로 적은 것이고, (2)의 q_n 은 출처의 식에 0 번째와 1 번째 항 1 − 1 = 0 을 붙인 것이다. 출처의 식은 n ≥ 2 에서 q_n 과 같은 수이고 n = 1 에서는 빈 합 0 으로 읽어야 맞는다. 출처는 그 바로 뒤(p.106)에서 e^{−1} 을 1/2! − 1/3! + ⋯ + (−1)^n/n! + ⋯ 로 적은 다음 고정점이 없을 확률이 'the sum of the first n terms in the expression for e^{−1}' 이라고 하는데, 그렇게 적은 e^{−1} 의 처음 n 개 항의 합은 (−1)^{n+1}/(n + 1)! 까지의 합이므로 고정점이 없을 확률은 그 표현의 처음 n − 1 개 항의 합이다(PDF 를 그려 확인). 같은 책의 Historical Remarks(p.86)는 같은 수를 e^x 의 전개의 x = −1 에서의 'first n + 1 terms' 라고 적고, 이것은 q_n 과 맞는다. 극한 (3)은 출처 p.106 의 '이 급수는 매우 빨리 수렴한다'와 Table 3.9(n = 3 부터 10)에 대응한다. 오차의 어림 (4)는 출처가 p.106 에서 'the probability of no fixed point alternately increases and decreases as n increases' 라고 관찰하는 것과 같은 현상을 부호와 크기로 진술한 것이고, 출처 3.1절 소절 Fixed Points(p.82)는 n ≥ 10 에서 정확한 확률이 소수점 여섯째 자리까지 1/e 과 같다고 말한다. 출처 Historical Remarks(p.85–86)는 몽모르의 점화식 w_n = (n − 1)w_{n−1} + (n − 1)w_{n−2} 와 w_n = n w_{n−1} + (−1)^n 에서 p_i = w_i/i! 의 차 p_i − p_{i−1} = (−1)^i/i! 을 얻어 더한다. 이 항목의 (2)의 증명도 차를 구해 더하는데, 차의 점화식을 교란순열 항목의 (3)의 둘째 식 d_{n+2} = (n + 1)(d_{n+1} + d_n) 에서 바로 얻는다. 교란순열 항목의 (4)는 같은 등식을 정수의 거듭제곱 (−1)^j 와 덧셈군 (ℝ, +) 의 유한 합으로 진술하고, 이 항목의 q_n 은 실수의 거듭제곱과 0부터 번호가 붙은 수열의 유한 합으로 쓴 것이어서 (2)를 따로 증명한다. 고정점이 정확히 k 개일 확률 (5)는 출처 3.1절 소절 Fixed Points(p.82)가 p_k(n) 이라 부르고 모의실험으로 어림하는 수이고, 연습문제 21(p.91)은 고정점이 정확히 j 개인 치환의 개수를 세어 고정점이 0 개인 것과 1 개인 것의 관계를 짐작해 보라고 한다. 예 '원소가 다섯 개일 때 고정점의 개수의 확률'의 마지막 문단이 비교하는 두 확률이 그 두 개수를 n! 로 나눈 것이다. (1)의 1/n 과 1/(n(n − 1)) 은 출처 6.2절 연습문제 15(p.265)가 E(X_i^2) = 1/n, E(X_i · X_j) = 1/n(n − 1) 로 보이라고 하는 수이고, 6.1절 연습문제 14(p.248–249)는 같은 X_j 의 E(X_j), E(X_j · X_k) 를 묻는다. 출처 6.1절 Example 6.8(p.232)은 고정점의 개수를 X_1 + ⋯ + X_n 으로 써서 그 평균이 1 이라는 것을 보이고, 4.1절 연습문제 34(p.155)는 네 사람의 모자 문제에서 X_j 의 분포를 묻는다. 예 '원소가 다섯 개일 때 고정점의 개수의 확률'의 q_5 = 11/30 은 출처 Table 3.9 의 n = 5 의 .366667 과 같은 수이다. 확인 질문 '$q_n$은 $n$이 커질수록 줄어드는가?'가 드는 q_3 = 1/3, q_4 = 3/8 은 출처 Table 3.9 의 n = 3, 4 의 .333333, .375 와 같은 수이고, 늘었다 줄었다 한다는 그 답은 위의 p.106 의 관찰과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(생일 문제 p₂₂, p₂₃ 재계산, Grinstead–Snell p.106 의 'first n terms' 원문 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 집합 $Y$의 치환 전체의 집합 $S_Y$, 고정점, 교란순열, 교란순열의 개수 $d_n$, 고정점을 정한 치환의 집합 $F_K$는 [[derangement|교란순열]]의 진술(그 (1)의 (i))의 것이다. 순열의 수 $P(n, k)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이고(두 정수를 받으므로 사건 하나를 받는 확률 $P$와 구별된다), 이항계수 $C(n, k)$와 $\mathscr{P}_k(Y)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]가 쓰는 것이다. 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]이고, $0$ 이상인 정수 $j$의 계승 $j!$은 [[factorial-from-zero|0부터의 계승]]의 것이다. 0부터 번호가 붙은 수열의 유한 합 $\sum_{j=0}^{n}$은 [[series-indexed-from-zero]]의 것이고, 지수함수 $\exp$는 [[exponential-function]]의 것이다. 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수로 본다.

**기호.** $0$ 이상인 정수 $n$마다
$$
q_n = \sum_{j=0}^{n} (-1)^j\, (j!)^{-1}
$$
로 둔다. $Y$가 원소를 $n$개 갖는 집합이면 $S_Y$는 원소를 $P(n, n)$개 갖는 유한집합이고 $P(n, n) \ge 1$이므로([[number-of-injections|단사의 개수와 순열의 수]]의 (8), (3)), $S_Y$ 위의 균등 확률공간이 있다. 그 확률을 $P$로 쓴다. $\sigma \in S_Y$의 고정점 전체의 집합을 $\operatorname{Fix}(\sigma) = \{y \in Y : \sigma(y) = y\}$로 쓰고, $Y$의 교란순열 전체의 집합을 $D(Y)$로 쓴다. 기호 $q_n$, $\operatorname{Fix}(\sigma)$, $D(Y)$는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다. (1), (2), (5)에서 $n$은 $0$ 이상인 정수이고 $Y$는 원소를 $n$개 갖는 집합이다.

1. (정한 점들이 고정될 확률) $K \subseteq Y$이고 $t = |K|$이면 $P(F_K) = P(n, t)^{-1}$이다. 특히 $n \ge 1$이고 $y \in Y$이면
   $$
   P(\{\sigma \in S_Y : \sigma(y) = y\}) = \frac{1}{n}
   $$
   이고, $n \ge 2$이고 $y$, $y'$이 $Y$의 서로 다른 원소이면 $\sigma(y) = y$이고 $\sigma(y') = y'$인 $\sigma \in S_Y$ 전체의 확률은 $\dfrac{1}{n(n - 1)}$이다.
2. (고정점이 없을 확률) $d_n\, (n!)^{-1} = q_n$이다. 따라서 $P(D(Y)) = q_n$이고, 고정점이 적어도 하나인 치환 전체의 확률은 $1 - q_n$이다.
3. (극한) $n$번째 항이 $q_n$인 수열은 $\exp(-1)$로 수렴한다.
4. (오차) $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\frac{1}{(n + 1)!} - \frac{1}{(n + 2)!} \\
   &\quad \le (-1)^n \bigl(q_n - \exp(-1)\bigr) \\
   &\quad \le \frac{1}{(n + 1)!}
   \end{aligned}
   $$
   이다. 따라서 $|q_n - \exp(-1)| \le 1/(n + 1)!$이고, $n$이 짝수이면 $q_n > \exp(-1)$, 홀수이면 $q_n < \exp(-1)$이다.
5. (고정점이 정확히 $k$개일 확률) $0 \le k \le n$이면
   $$
   \begin{aligned}
   &P(\{\sigma \in S_Y : |\operatorname{Fix}(\sigma)| = k\}) \\
   &\quad = (k!)^{-1}\, q_{n-k}
   \end{aligned}
   $$
   이다. 또 $0$ 이상인 정수 $k$를 하나 정하면, $j$번째 항이 $(k!)^{-1}\, q_j$인 수열은 $\exp(-1)\, (k!)^{-1}$로 수렴한다.
:::

:::english
Discrete probability spaces and probabilities are as in the entry on discrete probability spaces, and uniform probability spaces as in the entry on the uniform distribution. The set $S_Y$ of all permutations of a set $Y$, fixed points, derangements, the number $d_n$ of derangements, and the set $F_K$ of permutations fixing given points are as in the statement of the entry on derangements (in its (1)(i)). The number of permutations $P(n, k)$ is as in the entry on the number of injections (it takes two integers, so it is distinguished from the probability $P$, which takes one event), and the binomial coefficient $C(n, k)$ and $\mathscr{P}_k(Y)$ are as used in the entry on the number of subsets of a given size. Powers are powers of real numbers, and the factorial $j!$ of an integer $j \ge 0$ is as in the entry on factorials from zero. The finite sum $\sum_{j=0}^{n}$ of a sequence indexed from zero is as in the entry on series indexed from zero, and the exponential function $\exp$ is as in the entry on the exponential function. Integers are regarded as real numbers by (K7).

**Notation.** For each integer $n \ge 0$ put
$$
q_n = \sum_{j=0}^{n} (-1)^j\, (j!)^{-1}.
$$
If $Y$ is a set with $n$ elements, then $S_Y$ is a finite set with $P(n, n)$ elements and $P(n, n) \ge 1$ (by (8) and (3) of the entry on the number of injections), so there is the uniform probability space on $S_Y$. Write $P$ for its probability. Write $\operatorname{Fix}(\sigma) = \{y \in Y : \sigma(y) = y\}$ for the set of fixed points of $\sigma \in S_Y$, and $D(Y)$ for the set of all derangements of $Y$. The symbols $q_n$, $\operatorname{Fix}(\sigma)$, $D(Y)$ are names used only in this entry.

The following hold. In (1), (2), (5), $n$ is an integer with $n \ge 0$ and $Y$ is a set with $n$ elements.

1. (The probability that given points are fixed) If $K \subseteq Y$ and $t = |K|$, then $P(F_K) = P(n, t)^{-1}$. In particular, if $n \ge 1$ and $y \in Y$, then
   $$
   P(\{\sigma \in S_Y : \sigma(y) = y\}) = \frac{1}{n},
   $$
   and if $n \ge 2$ and $y$, $y'$ are distinct elements of $Y$, then the set of all $\sigma \in S_Y$ with $\sigma(y) = y$ and $\sigma(y') = y'$ has probability $\dfrac{1}{n(n - 1)}$.
2. (The probability of no fixed point) $d_n\, (n!)^{-1} = q_n$. Hence $P(D(Y)) = q_n$, and the set of all permutations with at least one fixed point has probability $1 - q_n$.
3. (The limit) The sequence whose $n$th term is $q_n$ converges to $\exp(-1)$.
4. (The error) For every integer $n \ge 0$,
   $$
   \begin{aligned}
   &\frac{1}{(n + 1)!} - \frac{1}{(n + 2)!} \\
   &\quad \le (-1)^n \bigl(q_n - \exp(-1)\bigr) \\
   &\quad \le \frac{1}{(n + 1)!}.
   \end{aligned}
   $$
   Hence $|q_n - \exp(-1)| \le 1/(n + 1)!$, and $q_n > \exp(-1)$ if $n$ is even, $q_n < \exp(-1)$ if $n$ is odd.
5. (The probability of exactly $k$ fixed points) If $0 \le k \le n$, then
   $$
   \begin{aligned}
   &P(\{\sigma \in S_Y : |\operatorname{Fix}(\sigma)| = k\}) \\
   &\quad = (k!)^{-1}\, q_{n-k}.
   \end{aligned}
   $$
   Moreover, for a fixed integer $k \ge 0$, the sequence whose $j$th term is $(k!)^{-1}\, q_j$ converges to $\exp(-1)\, (k!)^{-1}$.
:::

## 직관

$n$명이 맡긴 모자를 무작위로 돌려줄 때 아무도 자기 모자를 받지 못할 확률을 묻는 것이 이 항목의 (2)입니다. 사람을 $Y$의 원소로, 돌려주는 방법을 치환 $\sigma$로 보면 "자기 모자를 받은 사람"은 고정점이고, 아무도 받지 못하는 것은 $\sigma$가 교란순열인 것입니다.

정한 한 사람이 자기 모자를 받을 확률은 $1/n$이어서((1)), 사람이 많아지면 한 사람 한 사람은 거의 자기 모자를 받지 못합니다. 그래도 사람이 $n$명이나 있으니 누군가는 받을 수 있고, 두 효과가 맞서, 아무도 받지 못할 확률은 $n$이 커지면 $\exp(-1) \approx 0.3679$에 가까워집니다((3)). $n = 1$이면 $0$, $n = 2$이면 $1/2$이지만 $n = 4$에서 이미 $3/8 = 0.375$입니다. 그 정확한 값 $q_n$은 $\exp(-1)$의 급수 $\sum (-1)^j/j!$를 $n$번째 항에서 자른 것이어서, 차가 다음 항 $1/(n + 1)!$ 이하이고 부호가 번갈아 바뀝니다((4)). $n = 10$이면 차가 $1/11! < 3 \times 10^{-8}$입니다.

고정점이 정확히 $k$개인 치환은 고정될 $k$개의 점을 고르고 나머지 $n - k$개의 점을 교란하는 것이므로, 그 확률도 $q_{n-k}$로 쓰입니다((5)). $n$이 커지면 이 확률은 $\exp(-1)/k!$에 가까워집니다.

## 증명

:::idea
(1)은 고정점을 정한 치환의 개수를 전체 치환의 개수로 나눈 것이다. (2)는 교란순열의 개수의 점화식 $d_{n+2} = (n + 1)(d_{n+1} + d_n)$을 $d_n/n!$의 점화식으로 바꾸어 이웃한 두 값의 차를 구한다. (3)과 (4)는 $\exp(-1)$의 급수와 그 꼬리에 교대급수 판정법을 쓴다.
:::

:::hint
$r_n = d_n/n!$으로 두면 $(n + 2)(r_{n+2} - r_{n+1}) = -(r_{n+1} - r_n)$이다.
:::

:::hint
$\exp(-1) - q_n$은 $j$번째 항이 $(-1)^{n+j}/(n + j)!$인 급수의 합이다.
:::

:::proof
[[number-of-injections|단사의 개수와 순열의 수]]의 번호를 "순열의 (5)"처럼, [[derangement|교란순열]]의 번호를 "교란의 (3)"처럼, [[power-of-a-real-number|실수의 거듭제곱]]의 번호를 "거듭제곱의 (1)"처럼, [[factorial-from-zero|0부터의 계승]]의 번호를 "계승의 (1)"처럼, [[series-indexed-from-zero]]의 번호를 "0부터의 급수의 (2)"처럼 쓴다. 균등 확률공간에서 사건의 확률은 [[uniform-distribution|균등 분포]]의 (2)에 의해 원소의 개수의 비이다.

**1의 증명.** [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $0 \le t \le n$이다. 교란의 (1)의 (i)에 의해 $F_K$는 원소를 $P(n - t, n - t)$개 갖고, 순열의 (5)의 (ii)에 의해 $P(n, t) \cdot P(n - t, n - t) = P(n, n)$이며, 순열의 (3)에 의해 $P(n, t) \ge 1$이다. 따라서
$$
P(F_K) = \frac{P(n - t, n - t)}{P(n, n)} = \frac{1}{P(n, t)}
$$
이다. $K = \{y\}$이면 순열의 (1)에 의해 $P(n, 1) = n$이고, $K = \{y, y'\}$($y \ne y'$)이면 $P(n, 2) = P(n, 1)\,(n - 1) = n(n - 1)$이다. 집합 $\{\sigma : \sigma(y) = y\}$와 $\{\sigma : \sigma(y) = y,\ \sigma(y') = y'\}$는 각각 $F_{\{y\}}$, $F_{\{y, y'\}}$이다.

**2의 증명.** $0$ 이상인 정수 $n$마다 $r_n = d_n\, (n!)^{-1}$로 둔다. 교란의 (3)과 계승의 (1)에 의해 $r_0 = 1$, $r_1 = 0$이다. 교란의 (3)의 둘째 식 $d_{n+2} = (n + 1)(d_{n+1} + d_n)$에 $d_{n+1} = (n + 1)!\, r_{n+1}$, $d_n = n!\, r_n$을 넣고, 계승의 (1)의 $(n + 1)! = n!\,(n + 1)$과 $(n + 2)! = (n + 1)!\,(n + 2)$를 쓰면
$$
\begin{aligned}
(n + 2)!\, r_{n+2} &= (n + 1)\,(n + 1)!\, r_{n+1} \\
&\qquad + (n + 1)!\, r_n
\end{aligned}
$$
이고, 양변을 $(n + 1)! \ne 0$(계승의 (3))으로 나누면 $(n + 2)\, r_{n+2} = (n + 1)\, r_{n+1} + r_n$, 곧
$$
\begin{aligned}
&(n + 2)\,(r_{n+2} - r_{n+1}) \\
&\quad = -(r_{n+1} - r_n)
\end{aligned}
$$
이다.

이로부터 $0$ 이상인 모든 정수 $n$에서 $r_{n+1} - r_n = (-1)^{n+1}\, \bigl((n + 1)!\bigr)^{-1}$임을 귀납법으로 보인다. $n = 0$이면 $r_1 - r_0 = -1 = (-1)^1\, (1!)^{-1}$이다. $n$에서 성립하면 위 식과 거듭제곱의 (1), 계승의 (4)의 둘째 식에 의해
$$
\begin{aligned}
&r_{n+2} - r_{n+1} \\
&\quad = -(n + 2)^{-1}\,(-1)^{n+1} \\
&\qquad \cdot \bigl((n + 1)!\bigr)^{-1} \\
&\quad = (-1)^{n+2}\, \bigl((n + 2)!\bigr)^{-1}
\end{aligned}
$$
이다.

이제 $r_n = q_n$을 귀납법으로 보인다. 0부터의 급수의 (1)에 의해 $q_0 = (-1)^0\, (0!)^{-1} = 1 = r_0$이다. $r_n = q_n$이면 0부터의 급수의 (2)에 의해 $q_{n+1} = q_n + (-1)^{n+1}\, \bigl((n + 1)!\bigr)^{-1} = r_n + (r_{n+1} - r_n) = r_{n+1}$이다.

교란의 (2)에 의해 $|D(Y)| = d_n$이고, 순열의 (8)과 (5)의 (i)에 의해 $|S_Y| = P(n, n) = n!$이므로 $P(D(Y)) = d_n\, (n!)^{-1} = q_n$이다. 고정점이 적어도 하나인 치환 전체는 $S_Y - D(Y)$이므로 [[properties-of-probability|확률의 성질]]의 (2)에 의해 그 확률은 $1 - q_n$이다.

**3의 증명.** $0$ 이상인 정수 $j$마다 $x_j = (-1)^j\, (j!)^{-1}$로 둔다. [[exponential-power-series|지수함수의 멱급수]]의 (1)을 $x = -1$에 쓰면, 0부터 번호가 붙은 수열 $(x_j)_{j \ge 0}$의 급수는 수렴하고 그 합은 $\exp(-1)$이다. [[series-indexed-from-zero]]의 정의에 의해 이것은 $i$번째 항이 $x_{i-1}$인 수열의 급수가 수렴하고 합이 $\exp(-1)$이라는 것이고, 그 수열의 $i$번째 부분합은 $\sum_{j=0}^{i-1} x_j = q_{i-1}$이다. [[series-and-partial-sums]]의 정의에 의해 $i$번째 항이 $q_{i-1}$인 수열은 $\exp(-1)$로 수렴한다. $n$번째 항이 $q_n$인 수열은 이 수열의 $1$-꼬리이므로 [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $\exp(-1)$로 수렴한다.

**4의 증명.** $n$을 정하고 자연수 $j$마다 $u_j = \bigl((n + j)!\bigr)^{-1}$로 둔다. 계승의 (1), (3)에 의해 $(n + j + 1)! = (n + j)!\,(n + j + 1) \ge (n + j)! > 0$이므로 $u_{j+1} \le u_j$, 곧 $(u_j)$는 단조감소이다. 또 계승의 (3)에 의해 $(n + j)! \ge j!$이고, $j! = (j - 1)!\, j \ge j$(계승의 (1), (3))이므로 $0 < u_j \le j^{-1}$이다. [[basic-limits|기본 극한]]의 (1), (2)와 [[squeeze-lemma|조임 정리]]의 (1)에 의해 $(u_j)$는 $0$으로 수렴한다. [[alternating-series-test|교대급수 판정법]]의 (1)에 의해 $j$번째 항이 $(-1)^j u_j$인 수열의 급수는 수렴하고, 그 합을 $S$라 하면 $-u_1 \le S \le -u_1 + u_2$이다.

3의 증명의 $(x_j)_{j \ge 0}$에 0부터의 급수의 (8)을 $K = n$으로 쓰면, $m \ge n + 1$에서 정해진 항 $x_m$의 급수는 수렴하고 $\exp(-1) = q_n + \sum_{m=n+1}^{\infty} x_m$이다. [[sum-of-a-series|급수의 합]]의 정의에 의해 $\sum_{m=n+1}^{\infty} x_m$은 $j$번째 항이 $x_{n+j}$인 수열의 급수의 합이고, 거듭제곱의 (2)의 (i)에 의해 $x_{n+j} = (-1)^n\, (-1)^j\, u_j$이다. [[linearity-of-series|급수의 선형성]]의 (2)에 의해 $j$번째 항이 $(-1)^n (-1)^j u_j$인 수열의 급수의 합은 $(-1)^n S$이므로, $\sum_{m=n+1}^{\infty} x_m = (-1)^n S$이다. 따라서 $\exp(-1) - q_n = (-1)^n S$이고, 거듭제곱의 (2)의 (i), (ii), (iv)에 의해 $(-1)^n (-1)^n = \bigl((-1)^2\bigr)^n = 1^n = 1$이므로 $(-1)^n \bigl(q_n - \exp(-1)\bigr) = -S$이다. $-S$는 $u_1 - u_2$ 이상 $u_1$ 이하이고, $u_1 = \bigl((n + 1)!\bigr)^{-1}$, $u_2 = \bigl((n + 2)!\bigr)^{-1}$이다.

거듭제곱의 (5)에 의해 $(-1)^n$은 $1$이거나 $-1$이므로 $|q_n - \exp(-1)| = \bigl|(-1)^n (q_n - \exp(-1))\bigr| \le u_1$이다. $(n + 2)! = (n + 1)!\,(n + 2) > (n + 1)!$이므로 $u_1 - u_2 > 0$이고, 따라서 $(-1)^n (q_n - \exp(-1)) > 0$이다. 거듭제곱의 (5)에 의해 $n$이 짝수이면 $q_n > \exp(-1)$, 홀수이면 $q_n < \exp(-1)$이다.

**5의 증명.** $G = \{\sigma \in S_Y : |\operatorname{Fix}(\sigma)| = k\}$로 두고, $\sigma \in G$에 $\operatorname{Fix}(\sigma)$를 대응시키는 함수 $G \to \mathscr{P}_k(Y)$를 생각한다. $L \in \mathscr{P}_k(Y)$ 위의 섬유는 고정점 전체의 집합이 정확히 $L$인 치환 전체이므로, 교란의 (5)의 (i)에 의해 원소를 $d_{n-k}$개 갖는다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)과 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|G| = C(n, k)\, d_{n-k}$이다. [[combinations-and-permutations|조합과 순열]]의 (3)에 의해 $P(n, n) = C(n, k)\, P(k, k)\, P(n - k, n - k)$이고 $C(n, k) \ne 0$(그 항목의 (1)의 (ii)에서 $C(n, k)\, P(k, k) = P(n, k) \ge 1$)이므로, 순열의 (5)의 (i)과 이 항목의 (2)의 첫 등식($n - k$에서)에 의해
$$
\begin{aligned}
P(G) &= \frac{C(n, k)\, d_{n-k}}{P(n, n)} \\
&= \frac{d_{n-k}}{P(k, k)\, P(n - k, n - k)} \\
&= (k!)^{-1}\, d_{n-k}\, \bigl((n - k)!\bigr)^{-1} \\
&= (k!)^{-1}\, q_{n-k}
\end{aligned}
$$
이다. 둘째 문장은 (3)과 [[limit-of-sum-and-product|극한과 사칙연산]]의 (5)(상수배)이다.
:::

## 예시와 반례

:::example[원소가 다섯 개일 때 고정점의 개수의 확률]
$q_0, \dots, q_5$는 차례로 $1$, $0$, $1/2$, $1/3$, $3/8$, $11/30$입니다. 예컨대 $q_4 = q_3 + 1/24 = 9/24 = 3/8$이고 $q_5 = 3/8 - 1/120 = 44/120 = 11/30$입니다. $n = 5$에서 (5)로 고정점이 정확히 $k$개일 확률을 구하면
$$
\begin{gathered}
k = 0{:}\ q_5 = \tfrac{44}{120},\quad k = 1{:}\ q_4 = \tfrac{45}{120}, \\
k = 2{:}\ \tfrac{q_3}{2} = \tfrac{20}{120},\quad k = 3{:}\ \tfrac{q_2}{6} = \tfrac{10}{120}, \\
k = 4{:}\ \tfrac{q_1}{24} = 0,\quad k = 5{:}\ \tfrac{q_0}{120} = \tfrac{1}{120}
\end{gathered}
$$
이고 합은 $120/120 = 1$입니다. 이 경우 고정점이 정확히 하나일 확률 $45/120$이 고정점이 없을 확률 $44/120$보다 큽니다. 일반적으로 $n \ge 1$이면 두 확률은 $q_{n-1}$과 $q_n$이고, (4)에 의해 $n$이 홀수이면 $q_n < \exp(-1) < q_{n-1}$이어서 고정점이 하나일 확률이 더 크며, $n$이 짝수이면 $q_{n-1} < \exp(-1) < q_n$이어서 반대입니다.
:::

:::counterexample[고정점이 정확히 $n - 1$개인 치환]
$n \ge 1$이면 (5)에 의해 고정점이 정확히 $n - 1$개일 확률은 $\bigl((n - 1)!\bigr)^{-1} q_1 = 0$이고, 고정점이 정확히 $n$개일 확률은 $(n!)^{-1} q_0 = 1/n! > 0$입니다. 실제로 $n - 1$개의 점을 고정하는 치환은 남은 한 점을 갈 곳이 그 점 자신밖에 없으므로 그 점도 고정합니다. 그래서 $n \ge 2$이면 고정점의 개수가 $k$일 확률은 $k = n - 1$에서 $0$이고 $k = n$에서 양수이므로, $k$에 대하여 단조감소가 아닙니다.
:::

## 확인 질문

:::check[$q_n$은 $n$이 커질수록 줄어드는가?]
아닙니다. $q_2 = 1/2$, $q_3 = 1/3$, $q_4 = 3/8$이어서 $q_3 < q_4$입니다. (4)에 의해 $q_n$은 $n$이 짝수일 때 $\exp(-1)$보다 크고 홀수일 때 작으므로, $n \ge 2$에서 늘었다 줄었다를 되풀이하며 $\exp(-1)$에 가까워집니다.
:::

:::check[$n = 1$이면 (1)과 (2)는 무엇을 말하는가?]
$Y = \{y\}$이면 $S_Y$의 원소는 항등함수 하나뿐입니다. (1)은 $P(\{\sigma : \sigma(y) = y\}) = 1/1 = 1$, (2)는 $P(D(Y)) = q_1 = 1 - 1 = 0$을 말합니다. 원소가 하나인 집합의 치환은 그 원소를 반드시 고정하므로 교란순열이 없습니다.
:::
