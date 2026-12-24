---
title: 밀러–라빈 판정의 예
title_en: Examples for the Miller–Rabin Test
aliases: [강한 유사소수 2047, 1/4에 닿는 합성수, 561의 밀러–라빈 판정, strong pseudoprime 2047, sharpness of the Miller-Rabin bound]
kind: proposition
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: 4 로 나눈 나머지가 3 인 소수 p 와 소수 2p − 1 의 곱에서는 강한 판정을 통과하는 밑이 정확히 φ(n) 의 1/4 이다. 15, 91, 703 이 그렇다. 2047 은 밑 2 의 강한 유사소수이지만 밑 3 에서 드러난다. 카마이클 수 561 에서는 서로소인 밑 320 개 가운데 10 개만 통과하고, 밑 2 에서 약수가 나온다. 65 에서는 통과하는 밑이 부분군을 이루지 않는다.
requires: [prime-number, congruence-modulo-n, congruence-arithmetic, greatest-common-divisor, prime-power-divisors, order-modulo-n, quadratic-residue, group-of-units-modulo-n, subgroup, euler-phi-function, euler-phi-is-multiplicative, fermat-liars-subgroup, carmichael-number, carmichael-number-examples, strong-probable-prime, miller-rabin-bound]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.5절 Example 4.5.1, p.138; 4.7.5소절 Examples on witnesses, Example 4.7.1, Example 4.7.2, pp.160–161; 1.9.5절 Mersenne numbers, Example 1.9.3, Example 1.9.4, pp.30–31"
    checked: original
    note: "Example 4.5.1 (b)는 561 과 밑 2 에서 2^560 ≡ 1 과 2^280 ≡ 1 (mod 561) 을 적는다. (3)의 (ii)의 열의 끝부분과 겹친다. Example 4.7.1 과 4.7.2 는 n = 9 와 n = 13 에서 모든 밑의 표를 만들어 통과하는 밑을 센다. 이 항목은 다른 수를 다룬다. 1.9.5절의 두 예는 2047 = 2^11 − 1 이 23·89 여서 메르센 소수가 아니라고 적는다. (2)의 2047 과 같은 수이다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "1절, Theorem 1.1, p.2"
    checked: original
    note: "출처는 홀수인 합성수 n > 9 에서 비율 #B/φ(n) 이 1/4 이하라는 것을 진술한다. (1)은 그 비율이 1/4 인 합성수의 꼴이다."
  - ref: planetmath-dynamical-systems
    loc: "Euler pseudoprime, 11A51-EulerPseudoprime.tex:48; super-Poulet number, 11A51-SuperPouletNumber.tex:45; table of pseudoprimes below 2000 in bases 2 to 16, 11A51-TableOfPseudoprimesBelow2000InBases2To16.tex:45, 53"
    checked: original
    note: "첫 문서는 밑 2 의 오일러 유사소수의 목록에 2047 을 적는다. (2)는 2047 이 밑 2 의 강한 판정까지 통과한다고 말한다. 둘째 문서의 목록에는 2047 과 2701 이 있고, 2701 은 반례 'p ≡ 1 (mod 4)인 소수 37'의 수이다. 표의 밑 10 의 줄에는 91 이 있고 밑 2 의 줄에는 없다. 예시 '91에서 두 밑의 비교'의 두 밑이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 합동은 [[congruence-modulo-n|합동]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. 강한 판정, 강한 유사소수, $B(n)$은 [[strong-probable-prime|강한 판정과 강한 유사소수]]의 것이고, $F(n)$은 [[fermat-liars-subgroup|페르마 판정을 통과하는 밑의 군]]의 것이다.

1. ($1/4$에 닿는 합성수) $p \equiv 3 \pmod 4$인 소수 $p$에 대하여 $2p - 1$도 소수라 하고 $n = p(2p - 1)$이라 하자. $p = 2v + 1$이면
   $$
   |B(n)| = 2v^2, \qquad \varphi(n) = 8v^2
   $$
   이고, 따라서 $4|B(n)| = \varphi(n)$이다. $p = 3$, $7$, $19$에서 $n = 15$, $91$, $703$이 이런 수이다.
