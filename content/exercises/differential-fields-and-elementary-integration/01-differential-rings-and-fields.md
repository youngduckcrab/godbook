---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[두 부정원이 서로의 제곱으로 변하는 유리함수체]
$\mathbb{Q}$의 원소를 상수로 두고, $\mathbb{Q}$ 위의 $x$, $y$의 유리함수체 $\mathbb{Q}(x, y)$에
$$
x' = y^2, \qquad y' = x^2
$$
인 미분을 준다.

1. 이런 미분이 정확히 하나 있음을 확인하고, $c = y^3 - x^3$이 상수임을 보여라.
2. $u = \dfrac{x}{y}$에 대하여 $u' = \dfrac{c}{y^2}$이고 $(u')^3 = c\,(1 - u^3)^2$임을 보여라.
:::

:::solution
**1.** $\mathbb{Q}$에 영함수인 미분을 주면 미분체이다. [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (4)를 $n = 2$, $h_1 = y^2$, $h_2 = x^2$에 쓰면 그런 미분이 정확히 하나 있다. [[derivation-of-a-ring|환의 미분]]의 (1)과 (2)의 (i)에 의해
$$
\begin{aligned}
c' &= 3y^2y' - 3x^2x' \\
&= 3y^2x^2 - 3x^2y^2 = 0
\end{aligned}
$$
이다.

**2.** 환의 미분의 (2)의 (ii)에 의해
$$
\begin{aligned}
u' &= \frac{x'y - xy'}{y^2} \\
&= \frac{y^3 - x^3}{y^2} = \frac{c}{y^2}
\end{aligned}
$$
이다. 또 $1 - u^3 = \dfrac{y^3 - x^3}{y^3} = \dfrac{c}{y^3}$이므로
$$
c\,(1 - u^3)^2 = \frac{c^3}{y^6} = (u')^3
$$
이다.
:::

:::exercise[두 미분을 바꾸어 쓴 것의 차]
$R$이 단위원을 갖는 가환환이고 $D_1, D_2 : R \to R$이 $R$의 미분이라 하자. $a \in R$에서의 값이
$$
D(a) = D_1(D_2(a)) - D_2(D_1(a))
$$
인 함수 $D : R \to R$을 생각한다.

1. $D$가 $R$의 미분임을 보여라.
2. $R = \mathbb{Q}[X]$이고 $D_1(f) = f'$, $D_2(f) = X^2f'$이면 $D$는 어떤 미분인가? 여기서 $f'$은 형식적 도함수이다.
:::

:::solution
**1.** [[derivation-of-a-ring|환의 미분]]의 (1)에 의해 $D_1$과 $D_2$는 덧셈군의 준동형이다. 준동형의 합성과 차는 덧셈을 보존하므로 $D(a + b) = D(a) + D(b)$이다.

$a, b \in R$이라 하자. 곱의 법칙을 두 번 쓰면
$$
\begin{aligned}
&D_1(D_2(ab)) \\
&= D_1\bigl(a\,D_2(b) + b\,D_2(a)\bigr) \\
&= a\,D_1(D_2(b)) + D_2(b)D_1(a) \\
&\quad + b\,D_1(D_2(a)) + D_2(a)D_1(b)
\end{aligned}
$$
이다. $D_1$과 $D_2$를 바꾸면
$$
\begin{aligned}
&D_2(D_1(ab)) \\
&= a\,D_2(D_1(b)) + D_1(b)D_2(a) \\
&\quad + b\,D_2(D_1(a)) + D_1(a)D_2(b)
\end{aligned}
$$
이다. 두 식에서 $D_2(b)D_1(a) + D_2(a)D_1(b)$는 같으므로 빼면 지워지고, $D(ab) = a\,D(b) + b\,D(a)$가 남는다. 따라서 $D$는 미분이다.

**2.** 먼저 $D_1$과 $D_2$는 $\mathbb{Q}$의 원소를 $0$으로, $X$를 각각 $1$과 $X^2$으로 보내는 미분이다(환의 미분의 (5)의 (ii)). $f \in \mathbb{Q}[X]$이면 [[formal-derivative|형식적 도함수]]의 (3)에 의해
$$
\begin{aligned}
D_1(D_2(f)) &= (X^2f')' \\
&= 2Xf' + X^2f'', \\
D_2(D_1(f)) &= X^2f''
\end{aligned}
$$
이다. 따라서 $D(f) = 2Xf'$이고, $D$는 상수 다항식을 $0$으로, $X$를 $2X$로 보내는 미분이다. 두 번 미분한 항 $X^2f''$이 지워져서 다시 미분이 되었다.
:::

:::exercise[이차방정식의 근을 미분하기]
$K$가 표수가 $0$인 미분체이고 $z \in K$가 $z' = 1$을 만족한다고 하자. $L$이 $K$의 미분 확대체이고 $\alpha \in L$이
$$
\alpha^2 + z\alpha + 1 = 0
$$
을 만족한다고 하자.

1. $\alpha \ne 0$, $z^2 \ne 4$이고 $(2\alpha + z)^2 = z^2 - 4$임을 보여라.
2. $\alpha'$을 $p + q\alpha$($p$, $q$는 $z$의 유리식)의 꼴로 나타내라.
3. $\Bigl(\dfrac{\alpha'}{\alpha}\Bigr)^2 = \dfrac{1}{z^2 - 4}$임을 보여라.
:::

:::solution
**1.** $\alpha = 0$이면 등식의 왼쪽이 $1$이므로 $\alpha \ne 0$이다. $z^2 = 4$이면 $(z - 2)(z + 2) = 0$이므로 $z = 2$이거나 $z = -2$이다. [[differential-constants|미분 상수]]의 (1)의 (i)에 의해 $2$와 $-2$는 상수이므로 $z' = 0$이 되어 $z' = 1$에 어긋난다. 또 $\alpha^2 + z\alpha = -1$이므로
$$
\begin{aligned}
(2\alpha + z)^2 &= 4(\alpha^2 + z\alpha) + z^2 \\
&= z^2 - 4
\end{aligned}
$$
이다. 특히 $2\alpha + z \ne 0$이다.

**2.** 등식의 양변을 미분하면 [[derivation-of-a-ring|환의 미분]]의 (1), (2)의 (i)과 곱의 법칙에 의해
$$
2\alpha\alpha' + \alpha + z\alpha' = 0
$$
이고, $2\alpha + z \ne 0$이므로
$$
\alpha' = -\frac{\alpha}{2\alpha + z} = -\frac{\alpha(2\alpha + z)}{z^2 - 4}
$$
이다. 마지막 등식은 1에 의한다. $\alpha^2 = -z\alpha - 1$을 넣으면 $\alpha(2\alpha + z) = 2\alpha^2 + z\alpha = -z\alpha - 2$이므로
$$
\alpha' = \frac{2}{z^2 - 4} + \frac{z}{z^2 - 4}\,\alpha
$$
이다.

**3.** 2의 첫 등식에서 $\dfrac{\alpha'}{\alpha} = -\dfrac{1}{2\alpha + z}$이다. 제곱하고 1을 쓰면 $\dfrac{1}{z^2 - 4}$이다.
:::

:::exercise[상수가 같은 미분 확대체에서의 해]
$k$가 표수가 $0$인 체이고, $k(z)$에 $k$의 원소가 상수이고 $z' = 1$인 미분을 준다. $L$이 $k(z)$의 미분 확대체이고 $\operatorname{Const}(L) = k$라 하자($L = k(z)$여도 된다).

1. $z^2y'' = 2y$인 $y \in L$을 모두 구하라.
2. $z^2y'' - 2y = z$인 $y \in L$을 모두 구하라.
:::

:::solution
**1.** $y_1 = z^2$이면 $y_1'' = 2$이므로 $z^2y_1'' = 2y_1$이다. $y_2 = z^{-1}$이면 [[derivation-of-a-ring|환의 미분]]의 (2)의 (ii)에 의해 $y_2' = -z^{-2}$, $y_2'' = 2z^{-3}$이므로 $z^2y_2'' = 2y_2$이다. 곧 둘 다 $y'' - \dfrac{2}{z^2}y = 0$의 해이다. [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (6)에 의해
$$
\begin{aligned}
&\operatorname{Wr}(y_1, y_2) \\
&= z^2 \cdot (-z^{-2}) - 2z \cdot z^{-1} = -3
\end{aligned}
$$
이고, 표수가 $0$이므로 $-3 \ne 0$이다. 같은 항목의 (5)의 (ii)를 미분체 $L$, $n = 2$, $a_1 = 0$, $a_0 = -\dfrac{2}{z^2}$에 쓰면 $y_1, y_2$는 해 전체가 이루는 $\operatorname{Const}(L) = k$ 위의 벡터공간의 기저이다. 따라서 해는 정확히
$$
y = c_1z^2 + \frac{c_2}{z} \qquad (c_1, c_2 \in k)
$$
이다. $L$을 아무리 크게 잡아도 상수가 늘지 않으면 새 해는 생기지 않는다.

**2.** $y_0 = -\dfrac{z}{2}$이면 $y_0'' = 0$이므로 $z^2y_0'' - 2y_0 = z$이다. $y \in L$이 2의 등식을 만족하는 것은 정확히 $w = y - y_0$이 $z^2w'' - 2w = 0$을 만족할 때이다. 따라서 1에 의해 해는 정확히
$$
y = -\frac{z}{2} + c_1z^2 + \frac{c_2}{z} \quad (c_1, c_2 \in k)
$$
이다.
:::

:::exercise[기약 다항식이 만드는 미분 아이디얼]
$k$가 표수가 $0$인 체이고 $g \in k[X]$라 하자. $k[X]$에, $k$의 원소를 $0$으로, $X$를 $g$로 보내는 미분 $\delta$를 준다. $p \in k[X]$가 모닉 기약 다항식일 때 아이디얼 $pk[X]$를 생각한다.

1. $pk[X]$가 미분 아이디얼인 것은 정확히 $p \mid g$일 때임을 보여라.
2. $g = X^2 - X$일 때 미분 아이디얼인 $pk[X]$를 모두 구하라. $g = 1$일 때와 $g = 0$일 때는 어떠한가?
:::

:::solution
**1.** [[derivation-of-a-ring|환의 미분]]의 (5)의 (ii)에 의해 그런 미분 $\delta$가 정확히 하나 있고 $\delta(p) = g\,p'$이다. $p'$은 형식적 도함수이다.

$pk[X]$가 미분 아이디얼이면 $p \in pk[X]$이므로 $\delta(p) \in pk[X]$이다. 거꾸로 $\delta(p) \in pk[X]$이면 [[differential-homomorphism|미분체의 준동형]]의 (4)의 (ii)에 의해 $pk[X]$는 미분 아이디얼이다. 따라서 $pk[X]$가 미분 아이디얼인 것은 정확히 $p \mid g\,p'$일 때이다.

$p \mid g$이면 $p \mid g\,p'$이다. 거꾸로 $p \mid g\,p'$이라 하자. $p$의 차수는 $1$ 이상이므로 [[formal-derivative|형식적 도함수]]의 (5)에 의해 $p' \ne 0$이고 $\deg p' = \deg p - 1$이다. 차수가 더 작고 $0$이 아니므로 $p \nmid p'$이다. $p$를 나누는 모닉 다항식은 $p$가 기약이므로 $1$과 $p$뿐이고, $p$는 $p'$을 나누지 않으므로 $p$와 $p'$을 함께 나누는 모닉 다항식은 $1$뿐이다. 곧 $p$와 $p'$은 서로소이다. [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (4)의 (i)에 의해 $p \mid g$이다.

**2.** $g = X^2 - X = X(X - 1)$이라 하자. $p \mid X(X - 1)$이고 $p \nmid X$이면, 모닉 기약인 $p$와 $X$는 서로 다른 모닉 기약 다항식이어서 서로소이므로 $p \mid X - 1$이다. 모닉 기약 다항식이 모닉 기약 다항식을 나누면 둘은 같으므로([[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)) $p = X$이거나 $p = X - 1$이다. 둘 다 $g$를 나누므로 1에 의해 미분 아이디얼인 것은 $Xk[X]$와 $(X - 1)k[X]$ 둘뿐이다.

$g = 1$이면 차수가 $1$ 이상인 $p$는 $1$을 나누지 않으므로 하나도 없다. $g = 0$이면 모든 $p$가 $0$을 나누므로 모두 미분 아이디얼이다. 이때 $\delta$는 영함수이다.
:::

:::exercise[로그 미분이 서로 다른 상수인 원소들]
$K$가 미분체이고 $C = \operatorname{Const}(K)$라 하자. $n$이 자연수이고 $y_1, \dots, y_n \in K$는 $0$이 아니며, 서로 다른 $c_1, \dots, c_n \in C$가 있어 모든 $k$에서 $y_k' = c_ky_k$라 하자.

1. $y_1, \dots, y_n$이 $C$ 위에서 일차독립임을 보여라.
2. $K$의 표수가 $0$이고 $y \in K$가 $y \ne 0$, $y' = y$를 만족하면 $y$는 $C$ 위에서 초월적임을 보여라.
:::

:::solution
**1.** $j \ge 0$이면 $y_k^{(j)} = c_k^{\,j}y_k$이다. $j = 0$이면 $c_k^{\,0} = 1$이므로 성립하고, $j$에서 성립하면 $c_k^{\,j}$이 상수이므로 [[differential-constants|미분 상수]]의 (1)의 (ii)에 의해 $y_k^{(j+1)} = c_k^{\,j}y_k' = c_k^{\,j+1}y_k$이다.

따라서 $\operatorname{Wr}(y_1, \dots, y_n)$은 $(j, k)$ 성분이 $y_kc_k^{\,j-1}$인 $n \times n$ 행렬의 행렬식이다. $c_1, \dots, c_n$이 서로 다르고 $y_1, \dots, y_n$이 모두 $0$이 아니므로 [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (4)에 의해 이 행렬은 가역이고, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 행렬식은 $0$이 아니다. [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (5)의 (i)에 의해 $y_1, \dots, y_n$은 $C$ 위에서 일차종속이 아니다.

**2.** $m \ge 0$이 정수라 하자. $0 \le j \le m$에서 [[derivation-of-a-ring|환의 미분]]의 (1)과 (2)의 (i)에 의해 $(y^j)' = j \cdot y^j$이다($j = 0$이면 $1' = 0$이다). 표수가 $0$이므로 $0 \cdot 1, 1 \cdot 1, \dots, m \cdot 1$은 서로 다르고, 미분 상수의 (1)의 (i)에 의해 모두 상수이다. $y^j \ne 0$이므로 1에 의해 $1, y, \dots, y^m$은 $C$ 위에서 일차독립이다.

$y$가 $C$ 위에서 대수적이면 $f(y) = 0$인 $0$이 아닌 $f \in C[X]$가 있다. $m = \deg f$로 두면 $f$의 계수는 모두 $0$은 아니면서 $1, y, \dots, y^m$의 일차결합을 $0$으로 만들므로 방금 보인 것에 어긋난다. 따라서 $y$는 초월적이다.
:::

:::exercise[정역이 아니면 론스키안이 0 이어도 독립일 수 있다]
$P = \mathbb{Q}[X, Y]$에 $\mathbb{Q}$의 원소가 상수이고 $X' = X$, $Y' = Y$인 미분을 주고, $I = XYP$, $R = P/I$로 둔다. $X$, $Y$의 $R$에서의 상을 $x$, $y$라 한다.

1. $R$이 $x' = x$, $y' = y$인 미분환이 됨을 보이고, $\operatorname{Const}(R)$이 $\mathbb{Q}$의 원소의 상 전체임을 보여라.
2. $xy' - x'y = 0$이지만, $ax + by = 0$인 유리수 $a$, $b$는 $a = b = 0$뿐임을 보여라. [[wronskian-over-a-differential-field|미분체의 론스키안]]의 (5)의 (i)에 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** 미분은 [[derivation-of-a-ring|환의 미분]]의 (5)의 (ii)로 정한다. $(XY)' = X'Y + XY' = 2XY \in I$이므로 [[differential-homomorphism|미분체의 준동형]]의 (4)의 (ii)에 의해 $I$는 미분 아이디얼이다. $I$의 원소를 단항식의 합으로 쓰면 나타나는 단항식은 모두 $X$와 $Y$로 나누어떨어지므로 $1 \notin I$이다. 따라서 같은 항목의 (3)의 (i)에 의해 $R$은 $x' = x$, $y' = y$인 미분환이다.

$P$의 원소의 항 가운데 $X$와 $Y$로 모두 나누어떨어지는 것은 $I$에 속한다. 그래서 $R$의 모든 원소는
$$
r = a_0 + \sum_{i=1}^{N} a_ix^i + \sum_{j=1}^{N} b_jy^j
$$
($N \ge 1$, $a_i, b_j \in \mathbb{Q}$)로 쓰인다. $r = 0$이면 다항식 $a_0 + \sum a_iX^i + \sum b_jY^j$이 $I$에 속하는데, $I$의 원소에는 $X$와 $Y$로 모두 나누어떨어지는 단항식만 나타나므로 모든 계수가 $0$이다. 이것을 (*)라 하자. 이제
$$
r' = \sum_{i=1}^{N} ia_ix^i + \sum_{j=1}^{N} jb_jy^j
$$
이므로, $r' = 0$이면 (*)에 의해 모든 $i, j \ge 1$에서 $ia_i = 0$, $jb_j = 0$이고 $a_i = b_j = 0$이다. 곧 $r = a_0$이다. 거꾸로 유리수의 상은 상수이다.

**2.** $xy' - x'y = xy - xy = 0$이다. $ax + by = 0$이면 (*)에 의해 $a = b = 0$이다. 곧 $x$, $y$는 상수를 계수로 하여 일차독립이다.

론스키안이 $0$이면 일차종속이라는 것은 미분체에 대한 진술이다. $R$에서는 $x \ne 0$, $y \ne 0$이지만 $xy = 0$이므로 $R$은 정역이 아니고, 체가 아니다. 체에서는 $y_1 \ne 0$일 때 $\Bigl(\dfrac{y_2}{y_1}\Bigr)' = \dfrac{y_1y_2' - y_1'y_2}{y_1^2}$로 상수 $\dfrac{y_2}{y_1}$을 얻지만, 여기서는 $x$로 나눌 수 없다.
:::
