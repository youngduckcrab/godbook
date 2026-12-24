---
title: 밑마다 한없이 큰 페르마 유사소수가 있다
title_en: Arbitrarily Large Fermat Pseudoprimes to Every Base
aliases: [페르마 유사소수의 무한성, infinitely many Fermat pseudoprimes, infinitude of pseudoprimes]
kind: theorem
field: number-theory
msc: ["11A51", "11Y11"]
level: undergrad
summary: 2 이상인 정수 b 와, b 와 b² − 1 을 나누지 않는 소수 p 에 대하여, b 의 2p 제곱에서 1 을 뺀 수를 b² − 1 로 나눈 몫은 p 보다 큰 밑 b 의 페르마 유사소수이다. 따라서 밑 b 의 페르마 유사소수는 어떤 정수보다도 큰 것이 있다.
requires: [fermat-pseudoprime, prime-number, well-ordering-principle, mathematical-induction, even-and-odd, divisibility, division-theorem, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, integer-cancellation, euclids-lemma, coprime-divisors-product-divides, fermats-little-theorem, set-of-primes-is-infinite]
proof: full
sources:
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/FermatPsp.lean 의 a_id_helper FermatPsp.lean:137, b_id_helper FermatPsp.lean:145, AB_id_helper FermatPsp.lean:153, bp_helper FermatPsp.lean:162, psp_from_prime FermatPsp.lean:192, psp_from_prime_psp 와 그 증명 FermatPsp.lean:201–291, psp_from_prime_gt_p FermatPsp.lean:297, exists_infinite_pseudoprimes FermatPsp.lean:312"
    checked: original
    note: "출처는 b ≥ 1 인 밑마다 어떤 수보다도 크거나 같은 유사소수가 있음을 형식 증명한다(b = 1 은 따로 다룬다). b ≥ 2 일 때의 구성은 이 항목과 같이 b(b² − 1) 을 나누지 않는 소수 p 에서 (b^p − 1)/(b − 1) 과 (b^p + 1)/(b + 1) 의 곱이다. 유사소수라는 증명도 n − 1 이 2p 의 배수이고 b^{2p} ≡ 1 (mod n) 이라는 같은 뼈대이다. 출처는 (b² − 1)(n − 1) = b(b^{p−1} − 1)(b^p + b) 로 쪼갠 뒤 가운데 인수가 p(b² − 1) 로, 마지막 인수가 2 로 나누어떨어진다는 것에서 2p | n − 1 을 얻는다. 이 항목도 b^{2p} − b² 에 페르마의 소정리를 쓰지만, n 이 홀수라는 것은 두 인수의 점화식으로 따로 보인다."
  - ref: oi-wiki-primality-and-factoring
    loc: "素数 (prime.md), Fermat 素性测试 절 prime.md:69, 각주 inf-fermat-pp prime.md:296"
    checked: original
    note: "prime.md:69 는 밑 a 를 고정할 때마다 이런 반례가 무한히 많다고 증명 없이 적고 논문을 가리킨다. (3)과 같은 내용이다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.1절 Carmichael numbers, Example 4.1.1 p.125; 4.5절 Solovay-Strassen primality testing, Example 4.5.1 p.138"
    checked: original
    note: "두 예가 2^{560} ≡ 1 (mod 561) 을 값으로 적는다. 확인 질문 '밑 2의 페르마 유사소수는 모두 이 식으로 나오는가?'에서 쓰는 사실이다."
  - ref: planetmath-dynamical-systems
    loc: "super-Poulet number, 11A51-SuperPouletNumber.tex:41–45; table of pseudoprimes below 2000 in bases 2 to 16, 11A51-TableOfPseudoprimesBelow2000InBases2To16.tex:45"
    checked: original
    note: "첫 문서는 밑 2 의 유사소수로서 1 보다 큰 약수 d 마다 2^d ≡ 2 (mod d) 인 수의 목록에 341 과 5461 을 적는다. 예시 '밑 2에서 p = 5와 p = 7'의 두 수이다. 표의 밑 2 의 줄에는 341 다음에 561 이 있어, 확인 질문 '밑 2의 페르마 유사소수는 모두 이 식으로 나오는가?'가 드는 수와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수와 소수는 [[prime-number|소수]], 밑 $b$의 페르마 유사소수는 [[fermat-pseudoprime|페르마 유사소수]], 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $b$가 $2$ 이상인 정수라 하자.

