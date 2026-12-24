---
title: 행렬군의 차원과 이산 부분군
title_en: Dimension of a Matrix Group and Discrete Groups
aliases: [행렬군의 차원, 이산 행렬군, 행렬군의 이산 부분군, dimension of a Lie group, discrete subgroup, discrete matrix group]
kind: definition
field: lie-groups
msc: ["22E15", "22E40"]
level: undergrad
summary: 닫힌 행렬군의 차원은 그 리 대수의 실벡터공간으로서의 차원이다. 차원이 0인 것은 단위행렬이 고립점, 곧 군이 이산일 때이고, 콤팩트하고 이산인 군은 유한하다. 큰 군과 차원이 같은 닫힌 부분군은 그 안에서 열려 있다.
requires: [closed-matrix-group, lie-algebra-of-a-matrix-group, matrix-space-metric, topology-examples, dimension, lie-algebras-of-classical-groups, dimension-of-subspace, closed-subgroup-theorem, compact-space, lie-algebra-examples, neighborhood-generates-connected-matrix-group, isomorphism, isomorphic-iff-equal-dimension]
sources:
  - ref: gorodnik-lie-groups
    loc: "1.2절 Lie algebras, Proposition 1.10의 앞 문장 (p.8)"
    checked: original
    note: "출처는 지수 사상을 쓰면 리 군이 국소적으로 차원이 dim(L(G)) 인 유클리드 공간처럼 보인다고 적는다. 이 항목은 이 수를 군의 차원의 정의로 삼는다."
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 7절 The Exponential Mapping, Theorem 3.23 (p.44); 5절 The Lie Algebra of a Matrix Lie Group, 5.2–5.5소절 (p.37–38); Chapter 2 Matrix Lie Groups, 2.4소절 (p.11)"
    checked: original
    note: "(1), (2), (3)의 증명은 출처 Theorem 3.23 에 해당하는 닫힌 부분군 정리를 쓴다. (4)의 표는 5.2–5.5소절(p.37–38)이 구한 리 대수들의 차원을 센 것이다. Chapter 2 의 2.4소절(p.11)은 SO(n) 의 차원이 O(n) 과 같고 SU(n) 의 차원이 U(n) 보다 하나 작다고 적는다((4)의 표에서 읽을 수 있다)."
  - ref: etingof-lie-groups
    loc: "6.1절 First examples of classical groups, Exercise 6.5 (p.37)"
    checked: original
    note: "출처는 SL_n, O_n, SU_n 등의 차원을 계산하라고 하고 답을 함께 적는다. (4)와 같은 값이다. 복소 군의 차원은 출처에서는 ℂ 위의 것이고 (4)에서는 ℝ 위의 것이라 두 배가 된다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]], 노름 $\lVert \cdot \rVert_F$는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 것이고, $G$에는 $M_{n \times n}(F)$의 부분공간 위상을 준다. 이산위상은 [[topology-examples|위상의 예]]의 것이다.

**차원.** 실벡터공간 $\operatorname{Lie}(G)$의 [[dimension|차원]]을 $G$의 **차원**(dimension)이라 하고 $\dim G$로 쓴다. $F = \mathbb{C}$여도 $\mathbb{R}$ 위에서 센다. $\operatorname{Lie}(G)$는 유한차원인 실벡터공간 $M_{n \times n}(F)$의 부분공간이므로 $\dim G$는 언제나 $0$ 이상인 정수로 정해진다.

**이산.** 실수 $\varepsilon > 0$이 있어 $\lVert A - I_n \rVert_F < \varepsilon$인 $A \in G$가 $I_n$뿐일 때 $G$가 **이산**(discrete)이라 한다.

다음이 성립한다.

1. (차원이 0인 군) 다음 넷은 서로 같은 말이다.
   - (가) $\dim G = 0$이다.
   - (나) $\operatorname{Lie}(G) = \{O\}$이다.
   - (다) $G$는 이산이다.
   - (라) $G$의 부분공간 위상은 이산위상이다.
