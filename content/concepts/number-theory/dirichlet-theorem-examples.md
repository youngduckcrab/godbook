---
title: 디리클레 정리의 예
title_en: Examples of Dirichlet's Theorem
aliases: [법 3 의 두 잉여류의 소수, "끝자리가 1, 3, 7, 9 인 소수", "examples of Dirichlet's theorem", "primes ending in 1, 3, 7, 9"]
kind: proposition
field: number-theory
msc: ["11N13", "11A41"]
level: undergrad
summary: 20 이하인 소수를 법 3 의 잉여류로 나누고, 법 3 의 두 잉여류의 등차수열의 메르텐스 제2 정리의 상수의 합이 메르텐스의 제2 정리의 상수 B 에서 1/3 을 뺀 수라는 것을 증명한다. 또 끝자리가 1, 3, 7, 9 인 소수가 각각 무한히 많고, 2 와 5 가 아닌 모든 소수의 끝자리가 이 넷 가운데 하나라는 것을 디리클레 정리로 보인다.
requires: [real-number-arithmetic, divisibility, division-theorem, greatest-common-divisor, gcd-subtract-multiple, congruence-modulo-n, prime-number, finite-set, sum-over-a-finite-set, sequence, limit-of-sequence, limit-is-unique, tail-of-a-sequence, limit-of-sum-and-product, natural-logarithm, euler-phi-function, primes-of-form-4x-minus-1, prime-counting, chebyshev-bounds-examples, mertens-second-theorem, mertens-first-theorem-in-arithmetic-progressions, dirichlet-theorem-on-primes-in-arithmetic-progressions, mertens-second-theorem-in-arithmetic-progressions]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "1.2.4 소절 Primes of the Form ax + b, Proposition 1.2.5 와 Theorem 1.2.7, pp.13–14; 1.3절 Exercises, 연습 1.5 (p.19)"
    checked: original
    note: "출처 1.2.4절은 Proposition 1.2.5 에서 4x − 1 꼴의 소수가 무한히 많다는 것을 유클리드식 논법으로 증명하고, 그 증명은 4x − 1 을 4x + 1 로 바꾸면 듣지 않는다고 적은 뒤(4x − 1 꼴 소수들의 곱이 4x + 1 꼴일 수 있기 때문), Theorem 1.2.7(p.14)로 gcd(a, b) = 1 인 ax + b 꼴의 소수가 무한히 많다는 디리클레 정리를 증명 없이 진술한다. 이 항목의 (3)은 그 정리를 a = 10 인 꼴로 쓴 것이다. 예시 '법 3 과 법 10 의 수치' 가 한 잉여류의 소수가 전체 소수에서 차지하는 몫을 계산으로 보는 것은, x 이하의 4k − 1 꼴의 소수의 개수 ψ(x) 와 π(x) 의 비의 극한을 컴퓨터로 추측하라는 출처 연습 1.5(p.19)와 같은 발상이다."
  - ref: villarino-mertens-proof
    loc: 1.3절 'Mertens' 의 Theorem 3 과 B 의 값 (p. 4)
    checked: original
    note: "출처의 Theorem 3 은 Σ_{p⩽x} 1/p − ln ln x 가 상수 B 로 수렴한다고 적고, 메르텐스가 계산한 값 B ≈ 0.2614972128 을 적는다(p. 4). 예시 '법 3 과 법 10 의 수치' 가 비교하는 B 의 값이 이것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Stein Thm 1.2.7 에 a ≠ 0 이 없다는 것과 끝자리별 소수의 개수를 다시 확인"
updated: 2026-12-17
---

:::statement
합동은 [[congruence-modulo-n|합동]], 나눗셈 정리의 몫과 나머지는 [[division-theorem|나눗셈 정리]], 최대공약수는 [[greatest-common-divisor|최대공약수]], 소수는 [[prime-number|소수]], 무한집합은 [[finite-set|유한집합]]의 것이다. $\operatorname{Pr}(x)$와 소수 위의 합은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 한 잉여류의 소수 위의 합은 [[mertens-first-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제1 정리]]의 것이다. $B$는 [[mertens-second-theorem|메르텐스의 제2 정리]]의 상수이고, $\beta_{q,a}$는 [[mertens-second-theorem-in-arithmetic-progressions|등차수열의 메르텐스 제2 정리]]의 상수이다.

자연수 $n$을 $10$으로 나눈 나머지를 $n$의 **끝자리**라 한다. 다음이 성립한다.

