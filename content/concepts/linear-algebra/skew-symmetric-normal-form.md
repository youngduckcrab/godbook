---
title: 반대칭행렬의 표준꼴
title_en: Normal Form of a Skew-Symmetric Matrix
aliases: [심플렉틱 기저, 교대형식의 표준꼴, 반대칭행렬의 직교 표준꼴, normal form of a skew-symmetric matrix, symplectic basis, canonical basis of an alternating form]
kind: theorem
field: linear-algebra
msc: ["15A21", "15B57", "15A63"]
level: undergrad
summary: 실반대칭행렬마다 정규직교 기저가 있어 그 행렬이 두 벡터씩 짝지은 평면에서 직각 회전의 상수배로, 나머지 방향에서 0 으로 작용함을 증명한다. 따라서 가역인 반대칭행렬의 크기는 짝수이고, 비퇴화인 2-교대형식에는 심플렉틱 기저가 있다.
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, mathematical-induction, real-function-space, standard-basis, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, invertible-matrix, inverse-matrix-properties, one-sided-inverse-of-square-matrix, diagonalizable, determinant, determinant-of-product, determinant-of-transpose, block-triangular-determinant, linear-map, matrix-in-bases, kernel-and-range, rank-of-a-matrix, linear-independence, linear-combination-and-span, basis, dimension, dimension-of-subspace, inner-product-space, norm-in-inner-product-space, standard-inner-product, orthonormal-list, orthonormal-basis, orthonormal-basis-exists, orthogonal-complement, orthogonal-matrix, self-adjoint-map, ordered-eigenvalues, change-of-basis-and-similarity, characteristic-polynomial, eigenvalue-iff-root, complex-field, complex-roots-of-characteristic-polynomial, alternating-form, skew-symmetric-linear-system, cross-product, rotation-about-an-axis, symplectic-matrix]
proof: full
sources:
  - ref: cannas-symplectic-geometry
    loc: "1.1절 Symplectic Linear Algebra 와 각주 3, p.5; 3.1절, Proposition 3.1 의 증명, pp.29–30"
    checked: original
    note: "출처는 반대칭 쌍선형 형식에 표준 기저가 있음을, Ω(e₁, f₁) = 1 인 두 벡터를 고르고 그 둘이 생성하는 평면의 나머지로 넘어가는 그람–슈미트 꼴의 절차로 보인다. 기저가 정규직교일 필요는 없다. 이 항목은 표준내적을 함께 써서 정규직교 기저를 먼저 얻고((1)), 길이를 바꾸어 심플렉틱 기저를 얻는다((5)). 출처의 Proposition 3.1 의 증명은 내적으로 형식을 반대칭사상 A 로 바꾸고 대칭인 AAᵗ 를 대각화하는데, 이 항목의 증명이 제곱에서 시작하는 것과 같은 발상이다."
  - ref: nicacio-williamson-theorem
    loc: "II절의 Outline of the Proof, p.4; 보충 자료 SM1절, 식 (SM-13), (SM-14), (SM-17), Supplementary Material-1–2"
    checked: original
    note: "출처의 Outline of the Proof 는 (4)의 표준꼴을 다른 문헌의 따름정리로 인용한다. 보충 자료는 반대칭행렬의 제곱이 대칭행렬이고 그 고윳값이 −μ² 꼴로 둘씩 짝을 이룬다는 것을 쓴다. 이 항목의 증명도 제곱의 고유벡터에서 시작하며, 짝이 되는 벡터를 식으로 적고 차원에 대한 귀납법으로 마친다. p.4 는 가역인 경우의 고윳값이 ±iω_j 라는 것도 적는다((3))."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$m$은 자연수이고 $A$는 $m \times m$ 실[[skew-symmetric-linear-system|반대칭행렬]], 곧 $A^T = -A$인 [[matrix|행렬]]이다. $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]을 주고, 정규직교 기저는 [[orthonormal-basis|정규직교 기저]]의 것이다. $n \times n$ 행렬 넷으로 쓴 블록은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 것이다.

