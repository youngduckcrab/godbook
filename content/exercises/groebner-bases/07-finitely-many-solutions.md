---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[표준 단항식 세기]
$F$가 체이고 $P = F[X, Y, Z]$이며
$$
\begin{aligned}
G &= (X^2,\ XY,\ Y^3,\ Z^2 - X), \\
I &= X^2P + XYP + Y^3P \\
&\quad + (Z^2 - X)P
\end{aligned}
$$
라 하자. 부정원의 차례가 $X, Y, Z$인 차수 사전식 순서를 쓴다.

1. $G$가 $I$의 그뢰브너 기저임을 보이고, $I$의 표준 단항식과 $\dim_F P/I$를 구하라.
2. $\mathbf{Z}(I)$를 구하고 그 원소의 개수를 $\dim_F P/I$와 비교하라.
3. $I$에 속하고 $Z$만 나타나는 $0$이 아닌 다항식을 하나 구하라.
4. $G$에서 $Z^2 - X$를 빼고 남은 세 다항식으로 생성한 아이디얼 $I_0$에 대하여, $P/I_0$은 $F$ 위에서 유한차원이 아님을 보여라.
:::

:::solution
**1.** 차수 사전식 순서에서 $X$의 전체 차수는 $Z^2$의 전체 차수보다 작으므로 $Z^2 - X$의 선두 지수는 $(0, 0, 2)$이다. 다른 세 항의 선두 지수는 $(2, 0, 0)$, $(1, 1, 0)$, $(0, 3, 0)$이다. $Z^2 - X$와 다른 항의 쌍은 선두 지수가 서로소이다. 나머지 세 쌍은 단항식의 쌍이므로 [[s-polynomial|S-다항식]]의 (6)의 (i)에 의해 S-다항식이 $0$이다. [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (3)에 의해 $G$는 $I$의 그뢰브너 기저이다.

[[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)에 의해 표준 단항식은 $X^2$, $XY$, $Y^3$, $Z^2$의 어느 것의 배수도 아닌 단항식이다. $Z$의 지수는 $0$이거나 $1$이고, $X$와 $Y$의 부분은 $1$, $X$, $Y$, $Y^2$ 가운데 하나이다. 표준 단항식은
$$
\begin{aligned}
&1,\ X,\ Y,\ Y^2, \\
&Z,\ XZ,\ YZ,\ Y^2Z
\end{aligned}
$$
여덟 개이고, 그 항목의 (3)에 의해 $\dim_F P/I = 8$이다.

**2.** $(x, y, z) \in \mathbf{Z}(I)$이면 $x^2 = 0$, $y^3 = 0$이므로 $x = y = 0$이고, $z^2 = x = 0$이므로 $z = 0$이다. $(0, 0, 0)$은 네 다항식의 공통 영점이므로 $\mathbf{Z}(I) = \{(0, 0, 0)\}$이다. 원소의 개수는 $1$이고 $8$보다 작다. [[number-of-zeros-bound|공통 영점의 개수와 몫환의 차원]]의 (5)의 부등식이 등호 없이 성립하는 경우이다.

**3.** $(Z^2 + X)(Z^2 - X) = Z^4 - X^2$이므로
$$
Z^4 = (Z^2 + X)(Z^2 - X) + X^2 \in I
$$
이다.

**4.** 세 단항식의 열 $(X^2, XY, Y^3)$은 [[buchberger-criterion|부흐베르거 판정]]의 (4)에 의해 $I_0$의 그뢰브너 기저이다. 선두 지수가 $(0, 0, m)$ 꼴인 항이 없으므로 [[finiteness-of-standard-monomials|표준 단항식이 유한 개일 조건]]의 (4)에 의해 $P/I_0$은 유한차원이 아니다. 실제로 모든 $Z^m$이 $I_0$의 표준 단항식이다.
:::

:::exercise[한 점에서 겹친 해와 근기]
$P = \mathbb{C}[X, Y]$이고
$$
I = (X^2 + Y - 1)P + (Y^2 - Y)P
$$
라 하자.

1. $\dim_{\mathbb{C}} P/I$와 $\mathbf{Z}(I)$를 구하라.
2. $(XY)^2 \in I$이지만 $XY \notin I$임을 보여라.
3. $\operatorname{rad} I = I + XYP$임을 보여라.
:::

:::solution
부정원의 차례가 $X, Y$인 차수 사전식 순서를 쓰고 $g_1 = X^2 + Y - 1$, $g_2 = Y^2 - Y$, $g_3 = XY$로 두자.

**1.** $g_1$과 $g_2$의 선두 지수는 $(2, 0)$과 $(0, 2)$이고 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $(g_1, g_2)$는 $I$의 그뢰브너 기저이다. [[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)와 (3)에 의해 표준 단항식은 $1$, $X$, $Y$, $XY$이고 $\dim_{\mathbb{C}} P/I = 4$이다.

$g_2(x, y) = 0$이면 $y = 0$이거나 $y = 1$이다. $y = 0$이면 $x^2 = 1$이므로 $x = 1$이거나 $x = -1$이고, $y = 1$이면 $x^2 = 0$이므로 $x = 0$이다. 따라서
$$
\mathbf{Z}(I) = \{(1, 0),\ (-1, 0),\ (0, 1)\}
$$
이고 원소는 $3$개이다.

**2.** $X^2Y^2 = Y^2g_1 - Y^3 + Y^2$이고 $-Y^3 + Y^2 = -Yg_2$이므로 $(XY)^2 = Y^2g_1 - Yg_2 \in I$이다. $XY$는 표준 단항식이므로 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (3)에 의해 $\operatorname{nf}_I(XY) = XY \ne 0$이고, 그 (4)에 의해 $XY \notin I$이다.

**3.** $J = I + XYP$라 하자. 2에 의해 $XY \in \operatorname{rad} I$이고 $\operatorname{rad} I$는 $I$를 품는 아이디얼이므로 $I \subseteq J \subseteq \operatorname{rad} I$이다. [[algebraic-set|대수적 집합]]의 (1)과 [[radical-of-an-ideal|아이디얼의 근기]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
\mathbf{Z}(\operatorname{rad} I) &\subseteq \mathbf{Z}(J) \subseteq \mathbf{Z}(I) \\
&= \mathbf{Z}(\operatorname{rad} I)
\end{aligned}
$$
이므로 $\mathbf{Z}(J) = \mathbf{Z}(I)$이고 원소는 $3$개이다.

$(g_1, g_2, g_3)$이 $J$의 그뢰브너 기저임을 보인다. $g_1$과 $g_2$의 선두 지수는 서로소이고, 나머지 두 쌍에서는
$$
\begin{aligned}
\operatorname{Spol}(g_1, g_3) &= Yg_1 - Xg_3 = g_2, \\
\operatorname{Spol}(g_2, g_3) &= Xg_2 - Yg_3 = -g_3
\end{aligned}
$$
이므로 나머지가 $0$이다. 선두 지수가 서로소인 쌍의 (3)에 의해 그뢰브너 기저이다. 표준 단항식은 $1$, $X$, $Y$이므로 $\dim_{\mathbb{C}} P/J = 3 = |\mathbf{Z}(J)|$이다.

[[finitely-many-zeros-over-complex-numbers|복소수 위에서 공통 영점이 유한 개일 조건]]의 (2)를 $J$에 쓰면 등호가 성립하므로 $J$는 근기 아이디얼이다. $I \subseteq J$이므로 근기의 (2)에 의해 $\operatorname{rad} I \subseteq \operatorname{rad} J = J$이다. 따라서 $\operatorname{rad} I = J$이다.
:::

:::exercise[체를 넓힐 때의 차원과 해의 개수]
$P = \mathbb{Q}[X, Y]$이고 $I = (X^2 - 2)P + (Y^3 - 1)P$라 하자.

1. $\dim_{\mathbb{Q}} P/I$를 구하라.
2. $X^2 - 2 = 0$, $Y^3 - 1 = 0$의 $\mathbb{Q}$ 안의 해, $\mathbb{R}$ 안의 해, $\mathbb{C}$ 안의 해는 각각 몇 개인가?
3. $I$는 근기 아이디얼이지만 $\mathbb{Q}^2$에서의 $\operatorname{Van}(\mathbf{Z}(I))$와는 다름을 보여라.
:::

:::solution
**1.** 사전식 순서를 쓰면 두 다항식의 선두 지수는 $(2, 0)$과 $(0, 3)$이고 서로소이다. [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 두 다항식은 $I$의 그뢰브너 기저를 이룬다. [[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)와 (3)에 의해 표준 단항식은 $0 \le i \le 1$, $0 \le j \le 2$인 $X^iY^j$이고 $\dim_{\mathbb{Q}} P/I = 6$이다.

**2.** *$\mathbb{Q}$ 안.* [[sqrt2-is-irrational|√2는 무리수이다]]에 의해 $x^2 = 2$인 유리수가 없으므로 해는 $0$개이다.

*$\mathbb{R}$ 안.* $x^2 = 2$인 실수는 $\sqrt{2}$와 $-\sqrt{2}$ 두 개이다. $y^3 - 1 = (y - 1)(y^2 + y + 1)$이고 $y^2 + y + 1 = \bigl(y + \frac{1}{2}\bigr)^2 + \frac{3}{4} > 0$이므로 $y = 1$이다. 해는 $2$개이다.

*$\mathbb{C}$ 안.* $\eta = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$, $\eta' = -\frac{1}{2} - \frac{\sqrt{3}}{2}i$로 두면 $\eta + \eta' = -1$이고 $\eta\eta' = \frac{1}{4} + \frac{3}{4} = 1$이므로
$$
\begin{aligned}
X^2 - 2 &= (X - \sqrt{2})(X + \sqrt{2}), \\
Y^3 - 1 &= (Y - 1)(Y - \eta)(Y - \eta')
\end{aligned}
$$
이다. $1$, $\eta$, $\eta'$은 서로 다르므로 해는 $2 \cdot 3 = 6$개이다.

**3.** $Q = \mathbb{C}[X, Y]$이고 $I^{\mathbb{C}}$를 [[groebner-basis-under-field-extension|체를 넓혀도 그뢰브너 기저는 그대로이다]]의 (3)의 아이디얼, 곧 $X^2 - 2$와 $Y^3 - 1$로 $Q$에서 생성한 아이디얼이라 하자. 2의 분해에 의해 $I^{\mathbb{C}}$는 [[ideals-containing-split-polynomials|일차식의 곱으로 나뉘는 다항식을 품는 아이디얼]]의 가정을 만족하고, 그 (2)에 의해 $\operatorname{rad} I^{\mathbb{C}} = I^{\mathbb{C}}$이다.

$f \in P$이고 $f^m \in I$인 정수 $m \ge 1$이 있다고 하자. $f$의 계수를 $\mathbb{C}$로 옮긴 다항식을 $f^\iota$라 하면, 계수 사상이 환 준동형이므로 $(f^\iota)^m = (f^m)^\iota \in I^{\mathbb{C}}$이고 $f^\iota \in I^{\mathbb{C}}$이다. 체를 넓혀도 그뢰브너 기저는 그대로이다의 (5)의 (i)에 의해 $f \in I$이다. 따라서 $\operatorname{rad} I = I$이다.

한편 2에 의해 $\mathbb{Q}^2$에서 $\mathbf{Z}(I) = \emptyset$이므로 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (1)에 의해 $\operatorname{Van}(\mathbf{Z}(I)) = P$이다. 1에 의해 $P/I$의 차원은 $0$이 아니므로 $I \ne P$이다.
:::

:::exercise[정해진 점에서 값을 맞추는 다항식]
$F$가 체이고 $n \ge 0$이며 $P = F[X_1, \dots, X_n]$이라 하자. $T$가 $F^n$의 유한 부분집합이고, 단항식 순서를 하나 정해 $\operatorname{Van}(T)$의 표준 단항식의 지수 전체의 집합을 $E$라 하자.

1. 함수 $u : T \to F$마다, $\operatorname{supp} f \subseteq E$이고 모든 $a \in T$에서 $f(a) = u(a)$인 $f \in P$가 정확히 하나 있음을 보여라.
2. $F = \mathbb{Q}$, $n = 2$이고
   $$
   T = \{(0, 0), (1, 0), (1, 1), (2, 1)\}
   $$
   이라 하자. 부정원의 차례가 $X, Y$인 차수 사전식 순서에 관하여
   $$
   \begin{aligned}
   g_1 &= (X - 1)(X - 2Y), \\
   g_2 &= Y^2 - Y
   \end{aligned}
   $$
   가 $\operatorname{Van}(T)$의 그뢰브너 기저를 이룸을 보여라.
3. 2의 $T$의 네 점에서 차례로 값이 $1$, $0$, $0$, $3$인, 1의 다항식 $f$를 구하라.
:::

:::solution
**1.** $V = \operatorname{Van}(T)$라 하자. [[number-of-zeros-bound|공통 영점의 개수와 몫환의 차원]]의 (2)에 의해 모든 $a \in T$에서 $f_0(a) = u(a)$인 $f_0 \in P$가 있다. $f = \operatorname{nf}_V(f_0)$이라 하면 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (2)에 의해 $\operatorname{supp} f \subseteq E$이고 $f_0 - f \in V$이므로 $T$의 모든 점에서 $f$와 $f_0$의 값이 같다.

$f'$도 두 조건을 만족하면 $T$의 모든 점에서 $f - f'$의 값이 $0$이므로 $f - f' \in V$이다. $f$와 $f'$의 받침은 $\operatorname{Lead}(V)$와 만나지 않으므로 표준꼴의 (3)과 (4)에 의해 $f = \operatorname{nf}_V(f) = \operatorname{nf}_V(f') = f'$이다.

**2.** $V = \operatorname{Van}(T)$라 하자. 네 점에서 $y$는 $0$이거나 $1$이므로 $g_2$의 값은 $0$이다. $(0, 0)$과 $(2, 1)$에서는 $x = 2y$이고 $(1, 0)$과 $(1, 1)$에서는 $x = 1$이므로 $g_1$의 값도 $0$이다. 따라서 $J = g_1P + g_2P$라 하면 $J \subseteq V$이다.

$g_1 = X^2 - 2XY - X + 2Y$의 선두 지수는 $(2, 0)$이고 $g_2$의 선두 지수는 $(0, 2)$이다. 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $(g_1, g_2)$는 $J$의 그뢰브너 기저이고, [[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)에 의해 $J$의 표준 단항식은 $1$, $X$, $Y$, $XY$ 네 개이다. 한편 공통 영점의 개수와 몫환의 차원의 (4)에 의해 $\dim_{\mathbb{Q}} P/V = |T| = 4$이므로 표준 단항식과 몫환의 기저의 (3)에 의해 $V$의 표준 단항식도 네 개이다. $J \subseteq V$이므로 $\operatorname{Lead}(J) \subseteq \operatorname{Lead}(V)$이고, $V$의 표준 단항식은 모두 $J$의 표준 단항식이다. 개수가 같으므로 두 집합이 같고 $\operatorname{Lead}(J) = \operatorname{Lead}(V)$이다. 표준꼴의 (8)에 의해 $J = V$이다.

**3.** 2에 의해 $f = c_0 + c_1X + c_2Y + c_3XY$ 꼴이다. 네 점에서의 값에서
$$
\begin{aligned}
c_0 &= 1, \\
c_0 + c_1 &= 0, \\
c_0 + c_1 + c_2 + c_3 &= 0, \\
c_0 + 2c_1 + c_2 + 2c_3 &= 3
\end{aligned}
$$
을 얻는다. 처음 두 식에서 $c_0 = 1$, $c_1 = -1$이고, 나머지 두 식은 $c_2 + c_3 = 0$, $c_2 + 2c_3 = 4$가 되어 $c_3 = 4$, $c_2 = -4$이다. 따라서
$$
f = 1 - X - 4Y + 4XY
$$
이다. 값은 차례로 $1$, $1 - 1 = 0$, $1 - 1 - 4 + 4 = 0$, $1 - 2 - 4 + 8 = 3$이다.
:::

:::exercise[유한체 위의 연립방정식]
$F$가 원소가 $q$개인 유한체이고 $n \ge 0$, $s \ge 0$이며 $P = F[X_1, \dots, X_n]$이라 하자. $f_1, \dots, f_s \in P$에 대하여
$$
\begin{aligned}
I = {} &f_1P + \cdots + f_sP \\
&+ (X_1^q - X_1)P + \cdots \\
&+ (X_n^q - X_n)P
\end{aligned}
$$
라 하자.

1. 한 변수의 다항식환 $F[X]$에서 $X^q - X = \prod_{c \in F}(X - c)$임을 보여라.
2. 연립방정식 $f_1 = 0, \dots, f_s = 0$의 $F^n$ 안의 해의 개수가 $\dim_F P/I$이고, 해가 없는 것은 정확히 $1 \in I$일 때임을 보여라.
3. $F = \mathbb{Z}_3$이고 $n = 2$, $s = 1$, $f_1 = X^2 + Y^2 + 1$이면 $I = (X^2 - 1)P + (Y^2 - 1)P$임을 보이고, 해의 개수를 구하라.
:::

:::solution
**1.** 두 다항식은 차수가 $q$인 모닉 다항식이므로($q \ge 2$) 차 $h$는 $0$이거나 차수가 $q$보다 작다. [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $F$의 모든 원소는 $X^q - X$의 근이고, 오른쪽의 근이기도 하므로 $h$의 근이다. $h \ne 0$이면 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 근이 $q$개보다 적어야 하므로 $h = 0$이다.

**2.** 1의 등식에서 $X$를 $X_k$로 바꾸면 $P$에서 $X_k^q - X_k = \prod_{c \in F}(X_k - c)$이다. 이것은 [[ideals-containing-split-polynomials|일차식의 곱으로 나뉘는 다항식을 품는 아이디얼]]에서 모든 $k$에 대하여 $A_k = F$로 둔 경우의 $p_k$이고, 이때 그 항목의 집합 $\mathbb{G}$는 $F^n$ 전체이다. 그 (5)에 의해 해 전체의 집합 $S$에 대하여 $\dim_F P/I = |S|$이고, $1 \in I$인 것은 정확히 $S = \emptyset$일 때이다.

**3.** $\mathbb{Z}_3$의 원소를 $0$, $1$, $-1$로 적는다. $0$이 아닌 원소의 제곱은 $1$이므로 $x^2 + y^2 + 1$의 값은 $x$와 $y$ 가운데 $0$이 아닌 것의 개수에 $1$을 더한 것이다. 이 값이 $\mathbb{Z}_3$에서 $0$인 것은 정확히 $x \ne 0$이고 $y \ne 0$일 때이다. 2의 $S$는 $\{1, -1\}^2$이고 해는 $4$개이다. $\mathbf{Z}(I) = S$이다.

$J = (X^2 - 1)P + (Y^2 - 1)P$라 하자. $\mathbf{Z}(J) = \{1, -1\}^2 = \mathbf{Z}(I)$이고
$$
\begin{aligned}
X^3 - X &= X(X^2 - 1), \\
Y^3 - Y &= Y(Y^2 - 1)
\end{aligned}
$$
이므로 $J$도 $X^3 - X$와 $Y^3 - Y$를 품는다. 일차식의 곱으로 나뉘는 다항식을 품는 아이디얼의 (4)에 의해, 두 다항식을 품는 아이디얼은 공통 영점의 집합으로 정해진다. 따라서 $I = J$이다. 표준 단항식 $1$, $X$, $Y$, $XY$의 개수 $4$는 해의 개수와 같다.
:::

:::exercise[아이디얼의 교집합과 합의 분배법칙]
$F$가 체이고 $n \ge 0$이며 $P = F[X_1, \dots, X_n]$이라 하자.

1. $k \in \{1, \dots, n\}$마다 $F$의 유한 부분집합 $A_k$가 정해져 있고 $p_k = \prod_{c \in A_k}(X_k - c)$라 하자. $I$, $J$, $L$이 $p_1, \dots, p_n$을 모두 품는 $P$의 아이디얼이면
   $$
   \begin{aligned}
   &I \cap (J + L) \\
   &\quad = (I \cap J) + (I \cap L)
   \end{aligned}
   $$
   임을 보여라.
2. $n = 2$일 때, 위의 등식이 성립하지 않는 $P$의 아이디얼 $I$, $J$, $L$을 들어라.
:::

:::solution
**1.** $p_1, \dots, p_n$은 $I$, $J$, $L$에 모두 속하므로 등식의 양쪽 아이디얼에도 모두 속한다. [[ideals-containing-split-polynomials|일차식의 곱으로 나뉘는 다항식을 품는 아이디얼]]의 (4)에 의해 이런 두 아이디얼은 공통 영점의 집합이 같으면 같다. [[algebraic-set|대수적 집합]]의 (5)를 거듭 쓰면
$$
\begin{aligned}
&\mathbf{Z}\bigl(I \cap (J + L)\bigr) \\
&\ = \mathbf{Z}(I) \cup \bigl(\mathbf{Z}(J) \cap \mathbf{Z}(L)\bigr), \\
&\mathbf{Z}\bigl((I \cap J) + (I \cap L)\bigr) \\
&\ = \bigl(\mathbf{Z}(I) \cup \mathbf{Z}(J)\bigr) \\
&\qquad \cap \bigl(\mathbf{Z}(I) \cup \mathbf{Z}(L)\bigr)
\end{aligned}
$$
이고, 집합의 합집합은 교집합에 분배되므로 두 집합은 같다.

**2.** $I = (X_1 + X_2)P$, $J = X_1P$, $L = X_2P$라 하자. $X_1 + X_2 \in J + L$이므로 $X_1 + X_2 \in I \cap (J + L)$이다.

$f \in I \cap J$이면 $f = (X_1 + X_2)g = X_1h$인 $g, h \in P$가 있다. $g$의 상수항을 $c$, $h$의 상수항을 $d$라 하면 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)에 의해 $f$의 1차 동차 부분은 $c(X_1 + X_2)$이고 $dX_1$이기도 하다. $X_2$의 계수를 비교하면 $c = 0$이므로 $f$의 1차 동차 부분은 $0$이다.

$X_1$과 $X_2$를 맞바꾸어 같은 논의를 하면 $I \cap L$의 원소의 1차 동차 부분도 $0$이다. 그러므로 $(I \cap J) + (I \cap L)$의 원소의 1차 동차 부분은 모두 $0$이고, $X_1 + X_2$는 이 아이디얼에 속하지 않는다.
:::
