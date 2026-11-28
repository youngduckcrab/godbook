---
title: 조르당 분해의 응용 예
title_en: Examples of Applications of the Jordan Decomposition
aliases: [조르당 꼴로 행렬의 거듭제곱 구하기, 거듭제곱이 단위행렬인 행렬의 대각화, 조르당 분해의 계산, computing matrix powers with the Jordan form]
kind: proposition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 고윳값이 2 와 3 인 3 × 3 위삼각행렬 하나에서 조르당 기저와 조르당 분해를 구해 대각화 가능 부분이 그 행렬의 대각부분과 다르다는 것을 보이고, 모든 거듭제곱의 성분을 구한다. 또 특성다항식이 완전히 인수분해되는 정사각행렬은 어떤 거듭제곱이 단위행렬이면 대각화 가능이라는 것을 조르당 블록의 거듭제곱으로 보인다.
requires: [prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, binomial-coefficient, basis, standard-basis, eigenvalue-and-eigenvector, matrix, matrix-vector-product, matrix-product, matrix-product-properties, invertible-matrix, inverse-matrix-properties, change-of-basis-and-similarity, diagonalizable, determinant, characteristic-polynomial-of-triangular, eigenvalue-iff-root, split-characteristic-polynomial, power-of-linear-map, minimal-polynomial-and-depth, jordan-block, jordan-chain, jordan-normal-form, powers-of-jordan-blocks, jordan-chevalley-decomposition]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3절 Generalized eigenspaces 의 3.4 An important application, Corollary 3.9 뒤의 문단, p.265; 4장 2절 Diagonalization 의 2.2 Some motivations: functions of operators, p.107; 4장 연습문제 2.3, p.114; 9장 2절 2.2 Spectral Mapping Theorem 의 Theorem 2.1, p.257; 6장 1절 Upper triangular (Schur) representation of an operator 의 둘째 Remark, p.164"
    checked: original
    note: "출처 9장 p.265 는 Corollary 3.9 의 분해 A = D + N 으로 연산자의 함수를 계산할 수 있다고 적고, DN = ND 이므로 테일러 공식에 D 와 N 을 넣을 수 있으며 N 이 멱영이어서 처음 m 개의 항만 남는다고 적는다. 출처 4장 2.2절(p.107)은 기저 B 에서 행렬이 대각행렬인 연산자의 N제곱의 행렬이 diag{λ₁^N, …, λ_n^N} 이라고 적는다. (1)의 (iii)은 같은 목적으로 거듭제곱을 계산하되, 교환하는 두 사상의 이항 전개 대신 A = QMQ⁻¹ 과 powers-of-jordan-blocks 의 조르당 블록의 거듭제곱으로 계산한 것이다. 출처 4장 연습문제 2.3(p.114)은 대각화로 2 × 2 행렬의 A^{2004} 를 구하라고 하고, (1)의 (iii)은 닮음으로 거듭제곱을 옮긴다는 발상이 같으며 대각행렬 대신 조르당 행렬을 쓴다. 출처 9장 Theorem 2.1(스펙트럼 사상 정리, p.257)은 μ 가 p(A) 의 고윳값인 것은 정확히 A 의 어떤 고윳값 λ 에서 μ = p(λ) 일 때라고 진술한다. (2)의 결론 중 A 의 모든 고윳값 λ 에서 λ^k = 1 이라는 것과 확인 질문 '(2)에서 k = 2 이면 A 의 고윳값은 무엇일 수 있는가?'는 그 정리를 p(z) = z^k, p(A) = I_n 에 쓴 것과 같은 결론이다. 반례 '세제곱이 단위행렬이지만 대각화 가능이 아닌 2 × 2 행렬의 예'는 출처 6장 1절 둘째 Remark(p.164)가 α ≠ kπ 인 회전행렬은 고윳값이 복소수여서 실수 위삼각행렬과 닮지 않는다고 적는 것과 같은 발상(특성다항식에 실근이 없다)이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(응용 예의 조르당 꼴과 B³ = I 재계산, 경계 N = o·D = o, 정규직교 삼각화의 이름을 출처의 용어와 구별). 독립 검토 없음."
added: 2026-11-28
---

