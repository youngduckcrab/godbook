---
title: 안쪽은 원판과 위상동형이다
title_en: The Inside of a Simple Closed Curve Is Homeomorphic to a Disc
aliases: [조르당 곡선의 안쪽, 조르당 영역, 단순 닫힌 곡선의 안쪽은 단일연결이다, 안쪽과 바깥쪽을 뒤집기, Jordan domain, interior of a Jordan curve is simply connected]
kind: theorem
field: algebraic-topology
msc: ["57N05", "30C20", "54D05"]
level: undergrad
summary: 단순 닫힌 곡선의 안쪽은 공집합이 아닌 단일연결 영역이어서 단위 원판과 쌍정칙이고 위상동형이다. 바깥쪽은 단일연결이 아니다. 안쪽의 점 a 에서 1/(z − a) 로 옮기면 안쪽과 바깥쪽의 역할이 바뀐다. 단일연결 영역에 든 단순 닫힌 곡선은 안쪽도 그 영역에 든다.
requires: [complex-plane-as-metric-space, simple-closed-curve, jordan-curve-theorem, zero-derivative-on-a-region, simply-connected-space, biholomorphic-function, homeomorphism, contractible-space, complement-criterion-for-simple-connectedness, characterizations-of-simply-connected-regions, union-of-connected-sets, separation-by-a-compact-plane-set, continuity-of-complex-operations, continuous-image-of-connected, closure-in-a-metric-space, continuous-logarithm, open-connected-sets-are-path-connected, locally-path-connected-space, winding-number-of-a-simple-closed-curve]
proof: full
sources:
  - ref: isabelle-hol-complex-analysis
    loc: "simply_connected_inside_simple_path, Riemann_Mapping.thy:1398–1402; subset_simply_connected_imp_inside_subset, Riemann_Mapping.thy:1187–1191; simply_connected_eq_biholomorphic_to_disc, Riemann_Mapping.thy:757–762"
    checked: original
    note: "출처의 앞의 것은 단순한 경로(끝점이 같을 수도 있다)의 상이 둘러싼 부분 inside 가 단일연결이라는 진술이고, 조르당 곡선 정리와 경계에 의한 단일연결의 판정으로 증명한다. 이 항목의 (1)은 단순 닫힌 곡선의 경우를 여집합에 의한 판정으로 증명한다. 둘째 것은 단일연결인 열린집합 A 의 부분집합 B 에 대하여 B 의 여집합의 유계인 성분이 모두 A 에 든다는 진술로, 이 항목의 (4)는 B 가 단순 닫힌 곡선인 경우이다. 셋째 것은 열린집합 S 가 단일연결인 것과, S 가 공집합이거나 평면 전체이거나 단위 원판과 서로 역인 정칙함수의 쌍으로 이어지는 것이 같다는 진술이고, 이 항목의 (1)의 둘째 문장은 그 가운데 단일연결에서 쌍정칙을 얻는 방향을 안쪽에 쓴 것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Lemma 7.17 의 증명 (p.226)"
    checked: original
    note: "출처는 주기 궤도의 안쪽에 고정점이 있다는 보조정리의 증명 첫머리에서, 조르당 곡선 정리에 의해 안쪽이 단일연결이고 따라서 리만 사상 정리에 의해 단위 원판과 등각 동치라고 적는다. 단일연결이라는 것의 증명은 그 자리에 적지 않는다. 이 항목의 (1)이 그 진술의 증명이다."
  - ref: lebl-guide-complex-analysis
    loc: "4.3절 Simply connected domains, Exercise 4.3.4, 4.3.5 (p.103)"
    checked: original
    note: "Exercise 4.3.5 는 공집합이 아닌 콤팩트 집합 K 에 대하여 ℂ ∖ K 의 유계가 아닌 성분이 단일연결이 아님을 보이는 문제이고, 이 항목의 (2)는 K 가 단순 닫힌 곡선인 경우이다. Exercise 4.3.4 는 영역 U 가 원을 포함하고 그 원의 안에 U 밖의 점이 있으면 U 가 단일연결이 아님을 보이는 문제이고, 이 항목의 (4)를 원에 쓴 것과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을 준다. $\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이고, 안쪽 $\operatorname{ins}(\mathcal{J})$와 바깥쪽 $\operatorname{outs}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 단일연결은 [[simply-connected-space|단일연결 공간]], 쌍정칙과 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], 위상동형은 [[homeomorphism|위상동형사상]], 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다.

