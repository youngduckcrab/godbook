---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "Exercise 6.3.4 (p.504) — 문제 '한 순서에서만 그뢰브너 기저인 세 식'의 아이디얼과 같은 아이디얼을 다른 두 생성원으로 묻는다"
added: 2026-12-22
---

:::exercise[두 순서에서 구한 S-다항식]
$\mathbb{Q}[X, Y]$에서 $f = 2X^2 - Y^3$, $g = XY + Y^2$이라 하자.

1. 사전식 순서에서 $\operatorname{Spol}(f, g)$와, 그것을 $(f, g)$로 나눈 나머지를 구하라.
2. 차수 사전식 순서에서 같은 것을 구하라.
3. $(f, g)$는 두 순서 가운데 어느 것에서 $f\,\mathbb{Q}[X, Y] + g\,\mathbb{Q}[X, Y]$의 그뢰브너 기저인가?
:::

:::solution
**1.** 사전식 순서에서 $\operatorname{lead}(f) = (2, 0)$, $\operatorname{lc}(f) = 2$이고 $\operatorname{lead}(g) = (1, 1)$, $\operatorname{lc}(g) = 1$이다. 성분별 최댓값은 $(2, 1)$이므로
$$
\begin{aligned}
\operatorname{Spol}(f, g) &= \tfrac{1}{2}Yf - Xg \\
&= -XY^2 - \tfrac{1}{2}Y^4
\end{aligned}
$$
이다. 나눌 때 $-XY^2$에는 $g$를 $-Y$배로 쓴다. $Yg = XY^2 + Y^3$을 더하면 $-\tfrac{1}{2}Y^4 + Y^3$이 남는다. $(0, 4)$와 $(0, 3)$은 $(2, 0)$ 이상도 $(1, 1)$ 이상도 아니므로 나머지는 $-\tfrac{1}{2}Y^4 + Y^3$이다.

**2.** 차수 사전식 순서에서 $\operatorname{lead}(f) = (0, 3)$, $\operatorname{lc}(f) = -1$이다. $g$의 두 항은 전체 차수가 같으므로 사전식 순서로 비교하여 $\operatorname{lead}(g) = (1, 1)$이다. 성분별 최댓값은 $(1, 3)$이고
$$
\begin{aligned}
\operatorname{Spol}(f, g) &= -Xf - Y^2g \\
&= -2X^3 - Y^4
\end{aligned}
$$
이다. $(f, g)$로 나눈다. 표의 왼쪽은 그때의 $h$이고 오른쪽은 하는 일이다.

| $h$ | 하는 일 |
|---|---|
| $-Y^4 - 2X^3$ | $Yf$를 뺀다 |
| $-2X^3 - 2X^2Y$ | $-2X^3$을 옮긴다 |
| $-2X^2Y$ | $-2Xg$를 뺀다 |
| $2XY^2$ | $2Yg$를 뺀다 |
| $-2Y^3$ | $2f$를 뺀다 |
| $-4X^2$ | $-4X^2$을 옮긴다 |

나머지는 $-2X^3 - 4X^2$이다.

**3.** 어느 순서에서도 아니다. 두 경우 모두 나머지가 $0$이 아니므로 [[buchberger-criterion|부흐베르거 판정]]의 (1)의 (ii)가 깨진다.
:::

:::exercise[한 순서에서만 그뢰브너 기저인 세 식]
$F$가 체이고 $P = F[X, Y, Z]$에서
$$
\begin{aligned}
f_1 &= X^2 - Y, \\
f_2 &= XY - Z, \\
f_3 &= Y^2 - XZ
\end{aligned}
$$
라 하고 $I = f_1P + f_2P + f_3P$로 둔다.

1. 차수 역사전식 순서에서 $(f_1, f_2, f_3)$이 $I$의 그뢰브너 기저임을 보여라.
2. 사전식 순서에서는 $(f_1, f_2, f_3)$이 $I$의 그뢰브너 기저가 아님을 보여라.
3. $f_1P + f_2P = I$임을 보여라.
4. $f_1P + f_3P = I$인가?
:::

