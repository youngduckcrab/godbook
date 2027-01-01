---
title: 로런츠 군
title_en: The Lorentz Group
aliases: [로런츠 변환, 로런츠 행렬, 특수 로런츠 군, "O(1, n)", "SO(1, n)", Lorentz group, Lorentz transformation, proper Lorentz group]
kind: definition
field: relativity
msc: ["83A05", "22E43", "20H20"]
level: undergrad
summary: 민코프스키 형식을 보존하는 (n+1) × (n+1) 행렬을 로런츠 변환이라 하고 그 전체를 로런츠 군 O(1, n)이라 한다. 닫힌 행렬군이고 행렬식은 1 이거나 −1 이며, 벡터의 종류와 직교 여공간을 지키고, 유사정규직교 기저를 유사정규직교 기저로 보낸다. 직교군 O(n)은 시간 축을 고정하는 부분군으로 들어 있다. 직교군과 달리 콤팩트가 아니다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, pseudo-orthonormal-basis, matrix-vector-product, standard-inner-product, invertible-matrix-over-a-domain, one-sided-inverse-of-square-matrix, determinant-of-product, determinant-of-transpose, determinant-of-triangular-matrix, linear-map-determined-by-basis, orthogonal-matrix, rotation-group, special-linear-group, closed-matrix-group, closed-set, continuous-map, matrix-space-metric, compact-space, subgroup-criteria, normal-subgroup, left-coset, lagrange-theorem, group-homomorphism, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses]
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.2.3절 Lorentz transformations, 식 (1.9)–(1.10)과 그 뒤의 Remark, p.8; 1.3절 Subgroups of the Lorentz group, 식 (1.14), p.9; 1.4.2절, p.12"
    checked: original
    note: "출처는 간격의 제곱을 지키는 좌표 변환의 행렬이 ΛᵗηΛ = η 를 만족한다는 것을 끌어내고 그런 행렬 전체를 로런츠 군으로 정의한다. 기호는 O(3, 1) 이고 d 차원에서는 O(d−1, 1) 이다. 이 항목은 시간을 앞에 적어 O(1, n) 으로 쓴다. 행렬식이 1 이거나 −1 이라는 것과 회전이 들어 있다는 것은 p.9 에 있고, 부스트 때문에 콤팩트가 아닌 부분군이 들어 있다는 말은 p.12 에 있다. 확인 질문 '로런츠 변환의 행도 유사정규직교 기저인가?'는 (1.10) 뒤의 Remark 와 같은 대상이다."
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절, Definition 2, p.5; 2.4절, 식 (14), p.10"
    checked: original
    note: "출처는 로런츠 군의 원소를 g(f(v), f(w)) = g(v, w) 인 선형사상으로 말한다. (1)의 (나)에 해당한다. 반례 '빛꼴 벡터를 빛꼴 벡터로 보내는 것만으로는 모자란다'는 (14)의 확대 변환과 같은 대상이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/LorentzGroup/Basic.lean:48, 71, 106, 163, 179; Physlib/Relativity/LorentzGroup/Proper.lean:35"
    checked: original
    note: "Basic.lean:48 은 정의이고 106 은 그것이 ΛᵀηΛ = η 와 같다는 것, 71 은 전치행렬도 군에 든다는 것, 163 은 닫힌집합이라는 것, 179 는 역행렬의 식, Proper.lean:35 는 행렬식의 값에 관한 것이다. 형식의 부호가 반대여도 보존하는 행렬은 같다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.1절 The Lorentz and the Galilei group, 식 (32), p.13"
    checked: original
    note: "반례 '행렬식이 1이어도 로런츠 변환이 아닐 수 있다'의 행렬은 (32)의 갈릴레이 변환에서 회전이 없는 경우와 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 행렬 $J = \operatorname{diag}(-1, 1, \dots, 1)$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]]의 것이다. 벡터의 종류는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 부분공간의 종류와 $W^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. $GL_{n+1}(\mathbb{R})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]], 닫힌 행렬군은 [[closed-matrix-group|닫힌 행렬군]]의 것이다.