1. (안쪽) $\operatorname{ins}(\mathcal{J})$는 공집합이 아니고 $\mathbb{C}$가 아닌 단일연결 영역이다. 따라서 $\operatorname{ins}(\mathcal{J})$는 $\mathbb{D}$와 쌍정칙이고 위상동형이며, 축약가능하다.
2. (바깥쪽) $\operatorname{outs}(\mathcal{J})$는 영역이지만 단일연결이 아니다.
3. (안팎을 뒤집기) $a \in \operatorname{ins}(\mathcal{J})$이고 $\mathcal{J}^* = \{1/(z - a) : z \in \mathcal{J}\}$라 하자. $\mathcal{J}^*$는 단순 닫힌 곡선이고, $z \in \mathbb{C} - \mathcal{J}$, $z \ne a$에 대하여 $1/(z - a)$는 $z \in \operatorname{outs}(\mathcal{J})$이면 $\operatorname{ins}(\mathcal{J}^*)$에, $z \in \operatorname{ins}(\mathcal{J})$이면 $\operatorname{outs}(\mathcal{J}^*)$에 든다. 더 정확히
   $$
   \begin{aligned}
   &\operatorname{ins}(\mathcal{J}^*) = \{0\} \\
   &\quad \cup \{1/(z - a) : z \in \operatorname{outs}(\mathcal{J})\}, \\
   &\operatorname{outs}(\mathcal{J}^*) = \{1/(z - a) : \\
   &\quad z \in \operatorname{ins}(\mathcal{J}),\ z \ne a\}
   \end{aligned}
   $$
   이다.
4. (단일연결 영역에 든 곡선) $U$가 $\mathbb{C}$의 단일연결 영역이고 $\mathcal{J} \subseteq U$이면 $\operatorname{ins}(\mathcal{J}) \subseteq U$이다.
:::

:::english
The set $\mathbb{C}$ carries the metric topology of the entry on the complex plane as a metric space. Let $\mathcal{J}$ be a simple closed curve, with inside $\operatorname{ins}(\mathcal{J})$ and outside $\operatorname{outs}(\mathcal{J})$ as in the Jordan curve theorem. Regions, simple connectedness, biholomorphic sets, the unit disc $\mathbb{D}$, homeomorphisms and contractibility are as in their entries.

1. (Inside) $\operatorname{ins}(\mathcal{J})$ is a nonempty simply connected region different from $\mathbb{C}$. Hence it is biholomorphic and homeomorphic to $\mathbb{D}$, and contractible.
2. (Outside) $\operatorname{outs}(\mathcal{J})$ is a region, but it is not simply connected.
3. (Turning inside out) Let $a \in \operatorname{ins}(\mathcal{J})$ and $\mathcal{J}^* = \{1/(z - a) : z \in \mathcal{J}\}$. Then $\mathcal{J}^*$ is a simple closed curve, and for $z \in \mathbb{C} - \mathcal{J}$ with $z \ne a$ the point $1/(z - a)$ lies in $\operatorname{ins}(\mathcal{J}^*)$ if $z \in \operatorname{outs}(\mathcal{J})$ and in $\operatorname{outs}(\mathcal{J}^*)$ if $z \in \operatorname{ins}(\mathcal{J})$. More precisely,
   $$
   \begin{aligned}
   &\operatorname{ins}(\mathcal{J}^*) = \{0\} \\
   &\quad \cup \{1/(z - a) : z \in \operatorname{outs}(\mathcal{J})\}, \\
   &\operatorname{outs}(\mathcal{J}^*) = \{1/(z - a) : \\
   &\quad z \in \operatorname{ins}(\mathcal{J}),\ z \ne a\}.
   \end{aligned}
   $$
