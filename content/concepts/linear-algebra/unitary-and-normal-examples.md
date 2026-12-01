---
title: 유니터리 행렬과 정규행렬의 예
title_en: Examples of Unitary and Normal Matrices
aliases: [유니터리 행렬의 예, 정규행렬의 예, examples of unitary matrices, examples of normal matrices]
kind: proposition
field: linear-algebra
msc: ["15B10", "15B57"]
level: undergrad
summary: 대칭이지만 에르미트가 아닌 2 × 2 유니터리 행렬과, 에르미트도 유니터리도 아닌 2 × 2 정규행렬을 유니터리 대각화하고, 두 행렬의 고유벡터가 수반의 고유벡터이기도 하다는 것을 확인한다. 에르미트 행렬과 유니터리 행렬을 더하면 정규가 아닐 수 있다는 예도 든다.
requires: [complex-field, complex-conjugate, modulus-of-complex-number, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, eigenvalue-over-a-field, complex-eigenvalue-examples, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, conjugate-transpose, complex-self-adjoint-map, unitary-matrix, change-of-orthonormal-basis-complex, normal-map, eigenvectors-of-normal-map]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 Isometries and unitary operators. Unitary and orthogonal matrices., 6.2 Examples 의 둘째 문단, p.148; 연습문제 6.7 a), p.150. 6장 2절 연습문제 2.2, 2.3, p.169; 2.13, p.170; 2.15, p.171"
    checked: original
    note: "(3)은 출처 6장 연습문제 2.2(p.169) '정규 연산자의 합은 정규인가'에 대한 반례이고, 그 (3)의 H₁ 은 출처 5장 연습문제 6.7 a)(p.150)의 둘째 행렬과 같은 행렬이며, (3)의 ι(J) 는 출처 5장 6.2 의 둘째 문단(p.148)이 열이 정규직교여서 unitary(orthogonal)라고 보이는 회전행렬에서 α = π/2 인 것이다. (1)과 (2)는 출처 연습문제 2.3(p.169) '대각행렬과 unitarily equivalent 인 연산자는 정규'를 두 행렬에서 본 것이고, (1)의 Q₁ 은 출처 연습문제 2.13(p.170) '고윳값의 절댓값이 모두 1 인 정규 연산자는 unitary'의 결론이 성립하는 예이다. 출처 연습문제 2.15(p.171)는 정규직교 고유기저가 없는 복소 대칭행렬을 만들게 하고, (1)과 (2)의 Q₁ 과 C 는 같은 대상(복소 대칭행렬) 가운데 정규직교 고유기저가 있는 쪽이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 유니터리·정규 판정 재계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
켤레전치 $A^*$는 [[conjugate-transpose|켤레전치]], 에르미트 행렬은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 유니터리 행렬은 [[unitary-matrix|유니터리 행렬]], 유니터리 대각화는 [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]], 정규행렬은 [[normal-map|정규사상과 정규행렬]], 고윳값과 고유벡터와 $\operatorname{diag}$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]와 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, $\mathbb{C}^2$에는 [[standard-complex-inner-product|표준내적]]을 준다. $J$는 [[complex-eigenvalue-examples|복소 고윳값의 예]]의 (1)의 실행렬이다. 아래의 $Q_1$, $W$, $C$, $H_1$은 이 항목 안에서만 쓰는 이름이고, $(\sqrt{2})^{-1}$, $5^{-1}$은 실수를 복소수로 읽은 것이다.

