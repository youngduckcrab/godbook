---
title: 합동수 곡선의 두 배인 점
title_en: Doubles on the Congruent Number Curve
aliases: [페르마의 삼각형 작도, "Fermat's algorithm for congruent numbers", 합동수 곡선의 배점]
kind: lemma
field: number-theory
msc: ["11G05", "11D09"]
level: undergrad
summary: 타원곡선 y² = x³ − n²x 의 y 가 0 이 아닌 유리수점을 두 배 하면, 그 x좌표에서 n 을 뺀 것과 x좌표와 n 을 더한 것이 모두 유리수의 제곱이다. 이 세 제곱은 처음 점에 대응하는 직각삼각형의 빗변의 반, 두 변의 차의 반, 합의 반의 제곱이다. 두 배인 점에 대응하는 새 삼각형의 세 변도 처음 세 변의 식으로 적는다.
requires: [order-properties-of-reals, sqrt2-is-irrational, congruent-number, group-law-on-elliptic-curve, doubling-formula, congruent-number-curve]
proof: full
sources:
  - ref: halbeisen-hungerbuhler-congruent
    loc: "2절 A Theorem of Fermat, Fermat's Algorithm 2, p.4; 3절 Doubling points with Fermat's Algorithm, Lemma 5 와 증명, p.6–7"
    checked: original
    note: "출처 Lemma 5 는 페르마의 작도로 얻은 새 세쌍의 점이 처음 점의 두 배와 y 의 부호만 다르다는 것이고, 증명에서 두 배의 x좌표가 c₀²/4 임을 얻는다. 이것이 (2)의 첫 등식이다. 출처는 삼각형과 점을 이 항목과 다른 식(p.2 의 식 (1))으로 잇는다. (4)의 세 식은 Fermat's Algorithm 2 의 a₁, b₁, c₁ 과 두 변의 순서와 부호만 다르다. 출처는 기울기로 두 배를 계산하고, 이 항목은 배점 공식을 쓴다."
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Proposition 6.5.7 과 증명, p.143, Example 6.5.11, p.144"
    checked: original
    note: "출처 Proposition 6.5.7 은 넓이가 n 이고 빗변이 c 인 삼각형에서 A = (c/2)² 이면 A − n, A, A + n 이 유리수의 제곱이라는 것이고, (2)의 세 제곱과 같은 수이다. 출처는 그 자리에서 두 배인 점을 말하지 않는다. Example 6.5.11 은 n = 5 에서 점 (−4, −6) 의 두 배 (1681/144, 62279/1728) 과 그 세쌍을 적는다. 예시 '넓이가 5 인 삼각형에서 시작하기'는 부호를 바꾼 점에서 같은 계산을 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$이 자연수라 하자. $\operatorname{Tri}(n)$, $\operatorname{Pt}(n)$과 전단사 $f_n$, $g_n$은 [[congruent-number-curve|합동수와 타원곡선]]의 것이다. $2 \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 군 $E_{-n^2,0}(\mathbb{Q})$의 정수배이고, $x^2 = xx$이다. $P = (x, y) \in \operatorname{Pt}(n)$이라 하고 $(\alpha, \beta, \gamma) = g_n(P)$라 하자. 세 유리수를
$$
\begin{aligned}
s &= \frac{x^2 + n^2}{2y}, \\
t &= \frac{x^2 - 2nx - n^2}{2y}, \\
u &= \frac{x^2 + 2nx - n^2}{2y}
\end{aligned}
$$
으로 둔다. 다음이 성립한다.

1. (세 제곱) $2 \cdot P$는 좌표를 갖는 점이다. 그 좌표를 $(x', y')$이라 하면
   $$
   \begin{gathered}
   x' = s^2, \\
   x' - n = t^2, \qquad x' + n = u^2, \\
   y' = stu
   \end{gathered}
   $$
   이다. 곧 $x' - n$, $x'$, $x' + n$은 모두 유리수의 제곱이다.
2. (삼각형으로 읽기)
   $$
   \begin{gathered}
   x' = \left(\frac{\gamma}{2}\right)^2, \\
   x' - n = \left(\frac{\alpha - \beta}{2}\right)^2, \\
   x' + n = \left(\frac{\alpha + \beta}{2}\right)^2
   \end{gathered}
   $$
   이고 $y' = \dfrac{\gamma(\alpha^2 - \beta^2)}{8}$이다.
