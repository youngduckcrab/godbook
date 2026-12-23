---
title: 행렬의 분리로 만드는 반복법
title_en: Splitting Methods for Linear Systems
aliases: [분리 반복법, 행렬의 분리, 반복 행렬, 리처드슨 방법, splitting method, iteration matrix, Richardson's method]
kind: theorem
field: numerical-analysis
msc: ["65F10"]
level: undergrad
summary: 연립일차방정식 Ax = b 의 행렬을 A = M − N 으로 나누고 풀기 쉬운 M 의 방정식만 되풀이해 푸는 방법이다. 모든 출발점에서 해로 수렴하는 것은 정확히 반복 행렬의 스펙트럼 반지름이 1보다 작을 때이다. 오차를 계산할 수 있는 양으로 어림하는 부등식을 증명하고, 가장 간단한 예인 리처드슨 방법에서 가장 좋은 걸음 크기와 그때의 스펙트럼 반지름을 구한다.
requires: [mathematical-induction, recursion-theorem, order-properties-of-reals, absolute-value, power-of-a-real-number, limit-of-sum-and-product, limit-is-unique, matrix, matrix-vector-product, matrix-product, power-of-linear-map, invertible-matrix, eigenvalue-and-eigenvector, self-adjoint-map, positive-definite-matrix, symmetric-matrix-has-eigenvalue, normed-space, norms-on-finite-dimensional-spaces, induced-matrix-norm, spectral-radius, powers-of-a-matrix-and-spectral-radius, condition-number]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Basic iterative methods; Convergence of the splitting method; Richardson's method, notes/mainmatter/linear_equations/linear_iterative.typ:24–187; Monitoring the convergence; Stopping criterion, 같은 파일:529–579; Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:148–151, 507–552"
    checked: original
    note: "나누는 방식 A = M − N 과 되풀이는 24–37 줄, (3)의 (가)와 수렴의 동치는 51–106 줄의 명제와 증명이다. 명제의 진술과 증명은 해 x_* 가 있다고 두고 시작하며, 이 항목은 A 의 가역까지 조건에 넣어 동치로 적는다. (4)의 (iii)은 그 명제의 둘째 부분에 해당하고, 출처는 어느 번호부터 상수 없이 성립하는 꼴로 적는다. (5)는 126–187 줄이고, 이 항목은 최적의 α 와 그것이 하나뿐이라는 것을 부등식 하나로 증명한다. 출처는 잔차를 Ax − b 로 정해 부호가 반대이다. 연습문제 507–552 줄은 (2)의 한 걸음과 (4)의 (i)을 최댓값 노름에서 묻고, 노름이 1 보다 작다는 것이 수렴에 필요한지도 묻는다. 뒤의 물음은 확인 질문 '$\\operatorname{spr}(G) < 1$이면 오차의 최댓값 노름은 걸음마다 줄어드는가?'와 관계된다."
  - ref: dionne-numerical-analysis
    loc: "Convergence of Iterative Methods, solve_equ_B.tex:560–884; Extrapolation, solve_equ_B.tex:1298–1397"
    checked: original
    note: "x = Tx + c 꼴에서 (3)에 해당하는 정리는 745–809 줄, (4)의 (ii)의 첫 부등식은 811–863 줄의 따름정리, 둘째 부등식은 865–884 줄의 비고이다. 비고는 조건을 노름이 1 이 아니라고만 적는데, 두 쪽을 나누는 단계에 노름이 1 보다 작다는 것이 쓰인다. 1298–1397 줄은 x = Tx + c 를 s 배와 1 − s 배로 섞은 반복에서 고윳값의 범위로 가장 좋은 s 를 정한다. (5)의 (iii)과 같은 셈이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 행렬은 모두 $n \times n$ 실행렬이며 $b \in \mathbb{R}^n$이다. $\operatorname{spr}$는 [[spectral-radius|스펙트럼 반지름]], $\mathbb{R}^n$ 위의 노름 $\nu$가 유도하는 행렬 노름 $\lVert \cdot \rVert_\nu$는 [[induced-matrix-norm|유도 행렬 노름]]의 것이다. 이 항목에서 $N$은 행렬의 이름이므로 노름은 $\nu$로 쓴다. $\mathbb{R}^n$의 원소의 열 $(x_k)_{k \ge 0}$이 $p \in \mathbb{R}^n$으로 수렴한다는 것은 모든 $j \in \{1, \dots, n\}$에서 $x_k$의 $j$번째 성분이 $p_j$로 수렴한다는 뜻이다. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (2)에 의해 이것은 $\mathbb{R}^n$ 위의 어느 노름 $\nu$에 대해서든 $\nu(x_k - p)$가 $0$으로 수렴한다는 것과 같은 말이다.

**분리와 반복 행렬.** 행렬 $A$를 [[invertible-matrix|가역행렬]] $M$과 행렬 $N$으로 $A = M - N$으로 쓴 것을 $A$의 **분리**(splitting)라 하고, $G = M^{-1}N$을 그 **반복 행렬**(iteration matrix)이라 한다. $x_0 \in \mathbb{R}^n$에서 출발하여 $0$ 이상인 모든 정수 $k$에서
$$
Mx_{k+1} = Nx_k + b,
$$
곧 $x_{k+1} = Gx_k + M^{-1}b$로 정한 열 $(x_k)_{k \ge 0}$을 이 분리와 $b$, $x_0$이 정하는 **반복**이라 한다. 이런 열은 [[recursion-theorem|재귀 정리]]에 의해 정확히 하나 있다.

다음이 성립한다. $A = M - N$은 분리이고 $G$는 그 반복 행렬이다.

1. (고정점과 잔차)
   - (i) $x \in \mathbb{R}^n$에 대하여 $x = Gx + M^{-1}b$인 것은 정확히 $Ax = b$일 때이다. 특히 $Ax_0 = b$이면 모든 $k$에서 $x_k = x_0$이다.
   - (ii) $x_{k+1} = x_k + M^{-1}(b - Ax_k)$이다.
   - (iii) $G = I_n - M^{-1}A$이고 $A = M(I_n - G)$이다. $A$가 가역인 것은 정확히 $I_n - G$가 가역일 때이다.
2. (오차) $x_* \in \mathbb{R}^n$이 $Ax_* = b$이면 모든 $k$에서 $x_k - x_* = G^k(x_0 - x_*)$이다.
3. (수렴하는 조건) 다음 셋은 서로 동치이다.
   - (가) $\operatorname{spr}(G) < 1$이다.
   - (나) $A$는 가역이고, 모든 $b \in \mathbb{R}^n$과 모든 $x_0 \in \mathbb{R}^n$에서 $(x_k)$는 $A^{-1}b$로 수렴한다.
   - (다) $A$는 가역이고, 어떤 $b \in \mathbb{R}^n$에 대하여 $(x_k)$가 모든 $x_0 \in \mathbb{R}^n$에서 수렴한다.
4. (오차의 어림) $\nu$가 $\mathbb{R}^n$ 위의 노름이라 하자.
   - (i) $q = \lVert G \rVert_\nu < 1$이면 $A$는 가역이고, $x_* = A^{-1}b$일 때 모든 $k$에서 $\nu(x_k - x_*) \le q^k\,\nu(x_0 - x_*)$이다.
   - (ii) (계산할 수 있는 양으로) (i)의 가정에서 $k \ge 1$이면
     $$
     \begin{aligned}
     &\nu(x_k - x_*) \\
     &\quad \le \frac{q}{1 - q}\,\nu(x_k - x_{k-1}) \\
     &\quad \le \frac{q^k}{1 - q}\,\nu(x_1 - x_0)
     \end{aligned}
     $$
     이다.
   - (iii) $\operatorname{spr}(G) < 1$이고 $\operatorname{spr}(G) < r$이면, 실수 $C > 0$이 있어 모든 $b$, $x_0$과 $k$에서 $\nu(x_k - A^{-1}b) \le Cr^k\,\nu(x_0 - A^{-1}b)$이다.
5. (**리처드슨 방법**, Richardson's method) $A$가 [[self-adjoint-map|대칭행렬]]이고 [[positive-definite-matrix|양의 정부호]]이며 $\lambda_{\min}$, $\lambda_{\max}$가 $A$의 가장 작은 고윳값과 가장 큰 고윳값이라 하자. 실수 $\alpha \ne 0$에 대하여 $M = \alpha^{-1}I_n$, $N = \alpha^{-1}I_n - A$로 분리하면 반복은 $x_{k+1} = x_k + \alpha(b - Ax_k)$이고 $G = I_n - \alpha A$이다.
   - (i) $\operatorname{spr}(G)$는 $|1 - \alpha\lambda_{\min}|$과 $|1 - \alpha\lambda_{\max}|$ 가운데 크거나 같은 쪽이고, $G$의 스펙트럼 노름 $\gamma_G$와 같다.
   - (ii) $\operatorname{spr}(G) < 1$인 것은 정확히 $0 < \alpha < 2/\lambda_{\max}$일 때이다.
   - (iii) 모든 $\alpha \ne 0$에서
     $$
     \operatorname{spr}(G) \ge \frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}}
     $$
     이고, 등호가 성립하는 것은 정확히 $\alpha = 2/(\lambda_{\max} + \lambda_{\min})$일 때이다. 오른쪽은 유클리드 노름에 대한 [[condition-number|조건수]] $\operatorname{cond}(A) = \lambda_{\max}/\lambda_{\min}$로 쓰면 $(\operatorname{cond}(A) - 1)/(\operatorname{cond}(A) + 1)$이다.
