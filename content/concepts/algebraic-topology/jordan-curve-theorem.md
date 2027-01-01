---
title: 조르당 곡선 정리
title_en: Jordan Curve Theorem
aliases: [단순 닫힌 곡선의 안쪽과 바깥쪽, 조르당의 정리, 곡선의 내부와 외부, Jordan curve theorem, inside and outside of a simple closed curve]
kind: theorem
field: algebraic-topology
msc: ["54D05", "57N05", "55M25"]
level: undergrad
summary: 단순 닫힌 곡선 𝒥 의 여집합은 정확히 두 성분으로 이루어지고, 하나는 유계이고 하나는 유계가 아니다. 유계인 것을 𝒥 의 안쪽, 유계가 아닌 것을 바깥쪽이라 한다. 두 성분의 경계는 모두 𝒥 전체이다. 안쪽에서 바깥쪽으로 가는 연속 경로는 𝒥 를 만난다.
requires: [simple-closed-curve, separation-by-a-compact-plane-set, interior-and-closure, boundary, plane-and-complex-plane, continuous-logarithm, jordan-separation-theorem, properties-of-winding-number, logarithm-criterion-for-plane-separation, connected-component, arcs-do-not-separate-the-plane, closure-in-a-metric-space, compact-subsets-of-complex-plane, continuous-path]
proof: full
sources:
  - ref: brown-jordan-curve-theorem
    loc: "5절, Theorem 5.2 와 그 증명 (pp.7–8)"
    checked: original
    note: "출처 Theorem 5.2 는 구면 S² 의 단순 닫힌 곡선 C 의 여집합의 성분이 정확히 둘이고 둘 다 C 를 경계로 갖는다는 진술이다. 성분이 셋 이상이면 S² 에서 두 점을 뺀 공간의 기본군이 원소 둘로 생성된 자유군을 품어 ℤ 와 동형이라는 것과 어긋난다는 것으로 성분의 개수를 센다. 이 항목은 평면의 진술이고, (1)의 개수는 유계 성분의 두 점에 대한 거듭제곱의 곱에 연속 로그가 있다는 것으로 센다. (2)의 증명은 출처의 뒷부분과 같은 길이다. 출처는 한 점의 근방에 드는 호 D 와 나머지 호 E 로 C 를 나누고, E 를 피해 두 성분을 잇는 경로가 D 를 만나는 시각을 잡는다."
  - ref: isabelle-hol-plane-topology
    loc: "Jordan_curve, Jordan_Curve.thy:350–359; Jordan_inside_outside, Jordan_Curve.thy:524–539"
    checked: original
    note: "출처 Jordan_curve 는 단순 닫힌 경로 c 에 대하여 공집합이 아니고 열려 있고 연결인 inner, outer 가 있어 inner 는 유계이고 outer 는 유계가 아니며, 서로소이고, 합집합이 c 의 상의 여집합이며, 둘의 frontier 가 모두 c 의 상이라고 진술한다. 이 항목의 (1), (2)와 같다. Jordan_inside_outside 는 같은 것을 inside 와 outside 로 적는다."
  - ref: planetmath-plane-topology
    loc: "Jordan curve theorem, 54D05-JordanCurveTheorem.tex:60–76"
    checked: original
    note: "출처는 ℝ² 의 단순 닫힌 곡선의 여집합의 성분이 정확히 둘이라는 정리를 증명 없이 진술하고, 유계인 성분을 inside 로 정의할 수 있다고 적는다. 구면에서의 꼴과, 양 끝이 무한히 멀어지는 단사인 연속함수 ℝ → ℝ² 에 대한 꼴도 함께 진술한다. 이 항목은 평면의 단순 닫힌 곡선만 다룬다."
  - ref: lebl-guide-complex-analysis
    loc: "4.7절, 첫 문단 (p.116), Theorem 4.7.3 과 그 앞의 글 (p.118), 그 증명 (p.119)"
    checked: original
    note: "출처는 조각마다 연속미분가능한 단순 닫힌 경로에 대하여 성분이 정확히 둘이라는 것과 유계 성분에서 감는 수가 1 이거나 −1 이라는 것을 함께 진술하고, 유계인 성분을 interior, 유계가 아닌 성분을 exterior 라 부른다. 연속이기만 한 경로에서도 성립하지만 증명이 더 어렵다고 적는다. 이 항목은 연속인 경우를 다루고, 내부(Int)와 헷갈리지 않도록 '안쪽', '바깥쪽'이라 부른다. 출처의 증명은 경로가 국소적으로 그래프라는 것을 써서 곡선의 점마다 근방이 두 조각으로 나뉜다는 데서 성분의 개수와 경계를 함께 얻는다."
  - ref: afp-poincare-bendixson
    loc: "Jordan_curve_R2, Poincare_Bendixson.thy:285–295; Jordan_inside_outside_R2, Poincare_Bendixson.thy:352–367; jordan_points_inside_outside, Poincare_Bendixson.thy:386–392"
    checked: original
    note: "출처는 복소평면의 조르당 곡선 정리를 평면으로 옮겨 다시 진술하고, 곡선의 모든 점에서 아무 양수 e 에 대해서도 반지름 e 인 공 안에 안쪽의 점과 바깥쪽의 점이 있다고 진술한다. 앞의 둘이 이 항목의 (7), 뒤의 것이 (2)의 둘째 문장에 대응한다."
  - ref: petrunin-curves-and-surfaces
    loc: "Appendix A Preliminaries, Jordan's theorem, A.12 Theorem, p.177, prelim.tex:253–258; 7 Supporting curves, B Supporting curves, p.65, supporting-curves.tex:48–50"
    checked: original
    note: "출처 A.12 는 평면의 단순 닫힌 곡선의 여집합의 연결 성분이 정확히 둘이라는 것을 증명 없이 진술한다. 뒤의 자리에서는 유계인 쪽에 든 점을 곡선의 inside 에 있다고, 유계가 아닌 쪽에 든 점을 outside 에 있다고 말한다."
  - ref: teschl-ode-dynamical-systems
    loc: "7.3 The Poincaré–Bendixson theorem, 첫 문단, p.220"
    checked: original
    note: "출처는 조르당 곡선이 평면을 두 연결 영역으로 나눈다는 정리를 증명 없이 인용하고, 자신은 조각마다 매끄러운 곡선의 경우만 쓴다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