**나누어 적은 행렬.** $a$가 실수이고 $\mathbf{b}, \mathbf{c} \in \mathbb{R}^n$이며 $D$가 $n \times n$ 실행렬일 때
$$
A = \begin{pmatrix} a & \mathbf{b}^T \\ \mathbf{c} & D \end{pmatrix}
$$
는 $A_{0,0} = a$, $A_{0,k} = b_k$, $A_{j,0} = c_j$, $A_{j,k} = D_{j,k}$($j, k \in \{1, \dots, n\}$)인 $(n+1) \times (n+1)$ 행렬이다. 곧 모든 $x = (x_0, \mathbf{x})$에서
$$
Ax = (a x_0 + \langle \mathbf{b}, \mathbf{x} \rangle,\ x_0 \mathbf{c} + D\mathbf{x})
$$
인 행렬이다. 여기서 $\mathbf{b}^T$는 벡터 $\mathbf{b}$를 한 행으로 적는다는 표시이다. $\mathbf{b} = \mathbf{c} = \mathbf{0}$이면 $\operatorname{diag}(a, D)$로 쓴다. 또 $\mathbf{b}\mathbf{c}^T$는 $(j, k)$ 성분이 $b_j c_k$인 $n \times n$ 행렬이고 $(\mathbf{b}\mathbf{c}^T)\mathbf{x} = \langle \mathbf{c}, \mathbf{x} \rangle \mathbf{b}$이다.

**로런츠 군.**
$$
\begin{aligned}
\operatorname{O}(1, n) = \{&\Lambda \in M_{(n+1) \times (n+1)}(\mathbb{R}) \\
&: \Lambda^T J \Lambda = J\}
\end{aligned}
$$
를 **로런츠 군**(Lorentz group)이라 하고 그 원소를 **로런츠 변환**(Lorentz transformation)이라 한다. 행렬식이 $1$인 로런츠 변환 전체의 집합을 $\operatorname{SO}(1, n)$으로 쓴다. 기호 $\operatorname{O}$와 $\operatorname{SO}$에는 늘 $(1, n)$을 붙여 직교군 $\operatorname{O}(n)$과 구별한다.

1. (같은 말) $(n+1) \times (n+1)$ 실행렬 $\Lambda$에 대하여 다음 넷은 서로 같은 말이다.
   - (가) $\Lambda \in \operatorname{O}(1, n)$이다.
   - (나) 모든 $x, y \in \mathbb{R}^{1+n}$에서 $\eta(\Lambda x, \Lambda y) = \eta(x, y)$이다.
   - (다) 모든 $x \in \mathbb{R}^{1+n}$에서 $q(\Lambda x) = q(x)$이다.
   - (라) $\Lambda e_0, \dots, \Lambda e_n$이 [[pseudo-orthonormal-basis|유사정규직교 기저]]이다.