2. ($2047$) $2047 = 23 \cdot 89$는 밑 $2$의 강한 유사소수이다. $2047$은 밑 $3$의 강한 판정을 통과하지 못한다. $|B(2047)| = 242$이고 $\varphi(2047) = 1936 = 8 \cdot 242$이다.
3. ($561$) $561 = 3 \cdot 11 \cdot 17$에 대하여
   - (i) $F(561) = U(561)$은 원소가 $320$개이지만 $|B(561)| = 10$이다.
   - (ii) $560 = 2^4 \cdot 35$이고 법 $561$로
     $$
     \begin{gathered}
     2^{35} \equiv 263, \quad 2^{70} \equiv 166, \\
     2^{140} \equiv 67, \quad 2^{280} \equiv 1
     \end{gathered}
     $$
     이다. $561$은 밑 $2$의 강한 판정을 통과하지 못하고, $\gcd(66, 561) = 33$, $\gcd(68, 561) = 17$이다.
4. ($65$) $B(65) = \{[1], [8], [18], [47], [57], [64]\}$이고, 이것은 $U(65)$의 부분군이 아니다.
:::

:::english
Composite numbers are those of the entry on prime numbers, congruence is that of the entry on congruence, $U(n)$ is the group of units modulo $n$, and $\varphi$ is Euler's phi function. The strong test, strong pseudoprimes and $B(n)$ are those of the entry on the strong test and strong pseudoprimes, and $F(n)$ is that of the entry on the group of bases passing the Fermat test.

1. (Composite numbers attaining $1/4$) Let $p$ be a prime with $p \equiv 3 \pmod 4$ for which $2p - 1$ is also prime, and let $n = p(2p - 1)$. If $p = 2v + 1$, then
   $$
   |B(n)| = 2v^2, \qquad \varphi(n) = 8v^2,
   $$
   and hence $4|B(n)| = \varphi(n)$. For $p = 3$, $7$, $19$ the numbers $n = 15$, $91$, $703$ are of this kind.
2. ($2047$) The number $2047 = 23 \cdot 89$ is a strong pseudoprime to base $2$. It does not pass the strong test to base $3$. We have $|B(2047)| = 242$ and $\varphi(2047) = 1936 = 8 \cdot 242$.
3. ($561$) For $561 = 3 \cdot 11 \cdot 17$:
   - (i) $F(561) = U(561)$ has $320$ elements, but $|B(561)| = 10$.
   - (ii) $560 = 2^4 \cdot 35$, and modulo $561$
     $$
     \begin{gathered}
     2^{35} \equiv 263, \quad 2^{70} \equiv 166, \\
     2^{140} \equiv 67, \quad 2^{280} \equiv 1.
     \end{gathered}
     $$
     The number $561$ does not pass the strong test to base $2$, and $\gcd(66, 561) = 33$, $\gcd(68, 561) = 17$.
4. ($65$) $B(65) = \{[1], [8], [18], [47], [57], [64]\}$, and this is not a subgroup of $U(65)$.
:::

## 직관

$1/4$ 어림은 더 줄일 수 있을까요? $\varphi(n)$에 대한 비율로는 그럴 수 없습니다. (1)의 수에서 정확히 $1/4$이 나옵니다. 어림의 증명에서 $n = pq$일 때 큰 소수 쪽에서만 손실 $2$가 생기고 작은 소수 쪽에서는 손실이 없으면 등호가 되는데, $q - 1 = 2(p - 1)$이 바로 그런 모양입니다. 다만 이런 수가 얼마나 많은지는 여기서 말하지 않습니다.

(2)는 밑 하나로는 모자란다는 것을 보여 줍니다. $2047 = 2^{11} - 1$이므로 법 $2047$로 $2$의 거듭제곱은 $11$번마다 $1$로 돌아옵니다. $1023$이 마침 $11$의 배수여서 밑 $2$에서는 첫 값부터 $1$이 됩니다. 밑 $3$에는 그런 우연이 없습니다.

