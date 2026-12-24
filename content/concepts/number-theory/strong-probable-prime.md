---
title: 강한 판정과 강한 유사소수
title_en: The Strong Test and Strong Pseudoprimes
aliases: [강한 유사소수, 강한 판정, 밀러–라빈 조건, 강한 거짓말쟁이, strong pseudoprime, strong probable prime, Miller-Rabin condition]
kind: definition
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: 3 이상인 홀수 n 에서 n − 1 을 2 의 거듭제곱과 홀수 m 의 곱으로 쓴다. a 의 m 제곱이 1 과 합동이거나, 거기서 되풀이해 제곱한 값 가운데 −1 과 합동인 것이 있으면 n 이 밑 a 의 강한 판정을 통과한다고 한다. 소수는 n 의 배수가 아닌 모든 밑에서 통과한다. 강한 판정을 통과하면 오일러 판정도 통과하고, 페르마 판정은 통과하면서 강한 판정을 통과하지 못하는 밑에서는 n 의 약수가 나온다.
requires: [prime-number, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, divisibility, greatest-common-divisor, prime-power-divisors, even-and-odd, integers-modulo-n, group-of-units-modulo-n, order-modulo-n, euler-phi-function, strong-induction, squarefree-number, legendre-symbol, legendre-symbol-of-minus-one, jacobi-symbol, square-roots-modulo-n, fermat-pseudoprime, fermat-liars-subgroup, euler-liars-subgroup]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.7.1소절 The Miller-Rabin primality test, Lemma 4.8 과 그 증명, pp.148–149, Proposition 4.4 와 그 증명, pp.149–150; 4.7.6소절의 식 (4.56)과 그 증명, pp.164–165; Example 4.7.1, Example 4.7.2, pp.160–161; 4.6.2절, Algorithm 10, p.146; 4.7.3소절 Equivalence of Miller1 and Miller2 conditions, Proposition 4.6, p.156"
    checked: original
    note: "Lemma 4.8 은 소수 n 과 1 ≤ x < n 인 모든 x 에서 x^l ≡ 1 이거나 어떤 0 ≤ m < k 에서 x^{2^m l} ≡ −1 이라고 진술한다(출처의 l 이 이 항목의 m 이다). 증명은 x^{n−1} − 1 을 인수로 쪼갠다. 이 항목의 (4)는 1 이 되기 바로 앞의 값을 보아 (3)에서 얻는다. (1)의 '통과하면 페르마 판정도 통과한다'는 Proposition 4.4 의 증명의 뒷부분과 같다. (5)는 식 (4.56)의 증명에 나오는 위수의 논법이다. 출처는 a 의 위수를, 이 항목은 a 의 거듭제곱의 위수를 본다. 확인 질문 '법 9에서 강한 판정을 통과하는 밑을 모두 구하여라.'는 Example 4.7.1 의 표와 겹치고, 예시 '소수 13과 밑 2'는 Example 4.7.2 의 표의 한 줄과 겹친다. Algorithm 10 의 12줄은 a^{2^m l} 에서 1 을 뺀 수와 n 의 최대공약수가 1 도 n 도 아닌 m 이 있으면 합성수라고 답하고, Proposition 4.6 은 이 조건과 강한 판정의 조건을 잇는다. (3)이 최대공약수에서 약수를 얻는 것과 같은 발상이다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "1절 A probabilistic test, Theorem 1.1 의 집합 B, p.2"
    checked: original
    note: "출처는 (Z/nZ)^* 의 원소 x 로서 x^m = 1 이거나 어떤 0 ≤ i < k 에서 x^{m2^i} = −1 인 것 전체를 B 로 쓴다. 이 항목의 B(n) 이다."
  - ref: stein-elementary-number-theory
    loc: "2.4절, Algorithm 2.4.4 (Miller-Rabin Primality Test)와 그 증명, p.38; 3.4.3절 Factoring n Given d, Algorithm 3.4.5 와 그 설명, pp.64–65"
    checked: original
    note: "출처의 증명은 소수 n 이 합성수라는 답을 받지 않는다는 것을 k − 1, k − 2, … 로 내려가며 보인다. (4)와 같은 내용이다. Algorithm 3.4.5 는 서로소인 모든 a 에서 a^m ≡ 1 (mod n) 인 m 을 알 때 m 을 2 로 나누어 가며 gcd(a^{m/2} − 1, n) 으로 n = pq 의 인수를 찾는다. (3)을 지수가 n − 1 이 아닌 경우에 쓰는 보기이다."
  - ref: planetmath-dynamical-systems
    loc: "Miller-Rabin prime test, 11Y11-MillerRabinPrimeTest.tex:46–58, 71"
    checked: original
    note: "합성수 N 이 이 조건을 만족하면 밑 a 의 strong pseudoprime 이라 한다(58줄). 71줄은 어떤 밑에서 밀러–라빈 판정을 통과하면 그 밑의 솔로베이–슈트라센 판정도 통과한다고 증명 없이 적는다. (6)이 그 진술이고, 증명은 이 항목이 썼다."
  - ref: oi-wiki-primality-and-factoring
    loc: "Miller–Rabin 素性测试, prime.md:81–97, 115–119, 135"
    checked: original
    note: "출처는 소수에서 제곱이 1 인 수가 ±1 뿐이라는 것(二次探测定理)과 페르마의 소정리를 합쳐 판정을 만든다. 되풀이해 제곱하다가 1 의 자명하지 않은 제곱근을 만나면 소수가 아니라고 판단한다. (3)은 그 제곱근에서 약수까지 얻는다. 115–119줄은 이 항목의 정의와 같은 조건을 적고, 135줄은 a^{u2^i} ≡ −1 (mod p) 에서 a 의 위수를 보아 2^{i+1} | p − 1 을 얻는다. (5)와 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]], 정수의 거듭제곱 $a^k$($a^0 = 1$)은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 동치류 $[a]$와 $U(n)$은 [[integers-modulo-n|법 n의 정수]]와 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다. 페르마 판정과 오일러 판정을 통과한다는 것은 [[fermat-pseudoprime|페르마 유사소수]]와 [[euler-liars-subgroup|오일러 판정을 통과하는 밑의 군]], $F(n)$은 [[fermat-liars-subgroup|페르마 판정을 통과하는 밑의 군]], $E(n)$은 오일러 판정을 통과하는 밑의 군의 것이다.

