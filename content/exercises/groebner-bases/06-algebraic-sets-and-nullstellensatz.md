---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[두 좌표축에서 0 인 다항식]
$F$가 체이고 $P = F[X, Y]$라 하자. $W = \mathbf{Z}(XY) \subseteq F^2$이라 하자.

1. $F$가 무한집합이면 $\operatorname{Van}(W) = XYP$임을 보여라.
2. $F = \mathbb{Z}_2$이면 $\operatorname{Van}(W) \ne XYP$임을 보여라.
:::

:::solution
$F$는 정역이므로 $xy = 0$인 것은 정확히 $x = 0$이거나 $y = 0$일 때이다. 곧 $W = \{(x, 0) : x \in F\} \cup \{(0, y) : y \in F\}$이다.

**1.** $XY$는 $W$의 모든 점에서 $0$이고 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (1)에 의해 $\operatorname{Van}(W)$는 아이디얼이므로 $XYP \subseteq \operatorname{Van}(W)$이다.

거꾸로 $f \in \operatorname{Van}(W)$라 하자. $h = f(X_1, 0) \in F[X_1]$이라 하면 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)에 의해 모든 $x \in F$에서 $h(x) = f(x, 0) = 0$이다. $F$가 무한 정역이므로 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $h = 0$이다. $h$에서 $X_1^i$의 계수는 $\operatorname{coef}_{(i, 0)}(f)$이므로 모든 $i \ge 0$에서 $\operatorname{coef}_{(i, 0)}(f) = 0$이다. $f(0, X_1)$을 같은 방법으로 보면 모든 $j \ge 0$에서 $\operatorname{coef}_{(0, j)}(f) = 0$이다. 그러므로 $\beta \in \operatorname{supp} f$이면 $\beta_1 \ge 1$이고 $\beta_2 \ge 1$이다. [[upward-closed-sets-of-exponents|위로 닫힌 지수 집합과 단항식 아이디얼]]의 (5)에 의해 $f \in XYP$이다.

**2.** $\mathbb{Z}_2$의 모든 원소 $x$에서 $x^2 = x$이므로 $f = X^2 - X$는 모든 점에서 $0$이고 $f \in \operatorname{Van}(W)$이다. $f$에는 지수 $(1, 0)$이 나타나고 $(1, 1) \le (1, 0)$이 아니므로 위로 닫힌 지수 집합과 단항식 아이디얼의 (5)에 의해 $f \notin XYP$이다.
:::

:::exercise[실수에서 여러 방정식을 하나로 합치기]
$n$과 $s$가 $0$ 이상인 정수라 하자.

1. $f_1, \dots, f_s \in \mathbb{R}[X_1, \dots, X_n]$이고 $h = f_1^2 + \cdots + f_s^2$이면 $\mathbf{Z}(h) = \mathbf{Z}(f_1, \dots, f_s)$임을 보여라.
2. $\mathbb{R}^n$의 모든 대수적 집합은 다항식 하나의 영점의 집합임을 보여라.
3. $\mathbb{C}[X, Y]$에서는 1의 등식이 성립하지 않는 $f_1$, $f_2$가 있음을 보여라.
:::

:::solution
**1.** $a \in \mathbb{R}^n$이라 하자. [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)에 의해 $h(a) = f_1(a)^2 + \cdots + f_s(a)^2$이다. 모든 $j$에서 $f_j(a) = 0$이면 $h(a) = 0$이다. 거꾸로 $f_i(a) \ne 0$인 $i$가 있다고 하자. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)에 의해 모든 $j$에서 $f_j(a)^2 \ge 0$이고 $f_i(a)^2 > 0$이므로, 그 (2)를 거듭 쓰면 $h(a) \ge f_i(a)^2 > 0$이다. 따라서 $h(a) = 0$인 것은 정확히 모든 $j$에서 $f_j(a) = 0$일 때이다. $s = 0$이면 $h$는 빈 합 $0$이고 양쪽이 모두 $\mathbb{R}^n$이다.

