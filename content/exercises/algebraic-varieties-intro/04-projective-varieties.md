---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[무한원점 둘과 점 하나를 더한 직선]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V = \mathbf{Z}(X_1^2X_2 - X_1 + 1) \subseteq k^2$라 하자. $V$의 사영 폐포를 $X \subseteq \mathbb{P}^2(k)$라 한다.

1. $X$의 식을 구하고, $X$의 점 가운데 셋째 좌표가 $0$인 것을 모두 구하여라.
2. 좌표조각 $u_1$로 본 $u_1^{-1}(X \cap U_1) \subseteq k^2$이 $k^1$과 동형임을 보이고, $X$에서 $U_1$에 속하지 않는 점을 모두 구하여라.
3. $V$가 쌍곡선 $\mathbf{Z}(XY - 1)$과 동형임을 보여라. 따라서 $V$는 $k^1$과 동형이 아니다.
:::

:::solution
**1.** $f = X_1^2X_2 - X_1 + 1$의 전체 차수는 $3$이므로
$$
f^{\mathrm{h}} = X_1^2X_2 - X_1X_3^2 + X_3^3
$$
이고, $X = \mathbf{Z}_{\mathbb{P}}(f^{\mathrm{h}})$이다([[projective-closure|동차화와 사영 폐포]]의 (4)의 (ii)). $X_3 = 0$이면 식은 $X_1^2X_2 = 0$이 되므로 그런 점은 $[0 : 1 : 0]$과 $[1 : 0 : 0]$이다.

**2.** $X_1$ 자리에 $1$을 넣고 남은 두 좌표를 $a_1, a_2$로 쓰면([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (4))
$$
\begin{aligned}
&u_1^{-1}(X \cap U_1) \\
&\quad = \{(a_1, a_2) : a_1 = a_2^2 - a_2^3\}
\end{aligned}
$$
이다. $t$를 $(t^2 - t^3,\ t)$로 보내는 다항사상과 $(a_1, a_2)$를 $a_2$로 보내는 다항사상이 서로 역이므로 이 집합은 $k^1$과 동형이다. $X_1 = 0$이면 $f^{\mathrm{h}} = X_3^3$이므로 $U_1$에 속하지 않는 $X$의 점은 $[0 : 1 : 0]$ 하나이다. 곧 $X$는 $k^1$과 동형인 조각에 점 하나를 더한 것이다.

**3.** $(a, b) \in V$이면 $a^2b - a + 1 = 0$이므로 $a(1 - ab) = 1$이다. 따라서 $(a, b)$를 $(a,\ 1 - ab)$로 보내는 다항사상 $V \to \mathbf{Z}(XY - 1)$이 있다. 거꾸로 $cd = 1$이면 $b = d - d^2$으로 둘 때
$$
\begin{aligned}
c^2b - c + 1 &= c^2d - c^2d^2 - c + 1 \\
&= c - 1 - c + 1 = 0
\end{aligned}
$$
이므로 $(c, d)$를 $(c,\ d - d^2)$으로 보내는 다항사상 $\mathbf{Z}(XY - 1) \to V$가 있다. 둘은 서로 역이다. $1 - c(d - d^2) = 1 - 1 + d = d$이고, $d = 1 - ab$이면 $a \ne 0$이고 $a = d^{-1}$이므로 $d - d^2 = d(1 - d) = d \cdot ab = b$이기 때문이다. $\mathbf{Z}(XY - 1)$은 $k^1$과 동형이 아니므로([[polynomial-map-examples|다항사상의 예]]의 (3)) $V$도 그렇다.

$V$는 $X$에서 무한원점 둘을 뺀 것이고, 2의 조각은 $X$에서 점 하나를 뺀 것이다. 2의 조각에서 $[1 : 0 : 0]$에 해당하는 $t = 0$을 빼면 $V$가 된다.
:::

:::exercise[평행한 부분공간은 무한원에서 만난다]
$k$가 무한체이고 $n \ge 1$이며 $W$가 $k^n$의 부분공간이고 $a \in k^n$이라 하자. $A = \{a + w : w \in W\} \subseteq k^n$이라 하고, $k^{n+1}$의 부분공간
$$
\begin{aligned}
W' &= \{(ca + w,\ c) : \\
&\qquad c \in k,\ w \in W\}, \\
W_0 &= \{(w, 0) : w \in W\}
\end{aligned}
$$
를 생각하자.

