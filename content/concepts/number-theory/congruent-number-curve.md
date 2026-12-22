---
title: 합동수와 타원곡선
title_en: Congruent Numbers and Elliptic Curves
aliases: [합동수 곡선, congruent number curve, 합동수의 판정, congruent number criterion]
kind: theorem
field: number-theory
msc: ["11G05", "11D25"]
level: undergrad
summary: 넓이가 n 인 유리수 직각삼각형을 부호까지 허락해 모은 집합과, 타원곡선 y² = x³ − n²x 의 유리수점 가운데 y 가 0 이 아닌 것의 집합 사이에 식으로 주어진 전단사가 있다. 따라서 n 이 합동수인 것은 그런 점이 하나라도 있을 때이다. 세 변이 모두 양수인 삼각형은 x 가 −n 과 0 사이이고 y 가 양수인 점에 대응한다.
requires: [order-properties-of-reals, absolute-value, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, rational-numbers-field, congruent-number, points-of-an-elliptic-curve, points-of-order-two, slope-of-chord-or-tangent, addition-on-elliptic-curve]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Definition 6.5.6 뒤의 예, p.142, Proposition 6.5.9, p.143–144, Proposition 6.5.10, p.144, Example 6.5.11, 6.5.12, p.144, Example 6.5.13, p.144–145"
    checked: original
    note: "(1)의 두 함수는 출처의 f 와 g 이다. 출처는 n 을 유리수로 두며, 이 명제를 'we will not prove it in this book' 이라 적고 증명하지 않는다. 그래서 (1)의 계산은 이 항목이 직접 적었다. (2)는 Proposition 6.5.10 이고 (1)에서 얻는 길이 같다. 출처는 n = 5 에서 점 (−4, −6) 에 g 를 써서 (−3/2, −20/3, −41/6) 을 얻고 −1 을 곱한다. 예시 '넓이가 5 인 삼각형과 점'은 그 부호를 바꾼 점 (−4, 6) 이다. 예시 '넓이가 6 인 삼각형과 점'의 삼각형 (3, 4, 5) 는 p.142 와 Example 6.5.13 에 있다. Example 6.5.12 는 n = 1 인 곡선 y² = x³ − x 를 다루며, 반례 'y좌표가 0 인 점'과 n = 1 을 묻는 확인 질문이 같은 경우를 본다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, 식 (1), (2)와 그 뒤의 문단, p.2"
    checked: original
    note: "출처의 전단사는 (a, b, c) 를 (A(b + c)/a, 2A²(b + c)/a²) 로 보내며(A 가 넓이), 이 항목의 것과 다른 대응이다. 출처는 A 도 함께 움직이게 하고 전단사라는 것을 'it is easy to check' 라고만 적는다. 변이 음수인 세쌍을 허락하고 |a|, |b|, |c| 를 변의 길이로 읽는 것은 (3)의 (ii)와 같다."
  - ref: dalawat-congruent-numbers
    loc: "§1 Congruent numbers, Proposition 6 과 증명, p.6"
    checked: original
    note: "출처는 같은 판정을 방정식 αy² = x³ − x 로 진술한다(α 가 넓이). 이 항목의 곡선 y² = x³ − n²x 와는 좌표가 다르다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$이 자연수라 하자. [[points-of-order-two|위수가 2인 점]]의 (3)에 의해 $(-n^2, 0)$은 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선이다. $E_{-n^2,0}(\mathbb{Q})$, $\mathbf{o}$, 좌표를 갖는 점, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 것이다. 합동수는 [[congruent-number|합동수]]의 것이고, $x^2 = xx$, $x^3 = x^2x$이다. 두 집합을
$$
\begin{aligned}
\operatorname{Tri}(n) &= \{(\alpha, \beta, \gamma) \in \mathbb{Q} \times \mathbb{Q} \times \mathbb{Q} : \\
&\qquad \alpha^2 + \beta^2 = \gamma^2,\ \alpha\beta = 2n\}, \\
\operatorname{Pt}(n) &= \{(x, y) \in \mathbb{Q} \times \mathbb{Q} : \\
&\qquad y^2 = x^3 - n^2x,\ y \ne 0\}
\end{aligned}
$$
으로 정한다. $\operatorname{Tri}(n)$의 원소의 세 수는 양수가 아니어도 된다. $\operatorname{Pt}(n)$은 $E_{-n^2,0}(\mathbb{Q})$의 좌표를 갖는 점 가운데 $y$좌표가 $0$이 아닌 것 전체의 집합이다. 다음이 성립한다.

