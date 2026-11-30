---
title: 에르미트 행렬과 수반사상의 예
title_en: Examples of Hermitian Matrices and Adjoints
aliases: [에르미트 행렬의 예, 자기수반사상의 예, examples of Hermitian matrices, examples of self-adjoint maps]
kind: proposition
field: linear-algebra
msc: ["15B57"]
level: undergrad
summary: 2 × 2 에르미트 행렬 하나의 고윳값 1, 3 과 직교하는 고유벡터를 구하고 열이 그 고유벡터인 행렬로 대각화한다. 같은 행렬이 3 × 2 행렬 A 의 A*A 로 나온다는 것, 두 에르미트 행렬의 곱이 에르미트가 아닌 예, 에르미트 행렬에 i 를 곱하면 고윳값이 실수가 아닌 행렬이 된다는 것을 보인다.
requires: [complex-field, complex-conjugate, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, complex-inner-product-space, standard-complex-inner-product, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, conjugate-transpose, complex-adjoint-map, complex-self-adjoint-map, eigenvalues-of-complex-self-adjoint-map]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 6장 2절 연습문제 2.4, pp.169–170, 2.6, 2.7, 2.8, p.170. 5장 4.2절 Theorem 4.1 뒤, p.138
    checked: original
    note: "(2)는 출처 연습문제 2.8(p.170)의 a) 'A*A 는 자기수반' 과 b) 'A*A 의 고윳값은 0 이상' 을 한 행렬에서 계산한 것과 같은 발상이다. (3)은 출처 연습문제 2.7 a)(p.170)의 '두 자기수반 행렬의 곱은 자기수반인가' 에 대한 반례이다. (4)는 자기수반사상 항목의 (6)의 'αT 가 자기수반인 것은 α 가 실수일 때' 를 한 행렬에서 본 것이다. (1)과 확인 질문 '(1)의 $H$에서 $H$의 고유벡터로 된 $\\mathbb{C}^2$의 정규직교 기저를 하나 들어라.'는 출처 연습문제 2.4(pp.169–170), 2.6(p.170)이 2 × 2 실대칭행렬을 A = UDU* 꼴로 대각화하라고 하는 것과 같은 발상이다. (2)의 ⟨Hz, z⟩ = ⟨Az, Az⟩ 는 출처 5장 Theorem 4.1 뒤(p.138)의 ‖Ax‖² = (Ax, Ax) = (A*Ax, x) 와 같은 식이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 고윳값·고유벡터·A*A 재계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
복소 행렬, 켤레전치 $A^*$, 에르미트 행렬, 고윳값과 고유벡터, $\operatorname{diag}$는 [[matrix-over-a-ring|환 위의 행렬]], [[conjugate-transpose|켤레전치]], [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, $\mathbb{C}^n$에는 [[standard-complex-inner-product|표준내적]]을 준다. 아래의 $H$, $S$, $A$, $P$, $R$는 이 항목 안에서만 쓰는 이름이다.

1. (고윳값 $1$과 $3$) $H = \begin{pmatrix} 2 & i \\ -i & 2 \end{pmatrix}$는 에르미트 행렬이다. $(1, i)$는 $1$에 속하고 $(1, -i)$는 $3$에 속하는 $H$의 고유벡터이며, 두 벡터는 직교한다. $S = \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}$는 가역이고 $S^{-1} = \tfrac{1}{2} S^*$이며
   $$
   H = S \operatorname{diag}(1, 3) S^{-1}
   $$
   이다. $H$의 고윳값은 정확히 $1$과 $3$이다.
2. ($A^* A$로 얻은 에르미트 행렬) $A = \begin{pmatrix} 1 & i \\ 0 & 1 \\ 1 & 0 \end{pmatrix}$이면 $A^* A = H$이다. 따라서 모든 $z \in \mathbb{C}^2$에서 $\langle Hz, z \rangle = \langle Az, Az \rangle$이고, 이 값은 $0$ 이상인 실수를 $\iota$로 옮긴 것이다.
3. (에르미트 행렬의 곱) $P = \operatorname{diag}(1, -1)$과 $R = \begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}$는 에르미트 행렬이지만, $PR = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$는 에르미트 행렬이 아니고 $PR \ne RP$이다.
4. ($i$를 곱한 행렬) $iH$는 에르미트 행렬이 아니다. $(1, i)$와 $(1, -i)$는 각각 $i$와 $3i$에 속하는 $iH$의 고유벡터이고, $iH$의 고윳값은 정확히 $i$와 $3i$이다.
:::

