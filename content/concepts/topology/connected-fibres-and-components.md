---
title: 섬유가 연결인 몫사상과 연결 성분
title_en: Quotient Maps with Connected Fibres and Connected Components
aliases: [섬유가 연결인 몫사상, 연결 성분의 대응, quotient map with connected fibres, connected fibres]
kind: theorem
field: topology
msc: ["54B15", "54D05"]
level: undergrad
summary: 몫사상의 섬유가 모두 연결이면, 공역의 닫힌 연결 부분집합의 역상은 연결이고, 정의역의 연결 성분은 공역의 연결 성분의 역상이며, 연결 성분을 역상으로 보내는 대응은 두 공간의 연결 성분 사이의 전단사이다. 섬유가 연결이라는 가정과 몫사상이라는 가정은 뺄 수 없다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, family-of-sets, topological-space, topology-examples, closed-set, subspace-topology, continuous-map, homeomorphism-examples, lower-limit-topology, connected-space, continuous-image-of-connected, connected-subsets-of-reals, connected-component, connected-components-examples, continuous-maps-and-components, product-topology, maps-into-a-product, open-or-closed-surjection-is-a-quotient-map, quotient-topology, quotient-map, images-under-quotient-maps]
proof: full
sources:
  - ref: stacks-project-topology
    loc: "Connected components 절, Lemma 0377 과 증명, topology.tex:720–746; Lemma 0378, topology.tex:748–761"
    checked: original
    note: "출처의 Lemma 0377 은 연속사상 f : X → Y 가 (1) 모든 섬유가 연결이고 (2) T ⊂ Y 가 닫힌 것이 정확히 f⁻¹(T) 가 닫힌 때이면, f 가 X 와 Y 의 연결 성분 전체의 집합 사이에 전단사를 낳는다고 진술한다. 출처는 공집합을 연결로 보지 않으므로(topology.tex:636) 출처의 (1)은 섬유가 공집합이 아니라는 것, 곧 f 가 전사라는 것을 품는다. 이 사이트에서는 공집합도 연결이므로 이 항목은 전사를 몫사상의 정의에서 따로 얻고, 출처의 (2)는 quotient-map (1)의 (c)이다. 출처의 증명(732–746)은 Y 의 연결 성분 T 가 닫혀 있다는 것, f⁻¹(T) = Z₁ ⨿ Z₂ 가 닫힌 두 조각이면 섬유마다 한쪽에 들어 T = T₁ ⨿ T₂ 이고 f⁻¹(T_i) = Z_i 라는 것, (2)로 T_i 가 닫혀 있다는 것으로 f⁻¹(T) 가 연결임을 보이고, 나머지는 'any connected subset of X maps into a connected component of Y'(736–737)라고만 적는다. 이 항목의 (1)은 그 논법을 닫힌 연결 부분집합 전체로 넓힌 것이고, (2)와 (3)은 출처가 적지 않은 대응의 단계(성분의 역상이 성분이라는 것, 단사와 전사)를 쓴 것이다. 출처의 Lemma 0378 은 (2) 대신 f 가 열린 사상이라고 가정한 같은 진술이고, 출처는 그것을 0377 의 특수한 경우라고 적는다."
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Theorem products-connected 와 그 증명의 첫 문장, content/connectedness.tex:101–106"
    checked: original
    note: "출처의 증명(106)은 곱이 연결이면 사영 π_j 가 연속이므로 각 인자가 연결이라고 적는다. 예시 '곱공간에서 한 인자로의 사영'은 같은 사영을 몫사상으로 보고 곱의 연결 성분을 구하는 데 쓴다. 반례 '몫사상이 아닌 연속 전단사'의 ℝ_l 은 출처의 예 lower-limit-topology(content/topological-spaces.tex:166–173)의 공간이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(ℝ/ℚ 가 밀착위상인 까닭 — 공집합이 아닌 열린 U 에 U + ℚ = ℝ, 하우스도르프 판정에 열린 사상 가정이 쓰이는 곳, 공집합의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간, 열린집합, 닫힌집합은 [[topological-space]], [[closed-set]]의 것이고, 부분공간 위상은 [[subspace-topology]]의 것이다. 연결공간과 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분과 연결 성분 전체의 집합은 [[connected-component|연결 성분]]의 것이다. 몫사상은 [[quotient-map|몫사상]]의 것이고, 섬유는 [[quotient-topology|몫위상]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이고, $q : X \to Y$는 몫사상이며, 모든 $y \in Y$에서 섬유 $q^{-1}(\{y\})$가 $X$의 연결 부분집합이다.

