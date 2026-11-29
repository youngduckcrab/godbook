---
title: 연속함수와 연결 성분
title_en: Continuous Maps and Connected Components
aliases: [성분의 개수는 위상 불변량, 곱의 연결 성분, components under continuous maps]
kind: theorem
field: topology
msc: ["54D05"]
level: undergrad
summary: 연속함수는 연결 성분을 상의 점의 연결 성분 안으로 보낸다. 위상동형사상은 연결 성분을 연결 성분으로 보내고 연결 성분 전체의 집합 사이의 전단사를 주므로, 연결 성분의 개수가 다른 두 공간은 위상동형이 아니다. 두 공간의 곱의 연결 성분은 두 연결 성분의 곱이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, image-and-preimage, finite-set, number-of-elements-is-unique, topological-space, topology-examples, interval, subspace-topology, open-and-closed-sets-of-reals, continuous-map, homeomorphism, product-topology, maps-into-a-product, connected-space, continuous-image-of-connected, product-of-connected-spaces, connected-subsets-of-reals, connected-component, connected-components-examples]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Connectedness 절: Theorem images-of-connected 와 증명 (content/connectedness.tex:79–85), Remark (98–100), Theorem products-connected 와 증명 (101–115); Connected components and path-connected components 절: Remark (242–244); Proofs of lifting lemmas 절, Lemma path-lifting-lemma 의 증명 (content/homotopy.tex:439)"
    checked: original
    note: "(3)은 출처 Remark(242–244: 연결 성분의 개수는 위상 불변량 Top → ℤ ∪ {∞} 이고, 성분의 개수가 다른 두 공간은 위상동형이 아니다)를 증명한 것이다. 출처는 증명을 적지 않는다. 이 사이트에는 무한한 개수를 나타내는 값이 없으므로 (3)은 성분 전체의 집합이 원소를 n 개 갖는지로 진술하고, 출처의 ∞ 에 해당하는 경우는 '유한집합이 아니다'로 쓴다. (2)의 전단사는 그 Remark 의 바탕이 되는 사실이다. (1)의 연결 부분집합의 상이 연결이라는 단계는 출처 Theorem images-of-connected(79–85)이다. 출처 Remark(98–100)는 연결이 위상적 성질이라는 것을 말하고, (3)은 그것을 성분의 개수로 넓힌 것이다. (4)는 출처에 명제로 없다(검색어 'component', 'product', 'projection' 으로 connectedness.tex 와 exercises.tex 전체를 찾았다). (4)의 증명에서 C₁ × C₂ 가 연결이라는 단계는 출처 Theorem products-connected(101–115)의 두 공간 경우이다. 출처는 길 올림 보조정리의 증명(homotopy.tex:439)에서 연결인 구간의 연속 상이 연결이어서 한 연결 성분 안에 든다고 쓰고, 이것은 (1)의 첫 문장과 같은 단계이다."
  - ref: stacks-project-topology
    loc: "Connected components 절: Lemma 0376 과 증명 (topology.tex:638–655), Lemma 0377 의 증명 (732–746)"
    checked: original
    note: "출처 Lemma 0376 은 연결 부분집합의 연속상이 연결이라는 것이다. (1)은 출처가 Lemma 0377 의 증명(736–737)에서 'X 의 연결 부분집합은 Lemma 0376 에 의해 Y 의 한 연결 성분 안으로 간다'고 쓰는 문장과 같은 내용이다. 출처는 이 문장을 따로 명제로 두지 않는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(공집합인 공간과 Stacks 의 약속 차이, ℝ 의 열린집합의 성분의 꼴, 성분을 점마다 고르지 않는 정의). 독립 검토 없음."
added: 2026-11-28
---

:::statement
연속, 위상동형사상, $\simeq$는 [[continuous-map|위상공간 사이의 연속함수]]와 [[homeomorphism|위상동형사상]]의 것이고, 연결 부분집합은 [[connected-space|연결공간]]의 것이며, 연결 성분과 연결 성분 전체의 집합은 [[connected-component|연결 성분]]의 것이다. 곱위상과 사영 $\pi_1$, $\pi_2$는 [[product-topology|두 공간의 곱위상]]의 것이고, "원소를 $n$개 갖는다"와 유한집합은 [[finite-set]]의 것이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이고 $f : X \to Y$는 함수이다.

