---
title: 원환면
title_en: The Torus
aliases: [토러스, 정사각형의 마주 보는 변을 붙인 공간, 𝕋 × 𝕋, torus, gluing opposite sides of a square]
kind: theorem
field: topology
msc: ["54B15", "54B10"]
level: undergrad
summary: 원 𝕋 두 개의 곱공간 𝕋 × 𝕋 를 원환면이라 한다. 정사각형 [0, 1] × [0, 1] 에서 두 점의 각 좌표가 원 𝕋 로 같은 점에 가는 것을 동치로 보면, 마주 보는 변의 점이 짝지어지고 네 꼭짓점이 한 점이 되며, 그 몫공간은 원환면과 위상동형이다. 원환면은 콤팩트이고 경로연결인 하우스도르프 공간이다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, image-and-preimage, relation, equivalence-relation, equivalence-class, operation-on-equivalence-classes, real-order-axioms, order-properties-of-reals, interval, topological-space, subspace-topology, product-topology, continuous-map, homeomorphism, compact-space, closed-interval-is-compact, product-of-compact-spaces, hausdorff-space, metric-space-is-hausdorff, hausdorff-subspace-and-product, connected-space, path-connected-space, product-of-path-connected-spaces, unit-circle-parametrization, quotient-topology, quotient-map, open-or-closed-surjection-is-a-quotient-map, quotient-map-and-quotient-space, circle-from-interval]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 예 torus-example-gluing, content/homeomorphisms.tex:234–239"
    checked: original
    note: "출처는 X = [0, 1] × [0, 1] 위에 'x = y 이거나, x = (p, 0), y = (p, 1) 이거나, x = (0, p), y = (1, p) 이면 x ∼ y' 로 관계를 정하고, X/∼ 가 S¹ × S¹ 과 위상동형임을 보일 수 있다고만 적으며 증명은 [Mun §22] 로 미룬다(236). 적힌 그대로의 이 관계는 동치관계가 아니다. 0 < p < 1 이면 순서쌍 ((p, 1), (p, 0)) 은 세 경우 어디에도 들지 않아 대칭이 아니고, (0, 0) ∼ (0, 1) 과 (0, 1) ∼ (1, 1) 은 적혀 있지만 (0, 0) ∼ (1, 1) 은 적혀 있지 않아 추이적이지 않다. 이 항목은 관계를 함수 E 의 섬유로 정한다. 그러면 출처가 적은 쌍은 모두 묶이고, 대칭과 추이가 저절로 성립하며, 네 꼭짓점이 한 동치류가 된다((1)의 (iii)). 출처는 이어서(238) n 개의 S¹ 의 곱을 Tⁿ 으로 정의하고, 이 항목은 n = 2 의 곱 𝕋 × 𝕋 를 원환면이라 부른다. (2)와 (3)의 증명(콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전사)은 이 항목이 쓴 것이다. 예시 '변 위의 한 점과 그 짝'의 두 점은 출처의 관계가 적은 쌍 (p, 0), (p, 1) 의 하나이다. 확인 질문 '$Q$의 점 $(1, \\tfrac{1}{2})$의 동치류에는 원소가 몇 개 있는가?'의 동치류 {(0, 1/2), (1, 1/2)} 는 출처의 관계가 적은 쌍 (0, p), (1, p) 의 하나이다. 반례 '한 쌍의 변만 붙인 몫공간'처럼 정사각형의 변을 다른 방식으로 붙이면 다른 공간이 된다는 것은 출처의 예(256–258: 마주 보는 변을 다른 방식으로 붙여 사영평면과 클라인 병을 얻는 그림)와 같은 방향의 내용이다."
  - ref: fuglede-basic-topology
    loc: "Compactness 절의 Example(Tⁿ 은 콤팩트), content/compactness.tex:116–118; Connectedness 절의 Proposition(Sⁿ 과 Tⁿ 은 연결)의 증명, content/connectedness.tex:126–130"
    checked: original
    note: "출처는 S¹ 이 콤팩트이므로 곱에 관한 정리로 Tⁿ 이 콤팩트이고, S¹ 이 연결이면 곱 Tⁿ 도 연결이라고 적는다. (4)의 콤팩트와 연결은 같은 길이다. 경로연결은 이 항목이 곱의 경로연결로 보인 것이다. (4)의 하우스도르프는 출처 연습문제 1.12(content/exercises.tex:36: 두 하우스도르프 공간의 곱은 하우스도르프)를 𝕋 × 𝕋 에 쓴 경우이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 원환면 관계가 적힌 그대로 대칭·추이가 아님을 원문 대조, e 가 몫사상이라는 빈틈을 메운 길, 꼭짓점의 경계). 독립 검토 없음."
