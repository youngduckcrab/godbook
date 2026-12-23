---
title: 영 그림과 켤레 분할
title_en: Young diagram and conjugate partition
aliases: [영 그림, 켤레 분할, 자기켤레 분할, 떼어 낼 수 있는 칸, 붙일 수 있는 칸, 페러스 그림, Young diagram, Ferrers diagram, conjugate partition, self-conjugate partition, removable cell, addable cell]
kind: definition
field: combinatorics
msc: ["05A17"]
level: undergrad
summary: 분할의 항을 행의 칸 수로 삼아 왼쪽 위로 모은 칸들의 집합이 영 그림이다. 왼쪽과 위로 닫힌 유한집합이 영 그림이라는 것, 행과 열을 바꾼 켤레 분할의 성질, 칸 하나를 떼거나 붙여 다시 영 그림이 되는 자리, 열마다 센 합의 공식을 증명한다.
requires: [natural-numbers-are-infinite, integer-partition, finite-set, number-of-elements-is-unique, subset-of-finite-set, subset, cartesian-product, set-operations, injective-surjective-bijective, disjoint-union-count, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, prime-number, well-ordering-principle, even-and-odd]
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.1.1. Definitions and examples, Definition 5.1.2 (pp.254–256); 5.1.2. Basic properties, Propositions 5.1.3–5.1.5 (pp.257–258), Proposition 5.1.7 (pp.259–261); 5.1.4. Conjugate partitions, Theorem 5.1.10, Example 5.1.11 (p.262), Remark 5.1.12 (p.264)"
    checked: original
    note: "출처는 영 그림을 Y(λ) = {(i, j) : 1 ≤ i ≤ k, 1 ≤ j ≤ λ_i} 로 쓰고, 행을 위에서 아래로 세는 'English notation' 으로 그린다. 이 항목의 [λ] 와 같은 집합이고 그리는 방법도 같다. (2)는 출처 Proposition 5.1.7 의 (a), (c), (1)의 칸의 총개수는 Proposition 5.1.4, (3)은 Theorem 5.1.10, (7)의 첫 문장은 Proposition 5.1.3 이다. 기운 영 그림을 뒤집은 것에 관한 Remark 5.1.12 는 (7)의 [ν′] ⊆ [λ′] 과 이어진다. 켤레 분할의 기호는 출처에서 λ^t 이다."
  - ref: ciocan-fontanine-weighted-hook-length
    loc: "1. Definitions and notations (p.3)"
    checked: original
    note: "떼어 낼 수 있는 칸을 출처는 'corner' 라 하고, (i, j) ∈ [λ] 이면서 (i + 1, j) 와 (i, j + 1) 이 [λ] 에 없는 것으로 정의한다. (4)의 조건 (ii)이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.2. Other Bases, 각주 74 (p.44), Definition 2.2.8 (p.46); 2.5. Cauchy product, Hall inner product, self-duality, 각주 112 (p.57)"
    checked: original
    note: "출처 식 (2.2.7)은 켤레 분할의 i번째 항을 λ_j ≥ i 인 j 의 개수로 정한다. (3)의 정의와 같다. 떼어 낼 수 있는 칸은 각주 112 의 'corner cell' 이다. 영 그림을 가리키는 말은 'Ferrers diagram' 이고 각주 74 가 'Young diagrams' 라고도 부른다고 적는다. (2)의 판정도 각주 74 에 증명 없이 있다."
  - ref: mathlib4-young-tableaux
    loc: "YoungDiagram.lean:67 (YoungDiagram), 95 (up_left_mem), 187 (transpose), 200 (transpose_transpose), 240 (card_transpose), 281 (mem_iff_lt_rowLen), 297 (rowLen_anti), 333 (rowLen_transpose), 473 (equivListRowLens)"
    checked: original
    note: "형식 증명은 영 그림을 왼쪽과 위로 닫힌 유한집합으로 정의하고 행의 길이의 목록과 일대일로 대응시킨다. (2)와 순서가 반대인 정의이다. 행과 열의 번호는 0 부터 센다. 이 항목은 1 부터 센다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.3 Partitions of Integers, pp.61–62; Exercises 3.3, 연습문제 7 (p.62)"
    checked: original
    note: "출처는 칸 대신 점으로 그린 'Ferrers diagram' 을 대각선으로 뒤집어 켤레 분할을 정의한다. 가장 큰 항이 k 인 분할과 항이 k 개인 분할이 켤레로 짝지어진다는 설명은 (3)의 ℓ(λ′) = λ₁ 이다. 연습문제 7 은 자기켤레 분할을 다룬다. 그 연습문제는 자기켤레 분할의 개수가 서로 다른 홀수 항으로 된 분할의 개수와 같음을 보이라는 것이고, 확인 질문 '$5$의 분할 가운데 자기켤레인 것은 무엇인가?'의 답이 하나인 것과 맞는다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "7. Schur to Complete and Elementary via Tableaux, Definition 7.11 (p.10)"
    checked: original
    note: "출처는 켤레 분할을 영 그림의 칸 (i, j) 를 (j, i) 로 바꾼 그림으로 정의하고, 두 번 하면 처음으로 돌아온다고 적는다. (3)의 (i)과 (ii)이다. 출처의 예는 (2, 2, 1) 의 켤레가 (3, 2) 라는 것으로, 확인 질문 '$5$의 분할 가운데 자기켤레인 것은 무엇인가?'에 나오는 짝이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수의 분할 $\lambda$, 항 $\lambda_i$($i > \ell(\lambda)$이면 $0$), 길이 $\ell(\lambda)$, 크기 $|\lambda|$, 값이 $k$인 항의 개수 $m_k(\lambda)$는 [[integer-partition|수의 분할과 합성열]]의 것이다. 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이고, $\mathbb{N}$은 양의 정수의 집합이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]). 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]을 $\mathbb{Z}$에서 쓴 것이다. $\min(a, b)$는 $a \le b$이면 $a$, 아니면 $b$이다.

