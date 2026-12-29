---
title: 리 대수의 표현의 슈어 보조정리
title_en: Schur's Lemma for Representations of Lie Algebras
aliases: [리 대수의 슈어 보조정리, 단순 리 대수의 불변 형식의 유일성, Schur's lemma for Lie algebras]
kind: theorem
field: lie-groups
msc: ["17B10"]
level: undergrad
summary: 복소 리 대수의 두 기약 표현 사이의 얽힘 사상은 영사상이거나 동형사상이고, 기약 표현에서 자신으로의 얽힘 사상은 스칼라배뿐이다. 따라서 기약 표현의 직합에 어떤 기약 표현이 몇 번 나오는지는 얽힘 사상의 공간의 차원이고, 단순 리 대수의 불변 형식은 킬링 형식의 상수배뿐이다.
requires: [vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, complex-matrices-have-eigenvalues, trace-of-linear-map-over-a-field, bilinear-map-over-a-field, direct-sum-of-modules, internal-direct-sum-of-submodules, schur-lemma, lie-algebra, representation-of-a-lie-algebra, simple-lie-algebra, irreducible-representations-of-sl2, invariant-forms-and-the-killing-form, semisimple-iff-killing-form-nondegenerate, constructions-of-lie-algebra-representations]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "11절 Representations of Lie groups and Lie algebras, 11.2 Schur's lemma, Lemma 11.9 와 그 증명, p.61, Corollary 11.10, p.61, Corollary 11.12, p.62; 16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.3 의 Corollary 16.20, p.85"
    checked: original
    note: "(1)의 (iii), (2), (3)이 Lemma 11.9 이고 증명도 같다. (4)는 두 완전 가약 표현 사이의 얽힘 사상의 공간을 행렬의 공간으로 적는 Corollary 11.12 에서 한쪽이 기약인 경우이다. (5)는 Corollary 16.20 이고, 불변 형식을 딸림 표현에서 그 쌍대로의 준동형으로 보는 증명도 같다. 출처는 불변인 쌍선형 형식에 대해 적고, 이 항목은 대칭인 것만 다룬다. 예시 '중심의 원소가 작용하는 방법' 은 Corollary 11.10 과 같은 내용이다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.4 Representations of Lie algebras, Example 1.4.11, p.25; Lemma 1.4.15 (Schur's Lemma), p.26, Proposition 1.4.16 과 그 증명, p.26–27"
    checked: original
    note: "Example 1.4.11 이 얽힘 사상의 핵과 상이 부분표현이라는 것이고, Lemma 1.4.15 가 기약 표현에 대한 슈어 보조정리이다. Proposition 1.4.16 의 증명의 앞부분이 가환인 리 대수의 기약 표현이 1차원이라는 것을 이 보조정리로 보인다. 예시 '중심의 원소가 작용하는 방법' 의 뒷부분과 같다."
  - ref: hall-groups-and-representations
    loc: "Chapter 5 Basic Representation Theory, 7. Schur's Lemma, Theorem 5.28, Corollary 5.29, Corollary 5.30, p.87"
    checked: original
    note: "출처 Theorem 5.28 의 1번이 (1)의 (iii), 2번이 (2), 3번이 (3)의 첫 문장이다. 군과 리 대수를 함께 진술하고 증명은 군에서만 적는다. Corollary 5.29 와 5.30 은 예시 '중심의 원소가 작용하는 방법' 과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[lie-algebra|리 대수]]이고 $(V, \sigma)$와 $(W, \tau)$가 $L$의 [[representation-of-a-lie-algebra|표현]]이라 하자. 기약, 얽힘 사상, 표현의 동형 $\cong$은 그 항목의 것이다. $L(V, W)$, 영사상 $o$, 항등사상 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. (1)–(4)에서는 $L$의 차원에 가정을 두지 않는다. $(V, \sigma)$에서 $(W, \tau)$로의 얽힘 사상 전체는 $L(V, W)$의 부분공간이다([[constructions-of-lie-algebra-representations|표현의 몫, 직합, 쌍대]]의 (4)의 (ii)).

1. (영사상이거나 동형사상) $T$가 $(V, \sigma)$에서 $(W, \tau)$로의 얽힘 사상이라 하자.
   - (i) $(V, \sigma)$가 기약이면 $T = o$이거나 $T$는 단사이다.
   - (ii) $(W, \tau)$가 기약이면 $T = o$이거나 $T$는 전사이다.
   - (iii) 둘 다 기약이면 $T = o$이거나 $T$는 표현의 동형사상이다. 따라서 $(V, \sigma) \not\cong (W, \tau)$이면 $T = o$이다.
2. (자신으로의 얽힘 사상) $(V, \sigma)$가 기약이고 $T \in L(V, V)$가 모든 $x \in L$에서 $T \circ \sigma(x) = \sigma(x) \circ T$이면 $T = \lambda i_V$인 $\lambda \in \mathbb{C}$가 정확히 하나 있다. 이때 $\lambda = \operatorname{tr} T / \dim_{\mathbb{C}} V$이다.
3. (동형인 두 기약 표현) $(V, \sigma)$와 $(W, \tau)$가 기약이고 $R : V \to W$가 표현의 동형사상이면, $(V, \sigma)$에서 $(W, \tau)$로의 얽힘 사상은 $cR$($c \in \mathbb{C}$)뿐이다. 따라서 기약인 두 표현 사이의 얽힘 사상의 공간은 두 표현이 동형이면 $1$차원이고 동형이 아니면 $0$차원이다.
4. (나오는 횟수) $k \ge 0$이고 $W$가 $\tau$-불변 부분공간의 열 $W_1, \dots, W_k$의 [[internal-direct-sum-of-submodules|내부 직합]]이며 모든 부분표현 $(W_i, \tau_{W_i})$가 기약이라 하자. $(V, \sigma)$가 기약이면 $(V, \sigma)$에서 $(W, \tau)$로의 얽힘 사상의 공간의 차원은 $(W_i, \tau_{W_i}) \cong (V, \sigma)$인 $i$의 개수이다.
5. (단순 리 대수의 불변 형식) $L$이 유한차원이고 [[simple-lie-algebra|단순]]하며 $b : L \times L \to \mathbb{C}$가 대칭인 [[bilinear-map-over-a-field|쌍선형 범함수]]이고 [[invariant-forms-and-the-killing-form|불변]]이면, $b = c\operatorname{Kil}_L$인 $c \in \mathbb{C}$가 정확히 하나 있다. $c \ne 0$이면 $b$는 비퇴화이다.
:::

:::english
Let $L$ be a [[lie-algebra|Lie algebra]] over $\mathbb{C}$ and let $(V, \sigma)$ and $(W, \tau)$ be representations of $L$. In (1)–(4) no assumption is made on the dimension of $L$. The intertwining maps from $(V, \sigma)$ to $(W, \tau)$ form a subspace of $L(V, W)$.

1. (Zero or an isomorphism) Let $T$ be an intertwining map from $(V, \sigma)$ to $(W, \tau)$.
   - (i) If $(V, \sigma)$ is irreducible, then $T = o$ or $T$ is injective.
   - (ii) If $(W, \tau)$ is irreducible, then $T = o$ or $T$ is surjective.
   - (iii) If both are irreducible, then $T = o$ or $T$ is an isomorphism of representations. Hence $T = o$ if $(V, \sigma) \not\cong (W, \tau)$.
2. (Intertwining maps to itself) If $(V, \sigma)$ is irreducible and $T \in L(V, V)$ satisfies $T \circ \sigma(x) = \sigma(x) \circ T$ for every $x \in L$, then there is exactly one $\lambda \in \mathbb{C}$ with $T = \lambda i_V$. It is $\lambda = \operatorname{tr} T / \dim_{\mathbb{C}} V$.
3. (Two isomorphic irreducible representations) If $(V, \sigma)$ and $(W, \tau)$ are irreducible and $R : V \to W$ is an isomorphism of representations, then the intertwining maps from $(V, \sigma)$ to $(W, \tau)$ are exactly the maps $cR$ ($c \in \mathbb{C}$). Hence the space of intertwining maps between two irreducible representations is $1$-dimensional if they are isomorphic and $0$-dimensional otherwise.
4. (Number of occurrences) Let $k \ge 0$, let $W$ be the internal direct sum of a sequence of $\tau$-invariant subspaces $W_1, \dots, W_k$, and suppose every subrepresentation $(W_i, \tau_{W_i})$ is irreducible. If $(V, \sigma)$ is irreducible, then the dimension of the space of intertwining maps from $(V, \sigma)$ to $(W, \tau)$ is the number of $i$ with $(W_i, \tau_{W_i}) \cong (V, \sigma)$.
5. (Invariant forms on a simple Lie algebra) If $L$ is finite-dimensional and simple and $b : L \times L \to \mathbb{C}$ is an invariant symmetric bilinear functional, then there is exactly one $c \in \mathbb{C}$ with $b = c\operatorname{Kil}_L$. If $c \ne 0$, then $b$ is nondegenerate.
:::

## 직관

기약 표현은 더 작은 표현으로 쪼갤 수 없는 조각입니다. 얽힘 사상의 핵과 상은 불변 부분공간이므로, 쪼갤 수 없는 조각에서 나가는 얽힘 사상은 조각을 통째로 없애거나 통째로 살립니다. 일부만 없애는 일은 있을 수 없습니다. 이것이 (1)입니다.

(2)에는 복소수가 필요합니다. 복소 벡터공간 위의 사상에는 고윳값 $\lambda$가 있고, $T - \lambda i_V$도 얽힘 사상인데 핵이 $\{0\}$이 아닙니다. 통째로 살리지 못했으니 통째로 없애야 하고, 그래서 $T = \lambda i_V$입니다.

이 보조정리는 [[schur-lemma|유한군의 슈어 보조정리]]와 문장도 증명도 닮았습니다. 다른 것은 "불변"의 뜻입니다. 군에서는 $\rho(g)$들이 보존하는 부분공간이고 여기서는 $\sigma(x)$들이 보존하는 부분공간입니다. 어느 쪽도 다른 쪽에서 따라 나오는 것은 아니어서 여기서 다시 증명합니다.

(5)는 놀라운 결론입니다. 단순 리 대수에서 불변 형식을 하나 찾았다면 그것은 킬링 형식의 상수배입니다. $\mathfrak{sl}_n(\mathbb{C})$에서 $\operatorname{tr}(AB)$라는 간단한 식과 $\operatorname{tr}(\operatorname{ad}(A) \circ \operatorname{ad}(B))$라는 복잡한 식이 상수배 차이인 까닭이 여기 있습니다.

## 증명

:::idea
(1)은 핵과 상이 불변이라는 것만 씁니다. (2)는 고윳값 하나를 빼서 (1)을 씁니다. (3)은 $R^{-1}$을 붙여 (2)로 옮기고, (4)는 성분마다 (3)을 씁니다. (5)는 불변 형식 $b$를 얽힘 사상 $\beta_b : L \to L^\vee$로 바꾸어 $\beta_{\operatorname{Kil}_L}^{-1} \circ \beta_b$에 (2)를 씁니다.
:::

:::hint
얽힘 사상 $T$의 핵은 $\sigma$-불변입니다. 기약 표현의 불변 부분공간은 둘뿐입니다.
:::

:::hint
(5)에서 $L$이 단순하다는 것은 딸림 표현이 기약이라는 것을 줍니다. 딸림 표현의 불변 부분공간은 아이디얼입니다.
:::

:::proof
"표현의 (n)"은 [[representation-of-a-lie-algebra|리 대수의 표현]]의 (n), "구성의 (n)"은 [[constructions-of-lie-algebra-representations|표현의 몫, 직합, 쌍대]]의 (n)이다.

**1의 증명.** 표현의 (4)의 (i)에 의해 $\operatorname{Ker} T$는 $\sigma$-불변이고 $\operatorname{Ran} T$는 $\tau$-불변이다. (i) $\operatorname{Ker} T$는 $\{0_V\}$이거나 $V$이다. 앞의 경우 $T$는 단사이고([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)), 뒤의 경우 $T = o$이다. (ii) $\operatorname{Ran} T$는 $\{0_W\}$이거나 $W$이다. 앞의 경우 $T = o$이고 뒤의 경우 $T$는 전사이다. (iii) (i)과 (ii)를 함께 쓰면 $T \ne o$일 때 $T$는 전단사이다.

**2의 증명.** $V \ne \{0_V\}$이므로 $T$는 고윳값 $\lambda$를 갖는다([[complex-matrices-have-eigenvalues|복소행렬의 고윳값]]의 (4)). $T - \lambda i_V$는 모든 $\sigma(x)$와 교환하므로 얽힘 사상이고, 고유벡터가 핵에 속하므로 단사가 아니다. (1)의 (i)에 의해 $T - \lambda i_V = o$이다. $\operatorname{tr}(\lambda i_V) = \lambda \dim_{\mathbb{C}} V$이므로([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)) $\lambda$는 진술의 값 하나뿐이다.

**3의 증명.** $cR$는 얽힘 사상이다. $T$가 $(V, \sigma)$에서 $(W, \tau)$로의 얽힘 사상이면 $R^{-1} \circ T$는 $(V, \sigma)$에서 자신으로의 얽힘 사상이므로(표현의 (4)의 (ii)) (2)에 의해 $R^{-1} \circ T = c\,i_V$이고 $T = cR$이다. $R \ne o$이므로 이 공간은 $1$차원이다. 동형이 아닌 경우는 (1)의 (iii)이다.

**4의 증명.** $w \in W$를 그 $W_i$-성분으로 보내는 사상을 $p_i : W \to W_i$라 하자. $w = \sum_i w_i$이면 $\tau(x)w = \sum_i \tau(x)w_i$이고 $\tau(x)w_i \in W_i$이므로 $p_i$는 얽힘 사상이다. $M$과 $M_i$를 각각 $(V, \sigma)$에서 $(W, \tau)$로, $(V, \sigma)$에서 $(W_i, \tau_{W_i})$로의 얽힘 사상의 공간이라 하자. $T \in M$을 $(p_1 \circ T, \dots, p_k \circ T)$로 보내는 함수 $M \to \bigoplus_{i=1}^{k} M_i$는 선형이다. $Tv = \sum_i p_i(Tv)$이므로 단사이고, $T_i \in M_i$가 주어지면 $v$를 $\sum_i T_i v$로 보내는 사상이 얽힘 사상이고 그 상이 $(T_1, \dots, T_k)$이므로 전사이다. 따라서 $\dim_{\mathbb{C}} M = \sum_{i=1}^{k} \dim_{\mathbb{C}} M_i$이고(구성의 (2)의 (i)을 자명한 표현에 쓴다), (3)에 의해 $\dim_{\mathbb{C}} M_i$는 $(W_i, \tau_{W_i}) \cong (V, \sigma)$이면 $1$이고 아니면 $0$이다. $k = 0$이면 양쪽이 모두 $0$이다.

**5의 증명.** 딸림 표현 $(L, \operatorname{ad})$의 불변 부분공간은 아이디얼이다(표현의 (2)의 (iv)). $L$은 단순하므로 $L \ne \{0_L\}$이고 아이디얼은 $\{0_L\}$과 $L$뿐이어서 $(L, \operatorname{ad})$는 기약이다. $\operatorname{Kil}_L$은 불변이고 비퇴화이므로([[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]의 (1)) 구성의 (5)에 의해 $\beta_{\operatorname{Kil}_L}$은 $(L, \operatorname{ad})$에서 $(L^\vee, \operatorname{ad}^\vee)$로의 표현의 동형사상이고, $\beta_b$는 얽힘 사상이다. $\beta_{\operatorname{Kil}_L}^{-1} \circ \beta_b$는 $(L, \operatorname{ad})$에서 자신으로의 얽힘 사상이므로 (2)에 의해 $c\,i_L$이고, $\beta_b = c\beta_{\operatorname{Kil}_L}$, 곧 $b = c\operatorname{Kil}_L$이다. $L \ne \{0_L\}$이고 $\operatorname{Kil}_L$이 비퇴화이므로 $\operatorname{Kil}_L$은 영이 아닌 값을 갖고, 따라서 $c$는 하나뿐이다. $c \ne 0$이면 $\beta_b = c\beta_{\operatorname{Kil}_L}$은 동형사상이므로 $b$는 비퇴화이다.
:::

## 예시와 반례

:::example[중심의 원소가 작용하는 방법]
$z$가 $L$의 중심에 속하고 $(V, \sigma)$가 기약이면 $\sigma(z)$는 모든 $\sigma(x)$와 교환하므로 (2)에 의해 스칼라배입니다. $L$이 가환이면 모든 $\sigma(x)$가 스칼라배이므로 모든 부분공간이 불변이고, 기약이려면 $\dim_{\mathbb{C}} V = 1$이어야 합니다. 곧 가환인 복소 리 대수의 기약 표현은 모두 $1$차원입니다.
:::

:::example[특수선형 리 대수의 대각합 형식]
$n \ge 2$이고 $\mathfrak{sl}_n(\mathbb{C})$가 단순하면, $(A, B)$에서의 값이 $\operatorname{tr}(AB)$인 불변 형식은 (5)에 의해 킬링 형식의 상수배입니다. 상수는 원소 하나로 정해집니다. $n = 2$이면 $\operatorname{tr}(HH) = 2$이고, $\operatorname{ad}(H)$의 고윳값은 $2, 0, -2$이므로 $\operatorname{Kil}(H, H) = 8$입니다. 따라서 $\operatorname{Kil}(A, B) = 4\operatorname{tr}(AB)$입니다.
:::

:::counterexample[기약이 아닌 표현의 얽힘 사상]
$\mathfrak{sl}_2(\mathbb{C})$의 자명한 표현 $\mathcal{V}_0$과 표준 표현 $\mathcal{V}_1$의 직합 $\mathcal{V}_0 \oplus \mathcal{V}_1$([[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]])에서, 첫째 성분만 남기는 사영은 자신으로의 얽힘 사상이지만 영사상도 단사도 아니고 스칼라배도 아닙니다. (1)의 (i)과 (2)에서 기약이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[단순하지 않은 리 대수의 불변 형식]
$L = \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$에서 $b((A, B), (A', B')) = \operatorname{tr}(AA')$은 불변인 대칭 형식입니다. $L$의 킬링 형식은 $4\operatorname{tr}(AA') + 4\operatorname{tr}(BB')$이므로 $b$는 그 상수배가 아닙니다. $b$는 $o$가 아니지만 $(O, B)$ 꼴의 원소와 모두 직교하므로 비퇴화도 아닙니다.
:::

## 확인 질문

:::check[$(V, \sigma)$가 기약이 아닌데도 자신으로의 얽힘 사상이 스칼라배뿐일 수 있는가?]
있습니다. $L$이 $H = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$과 $X = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이 생성하는 $2$차원 리 대수이고 $\sigma$가 $\mathbb{C}^2$ 위의 표준 표현이면 $\operatorname{span}_{\mathbb{C}}(e_1)$이 불변이므로 기약이 아닙니다. 그러나 $H$와 교환하는 행렬은 대각행렬이고, 그것이 $X$와도 교환하면 두 대각성분이 같습니다.
:::

:::check[$L$이 단순하고 유한차원일 때, 딸림 표현과 그 쌍대 표현은 동형인가?]
동형입니다. (5)의 증명에서 본 $\beta_{\operatorname{Kil}_L}$이 표현의 동형사상입니다.
:::
