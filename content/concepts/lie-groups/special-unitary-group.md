---
title: 유니터리 군과 특수 유니터리 군
title_en: The Unitary Group and the Special Unitary Group
aliases: [유니터리 군, 특수 유니터리 군, U(n), SU(n), unitary group, special unitary group]
kind: definition
field: lie-groups
msc: ["22E15", "15B10"]
level: undergrad
summary: n × n 유니터리 행렬 전체의 군을 유니터리 군 U(n), 그 가운데 행렬식이 1 인 것 전체의 군을 특수 유니터리 군 SU(n)이라 한다. 둘 다 닫힌 행렬군이고 원소의 노름은 √n, 행렬식의 절댓값은 1 이다. SU(2)의 원소는 절댓값의 제곱의 합이 1 인 두 복소수로 하나씩 정해진다. 크기가 두 배인 실행렬로 옮기면 U(n)은 직교군의 일부가 된다.
requires: [unitary-matrix, conjugate-transpose, determinant-over-a-commutative-ring, matrix-space-metric, special-linear-group, closed-matrix-group, rotation-group, unit-circle-parametrization, group-of-units-modulo-n, group-homomorphism, normal-subgroup, group-isomorphism, homeomorphism, realification-of-complex-matrices, matrix-over-a-ring, subgroup-criteria, orthogonal-matrix, determinant-over-a-field, determinant-function-over-a-commutative-ring, first-isomorphism-theorem]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 2.4 The unitary and special unitary groups, U(n) and SU(n), p.11; 2장 3.1 Examples of compact groups, p.15; 2장 2.9 The groups R*, C*, S¹, R, and Rⁿ, p.14; 2장 8절 연습문제 3, p.23, 연습문제 8, p.24"
    checked: original
    note: "출처는 유니터리 행렬을 열이 정규직교인 복소 행렬로 정의하고, 행렬식의 절댓값이 1 이며 U(n) 과 SU(n) 이 닫힌 행렬군임을 적는다. 행렬식의 절댓값을 출처는 det A* 가 det A 의 켤레라는 것으로 보이고, 이 항목은 크기가 두 배인 실행렬로 옮겨 보인다. p.11 은 유니터리 행렬의 행렬식이 절댓값이 1 인 수 e^{iθ} 를 모두 값으로 갖는다고 적는다. (2)에 있는 것이다. 출처 p.14 는 절댓값이 1 인 복소수의 군이 U(1) 과 동형이라고 적는다. 연습문제 3 은 A*A = I 가 ℂⁿ 의 내적을 보존하는 것과 같음을 보이라고 한다. 연습문제 8 은 SU(2) 의 원소를 첫째 열이 α, β 인 꼴로 쓰고 α, β 가 하나로 정해짐을 보이라고 한다. (4)는 같은 집합을 첫째 행이 α, β 인 꼴로 쓴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이다. $n \times n$ [[unitary-matrix|유니터리 행렬]]은 $Q^* Q = I_n$인 복소 행렬 $Q$이다. 켤레전치 $Q^*$는 [[conjugate-transpose|켤레전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]], $SL_n(\mathbb{C})$는 [[special-linear-group|특수선형군]], 닫힌 행렬군은 [[closed-matrix-group|닫힌 행렬군]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이다. $\mathbb{T}$는 절댓값이 $1$인 복소수의 군 [[unit-circle-parametrization|원 𝕋]]이고 $\mathbb{C}$의 부분공간 위상을 준다.

$n \times n$ 유니터리 행렬 전체의 집합을 $\operatorname{U}(n)$으로 쓰고 **유니터리 군**(unitary group)이라 한다.
$$
\begin{aligned}
\operatorname{SU}(n) &= \operatorname{U}(n) \cap SL_n(\mathbb{C}) \\
&= \{Q \in \operatorname{U}(n) : \det Q = 1\}
\end{aligned}
$$
을 **특수 유니터리 군**(special unitary group)이라 한다. 바로 선 글자 $\operatorname{U}(n)$은 기울인 글자로 쓰는 [[group-of-units-modulo-n|법 n의 단원군]] $U(n)$과 다른 것이다. 다른 강의에서 $\operatorname{SU}$ 뒤의 괄호에 집합을 쓰면 다른 뜻이고, 이 강의에서는 괄호 안이 늘 자연수이다.

