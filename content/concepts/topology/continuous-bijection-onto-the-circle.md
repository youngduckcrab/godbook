---
title: 원으로 가는 위상동형이 아닌 연속 전단사
title_en: A Continuous Bijection onto the Circle That Is Not a Homeomorphism
aliases: [반열린구간에서 원으로 가는 연속 전단사, 몫사상이 아닌 연속 전단사, continuous bijection onto the circle, not a quotient map]
kind: proposition
field: topology
msc: ["54C10", "54B15"]
level: undergrad
summary: 실수 t 를 exp(2πit) 로 보내는 함수를 반열린구간 [0, 1) 로 제한한 것은 원 𝕋 로 가는 연속 전단사이지만, [0, 1/2) 의 상이 𝕋 에서 열려 있지 않으므로 열린 사상이 아니고 위상동형사상도 몫사상도 아니다. 𝕋 는 콤팩트이고 [0, 1) 은 콤팩트가 아니므로 [0, 1) 과 𝕋 는 위상동형이 아니다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, metric-space-examples, open-ball, open-set-in-metric-space, open-and-closed-sets-of-reals, topological-space, standard-topology-on-reals, subspace-topology, continuous-map, subspace-and-continuity, homeomorphism, compact-space, continuous-image-of-compact, heine-borel-on-reals, unit-circle-parametrization, quotient-topology, quotient-map, circle-from-interval]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The n-dimensional sphere 절의 예 not-quotient-map, content/homeomorphisms.tex:141–146"
    checked: original
    note: "출처는 f(x) = (cos(2πx), sin(2πx)) 로 정한 f : [0, 1) → S¹ 이 전단사이고, ℝ 에서 ℝ² 로 가는 같은 식의 함수를 제한하고 Lemma universal-inclusion-lemma 를 써서 연속이라고 적는다(143). 이어서 U = [0, 1/2) 은 [0, 1) 에서 열려 있지만(출처는 여기서 부분공간의 열린집합에 관한 예 weird-opens-subspace-example, content/topological-spaces.tex:374–377 을 가리킨다) f(U) 는 S¹ 에서 열려 있지 않다고 적고, 이것은 직관으로 분명하지만 엄밀한 증명이 필요하다며 독자에게 증명을 만들어 보라고 하며, 그래서 f 는 연속인 전단사이지만 위상동형사상이 아니라고 적는다(145). 이 항목의 (1)과 (2)가 그 내용이고, (2)의 증명은 이 항목이 쓴 것이다(1 = e(0) 의 역상에 0 을 품는 열린구간이 있어 1 에 가까운 t 의 값 e(t) 가 상에 들어야 한다는 것으로 모순을 낸다). 출처의 이 예는 꼬리표가 not-quotient-map 이지만 본문(145)이 맺는 결론은 위상동형사상이 아니라는 것이다. (3)은 몫사상이 아니라는 것을 진술하고 quotient-map 의 (4)의 (ii)로 보인다. (4)는 콤팩트성으로 보인 것이다. 확인 질문 '$e_1$의 역함수는 연속인가?'의 답은 출처의 결론(위상동형사상이 아니다)을 역함수의 연속으로 다시 쓴 것이다."
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 예 circle-from-interval, content/homeomorphisms.tex:225–228"
    checked: original
    note: "출처는 [0, 1] 에서 S¹ 로 가는 같은 식의 함수에서는 0 이 열린집합의 역상에 들면 1 도 든다는 것 때문에 예 not-quotient-map 과 같은 문제가 생기지 않는다고 적는다. 예시 '닫힌구간으로 넓히면 몫사상이 된다'가 견주는 것과 같은 대비이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 원환면 관계가 적힌 그대로 대칭·추이가 아님을 원문 대조, e 가 몫사상이라는 빈틈을 메운 길, 꼭짓점의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$와 그 제한 $e_0 : [0, 1] \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이며, $\mathbb{T}$와 $\mathbb{R}$의 부분집합의 위상도 그 항목과 같이 준다. 반열린구간 $[0, 1)$, $[0, \tfrac{1}{2})$는 [[interval]]의 것이고, 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이다. 열린 사상과 위상동형사상, $\simeq$는 [[homeomorphism|위상동형사상]]의 것이고, 몫사상은 [[quotient-map|몫사상]]의 것이며, 콤팩트는 [[compact-space]]의 것이다.

