---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[회전과 미끄럼 반사를 이어서 하기]
$\mathbb{R}^2$의 두 강체 운동을
$$
\begin{aligned}
f(x) &= (-x_2 + 2,\ x_1), \\
g(x) &= (x_1 + 1,\ -x_2 + 2)
\end{aligned}
$$
로 정한다.

1. $f$와 $g$를 $(A, b)$ 꼴로 적고, $f$의 고정점과 $g$의 축과 미끄럼 벡터를 구하라. $f^{-1}$도 $(A, b)$ 꼴로 적어라.
2. $fg$와 $gf$를 $(A, b)$ 꼴로 적고, 둘 다 미끄럼 반사임을 보인 뒤 축과 미끄럼 벡터를 구하라.
3. $fg$와 $gf$의 미끄럼 벡터가 서로 다르면서 길이가 같은 까닭을, 2의 계산을 쓰지 않고 말하라.
:::

:::solution
$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $M = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$로 둔다. $\det J = 1$, $\det M = -1$이다.

**1.** $f = (J, (2, 0))$이고 $g = (M, (1, 2))$이다. $\det J = 1$이고 $J \ne I$이므로 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)의 (iii)에 의해 $f$는 회전이고 고정점은 하나이다. $p = f(p)$는 $p_1 = -p_2 + 2$, $p_2 = p_1$이라는 말이므로 $p = (1, 1)$이다.

$g$에서는 $M(1, 2) = (1, -2)$이므로 같은 항목의 (5)에 의해 고정 방향 성분은 $\tfrac12\bigl((1, 2) + (1, -2)\bigr) = (1, 0) \ne 0$이다. (4)의 (v)에 의해 $g$는 미끄럼 벡터가 $(1, 0)$인 미끄럼 반사이고, 축은 $(M, (0, 2))$의 고정점 전체이다. $(M, (0, 2))$는 $x$를 $(x_1, -x_2 + 2)$로 보내므로 축은 직선 $x_2 = 1$이다.

[[euclidean-group|유클리드 군]]의 (1)에 의해 $f^{-1} = (J^{-1}, -J^{-1}(2, 0))$이다. $J^{-1} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이고 $J^{-1}(2, 0) = (0, -2)$이므로 $f^{-1} = (J^{-1}, (0, 2))$이다.

**2.** 유클리드 군의 (1)에 의해
$$
\begin{aligned}
fg &= (JM,\ J(1, 2) + (2, 0)), \\
gf &= (MJ,\ M(2, 0) + (1, 2))
\end{aligned}
$$
이다. $J(1, 2) = (-2, 1)$이고 $M(2, 0) = (2, 0)$이므로
$$
\begin{aligned}
fg &= \left(\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},\ (0, 1)\right), \\
gf &= \left(\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix},\ (3, 2)\right)
\end{aligned}
$$
이다. 두 행렬의 행렬식은 $-1$이다.

*$fg$.* 직교행렬 부분은 $(0, 1)$을 $(1, 0)$으로 보내므로 고정 방향 성분은 $\tfrac12\bigl((0, 1) + (1, 0)\bigr) = (\tfrac12, \tfrac12)$이다. $0$이 아니므로 $fg$는 미끄럼 반사이고 미끄럼 벡터는 $(\tfrac12, \tfrac12)$이다. 벡터 부분에서 이것을 빼면 $(-\tfrac12, \tfrac12)$이므로 축은 $x = (x_2 - \tfrac12,\ x_1 + \tfrac12)$인 점 전체, 곧 직선 $x_2 = x_1 + \tfrac12$이다.

*$gf$.* 직교행렬 부분은 $(3, 2)$를 $(-2, -3)$으로 보내므로 고정 방향 성분은 $\tfrac12\bigl((3, 2) + (-2, -3)\bigr) = (\tfrac12, -\tfrac12)$이다. $gf$는 미끄럼 벡터가 $(\tfrac12, -\tfrac12)$인 미끄럼 반사이다. 벡터 부분에서 이것을 빼면 $(\tfrac52, \tfrac52)$이므로 축은 $x = (-x_2 + \tfrac52,\ -x_1 + \tfrac52)$인 점 전체, 곧 직선 $x_1 + x_2 = \tfrac52$이다.

