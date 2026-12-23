---
title: 행렬의 조건수
title_en: Condition Number of a Matrix
aliases: [조건수, 행렬의 조건수, 잔차, 상대 오차, condition number, residual, relative error]
kind: definition
field: numerical-analysis
msc: ["65F35", "15A12"]
level: undergrad
summary: 가역행렬 A 의 조건수는 A 의 유도 노름과 역행렬의 유도 노름의 곱이고, 1 이상이다. 유클리드 노름에서는 가장 큰 특잇값과 가장 작은 특잇값의 비이며, 1 인 것은 정확히 A 가 직교행렬의 상수배일 때이다. 조건수는 연립방정식의 오른쪽 변이 바뀔 때 해의 상대 오차가 몇 배까지 커질 수 있는지를 재고, 그 배율은 실제로 나온다. 조건수의 역수는 가역이 아닌 행렬까지의 상대 거리의 아래 어림이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, matrix, transpose, matrix-product, invertible-matrix, inverse-matrix-properties, one-sided-inverse-of-square-matrix, diagonalizable, eigenvalue-and-eigenvector, self-adjoint-map, standard-inner-product, norm-in-inner-product-space, orthogonal-matrix, positive-definite-matrix, singular-values, largest-singular-value, operator-norm, operator-norm-examples, normed-space, lp-space-on-a-set, induced-matrix-norm]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Conditioning, notes/mainmatter/linear_equations/linear_conditioning.typ:76–103 (오른쪽 변의 변화), 200–250 (조건수의 정의와 성질, 예); Exercises, linear_equations/linear_exercises.typ:15–18; Monitoring the convergence, linear_equations/linear_iterative.typ:529–555"
    checked: original
    note: "정의와 (1)의 (i)은 200–212 줄, (4)의 오른쪽 부등식은 76–98 줄이다. 등호가 되는 x 와 Δb 가 있다는 것은 연습문제 15–18 줄이 대칭행렬에서 묻고, 이 항목은 (4)에서 아무 가역행렬에 대하여 증명했다. 214–217 줄의 식은 (2)의 (i)과 같은 말인데, 글은 2-노름이 ρ(AᵀA) 와 같다고 적어 제곱근이 빠져 있다(뒤의 식에는 제곱근이 있다). 예 '늘이는 방향과 줄이는 방향'은 218–250 줄처럼 대각행렬을 쓰지만, 거기서는 행렬을 바꾸고 여기서는 오른쪽 변을 바꾼다. linear_iterative.typ 529–555 줄은 상대 잔차로 상대 오차를 어림하는 (5)의 오른쪽 부등식을 반복을 멈추는 기준에 쓴다."
  - ref: dionne-numerical-analysis
    loc: "Error estimates, solve_equ_C.tex:797–925 (잔차와 조건수의 정의, 잔차로 하는 어림); Exercises, solve_equ_C.tex:1098–1123, 1176–1272"
    checked: original
    note: "850–887 줄의 정리가 (5)의 오른쪽 부등식과 절대 오차의 어림이다. 연습문제 1115–1118 줄은 조건수가 1 이상이라는 것이다. 1228–1272 줄은 조건수를 잔차와 오차로 아래에서 어림하는 것을 묻고, 1176–1226 줄은 행렬식이 1 인 아래삼각행렬의 조건수를 구한다. 반례 '행렬식은 0 에 가깝지만 조건수가 1 인 행렬'의 행렬 B 처럼 행렬식이 1 이면서 조건수가 큰 예이다. 889–894 줄은 조건수의 크기로 well-conditioned 와 ill-conditioned 를 나누어 부른다. 896–904 줄은 조건수가 1 에 가까우면 잔차가 작을 때 절대 오차도 작다고 적는다. 확인 질문 '조건수가 1 이면 잔차가 작을 때 오차도 작은가?'의 행렬처럼 A 자체가 작으면 절대 오차는 작지 않을 수 있고, 조건수가 어림하는 것은 상대 오차이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 4절 소절 4.3 Condition number of a matrix, pp.183–184; 연습문제 4.1–4.3, pp.186–187"
    checked: original
    note: "작용소 노름으로 조건수를 정의하고, 가장 큰 특잇값과 가장 작은 특잇값의 비임을 보인 뒤((2)의 (i)), 특잇값 분해의 첫째 열과 마지막 열로 등호를 이룬다((4)). 이 항목은 아무 노름에서나 되도록 유도 노름의 최댓값을 이루는 벡터를 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$이 자연수이고 $A$, $B$가 [[invertible-matrix|가역]]인 $n \times n$ 실행렬이며, $N$이 $\mathbb{R}^n$ 위의 [[normed-space|노름]]이라 하자. $\lVert A \rVert_N$, $\lVert A \rVert_{\mathrm{row}}$는 [[induced-matrix-norm|유도 행렬 노름]]의 것, $\gamma_A$는 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 것, 특잇값은 [[singular-values|특잇값]]의 것이고, $\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]]이다.

