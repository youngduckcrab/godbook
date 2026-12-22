---
title: 두 배인 점의 판정
title_en: Criterion for Being the Double of a Point
aliases: [점을 반으로 나누기, 점의 반, halving a point on an elliptic curve, division by 2 on an elliptic curve]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: x³ + ax + b 의 세 근이 모두 체 안에 있는 타원곡선에서, 좌표를 갖는 점이 어떤 점의 두 배인 것은 그 x좌표에서 세 근을 하나씩 뺀 값이 모두 체 안의 제곱일 때이다. 세 제곱근으로 반이 되는 점의 좌표를 적는다. 세 점 P, Q, P + Q 의 x좌표에서 한 근을 뺀 값의 곱이 제곱이라는 등식도 증명한다.
requires: [ring, field, integral-domain, polynomial-ring, evaluation-homomorphism, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, points-of-order-two, doubling-formula, irrationality-of-square-root-of-nonsquare]
sources:
  - ref: li-mordell-weil
    loc: "2.1절 Weak Mordell-Weil Theorem, Lemma 2.1.3 과 증명, p.12–13, 그 앞의 완전열, p.12"
    checked: original
    note: "출처는 위수가 2 인 점의 좌표가 모두 유리수일 때 H¹(Q, E[2]) 가 Q^×/Q^×2 둘의 직곱과 동형이라는 것을 써서, 셀머 군 S^(2)(E/Q) 의 원소를 제곱을 무시한 유리수의 쌍으로 나타낸다. p.12 의 완전열에 따르면 E(Q)/2E(Q) 는 이 셀머 군에 단사로 들어간다. (2)는 유리수체에서 이 단사성에 해당한다. 출처의 이 증명은 대응을 x좌표에서 근을 뺀 값으로 적지는 않는다. 이 항목의 증명은 좌표의 계산으로 직접 적은 것이다."
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Example 6.5.11, p.144, Theorem 6.5.14 뒤의 문단, p.145"
    checked: original
    note: "출처는 y² = x³ − 25x 의 점 (−4, −6) 의 두 배가 (1681/144, 62279/1728) 이라고 적는다. 예시 '네 개의 반'은 y좌표의 부호를 바꾼 점에서 반이 되는 점을 모두 구한다. 예시 '두 배가 아닌 점'의 (−4, 6) 도 (−4, −6) 의 y좌표의 부호를 바꾼 것이다. 확인 질문 '근이 셋 다 있을 때 점 (e₁, 0) 이 두 배가 되는 것은 언제인가요?'에서 얻는 결론, 곧 y² = x³ − 25x 에 위수가 4 인 유리점이 없다는 것은 출처가 p.145 에서 증명 없이 적는 E_n(Q)_tor = {O, (0, 0), (n, 0), (−n, 0)} 에서도 나온다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 원소 앞의 정수와 분수는 그 항목의 표기이고, $E_{a,b}(F)$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈과 $2 \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. [[polynomial-ring|다항식환]] $F[X]$에서 $f = X^3 + aX + b$로 두고, 근은 [[evaluation-homomorphism|대입 준동형]]의 뜻이다. $c \in F$가 **$F$ 안의 제곱**이라는 것은 $c = u^2$인 $u \in F$가 있다는 뜻이다. $0 = 0^2$은 제곱이다.

1. (세 $x$좌표와 한 근) $e \in F$가 $f$의 근이고, $P_1 = (x_1, y_1)$, $P_2 = (x_2, y_2)$가 $P_2 \ne -P_1$인 좌표를 갖는 점이라 하자. $P_1 + P_2 = (x_3, y_3)$과 [[slope-of-chord-or-tangent|기울기]] $\lambda = \lambda(P_1, P_2)$에 대하여
   $$
   \begin{aligned}
   &(x_1 - e)(x_2 - e)(x_3 - e) \\
   &\qquad = \bigl(y_1 + \lambda(e - x_1)\bigr)^2
   \end{aligned}
   $$
   이다. 특히 왼쪽은 $F$ 안의 제곱이다.

