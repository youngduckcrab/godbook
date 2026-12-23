---
title: 스펙트럼 반지름
title_en: Spectral Radius
aliases: [스펙트럼 반지름, 행렬의 스펙트럼 반지름, spectral radius]
kind: definition
field: linear-algebra
msc: ["15A18", "65F15"]
level: undergrad
summary: 정사각행렬의 고윳값의 절댓값 가운데 가장 큰 수를 스펙트럼 반지름이라 한다. 실행렬에서도 복소수인 고윳값까지 모두 센다. 닮음과 전치에서 변하지 않고, 행렬을 거듭제곱하면 같은 거듭제곱이 되며, 어떤 유도 노름보다도 크지 않다. 대칭행렬에서는 스펙트럼 노름과 같고, 0 인 것은 정확히 행렬이 멱영일 때이다.
requires: [mathematical-induction, order-properties-of-reals, power-of-a-real-number, square-root-exists, maximum-of-finite-set, matrix, transpose, power-of-linear-map, eigenvalue-and-eigenvector, self-adjoint-map, positive-definite-matrix, rayleigh-quotient, largest-singular-value, spectral-theorem, complex-field, modulus-of-complex-number, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, eigenvalue-over-a-field, characteristic-polynomial-over-a-field, complex-matrices-have-eigenvalues, eigenvalues-of-complexified-real-matrix, unitary-matrix, conjugate-transpose, complex-schur-triangularization, polynomial-of-linear-map-over-a-field, normed-space, norms-on-finite-dimensional-spaces, spectrum-of-an-operator, induced-matrix-norm]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Norm and Convergence of Matrices, solve_equ_B.tex:194–222"
    checked: original
    note: "정의는 203–210 줄이고 A 의 성분이 실수인지 복소수인지는 그 자리에서 밝히지 않는다. (2)의 첫 부등식은 218–222 줄의 비고에 있다. 194–201 줄은 (4)의 (iii)에 해당하는 등식을 복소 행렬과 켤레전치로 적고 응용선형대수에서 증명한다고만 한다."
  - ref: vaes-numerical-analysis
    loc: "Diagonalization and spectral theorem, notes/mainmatter/matrices.typ:530–555 (정의와 유클리드 노름); Exercises, notes/mainmatter/linear_equations/linear_exercises.typ:158–170; Exercises, notes/mainmatter/eigenproblems.typ:923–924"
    checked: original
    note: "530–531 줄에서 절댓값이 가장 큰 고윳값으로 정의한다. 534–555 줄의 명제가 (4)의 (iii)을 복소 행렬과 켤레전치로 진술하고 스펙트럼 정리로 증명한다. 연습문제 158–160 줄은 스펙트럼 반지름이 노름인지 묻는 것으로 반례 '스펙트럼 반지름만으로는 영행렬을 알아보지 못한다'와 같은 물음이고, 162–165 줄은 대각행렬에서 세 유도 노름이 스펙트럼 반지름과 같다는 것, 167–170 줄은 (2)의 부등식이다. eigenproblems.typ 923–924 줄은 행렬과 그 전치행렬의 고윳값이 같다는 것으로, (1)의 (i)의 뒷부분에 쓰는 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. 행렬, 성분, 위삼각행렬과 아래삼각행렬, 실행렬 $A$를 복소수로 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 전치행렬 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것, 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것, 거듭제곱 $A^k$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이고, $|\cdot|$는 [[modulus-of-complex-number|복소수의 절댓값]]이다.