1. (정규직교 기저) $2r \le m$인 정수 $r \ge 0$과 실수 $0 < d_1 \le \cdots \le d_r$과 $\mathbb{R}^m$의 정규직교 기저 $u_1, \dots, u_r, v_1, \dots, v_r, z_1, \dots, z_{m-2r}$이 있어
   $$
   \begin{aligned}
   Au_j &= -d_j v_j, \\
   Av_j &= d_j u_j, \\
   Az_i &= 0
   \end{aligned}
   $$
   이다. $r = 0$이면 $u$, $v$는 빈 열이고 $m = 2r$이면 $z$는 빈 열이다.
2. (수의 유일성) (1)의 $r$과 $d_1, \dots, d_r$은 $A$만으로 정해진다. $2r$은 $A$의 [[rank-of-a-matrix|계수]]이고, 실수 $d > 0$에 대하여 $d_j = d$인 $j$의 개수는 $\{x \in \mathbb{R}^m : AAx = -d^2 x\}$의 차원의 절반이다.
3. (특성다항식) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\det(A - xI_m) \\
   &\ = (-x)^{m - 2r}(x^2 + d_1^2) \\
   &\qquad \cdots (x^2 + d_r^2)
   \end{aligned}
   $$
   이다($(-x)^0 = 1$로 읽는다). 따라서 $A$의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]은 $d_1 i, -d_1 i, \dots, d_r i, -d_r i$이고, $m > 2r$이면 여기에 $0$이 더해진다.
4. (가역인 경우) $m$이 홀수이면 $\det A = 0$이고 $A$는 가역이 아니다. $A$가 가역이면 $m = 2n$인 자연수 $n$이 있고 (1)에서 $r = n$이며, $D = \operatorname{diag}(d_1, \dots, d_n)$이라 하면
   $$
   Q^T A Q = \begin{pmatrix} O & D \\ -D & O \end{pmatrix}
   $$
   인 $2n \times 2n$ [[orthogonal-matrix|직교행렬]] $Q$가 있다.
5. (심플렉틱 기저) $\omega$가 $\mathbb{R}^m$ 위의 [[alternating-form|2-교대형식]]이고 **비퇴화**(nondegenerate)라고, 곧 모든 $w$에서 $\omega(v, w) = 0$인 $v \in \mathbb{R}^m$은 $v = 0$뿐이라고 하자. 그러면 $m = 2n$인 자연수 $n$이 있고, 모든 $j, k \in \{1, \dots, n\}$에서
   $$
   \begin{aligned}
   &\omega(a_j, a_k) = \omega(b_j, b_k) = 0, \\
   &\omega(a_j, b_k) = \begin{cases} 1 & (j = k) \\ 0 & (j \ne k) \end{cases}
   \end{aligned}
   $$
   인 $\mathbb{R}^m$의 [[basis|기저]] $a_1, \dots, a_n, b_1, \dots, b_n$이 있다. 이런 기저를 $\omega$의 **심플렉틱 기저**(symplectic basis)라 한다. 특히 $A$가 가역인 $2n \times 2n$ 반대칭행렬이면 $P^T A P = \mathbb{J}_n$인 가역행렬 $P$가 있다. $\mathbb{J}_n$은 [[symplectic-matrix|심플렉틱 행렬]]의 것이다.
:::

