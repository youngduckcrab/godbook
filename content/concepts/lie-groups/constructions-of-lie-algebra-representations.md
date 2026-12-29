---
title: 리 대수의 표현의 몫, 직합, 쌍대
title_en: Quotients, Direct Sums and Duals of Lie Algebra Representations
aliases: [리 대수의 몫표현, 리 대수의 쌍대표현, 리 대수의 표현의 직합, 선형사상 공간 위의 리 대수의 표현, quotient representation of a Lie algebra, dual representation of a Lie algebra, contragredient representation]
kind: definition
field: lie-groups
msc: ["17B10"]
level: undergrad
summary: 리 대수의 표현에서 몫 표현, 직합, 쌍대 표현, 선형사상 공간 위의 표현을 만든다. 선형사상 공간의 불변 벡터가 얽힘 사상이라는 것과, 불변인 대칭 쌍선형 범함수가 딸림 표현에서 그 쌍대 표현으로의 얽힘 사상이라는 것을 보인다.
requires: [vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, matrices-and-linear-maps-over-a-field, invariant-subspace-over-a-field, bilinear-map-over-a-field, trace-of-linear-map-over-a-field, trace-on-subspace-and-quotient, dual-space, dual-map, submodule, module-homomorphism, quotient-module, direct-sum-of-modules, internal-direct-sum-of-submodules, dual-representation, hom-representation, lie-algebra, representation-of-a-lie-algebra, irreducible-representations-of-sl2, invariant-forms-and-the-killing-form]
sources:
  - ref: etingof-lie-groups
    loc: "11절 Representations of Lie groups and Lie algebras, 11.1 Representations, Definition 11.1, p.59, Exercise 11.4 뒤의 글, p.59–60, Definition 11.5 뒤의 글, p.60, 11.4 Representations of sl2, Exercise 11.19, p.65; 16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.3 The Killing form and the Cartan criteria, Corollary 16.20 의 증명, p.85"
    checked: original
    note: "출처 11.1절의 글이 몫 표현, 직합, 쌍대 표현, Hom(V, W) 위의 표현을 식으로 주고 불변 벡터의 공간을 정하며, Hom(V, W) 의 불변 벡터가 얽힘 사상이라고 적는다. 이 항목은 표현이라는 것과 (1)–(4)를 증명한다. 출처가 같은 자리에서 주는 텐서곱은 다루지 않는다. (5)는 Corollary 16.20 의 증명이 불변인 쌍선형 형식을 딸림 표현에서 그 쌍대로의 준동형으로 보는 것을 두 방향의 진술로 적은 것이다. 예시 '표준 모형 𝒱₁ 의 쌍대 표현' 은 sl₂ 의 기약 표현 V_n 이 그 쌍대와 동형임을 묻는 Exercise 11.19 의 n = 1 인 경우이다. 반례 '부분표현과 몫 표현이 같아도 표현은 다를 수 있다' 의 둘째 표현은 Definition 11.5 뒤의 글이 드는 ℂ 의 2차원 표현을 리 대수에서 적은 것이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 5 Basic Representation Theory, 5. Direct Sums of Representations and Complete Reducibility, Definition 5.12, p.79; Chapter 5 의 연습문제 14, p.98"
    checked: original
    note: "Definition 5.12 가 리 대수의 표현의 직합이다. 연습문제 14 가 쌍대 표현이 표현이라는 것, 쌍대의 쌍대가 처음 표현과 동형이라는 것, 쌍대가 기약인 것과 처음 표현이 기약인 것이 같다는 것을 묻는다((3))."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.4 Representations of Lie algebras, Exercise 1.4.4, p.22, Definition 1.4.6, p.23, Example 1.4.7, p.23–24, Proposition 1.4.9 의 증명, p.25"
    checked: original
    note: "출처 Exercise 1.4.4 가 쌍대 표현, Definition 1.4.6 이 몫 표현, Example 1.4.7 이 두 표현의 직합이고 식이 이 항목과 같다. Exercise 1.4.4 는 표현이라는 확인((3)의 (i)의 앞부분)을 묻는다. Proposition 1.4.9 의 증명은 몫 표현의 부분표현의 역상이 부분표현이라는 것((1)의 (ii))을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[lie-algebra|리 대수]]이고 $(V, \sigma)$와 $(W, \tau)$가 $L$의 [[representation-of-a-lie-algebra|표현]]이라 하자. $V$와 $W$는 $\mathbb{C}$ 위의 유한차원 벡터공간이다. $\sigma$-불변, 기약, 부분표현 $(U, \sigma_U)$, 자명한 표현, 얽힘 사상, 표현의 동형 $\cong$은 그 항목의 것이다. $L$의 차원에는 가정을 두지 않는다. $L(V, W)$와 $L(V, V)$는 [[matrices-and-linear-maps-over-a-field|선형사상의 공간]]이고, 글자 $L$ 하나로 쓴 리 대수와는 다른 것이다. 몫공간 $V/U$와 표준 준동형 $\pi_U$는 [[quotient-module|몫가군]], 유도하는 사상은 [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]], 직합과 포함 $\iota_i$, 사영 $\operatorname{pr}_i$는 [[direct-sum-of-modules|가군의 유한 직합]], 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], 쌍대공간 $V^\vee$와 이중 쌍대 사상 $\eta_V$는 [[dual-space|쌍대공간과 쌍대기저]], 쌍대사상 $T^\vee$는 [[dual-map|쌍대사상]]의 것이다.

