---
title: 르장드르 기호의 예
title_en: Examples of Legendre Symbols
aliases: [이차잉여의 예, 르장드르 기호 계산]
kind: proposition
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 소수 23, 31, 37 을 법으로 이차잉여를 나열하고, 르장드르 기호의 곱셈성, −1 의 기호, 법 p 의 제곱근 공식, 이차 합동식의 해의 개수를 구체적인 수로 계산한다.
requires: [quadratic-residue, legendre-symbol, legendre-symbol-of-minus-one, square-roots-modulo-p, quadratic-congruences-modulo-p, prime-number, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절, 표 4.1 과 Example 4.1.8 (pp.72–73). 4.5절 둘째 문단 (p.87)
    checked: original
    note: "(1)의 (−1/23) = −1, (2/23) = 1, (−2/23) = −1 은 출처 Example 4.1.8(p.73)이 (69/389) 를 계산하는 도중에 (−1/23)(2/23) = (−1)^((23−1)/2)·1 = −1 로 얻는 것과 같은 대상, 같은 결론이다(출처는 (2/23) 에 Theorem 4.1.7 을 쓰고, 이 항목은 법 23 의 제곱을 나열해 얻었다). 반례 '법 23에서 2 + 3'의 '5 는 법 23 의 이차비잉여' 는 출처 표 4.1(p.72)의 (5/23) = −1 과 같은 값이다. (3)은 출처 4.5절(p.87)의 공식 b = a^((p+1)/4) 를 p = 31, a = 7 에 쓴 것이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 합동식 해 재계산, 작은 소수 판정을 진술로 올려 빈틈을 메움). 독립 검토 없음"
added: 2026-12-01
---

:::statement
이차잉여는 [[quadratic-residue|이차잉여]]의 뜻이고, 르장드르 기호는 [[legendre-symbol|르장드르 기호]]의 것이다. 거듭제곱은 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 것이다. $23$, $31$, $37$은 [[prime-number|소수]]이다.

1. (법 $23$) $\{1, \dots, 22\}$ 안의 법 $23$의 이차잉여는 $1, 2, 3, 4, 6, 8, 9, 12, 13, 16, 18$의 열한 개이다. $\left(\frac{-1}{23}\right) = -1$, $\left(\frac{2}{23}\right) = 1$, $\left(\frac{-2}{23}\right) = -1$이다.
2. (법 $37$) $6^2 \equiv -1$이고 $15^2 \equiv 3 \pmod{37}$이다. $\left(\frac{-1}{37}\right) = \left(\frac{3}{37}\right) = \left(\frac{-3}{37}\right) = 1$이다.
3. (법 $31$의 제곱근) $7^8 \equiv 10 \pmod{31}$이고 $10^2 \equiv 7 \pmod{31}$이다. 따라서 $\left(\frac{7}{31}\right) = 1$이고, $x^2 \equiv 7 \pmod{31}$인 $0$ 이상 $30$ 이하의 정수 $x$는 정확히 $10$과 $21$이다.
4. (법 $23$의 이차 합동식) $x^2 + 5x + 8 \equiv 0 \pmod{23}$인 $0$ 이상 $22$ 이하의 정수 $x$는 정확히 $7$과 $11$이다.
:::

:::english
Quadratic residues are as in the entry on quadratic residues, and the Legendre symbol is as in the entry on the Legendre symbol. Powers are those defined in the statement of the entry on congruence arithmetic. The numbers $23$, $31$, $37$ are primes.

1. (Modulo $23$) The quadratic residues modulo $23$ in $\{1, \dots, 22\}$ are the eleven numbers $1, 2, 3, 4, 6, 8, 9, 12, 13, 16, 18$. We have $\left(\frac{-1}{23}\right) = -1$, $\left(\frac{2}{23}\right) = 1$, $\left(\frac{-2}{23}\right) = -1$.
2. (Modulo $37$) $6^2 \equiv -1$ and $15^2 \equiv 3 \pmod{37}$. We have $\left(\frac{-1}{37}\right) = \left(\frac{3}{37}\right) = \left(\frac{-3}{37}\right) = 1$.
3. (Square roots modulo $31$) $7^8 \equiv 10 \pmod{31}$ and $10^2 \equiv 7 \pmod{31}$. Hence $\left(\frac{7}{31}\right) = 1$, and the integers $x$ with $0 \le x \le 30$ and $x^2 \equiv 7 \pmod{31}$ are exactly $10$ and $21$.
4. (A quadratic congruence modulo $23$) The integers $x$ with $0 \le x \le 22$ and $x^2 + 5x + 8 \equiv 0 \pmod{23}$ are exactly $7$ and $11$.
:::

## 직관

이 항목은 르장드르 기호를 세 가지 길로 계산합니다. 작은 법이면 $1^2, \dots, m^2$을 나열합니다([[quadratic-residue|이차잉여]]의 (6)). $-1$이면 법을 $4$로 나눈 나머지만 봅니다([[legendre-symbol-of-minus-one|−1의 르장드르 기호]]). 곱으로 쪼개지는 수이면 곱셈성으로 아는 값을 곱합니다([[legendre-symbol|르장드르 기호]]의 (4)). 이 항목의 (1)과 (2)는 셋을 함께 씁니다. (3)과 (4)는 판정에서 한 걸음 나아가 해를 실제로 찾습니다.

## 증명

:::proof
아래에서 합동의 계산은 정수의 계산과 [[congruence-modulo-n|합동]]의 정의로 확인한다. "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$)이다.

**소수.** $23 = 2 \cdot 11 + 1 = 3 \cdot 7 + 2 = 4 \cdot 5 + 3$이고 $5^2 > 23$이다. $31 = 2 \cdot 15 + 1 = 3 \cdot 10 + 1 = 4 \cdot 7 + 3 = 5 \cdot 6 + 1$이고 $6^2 > 31$이다. $37 = 2 \cdot 18 + 1 = 3 \cdot 12 + 1 = 4 \cdot 9 + 1 = 5 \cdot 7 + 2 = 6 \cdot 6 + 1$이고 $7^2 > 37$이다. [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해 차례로 $2, 3, 4$와 $2, \dots, 5$와 $2, \dots, 6$은 각 수를 나누지 않고, (8)의 (ii)에 의해 세 수는 소수이다.

**(1)** $23 = 2 \cdot 11 + 1$이므로 $m = 11$이다. $k = 1, \dots, 11$의 $k^2$은 $1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121$이고, $25 = 23 + 2$, $36 = 23 + 13$, $49 = 46 + 3$, $64 = 46 + 18$, $81 = 69 + 12$, $100 = 92 + 8$, $121 = 115 + 6$이므로 $23$으로 나눈 나머지는 $1, 4, 9, 16, 2, 13, 3, 18, 12, 8, 6$이다. $a \in \{1, \dots, 22\}$라 하자. $23 \mid a$이면 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $23 \le a$가 되어 어긋나므로 $23 \nmid a$이다. [[quadratic-residue|이차잉여]]의 (6)의 (ii)에 의해 $a$가 이차잉여인 것은 정확히 $a \equiv k^2$인 $k \in \{1, \dots, 11\}$이 있을 때이다. $k^2$의 나머지를 $r_k$라 하면 $k^2 \equiv r_k$이므로([[residues-modulo-n|법 n에 대한 나머지]]의 (1)) $a \equiv k^2$인 것은 정확히 $a \equiv r_k$일 때이고([[congruence-is-an-equivalence-relation|합동은 동치관계]]), $a$와 $r_k$가 모두 $0$ 이상 $22$ 이하이므로 나머지의 (1)의 유일성에 의해 이것은 정확히 $a = r_k$일 때이다. 따라서 $\{1, \dots, 22\}$ 안의 이차잉여는 위의 열한 개의 나머지이고, 이들은 서로 다르다. 이것이 첫 문장이다. $23 = 4 \cdot 5 + 3$이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-1}{23}\right) = -1$이다. $2$는 위의 목록에 있으므로 기호의 (1)에 의해 $\left(\frac{2}{23}\right) = 1$이고, 기호의 (4)에 의해 $\left(\frac{-2}{23}\right) = \left(\frac{-1}{23}\right)\left(\frac{2}{23}\right) = -1$이다.