:::english
Let $A$ be a real skew-symmetric $m \times m$ matrix and give $\mathbb{R}^m$ the standard inner product. (1) There are an integer $r \ge 0$ with $2r \le m$, real numbers $0 < d_1 \le \cdots \le d_r$, and an orthonormal basis $u_1, \dots, u_r, v_1, \dots, v_r, z_1, \dots, z_{m-2r}$ of $\mathbb{R}^m$ with $Au_j = -d_jv_j$, $Av_j = d_ju_j$ and $Az_i = 0$; some of these lists may be empty. (2) The numbers $r$ and $d_1, \dots, d_r$ are determined by $A$: $2r$ is the rank of $A$, and for $d > 0$ the number of $j$ with $d_j = d$ is half the dimension of $\{x : AAx = -d^2x\}$. (3) $\det(A - xI_m) = (-x)^{m-2r}(x^2 + d_1^2)\cdots(x^2 + d_r^2)$ for all real $x$, where $(-x)^0$ is read as $1$. Hence the complex roots of the characteristic polynomial are $\pm d_1i, \dots, \pm d_ri$, together with $0$ if $m > 2r$. (4) If $m$ is odd, then $\det A = 0$ and $A$ is not invertible. If $A$ is invertible, then $m = 2n$, $r = n$, and there is an orthogonal matrix $Q$ for which $Q^TAQ$ has the block form displayed above with $D = \operatorname{diag}(d_1, \dots, d_n)$. (5) Let $\omega$ be an alternating $2$-form on $\mathbb{R}^m$ which is **nondegenerate**, that is, $v = 0$ is the only vector with $\omega(v, w) = 0$ for all $w$. Then $m = 2n$ for some natural number $n$, and there is a basis $a_1, \dots, a_n, b_1, \dots, b_n$ with $\omega(a_j, a_k) = \omega(b_j, b_k) = 0$, $\omega(a_j, b_j) = 1$, and $\omega(a_j, b_k) = 0$ for $j \ne k$; it is called a **symplectic basis**. In particular, if $A$ is an invertible skew-symmetric $2n \times 2n$ matrix, then $P^TAP = \mathbb{J}_n$ for some invertible $P$.
:::

## 직관

대칭행렬은 서로 직교하는 방향마다 늘이거나 줄이는 일을 합니다. 반대칭행렬은 다릅니다. $\langle Ax, x \rangle = 0$이므로 $Ax$는 늘 $x$와 직교하고, 어떤 방향도 그 방향으로 늘일 수 없습니다. 대신 서로 직교하는 평면을 하나씩 잡아, 그 평면 안에서 직각으로 돌린 다음 $d_j$배를 합니다. 그런 평면이 $r$개 있고 나머지 방향은 $0$으로 보냅니다.

방향이 둘씩 짝을 이루므로 $0$으로 가는 방향이 없으려면 전체 차원이 짝수여야 합니다. 홀수 차원에서 반대칭행렬이 가역일 수 없는 까닭입니다.

(1)의 기저는 길이와 각을 보존하는 직교행렬로 얻은 것이라 수 $d_j$가 남습니다. 길이를 바꾸어도 좋다면 $d_j$를 모두 $1$로 맞출 수 있습니다. 그것이 (5)입니다. 그래서 비퇴화인 2-교대형식은 기저를 잘 잡으면 모두 $\omega_0$과 같은 모양입니다.

## 증명

:::idea
$AA$는 대칭행렬이고 $-\langle AAx, x \rangle = \lVert Ax \rVert^2 \ge 0$이다. $-AA$의 고윳값 $d^2 > 0$에 속하는 단위 고유벡터 $v$를 잡고 $u = Av/d$로 두면 $u$와 $v$가 평면 하나를 이룬다. 이 평면의 직교 여공간도 $A$로 옮겨 자신에 포함되므로, 차원에 대한 귀납법을 쓴다.
:::

:::hint
$\lVert Av \rVert^2 = \langle Av, Av \rangle = -\langle AAv, v \rangle$이다.
:::

:::hint
(3)에서는 기저를 $u_1, v_1, u_2, v_2, \dots$의 순서로 놓고 $2 \times 2$ 블록을 하나씩 떼어 낸다.
:::

:::proof
**(1)** 내적공간에서 다음을 보인다. $E$가 [[dimension|유한차원]] [[inner-product-space|내적공간]]이고 $T : E \to E$가 모든 $x, y \in E$에서 $\langle Tx, y \rangle = -\langle x, Ty \rangle$인 선형사상이면, $m = \dim E$와 $T$에 대하여 (1)의 $r$, $d_j$와 기저가 있다. $E = \mathbb{R}^m$, $T = T_A$로 두면 $\langle Ax, y \rangle = \langle x, A^T y \rangle = -\langle x, Ay \rangle$이므로 (1)이 나온다.

