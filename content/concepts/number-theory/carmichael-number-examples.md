---
title: 카마이클 수 561과 그 밖의 예
title_en: The Carmichael Number 561 and Other Examples
aliases: ["561", "1105", "1729", 가장 작은 카마이클 수, smallest Carmichael number]
kind: proposition
field: number-theory
msc: ["11A51"]
level: undergrad
summary: 561, 1105, 1729 는 카마이클 수이고 561 이 가장 작다. 자연수 k 에서 6k + 1, 12k + 1, 18k + 1 이 모두 소수이면 세 수의 곱은 카마이클 수이다. 561 은 서로소가 아닌 밑 3 의 페르마 판정은 통과하지 못한다.
requires: [carmichael-number, korselt-criterion, properties-of-carmichael-numbers, fermat-pseudoprime, squarefree-number, quadratic-residue, prime-number, well-ordering-principle, even-and-odd, divisibility, divisibility-is-transitive, euclids-lemma, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, fermats-little-theorem]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.1절 Carmichael numbers, Example 4.1.1 p.125; 4.5절 Solovay-Strassen primality testing, Example 4.5.1 p.138"
    checked: original
    note: "출처는 561 이 카마이클 수라고 하고 2^{560} ≡ 1, 3^{560} ≡ 375, 3^{561} ≡ 3 (mod 561) 을 적는다. (4)가 밑 3 의 두 식이다. Example 4.5.1 의 (b)도 밑 2 에서 561 을 본다. 출처는 값만 적고, 이 항목은 소인수마다 확인한다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/CarmichaelNumber.lean 의 isCarmichael_561 CarmichaelNumber.lean:426, isCarmichael_1105 CarmichaelNumber.lean:429, isLeast_isCarmichael_561 CarmichaelNumber.lean:431–432"
    checked: original
    note: "출처는 561 과 1105 가 카마이클 수라는 것과 561 이 가장 작은 카마이클 수라는 것을 형식 증명한다. 마지막 것은 작은 수를 모두 계산해 보는 증명이다(decide +kernel). (2)의 (ii)는 소인수의 조건을 풀어서 보인다."
  - ref: stein-elementary-number-theory
    loc: "2.4절 Primality Testing p.37"
    checked: original
    note: "p.37 이 첫 카마이클 수가 561 이라고 증명 없이 적는다. (2)의 (ii)와 같다."
  - ref: judson-abstract-algebra
    loc: "7장 Introduction to Cryptography, 추가 연습문제 Primality Testing 의 4 p.89"
    checked: original
    note: "첫 카마이클 수가 561 = 3·11·17 이라고 증명 없이 적는다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "2.6.3절 Application: Fermat's Little Theorem, 끝의 문단과 Exercise 2.6.1 p.61"
    checked: original
    note: "출처는 가장 작은 카마이클 수가 561 이라고 증명 없이 적고, Exercise 2.6.1 에서 모든 정수 a 가 a^{561} ≡ a (mod 561) 임을 561 = 3·11·17 로 보이라고 한다. (1)의 561 과 (2)의 (ii)에 해당한다."
  - ref: planetmath-dynamical-systems
    loc: "Zeisel number, 11A25-ZeiselNumber.tex:44; table of pseudoprimes below 2000 in bases 2 to 16, 11A51-TableOfPseudoprimesBelow2000InBases2To16.tex:45–62"
    checked: original
    note: "첫 문서는 (6n + 1)(12n + 1)(18n + 1) 꼴의 카마이클 수를 증명 없이 언급하고, 1729 를 Zeisel number 의 예에 든다. (3)의 식과 (1)의 1729 이다. 표의 밑 3 의 줄에는 1105 와 1729 가 있고 561 이 없다. 뒤의 것이 (4)의 마지막 문장이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
카마이클 수는 [[carmichael-number|카마이클 수]], 소인수는 [[squarefree-number|제곱 인수가 없는 수]], 페르마 판정은 [[fermat-pseudoprime|페르마 유사소수]]의 것이다.

1. (세 예) $561 = 3 \cdot 11 \cdot 17$, $1105 = 5 \cdot 13 \cdot 17$, $1729 = 7 \cdot 13 \cdot 19$는 카마이클 수이다.
2. (가장 작은 카마이클 수)
   - (i) $3 < q < r$인 소수 $q$, $r$에 대하여 $3qr$이 카마이클 수인 것은 정확히 $q = 11$이고 $r = 17$일 때이다.
   - (ii) 모든 카마이클 수는 $561$ 이상이다.
