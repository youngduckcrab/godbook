---
title: 자기켤레 분할의 개수
title_en: The Number of Self-Conjugate Partitions
aliases: ["자기켤레 분할의 생성함수", "서로 다른 홀수 항의 분할", "self-conjugate partitions", "partitions into distinct odd parts", "parity of the partition function"]
kind: proposition
field: combinatorics
msc: ["05A17", "05A15", "11P83"]
level: undergrad
summary: "자기켤레인 n 의 분할의 개수가 짝수 항의 개수로 부호를 붙여 n 의 분할을 센 수와 같다는 것을 증명한다. 생성함수를 곱과 급수로 쓰고, n 의 분할의 개수와 홀짝이 같다는 것을 얻는다."
requires: [injective-surjective-bijective, number-of-elements-is-unique, prime-power-divisors, even-and-odd, congruence-modulo-n, integer-partition, young-diagram, split-classes-and-self-conjugate-partitions, partitions-and-cycle-types, formal-power-series, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, q-shifted-factorial, partition-generating-function, partitions-with-bounded-length, durfee-square-identity]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "Exercise A.3.1.7, p. 549"
    checked: original
    note: "(3)에서 짝수인 항의 개수로 부호를 붙인 합이 서로 다른 홀수 항의 분할의 개수와 같다는 부분이 이 연습문제의 진술이다. 출처는 짝수인 항이 짝수 개인 분할의 개수에서 홀수 개인 분할의 개수를 뺀 꼴로 쓴다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "Exercises 3.3, 2, 7, p. 62"
    checked: original
    note: "연습 2 가 서로 다른 홀수 항의 분할의 생성함수와 20 의 그런 분할의 개수를 구하는 문제이고, 연습 7 이 자기켤레 분할의 개수와 서로 다른 홀수 항의 분할의 개수가 같음을 보이는 문제이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.8. Skewing and Lam's proof of the skew Pieri rule, Exercise 2.8.6 (a), p. 79"
    checked: original
    note: "길이 k 인 n 의 분할의 개수에 (−1)ᵏ 을 곱해 더한 것이 자기켤레인 n 의 분할의 개수의 (−1)ⁿ 배라는 진술이다. 반례 '항의 개수로 부호를 붙인 합'의 끝에 적은 두 부호의 관계로 (3)과 같은 말이 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수의 분할 $\lambda$, 길이 $\ell(\lambda)$, 크기 $|\lambda|$는 [[integer-partition|수의 분할과 합성열]]의 것이고, 켤레 분할 $\lambda'$과 자기켤레($\lambda' = \lambda$)는 [[young-diagram|영 그림과 켤레 분할]]의 것이다. $\mathbb{Z}[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]], $(x; Q)_k$와 $(a; q^m)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, 무한합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이다. $\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수와 생성함수]]의 것이고, 거듭제곱 $(-1)^k$($k \ge 0$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다.

$0$ 이상인 정수 $n$에 대하여 자기켤레인 $n$의 분할의 개수를 $s(n)$으로 쓴다. 분할 $\lambda$의 항 가운데 [[even-and-odd|짝수]]인 것의 개수를 $e(\lambda)$로 쓴다. 두 기호는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다.

1. (서로 다른 홀수 항) $0$ 이상인 모든 정수 $n$에서 $s(n)$은 항이 서로 다른 홀수인 $n$의 분할의 개수와 같고
   $$
   \sum_{n \ge 0} s(n) q^n = (-q; q^2)_{\infty}
   $$
   이다.
2. (급수 꼴) 다음이 성립한다. $k$번째 항은 [[durfee-square-identity|더피 정사각형]]의 한 변이 $k$인 자기켤레 분할 위의 $q^{|\lambda|}$의 합이다.
   $$
   \sum_{n \ge 0} s(n) q^n = \sum_{k \ge 0} \frac{q^{k^2}}{(q^2; q^2)_k}
   $$