**조건수.** 실수
$$
\operatorname{cond}_N(A) = \lVert A \rVert_N \lVert A^{-1} \rVert_N
$$
을 $N$에 관한 $A$의 **조건수**(condition number)라 한다. $N = \lVert \cdot \rVert$이면 $\operatorname{cond}(A)$로, $N = \lVert \cdot \rVert_{\ell^\infty}$이면 $\operatorname{cond}_{\mathrm{row}}(A)$로 쓴다. 곧 $\operatorname{cond}(A) = \gamma_A \gamma_{A^{-1}}$이고 $\operatorname{cond}_{\mathrm{row}}(A) = \lVert A \rVert_{\mathrm{row}} \lVert A^{-1} \rVert_{\mathrm{row}}$이다. 가역이 아닌 행렬의 조건수는 정의하지 않는다.

**오차와 잔차.** $x, y \in \mathbb{R}^n$이고 $x \ne 0$이면 $N(y - x)/N(x)$를 $y$의 $x$에 대한 **상대 오차**(relative error)라 한다. $b, y \in \mathbb{R}^n$이면 $b - Ay$를 $Ax = b$에 대한 $y$의 **잔차**(residual)라 한다.

다음이 성립한다.

1. (기본 성질)
   - (i) $\operatorname{cond}_N(A) \ge 1$이고 $\operatorname{cond}_N(I_n) = 1$이다.
   - (ii) $\alpha$가 $0$이 아닌 실수이면 $\operatorname{cond}_N(\alpha A) = \operatorname{cond}_N(A)$이다. 또 $\operatorname{cond}_N(A^{-1}) = \operatorname{cond}_N(A)$이고 $\operatorname{cond}_N(AB) \le \operatorname{cond}_N(A) \operatorname{cond}_N(B)$이다.
2. (유클리드 노름)
   - (i) $A$의 가장 작은 특잇값이 있고 그 값은 $1/\gamma_{A^{-1}}$이며, 이것은 단위벡터 $u$에서의 $\lVert Au \rVert$의 최솟값이다. 따라서 $\operatorname{cond}(A)$는 $A$의 가장 큰 특잇값을 가장 작은 특잇값으로 나눈 수이다.
   - (ii) $A$가 [[self-adjoint-map|대칭]]이면 $\operatorname{cond}(A)$는 고윳값의 절댓값 가운데 가장 큰 것을 가장 작은 것으로 나눈 수이다. $A$가 [[positive-definite-matrix|양의 정부호]]이면 가장 큰 고윳값을 가장 작은 고윳값으로 나눈 수이다.
   - (iii) $\operatorname{cond}(A) = 1$인 것은 정확히 $A = \alpha Q$인 실수 $\alpha \ne 0$과 [[orthogonal-matrix|직교행렬]] $Q$가 있을 때이다.
   - (iv) $\operatorname{cond}(A^T) = \operatorname{cond}(A)$이고 $\operatorname{cond}(A^T A) = \operatorname{cond}(A)^2$이다.
