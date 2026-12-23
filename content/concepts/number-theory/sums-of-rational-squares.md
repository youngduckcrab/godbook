---
title: 유리수의 제곱의 합
title_en: Sums of Rational Squares
aliases: [유리수 제곱의 합의 판정, 몇 개의 유리수의 제곱으로 쓸 수 있는가, sums of squares of rational numbers]
kind: theorem
field: number-theory
msc: ["11E25", "11E12", "11D09"]
level: undergrad
summary: 양의 유리수 a/b 가 유리수 몇 개의 제곱의 합인지는 자연수 ab 가 정수 몇 개의 제곱의 합인지와 같다. 네 개이면 언제나 되고, 세 개, 두 개, 한 개일 때의 조건을 적는다. 정수를 유리수의 제곱으로 쓰는 것과 정수의 제곱으로 쓰는 것은 네 개 이하에서 같은 조건이다.
proof: full
requires: [even-and-odd, congruence-modulo-n, prime-number, rational-numbers-field, sum-of-two-squares-theorem, exponent-of-a-prime-in-a-rational-number, davenport-cassels-lemma, three-square-theorem, four-square-theorem]
sources:
  - ref: clark-euclidean-adc-forms
    loc: "Introduction, Theorem 1 뒤의 문단과 Corollary 2 뒤의 문단, p.1–2; 2.3절 Example 2.3, 2.4, p.9"
    checked: original
    note: "출처는 세 유리수의 제곱의 합인 정수가 세 정수의 제곱의 합이라는 것을 적고, 두 정수의 제곱의 합에 관한 정리도 비슷하게 얻을 수 있다고 한다. (1)의 정수에 관한 문장의 r = 2, 3 인 경우이다. r = 1 인 경우는 Example 2.4 가 정역에서 적고, r = 4 인 경우는 Example 2.3 이 말하는, 양의 정수를 모두 나타내는 이차형식의 경우이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.3절 Representations, Corollary 6.16 의 a), b), c), p.79–80"
    checked: original
    note: "정수가 두 개, 세 개, 네 개의 정수의 제곱의 합인 조건이다. 유리수 a/b 에 관한 (2)–(4)는 이 조건을 ab 에 쓴 것이다."
  - ref: stein-elementary-number-theory
    loc: "5.7절 Sums of Two Squares, Theorem 5.7.1, p.117; 5.8절 Exercises 5.9, p.122; Answers and Hints, Chapter 5 의 9, p.153"
    checked: original
    note: "연습문제 5.9 는 (1)의 정수에 관한 문장의 r = 2 인 경우이다. 풀이는 공통분모의 제곱을 곱해도 소수의 지수의 짝홀이 바뀌지 않는다는 것과 Theorem 5.7.1 을 쓴다. (1)과 (4)를 합친 것과 같은 생각이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$r$은 $1$, $2$, $3$, $4$ 가운데 하나이다. [[rational-numbers-field|유리수]] $x$가 **$r$개의 유리수의 제곱의 합**이라는 것은 $x = x_1^2 + \cdots + x_r^2$인 유리수 $x_1, \dots, x_r$이 있다는 뜻이고, **$r$개의 정수의 제곱의 합**이라는 것은 $x_1, \dots, x_r$을 정수로 잡을 수 있다는 뜻이다. $r = 1$이면 $x = x_1^2$이라는 말이다. $0$은 언제나 $r$개의 정수의 제곱의 합이고, 음의 유리수는 $r$개의 유리수의 제곱의 합이 아니다. "$x$에서 $p$의 지수"는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이다. 다음이 성립한다.

1. (정수로 옮기기) 정수 $e$가 $r$개의 유리수의 제곱의 합인 것은 정확히 $e$가 $r$개의 정수의 제곱의 합일 때이다. $a$, $b$가 자연수이면, $\dfrac{a}{b}$가 $r$개의 유리수의 제곱의 합인 것은 정확히 자연수 $ab$가 $r$개의 정수의 제곱의 합일 때이다.

아래에서 $a$, $b$는 자연수이고 $x = \dfrac{a}{b}$이다. $\dfrac{a}{b}$는 기약분수가 아니어도 된다.

2. (네 개) $x$는 언제나 네 개의 유리수의 제곱의 합이다.
3. (세 개) $x$가 세 개의 유리수의 제곱의 합인 것은 정확히 $ab = 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 없을 때이다.
4. (두 개) $x$가 두 개의 유리수의 제곱의 합인 것은 정확히 [[congruence-modulo-n|합동]] $p \equiv 3 \pmod 4$를 만족하는 모든 [[prime-number|소수]] $p$에 대하여 $x$에서 $p$의 지수가 짝수일 때이다.
5. (한 개) $x$가 유리수의 제곱인 것은 정확히 모든 소수 $p$에 대하여 $x$에서 $p$의 지수가 짝수일 때이다.
:::