1. (삼각형과 점의 대응) $(\alpha, \beta, \gamma) \in \operatorname{Tri}(n)$이면 $\alpha + \gamma \ne 0$이다. 다음 두 식은 함수 $f_n : \operatorname{Tri}(n) \to \operatorname{Pt}(n)$과 $g_n : \operatorname{Pt}(n) \to \operatorname{Tri}(n)$을 정하고, 두 함수는 서로 역함수인 전단사이다.
   $$
   \begin{aligned}
   &f_n(\alpha, \beta, \gamma) \\
   &= \left(-\frac{n\beta}{\alpha + \gamma}, \frac{2n^2}{\alpha + \gamma}\right), \\[1ex]
   &g_n(x, y) \\
   &= \left(\frac{n^2 - x^2}{y}, -\frac{2nx}{y}, \frac{n^2 + x^2}{y}\right)
   \end{aligned}
   $$
2. (합동수의 판정) $n$이 합동수인 것은 정확히 $\operatorname{Pt}(n) \ne \emptyset$일 때이다. $E_{-n^2,0}(\mathbb{Q})$의 원소 가운데 $\operatorname{Pt}(n)$에 들지 않는 것은 $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$뿐이다.
3. (양수인 변) $(\alpha, \beta, \gamma) \in \operatorname{Tri}(n)$이고 $(x, y) = f_n(\alpha, \beta, \gamma)$라 하자.
   - (i) $\alpha$, $\beta$, $\gamma$가 모두 양수인 것은 정확히 $-n < x < 0$이고 $y > 0$일 때이다.
   - (ii) $(|\alpha|, |\beta|, |\gamma|)$는 $\operatorname{Tri}(n)$의 원소이고 세 수가 모두 양수이다. 곧 세 변의 길이가 유리수 $|\alpha|$, $|\beta|$, $|\gamma|$이고 넓이가 $n$인 직각삼각형을 준다.
4. (부호를 바꾼 세쌍) $(\alpha, \beta, \gamma) \in \operatorname{Tri}(n)$이고 $P = (x, y) = f_n(\alpha, \beta, \gamma)$이면
   $$
   \begin{aligned}
   &f_n(-\alpha, -\beta, -\gamma) = -P, \\
   &f_n(-\alpha, -\beta, \gamma) = P + (0, 0) \\
   &\ = \left(-\frac{n^2}{x},\ \frac{n^2y}{x^2}\right)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number. By part (3) of the entry on points of order two, $(-n^2, 0)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. The set $E_{-n^2,0}(\mathbb{Q})$, the point $\mathbf{o}$, points with coordinates, and $-P$ are as in the entry on the points of an elliptic curve and the point at infinity, and addition is as in the entry on addition on an elliptic curve. Congruent numbers are as in the entry on congruent numbers, and $x^2 = xx$, $x^3 = x^2x$. Define two sets by
$$
\begin{aligned}
\operatorname{Tri}(n) &= \{(\alpha, \beta, \gamma) \in \mathbb{Q} \times \mathbb{Q} \times \mathbb{Q} : \\
&\qquad \alpha^2 + \beta^2 = \gamma^2,\ \alpha\beta = 2n\}, \\
\operatorname{Pt}(n) &= \{(x, y) \in \mathbb{Q} \times \mathbb{Q} : \\
&\qquad y^2 = x^3 - n^2x,\ y \ne 0\}.
\end{aligned}
$$
The three numbers in an element of $\operatorname{Tri}(n)$ need not be positive. $\operatorname{Pt}(n)$ is the set of all points with coordinates of $E_{-n^2,0}(\mathbb{Q})$ whose $y$-coordinate is nonzero. The following hold.

