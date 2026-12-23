---
title: 카마이클 수의 소인수
title_en: Prime Factors of Carmichael Numbers
aliases: [카마이클 수의 성질, 카마이클 수의 소인수는 셋 이상, properties of Carmichael numbers, Carmichael numbers have at least three prime factors]
kind: theorem
field: number-theory
msc: ["11A51"]
level: undergrad
summary: 카마이클 수는 홀수이고, 소인수 p 를 떼어 낸 몫을 m 이라 하면 p − 1 이 m − 1 을 나누고 p 는 m 보다 작다. 그래서 모든 소인수의 제곱이 그 수보다 작고, 서로 다른 소인수가 셋 이상이다.
requires: [carmichael-number, korselt-criterion, fermat-pseudoprime, squarefree-number, prime-number, well-ordering-principle, even-and-odd, divisibility, divisibility-is-transitive, greatest-common-divisor]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.1.1소절 Korselt's theorem, Lemma 4.1 과 그 증명 p.126, Corollary 4.2 와 그 증명, Example 4.1.2 p.129"
    checked: original
    note: "Lemma 4.1 이 (1)이고, 둘째 증명이 이 항목처럼 밑 −1 을 쓴다. Corollary 4.2 의 (a)가 (3), (b)가 (2)의 p² < n 이다. 출처는 (b)를 n = pq 인 경우의 식에서 이어 가며 증명한다. 이 항목은 소인수 p 를 떼어 낸 몫 m 에서 p − 1 | m − 1 을 먼저 보이고, (2)와 (3)을 모두 여기서 얻는다. 소인수가 둘뿐이면 모순이라는 논법은 Corollary 4.2 의 (a)와 Example 4.1.2 의 것과 같은 발상이다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/CarmichaelNumber.lean 의 odd CarmichaelNumber.lean:85, three_le_card_primeFactors CarmichaelNumber.lean:142"
    checked: original
    note: "odd 가 (1), three_le_card_primeFactors 가 (3)의 형식 증명이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
카마이클 수는 [[carmichael-number|카마이클 수]], 소인수와 제곱 인수가 없는 수는 [[squarefree-number|제곱 인수가 없는 수]]의 것이다. $n$이 카마이클 수라 하자.

1. (홀수) $n$은 홀수이다. 따라서 $n$의 소인수는 모두 $3$ 이상인 홀수이다.
2. (소인수 하나를 뗀 몫) $p$가 $n$의 소인수이고 $n = pm$이라 하자. 그러면 $p - 1 \mid m - 1$이고 $p < m$이다. 특히 $p^2 < n$이다.
3. (소인수의 개수) $n$은 서로 다른 소인수를 셋 이상 갖는다. 곧 $n$의 소인수 $p$, $q$, $r$로서 어느 둘도 같지 않은 것이 있다.
:::

:::english
Carmichael numbers are those of the entry on Carmichael numbers, and prime factors and squarefree numbers are those of the entry on squarefree numbers. Let $n$ be a Carmichael number.

1. (Odd) $n$ is odd. Hence all prime factors of $n$ are odd numbers that are at least $3$.
2. (The cofactor of a prime factor) Let $p$ be a prime factor of $n$ and let $n = pm$. Then $p - 1 \mid m - 1$ and $p < m$. In particular $p^2 < n$.
3. (The number of prime factors) $n$ has at least three distinct prime factors. That is, there are prime factors $p$, $q$, $r$ of $n$ no two of which are equal.
:::

## 직관

코르셀트의 판정법은 소인수 $p$마다 $p - 1$이 $n - 1$을 나눈다고 말합니다. $n = pm$으로 쓰면 $n - 1$은 $(p - 1)m$에 $m - 1$을 더한 것입니다. 앞의 것은 이미 $p - 1$의 배수이므로, 조건은 $p - 1$이 $m - 1$을 나눈다는 것으로 줄어듭니다. 곧 소인수 하나는 나머지 소인수들의 곱에 매여 있습니다.

나누려면 크기가 맞아야 합니다. $m - 1$은 $0$이 아니고 $p - 1$의 배수이므로 $p$는 $m$보다 클 수 없습니다. 소인수 하나가 나머지를 모두 곱한 것보다 작다는 뜻입니다. 그러니 소인수가 둘뿐일 수 없습니다. $n = pq$라면 $p < q$이면서 $q < p$여야 하기 때문입니다.

이 성질은 카마이클 수를 찾을 때 후보를 줄여 줍니다. 짝수도, 두 소수의 곱도, 큰 소인수 하나가 나머지를 압도하는 수도 후보가 아닙니다.

## 증명

:::idea
코르셀트의 판정법의 (나)를 $n - 1 = (p - 1)m + (m - 1)$에 쓴다. 소인수가 셋 이상이라는 것은 $m$이 소수라고 가정하고 (2)를 두 소인수에 각각 써서 얻는다.
:::

