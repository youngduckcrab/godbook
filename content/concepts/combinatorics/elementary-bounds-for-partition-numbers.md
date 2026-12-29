---
title: 분할의 개수의 초등적인 어림
title_en: Elementary Bounds for Partition Numbers
aliases: ["분할의 개수의 부등식", "피보나치 수로 하는 분할의 개수의 위 어림", "bounds for the partition function", "Fibonacci bound for partition numbers"]
kind: proposition
field: combinatorics
msc: ["05A17", "05A20", "11P81"]
level: undergrad
summary: "n 의 분할의 개수가 n 과 함께 줄지 않고 피보나치 수보다 크지 않다는 것, 그리고 아래로는 지수가 n 의 제곱근 크기인 2 의 거듭제곱보다 작지 않다는 것을 분할을 직접 짝지어 증명한다."
requires: [injective-surjective-bijective, subset-of-finite-set, image-of-finite-set, strong-induction, prime-power-divisors, factorial, order-of-symmetric-group, symmetric-group, binomial-coefficient, number-of-functions, number-of-multisets, counting-by-fibres, integer-partition, fibonacci-numbers, partition-generating-function, partitions-with-bounded-length]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.1.1, p. 206; Exercise A.3.2.1 (a)(d), p. 551"
    checked: original
    note: "(2)의 부등식이 (a)의 진술이고, (d)는 (a)로 피보나치 수를 쓴 위 어림을 구하라는 문제이다. (3)이 그 답 가운데 하나이다. 이 연습문제는 오각수 정리의 연습문제 모음에 있다. 206쪽은 분할의 개수가 다항식보다 빠르고 지수함수보다 느리게 커진다고 적는다. 직관의 마지막 문단과 닿아 있는 말이다."
  - ref: cohen-antonir-shapira-hardy-ramanujan
    loc: "1.1 Historical perspective, p. 2"
    checked: original
    note: "하디와 라마누잔이 초등적인 방법으로 log p(n) 을 2√n 과 √(8n) 사이에 두었다고 적는다. (5)는 이것과 크기가 같은 √n 의 지수를 갖는 아래 어림이다. 이 논문은 그 어림을 증명하지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$와 값이 $k$인 항의 개수 $m_k(\lambda)$는 [[integer-partition|수의 분할과 합성열]]의 것이고, $\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수와 생성함수]], 길이가 $k$인 $n$의 분할의 개수 $\operatorname{pt}_k(n)$은 [[partitions-with-bounded-length|길이를 제한한 분할]]의 것이다. $n < 0$이면 둘 다 $0$이다. $F_n$은 [[fibonacci-numbers|피보나치 수]]($F_0 = 0$, $F_1 = 1$), $C(n, k)$는 [[binomial-coefficient|이항계수]], $k!$은 [[factorial|계승]]이다. $2^k$($2^0 = 1$)은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

다음이 성립한다.

1. (단조) $0$ 이상인 모든 정수 $n$에서 $\operatorname{pt}(n) \le \operatorname{pt}(n + 1)$이다. 더 자세히, $n \ge 1$이면 $1$인 항이 없는 $n$의 분할의 개수는 $\operatorname{pt}(n) - \operatorname{pt}(n - 1)$이다. 따라서 $0 \le m \le n$이면 $\operatorname{pt}(m) \le \operatorname{pt}(n)$이다.
2. (앞의 두 수의 합) $n \ge 1$이면 $\operatorname{pt}(n) \le \operatorname{pt}(n - 1) + \operatorname{pt}(n - 2)$이다.
3. (피보나치 수) $0$ 이상인 모든 정수 $n$에서 $\operatorname{pt}(n) \le F_{n+1}$이다.
4. (항이 서로 다른 부분으로 만든 아래 어림) $m \ge 1$이고 $n \ge \frac{m(m+1)}{2} - 1$인 정수 $m$, $n$에 대하여 $\operatorname{pt}(n) \ge 2^{m-1}$이다.
5. (제곱근 크기의 지수) $s \ge 0$과 $n \ge 0$이 $s^2 \le n$인 정수이고 $n \ne 1$이면 $\operatorname{pt}(n) \ge 2^s$이다.
6. (길이가 $k$인 분할) $n \ge 1$이고 $k \ge 1$인 정수이면
   $$
   k! \cdot \operatorname{pt}_k(n) \ge C(n - 1, k - 1)
   $$
   이다.
:::

