---
title: 켤레기울기 방법
title_en: The Conjugate Gradient Method
aliases: [켤레기울기 방법, 켤레기울기법, CG 방법, 크릴로프 공간, A-직교, conjugate gradient method, CG method, Krylov subspace, A-orthogonal]
kind: theorem
field: numerical-analysis
msc: ["65F10"]
level: undergrad
summary: 대칭이고 양의 정부호인 행렬의 연립일차방정식을, 행렬을 벡터에 곱하는 것을 걸음마다 한 번만 하며 푸는 방법이다. 잔차들은 서로 직교하고 나아가는 방향들은 A 가 정하는 내적으로 직교한다. k 번째 어림은 크릴로프 공간만큼 옮긴 자리 가운데 해에 가장 가까운 점이고, 많아야 n 번, 서로 다른 고윳값이 m 개이면 많아야 m 번 만에 정확한 해에 닿는다.
requires: [mathematical-induction, recursion-theorem, square-root-exists, order-properties-of-reals, power-of-a-real-number, matrix, matrix-vector-product, power-of-linear-map, invertible-matrix, subspace, linear-combination-and-span, linear-independence, dimension-of-subspace, independent-and-spanning-bounds, eigenvalue-and-eigenvector, polynomial-function, product-of-polynomial-functions, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthogonal-vectors, self-adjoint-map, positive-definite-matrix, spectral-theorem, condition-number, successive-over-relaxation]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Conjugate directions method; The conjugate gradient method, notes/mainmatter/linear_equations/linear_iterative.typ:840–1101, 1151–1159; Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:216–220, 272–279"
    checked: original
    note: "방향을 먼저 주고 해를 전개한 뒤 그람–슈미트로 방향을 만드는 차례로 설명한다. 이 항목은 짧은 점화식에서 바로 시작하고 (1)의 (i), (ii)를 한꺼번에 귀납으로 증명한다. (2)는 943–969 줄, (1)의 (iii)은 1033–1069 줄, (3)의 (iii)은 1151–1159 줄에 있고 거기서는 오차 정리의 따름으로 얻는다. 1077 줄은 d_iᵀAr 을 (Ad_i)ᵀAr 로 고쳐 적는데, 뜻으로 보아 A 가 하나 더 붙은 것이다. 출처의 잔차는 Ax − b 여서 부호가 반대이다. 연습문제 216–220 줄은 서로 A-직교하는 방향이 일차독립이라는 것이고, 272–279 줄은 가역행렬이면 해가 b 의 크릴로프 공간에 든다는 것으로, 마지막 확인 질문의 답을 아무 가역행렬에서 말한 것이다."
  - ref: dionne-numerical-analysis
    loc: "Steepest Descent, solve_equ_B.tex:1405–1580; Conjugate Gradient, solve_equ_B.tex:1582–1807"
    checked: original
    note: "알고리즘의 식은 이 항목과 같고, 1626 줄의 정리와 그 증명이 잔차의 직교, 방향의 A-직교, 잔차의 식을 여섯 조건의 귀납으로 보인다. 이 항목의 귀납은 조건 넷으로 줄인 것이다. 1520–1580 줄은 A-직교하는 방향을 차례로 쓰면 n 걸음 안에 해에 닿는다는 것이다. (3)의 (i)과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $A$는 [[self-adjoint-map|대칭]]이고 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ 실행렬이며 $b, x_0 \in \mathbb{R}^n$이다. $A$는 가역이고 $x_* = A^{-1}b$라 하자. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$는 그 노름이고, $\lVert x \rVert_A = \sqrt{\langle Ax, x \rangle}$는 [[successive-over-relaxation|이완 방법과 양의 정부호 행렬]]의 노름이다. $x, y \in \mathbb{R}^n$이 **$A$-직교한다**($A$-orthogonal)는 것은 $\langle Ax, y \rangle = 0$이라는 뜻이다. 곧 내적 $\langle Ax, y \rangle$로 직교한다는 것이다.

