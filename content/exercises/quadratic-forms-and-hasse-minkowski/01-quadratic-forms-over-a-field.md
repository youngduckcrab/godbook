---
written_by: Claude
status: reviewed
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "1.2절 Orthogonal splittings and orthogonal groups, Theorem 1.29 d), p.10 — 문제 'Orth 를 두 번 취하기' 의 2번과 같은 내용이다. 이 문제는 q 를 W 로 제한한 것도 비퇴화인 경우만 다룬다"
added: 2026-12-23
---

:::exercise[섞인 항이 있는 세 변수 이차형식]
$F = \mathbb{Q}$라 하고, $x \in \mathbb{Q}^3$에서의 값이
$$
\begin{aligned}
q(x) &= x_1^2 + x_2^2 + 5x_3^2 \\
&\quad + 4x_1x_2 - 2x_1x_3 + 2x_2x_3
\end{aligned}
$$
인 이차형식 $q$를 생각하자.

1. 표준기저에 관한 $q$의 대칭행렬 $A$를 쓰고 $b_q(e_1, e_2)$와 $b_q(e_2, e_3)$을 구하여라.
2. $q(x) = (x_1 + 2x_2 - x_3)^2 - 3(x_2 - x_3)^2 + 7x_3^2$임을 확인하고, $q$에 관하여 직교인 $\mathbb{Q}^3$의 기저를 하나 구하여라.
3. $q$와 동치인 대각형을 하나 쓰고 $\det A$를 구하여라. $q$는 비퇴화인가?
:::

:::solution
**1.** [[quadratic-form-over-a-field|체 위의 이차형식]]의 (5)의 (ii)에 의해, $x_jx_k$($j < k$)의 계수의 절반을 $(j, k)$ 성분과 $(k, j)$ 성분에 나누어 쓰면
$$
A = \begin{pmatrix} 1 & 2 & -1 \\ 2 & 1 & 1 \\ -1 & 1 & 5 \end{pmatrix}
$$
이다. 따라서 $b_q(e_1, e_2) = 2$이고 $b_q(e_2, e_3) = 1$이다.

**2.** 오른쪽을 펼친다. 첫 제곱은 $x_1^2 + 4x_2^2 + x_3^2 + 4x_1x_2 - 2x_1x_3 - 4x_2x_3$이고, $-3(x_2 - x_3)^2 = -3x_2^2 + 6x_2x_3 - 3x_3^2$이다. 여기에 $7x_3^2$을 더하면 $x_2^2$의 계수는 $4 - 3 = 1$, $x_3^2$의 계수는 $1 - 3 + 7 = 5$, $x_2x_3$의 계수는 $-4 + 6 = 2$가 되어 $q(x)$와 같다.

