---
title: 3, 5, −3의 르장드르 기호
title_en: Legendre Symbols of 3, 5, and −3
aliases: [3이 이차잉여일 조건, 5가 이차잉여일 조건, −3이 이차잉여일 조건, (3/p), (5/p), (−3/p)]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p 에서 3 의 르장드르 기호는 p 를 12 로 나눈 나머지로, 5 의 기호는 p 를 5 로 나눈 나머지로, −3 의 기호는 p 를 3 으로 나눈 나머지로 정해진다는 것을 이차 상호법칙으로 보인다.
requires: [legendre-symbol, quadratic-residue, legendre-symbol-of-minus-one, legendre-symbol-of-two, quadratic-reciprocity, prime-number, divisibility, even-and-odd, well-ordering-principle, division-theorem, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, prime-power-divisors]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4장 머리말 (p.69). 4.1절 Statement of the Quadratic Reciprocity Law, 표 4.1 과 그 뒤의 문단 (p.72), Theorem 4.1.7 바로 뒤의 (5/p) 계산 (p.73). 4.6절 Exercises, 연습문제 4.3 (p.89), 4.4 와 4.5 (p.90). Answers and Hints 의 4장 3번 (p.152), 10번 (p.153). 4.3.1절 Euler's Proposition, Proposition 4.3.4 (p.78)
    checked: original
    note: "(2)는 출처가 표 4.1(p.72, p = 7, …, 47 에서 (5/p) 와 p mod 5)의 관찰 뒤에 Theorem 4.1.7 로 '(5/p) = (−1)^(2·(p−1)/2)(p/5) = (p/5)' 이고 p ≡ 1, 4 (mod 5) 이면 +1, p ≡ 2, 3 (mod 5) 이면 −1 이라고 적은 것(p.73)이다. 출처는 그 앞(p.72)에서 '(5/p) = 1 if and only if p ≡ 1, 4 (mod 5), i.e., … if and only if p is a square modulo 5' 라고 적어 1, 4 가 법 5 의 제곱이라는 것을 쓰고(PDF 79–80쪽 그림으로 확인), 이 항목은 법 5 의 기호를 (4)에서 2 의 르장드르 기호로 구했다. (1)은 출처 연습문제 4.3(p.89, 'Use Theorem 4.1.7 to show that for p ≥ 5 prime …')이고, 그 답(p.152)은 Proposition 4.3.4 로 (3/p) 가 ±p 를 12 로 나눈 나머지에만 따른다고 한 뒤 'List enough primes … and verify' 라고 하여 사례 확인을 권한다. 이 항목은 상호법칙에서 (3/p) = (−1)^m (p/3) 을 얻고 p 를 12 로 나눈 나머지의 네 경우를 모두 계산했다. (3)의 한 방향 'p ≡ 1 (mod 3) 이면 (−3/p) = 1' 은 출처 연습문제 4.4(p.90)이고, 출처는 (Z/pZ)* 가 순환군이라는 것으로 위수 3 인 원소 c 를 잡아 (2c + 1)² = −3 을 보이는 직접 증명을 힌트로 준다. 이 항목은 상호법칙(이차 상호법칙의 (2)를 3 에 쓴 것)으로 두 방향을 함께 얻었다. 출처의 연습문제 4.10 의 답(p.153)도 'use quadratic reciprocity to show that −3 is not a quadratic residue modulo p' 라고 하여 p ≡ 2 (mod 3) 쪽을 상호법칙으로 얻게 한다. 출처 연습문제 4.5(p.90)는 p ≡ 1 (mod 5) 이면 위수 5 인 원소로 (5/p) = 1 을 직접 보이게 한다. 예시 '법 79에서 5와 −3'의 (5/79) 는 출처 p.73 의 (5/p) 공식을 p = 79 에 쓴 것과 같은 대상이다. 확인 질문 '$\\left(\\frac{3}{83}\\right)$과 $\\left(\\frac{-3}{83}\\right)$을 구하라.'는 출처 연습문제 4.1(p.89)의 (3/97), (3/389) 를 구하는 물음과 같은 발상이다. (4)의 값은 출처 Definition 4.1.2 뒤의 예(p.70, 법 5 에서 a = 1, …, 4 의 기호)와 SAGE Example 4.1.3(p.71)의 legendre_symbol(1,3) = 1, legendre_symbol(2,3) = −1 과 같다. 반례 '법 3으로 합동인 61과 79'는 출처 4장 머리말(p.69)의 'the answer depends only on the reduction of p modulo 4a' 와 Proposition 4.3.4(p.78, q ≡ ±p (mod 4a) 이면 (a/p) = (a/q))를 a = 3 에 쓴 법 12 와 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(4x + 1 꼴 소수가 출처에 없다는 것과 연습문제 4.9 답의 (19/5) 오류를 원문으로 대조, (2/15) 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다고 하자. 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이고, 분수가 아니라 $-1$, $0$, $1$ 가운데 하나인 정수이다. 정수 $(-1)^m$은 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 진술의 것이다.

