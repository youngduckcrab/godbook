---
title: 상호법칙으로 계산하기
title_en: Computing with Quadratic Reciprocity
aliases: [르장드르 기호의 계산, 상호법칙의 예, 이차 상호법칙의 계산 예]
kind: proposition
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 소수 107, 113, 109 를 법으로, 수를 소인수로 쪼개고 이차 상호법칙으로 뒤집고 법으로 줄이는 일을 되풀이해 르장드르 기호를 계산하고, 그것으로 이차 합동식에 해가 없음을 판정한다.
requires: [legendre-symbol-of-three-and-five, quadratic-reciprocity, legendre-symbol-of-two, legendre-symbol-of-minus-one, legendre-symbol, quadratic-congruences-modulo-p, quadratic-residue, prime-number, congruence-modulo-n, congruence-arithmetic]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절 Statement of the Quadratic Reciprocity Law, Example 4.1.8 (p.73). 4.5절 Finding Square Roots, 첫 문단 (p.87). 4.6절 Exercises, 연습문제 4.1, 4.3 (p.89), 4.7 (p.90). Answers and Hints 의 4장 1번, 7번 (p.152)
    checked: original
    note: "(1)과 (2)는 출처 Example 4.1.8(p.73)이 (69/389) 를 (3/389)(23/389) 로 쪼개고, 상호법칙으로 (389/3), (389/23) 으로 뒤집은 뒤 법으로 줄이고, (−2/23) = (−1/23)(2/23) 을 두 보충 법칙으로 구하는 것과 같은 발상이다. 출처 연습문제 4.1(p.89)은 (3/97), (3/389), (22/11), (5!/7) 을 손으로 계산하게 하고 답(p.152)은 1, −1, 0, 1 이다. (3)은 출처 연습문제 4.7(p.90, 2¹³ − 1 을 소수로 받아들이고 x² ≡ 5 (mod 2¹³ − 1) 인 2¹³ 미만의 자연수 x 의 개수를 묻는다)과 그 답(p.152, 해가 둘이거나 없고 상호법칙으로 (5/p) = (p/5) 를 보아 정한다)과 같은 발상으로, 이차 합동식의 해가 있는지를 기호의 계산으로 정한다. 예시 '법 103에서 66'도 Example 4.1.8 과 같은 발상이다. 그 예시의 (3/103) = −1 은 출처 연습문제 4.3(p.89)의 한 경우(103 ≡ 7 (mod 12))이다. 확인 질문 '$x^2 + 5x + 9 \\equiv 0 \\pmod{103}$인 정수 $x$는 $0$ 이상 $102$ 이하에 몇 개인가?'는 연습문제 4.7 과 같은 발상이다. (3)과 이 확인 질문은 출처 4.5절(p.87)의 'Using Theorem 4.1.7, we can decide whether or not b² − 4ac is a perfect square in Z/pZ, and hence whether or not ax² + bx + c = 0 has a solution in Z/pZ' 와 같은 발상이다. 확인 질문 '$\\left(\\frac{85}{101}\\right)$을 구하라.'의 (5/101) = 1 은 출처 p.73 의 (5/p) 공식(101 ≡ 1 (mod 5))으로 얻는 값과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(4x + 1 꼴 소수가 출처에 없다는 것과 연습문제 4.9 답의 (19/5) 오류를 원문으로 대조, (2/15) 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이고, 분수가 아니라 $-1$, $0$, $1$ 가운데 하나인 정수이다. 정수의 거듭제곱은 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 것이다. $7$, $11$, $101$, $103$, $107$, $109$, $113$은 [[prime-number|소수]]이다.

1. (인수로 쪼개기) $\left(\frac{-42}{107}\right) = -1$이고 $\left(\frac{42}{107}\right) = 1$이다. 또 $16^2 \equiv 42 \pmod{107}$이다.
2. (뒤집고 줄이기) $\left(\frac{101}{113}\right) = -1$이다.
3. (이차 합동식) $x^2 + 3x + 5 \equiv 0 \pmod{109}$인 정수 $x$는 없다.
:::

:::english
The Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry on the Legendre symbol; it is not a fraction but an integer equal to one of $-1$, $0$, $1$. Powers of integers are those defined in the statement of the entry on congruence arithmetic. The numbers $7$, $11$, $101$, $103$, $107$, $109$, $113$ are primes.

1. (Splitting into factors) $\left(\frac{-42}{107}\right) = -1$ and $\left(\frac{42}{107}\right) = 1$. Moreover, $16^2 \equiv 42 \pmod{107}$.
2. (Flipping and reducing) $\left(\frac{101}{113}\right) = -1$.
3. (A quadratic congruence) There is no integer $x$ with $x^2 + 3x + 5 \equiv 0 \pmod{109}$.
:::