1. (대칭이지만 에르미트가 아닌 유니터리 행렬) $Q_1 = 5^{-1} \begin{pmatrix} 3 & 4i \\ 4i & 3 \end{pmatrix}$이라 하자.
   - (i) $Q_1$은 유니터리 행렬이고 $Q_1^T = Q_1$이지만 에르미트 행렬이 아니다.
   - (ii) $(1, 1)$은 $5^{-1}(3 + 4i)$에 속하고 $(1, -1)$은 $5^{-1}(3 - 4i)$에 속하는 $Q_1$의 고유벡터이다. 두 고윳값의 절댓값은 $1$이다.
   - (iii) $W = (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$은 유니터리 행렬이고
     $$
     \begin{aligned}
     Q_1 = {}&W \operatorname{diag}\bigl(5^{-1}(3 + 4i), \\
     &5^{-1}(3 - 4i)\bigr)\, W^*
     \end{aligned}
     $$
     이다.
2. (에르미트도 유니터리도 아닌 정규행렬) $C = \begin{pmatrix} 1 + i & 1 \\ 1 & 1 + i \end{pmatrix}$라 하자.
   - (i) $C^* C = C C^* = \begin{pmatrix} 3 & 2 \\ 2 & 3 \end{pmatrix}$이고, 따라서 $C$는 정규이다. $C$는 에르미트 행렬도 유니터리 행렬도 아니다.
   - (ii) $(1, 1)$은 $2 + i$에 속하고 $(1, -1)$은 $i$에 속하는 $C$의 고유벡터이다. 또 $C^*(1, 1) = (2 - i)(1, 1)$이고 $C^*(1, -1) = (-i)(1, -1)$이다.
   - (iii) (1)의 $W$로 $C = W \operatorname{diag}(2 + i, i)\, W^*$이다.
3. (정규행렬의 합) $H_1 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 에르미트 행렬이고 $\iota(J) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$은 유니터리 행렬이어서 둘 다 정규이지만, 그 합 $H_1 + \iota(J) = \begin{pmatrix} 0 & 0 \\ 2 & 0 \end{pmatrix}$은 정규가 아니다.
:::

:::english
The conjugate transpose $A^*$ is that of the conjugate transpose entry; Hermitian matrices are those of self-adjoint maps on complex inner product spaces; unitary matrices are those of the unitary matrix entry; unitary diagonalization is that of change of orthonormal basis and unitary similarity; normal matrices are those of normal maps and normal matrices; eigenvalues, eigenvectors and $\operatorname{diag}$ are those of eigenvalues over a field and matrices over a ring; and $\mathbb{C}^2$ carries the standard inner product. $J$ is the real matrix of item (1) of examples of complex eigenvalues. The names $Q_1$, $W$, $C$, $H_1$ below are used only in this entry, and $(\sqrt{2})^{-1}$, $5^{-1}$ are real numbers read as complex numbers.

1. (A unitary matrix that is symmetric but not Hermitian) Let $Q_1 = 5^{-1} \begin{pmatrix} 3 & 4i \\ 4i & 3 \end{pmatrix}$.
   - (i) $Q_1$ is a unitary matrix and $Q_1^T = Q_1$, but $Q_1$ is not Hermitian.
   - (ii) $(1, 1)$ is an eigenvector of $Q_1$ belonging to $5^{-1}(3 + 4i)$, and $(1, -1)$ is one belonging to $5^{-1}(3 - 4i)$. Both eigenvalues have modulus $1$.
   - (iii) $W = (\sqrt{2})^{-1} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ is a unitary matrix and
     $$
     \begin{aligned}
     Q_1 = {}&W \operatorname{diag}\bigl(5^{-1}(3 + 4i), \\
     &5^{-1}(3 - 4i)\bigr)\, W^*.
     \end{aligned}
     $$
2. (A normal matrix that is neither Hermitian nor unitary) Let $C = \begin{pmatrix} 1 + i & 1 \\ 1 & 1 + i \end{pmatrix}$.
   - (i) $C^* C = C C^* = \begin{pmatrix} 3 & 2 \\ 2 & 3 \end{pmatrix}$, so $C$ is normal. $C$ is neither Hermitian nor unitary.
   - (ii) $(1, 1)$ is an eigenvector of $C$ belonging to $2 + i$, and $(1, -1)$ is one belonging to $i$. Moreover, $C^*(1, 1) = (2 - i)(1, 1)$ and $C^*(1, -1) = (-i)(1, -1)$.
   - (iii) With $W$ of (1), $C = W \operatorname{diag}(2 + i, i)\, W^*$.
3. (A sum of normal matrices) $H_1 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ is Hermitian and $\iota(J) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ is unitary, so both are normal, but their sum $H_1 + \iota(J) = \begin{pmatrix} 0 & 0 \\ 2 & 0 \end{pmatrix}$ is not normal.
:::

## 직관

이 항목은 단원의 진술들을 작은 행렬에서 확인합니다. (1)의 $Q_1$과 (2)의 $C$는 둘 다 $a I_2 + b H_1$ 꼴, 곧 대각성분이 같고 비대각성분이 같은 행렬입니다. 이런 행렬은 $(1, 1)$과 $(1, -1)$을 고유벡터로 갖고, 두 벡터가 직교하므로 정규화한 $W$로 유니터리 대각화됩니다. 실수에서는 대칭행렬이 곧 직교 대각화되는 행렬이었지만, 복소수에서는 대칭이라는 것만으로는 에르미트도 정규도 보장되지 않습니다. $Q_1$과 $C$는 대칭이면서 정규인 경우입니다.

[[eigenvectors-of-normal-map|정규사상의 고유벡터]]의 (1)이 말하는 대로, $C$의 고유벡터는 $C^*$의 고유벡터이기도 하고 고윳값은 켤레가 됩니다. (3)은 정규라는 성질이 덧셈에 대해 닫혀 있지 않다는 것을 보입니다. 에르미트 행렬끼리의 합이나 유니터리 행렬의 복소수배는 정규이지만, 두 종류를 섞어 더하면 정규가 아닐 수 있습니다.

## 증명

:::idea
모두 성분마다 곱을 계산한다. 유니터리인지는 열이 정규직교인지로, 대각화는 정규직교 고유기저를 열로 하는 행렬로 본다.
:::

:::hint
$(1, 1)$과 $(1, -1)$을 $Q_1$과 $C$에 곱해 보세요.
:::

:::proof
아래에서 "유니터리의 ($n$)"은 [[unitary-matrix|유니터리 행렬]], "에르미트의 ($n$)"은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]], "정규의 ($n$)"은 [[normal-map|정규사상과 정규행렬]]의 번호이다. 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 성분마다 계산하고, 복소수의 계산은 [[complex-field|복소수체]]의 (1)의 체의 법칙과 $ii = -1$(그 항목의 (5)), 켤레는 [[complex-conjugate|켤레복소수]]의 (1)의 $\overline{a + bi} = a - bi$로 한다. $\mathbb{C}^2$의 표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 정의 $\langle z, w \rangle = z_1 \overline{w_1} + z_2 \overline{w_2}$로 계산한다.