:::english
Partitions $\lambda$ of numbers and the number $m_k(\lambda)$ of parts equal to $k$ are as in the entry on integer partitions, $\operatorname{pt}(n)$ is as in the entry on the number of partitions and its generating function, and the number $\operatorname{pt}_k(n)$ of partitions of $n$ of length $k$ is as in the entry on partitions with bounded length. Both are $0$ for $n < 0$. $F_n$ are the Fibonacci numbers ($F_0 = 0$, $F_1 = 1$), $C(n, k)$ are the binomial coefficients, and $k!$ is the factorial. $2^k$ (with $2^0 = 1$) is as in the entry on prime power divisors.

The following hold.

1. (Monotonicity) For every integer $n \ge 0$ we have $\operatorname{pt}(n) \le \operatorname{pt}(n + 1)$. More precisely, if $n \ge 1$, then the number of partitions of $n$ without a part equal to $1$ is $\operatorname{pt}(n) - \operatorname{pt}(n - 1)$. Hence $\operatorname{pt}(m) \le \operatorname{pt}(n)$ if $0 \le m \le n$.
2. (The sum of the two preceding numbers) If $n \ge 1$, then $\operatorname{pt}(n) \le \operatorname{pt}(n - 1) + \operatorname{pt}(n - 2)$.
3. (Fibonacci numbers) For every integer $n \ge 0$ we have $\operatorname{pt}(n) \le F_{n+1}$.
4. (A lower bound from distinct parts) For integers $m$, $n$ with $m \ge 1$ and $n \ge \frac{m(m+1)}{2} - 1$ we have $\operatorname{pt}(n) \ge 2^{m-1}$.
5. (An exponent of the size of a square root) If $s \ge 0$ and $n \ge 0$ are integers with $s^2 \le n$ and $n \ne 1$, then $\operatorname{pt}(n) \ge 2^s$.
6. (Partitions of length $k$) If $n \ge 1$ and $k \ge 1$ are integers, then
   $$
   k! \cdot \operatorname{pt}_k(n) \ge C(n - 1, k - 1).
   $$
:::

## 직관

개수를 정확히 구하지 않고도 크기를 어림할 수 있습니다. 위로 어림하려면 분할을 더 작은 수의 분할로 겹치지 않게 보내고, 아래로 어림하려면 서로 다른 분할을 많이 만들면 됩니다.

위 어림에서는 $1$인 항이 있는지로 나눕니다. 있으면 하나 지워 $n - 1$의 분할로 보냅니다. 없으면 가장 작은 항 $a$는 $2$ 이상이므로 $a - 2$로 줄이고 싶은데, 그대로 줄이면 $(4, 2)$와 $(6)$이 모두 $(4)$가 됩니다. 그래서 $a$를 지우고 그 자리에 $1$을 $a - 2$개 넣습니다. 원래는 $1$이 없었으므로 결과에 있는 $1$의 개수를 세면 $a$를 되찾을 수 있습니다. $(6)$은 $(1^4)$로, $(4, 2)$는 $(4)$로 갑니다.

아래 어림에서는 $2, 3, \dots, m$ 가운데 마음대로 골라 한 번씩 쓰고 나머지를 $1$로 채웁니다. 고르는 방법이 $2^{m-1}$가지이고, 모두 골라도 합이 $n$을 넘지 않으면 됩니다. 합은 $\frac{m^2}{2}$쯤이므로 $m$은 $\sqrt{2n}$쯤까지 키울 수 있습니다. (5)는 이것을 쓰기 쉬운 꼴로 줄인 것입니다.

두 어림 사이는 넓습니다. 피보나치 수는 $n$이 하나 커질 때마다 거의 일정한 배로 커지지만, 아래 어림의 지수는 $n$이 아니라 $\sqrt{n}$ 크기입니다.

## 증명

:::idea
(1)과 (2)는 $1$인 항을 지우거나 넣는 대응으로, (4)는 $\{2, \dots, m\}$의 부분집합마다 분할을 하나씩 만들어 증명한다. (6)은 합성열을 크기순으로 놓을 때 한 분할로 가는 것이 많아야 $k!$개라는 것이다.
:::

:::hint
(5)는 $s \ge 3$일 때 (4)를 $m = s + 1$로 쓰고, $s \le 2$는 작은 값으로 확인한다.
:::

:::proof
유한집합 사이에 단사 $X \to Y$가 있으면 $|X| \le |Y|$이다. $X$의 상은 $X$와 원소의 개수가 같고([[image-of-finite-set|유한집합의 상]]의 2) $Y$의 부분집합이기 때문이다([[subset-of-finite-set|유한집합의 부분집합]]의 1).