added: 2026-11-28
updated: 2027-01-01
---

:::statement
원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e_0 : [0, 1] \to \mathbb{T}$와 $[0, 1]$ 위의 관계 $\sim$(두 끝 $0$, $1$을 한 점으로 모으는 관계)은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이며, $s \in [0, 1]$의 $\sim$에 대한 동치류를 $[s]$로 쓴다. $\mathbb{T}$와 $[0, 1]$에는 그 항목의 위상을 주고, 두 공간의 곱집합에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 몫사상은 [[quotient-map|몫사상]], 몫공간은 [[quotient-topology|몫위상]], 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다.

**원환면.** 곱공간 $\mathbb{T} \times \mathbb{T}$를 **원환면**(torus)이라 한다.

**정사각형의 관계.** $Q = [0, 1] \times [0, 1]$로 쓰고, $(s, t) \in Q$에서의 값이 $E(s, t) = (e_0(s), e_0(t))$인 함수 $E : Q \to \mathbb{T} \times \mathbb{T}$를 쓴다. $Q$ 위의 관계 $\approx$를, $(s, t), (s', t') \in Q$에 대하여 $(s, t) \approx (s', t')$인 것이 정확히 $s \sim s'$이고 $t \sim t'$일 때로 정한다. 기호 $\approx$는 오른쪽 잉여류의 관계 $\approx_H$와 다른 것이다.

다음이 성립한다.

1. (관계와 동치류)
   - (i) $(s, t), (s', t') \in Q$에 대하여 $(s, t) \approx (s', t')$인 것은 정확히 $E(s, t) = E(s', t')$일 때이다.
   - (ii) $\approx$는 $Q$ 위의 동치관계이고, $(s, t) \in Q$의 동치류는 곱집합 $[s] \times [t]$이다.
   - (iii) 따라서 동치류는 다음 네 꼴이다. $0 < s < 1$이고 $0 < t < 1$이면 $\{(s, t)\}$이다. $0 < t < 1$이면 $\{(0, t), (1, t)\}$이고, $0 < s < 1$이면 $\{(s, 0), (s, 1)\}$이다. 네 꼭짓점은 한 동치류 $\{(0, 0), (0, 1), (1, 0), (1, 1)\}$를 이룬다.
2. (몫사상) $E : Q \to \mathbb{T} \times \mathbb{T}$는 연속인 전사이고, $Q$는 콤팩트이며 $\mathbb{T} \times \mathbb{T}$는 하우스도르프 공간이다. 따라서 $E$는 몫사상이다.
3. (정사각형으로 만든 원환면) 모든 $(s, t) \in Q$에서 $\bar E([(s, t)]) = E(s, t)$인 함수 $\bar E : Q/{\approx} \to \mathbb{T} \times \mathbb{T}$가 정확히 하나 있고, $\bar E$는 위상동형사상이다. 따라서 $Q/{\approx} \simeq \mathbb{T} \times \mathbb{T}$이다.
4. (원환면의 위상) 원환면 $\mathbb{T} \times \mathbb{T}$는 콤팩트이고, 경로연결이며, 따라서 연결이고, 하우스도르프 공간이다.
:::

:::english
The circle $\mathbb{T}$, the map $e_0 : [0, 1] \to \mathbb{T}$ and the relation $\sim$ on $[0, 1]$ (collapsing the two ends $0$, $1$ to a point) are those of gluing the ends of a closed interval into a circle, and $[s]$ denotes the $\sim$-class of $s \in [0, 1]$. Give $\mathbb{T}$ and $[0, 1]$ the topologies used there, and give products of two spaces the product topology.

**The torus.** The product space $\mathbb{T} \times \mathbb{T}$ is called the **torus**.

**The relation on the square.** Write $Q = [0, 1] \times [0, 1]$, and let $E : Q \to \mathbb{T} \times \mathbb{T}$ be the map with $E(s, t) = (e_0(s), e_0(t))$ for $(s, t) \in Q$. Define the relation $\approx$ on $Q$ by declaring, for $(s, t), (s', t') \in Q$, that $(s, t) \approx (s', t')$ exactly when $s \sim s'$ and $t \sim t'$. The symbol $\approx$ is not the right coset relation $\approx_H$.

