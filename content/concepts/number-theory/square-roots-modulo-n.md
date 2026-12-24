---
title: 법 n의 제곱근의 개수
title_en: Number of Square Roots Modulo n
aliases: [법 n의 제곱근, 법 n에서 1의 제곱근, 거듭제곱 합동식의 해의 개수, square roots modulo n, square roots of unity modulo n]
kind: theorem
field: number-theory
msc: ["11A07", "11A15"]
level: undergrad
summary: 서로소인 법들의 곱을 법으로 하는 거듭제곱 합동식의 해의 개수는 법마다의 해의 개수의 곱이다. 따라서 n 이 홀수이고 서로 다른 소인수가 s 개이면, n 과 서로소인 c 의 법 n 의 제곱근은 없거나 정확히 2 의 s 제곱 개이다. 소인수가 둘 이상이면 1 의 제곱근 가운데 1 도 −1 도 아닌 것이 있고, 그것에서 n 의 인수가 나온다.
requires: [prime-number, even-and-odd, divisibility, divisibility-is-transitive, greatest-common-divisor, coprime-divides-product, coprime-divisors-product-divides, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, coprime-to-modulus, chinese-remainder-theorem, finite-product, cartesian-product, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, double-counting, mathematical-induction, prime-power-divisors, order-of-a-power, euler-phi-of-prime-power, primitive-roots-modulo-odd-prime-powers, power-residue-criterion, distinct-prime-factors-bound, perfect-power-test]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.7.7절 Proving the Rabin bound, Proposition 4.11 의 (4.61)–(4.63), p.166; 3.9절 Quadratic residues, Lemma 3.26, p.113, Proposition 3.14 와 그 뒤 문장, 그 증명의 k = 3, p.114; 3.4.2절 Primitive roots mod 2 and 4, Corollary 3.6, p.86; 2.7.1절 Fermat's (little) theorem, Example 2.7.1, Theorem 2.12, p.70"
    checked: original
    note: "출처 Proposition 4.11 은 gcd(y, n) = 1 일 때 소수의 거듭제곱 법에서 x^v ≡ y 의 해가 있으면 gcd(v, φ(p_i^{a_i})) 개이고, 중국인의 나머지 정리로 법 n 의 해의 개수가 그 곱이라고 진술한다. 이것이 (2)와 (3)을 함께 쓴 꼴이다. 이 명제의 진술은 n 이 홀수라는 조건을 적지 않는데, 그 (a)의 증명은 법 p_i^{a_i} 의 원시근을 쓴다. 법 8 에는 원시근이 없고 x^2 ≡ 1 의 해가 φ(8) = 4 와 2 의 최대공약수인 2 개가 아니라 4 개이다(반례 '짝수인 법 $8$'). 출처 Lemma 3.26 은 n = pq(서로 다른 소수)에서 이차잉여의 제곱근이 네 개라고 진술하고 (4)의 s = 2 인 경우에 맞는다. 출처 Theorem 2.12 는 홀수인 소수 법에서 제곱근이 없거나 둘이라는 것이고 (4)의 n = p 인 경우이다. 출처 Example 2.7.1 은 법 8 에서 3^2 과 5^2 이 1 과 합동이라는 것을 들고, 1 과 7 도 제곱근임을 묻는다. 반례 '짝수인 법 $8$'이 같은 사실이다. Proposition 3.14 에 이어지는 문장은 a ≡ 1 (mod 8) 이면 법 2^k(k ≥ 3)에서 a 의 제곱근이 네 개라고 적고, 그 증명은 k = 3 에서 1, 3, 5, 7 을 든다. Corollary 3.6 의 증명도 1, 3, 5, 7 의 제곱이 모두 법 8 로 1 과 합동이라고 적는다. 둘 다 같은 반례와 겹친다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "1절, Theorem 1.1 의 증명, pp.2–3"
    checked: original
    note: "출처는 x^{m2^{l−1}} = 1 의 해의 개수를 중국인의 나머지 정리로 소수의 거듭제곱 법에서의 해의 개수의 곱으로 바꾸고, 각각을 단원군이 순환군이라는 것에서 gcd((p − 1)p^{a_p − 1}, m2^{l−1}) 로 센다. (2)와 (3)이 이 두 단계이다."
  - ref: stein-elementary-number-theory
    loc: "3.4.3절 Factoring n Given d, Algorithm 3.4.5 와 그 설명, pp.64–65; 2.5.1절, Proposition 2.5.3, p.40"
    checked: original
    note: "출처는 n = pq 에서 x^2 ≡ 1 (mod n) 이고 x 가 1 과 합동이 아닌 x = a^{m/2} 를 찾아 gcd(x − 1, n) 이 p 나 q 가 되는 두 경우를 적는다(pp.64–65). 그 두 경우가 (6)의 s = 2 인 경우이다. 법 p 에서 x^2 ≡ 1 이면 x ≡ ±1 이라는 것은 Proposition 2.5.3 에서 얻는다(p.64). 2.5.1절의 첫 문장은 ℤ/8ℤ 에서 x^2 − 1 의 근이 1, 3, 5, 7 로 네 개라고 적는다. 반례 '짝수인 법 $8$'과 같은 사실이다."
  - ref: oi-wiki-primality-and-factoring
    loc: "素数, Miller–Rabin 素性测试, '二次探测定理', prime.md:81–85; 같은 절의 '证明' 의 '第二步', prime.md:137–167"
    checked: original
    note: "출처의 '二次探测定理' 은 홀수인 소수 p 에서 x^2 ≡ 1 의 해가 1 과 p − 1 뿐이라는 것이고 (5)의 (i)에서 n = p 인 경우이다. '第二步' 은 거듭제곱 합동식의 해의 개수를 중국인의 나머지 정리로 소수의 거듭제곱 법에서의 개수의 곱으로 센다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합동은 [[congruence-modulo-n|합동]]의 것이고, 최대공약수와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이며, 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 서로 다른 소인수의 개수는 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 (1)의 것이다. $n$, $k$가 자연수이고 $c$가 정수일 때
