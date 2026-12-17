---
title: 경계 행렬의 스미스 표준형으로 읽는 호몰로지
title_en: Reading Homology from Smith Normal Forms of Boundary Matrices
aliases: [호몰로지는 경계 행렬의 여핵, 스미스 표준형으로 호몰로지 계산, homology as a cokernel, computing homology by Smith normal form]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "15A21"]
level: undergrad
summary: "유클리드 정역 계수에서 p-순환 가군의 기저에 관한 ∂_{p+1} 의 행렬이 p번째 호몰로지를 제시한다. 경계 행렬의 스미스 표준형의 영이 아닌 대각성분의 개수는 경계 가군의 자유 계수이고, p-단체가 n 개, (p−1)-경계와 p-경계의 자유 계수가 t, t′ 이면 p번째 호몰로지는 ∂_{p+1} 의 경계 행렬의 스미스 표준형에서 가역원이 아닌 영이 아닌 대각성분들의 몫가군과 n − t − t′ 개의 계수환의 직합과 동형이다."
requires: [set, function, finite-set, abstract-simplicial-complex, module, module-homomorphism, submodule, quotient-module, first-isomorphism-theorem-for-modules, kernel-and-image-of-module-homomorphism, generated-submodule, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, free-module, euclidean-domain, integral-domain, field, rank-of-free-module-over-a-domain, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, equivalent-matrices, matrix-of-homomorphism-of-free-modules, smith-normal-form, cokernel-of-a-matrix, cokernel-of-a-diagonal-matrix, structure-theorem-invariant-factor-form, torsion-submodule, torsion-free-finitely-generated-module-is-free, uniqueness-of-invariant-factors-of-modules, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, boundary-matrix, homology-vanishes-above-dimension, cycles-form-a-direct-summand]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.4 소절, Theorem 4.1.14, pp.60–61; Theorem 4.1.16 과 그 증명, pp.62–63 (postol.txt:3037–3050, 3149–3178)"
    checked: original
    note: "출처 Theorem 4.1.16 은 유한 복합체의 호몰로지 군이 효과적으로 계산된다고 진술한다. 증명은 C_p(K) = U_p ⊕ V_p ⊕ W_p 의 분해에서 H_p(K) ≅ (Z_p/W_p) ⊕ (W_p/B_p) 를 얻고, ∂_p 의 행렬을 스미스 표준형으로 바꾸면 Z_p 의 계수가 영인 열의 개수이고 W_{p−1} 의 계수가 영이 아닌 행의 개수이며 W_{p−1}/B_{p−1} 이 Z_{b_1} ⊕ ⋯ ⊕ Z_{b_k} 와 동형이라고 적는다. 그래서 차원 p − 1 의 꼬임 계수를 ∂_p 의 스미스 표준형에서 얻고, 베티 수를 Z_p 의 계수에서 W_p 의 계수를 뺀 수로 얻는다고 적는다. 이 항목의 (2)와 (3)이 같은 셈을 한다. 이 항목은 약한 경계 W_p 를 두지 않고, (3)을 C_p/B_p 의 여핵 계산과 직합의 소거로 증명한다. Theorem 4.1.14 는 두 자유 아벨군 사이 준동형의 행렬이 알맞은 기저에서 스미스 표준형이 된다고 진술한다."
  - ref: robins-algebraic-topology
    loc: "Smith normal form for homology 소절, arxiv_version.tex:848–883"
    checked: original
    note: "출처는 ∂_k 를 성분이 {−1, 0, 1} 인 행렬 A_k 로 쓰고 그 스미스 표준형 D_k 의 영이 아닌 대각성분의 개수를 l_k 라 한 뒤, B_k 의 계수가 l_{k+1}, Z_k 의 계수가 D_k 의 영인 열의 개수 m_k − l_k, H_k 의 꼬임 계수가 D_{k+1} 의 1 보다 큰 대각성분, 베티 수가 m_k − l_k − l_{k+1} 이라고 적는다. 이 항목의 (2)의 (i), (ii)와 (3)의 (iii), (iv)가 이에 해당한다."
  - ref: joswig-computing-invariants
    loc: "Algorithms and Complexity 소절, invariants-body.tex:99–110"
    checked: original
    note: "출처는 ℤ 가 유클리드 정역이므로 유클리드 호제법을 섞은 소거로 각 경계 행렬을 대각 꼴, 곧 스미스 표준형으로 바꿀 수 있고, 그러면 ∂_{k+1} 과 ∂_k 의 스미스 표준형에서 H_k(Δ) 의 구조를 바로 정할 수 있다고 적는다. 스미스 표준형의 존재와 구성은 Munkres §11 을 가리킨다. 이 항목의 (3)이 이 계산을 진술한다."
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, Algorithm(제목 Computation of p-th Homology Group H_p(K)), 5HomologyGroups.tex:1334–1373"
    checked: original
    note: "출처 Algorithm 의 Step 4 는 행 줄임이나 스미스 표준형으로 Z_p(K) 와 B_p(K) 의 생성원을 구하라고 하고, Step 5 는 H_p(K) 를 ℤ^{β_p} ⊕ ℤ_{d_1} ⊕ ⋯ ⊕ ℤ_{d_k} 꼴의 직합으로 나타내라고 적는다. 이 항목의 (3)이 그 직합을 경계 행렬의 스미스 표준형에서 읽는 법을 진술한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 스미스 표준형 계산과 RP2 의 H1 을 프로그램으로 확인"