1. ($3$의 기호) $p \ne 3$이라 하자. 그러면 $\left(\frac{3}{p}\right) = (-1)^m \left(\frac{p}{3}\right)$이다. 또 $p \equiv 1$, $p \equiv 5$, $p \equiv 7$, $p \equiv 11 \pmod{12}$ 가운데 정확히 하나가 성립하고, $\left(\frac{3}{p}\right) = 1$인 것은 정확히 $p \equiv 1 \pmod{12}$이거나 $p \equiv 11 \pmod{12}$일 때이며, $\left(\frac{3}{p}\right) = -1$인 것은 정확히 $p \equiv 5 \pmod{12}$이거나 $p \equiv 7 \pmod{12}$일 때이다.
2. ($5$의 기호) $p \ne 5$라 하자. 그러면 $\left(\frac{5}{p}\right) = \left(\frac{p}{5}\right)$이다. 또 $p \equiv 1$, $p \equiv 2$, $p \equiv 3$, $p \equiv 4 \pmod 5$ 가운데 정확히 하나가 성립하고, $\left(\frac{5}{p}\right) = 1$인 것은 정확히 $p \equiv 1 \pmod 5$이거나 $p \equiv 4 \pmod 5$일 때이며, $\left(\frac{5}{p}\right) = -1$인 것은 정확히 $p \equiv 2 \pmod 5$이거나 $p \equiv 3 \pmod 5$일 때이다.
3. ($-3$의 기호) $p \ne 3$이라 하자. 그러면 $\left(\frac{-3}{p}\right) = \left(\frac{p}{3}\right)$이다. 또 $p \equiv 1$, $p \equiv 2 \pmod 3$ 가운데 정확히 하나가 성립하고, $\left(\frac{-3}{p}\right) = 1$인 것은 정확히 $p \equiv 1 \pmod 3$일 때이며, $\left(\frac{-3}{p}\right) = -1$인 것은 정확히 $p \equiv 2 \pmod 3$일 때이다. 따라서 $x^2 \equiv -3 \pmod p$인 정수 $x$가 있는 것은 정확히 $p \equiv 1 \pmod 3$일 때이다.
4. (법 $3$과 법 $5$의 기호) $3$과 $5$는 홀수인 소수이고, $\left(\frac{1}{3}\right) = 1$, $\left(\frac{2}{3}\right) = -1$이며, $\left(\frac{1}{5}\right) = \left(\frac{4}{5}\right) = 1$, $\left(\frac{2}{5}\right) = \left(\frac{3}{5}\right) = -1$이다.
:::

:::english
Let $p$ be an odd prime, and let $m$ be the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues. The Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry on the Legendre symbol; it is not a fraction but an integer equal to one of $-1$, $0$, $1$. The integer $(-1)^m$ is the one in the statement of the entry on the Legendre symbol of $-1$.

