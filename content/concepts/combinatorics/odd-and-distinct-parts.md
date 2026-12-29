---
title: 홀수 항의 분할과 서로 다른 항의 분할
title_en: Partitions into Odd Parts and Partitions into Distinct Parts
aliases: ["오일러의 분할 정리", "홀수 분할과 서로 다른 분할", "Euler's partition theorem", "Euler's odd-distinct identity", "partitions into odd parts", "partitions into distinct parts"]
kind: theorem
field: combinatorics
msc: ["05A17", "11P81"]
level: undergrad
summary: "모든 항이 홀수인 n 의 분할의 개수와 항이 서로 다른 n 의 분할의 개수가 같다는 오일러의 정리를, 두 생성함수의 무한곱이 같다는 것으로 증명한다. n 이 10 이하일 때의 개수도 셈한다."
requires: [injective-surjective-bijective, even-and-odd, integer-partition, formal-power-series, formal-infinite-product, q-shifted-factorial, partition-generating-function]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.1.4 Odd parts and distinct parts, Definition 4.1.12, p. 213, Example 4.1.13, Theorem 4.1.14, pp. 214–215; 3.11, Proposition 3.11.33, Theorem 3.11.34, Example 3.11.35, pp. 161–165; 6.2.2, pp. 341–342; Exercise A.3.1.8 (c)(d), p. 549"
    checked: original
    note: "(1)은 Theorem 4.1.14 와 Theorem 3.11.34 의 진술이고, 이 항목의 증명은 출처가 3.11절에서 한 생성함수의 증명과 같은 길이다. 출처의 214쪽은 같은 항을 둘씩 합치는 전단사 증명을, 341쪽은 포함배제로 하는 셋째 증명을 준다. Example 4.1.13 은 n = 7 의 두 목록이다. Example 3.11.35 는 n = 6 의 두 목록이다. Exercise A.3.1.8 의 (c), (d)는 두 분할을 길이와 교대합으로 더 잘게 나누어 센 등식에서 (1)을 다시 얻게 한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.3 Partitions of Integers, Example 3.3.4, p. 60; Exercises 3.3, 3, p. 62"
    checked: original
    note: "Example 3.3.4 가 n = 6 의 두 목록을 적고, 이어서 모든 n 에서 두 개수가 같다는 것을 두 생성함수의 인수를 약분해 보인다. 직관의 약분과 같은 계산이다. 연습 3 은 첫 확인 질문의 뒷부분처럼 항이 서로 다른 짝수인 분할을 센다."
  - ref: keller-trotter-applied-combinatorics
    loc: "An Application of Generating Functions: Partitions of Integers, source/s_genfunction_partitions-integer.ptx:46; Exercises, source/s_genfunction_exercises.ptx:267, 272, 282; Combinatorics and Number Theory, source/s_intro_number.ptx:86–126"
    checked: original
    note: "xml:id 가 thm_partition 인 정리가 (1)의 진술이고 증명도 두 무한곱을 비교하는 것이다. 정리 앞에 n = 8 의 두 목록이 있다. 예시 '9의 두 목록'은 9 의 분할을 모두 적고 두 종류를 표시하라는 연습문제(267행)와 같은 대상이고, 첫 확인 질문의 앞부분은 모든 항이 짝수인 분할의 생성함수를 묻는 연습문제(282행)와 같은 것을 센다. 연습문제 272행은 모든 항이 홀수인 10 의 분할의 개수를 묻는데, 그 답이 (3)의 마지막 수이다. n = 8 의 목록은 책의 첫 장에도 있다."
  - ref: mathlib4-integer-partitions
    loc: "Combinatorics/Enumerative/Partition/Glaisher.lean, theorem card_odds_eq_card_distincts, 161행"
    checked: original
    note: "(1)과 같은 진술이다. 라이브러리는 글레이셔의 정리에서 d = 2 로 두어 얻는다."
  - ref: afp-partitions-and-q-series
    loc: "theorem Euler_partition_theorem, Euler_Partition/Euler_Partition.thy:466"
    checked: original
    note: "(1)과 같은 진술의 형식 증명으로, 전단사를 만드는 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$와 그 항은 [[integer-partition|수의 분할과 합성열]]의 것이고, 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이다. $\mathbb{Z}[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이고, $(-q; q)_{\infty}$와 $(q; q^2)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. $\frac{1}{f}$는 가역인 $f$의 역원 $f^{-1}$이다. 항이 서로 다르다는 것은 서로 다른 두 자리의 항이 늘 다르다는 뜻이고, 빈 분할은 모든 항이 홀수이면서 항이 서로 다른 분할이다.

다음이 성립한다.