3. (식으로 주는 예) $k$가 자연수이고 $6k + 1$, $12k + 1$, $18k + 1$이 모두 소수이면 $(6k + 1)(12k + 1)(18k + 1)$은 카마이클 수이다.
4. (서로소가 아닌 밑) $3^{560} \equiv 375 \pmod{561}$이고 $3^{561} \equiv 3 \pmod{561}$이다. 특히 $561$은 밑 $3$의 페르마 판정을 통과하지 못한다.
:::

:::english
Carmichael numbers are those of the entry on Carmichael numbers, prime factors are those of the entry on squarefree numbers, and the Fermat test is that of the entry on Fermat pseudoprimes.

1. (Three examples) The numbers $561 = 3 \cdot 11 \cdot 17$, $1105 = 5 \cdot 13 \cdot 17$ and $1729 = 7 \cdot 13 \cdot 19$ are Carmichael numbers.
2. (The smallest Carmichael number)
   - (i) For primes $q$, $r$ with $3 < q < r$, the number $3qr$ is a Carmichael number exactly when $q = 11$ and $r = 17$.
   - (ii) Every Carmichael number is at least $561$.
3. (Examples given by a formula) If $k$ is a natural number and $6k + 1$, $12k + 1$, $18k + 1$ are all prime, then $(6k + 1)(12k + 1)(18k + 1)$ is a Carmichael number.
4. (A base that is not coprime) $3^{560} \equiv 375 \pmod{561}$ and $3^{561} \equiv 3 \pmod{561}$. In particular, $561$ does not pass the Fermat test to base $3$.
:::

## 직관

코르셀트의 판정법이 있으면 카마이클 수를 확인하는 일은 짧은 나눗셈입니다. $561$에서는 $2$, $10$, $16$이 $560$을 나누는지 보면 끝납니다.

가장 작은 것이 $561$이라는 것도 수를 하나씩 검사하지 않고 알 수 있습니다. 카마이클 수에는 홀수인 소인수가 셋 이상 있습니다. 소인수가 셋이면 가장 작은 소인수를 정했을 때 나머지 둘은 서로를 묶습니다. $3qr$에서는 $r - 1$이 $3q - 1$을 나누어야 하는데 $r$이 $q$보다 크므로 몫이 $1$이나 $2$밖에 될 수 없습니다. 몫이 정해지면 $q$도 정해집니다. 소인수가 넷 이상이면 $3 \cdot 5 \cdot 7 \cdot 11 = 1155$부터 시작하므로 이미 $561$을 넘습니다.

(3)의 식은 $1729 = 7 \cdot 13 \cdot 19$를 본뜬 것입니다. $7 - 1$, $13 - 1$, $19 - 1$의 비가 $1 : 2 : 3$입니다. 비를 그대로 두고 $6$을 $6k$로 바꾸면, 세 수의 곱에서 $1$을 뺀 것이 $36k$의 배수가 되어 세 조건이 한꺼번에 성립합니다. 남는 문제는 세 수가 동시에 소수인 $k$를 찾는 것뿐입니다. 이 항목은 그런 $k$가 얼마나 많은지에 대해서는 말하지 않습니다.

## 증명

:::idea
(1)과 (3)은 코르셀트의 판정법에 넣어 확인한다. (2)는 가장 작은 소인수가 $3$, $5$, $7$ 이상인 경우로 나누고, 소인수 하나를 뗀 몫의 조건 $p - 1 \mid m - 1$을 쓴다. (4)는 법 $3$, $11$, $17$로 따로 본다.
:::

:::hint
$3qr$에서 $3q - 1 = k(r - 1)$로 쓰자. $r \ge q + 2$이면 $k$는 얼마 이하일까?
:::

:::hint
$k = 2$이면 $2r = 3q + 1$이다. $q - 1 \mid 3r - 1$의 양변을 $2$배해서 $r$을 없애 보자.
:::

:::proof
"작은 수의 판정"은 [[quadratic-residue|이차잉여]]의 (8)이다. $2$, $3$은 소수이다. $5 = 2 \cdot 2 + 1$, $7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 $5$, $7$은 소수이다. $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 $11$, $13$은 소수이다. $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$, $19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 $17$, $19$는 소수이다.