**영 그림.** 수의 분할 $\lambda$에 대하여
$$
[\lambda] = \{(i, j) \in \mathbb{N} \times \mathbb{N} : j \le \lambda_i\}
$$
를 $\lambda$의 **영 그림**(Young diagram)이라 하고 그 원소를 **칸**(cell, box)이라 한다. 칸 $(i, j)$는 $i$**행** $j$**열**의 칸이다. 그릴 때에는 행을 위에서 아래로, 열을 왼쪽에서 오른쪽으로 센다. $[\emptyset] = \emptyset$이다.

다음이 성립한다. 아래에서 $\lambda$, $\mu$, $\nu$는 수의 분할이고, $c = (i, j)$의 행과 열을 맞바꾼 $(j, i)$를 $c^{T}$로 쓴다.

1. (칸의 개수) 자연수 $i$마다 $[\lambda]$의 $i$행의 칸은 $\lambda_i$개이다. $[\lambda]$는 유한집합이고 칸은 모두 $|\lambda|$개이다.
2. (영 그림의 판정) $D \subseteq \mathbb{N} \times \mathbb{N}$이 유한집합이라 하자. $D = [\lambda]$인 수의 분할 $\lambda$가 있는 것은 정확히 다음이 성립할 때이다: $(i, j) \in D$이고 $i' \le i$, $j' \le j$인 자연수 $i'$, $j'$이 있으면 $(i', j') \in D$이다. 그런 $\lambda$는 하나뿐이다. 특히 $[\lambda] = [\mu]$이면 $\lambda = \mu$이다.
3. (켤레 분할) 자연수 $j$마다 $\lambda'_j = |\{i \in \mathbb{N} : \lambda_i \ge j\}|$라 하면, 이 수들을 항으로 갖는 수의 분할 $\lambda'$이 정확히 하나 있다. $\lambda'$을 $\lambda$의 **켤레 분할**(conjugate partition)이라 하고, $\lambda' = \lambda$인 $\lambda$를 **자기켤레**(self-conjugate) 분할이라 한다.
   - (i) $[\lambda'] = \{c^{T} : c \in [\lambda]\}$이고 $|\lambda'| = |\lambda|$이다. 자연수 $i$, $j$에 대하여 $j \le \lambda_i$인 것은 정확히 $i \le \lambda'_j$일 때이다.
   - (ii) $(\lambda')' = \lambda$이다. 따라서 $\lambda$에 $\lambda'$을 대응시키는 함수는 $n$의 분할 전체에서 자신으로 가는 전단사이다($n \ge 0$).
   - (iii) $\lambda'_1 = \ell(\lambda)$이고 $\ell(\lambda') = \lambda_1$이다. 모든 자연수 $i$에서 $\lambda_i - \lambda_{i+1} = m_i(\lambda')$이다.
4. (떼어 낼 수 있는 칸) $c = (i, j) \in [\lambda]$에 대하여 다음 세 조건은 서로 동치이다.
   - (i) $\lambda_i > \lambda_{i+1}$이고 $j = \lambda_i$이다.
   - (ii) $(i, j + 1) \notin [\lambda]$이고 $(i + 1, j) \notin [\lambda]$이다.
   - (iii) $[\lambda] - \{c\}$는 어떤 수의 분할의 영 그림이다.

   이 조건을 만족하는 칸을 $\lambda$에서 **떼어 낼 수 있는 칸**(removable cell)이라 하고, (iii)의 분할을 $\lambda - c$로 쓴다. $|\lambda - c| = |\lambda| - 1$이고, $\lambda - c$의 $i$번째 항은 $\lambda_i - 1$, 나머지 항은 $\lambda$의 것과 같다. $|\lambda| \ge 1$이면 떼어 낼 수 있는 칸이 있다. 한 행이나 한 열에 떼어 낼 수 있는 칸은 많아야 하나이다. $c$가 $\lambda$에서 떼어 낼 수 있는 칸인 것은 정확히 $c^{T}$가 $\lambda'$에서 떼어 낼 수 있는 칸일 때이고, 그때 $(\lambda - c)' = \lambda' - c^{T}$이다.
5. (열마다 센 합) $0$ 이상인 모든 정수 $i$에서
   $$
   \sum_{j=1}^{\lambda_1} \min(i, \lambda'_j) = \sum_{r=1}^{i} \lambda_r
   $$
   이다. 양쪽은 모두 $[\lambda]$의 처음 $i$개의 행에 있는 칸의 개수이다.
6. (붙일 수 있는 칸) $c = (i, j) \in \mathbb{N} \times \mathbb{N}$이고 $c \notin [\lambda]$라 하자. $[\lambda] \cup \{c\}$가 어떤 수의 분할의 영 그림인 것은 정확히 $j = \lambda_i + 1$이고, $i = 1$이거나 $\lambda_{i-1} > \lambda_i$일 때이다. 이런 칸을 $\lambda$에 **붙일 수 있는 칸**(addable cell)이라 하고, 그 분할을 $\lambda + c$로 쓴다.
   - (i) $|\lambda + c| = |\lambda| + 1$이고, $\lambda + c$의 $i$번째 항은 $\lambda_i + 1$, 나머지 항은 $\lambda$의 것과 같다.
   - (ii) $c$가 $\lambda$에 붙일 수 있는 칸이면 $c$는 $\lambda + c$에서 떼어 낼 수 있는 칸이고 $(\lambda + c) - c = \lambda$이다. $c$가 $\lambda$에서 떼어 낼 수 있는 칸이면 $c$는 $\lambda - c$에 붙일 수 있는 칸이고 $(\lambda - c) + c = \lambda$이다.
   - (iii) $\lambda$에 붙일 수 있는 칸의 개수는 $\lambda$에서 떼어 낼 수 있는 칸의 개수보다 하나 많다. 특히 붙일 수 있는 칸은 늘 있다.
7. (포함) $[\nu] \subseteq [\lambda]$인 것은 정확히 모든 자연수 $i$에서 $\nu_i \le \lambda_i$일 때이고, 또 정확히 $[\nu'] \subseteq [\lambda']$일 때이다. 그때 $[\lambda] - [\nu]$의 칸은 $|\lambda| - |\nu|$개이고, $i$행에는 $\lambda_i - \nu_i$개, $j$열에는 $\lambda'_j - \nu'_j$개가 있다. $[\nu] \subseteq [\lambda]$이고 $|\lambda| = |\nu| + 1$이면 $\nu = \lambda - c$인 떼어 낼 수 있는 칸 $c$가 정확히 하나 있다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓰고, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Integer partitions $\lambda$, parts $\lambda_i$ (equal to $0$ for $i > \ell(\lambda)$), the length $\ell(\lambda)$, the size $|\lambda|$ and the number $m_k(\lambda)$ of parts equal to $k$ are as in the entry on integer partitions. Finite sets and the number of elements $|A|$ are as in their entries, and $\mathbb{N}$ is the set of positive integers. Sums $\sum$ are finite sums in a ring taken in $\mathbb{Z}$. $\min(a, b)$ is $a$ if $a \le b$ and $b$ otherwise.

**Young diagrams.** For an integer partition $\lambda$, the set
$$
[\lambda] = \{(i, j) \in \mathbb{N} \times \mathbb{N} : j \le \lambda_i\}
$$
is called the **Young diagram** of $\lambda$, and its elements are called **cells**. The cell $(i, j)$ is the cell in **row** $i$ and **column** $j$. In pictures, rows are counted from top to bottom and columns from left to right. We have $[\emptyset] = \emptyset$.

The following hold, where $\lambda$, $\mu$, $\nu$ are integer partitions, and for $c = (i, j)$ we write $c^{T}$ for $(j, i)$, with row and column exchanged.

1. (Number of cells) For each natural number $i$, row $i$ of $[\lambda]$ has $\lambda_i$ cells. $[\lambda]$ is a finite set with $|\lambda|$ cells in total.
2. (Recognizing Young diagrams) Let $D \subseteq \mathbb{N} \times \mathbb{N}$ be a finite set. There is an integer partition $\lambda$ with $D = [\lambda]$ exactly when the following holds: whenever $(i, j) \in D$ and $i'$, $j'$ are natural numbers with $i' \le i$, $j' \le j$, then $(i', j') \in D$. Such a $\lambda$ is unique. In particular $[\lambda] = [\mu]$ implies $\lambda = \mu$.
3. (Conjugate partition) For each natural number $j$ let $\lambda'_j = |\{i \in \mathbb{N} : \lambda_i \ge j\}|$. There is exactly one integer partition $\lambda'$ having these numbers as its parts. We call $\lambda'$ the **conjugate partition** of $\lambda$, and we call $\lambda$ **self-conjugate** if $\lambda' = \lambda$.
   - (i) $[\lambda'] = \{c^{T} : c \in [\lambda]\}$ and $|\lambda'| = |\lambda|$. For natural numbers $i$, $j$, we have $j \le \lambda_i$ exactly when $i \le \lambda'_j$.
   - (ii) $(\lambda')' = \lambda$. Hence sending $\lambda$ to $\lambda'$ is a bijection from the set of partitions of $n$ to itself ($n \ge 0$).
   - (iii) $\lambda'_1 = \ell(\lambda)$ and $\ell(\lambda') = \lambda_1$. For every natural number $i$, $\lambda_i - \lambda_{i+1} = m_i(\lambda')$.
4. (Removable cells) For $c = (i, j) \in [\lambda]$ the following three conditions are equivalent.
   - (i) $\lambda_i > \lambda_{i+1}$ and $j = \lambda_i$.
   - (ii) $(i, j + 1) \notin [\lambda]$ and $(i + 1, j) \notin [\lambda]$.
   - (iii) $[\lambda] - \{c\}$ is the Young diagram of some integer partition.

   A cell satisfying these conditions is called a **removable cell** of $\lambda$, and the partition in (iii) is written $\lambda - c$. We have $|\lambda - c| = |\lambda| - 1$; the $i$th part of $\lambda - c$ is $\lambda_i - 1$, and the other parts are those of $\lambda$. If $|\lambda| \ge 1$, there is a removable cell. Each row and each column contains at most one removable cell. A cell $c$ is removable from $\lambda$ exactly when $c^{T}$ is removable from $\lambda'$, and then $(\lambda - c)' = \lambda' - c^{T}$.
5. (Counting by columns) For every integer $i \ge 0$,
   $$
   \sum_{j=1}^{\lambda_1} \min(i, \lambda'_j) = \sum_{r=1}^{i} \lambda_r .
   $$
   Both sides are the number of cells in the first $i$ rows of $[\lambda]$.
6. (Addable cells) Let $c = (i, j) \in \mathbb{N} \times \mathbb{N}$ with $c \notin [\lambda]$. The set $[\lambda] \cup \{c\}$ is the Young diagram of some integer partition exactly when $j = \lambda_i + 1$ and either $i = 1$ or $\lambda_{i-1} > \lambda_i$. Such a cell is called an **addable cell** of $\lambda$, and that partition is written $\lambda + c$.
   - (i) $|\lambda + c| = |\lambda| + 1$; the $i$th part of $\lambda + c$ is $\lambda_i + 1$, and the other parts are those of $\lambda$.
   - (ii) If $c$ is addable to $\lambda$, then $c$ is removable from $\lambda + c$ and $(\lambda + c) - c = \lambda$. If $c$ is removable from $\lambda$, then $c$ is addable to $\lambda - c$ and $(\lambda - c) + c = \lambda$.
   - (iii) The number of addable cells of $\lambda$ is one more than the number of removable cells of $\lambda$. In particular there is always an addable cell.
7. (Containment) $[\nu] \subseteq [\lambda]$ holds exactly when $\nu_i \le \lambda_i$ for every natural number $i$, and also exactly when $[\nu'] \subseteq [\lambda']$. In that case $[\lambda] - [\nu]$ has $|\lambda| - |\nu|$ cells, with $\lambda_i - \nu_i$ of them in row $i$ and $\lambda'_j - \nu'_j$ of them in column $j$. If $[\nu] \subseteq [\lambda]$ and $|\lambda| = |\nu| + 1$, there is exactly one removable cell $c$ with $\nu = \lambda - c$.

In the proof we use, about computations and inequalities for integers, (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle; that sums and differences of integers are integers is a fact accepted in the entry on even and odd numbers.
:::

## 직관

분할 $(5, 3, 3, 1)$을 벽 쪽(왼쪽)과 천장 쪽(위쪽)으로 바짝 붙여 쌓은 상자로 그리면 다음과 같습니다.
$$
\begin{array}{ccccc}
\square & \square & \square & \square & \square \\
\square & \square & \square \\
\square & \square & \square \\
\square
\end{array}
$$
아래로 갈수록 줄이 길어지지 않는다는 것이 분할의 조건입니다. (2)는 이 그림을 "어느 상자든 그 왼쪽과 위쪽이 비어 있지 않다"로 알아볼 수 있다고 말합니다. 이 조건은 왼쪽과 위쪽을 똑같이 대하므로, 그림을 대각선으로 뒤집어도 영 그림입니다. 그것이 켤레 분할이고, 열에 있는 상자의 개수를 왼쪽부터 읽은 것입니다. 상자를 하나 빼도 모양이 무너지지 않으려면 그 상자의 오른쪽과 아래쪽이 비어 있어야 합니다. 실제로 쌓은 상자와 다른 점도 있습니다. 천장에 매달린 상자는 없지만, 여기서는 위쪽으로 붙이는 것이 순서를 적는 약속일 뿐입니다.

(5)는 같은 칸들을 행으로 세느냐 열로 세느냐의 차이입니다. 처음 $i$개의 행에서 $j$열이 갖는 칸은 $\lambda'_j$개를 넘지 못하고 $i$개도 넘지 못합니다. 이 등식은 "처음 $i$개의 항의 합이 얼마나 큰가"를 열의 말로 바꾸어 주므로, 타블로에서 글자가 열마다 한 번씩만 나올 수 있다는 조건과 바로 맞물립니다.

$\lambda$에서 칸 하나를 떼거나 붙이는 일은 $n$의 분할과 $n - 1$의 분할, $n + 1$의 분할을 잇습니다. 분할에 관한 것을 $n$에 대한 귀납법으로 증명할 때 이 다리를 쓸 수 있습니다.

## 증명

:::idea
영 그림은 왼쪽과 위로 닫힌 유한집합이라는 판정 (2)를 먼저 증명한다. 켤레 분할, 칸을 떼는 것, 칸을 붙이는 것은 모두 "그 집합이 다시 왼쪽과 위로 닫혀 있는가"의 문제가 된다. 합의 등식은 같은 칸을 행으로, 열로 두 번 센 것이다.
:::

:::hint
$D$가 왼쪽과 위로 닫혀 있으면 $i$행에 있는 칸의 열 번호 전체는 어떤 모양의 집합인가?
:::

:::hint
(6)의 (iii)에서, $1$행이 아닌 $i$행에 칸을 붙일 수 있는 것은 바로 위 $i - 1$행에서 칸을 떼어 낼 수 있을 때이다.
:::

:::proof
**쓰는 사실.** 유한집합을 조각으로 나누어 원소를 세는 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)과 (4)의 (iii)이다. $D \subseteq \mathbb{N} \times \mathbb{N}$이 (2)의 조건을 만족할 때 이 증명에서 $D$가 **닫혀 있다**고 한다.

**(1)의 증명.** $i$행의 칸은 $1 \le j \le \lambda_i$인 $(i, j)$이므로 $\lambda_i$개이다. $\lambda_i \ge 1$인 $i$는 $\ell(\lambda)$ 이하이므로 $[\lambda]$는 유한집합이고, 행으로 나누어 세면 $\sum_{i=1}^{\ell(\lambda)} \lambda_i = |\lambda|$개이다.

**(2)의 증명.** $(i, j) \in [\lambda]$이고 $i' \le i$, $j' \le j$이면 $j' \le j \le \lambda_i \le \lambda_{i'}$이므로 $(i', j') \in [\lambda]$이다. 거꾸로 유한집합 $D$가 닫혀 있다고 하자. $i$마다 $a_i = |\{j : (i, j) \in D\}|$로 둔다. $D$가 닫혀 있으므로 이 집합은 원소와 함께 그보다 작은 자연수를 모두 포함하고, 따라서 $\{1, \dots, a_i\}$이다. $(i + 1, j) \in D$이면 $(i, j) \in D$이므로 $a_i \ge a_{i+1}$이다. $D$가 유한하므로 $D$의 칸의 행 번호보다 큰 $i$에서는 $a_i = 0$이다. 수의 분할과 합성열의 (2)에 의해 모든 $i$에서 $\lambda_i = a_i$인 분할 $\lambda$가 있고, $[\lambda] = D$이다. $D = [\lambda]$이면 $\lambda_i$는 $i$행의 칸의 개수로 정해지므로 $\lambda$는 하나뿐이다.

**(3)의 증명.** $D = \{c^{T} : c \in [\lambda]\}$는 원소가 $|\lambda|$개인 유한집합이고, $[\lambda]$가 닫혀 있으므로 $D$도 닫혀 있다. (2)에 의해 $D = [\kappa]$인 분할 $\kappa$가 하나 있고, $\kappa_j$는 $D$의 $j$행의 칸의 개수, 곧 $(i, j) \in [\lambda]$인 $i$의 개수 $|\{i : \lambda_i \ge j\}|$이다. 그러므로 $\lambda' = \kappa$이고, 모든 항이 정해진 분할은 하나뿐이다. (i)의 첫 문장은 이것이고, $j \le \lambda_i$와 $(i, j) \in [\lambda]$, $(j, i) \in [\lambda']$, $i \le \lambda'_j$가 차례로 동치이다. (ii) 행과 열을 두 번 맞바꾸면 제자리이므로 $[(\lambda')'] = [\lambda]$이고 (2)를 쓴다. (iii) $\lambda'_1 = |\{i : \lambda_i \ge 1\}| = \ell(\lambda)$이고, 이것을 $\lambda'$에 쓰면 $\ell(\lambda') = (\lambda')'_1 = \lambda_1$이다. $\lambda_i - \lambda_{i+1}$은 $\lambda_{i+1} < j \le \lambda_i$인 $j$의 개수이고, 이 조건은 (i)에 의해 $i \le \lambda'_j < i + 1$, 곧 $\lambda'_j = i$이다.

**(4)의 증명.** (i)이면 $j + 1 > \lambda_i$이고 $j > \lambda_{i+1}$이므로 (ii)이다. (ii)라 하자. $(a, b) \in [\lambda] - \{c\}$이고 $a' \le a$, $b' \le b$이면 $(a', b') \in [\lambda]$이다. $(a', b') = c$라면 $(a, b) \ne c$이므로 $a \ge i + 1$이거나 $b \ge j + 1$이고, $[\lambda]$가 닫혀 있으므로 $(i + 1, j)$나 $(i, j + 1)$이 $[\lambda]$에 속하게 되어 (ii)와 어긋난다. 곧 $[\lambda] - \{c\}$는 닫혀 있고 (2)에 의해 (iii)이다. (iii)이라 하자. $(i, j + 1)$이나 $(i + 1, j)$가 $[\lambda]$에 속하면 그것은 $[\lambda] - \{c\}$의 원소이고, 이 집합이 닫혀 있으므로 $c$도 그 원소가 되어 어긋난다. 따라서 $j \le \lambda_i < j + 1$이고 $\lambda_{i+1} < j$이므로 (i)이다.

$\lambda - c$의 크기와 항은 (1)에 의해 행마다 칸을 세어 얻는다. $\ell = \ell(\lambda) \ge 1$이면 $\lambda_\ell \ge 1 > 0 = \lambda_{\ell+1}$이므로 $(\ell, \lambda_\ell)$이 떼어 낼 수 있는 칸이다. (i)에 의해 한 행에는 많아야 하나이다. 조건 (ii)는 행과 열을 맞바꾸어도 같은 꼴이므로 $c$가 $\lambda$에서 떼어 낼 수 있는 칸인 것과 $c^{T}$가 $\lambda'$에서 떼어 낼 수 있는 칸인 것은 동치이다. 따라서 한 열에도 많아야 하나이고, $[\lambda] - \{c\}$의 행과 열을 맞바꾸면 $[\lambda'] - \{c^{T}\}$이므로 $(\lambda - c)' = \lambda' - c^{T}$이다.

**(5)의 증명.** $1 \le j \le \lambda_1$일 때 $j$열의 칸은 $1 \le r \le \lambda'_j$인 $(r, j)$이므로, 처음 $i$개의 행에 있는 것은 $\min(i, \lambda'_j)$개이다. $j > \lambda_1$인 열에는 칸이 없다. 처음 $i$개의 행에 있는 칸을 열로 나누어 세면 왼쪽이고, 행으로 나누어 세면 (1)에 의해 오른쪽이다.

**(6)의 증명.** $E = [\lambda] \cup \{c\}$가 닫혀 있다고 하자. $j \ge 2$이면 $(i, j - 1) \in E$이고 이것은 $c$가 아니므로 $j - 1 \le \lambda_i$이다. $j = 1$이어도 $j - 1 = 0 \le \lambda_i$이다. $c \notin [\lambda]$이므로 $j > \lambda_i$이고, 따라서 $j = \lambda_i + 1$이다. $i \ge 2$이면 $(i - 1, j) \in [\lambda]$이므로 $\lambda_{i-1} \ge j > \lambda_i$이다. 거꾸로 $j = \lambda_i + 1$이고 $i = 1$이거나 $\lambda_{i-1} > \lambda_i$라 하자. $i' \le i$, $j' \le j$이고 $(i', j') \ne c$라 하자. $i' = i$이면 $j' \le \lambda_i$이고, $i' < i$이면 $\lambda_{i'} \ge \lambda_{i-1} \ge \lambda_i + 1 = j \ge j'$이다. 어느 경우에나 $(i', j') \in [\lambda]$이므로 $E$는 닫혀 있다. (2)에 의해 첫 문장이 증명되었다.

