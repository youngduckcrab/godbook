---
title: 벡터장의 리 괄호
title_en: Lie Bracket of Vector Fields
aliases: [리 괄호, 벡터장의 교환자, Lie bracket, commutator of vector fields]
kind: proposition
field: control-theory
msc: ["93B27", "53B99"]
level: undergrad
summary: 두 벡터장에서 새 벡터장을 만드는 리 괄호를 정하고, 함수를 두 벡터장을 따라 차례로 미분할 때 생기는 차가 괄호를 따른 미분임을 보인다. 매개된 곡면에 접하는 두 벡터장의 괄호는 다시 그 곡면에 접한다.
requires: [open-set-in-metric-space, smooth-map-on-a-subset, total-derivative, jacobian-matrix, derivative-along-solutions, symmetry-of-mixed-partial-derivatives, chain-rule-for-total-derivative, rules-for-k-times-continuously-differentiable-maps, kernel-of-transpose-product, transpose]
proof: full
sources:
  - ref: simic-geometric-control-theory
    loc: "2.1절, Definition 2.1 과 그 아래의 식, p.5"
    checked: original
    note: "출처는 다양체 위의 벡터장의 괄호를 함수를 미분하는 작용으로 정하고 좌표로 쓴 식을 그 아래에 적는다. 이 항목은 ℝⁿ 의 열린집합에서 좌표로 쓴 식을 정의로 삼고 함수에 대한 식을 (2)로 증명한다."
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.2.3 소절, p.27"
    checked: original
    note: "출처는 (2)의 식과 좌표로 쓴 식을 나란히 정의로 적는다. 괄호의 부호는 이 항목과 같다. (3)의 매개된 곡면에 대한 진술은 이 쪽에 없다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. [[smooth-map-on-a-subset|매끄러운]] 사상 $X : \Omega \to \mathbb{R}^n$을 $\Omega$ 위의 **매끄러운 벡터장**이라 한다. $DX(x)$는 $x$에서의 [[total-derivative|전미분]]이고, 그 행렬인 [[jacobian-matrix|야코비 행렬]]도 같은 기호로 쓴다. 매끄러운 함수 $h : \Omega \to \mathbb{R}$와 매끄러운 벡터장 $X$에 대하여
$$
L_Xh(x) = \langle \operatorname{grad} h(x), X(x) \rangle
$$
라 하고 $L_Xh$를 $X$를 따른 $h$의 도함수라 한다. 이것은 $x' = X(x)$의 [[derivative-along-solutions|해를 따른 도함수]] $h_X$와 같은 함수이고 다시 매끄럽다.

**리 괄호.** $\Omega$ 위의 매끄러운 벡터장 $X$, $Y$에 대하여
$$
\begin{aligned}
[X, Y](x) &= DY(x)X(x) \\
&\quad - DX(x)Y(x)
\end{aligned}
$$
로 정한 $[X, Y] : \Omega \to \mathbb{R}^n$을 벡터장 $X$와 $Y$의 **리 괄호**(Lie bracket)라 한다.

$X$, $Y$, $Z$가 $\Omega$ 위의 매끄러운 벡터장이고 $g, h : \Omega \to \mathbb{R}$가 매끄러우면 다음이 성립한다.

1. (계산 규칙)
   - (i) $[X, Y]$는 매끄러운 벡터장이다. $[X, Y]$는 $X$와 $Y$ 각각에 대하여 선형이고 $[Y, X] = -[X, Y]$이다.
   - (ii) (야코비 항등식)
     $$
     \begin{aligned}
     &[X, [Y, Z]] + [Y, [Z, X]] \\
     &\quad + [Z, [X, Y]] = 0
     \end{aligned}
     $$
     이다.
   - (iii) $[X, gY] = g[X, Y] + (L_Xg)Y$이다.
2. (함수를 미분하는 차례) $L_X(L_Yh) - L_Y(L_Xh) = L_{[X, Y]}h$이다.
3. (접하는 벡터장) $k$는 자연수이고 $U \subseteq \mathbb{R}^k$는 열린집합이며, $G : U \to \mathbb{R}^n$은 매끄럽고 모든 $t \in U$에서 $G(t) \in \Omega$이고 $DG(t)$가 단사라 하자. 모든 $t \in U$에서 $X(G(t))$와 $Y(G(t))$가 $\operatorname{Ran} DG(t)$에 들면, 모든 $t \in U$에서 $[X, Y](G(t))$도 $\operatorname{Ran} DG(t)$에 든다.
4. (선형 벡터장) $A$, $B$가 $n \times n$ 실행렬이고 $\Omega = \mathbb{R}^n$, $X(x) = Ax$, $Y(x) = Bx$이면 $[X, Y](x) = (BA - AB)x$이다.
:::