3. (가역이 아닌 행렬까지의 거리) $E$가 $n \times n$ 실행렬이고 $A + E$가 가역이 아니면
   $$
   \frac{\lVert E \rVert_N}{\lVert A \rVert_N} \ge \frac{1}{\operatorname{cond}_N(A)}
   $$
   이다. $N = \lVert \cdot \rVert$이면 $A + E$가 가역이 아니면서 등호가 성립하는 $E$가 있다.
4. (오른쪽 변의 상대 오차) $b, \tilde{b} \in \mathbb{R}^n$이고 $b \ne 0$이며 $Ax = b$, $A\tilde{x} = \tilde{b}$이면 $x \ne 0$이고
   $$
   \begin{aligned}
   &\frac{1}{\operatorname{cond}_N(A)} \cdot \frac{N(\tilde{b} - b)}{N(b)} \\
   &\quad \le \frac{N(\tilde{x} - x)}{N(x)} \\
   &\quad \le \operatorname{cond}_N(A)\, \frac{N(\tilde{b} - b)}{N(b)}
   \end{aligned}
   $$
   이다. 실수 $\delta > 0$마다, $N(\tilde{b} - b)/N(b) = \delta$이고 오른쪽 부등식에서 등호가 성립하는 $b$, $\tilde{b}$가 있다.
5. (잔차와 오차) $b \ne 0$이고 $Ax = b$이며 $y \in \mathbb{R}^n$, $r = b - Ay$라 하면, $N(y - x) \le \lVert A^{-1} \rVert_N N(r)$이고
   $$
   \begin{aligned}
   &\frac{1}{\operatorname{cond}_N(A)} \cdot \frac{N(r)}{N(b)} \\
   &\quad \le \frac{N(y - x)}{N(x)} \\
   &\quad \le \operatorname{cond}_N(A)\, \frac{N(r)}{N(b)}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, let $A$, $B$ be invertible $n \times n$ real matrices, and let $N$ be a norm on $\mathbb{R}^n$. The numbers $\lVert A \rVert_N$ and $\lVert A \rVert_{\mathrm{row}}$ are as in the entry on induced matrix norms, $\gamma_A$ is as in the entry on the largest singular value, singular values are as in the entry on singular values, and $\lVert \cdot \rVert$ is the norm of the standard inner product.

**Condition number.** The real number
$$
\operatorname{cond}_N(A) = \lVert A \rVert_N \lVert A^{-1} \rVert_N
$$
is called the **condition number** of $A$ with respect to $N$. We write $\operatorname{cond}(A)$ if $N = \lVert \cdot \rVert$, and $\operatorname{cond}_{\mathrm{row}}(A)$ if $N = \lVert \cdot \rVert_{\ell^\infty}$. That is, $\operatorname{cond}(A) = \gamma_A \gamma_{A^{-1}}$ and $\operatorname{cond}_{\mathrm{row}}(A) = \lVert A \rVert_{\mathrm{row}} \lVert A^{-1} \rVert_{\mathrm{row}}$. The condition number of a matrix that is not invertible is not defined.

**Errors and residuals.** If $x, y \in \mathbb{R}^n$ and $x \ne 0$, then $N(y - x)/N(x)$ is called the **relative error** of $y$ with respect to $x$. If $b, y \in \mathbb{R}^n$, then $b - Ay$ is called the **residual** of $y$ for $Ax = b$.

The following hold.

1. (Basic properties)
   - (i) $\operatorname{cond}_N(A) \ge 1$ and $\operatorname{cond}_N(I_n) = 1$.
   - (ii) If $\alpha$ is a nonzero real number, then $\operatorname{cond}_N(\alpha A) = \operatorname{cond}_N(A)$. Moreover $\operatorname{cond}_N(A^{-1}) = \operatorname{cond}_N(A)$ and $\operatorname{cond}_N(AB) \le \operatorname{cond}_N(A) \operatorname{cond}_N(B)$.
