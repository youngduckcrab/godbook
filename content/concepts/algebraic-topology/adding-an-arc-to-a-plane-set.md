---
title: 호를 더할 때의 성분의 개수
title_en: Adding an Arc to a Compact Plane Set
aliases: [호를 더하기, 단순 호를 덧붙인 집합의 여집합, 여집합의 성분의 개수, 콤팩트 집합에 호 붙이기, adding an arc, components of the complement after adding an arc]
kind: theorem
field: algebraic-topology
msc: ["54D05", "57N05", "55M25"]
level: undergrad
summary: 콤팩트 집합 K 에 양 끝이 아닌 점에서는 K 와 만나지 않는 단순 호를 더하면, 여집합의 성분은 그 호가 지나는 하나만 바뀐다. 그 성분은 그대로 하나로 남거나 정확히 둘로 갈라진다. 호의 한 끝이 K 밖에 있거나 두 끝이 K 의 서로 떨어진 조각에 닿으면 하나로 남고, K 가 두 끝점을 잇는 다른 단순 호를 품으면 둘로 갈라진다.
requires: [compact-space, separation-by-a-compact-plane-set, arcs-do-not-separate-the-plane, connected-space, connected-component, janiszewski-theorem, continuous-logarithm, logarithm-criterion-for-plane-separation, complex-exponential-is-onto, pasting-lemma, simple-closed-curve, jordan-curve-theorem, boundary, closure-in-a-metric-space, finite-set]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Janiszewski, Jordan_Curve.thy:115–119; Jordan_disconnected, Jordan_Curve.thy:516–521; split_inside_simple_closed_curve, Jordan_Curve.thy:558–575"
    checked: original
    note: "출처 Janiszewski 는 이 항목의 (2)의 증명에서 두 번 쓰는 야니셰프스키 정리이다. Jordan_disconnected 는 단순 닫힌 경로의 상의 여집합이 연결이 아니라는 진술이고, 이 항목의 (4)에서 K 가 단순 호 B 자신일 때 U − A 가 연결이 아니라는 것과 같다. split_inside_simple_closed_curve 는 단순 닫힌 곡선의 안쪽을 지나는 단순 호가 안쪽을 둘로 나눈다는 진술로, 이 항목의 (4)에서 K 가 단순 닫힌 곡선인 경우와 이어진다. 출처는 그 증명에서 넷째 성분이 없다는 부분을 'Kuratowski's Topology vol 2, para 61, II' 에서 가져왔다고 적는다. 이 항목의 (3)은 성분이 셋일 수 없다는 것을 두 로그의 차가 두 끝점에서 달라지는 정수로 증명한다."
  - ref: brown-jordan-curve-theorem
    loc: "4절, Phragmen-Brouwer Property 의 정의 (p.5), 5절의 조르당 곡선 정리 (p.7)"
    checked: original
    note: "출처는 구면에서 두 점을 가르지 않는 서로소인 두 닫힌집합의 합집합이 두 점을 가르지 않는다는 성질과, 구면의 단순 닫힌 곡선의 여집합의 성분이 정확히 둘이고 저마다 곡선 전체를 경계로 갖는다는 정리를 증명한다. 이 항목의 (4)는 평면의 콤팩트 집합 K 가 단순 호 B 를 품을 때의 진술이고, K = B 이면 뒤의 정리의 성분의 개수를 준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$K$는 $\mathbb{C}$의 [[compact-space|콤팩트 부분집합]]이고, $A$는 끝점이 $p$, $q$인 [[arcs-do-not-separate-the-plane|단순 호]]이며($p \ne q$이다), 양 끝을 뺀 호 $A - \{p, q\}$는 $K$와 만나지 않는다고 하자. $p$와 $q$는 $K$에 들어도 되고 들지 않아도 된다. $K = \emptyset$이어도 된다. $\mathbb{C} - K$의 성분과 "평면을 나눈다"는 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의 것이고, 경계는 [[boundary|경계]]의 것이다. $K \cup A$도 콤팩트이다.