---

:::statement
$D$는 [[euclidean-domain|유클리드 정역]]이다. $D$-가군, 영가군, $D^n$은 [[module|가군]]과 [[direct-sum-of-modules|가군의 유한 직합]]의 것, $D$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 몫가군과 $D/dD$는 [[quotient-module|몫가군]]의 것이다. 기저와 좌표 동형사상 $C_{\mathcal{B}}$는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 자유 가군의 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 것, 유한생성 가군의 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 것, $M_{\mathrm{tor}}$는 [[torsion-submodule|꼬임 부분가군]]의 것이다. $T_A$와 기저에 관한 행렬 $[f]_{\mathcal{C}\mathcal{B}}$는 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 것, 여핵 $\operatorname{Coker} A$는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것, 스미스 표준형과 그 영이 아닌 대각성분은 [[smith-normal-form|스미스 표준형]]의 것, $\mathcal{Z}(d; r)$와 구조 정리의 조건은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다. 단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것, $C_p(K; D)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; D)$, $B_p(K; D)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; D)$는 [[simplicial-homology|단체 호몰로지]]의 것, 나열과 경계 행렬 $[\partial_p]_{h'h}$는 [[boundary-matrix|경계 행렬]]의 것이다.

아래에서 $K$는 단체 복합체이고 $p$는 정수이며 $n = |K^{(p)}|$이다. [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]의 (2)의 (i)에 의해 모든 정수 $q$에서 $Z_q(K; D)$와 $B_q(K; D)$는 자유 가군이다.

1. (순환의 기저에 관한 행렬) $m \ge 0$이고 $\mathcal{B} = z_1, \dots, z_m$이 $Z_p(K; D)$의 기저라 하자.
   - (i) $m = 0$이면 $H_p(K; D)$는 영가군이다.
   - (ii) $K^{(p+1)} = \emptyset$이면 $H_p(K; D) \cong D^m$이다.
   - (iii) $m \ge 1$이고 $K^{(p+1)} \ne \emptyset$이라 하자. $n' = |K^{(p+1)}|$, $g$가 $K^{(p+1)}$의 나열, $\mathcal{E} = e_{g(1)}, \dots, e_{g(n')}$이고, $\partial'$이 $\partial_{p+1}$을 함수 $C_{p+1}(K; D) \to Z_p(K; D)$로 본 것이며 $A = [\partial']_{\mathcal{B}\mathcal{E}} \in M_{m \times n'}(D)$라 하자. 그러면 $C_{\mathcal{B}}$는 $\operatorname{Ran} T_A$를 $B_p(K; D)$ 위로 보내고, $H_p(K; D) \cong \operatorname{Coker} A$이다. 곧 $A$는 $H_p(K; D)$의 제시이다.
2. (경계 가군의 자유 계수) $p \ge 1$이고 $K^{(p)} \ne \emptyset$이며, $h$가 $K^{(p)}$의 나열, $h'$이 $K^{(p-1)}$의 나열이고, $S$가 $[\partial_p]_{h'h}$의 스미스 표준형이며 그 영이 아닌 대각성분이 $t$개라 하자.
   - (i) $B_{p-1}(K; D)$의 자유 계수는 $t$이다. 따라서 $t$는 $h$, $h'$, $S$를 어떻게 잡아도 같다.
   - (ii) $Z_p(K; D)$의 자유 계수는 $n - t$이고, 이것은 $S$의 열 가운데 영벡터인 것의 개수이다.

   $p \le 0$이거나 $K^{(p)} = \emptyset$이면 $\partial_p$는 영 준동형이므로 $B_{p-1}(K; D) = \{0\}$이고 그 자유 계수는 $0$이다.
