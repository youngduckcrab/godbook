---
title: θ-곡선 보조정리
title_en: Theta Curve Lemma
aliases: [세타 곡선, 안쪽을 가로지르는 단순 호, 단순 닫힌 곡선의 안쪽을 둘로 나누기, theta curve, theta-curve lemma, crosscut of a Jordan domain]
kind: theorem
field: topology
msc: ["54D05", "57N05"]
level: undergrad
summary: 단순 닫힌 곡선의 두 점을 안쪽에서 단순 호로 이으면 안쪽은 정확히 둘로 갈라지고, 두 조각은 그 호와 곡선의 두 반쪽이 각각 이루는 단순 닫힌 곡선의 안쪽이다. 안쪽에 많아야 한 점에서 닿는 단순 닫힌 곡선을 두면 안쪽은 새 곡선의 안쪽과, 새 곡선의 바깥쪽에 드는 부분으로 정확히 갈라진다.
requires: [simple-closed-curve, arcs-do-not-separate-the-plane, jordan-curve-theorem, separation-by-a-compact-plane-set, adding-an-arc-to-a-plane-set, nested-simple-closed-curves, connected-component]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Triple-curve or \"theta-curve\" theorem, split_inside_simple_closed_curve, Jordan_Curve.thy:558–575, 증명 576–790"
    checked: original
    note: "출처는 두 점 a, b 를 잇고 a, b 에서만 서로 만나는 세 단순한 경로 c1, c2, c 에 대하여, c 가 c1 과 c2 가 이루는 곡선의 안쪽을 만나면 c1 과 c, c2 와 c 가 이루는 두 곡선의 안쪽이 서로소이고 그 둘과 양 끝을 뺀 c 의 합집합이 처음 곡선의 안쪽이라는 진술이다. 이 항목의 (2)와 같은 내용이고, 이 항목은 양 끝을 뺀 C 가 모두 안쪽에 든다고 가정한다. 출처의 증명은 야니셰프스키 정리로 넷째 성분이 없음을 보이며 그 부분을 'Kuratowski's Topology vol 2, para 61, II' 에서 가져왔다고 적는다. 이 항목은 호를 더할 때의 성분의 개수로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{J}$는 [[simple-closed-curve|단순 닫힌 곡선]]이고, 안쪽 $\operatorname{ins}$와 바깥쪽 $\operatorname{outs}$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 것이다. 콤팩트 집합의 여집합의 성분은 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 것이다.

(1)–(3)에서 $p$와 $q$는 $\mathcal{J}$의 서로 다른 점이고, $A$와 $B$는 끝점이 $p$, $q$이고 $\mathcal{J} = A \cup B$, $A \cap B = \{p, q\}$인 [[arcs-do-not-separate-the-plane|단순 호]]이며, $C$는 끝점이 $p$, $q$이고
$$
C - \{p, q\} \subseteq \operatorname{ins}(\mathcal{J})
$$
인 단순 호라 하자. $\mathcal{J}_1 = A \cup C$, $\mathcal{J}_2 = B \cup C$로 둔다. 두 집합은 단순 닫힌 곡선이다.

1. (세 성분) $\mathbb{C} - (A \cup B \cup C)$의 성분은 정확히 셋이고, 그 셋은 $\operatorname{outs}(\mathcal{J})$, $\operatorname{ins}(\mathcal{J}_1)$, $\operatorname{ins}(\mathcal{J}_2)$이다.
2. (안쪽의 분할) $\operatorname{ins}(\mathcal{J})$는 서로소인 세 집합 $\operatorname{ins}(\mathcal{J}_1)$, $\operatorname{ins}(\mathcal{J}_2)$, $C - \{p, q\}$의 합집합이다. $\operatorname{ins}(\mathcal{J}) - C$의 연결 성분은 $\operatorname{ins}(\mathcal{J}_1)$과 $\operatorname{ins}(\mathcal{J}_2)$ 둘이다.
3. (서로의 바깥쪽)
   $$
   \begin{aligned}
   &(B - \{p, q\}) \cup \operatorname{ins}(\mathcal{J}_2) \\
   &\quad \subseteq \operatorname{outs}(\mathcal{J}_1), \\
   &(A - \{p, q\}) \cup \operatorname{ins}(\mathcal{J}_1) \\
   &\quad \subseteq \operatorname{outs}(\mathcal{J}_2)
   \end{aligned}
   $$
   이다.