$A - \{p, q\}$는 공집합이 아니고 $\mathbb{C} - K$에 포함되는 연결집합이므로 $\mathbb{C} - K$의 성분 하나에 포함된다. 그 성분을 $U$라 하자.

1. (바뀌는 성분은 $U$뿐이다)
   - (i) $A - K \subseteq U$이고, $U - A$는 공집합이 아닌 열린집합이다. $\mathbb{C} - (K \cup A)$의 성분은 $U$가 아닌 $\mathbb{C} - K$의 성분 전부와 $U - A$의 연결 성분 전부이다.
   - (ii) $x \in A - K$이면 $x$는 $U - A$의 경계에 들고, $U$가 아닌 $\mathbb{C} - K$의 성분의 폐포에는 들지 않는다.
2. (갈라지지 않는 경우) $K = K_1 \cup K_2$, $K_1 \cap K_2 = \emptyset$이고 $p \notin K_2$, $q \notin K_1$인 콤팩트 집합 $K_1$, $K_2$가 있으면 $U - A$는 연결이다. $K_1$이나 $K_2$는 공집합이어도 된다. 특히 $p$와 $q$ 가운데 적어도 하나가 $K$에 들지 않으면 $U - A$는 연결이다.
3. (많아야 둘) $U - A$의 연결 성분은 하나이거나 둘이다.
4. (둘로 갈라지는 경우) 끝점이 $p$, $q$이고 $K$에 포함되는 단순 호 $B$가 있다고 하자. 그러면 $\mathcal{J} = A \cup B$는 [[simple-closed-curve|단순 닫힌 곡선]]이고, $U - A$의 연결 성분은 정확히 둘이며 그 둘은
   $$
   U \cap \operatorname{ins}(\mathcal{J}), \qquad U \cap \operatorname{outs}(\mathcal{J})
   $$
   이다. $A$의 모든 점은 이 두 성분 각각의 경계에 든다. $\operatorname{ins}$와 $\operatorname{outs}$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 것이다.
5. (성분의 개수) $\mathbb{C} - K$의 성분의 개수가 자연수 $N$이면 $\mathbb{C} - (K \cup A)$의 성분의 개수는 $N$이거나 $N + 1$이다. (2)의 경우에는 $N$이고 (4)의 경우에는 $N + 1$이다.
6. (점을 더하기) $E$가 $\mathbb{C}$의 [[finite-set|유한]] 부분집합이면 $\mathbb{C} - (K \cup E)$의 성분은 $\mathbb{C} - K$의 성분 $V$마다 하나씩 있는 $V - E$이고, 이것이 전부이다. 따라서 $\mathbb{C} - K$의 성분의 개수가 자연수 $N$이면 $\mathbb{C} - (K \cup E)$의 성분의 개수도 $N$이다.
:::

:::english
Let $K$ be a compact subset of $\mathbb{C}$, let $A$ be a simple arc with endpoints $p$, $q$ (so $p \ne q$), and suppose that the arc without its endpoints $A - \{p, q\}$ does not meet $K$. Each of $p$, $q$ may or may not lie in $K$. The case $K = \emptyset$ is allowed. The components of $\mathbb{C} - K$ and "divides the plane" are as in the entry on the components of the complement of a compact plane set. Boundaries are as in the entry on the boundary. The set $K \cup A$ is compact as well.

The set $A - \{p, q\}$ is nonempty, connected and contained in $\mathbb{C} - K$, so it is contained in one component of $\mathbb{C} - K$. Call that component $U$.

1. (Only $U$ changes)
   - (i) $A - K \subseteq U$, and $U - A$ is a nonempty open set. The components of $\mathbb{C} - (K \cup A)$ are all the components of $\mathbb{C} - K$ other than $U$ together with all the connected components of $U - A$.
   - (ii) If $x \in A - K$, then $x$ lies in the boundary of $U - A$ and does not lie in the closure of any component of $\mathbb{C} - K$ other than $U$.