The following hold.

1. (The relation and its classes)
   - (i) For $(s, t), (s', t') \in Q$, $(s, t) \approx (s', t')$ exactly when $E(s, t) = E(s', t')$.
   - (ii) $\approx$ is an equivalence relation on $Q$, and the class of $(s, t) \in Q$ is the product $[s] \times [t]$.
   - (iii) Hence the classes are of four kinds: $\{(s, t)\}$ if $0 < s < 1$ and $0 < t < 1$; $\{(0, t), (1, t)\}$ if $0 < t < 1$; $\{(s, 0), (s, 1)\}$ if $0 < s < 1$; and the four corners form one class $\{(0, 0), (0, 1), (1, 0), (1, 1)\}$.
2. (Quotient map) $E : Q \to \mathbb{T} \times \mathbb{T}$ is a continuous surjection, $Q$ is compact, and $\mathbb{T} \times \mathbb{T}$ is Hausdorff. Hence $E$ is a quotient map.
3. (The torus from a square) There is exactly one map $\bar E : Q/{\approx} \to \mathbb{T} \times \mathbb{T}$ with $\bar E([(s, t)]) = E(s, t)$ for all $(s, t) \in Q$, and $\bar E$ is a homeomorphism. Hence $Q/{\approx} \simeq \mathbb{T} \times \mathbb{T}$.
4. (Topology of the torus) The torus $\mathbb{T} \times \mathbb{T}$ is compact, path-connected, hence connected, and Hausdorff.
:::

## 직관

정사각형 종이를 말아 왼쪽 변과 오른쪽 변을 붙이면 원통이 되고, 원통의 위 끝 원과 아래 끝 원을 다시 붙이면 도넛의 겉면이 됩니다. 종이의 점이 $Q$의 점, 붙은 자리에서 한 점이 된 점들이 동치류에 맞습니다. 한 변을 붙이는 일은 한 좌표에서 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]을 하는 것이므로, 두 좌표에서 따로 그렇게 한 것이 $\approx$입니다. 그래서 몫공간은 원 둘의 곱 $\mathbb{T} \times \mathbb{T}$가 됩니다.

꼭짓점에서는 두 붙임이 겹칩니다. $(0, 0)$은 오른쪽 변을 붙일 때 $(1, 0)$과, 위 변을 붙일 때 $(0, 1)$과 묶이고, 그 둘을 거쳐 $(1, 1)$과도 묶입니다. 그래서 네 꼭짓점이 한 점이 됩니다((1)의 (iii)). 정사각형의 변을 한 쌍씩만 적어서는 이 마지막 묶임이 빠지기 쉽습니다. 이 항목은 관계를 $E$의 섬유로 정해, 묶여야 할 점이 모두 묶이게 합니다.

:::figure{name="torus" alt="왼쪽은 정사각형 Q이고 좌우의 변에는 화살표가 하나씩, 위아래의 주황 변에는 둘씩 있다. 오른쪽은 좌우의 변을 붙여 만든 관을 휘어 두 끝을 가까이 가져간 모습이다. 아래 변과 위 변의 같은 자리에 초록 점이 하나씩 있다."}
붙이는 정도를 $0$에서 $1$로 올리면 좌우의 변이 붙어 원통이 되고, $2$까지 올리면 위아래의 변도 붙어 원환면이 됩니다. 초록 점은 $\approx$로 묶이는 점들이며, $s$를 $0$이나 $1$로 옮기면 네 꼭짓점이 됩니다. 고무판처럼 늘이며 휘는 모양으로 그린 것이고, 속이 빈 점과 점선은 면에 가려진 부분입니다.
:::

## 증명

:::idea
두 좌표마다 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (2)를 쓰면 $\approx$가 $E$의 섬유의 관계와 같다. $E$는 두 몫사상 $e_0$을 성분마다 쓴 함수라 연속인 전사이고, 콤팩트 공간에서 하우스도르프 공간으로 가므로 몫사상이다.
:::

:::hint
(1)의 (ii): $(s', t') \approx (s, t)$인 것은 $s' \in [s]$이고 $t' \in [t]$라는 말입니다.
:::

:::proof
아래에서 "원 (2)"처럼 쓴 것은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호이다.

