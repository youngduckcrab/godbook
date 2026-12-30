---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[직선 하나와 떨어진 점 하나]
$k$가 무한체이고 $V = \mathbf{Z}(X^2 - X,\ XY) \subseteq k^2$라 하자.

1. $V = \{(0, b) : b \in k\} \cup \{(1, 0)\}$임을 보이고 $V$의 기약 성분을 모두 구하여라.
2. $f|_V$를 $(f(0, T),\ f(1, 0))$으로 보내는 함수 $k[V] \to k[T] \times k$가 환 동형사상임을 보여라. 오른쪽은 성분끼리 더하고 곱하는 환이다.
3. $\operatorname{Van}(V)$가 $X^2 - X$와 $XY$로 생성됨을 보여라.
4. $e^2 = e$인 $e \in k[V]$를 모두 구하고, $k[V]$의 가역원을 모두 구하여라.
:::

:::solution
**1.** $(a, b) \in V$이면 $a(a - 1) = 0$이므로 $a = 0$이거나 $a = 1$이다. $a = 0$이면 둘째 식은 저절로 성립하고, $a = 1$이면 둘째 식은 $b = 0$이다. 따라서 $V$는 $L = \{(0, b) : b \in k\}$와 $\{(1, 0)\}$의 합집합이다.

$L = \mathbf{Z}(X)$는 닫힌집합이다. $k$가 무한집합이므로 $k^1$은 기약이고([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7)), $L$은 $b$를 $(0, b)$로 보내는 연속함수에 의한 $k^1$의 상이므로 기약이다([[zariski-topology|자리스키 위상]]의 (7), [[irreducible-topological-space|기약인 위상공간]]의 (5)). 한 점 집합 $\{(1, 0)\}$은 닫혀 있고 기약이다. 둘은 서로 만나지 않고 공집합이 아니므로 어느 쪽도 다른 쪽에 포함되지 않는다. [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)에 의해 $V$의 기약 성분은 $L$과 $\{(1, 0)\}$이다.

**2.** $\Psi : k[X, Y] \to k[T] \times k$가 $f$를 $(f(0, T), f(1, 0))$으로 보낸다고 하자. 두 성분이 모두 대입이므로 $\Psi$는 환 준동형이다. $\Psi(f) = 0$인 것은 $f(0, T) = 0$이고 $f(1, 0) = 0$인 것이다. $k$가 무한집합이므로 $f(0, T) = 0$은 모든 $b \in k$에서 $f(0, b) = 0$이라는 것과 같다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (6)). 곧 $\Psi$의 핵은 $\operatorname{Van}(V)$이다. $f|_V = g|_V$인 것은 $f - g \in \operatorname{Van}(V)$인 것이므로, 문제의 함수는 잘 정의되고 단사인 환 준동형이다.

$(g, c) \in k[T] \times k$이면 $f = (1 - X)g(Y) + cX$에서 $f(0, T) = g$이고 $f(1, 0) = c$이다. 따라서 전사이다.

**3.** 두 식은 $\operatorname{Van}(V)$에 속한다. 거꾸로 $f \in \operatorname{Van}(V)$라 하자. $f(0, Y) = 0$이므로 $f$의 모든 항에 $X$가 나타나고, $f = X(h(X) + Y g(X, Y))$인 $h \in k[X]$와 $g \in k[X, Y]$가 있다. $f(1, 0) = h(1) = 0$이므로 $h = (X - 1)h_1$인 $h_1 \in k[X]$가 있다(다항식의 인수 정리와 근의 개수의 (2)). 따라서
$$
f = (X^2 - X)h_1 + XY g
$$
이다.

**4.** 2의 동형사상으로 옮겨 $k[T] \times k$에서 구한다. $(g, c)^2 = (g, c)$이면 $g(g - 1) = 0$이고 $c(c - 1) = 0$이다. $k[T]$와 $k$는 정역이므로 $g$와 $c$는 각각 $0$이거나 $1$이다. $(0, 0)$, $(1, 1)$, $(0, 1)$, $(1, 0)$에 대응하는 원소는 차례로 $0$, $1$, $x$, $1 - x$이다. 여기서 $x$는 첫째 좌표함수이다.

