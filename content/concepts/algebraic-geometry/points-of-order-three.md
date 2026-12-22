---
title: 위수가 3인 점
title_en: Points of Order Three
aliases: [3-꼬임점, 3-꼬임 부분군, points of order 3, 3-torsion points, three-torsion subgroup, flex points of an elliptic curve]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선 y² = x³ + ax + b 의 점의 위수가 3 인 것은 x좌표가 사차식 3x⁴ + 6ax² + 12bx − a² 의 근일 때이고, 그 점에서 접선이 곡선과 다른 점에서 만나지 않을 때이다. 이 사차식은 중근을 갖지 않는다. 세 배가 무한원점인 점은 1개, 3개, 9개 가운데 하나이다.
requires: [field, polynomial-ring, evaluation-homomorphism, factor-theorem-for-polynomials, formal-derivative, multiple-roots-and-derivative, elliptic-curve, cubic-multiple-root-criterion, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, doubling-formula, order-of-an-element, torsion-subsets-of-abelian-groups, order-of-a-finite-field, cauchy-theorem, order-divides-group-order, p-group, points-of-elliptic-curves-examples, rational-numbers-field]
sources:
  - ref: zwegers-group-law
    loc: "4절 Geometric interpretation, 첫 문단 (p.5)과 마지막 문단 (p.6)"
    checked: original
    note: "출처는 실수 위에서, 접선이 곡선과 만나는 셋째 점이 겹친 횟수를 세어 −(P₁ + P₂) 라고 풀이한다. (2)의 (iii)은 이것을 P₁ = P₂ = P 이고 셋째 점도 P 인 경우에 다항식의 등식으로 적은 것이다. 출처의 마지막 문단은 세 점이 모두 P₁ 일 때 c₂ = (3x₁ − α²)/(2y₁) 로 두고 −3P₁ 을 넷째 점으로 적는데, (2)의 (ii)는 이 분자가 0 이라는 조건이다. (1), (3), (4), (5)는 이 출처가 다루지 않으며, 이 항목은 배점 공식에서 끌어낸다."
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.3 (p.146)과 그 답 (p.153)"
    checked: original
    note: "출처는 ℤ/5ℤ 위의 곡선 y² = x³ + x + 1 의 점 9개와 군의 구조를 묻고, 답에서 (4, 2) 가 생성하는 순환군이라고 적는다. 예시 '점이 9개인 곡선에서 위수가 3인 점' 이 같은 곡선에서 위수가 3 인 점을 찾는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 원소 앞의 정수는 그 항목의 정수배이다. $E_{a,b}(F)$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈과 정수배는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이고, 위수는 [[order-of-an-element|원소의 위수]]의 것이다. [[polynomial-ring|다항식환]] $F[X]$의 두 다항식을
$$
\begin{aligned}
f &= X^3 + aX + b, \\
\delta &= 3X^4 + 6aX^2 + 12bX - a^2
\end{aligned}
$$
으로 둔다. $\delta$는 차수가 $4$이다.

1. (위수가 3인 점) $P = (x, y)$가 $E_{a,b}(F)$의 좌표를 갖는 점이라 하자. $3 \cdot P = \mathbf{o}$인 것은 정확히 $\delta(x) = 0$일 때이다. 이때 $y \ne 0$이고 $P$의 위수는 $3$이다. 따라서 위수가 $3$인 점은 정확히 $\delta(x) = 0$인 좌표를 갖는 점 $(x, y)$이다.
2. (접선으로 말하기) $P = (x, y)$가 좌표를 갖는 점이고 $y \ne 0$이며, $\lambda = \lambda(P, P)$가 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 기울기라 하자. 다음 세 조건은 서로 동치이다.
   - (i) $3 \cdot P = \mathbf{o}$이다.
   - (ii) $\lambda^2 = 3x$이다.
   - (iii) $F[X]$에서
     $$
     \begin{aligned}
     &X^3 + aX + b \\
     &\quad - \bigl(y + \lambda(X - x)\bigr)^2 \\
     &\ = (X - x)^3
     \end{aligned}
     $$
     이다.
3. ($\delta$의 근) $\delta = 12Xf - (3X^2 + a)^2$이고, $\delta$의 [[formal-derivative|형식적 도함수]]는 $\delta' = 12f$이다. $c \in F$이고 $\delta(c) = 0$이면 $f(c) \ne 0$이고 $\delta'(c) \ne 0$이다. 따라서 $\delta$는 $F$ 안에 [[multiple-roots-and-derivative|중근]]을 갖지 않는다.
4. (개수) $m = 3$일 때의 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 부분군
   $$
   \begin{aligned}
   T_3 &= T_3(E_{a,b}(F)) \\
   &= \{P \in E_{a,b}(F) : 3 \cdot P = \mathbf{o}\}
   \end{aligned}
   $$
   은 유한집합이고 $|T_3|$은 $1$, $3$, $9$ 가운데 하나이다.