1. (오일러의 분할 정리) $0$ 이상인 모든 정수 $n$에서, 모든 항이 홀수인 $n$의 분할의 개수와 항이 서로 다른 $n$의 분할의 개수는 같다.
2. (생성함수) (1)의 두 개수를 $n$차 계수로 갖는 $\mathbb{Z}[[{q}]]$의 원소는 각각 $\frac{1}{(q; q^2)_{\infty}}$과 $(-q; q)_{\infty}$이고, 이 둘은 같다.
3. (작은 값) $n = 0, 1, \dots, 10$에서 (1)의 개수는 차례로 $1$, $1$, $1$, $2$, $2$, $3$, $4$, $5$, $6$, $8$, $10$이다.
:::

:::english
Partitions $\lambda$ of numbers and their parts are as in the entry on integer partitions, and even and odd are as in the entry on even and odd integers. $\mathbb{Z}[[{q}]]$ is the ring of formal power series with the indeterminate written $q$, and $(-q; q)_{\infty}$ and $(q; q^2)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol. $\frac{1}{f}$ is the inverse $f^{-1}$ of a unit $f$. That the parts are distinct means that the parts in any two different positions are different, and the empty partition is a partition with all parts odd and with distinct parts.

The following hold.

1. (Euler's partition theorem) For every integer $n \ge 0$, the number of partitions of $n$ with all parts odd equals the number of partitions of $n$ with distinct parts.
2. (Generating functions) The elements of $\mathbb{Z}[[{q}]]$ whose coefficients of degree $n$ are the two numbers in (1) are $\frac{1}{(q; q^2)_{\infty}}$ and $(-q; q)_{\infty}$ respectively, and these two are equal.
3. (Small values) For $n = 0, 1, \dots, 10$ the number in (1) is $1$, $1$, $1$, $2$, $2$, $3$, $4$, $5$, $6$, $8$, $10$ in this order.
:::

## 직관

$n = 5$이면 모든 항이 홀수인 분할은 $(5)$, $(3, 1^2)$, $(1^5)$이고 항이 서로 다른 분할은 $(5)$, $(4, 1)$, $(3, 2)$입니다. 두 목록은 거의 겹치지 않는데 개수는 같습니다.

생성함수로 옮기면 이 일치는 무한곱의 약분입니다. 항이 서로 다른 분할의 생성함수는 인수 $1 + q^k$의 곱이고, $1 + q^k$는 $1 - q^{2k}$를 $1 - q^k$로 나눈 것입니다. 모든 $k$에 걸쳐 곱하면 분자에는 짝수 번호의 $1 - q^{2k}$가 하나씩, 분모에는 모든 번호의 $1 - q^k$가 하나씩 있습니다. 짝수 번호가 지워지고 분모에 홀수 번호만 남는데, 이것이 모든 항이 홀수인 분할의 생성함수입니다.

무한히 많은 인수를 지우는 일은 유한한 곱에서처럼 마음대로 할 수 있는 것이 아닙니다. 이 계산은 [[q-shifted-factorial|q-포흐하머 기호]]의 (5)에서 형식적 무한곱의 묶기 규칙으로 정당화해 두었습니다.

## 증명

:::idea
[[partition-generating-function|분할의 개수와 생성함수]]에서 두 생성함수를 무한곱으로 쓰고, 두 무한곱이 같다는 것을 $q$-포흐하머 기호의 등식에서 읽는다.
:::

:::hint
$(-q; q)_{\infty}\, (q; q^2)_{\infty} = 1$을 쓴다.
:::

:::proof
**2의 증명.** $R = \mathbb{Z}$에서 [[partition-generating-function|분할의 개수와 생성함수]]를 쓴다. $A$를 홀수인 자연수 전체의 집합이라 하자. 그 항목의 (3)의 (i)에 의해 모든 항이 홀수인 $n$의 분할의 개수를 $n$차 계수로 갖는 형식적 멱급수는 $\prod_{k \in A} (1 - q^k)^{-1}$이다. $i$에 $2i + 1$을 대응시키는 함수는 $0$ 이상인 정수 전체에서 $A$로의 [[injective-surjective-bijective|전단사]]이므로, [[formal-infinite-product|형식적 무한곱]]의 (3)의 (i)에 의해
$$
\begin{aligned}
\prod_{k \in A} (1 - q^k) &= \prod_{i \ge 0} (1 - q \cdot q^{2i}) \\
&= (q; q^2)_{\infty}
\end{aligned}
$$
이고, 같은 항목의 (6)에 의해 $\prod_{k \in A} (1 - q^k)^{-1} = \frac{1}{(q; q^2)_{\infty}}$이다.

항이 서로 다른 $n$의 분할의 개수를 $n$차 계수로 갖는 형식적 멱급수는 [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (iii)에 의해 $(-q; q)_{\infty}$이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (5)에 의해 $(-q; q)_{\infty}\, (q; q^2)_{\infty} = 1$이므로 두 형식적 멱급수는 같다.

**1의 증명.** 같은 두 형식적 멱급수의 $n$차 계수를 비교한다.

**3의 증명.** (1)에 의해 항이 서로 다른 분할을 센다. $n = 0$이면 빈 분할 하나이다. $1 \le n \le 10$에서 길이마다 나누어 센다. 분할 $\lambda$의 항이 서로 다르면 $\lambda_1 > \lambda_2 > \cdots$이다.

- 길이가 $1$인 것은 $(n)$ 하나이다.
- 길이가 $2$인 것은 $1 \le b$이고 $2b < n$인 정수 $b$마다 $(n - b, b)$ 하나이다. $n = 1, \dots, 10$에서 차례로 $0, 0, 1, 1, 2, 2, 3, 3, 4, 4$개이다.
- 길이가 $3$이면 $\lambda_3 \ge 3$일 때 크기가 $3 + 4 + 5 = 12$ 이상이므로 $\lambda_3$은 $1$이나 $2$이다. $\lambda_3 = 1$이면 $\lambda_1 + \lambda_2 = n - 1$이고 $\lambda_2 \ge 2$이며, $\lambda_3 = 2$이면 $\lambda_1 + \lambda_2 = n - 2$이고 $\lambda_2 \ge 3$이다. 따라서 $n \le 5$이면 없고, 나머지는 다음과 같다.
  - $n = 6$: $(3, 2, 1)$
  - $n = 7$: $(4, 2, 1)$
  - $n = 8$: $(5, 2, 1)$, $(4, 3, 1)$
  - $n = 9$: $(6, 2, 1)$, $(5, 3, 1)$, $(4, 3, 2)$
  - $n = 10$: $(7, 2, 1)$, $(6, 3, 1)$, $(5, 4, 1)$, $(5, 3, 2)$
- 길이가 $4$이면 크기가 $1 + 2 + 3 + 4 = 10$ 이상이므로 $n = 10$의 $(4, 3, 2, 1)$ 하나뿐이고, 길이가 $5$ 이상이면 크기가 $15$ 이상이므로 없다.

더하면 $n = 1, \dots, 10$에서 차례로 $1, 1, 2, 2, 3, 4, 5, 6, 8, 10$이다.
:::

## 예시와 반례

:::example[9의 두 목록]
모든 항이 홀수인 $9$의 분할은 $(9)$, $(7, 1^2)$, $(5, 3, 1)$, $(5, 1^4)$, $(3^3)$, $(3^2, 1^3)$, $(3, 1^6)$, $(1^9)$의 $8$개입니다. 항이 서로 다른 $9$의 분할은 $(9)$, $(8, 1)$, $(7, 2)$, $(6, 3)$, $(5, 4)$, $(6, 2, 1)$, $(5, 3, 1)$, $(4, 3, 2)$의 $8$개입니다. 두 목록에 함께 있는 것은 $(9)$와 $(5, 3, 1)$입니다.
:::

:::example[곱을 $6$차까지 비교하기]
$(-q; q)_{\infty}$를 $6$차까지 구하려면 $(1 + q)(1 + q^2) \cdots (1 + q^6)$만 펴면 됩니다. $\frac{1}{(q; q^2)_{\infty}}$를 $6$차까지 구하려면 $1 - q$, $1 - q^3$, $1 - q^5$의 역원만 곱하면 됩니다. 어느 쪽이든 $1 + q + q^2 + 2q^3 + 2q^4 + 3q^5 + 4q^6 + \cdots$이고, (3)의 처음 일곱 수와 맞습니다.
:::

:::counterexample[길이까지 지키는 전단사]
(1)은 개수만 같다는 말입니다. $n = 3$에서 모든 항이 홀수인 분할은 $(3)$과 $(1^3)$이고 길이는 $1$과 $3$입니다. 항이 서로 다른 분할은 $(3)$과 $(2, 1)$이고 길이는 $1$과 $2$입니다. 그래서 $n = 3$에서는 길이를 지키는 전단사가 없습니다.
:::

## 확인 질문

:::check[모든 항이 짝수인 $2n$의 분할은 몇 개이고, 항이 서로 다른 짝수인 $2n$의 분할은 몇 개인가?]
항을 모두 $2$로 나누면 $n$의 분할이 되고, 거꾸로 $n$의 분할의 항을 모두 두 배 하면 되돌아옵니다. 따라서 앞의 것은 $\operatorname{pt}(n)$개입니다. 이 대응은 항이 서로 다른지를 바꾸지 않으므로, 뒤의 것은 항이 서로 다른 $n$의 분할의 개수와 같습니다. $n = 3$이면 각각 $3$개와 $2$개입니다.
:::

:::check[(2)의 두 무한곱에서 $q$에 $-q$를 넣으면 어떤 등식이 되는가?]
$1 + q^k$는 $k$가 홀수이면 $1 - q^k$로 바뀌고 짝수이면 그대로입니다. $1 - q^{2i+1}$은 $1 + q^{2i+1}$로 바뀝니다. 그래서 $(q; q^2)_{\infty}\, (-q^2; q^2)_{\infty} = \frac{1}{(-q; q^2)_{\infty}}$입니다. 넣는 일이 무한곱을 지킨다는 것은 1단원의 대입 항목에서 증명했습니다.
:::