(3)은 페르마 판정과의 차이를 보여 줍니다. 카마이클 수 $561$은 서로소인 밑 $320$개를 모두 통과하지만, 강한 판정은 $10$개만 통과합니다. 드러나는 밑에서는 $a^{560} \equiv 1$이므로 약수까지 나옵니다.

## 증명

:::idea
개수는 모두 1/4 어림의 (2)와 (3)으로 센다. $l = 1$이면 $B(n)$이 부분군 $D_m(n)$과 같으므로 공식이 바로 개수를 준다. 나머지는 거듭제곱의 계산이다.
:::

:::hint
(1)에서 $n - 1$을 $v$로 적어 보아라. $v$는 홀수이다.
:::

:::hint
(2)에서 $3^{1023} \equiv 1 \pmod{89}$이면 $3$의 위수는 $1023$과 $88$을 모두 나눈다.
:::

:::proof
"어림의 ($i$)"는 [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]의 ($i$)이다. $k$, $m$, $l$, $N_i$는 거기서 정한 것이다. 소수라고 말하는 수는 [[quadratic-residue|이차잉여]]의 (8)로 확인한다. $5$, $7$, $11$, $13$, $17$, $19$, $23$은 $2$로 나누어떨어지지 않고, $9$ 이상인 것은 $3$으로도 나누어떨어지지 않으며, $5^2 > 23$이다. $37$은 $2$, $3$, $5$로, $89$는 $2$, $3$, $5$, $7$로 나누어떨어지지 않고 $7^2 > 37$, $11^2 > 89$이며, $4$, $6$, $8$, $9$, $10$은 $2$나 $3$의 배수이다.