2. (닫힌 행렬군) $\operatorname{O}(1, n)$은 $GL_{n+1}(\mathbb{R})$의 부분군이고 $M_{(n+1) \times (n+1)}(\mathbb{R})$의 닫힌집합이다. 따라서 닫힌 행렬군이다. $\Lambda \in \operatorname{O}(1, n)$이면 $\Lambda^{-1} = J \Lambda^T J$이고 $\Lambda^T \in \operatorname{O}(1, n)$이다.
3. (행렬식) $\Lambda \in \operatorname{O}(1, n)$이면 $\det \Lambda$는 $1$이거나 $-1$이다. $\operatorname{SO}(1, n)$은 $\operatorname{O}(1, n)$의 [[normal-subgroup|정규부분군]]이고 지표는 $2$이며 닫힌 행렬군이다.
4. (종류와 직교 여공간) $\Lambda \in \operatorname{O}(1, n)$이라 하자. $x$와 $\Lambda x$는 같은 종류이다. 곧 하나가 시간꼴이면 다른 하나도 시간꼴이고, 빛꼴과 공간꼴에서도 그렇다. $W$가 $\mathbb{R}^{1+n}$의 부분공간이면 $\Lambda(W) = \{\Lambda w : w \in W\}$는 $W$와 차원과 종류가 같은 부분공간이고 $\Lambda(W^{\perp}) = \Lambda(W)^{\perp}$이다.
5. (기저를 기저로) $f_0, \dots, f_n$과 $g_0, \dots, g_n$이 유사정규직교 기저이면 모든 $\mu \in \{0, \dots, n\}$에서 $\Lambda f_\mu = g_\mu$인 $(n+1) \times (n+1)$ 실행렬 $\Lambda$가 꼭 하나 있고, $\Lambda \in \operatorname{O}(1, n)$이다.
6. (회전) $Q \in \operatorname{O}(n)$에서의 값이 $\operatorname{diag}(1, Q)$인 함수는 $\operatorname{O}(n)$에서 $\operatorname{O}(1, n)$으로 가는 단사인 군 준동형이고, 그 상은 $\{\Lambda \in \operatorname{O}(1, n) : \Lambda e_0 = e_0\}$이다. $\det \operatorname{diag}(1, Q) = \det Q$이다.
7. (콤팩트가 아니다) $\operatorname{O}(1, n)$과 $\operatorname{SO}(1, n)$은 [[compact-space|콤팩트]]가 아니다.
8. ($n = 1$) $\operatorname{O}(1, 1)$은 실수 $\chi$와 $\varepsilon \in \{1, -1\}$에 대한
   $$
   \begin{aligned}
   A_{\varepsilon, \chi} &= \varepsilon \begin{pmatrix} \cosh \chi & \sinh \chi \\ \sinh \chi & \cosh \chi \end{pmatrix}, \\
   B_{\varepsilon, \chi} &= \varepsilon \begin{pmatrix} \cosh \chi & -\sinh \chi \\ \sinh \chi & -\cosh \chi \end{pmatrix}
   \end{aligned}
   $$
   전체의 집합이다. $\det A_{\varepsilon, \chi} = 1$이고 $\det B_{\varepsilon, \chi} = -1$이다. 어느 꼴인지와 $\varepsilon$, $\chi$는 행렬마다 하나로 정해진다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, the matrix $J = \operatorname{diag}(-1, 1, \dots, 1)$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space. $GL_{n+1}(\mathbb{R})$ is the group of invertible matrices, $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ are the orthogonal group and the rotation group, and closed matrix groups are closed subgroups of the general linear group.

**Partitioned matrices.** For a real number $a$, vectors $\mathbf{b}, \mathbf{c} \in \mathbb{R}^n$ and a real $n \times n$ matrix $D$,
$$
A = \begin{pmatrix} a & \mathbf{b}^T \\ \mathbf{c} & D \end{pmatrix}
$$
is the $(n+1) \times (n+1)$ matrix with $A_{0,0} = a$, $A_{0,k} = b_k$, $A_{j,0} = c_j$, $A_{j,k} = D_{j,k}$ for $j, k \in \{1, \dots, n\}$. In other words,
$$
Ax = (a x_0 + \langle \mathbf{b}, \mathbf{x} \rangle,\ x_0 \mathbf{c} + D\mathbf{x})
$$
for all $x = (x_0, \mathbf{x})$. Here $\mathbf{b}^T$ indicates that the vector $\mathbf{b}$ is written as a row. If $\mathbf{b} = \mathbf{c} = \mathbf{0}$ we write $\operatorname{diag}(a, D)$. Moreover $\mathbf{b}\mathbf{c}^T$ is the $n \times n$ matrix with $(j, k)$ entry $b_j c_k$, so that $(\mathbf{b}\mathbf{c}^T)\mathbf{x} = \langle \mathbf{c}, \mathbf{x} \rangle \mathbf{b}$.