2. (콤팩트한 이산군) $G$가 유한집합인 것은 정확히 $G$가 콤팩트하고 이산일 때이다.
3. (닫힌 부분군의 차원) $H$가 $F$ 위의 $n \times n$ 닫힌 행렬군이고 $H \subseteq G$라 하자. 그러면 $\dim H \le \dim G$이다. $\dim H = \dim G$인 것은 정확히 $\operatorname{Lie}(H) = \operatorname{Lie}(G)$일 때이고, 또 정확히 $H$가 $G$에서 열린집합일 때이다. 특히 $\dim G$가 $F = \mathbb{R}$이면 $n^2$, $F = \mathbb{C}$이면 $2n^2$인 것은 정확히 $G$가 $GL_n(F)$에서 열린집합일 때이다.
4. (고전적인 군의 차원)
   $$
   \begin{aligned}
   &\dim GL_n(\mathbb{R}) = n^2, \\
   &\dim GL_n(\mathbb{C}) = 2n^2, \\
   &\dim SL_n(\mathbb{R}) = n^2 - 1, \\
   &\dim SL_n(\mathbb{C}) = 2n^2 - 2, \\
   &\dim \operatorname{O}(n) = \dim \operatorname{SO}(n) \\
   &\quad = \tfrac{1}{2}n(n - 1), \\
   &\dim \operatorname{U}(n) = n^2, \\
   &\dim \operatorname{SU}(n) = n^2 - 1
   \end{aligned}
   $$
   이다. 특히 $\dim \operatorname{SO}(3) = \dim \operatorname{SU}(2) = 3$이다.
5. (체를 바꾸기와 켤레) $F = \mathbb{C}$이면 $\dim \mathsf{R}_n(G) = \dim G$이고, $F = \mathbb{R}$이면 $\dim \iota(G) = \dim G$이다. $Q \in GL_n(F)$이면 $\dim QGQ^{-1} = \dim G$이다. $\mathsf{R}_n(G)$와 $\iota(G)$는 닫힌 행렬군의 (4)와 (6)의 것이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$ with the subspace topology of $M_{n \times n}(F)$.

**Dimension.** The dimension of the real vector space $\operatorname{Lie}(G)$ is called the **dimension** of $G$ and is written $\dim G$. It is counted over $\mathbb{R}$ also when $F = \mathbb{C}$. Since $\operatorname{Lie}(G)$ is a subspace of the finite-dimensional real vector space $M_{n \times n}(F)$, it is always a well-defined non-negative integer.

**Discreteness.** $G$ is **discrete** if there is a real $\varepsilon > 0$ such that $I_n$ is the only $A \in G$ with $\lVert A - I_n \rVert_F < \varepsilon$.

1. (Groups of dimension 0) The following four are equivalent.
   - (a) $\dim G = 0$.
   - (b) $\operatorname{Lie}(G) = \{O\}$.
   - (c) $G$ is discrete.
   - (d) The subspace topology of $G$ is the discrete topology.
2. (Compact discrete groups) $G$ is finite if and only if $G$ is compact and discrete.
3. (Dimension of a closed subgroup) Let $H$ be an $n \times n$ closed matrix group over $F$ with $H \subseteq G$. Then $\dim H \le \dim G$. Equality holds if and only if $\operatorname{Lie}(H) = \operatorname{Lie}(G)$, and also if and only if $H$ is open in $G$. In particular $\dim G$ equals $n^2$ (for $F = \mathbb{R}$) or $2n^2$ (for $F = \mathbb{C}$) if and only if $G$ is open in $GL_n(F)$.
4. (Dimensions of the classical groups)
   $$
   \begin{aligned}
   &\dim GL_n(\mathbb{R}) = n^2, \\
   &\dim GL_n(\mathbb{C}) = 2n^2, \\
   &\dim SL_n(\mathbb{R}) = n^2 - 1, \\
   &\dim SL_n(\mathbb{C}) = 2n^2 - 2, \\
   &\dim \operatorname{O}(n) = \dim \operatorname{SO}(n) \\
   &\quad = \tfrac{1}{2}n(n - 1), \\
   &\dim \operatorname{U}(n) = n^2, \\
   &\dim \operatorname{SU}(n) = n^2 - 1.
   \end{aligned}
   $$
   In particular $\dim \operatorname{SO}(3) = \dim \operatorname{SU}(2) = 3$.
5. (Changing the field, conjugation) If $F = \mathbb{C}$ then $\dim \mathsf{R}_n(G) = \dim G$; if $F = \mathbb{R}$ then $\dim \iota(G) = \dim G$. If $Q \in GL_n(F)$ then $\dim QGQ^{-1} = \dim G$.
:::

## 직관