**3.** $gf = f^{-1}(fg)f$이므로 $gf$는 $fg$를 $f^{-1}$로 켤레한 것이다. [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 (5)에 의해 $gf$의 고정 방향 성분은 $fg$의 것에 $f^{-1}$의 직교행렬 부분 $J^{-1}$을 곱한 것이다. 직교행렬은 노름을 바꾸지 않으므로([[orthogonal-matrix|직교행렬]]의 (2)의 (아)) 길이가 같다. $J^{-1}$은 90도 회전의 역원이고 $0$이 아닌 벡터를 고정하지 않으므로(행렬로 적은 평면의 강체 운동의 (3)) 두 벡터는 서로 다르다.
:::

:::exercise[평행한 거울 두 개와 세 개]
$n$은 자연수, $a \in \mathbb{R}^n$은 단위벡터, $\beta_1$, $\beta_2$, $\beta_3$은 실수이다. $W_i = H(a, \beta_i)$라 하고 $\operatorname{Mir}_{W_i}$를 $\operatorname{M}_i$로 줄여 쓴다.

1. $\operatorname{M}_2\operatorname{M}_1 = (I,\ 2(\beta_2 - \beta_1)a)$임을 보여라.
2. $\operatorname{M}_3\operatorname{M}_2\operatorname{M}_1$은 $a$에 수직인 어떤 초평면에 대한 반사임을 보이고, 그 초평면을 구하라.
3. $c \ne 0$인 평행이동 $(I, c)$는 초평면에 대한 반사 두 개의 곱이고, 두 개보다 적은 반사의 곱은 아님을 보여라.
:::

:::solution
$\lVert a \rVert = 1$이므로 [[isometries-as-products-of-reflections|초평면에 대한 반사]]의 정의에 의해 모든 $x$에서
$$
\operatorname{M}_i(x) = x - 2(\langle a, x \rangle - \beta_i)a
$$
이다. 양변을 $a$와 내적하면 $\langle a, \operatorname{M}_i(x) \rangle = 2\beta_i - \langle a, x \rangle$이다.

**1.** $y = \operatorname{M}_1(x)$로 두면 $\langle a, y \rangle = 2\beta_1 - \langle a, x \rangle$이므로
$$
\begin{aligned}
\operatorname{M}_2(y) &= y - 2(2\beta_1 - \langle a, x \rangle - \beta_2)a \\
&= x - 2(\langle a, x \rangle - \beta_1)a \\
&\quad - 2(2\beta_1 - \langle a, x \rangle - \beta_2)a \\
&= x + 2(\beta_2 - \beta_1)a
\end{aligned}
$$
이다.

**2.** 1에 의해 $z = \operatorname{M}_2\operatorname{M}_1(x) = x + 2(\beta_2 - \beta_1)a$이고 $\langle a, z \rangle = \langle a, x \rangle + 2(\beta_2 - \beta_1)$이다. 따라서
$$
\begin{aligned}
\operatorname{M}_3(z) &= x + 2(\beta_2 - \beta_1)a \\
&\ - 2(\langle a, x \rangle + 2\beta_2 \\
&\qquad - 2\beta_1 - \beta_3)a \\
&= x - 2\bigl(\langle a, x \rangle - \beta\bigr)a
\end{aligned}
$$
이고, 여기서 $\beta = \beta_1 - \beta_2 + \beta_3$이다. 이것은 초평면 $H(a, \beta_1 - \beta_2 + \beta_3)$에 대한 반사이다.

**3.** $a = \lVert c \rVert^{-1}c$, $\beta_1 = 0$, $\beta_2 = \tfrac12\lVert c \rVert$로 두면 1에 의해 $\operatorname{M}_2\operatorname{M}_1 = (I, \lVert c \rVert a) = (I, c)$이다.

반사 $0$개의 곱은 항등함수이고, $c \ne 0$이므로 $(I, c)$가 아니다. 반사 한 개는 직교행렬 부분의 행렬식이 $-1$인데(같은 항목의 (1)) $(I, c)$의 것은 $\det I = 1$이므로 $(I, c)$가 아니다. 따라서 두 개보다 적은 반사로는 되지 않는다.
:::

:::exercise[고정점이 하나인 운동과 교환되는 운동]
1. $n$은 자연수이고 $f$, $g \in \operatorname{E}(n)$이 $fg = gf$를 만족한다고 하자. $f$의 고정점이 $p$ 하나뿐이면 $g$도 $p$를 고정함을 보여라.
2. $f \in \operatorname{E}(2)$가 직교행렬 부분이 $\operatorname{Rt}(\theta)$이고 고정점이 $p$인 회전이며 $\theta \notin \pi\mathbb{Z}$라 하자. $f$와 교환되는 $\operatorname{E}(2)$의 원소는 항등함수와 $p$를 고정하는 회전이 전부임을 보여라.
3. $f = (-I, 2p) \in \operatorname{E}(2)$와 교환되는 $\operatorname{E}(2)$의 원소를 모두 구하라.
:::

:::solution
**1.** $f(g(p)) = g(f(p)) = g(p)$이므로 $g(p)$는 $f$의 고정점이다. $f$의 고정점은 $p$뿐이므로 $g(p) = p$이다.

**2.** $f$의 고정점은 $p$ 하나이다([[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (4)의 (iii)). $g$가 $f$와 교환되면 1에 의해 $g(p) = p$이다. 그러므로 $p$를 고정하는 $g$ 가운데 $f$와 교환되는 것을 찾으면 된다.

$t = (I, p)$라 하자. $t^{-1}ft$와 $t^{-1}gt$는 $0$을 고정하고, 평행이동으로 켤레해도 직교행렬 부분은 바뀌지 않는다([[euclidean-group|유클리드 군]]의 (4)). 따라서 두 운동은 $(A, 0)$, $(B, 0)$이고 $A = \operatorname{Rt}(\theta)$, $B = \operatorname{lin}(g)$이다. $fg = gf$인 것은 $(t^{-1}ft)(t^{-1}gt) = (t^{-1}gt)(t^{-1}ft)$인 것, 곧 $AB = BA$인 것과 같다.

*$\det B = 1$일 때.* 행렬로 적은 평면의 강체 운동의 (1)에 의해 $B = \operatorname{Rt}(\alpha)$이고, (2)에 의해 $AB = \operatorname{Rt}(\theta + \alpha) = BA$이다. 이런 $g$는 모두 $f$와 교환된다. $B = I$이면 $g$는 $p$를 고정하는 평행이동이므로 항등함수이고, $B \ne I$이면 $g$는 $p$를 고정하는 회전이다.

*$\det B = -1$일 때.* $B = \operatorname{Rf}(\varphi)$이고, (2)에 의해 $BAB^{-1} = \operatorname{Rt}(-\theta)$이다. $\theta \notin \pi\mathbb{Z}$이면 $\theta - (-\theta) = 2\theta \notin 2\pi\mathbb{Z}$이므로 (1)에 의해 $\operatorname{Rt}(-\theta) \ne \operatorname{Rt}(\theta)$이다. 따라서 $AB \ne BA$이고 $g$는 $f$와 교환되지 않는다.

**3.** $f(x) = -x + 2p$이므로 $f$의 고정점은 $p$ 하나이다. $g$가 $f$와 교환되면 1에 의해 $g(p) = p$이다. 거꾸로 $g(p) = p$이면 2에서와 같이 $t = (I, p)$로 켤레하여 $A = -I$와 $B = \operatorname{lin}(g)$의 교환을 보면 되고, $(-I)B = -B = B(-I)$이다. 따라서 $f$와 교환되는 것은 $p$를 고정하는 강체 운동 전체, 곧 항등함수와 $p$를 고정하는 회전과 $p$를 지나는 직선에 대한 반사이다. 2에서 $\theta \notin \pi\mathbb{Z}$라는 조건을 빼면 결론이 거짓임을 알 수 있다.
:::

:::exercise[제곱하여 주어진 운동이 되는 평면의 운동]
1. $c \in \mathbb{R}^2$이고 $c \ne 0$이라 하자. $f^2 = (I, c)$인 $f \in \operatorname{E}(2)$를 모두 구하라.
2. $h \in \operatorname{E}(2)$에 대하여, $f^2 = h$인 $f \in \operatorname{E}(2)$가 있는 것은 정확히 $h$가 고유 강체 운동일 때임을 보여라.
:::

:::solution
"평면 항목의 (…)"는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 번호이다. $f = (A, b)$로 쓴다. [[euclidean-group|유클리드 군]]의 (7)에 의해 $f^2 = (A^2, b + Ab)$이다.

**1.** $f^2 = (I, c)$라 하자. 그러면 $A^2 = I$이고 $b + Ab = c$이다.

*$\det A = 1$일 때.* $A = \operatorname{Rt}(\theta)$로 쓰면 평면 항목의 (2)에 의해 $\operatorname{Rt}(2\theta) = I = \operatorname{Rt}(0)$이고, (1)에 의해 $2\theta \in 2\pi\mathbb{Z}$, 곧 $\theta \in \pi\mathbb{Z}$이다. 따라서 $A = I$이거나 $A = -I$이다. $A = -I$이면 $b + Ab = 0 \ne c$이므로 안 된다. $A = I$이면 $2b = c$이고 $f = (I, \tfrac12c)$이다. 이것은 조건을 만족한다.

*$\det A = -1$일 때.* 평면 항목의 (5)에 의해 $f$의 고정 방향 성분 $b_1$은 $\tfrac12(b + Ab) = \tfrac12c$이다. $b_1$은 $A$가 고정하는 벡터이므로 $Ac = c$이다. $\lVert c \rVert^{-1}c = (\cos\alpha, \sin\alpha)$인 실수 $\alpha$를 잡고([[inverse-cosine|아크코사인]]의 (4)의 (ii)) $A = \operatorname{Rf}(\varphi)$라 하면, (3)에 의해 $c$는 $(\cos\tfrac\varphi2, \sin\tfrac\varphi2)$의 실수배이다. 두 단위벡터가 서로 실수배이면 같거나 부호가 반대이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)와 (3′)에 의해 $\tfrac\varphi2 - \alpha \in \pi\mathbb{Z}$이고, (1)에 의해 $A = \operatorname{Rf}(2\alpha)$이다. 또 $b - b_1$은 $A$가 고정하는 벡터 $c$에 수직이므로 $b = \tfrac12c + d$이고 $\langle c, d \rangle = 0$이다.

거꾸로 $A = \operatorname{Rf}(2\alpha)$이고 $b = \tfrac12c + d$, $\langle c, d \rangle = 0$이라 하자. (3)에 의해 $Ac = c$이고, $d$는 $c$에 수직이므로 $Ad = -d$이다. 그래서 $b + Ab = c$이고, (5)에 의해 $f^2 = (I, c)$이다.

정리하면 $f$는 $\tfrac12c$만큼의 평행이동이거나, 축이 $c$와 나란하고 미끄럼 벡터가 $\tfrac12c$인 미끄럼 반사이다. 뒤의 것은 $c$에 수직인 벡터 $d$마다 하나씩 있다.

**2.** $f^2 = h$이면 $\det \operatorname{lin}(h) = (\det A)^2 = 1$이므로 $h$는 고유 강체 운동이다.

거꾸로 $h$가 고유 강체 운동이라 하자. $h = (I, c)$이면 $f = (I, \tfrac12c)$로 둔다. $\operatorname{lin}(h) \ne I$이면 평면 항목의 (4)의 (iii)에 의해 $h$는 어떤 점 $p$를 고정하고 $\operatorname{lin}(h) = \operatorname{Rt}(\theta)$이다. $B = \operatorname{Rt}(\tfrac\theta2)$, $f = (B, p - Bp)$로 두면 $f(p) = p$이고
$$
\begin{aligned}
f^2 &= (B^2,\ p - Bp + Bp - B^2p) \\
&= (\operatorname{Rt}(\theta),\ p - \operatorname{Rt}(\theta)p)
\end{aligned}
$$
이다. $h(p) = p$이므로 $h$의 벡터 부분은 $p - \operatorname{Rt}(\theta)p$이고 $f^2 = h$이다.
:::

:::exercise[공간의 두 운동 읽기]
1. 실수 $c_1$, $c_2$, $c_3$에 대하여 $\mathbb{R}^3$의 강체 운동
   $$
   \begin{aligned}
   f(x) = (&-x_2 + c_1,\ -x_3 + c_2, \\
   &x_1 + c_3)
   \end{aligned}
   $$
   를 생각하자. $f$가 직선 둘레의 회전인 것은 정확히 $c_1 - c_2 + c_3 = 0$일 때이고, 아니면 나사 운동임을 보여라.
2. $(c_1, c_2, c_3) = (1, 1, 3)$일 때 $f$의 축과 고정 방향 성분과 $f^3$을 구하라.
3. $g(x) = (x_2 + 1,\ x_3 - 2,\ -x_1 + 3)$은 어떤 종류의 강체 운동인가? 고정점과 위수를 구하고, $g^3$이 점대칭임을 보여라.
:::

:::solution
"공간 항목의 (…)"는 [[classification-of-space-isometries|공간의 강체 운동의 분류]]의 번호이다.
$$
A = \begin{pmatrix} 0 & -1 & 0 \\ 0 & 0 & -1 \\ 1 & 0 & 0 \end{pmatrix}
$$
으로 두면 $f = (A, c)$, $c = (c_1, c_2, c_3)$이다. $A$의 열은 $e_3$, $-e_1$, $-e_2$이므로 정규직교 열이고 $A$는 직교행렬이다([[orthogonal-matrix|직교행렬]]의 (2)). 행렬식은 $\det A = 1$이고 $A \ne I$이다.

**1.** $Ax = x$는 $x_1 = -x_2$, $x_2 = -x_3$, $x_3 = x_1$이라는 말이므로 $A$가 고정하는 벡터는 $(1, -1, 1)$의 실수배 전체이다. $u = \tfrac{1}{\sqrt3}(1, -1, 1)$로 두면 공간 항목의 (3)에 의해 고정 방향 성분은
$$
\langle c, u \rangle u = \frac{c_1 - c_2 + c_3}{3}\,(1, -1, 1)
$$
이다. ($u$는 $Au = u$인 단위벡터이므로 [[euler-rotation-theorem|회전축 정리]]의 (2)에 의해 $A = \operatorname{Rot}(u, \theta)$인 $\theta$가 있다.) 공간 항목의 (2)의 (iii)과 (iv)에 의해, 이것이 $0$이면 $f$는 직선 둘레의 회전이고 아니면 나사 운동이다.

**2.** $c_1 - c_2 + c_3 = 3$이므로 $f$는 나사 운동이고 고정 방향 성분은 $b_1 = (1, -1, 1)$이다. $c - b_1 = (0, 2, 2)$이므로 공간 항목의 (3)에 의해 축은
$$
p = (-p_2,\ -p_3 + 2,\ p_1 + 2)
$$
인 점 $p$ 전체이다. $p_1 = s$로 두면 $p_2 = -s$, $p_3 = s + 2$이고, 이때 둘째 식 $-s = -(s + 2) + 2$도 성립한다. 따라서 축은 $(0, 0, 2)$를 지나고 방향이 $u$인 직선이다.

$A^2$은 $x$를 $(x_3, -x_1, -x_2)$로 보내고 $A^3 = I$이다. $A$의 위수가 $3$이므로 [[fixed-point-decomposition-of-isometries|고정점과 평행이동 분해]]의 (6)에 의해 $f^3 = (I, 3b_1) = (I, (3, -3, 3))$이다.

**3.** $g$의 직교행렬 부분은 $x$를 $(x_2, x_3, -x_1)$로 보내므로 $-A$이다. $3 \times 3$ 행렬이므로 $\det(-A) = -\det A = -1$이고([[determinant-of-product|곱의 행렬식]]의 (4)), 대각합은 $0 \ne 1$이다. 공간 항목의 (2)의 (vii)에 의해 $g$는 회전반사이고 고정점은 하나이다. $p_1 = p_2 + 1$, $p_2 = p_3 - 2$, $p_3 = -p_1 + 3$을 풀면 $p_1 = p_3 - 1 = -p_1 + 2$이므로 $p = (1, 0, 2)$이다.

$A^3 = I$이므로 $(-A)^3 = -I$이고 $(-A)^6 = I$이다. $(-A)^2 = A^2 \ne I$이고 $(-A)^3 \ne I$이다. 위수는 $6$을 나누고([[order-of-an-element|원소의 위수]]의 (2)) $1$, $2$, $3$이 아니므로 $6$이다. 공간 항목의 (5)에 의해 $g$의 위수도 $6$이다.

$g^3$의 직교행렬 부분은 $-I$이고 $g^3(p) = p$이므로 $g^3(x) = -x + 2p = (2 - x_1,\ -x_2,\ 4 - x_3)$이다. 이것은 $p$에 대한 점대칭이다.
:::

:::exercise[평균 내기는 가장 가까운 고정점을 준다]
$n$은 자연수, $G$는 $\operatorname{E}(n)$의 유한한 부분군이고
$$
\begin{aligned}
F = \{y \in \mathbb{R}^n :\ &\text{모든 } g \in G\text{에서} \\
&g(y) = y\}
\end{aligned}
$$
라 하자. $x \in \mathbb{R}^n$에 대하여 $m_x = \dfrac{1}{|G|}\displaystyle\sum_{g \in G} g(x)$로 둔다.

1. $y \in F$이면 $\langle x - m_x,\ y - m_x \rangle = 0$임을 보여라.
2. $m_x$는 $F$의 점 가운데 $x$와의 거리가 가장 작은 단 하나의 점임을 보여라.
3. $f(x) = (x_3 + 1,\ x_1,\ x_2 - 1)$로 정한 $f \in \operatorname{E}(3)$의 위수가 $3$임을 보이고, $f$의 고정점 가운데 $0$에 가장 가까운 점과 그 거리를 구하라.
:::

:::solution
[[finite-isometry-group-fixes-a-point|유한한 강체 운동의 군은 한 점을 고정한다]]의 (3)에 의해 $m_x \in F$이다.

**1.** $v = y - m_x$로 두자. $g = (A, b) \in G$이면 $y$와 $m_x$가 $g$의 고정점이므로
$$
Av = g(y) - g(m_x) = y - m_x = v
$$
이고, $g(x) - m_x = g(x) - g(m_x) = A(x - m_x)$이다. $A$는 직교행렬이므로 내적을 보존하고([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3))
$$
\begin{aligned}
\langle g(x) - m_x,\ v \rangle &= \langle A(x - m_x),\ Av \rangle \\
&= \langle x - m_x,\ v \rangle
\end{aligned}
$$
이다. 모든 $g \in G$에서 더하면 왼쪽은 $\bigl\langle \sum_{g \in G} g(x) - |G|\,m_x,\ v \bigr\rangle = \langle 0, v \rangle = 0$이고 오른쪽은 $|G|\,\langle x - m_x, v \rangle$이다. $|G| \ge 1$이므로 $\langle x - m_x, v \rangle = 0$이다.

**2.** $y \in F$이면 $x - y = (x - m_x) - (y - m_x)$이고, 1과 [[norm-in-inner-product-space|노름]]의 (5)에 의해
$$
\lVert x - y \rVert^2 = \lVert x - m_x \rVert^2 + \lVert y - m_x \rVert^2
$$
이다. 따라서 $\lVert x - y \rVert \ge \lVert x - m_x \rVert$이고, 같은 것은 $\lVert y - m_x \rVert = 0$일 때, 곧 $y = m_x$일 때뿐이다.

**3.** $f(0) = (1, 0, -1)$이고 $f^2(0) = f(1, 0, -1) = (0, 1, -1)$이며 $f^3(0) = f(0, 1, -1) = (0, 0, 0)$이다. $f$의 직교행렬 부분은 $x$를 $(x_3, x_1, x_2)$로 보내는 행렬이고 그 세제곱은 $I$이므로, $f^3$은 직교행렬 부분이 $I$이고 $0$을 고정한다. 따라서 $f^3$은 항등함수이다. $f$와 $f^2$은 $0$을 $0$이 아닌 점으로 보내므로 항등함수가 아니고, $f$의 위수는 $3$이다.

$G = \{(I, 0), f, f^2\}$는 군이고, $G$의 모든 원소가 고정하는 점은 $f$의 고정점과 같다. 2에 의해 $0$에 가장 가까운 고정점은
$$
\begin{aligned}
m_0 &= \tfrac13\bigl((0, 0, 0) + (1, 0, -1) \\
&\qquad + (0, 1, -1)\bigr) \\
&= \bigl(\tfrac13, \tfrac13, -\tfrac23\bigr)
\end{aligned}
$$
이고, 거리는 $\sqrt{\tfrac19 + \tfrac19 + \tfrac49} = \sqrt{\tfrac23}$이다. 실제로 $f(m_0) = (-\tfrac23 + 1, \tfrac13, \tfrac13 - 1) = m_0$이다.
:::

:::exercise[거울이 n + 1개 필요한 운동]
$n$은 자연수이고 $A = \operatorname{diag}(1, -1, \dots, -1)$은 첫째 대각성분이 $1$이고 나머지 대각성분이 $-1$인 $n \times n$ 행렬이다($n = 1$이면 $A = I$이다). $f = (A, e_1) \in \operatorname{E}(n)$이라 하자.

1. $a_1, \dots, a_k \in \mathbb{R}^n$이 $0$이 아니고 $E = \operatorname{span}(a_1, \dots, a_k)$라 하자. $h$가 $H(a_i, \beta_i)$ 꼴의 초평면에 대한 반사 $k$개($i = 1, \dots, k$)의 곱이면 모든 $x \in \mathbb{R}^n$에서 $h(x) - x \in E$임을 보여라.
2. $f$는 초평면에 대한 반사 $n$개 이하의 곱이 아님을 보여라.
:::

:::solution
**1.** [[isometries-as-products-of-reflections|초평면에 대한 반사]]의 정의에 의해, $W_i = H(a_i, \beta_i)$이면 모든 $x$에서 $\operatorname{Mir}_{W_i}(x) - x$는 $a_i$의 실수배이고 따라서 $E$의 원소이다. $k$에 대한 귀납으로 보인다. $k = 0$이면 $h$는 항등함수이고 $h(x) - x = 0 \in E$이다. $k \ge 1$이고 $h = h'\operatorname{Mir}_W$라 하자. 여기서 $W$는 $W_1, \dots, W_k$ 가운데 하나이고 $h'$은 나머지 $k - 1$개의 곱이다. $y = \operatorname{Mir}_W(x)$로 두면
$$
h(x) - x = \bigl(h'(y) - y\bigr) + (y - x)
$$
이다. 앞의 것은 귀납 가정에 의해 나머지 $k - 1$개의 벡터가 생성하는 부분공간의 원소이므로 $E$의 원소이고, 뒤의 것도 $E$의 원소이다. $E$는 [[linear-combination-and-span|생성]]의 (N1)에 의해 부분공간이므로 합도 $E$의 원소이다.

**2.** $f$가 반사 $k$개의 곱이라 하고 1의 $E$를 잡자. $f(0) - 0 = e_1$이므로 $e_1 \in E$이다. $2 \le j \le n$이면
$$
\begin{aligned}
f(e_j) - e_j &= (-e_j + e_1) - e_j \\
&= e_1 - 2e_j
\end{aligned}
$$
이고 이것과 $e_1$이 $E$의 원소이므로 $e_j \in E$이다. 따라서 $E = \mathbb{R}^n$이고, $k$개의 벡터가 $n$차원 공간을 생성하므로 $k \ge n$이다([[independent-and-spanning-bounds|생성하는 열의 길이]]의 (2)).

$k = n$이면 초평면에 대한 반사의 (7)에 의해 $\det A = (-1)^n$이다. 그러나 $\det A = (-1)^{n-1}$이므로 그럴 수 없다. 따라서 $k \ge n + 1$이다.

초평면에 대한 반사의 (6)의 (i)에 의해 $f$는 $n + 1$개 이하의 곱이므로, $f$를 만드는 데 필요한 가장 적은 개수는 정확히 $n + 1$이다. $n = 2$이면 $f$는 미끄럼 반사이고, $n = 1$이면 평행이동 $x + 1$이다.
:::
