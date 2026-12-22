---
title: 합동수의 예
title_en: Examples of Congruent Numbers
aliases: [작은 합동수, small congruent numbers]
kind: proposition
field: number-theory
msc: ["11D09", "11G05"]
level: undergrad
summary: 5, 6, 7, 13, 14, 15, 21, 30 이 합동수임을 직각삼각형과 타원곡선의 점으로 확인한다. 이 수들에는 넓이가 그 수인 유리수 직각삼각형이 무한히 많다. 반대로 n 이 제곱수이면 타원곡선 y² = x³ − n²x 의 유리수점은 네 개뿐이다.
requires: [irrationality-of-square-root-of-nonsquare, congruent-number, primitive-pythagorean-triples, one-is-not-a-congruent-number, points-of-an-elliptic-curve, group-law-on-elliptic-curve, congruent-number-curve, doubles-on-congruent-number-curve, torsion-of-congruent-number-curve, infinitely-many-triangles]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Definition 6.5.6 뒤의 예와 목록, p.142, Proposition 6.5.7, p.143, Example 6.5.11, Example 6.5.12, p.144, Example 6.5.13, p.144–145, Theorem 6.5.14, p.145"
    checked: original
    note: "(1)의 삼각형과 점은 Example 6.5.11 의 것이고, 출처는 점 (−4, −6) 에서 시작해 y 의 부호가 다르다. (4)의 삼각형은 Example 6.5.13 의 계산 결과이며, 같은 곳에 (1), (2)의 삼각형도 있다. (6)의 n = 1 인 경우가 Example 6.5.12 이다. (5)의 네 수는 p.142 의 50 이하의 합동수 목록에 있으며, 출처는 거기에 삼각형을 적지 않는다. 확인 질문에 나오는 28 도 그 목록에 있다. p.142 는 1, 2, 3, 4 가 합동수가 아니라고 적으며 그 가운데 1 과 4 는 (6)의 경우이다. (7)은 Theorem 6.5.14 를 쓴 것이고, 예시 '간격이 7 인 세 제곱'은 Proposition 6.5.7 의 세 제곱을 n = 7 에서 계산한 것이다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, 첫 두 문단, p.1"
    checked: original
    note: "(3)의 삼각형 (24/5, 35/12, 337/60) 은 이 출처의 예이다. p.1 의 합동수 목록에 이 항목의 여덟 수와 확인 질문의 28 이 모두 있다."
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers, Proposition 2 뒤의 문단과 목록 (2), p.3–4, Corollary 8, p.6"
    checked: original
    note: "출처는 원시 피타고라스 세 수의 넓이에서 제곱 부분을 떼어 합동수의 목록을 만드는 방법을 적고, 목록 (2)에 이 항목의 여덟 수가 모두 있다. 예시 '매개화로 합동수 찾기'가 그 방법이다. 표의 첫 줄 (2, 1) 은 출처가 p.4 에서 6 을 얻는 쌍이다. 출처는 목록에 아직 나오지 않은 수를 두고 'it may simply be that they haven’t yet shown up on the list' 라고 적으며, 반례 '작은 수만 찾아보고 내리는 결론'이 같은 것을 말한다. Corollary 8 은 제곱 인수가 없는 수에 대한 (7)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
합동수는 [[congruent-number|합동수]]의 것이고, $\operatorname{Tri}(n)$, $\operatorname{Pt}(n)$과 전단사 $f_n$은 [[congruent-number-curve|합동수와 타원곡선]]의 것이다. $E_{-n^2,0}(\mathbb{Q})$와 $\mathbf{o}$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 정수배는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 것이다. 다음이 성립한다.

1. ($n = 5$) $5$는 합동수이다. $f_5\left(\frac{3}{2}, \frac{20}{3}, \frac{41}{6}\right) = (-4, 6)$이고
   $$
   2 \cdot (-4, 6) = \left(\frac{1681}{144},\ -\frac{62279}{1728}\right)
   $$
   이다. 이 점은 넓이가 $5$인 직각삼각형
   $$
   \left(\frac{1519}{492},\ \frac{4920}{1519},\ \frac{3344161}{747348}\right)
   $$
   을 준다.
2. ($n = 6$) $6$은 합동수이다. $f_6(3, 4, 5) = (-3, 9)$이다.
3. ($n = 7$) $7$은 합동수이다. $f_7\left(\frac{24}{5}, \frac{35}{12}, \frac{337}{60}\right) = \left(-\frac{49}{25}, \frac{1176}{125}\right)$이다.
4. ($n = 13$) $13$은 합동수이다. $f_{13}$은 $\left(\frac{323}{30}, \frac{780}{323}, \frac{106921}{9690}\right)$을 $\left(-\frac{36}{25}, \frac{1938}{125}\right)$로 보낸다.
5. (정수 변의 직각삼각형에서) $14$, $15$, $21$, $30$은 합동수이다.
6. (제곱수) $n$이 제곱수인 자연수이면
   $$
   \begin{aligned}
   &E_{-n^2,0}(\mathbb{Q}) \\
   &\ = \{\mathbf{o}, (0, 0), (n, 0), (-n, 0)\}
   \end{aligned}
   $$
   이다. $n = 1$, $4$, $9$가 그런 예이다.
