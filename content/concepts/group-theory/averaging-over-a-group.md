---
title: 군에 대한 평균
title_en: Averaging over a Group
aliases: [평균 기법, 군의 원소에 대한 평균, 얽힘 사상으로 만드는 평균, 불변 벡터로의 사영, averaging trick, averaging operator, Reynolds operator, projection onto invariants]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 두 표현 사이의 아무 선형사상 T 에 대하여 Av(T) = (1/|G|) Σ ρ′(g) ∘ T ∘ ρ(g)⁻¹ 은 얽힘 사상이고, T 가 이미 얽힘 사상이면 Av(T) = T 이다. Av 는 선형이고 얽힘 사상과의 합성과 순서를 바꾸며, 대각합을 바꾸지 않는다. 특히 P = (1/|G|) Σ ρ(g) 는 불변 벡터의 공간 V^G 로의 얽힘 사상인 사영이고 그 대각합은 dim V^G 이다. G-불변 부분공간 위에서 항등인 사영을 평균하면 같은 부분공간으로의 얽힘 사상인 사영이 된다. |G| 로 나눌 수 있는 것은 ℂ 에서 |G|·1 ≠ 0 이기 때문이다.
requires: [group, finite-set, complex-field, field, splitting-fields-in-complex-numbers, vector-space-over-a-field, modules-vector-spaces-and-abelian-groups, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, internal-direct-sum-of-submodules, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, trace-of-linear-map-over-a-field, general-linear-group-of-a-vector-space, representation-of-a-group, representation-examples, roots-of-unity, permutation-representation, subrepresentation, intertwining-map, permutation-representation-splits]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "3장 Maschke's Theorem, Theorem 3.3 의 증명 (p.19); 8장 Matrix Elements, Theorem 8.1 의 증명 (p.42), Exercise 8.3 (p.42)"
    checked: original
    note: "출처는 평균을 정리로 따로 세우지 않고 증명 안에서 쓴다. Theorem 3.3 의 증명(p.19)은 이것을 'averaging technique' 이라 부르며 π′ = (1/|G|) Σ_{t∈G} ρ(t)⁻¹ π ρ(t) 로 두고, W 위에서 항등이고 상이 W 에 드는 사영 π 의 평균이 다시 그런 사영이며 G 의 작용과 교환한다는 것을 계산한다. 첨자 t 를 t⁻¹ 로 바꾸면 이 항목의 Av(π) 와 같은 합이고, (7)이 그 계산을 진술로 둔 것이다. Theorem 8.1 의 증명(p.42)은 T : V → V′ 에 대하여 T⁰ = (1/|G|) Σ_{t∈G} ρ(t) T (ρ′(t))⁻¹ 로 두고 \"T⁰ is a G-linear map\"이라 쓰며, Exercise 8.3 이 이를 증명하라고 한다. 이 식은 선언한 T : V → V′ 와 합성의 순서가 맞지 않는다. ρ′(t)⁻¹ 은 V′ 위의 사상이라 그 뒤에 V 에서 나가는 T 를 합성할 수 없다. 이어지는 성분 계산 a_{il}(t) x_{lm} b_{mj}(t⁻¹) 도 같은 순서로 적혀 있어, 식과 계산은 T 가 V′ 에서 V 로 가는 사상일 때 맞는다. 이 항목은 Av(T) = (1/|G|) Σ ρ′(g) ∘ T ∘ ρ(g)⁻¹ 로 정하고, (2)가 그것이 얽힘 사상이라는 진술이다. 반례 '곱하는 순서를 바꾼 합' 은 V = W 일 때 순서를 바꾼 합이 얽힘 사상이 아닐 수 있음을 계산한다. 같은 증명의 둘째 부분은 V = V′ 일 때 n·λ = tr(T⁰) = (1/|G|) Σ tr(T) = tr(T) 라 쓰며, (5)가 그 등식 tr Av(T) = tr T 이다. 예시 '서로 다른 두 1차원 표현 사이의 평균' 이 평균 0 을 얻는 것은 같은 증명의 첫 부분이 동치가 아닌 두 기약 표현에서 T⁰ = 0 을 얻는 것과 같은 결론이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절 Maschke's Theorem, Theorem 3.1 의 증명 (p.33); 3.5절 Orthogonality of characters, Theorem 3.8 의 증명 (p.37)"
    checked: original
    note: "출처 Theorem 3.1 의 증명(p.33)은 W 로의 사영 P 에서 P̄ = (1/|G|) Σ_{g∈G} ρ(g) P ρ(g⁻¹) 를 만들고 \"P̄|_W = Id and P̄(V) ⊆ W, so P̄² = P̄\" 라 쓴다. 이 항목의 Av(P) 와 같은 식이고, (7)이 그 진술이다. Theorem 3.8 의 증명(p.37)은 P = (1/|G|) Σ_{g∈G} g 에 대하여 \"for any representation X the operator P|_X is the G-invariant projector onto the subspace X^G of G-invariants in X\" 라 쓰고 그 대각합을 dim X^G 로 쓴다. (6)이 그 사실을 이 사이트의 V^G 와 P_ρ 로 진술하고 증명한 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Thm 8.1 합성 순서 오식 원문 대조, 경계 경우(V = {0}, 자명군) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$와 $(W, \rho')$은 $G$의 [[representation-of-a-group|표현]]이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], $G$-불변 부분공간과 불변 벡터의 공간 $V^G$는 [[subrepresentation|부분표현]], 얽힘 사상은 [[intertwining-map|얽힘 사상과 표현의 동형]]의 것이다. $L(V, W)$와 그 연산, 합성은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 핵 $\operatorname{Ker}$과 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 합 $\sum_{g \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 내부 직합은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $\mathbb{C}$-가군으로 본 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다. 정수배 $q \cdot u$는 덧셈군에서의 $q$배이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, 특히 아래의 $\frac{1}{|G|}$은 복소수 $\iota(|G|)^{-1}$이다(아래 (1)에 의해 뜻이 있다).