2. (Euclidean norm)
   - (i) $A$ has a smallest singular value, its value is $1/\gamma_{A^{-1}}$, and this is the minimum of $\lVert Au \rVert$ over unit vectors $u$. Hence $\operatorname{cond}(A)$ is the largest singular value of $A$ divided by the smallest one.
   - (ii) If $A$ is symmetric, then $\operatorname{cond}(A)$ is the largest absolute value of an eigenvalue divided by the smallest one. If $A$ is positive definite, it is the largest eigenvalue divided by the smallest eigenvalue.
   - (iii) $\operatorname{cond}(A) = 1$ exactly when $A = \alpha Q$ for some real number $\alpha \ne 0$ and some orthogonal matrix $Q$.
   - (iv) $\operatorname{cond}(A^T) = \operatorname{cond}(A)$ and $\operatorname{cond}(A^T A) = \operatorname{cond}(A)^2$.
3. (Distance to matrices that are not invertible) If $E$ is an $n \times n$ real matrix and $A + E$ is not invertible, then
   $$
   \frac{\lVert E \rVert_N}{\lVert A \rVert_N} \ge \frac{1}{\operatorname{cond}_N(A)}.
   $$
   If $N = \lVert \cdot \rVert$, there is $E$ for which $A + E$ is not invertible and equality holds.
4. (Relative error of the right-hand side) If $b, \tilde{b} \in \mathbb{R}^n$, $b \ne 0$, $Ax = b$ and $A\tilde{x} = \tilde{b}$, then $x \ne 0$ and
   $$
   \begin{aligned}
   &\frac{1}{\operatorname{cond}_N(A)} \cdot \frac{N(\tilde{b} - b)}{N(b)} \\
   &\quad \le \frac{N(\tilde{x} - x)}{N(x)} \\
   &\quad \le \operatorname{cond}_N(A)\, \frac{N(\tilde{b} - b)}{N(b)}.
   \end{aligned}
   $$
   For every real number $\delta > 0$ there are $b$, $\tilde{b}$ with $N(\tilde{b} - b)/N(b) = \delta$ for which equality holds in the right-hand inequality.
5. (Residual and error) If $b \ne 0$, $Ax = b$, $y \in \mathbb{R}^n$ and $r = b - Ay$, then $N(y - x) \le \lVert A^{-1} \rVert_N N(r)$ and
   $$
   \begin{aligned}
   &\frac{1}{\operatorname{cond}_N(A)} \cdot \frac{N(r)}{N(b)} \\
   &\quad \le \frac{N(y - x)}{N(x)} \\
   &\quad \le \operatorname{cond}_N(A)\, \frac{N(r)}{N(b)}.
   \end{aligned}
   $$
:::

## 직관

오른쪽 변 $b$를 재거나 셈한 값에는 오차가 있습니다. 그 오차가 해 $x$에서 얼마나 커질까요? $b$의 오차는 $A^{-1}$을 거쳐 해의 오차가 되므로 많아야 $\lVert A^{-1} \rVert_N$배로 커집니다. 한편 $b = Ax$이므로 $b$ 자신은 $x$의 많아야 $\lVert A \rVert_N$배입니다. 상대 오차는 두 수의 비이므로 두 배율이 곱해지고, 그 곱이 조건수입니다.

가장 나쁜 경우는 $b$가 $A$가 가장 많이 늘이는 방향에서 나오고, 오차는 $A^{-1}$이 가장 많이 늘이는 방향, 곧 유클리드 노름에서라면 $A$가 가장 적게 늘이는 방향에 놓일 때입니다. 이 두 방향의 배율이 가장 큰 특잇값과 가장 작은 특잇값이고, 그 비가 $\operatorname{cond}(A)$입니다. $A$가 단위 원을 길쭉한 타원으로 보낸다면 조건수는 그 타원의 긴 반지름과 짧은 반지름의 비입니다.

(3)은 같은 수를 다르게 읽은 것입니다. 유클리드 노름에서 조건수가 크면, 상대적으로 작은 $E$를 더해 가역이 아닌 행렬을 만들 수 있습니다. 행렬식의 크기로는 이것을 알 수 없습니다. 행렬식은 $A$에 상수를 곱하면 크게 달라지지만 조건수는 그대로입니다.

## 증명