이제 $f$의 근이 $F$ 안에 셋 있다고 하고, 그것을 $e_1$, $e_2$, $e_3$이라 하자. $P = (x, y)$가 $E_{a,b}(F)$의 좌표를 갖는 점이라 하자.

2. (판정) $P = 2 \cdot R$인 $R \in E_{a,b}(F)$가 있는 것은 정확히 세 원소 $x - e_1$, $x - e_2$, $x - e_3$이 모두 $F$ 안의 제곱일 때이다.
3. (반이 되는 점) $u_1, u_2, u_3 \in F$가 $u_1^2 = x - e_1$, $u_2^2 = x - e_2$, $u_3^2 = x - e_3$과 $u_1u_2u_3 = y$를 만족하면,
   $$
   \begin{aligned}
   x_0 &= x + u_1u_2 + u_1u_3 \\
   &\quad + u_2u_3, \\
   y_0 &= (u_1 + u_2)(u_1 + u_3) \\
   &\quad \cdot (u_2 + u_3)
   \end{aligned}
   $$
   에 대하여 $R = (x_0, y_0)$은 $E_{a,b}(F)$의 점이고 $2 \cdot R = P$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$ and let $(a, b)$ be an elliptic curve over $F$. Integers in front of elements and fractions are written as in that entry, $E_{a,b}(F)$, $\mathbf{o}$ and points with coordinates are as in the entry on the points of an elliptic curve, and addition and $2 \cdot P$ are as in the entry on the group law. In the polynomial ring $F[X]$ put $f = X^3 + aX + b$; roots are meant in the sense of the evaluation homomorphism. We say that $c \in F$ is **a square in $F$** if there is $u \in F$ with $c = u^2$. The element $0 = 0^2$ is a square.

1. (Three $x$-coordinates and one root) Let $e \in F$ be a root of $f$ and let $P_1 = (x_1, y_1)$, $P_2 = (x_2, y_2)$ be points with coordinates such that $P_2 \ne -P_1$. For $P_1 + P_2 = (x_3, y_3)$ and the slope $\lambda = \lambda(P_1, P_2)$,
   $$
   \begin{aligned}
   &(x_1 - e)(x_2 - e)(x_3 - e) \\
   &\qquad = \bigl(y_1 + \lambda(e - x_1)\bigr)^2.
   \end{aligned}
   $$
   In particular the left side is a square in $F$.

Now suppose that $f$ has three roots in $F$ and call them $e_1$, $e_2$, $e_3$. Let $P = (x, y)$ be a point of $E_{a,b}(F)$ with coordinates.

2. (Criterion) There is $R \in E_{a,b}(F)$ with $P = 2 \cdot R$ exactly when the three elements $x - e_1$, $x - e_2$, $x - e_3$ are all squares in $F$.
3. (The half) If $u_1, u_2, u_3 \in F$ satisfy $u_1^2 = x - e_1$, $u_2^2 = x - e_2$, $u_3^2 = x - e_3$ and $u_1u_2u_3 = y$, then for
   $$
   \begin{aligned}
   x_0 &= x + u_1u_2 + u_1u_3 \\
   &\quad + u_2u_3, \\
   y_0 &= (u_1 + u_2)(u_1 + u_3) \\
   &\quad \cdot (u_2 + u_3)
   \end{aligned}
   $$
   the pair $R = (x_0, y_0)$ is a point of $E_{a,b}(F)$ and $2 \cdot R = P$.
:::

## 직관

세 근이 모두 있으면 곡선의 방정식은 $y^2 = (x - e_1)(x - e_2)(x - e_3)$입니다. 점의 좌표에서는 세 인수의 곱이 늘 제곱입니다. 이 명제는 어떤 점이 두 배인지 아닌지가 세 인수가 **하나하나** 제곱인지에 달려 있다고 말합니다.

