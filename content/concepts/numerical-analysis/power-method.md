---
title: 거듭제곱 방법
title_en: The Power Method
aliases: [거듭제곱 방법, 거듭제곱법, 역반복, 역거듭제곱 방법, power method, power iteration, inverse iteration, inverse power method, dominant eigenvalue]
kind: theorem
field: numerical-analysis
msc: ["65F15", "15A18"]
level: undergrad
summary: 대칭행렬을 벡터에 거듭 곱하고 길이를 1 로 맞추면, 절댓값이 홀로 가장 큰 고윳값의 고유벡터 쪽으로 간다. 방향의 오차는 고윳값의 비의 거듭제곱으로, 레일리 몫이 주는 고윳값의 오차는 그 제곱으로 어림된다. 이동한 행렬의 역행렬을 쓰면 정한 수에 가장 가까운 고윳값을 구할 수 있고, 잔차의 노름만으로 가까운 곳에 고윳값이 있다는 것을 확인할 수 있다.
requires: [mathematical-induction, recursion-theorem, order-properties-of-reals, absolute-value, power-of-a-real-number, maximum-of-finite-set, geometric-sequence-limit, matrix, matrix-vector-product, power-of-linear-map, invertible-matrix, eigenvalue-and-eigenvector, polynomial-on-eigenvectors-and-invariant-subspaces, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthogonal-vectors, orthogonal-projection, orthogonal-complement, orthonormal-basis, self-adjoint-map, invariant-subspaces-of-self-adjoint-map, rayleigh-quotient, spectral-theorem]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Simple vector iterations, notes/mainmatter/eigenproblems.typ:83–254; Exercises, notes/mainmatter/eigenproblems.typ:1041–1084"
    checked: original
    note: "대각화할 수 있는 복소 행렬에서 벡터와 고유벡터 사이의 각이 0 으로 간다고 진술하고, 고윳값의 오차는 에르미트 행렬에서 큰 O 로 적는다. 이 항목은 실대칭행렬에서 상수를 밝힌 부등식으로 진술하며, 가장 큰 고윳값의 고유공간이 여러 차원인 경우도 포함한다. (4)는 239–249 줄의 역반복에 관한 명제이고, (5)는 연습문제 1057–1068 줄이 레일리 몫을 어림값으로 하여 묻는 부등식이다. 1070–1084 줄은 대각화할 수 있는 행렬과 아무 어림값에서 같은 물음을 하고, 이때는 고유벡터 행렬의 조건수가 곱해진다. 1041–1055 줄은 4 × 4 행렬에 거듭제곱 방법과 역반복을 쓰게 한다."
  - ref: dionne-numerical-analysis
    loc: "Power Method; Rayleigh Quotient for Symmetric Matrices; Inverse Power Method, eigenvalues_A.tex:526–763"
    checked: original
    note: "서로 다른 고윳값마다 하나씩의 고유벡터로 출발 벡터를 나누는 방식이 이 항목의 y, z 와 같은 생각이다. 선형범함수의 값의 비로 고윳값을 어림하는 방법을 먼저 다루고, 대칭행렬에서 레일리 몫으로 바꾼다. 음의 고윳값에서는 짝수 번째 항만 본다(723–726 줄). 739 줄에 역행렬의 고윳값을 1/(λ_i + q) 로 적은 곳이 있는데, 그 아래의 셈에서처럼 1/(λ_i − q) 가 맞다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $A$는 $n \times n$ 실[[self-adjoint-map|대칭행렬]]이다. $\mathbb{R}^n$에는 표준내적과 그 노름 $\lVert \cdot \rVert$를 준다. $x \ne 0$에서 $\rho_A(x) = \langle Ax, x \rangle/\langle x, x \rangle$는 [[rayleigh-quotient|레일리 몫]]이다. $k$는 $0$ 이상인 정수이고 $0^0 = 1$이다.