2. (No splitting) If there are compact sets $K_1$, $K_2$ with $K = K_1 \cup K_2$, $K_1 \cap K_2 = \emptyset$, $p \notin K_2$ and $q \notin K_1$, then $U - A$ is connected. Either of $K_1$, $K_2$ may be empty. In particular, if at least one of $p$, $q$ is not in $K$, then $U - A$ is connected.
3. (At most two) $U - A$ has one or two connected components.
4. (Splitting into two) Suppose that some simple arc $B$ with endpoints $p$, $q$ is contained in $K$. Then $\mathcal{J} = A \cup B$ is a simple closed curve, and $U - A$ has exactly two connected components, namely
   $$
   U \cap \operatorname{ins}(\mathcal{J}), \qquad U \cap \operatorname{outs}(\mathcal{J}).
   $$
   Every point of $A$ lies in the boundary of each of these two components. Here $\operatorname{ins}$ and $\operatorname{outs}$ are as in the Jordan curve theorem.
5. (Number of components) If the number of components of $\mathbb{C} - K$ is a natural number $N$, then the number of components of $\mathbb{C} - (K \cup A)$ is $N$ or $N + 1$. It is $N$ in the case of (2) and $N + 1$ in the case of (4).
6. (Adding points) If $E$ is a finite subset of $\mathbb{C}$, then the components of $\mathbb{C} - (K \cup E)$ are the sets $V - E$, one for each component $V$ of $\mathbb{C} - K$, and there are no others. Hence, if the number of components of $\mathbb{C} - K$ is a natural number $N$, so is that of $\mathbb{C} - (K \cup E)$, with the same $N$.
:::

## 직관

호수 위에 섬들이 있고, 한 섬에서 다리를 놓는다고 합시다. 다리가 물 가운데에서 끝나면 배는 다리 끝을 돌아 건너편으로 갈 수 있습니다. 다리가 다른 섬에 닿아도 두 섬 전체를 돌아서 갈 수 있습니다. 그런데 다리가 처음 떠난 섬으로 되돌아오면 다리와 섬이 고리를 이루고 물이 둘로 나뉩니다. (2)와 (4)가 이 두 경우입니다.

다리 하나로 물이 셋으로 나뉠 수는 없다는 것이 (3)입니다. 다리에는 두 옆이 있을 뿐이라는 말로 설명하고 싶지만, 단순 호는 연속일 뿐이라 "옆"을 미리 말할 수 없습니다. 증명은 대신 정수를 셉니다. $U$의 두 점 $a$, $b$에 대하여 $(z - a)/(z - b)$의 연속 로그를 $K$에서 하나, $A$에서 하나 잡으면 두 로그의 차는 $p$에서와 $q$에서 다를 수 있습니다. 얼마나 다른지는 정수 하나로 적힙니다. 세 점이면 정수가 둘 나오는데, 정수 둘은 알맞은 배수로 서로 지울 수 있습니다.

(4)에서 두 조각은 새로 생긴 고리의 안쪽과 바깥쪽으로 가려집니다. 고리의 어느 쪽이든 $U$에 드는 부분은 한 덩어리입니다.

## 증명

:::idea
(2)는 $A \cup K_1$, 그다음 $(A \cup K_1) \cup K_2$로 하나씩 더하며 [[janiszewski-theorem|야니셰프스키 정리]]를 두 번 씁니다. 매번 교집합은 많아야 한 점입니다. (3)은 서로 다른 세 성분의 점 $a_1$, $a_2$, $a_3$이 있다고 하고, $z - a_i$들의 거듭제곱의 곱으로 $K \cup A$ 위에서 연속 로그를 갖는 함수를 만들어 [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]과 어긋나게 합니다. (4)는 $A$의 점 가까이에 $\mathcal{J}$의 안쪽 점과 바깥쪽 점이 모두 있다는 것에서 나옵니다.
:::

:::hint
(2)에서 $K$가 $a$와 $b$를 가르지 않으면 $K_1$과 $K_2$는 어떻습니까? $A$와 $K_1$의 교집합은 무엇입니까?
:::

:::hint
(3)에서 $K$ 위의 로그 $G$와 $A$ 위의 로그 $H$가 있고 $G - H$의 값이 $p$와 $q$에서 같다고 합시다. $K \cup A$ 위의 연속 로그를 어떻게 만듭니까?
:::