1. (닫힌 연결 부분집합의 역상) $K$가 $Y$의 닫힌집합이고 $Y$의 연결 부분집합이면, $q^{-1}(K)$는 $X$의 연결 부분집합이다.
2. (성분은 성분의 역상이다) $x \in X$이고 $C$가 $x$를 포함하는 $X$의 연결 성분이며 $K$가 $q(x)$를 포함하는 $Y$의 연결 성분이면, $C = q^{-1}(K)$이고 $q(C) = K$이다.
3. (성분의 대응) $Y$의 연결 성분 $K$마다 $q^{-1}(K)$를 대응시키는 함수, 곧
   $$
   \begin{aligned} & \Psi = \{(K, C) : K \text{는 } Y \text{의} \\ & \quad \text{연결 성분이고 } C = q^{-1}(K)\} \end{aligned}
   $$
   는 $Y$의 연결 성분 전체의 집합에서 $X$의 연결 성분 전체의 집합으로의 전단사이다. $X$의 연결 성분 $C$에 대하여 $q(C)$는 $\Psi$에 의해 $C$로 가는 $Y$의 연결 성분이다.
4. (연결공간) $X$가 연결공간인 것은 정확히 $Y$가 연결공간일 때이다.
:::

:::english
Topological spaces, open sets, closed sets and the subspace topology are as in the corresponding entries. Connected spaces and connected subsets are as in the entry on connected spaces, and connected components and the set of all connected components are as in the entry on connected components. Quotient maps are as in the entry on quotient maps, and fibres are as in the entry on quotient topologies. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces, $q : X \to Y$ is a quotient map, and for every $y \in Y$ the fibre $q^{-1}(\{y\})$ is a connected subset of $X$.

1. (Preimages of closed connected subsets) If $K$ is closed in $Y$ and a connected subset of $Y$, then $q^{-1}(K)$ is a connected subset of $X$.
2. (Components are preimages of components) If $x \in X$, $C$ is the connected component of $X$ containing $x$, and $K$ is the connected component of $Y$ containing $q(x)$, then $C = q^{-1}(K)$ and $q(C) = K$.
3. (Correspondence of components) The function assigning $q^{-1}(K)$ to each connected component $K$ of $Y$, that is,
   $$
   \begin{aligned} & \Psi = \{(K, C) : K \text{ is a} \\ & \quad \text{connected component of } Y \\ & \quad \text{and } C = q^{-1}(K)\}, \end{aligned}
   $$
   is a bijection from the set of connected components of $Y$ onto the set of connected components of $X$. For a connected component $C$ of $X$, $q(C)$ is the connected component of $Y$ sent to $C$ by $\Psi$.
4. (Connected spaces) $X$ is connected exactly when $Y$ is connected.
:::

## 직관

몫사상은 섬유 하나하나를 한 점으로 붙입니다. 섬유가 모두 연결이라는 것은 한 점으로 붙이는 무리 하나하나가 한 덩어리라는 뜻입니다. 이 항목은 그때 붙이기 전과 뒤의 덩어리, 곧 연결 성분이 하나씩 짝지어진다고 말합니다. [[images-under-quotient-maps|몫공간의 연결성, 경로연결성, 콤팩트성]]의 (1)에 의해 붙이면 덩어리가 합쳐질 수는 있지만, 섬유가 연결이고 몫사상이면 합쳐지는 일도 일어나지 않습니다.

핵심은 (1)입니다. $q^{-1}(K)$를 서로 만나지 않는 두 닫힌 조각으로 가르면, 연결인 섬유는 어느 한 조각에 통째로 들어가므로 $K$도 두 조각으로 갈립니다. 몫사상이라는 가정 덕분에 갈린 두 조각이 $Y$에서 닫혀 있고, $K$가 연결이므로 한쪽이 비어야 합니다. 섬유가 연결이라는 가정은 "섬유가 한 조각에 통째로 든다"에서, 몫사상이라는 가정은 "갈린 조각이 닫혀 있다"에서 쓰입니다. 아래 두 반례가 각각 이 두 가정을 깨뜨립니다.

비유하자면 섬유는 한 상자에 담아 하나의 짐으로 부치는 물건들입니다. 물건마다 한 덩어리로 묶여 있으면(섬유가 연결), 받은 짐의 덩어리와 보낸 물건의 덩어리가 하나씩 짝지어집니다.

## 증명