1. (만드는 식) $p$가 $p \nmid b(b^2 - 1)$인 소수이면 $p \ge 5$이고, 다음을 만족하는 자연수 $A$, $B$가 하나씩 있다.
   $$
   \begin{aligned}
   (b - 1)A &= b^p - 1, \\
   (b + 1)B &= b^p + 1
   \end{aligned}
   $$
   $n = AB$로 두면 $(b^2 - 1)n = b^{2p} - 1$이다.
2. (유사소수) (1)의 $n$은 홀수이고 $2p \mid n - 1$이며 $n > 2p$이다. $n$은 밑 $b$의 페르마 유사소수이다.
3. (한없이 큰 것) 모든 정수 $M$에 대하여 $M < n$인 밑 $b$의 페르마 유사소수 $n$이 있다.
:::

:::english
Composite numbers and primes are those of the entry on prime numbers, Fermat pseudoprimes to base $b$ are those of the entry on Fermat pseudoprimes, and powers of integers are those of the entry on powers of a prime and their divisors. Let $b$ be an integer with $b \ge 2$.

1. (The formula) If $p$ is a prime with $p \nmid b(b^2 - 1)$, then $p \ge 5$, and there is exactly one natural number $A$ and exactly one natural number $B$ satisfying the following.
   $$
   \begin{aligned}
   (b - 1)A &= b^p - 1, \\
   (b + 1)B &= b^p + 1
   \end{aligned}
   $$
   If we put $n = AB$, then $(b^2 - 1)n = b^{2p} - 1$.
2. (Pseudoprimes) The number $n$ of (1) is odd, $2p \mid n - 1$, and $n > 2p$. The number $n$ is a Fermat pseudoprime to base $b$.
3. (Arbitrarily large ones) For every integer $M$ there is a Fermat pseudoprime $n$ to base $b$ with $M < n$.
:::

## 직관

밑 $b$를 속이는 합성수 $n$을 일부러 만들어 봅시다. $b^{n-1} \equiv 1 \pmod n$이 되게 하려면, 지수가 작은 $b^k$이 이미 법 $n$으로 $1$이고 $n - 1$이 그 $k$의 배수이면 됩니다. 앞의 조건은 $n$을 $b^k - 1$의 약수로 잡으면 저절로 성립합니다. 남는 것은 $k \mid n - 1$입니다.

여기서 $k = 2p$로 잡고 $n$을 $b^{2p} - 1$에서 뻔한 인수 $b^2 - 1$을 떼어 낸 몫으로 둡니다. $b^{2p} - 1 = (b^p - 1)(b^p + 1)$이므로 $n$은 두 조각의 곱이고 합성수입니다. 페르마의 소정리에 의해 $b^p$은 법 $p$로 $b$와 같으므로, 몫 $n$은 법 $p$로 $1$이 됩니다. $b^{2p} - 1$과 $b^2 - 1$이 법 $p$로 같은 수이기 때문입니다. 단, 이 몫을 비교하려면 $b^2 - 1$을 법 $p$에서 약분할 수 있어야 합니다. 가정 $p \nmid b(b^2 - 1)$의 $b^2 - 1$ 쪽이 여기서 쓰입니다. $n$이 홀수라는 것까지 더하면 $2p \mid n - 1$입니다.

가정 $p \nmid b(b^2 - 1)$에서 빠지는 소수는 유한 개뿐입니다. 그래서 $p$를 마음껏 크게 잡을 수 있고, $n$은 $p$보다 크므로 한없이 큰 유사소수를 얻습니다.

## 증명

:::idea
$p = 2s + 1$로 쓰고 $A$, $B$를 $s$에 대한 귀납으로 만들면 둘 다 홀수라는 것이 함께 나온다. $n - 1$이 $p$의 배수라는 것은 $b^{2p} - b^2 = (b^2 - 1)(n - 1)$에서 읽는다.
:::

:::hint
$b^{2s+3} - 1 = b^2(b^{2s+1} - 1) + (b^2 - 1)$이다. $b^{2s+3} + 1$도 비슷하게 써 보자.
:::