:::statement
조르당 사슬, 조르당 기저와 그 이어 붙인 열은 [[jordan-chain|조르당 사슬]]의 것이고, 조르당 블록 $J_p(\lambda)$와 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이며, 조르당 분해는 [[jordan-chevalley-decomposition|조르당 분해]]의 것이다. 거듭제곱 $A^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, 대각화 가능과 $\operatorname{diag}$는 [[diagonalizable|대각화 가능]], 특성다항식 $p_A$와 그 곱의 꼴은 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]], 완전히 인수분해된다는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다. $e_1, e_2, e_3$은 $\mathbb{R}^3$의 [[standard-basis|표준기저]]이고, $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것이다.

1. (고윳값이 $2$와 $3$인 $3 \times 3$ 행렬)
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 3 \end{pmatrix}, \\
   Q &= \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}
   \end{aligned}
   $$
   이라 하자.
   - (i) (조르당 기저) $p_A = -(t - 2)(t - 2)(t - 3)$이다. $e_1, e_2$는 $2$에 속하는 $T_A$의 조르당 사슬이고, 길이 $1$인 열 $(1, 1, 1)$은 $3$에 속하는 $T_A$의 조르당 사슬이며, 이 두 사슬의 모임은 이어 붙인 열이 $e_1, e_2, (1, 1, 1)$, 곧 $Q$의 열인 $T_A$의 조르당 기저이다. $Q$는 가역이고
     $$
     Q^{-1} = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}
     $$
     이며, $M$을 블록이 차례로 $J_2(2)$, $J_1(3)$인 조르당 행렬이라 하면 $A = QMQ^{-1}$이다.
   - (ii) (조르당 분해) $D_A = Q\operatorname{diag}(2, 2, 3)Q^{-1}$, $N_A = A - D_A$라 하면
     $$
     \begin{aligned}
     D_A &= \begin{pmatrix} 2 & 0 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 3 \end{pmatrix}, \\
     N_A &= \begin{pmatrix} 0 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
     \end{aligned}
     $$
     이고 $(D_A, N_A)$는 $A$의 조르당 분해이다. $N_AN_A$는 영행렬이다. $D_A$는 $A$의 대각부분 $\operatorname{diag}(2, 2, 3)$과 다르다.
   - (iii) (거듭제곱) 모든 자연수 $k$에서
     $$
     \begin{aligned}
     A^k &= \begin{pmatrix} 2^k & k2^{k-1} & \gamma_k \\ 0 & 2^k & \eta_k \\ 0 & 0 & 3^k \end{pmatrix}, \\
     \gamma_k &= 3^k - 2^k - k2^{k-1}, \\
     \eta_k &= 3^k - 2^k
     \end{aligned}
     $$
     이다.
2. (거듭제곱이 단위행렬인 행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이며 $p_A$가 완전히 인수분해된다고 하자. 어떤 자연수 $k$에서 $A^k = I_n$이면 $A$는 대각화 가능이고, $A$의 모든 [[eigenvalue-and-eigenvector|고윳값]] $\lambda$에서 $\lambda^k = 1$이다($\lambda^k$는 [[power-of-a-real-number|실수의 거듭제곱]]).
:::

:::english
Jordan chains, Jordan bases and their concatenated sequences are as in the entry on Jordan chains, Jordan blocks $J_p(\lambda)$ and Jordan matrices as in the entry on Jordan blocks and Jordan matrices, and Jordan decompositions as in the entry on the Jordan decomposition. Powers $A^k$ are as in the entry on powers of linear maps and matrices, diagonalizability and $\operatorname{diag}$ as in the entry on diagonalizability, the characteristic polynomial $p_A$ and its product form as in the entry on characteristic polynomials of triangular matrices, and splitting as in the entry on split characteristic polynomials. $e_1, e_2, e_3$ is the standard basis of $\mathbb{R}^3$, and $T_A$ is as in (2) of the entry on matrix–vector products.

1. (A $3 \times 3$ matrix with eigenvalues $2$ and $3$) Let
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 3 \end{pmatrix}, \\
   Q &= \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}
   \end{aligned}.
   $$
   - (i) (A Jordan basis) $p_A = -(t - 2)(t - 2)(t - 3)$. $e_1, e_2$ is a Jordan chain of $T_A$ belonging to $2$, the sequence $(1, 1, 1)$ of length $1$ is a Jordan chain of $T_A$ belonging to $3$, and the collection of these two chains is a Jordan basis of $T_A$ whose concatenated sequence is $e_1, e_2, (1, 1, 1)$, that is, the columns of $Q$. $Q$ is invertible with
     $$
     Q^{-1} = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix},
     $$
     and if $M$ is the Jordan matrix with blocks $J_2(2)$, $J_1(3)$ in this order, then $A = QMQ^{-1}$.
   - (ii) (Jordan decomposition) If $D_A = Q\operatorname{diag}(2, 2, 3)Q^{-1}$ and $N_A = A - D_A$, then
     $$
     \begin{aligned}
     D_A &= \begin{pmatrix} 2 & 0 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 3 \end{pmatrix}, \\
     N_A &= \begin{pmatrix} 0 & 1 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
     \end{aligned},
     $$
     and $(D_A, N_A)$ is a Jordan decomposition of $A$. $N_AN_A$ is the zero matrix. $D_A$ differs from the diagonal part $\operatorname{diag}(2, 2, 3)$ of $A$.
   - (iii) (Powers) For every natural number $k$,
     $$
     \begin{aligned}
     A^k &= \begin{pmatrix} 2^k & k2^{k-1} & \gamma_k \\ 0 & 2^k & \eta_k \\ 0 & 0 & 3^k \end{pmatrix}, \\
     \gamma_k &= 3^k - 2^k - k2^{k-1}, \\
     \eta_k &= 3^k - 2^k.
     \end{aligned}
     $$