1. $A$의 사영 폐포가 $\mathbb{P}(W')$이고, 그 점 가운데 마지막 좌표가 $0$인 것 전체가 $\mathbb{P}(W_0)$임을 보여라.
2. $n \ge 2$이고 $\ell = \{a + tv : t \in k\}$가 직선, $B$가 $k^n$의 초평면 $\{x : g(x) = 0\}$이라 하자. 여기서 $v \in k^n$은 $0$이 아니고 $g$는 전체 차수가 $1$인 다항식이다. $\ell \cap B = \emptyset$이면 $\ell$과 $B$의 사영 폐포가 정확히 한 점에서 만나고, $b \in B$이면 $b + v \in B$임을 보여라.
3. $k$가 유한체이고 $W \ne \{0\}$이면 1의 앞 주장이 성립하지 않음을 보여라.
:::

:::solution
$u : k^n \to \mathbb{P}^n(k)$가 $x$를 $[x : 1]$로 보내는 전단사이고 $U = u(k^n)$이라 하자.

**1.** $c \ne 0$이면 $[ca + w : c] = [a + c^{-1}w : 1]$이고 $c^{-1}w$는 $W$의 원소이다. 따라서 $\mathbb{P}(W') \cap U = u(A)$이고, $c = 0$인 점은 $\mathbb{P}(W_0)$을 이룬다. $\mathbb{P}(W')$은 닫혀 있고 $k$가 무한집합이므로 기약이다([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (8)). $U$는 열린집합이므로 $u(A)$는 $\mathbb{P}(W')$의 공집합이 아닌 열린집합이고, 따라서 $\mathbb{P}(W')$에서 조밀하다([[irreducible-topological-space|기약인 위상공간]]의 (4)). $\mathbb{P}(W')$이 닫혀 있으므로 $u(A)$의 폐포는 $\mathbb{P}(W')$이다.

**2.** $v \ne 0$이므로 1에 의해 $\ell$의 사영 폐포는 $k^{n+1}$의 $2$차원 부분공간이 주는 직선이고, 마지막 좌표가 $0$인 점은 $[v : 0]$ 하나이다. $B$도 $n - 1$차원 부분공간 $W_B$를 평행이동한 것이므로 그 사영 폐포는 $n$차원 부분공간이 주는 $n - 1$차원 사영 부분공간이다. $1 + (n - 1) = n$이므로 두 사영 폐포는 만난다([[projective-space-over-a-field|체 위의 사영공간]]의 (4)의 (iii)). $U$ 안의 공통점은 $\ell \cap B = \emptyset$이므로 없고, 남은 후보는 $[v : 0]$뿐이다. 따라서 두 폐포는 정확히 $[v : 0]$에서 만난다. 이 점이 $B$의 사영 폐포에 속하므로 1에 의해 $v \in W_B$이고, $b \in B$이면 $b + v \in B$이다.

**3.** $k$가 유한집합이면 $u(A)$는 유한집합이므로 $\mathbb{P}^n(k)$에서 닫혀 있다(사영 대수적 집합과 자리스키 위상의 (2)). 따라서 $A$의 사영 폐포는 $u(A)$이다. $W \ne \{0\}$이면 $\mathbb{P}(W_0)$이 공집합이 아니므로 $u(A) \ne \mathbb{P}(W')$이다.
:::

:::exercise[세 점이 한 직선 위에 있을 때와 없을 때]
$k$가 체이고 $S = k[X, Y, Z]$라 하자. $\mathbb{P}^2(k)$의 두 집합
$$
\begin{aligned}
D = \{&[1:0:0],\ [0:1:0], \\
&[0:0:1]\}, \\
D' = \{&[1:0:0],\ [0:1:0], \\
&[1:1:0]\}
\end{aligned}
$$
을 생각하자.

1. $\operatorname{Van}_{\mathbb{P}}(D) = (XY)S + (YZ)S + (ZX)S$임을 보여라.
2. $\operatorname{Van}_{\mathbb{P}}(D') = ZS + XY(X - Y)S$임을 보여라.
3. 모든 $d \ge 0$에서 $\dim_k S(D)_d$와 $\dim_k S(D')_d$를 구하여라.
4. $\operatorname{Van}_{\mathbb{P}}(D)$는 원소 두 개로 생성되지 않음을 보여라.
:::

:::solution
두 소멸 아이디얼은 동차 아이디얼이므로 거기에 속하는 동차다항식만 구하면 된다. $D$와 $D'$이 공집합이 아니므로 $0$이 아닌 상수는 속하지 않는다. $F$가 $d \ge 1$차 동차다항식이라 하자.

**1.** $F(1, 0, 0)$은 $X^d$의 계수이고, $F(0, 1, 0)$과 $F(0, 0, 1)$은 $Y^d$과 $Z^d$의 계수이다. 따라서 $F \in \operatorname{Van}_{\mathbb{P}}(D)$인 것은 정확히 $F$에 나타나는 모든 단항식에 부정원이 두 개 이상 나타날 때이다. 그런 단항식은 $XY$, $YZ$, $ZX$ 가운데 하나의 배수이다. 거꾸로 이 셋은 $D$의 모든 점에서 $0$이다.

**2.** $Z$와 $XY(X - Y)$는 $D'$의 모든 점에서 $0$이다. $F \in \operatorname{Van}_{\mathbb{P}}(D')$이라 하고 $F = ZG + F_0$, $F_0 = F(X, Y, 0)$으로 적자. $F_0$은 $X$와 $Y$의 $d$차 동차다항식이고 $F_0(1, 0) = F_0(0, 1) = F_0(1, 1) = 0$이다. $X^d$과 $Y^d$의 계수가 $0$이므로 $F_0 = XYG_1$이고, $G_1$은 $0$이거나 $d - 2$차 동차다항식이다. $G_1(1, 1) = 0$이므로 $G_1(X, X) = X^{d-2}G_1(1, 1) = 0$이고, $k[X]$ 위의 $Y$의 다항식으로 보아 $Y - X$가 $G_1$을 나눈다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)). 따라서 $F_0 \in XY(X - Y)S$이다.

**3.** 둘 다 $d = 0$에서 차원이 $1$이다. $d \ge 1$이라 하자. 1에 의해 $S(D)_d$의 기저는 $X^d, Y^d, Z^d$의 동치류이므로 차원은 $3$이다.

2의 증명에서 $F \in \operatorname{Van}_{\mathbb{P}}(D')$인 것은 정확히 $F(X, Y, 0)$이 $XY(X - Y)$의 배수일 때이다. 그러므로 $S(D')_d$의 차원은 $X$와 $Y$의 $d$차 동차다항식 전체의 차원 $d + 1$에서 $XY(X - Y)$의 배수인 것의 차원을 뺀 값이다. 뒤의 차원은 $d \le 2$이면 $0$이고 $d \ge 3$이면 $(d - 3) + 1$이다. 따라서 $\dim_k S(D')_d$는 $d = 1$이면 $2$, $d \ge 2$이면 $3$이다. 정리하면 다음과 같다.

| $d$ | $0$ | $1$ | $2$ | $3$ 이상 |
|---|---|---|---|---|
| $\dim_k S(D)_d$ | $1$ | $3$ | $3$ | $3$ |
| $\dim_k S(D')_d$ | $1$ | $2$ | $3$ | $3$ |

$d = 1$에서의 차이는 세 점을 모두 지나는 직선이 있는지를 나타낸다.

**4.** $\operatorname{Van}_{\mathbb{P}}(D)$가 $g_1$과 $g_2$로 생성된다고 하자. 1에 의해 $\operatorname{Van}_{\mathbb{P}}(D)$의 모든 원소는 $0$차와 $1$차 동차 부분이 $0$이다. 따라서 $h_1g_1 + h_2g_2$의 $2$차 동차 부분은 $h_1$과 $h_2$의 상수항을 $c_1$, $c_2$라 할 때 $c_1(g_1)_{(2)} + c_2(g_2)_{(2)}$이다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)). 그러면 $\operatorname{Van}_{\mathbb{P}}(D)$에 속하는 $2$차 동차다항식 전체의 차원은 $2$ 이하이다. 그런데 여기에는 일차독립인 $XY$, $YZ$, $ZX$가 있으므로 모순이다.
:::

:::exercise[초곡면의 동차 좌표환의 차원]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$이며 $S = k[X_1, \dots, X_{n+1}]$이라 하자. $F \in S$는 차수가 $m \ge 1$인 $0$이 아닌 동차다항식이고 기약원의 제곱으로 나누어떨어지지 않는다. $X = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^n(k)$라 하자.

1. $d < m$이면 $\dim_k S(X)_d = C(n + d, n)$이고, $d \ge m$이면
   $$
   \begin{aligned}
   &\dim_k S(X)_d \\
   &\ = C(n + d, n) \\
   &\quad - C(n + d - m, n)
   \end{aligned}
   $$
   임을 보여라.
2. $n = 2$이고 $d \ge m$이면
   $$
   \begin{aligned}
   &\dim_k S(X)_d \\
   &\ = dm + 1 - \tfrac{(m - 1)(m - 2)}{2}
   \end{aligned}
   $$
   임을 보여라. $m = 3$일 때 $d = 0, 1, 2, 3, 4$에서의 값을 적어라.
3. $n = 2$이고 $F'$도 차수가 $m'$인 같은 조건의 동차다항식이며 $X' = \mathbf{Z}_{\mathbb{P}}(F')$이라 하자. $X$를 $X'$으로 옮기는 사영변환이 있으면 $m = m'$임을 보여라.
:::