(i)은 행마다 칸을 센 것이다. (ii) $[\lambda + c] - \{c\} = [\lambda]$이므로 (4)의 (iii)에 의해 $c$는 $\lambda + c$에서 떼어 낼 수 있고 $(\lambda + c) - c = \lambda$이다. $c$가 $\lambda$에서 떼어 낼 수 있으면 $c \notin [\lambda - c]$이고 $[\lambda - c] \cup \{c\} = [\lambda]$이므로 둘째 문장도 성립한다. (iii) (4)의 (i)에 의해 $i$행에 떼어 낼 수 있는 칸이 있는 것은 정확히 $\lambda_i > \lambda_{i+1}$일 때이고, 한 행에 많아야 하나이다. 방금 보인 것에 의해 $i$행에 붙일 수 있는 칸이 있는 것은 정확히 $i = 1$이거나 $i - 1$행에 떼어 낼 수 있는 칸이 있을 때이고, 역시 한 행에 많아야 하나이다. 따라서 붙일 수 있는 칸은 $1$행의 하나와, 떼어 낼 수 있는 칸마다 그 다음 행의 하나이다.

**(7)의 증명.** 모든 $i$에서 $\nu_i \le \lambda_i$이면 정의에 의해 $[\nu] \subseteq [\lambda]$이다. 거꾸로 $[\nu] \subseteq [\lambda]$이면 $i$행의 칸의 개수를 견주어 $\nu_i \le \lambda_i$이다. 행과 열을 맞바꾸면 $[\nu] \subseteq [\lambda]$와 $[\nu'] \subseteq [\lambda']$은 같은 조건이다. 칸의 개수는 (1)을 $\lambda$, $\nu$와 $\lambda'$, $\nu'$에 써서 뺀 것이다. $|\lambda| = |\nu| + 1$이면 $[\lambda] - [\nu]$는 칸 하나 $c$로 이루어지고 $[\nu] = [\lambda] - \{c\}$이므로, (4)의 (iii)에 의해 $c$는 떼어 낼 수 있는 칸이고 $\nu = \lambda - c$이다. 이런 $c$는 $[\lambda] - [\nu]$의 원소이므로 하나뿐이다. $\square$
:::