**2.** [[algebraic-set|대수적 집합]]의 (3)에 의해 대수적 집합 $W$는 어떤 유한 열 $f_1, \dots, f_s$의 $\mathbf{Z}(f_1, \dots, f_s)$이다. 1에 의해 $W = \mathbf{Z}(h)$이다.

**3.** $f_1 = X$, $f_2 = Y$라 하자. $\mathbf{Z}(X, Y) = \{(0, 0)\}$이지만 $h = X^2 + Y^2$이고 $h(i, 1) = -1 + 1 = 0$이므로 $(i, 1) \in \mathbf{Z}(h)$이다. $\mathbb{C}$에서는 $0$이 아닌 수의 제곱의 합이 $0$일 수 있어, 1의 풀이에서 쓴 부등식이 없다.
:::

:::exercise[합의 근기]
$R$이 단위원을 갖는 가환환이고 $I$, $J$가 $R$의 아이디얼이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{rad}(I + J) \\
   &\quad = \operatorname{rad}(\operatorname{rad} I + \operatorname{rad} J)
   \end{aligned}
   $$
2. $F$가 체이고 $P = F[X, Y]$일 때 $X^3P + (Y - X^2)^2P$의 근기를 구하라.
:::

:::solution
**1.** [[radical-of-an-ideal|아이디얼의 근기]]의 (1)에 의해 $I \subseteq \operatorname{rad} I$이고 $J \subseteq \operatorname{rad} J$이므로 $I + J \subseteq \operatorname{rad} I + \operatorname{rad} J$이다. 그 (2)에 의해 왼쪽은 오른쪽에 포함된다.

거꾸로 $I \subseteq I + J$이므로 (2)에 의해 $\operatorname{rad} I \subseteq \operatorname{rad}(I + J)$이고, 마찬가지로 $\operatorname{rad} J \subseteq \operatorname{rad}(I + J)$이다. $\operatorname{rad}(I + J)$는 아이디얼이므로 $\operatorname{rad} I + \operatorname{rad} J \subseteq \operatorname{rad}(I + J)$이다. 다시 (2)를 쓰면
$$
\begin{aligned}
&\operatorname{rad}(\operatorname{rad} I + \operatorname{rad} J) \\
&\quad \subseteq \operatorname{rad}(\operatorname{rad}(I + J)) \\
&\quad = \operatorname{rad}(I + J)
\end{aligned}
$$
이다.

