---
title: 글레이셔의 전단사
title_en: Glaisher's Bijection
aliases: ["글레이셔의 정리", "글레이셔 정리", "Glaisher's theorem", "Glaisher bijection", "merging equal parts"]
kind: theorem
field: combinatorics
msc: ["05A17", "05A19", "11P81"]
level: undergrad
summary: "2 이상인 정수 d 에 대하여, d 로 나누어떨어지는 항이 없는 n 의 분할과 같은 항이 d 개 이상 나오지 않는 n 의 분할을 짝짓는 전단사를 d 진 자릿수로 만든다. d 가 2 이면 홀수 항의 분할과 서로 다른 항의 분할의 전단사이다."
requires: [injective-surjective-bijective, bijective-iff-inverse-is-a-function, number-of-elements-is-unique, strong-induction, division-theorem, divisibility, integer-cancellation, prime-power-divisors, even-and-odd, sum-over-a-finite-set-in-an-abelian-group, integer-partition, formal-power-series, partition-generating-function, odd-and-distinct-parts]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.1.4 Odd parts and distinct parts, Theorem 4.1.14, Second proof, pp. 214–215; Exercise A.3.1.6, p. 549; 3.14 Laurent power series, Theorem 3.14.2, p. 190"
    checked: original
    note: "(4)의 첫 문장은 Exercise A.3.1.6 의 진술이다(그 문제는 d 가 양의 정수라고만 둔다). 215쪽은 d = 2 일 때 홀수인 항 k 의 개수를 이진법으로 쓰고 2ⁱk 를 자릿수만큼 넣는 전단사를 적는다. (3)은 그것을 d 진 자릿수로 바꾼 것이다. 214쪽은 같은 항을 둘씩 합치고 짝수인 항을 반으로 쪼개는 과정으로 같은 전단사를 적는데, 직관의 설명과 같다. (2)에서 d = 2 인 경우가 Theorem 3.14.2 이다."
  - ref: mathlib4-integer-partitions
    loc: "Combinatorics/Enumerative/Partition/Glaisher.lean, theorem card_restricted_eq_card_countRestricted, 156행, theorem card_odds_eq_card_distincts, 161행"
    checked: original
    note: "(4)의 첫 문장과 같은 진술이다. 라이브러리의 증명은 생성함수를 비교한다. 161행은 거기에 d = 2 를 넣은 것이고 (5)의 개수에 관한 부분이다."
  - ref: afp-partitions-and-q-series
    loc: "theorem Euler_partition_theorem, Euler_Partition/Euler_Partition.thy:466"
    checked: original
    note: "d = 2 인 경우를 항의 개수의 이진 전개로 만든 전단사로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 크기 $|\lambda|$, 값이 $k$인 항의 개수 $m_k(\lambda)$는 [[integer-partition|수의 분할과 합성열]]의 것이다. $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이고, $0$ 이상인 정수 $i$에 대한 거듭제곱 $d^i$($d^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. $\mathbb{N}$은 양의 정수의 집합, $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수의 집합이며, $\mathbb{Z}[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. $d \ge 2$인 정수를 하나 정한다.

다음이 성립한다.

1. ($d$를 떼어 낸 꼴) 모든 자연수 $k$에 대하여 $k = j d^i$이고 $d \nmid j$인 자연수 $j$와 $0$ 이상인 정수 $i$의 쌍 $(j, i)$가 정확히 하나 있다.
2. ($d$진 자릿수) 모든 $m \in \mathbb{Z}_{\ge 0}$에 대하여, 함수 $c : \mathbb{Z}_{\ge 0} \to \{0, 1, \dots, d - 1\}$로서 유한 개의 $i$에서만 $c(i) \ne 0$이고
   $$
   m = \sum_{i} c(i) d^i
   $$
   인 것이 정확히 하나 있다. 합은 $c(i) \ne 0$인 $i$ 전체의 집합 위의 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이다. $c(i)$를 $m$의 $d$진 $i$번째 자릿수라 하고 $c_i(m)$으로 쓴다.
