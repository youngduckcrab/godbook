---
title: 정렬 가분 공간의 베어 정리
title_en: The Baire Category Theorem in Well-Orderably Separable Spaces
aliases: [정렬 가분 완비 거리공간의 베어 범주 정리, 선택 없이 증명하는 베어 범주 정리, Baire category theorem without choice]
kind: theorem
field: functional-analysis
msc: ["54E52", "46A30", "03E25"]
level: grad
summary: 완비이고 정렬 가분인 거리공간에서 조밀한 열린집합의 수열의 교집합은 조밀하다. 가분인 경우의 베어 범주 정리를 조밀한 수열 대신 정렬된 조밀한 집합으로 넓힌 것이고, 닫힌집합의 수열로 열린집합을 덮으면 그 가운데 하나가 공을 포함한다는 꼴도 함께 얻는다.
requires: [well-orderably-separable-space, closed-sets-selection-theorem, baire-category-theorem, cantor-complete-metric-space, complete-metric-space, open-ball, dense-subset, interior-and-closure, recursion-theorem, topology-examples, diameter]
proof: full
sources:
  - ref: karagila-zornian-functional-analysis
    loc: "2.3 Do we really need the axiom of choice?, Theorem 17 과 증명 (p.10)"
    checked: original
    note: "가분인 완비 거리공간의 경우이다. 출처의 증명은 조밀한 수열에서 번호가 가장 작은 점을 차례로 고른다. 이 항목은 번호 대신 정렬된 조밀한 집합과 자연수의 순서쌍의 정렬을 쓰고, 반지름과 중심을 한꺼번에 고른다. 가까운 점을 좇는 길은 출처의 것과 같다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "BaireSpace.of_completelyPseudoMetrizable (Topology/Baire/CompleteMetrizable.lean:27)"
    checked: original
    note: "모든 완비 유사거리공간에 대한 진술이고 선택을 쓴다. 이 항목은 정렬 가분을 가정하는 대신 선택을 쓰지 않는다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 증명 (6) (p.4)"
    checked: original
    note: "가분인 완비 거리공간의 베어 범주 정리에 선택이 필요 없다고 적는다((5))."
  - ref: arcozzi-functional-analysis
    loc: "3.5절, Theorem 3.12 와 증명 (p.71)"
    checked: original
    note: "모든 완비 거리공간에서 진술하고, 공의 중심과 반지름을 차례로 골라 증명한다. 이 항목은 정렬 가분을 가정하여 그 고르는 일을 정렬 순서로 정한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
정렬 가분과 정렬된 조밀한 집합은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이고, 완비는 모든 코시 수열이 수렴한다는 [[complete-metric-space|완비 거리공간]]의 뜻이다. 거리공간에는 거리위상([[topology-examples|위상의 예]])을 준다. 열린 공 $B(x, r)$와 닫힌 공 $C(x, r)$는 [[open-ball|열린 공]], 조밀하다는 것은 [[dense-subset|조밀한 부분집합]], 내부와 폐포는 [[interior-and-closure|내부와 폐포]]의 것이다.

$(X, d)$가 완비인 정렬 가분 거리공간이라 하자. 다음이 성립한다.

1. (조밀한 열린집합) $(G_n)$이 $X$의 열린집합의 수열이고 모든 $G_n$이 $X$에서 조밀하면, $\bigcap \{G_n : n \in \mathbb{N}\}$은 $X$에서 조밀하다. $X \ne \emptyset$이면 이 교집합은 공집합이 아니다.
2. (닫힌집합으로 덮기) $(F_n)$이 $X$의 닫힌집합의 수열이고 $U$가 $X$의 공집합이 아닌 열린집합이며 $U \subseteq \bigcup \{F_n : n \in \mathbb{N}\}$이면, $B(x, r) \subseteq F_n \cap U$인 자연수 $n$과 $x \in X$와 실수 $r > 0$이 있다.
3. (폐포의 내부가 공집합인 집합) $(A_n)$이 $X$의 부분집합의 수열이고 모든 $n$에서 $\operatorname{Int} \overline{A_n} = \emptyset$이면, $X - \bigcup \{A_n : n \in \mathbb{N}\}$은 $X$에서 조밀하다.
4. (닫힌 부분집합) $E$가 $X$의 닫힌집합이면 부분공간 거리를 준 $E$에서도 (1)–(3)이 성립한다.
5. (가분인 경우) $X$가 완비이고 가분이면 (1)–(4)가 아무 가정 없이 성립한다.
:::

