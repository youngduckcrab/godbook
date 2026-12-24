---
title: 오일러 판정을 통과하는 밑의 군
title_en: The Group of Bases Passing the Euler Test
aliases: [오일러 판정, 오일러 유사소수, 오일러 거짓말쟁이의 부분군, 야코비 기호로 하는 소수 판정, Euler pseudoprime, Euler liars, Euler non-witness]
kind: theorem
field: number-theory
msc: ["11Y11", "11A15"]
level: undergrad
summary: 3 이상인 홀수 n 과 서로소인 밑 a 에서, a 의 거듭제곱(지수는 n − 1 의 절반)이 야코비 기호와 법 n 으로 합동이면 n 이 밑 a 의 오일러 판정을 통과한다고 한다. 통과하는 밑의 동치류 전체는 페르마 판정을 통과하는 밑의 군의 부분군이다. n 이 합성수이면 이 부분군은 단원군 전체가 아니므로 원소의 개수가 φ(n) 의 절반 이하이고, 카마이클 수도 예외가 아니다.
requires: [prime-number, congruence-modulo-n, congruence-arithmetic, greatest-common-divisor, prime-power-divisors, integers-modulo-n, group-of-units-modulo-n, order-modulo-n, euler-phi-function, euler-phi-is-multiplicative, coprime-to-modulus, quadratic-residue, legendre-symbol, jacobi-symbol, chinese-remainder-theorem, subgroup, subgroup-criteria, laws-of-exponents, squarefree-number, fermat-pseudoprime, fermat-liars-subgroup, carmichael-number, korselt-criterion]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.5절 Solovay-Strassen primality testing 과 Example 4.5.1, p.138; 4.5.1소절 The Solovay-Strassen primality test, Proposition 4.2 와 그 증명, pp.140–143, Proposition 4.3 과 그 증명, pp.143–144; 4.2절 Lucas theorem, Theorem 4.3, pp.131–132"
    checked: original
    note: "Proposition 4.2 의 증명은 a^{(n−1)/2} 가 야코비 기호와 합동인 단원의 집합 C_n 이 U_n 의 부분군이고((a)), U_n 과 같지 않으며((b)), 그래서 |C_n| ≤ |U_n|/2 라는 것이다((c)). (2)와 (4)가 이 길을 따른다. 출처의 (b)는 첫째 소인수의 지수가 1 인 경우와 2 이상인 경우를 나눈다. 1 인 경우는 원시근 g 를 골라 a ≡ g (mod p_1), a ≡ 1 (mod Q) 로 두고, 이 항목의 (4)는 같은 a 를 이차비잉여로 만든다. 2 이상인 경우는 φ(p_1^{a_1}) 이 n − 1 을 나누게 되어 어긋난다는 것인데, 이 항목은 그것을 코르셀트의 판정법을 인용해 줄인다. Example 4.5.1 은 밑 2 에서 n = 1387, 561, 63 을 살피며, 예시 '법 561에서 밑 2와 5'의 밑 2 부분이 그 (b)와 겹친다. Proposition 4.3 은 통과하지 못하는 단원 b 를 하나 잡아 C_n b 가 통과하지 못하는 쪽에 든다는 것으로 같은 어림을 라그랑주 정리 없이 얻는다. Theorem 4.3 의 증명도 a ≡ g (mod p), a ≡ 1 (mod n/p) 인 원소를 쓴다."
  - ref: planetmath-dynamical-systems
    loc: "Solovay-Strassen test, 11Y11-SolovayStrassenTest.tex:57–61, 69–117; Euler pseudoprime, 11A51-EulerPseudoprime.tex:46–50"
    checked: original
    note: "첫 문서는 홀수 n 이 소수인 것과 1 < a < n, (a, n) = 1 인 모든 a 에서 합동식이 성립하는 것이 같다고 적고(57–61줄), 합성수이면 단원의 적어도 절반이 합동식을 만족하지 않는다는 정리를 증명한다(69–117줄). 제곱 인수가 없는 경우의 증명은 (4)의 증명과 같은 원소를 쓴다. 제곱 인수가 있으면 a = 1 + n/p 를 쓴다. 둘째 문서는 오일러 유사소수를 합성수로서 합동식을 만족하는 수로 정의하고 561 이 밑 2 의 오일러 유사소수임을 계산한다. 서로소라는 조건은 적지 않는다. 이 항목은 그것을 정의에 넣는다. 반례 '법 9에서 밑 3'이 그 까닭이다. 같은 문서의 48줄은 야코비 기호를 보지 않고 1 이나 −1 과 합동인지만 보는 느슨한 정의에서는 341 도 Euler pseudoprime 이 된다고 적는다. 확인 질문 '오일러 판정에서 야코비 기호를 구하지 않고 a^m 이 1 이나 −1 과 합동인지만 보면, 341 은 밑 2 에서 어떻게 됩니까?'와 같은 내용이다. 50줄은 오일러 유사소수가 페르마 유사소수라고 증명 없이 적는다. (2)의 E(n) ⊆ F(n) 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]], 정수의 거듭제곱 $a^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $\left(\frac{a}{n}\right)$은 [[jacobi-symbol|야코비 기호]], 동치류 $[a]$는 [[integers-modulo-n|법 n의 정수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 부분군은 [[subgroup|부분군]]의 것이다. $F(n)$은 [[fermat-liars-subgroup|페르마 판정을 통과하는 밑의 군]]의 부분군, 곧 $a^{n-1} \equiv 1 \pmod n$인 $[a] \in U(n)$ 전체이다.