**스펙트럼 반지름.** $A \in M_{n \times n}(\mathbb{C})$라 하자. [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (3)에 의해 $A$의 고윳값 전체의 집합은 공집합이 아닌 유한집합이다. 그 원소의 절댓값 가운데 [[maximum-of-finite-set|가장 큰 수]]
$$
\begin{aligned}
&\operatorname{spr}(A) \\
&\quad = \max\{|\lambda| : \lambda \text{는 } A \text{의 고윳값}\}
\end{aligned}
$$
를 $A$의 **스펙트럼 반지름**(spectral radius)이라 한다. $A$가 $n \times n$ 실행렬이면 $\operatorname{spr}(A) = \operatorname{spr}(\iota(A))$로 정한다. 곧 실행렬에서는 실수인 고윳값만이 아니라 $\iota(A)$의 고윳값을 모두 본다.

다음이 성립한다.

1. (기본 성질) $A$는 $n \times n$ 복소 행렬이거나 $n \times n$ 실행렬이고, $c$는 각각 복소수이거나 실수이며, $Q$는 같은 종류의 가역인 $n \times n$ 행렬이다.
   - (i) $\operatorname{spr}(Q^{-1}AQ) = \operatorname{spr}(A)$이고 $\operatorname{spr}(A^T) = \operatorname{spr}(A)$이다.
   - (ii) $\operatorname{spr}(cA) = |c| \operatorname{spr}(A)$이다.
   - (iii) $0$ 이상인 모든 정수 $k$에서 $\operatorname{spr}(A^k) = \operatorname{spr}(A)^k$이다.
2. (노름과의 비교) $A$가 복소 행렬이고 $N$이 $\mathbb{C}^n$ 위의 [[normed-space|노름]]이면 $\operatorname{spr}(A) \le \lVert A \rVert_N$이다. $\lVert A \rVert_N$은 [[induced-matrix-norm|유도 행렬 노름]]이다. 특히 $A$가 복소 행렬이든 실행렬이든 $\operatorname{spr}(A)$는 최대 행 합 $\lVert A \rVert_{\mathrm{row}}$ 이하이고 최대 열 합 $\lVert A \rVert_{\mathrm{col}}$ 이하이다.
3. (삼각행렬) $A$가 위삼각행렬이거나 아래삼각행렬이면 $\operatorname{spr}(A)$는 $|a_{1,1}|, \dots, |a_{n,n}|$ 가운데 가장 큰 수이다.
4. (실행렬) $A$가 $n \times n$ 실행렬이라 하자. $\gamma_A$는 $A$의 스펙트럼 노름, 곧 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 수이다.
   - (i) 실수 $\mu$가 $A$의 고윳값이면 $|\mu| \le \operatorname{spr}(A)$이다.
   - (ii) $A$가 [[self-adjoint-map|대칭행렬]]이면 $\iota(A)$의 고윳값은 모두 $A$의 고윳값 $\mu$를 옮긴 $\iota(\mu)$이다. 따라서 $\operatorname{spr}(A)$는 $A$의 고윳값의 절댓값 가운데 가장 큰 수이고 $\operatorname{spr}(A) = \gamma_A$이다.
   - (iii) $A$가 대칭이 아니어도 $\operatorname{spr}(A^T A) = \gamma_A^2$이다.
5. ($0$인 경우) $A$가 복소 행렬이거나 실행렬일 때, $\operatorname{spr}(A) = 0$인 것은 정확히 $A^n = O$일 때이다. 또 $A^k = O$인 자연수 $k$가 있으면 $\operatorname{spr}(A) = 0$이다.
6. (작용소의 스펙트럼) $A$가 복소 행렬이고 $N$이 $\mathbb{C}^n$ 위의 노름이면, 노름공간 $(\mathbb{C}^n, N)$ 위의 유계 작용소 $T_A$의 [[spectrum-of-an-operator|스펙트럼]] $\operatorname{Sp}(T_A)$는 $A$의 고윳값 전체의 집합이고, $\operatorname{spr}(A)$는 그 원소의 절댓값의 최댓값이다. $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.
:::

:::english
Let $n$ be a natural number. Matrices, entries, upper and lower triangular matrices and the matrix $\iota(A)$ obtained by passing a real matrix $A$ to the complex numbers are as in the entry on matrices over a ring, the transpose $A^T$ is as in the entry on products and transposes of matrices over a ring, invertibility is as in the entry on invertible matrices over a field, eigenvalues are as in the entry on eigenvalues over a field, powers $A^k$ are as in the entry on substituting linear maps into polynomials over a field, and $|\cdot|$ is the modulus of a complex number.

**Spectral radius.** Let $A \in M_{n \times n}(\mathbb{C})$. By (3) of the entry on eigenvalues of complex matrices, the set of eigenvalues of $A$ is a nonempty finite set. The largest of the moduli of its elements,
$$
\begin{aligned}
&\operatorname{spr}(A) \\
&\quad = \max\{|\lambda| : \\
&\qquad \lambda \text{ is an eigenvalue of } A\},
\end{aligned}
$$
is called the **spectral radius** of $A$. If $A$ is a real $n \times n$ matrix, we put $\operatorname{spr}(A) = \operatorname{spr}(\iota(A))$. That is, for a real matrix we look at all eigenvalues of $\iota(A)$, not only at the real eigenvalues.

The following hold.

1. (Basic properties) Let $A$ be a complex $n \times n$ matrix or a real $n \times n$ matrix, let $c$ be a complex number or a real number respectively, and let $Q$ be an invertible $n \times n$ matrix of the same kind.
   - (i) $\operatorname{spr}(Q^{-1}AQ) = \operatorname{spr}(A)$ and $\operatorname{spr}(A^T) = \operatorname{spr}(A)$.
   - (ii) $\operatorname{spr}(cA) = |c| \operatorname{spr}(A)$.
   - (iii) $\operatorname{spr}(A^k) = \operatorname{spr}(A)^k$ for every integer $k \ge 0$.
2. (Comparison with norms) If $A$ is a complex matrix and $N$ is a norm on $\mathbb{C}^n$, then $\operatorname{spr}(A) \le \lVert A \rVert_N$, where $\lVert A \rVert_N$ is the induced matrix norm. In particular, whether $A$ is complex or real, $\operatorname{spr}(A)$ is at most the maximum row sum $\lVert A \rVert_{\mathrm{row}}$ and at most the maximum column sum $\lVert A \rVert_{\mathrm{col}}$.
3. (Triangular matrices) If $A$ is upper triangular or lower triangular, then $\operatorname{spr}(A)$ is the largest of $|a_{1,1}|, \dots, |a_{n,n}|$.
4. (Real matrices) Let $A$ be a real $n \times n$ matrix. Here $\gamma_A$ is the spectral norm of $A$, that is, the number of the entry on the largest singular value.
   - (i) If a real number $\mu$ is an eigenvalue of $A$, then $|\mu| \le \operatorname{spr}(A)$.
   - (ii) If $A$ is symmetric, then every eigenvalue of $\iota(A)$ is of the form $\iota(\mu)$ for an eigenvalue $\mu$ of $A$. Hence $\operatorname{spr}(A)$ is the largest absolute value of an eigenvalue of $A$, and $\operatorname{spr}(A) = \gamma_A$.
   - (iii) Even if $A$ is not symmetric, $\operatorname{spr}(A^T A) = \gamma_A^2$.
5. (The case $0$) For a complex or real matrix $A$, we have $\operatorname{spr}(A) = 0$ exactly when $A^n = O$. Moreover, if $A^k = O$ for some natural number $k$, then $\operatorname{spr}(A) = 0$.
6. (Spectrum of an operator) If $A$ is a complex matrix and $N$ is a norm on $\mathbb{C}^n$, then the spectrum $\operatorname{Sp}(T_A)$ of the bounded operator $T_A$ on the normed space $(\mathbb{C}^n, N)$ is the set of eigenvalues of $A$, and $\operatorname{spr}(A)$ is the maximum of the moduli of its elements. The map $T_A$ is as in the entry on matrices and linear maps over a field.
:::

## 직관

행렬을 한 번 곱할 때 벡터가 얼마나 늘어나는지는 노름으로 잽니다. 그런데 같은 행렬을 되풀이해 곱하면 결국 고유벡터 방향의 움직임이 드러나고, 고윳값 $\lambda$에 속하는 고유벡터는 $k$번 곱했을 때 $|\lambda|^k$배가 됩니다. 스펙트럼 반지름은 이 배율 가운데 가장 큰 것을 적어 둔 수입니다. 복소평면에서 고윳값을 모두 담는, 원점이 중심인 가장 작은 닫힌 원판의 반지름이라고 보아도 됩니다($\operatorname{spr}(A) = 0$이면 원판은 한 점입니다).

이름이 비슷한 스펙트럼 노름 $\gamma_A$와는 다른 수입니다. $\gamma_A$는 한 번 곱할 때의 배율의 최댓값이고 $\operatorname{spr}(A)$는 고윳값만 봅니다. 대칭행렬에서는 서로 직교하는 고유벡터로 기저를 만들 수 있어서 두 수가 같아집니다.

실행렬에서 실수인 고윳값만 보면 안 되는 까닭은 회전에 있습니다. 평면을 돌리는 행렬은 실수인 고윳값이 없을 수 있지만, 되풀이해 곱해도 벡터는 줄어들지 않습니다. 복소수인 고윳값까지 세어야 이 움직임이 수에 나타납니다.

## 증명

:::idea
복소 행렬은 유니터리 행렬로 닮은 위삼각행렬로 바꿀 수 있고, 위삼각행렬의 고윳값은 대각성분이다. 거듭제곱하면 대각성분이 거듭제곱되므로 (1)의 (iii)과 (5)가 나온다. 실행렬에 대한 것은 $\iota$로 옮겨서 읽는다.
:::

:::hint
위삼각행렬 $U$의 대각성분이 모두 $0$이면 $U^m$에서 $0$이 아닐 수 있는 성분은 어디에 있을까요?
:::

:::proof
$\iota$는 $1$을 $1$로 보내는 단사 환 준동형이므로 $\iota(AB) = \iota(A)\iota(B)$, $\iota(cA) = \iota(c)\iota(A)$, $\iota(A^T) = \iota(A)^T$이고 $\iota(I_n) = I_n$이며(환 위의 행렬의 (6), (8), 환 위의 행렬의 곱과 전치의 (6)), $k$에 대한 [[mathematical-induction|귀납]]으로 $\iota(A^k) = \iota(A)^k$이다. $Q$가 가역인 실행렬이면 $\iota(Q)$는 가역이고 $\iota(Q)^{-1} = \iota(Q^{-1})$이다(체 위의 가역행렬의 (6)). 또 $|\iota(c)| = |c|$이고, $A^k = O$인 것은 정확히 $\iota(A)^k = O$일 때이다. 따라서 (1), (3), (5)는 복소 행렬에 대해서만 보이면 된다.

**위삼각행렬의 거듭제곱.** $U$, $W$가 $n \times n$ 위삼각행렬이면 $UW$도 위삼각행렬이고 그 $(j, j)$ 성분은 $u_{j,j}w_{j,j}$이다. 실제로 $(UW)_{j,k} = \sum_{l=1}^{n} u_{j,l}w_{l,k}$에서 $0$이 아닐 수 있는 항은 $j \le l \le k$인 것뿐이므로, $j > k$이면 합이 $0$이고 $j = k$이면 $l = j$인 항만 남는다. $I_n$은 위삼각행렬이므로 귀납에 의해 $U^k$는 위삼각행렬이고 그 $(j, j)$ 성분은 $u_{j,j}^k$이다($k = 0$이면 $1$).

**(1).** (i) 닮은 두 행렬의 고윳값은 같다(체 위의 고윳값과 대각화의 (7)). 또 $\lambda$가 $A$의 고윳값인 것은 정확히 $A - \lambda I_n$이 가역이 아닐 때이고(같은 항목의 (2)), $(A - \lambda I_n)^T = A^T - \lambda I_n$이며 행렬이 가역인 것과 그 전치가 가역인 것은 같은 말이므로(체 위의 가역행렬의 (5)의 (iv)), $A$와 $A^T$의 고윳값은 같다.

[[complex-schur-triangularization|슈어 삼각화]]의 (2)에 의해 $A = QUQ^*$인 유니터리 행렬 $Q$와 위삼각행렬 $U$가 있고, [[unitary-matrix|유니터리 행렬]]의 (2)에 의해 $Q^* = Q^{-1}$이다. (i)과 (3)에 의해 $\operatorname{spr}(A) = \operatorname{spr}(U) = \max_j |u_{j,j}|$이다. (3)은 (i)만 써서 아래에서 증명한다.

(ii) $cA = Q(cU)Q^{-1}$이고 $cU$는 대각성분이 $cu_{j,j}$인 위삼각행렬이다. $|cu_{j,j}| = |c||u_{j,j}|$이고 $|c| \ge 0$이므로 그 최댓값은 $|c| \max_j |u_{j,j}|$이다.

(iii) 체 위의 선형사상에 다항식 대입의 (8)의 (iii)에 의해 $A^k = QU^kQ^{-1}$이다. $U^k$의 대각성분은 $u_{j,j}^k$이고 $|u_{j,j}^k| = |u_{j,j}|^k$이다. $0$ 이상인 수에서 $k$제곱은 순서를 지키므로([[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)) 그 최댓값은 $(\max_j |u_{j,j}|)^k$이다. $k = 0$이면 두 쪽이 모두 $1$이다.

**(3).** $A$가 위삼각행렬이면 [[characteristic-polynomial-over-a-field|체 위의 특성다항식과 대수적 중복도]]의 (4)에 의해 $A$의 고윳값은 정확히 $a_{1,1}, \dots, a_{n,n}$이다. $A$가 아래삼각행렬이면 $A^T$는 대각성분이 같은 위삼각행렬이고, (1)의 (i)에 의해 $\operatorname{spr}(A) = \operatorname{spr}(A^T)$이다.

**(2).** 유도 행렬 노름의 (1)의 (v)에 의해 $A$의 모든 고윳값 $\lambda$에서 $|\lambda| \le \lVert A \rVert_N$이다. 같은 항목의 (3)에 의해 $\lVert A \rVert_{\mathrm{row}}$와 $\lVert A \rVert_{\mathrm{col}}$은 $\mathbb{C}^n$ 위의 노름이 유도하는 것이다. $A$가 실행렬이면 같은 항목의 (8)의 첫 문장에 의해 $\lVert \iota(A) \rVert_{\mathrm{row}} = \lVert A \rVert_{\mathrm{row}}$이고 열 합도 그렇다.

**(4).** (i) [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (3)에 의해 $\iota(\mu)$는 $\iota(A)$의 고윳값이고 $|\iota(\mu)| = |\mu|$이다.

(ii) [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 직교행렬 $Q$와 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이 있어 $A = QDQ^T = QDQ^{-1}$이고 $\lambda_1, \dots, \lambda_n$은 $A$의 고윳값이다. $\iota(A) = \iota(Q)\iota(D)\iota(Q)^{-1}$이므로 $\iota(A)$의 고윳값은 대각행렬 $\iota(D)$의 고윳값, 곧 $\iota(\lambda_1), \dots, \iota(\lambda_n)$이다(체 위의 고윳값과 대각화의 (7), (8)). 이것과 (i)에 의해 $\operatorname{spr}(A)$는 $A$의 고윳값의 절댓값의 최댓값이고, 유도 행렬 노름의 (2)에 의해 그 수는 $\gamma_A$이다.

(iii) [[positive-definite-matrix|양의 정부호 행렬]]의 (9)와 (3)의 (ii)에 의해 $A^T A$는 대칭행렬이고 고윳값이 모두 $0$ 이상이다. (ii)에 의해 $\operatorname{spr}(A^T A)$는 $A^T A$의 가장 큰 고윳값이고, 가장 큰 특잇값과 행렬의 크기의 (1)에 의해 그것은 $\gamma_A^2$이다.

**(5).** $A^k = O$이고 $k \ge 1$이면 (1)의 (iii)에 의해 $\operatorname{spr}(A)^k = \operatorname{spr}(O) = 0$이므로 $\operatorname{spr}(A) = 0$이다. 거꾸로 $\operatorname{spr}(A) = 0$이고 위와 같이 $A = QUQ^{-1}$이라 하자. $U$의 대각성분은 모두 $0$이다. 모든 자연수 $m$에서, $k < j + m$이면 $(U^m)_{j,k} = 0$임을 귀납으로 보인다. $m = 1$이면 $U$가 위삼각행렬이고 대각성분이 $0$이라는 것이다. $m$에서 성립하고 $k < j + m + 1$이라 하자. $(U^{m+1})_{j,k} = \sum_{l=1}^{n} (U^m)_{j,l}u_{l,k}$에서 $0$이 아닌 항이 있으려면 $l \ge j + m$이고 $k \ge l + 1$이어야 하므로 $k \ge j + m + 1$이 되어 모순이다. $m = n$이면 모든 $j, k \in \{1, \dots, n\}$에서 $k \le n < j + n$이므로 $U^n = O$이고 $A^n = QU^nQ^{-1} = O$이다.

**(6).** [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 $T_A$는 유계 작용소이고, 작용소의 스펙트럼의 (1)에 의해 유한차원에서 $\operatorname{Sp}(T_A)$는 $T_A$의 고윳값 전체, 곧 $A$의 고윳값 전체의 집합이다.
:::

## 예시와 반례

:::example[세 수를 나란히 셈하기]
$A = \begin{pmatrix} 2 & 3 \\ 1 & 0 \end{pmatrix}$이면 $\det(A - XI_2) = X^2 - 2X - 3 = (X - 3)(X + 1)$이므로 고윳값은 $3$과 $-1$이고 $\operatorname{spr}(A) = 3$입니다. $A^T A = \begin{pmatrix} 5 & 6 \\ 6 & 9 \end{pmatrix}$의 고윳값은 $7 \pm 2\sqrt{10}$이므로 $\gamma_A = \sqrt{7 + 2\sqrt{10}} = \sqrt{2} + \sqrt{5}$이고 이것은 약 $3.65$입니다. $\lVert A \rVert_{\mathrm{row}} = 5$이고 $\lVert A \rVert_{\mathrm{col}} = 3$입니다. 이 행렬에서는 (2)의 두 부등식 가운데 열 합의 것이 등식입니다.
:::

:::counterexample[실고윳값이 없는 회전]
$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$의 특성다항식은 $X^2 + 1$이므로 $J$는 실수인 고윳값을 갖지 않습니다. $\iota(J)$의 고윳값은 $i$와 $-i$이고 $\operatorname{spr}(J) = 1$입니다. $\operatorname{diag}(1/2, 0)$과 $J$를 대각선에 놓은 $4 \times 4$ 행렬이라면 실수인 고윳값은 $1/2$과 $0$이지만 스펙트럼 반지름은 $1$입니다. 실수인 고윳값의 절댓값만 보면 더 작은 수를 얻습니다.
:::

:::counterexample[스펙트럼 반지름만으로는 영행렬을 알아보지 못한다]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$은 영행렬이 아니지만 (3)에 의해 $\operatorname{spr}(A) = 0$입니다. 그래서 $n \ge 2$일 때 $\operatorname{spr}$는 행렬의 공간 위의 노름이 아닙니다. 삼각부등식도 어긋납니다. 위의 $A$에서 $\operatorname{spr}(A) + \operatorname{spr}(A^T) = 0$인데 $A + A^T = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$의 스펙트럼 반지름은 $1$입니다.
:::

## 확인 질문

:::check[$1 \times 1$ 행렬 $\begin{pmatrix} a \end{pmatrix}$에서 스펙트럼 반지름, 스펙트럼 노름, 최대 행 합은 각각 얼마인가?]
$a$가 실수이면 셋 다 $|a|$입니다. 고윳값은 $a$ 하나이고, $1 \times 1$ 행렬은 대칭이므로 (4)의 (ii)에 의해 $\gamma_A = \operatorname{spr}(A) = |a|$입니다.
:::

:::check[$A$와 $B$가 위삼각행렬이면 $\operatorname{spr}(AB) \le \operatorname{spr}(A)\operatorname{spr}(B)$인가? 아무 행렬에서도 그런가?]
위삼각행렬에서는 그렇습니다. $AB$는 대각성분이 $a_{j,j}b_{j,j}$인 위삼각행렬이므로 (3)에서 나옵니다. 아무 행렬에서는 그렇지 않습니다. $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이고 $B = A^T$이면 $AB = \operatorname{diag}(1, 0)$이어서 왼쪽은 $1$, 오른쪽은 $0$입니다.
:::