:::hint
$b^{2p} \equiv b^2 \pmod p$이다. $(b^2 - 1)n = b^{2p} - 1$의 양변에서 $b^2 - 1$을 빼면 무엇이 될까?
:::

:::proof
**(1)** $b(b^2 - 1) = (b - 1)b(b + 1)$이다. $b - 1$과 $b$ 가운데 하나는 짝수이므로 이 수는 $2$의 배수이다. 또 $b$를 $3$으로 나눈 나머지가 $0$, $1$, $2$이면 차례로 $b$, $b - 1$, $b + 1$이 $3$의 배수이므로 이 수는 $3$의 배수이다. 따라서 $p \ne 2$이고 $p \ne 3$이다. $4 = 2 \cdot 2$는 소수가 아니므로 $p \ge 5$이다. $p$는 짝수가 아니므로(짝수이면 $2$가 $p$의 약수이다) $p = 2s + 1$인 정수 $s \ge 2$가 있다.

$0$ 이상인 모든 정수 $s$에서
$$
\begin{aligned}
(b - 1)\alpha_s &= b^{2s+1} - 1, \\
(b + 1)\beta_s &= b^{2s+1} + 1
\end{aligned}
$$
인 홀수인 자연수 $\alpha_s$, $\beta_s$가 있고 $s \ge 1$이면 $\alpha_s \ge 3$, $\beta_s \ge 3$임을 $s$에 대한 [[mathematical-induction|귀납]]으로 보인다. $s = 0$이면 $\alpha_0 = \beta_0 = 1$이다. $s$에서 성립한다고 하고
$$
\begin{aligned}
\alpha_{s+1} &= b^2\alpha_s + (b + 1), \\
\beta_{s+1} &= b^2\beta_s - (b - 1)
\end{aligned}
$$
로 둔다. 그러면
$$
\begin{aligned}
&(b - 1)\alpha_{s+1} \\
&= b^2(b^{2s+1} - 1) + (b^2 - 1) \\
&= b^{2s+3} - 1
\end{aligned}
$$
이고
$$
\begin{aligned}
&(b + 1)\beta_{s+1} \\
&= b^2(b^{2s+1} + 1) - (b^2 - 1) \\
&= b^{2s+3} + 1
\end{aligned}
$$
이다. $\alpha_s, \beta_s \ge 1$이고 $b \ge 2$이므로 $\alpha_{s+1} \ge 4 + 3 = 7$이고, $\beta_{s+1} \ge b^2 - b + 1 = b(b - 1) + 1 \ge 3$이다. $b$가 짝수이면 $b^2\alpha_s$와 $b^2\beta_s$는 짝수이고 $b + 1$과 $b - 1$은 홀수이므로 $\alpha_{s+1}$, $\beta_{s+1}$은 홀수이다. $b$가 홀수이면 $b^2\alpha_s$와 $b^2\beta_s$는 홀수이고 $b + 1$과 $b - 1$은 짝수이므로 역시 홀수이다. 귀납이 끝난다.

$p = 2s + 1$인 $s$에서 $A = \alpha_s$, $B = \beta_s$로 두면 (1)의 두 등식이 성립한다. $b - 1 \ne 0$이고 $b + 1 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 이런 $A$, $B$는 하나씩뿐이다. 두 등식을 곱하면
$$
\begin{aligned}
(b^2 - 1)n &= (b^p - 1)(b^p + 1) \\
&= b^{2p} - 1
\end{aligned}
$$
이다.

**(2)** $A$와 $B$는 홀수이므로 $n = AB$도 홀수이고 $2 \mid n - 1$이다. $s \ge 2$이므로 $A \ge 3$, $B \ge 3$이고, $A$는 $1 < A < AB = n$인 $n$의 양의 약수이다. 따라서 $n$은 합성수이다.

