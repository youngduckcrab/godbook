---
title: 행렬군의 콤팩트성
title_en: Compactness of Matrix Groups
aliases: [콤팩트 행렬군, compact matrix group, compact matrix Lie group]
kind: proposition
field: lie-groups
msc: ["22E15", "22C05"]
level: undergrad
summary: 닫힌 행렬군이 콤팩트인 것은 정확히 행렬 전체의 공간에서 닫혀 있고 유계일 때이다. 직교군, 회전군, 유니터리 군, 특수 유니터리 군은 콤팩트이고 일반선형군은 콤팩트가 아니다. 특수선형군은 1 × 1 일 때만 콤팩트이다. 콤팩트인 행렬군의 원소는 모두 행렬식의 절댓값이 1 이다.
proof: full
requires: [closed-matrix-group, matrix-space-metric, compact-space, rotation-group, special-unitary-group, special-linear-group, matrix-group-examples, compact-metric-closed-and-bounded, closed-subset-of-compact, extreme-value-theorem-for-compact-spaces, determinant-over-a-field, geometric-sequence-limit]
sources:
  - ref: hall-groups-and-representations
    loc: "2장 3절 Compactness, Definition 2.4, p.15; 2장 3.1 Examples of compact groups, p.15; 2장 3.2 Examples of non-compact groups, p.16"
    checked: original
    note: "출처는 matrix Lie group 이 콤팩트라는 것을 두 조건(그 군의 행렬열이 수렴하면 극한이 다시 그 군에 든다, 성분의 절댓값이 한 수를 넘지 않는다)으로 정의하고, 이것이 열린 덮개로 정의한 콤팩트와 같다는 것은 해석학의 표준 정리라고 적는다. 이 항목은 열린 덮개의 정의를 쓰고 (1)로 두 조건과 잇는다. 출처 p.15 는 O(n), SO(n), U(n), SU(n) 이 콤팩트임을 보이고, p.16 은 GL(n; ℝ) 과 GL(n; ℂ) 이 첫째 조건을, SL(n; ℝ) 과 SL(n; ℂ) 이 n = 1 일 때를 빼고 둘째 조건을 어긴다고 적으며 대각성분이 n, 1/n, 1, …, 1 인 행렬을 든다. 하이젠베르크 군도 둘째 조건을 어기는 군으로 들고 확인은 독자에게 맡긴다. 같은 목록에 유클리드 군 E(n) 과 ℝ*, ℂ* 도 있다. (5)의 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. 닫힌 행렬군은 [[closed-matrix-group|닫힌 행렬군]]의 뜻이고, 노름 $\lVert \cdot \rVert_F$와 거리는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이다. 콤팩트 공간과 콤팩트 부분집합은 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이고, 행렬의 군에는 $M_{n \times n}(F)$의 부분공간 위상을 준다. $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]], $\operatorname{U}(n)$과 $\operatorname{SU}(n)$은 [[special-unitary-group|유니터리 군과 특수 유니터리 군]], $SL_n(F)$는 [[special-linear-group|특수선형군]], $\operatorname{Heis}$와 $H_a$는 [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 것이다.

유계는 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 거리공간의 유계 집합의 뜻이다. $S \subseteq M_{n \times n}(F)$가 유계인 것은 정확히 모든 $A \in S$에서 $\lVert A \rVert_F \le L$인 실수 $L$이 있을 때이다.

