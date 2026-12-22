---
title: 배점 공식
title_en: Duplication Formula
aliases: [두 배 공식, 점의 두 배의 공식, duplication formula, doubling formula, formula for doubling a point]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선의 점을 두 배 한 점의 좌표를 처음 점의 좌표로 적는다. x좌표는 처음 점의 x좌표만의 분수식이다. 두 배가 무한원점인 것은 y좌표가 0 일 때뿐이고, 분수식의 분자와 분모는 함께 0 이 되지 않는다. 분자와 분모를 엮어 4a³ + 27b² 를 만드는 항등식을 모든 가환환에서 증명한다.
requires: [ring, field, polynomial-ring, evaluation-homomorphism, elliptic-curve, cubic-multiple-root-criterion, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, rational-numbers-field]
sources:
  - ref: li-mordell-weil
    loc: "1절 Basic Properties of Elliptic Curves, Remark 1 (d), p.4; 2.2절 The Descent Procedure and Height Function on Q, Lemma 2.2.1 (b) 의 증명과 Sublemma 2.2.1, p.18–19; 2.4절 Heights on Elliptic Curves, Theorem 2.4.1 의 증명, p.28"
    checked: original
    note: "x좌표의 식은 두 곳에 있다. p.4 는 일반 바이어슈트라스 방정식의 꼴이고, p.18 의 꼴이 y² = x³ + Ax + B 에서 이 항목의 (1)의 x좌표와 같다. 출처는 p.4 에서 이 식을 덧셈의 식의 특수한 경우라고 하고, 두 곳 모두 계산은 적지 않는다. (3)의 둘째 등식은 p.28 의 (12X² + 16A)φ(X) − (3X³ − 5AX − 27B)ψ(X) = 4(4A³ + 27B²) 를 4 로 나눈 것이고(출처의 φ 가 이 항목의 분자, ψ 가 분모이다), Sublemma 2.2.1 의 첫째 등식 f₁F − g₁G = 4ΔZ⁷ 에 Z = 1 을 넣고 4 로 나눈 꼴이다. 출처는 뒤의 등식을 ℚ[X, Z] 에서 적고, 이 항목은 가환환의 원소의 등식으로 적어 직접 전개한다. (4)는 출처가 p.28 에서 이 등식으로 φ(x) = 0 과 ψ(x) = 0 이 함께 성립할 수 없음을 보이는 것과 같은 내용이고, 이 항목은 (3)의 첫째 등식과 중근이 없다는 사실로 증명한다. 확인 질문 '$a$, $b$, $c$가 정수이고 $4a^3 + 27b^2 = 31$이라 하자. $c^3 + ac + b$와 $c^4 - 2ac^2 - 8bc + a^2$을 모두 나누는 자연수는 무엇일 수 있는가?' 의 발상은 출처가 p.18–19 에서 F(a, b) 와 G(a, b) 의 최대공약수가 4Δ 를 나눈다고 하는 것과 같다. 출처는 p.4 에서 합의 y좌표를 기울기로 적으며, 이 항목은 그것을 x 와 y 의 식으로 고쳐 (1)에 적는다."
  - ref: mathlib4-elliptic-curves
    loc: "정리 addSubMap_sym2x_some_self 와 그 앞의 주석, AddSubMap.lean:215–223"
    checked: original
    note: "주석은 결과가 'the numerator and denominator of the duplication map on `x`-coordinates' 를 담는다고 적는다. 일반 바이어슈트라스 방정식의 b₂, b₄, b₆, b₈ 로 쓴 꼴이고, y² = x³ + ax + b 에서는 b₂ = 0, b₄ = 2a, b₆ = 4b, b₈ = −a² 이라 분자와 분모가 이 항목의 것이 된다."
  - ref: halbeisen-hungerbuhler-congruent
    loc: "1절 Introduction, 식 (3), (4), p.3"
    checked: original
    note: "출처는 곡선 y² = x³ − A²x 에서 두 배 한 점의 좌표를 기울기 λ 로 적는다. 이 항목의 증명도 그 꼴에서 시작한다."
  - ref: stein-elementary-number-theory
    loc: "6.5.3절 The Congruent Number Problem, Example 6.5.11 (p.144)"
    checked: original
    note: "예시 '분모와 분자를 따로 구하기' 의 곡선과 점, 두 배 한 점의 좌표가 여기에 있다. 출처는 군의 연산을 써서 얻는다고만 적고 계산은 적지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 원소 앞의 정수와 분수는 그 항목의 표기이고, $E_{a,b}(F)$, $\mathbf{o}$, 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈과 $2 \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. [[polynomial-ring|다항식환]] $F[X]$의 두 다항식을
