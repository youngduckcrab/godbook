---
title: 이차식의 값의 소인수
title_en: Prime Divisors of Quadratic Values
aliases: [n²+1의 소인수, n²+n+1의 소인수, 4x + 1 꼴의 소수, 4k+1 꼴의 소수, primes congruent to 1 mod 4]
kind: theorem
field: number-theory
msc: ["11A41", "11A15"]
level: undergrad
summary: 정수 n 에 대하여 n² + 1 을 나누는 홀수인 소수는 4 로 나눈 나머지가 1 이고, n² + n + 1 을 나누는 소수는 3 이거나 3 으로 나눈 나머지가 1 이며, n² + n + 1 의 양의 약수는 6 으로 나눈 나머지가 5 가 아니라는 것을 르장드르 기호로 보이고, 이것으로 4 로 나눈 나머지가 1 인 소수가 끝없이 있다는 것을 증명한다.
requires: [legendre-symbol-of-three-and-five, legendre-symbol-of-minus-one, legendre-symbol, quadratic-residue, prime-number, prime-factorization-exists, finite-product, divisibility, divisibility-is-transitive, even-and-odd, well-ordering-principle, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, proof-by-contradiction]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.6절 Exercises, 연습문제 4.10 (p.91). Answers and Hints 의 4장 10번 (p.153). 1.2.4절 Primes of the Form ax + b, Proposition 1.2.5 의 증명 뒤 문단, Example 1.2.6 과 Theorem 1.2.7 (p.14). 5.7절 Sums of Two Squares, Lemma 5.7.4 (p.118)
    checked: original
    note: "(3)은 출처 연습문제 4.10(p.91, 'Prove that for any n ∈ Z, the integer n² + n + 1 does not have any positive divisors of the form 6k − 1')이다. 그 답(p.153)은 '6k − 1 꼴이 아닌 두 소수의 곱도 그 꼴이 아니다'로 소수인 약수의 경우로 줄인 뒤, p = 6k − 1 이 n² + n + 1 을 나누면 4n² + 4n + 4 = (2n + 1)² + 3 을 나누므로 −3 이 법 p 의 이차잉여이고, 상호법칙으로 그렇지 않음을 보이라고 한다. 이 항목의 (2)는 그 소수의 경우를 'p = 3 이거나 p ≡ 1 (mod 3)'로 진술한 것이고 같은 식 (2n + 1)² + 3 을 쓴다. 출처의 힌트는 두 소수의 곱만 말하고, 이 항목의 (3)은 여러 소수의 곱으로 넘어가는 대신 6 으로 나눈 나머지가 5 인 양의 약수 가운데 가장 작은 것을 잡는 정렬 원리의 논법으로 증명했다. (1)은 −1 의 르장드르 기호의 (3)을 n² + 1 에 쓴 것이고, 출처 5.7절 Lemma 5.7.4 의 증명(p.118)이 x² + y² 을 나누는 소수 p 에서 (x/y)² ≡ −1 을 얻어 (−1/p) = 1 이고 p ≡ 1 (mod 4) 라고 하는 것을 y = 1 에 쓴 것과 같은 길이다. (4)에 대하여 출처는 1.2.4절(p.14)에서 4x − 1 꼴의 소수가 무한히 많다는 증명 뒤에 'this proof does not work if 4x − 1 is replaced by 4x + 1, since a product of primes of the form 4x − 1 can be of the form 4x + 1' 이라고 적고, 일반적인 ax + b 꼴은 디리클레 정리(Theorem 1.2.7, p.14)로 증명 없이 진술한다(검색어 '4x + 1', '4k + 1', 'infinitely many primes', '1 (mod 4)', 'of the form 4x' 로 책 전체를 찾고 1.3절과 4.6절의 연습문제를 처음부터 읽었으나, 디리클레 정리 밖에서 4x + 1 꼴의 소수가 끝없이 있다는 것을 따로 적은 명제나 증명은 찾지 못했다). 이 항목의 (4)는 primes-of-form-4x-minus-1 과 같은 꼴로 진술하고, N = (2p₁⋯p_k)² + 1 의 소인수에 (1)을 써서 증명했다. 예시 '소수 3과 5에서 시작하는 (4)'는 출처 Example 1.2.6(p.14)이 p₁ = 3, p₂ = 7 에서 N = 4·3·7 − 1 을 만들어 새 소수를 얻는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(4x + 1 꼴 소수가 출처에 없다는 것과 연습문제 4.9 답의 (19/5) 오류를 원문으로 대조, (2/15) 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