:::

:::english
Let $n$ be a natural number; all matrices are real $n \times n$ matrices and $b \in \mathbb{R}^n$. Here $\operatorname{spr}$ is the spectral radius, and the matrix norm $\lVert \cdot \rVert_\nu$ induced by a norm $\nu$ on $\mathbb{R}^n$ is as in the entry on induced matrix norms. In this entry $N$ is the name of a matrix, so norms are written $\nu$. A sequence $(x_k)_{k \ge 0}$ of elements of $\mathbb{R}^n$ converges to $p \in \mathbb{R}^n$ if for every $j \in \{1, \dots, n\}$ the $j$th component of $x_k$ converges to $p_j$. By (2) of the entry on norms on finite-dimensional spaces, this says the same as the convergence of $\nu(x_k - p)$ to $0$ for any one norm $\nu$ on $\mathbb{R}^n$.

**Splittings and iteration matrices.** Writing a matrix $A$ as $A = M - N$ with an invertible matrix $M$ and a matrix $N$ is called a **splitting** of $A$, and $G = M^{-1}N$ is called its **iteration matrix**. The sequence $(x_k)_{k \ge 0}$ that starts from $x_0 \in \mathbb{R}^n$ and is determined by
$$
Mx_{k+1} = Nx_k + b
$$
for every integer $k \ge 0$, that is, by $x_{k+1} = Gx_k + M^{-1}b$, is called the **iteration** given by this splitting, $b$ and $x_0$. By the recursion theorem there is exactly one such sequence.

