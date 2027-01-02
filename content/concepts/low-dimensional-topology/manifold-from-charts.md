---
title: 차트로 다양체 만들기
title_en: "Building a Manifold from Charts"
aliases: ["매끄러운 다양체 보조정리", "차트 보조정리", "smooth manifold chart lemma"]
kind: proposition
field: low-dimensional-topology
msc: ["57R05", "58A05"]
level: grad
summary: "위상이 없는 집합을 유클리드 공간의 열린집합과 짝짓는 사상들이 매끄럽게 겹치면, 그것들을 모두 차트로 하는 위상과 매끄러운 구조가 하나뿐임을 증명한다. 하우스도르프 조건을 확인하는 두 방법을 함께 준다."
requires: [abstract-smooth-manifold, smooth-map-on-a-subset, topological-space, hausdorff-space, homeomorphism, continuous-map, countably-infinite-set, subspace-topology, euclidean-metric-on-rn]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Differentiable manifolds, 1-manifolds.tex:415–428; Topological manifolds, 1-manifolds.tex:153–174"
    checked: original
    note: "출처는 (가), (나), (다)와 (3)의 (i)의 조건을 함께 가정하고 구조가 꼭 하나 있다고 진술하며, 증명을 연습문제로 남긴다(425–428행). 이 항목은 위상에 관한 (1)과 구조에 관한 (2)를 나누고, 하우스도르프를 확인하는 방법으로 (3)의 (ii)를 더했다. 반례 '하우스도르프 조건을 뺀 경우'는 153–174행의 연습문제와 같은 대상이다."
  - ref: chua-differential-geometry
    loc: "Manifolds, dg.tex:201–223"
    checked: original
    note: "아틀라스가 집합 위의 위상을 정한다는 것이 다양체의 정의 바로 앞의 연습문제에 있다. (1)의 열린집합의 정의와 같다(221–223행). 반례 '하우스도르프 조건을 뺀 경우'는 201–215행의 예와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
차트와 아틀라스, 매끄러운 구조, $\mathbb{R}^0$의 약속은 [[abstract-smooth-manifold|매끄러운 다양체]]의 것이고, 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $m \ge 0$이 정수이고 $M$과 $\Lambda$가 집합이며, $\lambda \in \Lambda$마다 부분집합 $U_\lambda \subseteq M$과 단사 $x_\lambda : U_\lambda \to \mathbb{R}^m$이 있다고 하자. 다음 세 조건을 가정한다.

- (가) $x_\lambda(U_\lambda)$는 모두 $\mathbb{R}^m$의 열린집합이고, [[countably-infinite-set|가산]]인 $\Lambda_0 \subseteq \Lambda$가 있어 $U_\lambda$, $\lambda \in \Lambda_0$의 합집합이 $M$이다.
- (나) 모든 $\lambda, \mu \in \Lambda$에서 $x_\lambda(U_\lambda \cap U_\mu)$는 $\mathbb{R}^m$의 열린집합이다.
- (다) 모든 $\lambda, \mu \in \Lambda$에서 사상 $x_\mu \circ x_\lambda^{-1} : x_\lambda(U_\lambda \cap U_\mu) \to \mathbb{R}^m$은 매끄럽다.

다음이 성립한다.

1. (위상) 모든 $U_\lambda$가 열린집합이고 모든 $x_\lambda : U_\lambda \to x_\lambda(U_\lambda)$가 [[homeomorphism|위상동형사상]]인 $M$의 위상이 꼭 하나 있다. 이 위상에서 $O \subseteq M$이 열린집합인 것은 정확히 모든 $\lambda \in \Lambda$에서 $x_\lambda(O \cap U_\lambda)$가 $\mathbb{R}^m$의 열린집합일 때이다. $\Lambda$ 대신 $\Lambda_0$만 써도 같은 위상이다.
2. (구조) (1)의 위상이 [[hausdorff-space|하우스도르프]]이면, 모든 $(U_\lambda, x_\lambda)$를 차트로 갖는 $M$의 $m$차원 매끄러운 구조가 꼭 하나 있다.
3. (하우스도르프의 확인) 다음 둘 가운데 하나가 성립하면 (1)의 위상은 하우스도르프이다.
   - (i) $M$의 서로 다른 모든 두 점 $p$, $q$에 대하여, $p, q \in U_\lambda$인 $\lambda$가 있거나, $p \in U_\lambda$, $q \in U_\mu$, $U_\lambda \cap U_\mu = \emptyset$인 $\lambda$, $\mu$가 있다.
   - (ii) 하우스도르프 공간 $Z$와 단사 $P : M \to Z$가 있어, 모든 $\lambda \in \Lambda_0$에서 $P \circ x_\lambda^{-1} : x_\lambda(U_\lambda) \to Z$가 [[continuous-map|연속]]이다.