1. (The symbol of $3$) Let $p \ne 3$. Then $\left(\frac{3}{p}\right) = (-1)^m \left(\frac{p}{3}\right)$. Moreover, exactly one of $p \equiv 1$, $p \equiv 5$, $p \equiv 7$, $p \equiv 11 \pmod{12}$ holds; $\left(\frac{3}{p}\right) = 1$ exactly when $p \equiv 1 \pmod{12}$ or $p \equiv 11 \pmod{12}$, and $\left(\frac{3}{p}\right) = -1$ exactly when $p \equiv 5 \pmod{12}$ or $p \equiv 7 \pmod{12}$.
2. (The symbol of $5$) Let $p \ne 5$. Then $\left(\frac{5}{p}\right) = \left(\frac{p}{5}\right)$. Moreover, exactly one of $p \equiv 1$, $p \equiv 2$, $p \equiv 3$, $p \equiv 4 \pmod 5$ holds; $\left(\frac{5}{p}\right) = 1$ exactly when $p \equiv 1 \pmod 5$ or $p \equiv 4 \pmod 5$, and $\left(\frac{5}{p}\right) = -1$ exactly when $p \equiv 2 \pmod 5$ or $p \equiv 3 \pmod 5$.
3. (The symbol of $-3$) Let $p \ne 3$. Then $\left(\frac{-3}{p}\right) = \left(\frac{p}{3}\right)$. Moreover, exactly one of $p \equiv 1$, $p \equiv 2 \pmod 3$ holds; $\left(\frac{-3}{p}\right) = 1$ exactly when $p \equiv 1 \pmod 3$, and $\left(\frac{-3}{p}\right) = -1$ exactly when $p \equiv 2 \pmod 3$. Hence there is an integer $x$ with $x^2 \equiv -3 \pmod p$ exactly when $p \equiv 1 \pmod 3$.
4. (Symbols modulo $3$ and $5$) $3$ and $5$ are odd primes, $\left(\frac{1}{3}\right) = 1$, $\left(\frac{2}{3}\right) = -1$, $\left(\frac{1}{5}\right) = \left(\frac{4}{5}\right) = 1$, and $\left(\frac{2}{5}\right) = \left(\frac{3}{5}\right) = -1$.
:::

## 직관

[[quadratic-reciprocity|이차 상호법칙]]은 "$3$이 법 $p$의 제곱인가"라는 물음을 "$p$가 법 $3$의 제곱인가"로 바꾸어 줍니다. 뒤의 물음은 $p$를 $3$으로 나눈 나머지만 보면 답할 수 있습니다. 법 $3$에서 $0$이 아닌 제곱은 $1$뿐이기 때문입니다. $p > 3$이면 법이 큰 쪽의 물음이 법이 작은 쪽의 물음으로 바뀌는 셈이고, 이것이 이 항목의 요점입니다.

바꿀 때 붙는 부호는 수마다 다릅니다. $5 = 2 \cdot 2 + 1$에서 $2$가 짝수이므로 $5$를 뒤집을 때는 부호가 붙지 않아 $\left(\frac{5}{p}\right)$는 $p$를 $5$로 나눈 나머지만으로 정해집니다. $3 = 2 \cdot 1 + 1$에서 $1$은 홀수이므로 $3$을 뒤집으면 $(-1)^m$이 붙고, 이 부호가 $p$를 $4$로 나눈 나머지에 따르므로 $\left(\frac{3}{p}\right)$에는 $p$를 $3$과 $4$로 나눈 나머지가 함께 필요합니다. 두 나머지를 한꺼번에 담은 것이 $p$를 $12$로 나눈 나머지입니다.

$-3$에서는 이 부호가 사라집니다. $\left(\frac{-1}{p}\right) = (-1)^m$이 $\left(\frac{3}{p}\right)$의 부호와 같아서 곱하면 지워지기 때문입니다. 그래서 $\left(\frac{-3}{p}\right)$는 $3$보다 단순하게 $p$를 $3$으로 나눈 나머지만으로 정해집니다. $4(n^2 + n + 1) = (2n + 1)^2 + 3$이므로, 이 사실은 $n^2 + n + 1$을 나누는 소수를 알아내는 데 쓸 수 있습니다.

## 증명