:::idea
(1)과 (4), (5)의 부등식은 $N(Ax) \le \lVert A \rVert_N N(x)$와 부분곱셈적 부등식만 쓴다. 등호는 $A$와 $A^{-1}$의 유도 노름이 단위벡터에서 이루어진다는 것으로 얻는다. (2)는 $A^{-1}$의 특잇값이 $A$의 특잇값의 역수라는 것이고, (3)의 등호는 $A^{-1}$이 가장 많이 늘이는 벡터를 핵에 넣는 행렬 $E$로 이룬다.
:::

:::hint
(4)의 등호는 $N(Au) = \lVert A \rVert_N$인 단위벡터 $u$와 $N(A^{-1}v) = \lVert A^{-1} \rVert_N$인 단위벡터 $v$로 $b = Au$, $\tilde{b} = b + \delta N(b)v$를 만들어 보세요.
:::

:::proof
유도 행렬 노름의 (1)을 (N1)로 부르자. $A \ne O$이므로 $\lVert A \rVert_N > 0$이고, $A^{-1}$도 같다. $x \ne 0$인 것과 $Ax \ne 0$인 것은 같은 말이다.

**(1).** (i)은 (N1)의 (iv)이다. (ii) $(\alpha A)^{-1} = \alpha^{-1}A^{-1}$이므로 (N1)의 (iii)의 동차성에서 $|\alpha|$와 $|\alpha|^{-1}$이 지워진다. $(A^{-1})^{-1} = A$이고 $(AB)^{-1} = B^{-1}A^{-1}$이므로([[inverse-matrix-properties|역행렬의 성질]]) 나머지는 부분곱셈적 부등식에서 나온다.

**(2).** (i) $A$의 특잇값은 $s^2$이 $A^T A$의 고윳값인 양수 $s$이다. $\lambda \ne 0$이면 $AA^T v = \lambda v$인 것과 $(AA^T)^{-1}v = \lambda^{-1}v$인 것이 같고, $(A^{-1})^T A^{-1} = (AA^T)^{-1}$이다. 따라서 $1/s$이 $A^{-1}$의 특잇값인 것은 정확히 $s^2$이 $AA^T$의 고윳값일 때, 특잇값의 (4)에 의해 정확히 $s$가 $A$의 특잇값일 때이다. $\gamma_{A^{-1}}$은 $A^{-1}$의 가장 큰 특잇값이므로(가장 큰 특잇값과 행렬의 크기의 (4)) $1/\gamma_{A^{-1}}$은 $A$의 가장 작은 특잇값이다. 단위벡터 $u$에서 $1 = \lVert A^{-1}Au \rVert \le \gamma_{A^{-1}}\lVert Au \rVert$이다. 또 $\lVert w \rVert = 1$이고 $\lVert A^{-1}w \rVert = \gamma_{A^{-1}}$인 $w$로 $u = A^{-1}w/\gamma_{A^{-1}}$이라 하면 $\lVert u \rVert = 1$이고 $\lVert Au \rVert = 1/\gamma_{A^{-1}}$이다. $\gamma_A$는 $A$의 가장 큰 특잇값이므로 마지막 문장이 나온다.

(ii) $A$가 가역이면 $0$은 고윳값이 아니다. 특잇값의 (6)의 (ii)에 의해 대칭인 $A$의 특잇값은 정확히 고윳값의 절댓값들이고, 양의 정부호이면 고윳값이 모두 양수이다(양의 정부호 행렬의 (3)의 (i)).

(iii) $\operatorname{cond}(A) = 1$이고 $\alpha = \gamma_A$라 하면 $1/\gamma_{A^{-1}} = \alpha$이다. (i)과 (N1)의 (i)에 의해 모든 단위벡터 $u$에서 $\alpha \le \lVert Au \rVert \le \alpha$이므로, $Q = \alpha^{-1}A$는 모든 $x$에서 $\lVert Qx \rVert = \lVert x \rVert$이고 직교행렬의 (2)에 의해 직교행렬이다. 거꾸로 $A = \alpha Q$이면 (1)의 (ii)에 의해 $\operatorname{cond}(A) = \gamma_Q \gamma_{Q^{-1}}$이고, $Q^{-1} = Q^T$도 직교행렬이므로 두 수는 모두 $1$이다(가장 큰 특잇값과 행렬의 크기의 (8)의 (i)).

