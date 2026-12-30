---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[특이점이 넷인 삼차곡면과 겹친 평면]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고
$$
\begin{aligned}
f = {}&X^2 + Y^2 + Z^2 \\
&- 2XYZ - 1 \in k[X, Y, Z]
\end{aligned}
$$
라 하자. $V = \mathbf{Z}(f) \subseteq k^3$이라 한다.

1. $\operatorname{char} k \ne 2$일 때 $f$가 기약원임을 보이고, $V$의 특이점을 모두 구하여라.
2. $\operatorname{char} k = 2$일 때 $V$의 특이점을 모두 구하여라. 이때 $f$의 편도함수는 어떻게 되는가?
:::

:::solution
**1.** $f$를 $X$의 다항식으로 보면 최고차항의 계수가 $1$인 $2$차식 $X^2 - 2YZX + (Y^2 + Z^2 - 1)$이다. $f$가 기약원이 아니면, $X$에 대한 차수와 최고차항의 계수를 보아 $f = (X - g)(X - h)$인 $g, h \in k[Y, Z]$가 있다. 그러면
$$
\begin{aligned}
(g - h)^2 &= (g + h)^2 - 4gh \\
&= 4Y^2Z^2 - 4(Y^2 + Z^2 - 1) \\
&= 4(Y^2 - 1)(Z^2 - 1)
\end{aligned}
$$
이다. $\operatorname{char} k \ne 2$이므로 오른쪽은 $0$이 아니고 기약원 $Y - 1$로 정확히 한 번 나누어진다. $k[Y, Z]$는 유일 인수분해 정역이므로 제곱인 원소는 기약원으로 짝수 번 나누어지고, 이것은 모순이다. 따라서 $f$는 기약원이고 $\operatorname{Van}(V) = f\,k[X, Y, Z]$이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)).

야코비 판정법([[smooth-point-of-a-variety|매끄러운 점]]의 (2)의 (iii))에 의해 특이점은 $f$와 세 편도함수
$$
\begin{aligned}
&2(X - YZ),\quad 2(Y - XZ), \\
&2(Z - XY)
\end{aligned}
$$
가 모두 $0$인 점이다. $2 \ne 0$이므로 조건은 $x = yz$, $y = xz$, $z = xy$와 $f(x, y, z) = 0$이다. $x = 0$이면 $y = z = 0$이고 $f = -1 \ne 0$이므로 $x \ne 0$이다. $x = yz = (xz)z$에서 $z^2 = 1$이고, $x = yz = y(xy)$에서 $y^2 = 1$이다. 따라서 $x^2 = y^2z^2 = 1$이고 $xyz = y^2z^2 = 1$이다. 거꾸로 $x, y, z$가 저마다 $1$이나 $-1$이고 $xyz = 1$이면 $x = yz$, $y = xz$, $z = xy$이고 $f = 3 - 2 - 1 = 0$이다. 특이점은
$$
\begin{aligned}
&(1, 1, 1),\ (1, -1, -1), \\
&(-1, 1, -1),\ (-1, -1, 1)
\end{aligned}
$$
의 넷이다. 이 점들의 접공간은 $k^3$이다.

**2.** $\operatorname{char} k = 2$이면 $-1 = 1$이고 섞인 항이 없어지므로
$$
\begin{aligned}
f &= X^2 + Y^2 + Z^2 + 1 \\
&= (X + Y + Z + 1)^2
\end{aligned}
$$
이다. 따라서 $V$는 평면 $x + y + z = 1$이다. 이것은 $k^2$과 동형이므로 특이점이 없다(매끄러운 점의 (3)). 그런데 $f$의 세 편도함수는 모두 영다항식이다. $\operatorname{Van}(V)$를 생성하는 것은 $f$가 아니라 $X + Y + Z + 1$이므로, 판정법에 $f$를 넣을 수 없다. $X + Y + Z + 1$의 편도함수는 모두 $1$이다.
:::

:::exercise[거듭제곱의 합이 독립인 표수]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$이라 하자. $1 \le i \le n$일 때 $p_i = X_1^i + \cdots + X_n^i \in k[X_1, \dots, X_n]$이라 한다.