The following hold. Let $A = M - N$ be a splitting with iteration matrix $G$.

1. (Fixed points and residuals)
   - (i) For $x \in \mathbb{R}^n$, we have $x = Gx + M^{-1}b$ exactly when $Ax = b$. In particular, if $Ax_0 = b$, then $x_k = x_0$ for every $k$.
   - (ii) $x_{k+1} = x_k + M^{-1}(b - Ax_k)$.
   - (iii) $G = I_n - M^{-1}A$ and $A = M(I_n - G)$. The matrix $A$ is invertible exactly when $I_n - G$ is invertible.
2. (Error) If $x_* \in \mathbb{R}^n$ satisfies $Ax_* = b$, then $x_k - x_* = G^k(x_0 - x_*)$ for every $k$.
3. (When it converges) The following three are equivalent.
   - (a) $\operatorname{spr}(G) < 1$.
   - (b) $A$ is invertible, and for all $b \in \mathbb{R}^n$ and all $x_0 \in \mathbb{R}^n$ the sequence $(x_k)$ converges to $A^{-1}b$.
   - (c) $A$ is invertible, and there is a $b \in \mathbb{R}^n$ for which $(x_k)$ converges for all $x_0 \in \mathbb{R}^n$.
4. (Error estimates) Let $\nu$ be a norm on $\mathbb{R}^n$.
   - (i) If $q = \lVert G \rVert_\nu < 1$, then $A$ is invertible, and with $x_* = A^{-1}b$ we have $\nu(x_k - x_*) \le q^k\,\nu(x_0 - x_*)$ for every $k$.
   - (ii) (In terms of computable quantities) Under the assumption of (i), for $k \ge 1$ we have
     $$
     \begin{aligned}
     &\nu(x_k - x_*) \\
     &\quad \le \frac{q}{1 - q}\,\nu(x_k - x_{k-1}) \\
     &\quad \le \frac{q^k}{1 - q}\,\nu(x_1 - x_0).
     \end{aligned}
     $$
   - (iii) If $\operatorname{spr}(G) < 1$ and $\operatorname{spr}(G) < r$, there is a real number $C > 0$ such that $\nu(x_k - A^{-1}b) \le Cr^k\,\nu(x_0 - A^{-1}b)$ for all $b$, $x_0$ and $k$.