$$
\begin{aligned}
X_n(k, c) = \{&x \in \mathbb{Z} : 0 \le x \le n - 1 \\
&\text{이고 } x^k \equiv c \pmod n\}
\end{aligned}
$$
로 둔다. $\{0, 1, \dots, n - 1\}$의 부분집합이므로 유한집합이다. 그 원소의 개수를 "$x^k \equiv c \pmod n$의 법 $n$에서의 해의 개수"라 한다.

1. (서로소인 두 법) $m_1$, $m_2$가 $\gcd(m_1, m_2) = 1$인 자연수이면 다음이 성립한다.
   $$
   \begin{aligned}
   &|X_{m_1 m_2}(k, c)| \\
   &\quad = |X_{m_1}(k, c)| \cdot |X_{m_2}(k, c)|
   \end{aligned}
   $$
2. (둘씩 서로소인 법) $t$가 자연수이고 $m_1, \dots, m_t$가 자연수이며 $i \ne j$이면 $\gcd(m_i, m_j) = 1$이라 하자. $n = m_1 m_2 \cdots m_t$이면 다음이 성립한다.
   $$
   \begin{aligned}
   &|X_n(k, c)| \\
   &\quad = |X_{m_1}(k, c)| \, |X_{m_2}(k, c)| \\
   &\quad\phantom{{} = {}} \cdots |X_{m_t}(k, c)|
   \end{aligned}
   $$
3. (홀수인 소수의 거듭제곱) $p$가 $2$가 아닌 소수이고 $e$가 자연수이며 $p \nmid c$이면, $|X_{p^e}(k, c)|$는 $0$이거나 $\gcd(k, p^{e-1}(p - 1))$이다. $c = 1$이면 $0$이 아니다.
4. (홀수인 법의 제곱근) $n$이 홀수이고 서로 다른 소인수의 개수가 $s$이며 $\gcd(c, n) = 1$이라 하자. $|X_n(2, c)|$는 $0$이거나 $2^s$이다. 곧 $x^2 \equiv c \pmod n$인 정수 $x$가 하나라도 있으면 해의 개수는 $2^s$이다. 특히 $\gcd(y, n) = 1$인 정수 $y$에 대하여 $x^2 \equiv y^2 \pmod n$의 해의 개수는 $2^s$이다.
5. ($1$의 제곱근) $n \ge 3$이 홀수이고 $s$가 (4)와 같다고 하자. $x^2 \equiv 1 \pmod n$의 해의 개수는 $2^s$이고, $1$과 $n - 1$은 서로 다른 두 해이다.
   - (i) $s = 1$, 곧 $n$이 홀수인 소수의 거듭제곱이면, 정수 $x$가 $x^2 \equiv 1 \pmod n$인 것은 정확히 $x \equiv 1$이거나 $x \equiv -1 \pmod n$일 때이다.
   - (ii) $s \ge 2$이면 $x^2 \equiv 1$이고 $x \not\equiv 1$, $x \not\equiv -1 \pmod n$인 정수 $x$가 있다.