3. (글레이셔의 전단사) $n \ge 0$이 정수라 하자. $d$로 나누어떨어지는 항이 없는 $n$의 분할 전체의 집합을 $\mathcal{A}$, 모든 $k \in \mathbb{N}$에서 $m_k(\mu) < d$인 $n$의 분할 $\mu$ 전체의 집합을 $\mathcal{B}$라 하자. $\lambda \in \mathcal{A}$에 대하여, $d \nmid j$인 모든 자연수 $j$와 모든 $i \ge 0$에서
   $$
   m_{jd^i}(\mu) = c_i(m_j(\lambda))
   $$
   인 분할 $\mu$가 정확히 하나 있고 $\mu \in \mathcal{B}$이다. $\lambda$에 $\mu$를 대응시키는 함수 $\mathcal{A} \to \mathcal{B}$는 전단사이다. $\mu \in \mathcal{B}$에 대응하는 $\lambda \in \mathcal{A}$는, $d \nmid j$인 모든 자연수 $j$에서
   $$
   m_j(\lambda) = \sum_{i} m_{jd^i}(\mu)\, d^i
   $$
   인 분할이다. 합은 $m_{jd^i}(\mu) \ne 0$인 $i$ 전체의 유한집합 위의 합이다.
4. (개수와 생성함수) $0$ 이상인 모든 정수 $n$에서, $d$로 나누어떨어지는 항이 없는 $n$의 분할의 개수와 같은 항이 $d$개 이상 나오지 않는 $n$의 분할의 개수는 같다. 이 수를 $n$차 계수로 갖는 $\mathbb{Z}[[{q}]]$의 원소는
   $$
   \prod_{\substack{k \ge 1 \\ d \nmid k}} (1 - q^k)^{-1} = \frac{(q^d; q^d)_{\infty}}{(q; q)_{\infty}}
   $$
   이다. $\frac{g}{f}$는 $g f^{-1}$이고, 기호는 [[partition-generating-function|분할의 개수와 생성함수]]의 것이다.
5. ($d = 2$) $d = 2$이면 $\mathcal{A}$는 모든 항이 홀수인 $n$의 분할 전체, $\mathcal{B}$는 항이 서로 다른 $n$의 분할 전체의 집합이다. 따라서 (3)은 [[odd-and-distinct-parts|홀수 항의 분할과 서로 다른 항의 분할]]의 (1)의 전단사 증명이다.
:::