2. (Matrices with a power equal to the identity) Let $n$ be a natural number and $A$ an $n \times n$ matrix such that $p_A$ splits. If $A^k = I_n$ for some natural number $k$, then $A$ is diagonalizable, and $\lambda^k = 1$ for every eigenvalue $\lambda$ of $A$.
:::

## 직관

조르당 표준형과 조르당 분해는 대각화할 수 없는 행렬을 계산할 때 쓰입니다. 대각화할 수 있는 행렬의 거듭제곱은 닮음을 주는 행렬과 고윳값의 거듭제곱만 알면 되었지만, 그렇지 않은 행렬에서는 크기가 $2$ 이상인 조르당 블록의 거듭제곱에서 대각선보다 $j$칸 위의 성분이 $j \le k$일 때 이항계수와 고윳값의 거듭제곱의 곱 $C(k, j)\lambda^{k-j}$가 됩니다. (1)의 $A^k$에서 $(1, 2)$ 성분 $k2^{k-1}$이 그런 성분입니다. 이 성분은 $J_2(2)$의 멱영 부분 $J_2(0)$에서 나옵니다.

(1)의 (ii)는 조르당 분해의 대각화 가능 부분이 행렬의 대각부분과 같지 않을 수 있다는 것을 보여 줍니다. $A$는 위삼각행렬이지만, 대각부분 $\operatorname{diag}(2, 2, 3)$과 나머지 $A - \operatorname{diag}(2, 2, 3)$은 교환하지 않습니다. 두 곱의 $(2, 3)$ 성분이 대각부분을 왼쪽에 곱하면 $2 \cdot 1 = 2$, 오른쪽에 곱하면 $1 \cdot 3 = 3$입니다. 고윳값이 다른 두 자리를 잇는 $(2, 3)$ 성분 $1$이 그 까닭입니다. $D_A$는 $\operatorname{span}(e_1, e_2)$의 벡터를 $2$배, $(1, 1, 1)$을 $3$배 하는 사상의 행렬이어서, $3$배 하는 방향이 $e_3$이 아니라 $(1, 1, 1)$입니다.

(2)는 거꾸로 조르당 블록의 거듭제곱이 대각선 위에서 자란다는 것을 씁니다. 크기가 $2$ 이상인 블록이 하나라도 있으면 그 블록의 거듭제곱의 대각선 바로 위 성분은 $k\lambda^{k-1}$이어서, 대각성분이 $1$이 되려면 $\lambda \ne 0$이어야 하고 그러면 대각선 위 성분은 $0$이 될 수 없습니다. 그래서 어떤 거듭제곱이 단위행렬이면 블록은 모두 크기가 $1$입니다. 특성다항식이 완전히 인수분해된다는 가정은 조르당 표준형을 쓰는 데 필요하고, 빼면 결론이 거짓이 될 수 있습니다(아래 반례).

## 증명

:::idea
(1)은 사슬을 확인하고 $Q^{-1}$을 곱해 본 뒤, [[jordan-chevalley-decomposition|조르당 분해]]의 (4)와 [[powers-of-jordan-blocks|조르당 블록의 거듭제곱]]을 쓴다. (2)는 $A^k = I_n$을 조르당 행렬 $M$의 $M^k = I_n$으로 옮기고, 블록마다 대각선과 그 바로 위의 성분을 비교한다.
:::

