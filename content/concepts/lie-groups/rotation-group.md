---
title: 직교군과 회전군
title_en: The Orthogonal Group and the Rotation Group
aliases: [직교군, 회전군, 특수직교군, 회전행렬, orthogonal group, special orthogonal group, rotation group]
kind: definition
field: lie-groups
msc: ["22E15", "15B10"]
level: undergrad
summary: n × n 직교행렬 전체의 군을 직교군 O(n), 그 가운데 행렬식이 1 인 것 전체의 군을 회전군 SO(n)이라 한다. 둘 다 행렬 전체의 공간에서 닫혀 있는 닫힌 행렬군이고 모든 원소의 노름이 √n 이다. SO(n)은 O(n)의 지표가 2 인 정규부분군이다. SO(2)는 절댓값이 1 인 복소수의 군과 같은 군이고, SO(3)의 원소는 셋째 열이 앞의 두 열의 외적인 정규직교 열로 정해진다.
requires: [orthogonal-matrix, determinant-over-a-commutative-ring, matrix-space-metric, special-linear-group, closed-matrix-group, normal-subgroup, unit-circle-parametrization, group-isomorphism, homeomorphism, orthonormal-list, cross-product, realification-of-complex-matrices, subgroup-criteria, left-coset, lagrange-theorem, index-two-subgroup-is-normal, orthogonal-matrices-2x2, cosine-and-sine, positively-oriented-orthonormal-basis]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 2.3 The orthogonal and special orthogonal groups, O(n) and SO(n), p.10–11; 2장 3.1 Examples of compact groups, p.15; 2장 8절 연습문제 2, p.22, 연습문제 6, p.23; 7장 Cumulative exercises 3 a), p.119"
    checked: original
    note: "출처는 직교행렬을 열이 정규직교인 행렬로 정의하고, 직교행렬의 행렬식이 1 이거나 −1 이며 O(n) 과 SO(n) 이 닫힌 행렬군임을 보인다. p.15 는 열이 단위벡터이므로 성분의 절댓값이 1 이하라는 것으로 유계임을 보인다. 이 항목은 노름의 값 √n 으로 적는다. 연습문제 2 는 AᵗʳA = I 가 내적을 보존하는 것과 같음을 보이라고 한다. 연습문제 6 은 각이 θ 인 회전의 행렬이 SO(2) 에 들고, SO(2) 의 원소가 모두 그 꼴이며, O(2) 의 원소는 두 꼴 가운데 하나임을 보이라고 한다. (4)가 이것을 포함한다. 출처 p.11 은 O(n) 에서 SO(n) 의 원소가 기하로는 회전이라고 적는다. 7장의 문제 3 a)는 행렬식이 −1 인 O(2) 의 원소가 고윳값 1, −1 에 대한 서로 직교하는 실고유벡터를 가짐을 보이라고 한다. (4)의 (ii)의 행렬에 관한 것이다."
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups, Definition 1.1 뒤의 예, p.3; 1.3절 Lie-group homomorphisms, p.11"
    checked: original
    note: "출처는 직교군 O_d(ℝ) 를 행렬 리 군의 예로 든다. p.11 은 O₂(ℝ) 를 각이 θ 인 회전의 행렬과 그 −1 배 전체로 적는다. −1 배도 회전의 행렬이므로 그 집합은 (4)의 SO(2) 이고, 행렬식이 −1 인 (4)의 (ii)의 원소는 들어 있지 않다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $n \times n$ [[orthogonal-matrix|직교행렬]]은 $Q^T Q = I_n$인 실행렬 $Q$이다. 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]], $SL_n(\mathbb{R})$는 [[special-linear-group|특수선형군]], 닫힌 행렬군은 [[closed-matrix-group|닫힌 행렬군]]의 것이다.