$\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이라 하자. $\mathcal{J}$는 콤팩트이고, $\mathbb{C} - \mathcal{J}$의 성분은 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 것이다. 폐포 $\overline{E}$와 내부 $\operatorname{Int} E$는 [[interior-and-closure|내부와 폐포]], 경계 $\partial E$는 [[boundary|경계]]의 것이다.

1. (성분은 둘) $\mathbb{C} - \mathcal{J}$의 성분은 정확히 둘이고, 하나는 유계이고 하나는 유계가 아니다. 유계인 성분을 $\mathcal{J}$의 **안쪽**(inside)이라 하고 $\operatorname{ins}(\mathcal{J})$로 쓴다. 유계가 아닌 성분을 $\mathcal{J}$의 **바깥쪽**(outside)이라 하고 $\operatorname{outs}(\mathcal{J})$로 쓴다. 둘은 공집합이 아니고 서로소인 열린집합이며 각각 경로연결이고,
   $$
   \mathbb{C} = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J} \cup \operatorname{outs}(\mathcal{J})
   $$
   이다.
2. (경계) $\partial \operatorname{ins}(\mathcal{J}) = \mathcal{J}$이고 $\partial \operatorname{outs}(\mathcal{J}) = \mathcal{J}$이다. 곧 $x \in \mathcal{J}$이면 모든 실수 $r > 0$에서 $B(x, r)$는 $\operatorname{ins}(\mathcal{J})$도 만나고 $\operatorname{outs}(\mathcal{J})$도 만난다.
3. (폐포와 내부) $\overline{\operatorname{ins}(\mathcal{J})} = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$이고 $\overline{\operatorname{outs}(\mathcal{J})} = \operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$이다. $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 콤팩트이고 그 내부는 $\operatorname{ins}(\mathcal{J})$이다.
4. (연결집합) $C$가 $\mathbb{C}$의 공집합이 아닌 연결 부분집합이고 $C \cap \mathcal{J} = \emptyset$이면, $C \subseteq \operatorname{ins}(\mathcal{J})$이거나 $C \subseteq \operatorname{outs}(\mathcal{J})$이고 둘 가운데 하나만 성립한다. $C$가 유계가 아니면 $C \subseteq \operatorname{outs}(\mathcal{J})$이다.
5. (건너는 연속 경로) $\lambda$가 $\mathbb{C}$의 연속 경로이고 $\lambda(0)$과 $\lambda(1)$ 가운데 하나는 $\operatorname{ins}(\mathcal{J})$에, 다른 하나는 $\operatorname{outs}(\mathcal{J})$에 들면 $\lambda(t) \in \mathcal{J}$인 $t \in (0, 1)$이 있다.
6. (둘레 원판) $R > 0$이고 $\mathcal{J} \subseteq C(c, R)$이면 $\operatorname{ins}(\mathcal{J}) \subseteq C(c, R)$이고 $\mathbb{C} - C(c, R) \subseteq \operatorname{outs}(\mathcal{J})$이다.
7. ($\mathbb{R}^2$의 단순 닫힌 곡선) $\mathbb{R}^2$의 단순 닫힌 곡선 $\mathcal{J}_0$의 안쪽 $\operatorname{ins}(\mathcal{J}_0)$과 바깥쪽 $\operatorname{outs}(\mathcal{J}_0)$은 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]] $\varpi$에 대하여 $\varpi(x)$가 각각 $\operatorname{ins}(\varpi(\mathcal{J}_0))$과 $\operatorname{outs}(\varpi(\mathcal{J}_0))$에 드는 $x \in \mathbb{R}^2$ 전체의 집합이다. (1)–(6)은 $\mathbb{C}$를 $\mathbb{R}^2$로, $|z - w|$를 $\lVert x - y \rVert$로 바꾸어도 성립한다.
:::

