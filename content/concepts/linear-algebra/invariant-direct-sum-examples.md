---
title: 핵의 분해의 예
title_en: Examples of Kernel Decompositions
aliases: [직합 분해의 예, 사영과 반사의 분해, invariant direct sum examples]
kind: proposition
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 제곱이 단위행렬인 행렬, 제곱해도 그대로인 행렬, 그리고 대각화할 수 없는 3 × 3 행렬에서 서로소인 인수에 의한 핵의 분해를 구체적으로 계산한다. 앞의 둘은 대각화 가능이고, 셋째는 분해의 한 조각에서 제한한 사상이 대각화 가능이 아니다.
requires: [function, inverse-function, real-number-arithmetic, vector-space, subspace, linear-combination-and-span, standard-basis, linear-map, kernel-and-range, independent-subspaces, eigenvalue-and-eigenvector, eigenvalue-examples, diagonalizable, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, matrix-product, matrix-product-properties, matrix-in-bases, polynomial-ring, degree-of-a-polynomial, finite-products-in-a-commutative-ring, coprime-polynomials-and-bezout, power-of-linear-map, polynomial-of-linear-map, polynomial-of-map-and-matrices, minimal-polynomial-of-linear-map, matrix-of-map-with-invariant-subspace, kernel-decomposition, diagonalizable-iff-minimal-polynomial-has-distinct-roots, restriction-of-diagonalizable-map]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 2절 연습문제 2.11, p.115; 연습문제 2.13, pp.115–116; 4장 2.7.3 A non-diagonalizable matrix, p.113"
    checked: original
    note: "출처 4장 연습문제 2.13(pp.115–116)은 2 × 2 행렬의 공간에서 전치 T(A) = Aᵀ 의 고윳값과 고유벡터를 구하고 대각화할 수 있는지 묻는다. 전치는 두 번 하면 항등사상이므로, (1)의 제곱이 항등인 사상을 고윳값 1 과 −1 의 고유공간으로 나누는 것과 같은 발상이다. 연습문제 2.11(p.115)은 대각화할 수 없는 3 × 3 행렬의 예를 만들라 하는데, (3)의 B 가 그런 행렬의 하나이다. (3)의 (iii)의 제한의 행렬 (1 1; 0 1) 은 출처 4장 2.7.3(p.113)의 대각화할 수 없는 행렬과 같다. 출처는 스칼라를 실수 또는 복소수로 두고, 이 항목은 실수만 쓴다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, II.3 Eigenvalues and Eigenvectors 의 Example ex:EigenvaluesProjection, src/jc/jc2.tex:3315–3352; IV.1 Polynomials of Maps and Matrices 의 연습문제, src/jc/jc4.tex:1444–1480; IV.2 Jordan Canonical Form 의 연습문제, src/jc/jc4.tex:4623–4649"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. ex:EigenvaluesProjection(jc2.tex:3315–3352)은 사영 (x, y, z) ↦ (x, y, 0) 의 고윳값 1, 0 과 고유공간을 구한다. (2)는 PP = P 인 행렬 일반에서 Ker P 와 Ker(P − I_n) 의 분해를 진술한 것이다. IV.1 의 연습문제(jc4.tex:1444–1480)는 t² = t 인 사영의 최소다항식을 묻고 풀이는 영사상과 항등사상이 아니면 x² − x 라고 답한다. (2)의 마지막 문장은 그 결론을 쓴다(minimal-polynomial-examples 의 (4)). IV.2 의 연습문제(jc4.tex:4623–4649)는 𝒫_n(ℝ) 의 짝다항식과 홀다항식의 부분공간이 서로 보완하는지 묻고, 풀이는 모든 다항식이 짝수 차 항과 홀수 차 항의 합으로 하나씩 쓰인다고 답한다. 다항식 p(x) 를 p(−x) 로 보내는 사상은 제곱이 항등사상이므로, (1)의 분해와 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(베주로 나눈 두 조각이 각 핵에 드는지, 서로소 가정이 빠지면 거짓인 경우, E = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$n$이 자연수이고, $n \times n$ [[matrix|행렬]]의 곱은 [[matrix-product|행렬의 곱]], 단위행렬은 $I_n$, 영행렬은 $O$라 하자. $f \in \mathbb{R}[X]$를 대입한 것 $f(A)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 핵의 분해는 [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 것이며, 부분공간의 열의 합과 일차독립은 [[independent-subspaces|일차독립인 부분공간들]]의 것이다. 대각화 가능은 [[diagonalizable|대각화 가능]]의 것이고, 최소다항식 $m_A$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이다. 행렬 $M$에 대하여 $\{x \in \mathbb{R}^n : Mx = 0\}$을 $\operatorname{Ker} M$으로 쓴다. 곧 $\operatorname{Ker} M = \operatorname{Ker} T_M$이다([[matrix-vector-product|행렬과 벡터의 곱]]의 (2)).

1. (제곱이 단위행렬인 행렬) $A$가 $AA = I_n$인 $n \times n$ 행렬이라 하자.
   - (i) 부분공간들 $\operatorname{Ker}(A - I_n) = \{x : Ax = x\}$와 $\operatorname{Ker}(A + I_n) = \{x : Ax = -x\}$는 일차독립이고 그 합은 $\mathbb{R}^n$이다. 모든 $x \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     x &= \tfrac{1}{2}(x + Ax) \\
     &\quad + \tfrac{1}{2}(x - Ax)
     \end{aligned}
     $$
     이고, 앞 항은 $\operatorname{Ker}(A - I_n)$에, 뒤 항은 $\operatorname{Ker}(A + I_n)$에 속한다.
   - (ii) $A$는 대각화 가능이다. $A \ne I_n$이고 $A \ne -I_n$이면 $m_A = X^2 - 1$이다.
2. (제곱해도 그대로인 행렬) $P$가 $PP = P$인 $n \times n$ 행렬이라 하자.
   - (i) 부분공간들 $\operatorname{Ker} P$와 $\operatorname{Ker}(P - I_n)$은 일차독립이고 그 합은 $\mathbb{R}^n$이다. 모든 $x$에서 $x = (x - Px) + Px$이고, 앞 항은 $\operatorname{Ker} P$에, 뒤 항은 $\operatorname{Ker}(P - I_n)$에 속한다.
   - (ii) $\operatorname{Ker}(P - I_n) = \{Px : x \in \mathbb{R}^n\}$이다.
   - (iii) $P$는 대각화 가능이다.
3. (대각화할 수 없는 행렬)
   $$
   B = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix}
   $$
   이라 하자.
   - (i) $\bigl((X - 1)^2 (X + 1)\bigr)(B) = O$이고, $(X - 1)^2$과 $X + 1$은 서로소이다.
   - (ii) $\operatorname{Ker}(B - I_3)^2 = \operatorname{span}(e_1, e_2)$이고 $\operatorname{Ker}(B + I_3) = \operatorname{span}(e_3)$이며, 이 두 부분공간은 일차독립이고 그 합은 $\mathbb{R}^3$이다. 또 $\operatorname{Ker}(B - I_3) = \operatorname{span}(e_1)$이다.
   - (iii) $T_B$를 $E = \operatorname{span}(e_1, e_2)$로 제한한 사상의 기저 $e_1, e_2$에 관한 행렬은 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이고, 이 제한도 $B$도 대각화 가능이 아니다.
:::

:::english
Let $n$ be a positive integer; products of $n \times n$ matrices, the identity matrix $I_n$ and the zero matrix $O$ are as in the corresponding entries. $f(A)$ is the evaluation of $f \in \mathbb{R}[X]$ at $A$, the kernel decomposition is that of the entry on kernel decompositions for coprime factors, and sums and linear independence of sequences of subspaces are those of the corresponding entry. Diagonalizability and the minimal polynomial $m_A$ are those of the corresponding entries. For a matrix $M$ we write $\operatorname{Ker} M$ for $\{x \in \mathbb{R}^n : Mx = 0\}$; that is, $\operatorname{Ker} M = \operatorname{Ker} T_M$.

1. (Matrices whose square is the identity) Let $A$ be an $n \times n$ matrix with $AA = I_n$.
   - (i) The subspaces $\operatorname{Ker}(A - I_n) = \{x : Ax = x\}$ and $\operatorname{Ker}(A + I_n) = \{x : Ax = -x\}$ are linearly independent and their sum is $\mathbb{R}^n$. For every $x \in \mathbb{R}^n$,
     $$
     \begin{aligned}
     x &= \tfrac{1}{2}(x + Ax) \\
     &\quad + \tfrac{1}{2}(x - Ax),
     \end{aligned}
     $$
     where the first term lies in $\operatorname{Ker}(A - I_n)$ and the second in $\operatorname{Ker}(A + I_n)$.
   - (ii) $A$ is diagonalizable. If $A \ne I_n$ and $A \ne -I_n$, then $m_A = X^2 - 1$.
2. (Matrices equal to their square) Let $P$ be an $n \times n$ matrix with $PP = P$.
   - (i) The subspaces $\operatorname{Ker} P$ and $\operatorname{Ker}(P - I_n)$ are linearly independent and their sum is $\mathbb{R}^n$. For every $x$, $x = (x - Px) + Px$, where the first term lies in $\operatorname{Ker} P$ and the second in $\operatorname{Ker}(P - I_n)$.
   - (ii) $\operatorname{Ker}(P - I_n) = \{Px : x \in \mathbb{R}^n\}$.
   - (iii) $P$ is diagonalizable.
3. (A matrix that is not diagonalizable) Let
   $$
   B = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix}.
   $$
   - (i) $\bigl((X - 1)^2 (X + 1)\bigr)(B) = O$, and $(X - 1)^2$ and $X + 1$ are coprime.
   - (ii) $\operatorname{Ker}(B - I_3)^2 = \operatorname{span}(e_1, e_2)$ and $\operatorname{Ker}(B + I_3) = \operatorname{span}(e_3)$; these two subspaces are linearly independent and their sum is $\mathbb{R}^3$. Moreover $\operatorname{Ker}(B - I_3) = \operatorname{span}(e_1)$.
   - (iii) The matrix of the restriction of $T_B$ to $E = \operatorname{span}(e_1, e_2)$ with respect to the basis $e_1, e_2$ is $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, and neither this restriction nor $B$ is diagonalizable.