3. (다시 $\operatorname{Pt}(n)$의 점) $x' > n$이고 $y' \ne 0$이다. 따라서 $2 \cdot P \in \operatorname{Pt}(n)$이다.
4. (새 삼각형) $\alpha^2 \ne \beta^2$이고
   $$
   \begin{aligned}
   &g_n(2 \cdot P) \\
   &\ = \left(-\frac{\alpha^2 - \beta^2}{2\gamma},\right. \\
   &\qquad -\frac{2\alpha\beta\gamma}{\alpha^2 - \beta^2}, \\
   &\qquad \left.\frac{\gamma^4 + 4\alpha^2\beta^2}{2\gamma(\alpha^2 - \beta^2)}\right)
   \end{aligned}
   $$
   이다. 여기서 $\gamma^4 = \gamma^2\gamma^2$이다.
:::

:::english
Let $n$ be a natural number. The sets $\operatorname{Tri}(n)$, $\operatorname{Pt}(n)$ and the bijections $f_n$, $g_n$ are those of the entry on congruent numbers and elliptic curves. $2 \cdot P$ is the integer multiple in the group $E_{-n^2,0}(\mathbb{Q})$ of the entry on the group law on an elliptic curve, and $x^2 = xx$. Let $P = (x, y) \in \operatorname{Pt}(n)$ and $(\alpha, \beta, \gamma) = g_n(P)$. Define three rational numbers by
$$
\begin{aligned}
s &= \frac{x^2 + n^2}{2y}, \\
t &= \frac{x^2 - 2nx - n^2}{2y}, \\
u &= \frac{x^2 + 2nx - n^2}{2y}.
\end{aligned}
$$
The following hold.

1. (Three squares) $2 \cdot P$ is a point with coordinates. If its coordinates are $(x', y')$, then
   $$
   \begin{gathered}
   x' = s^2, \\
   x' - n = t^2, \qquad x' + n = u^2, \\
   y' = stu.
   \end{gathered}
   $$
   That is, $x' - n$, $x'$, $x' + n$ are all squares of rational numbers.
2. (In terms of the triangle)
   $$
   \begin{gathered}
   x' = \left(\frac{\gamma}{2}\right)^2, \\
   x' - n = \left(\frac{\alpha - \beta}{2}\right)^2, \\
   x' + n = \left(\frac{\alpha + \beta}{2}\right)^2
   \end{gathered}
   $$
   and $y' = \dfrac{\gamma(\alpha^2 - \beta^2)}{8}$.
3. (Again a point of $\operatorname{Pt}(n)$) $x' > n$ and $y' \ne 0$. Hence $2 \cdot P \in \operatorname{Pt}(n)$.
4. (The new triangle) $\alpha^2 \ne \beta^2$ and
   $$
   \begin{aligned}
   &g_n(2 \cdot P) \\
   &\ = \left(-\frac{\alpha^2 - \beta^2}{2\gamma},\right. \\
   &\qquad -\frac{2\alpha\beta\gamma}{\alpha^2 - \beta^2}, \\
   &\qquad \left.\frac{\gamma^4 + 4\alpha^2\beta^2}{2\gamma(\alpha^2 - \beta^2)}\right).
   \end{aligned}
   $$
   Here $\gamma^4 = \gamma^2\gamma^2$.
:::

## 직관

[[congruent-number|합동수]]의 (4)에서 $n$이 합동수라는 것은 "간격이 $n$인 유리수의 제곱 세 개"가 있다는 것과 같았습니다. 그 세 제곱은 삼각형의 빗변의 반, 두 변의 차의 반, 두 변의 합의 반을 제곱한 것이었습니다. 이 보조정리는 같은 세 제곱이 곡선에서 어디에 나타나는지 말합니다. 삼각형에 대응하는 점을 **두 배 한 점**의 $x$좌표가 가운데 제곱입니다.

곡선의 방정식으로 보면 자연스러운 모양입니다. $y'^2 = x'(x' - n)(x' + n)$에서 세 인수의 곱은 늘 제곱입니다. 두 배인 점에서는 곱만이 아니라 세 인수 하나하나가 제곱입니다. $(-3, 9)$처럼 $x$가 음수인 점은 $x$ 자신이 제곱이 아니므로 다른 유리수점의 두 배가 될 수 없습니다.