1. (판정) $G$가 $GL_n(F)$의 부분군이면, $G$가 콤팩트인 것은 정확히 $G$가 $M_{n \times n}(F)$에서 닫힌집합이고 유계일 때이다. 이때 $G$는 닫힌 행렬군이다.
2. (콤팩트인 군) $\operatorname{O}(n)$, $\operatorname{SO}(n)$, $\operatorname{U}(n)$, $\operatorname{SU}(n)$은 콤팩트이다. $\operatorname{O}(n)$에 포함되는 $\mathbb{R}$ 위의 닫힌 행렬군과 $\operatorname{U}(n)$에 포함되는 $\mathbb{C}$ 위의 닫힌 행렬군은 모두 콤팩트이다.
3. (콤팩트가 아닌 군) $GL_n(F)$는 콤팩트가 아니다. $SL_n(F)$가 콤팩트인 것은 정확히 $n = 1$일 때이다.
4. (두 조건은 따로 논다)
   - (i) $\operatorname{Heis}$는 $M_{3 \times 3}(\mathbb{R})$에서 닫힌집합이지만 유계가 아니다.
   - (ii) $a$가 무리수이면 $H_a$는 유계이지만 $M_{2 \times 2}(\mathbb{C})$에서 닫힌집합이 아니다.

   따라서 두 군은 모두 콤팩트가 아니다.
5. (행렬식) $G$가 $GL_n(F)$의 부분군이고 콤팩트이면 모든 $A \in G$에서 $|\det A| = 1$이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and $n$ a natural number. Closed matrix groups, the norm $\lVert \cdot \rVert_F$ with its metric, compactness, and the groups $\operatorname{O}(n)$, $\operatorname{SO}(n)$, $\operatorname{U}(n)$, $\operatorname{SU}(n)$, $SL_n(F)$, $\operatorname{Heis}$ and $H_a$ are those of the corresponding entries; groups of matrices carry the subspace topology of $M_{n \times n}(F)$.

Boundedness is that of subsets of a metric space. A set $S \subseteq M_{n \times n}(F)$ is bounded exactly when there is a real number $L$ with $\lVert A \rVert_F \le L$ for all $A \in S$.

1. (Criterion) A subgroup $G$ of $GL_n(F)$ is compact exactly when $G$ is closed in $M_{n \times n}(F)$ and bounded. In that case $G$ is a closed matrix group.
2. (Compact groups) $\operatorname{O}(n)$, $\operatorname{SO}(n)$, $\operatorname{U}(n)$ and $\operatorname{SU}(n)$ are compact. Every closed matrix group over $\mathbb{R}$ contained in $\operatorname{O}(n)$, and every closed matrix group over $\mathbb{C}$ contained in $\operatorname{U}(n)$, is compact.
3. (Non-compact groups) $GL_n(F)$ is not compact. $SL_n(F)$ is compact exactly when $n = 1$.
4. (The two conditions are independent)
   - (i) $\operatorname{Heis}$ is closed in $M_{3 \times 3}(\mathbb{R})$ but not bounded.
   - (ii) If $a$ is irrational, $H_a$ is bounded but not closed in $M_{2 \times 2}(\mathbb{C})$.

   Hence neither group is compact.
5. (Determinant) If $G$ is a subgroup of $GL_n(F)$ and is compact, then $|\det A| = 1$ for all $A \in G$.
:::

## 직관

목줄을 맨 강아지를 떠올려 봅시다. 목줄의 길이가 정해져 있으면 강아지는 멀리 달아나지 못합니다. 유계라는 조건이 이 목줄입니다. 닫혀 있다는 조건은 울타리에 구멍이 없다는 것입니다. 얼마든지 가까이 갈 수 있는 자리는 실제로 설 수 있는 자리입니다. 행렬의 군이 콤팩트이려면 둘 다 필요합니다.

직교행렬과 유니터리 행렬은 노름이 모두 $\sqrt{n}$이라 목줄이 저절로 매여 있습니다. 그래서 그 안의 닫힌 행렬군은 모두 콤팩트입니다.

(5)는 군이라서 생기는 일입니다. 행렬식의 절댓값이 $1$보다 큰 원소가 하나라도 있으면, 그 원소를 거듭해서 곱할 때 행렬식이 한없이 커집니다. 거듭제곱도 모두 군의 원소이므로 이것은 목줄이 있다는 것과 어긋납니다. 절댓값이 $1$보다 작은 원소가 있으면 그 역행렬로 같은 일이 생깁니다.