3. (부호를 붙인 개수) $0$ 이상인 모든 정수 $n$에서, $n$의 분할 $\lambda$ 전체 위의 합에 대하여
   $$
   \sum_{|\lambda| = n} (-1)^{e(\lambda)} = s(n)
   $$
   이다. 곧 짝수인 항이 짝수 개인 $n$의 분할의 개수에서 짝수인 항이 홀수 개인 $n$의 분할의 개수를 빼면 $s(n)$이다.
4. (홀짝) $0$ 이상인 모든 정수 $n$에서 $\operatorname{pt}(n) \equiv s(n) \pmod 2$이고, 짝수인 항이 짝수 개인 $n$의 분할은 $\frac{\operatorname{pt}(n) + s(n)}{2}$개이다.
5. (켤레류의 개수와의 관계) $n \ge 2$이면 짝수인 항이 짝수 개인 $n$의 분할의 개수와 홀수 개인 $n$의 분할의 개수는 각각 [[split-classes-and-self-conjugate-partitions|갈라지는 켤레류와 자기켤레 분할]]의 (5)의 $p_0$과 $p_1$이고, $s(n)$은 그 항목의 $s$이다. 따라서 (3)은 그 등식 $p_0 - p_1 = s$와 같은 말이다.
6. (작은 값) $n = 0, 1, \dots, 12$에서 $s(n)$은 차례로 $1$, $1$, $0$, $1$, $1$, $1$, $1$, $1$, $2$, $2$, $2$, $2$, $3$이다.
:::

:::english
Partitions $\lambda$ of numbers, the length $\ell(\lambda)$, and the size $|\lambda|$ are as in the entry on integer partitions, and the conjugate partition $\lambda'$ and self-conjugate partitions ($\lambda' = \lambda$) are as in the entry on Young diagrams. $\mathbb{Z}[[{q}]]$ is the ring of formal power series with the indeterminate written $q$, $(x; Q)_k$ and $(a; q^m)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol, and infinite sums are sums of summable families of power series. $\operatorname{pt}(n)$ is as in the entry on the number of partitions and its generating function, and the powers $(-1)^k$ for $k \ge 0$ are as in the entry on prime power divisors. $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$.

For an integer $n \ge 0$ we write $s(n)$ for the number of self-conjugate partitions of $n$. We write $e(\lambda)$ for the number of even parts of a partition $\lambda$. Both symbols are names used only within this entry.

The following hold.

1. (Distinct odd parts) For every integer $n \ge 0$, $s(n)$ equals the number of partitions of $n$ whose parts are distinct odd numbers, and
   $$
   \sum_{n \ge 0} s(n) q^n = (-q; q^2)_{\infty}.
   $$
2. (Series form) The following holds. The $k$-th term is the sum of $q^{|\lambda|}$ over the self-conjugate partitions whose Durfee square has side $k$.
   $$
   \sum_{n \ge 0} s(n) q^n = \sum_{k \ge 0} \frac{q^{k^2}}{(q^2; q^2)_k}
   $$
3. (Signed count) For every integer $n \ge 0$, for the sum over all partitions $\lambda$ of $n$ we have
   $$
   \sum_{|\lambda| = n} (-1)^{e(\lambda)} = s(n).
   $$
   That is, the number of partitions of $n$ with an even number of even parts minus the number of partitions of $n$ with an odd number of even parts is $s(n)$.
4. (Parity) For every integer $n \ge 0$ we have $\operatorname{pt}(n) \equiv s(n) \pmod 2$, and there are $\frac{\operatorname{pt}(n) + s(n)}{2}$ partitions of $n$ with an even number of even parts.
5. (Relation to numbers of conjugacy classes) If $n \ge 2$, then the numbers of partitions of $n$ with an even number and with an odd number of even parts are the numbers $p_0$ and $p_1$ in (5) of the entry on split classes and self-conjugate partitions, and $s(n)$ is the $s$ of that entry. Hence (3) says the same as the equality $p_0 - p_1 = s$ there.
6. (Small values) For $n = 0, 1, \dots, 12$ the values of $s(n)$ are $1$, $1$, $0$, $1$, $1$, $1$, $1$, $1$, $2$, $2$, $2$, $2$, $3$ in this order.
:::

## 직관

