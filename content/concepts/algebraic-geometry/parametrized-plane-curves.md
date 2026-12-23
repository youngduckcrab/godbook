---
title: 매개식이 정하는 평면곡선의 예
title_en: Examples of Plane Curves Given by Parametrizations
aliases: [평면곡선의 유리 매개화, 데카르트의 엽선, 매개변수 없애기, rational parametrization of a plane curve, folium of Descartes, eliminating the parameter]
kind: proposition
field: algebraic-geometry
msc: ["14H50", "13P15"]
level: undergrad
summary: 매개변수로 주어진 네 평면곡선의 식을 종결식으로 구한다. 첨점이 있는 삼차곡선, 마디점이 있는 삼차곡선, 원, 데카르트의 엽선이다. 매개식으로 나타나는 점이 그 식의 영점 전부인지를 체마다 확인하고, 빠지는 점과 종결식에 덧붙는 인수를 밝힌다.
requires: [injective-surjective-bijective, field, characteristic-of-a-ring, ring-homomorphism, polynomial-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, evaluation-homomorphism, determinant-over-a-commutative-ring, properties-of-polynomial-rings-in-several-variables, sylvester-matrix-and-resultant, resultant-as-determinant-of-multiplication, resultant-and-common-factors, projective-plane-over-a-field, homogenization, plane-algebraic-curve]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "1.1 Examples, Arclength Parametrization, Example 1의 (d), p.2; Exercises 1.1의 연습문제 1, p.8"
    checked: original
    note: "출처는 실평면의 두 삼차곡선 y² = x³('cuspidal cubic')과 y² = x³ + x²('nodal cubic')의 매개식으로 (t², t³)과 (t² − 1, t(t² − 1))을 들고, 뒤의 것은 직선 y = tx 가 곡선과 만나는 점을 구해 얻는다. 진술 (2), (3)의 매개식과 식이 이것과 같다. 이 항목은 아무 체에서 식을 종결식으로 구하고, 점이 모두 나타나는지를 확인한다. 연습문제 1 은 원에서 점 (−1, 0)을 뺀 것을 Figure 1.11 의 부호 있는 길이 t 로 매개화하게 한다. 그림의 t 는 점 (−1, 0)과 원 위의 점 (x, y)를 잇는 직선이 y축과 만나는 점의 높이이고, 이것은 그 직선의 기울기 y/(x + 1)과 같다. 그래서 (4)의 매개식과 역함수가 그 답이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "7절 Line bundle O(1) on CPⁿ. Maps to projective spaces., 식 (7.2) 뒤의 문단, p.28"
    checked: original
    note: "출처는 원 x² + y² = 1 의 매개식으로 (2t/(t² + 1), (t² − 1)/(t² + 1))을 적고, 이차곡선을 직선으로 매개화하는 예로 든다. (4)의 매개식에서 두 좌표를 맞바꾸고 하나의 부호를 바꾼 것이다."
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, June 2014 절의 Problem 6 (*), source/main.ptx:30675–30681; January 2012 절의 Section II: Rings and Fields, Problem 6 (*), source/main.ptx:31864–31870"
    checked: original
    note: "출처는 아무 체 F 에서 F[x, y]/(y² − x³) 과 F[t², t³] 이 동형인 환임을 보이게 한다. (2)의 곡선과 매개식을 환의 말로 쓴 것이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "4.3 Polynomial tangent vector field, Example 4.10, p.77"
    checked: original
    note: "출처는 y² − x³ = 0 의 편도함수로 특이점이 (0, 0) 하나임을 구하고 'cusp point' 라 부른다. (2)의 곡선이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $D = k[X, Y]$가 부정원이 둘인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $D$ 위의 [[polynomial-ring|다항식환]]의 부정원을 $T$로 쓴다. 종결식 $\mathfrak{R}_{m,n}$은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 것이고, 원소 앞의 정수는 정수배이다. $u, v \in k$이고 $v \ne 0$이면 $uv^{-1}$을 $\frac{u}{v}$로 쓴다. $h \in D$의 $k^2$ 안의 영점은 $h(x, y) = 0$인 $(x, y) \in k^2$이다. $\operatorname{char} k$는 [[characteristic-of-a-ring|환의 표수]]의 것이다. 다음이 성립한다.