**거듭제곱 방법.** $v \in \mathbb{R}^n$이고 $v \ne 0$이라 하자. $x_0 = v/\lVert v \rVert$로 두고, $Ax_k \ne 0$이면
$$
x_{k+1} = \frac{Ax_k}{\lVert Ax_k \rVert}
$$
로 정하는 것을 $v$에서 출발하는 **거듭제곱 방법**(power method)이라 한다. $Ax_k = 0$이면 거기서 멈춘다.

**놓인 상황.** (1), (2)에서는 다음과 같이 둔다. $\lambda_1$은 $0$이 아닌 $A$의 고윳값이고, $\lambda_1$이 아닌 $A$의 모든 고윳값 $\lambda$에서 $|\lambda| < |\lambda_1|$이다. $q$는 그런 $\lambda$에서의 $|\lambda|/|\lambda_1|$ 가운데 가장 큰 수이고, $A$의 고윳값이 $\lambda_1$뿐이면 $q = 0$이다. 따라서 $0 \le q < 1$이다. $E$는 $\lambda_1$에 속하는 고유공간이고, $y = \operatorname{proj}_E v$는 $v$의 $E$로의 [[orthogonal-projection|직교사영]], $z = v - y$이다. $s = \lambda_1/|\lambda_1|$은 $1$이거나 $-1$이다. 끝으로 $y \ne 0$이라 하자.

다음이 성립한다.

1. (방향의 수렴) 거듭제곱 방법은 멈추지 않고, 모든 $k$에서 $A^kv \ne 0$, $x_k = A^kv/\lVert A^kv \rVert$이며
   $$
   \Bigl\lVert x_k - s^k\frac{y}{\lVert y \rVert} \Bigr\rVert \le 2q^k\,\frac{\lVert z \rVert}{\lVert y \rVert}
   $$
   이다. $y/\lVert y \rVert$는 $\lambda_1$에 속하는 $A$의 고유벡터이다.
2. (고윳값의 수렴) 모든 $k$에서
   $$
   |\rho_A(x_k) - \lambda_1| \le 2|\lambda_1|\,q^{2k}\,\frac{\lVert z \rVert^2}{\lVert y \rVert^2}
   $$
   이다. 따라서 수열 $\rho_A(x_0), \rho_A(x_1), \dots$은 $\lambda_1$로 수렴한다.
3. (출발점의 조건) (1), (2)의 상황에서 $y \ne 0$이라는 조건만 빼고 $y = 0$이라 하자. 그러면 거듭제곱 방법이 정하는 모든 $x_k$에서 $\langle x_k, u \rangle = 0$($u \in E$)이고 $|\rho_A(x_k)| \le q|\lambda_1|$이다.
4. (역반복) $\mu$가 $A$의 고윳값이 아닌 실수이고, $A$의 고윳값 $\lambda_*$가 있어 $\lambda_*$가 아닌 모든 고윳값 $\lambda$에서 $|\lambda_* - \mu| < |\lambda - \mu|$라 하자. $A - \mu I_n$은 가역이다. $E_*$가 $\lambda_*$에 속하는 고유공간이고 $v \in \mathbb{R}^n$이며 $y = \operatorname{proj}_{E_*} v \ne 0$, $z = v - y$라 하자. $q$는 $\lambda_*$가 아닌 고윳값 $\lambda$에서의 $|\lambda_* - \mu|/|\lambda - \mu|$ 가운데 가장 큰 수(고윳값이 $\lambda_*$뿐이면 $0$)이고, $d$는 고윳값 $\lambda$에서의 $|\lambda - \lambda_*|$ 가운데 가장 큰 수이다. $(A - \mu I_n)^{-1}$에 대한 거듭제곱 방법으로 $v$에서 출발하여 얻는 $x_k$에 대하여, $s$를 $\lambda_* - \mu$의 부호($1$이거나 $-1$)라 하면
   $$
   \begin{aligned}
   \Bigl\lVert x_k - s^k\frac{y}{\lVert y \rVert} \Bigr\rVert &\le 2q^k\,\frac{\lVert z \rVert}{\lVert y \rVert}, \\
   |\rho_A(x_k) - \lambda_*| &\le d\,q^{2k}\,\frac{\lVert z \rVert^2}{\lVert y \rVert^2}
   \end{aligned}
   $$
   이다. 이것을 $\mu$만큼 옮긴 **역반복**(inverse iteration)이라 한다. $x_{k+1}$은 연립일차방정식 $(A - \mu I_n)w = x_k$를 풀어 $x_{k+1} = w/\lVert w \rVert$로 얻는다.