## 직관

이 항목이 르장드르 기호를 계산하는 데 쓰는 도구는 네 가지입니다. 윗수를 법으로 줄이기([[legendre-symbol|르장드르 기호]]의 (2)), 윗수를 소인수로 쪼개고 제곱 인수를 떼기(같은 항목의 (4), (5)), $-1$과 $2$의 기호([[legendre-symbol-of-minus-one|−1의 르장드르 기호]], [[legendre-symbol-of-two|2의 르장드르 기호]]), 그리고 홀수인 소수끼리 위아래를 뒤집기([[quadratic-reciprocity|이차 상호법칙]])입니다. 윗수가 법보다 작은 홀수인 소수일 때 뒤집으면 법이 그 작은 수로 바뀌고, 그다음 줄이기로 윗수도 그보다 작아집니다. 이것을 되풀이하면 수가 계속 작아져 몇 걸음 안에 끝납니다.

이 항목은 세 가지 쓰임을 보입니다. (1)은 음수를 $-1$과 소수들로 쪼개어 각 기호를 따로 구합니다. (2)는 뒤집고 줄이는 일을 이어서 합니다. (3)은 이차 합동식의 해가 있는지를 판별식의 기호 하나로 판정합니다. 어느 경우든 제곱근을 찾지 않고도 답이 나옵니다. (1)의 $16^2 \equiv 42$는 계산이 맞는지 따로 확인하려고 덧붙인 것입니다.

## 증명

:::proof
아래에서 "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "−1의 기호의 ($k$)"는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 ($k$), "$2$의 기호의 ($k$)"는 [[legendre-symbol-of-two|2의 르장드르 기호]]의 ($k$), "상호법칙의 ($k$)"는 [[quadratic-reciprocity|이차 상호법칙]]의 ($k$), "$3$, $5$의 기호의 ($k$)"는 [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 ($k$)이다. 합동은 [[congruence-modulo-n|합동]]의 정의로 확인한다(예를 들어 $107 = 4 \cdot 26 + 3$이면 $107 - 3 = 4 \cdot 26$이므로 $107 \equiv 3 \pmod 4$이다).

**소수.** 다음 표는 다섯 수를 $2$부터 $10$까지로 나눈 몫과 나머지이다. 각 칸의 ($q$, $r$)은 그 수가 $q \cdot a + r$이고 $0 < r < a$라는 뜻이다.

| $a$ | $101$ | $103$ | $107$ | $109$ | $113$ |
|---|---|---|---|---|---|
| $2$ | $(50, 1)$ | $(51, 1)$ | $(53, 1)$ | $(54, 1)$ | $(56, 1)$ |
| $3$ | $(33, 2)$ | $(34, 1)$ | $(35, 2)$ | $(36, 1)$ | $(37, 2)$ |
| $4$ | $(25, 1)$ | $(25, 3)$ | $(26, 3)$ | $(27, 1)$ | $(28, 1)$ |
| $5$ | $(20, 1)$ | $(20, 3)$ | $(21, 2)$ | $(21, 4)$ | $(22, 3)$ |
| $6$ | $(16, 5)$ | $(17, 1)$ | $(17, 5)$ | $(18, 1)$ | $(18, 5)$ |
| $7$ | $(14, 3)$ | $(14, 5)$ | $(15, 2)$ | $(15, 4)$ | $(16, 1)$ |
| $8$ | $(12, 5)$ | $(12, 7)$ | $(13, 3)$ | $(13, 5)$ | $(14, 1)$ |
| $9$ | $(11, 2)$ | $(11, 4)$ | $(11, 8)$ | $(12, 1)$ | $(12, 5)$ |
| $10$ | $(10, 1)$ | $(10, 3)$ | $(10, 7)$ | $(10, 9)$ | $(11, 3)$ |

다섯 수는 모두 $11^2 = 121$보다 작으므로 [[quadratic-residue|이차잉여]]의 (8)의 (i), (ii)를 $k = 10$으로 쓰면 다섯 수는 소수이다. 또 $7 = 2 \cdot 3 + 1$, $3^2 > 7$이고 $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $4^2 > 11$이므로 같은 (8)에 의해 $7$과 $11$도 소수이다. 이 일곱 수는 모두 홀수이다.

**(1)** $-42 = (-1) \cdot 2 \cdot 3 \cdot 7$이므로 기호의 (4)를 세 번 쓰면
$$
\begin{aligned}
\left(\frac{-42}{107}\right) &= \left(\frac{-1}{107}\right)\left(\frac{2}{107}\right) \\
&\quad \cdot \left(\frac{3}{107}\right)\left(\frac{7}{107}\right)
\end{aligned}
$$
이다. 네 기호를 차례로 구한다.