5. (유한체) $F$가 [[order-of-a-finite-field|유한체]]이면, $3$이 $|E_{a,b}(F)|$를 나누는 것은 정확히 $\delta(x) = 0$인 좌표를 갖는 점 $(x, y) \in E_{a,b}(F)$가 있을 때이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $F$. In the polynomial ring $F[X]$ put
$$
\begin{aligned}
f &= X^3 + aX + b, \\
\delta &= 3X^4 + 6aX^2 + 12bX - a^2.
\end{aligned}
$$
The degree of $\delta$ is $4$.

1. (Points of order three) Let $P = (x, y)$ be a point of $E_{a,b}(F)$ with coordinates. Then $3 \cdot P = \mathbf{o}$ exactly when $\delta(x) = 0$. In this case $y \ne 0$ and $P$ has order $3$. Hence the points of order $3$ are exactly the points $(x, y)$ with coordinates such that $\delta(x) = 0$.
2. (In terms of the tangent) Let $P = (x, y)$ be a point with coordinates and $y \ne 0$, and let $\lambda = \lambda(P, P)$ be the slope of the tangent at $P$. The following three conditions are equivalent.
   - (i) $3 \cdot P = \mathbf{o}$.
   - (ii) $\lambda^2 = 3x$.
   - (iii) In $F[X]$
     $$
     \begin{aligned}
     &X^3 + aX + b \\
     &\quad - \bigl(y + \lambda(X - x)\bigr)^2 \\
     &\ = (X - x)^3.
     \end{aligned}
     $$
3. (The roots of $\delta$) We have $\delta = 12Xf - (3X^2 + a)^2$, and the formal derivative of $\delta$ is $\delta' = 12f$. If $c \in F$ and $\delta(c) = 0$, then $f(c) \ne 0$ and $\delta'(c) \ne 0$. Hence $\delta$ has no multiple root in $F$.
4. (Their number) The $3$-torsion subgroup
   $$
   \begin{aligned}
   T_3 &= T_3(E_{a,b}(F)) \\
   &= \{P \in E_{a,b}(F) : 3 \cdot P = \mathbf{o}\}
   \end{aligned}
   $$
   is finite, and $|T_3|$ is $1$, $3$ or $9$.
5. (Finite fields) If $F$ is a finite field, then $3$ divides $|E_{a,b}(F)|$ exactly when there is a point $(x, y) \in E_{a,b}(F)$ with coordinates such that $\delta(x) = 0$.
:::

## 직관

$3 \cdot P = \mathbf{o}$는 $2 \cdot P = -P$와 같은 말입니다. $P$에서 접선을 그으면 셋째 점은 $2 \cdot P$를 뒤집은 점이므로, 이 조건은 접선이 만나는 셋째 점이 다시 $P$라는 뜻입니다. 접선은 보통 접점에서 두 번 겹쳐 만나고 다른 곳에서 한 번 더 만납니다. 위수가 $3$인 점에서는 세 번이 모두 한 점에 겹칩니다. (2)의 (iii)이 그것을 다항식으로 적은 것입니다.

이런 점을 찾으려면 $2 \cdot P$와 $P$의 $x$좌표가 같다는 방정식을 풀면 됩니다. 배점 공식을 넣고 분모를 없애면 $x$의 사차방정식이 됩니다. 근은 많아야 넷이고 근마다 점은 $(x, y)$와 $(x, -y)$로 많아야 둘이므로, $\mathbf{o}$를 더해 많아야 아홉입니다.

$1$, $3$, $9$만 나오는 까닭은 군에 있습니다. $T_3$은 원소의 위수가 $1$이나 $3$뿐인 유한군이고, 그런 군의 원소의 개수는 $3$의 거듭제곱입니다. 사차식의 근이 $F$ 안에 몇 개인지만 보아서는 $5$개나 $7$개가 안 된다는 것이 바로 보이지 않습니다.

## 증명

:::idea
$y = 0$인 점은 두 배가 $\mathbf{o}$이므로 따로 처리한다. $y \ne 0$이면 $3 \cdot P = \mathbf{o}$를 "$2 \cdot P$와 $P$의 $x$좌표가 같다"로 바꾸고 배점 공식을 쓴다.
:::

:::hint
$2 \cdot P$와 $P$의 $x$좌표가 같으면 $2 \cdot P$는 $P$이거나 $-P$이다. $P$일 수 있는가?
:::