$(g, c)$가 가역원인 것은 $g$와 $c$가 각각 가역원인 것이다. $k[T]$의 가역원은 $0$이 아닌 상수이므로 $g = c_1$, $c = c_2$이고 $c_1, c_2 \in k$는 $0$이 아니다. 이것에 대응하는 $k[V]$의 원소는 $c_1 + (c_2 - c_1)x$이다. $L$에서 값이 $c_1$이고 $(1, 0)$에서 값이 $c_2$인 함수이다.
:::

:::exercise[표수가 2이면 겹치는 두 직선]
$k$가 무한체이고 $I$가 $X^2 - Y^2$과 $X^2 - XZ$로 생성한 $k[X, Y, Z]$의 아이디얼이며 $V = \mathbf{Z}(I) \subseteq k^3$이라 하자.

1. $V$가 원점을 지나는 직선 몇 개의 합집합임을 보이고, 그 직선을 모두 구하여라.
2. $V$의 기약 성분의 개수를 $k$의 표수에 따라 구하여라.
3. $k$의 표수가 $2$이면 $\operatorname{Van}(V) \ne I$임을 보여라.
4. $k$의 표수가 $2$가 아니면 $\operatorname{Van}(V)$에 $0$이 아닌 $1$차 동차다항식이 없음을 보여라.
:::

:::solution
**1.** $(a, b, c) \in V$인 것은 $a^2 = b^2$이고 $a(a - c) = 0$인 것이다. $a = 0$이면 $b = 0$이고 $c$는 아무것이나 된다. $a \ne 0$이면 $c = a$이고, $(a - b)(a + b) = 0$이므로 $b = a$이거나 $b = -a$이다. 거꾸로 이런 점은 모두 두 식을 만족한다. 따라서 $V = L_1 \cup L_2 \cup L_3$이고
$$
\begin{aligned}
L_1 &= \{(0, 0, t) : t \in k\}, \\
L_2 &= \{(t, t, t) : t \in k\}, \\
L_3 &= \{(t, -t, t) : t \in k\}
\end{aligned}
$$
이다.

**2.** 세 직선은 각각 일차식 둘의 공통 영점이므로 닫혀 있다. $k$가 무한집합이므로 $k^1$은 기약이고([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7)), 세 직선은 $k^1$을 연속함수로 옮긴 상이므로 기약이다([[zariski-topology|자리스키 위상]]의 (7), [[irreducible-topological-space|기약인 위상공간]]의 (5)).

표수가 $2$가 아니면 $1 \ne -1$이므로 세 직선은 서로 다르고, 서로 다른 두 직선은 원점에서만 만나므로 어느 것도 다른 것에 포함되지 않는다. [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)에 의해 기약 성분은 $3$개이다. 표수가 $2$이면 $-t = t$이므로 $L_2 = L_3$이고, 같은 까닭으로 기약 성분은 $L_1$과 $L_2$ 두 개이다.

**3.** 표수가 $2$이면 $V = L_1 \cup L_2$의 모든 점에서 첫째 좌표와 둘째 좌표가 같으므로 $X - Y \in \operatorname{Van}(V)$이다. $I$의 원소는 $u(X^2 - Y^2) + v(X^2 - XZ)$ 꼴이다. $X^2 - Y^2$과 $X^2 - XZ$는 $2$차 동차다항식이므로, 이 원소의 $1$차 동차 부분은 $0$이다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)). $X - Y$의 $1$차 동차 부분은 자기 자신이고 $0$이 아니므로 $X - Y \notin I$이다. 실제로 $(X - Y)^2 = X^2 - Y^2 \in I$이다.

**4.** $\ell = \alpha X + \beta Y + \gamma Z \in \operatorname{Van}(V)$라 하자. $(0, 0, 1)$에서의 값이 $0$이므로 $\gamma = 0$이다. $(1, 1, 1)$과 $(1, -1, 1)$에서의 값이 $0$이므로 $\alpha + \beta = 0$이고 $\alpha - \beta = 0$이다. 더하면 $2\alpha = 0$이고, 표수가 $2$가 아니므로 $\alpha = 0$이다. 따라서 $\beta = 0$이고 $\ell = 0$이다.
:::

:::exercise[격자점의 폐포]
$\mathbb{C}^2$에 자리스키 위상을 준다.