4. (Curves in a simply connected region) If $U$ is a simply connected region in $\mathbb{C}$ and $\mathcal{J} \subseteq U$, then $\operatorname{ins}(\mathcal{J}) \subseteq U$.
:::

## 직관

조르당 곡선 정리는 안쪽이 연결이고 유계라는 것까지만 말합니다. 곡선이 몹시 구불구불하면 안쪽이 어떤 모양인지는 그것만으로 알 수 없습니다. (1)은 모양이 하나뿐이라고 말합니다. 늘이고 구부려 펴면 언제나 둥근 원판입니다. 게다가 펴는 일을 정칙함수로 할 수 있습니다.

까닭은 안쪽에 구멍이 없다는 것입니다. 안쪽을 뺀 나머지는 바깥쪽에 곡선을 붙인 것이고, 바깥쪽의 폐포이므로 한 덩어리입니다. 앞 항목의 판정에 의해 안쪽은 단일연결이고, 나머지는 리만 사상 정리가 합니다.

(3)의 $1/(z - a)$는 평면을 $a$에서 뒤집습니다. $a$ 가까이의 점은 멀리 가고, 멀리 있는 점은 $0$ 가까이 옵니다. 그래서 곡선의 안과 밖이 바뀝니다. 바깥쪽에 관한 문제를 안쪽에 관한 문제로 옮길 때 쓰는 방법입니다. 바깥쪽의 상은 $0$이 빠진 집합이므로 $0$을 채워 넣어야 새 곡선의 안쪽이 됩니다.

## 증명

:::idea
$\mathbb{C} - \operatorname{ins}(\mathcal{J})$는 연결집합 $\operatorname{outs}(\mathcal{J})$의 폐포라 연결입니다. 유계인 영역의 판정으로 (1)을 얻습니다. (3)에서는 두 집합의 상이 연결이고 $\mathcal{J}^*$와 만나지 않으며, 한쪽은 유계가 아니라는 것만 보면 어느 쪽이 안인지 정해집니다. (4)는 $a \in \operatorname{ins}(\mathcal{J})$가 $U$ 밖에 있으면 $U$에서 $z - a$의 연속 로그가 있어 감는 수가 $0$이 된다는 것입니다.
:::

:::hint
$\operatorname{outs}(\mathcal{J})$의 폐포는 무엇입니까? 연결집합의 폐포는 연결입니까?
:::

:::hint
(3)에서 $\{1/(z - a) : z \in \operatorname{ins}(\mathcal{J}),\ z \ne a\}$는 왜 유계가 아닙니까?
:::

:::proof
"조르당 (1)"은 [[jordan-curve-theorem|조르당 곡선 정리]]의 번호이다.

**(1).** 조르당 (1)에 의해 $\operatorname{ins}(\mathcal{J})$는 공집합이 아니고 유계이며 연결인 열린집합이다. 따라서 유계인 영역이고 $\mathbb{C}$가 아니다. 조르당 (1)과 (3)에 의해
$$
\begin{aligned}
\mathbb{C} - \operatorname{ins}(\mathcal{J}) &= \operatorname{outs}(\mathcal{J}) \cup \mathcal{J} \\
&= \overline{\operatorname{outs}(\mathcal{J})}
\end{aligned}
$$
이고, 연결집합의 폐포는 연결이다([[union-of-connected-sets|연결집합의 합집합]]의 (3)). [[complement-criterion-for-simple-connectedness|여집합으로 하는 단일연결의 판정]]의 (3)에 의해 $\operatorname{ins}(\mathcal{J})$는 단일연결이다. [[characterizations-of-simply-connected-regions|단일연결 영역의 특징짓기]]의 (1)의 (아), (자), (차)에 의해 나머지를 얻는다.