(4)는 삼각형에서 새 삼각형을 만드는 식입니다. 출처 항목 `halbeisen-hungerbuhler-congruent`의 글은 이것을 페르마의 작도로 소개합니다. 점을 두 배 하는 것과 삼각형을 바꾸는 것이 같은 일입니다.

## 증명

:::idea
[[doubling-formula|배점 공식]]에 $a = -n^2$, $b = 0$을 넣으면 $x$좌표의 분자가 $(x^2 + n^2)^2$이 되고, $n$을 더하거나 뺀 뒤의 분자도 제곱으로 묶인다. $g_n$의 식을 넣으면 $s$, $t$, $u$가 삼각형의 변으로 바뀐다. $y' \ne 0$은 제곱하여 $2$가 되는 유리수가 없다는 데서 나온다.
:::

:::hint
$(x^2 + n^2)^2 - 4n(x^3 - n^2x)$를 전개한 다음 $(x^2 - 2nx - n^2)^2$과 견주어 보세요.
:::

:::proof
**(1)** 배점 공식의 (1)을 타원곡선 $(-n^2, 0)$에 쓴다. $y \ne 0$이므로 $2 \cdot P$는 좌표를 갖는 점이고
$$
\begin{aligned}
x' &= \frac{x^4 + 2n^2x^2 + n^4}{4y^2} \\
&= \frac{(x^2 + n^2)^2}{4y^2} = s^2
\end{aligned}
$$
이다. $4y^2 = 4x^3 - 4n^2x$이므로
$$
\begin{aligned}
&(x^2 + n^2)^2 \mp n(4x^3 - 4n^2x) \\
&\ = x^4 \mp 4nx^3 + 2n^2x^2 \\
&\qquad \pm 4n^3x + n^4 \\
&\ = (x^2 \mp 2nx - n^2)^2
\end{aligned}
$$
이다. 복호는 같은 순서로 읽는다. 양변을 $4y^2$으로 나누면 위쪽 부호에서 $x' - n = t^2$, 아래쪽 부호에서 $x' + n = u^2$이다. 같은 공식의 $y$좌표는 $\omega/(8y^3)$이고, $a = -n^2$, $b = 0$이면
$$
\begin{aligned}
\omega &= x^6 - 5n^2x^4 - 5n^4x^2 + n^6 \\
&= (x^2 + n^2) \\
&\quad \cdot (x^4 - 6n^2x^2 + n^4) \\
&= (x^2 + n^2) \\
&\quad \cdot \bigl((x^2 - n^2)^2 - (2nx)^2\bigr) \\
&= (x^2 + n^2) \\
&\quad \cdot (x^2 - 2nx - n^2) \\
&\quad \cdot (x^2 + 2nx - n^2)
\end{aligned}
$$
이다. 따라서 $y' = \omega/(8y^3) = stu$이다.

**(2)** $\alpha = (n^2 - x^2)/y$, $\beta = -2nx/y$, $\gamma = (n^2 + x^2)/y$이므로
$$
\begin{aligned}
\frac{\gamma}{2} &= s, \\
\frac{\alpha - \beta}{2} &= \frac{n^2 - x^2 + 2nx}{2y} = -t, \\
\frac{\alpha + \beta}{2} &= \frac{n^2 - x^2 - 2nx}{2y} = -u
\end{aligned}
$$
이다. 이것을 (1)에 넣으면 세 등식이 나온다. 또
$$
\begin{aligned}
y' &= stu = s(-t)(-u) \\
&= \frac{\gamma}{2} \cdot \frac{\alpha - \beta}{2} \cdot \frac{\alpha + \beta}{2} \\
&= \frac{\gamma(\alpha^2 - \beta^2)}{8}
\end{aligned}
$$
이다.

**(3)** $t = 0$이라 하자. 그러면 $x^2 - 2nx - n^2 = 0$, 곧 $(x - n)^2 = 2n^2$이고, 유리수 $(x - n)/n$의 제곱이 $2$이다. 이것은 [[sqrt2-is-irrational|제곱하여 2 가 되는 유리수는 없다]]는 것과 어긋난다. $u = 0$이면 $(x + n)^2 = 2n^2$이 되어 같은 모순이 나온다. $s$의 분자 $x^2 + n^2$은 양수이므로 $s \ne 0$이다. 따라서 $y' = stu \ne 0$이다. 또 $x' - n = t^2$이고 $t \ne 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (i)에 의해 $x' > n$이다.