**(2)** $6^2 = 36 = 37 - 1$이고 $15^2 = 225 = 6 \cdot 37 + 3$이다. $37 \nmid -1$, $37 \nmid 3$이므로 $-1$과 $3$은 법 $37$의 이차잉여이고 기호의 (1)에 의해 두 기호는 $1$이다. 기호의 (4)에 의해 $\left(\frac{-3}{37}\right) = 1 \cdot 1 = 1$이다. ($-1$의 기호는 $37 = 4 \cdot 9 + 1$과 −1의 르장드르 기호의 (3)으로도 얻는다.)

**(3)** $7^2 = 49 = 31 + 18$, $7^4 \equiv 18^2 = 324 = 10 \cdot 31 + 14$, $7^8 \equiv 14^2 = 196 = 6 \cdot 31 + 10$이고([[congruence-arithmetic|합동의 계산]]의 (5)), $10^2 = 100 = 3 \cdot 31 + 7$이다. 따라서 $x = 10$이 $x^2 \equiv 7$을 만족하고, $31 \nmid 7$이므로 $7$은 이차잉여이며 $\left(\frac{7}{31}\right) = 1$이다. ($31 = 4 \cdot 7 + 3$이므로 $10 \equiv 7^{7+1}$은 [[square-roots-modulo-p|법 p의 제곱근]]의 (3)이 주는 제곱근이다.) 법 p의 제곱근의 (2)의 (ii)에 의해, $x_0 = 10$으로 두면 해는 $10$과 $31 - 10 = 21$뿐이다.

