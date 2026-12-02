---
title: 원시근이 있는 법의 예
title_en: Examples of Moduli with Primitive Roots
aliases: [법 25의 원시근, 법 54의 원시근, 법 63에는 원시근이 없다, examples of primitive roots modulo prime powers]
kind: proposition
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 법 5의 원시근 2에서 법 25의 원시근 17을 만들고, 17은 홀수이므로 법 50의 원시근이다. 2는 법 27의 원시근이지만 짝수이므로 법 54의 원시근은 2가 아니라 29이다. 법 63에서는 서로소인 모든 수의 18제곱이 1과 합동이어서 원시근이 없다.
requires: [even-and-odd, prime-number, well-ordering-principle, divisibility, division-theorem, euclids-lemma, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, congruence-is-an-equivalence-relation, integer-cancellation, prime-power-divisors, laws-of-exponents-for-integers, euler-phi-function, order-modulo-n, primitive-root-modulo-n, primitive-root-test, euler-phi-of-prime-power, euler-phi-is-multiplicative, binomial-lifting-modulo-prime-powers, primitive-roots-modulo-odd-prime-powers, moduli-with-primitive-roots]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5절, SAGE Example 2.5.2, p.40; 2.5.2절, Example 2.5.13, p.43; 2.6절, 연습문제 2.28, p.47; Answers and Hints, 2장의 28번, p.151"
    checked: original
    note: "출처에서 지수가 2 이상인 소수의 거듭제곱 법의 원시근의 예는 Example 2.5.13(p.43)의 법 9 의 원시근 2, 5 와 연습문제 2.28 (c)(p.47)의 법 125 의 원시근(답 p.151 은 '2 is a primitive root modulo 125')이다. (1)은 연습문제 2.28 (c)와 같은 소수 5 의 거듭제곱 법을 다루고, (2)의 '2 는 법 27 의 원시근'은 Example 2.5.13 의 '2 는 법 9 의 원시근'과 같은 수를 3 의 더 높은 거듭제곱에서 다룬다. (1)의 '2 는 법 5 의 원시근'은 SAGE Example 2.5.2(p.40)가 내는 법 5 의 가장 작은 원시근 2 와 같다. 예시 '법 25에서 2의 위수'는 답 2.28 (c)와 같은 수 2 를 법 5² 에서 다룬다. 이 항목의 (1)은 법 25 의 원시근을 판정 대신 '홀수인 소수의 거듭제곱 법의 원시근' (1)의 만들기로 얻고, (2)는 판정으로 얻은 법 27 의 원시근에서 그 항목의 (3)의 홀짝으로 법 54 의 원시근을 얻는다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 원시근 재계산, 출처의 n = 1, 2 누락 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\operatorname{ord}_m$은 [[order-modulo-n|법 n에서의 위수]], 원시근은 [[primitive-root-modulo-n|법 n의 원시근]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다.

1. (법 $25$와 법 $50$) $2$는 법 $5$의 원시근이다. $2^5 \equiv 7 \pmod{25}$이고 $\operatorname{ord}_{25}(7) = 4$, $\operatorname{ord}_{25}(6) = 5$이다. $7 \cdot 6 \equiv 17 \pmod{25}$이고, $17$은 법 $25$의 원시근이며 법 $50$의 원시근이다. $\varphi(25) = \varphi(50) = 20$이다.
2. (법 $27$과 법 $54$) $\varphi(27) = \varphi(54) = 18$이다. $2$는 법 $27$의 원시근이지만 법 $54$의 원시근이 아니고, $29$는 법 $54$의 원시근이다.
3. (법 $63$) $\varphi(63) = 36$이고, $\gcd(x, 63) = 1$인 모든 정수 $x$에 대하여 $x^{18} \equiv 1 \pmod{63}$이다. 따라서 법 $63$의 원시근은 없다.
:::

:::english
The order $\operatorname{ord}_m$ is that of the entry on the order modulo $n$, primitive roots are those of the entry on primitive roots modulo $n$, and $\varphi$ is Euler's phi function.

1. (Moduli $25$ and $50$) $2$ is a primitive root modulo $5$. Moreover $2^5 \equiv 7 \pmod{25}$, $\operatorname{ord}_{25}(7) = 4$ and $\operatorname{ord}_{25}(6) = 5$. Also $7 \cdot 6 \equiv 17 \pmod{25}$, and $17$ is a primitive root modulo $25$ and modulo $50$. Here $\varphi(25) = \varphi(50) = 20$.
2. (Moduli $27$ and $54$) $\varphi(27) = \varphi(54) = 18$. The integer $2$ is a primitive root modulo $27$ but not modulo $54$, and $29$ is a primitive root modulo $54$.
3. (Modulus $63$) $\varphi(63) = 36$, and $x^{18} \equiv 1 \pmod{63}$ for every integer $x$ with $\gcd(x, 63) = 1$. Hence there is no primitive root modulo $63$.
:::

## 직관