**크릴로프 공간.** $v \in \mathbb{R}^n$과 $0$ 이상인 정수 $k$에 대하여
$$
\begin{aligned}
&\operatorname{Kry}_k(A, v) \\
&\quad = \operatorname{span}(v, Av, \dots, A^{k-1}v)
\end{aligned}
$$
를 $k$번째 **크릴로프 공간**(Krylov subspace)이라 한다. $\operatorname{Kry}_0(A, v) = \{0\}$이다.

**켤레기울기 방법.** $r_0 = p_0 = b - Ax_0$으로 두고, $0$ 이상인 정수 $k$에서 $r_k \ne 0$이면
$$
\begin{aligned}
\alpha_k &= \frac{\lVert r_k \rVert^2}{\langle Ap_k, p_k \rangle}, \\
x_{k+1} &= x_k + \alpha_k p_k, \\
r_{k+1} &= r_k - \alpha_k Ap_k, \\
\beta_k &= \frac{\lVert r_{k+1} \rVert^2}{\lVert r_k \rVert^2}, \\
p_{k+1} &= r_{k+1} + \beta_k p_k
\end{aligned}
$$
로, $r_k = 0$이면 $x_{k+1} = x_k$, $r_{k+1} = p_{k+1} = 0$으로 정한다. 아래 (1)의 (i)에 의해 $r_k \ne 0$이면 $\langle Ap_k, p_k \rangle > 0$이므로 이 식은 뜻이 있다. 이것을 $x_0$에서 출발하는 **켤레기울기 방법**(conjugate gradient method)이라 한다.

다음이 성립한다. $i$, $j$, $k$는 $0$ 이상인 정수이다.

1. (직교하는 잔차와 $A$-직교하는 방향)
   - (i) $r_k = b - Ax_k$이고 $\langle r_k, p_k \rangle = \lVert r_k \rVert^2$이다. 따라서 $r_k \ne 0$이면 $p_k \ne 0$이고 $\langle Ap_k, p_k \rangle > 0$이다.
   - (ii) $i \ne j$이면 $\langle r_i, r_j \rangle = 0$이고 $\langle Ap_i, p_j \rangle = 0$이다. $i < j$이면 $\langle r_j, p_i \rangle = 0$이다.
   - (iii) 모든 $k$에서 $x_k - x_0 \in \operatorname{Kry}_k(A, r_0)$이다. $j < k$인 모든 $j$에서 $r_j \ne 0$이면
     $$
     \begin{aligned}
     &\operatorname{span}(r_0, \dots, r_{k-1}) \\
     &\quad = \operatorname{span}(p_0, \dots, p_{k-1}) \\
     &\quad = \operatorname{Kry}_k(A, r_0)
     \end{aligned}
     $$
     이고 이 공간의 차원은 $k$이다.
2. (가장 가까운 점) 모든 $k$에서, $y - x_0 \in \operatorname{Kry}_k(A, r_0)$인 모든 $y \in \mathbb{R}^n$에 대하여
   $$
   \begin{aligned}
   \lVert x_* - y \rVert_A^2 &= \lVert x_* - x_k \rVert_A^2 \\
   &\quad + \lVert x_k - y \rVert_A^2
   \end{aligned}
   $$
   이다. 따라서 $x_k$는 그런 $y$ 가운데 $\lVert x_* - y \rVert_A$를 가장 작게 하는 하나뿐인 점이다.
3. (끝나는 걸음)
   - (i) $r_n = 0$이고 $x_n = x_*$이다.
   - (ii) $m$이 $0$ 이상인 정수이고 $r_0$이 $A$의 고유벡터 $m$개의 합이면 $x_m = x_*$이다($m = 0$이면 $r_0 = 0$이라는 뜻이다).
   - (iii) $A$의 서로 다른 고윳값이 $m$개이면, $b$와 $x_0$이 무엇이든 $x_m = x_*$이다.
