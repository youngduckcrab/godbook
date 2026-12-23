---
title: ℚ₂ 에서의 세 제곱의 합
title_en: Sums of Three Squares in the 2-adic Numbers
aliases: [2진수체의 세 제곱의 합, 2진수체의 네 제곱의 합, 4^k(8m + 7) 꼴의 수, sums of three squares in Q_2, sums of four squares in Q_2]
kind: proposition
field: number-theory
msc: ["11E08", "11E25", "11D88"]
level: undergrad
summary: "2진수체에서 네 제곱의 합이 0 인 것은 네 수가 모두 0 일 때뿐이다. 그래서 0 이 아닌 2진수 z 가 세 제곱의 합인 것은 −z 가 제곱이 아닌 것과 같다. 자연수가 2진수체에서 세 제곱의 합이 아닌 것은 4 의 거듭제곱과 8m + 7 의 곱일 때이다. 이런 자연수는 유리수 세 개나 정수 세 개의 제곱의 합도 아니다."
requires: [even-and-odd, division-theorem, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, rational-numbers-field, absolute-value-on-a-field, non-archimedean-absolute-value, p-adic-numbers, p-adic-integers, squares-in-2-adic-numbers]
proof: full
sources:
  - ref: clark-euclidean-adc-forms
    loc: "Introduction, Corollary 2 앞의 문단, p.2"
    checked: original
    note: "출처는 4ᵃ·7 꼴의 수가 2진 정수환에서 'primitive' 표현을 갖지 않아 세 제곱의 합이 7 을 나타내지 않고, 다른 일곱 종류는 나타낸다고 증명 없이 적는다. (2)가 이 내용이다. 이 항목은 네 제곱의 합이 0 이 되는 것은 네 수가 모두 0 일 때뿐이라는 (1)에서 이것을 끌어내고, 일곱 종류마다 식을 적는다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.3절 Representations, Corollary 6.16 의 b) (Theorem of Gauß-Legendre), p.79, 증명 p.80"
    checked: original
    note: "출처는 정수 a 가 세 정수의 제곱의 합인 조건으로 4 의 거듭제곱과 8k + 7 의 곱이 아니라는 것을 적고, 증명은 헨젤 보조정리로 법 8 의 계산에 옮겨진다고만 적는다. 음수를 빼는 조건은 적혀 있지 않다. (3)은 2진수체에서의 조건이고 (4)는 출처의 정리에서 필요하다는 쪽을 유리수까지 넓힌 것이다."
  - ref: moreno-three-squares
    loc: "1. Introduction, p.1"
    checked: original
    note: "출처는 세 개 이하의 제곱수의 합이 아닌 양의 정수 전체가 4ˢ(8m + 7) 꼴인 수 전체라는 것을 1798년의 르장드르의 결과로 적는다. (4)는 그 가운데 이 꼴이면 세 정수의 제곱의 합이 아니라는 쪽을 포함한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$2$진수체 $\mathbb{Q}_2$와 유리수를 $\mathbb{Q}_2$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, "$\mathbb{Q}_2$의 제곱"은 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 것이다. $4^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 거듭제곱이고 $4^0 = 1$이다. 다음이 성립한다.

1. (합이 $0$인 네 제곱) $x, y, z, w \in \mathbb{Q}_2$이고 $x^2 + y^2 + z^2 + w^2 = 0$이면 $x = y = z = w = 0$이다. 특히 $x^2 + y^2 + z^2 = 0$이면 $x = y = z = 0$이다.
2. (세 제곱의 합) $c \in \mathbb{Q}_2$이고 $c \ne 0$이라 하자. $c = x^2 + y^2 + z^2$인 $x, y, z \in \mathbb{Q}_2$가 있는 것은 정확히 $-c$가 $\mathbb{Q}_2$의 제곱이 아닐 때이다.
3. (자연수) $n$이 자연수라 하자.
   - (i) $-n$이 $\mathbb{Q}_2$의 제곱인 것은 정확히 $n = 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 있을 때이다.
   - (ii) $n = x^2 + y^2 + z^2$인 $x, y, z \in \mathbb{Q}_2$가 있는 것은 정확히 $n = 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 없을 때이다.
4. (유리수와 정수) $k$, $m$이 $0$ 이상인 정수이고 $n = 4^k(8m + 7)$이면, $n = x^2 + y^2 + z^2$인 유리수 $x$, $y$, $z$는 없다. 특히 $n$은 세 정수의 제곱의 합이 아니다.
:::