**몫 표현.** $U$가 $V$의 $\sigma$-불변 부분공간일 때, $x \in L$에서의 값이 $\sigma(x)$가 $V/U$에 유도하는 사상인 함수를 $\sigma_{V/U} : L \to L(V/U, V/U)$로 쓴다. 곧 모든 $v \in V$에서
$$
\sigma_{V/U}(x)(v + U) = \sigma(x)v + U
$$
이다. $(V/U, \sigma_{V/U})$를 **몫 표현**(quotient representation)이라 한다.

**직합.** $k \ge 0$이고 $(V_1, \sigma_1), \dots, (V_k, \sigma_k)$가 $L$의 표현의 열일 때, $x \in L$에서의 값이 모든 $i$에서
$$
\Bigl(\bigoplus_{i=1}^{k} \sigma_i\Bigr)(x)(v)_i = \sigma_i(x)v_i
$$
인 사상인 함수를 $\bigoplus_{i=1}^{k} \sigma_i$로 쓴다. $\bigl(\bigoplus_{i=1}^{k} V_i, \bigoplus_{i=1}^{k} \sigma_i\bigr)$를 이 표현의 열의 **직합**(direct sum)이라 하고, $\bigoplus_{i=1}^{k} (V_i, \sigma_i)$로도 쓴다.

**쌍대 표현.** $x \in L$에서의 값이 $-\sigma(x)^\vee$인 함수를 $\sigma^\vee : L \to L(V^\vee, V^\vee)$로 쓴다. 곧 모든 $f \in V^\vee$, $v \in V$에서
$$
(\sigma^\vee(x)f)(v) = -f(\sigma(x)v)
$$
이다. $(V^\vee, \sigma^\vee)$를 **쌍대 표현**(dual representation)이라 한다.

**선형사상 공간 위의 표현.** $x \in L$에 대하여 $T \in L(V, W)$에서의 값이
$$
\begin{aligned}
&L(\sigma, \tau)(x)(T) \\
&\quad = \tau(x) \circ T - T \circ \sigma(x)
\end{aligned}
$$
인 함수를 $L(\sigma, \tau)(x)$로 쓴다. $(L(V, W), L(\sigma, \tau))$를 $(V, \sigma)$에서 $(W, \tau)$로의 **선형사상 공간 위의 표현**이라 한다.

**불변 벡터.** 모든 $x \in L$에서 $\sigma(x)v = 0_V$인 $v \in V$를 표현 $(V, \sigma)$의 **불변 벡터**(invariant vector)라 하고, 그 전체를 $V^L$로 쓴다.

네 가지가 모두 $L$의 표현이라는 것은 아래에서 보인다. 유한군의 [[dual-representation|쌍대 표현]], [[hom-representation|선형사상 공간 위의 표현]]과 이름은 같지만 식이 다르다. 군에서는 $\rho(g^{-1})$이 나오고 여기서는 $-\sigma(x)$가 나온다. 불변 벡터의 조건도 군에서는 $\rho(g)v = v$이고 여기서는 $\sigma(x)v = 0_V$이다.