1. (연속함수는 성분을 성분 안으로 보낸다) $f$가 연속이라 하자. $A$가 $X$의 연결 부분집합이고 $a \in A$이면, $f(A)$는 $f(a)$를 포함하는 $Y$의 연결 성분에 포함된다. 특히 $x \in X$이고 $C$가 $x$를 포함하는 $X$의 연결 성분이면, $f(C)$는 $f(x)$를 포함하는 $Y$의 연결 성분에 포함된다.
2. (위상동형사상은 성분을 성분으로 보낸다) $f$가 위상동형사상이라 하자. $x \in X$이고 $C$가 $x$를 포함하는 $X$의 연결 성분이면, $f(C)$는 $f(x)$를 포함하는 $Y$의 연결 성분이다. 또 $X$의 연결 성분 $C$마다 $f(C)$를 대응시키는 함수, 곧
   $$
   \begin{aligned} & \Phi = \{(C, E) : C \text{는 } X \text{의} \\ & \quad \text{연결 성분이고 } E = f(C)\} \end{aligned}
   $$
   는 $X$의 연결 성분 전체의 집합에서 $Y$의 연결 성분 전체의 집합으로의 전단사이다.
3. (성분의 개수) $X \simeq Y$이고 $n \ge 0$이 정수이면, $X$의 연결 성분 전체의 집합이 원소를 $n$개 갖는 것은 정확히 $Y$의 연결 성분 전체의 집합이 원소를 $n$개 가질 때이다. 따라서 두 공간 가운데 한쪽의 연결 성분 전체의 집합만 유한집합이거나, 둘 다 유한집합이고 원소의 개수가 다르면, 두 공간은 위상동형이 아니다.
4. (곱의 성분) $(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$가 위상공간이고 $X_1 \times X_2$에 곱위상을 준다. $x_1 \in X_1$, $x_2 \in X_2$이고 $C_1$, $C_2$가 각각 $x_1$, $x_2$를 포함하는 $X_1$, $X_2$의 연결 성분이면, $(x_1, x_2)$를 포함하는 $X_1 \times X_2$의 연결 성분은 $C_1 \times C_2$이다.
:::

:::english
Continuity, homeomorphisms and $\simeq$ are as in the entries on continuous maps between topological spaces and on homeomorphisms, connected subsets are as in the entry on connected spaces, and connected components and the set of all connected components are as in the entry on connected components. The product topology and the projections $\pi_1$, $\pi_2$ are as in the entry on the product topology of two spaces, and "has $n$ elements" and finite sets are as in the entry on finite sets. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces and $f : X \to Y$ is a function.

1. (Continuous maps send components into components) Let $f$ be continuous. If $A$ is a connected subset of $X$ and $a \in A$, then $f(A)$ is contained in the connected component of $Y$ containing $f(a)$. In particular, if $x \in X$ and $C$ is the connected component of $X$ containing $x$, then $f(C)$ is contained in the connected component of $Y$ containing $f(x)$.
2. (Homeomorphisms send components onto components) Let $f$ be a homeomorphism. If $x \in X$ and $C$ is the connected component of $X$ containing $x$, then $f(C)$ is the connected component of $Y$ containing $f(x)$. Moreover, the function assigning $f(C)$ to each connected component $C$ of $X$, that is,
   $$
   \begin{aligned} & \Phi = \{(C, E) : C \text{ is a} \\ & \quad \text{connected component of } X \\ & \quad \text{and } E = f(C)\}, \end{aligned}
   $$
   is a bijection from the set of all connected components of $X$ to the set of all connected components of $Y$.
3. (Number of components) If $X \simeq Y$ and $n \ge 0$ is an integer, then the set of all connected components of $X$ has $n$ elements exactly when the set of all connected components of $Y$ has $n$ elements. Hence if the set of all connected components is finite for only one of the two spaces, or is finite for both with different numbers of elements, then the two spaces are not homeomorphic.
4. (Components of a product) Let $(X_1, \mathcal{T}_1)$, $(X_2, \mathcal{T}_2)$ be topological spaces and give $X_1 \times X_2$ the product topology. If $x_1 \in X_1$, $x_2 \in X_2$ and $C_1$, $C_2$ are the connected components of $X_1$, $X_2$ containing $x_1$, $x_2$ respectively, then the connected component of $X_1 \times X_2$ containing $(x_1, x_2)$ is $C_1 \times C_2$.
:::

## 직관

연속함수는 한 덩어리를 한 덩어리로 보냅니다. 연결 성분은 한 덩어리이므로 그 상도 한 덩어리이고, 그래서 상의 한 점을 포함하는 성분 안에 통째로 들어갑니다((1)). 다만 상이 그 성분을 다 채울 필요는 없습니다. 여러 성분이 한 성분 안으로 들어가 합쳐질 수도 있습니다.

위상동형사상은 거꾸로 가는 함수도 연속이므로 양쪽에서 (1)을 쓰면 성분이 성분에 꼭 맞게 옮겨 갑니다((2)). 비유하자면 섬들의 지도를 늘이고 구부려 다시 그려도 섬의 수는 바뀌지 않습니다. "늘이고 구부린다"가 위상동형사상에, "섬"이 연결 성분에, "섬의 수"가 성분 전체의 집합의 원소의 개수에 맞습니다. 그래서 성분의 개수는 두 공간이 위상동형이 아님을 보이는 도구가 됩니다((3)).

곱의 성분은 성분의 곱입니다((4)). 평면에서 두 덩어리로 된 집합과 직선을 곱하면 두 덩어리로 된 띠가 생기는 것과 같습니다. 곱의 연결 부분집합을 사영으로 내리면 인자의 연결 부분집합이 되므로, 곱의 성분은 인자의 성분의 곱을 넘을 수 없습니다.

## 증명

:::idea
연결 부분집합의 연속상은 연결이므로 상의 점을 포함하는 성분의 가장 큰 성질에 의해 그 성분 안에 든다. 위상동형사상이면 역함수에도 같은 것을 써서 두 포함을 얻는다. 곱에서는 성분의 곱이 연결이라 한쪽 포함을, 사영의 상이 연결이라 다른 쪽 포함을 얻는다.
:::

:::hint
(2)에서 $D$를 $f(x)$를 포함하는 성분이라 하고, 역함수 $g$에 (1)을 쓰면 $g(D)$가 어디에 드는지 보세요.
:::

:::hint
(4)에서 $K$를 $(x_1, x_2)$를 포함하는 성분이라 하면 $\pi_1(K)$는 $x_1$을 품는 연결 부분집합입니다.
:::

:::proof
아래에서 "성분 (1)"처럼 쓴 것은 [[connected-component]]의 번호이다.

**(1).** [[continuous-image-of-connected]]의 (2)에 의해 $f(A)$는 $Y$의 연결 부분집합이고, $a \in A$이므로 $f(a) \in f(A)$이다. 성분 (1)에 의해 $f(A)$는 $f(a)$를 포함하는 $Y$의 연결 성분에 포함된다. 둘째 문장. 성분 (1)에 의해 $C$는 $X$의 연결 부분집합이고 $x \in C$이므로, 첫 문장을 $A = C$, $a = x$에 쓴다.

**(2).** $g : Y \to X$를 $f$의 역함수라 하자. [[homeomorphism]]의 정의에 의해 $f$와 $g$는 연속이고, [[inverse-function]]에 의해 모든 $x' \in X$에서 $g(f(x')) = x'$, 모든 $y \in Y$에서 $f(g(y)) = y$이다.