$n \times n$ 직교행렬 전체의 집합을 $\operatorname{O}(n)$으로 쓰고 **직교군**(orthogonal group)이라 한다.
$$
\begin{aligned}
\operatorname{SO}(n) &= \operatorname{O}(n) \cap SL_n(\mathbb{R}) \\
&= \{Q \in \operatorname{O}(n) : \det Q = 1\}
\end{aligned}
$$
을 **회전군** 또는 **특수직교군**(special orthogonal group)이라 하고, 그 원소를 $n \times n$ **회전행렬**이라 한다. 기호 $\operatorname{O}$와 $\operatorname{SO}$는 늘 $(n)$을 붙여 쓴다. 이것은 영행렬 $O$와 다른 기호이다.

1. (닫힌 행렬군) $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 $M_{n \times n}(\mathbb{R})$에서 닫힌집합이고 $\mathbb{R}$ 위의 닫힌 행렬군이다. 모든 $Q \in \operatorname{O}(n)$에서 $\lVert Q \rVert_F = \sqrt{n}$이고 $Q^{-1} = Q^T$이다.
2. (지표 $2$) $\operatorname{SO}(n)$은 $\operatorname{O}(n)$의 [[normal-subgroup|정규부분군]]이고 그 지표는 $2$이다. $D = \operatorname{diag}(-1, 1, \dots, 1)$이라 하면($n = 1$이면 $D = (-1)$)
   $$
   \begin{aligned}
   &\operatorname{O}(n) - \operatorname{SO}(n) \\
   &\quad = \{Q \in \operatorname{O}(n) : \det Q = -1\} \\
   &\quad = \{DQ : Q \in \operatorname{SO}(n)\}
   \end{aligned}
   $$
   이다.
3. ($n = 1$) $\operatorname{O}(1) = \{(1), (-1)\}$이고 $\operatorname{SO}(1) = \{(1)\}$이다.
4. ($n = 2$) $\mathbb{T}$는 절댓값이 $1$인 복소수의 군 [[unit-circle-parametrization|원 𝕋]]이고 $\mathbb{C}$의 부분공간 위상을 준다.
   - (i) $z = a + bi$($a$, $b$는 실수)에서의 값이 $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$인 함수는 $\mathbb{T}$에서 $\operatorname{SO}(2)$로 가는 군의 [[group-isomorphism|동형사상]]이면서 [[homeomorphism|위상동형사상]]이다. 따라서 $\operatorname{SO}(2)$는 아벨군이고, 실수 $\theta$에 대하여 $\exp(i\theta)$에서의 값은
     $$
     \begin{pmatrix} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{pmatrix}
     $$
     이며 $\operatorname{SO}(2)$의 모든 원소는 이 꼴이다.
   - (ii) $\operatorname{O}(2) - \operatorname{SO}(2)$는 $a^2 + b^2 = 1$인 실수 $a$, $b$에 대한 행렬 $\begin{pmatrix} a & b \\ b & -a \end{pmatrix}$ 전체의 집합이고, 그 원소 $Q$는 모두 $Q^2 = I_2$이다.
5. ($n = 3$) $A \in M_{3 \times 3}(\mathbb{R})$의 열을 차례로 $\mathbf{a}_1$, $\mathbf{a}_2$, $\mathbf{a}_3$이라 하자. $A \in \operatorname{SO}(3)$인 것은 정확히 $\mathbf{a}_1, \mathbf{a}_2$가 [[orthonormal-list|정규직교 열]]이고 $\mathbf{a}_3 = \mathbf{a}_1 \times \mathbf{a}_2$일 때이다. 여기서 $\times$는 [[cross-product|외적]]이다.
:::

:::english
Let $n$ be a natural number. An $n \times n$ orthogonal matrix is a real matrix $Q$ with $Q^T Q = I_n$. The determinant $\det$, the norm $\lVert \cdot \rVert_F$ with its metric, the group $SL_n(\mathbb{R})$ and closed matrix groups are those of the corresponding entries.