"서로 다른 소수의 곱". 어느 둘도 같지 않은 소수 셋이나 넷의 곱을 $n$이라 하면, $n$의 소인수는 그 소수들뿐이고 $n$은 제곱 인수가 없는 합성수이다. 실제로 소수 $s$가 $n$을 나누면 [[euclids-lemma|유클리드 보조정리]]에 의해 인수인 소수 가운데 하나를 나누고, 소수의 양의 약수는 $1$과 자신뿐이므로 $s$는 그것과 같다. 이때 $s^2 \mid n$이면 $s$가 나머지 소수들의 곱을 나누게 되어, 같은 까닭으로 나머지 소수 가운데 하나와 같다. 이것은 모순이다. 인수인 소수는 $1$보다 크고 $n$보다 작은 약수이므로 $n$은 합성수이다.

따라서 $p$, $q$, $r$이 어느 둘도 같지 않은 소수이고 $n = pqr$이면 [[korselt-criterion|코르셀트의 판정법]]의 (3)에 의해, $n$이 카마이클 수인 것은 정확히 $p - 1$, $q - 1$, $r - 1$이 모두 $n - 1$을 나눌 때이다.

**(1)** 다음 계산과 바로 위의 동치에서 나온다.
$$
\begin{aligned}
560 &= 2 \cdot 280 = 10 \cdot 56 = 16 \cdot 35, \\
1104 &= 4 \cdot 276 = 12 \cdot 92 = 16 \cdot 69, \\
1728 &= 6 \cdot 288 = 12 \cdot 144 = 18 \cdot 96
\end{aligned}
$$

**(2)** (i) $q = 11$, $r = 17$이면 (1)이다. 거꾸로 $3 < q < r$이 소수이고 $n = 3qr$이 카마이클 수라 하자. [[properties-of-carmichael-numbers|카마이클 수의 소인수]]의 (2)를 소인수 $r$과 $q$에 쓰면
$$
r - 1 \mid 3q - 1, \qquad q - 1 \mid 3r - 1
$$
이다. $3q - 1 > 0$이고 $r - 1 > 0$이므로 $3q - 1 = k(r - 1)$인 자연수 $k$가 있다. $q$와 $r$은 홀수이고 $q < r$이므로 $r \ge q + 2$이다. $k \ge 3$이면 $k(r - 1) \ge 3(q + 1) > 3q - 1$이 되어 모순이므로 $k = 1$이거나 $k = 2$이다. $k = 1$이면 $r = 3q$인데, $1 < 3 < r$인 $3$이 $r$의 약수가 되어 $r$이 소수라는 것에 어긋난다. 따라서 $k = 2$이고 $2r = 3q + 1$이다. $q - 1$은
$$
\begin{aligned}
2(3r - 1) &= 3(3q + 1) - 2 \\
&= 9(q - 1) + 10
\end{aligned}
$$
을 나누므로 $q - 1 \mid 10$이다. $q \ge 5$이므로 $q - 1 \ge 4$이고, $10$의 양의 약수 $1, 2, 5, 10$ 가운데 $4$ 이상인 것은 $5$와 $10$이다. $q = 6$은 소수가 아니므로 $q = 11$이고, $2r = 34$에서 $r = 17$이다.

(ii) $n$이 카마이클 수라 하자. 카마이클 수의 소인수의 (1)과 (3)에 의해 $n$의 소인수는 $3$ 이상인 홀수이고, 서로 다른 것이 셋 이상 있다. 홀수인 소수를 작은 것부터 적으면 $3, 5, 7, 11, 13$이 먼저 나온다($9 = 3 \cdot 3$은 소수가 아니다).

$n$에 서로 다른 소인수가 넷 이상 있으면 그 가운데 넷의 곱을 $N$이라 하자. $N$은 제곱 인수가 없고 $N$의 소인수는 모두 $n$을 나누므로 코르셀트의 판정법의 (2)에 의해 $N \mid n$이다. 따라서 $n \ge N \ge 3 \cdot 5 \cdot 7 \cdot 11 = 1155 > 561$이다.

$n$의 소인수가 정확히 셋이면 그것을 $p < q < r$이라 하자. 같은 까닭으로 $pqr \mid n$이다. 코르셀트의 판정법의 (3)에 의해 $n$도 제곱 인수가 없는 수이고 $n$의 소인수 $p$, $q$, $r$은 모두 $pqr$을 나누므로, 다시 (2)에 의해 $n \mid pqr$이다. 두 자연수가 서로를 나누므로 $n = pqr$이다.

$p = 3$이면 (i)에 의해 $n = 561$이다.

$p \ge 7$이면 $q \ge 11$, $r \ge 13$이므로 $n \ge 1001 > 561$이다.