**The Lorentz group.** The set
$$
\begin{aligned}
\operatorname{O}(1, n) = \{&\Lambda \in M_{(n+1) \times (n+1)}(\mathbb{R}) \\
&: \Lambda^T J \Lambda = J\}
\end{aligned}
$$
is called the **Lorentz group**, and its elements are called **Lorentz transformations**. The set of Lorentz transformations of determinant $1$ is written $\operatorname{SO}(1, n)$. The symbols $\operatorname{O}$ and $\operatorname{SO}$ always carry $(1, n)$ here, to distinguish them from the orthogonal group $\operatorname{O}(n)$.

1. (Equivalent conditions) For a real $(n+1) \times (n+1)$ matrix $\Lambda$ the following four are equivalent.
   - (a) $\Lambda \in \operatorname{O}(1, n)$.
   - (b) $\eta(\Lambda x, \Lambda y) = \eta(x, y)$ for all $x, y \in \mathbb{R}^{1+n}$.
   - (c) $q(\Lambda x) = q(x)$ for all $x \in \mathbb{R}^{1+n}$.
   - (d) $\Lambda e_0, \dots, \Lambda e_n$ is a pseudo-orthonormal basis.
2. (Closed matrix group) $\operatorname{O}(1, n)$ is a subgroup of $GL_{n+1}(\mathbb{R})$ and a closed subset of $M_{(n+1) \times (n+1)}(\mathbb{R})$. Hence it is a closed matrix group. If $\Lambda \in \operatorname{O}(1, n)$, then $\Lambda^{-1} = J \Lambda^T J$ and $\Lambda^T \in \operatorname{O}(1, n)$.
3. (Determinant) If $\Lambda \in \operatorname{O}(1, n)$, then $\det \Lambda$ is $1$ or $-1$. $\operatorname{SO}(1, n)$ is a normal subgroup of $\operatorname{O}(1, n)$ of index $2$ and is a closed matrix group.
4. (Types and orthogonal complements) Let $\Lambda \in \operatorname{O}(1, n)$. Then $x$ and $\Lambda x$ are of the same type: if one is timelike so is the other, and likewise for lightlike and spacelike. If $W$ is a subspace of $\mathbb{R}^{1+n}$, then $\Lambda(W) = \{\Lambda w : w \in W\}$ is a subspace of the same dimension and type as $W$, and $\Lambda(W^{\perp}) = \Lambda(W)^{\perp}$.
5. (Bases to bases) If $f_0, \dots, f_n$ and $g_0, \dots, g_n$ are pseudo-orthonormal bases, there is exactly one real $(n+1) \times (n+1)$ matrix $\Lambda$ with $\Lambda f_\mu = g_\mu$ for all $\mu \in \{0, \dots, n\}$, and $\Lambda \in \operatorname{O}(1, n)$.
6. (Rotations) The function with value $\operatorname{diag}(1, Q)$ at $Q \in \operatorname{O}(n)$ is an injective group homomorphism from $\operatorname{O}(n)$ to $\operatorname{O}(1, n)$, and its image is $\{\Lambda \in \operatorname{O}(1, n) : \Lambda e_0 = e_0\}$. We have $\det \operatorname{diag}(1, Q) = \det Q$.
7. (Not compact) $\operatorname{O}(1, n)$ and $\operatorname{SO}(1, n)$ are not compact.
8. ($n = 1$) $\operatorname{O}(1, 1)$ is the set of all matrices
   $$
   \begin{aligned}
   A_{\varepsilon, \chi} &= \varepsilon \begin{pmatrix} \cosh \chi & \sinh \chi \\ \sinh \chi & \cosh \chi \end{pmatrix}, \\
   B_{\varepsilon, \chi} &= \varepsilon \begin{pmatrix} \cosh \chi & -\sinh \chi \\ \sinh \chi & -\cosh \chi \end{pmatrix}
   \end{aligned}
   $$
   for real numbers $\chi$ and $\varepsilon \in \{1, -1\}$. We have $\det A_{\varepsilon, \chi} = 1$ and $\det B_{\varepsilon, \chi} = -1$. Which of the two forms occurs, the sign $\varepsilon$ and the number $\chi$ are determined by the matrix.