**(2).** 조르당 (1)에 의해 $\operatorname{outs}(\mathcal{J})$는 공집합이 아닌 영역이다. 여집합 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 공집합이 아니고 유계이므로 [[complement-criterion-for-simple-connectedness|여집합으로 하는 단일연결의 판정]]의 (2)의 마지막 문장에 의해 $\operatorname{outs}(\mathcal{J})$는 단일연결이 아니다.

**(3).** $z \in \mathbb{C} - \{a\}$에서 $\varphi(z) = 1/(z - a)$로 둔다. $\varphi : \mathbb{C} - \{a\} \to \mathbb{C} - \{0\}$은 [[continuity-of-complex-operations|복소수 연산의 연속]]에 의해 연속이고, $w$에서의 값이 $a + 1/w$인 함수가 연속인 역함수이다. $a \notin \mathcal{J}$이므로 단사인 연속함수 $h : \mathbb{T} \to \mathbb{C}$의 상이 $\mathcal{J}$이면 $\varphi \circ h$도 단사이고 연속이며 상이 $\mathcal{J}^*$이다. 따라서 $\mathcal{J}^*$는 단순 닫힌 곡선이고 $0 \notin \mathcal{J}^*$이다.

$E = \varphi(\operatorname{ins}(\mathcal{J}) - \{a\})$, $V = \varphi(\operatorname{outs}(\mathcal{J})) \cup \{0\}$이라 하자. $\varphi$는 전단사이고 $\mathbb{C} - \{a\}$는 서로소인 $\operatorname{ins}(\mathcal{J}) - \{a\}$, $\mathcal{J}$, $\operatorname{outs}(\mathcal{J})$의 합집합이므로 $E$, $V$는 서로소이고
$$
E \cup V = \mathbb{C} - \mathcal{J}^*
$$
이다.

$E$는 연결이고 유계가 아니다. $\operatorname{ins}(\mathcal{J})$는 연결인 열린집합이므로 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 (7)에 의해 $\operatorname{ins}(\mathcal{J}) - \{a\}$는 연결이고, 연속함수의 상 $E$도 연결이다([[continuous-image-of-connected|연결집합의 연속 상]]의 (2)). $\operatorname{ins}(\mathcal{J})$는 $a$를 중심으로 하는 어떤 열린 공을 포함하므로 $E$에는 절댓값이 얼마든지 큰 점이 있다. 조르당 (4)에 의해 $E \subseteq \operatorname{outs}(\mathcal{J}^*)$이다.

$V$는 연결이다. $\varphi(\operatorname{outs}(\mathcal{J}))$는 연결집합의 연속 상이라 연결이다. $\operatorname{outs}(\mathcal{J})$는 유계가 아니므로 모든 실수 $r > 0$에 대하여 $1/r < |z - a|$인 $z \in \operatorname{outs}(\mathcal{J})$가 있고 $|\varphi(z)| < r$이다. 따라서 $0$은 $\varphi(\operatorname{outs}(\mathcal{J}))$의 폐포에 들고([[closure-in-a-metric-space|거리공간의 폐포]]의 (1)), [[union-of-connected-sets|연결집합의 합집합]]의 (3)에 의해 $V$는 연결이다. $V \cap \mathcal{J}^* = \emptyset$이므로 조르당 (4)에 의해 $V$는 $\operatorname{ins}(\mathcal{J}^*)$나 $\operatorname{outs}(\mathcal{J}^*)$에 포함된다. 뒤의 경우이면 $\mathbb{C} - \mathcal{J}^* = E \cup V \subseteq \operatorname{outs}(\mathcal{J}^*)$가 되어 $\operatorname{ins}(\mathcal{J}^*) \ne \emptyset$과 어긋난다. 따라서 $V \subseteq \operatorname{ins}(\mathcal{J}^*)$이다.

$E \cup V = \operatorname{ins}(\mathcal{J}^*) \cup \operatorname{outs}(\mathcal{J}^*)$이고 오른쪽의 두 집합은 서로소이므로 $V = \operatorname{ins}(\mathcal{J}^*)$, $E = \operatorname{outs}(\mathcal{J}^*)$이다.