5. (잔차로 확인하기) $x \in \mathbb{R}^n$이고 $\lVert x \rVert = 1$이며 $\mu$가 실수이면, $A$의 고윳값 $\lambda$가 있어 $|\lambda - \mu| \le \lVert Ax - \mu x \rVert$이다.
:::

:::english
Let $n$ be a natural number and let $A$ be a real symmetric $n \times n$ matrix. We give $\mathbb{R}^n$ the standard inner product and its norm $\lVert \cdot \rVert$. For $x \ne 0$, $\rho_A(x) = \langle Ax, x \rangle/\langle x, x \rangle$ is the Rayleigh quotient. The letter $k$ denotes an integer $\ge 0$, and $0^0 = 1$.

**The power method.** Let $v \in \mathbb{R}^n$ with $v \ne 0$. Put $x_0 = v/\lVert v \rVert$ and, if $Ax_k \ne 0$,
$$
x_{k+1} = \frac{Ax_k}{\lVert Ax_k \rVert}.
$$
This is called the **power method** starting from $v$. If $Ax_k = 0$, we stop there.

**Setting.** In (1) and (2) we assume the following. The number $\lambda_1$ is a nonzero eigenvalue of $A$, and $|\lambda| < |\lambda_1|$ for every eigenvalue $\lambda$ of $A$ other than $\lambda_1$. The number $q$ is the largest of $|\lambda|/|\lambda_1|$ over such $\lambda$, and $q = 0$ if $\lambda_1$ is the only eigenvalue of $A$. Hence $0 \le q < 1$. The space $E$ is the eigenspace belonging to $\lambda_1$, $y = \operatorname{proj}_E v$ is the orthogonal projection of $v$ onto $E$, and $z = v - y$. The number $s = \lambda_1/|\lambda_1|$ is $1$ or $-1$. Finally, assume $y \ne 0$.

The following hold.

1. (Convergence of the direction) The power method does not stop, and for every $k$ we have $A^kv \ne 0$, $x_k = A^kv/\lVert A^kv \rVert$, and
   $$
   \Bigl\lVert x_k - s^k\frac{y}{\lVert y \rVert} \Bigr\rVert \le 2q^k\,\frac{\lVert z \rVert}{\lVert y \rVert}.
   $$
   The vector $y/\lVert y \rVert$ is an eigenvector of $A$ belonging to $\lambda_1$.
2. (Convergence of the eigenvalue) For every $k$,
   $$
   |\rho_A(x_k) - \lambda_1| \le 2|\lambda_1|\,q^{2k}\,\frac{\lVert z \rVert^2}{\lVert y \rVert^2}.
   $$
   Hence the sequence $\rho_A(x_0), \rho_A(x_1), \dots$ converges to $\lambda_1$.
