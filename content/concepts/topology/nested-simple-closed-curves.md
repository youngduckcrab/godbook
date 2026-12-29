---
title: 겹쳐 있는 단순 닫힌 곡선
title_en: Nested Simple Closed Curves
aliases: [단순 닫힌 곡선의 포함 관계, 만나지 않는 두 단순 닫힌 곡선, 안쪽의 포함, nested Jordan curves, disjoint simple closed curves]
kind: proposition
field: topology
msc: ["54D05", "57N05"]
level: undergrad
summary: 단순 닫힌 곡선이 다른 단순 닫힌 곡선의 안쪽이나 그 곡선 위에 있으면 안쪽도 그 안쪽에 포함된다. 만나지 않는 두 단순 닫힌 곡선은 하나가 다른 하나의 안쪽에 통째로 들거나 서로의 바깥쪽에 있다. 안쪽이 같은 두 단순 닫힌 곡선은 같다.
requires: [simple-closed-curve, jordan-curve-theorem, interior-and-closure, connected-space]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Jordan_inside_outside, Jordan_Curve.thy:524–556"
    checked: original
    note: "출처는 단순 닫힌 경로의 inside 와 outside 가 공집합이 아니고 열린 연결집합이며 하나는 유계, 하나는 유계가 아니고 둘의 경계가 경로의 상이라는 진술이다. 이 항목은 이 사실들(이 사이트의 조르당 곡선 정리)만으로 두 단순 닫힌 곡선의 위치를 비교한다."
  - ref: isabelle-hol-complex-analysis
    loc: "subset_simply_connected_imp_inside_subset, Riemann_Mapping.thy:1187–1191"
    checked: original
    note: "출처는 단일연결인 열린집합 A 의 부분집합 B 에 대하여 inside B 가 A 에 포함된다는 진술이다. A 가 단순 닫힌 곡선의 안쪽이고 B 가 그 안에 든 단순 닫힌 곡선이면 이 항목의 (1)의 특별한 경우가 된다. 이 항목의 (1)은 두 곡선이 만나는 경우도 허락하고 단일연결을 쓰지 않는다."
  - ref: lebl-guide-complex-analysis
    loc: "4.7절, Proposition 4.7.4 의 증명 (p.120)"
    checked: original
    note: "출처는 경계가 서로 만나지 않는 단순 닫힌 경로 유한 개로 이루어진 유계인 영역에서, 경로 하나의 안쪽에 나머지 경로가 모두 들고 나머지 경로의 바깥쪽에 영역이 든다는 것을 연결성으로 이끌어 낸다. 이 항목의 (2)의 (i)에 해당하는 위치이다. 출처의 경로는 조각마다 연속미분가능하고, 이 항목은 연속이기만 한 두 곡선을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{J}$와 $\mathcal{J}'$은 [[simple-closed-curve|단순 닫힌 곡선]]이고, 안쪽 $\operatorname{ins}$와 바깥쪽 $\operatorname{outs}$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 것이다.

