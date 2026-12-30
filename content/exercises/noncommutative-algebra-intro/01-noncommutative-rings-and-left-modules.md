---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[행렬 하나의 중심화와 이중 중심화]
$k$가 체이고 $R = M_{3 \times 3}(k)$이며 $a = E_{1,2}$라 하자.

1. $C_R(a)$의 $k$ 위의 기저를 하나 구하라.
2. $C_R(C_R(a)) = k[a]$임을 보여라.
3. $C_R(a)$가 가환환이 아님을 보이고 그 중심을 구하라.
:::

:::solution
**1.** $x \in R$의 $(i, j)$ 성분을 $x_{i,j}$로 쓰자. $xE_{1,2}$는 둘째 열이 $x$의 첫째 열이고 나머지 열이 $0$인 행렬이고, $E_{1,2}x$는 첫째 행이 $x$의 둘째 행이고 나머지 행이 $0$인 행렬이다. 둘이 같은 것은 정확히 다음이 모두 성립할 때이다.

- $(1, 2)$ 성분에서 $x_{1,1} = x_{2,2}$이다.
- $(2, 2)$ 성분과 $(3, 2)$ 성분에서 $x_{2,1} = 0$, $x_{3,1} = 0$이다.
- $(1, 1)$ 성분과 $(1, 3)$ 성분에서 $x_{2,1} = 0$, $x_{2,3} = 0$이다.

따라서 $C_R(a)$의 원소는
$$
\begin{pmatrix} s & t & u \\ 0 & s & 0 \\ 0 & v & w \end{pmatrix}
\qquad (s, t, u, v, w \in k)
$$
이고, 기저는 $E_{1,1} + E_{2,2}$, $E_{1,2}$, $E_{1,3}$, $E_{3,2}$, $E_{3,3}$이다. 차원은 $5$이다.

