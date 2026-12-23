---
title: 대합의 개수
title_en: The number of involutions in the symmetric group
aliases: [대합, 대칭군의 대합, 표준 타블로의 총개수, involution, number of involutions]
kind: theorem
field: combinatorics
msc: ["05A05", "05A19", "05E10"]
level: undergrad
summary: 두 번 하면 제자리로 돌아오는 치환을 대합이라 한다. 치환이 대합인 것은 로빈슨–셴스테드 대응의 두 타블로가 같을 때이므로, 대합의 개수는 n 칸짜리 표준 타블로의 총개수이다. 이 수의 점화식도 증명한다.
requires: [integer-partition, standard-young-tableau, robinson-schensted-correspondence, symmetry-of-robinson-schensted, symmetric-group, group, order-of-symmetric-group, adding-or-removing-an-element, inverse-function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.21.3. A combinatorial consequence: the sum of all f^λ, Corollary 5.21.11 (p.616), Example 5.21.12 (p.617), 증명 뒤의 언급과 Exercise 5.21.2 (p.623); 3.15.3. About the general case, Theorem 3.15.1 (c), Remark 3.15.2 의 표 (p.146)"
    checked: original
    note: "대합의 뜻은 출처와 같고 항등치환을 넣는다. (2)가 Corollary 5.21.11 이다. 출처는 군환의 기저와 대각합으로 증명하고, 조합론의 증명이 있는 문헌을 든다. (3)의 점화식은 Exercise 5.21.2 (b)이다. n = 4 에서 열 개라는 셈은 Example 5.21.12 에 있다. Exercise 5.21.2 (a)는 맞바꾸는 쌍의 개수로 나누어 대합을 세는 공식이고, 예시 '$n = 5$에서 두 가지로 세기'의 둘째 셈과 같은 발상이다. (3)의 값 1, 2, 4, 10, 26, 76, 232 는 Remark 3.15.2 의 표에도 있다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.1 Frobenius-Schur indicator, Theorem 4.4 (p.47); 4.12, Problem 4.39 (p.59)"
    checked: original
    note: "Problem 4.39 는 S_n 의 기약 표현의 차원의 합을 구하라는 문제이고, 힌트는 Theorem 4.4 를 쓰라고 한다. Theorem 4.4 도 대합을 위수가 2 이하인 원소, 곧 항등원을 넣은 것으로 센다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $S_n$은 [[symmetric-group|대칭군]]이다. $e$는 $S_n$의 항등원, 곧 항등치환이다([[group|군]]). $\sigma \in S_n$을 단어 $(\sigma(1), \dots, \sigma(n))$으로 읽은 두 타블로 $P(\sigma)$, $Q(\sigma)$는 [[symmetry-of-robinson-schensted|로빈슨–셴스테드 대응의 대칭]]의 표기이다. $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], $n$의 분할은 [[integer-partition|수의 분할과 합성열]]의 것이다. [[number-of-elements-is-unique|원소의 개수]]를 $|A|$로 쓰고, 합 $\sum$은 정수의 덧셈군에서의 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이다.

**대합.** $\sigma \in S_n$이 $\sigma\sigma = e$를 만족하면 $\sigma$를 **대합**(involution)이라 한다. 이것은 $\sigma^{-1} = \sigma$와 같은 조건이다. 항등치환도 대합이다. $S_n$의 대합의 개수를 $a_n$이라 하자. $a_n$은 이 항목에서 쓰는 이름이다.

다음이 성립한다.

1. (두 타블로로 알아보기) $\sigma \in S_n$이 대합인 것은 정확히 $P(\sigma) = Q(\sigma)$일 때이다. $\sigma$에 $P(\sigma)$를 대응시키는 함수는, $S_n$의 대합 전체에서, 글자의 집합이 $\{1, \dots, n\}$인 표준 타블로 전체로 가는 [[injective-surjective-bijective|전단사]]이다.
2. (표준 타블로의 총개수) $n$의 분할 $\lambda$ 전체에 걸친 합에 대하여
   $$
   a_n = \sum_{\lambda} f^\lambda
   $$
   이다.
3. (점화식) $a_1 = 1$, $a_2 = 2$이고, $n \ge 3$이면
   $$
   a_n = a_{n-1} + (n - 1)\, a_{n-2}
   $$
   이다. $n = 1, 2, \dots, 7$일 때 $a_n$은 차례로 $1, 2, 4, 10, 26, 76, 232$이다.
:::

:::english
Let $n$ be a natural number and $S_n$ the symmetric group, with identity element $e$, the identity permutation. The two tableaux $P(\sigma)$, $Q(\sigma)$ of $\sigma \in S_n$, read as the word $(\sigma(1), \dots, \sigma(n))$, are as in the item on the symmetry of the Robinson–Schensted correspondence. $f^\lambda$ is as in the item on standard Young tableaux, and partitions of $n$ are as in the item on partitions and weak compositions. We write $|A|$ for the number of elements of a finite set, and $\sum$ denotes sums over finite sets with values in the additive group of integers.

**Involutions.** An element $\sigma \in S_n$ with $\sigma\sigma = e$ is called an **involution**. This is the same condition as $\sigma^{-1} = \sigma$. The identity permutation is an involution. Let $a_n$ be the number of involutions in $S_n$. The name $a_n$ is used in this item.

The following hold.

1. (Recognition by the two tableaux) An element $\sigma \in S_n$ is an involution if and only if $P(\sigma) = Q(\sigma)$. Sending $\sigma$ to $P(\sigma)$ is a bijection from the set of involutions in $S_n$ to the set of all standard tableaux with set of letters $\{1, \dots, n\}$.
2. (Total number of standard tableaux) With the sum over all partitions $\lambda$ of $n$,
   $$
   a_n = \sum_{\lambda} f^\lambda.
   $$
3. (Recurrence) $a_1 = 1$, $a_2 = 2$, and if $n \ge 3$ then
   $$
   a_n = a_{n-1} + (n - 1)\, a_{n-2}.
   $$
   For $n = 1, 2, \dots, 7$ the values of $a_n$ are $1, 2, 4, 10, 26, 76, 232$, respectively.
:::

## 직관

$n$명이 모인 자리에서 몇 사람은 둘씩 악수를 하고 나머지는 혼자 있습니다. 악수하는 두 사람의 자리를 서로 바꾸는 치환은 두 번 하면 제자리로 돌아옵니다. 거꾸로 두 번 해서 제자리로 돌아오는 치환은 모두 이런 모습입니다. $k$가 $l$로 가면 $l$은 $k$로 와야 하기 때문입니다. 아무도 악수하지 않는 경우가 항등치환입니다. 그러니 대합을 세는 것은 이렇게 짝을 짓는 방법을 세는 것입니다.

치환을 평면의 점 $(k, \sigma(k))$로 그리면 대합은 대각선으로 접어도 그대로인 그림입니다. 접는 일은 두 타블로를 맞바꾸는 일이었으므로, 접어도 그대로라는 것은 두 타블로가 같다는 것입니다. 쌍 $(P, P)$는 표준 타블로 하나와 같은 자료입니다. 그래서 $f^\lambda$의 제곱을 모두 더하면 치환의 개수 $n!$이 되고, 제곱하지 않고 더하면 대합의 개수가 됩니다.

## 증명

:::idea
(1)은 역치환이 두 타블로를 맞바꾼다는 것과 치환이 두 타블로의 쌍으로 정해진다는 것에서 나온다. (2)는 (1)의 양쪽을 센 것이다. (3)은 대합이 $n$을 고정하는지, 다른 수와 맞바꾸는지로 나눈다.
:::

:::hint
$P(\sigma) = Q(\sigma)$이면 $\sigma^{-1}$의 두 타블로는 무엇인가?
:::

:::hint
$\sigma$가 대합이고 $\sigma(n) = k$이면 $\sigma(k)$는 무엇인가? $n$과 $k$를 빼고 남은 수들 위에서 $\sigma$는 어떤 치환인가?
:::

:::proof
$\sigma\sigma = e$이면 양쪽의 왼쪽에 $\sigma^{-1}$을 곱해 $\sigma = \sigma^{-1}$이고, 거꾸로도 분명하다.

**(1)의 증명.** 로빈슨–셴스테드 대응의 대칭의 (3)에 의해 $P(\sigma^{-1}) = Q(\sigma)$이고 $Q(\sigma^{-1}) = P(\sigma)$이다. $\sigma^{-1} = \sigma$이면 $P(\sigma) = P(\sigma^{-1}) = Q(\sigma)$이다. 거꾸로 $P(\sigma) = Q(\sigma)$이면 $\sigma^{-1}$의 두 타블로의 쌍 $(Q(\sigma), P(\sigma))$는 $\sigma$의 쌍 $(P(\sigma), Q(\sigma))$와 같다. [[robinson-schensted-correspondence|로빈슨–셴스테드 대응]]의 (5)에 의해 치환은 이 쌍으로 정해지므로 $\sigma^{-1} = \sigma$이다.

글자의 집합이 $\{1, \dots, n\}$인 표준 타블로 $R$마다 $(R, R)$는 모양이 같은 표준 타블로의 순서쌍이므로, 같은 (5)에 의해 $P(\sigma) = Q(\sigma) = R$인 $\sigma \in S_n$이 정확히 하나 있다. 이 $\sigma$는 대합이다. 따라서 대합 $\sigma$에 $P(\sigma)$를 대응시키는 함수는 전단사이다.

**(2)의 증명.** (1)에 의해 $a_n$은 글자의 집합이 $\{1, \dots, n\}$인 표준 타블로의 개수이다. 모양으로 나누어 세면 아벨군 값의 유한집합 위의 합의 (8)에 의해 $\sum_\lambda f^\lambda$이다.

**(3)의 증명.** [[finite-set|유한집합]] $Y$에 대하여 $\tau\tau = i_Y$인 $\tau \in S_Y$ 전체의 집합을 $I(Y)$라 하자. $i_Y$는 $Y$의 [[inverse-function|항등함수]]이다. $\varphi : Y \to Z$가 전단사이면 $\tau$에 $\varphi \circ \tau \circ \varphi^{-1}$을 대응시키는 것은 $I(Y)$에서 $I(Z)$로 가는 전단사이다. $(\varphi \circ \tau \circ \varphi^{-1}) \circ (\varphi \circ \tau \circ \varphi^{-1}) = \varphi \circ \tau \circ \tau \circ \varphi^{-1}$이고, $\varphi^{-1}$로 같은 일을 하는 것이 그 역이기 때문이다. 따라서 $Y$가 원소를 $m$개($m \ge 1$) 가지면 $|I(Y)| = a_m$이다.

$S_1$의 원소는 $e$ 하나이고 $S_2$의 두 원소는 모두 대합이므로 $a_1 = 1$, $a_2 = 2$이다(대칭군의 (2)와 (3)). $n \ge 3$이라 하고 $X = \{1, \dots, n\}$이라 한다. 대합 $\sigma \in S_n$을 $\sigma(n)$의 값으로 나눈다.

- $\sigma(n) = n$인 대합. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (1)의 (ii)에 의해, $n$을 고정하는 $S_n$의 원소에 $X - \{n\}$으로의 [[adding-or-removing-an-element|제한]]을 대응시키는 것은 $S_{X - \{n\}}$으로 가는 전단사이다. $\sigma(n) = n$이면 $\sigma\sigma = e$인 것은 정확히 제한 $\tau$가 $\tau\tau = i_{X - \{n\}}$일 때이다. 따라서 이런 대합은 $a_{n-1}$개이다.
- $k < n$이고 $\sigma(n) = k$인 대합. $\sigma(k) = \sigma(\sigma(n)) = n$이다. $Y = X - \{k, n\}$이라 하면 $\sigma$는 단사이므로 $Y$의 원소를 $Y$의 원소로 보내고, 제한 $\sigma|_Y$는 $I(Y)$에 속한다. 거꾸로 $\tau \in I(Y)$이면 $Y$에서 $\tau$와 같고 $k$와 $n$을 맞바꾸는 함수는 두 번 합성하면 $e$이므로 이런 대합이다. 두 대응은 서로 역이고 $Y$는 원소를 $n - 2 \ge 1$개 가지므로, 이런 대합은 $a_{n-2}$개이다.

$k$는 $1, \dots, n - 1$의 $n - 1$가지이고 이 경우들은 겹치지 않으므로 점화식이 성립한다. 값은
$$
\begin{aligned}
a_3 &= 2 + 2 \cdot 1 = 4, \\
a_4 &= 4 + 3 \cdot 2 = 10, \\
a_5 &= 10 + 4 \cdot 4 = 26, \\
a_6 &= 26 + 5 \cdot 10 = 76, \\
a_7 &= 76 + 6 \cdot 26 = 232
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$S_3$의 네 대합]
$S_3$의 대합은 항등치환과, 두 수를 맞바꾸는 치환 셋입니다. 단어와 두 타블로를 적으면 두 타블로가 같습니다.
$$
\begin{array}{c|c}
\sigma & P = Q \\ \hline
1, 2, 3 & \begin{array}{ccc} 1 & 2 & 3 \end{array} \\ \hline
1, 3, 2 & \begin{array}{cc} 1 & 2 \\ 3 \end{array} \\ \hline
2, 1, 3 & \begin{array}{cc} 1 & 3 \\ 2 \end{array} \\ \hline
3, 2, 1 & \begin{array}{c} 1 \\ 2 \\ 3 \end{array}
\end{array}
$$
표준 타블로의 개수를 모양마다 더하면 $1 + 2 + 1 = 4$입니다.
:::