:::english
Complex matrices, the conjugate transpose $A^*$, Hermitian matrices, eigenvalues and eigenvectors, and $\operatorname{diag}$ are those of matrices over a ring, the conjugate transpose, self-adjoint maps and Hermitian matrices, and eigenvalues over a field; $\mathbb{C}^n$ carries the standard inner product. The names $H$, $S$, $A$, $P$, $R$ below are used only in this entry.

1. (Eigenvalues $1$ and $3$) $H = \begin{pmatrix} 2 & i \\ -i & 2 \end{pmatrix}$ is Hermitian. $(1, i)$ is an eigenvector of $H$ belonging to $1$ and $(1, -i)$ one belonging to $3$, and the two vectors are orthogonal. $S = \begin{pmatrix} 1 & 1 \\ i & -i \end{pmatrix}$ is invertible with $S^{-1} = \tfrac{1}{2} S^*$, and
   $$
   H = S \operatorname{diag}(1, 3) S^{-1}.
   $$
   The eigenvalues of $H$ are exactly $1$ and $3$.
2. (A Hermitian matrix obtained as $A^* A$) If $A = \begin{pmatrix} 1 & i \\ 0 & 1 \\ 1 & 0 \end{pmatrix}$, then $A^* A = H$. Hence $\langle Hz, z \rangle = \langle Az, Az \rangle$ for all $z \in \mathbb{C}^2$, and this value is the image under $\iota$ of a nonnegative real number.
3. (Products of Hermitian matrices) $P = \operatorname{diag}(1, -1)$ and $R = \begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}$ are Hermitian, but $PR = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$ is not Hermitian, and $PR \ne RP$.
4. (Multiplying by $i$) $iH$ is not Hermitian. $(1, i)$ and $(1, -i)$ are eigenvectors of $iH$ belonging to $i$ and $3i$ respectively, and the eigenvalues of $iH$ are exactly $i$ and $3i$.
:::

## 직관

이 항목은 단원의 진술들을 작은 행렬에서 확인합니다. (1)의 $H$는 대각성분이 실수이고 비대각성분이 서로 켤레여서 에르미트이고, [[eigenvalues-of-complex-self-adjoint-map|자기수반사상의 고윳값]]이 말하는 대로 고윳값 $1$, $3$이 실수이며 두 고유벡터가 직교합니다. 열이 그 고유벡터인 $S$는 열끼리 직교하므로 $S^* S$가 대각행렬 $2I_2$가 되고, 그래서 $S$의 역행렬을 켤레전치로 바로 적을 수 있습니다.

(2)는 같은 $H$가 정사각이 아닌 행렬 $A$에서 $A^* A$로 나온다는 것입니다. 그러면 $\langle Hz, z \rangle$가 $Az$의 "자기 자신과의 내적"이 되어 $0$ 이상의 실수로 나옵니다. $H$의 고윳값 $1$, $3$이 $0$ 이상인 것과 맞아떨어집니다. (3)과 (4)는 에르미트 행렬이 곱과 복소수배에 대해 닫혀 있지 않다는 것을 보입니다.

## 증명

:::idea
모두 행렬의 곱을 성분마다 계산하고, 에르미트인지는 대각성분과 켤레 쌍으로 판정한다. 고윳값이 정확히 그것뿐이라는 것은 대각행렬과 닮았다는 것으로 보인다.
:::

:::hint
$S^* S$를 먼저 계산하면 $S^{-1}$이 바로 나옵니다.
:::

:::proof
아래에서 "에르미트의 ($n$)"은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], "고윳값의 ($n$)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "켤레전치의 ($n$)"은 [[conjugate-transpose|켤레전치]]의 번호이다. 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의로 성분마다 계산하고, 복소수의 계산은 [[complex-field|복소수체]]의 (1)의 체의 법칙과 $ii = -1$(그 항목의 (5)), 켤레는 [[complex-conjugate|켤레복소수]]의 (1)의 $\overline{a + bi} = a - bi$로 한다.