1. (Triangles and points) If $(\alpha, \beta, \gamma) \in \operatorname{Tri}(n)$, then $\alpha + \gamma \ne 0$. The following two formulas define functions $f_n : \operatorname{Tri}(n) \to \operatorname{Pt}(n)$ and $g_n : \operatorname{Pt}(n) \to \operatorname{Tri}(n)$, and these are bijections inverse to each other.
   $$
   \begin{aligned}
   &f_n(\alpha, \beta, \gamma) \\
   &= \left(-\frac{n\beta}{\alpha + \gamma}, \frac{2n^2}{\alpha + \gamma}\right), \\[1ex]
   &g_n(x, y) \\
   &= \left(\frac{n^2 - x^2}{y}, -\frac{2nx}{y}, \frac{n^2 + x^2}{y}\right)
   \end{aligned}
   $$
2. (Criterion for congruent numbers) $n$ is a congruent number if and only if $\operatorname{Pt}(n) \ne \emptyset$. The only elements of $E_{-n^2,0}(\mathbb{Q})$ not in $\operatorname{Pt}(n)$ are $\mathbf{o}$, $(0, 0)$, $(n, 0)$, $(-n, 0)$.
3. (Positive sides) Let $(\alpha, \beta, \gamma) \in \operatorname{Tri}(n)$ and $(x, y) = f_n(\alpha, \beta, \gamma)$.
   - (i) $\alpha$, $\beta$, $\gamma$ are all positive if and only if $-n < x < 0$ and $y > 0$.
   - (ii) $(|\alpha|, |\beta|, |\gamma|)$ is an element of $\operatorname{Tri}(n)$ whose three numbers are all positive. That is, it gives a right triangle of area $n$ whose side lengths are the rational numbers $|\alpha|$, $|\beta|$, $|\gamma|$.
4. (Triples with changed signs) If $(\alpha, \beta, \gamma) \in \operatorname{Tri}(n)$ and $P = (x, y) = f_n(\alpha, \beta, \gamma)$, then
   $$
   \begin{aligned}
   &f_n(-\alpha, -\beta, -\gamma) = -P, \\
   &f_n(-\alpha, -\beta, \gamma) = P + (0, 0) \\
   &\ = \left(-\frac{n^2}{x},\ \frac{n^2y}{x^2}\right).
   \end{aligned}
   $$
:::

## 직관

넓이가 $n$인 유리수 직각삼각형을 찾는 문제는 미지수가 셋이고 식이 둘입니다. 미지수를 하나 줄이면 식 하나로 된 곡선이 남는데, 좌표를 알맞게 고르면 그 곡선이 $y^2 = x^3 - n^2x$입니다. 그래서 삼각형 하나가 곡선 위의 점 하나가 됩니다.

좌표를 고르는 방법은 이렇습니다. $\beta^2 = (\gamma - \alpha)(\gamma + \alpha)$이므로 비 $\beta/(\alpha + \gamma)$ 하나가 정해지면 세 변의 비가 모두 정해집니다. $x$는 이 비에 $-n$을 곱한 것이고, $y$는 넓이가 정확히 $n$이 되도록 크기를 맞추는 수입니다. $y$가 $0$이면 나눌 수 없으므로 삼각형이 나오지 않습니다. 그런 점은 세 근 $0$, $n$, $-n$에서 나오는 세 점뿐입니다.

얻는 것은 덧셈입니다. 삼각형끼리는 더하는 법이 보이지 않지만 곡선의 점끼리는 더할 수 있습니다. 넓이가 $n$인 삼각형을 하나 알면 그 점을 두 배, 세 배 해서 다른 삼각형을 찾아볼 수 있습니다. 변의 부호를 허락한 까닭도 여기 있습니다. 점을 더하다 보면 음수인 변이 나오는데, 절댓값을 취하면 진짜 삼각형이 됩니다.

## 증명

:::idea
(1)은 두 식을 서로 대입하는 계산이다. $\alpha + \gamma = s$로 두면 $\beta^2 = s(\gamma - \alpha)$라는 것 하나로 모두 약분된다. (2)는 (1)과 $x^3 - n^2x = x(x - n)(x + n)$에서, (3)은 $y^2 = x(x^2 - n^2)$의 부호에서 나온다. (4)는 식에 부호를 바꿔 넣고 점의 덧셈과 견준다.
:::