:::english
Well-orderably separable spaces and well-ordered dense sets are as in the entry on well-orderably separable spaces, and complete means that every Cauchy sequence converges. Metric spaces carry the metric topology. Open balls $B(x, r)$, closed balls $C(x, r)$, density, interior and closure are as in the corresponding entries.

Let $(X, d)$ be a complete well-orderably separable metric space. The following hold.

1. (Dense open sets) If $(G_n)$ is a sequence of open subsets of $X$ and every $G_n$ is dense in $X$, then $\bigcap \{G_n : n \in \mathbb{N}\}$ is dense in $X$. If $X \ne \emptyset$, this intersection is nonempty.
2. (Covering by closed sets) If $(F_n)$ is a sequence of closed subsets of $X$, $U$ is a nonempty open subset of $X$, and $U \subseteq \bigcup \{F_n : n \in \mathbb{N}\}$, then there are a natural number $n$, a point $x \in X$ and a real $r > 0$ with $B(x, r) \subseteq F_n \cap U$.
3. (Sets whose closure has empty interior) If $(A_n)$ is a sequence of subsets of $X$ with $\operatorname{Int} \overline{A_n} = \emptyset$ for every $n$, then $X - \bigcup \{A_n : n \in \mathbb{N}\}$ is dense in $X$.
4. (Closed subsets) If $E$ is a closed subset of $X$, then (1)–(3) also hold in $E$ with the subspace metric.
5. (The separable case) If $X$ is complete and separable, then (1)–(4) hold without any further assumption.
:::

## 직관

조밀한 열린집합은 어디에나 가까이 있으면서, 한 점이 들면 그 둘레의 작은 공도 함께 듭니다. 그래서 공을 점점 줄여 가며 $G_1$ 안으로, 다시 $G_2$ 안으로 들여보낼 수 있습니다. 공들이 한 점으로 모이면 그 점은 모든 $G_n$에 듭니다.

어려운 곳은 "공을 하나 고른다"를 끝없이 되풀이하는 일입니다. 고를 수 있는 공이 많으므로 고르는 규칙을 먼저 정해야 합니다. [[baire-category-theorem|베어 범주 정리]]에서는 공간이 가분이라고 가정하고 조밀한 수열에서 번호가 가장 작은 점을 골랐습니다. 그 증명에서 번호가 한 일은 가장 작은 것이 있다는 것뿐입니다. 정렬된 조밀한 집합 $D$만 있으면 같은 일을 할 수 있습니다. 중심은 $D$에서, 반지름은 $1/m$ 꼴에서 고르고, 순서쌍 $(a, m)$ 가운데 가장 작은 것을 씁니다.

(2)는 (1)을 뒤집어 읽은 것입니다. 이 단원의 정리들은 대부분 (2)를 씁니다. 공집합이 아닌 공간을 닫힌집합의 수열로 덮으면, 그 가운데 하나는 열린 공을 통째로 담고 있습니다.

## 증명

:::idea
$D \times \mathbb{N}$을 정렬해 두고, 조건을 만족하는 공의 중심과 반지름의 번호를 매번 가장 작은 순서쌍으로 정한다.
:::

:::hint
공집합이 아닌 열린집합 $W$ 안에 중심이 $D$의 점이고 반지름이 $1/m$인 닫힌 공이 있는가?
:::

:::hint
완비와 정렬 가분에서 칸토어 완비가 나온다. 줄어드는 닫힌 공들에 이것을 쓴다.
:::