6. (제곱근에서 나오는 인수) $n$이 자연수이고(짝수여도 된다) 정수 $x$가 $x^2 \equiv 1$, $x \not\equiv 1$, $x \not\equiv -1 \pmod n$을 만족하면
   $$
   \begin{gathered}
   1 < \gcd(x - 1, n) < n, \\
   1 < \gcd(x + 1, n) < n
   \end{gathered}
   $$
   이다. 따라서 이때 $n$은 합성수이다.
:::

:::english
Congruence is as in the entry on congruence, the greatest common divisor and coprimality are those of the entry on greatest common divisors, and integer powers are those of the entry on prime powers and their divisors. The number of distinct prime factors is that of (1) of the entry of that name. For natural numbers $n$, $k$ and an integer $c$ put
$$
\begin{aligned}
X_n(k, c) = \{&x \in \mathbb{Z} : 0 \le x \le n - 1 \\
&\text{and } x^k \equiv c \pmod n\}.
\end{aligned}
$$
Being a subset of $\{0, 1, \dots, n - 1\}$, it is a finite set. Its number of elements is called the "number of solutions of $x^k \equiv c \pmod n$ modulo $n$".

1. (Two coprime moduli) If $m_1$, $m_2$ are natural numbers with $\gcd(m_1, m_2) = 1$, then
   $$
   \begin{aligned}
   &|X_{m_1 m_2}(k, c)| \\
   &\quad = |X_{m_1}(k, c)| \cdot |X_{m_2}(k, c)|.
   \end{aligned}
   $$
2. (Pairwise coprime moduli) Let $t$ be a natural number and let $m_1, \dots, m_t$ be natural numbers with $\gcd(m_i, m_j) = 1$ whenever $i \ne j$. If $n = m_1 m_2 \cdots m_t$, then
   $$
   \begin{aligned}
   &|X_n(k, c)| \\
   &\quad = |X_{m_1}(k, c)| \, |X_{m_2}(k, c)| \\
   &\quad\phantom{{} = {}} \cdots |X_{m_t}(k, c)|.
   \end{aligned}
   $$
3. (Odd prime powers) If $p$ is a prime other than $2$, $e$ is a natural number and $p \nmid c$, then $|X_{p^e}(k, c)|$ is $0$ or $\gcd(k, p^{e-1}(p - 1))$. If $c = 1$, it is not $0$.
4. (Square roots for an odd modulus) Let $n$ be odd with $s$ distinct prime factors, and let $\gcd(c, n) = 1$. Then $|X_n(2, c)|$ is $0$ or $2^s$. That is, if there is at least one integer $x$ with $x^2 \equiv c \pmod n$, then the number of solutions is $2^s$. In particular, for an integer $y$ with $\gcd(y, n) = 1$ the number of solutions of $x^2 \equiv y^2 \pmod n$ is $2^s$.
5. (Square roots of $1$) Let $n \ge 3$ be odd and let $s$ be as in (4). The number of solutions of $x^2 \equiv 1 \pmod n$ is $2^s$, and $1$ and $n - 1$ are two distinct solutions.
   - (i) If $s = 1$, that is, if $n$ is a power of an odd prime, then an integer $x$ satisfies $x^2 \equiv 1 \pmod n$ exactly when $x \equiv 1$ or $x \equiv -1 \pmod n$.
   - (ii) If $s \ge 2$, then there is an integer $x$ with $x^2 \equiv 1$, $x \not\equiv 1$ and $x \not\equiv -1 \pmod n$.
