---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "4.2, Exercise 4.2.1 (p.329) — 문제 '부호가 바뀌는 다항식'의 앞부분과 같은 발상(두 변수를 바꾼 다항식과의 차가 두 변수의 차로 나누어떨어진다)"
added: 2026-12-22
---

:::exercise[꼭짓점 네 개인 사이클의 색칠]
그래프 $G$의 꼭짓점이 $v_1, v_2, v_3, v_4$이고 변이 $\{v_1, v_2\}$, $\{v_2, v_3\}$, $\{v_3, v_4\}$, $\{v_1, v_4\}$라 하자. $P = \mathbb{C}[X_1, X_2, X_3, X_4]$에서 자연수 $k$에 대한 꼭짓점의 식과 변의 식으로 생성한 아이디얼을 $I_k$라 하자.

1. 사전식 순서에 관한 $I_2$의 그뢰브너 기저를 하나 구하고 $\dim_{\mathbb{C}} P/I_2$를 구하라.
2. $X_1 - X_3 \in I_2$임을 식으로 보여라.
3. $\dim_{\mathbb{C}} P/I_3$을 구하라.
4. $X_1 - X_3 \notin I_3$이지만 $(X_1 - X_3)(X_2 - X_4) \in I_3$임을 보여라.
:::

:::solution
**1.** [[graph-coloring-ideal|그래프 색칠과 연립방정식]]의 $k = 2$인 식은 $X_i^2 - 1$ 네 개와 $X_1 + X_2$, $X_2 + X_3$, $X_3 + X_4$, $X_1 + X_4$이다. 사전식 순서로 $X_1$이 가장 앞이다.
$$
\begin{aligned}
G' = \bigl(&X_1 + X_2,\ X_2 + X_3, \\
&X_3 + X_4,\ X_4^2 - 1\bigr)
\end{aligned}
$$
로 두고 $G'$으로 생성한 아이디얼을 $J$라 하자. $J \subseteq I_2$이다. 거꾸로
$$
\begin{aligned}
X_1 + X_4 = {} &(X_1 + X_2) - (X_2 + X_3) \\
&+ (X_3 + X_4) \in J
\end{aligned}
$$
이고, $i = 3, 2, 1$의 차례로
$$
\begin{aligned}
X_i^2 - 1 = {} &(X_i - X_{i+1})(X_i + X_{i+1}) \\
&+ (X_{i+1}^2 - 1) \in J
\end{aligned}
$$
이다. 따라서 $J = I_2$이다. $G'$의 선두 지수에 해당하는 단항식은 $X_1$, $X_2$, $X_3$, $X_4^2$이고 두 개씩 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $G'$은 $I_2$의 그뢰브너 기저이다. [[standard-monomials|표준 단항식과 몫환의 기저]]의 (5)와 (3)에 의해 표준 단항식은 $1$, $X_4$이고 차원은 $2$이다.

**2.** $X_1 - X_3 = (X_1 + X_2) - (X_2 + X_3) \in I_2$이다.

**3.** 그래프 색칠과 연립방정식의 (4)에 의해 차원은 $G$의 올바른 $3$-색칠 $c$의 개수이다. $v_1$과 $v_3$은 인접하지 않고, $v_2$와 $v_4$는 각각 $v_1$, $v_3$과만 인접한다.

- $c(v_1) = c(v_3)$이면 그 색이 $3$가지이고, $v_2$와 $v_4$의 색은 각각 나머지 $2$가지이다. 모두 $3 \cdot 2 \cdot 2 = 12$개이다.
- $c(v_1) \ne c(v_3)$이면 두 색을 정하는 방법이 $3 \cdot 2 = 6$가지이고, $v_2$와 $v_4$는 둘 다 남은 한 색이다. 모두 $6$개이다.

따라서 $\dim_{\mathbb{C}} P/I_3 = 18$이다.

**4.** 3의 둘째 경우의 색칠이 있으므로 그래프 색칠과 연립방정식의 (5)에 의해 $X_1 - X_3 \notin I_3$이다.