## 증명

:::idea
(1)은 행렬 공간의 콤팩트 부분집합의 판정을 그대로 쓴다. (2)–(4)는 노름을 계산해 (1)에 넣는다. (5)는 콤팩트 공간 위에서 연속함수 $|\det|$가 유계라는 것과, $|c| > 1$이면 $c$의 거듭제곱이 유계가 아니라는 것을 견준다.
:::

:::hint
(2)에서 $\operatorname{O}(n)$에 포함되는 닫힌 행렬군 $G$는 $GL_n(\mathbb{R})$에서만 닫혀 있다고 가정되어 있다. $G$가 $\operatorname{O}(n)$ 안에서 닫혀 있는지부터 보자.
:::

:::hint
(3)에서는 노름이 얼마든지 큰 원소를 하나씩 찾으면 된다. $GL_n(F)$에는 $cI_n$이 있다.
:::

:::proof
"노름의 ($n$)"은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 번호이다.

**유계의 두 꼴.** 모든 $A \in S$에서 $\lVert A \rVert_F \le L$이면 $S$는 중심이 영행렬이고 반지름이 $|L| + 1$인 열린 공에 포함된다. 거꾸로 $S$가 중심이 $B$이고 반지름이 $r$인 열린 공에 포함되면 모든 $A \in S$에서 $\lVert A \rVert_F \le \lVert B \rVert_F + r$이다. $S = \emptyset$이면 두 조건이 모두 성립한다.

**(1)의 증명.** 노름의 (5)의 (ii)가 첫째 문장이다. $M_{n \times n}(F)$에서 닫힌집합인 $GL_n(F)$의 부분군은 [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 닫힌 행렬군이다.

**(2)의 증명.** [[rotation-group|직교군과 회전군]]의 (1)과 [[special-unitary-group|유니터리 군과 특수 유니터리 군]]의 (1)에 의해 네 군은 $n \times n$ 행렬 전체의 공간에서 닫힌집합이고 모든 원소의 노름이 $\sqrt{n}$이다. 따라서 (1)에 의해 콤팩트이다. 이제 $K$가 $\operatorname{O}(n)$이거나 $\operatorname{U}(n)$이고 $G$가 $K$에 포함되는 닫힌 행렬군이라 하자. $G$는 $GL_n(F)$에서 닫힌집합이고 $G \subseteq K \subseteq GL_n(F)$이므로 $K$에서 닫힌집합이다. $K$가 콤팩트이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)에 의해 $G$는 콤팩트이다.

**(3)의 증명.** 자연수 $m$에서 $mI_n \in GL_n(F)$이고 노름의 (1)에 의해 $\lVert mI_n \rVert_F = m\sqrt{n} \ge m$이다. 따라서 $GL_n(F)$는 유계가 아니고 (1)에 의해 콤팩트가 아니다. [[special-linear-group|특수선형군]]의 (3)에 의해 $n \ge 2$이면 $SL_n(F)$는 유계가 아니므로 콤팩트가 아니다. $n = 1$이면 $SL_1(F) = \{I_1\}$은 유계이고, 같은 항목의 (1)에 의해 닫힌집합이므로 콤팩트이다.

