---
title: 이완 방법과 양의 정부호 행렬
title_en: The Relaxation Method and Positive Definite Matrices
aliases: [이완 방법, 축차 과이완 방법, SOR 방법, 이완 매개변수, relaxation method, successive over-relaxation, SOR, relaxation parameter]
kind: theorem
field: numerical-analysis
msc: ["65F10"]
level: undergrad
summary: 가우스–자이델 방법에서 값이 바뀌는 양을 ω 배로 늘리거나 줄인 것이 이완 방법이다. 반복 행렬의 스펙트럼 반지름은 어떤 행렬에서도 |ω − 1| 이상이므로 수렴하려면 ω 가 0과 2 사이에 있어야 하고, 대칭이고 양의 정부호인 행렬에서는 그 조건만으로 수렴한다. 같은 행렬에서 야코비 방법은 수렴하지 않을 수 있다.
requires: [absolute-value, order-properties-of-reals, square-root-exists, power-of-a-real-number, matrix, transpose, invertible-matrix, determinant-of-triangular-matrix, determinant-of-product, determinant-over-a-commutative-ring, inner-product-space, standard-inner-product, norm-in-inner-product-space, self-adjoint-map, positive-definite-matrix, rayleigh-quotient, spectral-theorem, complex-field, modulus-of-complex-number, complex-schur-triangularization, normed-space, characteristic-polynomial-over-a-field, induced-matrix-norm, spectral-radius, powers-of-a-matrix-and-spectral-radius, splitting-iteration, jacobi-and-gauss-seidel-methods]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Relaxation method, notes/mainmatter/linear_equations/linear_iterative.typ:287–420; Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:115–146, 360–456"
    checked: original
    note: "(1)은 319–355 줄의 명제를 실행렬에서 적은 것이다. 출처는 M 이 가역이라고 두고, 이 항목은 양의 정부호 조건에서 이끌어 낸다. 유도 노름이 1 보다 작다는 결론은 단위벡터마다의 부등식에서 나오는데, 상한이 1 보다 작으려면 최댓값이 있다는 것이 더 쓰이므로 그 근거를 적었다. (2)와 (4)는 287–318, 360–389 줄, (3)은 391–420 줄의 명제이고 조르당 표준형 대신 슈어 삼각화로 행렬식을 어림한다. 연습문제 115–146 줄은 ‖x‖_A 가 노름이라는 것이다. 360–456 줄은 이산 라플라스 행렬에서 가장 좋은 매개변수를 구하며, 예시 '매개변수를 바꾸어 본 $2 \\times 2$ 행렬'의 행렬은 n = 2 일 때이다."
  - ref: dionne-numerical-analysis
    loc: "Relaxation Methods, solve_equ_B.tex:968–1296; Exercises, solve_equ_B.tex:2662–2717"
    checked: original
    note: "(4)의 충분조건은 1178–1277 줄의 정리이고 고윳값마다 등식을 세워 증명한다. 그 정리 앞의 본문에는 (3)이 이름과 함께 증명 없이 적혀 있고, 부등호가 엄격한 꼴이다. 대각행렬에서는 등호가 성립하므로 이 항목의 진술처럼 등호를 넣어야 한다. 1281–1289 줄은 삼중대각이고 양의 정부호인 행렬에서 가장 좋은 매개변수의 식을 증명 없이 적으며, 이 항목의 예시는 그 식의 값을 넣은 2 × 2 행렬이다. 연습문제 2662–2717 줄은 아래삼각인 2 × 2 행렬에서 이완 방법이 정확히 0 < ω < 2 일 때 수렴한다는 것과 가장 좋은 ω 를 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 행렬은 모두 $n \times n$ 실행렬이며 $b \in \mathbb{R}^n$이다. 분리와 반복 행렬은 [[splitting-iteration|행렬의 분리로 만드는 반복법]]의 것, 대각성분이 $0$이 아닌 행렬의 $A = D + L + U$와 $G_{\mathrm{J}}$, $G_{\mathrm{GS}}$는 [[jacobi-and-gauss-seidel-methods|야코비 방법과 가우스–자이델 방법]]의 것, $\operatorname{spr}$는 [[spectral-radius|스펙트럼 반지름]]이다. 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다. $A$가 대칭이고 양의 정부호이면 $(x, y)$에서의 값이 $\langle Ax, y \rangle$인 함수는 $\mathbb{R}^n$ 위의 내적이므로(양의 정부호 행렬의 (7))