3. (The condition on the starting vector) In the setting of (1) and (2), drop only the condition $y \ne 0$ and suppose $y = 0$. Then every $x_k$ given by the power method satisfies $\langle x_k, u \rangle = 0$ ($u \in E$) and $|\rho_A(x_k)| \le q|\lambda_1|$.
4. (Inverse iteration) Let $\mu$ be a real number that is not an eigenvalue of $A$, and suppose $A$ has an eigenvalue $\lambda_*$ such that $|\lambda_* - \mu| < |\lambda - \mu|$ for every eigenvalue $\lambda$ other than $\lambda_*$. The matrix $A - \mu I_n$ is invertible. Let $E_*$ be the eigenspace belonging to $\lambda_*$, let $v \in \mathbb{R}^n$ with $y = \operatorname{proj}_{E_*} v \ne 0$, and put $z = v - y$. Let $q$ be the largest of $|\lambda_* - \mu|/|\lambda - \mu|$ over the eigenvalues $\lambda$ other than $\lambda_*$ ($0$ if $\lambda_*$ is the only eigenvalue), and let $d$ be the largest of $|\lambda - \lambda_*|$ over the eigenvalues $\lambda$. For the vectors $x_k$ obtained by the power method for $(A - \mu I_n)^{-1}$ starting from $v$, with $s$ the sign ($1$ or $-1$) of $\lambda_* - \mu$, we have
   $$
   \begin{aligned}
   \Bigl\lVert x_k - s^k\frac{y}{\lVert y \rVert} \Bigr\rVert &\le 2q^k\,\frac{\lVert z \rVert}{\lVert y \rVert}, \\
   |\rho_A(x_k) - \lambda_*| &\le d\,q^{2k}\,\frac{\lVert z \rVert^2}{\lVert y \rVert^2}.
   \end{aligned}
   $$
   This is called **inverse iteration** with shift $\mu$. The vector $x_{k+1}$ is obtained by solving the system $(A - \mu I_n)w = x_k$ and putting $x_{k+1} = w/\lVert w \rVert$.
5. (Checking by the residual) If $x \in \mathbb{R}^n$, $\lVert x \rVert = 1$, and $\mu$ is a real number, then $A$ has an eigenvalue $\lambda$ with $|\lambda - \mu| \le \lVert Ax - \mu x \rVert$.
:::

## 직관

벡터를 고유벡터 방향으로 나누면, $A$를 곱할 때마다 각 방향의 성분에 그 방향의 고윳값이 곱해집니다. 거듭 곱하면 절댓값이 가장 큰 고윳값의 방향이 다른 방향보다 점점 커집니다. 길이를 $1$로 맞추는 것은 수가 너무 커지거나 작아지는 것을 막을 뿐 방향을 바꾸지 않습니다.

고윳값이 음수이면 곱할 때마다 방향이 뒤집힙니다. (1)의 $s^k$가 그것입니다. 레일리 몫은 $x$와 $-x$에서 값이 같으므로 이 뒤집힘을 느끼지 못합니다.

고윳값의 오차가 방향의 오차의 제곱으로 어림되는 것은 레일리 몫에서 $E$ 방향과 $E$에 직교하는 방향이 섞인 항이 없어지기 때문입니다. 남는 것은 직교하는 부분의 길이의 제곱입니다.

역반복은 고윳값의 순서를 바꿉니다. $(A - \mu I_n)^{-1}$의 고윳값은 $1/(\lambda - \mu)$이므로, $\mu$에 가까운 고윳값일수록 큰 수가 됩니다.

## 증명

:::idea
$v = y + z$에 $A^k$를 곱하고 $|\lambda_1|^k$으로 나누면 $s^ky$와 길이가 $q^k\lVert z \rVert$ 이하인 벡터의 합이 된다. 길이를 $1$로 맞출 때 생기는 오차는 이 벡터의 길이로 한 번 더 어림한다.
:::

:::hint
$a \ne 0$, $w \ne 0$인 벡터에서 $\bigl\lVert w/\lVert w \rVert - a/\lVert a \rVert \bigr\rVert \le 2\lVert w - a \rVert/\lVert a \rVert$임을 먼저 보이세요.
:::