$n \ge 3$이 홀수이고 $m$이 $n = 2m + 1$인 자연수라 하자.

**정의.** 정수 $a$에 대하여 $n$이 **밑 $a$의 오일러 판정을 통과한다**(passes the Euler test to base $a$)는 것은 정확히
$$
\begin{gathered}
\gcd(a, n) = 1 \text{이고} \\
a^m \equiv \left(\frac{a}{n}\right) \pmod n
\end{gathered}
$$
일 때이다. $n$이 **밑 $a$의 오일러 유사소수**(Euler pseudoprime to base $a$)인 것은 정확히 $n$이 합성수이고 밑 $a$의 오일러 판정을 통과할 때이다.

다음이 성립한다.

1. (밑의 동치류) $a \equiv a' \pmod n$이면, $n$이 밑 $a$의 오일러 판정을 통과하는 것은 정확히 밑 $a'$의 오일러 판정을 통과할 때이다. 따라서
   $$
   \begin{aligned}
   E(n) = \{&[a] \in U(n) : \\
   &a^m \equiv \left(\tfrac{a}{n}\right) \pmod n\}
   \end{aligned}
   $$
   이 정해지고, 정수 $a$에 대하여 $[a] \in E(n)$인 것은 정확히 $n$이 밑 $a$의 오일러 판정을 통과할 때이다.
2. (부분군) $E(n)$은 $U(n)$의 부분군이고 $E(n) \subseteq F(n)$이다. 곧 밑 $a$의 오일러 판정을 통과하면 밑 $a$의 페르마 판정도 통과한다.
3. (소수) $n$이 소수이면 $E(n) = U(n)$이다.
4. (합성수) $n$이 합성수이면 $E(n) \ne U(n)$이고
   $$
   2|E(n)| \le \varphi(n)
   $$
   이다. $n$이 카마이클 수여도 그렇다. 따라서 $n$이 소수인 것은 정확히 $E(n) = U(n)$일 때이다.
:::

:::english
Composite numbers are those of the entry on prime numbers, congruence is that of the entry on congruence, $\gcd$ is that of the entry on the greatest common divisor, and the integer powers $a^k$ are those of the entry on prime powers and their divisors. The symbol $\left(\frac{a}{n}\right)$ is the Jacobi symbol, the class $[a]$ is that of the entry on the integers modulo $n$, $U(n)$ is the group of units modulo $n$, $\varphi$ is Euler's phi function, and subgroups are those of the entry on subgroups. The set $F(n)$ is the subgroup of the entry on the group of bases passing the Fermat test, that is, the set of all $[a] \in U(n)$ with $a^{n-1} \equiv 1 \pmod n$.

Let $n \ge 3$ be odd and let $m$ be the natural number with $n = 2m + 1$.

**Definition.** For an integer $a$, $n$ **passes the Euler test to base $a$** exactly when
$$
\begin{gathered}
\gcd(a, n) = 1 \text{ and} \\
a^m \equiv \left(\frac{a}{n}\right) \pmod n.
\end{gathered}
$$
The number $n$ is an **Euler pseudoprime to base $a$** exactly when $n$ is composite and passes the Euler test to base $a$.