1. (매개식으로 나타나는 점) $m, n \ge 0$, $m + n \ge 1$이고 $f, g \in D[T]$는 각각 $0$이거나 $T$에 대한 차수가 $m$, $n$ 이하이며 $h = \mathfrak{R}_{m,n}(f, g) \in D$라 하자. $x, y, t \in k$이고 $f$와 $g$의 $X, Y, T$에 $x, y, t$를 대입한 값이 모두 $0$이면 $h(x, y) = 0$이다. 특히 $a, b, c \in k[T]$에 대하여 $f = cX - a$, $g = cY - b$이면, $c(t) \ne 0$인 모든 $t \in k$에서 점 $\bigl(\frac{a(t)}{c(t)}, \frac{b(t)}{c(t)}\bigr)$은 $h$의 영점이다.
2. (첨점이 있는 삼차곡선)
   $$
   \begin{aligned}
   &\mathfrak{R}_{2,3}(T^2 - X,\ T^3 - Y) \\
   &\quad = Y^2 - X^3
   \end{aligned}
   $$
   이다. $t$를 $(t^2, t^3)$으로 보내는 함수는 $k$에서 $Y^2 - X^3$의 영점 전체로의 [[injective-surjective-bijective|전단사]]이다.
3. (마디점이 있는 삼차곡선)
   $$
   \begin{aligned}
   &\mathfrak{R}_{2,3}(T^2 - 1 - X,\ T^3 - T - Y) \\
   &\quad = Y^2 - X^3 - X^2
   \end{aligned}
   $$
   이다. $t$를 $(t^2 - 1, t^3 - t)$로 보내는 함수는 $k$에서 $Y^2 - X^3 - X^2$의 영점 전체로의 전사이다. $(0, 0)$이 아닌 영점은 정확히 한 $t$에서 나오고, $(0, 0)$은 $t = 1$과 $t = -1$에서만 나온다.
4. (원) $\operatorname{char} k \ne 2$라 하자.
   $$
   \begin{aligned}
   \mathfrak{R}_{2,2}(&(X + 1)T^2 + (X - 1), \\
   &YT^2 - 2T + Y) \\
   ={}& 4(X^2 + Y^2 - 1)
   \end{aligned}
   $$
   이다. $t$를 $\bigl(\frac{1 - t^2}{1 + t^2}, \frac{2t}{1 + t^2}\bigr)$로 보내는 함수는 $1 + t^2 \ne 0$인 $t \in k$ 전체의 집합에서, $X^2 + Y^2 - 1$의 영점 가운데 $(-1, 0)$이 아닌 것 전체로의 전단사이다. 그 역함수는 $(x, y)$를 $\frac{y}{x + 1}$로 보낸다.
5. (데카르트의 엽선) $\operatorname{char} k \ne 3$이라 하고 $E = X^3 + Y^3 - 3XY$라 하자.
   $$
   \begin{aligned}
   &\mathfrak{R}_{1,3}(XT - Y,\ XT^3 - 3T + X) \\
   &\quad = XE
   \end{aligned}
   $$
   이다. $t$를 $\bigl(\frac{3t}{1 + t^3}, \frac{3t^2}{1 + t^3}\bigr)$으로 보내는 함수는 $1 + t^3 \ne 0$인 $t \in k$ 전체의 집합에서 $E$의 영점 전체로의 전단사이다. $y \in k$이고 $y \ne 0$이면 $(0, y)$는 $XE$의 영점이지만 $E$의 영점이 아니다.