:::proof
"여집합 (1)"은 [[separation-by-a-compact-plane-set|평면의 콤팩트 집합과 그 여집합의 성분]]의, "호 (1)"은 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의, "판정 (1)"은 [[logarithm-criterion-for-plane-separation|연속 로그로 하는 분리의 판정]]의 번호이다.

$\alpha$가 $A$의 매개화이면 $A - \{p, q\} = \alpha((0, 1))$은 공집합이 아니고 연결이다. $A \cap K \subseteq \{p, q\}$이다.

**(1).** (i) $p \notin K$이면 $A - \{q\}$는 $\mathbb{C} - K$에 포함되는 연결집합이고(호 (1)의 (ii)) $A - \{p, q\}$를 포함하므로 $U$에 포함된다([[connected-component|연결 성분]]의 (2)). 따라서 $p \in U$이다. $q \notin K$이면 같은 까닭으로 $q \in U$이다. 그러므로 $A - K \subseteq U$이다.

$U$는 공집합이 아닌 열린집합이고(여집합 (1)) $A$는 닫힌집합이므로 $U - A$는 열린집합이다. $A$는 공집합이 아닌 열린집합을 포함하지 않으므로(호 (3)) $U - A \ne \emptyset$이다.

$V$를 $U$가 아닌 $\mathbb{C} - K$의 성분이라 하자. $A - K \subseteq U$이므로 $V \cap A = \emptyset$이고, $V$는 $\mathbb{C} - (K \cup A)$에 포함되는 공집합이 아닌 연결집합이다. $V$를 포함하는 $\mathbb{C} - (K \cup A)$의 성분 $V'$은 $\mathbb{C} - K$에 포함되고 $V$와 만나는 연결집합이므로 $V' \subseteq V$이다. 따라서 $V' = V$이다. 곧 $V$는 $\mathbb{C} - (K \cup A)$의 성분이다.

$\mathbb{C} - (K \cup A)$의 나머지 점은 $U - A$의 점이다. $x \in U - A$이고 $W$가 $x$를 포함하는 $\mathbb{C} - (K \cup A)$의 성분이면, $W$는 $\mathbb{C} - K$에 포함되고 $U$와 만나는 연결집합이므로 $W \subseteq U$이고 $W \subseteq U - A$이다. $U - A$에서 $x$를 포함하는 연결 성분 $W_0$은 $\mathbb{C} - (K \cup A)$에 포함되는 연결집합이므로 $W_0 \subseteq W$이고, $W$는 $U - A$에 포함되는 연결집합이므로 $W \subseteq W_0$이다. 따라서 $W = W_0$이다.

(ii) $x \in A - K \subseteq U$이고 $r > 0$이라 하자. $B(x, r) \cap U$는 $x$를 품는 열린집합이고 $A$에 포함되지 않으므로(호 (3)) $U - A$를 만난다. $x \notin U - A$이므로 $x$는 $U - A$의 경계에 든다([[closure-in-a-metric-space|거리공간의 폐포]]의 (3)). 둘째 주장은 $x \in U$이므로 여집합 (3)의 마지막 문장에서 나온다.

**(2).** $a, b \in U - A$라 하자. $a$와 $b$는 $\mathbb{C} - K$의 같은 성분에 드므로 $K$는 $a$와 $b$를 가르지 않는다. $K_1, K_2 \subseteq K$이므로 여집합 (5)에 의해 $K_1$도 $K_2$도 가르지 않는다. $A$는 평면을 나누지 않으므로(호 (2)) $a$와 $b$를 가르지 않는다.