:::

## 직관

$AA = I_n$인 행렬은 두 번 적용하면 제자리로 돌아오는 변환, 곧 거울에 비추는 것과 같은 변환입니다. 벡터 $x$와 그 거울상 $Ax$의 평균 $\tfrac{1}{2}(x + Ax)$는 거울에 비춰도 그대로이고, 차의 절반 $\tfrac{1}{2}(x - Ax)$는 거울에 비추면 부호가 바뀝니다. 이것이 $X^2 - 1 = (X - 1)(X + 1)$의 서로소인 두 인수로 하는 핵의 분해이고, 그 식의 두 조각이 위의 평균과 차입니다. 비유의 "거울에 비춰도 그대로"가 $\operatorname{Ker}(A - I_n)$, "부호가 바뀐다"가 $\operatorname{Ker}(A + I_n)$입니다.

$PP = P$인 행렬은 한 번 적용한 결과에 다시 적용해도 달라지지 않는 변환, 곧 그림자를 바닥에 드리우는 것과 같은 변환입니다. $x$를 그림자 $Px$와 나머지 $x - Px$로 나누면, 그림자는 다시 드리워도 그대로이고 나머지는 그림자가 없습니다. 이번에는 $X^2 - X = X(X - 1)$의 두 인수가 쓰입니다.