$n \ge 3$이 홀수라 하자. $n - 1$은 짝수인 자연수이므로, 소수의 거듭제곱과 그 약수의 (5)에 의해 $k \ge 1$과 홀수인 자연수 $m$으로서
$$
n - 1 = 2^k m
$$
인 것이 하나씩 정해진다. 이 $k$, $m$을 쓴다.

**정의.** 정수 $a$에 대하여 $n$이 **밑 $a$의 강한 판정을 통과한다**(passes the strong test to base $a$)는 것은 다음 둘 가운데 하나가 성립한다는 뜻이다.

- $a^m \equiv 1 \pmod n$이다.
- $0 \le i \le k - 1$이고 $a^{2^i m} \equiv -1 \pmod n$인 정수 $i$가 있다.

$n$이 **밑 $a$의 강한 유사소수**(strong pseudoprime to base $a$)인 것은 정확히 $n$이 합성수이고 밑 $a$의 강한 판정을 통과할 때이다.

다음이 성립한다.

1. (밑의 동치류) $n$이 밑 $a$의 강한 판정을 통과하면 $\gcd(a, n) = 1$이고 $a^{n-1} \equiv 1 \pmod n$이다. $a \equiv a' \pmod n$이면, 밑 $a$의 강한 판정을 통과하는 것은 정확히 밑 $a'$의 강한 판정을 통과할 때이다. 따라서
   $$
   \begin{aligned}
   B(n) = \{&[a] \in U(n) : \\
   &n\text{이 밑 } a\text{의 강한} \\
   &\text{판정을 통과한다}\}
   \end{aligned}
   $$
   가 정해지고, 정수 $a$에 대하여 $[a] \in B(n)$인 것은 정확히 $n$이 밑 $a$의 강한 판정을 통과할 때이다.