**(4)** $y' \ne 0$이므로 (2)의 마지막 등식에서 $\gamma \ne 0$이고 $\alpha^2 \ne \beta^2$이다. $x' = \gamma^2/4$이고 $n = \alpha\beta/2$이므로
$$
\begin{aligned}
n^2 - x'^2 &= \frac{4\alpha^2\beta^2 - \gamma^4}{16} \\
&= \frac{4\alpha^2\beta^2 - (\alpha^2 + \beta^2)^2}{16} \\
&= -\frac{(\alpha^2 - \beta^2)^2}{16}, \\
-2nx' &= -\frac{\alpha\beta\gamma^2}{4}, \\
n^2 + x'^2 &= \frac{4\alpha^2\beta^2 + \gamma^4}{16}
\end{aligned}
$$
이다. 이 세 수를 $y' = \gamma(\alpha^2 - \beta^2)/8$로 나누면 차례로 진술의 세 수가 되고, $g_n(x', y')$의 정의에 의해 그것이 $g_n(2 \cdot P)$이다.
:::

## 예시와 반례

:::example[(3, 4, 5)에서 시작하기]
$n = 6$, $P = (-3, 9)$이면 $(\alpha, \beta, \gamma) = (3, 4, 5)$입니다. (2)에 의해
$$
\begin{gathered}
x' = \frac{25}{4}, \\
x' - 6 = \frac{1}{4}, \qquad x' + 6 = \frac{49}{4}, \\
y' = \frac{5 \cdot (9 - 16)}{8} = -\frac{35}{8}
\end{gathered}
$$
입니다. (4)는 세쌍 $\left(\frac{7}{10}, \frac{120}{7}, -\frac{1201}{70}\right)$을 주고, 절댓값을 취하면 넓이가 $\frac{1}{2} \cdot \frac{7}{10} \cdot \frac{120}{7} = 6$인 새 직각삼각형입니다.
:::

:::example[넓이가 5 인 삼각형에서 시작하기]
$n = 5$, $P = (-4, 6)$이면 $\gamma = \frac{41}{6}$이므로 $x' = \left(\frac{41}{12}\right)^2 = \frac{1681}{144}$입니다. $\alpha - \beta = \frac{3}{2} - \frac{20}{3} = -\frac{31}{6}$, $\alpha + \beta = \frac{49}{6}$이므로 $x' - 5 = \left(\frac{31}{12}\right)^2$이고 $x' + 5 = \left(\frac{49}{12}\right)^2$입니다. $y' = -\frac{41 \cdot 31 \cdot 49}{12^3} = -\frac{62279}{1728}$입니다. [[doubling-formula|배점 공식]]의 예시에서 $(-4, -6)$을 두 배 한 점과 $y$좌표의 부호만 다릅니다.
:::

:::counterexample[x좌표가 제곱이지만 두 배가 아닌 점]
$x$좌표가 유리수의 제곱이라는 것만으로는 두 배인 점이라고 할 수 없습니다. $n = 7$일 때 $(25, 120)$은 $25^3 - 49 \cdot 25 = 14400 = 120^2$이므로 $\operatorname{Pt}(7)$의 점이고 $25 = 5^2$입니다. 그러나 $25 - 7 = 18$은 유리수의 제곱이 아니므로 (1)에 의해 $\operatorname{Pt}(7)$의 어떤 점의 두 배도 아닙니다.
:::

## 확인 질문

:::check[$P$를 $-P$로 바꾸면 $s$, $t$, $u$와 $2 \cdot P$는 어떻게 바뀌나요?]
$s$, $t$, $u$는 모두 분모가 $2y$이므로 부호가 바뀝니다. 제곱인 $x'$은 그대로이고, 세 수의 곱인 $y'$은 부호가 바뀝니다. 그래서 $2 \cdot (-P) = -(2 \cdot P)$입니다.
:::

:::check[$n$이 합동수가 아니면 이 보조정리는 무엇을 말하나요?]
아무 점에 대해서도 말하지 않습니다. [[congruent-number-curve|합동수와 타원곡선]]의 (2)에 의해 $\operatorname{Pt}(n) = \emptyset$이므로 가정을 만족하는 $P$가 없습니다. 이 보조정리는 합동수가 아님을 보이려고 "그런 점이 있다고 하자"에서 시작하는 논법에 쓸 수 있습니다.
:::