1. (법 $3$으로 나눈 $20$ 이하의 소수)
   $$
   \begin{aligned}
   &\{p \in \operatorname{Pr}(20) : p \equiv 1 \pmod 3\} \\
   &\quad = \{7, 13, 19\}, \\
   &\{p \in \operatorname{Pr}(20) : p \equiv 2 \pmod 3\} \\
   &\quad = \{2, 5, 11, 17\}
   \end{aligned}
   $$
   이고, $3$은 어느 쪽에도 들지 않는다.
2. (법 $3$의 두 상수)
   $$
   \beta_{3,1} + \beta_{3,2} = B - \frac13
   $$
   이다.
3. (끝자리)
   - (i) $a \in \{1, 3, 7, 9\}$이면 $\gcd(a, 10) = 1$이고, 끝자리가 $a$인 소수 전체의 집합은 무한집합이다.
   - (ii) $2$와 $5$가 아닌 소수의 끝자리는 $1$, $3$, $7$, $9$ 가운데 하나이다. $2$와 $5$의 끝자리는 각각 $2$와 $5$이다.
:::

:::english
Congruences, the quotient and remainder of the division theorem, greatest common divisors, primes and infinite sets are as in the corresponding entries. $\operatorname{Pr}(x)$ and sums over primes are as in the entry on the set and number of primes up to $x$, and sums over the primes of one residue class are as in Mertens' first theorem in arithmetic progressions. $B$ is the constant of Mertens' second theorem, and $\beta_{q,a}$ is the constant of Mertens' second theorem in arithmetic progressions.

The **last digit** of a natural number $n$ is the remainder of $n$ on division by $10$. Then the following hold.

1. (Primes up to $20$ modulo $3$)
   $$
   \begin{aligned}
   &\{p \in \operatorname{Pr}(20) : p \equiv 1 \pmod 3\} \\
   &\quad = \{7, 13, 19\}, \\
   &\{p \in \operatorname{Pr}(20) : p \equiv 2 \pmod 3\} \\
   &\quad = \{2, 5, 11, 17\},
   \end{aligned}
   $$
   and $3$ lies in neither set.
2. (The two constants modulo $3$)
   $$
   \beta_{3,1} + \beta_{3,2} = B - \frac13.
   $$
3. (Last digits)
   - (i) For $a \in \{1, 3, 7, 9\}$, $\gcd(a, 10) = 1$, and the set of primes with last digit $a$ is infinite.
   - (ii) Every prime other than $2$ and $5$ has last digit $1$, $3$, $7$ or $9$. The last digits of $2$ and $5$ are $2$ and $5$.
:::

## 직관

디리클레 정리는 서로소인 잉여류마다 소수가 무한히 많다고 말하고, 등차수열의 메르텐스 정리들은 그 잉여류들이 소수를 거의 똑같이 나누어 가진다고 말합니다. 이 항목은 작은 법 $3$과 $10$에서 그것을 손으로 확인합니다. 나누어 가지지 못하는 소수는 법을 나누는 소수뿐입니다. 법 $3$에서는 $3$, 법 $10$에서는 $2$와 $5$가 그렇습니다. 그래서 법 $3$의 두 잉여류의 역수합을 더하면 소수 전체의 역수합에서 $\frac13$이 빠지고, 두 상수의 합도 $B$에서 $\frac13$이 빠집니다.

## 증명

:::idea
나머지가 하나뿐이라는 것으로 합동을 나머지로 바꾸어 잉여류를 가른다. (2)는 두 잉여류의 역수합의 합이 소수 전체의 역수합에서 $\frac13$을 뺀 것이라는 등식을 극한으로 옮긴다.
:::

:::hint
$n = 3k + r$, $0 \le r < 3$이면 $n \equiv 1 \pmod 3$은 정확히 $r = 1$일 때입니다. $n - 1 = 3c$이면 $n = 3c + 1$이 또 하나의 나눗셈이기 때문입니다.
:::

:::proof
**(가) 합동과 나머지.** $m$이 자연수, $n$이 정수이고 $n = mk + r$, $0 \le r < m$이라 하자. $0 \le s < m$인 정수 $s$에 대하여 $n \equiv s \pmod m$인 것은 정확히 $r = s$일 때이다. 실제로 $r = s$이면 $n - s = mk$이다. 거꾸로 $n - s = mc$인 정수 $c$가 있으면 $n = mc + s$, $0 \le s < m$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $r = s$이다.