:::proof
**3의 증명.** $12Xf - (3X^2 + a)^2$을 전개하면
$$
\begin{aligned}
&12X^4 + 12aX^2 + 12bX \\
&\quad - 9X^4 - 6aX^2 - a^2 = \delta
\end{aligned}
$$
이다. [[formal-derivative|형식적 도함수]]의 (1)에 의해 $\delta' = 12X^3 + 12aX + 12b = 12f$이다. $\delta(c) = 0$이라 하자. $f(c) = 0$이면 첫째 등식에 $c$를 [[evaluation-homomorphism|대입]]하여 $(3c^2 + a)^2 = 0$, 곧 $3c^2 + a = 0$을 얻는데, 이것은 [[cubic-multiple-root-criterion|x³ + ax + b 의 중근과 4a³ + 27b²]]의 (3)(i)에 어긋난다. 따라서 $f(c) \ne 0$이고, $12 = 2^2 \cdot 3$이므로 [[elliptic-curve|타원곡선의 방정식]]의 (1)에 의해 $\delta'(c) = 12f(c) \ne 0$이다. [[multiple-roots-and-derivative|중근과 도함수]]의 (1)에 의해 $c$는 중근이 아니다.

$3 \ne 0$이므로 $\delta$의 차수는 $4$이다.

**1의 증명.** $P = (x, y)$라 하자.

*경우 1. $y = 0$.* [[doubling-formula|배점 공식]]의 (2)에 의해 $2 \cdot P = \mathbf{o}$이므로 $3 \cdot P = 2 \cdot P + P = P \ne \mathbf{o}$이다. 또 $f(x) = y^2 = 0$이므로 (3)에 의해 $\delta(x) \ne 0$이다. 두 조건이 모두 성립하지 않는다.

*경우 2. $y \ne 0$.* 배점 공식의 (1)에 의해 $2 \cdot P$는 좌표를 갖는 점이다. 그 $x$좌표를 $x'$이라 하자. $3 \cdot P = 2 \cdot P + P = \mathbf{o}$인 것은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (3)에 의해 정확히 $2 \cdot P = -P$일 때이다. 이것은 $x' = x$와 동치이다. $2 \cdot P = -P$이면 $x' = x$인 것은 분명하다. 거꾸로 $x' = x$이면 타원곡선의 점과 무한원점의 (2)에 의해 $2 \cdot P = P$이거나 $2 \cdot P = -P$이다. $2 \cdot P = P$이면 양쪽에 $-P$를 더해 $P = \mathbf{o}$가 되므로 좌표를 갖는 점이라는 것에 어긋난다. 따라서 $2 \cdot P = -P$이다.

