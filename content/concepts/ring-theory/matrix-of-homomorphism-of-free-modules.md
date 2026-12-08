---
title: 자유 가군 사이 준동형의 행렬
title_en: Matrix of a Homomorphism of Free Modules
aliases: [자유 가군 사이 준동형의 행렬, 기저에 관한 준동형의 행렬, 환 위의 기저 바꿈, 행렬이 정하는 준동형, matrix of a module homomorphism, change of basis over a ring]
kind: theorem
field: ring-theory
msc: ["13C10", "15A21"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위에서 행렬 A 가 정하는 준동형 T_A 와, 기저가 있는 두 가군 사이의 준동형 f 를 기저에 관한 좌표로 본 행렬 [f]_𝒞ℬ 를 정의한다. Rⁿ 에서 Rᵐ 으로의 준동형은 모두 어떤 T_A 이고, 좌표로 보면 f 는 행렬을 곱하는 것이며, 합성은 곱, 동형사상은 가역행렬에 대응한다. 기저를 바꾸면 행렬이 양쪽에 가역행렬을 곱한 동치인 행렬로 바뀌고, 거꾸로 동치인 행렬은 모두 같은 준동형을 다른 기저로 나타낸 것이다. 체 위에서는 체 위의 선형사상의 행렬과 같다.
requires: [function, function-composition, inverse-function, field, integral-domain, module, modules-vector-spaces-and-abelian-groups, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, module-homomorphism-examples, independence-and-basis-of-modules, free-module, rank-of-free-module-over-a-domain, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, equivalent-matrices, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Matrices and Change of Basis 절의 Matrices of Linear Transformations 소절: 'Matrix of Free Module Homomorphism'(def-matrix-of-free-module-homomorphism), source/main.ptx:15939–15963; 그 뒤 remark, 15965–15970; 'Identity Automorphism of Free $R$-Module'(ex-identity-automorphism-of-free-r-module), 15972–15979; 'Matrix Representing the Derivative Operator'(ex-r-vector-space-of-polynomials-p_n), 15981–15995; 'Linear Transformation between Vector Spaces is Matrix Multiplication'(lem-vs-matrix-mult), 15997–16071; '$R$-map Bewteen Free Modules is Matrix Multiplication'(thm-r-map-matrix-mult), 16073–16101. Change of Basis 소절: 'Change of Basis Matrix'(def-change-of-basis-matrix), 16121–16130; remark 16132–16136; 'CoB and Identity'(lem-cob-and-identity), 16162–16181; 'Similar CoB Matrices'(thm-similar-cob), 16209–16242"
    checked: original
    note: "출처는 영환이 아닌 가환환 위의 유한 계수 자유 가군 V, W 의 순서 있는 기저 B, C 와 준동형 f 에 대하여 f(b_i) = Σ_j a_{j,i} c_j 로 성분을 정하고 그 행렬을 [f]_B^C 로 쓴다(15939–15963). 이 항목은 같은 행렬을 체 위의 기호에 맞춰 [f]_{𝒞ℬ} 로 쓰고, k번째 열을 좌표벡터 [f(b_k)]_𝒞 로 정의한다. (2)가 출처의 정의식이다. 'Identity Automorphism of Free $R$-Module' 은 [id_V]_B^B = I_n 이라고 적는다(15974–15977). (4)의 (i)의 마지막 문장이다. 'Matrix Representing the Derivative Operator' 는 미분의 행렬을 적으면서 그 사상의 이름 d 대신 '[f]_B^B' 라고 쓴다(15987). 'Linear Transformation between Vector Spaces is Matrix Multiplication' 은 체 위의 Fⁿ 에서 Fᵐ 으로의 선형사상이 표준기저에 관한 행렬을 곱하는 것이라고 보이고(16000–16029), 이어서 일반 기저에 대해 같은 계산을 한 뒤 결론을 'f(v) = [f]_B^C · v' 로 적는다(16057). 거기서 v 는 V 의 원소이고, 이 항목의 (3)은 좌표벡터로 [f(x)]_𝒞 = [f]_{𝒞ℬ}[x]_ℬ 라고 쓴다. 그 블록의 끝(16068)은 환 위의 같은 진술을 'Theorem 2.32' 로 가리킨다. '$R$-map Bewteen Free Modules is Matrix Multiplication' 은 f ↦ [f]_B^C 가 R-가군의 동형사상 Hom_R(V, W) ≅ M_{m,n}(R) 이라고 진술한다(16078–16079). 증명은 덧셈과 스칼라배를 보존한다는 것만 계산하는데, 그 식의 마지막 합에서 a′_{j,i} 를 a′_{i,j} 로 적고(16090), 전단사라는 것은 'Example 2.31' 의 논증으로 미룬다(16097). 이 항목은 준동형의 합과 스칼라배를 다루지 않고, 전단사라는 것을 (3)으로 증명한다. 'Change of Basis Matrix' 는 [id_V]_B^C 를 기저 변환 행렬이라 부르고(16121–16130), 바로 뒤의 remark 는 그 역행렬이 [id_V]_C^B 라는 것을 뒤의 정리로 미룬다(16134). 'CoB and Identity' 의 진술은 [g ∘ f]_D^B = [g]_D^C · [f]_C^B 라고 적어(16167) 출처의 정의(아래 첨자가 정의역의 기저)와 첨자가 어긋나고, 증명은 (f ∘ g)(v) 를 계산해 [f ∘ g]_B^B = [f]_B^B[g]_B^B 로 끝난다(16174–16178). 이 항목의 (4)의 (i)이다. 'Similar CoB Matrices' 는 [f]_{B′}^{C′} = [id_W]_C^{C′}[f]_B^C[id_V]_{B′}^B 이고 V = W 이면 두 기저에 관한 행렬이 닮았다고 진술한다(16212–16217). 증명은 I = [id_V]_B^{B′} I [id_V]_{B′}^B 한쪽 곱만 적고 P⁻¹ = [id_V]_{B′}^B 라고 결론짓는다(16230–16232). (6)이다. 이 항목의 (5)는 두 쪽 곱을 모두 (4)로 얻는다. (7), 곧 가역행렬마다 그것을 기저 변환 행렬로 갖는 새 기저가 있다는 것과 동치인 행렬이 같은 준동형의 다른 기저에 관한 행렬이라는 것은 이 절에서 'converse', 'every invertible', 'new basis', 'equivalent' 로 원문을 찾았을 때 나오는 블록이 없다(15926–16250). 출처는 뒤의 remark(16736–16741)에서 동치인 두 행렬의 여핵이 동형이라고만 적는다. 예 'ℤ²의 준동형을 다른 기저로 본 행렬' 은 출처 'CoB and $P_n$'(ex-cob-and-p_n, 16138–16158)이 다항식 공간의 두 기저 사이의 기저 변환 행렬을 계산하는 것과 같은 종류의 계산을 ℤ² 에서 한 것이다. 반례 '행렬식이 2인 정수 행렬의 열은 ℤ²의 기저가 아니다' 는 출처 '{3} Linearly Independent in ℤ'(exe-3-linearly-independent-in-z, 14682–14689)가 {3} 이 일차독립이지만 ℤ 를 생성하지 않는다고 보이는 것, 그리고 {3, 5} 가 ℤ 를 생성하지만 그 부분집합 가운데 기저가 없다는 remark(14916)와 같은 발상(기저가 되려면 생성해야 한다)을 ℤ² 의 열 (2, 0), (0, 1) 에 쓴 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 [[matrix-over-a-ring|가환환 위의 행렬]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $M'$, $M''$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. $R^n$, $e_k$, $M_{m \times n}(R)$, 성분 $a_{j,k}$, $k$번째 열 $\mathbf{a}_k$, $I_n$은 가환환 위의 행렬의 것이고, 곱 $Ax$와 $AB$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다. 가역, 역행렬 $A^{-1}$, $GL_n(R)$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이고, 동치인 행렬은 [[equivalent-matrices|동치인 행렬]]의 것이다. $R$-준동형, 동형사상, 항등함수 $i_M$, $\cong$은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, $\operatorname{span}_R$은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 일차결합 사상, 기저, 좌표 동형사상 $C_{\mathcal{B}}$, 좌표벡터 $[x]_{\mathcal{B}}$, 표준기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이다. 아래에서 $n$, $m$, $p$는 자연수이고, $\mathcal{B} = b_1, \dots, b_n$은 길이 $n$인 $M$의 기저, $\mathcal{C} = c_1, \dots, c_m$은 길이 $m$인 $M'$의 기저, $\mathcal{D} = d_1, \dots, d_p$는 길이 $p$인 $M''$의 기저이다.

**행렬이 정하는 준동형.** $A \in M_{m \times n}(R)$이면 모든 $x \in R^n$에서 값이 $Ax$인 함수 $R^n \to R^m$을 $T_A$로 쓴다.

**기저에 관한 행렬.** $f : M \to M'$이 $R$-준동형이면, 모든 $k \in \{1, \dots, n\}$에서 $k$번째 열이 $[f(b_k)]_{\mathcal{C}} \in R^m$인 $M_{m \times n}(R)$의 원소를 $\mathcal{B}$와 $\mathcal{C}$에 관한 $f$의 **행렬**이라 하고 $[f]_{\mathcal{C}\mathcal{B}}$로 쓴다(가환환 위의 행렬의 (3)에 의해 그런 행렬은 정확히 하나 있다). $M' = M$이고 $\mathcal{C} = \mathcal{B}$이면 $[f]_{\mathcal{B}\mathcal{B}}$를 $[f]_{\mathcal{B}}$로 쓴다.

다음이 성립한다. $f, f' : M \to M'$은 $R$-준동형이다.

1. (행렬이 정하는 준동형) $A, A' \in M_{m \times n}(R)$이고 $B \in M_{n \times p}(R)$라 하자.
   - (i) $T_A$는 $R$-준동형이고 모든 $k$에서 $T_A e_k = \mathbf{a}_k$이다. $\operatorname{Ran} T_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$이고 $\operatorname{Ker} T_A = \{x \in R^n : Ax = 0\}$이다.
   - (ii) $T_A = T_{A'}$인 것은 정확히 $A = A'$일 때이다. $R$-준동형 $\varphi : R^n \to R^m$마다 $\varphi = T_A$인 $A \in M_{m \times n}(R)$가 정확히 하나 있고, 그 $k$번째 열은 $\varphi(e_k)$이다.
   - (iii) $T_{AB} = T_A \circ T_B$이고 $T_{I_n} = i_{R^n}$이다.
2. (열) $H \in M_{m \times n}(R)$에 대하여, $H = [f]_{\mathcal{C}\mathcal{B}}$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서
   $$
   f(b_k) = \sum_{j=1}^{m} h_{j,k} c_j
   $$
   일 때이다.
3. (좌표로 본 준동형) $f \circ C_{\mathcal{B}} = C_{\mathcal{C}} \circ T_{[f]_{\mathcal{C}\mathcal{B}}}$이고, 따라서 모든 $x \in M$에서 $[f(x)]_{\mathcal{C}} = [f]_{\mathcal{C}\mathcal{B}}[x]_{\mathcal{B}}$이다. 거꾸로 $H \in M_{m \times n}(R)$이고 모든 $x \in M$에서 $[f(x)]_{\mathcal{C}} = H[x]_{\mathcal{B}}$이면 $H = [f]_{\mathcal{C}\mathcal{B}}$이다. $f = f'$인 것은 정확히 $[f]_{\mathcal{C}\mathcal{B}} = [f']_{\mathcal{C}\mathcal{B}}$일 때이다. $H \in M_{m \times n}(R)$마다 $[g]_{\mathcal{C}\mathcal{B}} = H$인 $R$-준동형 $g : M \to M'$이 정확히 하나 있고, 그것은 $g = C_{\mathcal{C}} \circ T_H \circ C_{\mathcal{B}}^{-1}$이다.
4. (합성과 표준기저)
   - (i) $g : M' \to M''$이 $R$-준동형이면 $[g \circ f]_{\mathcal{D}\mathcal{B}} = [g]_{\mathcal{D}\mathcal{C}}[f]_{\mathcal{C}\mathcal{B}}$이다. $[i_M]_{\mathcal{B}} = I_n$이다.
   - (ii) $M = R^n$, $M' = R^m$이고 $\mathcal{B}$, $\mathcal{C}$가 표준기저이면, $[f]_{\mathcal{C}\mathcal{B}}$는 (1)의 (ii)에서 $f = T_A$인 행렬 $A$이다. 특히 $A \in M_{m \times n}(R)$이면 표준기저들에 관한 $T_A$의 행렬은 $A$이다.
5. (동형사상) $f$가 동형사상인 것은 정확히 $[f]_{\mathcal{C}\mathcal{B}}B = I_m$이고 $B[f]_{\mathcal{C}\mathcal{B}} = I_n$인 $B \in M_{n \times m}(R)$가 있을 때이고, 그때 $B = [f^{-1}]_{\mathcal{B}\mathcal{C}}$이다. 특히 $m = n$이면 $f$가 동형사상인 것은 정확히 $[f]_{\mathcal{C}\mathcal{B}} \in GL_n(R)$일 때이고, 그때 $[f^{-1}]_{\mathcal{B}\mathcal{C}} = ([f]_{\mathcal{C}\mathcal{B}})^{-1}$이다. $R$가 [[integral-domain|정역]]이고 $f$가 동형사상이면 $m = n$이다.
6. (기저 바꿈) $\mathcal{B}' = b'_1, \dots, b'_n$도 길이 $n$인 $M$의 기저이고 $\mathcal{C}' = c'_1, \dots, c'_m$도 길이 $m$인 $M'$의 기저라 하자. $Q = [i_M]_{\mathcal{B}\mathcal{B}'}$의 $k$번째 열은 $[b'_k]_{\mathcal{B}}$이고, $Q \in GL_n(R)$이며 $Q^{-1} = [i_M]_{\mathcal{B}'\mathcal{B}}$이다. $P = [i_{M'}]_{\mathcal{C}'\mathcal{C}}$로 두면 $P \in GL_m(R)$이고
   $$
   [f]_{\mathcal{C}'\mathcal{B}'} = P\,[f]_{\mathcal{C}\mathcal{B}}\,Q
   $$
   이다. 따라서 $[f]_{\mathcal{C}'\mathcal{B}'}$와 $[f]_{\mathcal{C}\mathcal{B}}$는 동치이다. $M' = M$이고 $f : M \to M$이면 $[f]_{\mathcal{B}'} = Q^{-1}[f]_{\mathcal{B}}Q$이다.
7. (가역행렬이 주는 새 기저) $Q \in GL_n(R)$이고 모든 $k$에서 $b'_k = \sum_{j=1}^{n} q_{j,k} b_j$로 두면, $\mathcal{B}' = b'_1, \dots, b'_n$은 $M$의 기저이고 $[i_M]_{\mathcal{B}\mathcal{B}'} = Q$이다. 따라서 $P \in GL_m(R)$와 $Q \in GL_n(R)$가 주어지면, $[f]_{\mathcal{C}'\mathcal{B}'} = P\,[f]_{\mathcal{C}\mathcal{B}}\,Q$인 길이 $n$인 $M$의 기저 $\mathcal{B}'$와 길이 $m$인 $M'$의 기저 $\mathcal{C}'$이 있다. 특히 $A, B \in M_{m \times n}(R)$가 동치인 것은 정확히 $R$-준동형 $\varphi : R^n \to R^m$, $R^n$의 길이 $n$인 두 기저 $\mathcal{B}_1$, $\mathcal{B}_2$, $R^m$의 길이 $m$인 두 기저 $\mathcal{C}_1$, $\mathcal{C}_2$가 있어 $A = [\varphi]_{\mathcal{C}_1\mathcal{B}_1}$이고 $B = [\varphi]_{\mathcal{C}_2\mathcal{B}_2}$일 때이다.
8. (체의 경우) $R$가 [[field|체]] $F$이면, $A \in M_{m \times n}(F)$의 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 $T_A$와 같은 함수이다. $M$, $M'$을 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $F$ 위의 벡터공간으로 보고 $f$를 가군 준동형의 (6)으로 [[linear-maps-over-a-field|체 위의 선형사상]]으로 보면, $[f]_{\mathcal{C}\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 $[f]_{\mathcal{C}\mathcal{B}}$와 같은 행렬이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of the entry on matrices over a commutative ring, and let $M$, $M'$, $M''$ be $R$-modules in the sense of the entry on modules. $R^n$, $e_k$, $M_{m \times n}(R)$, the entries $a_{j,k}$, the $k$-th column $\mathbf{a}_k$, and $I_n$ are as in the entry on matrices over a commutative ring, and the products $Ax$ and $AB$ are as in the entry on products and transposes of matrices over a ring. Invertibility, the inverse $A^{-1}$, and $GL_n(R)$ are as in the entry on invertible matrices over an integral domain, and equivalent matrices are as in the entry on equivalent matrices. $R$-homomorphisms, isomorphisms, the identity function $i_M$, and $\cong$ are as in the entry on module homomorphisms, $\operatorname{Ker}$ and $\operatorname{Ran}$ as in the entry on kernels and images of module homomorphisms, and $\operatorname{span}_R$ as in the entry on generated submodules. Linear combination maps, bases, the coordinate isomorphism $C_{\mathcal{B}}$, the coordinate vector $[x]_{\mathcal{B}}$, and standard bases are as in the entry on independence and bases of modules. Below, $n$, $m$, $p$ are natural numbers, $\mathcal{B} = b_1, \dots, b_n$ is a basis of $M$ of length $n$, $\mathcal{C} = c_1, \dots, c_m$ a basis of $M'$ of length $m$, and $\mathcal{D} = d_1, \dots, d_p$ a basis of $M''$ of length $p$.

**Homomorphism given by a matrix.** For $A \in M_{m \times n}(R)$, write $T_A$ for the function $R^n \to R^m$ whose value at every $x \in R^n$ is $Ax$.

**Matrix with respect to bases.** If $f : M \to M'$ is an $R$-homomorphism, the element of $M_{m \times n}(R)$ whose $k$-th column is $[f(b_k)]_{\mathcal{C}} \in R^m$ for every $k \in \{1, \dots, n\}$ is called the **matrix** of $f$ with respect to $\mathcal{B}$ and $\mathcal{C}$ and is written $[f]_{\mathcal{C}\mathcal{B}}$ (by (3) of the entry on matrices over a commutative ring there is exactly one such matrix). If $M' = M$ and $\mathcal{C} = \mathcal{B}$, we write $[f]_{\mathcal{B}}$ for $[f]_{\mathcal{B}\mathcal{B}}$.

The following hold. $f, f' : M \to M'$ are $R$-homomorphisms.

1. (Homomorphisms given by matrices) Let $A, A' \in M_{m \times n}(R)$ and $B \in M_{n \times p}(R)$.
   - (i) $T_A$ is an $R$-homomorphism and $T_A e_k = \mathbf{a}_k$ for every $k$. $\operatorname{Ran} T_A = \operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$ and $\operatorname{Ker} T_A = \{x \in R^n : Ax = 0\}$.
   - (ii) $T_A = T_{A'}$ exactly when $A = A'$. For every $R$-homomorphism $\varphi : R^n \to R^m$ there is exactly one $A \in M_{m \times n}(R)$ with $\varphi = T_A$, and its $k$-th column is $\varphi(e_k)$.
   - (iii) $T_{AB} = T_A \circ T_B$ and $T_{I_n} = i_{R^n}$.
2. (Columns) For $H \in M_{m \times n}(R)$, $H = [f]_{\mathcal{C}\mathcal{B}}$ exactly when for every $k \in \{1, \dots, n\}$
   $$
   f(b_k) = \sum_{j=1}^{m} h_{j,k} c_j.
   $$
3. (Homomorphisms in coordinates) $f \circ C_{\mathcal{B}} = C_{\mathcal{C}} \circ T_{[f]_{\mathcal{C}\mathcal{B}}}$, and hence $[f(x)]_{\mathcal{C}} = [f]_{\mathcal{C}\mathcal{B}}[x]_{\mathcal{B}}$ for every $x \in M$. Conversely, if $H \in M_{m \times n}(R)$ and $[f(x)]_{\mathcal{C}} = H[x]_{\mathcal{B}}$ for every $x \in M$, then $H = [f]_{\mathcal{C}\mathcal{B}}$. $f = f'$ exactly when $[f]_{\mathcal{C}\mathcal{B}} = [f']_{\mathcal{C}\mathcal{B}}$. For every $H \in M_{m \times n}(R)$ there is exactly one $R$-homomorphism $g : M \to M'$ with $[g]_{\mathcal{C}\mathcal{B}} = H$, namely $g = C_{\mathcal{C}} \circ T_H \circ C_{\mathcal{B}}^{-1}$.
4. (Composition and standard bases)
   - (i) If $g : M' \to M''$ is an $R$-homomorphism, then $[g \circ f]_{\mathcal{D}\mathcal{B}} = [g]_{\mathcal{D}\mathcal{C}}[f]_{\mathcal{C}\mathcal{B}}$. $[i_M]_{\mathcal{B}} = I_n$.
   - (ii) If $M = R^n$, $M' = R^m$, and $\mathcal{B}$, $\mathcal{C}$ are the standard bases, then $[f]_{\mathcal{C}\mathcal{B}}$ is the matrix $A$ with $f = T_A$ in (1)(ii). In particular, for $A \in M_{m \times n}(R)$ the matrix of $T_A$ with respect to the standard bases is $A$.
5. (Isomorphisms) $f$ is an isomorphism exactly when there is $B \in M_{n \times m}(R)$ with $[f]_{\mathcal{C}\mathcal{B}}B = I_m$ and $B[f]_{\mathcal{C}\mathcal{B}} = I_n$, and then $B = [f^{-1}]_{\mathcal{B}\mathcal{C}}$. In particular, if $m = n$, then $f$ is an isomorphism exactly when $[f]_{\mathcal{C}\mathcal{B}} \in GL_n(R)$, and then $[f^{-1}]_{\mathcal{B}\mathcal{C}} = ([f]_{\mathcal{C}\mathcal{B}})^{-1}$. If $R$ is an integral domain and $f$ is an isomorphism, then $m = n$.
6. (Change of basis) Let $\mathcal{B}' = b'_1, \dots, b'_n$ also be a basis of $M$ of length $n$ and $\mathcal{C}' = c'_1, \dots, c'_m$ also a basis of $M'$ of length $m$. The $k$-th column of $Q = [i_M]_{\mathcal{B}\mathcal{B}'}$ is $[b'_k]_{\mathcal{B}}$, $Q \in GL_n(R)$, and $Q^{-1} = [i_M]_{\mathcal{B}'\mathcal{B}}$. With $P = [i_{M'}]_{\mathcal{C}'\mathcal{C}}$ we have $P \in GL_m(R)$ and
   $$
   [f]_{\mathcal{C}'\mathcal{B}'} = P\,[f]_{\mathcal{C}\mathcal{B}}\,Q.
   $$
   Hence $[f]_{\mathcal{C}'\mathcal{B}'}$ and $[f]_{\mathcal{C}\mathcal{B}}$ are equivalent. If $M' = M$ and $f : M \to M$, then $[f]_{\mathcal{B}'} = Q^{-1}[f]_{\mathcal{B}}Q$.
7. (New bases from invertible matrices) If $Q \in GL_n(R)$ and $b'_k = \sum_{j=1}^{n} q_{j,k} b_j$ for every $k$, then $\mathcal{B}' = b'_1, \dots, b'_n$ is a basis of $M$ and $[i_M]_{\mathcal{B}\mathcal{B}'} = Q$. Hence, given $P \in GL_m(R)$ and $Q \in GL_n(R)$, there are a basis $\mathcal{B}'$ of $M$ of length $n$ and a basis $\mathcal{C}'$ of $M'$ of length $m$ with $[f]_{\mathcal{C}'\mathcal{B}'} = P\,[f]_{\mathcal{C}\mathcal{B}}\,Q$. In particular, $A, B \in M_{m \times n}(R)$ are equivalent exactly when there are an $R$-homomorphism $\varphi : R^n \to R^m$, two bases $\mathcal{B}_1$, $\mathcal{B}_2$ of $R^n$ of length $n$, and two bases $\mathcal{C}_1$, $\mathcal{C}_2$ of $R^m$ of length $m$ with $A = [\varphi]_{\mathcal{C}_1\mathcal{B}_1}$ and $B = [\varphi]_{\mathcal{C}_2\mathcal{B}_2}$.
8. (The case of a field) If $R$ is a field $F$, then for $A \in M_{m \times n}(F)$ the map $T_A$ is the same function as $T_A$ in the entry on matrices and linear maps over a field. If $M$, $M'$ are regarded as vector spaces over $F$ by (1) of the entry on modules, vector spaces, and abelian groups, and $f$ is regarded as a linear map over a field by (6) of the entry on module homomorphisms, then $[f]_{\mathcal{C}\mathcal{B}}$ is the same matrix as $[f]_{\mathcal{C}\mathcal{B}}$ in the entry on matrices in bases over a field and similarity.
:::

## 직관

체 위에서는 기저를 하나씩 정하면 선형사상을 행렬로 적을 수 있었습니다. 기저 $b_k$가 어디로 가는지를 좌표로 적어 열로 늘어놓은 것이 행렬이고, 그다음부터는 사상을 계산하는 일이 행렬을 곱하는 일이 됩니다. 이 방법에 필요했던 것은 나눗셈이 아니라 "기저가 있다"는 것뿐입니다. 기저의 값을 정하면 준동형이 하나로 정해지고([[free-module|자유 가군과 기저의 보편 성질]]의 (2)), 원소마다 좌표가 하나로 정해지기 때문입니다. 그래서 가환환 위에서도 기저가 있는 두 가군 사이의 준동형은 행렬로 적을 수 있고, 체 위에서와 같은 규칙이 그대로 성립합니다. 합성은 행렬의 곱이 되고((4)), 동형사상은 역행렬이 있는 행렬이 됩니다((5)).

달라지는 곳은 "가역"입니다. 정수 위에서 $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$은 행렬식이 $0$이 아니지만 $GL_2(\mathbb{Z})$의 원소가 아닙니다. 기저를 바꾸는 행렬은 늘 $GL_n(R)$의 원소이고((6)), 거꾸로 $GL_n(R)$의 원소는 모두 기저를 바꾸는 행렬입니다((7)). 그래서 한 준동형을 기저를 바꿔 가며 적은 행렬들이 정확히 하나의 동치류를 이룹니다. 뒤의 단원에서 행렬을 동치인 행렬 가운데 가장 단순한 것(스미스 표준형)으로 바꾸는 일은, 준동형을 가장 보기 좋은 기저로 다시 적는 일입니다.

## 증명

:::proof
행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1)–(4)로 계산하고, 두 행렬이 같다는 것은 [[matrix-over-a-ring|가환환 위의 행렬]]의 (2)의 (ii)로 열마다 확인한다. $R$-준동형의 합성이 $R$-준동형이라는 것과 동형사상의 합성이 동형사상이라는 것은 [[module-homomorphism|가군 준동형]]의 (3)이다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (3)에 의해 $C_{\mathcal{B}}$는 동형사상이고, 모든 $k$에서 $C_{\mathcal{B}}(e_k) = b_k$이며, $r \in R^n$에 대하여 $[x]_{\mathcal{B}} = r$인 것은 정확히 $x = \sum_{k=1}^{n} r_k b_k$일 때이다. 가군 준동형의 (4)의 (i)에 의해 $C_{\mathcal{B}}^{-1}$도 $R$-준동형이다.

**(1)의 증명.** (i) 환 위의 행렬의 곱과 전치의 (1)에 의해 모든 $x \in R^n$에서 $Ax = \sum_{k=1}^{n} x_k \mathbf{a}_k$이므로, $T_A$는 열 $\mathbf{a}_1, \dots, \mathbf{a}_n$의 일차결합 사상이다. 가군의 일차독립과 기저의 (1)에 의해 $T_A$는 $R$-준동형이고 모든 $k$에서 $e_k$를 $\mathbf{a}_k$로 보내며, 그 상은 $\operatorname{span}_R(\mathbf{a}_1, \dots, \mathbf{a}_n)$이다. 핵에 대한 식은 핵의 정의 그대로이다.

(ii) 환 위의 행렬의 곱과 전치의 (2)에 의해 $A = A'$인 것은 정확히 모든 $x$에서 $Ax = A'x$일 때, 곧 $T_A = T_{A'}$일 때이다. $\varphi : R^n \to R^m$이 $R$-준동형이면, 가환환 위의 행렬의 (3)에 의해 모든 $k$에서 $k$번째 열이 $\varphi(e_k)$인 $A \in M_{m \times n}(R)$가 있다. (i)에 의해 $T_A$는 모든 $k$에서 $e_k$를 $\varphi(e_k)$로 보내는 $R$-준동형이고, [[module-homomorphism-examples|가군 준동형의 예]]의 (3)에 의해 그런 $R$-준동형은 하나뿐이므로 $T_A = \varphi$이다. $\varphi = T_{A'}$이기도 하면 $T_A = T_{A'}$이므로 첫 문장에 의해 $A' = A$이다. 그 $k$번째 열은 (i)에 의해 $T_A e_k = \varphi(e_k)$이다.

(iii) 모든 $z \in R^p$에서 환 위의 행렬의 곱과 전치의 (3)에 의해 $T_{AB}(z) = (AB)z = A(Bz) = T_A(T_B(z))$이고, 그 항목의 (1)에 의해 $T_{I_n}(x) = I_n x = x$이다.

**(2)의 증명.** $H = [f]_{\mathcal{C}\mathcal{B}}$이면 $H$의 $k$번째 열 $\mathbf{h}_k$는 $[f(b_k)]_{\mathcal{C}}$이므로, 첫 문단의 좌표의 성질에 의해 $f(b_k) = \sum_{j=1}^{m} h_{j,k} c_j$이다. 거꾸로 모든 $k$에서 이 식이 성립하면, 같은 성질에 의해 $[f(b_k)]_{\mathcal{C}} = \mathbf{h}_k$이다. 그래서 $H$와 $[f]_{\mathcal{C}\mathcal{B}}$는 모든 열이 같고 $H = [f]_{\mathcal{C}\mathcal{B}}$이다.

**(3)의 증명.** $H = [f]_{\mathcal{C}\mathcal{B}}$로 두자. $f \circ C_{\mathcal{B}}$와 $C_{\mathcal{C}} \circ T_H$는 둘 다 $R^n$에서 $M'$으로의 $R$-준동형이다. 모든 $k$에서 $(f \circ C_{\mathcal{B}})(e_k) = f(b_k)$이고, (1)의 (i)과 일차결합 사상의 정의에 의해
$$
(C_{\mathcal{C}} \circ T_H)(e_k) = C_{\mathcal{C}}(\mathbf{h}_k) = \sum_{j=1}^{m} h_{j,k} c_j
$$
이며, 이것은 (2)에 의해 $f(b_k)$이다. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (4)의 (ii)에 의해 $e_1, \dots, e_n$은 $R^n$을 생성하므로, [[free-module|자유 가군과 기저의 보편 성질]]의 (3)에 의해 $f \circ C_{\mathcal{B}} = C_{\mathcal{C}} \circ T_H$이다. $x \in M$이고 $r = [x]_{\mathcal{B}}$이면 $C_{\mathcal{B}}(r) = x$이므로 $f(x) = C_{\mathcal{C}}(Hr)$이고, 따라서 $[f(x)]_{\mathcal{C}} = C_{\mathcal{C}}^{-1}(f(x)) = Hr = H[x]_{\mathcal{B}}$이다.

거꾸로 모든 $x \in M$에서 $[f(x)]_{\mathcal{C}} = H'[x]_{\mathcal{B}}$라 하자. $x = b_k$로 두면 $[b_k]_{\mathcal{B}} = e_k$(가군의 일차독립과 기저의 (3))이므로 $[f(b_k)]_{\mathcal{C}} = H'e_k = \mathbf{h}'_k$이다. 그래서 $H'$과 $[f]_{\mathcal{C}\mathcal{B}}$는 모든 열이 같고 $H' = [f]_{\mathcal{C}\mathcal{B}}$이다.

$f = f'$이면 두 행렬은 정의에 의해 같다. 거꾸로 $[f]_{\mathcal{C}\mathcal{B}} = [f']_{\mathcal{C}\mathcal{B}}$이면 (2)에 의해 모든 $k$에서 $f(b_k) = f'(b_k)$이고, $\mathcal{B}$는 $M$을 생성하므로 자유 가군과 기저의 보편 성질의 (3)에 의해 $f = f'$이다.

마지막으로 $H \in M_{m \times n}(R)$가 주어지면 $g = C_{\mathcal{C}} \circ T_H \circ C_{\mathcal{B}}^{-1}$는 $R$-준동형이고, 모든 $k$에서 $g(b_k) = C_{\mathcal{C}}(T_H e_k) = C_{\mathcal{C}}(\mathbf{h}_k) = \sum_{j=1}^{m} h_{j,k} c_j$이므로 (2)에 의해 $[g]_{\mathcal{C}\mathcal{B}} = H$이다. $[g']_{\mathcal{C}\mathcal{B}} = H$인 $R$-준동형 $g'$은 앞 문단에 의해 $g$와 같다.

**(4)의 증명.** (i) $F = [f]_{\mathcal{C}\mathcal{B}}$, $G = [g]_{\mathcal{D}\mathcal{C}}$로 두자. $g \circ f$는 $R$-준동형이고, 모든 $x \in M$에서 (3)을 두 번 쓰고 곱의 결합법칙을 쓰면
$$
\begin{aligned}
[(g \circ f)(x)]_{\mathcal{D}} &= G[f(x)]_{\mathcal{C}} \\
&= G(F[x]_{\mathcal{B}}) \\
&= (GF)[x]_{\mathcal{B}}
\end{aligned}
$$
이므로 (3)의 둘째 문장에 의해 $[g \circ f]_{\mathcal{D}\mathcal{B}} = GF$이다. 모든 $x \in M$에서 $[i_M(x)]_{\mathcal{B}} = [x]_{\mathcal{B}} = I_n[x]_{\mathcal{B}}$이므로 같은 문장에 의해 $[i_M]_{\mathcal{B}} = I_n$이다.

(ii) 가군의 일차독립과 기저의 (5)에 의해 표준기저의 좌표 동형사상은 항등함수이고 모든 $x$에서 $[x] = x$이다. $f = T_A$이면 (3)에 의해 모든 $x \in R^n$에서 $Ax = f(x) = [f(x)]_{\mathcal{C}} = [f]_{\mathcal{C}\mathcal{B}}x$이므로, 환 위의 행렬의 곱과 전치의 (2)에 의해 $[f]_{\mathcal{C}\mathcal{B}} = A$이다. (1)의 (i)에 의해 $T_A$는 $R$-준동형이므로 마지막 문장은 $f = T_A$로 둔 경우이다.

**(5)의 증명.** $f$가 동형사상이면 가군 준동형의 (4)의 (i)에 의해 $f^{-1} : M' \to M$은 $R$-준동형이다. $B = [f^{-1}]_{\mathcal{B}\mathcal{C}} \in M_{n \times m}(R)$로 두면 (4)의 (i)에 의해
$$
\begin{aligned}
[f]_{\mathcal{C}\mathcal{B}}B &= [f \circ f^{-1}]_{\mathcal{C}} = [i_{M'}]_{\mathcal{C}} = I_m, \\
B[f]_{\mathcal{C}\mathcal{B}} &= [f^{-1} \circ f]_{\mathcal{B}} = [i_M]_{\mathcal{B}} = I_n
\end{aligned}
$$
이다. 거꾸로 이런 $B$가 있다고 하자. (3)에 의해 $[g]_{\mathcal{B}\mathcal{C}} = B$인 $R$-준동형 $g : M' \to M$이 있고, (4)의 (i)에 의해 $[f \circ g]_{\mathcal{C}} = [f]_{\mathcal{C}\mathcal{B}}B = I_m = [i_{M'}]_{\mathcal{C}}$, $[g \circ f]_{\mathcal{B}} = B[f]_{\mathcal{C}\mathcal{B}} = I_n = [i_M]_{\mathcal{B}}$이다. (3)에 의해 $f \circ g = i_{M'}$이고 $g \circ f = i_M$이므로, 가군 준동형의 (4)의 (ii)에 의해 $f$는 동형사상이고 $g = f^{-1}$이며 $B = [f^{-1}]_{\mathcal{B}\mathcal{C}}$이다.

$m = n$이면 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 가역의 정의에 의해 $[f]_{\mathcal{C}\mathcal{B}} \in GL_n(R)$인 것은 정확히 위의 조건을 만족하는 $B$가 있을 때이고, 그 항목의 (1)의 (i)에 의해 그때 $B$는 역행렬이다. 그래서 둘째 문장이 첫 문장에서 나온다.

$R$가 정역이고 $f$가 동형사상이라 하자. [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $R^n \cong M$이고 $R^m \cong M'$이며, $M \cong M'$이므로 가군 준동형의 (4)의 (iii)에 의해 $R^n \cong R^m$이다. [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (3)에 의해 $m = n$이다.

**(6)의 증명.** $Q$의 $k$번째 열은 정의에 의해 $[i_M(b'_k)]_{\mathcal{B}} = [b'_k]_{\mathcal{B}}$이다. $i_M$은 동형사상이고 $i_M^{-1} = i_M$이므로 (5)에 의해 $Q \in GL_n(R)$이고 $Q^{-1} = [i_M]_{\mathcal{B}'\mathcal{B}}$이다. 같은 이유로 $P \in GL_m(R)$이다. $f = i_{M'} \circ f \circ i_M$이므로 (4)의 (i)을 두 번 쓰면
$$
\begin{aligned}
[f]_{\mathcal{C}'\mathcal{B}'} &= [i_{M'}]_{\mathcal{C}'\mathcal{C}}\,[f \circ i_M]_{\mathcal{C}\mathcal{B}'} \\
&= P\,[f]_{\mathcal{C}\mathcal{B}}\,[i_M]_{\mathcal{B}\mathcal{B}'} = P\,[f]_{\mathcal{C}\mathcal{B}}\,Q
\end{aligned}
$$
이다. 동치인 행렬의 정의에 의해 두 행렬은 동치이다. $M' = M$, $\mathcal{C} = \mathcal{B}$, $\mathcal{C}' = \mathcal{B}'$이면 $P = [i_M]_{\mathcal{B}'\mathcal{B}} = Q^{-1}$이다.

**(7)의 증명.** (1)의 (iii)에 의해 $T_Q \circ T_{Q^{-1}} = T_{I_n} = i_{R^n}$이고 $T_{Q^{-1}} \circ T_Q = i_{R^n}$이므로, 가군 준동형의 (4)의 (ii)에 의해 $T_Q$는 동형사상이다. 따라서 $\psi = C_{\mathcal{B}} \circ T_Q : R^n \to M$은 동형사상이고, 모든 $k$에서
$$
\psi(e_k) = C_{\mathcal{B}}(\mathbf{q}_k) = \sum_{j=1}^{n} q_{j,k} b_j = b'_k
$$
이다. 가군의 일차독립과 기저의 (6)의 (v)에 의해 $\mathcal{B}'$은 $M$의 기저이다. 첫 문단의 좌표의 성질에 의해 $[b'_k]_{\mathcal{B}} = \mathbf{q}_k$이므로, (6)에 의해 $[i_M]_{\mathcal{B}\mathcal{B}'}$의 $k$번째 열은 $\mathbf{q}_k$이고 $[i_M]_{\mathcal{B}\mathcal{B}'} = Q$이다.

$P \in GL_m(R)$와 $Q \in GL_n(R)$가 주어졌다고 하자. 위에서 만든 $M$의 기저 $\mathcal{B}'$은 $[i_M]_{\mathcal{B}\mathcal{B}'} = Q$이다. 정역 위의 가역행렬과 GLₙ의 (1)의 (ii)에 의해 $P^{-1} \in GL_m(R)$이고 $(P^{-1})^{-1} = P$이다. $P^{-1}$에 같은 것을 하면, $[i_{M'}]_{\mathcal{C}\mathcal{C}'} = P^{-1}$인 $M'$의 기저 $\mathcal{C}'$이 있다. (6)에 의해 $[i_{M'}]_{\mathcal{C}'\mathcal{C}} = (P^{-1})^{-1} = P$이고, 같은 (6)에 의해 $[f]_{\mathcal{C}'\mathcal{B}'} = P\,[f]_{\mathcal{C}\mathcal{B}}\,Q$이다.

마지막 문장을 보이자. $B = PAQ$이고 $P \in GL_m(R)$, $Q \in GL_n(R)$라 하자. $\varphi = T_A$로 두고 $\mathcal{B}_1$, $\mathcal{C}_1$을 표준기저로 두면 (4)의 (ii)에 의해 $A = [\varphi]_{\mathcal{C}_1\mathcal{B}_1}$이고, 앞 문단에 의해 $B = [\varphi]_{\mathcal{C}_2\mathcal{B}_2}$인 기저 $\mathcal{B}_2$, $\mathcal{C}_2$가 있다. 거꾸로 그런 $\varphi$와 기저들이 있으면 (6)에 의해 $A$와 $B$는 동치이다.

**(8)의 증명.** 두 $T_A$는 모두 $x$를 $Ax$로 보내는 $F^n \to F^m$의 함수이다. 가군의 일차독립과 기저의 (9)에 의해 $\mathcal{B}$, $\mathcal{C}$는 체 위의 뜻에서도 기저이고 두 뜻의 좌표벡터는 같다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)에 의해 그 항목의 $[f]_{\mathcal{C}\mathcal{B}}$의 $k$번째 열은 $[f(b_k)]_{\mathcal{C}}$이고, 이것은 이 항목의 $[f]_{\mathcal{C}\mathcal{B}}$의 $k$번째 열이다. 그래서 두 행렬은 같다.
:::

## 예시와 반례

:::example[ℤ²의 준동형을 다른 기저로 본 행렬]
$A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$이고 $f = T_A : \mathbb{Z}^2 \to \mathbb{Z}^2$라 하자. 표준기저에 관한 $f$의 행렬은 (4)의 (ii)에 의해 $A$이다. 이제 $b'_1 = (1, 1)$, $b'_2 = (1, 2)$로 두자. $Q = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$은 $Q\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}Q = I_2$이므로 $GL_2(\mathbb{Z})$의 원소이고, $b'_k$는 $Q$의 $k$번째 열이므로 (7)에 의해 $\mathcal{B}' = b'_1, b'_2$는 $\mathbb{Z}^2$의 기저이다.

$f(b'_1) = (3, 3) = 3b'_1 + 0b'_2$이고 $f(b'_2) = (4, 6) = 2b'_1 + 2b'_2$이므로, (2)에 의해
$$
[f]_{\mathcal{B}'} = \begin{pmatrix} 3 & 2 \\ 0 & 2 \end{pmatrix}
$$
이다. (6)의 식 $Q^{-1}AQ$를 계산해도 같은 행렬이 나온다.
:::

:::example[같은 준동형을 대각행렬로 나타내는 기저]
앞 예시의 $f = T_A$에서 정의역과 공역에 서로 다른 기저를 잡으면 행렬을 더 단순하게 만들 수 있다. 정의역에 $b''_1 = (0, 1)$, $b''_2 = (1, -2)$, 공역에 $c''_1 = (1, 3)$, $c''_2 = (0, -1)$을 잡자. 이 두 열을 열로 갖는 행렬은 각각 $Q = \begin{pmatrix} 0 & 1 \\ 1 & -2 \end{pmatrix}$, $P = \begin{pmatrix} 1 & 0 \\ 3 & -1 \end{pmatrix}$이고, $Q\begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}Q = I_2$, $PP = I_2$이므로 둘 다 $GL_2(\mathbb{Z})$의 원소이다. (7)에 의해 두 열은 각각 $\mathbb{Z}^2$의 기저이다.

$f(b''_1) = (1, 3) = 1c''_1 + 0c''_2$이고 $f(b''_2) = (0, -6) = 0c''_1 + 6c''_2$이므로 (2)에 의해 이 두 기저에 관한 $f$의 행렬은 $\operatorname{diag}(1, 6)$이다. (6)에 의해 $\operatorname{diag}(1, 6) = P^{-1}AQ$이고, 실제로 $P^{-1} = P$이며 $PAQ = \operatorname{diag}(1, 6)$이다. 따라서 $A$와 $\operatorname{diag}(1, 6)$은 동치이다.
:::

:::counterexample[행렬식이 2인 정수 행렬의 열은 ℤ²의 기저가 아니다]
$Q = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$의 열 $(2, 0)$, $(0, 1)$은 $\mathbb{Z}^2$의 기저가 아니다. $a(2, 0) + b(0, 1) = (2a, b)$의 첫째 성분은 늘 짝수이므로 $(1, 0)$은 이 열이 생성하는 부분가군에 들지 않는다. 일반적으로 $M_{2 \times 2}(\mathbb{Z})$의 원소의 두 열이 $\mathbb{Z}^2$의 기저이면, 그 행렬은 (6)에 의해 표준기저와 그 기저 사이의 $[i_{\mathbb{Z}^2}]$이므로 $GL_2(\mathbb{Z})$의 원소이다. [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (8)에 의해 그 행렬식은 $1$이나 $-1$이므로, 행렬식이 $2$인 행렬의 열은 기저가 될 수 없다. 실수 위에서는 $Q$가 가역이므로 $\mathbb{R}^2$의 기저 바꿈이 된다. (7)의 가정 $Q \in GL_n(R)$는 어느 환 위에서 보느냐에 달려 있다.
:::

:::check[ℤ-가군 ℤ에서 ℤ로 가는 준동형의 1 × 1 행렬은 기저를 바꾸면 어떻게 바뀌는가?]
$\mathbb{Z}$의 길이 $1$인 기저는 $1$과 $-1$뿐이다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (4)의 (ii)에 의해 $x$가 기저이면 $\mathbb{Z} = \mathbb{Z}x$이므로 $1 = qx$인 정수 $q$가 있다. 그래서 $x$는 $\mathbb{Z}$의 가역원이고, [[field|가역원과 체]]의 (2)의 (i)에 의해 $1$이나 $-1$이다. 거꾸로 $1$과 $-1$은 같은 (4)의 (ii)에 의해 기저이다. 따라서 (6)의 $P$, $Q$는 $\begin{pmatrix} 1 \end{pmatrix}$이나 $\begin{pmatrix} -1 \end{pmatrix}$이고, 한 기저에서 행렬이 $\begin{pmatrix} a \end{pmatrix}$이면 다른 기저에서는 $\begin{pmatrix} a \end{pmatrix}$나 $\begin{pmatrix} -a \end{pmatrix}$이다.
:::

:::check[f의 행렬이 영행렬이면 f는 무엇인가?]
영 준동형이다. (2)에 의해 모든 $k$에서 $f(b_k) = \sum_{j=1}^{m} 0c_j = 0$이고, 영 준동형도 모든 $b_k$를 $0$으로 보내므로 [[free-module|자유 가군과 기저의 보편 성질]]의 (3)에 의해 $f$는 영 준동형과 같다. (3)의 "$f = f'$인 것은 정확히 행렬이 같을 때"의 한 경우이다.
:::