(1)은 [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 만들기를 그대로 따른 것입니다. 법 $5$의 원시근 $2$를 $5$제곱한 $7$은 법 $25$에서 위수가 $4$이고, $1 + 5 = 6$은 위수가 $5$입니다. 두 위수가 서로소이므로 곱 $17$은 위수가 $20$인 원시근입니다. 위수를 $20$의 약수마다 확인하지 않고도 원시근을 하나 얻습니다.

(2)는 법 $2p^n$에서 홀짝이 중요하다는 것을 보입니다. 짝수는 $54$와 서로소가 아니므로 법 $54$의 원시근이 될 수 없고, 법 $27$의 원시근 $2$에 $27$을 더한 홀수 $29$가 그 자리를 대신합니다. (3)은 $63 = 9 \cdot 7$처럼 $3$ 이상이고 서로소인 두 인수로 나뉘는 법에서 위수가 $\varphi(n)$의 절반을 넘지 못한다는 것을 보입니다.

## 증명

:::idea
(1)은 올리는 보조정리와 홀수인 소수의 거듭제곱 법의 원시근의 (1), (3)을 수에 쓴다. (2)는 원시근 판정법으로 $2$를 확인한 뒤 홀짝을 본다. (3)은 원시근이 있는 법의 (1)이다.
:::

:::hint
$5$, $3$, $7$이 소수라는 것은 그보다 작은 $2$ 이상의 수로 나누어떨어지지 않는다는 것을 나눗셈 정리로 확인한다.
:::

:::proof
아래에서 "만들기의 ($k$)"는 [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 ($k$), "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "피 거듭제곱의 (3)"은 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3), "곱셈성의 ($k$)"는 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 ($k$)이다. 합동의 계산은 [[congruence-arithmetic|합동의 계산]]의 (2), (5)와 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (2), (3)으로 하고, 합동의 대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 2, 3이다. 자연수 $k$의 양의 약수 $d$가 $1 \le d \le k$를 만족한다는 것은 [[prime-number|소수]]의 진술에 있다.

먼저 $3$, $5$, $7$이 소수임을 본다. $3 = 2 \cdot 1 + 1$, $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$, $7 = 2 \cdot 3 + 1 = 3 \cdot 2 + 1 = 4 \cdot 1 + 3 = 5 \cdot 1 + 2 = 6 \cdot 1 + 1$이고 나머지가 $0$이 아니므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $1$과 자기 자신 사이의 정수는 이 수들을 나누지 않는다. 양의 약수는 $1$ 이상 자기 자신 이하이므로 세 수의 양의 약수는 $1$과 자기 자신뿐이다. 셋 다 $2$가 아니다.

**(1)** $25 = 5^2$이므로 피 거듭제곱의 (3)에 의해 $\varphi(25) = 5 \cdot 4 = 20$이고, $25 = 2 \cdot 12 + 1$은 홀수이므로 곱셈성의 (4)에 의해 $\varphi(50) = \varphi(25) = 20$이다.

$2$가 법 $5$의 원시근임을 본다. $2^4 = 16 = 5 \cdot 3 + 1$이므로 $2^4 \equiv 1 \pmod 5$이고, $2^2 = 4$이며 $4 - 1 = 3$은 $5$의 배수가 아니므로($5 \cdot 0 < 3 < 5 \cdot 1$) $2^2 \not\equiv 1 \pmod 5$이다. $16 - 1$이 $5$의 배수이므로 $1 = 2 \cdot 2^3 - 5 \cdot 3$이고 $2$와 $5$의 공약수는 $1$을 나누므로 $\gcd(2, 5) = 1$이다. $4 = 2 \cdot 2$의 소인수는 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $2$뿐이므로 [[primitive-root-test|원시근 판정법]]의 (1)에 의해 $\operatorname{ord}_5(2) = 4$이다. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $\varphi(5) = 4$이므로 $2$는 법 $5$의 원시근이다.

$2^5 = 32 = 25 + 7$이므로 $2^5 \equiv 7 \pmod{25}$이다. 만들기의 (1)을 $p = 5$, $n = 2$, $g = 2$에 쓰면 $h = 2^5$에 대하여 $\operatorname{ord}_{25}(2^5) = 4$이고, 위수의 (5)에 의해 $\operatorname{ord}_{25}(7) = 4$이다. [[binomial-lifting-modulo-prime-powers|법 pⁿ으로 올리는 보조정리]]의 (5)의 (i)에 의해 $\operatorname{ord}_{25}(6) = 5$이다. 만들기의 (1)에 의해 $2^5 \cdot 6$은 법 $25$의 원시근이다. $7 \cdot 6 = 42 = 25 + 17$이므로 $2^5 \cdot 6 \equiv 7 \cdot 6 \equiv 17 \pmod{25}$이고, [[primitive-root-modulo-n|법 n의 원시근]]의 (4)에 의해 $17$은 법 $25$의 원시근이다. $17 = 2 \cdot 8 + 1$은 홀수이므로 만들기의 (3)에 의해 $17$은 법 $50$의 원시근이다.

**(2)** $27 = 3^3$이므로 피 거듭제곱의 (3)에 의해 $\varphi(27) = 9 \cdot 2 = 18$이고, $27$은 홀수이므로 곱셈성의 (4)에 의해 $\varphi(54) = 18$이다. 피 거듭제곱의 (1)에 의해 $3 \nmid 2$이므로 $\gcd(2, 27) = 1$이다.

$18 = 2 \cdot 3 \cdot 3$이므로 $18$의 소인수는 유클리드 보조정리의 2에 의해 $2$와 $3$뿐이고, $18 = 2 \cdot 9 = 3 \cdot 6$이다. $2^6 = 64 = 54 + 10$이므로 $2^6 \equiv 10 \pmod{27}$이고, $2^9 = 2^6 \cdot 2^3 \equiv 10 \cdot 8 = 80 = 54 + 26$이므로 $2^9 \equiv 26 \pmod{27}$이다. $10 - 1 = 9$와 $26 - 1 = 25$는 $0$보다 크고 $27$보다 작아 $27$의 배수가 아니므로 $2^6 \not\equiv 1$, $2^9 \not\equiv 1 \pmod{27}$이다. 원시근 판정법의 (2)에 의해 $2$는 법 $27$의 원시근이다.

$2$는 짝수이므로 만들기의 (3)에 의해 법 $54$의 원시근이 아니다. $2 + 27 = 29 = 2 \cdot 14 + 1$은 홀수이므로 만들기의 (3)의 셋째 문장에 의해 $29$는 법 $54$의 원시근이다.

**(3)** $63 = 9 \cdot 7$이고 $9 = 3^2$이다. $3 \nmid 7$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(9, 7) = 1$이다. 피 거듭제곱의 (3)과 오일러 피 함수의 (4)에 의해 $\varphi(9) = 3 \cdot 2 = 6$, $\varphi(7) = 6$이고, 곱셈성의 (3)에 의해 $\varphi(63) = 36$이다. $9 \ge 3$, $7 \ge 3$이므로 [[moduli-with-primitive-roots|원시근이 있는 법]]의 (1)에 의해 $\varphi(63) = 2c$인 자연수 $c$에 대하여 $\gcd(x, 63) = 1$인 모든 $x$에서 $x^c \equiv 1 \pmod{63}$이고 법 $63$의 원시근은 없다. $2c = 36$이므로 [[integer-cancellation|소거 법칙]]의 2에 의해 $c = 18$이다.
:::

## 예시와 반례

:::example[법 25에서 2의 위수]
(1)의 만들기와 달리 $2$ 자신도 법 $25$의 원시근입니다. $2^{10} = 1024 = 25 \cdot 40 + 24$이므로 $2^{10} \equiv -1 \not\equiv 1 \pmod{25}$이고, $2^4 = 16 \not\equiv 1$입니다. $20 = 2 \cdot 2 \cdot 5$의 소인수 $2$, $5$에 대해 $20 = 2 \cdot 10 = 5 \cdot 4$이므로 [[primitive-root-test|원시근 판정법]]의 (2)에 의해 $2$는 법 $25$의 원시근입니다. 법 $p^n$의 원시근은 만들기가 주는 것 하나만이 아닙니다.
:::

:::counterexample[법 5와 법 25에서 7]
$7 \equiv 2 \pmod 5$이므로 [[order-modulo-n|법 n에서의 위수]]의 (5)에 의해 $7$은 법 $5$의 원시근입니다. 그러나 (1)에 의해 $\operatorname{ord}_{25}(7) = 4 \ne 20$이어서 $7$은 법 $25$의 원시근이 아닙니다. 법 $p$의 원시근이 법 $p^2$의 원시근이 아닐 수 있는 예입니다. $7$은 (1)의 $h = 2^5$와 법 $25$로 합동이고, $h$만으로는 위수가 $p - 1 = 4$에 그치므로 만들기는 위수가 $5$인 $1 + p$를 곱합니다.
:::

## 확인 질문

:::check[$17 + 25 = 42$는 법 $50$의 원시근인가?]
아닙니다. $42 = 2 \cdot 21$은 짝수이므로 [[primitive-roots-modulo-odd-prime-powers|홀수인 소수의 거듭제곱 법의 원시근]]의 (3)에 의해 법 $50$의 원시근이 아닙니다. $\gcd(42, 50) \ne 1$이기도 합니다. $42$는 법 $25$에서는 $17$과 합동이어서 법 $25$의 원시근입니다.
:::

:::check[법 $63$에서 $2$의 위수는 무엇인가?]
$6$입니다. $2^6 = 64 = 63 + 1$이므로 $2^6 \equiv 1 \pmod{63}$입니다. $6 = 2 \cdot 3$이고 $2^3 = 8$, $2^2 = 4$는 $1$과 합동이 아니므로 [[primitive-root-test|원시근 판정법]]의 (1)에 의해 위수는 $6$입니다. (3)의 상한 $18$보다도 작습니다.
:::