$$
\lVert x \rVert_A = \sqrt{\langle Ax, x \rangle}
$$
는 노름이고, 그것이 유도하는 행렬 노름을 $\lVert \cdot \rVert_A$로 쓴다.

**이완 방법.** $A$의 대각성분이 모두 $0$이 아니고 $\omega \ne 0$이 실수일 때, 분리
$$
\begin{aligned}
A &= M_\omega - N_\omega, \\
M_\omega &= \omega^{-1}D + L, \\
N_\omega &= (\omega^{-1} - 1)D - U
\end{aligned}
$$
가 정하는 반복을 **이완 매개변수**(relaxation parameter)가 $\omega$인 **이완 방법**(relaxation method, successive over-relaxation, SOR)이라 하고, 반복 행렬을 $G_\omega = M_\omega^{-1}N_\omega$로 쓴다.

다음이 성립한다.

1. (양의 정부호 행렬의 분리) $A$가 대칭이고 양의 정부호이며 $A = M - N$이고, 대칭행렬 $M + M^T - A$가 양의 정부호이면, $M$은 가역이고 $\lVert M^{-1}N \rVert_A < 1$이다. 따라서 이 분리의 반복은 모든 $b$와 출발점에서 $A^{-1}b$로 수렴한다.
2. (이완 방법의 한 걸음) $x$가 지금의 값이고 $y$가 다음 값이면 모든 $j \in \{1, \dots, n\}$에서
   $$
   \begin{aligned}
   y_j &= (1 - \omega)x_j + \omega g_j, \\
   g_j &= \frac{1}{a_{j,j}}\Bigl(b_j - \sum_{l < j} a_{j,l}y_l \\
   &\qquad\qquad - \sum_{l > j} a_{j,l}x_l\Bigr)
   \end{aligned}
   $$
   이다. $\omega = 1$이면 이완 방법은 가우스–자이델 방법이고 $G_1 = G_{\mathrm{GS}}$이다.
3. (매개변수의 범위) $A$의 대각성분이 모두 $0$이 아니면, 모든 실수 $\omega \ne 0$에서 $\det G_\omega = (1 - \omega)^n$이고 $\operatorname{spr}(G_\omega) \ge |\omega - 1|$이다. 따라서 $\operatorname{spr}(G_\omega) < 1$이면 $0 < \omega < 2$이다.
4. (양의 정부호 행렬의 이완 방법) $A$가 대칭이고 양의 정부호이면 대각성분은 모두 양수이고, 실수 $\omega \ne 0$에 대하여 $\operatorname{spr}(G_\omega) < 1$인 것은 정확히 $0 < \omega < 2$일 때이다. 이때 $\lVert G_\omega \rVert_A < 1$이다. 특히 가우스–자이델 방법은 모든 $b$와 출발점에서 수렴한다.
5. (야코비 방법과의 차이) $A$가 대칭이고 양의 정부호이며 $2D - A$도 양의 정부호이면 $\operatorname{spr}(G_{\mathrm{J}}) < 1$이다. 뒤의 조건은 뺄 수 없다. 실수 $a$에 대하여
   $$
   A = \begin{pmatrix} 1 & a & a \\ a & 1 & a \\ a & a & 1 \end{pmatrix}
   $$
   는 정확히 $-1/2 < a < 1$일 때 양의 정부호이고, 야코비 방법의 스펙트럼 반지름은 $\operatorname{spr}(G_{\mathrm{J}}) = 2|a|$이다. $1/2 \le a < 1$이면 가우스–자이델 방법은 모든 출발점에서 수렴하지만 야코비 방법은 그렇지 않다.