:::english
Let $\mathcal{J}$ be a simple closed curve. It is compact, and the components of $\mathbb{C} - \mathcal{J}$ are as in the entry on the components of the complement of a compact plane set. The closure $\overline{E}$, the interior $\operatorname{Int} E$ and the boundary $\partial E$ are as in their entries.

1. (Two components) $\mathbb{C} - \mathcal{J}$ has exactly two components, one bounded and one unbounded. The bounded component is called the **inside** of $\mathcal{J}$ and is written $\operatorname{ins}(\mathcal{J})$. The unbounded component is called the **outside** of $\mathcal{J}$ and is written $\operatorname{outs}(\mathcal{J})$. They are nonempty disjoint open sets, each is path-connected, and
   $$
   \mathbb{C} = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J} \cup \operatorname{outs}(\mathcal{J}).
   $$
2. (Boundary) $\partial \operatorname{ins}(\mathcal{J}) = \mathcal{J}$ and $\partial \operatorname{outs}(\mathcal{J}) = \mathcal{J}$. That is, if $x \in \mathcal{J}$, then for every real $r > 0$ the ball $B(x, r)$ meets both $\operatorname{ins}(\mathcal{J})$ and $\operatorname{outs}(\mathcal{J})$.
3. (Closure and interior) $\overline{\operatorname{ins}(\mathcal{J})} = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ and $\overline{\operatorname{outs}(\mathcal{J})} = \operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$. The set $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ is compact and its interior is $\operatorname{ins}(\mathcal{J})$.
4. (Connected sets) If $C$ is a nonempty connected subset of $\mathbb{C}$ with $C \cap \mathcal{J} = \emptyset$, then $C \subseteq \operatorname{ins}(\mathcal{J})$ or $C \subseteq \operatorname{outs}(\mathcal{J})$, and only one of the two holds. If $C$ is unbounded, then $C \subseteq \operatorname{outs}(\mathcal{J})$.
5. (Crossing paths) If $\lambda$ is a path in $\mathbb{C}$ and one of $\lambda(0)$ and $\lambda(1)$ lies in $\operatorname{ins}(\mathcal{J})$ and the other in $\operatorname{outs}(\mathcal{J})$, then there is $t \in (0, 1)$ with $\lambda(t) \in \mathcal{J}$.
6. (A surrounding disk) If $R > 0$ and $\mathcal{J} \subseteq C(c, R)$, then $\operatorname{ins}(\mathcal{J}) \subseteq C(c, R)$ and $\mathbb{C} - C(c, R) \subseteq \operatorname{outs}(\mathcal{J})$.
7. (Simple closed curves in $\mathbb{R}^2$) The inside $\operatorname{ins}(\mathcal{J}_0)$ and the outside $\operatorname{outs}(\mathcal{J}_0)$ of a simple closed curve $\mathcal{J}_0$ in $\mathbb{R}^2$ are the sets of all $x \in \mathbb{R}^2$ for which $\varpi(x)$ lies in $\operatorname{ins}(\varpi(\mathcal{J}_0))$ and in $\operatorname{outs}(\varpi(\mathcal{J}_0))$ respectively, where $\varpi$ is the map from $\mathbb{R}^2$ to $\mathbb{C}$. Statements (1)–(6) remain true with $\mathbb{C}$ replaced by $\mathbb{R}^2$ and $|z - w|$ by $\lVert x - y \rVert$.
:::