6. (무한원점) (2)–(5)의 네 다항식 $Y^2 - X^3$, $Y^2 - X^3 - X^2$, $X^2 + Y^2 - 1$, $E$의 [[homogenization|동차화]]를 [[plane-algebraic-curve|사영평면의 대수곡선]]으로 볼 때, 그 위의 [[projective-plane-over-a-field|무한원점]]은 다음이 전부이다. 처음 둘에서는 $[0 : 1 : 0]$ 하나이다. $X^2 + Y^2 - 1$에서는 $s^2 = -1$인 $s \in k$마다 하나씩 있는 $[1 : s : 0]$이고, $E$에서는 $s^3 = -1$인 $s \in k$마다 하나씩 있는 $[1 : s : 0]$이다.
:::

:::english
Let $k$ be a field, $D = k[X, Y]$ the polynomial ring in two indeterminates, and write $T$ for the indeterminate of the polynomial ring over $D$. The resultant $\mathfrak{R}_{m,n}$ is that of the entry on the Sylvester matrix, and an integer in front of an element means an integer multiple. If $u, v \in k$ and $v \ne 0$, we write $\frac{u}{v}$ for $uv^{-1}$. A zero of $h \in D$ in $k^2$ is a pair $(x, y) \in k^2$ with $h(x, y) = 0$. We write $\operatorname{char} k$ for the characteristic. The following hold.

1. (Points given by the parametrization) Let $m, n \ge 0$ with $m + n \ge 1$, let $f, g \in D[T]$ be zero or of degree at most $m$ and $n$ in $T$, respectively, and let $h = \mathfrak{R}_{m,n}(f, g) \in D$. If $x, y, t \in k$ and both $f$ and $g$ take the value $0$ when $x, y, t$ are substituted for $X, Y, T$, then $h(x, y) = 0$. In particular, if $f = cX - a$ and $g = cY - b$ with $a, b, c \in k[T]$, then for every $t \in k$ with $c(t) \ne 0$ the point $\bigl(\frac{a(t)}{c(t)}, \frac{b(t)}{c(t)}\bigr)$ is a zero of $h$.
2. (A cubic with a cusp) We have
   $$
   \begin{aligned}
   &\mathfrak{R}_{2,3}(T^2 - X,\ T^3 - Y) \\
   &\quad = Y^2 - X^3.
   \end{aligned}
   $$
   The function sending $t$ to $(t^2, t^3)$ is a bijection from $k$ onto the set of zeros of $Y^2 - X^3$.
3. (A cubic with a node) We have
   $$
   \begin{aligned}
   &\mathfrak{R}_{2,3}(T^2 - 1 - X,\ T^3 - T - Y) \\
   &\quad = Y^2 - X^3 - X^2.
   \end{aligned}
   $$
   The function sending $t$ to $(t^2 - 1, t^3 - t)$ is a surjection from $k$ onto the set of zeros of $Y^2 - X^3 - X^2$. A zero other than $(0, 0)$ comes from exactly one $t$, and $(0, 0)$ comes only from $t = 1$ and $t = -1$.
4. (The circle) Let $\operatorname{char} k \ne 2$. Then
   $$
   \begin{aligned}
   \mathfrak{R}_{2,2}(&(X + 1)T^2 + (X - 1), \\
   &YT^2 - 2T + Y) \\
   ={}& 4(X^2 + Y^2 - 1).
   \end{aligned}
   $$
   The function sending $t$ to $\bigl(\frac{1 - t^2}{1 + t^2}, \frac{2t}{1 + t^2}\bigr)$ is a bijection from the set of all $t \in k$ with $1 + t^2 \ne 0$ onto the set of zeros of $X^2 + Y^2 - 1$ other than $(-1, 0)$. Its inverse sends $(x, y)$ to $\frac{y}{x + 1}$.