:::proof
**준비.** [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $A$의 고유벡터로 된 $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$이 있다. $Au_i = \lambda^{(i)}u_i$라 하면 $A$의 모든 고윳값은 $\lambda^{(1)}, \dots, \lambda^{(n)}$ 가운데 있다. 실제로 이 가운데 없는 고윳값 $\lambda$의 고유벡터는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (6)에 의해 모든 $u_i$와 직교하므로 $0$이 되어 모순이다.

(가) $\lambda_\circ$가 $A$의 고윳값이고 $F$가 그 고유공간이며 $z \in F^\perp$이면, $z$는 $\lambda^{(i)} \ne \lambda_\circ$인 $u_i$만의 일차결합이다. $\lambda^{(i)} = \lambda_\circ$이면 $u_i \in F$이고 $z$의 $u_i$ 좌표는 $\langle z, u_i \rangle = 0$이기 때문이다([[orthonormal-basis|정규직교 기저]]의 (2)). 따라서 $\lambda_\circ$가 아닌 모든 고윳값 $\lambda$에서 $|h(\lambda)| \le M$인 $M \ge 0$과 실수 $h(\lambda)$가 있고 선형사상 $T$가 모든 $u_i$에서 $Tu_i = h(\lambda^{(i)})u_i$이면, $z = \sum a_iu_i$로 쓸 때 [[orthonormal-basis|정규직교 기저]]의 (3)에 의해
$$
\begin{aligned}
\lVert Tz \rVert^2 &= \sum h(\lambda^{(i)})^2a_i^2 \\
&\le M^2\lVert z \rVert^2, \\
|\langle Tz, z \rangle| &\le \sum |h(\lambda^{(i)})|a_i^2 \\
&\le M\lVert z \rVert^2
\end{aligned}
$$
이다(합은 $\lambda^{(i)} \ne \lambda_\circ$인 $i$에 대한 것이다). 또 $Tz$도 그런 $u_i$의 일차결합이므로 $Tz \in F^\perp$이다. $\lambda_\circ$가 하나뿐인 고윳값이면 $z = 0$이고 $M = 0$으로 두어도 된다.

(나) $a \ne 0$, $w \ne 0$이면
$$
\begin{aligned}
&\Bigl\lVert \frac{w}{\lVert w \rVert} - \frac{a}{\lVert a \rVert} \Bigr\rVert \\
&\quad \le \frac{\lVert w - a \rVert}{\lVert a \rVert} + \lVert w \rVert\,\Bigl|\frac{1}{\lVert w \rVert} - \frac{1}{\lVert a \rVert}\Bigr| \\
&\quad = \frac{\lVert w - a \rVert + \bigl|\lVert a \rVert - \lVert w \rVert\bigr|}{\lVert a \rVert} \\
&\quad \le \frac{2\lVert w - a \rVert}{\lVert a \rVert}
\end{aligned}
$$
이다.

**(1).** $y \in E$이고 $z \in E^\perp$이다. $A^ky = \lambda_1^ky$이고, (가)를 $T = T_A^k$, $h(\lambda) = \lambda^k$, $M = (q|\lambda_1|)^k$에 쓰면 $A^kz \in E^\perp$이고 $\lVert A^kz \rVert \le q^k|\lambda_1|^k\lVert z \rVert$이다($k = 0$이면 $M = 1$이다). 피타고라스의 정리([[orthogonal-vectors|직교]]의 (5))에 의해 $\lVert A^kv \rVert \ge \lVert \lambda_1^ky \rVert > 0$이므로 $A^kv \ne 0$이다. $x_k = A^kv/\lVert A^kv \rVert$이면 $Ax_k = A^{k+1}v/\lVert A^kv \rVert \ne 0$이고 $x_{k+1} = A^{k+1}v/\lVert A^{k+1}v \rVert$이므로, 귀납으로 모든 $k$에서 이 식이 성립하고 방법은 멈추지 않는다.

$w = |\lambda_1|^{-k}A^kv$로 두면 $w = s^ky + z_k$이고 $z_k = |\lambda_1|^{-k}A^kz \in E^\perp$, $\lVert z_k \rVert \le q^k\lVert z \rVert$이다. $x_k = w/\lVert w \rVert$이므로 (나)를 $a = s^ky$에 쓰면 부등식이 나온다. $y \in E$이고 $y \ne 0$이므로 $y/\lVert y \rVert$는 고유벡터이다.

**(2).** 레일리 몫의 (1)에 의해 $\rho_A(x_k) = \rho_A(w)$이다. $T = T_A - \lambda_1i$($i$는 항등함수)라 하면 $Ty = 0$이고 $Tz_k \in E^\perp$이므로
$$
\begin{aligned}
\rho_A(w) - \lambda_1 &= \frac{\langle Aw - \lambda_1w, w \rangle}{\lVert w \rVert^2} \\
&= \frac{\langle Tz_k, s^ky + z_k \rangle}{\lVert w \rVert^2} \\
&= \frac{\langle Tz_k, z_k \rangle}{\lVert y \rVert^2 + \lVert z_k \rVert^2}
\end{aligned}
$$
이다. $\lambda_1$이 아닌 고윳값에서 $|\lambda - \lambda_1| \le 2|\lambda_1|$이므로 (가)에 의해 절댓값은 $2|\lambda_1|\lVert z_k \rVert^2/\lVert y \rVert^2$ 이하이고, $\lVert z_k \rVert \le q^k\lVert z \rVert$에서 부등식이 나온다. $0 \le q^2 < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]에 의해 오른쪽은 $0$으로 수렴한다.