**1의 증명.** $n \ge 1$이라 하자. $1$인 항이 있는 $n$의 분할에서 $1$인 항을 하나 지우면 $n - 1$의 분할이 되고, $n - 1$의 분할에 $1$인 항을 하나 넣으면 되돌아온다. 이것은 [[injective-surjective-bijective|전단사]]이므로 $1$인 항이 있는 $n$의 분할은 $\operatorname{pt}(n - 1)$개이고, 나머지는 $\operatorname{pt}(n) - \operatorname{pt}(n - 1)$개이다. 이 수는 $0$ 이상이므로 $\operatorname{pt}(n - 1) \le \operatorname{pt}(n)$이다. 마지막 문장은 이것을 되풀이한 것이다.

**2의 증명.** $n = 1$이면 $\operatorname{pt}(1) = 1 = \operatorname{pt}(0) + \operatorname{pt}(-1)$이다. $n \ge 2$라 하자. (1)에 의해 $1$인 항이 없는 $n$의 분할이 $\operatorname{pt}(n - 2)$개 이하임을 보이면 된다.

그런 $\lambda$는 $n \ge 1$이므로 빈 분할이 아니고, 가장 작은 항 $a$는 $2$ 이상이다. $\lambda$에서 값이 $a$인 항 하나를 지우고 $1$인 항을 $a - 2$개 넣은 분할 $\mu$는 크기가 $n - a + (a - 2) = n - 2$이다. $\lambda$에는 $1$인 항이 없으므로 $m_1(\mu) = a - 2$이다. 따라서 $\mu$에서 $a = m_1(\mu) + 2$를 알 수 있고, $\mu$에서 $1$인 항을 모두 지우고 값이 $a$인 항을 하나 넣으면 $\lambda$가 된다. 곧 이 대응은 단사이다.

**3의 증명.** $n$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $\operatorname{pt}(0) = 1 = F_1$이고 $\operatorname{pt}(1) = 1 = F_2$이다. $n \ge 2$이고 $n$보다 작은 $0$ 이상인 정수에서 성립하면 (2)에 의해
$$
\begin{aligned}
\operatorname{pt}(n) &\le \operatorname{pt}(n - 1) + \operatorname{pt}(n - 2) \\
&\le F_n + F_{n-1} = F_{n+1}
\end{aligned}
$$
이다.

**4의 증명.** $B = \{k \in \mathbb{Z} : 2 \le k \le m\}$이라 하자. 원소가 $m - 1$개이므로 부분집합은 $2^{m-1}$개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)). $S \subseteq B$이면 $S$의 원소의 합 $t$는 $2 + 3 + \cdots + m = \frac{m(m+1)}{2} - 1$ 이하이므로 $n - t \ge 0$이다. $S$의 원소를 한 번씩 항으로 쓰고 $1$인 항을 $n - t$개 넣은 분할을 $\lambda_S$라 하면 $\lambda_S$는 $n$의 분할이다. $k \ge 2$에서 $m_k(\lambda_S) = 1$인 것은 정확히 $k \in S$일 때이므로 $\lambda_S$는 $S$를 정한다. 따라서 $S$에 $\lambda_S$를 대응시키는 함수는 단사이고 $\operatorname{pt}(n) \ge 2^{m-1}$이다.

**5의 증명.** $s = 0$이면 빈 분할이나 $(n)$이 있으므로 $\operatorname{pt}(n) \ge 1$이다. $s = 1$이면 $n \ge 1$이고 $n \ne 1$이므로 $n \ge 2$이고, (1)에 의해 $\operatorname{pt}(n) \ge \operatorname{pt}(2) = 2$이다. $s = 2$이면 $n \ge 4$이므로 $\operatorname{pt}(n) \ge \operatorname{pt}(4) = 5 \ge 4$이다. $s \ge 3$이면 $m = s + 1$로 둔다.
$$
\begin{aligned}
&\frac{m(m+1)}{2} - 1 \\
&\quad = \frac{(s+1)(s+2)}{2} - 1 = \frac{s^2 + 3s}{2}
\end{aligned}
$$
이고 $3s \le s^2$이므로 이 수는 $s^2 \le n$ 이하이다. (4)에 의해 $\operatorname{pt}(n) \ge 2^{m-1} = 2^s$이다.

**6의 증명.** 항이 모두 $1$ 이상이고 합이 $n$인 정수의 길이 $k$인 열 $\alpha$ 전체의 집합을 $\mathcal{C}$, 길이가 $k$인 $n$의 분할 전체의 집합을 $\mathcal{P}$라 하자. [[number-of-multisets|중복집합의 개수 (별과 막대)]]의 (5)에 의해 $|\mathcal{C}| = C(n - 1, k - 1)$이다. [[integer-partition|수의 분할과 합성열]]의 (5)에 의해, $\alpha \in \mathcal{C}$를 크기순으로 놓은 분할 $\alpha^+$는 항이 모두 $1$ 이상이었으므로 길이가 $k$이고, 모든 $i$에서 $\alpha_i = \alpha^+_{\theta(i)}$인 [[symmetric-group|치환]] $\theta \in S_k$가 있다.