**평균.** $T \in L(V, W)$에 대하여
$$
\operatorname{Av}(T) = \frac{1}{|G|} \sum_{g \in G} \rho'(g) \circ T \circ \rho(g)^{-1}
$$
로 쓰고, 이것을 $T$의 **군에 대한 평균**(average over the group)이라 한다. 합은 $g$에서의 값이 $\rho'(g) \circ T \circ \rho(g)^{-1}$인 함수 $G \to L(V, W)$의 합이다. 기호 $\operatorname{Av}(T)$는 두 표현 $(V, \rho)$, $(W, \rho')$이 문맥에서 분명할 때만 쓴다.

**불변 벡터로의 평균.**
$$
P_\rho = \frac{1}{|G|} \sum_{g \in G} \rho(g) \in L(V, V)
$$
로 쓴다.

다음이 성립한다.

1. ($|G|$로 나누기) $\mathbb{C}$에서 $|G| \cdot 1 = \iota(|G|)$이고 $\iota(|G|) \ne 0$이며, $\iota(|G|)^{-1} = \iota(1/|G|)$이다. $U$가 $\mathbb{C}$ 위의 벡터공간이고 $u \in U$이면
   $$
   \sum_{g \in G} u = |G| \cdot u = \iota(|G|)\,u
   $$
   이고, 따라서 $\frac{1}{|G|} \sum_{g \in G} u = u$이다.
2. (평균은 얽힘 사상) 모든 $T \in L(V, W)$에서 $\operatorname{Av}(T) \in L(V, W)$는 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상이다.
3. (얽힘 사상은 그대로) $T$가 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상이면 $\operatorname{Av}(T) = T$이다. 따라서 모든 $T \in L(V, W)$에서 $\operatorname{Av}(\operatorname{Av}(T)) = \operatorname{Av}(T)$이고, $\{\operatorname{Av}(T) : T \in L(V, W)\}$는 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 전체의 집합과 같다.
4. (선형성과 합성)
   - (i) $T$에서의 값이 $\operatorname{Av}(T)$인 함수 $L(V, W) \to L(V, W)$는 $\mathbb{C}$-선형사상이다.
   - (ii) $(U, \rho'')$도 $G$의 표현이라 하자. $S : W \to U$가 $(W, \rho')$에서 $(U, \rho'')$으로의 얽힘 사상이고 $T \in L(V, W)$이면, $(V, \rho)$와 $(U, \rho'')$에 대한 $S \circ T$의 평균은 $S \circ \operatorname{Av}(T)$이다. $R : U \to V$가 $(U, \rho'')$에서 $(V, \rho)$로의 얽힘 사상이면, $(U, \rho'')$와 $(W, \rho')$에 대한 $T \circ R$의 평균은 $\operatorname{Av}(T) \circ R$이다.