**(1)** [[chebyshev-bounds-examples|체비쇼프 어림의 예]]의 (1)에 의해 $\operatorname{Pr}(20) = \{2, 3, 5, 7, 11, 13, 17, 19\}$이다. $7 = 3 \cdot 2 + 1$, $13 = 3 \cdot 4 + 1$, $19 = 3 \cdot 6 + 1$, $2 = 3 \cdot 0 + 2$, $5 = 3 \cdot 1 + 2$, $11 = 3 \cdot 3 + 2$, $17 = 3 \cdot 5 + 2$, $3 = 3 \cdot 1 + 0$이므로 (가)에 의해 진술의 두 등식이 성립하고, $3$은 $1$과도 $2$와도 합동이 아니다.

**(2)** 정수 $N \ge 2$와 $r = 1, 2$에 대하여 $E_r(N) = \{p \in \operatorname{Pr}(N) : p \equiv r \pmod 3\}$, $s_r(N) = \sum_{p \in E_r(N)} 1/p$로 두고, $S(N) = \sum_{p \le N} 1/p$로 둔다.

먼저 $N \ge 3$이면
$$
s_1(N) + s_2(N) + \frac13 = S(N)
$$
임을 보인다. 소수 $p$를 $3$으로 나눈 나머지를 $r$이라 하자. $r = 0$이면 $p = 3k$이므로 $3$은 $p$의 양의 약수이고 $3 \ne 1$이므로 [[prime-number|소수]]의 정의에 의해 $p = 3$이다. 그래서 (가)에 의해 $\operatorname{Pr}(N)$의 원소는 $E_1(N)$, $E_2(N)$, $\{3\}$ 가운데 정확히 하나에 들고($3 = 3 \cdot 1 + 0$이고 $3 \le N$), 이 셋은 서로소이며 합집합이 $\operatorname{Pr}(N)$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)을 두 번, (1)의 (iii)을 한 번 쓰면 위의 등식이 나온다.

이제 자연수 $j$마다
$$
\begin{aligned}
x_j &= s_1(j + 1) - \tfrac12 \ln \ln(j + 1), \\
y_j &= s_2(j + 1) - \tfrac12 \ln \ln(j + 1), \\
m_j &= S(j + 1) - \ln \ln(j + 1)
\end{aligned}
$$
로 둔다. $\varphi(3) = 2$이므로 $(x_j)$, $(y_j)$는 등차수열의 메르텐스 제2 정리의 (5)의 수열이고, 각각 $\beta_{3,1}$, $\beta_{3,2}$로 수렴한다. $(m_j)$는 메르텐스의 제2 정리의 (5)의 수열이고 $B$로 수렴한다. [[limit-of-sum-and-product|수열의 합과 곱의 극한]]의 (1)에 의해 $(x_j + y_j)$는 $\beta_{3,1} + \beta_{3,2}$로 수렴하고, 그 (5)에 의해 $(m_j - \frac13)$은 $B - \frac13$으로 수렴한다.

$j \ge 2$이면 $j + 1 \ge 3$이므로 위의 등식에 의해 $x_j + y_j = S(j + 1) - \frac13 - \ln \ln(j + 1) = m_j - \frac13$이다. 그래서 두 수열 $(x_j + y_j)$와 $(m_j - \frac13)$의 $1$-꼬리는 같은 수열이다. [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 이 꼬리는 $\beta_{3,1} + \beta_{3,2}$로도 $B - \frac13$으로도 수렴하므로, [[limit-is-unique|극한은 하나뿐이다]]에 의해 $\beta_{3,1} + \beta_{3,2} = B - \frac13$이다.

**(3)** (i) 정수 $c$와 $d = \gcd(c, 1)$에서, [[greatest-common-divisor|최대공약수]]의 기본 성질 (i)에 의해 $d \ge 1$이고 $d \mid 1$이므로 $d$는 $1$의 양의 약수이다. [[prime-number|소수]]의 정의 뒤의 문장에 의해 $d \le 1$이므로 $\gcd(c, 1) = 1$이다. 같은 방식으로 $\gcd(1, 10)$은 $1$의 양의 약수이므로 $1$이다. [[gcd-subtract-multiple|최대공약수에서 배수 빼기]]와 기본 성질 (ii)에 의해
$$
\begin{aligned}
\gcd(3, 10) &= \gcd(3, 10 - 3 \cdot 3) \\
&= \gcd(3, 1), \\
\gcd(7, 10) &= \gcd(7, 10 - 7) \\
&= \gcd(3, 7) \\
&= \gcd(3, 7 - 3 \cdot 2) \\
&= \gcd(3, 1), \\
\gcd(9, 10) &= \gcd(9, 10 - 9) \\
&= \gcd(9, 1)
\end{aligned}
$$
이므로 모두 $1$이다. (가)에 의해 끝자리가 $a$인 소수는 정확히 법 $10$으로 $a$와 합동인 소수이므로, [[dirichlet-theorem-on-primes-in-arithmetic-progressions|디리클레 정리]]의 (2)에 의해 그런 소수 전체의 집합은 무한집합이다.

(ii) $2 = 10 \cdot 0 + 2$, $5 = 10 \cdot 0 + 5$이다. 소수 $p$가 $2$도 $5$도 아니라 하고 $p = 10k + r$, $0 \le r \le 9$라 하자. $r$이 $0, 2, 4, 6, 8$ 가운데 하나이면 $r = 2t$인 정수 $t$가 있어 $p = 2(5k + t)$이므로 $2$는 $p$의 양의 약수이고, $2 \ne 1$이므로 $p = 2$가 되어 가정과 어긋난다. $r = 5$이면 $p = 5(2k + 1)$이므로 같은 방식으로 $p = 5$가 되어 어긋난다. 따라서 $r \in \{1, 3, 7, 9\}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 3 과 법 10 의 수치]
프로그램으로 계산하면, $10^4$ 이하인 소수 $1229$개 가운데 끝자리가 $1$, $3$, $7$, $9$인 것은 각각 $306$, $310$, $308$, $303$개이고, 나머지 둘은 $2$와 $5$입니다. 네 잉여류가 거의 똑같이 나누어 가집니다.