(1)의 마지막 등식의 양변에서 $b^2 - 1$을 빼면
$$
(b^2 - 1)(n - 1) = b^{2p} - b^2
$$
이다. [[fermats-little-theorem|페르마의 소정리]]의 (2)에 의해 $b^p \equiv b \pmod p$이므로 $b^{2p} = (b^p)^2 \equiv b^2 \pmod p$이고, $p \mid (b^2 - 1)(n - 1)$이다. $p \mid b^2 - 1$이면 $p \mid b(b^2 - 1)$이 되어 가정에 어긋나므로, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid n - 1$이다. $p$는 홀수인 소수이므로 $2$와 서로소이고, [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $2p \mid n - 1$이다. $n - 1 > 0$이므로 $n - 1 \ge 2p$이고 $n > 2p$이다.

$n - 1 = 2pc$인 자연수 $c$를 잡자. $b^{2p} - 1 = (b^2 - 1)n$이므로 $b^{2p} \equiv 1 \pmod n$이고 $b^{n-1} = (b^{2p})^c \equiv 1 \pmod n$이다. $n$은 합성수이므로 밑 $b$의 페르마 유사소수이다.

**(3)** $c = b(b^2 - 1)$은 자연수이다. $M$과 $c$ 가운데 작지 않은 것을 $N$이라 하면, [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]의 (2)에 의해 $p > N$인 소수 $p$가 있다. $p > c \ge 1$이므로 $p \nmid c$이다. (2)에 의해 (1)의 $n$은 밑 $b$의 페르마 유사소수이고 $n > 2p > p > M$이다.
:::

## 예시와 반례

:::example[밑 2에서 p = 5와 p = 7]
$b(b^2 - 1) = 6$이므로 $5$ 이상인 소수를 모두 쓸 수 있습니다. $p = 5$이면 $A = 31$이고 $3B = 33$에서 $B = 11$이므로 $n = 341$입니다. $p = 7$이면 $A = 127$이고 $3B = 129$에서 $B = 43$이므로 $n = 5461$입니다. $5460 = 14 \cdot 390$이므로 $2p \mid n - 1$이 맞습니다.
:::

:::example[밑 3에서 p = 5]
$b(b^2 - 1) = 24$이고 $5 \nmid 24$입니다. $2A = 3^5 - 1 = 242$에서 $A = 121$, $4B = 3^5 + 1 = 244$에서 $B = 61$이므로 $n = 121 \cdot 61 = 7381$입니다. $7380 = 10 \cdot 738$이고 $3^{10} \equiv 1 \pmod{7381}$이므로 $7381$은 밑 $3$의 페르마 유사소수입니다. $A = 11^2$처럼 $A$나 $B$ 자신이 합성수여도 상관없습니다.
:::

:::counterexample[밑 2에서 p = 3일 때의 21]
가정 $p \nmid b(b^2 - 1)$을 빼면 결론이 깨질 수 있습니다. $b = 2$, $p = 3$이면 $p \mid 6$입니다. $A = 7$, $3B = 9$에서 $B = 3$이고 $n = 21$입니다. $2^6 = 64 = 3 \cdot 21 + 1$이므로 $2^{20} = (2^6)^3 \cdot 2^2 \equiv 4 \pmod{21}$이고, $21$은 밑 $2$의 판정을 통과하지 못합니다. $2p = 6$이 $n - 1 = 20$을 나누지 않습니다.
:::

## 확인 질문

:::check[밑 2의 페르마 유사소수는 모두 이 식으로 나오는가?]
아닙니다. $4^p$은 $p$가 커지면 커지므로 이 식이 주는 수는 $p = 5$에서 $341$, 그다음 $p = 7$에서 $5461$입니다. 그 사이의 $561 = 3 \cdot 11 \cdot 17$도 밑 $2$의 페르마 유사소수입니다. $2^{10} = 1024$는 $3 \cdot 341 + 1 = 11 \cdot 93 + 1$이고 $2^8 = 256 = 17 \cdot 15 + 1$이며, $560 = 10 \cdot 56 = 8 \cdot 70$이므로 $2^{560}$은 법 $3$, $11$, $17$로 모두 $1$과 합동입니다. 세 소수는 서로소이므로 $2^{560} \equiv 1 \pmod{561}$입니다.
:::

:::check[b ≥ 2일 때 (2)의 n은 밑 −b의 페르마 유사소수이기도 한가?]
그렇습니다. $n$이 홀수이므로 $n - 1$은 짝수이고 $(-b)^{n-1} = b^{n-1} \equiv 1 \pmod n$입니다. 그래서 (3)은 $-2$ 이하인 밑에서도 성립합니다. 밑이 $1$이면 [[fermat-pseudoprime|페르마 유사소수]]의 (3)의 (ii)에 의해 모든 합성수가 유사소수입니다.
:::