$D$를 $f(x)$를 포함하는 $Y$의 성분이라 하자. (1)에 의해 $f(C) \subseteq D$이다. 또 (1)을 연속함수 $g$와 $Y$의 성분 $D$, 그 점 $f(x)$에 쓰면 $g(D)$는 $g(f(x)) = x$를 포함하는 $X$의 성분 $C$에 포함된다. $y \in D$이면 $g(y) \in g(D) \subseteq C$이므로 $y = f(g(y)) \in f(C)$이다. 따라서 $D \subseteq f(C)$이고 $f(C) = D$이다.

$\Phi$. $C$가 $X$의 연결 성분이면 $C$는 그 점 $x$를 포함하는 성분이고(성분 (4)), 위에서 보인 것에 의해 $f(C)$는 $Y$의 연결 성분이다. $f(C)$는 $C$에서 하나로 정해지므로 $\Phi$는 $X$의 성분 전체의 집합에서 $Y$의 성분 전체의 집합으로의 함수이다. 단사. $C$, $C'$이 $X$의 성분이고 $f(C) = f(C')$이라 하자. $c \in C$이면 $f(c) \in f(C')$이므로 $f(c) = f(c')$인 $c' \in C'$이 있고, $c = g(f(c)) = g(f(c')) = c'$이므로 $c \in C'$이다. 곧 $C \subseteq C'$이고, 같은 방법으로 $C' \subseteq C$이다. 전사. $E$가 $Y$의 성분이라 하자. [[homeomorphism]]의 (3)의 (ii)에 의해 $g$는 위상동형사상이고 그 역함수는 $f$이므로, 위에서 보인 것을 $g$에 쓰면 $g(E)$는 $X$의 성분이다. $y \in E$이면 $y = f(g(y)) \in f(g(E))$이고, $x' \in g(E)$이면 $x' = g(y)$인 $y \in E$가 있어 $f(x') = y \in E$이다. 따라서 $f(g(E)) = E$이고 $\Phi(g(E)) = E$이다.

**(3).** $f : X \to Y$를 위상동형사상이라 하자. (2)의 $\Phi$는 $X$의 성분 전체의 집합에서 $Y$의 성분 전체의 집합으로의 전단사이다. $X$의 성분 전체의 집합이 원소를 $n$개 가지면 [[finite-set]]의 (F4)에 의해 $Y$의 성분 전체의 집합도 원소를 $n$개 갖는다. 거꾸로 $Y$의 쪽이 원소를 $n$개 가지면, (F3)에 의해 $\Phi$의 역관계는 전단사이므로 (F4)에 의해 $X$의 쪽도 원소를 $n$개 갖는다.

둘째 문장. $X \simeq Y$라 하자. $X$의 성분 전체의 집합이 원소를 $n$개 갖는 유한집합이면 첫 문장에 의해 $Y$의 쪽도 원소를 $n$개 가져 유한집합이고, $Y$의 쪽이 유한집합이면 같은 방법으로 $X$의 쪽도 유한집합이다. 그러므로 한쪽만 유한집합일 수 없다. 둘 다 유한집합이고 $X$의 쪽이 원소를 $m$개, $Y$의 쪽이 원소를 $n$개 가지면, 첫 문장에 의해 $Y$의 쪽은 원소를 $m$개도 가지므로 [[number-of-elements-is-unique]]의 (1)에 의해 $m = n$이다. 그러므로 원소의 개수가 다를 수 없다.

**(4).** $K$를 $(x_1, x_2)$를 포함하는 $X_1 \times X_2$의 성분이라 하자. 성분 (1)에 의해 $C_1$, $C_2$는 연결 부분집합이므로 [[product-of-connected-spaces]]의 (3)에 의해 $C_1 \times C_2$는 $X_1 \times X_2$의 연결 부분집합이다. 성분 (1)에 의해 $x_1 \in C_1$, $x_2 \in C_2$이므로 $(x_1, x_2) \in C_1 \times C_2$이고, 성분 (1)에 의해 $C_1 \times C_2 \subseteq K$이다.

[[maps-into-a-product]]의 (1)의 (i)에 의해 $\pi_1$, $\pi_2$는 연속이다. (1)을 $\pi_1$과 연결 부분집합 $K$, 그 점 $(x_1, x_2)$에 쓰면 $\pi_1(K)$는 $\pi_1(x_1, x_2) = x_1$을 포함하는 성분 $C_1$에 포함된다. 같은 방법으로 $\pi_2(K) \subseteq C_2$이다. $(a, b) \in K$이면 $a = \pi_1(a, b) \in C_1$이고 $b = \pi_2(a, b) \in C_2$이므로 $(a, b) \in C_1 \times C_2$이다. 따라서 $K \subseteq C_1 \times C_2$이고 $K = C_1 \times C_2$이다.
:::

## 예시와 반례

:::example[실수에서 한 점을 뺀 집합과 실수]
[[connected-components-examples]]의 (3)의 (iii)에 의해 $\mathbb{R} - \{0\}$의 연결 성분 전체의 집합은 $\{\{x : x < 0\}, \{x : 0 < x\}\}$이고 원소를 $2$개 갖습니다. $\mathbb{R}$은 [[connected-subsets-of-reals]]의 (3)에 의해 연결이고 공집합이 아니므로, [[connected-component]]의 (7)에 의해 연결 성분 전체의 집합이 $\{\mathbb{R}\}$이어서 원소를 $1$개 갖습니다. (3)에 의해 $\mathbb{R} - \{0\}$과 $\mathbb{R}$은 위상동형이 아닙니다.
:::

:::example[띠 두 개로 된 곱]
$X_1 = \mathbb{R} - \{0\}$, $X_2 = \mathbb{R}$이면 (4)에 의해 $X_1 \times X_2$의 성분은 $\{x : x < 0\} \times \mathbb{R}$과 $\{x : 0 < x\} \times \mathbb{R}$입니다. 점 $(-1, 5)$를 포함하는 성분은 $-1$을 포함하는 $X_1$의 성분 $\{x : x < 0\}$과 $5$를 포함하는 $X_2$의 성분 $\mathbb{R}$의 곱입니다. 또 $\mathbb{Q} \times \mathbb{Q}$의 성분은 [[connected-components-examples]]의 (5)에 의해 $\mathbb{Q}$의 성분이 모두 한 점 집합이므로 모두 한 점 집합 $\{q_1\} \times \{q_2\} = \{(q_1, q_2)\}$입니다.
:::

:::counterexample[성분의 개수를 지키지 않는 연속인 전단사]
(2)와 (3)에서 위상동형사상을 연속인 전단사로 바꿀 수 없습니다. $\mathbb{R}$에 이산위상을 준 공간에서 보통 위상의 $\mathbb{R}$로 가는 항등함수는, 정의역이 이산위상이므로 [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 연속이고 전단사입니다. 정의역의 성분은 [[connected-components-examples]]의 (1)에 의해 한 점 집합들이고, 공역의 성분은 $\mathbb{R}$ 하나뿐입니다. 성분 $\{0\}$의 상 $\{0\}$은 $0$을 포함하는 성분 $\mathbb{R}$에 포함되지만 그것과 같지 않습니다. 이것은 (1)의 포함이 등호가 아닐 수 있다는 예이기도 합니다.
:::

## 확인 질문

:::check[$f : X \to Y$가 연속이고 $Y$의 연결 성분이 모두 한 점 집합이면, $f$는 $X$의 각 연결 성분 위에서 어떤 함수인가?]
상수입니다. $C$가 $x$를 포함하는 $X$의 성분이면 (1)에 의해 $f(C)$는 $f(x)$를 포함하는 $Y$의 성분에 포함되고, 가정에 의해 그 성분은 $\{f(x)\}$입니다. 따라서 $C$의 모든 점 $c$에서 $f(c) = f(x)$입니다.
:::

:::check[$[0, 1]$과 $[0, 1] \cup [2, 3]$은 위상동형인가?]
위상동형이 아닙니다. $[0, 1]$은 구간이므로 연결이고 공집합이 아니어서 성분이 $[0, 1]$ 하나뿐입니다([[connected-component]]의 (7)). $Z = [0, 1] \cup [2, 3]$에서 $[0, 1] = Z \cap \{x : x < 3/2\}$와 $[2, 3] = Z \cap \{x : 3/2 < x\}$는 $Z$에서 열려 있고 서로소이며 합집합이 $Z$입니다. $[0, 1]$의 점의 성분은 연결인 $[0, 1]$을 포함하고, [[connected-space]]의 (4)의 (ii)에 의해 두 열린집합의 한쪽에 들므로 $[0, 1]$과 같습니다. $[2, 3]$도 같아서 $Z$의 성분 전체의 집합은 $\{[0, 1], [2, 3]\}$이고 원소를 $2$개 갖습니다. (3)에 의해 두 공간은 위상동형이 아닙니다.
:::