5. (The folium of Descartes) Let $\operatorname{char} k \ne 3$ and put $E = X^3 + Y^3 - 3XY$. Then
   $$
   \begin{aligned}
   &\mathfrak{R}_{1,3}(XT - Y,\ XT^3 - 3T + X) \\
   &\quad = XE.
   \end{aligned}
   $$
   The function sending $t$ to $\bigl(\frac{3t}{1 + t^3}, \frac{3t^2}{1 + t^3}\bigr)$ is a bijection from the set of all $t \in k$ with $1 + t^3 \ne 0$ onto the set of zeros of $E$. If $y \in k$ and $y \ne 0$, then $(0, y)$ is a zero of $XE$ but not of $E$.
6. (Points at infinity) Regard the homogenizations of the four polynomials $Y^2 - X^3$, $Y^2 - X^3 - X^2$, $X^2 + Y^2 - 1$ and $E$ of 2–5 as algebraic curves in the projective plane. The points at infinity on them are exactly the following. On the first two there is only $[0 : 1 : 0]$. On $X^2 + Y^2 - 1$ they are the points $[1 : s : 0]$, one for each $s \in k$ with $s^2 = -1$, and on $E$ they are the points $[1 : s : 0]$, one for each $s \in k$ with $s^3 = -1$.
:::

## 직관

매개식은 $t$를 넣으면 점이 나오는 식이고, 방정식은 점을 넣으면 곡선 위에 있는지 알려 주는 식입니다. 앞의 것에서 뒤의 것을 얻으려면 $x = \frac{a(t)}{c(t)}$와 $y = \frac{b(t)}{c(t)}$에서 $t$를 없애야 합니다. 분모를 옮기면 $t$에 대한 두 다항식이 되고, 두 다항식에 공통근이 있는지를 종결식이 알려 줍니다.

네 예의 매개식은 모두 같은 그림에서 나옵니다. 곡선 위의 한 점을 정하고 그 점을 지나는 직선을 돌리면, 직선은 곡선과 많아야 한 점에서 더 만납니다. $t$는 그 직선의 기울기입니다. (2), (3), (5)에서는 원점을 지나는 직선 $y = tx$이고, (4)에서는 $(-1, 0)$을 지나는 직선 $y = t(x + 1)$입니다. 그래서 기울기 $\frac{y}{x}$나 $\frac{y}{x + 1}$로 $t$를 되찾습니다.

종결식이 주는 것은 (1)의 한 방향뿐입니다. 매개식의 점은 모두 영점이지만, 영점이 모두 매개식에서 나오는지는 따로 확인해야 합니다. 원에서는 한 점이 빠지고, 엽선에서는 고른 두 다항식 때문에 직선 $x = 0$이 통째로 덧붙습니다.

## 증명

:::idea
종결식은 나눈 나머지의 행렬이나 실베스터 행렬을 첫째 열로 전개해 계산한다. 점이 모두 나타나는지는 기울기로 $t$를 되찾아 직접 대입한다.
:::

:::hint
$T^2$을 $X$로 바꾸면 $T^3 - Y$를 $T^2 - X$로 나눈 나머지가 나옵니다. (3)에서는 $T^2$을 무엇으로 바꿉니까?
:::

:::hint
$x \ne 0$인 영점에서 $t = \frac{y}{x}$로 두고 $y = tx$를 식에 넣어 보십시오. $1 + t^3 = 0$일 수 있습니까?
:::

:::proof
$D$는 정역이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)).

**(1)** [[resultant-and-common-factors|종결식과 공통인수]]의 (1)에 의해 $D[T]$에서 $uf + vg = h$인 $u, v \in D[T]$가 있다. $x$, $y$를 대입하는 환 준동형 $D \to k$([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2))를 거쳐 $T$에 $t$를 대입하는 함수 $D[T] \to k$는 [[ring-homomorphism|환 준동형]]이다([[evaluation-homomorphism|대입 준동형]]의 (6)). 이것을 양변에 쓰면 $h(x, y) = 0$이다. $f = cX - a$이고 $x = \frac{a(t)}{c(t)}$이면 대입한 값은 $c(t)x - a(t) = 0$이고, $g$에서도 같다.