:::

:::english
Let $n$ be a natural number; all matrices are real $n \times n$ matrices and $b \in \mathbb{R}^n$. Splittings and iteration matrices are as in the entry on splitting methods; for a matrix with nonzero diagonal entries, $A = D + L + U$, $G_{\mathrm{J}}$ and $G_{\mathrm{GS}}$ are as in the entry on the Jacobi and Gauss–Seidel methods; and $\operatorname{spr}$ is the spectral radius. Symmetric matrices are as in the entry on self-adjoint maps and symmetric matrices, and positive definiteness is as in the entry on positive definite matrices. If $A$ is symmetric and positive definite, the function with value $\langle Ax, y \rangle$ at $(x, y)$ is an inner product on $\mathbb{R}^n$ (by (7) of the entry on positive definite matrices), so
$$
\lVert x \rVert_A = \sqrt{\langle Ax, x \rangle}
$$
is a norm, and the matrix norm it induces is written $\lVert \cdot \rVert_A$.

**The relaxation method.** If all diagonal entries of $A$ are nonzero and $\omega \ne 0$ is a real number, the iteration given by the splitting
$$
\begin{aligned}
A &= M_\omega - N_\omega, \\
M_\omega &= \omega^{-1}D + L, \\
N_\omega &= (\omega^{-1} - 1)D - U
\end{aligned}
$$
is called the **relaxation method** (successive over-relaxation, SOR) with **relaxation parameter** $\omega$, and its iteration matrix is written $G_\omega = M_\omega^{-1}N_\omega$.

The following hold.

1. (Splittings of positive definite matrices) If $A$ is symmetric and positive definite, $A = M - N$, and the symmetric matrix $M + M^T - A$ is positive definite, then $M$ is invertible and $\lVert M^{-1}N \rVert_A < 1$. Hence the iteration of this splitting converges to $A^{-1}b$ for every $b$ and every starting point.
2. (One step of the relaxation method) If $x$ is the current value and $y$ is the next one, then for every $j \in \{1, \dots, n\}$
   $$
   \begin{aligned}
   y_j &= (1 - \omega)x_j + \omega g_j, \\
   g_j &= \frac{1}{a_{j,j}}\Bigl(b_j - \sum_{l < j} a_{j,l}y_l \\
   &\qquad\qquad - \sum_{l > j} a_{j,l}x_l\Bigr).
   \end{aligned}
   $$
   For $\omega = 1$ the relaxation method is the Gauss–Seidel method and $G_1 = G_{\mathrm{GS}}$.
3. (The range of the parameter) If all diagonal entries of $A$ are nonzero, then for every real $\omega \ne 0$ we have $\det G_\omega = (1 - \omega)^n$ and $\operatorname{spr}(G_\omega) \ge |\omega - 1|$. Hence $\operatorname{spr}(G_\omega) < 1$ implies $0 < \omega < 2$.
4. (The relaxation method for positive definite matrices) If $A$ is symmetric and positive definite, then all its diagonal entries are positive, and for a real number $\omega \ne 0$ we have $\operatorname{spr}(G_\omega) < 1$ exactly when $0 < \omega < 2$. In this case $\lVert G_\omega \rVert_A < 1$. In particular, the Gauss–Seidel method converges for every $b$ and every starting point.
5. (Contrast with the Jacobi method) If $A$ is symmetric and positive definite and $2D - A$ is also positive definite, then $\operatorname{spr}(G_{\mathrm{J}}) < 1$. The second condition cannot be dropped. For a real number $a$, the matrix
   $$
   A = \begin{pmatrix} 1 & a & a \\ a & 1 & a \\ a & a & 1 \end{pmatrix}
   $$
   is positive definite exactly when $-1/2 < a < 1$, and the spectral radius of the Jacobi method is $\operatorname{spr}(G_{\mathrm{J}}) = 2|a|$. If $1/2 \le a < 1$, the Gauss–Seidel method converges for every starting point, but the Jacobi method does not.
:::

## 직관