:::solution
**1.** 차수 역사전식 순서에서 $Y^2$과 $XZ$는 전체 차수가 같고, 지수 $(0, 2, 0)$과 $(1, 0, 1)$이 마지막으로 다른 자리는 셋째 자리이다. 그 자리의 성분이 큰 $(1, 0, 1)$이 작으므로 $\operatorname{lead}(f_3) = (0, 2, 0)$이다. 또 $\operatorname{lead}(f_1) = (2, 0, 0)$, $\operatorname{lead}(f_2) = (1, 1, 0)$이고 선두계수는 모두 $1$이다.

$f_1$과 $f_3$의 선두 지수는 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (3)에 의해 나머지 두 쌍만 보면 된다.
$$
\begin{aligned}
\operatorname{Spol}(f_1, f_2) &= Yf_1 - Xf_2 \\
&= XZ - Y^2 = -f_3, \\
\operatorname{Spol}(f_2, f_3) &= Yf_2 - Xf_3 \\
&= X^2Z - YZ = Zf_1
\end{aligned}
$$
$-f_3$의 선두 지수 $(0, 2, 0)$ 이하인 선두 지수는 $f_3$의 것뿐이고, $Zf_1$의 선두 지수 $(2, 0, 1)$ 이하인 것은 $f_1$의 것뿐이다. 따라서 한 번씩 지우면 두 나머지가 모두 $0$이고, $(f_1, f_2, f_3)$은 그뢰브너 기저이다.

**2.** 사전식 순서에서는 $\operatorname{lead}(f_3) = (1, 0, 1)$이고 $\operatorname{lc}(f_3) = -1$이다. $f_1$, $f_2$의 선두 지수는 1과 같다.
$$
\begin{aligned}
\operatorname{Spol}(f_2, f_3) &= Zf_2 + Yf_3 \\
&= Y^3 - Z^2
\end{aligned}
$$
은 $I$의 원소이고 선두 지수는 $(0, 3, 0)$이다. 이것은 $(2, 0, 0)$, $(1, 1, 0)$, $(1, 0, 1)$ 가운데 어느 것 이상도 아니므로 [[groebner-basis|그뢰브너 기저]]의 정의의 둘째 조건이 깨진다.

**3.** 1의 첫 계산에서 $f_3 = Xf_2 - Yf_1 \in f_1P + f_2P$이다. 그러므로 세 생성원이 모두 $f_1P + f_2P$에 속하고 $I \subseteq f_1P + f_2P \subseteq I$이다.

**4.** 아니다. 차수 역사전식 순서에서 $f_1$과 $f_3$의 선두 지수가 서로소이므로 선두 지수가 서로소인 쌍의 (4)에 의해 $(f_1, f_3)$은 $f_1P + f_3P$의 그뢰브너 기저이다. $f_2 = XY - Z$의 받침 $(1, 1, 0)$, $(0, 0, 1)$은 모두 $(2, 0, 0)$ 이상도 $(0, 2, 0)$ 이상도 아니므로 나머지는 $f_2$ 자신이고 $0$이 아니다. [[ideal-membership-by-groebner-basis|아이디얼의 소속과 같음을 판정하기]]의 (1)에 의해 $f_2 \notin f_1P + f_3P$이다.
:::

:::exercise[순서를 골라 몫환의 차원 구하기]
$P = \mathbb{Q}[X, Y]$, $f = X^2 - Y^3$, $g = Y^2 - X^3$, $I = fP + gP$라 하자.

1. 차수 사전식 순서에서 $(f, g)$가 $I$의 그뢰브너 기저임을 보이고 $\dim_{\mathbb{Q}} P/I$를 구하라.
2. 같은 순서에서 $X^4Y$의 표준꼴을 구하라.
3. S-다항식을 계산하지 않고, 사전식 순서에서는 $(f, g)$가 $I$의 그뢰브너 기저가 아님을 보여라.
:::