$$
\begin{aligned}
f &= X^3 + aX + b, \\
\psi &= X^4 - 2aX^2 - 8bX + a^2
\end{aligned}
$$
으로 둔다. $P = (x, y)$가 $E_{a,b}(F)$의 좌표를 갖는 점이면 $y^2 = f(x)$이다.

1. (두 배 한 점의 좌표) $P = (x, y)$가 좌표를 갖는 점이고 $y \ne 0$이면, $2 \cdot P$는 좌표를 갖는 점이고 그 $x$좌표는
   $$
   \frac{\psi(x)}{4f(x)} = \frac{\psi(x)}{4y^2}
   $$
   이다. $2 \cdot P$의 $y$좌표는 $\dfrac{\omega}{8y^3}$이며, 여기서
   $$
   \begin{aligned}
   \omega &= x^6 + 5ax^4 + 20bx^3 \\
   &\quad - 5a^2x^2 - 4abx \\
   &\quad - 8b^2 - a^3
   \end{aligned}
   $$
   이다.
2. (두 배가 무한원점일 때) $P \in E_{a,b}(F)$에 대하여 $2 \cdot P = \mathbf{o}$인 것은 정확히 $P = \mathbf{o}$이거나 $P$의 $y$좌표가 $0$일 때이다. $P = (x, y)$가 좌표를 갖는 점이면, $2 \cdot P = \mathbf{o}$인 것은 정확히 $f(x) = 0$일 때이다.
3. (두 항등식) $R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이고 $a, b, c \in R$이면 $R$에서
   $$
   \begin{aligned}
   &c^4 - 2ac^2 - 8bc + a^2 \\
   &\ = (3c^2 + a)^2 \\
   &\qquad - 8c(c^3 + ac + b)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &(3c^2 + 4a) \\
   &\quad \cdot (c^4 - 2ac^2 - 8bc + a^2) \\
   &\ - (3c^3 - 5ac - 27b) \\
   &\quad \cdot (c^3 + ac + b) \\
   &\ = 4a^3 + 27b^2
   \end{aligned}
   $$
   이다. 여기서 원소 앞의 정수는 $R$에서의 정수배이고, $a$, $b$에는 아무 조건도 두지 않는다.
4. (함께 0이 되지 않는다) $c \in F$에 대하여 $f(c)$와 $\psi(c)$가 둘 다 $0$일 수는 없다. $f(c) = 0$이면 $\psi(c) = (3c^2 + a)^2 \ne 0$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $F$. In the polynomial ring $F[X]$ put
$$
\begin{aligned}
f &= X^3 + aX + b, \\
\psi &= X^4 - 2aX^2 - 8bX + a^2.
\end{aligned}
$$
If $P = (x, y)$ is a point of $E_{a,b}(F)$ with coordinates, then $y^2 = f(x)$.

1. (Coordinates of the double) If $P = (x, y)$ is a point with coordinates and $y \ne 0$, then $2 \cdot P$ is a point with coordinates, and its $x$-coordinate is
   $$
   \frac{\psi(x)}{4f(x)} = \frac{\psi(x)}{4y^2}.
   $$
   The $y$-coordinate of $2 \cdot P$ is $\dfrac{\omega}{8y^3}$, where
   $$
   \begin{aligned}
   \omega &= x^6 + 5ax^4 + 20bx^3 \\
   &\quad - 5a^2x^2 - 4abx \\
   &\quad - 8b^2 - a^3.
   \end{aligned}
   $$
