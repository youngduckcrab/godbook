---
title: 경계 행렬
title_en: Boundary Matrix
aliases: [경계 사상의 행렬, 경계 연산자의 행렬, 결합 행렬, boundary matrix, matrix of the boundary map, incidence matrix of a simplicial complex]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 와 p ≥ 1 에서 K^{(p)} 가 비어 있지 않을 때, p-단체와 (p−1)-단체를 각각 나열해 얻는 사슬군의 기저에 관한 경계 사상 ∂_p 의 행렬을 경계 행렬로 정의한다. 성분이 0, 1, −1 이고 열마다 0 이 아닌 성분이 p + 1 개라는 것, 좌표로 보면 순환은 행렬의 핵, 경계는 열들이 생성하는 부분가군이 된다는 것, 계수환을 바꾸면 성분을 옮기면 된다는 것, 이웃한 두 경계 행렬의 곱이 영행렬이라는 것, 나열을 바꾸면 동치인 행렬이 된다는 것을 진술한다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, abstract-simplicial-complex, ordered-simplex-symbol, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, independence-and-basis-of-modules, free-module-on-a-finite-set, ring-homomorphism, restriction-of-scalars, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, equivalent-matrices, matrix-of-homomorphism-of-free-modules, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries]
sources:
  - ref: mishra-simplicial-homology
    loc: "Computation of Homology Group of Simplicial Complex 절, Algorithm(제목 Computation of p-th Homology Group H_p(K)), Example 'Homology Group of Boundary of Triangle', 5HomologyGroups.tex:1334–1373, 1377–1472"
    checked: original
    note: "출처 Algorithm 은 각 차원의 단체를 방향을 정해 나열하고, 경계 사상을 성분이 +1, −1, 0 인 행렬로 나타낸 뒤 핵과 상을 구하라고 적는다. 이 항목의 정의와 (1)이 이에 해당한다. Example 'Homology Group of Boundary of Triangle' 은 1-단체를 [a_0, a_1], [a_1, a_2], [a_2, a_0] 의 순서로 나열해 ∂_1 의 행렬을 쓰고, 핵을 연립방정식으로 구한다. 셋째 기저가 [a_2, a_0] 이어서 그 행렬의 셋째 열은 크기순 꼭짓점 열 [a_0, a_2] 를 기저로 쓴 행렬의 셋째 열에 −1 을 곱한 것이다. 이 항목은 기저를 늘 e_σ(크기순 꼭짓점 열의 방향 기호)로 둔다. 이 항목의 '삼각형의 둘레의 경계 행렬' 은 같은 복합체에서 둘째·셋째 1-단체의 나열 순서와 셋째 기저의 부호를 바꾼 계산이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.4 소절, Theorem 4.1.13 뒤 문단과 Definition 4.1.18, p.60"
    checked: original
    note: "출처는 호몰로지 군을 계산하려면 경계 사상의 행렬로 일한다고 적고, Definition 4.1.18 에서 두 자유 아벨군의 기저에 관한 준동형 f 의 행렬을 f(a_j) = Σ λ_ij a′_i 의 정수 λ_ij 로 정의한다. 이 항목은 자유 가군 사이 준동형의 행렬을 ∂_p 에 쓴 것이다."
  - ref: robins-algebraic-topology
    loc: "Smith normal form for homology 소절, arxiv_version.tex:849–856"
    checked: original
    note: "출처는 방향을 준 k-단체가 C_k 의 기저이므로 ∂_k 를 성분이 {−1, 0, 1} 인 행렬 A_k 로 나타낼 수 있다고 적는다. A_k 는 열이 m_k 개, 행이 m_{k−1} 개이고(m_k 는 k-단체의 개수), 성분은 σ_i 가 σ_j 의 면이면 방향에 따라 1 이나 −1, 면이 아니면 0 이며, 각 열은 경계 사슬이라고 적는다. 이 항목의 정의와 (1)이 이에 해당한다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. H_0 의 동형 증명과 경계 행렬의 진술 대조"
updated: 2026-12-17
---