(3)의 $B$는 특성다항식의 두 인수 $(X - 1)^2$과 $X + 1$로 공간이 나뉘지만, 첫 조각 위에서는 $B - I_3$을 한 번 걸어서는 $0$이 되지 않고 두 번 걸어야 $0$이 됩니다. 그래서 제한한 사상이 대각화 가능이 아니고, 대각화 가능한 사상의 제한은 대각화 가능하므로 $B$도 대각화 가능이 아닙니다.

## 증명

:::idea
각 경우에 대입하면 영행렬이 되는 다항식을 서로소인 두 인수로 나누고 핵의 분해를 쓴다. 분해의 두 조각은 베주 항등식의 계수에서 바로 계산된다.
:::

:::hint
(1)에서는 $-\tfrac{1}{2}(X - 1) + \tfrac{1}{2}(X + 1) = 1$, (2)에서는 $1 \cdot X + (-1)(X - 1) = 1$을 씁니다.
:::

:::proof
행렬에 대입한 계산에는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (6)(합, 곱, 상수와 $X - c$의 대입)을 쓰고, 행렬의 계산 법칙은 [[matrix-product-properties|행렬의 곱의 성질]]의 것이다. 핵의 분해는 [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (4)로 $T = T_M$에 쓴다. 그 항목의 (2)에서 $f(T_M)$의 핵이 $\operatorname{Ker} f(M)$이다.

**(1).** $f = X - 1$, $g = X + 1$, $a = -\tfrac{1}{2}$, $b = \tfrac{1}{2}$(상수 다항식)이면 $af + bg = -\tfrac{1}{2}X + \tfrac{1}{2} + \tfrac{1}{2}X + \tfrac{1}{2} = 1$이므로, [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (1)에 의해 $f$와 $g$는 서로소이다. $fg = X^2 - 1$이므로 $(fg)(A) = AA - I_n = O$이다([[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)의 (ii)에 의해 $A^2 = AA$). 핵의 분해의 (2)의 (i), (iii)에 의해 두 부분공간은 일차독립이고 합은 $\mathbb{R}^n$이다. 같은 (ii)의 두 조각은 $(bg)(A)x = \tfrac{1}{2}(A + I_n)x = \tfrac{1}{2}(x + Ax)$와 $(af)(A)x = -\tfrac{1}{2}(A - I_n)x = \tfrac{1}{2}(x - Ax)$이고, 앞 것은 $\operatorname{Ker} f(A) = \operatorname{Ker}(A - I_n)$에, 뒤 것은 $\operatorname{Ker}(A + I_n)$에 속한다. 두 핵이 $\{x : Ax = x\}$와 $\{x : Ax = -x\}$인 것은 $(A - I_n)x = Ax - x$, $(A + I_n)x = Ax + x$이기 때문이다.

(ii) $(X - 1)(X + 1)(A) = O$이고 $1 \ne -1$이므로 [[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]의 (1)의 (ii), (4)에 의해 $A$는 대각화 가능이다. [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (5)의 (i)에 의해 $m_A$는 $(X - 1)(X + 1)$을 나누는 모닉 다항식이고, 같은 항목의 (2)의 (iv)에 의해 $\deg m_A \ge 1$이다. 서로소인 다항식과 베주 항등식의 (6)의 (i)에 의해 $m_A$는 $X - 1$, $X + 1$, $(X - 1)(X + 1)$ 가운데 하나이다. $(X - 1)(A) = A - I_n \ne O$이고 $(X + 1)(A) = A + I_n \ne O$이므로 $m_A = (X - 1)(X + 1) = X^2 - 1$이다.

**(2).** (i) $f = X$, $g = X - 1$, $a = 1$, $b = -1$이면 $af + bg = X - X + 1 = 1$이므로 $f$와 $g$는 서로소이고, $(fg)(P) = PP - P = O$이다. 핵의 분해의 (2)의 (i), (iii)에 의해 두 부분공간은 일차독립이고 합은 $\mathbb{R}^n$이며, 두 조각은 $(bg)(P)x = -(P - I_n)x = x - Px \in \operatorname{Ker} P$와 $(af)(P)x = Px \in \operatorname{Ker}(P - I_n)$이다.

(ii) $y = Px$이면 $(P - I_n)y = PPx - Px = Px - Px = 0$이다. 거꾸로 $(P - I_n)y = 0$이면 $y = Py$이므로 $y$는 $Px$ 꼴이다.

(iii) $X(X - 1)(P) = O$이고 $0 \ne 1$이므로 대각화 가능과 최소다항식의 (1)의 (ii), (4)에 의해 $P$는 대각화 가능이다.

**(3).** (i) 성분으로 계산하면
$$
\begin{aligned}
B - I_3 &= \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -2 \end{pmatrix}, \\
(B - I_3)^2 &= \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 4 \end{pmatrix}, \\
B + I_3 &= \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
이고, $(B - I_3)^2 (B + I_3)$의 첫째·둘째 행은 $(B - I_3)^2$의 그 행이 영이므로 영이며, 셋째 행은 $4$배한 $(B + I_3)$의 셋째 행, 곧 영이다. 대입하기의 (6)의 (iii)의 $(fg)(B) = f(B)g(B)$와 (6)의 (iv)의 $\bigl((X - 1)^2\bigr)(B) = (B - I_3)^2$에 의해 $\bigl((X - 1)^2(X + 1)\bigr)(B) = O$이다. $1 \ne -1$이므로 서로소인 다항식과 베주 항등식의 (5)에 의해 $(X - 1)^2$과 $(X + 1)^1 = X + 1$은 서로소이다.

(ii) $(B - I_3)^2 x = (0, 0, 4x_3)$이므로 $\operatorname{Ker}(B - I_3)^2 = \{x : x_3 = 0\} = \operatorname{span}(e_1, e_2)$이다. $(B + I_3)x = (2x_1 + x_2, 2x_2, 0)$이 $0$인 것은 정확히 $x_2 = 0$이고 $x_1 = 0$일 때이므로 $\operatorname{Ker}(B + I_3) = \operatorname{span}(e_3)$이다. (i)과 핵의 분해의 (2)의 (i), (iii)에 의해 두 부분공간은 일차독립이고 합은 $\mathbb{R}^3$이다. $(B - I_3)x = (x_2, 0, -2x_3)$이 $0$인 것은 정확히 $x_2 = x_3 = 0$일 때이므로 $\operatorname{Ker}(B - I_3) = \operatorname{span}(e_1)$이다.

(iii) $E$는 핵이므로 핵의 분해의 (1)에 의해 $T_B$-불변이다. $Be_1 = e_1$, $Be_2 = e_1 + e_2$이므로 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (2)에 의해 제한의 행렬은 $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이고, 이것은 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (2)의 $N$이다. $N$은 대각화 가능이 아니므로 [[diagonalizable|대각화 가능]]의 (6)에 의해 제한한 사상도 대각화 가능이 아니다. $B$가 대각화 가능이라면 $T_B$가 대각화 가능이고(대각화 가능의 (7)) [[restriction-of-diagonalizable-map|대각화 가능한 사상의 제한]]의 (1)에 의해 $\dim E = 2$인 $E$로의 제한도 대각화 가능이어야 하므로, $B$는 대각화 가능이 아니다. $\blacksquare$
:::

## 확인 질문

:::check[(2)에서 P = O 이면 두 조각은 무엇인가?]
$\operatorname{Ker} O = \mathbb{R}^n$이고 $\operatorname{Ker}(O - I_n) = \{x : -x = 0\} = \{0\}$입니다. 두 조각은 $x - Ox = x$와 $Ox = 0$이고, (2)의 (ii)대로 $\{Ox\} = \{0\}$입니다.
:::

:::check[(1)의 A 가 대각행렬 diag(1, −1, −1) 이면 두 핵의 차원은?]
$Ax = (x_1, -x_2, -x_3)$이므로 $\{x : Ax = x\} = \operatorname{span}(e_1)$(차원 $1$)이고 $\{x : Ax = -x\} = \operatorname{span}(e_2, e_3)$(차원 $2$)입니다. $A \ne \pm I_3$이므로 $m_A = X^2 - 1$이고, 차원의 합 $1 + 2 = 3$이 공간의 차원과 같습니다.
:::
