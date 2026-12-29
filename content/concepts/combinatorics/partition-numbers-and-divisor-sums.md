---
title: 분할의 개수와 약수의 합
title_en: Partition Numbers and Sums of Divisors
aliases: ["분할의 개수의 점화식", "약수의 합과 분할의 개수", "recurrence for partition numbers with sigma", "np(n) = sum sigma(k)p(n-k)"]
kind: theorem
field: combinatorics
msc: ["05A17", "11P81", "11A25"]
level: undergrad
summary: "n 과 n 의 분할의 개수의 곱을, 더 작은 수의 분할의 개수에 약수의 합을 곱해 더한 것으로 쓰는 점화식을 증명한다. 항을 정해진 집합에서만 고르는 분할에서도 성립하고, 증명은 모든 분할의 모든 항의 합을 두 가지로 세는 것이다."
requires: [injective-surjective-bijective, number-of-elements-is-unique, divisibility, real-number-arithmetic, sum-over-a-finite-set-in-an-abelian-group, integer-partition, divisor-functions, formal-power-series, index-operator-on-power-series, partition-generating-function]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.1.6 Partition number vs. sums of divisors, Theorem 4.1.20, pp. 219–223, Theorem 4.1.21, pp. 223–224; 4.3.4, 식 (155), p. 238; Exercise A.3.1.11, p. 551"
    checked: original
    note: "(3)은 Theorem 4.1.20, (2)는 Theorem 4.1.21 의 진술이다. 출처는 생성함수의 로그 도함수로 증명하고, 생성함수를 쓰지 않는 증명은 Exercise A.3.1.11 로 남긴다. (4)의 등식은 220–223쪽의 증명이 도함수에 x 를 곱한 꼴로 얻고 238쪽이 식 (155)로 다시 적는다. 219쪽에 n = 3 의 셈과 약수의 합의 표가 있고, 223쪽은 홀수인 약수와 짝수인 약수의 합을 예로 든다."
  - ref: nathanson-erdos-partitions
    loc: "1 Asymptotic formulas for partition functions, p. 2"
    checked: original
    note: "(2)의 증명 가운데에 나오는, 자연수의 쌍 위에서 더한 꼴의 등식을 A 가 자연수 전체인 경우에 쓴다. 이 논문은 그 등식을 증명 없이 적는다. 모든 항이 A 에 속하는 분할의 개수 p_A(n)도 이 쪽에서 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 크기 $|\lambda|$, 값이 $k$인 항의 개수 $m_k(\lambda)$는 [[integer-partition|수의 분할과 합성열]]의 것이고, $\operatorname{pt}(n)$($n < 0$이면 $0$)은 [[partition-generating-function|분할의 개수와 생성함수]]의 것이다. $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이고, 자연수 $k$의 약수의 합 $\sigma_1(k)$는 [[divisor-functions|약수의 개수와 합]]의 것이다. 정수는 실수이고 정수끼리의 합과 곱은 어느 쪽에서 계산하든 같으므로([[real-number-arithmetic|실수의 계산 법칙]]의 (K7)) $\sigma_1(k)$를 정수로 쓴다. $\mathbb{N}$은 양의 정수의 집합이다.

$A \subseteq \mathbb{N}$이라 하자. 정수 $n \ge 0$에 대하여 모든 항이 $A$에 속하는 $n$의 분할의 개수를 $\operatorname{pt}_A(n)$으로 쓰고, $n < 0$이면 $\operatorname{pt}_A(n) = 0$으로 정한다. 자연수 $k$에 대하여 $k$의 양의 약수 가운데 $A$에 속하는 것 전체의 합을
$$
\sigma_A(k) = \sum_{\substack{a \in A \\ a \mid k}} a
$$
로 쓴다. 그런 약수가 없으면 $0$이다. $\operatorname{pt}_A$와 $\sigma_A$는 이 항목 안에서 쓰는 이름이다. $\operatorname{pt}_{\mathbb{N}} = \operatorname{pt}$이고 $\sigma_{\mathbb{N}} = \sigma_1$이다.

다음이 성립한다. $n \ge 0$은 정수이다.

