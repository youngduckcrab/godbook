---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[무게 순서와 소거 순서]
$\mathbb{Z}_{\ge 0}^3$ 위에서 사전식 순서보다 무게 $w$를 먼저 보는 순서 $\preceq_{\mathrm{lex}}^{w}$를 생각하자. 다음 두 $w$마다, 이 순서가 처음 $k$개의 부정원의 소거 순서인 $k \in \{0, 1, 2, 3\}$을 모두 구하라.

1. $w = (2, 1, 0)$
2. $w = (1, 0, 1)$
:::

:::solution
[[standard-monomial-orders|사전식 순서와 차수 순서]]의 (1)과 (3)에 의해 두 순서는 모두 단항식 순서이다. [[elimination-order|소거 순서]]의 (1)에 의해 $k = 0$과 $k = 3$에서는 늘 소거 순서이므로 $k = 1$과 $k = 2$만 보면 된다. 소거 순서가 아님을 보이려면 정의에 따라, 처음 $k$개의 성분이 모두 $0$인 $\beta$와 그렇지 않은 $\alpha$로서 $\alpha \preceq_{\mathrm{lex}}^{w} \beta$인 것을 하나 찾으면 된다.

**1.** $k = 2$일 때 $w$의 처음 두 성분 $2$, $1$은 $1$ 이상이고 나머지 성분은 $0$이다. 소거 순서의 (3)에 의해 처음 두 개의 부정원의 소거 순서이다.

$k = 1$일 때 $\alpha = (1, 0, 0)$, $\beta = (0, 3, 0)$을 보자. 무게는 각각 $2$와 $3$이므로 $\alpha$가 앞에 온다. $\beta$의 첫 성분은 $0$이지만 $\alpha$의 첫 성분은 $1$이다. 따라서 처음 한 개의 부정원의 소거 순서가 아니다.

구하는 $k$는 $0$, $2$, $3$이다.

**2.** $\alpha = (1, 0, 0)$, $\beta = (0, 0, 2)$의 무게는 각각 $1$과 $2$이므로 $\alpha$가 앞에 온다. $\beta$는 처음 두 성분이 모두 $0$이고 $\alpha$의 첫 성분은 $1$이다. 그러므로 $k = 1$에서도 $k = 2$에서도 소거 순서가 아니다. 구하는 $k$는 $0$과 $3$이다.
:::

:::exercise[체를 넓히면 늘어나는 해]
$\mathbb{Q}[X, Y]$의 두 다항식으로 만든 연립방정식
$$
\begin{aligned}
X^2 - Y^2 - 3 &= 0, \\
XY - 2 &= 0
\end{aligned}
$$
을 생각하자.

1. $X$를 첫째, $Y$를 둘째 부정원으로 하는 사전식 순서에 관하여, 두 다항식으로 생성한 아이디얼 $I$의 축소 그뢰브너 기저를 구하라.
2. 이 연립방정식의 $\mathbb{Q}$ 안의 해, $\mathbb{R}$ 안의 해, $\mathbb{C}$ 안의 해를 모두 구하라.
:::

:::solution
$P = \mathbb{Q}[X, Y]$, $f_1 = X^2 - Y^2 - 3$, $f_2 = XY - 2$로 쓴다.

**1.** $X^2$과 $XY$가 상쇄되게 빼면
$$
Yf_1 - Xf_2 = 2X - Y^3 - 3Y
$$
이다. 그래서 $h = \frac{1}{2}(Y^3 + 3Y)$, $g_1 = X - h$로 두면 $g_1 \in I$이다. $g_2 = Y^4 + 3Y^2 - 4$로 두면
$$
f_2 - Yg_1 = Yh - 2 = \tfrac{1}{2}g_2
$$
이므로 $g_2 \in I$이다. 거꾸로 $f_2 = Yg_1 + \frac{1}{2}g_2$이다. 또 $h^2 = \frac{1}{4}Y^2(Y^2 + 3)^2$이고 $Y^2(Y^2 + 3) = g_2 + 4$이므로
$$
\begin{aligned}
h^2 &= \tfrac{1}{4}(Y^2 + 3)(g_2 + 4) \\
&= \tfrac{1}{4}(Y^2 + 3)g_2 + Y^2 + 3
\end{aligned}
$$
이고, 따라서
$$
\begin{aligned}
f_1 &= (X^2 - h^2) + (h^2 - Y^2 - 3) \\
&= (X + h)g_1 + \tfrac{1}{4}(Y^2 + 3)g_2
\end{aligned}
$$
이다. 생성원들이 서로 상대편 아이디얼에 속하므로 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $I = g_1P + g_2P$이다.