The following hold.

1. (Classes of bases) If $a \equiv a' \pmod n$, then $n$ passes the Euler test to base $a$ exactly when it passes the Euler test to base $a'$. Hence
   $$
   \begin{aligned}
   E(n) = \{&[a] \in U(n) : \\
   &a^m \equiv \left(\tfrac{a}{n}\right) \pmod n\}
   \end{aligned}
   $$
   is well defined, and for an integer $a$, $[a] \in E(n)$ exactly when $n$ passes the Euler test to base $a$.
2. (A subgroup) $E(n)$ is a subgroup of $U(n)$ and $E(n) \subseteq F(n)$. That is, if $n$ passes the Euler test to base $a$, then it passes the Fermat test to base $a$.
3. (Primes) If $n$ is prime, then $E(n) = U(n)$.
4. (Composite numbers) If $n$ is composite, then $E(n) \ne U(n)$ and
   $$
   2|E(n)| \le \varphi(n).
   $$
   This holds even if $n$ is a Carmichael number. Hence $n$ is prime exactly when $E(n) = U(n)$.
:::

## 직관

페르마 판정은 $a^{n-1}$이 $1$인지만 봅니다. $n = 2m + 1$이면 $a^{n-1}$은 $a^m$의 제곱이므로, 제곱하기 전의 수 $a^m$을 보면 더 많은 것을 알 수 있습니다. $n$이 소수이면 $a^m$은 $1$이거나 $-1$이고, 오일러 판정법에 의해 어느 쪽인지까지 르장드르 기호가 정해 줍니다.

합성수에는 르장드르 기호가 없지만 야코비 기호가 있습니다. 야코비 기호는 $n$이 소수인지 몰라도 계산할 수 있습니다. 그래서 $a^m$과 야코비 기호를 따로 구해 견주어 볼 수 있고, 둘이 다르면 $n$은 소수가 아닙니다.

이 판정이 카마이클 수까지 드러내는 까닭은 두 수가 소인수를 다르게 다루기 때문입니다. $n = pQ$일 때 $a$를 법 $Q$에서는 $1$로, 법 $p$에서는 이차비잉여로 잡으면 야코비 기호는 $-1$이 됩니다. $-1$과 합동이려면 법 $p$에서도 법 $Q$에서도 $-1$이어야 하는데, 법 $Q$에서 $a^m$은 $1$입니다. 이 $a$ 하나로 $E(n)$이 $U(n)$ 전체가 아니게 되고, 부분군이므로 절반 이하로 떨어집니다.

정의에 $\gcd(a, n) = 1$을 넣은 것에도 까닭이 있습니다. $a$와 $n$이 서로소가 아니면 야코비 기호가 $0$인데, $a^m$도 $n$의 배수일 수 있습니다. 그러면 합동식은 성립하지만 $a$는 $n$과 $1$보다 큰 공약수를 가지므로 $n$이 소수처럼 행동한 것이 아닙니다.

## 증명

:::idea
(2)는 $a^m$과 야코비 기호가 둘 다 곱셈을 지킨다는 것에서 나온다. (4)는 $E(n) = U(n)$이라고 하면 $n$이 카마이클 수가 되어 서로 다른 소수의 곱이라는 것을 먼저 쓰고, 중국인의 나머지 정리로 어긋나는 밑을 만든다.
:::

:::hint
$E(n) = U(n)$이면 $F(n) = U(n)$이다. 합성수 $n$에서 이것은 무슨 뜻인가?
:::

:::hint
$n = pQ$이고 $\gcd(p, Q) = 1$일 때, 야코비 기호가 $-1$이면서 법 $Q$로 $1$과 합동인 $a$를 찾아 보아라.
:::

:::proof
"야코비의 ($i$)"는 [[jacobi-symbol|야코비 기호]]의 ($i$)이다.