:::english
The field $\mathbb{Q}_2$ of $2$-adic numbers and the convention for reading rational numbers as elements of $\mathbb{Q}_2$ are those of the entry on $p$-adic numbers, and "a square in $\mathbb{Q}_2$" is that of the entry on squares in the $2$-adic numbers. The power $4^k$ is that of the entry on prime powers and their divisors, with $4^0 = 1$. The following hold.

1. (Four squares with sum $0$) If $x, y, z, w \in \mathbb{Q}_2$ and $x^2 + y^2 + z^2 + w^2 = 0$, then $x = y = z = w = 0$. In particular, if $x^2 + y^2 + z^2 = 0$, then $x = y = z = 0$.
2. (Sums of three squares) Let $c \in \mathbb{Q}_2$ with $c \ne 0$. There are $x, y, z \in \mathbb{Q}_2$ with $c = x^2 + y^2 + z^2$ if and only if $-c$ is not a square in $\mathbb{Q}_2$.
3. (Natural numbers) Let $n$ be a natural number.
   - (i) $-n$ is a square in $\mathbb{Q}_2$ if and only if there are nonnegative integers $k$, $m$ with $n = 4^k(8m + 7)$.
   - (ii) There are $x, y, z \in \mathbb{Q}_2$ with $n = x^2 + y^2 + z^2$ if and only if there are no nonnegative integers $k$, $m$ with $n = 4^k(8m + 7)$.
4. (Rational numbers and integers) If $k$, $m$ are nonnegative integers and $n = 4^k(8m + 7)$, then there are no rational numbers $x$, $y$, $z$ with $n = x^2 + y^2 + z^2$. In particular, $n$ is not the sum of the squares of three integers.
:::

## 직관

$7$, $15$, $23$은 세 정수의 제곱의 합으로 쓸 수 없습니다. 홀수의 제곱은 $8$로 나눈 나머지가 $1$이고 짝수의 제곱은 $0$이나 $4$이므로, 세 개를 더해서 나머지 $7$을 만들 수 없기 때문입니다. $\mathbb{Q}_2$에서도 법 $8$의 계산이 같은 일을 합니다. (3)은 어떤 자연수가 $\mathbb{Q}_2$에서 막히는지를 빠짐없이 말합니다.

(1)을 네 제곱으로 적은 데에는 까닭이 있습니다. $c = x^2 + y^2 + z^2$이면서 $-c = w^2$이면 네 제곱의 합이 $0$이 됩니다. 그래서 네 제곱의 합이 $0$이 될 수 없다는 사실 하나에서, $-c$가 제곱인 $c$는 세 제곱의 합이 아니라는 것이 바로 나옵니다. 남은 종류는 일곱이고, 종류마다 식을 하나씩 찾으면 끝납니다. 종류에서 식 하나면 충분한 것은 제곱의 합에 제곱을 곱해도 제곱의 합이기 때문입니다.

$4^k$이 붙는 까닭도 같습니다. $4^k$은 제곱이므로 곱해도 종류가 바뀌지 않습니다.

## 증명

:::idea
(1)은 네 수를 절댓값이 가장 큰 것으로 나누어 적어도 하나가 $1$인 $2$진 정수로 바꾸고 법 $8$에서 비교한다. (2)는 (1)과 여덟 종류의 대표로 증명하고, (3)은 $-n$의 제곱 판정이다.
:::

:::hint
$\widehat{\mathbb{Z}}_2$의 원소의 제곱은 법 $8$로 $0$, $1$, $4$ 가운데 하나와 합동이고, $1$인 것은 가역원일 때입니다.
:::

:::hint
$-5$와 $-10$, $-2$가 세 제곱의 합인 것은 $\mathbb{Q}_2$의 제곱인 $-15$와 $-7$을 쓰면 보입니다.
:::

:::proof
$\widehat{\mathbb{Z}}_2$, $\widehat{\mathbb{Z}}_2^{\times}$와 합동은 [[p-adic-integers|p진 정수환]]의 것이다.