3. (호몰로지의 계산) $K^{(p)} \ne \emptyset$이라 하고, $B_{p-1}(K; D)$의 자유 계수를 $t$, $B_p(K; D)$의 자유 계수를 $t'$이라 하자. 그러면 $t + t' \le n$이다.
   - (i) $K^{(p+1)} = \emptyset$이면 $t' = 0$이고 $H_p(K; D) \cong D^{n-t}$이다.
   - (ii) $K^{(p+1)} \ne \emptyset$이라 하고, $g$가 $K^{(p+1)}$의 나열, $h$가 $K^{(p)}$의 나열, $S$가 $[\partial_{p+1}]_{hg}$의 스미스 표준형이라 하자. (2)에 의해 $S$의 영이 아닌 대각성분은 $t'$개이고, 이것을 $d_1, \dots, d_{t'}$이라 하자. $q$를 $d_1, \dots, d_q$는 가역원이고 $d_{q+1}, \dots, d_{t'}$은 가역원이 아닌 $0 \le q \le t'$인 정수([[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4))라 하자. 열 $d_{q+1}, \dots, d_{t'}$을 $d'$으로 줄여 쓰자. 그러면 $d'$과 $n - t - t'$은 구조 정리의 조건을 만족하고
     $$
     \begin{aligned}
     &H_p(K; D) \\
     &\quad \cong \mathcal{Z}(d';\ n - t - t')
     \end{aligned}
     $$
     이다. 또 $C_p(K; D)/B_p(K; D) \cong \mathcal{Z}(d';\ n - t')$이다.
   - (iii) $H_p(K; D)$는 유한생성 가군이고 그 자유 계수는 $n - t - t'$이다. $H_p(K; D)$의 꼬임 부분가군은 (i)의 경우 영가군이고, (ii)의 경우 $\mathcal{Z}(d';\ 0)$과 동형이다.
   - (iv) $D = \mathbb{Z}$이고 (ii)의 $S$의 영이 아닌 대각성분이 모두 양수이면, $d_1, \dots, d_q$는 모두 $1$이고 $d_{q+1}, \dots, d_{t'}$은 모두 $2$ 이상인 정수이다.

   $K^{(p)} = \emptyset$이면 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)에 의해 $H_p(K; D)$는 영가군이다.
:::

:::english
$D$ is a Euclidean domain. $D$-modules, the zero module and $D^n$; $D$-homomorphisms, isomorphisms and $\cong$; quotient modules and $D/dD$; bases and coordinate isomorphisms $C_{\mathcal{B}}$; the free rank of a free module and of a finitely generated module; $M_{\mathrm{tor}}$; $T_A$ and matrices $[f]_{\mathcal{C}\mathcal{B}}$; cokernels $\operatorname{Coker} A$; Smith normal forms and their nonzero diagonal entries; and $\mathcal{Z}(d; r)$ with the structure theorem condition are as in the corresponding entries. Simplicial complexes and $K^{(p)}$, $C_p(K; D)$ and $e_\sigma$, $\partial_p$, $Z_p(K; D)$, $B_p(K; D)$, $H_p(K; D)$, listings and boundary matrices $[\partial_p]_{h'h}$ are as in the entries on simplicial complexes, chain groups, boundary maps, cycles and boundaries, simplicial homology and boundary matrices.

Below, $K$ is a simplicial complex, $p$ an integer and $n = |K^{(p)}|$. By (2)(i) of the entry on cycles forming a direct summand, $Z_q(K; D)$ and $B_q(K; D)$ are free modules for every integer $q$.

1. (Matrix with respect to a basis of cycles) Let $m \ge 0$ and let $\mathcal{B} = z_1, \dots, z_m$ be a basis of $Z_p(K; D)$.
   - (i) If $m = 0$, then $H_p(K; D)$ is the zero module.
   - (ii) If $K^{(p+1)} = \emptyset$, then $H_p(K; D) \cong D^m$.
   - (iii) Let $m \ge 1$ and $K^{(p+1)} \ne \emptyset$. Let $n' = |K^{(p+1)}|$, let $g$ be a listing of $K^{(p+1)}$, $\mathcal{E} = e_{g(1)}, \dots, e_{g(n')}$, let $\partial'$ be $\partial_{p+1}$ viewed as a function $C_{p+1}(K; D) \to Z_p(K; D)$, and let $A = [\partial']_{\mathcal{B}\mathcal{E}} \in M_{m \times n'}(D)$. Then $C_{\mathcal{B}}$ maps $\operatorname{Ran} T_A$ onto $B_p(K; D)$, and $H_p(K; D) \cong \operatorname{Coker} A$; that is, $A$ is a presentation of $H_p(K; D)$.
2. (Free rank of a boundary module) Let $p \ge 1$ and $K^{(p)} \ne \emptyset$, let $h$ be a listing of $K^{(p)}$ and $h'$ a listing of $K^{(p-1)}$, and let $S$ be a Smith normal form of $[\partial_p]_{h'h}$ with $t$ nonzero diagonal entries.
   - (i) The free rank of $B_{p-1}(K; D)$ is $t$. Hence $t$ does not depend on the choice of $h$, $h'$ and $S$.
   - (ii) The free rank of $Z_p(K; D)$ is $n - t$, which is the number of columns of $S$ that are zero vectors.

   If $p \le 0$ or $K^{(p)} = \emptyset$, then $\partial_p$ is the zero homomorphism, so $B_{p-1}(K; D) = \{0\}$ and its free rank is $0$.