:::hint
$n = pm$에서 $m$이 소수 $q$라면, (2)를 $p$에 쓴 결과와 $q$에 쓴 결과는 함께 성립할 수 있을까?
:::

:::proof
[[korselt-criterion|코르셀트의 판정법]]의 (3)에 의해 $n$은 제곱 인수가 없는 수이고, $n$의 모든 소인수 $p$에 대하여 $p - 1 \mid n - 1$이다.

**(1)** $\gcd(-1, n) = 1$이므로 $n$은 밑 $-1$의 페르마 판정을 통과한다. [[fermat-pseudoprime|페르마 유사소수]]의 (3)의 (iii)에 의해 $n$은 홀수이거나 $n = 2$이고, $2$는 합성수가 아니므로 $n$은 홀수이다. 소인수 $p$가 짝수이면 $n$도 짝수이므로 $p$는 홀수이고, $p \ge 2$이므로 $p \ge 3$이다.

**(2)** $n$과 $p$가 자연수이므로 $m$은 자연수이다. $m = 1$이면 $n = p$가 소수가 되어 $n$이 합성수라는 것에 어긋나므로 $m \ge 2$이다. $n$에 제곱 인수가 없으므로 $p \nmid m$이고, 특히 $m \ne p$이다.
$$
\begin{aligned}
n - 1 &= pm - 1 \\
&= (p - 1)m + (m - 1)
\end{aligned}
$$
이고 $p - 1 \mid n - 1$이므로 $p - 1 \mid m - 1$이다. $m - 1 \ge 1$이므로 $p - 1 \le m - 1$, 곧 $p \le m$이고, $m \ne p$이므로 $p < m$이다. 양변에 $p > 0$을 곱하면 $p^2 < pm = n$이다.

**(3)** $n \ge 2$이므로 제곱 인수가 없는 수의 (1)의 (iii)에 의해 $n$의 소인수 $p$가 있다. $n = pm$으로 쓰면 (2)에 의해 $m > p \ge 2$이다. $m$이 소수라 하자. (2)를 소인수 $p$에 쓰면 $p < m$이고, $n = mp$에서 (2)를 소인수 $m$에 쓰면 $m < p$이다. 두 부등식은 함께 성립할 수 없으므로 $m$은 소수가 아니다.

$m \ge 2$이므로 $m$의 소인수 $q$가 있다. $m = qm'$으로 쓰면 $m'$은 자연수이고, $m$이 소수가 아니므로 $m' \ne 1$이다. 따라서 $m' \ge 2$이고 $m'$의 소인수 $r$이 있다. $pq$, $pr$, $qr$은 모두 $pqm' = n$의 약수이다. $p$, $q$, $r$ 가운데 둘이 같으면 그 소수의 제곱이 $n$을 나누게 되어 $n$에 제곱 인수가 없다는 것에 어긋난다. 따라서 $p$, $q$, $r$은 어느 둘도 같지 않다.
:::

## 예시와 반례

:::example[561의 세 소인수와 그 몫]
$561 = 3 \cdot 11 \cdot 17$은 $560 = 2 \cdot 280 = 10 \cdot 56 = 16 \cdot 35$이므로 코르셀트의 판정법에 의해 카마이클 수입니다. (2)를 확인해 봅시다. $p = 3$이면 $m = 187$이고 $2 \mid 186$입니다. $p = 11$이면 $m = 51$이고 $10 \mid 50$입니다. $p = 17$이면 $m = 33$이고 $16 \mid 32$입니다. 가장 큰 소인수에서도 $17 < 33$이고 $17^2 = 289 < 561$입니다.
:::

:::counterexample[소수의 곱 3 · 5]
소인수가 둘인 수가 왜 안 되는지 $15 = 3 \cdot 5$에서 봅시다. $p = 3$이면 $m = 5$이고 $2 \mid 4$여서 (2)의 조건이 성립합니다. 그러나 $p = 5$이면 $m = 3$이고 $4 \nmid 2$입니다. 작은 소인수 쪽은 맞출 수 있어도 큰 소인수 쪽에서 언제나 깨집니다. $15$는 카마이클 수가 아닙니다.
:::

## 확인 질문

:::check[서로 다른 소인수가 네 개인 카마이클 수가 있는가?]
있습니다. $41041 = 7 \cdot 11 \cdot 13 \cdot 41$은 서로 다른 네 소수의 곱이고, $41040 = 6 \cdot 6840 = 10 \cdot 4104 = 12 \cdot 3420 = 40 \cdot 1026$이므로 코르셀트의 판정법에 의해 카마이클 수입니다. (3)은 셋 이상이라고 말할 뿐입니다.
:::

:::check[n이 카마이클 수이고 p가 가장 큰 소인수일 때 n = 2p + 1일 수 있는가?]
없습니다. $p$는 $n$의 약수인데 $p \mid 2p + 1$이면 $p \mid 1$이 됩니다. (2)가 주는 것은 더 강합니다. $n = pm$에서 $m > p$이므로 $n$은 $p^2$보다도 큽니다.
:::