가우스–자이델 방법이 $x_j$를 $g_j$로 바꾸려 할 때, 이완 방법은 그 변화량 $g_j - x_j$에 $\omega$를 곱해서 움직입니다. $\omega > 1$이면 더 멀리 가고 $0 < \omega < 1$이면 덜 갑니다. 같은 쪽으로 여러 번 조금씩 움직이고 있을 때 더 멀리 가면 걸음 수를 줄일 수 있다는 생각입니다.

얼마나 멀리 가도 될까요? (3)은 행렬식으로 한계를 줍니다. $G_\omega$의 고윳값을 중복도만큼 모두 곱하면 $(1 - \omega)^n$이므로, 그 가운데 적어도 하나는 절댓값이 $|1 - \omega|$ 이상입니다. 그래서 $\omega \ge 2$이거나 $\omega < 0$이면 수렴하지 않는 출발점이 있습니다.

대칭이고 양의 정부호인 행렬에서는 $\lVert x \rVert_A$로 잰 오차가 걸음마다 줄어듭니다. (1)의 증명을 보면 한 걸음에 줄어드는 양이 $\langle (M + M^T - A)y, y \rangle$이고, 이완 방법에서는 이 행렬이 $(2/\omega - 1)D$여서 $0 < \omega < 2$이면 양수입니다. 야코비 방법에서는 $2D - A$가 되고, 이것은 양의 정부호가 아닐 수 있습니다.

## 증명

:::idea
(1)은 $y = M^{-1}Ax$로 두고 $\lVert x - y \rVert_A^2$을 전개한다. (3)은 삼각행렬의 행렬식과 슈어 삼각화에서 나온다. (4)는 (1)과 (3)을 합친 것이다.
:::

:::hint
$My = Ax$이면 $\langle Ax, y \rangle$를 $M$과 $M^T$로 어떻게 쓸 수 있을까요?
:::

:::proof
**(1).** $M + M^T - A$는 대칭행렬의 합이므로 대칭이다. $x \in \mathbb{R}^n$이 $Mx = 0$을 만족한다고 하자. [[standard-inner-product|ℝⁿ 의 표준내적]]의 (4)에 의해 $\langle M^T x, x \rangle = \langle x, Mx \rangle = 0$이므로
$$
\begin{aligned}
&\langle (M + M^T - A)x, x \rangle \\
&\quad = -\langle Ax, x \rangle \le 0
\end{aligned}
$$
이다. $M + M^T - A$가 양의 정부호이므로 $x = 0$이다. 따라서 $M$은 가역이다([[invertible-matrix|가역행렬]]). $G = M^{-1}N$이라 하자.

$x \ne 0$이고 $y = M^{-1}Ax$라 하자. $A$와 $M$이 가역이므로 $y \ne 0$이고, 행렬의 분리로 만드는 반복법의 (1)의 (iii)에 의해 $Gx = x - y$이다. $Ax = My$이고 $\langle Ay, x \rangle = \langle y, Ax \rangle = \langle Ax, y \rangle$이므로
$$
\begin{aligned}
\lVert Gx \rVert_A^2 &= \langle A(x - y), x - y \rangle \\
&= \langle Ax, x \rangle - 2\langle Ax, y \rangle \\
&\quad + \langle Ay, y \rangle \\
&= \lVert x \rVert_A^2 - 2\langle My, y \rangle \\
&\quad + \langle Ay, y \rangle \\
&= \lVert x \rVert_A^2 \\
&\quad - \langle (M + M^T - A)y, y \rangle \\
&< \lVert x \rVert_A^2
\end{aligned}
$$
이다. 넷째 등호에서 $\langle My, y \rangle = \langle y, M^T y \rangle = \langle M^T y, y \rangle$를 썼다. [[induced-matrix-norm|유도 행렬 노름]]의 (1)의 (ii)에 의해 $\lVert u \rVert_A = 1$이고 $\lVert Gu \rVert_A = \lVert G \rVert_A$인 $u$가 있고, $u \ne 0$이므로 $\lVert G \rVert_A < \lVert u \rVert_A = 1$이다. 수렴은 행렬의 분리로 만드는 반복법의 (4)의 (i)에서 나온다.