2. (When the double is the point at infinity) For $P \in E_{a,b}(F)$, we have $2 \cdot P = \mathbf{o}$ exactly when $P = \mathbf{o}$ or the $y$-coordinate of $P$ is $0$. If $P = (x, y)$ has coordinates, then $2 \cdot P = \mathbf{o}$ exactly when $f(x) = 0$.
3. (Two identities) If $R$ is a commutative ring with unity and $a, b, c \in R$, then in $R$
   $$
   \begin{aligned}
   &c^4 - 2ac^2 - 8bc + a^2 \\
   &\ = (3c^2 + a)^2 \\
   &\qquad - 8c(c^3 + ac + b)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &(3c^2 + 4a) \\
   &\quad \cdot (c^4 - 2ac^2 - 8bc + a^2) \\
   &\ - (3c^3 - 5ac - 27b) \\
   &\quad \cdot (c^3 + ac + b) \\
   &\ = 4a^3 + 27b^2.
   \end{aligned}
   $$
   Here an integer in front of an element denotes the integer multiple in $R$, and no condition is imposed on $a$ and $b$.
4. (No common zero) For $c \in F$, the values $f(c)$ and $\psi(c)$ are not both $0$. If $f(c) = 0$, then $\psi(c) = (3c^2 + a)^2 \ne 0$.
:::

## 직관

$P$를 두 배 하려면 $P$에서 접선을 긋고, 접선이 곡선과 다시 만나는 점을 뒤집습니다. 접선의 기울기 $\frac{3x^2 + a}{2y}$에는 $y$가 들어 있지만, $x$좌표를 구할 때는 기울기를 제곱하므로 $y^2$만 남습니다. $y^2$은 $x^3 + ax + b$로 바꿀 수 있습니다. 그래서 $2 \cdot P$의 $x$좌표는 $x$만의 식이 됩니다. $P$와 $-P$는 $x$좌표가 같고, 두 배 한 점도 서로 부호만 다르니 당연한 일이기도 합니다.

분모 $4f(x) = 4y^2$이 $0$이 되는 점은 접선이 세로로 서는 점입니다. 이때 두 배는 $\mathbf{o}$입니다. (4)는 그 점에서 분자까지 $0$이 되는 일은 없다고 말합니다. 분자와 분모가 모두 $0$이면 분수가 무엇을 뜻하는지 알 수 없었을 텐데, 조건 $4a^3 + 27b^2 \ne 0$이 그것을 막아 줍니다. (3)의 둘째 등식에서 왼쪽의 두 항이 함께 사라지면 오른쪽도 $0$이어야 하기 때문입니다.

(3)을 체가 아니라 가환환에서 적은 까닭은 정수에 쓰기 위해서입니다. $a$, $b$, $c$가 정수일 때 $c^3 + ac + b$와 $c^4 - 2ac^2 - 8bc + a^2$의 공약수는 모두 $4a^3 + 27b^2$의 약수입니다.

## 증명

:::idea
접선의 기울기 $\lambda = \frac{3x^2 + a}{2y}$를 합의 식에 넣고 $y^2$을 $f(x)$로 바꾼다. (3)은 전개이고, (4)는 (3)의 첫째 등식과 $f$에 중근이 없다는 사실에서 나온다.
:::

:::hint
$N = 3x^2 + a$로 두면 $\lambda^2 - 2x = \frac{N^2 - 8xy^2}{4y^2}$이다. 분자를 전개해 보라.
:::