**(1)** $p \equiv 3 \pmod 4$이므로 $v$는 홀수이다. $q = 2p - 1 = 4v + 1$이라 하면 $p - 1 = 2v$, $q - 1 = 4v$이고 $p < q$이다. $n = (2v + 1)(4v + 1)$은 홀수인 합성수이고
$$
\begin{aligned}
n - 1 &= 8v^2 + 6v \\
&= 2 \cdot v(4v + 3)
\end{aligned}
$$
이다. $v(4v + 3)$은 홀수이므로 $k = 1$, $m = v(4v + 3)$이다. $v$가 홀수이므로 $2v$는 $4$로 나누어떨어지지 않고 $l = 1$이다. $v \mid m$이고 $m$이 홀수이므로 $\gcd(m, 2v) = v$이고 $\gcd(m, 4v) = v$이다($2v$나 $4v$의 홀수인 양의 약수는 $v$의 약수이다). 어림의 (2)와 (3)에 의해 $|B(n)| = |D_m(n)| = 2 \cdot v \cdot v = 2v^2$이다. [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\varphi(n) = 2v \cdot 4v = 8v^2$이다.

$p = 3$, $7$, $19$는 모두 $4$로 나눈 나머지가 $3$인 소수이고 $2p - 1 = 5$, $13$, $37$도 소수이다. $3 \cdot 5 = 15$, $7 \cdot 13 = 91$, $19 \cdot 37 = 703$이다.

**(2)** $23 \cdot 89 = 2047 = 2^{11} - 1$이고 $2046 = 2 \cdot 1023$이므로 $k = 1$, $m = 1023 = 11 \cdot 93$이다. $2^{11} \equiv 1 \pmod{2047}$이므로 $2^{1023} = (2^{11})^{93} \equiv 1$이고 $2047$은 밑 $2$의 강한 판정을 통과한다.

밑 $3$에서 통과한다고 하자. $k = 1$이므로 $3^{1023} \equiv 1$이거나 $3^{1023} \equiv -1 \pmod{2047}$이다. $3^3 \equiv 4$, $3^9 \equiv 64 \equiv 18$, $3^{11} \equiv 162 \equiv 1 \pmod{23}$이므로 $3^{1023} \equiv 1 \pmod{23}$이고 $1 \not\equiv -1 \pmod{23}$이다. 따라서 $3^{1023} \equiv 1 \pmod{2047}$이고, 특히 $3^{1023} \equiv 1 \pmod{89}$이다. [[order-modulo-n|법 n에서의 위수]]의 (2)와 (4)에 의해 $\operatorname{ord}_{89}(3)$은 $1023$과 $88$을 모두 나눈다. $1023 = 3 \cdot 11 \cdot 31$과 $88 = 2^3 \cdot 11$의 최대공약수는 $11$이므로 $3^{11} \equiv 1 \pmod{89}$이다. 그런데 $3^4 = 81 \equiv -8$, $3^8 \equiv 64$, $3^{11} \equiv 64 \cdot 27 = 1728 = 19 \cdot 89 + 37 \equiv 37 \pmod{89}$이므로 모순이다.

$22$는 $4$로 나누어떨어지지 않으므로 $l = 1$이다. $\gcd(1023, 22) = 11$, $\gcd(1023, 88) = 11$이므로 어림의 (2), (3)에 의해 $|B(2047)| = 2 \cdot 11 \cdot 11 = 242$이다. $\varphi(2047) = 22 \cdot 88 = 1936$이다.

**(3)** (i) $561$은 [[carmichael-number-examples|카마이클 수의 예]]의 (1)에 의해 카마이클 수이므로 [[carmichael-number|카마이클 수]]의 (1)에 의해 $F(561) = U(561)$이고, $\varphi(561) = 2 \cdot 10 \cdot 16 = 320$이다. $560 = 2^4 \cdot 35$이므로 $m = 35$이고, $3 - 1 = 2$이므로 $l = 1$이다. $\gcd(35, 2) = 1$, $\gcd(35, 10) = 5$, $\gcd(35, 16) = 1$이므로 어림의 (2), (3)에 의해 $|B(561)| = 2 \cdot 1 \cdot 5 \cdot 1 = 10$이다.

(ii) 법 $561$로 계산한다. $2^{10} = 1024 \equiv 463 \equiv -98$이고
$$
\begin{aligned}
2^{20} &\equiv 98^2 = 9604 \equiv 67, \\
2^{30} &\equiv -98 \cdot 67 = -6566 \equiv 166, \\
2^{35} &\equiv 166 \cdot 32 = 5312 \equiv 263
\end{aligned}
$$
이다($9604 = 17 \cdot 561 + 67$, $-6566 = -12 \cdot 561 + 166$, $5312 = 9 \cdot 561 + 263$). 이어서
$$
\begin{aligned}
2^{70} &\equiv 263^2 = 69169 \equiv 166, \\
2^{140} &\equiv 166^2 = 27556 \equiv 67, \\
2^{280} &\equiv 67^2 = 4489 \equiv 1
\end{aligned}
$$
이다($69169 = 123 \cdot 561 + 166$, $27556 = 49 \cdot 561 + 67$, $4489 = 8 \cdot 561 + 1$). $2^{35}$은 $1$과 합동이 아니고 $2^{35}$, $2^{70}$, $2^{140}$, $2^{280}$ 가운데 $-1 \equiv 560$과 합동인 것이 없으므로 통과하지 못한다. $2^{140} \equiv 67$이 $1$이 되기 바로 앞의 값이다. $66 = 2 \cdot 33$, $561 = 17 \cdot 33$이고 $\gcd(2, 17) = 1$이므로 $\gcd(66, 561) = 33$이다. $68 = 4 \cdot 17$, $561 = 33 \cdot 17$이고 $\gcd(4, 33) = 1$이므로 $\gcd(68, 561) = 17$이다.

**(4)** $65 = 5 \cdot 13$이고 $64 = 2^6 \cdot 1$이므로 $k = 6$, $m = 1$이다. $4$와 $12$를 모두 나누는 $2$의 거듭제곱 가운데 가장 큰 것은 $2^2$이므로 $l = 2$이다. 어림의 (2)의 (ii)에 의해 $x^{2^i} \equiv -1 \pmod{65}$이면 $i \le 1$이다. 따라서 강한 판정을 통과하는 밑은 $x \equiv 1$, $x \equiv -1$이거나 $x^2 \equiv -1 \pmod{65}$인 것이다. 어림의 (3)에 의해 $|D_1(65)| = 2 \cdot 2 \cdot 2 = 8$이고, $D_1(65)$는 $x^2 \equiv 1$이거나 $x^2 \equiv -1$인 동치류 전체이다. $1^2 = 1$, $14^2 = 196 = 3 \cdot 65 + 1$, $8^2 = 64$, $18^2 = 324 = 4 \cdot 65 + 64$이고 $64 \equiv -1$이다. $-1$, $-14$, $-8$, $-18$의 제곱도 같으므로 $1$, $64$, $14$, $51$, $8$, $57$, $18$, $47$의 동치류가 $D_1(65)$의 원소 여덟 개 전부이다. 이 가운데 $14$와 $51$은 $\pm 1$이 아니고 제곱이 $1$이므로 통과하지 못하고, 나머지 여섯 개는 통과한다.

$[8][18] = [144] = [14]$는 $B(65)$에 들지 않으므로 $B(65)$는 부분군이 아니다.
:::

## 예시와 반례

:::example[91에서 두 밑의 비교]
$91 = 7 \cdot 13$은 (1)에서 $v = 3$인 경우이고 $|B(91)| = 18$, $\varphi(91) = 72$입니다. $m = 45$입니다. 밑 $10$에서는 $10^3 = 1000 = 11 \cdot 91 - 1 \equiv -1$이므로 $10^{45} = (10^3)^{15} \equiv -1$이고 통과합니다. 밑 $2$에서는 $2^{12} = 4096 = 45 \cdot 91 + 1 \equiv 1$이므로 $2^{45} = (2^{12})^3 \cdot 2^9 \equiv 512 \equiv 57$이고 통과하지 못합니다. $57^2 = 3249 \equiv 64 \not\equiv 1$이므로 밑 $2$는 페르마 판정에서도 걸립니다.
:::

:::counterexample[p ≡ 1 (mod 4)인 소수 37]
(1)에서 $p \equiv 3 \pmod 4$라는 가정을 빼면 등식이 깨집니다. $p = 37$이면 $2p - 1 = 73$도 소수이고 $n = 37 \cdot 73 = 2701$입니다. $2700 = 2^2 \cdot 675$이므로 $m = 675$이고, $36$과 $72$에서 $l = 2$입니다. $\gcd(675, 36) = \gcd(675, 72) = 9$이므로 $|D_{675}(2701)| = 2 \cdot 18 \cdot 18 = 648$입니다. $\varphi(2701) = 36 \cdot 72 = 2592 = 4 \cdot 648$이므로 $D_m(n)$은 여전히 $1/4$입니다. 그러나 $x^{2 \cdot 675} \equiv 1$이면서 $x^{675} \not\equiv \pm 1$인 $x$가 있어 $B(n)$은 더 작습니다. $x^{675} \equiv 1$인 것과 $-1$인 것이 $81$개씩, $x^{1350} \equiv -1$인 것이 $324$개이므로 $|B(2701)| = 486$입니다.
:::

## 확인 질문

:::check[2047 이 밑 4 의 강한 판정도 통과하는지 계산 없이 말하여라.]
통과합니다. $2^{1023} \equiv 1 \pmod{2047}$이므로 $4^{1023} = (2^{1023})^2 \equiv 1$입니다. 같은 방법으로 $2$의 거듭제곱은 모두 통과합니다. $2$에서 통과했다고 다시 $4$나 $8$로 시험하는 것은 이 수에서는 새로운 정보를 주지 않습니다.
:::

:::check[561 에서 통과하는 밑 가운데 1 과 560 이 아닌 것을 하나 찾아라.]
$m = 35$, $l = 1$이므로 $x^{35} \equiv \pm 1 \pmod{561}$이면 됩니다. 법 $3$과 법 $17$로는 $1$, 법 $11$로는 $5$제곱이 $1$인 $x$를 찾습니다. $51$의 배수에 $1$을 더한 수 $1, 52, 103, \dots$ 가운데 $103 = 9 \cdot 11 + 4$이고 $4^5 = 1024 = 93 \cdot 11 + 1$입니다. 따라서 $103^{35} \equiv 1 \pmod{561}$이고 $103$은 통과합니다. 부호를 바꾼 $458$도 통과합니다.
:::