:::idea
이차 상호법칙의 (3)을 $q = 3$, $q = 5$에 쓰면 $\left(\frac{3}{p}\right) = (-1)^m\left(\frac{p}{3}\right)$, $\left(\frac{5}{p}\right) = \left(\frac{p}{5}\right)$이고, 상호법칙의 (2)를 $3$과 $p$에 쓰면 $\left(\frac{-3}{p}\right) = \left(\frac{p}{3}\right)$이다. $(-1)^m$은 $p$를 $4$로 나눈 나머지로, $\left(\frac{p}{3}\right)$과 $\left(\frac{p}{5}\right)$는 $p$를 $3$, $5$로 나눈 나머지와 (4)의 값으로 정해진다.
:::

:::hint
$p$를 $12$로 나눈 나머지가 $r$이면 $p - r$은 $4$의 배수이기도 하고 $3$의 배수이기도 합니다. $r$이 짝수이거나 $3$, $9$이면 무엇이 어긋나나요?
:::

:::hint
$\left(\frac{3}{5}\right)$은 $3 \equiv -2 \pmod 5$를 쓰면 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (4)로 구할 수 있습니다.
:::

:::proof
아래에서 "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "−1의 기호의 ($k$)"는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 ($k$), "$2$의 기호의 ($k$)"는 [[legendre-symbol-of-two|2의 르장드르 기호]]의 ($k$), "상호법칙의 ($k$)"는 [[quadratic-reciprocity|이차 상호법칙]]의 ($k$), "나머지의 ($k$)"는 [[residues-modulo-n|법 n에 대한 나머지]]의 ($k$)이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고, 그 항목에서 받아들인 사실에 의해 둘 다인 정수는 없다. 정수의 계산 법칙은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것을 쓰고, 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이다.

**작은 사실.** (가) 소수 $\ell$과 소수 $p$가 $\ell \mid p$를 만족하면 $\ell = p$이다. $\ell$은 $p$의 양의 약수이므로 [[prime-number|소수]]의 정의에 의해 $\ell = 1$이거나 $\ell = p$이고, $\ell$은 소수이므로 $\ell \ne 1$이다. (나) 정수 $a$, $r$과 자연수 $n$, $d$가 $a \equiv r \pmod{nd}$를 만족하면 $a \equiv r \pmod n$이다. $a - r = nd c$인 정수 $c$가 있으므로 $a - r = n(dc)$이기 때문이다([[congruence-modulo-n|합동]]의 정의).

**(4)** $3 = 2 \cdot 1 + 1$, $5 = 2 \cdot 2 + 1$은 홀수이다. $2^2 > 3$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (ii)를 $n = 3$, $k = 1$에 쓰면 $3$은 소수이다. $5 = 2 \cdot 2 + 1$이고 $0 < 1 < 2$이며 $3^2 > 5$이므로 이차잉여의 (8)의 (i), (ii)를 $n = 5$, $k = 2$에 쓰면 $5$는 소수이다. 기호의 (5)에 의해 $\left(\frac{1}{3}\right) = \left(\frac{1}{5}\right) = 1$이고, $5 \nmid 2$(이차잉여의 (8)의 (i)을 $n = 2$, $k = 1$, $a = 5$에 쓴다: $2 = 0 \cdot 5 + 2$, $0 < 2 < 5$)이므로 기호의 (5)에 의해 $\left(\frac{4}{5}\right) = \left(\frac{2^2}{5}\right) = 1$이다. $3 = 8 \cdot 0 + 3$, $5 = 8 \cdot 0 + 5$이므로 $3 \equiv 3$, $5 \equiv 5 \pmod 8$이고, $2$의 기호의 (3)에 의해 $\left(\frac{2}{3}\right) = \left(\frac{2}{5}\right) = -1$이다. $3 - (-2) = 5$이므로 $3 \equiv -2 \pmod 5$이고, 기호의 (2)와 $2$의 기호의 (4)에 의해 $\left(\frac{3}{5}\right) = \left(\frac{-2}{5}\right) = -1$이다.

