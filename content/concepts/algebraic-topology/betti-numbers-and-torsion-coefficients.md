---
title: 베티 수와 꼬임 계수
title_en: Betti Numbers and Torsion Coefficients
aliases: [베티 수, 꼬임 계수, 호몰로지의 베티 수, Betti number, torsion coefficients]
kind: definition
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "유클리드 정역 D 계수의 p번째 호몰로지 가군의 자유 계수를 베티 수 b_p(K; D) 로 정의하고, 정수 계수의 호몰로지 군의 불변 인자의 열 가운데 모든 항이 2 이상인 것을 꼬임 계수라 한다. 베티 수는 p-순환 가군의 자유 계수에서 p-경계 가군의 자유 계수를 뺀 수이고, 꼬임 계수는 ∂_{p+1} 의 경계 행렬의 양수 스미스 표준형에서 2 이상인 대각성분이며, 두 정수 계수 호몰로지 군은 베티 수와 꼬임 계수가 같을 때 정확히 동형이다."
requires: [set, function, finite-set, abstract-simplicial-complex, divisibility-in-integral-domains, module, module-homomorphism, direct-sum-of-modules, free-module, euclidean-domain, field, dimension-over-a-field, rank-of-free-module-over-a-domain, smith-normal-form, structure-theorem-invariant-factor-form, torsion-submodule, torsion-free-finitely-generated-module-is-free, uniqueness-of-invariant-factors-of-modules, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, boundary-matrix, homology-of-small-complexes, homology-vanishes-above-dimension, cycles-form-a-direct-summand, homology-as-a-cokernel]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "3.1 절, Definition 3.1.15, p.37; Theorem 3.1.12, p.38 (postol.txt:1945–1946, 1965–1978)"
    checked: original
    note: "출처 Definition 3.1.15 는 자유 아벨군 ℤ ⊕ ⋯ ⊕ ℤ 의 ℤ 의 개수를 계수(rank)라 하고, 대수적 위상수학에서는 이것을 베티 수라고도 부른다고 적는다. Theorem 3.1.12 는 유한생성 아벨군의 기본정리를 t_i > 1, t_1 | t_2 | ⋯ | t_k 인 꼴로 진술하고, ℤ 의 개수를 G 의 베티 수 β 라 부른다. 이 항목의 정의 (1)이 호몰로지 가군에 대해 같은 수를 정한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.4 소절, Theorem 4.1.16 의 증명과 Example 4.1.6, p.63 (postol.txt:3176–3204)"
    checked: original
    note: "출처는 Theorem 4.1.16 의 증명 끝에서 차원 p − 1 의 꼬임 계수를 ∂_p 의 스미스 표준형에서 얻고, 차원 p 의 베티 수를 Z_p 의 계수에서 W_p 의 계수를 뺀 수로 얻는다고 적는다. Example 4.1.6 은 이미 스미스 표준형인 ∂_2 와 ∂_1 에서 Z_1 의 계수 6, W_1 의 계수 4, 꼬임 계수 3, 6, 12 를 읽어 H_1(K) ≅ ℤ ⊕ ℤ ⊕ ℤ_3 ⊕ ℤ_6 ⊕ ℤ_12 를 얻는다. 확인 질문 '경계 행렬의 스미스 표준형만 주어졌을 때 호몰로지 군은?' 은 같은 발상이다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, Theorem(label thm:abgrp)과 그 뒤 문단, arxiv_version.tex:440–452; Smith normal form for homology 소절, arxiv_version.tex:878–882"
    checked: original
    note: "출처는 유한생성 아벨군을 (ℤ ⊕ ⋯ ⊕ ℤ) ⊕ ℤ_{t_1} ⊕ ⋯ ⊕ ℤ_{t_m} 과 동형으로 쓰고, ℤ 의 개수를 베티 수 β, t_i > 1 이고 t_1 | t_2 | ⋯ 인 t_i 를 꼬임 계수(torsion coefficients)라 부른다. 878–882 행은 H_k 의 꼬임 계수가 D_{k+1} 의 1 보다 큰 대각성분이고 베티 수가 m_k − l_k − l_{k+1} 이라고 적는다. 이 항목의 (2)와 (3)이 이에 해당한다."
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, Algorithm 의 Step 5, 5HomologyGroups.tex:1362–1371"
    checked: original
    note: "출처는 H_p(K) 를 ℤ^{β_p} ⊕ ℤ_{d_1} ⊕ ⋯ ⊕ ℤ_{d_k} 로 나타내고 β_p 를 p번째 베티 수, ℤ_{d_i} 를 꼬임 성분(torsion components)이라 부른다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 스미스 표준형 계산과 RP2 의 H1 을 프로그램으로 확인"
