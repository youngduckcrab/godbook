---
title: 프로스 정리
title_en: Proth's Theorem
aliases: [프로트 정리, 프로스 판정, Proth test, Proth theorem]
kind: theorem
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: h < 2ᵏ인 자연수 h, k에 대하여 N = h·2ᵏ + 1이라 하고 N − 1 = 2m이라 하면, N이 소수인 것은 aᵐ ≡ −1 (mod N)인 정수 a가 있을 때이다. N이 소수이면 그런 a는 법 N의 이차비잉여이고, 야코비 기호 (a/N)이 −1인 a를 하나 찾으면 거듭제곱 하나로 N이 소수인지 정해진다.
requires: [divisibility, prime-number, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, laws-of-exponents-for-integers, prime-power-divisors, quadratic-residue, euler-criterion, legendre-symbol, jacobi-symbol, jacobi-reciprocity, legendre-symbol-of-three-and-five, pocklington-criterion]
proof: full
sources:
  - ref: thery-primality-tests-and-prime-certificate
    loc: "6 Pocklington certificate, Theorem 6.4 (Proth Test), p.10"
    checked: original
    note: "출처 Theorem 6.4 는 p = h·2^k + 1 이고 2^k > h 일 때 a^{(p−1)/2} ≡ −1 인 a 가 있으면 p 가 소수라고 진술하고, 증명으로는 F1 = 2^k 로 Theorem 6.2(크기 조건이 붙은 포클링턴 판정)를 쓴다고만 적는다(지수는 출처에 n 으로 찍혀 있다). 이 사이트의 (1)은 이 진술과 길을 따르고, 최대공약수가 1 이라는 것과 크기 조건을 적어 채운다. 소수일 때 a 가 정확히 이차비잉여라는 (2)와 야코비 기호로 쓰는 (4)는 출처의 Theorem 6.4 에 더한 것이다. 나눗셈 기호 대신 N − 1 = 2m 의 m 을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$h$, $k$가 $h < 2^k$인 자연수이고
$$N = h \cdot 2^k + 1, \qquad m = h \cdot 2^{k-1}$$
이라 하자. $0$ 이상인 정수 $j$에 대한 $2^j$($2^0 = 1$)은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $m$은 자연수이고 $N - 1 = 2m$이므로 $N$은 $3$ 이상인 홀수이다. 야코비 기호 $\left(\frac{a}{N}\right)$은 [[jacobi-symbol|야코비 기호]]의 것이다.

1. (판정) $a^m \equiv -1 \pmod N$인 정수 $a$가 있으면 $N$은 소수이다.
2. (소수일 때의 $a$) $N$이 소수이면, 정수 $a$가 $a^m \equiv -1 \pmod N$을 만족하는 것은 정확히 $a$가 법 $N$의 [[quadratic-residue|이차비잉여]]일 때이다. 이런 $a$는 $\{1, \dots, N - 1\}$ 안에 정확히 $m$개 있다.
3. (필요충분조건) $N$이 소수인 것은 정확히 $a^m \equiv -1 \pmod N$인 정수 $a$가 있을 때이다.
4. ($a$를 하나 정한 판정) $a$가 $\left(\frac{a}{N}\right) = -1$인 정수이면, $N$이 소수인 것은 정확히 $a^m \equiv -1 \pmod N$일 때이다.
:::

:::english
Let $h$, $k$ be natural numbers with $h < 2^k$, and let
$$N = h \cdot 2^k + 1, \qquad m = h \cdot 2^{k-1}.$$
The powers $2^j$ for integers $j \ge 0$ (with $2^0 = 1$) are those of the entry on prime powers and their divisors. The number $m$ is a natural number and $N - 1 = 2m$, so $N$ is an odd number with $N \ge 3$. The Jacobi symbol $\left(\frac{a}{N}\right)$ is that of the entry on the Jacobi symbol.