**(4)의 증명.** (i) [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 (1)에 의해 닫힌집합이다. 자연수 $m$에 대하여 $a = m$, $b = c = 0$인 원소의 노름은 $m$ 이상이므로(노름의 (3)의 (i)) 유계가 아니다. (ii) $H_a$의 원소는 $|\exp(it)| = |\exp(iat)| = 1$이므로 노름이 $\sqrt{2}$이다. $H_a$가 $M_{2 \times 2}(\mathbb{C})$에서 닫힌집합이면 [[closed-matrix-group|닫힌 행렬군]]의 (1)에 의해 닫힌 행렬군인데, [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 (5)의 (ii)에 의해 그렇지 않다. 따라서 닫힌집합이 아니다. 두 군 모두 (1)에 의해 콤팩트가 아니다.

**(5)의 증명.** 노름의 (4)의 (i)과 절댓값의 연속에 의해 $A$에서의 값이 $|\det A|$인 함수 $G \to \mathbb{R}$는 연속이다. $I_n \in G$이므로 $G \ne \emptyset$이고, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 모든 $B \in G$에서 $|\det B| \le L$인 실수 $L$이 있다. $A \in G$이고 $|\det A| > 1$이라 하자. 모든 자연수 $m$에서 $A^m \in G$이고, 행렬식은 곱을 보존하므로([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)) $|\det A|^m = |\det(A^m)| \le L$이다. 이것은 $1$보다 큰 수의 거듭제곱의 수열이 유계가 아니라는 [[geometric-sequence-limit|등비수열의 극한]]의 (3)과 어긋난다. 따라서 모든 $A \in G$에서 $|\det A| \le 1$이다. $A^{-1} \in G$이므로 $|\det A|^{-1} = |\det(A^{-1})| \le 1$이기도 하다. 그러므로 $|\det A| = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[대각성분의 절댓값이 1 인 대각행렬의 군]
$\theta_1$, $\theta_2$가 실수일 때 $\operatorname{diag}(\exp(i\theta_1), \exp(i\theta_2))$ 꼴의 행렬 전체를 봅시다. 이것은 $\operatorname{U}(2)$의 원소 가운데 대각행렬인 것 전체입니다. 대각행렬이라는 조건은 두 성분이 $0$이라는 것이므로 닫힌 조건이고, (2)에 의해 이 군은 콤팩트입니다. (4)의 $H_a$는 이 군의 부분군입니다. 콤팩트인 군의 부분군이라도 닫혀 있지 않으면 콤팩트가 아닙니다.
:::

:::example[유한군]
$GL_n(F)$의 부분군이 유한집합이면 콤팩트입니다. 따라서 (5)에 의해 그 원소의 행렬식은 절댓값이 $1$입니다. 실행렬이면 $1$이거나 $-1$입니다. 치환행렬의 행렬식이 그렇습니다.
:::

:::counterexample[원소의 행렬식이 모두 1이지만 콤팩트가 아닌 군]
(5)의 거꾸로는 성립하지 않습니다. $SL_2(\mathbb{R})$의 원소는 행렬식이 모두 $1$이지만 (3)에 의해 $SL_2(\mathbb{R})$는 콤팩트가 아닙니다.
:::

:::counterexample[행렬식이 1보다 큰 원소를 가진 콤팩트 부분집합]
(5)에는 군이라는 가정이 필요합니다. $\{2I_n\}$은 원소가 하나인 콤팩트 부분집합이지만 그 원소의 행렬식은 $2^n$입니다. 부분군이라면 $4I_n$, $8I_n$, $\dots$도 모두 들어 있어야 합니다.
:::

## 확인 질문

:::check[1 × 1 양수 행렬의 군은 콤팩트인가?]
아닙니다. $\{(x) : x > 0\}$은 $GL_1(\mathbb{R})$의 부분군이고 $(2)$를 원소로 갖습니다. 그 행렬식은 $2$이므로 (5)에 의해 콤팩트가 아닙니다. 이 군은 유계도 아니고 $M_{1 \times 1}(\mathbb{R})$에서 닫혀 있지도 않습니다.
:::

:::check[콤팩트인 행렬군의 켤레도 콤팩트인가?]
그렇습니다. $G$가 콤팩트이고 $Q \in GL_n(F)$이면 $A$에서의 값이 $QAQ^{-1}$인 함수는 연속이므로 $QGQ^{-1}$도 콤팩트입니다. 예컨대 $\operatorname{SO}(2)$의 켤레는 $\operatorname{SO}(2)$에 포함되지 않을 수 있지만 언제나 콤팩트입니다.
:::