1. $A$가 포물선 $C = \{(t, t^2) : t \in \mathbb{C}\}$의 무한 부분집합이면 $\overline{A} = C$이고 $A$는 기약임을 보여라. 예를 들어 $\{(m, m^2) : m \in \mathbb{Z}\}$가 그렇다.
2. $B$가 $0 \le m \le n$인 정수 $m$, $n$에 대한 점 $(m, n)$ 전체의 집합이면 $\overline{B} = \mathbb{C}^2$이고 $B$는 기약임을 보여라.
3. $E = \{(m, n) \in \mathbb{Z}^2 : mn = 0\}$의 폐포를 구하고, $E$가 기약이 아님을 보여라.
:::

:::solution
[[zariski-topology|자리스키 위상]]의 (2)에 의해 $\overline{W} = \mathbf{Z}(\operatorname{Van}(W))$이다. 그러므로 $W$의 모든 점에서 $0$인 다항식을 구하면 된다. $\mathbb{C}^1$과 $\mathbb{C}^2$는 기약이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7)).

**1.** $f \in \operatorname{Van}(A)$라 하자. $f(T, T^2) \in \mathbb{C}[T]$는 $(t, t^2) \in A$인 모든 $t$에서 $0$이고, 이런 $t$는 무한히 많다. $0$이 아닌 다항식의 근은 유한 개이므로 $f(T, T^2) = 0$이고, $f$는 $C$의 모든 점에서 $0$이다. 따라서 $C \subseteq \overline{A}$이다. $C = \mathbf{Z}(Y - X^2)$은 $A$를 품는 닫힌집합이므로 $\overline{A} \subseteq C$이다. 곧 $\overline{A} = C$이다.

$C$는 $t$를 $(t, t^2)$으로 보내는 연속함수에 의한 $\mathbb{C}^1$의 상이므로 기약이다([[irreducible-topological-space|기약인 위상공간]]의 (5)). 폐포가 기약이므로 $A$도 기약이다(기약인 위상공간의 (3)).

**2.** $f \in \operatorname{Van}(B)$이고 $f = \sum_{j=0}^{N} c_j(X)Y^j$($c_j \in \mathbb{C}[X]$)라 하자. 정수 $m \ge 0$을 하나 정하면 $f(m, Y) \in \mathbb{C}[Y]$는 $n \ge m$인 모든 정수 $n$에서 $0$이므로 $f(m, Y) = 0$이다. 곧 모든 $j$에서 $c_j(m) = 0$이다. 이것이 모든 정수 $m \ge 0$에서 성립하므로 $c_j = 0$이고 $f = 0$이다. 따라서 $\operatorname{Van}(B) = \{0\}$이고 $\overline{B} = \mathbb{C}^2$이다. $\mathbb{C}^2$가 기약이므로 $B$도 기약이다(기약인 위상공간의 (3)).

**3.** $f \in \operatorname{Van}(E)$이면 $f(X, 0)$과 $f(0, Y)$는 모든 정수에서 $0$이므로 둘 다 영다항식이다. 따라서 $f$는 두 좌표축의 합집합 $\mathbf{Z}(XY)$의 모든 점에서 $0$이다. $\mathbf{Z}(XY)$는 $E$를 품는 닫힌집합이므로 $\overline{E} = \mathbf{Z}(XY)$이다.

$\mathbf{Z}(XY) = \mathbf{Z}(X) \cup \mathbf{Z}(Y)$이고 두 좌표축은 어느 것도 전체가 아닌 닫힌집합이므로 $\overline{E}$는 기약이 아니다. 기약인 위상공간의 (3)에 의해 $E$도 기약이 아니다.
:::

:::exercise[삼차 그래프와 가로선의 교점]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $P = k[X, Y]$이며
$$
\begin{aligned}
V &= \mathbf{Z}(Y - X^3 + 3X), \\
L_c &= \mathbf{Z}(Y - c) \qquad (c \in k)
\end{aligned}
$$
라 하자. $I_c = \operatorname{Van}(V) + \operatorname{Van}(L_c)$로 둔다.