**(2).** $M_\omega y = N_\omega x + b$의 $j$번째 성분은
$$
\begin{aligned}
&\omega^{-1}a_{j,j}y_j + \sum_{l < j} a_{j,l}y_l \\
&\quad = (\omega^{-1} - 1)a_{j,j}x_j \\
&\qquad - \sum_{l > j} a_{j,l}x_l + b_j
\end{aligned}
$$
이다. $\omega/a_{j,j}$를 곱해 정리하면 진술의 식이다. $\omega = 1$이면 $M_1 = D + L$, $N_1 = -U$이다.

**(3).** $M_\omega$는 대각성분이 $\omega^{-1}a_{j,j}$인 아래삼각행렬이고 $N_\omega$는 대각성분이 $(\omega^{-1} - 1)a_{j,j}$인 위삼각행렬이다. [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]과 [[determinant-of-product|곱의 행렬식]]에 의해
$$
\begin{aligned}
\det G_\omega &= \frac{\det N_\omega}{\det M_\omega} \\
&= \frac{(\omega^{-1} - 1)^n}{\omega^{-n}} = (1 - \omega)^n
\end{aligned}
$$
이다($a_{1,1}, \dots, a_{n,n}$의 곱은 $0$이 아니므로 약분된다). [[complex-schur-triangularization|슈어 삼각화]]의 (2), (3)에 의해 $\iota(G_\omega) = QTQ^*$인 유니터리 행렬 $Q$와 위삼각행렬 $T$가 있고, $T$의 대각성분은 모두 $\iota(G_\omega)$의 고윳값이며 $\det \iota(G_\omega)$는 그 대각성분의 곱이다. $\det \iota(G_\omega) = \iota(\det G_\omega)$이므로([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4))
$$
\begin{aligned}
|1 - \omega|^n &= |t_{1,1}| \cdots |t_{n,n}| \\
&\le \operatorname{spr}(G_\omega)^n
\end{aligned}
$$
이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $|1 - \omega| \le \operatorname{spr}(G_\omega)$이다. $\operatorname{spr}(G_\omega) < 1$이면 $|1 - \omega| < 1$, 곧 $0 < \omega < 2$이다.