:::proof
**3의 증명.** $(3c^2 + a)^2 = 9c^4 + 6ac^2 + a^2$이고 $8c(c^3 + ac + b) = 8c^4 + 8ac^2 + 8bc$이다. 빼면 첫째 등식을 얻는다. 둘째 등식의 앞의 곱은
$$
\begin{aligned}
&3c^6 - 6ac^4 - 24bc^3 + 3a^2c^2 \\
&\quad + 4ac^4 - 8a^2c^2 - 32abc + 4a^3 \\
&\ = 3c^6 - 2ac^4 - 24bc^3 \\
&\quad - 5a^2c^2 - 32abc + 4a^3
\end{aligned}
$$
이고, 뒤의 곱은
$$
\begin{aligned}
&3c^6 + 3ac^4 + 3bc^3 \\
&\quad - 5ac^4 - 5a^2c^2 - 5abc \\
&\quad - 27bc^3 - 27abc - 27b^2 \\
&\ = 3c^6 - 2ac^4 - 24bc^3 \\
&\quad - 5a^2c^2 - 32abc - 27b^2
\end{aligned}
$$
이다. 앞에서 뒤를 빼면 $4a^3 + 27b^2$이다.

**4의 증명.** $F$의 원소 $a$, $b$, $c$에 (3)의 첫째 등식을 쓰면 $\psi(c) = (3c^2 + a)^2 - 8cf(c)$이다($f(c)$, $\psi(c)$는 [[evaluation-homomorphism|대입]]한 값이다). $f(c) = 0$이면 $\psi(c) = (3c^2 + a)^2$이다. $(a, b)$가 타원곡선이므로 [[cubic-multiple-root-criterion|x³ + ax + b 의 중근과 4a³ + 27b²]]의 (3)(i)에 의해 $3c^2 + a \ne 0$이고, 따라서 $\psi(c) \ne 0$이다.