**(2)** $T^2 - X$는 모닉이므로 [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]의 (1)을 쓴다. $T^3 - Y$를 $T^2 - X$로 나눈 나머지는 $XT - Y$이고, 여기에 $T$를 곱한 것의 나머지는 $-YT + X^2$이다. 따라서 종결식은
$$
\det \begin{pmatrix} -Y & X^2 \\ X & -Y \end{pmatrix} = Y^2 - X^3
$$
이다. (1)에 의해, 또는 직접 $(t^3)^2 = (t^2)^3$이므로, $(t^2, t^3)$은 영점이다. $(x, y)$가 영점이라 하자. $x = 0$이면 $y^2 = 0$이므로 $y = 0$이고, $t^2 = 0$인 $t$는 $0$뿐이다. $x \ne 0$이라 하자. $t^2 = x$, $t^3 = y$이면 $tx = y$이므로 $t = \frac{y}{x}$뿐이고, 거꾸로 이 $t$에서 $t^2 = \frac{y^2}{x^2} = \frac{x^3}{x^2} = x$, $t^3 = tx = y$이다.

**(3)** $T^2$을 $X + 1$로 바꾸면 $T^3 - T - Y$의 나머지는 $(X + 1)T - T - Y = XT - Y$이고, 여기에 $T$를 곱한 것의 나머지는 $-YT + X(X + 1)$이다. 따라서 종결식은
$$
\begin{aligned}
&\det \begin{pmatrix} -Y & X(X + 1) \\ X & -Y \end{pmatrix} \\
&\quad = Y^2 - X^3 - X^2
\end{aligned}
$$
이다. (1)에 의해 $(t^2 - 1, t^3 - t)$는 영점이다. $(x, y)$가 영점이라 하자. $x = 0$이면 $y = 0$이고, $t^2 - 1 = 0$인 $t$는 $1$과 $-1$뿐이며 이때 $t^3 - t = t(t^2 - 1) = 0$이다. $x \ne 0$이라 하자. $x = t^2 - 1$, $y = t(t^2 - 1)$이면 $t = \frac{y}{x}$뿐이다. 거꾸로 이 $t$에서 $t^2 = \frac{x^3 + x^2}{x^2} = x + 1$이므로 $t^2 - 1 = x$이고 $t^3 - t = tx = y$이다.

**(4)** 실베스터 행렬은
$$
\begin{pmatrix} X + 1 & 0 & X - 1 & 0 \\ 0 & X + 1 & 0 & X - 1 \\ Y & -2 & Y & 0 \\ 0 & Y & -2 & Y \end{pmatrix}
$$
이다. [[determinant-over-a-commutative-ring|첫째 열로 전개]]하면 행렬식은 $(X + 1)\delta_1 + Y\delta_2$이고, $\delta_1$과 $\delta_2$는 첫째 열과 각각 첫째 행, 셋째 행을 지운 $3 \times 3$ 행렬의 행렬식이다. 이 둘도 첫째 열로 전개하면
$$
\begin{aligned}
\delta_1 &= (X + 1)Y^2 + 2 \cdot 2(X - 1) \\
&\quad - Y \cdot (X - 1)Y \\
&= 2Y^2 + 4(X - 1), \\
\delta_2 &= -(X + 1) \cdot (X - 1)Y \\
&\quad + Y \cdot (X - 1)^2 \\
&= -2(X - 1)Y
\end{aligned}
$$
이다. 따라서 종결식은
$$
\begin{aligned}
&2(X + 1)Y^2 + 4(X^2 - 1) \\
&\quad - 2(X - 1)Y^2 \\
&= 4(X^2 + Y^2 - 1)
\end{aligned}
$$
이다.