정수의 제곱 $n^2 = n \cdot n$은 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 거듭제곱이다. 아래 (1)–(3)에서 $n$은 정수이다.

1. ($n^2 + 1$) 홀수인 [[prime-number|소수]] $p$가 $p \mid n^2 + 1$을 만족하면 $p \equiv 1 \pmod 4$이다.
2. ($n^2 + n + 1$) $n^2 + n + 1$은 홀수이고 $4(n^2 + n + 1) = (2n + 1)^2 + 3$이다. 소수 $p$가 $p \mid n^2 + n + 1$을 만족하면 $p = 3$이거나 $p \equiv 1 \pmod 3$이다.
3. ($6$으로 나눈 나머지가 $5$인 약수) $n^2 + n + 1$의 양의 약수 $d$는 $d \not\equiv -1 \pmod 6$을 만족한다. 곧 $d = 6t - 1$인 정수 $t$는 없다.
4. ($4$로 나눈 나머지가 $1$인 소수) $k$가 자연수이고 $p_1, p_2, \dots, p_k$가 소수라 하자. 그러면 $p_1, \dots, p_k$ 어느 것과도 다르고 $4$로 나눈 나머지가 $1$인 소수 $q$가 있다. 곧 $q$는 소수이고, $q \equiv 1 \pmod 4$이며([[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 이것은 $q$를 $4$로 나눈 나머지가 $1$이라는 것과 같다), 모든 $i \in \{1, \dots, k\}$에 대하여 $q \ne p_i$이다.

이 사이트에서 "$4x + 1$ 꼴의 소수는 무한히 많다"는 (4)를 뜻한다. 그런 소수 전체의 집합이 무한집합이라는 것은 여기서 주장하지 않는다. $p_1, \dots, p_k$는 서로 달라도 같아도 되고, $4$로 나눈 나머지에 대한 조건도 없다.
:::

:::english
For an integer $n$, the square $n^2 = n \cdot n$ is the power defined in the statement of the entry on congruence arithmetic. In (1)–(3) below, $n$ is an integer.

1. ($n^2 + 1$) If an odd prime $p$ satisfies $p \mid n^2 + 1$, then $p \equiv 1 \pmod 4$.
2. ($n^2 + n + 1$) $n^2 + n + 1$ is odd and $4(n^2 + n + 1) = (2n + 1)^2 + 3$. If a prime $p$ satisfies $p \mid n^2 + n + 1$, then $p = 3$ or $p \equiv 1 \pmod 3$.
3. (Divisors with remainder $5$ modulo $6$) Every positive divisor $d$ of $n^2 + n + 1$ satisfies $d \not\equiv -1 \pmod 6$. That is, there is no integer $t$ with $d = 6t - 1$.
4. (Primes with remainder $1$ modulo $4$) Let $k$ be a natural number and let $p_1, p_2, \dots, p_k$ be primes. Then there is a prime $q$ that is different from each of $p_1, \dots, p_k$ and whose remainder on division by $4$ is $1$. That is, $q$ is a prime, $q \equiv 1 \pmod 4$ (by item (1) of the entry on residues modulo $n$, this is the same as saying that the remainder of $q$ on division by $4$ is $1$), and $q \ne p_i$ for every $i \in \{1, \dots, k\}$.

On this site, "there are infinitely many primes of the form $4x + 1$" means (4). We do not claim here that the set of all such primes is an infinite set. The primes $p_1, \dots, p_k$ may be distinct or repeated, and no condition on their remainders modulo $4$ is imposed.
:::

## 직관

$n^2 + 1$을 나누는 홀수인 소수 $p$에서는 $n^2 \equiv -1 \pmod p$이므로 $-1$이 법 $p$의 제곱입니다. [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]에 의해 그런 소수는 $4$로 나눈 나머지가 $1$인 것뿐입니다. $n^2 + n + 1$에서도 같은 일이 일어납니다. $4$를 곱해 완전제곱으로 바꾸면 $(2n + 1)^2 \equiv -3$이 되므로, $p$가 $3$이 아니면 $-3$이 법 $p$의 이차잉여이고, [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (3)이 $p$를 $3$으로 나눈 나머지를 정해 줍니다. 식의 값이 어떤 소수로 나누어지는지가 르장드르 기호로 바뀌는 것입니다.

(3)은 소수에서 약수 전체로 넘어갑니다. $6$으로 나눈 나머지가 $1$인 수끼리 곱하면 나머지가 $1$이고, $3$의 배수는 나머지가 $5$일 수 없습니다. 그래서 나머지가 $5$인 약수가 있다면 그 소인수 가운데 $3$도 아니고 $6$으로 나눈 나머지가 $1$도 아닌 것이 있어야 합니다. 그런데 약수가 홀수이므로 소인수도 홀수이고, (2)와 함께 보면 $3$이 아닌 소인수는 $6$으로 나눈 나머지가 $1$입니다. 증명은 이 생각을 "나머지가 $5$인 약수 가운데 가장 작은 것"으로 적습니다.

(4)는 (1)을 [[primes-of-form-4x-minus-1|4x − 1 꼴의 소수]]와 같은 방식으로 씁니다. 주어진 소수들의 곱 $P$로 $(2P)^2 + 1$을 만들면, 이 수는 홀수이므로 소인수가 홀수이고, (1)에 의해 그 소인수는 $4$로 나눈 나머지가 $1$입니다. 그 항목의 증명을 그대로 옮긴 $4P + 1$에서는 소인수가 모두 $4$로 나눈 나머지가 $3$일 수도 있었지만(그 항목의 반례), 제곱에 $1$을 더한 수에서는 (1)이 그런 소인수를 막아 줍니다.

## 증명

:::idea
(1)은 $n^2 \equiv -1 \pmod p$에 −1의 르장드르 기호의 (3)을 쓴다. (2)는 $p \ne 2, 3$이면 $(2n + 1)^2 \equiv -3 \pmod p$이므로 −3의 기호로 $p \equiv 1 \pmod 3$을 얻는다. (3)은 나머지가 $5$인 양의 약수 가운데 가장 작은 것 $d$를 잡고, 그 소인수 $\ell$이 (2)에 의해 $6$으로 나눈 나머지가 $1$이어서 $d/\ell$이 더 작은 같은 꼴의 약수가 된다는 모순을 낸다. (4)는 $(2p_1 \cdots p_k)^2 + 1$의 소인수에 (1)을 쓴다.
:::

:::hint
$n(n + 1)$은 늘 짝수입니다. $n$이 짝수일 때와 홀수일 때를 나눠 보세요. 그러면 $n^2 + n + 1$을 나누는 소수가 $2$일 수 있나요?
:::

:::hint
(3)에서 $d$의 소인수 $\ell$은 홀수이고 (2)에 의해 $3$으로 나눈 나머지가 $1$입니다. $\ell - 1$이 $2$의 배수이자 $3$의 배수이면 $6$의 배수인가요?
:::

:::proof
아래에서 정수와 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)을 인용하고, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을 쓴다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고, 그 항목에서 받아들인 사실에 의해 모든 정수는 짝수이거나 홀수이며 둘 다인 정수는 없다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이고, "나머지의 ($k$)"는 [[residues-modulo-n|법 n에 대한 나머지]]의 ($k$), "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$)이다.

**작은 사실.** (가) 정수 $a$가 홀수이고 정수 $\ell$이 $\ell \mid a$를 만족하면 $\ell$은 홀수이다. $\ell$이 짝수이면 $\ell = 2s$, $a = \ell c$인 정수 $s$, $c$가 있어 $a = 2(sc)$가 짝수가 되기 때문이다. (나) 정수 $\ell$이 $\ell \mid a$, $\ell \mid b$를 만족하면 $\ell \mid a - b$이다. $a = \ell c$, $b = \ell e$이면 $a - b = \ell(c - e)$이기 때문이다. (다) 소수 $\ell$이 $\ell \mid 1$이면 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $\ell \le 1$인데, $\ell$은 $1$이 아닌 자연수이므로 (Z1)에 의해 $\ell \ge 2$이어서 (L1)에 어긋난다. 곧 소수는 $1$을 나누지 않는다.

**(1)** $p \mid n^2 + 1$이므로 $n^2 + 1 = pc$인 정수 $c$가 있고, $n^2 - (-1) = pc$이므로 [[congruence-modulo-n|합동]]의 정의에 의해 $n^2 \equiv -1 \pmod p$이다. 곧 $x = n$이 $x^2 \equiv -1 \pmod p$를 만족한다. $p$는 홀수인 소수이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)의 마지막 문장에 의해 $p \equiv 1 \pmod 4$이다.

**(2)** *홀수.* $n$이 짝수이면 $n = 2s$인 정수 $s$가 있어 $n(n + 1) = 2\bigl(s(n + 1)\bigr)$이고, $n$이 홀수이면 $n = 2s + 1$인 정수 $s$가 있어 $n + 1 = 2(s + 1)$이고 $n(n + 1) = 2\bigl(n(s + 1)\bigr)$이다. 어느 경우든 $n(n + 1) = 2u$인 정수 $u$가 있고, $n^2 + n + 1 = n(n + 1) + 1 = 2u + 1$은 홀수이다. 또 $(2n + 1)^2 = 4n^2 + 4n + 1$이므로 $(2n + 1)^2 + 3 = 4n^2 + 4n + 4 = 4(n^2 + n + 1)$이다.

*소수 $p$.* $p \mid n^2 + n + 1$이라 하자. (가)에 의해 $p$는 홀수이다. $p \ne 3$이라 하고 $p \equiv 1 \pmod 3$을 보인다. $n^2 + n + 1 = pc$인 정수 $c$가 있으므로 $(2n + 1)^2 + 3 = p(4c)$이고, $(2n + 1)^2 - (-3) = p(4c)$이므로 $(2n + 1)^2 \equiv -3 \pmod p$이다. $p \mid -3$이라 하면 $-3 = pe$인 정수 $e$가 있어 $3 = p(-e)$이므로 $p$는 $3$의 양의 약수이고, [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (4)에 의해 $3$은 소수이므로 $p = 1$이거나 $p = 3$이다. $p$는 소수이므로 $p \ne 1$이고 가정에 의해 $p \ne 3$이므로 어긋난다. 따라서 $p \nmid -3$이고, $x = 2n + 1$이 $x^2 \equiv -3 \pmod p$를 만족하므로 [[quadratic-residue|이차잉여]]의 정의에 의해 $-3$은 법 $p$의 이차잉여이다. 기호의 (1)에 의해 $\left(\frac{-3}{p}\right) = 1$이고, $p$는 $3$이 아닌 홀수인 소수이므로 3, 5, −3의 르장드르 기호의 (3)에 의해 $p \equiv 1 \pmod 3$이다.

**(3)** $N = n^2 + n + 1$로 두고
$$
\begin{aligned}
A = \{d \in \mathbb{N} : \ &d \mid N \text{이고} \\
&d \equiv 5 \pmod 6\}
\end{aligned}
$$
이라 하자. $5 - (-1) = 6$이므로 $5 \equiv -1 \pmod 6$이고, 합동의 대칭성과 추이성에 의해 자연수 $d$에 대하여 $d \equiv -1$인 것은 정확히 $d \equiv 5 \pmod 6$일 때이다. 따라서 $A = \emptyset$임을 보이면 첫 문장이 된다. 둘째 문장은 첫 문장을 바꾸어 말한 것이다. $d = 6t - 1$이면 $d - (-1) = 6t$이어서 $d \equiv -1 \pmod 6$이기 때문이다.

[[proof-by-contradiction|귀류법]]으로 보인다. $A \ne \emptyset$이라 하자. 정렬 원리의 (2)에 의해 $A$는 최소 원소 $d$를 갖는다. $d \equiv 5 \pmod 6$이므로 $d - 5 = 6c$인 정수 $c$가 있고, $d = 6c + 5 = 2(3c + 2) + 1$은 홀수이다.

*$d \ge 2$.* $d = 1$이면 $-4 = 1 - 5 = 6c$인데, (Z5)와 (Z1)에 의해 $c \le -1$이거나 $c \ge 0$이고, (Z3)에 의해 앞의 경우 $6c \le -6 < -4$, 뒤의 경우 $6c \ge 0 > -4$이므로 (L1)에 의해 어느 쪽도 $6c = -4$일 수 없다. 따라서 $d \ne 1$이고, $d$는 자연수이므로 (Z1)에 의해 $d \ge 2$이다.

*소인수 $\ell$.* [[prime-factorization-exists|소인수분해의 존재]]에 의해 소수 $\ell_1, \dots, \ell_s$($s \ge 1$)가 있어 $d = \ell_1 \cdots \ell_s$이고, [[finite-product|유한 곱]]의 (P4)에 의해 $\ell = \ell_1$은 $d$를 나눈다. $d = \ell d'$인 정수 $d'$을 잡는다. [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $\ell \mid N$이고, (2)에 의해 $\ell = 3$이거나 $\ell \equiv 1 \pmod 3$이다.

$\ell = 3$이라 하자. $3 \mid d$이고 $3 \mid 6c$이므로 (나)에 의해 $3 \mid d - 6c = 5$이다. 그런데 $5 = 1 \cdot 3 + 2$이고 $0 < 2 < 3$이므로 이차잉여의 (8)의 (i)($n = 5$, $k = 2$)에 의해 $3 \nmid 5$이어서 어긋난다. 따라서 $\ell \equiv 1 \pmod 3$이고 $\ell - 1 = 3t$인 정수 $t$가 있다. (가)에 의해 $\ell$은 홀수이므로 $\ell = 2s + 1$인 정수 $s$가 있고 $3t = 2s$는 짝수이다. $t$가 홀수이면 $t = 2u + 1$이고 $3t = 2(3u + 1) + 1$이 홀수가 되어 어긋나므로 $t$는 짝수이다. $t = 2u$로 쓰면 $\ell - 1 = 6u$이므로 $\ell \equiv 1 \pmod 6$이다.

*더 작은 원소.* $d > 0$, $\ell > 0$이다. $d' \le 0$이면 (Z2)에 의해 $d = \ell d' \le 0$이 되어 어긋나므로, (Z5)에 의해 $d' > 0$이고 (Z1)에 의해 $d' \ge 1$, 곧 $d'$은 자연수이다. $N = de = \ell d' e = d'(\ell e)$인 정수 $e$가 있으므로 $d' \mid N$이다. $\ell \equiv 1$, $d' \equiv d' \pmod 6$이므로 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $d = \ell d' \equiv 1 \cdot d' = d' \pmod 6$이고, 대칭성과 추이성에 의해 $d' \equiv d \equiv 5 \pmod 6$이다. 따라서 $d' \in A$이다. 한편 $\ell \ge 2$이고 $d' > 0$이므로 (Z3)에 의해 $d = \ell d' \ge 2d' = d' + d'$이고, $d' \ge 1 > 0$이므로 (Z7)에 의해 $d' + d' > d' + 0 = d'$이며, (Z6)에 의해 $d' < d$이다. 이는 $d$가 $A$의 최소 원소라는 것(곧 $d \le d'$)과 (L1)에 의해 함께 성립할 수 없다. 따라서 $A = \emptyset$이다.

**(4)** $P = p_1 p_2 \cdots p_k$(유한 곱)로 두고 $M = 2P$, $N = M^2 + 1$이라 하자. (Z1)에 의해 모든 소수는 $2$ 이상이므로 유한 곱의 (P5)에 의해 $P$는 양의 정수이고, $M = P + P \ge 2$이며, (Z3)에 의해 $M^2 = M \cdot M \ge 2M \ge 4$이므로 $N \ge 5$, 특히 $N \ge 2$이다. 또 $N = 2(2P \cdot P) + 1$은 홀수이다.

소인수분해의 존재와 유한 곱의 (P4)에 의해, 위의 (3)에서와 같이 $N$을 나누는 소수 $q$가 있다. (가)에 의해 $q$는 홀수이므로, $q \mid M^2 + 1$에 (1)을 $n = M$으로 쓰면 $q \equiv 1 \pmod 4$이다. $0 \le 1 \le 3$이므로 나머지의 (1)에 의해 $q$를 $4$로 나눈 나머지는 $1$이다.

$q = p_i$인 $i$가 있다고 하자. 유한 곱의 (P4)에 의해 $p_i \mid P$이므로 $P = q v$인 정수 $v$가 있고, $M^2 = (2P)(2P) = q(4vP)$이므로 $q \mid M^2$이다. $q \mid N$이므로 (나)에 의해 $q \mid N - M^2 = 1$이 되어 (다)에 어긋난다. 따라서 모든 $i$에 대하여 $q \ne p_i$이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 21에서 n² + 1]
$21^2 + 1 = 442 = 2 \cdot 13 \cdot 17$입니다. 홀수인 소인수 $13 = 4 \cdot 3 + 1$, $17 = 4 \cdot 4 + 1$은 (1)대로 $4$로 나눈 나머지가 $1$입니다. ($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$, $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 둘 다 소수입니다.) 소인수 $2$는 (1)의 가정 밖에 있습니다. $n$이 홀수이면 $n^2 + 1$은 짝수이므로 $2$가 늘 나옵니다.
:::

:::example[n = 16에서 n² + n + 1]
$16^2 + 16 + 1 = 273 = 3 \cdot 7 \cdot 13$입니다. $7 = 3 \cdot 2 + 1$, $13 = 3 \cdot 4 + 1$이므로 (2)대로 소인수는 $3$이거나 $3$으로 나눈 나머지가 $1$입니다. $273$의 양의 약수는 $1, 3, 7, 13, 21, 39, 91, 273$이고, $6$으로 나눈 나머지는 차례로 $1, 3, 1, 1, 3, 3, 1, 3$이어서 (3)대로 $5$인 것이 없습니다($21 = 6 \cdot 3 + 3$, $39 = 6 \cdot 6 + 3$, $91 = 6 \cdot 15 + 1$, $273 = 6 \cdot 45 + 3$).
:::

:::example[소수 3과 5에서 시작하는 (4)]
$k = 2$, $p_1 = 3$, $p_2 = 5$이면 $P = 15$, $M = 30$이고 $N = 30^2 + 1 = 901 = 17 \cdot 53$입니다. $17 = 4 \cdot 4 + 1$, $53 = 4 \cdot 13 + 1$은 둘 다 $4$로 나눈 나머지가 $1$이고 $3$, $5$와 다릅니다. ($53 = 2 \cdot 26 + 1 = 3 \cdot 17 + 2 = 4 \cdot 13 + 1 = 5 \cdot 10 + 3 = 6 \cdot 8 + 5 = 7 \cdot 7 + 4$이고 $8^2 > 53$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $53$은 소수입니다.) 증명은 이 가운데 하나를 $q$로 줍니다.
:::

:::counterexample[n = 2에서 n² + n − 1]
(3)은 $n^2 + n + 1$이라는 식에 기댑니다. 상수항을 바꾼 $n^2 + n - 1$은 $n = 2$에서 $5$이고, $5 = 6 \cdot 1 - 1$이므로 $6$으로 나눈 나머지가 $5$인 양의 약수 $5$를 갖습니다. 이 식을 $4$배 해 완전제곱으로 바꾸면 $(2n + 1)^2 - 5$가 되어, 증명에서 $-3$이 하던 자리를 $5$가 차지합니다.
:::

## 확인 질문

:::check[$7 \mid n^2 + 1$인 정수 $n$이 있는가?]
없습니다. $7 = 2 \cdot 3 + 1$은 홀수인 소수이고($7 = 2 \cdot 3 + 1$, $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)), $7 = 4 \cdot 1 + 3$이므로 $7 \equiv 3 \pmod 4$입니다. $7 \mid n^2 + 1$이면 (1)에 의해 $7 \equiv 1 \pmod 4$이어야 하는데, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 둘은 함께 성립하지 않습니다.
:::

:::check[$5 \mid n^2 + n + 1$인 정수 $n$이 있는가?]
없습니다. $5$는 소수이고([[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (4)) $5 \ne 3$이며, $5 = 3 \cdot 1 + 2$이므로 $5 \equiv 2 \pmod 3$입니다. 3, 5, −3의 르장드르 기호의 (3)의 "정확히 하나"에 의해 $5 \equiv 1 \pmod 3$은 성립하지 않으므로, (2)에 의해 $5 \nmid n^2 + n + 1$입니다. (3)으로 보아도 $5 = 6 \cdot 1 - 1$이므로 $5$는 $n^2 + n + 1$의 양의 약수가 될 수 없습니다.
:::