**(1)의 증명.** (i) $Q_1$의 두 열은 $5^{-1}(3, 4i)$와 $5^{-1}(4i, 3)$이다. $\langle (3, 4i), (4i, 3) \rangle = 3 \cdot (-4i) + 4i \cdot 3 = 0$이고 $\langle (3, 4i), (3, 4i) \rangle = 9 + 4i \cdot (-4i) = 25$, $\langle (4i, 3), (4i, 3) \rangle = 25$이다. [[complex-inner-product-space|복소 내적공간]]의 (1)에 의해 실수 $5^{-1}$을 두 자리에 곱하면 내적은 $25^{-1}$배가 되므로 두 열의 내적은 $0$이고 각 열과 자기 자신의 내적은 $1$이다. [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 정규직교 열의 정의에 의해 두 열은 정규직교 열이고, 유니터리의 (2)의 (라)에 의해 $Q_1$은 유니터리 행렬이다. $Q_1$의 $(1, 2)$ 성분과 $(2, 1)$ 성분은 둘 다 $5^{-1} \cdot 4i$이므로 $Q_1^T = Q_1$이다. 그러나 $(2, 1)$ 성분 $5^{-1} \cdot 4i$는 $(1, 2)$ 성분의 켤레 $5^{-1} \cdot (-4i)$와 다르므로 에르미트의 (5)의 (ii)에 의해 $Q_1$은 에르미트가 아니다.

(ii) $Q_1 (1, 1) = 5^{-1}(3 + 4i,\ 4i + 3) = 5^{-1}(3 + 4i)(1, 1)$이고 $Q_1 (1, -1) = 5^{-1}(3 - 4i,\ 4i - 3) = 5^{-1}(3 - 4i)(1, -1)$이다. 두 벡터는 $0$이 아니므로 각각 그 수에 속하는 고유벡터이다. [[modulus-of-complex-number|복소수의 절댓값]]의 정의와 그 항목의 (3), (5)에 의해 $|5^{-1}(3 \pm 4i)| = 5^{-1} \sqrt{9 + 16} = 1$이다. 이것은 유니터리의 (5)와 맞는다.

(iii) $W$의 두 열 $(\sqrt{2})^{-1}(1, 1)$, $(\sqrt{2})^{-1}(1, -1)$은 $\langle (1, 1), (1, -1) \rangle = 1 - 1 = 0$이고 각 열과 자기 자신의 내적이 $2^{-1} \cdot 2 = 1$이므로 정규직교 열이고, 길이가 $2$이므로 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 (1)과 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\mathbb{C}^2$의 정규직교 기저이다. 유니터리의 (2)의 (라)에 의해 $W$는 유니터리 행렬이다. (ii)와 [[matrix-product-over-a-ring|곱]]의 (2)에 의해 두 열은 각각 $5^{-1}(3 + 4i)$, $5^{-1}(3 - 4i)$에 속하는 고유벡터이므로, [[change-of-orthonormal-basis-complex|정규직교 기저의 바꿈과 유니터리 닮음]]의 (4)의 (ii)에 의해 등식이 성립한다.

**(2)의 증명.** (i) 켤레전치의 (1)에 의해 $C^* = \begin{pmatrix} 1 - i & 1 \\ 1 & 1 - i \end{pmatrix}$이다. $(1 - i)(1 + i) = 2$이므로
$$
\begin{aligned}
C^* C &= \begin{pmatrix} 2 + 1 & p \\ q & 1 + 2 \end{pmatrix}, \\
C C^* &= \begin{pmatrix} 2 + 1 & q \\ p & 1 + 2 \end{pmatrix}
\end{aligned}
$$
이다. 여기서 $p = (1 - i) + (1 + i) = 2$이고 $q = (1 + i) + (1 - i) = 2$이므로 둘 다 $\begin{pmatrix} 3 & 2 \\ 2 & 3 \end{pmatrix}$이다. 대각성분 $1 + i$가 실수가 아니므로 에르미트의 (5)에 의해 $C$는 에르미트가 아니다. 첫째 열 $(1 + i, 1)$과 자기 자신의 내적은 $2 + 1 = 3 \ne 1$이므로 $C$의 열은 정규직교 열이 아니고, 유니터리의 (2)의 (라)에 의해 $C$는 유니터리 행렬이 아니다.

(ii) $C(1, 1) = (2 + i,\ 2 + i) = (2 + i)(1, 1)$이고 $C(1, -1) = (1 + i - 1,\ 1 - 1 - i) = (i, -i) = i(1, -1)$이다. 또 $C^*(1, 1) = (2 - i,\ 2 - i) = (2 - i)(1, 1)$이고 $C^*(1, -1) = (1 - i - 1,\ 1 - 1 + i) = (-i, i) = (-i)(1, -1)$이다. $2 - i = \overline{2 + i}$이고 $-i = \overline{i}$이므로, 이것은 [[eigenvectors-of-normal-map|정규사상의 고유벡터]]의 (1)과 정규의 (6)이 말하는 것과 맞는다.

(iii) (1)의 (iii)에서 $W$의 열이 $\mathbb{C}^2$의 정규직교 기저라는 것을 보였고, (ii)에 의해 두 열은 각각 $2 + i$, $i$에 속하는 $C$의 고유벡터이므로 정규직교 기저의 바꿈과 유니터리 닮음의 (4)의 (ii)에 의해 등식이 성립한다.

**(3)의 증명.** $H_1$은 대각성분 $0$이 실수이고 $(2, 1)$ 성분 $1$이 $(1, 2)$ 성분 $1$의 켤레이므로 에르미트의 (5)의 (ii)에 의해 에르미트이다. $\iota(J)$의 두 열 $(0, 1)$과 $(-1, 0)$은 내적이 $0$이고 각각 자기 자신과의 내적이 $1$이므로 유니터리의 (2)의 (라)에 의해 $\iota(J)$는 유니터리 행렬이다. 정규의 (1)의 (v)에 의해 둘 다 정규이다. $M = H_1 + \iota(J) = \begin{pmatrix} 0 & 0 \\ 2 & 0 \end{pmatrix}$이면 켤레전치의 (1)에 의해 $M^* = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}$이고
$$
\begin{aligned}
M^* M &= \begin{pmatrix} 4 & 0 \\ 0 & 0 \end{pmatrix}, \\
M M^* &= \begin{pmatrix} 0 & 0 \\ 0 & 4 \end{pmatrix}
\end{aligned}
$$
이고 두 행렬은 $(1, 1)$ 성분이 달라 같지 않으므로 $M$은 정규가 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[(2)의 C 의 고유공간과 직교]
(2)의 $C$의 고유공간을 구해 봅니다. $(C - iI_2)z = (z_1 + z_2,\ z_1 + z_2)$이므로 $i$에 대한 고유공간은 $z_1 + z_2 = 0$인 $z$ 전체, 곧 $(1, -1)$의 복소수배 전체이고, $(C - (2 + i)I_2)z = (-z_1 + z_2,\ z_1 - z_2)$이므로 $2 + i$에 대한 고유공간은 $(1, 1)$의 복소수배 전체입니다. 두 고유공간의 원소 $a(1, -1)$과 $b(1, 1)$의 내적은 $a \overline{b}(1 - 1) = 0$으로, [[eigenvectors-of-normal-map|정규사상의 고유벡터]]의 (2)대로 직교합니다.
:::