:::english
Partitions $\lambda$ of numbers, the size $|\lambda|$, and the number $m_k(\lambda)$ of parts equal to $k$ are as in the entry on integer partitions. $a \mid b$ is as in the entry on divisibility, and the powers $d^i$ for integers $i \ge 0$ (with $d^0 = 1$) are as in the entry on prime power divisors. $\mathbb{N}$ is the set of positive integers and $\mathbb{Z}_{\ge 0}$ is the set of integers at least $0$, and $\mathbb{Z}[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Fix an integer $d \ge 2$.

The following hold.

1. (Splitting off powers of $d$) For every positive integer $k$ there is exactly one pair $(j, i)$ of a positive integer $j$ and an integer $i \ge 0$ with $k = j d^i$ and $d \nmid j$.
2. (Base-$d$ digits) For every $m \in \mathbb{Z}_{\ge 0}$ there is exactly one function $c : \mathbb{Z}_{\ge 0} \to \{0, 1, \dots, d - 1\}$ such that $c(i) \ne 0$ for only finitely many $i$ and
   $$
   m = \sum_{i} c(i) d^i.
   $$
   The sum is the sum over the finite set of all $i$ with $c(i) \ne 0$. We call $c(i)$ the $i$-th base-$d$ digit of $m$ and write it $c_i(m)$.
3. (Glaisher's bijection) Let $n \ge 0$ be an integer. Let $\mathcal{A}$ be the set of all partitions of $n$ with no part divisible by $d$, and let $\mathcal{B}$ be the set of all partitions $\mu$ of $n$ with $m_k(\mu) < d$ for all $k \in \mathbb{N}$. For $\lambda \in \mathcal{A}$ there is exactly one partition $\mu$ such that
   $$
   m_{jd^i}(\mu) = c_i(m_j(\lambda))
   $$
   for all positive integers $j$ with $d \nmid j$ and all $i \ge 0$, and $\mu \in \mathcal{B}$. The function $\mathcal{A} \to \mathcal{B}$ sending $\lambda$ to $\mu$ is a bijection. The $\lambda \in \mathcal{A}$ corresponding to $\mu \in \mathcal{B}$ is the partition with
   $$
   m_j(\lambda) = \sum_{i} m_{jd^i}(\mu)\, d^i
   $$
   for all positive integers $j$ with $d \nmid j$. The sum is over the finite set of all $i$ with $m_{jd^i}(\mu) \ne 0$.
4. (Numbers and generating functions) For every integer $n \ge 0$, the number of partitions of $n$ with no part divisible by $d$ equals the number of partitions of $n$ in which no part occurs $d$ or more times. The element of $\mathbb{Z}[[{q}]]$ whose coefficient of degree $n$ is this number is
   $$
   \prod_{\substack{k \ge 1 \\ d \nmid k}} (1 - q^k)^{-1} = \frac{(q^d; q^d)_{\infty}}{(q; q)_{\infty}}.
   $$
   Here $\frac{g}{f}$ is $g f^{-1}$, and the notation is that of the entry on the number of partitions and its generating function.
5. (The case $d = 2$) If $d = 2$, then $\mathcal{A}$ is the set of all partitions of $n$ with all parts odd and $\mathcal{B}$ is the set of all partitions of $n$ with distinct parts. Hence (3) is a bijective proof of (1) of the entry on partitions into odd parts and partitions into distinct parts.
:::

## 직관

$d = 2$로 봅시다. 모든 항이 홀수인 분할에서 같은 항이 두 개 있으면 하나로 합칩니다. $1, 1$은 $2$가 되고, $2, 2$는 다시 $4$가 됩니다. 더 합칠 것이 없을 때까지 하면 항이 서로 다른 분할이 남습니다. 거꾸로 갈 때에는 짝수인 항을 반으로 쪼개기를 되풀이합니다.

합치는 차례를 어떻게 잡아도 결과가 같은지, 합치기와 쪼개기가 서로 거꾸로인지는 이 설명만으로는 분명하지 않습니다. 그래서 과정 대신 결과를 적습니다. $1$에서 나온 항은 $1, 2, 4, 8, \dots$뿐이고 $3$에서 나온 항은 $3, 6, 12, \dots$뿐이라서, 홀수마다 따로 보면 됩니다. $3$이 $5$개 있으면 합은 $15$이고, 이것을 $3, 6, 12, \dots$ 가운데 서로 다른 것의 합으로 적는 것은 $5 = 1 + 4$라고 이진법으로 적는 것과 같습니다. 답은 $3 + 12$입니다.

일반적인 $d$에서는 같은 항 $d$개를 하나로 합치고, 이진법 대신 $d$진법을 씁니다. (1)은 모든 자연수가 어느 $j$에서 나온 것인지 하나로 정해진다는 말이고, (2)는 $m$개를 합친 결과가 하나로 정해진다는 말입니다. 전단사의 증명은 이 두 유일성에서 바로 나옵니다.

## 증명

:::idea
$d$로 나누어떨어지지 않는 $j$마다 항 $j, jd, jd^2, \dots$를 한 묶음으로 본다. 묶음 안에서는 $j$가 $m$개인 것과, $m$의 자릿수만큼 $jd^i$를 갖는 것이 서로를 정한다.
:::

:::hint
(1)과 (2)는 [[strong-induction|강한 귀납법]]으로 증명한다. (2)에서는 $m$을 $d$로 나눈 나머지가 $c(0)$이 된다.
:::

:::hint
분할 $\lambda$를 $k$에 $m_k(\lambda)$를 대응시키는 함수로 바꾸어 생각한다. 유한 개의 $k$에서만 $0$이 아닌 함수는 모두 분할 하나에서 나온다.
:::

:::proof
**1의 증명.** $k$에 대한 [[strong-induction|강한 귀납법]]으로 증명한다. $k$보다 작은 자연수에서 (1)이 성립한다고 하자($k = 1$이면 가정할 것이 없다).

$d \nmid k$이면 $(k, 0)$이 그런 쌍이다. $(j, i)$가 그런 쌍이고 $i \ge 1$이면 $k = d \cdot (jd^{i-1})$이 $d$로 나누어떨어지므로 어긋난다. 따라서 $i = 0$이고 $j = k$이다.

$d \mid k$이면 $k = d k'$인 자연수 $k'$이 하나뿐이고([[integer-cancellation|정수 곱셈의 소거 법칙]]의 2) $d \ge 2$이므로 $k' < k$이다. $k' = j d^{i}$이면 $k = j d^{i+1}$이므로 $k'$의 쌍 $(j, i)$에서 $k$의 쌍 $(j, i + 1)$을 얻는다. 거꾸로 $(j, i)$가 $k$의 쌍이면 $d \mid k$이고 $d \nmid j$이므로 $i \ge 1$이고, 소거하면 $k' = j d^{i-1}$이므로 $(j, i - 1)$은 $k'$의 쌍이다. $k'$의 쌍은 정확히 하나이므로 $k$의 쌍도 정확히 하나이다.

**2의 증명.** $m$에 대한 강한 귀납법으로 증명한다. $m = 0$이면 모든 값이 $0$인 $c$가 조건을 만족하고, 어떤 $i$에서 $c(i) \ge 1$이면 합이 $d^i \ge 1$ 이상이므로 다른 것은 없다.

$m \ge 1$이고 $m$보다 작은 모든 $0$ 이상인 정수에서 (2)가 성립한다고 하자. [[division-theorem|나눗셈 정리]]에 의해 $m = m'd + r$, $0 \le r < d$인 정수 $m'$, $r$이 하나씩 있다. $m \ge 0$이므로 $m' \ge 0$이고, $d \ge 2$이고 $m \ge 1$이므로 $m' < m$이다. 함수 $c$에 대하여 $c'(i) = c(i + 1)$로 두면
$$
\sum_{i} c(i) d^i = c(0) + d \sum_{i} c'(i) d^i
$$
이고, $0 \le c(0) < d$이다. 나눗셈 정리의 유일성에 의해 왼쪽이 $m$인 것은 정확히 $c(0) = r$이고 $\sum_{i} c'(i) d^i = m'$일 때이다. $c$가 유한 개의 $i$에서만 $0$이 아닌 것은 $c'$이 그런 것과 같다. 귀납 가정에 의해 $c'$이 정확히 하나 있으므로 $c$도 정확히 하나 있다.

**3의 증명.** 먼저 분할을 함수로 바꾼다.

*사실.* 함수 $f : \mathbb{N} \to \mathbb{Z}_{\ge 0}$이 유한 개의 $k$에서만 $0$이 아니면, 모든 $k \in \mathbb{N}$에서 $m_k(\lambda) = f(k)$인 수의 분할 $\lambda$가 정확히 하나 있고, $|\lambda|$는 $f(k) \ne 0$인 $k$ 위의 $k f(k)$의 합이다. 이 합을 $N$이라 하면 $f(k) \ne 0$인 $k$는 $k \le k f(k) \le N$이므로, [[integer-partition|수의 분할과 합성열]]의 (4)의 (ii)에 의해 $N$의 분할 가운데에는 그런 $\lambda$가 정확히 하나 있다($k > N$에서는 양쪽이 $0$이다). 또 그런 분할의 크기는 같은 항목의 (4)의 (i)에 의해 $N$이다.

$\lambda \in \mathcal{A}$라 하자. (1)에 의해 모든 자연수 $k$는 $d \nmid j$인 하나뿐인 쌍으로 $k = jd^i$이므로 $f(jd^i) = c_i(m_j(\lambda))$인 함수 $f$가 정해진다. $m_j(\lambda) \ne 0$인 $j$는 유한 개이고 그런 $j$마다 $c_i(m_j(\lambda)) \ne 0$인 $i$도 유한 개이며, $m_j(\lambda) = 0$이면 모든 자릿수가 $0$이다. 따라서 $f$는 유한 개의 $k$에서만 $0$이 아니고, 사실에 의해 진술의 $\mu$가 정확히 하나 있다. $J$를 $m_j(\lambda) \ne 0$인 $j$ 전체의 집합이라 하면 $J$의 원소는 모두 $d$로 나누어떨어지지 않고, 크기는
$$
\begin{aligned}
|\mu| &= \sum_{j \in J} \sum_{i} jd^i c_i(m_j(\lambda)) \\
&= \sum_{j \in J} j\, m_j(\lambda) = |\lambda| = n
\end{aligned}
$$
이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)로 $k = jd^i$를 $j$마다 묶는다). 자릿수는 $d$보다 작으므로 $\mu \in \mathcal{B}$이다.