**(3).** $y = 0$이면 $v = z \in E^\perp$이다. (가)에 의해 $x \in E^\perp$이면 $Ax \in E^\perp$이므로 귀납으로 모든 $x_k \in E^\perp$이다. (가)를 $T = T_A$, $h(\lambda) = \lambda$, $M = q|\lambda_1|$과 $x_k$에 쓰면 $|\rho_A(x_k)| = |\langle Ax_k, x_k \rangle| \le q|\lambda_1|$이다.

**(4).** $(A - \mu I_n)x = 0$이면 $Ax = \mu x$이고 $\mu$는 고윳값이 아니므로 $x = 0$이다. 따라서 $B = A - \mu I_n$은 가역이다. $B$는 대칭이고, $\langle B^{-1}x, x' \rangle = \langle B^{-1}x, BB^{-1}x' \rangle = \langle x, B^{-1}x' \rangle$이므로 $B^{-1}$도 대칭이다. $Ax = \lambda x$인 것은 정확히 $B^{-1}x = (\lambda - \mu)^{-1}x$일 때이고 $B^{-1}$은 가역이어서 $0$을 고윳값으로 갖지 않으므로, $B^{-1}$의 고윳값은 정확히 $A$의 고윳값 $\lambda$에 대한 $(\lambda - \mu)^{-1}$이고 대응하는 고유공간은 같다. 따라서 $B^{-1}$과 $(\lambda_* - \mu)^{-1}$은 (1)의 상황에 있고 거기의 수 $q$는 여기서 정한 $q$이다. 첫 부등식은 (1)이다. 둘째 부등식은 (2)의 증명에서 $w = s^ky + z_k$, $z_k \in E_*^\perp$, $\lVert z_k \rVert \le q^k\lVert z \rVert$를 그대로 쓰고 $T = T_A - \lambda_*i$, $M = d$로 두면 나온다.

**(5).** $x = a_1u_1 + \cdots + a_nu_n$이라 하면 $a_1^2 + \cdots + a_n^2 = 1$이다. $\delta$를 $|\lambda^{(i)} - \mu|$ 가운데 가장 작은 수라 하면
$$
\begin{aligned}
\lVert Ax - \mu x \rVert^2 &= \sum_{i=1}^{n} (\lambda^{(i)} - \mu)^2a_i^2 \\
&\ge \delta^2
\end{aligned}
$$
이다. $\delta = |\lambda^{(i)} - \mu|$인 $i$를 잡으면 된다.
:::

