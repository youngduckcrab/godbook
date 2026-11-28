---
title: 몫공간과 하우스도르프 성질
title_en: Quotient Spaces and the Hausdorff Property
aliases: [몫공간의 하우스도르프 판정, 몫공간의 T₁ 판정, 열린 몫사상, Hausdorff quotient, open quotient map]
kind: theorem
field: topology
msc: ["54B15", "54D10"]
level: undergrad
summary: 몫사상의 공역이 T₁ 공간인 것은 섬유가 모두 닫혀 있을 때이고, 공역이 하우스도르프 공간이면 섬유의 관계가 곱공간에서 닫혀 있다. 몫사상이 열린 사상이면 거꾸로 섬유의 관계가 닫혀 있을 때 공역이 하우스도르프 공간이다. 몫사상이 열린 사상인지는 열린집합의 포화를 보고 판정한다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, image-and-preimage, function-composition, preimage-and-set-operations, equivalence-relation, operation-on-equivalence-classes, real-number-arithmetic, interval, topological-space, closed-set, open-and-closed-sets-of-reals, standard-topology-on-reals, continuous-map, continuity-criteria, homeomorphism, homeomorphism-examples, product-topology, max-metric-and-product-topology, hausdorff-space, metric-space-is-hausdorff, hausdorff-subspace-and-product, quotient-topology, quotient-map, open-or-closed-surjection-is-a-quotient-map, universal-property-of-quotient-maps, quotient-map-and-quotient-space, collapsing-a-subset]
proof: full
sources:
  - ref: stacks-project-topology
    loc: "Hausdorff spaces 절, Lemma 08ZE, topology.tex:122–145; Lemma 08ZH, topology.tex:174–184"
    checked: original
    note: "출처의 Lemma 08ZE 는 위상공간이 하우스도르프인 것과 대각선이 곱공간에서 닫혀 있는 것이 같다고 진술하고 증명한다. 이 사이트에서는 위상수학 입문의 hausdorff-subspace-and-product (3)이 같은 진술이고, 이 항목은 그것을 인용한다. 출처의 Lemma 08ZH 는 연속사상 X → Z, Y → Z 에 대하여 Z 가 하우스도르프이면 X ×_Z Y 가 X × Y 에서 닫혀 있다고 진술하고, 증명(180–184)에서 X ×_Z Y 를 X × Y → Z × Z 에 의한 대각선의 역상이라 적는다. 두 사상을 모두 q 로 두면 그 역상은 이 항목의 ∼_q 이므로, 이 항목의 (2)는 그 경우와 같은 내용이고 증명도 같은 길이다. 출처 전체(topology.tex)에서 'quotient topology', 'submersive' 가 나오는 곳(472–594, 801, 5682, 5725, 5911, 5967)과 'quotient of' 가 나오는 Lemma 06NA(3715–3728)를 읽었다('quotient map' 은 0건). Lemma 06NA 는 열린 연속사상 π : U → X 와 몇 조건 아래에서 동치관계의 몫인 X 가 Kolmogorov(T₀)라고 진술한다. 몫공간이 하우스도르프가 되는 경우로는 아래의 Lemma 0900 이 있고, 일반의 몫공간이 T₁ 이나 하우스도르프일 조건과 몫사상이 열린 사상일 조건은 이 곳들에 진술로 나오지 않는다. 출처의 Lemma 0900(4231–4259)은 X 가 quasi-compact 이고 X 의 연결 성분마다 그것을 품는 열려 있고 닫혀 있는 집합 전체의 교집합과 같을 때 연결 성분의 몫공간 π₀(X) 가 profinite 라고 진술하고, 그 증명에서 π₀(X) 의 두 점을 서로 만나지 않는 열린집합으로 직접 가른다."
  - ref: fuglede-basic-topology
    loc: "연습문제 1.13, content/exercises.tex:38–42; 연습문제 3.6, content/exercises.tex:112; 연습문제 4.10, content/exercises.tex:152"
    checked: original
    note: "출처의 연습문제 1.13 은 위상공간이 하우스도르프인 것과 대각선이 곱위상에서 닫혀 있는 것이 같음을 보이라고 한다. 이 항목이 인용하는 hausdorff-subspace-and-product (3)과 같은 내용이다. 출처의 연습문제 3.6 은 X 가 T₃ 이고 C 가 닫힌집합이면 C 를 한 점으로 모은 몫공간이 하우스도르프임을 보이라고 한다. 몫공간이 하우스도르프일 조건을 묻는다는 점에서 이 항목과 같은 주제이고, 이 사이트에는 T₃ 공간이 없어 그 연습문제는 옮기지 않았다. 예시 '실수에서 x와 −x를 붙이기'의 관계는 출처 연습문제 4.10(content/exercises.tex:152)이 Sⁿ 위에 x = ±y 로 정한 관계와 같은 꼴을 ℝ 위에 둔 것이다. 예시 '닫힌구간의 왼쪽 절반을 모은 몫공간'은 collapsing-a-subset (4)의 공간이다. (1)이 쓰는 'T₁ 공간인 것은 한 점 집합이 모두 닫혀 있는 것과 같다'는 출처의 Proposition points-closed-in-t1(content/topological-spaces.tex:655–667)이다. 확인 질문 '이산위상을 준 $X$의 몫공간은 하우스도르프 공간인가?'가 쓰는 '이산공간은 하우스도르프'는 출처의 예(content/topological-spaces.tex:671–673)와 같은 결론이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(ℝ/ℚ 가 밀착위상인 까닭 — 공집합이 아닌 열린 U 에 U + ℚ = ℝ, 하우스도르프 판정에 열린 사상 가정이 쓰이는 곳, 공집합의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 닫힌집합은 [[closed-set]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 열린 사상은 [[homeomorphism|위상동형사상]]의 것이다. $T_1$ 공간과 하우스도르프 공간은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 것이고, 대각선 $\Delta_Y$는 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (3)의 것이다. 두 위상공간의 곱집합에는 [[product-topology|두 공간의 곱위상]]의 곱위상을 준다. 몫사상은 [[quotient-map|몫사상]]의 것이고, 섬유, 표준 몫사상, 몫공간은 [[quotient-topology|몫위상]]의 것이며, 전사 $q$의 섬유의 관계 $\sim_q$는 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 것이다. $\sim_q$와 동치관계 $\sim$은 $X \times X$의 부분집합으로도 본다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이다.