## 예시와 반례

:::example[$(5, 3, 3, 1)$의 켤레 분할과 떼고 붙일 수 있는 칸]
$\lambda = (5, 3, 3, 1)$의 열을 왼쪽부터 세면 칸이 $4$, $3$, $3$, $1$, $1$개이므로 $\lambda' = (4, 3, 3, 1, 1)$입니다. $\ell(\lambda') = 5 = \lambda_1$이고 $\lambda'_1 = 4 = \ell(\lambda)$입니다.

떼어 낼 수 있는 칸은 $(1, 5)$, $(3, 3)$, $(4, 1)$의 셋입니다. $2$행의 끝 칸 $(2, 3)$은 바로 아래에 $(3, 3)$이 있어 떼어 낼 수 없습니다. 붙일 수 있는 칸은 $(1, 6)$, $(2, 4)$, $(4, 2)$, $(5, 1)$의 넷으로 하나 더 많습니다. $3$행에는 붙일 수 없습니다. $\lambda_2 = \lambda_3$이기 때문입니다.
:::

:::example[처음 두 행의 칸을 열마다 세기]
같은 $\lambda = (5, 3, 3, 1)$에서 $i = 2$이면 (5)의 왼쪽은
$$
\begin{aligned}
&\min(2, 4) + \min(2, 3) + \min(2, 3) \\
&\quad + \min(2, 1) + \min(2, 1) \\
&= 2 + 2 + 2 + 1 + 1 = 8
\end{aligned}
$$
이고 오른쪽은 $5 + 3 = 8$입니다.
:::