자기켤레 분할의 영 그림은 대각선에 대해 대칭입니다. 대칭인 그림을 자르는 방법이 두 가지 있습니다.

첫째는 대각선의 칸마다 꺾인 띠를 벗기는 것입니다. 첫 행과 첫 열을 합친 띠는 대각선의 칸 하나와 양쪽의 같은 수의 칸으로 되어 있으므로 칸의 개수가 홀수입니다. 벗기고 나면 다시 대칭인 그림이 남고, 다음 띠는 더 짧습니다. 그래서 서로 다른 홀수가 차례로 나옵니다. 이것이 (1)입니다.

둘째는 더피 정사각형을 떼어 내는 것입니다. 대칭이므로 아래 조각은 오른쪽 조각을 뒤집은 것이고, 오른쪽 조각 하나만 고르면 됩니다. 두 조각의 크기가 같으므로 크기는 $k^2$에 짝수를 더한 것입니다. 이것이 (2)입니다. 같은 분할을 두 번 센 것이므로 곱과 급수가 같습니다.

(4)의 홀짝은 그림으로도 보입니다. 자기켤레가 아닌 분할은 $\lambda$와 $\lambda'$이 둘씩 짝을 이루므로, 분할의 개수에서 자기켤레인 것의 개수를 빼면 짝수입니다. (3)은 이보다 자세해서, 짝수인 항의 개수로 부호를 붙이면 남는 것이 정확히 자기켤레 분할의 개수라고 말합니다.

## 증명

:::idea
(1)은 대각선 훅 길이의 전단사에서, (2)는 더피 정사각형으로 나누기에서 나온다. (3)은 짝수인 항마다 $-1$을 곱한 분할의 생성함수를 무한곱으로 쓰고 약분한다.
:::

:::hint
(2)에서 $\lambda$가 $(k, \alpha, \beta)$에 대응하면 $\lambda'$은 $(k, \beta', \alpha')$에 대응한다.
:::

:::hint
(3)은 $(-q; q)_{\infty}$를 홀수 번호와 짝수 번호로 묶고 $(-q; q)_{\infty}\, (q; q^2)_{\infty} = 1$을 쓴다.
:::