4. (오차의 감소) $r_k \ne 0$이면
   $$
   \begin{aligned}
   &\lVert x_* - x_{k+1} \rVert_A^2 \\
   &\quad = \lVert x_* - x_k \rVert_A^2 - \frac{\lVert r_k \rVert^4}{\langle Ap_k, p_k \rangle}
   \end{aligned}
   $$
   이다. 따라서 해에 닿기 전에는 $\lVert x_* - x_k \rVert_A$가 걸음마다 작아진다.
:::

:::english
Let $n$ be a natural number, let $A$ be a symmetric and positive definite real $n \times n$ matrix, and let $b, x_0 \in \mathbb{R}^n$. The matrix $A$ is invertible; put $x_* = A^{-1}b$. Here $\langle \cdot, \cdot \rangle$ is the standard inner product, $\lVert \cdot \rVert$ is its norm, and $\lVert x \rVert_A = \sqrt{\langle Ax, x \rangle}$ is the norm of the entry on the relaxation method and positive definite matrices. We say that $x, y \in \mathbb{R}^n$ are **$A$-orthogonal** if $\langle Ax, y \rangle = 0$, that is, if they are orthogonal for the inner product $\langle Ax, y \rangle$.

**Krylov subspaces.** For $v \in \mathbb{R}^n$ and an integer $k \ge 0$,
$$
\begin{aligned}
&\operatorname{Kry}_k(A, v) \\
&\quad = \operatorname{span}(v, Av, \dots, A^{k-1}v)
\end{aligned}
$$
is called the $k$th **Krylov subspace**. We have $\operatorname{Kry}_0(A, v) = \{0\}$.

**The conjugate gradient method.** Put $r_0 = p_0 = b - Ax_0$. For an integer $k \ge 0$, if $r_k \ne 0$, define
$$
\begin{aligned}
\alpha_k &= \frac{\lVert r_k \rVert^2}{\langle Ap_k, p_k \rangle}, \\
x_{k+1} &= x_k + \alpha_k p_k, \\
r_{k+1} &= r_k - \alpha_k Ap_k, \\
\beta_k &= \frac{\lVert r_{k+1} \rVert^2}{\lVert r_k \rVert^2}, \\
p_{k+1} &= r_{k+1} + \beta_k p_k,
\end{aligned}
$$
and if $r_k = 0$, define $x_{k+1} = x_k$ and $r_{k+1} = p_{k+1} = 0$. By (1)(i) below, $r_k \ne 0$ implies $\langle Ap_k, p_k \rangle > 0$, so these formulas make sense. This is called the **conjugate gradient method** starting from $x_0$.

The following hold. Here $i$, $j$, $k$ are integers $\ge 0$.

1. (Orthogonal residuals and $A$-orthogonal directions)
   - (i) $r_k = b - Ax_k$ and $\langle r_k, p_k \rangle = \lVert r_k \rVert^2$. Hence if $r_k \ne 0$, then $p_k \ne 0$ and $\langle Ap_k, p_k \rangle > 0$.
   - (ii) If $i \ne j$, then $\langle r_i, r_j \rangle = 0$ and $\langle Ap_i, p_j \rangle = 0$. If $i < j$, then $\langle r_j, p_i \rangle = 0$.
   - (iii) For every $k$ we have $x_k - x_0 \in \operatorname{Kry}_k(A, r_0)$. If $r_j \ne 0$ for all $j < k$, then
     $$
     \begin{aligned}
     &\operatorname{span}(r_0, \dots, r_{k-1}) \\
     &\quad = \operatorname{span}(p_0, \dots, p_{k-1}) \\
     &\quad = \operatorname{Kry}_k(A, r_0),
     \end{aligned}
     $$
     and this space has dimension $k$.