$N = 10^7$에서 법 $3$의 두 차 $\sum_{p \le N,\ p \equiv a \pmod 3} 1/p - \frac12 \ln \ln N$은 $a = 1$, $2$에서 약 $-0.3569$, $0.2850$이고, 그 합 $-0.07183$은 Villarino 가 적는 $B \approx 0.2614972$에서 $\frac13$을 뺀 수 $-0.07184$와 소수점 넷째 자리까지 같습니다. 법 $10$에서는 $\varphi(10) = 4$이고, 같은 $N$에서 네 차 $\sum_{p \le N,\ p \equiv a \pmod{10}} 1/p - \frac14 \ln \ln N$은 $a = 1, 3, 7, 9$에서 약 $-0.2088$, $0.1387$, $-0.1039$, $-0.2644$입니다. 그 합 $-0.43849$는 $B - \frac12 - \frac15 \approx -0.43850$과 가깝습니다. (2)의 증명에서 법 $3$을 나누는 소수 $3$ 대신 법 $10$을 나누는 소수 $2$와 $5$를 떼어 내면, 같은 논법으로 네 상수의 합이 $B - \frac12 - \frac15$임을 보일 수 있습니다.
:::

:::counterexample[20 이하에서 법 3 의 두 잉여류의 소수는 개수가 다르다]
(1)에 의해 $20$ 이하에서 법 $3$으로 $1$과 합동인 소수는 $3$개, $2$와 합동인 소수는 $4$개입니다. 디리클레 정리와 등차수열의 메르텐스 정리들은 두 잉여류가 소수를 "거의" 똑같이 나누어 가진다고 말하지만, 주어진 $N$ 이하의 개수가 같다고 말하지는 않습니다. 등차수열의 메르텐스 제2 정리도 차가 $\beta_{3,a}$로 수렴한다는 것과 오차의 한계만 말하고, 그 상수도 위의 수치로 보면 잉여류마다 다릅니다.
:::

## 역사와 맥락

Stein 의 *Elementary Number Theory* 는 $4x - 1$ 꼴의 소수가 무한히 많다는 것을 유클리드식 논법으로 증명하고 그 증명이 $4x + 1$ 꼴에는 듣지 않는다고 적은 뒤, 일반적인 $ax + b$ 꼴에 대한 디리클레 정리를 증명 없이 진술합니다. 이 사이트에서는 [[primes-of-form-4x-minus-1|4x − 1 꼴의 소수]]가 그 유클리드식 논법을 싣고 있고, 이 강의는 지표와 $L(1, \chi) \ne 0$을 거쳐 모든 서로소인 잉여류에서 같은 결론을 얻었습니다.

## 확인 질문

:::check[끝자리가 $9$인 소수 가운데 $50$보다 큰 가장 작은 것은 무엇입니까?]
$50$보다 크고 끝자리가 $9$인 수 가운데 가장 작은 것은 $59$이고, $59$는 소수입니다($8 \cdot 8 > 59$이고 $2, 3, 5, 7$로 나누어떨어지지 않습니다). (3)의 (i)은 이런 소수가 끝없이 있다는 것을 보장합니다.
:::