The set of all $n \times n$ orthogonal matrices is written $\operatorname{O}(n)$ and called the **orthogonal group**.
$$
\begin{aligned}
\operatorname{SO}(n) &= \operatorname{O}(n) \cap SL_n(\mathbb{R}) \\
&= \{Q \in \operatorname{O}(n) : \det Q = 1\}
\end{aligned}
$$
is called the **rotation group** or **special orthogonal group**, and its elements are called $n \times n$ **rotation matrices**. The symbols $\operatorname{O}$ and $\operatorname{SO}$ are always written with $(n)$. They are different from the zero matrix $O$.

1. (Closed matrix groups) $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ are closed in $M_{n \times n}(\mathbb{R})$ and are closed matrix groups over $\mathbb{R}$. For all $Q \in \operatorname{O}(n)$, $\lVert Q \rVert_F = \sqrt{n}$ and $Q^{-1} = Q^T$.
2. (Index $2$) $\operatorname{SO}(n)$ is a normal subgroup of $\operatorname{O}(n)$ and its index is $2$. With $D = \operatorname{diag}(-1, 1, \dots, 1)$ ($D = (-1)$ if $n = 1$),
   $$
   \begin{aligned}
   &\operatorname{O}(n) - \operatorname{SO}(n) \\
   &\quad = \{Q \in \operatorname{O}(n) : \det Q = -1\} \\
   &\quad = \{DQ : Q \in \operatorname{SO}(n)\}.
   \end{aligned}
   $$
3. ($n = 1$) $\operatorname{O}(1) = \{(1), (-1)\}$ and $\operatorname{SO}(1) = \{(1)\}$.
4. ($n = 2$) Let $\mathbb{T}$ be the circle group of complex numbers of modulus $1$, with the subspace topology of $\mathbb{C}$.
   - (i) The function whose value at $z = a + bi$ ($a$, $b$ real) is $\begin{pmatrix} a & -b \\ b & a \end{pmatrix}$ is both a group isomorphism from $\mathbb{T}$ to $\operatorname{SO}(2)$ and a homeomorphism. Hence $\operatorname{SO}(2)$ is abelian; for a real number $\theta$ the value at $\exp(i\theta)$ is
     $$
     \begin{pmatrix} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{pmatrix},
     $$
     and every element of $\operatorname{SO}(2)$ has this form.
   - (ii) $\operatorname{O}(2) - \operatorname{SO}(2)$ is the set of all matrices $\begin{pmatrix} a & b \\ b & -a \end{pmatrix}$ with real numbers $a$, $b$ such that $a^2 + b^2 = 1$, and all its elements $Q$ satisfy $Q^2 = I_2$.
5. ($n = 3$) Let $\mathbf{a}_1$, $\mathbf{a}_2$, $\mathbf{a}_3$ be the columns of $A \in M_{3 \times 3}(\mathbb{R})$ in this order. Then $A \in \operatorname{SO}(3)$ exactly when $\mathbf{a}_1, \mathbf{a}_2$ is an orthonormal list and $\mathbf{a}_3 = \mathbf{a}_1 \times \mathbf{a}_2$. Here $\times$ is the cross product.
:::

## 직관

직교행렬을 곱하는 일은 길이와 각을 바꾸지 않는 움직임입니다. 책상 위의 접시를 돌리는 일이 그렇고, 거울에 비추는 일도 그렇습니다. 이런 움직임을 이어서 해도, 거꾸로 되돌려도 길이와 각은 그대로이므로 $\operatorname{O}(n)$은 군입니다.

돌리는 일과 비추는 일은 행렬식으로 갈립니다. 행렬식이 $1$이면 돌리는 쪽이고 $-1$이면 비추는 쪽입니다. 오른손 장갑은 아무리 돌려도 왼손 장갑이 되지 않지만 거울에는 왼손 장갑으로 비칩니다. (2)는 비추는 쪽의 움직임이 모두 "먼저 돌리고 나서 정해진 거울 $D$에 한 번 비추기"라고 말합니다.