5. (**Richardson's method**) Let $A$ be symmetric and positive definite, and let $\lambda_{\min}$ and $\lambda_{\max}$ be the smallest and the largest eigenvalue of $A$. For a real number $\alpha \ne 0$, the splitting $M = \alpha^{-1}I_n$, $N = \alpha^{-1}I_n - A$ gives the iteration $x_{k+1} = x_k + \alpha(b - Ax_k)$, and $G = I_n - \alpha A$.
   - (i) $\operatorname{spr}(G)$ is the larger of $|1 - \alpha\lambda_{\min}|$ and $|1 - \alpha\lambda_{\max}|$, and it equals the spectral norm $\gamma_G$ of $G$.
   - (ii) $\operatorname{spr}(G) < 1$ exactly when $0 < \alpha < 2/\lambda_{\max}$.
   - (iii) For every $\alpha \ne 0$,
     $$
     \operatorname{spr}(G) \ge \frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}},
     $$
     and equality holds exactly when $\alpha = 2/(\lambda_{\max} + \lambda_{\min})$. In terms of the condition number $\operatorname{cond}(A) = \lambda_{\max}/\lambda_{\min}$ with respect to the Euclidean norm, the right-hand side is $(\operatorname{cond}(A) - 1)/(\operatorname{cond}(A) + 1)$.
:::

## 직관

$Ax = b$를 바로 푸는 대신, 풀기 쉬운 $M$으로 $A$를 어림하고 남은 부분 $N$은 앞에서 얻은 값에 곱해 오른쪽으로 넘깁니다. (1)의 (ii)로 읽으면 뜻이 분명합니다. 지금의 어림 $x_k$에서 방정식이 어긋난 만큼, 곧 [[condition-number|잔차]] $b - Ax_k$를 재고, $A$ 대신 $M$으로 그만큼을 바로잡는 것입니다. $M = A$이면 한 번에 끝나지만 원래의 문제를 푼 것이고, $M$이 대각행렬이나 삼각행렬이면 한 걸음이 간단합니다.

오차는 걸음마다 같은 행렬 $G$를 곱한 것이 됩니다. $b$나 해가 무엇인지는 오차의 움직임에 들어오지 않습니다. 그래서 반복이 수렴하는지는 $G$의 거듭제곱이 영행렬로 가는지, 곧 스펙트럼 반지름이 $1$보다 작은지로 정해집니다.