- $107 = 4 \cdot 26 + 3$이므로 −1의 기호의 (3)에 의해 $\left(\frac{-1}{107}\right) = -1$이다.
- $107 = 8 \cdot 13 + 3$이므로 $2$의 기호의 (3)에 의해 $\left(\frac{2}{107}\right) = -1$이다.
- $107 = 12 \cdot 8 + 11$이므로 $3$, $5$의 기호의 (1)에 의해 $\left(\frac{3}{107}\right) = 1$이다.
- $7 = 4 \cdot 1 + 3$이고 $107 \equiv 3 \pmod 4$이므로 상호법칙의 (3)에 의해 $\left(\frac{7}{107}\right) = -\left(\frac{107}{7}\right)$이다. $107 = 7 \cdot 15 + 2$이므로 기호의 (2)에 의해 $\left(\frac{107}{7}\right) = \left(\frac{2}{7}\right)$이고, $7 = 8 \cdot 0 + 7$이므로 $2$의 기호의 (3)에 의해 이것은 $1$이다. 따라서 $\left(\frac{7}{107}\right) = -1$이다.

곱은 $(-1)(-1) \cdot 1 \cdot (-1) = -1$이다. $42 = (-1)(-42)$이므로 기호의 (4)에 의해 $\left(\frac{42}{107}\right) = \left(\frac{-1}{107}\right)\left(\frac{-42}{107}\right) = (-1)(-1) = 1$이다. 마지막으로 $16^2 = 256 = 2 \cdot 107 + 42$이므로 $16^2 \equiv 42 \pmod{107}$이다.

**(2)** $101 = 4 \cdot 25 + 1$이므로 상호법칙의 (3)의 마지막 문장에 의해 $\left(\frac{101}{113}\right) = \left(\frac{113}{101}\right)$이다. $113 = 101 + 12$이므로 기호의 (2)에 의해 $\left(\frac{113}{101}\right) = \left(\frac{12}{101}\right)$이다. $12 = 2^2 \cdot 3$이다. $101 \mid 2$이면 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $101 \le 2$가 되어 어긋나므로 $101 \nmid 2$이다. 기호의 (5)에 의해 $\left(\frac{12}{101}\right) = \left(\frac{3}{101}\right)$이다. $101 = 12 \cdot 8 + 5$이므로 $3$, $5$의 기호의 (1)에 의해 $\left(\frac{3}{101}\right) = -1$이다. 따라서 $\left(\frac{101}{113}\right) = -1$이다.

**(3)** $a = 1$, $b = 3$, $c = 5$이고, 같은 까닭($109 \le 1$이 아니다)으로 $109 \nmid 1$이다. 판별식은 $D = 3^2 - 4 \cdot 1 \cdot 5 = -11$이다. 기호의 (4)에 의해 $\left(\frac{-11}{109}\right) = \left(\frac{-1}{109}\right)\left(\frac{11}{109}\right)$이다. $109 = 4 \cdot 27 + 1$이므로 −1의 기호의 (3)에 의해 $\left(\frac{-1}{109}\right) = 1$이고, 상호법칙의 (3)의 마지막 문장에 의해 $\left(\frac{11}{109}\right) = \left(\frac{109}{11}\right)$이다. $109 = 11 \cdot 9 + 10$이므로 기호의 (2), (4)에 의해 $\left(\frac{109}{11}\right) = \left(\frac{10}{11}\right) = \left(\frac{2}{11}\right)\left(\frac{5}{11}\right)$이다. $11 = 8 \cdot 1 + 3$이므로 $2$의 기호의 (3)에 의해 $\left(\frac{2}{11}\right) = -1$이고, $11 = 5 \cdot 2 + 1$이므로 $3$, $5$의 기호의 (2)에 의해 $\left(\frac{5}{11}\right) = 1$이다. 따라서 $\left(\frac{-11}{109}\right) = 1 \cdot (-1) \cdot 1 = -1$이고, [[quadratic-congruences-modulo-p|법 p의 이차 합동식]]의 (2)에 의해 $x^2 + 3x + 5 \equiv 0 \pmod{109}$인 정수 $x$는 없다. $\blacksquare$
:::

## 예시와 반례

