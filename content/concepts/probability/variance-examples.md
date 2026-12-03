---
title: 분산의 예
title_en: Examples of Variance
aliases: [분산의 계산 예, 주사위의 분산, 고정점의 개수의 분산, 성공 비율의 분산, examples of variance]
kind: proposition
field: probability
msc: ["60C05"]
level: undergrad
summary: 주사위 한 번의 분산은 35/12 이고 서로 독립인 두 주사위의 합과 차의 분산은 35/6 이다. 원소가 n ≥ 2 개인 집합의 무작위 치환의 고정점의 개수는 기댓값도 분산도 1 이다. 성공 확률이 p 인 n 번의 베르누이 시행에서 성공의 비율의 분산은 pq/n 이고 1/(4n) 이하이다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, finite-set, number-of-elements-is-unique, finite-sum-of-reals, linearity-and-order-of-finite-sums, splitting-and-shifting-finite-sums, sum-of-integers-and-squares, sum-over-a-finite-set, number-of-injections, symmetric-group, derangement, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, product-probability-space, independent-random-variables, binomial-distribution, expectation, linearity-of-expectation, expectations-of-standard-distributions, expectation-by-indicators, variance, covariance-and-correlation, variance-of-a-sum, variances-of-standard-distributions]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.2절 Variance of Discrete Random Variables, Example 6.17 (p.257–258), 소절 Calculation of Variance 의 Theorem 6.6 (p.258), Example 6.18 (p.261), 소절 Bernoulli Trials (p.261), 연습문제 15 (p.265); 3.1절 Permutations, 소절 Fixed Points (p.82); 6.1절 Expected Value of Discrete Random Variables, Example 6.8 (p.232); 8.1절 Law of Large Numbers for Discrete Random Variables, 연습문제 7 (p.312), 9 (p.313)
    checked: original
    note: "(1)의 주사위 한 번의 분산 35/12 는 출처 Example 6.17(p.257–258)이 표 6.6(p.258)으로 정의에서 직접 구하고, Theorem 6.6 뒤(p.258)에서 E(X²) = 91/6 으로 다시 구한 값이며, Example 6.18(p.261)은 주사위 n 번의 합과 평균에 대해 V(An) = (35/12)/n 이라고 적는다. (2)는 출처 6.2절 연습문제 15(p.265)가 모자를 무작위로 돌려받은 n 사람에서 자기 모자를 받은 사람의 수 Sn 에 대해 E(Xi²) = 1/n, i ≠ j 일 때 E(Xi · Xj) = 1/(n(n − 1)), E(Sn²) = 2, V(Sn) = 1 을 보이라고 하는 것과 같은 사실이고, 8.1절 연습문제 9(p.313)는 그 E(Sn) = V(Sn) = 1 을 가져와 체비쇼프 부등식으로 n ≥ 11 일 때 P(Sn ≥ 11) ≤ .01 을 보이라고 한다. 출처의 3.1절 소절 Fixed Points(p.82)는 무작위 치환의 고정점의 개수를 모의실험으로 다루며 그 평균이 1 에 가깝고 6.1절 Example 6.8(p.232)에서 정확히 1 임을 보인다고 적는다. 이 항목은 공분산을 거쳐 합의 분산의 식으로 계산하고, n = 1 의 경우를 따로 둔다. (3)은 출처의 소절 Bernoulli Trials(p.261)의 V(An) = pq/n 이고, pq ≤ 1/4 는 출처 8.1절 연습문제 7(p.312)이 0 < p < 1 에서 p(1 − p) 의 최댓값을 구해 체비쇼프 부등식의 어림 1/(4nε²) 을 얻으라고 하는 것과 같은 사실이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(기하분포 p = 1/6 의 66·30, 포아송 λ = 2 의 6, 초기하 분산 공식 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
분산이 있다는 것과 $\operatorname{Var}(X)$는 [[variance|분산]]의 것이고, 공분산 $\operatorname{Cov}$는 [[covariance-and-correlation|공분산과 상관계수]]의 것이다. 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이고, 곱 확률공간과 베르누이 시행, 성공 횟수 $k$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이며, 대칭군 $S_Y$는 [[symmetric-group|대칭군]]의 것이다. $q = 1 - p$이다.

