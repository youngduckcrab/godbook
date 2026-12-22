---
title: 연속 표현과 리 대수의 표현
title_en: Continuous Representations and Representations of the Lie Algebra
aliases: [행렬군의 연속 표현, 연속 표현의 미분, 행렬군의 표준 표현, 𝔰𝔲(n) 의 표현의 복소화, continuous representation, representation of a matrix Lie group, differential of a representation, complexification of a representation]
kind: theorem
field: lie-groups
msc: ["22E45", "17B10"]
level: undergrad
summary: 닫힌 행렬군의 연속 표현은 GL_N(ℂ) 로 가는 연속 준동형이고, 미분하면 리 대수의 표현이 된다. 군이 연결이면 불변 부분공간, 기약, 동형을 리 대수 쪽에서 판정할 수 있고, SU(n) 에서는 다시 𝔰𝔩_n(ℂ) 의 표현으로 옮겨진다.
requires: [set, function, function-composition, equivalence-relation, group-homomorphism, complex-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invariant-subspace-over-a-field, general-linear-group-of-a-vector-space, matrix-space-metric, matrix-exponential, complex-matrix-exponential-laws, connected-space, closed-matrix-group, special-unitary-group, unitary-groups-are-path-connected, representation-of-a-group, lie-algebra, lie-algebra-of-a-matrix-group, lie-algebras-of-classical-groups, identity-component-and-exponentials, continuous-homomorphism-of-matrix-groups, derivative-of-a-continuous-homomorphism, representation-of-a-lie-algebra, dimension-of-a-matrix-group, quaternion, homomorphisms-from-the-circle, rotation-group]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "5장 Basic Representation Theory, 1절 Representations, Definition 5.1, 5.2, 5.3, p.67–68, Proposition 5.4, 5.5, p.68; 3절 Examples of Representations, 3.1, 3.2소절, p.70, 𝔰𝔩(2; ℂ) 의 원소를 𝔰𝔲(2) 의 원소로 쓰는 식, p.72; 4절 The Irreducible Representations of su(2), Proposition 5.8 과 증명, p.75; 7절 Schur's Lemma, Corollary 5.30, p.87; 8절 Group Versus Lie Algebra Representations, (5.12) 와 그 뒤의 글, p.90, Corollary 5.35 의 1, p.91; 10절 Exercises, 연습문제 1, 2, 5, p.96; 3장 10절 Exercises, 연습문제 14, p.52; 6장 1절 Preliminaries, Proposition 6.1, p.101"
    checked: original
    note: "Definition 5.1 은 GL(n; ℂ) (n ≥ 1) 로, 또는 차원이 1 이상인 유한차원 복소 벡터공간 V 의 GL(V) 로 가는 준동형을 표현이라 한다. (3)은 Proposition 5.4 의 앞부분이다. (4)의 (ii)는 연습문제 2 이고, (5)의 동형에 관한 문장은 연습문제 1 과 Corollary 5.35 의 1 이다. 출처는 뒤의 것을 준동형의 유일성으로 보이고, 이 항목은 행렬 지수의 급수를 직접 쓴다. (6)의 (i)은 Proposition 5.5 에서 실수 위의 리 대수가 𝔰𝔲(n) 인 경우이고, 출처는 증명을 3장의 연습문제 14 로 넘긴다. (6)의 (ii)의 불변 부분공간과 기약에 관한 문장은 n = 2 일 때 Proposition 5.8 과 그 증명이다. (7)의 기약에 관한 문장은 n = 3 일 때 Proposition 6.1 에 있다. 출처에서 기약은 자명하지 않은 불변 부분공간이 없다는 것이다. 3.1, 3.2소절은 표준 표현과 1차원 자명한 표현을 들고 뒤의 것이 기약이라고 적는다((2)의 (ii), (iii)). (8)의 (Σ ∘ φ)_* 의 식은 p.90 에서 SU(2) → SO(3) 의 준동형에 대하여 쓰인다. 𝔰𝔲(2) 의 원소로 𝔰𝔩₂(ℂ) 의 원소를 적는 예시는 p.72 의 X = (X − X*)/2 + i(X + X*)/(2i) 와, E₁, E₂, E₃ 이 𝔰𝔩(2; ℂ) 의 복소 기저라는 연습문제 5 와 겹친다. 가환인 군의 기약 복소 표현은 1차원이라는 Corollary 5.30 에서도 확인 질문 'SO(2)의 표준 연속 표현은 기약인가?' 의 답이 나온다."
  - ref: gorodnik-lie-groups
    loc: "3절 Finite-dimensional representations, 첫 문단, p.18, Lemma 3.7 과 증명, p.20"
    checked: original
    note: "표현을 연속 준동형 G → GL_d(ℂ) 로 정의한다. 이 항목의 정의와 같다. Lemma 3.7 은 G 가 연결일 때 부분공간이 군에 대하여 불변인 것과 리 대수에 대하여 불변인 것이 같다는 것으로, (4)의 (ii)의 앞부분이다. 증명도 t = 0 에서의 미분과 지수가 G 를 생성한다는 것을 쓴다."
  - ref: etingof-lie-groups
    loc: "4.3절 Actions and representations of Lie groups, Definition 4.10, 4.11, p.28; 11.1절 Representations, Corollary 11.2 (i), (ii), Example 11.3 의 1, p.59, Definition 11.5, p.60, Example 11.8, p.61; 11.2절 Schur's lemma, SO(2) 에 관한 글, Corollary 11.10, p.61, Example 11.11, p.61–62; 35.1절 Unitary representations, Corollary 35.2 뒤의 문단, p.177"
    checked: original
    note: "Corollary 11.2 의 (i), (ii)는 군의 표현이 리 대수의 표현 ρ_* 를 주고, 군의 표현 사이의 사상은 리 대수의 표현 사이의 사상이며 G 가 연결이면 거꾸로도 그렇다는 것이다((3), (5)). 아래첨자 * 는 이 출처의 표기이다. Definition 4.10 은 실수 위의 군의 표현을 실해석적인 것으로 정의한다. 모든 값이 1 인 표현의 ρ_* 가 0 이라는 Example 11.3 의 1 은 (3)과 겹친다. p.177 은 SU(n) 의 표현이 𝔰𝔲(n) 의 표현, 또 그 복소화 𝔰𝔩_n 의 표현과 같은 것이라고 적는다((7)). 예시 'U(1)의 1차원 연속 표현' 은 Example 11.11 의 S¹ 의 기약 표현 χ_n(z) = zⁿ 이고, 같은 예의 ℝ^× 의 표현 χ_{s,+}, χ_{s,−} 는 s = 0 일 때 {1, −1} 위에서 반례 '동형이 아니지만 리 대수의 표현은 같은 두 연속 표현' 의 둘이 된다. 확인 질문 'SO(2)의 표준 연속 표현은 기약인가?' 의 회전은 p.61 이 ℝ² 위의 실표현으로 다루고, 가환인 군의 기약 복소 표현이 1차원이라는 것은 Corollary 11.10 이다. 둘째 확인 질문이 쓰는 GL₂(ℂ) 의 표준 연속 표현이 기약이라는 것은 Example 11.8 에 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. $\operatorname{Lie}(G)$는 [[lie-algebra-of-a-matrix-group|행렬군의 리 대수]]이고 $\mathbb{R}$ 위의 [[lie-algebra|리 대수]]로만 본다. $\operatorname{Lie}(\varphi)$는 [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]], $\exp$는 [[matrix-exponential|행렬 지수]], $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $GL(V)$는 [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$와 좌표벡터 $[v]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 리 대수의 표현과 그 불변 부분공간, 기약 표현, 얽힘 사상, 동형은 [[representation-of-a-lie-algebra|리 대수의 표현]]의 것이다. $\mathbb{C}^N$과 $V$의 부분공간은 $\mathbb{C}$ 위의 부분공간이다. 정수와 실수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다.