그 (2)에 의해 $\mathbf{Z}(I_3)$의 점은 올바른 $3$-색칠 $c$에서 얻은 것이고, 꼭짓점의 색이 같으면 좌표도 같다. 3에서 본 대로 모든 올바른 $3$-색칠에서 $c(v_1) = c(v_3)$이거나 $c(v_2) = c(v_4)$이므로 $(X_1 - X_3)(X_2 - X_4)$의 값은 $\mathbf{Z}(I_3)$의 모든 점에서 $0$이다. (5)에 의해 이 다항식은 $I_3$에 속한다.
:::

:::exercise[꼭짓점이 홀수 개인 사이클과 두 색]
$n \ge 3$이고 그래프 $G$의 꼭짓점이 $v_1, \dots, v_n$, 변이 $1 \le i \le n - 1$인 $\{v_i, v_{i+1}\}$과 $\{v_1, v_n\}$이라 하자. $P = \mathbb{C}[X_1, \dots, X_n]$에서 $k = 2$인 꼭짓점의 식과 변의 식으로 생성한 아이디얼을 $I$라 하자.

1. $n$이 홀수이면 $2X_1$이 변의 식에 $1$이나 $-1$을 곱한 것의 합임을 보이고, 이것으로 $1 \in I$임을 보여라.
2. $n$이 짝수이면 $1 \notin I$임을 보여라.
:::

:::solution
[[graph-coloring-ideal|그래프 색칠과 연립방정식]]의 $k = 2$인 변의 식은 $X_i + X_{i+1}$($1 \le i \le n - 1$)과 $X_1 + X_n$이고, 꼭짓점의 식은 $X_i^2 - 1$이다.

**1.** 이웃한 항이 상쇄되므로
$$
\begin{aligned}
&\sum_{i=1}^{n-1} (-1)^{i-1}(X_i + X_{i+1}) \\
&\quad = X_1 + (-1)^{n-2}X_n
\end{aligned}
$$
이다. $n$이 홀수이면 오른쪽은 $X_1 - X_n$이다. 여기에 변의 식 $X_1 + X_n$을 더하면 $2X_1$이다. 따라서 $2X_1 \in I$이고
$$
1 = \tfrac{1}{2}X_1 \cdot 2X_1 - (X_1^2 - 1) \in I
$$
이다. 그래프 색칠과 연립방정식의 (3)에 의해 이 등식은 $G$의 올바른 $2$-색칠이 없다는 증거이다.

**2.** $i$가 홀수이면 $c(v_i) = 1$, 짝수이면 $c(v_i) = 2$로 둔다. $v_i$와 $v_{i+1}$의 색은 다르고, $n$이 짝수이므로 $v_1$과 $v_n$의 색도 다르다. $c$는 올바른 $2$-색칠이므로 같은 (3)에 의해 $1 \notin I$이다.
:::

:::exercise[두 이차식으로 매개화된 집합]
$F$가 체이고 $W = \{(t^2 + t,\ t^2 - t) : t \in F\} \subseteq F^2$이라 하자. $B = F[U, V]$이고 $\varphi : B \to F[T]$가 $\varphi(h) = h(T^2 + T, T^2 - T)$인 환 준동형이라 하자. 여기서 $F[T]$는 부정원이 하나인 여러 변수의 다항식환이고 그 부정원을 $T$로 썼다.

1. $F$의 표수가 $2$가 아니면
   $$
   \begin{aligned}
   &\operatorname{Ker} \varphi = gB, \\
   &g = (U - V)^2 - 2(U + V)
   \end{aligned}
   $$
   임을 보여라.
2. $F$의 표수가 $2$가 아니면 $W = \mathbf{Z}(g)$임을 보여라.
3. $F = \mathbb{Z}_2$이면 $\operatorname{Ker} \varphi = (U - V)B$이고 $W \ne \mathbf{Z}(\operatorname{Ker} \varphi)$임을 보여라.
:::