**(1)** *상호법칙의 꼴.* (4)에 의해 $3$은 홀수인 소수이고 $3 = 2 \cdot 1 + 1$이다. $p \ne 3$이므로 상호법칙의 (3)을 $q = 3$, $m' = 1$에 쓰면 $\left(\frac{p}{3}\right)\left(\frac{3}{p}\right) = (-1)^{m}$이다. $3 \mid p$이면 (가)에 의해 $3 = p$가 되어 어긋나므로 $3 \nmid p$이고, 기호의 (1)에 의해 $\left(\frac{p}{3}\right)$는 $1$이거나 $-1$이어서 $\left(\frac{p}{3}\right)\left(\frac{p}{3}\right) = 1$이다. 양변에 $\left(\frac{p}{3}\right)$를 곱하면 $\left(\frac{3}{p}\right) = (-1)^m\left(\frac{p}{3}\right)$이다.

*$p$를 $12$로 나눈 나머지.* $p$를 $12$로 나눈 나머지를 $r$, 몫을 $c$라 하자. [[division-theorem|나눗셈 정리]]의 뜻으로 $p = 12c + r$이고 $0 \le r \le 11$이며, 나머지의 (1)에 의해 $p \equiv r \pmod{12}$이고 이런 $r$은 하나뿐이다. $r$이 짝수이면 $r = 2f$인 정수 $f$가 있어 $p = 2(6c + f)$가 짝수인데 $p$는 홀수이므로 그럴 수 없다. $0 \le r \le 11$인 정수 가운데 짝수가 아닌 것은 $1, 3, 5, 7, 9, 11$뿐이다($0, 2, \dots, 10$은 $2 \cdot 0, 2 \cdot 1, \dots, 2 \cdot 5$). $r = 3$이면 $p = 3(4c + 1)$, $r = 9$이면 $p = 3(4c + 3)$이어서 $3 \mid p$이고, (가)에 의해 $p = 3$이 되어 어긋난다. 따라서 $r \in \{1, 5, 7, 11\}$이고, $r$이 하나뿐이므로 나머지의 (2)에 의해 진술의 네 합동 가운데 정확히 하나가 성립한다.

*네 경우의 값.* (나)에 의해 $p \equiv r \pmod 4$이고 $p \equiv r \pmod 3$이다. $r = 1, 5, 7, 11$에서 $r = 4 \cdot 0 + 1$, $4 \cdot 1 + 1$, $4 \cdot 1 + 3$, $4 \cdot 2 + 3$이고 $r = 3 \cdot 0 + 1$, $3 \cdot 1 + 2$, $3 \cdot 2 + 1$, $3 \cdot 3 + 2$이므로, 합동의 추이성에 의해 $p$는 법 $4$로 차례로 $1, 1, 3, 3$과, 법 $3$으로 차례로 $1, 2, 1, 2$와 합동이다. −1의 기호의 (2)에 의해 $(-1)^m = \left(\frac{-1}{p}\right)$이고, −1의 기호의 (3)에 의해 이것은 $p \equiv 1 \pmod 4$이면 $1$, $p \equiv 3 \pmod 4$이면 $-1$이다. 기호의 (2)를 법 $3$에 쓰고 (4)를 쓰면 $\left(\frac{p}{3}\right)$는 $p \equiv 1 \pmod 3$이면 $\left(\frac{1}{3}\right) = 1$, $p \equiv 2 \pmod 3$이면 $\left(\frac{2}{3}\right) = -1$이다. 따라서 $\left(\frac{3}{p}\right) = (-1)^m\left(\frac{p}{3}\right)$은 $r = 1, 5, 7, 11$에서 차례로
$$
\begin{aligned}
&1 \cdot 1 = 1, \quad 1 \cdot (-1) = -1, \\
&(-1) \cdot 1 = -1, \quad (-1)(-1) = 1
\end{aligned}
$$
이다. 네 경우 가운데 정확히 하나가 성립하고 $1 \ne -1$이므로, $\left(\frac{3}{p}\right) = 1$이면 $r$은 $5$나 $7$이 아니어서 $1$이나 $11$이고, $\left(\frac{3}{p}\right) = -1$이면 $r$은 $1$이나 $11$이 아니어서 $5$나 $7$이다. 거꾸로는 방금 계산한 값이다.