사전식 순서에 관한 선두 지수는 $\operatorname{lead}(g_1) = (1, 0)$, $\operatorname{lead}(g_2) = (0, 4)$이고 서로소이다. [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $(g_1, g_2)$는 $I$의 그뢰브너 기저이다. 두 선두계수는 $1$이다. $g_1$에 나타나는 지수 $(1, 0)$, $(0, 3)$, $(0, 1)$은 $(0, 4)$ 이상이 아니고, $g_2$에는 $X$가 나타나지 않는다. 그러므로 [[reduced-groebner-basis|축소 그뢰브너 기저]]의 조건 (가), (나)가 성립하고, 축소 그뢰브너 기저는
$$
\begin{aligned}
\Bigl\{ &X - \tfrac{1}{2}Y^3 - \tfrac{3}{2}Y, \\
&Y^4 + 3Y^2 - 4 \Bigr\}
\end{aligned}
$$
이다.

**2.** [[solving-systems-by-elimination|소거로 연립방정식 풀기]]의 절차를 따른다. 그 (5)에 의해 마지막에 남은 열이 해 전체이다. $Y$만 나타나는 식은
$$
g_2 = (Y^2 - 1)(Y^2 + 4)
$$
뿐이고, $Y$의 값 $b$마다 $g_1$에서 $X$의 값이 $\frac{1}{2}(b^3 + 3b)$ 하나로 정해진다.

$E = \mathbb{Q}$나 $E = \mathbb{R}$이면 $b^2 + 4 \ge 4 > 0$이므로 $b = 1$이거나 $b = -1$이고, $X$의 값은 각각 $2$와 $-2$이다. 해는 $(2, 1)$과 $(-2, -1)$ 두 개이다.

$E = \mathbb{C}$이면 $b^2 + 4 = (b - 2i)(b + 2i)$이므로 $b = 2i$와 $b = -2i$가 더 있다. $b = 2i$이면 $b^3 = -8i$이므로 $X$의 값은 $\frac{1}{2}(-8i + 6i) = -i$이고, $b = -2i$이면 같은 계산으로 $i$이다. 해는
$$
\begin{aligned}
&(2, 1),\quad (-2, -1), \\
&(-i, 2i),\quad (i, -2i)
\end{aligned}
$$
네 개이다. 실제로 $(-i)^2 - (2i)^2 = -1 + 4 = 3$이고 $(-i)(2i) = 2$이다.
:::

:::exercise[두 이차식이 근을 함께 가질 조건]
$\mathbb{Q}[X, Y]$에서 $f_1 = X^2 + XY + 1$, $f_2 = X^2 + X + Y$라 하고 $I = f_1P + f_2P$라 하자($P = \mathbb{Q}[X, Y]$).

1. $X$가 첫째 부정원인 사전식 순서에 관하여
   $$
   \begin{aligned}
   G = \bigl(&X^2 + X + Y, \\
   &XY - X - Y + 1, \\
   &Y^2 + Y - 2\bigr)
   \end{aligned}
   $$
   가 $I$의 그뢰브너 기저임을 보여라.
2. $I$에 속하는, $X$가 나타나지 않는 다항식을 모두 구하라.
3. 한 변수의 두 실수 계수 다항식 $T^2 + cT + 1$과 $T^2 + T + c$가 실근을 함께 갖는 실수 $c$를 모두 구하라. 이때 2에서 얻은 식의 실근 가운데 버려지는 것은 무엇인가?
:::

:::solution
$G$의 항을 차례로 $g_1$, $g_2$, $g_3$이라 하자. $g_1 = f_2$이고
$$
\begin{aligned}
g_2 &= (Y - 1)(X - 1), \\
g_3 &= (Y - 1)(Y + 2)
\end{aligned}
$$
이다.

**1.** *$I$를 생성한다.* $f_1 - f_2 = XY - X - Y + 1 = g_2$이므로 $g_2 \in I$이다. 또
$$
\begin{aligned}
&(Y - 1)g_1 - Xg_2 \\
&\ = (Y - 1)\bigl(g_1 - X(X - 1)\bigr) \\
&\ = (Y - 1)(2X + Y) \\
&\ = 2g_2 + g_3
\end{aligned}
$$
이므로 $g_3 = (Y - 1)g_1 - (X + 2)g_2 \in I$이다. 거꾸로 $f_2 = g_1$이고 $f_1 = g_1 + g_2$이다. 따라서 $I = g_1P + g_2P + g_3P$이다.

*그뢰브너 기저이다.* 선두 지수는 차례로 $(2, 0)$, $(1, 1)$, $(0, 2)$이고 선두계수는 모두 $1$이다. 쌍 $(1, 3)$은 선두 지수가 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (3)에 의해 표현 조건을 만족한다. 나머지 두 쌍의 [[s-polynomial|S-다항식]]은 위의 등식을 써서
$$
\begin{aligned}
&\operatorname{Spol}(g_1, g_2) = Yg_1 - Xg_2 \\
&\quad = g_1 + 2g_2 + g_3, \\
&\operatorname{Spol}(g_2, g_3) = Yg_2 - Xg_3 \\
&\quad = -2XY + 2X - Y^2 + Y \\
&\quad = -2g_2 - g_3
\end{aligned}
$$
이다. 첫째 S-다항식에서 $g_1$, $2g_2$, $g_3$의 선두 지수는 모두 $(2, 1)$보다 앞에 오고, 둘째에서 $-2g_2$, $-g_3$의 선두 지수는 $(1, 2)$보다 앞에 온다. 그러므로 두 쌍도 표현 조건을 만족한다. [[buchberger-criterion|부흐베르거 판정]]의 (1)에 의해 $G$는 $I$의 그뢰브너 기저이다.

**2.** 사전식 순서는 [[elimination-order|소거 순서]]의 (2)에 의해 첫째 부정원의 소거 순서이다. $G$의 항 가운데 $X$가 나타나지 않는 것은 $g_3$뿐이므로 [[elimination-theorem|소거 정리]]의 (2)에 의해, 구하는 다항식은 정확히 $(Y - 1)(Y + 2)$에 $Y$만 나타나는 다항식을 곱한 것이다.

**3.** 실수 $t$가 두 다항식의 공통근인 것은 정확히 $(t, c)$가 연립방정식 $f_1 = f_2 = 0$의 $\mathbb{R}$ 안의 해일 때이다. 이때 1과 소거 정리의 (5)에 의해 $(c - 1)(c + 2) = 0$이므로 $c = 1$이거나 $c = -2$이다.

- $c = 1$이면 두 다항식은 모두 $T^2 + T + 1$이고, 모든 실수 $t$에서 $t^2 + t + 1 = \bigl(t + \frac{1}{2}\bigr)^2 + \frac{3}{4} > 0$이므로 실근이 없다.
- $c = -2$이면 두 다항식은 $T^2 - 2T + 1 = (T - 1)^2$과 $T^2 + T - 2 = (T - 1)(T + 2)$이고 $1$이 공통근이다.

따라서 구하는 실수는 $c = -2$ 하나이다. 2의 식의 실근 $1$은 버려진다. $1$은 $\mathbb{R}$에서는 해 $(t, 1)$로 늘어나지 않는다. 소거 정리의 (5)가 말하는 것은 해의 뒷부분이 소거 아이디얼의 영점이라는 한 방향뿐이다.
:::

:::exercise[두 점의 아이디얼의 교집합]
$F$가 체이고 $P = F[X, Y]$이며
$$
\begin{aligned}
I &= XP + YP, \\
J &= (X - 1)P + (Y + 1)P
\end{aligned}
$$
라 하자.

1. 소거로 $I \cap J$를 생성하는 다항식 두 개를 구하라.
2. $I \cap J = IJ$임을 보여라.
:::

:::solution
**1.** $Q = F[T, X, Y]$로 쓰고, $P$의 원소와 그것을 $Q$로 옮긴 것을 같은 글자로 쓴다. [[intersection-of-ideals-by-elimination|소거로 구하는 아이디얼의 교집합]]에 따라 $Q$의 네 원소
$$
\begin{aligned}
&TX,\quad TY, \\
&(1 - T)(X - 1), \\
&(1 - T)(Y + 1)
\end{aligned}
$$
로 생성한 아이디얼 $K$에서 $T$를 없앤다.
$$
\begin{aligned}
g_1 &= T - Y - 1, \\
g_2 &= X + Y, \\
g_3 &= Y^2 + Y
\end{aligned}
$$
로 두자. $(1 - T)(Y + 1) = -g_1 - TY$이므로 $g_1 \in K$이다. $(1 - T)(X - 1) = (T + X - 1) - TX$이고 $T + X - 1 = g_1 + g_2$이므로 $g_2 \in K$이다. $TY = Yg_1 + g_3$이므로 $g_3 \in K$이다. 거꾸로 네 생성원은
$$
\begin{aligned}
&TY = Yg_1 + g_3, \\
&TX = Tg_2 - TY, \\
&(1 - T)(Y + 1) = -g_1 - TY, \\
&(1 - T)(X - 1) \\
&\quad = g_1 + g_2 - TX
\end{aligned}
$$
이므로 $g_1Q + g_2Q + g_3Q$에 속한다. 따라서 $K = g_1Q + g_2Q + g_3Q$이다.

사전식 순서에 관한 선두 지수는 $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 2)$이고 두 개씩 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $(g_1, g_2, g_3)$은 $K$의 그뢰브너 기저이다. 사전식 순서는 [[elimination-order|소거 순서]]의 (2)에 의해 첫째 부정원의 소거 순서이고, $T$가 나타나지 않는 항은 $g_2$와 $g_3$이다. 소거로 구하는 아이디얼의 교집합의 (2)에 의해
$$
I \cap J = (X + Y)P + (Y^2 + Y)P
$$
이다.

