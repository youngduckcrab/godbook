---
title: 오각수로 쓰는 점화식
title_en: Recurrences Along the Pentagonal Numbers
aliases: ["분할의 수의 오각수 점화식", "오일러의 점화식", "약수의 합의 오각수 점화식", "Euler's recurrence for partitions", "pentagonal recurrence"]
kind: theorem
field: combinatorics
msc: ["11P81", "05A17", "11A25"]
level: undergrad
summary: "오각수 정리에서 분할의 개수 pt(n)과 약수의 합 σ₁(n)이 오각수만큼 앞의 값들로 정해지는 점화식을 얻는다. 두 점화식의 모양은 같고 n 이 오각수일 때의 값만 다르다."
requires: [partition-generating-function, divisor-functions, generalized-pentagonal-numbers, euler-pentagonal-number-theorem, formal-power-series, summable-family-of-power-series, index-operator-on-power-series, rescaling-substitution-of-power-series]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.2. Euler’s pentagonal number theorem, Corollary 4.2.3, pp. 225–226; 4.3.4. Application: A recursion for the sum of divisors, Theorem 4.3.4, pp. 237–241; A.3.2. Euler’s pentagonal number theorem, Exercise A.3.2.1, p. 551"
    checked: original
    note: "(1)이 Corollary 4.2.3, (2)가 Theorem 4.3.4 이다. (1)의 증명은 출처와 같다. (2)의 증명에서 출처는 분할의 생성함수의 도함수에 관한 등식을 거치고, 이 항목은 무한곱에 계수에 번호를 곱하는 연산자를 바로 쓴다. Exercise A.3.2.1 은 (1)에서 앞의 몇 항만 남긴 부등식들을 묻는다."
  - ref: afp-partitions-and-q-series
    loc: "Partition'_recurrence, Pentagonal_Number_Theorem/Pentagonal_Number_Theorem.thy:362"
    checked: original
    note: "(1)을 1 부터 n 까지의 오각수에 걸친 합으로 적은 것이다. 정리 앞의 설명 글(357 행 무렵)의 식에는 부호가 빠져 있고 정리에는 있다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "1. Introduction, (1.1), p. 1; Example 3.4, (3.13), p. 14"
    checked: original
    note: "(3.13)이 (2)를 정수 j 전체에 걸친 합으로 적은 것이고, (1.1)은 처음 몇 항을 적은 꼴이다. (1.1)에서는 σ₁(0) 이 나오면 n 으로 읽고, (3.13)은 이 항목처럼 그 값을 오른쪽에 따로 둔다. 증명은 오각수 정리와, 무한곱의 계수에 관한 일반적인 등식 (3.3b)로 한다. 출처는 이 점화식이 오일러의 것이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정수 $n$에 대한 분할의 개수 $\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수와 생성함수]]의 것이고, $n < 0$이면 $\operatorname{pt}(n) = 0$이다. 자연수 $n$에 대한 약수의 합 $\sigma_1(n) = \sum_{e \mid n} e$는 [[divisor-functions|약수의 개수와 약수의 합]]의 것이다. $\omega(j) = j(3j - 1)/2$는 [[generalized-pentagonal-numbers|오각수]]의 것이다. 정수 $n$에 대하여 $\omega(j) \le n$인 정수 $j$와 $\omega(j) < n$인 정수 $j$는 유한 개이다. 합의 아래에 조건만 적은 것은 그 조건을 만족하는 모든 정수 $j$에 걸친 합이다.

$n \ge 1$인 정수에 대하여 다음이 성립한다.

1. (분할의 개수) 다음 두 등식이 성립한다.
   $$
   \sum_{\omega(j) \le n} (-1)^j \operatorname{pt}(n - \omega(j)) = 0
   $$
   $$
   \begin{aligned}
   &\operatorname{pt}(n) \\
   &\quad = \sum_{j=1}^{n} (-1)^{j-1} \bigl( \operatorname{pt}(n - \omega(j)) \\
   &\qquad\qquad + \operatorname{pt}(n - \omega(-j)) \bigr)
   \end{aligned}
   $$