## 직관

섬 하나의 해안선을 생각합시다. 해안선이 아무리 들쭉날쭉해도 땅과 바다 둘로 나뉘고, 해안의 어느 곳에 서도 바로 옆에 땅도 있고 바다도 있습니다. 땅에서 바다로 가려면 해안을 건너야 합니다. 정리는 해안선이 "끊기지 않고 자기 자신과 겹치지 않는 고리"이기만 하면 이것이 모두 참이라고 말합니다.

원이나 다각형에서는 당연해 보이는 일이 정리인 까닭은 단순 닫힌 곡선에 연속 말고는 아무 조건이 없기 때문입니다. 곡선에 접선이 없을 수도 있고, 어느 점의 둘레에서도 곡선의 모양이 간단해지지 않을 수도 있습니다. 그래서 "곡선의 이쪽과 저쪽"이라는 말로 시작할 수 없습니다. 증명은 곡선의 모양을 보지 않고 곡선 위의 함수에 연속 로그가 있는지만 봅니다.

성분이 둘보다 많을 수 없는 까닭도 거기 있습니다. 고리 위의 $0$이 아닌 함수는 도는 횟수라는 정수 하나로 갈리는데, 유계 성분이 둘이면 서로 관계없는 정수가 둘 필요합니다.

:::figure{name="jordan-curve-theorem" alt="소용돌이 모양으로 감긴 다각형 곡선 J와 색칠한 안쪽. 안쪽의 한 점에서 오른쪽으로 그은 반직선이 곡선을 다섯 번 건넌다."}
단순 닫힌 곡선 $\mathcal{J}$의 한 예이고, 색칠한 곳이 $\operatorname{ins}(\mathcal{J})$입니다. 점을 옮기면 안쪽인지 바깥쪽인지가 나옵니다. 이 다각형에서는 오른쪽으로 그은 반직선이 $\mathcal{J}$를 건너는 횟수가 안쪽의 점에서 홀수, 바깥쪽의 점에서 짝수입니다. 정리의 증명은 이렇게 횟수를 세지 않습니다.
:::

## 증명

:::idea
성분이 둘 이상이라는 것은 앞 정리입니다. 유계 성분이 둘 있다고 하면, 두 성분의 점 $a_1$, $a_2$에 대하여 $z - a_1$과 $z - a_2$의 거듭제곱을 곱해 감는 수가 $0$이 되게 할 수 있습니다. 그런 함수는 곡선 위에서 연속 로그를 가지므로 연속 로그로 하는 분리의 판정과 어긋납니다. 경계는, 곡선의 한 점 둘레의 짧은 토막만 남기고 나머지 단순 호를 피해 안에서 밖으로 가는 연속 경로를 잡아 그 경로가 짧은 토막을 처음 만나는 곳을 봅니다.
:::

:::hint
$n_i = W(\gamma, a_i)$일 때, 곡선 위에서 $(z - a_1)^{n_2}(z - a_2)^{-n_1}$의 감는 수는 얼마입니까?
:::

:::hint
(2)에서 $x$ 둘레의 짧은 토막을 뺀 나머지는 단순 호입니다. 그 여집합은 연결입니까?
:::