거꾸로 $\mu \in \mathcal{B}$라 하자. $d \nmid j$이면 $g(j) = \sum_{i} m_{jd^i}(\mu) d^i$, $d \mid j$이면 $g(j) = 0$으로 함수 $g$를 정한다. $\mu$의 항은 유한 개이므로 합은 유한집합 위의 합이고, $g$는 유한 개의 $j$에서만 $0$이 아니다. 사실에 의해 모든 $j$에서 $m_j(\lambda) = g(j)$인 분할 $\lambda$가 정확히 하나 있다. $\lambda$에는 $d$로 나누어떨어지는 항이 없고, 위와 같이 묶으면 $|\lambda| = |\mu| = n$이므로 $\lambda \in \mathcal{A}$이다.

두 대응은 서로 역이다. $\lambda \in \mathcal{A}$에서 $\mu$를 얻고 다시 분할을 만들면, $d \nmid j$인 $j$에서 값이 $j$인 항은 $\sum_{i} c_i(m_j(\lambda)) d^i = m_j(\lambda)$개이고 $d \mid j$이면 둘 다 $0$개이다. $\mu \in \mathcal{B}$에서 $\lambda$를 얻으면, $d \nmid j$인 $j$마다 $i$에 $m_{jd^i}(\mu)$를 대응시키는 함수의 값은 $d$보다 작고 유한 개만 $0$이 아니므로 (2)의 유일성에 의해 $c_i(m_j(\lambda)) = m_{jd^i}(\mu)$이다. 분할은 $m_k$들로 정해지므로 처음 것으로 돌아온다. 따라서 대응은 [[injective-surjective-bijective|전단사]]이다([[bijective-iff-inverse-is-a-function|전단사일 조건: 역관계가 함수이다]]).