**(4)** $a = 1$, $b = 5$, $c = 8$이고 $23 \nmid 1$이다. $D = 25 - 32 = -7 = 16 - 23 \equiv 16 = 4^2 \pmod{23}$이고 $23 \nmid 16$이므로 $D$는 이차잉여이다. [[quadratic-congruences-modulo-p|법 p의 이차 합동식]]의 (2)에 의해 해는 $0$ 이상 $22$ 이하에 정확히 $1 + 1 = 2$개 있다. $49 + 35 + 8 = 92 = 4 \cdot 23$이고 $121 + 55 + 8 = 184 = 8 \cdot 23$이므로 $7$과 $11$이 해이며 서로 다르므로, 해는 정확히 이 둘이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 23에서 −6]
$-6 = (-1) \cdot 2 \cdot 3$이므로 기호의 (4)를 두 번 쓰고 (1)의 목록($2$와 $3$이 있다)을 쓰면 $\left(\frac{-6}{23}\right) = (-1) \cdot 1 \cdot 1 = -1$입니다. 실제로 $-6 \equiv 17 \pmod{23}$이고 $17$은 (1)의 목록에 없습니다.
:::

:::counterexample[법 23에서 2 + 3]
$2$와 $3$은 법 $23$의 이차잉여이지만 $2 + 3 = 5$는 (1)의 목록에 없으므로 이차비잉여입니다. 이차잉여의 합이 이차잉여라는 법칙은 없습니다. 기호는 곱을 지킬 뿐 합을 지키지 않습니다.
:::

## 확인 질문

:::check[(1)의 목록을 보지 않고 $\left(\frac{12}{23}\right)$을 구하라.]
$12 = 2^2 \cdot 3$이고 $23 \nmid 2$이므로 기호의 (5)에 의해 $\left(\frac{12}{23}\right) = \left(\frac{3}{23}\right)$입니다. $7^2 = 49 = 2 \cdot 23 + 3$이므로 $3$은 이차잉여이고 값은 $1$입니다.
:::

:::check[$\left(\frac{-3}{23}\right)$을 구하라.]
기호의 (4)와 (1)에 의해 $\left(\frac{-3}{23}\right) = \left(\frac{-1}{23}\right)\left(\frac{3}{23}\right) = (-1) \cdot 1 = -1$입니다. 실제로 $-3 \equiv 20 \pmod{23}$이고 $20$은 (1)의 목록에 없습니다.
:::