(iv) $(A^T)^{-1} = (A^{-1})^T$이므로 가장 큰 특잇값과 행렬의 크기의 (7)에서 첫 등식이 나온다. $M$이 $n \times n$ 행렬이면 $M^T M$은 대칭이고 고윳값이 모두 $0$ 이상이며 그 가운데 가장 큰 것이 $\gamma_M^2$이므로, 그 항목의 (1)과 (8)의 (ii)에 의해 $\gamma_{M^T M} = \gamma_M^2$이다. $M = A$와 $M = (A^{-1})^T$에 쓰면, $(A^T A)^{-1} = A^{-1}(A^{-1})^T$이므로
$$
\operatorname{cond}(A^T A) = \gamma_A^2\, \gamma_{A^{-1}}^2
$$
이다.

**(3).** $A + E$가 가역이 아니면 $(A + E)x = 0$인 $x \ne 0$이 있다([[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (가)와 (라)). $x = -A^{-1}Ex$이므로 $N(x) \le \lVert A^{-1} \rVert_N \lVert E \rVert_N N(x)$이고 $1 \le \lVert A^{-1} \rVert_N \lVert E \rVert_N$이다. $\operatorname{cond}_N(A)$로 나누면 된다.

$N = \lVert \cdot \rVert$이면 $\lVert w \rVert = 1$이고 $\lVert A^{-1}w \rVert = \gamma_{A^{-1}}$인 $w$를 잡고 $z = A^{-1}w$라 하자. $(j, k)$ 성분이 $-w_j z_k/\lVert z \rVert^2$인 행렬을 $E$라 하면 모든 $x$에서 $Ex = -\frac{\langle z, x \rangle}{\lVert z \rVert^2}\, w$이다. $(A + E)z = w - w = 0$이고 $z \ne 0$이므로 $A + E$는 가역이 아니다. [[operator-norm-examples|연산자 노름의 예]]의 (3)에 의해 $\gamma_E = \lVert w \rVert \lVert z \rVert/\lVert z \rVert^2 = 1/\gamma_{A^{-1}}$이므로 등호가 성립한다.

**(4).** $\tilde{x} - x = A^{-1}(\tilde{b} - b)$이고 $b = Ax$이므로
$$
\begin{aligned}
N(\tilde{x} - x) &\le \lVert A^{-1} \rVert_N N(\tilde{b} - b), \\
N(b) &\le \lVert A \rVert_N N(x)
\end{aligned}
$$
이다. $b \ne 0$에서 $x \ne 0$이므로, 둘째 식을 $1/N(x) \le \lVert A \rVert_N/N(b)$로 고쳐 첫 식과 곱하면 오른쪽 부등식이다. 이것을 $A^{-1}$과 $A^{-1}b = x$, $A^{-1}\tilde{b} = \tilde{x}$에 쓰면
$$
\frac{N(\tilde{b} - b)}{N(b)} \le \operatorname{cond}_N(A)\, \frac{N(\tilde{x} - x)}{N(x)}
$$
이고 이것이 왼쪽 부등식이다.

(N1)의 (ii)에 의해 $N(u) = N(v) = 1$, $N(Au) = \lVert A \rVert_N$, $N(A^{-1}v) = \lVert A^{-1} \rVert_N$인 $u$, $v$가 있다. $b = Au$, $\tilde{b} = b + \delta N(b)v$로 두면 $N(\tilde{b} - b)/N(b) = \delta$이고 $x = u$이며
$$
\begin{aligned}
N(\tilde{x} - x) &= \delta N(b) N(A^{-1}v) \\
&= \delta \lVert A \rVert_N \lVert A^{-1} \rVert_N
\end{aligned}
$$
이다. $N(x) = 1$이므로 등호가 성립한다.

**(5).** $\tilde{b} = Ay$로 두면 $\tilde{x} = y$이고 $\tilde{b} - b = -r$이므로 (4)와 그 증명의 첫 식에서 나온다.
:::

## 예시와 반례

:::example[늘이는 방향과 줄이는 방향]
$A = \operatorname{diag}(5, 1/200)$은 고윳값이 $5$와 $1/200$인 양의 정부호 행렬이므로 (2)의 (ii)에 의해 $\operatorname{cond}(A) = 1000$입니다. $b = (5, 0)$이면 해는 $x = (1, 0)$입니다. $\tilde{b} = (5, 1/100)$이면 해는 $\tilde{x} = (1, 2)$입니다. 오른쪽 변의 상대 오차는 $1/500$인데 해의 상대 오차는 $2$이고, 그 비가 $1000$이어서 (4)의 오른쪽 부등식에서 등호가 성립합니다.

두 역할을 바꾸면 반대가 됩니다. $b = (0, 1/200)$, $x = (0, 1)$에서 $\tilde{b} = (5, 1/200)$으로 바꾸면 오른쪽 변의 상대 오차는 $1000$이고 해의 상대 오차는 $1$입니다. 이번에는 왼쪽 부등식에서 등호입니다.
:::

:::counterexample[행렬식은 0 에 가깝지만 조건수가 1 인 행렬]
$A = \frac{1}{10} I_n$은 $\det A = 10^{-n}$이어서 $n$이 크면 행렬식이 아주 작지만, (1)에 의해 어떤 노름에서도 조건수가 $1$입니다. 거꾸로 $t \ge 1$일 때 $B = \operatorname{diag}(t, 1/t)$는 $\det B = 1$이지만 $\operatorname{cond}(B) = t^2$입니다. 행렬식의 크기로는 조건수를 알 수 없습니다.
:::

:::example[(3)에서 성분 하나를 조금 바꾸어 가역이 아니게 된 행렬]
$A = \begin{pmatrix} 1 & 1 \\ 1 & 1 + \varepsilon \end{pmatrix}$이고 $0 < \varepsilon \le 1$이면 $A$는 가역이고 $\det A = \varepsilon$입니다. $E = \begin{pmatrix} 0 & 0 \\ 0 & -\varepsilon \end{pmatrix}$이면 $A + E$는 가역이 아닙니다. $\lVert E \rVert_{\mathrm{row}} = \varepsilon$이고 $\lVert A \rVert_{\mathrm{row}} = 2 + \varepsilon$이므로 (3)에 의해 $\operatorname{cond}_{\mathrm{row}}(A) \ge (2 + \varepsilon)/\varepsilon$입니다. 역행렬을 셈하지 않고도 조건수가 크다는 것을 알 수 있습니다. 실제 값은 $(2 + \varepsilon)^2/\varepsilon$입니다.
:::

## 확인 질문

:::check[$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$의 두 조건수는 얼마인가?]
$A^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}$이므로 $\operatorname{cond}_{\mathrm{row}}(A) = 2 \cdot 2 = 4$입니다. $A^T A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$의 고윳값은 $(3 + \sqrt{5})/2$와 $(3 - \sqrt{5})/2$이고 둘의 곱은 $1$입니다. 따라서 $\operatorname{cond}(A)^2 = \operatorname{cond}(A^T A)$는 $((3 + \sqrt{5})/2)^2$이고 $\operatorname{cond}(A) = (3 + \sqrt{5})/2$입니다. 약 $2.62$입니다. 고윳값은 $1$ 하나뿐이지만 $A$가 대칭이 아니므로 (2)의 (ii)를 쓸 수 없습니다.
:::

:::check[조건수가 1 이면 잔차가 작을 때 오차도 작은가?]
상대적으로 재면 그렇습니다. (5)에서 두 상대 크기가 같아집니다. 하지만 크기 그대로 재면 그렇지 않을 수 있습니다. $n = 1$이고 $A = \begin{pmatrix} 1/1000 \end{pmatrix}$이면 조건수는 $1$이지만, 잔차가 $1/1000$이면 오차는 $1$입니다. 크기 그대로의 오차를 어림하는 것은 $\lVert A^{-1} \rVert_N$입니다.
:::