3. (Computing homology) Let $K^{(p)} \ne \emptyset$, let $t$ be the free rank of $B_{p-1}(K; D)$ and $t'$ the free rank of $B_p(K; D)$. Then $t + t' \le n$.
   - (i) If $K^{(p+1)} = \emptyset$, then $t' = 0$ and $H_p(K; D) \cong D^{n-t}$.
   - (ii) Let $K^{(p+1)} \ne \emptyset$, let $g$ be a listing of $K^{(p+1)}$, $h$ a listing of $K^{(p)}$, and $S$ a Smith normal form of $[\partial_{p+1}]_{hg}$. By (2), $S$ has $t'$ nonzero diagonal entries; call them $d_1, \dots, d_{t'}$. Let $q$ be the integer $0 \le q \le t'$ such that $d_1, \dots, d_q$ are units and $d_{q+1}, \dots, d_{t'}$ are not (by (4) of the entry on cokernels of diagonal matrices). Write $d'$ for the sequence $d_{q+1}, \dots, d_{t'}$. Then $d'$ together with $n - t - t'$ satisfies the structure theorem condition, and
     $$
     \begin{aligned}
     &H_p(K; D) \\
     &\quad \cong \mathcal{Z}(d';\ n - t - t').
     \end{aligned}
     $$
     Also $C_p(K; D)/B_p(K; D) \cong \mathcal{Z}(d';\ n - t')$.
   - (iii) $H_p(K; D)$ is finitely generated with free rank $n - t - t'$. Its torsion submodule is zero in case (i) and isomorphic to $\mathcal{Z}(d';\ 0)$ in case (ii).
   - (iv) If $D = \mathbb{Z}$ and the nonzero diagonal entries of $S$ in (ii) are all positive, then $d_1, \dots, d_q$ are all $1$ and $d_{q+1}, \dots, d_{t'}$ are all integers at least $2$.

   If $K^{(p)} = \emptyset$, then $H_p(K; D)$ is the zero module by (1) of the entry on homology above the dimension.
:::

## 직관

$p$번째 호몰로지는 $Z_p$를 $B_p$로 나눈 것인데, 경계 행렬 $[\partial_{p+1}]$은 $B_p$를 $Z_p$가 아니라 더 큰 $C_p$ 안에서 적습니다. 그래서 그 행렬의 여핵은 $C_p/B_p$와 동형이고, 이것은 아래의 $t$가 $0$이 아니면 $H_p$와 동형이 아닙니다(아래 반례). 둘의 차이는 순환이 아닌 사슬들의 몫인데, [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]에 의해 $C_p$는 $Z_p$와, $\partial_p$가 $B_{p-1}$과 똑같이 옮기는 $U$의 직합이므로
$$
C_p/B_p \cong H_p \oplus U, \quad U \cong D^t
$$
입니다. 여기서 $t$는 $B_{p-1}$의 자유 계수이고 $[\partial_p]$의 스미스 표준형에서 영이 아닌 대각성분을 세면 나옵니다. 그래서 $[\partial_{p+1}]$의 스미스 표준형으로 $C_p/B_p$를 계산한 뒤 $D$를 $t$개 지우면 $H_p$가 남습니다.

이 계산에는 두 경계 행렬 $[\partial_p]$와 $[\partial_{p+1}]$이 모두 쓰입니다. $[\partial_{p+1}]$의 스미스 표준형은 꼬임 부분과 $B_p$의 자유 계수 $t'$을, $[\partial_p]$의 스미스 표준형은 $t$를 줍니다. 자유 계수 $n - t - t'$은 $p$-단체의 개수에서 두 경계 가군의 자유 계수를 뺀 것입니다. $p = 0$이면 $[\partial_0]$이 없고 $t = 0$이며, $p$가 복합체의 차원이면 $[\partial_{p+1}]$이 없고 (3)의 (i)이 됩니다.

## 증명

:::idea
(1)은 좌표 동형사상으로 $Z_p$를 $D^m$으로 옮기는 것이다. (2)는 $B_{p-1}$을 좌표로 옮기면 행렬의 열들이 생성하는 부분가군이 되고, 가역행렬을 곱해도 그 동형류가 바뀌지 않으며, 스미스 표준형의 열들이 생성하는 부분가군은 기저 $d_1e_1, \dots, d_te_t$를 갖는다는 것이다. (3)은 $C_p/B_p$를 $[\partial_{p+1}]$의 여핵으로 계산하고, $C_p/B_p \cong H_p \oplus D^t$에서 직합의 소거로 $D^t$를 지운다.
:::

:::proof
**(1)의 증명.** (i) [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (4)의 (i)에 의해 길이 $0$인 열이 기저이면 $Z_p(K; D)$는 영가군이다. [[cycles-and-boundaries|순환과 경계]]의 (1)에 의해 $B_p(K; D) \subseteq Z_p(K; D) = \{0\}$이므로 $H_p(K; D) = \{0\}/\{0\}$은 원소가 하나뿐인 영가군이다.

(ii) 순환과 경계의 (4)의 (iii)에 의해 $B_p(K; D) = \{0\}$이고, [[simplicial-homology|단체 호몰로지]]의 (4)에 의해 $H_p(K; D) \cong Z_p(K; D)$이다. $Z_p(K; D)$에 길이 $m$인 기저가 있으므로 [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $D^m \cong Z_p(K; D)$이다.

(iii) [[chain-group|사슬군]]의 (2)에 의해 $\mathcal{E}$는 $C_{p+1}(K; D)$의 기저이다. 순환과 경계의 (1)에 의해 $\partial_{p+1}$의 값은 모두 $B_p(K; D) \subseteq Z_p(K; D)$에 들므로 [[module-homomorphism|가군 준동형]]의 (5)의 (ii)에 의해 $\partial'$은 $D$-준동형이고, $\operatorname{Ran} \partial' = B_p(K; D)$이다. [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 (3)에 의해 $\partial' \circ C_{\mathcal{E}} = C_{\mathcal{B}} \circ T_A$이다. 가군의 일차독립과 기저의 (3)에 의해 $C_{\mathcal{E}}$는 전사이므로, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (7)을 두 번 쓰면
$$
\begin{aligned}
B_p(K; D) &= \partial'\bigl(\operatorname{Ran} C_{\mathcal{E}}\bigr) \\
&= \operatorname{Ran}(\partial' \circ C_{\mathcal{E}}) \\
&= C_{\mathcal{B}}(\operatorname{Ran} T_A)
\end{aligned}
$$
이다. $\pi$를 [[quotient-module|몫가군]]의 표준 준동형 $Z_p(K; D) \to H_p(K; D)$라 하고 $\chi = \pi \circ C_{\mathcal{B}} : D^m \to H_p(K; D)$로 두자. $C_{\mathcal{B}}$와 $\pi$가 전사이므로 $\chi$는 전사인 $D$-준동형이다. 핵과 상의 (7)에 의해 $\operatorname{Ker} \chi = C_{\mathcal{B}}^{-1}(B_p(K; D))$이고, $C_{\mathcal{B}}$가 전단사이며 $\operatorname{Ran} T_A$를 $B_p(K; D)$ 위로 보내므로 이것은 $\operatorname{Ran} T_A$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $\operatorname{Coker} A = D^m/\operatorname{Ran} T_A \cong H_p(K; D)$이다.

**(2)의 증명.** $n' = |K^{(p-1)}|$이고 $A = [\partial_p]_{h'h} \in M_{n' \times n}(D)$라 하자. [[boundary-matrix|경계 행렬]]의 (2)의 (ii)에 의해 각 $b$를 $[b]_{h'}$로 보내는 동형사상 $C_{p-1}(K; D) \to D^{n'}$은 $B_{p-1}(K; D)$를 $\operatorname{Ran} T_A$ 위로 보내므로, 핵과 상의 (6)의 (ii)에 의해 $B_{p-1}(K; D) \cong \operatorname{Ran} T_A$이다.

$S$는 $A$와 동치이므로 $S = PAQ$인 $P \in GL_{n'}(D)$, $Q \in GL_n(D)$가 있다. 자유 가군 사이 준동형의 행렬의 (1)의 (iii)에 의해 $T_S = T_P \circ T_A \circ T_Q$이고 $T_Q \circ T_{Q^{-1}} = T_{I_n}$은 항등함수이므로 $T_Q$는 전사이다. 핵과 상의 (7)에 의해 $\operatorname{Ran}(T_A \circ T_Q) = T_A(D^n) = \operatorname{Ran} T_A$이고 $\operatorname{Ran} T_S = T_P(\operatorname{Ran} T_A)$이다. 마찬가지로 $T_P \circ T_{P^{-1}}$와 $T_{P^{-1}} \circ T_P$가 항등함수이므로 [[module-homomorphism|가군 준동형]]의 (4)의 (ii)에 의해 $T_P$는 동형사상이고, 핵과 상의 (6)의 (ii)에 의해 $\operatorname{Ran} T_A \cong \operatorname{Ran} T_S$이다.

$d_1, \dots, d_t$를 $S$의 영이 아닌 대각성분이라 하자. 스미스 표준형의 정의에 의해 $k \le t$이면 $S$의 $k$번째 열은 $d_k e_k$이고, $k > t$이면 영벡터이다. 자유 가군 사이 준동형의 행렬의 (1)의 (i)에 의해 $\operatorname{Ran} T_S$는 $S$의 열들이 생성하는 부분가군이고, 영벡터인 열은 생성한 부분가군을 바꾸지 않으므로 $\operatorname{Ran} T_S$는 $d_1e_1, \dots, d_te_t$가 생성한다. $c \in D^t$이고 $\sum_{k=1}^{t} c_k d_k e_k = 0$이면 $k$번째 성분에서 $c_k d_k = 0$이고, $D$는 정역이며 $d_k \ne 0$이므로 $c_k = 0$이다. 따라서 $d_1e_1, \dots, d_te_t$는 $\operatorname{Ran} T_S$의 길이 $t$인 기저이다($t = 0$이면 빈 열이고 $\operatorname{Ran} T_S = \{0\}$이다).

(i) [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 $\operatorname{Ran} T_S$의 자유 계수는 $t$이고, 같은 항목의 (4)의 (ii)에 의해 그것과 동형인 $B_{p-1}(K; D)$의 자유 계수도 $t$이다. $B_{p-1}(K; D)$는 $h$, $h'$, $S$에 따라 바뀌지 않으므로 $t$도 바뀌지 않는다.

(ii) [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]의 (3)의 (i)에 의해 $Z_p(K; D)$의 자유 계수는 $n - t$이다. $S$의 $k$번째 열은 $k \le t$이면 $k$번째 성분이 $d_k \ne 0$이라 영벡터가 아니고, $k > t$이면 영벡터이므로, 영벡터인 열은 $n - t$개이다.

마지막 문장은 [[boundary-map|경계 사상]]의 (5)에 의해 $\partial_p$가 영 준동형이므로 $B_{p-1}(K; D) = \operatorname{Ran} \partial_p = \{0\}$이라는 것이다.

**(3)의 증명.** 순환 가군은 사슬군의 직합 성분의 (3)의 (i)에 의해 $Z_p(K; D)$의 자유 계수는 $n - t$이고, 같은 항목의 (3)의 (ii)에 의해 $t' \le n - t$이다.

(i) 순환과 경계의 (4)의 (iii)에 의해 $B_p(K; D) = \{0\}$이므로 $t' = 0$이다. 단체 호몰로지의 (4)에 의해 $H_p(K; D) \cong Z_p(K; D)$이고, 정역 위 자유 가군의 자유 계수의 (4)의 (i)에 의해 자유 계수가 $n - t$인 $Z_p(K; D)$는 $D^{n-t}$와 동형이다.

(ii) $A = [\partial_{p+1}]_{hg}$로 두고 차례로 보인다.

첫째, $C_p(K; D)/B_p(K; D) \cong \mathcal{Z}(d'; n - t')$이다. $K^{(p)} \ne \emptyset$이므로 $p \ge 0$이고, 경계 행렬의 (2)의 (ii)를 $p + 1$에 쓰면 동형사상 $\kappa : C_p(K; D) \to D^n$, $\kappa(b) = [b]_h$는 $B_p(K; D)$를 $\operatorname{Ran} T_A$ 위로 보낸다. $\pi'$을 몫가군의 표준 준동형 $C_p(K; D) \to C_p(K; D)/B_p(K; D)$라 하면 $\pi' \circ \kappa^{-1} : D^n \to C_p(K; D)/B_p(K; D)$는 전사인 $D$-준동형이고, 핵과 상의 (7)에 의해 그 핵은 $\kappa(B_p(K; D)) = \operatorname{Ran} T_A$이다. 가군의 제1 동형 정리의 (3)에 의해 $\operatorname{Coker} A \cong C_p(K; D)/B_p(K; D)$이다. 한편 [[cokernel-of-a-diagonal-matrix|대각행렬의 여핵]]의 (4)에 의해 $\operatorname{Coker} A$는 길이 $n - q$인 열 $Z_{q+1}, \dots, Z_n$의 직합과 동형이다. 여기서 $q < i \le t'$이면 $Z_i = D/d_iD$, $t' < i \le n$이면 $Z_i = D$이므로, 이 직합은 정의에 의해 $\mathcal{Z}(d'; n - t')$이다.

둘째, $C_p(K; D)/B_p(K; D) \cong H_p(K; D) \oplus D^t$이다. 순환 가군은 사슬군의 직합 성분의 (2)의 (ii)의 $U$를 잡으면 $C_p(K; D)$는 $Z_p(K; D)$와 $U$의 내부 직합이고 $U \cong B_{p-1}(K; D) \cong D^t$이다(뒤의 동형은 정역 위 자유 가군의 자유 계수의 (4)의 (i)). [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (2)의 (iii)에 의해 합 준동형 $\sigma : Z_p(K; D) \oplus U \to C_p(K; D)$는 동형사상이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (6)을 $\pi$와 $U$ 위의 항등함수에 쓰면 $\Psi : Z_p(K; D) \oplus U \to H_p(K; D) \oplus U$, $\Psi(z, u) = (z + B_p(K; D), u)$는 전사인 $D$-준동형이고, $(z, u) \in \operatorname{Ker} \Psi$인 것은 정확히 $z \in B_p(K; D)$이고 $u = 0$일 때이다. 따라서 $\Psi \circ \sigma^{-1} : C_p(K; D) \to H_p(K; D) \oplus U$는 전사이고, 핵과 상의 (7)에 의해 그 핵은 $\sigma(\operatorname{Ker} \Psi) = \{z + 0 : z \in B_p(K; D)\} = B_p(K; D)$이다. 가군의 제1 동형 정리의 (3)에 의해 $C_p(K; D)/B_p(K; D) \cong H_p(K; D) \oplus U$이고, 가군의 유한 직합의 (6)에 의해 $H_p(K; D) \oplus U \cong H_p(K; D) \oplus D^t$이다.

셋째, $D$-가군 $N = \mathcal{Z}(d'; n - t - t')$에 대하여 $N \oplus D^t \cong \mathcal{Z}(d'; n - t')$이다. $n - t - t' \ge 0$이므로 $N$이 정의된다. 가군의 유한 직합의 (9)의 (ii)에 의해 $N \oplus D^t$은 $N$을 이루는 열과 $D$를 $t$번 늘어놓은 열을 이어 붙인 열의 직합과 동형이고, 이어 붙인 열은 $D/d_{q+1}D, \dots, D/d_{t'}D$ 다음에 $D$가 $(n - t - t') + t = n - t'$번 오는 열이므로 그 직합은 $\mathcal{Z}(d'; n - t')$이다.

넷째, 소거한다. 첫째부터 셋째까지와 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $H_p(K; D) \oplus D^t \cong N \oplus D^t$이고, 가군의 유한 직합의 (10)으로 두 성분의 순서를 바꾸면 $D^t \oplus H_p(K; D) \cong D^t \oplus N$이다. 세 가군은 유한생성 가군이다. $D^t$는 길이 $t$인 기저가 생성하고, $Z_p(K; D)$는 길이가 유한한 기저가 생성하므로 [[quotient-module|몫가군]]의 (4)의 (i)에 의해 $H_p(K; D)$도 유한생성 가군이다. [[chain-group|사슬군]]의 (2)의 기저가 $C_p(K; D)$를 생성하므로 몫가군의 (4)의 (i)에 의해 $C_p(K; D)/B_p(K; D)$는 유한생성 가군이고, $N \oplus D^t$은 그것과 동형이므로 핵과 상의 (6)의 (iii)에 의해 유한생성 가군이고, $N$은 그것의 전사인 사영 $\operatorname{pr}_1$에 의한 상이므로 가군의 일차독립과 기저의 (6)의 (iii)에 의해 유한생성 가군이다. [[uniqueness-of-invariant-factors-of-modules|불변 인자의 유일성]]의 (7)에 의해 $H_p(K; D) \cong N$이다.

끝으로 [[smith-normal-form|스미스 표준형]]의 정의에 의해 $d_{q+1}, \dots, d_{t'}$은 $0$이 아니고 차례로 나누어떨어지며, $q$를 잡은 방법에 의해 가역원이 아니므로 구조 정리의 조건을 만족한다.

(iii) 유한생성은 (ii)의 넷째 단계와 같은 논법이고, (i)의 경우에도 같다. (ii)의 $d'$의 항은 모두 $0$이 아니므로 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)에 의해 $H_p(K; D)$의 자유 계수는 $n - t - t'$이다. (i)의 경우 $D^{n-t} = \mathcal{Z}(\,; n - t)$이고 $t' = 0$이므로 같다. [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 (5)에 의해 $H_p(K; D)$의 꼬임 부분가군은 (ii)의 경우 $\mathcal{Z}(d'; 0)$과 동형이고, (i)의 경우 $\mathcal{Z}(\,; 0)$, 곧 영가군과 동형이다.

(iv) 대각행렬의 여핵의 (4)의 마지막 문장이다.
:::

## 예시와 반례

:::example[꽉 찬 삼각형의 호몰로지를 스미스 표준형으로 계산하기]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 하고 $D = \mathbb{Z}$로 둡시다. [[boundary-matrix|경계 행렬]]의 예처럼 $h(1) = \{0, 1\}$, $h(2) = \{0, 2\}$, $h(3) = \{1, 2\}$, $h'(k) = \{k - 1\}$, $g(1) = \{0, 1, 2\}$로 나열하면 [[boundary-map|경계 사상]]의 (4)의 (i), (ii)에 의해
$$
[\partial_1]_{h'h} =
\begin{pmatrix}
-1 & -1 & 0 \\
1 & 0 & -1 \\
0 & 1 & 1
\end{pmatrix}
$$
이고
$$
[\partial_2]_{hg} =
\begin{pmatrix}
1 \\ -1 \\ 1
\end{pmatrix}
$$
입니다. $[\partial_1]_{h'h}$의 스미스 표준형은 대각성분이 $1, 1, 0$인 $3 \times 3$ 행렬이고, $[\partial_2]_{hg}$의 스미스 표준형은 하나의 열 $(1, 0, 0)$입니다. (2)에 의해 $B_0(T)$, $B_1(T)$의 자유 계수는 $2$, $1$이고, $B_{-1}(T) = \{0\}$, $B_2(T) = \{0\}$입니다.

- $p = 0$: $n = 3$, $t = 0$, $t' = 2$이고 $[\partial_1]_{h'h}$의 영이 아닌 대각성분 $1, 1$이 모두 가역원이므로 $q = 2$입니다. (3)의 (ii)에 의해 $H_0(T) \cong \mathcal{Z}(\,; 1) = \mathbb{Z}$입니다.
- $p = 1$: $n = 3$, $t = 2$, $t' = 1$, $q = 1$이므로 $H_1(T) \cong \mathcal{Z}(\,; 0)$, 곧 영가군입니다.
- $p = 2$: $n = 1$, $t = 1$이고 $T^{(3)} = \emptyset$이므로 (3)의 (i)에 의해 $H_2(T) \cong \mathbb{Z}^0$, 곧 영가군입니다.

(1)로도 $H_1(T)$를 볼 수 있습니다. $Z_1(T)$는 $z = e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$ 하나로 된 기저를 갖고 $\partial_2(e_{\{0,1,2\}}) = z$이므로 (1)의 (iii)의 $A$는 $1 \times 1$ 행렬 $(1)$이고, [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (5)의 (iii)에 의해 $\operatorname{Coker}(1)$은 영가군입니다.
:::

:::counterexample[꽉 찬 삼각형에서 $\partial_2$의 경계 행렬의 여핵은 $H_1$과 동형이 아니다]
위의 예에서 $[\partial_2]_{hg}$의 여핵은 (3)의 (ii)의 둘째 결론에 의해 $C_1(T)/B_1(T) \cong \mathcal{Z}(\,; 3 - 1) = \mathbb{Z}^2$입니다. 그런데 $H_1(T)$는 영가군입니다. 차이 $\mathbb{Z}^2$는 $B_0(T)$의 자유 계수 $t = 2$만큼의 $\mathbb{Z}$입니다. $[\partial_{p+1}]$의 여핵에서 $H_p$를 읽으려면 $[\partial_p]$에서 얻는 $t$가 함께 필요합니다.
:::

## 확인 질문

:::check[꼭짓점이 $0$과 $1$뿐이고 변이 없는 복합체 $K$의 $H_0(K)$는?]
$\mathbb{Z}^2$입니다. $n = |K^{(0)}| = 2$이고 $p = 0$이므로 $t = 0$이며, $K^{(1)} = \emptyset$이므로 (3)의 (i)에 의해 $H_0(K) \cong \mathbb{Z}^{2-0}$입니다.
:::

:::check[$[\partial_{p+1}]$의 스미스 표준형의 영이 아닌 대각성분이 모두 가역원이면 $H_p(K; D)$는?]
자유 계수가 $n - t - t'$인 자유 가군 $D^{n-t-t'}$과 동형입니다. 이때 (3)의 (ii)의 $q$는 $t'$이고, $\mathcal{Z}(\,; n - t - t')$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리]]의 정의에 의해 $D^{n-t-t'}$입니다.
:::