$m$에 대한 강한 귀납법을 쓴다. $T$가 영사상이면($m = 0$인 때를 포함한다) $r = 0$으로 두고 [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)의 기저를 $z$로 잡는다. $T$가 영사상이 아니라 하자. $H = -T \circ T$는 $\langle Hx, y \rangle = \langle Tx, Ty \rangle = \langle x, Hy \rangle$이므로 자기수반이고, 특히 $\langle Hx, x \rangle = \lVert Tx \rVert^2$이다. $H$의 가장 큰 고윳값을 $\mu$라 하자. $Tx \ne 0$인 $x$가 있으므로 [[ordered-eigenvalues|크기순 고윳값]]의 (3)에 의해 $0 < \lVert Tx \rVert^2 \le \mu\lVert x \rVert^2$이고 $\mu > 0$이다. $d = \sqrt{\mu}$라 하고 $\mu$에 속하는 $H$의 단위 고유벡터 $v$를 잡아 $u = d^{-1}Tv$로 두면
$$
\begin{aligned}
Tv &= du, \\
Tu &= d^{-1}TTv = -d^{-1}\mu v \\
&= -dv, \\
\lVert u \rVert^2 &= \mu^{-1}\langle Hv, v \rangle = 1
\end{aligned}
$$
이다. 또 $\langle Tv, v \rangle = -\langle v, Tv \rangle$이므로 $\langle Tv, v \rangle = 0$이고 $\langle u, v \rangle = 0$이다. 따라서 $u, v$는 정규직교 열이다.