배점 공식의 (1)과 (3)의 첫째 등식에 의해 $4f(x)x' = (3x^2 + a)^2 - 8xf(x)$이므로
$$
\begin{aligned}
4f(x)(x' - x) &= (3x^2 + a)^2 \\
&\quad - 12xf(x) \\
&= -\delta(x)
\end{aligned}
$$
이다. $4f(x) = 4y^2 \ne 0$이므로 $x' = x$인 것은 정확히 $\delta(x) = 0$일 때이다.

두 경우를 모으면 첫 문장을 얻는다. $\delta(x) = 0$이면 경우 2이므로 $y \ne 0$이고, 이때 $P \ne \mathbf{o}$, $2 \cdot P \ne \mathbf{o}$, $3 \cdot P = \mathbf{o}$이므로 위수는 $3$이다. 위수가 $3$인 점은 $\mathbf{o}$가 아니므로 좌표를 갖는 점이고 $3 \cdot P = \mathbf{o}$이다. 이로써 마지막 문장도 성립한다.

**2의 증명.** 타원곡선의 덧셈의 (다)에 의해 $2 \cdot P$의 $x$좌표는 $x' = \lambda^2 - 2x$이다. (1)의 경우 2에서 $3 \cdot P = \mathbf{o}$는 $x' = x$와 동치였으므로 (ii) $\lambda^2 = 3x$와 동치이다. 또 현과 접선의 기울기와 셋째 점의 (1)에 의해 (iii)의 왼쪽은 $(X - x)^2(X - x')$이다. $x' = x$이면 (iii)이 성립한다. 거꾸로 (iii)이 성립하면 $(X - x)^2(X - x') = (X - x)^3$이고, 왼쪽에 $x'$을 대입하면 $0$이므로 $(x' - x)^3 = 0$, 곧 $x' = x$이다.

**4의 증명.** $T_3$은 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (1)에 의해 부분군이다. (1)에 의해 $T_3$은 $\mathbf{o}$와, $\delta(x) = 0$인 좌표를 갖는 점 $(x, y)$로 이루어진다. $\delta$의 차수가 $4$이므로 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 이런 $x$는 많아야 $4$개이고, 타원곡선의 점과 무한원점의 (2)에 의해 $x$마다 점은 많아야 $2$개이다. 따라서 $T_3$은 유한집합이고 $|T_3| \le 9$이다.

$T_3$의 원소의 위수는 $3$의 약수이므로 $1$이나 $3$이다. [[cauchy-theorem|코시 정리]]의 (2)에 의해 유한군 $T_3$은 [[p-group|3-군]], 곧 $|T_3| = 3^k$인 $0$ 이상인 정수 $k$가 있는 군이다. $3^k \le 9$이므로 $|T_3|$은 $1$, $3$, $9$ 가운데 하나이다.

**5의 증명.** $\delta(x) = 0$인 점 $(x, y)$가 있으면 (1)에 의해 그 위수는 $3$이고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $3$은 $|E_{a,b}(F)|$를 나눈다. 거꾸로 $3$이 $|E_{a,b}(F)|$를 나누면 코시 정리의 (1)에 의해 위수가 $3$인 점이 있고, (1)에 의해 그 점의 $x$좌표는 $\delta$의 근이다.
:::

## 예시와 반례

:::example[접선이 곡선을 가로지르는 점]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + 1$에서 $\delta = 3X^4 + 12X = 3X(X^3 + 4)$입니다. $x = 0$은 근이고 $(0, \pm 1)$은 곡선의 점이므로 두 점의 위수는 $3$입니다. $(0, 1)$에서 기울기는 $0$이고 접선은 $y = 1$입니다. $x^3 + 1 - 1 = x^3$이므로 (iii)의 등식이 보입니다. 곡선에서 $y > 0$인 부분은 $x < 0$이면 접선보다 아래에, $x > 0$이면 위에 있으므로, 접점에서 접선을 가로지릅니다.
:::

:::example[점이 9개인 곡선에서 위수가 3인 점]
[[points-of-elliptic-curves-examples|타원곡선의 점의 예]]의 (1)에서 $\mathbb{Z}_5$ 위의 타원곡선 $y^2 = x^3 + x + 1$은 점이 $9$개입니다. $3$이 $9$를 나누므로 (5)에 의해 위수가 $3$인 점이 있습니다. $\mathbb{Z}_5$에서 $\delta = 3X^4 + X^2 + 2X + 4$이고, $0, 1, 2, 3, 4$를 넣은 값은 차례로 $4$, $0$, $0$, $2$, $1$입니다. $x = 2$인 점은 $(2, \pm 1)$이고 $x = 1$인 점은 없습니다. 따라서 위수가 $3$인 점은 $(2, 1)$과 $(2, 4)$ 둘이고 $|T_3| = 3$입니다. 점의 개수가 $9$라고 해서 $|T_3| = 9$인 것은 아닙니다.
:::

:::counterexample[δ의 근이 있어도 점이 없을 때]
$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + 2$에서는 $\delta = 3X^4 + 24X = 3X(X^3 + 8)$이고 $0$과 $-2$가 유리수 근입니다. 그런데 $0^3 + 2 = 2$와 $(-2)^3 + 2 = -6$은 유리수의 제곱이 아니므로 $x$좌표가 $0$이나 $-2$인 유리수점은 없습니다. $X^3 + 8 = (X + 2)(X^2 - 2X + 4)$이고 $X^2 - 2X + 4 = (X - 1)^2 + 3$은 유리수 근이 없으므로 $\delta$의 유리수 근은 이 둘뿐이고, 위수가 $3$인 유리수점은 없습니다. (1)은 $\delta$의 근이 아니라 $x$좌표가 $\delta$의 근인 점을 말합니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + 4$의 점 $(0, 2)$의 위수를 구하라.]
$\delta = 3X^4 + 48X$이고 $\delta(0) = 0$이므로 위수는 $3$입니다. 직접 계산해도 기울기가 $0$이라 $2 \cdot (0, 2) = (0, -2) = -(0, 2)$입니다.
:::

:::check[$a = 0$이면 위수가 3인 점이 있는지를 b만 보고 알 수 있는 경우가 있는가?]
$b$가 $F$의 원소 $s$의 제곱이면 $s \ne 0$이고 $(0, \pm s)$가 점이며, $a = 0$일 때 $\delta = 3X(X^3 + 4b)$의 근 $0$이 그 $x$좌표이므로 위수가 $3$입니다. $b$가 제곱이 아니면 $x$좌표가 $0$인 점은 없습니다. 그래도 $X^3 + 4b$의 근 $c$에서 $c^3 + b = -3b$가 제곱이면 다른 점이 있을 수 있습니다. $\mathbb{Q}$ 위의 $y^2 = x^3 - 432$가 그런 예입니다. $c = 12$이고 $12^3 - 432 = 1296 = 36^2$이므로 $(12, \pm 36)$의 위수가 $3$입니다.
:::