$c = 1 + T^2$, $a = 1 - T^2$, $b = 2T$이면 $cX - a$와 $cY - b$가 진술의 두 다항식이다. $1 + t^2 \ne 0$이고 $(x, y)$가 $t$의 상이면 (1)에 의해 $4(x^2 + y^2 - 1) = 0$이고, 표수가 $2$가 아니므로 $x^2 + y^2 = 1$이다. 또 $x + 1 = \frac{2}{1 + t^2} \ne 0$이므로 $(x, y) \ne (-1, 0)$이고 $\frac{y}{x + 1} = t$이다. 거꾸로 $x^2 + y^2 = 1$이고 $(x, y) \ne (-1, 0)$이라 하자. $x = -1$이면 $y^2 = 0$이므로 $x \ne -1$이다. $t = \frac{y}{x + 1}$로 두면 $y^2 = (1 - x)(1 + x)$이므로 $t^2 = \frac{1 - x}{1 + x}$이고
$$
\begin{aligned}
1 + t^2 &= \frac{2}{1 + x} \ne 0, \\
1 - t^2 &= \frac{2x}{1 + x}
\end{aligned}
$$
이다. 따라서 $\frac{1 - t^2}{1 + t^2} = x$이고 $\frac{2t}{1 + t^2} = t(1 + x) = y$이다.

**(5)** 실베스터 행렬은
$$
\begin{pmatrix} X & -Y & 0 & 0 \\ 0 & X & -Y & 0 \\ 0 & 0 & X & -Y \\ X & 0 & -3 & X \end{pmatrix}
$$
이다. 첫째 열로 전개하면
$$
\begin{aligned}
&X \cdot X(X^2 - 3Y) - X \cdot (-Y)^3 \\
&\quad = X(X^3 - 3XY + Y^3)
\end{aligned}
$$
이다. 첫째 항은 첫째 행과 첫째 열을 지운 행렬을 다시 첫째 열로 전개한 것이다. 둘째 항의 행렬은 넷째 행과 첫째 열을 지운 것이고, 그 행렬식은 첫째 열로 전개하면 $(-Y)^3 - X \cdot 0 = -Y^3$이다.

$1 + t^3 \ne 0$이고 $(x, y)$가 $t$의 상이라 하자. $y = tx$이고 $(1 + t^3)x = 3t$이므로
$$
\begin{aligned}
x^3 + y^3 &= x^2 \cdot (1 + t^3)x \\
&= 3tx^2 = 3xy
\end{aligned}
$$
이다. $t = 0$이면 상은 $(0, 0)$이다. $t \ne 0$이면 표수가 $3$이 아니므로 $x \ne 0$이고 $t = \frac{y}{x}$이다. 그러므로 이 함수는 단사이다. $(x, y)$가 $E$의 영점이라 하자. $x = 0$이면 $y^3 = 0$이므로 $(0, 0)$이고 $t = 0$의 상이다. $x \ne 0$이면 $t = \frac{y}{x}$로 두고 $y = tx$를 넣어 $x^3(1 + t^3) = 3tx^2$, 곧 $x(1 + t^3) = 3t$를 얻는다. $1 + t^3 = 0$이면 $3t = 0$이고 $t = 0$이 되어 $1 = 0$이라는 모순이 나온다. 따라서 $1 + t^3 \ne 0$이고 $x = \frac{3t}{1 + t^3}$, $y = tx = \frac{3t^2}{1 + t^3}$이다. 끝으로 $E(0, y) = y^3$이다.

**(6)** 사영평면의 대수곡선의 (1)에 의해 $f^{\mathrm{h}}$ 위의 무한원점은 차수가 가장 높은 동차 부분의 값이 $0$인 $[x : y : 0]$이다. 그 부분은 차례로 $-X^3$, $-X^3$, $X^2 + Y^2$, $X^3 + Y^3$이다. 처음 둘에서는 $x = 0$이다. 나머지 둘에서 $x = 0$이면 $y = 0$이 되므로 $x \ne 0$이고, 대표를 $x = 1$이 되게 잡으면 $y^2 = -1$이거나 $y^3 = -1$이다.
:::

## 예시와 반례