먼저 $u \in \widehat{\mathbb{Z}}_2$의 제곱을 법 $8$에서 본다. $u \in \widehat{\mathbb{Z}}_2^{\times}$이면 $u^2$은 가역원이고 $\mathbb{Q}_2$의 제곱이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (1)의 (i)에 의해 $u^2 \equiv 1 \pmod 8$이다. $u$가 가역원이 아니면 $u = 2v$인 $v \in \widehat{\mathbb{Z}}_2$가 있다([[p-adic-integers|p진 정수환]]의 (2)의 (i)). $v$가 가역원이면 $v^2 \equiv 1 \pmod 8$이므로 $u^2 = 4v^2 \equiv 4 \pmod 8$이고, $v$가 가역원이 아니면 $v = 2v'$인 $v' \in \widehat{\mathbb{Z}}_2$가 있어 $u^2 = 16v'^2 \equiv 0 \pmod 8$이다.

**(1)의 증명.** $x$, $y$, $z$, $w$ 가운데 $0$이 아닌 것이 있다고 하자. 넷 가운데 $|\cdot|_2$가 가장 큰 것 하나를 $d$라 하면 $d \ne 0$이다. 네 수를 $d$로 나눈 몫은 절댓값이 $1$ 이하이므로 모두 $\widehat{\mathbb{Z}}_2$의 원소이고, 적어도 하나는 $1$이다. 등식을 $d^2$으로 나누면 이 네 몫의 제곱의 합도 $0$이다. 네 몫 가운데 가역원의 개수를 $a$, 제곱이 법 $8$로 $4$와 합동인 것의 개수를 $b$라 하자. $1 \le a$이고 $a + b \le 4$이며, 위에서 본 것에 의해
$$
a + 4b \equiv 0 \pmod 8
$$
이다. $a$는 $4$의 배수이므로 $a = 4$이고 $b = 0$이다. 그러면 $a + 4b = 4$인데 $4 \not\equiv 0 \pmod 8$이다. 모순이므로 네 수는 모두 $0$이다. 뒤의 문장은 $w = 0$인 경우이다.

**(2)의 증명.** $-c = w^2$인 $w \in \mathbb{Q}_2$가 있다고 하자. $c = x^2 + y^2 + z^2$이면 $x^2 + y^2 + z^2 + w^2 = 0$이고 (1)에 의해 $w = 0$, 곧 $c = 0$이다. 이것은 $c \ne 0$에 어긋난다. 따라서 $c$는 세 제곱의 합이 아니다.

거꾸로 $-c$가 제곱이 아니라 하자. [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (5)에 의해 $c = gh^2$이고 $h \in \mathbb{Q}_2$인 $g$가 $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$ 가운데 있다. $g = -1$이면 $-c = h^2$이 제곱이므로 $g \ne -1$이다. $g = x^2 + y^2 + z^2$이면 $c = (hx)^2 + (hy)^2 + (hz)^2$이므로, 남은 일곱 수가 $\mathbb{Q}_2$에서 세 제곱의 합임을 보이면 된다. 양수인 넷은
$$
\begin{aligned}
1 &= 1^2 + 0^2 + 0^2, \\
2 &= 1^2 + 1^2 + 0^2, \\
5 &= 2^2 + 1^2 + 0^2, \\
10 &= 3^2 + 1^2 + 0^2
\end{aligned}
$$
이다. $-15 \equiv 1 \pmod 8$이고 $-7 \equiv 1 \pmod 8$이므로 같은 항목의 (2)에 의해 $\alpha^2 = -15$, $\beta^2 = -7$인 $\alpha, \beta \in \mathbb{Q}_2$가 있다. $\alpha$와 $\beta$는 $0$이 아니고
$$
\begin{aligned}
-5 &= 3\Bigl(\frac{5}{\alpha}\Bigr)^2, \\
-10 &= 6\Bigl(\frac{5}{\alpha}\Bigr)^2, \\
-2 &= 14\Bigl(\frac{1}{\beta}\Bigr)^2
\end{aligned}
$$
이다. 실제로 $3 \cdot \dfrac{25}{-15} = -5$, $6 \cdot \dfrac{25}{-15} = -10$, $\dfrac{14}{-7} = -2$이다. $3 = 1^2 + 1^2 + 1^2$, $6 = 2^2 + 1^2 + 1^2$, $14 = 3^2 + 2^2 + 1^2$이므로 세 수도 세 제곱의 합이다.

**(3)의 증명.** (i) $n = 2^j b$이고 $b$가 홀수인 정수 $j \ge 0$와 자연수 $b$가 정확히 하나씩 있다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)). $-n = 2^j(-b)$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해, $-n$이 $\mathbb{Q}_2$의 제곱인 것은 정확히 $j$가 짝수이고 $-b \equiv 1 \pmod 8$, 곧 $b \equiv 7 \pmod 8$일 때이다. $b$가 자연수이므로 $b \equiv 7 \pmod 8$인 것은 정확히 $b = 8m + 7$인 정수 $m \ge 0$이 있을 때이다. 따라서 $-n$이 제곱이면 $j = 2k$로 써서 $n = 4^k(8m + 7)$이다. 거꾸로 $n = 4^k(8m + 7)$이면 $j$와 $b$가 하나씩뿐이므로 $j = 2k$, $b = 8m + 7$이고 $-n$은 제곱이다.