$q \notin K_1$이므로 $A \cap K_1 \subseteq \{p\}$이고, 이것은 [[connected-space|연결 부분집합]]이다. [[janiszewski-theorem|야니셰프스키 정리]]의 (1)에 의해 $A \cup K_1$은 $a$와 $b$를 가르지 않는다. $K_1 \cap K_2 = \emptyset$이고 $p \notin K_2$이므로 $(A \cup K_1) \cap K_2 = A \cap K_2 \subseteq \{q\}$이다. 같은 정리에 의해 $A \cup K_1 \cup K_2 = K \cup A$도 $a$와 $b$를 가르지 않는다. 따라서 $U - A$의 모든 두 점은 $\mathbb{C} - (K \cup A)$의 같은 성분에 들고, (1)의 (i)에 의해 $U - A$의 연결 성분은 하나이다.

$q \notin K$이면 $K_1 = K$, $K_2 = \emptyset$으로, $p \notin K$이면 $K_1 = \emptyset$, $K_2 = K$로 둔다.

**(3).** $U - A \ne \emptyset$이므로 성분은 적어도 하나이다. $p$나 $q$가 $K$에 들지 않으면 (2)에 의해 하나이다. $p, q \in K$라 하면 $K \cap A = \{p, q\}$이다. $U - A$의 서로 다른 세 연결 성분에 드는 점 $a_1$, $a_2$, $a_3$이 있다고 하자. (1)의 (i)에 의해 이들은 $\mathbb{C} - (K \cup A)$의 서로 다른 세 성분에 든다.

**두 로그와 정수.** $(i, j)$가 $(1, 2)$이거나 $(2, 3)$일 때 $u_{ij}(z) = (z - a_i)/(z - a_j)$라 하자. $a_i$와 $a_j$는 $\mathbb{C} - K$의 같은 성분 $U$에 드므로 판정 (2)에 의해 $u_{ij}$는 $K$ 위에서 연속 로그 $g_{ij}$를 갖는다. $A$는 콤팩트하고 축약가능하므로(호 (1)의 (i)) [[continuous-logarithm|연속 로그]]의 (6)의 (i)에 의해 $u_{ij}$는 $A$ 위에서 연속 로그 $h_{ij}$를 갖는다. $p$와 $q$에서 $\exp(g_{ij}) = \exp(h_{ij})$이므로 $g_{ij} - h_{ij}$의 값은 $2\pi i$의 정수배이고([[complex-exponential-is-onto|복소 지수함수의 상과 0 의 원상]]의 (1)),
$$
\begin{aligned}
n_{ij} &= \frac{1}{2\pi i}\bigl((g_{ij}(q) - h_{ij}(q)) \\
&\qquad - (g_{ij}(p) - h_{ij}(p))\bigr)
\end{aligned}
$$
는 정수이다.

**붙이기.** $F : K \cup A \to \mathbb{C}$가 연속이고 $0$을 값으로 갖지 않으며, $G$와 $H$가 각각 $K$와 $A$ 위의 $F$의 연속 로그이고 $G(p) - H(p) = G(q) - H(q)$이면, $F$는 $K \cup A$ 위에서 연속 로그를 갖는다. 실제로 그 같은 값을 $c$라 하면 $\exp(c) = 1$이므로 $H + c$도 $A$ 위의 연속 로그이고 $K \cap A = \{p, q\}$에서 $G$와 같다. $K$와 $A$는 닫힌집합이므로 두 함수는 $K \cup A$ 위의 연속함수로 붙는다([[pasting-lemma|붙이기 보조정리]]의 (1)과 (3)).