철길 위의 기차는 앞뒤로만 움직이고, 바다 위의 배는 앞뒤와 좌우로 움직입니다. 아주 조금 움직일 때 서로 섞이지 않는 방향이 몇 개인지를 세면 철길은 $1$, 바다는 $2$입니다. $\dim G$는 단위행렬에서 $G$ 안으로 움직일 수 있는 방향을 이렇게 센 수입니다. 닫힌 부분군 정리에 의해 단위행렬 근처의 원소는 $\operatorname{Lie}(G)$의 원소 하나로 적히므로, 이 수는 가까운 원소를 적는 데 필요한 실수의 개수이기도 합니다.

징검다리의 돌은 움직일 수 있는 방향이 없습니다. 한 돌에서 다른 돌로 가려면 건너뛰어야 합니다. 차원이 $0$인 군이 이렇습니다. (1)은 "조금 움직일 방향이 없다"와 "가까이에 다른 원소가 없다"가 같은 말이라는 것이고, 이 가운데 앞의 것에서 뒤의 것이 나오는 데 닫힌 부분군 정리가 필요합니다. (2)는 넓이가 유한한 연못에는 서로 한 걸음 이상 떨어진 돌을 끝없이 놓을 수 없다는 것과 같습니다.

## 증명

:::idea
(1)과 (3)은 닫힌 부분군 정리의 (5), 곧 리 대수의 포함과 단위행렬 근처에서의 포함이 같은 말이라는 것에서 나온다. 이산이라는 것은 단위행렬 근처에서 $\{I_n\}$과 같다는 것이고, $H$가 열려 있다는 것은 단위행렬 근처에서 $G$와 같다는 것이다.
:::

:::hint
$\{I_n\}$도 닫힌 행렬군이다. 그 리 대수는 무엇인가? (1)을 $\{I_n\}$과 $G$의 비교로 읽어 보라.
:::