:::example[법 103에서 66]
$66 = 2 \cdot 3 \cdot 11$이므로 [[legendre-symbol|르장드르 기호]]의 (4)에 의해 $\left(\frac{66}{103}\right) = \left(\frac{2}{103}\right)\left(\frac{3}{103}\right)\left(\frac{11}{103}\right)$입니다. $103 = 8 \cdot 12 + 7$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 첫째 기호는 $1$이고, $103 = 12 \cdot 8 + 7$이므로 [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (1)에 의해 둘째 기호는 $-1$입니다. $11$과 $103 = 4 \cdot 25 + 3$은 둘 다 $4$로 나눈 나머지가 $3$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{11}{103}\right) = -\left(\frac{103}{11}\right)$이고, $103 = 11 \cdot 9 + 4$이고 $11 \nmid 2$($11 \le 2$가 아니므로 [[prime-number|소수]]의 진술)이므로 르장드르 기호의 (2), (5)에 의해 $\left(\frac{103}{11}\right) = \left(\frac{2^2}{11}\right) = 1$입니다. 그래서 셋째 기호는 $-1$이고, $\left(\frac{66}{103}\right) = 1 \cdot (-1)(-1) = 1$입니다. 실제로 $13^2 = 169 = 103 + 66$입니다.
:::

:::counterexample[부호를 빠뜨린 (7/107)]
(1)의 계산에서 상호법칙의 부호를 빠뜨려 $\left(\frac{7}{107}\right) = \left(\frac{107}{7}\right) = \left(\frac{2}{7}\right) = 1$이라고 하면 틀립니다. 실제로 $16^2 \equiv 42 \pmod{107}$이고 $107 \nmid 42$($107 \le 42$가 아니므로 [[prime-number|소수]]의 진술)이므로 [[quadratic-residue|이차잉여]]의 정의와 르장드르 기호의 (1)에 의해 $\left(\frac{42}{107}\right) = 1$입니다. $107 = 8 \cdot 13 + 3$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $\left(\frac{2}{107}\right) = -1$이고, $107 = 12 \cdot 8 + 11$이므로 [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (1)에 의해 $\left(\frac{3}{107}\right) = 1$입니다. [[legendre-symbol|르장드르 기호]]의 (4)에 의해
$$
\begin{aligned}
1 &= \left(\frac{2}{107}\right)\left(\frac{3}{107}\right)\left(\frac{7}{107}\right) \\
&= (-1) \cdot 1 \cdot \left(\frac{7}{107}\right)
\end{aligned}
$$
이므로 $\left(\frac{7}{107}\right) = -1$이어야 합니다. $7$과 $107$은 둘 다 $4$로 나눈 나머지가 $3$이어서 뒤집을 때 부호가 바뀝니다.
:::

## 확인 질문

:::check[$\left(\frac{85}{101}\right)$을 구하라.]
$85 = 5 \cdot 17$이므로 [[legendre-symbol|르장드르 기호]]의 (4)에 의해 $\left(\frac{85}{101}\right) = \left(\frac{5}{101}\right)\left(\frac{17}{101}\right)$입니다. $101 = 5 \cdot 20 + 1$이므로 [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (2)에 의해 $\left(\frac{5}{101}\right) = 1$입니다. $17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $17$은 소수이고, $17 \equiv 1 \pmod 4$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{17}{101}\right) = \left(\frac{101}{17}\right)$입니다. $101 = 17 \cdot 5 + 16$이고 $17 \nmid 4$($17 \le 4$가 아니므로 [[prime-number|소수]]의 진술)이므로 르장드르 기호의 (2), (5)에 의해 $\left(\frac{101}{17}\right) = \left(\frac{4^2}{17}\right) = 1$입니다. 따라서 $\left(\frac{85}{101}\right) = 1$입니다. 실제로 $40^2 = 1600 = 15 \cdot 101 + 85$입니다.
:::

:::check[$x^2 + 5x + 9 \equiv 0 \pmod{103}$인 정수 $x$는 $0$ 이상 $102$ 이하에 몇 개인가?]
두 개입니다. 판별식은 $D = 25 - 36 = -11$이고 $103 \nmid 1$입니다($103 \le 1$이 아니므로 [[prime-number|소수]]의 진술). [[legendre-symbol|르장드르 기호]]의 (4)에 의해 $\left(\frac{-11}{103}\right) = \left(\frac{-1}{103}\right)\left(\frac{11}{103}\right)$입니다. $103 = 4 \cdot 25 + 3$이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-1}{103}\right) = -1$이고, $11$과 $103$이 둘 다 $4$로 나눈 나머지가 $3$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)과 르장드르 기호의 (2), (5)($103 = 11 \cdot 9 + 4$, $11 \nmid 2$)에 의해 $\left(\frac{11}{103}\right) = -\left(\frac{103}{11}\right) = -\left(\frac{2^2}{11}\right) = -1$입니다. 따라서 $\left(\frac{-11}{103}\right) = 1$이고, [[quadratic-congruences-modulo-p|법 p의 이차 합동식]]의 (2)에 의해 해는 $1 + 1 = 2$개입니다. 실제로 $15^2 + 5 \cdot 15 + 9 = 309 = 3 \cdot 103$이고 $83^2 + 5 \cdot 83 + 9 = 7313 = 71 \cdot 103$입니다.
:::