**세 점의 모순.** $z \in K \cup A$에서
$$
F(z) = u_{12}(z)^{n_{23}}\, u_{23}(z)^{-n_{12}}
$$
로 둔다. $G = n_{23}g_{12} - n_{12}g_{23}$과 $H = n_{23}h_{12} - n_{12}h_{23}$은 각각 $K$와 $A$ 위의 $F$의 연속 로그이다([[continuous-logarithm|연속 로그]]의 (3)의 (i)). 또
$$
\begin{aligned}
&(G - H)(q) - (G - H)(p) \\
&\quad = 2\pi i\,(n_{23}n_{12} - n_{12}n_{23}) = 0
\end{aligned}
$$
이므로 $F$는 $K \cup A$ 위에서 연속 로그를 갖는다. 그런데
$$
\begin{aligned}
F(z) &= (z - a_1)^{n_{23}} \\
&\quad \cdot (z - a_2)^{-n_{23} - n_{12}} \\
&\quad \cdot (z - a_3)^{n_{12}}
\end{aligned}
$$
이다. 판정 (3)에 의해 $\mathbb{C} - (K \cup A)$의 유계 성분에 드는 $a_i$의 지수는 $0$이다. 유계가 아닌 성분은 하나뿐이므로(여집합 (2)) 세 지수 가운데 적어도 둘이 $0$이고, 세 지수의 합이 $0$이므로 셋 다 $0$이다. 따라서 $n_{12} = 0$이다. 그러면 $g_{12} - h_{12}$의 값이 $p$와 $q$에서 같으므로 $u_{12}$가 $K \cup A$ 위에서 연속 로그를 갖고, 판정 (4)의 (i)에 의해 $K \cup A$는 $a_1$과 $a_2$를 가르지 않는다. 이것은 $a_1$과 $a_2$가 서로 다른 성분에 든다는 것과 어긋난다.

**(4).** $p, q \in B \subseteq K$이고 $A - \{p, q\}$는 $K$와 만나지 않으므로 $A \cap B = \{p, q\}$이다. [[simple-closed-curve|단순 닫힌 곡선]]의 (2)의 (ii)에 의해 $\mathcal{J}$는 단순 닫힌 곡선이다. $\mathcal{J} \subseteq K \cup A$이므로 $U - A$는 $\mathcal{J}$와 만나지 않는다. 또 $U \cap K = \emptyset$이고 안쪽과 바깥쪽은 $A$와 만나지 않으므로
$$
\begin{aligned}
V_1 &= U \cap \operatorname{ins}(\mathcal{J}), \\
V_2 &= U \cap \operatorname{outs}(\mathcal{J})
\end{aligned}
$$
는 서로소인 열린집합이고 합집합이 $U - A$이다.

$x \in A - \{p, q\}$라 하고 $r > 0$이라 하자. $x \in U$이고 $U$는 열린집합이므로 $B(x, s) \subseteq U$이고 $s \le r$인 실수 $s > 0$이 있다. $x \in \mathcal{J}$이므로 [[jordan-curve-theorem|조르당 곡선 정리]]의 (2)에 의해 $B(x, s)$는 안쪽도 바깥쪽도 만난다. 따라서 $B(x, r)$는 $V_1$도 $V_2$도 만난다. 특히 $V_1 \ne \emptyset$, $V_2 \ne \emptyset$이다. $x$는 $V_1$과 $V_2$에 들지 않으므로 둘의 경계에 든다. $x$가 $p$나 $q$이면 $x \in K$이므로 $x \notin U$이다. $\alpha$는 연속이므로 $B(x, r)$에 드는 $A - \{p, q\}$의 점 $y$가 있고, $y$를 중심으로 하고 $B(x, r)$에 포함되는 열린 공이 $V_1$도 $V_2$도 만난다. 따라서 $A$의 모든 점이 $V_1$과 $V_2$의 경계에 든다.

$U - A$의 연결 성분은 [[connected-space|연결공간]]의 (4)의 (i)에 의해 $V_1$이나 $V_2$에 포함된다. $V_1$과 $V_2$는 공집합이 아니므로 저마다 성분을 적어도 하나 포함하고, (3)에 의해 성분은 많아야 둘이다. 따라서 성분은 정확히 둘이고 하나는 $V_1$, 하나는 $V_2$에 포함된다. 성분의 합집합이 $V_1 \cup V_2$이므로 두 성분은 $V_1$과 $V_2$이다.

**(5).** (1)의 (i)에 의해 $\mathbb{C} - (K \cup A)$의 성분은 $U$가 아닌 $\mathbb{C} - K$의 성분 $N - 1$개와 $U - A$의 연결 성분이고, 이 둘은 서로소인 집합들이므로 겹치지 않는다. $U - A$의 연결 성분의 개수는 (3)에 의해 $1$이거나 $2$이고, (2)의 경우에는 $1$, (4)의 경우에는 $2$이다.