**2의 증명.** $2 \cdot P = P + P$이다. [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (3)에 의해 $P + P = \mathbf{o}$인 것은 정확히 $P = -P$일 때이고, 타원곡선의 점과 무한원점의 (3)에 의해 그것은 정확히 $P = \mathbf{o}$이거나 $P$의 $y$좌표가 $0$일 때이다. $P = (x, y)$이면 $y^2 = f(x)$이고 체에서 $y = 0$인 것은 정확히 $y^2 = 0$일 때이므로 둘째 문장이 나온다.

**1의 증명.** $y \ne 0$이므로 (2)에 의해 $2 \cdot P \ne \mathbf{o}$이고, $f(x) = y^2 \ne 0$이다. $N = 3x^2 + a$라 하자. [[slope-of-chord-or-tangent|기울기]]는 $\lambda = \lambda(P, P) = \frac{N}{2y}$이고, 타원곡선의 덧셈의 (다)에 의해 $2 \cdot P = (x_3, y_3)$, $x_3 = \lambda^2 - 2x$, $y_3 = -y - \lambda(x_3 - x)$이다. $y^2 = f(x)$와 (3)의 첫째 등식에 의해
$$
\begin{aligned}
x_3 &= \frac{N^2}{4y^2} - 2x \\[1ex]
&= \frac{N^2 - 8xf(x)}{4y^2} = \frac{\psi(x)}{4y^2}
\end{aligned}
$$
이다.

이제 $y_3$을 구한다. $M = 12xf(x) - N^2$이라 하면
$$
\begin{aligned}
M &= 12x^4 + 12ax^2 + 12bx \\
&\quad - 9x^4 - 6ax^2 - a^2 \\
&= 3x^4 + 6ax^2 + 12bx - a^2
\end{aligned}
$$
이고, $x_3 - x = \frac{N^2}{4y^2} - 3x = \frac{N^2 - 12xy^2}{4y^2} = -\frac{M}{4y^2}$이다. 따라서
$$
\begin{aligned}
y_3 &= -y + \frac{N}{2y} \cdot \frac{M}{4y^2} \\[1ex]
&= \frac{NM - 8y^4}{8y^3} \\[1ex]
&= \frac{NM - 8f(x)^2}{8y^3}
\end{aligned}
$$
이다. 분자의 두 항은
$$
\begin{aligned}
NM &= 9x^6 + 18ax^4 + 36bx^3 \\
&\quad - 3a^2x^2 + 3ax^4 + 6a^2x^2 \\
&\quad + 12abx - a^3 \\
&= 9x^6 + 21ax^4 + 36bx^3 \\
&\quad + 3a^2x^2 + 12abx - a^3
\end{aligned}
$$
과
$$
\begin{aligned}
8f(x)^2 &= 8x^6 + 16ax^4 + 16bx^3 \\
&\quad + 8a^2x^2 + 16abx + 8b^2
\end{aligned}
$$
이고, 그 차는 $\omega$이다.
:::

## 예시와 반례

:::example[분모와 분자를 따로 구하기]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 25x$에서 $P = (-4, -6)$을 두 배 합시다($-64 + 100 = 36$). $a = -25$, $b = 0$이고 $x = -4$이므로 $\psi(-4) = 256 + 800 + 625 = 1681$, $4y^2 = 144$입니다. $x$좌표는 $\frac{1681}{144}$입니다. $y$좌표의 분자와 분모는
$$
\begin{aligned}
\omega &= 4096 - 32000 \\
&\quad - 50000 + 15625 \\
&= -62279, \\
8y^3 &= -1728
\end{aligned}
$$
이므로 $2 \cdot P = \left(\frac{1681}{144}, \frac{62279}{1728}\right)$입니다. $1681 = 41^2$이고 $144 = 12^2$이어서 $x$좌표가 유리수의 제곱입니다.
:::

:::example[두 배가 무한원점인 점에서 두 다항식의 값]
같은 곡선의 점 $(5, 0)$에서는 $f(5) = 125 - 125 = 0$이므로 $2 \cdot (5, 0) = \mathbf{o}$입니다. $\psi(5) = 625 + 1250 + 625 = 2500$이고, 이것은 $(3 \cdot 25 - 25)^2 = 50^2$과 같습니다.
:::

:::counterexample[타원곡선의 조건이 없을 때의 공통근]
$a = -3$, $b = 2$이면 $4a^3 + 27b^2 = -108 + 108 = 0$이라 $(-3, 2)$는 $\mathbb{Q}$ 위의 타원곡선이 아닙니다. $c = 1$에서 $c^3 - 3c + 2 = 0$이고 $c^4 + 6c^2 - 16c + 9 = 0$입니다. (3)의 두 등식은 여기서도 성립하지만 둘째 등식의 양쪽이 모두 $0$입니다. (4)에는 타원곡선이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + 1$의 점 $P = (2, 3)$에서 (1)로 $2 \cdot P$를 구하라.]
$a = 0$, $b = 1$이므로 $\psi(2) = 16 - 16 = 0$이고 $x$좌표는 $0$입니다. $\omega = 64 + 160 - 8 = 216$이고 $8y^3 = 216$이므로 $y$좌표는 $1$입니다. $2 \cdot P = (0, 1)$입니다. 분자가 $0$이어도 분모 $4y^2 = 36$이 $0$이 아니므로 아무 문제가 없습니다.
:::

:::check[$a$, $b$, $c$가 정수이고 $4a^3 + 27b^2 = 31$이라 하자. $c^3 + ac + b$와 $c^4 - 2ac^2 - 8bc + a^2$을 모두 나누는 자연수는 무엇일 수 있는가?]
(3)의 둘째 등식을 환 $\mathbb{Z}$에서 쓰면 그런 자연수는 $31$의 약수입니다. $31$은 소수이므로 $1$과 $31$뿐입니다. $a = b = 1$이 이런 경우입니다. $c = 0$이면 두 값은 $1$, $1$이어서 공약수가 $1$뿐이고, $c = 14$이면 두 값은 $2759 = 31 \cdot 89$와 $37913 = 31 \cdot 1223$이어서 $31$이 실제로 나타납니다.
:::