:::idea
(1)은 $q^{-1}(K)$의 닫힌 분리에서 $K$의 닫힌 분리를 만든다. $T_i = q(Z_i)$로 두면 섬유가 연결이라 $q^{-1}(T_i) = Z_i$이고, 몫사상이라 $T_i$가 닫혀 있다. (2)는 연결 성분이 닫혀 있다는 것과 (1), 그리고 연속함수가 성분을 성분 안으로 보낸다는 것으로 두 포함을 보인다.
:::

:::hint
(1): $q^{-1}(K) = Z_1 \cup Z_2$가 서로 만나지 않는 두 닫힌집합이라 합시다. 섬유 $q^{-1}(\{t\})$($t \in K$)는 $Z_1$과 $Z_2$ 가운데 어디에 듭니까?
:::

:::hint
(2): $K$는 [[connected-component|연결 성분]]의 (5)에 의해 닫혀 있습니다. (1)을 $K$에 쓰면 $q^{-1}(K)$는 $x$를 품는 연결 부분집합입니다.
:::

:::proof
아래에서 "연결 (4)"처럼 쓴 것은 [[connected-space|연결공간]]의 번호이고, "성분 (1)"처럼 쓴 것은 [[connected-component|연결 성분]]의 번호이며, "몫사상 (1)"처럼 쓴 것은 [[quotient-map|몫사상]]의 번호이다. 몫사상의 정의에 의해 $q$는 전사이고, 몫사상 (2)의 (i)에 의해 연속이다.

**섬유는 한쪽에 든다.** 먼저 다음을 보인다. 이것을 (가)라 한다: $Z_1$, $Z_2$가 $X$의 닫힌집합이고 $F$가 $X$의 연결 부분집합이며 $F \subseteq Z_1 \cup Z_2$이고 $Z_1 \cap Z_2 = \emptyset$이면, $F \subseteq Z_1$이거나 $F \subseteq Z_2$이다. [[closed-set]]의 정의에 의해 $U = X - Z_2$와 $V = X - Z_1$은 $X$의 열린집합이다. $Z_1 \cap Z_2 = \emptyset$이므로 $X$의 모든 점은 $Z_1$이나 $Z_2$의 바깥에 있어 $U \cup V = X$이고, 따라서 $F \subseteq U \cup V$이다. $F$의 점은 $Z_1$이나 $Z_2$에 들므로 $U \cap V$에 들지 않고, $U \cap V \cap F = \emptyset$이다. 연결 (4)의 (i)에 의해 $F \subseteq U$이거나 $F \subseteq V$이다. $F \subseteq U$이면 $F$는 $Z_2$와 만나지 않으므로 $F \subseteq Z_1 \cup Z_2$에서 $F \subseteq Z_1$이고, $F \subseteq V$이면 같은 까닭으로 $F \subseteq Z_2$이다.

**(1).** $A = q^{-1}(K)$로 두자. $K$가 $Y$의 닫힌집합이고 몫사상 (1)의 (a)에서 (c)로 $A$는 $X$의 닫힌집합이다. $A$가 $X$의 연결 부분집합이 아니라 하자. 부분공간 위상을 준 $A$에 분리가 있고, 연결 (1)의 마지막 문장에 의해 그 분리 $(Z_1, Z_2)$는 $A$에서 닫혀 있고 $Z_1 \ne \emptyset$, $Z_2 \ne \emptyset$, $Z_1 \cap Z_2 = \emptyset$, $Z_1 \cup Z_2 = A$이다. $A$가 $X$의 닫힌집합이므로 [[subspace-topology]]의 (3)의 (iii)에 의해 $Z_1$과 $Z_2$는 $X$의 닫힌집합이다.

$T_1 = q(Z_1)$, $T_2 = q(Z_2)$로 둔다. $q^{-1}(T_1) = Z_1$임을 보인다. [[preimage-and-set-operations|역상과 집합의 연산]]의 (1)의 (iii)에 의해 $Z_1 \subseteq q^{-1}(T_1)$이다. 거꾸로 $x \in q^{-1}(T_1)$이면 $q(x) = q(z)$인 $z \in Z_1$이 있다. $t = q(x)$로 두고 섬유 $F = q^{-1}(\{t\})$를 보면 $x$, $z \in F$이다. $z \in A$이므로 $t = q(z) \in K$이고, 따라서 $F \subseteq q^{-1}(K) = Z_1 \cup Z_2$이다. 가정에 의해 $F$는 연결 부분집합이므로 (가)에 의해 $F \subseteq Z_1$이거나 $F \subseteq Z_2$이다. $F \subseteq Z_2$이면 $z \in Z_1 \cap Z_2 = \emptyset$이 되어 모순이므로 $F \subseteq Z_1$이고 $x \in Z_1$이다. 따라서 $q^{-1}(T_1) = Z_1$이고, $1$과 $2$를 바꾼 같은 논법으로 $q^{-1}(T_2) = Z_2$이다.