1. (안쪽의 포함) $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$이면
   $$
   \begin{aligned}
   \operatorname{ins}(\mathcal{J}') &\subseteq \operatorname{ins}(\mathcal{J}), \\
   \operatorname{outs}(\mathcal{J}) &\subseteq \operatorname{outs}(\mathcal{J}')
   \end{aligned}
   $$
   이다. 두 곡선은 만나도 되고 같아도 된다.
2. (만나지 않는 두 곡선) $\mathcal{J} \cap \mathcal{J}' = \emptyset$이면 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $\operatorname{ins}(\mathcal{J}') \cup \mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J})$이다. 이때 $\mathcal{J} \subseteq \operatorname{outs}(\mathcal{J}')$이다.
   - (ii) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J} \subseteq \operatorname{ins}(\mathcal{J}')$이다. 이때 $\mathcal{J}' \subseteq \operatorname{outs}(\mathcal{J})$이다.
   - (iii) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$와 $\operatorname{ins}(\mathcal{J}') \cup \mathcal{J}'$은 서로소이다.

   특히 $\operatorname{ins}(\mathcal{J})$와 $\operatorname{ins}(\mathcal{J}')$에 함께 드는 점이 있으면 (i)이나 (ii)가 성립한다.
3. (안쪽이 곡선을 정한다) $\operatorname{ins}(\mathcal{J}) = \operatorname{ins}(\mathcal{J}')$이면 $\mathcal{J} = \mathcal{J}'$이다. $\operatorname{outs}(\mathcal{J}) = \operatorname{outs}(\mathcal{J}')$이어도 그렇다.
:::

:::english
Let $\mathcal{J}$ and $\mathcal{J}'$ be simple closed curves, with $\operatorname{ins}$ and $\operatorname{outs}$ as in the Jordan curve theorem.

1. (Inclusion of insides) If $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$, then
   $$
   \begin{aligned}
   \operatorname{ins}(\mathcal{J}') &\subseteq \operatorname{ins}(\mathcal{J}), \\
   \operatorname{outs}(\mathcal{J}) &\subseteq \operatorname{outs}(\mathcal{J}').
   \end{aligned}
   $$
   The two curves may meet and may be equal.
2. (Two disjoint curves) If $\mathcal{J} \cap \mathcal{J}' = \emptyset$, then exactly one of the following three holds.
   - (i) $\operatorname{ins}(\mathcal{J}') \cup \mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J})$. In this case $\mathcal{J} \subseteq \operatorname{outs}(\mathcal{J}')$.
   - (ii) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J} \subseteq \operatorname{ins}(\mathcal{J}')$. In this case $\mathcal{J}' \subseteq \operatorname{outs}(\mathcal{J})$.
   - (iii) $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ and $\operatorname{ins}(\mathcal{J}') \cup \mathcal{J}'$ are disjoint.

   In particular, if some point lies in both $\operatorname{ins}(\mathcal{J})$ and $\operatorname{ins}(\mathcal{J}')$, then (i) or (ii) holds.
3. (The inside determines the curve) If $\operatorname{ins}(\mathcal{J}) = \operatorname{ins}(\mathcal{J}')$, then $\mathcal{J} = \mathcal{J}'$. The same holds if $\operatorname{outs}(\mathcal{J}) = \operatorname{outs}(\mathcal{J}')$.
:::

## 직관

고무줄 두 개를 서로 닿지 않게 바닥에 놓으면, 하나가 다른 하나 안에 들어 있거나 나란히 떨어져 있습니다. 둘이 닿지 않는데 안쪽이 반쯤만 겹치는 일은 없습니다. (2)가 이 말입니다.

(1)은 바깥쪽에서 보면 쉽습니다. 바깥쪽 $\operatorname{outs}(\mathcal{J})$는 한 덩어리이고 끝없이 멀리 뻗어 있습니다. $\mathcal{J}'$이 여기에 발을 들이지 않으면 이 덩어리는 $\mathcal{J}'$과 만나지 않고 멀리까지 이어지므로 통째로 $\mathcal{J}'$의 바깥쪽입니다. 안쪽의 포함은 그 여집합을 보면 나옵니다.

## 증명

:::idea
연결집합이 단순 닫힌 곡선과 만나지 않으면 안쪽이나 바깥쪽에 통째로 들고, 유계가 아니면 바깥쪽에 듭니다. (1)과 (2)는 이 사실을 $\operatorname{outs}(\mathcal{J})$, $\mathcal{J}$, $\mathcal{J}'$, $\operatorname{ins}(\mathcal{J})$에 차례로 쓴 것입니다.
:::

:::hint
(1)에서 $\operatorname{outs}(\mathcal{J})$는 $\mathcal{J}'$과 만납니까?
:::

:::hint
(2)에서 $\mathcal{J}'$이 $\operatorname{outs}(\mathcal{J})$에 들고 $\mathcal{J}$가 $\operatorname{outs}(\mathcal{J}')$에 든다고 합시다. $\operatorname{ins}(\mathcal{J})$가 $\operatorname{ins}(\mathcal{J}')$에 포함되면 $\mathcal{J}$의 점은 어디에 있어야 합니까?
:::

:::proof
"조르당 (1)"은 [[jordan-curve-theorem|조르당 곡선 정리]]의 번호이다. $D = \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$, $D' = \operatorname{ins}(\mathcal{J}') \cup \mathcal{J}'$으로 둔다. 조르당 (1)과 (3)에 의해 $D = \mathbb{C} - \operatorname{outs}(\mathcal{J})$이고, $D$는 $\operatorname{ins}(\mathcal{J})$의 폐포이며, $D$의 내부는 $\operatorname{ins}(\mathcal{J})$이다. $D'$도 그렇다.

**(1).** $\operatorname{outs}(\mathcal{J})$는 공집합이 아니고 유계가 아닌 연결집합이며, 가정에 의해 $\mathcal{J}'$과 만나지 않는다. 조르당 (4)에 의해 $\operatorname{outs}(\mathcal{J}) \subseteq \operatorname{outs}(\mathcal{J}')$이다. 여집합을 취하면 $D' \subseteq D$이다. $\operatorname{ins}(\mathcal{J}')$은 $D$에 포함되는 열린집합이므로 $D$의 내부 $\operatorname{ins}(\mathcal{J})$에 포함된다([[interior-and-closure|내부와 폐포]]의 (2)).

**(2).** $\mathcal{J}$와 $\mathcal{J}'$은 공집합이 아닌 [[connected-space|연결집합]]이고 서로소이다. 조르당 (4)에 의해 $\mathcal{J}'$은 $\operatorname{ins}(\mathcal{J})$나 $\operatorname{outs}(\mathcal{J})$에 포함되고, $\mathcal{J}$는 $\operatorname{ins}(\mathcal{J}')$이나 $\operatorname{outs}(\mathcal{J}')$에 포함된다.

$\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J})$이면 (1)에 의해 $\operatorname{ins}(\mathcal{J}') \subseteq \operatorname{ins}(\mathcal{J})$이므로 $D' \subseteq \operatorname{ins}(\mathcal{J})$이고 (i)이다. 이때 $\mathcal{J}$는 $\operatorname{ins}(\mathcal{J})$와 만나지 않으므로 $D'$과 만나지 않고, $\mathcal{J} \subseteq \operatorname{outs}(\mathcal{J}')$이다. $\mathcal{J} \subseteq \operatorname{ins}(\mathcal{J}')$이면 두 곡선을 바꾸어 (ii)를 얻는다.

남은 경우는 $\mathcal{J}' \subseteq \operatorname{outs}(\mathcal{J})$이고 $\mathcal{J} \subseteq \operatorname{outs}(\mathcal{J}')$일 때이다. $\operatorname{ins}(\mathcal{J})$는 $\mathcal{J}'$과 만나지 않는 공집합이 아닌 연결집합이므로 조르당 (4)를 쓸 수 있다. $\operatorname{ins}(\mathcal{J}) \subseteq \operatorname{ins}(\mathcal{J}')$이면 폐포를 취해 $\mathcal{J} \subseteq D \subseteq D'$인데, $D'$은 $\operatorname{outs}(\mathcal{J}')$과 만나지 않으므로 $\mathcal{J} \subseteq \operatorname{outs}(\mathcal{J}')$과 어긋난다. 따라서 $\operatorname{ins}(\mathcal{J}) \subseteq \operatorname{outs}(\mathcal{J}')$이고 $D \subseteq \operatorname{outs}(\mathcal{J}') = \mathbb{C} - D'$이므로 (iii)이다.

둘이 함께 성립하지 않는다. $D$와 $D'$은 공집합이 아니므로 (iii)은 (i)과도 (ii)와도 함께 성립하지 않는다. (i)과 (ii)가 함께 성립하면 $\mathcal{J} \subseteq D \subseteq \operatorname{ins}(\mathcal{J}') \subseteq D' \subseteq \operatorname{ins}(\mathcal{J})$가 되어 $\mathcal{J} \cap \operatorname{ins}(\mathcal{J}) = \emptyset$과 어긋난다. 마지막 문장은 그런 점이 있으면 (iii)이 성립하지 않는다는 것이다.

**(3).** 조르당 (2)에 의해 $\mathcal{J}$는 $\operatorname{ins}(\mathcal{J})$의 경계이고 $\operatorname{outs}(\mathcal{J})$의 경계이다. $\mathcal{J}'$도 그렇다.
:::

## 예시와 반례

:::example[한 점에서 닿는 두 원]
$\mathcal{J} = \{z : |z| = 2\}$이고 $\mathcal{J}' = \{z : |z - 1| = 1\}$이면 두 원은 점 $2$에서만 만납니다. $|z - 1| = 1$이면 $|z| \le 2$이므로 $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$이고, (1)에 의해 $B(1, 1) \subseteq B(0, 2)$입니다. 두 곡선이 만나므로 (2)는 쓸 수 없습니다.
:::

:::counterexample[두 점에서 만나는 두 원]
$\mathcal{J} = \{z : |z| = 1\}$과 $\mathcal{J}' = \{z : |z - 1| = 1\}$의 안쪽에는 점 $\tfrac{1}{2}$이 함께 들지만, $-\tfrac{1}{2}$은 $\mathcal{J}$의 안쪽에만, $\tfrac{3}{2}$은 $\mathcal{J}'$의 안쪽에만 있습니다. (2)의 (i), (ii), (iii)이 모두 성립하지 않습니다. 두 곡선이 만나지 않는다는 가정이 필요합니다.
:::

## 확인 질문

:::check[$\mathcal{J}' \subseteq \operatorname{outs}(\mathcal{J})$이면 $\operatorname{ins}(\mathcal{J}') \subseteq \operatorname{outs}(\mathcal{J})$인가?]
아닙니다. $\mathcal{J} = \{z : |z| = 1\}$, $\mathcal{J}' = \{z : |z| = 2\}$이면 $\mathcal{J}'$은 $\mathcal{J}$의 바깥쪽에 있지만 $\operatorname{ins}(\mathcal{J}') = B(0, 2)$는 $\mathcal{J}$와 그 안쪽을 모두 품습니다. (2)에서 (ii)인 경우입니다.
:::

:::check[(2)에서 $\operatorname{ins}(\mathcal{J})$와 $\operatorname{ins}(\mathcal{J}')$이 서로소이면 (iii)이 성립하는가?]
그렇습니다. (i)이면 $\operatorname{ins}(\mathcal{J}')$이 $\operatorname{ins}(\mathcal{J})$에 포함되고 (ii)이면 그 반대인데, 안쪽은 공집합이 아니므로 어느 경우에도 두 안쪽에 함께 드는 점이 있습니다. 두 곡선이 만나도 된다면 이 말은 거짓입니다. 원 $|z| = 1$과 $|z - 2| = 1$은 안쪽이 서로소이지만 점 $1$을 함께합니다.
:::