:::english
Let $r$ be one of $1$, $2$, $3$, $4$. To say that a rational number $x$ is a **sum of $r$ rational squares** means that there are rational numbers $x_1, \dots, x_r$ with $x = x_1^2 + \cdots + x_r^2$, and to say that it is a **sum of $r$ integer squares** means that $x_1, \dots, x_r$ can be taken to be integers. For $r = 1$ this says $x = x_1^2$. The number $0$ is always a sum of $r$ integer squares, and a negative rational number is never a sum of $r$ rational squares. The exponent of $p$ in $x$ is that of the entry on the exponent of a prime in a rational number. The following hold.

1. (Passing to integers) An integer $e$ is a sum of $r$ rational squares if and only if it is a sum of $r$ integer squares. If $a$, $b$ are natural numbers, then $\dfrac{a}{b}$ is a sum of $r$ rational squares if and only if the natural number $ab$ is a sum of $r$ integer squares.

Below, $a$, $b$ are natural numbers and $x = \dfrac{a}{b}$. The fraction $\dfrac{a}{b}$ need not be in lowest terms.

2. (Four) $x$ is always a sum of four rational squares.
3. (Three) $x$ is a sum of three rational squares if and only if there are no nonnegative integers $k$, $m$ with $ab = 4^k(8m + 7)$.
4. (Two) $x$ is a sum of two rational squares if and only if for every prime $p$ with $p \equiv 3 \pmod 4$ the exponent of $p$ in $x$ is even.
5. (One) $x$ is the square of a rational number if and only if for every prime $p$ the exponent of $p$ in $x$ is even.
:::

## 직관

$\dfrac{a}{b}$는 분모와 분자에 $b$를 곱하면 $\dfrac{ab}{b^2}$입니다. 분모가 제곱수이므로, 분자 $ab$를 제곱의 합으로 쓰면 $\dfrac{a}{b}$도 제곱의 합이 됩니다. 그래서 유리수에 관한 물음은 자연수 $ab$에 관한 물음과 같습니다.

자연수에서는 유리수의 제곱을 허락해도 새로 되는 것이 없습니다. 세 개까지는 다벤포트–캐슬스 보조정리가 말해 주고, 네 개이면 어차피 모든 자연수가 됩니다. 이 둘을 합친 것이 (1)이고, 나머지는 자연수에 관한 정리를 옮겨 적은 것입니다.

개수가 줄수록 조건이 많아집니다. 네 개이면 양수라는 것으로 충분하고, 세 개이면 $4^k(8m + 7)$이라는 꼴 하나를 피해야 합니다. 두 개이면 $4$로 나눈 나머지가 $3$인 소수를 모두 살펴야 하고, 한 개이면 모든 소수를 살펴야 합니다.

## 증명

:::idea
$\dfrac{a}{b} = \dfrac{ab}{b^2}$으로 자연수의 문제로 바꾸고, 네 개 이하의 제곱에 관한 정리를 차례로 쓴다.
:::

:::hint
$ab = b^2 \cdot \dfrac{a}{b}$입니다. 한쪽이 $r$개의 유리수의 제곱의 합이면 다른 쪽은 어떻습니까?
:::

:::proof
유리수의 제곱은 $0$ 이상이므로 음의 유리수는 제곱의 합이 아니고, $0 = 0^2 + \cdots + 0^2$이다.

**(1)의 증명.** 정수의 제곱의 합은 유리수의 제곱의 합이다. 거꾸로 정수 $e$가 $r$개의 유리수의 제곱의 합이라 하자. $r \le 3$이면 [[davenport-cassels-lemma|다벤포트–캐슬스 보조정리]]의 (4)에 의해 $e$는 $r$개의 정수의 제곱의 합이다. $r = 4$이면 $e \ge 0$이므로 [[four-square-theorem|라그랑주의 네 제곱수 정리]]의 (1)에 의해 그렇다.

$a$, $b$가 자연수라 하자. 유리수 $x_1, \dots, x_r$에 대하여 $\dfrac{a}{b} = x_1^2 + \cdots + x_r^2$이면 양변에 $b^2$을 곱하여
$$
ab = (bx_1)^2 + \cdots + (bx_r)^2
$$
을 얻는다. 거꾸로 유리수 $y_1, \dots, y_r$에 대하여 $ab = y_1^2 + \cdots + y_r^2$이면 양변을 $b^2$으로 나누어
$$
\frac{a}{b} = \Bigl(\frac{y_1}{b}\Bigr)^2 + \cdots + \Bigl(\frac{y_r}{b}\Bigr)^2
$$
을 얻는다. 따라서 $\dfrac{a}{b}$가 $r$개의 유리수의 제곱의 합인 것은 $ab$가 그런 것과 같고, 이것은 앞 문단에 의해 $ab$가 $r$개의 정수의 제곱의 합인 것과 같다.