7. (무한히 많은 삼각형) $n$이 $5$, $6$, $7$, $13$, $14$, $15$, $21$, $30$ 가운데 하나이면, 세 변이 유리수이고 넓이가 $n$인 직각삼각형이 무한히 많다.
:::

:::english
Congruent numbers are as in the entry on congruent numbers, and $\operatorname{Tri}(n)$, $\operatorname{Pt}(n)$ and the bijection $f_n$ are those of the entry on congruent numbers and elliptic curves. $E_{-n^2,0}(\mathbb{Q})$ and $\mathbf{o}$ are as in the entry on the points of an elliptic curve and the point at infinity, and integer multiples are as in the entry on the group law on an elliptic curve. Perfect squares are as in the entry on the irrationality of the square root of a nonsquare. The following hold.

1. ($n = 5$) $5$ is a congruent number. We have $f_5\left(\frac{3}{2}, \frac{20}{3}, \frac{41}{6}\right) = (-4, 6)$ and
   $$
   2 \cdot (-4, 6) = \left(\frac{1681}{144},\ -\frac{62279}{1728}\right).
   $$
   This point gives the right triangle
   $$
   \left(\frac{1519}{492},\ \frac{4920}{1519},\ \frac{3344161}{747348}\right)
   $$
   of area $5$.
2. ($n = 6$) $6$ is a congruent number. We have $f_6(3, 4, 5) = (-3, 9)$.
3. ($n = 7$) $7$ is a congruent number. We have $f_7\left(\frac{24}{5}, \frac{35}{12}, \frac{337}{60}\right) = \left(-\frac{49}{25}, \frac{1176}{125}\right)$.
4. ($n = 13$) $13$ is a congruent number. The function $f_{13}$ sends $\left(\frac{323}{30}, \frac{780}{323}, \frac{106921}{9690}\right)$ to $\left(-\frac{36}{25}, \frac{1938}{125}\right)$.
5. (From right triangles with integer sides) $14$, $15$, $21$, $30$ are congruent numbers.
6. (Perfect squares) If the natural number $n$ is a perfect square, then
   $$
   \begin{aligned}
   &E_{-n^2,0}(\mathbb{Q}) \\
   &\ = \{\mathbf{o}, (0, 0), (n, 0), (-n, 0)\}.
   \end{aligned}
   $$
   Examples are $n = 1$, $4$, $9$.
7. (Infinitely many triangles) If $n$ is one of $5$, $6$, $7$, $13$, $14$, $15$, $21$, $30$, there are infinitely many right triangles of area $n$ whose three sides are rational.
:::

## 직관

합동수임을 보이는 일은 증거 하나를 내놓는 일입니다. 삼각형 하나, 또는 곡선 $y^2 = x^3 - n^2x$ 위의 $y \ne 0$인 유리수점 하나면 됩니다. 어느 쪽을 내놓아도 다른 쪽은 식으로 바로 나옵니다. 찾기는 어려워도 확인은 덧셈과 곱셈뿐입니다.

증거가 하나 있으면 저절로 무한히 많아집니다. $5$의 둘째 삼각형은 첫째 점을 두 배 해서 얻은 것인데, 변의 분모가 벌써 여섯 자리입니다. 눈으로 찾기 어려운 삼각형을 점의 덧셈이 대신 찾아 줍니다.

합동수가 아님을 보이는 일은 다릅니다. 증거를 못 찾았다는 것은 이유가 되지 않습니다. (6)은 [[one-is-not-a-congruent-number|1 은 합동수가 아니다]]라는 정리에 기대며, 이 항목은 $2$나 $3$이 합동수인지에 대해서는 말하지 않습니다.

## 증명

:::idea
(1)–(5)는 세 수의 제곱과 곱을 직접 계산한다. (6)은 제곱수가 합동수가 아니라는 것과, 합동수가 아니면 곡선의 유리수점이 네 개뿐이라는 것을 합친 것이다. (7)은 앞의 따름정리이다.
:::

:::proof
$\alpha^2 + \beta^2 = \gamma^2$이고 $\alpha\beta = 2n$인 유리수가 있으면 합동수의 (1)에 의해 $n$은 합동수이다. $f_n(\alpha, \beta, \gamma)$는 $-n\beta/(\alpha + \gamma)$와 $2n^2/(\alpha + \gamma)$를 좌표로 갖는다.