:::

:::english
Let $m \ge 0$, let $M$ and $\Lambda$ be sets, and for $\lambda \in \Lambda$ let $x_\lambda : U_\lambda \to \mathbb{R}^m$ be an injective map on a subset $U_\lambda \subseteq M$. Assume: (a) every $x_\lambda(U_\lambda)$ is open, and $M$ is the union of the $U_\lambda$ with $\lambda$ in some countable $\Lambda_0 \subseteq \Lambda$; (b) every $x_\lambda(U_\lambda \cap U_\mu)$ is open; (c) every $x_\mu \circ x_\lambda^{-1} : x_\lambda(U_\lambda \cap U_\mu) \to \mathbb{R}^m$ is smooth.

1. (Topology) There is exactly one topology on $M$ for which all $U_\lambda$ are open and all $x_\lambda$ are homeomorphisms onto their images. In it $O \subseteq M$ is open exactly when $x_\lambda(O \cap U_\lambda)$ is open in $\mathbb{R}^m$ for every $\lambda \in \Lambda$; using only $\lambda \in \Lambda_0$ gives the same topology.
2. (Structure) If this topology is Hausdorff, there is exactly one smooth structure of dimension $m$ on $M$ for which all $(U_\lambda, x_\lambda)$ are charts.
3. (Checking the Hausdorff property) The topology is Hausdorff if one of the following holds. (i) Any two distinct points $p, q$ lie in a common $U_\lambda$, or $p \in U_\lambda$ and $q \in U_\mu$ with $U_\lambda \cap U_\mu = \emptyset$. (ii) There are a Hausdorff space $Z$ and an injective $P : M \to Z$ such that $P \circ x_\lambda^{-1}$ is continuous for every $\lambda \in \Lambda_0$.
:::

## 직관

다양체를 정의하려면 먼저 위상을 주고, 그다음 차트를 주어야 합니다. 직선들의 집합이나 접벡터들의 집합에서는 차례를 바꾸는 편이 쉽습니다. 좌표를 어떻게 읽을지는 금방 알지만 위상은 바로 보이지 않기 때문입니다. 이 명제는 좌표만 정하면 위상이 저절로 정해진다고 말합니다. 좌표로 읽어서 열려 있는 집합을 열린집합이라 부르는 것 말고는 다른 길이 없습니다.

저절로 되지 않는 것은 하우스도르프라는 조건 하나입니다. (3)의 (i)은 두 점을 차트로 직접 가르는 방법이고, (ii)는 이미 아는 하우스도르프 공간으로 가는 연속 단사를 찾는 방법입니다. 점마다 좌표의 짝을 살피기 번거로운 집합에서는 (ii)가 편합니다.

## 증명

:::idea
열린집합을 (1)의 조건으로 정의하면 위상의 공리는 $x_\lambda$가 단사라는 것에서 나온다. $x_\lambda$가 위상동형사상이라는 것을 볼 때 (나)와 (다)를 쓴다. 한 차트에서 열려 있는 집합이 다른 차트로 읽어도 열려 있어야 하기 때문이다.
:::

:::hint
$V \subseteq x_\lambda(U_\lambda)$가 열린집합일 때 $x_\mu(x_\lambda^{-1}(V) \cap U_\mu)$를, 연속사상 $x_\lambda \circ x_\mu^{-1}$에 의한 $V$의 역상으로 써라.
:::