:::hint
$f_n(\alpha, \beta, \gamma) = (x, y)$라 하고 $n^2 - x^2$과 $n^2 + x^2$을 $s = \alpha + \gamma$와 $\alpha$, $\gamma$로 나타내 보세요. $\beta^2$을 $s(\gamma - \alpha)$로 바꾸면 분모의 $s$가 하나 지워집니다.
:::

:::proof
$(-n^2, 0)$의 방정식은 $y^2 = x^3 - n^2x$이므로 $\operatorname{Pt}(n)$은 진술에서 말한 점의 집합이다. [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 체이므로 아래에 나오는 수는 모두 유리수이다.

**(1)** $(\alpha, \beta, \gamma) \in \operatorname{Tri}(n)$이고 $s = \alpha + \gamma$라 하자. $\alpha\beta = 2n \ne 0$이므로 $\alpha \ne 0$이고 $\beta \ne 0$이다. 그런데
$$
\beta^2 = \gamma^2 - \alpha^2 = s(\gamma - \alpha)
$$
이고 $\beta^2 \ne 0$이므로 $s \ne 0$이다.

*$f_n$의 값은 $\operatorname{Pt}(n)$에 든다.* $x = -n\beta/s$, $y = 2n^2/s$라 하자. $y \ne 0$이다. $\beta^2 = s(\gamma - \alpha)$를 쓰면
$$
\begin{aligned}
n^2 - x^2 &= \frac{n^2(s^2 - \beta^2)}{s^2} \\
&= \frac{n^2(s - \gamma + \alpha)}{s} = \frac{2n^2\alpha}{s}, \\
n^2 + x^2 &= \frac{n^2(s^2 + \beta^2)}{s^2} \\
&= \frac{n^2(s + \gamma - \alpha)}{s} = \frac{2n^2\gamma}{s}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
x^3 - n^2x &= -x(n^2 - x^2) \\
&= \frac{n\beta}{s} \cdot \frac{2n^2\alpha}{s} \\
&= \frac{2n^3 \cdot 2n}{s^2} = y^2
\end{aligned}
$$
이다.

*$g_n$의 값은 $\operatorname{Tri}(n)$에 든다.* $(x, y) \in \operatorname{Pt}(n)$이라 하자. $y \ne 0$이므로 $g_n(x, y)$의 세 수가 정해진다. 그것을 $\alpha$, $\beta$, $\gamma$라 하면
$$
\begin{aligned}
\alpha^2 + \beta^2 &= \frac{(n^2 - x^2)^2 + 4n^2x^2}{y^2} \\
&= \frac{(n^2 + x^2)^2}{y^2} = \gamma^2, \\
\alpha\beta &= \frac{-2nx(n^2 - x^2)}{y^2} \\
&= \frac{2n(x^3 - n^2x)}{y^2} = 2n
\end{aligned}
$$
이다.

*$g_n(f_n(\alpha, \beta, \gamma)) = (\alpha, \beta, \gamma)$이다.* 위의 $x$, $y$에 대하여 $n^2 - x^2 = 2n^2\alpha/s = \alpha y$이고 $n^2 + x^2 = 2n^2\gamma/s = \gamma y$이며 $-2nx = 2n^2\beta/s = \beta y$이다. 세 식을 $y$로 나누면 된다.

*$f_n(g_n(x, y)) = (x, y)$이다.* $(\alpha, \beta, \gamma) = g_n(x, y)$이면 $\alpha + \gamma = 2n^2/y$이다. 따라서
$$
\begin{aligned}
-\frac{n\beta}{\alpha + \gamma} &= \frac{2n^2x}{y} \cdot \frac{y}{2n^2} = x, \\
\frac{2n^2}{\alpha + \gamma} &= y
\end{aligned}
$$
이다. 두 합성이 항등함수이므로 $f_n$과 $g_n$은 전단사이고 서로 [[inverse-function|역함수]]이다. 실제로 $f_n(u) = f_n(u')$이면 $g_n$을 써서 $u = u'$이므로 $f_n$은 단사이고, 모든 $P \in \operatorname{Pt}(n)$은 $f_n(g_n(P))$이므로 $f_n$은 전사이다([[injective-surjective-bijective|단사, 전사, 전단사]]). $g_n$도 같다. 전단사 $f_n$의 역함수([[bijective-iff-inverse-is-a-function|전단사일 조건은 역관계가 함수인 것]])는 $f_n(g_n(P)) = P$이므로 $P$에 $g_n(P)$를 대응시키는 함수, 곧 $g_n$이다.

**(2)** 합동수의 (1)에 의해 $n$이 합동수인 것은 정확히 $\operatorname{Tri}(n) \ne \emptyset$일 때이고, (1)의 두 함수에 의해 이것은 정확히 $\operatorname{Pt}(n) \ne \emptyset$일 때이다. $E_{-n^2,0}(\mathbb{Q})$의 원소로서 $\operatorname{Pt}(n)$에 들지 않는 것은 $\mathbf{o}$와 $y$좌표가 $0$인 점이다. $(x, 0)$이 점인 것은 정확히 $x(x - n)(x + n) = x^3 - n^2x = 0$일 때, 곧 $x$가 $0$, $n$, $-n$ 가운데 하나일 때이다.

**(3)** (i) $\alpha$, $\beta$, $\gamma$가 모두 양수이면 $\alpha + \gamma > 0$이므로 $x = -n\beta/(\alpha + \gamma) < 0$이고 $y = 2n^2/(\alpha + \gamma) > 0$이다. $x(x^2 - n^2) = y^2 > 0$이고 $x < 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iii)에 의해 $x^2 < n^2$이다. $(-x)^2 < n^2$이고 $-x$와 $n$은 양수이므로 그 (7)의 (iii)에 의해 $-x < n$, 곧 $-n < x$이다. 거꾸로 $-n < x < 0$이고 $y > 0$이라 하자. (1)에 의해 $(\alpha, \beta, \gamma) = g_n(x, y)$이다. $0 < -x < n$이므로 $x^2 < n^2$이고, $n^2 - x^2$, $-2nx$, $n^2 + x^2$이 모두 양수이다. 양수 $y$로 나눈 $\alpha$, $\beta$, $\gamma$도 양수이다.

(ii) [[absolute-value|절댓값]]의 (5)에 의해 $|\alpha|^2 + |\beta|^2 = \alpha^2 + \beta^2 = \gamma^2 = |\gamma|^2$이고, (4)에 의해 $|\alpha|\,|\beta| = |2n| = 2n$이다. $\alpha$와 $\beta$는 $0$이 아니고 $\gamma^2 \ge \alpha^2 > 0$이므로 $\gamma$도 $0$이 아니다. 따라서 세 절댓값은 양수이다.

**(4)** $(-\alpha)(-\beta) = \alpha\beta$이므로 두 세쌍은 $\operatorname{Tri}(n)$의 원소이다. $f_n(-\alpha, -\beta, -\gamma)$는 $-n(-\beta)/(-(\alpha + \gamma)) = x$와 $2n^2/(-(\alpha + \gamma)) = -y$로 된 점이므로 $-P$이다.

$f_n(-\alpha, -\beta, \gamma) = (x', y')$이라 하면 $x' = n\beta/(\gamma - \alpha)$, $y' = 2n^2/(\gamma - \alpha)$이다. $\beta^2 = (\gamma + \alpha)(\gamma - \alpha)$이므로
$$
xx' = -\frac{n^2\beta^2}{(\alpha + \gamma)(\gamma - \alpha)} = -n^2
$$
이다. $y \ne 0$이므로 $x \ne 0$이고 $x' = -n^2/x$이다. 또 $y'/x' = 2n/\beta = -y/x$이므로 $y' = -x'y/x = n^2y/x^2$이다.

한편 $x \ne 0$이므로 $(0, 0)$과 $P$의 $x$좌표는 다르고 $P \ne -(0, 0)$이다. 덧셈의 (다)에서 $P_1 = (0, 0)$, $P_2 = P$로 두면 [[slope-of-chord-or-tangent|현과 접선의 기울기]]는 $\lambda = y/x$이고, 합의 $x$좌표는
$$
\begin{aligned}
\lambda^2 - 0 - x &= \frac{y^2 - x^3}{x^2} \\
&= \frac{-n^2x}{x^2} = -\frac{n^2}{x} = x'
\end{aligned}
$$
이고 $y$좌표는 $-0 - \lambda(x' - 0) = -x'y/x = y'$이다. 덧셈의 (1)에 의해 $(0, 0) + P = P + (0, 0)$이므로 둘째 등식이 성립한다.
:::

## 예시와 반례

:::example[넓이가 6 인 삼각형과 점]
$n = 6$이고 $(\alpha, \beta, \gamma) = (3, 4, 5)$이면 $\alpha + \gamma = 8$이므로
$$
f_6(3, 4, 5) = \left(-\frac{24}{8},\ \frac{72}{8}\right) = (-3, 9)
$$
입니다. $(-3)^3 - 36 \cdot (-3) = 81 = 9^2$입니다. 두 변의 자리를 바꾼 $(4, 3, 5)$는 다른 점 $(-2, 8)$로 갑니다. $(-2)^3 + 72 = 64 = 8^2$입니다.
:::

:::example[넓이가 5 인 삼각형과 점]
$n = 5$일 때 $(-4, 6)$은 $(-4)^3 + 100 = 36 = 6^2$이므로 $\operatorname{Pt}(5)$의 원소이고
$$
\begin{aligned}
&g_5(-4, 6) \\
&\ = \left(\frac{25 - 16}{6},\ \frac{40}{6},\ \frac{25 + 16}{6}\right) \\
&\ = \left(\frac{3}{2},\ \frac{20}{3},\ \frac{41}{6}\right)
\end{aligned}
$$
입니다. $x = -4$가 $-5$와 $0$ 사이이고 $y > 0$이므로 (3)이 말하는 대로 세 변이 모두 양수입니다.
:::

:::example[x좌표가 n 보다 큰 점]
(4)에서 $P = (-3, 9)$, $n = 6$으로 두면 $P + (0, 0) = (12, 36)$입니다. $12^3 - 36 \cdot 12 = 1296 = 36^2$이고, $g_6(12, 36) = (-3, -4, 5)$입니다. 음수인 변이 나왔지만 절댓값은 처음 삼각형 $(3, 4, 5)$입니다.
:::

:::counterexample[y좌표가 0 인 점]
$(6, 0)$은 $E_{-36,0}(\mathbb{Q})$의 점이지만 $\operatorname{Pt}(6)$의 원소가 아니고, $g_6$의 식은 $0$으로 나누게 되어 쓸 수 없습니다. 이런 세 점은 $n$이 합동수가 아닐 때에도 늘 있으므로, "곡선에 유리수점이 있다"만으로는 합동수인지 알 수 없습니다. 예컨대 $1$이 합동수가 아니라는 것을 이 단원의 뒤에서 증명하는데, $E_{-1,0}(\mathbb{Q})$에는 $(0, 0)$, $(1, 0)$, $(-1, 0)$이 있습니다.
:::

## 확인 질문

:::check[$n = 1$일 때 $\operatorname{Tri}(1)$과 $\operatorname{Pt}(1)$은 어떤 집합인가요?]
둘 다 공집합입니다. 이 단원의 뒤에서 $1$이 합동수가 아님을 증명합니다. 그러면 (2)에 의해 $\operatorname{Pt}(1) = \emptyset$이고, (1)의 전단사가 있으므로 $\operatorname{Tri}(1) = \emptyset$입니다. (1)은 두 집합이 공집합일 때에도 옳은 진술입니다.
:::

:::check[삼각형 하나의 세 변의 길이가 주어지면 점은 몇 개 나오나요?]
여덟 개입니다. 직각을 낀 두 변의 자리를 바꾸는 방법이 둘이고, $\alpha\beta = 2n > 0$이므로 $\alpha$와 $\beta$의 부호는 함께 바뀌어 둘, $\gamma$의 부호가 둘입니다. 두 변의 길이가 같으면 $\gamma^2 = 2\alpha^2$이 되어 $\gamma/\alpha$가 제곱하여 $2$인 유리수가 되므로 그런 삼각형은 없습니다. 따라서 여덟 세쌍은 서로 다르고, $f_n$이 단사이므로 점도 여덟 개입니다.
:::