:::english
Let $n$ be a natural number and $\Omega$ an open subset of $\mathbb{R}^n$. A smooth map $X : \Omega \to \mathbb{R}^n$ is called a **smooth vector field** on $\Omega$. $DX(x)$ is the total derivative at $x$, and we use the same symbol for its matrix, the Jacobian matrix. For a smooth function $h : \Omega \to \mathbb{R}$ and a smooth vector field $X$ we put
$$
L_Xh(x) = \langle \operatorname{grad} h(x), X(x) \rangle
$$
and call $L_Xh$ the derivative of $h$ along $X$. It is the same function as the derivative $h_X$ along solutions of $x' = X(x)$, and it is again smooth.

**Lie bracket.** For smooth vector fields $X$, $Y$ on $\Omega$, the map $[X, Y] : \Omega \to \mathbb{R}^n$ given by
$$
\begin{aligned}
[X, Y](x) &= DY(x)X(x) \\
&\quad - DX(x)Y(x)
\end{aligned}
$$
is called the **Lie bracket** of the vector fields $X$ and $Y$.

If $X$, $Y$, $Z$ are smooth vector fields on $\Omega$ and $g, h : \Omega \to \mathbb{R}$ are smooth, the following hold.

1. (Rules)
   - (i) $[X, Y]$ is a smooth vector field. It is linear in each of $X$ and $Y$, and $[Y, X] = -[X, Y]$.
   - (ii) (Jacobi identity)
     $$
     \begin{aligned}
     &[X, [Y, Z]] + [Y, [Z, X]] \\
     &\quad + [Z, [X, Y]] = 0.
     \end{aligned}
     $$
   - (iii) $[X, gY] = g[X, Y] + (L_Xg)Y$.
2. (Order of differentiation) $L_X(L_Yh) - L_Y(L_Xh) = L_{[X, Y]}h$.
3. (Tangent fields) Let $k$ be a natural number, $U \subseteq \mathbb{R}^k$ open, and $G : U \to \mathbb{R}^n$ smooth, with $G(t) \in \Omega$ and $DG(t)$ injective for all $t \in U$. If $X(G(t))$ and $Y(G(t))$ lie in $\operatorname{Ran} DG(t)$ for all $t \in U$, then $[X, Y](G(t))$ also lies in $\operatorname{Ran} DG(t)$ for all $t \in U$.
4. (Linear fields) If $A$, $B$ are real $n \times n$ matrices, $\Omega = \mathbb{R}^n$, $X(x) = Ax$ and $Y(x) = Bx$, then $[X, Y](x) = (BA - AB)x$.
:::

## 직관

자동차는 옆으로 움직이지 못하지만, 앞으로 가기와 방향 돌리기를 번갈아 하면 결국 옆자리에 들어갑니다. 두 가지 움직임을 섞었을 때 둘 중 어느 것도 아닌 방향이 새로 생기는 셈입니다. 리 괄호는 그 새 방향을 계산하는 식입니다.

$DY(x)X(x)$는 $X$를 따라 움직일 때 화살표 $Y$가 바뀌는 빠르기이고, $DX(x)Y(x)$는 $Y$를 따라 움직일 때 화살표 $X$가 바뀌는 빠르기입니다. 두 벡터장이 모두 상수이면 어느 쪽도 바뀌지 않으므로 괄호는 $0$입니다. $X$를 먼저 따라가는 것과 $Y$를 먼저 따라가는 것의 차이가 이 식으로 나타난다는 것은 다음 항목에서 봅니다.

(3)은 괄호로도 벗어날 수 없는 경우를 말합니다. 두 화살표가 어떤 곡면 위에서 늘 곡면에 접하면, 두 움직임을 섞어 얻는 새 방향도 그 곡면에 접합니다. 곡면 위의 한 점에서만 접하는 것으로는 부족하고, 곡면의 모든 점에서 접해야 합니다.

기호를 하나 조심해야 합니다. [[poisson-bracket|푸아송 괄호]]의 (6)에 나온 벡터장의 괄호는 여기의 것과 부호까지 같습니다. 그런데 행렬의 괄호를 $AB - BA$로 정하면, (4)의 벡터장의 괄호는 그 행렬이 주는 벡터장과 부호가 반대입니다.

## 증명

:::idea
(2)는 곱의 미분과 혼합 편도함수의 대칭이다. 좌표 함수를 넣으면 벡터장이 다시 나오므로 야코비 항등식은 (2)에서 따라 나온다. (3)은 $X$와 $Y$를 $U$ 위의 벡터장으로 끌어내려 미분한다.
:::