1. ($T_1$ 공간) $q : X \to Y$가 몫사상이라 하자. $Y$가 $T_1$ 공간인 것은 정확히 모든 $y \in Y$에서 섬유 $q^{-1}(\{y\})$가 $X$의 닫힌집합일 때이다. 따라서 $Y$가 하우스도르프 공간이면 $q$의 섬유는 모두 $X$의 닫힌집합이다. 특히 $\sim$이 $X$ 위의 동치관계이면, 몫공간 $X/{\sim}$가 $T_1$ 공간인 것은 정확히 $\sim$의 동치류가 모두 $X$의 닫힌집합일 때이다.
2. (하우스도르프이면 관계가 닫혀 있다) $q : X \to Y$가 연속인 전사이고 $Y$가 하우스도르프 공간이면, $\sim_q$는 $X \times X$의 닫힌집합이다. 특히 $\sim$이 $X$ 위의 동치관계이고 몫공간 $X/{\sim}$가 하우스도르프 공간이면, $\sim$은 $X \times X$의 닫힌집합이다.
3. (열린 몫사상의 판정) $q : X \to Y$가 몫사상이라 하자. $q$가 열린 사상인 것은 정확히 $X$의 모든 열린집합 $U$에 대하여 $q^{-1}(q(U))$가 $X$의 열린집합일 때이다. 특히 $\sim$이 $X$ 위의 동치관계이고 $q : X \to X/{\sim}$가 표준 몫사상이면, $U \subseteq X$에 대하여
   $$
   \begin{aligned} & q^{-1}(q(U)) = \{x \in X : x \sim u \text{인} \\ & \quad u \in U \text{가 있다}\} \end{aligned}
   $$
   이다.
4. (열린 몫사상이면 판정이 된다) $q : X \to Y$가 몫사상이고 열린 사상이면, $Y$가 하우스도르프 공간인 것은 정확히 $\sim_q$가 $X \times X$의 닫힌집합일 때이다. 특히 $\sim$이 $X$ 위의 동치관계이고 그 표준 몫사상이 열린 사상이면, 몫공간 $X/{\sim}$가 하우스도르프 공간인 것은 정확히 $\sim$이 $X \times X$의 닫힌집합일 때이다.
:::

