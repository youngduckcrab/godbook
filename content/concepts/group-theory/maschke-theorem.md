---
title: 마슈케 정리
title_en: Maschke's Theorem
aliases: [마슈케의 정리, 불변 여공간의 존재, G-불변 여공간, 얽힘 사상인 사영, Maschke's theorem, invariant complement, G-invariant complement]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현 V 의 G-불변 부분공간 W 에는 G-불변인 여공간 W′ 가 있다. 곧 V 는 W, W′ 의 내부 직합이고 표현으로서 두 부분표현의 직합과 동형이다. 증명은 아무 여공간을 따라 W 로 가는 사영을 군에 대해 평균해 얽힘 사상인 사영으로 만들고 그 핵을 W′ 로 잡는다. G-불변인 두 부분공간으로 나뉘는 것과 얽힘 사상이면서 멱등인 사상이 있는 것은 같은 말이다. W′ 는 하나로 정해지지 않는다.
requires: [group, complex-field, vector-space-over-a-field, modules-vector-spaces-and-abelian-groups, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, internal-direct-sum-of-submodules, sum-over-a-finite-set-in-an-abelian-group, trace-of-linear-map-over-a-field, representation-of-a-group, representation-examples, permutation-representation, subrepresentation, intertwining-map, direct-sum-of-representations, permutation-representation-splits, averaging-over-a-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.16 (p.14); 3장 Maschke's Theorem, Theorem 3.3 (p.18), Definition 3.5, Lemma 3.6 (p.18), Theorem 3.3 의 증명 (p.19), Exercise 3.9–3.11 (p.20); 6장 The Group Algebra k[G], Theorem 6.8 (p.30)"
    checked: original
    note: "출처 Theorem 3.3(p.18)은 체 k 의 표수가 |G| 를 나누지 않을 때 G-불변 부분공간 W 에 G-불변인 W′ 가 있어 V = W ⊕ W′ 라 진술하고, 표수가 |G| 를 나누면 정칙 표현에 불변 여공간이 없는 부분공간이 있다는 역도 적는다. 이 사이트의 표현은 ℂ 위의 것이라 표수 조건이 진술에 없고, 역은 싣지 않는다. 출처는 그 역의 증명을 \"we leave it to an interested reader\" 라며 남긴다. Definition 3.5 는 π² = π 인 사상을 projection 이라 하고, Lemma 3.6 은 projection 과 V = W ⊕ W′ 꼴의 분해가 대응한다는 것을 증명한다. (2)의 (i), (ii)가 그것을 얽힘 사상에 대해 진술한 것이다. 증명(p.19)은 여공간 W₀ 를 따라 W 로 가는 사영 π 를 잡아 π′ = (1/|G|) Σ ρ(t)⁻¹ π ρ(t) 가 W 로의 projection 이고 G 의 작용과 교환함을 보인 뒤 W′ = ker π′ 로 둔다. 이 항목의 증명이 같은 길이고, 평균의 계산은 averaging-over-a-group 의 (7)에 있다. 출처 증명의 마지막 줄 π′(ρ(g)(w′)) = ρ(g)(π′(w)) 의 w 는 w′ 이다. Exercise 3.9(p.20)는 여공간의 존재를 기저를 늘려 보이라고 하고, 이 항목의 증명이 그 길로 W₀ 를 만든다. Exercise 3.10 은 V = W ⊕ W′ 에서 π(w + w′) = w 가 핵 W′, 상 W 인 projection 이라고 쓴다. (2)의 (i)이 같은 사상이다. Exercise 3.11 의 (1)은 ℝ² 에서 원점을 지나는 직선 L 에 대하여 다른 직선은 모두 L 의 여공간임을 보이라고 하며 여공간이 하나가 아니라고 쓰고, (2)는 x축의 여공간으로 y축을 잡아 사영을 적은 뒤 직선 x = y 를 잡으면 어떤지 묻는다. 반례 '불변 여공간이 하나로 정해지지 않는 경우' 가 같은 두 직선을 ℂ² 위의 자명한 표현에서 쓴다. 2장 Example 2.16(p.14)은 순열 표현에서 ⟨(1, 1, …, 1)⟩ 과 좌표의 합이 0 인 부분이 S_n-불변이고 표현이 그 둘의 직합이라고 쓴다. 예시 'S₃의 순열 표현에서 합이 0인 부분의 불변 여공간' 은 n = 3 에서 합이 0 인 부분의 불변 여공간을 평균으로 구해 같은 ⟨(1, 1, 1)⟩ 을 얻는다. 6장 Theorem 6.8(p.30)은 같은 정리를 'The ring k[G] is semisimple if and only if char(k) ∤ |G|' 라고 가군의 말로 다시 적는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절 Maschke's Theorem, Theorem 3.1 과 그 증명 (p.33)"
    checked: original
    note: "출처 Theorem 3.1(p.33)은 군대수 k[G] 가 반단순이라는 꼴로 진술하고, 증명에서 \"it is sufficient to show that if V is a finite-dimensional representation of G and W ⊂ V is any subrepresentation, then there exists a subrepresentation W′ ⊂ V such that V = W ⊕ W′ as representations\" 라 쓴다. 이 항목의 (1)이 그 문장이다. 증명은 여공간 Ŵ 를 따라 W 로 가는 사영 P 를 평균한 P̄ 의 핵을 W′ 로 잡는다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Thm 8.1 합성 순서 오식 원문 대조, 경계 경우(V = {0}, 자명군) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$는 $G$의 [[representation-of-a-group|표현]]이다. $G$-불변 부분공간과 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 얽힘 사상과 $(V, \rho) \cong (W, \rho')$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 표현의 직합 $(W \oplus W', \rho_W \oplus \rho_{W'})$은 [[direct-sum-of-representations|표현의 직합]], 평균 $\operatorname{Av}$는 [[averaging-over-a-group|군에 대한 평균]]의 것이다. 내부 직합과 성분은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $\mathbb{C}$-가군으로 본 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이고, 부분공간의 합과 교집합은 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]], 핵 $\operatorname{Ker}$과 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다.

다음이 성립한다.

1. (불변 여공간) $W$가 $V$의 $G$-불변 부분공간이면, $V$가 $W$, $W'$의 내부 직합인 $G$-불변 부분공간 $W'$이 있다. 곧 $W + W' = V$이고 $W \cap W' = \{0_V\}$이다. 이때
   $$
   (V, \rho) \cong (W \oplus W', \rho_W \oplus \rho_{W'})
   $$
   이고 $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W'$이다.
2. (얽힘 사상인 사영)
   - (i) $V$가 $G$-불변 부분공간 $W$, $W'$의 내부 직합이면, 각 $v \in V$를 그 $W$-성분으로 보내는 사상 $P : V \to V$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고 $P \circ P = P$, $\operatorname{Ran} P = W$, $\operatorname{Ker} P = W'$이다.
   - (ii) 거꾸로 $P : V \to V$가 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고 $P \circ P = P$이면, $\operatorname{Ran} P$와 $\operatorname{Ker} P$는 $G$-불변 부분공간이고 $V$는 $\operatorname{Ran} P$, $\operatorname{Ker} P$의 내부 직합이다.
   - (iii) $W$가 $G$-불변 부분공간이면, $\operatorname{Ran} \pi \subseteq W$이고 모든 $w \in W$에서 $\pi w = w$인 $\pi \in L(V, V)$가 있다. 그런 $\pi$ 아무것이나에 대하여 $W' = \operatorname{Ker} \operatorname{Av}(\pi)$는 (1)의 조건을 만족한다. 여기서 $\operatorname{Av}(\pi)$는 $(V, \rho)$와 $(V, \rho)$에 대한 평균이다.
3. (작은 경우) (1)의 $W'$에 대하여, $W' = \{0_V\}$인 것은 정확히 $W = V$일 때이고, $W' = V$인 것은 정확히 $W = \{0_V\}$일 때이다. 특히 $W \ne V$이면 $W' \ne \{0_V\}$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ be a representation of $G$. $G$-invariant subspaces and subrepresentations $(W, \rho_W)$ are those of the entry on subrepresentations, intertwining maps and $(V, \rho) \cong (W, \rho')$ those of the entry on intertwining maps, direct sums of representations $(W \oplus W', \rho_W \oplus \rho_{W'})$ those of the entry on direct sums of representations, and the average $\operatorname{Av}$ that of the entry on averaging over a group. Internal direct sums and components are those of the entry on internal direct sums of submodules, viewing vector spaces over $\mathbb{C}$ as $\mathbb{C}$-modules; sums and intersections of subspaces, kernels $\operatorname{Ker}$ and ranges $\operatorname{Ran}$ are those of the corresponding entries.

The following hold.

1. (Invariant complement) If $W$ is a $G$-invariant subspace of $V$, then there is a $G$-invariant subspace $W'$ such that $V$ is the internal direct sum of $W$ and $W'$; that is, $W + W' = V$ and $W \cap W' = \{0_V\}$. Then
   $$
   (V, \rho) \cong (W \oplus W', \rho_W \oplus \rho_{W'})
   $$
   and $\dim_{\mathbb{C}} V = \dim_{\mathbb{C}} W + \dim_{\mathbb{C}} W'$.
2. (Intertwining projections)
   - (i) If $V$ is the internal direct sum of $G$-invariant subspaces $W$ and $W'$, then the map $P : V \to V$ sending each $v \in V$ to its $W$-component is an intertwining map from $(V, \rho)$ to $(V, \rho)$, and $P \circ P = P$, $\operatorname{Ran} P = W$, $\operatorname{Ker} P = W'$.
   - (ii) Conversely, if $P : V \to V$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$ with $P \circ P = P$, then $\operatorname{Ran} P$ and $\operatorname{Ker} P$ are $G$-invariant subspaces and $V$ is the internal direct sum of $\operatorname{Ran} P$ and $\operatorname{Ker} P$.
   - (iii) If $W$ is a $G$-invariant subspace, then there is $\pi \in L(V, V)$ with $\operatorname{Ran} \pi \subseteq W$ and $\pi w = w$ for all $w \in W$. For any such $\pi$, $W' = \operatorname{Ker} \operatorname{Av}(\pi)$ satisfies the conditions of (1), where $\operatorname{Av}(\pi)$ is the average with respect to $(V, \rho)$ and $(V, \rho)$.
3. (Small cases) For $W'$ as in (1), $W' = \{0_V\}$ exactly when $W = V$, and $W' = V$ exactly when $W = \{0_V\}$. In particular, if $W \ne V$ then $W' \ne \{0_V\}$.
:::

## 직관

선형대수에서는 부분공간 $W$에 늘 여공간이 있습니다. $W$의 기저를 전체의 기저로 늘리고, 새로 붙인 벡터들이 생성하는 공간을 잡으면 됩니다. 그런데 이렇게 잡은 여공간은 군의 작용을 받으면 다른 곳으로 움직일 수 있습니다. 마슈케 정리는 여공간을 잘 고르면 군의 작용으로도 움직이지 않게 할 수 있다고 말합니다.

여공간을 하나 정하는 것은 "$W$-성분만 남기는" 사영 $\pi$를 하나 정하는 것과 같습니다((2)). 그 사영을 군의 원소마다 비틀어 평균하면, 여전히 $W$ 위에서 항등이고 $W$로 들어가는 사영이면서 군의 작용과 순서를 바꿔도 되는 사영이 됩니다. 이런 사영의 핵은 군의 작용으로 움직이지 않으므로 그것이 원하는 여공간입니다. 평균을 내려면 $|G|$로 나누어야 하고, 복소수에서는 이것이 늘 됩니다.

$W$가 $\{0_V\}$나 $V$이면 여공간은 각각 $V$와 $\{0_V\}$이고 정리가 새로 말하는 것이 없습니다((3)). 원소가 하나뿐인 군이면 모든 부분공간이 $G$-불변이라 정리는 선형대수의 여공간의 존재와 같습니다.

## 증명

:::idea
$W$의 기저를 $V$의 기저로 늘려 선형대수의 여공간 $W_0$을 잡고, $W_0$을 따라 $W$로 가는 사영 $\pi$를 만듭니다. 그 평균 $\operatorname{Av}(\pi)$는 $W$로의 사영이면서 얽힘 사상이고, 멱등인 얽힘 사상의 핵과 상은 $G$-불변이며 공간을 둘로 나눕니다.
:::

:::hint
- 기저를 늘리는 것은 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)입니다.
- 평균이 다시 $W$로의 사영이라는 것은 [[averaging-over-a-group|군에 대한 평균]]의 (7)입니다.
- 멱등 사상이 공간을 핵과 상으로 나눈다는 것은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (6)의 (i)입니다.
:::

:::proof
**2의 증명.** (i) [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (2)에서 $s$를 $W \oplus W'$의 합 준동형이라 하면, $v$를 그 $W$-성분으로 보내는 함수는 $\operatorname{pr}_1 \circ s^{-1} : V \to W$이다. $P$는 이 함수 뒤에 $W$의 원소를 그대로 $V$의 원소로 보내는 함수를 합성한 것이다. [[direct-sum-of-representations|표현의 직합]]의 (3)의 (ii)에 의해 $\operatorname{pr}_1 \circ s^{-1}$은 $(V, \rho)$에서 $(W, \rho_W)$로의 얽힘 사상이고, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)의 (iii)과 (1)에 의해 $P$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다. $w \in W$이면 $w = w + 0_V$이고 내부 직합의 (2)의 (i)에서 이런 분해는 하나뿐이므로 $Pw = w$이다. $v \in V$이면 $Pv \in W$이므로 $P(Pv) = Pv$이고, $W$의 원소 $w$는 $w = Pw$이므로 $\operatorname{Ran} P = W$이다. $v = w + w'$($w \in W$, $w' \in W'$)이면 $Pv = w$이므로, $Pv = 0_V$인 것은 정확히 $v = w' \in W'$일 때이다. 곧 $\operatorname{Ker} P = W'$이다.

(ii) 얽힘 사상과 표현의 동형의 (2)에 의해 $\operatorname{Ker} P$와 $\operatorname{Ran} P$는 $G$-불변 부분공간이다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (6)의 (i)에 의해 $\operatorname{Ker} P + \operatorname{Ran} P = V$이고 $\operatorname{Ker} P \cap \operatorname{Ran} P = \{0_V\}$이므로, 내부 직합의 (3)에 의해 $V$는 $\operatorname{Ran} P$, $\operatorname{Ker} P$의 내부 직합이다.

(iii) $V$는 유한차원이고 $d = \dim_{\mathbb{C}} V$라 하자. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $W$는 유한차원이고, $r = \dim_{\mathbb{C}} W$라 하면 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 길이 $r$인 $W$의 기저 $u_1, \dots, u_r$이 있다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (5)에 의해 이 열은 $V$에서도 일차독립이고, 기저로 늘리기와 줄이기의 (2)에 의해 처음 $r$개가 $u_1, \dots, u_r$인 $V$의 기저 $u_1, \dots, u_r, x_1, \dots, x_{d-r}$이 있다. $W_0 = \operatorname{span}_{\mathbb{C}}(x_1, \dots, x_{d-r})$로 둔다.

[[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (3)에 의해 $W + W_0 = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r, x_1, \dots, x_{d-r}) = V$이다. $v \in W \cap W_0$이면 $v = \sum_{k=1}^{r} \alpha_k u_k = \sum_{j=1}^{d-r} \beta_j x_j$인 스칼라의 열이 있고, 빼면 $V$의 기저의 일차결합이 $0_V$이므로 생성과 일차독립의 (3)의 (iv)에 의해 모든 계수가 $0$이고 $v = 0_V$이다. 내부 직합의 (3)에 의해 $V$는 $W$, $W_0$의 내부 직합이다. $\pi$를 $v$를 그 $W$-성분으로 보내는 사상(뒤에 $W$에서 $V$로의 포함을 합성한 것)으로 두면, 내부 직합의 (2)에 의해 $\pi$는 $\mathbb{C}$-준동형, 곧 선형사상이고, (i)의 증명과 같이 $\operatorname{Ran} \pi \subseteq W$이며 모든 $w \in W$에서 $\pi w = w$이다.

이제 $\pi$가 그런 사상이면, 군에 대한 평균의 (7)을 $Y = W$에 써서 $\operatorname{Av}(\pi)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고 $\operatorname{Av}(\pi) \circ \operatorname{Av}(\pi) = \operatorname{Av}(\pi)$, $\operatorname{Ran} \operatorname{Av}(\pi) = W$이다. (ii)에 의해 $W' = \operatorname{Ker} \operatorname{Av}(\pi)$는 $G$-불변이고 $V$는 $W$, $W'$의 내부 직합이다.

**1의 증명.** (2)의 (iii)에 의해 $W'$이 있다. 내부 직합의 (3)에 의해 $W + W' = V$이고 $W \cap W' = \{0_V\}$이며, 표현의 직합의 (3)의 (iii)에 의해 $(V, \rho) \cong (W \oplus W', \rho_W \oplus \rho_{W'})$이다. 차원의 등식은 표현의 직합의 (3)의 (i)을 $k = 2$에 쓴 것이다.

**3의 증명.** (1)에 의해 $\dim_{\mathbb{C}} W' = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} W$이다. 체 위의 차원의 (6)에 의해 $W' = \{0_V\}$인 것은 정확히 $\dim_{\mathbb{C}} W' = 0$, 곧 $\dim_{\mathbb{C}} W = \dim_{\mathbb{C}} V$일 때이고, 기저로 늘리기와 줄이기의 (5)에 의해 이것은 정확히 $W = V$일 때이다($W = V$이면 차원이 같은 것은 당연하다). 같은 방법으로 $W' = V$인 것은 정확히 $\dim_{\mathbb{C}} W' = \dim_{\mathbb{C}} V$, 곧 $\dim_{\mathbb{C}} W = 0$일 때이고, 이것은 정확히 $W = \{0_V\}$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₂의 정칙 표현에서 불변이 아닌 여공간을 평균하기]
$G = \mathbb{Z}_2$의 정칙 표현을 [[averaging-over-a-group|군에 대한 평균]]의 예시 'ℤ₂의 정칙 표현에서 두 평균' 처럼 $\mathbb{C}^2$ 위에 적어 $\rho([1]) = S$, $S(a, b) = (b, a)$라 합시다. $W = \operatorname{span}_{\mathbb{C}}((1, 1))$은 $G$-불변입니다.

- 선형대수의 여공간으로 $W_0 = \operatorname{span}_{\mathbb{C}}((1, 0))$을 잡을 수 있습니다. $(a, b) = b(1, 1) + (a - b)(1, 0)$이므로 $W_0$을 따라 $W$로 가는 사영은 $\pi(a, b) = (b, b)$입니다. 그러나 $S(1, 0) = (0, 1) \notin W_0$이므로 $W_0$은 $G$-불변이 아닙니다.
- 평균은 $S^{-1} = S$이므로 $\operatorname{Av}(\pi) = \frac{1}{2}(\pi + S \circ \pi \circ S)$입니다. $S(\pi(S(a, b))) = S(\pi(b, a)) = S(a, a) = (a, a)$이므로
  $$
  \operatorname{Av}(\pi)(a, b) = \Bigl(\frac{a + b}{2}, \frac{a + b}{2}\Bigr)
  $$
  입니다. 그 핵 $W' = \operatorname{span}_{\mathbb{C}}((1, -1))$은 $S(1, -1) = -(1, -1)$이므로 $G$-불변이고, $\mathbb{C}^2$는 $W$, $W'$의 내부 직합입니다.

이 $W'$은 [[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (3)의 합이 $0$인 부분과 같습니다.
:::

:::example[S₃의 순열 표현에서 합이 0인 부분의 불변 여공간]
$G = S_3$이 $\{1, 2, 3\}$에 작용하는 순열 표현 $(\mathbb{C}^3, \rho)$에서 $\rho(\sigma)e_k = e_{\sigma(k)}$입니다([[permutation-representation|순열 표현과 정칙 표현]]의 (1), (6)). $\Sigma(v) = v_1 + v_2 + v_3$이라 하고, $G$-불변 부분공간 $W = \{v : \Sigma(v) = 0\}$을 생각합니다([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (2)).

- $\Sigma(e_1) = 1$이므로 $v = (v - \Sigma(v)e_1) + \Sigma(v)e_1$로 나누어, 여공간 $W_0 = \operatorname{span}_{\mathbb{C}}(e_1)$을 따라 $W$로 가는 사영은 $\pi v = v - \Sigma(v)e_1$입니다. $\rho((1\ 2))e_1 = e_2 \notin W_0$이므로 $W_0$은 $G$-불변이 아닙니다.
- $\Sigma(\rho(\sigma)v) = \Sigma(v)$이므로 $\rho(\sigma)\bigl(\pi(\rho(\sigma)^{-1}v)\bigr) = v - \Sigma(v)e_{\sigma(1)}$입니다. $\sigma$가 $S_3$의 여섯 원소를 돌 때 $\sigma(1)$은 $1$, $2$, $3$을 각각 두 번씩 지나므로
  $$
  \operatorname{Av}(\pi)v = v - \frac{\Sigma(v)}{3}(1, 1, 1)
  $$
  입니다.
- 그 핵은 $v = \frac{\Sigma(v)}{3}(1, 1, 1)$인 $v$ 전체, 곧 $\operatorname{span}_{\mathbb{C}}((1, 1, 1))$입니다. 이것은 상수 벡터의 직선이고 $G$-불변입니다.
:::

:::counterexample[불변 여공간이 하나로 정해지지 않는 경우]
$G$가 아무 유한군이고 $(\mathbb{C}^2, \rho)$가 자명한 표현이면([[representation-examples|표현의 예]]의 (1)) [[subrepresentation|부분표현]]의 (3)에 의해 $\mathbb{C}^2$의 모든 부분공간이 $G$-불변입니다. $W = \operatorname{span}_{\mathbb{C}}(e_1)$의 여공간으로 $\operatorname{span}_{\mathbb{C}}(e_2)$와 $\operatorname{span}_{\mathbb{C}}(e_1 + e_2)$가 모두 $G$-불변이고 $\mathbb{C}^2$를 $W$와 함께 내부 직합으로 나누지만, 두 직선은 서로 다릅니다($e_2$는 $e_1 + e_2$의 배수가 아닙니다). 그래서 이 경우 (1)의 $W'$은 $W$로 정해지지 않고, (2)의 (iii)에서 어느 $\pi$를 평균하느냐에 따라 달라질 수 있습니다.
:::

## 확인 질문

:::check[$G$가 자명군이면 마슈케 정리는 무엇을 말하는가?]
$\rho(e) = i_V$뿐이므로 $V$의 모든 부분공간이 $G$-불변이고, 모든 선형사상이 얽힘 사상입니다. 정리는 "모든 부분공간에 여공간이 있다"는 선형대수의 사실이 됩니다. 이때 $\operatorname{Av}(\pi) = \pi$이므로 $W' = \operatorname{Ker} \pi$는 처음에 잡은 여공간 그대로입니다.
:::

:::check[$(V, \rho)$가 $1$차원 표현이면 (1)의 $W'$은 무엇인가?]
$1$차원 공간의 부분공간은 차원이 $0$ 또는 $1$이므로 $W = \{0_V\}$이거나 $W = V$입니다. (3)에 의해 $W'$은 각각 $V$와 $\{0_V\}$입니다.
:::

:::check[(2)의 (ii)에서 $P$가 얽힘 사상이라는 가정을 빼면 무엇이 틀리는가?]
$V$가 $\operatorname{Ran} P$, $\operatorname{Ker} P$의 내부 직합이라는 것은 멱등이기만 하면 성립하지만, 두 부분공간이 $G$-불변이라는 것은 틀릴 수 있습니다. 예시 'ℤ₂의 정칙 표현에서 불변이 아닌 여공간을 평균하기' 의 $\pi$는 멱등이지만 그 핵 $\operatorname{span}_{\mathbb{C}}((1, 0))$은 $G$-불변이 아닙니다.
:::