2. (부호) $n$이 밑 $a$의 강한 판정을 통과하는 것은 정확히 밑 $-a$의 강한 판정을 통과할 때이다. $a \equiv 1$이거나 $a \equiv -1 \pmod n$이면 통과한다.
3. (통과하지 못하는 밑에서 나오는 약수) $N$, $K$, $u$가 자연수이고($N$은 짝수여도 되고 $u$도 짝수여도 된다) 정수 $x$가
   $$
   \begin{gathered}
   x^{2^K u} \equiv 1 \pmod N, \\
   x^u \not\equiv 1 \pmod N, \\
   x^{2^i u} \not\equiv -1 \pmod N \\
   (0 \le i \le K - 1)
   \end{gathered}
   $$
   을 만족한다고 하자. $0 \le i \le K - 1$인 $i$ 가운데 $y = x^{2^i u}$가 $y \not\equiv 1$, $y^2 \equiv 1 \pmod N$을 만족하는 것이 정확히 하나 있다. 그 $y$에 대하여 $y \not\equiv -1 \pmod N$이고
   $$
   \begin{gathered}
   1 < \gcd(y - 1, N) < N, \\
   1 < \gcd(y + 1, N) < N
   \end{gathered}
   $$
   이며, $N$은 합성수이다. 특히 $n$이 밑 $a$의 페르마 판정은 통과하고 강한 판정은 통과하지 못하면, $N = n$, $K = k$, $u = m$, $x = a$에서 이 조건이 성립하여 $n$의 약수가 나온다.
4. (소수) $n$이 소수이면 $n \nmid a$인 모든 정수 $a$에 대하여 $n$은 밑 $a$의 강한 판정을 통과하고 $B(n) = U(n)$이다. 따라서 $n \nmid a$인 어떤 $a$에서 통과하지 못하면 $n$은 합성수이다.
5. ($-1$이 나오는 자리와 소인수) $p$가 홀수인 소수이고 $u$가 자연수, $i \ge 0$이 정수라 하자. $x^{2^i u} \equiv -1 \pmod p$인 정수 $x$가 있으면 $2^{i+1} \mid p - 1$이다.
6. (세 판정의 관계) $n$이 밑 $a$의 강한 판정을 통과하면 밑 $a$의 오일러 판정도 통과한다. 곧
   $$
   B(n) \subseteq E(n) \subseteq F(n)
   $$
   이다.
:::

:::english
Composite numbers are those of the entry on prime numbers, congruence is that of the entry on congruence, $\gcd$ is that of the entry on the greatest common divisor, and the integer powers $a^k$ ($a^0 = 1$) are those of the entry on prime powers and their divisors. The class $[a]$ and $U(n)$ are those of the entries on the integers modulo $n$ and the group of units modulo $n$. Passing the Fermat test and the Euler test are as in the entries on Fermat pseudoprimes and on the group of bases passing the Euler test; $F(n)$ is that of the entry on the group of bases passing the Fermat test, and $E(n)$ is that of the entry on the group of bases passing the Euler test.

Let $n \ge 3$ be odd. Since $n - 1$ is an even natural number, (5) of the entry on prime powers and their divisors determines uniquely $k \ge 1$ and an odd natural number $m$ with
$$
n - 1 = 2^k m.
$$
We use these $k$, $m$.

**Definition.** For an integer $a$, $n$ **passes the strong test to base $a$** means that one of the following two holds.

- $a^m \equiv 1 \pmod n$.
- There is an integer $i$ with $0 \le i \le k - 1$ and $a^{2^i m} \equiv -1 \pmod n$.

The number $n$ is a **strong pseudoprime to base $a$** exactly when $n$ is composite and passes the strong test to base $a$.

The following hold.