2. (The nearest point) For every $k$ and every $y \in \mathbb{R}^n$ with $y - x_0 \in \operatorname{Kry}_k(A, r_0)$,
   $$
   \begin{aligned}
   \lVert x_* - y \rVert_A^2 &= \lVert x_* - x_k \rVert_A^2 \\
   &\quad + \lVert x_k - y \rVert_A^2.
   \end{aligned}
   $$
   Hence $x_k$ is the unique point among such $y$ that minimizes $\lVert x_* - y \rVert_A$.
3. (The step at which it ends)
   - (i) $r_n = 0$ and $x_n = x_*$.
   - (ii) If $m \ge 0$ is an integer and $r_0$ is a sum of $m$ eigenvectors of $A$, then $x_m = x_*$ (for $m = 0$ this means $r_0 = 0$).
   - (iii) If $A$ has $m$ distinct eigenvalues, then $x_m = x_*$ whatever $b$ and $x_0$ are.
4. (Decrease of the error) If $r_k \ne 0$, then
   $$
   \begin{aligned}
   &\lVert x_* - x_{k+1} \rVert_A^2 \\
   &\quad = \lVert x_* - x_k \rVert_A^2 - \frac{\lVert r_k \rVert^4}{\langle Ap_k, p_k \rangle}.
   \end{aligned}
   $$
   Hence $\lVert x_* - x_k \rVert_A$ decreases at every step until the solution is reached.
:::

## 직관

지금의 자리 $x_k$에서 방향 $p_k$로 얼마나 나아갈지는 정하기 쉽습니다. 오차 $\lVert x_* - x_k \rVert_A$를 가장 작게 하는 만큼이 $\alpha_k$이고, 해를 몰라도 [[condition-number|잔차]] $r_k = b - Ax_k$로 셈할 수 있습니다. 어려운 것은 방향을 고르는 일입니다. 새 방향으로 움직이다가 앞에서 맞춰 놓은 것을 흐트러뜨리면 같은 방향을 다시 고쳐야 합니다.

방향들이 서로 $A$-직교하면 이런 일이 없습니다. 한 방향의 오차를 없앤 뒤 다른 방향으로 움직여도 앞의 방향에는 오차가 다시 생기지 않습니다. 그래서 $n$개의 방향을 한 번씩만 쓰면 해에 닿습니다. 새 방향을 만들 때 지난 방향을 모두 간직할 필요도 없습니다. 새 잔차 $r_{k+1}$에 바로 앞의 방향 $p_k$만 알맞게 섞으면 그 전의 모든 방향과도 $A$-직교하기 때문입니다.

한 걸음에서 행렬을 곱하는 것은 $Ap_k$ 한 번뿐이고, 나머지는 벡터의 덧셈과 내적입니다. 그래서 $0$이 아닌 성분이 적은 행렬에서 셈의 횟수가 적습니다. $n$이 크면 $n$걸음을 다 가기 전에 멈추는데, 그때까지의 오차는 (2)로 어림합니다.

## 증명

:::idea
(1)의 네 등식을 $k$에 대한 한 번의 귀납으로 함께 증명한다. 방향의 $A$-직교는 $Ap_i$가 $r_i - r_{i+1}$의 상수배라는 데서 나온다. (2)는 잔차 $r_k$가 $\operatorname{Kry}_k(A, r_0)$과 직교한다는 것이고, (3)의 (ii)는 고윳값에서 $0$이 되는 다항함수로 크릴로프 공간 안에서 해를 찾아낸다.
:::

:::hint
$r_i = p_i - \beta_{i-1}p_{i-1}$이므로, $r_{k+1}$이 앞의 방향들과 직교하면 앞의 잔차들과도 직교합니다.
:::

:::hint
$r_0 = v_1 + \cdots + v_m$이고 $Av_l = \lambda_l v_l$이면, 상수항이 $1$이고 $\lambda_1, \dots, \lambda_m$에서 $0$인 다항함수를 만들어 보세요.
:::