:::proof
**(1).** 모든 $\lambda \in \Lambda$에서 $x_\lambda(O \cap U_\lambda)$가 열린집합인 $O \subseteq M$ 전체를 $\mathcal{T}$라 하자. $x_\lambda(\emptyset) = \emptyset$이고 $x_\lambda(M \cap U_\lambda) = x_\lambda(U_\lambda)$는 (가)에 의해 열린집합이다. 합집합의 상은 상들의 합집합이고, $x_\lambda$가 단사이므로 $x_\lambda(O \cap O' \cap U_\lambda) = x_\lambda(O \cap U_\lambda) \cap x_\lambda(O' \cap U_\lambda)$이다. 따라서 $\mathcal{T}$는 [[topological-space|위상]]이다. (나)에 의해 모든 $U_\lambda$는 $\mathcal{T}$에 든다.

$\lambda$를 정하고 $x_\lambda : U_\lambda \to x_\lambda(U_\lambda)$를 보자. 이것은 전단사이다. $O \subseteq U_\lambda$가 열린집합이면 $x_\lambda(O)$는 정의에 의해 열린집합이므로 $x_\lambda$는 열린 사상이다. 거꾸로 $V \subseteq x_\lambda(U_\lambda)$가 열린집합이고 $\mu \in \Lambda$이면
$$
\begin{aligned}
&x_\mu\bigl(x_\lambda^{-1}(V) \cap U_\mu\bigr) \\
&\quad = \{b \in x_\mu(U_\lambda \cap U_\mu) : \\
&\qquad (x_\lambda \circ x_\mu^{-1})(b) \in V\}
\end{aligned}
$$
이다. (나)에 의해 $x_\mu(U_\lambda \cap U_\mu)$는 열린집합이고, (다)에 의해 $x_\lambda \circ x_\mu^{-1}$은 매끄러우므로 연속이다([[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (2)). 그러므로 이 집합은 열린집합이고 $x_\lambda^{-1}(V) \in \mathcal{T}$이다. 곧 $x_\lambda$는 연속이고, 위상동형사상이다.

유일성을 보자. $\mathcal{T}'$이 모든 $U_\lambda$가 열린집합이고 모든 $x_\lambda$가 위상동형사상인 위상이라 하자. $O \in \mathcal{T}'$이면 $O \cap U_\lambda$가 $U_\lambda$의 열린집합이므로 $x_\lambda(O \cap U_\lambda)$는 열린집합이고, 따라서 $O \in \mathcal{T}$이다. 거꾸로 모든 $\lambda \in \Lambda_0$에서 $x_\lambda(O \cap U_\lambda)$가 열린집합이면 $O \cap U_\lambda$는 $U_\lambda$의 열린집합이고 $\mathcal{T}'$의 원소이며, $O$는 (가)에 의해 이들의 합집합이므로 $O \in \mathcal{T}'$이다. 그래서 $\mathcal{T}' = \mathcal{T}$이다. 뒤의 논법을 $\mathcal{T}' = \mathcal{T}$에 쓰면 $\lambda \in \Lambda_0$에 대한 조건만으로 $O \in \mathcal{T}$가 되므로 마지막 문장도 성립한다.

**(2).** (1)에 의해 $(U_\lambda, x_\lambda)$는 모두 차트이다. (나), (다)를 $\lambda$, $\mu$의 차례를 바꾸어도 쓸 수 있으므로 $x_\mu \circ x_\lambda^{-1}$은 열린집합 사이의 매끄러운 미분동형이고, 차트들은 둘씩 매끄럽게 맞는다. 따라서 $\{(U_\lambda, x_\lambda) : \lambda \in \Lambda\}$는 아틀라스이고 $\{(U_\lambda, x_\lambda) : \lambda \in \Lambda_0\}$은 가산 아틀라스이다. [[abstract-smooth-manifold|매끄러운 다양체]]의 (1)에 의해 앞의 아틀라스를 포함하는 극대 아틀라스가 꼭 하나 있고, 그것은 가산 아틀라스를 포함하므로 매끄러운 구조이다.

**(3).** $p \ne q$라 하자. (i)의 첫째 경우에는 $x_\lambda(p) \ne x_\lambda(q)$이므로 $x_\lambda(U_\lambda)$에 포함되는 서로소인 열린집합 $V \ni x_\lambda(p)$, $W \ni x_\lambda(q)$가 있고, $x_\lambda^{-1}(V)$와 $x_\lambda^{-1}(W)$는 $M$의 서로소인 열린집합이다. 둘째 경우에는 $U_\lambda$와 $U_\mu$가 두 점을 가른다. (ii)를 가정하면 $P$는 열린집합 $U_\lambda$, $\lambda \in \Lambda_0$ 위에서 연속사상 $P \circ x_\lambda^{-1}$과 $x_\lambda$의 합성이고 이들이 $M$을 덮으므로 연속이다. $P(p) \ne P(q)$를 가르는 $Z$의 서로소인 열린집합의 역상이 $p$와 $q$를 가른다.
:::

## 예시와 반례

:::example[평면의 직선 전체]
$\mathbb{R}^2$의 직선 전체의 집합을 $M$이라 합시다. 원점을 지날 필요는 없습니다. 수직이 아닌 직선 $\{(s, t) : t = as + b\}$를 $(a, b)$로 보내는 단사 $x_1$과, 수평이 아닌 직선 $\{(s, t) : s = ct + d\}$를 $(c, d)$로 보내는 단사 $x_2$를 둡니다. 둘의 상은 $\mathbb{R}^2$이고, 겹치는 곳은 $a \ne 0$인 곳이며, $t = as + b$를 $s$에 대해 풀면
$$
(x_2 \circ x_1^{-1})(a, b) = \Bigl(\frac{1}{a},\ -\frac{b}{a}\Bigr)
$$
입니다. 이 식은 두 번 합성하면 항등사상이 되므로 거꾸로의 좌표 바꾸기도 같은 식입니다. (가), (나), (다)가 성립합니다. 서로 다른 두 직선 가운데 하나가 수직이고 다른 하나가 수평일 때만 한 차트에 함께 들지 않습니다. 수평선은 $x_1$에서 $a = 0$이고 수직선은 $x_2$에서 $c = 0$입니다. $|a| < 1$인 직선들과 $|c| < 1$인 직선들은, 겹치는 곳에서 $c = 1/a$이므로 만나지 않습니다. $x_1$과 $x_2$를 이 두 집합으로 줄인 사상을 함께 쓰면 (3)의 (i)이 성립하고, $M$은 $2$차원 다양체가 됩니다.
:::

:::counterexample[하우스도르프 조건을 뺀 경우]
[[abstract-smooth-manifold|매끄러운 다양체]]의 정의에서 하우스도르프를 빼면 허용될 집합을 봅시다. $M = (\mathbb{R} - \{0\}) \cup \{a, b\}$이고 $x_a$, $x_b$가 $t \ne 0$을 $te_1$로, 각각 $a$와 $b$를 $0$으로 보내는 사상이라 합시다. $U_a = M - \{b\}$, $U_b = M - \{a\}$이고 (가), (나), (다)는 성립하므로 (1)의 위상은 있습니다. 그러나 $a$와 $b$는 한 차트에 함께 들지 않고 $U_a \cap U_b = \mathbb{R} - \{0\} \ne \emptyset$입니다. $a$의 근방과 $b$의 근방은 늘 만나므로 이 위상은 하우스도르프가 아니고 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[(다)에서 $x_\mu \circ x_\lambda^{-1}$의 역함수가 매끄럽다는 것을 따로 가정하지 않아도 되는 까닭은 무엇인가?]
(다)는 모든 순서쌍 $(\lambda, \mu)$에 대한 가정입니다. $\lambda$와 $\mu$를 바꾸면 $x_\lambda \circ x_\mu^{-1}$이 매끄럽다는 말이 되고, 이것이 바로 역함수입니다. 한쪽 차례에 대해서만 가정하면 $t^3$처럼 역이 매끄럽지 않은 경우를 막지 못합니다.
:::

:::check[(가)에서 가산이라는 말을 빼면 (1), (2), (3) 가운데 무엇이 달라지는가?]
(1)과 (3)의 증명은 $U_\lambda$들이 $M$을 덮는다는 것만 쓰므로 그대로 성립합니다. (2)에서는 극대 아틀라스는 얻지만 그것이 가산 아틀라스를 포함한다고 할 수 없습니다. 이산위상을 준 $\mathbb{R}$의 한 점 집합들이 그런 보기입니다.
:::