1. $I_c$가 $Y - X^3 + 3X$와 $Y - c$로 생성되고 $\dim_k P/I_c = 3$임을 보여라.
2. $I_c$가 근기 아이디얼인 것은 정확히 $V \cap L_c$의 점이 $3$개일 때임을 보여라.
3. $k$의 표수가 $3$이 아니면 $I_c$가 근기 아이디얼인 것은 정확히 $c^2 \ne 4$일 때임을 보여라. $c^2 = 4$일 때 $V \cap L_c$의 점은 몇 개인가?
4. $k$의 표수가 $3$이면 $I_c$는 어떤 $c$에서도 근기 아이디얼이 아님을 보여라.
:::

:::solution
$p_c = X^3 - 3X - c \in k[X]$라 하자.

**1.** $f = Y - X^3 + 3X$라 하자. $f = uv$이면 $Y$에 대한 차수의 합이 $1$이므로 $u$와 $v$ 가운데 하나에는 $Y$가 나타나지 않는다([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)). 그것은 $Y$의 계수 $1$을 나누므로 가역원이다. 따라서 $f$는 기약원이고 $\operatorname{Van}(V) = fP$이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)). 같은 까닭으로 $\operatorname{Van}(L_c) = (Y - c)P$이다.

$X$를 $X$로, $Y$를 $c$로 보내는 준동형 $P \to k[X]$를 생각하자. $g \in P$의 상은 $g(X, c)$이고 $g - g(X, c)$는 $Y - c$의 배수이다. $f$의 상은 $-p_c$이다. 따라서 $g \in I_c$인 것은 정확히 $p_c \mid g(X, c)$일 때이고, $P/I_c \cong k[X]/p_ck[X]$이다. $p_c$는 차수가 $3$인 모닉 다항식이므로 $1, X, X^2$의 동치류가 오른쪽의 기저이다. 차원은 $3$이다.