**2.** [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $IJ \subseteq I \cap J$이다. $X, Y \in I$이고 $X - 1, Y + 1 \in J$이므로 같은 (1)에 의해
$$
\begin{aligned}
X + Y &= X(Y + 1) - Y(X - 1), \\
Y^2 + Y &= Y(Y + 1)
\end{aligned}
$$
은 모두 $IJ$에 속한다. 1에 의해 $I \cap J \subseteq IJ$이다.
:::

:::exercise[두 부정원의 이차 단항식 사이의 관계식]
$F$가 체이고 $P = F[X, Y]$, $B = F[U, V, W]$이며, $\varphi : B \to P$가 $\varphi(h) = h(X^2, XY, Y^2)$인 환 준동형이라 하자. $Q = F[X, Y, U, V, W]$에서
$$
\begin{aligned}
J = {} &(U - X^2)Q + (V - XY)Q \\
&+ (W - Y^2)Q
\end{aligned}
$$
라 하고, 부정원의 차례가 $X, Y, U, V, W$인 사전식 순서를 쓴다.

1. 다음 여섯 다항식이 모두 $J$에 속함을 보여라.
   $$
   \begin{aligned}
   &X^2 - U,\quad XY - V, \\
   &XV - YU,\quad XW - YV, \\
   &Y^2 - W,\quad UW - V^2
   \end{aligned}
   $$
2. 이 여섯 다항식의 열 $G$가 $J$의 그뢰브너 기저임을 보여라. ($J = \operatorname{Ker} \theta$인 준동형 $\theta : Q \to P$를 써서, 0 이 아닌 나머지가 $J$에 속할 수 없음을 보이면 된다.)
3. $\operatorname{Ker} \varphi$를 구하고, $X^3Y - 2Y^4$과 $X^2Y$가 각각 $\varphi$의 상에 속하는지 판정하라.
:::

:::solution
**1.** 첫째, 둘째, 다섯째는 $J$의 생성원에 $-1$을 곱한 것이다. 나머지 셋은
$$
\begin{aligned}
&XV - YU \\
&\quad = X(V - XY) - Y(U - X^2), \\
&XW - YV \\
&\quad = X(W - Y^2) - Y(V - XY), \\
&UW - V^2 \\
&\quad = W(U - X^2) + X^2(W - Y^2) \\
&\qquad - (V + XY)(V - XY)
\end{aligned}
$$
이다. 마지막 등식의 오른쪽을 펼치면 $UW - X^2W + X^2W - X^2Y^2 - V^2 + X^2Y^2$이므로 왼쪽과 같다.

**2.** 여섯 다항식의 선두 지수에 해당하는 단항식은 차례로
$$
X^2,\ XY,\ XV,\ XW,\ Y^2,\ UW
$$
이다. [[groebner-basis|그뢰브너 기저]]의 (2)에 의해, 모든 $f \in J$에서 $\operatorname{rem}_G(f) = 0$임을 보이면 된다. $r = \operatorname{rem}_G(f)$라 하면 $f - r \in J$이므로 $r \in J$이고, $r$에 나타나는 단항식은 위의 여섯 단항식의 어느 것의 배수도 아니다([[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 나머지의 성질). 그런 단항식은 다음 세 종류이다. 아래에서 $i, j, k$는 $0$ 이상인 정수이고 $i = 0$이거나 $k = 0$이다.

- $U^iV^jW^k$
- $YU^iV^jW^k$
- $XU^i$ ($X$와 함께 $X$, $Y$, $V$, $W$가 나타날 수 없다)

[[kernel-by-elimination|다항식 대입의 핵]]의 (1)의 $\theta : Q \to P$는 $X$, $Y$를 그대로 두고 $U$, $V$, $W$를 $X^2$, $XY$, $Y^2$으로 보내며 $\operatorname{Ker} \theta = J$이다. 이 단항식들의 $\theta$에 의한 상은 $X^aY^b$ 꼴이고, $a$와 $b$는 다음과 같다.

- $U^iV^jW^k$: $a = 2i + j$, $b = j + 2k$이고 $a - b = 2(i - k)$이다.
- $YU^iV^jW^k$: $a = 2i + j$, $b = j + 2k + 1$이고 $a - b = 2(i - k) - 1$이며 $b \ge 1$이다.
- $XU^i$: $a = 2i + 1$, $b = 0$이다.

서로 다른 단항식의 상은 서로 다르다. $a - b$가 짝수이면 첫째 종류이고, 홀수이면 $b \ge 1$인지 $b = 0$인지로 둘째와 셋째가 갈린다. 첫째와 둘째 종류에서는 $a - b$가 $i - k$를 정하고, $i$와 $k$ 가운데 하나가 $0$이므로 $i - k$가 $i$와 $k$를 정하며, 그러면 $b$가 $j$를 정한다. 셋째 종류에서는 $a$가 $i$를 정한다.

따라서 $r \ne 0$이면 $\theta(r)$은 서로 다른 단항식에 $0$이 아닌 계수를 붙인 합이므로 $0$이 아니다. 그런데 $r \in J = \operatorname{Ker} \theta$이므로 $\theta(r) = 0$이다. 그러므로 $r = 0$이다.

**3.** 사전식 순서는 [[elimination-order|소거 순서]]의 (2)에 의해 처음 두 개의 부정원의 소거 순서이다. $G$의 항 가운데 $X$와 $Y$가 나타나지 않는 것은 $UW - V^2$뿐이므로 다항식 대입의 핵의 (3)에 의해
$$
\operatorname{Ker} \varphi = (UW - V^2)B
$$
이다.

상에 속하는지는 그 항목의 (4)로 판정한다. $J$를 법으로 보면 $X^2$은 $U$로, $XY$는 $V$로, $Y^2$은 $W$로 바꿀 수 있으므로
$$
\begin{aligned}
X^3Y - 2Y^4 - (UV - 2W^2) &\in J, \\
X^2Y - YU &\in J
\end{aligned}
$$
이다. $UV$, $W^2$, $YU$는 위의 여섯 단항식의 배수가 아니므로 [[normal-form-modulo-an-ideal|표준꼴]]의 (2)와 그뢰브너 기저의 (2)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{nf}_J(X^3Y - 2Y^4) &= UV - 2W^2, \\
\operatorname{nf}_J(X^2Y) &= YU
\end{aligned}
$$
이다. 첫째 표준꼴에는 $X$와 $Y$가 나타나지 않으므로 $X^3Y - 2Y^4$은 상에 속하고, $h = UV - 2W^2$일 때 $\varphi(h) = X^2 \cdot XY - 2(Y^2)^2$이다. 둘째에는 $Y$가 나타나므로 $X^2Y$는 상에 속하지 않는다.
:::

:::exercise[소 아이디얼에서 부정원을 없애기]
$n \ge 0$, $0 \le k \le n$이고 $F$가 체이며 $P = F[X_1, \dots, X_n]$이라 하자. $P$의 아이디얼 $I$에 대하여 $I'$을, 처음 $k$개의 부정원을 없앤 소거 아이디얼을 $P' = F[X_1, \dots, X_{n-k}]$으로 옮긴 것이라 하자.

1. $I$가 $P$의 소 아이디얼이면 $I'$은 $P'$의 소 아이디얼임을 보여라.
2. $I'$은 소 아이디얼이지만 $I$는 소 아이디얼이 아닌 예를 들어라.
:::

:::solution
[[elimination-theorem|소거 정리]]의 환 준동형 $\varepsilon_\tau : P' \to P$를 쓰면 $I' = \{h \in P' : \varepsilon_\tau(h) \in I\}$이다.

**1.** $I$가 [[maximal-and-prime-ideals|소 아이디얼]]이므로 진아이디얼이고 $1 \notin I$이다. 소거 정리의 (1)에 의해 $I'$은 $P'$의 아이디얼이고 $1 \notin I'$이므로 진아이디얼이다. $h_1, h_2 \in P'$이고 $h_1h_2 \in I'$이라 하자. $\varepsilon_\tau$가 환 준동형이므로 $\varepsilon_\tau(h_1)\varepsilon_\tau(h_2) = \varepsilon_\tau(h_1h_2) \in I$이다. $I$가 소 아이디얼이므로 $\varepsilon_\tau(h_1) \in I$이거나 $\varepsilon_\tau(h_2) \in I$이다. 곧 $h_1 \in I'$이거나 $h_2 \in I'$이다.

**2.** $n = 2$, $k = 1$, $I = X_1^2P$라 하자. $X_1 \cdot X_1 \in I$이다. $X_1^2P$의 $0$이 아닌 원소는 모두 $X_1$에 대한 차수가 $2$ 이상이므로([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)) $X_1 \notin I$이다. 따라서 $I$는 소 아이디얼이 아니다. 같은 까닭으로 $I$의 원소 가운데 $X_1$이 나타나지 않는 것은 $0$뿐이므로 $I' = \{0\}$이다. $P' = F[X_1]$은 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 정역이고, [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (6)에 의해 $\{0\}$은 $P'$의 소 아이디얼이다.
:::

:::exercise[소거와 두 아이디얼의 교집합과 합]
$n \ge 0$, $0 \le k \le n$이고 $F$가 체이며 $P = F[X_1, \dots, X_n]$이라 하자. $P$의 아이디얼 $I$에 대하여 $I'$을, 처음 $k$개의 부정원을 없앤 소거 아이디얼을 $P' = F[X_1, \dots, X_{n-k}]$으로 옮긴 것이라 하자. $I$와 $J$가 $P$의 아이디얼일 때 다음을 보여라.

1. $(I \cap J)' = I' \cap J'$이다.
2. $I' + J' \subseteq (I + J)'$이다.
3. $n = 2$, $k = 1$이고 $I = (X_1 - X_2)P$, $J = X_1P$이면 $I' = J' = \{0\}$이지만 $(I + J)' \ne \{0\}$이다.
:::

:::solution
[[elimination-theorem|소거 정리]]의 환 준동형 $\varepsilon_\tau : P' \to P$를 쓰면 $I' = \{h \in P' : \varepsilon_\tau(h) \in I\}$이고, 그 (1)에 의해 $I'$은 $P'$의 아이디얼이다.

**1.** $h \in P'$에 대하여 $h \in (I \cap J)'$인 것은 정확히 $\varepsilon_\tau(h) \in I$이고 $\varepsilon_\tau(h) \in J$일 때, 곧 $h \in I' \cap J'$일 때이다.

**2.** $h \in I'$, $u \in J'$이면 $\varepsilon_\tau(h + u) = \varepsilon_\tau(h) + \varepsilon_\tau(u) \in I + J$이므로 $h + u \in (I + J)'$이다.

**3.** $g$가 $X_1 - X_2$나 $X_1$이면 $X_1$에 대한 차수가 $1$이다. $F$가 체이므로 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)에 의해 $gP$의 $0$이 아닌 원소는 $X_1$에 대한 차수가 $1$ 이상이다. 따라서 $I$와 $J$의 원소 가운데 $X_1$이 나타나지 않는 것은 $0$뿐이고 $I' = J' = \{0\}$이다.

한편 $X_2 = X_1 - (X_1 - X_2) \in I + J$이다. $\varepsilon_\tau$는 $P' = F[X_1]$의 부정원 $X_1$을 $X_2$로 보내므로 $X_1 \in (I + J)'$이다. 따라서 $(I + J)' \ne \{0\} = I' + J'$이고, 2의 포함을 등식으로 바꿀 수 없다.
:::