:::proof
$(D, \preceq)$를 $X$의 정렬된 조밀한 집합이라 하자. 정렬 가분 공간의 (4)에 의해 $D \times \mathbb{N}$을 정렬할 수 있다. 정렬 순서를 하나 정해 둔다. $e = (a, m) \in D \times \mathbb{N}$에 대하여 $B_e = B(a, 1/m)$, $C_e = C(a, 1/m)$으로 쓴다.

*열린집합 안의 작은 공.* $W$가 $X$의 공집합이 아닌 열린집합이고 $n$이 자연수이면, $m \ge n$이고 $C_e \subseteq W$인 $e = (a, m)$이 있다. $x \in W$와 $B(x, r) \subseteq W$인 $r > 0$을 잡고, $m \ge n$이고 $2/m < r$인 자연수 $m$을 잡는다. $D$가 조밀하므로 $d(a, x) < 1/m$인 $a \in D$가 있다. $y \in C(a, 1/m)$이면 $d(y, x) < 1/m + 1/m < r$이므로 $y \in W$이다.

**(1).** $X = \emptyset$이면 보일 것이 없다. $X \ne \emptyset$이라 하고 $V$를 $X$의 공집합이 아닌 열린집합이라 하자. $V$가 교집합과 만나는 것을 보이면 된다. $G_1$은 조밀하므로 $V \cap G_1$은 공집합이 아닌 열린집합이다. $e_1$을 $C_e \subseteq V \cap G_1$인 가장 작은 $e \in D \times \mathbb{N}$이라 하자. $e_n$이 정해졌으면 $B_{e_n}$은 중심을 원소로 갖는 열린집합이고 $G_{n+1}$은 조밀하므로 $B_{e_n} \cap G_{n+1}$은 공집합이 아닌 열린집합이다. $e_{n+1}$을 $m \ge n + 1$이고
$$
C_e \subseteq B_{e_n} \cap G_{n+1}
$$
인 가장 작은 $e = (a, m)$이라 하자. 이 규칙은 $(n, e_n)$에서 $e_{n+1}$을 하나로 정하므로 [[recursion-theorem|재귀 정리]]에 의해 수열 $(e_n)$이 있다.

$C_{e_n}$은 공집합이 아닌 닫힌집합이고 $C_{e_{n+1}} \subseteq C_{e_n}$이며 [[diameter|지름]]은 $2/n$ 이하이다. [[closed-sets-selection-theorem|닫힌집합에서 고르는 함수]]의 (4)에 의해 $X$는 [[cantor-complete-metric-space|칸토어 완비]]이므로, 칸토어 완비인 거리공간의 (1)의 (i)에 의해 모든 $C_{e_n}$에 드는 점 $p$가 있다. $C_{e_1} \subseteq V \cap G_1$이고 $C_{e_{n+1}} \subseteq G_{n+1}$이므로 $p \in V$이고 모든 $n$에서 $p \in G_n$이다.

$X \ne \emptyset$이면 $V = X$로 두어 교집합이 공집합이 아님을 얻는다.

**(2).** 모든 $n$에서 $F_n \cap U$가 어떤 열린 공도 포함하지 않는다고 하자. 그러면 $U$에 포함되는 공집합이 아닌 열린집합은 어느 $F_n$에도 포함되지 않는다. $H_n = (X - F_n) \cup (X - \overline{U})$라 하자. $H_n$은 열린집합이다. $H_n$은 조밀하다. $W$가 공집합이 아닌 열린집합이라 하자. $W$가 $\overline{U}$에 포함되지 않으면 $W \cap H_n \ne \emptyset$이다. $W \subseteq \overline{U}$이면 $W \cap U$는 공집합이 아닌 열린집합이므로 $F_n$에 포함되지 않고, 따라서 $W \cap H_n \ne \emptyset$이다.

(1)에 의해 모든 $H_n$에 드는 $x \in U$가 있다. $x \in \overline{U}$이므로 모든 $n$에서 $x \notin F_n$이다. 이것은 $U \subseteq \bigcup \{F_n : n \in \mathbb{N}\}$에 어긋난다.