:::solution
**1.** $F$를 나누는 기약원을 연관원끼리 하나만 남긴 것을 $G_1, \dots, G_r$이라 하면, $F$가 기약원의 제곱으로 나누어떨어지지 않으므로 $F$는 $G_1 \cdots G_r$의 상수배이다. [[projective-algebraic-set-examples|사영 대수적 집합의 예]]의 (2)에 의해 $X \ne \emptyset$이고 $\operatorname{Van}_{\mathbb{P}}(X) = FS$이다. $FS$에 속하는 $0$이 아닌 $d$차 동차다항식은 $d < m$이면 없고, $d \ge m$이면 정확히 $H \in S_{d-m}$, $H \ne 0$에 대한 $FH$이다. $S$는 정역이므로 $H$를 $FH$로 보내는 선형사상은 단사이고 $\dim_k(FS \cap S_d) = \dim_k S_{d-m}$이다. $\dim_k S_d = C(n + d, n)$이므로([[homogeneous-ideal|동차 아이디얼]]의 (1)) [[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 (2)의 (i)에서 결론이 나온다.

**2.** $C(d + 2, 2) = \frac{(d + 2)(d + 1)}{2}$이다. $e = d + 1$로 두면
$$
\begin{aligned}
&\frac{e(e + 1) - (e - m)(e - m + 1)}{2} \\
&\quad = \frac{2em - m^2 + m}{2} \\
&\quad = dm + \frac{3m - m^2}{2}
\end{aligned}
$$
이고, $1 - \frac{(m-1)(m-2)}{2} = \frac{3m - m^2}{2}$이다. $m = 3$이면 $d = 0, 1, 2$에서는 $1, 3, 6$이고, $d \ge 3$에서는 $3d$이므로 $d = 3, 4$에서는 $9, 12$이다.

**3.** $M \in GL_3(k)$가 정하는 사영변환이 $X$를 $X'$으로 옮긴다고 하자. $G \in S$의 부정원에 $M$이 정하는 일차식을 대입한 다항식을 $G \circ M$이라 하면, $v \ne 0$에서 $(G \circ M)(v) = G(Mv)$이다. $G$를 $G \circ M$으로 보내는 함수는 $S_d$에서 $S_d$로의 선형 전단사이고(역은 $M^{-1}$로 만든 것이다), $G \in S_d$가 $X'$에서 $0$인 것은 정확히 $G \circ M$이 $X$에서 $0$일 때이다. 따라서 $\operatorname{Van}_{\mathbb{P}}(X') \cap S_d$와 $\operatorname{Van}_{\mathbb{P}}(X) \cap S_d$의 차원이 같고, 모든 $d$에서 $\dim_k S(X)_d = \dim_k S(X')_d$이다. $m$과 $m'$보다 큰 $d$와 $d + 1$에서 2의 식을 빼면 $\dim_k S(X)_{d+1} - \dim_k S(X)_d = m$이고 $X'$에서는 $m'$이다. 따라서 $m = m'$이다.
:::

:::exercise[모든 동차다항식이 드는 가장 작은 차수]
$k$가 체이고 $S = k[X_1, \dots, X_{n+1}]$이라 하자. 동차 아이디얼 $I$에 대하여 $S_d \subseteq I$인 정수 $d \ge 0$이 있을 때, 그 가운데 가장 작은 것을 $\delta(I)$로 쓴다.

1. $a_1, \dots, a_{n+1}$이 자연수이고 $I = X_1^{a_1}S + \cdots + X_{n+1}^{a_{n+1}}S$이면
   $$
   \begin{aligned}
   \delta(I) &= (a_1 - 1) + \cdots \\
   &\quad + (a_{n+1} - 1) + 1
   \end{aligned}
   $$
   임을 보여라.
2. $k$가 대수적으로 닫혀 있고 $n = 1$이며, $F$와 $G$가 차수가 $a \ge 1$, $b \ge 1$인 동차다항식이고 $\mathbb{P}^1(k)$에 공통 영점이 없다고 하자. $\delta(FS + GS) = a + b - 1$임을 보여라.
3. $k$가 대수적으로 닫혀 있고 $n = 1$이며 $I = (X_1^2 - X_2^2)S + (X_1X_2)S$일 때 $\delta(I)$를 구하고, $X_1^3$과 $X_2^3$을 두 생성원으로 나타내어라.
:::

:::solution
**1.** 오른쪽 값을 $N$이라 하자. 전체 차수가 $N$인 단항식 $X_1^{e_1} \cdots X_{n+1}^{e_{n+1}}$에서 모든 $i$에 대하여 $e_i \le a_i - 1$이면 차수가 $N - 1$ 이하가 되므로, $e_i \ge a_i$인 $i$가 있다. 따라서 이 단항식은 $I$에 속하고 $S_N \subseteq I$이다.

$I$의 원소에 나타나는 단항식은 모두 어떤 $X_i^{a_i}$의 배수이다. 그러므로 전체 차수가 $N - 1$인 단항식 $X_1^{a_1 - 1} \cdots X_{n+1}^{a_{n+1} - 1}$은 $I$에 속하지 않고 $S_{N-1} \not\subseteq I$이다. $d < N - 1$이면서 $S_d \subseteq I$이면 $S_{N-1}$의 단항식은 모두 $d$차 단항식의 배수이므로 $S_{N-1} \subseteq I$가 되어 모순이다. 따라서 $\delta(I) = N$이다.

**2.** $F$와 $G$를 모두 나누는 기약원 $H$가 있으면, 동차다항식의 인수이므로 $H$도 차수가 $1$ 이상인 동차다항식이고 $\mathbf{Z}_{\mathbb{P}}(H) \ne \emptyset$이다([[projective-algebraic-set-examples|사영 대수적 집합의 예]]의 (2)). 그 점은 $F$와 $G$의 공통 영점이므로 모순이다. 따라서 그런 기약원은 없고, $S$가 유일 인수분해 정역이므로 $FS \cap GS = FGS$이다.

$I = FS + GS$라 하자. $e < 0$이면 $S_e = \{0\}$으로 정한다. $e \ge -1$이면 $\dim_k S_e = e + 1$이다. $I$의 원소의 $d$차 동차 부분을 취하면 $I \cap S_d = FS_{d-a} + GS_{d-b}$이고, $FS_{d-a} \cap GS_{d-b} = FGS_{d-a-b}$이다.

$d = a + b - 1$이면 세 첨수는 차례로 $b - 1$, $a - 1$, $-1$이므로
$$
\dim_k(I \cap S_d) = b + a - 0 = d + 1
$$
이고 $S_d \subseteq I$이다. $d = a + b - 2$이면 $d \ge 0$이고, 첨수 $b - 2$와 $a - 2$는 $-1$ 이상이므로
$$
\begin{aligned}
\dim_k(I \cap S_d) &= (b - 1) + (a - 1) \\
&= d < d + 1
\end{aligned}
$$
이고 $S_d \not\subseteq I$이다. $S_e \subseteq I$이면 $e$보다 큰 모든 차수에서도 그러하므로 $a + b - 2$보다 작은 차수도 아니다. 따라서 $\delta(I) = a + b - 1$이다.

**3.** $X_1X_2 = 0$이고 $X_1^2 = X_2^2$이면 두 좌표가 모두 $0$이므로 공통 영점이 없다. 2에 의해 $\delta(I) = 2 + 2 - 1 = 3$이다. 실제로
$$
\begin{aligned}
X_1^3 &= X_1(X_1^2 - X_2^2) + X_2(X_1X_2), \\
X_2^3 &= -X_2(X_1^2 - X_2^2) + X_1(X_1X_2)
\end{aligned}
$$
이다.
:::

:::exercise[세 직선과 모두 만나는 직선]
$k$가 체이고, $L_1$, $L_2$, $L_3$이 $\mathbb{P}^3(k)$의 직선으로서 어느 둘도 만나지 않는다고 하자.

1. $P$가 $L_1$에도 $L_2$에도 속하지 않는 점이면, $P$를 지나고 $L_1$, $L_2$와 모두 만나는 직선이 정확히 하나 있음을 보여라.
2. $k^4$의 표준기저를 $e_1, e_2, e_3, e_4$라 하자. $L_1$, $L_2$, $L_3$을 차례로
   $$
   \begin{aligned}
   &\mathbb{P}(\operatorname{span}_k(e_1, e_2)), \\
   &\mathbb{P}(\operatorname{span}_k(e_3, e_4)), \\
   &\mathbb{P}(\operatorname{span}_k(e_1 + e_3,\ e_2 + e_4))
   \end{aligned}
   $$
   로 옮기는 사영변환이 있음을 보여라.
3. 2의 세 직선에 대하여, 셋과 모두 만나는 직선들의 합집합이 $\mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3)$임을 보여라.
4. $k$의 원소가 $q$개이면 $L_1$, $L_2$, $L_3$과 모두 만나는 직선은 몇 개이고, 그 합집합의 점은 몇 개인가?
:::

:::solution
$L_i = \mathbb{P}(W_i)$라 하자. $W_i$는 $k^4$의 $2$차원 부분공간이고, 만나지 않는다는 것은 $i \ne j$일 때 $W_i \cap W_j = \{0\}$이라는 것이다.

**1.** $\dim_k W_1 + \dim_k W_2 = 4$이고 $W_1 \cap W_2 = \{0\}$이므로 $k^4$의 모든 원소는 $w_1 + w_2$($w_1 \in W_1$, $w_2 \in W_2$)로 정확히 한 가지로 쓰인다. $P = [v]$이고 $v = w_1 + w_2$라 하자. $P$가 $L_1$에도 $L_2$에도 속하지 않으므로 $w_1 \ne 0$이고 $w_2 \ne 0$이다. 직선 $\mathbb{P}(\operatorname{span}_k(w_1, w_2))$은 $P$, $[w_1] \in L_1$, $[w_2] \in L_2$를 지난다.

거꾸로 $P$를 지나는 직선이 $[u_1] \in L_1$과 $[u_2] \in L_2$를 지난다고 하자. 두 점은 다르므로 이 직선은 $\mathbb{P}(\operatorname{span}_k(u_1, u_2))$이고, $v = c_1u_1 + c_2u_2$인 $c_1, c_2 \in k$가 있다. 쓰는 방법이 하나뿐이므로 $w_1 = c_1u_1$, $w_2 = c_2u_2$이고, 둘 다 $0$이 아니므로 이 직선은 $\mathbb{P}(\operatorname{span}_k(w_1, w_2))$과 같다.

**2.** $b_1, b_2$가 $W_3$의 기저이고 $b_i = g_i + h_i$($g_i \in W_1$, $h_i \in W_2$)라 하자. $c_1g_1 + c_2g_2 = 0$이면 $c_1b_1 + c_2b_2 = c_1h_1 + c_2h_2 \in W_3 \cap W_2 = \{0\}$이므로 $c_1 = c_2 = 0$이다. 곧 $g_1, g_2$는 $W_1$의 기저이다. 같은 까닭으로 $h_1, h_2$는 $W_2$의 기저이다. 따라서 $g_1, g_2, h_1, h_2$는 $k^4$의 기저이고, 이것을 차례로 $e_1, e_2, e_3, e_4$로 보내는 가역행렬 $M$이 있다. $M$은 $b_1$과 $b_2$를 $e_1 + e_3$과 $e_2 + e_4$로 보낸다. $M$이 정하는 사영변환이 구하는 것이다([[projective-space-over-a-field|체 위의 사영공간]]의 (5)의 (iii)).

**3.** 셋과 모두 만나는 직선은 $L_3$의 어느 점 $P = [\alpha : \beta : \alpha : \beta]$를 지나고 $L_1$, $L_2$와 만난다. $P$는 $L_1$에도 $L_2$에도 속하지 않으므로 1에 의해 그런 직선은
$$
\begin{aligned}
\ell_{[\alpha : \beta]} = \{&[s\alpha : s\beta : t\alpha : t\beta] : \\
&(s, t) \in k^2 - \{0\}\}
\end{aligned}
$$
하나이다. 이 점들에서 $X_1X_4 - X_2X_3$의 값은 $s\alpha t\beta - s\beta t\alpha = 0$이다.

거꾸로 $x \ne 0$이고 $x_1x_4 = x_2x_3$이라 하자. $(x_1, x_2)$와 $(x_3, x_4)$를 행으로 갖는 행렬의 행렬식이 $0$이므로 두 행은 일차종속이고, 둘 다 어떤 $(\alpha, \beta) \ne (0, 0)$의 상수배이다. $(x_1, x_2) = s(\alpha, \beta)$, $(x_3, x_4) = t(\alpha, \beta)$라 하면 $x \ne 0$이므로 $(s, t) \ne (0, 0)$이고 $[x] \in \ell_{[\alpha : \beta]}$이다.

**4.** 사영변환은 직선을 직선으로 보내는 전단사이므로 2의 세 직선에서 세면 된다. $\ell_{[\alpha : \beta]}$의 점에서 $(s\alpha, s\beta)$와 $(t\alpha, t\beta)$ 가운데 하나는 $0$이 아니고, 그것이 $[\alpha : \beta]$를 정한다. 따라서 서로 다른 $[\alpha : \beta]$는 만나지 않는 두 직선을 준다. $[\alpha : \beta]$는 $\mathbb{P}^1(k)$의 점이므로 직선은 $q + 1$개이고, 직선 하나에 점이 $q + 1$개 있으므로(체 위의 사영공간의 (6)) 합집합의 점은 $(q + 1)^2$개이다.
:::

:::exercise[유한체 위의 사영직선에서 0인 다항식]
$k$가 원소 $q$개의 유한체이고 $S = k[X_1, X_2]$라 하자.

1. $\operatorname{Van}_{\mathbb{P}}(\mathbb{P}^1(k)) = (X_1^qX_2 - X_1X_2^q)S$임을 보여라.
2. 모든 $d \ge 0$에서 $\dim_k S(\mathbb{P}^1(k))_d$가 $d + 1$과 $q + 1$ 가운데 크지 않은 쪽임을 보여라.
3. $q = 2$이고 $F = X_1^2 + X_1X_2 + X_2^2$이라 하자. $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$이지만 어떤 $d \ge 0$에서도 $S_d \subseteq FS$가 아님을 보여라. [[projective-nullstellensatz|사영 영점정리]]의 어느 가정이 빠졌는가?
:::

:::solution
**1.** $G = X_1^qX_2 - X_1X_2^q$이라 하자. 모든 $a \in k$에서 $a^q = a$이므로([[order-of-a-finite-field|유한체의 원소 개수]]의 (6)) $G$는 $\mathbb{P}^1(k)$의 모든 점에서 $0$이다. 또 $X^q - X$와 $\prod_{c \in k}(X - c)$는 모두 차수가 $q$인 모닉 다항식이므로 그 차는 $0$이거나 차수가 $q$보다 작고, $k$의 원소 $q$개에서 모두 $0$이다. 따라서 둘은 같다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)). 양쪽을 동차화하고 $X_2$를 곱하면
$$
G = X_2\prod_{c \in k}(X_1 - cX_2)
$$
이다.