:::

## 직관

직교행렬은 길이를 지키는 선형 변환이고, 식으로는 $Q^T Q = I_n$입니다. 길이 대신 민코프스키 형식을 지키라고 하면 가운데에 $J$가 끼어 $\Lambda^T J \Lambda = J$가 됩니다. 로런츠 군은 이렇게 직교군의 정의에서 내적만 바꾼 것입니다.

두 관찰자가 같은 시공간의 점에 서로 다른 좌표를 매긴다고 해 봅시다. 빛이 닿을 수 있는지를 재는 수 $q$가 두 좌표에서 같다면, 좌표를 바꾸는 선형 변환은 로런츠 변환입니다. (5)는 거꾸로 유사정규직교 기저, 곧 시간 축과 공간 축을 고르는 방법마다 로런츠 변환이 하나씩 있다고 말합니다.

(7)은 직교군과 크게 다른 점입니다. 직교행렬의 열은 길이가 $1$이어서 성분이 커질 수 없지만, 유사정규직교 기저의 벡터는 쌍곡선 위를 얼마든지 멀리 갈 수 있습니다. (8)의 $\cosh \chi$에는 위쪽 한계가 없습니다.

## 성질의 증명

:::proof
"형식의 ($k$)"는 [[minkowski-form|민코프스키 공간]], "기저의 ($k$)"는 [[pseudo-orthonormal-basis|유사정규직교 기저]], "거리의 ($k$)"는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 번호이다. 나누어 적은 행렬의 곱 $Ax$의 식은 [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에서 첫 항을 뗀 것이다.

**(1)의 증명.** 형식의 (1)과 [[standard-inner-product|표준내적]]의 (4)에 의해 $\eta(\Lambda x, \Lambda y) = \langle \Lambda x, J \Lambda y \rangle = \langle x, \Lambda^T J \Lambda y \rangle$이고 $\eta(x, y) = \langle x, Jy \rangle$이다. 따라서 (나)는 모든 $y$에서 $\Lambda^T J \Lambda y = Jy$라는 것과 같고, 행렬과 벡터의 곱의 (5)에 의해 (가)와 같다. (나)에서 $y = x$로 두면 (다)이다. (다)이면 형식의 (3)에 의해
$$
\begin{aligned}
&\eta(\Lambda x, \Lambda y) \\
&\ = \tfrac{1}{2}\bigl(q(\Lambda(x + y)) - q(\Lambda x) - q(\Lambda y)\bigr) \\
&\ = \tfrac{1}{2}\bigl(q(x + y) - q(x) - q(y)\bigr) \\
&\ = \eta(x, y)
\end{aligned}
$$
이므로 (나)이다. $\Lambda e_\mu$는 $\Lambda$의 열이므로 (가)와 (라)는 기저의 (2)에 의해 같다.

**(2)의 증명.** $\Lambda^T J \Lambda = J$의 왼쪽에 $J$를 곱하면 $(J \Lambda^T J)\Lambda = I_{n+1}$이다. [[one-sided-inverse-of-square-matrix|정사각행렬의 한쪽 역]]의 (1)에 의해 $\Lambda$는 가역이고 $\Lambda^{-1} = J \Lambda^T J$이며 $\Lambda J \Lambda^T J = I_{n+1}$이다. 마지막 식의 오른쪽에 $J$를 곱하면 $\Lambda J \Lambda^T = J$이고, 이것은 $\Lambda^T \in \operatorname{O}(1, n)$이라는 뜻이다. (나)에 의해 $I_{n+1} \in \operatorname{O}(1, n)$이고 $\operatorname{O}(1, n)$의 두 원소의 곱도 $\operatorname{O}(1, n)$에 든다. (나)에 $\Lambda^{-1}x$, $\Lambda^{-1}y$를 넣으면 $\Lambda^{-1}$도 든다. 따라서 [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 부분군이다. 거리의 (4)의 (i)에 의해 $A$에서의 값이 $A^T J A$인 함수는 [[continuous-map|연속]]이고 $\{J\}$는 [[closed-set|닫힌집합]]이므로 그 역상 $\operatorname{O}(1, n)$은 닫힌집합이다. [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 닫힌 행렬군이다.

**(3)의 증명.** $\det J = -1$이므로 [[determinant-of-product|곱의 행렬식]]과 [[determinant-of-transpose|전치행렬의 행렬식]]에 의해 $(\det \Lambda)^2 \cdot (-1) = -1$이고 $\det \Lambda$는 $1$이거나 $-1$이다. $\operatorname{SO}(1, n)$은 $\operatorname{O}(1, n)$에서 $\mathbb{R}$의 $0$이 아닌 수의 곱셈군으로 가는 [[group-homomorphism|군 준동형]] $\det$의 핵이므로 [[normal-subgroup|정규부분군]]의 (4)에 의해 정규부분군이다. $\Lambda, \Lambda' \in \operatorname{O}(1, n)$에 대하여 $\Lambda^{-1}\Lambda' \in \operatorname{SO}(1, n)$인 것은 정확히 $\det \Lambda = \det \Lambda'$일 때이므로 [[left-coset|잉여류]]의 (3)에 의해 왼쪽 잉여류는 행렬식의 값으로 갈린다. $I_{n+1}$과 $J$의 행렬식이 $1$과 $-1$이므로 [[lagrange-theorem|지표]]는 $2$이다. $\operatorname{SO}(1, n) = \operatorname{O}(1, n) \cap SL_{n+1}(\mathbb{R})$이고 [[special-linear-group|특수선형군]]의 (1)에 의해 $SL_{n+1}(\mathbb{R})$는 닫힌 행렬군이므로, 닫힌 행렬군의 (3)의 (i)에 의해 $\operatorname{SO}(1, n)$도 닫힌 행렬군이다.

**(4)의 증명.** (1)의 (다)에 의해 $q(\Lambda x) = q(x)$이고 $\Lambda$는 가역이므로 $\Lambda x = 0$인 것은 정확히 $x = 0$일 때이다. 종류는 $q$의 부호와 영벡터인지로 정해지므로 같다. $\Lambda$가 가역이므로 $\Lambda(W)$는 $W$와 차원이 같은 부분공간이고, 그 안의 벡터의 종류가 $W$의 것과 같으므로 부분공간의 종류도 같다. $y \in W^{\perp}$인 것은 모든 $w \in W$에서 $\eta(w, y) = 0$인 것이고, (나)에 의해 모든 $w \in W$에서 $\eta(\Lambda w, \Lambda y) = 0$, 곧 $\Lambda y \in \Lambda(W)^{\perp}$인 것과 같다. $\Lambda$는 전사이므로 $\Lambda(W^{\perp}) = \Lambda(W)^{\perp}$이다.

**(5)의 증명.** 기저의 (1)에 의해 $f_0, \dots, f_n$은 기저이므로, [[linear-map-determined-by-basis|기저에서의 값으로 정해지는 선형사상]]에 의해 $f_\mu$를 $g_\mu$로 보내는 선형사상이 꼭 하나 있고, 그런 행렬 $\Lambda$가 꼭 하나 있다. $x = a_0 f_0 + \cdots + a_n f_n$이면 $\Lambda x = a_0 g_0 + \cdots + a_n g_n$이고, 기저의 (1)에 의해 $q(\Lambda x) = -a_0^2 + a_1^2 + \cdots + a_n^2 = q(x)$이다. (1)의 (다)에 의해 $\Lambda \in \operatorname{O}(1, n)$이다.

**(6)의 증명.** $Q \in \operatorname{O}(n)$이면 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $q(\operatorname{diag}(1, Q)x) = -x_0^2 + \lVert Q\mathbf{x} \rVert^2 = q(x)$이므로 $\operatorname{diag}(1, Q) \in \operatorname{O}(1, n)$이고 $e_0$을 고정한다. $\operatorname{diag}(1, Q)\operatorname{diag}(1, Q')x = (x_0, QQ'\mathbf{x})$이므로 곱을 보존하고, $Q$가 다르면 값도 다르다. 거꾸로 $\Lambda \in \operatorname{O}(1, n)$이고 $\Lambda e_0 = e_0$이면 (4)에 의해 $\Lambda$는 $e_0^{\perp} = \{x : x_0 = 0\}$을 자기 자신으로 보낸다. 따라서 $\Lambda$의 첫 열은 $e_0$이고 나머지 열의 시간 성분은 $0$이므로 $\Lambda = \operatorname{diag}(1, Q)$인 $n \times n$ 행렬 $Q$가 있다. 모든 $\mathbf{x} \in \mathbb{R}^n$에서 $\lVert Q\mathbf{x} \rVert^2 = q(\Lambda(0, \mathbf{x})) = q(0, \mathbf{x}) = \lVert \mathbf{x} \rVert^2$이므로 $Q \in \operatorname{O}(n)$이다. 행렬식은 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (1)에서 나온다.

**(7)의 증명.** 실수 $\chi$에 대하여 $f_0 = \cosh \chi\, e_0 + \sinh \chi\, e_1$, $f_1 = \sinh \chi\, e_0 + \cosh \chi\, e_1$로 두고 $j \ge 2$이면 $f_j = e_j$로 둔다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)에 의해 $q(f_0) = -1$, $q(f_1) = 1$이고 $\eta(f_0, f_1) = 0$이므로 이것은 유사정규직교 기저이고, 이것을 차례로 열로 갖는 행렬 $\Lambda_\chi$는 (1)에 의해 로런츠 변환이다. 같은 항목의 (5)의 덧셈 공식에 의해 $\Lambda_{\chi/2}\Lambda_{\chi/2} = \Lambda_\chi$이므로 $\det \Lambda_\chi = (\det \Lambda_{\chi/2})^2 > 0$이고, (3)에 의해 $\Lambda_\chi \in \operatorname{SO}(1, n)$이다. 거리의 (3)의 (i)에 의해 $\lVert \Lambda_\chi \rVert_F \ge \cosh \chi$이고, $2\cosh \chi \ge \exp(\chi) > \chi$이므로 $\cosh \chi$는 어떤 실수보다도 커질 수 있다. 거리의 (5)의 (ii)에 의해 두 군은 콤팩트가 아니다.

**(8)의 증명.** $\Lambda = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$라 하자. (1)의 (라)에 의해 $\Lambda \in \operatorname{O}(1, 1)$인 것은 정확히 $a^2 - c^2 = 1$, $d^2 - b^2 = 1$, $ab = cd$일 때이다. 적힌 행렬이 이것을 만족하는 것은 쌍곡코사인과 쌍곡사인의 (2)에서 나온다. 거꾸로 세 등식이 성립한다고 하자. $a^2 \ge 1$이므로 $a \ne 0$이다. $a$의 부호를 $\varepsilon$이라 하고, [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (5)에 의해 $\sinh \chi = \varepsilon c$인 하나뿐인 실수 $\chi$를 잡으면 $\varepsilon a > 0$이고 $(\varepsilon a)^2 = 1 + (\sinh \chi)^2 = (\cosh \chi)^2$이므로 $\varepsilon a = \cosh \chi$이다. $b = cd/a$를 둘째 등식에 넣으면 $d^2(a^2 - c^2) = a^2$, 곧 $d^2 = a^2$이다. $d = a$이면 $b = c$이고 $d = -a$이면 $b = -c$이다. 두 경우가 $A_{\varepsilon, \chi}$와 $B_{\varepsilon, \chi}$이다. $a \ne 0$이므로 두 경우는 겹치지 않고, $\varepsilon$은 $a$의 부호, $\chi$는 $\varepsilon c$로 정해진다. 행렬식은 $ad - bc$를 계산한 것이다.
:::

## 예시와 반례

:::example[성분이 유리수인 로런츠 변환]
$n = 1$에서
$$
\Lambda = \frac{1}{4}\begin{pmatrix} 5 & 3 \\ 3 & 5 \end{pmatrix}
$$
를 봅시다. 열은 $\frac{1}{4}(5, 3)$과 $\frac{1}{4}(3, 5)$이고 $q$의 값이 $-1$과 $1$이며 서로 직교하므로 로런츠 변환입니다. $\det \Lambda = \frac{1}{16}(25 - 9) = 1$입니다. (2)에 의해 역행렬은 $J\Lambda^T J = \frac{1}{4}\begin{pmatrix} 5 & -3 \\ -3 & 5 \end{pmatrix}$이고, 곱하면 $\frac{1}{16}\begin{pmatrix} 25 - 9 & 0 \\ 0 & 25 - 9 \end{pmatrix}$로 단위행렬입니다. (8)의 꼴로는 $\cosh \chi = \frac{5}{4}$, $\sinh \chi = \frac{3}{4}$이고 $\exp(\chi) = 2$입니다.
:::

:::example[로런츠 변환이면서 직교행렬인 것]
$\Lambda$가 $\Lambda^T J \Lambda = J$와 $\Lambda^T \Lambda = I_{n+1}$을 모두 만족하면 $\Lambda^T = \Lambda^{-1}$이므로 $J\Lambda = \Lambda J$입니다. $J$와 교환하는 행렬은 $\operatorname{diag}(a, Q)$ 꼴이고, 여기에 직교행렬이라는 조건을 넣으면 $a$는 $1$이거나 $-1$이고 $Q \in \operatorname{O}(n)$입니다. 나머지 로런츠 변환은 저마다 어떤 벡터의 표준내적의 길이를 바꿉니다.
:::

:::counterexample[행렬식이 1이어도 로런츠 변환이 아닐 수 있다]
$n = 1$에서 $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$의 행렬식은 $1$이지만 첫 열 $(1, 1)$은 빛꼴이므로 로런츠 변환이 아닙니다. 이 행렬은 시각 $x_0$은 그대로 두고 위치만 $x_1 + x_0$으로 바꿉니다. 뉴턴 역학에서 쓰는 등속 운동의 좌표 바꿈이 이런 꼴입니다.
:::

:::counterexample[빛꼴 벡터를 빛꼴 벡터로 보내는 것만으로는 모자란다]
$\Lambda = 2I_{n+1}$은 빛꼴 벡터를 빛꼴 벡터로, 시간꼴 벡터를 시간꼴 벡터로 보냅니다. 그러나 $q(\Lambda x) = 4q(x)$이므로 로런츠 변환이 아닙니다. (4)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[$-I_{n+1}$은 로런츠 변환인가? $\operatorname{SO}(1, n)$에 드는가?]
$q(-x) = q(x)$이므로 로런츠 변환입니다. 행렬식은 $(-1)^{n+1}$이므로 $n$이 홀수일 때, 예컨대 $n = 1$이나 $n = 3$일 때 $\operatorname{SO}(1, n)$에 들고 $n$이 짝수이면 들지 않습니다.
:::

:::check[로런츠 변환의 행도 유사정규직교 기저인가?]
그렇습니다. $\Lambda$의 행은 $\Lambda^T$의 열이고, (2)에 의해 $\Lambda^T$도 로런츠 변환이므로 (1)의 (라)를 쓰면 됩니다.
:::