1. (Classes of bases) If $n$ passes the strong test to base $a$, then $\gcd(a, n) = 1$ and $a^{n-1} \equiv 1 \pmod n$. If $a \equiv a' \pmod n$, then $n$ passes the strong test to base $a$ exactly when it passes the strong test to base $a'$. Hence
   $$
   \begin{aligned}
   B(n) = \{&[a] \in U(n) : n \text{ passes the} \\
   &\text{strong test to base } a\}
   \end{aligned}
   $$
   is well defined, and for an integer $a$, $[a] \in B(n)$ exactly when $n$ passes the strong test to base $a$.
2. (Sign) $n$ passes the strong test to base $a$ exactly when it passes the strong test to base $-a$. If $a \equiv 1$ or $a \equiv -1 \pmod n$, then $n$ passes.
3. (Divisors from a base that does not pass) Let $N$, $K$, $u$ be natural numbers ($N$ may be even, and so may $u$), and suppose that an integer $x$ satisfies
   $$
   \begin{gathered}
   x^{2^K u} \equiv 1 \pmod N, \\
   x^u \not\equiv 1 \pmod N, \\
   x^{2^i u} \not\equiv -1 \pmod N \\
   (0 \le i \le K - 1).
   \end{gathered}
   $$
   Among the $i$ with $0 \le i \le K - 1$ there is exactly one for which $y = x^{2^i u}$ satisfies $y \not\equiv 1$ and $y^2 \equiv 1 \pmod N$. For this $y$ we have $y \not\equiv -1 \pmod N$ and
   $$
   \begin{gathered}
   1 < \gcd(y - 1, N) < N, \\
   1 < \gcd(y + 1, N) < N,
   \end{gathered}
   $$
   and $N$ is composite. In particular, if $n$ passes the Fermat test to base $a$ but does not pass the strong test to base $a$, then these conditions hold with $N = n$, $K = k$, $u = m$, $x = a$, and a divisor of $n$ is obtained.
4. (Primes) If $n$ is prime, then $n$ passes the strong test to base $a$ for every integer $a$ with $n \nmid a$, and $B(n) = U(n)$. Hence if $n$ does not pass for some $a$ with $n \nmid a$, then $n$ is composite.
5. (Where $-1$ occurs, and the prime factors) Let $p$ be an odd prime, $u$ a natural number and $i \ge 0$ an integer. If there is an integer $x$ with $x^{2^i u} \equiv -1 \pmod p$, then $2^{i+1} \mid p - 1$.
6. (Relation of the three tests) If $n$ passes the strong test to base $a$, then it passes the Euler test to base $a$. That is,
   $$
   B(n) \subseteq E(n) \subseteq F(n).
   $$
:::

## 직관

$a^{n-1}$을 구하는 길을 둘로 나누어 봅니다. 먼저 $a^m$을 구하고, 그 뒤로는 제곱만 $k$번 합니다. 그러면
$$
a^m,\ a^{2m},\ a^{4m},\ \dots,\ a^{2^k m} = a^{n-1}
$$
이라는 열이 생깁니다. 한 번 $1$이 되면 그 뒤는 모두 $1$입니다.

$n$이 소수라면 마지막 수는 $1$입니다. 처음부터 $1$이 아니었다면 어디선가 처음으로 $1$이 되었을 것이고, 그 바로 앞의 수는 제곱해서 $1$이 되는 수입니다. 소수를 법으로 하면 그런 수는 $1$과 $-1$뿐이므로 바로 앞의 수는 $-1$이어야 합니다. 강한 판정은 이 모양을 확인합니다. "처음부터 $1$이거나, 도중에 $-1$이 나온다."

모양이 다르게 깨지는 방법은 둘입니다. 끝이 $1$이 아니면 페르마 판정에서 이미 걸립니다. 끝은 $1$인데 $1$ 바로 앞이 $-1$이 아니면, $1$도 $-1$도 아닌 $1$의 제곱근 $y$를 손에 넣은 것입니다. 그러면 $n$은 $(y - 1)(y + 1)$을 나누지만 두 인수 어느 쪽도 나누지 않으므로, $n$의 인수가 두 쪽에 나뉘어 있습니다. (3)이 이것입니다. 지수 $2^K u$를 $n - 1$로 한정하지 않은 것은, 모든 단원을 $1$로 보내는 다른 지수를 알 때도 같은 방법으로 약수를 얻을 수 있기 때문입니다.