1. (같은 항이 여러 개인 분할) $a \in A$이고 $j \ge 1$인 정수이면, 모든 항이 $A$에 속하고 $m_a(\lambda) \ge j$인 $n$의 분할 $\lambda$는 $\operatorname{pt}_A(n - ja)$개이다.
2. (항을 고르는 집합이 있는 점화식)
   $$
   n \operatorname{pt}_A(n) = \sum_{k=1}^{n} \sigma_A(k) \operatorname{pt}_A(n - k)
   $$
   이다.
3. (분할의 개수의 점화식) 특히 다음이 성립한다.
   $$
   n \operatorname{pt}(n) = \sum_{k=1}^{n} \sigma_1(k) \operatorname{pt}(n - k)
   $$
4. (생성함수로 쓴 꼴) $\mathbb{Z}[[{q}]]$에서 $P = \sum_{n \ge 0} \operatorname{pt}(n) q^n$이라 하면, [[index-operator-on-power-series|계수에 번호를 곱하는 연산자]] $\operatorname{idx}$에 대하여
   $$
   \operatorname{idx}(P) = P \cdot \sum_{n \ge 1} \sigma_1(n) q^n
   $$
   이다. $\sum_{n \ge 1} \sigma_1(n) q^n$은 상수항이 $0$이고 $n \ge 1$이면 $n$차 계수가 $\sigma_1(n)$인 [[formal-power-series|형식적 멱급수]]이다.
:::

:::english
Partitions $\lambda$ of numbers, the size $|\lambda|$, and the number $m_k(\lambda)$ of parts equal to $k$ are as in the entry on integer partitions, and $\operatorname{pt}(n)$ (which is $0$ for $n < 0$) is as in the entry on the number of partitions and its generating function. $a \mid b$ is as in the entry on divisibility, and the sum $\sigma_1(k)$ of the divisors of a positive integer $k$ is as in the entry on the number and the sum of divisors. Integers are real numbers, and sums and products of integers are the same whether computed as integers or as real numbers (by (K7) of the entry on real number arithmetic), so we treat $\sigma_1(k)$ as an integer. $\mathbb{N}$ is the set of positive integers.

Let $A \subseteq \mathbb{N}$. For an integer $n \ge 0$ we write $\operatorname{pt}_A(n)$ for the number of partitions of $n$ with all parts in $A$, and we put $\operatorname{pt}_A(n) = 0$ for $n < 0$. For a positive integer $k$ we write
$$
\sigma_A(k) = \sum_{\substack{a \in A \\ a \mid k}} a
$$
for the sum of all positive divisors of $k$ that belong to $A$. If there is no such divisor, it is $0$. $\operatorname{pt}_A$ and $\sigma_A$ are names used only within this entry. We have $\operatorname{pt}_{\mathbb{N}} = \operatorname{pt}$ and $\sigma_{\mathbb{N}} = \sigma_1$.

The following hold. Here $n \ge 0$ is an integer.

1. (Partitions with several equal parts) If $a \in A$ and $j \ge 1$ is an integer, then there are $\operatorname{pt}_A(n - ja)$ partitions $\lambda$ of $n$ with all parts in $A$ and $m_a(\lambda) \ge j$.
2. (Recurrence with parts from a given set) We have
   $$
   n \operatorname{pt}_A(n) = \sum_{k=1}^{n} \sigma_A(k) \operatorname{pt}_A(n - k).
   $$
3. (Recurrence for the number of partitions) In particular the following holds.
   $$
   n \operatorname{pt}(n) = \sum_{k=1}^{n} \sigma_1(k) \operatorname{pt}(n - k)
   $$
4. (In terms of generating functions) Put $P = \sum_{n \ge 0} \operatorname{pt}(n) q^n$ in $\mathbb{Z}[[{q}]]$. Then for the operator $\operatorname{idx}$ multiplying coefficients by their index we have
   $$
   \operatorname{idx}(P) = P \cdot \sum_{n \ge 1} \sigma_1(n) q^n.
   $$
   Here $\sum_{n \ge 1} \sigma_1(n) q^n$ is the formal power series with constant term $0$ whose coefficient of degree $n$ is $\sigma_1(n)$ for $n \ge 1$.
:::

## 직관