한 방향은 접선에서 나옵니다. $R$에서의 접선은 곡선과 $R$에서 겹쳐 만나고 $-2 \cdot R$에서 한 번 더 만납니다. 직선의 식을 곡선의 식에 넣은 삼차식에 근 $e$를 대입하면, 곡선 쪽은 $0$이고 직선 쪽은 제곱입니다. $R$ 쪽 인수도 두 번 나오니 제곱이고, 남는 인수 $x - e$는 제곱을 제곱으로 나눈 것입니다. $R$과 다른 점을 잇는 현에서도 같은 대입을 할 수 있고, 그것이 (1)입니다.

거꾸로 세 제곱근 $u_1$, $u_2$, $u_3$을 알면 반이 되는 점을 만들 수 있습니다. 좌표가 복잡해 보이지만, $x_0 - e_1 = (u_1 + u_2)(u_1 + u_3)$처럼 세 인수가 모두 둘씩의 합의 곱으로 갈라진다는 것이 핵심입니다. 그러면 $R$에서의 접선의 기울기가 $u_1 + u_2 + u_3$이 되고 나머지 계산은 짧습니다.

제곱근에는 부호가 있습니다. $y \ne 0$일 때 $u_1u_2u_3 = y$를 지키는 부호의 선택은 네 가지이고, 이것은 반이 되는 점에 위수가 $2$인 점 셋과 $\mathbf{o}$를 더해도 두 배가 같다는 사실에 들어맞습니다.

## 증명

:::idea
(1)은 직선과 곡선의 세 근의 등식에 $e$를 대입한 것이다. (2)의 한 방향은 (1)을 $P_1 = P_2 = R$에 쓴 것이고, 다른 방향은 (3)의 점을 직접 두 배 하는 계산이다.
:::

:::hint
$x = u_1^2 + e_1$을 $x_0 - e_1$에 넣고 인수분해해 보세요.
:::

:::hint
$f = (X - e_1)(X - e_2)(X - e_3)$의 전개식을 쓰면 $3x_0^2 + a$는 $x_0 - e_1$, $x_0 - e_2$, $x_0 - e_3$에서 둘씩 고른 곱의 합입니다.
:::

:::proof
**(1)의 증명.** [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)에 의해 $P_1 + P_2$의 좌표 $x_3$, $y_3$은 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 것이다. 그 항목의 (1)의 등식에 $e$를 대입하면 $f(e) = 0$이므로
$$
\begin{aligned}
&-\bigl(y_1 + \lambda(e - x_1)\bigr)^2 \\
&\ = (e - x_1)(e - x_2)(e - x_3) \\
&\ = -(x_1 - e)(x_2 - e)(x_3 - e)
\end{aligned}
$$
이다. 양변의 부호를 바꾼다.

**준비.** 이제 근이 셋이다. [[points-of-order-two|위수가 2인 점]]의 (3)에 의해 $f = (X - e_1)(X - e_2)(X - e_3)$이다. 계수를 비교하면
$$
\begin{aligned}
e_1 + e_2 + e_3 &= 0, \\
e_1e_2 + e_1e_3 + e_2e_3 &= a
\end{aligned}
$$
이다. 따라서 $c \in F$에 대하여
$$
\begin{aligned}
&(c - e_1)(c - e_2) \\
&\ + (c - e_1)(c - e_3) \\
&\ + (c - e_2)(c - e_3) \\
&\qquad = 3c^2 + a
\end{aligned}
\qquad (*)
$$
이다. 왼쪽을 전개하면 $3c^2 - 2(e_1 + e_2 + e_3)c + (e_1e_2 + e_1e_3 + e_2e_3)$이기 때문이다.

**(3)의 증명.** $x = u_1^2 + e_1$이므로
$$
\begin{aligned}
x_0 - e_1 &= u_1^2 + u_1u_2 + u_1u_3 + u_2u_3 \\
&= (u_1 + u_2)(u_1 + u_3)
\end{aligned}
$$
이다. $x_0$의 식은 $u_1$, $u_2$, $u_3$의 순서를 바꾸어도 같으므로
$$
\begin{aligned}
x_0 - e_2 &= (u_1 + u_2)(u_2 + u_3), \\
x_0 - e_3 &= (u_1 + u_3)(u_2 + u_3)
\end{aligned}
$$
이다. 셋을 곱하면 $f(x_0) = y_0^2$이므로 $R = (x_0, y_0)$은 점이다.

