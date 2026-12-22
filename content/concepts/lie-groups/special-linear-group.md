---
title: 특수선형군
title_en: The Special Linear Group
aliases: [특수선형군 SLₙ, 행렬식이 1인 행렬의 군, SL(n), special linear group]
kind: definition
field: lie-groups
msc: ["22E15", "15A15"]
level: undergrad
summary: 행렬식이 1 인 n × n 행렬 전체의 군을 특수선형군이라 한다. 행렬 전체의 공간에서 닫혀 있는 닫힌 행렬군이고, 가역행렬의 군의 정규부분군이며, 그 몫군은 0 이 아닌 수의 곱셈군과 동형이다. n = 1 이면 단위행렬뿐이고 n 이 2 이상이면 유계가 아니다.
requires: [determinant-over-a-commutative-ring, invertible-matrix-over-a-domain, field, matrix-space-metric, closed-matrix-group, normal-subgroup, group-homomorphism, determinant-over-a-field, determinant-function-over-a-commutative-ring, first-isomorphism-theorem, continuity-criteria]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 2.2 The special linear groups SL(n; R) and SL(n; C), p.10; 2장 3.2 Examples of non-compact groups, p.16; 1장 3.1, p.5; 1장 4.1, p.6; 1장 5절 연습문제 2 (d), p.6, 연습문제 13, p.7"
    checked: original
    note: "출처 p.10 은 행렬식이 연속이므로 행렬식이 1 인 행렬열의 극한도 행렬식이 1 이라는 것으로 닫혀 있음을 보인다. (1)이 이것이다. 1장 3.1 은 역행렬과 곱의 행렬식으로 SL(n; ℝ) 이 GL(n; ℝ) 의 부분군임을 확인한다. 1장 4.1 은 행렬식이 GL(n; ℝ) 에서 0 이 아닌 실수의 곱셈군으로 가는 준동형이고 핵이 SL(n; ℝ) 임을 적고, 연습문제 13 은 SL(n; ℝ) 이 정규부분군임을 보이라고 한다. 연습문제 2 (d)는 SL(n; ℝ) 의 원소 가운데 성분이 모두 정수인 것 전체가 부분군인지를 묻는다. 예시 '성분이 정수인 SL₂(ℝ)의 원소' 와 같은 대상을 다룬다. (3)의 유계가 아니라는 것을 출처 p.16 은 대각성분이 n, 1/n, 1, …, 1 인 대각행렬로 보인다. 이 항목의 증명도 같은 꼴의 행렬을 쓴다."
  - ref: gorodnik-lie-groups
    loc: "1.1절 Lie groups and one-parameter groups, Definition 1.1 뒤의 예, p.3"
    checked: original
    note: "출처는 특수선형군 SL_d(ℝ) 를 행렬 리 군의 예로 든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $GL_n(F)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]], $0$이 아닌 $F$의 원소의 곱셈군 $F^{\times}$는 [[field|가역원과 체]], 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이고, 닫힌 행렬군은 [[closed-matrix-group|닫힌 행렬군]]의 뜻이다.

$$
\begin{aligned}
SL_n(F) = \{&A \in M_{n \times n}(F) \\
&: \det A = 1\}
\end{aligned}
$$

을 $F$ 위의 **특수선형군**(special linear group)이라 한다.

1. (닫힌 행렬군) $SL_n(F)$는 $M_{n \times n}(F)$에서 닫힌집합이고 닫힌 행렬군이다. 또 $GL_n(F)$의 [[normal-subgroup|정규부분군]]이다.
2. (몫군) $A$에서의 값이 $\det A$인 함수 $GL_n(F) \to F^{\times}$는 전사인 [[group-homomorphism|군 준동형]]이고 그 핵은 $SL_n(F)$이다. 따라서 $GL_n(F)/SL_n(F) \cong F^{\times}$이다.
3. (크기) $SL_1(F) = \{I_1\}$이다. $n \ge 2$이면 모든 실수 $L$에 대하여 $\lVert A \rVert_F > L$인 $A \in SL_n(F)$가 있다.
4. ($2 \times 2$의 역행렬) $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$이면
   $$
   A^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}
   $$
   이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. The determinant $\det$, the group $GL_n(F)$, the multiplicative group $F^{\times}$ of nonzero elements of $F$, and the norm $\lVert \cdot \rVert_F$ with its metric are those of the corresponding entries, and closed matrix groups are in the sense of that entry.

$$
\begin{aligned}
SL_n(F) = \{&A \in M_{n \times n}(F) \\
&: \det A = 1\}
\end{aligned}
$$

is called the **special linear group** over $F$.

1. (Closed matrix group) $SL_n(F)$ is closed in $M_{n \times n}(F)$ and is a closed matrix group. It is also a normal subgroup of $GL_n(F)$.
2. (Quotient group) The function $GL_n(F) \to F^{\times}$ whose value at $A$ is $\det A$ is a surjective group homomorphism with kernel $SL_n(F)$. Hence $GL_n(F)/SL_n(F) \cong F^{\times}$.
3. (Size) $SL_1(F) = \{I_1\}$. If $n \ge 2$, then for every real number $L$ there is an $A \in SL_n(F)$ with $\lVert A \rVert_F > L$.
4. (Inverse of a $2 \times 2$ matrix) If $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(F)$, then
   $$
   A^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}.
   $$