(5)는 $-1$이 몇 번째에 나올 수 있는지를 소인수가 제한한다는 말입니다. 법 $p$에서 $i$번 제곱한 뒤에 $-1$이 나오려면 $p - 1$이 $2$로 $i + 1$번 나누어져야 합니다. $n$의 소인수가 여럿이면 모든 소인수가 같은 $i$에서 $-1$을 내야 하므로, 이 조건은 소인수가 많을수록 까다롭습니다.

(6)은 강한 판정에서 드러나지 않는 밑은 앞의 두 판정에서도 드러나지 않는다는 뜻입니다. 그런데 $E(n)$과 $F(n)$은 부분군이지만 $B(n)$은 부분군이 아닐 수 있습니다(아래 반례 '법 65에서 8과 18').

## 증명

:::idea
(3)은 값이 $1$이 되는 첫 번호 바로 앞을 본다. (5)는 $x^u$의 위수가 정확히 $2^{i+1}$이라는 것이다. (6)은 $n$의 소인수가 모두 $1 + 2^{i+1}d$ 꼴이라는 (5)를 써서, 소인수를 하나씩 곱하며 야코비 기호와 $d$의 홀짝을 함께 따라간다.
:::

:::hint
(3)에서 $x^{2^j u} \equiv 1 \pmod N$인 $j$ 가운데 가장 작은 것을 $j_0$이라 하면 $j_0 \ge 1$이다. $j_0 - 1$에서는 무엇이 성립하는가?
:::

:::hint
(6)에서 소수 $\ell = 1 + 2^{i+1}d$가 $n$을 나누면 $\left(\frac{a}{\ell}\right) \equiv a^{2^i d} \pmod \ell$이다. 이 식을 $m$제곱해 보아라. $m$은 홀수이다.
:::

:::proof
"거듭제곱의 ($i$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($i$)이다. $j \ge 0$에서 $(x^{2^j u})^2 = x^{2^{j+1}u}$이고(거듭제곱의 (1)), $1^2 = (-1)^2 = 1$이다. $n$이 홀수이고 $n \ge 3$이므로 $1 \not\equiv -1 \pmod n$이다.

**(1)** $a^m \equiv 1$이면 $a^{n-1} = (a^m)^{2^k} \equiv 1 \pmod n$이다. $0 \le i \le k - 1$이고 $a^{2^i m} \equiv -1$이면 $a^{2^{i+1}m} \equiv 1$이고 $i + 1 \le k$이므로 $a^{n-1} = (a^{2^{i+1}m})^{2^{k-i-1}} \equiv 1 \pmod n$이다. 어느 경우에나 $\gcd(a, n) = 1$이다([[fermat-pseudoprime|페르마 유사소수]]의 (1)). $a \equiv a' \pmod n$이면 [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 두 밑의 조건이 같다. 나머지는 단원군의 (1)에서 나온다.

**(2)** $m$이 홀수이므로 $(-a)^m = -a^m$이다. $i \ge 1$이면 $2^i m$이 짝수이므로 $(-a)^{2^i m} = a^{2^i m}$이다. 밑 $a$에서 통과한다고 하자. $a^m \equiv 1$이면 $(-a)^m \equiv -1$이고, $a^m \equiv -1$이면 $(-a)^m \equiv 1$이며, $i \ge 1$이고 $a^{2^i m} \equiv -1$이면 $(-a)^{2^i m} \equiv -1$이다. 어느 경우에나 밑 $-a$에서 통과한다. $-(-a) = a$이므로 역도 성립한다. $1^m = 1$이므로 밑 $1$에서 통과하고, 따라서 밑 $-1$에서도 통과한다. 합동인 밑은 (1)이다.