$n$의 분할을 모두 적어 놓고 거기에 나오는 항을 모두 더해 봅시다. 분할 하나의 항의 합은 $n$이므로 전체는 $n \operatorname{pt}(n)$입니다. 이것이 (3)의 왼쪽입니다.

같은 합을 항의 값으로 나누어 다시 셉니다. $n = 3$이면 분할은 $(3)$, $(2, 1)$, $(1, 1, 1)$이고 $3$이 한 번, $2$가 한 번, $1$이 네 번 나옵니다. $1$이 나오는 횟수 $4$는 "$1$이 $1$개 이상인 분할"의 개수 $2$, "$2$개 이상"의 개수 $1$, "$3$개 이상"의 개수 $1$을 더한 것입니다. $a$가 $j$개 이상인 분할은 $a$를 $j$개 지운 $n - ja$의 분할과 하나씩 짝지어지므로 개수를 압니다.

이제 $n - ja$가 같은 것끼리 모읍니다. $k = ja$라 하면 $a$는 $k$의 약수이고, $\operatorname{pt}(n - k)$에 곱해지는 수는 $k$의 약수 $a$를 모두 더한 것입니다. 약수의 합은 이렇게 나타납니다.

## 증명

:::idea
모든 항이 $A$에 속하는 $n$의 분할 전체에 걸쳐 항을 모두 더한 수를, 분할마다 더하는 방법과 항의 값 $a$와 번호 $j$마다 더하는 방법으로 센다.
:::

:::hint
$m_a(\lambda)$는 $1 \le j \le m_a(\lambda)$인 정수 $j$의 개수이다.
:::

:::proof
$\mathcal{P}$를 모든 항이 $A$에 속하는 $n$의 분할 전체의 집합이라 하자. 유한집합이고 원소는 $\operatorname{pt}_A(n)$개이다.

**1의 증명.** $n - ja < 0$이면, $m_a(\lambda) \ge j$인 분할 $\lambda$의 크기는 $ja$ 이상이어서 $n$보다 크므로 그런 $\lambda \in \mathcal{P}$는 없다. $n - ja \ge 0$이라 하자. $\lambda \in \mathcal{P}$이고 $m_a(\lambda) \ge j$이면 $m_a(\nu) = m_a(\lambda) - j$이고 나머지 $k$에서 $m_k(\nu) = m_k(\lambda)$인 분할 $\nu$를 대응시킨다. 곧 값이 $a$인 항을 $j$개 지운다. $\nu$는 모든 항이 $A$에 속하는 $n - ja$의 분할이다. 거꾸로 그런 $\nu$에 값이 $a$인 항을 $j$개 넣으면 되돌아온다. 분할은 $m_k$들로 정해지고 크기는 $k\, m_k$의 합이므로([[integer-partition|수의 분할과 합성열]]의 (4)) 두 대응은 서로 역인 [[injective-surjective-bijective|전단사]]이고, 개수가 같다([[number-of-elements-is-unique|원소의 개수의 유일성]]).

**2의 증명.** $n = 0$이면 양쪽이 $0$이다(오른쪽은 빈 합). $n \ge 1$이라 하고
$$
D = \{(a, j) \in A \times \mathbb{N} : ja \le n\}
$$
로 두자. $(a, j) \in D$이면 $a \le n$이고 $j \le n$이므로 $D$는 유한집합이다. $\lambda \in \mathcal{P}$이면 항이 모두 $A$에 속하므로 $n = |\lambda|$는 $a \in A$, $a \le n$인 $a$ 위의 $a\, m_a(\lambda)$의 합이다. $1 \le j \le m_a(\lambda)$이면 $ja \le |\lambda| = n$이므로 $m_a(\lambda)$는 $(a, j) \in D$이고 $m_a(\lambda) \ge j$인 $j$의 개수이다. 따라서
$$
n = \sum_{\substack{(a, j) \in D \\ m_a(\lambda) \ge j}} a
$$
이다. $\lambda \in \mathcal{P}$에 걸쳐 더하고 합의 순서를 바꾸면([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8), (9)) (1)에 의해
$$
n \operatorname{pt}_A(n) = \sum_{(a, j) \in D} a \operatorname{pt}_A(n - ja)
$$
이다. $D$의 원소를 $k = ja$의 값으로 묶는다. $1 \le k \le n$이고, $ja = k$인 $(a, j) \in D$는 $k$의 약수인 $a \in A$마다 하나씩 있다. 그러므로 $\operatorname{pt}_A(n - k)$에 곱해지는 수는 $\sigma_A(k)$이고, 주장을 얻는다.