6. (Factors from a square root) If $n$ is a natural number (even ones are allowed) and an integer $x$ satisfies $x^2 \equiv 1$, $x \not\equiv 1$ and $x \not\equiv -1 \pmod n$, then
   $$
   \begin{gathered}
   1 < \gcd(x - 1, n) < n, \\
   1 < \gcd(x + 1, n) < n.
   \end{gathered}
   $$
   Hence in this case $n$ is composite.
:::

## 직관

법 $15$에서 $x^2 \equiv 1$을 푸는 것은 법 $3$과 법 $5$에서 따로 푸는 것과 같습니다. 법 $3$에서 해는 $1$과 $-1$, 법 $5$에서도 해는 $1$과 $-1$입니다. 두 법에서 부호를 따로 고를 수 있으므로 해는 $2 \cdot 2 = 4$개입니다. 두 부호를 모두 $+$로 고른 것이 $1$, 모두 $-$로 고른 것이 $-1$이고, 부호를 섞어 고른 것이 나머지 둘 $4$와 $11$입니다. [[chinese-remainder-theorem|중국인의 나머지 정리]]는 어떻게 고르든 거기에 맞는 $x$가 하나씩 있다고 말해 줍니다. (1)과 (2)는 이 셈을 $k$제곱과 아무 $c$로 넓힌 것입니다.

소인수가 하나뿐이면 섞을 부호가 없습니다. 그래서 홀수인 소수의 거듭제곱 법에서 $1$의 제곱근은 $1$과 $-1$뿐입니다((5)의 (i)). 거꾸로 $1$도 $-1$도 아닌 $1$의 제곱근을 하나 보았다면 $n$은 소수가 아닙니다. (6)은 여기서 한 걸음 더 나아가 인수까지 줍니다. $x$가 어떤 소인수의 법에서는 $1$이고 다른 소인수의 법에서는 $-1$이면, $x - 1$은 앞의 소인수로만 나누어지고 뒤의 소인수로는 나누어지지 않기 때문입니다.

$n$이 홀수라는 가정은 (3)에서 원시근을 쓰는 데, 그리고 $2$와 $p^{e-1}(p - 1)$의 최대공약수가 $2$라는 데 쓰입니다. $\gcd(c, n) = 1$이라는 가정도 (3)을 쓰기 위한 것입니다.

## 증명

:::idea
법 $m_1 m_2$의 해 $x$에 $x$를 $m_1$, $m_2$로 나눈 나머지의 순서쌍을 대응시키면 중국인의 나머지 정리에 의해 전단사이다. 소수의 거듭제곱 법에서는 거듭제곱 잉여 판정법이 개수를 준다. (6)은 $n \mid (x - 1)(x + 1)$에서 나온다.
:::

:::hint
(1)에서 $x \equiv u \pmod{m_1}$, $x \equiv v \pmod{m_2}$이면 $x^k \equiv c \pmod{m_1 m_2}$인 것은 $u$, $v$의 어떤 조건과 같은가?
:::

:::hint
(4)에서 $p^{e-1}(p - 1)$은 짝수이므로 $k = 2$이면 (3)의 최대공약수는 $2$이다.
:::

:::hint
(6)에서 $\gcd(x - 1, n) = 1$이라 하면 $n$은 $x + 1$을 나누어야 한다.
:::