5. (대각합) $(W, \rho') = (V, \rho)$이면 모든 $T \in L(V, V)$에서 $\operatorname{tr} \operatorname{Av}(T) = \operatorname{tr} T$이다.
6. (불변 벡터로의 사영)
   - (i) 모든 $h \in G$에서 $\rho(h) \circ P_\rho = P_\rho \circ \rho(h) = P_\rho$이다. 특히 $P_\rho$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다.
   - (ii) $\operatorname{Ran} P_\rho = V^G$이고, 모든 $v \in V^G$에서 $P_\rho v = v$이며, $P_\rho \circ P_\rho = P_\rho$이다.
   - (iii) $\operatorname{Ker} P_\rho$는 $G$-불변 부분공간이고, $V$는 $G$-불변 부분공간 $V^G$, $\operatorname{Ker} P_\rho$의 내부 직합이다.
   - (iv) $\operatorname{tr} P_\rho = \frac{1}{|G|} \sum_{g \in G} \operatorname{tr} \rho(g)$이고, 이 값은 $(\dim_{\mathbb{C}} V^G) \cdot 1 = \iota(\dim_{\mathbb{C}} V^G)$이다.
7. (부분공간으로의 사영의 평균) $(W, \rho') = (V, \rho)$이고 $Y$가 $V$의 $G$-불변 부분공간이며, $\pi \in L(V, V)$가 $\operatorname{Ran} \pi \subseteq Y$이고 모든 $y \in Y$에서 $\pi y = y$라 하자. 그러면 $\operatorname{Av}(\pi)$도 $\operatorname{Ran} \operatorname{Av}(\pi) \subseteq Y$이고 모든 $y \in Y$에서 $\operatorname{Av}(\pi) y = y$이다. 따라서 $\operatorname{Av}(\pi)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고 $\operatorname{Av}(\pi) \circ \operatorname{Av}(\pi) = \operatorname{Av}(\pi)$, $\operatorname{Ran} \operatorname{Av}(\pi) = Y$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ and $(W, \rho')$ be representations of $G$. Representations and their dimensions are those of the entry on representations of a group, $G$-invariant subspaces and the space $V^G$ of invariant vectors are those of the entry on subrepresentations, and intertwining maps are those of the entry on intertwining maps. $L(V, W)$ with its operations and composition, kernels $\operatorname{Ker}$ and ranges $\operatorname{Ran}$, the trace $\operatorname{tr}$, and the sum $\sum_{g \in G}$ are those of the corresponding entries, and internal direct sums are those of the entry on internal direct sums of submodules, viewing vector spaces over $\mathbb{C}$ as $\mathbb{C}$-modules. An integer multiple $q \cdot u$ is the $q$-fold multiple in the additive group. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers; in particular $\frac{1}{|G|}$ below is the complex number $\iota(|G|)^{-1}$ (meaningful by (1) below).

**Average.** For $T \in L(V, W)$ write
$$
\operatorname{Av}(T) = \frac{1}{|G|} \sum_{g \in G} \rho'(g) \circ T \circ \rho(g)^{-1},
$$
and call it the **average of $T$ over the group**. The sum is that of the function $G \to L(V, W)$ whose value at $g$ is $\rho'(g) \circ T \circ \rho(g)^{-1}$. The symbol $\operatorname{Av}(T)$ is used only when the two representations $(V, \rho)$, $(W, \rho')$ are clear from context.

**Averaging onto the invariant vectors.** Write
$$
P_\rho = \frac{1}{|G|} \sum_{g \in G} \rho(g) \in L(V, V).
$$

The following hold.

1. (Dividing by $|G|$) In $\mathbb{C}$, $|G| \cdot 1 = \iota(|G|)$, $\iota(|G|) \ne 0$, and $\iota(|G|)^{-1} = \iota(1/|G|)$. If $U$ is a vector space over $\mathbb{C}$ and $u \in U$, then
   $$
   \sum_{g \in G} u = |G| \cdot u = \iota(|G|)\,u,
   $$
   and hence $\frac{1}{|G|} \sum_{g \in G} u = u$.