**3의 증명.** $A = \mathbb{N}$으로 둔다. [[divisor-functions|약수의 개수와 합]]의 (1)에 의해 $\sigma_{\mathbb{N}}(k) = \sigma_1(k)$이다.

**4의 증명.** $\operatorname{idx}(P)$의 $n$차 계수는 $n \operatorname{pt}(n)$이고, 오른쪽의 $n$차 계수는 곱의 정의에 의해 $\sum_{k=1}^{n} \sigma_1(k) \operatorname{pt}(n - k)$이다($k = 0$인 항은 $0$이다). (3)에 의해 같다.
:::

## 예시와 반례

:::example[$\operatorname{pt}(11)$ 구하기]
$\sigma_1(1), \dots, \sigma_1(11)$은 $1, 3, 4, 7, 6, 12, 8, 15, 13, 18, 12$이고 $\operatorname{pt}(10), \dots, \operatorname{pt}(0)$은 $42, 30, 22, 15, 11, 7, 5, 3, 2, 1, 1$입니다. 차례로 곱하면 $42$, $90$, $88$, $105$, $66$, $84$, $40$, $45$, $26$, $18$, $12$이고 합은 $616 = 11 \cdot 56$입니다. 그래서 $\operatorname{pt}(11) = 56$입니다.
:::

:::example[모든 항이 홀수인 분할]
$A$가 홀수인 자연수 전체이면 $\sigma_A(k)$는 $k$의 홀수인 약수의 합이고, $k = 1, \dots, 6$에서 $1, 1, 4, 1, 6, 4$입니다. $\operatorname{pt}_A(0), \dots, \operatorname{pt}_A(5)$는 $1, 1, 1, 2, 2, 3$이므로 $6 \operatorname{pt}_A(6) = 3 + 2 + 8 + 1 + 6 + 4 = 24$이고 $\operatorname{pt}_A(6) = 4$입니다. 네 분할은 $(5, 1)$, $(3^2)$, $(3, 1^3)$, $(1^6)$입니다.
:::

:::counterexample[$\sigma_A$ 대신 $\sigma_1$을 쓴 식]
$A = \{2\}$, $n = 2$이면 $\operatorname{pt}_A(0) = 1$, $\operatorname{pt}_A(1) = 0$, $\operatorname{pt}_A(2) = 1$입니다. (2)의 오른쪽은 $\sigma_A(1) \cdot 0 + \sigma_A(2) \cdot 1 = 2$로 왼쪽과 같지만, $\sigma_A$를 $\sigma_1$로 바꾸면 $1 \cdot 0 + 3 \cdot 1 = 3$이 됩니다. 항으로 쓸 수 없는 약수 $1$까지 더했기 때문입니다.
:::

## 확인 질문

:::check[같은 방법으로 $n$의 분할 전체의 길이의 합을 세면 어떤 식이 나오는가?]
항의 값 $a$ 대신 $1$을 더하면 됩니다. $\operatorname{pt}(n - k)$에 곱해지는 수가 $k$의 약수의 개수 $d(k)$로 바뀌어 길이의 합은 $\sum_{k=1}^{n} d(k) \operatorname{pt}(n - k)$입니다. $n = 4$이면 길이는 $1, 2, 2, 3, 4$로 합이 $12$이고, 식은 $1 \cdot 3 + 2 \cdot 2 + 2 \cdot 1 + 3 \cdot 1 = 12$입니다.
:::

:::check[$A = \emptyset$이면 (2)는 무엇을 말하는가?]
항으로 쓸 수 있는 수가 없으므로 빈 분할만 있고, $\operatorname{pt}_A(0) = 1$이고 $n \ge 1$이면 $\operatorname{pt}_A(n) = 0$입니다. $\sigma_A(k)$는 모두 $0$입니다. 양쪽이 모두 $0$이므로 맞습니다.
:::
