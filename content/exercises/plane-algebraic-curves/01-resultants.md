---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[상수항과 일차항의 계수를 맞바꾼 두 이차식]
$a$가 유리수이고 $f = X^2 + aX + 1$, $g = X^2 + X + a$가 $\mathbb{Q}[X]$의 원소라 하자.

1. $\mathfrak{R}_{2,2}(f, g) = (a - 1)^2(a + 2)$임을 보여라.
2. $f$와 $g$가 $\mathbb{Q}[X]$에서 차수가 $1$ 이상인 공통인수를 갖는 $a$를 모두 구하고, 그때의 공통인수를 하나씩 찾아라. $f$와 $g$의 공통근이 $\mathbb{Q}$에 있는 것은 어느 때인가?
:::

:::solution
**1.** $g - f = (1 - a)X + (a - 1) = (1 - a)(X - 1)$이다. [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 (7)의 (i)을 $h = -1$로 쓰면
$$
\begin{aligned}
&\mathfrak{R}_{2,2}(f, g) = \mathfrak{R}_{2,2}(f, g - f) \\
&\quad = \mathfrak{R}_{2,2}(f, (1 - a)(X - 1))
\end{aligned}
$$
이다. $f$는 모닉이므로 [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (1)에 의해 둘째 형식적 차수를 $2$에서 $1$로 바꾸어도 값이 같다. 이제 실베스터 행렬과 종결식의 (4)와 [[resultant-and-roots|근으로 쓴 종결식]]의 (3)에 의해
$$
\begin{aligned}
&\mathfrak{R}_{2,1}(f, (1 - a)(X - 1)) \\
&\quad = (1 - a)^2 (-1)^{2} f(1) \\
&\quad = (a - 1)^2(a + 2)
\end{aligned}
$$
이다.

**2.** $f$와 $g$는 $0$이 아니고 최고차계수가 $1$이다. [[resultant-and-common-factors|종결식과 공통인수]]의 (2)와 (3)에 의해, 차수가 $1$ 이상인 공통인수가 있는 것은 정확히 종결식이 $0$일 때이다. 따라서 $a = 1$과 $a = -2$이다.

- $a = 1$이면 $f = g = X^2 + X + 1$이고 이것이 공통인수이다. 유리수 $x$에서 $x^2 + x + 1 = \bigl(x + \frac{1}{2}\bigr)^2 + \frac{3}{4} > 0$이므로 $\mathbb{Q}$에는 공통근이 없다.
- $a = -2$이면 $f = X^2 - 2X + 1 = (X - 1)^2$이고 $g = X^2 + X - 2 = (X - 1)(X + 2)$이므로 $X - 1$이 공통인수이고 $1$이 공통근이다.

공통근이 $\mathbb{Q}$에 있으면 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)에 의해 차수가 $1$인 공통인수가 있으므로, 공통근이 $\mathbb{Q}$에 있는 것은 $a = -2$일 때뿐이다.
:::

:::exercise[어느 소수로 줄이면 공통인수가 생기는가]
$f = X^2 - 3$과 $g = X^3 + 2X + 3$이 $\mathbb{Z}[X]$의 원소라 하자. 소수 $p$에 대하여 두 다항식의 계수를 $\mathbb{Z}_p$로 옮긴 것을 $\bar f, \bar g \in \mathbb{Z}_p[X]$로 쓴다.

1. $\operatorname{Rem}_f(g)$를 써서 $\mathfrak{R}_{2,3}(f, g)$를 구하라.
2. $\bar f$와 $\bar g$가 차수가 $1$ 이상인 공통인수를 갖는 소수 $p$를 모두 구하라.
3. 2에서 구한 소수마다 $\bar f$와 $\bar g$의 공통근을 $\mathbb{Z}_p$에서 하나 찾아라.
:::

:::solution
**1.** $f$로 나눈 나머지를 구할 때에는 $X^2$을 $3$으로 바꾸어도 된다. $g = X \cdot X^2 + 2X + 3$의 나머지는 $5X + 3$이고, $Xg$의 나머지는 $5X^2 + 3X$의 나머지인 $3X + 15$이다. 따라서
$$
\operatorname{Rem}_f(g) = \begin{pmatrix} 3 & 15 \\ 5 & 3 \end{pmatrix}
$$
이고, [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (1)에 의해 $\mathfrak{R}_{2,3}(f, g) = 9 - 75 = -66$이다.

**2.** 정수 $j$를 $[j]$로 보내는 함수 $\mathbb{Z} \to \mathbb{Z}_p$는 $1$을 $1$로 보내는 환 준동형이다([[evaluation-homomorphism|대입 준동형]]의 (10)). [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 (5)에 의해 $\mathfrak{R}_{2,3}(\bar f, \bar g) = [-66]$이다. $\mathbb{Z}_p$는 체이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)) $\bar f$와 $\bar g$의 최고차계수는 $1$이므로, [[resultant-and-common-factors|종결식과 공통인수]]의 (2)와 (3)에 의해 공통인수가 있는 것은 정확히 $p \mid 66$일 때이다. $66 = 2 \cdot 3 \cdot 11$이므로 $p$는 $2$, $3$, $11$이다.

**3.** $\mathbb{Z}_p$의 원소 $[c]$를 $c$로 줄여 쓴다.

- $p = 2$: $1^2 - 3 = -2 = 0$이고 $1 + 2 + 3 = 6 = 0$이므로 $1$이 공통근이다.
- $p = 3$: $\bar f = X^2$이고 $\bar g = X^3 + 2X$이므로 $0$이 공통근이다.
- $p = 11$: $6^2 - 3 = 33 = 0$이고 $6^3 + 2 \cdot 6 + 3 = 231 = 21 \cdot 11 = 0$이므로 $6$이 공통근이다.
:::

:::exercise[서로를 축으로 삼은 두 포물선]
연립방정식 $y = x^2 - 2$, $x = y^2 - 2$를 종결식으로 푼다. $k$가 체이고 $f = Y - X^2 + 2$, $g = Y^2 - X - 2$가 $k[X, Y]$의 원소라 하자.

1. $f$와 $g$를 $Y$의 다항식으로 보고 만든 $\varrho = \mathfrak{R}_{1,2}(f, g) \in k[X]$를 구하고, $\varrho = (X - 2)(X + 1)(X^2 + X - 1)$임을 확인하라.
2. $k = \mathbb{R}$일 때 $f(x, y) = g(x, y) = 0$인 $(x, y)$를 모두 구하라.
3. $k = \mathbb{Z}_5$일 때는 몇 개인가?
:::

:::solution
**1.** $Y$의 다항식으로 보면 $f = Y - (X^2 - 2)$이다. [[resultant-and-roots|근으로 쓴 종결식]]의 (2)를 정역 $k[X]$에서 $m = 1$, $a = 1$, $r_1 = X^2 - 2$로 쓰면
$$
\begin{aligned}
\varrho &= (X^2 - 2)^2 - X - 2 \\
&= X^4 - 4X^2 - X + 2
\end{aligned}
$$
이다. 한편 $(X - 2)(X + 1) = X^2 - X - 2$이고
$$
\begin{aligned}
&(X^2 - X - 2)(X^2 + X - 1) \\
&\quad = X^4 - 4X^2 - X + 2
\end{aligned}
$$
이다.

**2.** [[elimination-by-resultants|종결식으로 변수 줄이기]]를 $s = 2$, $X_1 = X$, $X_2 = Y$로 쓴다. 그 항목의 (2)에 의해 공통 영점 $(x, y)$에서는 $\varrho(x) = 0$이다. 거꾸로 $\varrho(x) = 0$이라 하자. $Y$에 대한 $f$의 최고차계수는 $1$이고 $f(x, \cdot)$은 일차식이라 $k$에서 분해되므로, 같은 항목의 (3)의 (ii)에 의해 $f(x, y) = g(x, y) = 0$인 $y \in k$가 있다. $f(x, y) = 0$에서 $y = x^2 - 2$이므로 그런 $y$는 하나뿐이다. 곧 공통 영점은 $\varrho$의 근 $x$마다 정확히 하나씩 있다.

$k = \mathbb{R}$이면 $\varrho$의 근은 $2$, $-1$과 $x^2 + x - 1 = 0$의 근
$$
\alpha = \frac{-1 + \sqrt{5}}{2}, \quad \beta = \frac{-1 - \sqrt{5}}{2}
$$
이다. $x = 2$이면 $y = 2$이고 $x = -1$이면 $y = -1$이다. $x^2 + x - 1 = 0$이면 $y = x^2 - 2 = -x - 1$이고, $\alpha + \beta = -1$이므로 $x = \alpha$이면 $y = \beta$, $x = \beta$이면 $y = \alpha$이다. 해는 $(2, 2)$, $(-1, -1)$, $(\alpha, \beta)$, $(\beta, \alpha)$의 넷이다.

**3.** 2의 앞 문단은 $\mathbb{Z}_5$에서도 그대로 맞다. $\mathbb{Z}_5$에서 $X^2 + X - 1 = X^2 - 4X + 4 = (X - 2)^2$이므로 $\varrho = (X - 2)^3(X + 1)$이고, 근은 $2$와 $-1$의 둘이다. $2 \ne -1$이므로 공통 영점은 $(2, 2)$와 $(-1, -1)$의 $2$개이다.
:::

:::exercise[근을 제곱한 수를 근으로 갖는 다항식]
$k$가 체이고 $p \in k[X]$가 차수가 $m \ge 1$인 모닉 다항식이라 하자. $p$의 부정원을 $Y$로 바꾸어 쓴 것을 $p(Y)$라 하고, $k[X]$ 위의 $Y$의 다항식의 종결식
$$
\sigma = \mathfrak{R}_{m,2}(p(Y),\ X - Y^2) \in k[X]
$$
를 생각한다.

1. $E$가 체이고 $\varphi : k \to E$가 $\varphi(1) = 1$인 환 준동형이며 $p^\varphi = (X - \alpha_1) \cdots (X - \alpha_m)$이면 $\sigma^\varphi = (X - \alpha_1^2) \cdots (X - \alpha_m^2)$임을 보여라.
2. $k = \mathbb{Q}$, $p = X^3 + X + 1$일 때 $\sigma$를 구하라.
3. $k = \mathbb{Q}$이고 $m = 2$일 때 $\sigma = p$인 $p$를 모두 구하라.
:::

:::solution
**1.** $\varphi$의 계수 사상은 환 준동형 $k[X] \to E[X]$이다([[evaluation-homomorphism|대입 준동형]]의 (3)). [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 (5)를 이 준동형에 쓰면 $\sigma^\varphi$는 정역 $E[X]$ 위의 두 다항식 $(Y - \alpha_1) \cdots (Y - \alpha_m)$과 $X - Y^2$의 종결식이다. [[resultant-and-roots|근으로 쓴 종결식]]의 (2)를 $a = 1$, $r_i = \alpha_i$로 쓰면 이 값은 $X - Y^2$의 $Y$에 $\alpha_i$를 넣은 $X - \alpha_i^2$들의 곱이다.

**2.** [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (1)을 쓴다. $p(Y)$로 나눈 나머지를 구할 때에는 $Y^3$을 $-Y - 1$로 바꾸어도 된다. $g = X - Y^2$이라 하면
$$
\begin{aligned}
Y^2g &= XY^2 - Y \cdot Y^3, \\
Yg &= XY - Y^3
\end{aligned}
$$
이므로 $Y^2g$, $Yg$, $g$의 나머지는 차례로 $(X + 1)Y^2 + Y$, $(X + 1)Y + 1$, $-Y^2 + X$이다. 따라서
$$
\begin{aligned}
\sigma &= \det \begin{pmatrix} X + 1 & 1 & 0 \\ 0 & X + 1 & 1 \\ -1 & 0 & X \end{pmatrix} \\
&= X(X + 1)^2 - 1 \\
&= X^3 + 2X^2 + X - 1
\end{aligned}
$$
이다.

**3.** $p = X^2 + bX + c$라 하자. $Y^2$을 $-bY - c$로 바꾸면 $g = X - Y^2$의 나머지는 $bY + X + c$이고, $Yg$의 나머지는 $bY^2 + (X + c)Y$의 나머지인 $(X + c - b^2)Y - bc$이다. 따라서
$$
\begin{aligned}
\sigma &= (X + c - b^2)(X + c) + b^2c \\
&= X^2 + (2c - b^2)X + c^2
\end{aligned}
$$
이다. $\sigma = p$인 것은 정확히 $2c - b^2 = b$이고 $c^2 = c$일 때이다. 둘째 식에서 $c = 0$이거나 $c = 1$이다.

- $c = 0$이면 $b^2 + b = 0$이므로 $b = 0$이거나 $b = -1$이다.
- $c = 1$이면 $b^2 + b - 2 = 0$이므로 $b = 1$이거나 $b = -2$이다.

따라서 $p$는 $X^2$, $X^2 - X$, $X^2 + X + 1$, $(X - 1)^2$의 넷이다.
:::

:::exercise[정역 위에서 1을 배수의 합으로 쓰기]
$D$가 정역이고 $f \in D[X]$가 차수가 $m \ge 1$인 모닉 다항식이라 하자. $n \ge 0$이고 $g \in D[X]$는 $0$이거나 차수가 $n$ 이하이다.

1. $uf + vg = 1$인 $u, v \in D[X]$가 있는 것은 정확히 $\mathfrak{R}_{m,n}(f, g)$가 $D$의 가역원일 때임을 보여라.
2. $\mathbb{Z}[X]$에서 $u(X^2 + X + 1) + v(X - a) = 1$인 $u, v \in \mathbb{Z}[X]$가 있는 정수 $a$를 모두 구하고, 그런 $a$마다 $u$, $v$를 하나씩 찾아라.
3. 1에서 "모닉"이라는 가정을 "최고차계수가 $0$이 아니다"로 바꿀 수 없음을 $\mathbb{Z}[X]$의 $f = 2X$, $g = 2X + 1$로 보여라.
:::

:::solution
**1.** 종결식을 $r = \mathfrak{R}_{m,n}(f, g)$로 쓴다.

$r$이 가역원이라 하자. [[resultant-and-common-factors|종결식과 공통인수]]의 (1)에 의해 $u_0f + v_0g = r$인 $u_0, v_0 \in D[X]$가 있다. 양변에 $r^{-1}$을 곱하면 된다.

거꾸로 $uf + vg = 1$이라 하자. $v$가 $0$이거나 차수가 $l$ 이하인 $l \ge 0$을 잡는다. [[resultant-and-roots|근으로 쓴 종결식]]의 (4)의 (i)에 의해
$$
\mathfrak{R}_{m,n+l}(f, gv) = r \cdot \mathfrak{R}_{m,l}(f, v)
$$
이다. $gv - 1 = -uf$이므로 $f \mid gv - 1$이고, [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (3)에 의해 $\operatorname{Rem}_f(gv) = \operatorname{Rem}_f(1) = I_m$이다. 그 항목의 (1)에 의해 왼쪽은 $\det I_m = 1$이다. 따라서 $r$은 $D$의 가역원이다.

**2.** 근으로 쓴 종결식의 (3)에 의해 $\mathfrak{R}_{2,1}(X^2 + X + 1, X - a) = (-1)^2(a^2 + a + 1)$이다. $\mathbb{Z}$의 가역원은 $1$과 $-1$뿐이다([[field|가역원과 체]]의 (2)의 (i)). $a^2 + a + 1 = 1$이면 $a(a + 1) = 0$이므로 $a = 0$이거나 $a = -1$이다. $a(a + 1)$은 이웃한 두 정수의 곱이라 $0$ 이상이므로 $a^2 + a + 1 = -1$일 수 없다. 1에 의해 구하는 $a$는 $0$과 $-1$이다.

- $a = 0$: $(X^2 + X + 1) - (X + 1)X = 1$이므로 $u = 1$, $v = -(X + 1)$이다.
- $a = -1$: $(X^2 + X + 1) - X(X + 1) = 1$이므로 $u = 1$, $v = -X$이다.

**3.** $(-1) \cdot 2X + 1 \cdot (2X + 1) = 1$이므로 $1$은 두 다항식의 배수의 합이다. 그러나 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 (2)에 의해 $\mathfrak{R}_{1,1}(2X, 2X + 1) = 2 \cdot 1 - 0 \cdot 2 = 2$이고, $2$는 $\mathbb{Z}$의 가역원이 아니다.
:::

:::exercise[오차 삼항식의 판별식]
$k$가 체이고 $a, b \in k$이며 $b \ne 0$이라 하자. $f = X^5 + aX + b$이다. 체 $E$와 $\varphi(1) = 1$인 환 준동형 $\varphi : k \to E$가 있어 $f^\varphi$가 $E[X]$에서 일차식 $X - r_i$들의 곱이고 $E$ 안에 중근을 가질 때, $f$가 어떤 체에서 중근을 갖는다고 하자.

1. $Xf' = 5f - (4aX + 5b)$임을 쓰고 $\mathfrak{R}_{5,5}(f, Xf')$를 두 가지로 계산하여
   $$
   \mathfrak{D}(f) = 3125\,b^4 + 256\,a^5
   $$
   임을 보여라.
2. $\mathbb{Q}$ 위의 $X^5 - 5X + 4$의 판별식을 구하고, $\mathbb{Q}$를 부분체로 갖는 체 안에 있는 중근을 모두 찾아라.
3. 소수 $p$에 대하여 $\mathbb{Z}_p[X]$의 $X^5 - X - 1$이 어떤 체에서 중근을 갖는 $p$를 모두 구하라.
:::

:::solution
**1.** $f' = 5X^4 + a$이므로 $Xf' = 5X^5 + aX$이고, 이것은 $5f - 4aX - 5b$와 같다. $f$가 모닉이므로 [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (1)에 의해 둘째 다항식의 형식적 차수는 실제 차수 이상이면 아무 것이나 써도 된다.

첫째 계산. $\frac{5 \cdot 4}{2} = 10$이 짝수이므로 $\mathfrak{D}(f) = \mathfrak{R}_{5,4}(f, f')$이다. [[resultant-and-roots|근으로 쓴 종결식]]의 (4)의 (i)과 (3)에 의해
$$
\begin{aligned}
&\mathfrak{R}_{5,5}(f, Xf') \\
&\quad = \mathfrak{R}_{5,1}(f, X)\,\mathfrak{R}_{5,4}(f, f') \\
&\quad = (-1)^5 f(0)\,\mathfrak{D}(f) \\
&\quad = -b\,\mathfrak{D}(f)
\end{aligned}
$$
이다.

둘째 계산. $f \mid Xf' + (4aX + 5b)$이므로 종결식은 곱하기 사상의 행렬식이다의 (3)과 (1), 그리고 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 (4)에 의해
$$
\begin{aligned}
&\mathfrak{R}_{5,5}(f, Xf') \\
&\quad = \mathfrak{R}_{5,1}(f, -(4aX + 5b)) \\
&\quad = -\mathfrak{R}_{5,1}(f, 4aX + 5b)
\end{aligned}
$$
이다. 마지막 종결식을 $r$이라 하고 $r = 3125b^5 + 256a^5b$임을 보인다.

- $4a \ne 0$일 때: $s = -5b(4a)^{-1}$이라 하면 $4aX + 5b = 4a(X - s)$이고 $r = (-1)^5(4a)^5f(s)$이다. 한편 $(4a)^5s^5 = -3125b^5$이고 $(4a)^5as = -5ab(4a)^4 = -1280a^5b$이며 $(4a)^5b = 1024a^5b$이므로 $(4a)^5f(s) = -3125b^5 - 256a^5b$이다.
- $4a = 0$일 때: $4aX + 5b$는 상수 $5b$이므로 형식적 차수를 $0$으로 두면 $r = \mathfrak{R}_{5,0}(f, 5b) = (5b)^5 = 3125b^5$이다(실베스터 행렬과 종결식의 (2)). 또 $256a^5b = (4a)^4ab = 0$이다.

두 계산에서 $b\,\mathfrak{D}(f) = r = b(3125b^4 + 256a^5)$이고 $b \ne 0$이므로 등식을 얻는다.

**2.** $a = -5$, $b = 4$이면 $3125 \cdot 256 - 256 \cdot 3125 = 0$이다. [[discriminant-of-a-polynomial|다항식의 판별식]]의 (4)에 의해 어떤 체에서 중근이 있다. $r$이 중근이면 [[multiple-roots-and-derivative|중근과 도함수]]의 (1)에 의해 $5r^4 - 5 = 0$이고 $r^5 - 5r + 4 = 0$이다. $\mathbb{Q}$를 부분체로 갖는 체의 표수는 $0$이므로 $r^4 = 1$이고, 둘째 식은 $r - 5r + 4 = 0$이 되어 $r = 1$이다. $1$은 두 식을 만족하므로 같은 항목의 (2)에 의해 중근이다. 중근은 $1$ 하나이다.

**3.** $a = b = -1$이고 $\mathbb{Z}_p$에서 $-1 \ne 0$이므로 1을 쓸 수 있다. 판별식은 $3125 - 256 = 2869$를 $\mathbb{Z}_p$로 옮긴 것이다. 다항식의 판별식의 (4)에 의해 어떤 체에서 중근을 갖는 것은 정확히 $p \mid 2869$일 때이다. $2869 = 19 \cdot 151$이고 $19$와 $151$은 소수이므로 $p$는 $19$와 $151$이다.
:::

:::exercise[부정원의 제곱을 대입한 다항식의 판별식]
$k$가 체이고 $f \in k[X]$가 차수가 $m \ge 1$인 모닉 다항식이라 하자. $f$의 $X$에 $X^2$을 대입한 다항식을 $f(X^2)$으로 쓴다. 이것은 차수가 $2m$인 모닉 다항식이다. 체 $E$와 $\varphi(1) = 1$인 환 준동형 $\varphi : k \to E$가 있어 $f^\varphi$가 $E[X]$에서 일차식 $X - r_i$들의 곱이고 $E$ 안에 중근을 가질 때, $f$가 어떤 체에서 중근을 갖는다고 하자.

1. $r \in k$이면 $\mathfrak{R}_{2m,2}(f(X^2), X^2 - r) = f(r)^2$임을 보여라.
2. $\mathfrak{D}(f(X^2)) = (-4)^m f(0)\,\mathfrak{D}(f)^2$임을 보여라.
3. $f(X^2)$이 어떤 체에서 중근을 갖는 것은 정확히 다음 가운데 하나 이상이 성립할 때임을 보여라: $\operatorname{char} k = 2$이다, $f(0) = 0$이다, $f$가 어떤 체에서 중근을 갖는다.
:::

:::solution
**1.** [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 (3)에 의해 자리를 바꾸어도 부호가 $(-1)^{4m} = 1$이라 값이 같다. $f = (X - r)q + f(r)$인 $q \in k[X]$가 있으므로([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (1)) $X$에 $X^2$을 대입하면 $X^2 - r \mid f(X^2) - f(r)$이다. $f(r)$은 상수이므로 [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (3)에 의해 $\operatorname{Rem}_{X^2 - r}(f(X^2)) = f(r)I_2$이고, 그 항목의 (1)에 의해 종결식은 $\det(f(r)I_2) = f(r)^2$이다.

**2.** [[discriminant-of-a-polynomial|다항식의 판별식]]의 (4)에 의해 체 $E$와 $\varphi(1) = 1$인 환 준동형 $\varphi : k \to E$가 있어 $f^\varphi$는 $E[X]$에서 일차식 $X - r_i$들의 곱이다. 이런 $\varphi$는 단사이고(체의 $0$이 아닌 원소는 가역원이라 $0$으로 가지 않는다), 같은 항목의 (2)에 의해 $\varphi$는 양변을 $f^\varphi$에 대한 양변으로 옮긴다. 그래서 $f = (X - r_1) \cdots (X - r_m)$이고 $r_i \in k$라고 해도 된다. $m$에 대한 귀납법을 쓴다.

$m = 1$이면 $f(X^2) = X^2 - r_1$이고 그 판별식은 다항식의 판별식의 (1)의 (ii)에 의해 $4r_1$이다. $f(0) = -r_1$이고 $\mathfrak{D}(f) = 1$이므로 등식이 성립한다.

$m$에서 성립한다고 하고 $f = f_1 \cdot (X - r)$이며 $f_1$은 $m$개의 일차식의 곱이라 하자. 다항식의 판별식의 (5)와 1에 의해
$$
\begin{aligned}
&\mathfrak{D}(f(X^2)) \\
&\ = \mathfrak{D}(f_1(X^2))\,\mathfrak{D}(X^2 - r)\,f_1(r)^4 \\
&\ = (-4)^m f_1(0)\,\mathfrak{D}(f_1)^2 \cdot 4r \cdot f_1(r)^4
\end{aligned}
$$
이다. 한편 [[resultant-and-roots|근으로 쓴 종결식]]의 (3)에 의해 $\mathfrak{R}_{m,1}(f_1, X - r)^2 = f_1(r)^2$이므로 $\mathfrak{D}(f) = \mathfrak{D}(f_1)f_1(r)^2$이고, $f(0) = -r f_1(0)$이다. 따라서 위의 값은
$$
\begin{aligned}
&(-4)^{m+1} \cdot (-r f_1(0)) \\
&\quad \cdot \bigl(\mathfrak{D}(f_1)f_1(r)^2\bigr)^2
\end{aligned}
$$
이고, 이것은 $(-4)^{m+1}f(0)\,\mathfrak{D}(f)^2$이다.

**3.** 다항식의 판별식의 (4)에 의해 어떤 체에서 중근을 갖는 것은 정확히 판별식이 $0$일 때이다. $k$는 정역이므로 2의 오른쪽이 $0$인 것은 정확히 $(-4)^m = 0$이거나 $f(0) = 0$이거나 $\mathfrak{D}(f) = 0$일 때이다. $(-4)^m = 0$인 것은 정확히 $k$에서 $2 = 0$일 때, 곧 $\operatorname{char} k = 2$일 때이다([[characteristic-of-a-ring|환의 표수]]의 (6)과 (1)).
:::