:::example[$n = 5$에서 두 가지로 세기]
표준 타블로의 개수를 더하면 $1 + 4 + 5 + 6 + 5 + 4 + 1 = 26$입니다. 대합을 직접 세면 항등치환이 하나, 한 쌍만 맞바꾸는 것이 $10$개, 두 쌍을 맞바꾸는 것이 $15$개입니다. 두 쌍인 경우에는 혼자 남는 수를 고르는 방법이 다섯이고 나머지 넷을 두 쌍으로 묶는 방법이 셋입니다. 합은 $1 + 10 + 15 = 26$입니다.
:::

:::counterexample[모양은 같지만 두 타블로가 다른 $(2, 3, 1)$]
단어가 $(2, 3, 1)$인 치환은 $1$을 $2$로, $2$를 $3$으로, $3$을 $1$로 보내고, 두 번 하면 항등치환이 아닙니다. $P$의 첫째 행은 $1, 3$이고 $Q$의 첫째 행은 $1, 2$입니다. 두 타블로의 모양은 어느 치환에서나 같으므로 모양만 보아서는 대합인지 알 수 없습니다.
:::

## 확인 질문

:::check[$S_4$에서 고정점이 하나도 없는 대합은 몇 개인가?]
$1$과 짝이 될 수를 고르면 나머지 둘도 짝이 되므로 $3$개입니다. 고정점이 둘인 것은 맞바꿀 두 수를 고르는 $6$개, 항등치환이 하나이므로 모두 $10$개이고 $a_4 = 10$과 맞습니다.
:::

:::check[표준 타블로 하나를 골라 $P = Q$로 두면 언제나 대합이 나오는가?]
그렇습니다. (1)의 전단사가 그것을 말합니다. 예를 들어 첫째 행이 $1, 3$이고 둘째 행이 $2, 4$인 타블로를 $P$와 $Q$에 모두 쓰면 단어 $(2, 1, 4, 3)$을 얻습니다. $1$과 $2$, $3$과 $4$를 맞바꾸는 대합입니다.
:::