**연속 표현.** $N$이 자연수일 때, [[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]] $\Sigma : G \to GL_N(\mathbb{C})$를 $G$의 $N$차원 **연속 표현**(continuous representation)이라 하고 $N$을 그 **차원**이라 한다. 유한군의 [[representation-of-a-group|군의 표현]]과는 다른 정의이다. 군이 유한할 필요가 없는 대신 연속을 요구하고, 값은 선형사상이 아니라 행렬이며, 차원은 $1$ 이상이다.

**불변 부분공간과 기약.** $\mathbb{C}^N$의 부분공간 $W$가 **$\Sigma$-불변**인 것은 정확히 모든 $A \in G$와 $w \in W$에서 $\Sigma(A)w \in W$일 때이다. $\Sigma$가 **기약 연속 표현**인 것은 정확히 $\mathbb{C}^N$의 $\Sigma$-불변 부분공간이 $\{0\}$과 $\mathbb{C}^N$뿐일 때이다.

**얽힘 행렬과 동형.** $\Sigma : G \to GL_N(\mathbb{C})$와 $\Sigma' : G \to GL_{N'}(\mathbb{C})$가 연속 표현이라 하자. $P \in M_{N' \times N}(\mathbb{C})$가 $\Sigma$에서 $\Sigma'$으로의 **얽힘 행렬**(intertwining matrix)인 것은 정확히 모든 $A \in G$에서 $P\Sigma(A) = \Sigma'(A)P$일 때이다. $N = N'$이고 가역인 얽힘 행렬이 있을 때 $\Sigma$와 $\Sigma'$이 **연속 표현으로서 동형**이라 하고 $\Sigma \cong \Sigma'$으로 쓴다.

다음이 성립한다. $\Sigma$와 $\Sigma'$은 위와 같다.

1. (벡터공간 위의 표현을 행렬로 적기) $V$가 $\mathbb{C}$ 위의 $N$차원 벡터공간이고 $N \ge 1$이며 $\Pi : G \to GL(V)$가 [[group-homomorphism|군 준동형]]이라 하자. $V$의 기저 $\mathcal{B}$마다 $\Pi_{\mathcal{B}}(A) = [\Pi(A)]_{\mathcal{B}}$로 둔다.
   - (i) $\Pi_{\mathcal{B}} : G \to GL_N(\mathbb{C})$는 군 준동형이다. $\Pi_{\mathcal{B}}$가 한 기저에서 연속이면 모든 기저에서 연속이고, 그때 어느 두 기저 $\mathcal{A}$, $\mathcal{B}$에서도 $\Pi_{\mathcal{A}} \cong \Pi_{\mathcal{B}}$이다.
   - (ii) $V$의 부분공간 $W$에 대하여, 모든 $A \in G$와 $w \in W$에서 $\Pi(A)w \in W$인 것은 정확히 $\{[w]_{\mathcal{B}} : w \in W\}$가 $\Pi_{\mathcal{B}}$-불변일 때이다.
2. (기본 성질과 예)
   - (i) $\cong$는 $G$의 연속 표현 사이의 [[equivalence-relation|동치관계]]의 세 조건을 만족하고, 동형인 두 연속 표현은 차원이 같다. $\Sigma \cong \Sigma'$이고 $\Sigma$가 기약이면 $\Sigma'$도 기약이다.
   - (ii) $1$차원 연속 표현은 모두 기약이다. 모든 값이 $I_N$인 함수는 $N$차원 연속 표현이고, 이것을 **자명한 연속 표현**이라 한다. 자명한 연속 표현이 기약인 것은 정확히 $N = 1$일 때이다.
   - (iii) $A$에서의 값이 $F = \mathbb{C}$이면 $A$, $F = \mathbb{R}$이면 $\iota(A)$인 함수 $G \to GL_n(\mathbb{C})$는 $n$차원 연속 표현이다. 이것을 $G$의 **표준 연속 표현**이라 한다. $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이다.
3. (리 대수의 표현) $X \in \operatorname{Lie}(G)$에서의 값이
   $$
   \Sigma_*(X) = T_{\operatorname{Lie}(\Sigma)X}
   $$
   인 함수 $\Sigma_*$는 리 대수 $\operatorname{Lie}(G)$의 $\mathbb{C}^N$ 위의 표현이고, 모든 $X \in \operatorname{Lie}(G)$에서 $\Sigma(\exp(X)) = \exp(\operatorname{Lie}(\Sigma)X)$이다. 자명한 연속 표현의 $\Sigma_*$는 자명한 표현이다. 표준 연속 표현의 $\Sigma_*(X)$는 $F = \mathbb{C}$이면 $T_X$, $F = \mathbb{R}$이면 $T_{\iota(X)}$이다.
4. (불변 부분공간) $W$가 $\mathbb{C}^N$의 부분공간이라 하자.
   - (i) $W$가 $\Sigma$-불변이면 $W$는 $\Sigma_*$-불변이다. 따라서 $\Sigma_*$가 기약 표현이면 $\Sigma$는 기약이다.
   - (ii) $G$가 [[connected-space|연결]]이면, $W$가 $\Sigma$-불변인 것은 정확히 $\Sigma_*$-불변일 때이고, $\Sigma$가 기약인 것은 정확히 $\Sigma_*$가 기약 표현일 때이다.
5. (얽힘) $P \in M_{N' \times N}(\mathbb{C})$라 하자.
   - (i) $P$가 $\Sigma$에서 $\Sigma'$으로의 얽힘 행렬이면 $T_P$는 $\Sigma_*$에서 $\Sigma'_*$으로의 얽힘 사상이다. 따라서 $\Sigma \cong \Sigma'$이면 $\Sigma_*$와 $\Sigma'_*$은 표현으로서 동형이다.
   - (ii) $G$가 연결이면, $P$가 얽힘 행렬인 것은 정확히 $T_P$가 $\Sigma_*$에서 $\Sigma'_*$으로의 얽힘 사상일 때이고, $\Sigma \cong \Sigma'$인 것은 정확히 $\Sigma_*$와 $\Sigma'_*$이 표현으로서 동형일 때이다.
6. ($\mathfrak{su}(n)$의 표현을 $\mathfrak{sl}_n(\mathbb{C})$로 넓히기) $V$가 $\mathbb{C}$ 위의 유한차원 벡터공간이고 $(V, \rho)$가 $\mathbb{R}$ 위의 리 대수 $\mathfrak{su}(n)$([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]])의 표현이라 하자.
   - (i) 모든 $X \in \mathfrak{su}(n)$에서 $\rho^{\mathbb{C}}(X) = \rho(X)$인 $\mathbb{C}$ 위의 리 대수 $\mathfrak{sl}_n(\mathbb{C})$의 $V$ 위의 표현 $\rho^{\mathbb{C}}$가 정확히 하나 있다. $Y, Z \in \mathfrak{su}(n)$이면
     $$
     \begin{aligned}
     &\rho^{\mathbb{C}}(Y + iZ) \\
     &\quad = \rho(Y) + i\rho(Z)
     \end{aligned}
     $$
     이다.
   - (ii) $V$의 부분공간이 $\rho$-불변인 것은 정확히 $\rho^{\mathbb{C}}$-불변일 때이고, $\rho$가 기약 표현인 것은 정확히 $\rho^{\mathbb{C}}$가 기약 표현일 때이다. $(V', \rho')$도 $\mathfrak{su}(n)$의 표현이면, $\mathbb{C}$-선형사상 $V \to V'$이 $\rho$에서 $\rho'$으로의 얽힘 사상인 것은 정확히 $\rho^{\mathbb{C}}$에서 $\rho'^{\mathbb{C}}$로의 얽힘 사상일 때이다. 따라서 $\rho$와 $\rho'$이 동형인 것은 정확히 $\rho^{\mathbb{C}}$와 $\rho'^{\mathbb{C}}$가 동형일 때이다.
7. ($\operatorname{SU}(n)$의 연속 표현) $G = \operatorname{SU}(n)$([[special-unitary-group|유니터리 군과 특수 유니터리 군]])이면 $\operatorname{Lie}(G) = \mathfrak{su}(n)$이다. $\Sigma_*$에 (6)을 써서 얻는 $\mathfrak{sl}_n(\mathbb{C})$의 표현을 $\Sigma_*^{\mathbb{C}}$로 쓴다. $\Sigma$가 기약인 것은 정확히 $\Sigma_*^{\mathbb{C}}$가 기약 표현일 때이고, $\Sigma \cong \Sigma'$인 것은 정확히 $\Sigma_*^{\mathbb{C}}$와 $\Sigma'^{\,\mathbb{C}}_*$가 표현으로서 동형일 때이다.
8. (준동형과의 합성) $G_1$도 닫힌 행렬군이고 $\varphi : G_1 \to G$가 연속 준동형이라 하자. $\Sigma \circ \varphi$는 $G_1$의 $N$차원 연속 표현이고 $(\Sigma \circ \varphi)_* = \Sigma_* \circ \operatorname{Lie}(\varphi)$이다. $\varphi$가 전사이면 다음이 성립한다.
   - (i) $\mathbb{C}^N$의 부분공간이 $\Sigma$-불변인 것은 정확히 $(\Sigma \circ \varphi)$-불변일 때이다. 따라서 $\Sigma$가 기약인 것은 정확히 $\Sigma \circ \varphi$가 기약일 때이다.
   - (ii) $\Sigma \cong \Sigma'$인 것은 정확히 $\Sigma \circ \varphi \cong \Sigma' \circ \varphi$일 때이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number, and let $G$ be an $n \times n$ closed matrix group over $F$. Its Lie algebra $\operatorname{Lie}(G)$ is regarded only as a Lie algebra over $\mathbb{R}$. Let $\operatorname{Lie}(\varphi)$ be the Lie algebra homomorphism given by a continuous homomorphism, $\exp$ the matrix exponential, $T_A$ the linear map defined by a matrix, $GL(V)$ the general linear group of a vector space, and $[T]_{\mathcal{B}}$, $[v]_{\mathcal{B}}$ the matrix and the coordinate vector with respect to a basis. Representations of Lie algebras, their invariant subspaces, irreducibility, intertwining maps and isomorphisms are those of the entry on representations of a Lie algebra. Subspaces of $\mathbb{C}^N$ and of $V$ are subspaces over $\mathbb{C}$. Integers and real numbers written in place of complex numbers are read through $\iota : \mathbb{R} \to \mathbb{C}$.

**Continuous representations.** For a natural number $N$, a continuous homomorphism of matrix groups $\Sigma : G \to GL_N(\mathbb{C})$ is called an $N$-dimensional **continuous representation** of $G$, and $N$ is its **dimension**. This differs from the definition of a representation of a finite group: the group need not be finite but continuity is required, the values are matrices rather than linear maps, and the dimension is at least $1$.

**Invariant subspaces and irreducibility.** A subspace $W$ of $\mathbb{C}^N$ is **$\Sigma$-invariant** exactly when $\Sigma(A)w \in W$ for all $A \in G$ and $w \in W$. $\Sigma$ is an **irreducible continuous representation** exactly when the only $\Sigma$-invariant subspaces of $\mathbb{C}^N$ are $\{0\}$ and $\mathbb{C}^N$.

**Intertwining matrices and isomorphism.** Let $\Sigma : G \to GL_N(\mathbb{C})$ and $\Sigma' : G \to GL_{N'}(\mathbb{C})$ be continuous representations. $P \in M_{N' \times N}(\mathbb{C})$ is an **intertwining matrix** from $\Sigma$ to $\Sigma'$ exactly when $P\Sigma(A) = \Sigma'(A)P$ for all $A \in G$. When $N = N'$ and there is an invertible intertwining matrix, $\Sigma$ and $\Sigma'$ are **isomorphic as continuous representations**, written $\Sigma \cong \Sigma'$.

The following hold, with $\Sigma$ and $\Sigma'$ as above.

1. (Representations on a vector space written as matrices) Let $V$ be an $N$-dimensional vector space over $\mathbb{C}$ with $N \ge 1$ and let $\Pi : G \to GL(V)$ be a group homomorphism. For each basis $\mathcal{B}$ of $V$ put $\Pi_{\mathcal{B}}(A) = [\Pi(A)]_{\mathcal{B}}$.
   - (i) $\Pi_{\mathcal{B}} : G \to GL_N(\mathbb{C})$ is a group homomorphism. If $\Pi_{\mathcal{B}}$ is continuous for one basis, it is continuous for every basis, and then $\Pi_{\mathcal{A}} \cong \Pi_{\mathcal{B}}$ for any two bases $\mathcal{A}$, $\mathcal{B}$.
   - (ii) For a subspace $W$ of $V$, $\Pi(A)w \in W$ holds for all $A \in G$ and $w \in W$ exactly when $\{[w]_{\mathcal{B}} : w \in W\}$ is $\Pi_{\mathcal{B}}$-invariant.
2. (Basic properties and examples)
   - (i) $\cong$ satisfies the three conditions of an equivalence relation among continuous representations of $G$, and isomorphic continuous representations have the same dimension. If $\Sigma \cong \Sigma'$ and $\Sigma$ is irreducible, so is $\Sigma'$.
   - (ii) Every $1$-dimensional continuous representation is irreducible. The function whose values are all $I_N$ is an $N$-dimensional continuous representation, called the **trivial continuous representation**; it is irreducible exactly when $N = 1$.
   - (iii) The function $G \to GL_n(\mathbb{C})$ with value $A$ at $A$ if $F = \mathbb{C}$, and $\iota(A)$ if $F = \mathbb{R}$, is an $n$-dimensional continuous representation, called the **standard continuous representation** of $G$.
3. (The representation of the Lie algebra) The function $\Sigma_*$ with value
   $$
   \Sigma_*(X) = T_{\operatorname{Lie}(\Sigma)X}
   $$
   at $X \in \operatorname{Lie}(G)$ is a representation of the Lie algebra $\operatorname{Lie}(G)$ on $\mathbb{C}^N$, and $\Sigma(\exp(X)) = \exp(\operatorname{Lie}(\Sigma)X)$ for every $X \in \operatorname{Lie}(G)$. For the trivial continuous representation $\Sigma_*$ is the trivial representation. For the standard continuous representation $\Sigma_*(X)$ is $T_X$ if $F = \mathbb{C}$ and $T_{\iota(X)}$ if $F = \mathbb{R}$.
4. (Invariant subspaces) Let $W$ be a subspace of $\mathbb{C}^N$.
   - (i) If $W$ is $\Sigma$-invariant, then $W$ is $\Sigma_*$-invariant. Hence if $\Sigma_*$ is irreducible, so is $\Sigma$.
   - (ii) If $G$ is connected, then $W$ is $\Sigma$-invariant exactly when it is $\Sigma_*$-invariant, and $\Sigma$ is irreducible exactly when $\Sigma_*$ is.
5. (Intertwining) Let $P \in M_{N' \times N}(\mathbb{C})$.
   - (i) If $P$ is an intertwining matrix from $\Sigma$ to $\Sigma'$, then $T_P$ is an intertwining map from $\Sigma_*$ to $\Sigma'_*$. Hence if $\Sigma \cong \Sigma'$, then $\Sigma_*$ and $\Sigma'_*$ are isomorphic as representations.
   - (ii) If $G$ is connected, then $P$ is an intertwining matrix exactly when $T_P$ is an intertwining map from $\Sigma_*$ to $\Sigma'_*$, and $\Sigma \cong \Sigma'$ exactly when $\Sigma_*$ and $\Sigma'_*$ are isomorphic as representations.
6. (Extending representations of $\mathfrak{su}(n)$ to $\mathfrak{sl}_n(\mathbb{C})$) Let $V$ be a finite-dimensional vector space over $\mathbb{C}$ and $(V, \rho)$ a representation of the Lie algebra $\mathfrak{su}(n)$ over $\mathbb{R}$.
   - (i) There is exactly one representation $\rho^{\mathbb{C}}$ on $V$ of the Lie algebra $\mathfrak{sl}_n(\mathbb{C})$ over $\mathbb{C}$ with $\rho^{\mathbb{C}}(X) = \rho(X)$ for all $X \in \mathfrak{su}(n)$. For $Y, Z \in \mathfrak{su}(n)$,
     $$
     \begin{aligned}
     &\rho^{\mathbb{C}}(Y + iZ) \\
     &\quad = \rho(Y) + i\rho(Z).
     \end{aligned}
     $$
   - (ii) A subspace of $V$ is $\rho$-invariant exactly when it is $\rho^{\mathbb{C}}$-invariant, and $\rho$ is irreducible exactly when $\rho^{\mathbb{C}}$ is. If $(V', \rho')$ is also a representation of $\mathfrak{su}(n)$, then a $\mathbb{C}$-linear map $V \to V'$ is an intertwining map from $\rho$ to $\rho'$ exactly when it is one from $\rho^{\mathbb{C}}$ to $\rho'^{\mathbb{C}}$. Hence $\rho$ and $\rho'$ are isomorphic exactly when $\rho^{\mathbb{C}}$ and $\rho'^{\mathbb{C}}$ are.
7. (Continuous representations of $\operatorname{SU}(n)$) If $G = \operatorname{SU}(n)$, then $\operatorname{Lie}(G) = \mathfrak{su}(n)$. Write $\Sigma_*^{\mathbb{C}}$ for the representation of $\mathfrak{sl}_n(\mathbb{C})$ obtained from $\Sigma_*$ by (6). $\Sigma$ is irreducible exactly when $\Sigma_*^{\mathbb{C}}$ is irreducible, and $\Sigma \cong \Sigma'$ exactly when $\Sigma_*^{\mathbb{C}}$ and $\Sigma'^{\,\mathbb{C}}_*$ are isomorphic as representations.
8. (Composition with a homomorphism) Let $G_1$ also be a closed matrix group and $\varphi : G_1 \to G$ a continuous homomorphism. Then $\Sigma \circ \varphi$ is an $N$-dimensional continuous representation of $G_1$, and $(\Sigma \circ \varphi)_* = \Sigma_* \circ \operatorname{Lie}(\varphi)$. If $\varphi$ is surjective, the following hold.
   - (i) A subspace of $\mathbb{C}^N$ is $\Sigma$-invariant exactly when it is $(\Sigma \circ \varphi)$-invariant. Hence $\Sigma$ is irreducible exactly when $\Sigma \circ \varphi$ is.
   - (ii) $\Sigma \cong \Sigma'$ exactly when $\Sigma \circ \varphi \cong \Sigma' \circ \varphi$.
:::

## 직관

군의 표현을 알아보려면 군의 원소마다 행렬을 하나씩 살펴야 합니다. 원소가 무한히 많은 군에서는 끝이 없는 일처럼 보입니다. 그런데 표현이 연속이면 미분할 수 있고, 미분한 것은 선형사상이어서 리 대수의 기저에서의 값만 알면 됩니다. 이 항목은 그렇게 얻은 유한한 자료로 원래 표현에 대해 무엇까지 말할 수 있는지를 적습니다.

한 방향은 늘 됩니다. 움직이는 동안 부분공간 $W$를 벗어나지 않는 벡터는 속도도 $W$ 안에 있습니다. 그래서 군에 대하여 불변이면 리 대수에 대하여도 불변입니다. 거꾸로 속도가 언제나 $W$ 안에 있으면 단위행렬에서 출발해 $\exp(X)$까지 가는 동안 $W$를 벗어나지 않습니다. 여기서 닿는 곳은 $\exp(X)$들의 곱뿐입니다. 군의 모든 원소가 그런 곱이라는 것이 연결이라는 가정이고, (4)와 (5)에서 연결은 이 방향에만 쓰입니다.

(6)은 실수 위의 리 대수 $\mathfrak{su}(n)$을 복소수 위의 $\mathfrak{sl}_n(\mathbb{C})$로 바꾸는 장치입니다. 표현 공간이 처음부터 복소 벡터공간이므로, $Y + iZ$의 값을 $\rho(Y) + i\rho(Z)$로 정해도 잃는 것도 새로 고르는 것도 없습니다. $\mathfrak{su}(2)$에는 $H$, $X$, $Y$가 없지만 $\mathfrak{sl}_2(\mathbb{C})$에는 있으므로, 이 장치를 거치면 고윳값을 올리고 내리는 계산을 할 수 있습니다.

## 증명

:::idea
부분공간 $W$를 $Qw = 0$인 $w$ 전체로 적으면, 불변이라는 조건은 어떤 행렬이 영이라는 등식이 된다. 등식은 미분할 수 있고, 거꾸로 $Z^m w$에 대한 등식은 급수를 따라 $\exp(Z)w$에 대한 등식이 된다. 얽힘도 같은 방법으로 다룬다. (6)은 $X = Y + iZ$로 쓰는 방법이 하나뿐이라는 것에서 나온다.
:::

:::hint
$W$의 기저를 $\mathbb{C}^N$의 기저로 늘린 뒤, $W = \{w : Qw = 0\}$인 행렬 $Q$를 만들어 보라.
:::

:::hint
$PZ = Z'P$이면 $PZ^m = Z'^mP$이다. $P\exp(Z)$와 $\exp(Z')P$의 성분은 어떤 급수의 합인가?
:::

:::hint
(6)에서 $c = a + bi$이고 $X = Y + iZ$일 때 $cX$를 다시 $Y_1 + iZ_1$ 꼴로 적으면 $Y_1$과 $Z_1$은 무엇인가?
:::

:::proof
$GL_N(\mathbb{C})$는 닫힌 행렬군이고([[closed-matrix-group|닫힌 행렬군]]의 (2)), $\operatorname{Lie}(GL_N(\mathbb{C})) = M_{N \times N}(\mathbb{C})$이다([[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 (1)). [[derivative-of-a-continuous-homomorphism|연속 준동형이 주는 리 대수 준동형]]을 "미분 항목", [[representation-of-a-lie-algebra|리 대수의 표현]]을 "표현 항목"으로 줄여 부른다.

**1의 증명.** (i) $T$에서의 값이 $[T]_{\mathcal{B}}$인 함수 $GL(V) \to GL_N(\mathbb{C})$가 군의 동형사상이므로([[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (3)) $\Pi_{\mathcal{B}}$는 준동형이다. $\mathcal{A}$도 기저이면 같은 (3)에 의해 $A$에 따르지 않는 가역행렬 $Q$가 있어 모든 $A \in G$에서 $\Pi_{\mathcal{A}}(A) = Q^{-1}\Pi_{\mathcal{B}}(A)Q$이다. 행렬의 곱은 연속이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)) $\Pi_{\mathcal{B}}$가 연속이면 $\Pi_{\mathcal{A}}$도 연속이고, $Q^{-1}\Pi_{\mathcal{B}}(A) = \Pi_{\mathcal{A}}(A)Q^{-1}$이므로 $Q^{-1}$은 가역인 얽힘 행렬이다.

(ii) 좌표를 주는 함수 $V \to \mathbb{C}^N$은 동형사상이고 $[\Pi(A)w]_{\mathcal{B}} = \Pi_{\mathcal{B}}(A)[w]_{\mathcal{B}}$이다([[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (1), (3)). 따라서 $\Pi(A)w \in W$인 것은 정확히 $\Pi_{\mathcal{B}}(A)[w]_{\mathcal{B}}$가 $W$의 좌표벡터 전체의 집합에 속할 때이다.

**2의 증명.** (i) $I_N$은 $\Sigma$에서 $\Sigma$로의 얽힘 행렬이다. $P$가 $\Sigma$에서 $\Sigma'$으로의 가역인 얽힘 행렬이면 $P^{-1}\Sigma'(A) = \Sigma(A)P^{-1}$이고, $P'$이 $\Sigma'$에서 $\Sigma''$으로의 얽힘 행렬이면 $P'P\Sigma(A) = P'\Sigma'(A)P = \Sigma''(A)P'P$이다. 차원이 같다는 것은 정의에 들어 있다. $\Sigma$가 기약이고 $P$가 가역인 얽힘 행렬이라 하자. $W'$이 $\Sigma'$-불변이면 $\{P^{-1}w : w \in W'\}$은 부분공간이고, $\Sigma(A)P^{-1}w = P^{-1}\Sigma'(A)w$이므로 $\Sigma$-불변이다. 그래서 이것은 $\{0\}$이거나 $\mathbb{C}^N$이고, $P$를 곱하면 $W'$도 그렇다.

(ii) $\mathbb{C}^1$의 부분공간은 $\{0\}$과 $\mathbb{C}^1$뿐이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)). 상수함수는 연속이고 $I_N I_N = I_N$이므로 자명한 연속 표현은 연속 표현이다. 이때 모든 부분공간이 불변이고, $N \ge 2$이면 $\operatorname{span}_{\mathbb{C}}(e_1)$은 $\{0\}$도 $\mathbb{C}^N$도 아니다.

(iii) $F = \mathbb{C}$이면 포함 함수이고, $F = \mathbb{R}$이면 $G \to \iota(G)$와 포함 함수의 합성이다. 둘 다 연속 준동형이다([[continuous-homomorphism-of-matrix-groups|행렬군의 연속 준동형]]의 (3), (5)의 (ii)).

**3의 증명.** 미분 항목의 (2)에 의해 $\operatorname{Lie}(\Sigma)$는 $\operatorname{Lie}(G)$에서 $\mathbb{R}$ 위로 본 $\mathfrak{gl}_N(\mathbb{C})$로의 리 대수 준동형이고, $A$를 $T_A$로 보내는 함수는 리 대수의 동형사상이다([[lie-algebra|리 대수]]의 (2)의 (iii), (8)의 (ii)). 그러므로 $\Sigma_*$는 표현이다(표현 항목의 (2)의 (ii), (iii)). 지수의 등식은 미분 항목의 (1)이다. 자명한 준동형의 $\operatorname{Lie}$는 모든 값이 $O$이다(미분 항목의 (5)의 (i)). $F = \mathbb{C}$이면 $L(X) = X$, $F = \mathbb{R}$이면 $L(X) = \iota(X)$로 둔다. $L$은 $\mathbb{R}$-선형이고, 표준 연속 표현 $\Sigma$에 대하여 $\Sigma(\exp(X)) = \exp(L(X))$이다. $F = \mathbb{R}$일 때는 [[matrix-exponential|행렬 지수]]의 (3)이다. 미분 항목의 (4)에 의해 $L = \operatorname{Lie}(\Sigma)$이다.

**부분공간을 등식으로 적기.** $\mathbb{C}^N$의 부분공간 $W$마다 $W = \{w \in \mathbb{C}^N : Qw = 0\}$인 $Q \in M_{N \times N}(\mathbb{C})$가 있다. 실제로 $W$의 기저 $b_1, \dots, b_r$($r \ge 0$)을 $\mathbb{C}^N$의 기저 $b_1, \dots, b_N$으로 늘리고([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)), $k \le r$이면 $b_k$를 $0$으로, $k > r$이면 $b_k$를 $b_k$로 보내는 선형사상의 행렬을 $Q$라 한다. $w = \sum_{k=1}^{N} c_k b_k$이면 $Qw = \sum_{k=r+1}^{N} c_k b_k$이고, 이것이 $0$인 것은 정확히 $c_{r+1} = \cdots = c_N = 0$일 때, 곧 $w \in W$일 때이다.

**4의 증명.** $Q$를 $W$에 대하여 위와 같이 잡는다. $w \in W$이고, $R$은 하나뿐인 열이 $w$인 $N \times 1$ 행렬이라 하자.

(i) $W$가 $\Sigma$-불변이고 $X \in \operatorname{Lie}(G)$라 하자. 모든 실수 $t$에서 $\exp(tX) \in G$이므로 $Q\,\Sigma(\exp(tX))R = O$이다. $\Sigma(\exp(tX))$의 $0$에서의 미분계수는 $\operatorname{Lie}(\Sigma)X$이다(미분 항목의 (1)). 양쪽을 $0$에서 미분하면 곱의 미분([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (5)의 (ii))에 의해 $Q(\operatorname{Lie}(\Sigma)X)R = O$이다. 곧 $\Sigma_*(X)w \in W$이다. 그러므로 $\Sigma_*$-불변 부분공간이 $\{0\}$과 $\mathbb{C}^N$뿐이면 $\Sigma$-불변 부분공간도 그 둘뿐이다.

(ii) $W$가 $\Sigma_*$-불변이라 하자. $X \in \operatorname{Lie}(G)$이고 $Z = \operatorname{Lie}(\Sigma)X$이면 $m$에 대한 귀납으로 $0$ 이상인 모든 정수 $m$에서 $Z^m w \in W$이고, 따라서 $QZ^mR = O$이다. 행렬 지수의 (4)에 의해 $Q\exp(Z)R$의 각 성분은 $m$에서의 값이 $QZ^mR$의 그 성분을 $m!$로 나눈 것인 급수의 합이므로 $0$이다. $\Sigma(\exp(X)) = \exp(Z)$이므로 $\Sigma(\exp(X))w \in W$이다. $G$가 연결이면 $G$의 모든 원소는 $\operatorname{Lie}(G)$의 원소의 지수 유한 개의 곱이다([[identity-component-and-exponentials|단위행렬의 경로 성분과 지수의 곱]]의 (5)). $\Sigma$가 준동형이므로 지수마다 이 결과를 되풀이하면 모든 $A \in G$에서 $\Sigma(A)w \in W$이다. 불변 부분공간이 같으므로 기약인 것도 같다.

**5의 증명.** $Z = \operatorname{Lie}(\Sigma)X$, $Z' = \operatorname{Lie}(\Sigma')X$로 쓴다. $T_P$가 얽힘 사상이라는 것은 모든 $X \in \operatorname{Lie}(G)$에서 $PZ = Z'P$라는 것과 같다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4), (5)). (i) $P\,\Sigma(\exp(tX)) = \Sigma'(\exp(tX))P$를 $t = 0$에서 미분하면 $PZ = Z'P$이다. $P$가 가역이면 $T_P$는 전단사이다.

(ii) $PZ = Z'P$이면 귀납으로 모든 $m \ge 0$에서 $PZ^m = Z'^mP$이다. 행렬 지수의 (4)에 의해 $P\exp(Z)$의 성분은 $PZ^m$의 성분을 $m!$로 나눈 급수의 합이고 $\exp(Z')P$의 성분은 $Z'^mP$의 성분을 $m!$로 나눈 급수의 합이므로, $P\exp(Z) = \exp(Z')P$, 곧 $P\,\Sigma(\exp(X)) = \Sigma'(\exp(X))P$이다. $G$가 연결이면 모든 $A \in G$가 지수 유한 개의 곱이고, $P$를 지수 하나씩 넘기면 $P\Sigma(A) = \Sigma'(A)P$이다. 표현의 동형사상 $\mathbb{C}^N \to \mathbb{C}^{N'}$이 있으면 $N = N'$이고(표현 항목의 (4)의 (iii)), 그 동형사상은 가역행렬 $P$의 $T_P$이다.

**6의 증명.** $X \in \mathfrak{sl}_n(\mathbb{C})$이면 $X = Y + iZ$인 $Y, Z \in \mathfrak{su}(n)$이 정확히 하나씩 있다(고전적인 행렬군의 리 대수의 (6)). $Y, Z \in \mathfrak{su}(n)$이면 $\operatorname{tr}(Y + iZ) = 0$이므로 $Y + iZ \in \mathfrak{sl}_n(\mathbb{C})$이다. $\rho^{\mathbb{C}}(X) = \rho(Y) + i\rho(Z)$로 정한다. $\rho$를 넓힌 $\mathbb{C}$-선형사상은 이 식을 만족해야 하므로 $\rho^{\mathbb{C}}$는 많아야 하나이다.

$X_1 = Y_1 + iZ_1$이고 $X_2 = Y_2 + iZ_2$이면 $X_1 + X_2 = (Y_1 + Y_2) + i(Z_1 + Z_2)$이므로 $\rho^{\mathbb{C}}$는 합을 지킨다. $a$, $b$가 실수이고 $c = a + bi$이면
$$
\begin{aligned}
cX &= (aY - bZ) \\
&\quad + i(bY + aZ)
\end{aligned}
$$
이고 두 괄호는 $\mathfrak{su}(n)$의 원소이므로
$$
\begin{aligned}
\rho^{\mathbb{C}}(cX) &= a\rho(Y) - b\rho(Z) \\
&\quad + i\bigl(b\rho(Y) + a\rho(Z)\bigr) \\
&= c\,\rho^{\mathbb{C}}(X)
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
[X_1, X_2] &= [Y_1, Y_2] - [Z_1, Z_2] \\
&\quad + i\bigl([Y_1, Z_2] + [Z_1, Y_2]\bigr)
\end{aligned}
$$
이고 두 부분은 $\mathfrak{su}(n)$의 원소이다. $\rho$가 괄호를 지키므로 $\rho^{\mathbb{C}}([X_1, X_2])$는 이 식의 각 $Y_j$, $Z_j$를 $\rho(Y_j)$, $\rho(Z_j)$로 바꾼 것, 곧 $[\rho^{\mathbb{C}}(X_1), \rho^{\mathbb{C}}(X_2)]$이다. $X \in \mathfrak{su}(n)$이면 $X = X + iO$이므로 $\rho^{\mathbb{C}}(X) = \rho(X)$이다.

(ii) $\rho$의 값은 $\rho^{\mathbb{C}}$의 값이고, $\rho^{\mathbb{C}}$의 값은 $\rho$의 값 둘의 복소 일차결합이다. $\mathbb{C}$ 위의 부분공간이 두 사상에 대하여 불변이면 그 일차결합에 대하여도 불변이고([[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (2)), $T \circ \rho(X) = \rho'(X) \circ T$인 $X$에 대한 등식도 복소 일차결합으로 넘어간다. 나머지는 이 둘에서 바로 나온다.

**7의 증명.** $\operatorname{Lie}(\operatorname{SU}(n)) = \mathfrak{su}(n)$은 고전적인 행렬군의 리 대수의 (4)이고, $\operatorname{SU}(n)$은 연결이다([[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]의 (3)). (4)의 (ii)와 (6)의 (ii), (5)의 (ii)와 (6)의 (ii)를 이으면 된다.

**8의 증명.** 연속 준동형의 합성은 연속 준동형이고, $\operatorname{Lie}(\Sigma \circ \varphi) = \operatorname{Lie}(\Sigma) \circ \operatorname{Lie}(\varphi)$이다(미분 항목의 (5)의 (i)). $\varphi$가 전사이면 $\Sigma(\varphi(B))$($B \in G_1$) 전체의 집합은 $\Sigma(A)$($A \in G$) 전체의 집합과 같으므로 (i)이 성립한다. 또 모든 $A \in G$에서 $P\Sigma(A) = \Sigma'(A)P$인 것은 모든 $B \in G_1$에서 $P\Sigma(\varphi(B)) = \Sigma'(\varphi(B))P$인 것과 같으므로 (ii)가 성립한다.
:::

## 예시와 반례

:::example[U(1)의 1차원 연속 표현]
정수 $k$마다 $1 \times 1$ 행렬 $(\zeta)$를 $1 \times 1$ 행렬 $(\zeta^k)$로 보내는 함수 $\Sigma : \operatorname{U}(1) \to GL_1(\mathbb{C})$는 $1$차원 연속 표현이다([[homomorphisms-from-the-circle|직선과 원에서 원으로의 연속 준동형]]의 (2)). $\operatorname{Lie}(\operatorname{U}(1))$의 원소는 실수 $y$에 대한 $1 \times 1$ 행렬 $(iy)$이고, $\exp(t(iy)) = (\exp(iyt))$의 $\Sigma$에서의 값은 $(\exp(ikyt))$이므로 $\operatorname{Lie}(\Sigma)(iy) = (iky)$입니다. $k$가 다르면 동형이 아닙니다. $1 \times 1$ 가역행렬 $P$는 모든 $1 \times 1$ 행렬과 교환하므로, 얽힘 행렬이면 모든 $\zeta$에서 $\zeta^k = \zeta^l$이어야 하고, 그러면 $k = l$입니다.
:::

:::example[$H$, $X$, $Y$를 𝔰𝔲(2)의 원소로 적기]
$n = 2$일 때 [[quaternion|사원수]] $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$는 $\mathbb{R}$ 위의 $\mathfrak{su}(2)$의 기저이고
$$
\begin{aligned}
H &= -i\,\mathbf{i}, \\
X &= \tfrac{1}{2}\mathbf{j} - \tfrac{1}{2}i\,\mathbf{k}, \\
Y &= -\tfrac{1}{2}\mathbf{j} - \tfrac{1}{2}i\,\mathbf{k}
\end{aligned}
$$
입니다. 그래서 $\mathfrak{su}(2)$의 표현 $\rho$에서 $\rho^{\mathbb{C}}(H) = -i\rho(\mathbf{i})$이고 $\rho^{\mathbb{C}}(X) = \frac{1}{2}\rho(\mathbf{j}) - \frac{1}{2}i\rho(\mathbf{k})$입니다. 표준 표현이면 $\rho(\mathbf{i}) = T_{\mathbf{i}}$이고 $\rho^{\mathbb{C}}(H) = T_H$가 됩니다.
:::

:::counterexample[군의 표현은 기약인데 리 대수의 표현은 기약이 아닌 유한군]
$G = \{\mathbf{1}, -\mathbf{1}, \mathbf{i}, -\mathbf{i}, \mathbf{j}, -\mathbf{j}, \mathbf{k}, -\mathbf{k}\}$는 유한한 부분군이므로 $\mathbb{C}$ 위의 닫힌 행렬군이고 [[dimension-of-a-matrix-group|이산]]이어서 $\operatorname{Lie}(G) = \{O\}$입니다. 그 표준 연속 표현은 $2$차원 기약입니다. $1$차원 불변 부분공간 $\operatorname{span}_{\mathbb{C}}(w)$가 있다면 $w$는 $\mathbf{i} = \operatorname{diag}(i, -i)$의 고유벡터이므로 $e_1$이나 $e_2$의 배수인데, $\mathbf{j}e_1 = -e_2$이고 $\mathbf{j}e_2 = e_1$이어서 불변이 아닙니다. 그러나 $\Sigma_*$의 값은 영사상 하나뿐이어서 $\mathbb{C}^2$의 모든 부분공간이 $\Sigma_*$-불변입니다. $G$는 연결이 아니고, (4)의 (ii)에서 연결이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[동형이 아니지만 리 대수의 표현은 같은 두 연속 표현]
성분이 $1$이나 $-1$인 $1 \times 1$ 실행렬 둘로 된 군 $G \subseteq GL_1(\mathbb{R})$의 $1$차원 자명한 연속 표현과 표준 연속 표현을 비교합시다. $\operatorname{Lie}(G) = \{O\}$이므로 두 표현의 $\Sigma_*$는 같습니다. 그러나 성분이 $-1$인 원소에서의 값의 성분이 $1$과 $-1$로 다르고 $1 \times 1$ 행렬은 서로 교환하므로, 가역인 얽힘 행렬은 없습니다. (5)의 (ii)에서도 연결이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[SO(2)의 표준 연속 표현은 기약인가?]
기약이 아닙니다. [[rotation-group|회전군]] $\operatorname{SO}(2)$의 원소는 $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$이고, 이 행렬을 $\iota$로 옮긴 것은 $w = (1, -i) \in \mathbb{C}^2$를 $(\cos\theta + i\sin\theta)w$로 보냅니다. 그래서 $\operatorname{span}_{\mathbb{C}}(w)$가 $1$차원 불변 부분공간입니다. $\mathbb{R}^2$에는 모든 회전에서 자기 자신으로 가는 직선이 없지만, 연속 표현의 불변 부분공간은 $\mathbb{C}^2$ 안에서 찾습니다.
:::

:::check[(8)의 (i)에서 전사라는 가정을 빼면 무엇이 깨지는가?]
$\Sigma$가 기약이어도 $\Sigma \circ \varphi$는 기약이 아닐 수 있습니다. $G_1 = \{I_2\}$이고 $\varphi : G_1 \to GL_2(\mathbb{C})$가 포함 함수이며 $\Sigma$가 $GL_2(\mathbb{C})$의 표준 연속 표현이면 $\Sigma \circ \varphi$는 $2$차원 자명한 연속 표현입니다. 이것은 (2)의 (ii)에 의해 기약이 아닙니다. $\Sigma$는 기약입니다. 영벡터가 아닌 벡터는 가역행렬로 어느 영벡터가 아닌 벡터로든 옮길 수 있기 때문입니다.
:::