**(1).** (i) [[cartesian-product|곱집합]]의 순서쌍의 같음에 의해 $E(s, t) = E(s', t')$인 것은 정확히 $e_0(s) = e_0(s')$이고 $e_0(t) = e_0(t')$일 때이고, 원 (2)에 의해 이것은 정확히 $s \sim s'$이고 $t \sim t'$일 때, 곧 $(s, t) \approx (s', t')$일 때이다.

(ii) 원 (2)에 의해 $\sim$은 동치관계이다. 반사: $s \sim s$, $t \sim t$이므로 $(s, t) \approx (s, t)$이다. 대칭: $s \sim s'$, $t \sim t'$이면 $s' \sim s$, $t' \sim t$이다. 추이: $(s, t) \approx (s', t')$이고 $(s', t') \approx (s'', t'')$이면 $s \sim s'$, $s' \sim s''$에서 $s \sim s''$이고 $t \sim t'$, $t' \sim t''$에서 $t \sim t''$이므로 $(s, t) \approx (s'', t'')$이다. 따라서 $\approx$는 [[equivalence-relation|동치관계]]이다. $(s', t') \in Q$가 $(s, t)$의 동치류에 드는 것은 정확히 $(s', t') \approx (s, t)$, 곧 $s' \sim s$이고 $t' \sim t$일 때이며, [[equivalence-class|동치류]]의 정의에 의해 이것은 정확히 $s' \in [s]$이고 $t' \in [t]$, 곧 $(s', t') \in [s] \times [t]$일 때이다. $[s], [t] \subseteq [0, 1]$이므로 $[s] \times [t] \subseteq Q$이고, 두 집합은 같다.

(iii) 원 (2)에 의해 $0 < s < 1$이면 $[s] = \{s\}$이고, $[0] = [1] = \{0, 1\}$이다. [[order-properties-of-reals]]의 (1)의 (iii)과 (ii)에 의해 $[0, 1]$의 각 점은 $0$이거나 $1$이거나 $0$과 $1$ 사이에 있다. (ii)에 넣으면 $0 < s < 1$, $0 < t < 1$일 때 $\{s\} \times \{t\} = \{(s, t)\}$이고, $0 < t < 1$일 때 $\{0, 1\} \times \{t\} = \{(0, t), (1, t)\}$이며, $0 < s < 1$일 때 $\{s\} \times \{0, 1\} = \{(s, 0), (s, 1)\}$이고, 두 좌표가 모두 $0$이나 $1$이면 $\{0, 1\} \times \{0, 1\}$은 네 꼭짓점의 집합이다.