**2.** 근기의 (3)과 [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해, $g \in P$와 정수 $m \ge 1$에 대하여 $g^mP$는 $gP$를 $m$번 곱한 것이므로 $\operatorname{rad}(g^mP) = \operatorname{rad}(gP)$이다. 그러므로 1을 두 번 쓰면
$$
\begin{aligned}
&\operatorname{rad}\bigl(X^3P + (Y - X^2)^2P\bigr) \\
&\ = \operatorname{rad}\bigl(\operatorname{rad}(XP) \\
&\qquad\quad + \operatorname{rad}((Y - X^2)P)\bigr) \\
&\ = \operatorname{rad}\bigl(XP + (Y - X^2)P\bigr)
\end{aligned}
$$
이다. $Y = (Y - X^2) + X \cdot X$이고 $Y - X^2 = Y - X \cdot X$이므로 $XP + (Y - X^2)P = XP + YP$이다. [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (4)에 의해 이것은 $\operatorname{Van}(\{(0, 0)\})$이고, 근기의 (5)의 (i)에 의해 근기 아이디얼이다. 따라서 구하는 근기는 $XP + YP$이다.
:::

:::exercise[근기에 속한다는 증거와 가장 작은 지수]
$F$가 체이고 $P = F[X, Y]$이며 $I = (X^2 - Y)P + XYP$라 하자.

1. $X^3 = (X^2 - Y)u_1 + XY\,u_2$인 $u_1, u_2 \in P$를 구하라.
2. $Q = F[X, Y, Z]$에서 $1$을 $X^2 - Y$, $XY$, $1 - ZX$의 배수의 합으로 써라.
3. $X^m \in I$인 가장 작은 정수 $m \ge 1$을 구하라.
4. $X + 1 \notin \operatorname{rad} I$임을 보여라.
:::

:::solution
**1.** $X^3 = X(X^2 - Y) + XY$이므로 $u_1 = X$, $u_2 = 1$이다.

**2.** [[radical-membership|근기에 속하는지 판정하기]]의 (4)의 (ii)를 $f = X$, $m = 3$에 쓰면
$$
\begin{aligned}
1 = {} &(X^2 - Y) \cdot Z^3X \\
&+ XY \cdot Z^3 \\
&+ (1 - ZX)(1 + ZX + Z^2X^2)
\end{aligned}
$$
이다. 실제로 첫 두 항의 합은 $Z^3X^3$이고 셋째 항은 $1 - Z^3X^3$이다.

**3.** 1에 의해 $X^3 \in I$이다. $X^2 \notin I$임을 보인다. 차수 사전식 순서를 쓰고 $g_1 = X^2 - Y$, $g_2 = XY$, $g_3 = Y^2$으로 두자. $Y^2 = X \cdot XY - Y(X^2 - Y)$이므로 $g_3 \in I$이고 $I = g_1P + g_2P + g_3P$이다. 선두 지수는 차례로 $(2, 0)$, $(1, 1)$, $(0, 2)$이다. 쌍 $(1, 3)$은 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (3)에 의해 볼 필요가 없고, 나머지 두 쌍에서는
$$
\begin{aligned}
\operatorname{Spol}(g_1, g_2) &= Yg_1 - Xg_2 = -g_3, \\
\operatorname{Spol}(g_2, g_3) &= Yg_2 - Xg_3 = 0
\end{aligned}
$$
이므로 나머지가 모두 $0$이다. 같은 (3)에 의해 $(g_1, g_2, g_3)$은 $I$의 그뢰브너 기저이다. $X^2$을 나눈 나머지는 $Y \ne 0$이므로 [[groebner-basis|그뢰브너 기저]]의 (3)에 의해 $X^2 \notin I$이다. $X \in I$이면 $X^2 \in I$이므로 $X \notin I$이다. 가장 작은 지수는 $3$이다.

**4.** $(0, 0)$은 $X^2 - Y$와 $XY$의 공통 영점이므로 $(0, 0) \in \mathbf{Z}(I)$이다. 이 점에서 $X + 1$의 값은 $1 \ne 0$이므로 $X + 1 \notin \operatorname{Van}(\mathbf{Z}(I))$이다. [[radical-of-an-ideal|아이디얼의 근기]]의 (5)의 (ii)에 의해 $\operatorname{rad} I \subseteq \operatorname{Van}(\mathbf{Z}(I))$이므로 $X + 1 \notin \operatorname{rad} I$이다.
:::

:::exercise[만나지 않는 두 대수적 집합 가르기]
$n \ge 0$이고 $P = \mathbb{C}[X_1, \dots, X_n]$이며 $I$, $J$가 $P$의 아이디얼이라 하자.

1. $\mathbf{Z}(I) \cap \mathbf{Z}(J) = \emptyset$인 것은 정확히 $I + J = P$일 때임을 보여라.
2. $\mathbf{Z}(I) \cap \mathbf{Z}(J) = \emptyset$이면, $\mathbf{Z}(I)$의 모든 점에서 값이 $0$이고 $\mathbf{Z}(J)$의 모든 점에서 값이 $1$인 $f \in P$가 있음을 보여라.
3. $P' = \mathbb{R}[X, Y]$, $I' = (Y - X^2)P'$, $J' = (Y + 1)P'$이면 $\mathbb{R}^2$에서 $\mathbf{Z}(I') \cap \mathbf{Z}(J') = \emptyset$이지만 $I' + J' \ne P'$임을 보여라.
:::

:::solution
**1.** [[algebraic-set|대수적 집합]]의 (5)에 의해 $\mathbf{Z}(I) \cap \mathbf{Z}(J) = \mathbf{Z}(I + J)$이다. [[weak-nullstellensatz|힐베르트 영점정리의 약한 꼴]]의 (2)에 의해 이것이 공집합인 것은 정확히 $I + J = P$일 때이다.

**2.** 1에 의해 $1 \in I + J$이므로 $1 = f + g$인 $f \in I$와 $g \in J$가 있다. $a \in \mathbf{Z}(I)$이면 $f(a) = 0$이다. $a \in \mathbf{Z}(J)$이면 $g(a) = 0$이므로 $f(a) = 1 - g(a) = 1$이다.

**3.** $(x, y)$가 두 집합에 모두 속하면 $y = x^2$이고 $y = -1$이므로 $x^2 = -1$이다. 이런 실수 $x$는 없다.

$\iota : \mathbb{R} \to \mathbb{C}$를 [[complex-field|복소수체]]의 준동형이라 하자. [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)에 의해 $h$에 $h^\iota(i, -1)$을 대응시키는 함수 $P' \to \mathbb{C}$는 $1$을 $1$로 보내는 환 준동형이다. $Y - X^2$의 상은 $-1 - i^2 = 0$이고 $Y + 1$의 상은 $0$이므로, $I' + J'$의 모든 원소의 상은 $0$이다. 그런데 $1$의 상은 $1$이므로 $1 \notin I' + J'$이다.
:::

:::exercise[대수적 집합의 그림자]
$n \ge 1$이고 $P = \mathbb{C}[X_1, \dots, X_n]$, $B = \mathbb{C}[X_1, \dots, X_{n-1}]$이며 $I$가 $P$의 아이디얼이라 하자. $I_B$를, $I$의 원소 가운데 $X_n$이 나타나지 않는 것을 $B$로 옮긴 것 전체의 집합이라 하고
$$
\begin{aligned}
D = \{&a \in \mathbb{C}^{n-1} : \text{어떤 } t \in \mathbb{C}\text{에서} \\
&(a_1, \dots, a_{n-1}, t) \in \mathbf{Z}(I)\}
\end{aligned}
$$
라 하자.

1. $I$가 $X_n$에 대하여 모닉인 다항식을 품으면 $D = \mathbf{Z}(I_B)$임을 보여라. 곧 이때 $D$는 $\mathbb{C}^{n-1}$의 대수적 집합이다.
2. $n = 2$이고 $I = (X_1X_2 - 1)P$이면 $D$는 대수적 집합이 아님을 보여라.
:::

:::solution
**1.** $I_B$는 [[extension-of-zeros-over-monic-polynomial|모닉 다항식이 있을 때 영점의 연장]]의 것과 같고, 그 (1)에 의해 $B$의 아이디얼이다. $a \in D$이면 그 (2)에 의해 $a \in \mathbf{Z}(I_B)$이다.

거꾸로 $a \in \mathbf{Z}(I_B)$라 하자. 그 (3)에 의해 $I_a = \{f(a, \cdot) : f \in I\}$는 $\mathbb{C}[X]$의 진아이디얼이다. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 환 동형사상 $\mathbb{C}[X] \to \mathbb{C}[X_1]$에 의한 $I_a$의 상은 $\mathbb{C}[X_1]$의 진아이디얼이다. 부정원이 하나인 경우의 [[weak-nullstellensatz|힐베르트 영점정리의 약한 꼴]]의 (1)에 의해 이 상의 공통 영점 $(t) \in \mathbb{C}^1$이 있다. 그 동형사상은 $t$에서의 값을 바꾸지 않으므로(같은 (4)의 (i)) 모든 $h \in I_a$에서 $h(t) = 0$이다. 영점의 연장의 (2)에 의해 $(a_1, \dots, a_{n-1}, t) \in \mathbf{Z}(I)$이고 $a \in D$이다.

**2.** $x \in \mathbb{C}$에 대하여 $xt = 1$인 $t$가 있는 것은 정확히 $x \ne 0$일 때이다. 따라서 $D = \mathbb{C}^1 - \{(0)\}$이다. 이것은 $\mathbb{C}^1$ 전체도 아니고 유한집합도 아니므로 [[algebraic-set|대수적 집합]]의 (6)의 (ii)에 의해 대수적 집합이 아니다. 1에 의해 이 $I$는 $X_2$에 대하여 모닉인 다항식을 품지 않는다.
:::

:::exercise[기약다항식과 영점의 포함]
$n \ge 1$이고 $P = \mathbb{C}[X_1, \dots, X_n]$이라 하자.

1. $g$가 $P$의 기약원이고 $f \in P$이며 $\mathbf{Z}(g) \subseteq \mathbf{Z}(f)$이면 $g \mid f$임을 보여라.
2. $g_1$과 $g_2$가 $P$의 기약원이고 $\mathbf{Z}(g_1) = \mathbf{Z}(g_2)$이면 $g_2 = cg_1$인 $0$이 아닌 복소수 $c$가 있음을 보여라.
3. $P' = \mathbb{R}[X, Y]$에서 $g = X^2 + XY + Y^2$은 기약원이고 $\mathbb{R}^2$에서 $\mathbf{Z}(g) \subseteq \mathbf{Z}(X)$이지만 $g \nmid X$임을 보여라.
:::

:::solution
**1.** $g$의 모든 영점에서 $f$의 값이 $0$이므로 [[strong-nullstellensatz|힐베르트 영점정리의 강한 꼴]]의 (2)에 의해 $f^m = gh$인 정수 $m \ge 1$과 $h \in P$가 있다. [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)에 의해 $P$는 유일 인수분해 정역이고, [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $g$는 소원이다. $g \mid f^m$이므로, 소원의 정의를 $m - 1$번 쓰면 $g \mid f$이다.

**2.** 1에 의해 $g_1 \mid g_2$이고 $g_2 \mid g_1$이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 두 원소는 연관원이고, $P$의 가역원은 $0$이 아닌 상수 다항식이므로(물려받는 성질의 (1)) $g_2 = cg_1$인 $c \ne 0$이 있다.

**3.** 실수 $x$, $y$에 대하여
$$
g(x, y) = \Bigl(x + \frac{y}{2}\Bigr)^2 + \frac{3}{4}y^2
$$
이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)에 의해 이 값이 $0$이면 $y = 0$이고 $x = 0$이다. 따라서 $\mathbf{Z}(g) = \{(0, 0)\}$이고 이 점에서 $X$의 값은 $0$이다.

*$g$는 기약원이다.* $g$는 $0$이 아니고 상수도 아니다. $g = bc$이고 $b$, $c$가 모두 가역원이 아니라고 하자. [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)에 의해 $b$와 $c$의 전체 차수는 $1$ 이상이고 합이 $2$이므로 둘 다 $1$이다. 같은 (3)의 (iii)에 의해 두 1차 동차 부분의 곱은 $g$의 2차 동차 부분 $g$이다. $b$의 1차 동차 부분을 $uX + vY$로 쓰면 $u$와 $v$ 가운데 $0$이 아닌 것이 있고, 이 다항식의 $(v, -u)$에서의 값은 $0$이다. 그러면 $g(v, -u) = 0$이고 $(v, -u) \ne (0, 0)$이 되어 $\mathbf{Z}(g) = \{(0, 0)\}$에 모순이다.

*나누지 못한다.* $g$의 전체 차수는 $2$이므로 같은 (3)의 (iii)에 의해 $g$의 $0$이 아닌 배수의 전체 차수는 $2$ 이상이다. $X$의 전체 차수는 $1$이므로 $g \nmid X$이다. 따라서 1에서 $\mathbb{C}$를 $\mathbb{R}$로 바꿀 수 없다.
:::