:::proof
**정의가 뜻이 있음.** 벡터 셋의 순서 있는 묶음 $(x_k, r_k, p_k)$에서 다음 묶음이 정해지므로 [[recursion-theorem|재귀 정리]]로 세 열이 정해진다. $r_k \ne 0$이지만 $\langle Ap_k, p_k \rangle = 0$인 묶음에서는 $r_k = 0$일 때와 같은 식으로 다음을 정한다고 해 둔다. 아래에서 이런 묶음은 나타나지 않는다는 것을 보인다.

**(1)의 (i), (ii).** $0$ 이상인 정수 $k$에 대한 다음 네 등식을 [[mathematical-induction|귀납]]으로 함께 증명한다.
- (a) $i \le k$이면 $\langle r_i, p_i \rangle = \lVert r_i \rVert^2$이고 $r_i = b - Ax_i$이다.
- (b) $i < j \le k$이면 $\langle r_j, p_i \rangle = 0$이다.
- (c) $i < j \le k$이면 $\langle r_i, r_j \rangle = 0$이다.
- (d) $i < j \le k$이면 $\langle Ap_i, p_j \rangle = 0$이다.

$k = 0$이면 $p_0 = r_0 = b - Ax_0$이고 $i < j \le 0$인 $i$, $j$는 없다. $k$에서 성립한다고 하자.

먼저 $r_k = 0$인 경우이다. (a)에 의해 $b - Ax_k = 0$이고, $x_{k+1} = x_k$, $r_{k+1} = p_{k+1} = 0$이므로 $k + 1$에서도 네 등식이 성립한다.

이제 $r_k \ne 0$이라 하자. (a)에 의해 $\langle r_k, p_k \rangle = \lVert r_k \rVert^2 > 0$이므로 $p_k \ne 0$이고, $A$가 양의 정부호이므로 $\langle Ap_k, p_k \rangle > 0$이다. 따라서 $x_{k+1}$, $r_{k+1}$, $p_{k+1}$은 $\alpha_k > 0$과 $\beta_k$로 정한 것이다. 또 어떤 $i \le k$에서 $r_i = 0$이면 그 뒤의 잔차가 모두 $0$이므로, $i \le k$인 모든 $i$에서 $r_i \ne 0$이고 $\alpha_i > 0$이다. $b - Ax_{k+1} = b - Ax_k - \alpha_k Ap_k = r_{k+1}$이다.

(b) $j = k + 1$만 보면 된다. $i = k$이면
$$
\begin{aligned}
\langle r_{k+1}, p_k \rangle &= \langle r_k, p_k \rangle \\
&\quad - \alpha_k\langle Ap_k, p_k \rangle \\
&= \lVert r_k \rVert^2 - \lVert r_k \rVert^2 = 0
\end{aligned}
$$
이다. $i < k$이면 $\langle r_{k+1}, p_i \rangle = \langle r_k, p_i \rangle - \alpha_k\langle Ap_k, p_i \rangle$이고, $A$가 대칭이므로 $\langle Ap_k, p_i \rangle = \langle Ap_i, p_k \rangle$이다. 귀납 가정의 (b), (d)에 의해 두 항이 모두 $0$이다.

(a) $\langle r_{k+1}, p_{k+1} \rangle = \lVert r_{k+1} \rVert^2 + \beta_k\langle r_{k+1}, p_k \rangle = \lVert r_{k+1} \rVert^2$이다.

(c) $r_0 = p_0$이고 $1 \le i \le k$이면 $r_i = p_i - \beta_{i-1}p_{i-1}$이다. 방금 보인 (b)에 의해 $r_{k+1}$은 $p_0, \dots, p_k$와 직교하므로 $r_0, \dots, r_k$와도 직교한다.