:::english
Topological spaces, open sets, closed sets, continuity and open maps are as in the corresponding entries. $T_1$ spaces and Hausdorff spaces are as in the entry on $T_1$ and Hausdorff spaces, and the diagonal $\Delta_Y$ is as in (3) of the entry on subspaces and products of Hausdorff spaces. Products of two topological spaces carry the product topology. Quotient maps are as in the entry on quotient maps; fibres, canonical quotient maps and quotient spaces are as in the entry on quotient topologies; and the relation of fibres $\sim_q$ of a surjection $q$ is as in the entry on quotient maps and quotient spaces. The relation $\sim_q$ and an equivalence relation $\sim$ are also regarded as subsets of $X \times X$. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces.

1. ($T_1$ spaces) Let $q : X \to Y$ be a quotient map. Then $Y$ is a $T_1$ space exactly when the fibre $q^{-1}(\{y\})$ is closed in $X$ for every $y \in Y$. Hence, if $Y$ is Hausdorff, every fibre of $q$ is closed in $X$. In particular, if $\sim$ is an equivalence relation on $X$, the quotient space $X/{\sim}$ is a $T_1$ space exactly when every equivalence class of $\sim$ is closed in $X$.
2. (Hausdorff implies a closed relation) If $q : X \to Y$ is a continuous surjection and $Y$ is Hausdorff, then $\sim_q$ is closed in $X \times X$. In particular, if $\sim$ is an equivalence relation on $X$ and the quotient space $X/{\sim}$ is Hausdorff, then $\sim$ is closed in $X \times X$.
3. (Criterion for open quotient maps) Let $q : X \to Y$ be a quotient map. Then $q$ is an open map exactly when $q^{-1}(q(U))$ is open in $X$ for every open set $U$ of $X$. In particular, if $\sim$ is an equivalence relation on $X$ and $q : X \to X/{\sim}$ is the canonical quotient map, then for $U \subseteq X$
   $$
   \begin{aligned} & q^{-1}(q(U)) = \{x \in X : x \sim u \text{ for} \\ & \quad \text{some } u \in U\}. \end{aligned}
   $$
4. (For open quotient maps the criterion is exact) If $q : X \to Y$ is a quotient map and an open map, then $Y$ is Hausdorff exactly when $\sim_q$ is closed in $X \times X$. In particular, if $\sim$ is an equivalence relation on $X$ whose canonical quotient map is an open map, then the quotient space $X/{\sim}$ is Hausdorff exactly when $\sim$ is closed in $X \times X$.
:::

## 직관

몫공간에서 두 점을 가르는 일은 원래 공간에서 두 섬유를 가르는 일입니다. 하우스도르프라는 성질을 [[hausdorff-subspace-and-product|대각선]]으로 바꿔 말하면, 몫공간의 대각선을 원래 공간으로 끌어당긴 것이 바로 "같은 섬유에 든다"는 관계 $\sim_q$입니다. 그래서 몫공간이 하우스도르프이면 $\sim_q$가 $X \times X$에서 닫혀 있습니다((2)). 이 방향은 $q$가 연속인 전사이기만 하면 됩니다.

거꾸로 가려면 $\sim_q$가 닫혀 있다는 것에서 몫공간의 대각선이 닫혀 있다는 것을 끌어내야 합니다. (4)의 증명은 $(x, x')$를 $(q(x), q(x'))$로 보내는 함수 $X \times X \to Y \times Y$가 몫사상이라는 것으로 이것을 끌어냅니다. 그 함수가 몫사상이라는 것은 $q$가 열린 사상이라는 가정에서 얻습니다. 열린 연속 전사를 성분마다 쓴 함수는 열린 연속 전사이기 때문입니다. (4)의 "열린 사상"이라는 가정은 이 한 단계에서 쓰입니다.

비유하자면 몫공간의 점은 반이고 섬유는 그 반의 학생 전체입니다. $T_1$이라는 것은 "한 반을 울타리로 둘러 다른 학생과 떼어 놓을 수 있다"는 말에 해당하고((1)), 그것은 각 반의 학생 무리가 원래 공간에서 닫혀 있다는 것과 같습니다. 하우스도르프라는 것은 두 반을 서로 겹치지 않는 두 울타리로 떼어 놓는 것이고, (2)와 (4)는 이것을 반 하나하나가 아니라 "같은 반이다"라는 관계 전체가 닫혀 있는지로 따집니다.