**(4).** $e_j$가 표준기저의 벡터이면 $a_{j,j} = \langle Ae_j, e_j \rangle > 0$이다. $A$가 대칭이므로 $L^T = U$이고 $M_\omega^T = \omega^{-1}D + U$이다. 따라서
$$
\begin{aligned}
&M_\omega + M_\omega^T - A \\
&\quad = 2\omega^{-1}D + L + U \\
&\qquad - (D + L + U) \\
&\quad = (2\omega^{-1} - 1)D
\end{aligned}
$$
이다. $0 < \omega < 2$이면 $2\omega^{-1} - 1 > 0$이므로 이 행렬은 대각성분이 양수인 대각행렬이고 양의 정부호이다. (1)에 의해 $\lVert G_\omega \rVert_A < 1$이고, [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (3)에 의해 $\operatorname{spr}(G_\omega) < 1$이다. 거꾸로는 (3)이다. $\omega = 1$이 가우스–자이델 방법이다.

**(5).** 야코비 방법의 분리에서는 $M = D$이고 $M + M^T - A = 2D - A$이므로 첫 문장은 (1)과 스펙트럼 반지름과 행렬의 거듭제곱의 (3)에서 나온다. 주어진 $3 \times 3$ 행렬 $A$에서
$$
\begin{aligned}
&\det(A - XI_3) \\
&\quad = (1 - a - X)^2(1 + 2a - X)
\end{aligned}
$$
이므로 $A$의 고윳값은 $1 - a$와 $1 + 2a$이다. 양의 정부호 행렬의 (3)의 (i)에 의해 $A$가 양의 정부호인 것은 정확히 $1 - a > 0$이고 $1 + 2a > 0$일 때이다. $D = I_3$이므로 $G_{\mathrm{J}} = I_3 - A$는 대칭행렬이고, 그 고윳값은 $1$에서 $A$의 고윳값을 뺀 $a$와 $-2a$이다. 스펙트럼 반지름의 (4)의 (ii)에 의해 $\operatorname{spr}(G_{\mathrm{J}}) = 2|a|$이다. $1/2 \le a < 1$이면 이 수는 $1$ 이상이므로 행렬의 분리로 만드는 반복법의 (3)에 의해 야코비 방법이 수렴하지 않는 출발점이 있고, 가우스–자이델 방법은 (4)에 의해 수렴한다.
:::

## 예시와 반례

:::example[매개변수를 바꾸어 본 $2 \times 2$ 행렬]
$A = \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$이면
$$
\begin{aligned}
G_\omega = \begin{pmatrix} 1 - \omega & \frac{\omega}{2} \\ \frac{\omega(1 - \omega)}{2} & 1 - \omega + \frac{\omega^2}{4} \end{pmatrix}
\end{aligned}
$$
입니다. $\omega = 1$이면 고윳값이 $0$과 $1/4$이므로 $\operatorname{spr}(G_{\mathrm{GS}}) = 1/4$입니다. $\omega = 8 - 4\sqrt{3}$(약 $1.072$)이면 $\omega^2 = 16(\omega - 1)$이고, 특성다항식은 $(X - (\omega - 1))^2$이 되어 $\operatorname{spr}(G_\omega) = \omega - 1 = 7 - 4\sqrt{3}$, 약 $0.072$입니다. 이때 (3)의 부등식이 등식입니다. 매개변수를 조금 바꾼 것으로 스펙트럼 반지름이 $1/4$에서 $1/13$보다 작은 수로 줄었습니다.
:::

:::example[대각행렬에서는 등호가 성립한다]
$A = D$이면 $L = U = O$이고 $G_\omega = (1 - \omega)I_n$이므로 $\operatorname{spr}(G_\omega) = |\omega - 1|$입니다. (3)의 부등식을 엄격한 부등식으로 바꿀 수 없습니다. 이 행렬에서는 $\omega = 1$이 한 걸음에 끝나는 매개변수입니다.
:::

:::counterexample[$0 < \omega < 2$이지만 수렴하지 않는 행렬]
$A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$은 대칭이지만 고윳값이 $3$과 $-1$이어서 양의 정부호가 아닙니다. $\omega = 1$일 때 $G_{\mathrm{GS}} = \begin{pmatrix} 0 & -2 \\ 0 & 4 \end{pmatrix}$이고 스펙트럼 반지름은 $4$입니다. $0 < \omega < 2$는 (3)에 의해 필요하지만, 양의 정부호라는 가정 없이는 충분하지 않습니다.
:::

## 확인 질문

:::check[(5)의 행렬에서 $a = 4/5$이면 오차의 어떤 방향이 야코비 방법으로 커지는가?]
$G_{\mathrm{J}} = I_3 - A$의 고윳값 $-2a = -8/5$에 속하는 고유벡터 $(1, 1, 1)$ 방향입니다. 이 방향의 오차는 걸음마다 부호가 바뀌면서 $8/5$배가 됩니다. 오차가 $(1, -1, 0)$ 방향이면 고윳값 $4/5$만 걸리므로 $0$으로 갑니다.
:::

:::check[$1 \times 1$ 행렬 $A = \begin{pmatrix} 3 \end{pmatrix}$에서 $\omega = 1/2$인 이완 방법은 어떻게 움직이는가?]
$G_\omega = \begin{pmatrix} 1/2 \end{pmatrix}$이므로 해 $b_1/3$까지의 거리가 걸음마다 절반이 됩니다. 출발점이 해가 아니면 유한 번에 끝나지 않습니다. $\omega = 1$인 가우스–자이델 방법은 한 걸음에 끝나므로, 이 행렬에서는 이완할 까닭이 없습니다.
:::