**2.** $V \cap L_c = \mathbf{Z}(I_c)$이고([[algebraic-set|대수적 집합]]의 (5)), 그 점은 $p_c(\alpha) = 0$인 $\alpha$에 대한 $(\alpha, c)$이므로 유한 개이고 하나 이상이다. $J = \operatorname{Van}(V \cap L_c)$라 하면 $I_c \subseteq J$이고 $\dim_k P/J$는 $V \cap L_c$의 점의 개수이다([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (1)과 (2)의 (iii)). 기약인 대수적 집합과 소 아이디얼의 (2)에 의해 $I_c$가 근기 아이디얼인 것은 정확히 $I_c = J$일 때이다. $P/J$는 $P/I_c$의 몫이므로, $I_c = J$인 것은 정확히 두 차원이 같을 때이다. 곧 $V \cap L_c$의 점이 $3$개일 때이다.

**3.** $k$가 대수적으로 닫혀 있으므로 $p_c$는 일차식 셋의 곱이고, 근이 $3$개인 것은 정확히 중근이 없을 때이다. $\alpha$가 중근인 것은 $p_c(\alpha) = 0$이고 $p_c'(\alpha) = 3(\alpha^2 - 1) = 0$인 것이다([[multiple-roots-and-derivative|중근과 도함수]]의 (2)). $3 \ne 0$이므로 $\alpha^2 = 1$이고, 이때 $c = \alpha^3 - 3\alpha = -2\alpha$이다. $\alpha = 1$이면 $c = -2$이고 $\alpha = -1$이면 $c = 2$이다. 거꾸로 $c$가 $2$이거나 $-2$이면 이 $\alpha$가 중근이다. 따라서 중근이 있는 것은 정확히 $(c - 2)(c + 2) = 0$일 때, 곧 $c^2 = 4$일 때이다. 2와 함께 앞의 주장을 얻는다.

$\alpha^2 = 1$이고 $c = -2\alpha$이면
$$
\begin{aligned}
p_c &= X^3 - 3X + 2\alpha \\
&= (X - \alpha)^2(X + 2\alpha)
\end{aligned}
$$
이다. $\alpha = -2\alpha$이면 $3\alpha = 0$이 되어 모순이므로 두 근은 다르다. 따라서 $c^2 = 4$이면 $V \cap L_c$의 점은 $2$개이다. 표수가 $2$인 경우도 여기에 들어 있다. 이때 $c^2 = 4$는 $c = 0$이고 $p_0 = X(X - 1)^2$이다.

**4.** 표수가 $3$이면 $p_c = X^3 - c$이다. $\gamma^3 = c$인 $\gamma \in k$를 잡으면 $p_c = (X - \gamma)^3$이다([[frobenius-map|프로베니우스 사상]]의 (1)). $V \cap L_c$의 점은 $(\gamma, c)$ 하나뿐이므로, 2에 의해 $I_c$는 근기 아이디얼이 아니다.
:::

:::exercise[제곱해도 그대로인 함수와 연결성]
$k$가 체이고 $V \subseteq k^n$이 공집합이 아닌 대수적 집합이라 하자.

1. $e^2 = e$이고 $0$도 $1$도 아닌 $e \in k[V]$가 있으면 $V$는 연결공간이 아님을 보여라.
2. $k$가 대수적으로 닫혀 있고 $V$가 연결공간이 아니면, $e^2 = e$이고 $0$도 $1$도 아닌 $e \in k[V]$가 있음을 보여라.
3. $k = \mathbb{R}$이고 $V = \mathbf{Z}(Y(Y - X^2 - 1)) \subseteq \mathbb{R}^2$이라 하자. $V$는 연결공간이 아니지만 $e^2 = e$인 $e \in \mathbb{R}[V]$는 $0$과 $1$뿐임을 보여라.
:::

:::solution
**1.** $V$의 모든 점 $p$에서 $e(p)^2 = e(p)$이므로 $e(p)$는 $0$이거나 $1$이다. 따라서 $V$는 닫힌집합 $\mathbf{Z}_V(\{e\})$와 $\mathbf{Z}_V(\{1 - e\})$의 합집합이고, 둘은 만나지 않는다. $e \ne 1$이므로 $e(p) = 0$인 점이 있고, $e \ne 0$이므로 $e(p) = 1$인 점이 있다. 곧 둘 다 공집합이 아니다. 서로의 여집합이므로 둘은 열린집합이기도 하다. [[connected-space|연결공간]]의 (1)에 의해 $V$는 연결공간이 아니다.

**2.** 연결공간의 (1)에 의해 $V = V_1 \cup V_2$이고 만나지 않으며 공집합이 아닌 두 닫힌집합 $V_1$, $V_2$가 있다. $J_i = \operatorname{Van}_V(V_i)$라 하면 $\mathbf{Z}_V(J_i) = V_i$이다([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (3)의 (i)). 따라서 $\mathbf{Z}_V(J_1 + J_2) = V_1 \cap V_2 = \emptyset$이고, 좌표환의 (6)에 의해 $J_1 + J_2 = k[V]$이다. $1 = e + e'$인 $e \in J_1$, $e' \in J_2$를 잡자. $V_1$에서 $e$의 값은 $0$이고, $V_2$에서 $e$의 값은 $1 - 0 = 1$이다. 그러므로 $V$의 모든 점에서 $e^2$과 $e$의 값이 같아 $e^2 = e$이다. $V_2 \ne \emptyset$이므로 $e \ne 0$이고, $V_1 \ne \emptyset$이므로 $e \ne 1$이다.

**3.** $V$는 직선 $\mathbf{Z}(Y)$와 포물선 $\mathbf{Z}(Y - X^2 - 1)$의 합집합이다. 실수 $a$에서 $a^2 + 1 \ne 0$이므로 두 닫힌집합은 만나지 않는다. 둘 다 공집합이 아니므로 $V$는 연결공간이 아니다.

$e = f|_V$이고 $e^2 = e$라 하자. 모든 실수 $a$에서 $f(a, 0)^2 = f(a, 0)$이므로 $\mathbb{R}[X]$에서 $f(X, 0)^2 = f(X, 0)$이고, $\mathbb{R}[X]$는 정역이므로 $f(X, 0)$은 $0$이거나 $1$이다. 같은 까닭으로 $f(X, X^2 + 1)$도 $0$이거나 $1$이다. 한편 $f - f(X, 0)$은 $Y$의 배수이므로 $f - f(X, 0) = Yg$인 $g \in \mathbb{R}[X, Y]$가 있다. $Y$에 $X^2 + 1$을 대입하면
$$
\begin{aligned}
&f(X, X^2 + 1) - f(X, 0) \\
&\quad = (X^2 + 1)\,g(X, X^2 + 1)
\end{aligned}
$$
이다. 왼쪽은 $0$, $1$, $-1$ 가운데 하나인데, 오른쪽은 $0$이거나 차수가 $2$ 이상이다. 따라서 양쪽은 $0$이고 $f(X, X^2 + 1) = f(X, 0)$이다. 이 공통의 값이 $0$이면 $e = 0$이고 $1$이면 $e = 1$이다.

2의 증명이 여기서 통하지 않는 곳은 좌표환의 (6)이다. $\mathbb{R}[V]$의 아이디얼 $J_1 + J_2$는 영점이 없지만 $\mathbb{R}[V]$ 전체가 아니다.
:::

:::exercise[점이 유한 개이면 아무 체에서나]
$k$가 체이고 $V \subseteq k^n$이 공집합이 아닌 유한집합이라 하자. $k$가 대수적으로 닫혀 있다고 가정하지 않는다.

1. $k[V]$의 모든 아이디얼 $J$에서 $\operatorname{Van}_V(\mathbf{Z}_V(J)) = J$임을 보여라.
2. $k[V]$의 아이디얼은 모두 몇 개인가? $k$가 원소 $q$개의 유한체이고 $V = k^n$이면 몇 개인가?
3. $k$가 원소 $2$개의 체이고 $n = 1$이라 하자. $k[X]$의 진아이디얼 $I$로서 $\mathbf{Z}(I) = \emptyset$인 것을 찾고, 이것이 1과 어긋나지 않는 까닭을 설명하여라.
4. $k$가 무한체이고 $V = k^1$이면 1의 결론이 성립하지 않음을 보여라.
:::

:::solution
**1.** $J \subseteq \operatorname{Van}_V(\mathbf{Z}_V(J))$는 정의에서 바로 나온다. $g$가 $W = \mathbf{Z}_V(J)$의 모든 점에서 $0$이라 하자. [[coordinate-ring-of-an-algebraic-set|좌표환]]의 (2)의 (iii)에 의해 $V$에서 $k$로의 모든 함수가 $k[V]$의 원소이다. $p \in V$에서 $1$이고 다른 점에서 $0$인 함수를 $\delta_p$라 하자. $p \in V - W$이면 $h(p) \ne 0$인 $h \in J$가 있고, $h \cdot h(p)^{-1}\delta_p = \delta_p$이므로 $\delta_p \in J$이다. $g$는 $W$에서 $0$이므로
$$
g = \sum_{p \in V - W} g(p)\,\delta_p \in J
$$
이다($V - W$가 공집합이면 오른쪽은 빈 합 $0$이다).

**2.** 1에 의해 $J$는 $\mathbf{Z}_V(J)$로 정해진다. 거꾸로 $V$의 모든 부분집합 $W$는 유한집합이므로 닫혀 있고, 좌표환의 (3)의 (i)에 의해 $W = \mathbf{Z}_V(\operatorname{Van}_V(W))$이다. 따라서 아이디얼은 $V$의 부분집합과 하나씩 짝지어지고 그 수는 $2^{|V|}$이다. $V = k^n$이고 $|k| = q$이면 $2^{q^n}$개이다.

**3.** $I = (X^2 + X + 1)k[X]$라 하자. $X^2 + X + 1$은 $0$과 $1$에서 모두 값이 $1$이므로 $\mathbf{Z}(I) = \emptyset$이고, 차수가 $2$이므로 가역원이 아니어서 $I \ne k[X]$이다. 그런데 $k[k^1]$에서 $X^2 + X + 1$이 주는 함수는 상수 $1$이다. 그러므로 $I$의 원소들이 주는 함수 전체는 $k[k^1]$이고, 1이 말하는 것은 $\operatorname{Van}_V(\emptyset) = k[k^1]$이라는 것뿐이다. $k$가 유한집합이면 $k[X]$에서 $k[k^1]$로 가는 준동형의 핵이 $\{0\}$이 아니어서, $k[X]$의 서로 다른 두 아이디얼이 $k[k^1]$의 같은 아이디얼로 갈 수 있다.

**4.** 좌표환의 (2)의 (iv)에 의해 $k[V]$를 $k[X]$로 본다. $J = X^2k[X]$이면 $\mathbf{Z}_V(J) = \{0\}$이고 $X \in \operatorname{Van}_V(\{0\})$이지만 $X \notin J$이다.
:::

:::exercise[계수가 r 이하인 행렬]
$k$가 무한체이고 $m, n \ge 1$이라 하자. $m \times n$ 행렬 전체의 집합 $M_{m \times n}(k)$를 성분을 늘어놓아 $k^{mn}$으로 보고 자리스키 위상을 준다. $0 \le r \le \min(m, n)$인 정수 $r$에 대하여
$$
R_r = \{A \in M_{m \times n}(k) : \operatorname{rank} A \le r\}
$$
라 하자.

1. $R_r$이 닫힌집합임을 보여라.
2. $R_r$이 기약임을 보여라.
3. $r \ge 1$이면 계수가 정확히 $r$인 행렬 전체의 집합이 $R_r$에서 열려 있고 조밀함을 보여라.
:::

:::solution
**1.** $r = \min(m, n)$이면 $R_r$은 전체이다. $r < \min(m, n)$이라 하자. $R_r$이 $A$의 $r + 1$차 [[minors-of-a-matrix|소행렬식]]이 모두 $0$이라는 조건으로 정해진다는 것을 보이면 된다. 소행렬식은 성분의 다항식이기 때문이다.

$\operatorname{rank} A \ge r + 1$이라 하자. $A$의 열에서 일차독립인 $r + 1$개를 번호 순서대로 골라 $m \times (r + 1)$ 행렬 $C$를 만든다. [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (3)에 의해 $C$의 행 $r + 1$개를 순서대로 골라 가역인 행렬을 만들 수 있고, 그 행렬식은 $0$이 아닌 $A$의 $r + 1$차 소행렬식이다.

거꾸로 $0$이 아닌 $r + 1$차 소행렬식이 있으면 그 부분행렬의 열은 일차독립이다. 그 열이 들어 있는 $A$의 열 $r + 1$개 사이의 일차관계는 부분행렬의 열 사이의 같은 관계를 주므로, $A$의 열 $r + 1$개도 일차독립이고 $\operatorname{rank} A \ge r + 1$이다.

**2.** $r = 0$이면 $R_0$은 영행렬 하나로 된 집합이고 기약이다. $r \ge 1$이라 하자. $m \times r$ 행렬 $B$와 $r \times n$ 행렬 $C$의 짝 $(B, C)$를 $BC$로 보내는 함수
$$
\mu : k^{mr + rn} \to k^{mn}
$$
을 생각하자. $BC$의 성분은 $B$와 $C$의 성분의 다항식이므로 $\mu$는 연속이다([[zariski-topology|자리스키 위상]]의 (7)).

$\mu$의 상은 $R_r$이다. 먼저 체 위의 행렬과 전치의 계수의 (5)의 (iii)과 (2)의 (iii)에 의해 $\operatorname{rank}(BC) \le \operatorname{rank} B \le r$이다. 거꾸로 $\operatorname{rank} A \le r$이면 $A$의 열이 생성하는 $k^m$의 부분공간은 차원이 $r$ 이하이므로, 필요하면 영벡터를 보태어 이 부분공간을 생성하는 벡터 $b_1, \dots, b_r$을 잡을 수 있다. 이것을 열로 갖는 행렬을 $B$라 하고, $A$의 $j$번째 열을 $b_1, \dots, b_r$의 일차결합으로 적은 계수를 $j$번째 열로 갖는 행렬을 $C$라 하면 $A = BC$이다.

$k$가 무한집합이므로 $k^{mr + rn}$은 기약이고([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (7)), 그 연속상 $R_r$도 기약이다([[irreducible-topological-space|기약인 위상공간]]의 (5)).

**3.** 계수가 $r$인 행렬 전체의 집합은 $R_r - R_{r-1}$이다. 1에 의해 $R_{r-1}$은 닫혀 있으므로 이 집합은 $R_r$에서 열려 있다. $1 \le i \le r$에서 $(i, i)$ 성분이 $1$이고 나머지 성분이 모두 $0$인 행렬은 계수가 $r$이므로 공집합이 아니다. $R_r$은 기약이므로 공집합이 아닌 이 열린집합은 $R_r$에서 조밀하다(기약인 위상공간의 (4)).
:::