$y_1 = x_1 + 2x_2 - x_3$, $y_2 = x_2 - x_3$, $y_3 = x_3$으로 두고 거꾸로 풀면 $x_3 = y_3$, $x_2 = y_2 + y_3$, $x_1 = y_1 - 2y_2 - y_3$이다. 그래서
$$
\begin{aligned}
Ty = (&y_1 - 2y_2 - y_3, \\
&y_2 + y_3,\ y_3)
\end{aligned}
$$
로 정한 선형사상 $T : \mathbb{Q}^3 \to \mathbb{Q}^3$은 동형사상이고, $q(Ty) = y_1^2 - 3y_2^2 + 7y_3^2$이다. 오른쪽은 대각형 $\mathsf{q}[1, -3, 7]$의 값이다. [[equivalent-quadratic-forms|이차형식의 동치]]의 (2)에 의해 $b_q(Te_j, Te_k)$는 $\mathsf{q}[1, -3, 7]$의 대칭 쌍선형 범함수의 $(e_j, e_k)$에서의 값이고, $j \ne k$이면 이 값은 $0$이다([[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (1)의 (i)). 따라서
$$
\begin{gathered}
Te_1 = (1, 0, 0), \\
Te_2 = (-2, 1, 0), \\
Te_3 = (-1, 1, 1)
\end{gathered}
$$
은 $q$에 관하여 직교인 기저이다.

**3.** 2번의 $T$에 의해 $q$는 $\mathsf{q}[1, -3, 7]$과 동치이다. $T$의 표준기저에 관한 행렬
$$
S = \begin{pmatrix} 1 & -2 & -1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}
$$
에 대하여 $\det S = 1$이고 $S^TAS = \operatorname{diag}(1, -3, 7)$이다. 이차형식의 동치의 (6)에 의해 $\det A = 1 \cdot (-3) \cdot 7 = -21$이다. 이것은 $0$이 아니므로 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (1)의 (i)에 의해 $q$는 비퇴화이다.
:::

:::exercise[매개변수에 따라 퇴화하는 이차형식]
$c$가 유리수이고, $x \in \mathbb{Q}^3$에서의 값이
$$
\begin{aligned}
q_c(x) &= x_1^2 + x_2^2 + x_3^2 \\
&\quad + 2c(x_1x_2 + x_2x_3 + x_1x_3)
\end{aligned}
$$
인 이차형식 $q_c$를 생각하자.

1. $q_c$가 퇴화하는 $c$를 모두 구하고, 그 $c$에서 $\operatorname{Orth}_{q_c}(\mathbb{Q}^3)$과 그 차원을 구하여라.
2. 1번에서 구한 $c$마다 $q_c$와 동치인 대각형을 하나 구하여라.
:::

:::solution
**1.** $x \in \mathbb{Q}^3$에 대하여 $\sigma = x_1 + x_2 + x_3$으로 쓰면, [[quadratic-form-over-a-field|체 위의 이차형식]]의 (4)와 (5)에 의해
$$
b_{q_c}(x, e_k) = (1 - c)x_k + c\sigma
$$
이다. [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]]의 (1)에 의해, $x \in \operatorname{Orth}_{q_c}(\mathbb{Q}^3)$인 것은 정확히 $k = 1, 2, 3$에서 이 값이 모두 $0$일 때이고, $q_c$가 퇴화하는 것은 정확히 이런 $x \ne 0$이 있을 때이다.

$c = 1$이면 조건은 $\sigma = 0$ 하나이다. 따라서
$$
\begin{aligned}
&\operatorname{Orth}_{q_1}(\mathbb{Q}^3) \\
&\quad = \{x : x_1 + x_2 + x_3 = 0\}
\end{aligned}
$$
이고, $(1, -1, 0)$, $(0, 1, -1)$이 그 기저이므로 $2$차원이다.

$c \ne 1$이면 $x_1$, $x_2$, $x_3$은 모두 $-c\sigma/(1 - c)$와 같다. 같은 값을 $t$라 하면 $\sigma = 3t$이고 조건은 $(1 - c)t + 3ct = (1 + 2c)t = 0$이 된다. $c \ne -1/2$이면 $t = 0$이므로 $q_c$는 비퇴화이다. $c = -1/2$이면 모든 $t$가 조건을 만족하므로 $\operatorname{Orth}_{q_c}(\mathbb{Q}^3) = \operatorname{span}_{\mathbb{Q}}((1, 1, 1))$이고 $1$차원이다.

따라서 $q_c$가 퇴화하는 $c$는 $1$과 $-1/2$이다.

**2.** $c = 1$이면 $q_1(x) = (x_1 + x_2 + x_3)^2$이다. $(x_1 + x_2 + x_3,\ x_2,\ x_3)$을 $x$에 대응시키는 함수는 $\mathbb{Q}^3$에서 $\mathbb{Q}^3$으로 가는 동형사상이므로 $q_1$은 $\mathsf{q}[1, 0, 0]$과 동치이다.

$c = -1/2$이면
$$
\begin{aligned}
q_c(x) &= \Bigl(x_1 - \tfrac{1}{2}x_2 - \tfrac{1}{2}x_3\Bigr)^2 \\
&\quad + \tfrac{3}{4}(x_2 - x_3)^2
\end{aligned}
$$
이다. 오른쪽을 펼치면 $x_2^2$과 $x_3^2$의 계수는 $\frac{1}{4} + \frac{3}{4} = 1$, $x_2x_3$의 계수는 $\frac{1}{2} - \frac{3}{2} = -1$이고, $x_1x_2$와 $x_1x_3$의 계수는 $-1$이다. $y_1 = x_1 - \frac{1}{2}x_2 - \frac{1}{2}x_3$, $y_2 = x_2 - x_3$, $y_3 = x_3$은 $x$를 하나로 정하므로, $q_c$는 $\mathsf{q}[1, \frac{3}{4}, 0]$과 동치이다. $\frac{3}{4} = 3 \cdot \bigl(\frac{1}{2}\bigr)^2$이므로 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (4)의 (ii)에 의해 $\mathsf{q}[1, 3, 0]$과도 동치이다.
:::