**(3).** $G_n = X - \overline{A_n}$은 열린집합이고, 내부와 폐포의 (6)에 의해 그 폐포는 $X - \operatorname{Int} \overline{A_n} = X$이다. (1)에 의해 $\bigcap \{G_n : n \in \mathbb{N}\}$은 조밀하고, 이 집합은 $X - \bigcup \{A_n : n \in \mathbb{N}\}$에 포함된다.

**(4).** 닫힌집합에서 고르는 함수의 (3)에 의해 $E$는 완비이고 정렬 가분이다.

**(5).** 정렬 가분 공간의 (1)의 (i)에 의해 가분인 공간은 정렬 가분이다.
:::

## 예시와 반례

:::example[비가산 집합으로 첨자를 붙인 공간]
[[countable-ordinals|가산 서수 전체의 집합]]을 $W$라 하고 $X = \ell^2(W)$라 합시다. $W$는 정렬할 수 있으므로 [[well-orderably-separable-space|정렬 가분 공간]]의 (6)에 의해 $X$는 정렬 가분이고, $W$가 비가산이므로 가분은 아닙니다. $\gamma \in W$마다 $G_\gamma = \{x \in X : x(\gamma) \ne 0\}$은 열린집합이고 조밀합니다. $x(\gamma) = 0$이면 $\gamma$ 좌표만 조금 바꾸면 되기 때문입니다. 서로 다른 $\gamma_1, \gamma_2, \dots$를 잡으면 (1)에 의해 이 좌표들이 모두 $0$이 아닌 벡터 전체가 조밀합니다. $x(\gamma_n) = 2^{-n}$이고 다른 좌표가 $0$인 벡터가 그 하나입니다.
:::

:::counterexample[조밀한 열린집합을 너무 많이 모으면]
같은 $X = \ell^2(W)$에서 $G_\gamma$를 모든 $\gamma \in W$에 걸쳐 모으면 교집합은 공집합입니다. $x \in \ell^2(W)$의 $0$이 아닌 좌표는 [[countably-infinite-set|가산 개]]뿐이기 때문입니다. $\lvert x(\gamma) \rvert \ge 1/k$인 $\gamma$는 많아야 $k^2 \lVert x \rVert^2$개이고, $k = 1, 2, \dots$에 대한 이 유한집합들을 $W$의 순서로 차례로 늘어놓으면 가산집합이 됩니다. $W$는 비가산이므로 $x(\gamma) = 0$인 $\gamma$가 있습니다. (1)은 수열로 늘어놓은 조밀한 열린집합에 대한 정리입니다.
:::

:::counterexample[완비가 아닌 공간]
$\mathbb{Q}$에 보통 거리를 주면 가분이므로 정렬 가분입니다. 유리수를 $r_1, r_2, \dots$로 늘어놓고 $G_n = \mathbb{Q} - \{r_n\}$이라 하면 모두 조밀한 열린집합이지만 교집합은 공집합입니다. 완비라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 $X = U$이고 $F_n$이 모두 한 점 집합이면 무엇을 말하는가?]
완비이고 정렬 가분인 공간이 한 점 집합의 수열로 덮이면 $B(x, r) \subseteq \{x\}$인 점, 곧 그 둘레에 다른 점이 없는 점이 있다는 말입니다. 둘레에 언제나 다른 점이 있는 공간은 그렇게 덮이지 않습니다. 영공간이 아닌 정렬 가분 바나흐 공간이 그런 공간입니다.
:::

:::check[증명에서 중심만 $D$에서 고르고 반지름을 "충분히 작은 실수"라고만 하면 무엇이 빠지는가?]
반지름을 정하는 규칙이 빠집니다. 반지름이 될 수 있는 실수는 많고 그 가운데 가장 작은 것은 없습니다. 반지름을 $1/m$ 꼴로 묶고 $(a, m)$을 정렬된 집합 $D \times \mathbb{N}$에서 고르면 단계마다 공이 하나로 정해집니다.
:::