1. (닫힌 행렬군) $\operatorname{U}(n)$과 $\operatorname{SU}(n)$은 $M_{n \times n}(\mathbb{C})$에서 닫힌집합이고 $\mathbb{C}$ 위의 닫힌 행렬군이다. 모든 $Q \in \operatorname{U}(n)$에서 $\lVert Q \rVert_F = \sqrt{n}$, $Q^{-1} = Q^*$이고 $|\det Q| = 1$이다.
2. (몫군) $Q$에서의 값이 $\det Q$인 함수 $\operatorname{U}(n) \to \mathbb{T}$는 전사인 [[group-homomorphism|군 준동형]]이고 그 핵은 $\operatorname{SU}(n)$이다. 따라서 $\operatorname{SU}(n)$은 $\operatorname{U}(n)$의 [[normal-subgroup|정규부분군]]이고 $\operatorname{U}(n)/\operatorname{SU}(n) \cong \mathbb{T}$이다.
3. ($n = 1$) $z$에서의 값이 $1 \times 1$ 행렬 $(z)$인 함수 $\mathbb{T} \to \operatorname{U}(1)$은 군의 [[group-isomorphism|동형사상]]이면서 [[homeomorphism|위상동형사상]]이다. $\operatorname{SU}(1) = \{(1)\}$이다.
4. ($n = 2$) $\operatorname{SU}(2)$는 $|\alpha|^2 + |\beta|^2 = 1$인 복소수 $\alpha$, $\beta$에 대한 행렬
   $$
   \begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix}
   $$
   전체의 집합이다. $\operatorname{SU}(2)$의 원소마다 이런 $\alpha$, $\beta$는 하나로 정해진다.
5. (실행렬로 옮기기) $\mathsf{R}_n$이 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 함수이면
   $$
   \begin{aligned}
   &\{\mathsf{R}_n(Q) : Q \in \operatorname{U}(n)\} \\
   &\quad = \{\mathsf{R}_n(C) : C \in M_{n \times n}(\mathbb{C})\} \\
   &\qquad \cap \operatorname{O}(2n)
   \end{aligned}
   $$
   이고, 이 집합은 $\operatorname{SO}(2n)$에 포함된다.
6. (실행렬) $A \in M_{n \times n}(\mathbb{R})$에 대하여 $\iota(A) \in \operatorname{U}(n)$인 것은 정확히 $A \in \operatorname{O}(n)$일 때이고, $\iota(A) \in \operatorname{SU}(n)$인 것은 정확히 $A \in \operatorname{SO}(n)$일 때이다. $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 것이다.
:::

:::english
Let $n$ be a natural number. An $n \times n$ unitary matrix is a complex matrix $Q$ with $Q^* Q = I_n$. The conjugate transpose $Q^*$, the determinant $\det$, the norm $\lVert \cdot \rVert_F$ with its metric, $SL_n(\mathbb{C})$, closed matrix groups, and $\operatorname{O}(n)$, $\operatorname{SO}(n)$ are those of the corresponding entries. $\mathbb{T}$ is the circle group of complex numbers of modulus $1$, with the subspace topology of $\mathbb{C}$.

The set of all $n \times n$ unitary matrices is written $\operatorname{U}(n)$ and called the **unitary group**.
$$
\begin{aligned}
\operatorname{SU}(n) &= \operatorname{U}(n) \cap SL_n(\mathbb{C}) \\
&= \{Q \in \operatorname{U}(n) : \det Q = 1\}
\end{aligned}
$$
is called the **special unitary group**. The upright $\operatorname{U}(n)$ is different from the group of units modulo $n$, which is written with an italic letter as $U(n)$. In other courses $\operatorname{SU}$ followed by a set in parentheses has another meaning; in this course the parentheses always contain a natural number.