실제로 셈할 때는 참 해 $x_*$를 모르므로 (4)의 (i)로는 언제 멈출지 정할 수 없습니다. (4)의 (ii)는 눈에 보이는 양 $x_k - x_{k-1}$로 오차를 어림합니다. $q$가 $1$에 가까우면 $q/(1 - q)$가 크므로, 이웃한 두 값이 가깝다는 것만으로 해에 가깝다고 말할 수는 없습니다.

## 증명

:::idea
고정점의 방정식을 되풀이의 식에서 빼면 오차의 식이 나오고, 수렴은 [[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]으로 판정한다. 리처드슨 방법에서는 $1 - \alpha\lambda$가 $\lambda$의 일차식이라 양 끝의 고윳값만 보면 된다.
:::

:::hint
(다)에서 (가)를 보일 때, $(x_k)$의 극한은 어떤 방정식을 만족할까요?
:::

:::hint
(5)의 (iii)에서는 $\lambda_{\max}(1 - \alpha\lambda_{\min}) - \lambda_{\min}(1 - \alpha\lambda_{\max})$를 셈해 보세요.
:::

:::proof
**(1).** $M$이 가역이므로 $x = Gx + M^{-1}b$는 $Mx = Nx + b$와 같은 말이고, $M - N = A$이므로 그것은 $Ax = b$와 같은 말이다. $Ax_0 = b$이면 $x_1 = Gx_0 + M^{-1}b = x_0$이고, [[mathematical-induction|귀납]]으로 모든 $k$에서 $x_k = x_0$이다. 다음으로 $N = M - A$이므로 $G = M^{-1}(M - A) = I_n - M^{-1}A$이고, 따라서 $x_{k+1} = x_k - M^{-1}Ax_k + M^{-1}b$이며 $M(I_n - G) = A$이다. $M$이 가역이므로 $A$가 가역인 것과 $I_n - G = M^{-1}A$가 가역인 것은 같은 말이다.

**(2).** (1)의 (i)에 의해 $x_* = Gx_* + M^{-1}b$이므로 $x_{k+1} - x_* = G(x_k - x_*)$이다. 귀납으로 $x_k - x_* = G^k(x_0 - x_*)$이다($k = 0$이면 $G^0 = I_n$).

**(3).** (가)이면 (나). 스펙트럼 반지름과 행렬의 거듭제곱의 (5)에 의해 $I_n - G$가 가역이므로 (1)의 (iii)에 의해 $A$가 가역이다. $x_* = A^{-1}b$로 두면 (2)와 스펙트럼 반지름과 행렬의 거듭제곱의 (2)의 (다)에 의해 $x_k - x_* = G^k(x_0 - x_*)$의 각 성분이 $0$으로 수렴한다.

(나)이면 (다). $b = 0$을 잡으면 된다.

(다)이면 (가). $b$를 (다)의 것으로 두고 $x_* = A^{-1}b$라 하자. $v \in \mathbb{R}^n$을 아무것이나 잡고 $x_0 = x_* + v$에서 출발하면 $(x_k)$는 어떤 $p$로 수렴한다. $x_{k+1} = Gx_k + M^{-1}b$의 각 성분은 $x_k$의 성분의 일차식이므로 [[limit-of-sum-and-product|합과 곱의 극한]]에 의해 오른쪽은 $Gp + M^{-1}b$로 수렴하고, 왼쪽은 $p$로 수렴한다. [[limit-is-unique|극한은 하나]]이므로 $p = Gp + M^{-1}b$이고 (1)의 (i)에 의해 $Ap = b$, 곧 $p = x_*$이다. (2)에 의해 $G^k v = x_k - x_*$의 각 성분이 $0$으로 수렴한다. $v$는 아무것이나 잡았으므로 스펙트럼 반지름과 행렬의 거듭제곱의 (2)에 의해 $\operatorname{spr}(G) < 1$이다.

**(4).** (i) 유도 행렬 노름의 (7)에 의해 $I_n - G$가 가역이므로 $A$가 가역이다. (2)와 유도 행렬 노름의 (1)의 (i), (iv)에 의해 $\nu(x_k - x_*) \le \lVert G^k \rVert_\nu\,\nu(x_0 - x_*) \le q^k\,\nu(x_0 - x_*)$이다.

(ii) $x_k - x_* = G(x_{k-1} - x_*)$이고 $x_{k-1} - x_* = (x_{k-1} - x_k) + (x_k - x_*)$이므로
$$
\begin{aligned}
\nu(x_k - x_*) &\le q\,\nu(x_{k-1} - x_*) \\
&\le q\,\nu(x_k - x_{k-1}) \\
&\quad + q\,\nu(x_k - x_*)
\end{aligned}
$$
이다. 마지막 항을 왼쪽으로 옮기고 $1 - q > 0$으로 나누면 첫 부등식이 된다. 또 $x_{k+1} - x_k = G(x_k - x_{k-1})$이므로 귀납으로 $x_k - x_{k-1} = G^{k-1}(x_1 - x_0)$이고, $\nu(x_k - x_{k-1}) \le q^{k-1}\,\nu(x_1 - x_0)$이다.

(iii) 스펙트럼 반지름과 행렬의 거듭제곱의 (1)의 (ii)에 의해 $\lVert G \rVert_{\nu'} \le r$인 $\mathbb{R}^n$ 위의 노름 $\nu'$이 있다. 유도 행렬 노름의 (1)의 (iv)와 (6)의 (i)에 의해, $G$에만 달린 실수 $C > 0$이 있어 모든 $k$에서 $\lVert G^k \rVert_\nu \le C\lVert G^k \rVert_{\nu'} \le Cr^k$이다. $\operatorname{spr}(G) < 1$이므로 (3)에 의해 $A$는 가역이고, (2)에서 결론이 나온다.

**(5).** $M^{-1} = \alpha I_n$이므로 $G = I_n - \alpha A$이고 반복의 식은 (1)의 (ii)이다. 양의 정부호 행렬의 (3)의 (i)에 의해 $0 < \lambda_{\min}$이다. 고윳값의 최솟값과 최댓값이 있는 것은 [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (2), (3)이다.

(i) $v \ne 0$이고 $\mu$가 실수일 때, $Gv = \mu v$인 것은 정확히 $Av = \alpha^{-1}(1 - \mu)v$일 때이다. 따라서 $G$의 고윳값 전체는 $A$의 고윳값 $\lambda$에 대한 수 $1 - \alpha\lambda$ 전체이다. $G$는 대칭행렬이므로 스펙트럼 반지름의 (4)의 (ii)에 의해 $\operatorname{spr}(G) = \gamma_G$는 $|1 - \alpha\lambda|$의 최댓값이다. $\lambda_{\min} \le \lambda \le \lambda_{\max}$이면 $1 - \alpha\lambda$는 $1 - \alpha\lambda_{\min}$과 $1 - \alpha\lambda_{\max}$ 사이에 있으므로 그 절댓값은 두 끝의 절댓값 가운데 큰 쪽 이하이다.

(ii) (i)에 의해 $\operatorname{spr}(G) < 1$인 것은 정확히 $0 < \alpha\lambda_{\min} < 2$이고 $0 < \alpha\lambda_{\max} < 2$일 때이다. $0 < \lambda_{\min} \le \lambda_{\max}$이므로 이것은 $0 < \alpha < 2/\lambda_{\max}$와 같은 말이다.

(iii) $s = \operatorname{spr}(G)$, $u = 1 - \alpha\lambda_{\min}$, $w = 1 - \alpha\lambda_{\max}$로 두면 $|u| \le s$, $|w| \le s$이고
$$
\begin{aligned}
\lambda_{\max} - \lambda_{\min} &= \lambda_{\max}u - \lambda_{\min}w \\
&\le \lambda_{\max}s + \lambda_{\min}s
\end{aligned}
$$
이다. $\lambda_{\max} + \lambda_{\min} > 0$으로 나누면 부등식이 된다. $\lambda_{\max}$와 $\lambda_{\min}$이 양수이므로 등호가 성립하는 것은 정확히 $u = s$이고 $w = -s$일 때이고, 이때 $u + w = 0$이므로 $\alpha = 2/(\lambda_{\max} + \lambda_{\min})$이다. 거꾸로 이 $\alpha$에서는
$$
u = -w = \frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}} \ge 0
$$
이므로 (i)에 의해 $s = u$이다. 조건수로 쓴 꼴은 조건수의 (2)의 (ii)에서 분자와 분모를 $\lambda_{\min}$으로 나누어 얻는다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬의 리처드슨 방법]
$A = \begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}$의 고윳값은 $2$와 $8$이고 $\operatorname{cond}(A) = 4$입니다. 가장 좋은 걸음 크기는 $\alpha = 2/10 = 1/5$이고 이때 $\operatorname{spr}(G) = 3/5$입니다. $b = (10, -6)$이면 해는 $x_* = (2, 0)$이고, $x_0 = 0$에서 출발하면
$$
x_1 = \Bigl(2, -\tfrac{6}{5}\Bigr), \quad x_2 = \Bigl(\tfrac{32}{25}, 0\Bigr)
$$
입니다. $G$의 고윳값이 $3/5$과 $-3/5$이어서 $G^2 = \frac{9}{25}I_2$이고, 오차는 두 걸음마다 정확히 $9/25$배가 됩니다. $\alpha = 1/4 = 2/\lambda_{\max}$로 잡으면 $\operatorname{spr}(G) = 1$이고, 오차에 고윳값 $8$의 고유벡터 $(1, -1)$ 방향이 섞여 있으면 그 부분은 걸음마다 부호만 바뀌고 줄어들지 않습니다.
:::