이제 $Z_1$, $Z_2$가 $X$의 닫힌집합이므로 몫사상 (1)의 (a)에서 (c)로 $T_1$, $T_2$는 $Y$의 닫힌집합이다. [[preimage-and-set-operations|역상과 집합의 연산]]의 (1)의 (ii)에 의해 $T_1 \cup T_2 = q(A)$이고, $q$가 전사이므로 [[quotient-topology|몫위상]]의 (4)의 (ii)에 의해 $q(A) = q(q^{-1}(K)) = K$이다. $t \in T_1 \cap T_2$라 하면, $q$가 전사이므로 $q(x) = t$인 $x$가 있고 $x \in q^{-1}(T_1) \cap q^{-1}(T_2) = Z_1 \cap Z_2 = \emptyset$이 되어 모순이므로 $T_1 \cap T_2 = \emptyset$이다. $Z_1 \ne \emptyset$, $Z_2 \ne \emptyset$이므로 $T_1 \ne \emptyset$이고 $T_2 \ne \emptyset$이다. [[subspace-topology]]의 (3)의 (i)에 의해 $T_1$, $T_2$는 $K$에서 닫혀 있으므로, 연결 (1)의 마지막 문장에 의해 $(T_1, T_2)$는 부분공간 위상을 준 $K$의 분리이다. 이것은 $K$가 연결 부분집합이라는 것과 어긋난다. 따라서 $A$는 $X$의 연결 부분집합이다.

**(2).** 성분 (5)에 의해 $K$는 $Y$의 닫힌집합이고, 성분 (1)에 의해 $Y$의 연결 부분집합이며 $q(x) \in K$이다. (1)에 의해 $q^{-1}(K)$는 $x$를 원소로 갖는 $X$의 연결 부분집합이므로, 성분 (1)에 의해 $q^{-1}(K) \subseteq C$이다. 거꾸로 [[continuous-maps-and-components|연속함수와 연결 성분]]의 (1)에 의해 $q(C) \subseteq K$이고, [[preimage-and-set-operations|역상과 집합의 연산]]의 (1)의 (iii)과 (7)에 의해 $C \subseteq q^{-1}(q(C)) \subseteq q^{-1}(K)$이다. 따라서 $C = q^{-1}(K)$이고, [[quotient-topology|몫위상]]의 (4)의 (ii)에 의해 $q(C) = q(q^{-1}(K)) = K$이다.

**(3).** 성분마다 집합 $q^{-1}(K)$가 하나로 정해지므로 $\Psi$는 $Y$의 연결 성분 전체의 집합 위의 함수이다. 값이 $X$의 연결 성분임을 보인다. $K$가 $Y$의 연결 성분이면 성분 (4)에 의해 $K \ne \emptyset$이므로 $y \in K$가 있고, $q$가 전사이므로 $q(x) = y$인 $x \in X$가 있다. 성분 (4)에 의해 $K$는 $y$를 포함하는 연결 성분이므로, (2)에 의해 $q^{-1}(K)$는 $x$를 포함하는 $X$의 연결 성분이다.

단사: $q^{-1}(K) = q^{-1}(K')$이면 [[quotient-topology|몫위상]]의 (4)의 (ii)에 의해 $K = q(q^{-1}(K)) = q(q^{-1}(K')) = K'$이다. 전사와 마지막 문장: $C$가 $X$의 연결 성분이면 성분 (4)에 의해 $C \ne \emptyset$이고, $x \in C$이면 $C$는 $x$를 포함하는 연결 성분이다. $K$를 $q(x)$를 포함하는 $Y$의 연결 성분이라 하면 (2)에 의해 $C = q^{-1}(K) = \Psi(K)$이고 $q(C) = K$이다.

**(4).** $X$가 연결공간이면 [[images-under-quotient-maps|몫공간의 연결성, 경로연결성, 콤팩트성]]의 (2)에 의해 $Y$는 연결공간이다. 거꾸로 $Y$가 연결공간이면 연결 (3)의 마지막 문장에 의해 $Y$는 $Y$의 연결 부분집합이고, [[closed-set]]의 (1)에 의해 $Y$의 닫힌집합이다. (1)에 의해 $q^{-1}(Y) = X$는 $X$의 연결 부분집합이고, 다시 연결 (3)에 의해 $X$는 연결공간이다.
:::