:::proof
"여집합 (2)"는 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 번호이다. $\gamma$를 $\mathcal{J}$의 매개화라 하고, [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (ii)에 의해 $\gamma = h \circ e_0$인 단사인 연속함수 $h : \mathbb{T} \to \mathbb{C}$를 잡는다.

**곡선 위의 로그.** $f : \mathcal{J} \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않으며 $W(f \circ \gamma, 0) = 0$이면 $f$는 연속 로그를 갖는다. 실제로 $(f \circ h) \circ e_0 = f \circ \gamma$이므로 [[continuous-logarithm|연속 로그]]의 (7)의 (iii)에 의해 $f \circ h$가 연속 로그를 갖고, $h^{-1} : \mathcal{J} \to \mathbb{T}$가 연속이므로 그 항목의 (3)의 (ii)에 의해 $f = (f \circ h) \circ h^{-1}$도 갖는다.

**(1).** [[jordan-separation-theorem|단순 닫힌 곡선은 평면을 나눈다]]의 (3)에 의해 $\mathbb{C} - \mathcal{J}$는 연결이 아니다. 여집합 (4)의 (ii)와 (2)에 의해 유계 성분이 있고, 유계가 아닌 성분은 정확히 하나이다. 유계 성분이 하나뿐임을 보인다.

서로 다른 유계 성분에 드는 점 $a_1$, $a_2$가 있다고 하자. $n_1 = W(\gamma, a_1)$, $n_2 = W(\gamma, a_2)$로 두고 $z \in \mathcal{J}$에서
$$
f(z) = (z - a_1)^{n_2}(z - a_2)^{-n_1}
$$
으로 둔다. [[properties-of-winding-number|감는 수의 성질]]의 (4)와 (1)에 의해
$$
W(f \circ \gamma, 0) = n_2 n_1 - n_1 n_2 = 0
$$
이므로 $f$는 $\mathcal{J}$ 위에서 연속 로그를 갖는다. [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]의 (3)에 의해 $n_2 = 0$이고 $n_1 = 0$이다. 그러면 $W(\gamma - a_1, 0) = n_1 = 0$이므로 $z - a_1$도 $\mathcal{J}$ 위에서 연속 로그를 갖는데, 이것은 같은 (3)의 마지막 문장과 어긋난다.

따라서 성분은 정확히 둘이다. 성분은 공집합이 아니고 서로소이며 합집합이 $\mathbb{C} - \mathcal{J}$이다([[connected-component|연결 성분]]의 (4)). 여집합 (1)에 의해 두 성분은 열린집합이고 경로연결이다.

**(2).** 여집합 (3)에 의해 두 성분의 경계는 $\mathcal{J}$에 포함된다. $x \in \mathcal{J}$이고 $r > 0$이라 하고 $B(x, r)$가 두 성분을 모두 만남을 보인다. [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (iii)에 의해 $\gamma(0) = x$라 해도 된다. $\gamma$는 연속이고 $\gamma(0) = \gamma(1) = x$이므로, $0 < \tau < \tfrac{1}{2}$인 $\tau$가 있어 $D = \gamma([0, \tau]) \cup \gamma([1 - \tau, 1])$이 $B(x, r)$에 포함된다. $\gamma$는 $[\tau, 1 - \tau]$에서 단사이므로 $E = \gamma([\tau, 1 - \tau])$는 단순 호이고 $\mathcal{J} = D \cup E$이다. [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (2)에 의해 $\mathbb{C} - E$는 경로연결이다.

$U$가 두 성분 가운데 하나이고 $V$가 다른 하나라 하자. $a \in U$, $b \in V$를 잡고, $a$에서 $b$로 가고 상이 $\mathbb{C} - E$에 포함되는 연속 경로 $\lambda$를 잡는다. $T = \{t \in [0, 1] : \lambda(t) \in \mathcal{J}\}$는 $[0, 1]$의 닫힌집합이다. $T = \emptyset$이면 $\lambda$의 상이 $\mathbb{C} - \mathcal{J}$의 연결 부분집합이어서 $a$와 $b$가 같은 성분에 들게 되므로 $T \ne \emptyset$이다. $T$는 콤팩트이므로 최솟값 $s$를 갖고, $a \notin \mathcal{J}$이므로 $0 < s$이다. $\lambda([0, s))$는 $a$를 품고 $\mathcal{J}$와 만나지 않는 연결집합이므로 $U$에 포함된다([[connected-component|연결 성분]]의 (2)). $\lambda(s) \in \mathcal{J}$이고 $\lambda(s) \notin E$이므로 $\lambda(s) \in D \subseteq B(x, r)$이다. $B(x, r)$는 열린집합이고 $\lambda$는 연속이므로 $\lambda(t) \in B(x, r)$인 $t \in [0, s)$가 있고, 이 $\lambda(t)$는 $U \cap B(x, r)$의 점이다. $U$는 두 성분 가운데 아무것이나 될 수 있으므로 $B(x, r)$는 둘을 모두 만난다.

따라서 [[closure-in-a-metric-space|거리공간의 폐포]]의 (1)에 의해 $x$는 두 성분의 폐포에 모두 든다. $x$는 어느 성분에도 들지 않고 성분은 열린집합이므로 $x$는 두 성분의 경계에 든다.

**(3).** 여집합 (3)에 의해 $\overline{\operatorname{ins}(\mathcal{J})} \subseteq \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$이고, (2)에 의해 반대쪽 포함이 성립한다. $\operatorname{outs}(\mathcal{J})$에서도 같은 두 근거로 등식을 얻는다. $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 닫힌집합이고, 유계인 두 집합의 합집합이므로 유계이다. 따라서 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 콤팩트이다. $\operatorname{ins}(\mathcal{J})$는 여기에 포함되는 열린집합이고, (2)에 의해 $\mathcal{J}$의 점을 중심으로 하는 열린 공은 모두 $\operatorname{outs}(\mathcal{J})$를 만나므로 $\mathcal{J}$의 점은 내부에 들지 않는다. 따라서 내부는 $\operatorname{ins}(\mathcal{J})$이다.

**(4).** $C$는 $\mathbb{C} - \mathcal{J}$의 연결 부분집합이고 공집합이 아니므로 어느 한 성분을 만나고, [[connected-component|연결 성분]]의 (2)에 의해 그 성분에 포함된다. 두 성분은 서로소이므로 하나뿐이다. $C$가 유계가 아니면 유계인 $\operatorname{ins}(\mathcal{J})$에 포함될 수 없다.

**(5).** 그런 $t$가 없으면 $\lambda$의 상은 $\mathcal{J}$와 만나지 않는 연결집합이므로([[continuous-path]]의 (6)) (4)에 의해 한 성분에 포함되어 가정과 어긋난다. $\lambda(0), \lambda(1) \notin \mathcal{J}$이므로 $t$는 $(0, 1)$에 있다.

**(6).** 여집합 (2)이다.

**(7).** $\varpi$는 거리를 보존하는 전단사이고 위상동형사상이므로([[plane-and-complex-plane|ℝ² 와 ℂ]]의 (3)의 (i)), 연결, 경로연결, 열린집합, 경계, 폐포, 내부, 유계, 콤팩트와 연속 경로를 그대로 옮긴다.
:::

## 예시와 반례

:::example[두 원으로 이루어진 고리 모양의 경계]
$K = \{z : |z| = 1\} \cup \{z : |z| = 2\}$는 단순 닫힌 곡선 두 개의 합집합입니다. $\mathbb{C} - K$의 성분은 셋이고, $B(0, 1)$의 경계는 $K$ 전체가 아니라 $\{z : |z| = 1\}$입니다. (1)과 (2)는 단순 닫힌 곡선 하나에 대한 말입니다.
:::

:::counterexample[원에 바늘을 하나 붙인 집합]
$K = \mathbb{T} \cup \{x \in \mathbb{R} : 1 \le x \le 2\}$는 콤팩트하고 경로연결이며, 여집합의 성분은 $B(0, 1)$과 나머지 하나로 정확히 둘입니다. 그러나 $B(0, 1)$의 경계는 $\mathbb{T}$이고 점 $2$는 여기에 들지 않습니다. 성분이 둘이라는 것만으로는 (2)의 결론이 나오지 않습니다. $K$는 단순 닫힌 곡선이 아닙니다. 점 $1$을 빼면 연결이 아니기 때문입니다.
:::

## 확인 질문

:::check[$\operatorname{ins}(\mathcal{J})$의 두 점을 잇는 선분은 늘 $\operatorname{ins}(\mathcal{J})$에 포함되는가?]
아닙니다. (1)은 두 점을 잇는 연속 경로가 $\operatorname{ins}(\mathcal{J})$ 안에 있다고만 말합니다. 꼭짓점이 차례로 $0$, $4$, $4 + 3i$, $2 + i$, $3i$인 다각형의 둘레에서는 $\tfrac{1}{4} + \tfrac{5}{2}i$와 $\tfrac{15}{4} + \tfrac{5}{2}i$가 안쪽에 있지만, 그 가운데 점 $2 + \tfrac{5}{2}i$는 바깥쪽에 있습니다.
:::

:::check[(1)의 증명에서 $n_1$과 $n_2$가 둘 다 $0$이 아닐 때와 둘 다 $0$일 때 모순은 각각 어디에서 나오는가?]
하나라도 $0$이 아니면 $f$의 지수 $n_2$, $-n_1$ 가운데 $0$이 아닌 것이 있어, $f$에 연속 로그가 있다는 것이 연속 로그로 하는 분리의 판정과 바로 어긋납니다. 둘 다 $0$이면 $f$는 상수함수 $1$이라 모순을 주지 않으므로, $z - a_1$ 하나를 따로 봅니다. 그 감는 수가 $0$이어서 연속 로그가 있는데, $a_1$은 유계 성분의 점이므로 있을 수 없습니다.
:::