:::counterexample[닫혀 있지 않은 집합 $\{(1, 1), (1, 3), (2, 1)\}$]
이 집합은 칸이 세 개이지만 $(1, 3)$이 있고 $(1, 2)$가 없으므로 (2)의 조건을 만족하지 않고, 어느 분할의 영 그림도 아닙니다. 행마다 칸의 개수만 세면 $2$개와 $1$개여서 분할 $(2, 1)$이 나오지만, $[(2, 1)] = \{(1, 1), (1, 2), (2, 1)\}$은 다른 집합입니다.
:::

## 확인 질문

:::check[$(4, 4, 1)$의 켤레 분할은 무엇이고, 그 분할에서 떼어 낼 수 있는 칸은 몇 개인가?]
열의 칸 수는 $3$, $2$, $2$, $2$이므로 켤레 분할은 $(3, 2, 2, 2)$입니다. $(4, 4, 1)$에서 떼어 낼 수 있는 칸은 $(2, 4)$와 $(3, 1)$의 둘이고, (4)에 의해 켤레 분할에서는 $(4, 2)$와 $(1, 3)$의 둘입니다.
:::

:::check[$5$의 분할 가운데 자기켤레인 것은 무엇인가?]
$(5)$와 $(1^5)$, $(4, 1)$과 $(2, 1^3)$, $(3, 2)$와 $(2^2, 1)$이 서로 켤레이고 남은 $(3, 1^2)$만 자기켤레입니다. 자기켤레 분할은 대각선으로 뒤집어도 그림이 그대로인 분할입니다.
:::