:::exercise[행렬식이 정하는 네 변수 이차형식]
$F$를 표수가 $2$가 아닌 체라 하고, $V = M_{2 \times 2}(F)$에서 $q(A) = \det A$로 두자.

1. $q$가 $V$ 위의 이차형식이고 $\mathsf{q}[1, -1, 1, -1]$과 동치임을 보여라.
2. $\operatorname{Orth}_q(\operatorname{span}_F(I_2))$가 대각성분의 합이 $0$인 행렬 전체의 집합임을 보여라.
3. $A \in V$의 대각성분의 합을 $t$라 하고 $A_0 = A - 2^{-1}t\,I_2$라 하자. $\det A = (2^{-1}t)^2 + \det A_0$임을 보여라.
:::

:::solution
**1.** $x \in F^4$를
$$
Tx = \begin{pmatrix} x_1 + x_2 & x_3 + x_4 \\ x_4 - x_3 & x_1 - x_2 \end{pmatrix}
$$
로 보내는 선형사상 $T : F^4 \to V$를 생각한다. 행렬의 $(1,1)$, $(1,2)$, $(2,1)$, $(2,2)$ 성분을 $a$, $b$, $c$, $d$라 하면, $Tx$가 이 행렬인 것은 정확히
$$
\begin{gathered}
x_1 = 2^{-1}(a + d), \quad x_2 = 2^{-1}(a - d), \\
x_3 = 2^{-1}(b - c), \quad x_4 = 2^{-1}(b + c)
\end{gathered}
$$
일 때이다. 따라서 $T$는 전단사이고 동형사상이다. 또
$$
\begin{aligned}
\det(Tx) &= (x_1^2 - x_2^2) - (x_4^2 - x_3^2) \\
&= x_1^2 - x_2^2 + x_3^2 - x_4^2
\end{aligned}
$$
이다. 곧 $q(Tx) = \mathsf{q}[1, -1, 1, -1](x)$이다. $q$는 $V$에서 $F^4$로 가는 선형사상 $T^{-1}$과 대각형의 합성이므로 [[quadratic-form-over-a-field|체 위의 이차형식]]의 (6)의 (iii)에 의해 이차형식이고, 이 $T$에 의해 $\mathsf{q}[1, -1, 1, -1]$과 동치이다.

**2.** $A$의 성분을 1번처럼 $a$, $b$, $c$, $d$라 하자. 체 위의 이차형식의 (1)의 식으로 계산하면
$$
\begin{aligned}
b_q(A, I_2) &= 2^{-1}\bigl((a + 1)(d + 1) - bc \\
&\qquad - (ad - bc) - 1\bigr) \\
&= 2^{-1}(a + d)
\end{aligned}
$$
이다. [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]]의 (1)에 의해 $A \in \operatorname{Orth}_q(\operatorname{span}_F(I_2))$인 것은 정확히 이 값이 $0$일 때, 곧 $a + d = 0$일 때이다.

**3.** $2^{-1}t\,I_2$는 $\operatorname{span}_F(I_2)$의 원소이다. $A_0$의 대각성분의 합은 $t - 2 \cdot 2^{-1}t = 0$이므로 2번에 의해 $A_0 \in \operatorname{Orth}_q(\operatorname{span}_F(I_2))$이다. 이차형식에 관한 직교와 쪼개기의 (3)에 의해
$$
\begin{aligned}
\det A &= q(2^{-1}t\,I_2) + q(A_0) \\
&= (2^{-1}t)^2 + \det A_0
\end{aligned}
$$
이다.
:::