## 증명

:::idea
$h(x, x') = (q(x), q(x'))$로 정한 $h : X \times X \to Y \times Y$에서 $h^{-1}(\Delta_Y) = \sim_q$이다. $h$가 연속이면 (2)를, $h$가 몫사상이면 (4)를 얻는다. (1)은 한 점 집합의 역상이 섬유라는 것이고, (3)은 몫사상의 정의를 $q(U)$에 쓴 것이다.
:::

:::hint
(2): 대각선 $\Delta_Y$의 $h$에 의한 역상을 계산해 봅니다. $(x, x') \in h^{-1}(\Delta_Y)$는 무엇을 뜻합니까?
:::

:::hint
(4): $q$가 열린 연속 전사이면 $h$에 대하여 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)가 무엇을 말해 줍니까?
:::

:::proof
아래에서 "몫위상 (5)"처럼 쓴 것은 [[quotient-topology|몫위상]]의 번호이고, "몫사상 (1)"처럼 쓴 것은 [[quotient-map|몫사상]]의 번호이며, "T₁ (2)"처럼 쓴 것은 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 번호이다.

**함수 $h$.** $q : X \to Y$가 함수이면 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)를 $X_1 = X_2 = X$, $Y_1 = Y_2 = Y$, $q_1 = q_2 = q$로 쓴다. 그러면 모든 $(x, x') \in X \times X$에서 $h(x, x') = (q(x), q(x'))$인 함수 $h : X \times X \to Y \times Y$가 있다. $(x, x') \in X \times X$라 하자. [[image-and-preimage|역상]]의 정의에 의해 $(x, x') \in h^{-1}(\Delta_Y)$인 것은 정확히 $(q(x), q(x')) \in \Delta_Y$일 때이고, 대각선의 정의에 의해 이것은 정확히 $q(x) = q(x')$일 때이다. 따라서 $q$가 전사이면 $h^{-1}(\Delta_Y) = \sim_q$이다. 이것을 (가)라 한다.

동치관계 $\sim$과 그 표준 몫사상 $q : X \to X/{\sim}$에 대해서는, 몫위상 (5)의 (i)에 의해 $q$는 전사이고 $x, x' \in X$에서 $q(x) = q(x')$인 것은 정확히 $x \sim x'$일 때이다. 따라서 $X \times X$의 부분집합으로서 $\sim_q = \sim$이다. 이것을 (나)라 한다. 또 [[quotient-map|몫사상]]의 (3)에 의해 $q$는 몫공간 $X/{\sim}$로 가는 몫사상이다.

**(1).** $q$가 몫사상이므로 몫사상 (1)의 (a)에서 (c)로, $Y$의 모든 부분집합 $F$에서 $F$가 닫힌집합인 것은 정확히 $q^{-1}(F)$가 $X$의 닫힌집합일 때이다. 이것을 $F = \{y\}$에 쓰면, $y \in Y$마다 $\{y\}$가 $Y$의 닫힌집합인 것은 정확히 섬유 $q^{-1}(\{y\})$가 $X$의 닫힌집합일 때이다. T₁ (2)의 (a)와 (b)가 같은 말이므로, $Y$가 $T_1$ 공간인 것은 정확히 모든 $y \in Y$에서 $\{y\}$가 닫힌집합일 때이고, 따라서 정확히 모든 섬유가 $X$의 닫힌집합일 때이다. $Y$가 하우스도르프 공간이면 T₁ (1)에 의해 $T_1$ 공간이므로 섬유는 모두 닫힌집합이다.

동치관계 $\sim$과 그 표준 몫사상 $q$를 보자. 몫위상 (5)의 (i)에 의해 $P \in X/{\sim}$이면 $q^{-1}(\{P\}) = P$이다. $X/{\sim}$의 원소는 정확히 $\sim$의 동치류이므로([[operation-on-equivalence-classes|동치류 위의 연산]]의 몫집합의 정의), 앞 문단에 의해 $X/{\sim}$가 $T_1$ 공간인 것은 정확히 모든 동치류가 $X$의 닫힌집합일 때이다.