$e$를 $[0, 1)$로 제한하고 공역을 $\mathbb{T}$로 둔 함수를 $e_1 : [0, 1) \to \mathbb{T}$로 쓴다. 곧 $0 \le t < 1$이면 $e_1(t) = e(t)$이다.

1. (연속인 전단사) $e_1 : [0, 1) \to \mathbb{T}$는 연속인 전단사이다.
2. (열린 사상이 아니다) $U = [0, \tfrac{1}{2})$는 $[0, 1)$에서 열린집합이지만 $e_1(U)$는 $\mathbb{T}$에서 열린집합이 아니다. 따라서 $e_1$은 열린 사상이 아니고 위상동형사상이 아니다.
3. (몫사상이 아니다) $e_1$은 몫사상이 아니다.
4. (위상동형이 아니다) $[0, 1)$과 $\mathbb{T}$는 위상동형이 아니다. 곧 $[0, 1)$에서 $\mathbb{T}$로의 위상동형사상은 없다.
:::

:::english
The circle $\mathbb{T}$, the map $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, and its restriction $e_0 : [0, 1] \to \mathbb{T}$ are those of gluing the ends of a closed interval into a circle, and $\mathbb{T}$ and the subsets of $\mathbb{R}$ carry the same topologies as there.

Let $e_1 : [0, 1) \to \mathbb{T}$ be the restriction of $e$ to $[0, 1)$ with codomain $\mathbb{T}$; that is, $e_1(t) = e(t)$ for $0 \le t < 1$.

1. (Continuous bijection) $e_1 : [0, 1) \to \mathbb{T}$ is a continuous bijection.
2. (Not an open map) $U = [0, \tfrac{1}{2})$ is open in $[0, 1)$, but $e_1(U)$ is not open in $\mathbb{T}$. Hence $e_1$ is not an open map and not a homeomorphism.
3. (Not a quotient map) $e_1$ is not a quotient map.
4. (Not homeomorphic) $[0, 1)$ and $\mathbb{T}$ are not homeomorphic; that is, there is no homeomorphism from $[0, 1)$ to $\mathbb{T}$.
:::

## 직관

$e_1$은 $[0, 1)$을 원에 겹치지 않게 꼭 한 번 감습니다. 그래서 점끼리는 하나씩 짝지어지지만, 이음매가 보이지 않게 숨어 있습니다. $t$가 $1$에 가까워지면 $e_1(t)$는 원 위에서 $1 = e_1(0)$에 가까워지는데, $[0, 1)$ 안에서 $t$와 $0$은 멀리 떨어져 있습니다. 원 위에서 이웃한 점이 구간 위에서는 양 끝으로 갈라져 있는 것입니다.

$U = [0, \tfrac{1}{2})$은 $0$을 품는 열린집합이지만 $1$에 가까운 $t$를 품지 않습니다. 그래서 $e_1(U)$는 점 $1$을 품으면서 $1$의 한쪽 옆의 점들을 품지 못하고, 원에서 열려 있을 수 없습니다((2)). 비유하자면 끈의 한쪽 끝을 고리에 대고 감았을 때, 끝 근처의 짧은 토막은 고리 위에서 이음매의 한쪽에만 놓이고 다른 쪽은 끈의 반대쪽 끝이 차지합니다. 끈의 짧은 토막이 $U$에, 고리의 이음매 둘레가 $1$의 근방에 맞습니다.