**(1)의 증명.** $H$의 대각성분 $2$는 실수이고 $(2, 1)$ 성분 $-i$는 $(1, 2)$ 성분 $i$의 켤레이므로 에르미트의 (5)의 (ii)에 의해 $H$는 에르미트이다. $H(1, i) = (2 + i \cdot i,\ -i + 2i) = (1, i)$이고 $H(1, -i) = (2 + i(-i),\ -i - 2i) = (3, -3i) = 3(1, -i)$이며, 두 벡터는 $0$이 아니므로 각각 $1$과 $3$에 속하는 고유벡터이다. 표준내적의 정의에 의해 $\langle (1, i), (1, -i) \rangle = 1 + i \cdot \overline{-i} = 1 + i \cdot i = 0$이다.

켤레전치의 (1)에 의해 $S^* = \begin{pmatrix} 1 & -i \\ 1 & i \end{pmatrix}$이고
$$
S^* S = \begin{pmatrix} 1 + 1 & 1 - 1 \\ 1 - 1 & 1 + 1 \end{pmatrix} = 2 I_2
$$
이다. 따라서 $(\tfrac{1}{2} S^*) S = I_2$이고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)의 마지막 문장에 의해 $S$는 가역이고 $S^{-1} = \tfrac{1}{2} S^*$이다. $S$의 열은 $(1, i)$와 $(1, -i)$이고 위에서 $H(1, i) = 1 \cdot (1, i)$, $H(1, -i) = 3 (1, -i)$이므로, 고윳값의 (5)에 의해 $H = S \operatorname{diag}(1, 3) S^{-1}$이다. 이 등식의 양쪽에 왼쪽에서 $S^{-1}$, 오른쪽에서 $S$를 곱하면 곱의 결합법칙과 가역행렬의 (1)에 의해 $\operatorname{diag}(1, 3) = S^{-1} H S$이므로 $\operatorname{diag}(1, 3)$은 $H$와 닮았다([[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 닮음). 고윳값의 (7)에 의해 두 행렬의 고윳값은 같고, 고윳값의 (8)에 의해 $\operatorname{diag}(1, 3)$의 고윳값은 정확히 $1$과 $3$이다.

**(2)의 증명.** 켤레전치의 (1)에 의해 $A^* = \begin{pmatrix} 1 & 0 & 1 \\ -i & 1 & 0 \end{pmatrix}$이다. 성분마다 계산하면 $(1, 1)$ 성분은 $1 + 0 + 1 = 2$, $(1, 2)$ 성분은 $i + 0 + 0 = i$, $(2, 1)$ 성분은 $-i + 0 + 0 = -i$, $(2, 2)$ 성분은 $(-i)i + 1 + 0 = 2$이므로 $A^* A = H$이다. 에르미트의 (7)을 $T_A$에 쓰면([[complex-adjoint-map|수반사상]]의 (4)에 의해 $(T_A)^* = T_{A^*}$이고 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (5)에 의해 $T_{A^*} \circ T_A = T_{A^* A} = T_H$) 모든 $z$에서 $\langle Hz, z \rangle = \langle Az, Az \rangle$이다. [[complex-inner-product-space|복소 내적공간]]의 조건 (iii)에 의해 이 값은 $0$ 이상인 실수를 $\iota$로 옮긴 것이다.

**(3)의 증명.** $P$는 대각성분 $1$, $-1$이 실수인 대각행렬이므로 에르미트의 (5)의 (iii)에 의해 에르미트이고, $R$은 대각성분 $0$이 실수이고 $(2, 1)$ 성분 $-i$가 $(1, 2)$ 성분 $i$의 켤레이므로 에르미트의 (5)의 (ii)에 의해 에르미트이다. 성분마다 계산하면
$$
\begin{aligned}
PR &= \begin{pmatrix} 0 & i \\ (-1)(-i) & 0 \end{pmatrix} \\
&= \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}, \\
RP &= \begin{pmatrix} 0 & -i \\ -i & 0 \end{pmatrix}
\end{aligned}
$$
이다. $PR$의 $(2, 1)$ 성분 $i$는 $(1, 2)$ 성분 $i$의 켤레 $-i$가 아니므로 에르미트의 (5)의 (ii)에 의해 $PR$은 에르미트가 아니고, 두 곱은 $(1, 2)$ 성분이 달라 $PR \ne RP$이다. 이것은 에르미트의 (6)의 "$AB$가 에르미트인 것은 정확히 $AB = BA$일 때"와 맞는다.

**(4)의 증명.** $iH = \begin{pmatrix} 2i & -1 \\ 1 & 2i \end{pmatrix}$의 대각성분 $2i$는 켤레 $-2i$와 같지 않아 실수인 복소수가 아니므로 에르미트의 (5)에 의해 $iH$는 에르미트가 아니다. [[matrix-product-over-a-ring|곱]]의 (2)에 의해 $(iH)z = i(Hz)$이므로 $(iH)(1, i) = i(1, i)$이고 $(iH)(1, -i) = 3i(1, -i)$이다. (1)의 $H = S \operatorname{diag}(1, 3) S^{-1}$에서 곱의 (4)에 의해 $iH = S \operatorname{diag}(i, 3i) S^{-1}$이므로, (1)의 마지막 문단과 같은 방식으로 $iH$의 고윳값은 정확히 $i$와 $3i$이다. $\blacksquare$
:::

## 예시와 반례

:::example[(1)의 H 로 확인하는 값 ⟨Hz, z⟩]
$z = (1, 0)$이면 $Hz = (2, -i)$이고 $\langle Hz, z \rangle = 2$입니다. (2)로 보면 $Az = (1, 0, 1)$이고 $\langle Az, Az \rangle = 1 + 0 + 1 = 2$로 같습니다. 고유벡터 $z = (1, i)$에서는 $\langle Hz, z \rangle = \langle (1, i), (1, i) \rangle = 2$이고, $Az = (1 + i \cdot i,\ i,\ 1) = (0, i, 1)$이어서 $\langle Az, Az \rangle = 0 + 1 + 1 = 2$입니다. 이 값은 고윳값 $1$과 $\langle z, z \rangle = 2$의 곱입니다.
:::

:::counterexample[성분의 켤레를 빼먹은 대칭행렬 R′]
(3)의 $R$에서 $(2, 1)$ 성분의 부호를 바꾼 $R' = \begin{pmatrix} 0 & i \\ i & 0 \end{pmatrix}$은 $R'^T = R'$인 대칭행렬이지만, $(2, 1)$ 성분이 $(1, 2)$ 성분의 켤레가 아니어서 에르미트가 아닙니다. 실제로 $R'(1, 1) = (i, i) = i(1, 1)$이므로 $i$가 $R'$의 고윳값이고, 이것은 실수가 아닙니다. 에르미트 행렬이었다면 [[eigenvalues-of-complex-self-adjoint-map|자기수반사상의 고윳값]]의 (4)에 의해 고윳값이 실수였어야 합니다.
:::

## 확인 질문

:::check[(1)의 $H$에서 $H$의 고유벡터로 된 $\mathbb{C}^2$의 정규직교 기저를 하나 들어라.]
$(1, i)$와 $(1, -i)$는 직교하고 각각 $\langle (1, i), (1, i) \rangle = 1 + 1 = 2$, $\langle (1, -i), (1, -i) \rangle = 2$이므로, [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 (10)에 의해 둘을 정규화한 $\tfrac{1}{\sqrt{2}}(1, i)$, $\tfrac{1}{\sqrt{2}}(1, -i)$는 정규직교 열입니다. 길이가 차원 $2$와 같으므로 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 (1)에 의해 정규직교 기저이고, 두 벡터는 고유벡터의 $0$이 아닌 복소수배이므로 여전히 $1$과 $3$에 속하는 고유벡터입니다.
:::

:::check[(3)의 $P$, $R$에서 $PR + RP$는 무엇인가?]
(3)의 계산에서 $PR + RP = \begin{pmatrix} 0 & i - i \\ i - i & 0 \end{pmatrix}$, 곧 영행렬입니다. 영행렬은 [[complex-self-adjoint-map|자기수반사상과 에르미트 행렬]]의 (6)에 의해 에르미트입니다.
:::