$u_1 + u_2 = 0$이면 $u_1^2 = u_2^2$, 곧 $e_1 = e_2$가 되어 세 근이 서로 다르다는 것과 모순이다. 마찬가지로 $u_1 + u_3 \ne 0$, $u_2 + u_3 \ne 0$이다. [[integral-domain|체는 정역]]이므로 $y_0 \ne 0$이고, 따라서 $R \ne -R$이다([[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (3)). 덧셈의 (다)를 $R$과 $R$에 쓸 수 있고 기울기는 $\lambda = (3x_0^2 + a)/(2y_0)$이다. $(*)$에 $c = x_0$을 넣고 위의 세 식을 쓰면
$$
\begin{aligned}
&3x_0^2 + a \\
&\ = y_0 \\
&\quad \cdot \bigl((u_1 + u_2) + (u_1 + u_3) \\
&\qquad\ + (u_2 + u_3)\bigr) \\
&\ = 2y_0(u_1 + u_2 + u_3)
\end{aligned}
$$
이다. 예를 들어 $(x_0 - e_1)(x_0 - e_2) = (u_1 + u_2) \cdot y_0$이다. 그러므로
$$
\lambda = u_1 + u_2 + u_3
$$
이다. $s = u_1u_2 + u_1u_3 + u_2u_3$이라 하면 $x_0 = x + s$이고, $2 \cdot R$의 $x$좌표는
$$
\begin{aligned}
\lambda^2 - 2x_0 &= u_1^2 + u_2^2 + u_3^2 + 2s \\
&\quad - 2x - 2s \\
&= 3x - (e_1 + e_2 + e_3) - 2x \\
&= x
\end{aligned}
$$
이다. $y$좌표는
$$
\begin{aligned}
-y_0 - \lambda(x - x_0) &= -y_0 + \lambda s \\
&= u_1u_2u_3 = y
\end{aligned}
$$
이다. 여기서 등식
$$
\begin{aligned}
&(u_1 + u_2)(u_1 + u_3)(u_2 + u_3) \\
&\ = (u_1 + u_2 + u_3) \\
&\quad \cdot (u_1u_2 + u_1u_3 + u_2u_3) \\
&\quad - u_1u_2u_3
\end{aligned}
$$
를 썼다. 양변을 전개하면 모두 서로 다른 $i$, $j$에 대한 $u_i^2u_j$ 여섯 항의 합에 $2u_1u_2u_3$을 더한 것이다. 따라서 $2 \cdot R = (x, y) = P$이다.

**(2)의 증명.** $P = 2 \cdot R$이라 하자. $P \ne \mathbf{o}$이므로 [[doubling-formula|배점 공식]]의 (2)에 의해 $R = (x_0, y_0)$은 $y_0 \ne 0$인 좌표를 갖는 점이다. $i \in \{1, 2, 3\}$이라 하자. $x_0 = e_i$이면 $y_0^2 = f(e_i) = 0$이 되어 모순이므로 $x_0 \ne e_i$이다. $P_1 = P_2 = R$에 (1)을 쓰면 $\lambda = \lambda(R, R)$에 대하여
$$
\begin{aligned}
&(x_0 - e_i)^2(x - e_i) \\
&\qquad = \bigl(y_0 + \lambda(e_i - x_0)\bigr)^2
\end{aligned}
$$
이다. $(x_0 - e_i)^2 \ne 0$으로 나누면 $x - e_i$는 $F$ 안의 제곱이다.

거꾸로 $x - e_1 = u_1^2$, $x - e_2 = u_2^2$, $x - e_3 = u_3^2$인 $u_1, u_2, u_3 \in F$가 있다고 하자. $(u_1u_2u_3)^2 = f(x) = y^2$이므로 $(u_1u_2u_3 - y)(u_1u_2u_3 + y) = 0$이고, $u_1u_2u_3$은 $y$이거나 $-y$이다. $-y$이면 $u_1$을 $-u_1$로 바꾼다. 그러면 (3)의 가정이 성립하므로 $P = 2 \cdot R$인 점 $R$이 있다.
:::

## 예시와 반례

:::example[네 개의 반]
$F = \mathbb{Q}$, $y^2 = x^3 - 25x$, $(e_1, e_2, e_3) = (-5, 0, 5)$이고 $P = (1681/144, -62279/1728)$이라 합시다. $x + 5 = (49/12)^2$, $x = (41/12)^2$, $x - 5 = (31/12)^2$이고 $49 \cdot 41 \cdot 31 = 62279$입니다. $u_1u_2u_3 = y < 0$이 되는 부호는 네 가지이고 (3)의 점은 다음과 같습니다.

- $(u_1, u_2, u_3) = \left(-\frac{49}{12}, \frac{41}{12}, \frac{31}{12}\right)$: $R = (-4, 6)$
- $\left(\frac{49}{12}, \frac{41}{12}, -\frac{31}{12}\right)$: $R = \left(\frac{25}{4}, \frac{75}{8}\right)$
- $\left(\frac{49}{12}, -\frac{41}{12}, \frac{31}{12}\right)$: $R = \left(-\frac{5}{9}, -\frac{100}{27}\right)$
- $\left(-\frac{49}{12}, -\frac{41}{12}, -\frac{31}{12}\right)$: $R = (45, -300)$

뒤의 세 점은 차례로 $(-4, 6)$에 $(0, 0)$, $(5, 0)$, $(-5, 0)$을 더한 것입니다.
:::

:::example[두 배가 아닌 점]
같은 곡선에서 $(-4, 6)$은 유리점의 두 배가 아닙니다. $-4 + 5 = 1$은 제곱이지만 $-4$와 $-4 - 5 = -9$는 음수라 유리수의 제곱이 아닙니다. 셋을 곱하면 $36 = 6^2$입니다.
:::

:::counterexample[근 하나에서만 확인할 때]
근이 $F$ 안에 하나뿐인 곡선에서 그 근만 보고 판정할 수는 없습니다. $\mathbb{Q}$ 위의 $y^2 = x^3 + 1$에서 $X^3 + 1$의 유리수 근은 $-1$뿐이고, 점 $P = (-1, 0)$에서 $x - (-1) = 0$은 제곱입니다. 그러나 $P = 2 \cdot R$인 유리점 $R$은 없습니다. 있다면 배점 공식의 (1)에 의해 $R$의 $x$좌표 $c$가 $c^4 - 8c = -4(c^3 + 1)$, 곧
$$
\begin{aligned}
&c^4 + 4c^3 - 8c + 4 \\
&\qquad = (c^2 + 2c - 2)^2 = 0
\end{aligned}
$$
을 만족하고, $(c + 1)^2 = 3$이 됩니다. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 자연수의 제곱근은 무리수]]이므로 $3$은 유리수의 제곱이 아닙니다.
:::

## 확인 질문

:::check[(1)에서 e 가 근이라는 가정은 어디에 쓰이나요?]
$e$를 대입했을 때 $f(e)$가 사라지는 데 쓰입니다. 일반적인 $e \in F$에서는 $(x_1 - e)(x_2 - e)(x_3 - e) = (y_1 + \lambda(e - x_1))^2 - f(e)$이고, 오른쪽은 제곱이 아닐 수 있습니다.
:::

:::check[근이 셋 다 있을 때 점 (e₁, 0) 이 두 배가 되는 것은 언제인가요?]
$x - e_1 = 0$은 늘 제곱이므로 $e_1 - e_2$와 $e_1 - e_3$이 모두 $F$ 안의 제곱일 때입니다. $\mathbb{Q}$ 위의 $y^2 = x^3 - 25x$에서는 $(5, 0)$의 경우 $5 - 0 = 5$가 제곱이 아니고, $(0, 0)$과 $(-5, 0)$의 경우 $0 - 5$와 $-5 - 0$이 음수입니다. 그래서 이 곡선에는 위수가 $4$인 유리점이 없습니다.
:::