[[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (i)은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전단사가 위상동형사상이라고 합니다. $\mathbb{T}$는 하우스도르프 공간이므로, 이 예에서 빠진 것은 정의역 $[0, 1)$의 콤팩트성입니다.

## 증명

:::idea
$e_1(U)$가 열려 있으면 $e$의 연속에 의해 $0$의 둘레의 음수 $t$까지 $e(t) \in e_1(U)$가 된다. 그런데 $e(t) = e(t + 1)$이고 $t + 1$은 $1$에 가까워 $U$에 들지 않으므로, $[0, 1)$ 위에서 $e$가 단사라는 것과 어긋난다. (4)는 콤팩트성으로 가른다.
:::

:::hint
(2): $e_1(U)$가 열려 있다고 하면 $W = e^{-1}(e_1(U))$는 $0$을 품는 $\mathbb{R}$의 열린집합입니다. $W$에 드는 음수 $t$에서 $e(t) = e(t + 1)$을 보십시오.
:::

:::hint
(4): 위상동형사상이 있으면 그 역함수는 $\mathbb{T}$에서 $[0, 1)$로 가는 연속인 전사입니다.
:::

:::proof
아래에서 "원 (1)"처럼 쓴 것은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이고, "순서 (8)"은 [[order-properties-of-reals]]의 번호이다.

**(1).** 원 (1)의 (i)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 그 제한 $e_1$은 연속이다. 원 (1)의 (iii)을 $a = 0$에 쓰면 $e_1$은 전단사이다.

**(2).** **$U$는 열려 있다.** [[open-and-closed-sets-of-reals]]의 (1)과 [[standard-topology-on-reals]]의 (5)에 의해 $L = \{x \in \mathbb{R} : x < \tfrac{1}{2}\}$은 $\mathbb{R}$에서 열린집합이다. $[0, 1)$의 원소 $t$가 $U$에 드는 것은 정확히 $t < \tfrac{1}{2}$일 때이므로($\tfrac{1}{2} < 1$, 순서 (8)과 순서 (1)의 (v)) $U = L \cap [0, 1)$이고, [[subspace-topology]]의 부분공간 위상의 정의에 의해 $U$는 $[0, 1)$에서 열린집합이다.

**$e_1(U)$는 열려 있지 않다.** $e_1(U)$가 $\mathbb{T}$에서 열린집합이라 하자. $e$가 연속이므로 [[continuous-map|위상공간 사이의 연속함수]]의 정의에 의해 $W = e^{-1}(e_1(U))$는 $\mathbb{R}$에서 열린집합이다. $0 \in U$이므로 $e(0) = e_1(0) \in e_1(U)$이고 $0 \in W$이다. [[standard-topology-on-reals]]의 (5)에 의해 $W$는 보통 거리에서 열린집합이므로 [[open-set-in-metric-space]]의 정의에 의해 $B(0, r) \subseteq W$인 실수 $r > 0$이 있고, [[open-ball]]의 (5)에 의해 $B(0, r) = (-r, r)$이다.

실수 $t$를 다음과 같이 정한다. $r \le \tfrac{1}{2}$이면 $t = -\tfrac{r}{2}$, $\tfrac{1}{2} < r$이면 $t = -\tfrac{1}{4}$로 둔다. 어느 경우에도 $-r < t < 0$이고 $-\tfrac{1}{4} \le t$이다. 앞의 경우 순서 (8)에 의해 $0 < \tfrac{r}{2} < r$이고, $r \le \tfrac{1}{2}$에 순서 (4)의 (iii)을 $c = \tfrac{1}{2}$로 쓰면 $\tfrac{r}{2} \le \tfrac{1}{4}$이므로, 순서 (3)의 (iii)과 (ii)에 의해 $-r < -\tfrac{r}{2} < 0$이고 $-\tfrac{1}{4} \le -\tfrac{r}{2}$이다. 뒤의 경우 순서 (8)에 의해 $0 < \tfrac{1}{4} < \tfrac{1}{2} < r$이므로 순서 (3)의 (iii)과 (ii)에 의해 $-r < -\tfrac{1}{4} < 0$이다.

$-r < t < r$이므로 $t \in W$이고, $e(t) \in e_1(U)$이다. 곧 $e(t) = e_1(u) = e(u)$인 $u \in U$가 있다. 한편 원 (1)의 (ii)에 의해 $e(t + 1) = e(t)$이다. 순서 (2)의 (ii)에 의해 $-\tfrac{1}{4} \le t < 0$에서 $\tfrac{3}{4} \le t + 1 < 1$이므로 $t + 1 \in [0, 1)$이고, $u \in U \subseteq [0, 1)$이다. $e_1(u) = e(u) = e(t) = e(t + 1) = e_1(t + 1)$이고 (1)에 의해 $e_1$은 단사이므로 $u = t + 1$이다. 그런데 $u < \tfrac{1}{2} < \tfrac{3}{4} \le t + 1$이므로 순서 (1)의 (v)와 (i)에 의해 $u \ne t + 1$이다. 모순이므로 $e_1(U)$는 $\mathbb{T}$에서 열린집합이 아니다.

따라서 [[homeomorphism|위상동형사상]]의 열린 사상의 정의에 의해 $e_1$은 열린 사상이 아니다. (1)에 의해 $e_1$은 연속인 전단사이므로, [[homeomorphism|위상동형사상]]의 (1)에 의해 $e_1$은 위상동형사상이 아니다.

**(3).** $e_1$이 몫사상이라면, (1)에 의해 단사이므로 [[quotient-map|몫사상]]의 (4)의 (ii)에 의해 위상동형사상이 되어 (2)와 어긋난다.

**(4).** $h : [0, 1) \to \mathbb{T}$가 위상동형사상이라 하자. [[homeomorphism|위상동형사상]]의 (3)의 (ii)에 의해 역함수 $h^{-1} : \mathbb{T} \to [0, 1)$도 위상동형사상이고, 특히 연속인 전사이다. 원 (4)에 의해 $\mathbb{T}$는 콤팩트이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $[0, 1)$은 콤팩트, 곧 [[compact-space]]의 정의에 의해 $\mathbb{R}$의 콤팩트 부분집합이다. 그런데 [[heine-borel-on-reals|실수의 하이네–보렐 정리]]의 (3)의 (iii)에 의해 $[0, 1)$은 $\mathbb{R}$의 콤팩트 부분집합이 아니다. 모순이므로 그런 $h$는 없다.
:::

## 예시와 반례

:::example[닫힌구간으로 넓히면 몫사상이 된다]
정의역을 $[0, 1]$로 넓힌 $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (3)에 의해 몫사상입니다. 대신 $e_0(0) = 1 = e_0(1)$이어서 단사가 아닙니다(같은 항목의 (1)의 (ii)). $e_1$은 단사이지만 몫사상이 아니고, $e_0$은 몫사상이지만 단사가 아닙니다. $e_0$에서는 $1$을 품는 $V \subseteq \mathbb{T}$의 역상 $e_0^{-1}(V)$가 $0$과 $1$을 함께 원소로 갖습니다. 출처는 이것을 반열린구간의 예와 같은 문제가 생기지 않는 까닭으로 들고, 이 사이트의 증명은 $[0, 1]$의 콤팩트성으로 몫사상임을 보입니다.
:::

## 확인 질문

:::check[(2)의 $U$는 $e_1$에 대하여 포화된 집합인가?]
그렇습니다. $e_1$은 단사이므로 [[quotient-topology|몫위상]]의 (4)의 (v)에 의해 $[0, 1)$의 모든 부분집합이 $e_1$에 대하여 포화된 집합입니다. 그래서 $U$는 포화된 열린집합인데 상 $e_1(U)$가 열려 있지 않습니다. $e_1$이 몫사상이라면 [[quotient-map|몫사상]]의 (2)의 (ii)에 의해 이 상은 열려 있어야 하므로, 이것으로도 (3)이 나옵니다.
:::

:::check[$e_1$의 역함수는 연속인가?]
아닙니다. [[homeomorphism|위상동형사상]]의 (1)에 의해 전단사 $e_1$의 역함수가 연속인 것은 정확히 $e_1$이 열린 사상일 때이고, (2)에 의해 $e_1$은 열린 사상이 아닙니다. 역함수는 원 위의 점에 $[0, 1)$ 안의 "몇 분의 몇 바퀴"를 주는 함수인데, 예컨대 점 $1 = e_1(0)$에서의 값은 $0$이고 점 $e_1(\tfrac{7}{8})$에서의 값은 $\tfrac{7}{8}$입니다.
:::