1. (Closed matrix groups) $\operatorname{U}(n)$ and $\operatorname{SU}(n)$ are closed in $M_{n \times n}(\mathbb{C})$ and are closed matrix groups over $\mathbb{C}$. For all $Q \in \operatorname{U}(n)$, $\lVert Q \rVert_F = \sqrt{n}$, $Q^{-1} = Q^*$ and $|\det Q| = 1$.
2. (Quotient group) The function $\operatorname{U}(n) \to \mathbb{T}$ whose value at $Q$ is $\det Q$ is a surjective group homomorphism with kernel $\operatorname{SU}(n)$. Hence $\operatorname{SU}(n)$ is a normal subgroup of $\operatorname{U}(n)$ and $\operatorname{U}(n)/\operatorname{SU}(n) \cong \mathbb{T}$.
3. ($n = 1$) The function $\mathbb{T} \to \operatorname{U}(1)$ whose value at $z$ is the $1 \times 1$ matrix $(z)$ is both a group isomorphism and a homeomorphism. $\operatorname{SU}(1) = \{(1)\}$.
4. ($n = 2$) $\operatorname{SU}(2)$ is the set of all matrices
   $$
   \begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix}
   $$
   with complex numbers $\alpha$, $\beta$ such that $|\alpha|^2 + |\beta|^2 = 1$. For each element of $\operatorname{SU}(2)$ these $\alpha$, $\beta$ are uniquely determined.
5. (Transfer to real matrices) If $\mathsf{R}_n$ is the function of the entry on writing complex matrices as real matrices, then
   $$
   \begin{aligned}
   &\{\mathsf{R}_n(Q) : Q \in \operatorname{U}(n)\} \\
   &\quad = \{\mathsf{R}_n(C) : C \in M_{n \times n}(\mathbb{C})\} \\
   &\qquad \cap \operatorname{O}(2n),
   \end{aligned}
   $$
   and this set is contained in $\operatorname{SO}(2n)$.
6. (Real matrices) For $A \in M_{n \times n}(\mathbb{R})$, $\iota(A) \in \operatorname{U}(n)$ exactly when $A \in \operatorname{O}(n)$, and $\iota(A) \in \operatorname{SU}(n)$ exactly when $A \in \operatorname{SO}(n)$. Here $\iota(A)$ is that of (8) of matrices over a ring.
:::

## 직관

유니터리 행렬은 복소수의 열에 대해 직교행렬과 같은 일을 합니다. 곱해도 벡터의 길이가 바뀌지 않습니다. 그래서 $\operatorname{U}(n)$과 $\operatorname{SU}(n)$은 직교군과 회전군의 복소수판입니다.

다른 점은 행렬식입니다. 직교행렬의 행렬식은 $1$과 $-1$ 둘뿐이어서 스위치처럼 켜지거나 꺼지지만, 유니터리 행렬의 행렬식은 원 $\mathbb{T}$ 위의 어느 점이라도 될 수 있어 다이얼처럼 돌아갑니다. (2)가 그 말입니다. $\operatorname{SU}(n)$은 그 다이얼을 $1$에 맞춘 것만 모은 군입니다.

(4)에 의해 $\operatorname{SU}(2)$의 원소는 두 복소수, 곧 네 실수로 적을 수 있고 그 네 실수의 제곱의 합은 $1$입니다. 첫째 행만 알면 둘째 행이 저절로 정해집니다. 네 실수의 제곱의 합이 $1$이라는 조건은 평면의 원 $a^2 + b^2 = 1$의 네 실수판입니다.

## 성질의 증명

:::proof
"유니터리의 ($n$)"은 [[unitary-matrix|유니터리 행렬]], "노름의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]], "$\mathsf{R}$의 ($n$)"은 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 번호이다.