:::

## 직관

평면의 도형에 $2 \times 2$ 실행렬을 곱하면 넓이가 $|\det A|$배가 됩니다. 행렬식이 $1$인 행렬은 넓이를 바꾸지 않고 방향도 뒤집지 않습니다. 밀가루 반죽을 한쪽으로 늘이면 다른 쪽이 그만큼 얇아지지만 양은 그대로인 것과 같습니다. 이런 일을 거듭해도, 거꾸로 되돌려도 양은 그대로이므로 $SL_n(F)$는 군입니다.

반죽은 얼마든지 길게 늘일 수 있습니다. (3)이 그 말입니다. $n \ge 2$이면 한 방향으로 $t$배 늘이고 다른 방향으로 $1/t$배 줄이는 행렬이 $SL_n(F)$에 들고 $t$는 얼마든지 커질 수 있으므로, $SL_n(F)$는 닫혀 있지만 유계가 아닙니다. $n = 1$이면 줄일 다른 방향이 없어서 아무것도 하지 않는 행렬만 남습니다.

## 성질의 증명

:::proof
**(2)의 증명.** [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3), (4)에 의해 $A, B \in GL_n(F)$이면 $\det A \ne 0$이고 $\det(AB) = \det A \cdot \det B$이므로 이 함수는 군 준동형이다. $c \in F^{\times}$이면 대각성분이 $c, 1, \dots, 1$인 대각행렬의 행렬식은 $c$이므로([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (5)의 (ii)) 전사이다. $\det A = 1$이면 $\det A \ne 0$이라 $A$는 가역이므로 $SL_n(F) \subseteq GL_n(F)$이고, 핵은 $SL_n(F)$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $GL_n(F)/SL_n(F) \cong F^{\times}$이다.

**(1)의 증명.** 준동형의 핵은 정규부분군이다([[normal-subgroup|정규부분군]]의 (4)). $A$에서의 값이 $\det A$인 함수 $M_{n \times n}(F) \to F$는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)을 항등함수에 쓰면 연속이고, $\{1\}$은 $F$에서 닫힌집합이므로 그 역상 $SL_n(F)$는 $M_{n \times n}(F)$에서 닫힌집합이다([[continuity-criteria|연속의 판정]]의 (1)). [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 닫힌 행렬군이다.

**(3)의 증명.** $1 \times 1$ 행렬의 행렬식은 그 성분이므로 $SL_1(F) = \{I_1\}$이다. $n \ge 2$라 하고 $t = |L| + 1$이라 하자. 대각성분이 $t, t^{-1}, 1, \dots, 1$인 대각행렬 $A$의 행렬식은 $1$이고, [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (i)에 의해 $\lVert A \rVert_F \ge t > L$이다($F = \mathbb{C}$이면 성분은 $\iota(t)$, $\iota(t^{-1})$, $1$이다).

**(4)의 증명.** $ad - bc = 1$이므로([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3))
$$
\begin{aligned}
&\begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \\
&= \begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc \end{pmatrix} = I_2
\end{aligned}
$$
이고, 순서를 바꾸어 곱해도 $I_2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[성분이 정수인 SL₂(ℝ)의 원소]
$A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$의 행렬식은 $4 - 3 = 1$이므로 $A \in SL_2(\mathbb{R})$입니다. (4)에 의해 $A^{-1} = \begin{pmatrix} 2 & -3 \\ -1 & 2 \end{pmatrix}$이고, $\lVert A \rVert_F = \lVert A^{-1} \rVert_F = \sqrt{18}$입니다. (4)의 식을 보면 $SL_2(F)$에서는 역행렬의 노름이 원래 행렬의 노름과 늘 같습니다. 성분의 자리와 부호만 바뀌기 때문입니다.
:::

:::counterexample[행렬식이 2인 행렬 전체는 부분군이 아니다]
$\{A \in M_{n \times n}(\mathbb{R}) : \det A = 2\}$도 $M_{n \times n}(\mathbb{R})$에서 닫힌집합이지만 $I_n$을 품지 않으므로 부분군이 아닙니다. 두 원소의 곱의 행렬식은 $4$입니다.
:::

## 확인 질문

:::check[$c \in F$일 때 $cI_n$이 $SL_n(F)$에 드는 것은 언제인가?]
$\det(cI_n) = c^n$이므로 $c^n = 1$일 때입니다. $F = \mathbb{R}$이면 $n$이 홀수일 때는 $c = 1$뿐이고, $n$이 짝수일 때는 $c = 1$과 $c = -1$입니다.
:::

:::check[$H = \{A \in GL_n(\mathbb{R}) : |\det A| = 1\}$은 닫힌 행렬군인가? $SL_n(\mathbb{R})$와의 관계는 무엇인가?]
$|\det(AB)| = |\det A||\det B|$이므로 부분군이고, $A$에서의 값이 $|\det A|$인 함수가 연속이므로 닫힌 행렬군입니다. $D$를 대각성분이 $-1, 1, \dots, 1$인 대각행렬이라 하면 $\det A = -1$인 $A$는 $A = D(D^{-1}A)$이고 $\det(D^{-1}A) = 1$이므로, $H = SL_n(\mathbb{R}) \cup D\,SL_n(\mathbb{R})$입니다.
:::