**(2).** [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)를 $q_1 = q_2 = e_0$에 쓰면 $E$는 그 항목의 $h$이다. 원 (1)의 (i)과 (iv)에 의해 $e_0$은 연속인 전사이므로, 같은 항목의 (5)의 (ii)에 의해 $E$는 연속이고 $E : Q \to \mathbb{T} \times \mathbb{T}$는 전사이다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[0, 1]$은 콤팩트이고, [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)에 의해 $Q$는 콤팩트이다. 원 (4)에 의해 $\mathbb{T}$는 하우스도르프 공간이고, [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (2)의 (i)에 의해 $\mathbb{T} \times \mathbb{T}$는 하우스도르프 공간이다. [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)에 의해 $E$는 몫사상이다.

**(3).** (1)의 (ii)에 의해 $\approx$는 동치관계이고, (1)의 (i)에 의해 $(s, t) \approx (s', t')$인 것은 정확히 $E(s, t) = E(s', t')$일 때이다. (2)에 의해 $E$는 연속인 전사이고 몫사상이므로, [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)에 의해 모든 $(s, t)$에서 $\bar E([(s, t)]) = E(s, t)$인 하나뿐인 함수 $\bar E$는 위상동형사상이고 $Q/{\approx} \simeq \mathbb{T} \times \mathbb{T}$이다.

**(4).** 원 (4)에 의해 $\mathbb{T}$는 콤팩트이고 경로연결이므로, [[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)에 의해 $\mathbb{T} \times \mathbb{T}$는 콤팩트이고, [[product-of-path-connected-spaces|두 경로연결 공간의 곱]]의 (1)에 의해 경로연결이며, [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결이다. 하우스도르프 공간이라는 것은 (2)에 있다.
:::

## 예시와 반례

:::example[변 위의 한 점과 그 짝]
$(\tfrac{1}{3}, 0)$의 동치류는 (1)의 (iii)에 의해 $\{(\tfrac{1}{3}, 0), (\tfrac{1}{3}, 1)\}$입니다. 실제로 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $e_0(0) = e_0(1) = 1$이므로 $E(\tfrac{1}{3}, 0) = (e_0(\tfrac{1}{3}), 1) = E(\tfrac{1}{3}, 1)$입니다. 반면 $(\tfrac{1}{3}, 0)$과 $(\tfrac{2}{3}, 1)$은 첫 좌표가 $\tfrac{1}{3} \ne \tfrac{2}{3}$이고 둘 다 $0$과 $1$ 사이에 있으므로 $\tfrac{1}{3} \sim \tfrac{2}{3}$이 아니어서 묶이지 않습니다. 꼭짓점이 아닌 변의 점은, 위아래 변이면 가로 위치가 같은 점과, 좌우 변이면 높이가 같은 점과만 짝지어집니다. 꼭짓점은 (1)의 (iii)대로 네 점이 함께 묶입니다.
:::

:::counterexample[한 쌍의 변만 붙인 몫공간]
$Q$ 위에서 첫째 좌표만 $\sim$으로 묶고 둘째 좌표는 그대로 두는 관계 $\approx'$, 곧 $(s, t) \approx' (s', t')$인 것이 정확히 $s \sim s'$이고 $t = t'$일 때인 관계를 생각합니다. 이 관계에서 $(0, 0)$과 $(0, 1)$은 $0 \ne 1$이므로 묶이지 않아 $\approx'$은 $\approx$와 다른 관계이고, 몫공간은 원통 $\mathbb{T} \times [0, 1]$과 위상동형입니다.

$h(s, t) = (e_0(s), t)$로 정한 $h : Q \to \mathbb{T} \times [0, 1]$은 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)에서 $q_1 = e_0$, $q_2$를 $[0, 1]$의 항등함수로 둔 함수입니다. 항등함수는 [[homeomorphism|위상동형사상]]의 (3)의 (i)에 의해 연속인 전사이므로 그 (5)의 (ii)에 의해 $h$는 연속인 전사입니다. 순서쌍의 같음과 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (2)에 의해 $h(s, t) = h(s', t')$인 것은 정확히 $(s, t) \approx' (s', t')$일 때이므로, $\approx'$은 $h$의 섬유의 관계와 같고 [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (1)에 의해 동치관계입니다. $Q$는 (2)에 의해 콤팩트이고, $[0, 1]$은 [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)과 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (1)에 의해 하우스도르프 공간이라 $\mathbb{T} \times [0, 1]$도 같은 항목의 (2)의 (i)에 의해 하우스도르프 공간입니다. 따라서 [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)에 의해 $h$는 몫사상이고, [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)에 의해 $Q/{\approx'} \simeq \mathbb{T} \times [0, 1]$입니다.
:::

## 확인 질문

:::check[$Q$의 점 $(1, \tfrac{1}{2})$의 동치류에는 원소가 몇 개 있는가?]
두 개입니다. $0 < \tfrac{1}{2} < 1$이므로 (1)의 (iii)에 의해 동치류는 $\{(0, \tfrac{1}{2}), (1, \tfrac{1}{2})\}$이고, $0 \ne 1$이므로 두 원소는 다릅니다. 이 동치류는 $\bar E$에 의해 원환면의 점 $(1, e_0(\tfrac{1}{2}))$로 갑니다.
:::

:::check[원환면에서 한 점 집합은 닫힌집합인가?]
닫힌집합입니다. (4)에 의해 원환면은 하우스도르프 공간이고, [[hausdorff-space]]의 (1)과 (2)에 의해 하우스도르프 공간은 $T_1$ 공간이라 한 점 집합이 닫힌집합입니다. 네 꼭짓점의 동치류 $P$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)의 $e(0) = 1$에 의해 $\bar E(P) = E(0, 0) = (1, 1)$을 만족하므로, (3)의 $\bar E$와 [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 몫공간 $Q/{\approx}$에서 $\{P\}$는 닫힌집합이고, [[quotient-topology|몫위상]]의 (5)의 (ii)에 의해 이것은 네 꼭짓점의 집합이 $Q$에서 닫혀 있다는 것과 같습니다.
:::