1. (몫 표현) $U$가 $V$의 $\sigma$-불변 부분공간이라 하자.
   - (i) $(V/U, \sigma_{V/U})$는 $L$의 표현이고 차원은 $\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} U$이다. $\pi_U : V \to V/U$는 전사인 얽힘 사상이다.
   - (ii) $Q$가 $V/U$의 $\sigma_{V/U}$-불변 부분공간이면 $P = \{v \in V : v + U \in Q\}$는 $U$를 포함하는 $V$의 $\sigma$-불변 부분공간이고 $\dim_{\mathbb{C}} P = \dim_{\mathbb{C}} U + \dim_{\mathbb{C}} Q$이다. 거꾸로 $P$가 $U$를 포함하는 $V$의 $\sigma$-불변 부분공간이면 $\{v + U : v \in P\}$는 $V/U$의 $\sigma_{V/U}$-불변 부분공간이다.
   - (iii) $T : V \to W$가 $(V, \sigma)$에서 $(W, \tau)$로의 얽힘 사상이면 $V/\operatorname{Ker} T$의 몫 표현은 부분표현 $(\operatorname{Ran} T, \tau_{\operatorname{Ran} T})$와 표현으로서 동형이다. $V$가 $\sigma$-불변 부분공간 $U$, $U'$의 내부 직합이면 $(V/U, \sigma_{V/U}) \cong (U', \sigma_{U'})$이다.
2. (직합)
   - (i) 직합은 $L$의 표현이고 차원은 $\sum_{i=1}^{k} \dim_{\mathbb{C}} V_i$이다. 모든 $\iota_i$와 $\operatorname{pr}_i$는 얽힘 사상이다.
   - (ii) $V$가 $\sigma$-불변 부분공간의 열 $W_1, \dots, W_k$의 내부 직합이면 $(V, \sigma) \cong \bigoplus_{i=1}^{k} (W_i, \sigma_{W_i})$이다.
   - (iii) 모든 $i$에서 $(V_i, \sigma_i) \cong (W_i, \tau_i)$이면 $\bigoplus_{i=1}^{k} (V_i, \sigma_i) \cong \bigoplus_{i=1}^{k} (W_i, \tau_i)$이다.
3. (쌍대 표현)
   - (i) $(V^\vee, \sigma^\vee)$는 $L$의 표현이고 차원은 $\dim_{\mathbb{C}} V$이다. $\eta_V : V \to V^{\vee\vee}$는 $(V, \sigma)$에서 $(V^{\vee\vee}, \sigma^{\vee\vee})$로의 표현의 동형사상이다.
   - (ii) $(V^\vee, \sigma^\vee)$가 기약 표현인 것은 정확히 $(V, \sigma)$가 기약 표현일 때이다.
4. (선형사상 공간과 불변 벡터)
   - (i) $(L(V, W), L(\sigma, \tau))$는 $L$의 표현이고 차원은 $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$이다.
   - (ii) $V^L$은 $V$의 $\sigma$-불변 부분공간이다. $T \in L(V, W)$가 표현 $L(\sigma, \tau)$의 불변 벡터인 것은 정확히 $T$가 $(V, \sigma)$에서 $(W, \tau)$로의 얽힘 사상일 때이다.
   - (iii) $\tau$가 $W = \mathbb{C}$ 위의 자명한 표현이면 $L(V, \mathbb{C}) = V^\vee$이고 $L(\sigma, \tau) = \sigma^\vee$이다. 또 리 대수 $L(V, V)$의 딸림 표현 $\operatorname{ad}$에 대하여 $L(\sigma, \sigma)(x) = \operatorname{ad}(\sigma(x))$이다.
5. (불변 형식) $L$이 유한차원이고 $b : L \times L \to \mathbb{C}$가 대칭인 [[bilinear-map-over-a-field|쌍선형 범함수]]라 하자. $x \in L$에서의 값이, $y$에서의 값이 $b(x, y)$인 범함수인 함수를 $\beta_b : L \to L^\vee$로 쓴다. $b$가 [[invariant-forms-and-the-killing-form|불변]]인 것은 정확히 선형사상 $\beta_b$가 딸림 표현 $(L, \operatorname{ad})$에서 그 쌍대 표현 $(L^\vee, \operatorname{ad}^\vee)$로의 얽힘 사상일 때이다. $b$가 비퇴화인 것은 정확히 $\beta_b$가 동형사상일 때이다.
:::

:::english
Let $L$ be a [[lie-algebra|Lie algebra]] over $\mathbb{C}$ and let $(V, \sigma)$ and $(W, \tau)$ be representations of $L$; $V$ and $W$ are finite-dimensional vector spaces over $\mathbb{C}$. No assumption is made on the dimension of $L$. The spaces of linear maps $L(V, W)$ and $L(V, V)$ are not to be confused with the Lie algebra denoted by the single letter $L$. Quotient spaces $V/U$ with canonical map $\pi_U$, induced maps, direct sums with inclusions $\iota_i$ and projections $\operatorname{pr}_i$, internal direct sums, the dual space $V^\vee$, the double dual map $\eta_V$ and the dual map $T^\vee$ are as defined earlier.

**Quotient representation.** For a $\sigma$-invariant subspace $U$ of $V$, let $\sigma_{V/U} : L \to L(V/U, V/U)$ be the function whose value at $x \in L$ is the map induced by $\sigma(x)$ on $V/U$; that is, for every $v \in V$,
$$
\sigma_{V/U}(x)(v + U) = \sigma(x)v + U.
$$
$(V/U, \sigma_{V/U})$ is called the **quotient representation**.

**Direct sum.** For $k \ge 0$ and a sequence of representations $(V_1, \sigma_1), \dots, (V_k, \sigma_k)$ of $L$, let $\bigoplus_{i=1}^{k} \sigma_i$ be the function whose value at $x \in L$ is the map satisfying, for every $i$,
$$
\Bigl(\bigoplus_{i=1}^{k} \sigma_i\Bigr)(x)(v)_i = \sigma_i(x)v_i.
$$
$\bigl(\bigoplus_{i=1}^{k} V_i, \bigoplus_{i=1}^{k} \sigma_i\bigr)$ is called the **direct sum** of the sequence and is also written $\bigoplus_{i=1}^{k} (V_i, \sigma_i)$.

**Dual representation.** Let $\sigma^\vee : L \to L(V^\vee, V^\vee)$ be the function whose value at $x \in L$ is $-\sigma(x)^\vee$; that is, for all $f \in V^\vee$, $v \in V$,
$$
(\sigma^\vee(x)f)(v) = -f(\sigma(x)v).
$$
$(V^\vee, \sigma^\vee)$ is called the **dual representation**.

**Representation on a space of linear maps.** For $x \in L$, let $L(\sigma, \tau)(x)$ be the function whose value at $T \in L(V, W)$ is
$$
\begin{aligned}
&L(\sigma, \tau)(x)(T) \\
&\quad = \tau(x) \circ T - T \circ \sigma(x).
\end{aligned}
$$
$(L(V, W), L(\sigma, \tau))$ is called the **representation on the space of linear maps** from $(V, \sigma)$ to $(W, \tau)$.

**Invariant vectors.** A vector $v \in V$ with $\sigma(x)v = 0_V$ for every $x \in L$ is called an **invariant vector** of $(V, \sigma)$; the set of all of them is written $V^L$.

It is proved below that all four are representations of $L$. They share their names with the dual representation and the representation on a space of linear maps for a finite group, but the formulas differ: for groups $\rho(g^{-1})$ occurs, here $-\sigma(x)$. Likewise the condition for an invariant vector is $\rho(g)v = v$ for groups and $\sigma(x)v = 0_V$ here.

1. (Quotient representations) Let $U$ be a $\sigma$-invariant subspace of $V$.
   - (i) $(V/U, \sigma_{V/U})$ is a representation of $L$ of dimension $\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} U$. The map $\pi_U : V \to V/U$ is a surjective intertwining map.
   - (ii) If $Q$ is a $\sigma_{V/U}$-invariant subspace of $V/U$, then $P = \{v \in V : v + U \in Q\}$ is a $\sigma$-invariant subspace of $V$ containing $U$, and $\dim_{\mathbb{C}} P = \dim_{\mathbb{C}} U + \dim_{\mathbb{C}} Q$. Conversely, if $P$ is a $\sigma$-invariant subspace of $V$ containing $U$, then $\{v + U : v \in P\}$ is a $\sigma_{V/U}$-invariant subspace of $V/U$.
   - (iii) If $T : V \to W$ is an intertwining map from $(V, \sigma)$ to $(W, \tau)$, then the quotient representation on $V/\operatorname{Ker} T$ is isomorphic to the subrepresentation $(\operatorname{Ran} T, \tau_{\operatorname{Ran} T})$. If $V$ is the internal direct sum of $\sigma$-invariant subspaces $U$, $U'$, then $(V/U, \sigma_{V/U}) \cong (U', \sigma_{U'})$.
2. (Direct sums)
   - (i) The direct sum is a representation of $L$ of dimension $\sum_{i=1}^{k} \dim_{\mathbb{C}} V_i$. All $\iota_i$ and $\operatorname{pr}_i$ are intertwining maps.
   - (ii) If $V$ is the internal direct sum of a sequence of $\sigma$-invariant subspaces $W_1, \dots, W_k$, then $(V, \sigma) \cong \bigoplus_{i=1}^{k} (W_i, \sigma_{W_i})$.
   - (iii) If $(V_i, \sigma_i) \cong (W_i, \tau_i)$ for every $i$, then $\bigoplus_{i=1}^{k} (V_i, \sigma_i) \cong \bigoplus_{i=1}^{k} (W_i, \tau_i)$.
3. (Dual representations)
   - (i) $(V^\vee, \sigma^\vee)$ is a representation of $L$ of dimension $\dim_{\mathbb{C}} V$. The map $\eta_V : V \to V^{\vee\vee}$ is an isomorphism of representations from $(V, \sigma)$ to $(V^{\vee\vee}, \sigma^{\vee\vee})$.
   - (ii) $(V^\vee, \sigma^\vee)$ is irreducible exactly when $(V, \sigma)$ is irreducible.
4. (Spaces of linear maps and invariant vectors)
   - (i) $(L(V, W), L(\sigma, \tau))$ is a representation of $L$ of dimension $\dim_{\mathbb{C}} V \cdot \dim_{\mathbb{C}} W$.
   - (ii) $V^L$ is a $\sigma$-invariant subspace of $V$. A map $T \in L(V, W)$ is an invariant vector of the representation $L(\sigma, \tau)$ exactly when $T$ is an intertwining map from $(V, \sigma)$ to $(W, \tau)$.
   - (iii) If $\tau$ is the trivial representation on $W = \mathbb{C}$, then $L(V, \mathbb{C}) = V^\vee$ and $L(\sigma, \tau) = \sigma^\vee$. Moreover $L(\sigma, \sigma)(x) = \operatorname{ad}(\sigma(x))$, where $\operatorname{ad}$ is the adjoint representation of the Lie algebra $L(V, V)$.
5. (Invariant forms) Let $L$ be finite-dimensional and let $b : L \times L \to \mathbb{C}$ be a symmetric bilinear functional. Let $\beta_b : L \to L^\vee$ be the function whose value at $x \in L$ is the functional with value $b(x, y)$ at $y$. Then $b$ is invariant exactly when the linear map $\beta_b$ is an intertwining map from the adjoint representation $(L, \operatorname{ad})$ to its dual representation $(L^\vee, \operatorname{ad}^\vee)$. The form $b$ is nondegenerate exactly when $\beta_b$ is an isomorphism.
:::

## 직관

표현이 하나 있으면 거기서 새 표현을 만드는 일정한 방법들이 있습니다. 벡터공간에서 몫, 직합, 쌍대, 선형사상의 공간을 만들 수 있는데, 그때마다 $L$의 작용도 따라옵니다. 이 항목은 따라오는 작용의 식을 적고, 정말로 괄호를 지키는지 확인합니다.

식의 모양은 외우기보다 이해하는 편이 낫습니다. 선형사상 $T : V \to W$, 벡터 $v$, 그 값 $Tv$를 한꺼번에 놓고 보면 (4)의 식은
$$
\tau(x)(Tv) = (x \cdot T)v + T(\sigma(x)v)
$$
입니다. 여기서 $x \cdot T$는 $L(\sigma, \tau)(x)(T)$를 줄여 쓴 것입니다. $T$와 $v$의 "곱" $Tv$에 $x$를 작용시키면 $T$에 작용한 것과 $v$에 작용한 것을 더한 것이 된다는 말이고, 곱의 미분법과 같은 꼴입니다. 쌍대 표현의 음의 부호도 여기서 나옵니다. $f(v)$는 수이고 수에는 $L$이 $0$으로 작용하므로 $0 = (x \cdot f)(v) + f(\sigma(x)v)$여야 합니다.

군의 표현과 견주면 이렇습니다. 군의 원소는 움직임이고 리 대수의 원소는 움직임의 속도입니다. 움직이지 않는다는 조건이 군에서는 $\rho(g)v = v$이지만, 속도로는 $\sigma(x)v = 0_V$입니다. 되돌리는 움직임 $g^{-1}$에 해당하는 속도는 $-x$입니다.

(4)의 (ii)는 짧지만 이 단원에서 가장 요긴한 문장입니다. 얽힘 사상을 찾는 문제를 어떤 표현의 불변 벡터를 찾는 문제로 바꿉니다. 원하는 성질을 가진 사상을 직접 만들지 않아도, 그 사상이 사는 공간을 표현으로 보고 그 표현을 분석하면 됩니다.

## 성질의 증명

:::proof
"표현의 (n)"은 [[representation-of-a-lie-algebra|리 대수의 표현]], "내부의 (n)"은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]], "직합의 (n)"은 [[direct-sum-of-modules|가군의 유한 직합]]의 (n)이다. 체 위의 벡터공간의 부분가군은 부분공간이고([[submodule|부분가군]]의 (7)) 준동형은 선형사상이다([[module-homomorphism|가군 준동형]]의 (6)). 괄호 $[S, T] = S \circ T - T \circ S$는 선형사상의 것이다.