1. $\operatorname{char} k = 0$이거나 $\operatorname{char} k > n$이면 $p_1, \dots, p_n$이 $k$ 위에서 대수적으로 독립임을 보여라.
2. $\operatorname{char} k = \ell$이고 $2 \le \ell \le n$이면 $p_1, \dots, p_n$이 대수적으로 독립이 아님을 보여라.
3. $a$를 $(p_1(a), \dots, p_n(a))$로 보내는 다항사상 $k^n \to k^n$의 상이 조밀한 것은 언제인가?
:::

:::solution
**1.** 야코비 행렬의 $(i, j)$ 성분은 $\partial_jp_i = iX_j^{i-1}$이다. $k$는 무한집합이므로 서로 다른 $a_1, \dots, a_n \in k$를 잡을 수 있다. $a = (a_1, \dots, a_n)$에서의 값 $J(a)$는 $(i, j)$ 성분이 $a_j^{i-1}$인 방데르몽드 행렬의 $i$번째 행에 $i$를 곱한 것이다. 방데르몽드 행렬은 가역이고([[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (2)), 표수의 가정에 의해 $1, 2, \dots, n$은 $k$에서 $0$이 아니다. 따라서 $J(a)$의 행들은 일차독립이고 $p_1, \dots, p_n$은 대수적으로 독립이다([[jacobian-and-algebraic-independence|야코비 행렬과 대수적 독립]]의 (2)의 (iii)).

**2.** 표수가 소수 $\ell$이면 $\ell$제곱은 덧셈을 보존하므로
$$
p_1^{\ell} = X_1^{\ell} + \cdots + X_n^{\ell} = p_{\ell}
$$
이다. $\ell \le n$이고 $\ell \ne 1$이므로 $p_1$과 $p_{\ell}$은 모두 목록에 있다. $0$이 아닌 다항식 $T_1^{\ell} - T_{\ell}$에 $p_1, \dots, p_n$을 대입하면 $0$이므로 대수적으로 독립이 아니다.

**3.** 상이 조밀한 것은 정확히 $p_1, \dots, p_n$이 대수적으로 독립일 때이다(야코비 행렬과 대수적 독립의 (3)). 1과 2가 모든 경우를 다루므로, 답은 $\operatorname{char} k = 0$이거나 $\operatorname{char} k > n$일 때이다. $2 \le \ell \le n$이면 상은 $k^n$의 진부분집합인 $\mathbf{Z}(X_1^{\ell} - X_{\ell})$에 포함된다. $n = 1$이면 $p_1 = X_1$이고 표수와 관계없이 항등함수이다.
:::

:::exercise[세 변수를 돌려 쓴 삼차곡선]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $F = X^2Y + Y^2Z + Z^2X \in k[X, Y, Z]$라 하자. $C = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^2(k)$라 한다.

1. $\operatorname{char} k \ne 3$이면 $F$가 매끄러움을 보여라.
2. $\operatorname{char} k = 3$이면 $C$의 특이점이 정확히 하나임을 보이고 그 점을 구하여라.
:::

:::solution
편도함수는
$$
\begin{aligned}
\partial_XF &= 2XY + Z^2, \\
\partial_YF &= X^2 + 2YZ, \\
\partial_ZF &= Y^2 + 2ZX
\end{aligned}
$$
이다.

**1.** 세 편도함수가 $(x, y, z)$에서 모두 $0$이라 하고 $a = x^2y$, $b = y^2z$, $c = z^2x$라 하자. 차례로 $x, y, z$를 곱하면
$$
2a + c = 0,\ \ a + 2b = 0,\ \ b + 2c = 0
$$
이다. 뒤의 두 식에서 $b = -2c$, $a = -2b = 4c$이고, 첫째 식에 넣으면 $9c = 0$이다. $\operatorname{char} k \ne 3$이므로 $c = 0$이고 $a = b = 0$이다. $x^2y = 0$에서 $x = 0$이거나 $y = 0$이다. $x = 0$이면 $\partial_XF = 0$에서 $z = 0$, $\partial_ZF = 0$에서 $y = 0$이다. $y = 0$이면 $\partial_YF = 0$에서 $x = 0$, $\partial_XF = 0$에서 $z = 0$이다. 어느 쪽이든 $(x, y, z) = 0$이므로 $F$는 매끄럽다. $\operatorname{char} k = 2$일 때에도 이 논법은 그대로 성립한다.

**2.** $\operatorname{char} k = 3$이면 $2 = -1$이므로 편도함수가 모두 $0$인 조건은 $z^2 = xy$, $x^2 = yz$, $y^2 = zx$이다. 셋 가운데 하나가 $0$이면 이 식들에서 나머지도 $0$이다. $x = 0$이면 첫째 식에서 $z = 0$, 셋째 식에서 $y = 0$이고, $y = 0$이면 첫째 식에서 $z = 0$, 둘째 식에서 $x = 0$이며, $z = 0$이면 둘째 식에서 $x = 0$, 셋째 식에서 $y = 0$이기 때문이다. 따라서 $z = 1$로 두어도 된다. $xy = 1$, $y = x^2$에서 $x^3 = 1$이고, 표수가 $3$이므로 $(x - 1)^3 = 0$, 곧 $x = 1$, $y = 1$이다. 점 $(1, 1, 1)$은 실제로 세 조건을 만족하고 $F(1, 1, 1) = 3 = 0$이다. 곧 $\partial F$가 $0$이 되는 $C$의 점은 $[1 : 1 : 1]$ 하나이다.

이것이 $C$의 특이점이라고 하려면 $F$에 겹친 인수가 없어야 한다([[smooth-projective-hypersurface|매끄러운 사영 초곡면]]의 (1)). 기약원 $G$가 $G^2 \mid F$를 만족하면 $F = G^2H$이고, 곱의 규칙에 의해 $\partial F$는 $\mathbf{Z}_{\mathbb{P}}(G)$의 모든 점에서 $0$이다. $\mathbf{Z}_{\mathbb{P}}(G)$는 $1$차원이므로 무한집합이고, 방금 구한 것과 모순이다. 따라서 $F$에는 겹친 인수가 없고 $C$의 특이점은 정확히 $[1 : 1 : 1]$이다.
:::

:::exercise[행렬식이 1인 행렬의 접공간]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$이라 하자. $n \times n$ 행렬 전체의 공간을 $k^{n^2}$으로 보고 $V = \{A : \det A = 1\}$이라 하자.

1. $V$가 매끄럽고 모든 점 $A$에서 $\dim_A V = n^2 - 1$임을 보여라.
2. $T_{I_n}V = \{B : \operatorname{tr} B = 0\}$임을 보여라.
3. $A$를 $A^2$으로 보내는 정칙사상 $s : V \to V$의 $I_n$에서의 미분을 구하여라. $\operatorname{char} k = 2$이고 $n \ge 2$이면 이 미분은 영사상이지만 $s$는 상수함수가 아님을 보여라.
:::

:::solution
먼저 $C$가 $n \times n$ 행렬일 때 $\det(I_n + TC) \in k[T]$의 $T$의 계수가 $\operatorname{tr} C$임을 보이자. $I_n + TC$의 $i$번째 행은 $I_n$의 $i$번째 행에 $C$의 $i$번째 행의 $T$배를 더한 것이다. 행렬식은 각 행에 대하여 선형이므로([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)) 모든 행을 펼치면, $T$의 계수는 $I_n$의 한 행만 $C$의 그 번호의 행으로 바꾼 행렬의 행렬식을 모두 더한 것이다. $i$번째 행을 바꾼 행렬에서 다른 행들의 상수배를 빼면 $i$번째 대각성분이 $c_{i,i}$이고 나머지가 $I_n$과 같은 대각행렬이 되므로 그 행렬식은 $c_{i,i}$이다. 따라서 합은 $\operatorname{tr} C$이다.

**1.** $I_n \in V$이므로 $V \ne \emptyset$이다. $f = \det - 1$은 상수가 아닌 다항식이고 $V = \mathbf{Z}(f)$이므로 $V$의 모든 성분의 차원은 $n^2 - 1$이다([[hypersurface-sections|방정식의 개수와 차원]]의 (3)의 (i)). $A \in V$라 하자. $B$에 대하여
$$
\begin{aligned}
&\det(A + TB) \\
&\quad = \det A \cdot \det(I_n + TA^{-1}B) \\
&\quad = \det(I_n + TA^{-1}B)
\end{aligned}
$$
이므로 $T$의 계수, 곧 $d_Af(B)$는 $\operatorname{tr}(A^{-1}B)$이다([[formal-partial-derivatives|형식적 편도함수와 오일러의 등식]]의 (4)의 (iv)). $B$로 $A$에 $(1, 1)$ 성분만 $1$이고 나머지가 $0$인 행렬을 곱한 것을 잡으면 이 값은 $1$이다. 따라서 $f$의 편도함수 가운데 $A$에서 $0$이 아닌 것이 있고, $f$ 하나로 만든 $1 \times n^2$ 행렬 $J(A)$의 계수는 $1 = n^2 - \dim_A V$이다. [[smooth-point-of-a-variety|매끄러운 점]]의 (2)의 (i)에 의해 $A$는 $V$의 매끄러운 점이다. $f \in \operatorname{Van}(V)$라는 것만 썼고, $f$가 기약원인지는 따지지 않아도 된다.

**2.** 같은 (2)의 (i)에 의해 $T_AV = \{B : \operatorname{tr}(A^{-1}B) = 0\}$이다. $A = I_n$이면 $\operatorname{tr} B = 0$이다. $\operatorname{char} k$가 $n$을 나누면 $I_n$ 자신도 $T_{I_n}V$에 속한다.

**3.** $s$의 성분은 $A$의 성분의 다항식이고 $(\det A)^2 = 1$이므로 값은 $V$에 속한다. $(I_n + TB)^2 = I_n + 2TB + T^2B^2$이므로 $T$의 계수를 읽으면 $B \in T_{I_n}V$에서
$$
d_{I_n}s(B) = 2B
$$
이다([[tangent-space-of-a-variety|다양체의 접공간]]의 (4)의 (iii)). $\operatorname{char} k = 2$이면 이것은 영사상이다. $n \ge 2$이면 $c \ne 0$에 대하여 $(1, 1)$ 성분이 $c$, $(2, 2)$ 성분이 $c^{-1}$이고 다른 대각성분이 $1$인 대각행렬이 $V$에 속하고, 그 제곱의 $(1, 1)$ 성분은 $c^2$이다. $k$가 무한집합이므로 $c^2$은 $1$이 아닌 값을 갖고 $s$는 상수함수가 아니다. $\operatorname{char} k \ne 2$이면 $d_{I_n}s$는 동형사상이다.
:::

:::exercise[n - 1개의 좌표로는 그릴 수 없는 곡선]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 2$라 하자. $\varphi : k^1 \to k^n$이 $t$를 $(t^n, t^{n+1}, \dots, t^{2n-1})$로 보내는 다항사상이고 $C = \varphi(k^1)$이라 하자.

1. $C$가 $k^n$의 기약인 $1$차원 대수적 집합임을 보여라.
2. $T_0C = k^n$임을 보여라. $0$은 원점이다.
3. $m < n$이면 $C$가 $k^m$의 어떤 대수적 집합과도 동형이 아님을 보여라. 한편 $C - \{0\}$은 $k^1 - \{0\}$과 동형임을 보여라.
:::

:::solution
**1.** $\varphi^*$의 상은 $T^n \in k[T]$를 품고, $T$는 최고차항의 계수가 $1$인 다항식 $U^n - T^n$의 근이다. 따라서 $k[T]$는 $\varphi^*$의 상의 정수적 확대이고 $\varphi$는 유한한 정칙사상이다. $\varphi$의 상 $C$는 닫혀 있고 차원은 $1$이다([[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (1)의 (ii), (iii)). $k^1$이 기약이므로 $C$도 기약이다.

**2.** $f \in \operatorname{Van}(C)$라 하자. $f$의 상수항은 $f(0) = 0$이고, $X_i$의 계수를 $c_i$라 하자. $k$가 무한집합이므로 $f(T^n, T^{n+1}, \dots, T^{2n-1}) = 0$은 $k[T]$의 등식이다. 전체 차수가 $2$ 이상인 단항식은 대입하면 $T^{2n}$으로 나누어떨어지고, $1$차 부분은
$$
c_1T^n + c_2T^{n+1} + \cdots + c_nT^{2n-1}
$$
이 된다. 따라서 $T^n, \dots, T^{2n-1}$의 계수를 비교하면 $c_1 = \cdots = c_n = 0$이다. $c_i = \partial_if(0)$이므로 $d_0f = 0$이다. 이것이 $\operatorname{Van}(C)$의 모든 원소에서 성립하므로 $T_0C = k^n$이다.

**3.** 동형사상 $\psi : C \to V$와 대수적 집합 $V \subseteq k^m$이 있다고 하자. 미분은 동형사상 $T_0C \cong T_{\psi(0)}V$를 준다([[tangent-space-of-a-variety|다양체의 접공간]]의 (4)의 (ii)). $T_{\psi(0)}V$는 $k^m$의 부분공간이므로 $n = \dim_k T_0C \le m$이다. $m < n$이면 이런 $V$는 없다.

$t \ne 0$이면 $\varphi(t) \ne 0$이고 $t$는 첫째 좌표 $t^n$과 둘째 좌표 $t^{n+1}$의 비 $t^{n+1}/t^n$이다. 따라서 $\varphi$는 $k^1 - \{0\}$에서 $C - \{0\}$으로 가는 전단사이고, 그 역은 정칙함수 $x_2/x_1$로 주어진다. 원점이 아닌 $C$의 점에서는 $x_1 \ne 0$이므로 이 식은 뜻이 있다. $k^1 - \{0\}$이 매끄러우므로 $C$의 특이점은 $T_0C$의 차원이 $n \ge 2$인 원점 하나이다. $n = 2$이면 $C$는 뾰족점이 있는 곡선 $\mathbf{Z}(X_2^2 - X_1^3)$이다.
:::

:::exercise[매끄러운 초곡면 속의 사영 부분공간]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$, $d \ge 2$이며 $F \in k[X_1, \dots, X_{n+1}]$이 매끄러운 $d$차 동차다항식이라 하자.

1. $\mathbf{Z}_{\mathbb{P}}(F)$가 $r$차원 사영 부분공간을 포함하면 $2r \le n - 1$임을 보여라.
2. $r \ge 0$이고 $n = 2r + 1$일 때 1의 등식이 성립하는 $F$의 예를 $d = 2$에서 들어라.
3. $d = 1$이면 1이 성립하지 않는 $n$이 있음을 보여라.
:::

:::solution
**1.** $\mathbb{P}(W) \subseteq \mathbf{Z}_{\mathbb{P}}(F)$이고 $\dim_k W = r + 1$이라 하자. 사영변환으로 옮겨도 $F$가 매끄럽다는 것은 변하지 않으므로([[smooth-projective-hypersurface|매끄러운 사영 초곡면]]의 (5)) $W$가 뒤의 $n - r$개 좌표가 $0$인 부분공간이라고 해도 된다. $F$는 $W$에서 $0$이고 $k$는 무한집합이므로 $F(X_1, \dots, X_{r+1}, 0, \dots, 0) = 0$은 다항식의 등식이다. 따라서 $F$의 모든 단항식에 $X_{r+2}, \dots, X_{n+1}$ 가운데 하나가 나타나고, $1 \le j \le r + 1$이면 $\partial_jF$도 $W$에서 $0$이다.

나머지 $n - r$개의 편도함수를 $W$로 제한한
$$
\begin{aligned}
&\partial_jF(X_1, \dots, X_{r+1}, 0, \dots, 0) \\
&\qquad (r + 2 \le j \le n + 1)
\end{aligned}
$$
은 저마다 $d - 1 \ge 1$차 동차다항식이다($0$일 수 있다). $n - r \le r$이라고 가정하면 이것들은 $\mathbb{P}^r(k)$에 공통 영점 $[c]$를 갖는다([[intersections-in-projective-space|사영공간에서의 교집합]]의 (2)). $v = (c, 0, \dots, 0)$이라 하면 $v \ne 0$, $F(v) = 0$, $\partial F(v) = 0$이므로 $F$가 매끄럽다는 것과 모순이다. 따라서 $n - r \ge r + 1$, 곧 $2r \le n - 1$이다.

**2.** 다음 식을 잡는다.
$$
F = \sum_{i=1}^{r+1} X_iX_{i+r+1}
$$
$n + 1 = 2r + 2$이고, 편도함수를 늘어놓으면 $X_{r+2}, \dots, X_{2r+2}, X_1, \dots, X_{r+1}$이다. 이것이 모두 $0$인 점은 원점뿐이므로 표수와 관계없이 $F$는 매끄럽다. $\mathbf{Z}_{\mathbb{P}}(F)$는 뒤의 $r + 1$개 좌표가 $0$인 $r$차원 사영 부분공간을 포함하고 $2r = n - 1$이다. $r = 1$이면 $\mathbb{P}^3(k)$의 이차곡면과 그 위의 직선이다.

**3.** $d = 1$이면 $F$는 매끄럽고 $\mathbf{Z}_{\mathbb{P}}(F)$는 $n - 1$차원 사영 부분공간이다. $r = n - 1$이면 $2r \le n - 1$은 $n \le 1$과 같으므로 $n \ge 2$에서 성립하지 않는다. 1의 풀이에서 $d - 1 \ge 1$을 쓴 자리에서 편도함수가 상수가 되어 공통 영점이 없을 수 있다.
:::

:::exercise[유한 개의 점을 빼고 비교한 사영곡선]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $C_1$과 $C_2$가 매끄럽고 기약인 $1$차원 사영 다양체이며 $A \subseteq C_1$, $B \subseteq C_2$가 유한집합이라 하자.

1. $C_1 - A$와 $C_2 - B$가 동형이면 $C_1 \cong C_2$이고 $|A| = |B|$임을 보여라.
2. $\operatorname{char} k \ne 2$이고 $\lambda \in k$가 $0$도 $1$도 아니라 하자. $E = \mathbf{Z}_{\mathbb{P}}(Y^2Z - X(X - Z)(X - \lambda Z))$에서 유한 개의 점을 뺀 것이 $k^1$의 열린집합과 동형이 될 수 없음을 보여라.
3. 1에서 $C_2$가 매끄럽다는 가정을 빼면 $C_1 \cong C_2$가 성립하지 않을 수 있음을 예로 보여라.
:::

:::solution
**1.** $\varphi : C_1 - A \to C_2 - B$가 동형사상이라 하자. $C_1$과 $C_2$는 무한집합이므로 $C_1 - A$와 $C_2 - B$는 공집합이 아닌 열린집합이고, $\varphi$는 쌍유리 사상 $\Phi : C_1 \dashrightarrow C_2$를 정한다. $C_1$과 $C_2$가 매끄러우므로 $\Phi$는 동형사상 $C_1 \to C_2$이다([[smooth-points-on-curves|곡선의 매끄러운 점과 유리사상의 확장]]의 (3)). $C_1 - A$의 점에서 $\Phi$의 값은 $\varphi$의 값과 같으므로 $\Phi(C_1 - A) = C_2 - B$이고, $\Phi$가 전단사이므로 $\Phi(A) = B$이다. 따라서 $|A| = |B|$이다.

**2.** $E$에서 유한 개의 점을 뺀 $E'$이 $k^1$의 열린집합 $G$와 동형이라고 가정하자. $E'$은 무한집합이므로 $G$는 공집합이 아니고 $k^1$에서 유한 개의 점을 뺀 것이다. $k^1$은 $\mathbb{P}^1(k)$에서 한 점을 뺀 것과 동형이므로 $G$는 $\mathbb{P}^1(k)$에서 유한 개의 점을 뺀 것과 동형이다. $E$와 $\mathbb{P}^1(k)$는 매끄럽고 기약인 $1$차원 사영 다양체이므로 1에 의해 $E \cong \mathbb{P}^1(k)$이다. 이것은 곡선의 매끄러운 점과 유리사상의 확장의 (5)와 모순이다.

**3.** $C_1 = \mathbb{P}^1(k)$, $C_2 = \mathbf{Z}_{\mathbb{P}}(Y^2Z - X^3)$, $A = \{[1 : 0]\}$, $B = \{[0 : 0 : 1]\}$이라 하자. $C_2$는 기약인 $1$차원 사영 다양체이고 $[0 : 0 : 1]$이 특이점이다. $C_1 - A$와 $C_2 - B$는 동형이지만 $C_1$과 $C_2$는 동형이 아니다([[regular-map-examples|정칙사상의 예]]의 (6)). 이때 $\varphi$의 역이 정하는 유리사상 $C_2 \dashrightarrow C_1$이 특이점까지 이어지지 않는다.
:::