(d) $i \le k$이면 $\alpha_i > 0$이고 $Ap_i = \alpha_i^{-1}(r_i - r_{i+1})$이다. 따라서
$$
\begin{aligned}
&\langle Ap_i, p_{k+1} \rangle \\
&\quad = \langle Ap_i, r_{k+1} \rangle + \beta_k\langle Ap_i, p_k \rangle \\
&\quad = \alpha_i^{-1}\langle r_i - r_{i+1}, r_{k+1} \rangle \\
&\qquad + \beta_k\langle Ap_i, p_k \rangle
\end{aligned}
$$
이다. $i < k$이면 (c)와 귀납 가정의 (d)에 의해 두 항이 모두 $0$이다. $i = k$이면 (c)와 $\alpha_k$, $\beta_k$의 정의에 의해
$$
\begin{aligned}
&-\alpha_k^{-1}\lVert r_{k+1} \rVert^2 + \beta_k\langle Ap_k, p_k \rangle \\
&\quad = -\frac{\langle Ap_k, p_k \rangle}{\lVert r_k \rVert^2}\lVert r_{k+1} \rVert^2 \\
&\qquad + \frac{\lVert r_{k+1} \rVert^2}{\lVert r_k \rVert^2}\langle Ap_k, p_k \rangle = 0
\end{aligned}
$$
이다. 귀납이 끝났다. (ii)의 $i > j$인 경우는 내적의 대칭과 $A$의 대칭에서 나온다.

**(1)의 (iii).** $\operatorname{Kry}_k(A, r_0)$을 $\mathcal{V}_k$로 줄여 쓴다. $\mathcal{V}_k \subseteq \mathcal{V}_{k+1}$이고, $v \in \mathcal{V}_k$이면 $Av \in \mathcal{V}_{k+1}$이다. 모든 $j$에서 $r_j, p_j \in \mathcal{V}_{j+1}$임을 귀납으로 보인다. $j = 0$이면 분명하다. $j$에서 성립하면 $r_j \ne 0$일 때 $r_{j+1} = r_j - \alpha_j Ap_j \in \mathcal{V}_{j+2}$이고 $p_{j+1} = r_{j+1} + \beta_j p_j \in \mathcal{V}_{j+2}$이며, $r_j = 0$이면 둘 다 $0$이다. $x_k - x_0$은 $j < k$이고 $r_j \ne 0$인 $j$에 대한 $\alpha_j p_j$의 합이므로 $\mathcal{V}_k$의 원소이다.