**(1)** $9^2 + 40^2 = 1681 = 41^2$을 $6^2$으로 나누면 $\left(\frac{3}{2}\right)^2 + \left(\frac{20}{3}\right)^2 = \left(\frac{41}{6}\right)^2$이고, $\frac{3}{2} \cdot \frac{20}{3} = 10$이다. $\alpha + \gamma = \frac{50}{6} = \frac{25}{3}$이므로 $x = -\frac{100}{3} \cdot \frac{3}{25} = -4$이고 $y = 50 \cdot \frac{3}{25} = 6$이다. [[doubles-on-congruent-number-curve|합동수 곡선의 두 배인 점]]의 (2)에 의해 $2 \cdot (-4, 6)$의 좌표는 $\left(\frac{41}{12}\right)^2 = \frac{1681}{144}$과
$$
\begin{aligned}
&\frac{1}{8} \cdot \frac{41}{6} \cdot \left(\frac{9}{4} - \frac{400}{9}\right) \\
&\ = \frac{41}{48} \cdot \left(-\frac{1519}{36}\right) \\
&\ = -\frac{62279}{1728}
\end{aligned}
$$
이다. 그 (4)의 세 수의 절댓값을 계산한다. $\alpha^2 - \beta^2 = -\frac{1519}{36}$, $\alpha\beta = 10$이므로 차례로
$$
\begin{gathered}
\frac{1519}{36} \cdot \frac{3}{41} = \frac{1519}{492}, \\
\frac{410}{3} \cdot \frac{36}{1519} = \frac{4920}{1519}, \\
\left(\frac{41^4}{6^4} + 400\right) \cdot \frac{3}{41} \cdot \frac{36}{1519} \\
= \frac{3344161}{747348}
\end{gathered}
$$
이다. 마지막 등식에서 $41^4 = 2825761$이고 $2825761 + 400 \cdot 1296 = 3344161$이며, $\frac{3 \cdot 36}{1296 \cdot 41 \cdot 1519} = \frac{1}{12 \cdot 41 \cdot 1519} = \frac{1}{747348}$이다. 합동수와 타원곡선의 (3)의 (ii)에 의해 세 절댓값은 넓이가 $5$인 직각삼각형을 준다.

**(2)** $3^2 + 4^2 = 5^2$이고 $3 \cdot 4 = 12$이다. $\alpha + \gamma = 8$이므로 $x = -\frac{24}{8} = -3$, $y = \frac{72}{8} = 9$이다.

**(3)** $288^2 + 175^2 = 82944 + 30625 = 113569 = 337^2$을 $60^2$으로 나누면 $\left(\frac{24}{5}\right)^2 + \left(\frac{35}{12}\right)^2 = \left(\frac{337}{60}\right)^2$이고, $\frac{24}{5} \cdot \frac{35}{12} = 14$이다. $\alpha + \gamma = \frac{288 + 337}{60} = \frac{125}{12}$이므로
$$
\begin{aligned}
x &= -7 \cdot \frac{35}{12} \cdot \frac{12}{125} = -\frac{49}{25}, \\
y &= 98 \cdot \frac{12}{125} = \frac{1176}{125}
\end{aligned}
$$
이다.

**(4)** $9690 = 323 \cdot 30$이므로 세 수에 $9690$을 곱하면 $323^2 = 104329$, $780 \cdot 30 = 23400$, $106921$이다. $r = 325$, $s = 36$으로 두면 $r^2 = 105625$, $s^2 = 1296$이므로
$$
\begin{gathered}
r^2 - s^2 = 104329, \\
2rs = 23400, \\
r^2 + s^2 = 106921
\end{gathered}
$$
이고, $(r^2 - s^2)^2 + (2rs)^2 = (r^2 + s^2)^2$이다. 또 $\frac{323}{30} \cdot \frac{780}{323} = 26$이다. $\alpha + \gamma = \frac{2r^2}{9690} = \frac{211250}{9690} = \frac{21125}{969}$이므로
$$
\begin{aligned}
x &= -13 \cdot \frac{780}{323} \cdot \frac{969}{21125} \\
&= -\frac{13 \cdot 780 \cdot 3}{21125} = -\frac{36}{25}, \\
y &= 338 \cdot \frac{969}{21125} = \frac{1938}{125}
\end{aligned}
$$
이다. 여기서 $21125 = 13^2 \cdot 125$이다.

**(5)** 합동수의 (2)에 의해 $a^2 + b^2 = c^2$이고 $ab = 2nk^2$인 자연수가 있으면 된다.