**1의 증명.** (i) $\sigma(x)$가 $V/U$에 유도하는 사상은 하나뿐인 선형사상이다([[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 (2)). $\sigma_{V/U}(x)$의 식은 $\sigma(x)$에 관하여 덧셈과 스칼라배를 지키므로 $\sigma_{V/U}$는 선형이다. $\sigma_{V/U}(x)(\sigma_{V/U}(y)(v + U)) = \sigma(x)\sigma(y)v + U$이므로
$$
\begin{aligned}
&[\sigma_{V/U}(x), \sigma_{V/U}(y)](v + U) \\
&\quad = [\sigma(x), \sigma(y)]v + U \\
&\quad = \sigma([x, y])v + U
\end{aligned}
$$
이고 $\sigma_{V/U}$는 표현이다. $\pi_U$는 전사 선형사상이고 핵이 $U$이므로(몫가군의 (3)) 차원은 [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에서 나온다. $\pi_U(\sigma(x)v) = \sigma(x)v + U = \sigma_{V/U}(x)\pi_U(v)$이므로 $\pi_U$는 얽힘 사상이다.

(ii) $P$는 부분공간이고, $u \in U$이면 $u + U$는 $V/U$의 영벡터여서 $Q$에 속하므로 $U \subseteq P$이다. $v \in P$이면 $\sigma(x)v + U = \sigma_{V/U}(x)(v + U) \in Q$이므로 $\sigma(x)v \in P$이다. $\pi_U$를 $P$로 제한한 것은 $Q$ 위로의 전사이고 핵이 $U$이므로 차원 정리에 의해 $\dim_{\mathbb{C}} P = \dim_{\mathbb{C}} U + \dim_{\mathbb{C}} Q$이다. 거꾸로 $P$가 불변이면 $v \in P$에서 $\sigma_{V/U}(x)(v + U) = \sigma(x)v + U$이고 $\sigma(x)v \in P$이다.

(iii) $K = \operatorname{Ker} T$와 $\operatorname{Ran} T$는 불변이다(표현의 (4)의 (i)). $v + K = v' + K$이면 $T(v - v') = 0_W$이므로, $v + K$를 $Tv$로 보내는 함수 $\bar{T} : V/K \to \operatorname{Ran} T$가 있고 전사 선형사상이다. $Tv = 0_W$이면 $v + K = K$이므로 단사이다. $\bar{T}(\sigma(x)v + K) = T\sigma(x)v = \tau(x)Tv$이므로 얽힘 사상이다. $V$가 $U$, $U'$의 내부 직합이면 각 $u' \in U'$을 $u' + U$로 보내는 함수는 동형사상이고(내부의 (5)), $\pi_U$를 불변 부분공간 $U'$으로 제한한 것이므로 얽힘 사상이다.

**2의 증명.** (i) $k = 0$이면 직합은 $\{0\}$이고 그 위의 하나뿐인 함수는 표현이다. 일반적으로 $\bigl(\bigoplus_i \sigma_i\bigr)(x)$는 성분마다의 선형사상을 모은 선형사상이다(직합의 (6)). 표현의 조건은 등식이고, $i$번째 성분을 보면 $\sigma_i$에 대한 같은 등식이다. $\iota_i(\sigma_i(x)w)$의 $i$번째 성분은 $\sigma_i(x)w$이고 다른 성분은 영벡터이며, 이것은 $\iota_i(w)$에 $x$를 작용시킨 것과 같다. $\operatorname{pr}_i$가 얽힘 사상이라는 것은 정의의 식이다. 직합은 $\operatorname{Ran} \iota_1, \dots, \operatorname{Ran} \iota_k$의 내부 직합이고(내부의 (6)) $\iota_i$는 단사이므로 차원은 $\sum_i \dim_{\mathbb{C}} V_i$이다([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (5)의 (ii)를 영사상에 쓴다). (ii) 합 준동형 $s$, $s(y) = \sum_{i=1}^{k} y_i$는 동형사상이고(내부의 (2)의 (iii)), $s$가 $\sigma(x)$와 어울리는 것은 $\sigma(x)\sum_i y_i = \sum_i \sigma(x)y_i$이다. (iii) 표현의 동형사상 $R_i : V_i \to W_i$를 성분마다 적용한 함수는 동형사상이고(직합의 (6)) 성분마다 얽힘의 등식이 성립한다.

**3의 증명.** (i) $T$에 $T^\vee$를 대응시키는 것은 선형이므로([[dual-map|쌍대사상]]의 (1)) $\sigma^\vee$는 선형이다. 쌍대사상의 (2)에 의해 $(S \circ T)^\vee = T^\vee \circ S^\vee$이므로
$$
\begin{aligned}
[\sigma^\vee(x), \sigma^\vee(y)]
&= \sigma(x)^\vee \circ \sigma(y)^\vee \\
&\quad - \sigma(y)^\vee \circ \sigma(x)^\vee \\
&= (\sigma(y) \circ \sigma(x))^\vee \\
&\quad - (\sigma(x) \circ \sigma(y))^\vee \\
&= -[\sigma(x), \sigma(y)]^\vee \\
&= -\sigma([x, y])^\vee
\end{aligned}
$$
이고, 이것은 $\sigma^\vee([x, y])$이다. 차원은 [[dual-space|쌍대공간과 쌍대기저]]의 (3)이다. $\sigma^{\vee\vee}(x) = -(-\sigma(x)^\vee)^\vee = \sigma(x)^{\vee\vee}$이므로 쌍대사상의 (6)에 의해 $\sigma^{\vee\vee}(x) \circ \eta_V = \eta_V \circ \sigma(x)$이고, $\eta_V$는 동형사상이다(쌍대공간과 쌍대기저의 (5)의 (ii)).

(ii) $V \ne \{0_V\}$인 것과 $V^\vee \ne \{o\}$인 것은 차원이 같으므로 같은 말이다. $V$에 $\{0_V\}$도 $V$도 아닌 $\sigma$-불변 부분공간 $U$가 있다고 하자. $U^0 = \{f \in V^\vee : \text{모든 } u \in U\text{에서 } f(u) = 0\}$이라 하면 $U^0$은 부분공간이고, $f \in U^0$이면 $(\sigma^\vee(x)f)(u) = -f(\sigma(x)u) = 0$이므로 $\sigma^\vee$-불변이다. $U \ne V$이므로 $V/U$에는 영벡터가 아닌 원소가 있고, 그 원소에서 값이 $1$인 $g \in (V/U)^\vee$가 있다(쌍대공간과 쌍대기저의 (4)). $g \circ \pi_U$는 $U^0$의 $o$가 아닌 원소이다. $u \in U$, $u \ne 0_V$를 잡으면 $f(u) = 1$인 $f \in V^\vee$가 있고 $f \notin U^0$이다. 따라서 $U^0$은 $\{o\}$도 $V^\vee$도 아니다. 그러므로 $(V^\vee, \sigma^\vee)$가 기약이면 $(V, \sigma)$도 기약이다. 이것을 $(V^\vee, \sigma^\vee)$에 쓰면, $(V^{\vee\vee}, \sigma^{\vee\vee})$가 기약일 때 $(V^\vee, \sigma^\vee)$가 기약이다. $(V, \sigma)$가 기약이면 (i)과 표현의 (5)의 (iii)에 의해 $(V^{\vee\vee}, \sigma^{\vee\vee})$가 기약이므로 거꾸로도 성립한다.

**4의 증명.** (i) $L(\sigma, \tau)(x)(T)$는 $x$에 관하여도 $T$에 관하여도 선형이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)). $x \cdot T = \tau(x) \circ T - T \circ \sigma(x)$로 쓰면
$$
\begin{aligned}
&x \cdot (y \cdot T) \\
&\quad = \tau(x)\tau(y)T - \tau(x)T\sigma(y) \\
&\qquad - \tau(y)T\sigma(x) \\
&\qquad + T\sigma(y)\sigma(x)
\end{aligned}
$$
이다(합성 기호를 뺐다). $x$와 $y$를 바꾼 식을 빼면 가운데 두 항의 합이 지워지고
$$
\begin{aligned}
&x \cdot (y \cdot T) - y \cdot (x \cdot T) \\
&\quad = [\tau(x), \tau(y)]T - T[\sigma(x), \sigma(y)] \\
&\quad = [x, y] \cdot T
\end{aligned}
$$
가 남는다. 차원은 쌍대공간과 쌍대기저의 (1)이다. (ii) $V^L$은 모든 $\operatorname{Ker} \sigma(x)$에 속하는 벡터 전체이므로 부분공간이고, $v \in V^L$이면 $\sigma(x)v = 0_V \in V^L$이므로 불변이다. $x \cdot T = o$라는 것은 $\tau(x) \circ T = T \circ \sigma(x)$라는 것이다. (iii) $\tau(x) = o$이면 $x \cdot f = -f \circ \sigma(x) = -\sigma(x)^\vee(f)$이다. 뒤의 문장은 $\sigma(x) \circ T - T \circ \sigma(x) = [\sigma(x), T]$이다.

**5의 증명.** $\beta_b$는 $b$가 쌍선형이므로 $L^\vee$에 값을 갖는 선형사상이다. $x, y, z \in L$에서
$$
\begin{aligned}
\beta_b(\operatorname{ad}(z)x)(y) &= b([z, x], y) \\
&= -b([x, z], y), \\
(\operatorname{ad}^\vee(z)\beta_b(x))(y) &= -\beta_b(x)([z, y]) \\
&= -b(x, [z, y])
\end{aligned}
$$
이다. $\beta_b$가 얽힘 사상이라는 것은 모든 $x, y, z$에서 두 값이 같다는 것이고, 이것은 모든 $x, y, z$에서 $b([x, z], y) = b(x, [z, y])$라는 것, 곧 $b$가 불변이라는 것이다. $\operatorname{Ker} \beta_b$는 모든 $y$에서 $b(x, y) = 0$인 $x$ 전체이므로 $L$ 자신의 직교여공간이고, 비퇴화는 이것이 $\{0_L\}$이라는 것이다. $\dim_{\mathbb{C}} L^\vee = \dim_{\mathbb{C}} L$이므로 $\beta_b$가 단사인 것과 동형사상인 것은 같다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)).
:::