1. (The test) If there is an integer $a$ with $a^m \equiv -1 \pmod N$, then $N$ is prime.
2. (Which $a$ work when $N$ is prime) If $N$ is prime, then an integer $a$ satisfies $a^m \equiv -1 \pmod N$ exactly when $a$ is a quadratic nonresidue modulo $N$. There are exactly $m$ such $a$ in $\{1, \dots, N - 1\}$.
3. (Necessary and sufficient condition) $N$ is prime exactly when there is an integer $a$ with $a^m \equiv -1 \pmod N$.
4. (The test with one fixed $a$) If $a$ is an integer with $\left(\frac{a}{N}\right) = -1$, then $N$ is prime exactly when $a^m \equiv -1 \pmod N$.
:::

## 직관

$N - 1 = h \cdot 2^k$에서 우리가 확실히 아는 인수는 $2^k$입니다. $h < 2^k$라는 가정은 이 부분의 제곱이 $N - 1$보다 크다는 뜻입니다. 그래서 [[pocklington-criterion|포클링턴 판정]]을 $F = 2^k$로 쓸 수 있고, 확인할 소인수는 $2$ 하나뿐입니다. 그 확인이 $a^m \equiv -1$이라는 합동식 하나로 줄어듭니다.

$N$이 소수이면 $a^m$은 [[euler-criterion|오일러 판정법]]이 말하는 그 거듭제곱입니다. 이차잉여에서는 $1$, 이차비잉여에서는 $-1$이 됩니다. $1$부터 $N - 1$까지의 절반이 비잉여이므로 맞는 $a$는 많습니다. 그런데 $N$이 소수인지 아직 모를 때도 야코비 기호는 상호법칙으로 계산할 수 있습니다. 야코비 기호가 $-1$인 $a$를 하나 찾아 두면, 그 $a$는 $N$이 소수일 때 반드시 비잉여입니다. 그러니 거듭제곱 하나를 계산해 $-1$이면 소수, 아니면 합성수라고 두 쪽 모두로 결론을 낼 수 있습니다((4)).

(4)를 쓰지 않고 아무 $a$나 골라 $a^m \not\equiv -1$을 얻은 것으로는 결론을 낼 수 없습니다. 고른 $a$가 이차잉여였을 수 있습니다.

## 증명

:::idea
$a^m \equiv -1$이면 $a^{2m} \equiv 1$이고, $a^m - 1$과 $N$의 공약수는 $2$를 나누므로 $1$이다. $F = 2^k$로 포클링턴 판정을 쓴다.
:::

:::hint
$(2^k + 1)^2$을 펼쳐 $N = h \cdot 2^k + 1$과 비교하라.
:::

:::proof
$2^k = 2 \cdot 2^{k-1}$이므로 $N - 1 = h \cdot 2^k = 2m$이다.

**(1)** $a^m \equiv -1 \pmod N$이라 하자. $F = 2^k$, $R = h$로 두면 $N - 1 = F \cdot R$이다. $F$를 나누는 소수는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)과 (6)에 의해 $2$뿐이고, $N - 1 = 2 \cdot m$이다. $a$가 소수 $2$에 대한 [[pocklington-criterion|포클링턴 판정]]의 두 조건을 만족하는지 보자. 첫째, $a^{N-1} = (a^m)^2 \equiv (-1)^2 = 1 \pmod N$이다. 둘째, $e = \gcd(a^m - 1, N)$이라 하면 $e \mid N$이고 $N \mid a^m + 1$이므로 $e$는 $(a^m + 1) - (a^m - 1) = 2$를 나눈다. $e$는 $1$이거나 $2$인데 $N$이 홀수이므로 $e = 1$이다.

크기 조건을 본다. $h < 2^k$이므로
$$
\begin{aligned}
(F + 1)^2 &= 2^k \cdot 2^k + 2 \cdot 2^k + 1 \\
&> h \cdot 2^k + 1 = N
\end{aligned}
$$
이다. 포클링턴 판정의 (2)에 의해 $N$은 소수이다.

**(2)** $N$이 소수라 하자. $N = 2m + 1$은 홀수이므로 이 $m$은 [[euler-criterion|오일러 판정법]]의 $m$이다. $N \mid a$이면 $a$는 이차비잉여가 아니고, $a^m \equiv 0 \pmod N$이며 [[quadratic-residue|이차잉여]]의 (5)에 의해 $0 \not\equiv -1 \pmod N$이다. $N \nmid a$이면 오일러 판정법의 (2)에 의해 $a^m \equiv -1 \pmod N$인 것은 정확히 $a$가 법 $N$의 이차비잉여일 때이다. 개수는 이차잉여의 (6)(iii)이다.