**(5)의 등식의 증명.** $\mathsf{R}$의 (4)에 의해 $C$가 유니터리 행렬인 것은 정확히 $\mathsf{R}_n(C)$가 직교행렬일 때이므로 두 집합은 같다.

**(1)의 증명.** 유니터리의 (2)와 (4)에 의해 유니터리 행렬은 가역이고 $Q^{-1} = Q^*$는 유니터리 행렬이며 유니터리 행렬의 곱은 유니터리 행렬이다. $I_n$도 유니터리 행렬이므로 [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $\operatorname{U}(n)$은 $GL_n(\mathbb{C})$의 부분군이고, $\operatorname{SU}(n)$은 두 부분군의 교집합이라 부분군이다. $A$에서의 값이 $A^* A$인 함수는 노름의 (4)의 (i)에 의해 연속이므로 닫힌집합 $\{I_n\}$의 역상 $\operatorname{U}(n)$은 $M_{n \times n}(\mathbb{C})$에서 닫힌집합이고, [[special-linear-group|특수선형군]]의 (1)에 의해 $\operatorname{SU}(n)$도 닫힌집합이다. [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 둘 다 닫힌 행렬군이다. 노름의 (1)의 (iv)에 의해 $\lVert Q \rVert_F^2 = \operatorname{Re} \operatorname{tr}(Q^* Q) = \operatorname{Re} \operatorname{tr} I_n = n$이다. $\mathsf{R}_n(Q)$는 직교행렬이므로 그 행렬식은 $1$이거나 $-1$이고([[orthogonal-matrix|직교행렬]]의 (5), [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (5)), $\mathsf{R}$의 (5)에 의해 그 값은 $|\det Q|^2 \ge 0$이다. 따라서 $|\det Q|^2 = 1$이고 $|\det Q| = 1$이다.

**(5)의 포함의 증명.** 방금 본 것에 의해 $Q \in \operatorname{U}(n)$이면 $\det \mathsf{R}_n(Q) = |\det Q|^2 = 1$이다.

**(2)의 증명.** (1)에 의해 값은 $\mathbb{T}$에 들고, [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)에 의해 준동형이다. $z \in \mathbb{T}$이면 유니터리의 (7)에 의해 $\operatorname{diag}(z, 1, \dots, 1)$은 유니터리 행렬이고 그 행렬식은 $z$이므로([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)) 전사이다. 핵은 정의에 의해 $\operatorname{SU}(n)$이다. [[normal-subgroup|정규부분군]]의 (4)와 [[first-isomorphism-theorem|제1 동형 정리]]의 (3)을 쓴다.

**(3)의 증명.** 유니터리의 (7)에 의해 $(c)$가 유니터리 행렬인 것은 정확히 $|c| = 1$일 때이므로 이 함수는 전단사이고, $(z)(w) = (zw)$이므로 동형사상이다. $\lVert (z) - (w) \rVert_F = |z - w|$이므로 이 함수와 그 역함수는 연속이다. $\det(z) = z$이므로 $\operatorname{SU}(1) = \{(1)\}$이다.

**(4)의 증명.** $Q = \begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix} \in \operatorname{SU}(2)$라 하자. [[special-linear-group|특수선형군]]의 (4)와 (1)에 의해
$$
\begin{aligned}
\begin{pmatrix} \delta & -\beta \\ -\gamma & \alpha \end{pmatrix} &= Q^{-1} = Q^* \\
&= \begin{pmatrix} \overline{\alpha} & \overline{\gamma} \\ \overline{\beta} & \overline{\delta} \end{pmatrix}
\end{aligned}
$$
이므로 $\delta = \overline{\alpha}$이고 $\gamma = -\overline{\beta}$이다. 이때 $1 = \det Q = \alpha\overline{\alpha} + \beta\overline{\beta} = |\alpha|^2 + |\beta|^2$이다. 거꾸로 $|\alpha|^2 + |\beta|^2 = 1$이고 $Q$가 진술의 행렬이면 $\det Q = 1$이고
$$
\begin{aligned}
&QQ^* = \begin{pmatrix} \alpha & \beta \\ -\overline{\beta} & \overline{\alpha} \end{pmatrix} \begin{pmatrix} \overline{\alpha} & -\beta \\ \overline{\beta} & \alpha \end{pmatrix} \\
&= \begin{pmatrix} |\alpha|^2 + |\beta|^2 & 0 \\ 0 & |\beta|^2 + |\alpha|^2 \end{pmatrix} \\
&= I_2
\end{aligned}
$$
이므로 유니터리의 (2)에 의해 $Q \in \operatorname{SU}(2)$이다. $\alpha$, $\beta$는 $Q$의 첫째 행이므로 하나로 정해진다.

**(6)의 증명.** 첫째 문장은 유니터리의 (8)이다. $\det \iota(A) = \iota(\det A)$이고([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)) $\iota$가 단사이므로 $\det \iota(A) = 1$인 것은 정확히 $\det A = 1$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[SU(2)의 원소 하나]
$\alpha = \dfrac{1 + i}{2}$, $\beta = \dfrac{1 - i}{2}$이면 $|\alpha|^2 = |\beta|^2 = \dfrac{1}{2}$이므로 (4)에 의해
$$
Q = \frac{1}{2}\begin{pmatrix} 1 + i & 1 - i \\ -1 - i & 1 - i \end{pmatrix}
$$
은 $\operatorname{SU}(2)$의 원소입니다. 행렬식을 직접 계산하면 $\frac{1}{4}\bigl((1 + i)(1 - i) - (1 - i)(-1 - i)\bigr) = \frac{1}{4}(2 + 2) = 1$입니다.
:::

:::counterexample[유니터리 행렬이지만 SU(2)의 원소가 아닌 행렬]
$iI_2$는 유니터리 행렬이고 $\det(iI_2) = i^2 = -1$이므로 $\operatorname{SU}(2)$의 원소가 아닙니다. (4)의 꼴로 보아도 $\alpha = i$이면 $(2, 2)$ 성분이 $\overline{\alpha} = -i$여야 하는데 $i$입니다. 이 행렬의 행렬식은 $-1$이지만, 크기가 두 배인 실행렬 $\mathsf{R}_2(iI_2)$의 행렬식은 (5)에 의해 $1$입니다.
:::

:::counterexample[SO(4)의 원소이지만 유니터리 행렬에서 오지 않는 것]
$X = \operatorname{diag}(-1, -1, 1, 1)$은 $\operatorname{SO}(4)$의 원소이지만 $\mathsf{R}_2$의 값이 아닙니다. $\mathsf{R}_2$의 값은 왼쪽 위 $2 \times 2$ 블록과 오른쪽 아래 $2 \times 2$ 블록이 같아야 하는데 $X$에서는 하나가 $-I_2$이고 다른 하나가 $I_2$입니다. 그래서 (5)의 포함은 $n = 2$일 때 등호가 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{SU}(2)$의 원소 가운데 대각행렬은 무엇인가?]
(4)의 꼴에서 $\beta = 0$이므로 $|\alpha| = 1$이고 $\operatorname{diag}(\alpha, \overline{\alpha})$입니다. $\alpha = \exp(i\theta)$로 쓰면 $\operatorname{diag}(\exp(i\theta), \exp(-i\theta))$입니다. 이것들은 $\mathbb{T}$와 동형인 부분군을 이룹니다.
:::

:::check[$n = 1$일 때 (5)의 두 집합과 $\operatorname{SO}(2)$는 어떤 관계인가?]
같습니다. (5)에 의해 $\mathsf{R}_1$로 옮긴 $\operatorname{U}(1)$은 $\operatorname{SO}(2)$에 포함되고, [[rotation-group|직교군과 회전군]]의 (4)의 (i)에 의해 $\operatorname{SO}(2)$의 모든 원소는 절댓값이 $1$인 복소수 $z$에 대한 $\mathsf{R}_1((z))$입니다.
:::