**(2)의 증명.** 라그랑주의 네 제곱수 정리의 (1)에 의해 $ab$는 네 정수의 제곱의 합이다. (1)을 쓴다.

**(3)의 증명.** (1)과 [[three-square-theorem|세 제곱수의 합 정리]]의 (1)을 합친다.

**(4)의 증명.** $p$가 소수라 하자. $ab = b^2 x$이므로 유리수에서 소수의 지수의 (3)에 의해 $ab$에서 $p$의 지수는 $x$에서 $p$의 지수에 $b$에서 $p$의 지수의 $2$배를 더한 것이다. 그러므로 $ab$에서 $p$의 지수가 [[even-and-odd|짝수]]인 것은 정확히 $x$에서 $p$의 지수가 짝수일 때이다. 자연수 $ab$에서의 지수는 유리수로 보아도 같다(같은 항목의 (1)의 (ii)). (1)에 의해 $x$가 두 유리수의 제곱의 합인 것은 $ab$가 두 정수의 제곱의 합인 것과 같고, [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 (2)에 의해 이것은 $p \equiv 3 \pmod 4$인 모든 소수 $p$에 대하여 $ab$에서 $p$의 지수가 짝수라는 것과 같다.

**(5)의 증명.** 유리수에서 소수의 지수의 (6)의 (ii)이다.
:::

## 예시와 반례

:::example[몇 개가 있어야 하는가]
- $\dfrac{9}{4} = \left(\dfrac{3}{2}\right)^2$은 한 개로 됩니다.
- $\dfrac{2}{9}$에서 $2$의 지수가 $1$이므로 한 개로는 안 되지만, $\dfrac{2}{9} = \left(\dfrac{1}{3}\right)^2 + \left(\dfrac{1}{3}\right)^2$입니다.
- $\dfrac{3}{2}$에서 $3$의 지수가 $1$이므로 두 개로는 안 됩니다. $ab = 6 = 2^2 + 1^2 + 1^2$이므로 $\dfrac{3}{2} = 1^2 + \left(\dfrac{1}{2}\right)^2 + \left(\dfrac{1}{2}\right)^2$입니다.
- $\dfrac{5}{3}$에서는 $ab = 15 = 8 \cdot 1 + 7$이므로 세 개로는 안 됩니다. $15 = 3^2 + 2^2 + 1^2 + 1^2$이므로 $\dfrac{5}{3} = 1^2 + \left(\dfrac{2}{3}\right)^2 + \left(\dfrac{1}{3}\right)^2 + \left(\dfrac{1}{3}\right)^2$입니다.
:::

:::counterexample[분자와 분모를 따로 보기]
(3)에서 $ab$ 대신 $a$와 $b$를 따로 보면 틀린 답이 나옵니다. $5$와 $3$은 둘 다 세 제곱수의 합이지만 $\dfrac{5}{3}$은 세 유리수의 제곱의 합이 아닙니다. 거꾸로 $7$은 세 제곱수의 합이 아니지만 $\dfrac{7}{2}$에서는 $ab = 14 = 3^2 + 2^2 + 1^2$이므로 $\dfrac{7}{2} = \left(\dfrac{3}{2}\right)^2 + 1^2 + \left(\dfrac{1}{2}\right)^2$입니다.
:::

## 확인 질문

:::check[양의 유리수 $x$와 $\dfrac{1}{x}$은 필요한 제곱의 개수가 같습니까?]
같습니다. $x = \dfrac{a}{b}$이면 $\dfrac{1}{x} = \dfrac{b}{a}$이고, (1)의 조건은 둘 다 자연수 $ab$에 관한 같은 조건입니다. 직접 보면 $x = x_1^2 + \cdots + x_r^2$일 때 $\dfrac{1}{x} = \dfrac{x}{x^2} = \left(\dfrac{x_1}{x}\right)^2 + \cdots + \left(\dfrac{x_r}{x}\right)^2$입니다.
:::

:::check[$\dfrac{a}{b}$를 $\dfrac{ca}{cb}$로 고쳐 쓰면 $ab$가 $c^2ab$로 바뀝니다. (3)의 답이 달라지지 않습니까?]
달라지지 않습니다. (3)의 왼쪽 조건은 유리수 $x$만으로 정해지므로 오른쪽 조건도 그렇습니다. 예를 들어 $\dfrac{5}{3} = \dfrac{10}{6}$에서 $15$는 $60 = 4 \cdot 15$로 바뀌고 둘 다 $4^k(8m + 7)$ 꼴입니다. $\dfrac{15}{9}$로 쓰면 $135 = 8 \cdot 16 + 7$입니다.
:::