**(3)** $N$이 소수이면 $m \ge 1$이므로 (2)에 의해 그런 $a$가 있다. 거꾸로는 (1)이다.

**(4)** $a^m \equiv -1 \pmod N$이면 (1)에 의해 $N$은 소수이다. 거꾸로 $N$이 소수라 하자. [[jacobi-symbol|야코비 기호]]의 (2)에 의해 $\left(\frac{a}{N}\right) = -1$은 르장드르 기호의 값이고, [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $a$는 법 $N$의 이차비잉여이다. (2)에 의해 $a^m \equiv -1 \pmod N$이다.
:::

## 예시와 반례

:::example[13과 97]
$13 = 3 \cdot 2^2 + 1$이고 $3 < 4$, $m = 6$입니다. $2^6 = 64 = 13 \cdot 5 - 1 \equiv -1 \pmod{13}$이므로 $13$은 소수입니다.

$97 = 3 \cdot 2^5 + 1$이고 $3 < 32$, $m = 48$입니다. $a = 5$로 법 $97$에서 차례로 계산합니다. $5^3 = 125 \equiv 28$, $5^6 \equiv 784 = 97 \cdot 8 + 8 \equiv 8$, $5^{12} \equiv 64$, $5^{24} \equiv 4096 = 97 \cdot 42 + 22 \equiv 22$, $5^{48} \equiv 484 = 97 \cdot 5 - 1 \equiv -1$입니다. (1)에 의해 $97$은 소수입니다.
:::

:::example[33이 합성수임을 5로 확인하기]
$33 = 1 \cdot 2^5 + 1$이고 $m = 16$입니다. $5 \equiv 1 \pmod 4$이므로 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (5)에 의해 $\left(\frac{5}{33}\right) = \left(\frac{33}{5}\right) = \left(\frac{3}{5}\right)$이고, 이 값은 [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (4)에 의해 $-1$입니다. 법 $33$에서 $5^2 = 25 \equiv -8$, $5^4 \equiv 64 \equiv -2$, $5^8 \equiv 4$, $5^{16} \equiv 16$입니다. $16 \not\equiv -1 \pmod{33}$이므로 (4)에 의해 $33$은 소수가 아닙니다. 인수 $3$과 $11$은 이 계산에 나오지 않습니다.
:::

:::counterexample[h < 2ᵏ을 뺀 15]
$15 = 7 \cdot 2^1 + 1$에서는 $h = 7$이 $2^1$보다 큽니다. $m = 7$이고 $14 \equiv -1 \pmod{15}$이므로 $14^7 \equiv (-1)^7 = -1 \pmod{15}$입니다. 합동식은 성립하지만 $15$는 합성수입니다. (1)의 증명에서 깨지는 곳은 크기 조건입니다. $(2 + 1)^2 = 9 < 15$입니다.
:::

## 확인 질문

:::check[$2^{48} \equiv 1 \pmod{97}$이다. 이것으로 $97$이 합성수라고 할 수 있는가?]
할 수 없습니다. (1)은 $a^m \equiv -1$인 $a$가 있으면 소수라는 말이고, $a = 2$에서 실패한 것은 $2$가 맞는 $a$가 아니라는 뜻일 뿐입니다. $97 \equiv 1 \pmod 8$이므로 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (4)에 의해 $\left(\frac{2}{97}\right) = 1$이고, 그래서 $a = 2$에는 (4)를 쓸 수 없습니다. 위의 예시가 보이듯 $97$은 소수입니다.
:::

:::check[$k = 1$일 때 이 정리가 다루는 $N$은 무엇인가?]
$h < 2$이므로 $h = 1$이고 $N = 3$ 하나입니다. $m = 1 \cdot 2^0 = 1$이고 $a = 2$에서 $2^1 \equiv -1 \pmod 3$이므로 $3$이 소수라는 것이 나옵니다.
:::