**(3)** $x^{2^j u} \equiv 1 \pmod N$이고 $0 \le j \le K$인 정수 $j$ 전체의 집합은 $K$를 원소로 가지므로 [[well-ordering-principle|정렬 원리]]의 (가)에 의해 최소 원소 $j_0$이 있다. $x^u \not\equiv 1$이므로 $j_0 \ge 1$이다. $i = j_0 - 1$, $y = x^{2^i u}$라 하면 $0 \le i \le K - 1$, $y \not\equiv 1$이고 $y^2 = x^{2^{j_0}u} \equiv 1 \pmod N$이다. 가정에 의해 $y \not\equiv -1$이다.

$0 \le j \le K - 1$인 다른 $j$를 보자. $j \ge j_0$이면 $x^{2^j u} = (x^{2^{j_0}u})^{2^{j-j_0}} \equiv 1$이고, $j < i$이면 $j + 1 < j_0$이므로 $(x^{2^j u})^2 = x^{2^{j+1}u} \not\equiv 1$이다. 따라서 조건을 만족하는 $i$는 하나뿐이다. 부등식과 $N$이 합성수라는 것은 [[square-roots-modulo-n|법 n에서 1의 제곱근의 개수]]의 (6)이다. $a^{n-1} = a^{2^k m} \equiv 1$이고 밑 $a$의 강한 판정을 통과하지 못하면 $N = n$, $K = k$, $u = m$, $x = a$에서 가정이 모두 성립한다.

**(4)** $n$이 소수이고 $n \nmid a$이면 페르마 유사소수의 (4)의 (i)에 의해 $a^{n-1} \equiv 1 \pmod n$이다. 강한 판정을 통과하지 못하면 (3)에 의해 $n$이 합성수가 되어 모순이다. 단원군의 (1)과 (6)에 의해 $[a] \in U(n)$인 것은 정확히 $n \nmid a$일 때이므로 $B(n) = U(n)$이다.