**(2)** (4)에 의해 $5$는 홀수인 소수이고 $5 = 2 \cdot 2 + 1$이다. $p \ne 5$이므로 상호법칙의 (3)을 $q = 5$, $m' = 2$에 쓰면 $\left(\frac{p}{5}\right)\left(\frac{5}{p}\right) = (-1)^{2m}$이고, $2m$은 짝수이므로 −1의 기호의 (1)에 의해 이 값은 $1$이다. $5 \mid p$이면 (가)에 의해 $p = 5$가 되어 어긋나므로 $5 \nmid p$이고, 기호의 (1)에 의해 $\left(\frac{p}{5}\right)\left(\frac{p}{5}\right) = 1$이다. 양변에 $\left(\frac{p}{5}\right)$를 곱하면 $\left(\frac{5}{p}\right) = \left(\frac{p}{5}\right)$이다.

$p$를 $5$로 나눈 나머지를 $r$, 몫을 $c$라 하면 $p = 5c + r$, $0 \le r \le 4$이고 나머지의 (1)에 의해 $p \equiv r \pmod 5$이며 이런 $r$은 하나뿐이다. $r = 0$이면 $5 \mid p$가 되어 어긋나므로 $r \in \{1, 2, 3, 4\}$이고, 나머지의 (2)에 의해 네 합동 가운데 정확히 하나가 성립한다. 기호의 (2)와 (4)에 의해 $\left(\frac{5}{p}\right) = \left(\frac{p}{5}\right) = \left(\frac{r}{5}\right)$은 $r = 1, 2, 3, 4$에서 차례로 $1, -1, -1, 1$이다. (1)과 같은 논법으로 진술의 두 "정확히"가 나온다.

**(3)** (4)에 의해 $3$은 홀수인 소수이고 $3 = 2 \cdot 1 + 1$이므로, 상호법칙의 (2)를 상호법칙의 진술의 $p$ 자리에 $3$을, $q$ 자리에 이 항목의 $p$를 넣어 쓰면($3 \ne p$) $\left(\frac{p}{3}\right) = \left(\frac{3^*}{p}\right)$이다. 여기서 $3^* = (-1)^1 \cdot 3 = -3$이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)에 의해 $(-1)^1 = -1$). 따라서 $\left(\frac{-3}{p}\right) = \left(\frac{p}{3}\right)$이다.

$p$를 $3$으로 나눈 나머지를 $r$, 몫을 $c$라 하면 $p = 3c + r$, $0 \le r \le 2$이고 $p \equiv r \pmod 3$이며 이런 $r$은 하나뿐이다. $r = 0$이면 $3 \mid p$가 되어 어긋나므로 $r \in \{1, 2\}$이고, 두 합동 가운데 정확히 하나가 성립한다. 기호의 (2)와 (4)에 의해 $\left(\frac{-3}{p}\right) = \left(\frac{r}{3}\right)$은 $r = 1$이면 $1$, $r = 2$이면 $-1$이고, (1)과 같은 논법으로 두 "정확히"가 나온다.

마지막 문장: $p \mid -3$이면 $p \mid 3$이고, (4)에 의해 $3$은 소수이므로 (가)에 의해 $p = 3$이 되어 어긋난다. 따라서 $p \nmid -3$이고, 이차잉여의 정의에 의해 $x^2 \equiv -3 \pmod p$인 정수 $x$가 있는 것은 정확히 $-3$이 법 $p$의 이차잉여일 때이며, 기호의 (1)에 의해 이것은 정확히 $\left(\frac{-3}{p}\right) = 1$일 때, 곧 $p \equiv 1 \pmod 3$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 61에서 3]
$61 = 2 \cdot 30 + 1 = 3 \cdot 20 + 1 = 4 \cdot 15 + 1 = 5 \cdot 12 + 1 = 6 \cdot 10 + 1 = 7 \cdot 8 + 5$이고 $8^2 = 64 > 61$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $61$은 소수입니다. $61 = 12 \cdot 5 + 1$이므로 $61 \equiv 1 \pmod{12}$이고, (1)에 의해 $\left(\frac{3}{61}\right) = 1$입니다. 실제로 $8^2 = 64 = 61 + 3$이므로 $8^2 \equiv 3 \pmod{61}$입니다.
:::