(ii) $n \ne 0$이므로 (2)를 $c = n$에 쓰고 (i)과 합친다.

**(4)의 증명.** $n = x^2 + y^2 + z^2$인 유리수 $x$, $y$, $z$가 있으면 이 등식을 $\mathbb{Q}_2$에서 읽어도 성립한다. 이것은 (3)의 (ii)에 어긋난다. 정수는 유리수이므로 뒤의 문장도 성립한다.
:::

(4)의 거꾸로, 곧 $4^k(8m + 7)$ 꼴이 아닌 자연수가 유리수 세 개나 정수 세 개의 제곱의 합인지는 $\mathbb{Q}_2$만 보아서는 답할 수 없습니다. (3)은 $\mathbb{Q}_2$에서 막히지 않는다는 것만 말합니다.

## 예시와 반례

:::example[작은 수들]
$30$ 이하의 자연수 가운데 $4^k(8m + 7)$ 꼴은 $7$, $15$, $23$, $28$입니다. $28 = 4 \cdot 7$이고 나머지는 $k = 0$인 경우입니다. (4)에 의해 이 네 수는 유리수 세 개의 제곱의 합도 아닙니다.
:::

:::example[ℚ₂ 에서 음수인 −3]
$3$은 $4^k(8m + 7)$ 꼴이 아니므로 (3)의 (i)에 의해 $-3$은 $\mathbb{Q}_2$의 제곱이 아닙니다. $c = -3$이면 $-c = 3$이고, $3 \not\equiv 1 \pmod 8$이므로 $3$도 제곱이 아닙니다. (2)에 의해 $-3$은 $\mathbb{Q}_2$에서 세 제곱의 합입니다. 실제로 $\beta^2 = -7$이면 $-3 = \beta^2 + 2^2 + 0^2$입니다. 유리수나 실수에서는 음수가 제곱의 합일 수 없습니다.
:::

:::counterexample[다섯 제곱의 합으로 바꾼 (1)]
네 제곱의 합 대신 다섯 제곱의 합으로 바꾸면 (1)은 거짓입니다. $\beta^2 = -7$인 $\beta \in \mathbb{Q}_2$에 대하여 $\beta^2 + 2^2 + 1^2 + 1^2 + 1^2 = 0$입니다. 증명에서는 $a = 4$, $b = 1$이 되어 $a + 4b = 8$이 가능해집니다.
:::

:::counterexample[법 8 의 나머지만 보고 60 을 판정하기]
$60$을 $8$로 나눈 나머지는 $4$이고 $4 = 2^2 + 0^2 + 0^2$이므로 법 $8$의 합동식에는 해가 있습니다. 그래도 $60 = 4(8 \cdot 1 + 7)$이므로 $60$은 세 제곱의 합이 아닙니다. 먼저 $4$의 거듭제곱을 떼어 내고 나머지를 보아야 합니다.
:::

## 확인 질문

:::check[$-1$은 $\mathbb{Q}_2$에서 제곱 몇 개의 합으로 쓸 수 있습니까? 가장 적은 개수를 구하세요.]
$c = -1$이면 $-c = 1$이 제곱이므로 (2)에 의해 세 제곱의 합이 아닙니다. $0^2$을 더할 수 있으므로 제곱 하나나 둘의 합도 아닙니다. 네 개이면 됩니다. $\beta^2 = -7$이라 하면 $7 = 2^2 + 1^2 + 1^2 + 1^2$을 $\beta^2$으로 나누어 $-1 = \left(\dfrac{2}{\beta}\right)^2 + 3\left(\dfrac{1}{\beta}\right)^2$을 얻습니다. 답은 네 개입니다.
:::

:::check[$n = 240$은 세 유리수의 제곱의 합입니까?]
아닙니다. $240 = 16 \cdot 15 = 4^2(8 \cdot 1 + 7)$이므로 (4)에 의해 아닙니다.
:::