:::solution
$Q = F[T, U, V]$이고 부정원의 차례가 $T, U, V$인 사전식 순서를 쓴다. $B$의 원소와 그것을 $Q$로 옮긴 것을 같은 글자로 쓰고
$$
\begin{aligned}
b_1 &= U - T^2 - T, \\
b_2 &= V - T^2 + T, \\
J &= b_1Q + b_2Q
\end{aligned}
$$
라 하자. 사전식 순서는 [[elimination-order|소거 순서]]의 (2)에 의해 첫째 부정원의 소거 순서이므로, [[kernel-by-elimination|다항식 대입의 핵]]의 (3)에 의해 $J$의 그뢰브너 기저에서 $T$가 나타나지 않는 항이 $\operatorname{Ker} \varphi$를 생성한다.

**1.** $2$는 $F$에서 가역이다. $m = \frac{1}{2}(U - V)$, $a = T - m$으로 두자.
$$
\begin{aligned}
b_1 - b_2 &= U - V - 2T = -2a, \\
b_1 + b_2 &= U + V - 2T^2
\end{aligned}
$$
이고, $g = 4m^2 - 2(U + V)$이므로
$$
\begin{aligned}
2(b_1 + b_2) &= 2(U + V) - 4T^2 \\
&= -g - 4(T^2 - m^2) \\
&= -g - 4(T + m)a
\end{aligned}
$$
이다. 첫째 등식에서 $a \in J$이고, 이어서 셋째 등식에서 $g \in J$이다. 거꾸로 두 등식에 의해 $b_1 - b_2$와 $b_1 + b_2$는 $aQ + gQ$에 속하고, $2$가 가역이므로 $b_1$과 $b_2$도 그렇다. 따라서 $J = aQ + gQ$이다. $a$와 $g$의 선두 지수에 해당하는 단항식은 $T$와 $U^2$이고 서로소이므로 [[buchberger-product-criterion|선두 지수가 서로소인 쌍]]의 (4)에 의해 $(a, g)$는 $J$의 그뢰브너 기저이다. $T$가 나타나지 않는 항은 $g$뿐이므로 $\operatorname{Ker} \varphi = gB$이다.

**2.** [[implicitization|매개식으로 주어진 집합의 방정식]]의 (1)에 의해 $W \subseteq \mathbf{Z}(g)$이다. 거꾸로 $(u, v) \in \mathbf{Z}(g)$라 하고 $t = \frac{1}{2}(u - v)$로 두자. $4t^2 = (u - v)^2 = 2(u + v)$이므로 $t^2 = \frac{1}{2}(u + v)$이고
$$
\begin{aligned}
t^2 + t &= \tfrac{1}{2}(u + v) + \tfrac{1}{2}(u - v) = u, \\
t^2 - t &= \tfrac{1}{2}(u + v) - \tfrac{1}{2}(u - v) = v
\end{aligned}
$$
이다. 따라서 $(u, v) \in W$이다.

**3.** $\mathbb{Z}_2$에서는 $-1 = 1$이므로 $T^2 - T = T^2 + T$이고 $b_1 - b_2 = U - V$이다. 그러므로 $J = (U - V)Q + (T^2 - T - V)Q$이다. 두 생성원의 선두 지수에 해당하는 단항식은 $U$와 $T^2$이고 서로소이므로, 두 생성원은 $J$의 그뢰브너 기저를 이룬다. $T$가 나타나지 않는 항은 $U - V$뿐이므로 $\operatorname{Ker} \varphi = (U - V)B$이다.

$t = 0$이거나 $t = 1$이면 $t^2 + t = 0$이므로 $W = \{(0, 0)\}$이다. 그러나 $(1, 1) \in \mathbf{Z}(U - V)$이다.
:::

:::exercise[네제곱의 합]
$R$이 단위원을 갖는 가환환이고, $R[X, Y, Z]$의 기본대칭다항식을 $\mathfrak{e}_1$, $\mathfrak{e}_2$, $\mathfrak{e}_3$이라 하자.