1. (주사위) $\Omega = \{1, \dots, 6\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$이면 $\mathbb{E}(X) = \tfrac{7}{2}$, $\mathbb{E}(X^2) = \tfrac{91}{6}$, $\operatorname{Var}(X) = \tfrac{35}{12}$이다. $\{1, \dots, 6\}$ 위의 균등 확률공간 두 개의 곱 확률공간에서 $Z_1(\omega) = \omega(1)$, $Z_2(\omega) = \omega(2)$이면
   $$
   \begin{aligned}
   \operatorname{Var}(Z_1 + Z_2) &= \operatorname{Var}(Z_1 - Z_2) \\
   &= \tfrac{35}{6}
   \end{aligned}
   $$
   이다.
2. (무작위 치환의 고정점) $n$이 자연수이고 $Y$가 원소를 $n$개 갖는 집합이라 하자. $S_Y$ 위의 균등 확률공간에서 $\sigma$에서의 값이 $\sigma$의 고정점의 개수인 확률변수를 $X$라 하자. $y \in Y$마다 $A_y = \{\sigma \in S_Y : \sigma(y) = y\}$로 둔다.
   - (i) $n \ge 2$이고 $y \ne z$이면 $P(A_y \cap A_z) = \dfrac{1}{n(n - 1)}$이고 $\operatorname{Cov}(\chi_{A_y}, \chi_{A_z}) = \dfrac{1}{n^2 (n - 1)}$이다.
   - (ii) $n \ge 2$이면 $\mathbb{E}(X) = 1$이고 $\operatorname{Var}(X) = 1$이다. $n = 1$이면 $X$는 상수 $1$이고 $\operatorname{Var}(X) = 0$이다.
3. (성공의 비율) $n$이 자연수이고 $0 \le p \le 1$이라 하자. 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간에서 성공의 비율 $\overline{k} = \tfrac{1}{n} k$는
   $$
   \mathbb{E}(\overline{k}) = p, \quad \operatorname{Var}(\overline{k}) = \frac{pq}{n} \le \frac{1}{4n}
   $$
   을 만족한다. 부등식의 등호는 정확히 $p = \tfrac{1}{2}$일 때 성립한다.
:::

:::english
Having a variance and $\operatorname{Var}(X)$ are as in the entry on variance, and the covariance $\operatorname{Cov}$ is as in the entry on covariance and correlation. Uniform probability spaces are as in the entry on the uniform distribution; product probability spaces, Bernoulli trials, and the number of successes $k$ are as in the entry on product probability spaces and Bernoulli trials; and the symmetric group $S_Y$ is as in the entry on the symmetric group. Write $q = 1 - p$.

1. (Dice) In the uniform probability space on $\Omega = \{1, \dots, 6\}$, if $X(\omega) = \omega$, then $\mathbb{E}(X) = \tfrac{7}{2}$, $\mathbb{E}(X^2) = \tfrac{91}{6}$, and $\operatorname{Var}(X) = \tfrac{35}{12}$. In the product of two uniform probability spaces on $\{1, \dots, 6\}$, if $Z_1(\omega) = \omega(1)$ and $Z_2(\omega) = \omega(2)$, then
   $$
   \begin{aligned}
   \operatorname{Var}(Z_1 + Z_2) &= \operatorname{Var}(Z_1 - Z_2) \\
   &= \tfrac{35}{6}.
   \end{aligned}
   $$
2. (Fixed points of a random permutation) Let $n$ be a natural number and $Y$ a set with $n$ elements. In the uniform probability space on $S_Y$, let $X$ be the random variable whose value at $\sigma$ is the number of fixed points of $\sigma$. For $y \in Y$ put $A_y = \{\sigma \in S_Y : \sigma(y) = y\}$.
   - (i) If $n \ge 2$ and $y \ne z$, then $P(A_y \cap A_z) = \dfrac{1}{n(n - 1)}$ and $\operatorname{Cov}(\chi_{A_y}, \chi_{A_z}) = \dfrac{1}{n^2 (n - 1)}$.
   - (ii) If $n \ge 2$, then $\mathbb{E}(X) = 1$ and $\operatorname{Var}(X) = 1$. If $n = 1$, then $X$ is the constant $1$ and $\operatorname{Var}(X) = 0$.
3. (Proportion of successes) Let $n$ be a natural number and $0 \le p \le 1$. In the probability space of $n$ Bernoulli trials with success probability $p$, the proportion of successes $\overline{k} = \tfrac{1}{n} k$ satisfies
   $$
   \begin{gathered}
   \mathbb{E}(\overline{k}) = p, \\
   \operatorname{Var}(\overline{k}) = \frac{pq}{n} \le \frac{1}{4n}.
   \end{gathered}
   $$
   Equality in the inequality holds exactly when $p = \tfrac{1}{2}$.
:::

## 직관

세 예는 분산을 구하는 세 가지 길을 보여 줍니다. 주사위 한 번은 값이 여섯 개뿐이어서 $\mathbb{E}(X^2) - \mathbb{E}(X)^2$을 직접 계산합니다. 두 주사위의 합과 차는 독립이어서 공분산이 $0$이므로 분산이 더해집니다. 차의 분산도 합의 분산과 같다는 것이 눈여겨볼 점입니다. 빼도 흩어짐은 줄지 않습니다.

고정점의 개수는 지시확률변수 $n$개의 합인데, 이 지시확률변수들은 독립이 아닙니다. $y$가 고정되면 나머지 $n - 1$개 위의 치환이 남으므로 $z$도 고정될 확률이 조금 커지고, 그래서 공분산이 작은 양수입니다. 분산의 합 $n \cdot \tfrac{1}{n}(1 - \tfrac{1}{n}) = 1 - \tfrac{1}{n}$에 공분산 $n(n - 1)$개의 기여 $\tfrac{1}{n}$이 더해져 정확히 $1$이 됩니다.

성공의 비율은 $p$를 모를 때 $p$를 어림하는 데 쓰는 양이고, 그 분산 $pq/n$은 $p$에 따라 다르지만 $p$가 무엇이든 $1/(4n)$ 이하입니다. $p$를 몰라도 분산의 크기를 $n$만으로 누를 수 있다는 것입니다.

## 증명

:::proof
[[variance|분산]]의 번호를 "분산의 (2)"처럼, [[covariance-and-correlation|공분산과 상관계수]]의 번호를 "공분산의 (2)"처럼, [[variance-of-a-sum|합의 분산]]의 번호를 "합의 분산의 (1)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (4)"처럼, [[variances-of-standard-distributions|여러 분포의 분산]]의 번호를 "표준 분산의 (4)"처럼, [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 번호를 "표준 기댓값의 (4)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이다.

**1의 증명.** [[uniform-distribution|균등 분포]]의 (2)에 의해 $t \in \Omega$에서 $P(X = t) = P(\{t\}) = \tfrac{1}{6}$이므로 $X$는 $\{1, \dots, 6\}$ 위의 균등 분포를 따른다. 표준 기댓값의 (4)에 의해 $\mathbb{E}(X) = \tfrac{7}{2}$이고, 표준 분산의 (4)에 의해 $X$의 분산이 있고 $\operatorname{Var}(X) = \tfrac{36 - 1}{12} = \tfrac{35}{12}$이며, 분산의 (2)에 의해 $\mathbb{E}(X^2) = \tfrac{35}{12} + \tfrac{49}{4} = \tfrac{182}{12} = \tfrac{91}{6}$이다.

곱 확률공간에서 [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 $Z_1$, $Z_2$는 서로 독립이고 각각 $\{1, \dots, 6\}$ 위의 균등 분포를 따른다. 같은 항목의 (1)의 (iii)에 의해 $Z_1$과 $Z_2$는 독립이다. 표준 분산의 (4)에 의해 둘 다 분산이 있고 분산이 $\tfrac{35}{12}$이며, 합의 분산의 (1)의 마지막 문장에 의해 $\operatorname{Var}(Z_1 \pm Z_2) = \tfrac{35}{12} + \tfrac{35}{12} = \tfrac{35}{6}$이다.

**2의 증명.** [[number-of-injections|단사의 개수와 순열의 수]]의 (8)과 (3)에 의해 $S_Y$는 원소를 $P(n, n)$개 갖고 $P(n, n)$은 자연수이므로 $S_Y$ 위의 균등 확률공간이 있다. [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (2)에 의해 $P(A_y) = 1/n$이고 $\mathbb{E}(X) = 1$이다.

(i) $n \ge 2$이고 $y \ne z$라 하자. $K = \{y, z\}$는 원소를 $2$개 갖고, $A_y \cap A_z$는 [[derangement|교란순열과 그 개수]]의 (1)의 (i)의 $F_K$이므로 원소를 $P(n - 2, n - 2)$개 갖는다. 단사의 개수의 (4)를 두 번 쓰면 $P(n, n) = n \cdot P(n - 1, n - 1) = n(n - 1) \cdot P(n - 2, n - 2)$이고, 단사의 개수의 (3)에 의해 $P(n - 2, n - 2)$는 자연수이다. 균등 분포의 (2)에 의해
$$
\begin{aligned}
&P(A_y \cap A_z) \\
&\quad = \frac{P(n - 2, n - 2)}{n(n - 1)\,P(n - 2, n - 2)} \\
&\quad = \frac{1}{n(n - 1)}
\end{aligned}
$$
이다. $\chi_{A_y}\chi_{A_z} = \chi_{A_y \cap A_z}$이므로 기댓값의 (4)와 공분산의 (2)에 의해($S_Y$가 유한집합이어서 분산의 (1)의 (ii)에 의해 두 지시확률변수의 분산이 있다)
$$
\begin{aligned}
&\operatorname{Cov}(\chi_{A_y}, \chi_{A_z}) \\
&\quad = \frac{1}{n(n - 1)} - \frac{1}{n^2} \\
&\quad = \frac{n - (n - 1)}{n^2 (n - 1)} = \frac{1}{n^2 (n - 1)}
\end{aligned}
$$
이다.

(ii) $n \ge 2$라 하자. $Y$는 원소를 $n$개 가지므로 전단사 $h : \{1, \dots, n\} \to Y$가 있다. 지시확률변수로 구하는 기댓값의 (1)을 $I = Y$에 쓰면 모든 $\sigma$에서 $X(\sigma) = \sum_{y \in Y} \chi_{A_y}(\sigma)$이고, 이 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 정의에 의해 나열 $h$에 대한 합 $\sum_{i=1}^{n} \chi_{A_{h(i)}}(\sigma)$이다. $W_i = \chi_{A_{h(i)}}$로 두면 $X = W_1 + \cdots + W_n$이다. 각 $W_i$는 값이 $0$이나 $1$이고 $W_i^2 = W_i$이므로 분산의 (2)와 기댓값의 (4)에 의해 $\operatorname{Var}(W_i) = \tfrac{1}{n} - \tfrac{1}{n^2} = \tfrac{n - 1}{n^2}$이다. $i \ne j$이면 $h$가 단사이므로 $h(i) \ne h(j)$이고, (i)에 의해 $\operatorname{Cov}(W_i, W_j) = c$, $c = \tfrac{1}{n^2(n - 1)}$이다. [[linearity-and-order-of-finite-sums]]의 (2), [[splitting-and-shifting-finite-sums|유한 합의 쪼개기]]의 (1)(쪼개는 자리 $1$)과 [[sum-of-integers-and-squares|1부터 n까지의 합]]의 (3)에 의해 $\sum_{j=2}^{n} \sum_{i=1}^{j-1} c = c \sum_{j=2}^{n} (j - 1) = c \cdot \tfrac{(n - 1)n}{2}$이다. 합의 분산의 (2)에 의해
$$
\begin{aligned}
\operatorname{Var}(X) &= n \cdot \frac{n - 1}{n^2} \\
&\quad + 2 \cdot \frac{(n - 1)n}{2} \\
&\qquad \cdot \frac{1}{n^2 (n - 1)} \\
&= \frac{n - 1}{n} + \frac{1}{n} = 1
\end{aligned}
$$
이다.

$n = 1$이면 $P(1, 1) = 1$이므로 $S_Y$는 원소가 하나이고, 그 원소는 항등함수 $i_Y$이다. $Y$의 하나뿐인 원소는 $i_Y$의 고정점이므로 $X(i_Y) = 1$이고 $X$는 상수 $1$이다. 분산의 (4)의 (ii)에 의해 $\operatorname{Var}(X) = 0$이다.

**3의 증명.** [[binomial-distribution|이항분포]]의 (2)의 (iii)에 의해 $k$는 $b_{n,p}$를 따르므로, 표준 기댓값의 (1)의 (i)에 의해 $\mathbb{E}(k) = np$이고 표준 분산의 (1)의 (i)에 의해 $k$의 분산이 있으며 $\operatorname{Var}(k) = npq$이다. $\overline{k} = \tfrac{1}{n}k + 0$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $\mathbb{E}(\overline{k}) = \tfrac{1}{n} \cdot np = p$이고, 분산의 (3)에 의해 $\operatorname{Var}(\overline{k}) = \tfrac{1}{n^2} \cdot npq = pq/n$이다. 또
$$
\begin{aligned}
\frac{1}{4} - pq &= \frac{1}{4} - p + p^2 \\
&= \Bigl(p - \frac{1}{2}\Bigr)^2 \ge 0
\end{aligned}
$$
이고([[order-properties-of-reals]]의 (5)의 (iii)), 등호는 같은 항목의 (5)의 (i)에 의해 정확히 $p = \tfrac{1}{2}$일 때이다. $0 < \tfrac{1}{n}$이므로 순서의 (6)의 (iv)에 의해 $pq/n \le 1/(4n)$이고 등호도 정확히 $p = \tfrac{1}{2}$일 때이다.
:::

## 확인 질문

:::check[$n = 2$이면 고정점의 개수 $X$의 분포는 무엇이고, 분산이 $1$임을 직접 확인할 수 있는가?]
$S_Y$의 두 원소는 항등함수(고정점 $2$개)와 두 원소를 맞바꾸는 치환(고정점 $0$개)이고 각각 확률이 $\tfrac{1}{2}$입니다. $\mathbb{E}(X) = 1$, $\mathbb{E}(X^2) = \tfrac{4}{2} = 2$이므로 $\operatorname{Var}(X) = 2 - 1 = 1$로 (2)와 맞습니다.
:::

:::check[동전을 $100$번 던질 때 앞면의 비율의 분산은 얼마 이하인가?]
(3)에 의해 $p$가 무엇이든 $\tfrac{1}{4 \cdot 100} = \tfrac{1}{400}$ 이하입니다. 공정한 동전($p = \tfrac{1}{2}$)이면 정확히 $\tfrac{1}{400}$입니다.
:::