## 예시와 반례

:::example[손으로 하는 거듭제곱 방법]
$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$의 고윳값은 $3$과 $1$이고 고유벡터는 $(1, 1)$과 $(1, -1)$입니다. $v = (1, 0)$에서 출발하면 $Av = (2, 1)$, $A^2v = (5, 4)$, $A^3v = (14, 13)$이고, 두 성분의 비가 $1$에 가까워집니다. 레일리 몫은 차례로
$$
\begin{aligned}
\rho_A(x_0) &= 2, & \rho_A(x_1) &= \tfrac{14}{5}, \\
\rho_A(x_2) &= \tfrac{122}{41}, & \rho_A(x_3) &= \tfrac{1094}{365}
\end{aligned}
$$
입니다. $3$과의 차는 $1$, $1/5$, $1/41$, $1/365$이고 일반적으로 $2/(9^k + 1)$입니다. $q = 1/3$이므로 (2)의 어림에 나오는 $q^{2k} = 9^{-k}$과 줄어드는 모양이 같습니다.
:::

:::example[음의 고윳값과 뒤집히는 방향]
$A = \operatorname{diag}(-2, 1)$, $v = (1, 1)$이면 $A^kv = ((-2)^k, 1)$입니다. $x_k$의 첫째 성분은 부호가 번갈아 바뀌므로 $x_0, x_1, \dots$은 수렴하지 않습니다. 그래도 $(-1)^kx_k$는 $(1, 0)$으로, $\rho_A(x_k) = (1 - 2 \cdot 4^k)/(4^k + 1)$은 $-2$로 수렴합니다.
:::

:::counterexample[절댓값이 같은 두 고윳값 $1$, $-1$]
$A = \operatorname{diag}(1, -1)$, $v = (1, 1)$이면 $x_k = (1, (-1)^k)/\sqrt{2}$이고 모든 $k$에서 $\rho_A(x_k) = 0$입니다. $0$은 $A$의 고윳값이 아닙니다. 절댓값이 홀로 가장 큰 고윳값이 있다는 조건이 깨진 경우입니다.
:::

:::counterexample[고유공간에 직교하는 출발점]
$A = \operatorname{diag}(3, 1)$, $v = (0, 1)$이면 $y = 0$이고 모든 $k$에서 $x_k = (0, 1)$, $\rho_A(x_k) = 1$입니다. 가장 큰 고윳값 $3$은 나타나지 않습니다. $x_k$만 보고는 이것을 알아챌 수 없습니다. (5)의 잔차도 $0$이지만, (5)는 가까운 곳에 고윳값이 있다는 말일 뿐 그것이 가장 큰 고윳값이라는 말은 아닙니다.
:::

## 확인 질문

:::check[$v$가 이미 $\lambda_1$에 속하는 고유벡터이면 어떻게 되는가?]
$z = 0$이므로 (1), (2)의 오른쪽이 $0$입니다. $x_k = s^kv/\lVert v \rVert$이고 모든 $k$에서 $\rho_A(x_k) = \lambda_1$입니다. $1 \times 1$ 행렬 $(\lambda_1)$, $\lambda_1 \ne 0$에서는 늘 이렇게 됩니다.
:::

:::check[역반복에서 $\mu$를 $\lambda_*$에 가깝게 잡으면 $q$는 어떻게 되는가?]
다른 고윳값이 있으면 $q = |\lambda_* - \mu|/|\lambda - \mu|$의 분자가 작아지므로 $q$도 $0$에 가까워집니다. 예를 들어 고윳값이 $1$, $3$이고 $\mu = 1.1$이면 $\lambda_* = 1$이고 $q = 0.1/1.9 = 1/19$입니다. $\mu = \lambda_*$이면 $A - \mu I_n$이 가역이 아니어서 이 방법을 쓸 수 없습니다.
:::