:::solution
**1.** 차수 사전식 순서에서 $\operatorname{lead}(f) = (0, 3)$, $\operatorname{lead}(g) = (3, 0)$이다. 두 지수는 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $(f, g)$는 $I$의 그뢰브너 기저이다. [[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)에 의해 표준 단항식은 $0 \le i \le 2$, $0 \le j \le 2$인 $X^iY^j$이고 모두 $9$개이다. 같은 항목의 (3)에 의해 $\dim_{\mathbb{Q}} P/I = 9$이다.

**2.** $f$와 $g$의 선두계수는 $-1$이다. 지울 때 $Y^3$은 $X^2$으로, $X^3$은 $Y^2$으로 바뀐다. 그래서 $h$는
$$
X^4Y,\quad XY^3,\quad X^3,\quad Y^2
$$
으로 바뀌고, $Y^2$은 표준 단항식이다. $(f, g)$가 그뢰브너 기저이므로 [[groebner-basis|그뢰브너 기저]]의 (2)의 (iv)에 의해 $\operatorname{nf}_I(X^4Y) = Y^2$이다.

**3.** 사전식 순서에서 $\operatorname{lead}(f) = (2, 0)$, $\operatorname{lead}(g) = (3, 0)$이다. $(f, g)$가 그뢰브너 기저라면 표준 단항식의 지수는 $(2, 0)$ 이상이 아닌 것 전체이므로 $(0, j)$가 모두 들어가 무한히 많다. 그런데 표준 단항식과 몫환의 기저의 (4)에 의해 표준 단항식의 개수는 순서를 바꿔도 $9$이다. 모순이므로 그뢰브너 기저가 아니다.
:::

:::exercise[알고리즘을 따라 배수의 합으로 쓰기]
$P = \mathbb{Q}[X, Y]$에서 차수 사전식 순서를 쓴다. $f_1 = X^2 + XY$, $f_2 = XY + Y$, $I = f_1P + f_2P$라 하자.

1. 부흐베르거 알고리즘으로 $I$의 그뢰브너 기저를 구하라. 덧붙이는 원소는 $f_1$, $f_2$의 배수의 합으로도 써라.
2. $I$의 축소 그뢰브너 기저를 구하라.
3. $X^3 + Y^3$과 $X^2Y^2$은 각각 $I$에 속하는가? 속하면 $b_1f_1 + b_2f_2$ 꼴로 써라.
:::

:::solution
**1.** 선두 지수는 $\operatorname{lead}(f_1) = (2, 0)$, $\operatorname{lead}(f_2) = (1, 1)$이고
$$
\begin{aligned}
\operatorname{Spol}(f_1, f_2) &= Yf_1 - Xf_2 \\
&= XY^2 - XY
\end{aligned}
$$
이다. $(f_1, f_2)$로 나누면 $Yf_2$를 빼서 $-XY - Y^2$, 다시 $f_2$를 더해 $-Y^2 + Y$가 되고, 이것이 나머지이다. $-1$을 곱한 $g_3 = Y^2 - Y$를 덧붙인다([[buchberger-algorithm|부흐베르거 알고리즘]]의 (5)의 (iv)). 지금까지의 계산을 모으면
$$
\begin{aligned}
-g_3 &= Yf_1 - Xf_2 - Yf_2 + f_2, \\
g_3 &= -Yf_1 + (X + Y - 1)f_2
\end{aligned}
$$
이다.

이제 $(f_1, f_2, g_3)$의 새 쌍을 본다. $f_1$과 $g_3$의 선두 지수 $(2, 0)$, $(0, 2)$는 서로소이므로 건너뛴다. 남은 쌍에서
$$
\begin{aligned}
\operatorname{Spol}(f_2, g_3) &= Yf_2 - Xg_3 \\
&= XY + Y^2
\end{aligned}
$$
이고, $f_2$를 빼면 $Y^2 - Y$, $g_3$을 빼면 $0$이다. 알고리즘이 멈추고 $(f_1, f_2, g_3)$이 그뢰브너 기저이다.

**2.** 세 선두 지수 $(2, 0)$, $(1, 1)$, $(0, 2)$는 서로 비교 가능하지 않으므로 버릴 것이 없다. $f_1$의 꼬리 $XY$를 기저로 나누면 $-Y$이고, $f_2$의 꼬리 $Y$와 $g_3$의 꼬리 $-Y$는 그대로이다. 부흐베르거 알고리즘의 (6)에 의해 축소 그뢰브너 기저는
$$
\{X^2 - Y,\ XY + Y,\ Y^2 - Y\}
$$
이다.

**3.** 기저로 나눌 때 $X^2$은 $Y$로, $XY$는 $-Y$로, $Y^2$은 $Y$로 바뀐다. $X^2Y^2$은 $Y^3$, $Y^2$, $Y$로 바뀌어 나머지가 $Y \ne 0$이므로 $I$에 속하지 않는다.

$X^3 + Y^3$에서 $X^3$은 $XY$, $-Y$로, $Y^3$은 $Y^2$, $Y$로 바뀌어 나머지가 $0$이다. 그러므로 $I$에 속한다. 바꾼 과정을 식으로 쓰면
$$
\begin{aligned}
X^3 + Y^3 = {}&X(X^2 - Y) \\
&+ (XY + Y) \\
&+ (Y + 1)(Y^2 - Y)
\end{aligned}
$$
이다. $X^2 - Y = f_1 - f_2$와 1의 $g_3$의 식을 넣으면 $f_1$의 계수는 $X - Y(Y + 1)$이고 $f_2$의 계수는
$$
\begin{aligned}
&-X + 1 + (Y + 1)(X + Y - 1) \\
&\quad = XY + Y^2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
X^3 + Y^3 = {}&(X - Y^2 - Y)f_1 \\
&+ (XY + Y^2)f_2
\end{aligned}
$$
이다.
:::

:::exercise[두 단항식의 차로 생성한 아이디얼]
$n \ge 0$이 정수이고 $F$가 체, $P = F[X_1, \dots, X_n]$이며 단항식 순서 $\preceq$를 하나 정해 두었다. $\alpha \ne \beta$인 지수 벡터 $\alpha$, $\beta$에 대한 $X^\alpha - X^\beta$ 꼴의 다항식을 이 문제에서만 **두 항의 차**라 부른다.

1. $G$가 두 항의 차로 이루어진 열이면, 모든 $\gamma$에서 $\operatorname{rem}_G(X^\gamma)$가 단항식임을 보여라.
2. $I$가 유한 개의 두 항의 차로 생성되면 $I$의 축소 그뢰브너 기저의 모든 원소가 두 항의 차임을 보여라.
3. 2의 $I$에는 어떤 단항식도 속하지 않음을 보여라. 특히 $I \ne P$이다.
4. $F[X, Y, Z]$에서 $X^2 - Y$, $XY - Z$, $Y^2 - XZ$로 생성한 아이디얼에 $X^4Y - Z^2$과 $X^3Y^2 - Z^2$이 속하는지 정하라. 이 세 식이 차수 역사전식 순서에 관한 그뢰브너 기저라는 것은 앞의 문제 '한 순서에서만 그뢰브너 기저인 세 식'의 1에서 보였다.
:::

:::solution
**1.** $\preceq$는 정렬 순서이므로([[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서이다]]의 (1)), 나머지가 단항식이 아닌 $\gamma$가 있다면 그 가운데 최소인 것이 있다. 그것을 $\gamma$라 하자. $G = (g_1, \dots, g_s)$이고 $\gamma$가 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 $\Delta_0$에 속하면 $\operatorname{rem}_G(X^\gamma) = X^\gamma$이므로 모순이다. $\gamma \in \Delta_i$이고 $i \ge 1$이라 하자. $\lambda = \operatorname{lead}(g_i)$라 하면 $\operatorname{lc}(g_i)^{-1}g_i = X^\lambda - X^\beta$이고 $\beta \prec \lambda$이다. 같은 항목의 (6)의 (i)에 의해 $X^\gamma$의 나머지는
$$
\begin{aligned}
&X^\gamma - X^{\gamma - \lambda}(X^\lambda - X^\beta) \\
&\quad = X^{(\gamma - \lambda) + \beta}
\end{aligned}
$$
의 나머지와 같다. $(\gamma - \lambda) + \beta \prec (\gamma - \lambda) + \lambda = \gamma$이므로 $\gamma$를 고른 방법에 의해 이 나머지는 단항식이다. 다시 모순이다.

**2.** 두 항의 차로 이루어진 열 $G$에서 시작한다. $g_i$와 $g_j$의 선두 지수를 $\lambda$, $\mu$, $\nu = \lambda \vee \mu$라 하고 $\operatorname{lc}(g_i)^{-1}g_i = X^\lambda - X^\beta$, $\operatorname{lc}(g_j)^{-1}g_j = X^\mu - X^\delta$라 하면 [[s-polynomial|S-다항식]]의 (5)에 의해
$$
\begin{aligned}
&\operatorname{Spol}(g_i, g_j) \\
&\quad = X^{(\nu - \mu) + \delta} - X^{(\nu - \lambda) + \beta}
\end{aligned}
$$
이다. 나눗셈은 선형이므로 1에 의해 그 나머지는 두 단항식의 차이고, 곧 $0$이거나 두 항의 차이다. 그러므로 부흐베르거 알고리즘이 덧붙이는 원소는 늘 두 항의 차이고, [[buchberger-algorithm|부흐베르거 알고리즘]]의 (4)에 의해 두 항의 차로 이루어진 $I$의 그뢰브너 기저 $G$를 얻는다.

축소 그뢰브너 기저의 원소는 [[reduced-groebner-basis|축소 그뢰브너 기저의 존재와 유일성]]의 (2)에 의해 $X^\mu - \operatorname{nf}_I(X^\mu)$ 꼴이고, [[groebner-basis|그뢰브너 기저]]의 (2)의 (iv)와 1에 의해 $\operatorname{nf}_I(X^\mu) = \operatorname{rem}_G(X^\mu)$는 단항식이다. 원소가 $0$이 아니므로 두 단항식은 다르고, 이 원소는 두 항의 차이다. $I = \{0\}$이면 기저가 공집합이다.

**3.** 2의 $G$에서 $\operatorname{rem}_G(X^\gamma)$는 단항식이므로 $0$이 아니다. 그뢰브너 기저의 (3)에 의해 $X^\gamma \notin I$이다. $\gamma = \mathbf{0}$이면 $1 \notin I$이므로 $I \ne P$이다.

**4.** 세 식의 선두항은 $X^2$, $XY$, $Y^2$이고, 지울 때 차례로 $Y$, $Z$, $XZ$로 바뀐다. $X^4Y$는 앞의 식을 먼저 써서
$$
X^2Y^2,\quad Y^3,\quad XYZ,\quad Z^2
$$
으로 바뀐다. $Z^2$은 더 바뀌지 않으므로 $X^4Y - Z^2$의 나머지는 $0$이고, 이 다항식은 아이디얼에 속한다. $X^3Y^2$은
$$
XY^3,\quad Y^2Z,\quad XZ^2
$$
으로 바뀌고 $XZ^2$은 더 바뀌지 않는다. $X^3Y^2 - Z^2$의 나머지는 $XZ^2 - Z^2 \ne 0$이므로 속하지 않는다.
:::

:::exercise[실수 계수 아이디얼과 유리수 계수 다항식]
$P = \mathbb{Q}[X, Y]$, $Q = \mathbb{R}[X, Y]$이고 $\iota : \mathbb{Q} \to \mathbb{R}$는 $\iota(x) = x$인 환 준동형이다. 사전식 순서를 쓴다.
$$
\begin{aligned}
K_1 &= (X + \sqrt{2}\,Y)Q \\
&\quad + (\sqrt{2}\,X - Y)Q, \\
K_2 &= (X + \sqrt{2}\,Y)Q + Y^2Q
\end{aligned}
$$
라 하자.

1. $K_1$과 $K_2$는 각각 $I^{\mathbb{R}}$($I$는 $P$의 아이디얼) 꼴인가?
2. $f \in P$에 대하여 $f^\iota \in K_2$인 것은 정확히 $f$가 $I_0 = X^2P + XYP + Y^2P$에 속할 때임을 보여라.
3. $K_2$에 속하는 유리수 계수 다항식만으로는 $K_2$가 생성되지 않음을, 곧 $I_0^{\mathbb{R}} \ne K_2$임을 보여라.
:::

:::solution
**1.** $\sqrt{2}(X + \sqrt{2}\,Y) - (\sqrt{2}\,X - Y) = 3Y$이므로 $Y \in K_1$이고 $X \in K_1$이다. 거꾸로 $K_1$의 두 생성원은 $XQ + YQ$에 속하므로 $K_1 = XQ + YQ$이다. $I = XP + YP$로 두면 [[groebner-basis-under-field-extension|체를 넓혀도 그뢰브너 기저는 그대로이다]]의 (3)에 의해 $K_1 = I^{\mathbb{R}}$이다.

$K_2$의 두 생성원의 선두 지수 $(1, 0)$과 $(0, 2)$는 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $(X + \sqrt{2}\,Y,\ Y^2)$은 $K_2$의 그뢰브너 기저이다. 선두계수가 $1$이고, $X + \sqrt{2}\,Y$의 받침에 $(0, 2)$ 이상인 것이 없고 $Y^2$의 받침에 $(1, 0)$ 이상인 것이 없으므로 축소 그뢰브너 기저이다. $\sqrt{2}$는 유리수가 아니므로([[sqrt2-is-irrational|√2는 무리수이다]]) 체를 넓혀도 그뢰브너 기저는 그대로이다의 (6)에 의해 $K_2$는 $I^{\mathbb{R}}$ 꼴이 아니다.

**2.** $K_2$는
$$
\begin{aligned}
XY &= Y(X + \sqrt{2}\,Y) - \sqrt{2}\,Y^2, \\
X^2 &= (X - \sqrt{2}\,Y)(X + \sqrt{2}\,Y) \\
&\quad + 2Y^2
\end{aligned}
$$
을 품고 $Y^2$도 품는다. 그러므로 $f \in I_0$이면 $f^\iota \in K_2$이다.

거꾸로 $f^\iota \in K_2$라 하자. $f$에서 전체 차수가 $2$ 이상인 항의 합을 $h$라 하면 그 항마다 $X^2$, $XY$, $Y^2$ 가운데 하나로 나누어떨어지므로 $h \in I_0$이고 $f = a + bX + cY + h$인 $a, b, c \in \mathbb{Q}$가 있다. $h^\iota \in K_2$이므로 $a + bX + cY \in K_2$이다. 1의 그뢰브너 기저로 나누면 나머지는
$$
a + (c - \sqrt{2}\,b)Y
$$
이고 이것이 $0$이어야 한다. 그래서 $a = 0$, $c = \sqrt{2}\,b$이다. $b \ne 0$이면 $\sqrt{2} = c/b$가 유리수가 되어 모순이므로 $b = 0$이고 $c = 0$이다. 따라서 $f = h \in I_0$이다.

**3.** 체를 넓혀도 그뢰브너 기저는 그대로이다의 (3)에 의해 $I_0^{\mathbb{R}} = X^2Q + XYQ + Y^2Q$이다. 이 아이디얼의 원소의 받침에는 $X^2$, $XY$, $Y^2$ 가운데 하나로 나누어떨어지는 단항식의 지수만 있으므로 $X + \sqrt{2}\,Y$는 여기에 속하지 않는다. 그러나 $X + \sqrt{2}\,Y \in K_2$이다.
:::