1. $X^4 + Y^4 + Z^4$을 $\mathfrak{e}_1$, $\mathfrak{e}_2$, $\mathfrak{e}_3$의 다항식으로 써라. 사전식 순서에 관한 선두항을 차례로 지워라.
2. $a, b, c \in R$이고 $a + b + c = 0$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &2(a^4 + b^4 + c^4) \\
   &\quad = (a^2 + b^2 + c^2)^2
   \end{aligned}
   $$
:::

:::solution
**1.** $R = \mathbb{Z}$일 때 구한다. [[fundamental-theorem-of-symmetric-polynomials|대칭다항식의 기본정리]]의 (5)의 (i)을, 정수 $m$을 $m \cdot 1$로 보내는 환 준동형 $\mathbb{Z} \to R$에 쓰면 같은 등식이 $R[X, Y, Z]$에서도 성립한다.

다음과 같이 줄여 쓴다. $s_{31}$은 $X^3Y$와 여기서 부정원의 자리를 바꾸어 얻는 서로 다른 단항식 여섯 개의 합, $s_{22} = X^2Y^2 + Y^2Z^2 + Z^2X^2$, $s_{211} = X^2YZ + XY^2Z + XYZ^2$, $s_4 = X^4 + Y^4 + Z^4$이다. 직접 전개하면
$$
\begin{aligned}
\mathfrak{e}_1^4 &= s_4 + 4s_{31} + 6s_{22} + 12s_{211}, \\
\mathfrak{e}_1^2\mathfrak{e}_2 &= s_{31} + 2s_{22} + 5s_{211}, \\
\mathfrak{e}_2^2 &= s_{22} + 2s_{211}, \\
\mathfrak{e}_1\mathfrak{e}_3 &= s_{211}
\end{aligned}
$$
이다. 둘째 줄은 $\mathfrak{e}_1^2 = (X^2 + Y^2 + Z^2) + 2\mathfrak{e}_2$에 $\mathfrak{e}_2$를 곱한 것이다. $(X^2 + Y^2 + Z^2)\mathfrak{e}_2 = s_{31} + s_{211}$이고 $2\mathfrak{e}_2^2 = 2s_{22} + 4s_{211}$이다.

대칭다항식의 기본정리의 (2)에 의해 $\mathfrak{e}_1^{\gamma_1}\mathfrak{e}_2^{\gamma_2}\mathfrak{e}_3^{\gamma_3}$의 선두 지수는 $(\gamma_1 + \gamma_2 + \gamma_3, \gamma_2 + \gamma_3, \gamma_3)$이다.

- $s_4$의 선두항은 $X^4$이고 $\gamma = (4, 0, 0)$이다. $s_4 - \mathfrak{e}_1^4 = -4s_{31} - 6s_{22} - 12s_{211}$이다.
- 선두항이 $-4X^3Y$이고 $\gamma = (2, 1, 0)$이다. $4\mathfrak{e}_1^2\mathfrak{e}_2$를 더하면 $2s_{22} + 8s_{211}$이다.
- 선두항이 $2X^2Y^2$이고 $\gamma = (0, 2, 0)$이다. $2\mathfrak{e}_2^2$을 빼면 $4s_{211} = 4\mathfrak{e}_1\mathfrak{e}_3$이다.

따라서
$$
\begin{aligned}
&X^4 + Y^4 + Z^4 \\
&\quad = \mathfrak{e}_1^4 - 4\mathfrak{e}_1^2\mathfrak{e}_2 + 2\mathfrak{e}_2^2 + 4\mathfrak{e}_1\mathfrak{e}_3
\end{aligned}
$$
이다.

**2.** $e_2 = ab + bc + ca$라 하자. 1의 등식에 $(a, b, c)$를 대입하면 $\mathfrak{e}_1$의 값이 $0$이므로 $a^4 + b^4 + c^4 = 2e_2^2$이다. 또 $a^2 + b^2 + c^2 = (a + b + c)^2 - 2e_2 = -2e_2$이다. 따라서
$$
\begin{aligned}
(a^2 + b^2 + c^2)^2 &= 4e_2^2 \\
&= 2(a^4 + b^4 + c^4)
\end{aligned}
$$
이다.
:::

