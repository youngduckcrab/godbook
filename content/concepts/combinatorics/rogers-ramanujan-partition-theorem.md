---
title: 로저스–라마누잔의 분할 정리
title_en: The Rogers–Ramanujan Partition Theorem
aliases: ["로저스–라마누잔 항등식의 조합적 해석", "Rogers–Ramanujan partition identities", "combinatorial form of the Rogers–Ramanujan identities"]
kind: theorem
field: combinatorics
msc: ["05A17", "11P84", "05A19"]
level: undergrad
summary: "이웃한 항의 차가 2 이상인 분할의 개수가 모든 항이 5로 나누어 1이나 4가 남는 분할의 개수와 같다는 것과, 1인 항을 금지하면 나머지가 2와 3으로 바뀐다는 것을 로저스–라마누잔 항등식의 계수를 비교해 증명한다."
requires: [integer-partition, formal-power-series, summable-family-of-power-series, q-shifted-factorial, partition-generating-function, odd-and-distinct-parts, partitions-with-bounded-length, formal-infinite-product, rogers-ramanujan-identities]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.5. References, p. 274"
    checked: original
    note: "로저스–라마누잔 항등식이 법 5 로 ±1 과 합동인 항, ±2 와 합동인 항으로 된 분할을 세는 데 쓰인다고 적는다. (1)과 (2)의 오른쪽 분할이다. 이웃한 항의 차로 정한 분할은 그 자리에서 말하지 않는다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "Example 4.1, pp. 15–16"
    checked: original
    note: "(1)의 두 종류의 분할을 모두 적는다. 이웃한 항의 차가 2 이상인 n 의 분할의 개수를 n = 0 부터 15 까지 적고, 모든 항이 법 5 로 1 이나 4 와 합동인 분할의 생성함수와 같으리라는 것을 셈으로 발견하는 예이다. 예시 '$n \\le 12$인 개수의 표'에서 '(1)의 개수'라고 적은 열이 그 수열의 앞부분이다. 반례 '차의 하한을 $3$으로 올리기'도 낮은 n 부터 비교해 쓸 수 있는 항을 정하는 같은 방법이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 항 $\lambda_i$, 길이 $\ell(\lambda)$, $n$의 분할은 [[integer-partition|수의 분할과 합성열]]의 것이다. 분할 $\lambda$의 이웃한 두 항의 차가 모두 $2$ 이상이라는 것은 $1 \le i < \ell(\lambda)$인 모든 $i$에서 $\lambda_i - \lambda_{i+1} \ge 2$라는 것이다. 길이가 $0$이나 $1$인 분할은 언제나 이 조건을 만족한다. $n$이 $0$ 이상인 정수일 때 다음이 성립한다.

1. (첫째 정리) 이웃한 두 항의 차가 모두 $2$ 이상인 $n$의 분할의 개수는, 모든 항이 $5$로 나누어 $1$이나 $4$가 남는 $n$의 분할의 개수와 같다.
2. (둘째 정리) 이웃한 두 항의 차가 모두 $2$ 이상이고 $1$인 항이 없는 $n$의 분할의 개수는, 모든 항이 $5$로 나누어 $2$나 $3$이 남는 $n$의 분할의 개수와 같다.
3. (생성함수) (1)의 수를 $n$차 계수로 갖는 [[formal-power-series|형식적 멱급수환]] $\mathbb{Z}[[{q}]]$의 원소는 $\frac{1}{(q; q^5)_{\infty} (q^4; q^5)_{\infty}}$이고, (2)의 수를 $n$차 계수로 갖는 것은 $\frac{1}{(q^2; q^5)_{\infty} (q^3; q^5)_{\infty}}$이다. $(q^r; q^5)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고 $\frac{1}{f}$는 가역인 $f$의 역원이다.
:::

:::english
Partitions $\lambda$ of numbers, the parts $\lambda_i$, the length $\ell(\lambda)$, and partitions of $n$ are as in the entry on integer partitions. To say that all differences between two neighbouring parts of a partition $\lambda$ are at least $2$ means that $\lambda_i - \lambda_{i+1} \ge 2$ for all $i$ with $1 \le i < \ell(\lambda)$. Partitions of length $0$ or $1$ always satisfy this condition. For an integer $n \ge 0$ the following hold.