**4의 증명.** $\mathcal{A}$와 $\mathcal{B}$는 유한집합이고 전단사가 있으므로 원소의 개수가 같다([[number-of-elements-is-unique|원소의 개수의 유일성]]). [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (i)에서 $A$를 $d$로 나누어떨어지지 않는 자연수 전체로 두면 앞의 개수의 생성함수가 왼쪽의 곱이고, 같은 항목의 (5)에 의해 뒤의 개수의 생성함수가 오른쪽이다. 계수가 모두 같으므로 두 형식적 멱급수는 같다.

**5의 증명.** 자연수 $k$에서 $2 \nmid k$인 것은 $k$가 홀수인 것과 같고([[even-and-odd|짝수와 홀수]]), 모든 $k$에서 $m_k(\mu) < 2$인 것은 같은 값의 항이 두 개 없다는 것, 곧 항이 서로 다르다는 것과 같다.
:::

## 예시와 반례

:::example[$d = 2$인 경우의 계산]
$\lambda = (7^2, 3^5, 1^6)$은 모든 항이 홀수인 $35$의 분할입니다. 항의 개수를 이진법으로 쓰면 $2 = 2$, $5 = 1 + 4$, $6 = 2 + 4$입니다. 그래서 $7$에서 $14$가, $3$에서 $3$과 $12$가, $1$에서 $2$와 $4$가 나오고 $\mu = (14, 12, 4, 3, 2)$입니다. 항이 서로 다르고 합은 $35$입니다. 되돌아갈 때에는 $14 = 7 \cdot 2$, $12 = 3 \cdot 4$, $4 = 1 \cdot 4$, $3 = 3 \cdot 1$, $2 = 1 \cdot 2$에서 $7$이 $2$개, $3$이 $4 + 1 = 5$개, $1$이 $4 + 2 = 6$개라고 읽습니다.
:::

:::example[$d = 3$인 경우의 계산]
$\lambda = (4^2, 2^7, 1^5)$은 $3$으로 나누어떨어지는 항이 없는 $27$의 분할입니다. $2 = 2$, $7 = 1 + 2 \cdot 3$, $5 = 2 + 1 \cdot 3$이므로 $4$는 $2$개 그대로이고, $2$에서 $2$가 $1$개와 $6$이 $2$개, $1$에서 $1$이 $2$개와 $3$이 $1$개 나옵니다. $\mu = (6^2, 4^2, 3, 2, 1^2)$이고 같은 항은 많아야 $2$개이며 합은 $27$입니다.
:::

:::example[$d$가 $n$보다 큰 경우]
$d > n$이면 $n$의 분할의 항은 모두 $d$보다 작고 항의 개수도 $d$보다 작습니다. 그래서 $\mathcal{A}$와 $\mathcal{B}$는 둘 다 $n$의 분할 전체이고, 자릿수가 하나뿐이므로 전단사는 항등함수입니다. $d = n \ge 2$이면 $\mathcal{A}$에서는 $(n)$ 하나가, $\mathcal{B}$에서는 $(1^n)$ 하나가 빠지고, 전단사는 $(1^n)$을 $(n)$으로 보냅니다.
:::

:::counterexample[같은 항이 $d$개인 것만 막은 조건]
(3)의 $\mathcal{B}$에서 막는 것은 같은 항이 $d$개 이상 나오는 것입니다. 정확히 $d$개인 것만 막으면 개수가 맞지 않습니다. $d = 2$, $n = 3$에서 모든 항이 홀수인 분할은 $(3)$과 $(1^3)$의 $2$개이지만, 같은 항이 정확히 $2$개인 일이 없는 분할은 $(3)$, $(2, 1)$, $(1^3)$의 $3$개입니다.
:::

## 확인 질문

:::check[$d = 1$로 두면 두 조건은 각각 무엇이 되는가?]
모든 자연수는 $1$로 나누어떨어지므로 첫째 조건을 만족하는 분할은 항이 없는 빈 분할뿐입니다. 같은 항이 $1$개 이상 나오지 않는 분할도 빈 분할뿐입니다. 그래서 (4)의 첫 문장과 등식은 $d = 1$에서도 맞고 양쪽이 $1$입니다. (1)과 (2)는 $d = 1$에서 뜻이 없으므로 $d \ge 2$로 두었습니다.
:::

:::check[$d = 3$일 때 $\mu = (9, 5^2, 3^2, 1)$에 대응하는 $\lambda$는 무엇인가?]
$9 = 1 \cdot 3^2$, $3 = 1 \cdot 3$, $1 = 1 \cdot 3^0$이므로 $1$의 개수는 $9 + 2 \cdot 3 + 1 = 16$입니다. $5$는 $3$으로 나누어떨어지지 않으므로 $2$개 그대로입니다. $\lambda = (5^2, 1^{16})$이고 크기는 $\mu$와 같은 $26$입니다.
:::