:::counterexample[(3)의 합 M 의 고유벡터]
(3)의 $M = \begin{pmatrix} 0 & 0 \\ 2 & 0 \end{pmatrix}$은 $Me_2 = 0$이므로 $e_2$가 $0$에 속하는 고유벡터입니다. 그러나 $M^* e_2 = (2, 0) = 2e_1$은 $e_2$의 배수가 아니므로 $e_2$는 $M^*$의 고유벡터가 아닙니다. 정규가 아닌 $M$에서는 [[eigenvectors-of-normal-map|정규사상의 고유벡터]]의 (1)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[(1)의 $Q_1$의 역행렬은 무엇인가?]
$Q_1$은 유니터리 행렬이므로 [[unitary-matrix|유니터리 행렬]]의 (2)의 (다)에 의해 $Q_1^{-1} = Q_1^* = 5^{-1} \begin{pmatrix} 3 & -4i \\ -4i & 3 \end{pmatrix}$입니다. 곱하면 $(1, 1)$ 성분은 $25^{-1}(9 + (4i)(-4i)) = 25^{-1}(9 + 16) = 1$, $(1, 2)$ 성분은 $25^{-1}(3 \cdot (-4i) + 4i \cdot 3) = 0$입니다.
:::

:::check[(2)의 $C$에서 $C - iI_2$는 정규인가?]
그렇습니다. [[normal-map|정규사상과 정규행렬]]의 (6), (3)에 의해 정규행렬에서 복소수배의 단위행렬을 빼도 정규입니다. 직접 보아도 $C - iI_2 = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$은 실대칭행렬을 옮긴 것이어서 에르미트입니다.
:::