:::example[$(X + 1)T - Y$를 쓴 원의 종결식]
(4)에서 $f = (X + 1)T^2 + (X - 1)$은 그대로 두고 둘째 다항식 대신 기울기를 나타내는 $(X + 1)T - Y$를 쓸 수도 있습니다. 실베스터 행렬의 첫째 열은 $X + 1$, $0$, $X + 1$이고
$$
\begin{aligned}
&\mathfrak{R}_{1,2}((X + 1)T - Y,\ f) \\
&\ = \det \begin{pmatrix} X + 1 & -Y & 0 \\ 0 & X + 1 & -Y \\ X + 1 & 0 & X - 1 \end{pmatrix} \\
&\ = (X + 1)(X^2 + Y^2 - 1)
\end{aligned}
$$
입니다. 이번에는 직선 $x = -1$이 덧붙습니다. $x = -1$에서 두 다항식의 $T$에 대한 가장 높은 항의 계수가 함께 $0$이 되기 때문입니다.
:::

:::example[$\mathbb{Z}_7$ 위의 원과 엽선의 점]
$\mathbb{Z}_7$에서 제곱은 $0, 1, 2, 4$이고 $-1 = 6$은 제곱이 아닙니다. 따라서 (4)의 $t$는 일곱 개 모두이고, 원 $x^2 + y^2 = 1$의 점은 $(-1, 0)$까지 여덟 개입니다. 무한원점은 없습니다. 세제곱해서 $-1$이 되는 것은 $3, 5, 6$이므로 (5)의 $t$는 $0, 1, 2, 4$이고, 엽선의 점은 $(0, 0)$, $(5, 5)$, $(3, 6)$, $(6, 3)$의 넷입니다. 무한원점은 $[1 : 3 : 0]$, $[1 : 5 : 0]$, $[1 : 6 : 0]$의 셋입니다.
:::

:::counterexample[$(-1, 0)$은 원의 매개식에서 나오지 않는다]
$k = \mathbb{R}$이면 $1 + t^2$은 늘 양수라 모든 실수를 $t$로 쓸 수 있지만, $\frac{1 - t^2}{1 + t^2} = -1$이면 $1 = -1$이 되어 $(-1, 0)$은 나오지 않습니다. 이 점을 지나는 직선 가운데 기울기가 없는 $x = -1$은 원과 이 점에서만 만납니다. 사영직선의 점 $[s : t]$를 $[s^2 - t^2 : 2st : s^2 + t^2]$으로 보내면 $[0 : 1]$이 $[-1 : 0 : 1]$로 가서 빠진 점이 채워집니다.
:::

:::counterexample[표수가 $2$일 때의 (4)의 매개식]
$\operatorname{char} k = 2$이면 $1 - t^2 = 1 + t^2$이고 $2t = 0$이므로 모든 $t$가 $(1, 0)$으로 갑니다. 종결식 $4(X^2 + Y^2 - 1)$도 $0$입니다. 이때 $X^2 + Y^2 - 1 = (X + Y + 1)^2$이어서 영점은 직선 $x + y + 1 = 0$의 점입니다.
:::

## 확인 질문

:::check[(3)에서 $\operatorname{char} k = 2$이면 $(0, 0)$은 몇 개의 $t$에서 나옵니까?]
하나입니다. $1 = -1$이기 때문입니다. 이때 (3)의 함수는 전단사이고, $k$가 원소가 $q$개인 유한체이면 영점은 $q$개입니다. $\operatorname{char} k \ne 2$이고 $k$가 원소가 $q$개인 유한체이면 $1$과 $-1$이 같은 점으로 가므로 영점은 $q - 1$개입니다.
:::

:::check[$\operatorname{char} k = 3$이면 (5)의 매개식은 무엇이 됩니까?]
$3t = 0$이므로 모든 $t$가 $(0, 0)$으로 갑니다. 그런데 $E = X^3 + Y^3 = (X + Y)^3$이므로 $E$의 영점은 직선 $x + y = 0$의 점 전체이고, 매개식은 그 가운데 하나만 줍니다. 전사가 아니므로 (5)의 가정이 필요합니다.
:::