**(2).** $q$가 연속이므로 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)의 (ii)에 의해 $h$는 연속이다. $Y$가 하우스도르프 공간이므로 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (3)에 의해 $\Delta_Y$는 $Y \times Y$의 닫힌집합이고, [[continuity-criteria|연속의 판정]]의 (1)에 의해 $h^{-1}(\Delta_Y)$는 $X \times X$의 닫힌집합이다. $q$가 전사이므로 (가)에 의해 이것은 $\sim_q$이다.

동치관계 $\sim$에 대하여 $X/{\sim}$가 하우스도르프 공간이면, 표준 몫사상 $q$는 몫사상이므로 몫사상 (2)의 (i)에 의해 연속이고, 몫위상 (5)의 (i)에 의해 전사이다. 앞 문단에 의해 $\sim_q$는 닫힌집합이고, (나)에 의해 $\sim_q = \sim$이다.

**(3).** $q$가 열린 사상이고 $U$가 $X$의 열린집합이라 하자. $q(U)$는 $Y$의 열린집합이고, 몫사상 (2)의 (i)에 의해 $q$가 연속이므로 $q^{-1}(q(U))$는 $X$의 열린집합이다. 거꾸로 $X$의 모든 열린집합 $U$에서 $q^{-1}(q(U))$가 $X$의 열린집합이라 하자. $U$가 $X$의 열린집합이면 $V = q(U) \subseteq Y$의 역상 $q^{-1}(V)$가 $X$의 열린집합이므로, 몫사상의 정의에 의해 $V = q(U)$는 $Y$의 열린집합이다. 따라서 $q$는 열린 사상이다.

동치관계 $\sim$과 그 표준 몫사상 $q$를 보고 $U \subseteq X$라 하자. $x \in X$에 대하여, 역상과 상의 정의에 의해 $x \in q^{-1}(q(U))$인 것은 정확히 $q(x) \in q(U)$일 때, 곧 $q(x) = q(u)$인 $u \in U$가 있을 때이다. 몫위상 (5)의 (i)에 의해 $q(x) = q(u)$인 것은 정확히 $x \sim u$일 때이므로 등식이 성립한다.