$\operatorname{Van}_{\mathbb{P}}(\mathbb{P}^1(k))$는 동차 아이디얼이므로 거기에 속하는 $0$이 아닌 $d$차 동차다항식 $H$가 $G$의 배수임을 보이면 된다. $H(1, 0) = 0$이므로 $X_1^d$의 계수가 $0$이고 $X_2 \mid H$이다. $c \in k$이면 $H(cX_2, X_2) = X_2^dH(c, 1) = 0$이므로 $X_1 - cX_2 \mid H$이다(다항식의 인수 정리와 근의 개수의 (2)를 $k[X_2]$ 위의 $X_1$의 다항식에 쓴다). $X_2$와 $X_1 - cX_2$($c \in k$)는 서로 연관원이 아닌 기약원이고 $S$는 유일 인수분해 정역이므로 이들의 곱 $G$가 $H$를 나눈다.

**2.** $G$의 차수는 $q + 1$이고 $S$는 정역이므로 $GS \cap S_d$의 차원은 $d \le q$이면 $0$이고, $d \ge q + 1$이면 $\dim_k S_{d-q-1} = d - q$이다. $\dim_k S_d = d + 1$에서 빼면 $d \le q$일 때 $d + 1$, $d \ge q + 1$일 때 $q + 1$이다. $q + 1$은 $\mathbb{P}^1(k)$의 점의 개수이다.

**3.** $\mathbb{P}^1(k)$의 세 점 $[1:0]$, $[0:1]$, $[1:1]$에서 $F$의 값은 모두 $1$이므로 $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$이다. $FS \cap S_d$의 차원은 $d \le 1$이면 $0$이고 $d \ge 2$이면 $d - 1$이다. 어느 경우에도 $\dim_k S_d = d + 1$보다 작으므로 $S_d \subseteq FS$가 아니다. 사영 영점정리는 $k$가 대수적으로 닫혀 있다고 가정하는데, 원소가 두 개인 체는 그렇지 않다. 실제로 $F$는 $\omega^2 + \omega + 1 = 0$인 $\omega$를 갖는 더 큰 체에서는 영점 $[\omega : 1]$을 갖는다.
:::