:::proof
$\dim G$가 정해진다는 것은 $\operatorname{Lie}(G)$가 $M_{n \times n}(F)$의 $\mathbb{R}$ 위의 부분공간이고(행렬군의 리 대수의 (1)) $M_{n \times n}(F)$가 유한차원이라는 것([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (5))에서 나온다([[dimension-of-subspace|부분공간의 차원]]의 (1)).

**(1)의 증명.** (가)와 (나)가 같은 말인 것은 유한차원과 차원의 (3)이다. $\operatorname{Lie}(\{I_n\}) = \{O\}$이므로(고전적인 행렬군의 리 대수의 (1)), (나)는 $\operatorname{Lie}(G) \subseteq \operatorname{Lie}(\{I_n\})$이라는 것과 같다. [[closed-subgroup-theorem|닫힌 부분군 정리]]의 (5)에 의해 이것은 $\varepsilon > 0$이 있어 $\lVert A - I_n \rVert_F < \varepsilon$인 모든 $A \in G$가 $\{I_n\}$에 속한다는 것, 곧 (다)와 같다.

(라)이면 $\{I_n\}$이 $G$의 열린집합이므로 (다)이다. (다)이면 $\{I_n\}$이 $G$의 열린집합이다. $B \in G$이면 $A$에서의 값이 $BA$인 함수 $G \to G$는 위상동형사상이므로(닫힌 행렬군의 (5)의 (ii)) $\{B\}$도 열린집합이다. $G$의 모든 부분집합은 이런 집합들의 합집합이므로 열린집합이고, (라)이다.

**(2)의 증명.** $G$가 유한집합이면 [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (ii)에 의해 콤팩트하다. [[lie-algebra-examples|행렬군의 리 대수의 예]]의 (7)에 의해 $\operatorname{Lie}(G) = \{O\}$이므로 (1)에 의해 이산이다. 거꾸로 $G$가 콤팩트하고 이산이면 (1)에 의해 그 위상은 이산위상이고, 열린 덮개와 콤팩트 공간의 (8)의 (iv)에 의해 $G$는 유한집합이다.

**(3)의 증명.** 행렬군의 리 대수의 (5)의 (i)에 의해 $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$이다. 부분공간의 차원의 (5)에 의해 $\dim H \le \dim G$이고, 두 차원이 같은 것은 정확히 $\operatorname{Lie}(H) = \operatorname{Lie}(G)$일 때이다. $H \subseteq G$이므로 이것은 $\operatorname{Lie}(G) \subseteq \operatorname{Lie}(H)$라는 것과 같고, 닫힌 부분군 정리의 (5)에 의해 $\varepsilon > 0$이 있어 $\lVert A - I_n \rVert_F < \varepsilon$인 모든 $A \in G$가 $H$에 속한다는 것과 같다. [[neighborhood-generates-connected-matrix-group|연결 행렬군은 단위행렬의 근방으로 생성된다]]의 (1)에 의해 이것은 $H$가 $G$에서 열린집합이라는 것과 같다. 마지막 문장은 $GL_n(F)$와 그 닫힌 부분군 $G$에 이것을 쓴 것이다. $\operatorname{Lie}(GL_n(F)) = M_{n \times n}(F)$의 차원은 $n^2$이거나 $2n^2$이다.

**(4)의 증명.** 고전적인 행렬군의 리 대수의 (1)–(5)이다.

**(5)의 증명.** 행렬군의 리 대수의 (6)과 (5)의 (iii)에 의해, $X$에서의 값이 $\mathsf{R}_n(X)$, $\iota(X)$, $QXQ^{-1}$인 함수는 각각 $\operatorname{Lie}(G)$에서 해당하는 군의 리 대수로의 전사이다. 셋 모두 단사이고 실수 위에서 선형이므로 실벡터공간의 [[isomorphism|동형사상]]이고, [[isomorphic-iff-equal-dimension|유한차원 공간이 동형일 조건]]의 (1)에 의해 차원이 같다.
:::

## 예시와 반례

:::example[정수 성분을 가진 행렬의 군]
성분이 모두 정수이고 행렬식이 $1$인 $2 \times 2$ 행렬 전체는 $SL_2(\mathbb{R})$의 부분군입니다. 수렴하는 정수 행렬의 열은 어느 항부터 일정하므로 이 군은 닫혀 있습니다. 서로 다른 두 정수 행렬의 거리는 $1$ 이상이므로 이 군은 이산이고 차원은 $0$입니다. $\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$($k$는 정수)이 모두 들어 있으므로 유한하지 않습니다. 콤팩트하지 않기 때문에 (2)와 어긋나지 않습니다.
:::

:::example[하이젠베르크 군과 유클리드 군]
하이젠베르크 군의 차원은 $3$이고, 평면의 움직임을 나타내는 $n = 2$인 유클리드 군의 차원도 $3$입니다. 유클리드 군에서는 회전각 하나와 평행이동의 두 성분이 세 개의 수입니다. 차원이 같다고 해서 두 군이 같은 성질을 갖는 것은 아닙니다. 하이젠베르크 군은 연결이지만, 유클리드 군은 왼쪽 위 블록의 행렬식이 $1$인 것과 $-1$인 것으로 나뉘어 연결이 아닙니다.
:::

:::counterexample[연결이 아니지만 이산도 아닌 군]
"연결이 아니다"와 "이산이다"는 다른 말입니다. $\operatorname{O}(2)$는 연결이 아니지만 $\operatorname{SO}(2)$를 품으므로 차원이 $1$이고, 단위행렬에 얼마든지 가까운 회전이 있어 이산이 아닙니다.
:::

:::counterexample[복소 벡터공간의 차원과 헷갈리기]
$GL_1(\mathbb{C})$의 차원은 $1$이 아니라 $2$입니다. $M_{1 \times 1}(\mathbb{C})$는 $\mathbb{C}$ 위에서는 1차원이지만 $\mathbb{R}$ 위에서는 $(1)$과 $(i)$를 기저로 갖는 2차원 벡터공간이기 때문입니다. 실제로 $GL_1(\mathbb{C})$의 닫힌 부분군 $\operatorname{U}(1)$의 차원이 $1$이고, $\operatorname{U}(1)$은 $GL_1(\mathbb{C})$에서 열려 있지 않습니다.
:::

## 확인 질문

:::check[차원이 $0$인 닫힌 행렬군 가운데 연결인 것을 모두 구하라.]
$\{I_n\}$뿐입니다. $\dim G = 0$이면 (1)에 의해 $\{I_n\}$은 $G$의 열린 부분군이고, $G$가 연결이면 연결 행렬군은 단위행렬의 근방으로 생성된다의 (2)에 의해 $G = \{I_n\}$입니다. $n = 1$일 때의 $\operatorname{SO}(1)$과 $\operatorname{SU}(1)$이 그런 군입니다.
:::

:::check[$\operatorname{SO}(3)$의 닫힌 부분군 가운데 차원이 $3$인 것은 무엇인가?]
$\operatorname{SO}(3)$ 자신뿐입니다. (3)에 의해 그런 부분군은 $\operatorname{SO}(3)$에서 열려 있고, $\operatorname{SO}(3)$은 연결이므로 연결 행렬군은 단위행렬의 근방으로 생성된다의 (2)에 의해 전체와 같습니다.
:::