2. (The average is intertwining) For every $T \in L(V, W)$, $\operatorname{Av}(T) \in L(V, W)$ is an intertwining map from $(V, \rho)$ to $(W, \rho')$.
3. (Intertwining maps are unchanged) If $T$ is an intertwining map from $(V, \rho)$ to $(W, \rho')$, then $\operatorname{Av}(T) = T$. Hence $\operatorname{Av}(\operatorname{Av}(T)) = \operatorname{Av}(T)$ for every $T \in L(V, W)$, and $\{\operatorname{Av}(T) : T \in L(V, W)\}$ is the set of all intertwining maps from $(V, \rho)$ to $(W, \rho')$.
4. (Linearity and composition)
   - (i) The function $L(V, W) \to L(V, W)$ whose value at $T$ is $\operatorname{Av}(T)$ is $\mathbb{C}$-linear.
   - (ii) Let $(U, \rho'')$ be another representation of $G$. If $S : W \to U$ is an intertwining map from $(W, \rho')$ to $(U, \rho'')$ and $T \in L(V, W)$, then the average of $S \circ T$ with respect to $(V, \rho)$ and $(U, \rho'')$ is $S \circ \operatorname{Av}(T)$. If $R : U \to V$ is an intertwining map from $(U, \rho'')$ to $(V, \rho)$, then the average of $T \circ R$ with respect to $(U, \rho'')$ and $(W, \rho')$ is $\operatorname{Av}(T) \circ R$.
5. (Trace) If $(W, \rho') = (V, \rho)$, then $\operatorname{tr} \operatorname{Av}(T) = \operatorname{tr} T$ for every $T \in L(V, V)$.
6. (Projection onto the invariant vectors)
   - (i) $\rho(h) \circ P_\rho = P_\rho \circ \rho(h) = P_\rho$ for every $h \in G$. In particular, $P_\rho$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$.
   - (ii) $\operatorname{Ran} P_\rho = V^G$, $P_\rho v = v$ for every $v \in V^G$, and $P_\rho \circ P_\rho = P_\rho$.
   - (iii) $\operatorname{Ker} P_\rho$ is a $G$-invariant subspace, and $V$ is the internal direct sum of the $G$-invariant subspaces $V^G$ and $\operatorname{Ker} P_\rho$.
   - (iv) $\operatorname{tr} P_\rho = \frac{1}{|G|} \sum_{g \in G} \operatorname{tr} \rho(g)$, and this value is $(\dim_{\mathbb{C}} V^G) \cdot 1 = \iota(\dim_{\mathbb{C}} V^G)$.
7. (Averaging a projection onto a subspace) Let $(W, \rho') = (V, \rho)$, let $Y$ be a $G$-invariant subspace of $V$, and let $\pi \in L(V, V)$ satisfy $\operatorname{Ran} \pi \subseteq Y$ and $\pi y = y$ for all $y \in Y$. Then $\operatorname{Ran} \operatorname{Av}(\pi) \subseteq Y$ and $\operatorname{Av}(\pi) y = y$ for all $y \in Y$. Hence $\operatorname{Av}(\pi)$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$, $\operatorname{Av}(\pi) \circ \operatorname{Av}(\pi) = \operatorname{Av}(\pi)$, and $\operatorname{Ran} \operatorname{Av}(\pi) = Y$.
:::

## 직관

얽힘 사상은 군의 모든 원소와 순서를 바꿔도 되는 선형사상입니다. 아무 선형사상 $T$가 그런 것은 아니지만, 군의 원소 $g$마다 $T$를 "$g$로 비틀어 본" 사상 $\rho'(g) \circ T \circ \rho(g)^{-1}$을 만들어 모두 평균하면 결과는 어느 원소로 비틀어도 같아집니다. 원소 $h$로 한 번 더 비트는 것은 평균에 들어가는 항들의 순서를 바꾸는 것일 뿐이기 때문입니다((2)). 이미 얽힘 사상이면 비튼 사상이 모두 $T$ 자신이라 평균도 $T$입니다((3)).

여러 사람이 매긴 점수를 평균하면 누가 먼저 매겼는지와 상관없는 값이 되는 것과 같습니다. 이 비유가 맞는 것은 평균이 순서를 지운다는 점이고, 맞지 않는 곳은 평균의 대상이 수가 아니라 선형사상이라 "비트는" 방법이 합성의 순서로 정해진다는 점입니다. $\rho(g)^{-1}$을 오른쪽에, $\rho'(g)$를 왼쪽에 두어야 합니다(반례 '곱하는 순서를 바꾼 합').

$|G|$로 나누는 일이 처음 쓰이는 곳은 (3)입니다. 얽힘 사상을 $|G|$번 더하면 $|G|$배가 되고, 그것을 $|G|$로 나누어야 처음 사상으로 돌아옵니다. (5)의 대각합의 등식과 (6), (7)의 "멱등"과 "상이 정확히 그 부분공간"도 같은 나눗셈((1))에 기댑니다. 복소수에서는 $|G|$가 $0$이 아니므로 늘 나눌 수 있습니다((1)). (2)의 "얽힘 사상이 된다"는 나누지 않아도 성립합니다.

$T$ 대신 항등사상의 자리에 군의 원소들을 그대로 평균한 $P_\rho$는, 모든 원소가 고정하는 벡터는 그대로 두고 $V$를 $V^G$와 $\operatorname{Ker} P_\rho$로 나눈 성분 가운데 $V^G$의 성분만 남기는 사상입니다((6)). 그래서 그 대각합은 고정되는 방향의 개수, 곧 $V^G$의 차원입니다. 원소가 하나뿐인 군이면 $P_\rho$는 항등사상이고 $V^G = V$입니다.

## 증명

:::idea
평균에 $\rho'(h)$를 왼쪽에서 곱하면, 합의 첨자를 $g$에서 $hg$로 바꾼 합에 $\rho(h)$가 오른쪽에서 곱해진 꼴이 됩니다. 군 위의 합은 첨자를 왼쪽에서 곱해 옮겨도 같으므로 평균은 얽힘 사상입니다. 나머지는 이 계산과, 같은 값을 $|G|$번 더하면 $\iota(|G|)$배라는 것에서 나옵니다.
:::

:::hint
- 첨자 옮기기는 [[sums-over-a-finite-group|유한군 위의 합]]의 (1)입니다.
- 합과 합성의 분배는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (iii)입니다.
- $\rho(g)^{-1} = \rho(hg)^{-1} \circ \rho(h)$는 $\rho(g) = \rho(h)^{-1} \circ \rho(hg)$에서 나옵니다.
- (6)의 대각합은 멱등 사상의 대각합, 곧 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (6)의 (ii)입니다.
:::

:::proof
**1의 증명.** [[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)을 $\mathbb{C}$ 자신에 쓰면 $\mathbb{C}$에서 $|G| \cdot 1 = \iota(|G|)$이다. $G$는 항등원을 원소로 가지므로 $|G| \ge 1$이고, 복소수체의 (2)의 (i)에 의해 $\iota(|G|) \ne 0$이며 $\iota(|G|)^{-1} = \iota(1/|G|)$이다. $u \in U$이면 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)에 의해 $\sum_{g \in G} u = |G| \cdot u$이다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $U$는 $\mathbb{C}$-가군이고, 그 (2)의 (v)에 의해 $|G| \cdot u = (|G| \cdot 1)u = \iota(|G|)u$이다. 따라서 $\frac{1}{|G|} \sum_{g \in G} u = \iota(|G|)^{-1}(\iota(|G|)u) = (\iota(|G|)^{-1}\iota(|G|))u = u$이다.

**2의 증명.** [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)에 의해 $L(V, W)$는 $\mathbb{C}$ 위의 벡터공간이고, 그 (2)에 의해 각 항 $\rho'(g) \circ T \circ \rho(g)^{-1}$은 $L(V, W)$의 원소이다. 따라서 $\operatorname{Av}(T) \in L(V, W)$이다. $V \to W$인 사상 $F(k) = \rho'(k) \circ T \circ \rho(k)^{-1}$을 $k \in G$마다 두자. $h \in G$를 고정한다. [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho'(h) \circ \rho'(g) = \rho'(hg)$이고, $\rho(g) = \rho(h^{-1}) \circ \rho(hg) = \rho(h)^{-1} \circ \rho(hg)$이므로 역함수를 취해 $\rho(g)^{-1} = \rho(hg)^{-1} \circ \rho(h)$이다. 따라서 모든 $g$에서
$$
\begin{aligned}
&\rho'(h) \circ \rho'(g) \circ T \circ \rho(g)^{-1} \\
&\quad = \rho'(hg) \circ T \circ \rho(hg)^{-1} \circ \rho(h) \\
&\quad = F(hg) \circ \rho(h)
\end{aligned}
$$
이다. 체 위의 행렬과 선형사상의 (2)의 (ii)와 합의 (6)의 (iii)에 의해 합성은 스칼라배와 합을 지나가므로
$$
\begin{aligned}
&\rho'(h) \circ \operatorname{Av}(T) \\
&\quad = \frac{1}{|G|} \sum_{g \in G} F(hg) \circ \rho(h) \\
&\quad = \frac{1}{|G|} \Bigl(\sum_{g \in G} F(hg)\Bigr) \circ \rho(h)
\end{aligned}
$$
이다. [[sums-over-a-finite-group|유한군 위의 합]]의 (1)을 아벨군 $L(V, W)$와 함수 $F$에 쓰면 $\sum_{g \in G} F(hg) = \sum_{g \in G} F(g)$이므로, 오른쪽은 $\operatorname{Av}(T) \circ \rho(h)$이다. 곧 $\operatorname{Av}(T)$는 얽힘 사상이다.

**3의 증명.** $T$가 얽힘 사상이면 모든 $g$에서 $\rho'(g) \circ T = T \circ \rho(g)$이므로 오른쪽에 $\rho(g)^{-1}$을 합성해 $\rho'(g) \circ T \circ \rho(g)^{-1} = T$이다. 따라서 (1)을 벡터공간 $L(V, W)$와 $u = T$에 써서 $\operatorname{Av}(T) = \frac{1}{|G|} \sum_{g \in G} T = T$이다. 아무 $T$에서 $\operatorname{Av}(T)$는 (2)에 의해 얽힘 사상이므로 방금 보인 것에 의해 $\operatorname{Av}(\operatorname{Av}(T)) = \operatorname{Av}(T)$이다. 마지막 문장: $\operatorname{Av}(T)$는 (2)에 의해 얽힘 사상이고, 거꾸로 얽힘 사상 $T$는 $T = \operatorname{Av}(T)$이다.

**4의 증명.** (i) $T_1, T_2 \in L(V, W)$이고 $\alpha \in \mathbb{C}$라 하자. 체 위의 행렬과 선형사상의 (2)의 (i), (ii)에 의해 모든 $g$에서
$$
\begin{aligned}
&\rho'(g) \circ (\alpha T_1 + T_2) \circ \rho(g)^{-1} \\
&\quad = \alpha\,\rho'(g) \circ T_1 \circ \rho(g)^{-1} \\
&\qquad + \rho'(g) \circ T_2 \circ \rho(g)^{-1}
\end{aligned}
$$
이다. 합의 (4)의 (i)과 (6)의 (ii)에 의해 합과 스칼라배를 나누면 $\operatorname{Av}(\alpha T_1 + T_2) = \alpha \operatorname{Av}(T_1) + \operatorname{Av}(T_2)$이다.

(ii) $S$가 얽힘 사상이면 모든 $g$에서 $\rho''(g) \circ S = S \circ \rho'(g)$이므로 $\rho''(g) \circ (S \circ T) \circ \rho(g)^{-1} = S \circ \bigl(\rho'(g) \circ T \circ \rho(g)^{-1}\bigr)$이다. 합의 (6)의 (iii)과 체 위의 행렬과 선형사상의 (2)의 (ii)에 의해 $S$를 합과 스칼라배 밖으로 꺼내면 $S \circ T$의 평균은 $S \circ \operatorname{Av}(T)$이다. $R$이 얽힘 사상이면 $R \circ \rho''(g) = \rho(g) \circ R$에서 양쪽 앞에 $\rho(g)^{-1}$을, 뒤에 $\rho''(g)^{-1}$을 합성해 $\rho(g)^{-1} \circ R = R \circ \rho''(g)^{-1}$이다. 따라서 $\rho'(g) \circ (T \circ R) \circ \rho''(g)^{-1} = \bigl(\rho'(g) \circ T \circ \rho(g)^{-1}\bigr) \circ R$이고, 같은 방법으로 $R$을 오른쪽으로 꺼낸다.

**5의 증명.** $V$는 유한차원이다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (ii)에 의해 모든 $g$에서
$$
\begin{aligned}
&\operatorname{tr}\bigl(\rho(g) \circ (T \circ \rho(g)^{-1})\bigr) \\
&\quad = \operatorname{tr}\bigl((T \circ \rho(g)^{-1}) \circ \rho(g)\bigr) \\
&\quad = \operatorname{tr} T
\end{aligned}
$$
이다. 대각합의 (3)의 (i)에 의해 대각합은 스칼라배와 합을 지나가므로, (1)을 $U = \mathbb{C}$와 $u = \operatorname{tr} T$에 써서 $\operatorname{tr} \operatorname{Av}(T) = \frac{1}{|G|} \sum_{g \in G} \operatorname{tr} T = \operatorname{tr} T$이다.

**6의 증명.** (i) 체 위의 행렬과 선형사상의 (1), (2)에 의해 $P_\rho \in L(V, V)$이다. $h \in G$이면 2의 증명과 같이 합성을 합 안으로 넣고 군의 표현의 (1)을 쓰면 $\rho(h) \circ P_\rho = \frac{1}{|G|} \sum_{g \in G} \rho(hg)$와 $P_\rho \circ \rho(h) = \frac{1}{|G|} \sum_{g \in G} \rho(gh)$이다. 유한군 위의 합의 (1)에 의해 두 합은 모두 $\sum_{g \in G} \rho(g)$이므로 두 사상은 $P_\rho$이다. 따라서 $\rho(h) \circ P_\rho = P_\rho \circ \rho(h)$이고 $P_\rho$는 얽힘 사상이다.

(ii) $v \in V$와 $h \in G$에서 (i)에 의해 $\rho(h)(P_\rho v) = P_\rho v$이므로 $P_\rho v \in V^G$이다. 곧 $\operatorname{Ran} P_\rho \subseteq V^G$이다. $v \in V^G$이면 합의 (6)의 (iii)에 의해 $P_\rho v = \frac{1}{|G|} \sum_{g \in G} \rho(g)v = \frac{1}{|G|} \sum_{g \in G} v$이고, (1)에 의해 이것은 $v$이다. 따라서 $V^G \subseteq \operatorname{Ran} P_\rho$이고 $\operatorname{Ran} P_\rho = V^G$이다. $v \in V$이면 $P_\rho v \in V^G$이므로 $P_\rho(P_\rho v) = P_\rho v$이고, $P_\rho \circ P_\rho = P_\rho$이다.

(iii) [[subrepresentation|부분표현]]의 (7)의 (i)에 의해 $V^G$는 $G$-불변 부분공간이고, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)에 의해 $\operatorname{Ker} P_\rho$도 그렇다. 대각합의 (6)의 (i)을 멱등 사상 $P_\rho$에 쓰면 $\operatorname{Ker} P_\rho + \operatorname{Ran} P_\rho = V$이고 $\operatorname{Ker} P_\rho \cap \operatorname{Ran} P_\rho = \{0_V\}$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $V$는 $V^G$, $\operatorname{Ker} P_\rho$의 내부 직합이다.

(iv) 대각합의 (3)의 (i)에 의해 $\operatorname{tr} P_\rho = \frac{1}{|G|} \sum_{g \in G} \operatorname{tr} \rho(g)$이다. 대각합의 (6)의 (ii)와 (ii)에 의해 $\operatorname{tr} P_\rho = (\dim_{\mathbb{C}} V^G) \cdot 1$이고, ℂ 안의 분해체의 (1)의 (i)에 의해 이것은 $\iota(\dim_{\mathbb{C}} V^G)$이다.

**7의 증명.** $v \in V$이고 $g \in G$이면 $\pi(\rho(g)^{-1}v) \in Y$이고, $Y$가 $G$-불변이므로 $\rho(g)\bigl(\pi(\rho(g)^{-1}v)\bigr) \in Y$이다. 합의 (6)의 (iii)에 의해 $\operatorname{Av}(\pi)v = \frac{1}{|G|} \sum_{g \in G} \rho(g)\bigl(\pi(\rho(g)^{-1}v)\bigr)$이고, 합의 (5)의 (ii)를 부분군 $Y$에 쓰면 이 합은 $Y$에 들며, $Y$는 부분공간이므로 스칼라배도 $Y$에 든다. 곧 $\operatorname{Ran} \operatorname{Av}(\pi) \subseteq Y$이다. $y \in Y$이면 군의 표현의 (1)에 의해 $\rho(g)^{-1}y = \rho(g^{-1})y \in Y$이므로 $\pi(\rho(g)^{-1}y) = \rho(g)^{-1}y$이고, 모든 $g$에서 $\rho(g)\bigl(\pi(\rho(g)^{-1}y)\bigr) = y$이다. (1)에 의해 $\operatorname{Av}(\pi)y = \frac{1}{|G|} \sum_{g \in G} y = y$이다.

(2)에 의해 $\operatorname{Av}(\pi)$는 얽힘 사상이다. $v \in V$이면 $\operatorname{Av}(\pi)v \in Y$이므로 $\operatorname{Av}(\pi)(\operatorname{Av}(\pi)v) = \operatorname{Av}(\pi)v$이고, $Y$의 원소 $y$는 $y = \operatorname{Av}(\pi)y \in \operatorname{Ran} \operatorname{Av}(\pi)$이므로 $\operatorname{Ran} \operatorname{Av}(\pi) = Y$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₂의 정칙 표현에서 두 평균]
$G = \mathbb{Z}_2$의 정칙 표현([[permutation-representation|순열 표현과 정칙 표현]])에서 $\mathbb{C}^G$의 원소 $f$를 $(f([0]), f([1])) \in \mathbb{C}^2$로 적으면 $\rho([0])$은 항등이고 $\rho([1])$은 $(a, b)$를 $(b, a)$로 보냅니다. 이 사상을 $S$라 합시다. $S \circ S$는 항등이므로 $S^{-1} = S$입니다.