$\lambda \in \mathcal{P}$를 정하자. $\alpha^+ = \lambda$인 $\alpha$는 모두, $\theta \in S_k$에 열 $(\lambda_{\theta(1)}, \dots, \lambda_{\theta(k)})$를 대응시키는 함수의 상에 속한다. $|S_k| = k!$이므로([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)) 상의 원소는 $k!$개 이하이고([[image-of-finite-set|유한집합의 상]]의 1), 따라서 그런 $\alpha$는 $k!$개 이하이다. $\alpha$에 $\alpha^+$를 대응시키는 함수 $\mathcal{C} \to \mathcal{P}$의 섬유로 나누어 세면([[counting-by-fibres|섬유로 나누어 세기]]의 (2)) $|\mathcal{C}| \le k! \cdot |\mathcal{P}| = k! \cdot \operatorname{pt}_k(n)$이다.
:::

## 예시와 반례

:::example[$n = 10$에서의 어림]
$\operatorname{pt}(10) = 42$입니다. (2)는 $42 \le 30 + 22 = 52$, (3)은 $42 \le F_{11} = 89$라고 말합니다. $m = 4$이면 $\frac{4 \cdot 5}{2} - 1 = 9 \le 10$이므로 (4)는 $42 \ge 8$이고, $3^2 \le 10$이므로 (5)도 $42 \ge 8$입니다. $k = 3$이면 $\operatorname{pt}_3(10) = 8$이고 (6)은 $6 \cdot 8 = 48 \ge C(9, 2) = 36$입니다.
:::

:::example[(2)의 대응]
$n = 6$에서 $1$인 항이 없는 분할은 $(6)$, $(4, 2)$, $(3^2)$, $(2^3)$입니다. 가장 작은 항 $a$는 차례로 $6, 2, 3, 2$이고, (2)의 증명의 대응으로 각각 $(1^4)$, $(4)$, $(3, 1)$, $(2^2)$가 됩니다. $4$의 분할 가운데 $(2, 1^2)$만 나오지 않습니다. $(2, 1^2)$에서 $a$를 되찾으면 $4$인데, $1$을 지우고 $4$를 넣은 $(4, 2)$의 가장 작은 항은 $4$가 아니기 때문입니다.
:::

:::counterexample[$n = 1$에서의 (5)]
$n = 1$, $s = 1$이면 $s^2 \le n$이지만 $\operatorname{pt}(1) = 1 < 2$입니다. 그래서 (5)에서 $n = 1$을 뺐습니다. $n = 0$에서는 $s = 0$뿐이고 $\operatorname{pt}(0) = 1 = 2^0$이므로 성립합니다.
:::

:::counterexample[(3)의 등호]
$n = 0, 1, 2, 3, 4$에서는 $\operatorname{pt}(n) = F_{n+1}$입니다. 두 값은 $1, 1, 2, 3, 5$로 같습니다. 그러나 $\operatorname{pt}(5) = 7 < 8 = F_6$이므로 처음 다섯 값만 보고 분할의 개수가 피보나치 수라고 하면 틀립니다.
:::

## 확인 질문

:::check[(6)의 등호는 언제 성립할 수 있는가? $k = 1$과 $k = 2$에서 확인하라.]
$k = 1$이면 $1! \cdot \operatorname{pt}_1(n) = 1 = C(n - 1, 0)$으로 언제나 같습니다. $k = 2$이면 $C(n - 1, 1) = n - 1$이고, $n$이 홀수이면 두 항이 같을 수 없으므로 분할마다 순서가 정확히 $2$가지여서 $2 \operatorname{pt}_2(n) = n - 1$입니다. $n$이 짝수이면 $(\frac{n}{2}, \frac{n}{2})$의 순서가 하나뿐이어서 $2 \operatorname{pt}_2(n) = n$으로 $1$만큼 큽니다.
:::

:::check[(4)에서 $1$을 고르는 집합에 넣지 않은 까닭은 무엇인가?]
$1$은 남은 합을 채우는 데 쓰기 때문입니다. $\{1, 2, \dots, m\}$에서 고른 뒤 $1$로 채우면, $1$을 고른 경우와 고르지 않은 경우가 같은 분할을 만듭니다. 예를 들어 $n = 3$에서 $\{2\}$와 $\{1, 2\}$는 모두 $(2, 1)$이 됩니다.
:::