4. (안쪽에 든 단순 닫힌 곡선) $\mathcal{J}'$이 단순 닫힌 곡선이고 $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$이며, $\mathcal{J} \cap \mathcal{J}'$이 공집합이거나 한 점 집합이라 하자. 그러면 $\operatorname{ins}(\mathcal{J}') \subseteq \operatorname{ins}(\mathcal{J})$이고, $\operatorname{ins}(\mathcal{J}) - \mathcal{J}'$의 연결 성분은 정확히 둘이며 그 둘은
   $$
   \operatorname{ins}(\mathcal{J}'), \qquad \operatorname{ins}(\mathcal{J}) \cap \operatorname{outs}(\mathcal{J}')
   $$
   이다. $\mathbb{C} - (\mathcal{J} \cup \mathcal{J}')$의 성분은 이 둘과 $\operatorname{outs}(\mathcal{J})$로 정확히 셋이다.
:::

:::english
Let $\mathcal{J}$ be a simple closed curve, with inside $\operatorname{ins}$ and outside $\operatorname{outs}$ as in the Jordan curve theorem. The components of the complement of a compact set are as in the entry on the components of the complement of a compact plane set.

In (1)–(3), let $p$ and $q$ be distinct points of $\mathcal{J}$, let $A$ and $B$ be simple arcs with endpoints $p$, $q$ such that $\mathcal{J} = A \cup B$ and $A \cap B = \{p, q\}$, and let $C$ be a simple arc with endpoints $p$, $q$ such that
$$
C - \{p, q\} \subseteq \operatorname{ins}(\mathcal{J}).
$$
Put $\mathcal{J}_1 = A \cup C$ and $\mathcal{J}_2 = B \cup C$. Both sets are simple closed curves.

1. (Three components) $\mathbb{C} - (A \cup B \cup C)$ has exactly three components, namely $\operatorname{outs}(\mathcal{J})$, $\operatorname{ins}(\mathcal{J}_1)$ and $\operatorname{ins}(\mathcal{J}_2)$.
2. (Partition of the inside) $\operatorname{ins}(\mathcal{J})$ is the union of the three pairwise disjoint sets $\operatorname{ins}(\mathcal{J}_1)$, $\operatorname{ins}(\mathcal{J}_2)$ and $C - \{p, q\}$. The connected components of $\operatorname{ins}(\mathcal{J}) - C$ are the two sets $\operatorname{ins}(\mathcal{J}_1)$ and $\operatorname{ins}(\mathcal{J}_2)$.
3. (Outside each other)
   $$
   \begin{aligned}
   &(B - \{p, q\}) \cup \operatorname{ins}(\mathcal{J}_2) \\
   &\quad \subseteq \operatorname{outs}(\mathcal{J}_1), \\
   &(A - \{p, q\}) \cup \operatorname{ins}(\mathcal{J}_1) \\
   &\quad \subseteq \operatorname{outs}(\mathcal{J}_2).
   \end{aligned}
   $$
4. (A simple closed curve in the inside) Let $\mathcal{J}'$ be a simple closed curve with $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ such that $\mathcal{J} \cap \mathcal{J}'$ is empty or consists of one point. Then $\operatorname{ins}(\mathcal{J}') \subseteq \operatorname{ins}(\mathcal{J})$, and $\operatorname{ins}(\mathcal{J}) - \mathcal{J}'$ has exactly two connected components, namely
   $$
   \operatorname{ins}(\mathcal{J}'), \qquad \operatorname{ins}(\mathcal{J}) \cap \operatorname{outs}(\mathcal{J}').
   $$
   The components of $\mathbb{C} - (\mathcal{J} \cup \mathcal{J}')$ are these two and $\operatorname{outs}(\mathcal{J})$, exactly three.
:::

## 직관

그리스 글자 θ는 타원에 가로줄을 하나 그은 모양입니다. 타원의 안이 위아래 두 칸으로 나뉘고, 윗칸의 둘레는 타원의 위쪽 반과 가로줄, 아랫칸의 둘레는 아래쪽 반과 가로줄입니다. 정리는 타원과 가로줄 대신 아무 단순 닫힌 곡선과 단순 호를 써도 이 그림이 맞는다고 말합니다.

칸이 둘이라는 것은 [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]에서 이미 나왔습니다. 이 정리가 더하는 것은 그 두 칸이 무엇인가입니다. 앞 정리는 두 칸을 $\mathcal{J}_1$의 안쪽에 드는 부분과 바깥쪽에 드는 부분으로 가려냅니다. $\mathcal{J}_2$로 가려내도 됩니다. 같은 두 칸을 두 가지로 부른 것을 맞춰 보면 하나는 $\mathcal{J}_1$의 안쪽, 다른 하나는 $\mathcal{J}_2$의 안쪽일 수밖에 없습니다.

(4)는 호 대신 고리를 넣은 경우입니다. 고리는 호 둘로 이루어져 있으므로 하나씩 넣습니다. 첫째 호는 한쪽 끝이 물 가운데에 떠 있어 아무것도 나누지 못하고, 둘째 호가 고리를 닫는 순간 안쪽이 둘로 나뉩니다.

## 증명

:::idea
$\mathcal{J}$에 $C$를 더할 때 [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]의 (4)를 $\mathcal{J}$ 안의 호 $A$로 한 번, $B$로 한 번 씁니다. 두 번 모두 같은 두 성분을 얻는데, 이름이 다릅니다. $\operatorname{ins}(\mathcal{J}_1) \ne \operatorname{ins}(\mathcal{J}_2)$이므로 두 안쪽이 바로 두 성분입니다. (4)는 $\mathcal{J}'$을 두 단순 호로 나누어 차례로 더합니다.
:::

:::hint
$\operatorname{ins}(\mathcal{J}) - C$의 두 성분 가운데 하나가 $\operatorname{ins}(\mathcal{J}_1)$이고, 하나가 $\operatorname{ins}(\mathcal{J}_2)$라는 것을 알았다고 합시다. 둘이 같은 성분일 수 있습니까?
:::

:::hint
(4)에서 $\mathcal{J}'$을 두 단순 호로 나눌 때, 첫째 호를 더해도 성분의 개수가 늘지 않게 하려면 끝점을 어떻게 잡아야 합니까?
:::

:::proof
"호 더하기 (1)"은 [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]의, "겹침 (1)"은 [[nested-simple-closed-curves|겹쳐 있는 단순 닫힌 곡선]]의 번호이다.

$C - \{p, q\}$는 $\mathcal{J}$와 만나지 않으므로 $A \cap C = \{p, q\}$이고 $B \cap C = \{p, q\}$이다. [[simple-closed-curve|단순 닫힌 곡선]]의 (2)의 (ii)에 의해 $\mathcal{J}_1$과 $\mathcal{J}_2$는 단순 닫힌 곡선이다.

**(1), (2).** 콤팩트 집합 $\mathcal{J}$에 단순 호 $C$를 더한다. 양 끝을 뺀 $C$는 $\mathbb{C} - \mathcal{J}$의 성분 $\operatorname{ins}(\mathcal{J})$에 든다. $\mathcal{J}$는 끝점이 $p$, $q$인 단순 호 $A$를 포함하므로 호 더하기 (4)에 의해 $\operatorname{ins}(\mathcal{J}) - C$의 연결 성분은 정확히 둘이고
$$
\begin{gathered}
\operatorname{ins}(\mathcal{J}) \cap \operatorname{ins}(\mathcal{J}_1), \\
\operatorname{ins}(\mathcal{J}) \cap \operatorname{outs}(\mathcal{J}_1)
\end{gathered}
$$
이다. $\mathcal{J}_1 \subseteq \operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$이므로 겹침 (1)에 의해 $\operatorname{ins}(\mathcal{J}_1) \subseteq \operatorname{ins}(\mathcal{J})$이고, 첫째 성분은 $\operatorname{ins}(\mathcal{J}_1)$이다. $A$ 대신 $B$를 쓰면 $\operatorname{ins}(\mathcal{J}_2)$도 두 성분 가운데 하나이다.

$A - \{p, q\}$는 공집합이 아니고 $B$와도 $C$와도 만나지 않으므로 $\mathcal{J}_1 \ne \mathcal{J}_2$이다. 겹침 (3)에 의해 $\operatorname{ins}(\mathcal{J}_1) \ne \operatorname{ins}(\mathcal{J}_2)$이다. 따라서 $\operatorname{ins}(\mathcal{J}) - C$의 두 성분은 $\operatorname{ins}(\mathcal{J}_1)$과 $\operatorname{ins}(\mathcal{J}_2)$이고 둘은 서로소이며 합집합이 $\operatorname{ins}(\mathcal{J}) - C$이다([[connected-component|연결 성분]]의 (4)). $C \cap \operatorname{ins}(\mathcal{J}) = C - \{p, q\}$이므로 (2)를 얻는다. 호 더하기 (1)의 (i)에 의해 $\mathbb{C} - (\mathcal{J} \cup C)$의 성분은 $\operatorname{outs}(\mathcal{J})$와 이 둘이므로 (1)을 얻는다.

**(3).** $\operatorname{ins}(\mathcal{J}_1) \subseteq \operatorname{ins}(\mathcal{J})$이므로 $B \subseteq \mathcal{J}$는 $\operatorname{ins}(\mathcal{J}_1)$과 만나지 않는다. $B - \{p, q\}$는 $A$와도 $C$와도 만나지 않으므로 $\mathcal{J}_1$과 만나지 않는다. 따라서 $B - \{p, q\} \subseteq \operatorname{outs}(\mathcal{J}_1)$이다. (2)에 의해 $\operatorname{ins}(\mathcal{J}_2)$는 $\operatorname{ins}(\mathcal{J}_1)$과도 $C$와도 만나지 않고, $\operatorname{ins}(\mathcal{J})$에 포함되므로 $A$와 만나지 않는다. 따라서 $\operatorname{ins}(\mathcal{J}_2) \subseteq \operatorname{outs}(\mathcal{J}_1)$이다. $A$와 $B$를 바꾸면 둘째 줄이다.

**(4).** 겹침 (1)에 의해 $\operatorname{ins}(\mathcal{J}') \subseteq \operatorname{ins}(\mathcal{J})$이다. $\mathcal{J} \cap \mathcal{J}'$이 한 점 집합이면 그 점을 $v$라 하고, 공집합이면 $v$를 $\mathcal{J}'$의 아무 점으로 잡는다. $w$를 $\mathcal{J}'$의 $v$가 아닌 점이라 하자. $\mathcal{J}' - \{v\}$는 $\mathcal{J}$와 만나지 않으므로 $\operatorname{ins}(\mathcal{J})$에 포함되고, 특히 $w \notin \mathcal{J}$이다. [[simple-closed-curve|단순 닫힌 곡선]]의 (2)의 (i)에 의해 끝점이 $v$, $w$이고 $\mathcal{J}' = C_1 \cup C_2$, $C_1 \cap C_2 = \{v, w\}$인 단순 호 $C_1$, $C_2$가 있다.

**첫째 호.** $\mathcal{J}$에 $C_1$을 더한다. $C_1 - \{v, w\}$는 $\operatorname{ins}(\mathcal{J})$에 들고 $w \notin \mathcal{J}$이므로 호 더하기 (2)에 의해 $U' = \operatorname{ins}(\mathcal{J}) - C_1$은 연결이다. 호 더하기 (1)의 (i)에 의해 $\mathbb{C} - (\mathcal{J} \cup C_1)$의 성분은 $\operatorname{outs}(\mathcal{J})$와 $U'$이다.

**둘째 호.** $\mathcal{J} \cup C_1$에 $C_2$를 더한다. $C_2 - \{v, w\}$는 $\mathcal{J}$와도 $C_1$과도 만나지 않고 $\operatorname{ins}(\mathcal{J})$에 포함되므로 $U'$에 든다. $\mathcal{J} \cup C_1$은 끝점이 $v$, $w$인 단순 호 $C_1$을 포함하므로 호 더하기 (4)에 의해 $U' - C_2 = \operatorname{ins}(\mathcal{J}) - \mathcal{J}'$의 연결 성분은 정확히 $U' \cap \operatorname{ins}(\mathcal{J}')$과 $U' \cap \operatorname{outs}(\mathcal{J}')$이다. $\operatorname{ins}(\mathcal{J}')$과 $\operatorname{outs}(\mathcal{J}')$은 $C_1$과 만나지 않으므로 두 집합은 각각 $\operatorname{ins}(\mathcal{J}) \cap \operatorname{ins}(\mathcal{J}') = \operatorname{ins}(\mathcal{J}')$과 $\operatorname{ins}(\mathcal{J}) \cap \operatorname{outs}(\mathcal{J}')$이다. 마지막 문장은 호 더하기 (1)의 (i)이다.
:::

## 예시와 반례

:::example[지름을 그은 원]
$\mathcal{J} = \mathbb{T}$이고 $A$는 $\mathbb{T}$에서 $0 \le \operatorname{Im} z$인 반호, $B$는 $\operatorname{Im} z \le 0$인 반호이며 $C$는 $-1$과 $1$을 잇는 선분이라 합시다. (2)에 의해 $\operatorname{ins}(\mathcal{J}_1)$과 $\operatorname{ins}(\mathcal{J}_2)$는 $B(0, 1) - C$의 두 성분입니다. 그 두 성분은 $0 < \operatorname{Im} z$인 부분과 $\operatorname{Im} z < 0$인 부분입니다. (3)에 의해 $B$의 점 $-i$는 $\mathcal{J}_1$의 바깥쪽에 있으므로 $-i$ 가까이의 점들도 그렇고, 따라서 $\operatorname{ins}(\mathcal{J}_1)$은 위쪽 부분입니다.
:::

:::counterexample[바깥쪽으로 돌아가는 호]
$\mathcal{J}$, $A$, $B$는 예시 '지름을 그은 원'과 같고, $C$는 $1$, $1 + 2i$, $-1 + 2i$, $-1$을 차례로 잇는 세 선분의 합집합이라 합시다. $C$의 점은 $-1$과 $1$을 빼면 모두 $\mathbb{T}$의 바깥쪽에 있습니다. 이때 $\operatorname{ins}(\mathcal{J}_2)$는 $B(0, 1)$을 포함하고 $A$의 점 $i$도 품습니다. (2)도 (3)도 성립하지 않습니다. 양 끝을 뺀 $C$가 안쪽에 있다는 가정이 필요합니다.
:::

:::example[안에서 닿는 원]
$\mathcal{J} = \{z : |z| = 2\}$, $\mathcal{J}' = \{z : |z - 1| = 1\}$이면 두 곡선은 점 $2$에서만 만납니다. (4)에 의해 $B(0, 2)$에서 원 $\mathcal{J}'$을 뺀 집합의 성분은 $B(1, 1)$과 $\{z : |z| < 2,\ 1 < |z - 1|\}$ 둘입니다. 둘째 집합이 연결이라는 것도 (4)가 줍니다.
:::

## 확인 질문

:::check[(1)–(3)에서 $C$의 끝점 하나만 $\mathcal{J}$에 있고 나머지가 모두 $\operatorname{ins}(\mathcal{J})$에 있으면 안쪽은 몇 조각이 되는가?]
한 조각 그대로입니다. [[adding-an-arc-to-a-plane-set|호를 더할 때의 성분의 개수]]의 (2)에 의해 $\operatorname{ins}(\mathcal{J}) - C$는 연결입니다. (4)의 증명에서 첫째 호 $C_1$을 더할 때가 이 경우이고, $\mathcal{J} \cap \mathcal{J}'$이 공집합이면 두 끝점이 모두 안쪽에 있습니다.
:::

:::check[(4)에서 $\mathcal{J} \cap \mathcal{J}'$이 두 점이면 성분은 여전히 둘인가?]
아닙니다. $\mathcal{J} = \{z : |z| = 2\}$이고, $\mathcal{J}'$이 $-2$, $-i$, $2$, $i$를 차례로 꼭짓점으로 갖는 마름모의 둘레이면 두 곡선은 $-2$와 $2$에서 만납니다. $\operatorname{ins}(\mathcal{J}) - \mathcal{J}'$의 성분은 마름모의 안쪽과, 마름모 위쪽에 남은 부분, 아래쪽에 남은 부분으로 셋입니다. $\operatorname{ins}(\mathcal{J}) \cap \operatorname{outs}(\mathcal{J}')$이 연결이 아니게 됩니다.
:::