**(1)** $a \equiv a' \pmod n$이면 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (1)에 의해 $\gcd(a, n) = 1$인 것은 정확히 $\gcd(a', n) = 1$일 때이고, [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $a^m \equiv a'^m \pmod n$이며, 야코비의 (5)의 (i)에 의해 두 야코비 기호가 같다. 따라서 조건은 동치류에만 달려 있다. 단원군의 (1)에 의해 $[a] \in U(n)$인 것은 정확히 $\gcd(a, n) = 1$일 때이므로 나머지가 따라 나온다.

**(2)** $1^m = 1 = \left(\frac{1}{n}\right)$이므로(야코비의 (5)의 (iv)) $[1] \in E(n)$이다. $[a], [b] \in E(n)$이라 하자. [[order-modulo-n|법 n에서의 위수]]의 (10)과 [[laws-of-exponents|지수법칙]]의 (4)에 의해 아벨군 $U(n)$에서 $[(ab)^m] = ([a][b])^m = [a]^m [b]^m = [a^m b^m]$이다. 따라서 야코비의 (5)의 (ii)에 의해
$$
\begin{aligned}
(ab)^m &\equiv a^m b^m \\
&\equiv \left(\frac{a}{n}\right)\left(\frac{b}{n}\right) \\
&= \left(\frac{ab}{n}\right) \pmod n
\end{aligned}
$$
이고 $[a][b] = [ab] \in E(n)$이다. $U(n)$은 유한군이므로 [[subgroup-criteria|부분군 판정법]]의 (4)에 의해 $E(n)$은 부분군이다.

$[a] \in E(n)$이면 $\gcd(a, n) = 1$이므로 야코비의 (1)과 (5)의 (iii)에 의해 $\left(\frac{a}{n}\right)$은 $1$이거나 $-1$이고 그 제곱은 $1$이다. $n - 1 = 2m$이므로 $a^{n-1} = (a^m)^2 \equiv 1 \pmod n$이다. 곧 $[a] \in F(n)$이다.

**(3)** $n$이 소수이고 $[a] \in U(n)$이라 하자. 야코비의 (2)에 의해 $\left(\frac{a}{n}\right)$은 르장드르 기호이고, [[legendre-symbol|르장드르 기호]]의 (3)에 의해 $a^m \equiv \left(\frac{a}{n}\right) \pmod n$이다. 따라서 $[a] \in E(n)$이다.

**(4)** $n$이 합성수이고 $E(n) = U(n)$이라고 가정하자. (2)에 의해 $F(n) = U(n)$이므로 [[carmichael-number|카마이클 수]]의 (1)에 의해 $n$은 카마이클 수이고, [[korselt-criterion|코르셀트의 판정법]]의 (3)에 의해 $n$은 제곱 인수가 없는 수이다. [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $n$의 소인수 $p$가 있다. $n = pQ$라 하자. $n$이 홀수이므로 $p$와 $Q$는 홀수이고, $n$이 소수가 아니므로 $Q \ne 1$이어서 $Q \ge 3$이다. $p \mid Q$이면 $p^2 \mid n$이 되므로 $p \nmid Q$이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(p, Q) = 1$이다.

[[quadratic-residue|이차잉여]]의 (6)의 (iii)에 의해 법 $p$의 이차비잉여 $g$가 있다. [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (1)에 의해
$$
\begin{gathered}
a \equiv g \pmod p, \\
a \equiv 1 \pmod Q
\end{gathered}
$$
인 정수 $a$가 있다. $p \nmid g$이므로 $\gcd(g, p) = 1$이고, 법과 서로소인 수의 성질의 (1)에 의해 $\gcd(a, p) = 1$, $\gcd(a, Q) = 1$이다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (1)에 의해 $\gcd(a, n) = 1$이다. 야코비의 (3)의 (ii)와 (2), (5)의 (i), (iv)에 의해
$$
\begin{aligned}
\left(\frac{a}{n}\right) &= \left(\frac{a}{p}\right)\left(\frac{a}{Q}\right) \\
&= \left(\frac{g}{p}\right)\left(\frac{1}{Q}\right) = -1
\end{aligned}
$$
이다. 가정에 의해 $[a] \in E(n)$이므로 $a^m \equiv -1 \pmod n$이고, $Q \mid n$이므로 $a^m \equiv -1 \pmod Q$이다. 한편 $a \equiv 1 \pmod Q$이므로 $a^m \equiv 1 \pmod Q$이다. 따라서 $1 \equiv -1 \pmod Q$, 곧 $Q \mid 2$인데 $Q \ge 3$이므로 모순이다.

그러므로 $E(n) \ne U(n)$이다. (2)와 페르마 판정을 통과하는 밑의 군의 (3)에 의해 $2|E(n)| \le \varphi(n)$이다. 마지막 문장은 이것과 (3)에서 나온다($n \ge 3$은 소수이거나 합성수이다).
:::

## 예시와 반례

:::example[법 15에서 두 판정의 비교]
$15 = 2 \cdot 7 + 1$이므로 $m = 7$입니다. $15$와 서로소인 밑 가운데 페르마 판정을 통과하는 것은 $1, 4, 11, 14$의 동치류입니다($a^2 \equiv 1 \pmod{15}$인 것들이고, 이때 $a^{14} \equiv 1$입니다). 이들에서는 $a^7 = (a^2)^3 a \equiv a$입니다. $4$와 $11$은 법 $15$로 $1$도 $-1$도 아니므로 오일러 판정을 통과하지 못합니다. $1$은 통과하고, $14 \equiv -1$은 $\left(\frac{-1}{15}\right) = \left(\frac{-1}{3}\right)\left(\frac{-1}{5}\right) = (-1) \cdot 1 = -1$이므로 통과합니다. (2)에 의해 다른 밑은 볼 필요가 없고
$$
E(15) = \{[1], [14]\}
$$
입니다. $F(15)$는 원소가 $4$개, $U(15)$는 $8$개입니다.
:::

:::example[법 561에서 밑 2와 5]
$561 = 3 \cdot 11 \cdot 17$은 카마이클 수여서 서로소인 모든 밑의 페르마 판정을 통과합니다. $561 = 2 \cdot 280 + 1$이므로 $m = 280$입니다.

밑 $2$에서는 $2^{280} \equiv 1 \pmod{561}$이고
$$
\begin{aligned}
\left(\tfrac{2}{561}\right) &= \left(\tfrac{2}{3}\right)\left(\tfrac{2}{11}\right)\left(\tfrac{2}{17}\right) \\
&= (-1)(-1) \cdot 1 = 1
\end{aligned}
$$
이므로 통과합니다. 밑 $5$에서는 $5^{280} \equiv 67 \pmod{561}$입니다. $67$은 법 $561$로 $1$도 $-1$도 아니므로 통과하지 못합니다. 카마이클 수 $561$이 서로소인 밑 $5$에서 드러났습니다.
:::

:::counterexample[법 9에서 밑 3]
정의에서 $\gcd(a, n) = 1$을 빼면 뜻이 달라집니다. $n = 9$, $a = 3$이면 $m = 4$이고 $3^4 = 81 \equiv 0 \pmod 9$입니다. $\left(\frac{3}{9}\right) = \left(\frac{3}{3}\right)\left(\frac{3}{3}\right) = 0$이므로 합동식 $a^m \equiv \left(\frac{a}{n}\right)$은 성립합니다. 그러나 $\gcd(3, 9) = 3$이므로 이 항목의 정의에서 $9$는 밑 $3$의 오일러 판정을 통과하지 않습니다.
:::

## 확인 질문

:::check[오일러 판정에서 야코비 기호를 구하지 않고 a^m 이 1 이나 −1 과 합동인지만 보면, 341 은 밑 2 에서 어떻게 됩니까?]
$341 = 2 \cdot 170 + 1$이고 $2^{10} = 1024 \equiv 1 \pmod{341}$이므로 $2^{170} \equiv 1$입니다. $1$인지 $-1$인지만 보면 걸러지지 않습니다. 그런데 $\left(\frac{2}{341}\right) = \left(\frac{2}{11}\right)\left(\frac{2}{31}\right) = (-1) \cdot 1 = -1$입니다. $2^{170} \not\equiv -1 \pmod{341}$이므로 $341$은 밑 $2$의 오일러 판정을 통과하지 못하고, 합성수입니다.
:::

:::check[카마이클 수가 아닌 합성수 n 에서는 (4)의 부등식을 더 짧게 보일 수 있습니까?]
있습니다. 그런 $n$에서는 [[carmichael-number|카마이클 수]]의 (2)에 의해 $2|F(n)| \le \varphi(n)$입니다. (2)에 의해 $E(n) \subseteq F(n)$이므로 $2|E(n)| \le 2|F(n)| \le \varphi(n)$입니다. 중국인의 나머지 정리로 밑을 만드는 일은 카마이클 수 때문에 필요합니다.
:::