:::exercise[두 근의 곱을 근으로 갖는 삼차식]
$R$이 단위원을 갖는 가환환이고 $r_1, r_2, r_3 \in R$이며 $R[T]$에서
$$
\begin{aligned}
&T^3 + aT^2 + bT + c \\
&\quad = (T - r_1)(T - r_2)(T - r_3)
\end{aligned}
$$
이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &(T - r_1r_2)(T - r_1r_3)(T - r_2r_3) \\
   &\quad = T^3 - bT^2 + acT - c^2
   \end{aligned}
   $$
2. $z_1, z_2, z_3$이 $T^3 - 2T^2 + 3T - 4$의 복소수 근을 중복도까지 늘어놓은 것일 때, $z_1z_2$, $z_1z_3$, $z_2z_3$을 근으로 갖는 모닉 삼차식을 구하라.
3. $(z_1z_2)^2 + (z_1z_3)^2 + (z_2z_3)^2$을 구하고, 이 값으로 $z_1, z_2, z_3$ 가운데 실수가 아닌 복소수가 있음을 보여라.
:::

:::solution
**1.** [[roots-and-coefficients|근과 계수의 관계]]의 (2)에 의해
$$
\begin{aligned}
r_1 + r_2 + r_3 &= -a, \\
r_1r_2 + r_1r_3 + r_2r_3 &= b, \\
r_1r_2r_3 &= -c
\end{aligned}
$$
이다. 세 원소 $r_1r_2$, $r_1r_3$, $r_2r_3$의 합은 $b$이다. 두 개씩 곱한 것의 합은
$$
\begin{aligned}
&r_1^2r_2r_3 + r_1r_2^2r_3 + r_1r_2r_3^2 \\
&\quad = r_1r_2r_3(r_1 + r_2 + r_3) \\
&\quad = (-c)(-a) = ac
\end{aligned}
$$
이고, 모두 곱한 것은 $(r_1r_2r_3)^2 = c^2$이다. 같은 항목의 (1)에 의해 왼쪽을 전개하면 $T^3 - bT^2 + acT - c^2$이다.

**2.** $a = -2$, $b = 3$, $c = -4$이므로 $ac = 8$, $c^2 = 16$이다. 구하는 삼차식은
$$
T^3 - 3T^2 + 8T - 16
$$
이다.

**3.** 세 수의 제곱의 합은 합의 제곱에서 두 개씩 곱한 것의 합의 두 배를 뺀 것이므로, 2의 계수에서 $3^2 - 2 \cdot 8 = -7$이다. $z_1, z_2, z_3$이 모두 실수이면 $z_1z_2$, $z_1z_3$, $z_2z_3$도 실수이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)에 의해 제곱의 합은 $0$ 이상이다. $-7 < 0$이므로 실수가 아닌 복소수가 있다.
:::

:::exercise[매개변수가 있는 삼차방정식의 실근의 개수]
실수 $c$에 대하여 $f_c = T^3 - 3T^2 + c \in \mathbb{R}[T]$라 하자.

1. $f_c$의 판별식을 구하라.
2. $f_c$의 서로 다른 실근의 개수를 $c$의 범위에 따라 구하라.
:::

:::solution
**1.** [[discriminant-of-a-cubic|삼차식의 판별식]]의 식에서 $T^2$의 계수가 $-3$, $T$의 계수가 $0$, 상수항이 $c$이므로
$$
\begin{aligned}
\mathfrak{D}(f_c) &= -4(-3)^3c - 27c^2 \\
&= 108c - 27c^2 \\
&= 27c(4 - c)
\end{aligned}
$$
이다.