:::hint
$i$번째 좌표 함수를 $h$로 넣으면 $L_Xh$는 $X$의 $i$번째 성분이다.
:::

:::hint
(3)에서 $X(G(t)) = DG(t)a(t)$인 $a(t)$를 $t$의 매끄러운 함수로 적는 식을 찾는다. $DG(t)^TDG(t)$가 가역이다.
:::

:::proof
$X$, $Y$의 성분을 $X_i$, $Y_i$로 쓴다. $L_Xh = X_1\,\partial_1h + \cdots + X_n\,\partial_nh$이므로 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (4)에 의해 $L_Xh$는 매끄럽다. $[X, Y]$의 $i$번째 성분은
$$
\begin{aligned}
[X, Y]_i &= \langle \operatorname{grad} Y_i, X \rangle \\
&\quad - \langle \operatorname{grad} X_i, Y \rangle \\
&= L_XY_i - L_YX_i \qquad (1)
\end{aligned}
$$
이다.

**(1)의 (i)와 (iii)** 식 (1)의 오른쪽이 매끄러우므로 $[X, Y]$는 매끄럽다. $L_XY_i$는 $X$에 대하여, 또 $Y_i$에 대하여 선형이므로 $[X, Y]$는 각각에 대하여 선형이다. $X$와 $Y$를 맞바꾸면 부호가 바뀐다. 또 $\operatorname{grad}(gY_i) = g\operatorname{grad} Y_i + Y_i\operatorname{grad} g$이므로
$$
\begin{aligned}
[X, gY]_i &= L_X(gY_i) - L_{gY}X_i \\
&= gL_XY_i + (L_Xg)Y_i \\
&\quad - gL_YX_i \\
&= g[X, Y]_i + (L_Xg)Y_i
\end{aligned}
$$
이다.

**(2)** $i$와 $j$는 $1$부터 $n$까지의 번호이다. $L_Yh$는 $Y_j\,\partial_jh$를 모든 $j$에 대하여 더한 것이므로, $L_X(L_Yh)$는
$$
X_i\,(\partial_iY_j)\,\partial_jh + X_iY_j\,\partial_i\partial_jh
$$
를 모든 $i$, $j$에 대하여 더한 것이다. $L_Y(L_Xh)$는 여기서 $X$와 $Y$를 맞바꾼 것이다. $h$는 두 번 연속미분가능하므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_i\partial_jh = \partial_j\partial_ih$이고, 따라서 둘째 항들의 합은 두 식에서 같다. 두 식을 빼면 $\partial_jh$의 계수는 $L_XY_j - L_YX_j$이고, 식 (1)에 의해 $[X, Y]_j$이다. 곧 차는 $L_{[X, Y]}h$이다.

**(1)의 (ii)** 매끄러운 함수 $h$에 대하여 (2)를 되풀이해 쓰면
$$
\begin{aligned}
&L_{[X, [Y, Z]]}h \\
&\quad = L_XL_YL_Zh - L_XL_ZL_Yh \\
&\qquad - L_YL_ZL_Xh + L_ZL_YL_Xh
\end{aligned}
$$
이다. $X$, $Y$, $Z$를 돌려 가며 바꾼 세 식을 더하면, 여섯 가지 차례의 $L_{\cdot}L_{\cdot}L_{\cdot}h$가 각각 한 번은 더해지고 한 번은 빼진다. 따라서 (ii)의 왼쪽 벡터장을 $S$라 하면 모든 매끄러운 $h$에서 $L_Sh = 0$이다. $h$가 $i$번째 좌표 함수이면 $L_Sh = S_i$이므로 $S = 0$이다.