## 예시와 반례

:::example[표준 모형 𝒱₁ 의 쌍대 표현]
$\mathcal{V}_1$은 $\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^2$ 위의 표준 표현입니다([[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (6)의 (ii)). 표준기저의 쌍대기저로 쓰면 쌍대 표현에서 $A$의 행렬은 $-A^T$입니다. $R = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이라 하면 대각합이 $0$인 모든 $2 \times 2$ 행렬 $A$에서 $RA = -A^T R$이므로, $R$가 정하는 사상은 $\mathcal{V}_1$에서 그 쌍대 표현으로의 동형사상입니다. $A = \begin{pmatrix} p & q \\ r & -p \end{pmatrix}$이면 양쪽이 모두 $\begin{pmatrix} r & -p \\ -p & -q \end{pmatrix}$입니다.
:::

:::example[2×2 행렬 전체를 선형사상 공간의 표현으로 보기]
$\sigma$가 $\mathfrak{sl}_2(\mathbb{C})$의 $\mathbb{C}^2$ 위의 표준 표현일 때 $L(\sigma, \sigma)(A)$는 $T_B$를 $T_{[A, B]}$로 보냅니다. 불변 벡터는 모든 $A \in \mathfrak{sl}_2(\mathbb{C})$와 교환하는 사상입니다. $B$가 $H$와 교환하면 대각행렬이고, $X$와도 교환하면 두 대각성분이 같으므로 불변 벡터의 공간은 $\operatorname{span}_{\mathbb{C}}(i_{\mathbb{C}^2})$입니다. 대각합이 $0$인 행렬이 정하는 사상 전체도 $3$차원 불변 부분공간이고, $4$차원 표현은 이 둘의 내부 직합입니다.
:::

:::counterexample[음의 부호를 빼면 표현이 아닐 수 있다]
$x$를 $\sigma(x)^\vee$로 보내는 함수는 $\sigma(L)$의 원소가 서로 교환하지 않으면 표현이 아닙니다. 위 증명의 계산에서 $[\sigma(x)^\vee, \sigma(y)^\vee] = -\sigma([x, y])^\vee$이므로, 이것이 $\sigma([x, y])^\vee$와 같으려면 $\sigma([x, y]) = o$여야 하기 때문입니다. $\mathfrak{sl}_2(\mathbb{C})$의 표준 표현에서는 $[X, Y] = H$이고 $T_H \ne o$입니다. 자명한 표현처럼 모든 $\sigma([x, y])$가 $o$인 표현에서는 부호가 없어도 표현입니다.
:::

:::counterexample[부분표현과 몫 표현이 같아도 표현은 다를 수 있다]
가환 리 대수 $L = \mathbb{C}$의 $\mathbb{C}^2$ 위의 두 표현을 $\sigma(x) = o$와 $\sigma'(x) = xT_N$, $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$으로 정합시다. 두 표현에서 모두 $U = \operatorname{span}_{\mathbb{C}}(e_1)$은 불변이고, $U$의 부분표현과 $\mathbb{C}^2/U$의 몫 표현은 $1$차원 자명한 표현입니다. 그러나 $\sigma' \ne o$이므로 둘은 동형이 아닙니다. 표현의 동형사상 $R$가 있으면 $\sigma'(x) = R \circ \sigma(x) \circ R^{-1} = o$여야 하기 때문입니다.
:::

## 확인 질문

:::check[$V^L = V$인 표현은 어떤 표현인가?]
자명한 표현입니다. 모든 $x \in L$과 모든 $v \in V$에서 $\sigma(x)v = 0_V$라는 것은 모든 $\sigma(x)$가 영사상이라는 것이기 때문입니다. $V = \{0_V\}$이면 언제나 그렇습니다.
:::

:::check[$(V, \sigma)$가 기약이고 자명한 표현이 아니면 $V^L$은 무엇인가?]
$\{0_V\}$입니다. (4)의 (ii)에 의해 $V^L$은 불변 부분공간이므로 $\{0_V\}$이거나 $V$인데, $V^L = V$이면 자명한 표현이 됩니다.
:::