2. (약수의 합) 다음이 성립한다. 오른쪽의 첫 줄은 $n = \omega(i)$인 정수 $i$가 있는 경우이다.
   $$
   \begin{aligned}
   &\sum_{\omega(j) < n} (-1)^j \sigma_1(n - \omega(j)) \\
   &\quad =
   \begin{cases}
   (-1)^{i-1} n & (n = \omega(i)), \\
   0 & (\text{그 밖의 } n)
   \end{cases}
   \end{aligned}
   $$
:::

:::english
For an integer $n$, the number of partitions $\operatorname{pt}(n)$ is as in the entry on the number of partitions, with $\operatorname{pt}(n) = 0$ for $n < 0$. For a positive integer $n$, the sum of divisors $\sigma_1(n) = \sum_{e \mid n} e$ is as in the entry on divisor functions. $\omega(j) = j(3j - 1)/2$ is as in the entry on pentagonal numbers. For an integer $n$ there are only finitely many integers $j$ with $\omega(j) \le n$, and likewise with $\omega(j) < n$. A sum with only a condition written below it runs over all integers $j$ satisfying the condition.

For an integer $n \ge 1$ the following hold.

1. (The number of partitions) The following two equalities hold.
   $$
   \sum_{\omega(j) \le n} (-1)^j \operatorname{pt}(n - \omega(j)) = 0
   $$
   $$
   \begin{aligned}
   &\operatorname{pt}(n) \\
   &\quad = \sum_{j=1}^{n} (-1)^{j-1} \bigl( \operatorname{pt}(n - \omega(j)) \\
   &\qquad\qquad + \operatorname{pt}(n - \omega(-j)) \bigr)
   \end{aligned}
   $$
2. (The sum of divisors) The following holds, where the first line on the right is the case that there is an integer $i$ with $n = \omega(i)$.
   $$
   \begin{aligned}
   &\sum_{\omega(j) < n} (-1)^j \sigma_1(n - \omega(j)) \\
   &\quad =
   \begin{cases}
   (-1)^{i-1} n & (n = \omega(i)), \\
   0 & (\text{other } n)
   \end{cases}
   \end{aligned}
   $$
:::

## 직관

$\sum_{n \ge 0} \operatorname{pt}(n) q^n$과 $(q; q)_{\infty}$는 서로 역원입니다. 두 멱급수의 곱이 $1$이라는 것을 $n$차 계수에서 읽으면 $\operatorname{pt}$의 값들 사이의 관계가 나옵니다. 보통은 이런 관계에 $n$개쯤 되는 항이 들어가지만, [[euler-pentagonal-number-theorem|오각수 정리]]에 의해 $(q; q)_{\infty}$의 계수가 대부분 $0$이므로 남는 항은 $n$ 이하인 오각수의 개수뿐입니다. 풀어 쓰면
$$
\begin{aligned}
\operatorname{pt}(n) &= \operatorname{pt}(n - 1) + \operatorname{pt}(n - 2) \\
&\quad - \operatorname{pt}(n - 5) - \operatorname{pt}(n - 7) \\
&\quad + \operatorname{pt}(n - 12) + \cdots
\end{aligned}
$$
입니다.

약수의 합은 곱셈으로 정해지는 수인데, (2)는 $n$에서 오각수를 뺀 자리의 값들을 이어 줍니다. 이런 관계가 나오는 까닭은 $(q; q)_{\infty}$가 곱이면서 동시에 드문드문한 합이라는 데 있습니다. 계수에 번호를 곱하는 연산을 곱의 꼴에 쓰면 인수 $1 - q^k$마다 $\frac{-kq^k}{1 - q^k}$가 나오고, 이것들을 모으면 약수의 합이 됩니다. 합의 꼴에 쓰면 오각수가 계수로 나옵니다.

## 증명