| $n$ | $(a, b, c)$ | $k$ | $ab = 2nk^2$ |
|---|---|---|---|
| $14$ | $(16, 63, 65)$ | $6$ | $1008$ |
| $15$ | $(8, 15, 17)$ | $2$ | $120$ |
| $21$ | $(7, 24, 25)$ | $2$ | $168$ |
| $30$ | $(5, 12, 13)$ | $1$ | $60$ |

제곱의 합은 차례로 $256 + 3969 = 4225$, $64 + 225 = 289$, $49 + 576 = 625$, $25 + 144 = 169$이고, 이것은 $65^2$, $17^2$, $25^2$, $13^2$이다.

**(6)** [[one-is-not-a-congruent-number|1 은 합동수가 아니다]]의 (2)에 의해 제곱수 $n$은 합동수가 아니다. [[torsion-of-congruent-number-curve|합동수 곡선의 꼬임점]]의 (4)의 마지막 문장이 (6)이다. $1 = 1^2$, $4 = 2^2$, $9 = 3^2$은 제곱수이다.

**(7)** 여덟 수는 (1)–(5)에 의해 합동수이므로 [[infinitely-many-triangles|넓이가 같은 직각삼각형은 무한히 많다]]의 (2)를 쓴다.
:::

## 예시와 반례

:::example[매개화로 합동수 찾기]
[[primitive-pythagorean-triples|원시 피타고라스 세 수]]의 넓이는 $rs(r - s)(r + s)$입니다. 이 수에서 제곱 부분을 떼면 합동수가 하나 나옵니다.

| $(r, s)$ | 넓이 | 제곱을 뗀 꼴 | 합동수 |
|---|---|---|---|
| $(2, 1)$ | $6$ | $6 \cdot 1^2$ | $6$ |
| $(5, 4)$ | $180$ | $5 \cdot 6^2$ | $5$ |
| $(8, 1)$ | $504$ | $14 \cdot 6^2$ | $14$ |
| $(16, 9)$ | $25200$ | $7 \cdot 60^2$ | $7$ |

$(5, 4)$의 세 변 $40$, $9$, $41$을 $6$으로 나눈 것이 (1)의 삼각형이고, $(16, 9)$의 세 변 $288$, $175$, $337$을 $60$으로 나눈 것이 (3)의 삼각형입니다. (4)의 삼각형은 $(325, 36)$에서 나옵니다.
:::

:::example[간격이 7 인 세 제곱]
(3)의 삼각형에서 $\frac{\gamma}{2} = \frac{337}{120}$, $\frac{\alpha - \beta}{2} = \frac{113}{120}$, $\frac{\alpha + \beta}{2} = \frac{463}{120}$입니다. $113^2 = 12769$, $337^2 = 113569$, $463^2 = 214369$이고, 이웃한 두 수의 차는 둘 다 $100800 = 7 \cdot 120^2$입니다. 세 분수의 제곱은 공차가 $7$인 등차수열입니다.
:::

:::counterexample[작은 수만 찾아보고 내리는 결론]
매개화의 넓이를 작은 $r$, $s$부터 차례로 계산하면 $7$은 늦게 나옵니다. $r \le 15$인 원시 세 수의 넓이 가운데 $7$에 제곱수를 곱한 꼴은 하나도 없고, $r = 16$, $s = 9$에서 처음 나옵니다. $r \le 15$까지 찾아보고 "$7$은 합동수가 아니다"라고 했다면 틀린 결론입니다.
:::

## 역사와 맥락

스타인의 책(출처 항목 `stein-elementary-number-theory`, p.142–143)은 자기어(Zagier)가 짚은 예로 $157$을 듭니다. $157$은 합동수이지만, 넓이가 $157$인 가장 간단한 유리수 직각삼각형도 직각을 낀 두 변의 분자와 분모가 스무 자리를 넘습니다. 같은 책은 주어진 $n$이 합동수인지 판정하는 알고리즘을 찾는 것을 미해결 문제(Open Problem 6.5.8)로 적습니다.

## 확인 질문

:::check[$28$, $54$, $63$도 합동수인가요?]
그렇습니다. $28 = 7 \cdot 2^2$, $54 = 6 \cdot 3^2$, $63 = 7 \cdot 3^2$이고, 합동수의 (3)에 의해 합동수에 자연수의 제곱을 곱한 수는 합동수입니다. 삼각형은 (3)과 (2)의 세 변에 $2$나 $3$을 곱하면 됩니다.
:::

:::check[$(8, 15, 17)$의 넓이는 $60$입니다. $60$에서 $15$가 합동수라는 것은 어떻게 나오나요?]
$60 = 15 \cdot 2^2$이므로 세 변을 $2$로 나눈 $\left(4, \frac{15}{2}, \frac{17}{2}\right)$의 넓이가 $\frac{1}{2} \cdot 4 \cdot \frac{15}{2} = 15$입니다.
:::