## 예시와 반례

:::example[곱공간에서 한 인자로의 사영]
$X_2$가 공집합이 아닌 연결공간이고 $X_1$이 위상공간이면, 사영 $\pi_1 : X_1 \times X_2 \to X_1$은 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (4)에 의해 몫사상입니다. $x \in X_1$ 위의 섬유는 [[product-topology|두 공간의 곱위상]]의 (6)의 (a)에 의해 $\{x\} \times X_2$이고, [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (4)의 (ii)에 의해 $X_2$와 위상동형이므로 [[connected-space|연결공간]]의 (7)에 의해 연결입니다. 따라서 (2)에 의해 $X_1 \times X_2$의 연결 성분은 $X_1$의 연결 성분 $K$에 대한 $\pi_1^{-1}(K) = K \times X_2$ 꼴입니다. 이것은 [[continuous-maps-and-components|연속함수와 연결 성분]]의 (4)에서 $X_2$의 성분이 $X_2$ 하나일 때와 같습니다.
:::

:::counterexample[섬유가 연결이 아닌 몫사상]
$a \ne b$인 $X = \{a, b\}$에 이산위상을 주고 모든 점을 한 류로 모은 몫공간 $Y = \{X\}$와 표준 몫사상 $q$를 봅니다. $q$는 [[quotient-map|몫사상]]의 (3)에 의해 몫사상이고, $Y$는 한 점 공간이라 [[connected-space|연결공간]]의 (5)의 (i)에 의해 연결입니다. 그러나 $X$는 같은 항목의 (5)의 (iii)에 의해 연결이 아니므로 (4)의 결론이 거짓입니다. 이 $q$의 하나뿐인 섬유 $X$가 연결이 아니어서 (가)의 "섬유가 한쪽에 든다"를 쓸 수 없습니다.
:::

:::counterexample[몫사상이 아닌 연속 전단사]
항등함수 $i_{\mathbb{R}} : \mathbb{R}_l \to \mathbb{R}$는 [[homeomorphism-examples|위상동형의 예]]의 (5)에 의해 연속인 전단사이고, 섬유는 한 점 집합이라 [[connected-space|연결공간]]의 (5)의 (i)에 의해 연결입니다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (3)에 의해 $\mathbb{R}$은 연결공간이지만 [[connected-space|연결공간]]의 (5)의 (iv)에 의해 $\mathbb{R}_l$은 연결공간이 아니므로 (4)의 결론이 거짓입니다. [[connected-components-examples|연결 성분의 예]]의 (6)에 의해 $\mathbb{R}_l$의 연결 성분은 한 점 집합들이고 $\mathbb{R}$의 연결 성분은 $\mathbb{R}$ 하나이므로 (3)의 대응도 없습니다. [[quotient-map|몫사상]]의 (6)의 (ii)에 의해 $i_{\mathbb{R}}$는 몫사상이 아닙니다.
:::

## 확인 질문

:::check[모든 섬유가 한 점 집합인 몫사상에서 이 항목은 무엇을 말하는가?]
섬유가 모두 한 점 집합이면 $q$는 단사이므로 [[quotient-map|몫사상]]의 (4)의 (ii)에 의해 위상동형사상입니다. 한 점 집합은 [[connected-space|연결공간]]의 (5)의 (i)에 의해 연결이므로 이 항목을 쓸 수 있고, (3)은 위상동형사상이 연결 성분을 짝짓는다는 [[continuous-maps-and-components|연속함수와 연결 성분]]의 (2)와 같은 결론을 줍니다. $\Psi$는 그 항목의 전단사 $\Phi$의 역함수입니다.
:::

:::check[(1)에서 $K$가 닫혀 있다는 가정은 증명의 어디에서 쓰이는가?]
한 곳입니다. $q^{-1}(K)$가 $X$의 닫힌집합이어서, $q^{-1}(K)$ 안에서 닫힌 조각 $Z_1$, $Z_2$가 $X$에서도 닫혀 있게 하는 데 씁니다([[subspace-topology]]의 (3)의 (iii)). 그래야 (가)를 쓸 수 있고, 몫사상의 닫힌집합 판정으로 $T_1$, $T_2$가 $Y$에서 닫혀 있다는 것을 얻습니다. (2)에서 $K$가 연결 성분이면 이 가정은 [[connected-component|연결 성분]]의 (5)로 저절로 성립합니다.
:::