$j < k$인 모든 $j$에서 $r_j \ne 0$이라 하자. $r_0, \dots, r_{k-1}$은 [[linear-independence|일차독립]]이다. 실제로 $c_0r_0 + \cdots + c_{k-1}r_{k-1} = 0$이면 $r_j$와의 내적에서 $c_j\lVert r_j \rVert^2 = 0$이므로 $c_j = 0$이다. 같은 까닭으로 내적 $\langle Ax, y \rangle$를 쓰면 $p_0, \dots, p_{k-1}$도 일차독립이다((i)에 의해 모두 $0$이 아니다). 두 열의 생성은 $\mathcal{V}_k$에 포함되고 [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 차원이 $k$이다. 그런데 $\mathcal{V}_k$는 벡터 $k$개의 생성이므로 차원이 $k$ 이하이고, 같은 항목의 (5)에 의해 세 공간이 모두 같다.

**(2).** (1)의 (iii)에서 $r_j, p_j \in \mathcal{V}_{j+1}$이다. $v \in \mathcal{V}_k$이면 $\langle r_k, v \rangle = 0$임을 먼저 보인다. $r_k = 0$이면 분명하다. $r_k \ne 0$이면 $j < k$인 모든 $j$에서 $r_j \ne 0$이므로 $\mathcal{V}_k = \operatorname{span}(r_0, \dots, r_{k-1})$이고, (1)의 (ii)와 [[orthogonal-vectors|직교]]의 (4)에서 나온다.

$y - x_0 \in \mathcal{V}_k$이면 $v = x_k - y = (x_k - x_0) - (y - x_0) \in \mathcal{V}_k$이다. $A(x_* - x_k) = b - Ax_k = r_k$이므로 $\langle A(x_* - x_k), v \rangle = \langle r_k, v \rangle = 0$이다. 곧 $x_* - x_k$와 $v$는 내적 $\langle Ax, y \rangle$에 대하여 직교하고, $x_* - y = (x_* - x_k) + v$이므로 직교의 (5)에서 등식이 나온다. $y \ne x_k$이면 $\lVert x_k - y \rVert_A > 0$이므로 가장 작게 하는 점은 $x_k$ 하나뿐이다.

**(3).** (i) $r_n \ne 0$이면 $r_0, \dots, r_n$이 모두 $0$이 아니고, 위에서 본 것처럼 일차독립이다. 길이 $n + 1$인 일차독립인 열은 $\mathbb{R}^n$에 없으므로([[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (1)) 모순이다. $r_n = b - Ax_n = 0$이므로 $x_n = x_*$이다.

(ii) $m = 0$이면 $r_0 = 0$이고 $x_0 = x_*$이다. $m \ge 1$이고 $r_0 = v_1 + \cdots + v_m$, $Av_l = \lambda_l v_l$, $v_l \ne 0$이라 하자. 양의 정부호 행렬의 (3)의 (i)에 의해 $\lambda_l > 0$이다. $x$에서의 값이
$$
q(x) = (1 - \lambda_1^{-1}x) \cdots (1 - \lambda_m^{-1}x)
$$
인 함수 $q$는 [[product-of-polynomial-functions|다항함수의 곱]]에 의해 $\mathcal{P}_m$에 든다. $q(0) = 1$이므로 [[polynomial-function|다항함수]]의 (3)에 의해 $q = t^0 + c_1t + \cdots + c_mt^m$인 실수 $c_1, \dots, c_m$이 있다.
$$
\begin{aligned}
y &= x_0 - (c_1r_0 + c_2Ar_0 + \cdots \\
&\quad + c_mA^{m-1}r_0)
\end{aligned}
$$
로 두면 $y - x_0 \in \operatorname{Kry}_m(A, r_0)$이고, $A^iv_l = \lambda_l^iv_l$이므로
$$
\begin{aligned}
&b - Ay \\
&\quad = r_0 + c_1Ar_0 + \cdots + c_mA^mr_0 \\
&\quad = q(\lambda_1)v_1 + \cdots + q(\lambda_m)v_m \\
&\quad = 0
\end{aligned}
$$
이다. 따라서 $y = x_*$이고, (2)의 등식에 $k = m$과 이 $y$를 넣으면 $\lVert x_* - x_m \rVert_A = 0$이다.

(iii) [[spectral-theorem|실스펙트럼 정리]]에 의해 $A$의 고유벡터로 이루어진 $\mathbb{R}^n$의 기저가 있다. $r_0$을 이 기저로 나타내고 같은 고윳값에 속하는 항끼리 모으면, 각 묶음의 합은 $0$이거나 고유벡터이다. $0$인 것을 빼면 $r_0$은 $m$개 이하의 고유벡터의 합이다. 그 개수를 $m'$이라 하면 (ii)에 의해 $x_{m'} = x_*$이고 $r_{m'} = 0$이므로, $m' \le m$에서 $x_m = x_{m'} = x_*$이다.

**(4).** $x_k - x_0 \in \mathcal{V}_k \subseteq \mathcal{V}_{k+1}$이므로 (2)를 $k + 1$과 $y = x_k$에 쓸 수 있다. $\lVert x_{k+1} - x_k \rVert_A^2 = \alpha_k^2\langle Ap_k, p_k \rangle = \lVert r_k \rVert^4 / \langle Ap_k, p_k \rangle$이므로 진술의 식이 된다. $r_k \ne 0$이면 빼는 수는 양수이다.
:::

## 예시와 반례

:::example[두 걸음에 끝나는 $2 \times 2$ 방정식]
$A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$, $b = (5, 5)$이고 $x_0 = 0$이라 합시다. 해는 $(1, 2)$입니다. $r_0 = p_0 = (5, 5)$이고 $Ap_0 = (20, 15)$이므로 $\alpha_0 = 50/175 = 2/7$이고
$$
\begin{aligned}
x_1 &= \Bigl(\tfrac{10}{7}, \tfrac{10}{7}\Bigr), & r_1 &= \Bigl(-\tfrac{5}{7}, \tfrac{5}{7}\Bigr), \\
\beta_0 &= \tfrac{1}{49}, & p_1 &= \Bigl(-\tfrac{30}{49}, \tfrac{40}{49}\Bigr)
\end{aligned}
$$
입니다. $\langle r_0, r_1 \rangle = 0$이고 $\langle Ap_0, p_1 \rangle = (-600 + 600)/49 = 0$입니다. $\alpha_1 = 7/10$이므로 $x_2 = (10/7 - 3/7,\ 10/7 + 4/7) = (1, 2)$로 정확한 해가 됩니다.
:::

:::example[잔차의 노름이 커지는 걸음]
$A = \operatorname{diag}(1, 9)$, $b = (3, 1)$, $x_0 = 0$이면 $\alpha_0 = 10/18 = 5/9$이고 $r_1 = (4/3, -4)$입니다. $\lVert r_0 \rVert^2 = 10$인데 $\lVert r_1 \rVert^2 = 160/9$이므로 잔차의 노름은 $4/3$배로 커졌습니다. 그 사이에 $\lVert x_* - x_k \rVert_A^2$은 $82/9$에서 $32/9$로 작아졌습니다. (4)가 말하는 것은 $\lVert \cdot \rVert_A$로 잰 오차이고, 잔차의 노름은 걸음마다 작아지지 않을 수 있습니다.
:::

:::counterexample[양의 정부호가 아니면 첫걸음에서 멈춘다]
$A = \operatorname{diag}(1, -1)$은 대칭이고 가역이지만 양의 정부호가 아닙니다. $b = (1, 1)$, $x_0 = 0$이면 $p_0 = (1, 1)$이고 $\langle Ap_0, p_0 \rangle = 0$이므로 $\alpha_0$을 셈할 수 없습니다. 방정식에는 해 $(1, -1)$이 있습니다.
:::

## 확인 질문

:::check[$b = 0$이거나 $x_0$이 이미 해이면 방법은 어떻게 되는가?]
$x_0 = x_*$이면 $r_0 = 0$이므로 곧바로 끝나고 모든 $k$에서 $x_k = x_0$입니다. $b = 0$이고 $x_0 \ne 0$이면 해가 $0$인 방정식을 푸는 것이고, 특별한 일은 일어나지 않습니다. 이때 $\lVert x_* - x_k \rVert_A = \lVert x_k \rVert_A$이고 많아야 $n$걸음에 $0$이 됩니다.
:::

:::check[$A = cI_n$($c > 0$)이면 몇 걸음에 끝나는가?]
많아야 한 걸음입니다. 서로 다른 고윳값이 하나이므로 (3)의 (iii)에서 $m = 1$입니다. 직접 셈하면 $\alpha_0 = 1/c$이고 $x_1 = x_0 + c^{-1}(b - cx_0) = c^{-1}b$입니다. $1 \times 1$ 행렬도 이 경우입니다.
:::

:::check[$x_0 = 0$이면 해 $A^{-1}b$는 어느 공간에 드는가?]
$r_0 = b$이고 $x_n = x_*$이므로 (1)의 (iii)에 의해 $\operatorname{Kry}_n(A, b)$에 듭니다. $A$의 서로 다른 고윳값이 $m$개이면 $\operatorname{Kry}_m(A, b)$에 듭니다.
:::