:::proof
(Z1)은 [[prime-number|소수]]의 진술의 것이다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이고 따로 적지 않고 쓴다. "거듭제곱의 ($n$)"은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($n$)이다. $X_n(k, c)$는 원소가 $n$개인 집합 $\{0, 1, \dots, n - 1\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 [[finite-set|유한집합]]이다. $x \equiv x' \pmod n$이면 [[congruence-arithmetic|합동의 계산]]의 5에 의해 $x^k \equiv x'^k \pmod n$이다. 따라서 $x^k \equiv c \pmod n$인 정수 $x$가 있으면 $x$를 $n$으로 나눈 나머지는 $X_n(k, c)$에 속한다([[residues-modulo-n|법 n에 대한 나머지]]의 1).

**(1)** $n = m_1 m_2$라 하자. $x \in X_n(k, c)$에 대하여 $x$를 $m_1$로 나눈 나머지를 $u$, $m_2$로 나눈 나머지를 $v$라 하자. $n \mid x^k - c$이고 $m_1 \mid n$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $x^k \equiv c \pmod{m_1}$이고, 위에서 본 것에 의해 $u \in X_{m_1}(k, c)$이다. 마찬가지로 $v \in X_{m_2}(k, c)$이다. 따라서 $f(x) = (u, v)$로 정한 함수
$$
\begin{aligned}
f : {} &X_n(k, c) \\
&\to X_{m_1}(k, c) \times X_{m_2}(k, c)
\end{aligned}
$$
가 있다.

$f$가 [[injective-surjective-bijective|전단사]]임을 보인다. $(u, v)$를 오른쪽 [[cartesian-product|곱집합]]의 원소라 하자. 중국인의 나머지 정리의 4에 의해 $x \equiv u \pmod{m_1}$, $x \equiv v \pmod{m_2}$, $0 \le x \le n - 1$인 정수 $x$가 정확히 하나 있다. $x^k \equiv u^k \equiv c \pmod{m_1}$이고 $x^k \equiv v^k \equiv c \pmod{m_2}$이므로 $m_1$과 $m_2$는 $x^k - c$를 나누고, [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $n \mid x^k - c$이다. 곧 $x \in X_n(k, c)$이다. $0 \le u \le m_1 - 1$이고 $x \equiv u \pmod{m_1}$이므로 법 n에 대한 나머지의 1에 의해 $u$는 $x$를 $m_1$로 나눈 나머지이고, $v$도 그렇다. 따라서 $f(x) = (u, v)$이다. $f(x') = (u, v)$인 $x' \in X_n(k, c)$이 있으면 $x'$도 두 합동식과 $0 \le x' \le n - 1$을 만족하므로 $x' = x$이다. 따라서 $f$는 전단사이다.

[[number-of-elements-is-unique|원소의 개수의 유일성]]의 2와 [[double-counting|두 가지로 세기]]의 (4)에 의해 (1)의 등식이 성립한다.

**(2)** $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $t = 1$이면 양변이 같다. $t$에서 참이라 하고 둘씩 서로소인 $m_1, \dots, m_{t+1}$이 주어졌다 하자. $M = m_1 \cdots m_t$라 하면 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 3을 법 $m_{t+1}$에 써서 $\gcd(M, m_{t+1}) = 1$이다. $M \cdot m_{t+1} = m_1 \cdots m_{t+1}$이므로 (1)에 의해 $|X_{M m_{t+1}}(k, c)| = |X_M(k, c)| \cdot |X_{m_{t+1}}(k, c)|$이고, 귀납 가정과 [[finite-product|유한 곱]]의 정의에 의해 $t + 1$에서 참이다.

**(3)** [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 (2)에 의해 법 $p^e$의 원시근이 있다. [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (1)에 의해 $\gcd(c, p^e) = 1$이고, (3)에 의해 $\varphi(p^e) = p^{e-1}(p - 1)$이다. $X_{p^e}(k, c)$가 공집합이 아니면 $c$는 법 $p^e$의 $k$제곱 잉여이므로 [[power-residue-criterion|거듭제곱 잉여 판정법]]의 (2)에 의해 $|X_{p^e}(k, c)| = \gcd(k, \varphi(p^e))$이다. 공집합이면 개수는 $0$이다. $1^k = 1$이므로 $c = 1$이면 공집합이 아니다.

**(4)** $n = 1$이면 $s = 0$이고, 모든 정수는 법 $1$로 합동이므로 $X_1(2, c) = \{0\}$이다. 개수는 $1 = 2^0$이다.

$n \ge 2$라 하자. 서로 다른 소인수의 개수의 (1)과 (4)에 의해 $s \ge 1$이고 $n = p_1^{e_1} \cdots p_s^{e_s}$이다. 여기서 $p_1, \dots, p_s$는 $n$의 소인수 전체이고 $e_i \ge 1$이며 $p_i^{e_i}$는 둘씩 서로소이다. $n$이 홀수이므로 $2 \nmid n$이고 $p_i \ne 2$이다([[even-and-odd|짝수와 홀수]]). $p_i \mid c$이면 $p_i$가 $c$와 $n$의 공약수가 되어 $\gcd(c, n) = 1$에 어긋나므로 $p_i \nmid c$이다. (3)을 $k = 2$에 쓴다. $p_i$는 $2$로 나누어떨어지지 않으므로 홀수이고 $p_i - 1$은 짝수이다. 따라서 $2 \mid p_i^{e_i - 1}(p_i - 1)$이고 [[order-of-a-power|거듭제곱의 위수]]의 (1)에 의해 $\gcd(2, p_i^{e_i - 1}(p_i - 1)) = 2$이다. 곧 $|X_{p_i^{e_i}}(2, c)|$는 $0$이거나 $2$이다. (2)에 의해 $|X_n(2, c)|$는 이 $s$개의 수의 곱이다. 하나라도 $0$이면 곱은 $0$이고, 모두 $2$이면 $2^s$이다.

$x^2 \equiv c \pmod n$인 정수 $x$가 있으면 첫 문단에 의해 $X_n(2, c) \ne \emptyset$이므로 개수는 $2^s$이다. $\gcd(y, n) = 1$이면 법과 서로소인 수의 성질의 2에 의해 $\gcd(y^2, n) = 1$이고, $x = y$가 $x^2 \equiv y^2$을 만족하므로 마지막 문장을 얻는다.

**(5)** $\gcd(1, n) = 1$이므로 (4)를 $y = 1$에 쓰면 해의 개수는 $2^s$이다. $1^2 = 1$이고 $n - 1 \equiv -1 \pmod n$, $(-1)^2 = 1$이므로 $1$과 $n - 1$은 $X_n(2, 1)$에 속한다. $n \ge 3$이므로 $1 < n - 1$이고 두 수는 다르다.

(i) $s = 1$이면 서로 다른 소인수의 개수의 (4)에 의해 $n = p_1^{e_1}$이고, 거꾸로 $n$이 소수 $p$의 거듭제곱 $p^e$($e \ge 1$)이면 거듭제곱의 (3)과 (6)에 의해 $n$의 소인수는 $p$뿐이므로 $s = 1$이다. 이때 $X_n(2, 1)$은 원소가 $2$개이고 $\{1, n - 1\}$을 포함하므로 유한집합의 부분집합의 2에 의해 $X_n(2, 1) = \{1, n - 1\}$이다. $x^2 \equiv 1$이면 $x$를 $n$으로 나눈 나머지가 $1$이거나 $n - 1$이므로 $x \equiv 1$이거나 $x \equiv -1$이다. 거꾸로 $x \equiv \pm 1$이면 $x^2 \equiv 1$이다.

(ii) $s \ge 2$이면 $2^s \ge 2^2 = 4$이므로 $X_n(2, 1)$에는 $1$도 $n - 1$도 아닌 원소 $x$가 있다. $x \equiv 1$이거나 $x \equiv -1 \equiv n - 1$이면, $x$, $1$, $n - 1$이 모두 $0$ 이상 $n - 1$ 이하이므로 법과 서로소인 수의 성질의 5에 의해 $x = 1$이거나 $x = n - 1$이 되어 모순이다.

**(6)** $g = \gcd(x - 1, n)$이라 하자. $n \ne 0$이므로 $g$가 정해지고, $g$는 $n$의 양의 약수이므로 $1 \le g \le n$이다. $g = n$이면 $n \mid x - 1$이 되어 $x \not\equiv 1$에 어긋난다. $g = 1$이라 하자. $x^2 \equiv 1$이므로 $n \mid x^2 - 1 = (x - 1)(x + 1)$이고, [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $n \mid x + 1$이다. 이것은 $x \not\equiv -1$에 어긋난다. 따라서 $1 < g < n$이다. $x$ 대신 $-x$를 쓰면 $(-x)^2 \equiv 1$이고 $-x \not\equiv 1$, $-x \not\equiv -1$이므로 $1 < \gcd(-x - 1, n) < n$이다. 최대공약수의 (iii)에 의해 $\gcd(-x - 1, n) = \gcd(x + 1, n)$이다. $g$는 $1$도 $n$도 아닌 $n$의 양의 약수이므로 $n$은 합성수이다.
:::

## 예시와 반례

:::example[법 $15$의 제곱근]
$15 = 3 \cdot 5$이므로 $s = 2$입니다. $x^2 \equiv 1 \pmod{15}$의 해는 $1, 4, 11, 14$로 네 개이고, $x^2 \equiv 4 \pmod{15}$의 해는 $2, 7, 8, 13$으로 네 개입니다. $x^2 \equiv 2 \pmod{15}$의 해는 없습니다. 그런 $x$가 있으면 $x^2 \equiv 2 \pmod 3$인데, $0^2, 1^2, 2^2$을 $3$으로 나눈 나머지는 $0, 1, 1$이기 때문입니다.

$x = 4$에 (6)을 쓰면 $\gcd(3, 15) = 3$과 $\gcd(5, 15) = 5$에서 두 소인수가 나옵니다.
:::

:::example[법 $45$에서 $1$의 제곱근]
$45 = 3^2 \cdot 5$이므로 소인수를 겹쳐 세면 셋이지만 서로 다른 소인수는 둘이고, 해는 $2^2 = 4$개입니다. 실제로 해는 $1, 19, 26, 44$입니다. $19^2 = 361 = 8 \cdot 45 + 1$이고 $26 = 45 - 19$입니다. $19$는 법 $9$에서 $1$, 법 $5$에서 $-1$과 합동입니다.
:::

:::example[법 $15$에서 $x^4 \equiv 1$의 해의 개수]
(3)에 의해 법 $3$에서는 $\gcd(4, 2) = 2$개, 법 $5$에서는 $\gcd(4, 4) = 4$개이므로 (1)에 의해 법 $15$에서는 $8$개입니다. $15$와 서로소인 $1, 2, 4, 7, 8, 11, 13, 14$가 모두 해입니다.
:::

:::counterexample[짝수인 법 $8$]
$8 = 2^3$의 소인수는 $2$ 하나뿐이지만 $1^2 = 1$, $3^2 = 9$, $5^2 = 25$, $7^2 = 49$가 모두 법 $8$로 $1$과 합동이므로 $x^2 \equiv 1 \pmod 8$의 해는 $1, 3, 5, 7$로 네 개입니다. (4)와 (5)에서 $n$이 홀수라는 가정이 필요합니다. (6)은 짝수에서도 성립하고, $x = 3$에서 $\gcd(2, 8) = 2$와 $\gcd(4, 8) = 4$를 줍니다.
:::

:::counterexample[법과 서로소가 아닌 $c$: $x^2 \equiv 0 \pmod 9$]
해는 $0, 3, 6$으로 세 개입니다. $s = 1$이므로 (4)의 개수 $2^1$과 다르고 $0$도 아닙니다. (4)에서 $\gcd(c, n) = 1$이라는 가정이 필요합니다. (1)과 (2)에는 이 가정이 없습니다.
:::

## 확인 질문

:::check[법 $105$에서 $1$의 제곱근 가운데 $1$도 $-1$도 아닌 것은 몇 개입니까?]
$105 = 3 \cdot 5 \cdot 7$이므로 $s = 3$이고 제곱근은 $2^3 = 8$개입니다. $1$과 $104$를 빼면 $6$개입니다. 실제로 $29, 34, 41, 64, 71, 76$입니다. $29^2 = 841 = 8 \cdot 105 + 1$이고, (6)에 의해 $\gcd(28, 105) = 7$과 $\gcd(30, 105) = 15$가 $105$의 인수입니다. 이 경우 둘째 것은 소수가 아닙니다.
:::

:::check[$x^2 \equiv 1 \pmod n$의 해가 $1$과 $n - 1$뿐이면 $n$은 소수입니까? 여기서 $n \ge 3$은 홀수입니다.]
아닙니다. (5)에 의해 그것은 정확히 $s = 1$, 곧 $n$이 소수의 거듭제곱일 때입니다. $n = 9$는 소수가 아니지만 $x^2 \equiv 1 \pmod 9$의 해는 $1$과 $8$뿐입니다. 소수인지 알려면 [[perfect-power-test|완전 거듭제곱의 판정]]의 (5)처럼 지수가 $1$이라는 것을 따로 보아야 합니다.
:::