**2.** $27c(4 - c)$는 $0 < c < 4$이면 양수, $c = 0$이거나 $c = 4$이면 $0$, $c < 0$이거나 $c > 4$이면 음수이다. 삼차식의 판별식의 (6)에 의해 다음과 같다.

- $0 < c < 4$이면 서로 다른 실근이 $3$개이다.
- $c < 0$이거나 $c > 4$이면 실근이 $1$개이다.
- $c = 0$이면 $f_0 = T^2(T - 3)$이고, $c = 4$이면
  $$
  \begin{aligned}
  &(T - 2)^2(T + 1) \\
  &\quad = (T^2 - 4T + 4)(T + 1) \\
  &\quad = T^3 - 3T^2 + 4 = f_4
  \end{aligned}
  $$
  이다. 두 경우 모두 서로 다른 실근이 $2$개이다.
:::

:::exercise[부호가 바뀌는 다항식]
$F$가 표수가 $2$가 아닌 체이고 $f \in F[X, Y]$라 하자. $f(Y, X)$는 $f$의 두 부정원을 맞바꾼 다항식이다.

1. $f(Y, X) = -f(X, Y)$이면 $f = (X - Y)g$인 대칭다항식 $g$가 정확히 하나 있음을 보여라.
2. $f(Y, X) = -f(X, Y)$이면 $f = (X - Y)\,h(X + Y, XY)$인 $h \in F[X, Y]$가 정확히 하나 있음을 보여라.
3. $X^3 - Y^3$에서 2의 $h$를 구하라.
4. $F$의 표수가 $2$이면 1이 성립하지 않는 $f$가 있음을 보여라.
:::

:::solution
**1.** $f$의 두 부정원에 모두 $X$를 대입한 한 변수의 다항식을 $u = f(X, X)$라 하자. $f(Y, X) = -f(X, Y)$의 양변에서 두 부정원에 모두 $X$를 대입하면 $u = -u$, 곧 $2u = 0$이다. 표수가 $2$가 아니므로 $u = 0$이다.

[[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (ii)의 환 동형사상으로 $f$를 $F[X]$ 위의 한 변수 다항식환 $F[X][Y]$의 원소로 보면, $u = 0$은 $X \in F[X]$가 이 다항식의 근이라는 뜻이다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)에 의해 $Y - X$가 이 다항식을 나눈다. 따라서 $f = (X - Y)g$인 $g \in F[X, Y]$가 있다. $F[X, Y]$는 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 정역이고 $X - Y \ne 0$이므로 이런 $g$는 하나이다.

두 부정원을 맞바꾸면
$$
\begin{aligned}
-(X - Y)g &= -f = f(Y, X) \\
&= (Y - X)\,g(Y, X) \\
&= -(X - Y)\,g(Y, X)
\end{aligned}
$$
이고, 정역이므로 $g(Y, X) = g$이다. $g$는 대칭다항식이다.

**2.** $F[X, Y]$의 기본대칭다항식은 $\mathfrak{e}_1 = X + Y$, $\mathfrak{e}_2 = XY$이다. [[fundamental-theorem-of-symmetric-polynomials|대칭다항식의 기본정리]]의 (3)에 의해 1의 $g$는 $g = h(X + Y, XY)$로 쓰이고 $h$는 하나이다. 거꾸로 $f = (X - Y)h(X + Y, XY)$이면 $h(X + Y, XY)$가 대칭다항식이므로 1의 유일성에 의해 이것이 $g$이고, $h$는 $g$로 정해진다.

**3.** $X^3 - Y^3 = (X - Y)(X^2 + XY + Y^2)$이고 $X^2 + XY + Y^2 = (X + Y)^2 - XY$이므로 $h = X^2 - Y$이다.

**4.** $f = 1$이라 하자. 표수가 $2$이면 $-1 = 1$이므로 $f(Y, X) = 1 = -f(X, Y)$이다. $1$은 $X - Y$의 배수가 아니다. $X - Y$의 배수는 두 부정원에 모두 $0$을 대입한 값이 $0$이기 때문이다.
:::