:::idea
(1)은 $(q; q)_{\infty} \sum_{n \ge 0} \operatorname{pt}(n) q^n = 1$의 $n$차 계수이다. (2)는 $\operatorname{idx}((q; q)_{\infty})$를 무한곱의 꼴과 오각수의 합의 꼴에서 각각 계산해 비교한 것이다.
:::

:::hint
$\frac{kq^k}{1 - q^k} = \sum_{m \ge 1} k q^{km}$이고, $km = n$인 쌍 $(k, m)$에 걸친 $k$의 합은 $\sigma_1(n)$이다.
:::

:::proof
$\mathbb{Z}$ 위의 [[formal-power-series|형식적 멱급수환]] $\mathbb{Z}[[{q}]]$에서 계산한다. $\sum_{n \ge 0}$과 $\sum_{j \in \mathbb{Z}}$은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이다. $E = (q; q)_{\infty}$로 두면 [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (2)에 의해, $\operatorname{coef}_t(E)$는 $t = \omega(j)$이면 $(-1)^j$이고 $t$가 오각수가 아니면 $0$이다. $H = \sum_{n \ge 0} h_n q^n \in \mathbb{Z}[[{q}]]$이면 $n \ge 0$에서
$$
\begin{aligned}
\operatorname{coef}_n(EH) &= \sum_{t=0}^{n} \operatorname{coef}_t(E)\, h_{n-t} \\
&= \sum_{\omega(j) \le n} (-1)^j h_{n - \omega(j)}
\end{aligned}
$$
이다. [[generalized-pentagonal-numbers|오각수]]의 (4)에 의해 $n$ 이하인 오각수와 $\omega(j) \le n$인 $j$가 일대일로 맞기 때문이다.

**1의 증명.** $h_n = \operatorname{pt}(n)$이면 분할의 개수와 생성함수의 (2)에 의해 $EH = 1$이다. $n \ge 1$이면 $n$차 계수가 $0$이므로 첫 등식이다. $j = 0$인 항은 $\operatorname{pt}(n)$이다. 나머지 항을 옮기고 $j \ge 1$과 $-j$를 묶는다. 오각수의 (4)에 의해 $\omega(j) \le n$이면 $|j| \le n$이고, $\omega(j) > n$이면 $\operatorname{pt}(n - \omega(j)) = 0$이므로 $1 \le j \le n$에 걸쳐 더해도 된다. $-(-1)^j = (-1)^{j-1}$이다.

**2의 증명.** [[index-operator-on-power-series|계수에 번호를 곱하는 연산자]]의 (4)를 $E = \prod_{k \ge 1} (1 - q^k)$에 쓴다. $\operatorname{idx}(1 - q^k) = -kq^k$이고([[index-operator-on-power-series|같은 항목]]의 (1)) $(1 - q^k)^{-1} = \sum_{m \ge 0} q^{km}$이므로([[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv))
$$
\begin{aligned}
\operatorname{idx}(E) &= -E \sum_{k \ge 1} k q^k (1 - q^k)^{-1} \\
&= -E \sum_{k \ge 1} \sum_{m \ge 1} k q^{km}
\end{aligned}
$$
이다. $n \ge 1$이면 $km = n$인 자연수의 쌍 $(k, m)$은 유한 개이고 $n = 0$이면 없으므로, 합산 가능한 족의 (2)의 (ii)와 (4)에 의해 이 이중합은 $n$차 계수가 $km = n$인 쌍 $(k, m)$에 걸친 $k$의 합인 멱급수이다. $k$는 $n$의 양의 약수를 한 번씩 지나가므로 이 계수는 $n \ge 1$이면 $\sigma_1(n)$이고([[divisor-functions|약수의 개수와 약수의 합]]의 (1)), $n = 0$이면 $0$이다. 따라서 $h_0 = 0$이고 $n \ge 1$이면 $h_n = \sigma_1(n)$인 $H$에 대하여 $EH = -\operatorname{idx}(E)$이다.

$n \ge 1$이라 하고 양쪽의 $n$차 계수를 견준다. 왼쪽은 앞의 식에 의해 $\omega(j) \le n$인 $j$에 걸친 $(-1)^j h_{n - \omega(j)}$의 합이고, $\omega(j) = n$인 항은 $h_0 = 0$이므로 $\omega(j) < n$인 $j$만 남는다. 오른쪽은 $-n \operatorname{coef}_n(E)$이고, $n = \omega(i)$이면 $-(-1)^i n = (-1)^{i-1} n$, $n$이 오각수가 아니면 $0$이다.
:::

## 예시와 반례

:::example[$\operatorname{pt}(11)$과 $\operatorname{pt}(12)$]
$\operatorname{pt}(0), \dots, \operatorname{pt}(10)$이 $1, 1, 2, 3, 5, 7, 11, 15, 22, 30, 42$이므로
$$
\begin{aligned}
\operatorname{pt}(11) &= \operatorname{pt}(10) + \operatorname{pt}(9) \\
&\quad - \operatorname{pt}(6) - \operatorname{pt}(4) \\
&= 42 + 30 - 11 - 5 = 56
\end{aligned}
$$
입니다. $n = 12$이면 $\omega(3) = 12$가 처음 들어와
$$
\begin{aligned}
\operatorname{pt}(12) &= \operatorname{pt}(11) \\
&\quad + \operatorname{pt}(10) \\
&\quad - \operatorname{pt}(7) - \operatorname{pt}(5) \\
&\quad + \operatorname{pt}(0) \\
&= 56 + 42 - 15 - 7 + 1 \\
&= 77
\end{aligned}
$$
입니다.
:::

:::example[$\sigma_1$의 점화식]
$n = 10$은 오각수가 아니므로 $\sigma_1(10) = \sigma_1(9) + \sigma_1(8) - \sigma_1(5) - \sigma_1(3) = 13 + 15 - 6 - 4 = 18$입니다. $10$의 약수의 합 $1 + 2 + 5 + 10$과 같습니다. 점화식을 쓸 때는 $10$의 약수를 찾지 않고 앞의 값만 썼습니다.
:::

:::counterexample[$n$이 오각수일 때 빠뜨린 항]
$n = 5 = \omega(2)$에서 (2)의 오른쪽을 $0$으로 두면 $\sigma_1(5) = \sigma_1(4) + \sigma_1(3) = 7 + 4 = 11$이 되어 맞지 않습니다. 오른쪽은 $(-1)^{1} \cdot 5 = -5$이고, $\sigma_1(5) = 11 - 5 = 6$입니다. (1)에서는 $\omega(j) = n$인 항이 $\operatorname{pt}(0) = 1$로 합 안에 들어 있어서 따로 적을 것이 없습니다.
:::

:::counterexample[$n = 0$]
(1)은 $n \ge 1$에서만 성립합니다. $n = 0$이면 $\omega(j) \le 0$인 $j$는 $0$뿐이고 합은 $\operatorname{pt}(0) = 1$입니다. $EH = 1$의 상수항이 $1$이라는 것과 맞습니다.
:::

## 확인 질문

:::check[(1)로 $\operatorname{pt}(100)$을 구할 때 오른쪽에 $0$이 아닌 항은 몇 개인가?]
$1 \le \omega(j) \le 100$인 $j$의 개수입니다. $\omega(8) = 92$, $\omega(-8) = 100$이고 $\omega(9) = 117$이므로 $j = 1, -1, \dots, 8, -8$의 $16$개입니다. 이때 $n - \omega(j) \ge 0$이어서 $\operatorname{pt}$의 값이 모두 양수입니다.
:::

:::check[$n = 7$에서 (2)를 확인하라.]
$\omega(j) < 7$인 것은 $0, 1, 2, 5$이므로 왼쪽은 $\sigma_1(7) - \sigma_1(6) - \sigma_1(5) + \sigma_1(2) = 8 - 12 - 6 + 3 = -7$입니다. $7 = \omega(-2)$이고 $(-1)^{-3} \cdot 7 = -7$이므로 맞습니다.
:::