(1)의 $\lVert Q \rVert_F = \sqrt{n}$은 직교행렬이 모두 영행렬에서 같은 거리에 있다는 뜻입니다. $n \ge 2$일 때의 특수선형군과 달리 영행렬에서 멀리 달아나는 원소가 없습니다.

## 성질의 증명

:::proof
"직교의 ($n$)"은 [[orthogonal-matrix|직교행렬]], "노름의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]], "$\mathsf{R}$의 ($n$)"은 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 번호이다. 실행렬에서 두 뜻의 행렬식은 같다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (5)).

**(1)의 증명.** 직교의 (2)와 (4)에 의해 직교행렬은 가역이고 $Q^{-1} = Q^T$는 직교행렬이며 직교행렬의 곱은 직교행렬이다. $I_n$도 직교행렬이므로 [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $\operatorname{O}(n)$은 $GL_n(\mathbb{R})$의 부분군이다. $\operatorname{SO}(n)$은 두 부분군의 교집합이므로 부분군이다. 노름의 (4)의 (i)에 의해 $A$에서의 값이 $A^T A$인 함수 $M_{n \times n}(\mathbb{R}) \to M_{n \times n}(\mathbb{R})$는 연속이고 $\{I_n\}$은 닫힌집합이므로 그 역상 $\operatorname{O}(n)$은 닫힌집합이다. [[special-linear-group|특수선형군]]의 (1)에 의해 $\operatorname{SO}(n)$도 두 닫힌집합의 교집합이라 닫힌집합이다. [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 둘 다 닫힌 행렬군이다. 노름의 (1)의 (iv)에 의해 $\lVert Q \rVert_F^2 = \operatorname{tr}(Q^T Q) = \operatorname{tr} I_n = n$이다.

**(2)의 증명.** 직교의 (5)에 의해 $\det Q$는 $1$이거나 $-1$이므로 첫째 등호가 성립한다. $D^T D = I_n$이고 $\det D = -1$이므로 $D \in \operatorname{O}(n) - \operatorname{SO}(n)$이고 $D^2 = I_n$이다. $\det Q = -1$이면 $Q = D(DQ)$이고 $\det(DQ) = 1$이며, 거꾸로 $Q \in \operatorname{SO}(n)$이면 $\det(DQ) = -1$이다. 따라서 둘째 등호가 성립한다. $P \in \operatorname{O}(n)$이 $\operatorname{SO}(n)$에 들면 그 왼쪽 [[left-coset|잉여류]]는 $\operatorname{SO}(n)$이고, 들지 않으면 방금 본 것에 의해 $P \in D\operatorname{SO}(n)$이므로 그 왼쪽 잉여류는 $D\operatorname{SO}(n)$이다. 두 잉여류는 서로 다르므로 [[lagrange-theorem|지표]]는 $2$이고, [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $\operatorname{SO}(n)$은 정규부분군이다.

**(3)의 증명.** 직교의 (7)에 의해 $1 \times 1$ 직교행렬은 $(1)$과 $(-1)$이고, 그 행렬식은 $1$과 $-1$이다.

**(4)의 증명.** (i) $z = a + bi$에서의 값은 $\mathsf{R}_1((z))$이다. 여기서 $(z)$는 성분이 $z$인 $1 \times 1$ 행렬이다. $1 \times 1$ 행렬의 곱은 성분의 곱이므로 $\mathsf{R}$의 (1)에 의해 이 함수는 곱을 보존하고 단사이다. $z \in \mathbb{T}$인 것은 $a^2 + b^2 = 1$인 것과 같으므로, [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 (1)과 (2)에 의해 $\mathbb{T}$의 상은 정확히 $\operatorname{SO}(2)$이다. 따라서 군의 동형사상이다. $\mathsf{R}$의 (1)과 (3)에 의해 $z, w \in \mathbb{T}$의 두 값 사이의 거리는 $\sqrt{2}\,|z - w|$이므로 이 함수와 그 역함수는 연속이다. $\mathbb{T}$가 아벨군이므로 $\operatorname{SO}(2)$도 아벨군이다. $\exp(i\theta) = \cos \theta + i \sin \theta$이고([[cosine-and-sine|코사인과 사인]]의 (1)) $\mathbb{T}$의 모든 원소가 $\exp(i\theta)$ 꼴이므로([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (2)와 (4)) 나머지가 따른다.

(ii) [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 (1)과 (2)에 의해 $\operatorname{O}(2) - \operatorname{SO}(2)$의 원소는 정확히 이 꼴의 행렬이다. 제곱하면
$$
\begin{aligned}
&\begin{pmatrix} a & b \\ b & -a \end{pmatrix}^2 \\
&= \begin{pmatrix} a^2 + b^2 & ab - ba \\ ba - ab & b^2 + a^2 \end{pmatrix} = I_2
\end{aligned}
$$
이다.

**(5)의 증명.** $A \in \operatorname{SO}(3)$이면 직교의 (2)에 의해 $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$은 정규직교 기저이고 $\det A = 1$이므로 [[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 (4)에 의해 $\mathbf{a}_1 \times \mathbf{a}_2 = \mathbf{a}_3$이다. 거꾸로 $\mathbf{a}_1, \mathbf{a}_2$가 정규직교 열이고 $\mathbf{a}_3 = \mathbf{a}_1 \times \mathbf{a}_2$이면, 같은 항목의 (3)에 의해 세 열은 양의 방향 정규직교 기저, 곧 정규직교 기저이고 $\det A = 1$이므로 $A \in \operatorname{SO}(3)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[축을 차례로 돌리는 3 × 3 회전행렬]
열이 차례로 $e_2$, $e_3$, $e_1$인 행렬
$$
P = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}
$$
을 봅시다. $e_2, e_3$은 정규직교 열이고 $e_2 \times e_3 = e_1$이므로 (5)에 의해 $P \in \operatorname{SO}(3)$입니다. $P$는 $e_1$을 $e_2$로, $e_2$를 $e_3$으로, $e_3$을 $e_1$로 보내므로 $P^3 = I_3$입니다. $\lVert P \rVert_F = \sqrt{3}$으로 (1)과 맞습니다.
:::

:::counterexample[노름이 √2 이지만 직교행렬이 아닌 2 × 2 행렬]
(1)의 노름의 등식은 직교행렬의 필요조건일 뿐입니다. $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$은 $\lVert A \rVert_F = \sqrt{2}$이지만 가역이 아니므로 직교행렬이 아닙니다.
:::

:::counterexample[행렬식이 1이지만 직교행렬이 아닌 2 × 2 행렬]
$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$의 행렬식은 $1$이지만 둘째 열의 길이가 $\sqrt{2}$이므로 직교행렬이 아닙니다. $SL_2(\mathbb{R})$에는 들고 $\operatorname{SO}(2)$에는 들지 않습니다.
:::

## 확인 질문

:::check[$-I_n$은 회전행렬인가?]
$-I_n$은 직교행렬이고 $\det(-I_n) = (-1)^n$입니다. 따라서 $n$이 짝수이면 회전행렬이고 홀수이면 아닙니다. $n = 2$이면 $-I_2$는 (4)의 (i)에서 $\theta = \pi$일 때의 행렬입니다.
:::

:::check[$\operatorname{O}(3)$에서 $D = \operatorname{diag}(-1, 1, 1)$ 대신 $-I_3$을 써도 (2)의 둘째 등호가 성립하는가?]
성립합니다. $\det(-I_3) = -1$이므로 $\det Q = -1$이면 $Q = (-I_3)(-Q)$이고 $-Q = (-I_3)Q$의 행렬식은 $1$입니다. $-I_3$은 모든 행렬과 교환하므로 $D$보다 계산이 편합니다. $n$이 짝수일 때는 $-I_n$의 행렬식이 $1$이라 이렇게 할 수 없습니다.
:::