:::proof
**1의 증명.** $n = 0$이면 빈 분할은 자기켤레이고, 항이 서로 다른 홀수인 $0$의 분할도 빈 분할 하나이므로 두 수는 $1$이다. $n \ge 1$이면 [[split-classes-and-self-conjugate-partitions|갈라지는 켤레류와 자기켤레 분할]]의 (3)의 [[injective-surjective-bijective|전단사]]에 의해 같다([[number-of-elements-is-unique|원소의 개수의 유일성]]). [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (iii)에서 $A$를 홀수인 자연수 전체로 두면 생성함수는 $\prod_{k \in A} (1 + q^k)$이고, $k = 2i + 1$로 첨자를 바꾸면([[formal-infinite-product|형식적 무한곱]]의 (3)의 (i))
$$
\prod_{i \ge 0} (1 + q \cdot q^{2i}) = (-q; q^2)_{\infty}
$$
이다.

**2의 증명.** [[durfee-square-identity|더피 정사각형]]의 (2)에서 $\lambda$에 $(k, \alpha, \beta)$가 대응하면 $\lambda'$에는 $(k, \beta', \alpha')$이 대응한다. 대응이 단사이므로 $\lambda = \lambda'$인 것은 정확히 $\alpha = \beta'$이고 $\beta = \alpha'$일 때이고, 켤레를 두 번 취하면 자신이므로([[young-diagram|영 그림과 켤레 분할]]의 (3)의 (ii)) 정확히 $\beta = \alpha'$일 때이다. $\alpha$의 길이가 $k$ 이하이면 $\alpha'$의 모든 항은 $\alpha'_1 = \ell(\alpha) \le k$ 이하이다. 따라서 한 변이 $k$인 자기켤레 분할 $\lambda$에 $\alpha$를 대응시키는 것은 길이가 $k$ 이하인 분할 전체로 가는 전단사이고, $|\alpha'| = |\alpha|$이므로 $|\lambda| = k^2 + 2|\alpha|$이다.

길이가 $k$ 이하인 분할 전체의 집합을 $\mathcal{L}$이라 하면 [[partitions-with-bounded-length|길이를 제한한 분할]]의 (1)에 의해 $\sum_{\alpha \in \mathcal{L}} q^{|\alpha|} = \frac{1}{(q; q)_k}$이다. $q$에 $q^2$을 넣으면 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (1)과 (2)의 (ii), (iv)에 의해
$$
\sum_{\alpha \in \mathcal{L}} q^{2|\alpha|} = \frac{1}{(q^2; q^2)_k}
$$
이다. 따라서 한 변이 $k$인 자기켤레 분할 위의 $q^{|\lambda|}$의 합은 $\frac{q^{k^2}}{(q^2; q^2)_k}$이다. 자기켤레 분할 전체 위의 $q^{|\lambda|}$의 합은 왼쪽의 멱급수이고, 이것을 한 변의 값으로 묶으면([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (4)) 주장을 얻는다.

**3의 증명.** [[partition-generating-function|분할의 개수와 생성함수]]의 (1)에서 $R = \mathbb{Z}$이고, $k$가 홀수이면 모든 $m \ge 1$에서 $c_{k,m} = 1$, $k$가 짝수이면 $c_{k,m} = (-1)^m$으로 둔다. $e(\lambda)$는 짝수인 $k$ 위의 $m_k(\lambda)$의 합이므로 $c(\lambda) = (-1)^{e(\lambda)}$이다. $k$가 홀수인 인수는 $(1 - q^k)^{-1}$, 짝수인 인수는 $(1 + q^k)^{-1}$이다([[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)). 홀수 번호와 짝수 번호로 묶고 역원을 밖으로 내면([[formal-infinite-product|형식적 무한곱]]의 (4), (6))
$$
\begin{aligned}
&\sum_{\lambda} (-1)^{e(\lambda)} q^{|\lambda|} \\
&\quad = \frac{1}{(q; q^2)_{\infty}\, (-q^2; q^2)_{\infty}}
\end{aligned}
$$
이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (5)에 의해 $\frac{1}{(q; q^2)_{\infty}} = (-q; q)_{\infty}$이고, 같은 항목의 (4)에서 $a = -q$, $m = 1$, $k = 2$로 두면 $(-q; q)_{\infty} = (-q; q^2)_{\infty}\, (-q^2; q^2)_{\infty}$이다. $(-q^2; q^2)_{\infty}$는 가역이므로(같은 항목의 (3)) 오른쪽은 $(-q; q^2)_{\infty}$이고, (1)에 의해 이것은 $\sum_{n \ge 0} s(n) q^n$이다. $n$차 계수를 비교하면 주장을 얻는다. 둘째 문장은 $(-1)^{e(\lambda)}$이 $e(\lambda)$가 짝수이면 $1$, 홀수이면 $-1$이기 때문이다.

**4의 증명.** 짝수인 항이 짝수 개인 $n$의 분할의 개수를 $p_+$, 홀수 개인 것의 개수를 $p_-$라 하자. $p_+ + p_- = \operatorname{pt}(n)$이고 (3)에 의해 $p_+ - p_- = s(n)$이다. 빼면 $\operatorname{pt}(n) - s(n) = 2p_-$이므로 [[congruence-modulo-n|합동]]이 성립하고, 더하면 $\operatorname{pt}(n) + s(n) = 2p_+$이다.

**5의 증명.** $n \ge 2$라 하자. [[partitions-and-cycle-types|순환형의 분할]]의 (3)에 의해 $S_n$의 켤레류와 $n$의 분할은 순환형의 분할로 하나씩 대응하고, 같은 항목의 (4)에 의해 짝치환의 켤레류는 정확히 $e(\lambda)$가 짝수인 $\lambda$에 대응한다. 따라서 $p_0$은 $e(\lambda)$가 짝수인 $n$의 분할의 개수, $p_1$은 홀수인 것의 개수이다. $s$는 자기켤레인 $n$의 분할의 개수로 정한 수이므로 $s(n)$이다.

**6의 증명.** (1)에 의해 항이 서로 다른 홀수인 분할을 센다. 홀수를 짝수 개 더하면 짝수, 홀수 개 더하면 홀수이므로 항의 개수와 $n$은 홀짝이 같다. 항이 $4$개 이상이면 크기가 $1 + 3 + 5 + 7 = 16$ 이상이므로 $n \le 12$에서는 항이 $3$개 이하이다.

- $n = 0$이면 빈 분할 하나이고, $n$이 홀수이면 항이 하나인 것은 $(n)$ 하나이다.
- 항이 셋인 것은 $n = 9$에서 $(5, 3, 1)$, $n = 11$에서 $(7, 3, 1)$이고, $n \le 7$인 홀수에서는 없다.
- $n$이 양의 짝수이면 항이 둘이다. $n = 2$에서는 없고, $n = 4$에서 $(3, 1)$, $n = 6$에서 $(5, 1)$, $n = 8$에서 $(7, 1)$, $(5, 3)$, $n = 10$에서 $(9, 1)$, $(7, 3)$, $n = 12$에서 $(11, 1)$, $(9, 3)$, $(7, 5)$이다.

세면 진술의 수를 얻는다.
:::

## 예시와 반례

:::example[$8$의 자기켤레 분할]
항이 서로 다른 홀수인 $8$의 분할은 $(7, 1)$과 $(5, 3)$입니다. 꺾인 띠로 되돌리면 자기켤레 분할은 $(4, 2, 1^2)$와 $(3^2, 2)$입니다. 더피 정사각형의 한 변은 둘 다 $2$이고, 오른쪽 조각은 $(4, 2, 1^2)$에서 $(2)$, $(3^2, 2)$에서 $(1, 1)$입니다. (2)의 급수에서 $k = 2$인 항 $\frac{q^4}{(1 - q^2)(1 - q^4)}$의 $8$차 계수가 $2$이고, $k = 1$인 항 $\frac{q}{1 - q^2}$에는 짝수 차수가 없습니다.
:::

:::example[$n = 4$에서 부호를 붙여 세기]
$4$의 분할 $(4)$, $(3, 1)$, $(2^2)$, $(2, 1^2)$, $(1^4)$의 짝수인 항은 차례로 $1, 0, 2, 1, 0$개입니다. 부호를 붙여 더하면 $-1 + 1 + 1 - 1 + 1 = 1 = s(4)$이고, 짝수인 항이 짝수 개인 것은 $3 = \frac{5 + 1}{2}$개입니다. 자기켤레인 것은 $(2^2)$ 하나입니다.
:::

:::counterexample[항의 개수로 부호를 붙인 합]
부호를 $(-1)^{e(\lambda)}$ 대신 $(-1)^{\ell(\lambda)}$로 바꾸면 (3)의 값이 나오지 않을 수 있습니다. $n = 3$에서 $(3)$, $(2, 1)$, $(1^3)$의 길이는 $1, 2, 3$이므로 합은 $-1 + 1 - 1 = -1$이지만 $s(3) = 1$입니다. $|\lambda|$와 홀수인 항의 개수는 홀짝이 같으므로 두 부호는 $(-1)^{\ell(\lambda)} = (-1)^{n} (-1)^{e(\lambda)}$로 이어지고, $n$이 홀수일 때 어긋납니다.
:::

## 확인 질문

:::check[$n = 2$에서 (3)과 (4)는 무엇을 말하는가?]
$2$의 분할은 $(2)$와 $(1^2)$이고 서로 켤레이므로 $s(2) = 0$입니다. 짝수인 항은 $1$개와 $0$개이므로 부호를 붙인 합은 $-1 + 1 = 0$이고, $\operatorname{pt}(2) = 2$는 짝수입니다.
:::

:::check[$\operatorname{pt}(10) = 42$를 알 때 짝수인 항이 홀수 개인 $10$의 분할은 몇 개인가?]
$s(10) = 2$이므로 $\frac{42 - 2}{2} = 20$개입니다. 짝수인 항이 짝수 개인 것은 $22$개입니다.
:::