**(3)** $DG(t)$가 단사이므로 야코비 행렬 $DG(t)$의 열은 일차독립이고, [[kernel-of-transpose-product|AᵀA 의 핵과 가역성]]의 (4)에 의해 $DG(t)^TDG(t)$는 가역이다. 여기서 $DG(t)^T$는 [[transpose|전치행렬]]이다. $t \in U$에 대하여
$$
\begin{aligned}
a(t) &= (DG(t)^TDG(t))^{-1} \\
&\qquad \cdot DG(t)^TX(G(t))
\end{aligned}
$$
라 하고, $X$ 자리에 $Y$를 둔 것을 $b(t)$라 하자. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (5), (8)에 의해 $a, b : U \to \mathbb{R}^k$는 매끄럽다. 가정에 의해 $X(G(t)) = DG(t)c$인 $c \in \mathbb{R}^k$가 있고, 이것을 $a(t)$의 식에 넣으면 $a(t) = c$이다. $Y$도 같으므로
$$
\begin{aligned}
X(G(t)) &= DG(t)a(t), \\
Y(G(t)) &= DG(t)b(t) \qquad (2)
\end{aligned}
$$
이다. 식 (2)의 둘째 등식의 $i$번째 성분은 $\partial_jG_i(t)\,b_j(t)$를 $1 \le j \le k$에 대하여 더한 것이다. 이것을 $t$에서 $a(t)$ 방향으로 미분한다. 왼쪽은 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $DY(G(t))DG(t)a(t) = DY(G(t))X(G(t))$의 $i$번째 성분이다. 오른쪽은
$$
q_i(a, b) + (DG(t)\,Db(t)a(t))_i
$$
이고, $q_i(a, b)$는 $\partial_l\partial_jG_i(t)\,a_l(t)\,b_j(t)$를 모든 $l$, $j$에 대하여 더한 것이다. $X$와 $Y$의 자리를 바꾸면 $DX(G(t))Y(G(t))$의 $i$번째 성분은 $q_i(b, a) + (DG(t)\,Da(t)b(t))_i$이다. 혼합 편도함수의 대칭의 (2)에 의해 $q_i(a, b) = q_i(b, a)$이므로, 두 식을 빼면
$$
\begin{aligned}
&[X, Y](G(t)) \\
&\quad = DG(t)\bigl(Db(t)a(t) - Da(t)b(t)\bigr)
\end{aligned}
$$
이다. 오른쪽은 $\operatorname{Ran} DG(t)$의 원소이다.

**(4)** $DX(x) = A$, $DY(x) = B$이므로 $[X, Y](x) = BAx - ABx$이다.
:::

## 예시와 반례

:::example[두 방향으로 셋째 방향 만들기]
$\mathbb{R}^3$에서 $X(x) = (1, 0, -x_2)$, $Y(x) = (0, 1, x_1)$이라 합시다. $DY(x)X(x) = (0, 0, 1)$이고 $DX(x)Y(x) = (0, 0, -1)$이므로 $[X, Y](x) = (0, 0, 2)$입니다. 두 벡터장만으로는 어느 점에서나 두 방향밖에 없지만, 괄호를 더하면 세 방향이 모두 나옵니다.
:::

:::example[축을 중심으로 한 회전]
$\mathbb{R}^3$에서 $X(x) = (0, -x_3, x_2)$와 $Y(x) = (x_3, 0, -x_1)$은 첫째 축과 둘째 축을 중심으로 도는 벡터장입니다. (4)로 계산하면 $[X, Y](x) = (x_2, -x_1, 0)$이고, 이것은 셋째 축을 중심으로 거꾸로 도는 벡터장입니다. 세 벡터장은 모두 원점을 중심으로 하는 구면에 접합니다. 구면의 한 조각을 $G$로 매개하면 (3)이 말하는 상황입니다.
:::

:::counterexample[한 점에서만 접하는 벡터장]
$\mathbb{R}^3$에서 $X(x) = (1, 0, 0)$, $Y(x) = (0, 0, x_1)$이라 합시다. 원점에서 $X(0) = (1, 0, 0)$이고 $Y(0) = 0$이므로 둘 다 평면 $x_3 = 0$에 접합니다. 그러나 $[X, Y](x) = (0, 0, 1)$은 원점에서 이 평면에 접하지 않습니다. $x_1 \ne 0$인 평면 위의 점에서 $Y$가 평면에 접하지 않으므로 (3)의 가정이 성립하지 않습니다.
:::

:::counterexample[나란한 벡터장의 괄호]
$\mathbb{R}^2$에서 $X(x) = (1, 0)$, $Y(x) = (x_1, 0)$은 모든 점에서 서로 나란하지만 $[X, Y](x) = (1, 0)$은 $0$이 아닙니다. 두 벡터장이 나란하다는 것과 괄호가 $0$이라는 것은 다른 말입니다. 여기서도 괄호가 두 벡터장과 나란한 것은 (3)에서 $k = 1$인 경우와 맞습니다.
:::

## 확인 질문

:::check[g 와 h 가 매끄러운 함수일 때 벡터장 gX 와 hX 의 괄호는 무엇인가?]
$[gX, hX] = (gL_Xh - hL_Xg)X$입니다. (1)의 (iii)을 $gX$와 $hX$에 쓰면 $[gX, hX] = h[gX, X] + (L_{gX}h)X$이고, $[gX, X] = -[X, gX] = -(L_Xg)X$, $L_{gX}h = gL_Xh$이기 때문입니다.
:::

:::check[X 가 상수 벡터장이면 괄호는 어떤 벡터장인가?]
$DX(x) = 0$이므로 $[X, Y](x) = DY(x)X(x)$입니다. $Y$를 $X$ 방향으로 미분한 것입니다. $Y$도 상수이면 괄호는 $0$입니다.
:::