**(6).** $V$가 $\mathbb{C} - K$의 성분이면 $V$는 연결인 열린집합이므로 여집합 (7)에 의해 $V - E$는 연결인 열린집합이다. $V$는 열린 공을 포함하므로 무한집합이고 $V - E \ne \emptyset$이다. $V$마다 정한 $V - E$들은 서로소이고 합집합이 $\mathbb{C} - (K \cup E)$이다. $W$가 $V - E$와 만나는 $\mathbb{C} - (K \cup E)$의 성분이면 $W$는 $\mathbb{C} - K$에 포함되고 $V$와 만나는 연결집합이므로 $W \subseteq V$이고 $W \subseteq V - E$이다. $V - E$는 연결이므로 $V - E \subseteq W$이다. 따라서 $W = V - E$이다. 서로 다른 $V$에서 $V - E$는 서로소이고 공집합이 아니므로 서로 다르고, 개수가 같다.
:::

## 예시와 반례

:::example[두 원을 잇는 선분]
$K = \{z : |z| = 1\} \cup \{z : |z| = 2\}$이면 $\mathbb{C} - K$의 성분은 셋입니다. $1$과 $2$를 잇는 선분 $A$를 더합시다. $U = \{z : 1 < |z| < 2\}$이고, 두 끝점이 서로소인 콤팩트 집합 $K_1 = \{z : |z| = 1\}$과 $K_2 = \{z : |z| = 2\}$에 하나씩 있으므로 (2)에 의해 $U - A$는 연결입니다. $\mathbb{C} - (K \cup A)$의 성분은 그대로 셋입니다. 여기에 $-1$과 $-2$를 잇는 선분 $A'$을 하나 더 더하면, $K \cup A$ 안에 $-1$에서 $1$과 $2$를 거쳐 $-2$로 가는 단순 호가 있으므로 (4)에 의해 성분이 넷이 됩니다.
:::

:::counterexample[$K$를 여러 번 지나는 선분]
$K = \{z : |z| = 1\} \cup \{z : |z| = 2\}$에 $-2$와 $2$를 잇는 선분을 더하면 성분이 셋에서 다섯으로 늘어납니다. $B(0, 1)$과 원환이 저마다 둘로 갈라지기 때문입니다. 이 선분은 양 끝이 아닌 점 $-1$과 $1$에서 $K$와 만나므로 정리의 가정을 만족하지 않습니다.
:::

:::counterexample[호 대신 단순 닫힌 곡선을 더하기]
$K = \{0\}$이고 $\mathcal{J} = \{z : |z - 1| = 1\}$이라 합시다. $\mathcal{J}$는 $K$와 점 $0$ 하나에서만 만나지만, 더하면 여집합의 성분이 하나에서 둘로 늘어납니다. (2)에서 한 점에서만 닿는 $A$를 더해도 갈라지지 않는 것은 $A$가 평면을 나누지 않는 단순 호이기 때문입니다.
:::

## 확인 질문

:::check[$K = \emptyset$이면 이 정리는 무엇을 말하는가?]
$\mathbb{C} - K = \mathbb{C}$는 성분이 하나이고 $U = \mathbb{C}$입니다. $p$와 $q$가 $K$에 들지 않으므로 (2)에 의해 $\mathbb{C} - A$는 연결입니다. 단순 호는 평면을 나누지 않는다는 정리와 같은 말이고, 증명에서도 이 정리를 그대로 씁니다.
:::

:::check[(4)에서 $K$가 단순 호 $B$ 자신이면 무엇을 얻는가?]
$U = \mathbb{C} - B$이고, $\mathbb{C} - (A \cup B)$의 성분이 $\operatorname{ins}(\mathcal{J})$와 $\operatorname{outs}(\mathcal{J})$ 둘이라는 [[jordan-curve-theorem|조르당 곡선 정리]]를 다시 얻습니다. (5)로 세면 $N = 1$에서 $2$가 됩니다. 이 정리의 증명이 조르당 곡선 정리를 쓰므로 새로운 증명은 아닙니다.
:::