1. (The first theorem) The number of partitions of $n$ in which all differences between two neighbouring parts are at least $2$ is equal to the number of partitions of $n$ in which every part leaves remainder $1$ or $4$ on division by $5$.
2. (The second theorem) The number of partitions of $n$ in which all differences between two neighbouring parts are at least $2$ and no part is $1$ is equal to the number of partitions of $n$ in which every part leaves remainder $2$ or $3$ on division by $5$.
3. (Generating functions) The element of the ring $\mathbb{Z}[[{q}]]$ of formal power series whose coefficient of degree $n$ is the number in (1) is $\frac{1}{(q; q^5)_{\infty} (q^4; q^5)_{\infty}}$, and the one whose coefficient of degree $n$ is the number in (2) is $\frac{1}{(q^2; q^5)_{\infty} (q^3; q^5)_{\infty}}$. Here $(q^r; q^5)_{\infty}$ is as in the entry on the $q$-Pochhammer symbol, and $\frac{1}{f}$ is the inverse of a unit $f$.
:::

## 직관

두 조건은 겉보기에 아무 관계가 없습니다. 하나는 항들이 서로 얼마나 떨어져 있는지에 관한 것이고, 다른 하나는 항 하나하나의 나머지에 관한 것입니다. 이 정리는 그런데도 개수가 언제나 같다고 말합니다.

비슷한 일은 앞에서도 있었습니다. 항이 서로 다른 분할, 곧 이웃한 차가 $1$ 이상인 분할의 개수는 모든 항이 홀수인 분할의 개수와 같습니다([[odd-and-distinct-parts|홀수 항의 분할과 서로 다른 항의 분할]]). 차의 하한을 $1$에서 $2$로 올리면 홀수라는 조건이 $5$로 나눈 나머지의 조건으로 바뀌는 것입니다.

[[rogers-ramanujan-identities|로저스–라마누잔 항등식]]의 양쪽을 분할로 읽으면 이 정리가 됩니다. $k^2 = 1 + 3 + \cdots + (2k-1)$이므로 $\frac{q^{k^2}}{(q; q)_k}$는 이웃한 차가 $2$ 이상이고 길이가 $k$인 분할을 셉니다. 가장 작은 그런 분할 $(2k-1, \dots, 3, 1)$에 길이가 $k$ 이하인 분할을 더한다고 보면 됩니다. $k^2 + k = 2 + 4 + \cdots + 2k$는 $1$인 항이 없을 때의 가장 작은 크기입니다.

아래의 증명은 두 생성함수가 같다는 데에서 개수가 같다는 것을 얻습니다. 한쪽의 분할을 다른 쪽의 분할로 바꾸는 규칙을 주는 것은 아닙니다.

## 증명

:::idea
길이가 $k$인 것의 생성함수를 $k$에 걸쳐 더하면 로저스–라마누잔 항등식의 왼쪽이고, 오른쪽은 항을 고르는 집합이 정해진 분할의 생성함수이다.
:::

:::hint
길이가 $k$인 분할의 생성함수는 [[partitions-with-bounded-length|길이를 제한한 분할]]의 (4)에 있다.
:::