:::hint
(2)에서 $A = QMQ^{-1}$이면 $A^k = QM^kQ^{-1}$이므로 $M^k = Q^{-1}A^kQ$입니다. $M^k$의 성분은 블록마다 정해집니다.
:::

:::proof
행렬의 곱은 성분으로 계산한다([[matrix-product|행렬의 곱]]). 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 번호로 인용한다.

**(1).** (i) $A$는 위삼각행렬이므로 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]의 (2)에 의해 $p_A = (-1)^3 (t - 2)(t - 2)(t - 3)$이다. [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)에 의해 $T_A - \lambda\, i_{\mathbb{R}^3} = T_{A - \lambda I_3}$이므로, $\lambda$에 속하는 $T_A$의 조르당 사슬은 $T_{A - \lambda I_3}$의 조르당 사슬이다. $A - 2I_3$의 첫째 열은 $(0, 0, 0)$, 둘째 열은 $(1, 0, 0)$이므로([[matrix-vector-product|행렬과 벡터의 곱]]의 (3)) $(A - 2I_3)e_1 = 0$, $(A - 2I_3)e_2 = e_1$이고 $e_1 \ne 0$이다. 따라서 [[jordan-chain|조르당 사슬]]의 정의에 의해 $e_1, e_2$는 $2$에 속하는 $T_A$의 사슬이다. $A(1, 1, 1) = (3, 3, 3)$이므로 $(A - 3I_3)(1, 1, 1) = 0$이고 $(1, 1, 1) \ne 0$이어서, 사슬 항목의 (2)의 (iii)에 의해 길이 $1$인 열 $(1, 1, 1)$은 $3$에 속하는 사슬이다. 사슬 항목의 (5)로 두 사슬을 합치면 이어 붙인 열이 $e_1, e_2, (1, 1, 1)$인 $T_A$의 조르당 사슬의 모임이 있다.

$Q$와 위의 $Q^{-1}$을 곱하면 두 순서 모두 $I_3$이다. 예컨대 $QQ^{-1}$의 첫째 행은 $(1, 0, -1 + 1) = (1, 0, 0)$이고 둘째 행은 $(0, 1, -1 + 1) = (0, 1, 0)$이며, $Q^{-1}Q$의 첫째 행은 $(1, 0, 1 - 1)$, 둘째 행은 $(0, 1, 1 - 1)$이고, 셋째 행은 두 곱 모두 $(0, 0, 1)$이다. 따라서 $Q$는 가역이고 [[invertible-matrix|가역행렬]]의 (3)에 의해 그 열 $e_1, e_2, (1, 1, 1)$은 $\mathbb{R}^3$의 [[basis|기저]]이다. 그러므로 위의 모임은 $T_A$의 조르당 기저이고, 사슬 항목의 (6)의 (i)에 의해 그 이어 붙인 열 $c$에서 $[T_A]_c = M$이다. [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $M = Q^{-1}AQ$이고, [[matrix-product-properties|행렬 곱의 성질]]의 (1), (4)와 $QQ^{-1} = I_3$에 의해 $QMQ^{-1} = (QQ^{-1})A(QQ^{-1}) = A$이다.

(ii) [[jordan-block|조르당 블록과 조르당 행렬]]의 (5)에 의해 $M$의 대각부분은 $D_M = \operatorname{diag}(2, 2, 3)$이고 나머지 $N_M$은 $(1, 2)$ 성분만 $1$인 행렬이다. [[jordan-chevalley-decomposition|조르당 분해]]의 (4)에 의해 $(QD_MQ^{-1}, QN_MQ^{-1})$은 $A$의 조르당 분해이고, 그 첫째 성분이 $D_A$이다. 성분으로 계산하면 $QD_M = \begin{pmatrix} 2 & 0 & 3 \\ 0 & 2 & 3 \\ 0 & 0 & 3 \end{pmatrix}$이고 여기에 $Q^{-1}$을 곱하면 위의 $D_A$이다. $QN_MQ^{-1} = A - D_A$인 것은 $QD_MQ^{-1} + QN_MQ^{-1} = A$(조르당 분해의 정의)에서 나오므로 $N_A = QN_MQ^{-1}$이고, 성분으로 $A - D_A$는 위의 $N_A$이다. $N_AN_A$의 첫째 행은 $(0, 1, -1)$과 $N_A$의 각 열의 곱 $0, 0, 0$이고 나머지 행은 $0$이므로 $N_AN_A$는 영행렬이다. $D_A$의 $(1, 3)$ 성분은 $1$이고 $\operatorname{diag}(2, 2, 3)$의 $(1, 3)$ 성분은 $0$이므로 둘은 다르다.

(iii) [[powers-of-jordan-blocks|조르당 블록의 거듭제곱]]의 (6)의 (iii)에 의해 $A^k = QM^kQ^{-1}$이다. 그 (5)의 (i)에 의해 $M^k$는 왼쪽 위 $2 \times 2$ 자리가 $J_2(2)^k$, $(3, 3)$ 성분이 $J_1(3)^k$의 성분이고 나머지가 $0$이다. 그 (4)의 (ii)와 [[binomial-coefficient|이항계수]]의 (2)의 $C(k, 0) = 1$, $C(k, 1) = k$에 의해, $k \ge 1$이면 $J_2(2)^k$의 대각성분은 $2^k$, $(1, 2)$ 성분은 $k2^{k-1}$, $(2, 1)$ 성분은 $0$이고 $J_1(3)^k = (3^k)$이다. 따라서
$$
QM^k = \begin{pmatrix} 2^k & k2^{k-1} & 3^k \\ 0 & 2^k & 3^k \\ 0 & 0 & 3^k \end{pmatrix}
$$
이고, 여기에 $Q^{-1}$을 곱하면 첫째 행은 $(2^k,\ k2^{k-1},\ -2^k - k2^{k-1} + 3^k)$, 둘째 행은 $(0,\ 2^k,\ -2^k + 3^k)$, 셋째 행은 $(0, 0, 3^k)$이다. 이것이 (iii)의 행렬이다.

**(2).** $A^k = I_n$이고 $k$가 자연수라 하자. [[jordan-normal-form|조르당 표준형]]의 (4)에 의해 가역 $n \times n$ 행렬 $Q$와 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_R}(\lambda_R)$인 $n \times n$ 조르당 행렬 $M$이 있어 $A = QMQ^{-1}$이다. 조르당 블록의 거듭제곱의 (6)의 (iii)에 의해 $I_n = A^k = QM^kQ^{-1}$이고, 행렬 곱의 성질의 (1), (4)에 의해 $M^k = (Q^{-1}Q)M^k(Q^{-1}Q) = Q^{-1}(QM^kQ^{-1})Q = Q^{-1}I_nQ = I_n$이다.