:::example[법 79에서 5와 −3]
$79 = 2 \cdot 39 + 1 = 3 \cdot 26 + 1 = 4 \cdot 19 + 3 = 5 \cdot 15 + 4 = 6 \cdot 13 + 1 = 7 \cdot 11 + 2 = 8 \cdot 9 + 7$이고 $9^2 = 81 > 79$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $79$는 소수입니다. $79 \equiv 4 \pmod 5$이므로 (2)에 의해 $\left(\frac{5}{79}\right) = 1$이고, $79 \equiv 1 \pmod 3$이므로 (3)에 의해 $\left(\frac{-3}{79}\right) = 1$입니다. 실제로 $20^2 = 400 = 5 \cdot 79 + 5$이고 $32^2 = 1024 = 13 \cdot 79 - 3$이므로 $20^2 \equiv 5$, $32^2 \equiv -3 \pmod{79}$입니다.
:::

:::counterexample[법 3으로 합동인 61과 79]
$61$과 $79$는 둘 다 $3$으로 나눈 나머지가 $1$이지만 $\left(\frac{3}{p}\right)$의 값은 다릅니다. 위의 예시에서 $\left(\frac{3}{61}\right) = 1$이고, $79 = 12 \cdot 6 + 7$이므로 (1)에 의해 $\left(\frac{3}{79}\right) = -1$입니다. 두 수는 $4$로 나눈 나머지가 $1$과 $3$으로 달라서 (1)의 부호 $(-1)^m$이 다릅니다. 그래서 $\left(\frac{3}{p}\right)$를 $p$를 $3$으로 나눈 나머지만으로 정할 수는 없습니다. $p$를 $3$으로 나눈 나머지만으로 정해지는 것은 (3)의 $\left(\frac{-3}{p}\right)$ 쪽이고, 실제로 $\left(\frac{-3}{61}\right) = \left(\frac{-3}{79}\right) = 1$입니다.
:::

## 확인 질문

:::check[$\left(\frac{3}{83}\right)$과 $\left(\frac{-3}{83}\right)$을 구하라.]
($83 = 2 \cdot 41 + 1 = 3 \cdot 27 + 2 = 4 \cdot 20 + 3 = 5 \cdot 16 + 3 = 6 \cdot 13 + 5 = 7 \cdot 11 + 6 = 8 \cdot 10 + 3 = 9 \cdot 9 + 2$이고 $10^2 > 83$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $83$은 소수입니다.) $83 = 12 \cdot 6 + 11$이므로 (1)에 의해 $\left(\frac{3}{83}\right) = 1$이고, $83 \equiv 2 \pmod 3$이므로 (3)에 의해 $\left(\frac{-3}{83}\right) = -1$입니다. 두 값은 [[legendre-symbol|르장드르 기호]]의 (4)와 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)($83 \equiv 3 \pmod 4$이므로 $\left(\frac{-1}{83}\right) = -1$)과도 맞습니다. 실제로 $13^2 = 169 = 2 \cdot 83 + 3$입니다.
:::

:::check[$\left(\frac{15}{71}\right)$을 구하라.]
($71 = 2 \cdot 35 + 1 = 3 \cdot 23 + 2 = 4 \cdot 17 + 3 = 5 \cdot 14 + 1 = 6 \cdot 11 + 5 = 7 \cdot 10 + 1 = 8 \cdot 8 + 7$이고 $9^2 > 71$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $71$은 소수입니다.) [[legendre-symbol|르장드르 기호]]의 (4)에 의해 $\left(\frac{15}{71}\right) = \left(\frac{3}{71}\right)\left(\frac{5}{71}\right)$입니다. $71 = 12 \cdot 5 + 11$이므로 (1)에 의해 $\left(\frac{3}{71}\right) = 1$이고, $71 \equiv 1 \pmod 5$이므로 (2)에 의해 $\left(\frac{5}{71}\right) = 1$입니다. 따라서 $\left(\frac{15}{71}\right) = 1$입니다. 실제로 $21^2 = 441 = 6 \cdot 71 + 15$입니다.
:::