**(5)** $z = x^u$라 하면 $z^{2^i} \equiv -1$이고 $z^{2^{i+1}} \equiv 1 \pmod p$이다. 페르마 유사소수의 (1)에 의해 $\gcd(z, p) = 1$이므로 $d = \operatorname{ord}_p(z)$가 정해지고, [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $d \mid 2^{i+1}$이다. 거듭제곱의 (3)에 의해 $d = 2^j$, $0 \le j \le i + 1$이다. $j \le i$이면 $d \mid 2^i$여서 $z^{2^i} \equiv 1$이고 $1 \equiv -1 \pmod p$가 되는데, $p \ge 3$이므로 모순이다. 따라서 $d = 2^{i+1}$이다. 위수의 (4)와 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $d \mid \varphi(p) = p - 1$이다.

**(6)** $E(n) \subseteq F(n)$은 [[euler-liars-subgroup|오일러 판정을 통과하는 밑의 군]]의 (2)이다. $n$이 밑 $a$의 강한 판정을 통과한다고 하자. (1)에 의해 $\gcd(a, n) = 1$이고, $n - 1 = 2 \cdot 2^{k-1}m$이므로
$$
a^{2^{k-1}m} \equiv \left(\frac{a}{n}\right) \pmod n
$$
을 보이면 된다. "야코비의 ($i$)"는 [[jacobi-symbol|야코비 기호]]의 ($i$)이다.

(경우 1) $a^m \equiv 1 \pmod n$이라 하자. 왼쪽은 $(a^m)^{2^{k-1}} \equiv 1$이다. $J = \left(\frac{a}{n}\right)$이라 하면 $\gcd(a, n) = 1$이므로 $J$는 $1$이거나 $-1$이고(야코비의 (1), (5)의 (iii)), $m$이 홀수이므로 $J^m = J$이다. 야코비의 (5)의 (ii)를 되풀이해 쓰면 $J^m = \left(\frac{a^m}{n}\right)$이고, 이것은 (5)의 (i), (iv)에 의해 $\left(\frac{1}{n}\right) = 1$이다. 따라서 $J = 1$이다.

(경우 2) $0 \le i \le k - 1$이고 $a^{2^i m} \equiv -1 \pmod n$이라 하자. 다음 명제를 $M$에 대한 [[strong-induction|강한 귀납법]]으로 보인다: $M$이 홀수인 자연수이고 $M$의 소인수가 모두 $n$을 나누면
$$
M = 1 + 2^{i+1}d, \qquad \left(\frac{a}{M}\right) = (-1)^d
$$
인 정수 $d \ge 0$이 있다. $M = 1$이면 $d = 0$이다. $M \ge 3$이면 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 소인수 $\ell$이 있고 $M = \ell M''$이라 하면, $M''$은 $M$보다 작은 홀수인 자연수이고 그 소인수도 모두 $n$을 나눈다. 귀납 가정에 의해 $M'' = 1 + 2^{i+1}d''$, $\left(\frac{a}{M''}\right) = (-1)^{d''}$이다. $\ell \mid n$이므로 $a^{2^i m} \equiv -1 \pmod \ell$이고, (5)에 의해 $\ell = 1 + 2^{i+1}d'$인 자연수 $d'$이 있다. $\ell = 2 \cdot 2^i d' + 1$이므로 [[legendre-symbol|르장드르 기호]]의 (3)에 의해 $\left(\frac{a}{\ell}\right) \equiv a^{2^i d'} \pmod \ell$이다. $\gcd(a, \ell) = 1$이므로 왼쪽은 $1$이거나 $-1$이고, $m$이 홀수이므로 $m$제곱해도 그대로이다. 따라서
$$
\begin{aligned}
\left(\frac{a}{\ell}\right) &\equiv \left(a^{2^i d'}\right)^m \\
&= \left(a^{2^i m}\right)^{d'} \equiv (-1)^{d'} \pmod \ell
\end{aligned}
$$
이다. 양쪽이 $1$이나 $-1$이고 $1 \not\equiv -1 \pmod \ell$이므로 $\left(\frac{a}{\ell}\right) = (-1)^{d'}$이다. 두 식을 곱하면
$$
\begin{aligned}
M &= 1 + 2^{i+1}d, \\
d &= d' + d'' + 2^{i+1}d'd''
\end{aligned}
$$
이다. $2^{i+1}d'd''$은 짝수이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (1)과 야코비의 (3)의 (ii)에 의해 $(-1)^d = (-1)^{d'}(-1)^{d''} = \left(\frac{a}{M}\right)$이다. 명제가 증명되었다.

$M = n$에 쓰면 $n = 1 + 2^{i+1}d$, $\left(\frac{a}{n}\right) = (-1)^d$이다. $2^{i+1}d = n - 1 = 2^{i+1} \cdot 2^{k-1-i}m$이므로 $d = 2^{k-1-i}m$이고
$$
\begin{aligned}
a^{2^{k-1}m} &= \left(a^{2^i m}\right)^{2^{k-1-i}} \\
&\equiv (-1)^{2^{k-1-i}} \pmod n
\end{aligned}
$$
이다. $m$이 홀수이므로 $2^{k-1-i}$과 $d = 2^{k-1-i}m$은 홀짝이 같다. 따라서 오른쪽은 $(-1)^d = \left(\frac{a}{n}\right)$이다.
:::

## 예시와 반례

:::example[소수 13과 밑 2]
$13 - 1 = 2^2 \cdot 3$이므로 $k = 2$, $m = 3$입니다. $2^3 = 8$이고 $8^2 = 64 \equiv 12 \equiv -1 \pmod{13}$이므로 $i = 1$에서 통과합니다. $13$은 소수이므로 (4)가 말하는 대로입니다.
:::

:::example[85를 밑 2에서 보기]
$85 - 1 = 2^2 \cdot 21$이므로 $k = 2$, $m = 21$입니다. $2^8 = 256 \equiv 1 \pmod{85}$이므로 $2^{21} = 2^{16} \cdot 2^5 \equiv 32$이고, $32^2 = 1024 \equiv 4$, $4^2 = 16$입니다. $a^{84} \equiv 16 \not\equiv 1$이므로 페르마 판정에서 이미 통과하지 못하고, (1)에 의해 강한 판정도 통과하지 못합니다. 이때는 (3)의 가정 $x^{2^K u} \equiv 1$이 없어서 (3)으로는 약수가 나오지 않습니다.
:::

:::example[91을 밑 3에서 보고 약수 얻기]
$91 - 1 = 2 \cdot 45$이므로 $k = 1$, $m = 45$입니다. $3^6 = 729 \equiv 1 \pmod{91}$이므로 $3^{45} = (3^6)^7 \cdot 3^3 \equiv 27$이고 $27^2 = 729 \equiv 1$입니다. $91$은 밑 $3$의 페르마 판정을 통과합니다. 그러나 $27$은 $1$도 $-1$도 아니므로 강한 판정은 통과하지 못합니다. (3)에 의해 $\gcd(26, 91) = 13$, $\gcd(28, 91) = 7$이고, $91 = 7 \cdot 13$입니다.
:::

:::counterexample[법 65에서 8과 18]
$B(n)$은 곱에 닫혀 있지 않을 수 있습니다. $65 - 1 = 2^6 \cdot 1$이므로 $k = 6$, $m = 1$입니다. $8^2 = 64 \equiv -1$이고 $18^2 = 324 \equiv 64 \equiv -1 \pmod{65}$이므로 $8$과 $18$은 통과합니다. $8 \cdot 18 = 144 \equiv 14$인데 $14 \not\equiv 1$, $14 \not\equiv -1$이고 $14^2 = 196 \equiv 1 \pmod{65}$입니다. 그 뒤로는 제곱해도 $1$이므로 $-1$이 나오지 않고, $14$는 통과하지 못합니다. $8$과 $18$은 둘 다 한 번 제곱해 $-1$이 되는데 곱하면 두 $-1$이 서로 지워집니다.
:::

:::counterexample[341은 밑 2에서 오일러 판정도 통과하지 못한다]
$F(n)$과 $E(n)$은 다를 수 있습니다. $341 - 1 = 2^2 \cdot 85$이고 $2^{10} \equiv 1 \pmod{341}$이므로 $2^{85} \equiv 2^5 = 32$, $2^{170} \equiv 1$입니다. 페르마 판정은 통과합니다. $\left(\frac{2}{341}\right) = \left(\frac{2}{11}\right)\left(\frac{2}{31}\right) = -1$이고 $2^{170} \not\equiv -1$이므로 오일러 판정은 통과하지 못하고, (6)에 의해 강한 판정도 통과하지 못합니다. 실제로 $32$와 $32^2 \equiv 1$ 가운데 $-1$과 합동인 것이 없습니다.
:::

## 확인 질문

:::check[법 9에서 강한 판정을 통과하는 밑을 모두 구하여라.]
$9 - 1 = 2^3 \cdot 1$이므로 $k = 3$, $m = 1$입니다. (1)에 의해 $9$와 서로소인 $1, 2, 4, 5, 7, 8$만 보면 됩니다. $a \equiv 1$이거나 $a$, $a^2$, $a^4$ 가운데 $-1$과 합동인 것이 있어야 합니다. (5)를 $p = 3$에 쓰면 $2^{i+1} \mid 2$이므로 $i = 0$에서만 $-1$이 나올 수 있습니다. 따라서 통과하는 것은 $a \equiv 1$과 $a \equiv -1$, 곧 $1$과 $8$뿐입니다.
:::

:::check[n ≡ 3 (mod 4) 이면 강한 판정은 어떤 꼴이 됩니까? 오일러 판정과 비교하여라.]
$n - 1$이 $4$로 나누어지지 않으므로 $k = 1$이고 $n = 2m + 1$입니다. 강한 판정은 "$a^m \equiv 1$이거나 $a^m \equiv -1$"이 됩니다. (6)에 의해 이때 $a^m$은 저절로 야코비 기호와 같습니다. 거꾸로 오일러 판정을 통과하면 $a^m$은 $1$이거나 $-1$과 합동입니다. 따라서 $n \equiv 3 \pmod 4$이면 $B(n) = E(n)$입니다.
:::