$\Lambda$와 $s_0, \dots, s_R$은 조르당 행렬 $M$의 것([[jordan-block|조르당 블록과 조르당 행렬]]의 정의)이다. $a \in \{1, \dots, R\}$라 하자. 조르당 블록의 거듭제곱의 (5)의 (i)에 의해 $(a, j), (a, j') \in \Lambda$이면 $M^k$의 $(s_{a-1} + j, s_{a-1} + j')$ 성분은 $J_{p_a}(\lambda_a)^k$의 $(j, j')$ 성분이다. 그 (4)의 (iii)에 의해 $J_{p_a}(\lambda_a)^k$의 $(1, 1)$ 성분은 $\lambda_a^k$이고, 이것은 $I_n$의 대각성분이므로 $\lambda_a^k = 1$이다.

$p_a \ge 2$라고 해 보자. 그러면 $(a, 1), (a, 2) \in \Lambda$이고, $J_{p_a}(\lambda_a)^k$의 $(1, 2)$ 성분은 $I_n$의 $(s_{a-1} + 1, s_{a-1} + 2)$ 성분, 곧 대각선 밖의 성분이므로 $0$이다. 한편 $k \ge 1$이므로 $0 \le 2 - 1 \le k$이고, 그 (4)의 (ii)와 이항계수의 (2)에 의해 이 성분은 $C(k, 1)\lambda_a^{k-1} = k\lambda_a^{k-1}$이다. $k$는 자연수이므로 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z8)에 의해 $k \ge 1 > 0$이고, 실수로서도 $k \ne 0$이다((K7)). (K10)에 의해 $\lambda_a^{k-1} = 0$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (3)에 의해 $\lambda_a = 0$이다. 그러면 $k \ge 1$이므로 같은 항목의 (2)의 (iv)에 의해 $\lambda_a^k = 0^k = 0$이지만 앞에서 $\lambda_a^k = 1$이었고 (K4)에 의해 $0 \ne 1$이므로 모순이다. 따라서 모든 $a$에서 $p_a = 1$이다($p_a$는 자연수이므로 (Z1)에 의해 $p_a \ge 1$이고, $p_a \ne 1$이면 $p_a \ge 2$이다).

