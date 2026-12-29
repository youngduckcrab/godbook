---
title: 벡터와 작용소의 대응
title_en: Correspondence Between Vectors and Operators
aliases: [vectorization, vec, 벡터화, 전치 작용소, 켤레 작용소, 값마다의 켤레, transpose of an operator, entrywise conjugate, operator-vector correspondence]
kind: proposition
field: quantum-theory
msc: ["81P68", "15A69"]
level: undergrad
summary: "합친 레지스터의 벡터를 두 상태공간 사이의 작용소의 성분으로 읽는다. 자리마다 쓴 작용소는 왼쪽과 오른쪽에서의 곱이 되고, 오른쪽에는 전치가 붙는다. 기준 기저에 관한 전치와 켤레의 계산 법칙과, 항등사상에 대응하는 상태벡터의 성질도 증명한다."
requires: [quantum-register, rank-one-operators, quantum-state-vector, joint-register, matrix-product-over-a-ring, matrix-over-a-ring, dual-map, complex-conjugate, complex-adjoint-map, unitary-map, trace-of-linear-map-over-a-field, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 10, 10.3 Equivalence of the representations, pp.314–315"
    checked: original
    note: "출처는 행렬의 열을 차례로 쌓아 벡터를 만드는 사상과, 벡터를 첫째 자리에 따라 나눈 조각을 열로 하는 행렬을 쓴다. 출처의 그 행렬은 첫째 레지스터의 공간에서 둘째 레지스터의 공간으로 가므로, 이 항목의 대응이 주는 작용소의 전치이다. 출처도 벡터로 바꾸는 방법에 두 가지 약속이 있다고 적는다."
  - ref: de-wolf-quantum-computing
    loc: "1장 연습문제 15 (a), 16 (b), p.12; 부록 A.6 Tensor products, pp.196–197; 17.4절, p.150; 17장 연습문제 1, 3, p.151"
    checked: original
    note: "크로네커 곱과 전치의 관계가 성질의 목록에 있다. p.151 의 연습문제에 (4)의 (ii), (iii)에서 레지스터가 큐비트나 큐비트 여러 개이고 작용소가 유니터리 사상인 경우가 있다. 이 항목은 일반의 레지스터에서 성분의 계산으로 증명한다. 1장 연습문제 15 (a)는 EPR 쌍의 한쪽에 작용소를 쓴 대각합이 그 작용소의 대각합의 반이라는 식이고, 큐비트에서 B 가 항등사상인 (4)의 (iv)이다. 16 (b)는 EPR 쌍을 실수 성분의 다른 정규직교 기저로 적는 식이고, (4)의 (iii)의 둘째 문장의 특별한 경우이다. 17장 연습문제 1 (b)는 두 쪽에 모두 아다마르 변환을 쓴 결과를 묻는다. 둘째 확인 질문에서 U 의 성분이 실수인 경우이다. p.150 의 최대로 얽힌 상태는 이 항목의 ω_X 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
레지스터, 상태공간, 작용소의 성분, $\mathsf{I}$, 정규직교 족은 [[quantum-register|레지스터와 상태공간]]의 것이고, $uv^*$와 직교사영은 [[rank-one-operators|두 벡터가 정하는 작용소와 직교사영]], 상태벡터는 [[quantum-state-vector|상태벡터와 전역 위상]], 합친 레지스터와 $\otimes$, 맞바꿈 사상 $U_\sigma$는 [[joint-register|합친 레지스터와 텐서곱]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 수반사상은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. $X$, $Y$, $Z$, $X'$, $Y'$은 레지스터이다.

**켤레.** $v \in \mathbb{C}^X$일 때 모든 $x \in X$에서 값이 $\overline{v(x)}$인 $\mathbb{C}^X$의 원소를 $v$의 **값마다의 켤레**라 하고 $\overline{v}$로 쓴다. $B \in L(\mathbb{C}^X, \mathbb{C}^Y)$일 때 $(y, x)$ 성분이 $\overline{B(y, x)}$인 $L(\mathbb{C}^X, \mathbb{C}^Y)$의 원소를 $B$의 **켤레**(entrywise conjugate)라 하고 $\overline{B}$로 쓴다.

**전치.** $B \in L(\mathbb{C}^X, \mathbb{C}^Y)$일 때 $(x, y)$ 성분이 $B(y, x)$인 $L(\mathbb{C}^Y, \mathbb{C}^X)$의 원소를 $B$의 **전치**(transpose)라 하고 $B^T$로 쓴다.

두 정의는 기준 기저 $(e_x)_{x \in X}$, $(e_y)_{y \in Y}$에 관한 성분으로 하는 것이다. $X$와 $Y$의 나열을 하나씩 고르면 $B^T$와 $\overline{B}$의 행렬은 $B$의 행렬의 [[matrix-product-over-a-ring|전치]]와 [[matrix-over-a-ring|켤레 행렬]]이다. 쌍대공간 사이의 [[dual-map|쌍대사상]] $B^\vee$는 정의역이 $(\mathbb{C}^Y)^\vee$인 다른 대상이다.

**벡터가 정하는 작용소.** $\psi \in \mathbb{C}^{X \times Y}$일 때 모든 $x \in X$, $y \in Y$에서 $(x, y)$ 성분이 $\psi(x, y)$인 $L(\mathbb{C}^Y, \mathbb{C}^X)$의 원소를 $\operatorname{Op}(\psi)$로 쓴다.

**$\omega_X$.** $\mathbb{C}^{X \times X}$의 벡터 $|X|^{-1/2}\sum_{x \in X} e_x \otimes e_x$를 $\omega_X$로 쓴다. $|X|^{-1/2}$은 양수 $|X|$의 양의 제곱근의 역수이다.

다음이 성립한다.

1. (켤레와 전치의 계산) $v, w \in \mathbb{C}^X$, $B, \tilde{B} \in L(\mathbb{C}^X, \mathbb{C}^Y)$, $C \in L(\mathbb{C}^Y, \mathbb{C}^Z)$, $u \in \mathbb{C}^Y$, $\alpha \in \mathbb{C}$라 하자.
   - (i) $\overline{\alpha v + w} = \overline{\alpha}\,\overline{v} + \overline{w}$, $\overline{\overline{v}} = v$, $\langle \overline{v}, \overline{w} \rangle = \overline{\langle v, w \rangle}$, $\lVert \overline{v} \rVert = \lVert v \rVert$이다. $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 기저 족이면 $(\overline{b_a})_{a \in A}$도 그렇고, 모든 $x$에서 $\overline{e_x} = e_x$이다.
   - (ii) $\overline{\alpha B + \tilde{B}} = \overline{\alpha}\,\overline{B} + \overline{\tilde{B}}$, $\overline{\overline{B}} = B$, $\overline{\mathsf{I}} = \mathsf{I}$, $\overline{CB} = \overline{C}\,\overline{B}$, $\overline{Bv} = \overline{B}\,\overline{v}$이다.
   - (iii) $(\alpha B + \tilde{B})^T = \alpha B^T + \tilde{B}^T$, $(B^T)^T = B$, $\mathsf{I}^T = \mathsf{I}$, $(CB)^T = B^TC^T$이고 $(uv^*)^T = \overline{v}\,(\overline{u})^*$이다.
   - (iv) $B^* = \overline{B}^T = \overline{B^T}$이고 $B^T = (\overline{B})^* = \overline{B^*}$이다. $Y = X$이면 $\operatorname{tr} B^T = \operatorname{tr} B$이고 $\operatorname{tr} \overline{B} = \overline{\operatorname{tr} B}$이다.
   - (v) $B$가 유니터리 사상이면 $\overline{B}$도 유니터리 사상이다. $|X| = |Y|$이고 $B$가 유니터리 사상이면 $B^T$도 유니터리 사상이다. $Y = X$이고 $B$가 직교사영이면 $B^T = \overline{B}$이고 이것도 직교사영이다.
2. (대응) $\psi, \varphi \in \mathbb{C}^{X \times Y}$라 하자.
   - (i) $\psi$에서의 값이 $\operatorname{Op}(\psi)$인 함수는 $\mathbb{C}^{X \times Y}$에서 $L(\mathbb{C}^Y, \mathbb{C}^X)$로의 선형사상이고 전단사이다. $M \in L(\mathbb{C}^Y, \mathbb{C}^X)$이면 $\operatorname{Op}(\psi) = M$인 $\psi$는 $\sum_{y \in Y} Me_y \otimes e_y$이다.
   - (ii) $\langle \psi, \varphi \rangle = \operatorname{tr}\bigl(\operatorname{Op}(\psi)\operatorname{Op}(\varphi)^*\bigr)$이다. 따라서 $\psi$가 상태벡터인 것은 정확히 $\operatorname{tr}\bigl(\operatorname{Op}(\psi)\operatorname{Op}(\psi)^*\bigr) = 1$일 때이다.
   - (iii) $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$이면 $\operatorname{Op}(u \otimes v) = u(\overline{v})^*$이다.
   - (iv) $(b_a)_{a \in A}$가 $\mathbb{C}^Y$의 정규직교 기저 족이면 $\psi = \sum_{a \in A} \operatorname{Op}(\psi)\overline{b_a} \otimes b_a$이다.
3. (자리마다 쓴 작용소) $\psi \in \mathbb{C}^{X \times Y}$, $A \in L(\mathbb{C}^X, \mathbb{C}^{X'})$, $B \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$이면
   $$
   \operatorname{Op}\bigl((A \otimes B)\psi\bigr) = A\operatorname{Op}(\psi)B^T
   $$
   이다. $U_\sigma$가 $\mathbb{C}^{X \times Y}$에서 $\mathbb{C}^{Y \times X}$로의 맞바꿈 사상이면 $\operatorname{Op}(U_\sigma\psi) = \operatorname{Op}(\psi)^T$이다.
4. ($\omega_X$의 성질)
   - (i) $\omega_X$는 $X \times X$의 상태벡터이고 $\operatorname{Op}(\omega_X) = |X|^{-1/2}\,\mathsf{I}$이다. $\psi \in \mathbb{C}^{X \times Y}$이면 $\psi = |Y|^{1/2}\bigl(\operatorname{Op}(\psi) \otimes \mathsf{I}_Y\bigr)\omega_Y$이다.
   - (ii) $A \in L(\mathbb{C}^X, \mathbb{C}^Y)$이면 $(A \otimes \mathsf{I}_X)\omega_X$의 작용소는 $|X|^{-1/2}A$이다. $Y = X$이면 $(A \otimes \mathsf{I})\omega_X = (\mathsf{I} \otimes A^T)\omega_X$이다.
   - (iii) $U \in L(\mathbb{C}^X, \mathbb{C}^X)$가 유니터리 사상이면 $(U \otimes \overline{U})\omega_X = \omega_X$이다. $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 기저 족이면 $\omega_X = |X|^{-1/2}\sum_{a \in A} b_a \otimes \overline{b_a}$이다.
   - (iv) $A, B \in L(\mathbb{C}^X, \mathbb{C}^X)$이면 $\langle (A \otimes B)\omega_X, \omega_X \rangle = |X|^{-1}\operatorname{tr}(AB^T)$이다.
:::

:::english
Registers, state spaces, entries of operators, $\mathsf{I}$, orthonormal families, $uv^*$, orthogonal projections, state vectors, joint registers, $\otimes$ and the swap operator $U_\sigma$ are as in the earlier entries. $X$, $Y$, $Z$, $X'$, $Y'$ are registers.

**Conjugates.** For $v \in \mathbb{C}^X$, $\overline{v} \in \mathbb{C}^X$ has the value $\overline{v(x)}$ at every $x \in X$. For $B \in L(\mathbb{C}^X, \mathbb{C}^Y)$, the **entrywise conjugate** $\overline{B} \in L(\mathbb{C}^X, \mathbb{C}^Y)$ has the $(y, x)$ entry $\overline{B(y, x)}$.

**Transposes.** For $B \in L(\mathbb{C}^X, \mathbb{C}^Y)$, the **transpose** $B^T \in L(\mathbb{C}^Y, \mathbb{C}^X)$ has the $(x, y)$ entry $B(y, x)$.

Both definitions use entries with respect to the standard bases $(e_x)_{x \in X}$, $(e_y)_{y \in Y}$. Once $X$ and $Y$ are enumerated, the matrices of $B^T$ and $\overline{B}$ are the transpose and the conjugate of the matrix of $B$. The dual map $B^\vee$ between dual spaces is a different object, with domain $(\mathbb{C}^Y)^\vee$.

**The operator of a vector.** For $\psi \in \mathbb{C}^{X \times Y}$, $\operatorname{Op}(\psi) \in L(\mathbb{C}^Y, \mathbb{C}^X)$ is the operator whose $(x, y)$ entry is $\psi(x, y)$ for all $x \in X$, $y \in Y$.

**$\omega_X$.** Write $\omega_X = |X|^{-1/2}\sum_{x \in X} e_x \otimes e_x \in \mathbb{C}^{X \times X}$, where $|X|^{-1/2}$ is the inverse of the positive square root of $|X|$.

The following hold.

1. (Rules for conjugates and transposes) Let $v, w \in \mathbb{C}^X$, $B, \tilde{B} \in L(\mathbb{C}^X, \mathbb{C}^Y)$, $C \in L(\mathbb{C}^Y, \mathbb{C}^Z)$, $u \in \mathbb{C}^Y$, $\alpha \in \mathbb{C}$.
   - (i) $\overline{\alpha v + w} = \overline{\alpha}\,\overline{v} + \overline{w}$, $\overline{\overline{v}} = v$, $\langle \overline{v}, \overline{w} \rangle = \overline{\langle v, w \rangle}$, $\lVert \overline{v} \rVert = \lVert v \rVert$. If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^X$, so is $(\overline{b_a})_{a \in A}$, and $\overline{e_x} = e_x$ for all $x$.
   - (ii) $\overline{\alpha B + \tilde{B}} = \overline{\alpha}\,\overline{B} + \overline{\tilde{B}}$, $\overline{\overline{B}} = B$, $\overline{\mathsf{I}} = \mathsf{I}$, $\overline{CB} = \overline{C}\,\overline{B}$, $\overline{Bv} = \overline{B}\,\overline{v}$.
   - (iii) $(\alpha B + \tilde{B})^T = \alpha B^T + \tilde{B}^T$, $(B^T)^T = B$, $\mathsf{I}^T = \mathsf{I}$, $(CB)^T = B^TC^T$ and $(uv^*)^T = \overline{v}\,(\overline{u})^*$.
   - (iv) $B^* = \overline{B}^T = \overline{B^T}$ and $B^T = (\overline{B})^* = \overline{B^*}$. If $Y = X$, then $\operatorname{tr} B^T = \operatorname{tr} B$ and $\operatorname{tr} \overline{B} = \overline{\operatorname{tr} B}$.
   - (v) If $B$ is unitary, so is $\overline{B}$. If $|X| = |Y|$ and $B$ is unitary, so is $B^T$. If $Y = X$ and $B$ is an orthogonal projection, then $B^T = \overline{B}$ and this is an orthogonal projection.
2. (The correspondence) Let $\psi, \varphi \in \mathbb{C}^{X \times Y}$.
   - (i) The function with value $\operatorname{Op}(\psi)$ at $\psi$ is a linear bijection from $\mathbb{C}^{X \times Y}$ to $L(\mathbb{C}^Y, \mathbb{C}^X)$. For $M \in L(\mathbb{C}^Y, \mathbb{C}^X)$, the $\psi$ with $\operatorname{Op}(\psi) = M$ is $\sum_{y \in Y} Me_y \otimes e_y$.
   - (ii) $\langle \psi, \varphi \rangle = \operatorname{tr}\bigl(\operatorname{Op}(\psi)\operatorname{Op}(\varphi)^*\bigr)$. Hence $\psi$ is a state vector exactly when $\operatorname{tr}\bigl(\operatorname{Op}(\psi)\operatorname{Op}(\psi)^*\bigr) = 1$.
   - (iii) $\operatorname{Op}(u \otimes v) = u(\overline{v})^*$ for $u \in \mathbb{C}^X$, $v \in \mathbb{C}^Y$.
   - (iv) If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^Y$, then $\psi = \sum_{a \in A} \operatorname{Op}(\psi)\overline{b_a} \otimes b_a$.
3. (Operators applied place by place) If $\psi \in \mathbb{C}^{X \times Y}$, $A \in L(\mathbb{C}^X, \mathbb{C}^{X'})$, $B \in L(\mathbb{C}^Y, \mathbb{C}^{Y'})$, then
   $$
   \operatorname{Op}\bigl((A \otimes B)\psi\bigr) = A\operatorname{Op}(\psi)B^T.
   $$
   If $U_\sigma$ is the swap operator from $\mathbb{C}^{X \times Y}$ to $\mathbb{C}^{Y \times X}$, then $\operatorname{Op}(U_\sigma\psi) = \operatorname{Op}(\psi)^T$.
4. (Properties of $\omega_X$)
   - (i) $\omega_X$ is a state vector of $X \times X$ and $\operatorname{Op}(\omega_X) = |X|^{-1/2}\,\mathsf{I}$. If $\psi \in \mathbb{C}^{X \times Y}$, then $\psi = |Y|^{1/2}\bigl(\operatorname{Op}(\psi) \otimes \mathsf{I}_Y\bigr)\omega_Y$.
   - (ii) If $A \in L(\mathbb{C}^X, \mathbb{C}^Y)$, the operator of $(A \otimes \mathsf{I}_X)\omega_X$ is $|X|^{-1/2}A$. If $Y = X$, then $(A \otimes \mathsf{I})\omega_X = (\mathsf{I} \otimes A^T)\omega_X$.
   - (iii) If $U \in L(\mathbb{C}^X, \mathbb{C}^X)$ is unitary, then $(U \otimes \overline{U})\omega_X = \omega_X$. If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^X$, then $\omega_X = |X|^{-1/2}\sum_{a \in A} b_a \otimes \overline{b_a}$.
   - (iv) If $A, B \in L(\mathbb{C}^X, \mathbb{C}^X)$, then $\langle (A \otimes B)\omega_X, \omega_X \rangle = |X|^{-1}\operatorname{tr}(AB^T)$.
:::

## 직관

합친 레지스터의 벡터는 행을 $X$로, 열을 $Y$로 매긴 수의 표입니다. 작용소의 성분도 같은 모양의 표입니다. 그러니 표 하나를 벡터로도, 작용소로도 읽을 수 있습니다. $\operatorname{Op}$는 이렇게 읽는 방법을 바꾸는 것이고, 표의 수는 하나도 바꾸지 않습니다.

이렇게 읽으면 첫째 자리에 $A$를 쓰는 것은 표의 열마다 $A$를 쓰는 일, 곧 왼쪽에서 곱하는 일입니다. 둘째 자리에 $B$를 쓰는 것은 표의 행마다 $B$를 쓰는 일입니다. 행을 바꾸는 곱은 오른쪽에서 하고, 그때 성분의 자리를 맞추느라 $B$가 아니라 $B^T$가 나옵니다. 켤레가 붙지 않으므로 $B^*$가 아니라는 점에 주의해야 합니다.

$\omega_X$는 항등사상의 표를 길이 $1$로 맞춘 것입니다. 항등사상은 어느 자리에 놓인 작용소든 지나가게 하므로, 첫째 자리에 쓴 $A$를 둘째 자리의 $A^T$로 옮길 수 있습니다.

전치와 켤레는 기준 기저를 정해 놓았기 때문에 쓸 수 있습니다. 수반은 내적만으로 정해지지만, 전치와 켤레는 벡터를 어떤 기저의 좌표로 적는지에 따라 달라질 수 있습니다. 둘을 함께 하면 이 기댐이 사라져 수반이 됩니다.

## 증명

:::idea
모두 성분을 견주는 계산이다. 유니터리 사상에 관한 것은 $B^*B = \mathsf{I}$의 양쪽에 켤레나 전치를 취한다. (4)는 $\operatorname{Op}(\omega_X)$가 항등사상의 상수배라는 것과 (3)에서 나온다.
:::

:::hint
$(A \otimes B)\psi$의 $(x', y')$에서의 값은 $\sum_{x, y} A(x', x)\,\psi(x, y)\,B(y', y)$이고 $B(y', y) = B^T(y, y')$이다.
:::

:::hint
$(U \otimes \overline{U})\omega_X$의 작용소는 $|X|^{-1/2}U\,\overline{U}^T$이다. $\overline{U}^T$가 무엇인지 본다.
:::

:::proof
이 증명에서 레지스터와 상태공간을 **R**, 두 벡터가 정하는 작용소와 직교사영을 **O**, 합친 레지스터와 텐서곱을 **J** 로 줄여 쓴다.

**(1)** (i) 켤레를 취하는 함수는 합과 곱을 보존하고 두 번 하면 처음으로 돌아오므로(켤레복소수의 (1), (2)) 첫 두 식이 나온다. 켤레는 덧셈군의 준동형이어서 유한집합 위의 합을 보존하므로([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)) $\langle \overline{v}, \overline{w} \rangle = \sum_{x \in X} \overline{v(x)}\, w(x) = \overline{\langle v, w \rangle}$이다. $w = v$로 두면 $\lVert \overline{v} \rVert^2 = \overline{\lVert v \rVert^2} = \lVert v \rVert^2$이다. $0$과 $1$의 켤레는 자기 자신이므로 $(\overline{b_a})$는 정규직교 족이고, 원소의 개수가 그대로이므로 R 의 (1)의 (iii)에 의해 정규직교 기저 족이다. $e_x$의 값은 $0$과 $1$뿐이므로 $\overline{e_x} = e_x$이다.

(ii) 성분과 값을 견준다. $\overline{CB}$의 $(z, x)$ 성분은 R 의 (2)의 (iii)에 의해 $\overline{\sum_{y \in Y} C(z, y)B(y, x)} = \sum_{y \in Y} \overline{C(z, y)}\;\overline{B(y, x)}$이고, 이것은 $\overline{C}\,\overline{B}$의 $(z, x)$ 성분이다. $\overline{Bv}$도 R 의 (2)의 (i)로 같은 방법으로 얻는다. 나머지는 바로 보인다.

(iii) $(CB)^T$의 $(x, z)$ 성분은 $\sum_{y \in Y} C(z, y)B(y, x) = \sum_{y \in Y} B^T(x, y)\,C^T(y, z)$이다. $uv^*$의 $(y, x)$ 성분은 O 의 (1)에 의해 $u(y)\overline{v(x)}$이고, $\overline{v}(\overline{u})^*$의 $(x, y)$ 성분은 $\overline{v(x)}\;\overline{\overline{u(y)}} = \overline{v(x)}\,u(y)$이다. 나머지는 바로 보인다.

(iv) R 의 (2)의 (iv)에 의해 $B^*(x, y) = \overline{B(y, x)}$이고, 이것은 $\overline{B}^T$와 $\overline{B^T}$의 $(x, y)$ 성분이다. 첫 식을 $\overline{B}$에 쓰면 $(\overline{B})^* = B^T$이고, $B^* = \overline{B^T}$의 양쪽에 켤레를 취하면 $\overline{B^*} = B^T$이다. 대각합은 R 의 (2)의 (v)에 의해 $\sum_{x \in X} B(x, x)$이므로 나머지가 나온다.

(v) $B$가 유니터리 사상이면 유니터리 사상의 (5)에 의해 $B^*B = \mathsf{I}$이다. (iv)를 $\overline{B}$에 쓰면 $(\overline{B})^* = B^T = \overline{B^*}$이므로 (ii)에 의해 $(\overline{B})^*\,\overline{B} = \overline{B^*B} = \mathsf{I}$이고, $\overline{B}$는 유니터리 사상이다. $|X| = |Y|$이면 R 의 (3)의 (ii)에 의해 $(\overline{B})^* = B^T$도 유니터리 사상이다. $B$가 직교사영이면 O 의 (5)의 (i)에 의해 $B^* = B$이고 $BB = B$이다. 따라서 $B^T = \overline{B^*} = \overline{B}$이고, $(\overline{B})^* = B^T = \overline{B}$, $\overline{B}\,\overline{B} = \overline{BB} = \overline{B}$이므로 $\overline{B}$는 직교사영이다.

**(2)** (i) 성분은 $\psi$에 대하여 선형이고, R 의 (2)의 (ii)에 의해 함수 $X \times Y \to \mathbb{C}$마다 그것을 성분으로 갖는 작용소가 정확히 하나 있으므로 전단사이다. $\sum_{y \in Y} Me_y \otimes e_y$의 $(x, y)$에서의 값은 J 의 (1)의 (ii)에 의해 $(Me_y)(x) = M(x, y)$이다.

(ii) $\Psi = \operatorname{Op}(\psi)$, $\Phi = \operatorname{Op}(\varphi)$라 하면 $\Psi\Phi^*$의 $(x, x)$ 성분은 $\sum_{y \in Y} \psi(x, y)\overline{\varphi(x, y)}$이다. 아벨군 값의 유한집합 위의 합의 (9)에 의해 이것을 $x$에 대하여 더하면 $\langle \psi, \varphi \rangle$이다. $\varphi = \psi$이면 $\lVert \psi \rVert^2$이고, 노름은 $0$ 이상이므로 이것이 $1$인 것과 노름이 $1$인 것은 같다.

(iii) $u(\overline{v})^*$의 $(x, y)$ 성분은 $u(x)\,\overline{\overline{v(y)}} = u(x)v(y)$이다.

(iv) $M = \operatorname{Op}(\psi)$라 하자. (iii)과 O 의 (2)에 의해 $\operatorname{Op}(M\overline{b_a} \otimes b_a) = (M\overline{b_a})(\overline{b_a})^* = M\,\overline{b_a}(\overline{b_a})^*$이다. (1)의 (i)과 O 의 (4)에 의해 이것을 $a$에 대하여 더하면 $M$이고, (i)에 의해 두 벡터는 같다.

**(3)** R 의 (2)의 (i)과 $\otimes$의 정의에 의해 $(A \otimes B)\psi$의 $(x', y')$에서의 값은
$$
\begin{aligned}
&\sum_{(x, y) \in X \times Y} A(x', x)B(y', y)\,\psi(x, y) \\
&\quad = \sum_{x \in X} \sum_{y \in Y} A(x', x)\,\psi(x, y)\,B^T(y, y')
\end{aligned}
$$
이고, 이것은 $A\operatorname{Op}(\psi)B^T$의 $(x', y')$ 성분이다. J 의 (4)의 (i)에 의해 $(U_\sigma\psi)(y, x) = \psi(x, y)$이므로 $\operatorname{Op}(U_\sigma\psi)$의 $(y, x)$ 성분은 $\operatorname{Op}(\psi)$의 $(x, y)$ 성분이다.

**(4)** (i) (2)의 (i)을 $M = \mathsf{I}_X$에 쓰면 $\sum_{x \in X} e_x \otimes e_x$의 작용소는 $\mathsf{I}$이다. $\operatorname{tr}\bigl(|X|^{-1}\,\mathsf{I}\bigr) = |X|^{-1}|X| = 1$이므로 (2)의 (ii)에 의해 $\omega_X$는 상태벡터이다. (3)에 의해 $\bigl(\operatorname{Op}(\psi) \otimes \mathsf{I}_Y\bigr)\omega_Y$의 작용소는 $|Y|^{-1/2}\operatorname{Op}(\psi)$이다. 양쪽에 $|Y|^{1/2}$을 곱하고 (2)의 (i)을 쓴다.

(ii) (3)에 의해 $(A \otimes \mathsf{I}_X)\omega_X$의 작용소는 $|X|^{-1/2}A$이다. $Y = X$일 때 $(\mathsf{I} \otimes A^T)\omega_X$의 작용소는 $|X|^{-1/2}(A^T)^T = |X|^{-1/2}A$이다. 작용소가 같으므로 두 벡터는 같다.

(iii) (3)과 (1)의 (iv)에 의해 $(U \otimes \overline{U})\omega_X$의 작용소는 $|X|^{-1/2}U\,\overline{U}^T = |X|^{-1/2}UU^*$이고, R 의 (3)의 (ii)에 의해 $UU^* = \mathsf{I}$이다. 둘째 문장은 (2)의 (iv)를 $\omega_X$와 정규직교 기저 족 $(\overline{b_a})_{a \in A}$에 쓴 것이다. $\operatorname{Op}(\omega_X)\overline{\overline{b_a}} = |X|^{-1/2}b_a$이다.

(iv) (3), (i)과 (2)의 (ii)에 의해 왼쪽은 $\operatorname{tr}\bigl(|X|^{-1/2}AB^T \cdot |X|^{-1/2}\,\mathsf{I}\bigr) = |X|^{-1}\operatorname{tr}(AB^T)$이다.
:::

## 예시와 반례

:::example[$2 \times 3$ 표로 읽기]
$X = \mathbb{Z}_2$, $Y = \{1, 2, 3\}$이고 $\psi = \tfrac{1}{3}(2e_{(0,1)} + ie_{(0,3)} + 2e_{(1,2)})$라 합시다. $\operatorname{Op}(\psi)$의 행렬은
$$
\frac{1}{3}\begin{pmatrix} 2 & 0 & i \\ 0 & 2 & 0 \end{pmatrix}
$$
입니다. $\operatorname{Op}(\psi)\operatorname{Op}(\psi)^*$의 행렬은 대각성분이 $\tfrac{5}{9}$, $\tfrac{4}{9}$인 대각행렬이고, 대각합 $1$은 $\lVert \psi \rVert^2$입니다. $\psi$가 $u \otimes v$ 꼴이면 (2)의 (iii)에 의해 $\operatorname{Op}(\psi)$의 상은 $u$의 상수배로 이루어져야 합니다. 이 행렬의 첫째 열과 둘째 열은 서로 상수배가 아니므로 $\psi$는 그런 꼴이 아닙니다.
:::

:::example[첫째 자리의 작용소를 둘째 자리로 옮기기]
큐비트에서 $A = e_0e_1^*$라 합시다. $\omega_X = \tfrac{1}{\sqrt{2}}(e_{00} + e_{11})$이고 $(A \otimes \mathsf{I})\omega_X = \tfrac{1}{\sqrt{2}}e_{01}$입니다. $A^T = e_1e_0^*$이므로 $(\mathsf{I} \otimes A^T)\omega_X = \tfrac{1}{\sqrt{2}}e_{01}$로 같습니다. 전치하지 않고 $A$를 그대로 옮기면 $(\mathsf{I} \otimes A)\omega_X = \tfrac{1}{\sqrt{2}}e_{10}$이 되어 다릅니다.
:::

:::counterexample[켤레와 전치는 기저에 기댐]
큐비트에서 $b_0 = \tfrac{1}{\sqrt{2}}(e_0 + ie_1)$, $b_1 = \tfrac{1}{\sqrt{2}}(e_0 - ie_1)$은 정규직교 기저 족입니다. $b_0$을 이 기저로 적은 좌표는 $1$, $0$이고 켤레를 취해도 그대로입니다. 그러나 $\overline{b_0} = b_1$이므로 기준 기저에 관한 켤레는 $b_0$을 바꿉니다. 작용소에서도 $b_0b_1^*$를 이 기저의 성분으로 전치하면 $b_1b_0^*$가 되지만, (1)의 (iii)에 의해 $(b_0b_1^*)^T = \overline{b_1}(\overline{b_0})^* = b_0b_1^*$입니다.
:::

:::counterexample[자리의 개수가 다르면 유니터리 사상의 전치는 유니터리 사상이 아님]
$X = \{1\}$, $Y = \mathbb{Z}_2$이고 $B e_1 = e_0$이면 $B$는 유니터리 사상입니다. $B^T \in L(\mathbb{C}^Y, \mathbb{C}^X)$는 $e_0$을 $e_1$로, 단위벡터 $e_1 \in \mathbb{C}^Y$를 $0$으로 보내므로 노름을 보존하지 않습니다. (1)의 (v)에서 전치에만 $|X| = |Y|$를 요구한 까닭입니다. $\overline{B} = B$는 유니터리 사상입니다.
:::

## 확인 질문

:::check[$\psi \in \mathbb{C}^{X \times X}$가 맞바꿈 사상으로 바뀌지 않는다는 것을 $\operatorname{Op}(\psi)$로 말하면 무엇일까요?]
(3)의 둘째 문장에 의해 $U_\sigma\psi = \psi$인 것은 정확히 $\operatorname{Op}(\psi)^T = \operatorname{Op}(\psi)$일 때입니다. 곧 모든 $x$, $y$에서 $\psi(x, y) = \psi(y, x)$일 때입니다.
:::

:::check[$U$가 큐비트의 유니터리 사상일 때 $(U \otimes U)\omega_X = \omega_X$일까요?]
언제나 그렇지는 않습니다. (3)에 의해 이 식은 $UU^T = \mathsf{I}$와 같습니다. $U$의 성분이 모두 실수이면 $U^T = U^*$이므로 성립합니다. $U = e_0e_0^* + ie_1e_1^*$이면 $UU^T = e_0e_0^* - e_1e_1^*$이므로 성립하지 않습니다.
:::