$p = 5$이고 $n < 561$이라 하자. $5qr \le 560$이므로 $qr \le 112$이다. $q \ge 11$이면 $qr \ge 11 \cdot 13 = 143$이 되므로 $q = 7$이고 $r \le 16$이다. 따라서 $r = 11$이거나 $r = 13$이다. 카마이클 수의 소인수의 (2)에 의해 $r - 1 \mid 5 \cdot 7 - 1 = 34$여야 하는데, $34 = 10 \cdot 3 + 4 = 12 \cdot 2 + 10$이므로 $10$도 $12$도 $34$를 나누지 않는다. 모순이다.

**(3)** $k \ge 1$이므로 $6k + 1 < 12k + 1 < 18k + 1$이고 세 소수는 어느 둘도 같지 않다. 곱을 $n$이라 하면
$$
\begin{aligned}
n - 1 &= 1296k^3 + 396k^2 + 36k \\
&= 36k(36k^2 + 11k + 1)
\end{aligned}
$$
이다. $36k = 6 \cdot 6k = 3 \cdot 12k = 2 \cdot 18k$이므로 $6k$, $12k$, $18k$는 모두 $n - 1$을 나눈다. 첫머리에 적은 동치에 의해 $n$은 카마이클 수이다.

**(4)** $3^{560}$과 $375 = 3 \cdot 125$는 둘 다 $3$의 배수이므로 법 $3$으로 합동이다. $3$은 $11$과 $17$의 배수가 아니므로 [[fermats-little-theorem|페르마의 소정리]]의 (1)에 의해 $3^{560} = (3^{10})^{56} \equiv 1 \pmod{11}$이고 $3^{560} = (3^{16})^{35} \equiv 1 \pmod{17}$이다. $375 - 1 = 374 = 11 \cdot 34 = 17 \cdot 22$이므로 $3^{560} \equiv 375$가 법 $11$과 법 $17$로도 성립한다. $561$은 제곱 인수가 없고 소인수가 $3$, $11$, $17$뿐이므로 코르셀트의 판정법의 (2)에 의해 $561 \mid 3^{560} - 375$이다. $375 - 1 = 374$는 $561$의 배수가 아니므로 밑 $3$의 판정을 통과하지 못한다. $3^{561} \equiv 3 \pmod{561}$은 (1)과 코르셀트의 판정법의 (3)의 (다)이다.
:::

## 예시와 반례

:::example[k = 1과 k = 6에서 식이 주는 수]
$k = 1$이면 세 수는 $7, 13, 19$이고 곱은 $1729$입니다. $k = 6$이면 세 수는 $37, 73, 109$입니다. $37$은 $2$부터 $6$까지로, $73$은 $2$부터 $8$까지로, $109$는 $2$부터 $10$까지로 나누어떨어지지 않고 $7^2 > 37$, $9^2 > 73$, $11^2 > 109$이므로 셋 다 소수입니다. 따라서 $37 \cdot 73 \cdot 109 = 294409$는 카마이클 수입니다. $294408 = 216 \cdot 1363$이므로 $36k = 216$의 배수입니다.
:::

:::counterexample[k = 2일 때의 13 · 25 · 37]
(3)에서 셋이 모두 소수라는 가정을 빼면 결론이 깨질 수 있습니다. $k = 2$이면 $13$과 $37$은 소수이지만 $25 = 5^2$입니다. 곱 $13 \cdot 25 \cdot 37 = 12025$는 $5^2$으로 나누어떨어지므로 코르셀트의 판정법에 의해 카마이클 수가 아닙니다.
:::

## 확인 질문

:::check[5 · 7 · 11 = 385가 카마이클 수가 아닌 까닭은 무엇인가?]
$384$를 $4$, $6$, $10$이 나누는지 봅니다. $384 = 4 \cdot 96 = 6 \cdot 64$이지만 $384 = 10 \cdot 38 + 4$입니다. $11 - 1 \nmid 384$이므로 코르셀트의 판정법의 (나)가 성립하지 않습니다.
:::

:::check[카마이클 수 561이 밑 3의 판정을 통과하지 못하는 것은 정의에 어긋나는가?]
어긋나지 않습니다. 정의는 $561$과 서로소인 밑만 말하고, $\gcd(3, 561) = 3$입니다. 서로소가 아닌 밑까지 포함해서 언제나 성립하는 것은 $a^{561} \equiv a \pmod{561}$이고, (4)에서 $3^{561} \equiv 3$으로 확인됩니다.
:::