모든 블록의 크기가 $1$이므로 조르당 블록과 조르당 행렬의 (3)의 (ii)에 의해 $M = \operatorname{diag}(\lambda_1, \dots, \lambda_R)$이고 $R = n$이다. $A = QMQ^{-1}$이므로 [[diagonalizable|대각화 가능]]의 (5)에 의해 $A$는 대각화 가능이다. [[inverse-matrix-properties|역행렬의 성질]]의 (2)에 의해 $Q^{-1}$은 가역이고 그 역행렬은 $Q$이므로 $A = (Q^{-1})^{-1}MQ^{-1}$이고, [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 닮음의 정의에 의해 $A$와 $M$은 닮았다. 그 (5)에 의해 $A$의 고윳값은 $M$의 고윳값이고, 조르당 블록과 조르당 행렬의 (2)의 (iii)에 의해 그것은 어떤 $\lambda_a$이다. 앞에서 모든 $a$에서 $\lambda_a^k = 1$이었다. $\blacksquare$
:::

## 예시와 반례

:::example[(1)의 A 의 세제곱]
(1)의 (iii)에 $k = 3$을 넣으면 $2^3 = 8$, $3 \cdot 2^2 = 12$, $3^3 = 27$이고 $\gamma_3 = 27 - 8 - 12 = 7$, $3^3 - 2^3 = 19$이므로
$$
A^3 = \begin{pmatrix} 8 & 12 & 7 \\ 0 & 8 & 19 \\ 0 & 0 & 27 \end{pmatrix}
$$
입니다. 직접 곱해 보면 $AA = \begin{pmatrix} 4 & 4 & 1 \\ 0 & 4 & 5 \\ 0 & 0 & 9 \end{pmatrix}$이고, 여기에 $A$를 곱한 첫째 행은 $(8,\ 4 + 8,\ 4 + 3)$, 둘째 행은 $(0,\ 8,\ 4 + 15)$이어서 같습니다. $k = 1$을 넣으면 $\gamma_1 = 3 - 2 - 1 = 0$, $3 - 2 = 1$이어서 $A$ 자신이 나옵니다.
:::

:::counterexample[세제곱이 단위행렬이지만 대각화 가능이 아닌 2 × 2 행렬의 예]
(2)에서 "완전히 인수분해된다"를 빼면 결론이 거짓일 수 있습니다.
$$
B = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}
$$
이면 $BB = \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix}$이고 $B^3 = (BB)B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$입니다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)). [[determinant|행렬식]]의 (4)로 $p_B(x) = (-x)(-1 - x) - 1 \cdot (-1) = x^2 + x + 1$이고, $x^2 + x + 1 = \bigl(x + \tfrac{1}{2}\bigr)^2 + \tfrac{3}{4}$이며 [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)과 (2)의 (iv)에 의해 이 값은 $0$보다 큽니다. 따라서 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 $B$에는 고윳값이 없습니다. $B$가 대각화 가능이었다면 [[minimal-polynomial-and-depth|최소다항식의 지수와 깊이]]의 (5)의 (i)에서 (ii)로 가서 $p_B$가 완전히 인수분해되고, [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 $r \ge 1$개의 고윳값이 있어야 하므로, $B$는 대각화 가능이 아닙니다.
:::

## 확인 질문

:::check[(1)의 N_A 의 멱영지수는 무엇인가?]
$2$입니다. $N_A$는 영행렬이 아니고((1, 2) 성분이 $1$), (1)의 (ii)에 의해 $N_AN_A$, 곧 $N_A^2$은 영행렬입니다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)). 따라서 $N_A^k = O$인 가장 작은 자연수는 $2$이고, 이것은 고윳값 $2$의 블록 $J_2(2)$의 크기와 같습니다.
:::

:::check[(2)에서 k = 2 이면 A 의 고윳값은 무엇일 수 있는가?]
$1$이나 $-1$입니다. (2)에 의해 고윳값 $\lambda$는 $\lambda^2 = 1$을 만족하고, $\lambda^2 - 1 = (\lambda - 1)(\lambda + 1) = 0$이므로 [[real-number-arithmetic|실수의 계산 법칙]]의 (K10)에 의해 $\lambda = 1$이거나 $\lambda = -1$입니다. 예를 들어 $\operatorname{diag}(1, -1)$은 제곱이 $I_2$이고 두 고윳값을 모두 가집니다.
:::