:::exercise[두 범함수의 곱]
$F$를 표수가 $2$가 아닌 체, $V$를 $F$ 위의 유한차원 벡터공간이라 하고, $f, g : V \to F$를 선형 범함수라 하자. $q(x) = f(x)g(x)$로 두자.

1. $q$가 $V$ 위의 이차형식이고
   $$
   \begin{aligned}
   b_q(x, y) = 2^{-1}\bigl(&f(x)g(y) \\
   &+ f(y)g(x)\bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $\dim_F V \ge 3$이면 $q$가 퇴화함을 보여라.
3. $\dim_F V = 2$라 하자. $q$가 비퇴화인 것은 정확히 $f(x) = g(x) = 0$인 $x \in V$가 $0_V$뿐일 때임을 보이고, 그때 $q$가 $\mathsf{q}[1, -1]$과 동치임을 보여라.
:::

:::solution
**1.** 오른쪽 식을 $\beta(x, y)$라 하자. $f$와 $g$가 선형이므로 $\beta$는 $x$에 대해서도 $y$에 대해서도 선형이고, $x$와 $y$를 맞바꾸어도 값이 같다. $\beta(x, x) = 2^{-1} \cdot 2f(x)g(x) = q(x)$이므로 $q$는 이차형식이고, [[quadratic-form-over-a-field|체 위의 이차형식]]의 (1)의 유일성에 의해 $\beta = b_q$이다.

**2.** $Tx = (f(x), g(x))$로 정한 선형사상 $T : V \to F^2$을 생각한다. $\dim_F V > 2$이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (5)에 의해 $Tx = 0$이고 $x \ne 0_V$인 $x$가 있다. $f(x) = g(x) = 0$이므로 1번에 의해 모든 $y$에서 $b_q(x, y) = 0$이다. 따라서 $q$는 퇴화한다.

**3.** $x \ne 0_V$이고 $f(x) = g(x) = 0$인 $x$가 있으면 2번과 같이 $q$는 퇴화한다.

거꾸로 그런 $x$가 $0_V$뿐이라 하자. 그러면 2번의 $T$는 단사이고, $\dim_F V = 2 = \dim_F F^2$이므로 체 위의 선형사상과 핵의 (6)에 의해 동형사상이다. $y \in F^2$에서의 값이 $y_1y_2$인 이차형식을 $h$라 하면 $h(Tx) = f(x)g(x) = q(x)$이므로 $h$와 $q$는 동치이다. [[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (1)에 의해 $h$는 비퇴화이고 $\mathsf{q}[1, -1]$과 동치이다. 따라서 $q$도 비퇴화이고([[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (2)) $\mathsf{q}[1, -1]$과 동치이다.
:::

:::exercise[Orth 를 두 번 취하기]
$F$를 표수가 $2$가 아닌 체, $V$를 $F$ 위의 유한차원 벡터공간, $q$를 $V$ 위의 이차형식, $W$를 $V$의 부분공간이라 하고 $U = \operatorname{Orth}_q(W)$로 두자.

1. $W \subseteq \operatorname{Orth}_q(U)$임을 보여라.
2. $q$와 $q|_W$가 모두 비퇴화이면 $\operatorname{Orth}_q(U) = W$임을 보여라.
3. $q|_W$는 비퇴화이지만 $\operatorname{Orth}_q(U) \ne W$인 $q$와 $W$의 예를 들어라.
:::

:::solution
**1.** $w \in W$라 하자. 모든 $u \in U$에서 $b_q(u, w) = 0$이고 $b_q$는 대칭이므로 $b_q(w, u) = 0$이다. 따라서 $w \in \operatorname{Orth}_q(U)$이다.

**2.** $q|_W$가 비퇴화이므로 [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]]의 (2)에 의해 $\dim_F U = \dim_F V - \dim_F W$이다. $q$도 비퇴화이므로 같은 항목의 (4)에 의해 $q|_U$는 비퇴화이다. 그래서 (2)를 $W$ 대신 $U$에 쓸 수 있고
$$
\begin{aligned}
&\dim_F \operatorname{Orth}_q(U) \\
&\quad = \dim_F V - \dim_F U \\
&\quad = \dim_F W
\end{aligned}
$$
이다. 1번에 의해 $W$는 $\operatorname{Orth}_q(U)$의 부분공간이고 두 차원이 같으므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $\operatorname{Orth}_q(U) = W$이다.

**3.** $q$가 퇴화하는 경우에서 찾는다. $V = F^2$, $q = \mathsf{q}[1, 0]$, $W = \operatorname{span}_F(e_1)$이라 하자. $q|_W$는 $e_1$에서의 값이 $1$이므로 비퇴화이다(이차형식에 관한 직교와 쪼개기의 (5)). $b_q(x, y) = x_1y_1$이므로 $U = \{x : x_1 = 0\}$이고, $U$의 원소 $u$에서는 $u_1 = 0$이므로 모든 $x \in F^2$에서 $b_q(x, u) = 0$이다. 따라서 $\operatorname{Orth}_q(U) = F^2 \ne W$이다.
:::

:::exercise[대각형에서 0 인 계수를 떼어 내기]
$F$를 표수가 $2$가 아닌 체라 하고, $a_1, \dots, a_n \in F$($n \ge 1$), $g = \mathsf{q}[a_1, \dots, a_n]$이라 하자.

1. $\dim_F \operatorname{Orth}_g(F^n)$이 $a_k = 0$인 $k$의 개수와 같음을 보여라.
2. $g$가 $\mathsf{q}[b_1, \dots, b_n]$과 동치이면, $a_k = 0$인 $k$의 개수와 $b_k = 0$인 $k$의 개수가 같음을 보여라.
3. $1 \le m < n$이고 $a_1, \dots, a_m, b_1, \dots, b_m$은 $0$이 아니며, $\mathsf{q}[a_1, \dots, a_m, 0, \dots, 0]$과 $\mathsf{q}[b_1, \dots, b_m, 0, \dots, 0]$이 $F^n$ 위에서 동치라 하자. $\mathsf{q}[a_1, \dots, a_m]$과 $\mathsf{q}[b_1, \dots, b_m]$이 동치임을 보여라.
:::

:::solution
**1.** [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (1)의 (i)에 의해 $b_g(x, e_k) = a_kx_k$이다. [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]]의 (1)에 의해 $x \in \operatorname{Orth}_g(F^n)$인 것은 정확히 모든 $k$에서 $a_kx_k = 0$일 때, 곧 $a_k \ne 0$인 모든 $k$에서 $x_k = 0$일 때이다. 이런 $x$ 전체는 $a_k = 0$인 $e_k$들을 기저로 갖는다. 그런 $k$가 없으면 $\{0\}$이고 차원은 $0$이다. 따라서 차원은 $a_k = 0$인 $k$의 개수이다.

**2.** $h = \mathsf{q}[b_1, \dots, b_n]$이라 하고, 모든 $x$에서 $g(Tx) = h(x)$인 동형사상 $T : F^n \to F^n$을 잡는다. 이차형식에 관한 직교와 쪼개기의 (6)을 $W' = F^n$, $W = \{Tx : x \in F^n\} = F^n$에 쓰면
$$
\begin{aligned}
&\operatorname{Orth}_g(F^n) \\
&\quad = \{Tx : x \in \operatorname{Orth}_h(F^n)\}
\end{aligned}
$$
이다. $T$는 단사이므로 두 공간의 차원이 같고, 1번에 의해 $0$인 계수의 개수가 같다.

**3.** 두 대각형을 $g$, $h$라 하고 $T$를 2번과 같이 잡는다. $g_0 = \mathsf{q}[a_1, \dots, a_m]$, $h_0 = \mathsf{q}[b_1, \dots, b_m]$으로 쓴다. $x \in F^m$을 뒤에 $0$을 $n - m$개 덧붙여 $F^n$의 원소로 보고 $T$를 적용한 다음, 처음 $m$개의 성분만 모은 $F^m$의 원소를 $Sx$라 하자. $S : F^m \to F^m$은 선형사상이고, $g$의 값은 처음 $m$개의 성분만으로 정해지므로 모든 $x \in F^m$에서
$$
g_0(Sx) = h_0(x)
$$
이다. [[equivalent-quadratic-forms|이차형식의 동치]]의 (2)에 의해 모든 $x, y \in F^m$에서 $b_{g_0}(Sx, Sy) = b_{h_0}(x, y)$이다.

$Sx = 0$이라 하자. 그러면 모든 $y$에서 $b_{h_0}(x, y) = 0$이다. $b_1, \dots, b_m$이 모두 $0$이 아니므로 $h_0$은 비퇴화이고(이차형식의 대각화의 (1)의 (ii)) $x = 0$이다. 곧 $S$는 단사이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 동형사상이다. 따라서 $g_0$과 $h_0$은 동치이다.
:::

:::exercise[x² + 2y² 의 값과 동치]
$F = \mathbb{Q}$라 하자.

1. $c$가 $0$이 아닌 유리수일 때, $\mathsf{q}[1, 2]$가 $\mathsf{q}[c, 2c]$와 동치인 것은 정확히 $c = u^2 + 2v^2$인 유리수 $u$, $v$가 있을 때임을 보여라.
2. $\mathsf{q}[1, 2]$가 $\mathsf{q}[3, 6]$, $\mathsf{q}[11, 22]$와 동치임을 보여라.
3. $\mathsf{q}[1, 2]$와 $\mathsf{q}[5, 10]$은 $\mathbb{Q}$ 위에서 동치가 아니지만 $\mathbb{R}$ 위에서는 동치임을 보여라.
:::

:::solution
**1.** 두 이차형식이 동치라 하자. $\mathsf{q}[c, 2c]$의 $e_1$에서의 값이 $c$이므로 [[equivalent-quadratic-forms|이차형식의 동치]]의 (3)의 (ii)에 의해 $c$는 $\mathsf{q}[1, 2]$의 값이다. 곧 $c = u^2 + 2v^2$인 유리수 $u$, $v$가 있다.

거꾸로 $c = u^2 + 2v^2$이면 $c$는 $\mathsf{q}[1, 2]$의 $(u, v)$에서의 값이고 $0$이 아니다. $\mathsf{q}[1, 2]$는 비퇴화이고 대칭행렬의 행렬식은 $2$이므로, [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (3)의 (ii)에 의해 $\mathsf{q}[c, 2c]$와 동치이다.

**2.** $3 = 1^2 + 2 \cdot 1^2$이고 $11 = 3^2 + 2 \cdot 1^2$이므로 1번에 의해 그렇다.

**3.** 1번에 의해 $5 = u^2 + 2v^2$인 유리수 $u$, $v$가 없음을 보이면 된다. 있다고 하자. 분모를 없애면 $a^2 + 2b^2 = 5d^2$이고 $d \ne 0$인 정수 $a$, $b$, $d$가 있고, 셋을 모두 나누는 $2$ 이상의 정수가 없도록 잡을 수 있다. 정수의 제곱은 법 $5$로 $0$, $1$, $4$ 가운데 하나와 합동이다. $a^2$과 $2b^2$의 나머지를 모두 더해 보면 다음과 같다.

- $a^2 \equiv 0$이면 $a^2 + 2b^2$은 $0$, $2$, $3$ 가운데 하나와 합동이다.
- $a^2 \equiv 1$이면 $1$, $3$, $4$ 가운데 하나와 합동이다.
- $a^2 \equiv 4$이면 $4$, $1$, $2$ 가운데 하나와 합동이다.

이것이 $0$과 합동인 것은 $a^2 \equiv 0$이고 $2b^2 \equiv 0$인 경우뿐이다. 그러면 $5 \mid a$이고 $5 \mid b$이므로 $25 \mid 5d^2$, 곧 $5 \mid d^2$이고 $5 \mid d$이다. 셋이 모두 $5$로 나누어떨어지므로 모순이다.

$\mathbb{R}$에서는 $5 = (\sqrt{5})^2$이다([[square-root-exists|제곱근의 존재]]의 (1)). 이차형식의 대각화의 (4)의 (ii)에 의해 $\mathsf{q}[5, 10] = \mathsf{q}[1 \cdot (\sqrt{5})^2, 2 \cdot (\sqrt{5})^2]$은 $\mathsf{q}[1, 2]$와 동치이다.
:::