:::statement
단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R^n$, $e_k$, $M_{m \times n}(R)$, 성분 $a_{j,k}$, 열, 영행렬 $O$, 성분마다 옮긴 행렬 $\varphi(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 곱 $Ax$, $AB$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것, $GL_n(R)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것, 동치인 행렬은 [[equivalent-matrices|동치인 행렬]]의 것이다. $T_A$와 기저에 관한 행렬 $[f]_{\mathcal{C}\mathcal{B}}$는 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 것, 기저와 좌표벡터 $[x]_{\mathcal{B}}$는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, $\operatorname{span}_R$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 유한집합의 나열은 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이다. 사슬군 $C_p(K; R)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, 경계 사상 $\partial_p$와 자리 $\operatorname{pos}$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것이다.

**경계 행렬.** $K$가 단체 복합체이고 $p \ge 1$인 정수에서 $K^{(p)} \ne \emptyset$이라 하자. 그러면 $K^{(p-1)} \ne \emptyset$이다(아래 증명의 처음). $n = |K^{(p)}|$, $n' = |K^{(p-1)}|$이라 하고, $h$가 $K^{(p)}$의 나열, $h'$이 $K^{(p-1)}$의 나열이라 하자. [[chain-group|사슬군]]의 (2)에 의해 $e_{h(1)}, \dots, e_{h(n)}$은 $C_p(K; R)$의 기저이고 $e_{h'(1)}, \dots, e_{h'(n')}$은 $C_{p-1}(K; R)$의 기저이다. 이 두 기저에 관한 $\partial_p$의 행렬을
$$
[\partial_p]_{h'h} \in M_{n' \times n}(R)
$$
로 쓰고, $h$와 $h'$에 관한 $\partial_p$의 **경계 행렬**(boundary matrix)이라 한다. 또 $c \in C_p(K; R)$의 기저 $e_{h(1)}, \dots, e_{h(n)}$에 관한 좌표벡터를 $[c]_h \in R^n$으로 쓰고, $b \in C_{p-1}(K; R)$의 기저 $e_{h'(1)}, \dots, e_{h'(n')}$에 관한 좌표벡터를 $[b]_{h'} \in R^{n'}$으로 쓴다. $p \le 0$이거나 $K^{(p)} = \emptyset$이면 [[boundary-map|경계 사상]]의 (5)에 의해 $\partial_p$는 영 준동형이고, 이 항목은 그때 경계 행렬을 정의하지 않는다.

다음이 성립한다. 아래에서 $K$, $p$, $n$, $n'$, $h$, $h'$은 위와 같다.

1. (성분) $j \in \{1, \dots, n'\}$이고 $k \in \{1, \dots, n\}$이면 $[\partial_p]_{h'h}$의 $(j, k)$ 성분은 $\partial_p(e_{h(k)})(h'(j))$이고, 이것은
   - $h'(j) \subseteq h(k)$이면, $h(k) - h'(j)$의 하나뿐인 원소 $x$로 $(-1)^{\operatorname{pos}_{h(k)}(x)}$이고,
   - $h'(j) \not\subseteq h(k)$이면 $0$이다.

   따라서 성분은 모두 $R$의 원소 $1$, $-1$, $0$ 가운데 하나이고, 열마다 $0$이 아닌 성분이 정확히 $p + 1$개 있다.
2. (좌표) $c \in C_p(K; R)$이면 $[c]_h$의 $k$번째 성분은 $c(h(k))$이고
   $$
   [\partial_p(c)]_{h'} = [\partial_p]_{h'h}\,[c]_h
   $$
   이다. $c$를 $[c]_h$로 보내는 함수 $C_p(K; R) \to R^n$은 동형사상이고, $b$를 $[b]_{h'}$로 보내는 함수 $C_{p-1}(K; R) \to R^{n'}$도 동형사상이다. $A = [\partial_p]_{h'h}$로 두면
   - (i) $c \in C_p(K; R)$가 $p$-순환인 것은 정확히 $A[c]_h = 0$일 때이고, 첫째 동형사상은 $Z_p(K; R)$를 $\operatorname{Ker} T_A$ 위로 보낸다.
   - (ii) $b \in C_{p-1}(K; R)$가 $(p-1)$-경계인 것은 정확히 $[b]_{h'}$이 $A$의 열들이 생성하는 $\operatorname{Ran} T_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$에 들 때이고, 둘째 동형사상은 $B_{p-1}(K; R)$를 $\operatorname{Ran} T_A$ 위로 보낸다.
3. (계수환 바꾸기) $\eta : \mathbb{Z} \to R$가 [[restriction-of-scalars|스칼라의 제한]]의 (6)의 환 준동형(정수 $q$를 $q \cdot 1$로 보내는 것)이고, $A \in M_{n' \times n}(\mathbb{Z})$가 같은 $h$, $h'$에 관한 $\mathbb{Z}$ 계수 경계 행렬이라 하자. 그러면 $R$ 계수 경계 행렬 $[\partial_p]_{h'h}$는 $A$를 성분마다 $\eta$로 옮긴 행렬 $\eta(A)$이다.
4. (이웃한 두 행렬의 곱) $p \ge 2$이고 $n'' = |K^{(p-2)}|$이며 $h''$이 $K^{(p-2)}$의 나열이면 $K^{(p-2)} \ne \emptyset$이고
   $$
   [\partial_{p-1}]_{h''h'}\,[\partial_p]_{h'h} = O
   $$
   이다. 여기서 $O$는 $M_{n'' \times n}(R)$의 영행렬이다.
5. (나열 바꾸기) $g$가 $K^{(p)}$의 나열이고 $g'$이 $K^{(p-1)}$의 나열이면, 모든 $j \in \{1, \dots, n'\}$와 $k \in \{1, \dots, n\}$에서 $[\partial_p]_{g'g}$의 $(j, k)$ 성분은 $[\partial_p]_{h'h}$의 $(h'^{-1}(g'(j)), h^{-1}(g(k)))$ 성분이다. 또 $P \in GL_{n'}(R)$와 $Q \in GL_n(R)$가 있어
   $$
   [\partial_p]_{g'g} = P\,[\partial_p]_{h'h}\,Q
   $$
   이고, 따라서 두 경계 행렬은 동치이다.
:::

:::english
Simplicial complexes and $K^{(p)}$ are as in the entry on simplicial complexes. $R$ is a commutative ring with unity in the sense of the entry on modules; $R^n$, $e_k$, $M_{m \times n}(R)$, entries $a_{j,k}$, columns, the zero matrix $O$ and entrywise images $\varphi(A)$ are as in the entry on matrices over a ring, products $Ax$, $AB$ as in the entry on products and transposes of matrices over a ring, $GL_n(R)$ as in the entry on invertible matrices over a domain, and equivalent matrices as in the entry on equivalent matrices. $T_A$ and matrices $[f]_{\mathcal{C}\mathcal{B}}$ with respect to bases are as in the entry on matrices of homomorphisms of free modules, and bases and coordinate vectors $[x]_{\mathcal{B}}$ as in the entry on independence and bases of modules. $\operatorname{Ker}$ and $\operatorname{Ran}$ are as in the entry on kernels and images of module homomorphisms, and $\operatorname{span}_R$ as in the entry on generated submodules. Listings of finite sets are as in the entry on free modules on a finite set. Chain groups $C_p(K; R)$ and $e_\sigma$ are as in the entry on chain groups, boundary maps $\partial_p$ and positions $\operatorname{pos}$ as in the entry on boundary maps, and $Z_p(K; R)$, $B_p(K; R)$ as in the entry on cycles and boundaries.

**Boundary matrix.** Let $K$ be a simplicial complex and $p \ge 1$ an integer with $K^{(p)} \ne \emptyset$. Then $K^{(p-1)} \ne \emptyset$ (see the beginning of the proof below). Let $n = |K^{(p)}|$ and $n' = |K^{(p-1)}|$, and let $h$ be a listing of $K^{(p)}$ and $h'$ a listing of $K^{(p-1)}$. By (2) of the entry on chain groups, $e_{h(1)}, \dots, e_{h(n)}$ is a basis of $C_p(K; R)$ and $e_{h'(1)}, \dots, e_{h'(n')}$ is a basis of $C_{p-1}(K; R)$. The matrix of $\partial_p$ with respect to these two bases is written
$$
[\partial_p]_{h'h} \in M_{n' \times n}(R)
$$
and called the **boundary matrix** of $\partial_p$ with respect to $h$ and $h'$. We also write $[c]_h \in R^n$ for the coordinate vector of $c \in C_p(K; R)$ with respect to the basis $e_{h(1)}, \dots, e_{h(n)}$, and $[b]_{h'} \in R^{n'}$ for the coordinate vector of $b \in C_{p-1}(K; R)$ with respect to the basis $e_{h'(1)}, \dots, e_{h'(n')}$. If $p \le 0$ or $K^{(p)} = \emptyset$, then $\partial_p$ is the zero homomorphism by (5) of the entry on boundary maps, and this entry defines no boundary matrix in that case.

The following hold, with $K$, $p$, $n$, $n'$, $h$, $h'$ as above.

1. (Entries) For $j \in \{1, \dots, n'\}$ and $k \in \{1, \dots, n\}$, the $(j, k)$ entry of $[\partial_p]_{h'h}$ is $\partial_p(e_{h(k)})(h'(j))$, and this is
   - $(-1)^{\operatorname{pos}_{h(k)}(x)}$, where $x$ is the unique element of $h(k) - h'(j)$, if $h'(j) \subseteq h(k)$;
   - $0$ if $h'(j) \not\subseteq h(k)$.

   Hence every entry is one of the elements $1$, $-1$, $0$ of $R$, and each column has exactly $p + 1$ nonzero entries.
2. (Coordinates) If $c \in C_p(K; R)$, then the $k$-th component of $[c]_h$ is $c(h(k))$, and
   $$
   [\partial_p(c)]_{h'} = [\partial_p]_{h'h}\,[c]_h.
   $$
   The function $C_p(K; R) \to R^n$ sending $c$ to $[c]_h$ is an isomorphism, and so is the function $C_{p-1}(K; R) \to R^{n'}$ sending $b$ to $[b]_{h'}$. Put $A = [\partial_p]_{h'h}$.
   - (i) $c \in C_p(K; R)$ is a $p$-cycle exactly when $A[c]_h = 0$, and the first isomorphism maps $Z_p(K; R)$ onto $\operatorname{Ker} T_A$.
   - (ii) $b \in C_{p-1}(K; R)$ is a $(p-1)$-boundary exactly when $[b]_{h'}$ lies in $\operatorname{Ran} T_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$, the submodule generated by the columns of $A$, and the second isomorphism maps $B_{p-1}(K; R)$ onto $\operatorname{Ran} T_A$.
3. (Changing the coefficient ring) Let $\eta : \mathbb{Z} \to R$ be the ring homomorphism of (6) of the entry on restriction of scalars (sending an integer $q$ to $q \cdot 1$), and let $A \in M_{n' \times n}(\mathbb{Z})$ be the boundary matrix with integer coefficients for the same $h$, $h'$. Then the boundary matrix $[\partial_p]_{h'h}$ with coefficients in $R$ is the matrix $\eta(A)$ obtained from $A$ by applying $\eta$ entrywise.
4. (Product of adjacent matrices) If $p \ge 2$, $n'' = |K^{(p-2)}|$ and $h''$ is a listing of $K^{(p-2)}$, then $K^{(p-2)} \ne \emptyset$ and
   $$
   [\partial_{p-1}]_{h''h'}\,[\partial_p]_{h'h} = O,
   $$
   where $O$ is the zero matrix in $M_{n'' \times n}(R)$.
5. (Changing listings) If $g$ is a listing of $K^{(p)}$ and $g'$ a listing of $K^{(p-1)}$, then for all $j \in \{1, \dots, n'\}$ and $k \in \{1, \dots, n\}$ the $(j, k)$ entry of $[\partial_p]_{g'g}$ is the $(h'^{-1}(g'(j)), h^{-1}(g(k)))$ entry of $[\partial_p]_{h'h}$. Moreover there are $P \in GL_{n'}(R)$ and $Q \in GL_n(R)$ with
   $$
   [\partial_p]_{g'g} = P\,[\partial_p]_{h'h}\,Q,
   $$
   so the two boundary matrices are equivalent.
:::

## 직관

경계 사상은 $p$-단체 하나를 그 $p + 1$개의 $(p-1)$-면의 부호 붙은 합으로 보냅니다. 단체에 번호를 매겨 두면 이것을 표로 적을 수 있습니다. 열은 $p$-단체, 행은 $(p-1)$-단체이고, $k$번째 열에는 $h(k)$의 경계에 나오는 면의 자리에만 $1$이나 $-1$이 적힙니다. 그래서 $p$-순환을 찾는 일은 연립일차방정식 $A x = 0$을 푸는 일이 되고, $(p-1)$-경계를 찾는 일은 열들의 일차결합을 모으는 일이 됩니다.

행렬은 나열에 따라 달라집니다. 단체의 번호를 바꾸면 행과 열의 순서가 바뀔 뿐이고, 그것은 가역행렬을 양쪽에 곱하는 것이므로 행렬은 동치인 것으로 바뀝니다. 계수환 $R$를 바꾸어도 성분은 정수 $1$, $-1$, $0$을 $R$로 옮긴 것이므로, 정수 계수 행렬 하나가 모든 계수환의 경계 행렬을 정합니다. 다만 $R$에서 $1 = -1$이면(예컨대 원소가 둘인 체) 부호가 사라집니다.

## 증명

:::idea
$[\partial_p]_{h'h}$의 $k$번째 열은 $\partial_p(e_{h(k)})$의 좌표벡터이고, 사슬의 좌표는 단체에서의 값이다. 그래서 성분은 [[boundary-map|경계 사상]]의 (2)의 (ii)가 준다. 나머지는 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]의 진술을 $\partial_p$에 쓴 것이다.
:::

:::proof
**처음.** $\sigma \in K^{(p)}$이면 $p \ge 1$이므로 $\sigma$는 원소가 둘 이상이고, $x \in \sigma$를 하나 잡으면 경계 사상의 (2)의 (i)에 의해 $\sigma - \{x\} \in K^{(p-1)}$이다. 따라서 $K^{(p-1)} \ne \emptyset$이고, $n \ge 1$, $n' \ge 1$은 자연수이다. 그래서 두 기저의 길이는 자연수이고 [[matrix-of-homomorphism-of-free-modules|자유 가군 사이 준동형의 행렬]]을 쓸 수 있다.

**(1)의 증명.** 그 항목의 정의에 의해 $[\partial_p]_{h'h}$의 $k$번째 열은 $\partial_p(e_{h(k)})$의 기저 $e_{h'(1)}, \dots, e_{h'(n')}$에 관한 좌표벡터이고, [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (4)에 의해 그 $j$번째 성분은 $\partial_p(e_{h(k)})(h'(j))$이다. $h(k) \in K^{(p)}$이고 $h'(j) \in K^{(p-1)}$이므로, 경계 사상의 (2)의 (ii)를 $\sigma = h(k)$, $\tau = h'(j)$에 쓰면 두 경우의 값이 나온다. $(-1)^m$은 $R$의 원소 $1$이나 $-1$이므로 성분은 $1$, $-1$, $0$ 가운데 하나이다.

$k$를 고정하고 $\sigma = h(k)$라 하자. $\sigma$는 $p + 1$개의 원소를 갖는다. $x \in \sigma$를 $\sigma - \{x\} \in K^{(p-1)}$로 보내는 함수는 단사이다($x \ne y$이면 $x \in \sigma - \{y\}$이고 $x \notin \sigma - \{x\}$). 또 $\tau \in K^{(p-1)}$이 $\tau \subseteq \sigma$이면 경계 사상의 (2)의 (ii)에 의해 $\tau = \sigma - \{x\}$인 $x \in \sigma$가 있다. 따라서 $\tau \subseteq \sigma$인 $\tau \in K^{(p-1)}$은 정확히 $p + 1$개이고, $h'$이 전단사이므로 $h'(j) \subseteq \sigma$인 $j$도 정확히 $p + 1$개이다. 그런 $j$에서 성분은 $1$이나 $-1$이고, $R$에서 $1 \ne 0$이므로 둘 다 $0$이 아니다. 나머지 $j$에서 성분은 $0$이다.

**(2)의 증명.** 유한집합 위의 자유 가군의 (4)에 의해 $[c]_h$의 $k$번째 성분은 $c(h(k))$이다. 행렬의 식은 자유 가군 사이 준동형의 행렬의 (3)이다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (3)에 의해 좌표 동형사상 $C_{\mathcal{B}}$는 동형사상이므로, 그 역함수인 좌표벡터를 주는 함수도 동형사상이다. 두 기저에 대해 그렇다.

(i) $\partial_p(c) = 0$인 것은 정확히 $[\partial_p(c)]_{h'} = 0$일 때이다(좌표벡터를 주는 함수가 단사인 $R$-준동형이고, [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 그 핵이 $\{0\}$이다). 위 식에 의해 이것은 $A[c]_h = 0$과 같다. 따라서 $c \in Z_p(K; R)$인 것은 정확히 $[c]_h \in \operatorname{Ker} T_A$일 때이다. 좌표벡터를 주는 함수는 전사이므로, $Z_p(K; R)$의 상은 $\operatorname{Ker} T_A$ 전체이다.

(ii) $b \in B_{p-1}(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 (2)의 (i)에 의해 정확히 $\partial_p(c) = b$인 $c \in C_p(K; R)$가 있을 때이다. 좌표벡터를 주는 두 함수가 전단사이므로, 이것은 $Ax = [b]_{h'}$인 $x \in R^n$이 있다는 것과 같다(그런 $c$가 있으면 $x = [c]_h$로 두고, 그런 $x$가 있으면 $[c]_h = x$인 $c$를 잡으면 $[\partial_p(c)]_{h'} = [b]_{h'}$이므로 $\partial_p(c) = b$이다). 이것은 $[b]_{h'} \in \operatorname{Ran} T_A$와 같고, 자유 가군 사이 준동형의 행렬의 (1)의 (i)에 의해 $\operatorname{Ran} T_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$이다. 둘째 동형사상에 의한 $B_{p-1}(K; R)$의 상이 $\operatorname{Ran} T_A$ 전체라는 것도 같은 동치에서 나온다.

**(3)의 증명.** $K^{(p)}$와 $K^{(p-1)}$, $\operatorname{pos}$는 $R$에 따라 바뀌지 않는다. (1)에 의해 $A$의 $(j, k)$ 성분은 $h'(j) \subseteq h(k)$일 때 정수 $(-1)^m$($m = \operatorname{pos}_{h(k)}(x)$)이고 그렇지 않을 때 $0$이며, $[\partial_p]_{h'h}$의 $(j, k)$ 성분은 같은 경우 나눔에서 $R$의 원소 $(-1)^m$이나 $0$이다. $\eta$는 $\eta(1) = 1$인 환 준동형이므로 $\eta(0) = 0$이고 $\eta(-1) = -\eta(1) = -1$이다. 따라서 모든 $(j, k)$에서 $\eta(a_{j,k})$는 $[\partial_p]_{h'h}$의 $(j, k)$ 성분이고, [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 정의에 의해 $\eta(A) = [\partial_p]_{h'h}$이다.

**(4)의 증명.** $p - 1 \ge 1$이고 $K^{(p-1)} \ne \emptyset$이므로 처음의 논법을 $p - 1$에 쓰면 $K^{(p-2)} \ne \emptyset$이고, $[\partial_{p-1}]_{h''h'}$이 정의된다. 자유 가군 사이 준동형의 행렬의 (4)의 (i)에 의해
$$
[\partial_{p-1}]_{h''h'}\,[\partial_p]_{h'h} = [\partial_{p-1} \circ \partial_p]_{h''h}
$$
이다. 여기서 오른쪽은 두 기저 $e_{h(1)}, \dots, e_{h(n)}$와 $e_{h''(1)}, \dots, e_{h''(n'')}$에 관한 행렬이다. [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 $\partial_{p-1} \circ \partial_p$는 영 준동형이므로 이 행렬의 모든 열은 $0$의 좌표벡터 $0$이고, 따라서 영행렬이다.

**(5)의 증명.** (1)에 의해 $[\partial_p]_{g'g}$의 $(j, k)$ 성분은 $\partial_p(e_{g(k)})(g'(j))$이다. $k_0 = h^{-1}(g(k))$, $j_0 = h'^{-1}(g'(j))$로 두면 $h(k_0) = g(k)$, $h'(j_0) = g'(j)$이므로 이것은 $\partial_p(e_{h(k_0)})(h'(j_0))$, 곧 $[\partial_p]_{h'h}$의 $(j_0, k_0)$ 성분이다. $e_{g(1)}, \dots, e_{g(n)}$과 $e_{g'(1)}, \dots, e_{g'(n')}$도 사슬군의 (2)에 의해 길이 $n$, $n'$인 기저이므로, 자유 가군 사이 준동형의 행렬의 (6)에 의해 $P \in GL_{n'}(R)$와 $Q \in GL_n(R)$가 있어 $[\partial_p]_{g'g} = P\,[\partial_p]_{h'h}\,Q$이고, 두 행렬은 동치이다.
:::

## 예시와 반례

:::example[삼각형의 둘레의 경계 행렬]
$P$를 $\{0, 1, 2\}$ 위의 단체의 둘레, 곧 꼭짓점 셋과 변 $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$로 이루어진 복합체라 합시다. $h$를 $h(1) = \{0, 1\}$, $h(2) = \{0, 2\}$, $h(3) = \{1, 2\}$인 $P^{(1)}$의 나열, $h'$을 $h'(1) = \{0\}$, $h'(2) = \{1\}$, $h'(3) = \{2\}$인 $P^{(0)}$의 나열이라 하면, $\partial_1(e_{\{a, b\}}) = e_{\{b\}} - e_{\{a\}}$($a < b$)이므로
$$
[\partial_1]_{h'h} =
\begin{pmatrix}
-1 & -1 & 0 \\
1 & 0 & -1 \\
0 & 1 & 1
\end{pmatrix}
$$
입니다. 열마다 $0$이 아닌 성분이 $p + 1 = 2$개입니다. $c = x_1 e_{\{0,1\}} + x_2 e_{\{0,2\}} + x_3 e_{\{1,2\}}$이면 $[c]_h = (x_1, x_2, x_3)$이고, (2)의 (i)에 의해 $c$가 $1$-순환인 것은 정확히
$$
\begin{aligned}
-x_1 - x_2 &= 0, \\
x_1 - x_3 &= 0, \\
x_2 + x_3 &= 0
\end{aligned}
$$
일 때, 곧 $x_2 = -x_1$이고 $x_3 = x_1$일 때입니다. 따라서 $Z_1(P; R)$는 $e_{\{0,1\}} - e_{\{0,2\}} + e_{\{1,2\}}$의 $R$배 전체입니다.
:::

:::example[꽉 찬 삼각형에서 두 행렬의 곱]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 하고 $h$, $h'$을 위의 예와 같은 $T^{(1)}$, $T^{(0)}$의 나열, $g$를 $g(1) = \{0, 1, 2\}$인 $T^{(2)}$의 나열이라 합시다. [[boundary-map|경계 사상]]의 (4)의 (ii)에 의해 $\partial_2(e_{\{0,1,2\}}) = e_{\{1,2\}} - e_{\{0,2\}} + e_{\{0,1\}}$이므로 $[\partial_2]_{hg}$는 하나의 열 $(1, -1, 1)$로 이루어진 $3 \times 1$ 행렬입니다. 위의 $[\partial_1]_{h'h}$에 이 열을 곱하면
$$
\begin{aligned}
&(-1 + 1 + 0,\ 1 + 0 - 1,\ 0 - 1 + 1) \\
&\quad = (0, 0, 0)
\end{aligned}
$$
이므로 (4)대로 $[\partial_1]_{h'h}[\partial_2]_{hg} = O$입니다.
:::

:::counterexample[나열을 바꾸면 행렬이 바뀐다]
경계 행렬은 복합체만으로 정해지지 않습니다. 첫째 예에서 $h'$ 대신 $g'(1) = \{1\}$, $g'(2) = \{0\}$, $g'(3) = \{2\}$인 나열을 쓰면 (5)에 의해 $[\partial_1]_{g'h}$는 $[\partial_1]_{h'h}$의 첫째 행과 둘째 행을 바꾼 행렬
$$
\begin{pmatrix}
1 & 0 & -1 \\
-1 & -1 & 0 \\
0 & 1 & 1
\end{pmatrix}
$$
이고, $(1, 1)$ 성분이 $-1$이 아니므로 $[\partial_1]_{h'h}$와 다릅니다. 나열을 바꾸어도 바뀌지 않는 것은 (5)가 말하듯 행렬의 동치류입니다.
:::

## 확인 질문

:::check[$p = 3$이면 경계 행렬의 열마다 $0$이 아닌 성분은 몇 개인가?]
$4$개입니다. (1)에 의해 열마다 정확히 $p + 1$개이고, 이것은 $3$-단체의 $2$-면의 개수입니다.
:::

:::check[$R$가 원소가 둘인 체이면 경계 행렬의 성분은?]
모두 $0$이나 $1$입니다. 이 체에서 $-1 = 1$이므로 (1)의 $(-1)^m$은 늘 $1$이고, (3)으로 보면 정수 계수 행렬의 $-1$이 $1$로 옮겨집니다.
:::