---

:::statement
$D$는 [[euclidean-domain|유클리드 정역]]이고 $K$는 [[abstract-simplicial-complex|단체 복합체]]이며 $p$는 정수이다. $H_p(K; D)$는 [[simplicial-homology|단체 호몰로지]]의 것, 유한생성 가군의 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 것, 불변 인자의 열은 [[uniqueness-of-invariant-factors-of-modules|불변 인자의 유일성]]의 (4)의 것, $\mathcal{Z}(d; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다. [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 (3)의 (iii)과 그 마지막 문장에 의해 $H_p(K; D)$는 유한생성 가군이다.

- $H_p(K; D)$의 자유 계수를 $K$의 ($D$ 계수의) **$p$번째 베티 수**(Betti number)라 하고 $b_p(K; D)$로 쓴다. $D = \mathbb{Z}$이면 $b_p(K)$로 줄여 쓴다.
- $D = \mathbb{Z}$일 때, 불변 인자의 유일성의 (5)에 의해 유한생성 $\mathbb{Z}$-가군 $H_p(K)$의 불변 인자의 열로서 모든 항이 $2$ 이상인 정수인 것은 정확히 하나 있다. 그 열 $c_1, \dots, c_s$($s \ge 0$)의 항을 $K$의 **차원 $p$의 꼬임 계수**(torsion coefficients)라 한다.

다음이 성립한다. 아래에서 $n = |K^{(p)}|$이다.

1. (단체가 없는 차원) $K^{(p)} = \emptyset$이면, 예컨대 $p < 0$이면, $b_p(K; D) = 0$이고 차원 $p$의 꼬임 계수는 없다(길이 $0$인 열이다).
2. (자유 계수의 차) $K^{(p)} \ne \emptyset$이고 $B_{p-1}(K; D)$, $B_p(K; D)$의 자유 계수가 $t$, $t'$이면 $b_p(K; D) = n - t - t'$이다. 이것은 $Z_p(K; D)$의 자유 계수에서 $B_p(K; D)$의 자유 계수를 뺀 수와 같다.
3. (정수 계수) $c_1, \dots, c_s$가 $K$의 차원 $p$의 꼬임 계수이면 $c_1 \mid c_2 \mid \cdots \mid c_s$이고
   $$
   H_p(K) \cong \mathcal{Z}(c_1, \dots, c_s;\ b_p(K))
   $$
   이며, $H_p(K)$의 꼬임 부분가군은 $\mathcal{Z}(c_1, \dots, c_s;\ 0)$과 동형이다. $K^{(p)} \ne \emptyset$, $K^{(p+1)} \ne \emptyset$이고 $g$, $h$가 $K^{(p+1)}$, $K^{(p)}$의 나열이며 $S$가 영이 아닌 대각성분이 모두 양수인 $[\partial_{p+1}]_{hg}$의 스미스 표준형이면, 차원 $p$의 꼬임 계수는 $S$의 영이 아닌 대각성분 가운데 $2$ 이상인 것을 차례로 늘어놓은 열이다. $K^{(p)} = \emptyset$이거나 $K^{(p+1)} = \emptyset$이면 꼬임 계수는 없다.
4. (동형 판정) $L$도 단체 복합체이고 $q$가 정수라 하자. $H_p(K) \cong H_q(L)$인 것은 정확히 $b_p(K) = b_q(L)$이고 $K$의 차원 $p$의 꼬임 계수의 열과 $L$의 차원 $q$의 꼬임 계수의 열이 같을 때(길이가 같고 항마다 같을 때)이다.
5. (체 계수) $D$가 [[field|체]] $F$이면 $b_p(K; F)$는 [[dimension-over-a-field|체 위의 차원]]의 $\dim_F H_p(K; F)$이고, $K^{(p)} \ne \emptyset$이면 $\dim_F Z_p(K; F) - \dim_F B_p(K; F)$와 같다.
:::

:::english
$D$ is a Euclidean domain, $K$ a simplicial complex and $p$ an integer. $H_p(K; D)$ is as in the entry on simplicial homology, the free rank of a finitely generated module as in (2) of the entry on torsion-free finitely generated modules, sequences of invariant factors as in (4) of the entry on uniqueness of invariant factors, and $\mathcal{Z}(d; r)$ as in the structure theorem. By (3)(iii) and the last sentence of the entry on reading homology from Smith normal forms of boundary matrices, $H_p(K; D)$ is finitely generated.

- The free rank of $H_p(K; D)$ is called the **$p$-th Betti number** of $K$ (with coefficients in $D$) and is written $b_p(K; D)$. For $D = \mathbb{Z}$ we write $b_p(K)$.
- When $D = \mathbb{Z}$, by (5) of the entry on uniqueness of invariant factors there is exactly one sequence of invariant factors of the finitely generated $\mathbb{Z}$-module $H_p(K)$ all of whose terms are integers at least $2$. The terms of that sequence $c_1, \dots, c_s$ ($s \ge 0$) are called the **torsion coefficients of $K$ in dimension $p$**.

The following hold. Below, $n = |K^{(p)}|$.

1. (Dimensions without simplices) If $K^{(p)} = \emptyset$, for instance if $p < 0$, then $b_p(K; D) = 0$ and there are no torsion coefficients in dimension $p$ (the sequence has length $0$).
2. (Difference of free ranks) If $K^{(p)} \ne \emptyset$ and $B_{p-1}(K; D)$, $B_p(K; D)$ have free ranks $t$, $t'$, then $b_p(K; D) = n - t - t'$. This equals the free rank of $Z_p(K; D)$ minus the free rank of $B_p(K; D)$.
3. (Integer coefficients) If $c_1, \dots, c_s$ are the torsion coefficients of $K$ in dimension $p$, then $c_1 \mid c_2 \mid \cdots \mid c_s$,
   $$
   H_p(K) \cong \mathcal{Z}(c_1, \dots, c_s;\ b_p(K)),
   $$
   and the torsion submodule of $H_p(K)$ is isomorphic to $\mathcal{Z}(c_1, \dots, c_s;\ 0)$. If $K^{(p)} \ne \emptyset$ and $K^{(p+1)} \ne \emptyset$, $g$, $h$ are listings of $K^{(p+1)}$, $K^{(p)}$, and $S$ is a Smith normal form of $[\partial_{p+1}]_{hg}$ whose nonzero diagonal entries are all positive, then the torsion coefficients in dimension $p$ are the nonzero diagonal entries of $S$ that are at least $2$, in order. If $K^{(p)} = \emptyset$ or $K^{(p+1)} = \emptyset$, there are no torsion coefficients.
4. (Isomorphism criterion) Let $L$ be a simplicial complex and $q$ an integer. Then $H_p(K) \cong H_q(L)$ exactly when $b_p(K) = b_q(L)$ and the sequence of torsion coefficients of $K$ in dimension $p$ equals that of $L$ in dimension $q$ (same length and equal terms).
5. (Field coefficients) If $D$ is a field $F$, then $b_p(K; F) = \dim_F H_p(K; F)$, and if $K^{(p)} \ne \emptyset$ this equals $\dim_F Z_p(K; F) - \dim_F B_p(K; F)$.
:::

## 직관

정수 계수의 호몰로지 군은 유한생성 아벨군이므로 구조 정리에 의해 $\mathbb{Z}$ 몇 개와 유한 순환군 몇 개의 직합으로 쓰이고, 그 모양은 두 가지 수로 완전히 정해집니다. $\mathbb{Z}$의 개수가 베티 수이고, 유한 순환군 $\mathbb{Z}/c\mathbb{Z}$의 위수 $c$들이 꼬임 계수입니다. 대략 말해 베티 수는 경계가 아닌 순환이 독립적으로 몇 개 있는지를 세고, 꼬임 계수는 경계가 아닌 순환의 몇 배가 경계가 되는지를 적습니다.

베티 수는 계산할 때 순환과 경계의 자유 계수만 있으면 됩니다. (2)에 의해 $b_p$는 $Z_p$의 자유 계수에서 $B_p$의 자유 계수를 뺀 것이고, [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 (2)에 의해 이 둘은 두 경계 행렬의 스미스 표준형에서 영이 아닌 대각성분을 세어 얻습니다. 꼬임 계수는 대각성분의 값까지 봐야 하고, $\partial_{p+1}$의 경계 행렬 하나에서 나옵니다.

## 증명

:::proof
**정의가 뜻을 갖는다는 것.** $K^{(p)} = \emptyset$이면 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 마지막 문장에 의해 $H_p(K; D)$는 영가군이고, 영가군은 빈 열이 생성하므로 유한생성 가군이다. 그렇지 않으면 같은 항목의 (3)의 (iii)에 의해 유한생성 가군이다.

**(1)** $K^{(p)} = \emptyset$이면 $H_p(K; D)$는 영가군이다. 영가군은 자유 가군이고 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (i)에 의해 자유 계수가 $0$이므로, [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)에 의해 $b_p(K; D) = 0$이다. 또 빈 열과 $r = 0$은 구조 정리의 조건을 만족하고 $H_p(K) \cong \mathcal{Z}(\,; 0)$이므로, 빈 열은 모든 항이 $2$ 이상인 불변 인자의 열이고, 그런 열은 하나뿐이므로 꼬임 계수는 없다. $p < 0$이면 $K^{(p)} = \emptyset$이다.

**(2)** 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (iii)에 의해 $H_p(K; D)$의 자유 계수는 $n - t - t'$이다. [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]의 (3)의 (i)에 의해 $Z_p(K; D)$의 자유 계수는 $n - t$이므로, $n - t - t'$은 그것에서 $t'$을 뺀 수이다.

**(3)** 꼬임 계수의 열 $c$는 불변 인자의 열이므로 어떤 $r \ge 0$에서 $H_p(K) \cong \mathcal{Z}(c; r)$이고 $c$와 $r$는 구조 정리의 조건을 만족한다. 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 $r = b_p(K)$이다. 구조 정리의 조건에서 $c_1 \mid \cdots \mid c_s$이고, [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 (5)에 의해 꼬임 부분가군은 $\mathcal{Z}(c; 0)$과 동형이다.

$K^{(p)}$, $K^{(p+1)}$이 공집합이 아니고 $S$가 위와 같으면, 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (3)의 (ii)와 (iv)에 의해 $S$의 영이 아닌 대각성분 가운데 $2$ 이상인 것 $d_{q+1}, \dots, d_{t'}$은 $n - t - t'$과 함께 구조 정리의 조건을 만족하고 $H_p(K) \cong \mathcal{Z}(d_{q+1}, \dots, d_{t'};\ n - t - t')$이다. 따라서 이 열은 모든 항이 $2$ 이상인 $H_p(K)$의 불변 인자의 열이고, 그런 열은 하나뿐이므로 꼬임 계수의 열과 같다. $K^{(p)} = \emptyset$이면 (1)이다. $K^{(p)} \ne \emptyset$이고 $K^{(p+1)} = \emptyset$이면 같은 항목의 (3)의 (i)에 의해 $H_p(K) \cong \mathbb{Z}^{n-t} = \mathcal{Z}(\,; n - t)$이므로 빈 열이 모든 항이 $2$ 이상인 불변 인자의 열이고, 꼬임 계수는 없다.

**(4)** $c$, $c'$을 각각 $K$의 차원 $p$, $L$의 차원 $q$의 꼬임 계수의 열이라 하자. 불변 인자의 유일성의 (6)의 (i)과 (ii)에 의해 $H_p(K) \cong H_q(L)$인 것은 정확히 두 군의 자유 계수가 같고, 두 열의 길이가 같으며, 항마다 $c_i$와 $c'_i$가 연관원일 때이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (ii)에 의해 정수 $a$, $b$가 연관원인 것은 정확히 $a = b$이거나 $a = -b$일 때이고, 두 양의 정수에서 $a = -b$는 일어나지 않으므로 둘이 연관원인 것은 정확히 둘이 같을 때이다.

**(5)** 꼬임 없는 유한생성 가군은 자유의 (7)에 의해 $H_p(K; F)$의 자유 계수는 $\dim_F H_p(K; F)$이다. $K^{(p)} \ne \emptyset$이면 (2)에 의해 $b_p(K; F)$는 $Z_p(K; F)$의 자유 계수에서 $B_p(K; F)$의 자유 계수를 뺀 수이고, [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (iv)에 의해 각 자유 계수는 $F$ 위의 차원이다.
:::

## 예시와 반례

:::example[삼각형의 둘레와 꽉 찬 삼각형의 베티 수]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레, $T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 합시다. 둘 다 꼭짓점이 $3$개, 변이 $3$개입니다. [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 예에서처럼 $[\partial_1]_{h'h}$의 스미스 표준형의 영이 아닌 대각성분은 $1, 1$이므로 $B_0$의 자유 계수는 둘 다 $2$입니다.

- $P$: $P^{(2)} = \emptyset$이므로 $B_1(P) = \{0\}$입니다. (2)에 의해 $b_0(P) = 3 - 0 - 2 = 1$, $b_1(P) = 3 - 2 - 0 = 1$이고, (1)에 의해 $p \ge 2$이면 $b_p(P) = 0$입니다.
- $T$: $B_1(T)$의 자유 계수는 $1$입니다. $b_0(T) = 3 - 0 - 2 = 1$, $b_1(T) = 3 - 2 - 1 = 0$, $b_2(T) = 1 - 1 - 0 = 0$입니다.

두 복합체 모두 꼬임 계수가 없습니다. $P$는 $P^{(2)} = \emptyset$이라 $p = 1$에서, $T$는 $[\partial_2]_{hg}$의 스미스 표준형의 대각성분이 $1$뿐이라 $p = 1$에서 그렇습니다. (4)에 의해 $H_1(P) \cong \mathbb{Z}$와 $H_1(T)$는 동형이 아닙니다. 이것은 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 결과와 맞습니다.
:::

:::counterexample[삼각형의 둘레에서 $b_0$은 $Z_0$의 자유 계수 $3$이 아니다]
위의 $P$에서 $Z_0(P) = C_0(P)$의 자유 계수는 $3$이지만 $b_0(P) = 1$입니다. 베티 수는 순환의 자유 계수가 아니라 거기서 경계의 자유 계수 $2$를 뺀 것입니다. [[boundary-map|경계 사상]]의 (4)의 (i)에 의해 $e_{\{1\}} - e_{\{0\}} = \partial_1(e_{\{0,1\}})$, $e_{\{2\}} - e_{\{1\}} = \partial_1(e_{\{1,2\}})$이므로 $e_{\{0\}}$, $e_{\{1\}}$, $e_{\{2\}}$의 호몰로지류는 모두 같고, 하나의 $\mathbb{Z}$만 남습니다.
:::

## 확인 질문

:::check[경계 행렬의 스미스 표준형만 주어졌을 때 호몰로지 군은?]
어떤 복합체 $K$에서 $|K^{(p)}| = 7$이고, $[\partial_p]$의 한 스미스 표준형의 영이 아닌 대각성분이 $2$개이며, $[\partial_{p+1}]$의 한 스미스 표준형의 영이 아닌 대각성분이 $1, 1, 2, 6$이라 합시다. $H_p(K)$와 $b_p(K)$, 꼬임 계수는?

$t = 2$, $t' = 4$이므로 (2)에 의해 $b_p(K) = 7 - 2 - 4 = 1$이고, (3)에 의해 꼬임 계수는 $2$, $6$이며 $H_p(K) \cong \mathcal{Z}(2, 6;\ 1) = \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}$입니다.
:::

:::check[$b_p(K) = 0$이고 꼬임 계수가 없으면 $H_p(K)$는?]
영가군입니다. (3)에 의해 $H_p(K) \cong \mathcal{Z}(\,;\ 0)$이고, 이것은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 정의에 의해 영가군입니다.
:::