:::proof
**차의 조건.** $n \ge 0$을 고정한다. 이웃한 차가 모두 $2$ 이상인 $n$의 분할의 개수는, 그런 분할 가운데 길이가 $k$인 것의 개수를 $0 \le k \le n$에 걸쳐 더한 것이다($n$의 분할의 길이는 $n$ 이하이다). 길이를 제한한 분할의 (4)의 (ii)에 의해 길이가 $k$인 것의 개수는 $\frac{q^{k^2}}{(q; q)_k}$의 $n$차 계수이고, $k > n$이면 이 계수는 $0$이다. 그러므로 이 개수는 $\sum_{k \ge 0} \frac{q^{k^2}}{(q; q)_k}$의 $n$차 계수이다([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (1)). 같은 항목의 (4)의 (iii)을 쓰면, $1$인 항이 없다는 조건을 더한 분할의 개수는 $\sum_{k \ge 0} \frac{q^{k^2+k}}{(q; q)_k}$의 $n$차 계수이다.

**나머지의 조건.** $A$를 $5$로 나누어 $1$이나 $4$가 남는 자연수 전체의 집합이라 하자. [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (i)에 의해 모든 항이 $A$에 속하는 $n$의 분할의 개수를 $n$차 계수로 갖는 형식적 멱급수는 $\prod_{i \in A} (1 - q^i)^{-1}$이다. $A$의 원소는 $i \ge 0$인 정수에 대한 $5i + 1$과 $5i + 4$이고 이들은 서로 다르므로, [[formal-infinite-product|형식적 무한곱]]의 (4)와 (6)에 의해 이 곱은 $\frac{1}{(q; q^5)_{\infty} (q^4; q^5)_{\infty}}$이다. 나머지가 $2$나 $3$인 자연수에서도 같은 까닭으로 $\frac{1}{(q^2; q^5)_{\infty} (q^3; q^5)_{\infty}}$이다.

로저스–라마누잔 항등식의 (3)을 $R = \mathbb{Z}$에 쓰면 두 급수는 각각 이 두 역원과 같다. 이것이 (3)이고, $n$차 계수를 비교하면 (1)과 (2)이다.
:::

## 예시와 반례

:::example[$n = 9$인 경우]
이웃한 차가 $2$ 이상인 $9$의 분할은 $(9)$, $(8, 1)$, $(7, 2)$, $(6, 3)$, $(5, 3, 1)$의 $5$개입니다. $5$로 나누어 $1$이나 $4$가 남는 항, 곧 $1, 4, 6, 9$만 쓰는 $9$의 분할은 $(9)$, $(6, 1, 1, 1)$, $(4, 4, 1)$, $(4, 1^5)$, $(1^9)$의 $5$개입니다. 여기서 $1^5$은 $1$이 다섯 번 나온다는 뜻입니다.

앞의 다섯 가운데 $1$인 항이 없는 것은 $(9)$, $(7, 2)$, $(6, 3)$의 $3$개이고, 항이 $2, 3, 7, 8$ 가운데 있는 $9$의 분할은 $(7, 2)$, $(3, 3, 3)$, $(3, 2, 2, 2)$의 $3$개입니다.
:::

:::example[$n \le 12$인 개수의 표]
(1)과 (2)의 개수는 다음과 같습니다.

| $n$ | (1)의 개수 | (2)의 개수 |
|---|---|---|
| $0$ | $1$ | $1$ |
| $1$ | $1$ | $0$ |
| $2$ | $1$ | $1$ |
| $3$ | $1$ | $1$ |
| $4$ | $2$ | $1$ |
| $5$ | $2$ | $1$ |
| $6$ | $3$ | $2$ |
| $7$ | $3$ | $2$ |
| $8$ | $4$ | $3$ |
| $9$ | $5$ | $3$ |
| $10$ | $6$ | $4$ |
| $11$ | $7$ | $4$ |
| $12$ | $9$ | $6$ |
:::

:::counterexample[길이까지 맞추기]
(1)의 두 종류의 분할은 $n$마다 개수가 같지만 길이마다 개수가 같은 것은 아닙니다. $n = 2$이면 차의 조건을 만족하는 것은 길이가 $1$인 $(2)$이고, 나머지의 조건을 만족하는 것은 길이가 $2$인 $(1, 1)$입니다. 그러므로 길이를 그대로 두는 전단사로 (1)을 증명할 수는 없습니다.
:::

:::counterexample[차의 하한을 $3$으로 올리기]
이웃한 차가 $3$ 이상인 분할의 개수는, 항을 고르는 집합 하나로 정한 분할의 개수로 쓸 수 없습니다. 이웃한 차가 $3$ 이상인 $n$의 분할의 개수는 $n = 0, 1, \dots, 10$에서 $1, 1, 1, 1, 1, 2, 2, 3, 3, 4, 4$입니다. 어떤 자연수의 집합 $A$가 있어 이 수가 언제나 모든 항이 $A$에 속하는 분할의 개수와 같다고 합시다. 낮은 $n$부터 비교하면 $9$ 이하에서 $A$의 원소는 $1, 5, 7, 9$입니다. 그런데 이 네 수만 써도 $10$의 분할은 $(9, 1)$, $(7, 1^3)$, $(5, 5)$, $(5, 1^5)$, $(1^{10})$의 $5$개로 이미 $4$보다 많습니다. 그런 $A$는 없습니다.
:::

## 확인 질문

:::check[$n = 0$과 $n = 1$에서 (2)를 확인하라.]
$n = 0$이면 빈 분할이 네 조건을 모두 만족하므로 양쪽이 $1$입니다. $n = 1$이면 분할은 $(1)$뿐인데, $1$인 항이 있으므로 왼쪽은 $0$이고 $1$을 $5$로 나눈 나머지가 $1$이므로 오른쪽도 $0$입니다.
:::

:::check[이웃한 차가 $2$ 이상이고 $1$인 항이 있는 $9$의 분할은 몇 개이고, 두 정리로는 어떻게 세는가?]
$(8, 1)$과 $(5, 3, 1)$의 $2$개입니다. (1)의 개수에서 (2)의 개수를 뺀 $5 - 3 = 2$이기도 합니다.
:::