**(4).** $Y$가 하우스도르프 공간이면, 몫사상 (2)의 (i)에 의해 $q$는 연속인 전사이므로 (2)에 의해 $\sim_q$는 닫힌집합이다. 거꾸로 $\sim_q$가 $X \times X$의 닫힌집합이라 하자. $q$는 연속인 전사이고 열린 사상이므로, [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)의 (iv)에 의해 $h : X \times X \to Y \times Y$는 몫사상이다. (가)에 의해 $h^{-1}(\Delta_Y) = \sim_q$는 $X \times X$의 닫힌집합이므로, 몫사상 (1)의 (a)에서 (c)로 $\Delta_Y$는 $Y \times Y$의 닫힌집합이다. [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (3)에 의해 $Y$는 하우스도르프 공간이다.

동치관계 $\sim$의 표준 몫사상 $q$가 열린 사상이면, $q$는 몫공간 $X/{\sim}$로 가는 몫사상이므로 앞 문단을 쓸 수 있고, (나)에 의해 $\sim_q = \sim$이다.
:::

## 예시와 반례

:::example[실수에서 x와 −x를 붙이기]
$\mathbb{R}$ 위의 관계 $\sim$을, 실수 $x$, $y$에 대하여 $x \sim y$인 것이 정확히 "$y = x$이거나 $y = -x$"일 때로 정합니다. 반사는 $x = x$입니다. $y = -x$이면 [[real-number-arithmetic|실수의 계산 법칙]]에 의해 $x = -(-x) = -y$이므로 대칭입니다. $x \sim y$이고 $y \sim z$이면 $z$는 $y$나 $-y$이고 $y$는 $x$나 $-x$이므로, 같은 계산으로 $z$는 $x$나 $-x$이고 추이입니다. 따라서 $\sim$은 동치관계입니다.

**표준 몫사상은 열린 사상입니다.** $n(x) = -x$로 정한 $n : \mathbb{R} \to \mathbb{R}$는 [[homeomorphism-examples|위상동형의 예]]의 (1)을 $a = -1$, $b = 0$에 쓴 위상동형사상입니다. $U$가 $\mathbb{R}$의 열린집합이면 (3)에 의해 $x \in q^{-1}(q(U))$인 것은 정확히 "$u = x$이거나 $u = -x$"인 $u \in U$가 있을 때, 곧 $x \in U$이거나 $x = -u$인 $u \in U$가 있을 때입니다($u = -x$이면 $x = -u$입니다). 따라서 $q^{-1}(q(U)) = U \cup n(U)$입니다. [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $n(U)$는 열린집합이고, [[topological-space]]의 (1)에 의해 $U \cup n(U)$는 열린집합입니다. (3)에 의해 $q$는 열린 사상입니다.

**관계는 닫혀 있습니다.** $s(x, y) = x + y$로 정한 $s : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$를 둡니다. 실수의 계산 법칙에 의해 $y = -x$인 것은 정확히 $x + y = 0$일 때이므로, $\sim = \Delta_{\mathbb{R}} \cup s^{-1}(\{0\})$입니다. [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)에 의해 $\mathbb{R}$은 하우스도르프 공간이고, [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (3)에 의해 $\Delta_{\mathbb{R}}$은 닫힌집합입니다. [[open-and-closed-sets-of-reals]]의 (2)에 의해 $\{0\}$은 보통 거리에서 닫힌집합이고, [[closed-set]]의 (6)과 [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서도 닫힌집합입니다. [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (2)에 의해 $\mathbb{R} \times \mathbb{R}$의 보통 위상은 곱위상이고, 같은 항목의 (3)에 의해 $s$는 연속이므로 [[continuity-criteria|연속의 판정]]의 (1)에 의해 $s^{-1}(\{0\})$은 닫힌집합입니다. [[closed-set]]의 (3)에 의해 $\sim$은 닫힌집합입니다.

(4)에 의해 몫공간 $\mathbb{R}/{\sim}$는 하우스도르프 공간입니다.
:::

:::example[닫힌구간의 왼쪽 절반을 모은 몫공간]
[[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (4)의 $[0, 1]$, $A = [0, \tfrac{1}{2}]$, 함수 $f$와 표준 몫사상 $q : [0, 1] \to [0, 1]/{\sim}$를 봅니다. 그 항목의 (4)의 (ii)에 의해 $\bar f : [0, 1]/{\sim} \to [0, 1]$는 위상동형사상입니다. [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)과 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (1)에 의해 $[0, 1]$은 하우스도르프 공간이고, [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (7)에 의해 몫공간도 하우스도르프 공간입니다. (2)에 의해 $\sim$은 $[0, 1] \times [0, 1]$의 닫힌집합입니다.

그런데 이 $q$는 열린 사상이 아닙니다. $q$가 열린 사상이라 하면, [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)의 (i)에 의해 $\bar f \circ q = f$이므로 [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)에 의해 열린집합 $U$마다 $f(U) = \bar f(q(U))$이고, [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 이것은 열린집합입니다. 곧 $f$가 열린 사상이 되어, $f$가 열린 사상이 아니라는 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (4)의 (iii)과 어긋납니다. 따라서 이 몫공간에는 (4)를 쓸 수 없지만, 몫공간은 하우스도르프 공간이고 관계는 닫혀 있습니다.
:::

## 확인 질문

:::check[$\sim$이 같음 관계이면 (4)는 무엇을 말하는가?]
[[quotient-topology|몫위상]]의 (6)의 (i)에 의해 표준 몫사상 $q$는 위상동형사상이고, [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 열린 사상입니다. 같음 관계를 $X \times X$의 부분집합으로 보면 대각선 $\Delta_X$입니다. 그래서 (4)는 "$X/{\sim}$가 하우스도르프 공간인 것은 정확히 $\Delta_X$가 $X \times X$에서 닫혀 있을 때"라고 말합니다. $X \simeq X/{\sim}$이므로 [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (7)에 의해 이것은 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (3)과 같은 말입니다.
:::

:::check[이산위상을 준 $X$의 몫공간은 하우스도르프 공간인가?]
그렇습니다. [[quotient-topology|몫위상]]의 (7)에 의해 몫위상은 이산위상이고, [[hausdorff-space|T₁ 공간과 하우스도르프 공간]]의 (4)에 의해 이산위상을 준 공간은 하우스도르프 공간입니다. 그러면 (2)에 의해 $X$ 위의 동치관계는 모두 $X \times X$의 닫힌집합입니다. 이것은 [[product-topology|두 공간의 곱위상]]의 (8)에 의해 $X \times X$의 위상이 이산위상이라는 것과도 맞습니다.
:::