**2.** $a^2 = O$이고 $a$는 스칼라행렬이 아니므로, [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (2)의 (i)과 (ii)에 의해 $m_a = X^2$이고, (3)에 의해 $k[a] = \{cI_3 + da : c, d \in k\}$이다.

$y \in C_R(a)$이면 그 항목의 (1)의 (iii)에 의해 $y$는 모든 $f(a)$와 교환된다. 따라서 $k[a] \subseteq C_R(C_R(a))$이다.

거꾸로 $y \in C_R(C_R(a))$라 하자. $a \in C_R(a)$이므로 $y$는 $a$와 교환되고, 1의 꼴이다. $y$의 성분을 1의 $s, t, u, v, w$로 쓰자. $y$는 $E_{3,3}$과 교환되는데 $yE_{3,3}$은 $y$의 셋째 열만, $E_{3,3}y$는 $y$의 셋째 행만 남긴 행렬이므로 $u = 0$이고 $v = 0$이다. $y$는 $E_{1,3}$과도 교환되는데 $yE_{1,3} = sE_{1,3}$이고 $E_{1,3}y = wE_{1,3}$이므로 $s = w$이다. 따라서 $y = sI_3 + ta \in k[a]$이다.

**3.** $E_{1,3}E_{3,2} = E_{1,2}$이고 $E_{3,2}E_{1,3} = O$이므로 $C_R(a)$는 가환환이 아니다. $C_R(a)$의 중심은 $C_R(a)$의 원소 가운데 $C_R(a)$의 모든 원소와 교환되는 것 전체이므로
$$
\begin{aligned}
Z(C_R(a)) &= C_R(a) \cap C_R(C_R(a)) \\
&= C_R(a) \cap k[a]
\end{aligned}
$$
이다. $k[a] \subseteq C_R(a)$이므로 중심은 $k[a] = \{cI_3 + da : c, d \in k\}$이고 $2$차원이다.
:::

:::exercise[두 사원수를 잇는 방정식]
$D$가 나눗셈환이고 $a, b \in D$일 때 $V = \{x \in D : ax = xb\}$라 하자.

1. $x_0 \in V$이고 $x_0 \ne 0$이면 $V = \{x_0y : y \in C_D(b)\}$임을 보여라.
2. [[quaternion|사원수]]의 환 $\mathbf{H}$에서 $\mathbf{i}x = x\mathbf{j}$인 $x$를 모두 구하라.
3. $q \in \mathbf{H}$에 대하여 $\mathbf{i}x - x\mathbf{j} = q$인 $x \in \mathbf{H}$가 있을 조건을 $q$의 네 계수로 나타내어라.
:::

:::solution
**1.** $y \in C_D(b)$이면 $a(x_0y) = x_0by = (x_0y)b$이므로 $x_0y \in V$이다. 거꾸로 $x \in V$라 하자. $D$는 나눗셈환이므로 $x_0$은 가역원이고, $y = x_0^{-1}x$로 두면 $x = x_0y$이다. $ax_0 = x_0b$이므로
$$
x_0by = ax_0y = ax = xb = x_0yb
$$
이고, 왼쪽에 $x_0^{-1}$을 곱하면 $by = yb$이다. 곧 $y \in C_D(b)$이다.

**2.** 사원수의 (3)에 의해
$$
\begin{aligned}
\mathbf{i}(\mathbf{i} + \mathbf{j}) &= -\mathbf{1} + \mathbf{k}, \\
(\mathbf{i} + \mathbf{j})\mathbf{j} &= \mathbf{k} - \mathbf{1}
\end{aligned}
$$
이므로 $x_0 = \mathbf{i} + \mathbf{j}$는 해이다. 사원수의 (4)에 의해 $\mathbf{j}$와 교환되는 사원수는 벡터부와 $(0, 1, 0)$의 외적이 $0$인 것, 곧 $s\mathbf{1} + t\mathbf{j}$($s, t \in \mathbb{R}$)이다. $\mathbf{H}$는 [[division-ring|나눗셈환]]의 (5)에 의해 나눗셈환이므로 1을 쓸 수 있고, 해는 정확히
$$
\begin{aligned}
&(\mathbf{i} + \mathbf{j})(s\mathbf{1} + t\mathbf{j}) \\
&\quad = -t\mathbf{1} + s\mathbf{i} + s\mathbf{j} + t\mathbf{k}
\end{aligned}
$$
($s, t \in \mathbb{R}$)이다.

**3.** $x = \alpha\mathbf{1} + \beta\mathbf{i} + \gamma\mathbf{j} + \delta\mathbf{k}$($\alpha, \beta, \gamma, \delta \in \mathbb{R}$)라 하면
$$
\begin{aligned}
\mathbf{i}x &= -\beta\mathbf{1} + \alpha\mathbf{i} - \delta\mathbf{j} + \gamma\mathbf{k}, \\
x\mathbf{j} &= -\gamma\mathbf{1} - \delta\mathbf{i} + \alpha\mathbf{j} + \beta\mathbf{k}
\end{aligned}
$$
이므로
$$
\begin{aligned}
\mathbf{i}x - x\mathbf{j} &= (\gamma - \beta)(\mathbf{1} + \mathbf{k}) \\
&\quad + (\alpha + \delta)(\mathbf{i} - \mathbf{j})
\end{aligned}
$$
이다. $\gamma - \beta$와 $\alpha + \delta$는 아무 실수나 될 수 있다. 따라서 $q = q_0\mathbf{1} + q_1\mathbf{i} + q_2\mathbf{j} + q_3\mathbf{k}$에 대하여 해가 있는 것은 정확히 $q_3 = q_0$이고 $q_2 = -q_1$일 때이다.
:::

:::exercise[ab와 ba의 최소다항식]
$k$가 체이고 $A$가 유한차원 $k$-대수이며 $a, b \in A$라 하자.

1. $m_{ab}$는 $X m_{ba}$를 나눔을 보여라.
2. $ab$가 $A$의 가역원이면 $ba$도 가역원이고 $m_{ab} = m_{ba}$임을 보여라.
3. $M_{2 \times 2}(k)$에서 $m_{ab} \ne m_{ba}$인 $a$, $b$를 찾아라.
:::

:::solution
**1.** $0$ 이상인 모든 정수 $j$에서 $a(ba)^jb = (ab)^{j+1}$이다. $j = 0$이면 두 쪽이 $ab$이고, $j$에서 성립하면
$$
a(ba)^{j+1}b = \bigl(a(ba)^jb\bigr)ab = (ab)^{j+2}
$$
이다. $m_{ba} = \sum_{j=0}^{N} c_jX^j$로 쓰면
$$
\begin{aligned}
(Xm_{ba})(ab) &= \sum_{j=0}^{N} c_j(ab)^{j+1} \\
&= a\Bigl(\sum_{j=0}^{N} c_j(ba)^j\Bigr)b \\
&= a\,m_{ba}(ba)\,b = 0
\end{aligned}
$$
이다. [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (2)의 (i)에 의해 $m_{ab} \mid Xm_{ba}$이다.

**2.** $u = (ab)^{-1}$이라 하면 $a(bu) = 1$이므로 $a$는 오른쪽 역원을 갖는다. 같은 항목의 (4)의 (i)에 의해 $a$는 가역원이다. $x$를 $a^{-1}xa$로 보내는 함수 $\theta : A \to A$는 합과 곱과 스칼라배를 보존하고 $1$을 $1$로 보내는 $k$-대수 준동형이며, $x$를 $axa^{-1}$로 보내는 함수가 그 역함수이므로 단사이다. $\theta(ab) = a^{-1}(ab)a = ba$이다. 따라서 $ba$는 가역원이고, 같은 항목의 (2)의 (iii)에 의해 $m_{ba} = m_{ab}$이다.

**3.** $a = E_{1,1}$, $b = E_{1,2}$이면 $ab = E_{1,2}$이고 $ba = O$이다. $E_{1,2}$는 스칼라행렬이 아니고 제곱이 $O$이므로 $m_{ab} = X^2$이고, $m_{ba} = X$이다. 1의 나눗셈에서 인수 $X$를 뺄 수 없는 예이기도 하다.
:::

:::exercise[관계식 세 개로 알아보는 행렬환]
$S$가 단위원을 갖는 환이고 $x, y \in S$가
$$
x^2 = 0, \quad y^2 = 0, \quad xy + yx = 1
$$
을 만족한다고 하자. $C = C_S(\{x, y\})$로 둔다.

1. $S \cong M_{2 \times 2}(C)$임을 보여라.
2. $k$가 체이고 $S$가 유한차원 $k$-대수이면 $\dim_k S$는 $4$의 배수임을 보여라. $\dim_k S = 4$이면 $k$-대수로서 $S \cong M_{2 \times 2}(k)$임을 보여라.
3. $M_{3 \times 3}(k)$에는 이런 $x$, $y$가 없고, 가환환에도 없음을 보여라.
:::

:::solution
**1.** $e_{1,1} = xy$, $e_{1,2} = x$, $e_{2,1} = y$, $e_{2,2} = yx$로 두고, 이것이 $S$의 $2 \times 2$ 행렬단위임을 보인다. $e_{1,1} + e_{2,2} = 1$은 가정이다. $yx = 1 - xy$, $xy = 1 - yx$이므로
$$
\begin{aligned}
xyx &= x(1 - xy) = x - x^2y = x, \\
yxy &= y(1 - yx) = y - y^2x = y
\end{aligned}
$$
이다. 이것과 $x^2 = y^2 = 0$으로 열여섯 곱을 계산한다. 앞의 둘째 번호와 뒤의 첫째 번호가 같은 여덟 곱은
$$
\begin{aligned}
e_{1,1}e_{1,1} &= (xyx)y = xy, \\
e_{1,1}e_{1,2} &= xyx = x, \\
e_{2,1}e_{1,1} &= yxy = y, \\
e_{2,1}e_{1,2} &= yx, \\
e_{1,2}e_{2,1} &= xy, \\
e_{1,2}e_{2,2} &= xyx = x, \\
e_{2,2}e_{2,1} &= yxy = y, \\
e_{2,2}e_{2,2} &= (yxy)x = yx
\end{aligned}
$$
이고 차례로 $e_{1,1}, e_{1,2}, e_{2,1}, e_{2,2}, e_{1,1}, e_{1,2}, e_{2,1}, e_{2,2}$이다. 두 번호가 다른 여덟 곱은
$$
\begin{aligned}
e_{1,1}e_{2,1} &= xy^2, & e_{1,1}e_{2,2} &= xy^2x, \\
e_{2,1}e_{2,1} &= y^2, & e_{2,1}e_{2,2} &= y^2x, \\
e_{1,2}e_{1,1} &= x^2y, & e_{1,2}e_{1,2} &= x^2, \\
e_{2,2}e_{1,1} &= yx^2y, & e_{2,2}e_{1,2} &= yx^2
\end{aligned}
$$
이고 모두 $0$이다.

$x$, $y$와 교환되는 원소는 $xy$, $yx$와도 교환되므로 네 행렬단위의 집합의 중심화는 $C$이다. [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (7)의 (i)에 의해 $S \cong M_{2 \times 2}(C)$이다.

**2.** [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 (ii)에 의해 $C$는 $S$의 부분대수이고, 환 위의 행렬환의 (8)에 의해 1의 동형은 $k$-대수의 동형이며
$$
\dim_k S = 4\dim_k C
$$
이다. $\dim_k S = 4$이면 $\dim_k C = 1$이고 $k \subseteq C$이므로 $C = k$이다. 따라서 $S \cong M_{2 \times 2}(k)$이다.

**3.** $\dim_k M_{3 \times 3}(k) = 9$는 $4$의 배수가 아니므로 2에 의해 $M_{3 \times 3}(k)$에는 이런 $x$, $y$가 없다. $S$가 가환환이면 $(xy)^2 = x^2y^2 = 0$이고 $1 = xy + yx = 2xy$이므로
$$
1 = (2xy)^2 = 4(xy)^2 = 0
$$
이 되어 $1 \ne 0$에 어긋난다.
:::

:::exercise[반대환과 동형이 아닌 환의 예]
$$
R = \left\{\begin{pmatrix} a & \beta \\ 0 & \gamma \end{pmatrix} : a \in \mathbb{R},\ \beta, \gamma \in \mathbb{C}\right\}
$$
라 하자. $R$은 $M_{2 \times 2}(\mathbb{C})$의 부분환이고 $I_2$를 원소로 갖는다. $J = \{x \in R : x^2 = O\}$로 둔다.

1. $J = \{\beta E_{1,2} : \beta \in \mathbb{C}\}$임을 보여라.
2. $J$에 포함되는 $R$의 왼쪽 아이디얼과 오른쪽 아이디얼을 각각 모두 구하라.
3. $R$과 $R^{\mathrm{op}}$가 동형이 아님을 보여라. 왼쪽 $R$-가군 $R$의 자기준동형환은 $R$과 동형인가?
:::

:::solution
**1.** 문제의 행렬을 $x$라 하면 $x^2$의 대각성분은 $a^2$, $\gamma^2$이고 $(1, 2)$ 성분은 $a\beta + \beta\gamma$이다. $x^2 = O$이면 $a = 0$이고 $\gamma = 0$이며, 거꾸로 $a = \gamma = 0$이면 $x^2 = O$이다.

**2.** 문제의 행렬 $x$와 $\delta \in \mathbb{C}$에 대하여
$$
\begin{aligned}
x\,(\delta E_{1,2}) &= a\delta\,E_{1,2}, \\
(\delta E_{1,2})\,x &= \delta\gamma\,E_{1,2}
\end{aligned}
$$
이다. $W \subseteq \mathbb{C}$에 대하여 $WE_{1,2} = \{\delta E_{1,2} : \delta \in W\}$로 쓰자. $WE_{1,2}$가 왼쪽 아이디얼인 것은 정확히 $W$가 덧셈의 부분군이고 실수배로 보존될 때, 곧 $W$가 $\mathbb{R}$ 위의 벡터공간 $\mathbb{C}$의 부분공간일 때이다. 오른쪽 아이디얼인 것은 정확히 $W$가 덧셈의 부분군이고 복소수배로 보존될 때, 곧 $W = \{0\}$이거나 $W = \mathbb{C}$일 때이다.

따라서 $J$에 포함되는 왼쪽 아이디얼은 $\mathbb{C}$의 실부분공간 $W$에 대한 $WE_{1,2}$이고, 오른쪽 아이디얼은 $\{O\}$과 $J$뿐이다.

**3.** 환 동형사상 $\varphi : R \to R^{\mathrm{op}}$가 있다고 하자. 모든 $x, y \in R$에서 $\varphi(xy) = \varphi(y)\varphi(x)$이다. 오른쪽은 $R$의 곱이다. 특히 $\varphi(x^2) = \varphi(x)^2$이고 $\varphi$는 단사이므로 $x^2 = O$인 것은 정확히 $\varphi(x)^2 = O$일 때이다. $\varphi$는 전사이므로 $\varphi(J) = J$이다.

2에 의해 $L = \mathbb{R}E_{1,2}$는 $R$의 왼쪽 아이디얼이다. $\varphi(L)$은 덧셈의 부분군이고, $w \in L$, $r \in R$이면 $\varphi(w)\varphi(r) = \varphi(rw) \in \varphi(L)$이다. $\varphi(R) = R$이므로 $\varphi(L)$은 $R$의 오른쪽 아이디얼이다. $L \subseteq J$이고 $L$은 $\{O\}$도 $J$도 아니므로 $\varphi(L) \subseteq J$이고 $\varphi(L)$도 $\{O\}$도 $J$도 아니다. 이것은 2에 어긋난다. 따라서 $R$과 $R^{\mathrm{op}}$는 동형이 아니다.

[[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (2)에 의해 $\operatorname{End}_R(R) \cong R^{\mathrm{op}}$이므로, $\operatorname{End}_R(R)$은 $R$과 동형이 아니다.
:::

:::exercise[같은 왼쪽 아이디얼을 생성하는 멱등원]
$R$이 단위원을 갖는 환이고 $e \in R$이 멱등원이라 하자.

1. 멱등원 $f \in R$에 대하여 $Rf = Re$인 것은 정확히 $ef = e$이고 $fe = f$일 때임을 보여라.
2. $w$를 $e + w$로 보내는 함수는 $(1 - e)Re = \{(1 - e)xe : x \in R\}$에서 $Rf = Re$인 멱등원 $f$ 전체의 집합으로의 전단사임을 보여라.
3. $k$가 원소가 $q$개인 유한체이고 $n$이 자연수일 때, $M_{n \times n}(k)$의 멱등원 $f$ 가운데 $E_{1,1}$과 같은 왼쪽 아이디얼을 생성하는 것은 몇 개인가?
:::

:::solution
**1.** [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (4)의 (iii)에 의해 $Re = \{x \in R : xe = x\}$이고 $Rf = \{x \in R : xf = x\}$이다. $Rf = Re$이면 $e \in Rf$이므로 $ef = e$이고, $f \in Re$이므로 $fe = f$이다. 거꾸로 $ef = e$이고 $fe = f$이면 $Re = Ref \subseteq Rf$이고 $Rf = Rfe \subseteq Re$이다.

**2.** $w = (1 - e)xe$라 하자. $e(1 - e) = 0$이므로 $ew = 0$이고, $we = w$이다. 따라서 $w^2 = (we)w = w(ew) = 0$이다. $f = e + w$로 두면
$$
\begin{aligned}
f^2 &= e + ew + we + w^2 \\
&= e + w = f, \\
ef &= e + ew = e, \\
fe &= e + we = f
\end{aligned}
$$
이므로 $f$는 멱등원이고 1에 의해 $Rf = Re$이다.

이 함수는 단사이다. 전사임을 보이려고 $f$가 $Rf = Re$인 멱등원이라 하고 $w = f - e$로 두자. 1에 의해 $ew = ef - e = 0$이고 $we = fe - e = w$이므로 $w = (1 - e)we \in (1 - e)Re$이고 $f = e + w$이다.

**3.** $e = E_{1,1}$이면 $(I_n - e)xe$는 $x$의 첫째 열에서 첫째 성분만 $0$으로 바꾸고 나머지 열을 $0$으로 만든 행렬이다. 따라서 $(I_n - e)M_{n \times n}(k)e$는 첫째 열의 둘째 성분부터 마지막 성분까지 $n - 1$개의 자리에만 $0$이 아닌 성분이 올 수 있는 행렬 전체이고 원소가 $q^{n-1}$개이다. 2에 의해 답은 $q^{n-1}$개이다. $n = 1$이면 $E_{1,1} = I_1$ 하나이다.
:::

:::exercise[몫가군의 자기준동형환]
$R$이 단위원을 갖는 환이고 $L$이 $R$과 다른 왼쪽 아이디얼이라 하자.
$B$를 모든 $l \in L$에서 $la \in L$인 $a \in R$ 전체의 집합이라 하자.

1. $B$는 $1$을 원소로 갖는 $R$의 부분환이고, $L$은 $B$의 양쪽 아이디얼임을 보여라.
2. $\operatorname{End}_R(R/L) \cong (B/L)^{\mathrm{op}}$임을 보여라.
3. $k$가 체이고 $R = M_{3 \times 3}(k)$이며 $L$이 첫째 열과 둘째 열이 $0$인 행렬 전체일 때, $B$를 구하고 $\operatorname{End}_R(R/L) \cong M_{2 \times 2}(k)$임을 보여라.
:::

:::solution
**1.** $1 \in B$이다. $a, b \in B$, $l \in L$이면 $l(a - b) = la - lb \in L$이고 $l(ab) = (la)b \in L$이므로 $B$는 부분환이다. $L$은 왼쪽 아이디얼이므로 $l, l' \in L$이면 $ll' \in L$이고, 따라서 $L \subseteq B$이다. $b \in B$, $l \in L$이면 $bl \in L$이고 $B$의 정의에 의해 $lb \in L$이므로 $L$은 $B$의 양쪽 아이디얼이다. $1 \notin L$이므로 $B/L$은 단위원 $1 + L \ne 0$을 갖는 환이다.

**2.** $a \in B$라 하자. $x$를 $xa$로 보내는 함수 $R \to R$은 $R$-준동형이고 $L$을 $L$ 안으로 보낸다. [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (3)의 (iii)에 의해, $x + L$을 $xa + L$로 보내는 $R$-준동형 $\sigma_a : R/L \to R/L$이 있다. $a, b \in B$이면 $\sigma_{a+b} = \sigma_a + \sigma_b$이고 $\sigma_1$은 항등함수이며
$$
\begin{aligned}
(\sigma_a\sigma_b)(x + L) &= \sigma_a(xb + L) \\
&= xba + L \\
&= \sigma_{ba}(x + L)
\end{aligned}
$$
이다. 따라서 $a$를 $\sigma_a$로 보내는 함수는 환 준동형 $B^{\mathrm{op}} \to \operatorname{End}_R(R/L)$이다.

핵은 $L$이다. $\sigma_a = 0$이면 $a + L = \sigma_a(1 + L) = L$이므로 $a \in L$이고, $a \in L$이면 모든 $x$에서 $xa \in L$이므로 $\sigma_a = 0$이다.

전사이다. $\varphi \in \operatorname{End}_R(R/L)$이라 하고 $\varphi(1 + L) = a + L$인 $a \in R$을 잡자. 모든 $x \in R$에서 $\varphi(x + L) = x\varphi(1 + L) = xa + L$이다. $l \in L$이면 $la + L = \varphi(l + L) = \varphi(L) = L$이므로 $la \in L$이다. 곧 $a \in B$이고 $\varphi = \sigma_a$이다.

[[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]에 의해 $\operatorname{End}_R(R/L) \cong B^{\mathrm{op}}/L$이고, $B^{\mathrm{op}}/L$과 $(B/L)^{\mathrm{op}}$는 덧셈군이 같고 곱도 $(a + L)$과 $(b + L)$을 $ba + L$로 보내는 것으로 같다.

**3.** $l \in L$의 $(i, 3)$ 성분을 $l_i$로 쓰면 $la$의 $i$번째 행은 $a$의 셋째 행의 $l_i$배이다. $l_1 = 1$인 $l \in L$이 있으므로, $a \in B$인 것은 정확히 $a$의 셋째 행의 처음 두 성분이 $0$일 때이다. 곧
$$
B = \{a \in R : a_{3,1} = a_{3,2} = 0\}
$$
이다. $a \in B$를 처음 두 행과 두 열로 된 $2 \times 2$ 행렬 $P(a)$로 보내자. $a, b \in B$, $i, j \in \{1, 2\}$이면 $b_{3,j} = 0$이므로 $(ab)_{i,j} = a_{i,1}b_{1,j} + a_{i,2}b_{2,j}$이고, $P$는 전사인 환 준동형 $B \to M_{2 \times 2}(k)$이다. 핵은 처음 두 열이 $0$인 행렬 전체, 곧 $L$이다. 따라서 $B/L \cong M_{2 \times 2}(k)$이다.

$k$는 가환환이므로 $k^{\mathrm{op}} = k$이고, [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (5)에 의해 $M_{2 \times 2}(k)^{\mathrm{op}} \cong M_{2 \times 2}(k)$이다. 2에 의해 $\operatorname{End}_R(R/L) \cong M_{2 \times 2}(k)$이다.
:::