:::counterexample[수렴하지만 $A$가 가역이 아닌 분리]
$n = 1$이고 $M = N = \begin{pmatrix} 1 \end{pmatrix}$, $A = \begin{pmatrix} 0 \end{pmatrix}$, $b = 0$이면 $x_{k+1} = x_k$이므로 $(x_k)$는 어떤 $x_0$에서 출발해도 수렴합니다. 그러나 $G = \begin{pmatrix} 1 \end{pmatrix}$이고 $\operatorname{spr}(G) = 1$입니다. 그래서 (3)의 (다)에서 $A$가 가역이라는 조건을 뺄 수 없습니다. 이때 극한은 출발점에 따라 달라집니다.
:::

## 확인 질문

:::check[$\operatorname{spr}(G) < 1$이면 오차의 최댓값 노름은 걸음마다 줄어드는가?]
그렇지 않습니다. $M = I_2$이고 $N = G = \begin{pmatrix} 1/2 & 100 \\ 0 & 1/2 \end{pmatrix}$이면 $\operatorname{spr}(G) = 1/2$이지만, 오차가 $(0, 1)$이던 것이 한 걸음 뒤에 $(100, 1/2)$이 됩니다. (4)의 (iii)의 상수 $C$가 이런 증가를 담고 있습니다. 걸음마다 줄어드는 것이 보장되는 것은 $\lVert G \rVert_\nu < 1$인 노름 $\nu$로 잴 때입니다.
:::

:::check[$N = O$이면 반복은 어떻게 되는가?]
$M = A$이고 $G = O$입니다. $x_1 = A^{-1}b$이므로 한 걸음에 해에 닿고, (1)의 (i)에 의해 그 뒤로는 바뀌지 않습니다. (4)의 (i)에서 $q = 0$인 경우이고, $k = 0$일 때의 부등식은 $0^0 = 1$로 읽으면 맞습니다.
:::