**(4).** $a \in \operatorname{ins}(\mathcal{J})$이고 $a \notin U$라 하자. $U$는 $\mathbb{C}$의 열린집합이므로 국소 경로연결이고([[open-connected-sets-are-path-connected|열린 연결집합과 경로연결]]의 (4), [[locally-path-connected-space|국소 경로연결 공간]]의 (3)) 단일연결이다. [[continuous-logarithm|연속 로그]]의 (6)의 (ii)에 의해 $z - a$는 $U$ 위에서 연속 로그를 갖는다. $\gamma$가 $\mathcal{J}$의 매개화이면 그 상이 $U$에 포함되므로 그 항목의 (7)의 (ii)에 의해 $W(\gamma, a) = 0$이다. 이것은 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)과 어긋난다.
:::

## 예시와 반례

:::example[단위원을 뒤집기]
$\mathcal{J} = \mathbb{T}$이고 $a = \tfrac{1}{2}$이라 합시다. $z \ne \tfrac{1}{2}$에서
$$
\left|\frac{1}{z - \frac{1}{2}} - \frac{2}{3}\right| = \frac{4}{3} \cdot \frac{|2 - z|}{|2z - 1|}
$$
이고, $|2 - z|^2 - |2z - 1|^2 = 3(1 - |z|^2)$입니다. 따라서 $\mathcal{J}^*$는 중심이 $\tfrac{2}{3}$이고 반지름이 $\tfrac{4}{3}$인 원이고, $1 < |z|$인 점은 이 원의 안쪽으로 갑니다. 안쪽 $B(\tfrac{2}{3}, \tfrac{4}{3})$에서 $\mathbb{T}$의 바깥쪽의 상이 아닌 점은 $0$ 하나입니다.
:::

:::counterexample[원환]
$U = \{z : 1 < |z| < 2\}$는 유계인 영역이지만 단일연결이 아니고, 어떤 단순 닫힌 곡선의 안쪽도 아닙니다. $U$에 포함되는 원 $\mathcal{J} = \{z : |z| = \tfrac{3}{2}\}$의 안쪽에는 $U$에 들지 않는 점 $0$이 있습니다. (4)에서 $U$가 단일연결이라는 가정을 빼면 결론이 거짓이 됩니다.
:::

## 확인 질문

:::check[(1)은 안쪽에 곡선을 붙인 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$가 닫힌 원판 $C(0, 1)$과 위상동형이라는 말인가?]
아닙니다. (1)은 열린집합 $\operatorname{ins}(\mathcal{J})$와 열린 원판 $\mathbb{D}$ 사이의 위상동형사상이 있다는 것만 말합니다. 그 함수가 곡선 위까지 연속으로 넓혀지는지는 (1)에서 나오지 않습니다. 예컨대 $U$가 $B(0, 1)$에서 $0$ 이상 $1$ 미만인 실수를 뺀 집합이면, $U$는 단일연결 영역이어서 $\mathbb{D}$와 위상동형이지만 $U$의 폐포에서 $U$를 뺀 것은 단순 닫힌 곡선이 아닙니다.
:::

:::check[(3)에서 $a \in \operatorname{ins}(\mathcal{J})$라는 것은 어디에 쓰였는가?]
$E$가 유계가 아니라는 데에 쓰였습니다. $a$가 안쪽에 있으므로 $a$ 가까이의 안쪽 점들이 멀리 보내집니다. $a \in \operatorname{outs}(\mathcal{J})$이면 $a$ 가까이의 바깥쪽 점들이 멀리 가므로 안쪽의 상이 다시 안쪽이 됩니다. $\mathcal{J} = \mathbb{T}$, $a = 2$이면 $\mathcal{J}^*$는 중심이 $-\tfrac{2}{3}$, 반지름이 $\tfrac{1}{3}$인 원이고, $0 \in \operatorname{ins}(\mathbb{T})$의 상 $-\tfrac{1}{2}$은 그 안쪽에 있습니다.
:::