- 불변 벡터로의 평균: $P_\rho(a, b) = \frac{1}{2}\bigl((a, b) + (b, a)\bigr) = \bigl(\frac{a + b}{2}, \frac{a + b}{2}\bigr)$입니다. 상은 $\operatorname{span}_{\mathbb{C}}((1, 1))$이고, 이것이 $V^G$입니다([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (5)의 (ii)). $(1, 1)$은 그대로이고 $(1, -1)$은 $0$으로 가므로, 기저 $(1, 1)$, $(1, -1)$에 관한 $P_\rho$의 행렬은 대각성분이 $1$, $0$인 대각행렬이고 $\operatorname{tr} P_\rho = 1 = \dim_{\mathbb{C}} V^G$입니다.
- 첫째 좌표를 남기는 사상 $T(a, b) = (a, 0)$의 평균: $S \circ T \circ S$는 $(a, b)$를 $S(T(b, a)) = S(b, 0) = (0, b)$로 보내므로
  $$
  \begin{aligned}
  &\operatorname{Av}(T)(a, b) \\
  &\quad = \frac{1}{2}\bigl((a, 0) + (0, b)\bigr) \\
  &\quad = \frac{1}{2}(a, b)
  \end{aligned}
  $$
  입니다. 곧 $\operatorname{Av}(T) = \frac{1}{2}\,i_{\mathbb{C}^2}$이고, 이것은 $S$와 순서를 바꿔도 되는 얽힘 사상입니다. $T$는 $T(S(1, 0)) = T(0, 1) = (0, 0)$인데 $S(T(1, 0)) = (0, 1)$이므로 얽힘 사상이 아닙니다. 대각합은 $\operatorname{tr} T = 1 = \operatorname{tr} \operatorname{Av}(T)$로 같습니다((5)).
:::

:::example[서로 다른 두 1차원 표현 사이의 평균]
$G = \mathbb{Z}_2$의 $1$차원 표현 둘을 생각합니다. $(V, \rho)$는 $\mathbb{C}^1$ 위의 자명한 표현이고, $(W, \rho')$은 $\mathbb{C}^1$ 위에서 $\rho'([1]) = -i_{\mathbb{C}^1}$인 표현입니다([[representation-examples|표현의 예]]의 (4)의 (iv)에서 $n = 2$, $k = 1$인 것. [[roots-of-unity|1 의 거듭제곱근]]의 (5)와 (2)에 의해 $\omega_2$는 $\mu_2 = \{1, -1\}$의 위수 $2$인 원소, 곧 $-1$입니다). $T = i_{\mathbb{C}^1}$의 평균은
$$
\begin{aligned}
\operatorname{Av}(T) &= \frac{1}{2}\bigl(T + (-i_{\mathbb{C}^1}) \circ T \circ i_{\mathbb{C}^1}\bigr) \\
&= 0
\end{aligned}
$$
입니다. 그래서 (4)의 (i)에 의해 모든 $cT$의 평균이 $0$이고, $L(\mathbb{C}^1, \mathbb{C}^1)$의 원소는 모두 $cT$ 꼴이므로 (3)에 의해 두 표현 사이의 얽힘 사상은 $0$뿐입니다.
:::

:::counterexample[곱하는 순서를 바꾼 합]
$V = W = \mathbb{C}^2$이고 $\rho$는 앞 예의 정칙 표현($\rho([1]) = S$), $\rho'$은 $\mathbb{C}^2$ 위의 자명한 표현이라 합시다. $T(a, b) = (a, 0)$이면 평균은
$$
\begin{aligned}
&\operatorname{Av}(T)(a, b) \\
&\quad = \frac{1}{2}\bigl(T(a, b) + T(S(a, b))\bigr) \\
&\quad = \Bigl(\frac{a + b}{2}, 0\Bigr)
\end{aligned}
$$
이고, $\operatorname{Av}(T) \circ S = \operatorname{Av}(T) = \rho'([1]) \circ \operatorname{Av}(T)$이므로 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상입니다. 합성의 순서를 바꾼 합 $X = \frac{1}{2}\bigl(T + \rho([1]) \circ T \circ \rho'([1])^{-1}\bigr) = \frac{1}{2}(T + S \circ T)$는 $(a, b)$를 $\bigl(\frac{a}{2}, \frac{a}{2}\bigr)$로 보냅니다. $X(S(1, 0)) = X(0, 1) = (0, 0)$인데 $\rho'([1])(X(1, 0)) = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$이므로 $X$는 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상이 아닙니다. 그래서 정의에서 $\rho'(g)$를 왼쪽에, $\rho(g)^{-1}$을 오른쪽에 두는 순서를 바꾸면 얽힘 사상이 되지 않을 수 있습니다.
:::

## 확인 질문

:::check[$G$가 자명군이면 $\operatorname{Av}(T)$와 $P_\rho$는 무엇인가?]
$G = \{e\}$이면 합의 항이 하나이고 $\rho(e) = i_V$, $\rho'(e) = i_W$이므로 $\operatorname{Av}(T) = T$이고 $P_\rho = i_V$입니다. 실제로 이때 모든 선형사상이 얽힘 사상이고 $V^G = V$입니다.
:::

:::check[$V = \{0_V\}$이면 (6)의 (iv)는 어떻게 되는가?]
$P_\rho$는 영사상이고 $V^G = \{0_V\}$이므로 $\operatorname{tr} P_\rho = 0 = 0 \cdot 1$입니다. 대각합의 정의에서 $\dim_{\mathbb{C}} V = 0$이면 대각합은 $0$이고, 등식은 그대로 성립합니다.
:::

:::check[$\operatorname{Av}(T) = 0$이면 $T = 0$인가?]
아닙니다. 예시 '서로 다른 두 1차원 표현 사이의 평균' 에서 $T = i_{\mathbb{C}^1} \ne 0$인데 $\operatorname{Av}(T) = 0$입니다. (3)이 말하는 것은 얽힘 사상 $T$이면 $\operatorname{Av}(T) = T$라는 것뿐입니다.
:::