$F = \operatorname{span}(u, v)$라 하자. $y \in F$이면 $Ty \in F$이므로, $x \in F^\perp$이면 모든 $y \in F$에서 $\langle Tx, y \rangle = -\langle x, Ty \rangle = 0$이고 $Tx \in F^\perp$이다. [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $\dim F^\perp = m - 2$이고, $T$를 $F^\perp$로 제한한 사상은 같은 가정을 만족한다. 귀납 가정에 의해 $F^\perp$에 $r - 1$개의 수 $0 < d_1 \le \cdots \le d_{r-1}$과 정규직교 기저 $u_1, \dots, u_{r-1}, v_1, \dots, v_{r-1}, z_1, \dots$이 있다. $j \le r - 1$이면 $Hv_j = -T(d_j u_j) = d_j^2 v_j$이므로 $d_j^2$은 $H$의 고윳값이고 $d_j^2 \le \mu$, 곧 $d_j \le d$이다. $d_r = d$, $u_r = u$, $v_r = v$로 두면 $F$의 기저와 $F^\perp$의 기저를 합친 열은 길이가 $m$인 정규직교 열이므로 $E$의 정규직교 기저이고([[orthonormal-basis|정규직교 기저]]의 (1)), 모든 조건이 성립한다.

**(2)** (1)의 기저에서 $AAu_j = -d_j^2 u_j$, $AAv_j = -d_j^2 v_j$, $AAz_i = 0$이다. $x$를 이 기저로 쓰고 계수를 견주면, $AAx = -d^2 x$인 것은 정확히 $d_j \ne d$인 $u_j$, $v_j$와 모든 $z_i$의 계수가 $0$일 때이다. 따라서 이런 $x$의 집합은 $d_j = d$인 $u_j$, $v_j$들을 기저로 갖고, 차원은 그런 $j$의 개수의 두 배이다. $T_A$의 상은 $Au_j$, $Av_j$, $Az_i$가 생성하므로 $u_1, \dots, u_r, v_1, \dots, v_r$이 생성하는 부분공간이고 차원이 $2r$이다. 그러므로 $\operatorname{rank} A = 2r$이고, 모든 $d > 0$에 대하여 $d_j = d$인 $j$의 개수가 $A$만으로 정해지므로 크기순으로 늘어놓은 $d_1, \dots, d_r$도 정해진다.

**(3)** 열이 차례로 $u_1, v_1, \dots, u_r, v_r, z_1, \dots, z_{m-2r}$인 행렬 $Q_0$은 직교행렬이고, $Q_0^T A Q_0 - xI_m = Q_0^T(A - xI_m)Q_0$은 대각선을 따라 $2 \times 2$ 블록
$$
\begin{pmatrix} -x & d_j \\ -d_j & -x \end{pmatrix}
$$
$r$개와 $1 \times 1$ 블록 $(-x)$가 $m - 2r$개 놓이고 나머지 성분이 $0$인 행렬이다. $(j, k)$ 성분이 기저의 $j$번째 벡터와 $A$로 옮긴 $k$번째 벡터의 내적이기 때문이다. [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (4)를 되풀이해 쓰면 행렬식은 $(x^2 + d_1^2)\cdots(x^2 + d_r^2)(-x)^{m-2r}$이고, $\det Q_0^T \cdot \det Q_0 = 1$이므로 이것은 $\det(A - xI_m)$이다. 특성다항식의 계수로 만든 복소 다항함수도 같은 식 $(-z)^{m-2r}(z^2 + d_1^2)\cdots(z^2 + d_r^2)$이고, $z^2 + d_j^2 = (z - d_j i)(z + d_j i)$이므로 근은 진술의 것과 같다.

**(4)** [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)과 [[determinant-of-product|곱의 행렬식]]의 (4)에 의해 $\det A = \det A^T = \det(-A) = (-1)^m \det A$이다. $m$이 홀수이면 $\det A = 0$이고 $A$는 가역이 아니다. $A$가 가역이면 $Az = 0$인 $z$는 $0$뿐이므로 (1)에 $z_i$가 없고 $m = 2r$이다. $n = r$이라 하고 열이 차례로 $u_1, \dots, u_n, v_1, \dots, v_n$인 직교행렬을 $Q$라 하자. $Q^T A Q$의 성분은 $\langle u_j, Au_k \rangle = 0$, $\langle v_j, Av_k \rangle = 0$이고, $\langle u_j, Av_k \rangle = d_k\langle u_j, u_k \rangle$와 $\langle v_j, Au_k \rangle = -d_k\langle v_j, v_k \rangle$는 $j = k$일 때 $d_j$와 $-d_j$, 나머지에서 $0$이다. 이것이 진술의 블록이다.

**(5)** $(j, k)$ 성분이 $\omega(e_j, e_k)$인 $m \times m$ 행렬을 $A$라 하자. $\omega$가 자리마다 선형이므로 모든 $v, w$에서 $\omega(v, w) = \langle v, Aw \rangle$이고, 교대형식의 (3)에 의해 $\omega(e_k, e_j) = -\omega(e_j, e_k)$이므로 $A$는 반대칭행렬이다. $Av = 0$이면 모든 $w$에서 $\omega(w, v) = 0$이고 따라서 $\omega(v, w) = 0$이므로 $v = 0$이다. [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]에 의해 $A$는 가역이고, (4)에 의해 $m = 2n$이며 (1)의 기저는 $u_1, \dots, u_n, v_1, \dots, v_n$이다.
$$
\begin{aligned}
a_j &= \frac{1}{\sqrt{d_j}}\,u_j, \\
b_j &= \frac{1}{\sqrt{d_j}}\,v_j
\end{aligned}
$$
로 두면 $0$이 아닌 수를 곱한 것이므로 다시 기저이다. $\omega(u_j, v_k) = \langle u_j, Av_k \rangle = d_k\langle u_j, u_k \rangle$이므로 $\omega(a_j, b_j) = d_j/d_j = 1$이고 $j \ne k$이면 $\omega(a_j, b_k) = 0$이다. $\omega(u_j, u_k) = -d_k\langle u_j, v_k \rangle = 0$이고 $\omega(v_j, v_k) = d_k\langle v_j, u_k \rangle = 0$이므로 나머지 값은 $0$이다.

$A$가 가역인 $2n \times 2n$ 반대칭행렬이면 $\omega(v, w) = \langle v, Aw \rangle$는 2-교대형식이다. $\langle v, Av \rangle = \langle A^T v, v \rangle = -\langle v, Av \rangle$이므로 $\omega(v, v) = 0$이기 때문이다. 모든 $w$에서 $\omega(v, w) = -\langle Av, w \rangle = 0$이면 $Av = 0$이고 $v = 0$이므로 비퇴화이다. 열이 차례로 심플렉틱 기저 $a_1, \dots, a_n, b_1, \dots, b_n$인 행렬을 $P$라 하면 $P$는 가역이고, $P^T A P$의 성분은 두 열에서의 $\omega$의 값이므로 $P^T A P = \mathbb{J}_n$이다.
:::

## 예시와 반례

:::example[외적의 행렬]
$a \in \mathbb{R}^3$이고 $a \ne 0$이면 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 $K_a$는 $K_a x = a \times x$인 $3 \times 3$ 반대칭행렬입니다. $z_1 = a/\lVert a \rVert$라 하고, $z_1$과 직교하는 단위벡터 $v_1$을 잡아 $u_1 = z_1 \times v_1$로 두면
$$
\begin{aligned}
K_a v_1 &= \lVert a \rVert u_1, \\
K_a u_1 &= -\lVert a \rVert v_1, \\
K_a z_1 &= 0
\end{aligned}
$$
입니다. 곧 $r = 1$이고 $d_1 = \lVert a \rVert$입니다. $3$이 홀수이므로 $0$으로 가는 방향이 있어야 하고, 그 방향이 $a$입니다.
:::

:::example[표준꼴이 아닌 $4 \times 4$ 반대칭행렬]
$$
A = \begin{pmatrix} 0 & 0 & 0 & 2 \\ 0 & 0 & 1 & 0 \\ 0 & -1 & 0 & 0 \\ -2 & 0 & 0 & 0 \end{pmatrix}
$$
이라 합시다. $Ae_3 = e_2$, $Ae_2 = -e_3$이고 $Ae_4 = 2e_1$, $Ae_1 = -2e_4$이므로 $u_1 = e_2$, $v_1 = e_3$, $d_1 = 1$과 $u_2 = e_1$, $v_2 = e_4$, $d_2 = 2$로 두면 됩니다. $\det(A - xI_4) = (x^2 + 1)(x^2 + 4)$입니다. 심플렉틱 기저로는 $e_2, \tfrac{1}{\sqrt{2}}e_1, e_3, \tfrac{1}{\sqrt{2}}e_4$를 잡을 수 있습니다.
:::

:::counterexample[단위행렬에는 이런 꼴이 없다]
$A = I_2$이면 $\langle Ax, x \rangle = \lVert x \rVert^2$이므로 $x \ne 0$일 때 $Ax$가 $x$와 직교하지 않습니다. (1)의 식 $Av_1 = d_1 u_1$이 되는 정규직교 벡터 $u_1$, $v_1$은 없고, $A \ne O$이므로 $r = 0$일 수도 없습니다. 반대칭이라는 가정이 증명의 $\langle u, v \rangle = 0$에 쓰입니다.
:::

## 확인 질문

:::check[(1)의 기저는 하나뿐인가?]
아닙니다. $m = 2$이고 $A = \mathbb{J}_1$이면 $d_1 = 1$이고, 단위벡터 $v$를 아무렇게나 잡아 $u = Av$로 두어도 됩니다. 하나로 정해지는 것은 (2)의 수 $r$과 $d_j$입니다.
:::

:::check[(5)의 심플렉틱 기저에서는 왜 $d_j$가 보이지 않는가?]
기저의 벡터의 길이를 $1$로 고정하지 않기 때문입니다. $P$는 가역이기만 하면 되므로 $P^T A P$에서 $d_j$를 $1$로 맞출 수 있습니다. $P$를 직교행렬로 제한하면 (2)에 의해 $d_j$는 바뀌지 않습니다.
:::
