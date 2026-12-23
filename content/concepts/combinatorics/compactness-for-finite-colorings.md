---
title: 유한 색칠의 콤팩트성
title_en: Compactness for Finite Colorings
aliases: [색칠의 콤팩트성 원리, 금지된 무늬를 피하는 색칠, 유한 부분집합의 색칠에서 전체의 색칠로, compactness principle for colorings, compactness principle in Ramsey theory]
kind: theorem
field: combinatorics
msc: ["05D10", "05C15"]
level: undergrad
summary: 가산집합을 유한 개의 색으로 칠할 때, 유한 부분집합 위의 금지된 무늬들이 주어졌다고 하자. 모든 유한 부분집합에 금지된 무늬가 하나도 없는 색칠이 있으면 전체에도 그런 색칠이 있다. 뒤집어 말하면, 전체의 모든 색칠에 나타나는 한 색의 유한집합은 어떤 유한 부분집합의 모든 색칠에도 나타난다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, image-and-preimage, inverse-function, adding-or-removing-an-element, mathematical-induction, finite-set, subset-of-finite-set, image-of-finite-set, countably-infinite-set, natural-numbers-are-infinite, prime-number, well-ordering-principle, recursion-theorem, infinite-subsets-of-naturals]
proof: full
sources:
  - ref: gasarch-termination-and-ramsey
    loc: "부록 C.4 Proof of the Finite Ramsey Theorem from the Infinite Ramsey Theorem, Theorem C.10 의 증명, p.38–40"
    checked: original
    note: "증명의 길이다. 출처는 무한 램지 정리에서 유한 램지 정리를 얻는 증명 안에서 이 논법을 쓴다. 자연수의 쌍을 한 줄로 늘어놓고, 쌍마다 무한히 많은 색칠 COL_j 가 주는 색을 차례로 정해 전체의 색칠을 만든다. 출처는 n 마다 색칠 COL_j 하나가 있다고 두고 시작한다. 이 항목은 이 논법을 떼어 금지된 무늬에 관한 정리로 적었고, 색칠을 하나씩 잡아 두지 않고 넓힐 수 있는 색칠이 있는지만 물어 다음 색을 정한다."
  - ref: dinasso-luperi-baglini-rado-theorem
    loc: "4.2 The principle of compactness, Theorem 4.6, p.7–8"
    checked: original
    note: "(2)에 해당하는 진술이 있다. 출처의 Theorem 4.6 은 아무 집합 X 와 유한집합만 원소로 갖는 ℱ 에 대하여, X 의 모든 r-색칠에 한 색인 ℱ 의 원소가 있는 것은 어떤 유한 부분집합 Y 에서 이미 그럴 때라고 진술한다. 출처는 색칠 전체의 곱공간이 콤팩트라는 것(티호노프 정리)으로 증명하고, 각주 6 에 선택 공리를 쓴다고 적는다. 이 항목은 가산집합에서만 진술하고 재귀로 색칠을 만든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 $\{1, \dots, r\}$은 [[finite-set]]의 것이고, 가산집합은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 함수의 제한 $h|_W$는 [[adding-or-removing-an-element]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]). $Y$는 집합이고 $r$은 자연수이다. $Z \subseteq Y$일 때 함수 $h : Z \to \{1, \dots, r\}$을 $Z$의 색칠이라 부르고 $\{1, \dots, r\}$의 원소를 색이라 부른다.

**금지된 무늬.** $Y$의 유한 부분집합 $F$와 함수 $g : F \to \{1, \dots, r\}$의 순서쌍 $(F, g)$를 $Y$의 **무늬**(pattern)라 한다. $\mathcal{T}$가 $Y$의 무늬를 원소로 하는 집합이라 하자. $Z$의 색칠 $h$가 $\mathcal{T}$를 **피한다**(avoids)는 것은 정확히, $F \subseteq Z$이고 $h|_F = g$인 $(F, g) \in \mathcal{T}$가 없다는 것이다.

다음이 성립한다. (1)과 (2)에서 $Y$는 가산집합이다.

1. (콤팩트성) $\mathcal{T}$가 $Y$의 무늬를 원소로 하는 집합이고, $Y$의 모든 유한 부분집합 $Z$에 $\mathcal{T}$를 피하는 색칠이 있으면, $Y$에 $\mathcal{T}$를 피하는 색칠 $h : Y \to \{1, \dots, r\}$이 있다.
2. (한 색인 유한집합) $\mathcal{F}$가 $Y$의 유한 부분집합을 원소로 하는 집합이고 다음이 성립한다고 하자.
   - (가) $Y$의 모든 색칠 $h$에 대하여, 어떤 색 $j$가 있어 모든 $y \in F$에서 $h(y) = j$인 $F \in \mathcal{F}$가 있다.

   그러면 $Y$의 유한 부분집합 $Z$로서 다음을 만족하는 것이 있다.
   - (나) $Z \subseteq Z' \subseteq Y$인 모든 $Z'$과 $Z'$의 모든 색칠 $h$에 대하여, $F \subseteq Z$이고 어떤 색 $j$가 있어 모든 $y \in F$에서 $h(y) = j$인 $F \in \mathcal{F}$가 있다.
3. (제한과 빈 무늬) $W \subseteq Z \subseteq Y$이고 $Z$의 색칠 $h$가 $\mathcal{T}$를 피하면, $W$의 색칠 $h|_W$도 $\mathcal{T}$를 피한다. $(\emptyset, \emptyset) \in \mathcal{T}$이면 $Y$의 어떤 부분집합의 어떤 색칠도 $\mathcal{T}$를 피하지 않는다. $(\emptyset, \emptyset) \notin \mathcal{T}$이면 $\emptyset$의 하나뿐인 색칠은 $\mathcal{T}$를 피한다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)을 쓴다.
:::

:::english
Finite sets and $\{1, \dots, r\}$ are those of the entry on finite sets, and countable sets are those of the entry on countably infinite sets. The restriction $h|_W$ of a function is that of the entry on adding or removing an element. $\mathbb{N}$ is the set of positive integers. $Y$ is a set and $r$ is a natural number. For $Z \subseteq Y$ a function $h : Z \to \{1, \dots, r\}$ is called a coloring of $Z$, and the elements of $\{1, \dots, r\}$ are called colors.

**Forbidden patterns.** An ordered pair $(F, g)$ of a finite subset $F$ of $Y$ and a function $g : F \to \{1, \dots, r\}$ is called a **pattern** of $Y$. Let $\mathcal{T}$ be a set whose elements are patterns of $Y$. A coloring $h$ of $Z$ **avoids** $\mathcal{T}$ exactly when there is no $(F, g) \in \mathcal{T}$ with $F \subseteq Z$ and $h|_F = g$.

The following hold. In (1) and (2) $Y$ is a countable set.

1. (Compactness) If $\mathcal{T}$ is a set of patterns of $Y$ and every finite subset $Z$ of $Y$ has a coloring avoiding $\mathcal{T}$, then $Y$ has a coloring $h : Y \to \{1, \dots, r\}$ avoiding $\mathcal{T}$.
2. (Finite sets of one color) Let $\mathcal{F}$ be a set whose elements are finite subsets of $Y$, and suppose the following.
   - (가) For every coloring $h$ of $Y$ there is an $F \in \mathcal{F}$ such that, for some color $j$, $h(y) = j$ for all $y \in F$.

   Then there is a finite subset $Z$ of $Y$ with the following property.
   - (나) For every $Z'$ with $Z \subseteq Z' \subseteq Y$ and every coloring $h$ of $Z'$ there is an $F \in \mathcal{F}$ with $F \subseteq Z$ such that, for some color $j$, $h(y) = j$ for all $y \in F$.
3. (Restrictions and the empty pattern) If $W \subseteq Z \subseteq Y$ and a coloring $h$ of $Z$ avoids $\mathcal{T}$, then the coloring $h|_W$ of $W$ avoids $\mathcal{T}$ as well. If $(\emptyset, \emptyset) \in \mathcal{T}$, no coloring of any subset of $Y$ avoids $\mathcal{T}$. If $(\emptyset, \emptyset) \notin \mathcal{T}$, the only coloring of $\emptyset$ avoids $\mathcal{T}$.

For the order of the integers the proofs use (Z1) of the entry on prime numbers and (Z5)–(Z7) of the entry on the well-ordering principle.
:::

## 직관

규칙이 있는 색칠 문제를 생각해 봅시다. "이 다섯 칸을 이렇게 칠하면 안 된다"는 규칙이 여럿, 어쩌면 무한히 많이 있습니다. 규칙 하나하나는 유한 개의 칸에 대한 말입니다. 이 정리는 유한 개의 칸만 보면 언제나 규칙을 지켜 칠할 수 있을 때, 무한히 많은 칸 전체도 한꺼번에 규칙을 지켜 칠할 수 있다고 합니다.

유한한 조각들의 색칠을 그냥 합칠 수는 없습니다. 칸이 $10$개일 때의 색칠과 $11$개일 때의 색칠이 처음부터 다를 수 있기 때문입니다. 첫 칸에 빨강을 칠해도 처음 $100$칸까지는 문제가 없지만 $101$번째 칸에서 막힐 수도 있습니다. 그래서 칸을 한 줄로 늘어놓고 앞에서부터 색을 정하되, 지금까지의 색칠이 "아무리 큰 조각까지도 넓혀지는" 것만 남깁니다. 다음 칸에 쓸 수 있는 색은 유한 개이고 넓힐 수 있는 조각은 무한히 많으므로, 어떤 색은 무한히 많은 조각에서 통합니다. 그 색을 쓰면 남은 색칠도 같은 성질을 갖습니다.

이름이 같은 다른 정리들이 있습니다. 위상공간의 콤팩트성은 열린집합의 덮개에 관한 성질이고, 논리의 콤팩트성 정리는 문장의 집합과 모형에 관한 정리입니다. 이 항목의 정리는 색칠에 관한 말이고, 증명에 그 둘을 쓰지 않습니다. 셋은 "유한한 부분마다 되면 전체에서도 된다"는 모양이 닮았습니다. [[coloring-of-countable-graph-by-compactness|유한 부분그래프가 k-색칠 가능하면 가산 그래프도 k-색칠 가능하다]]는 정리는 논리의 콤팩트성 정리로 증명한 것인데, 변의 두 끝점이 같은 색인 무늬를 모두 금지하면 이 항목의 (1)에서도 나옵니다.

## 증명

:::idea
$Y$의 원소를 $e(1), e(2), \dots$로 늘어놓고 처음 $n$개의 색칠을 차례로 넓힌다. "무한히 많은 $N$에서, 처음 $N$개의 피하는 색칠로 넓혀진다"는 성질을 지키는 가장 작은 색을 다음 색으로 쓴다. 금지된 무늬는 유한집합 위에 있으므로 어느 단계에서 이미 피했다.
:::

:::hint
$e(1)$에 칠할 수 있는 색이 $1$과 $2$뿐이라고 합시다. $N$마다 처음 $N$개의 피하는 색칠이 있습니다. 색 $1$로 시작하는 것이 있는 $N$과 색 $2$로 시작하는 것이 있는 $N$ 가운데 적어도 한쪽은 무한히 많습니다. 어느 쪽을 써야 합니까?
:::

:::hint
전체의 색칠 $h$가 금지된 무늬 $(F, g)$를 가졌다고 합시다. $F$는 유한집합이므로 처음 $m$개의 원소 안에 모두 듭니다. $h$의 처음 $m$개의 부분은 어떤 성질을 가지고 있었습니까?
:::

:::proof
이 증명에서 "앞 항목의 (n)"은 [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (n)을 뜻한다. $W \subseteq Z$이고 $h$, $h'$이 각각 $W$, $Z$의 색칠일 때 $h'|_W = h$이면 $h'$이 $h$를 넓힌다고 하자.

**(3)** $F \subseteq W$이면 $F \subseteq Z$이고 $(h|_W)|_F = h|_F$이다. 따라서 $h|_W$가 피하지 못하는 $(F, g) \in \mathcal{T}$가 있으면 $h$도 피하지 못한다. $\emptyset$은 모든 $Z$의 부분집합이고 $h|_\emptyset = \emptyset$이므로, $(\emptyset, \emptyset) \in \mathcal{T}$이면 $Z$의 색칠은 $\mathcal{T}$를 피하지 않는다. $F \subseteq \emptyset$인 무늬 $(F, g)$는 $(\emptyset, \emptyset)$뿐이므로 마지막 문장이 성립한다.

**(1)** $Y$가 유한집합이면 $Z = Y$에 가정을 쓰면 된다. $Y$가 가산 무한이라 하고 전단사 $e : \mathbb{N} \to Y$를 하나 잡는다. $0$ 이상인 정수 $n$에 대하여
$$
Z_n = e(\{1, \dots, n\})
$$
로 둔다. $Z_0 = \emptyset$이고, $Z_n$은 유한집합이며([[image-of-finite-set|유한집합의 상]]의 1), $n \le N$이면 $Z_n \subseteq Z_N$이다. $e$가 단사이므로 $e(n+1) \notin Z_n$이고 $Z_{n+1} = Z_n \cup \{e(n+1)\}$이다.

*좋은 색칠.* $Z_n$의 색칠 $h$가 **좋다**는 것을, 무한히 많은 자연수 $N$에서 "$N \ge n$이고, $h$를 넓히고 $\mathcal{T}$를 피하는 $Z_N$의 색칠이 있다"가 성립한다는 뜻으로 쓴다. $Z_0$의 하나뿐인 색칠 $\emptyset$은 좋다. 가정에 의해 모든 $N$에서 $Z_N$에 $\mathcal{T}$를 피하는 색칠이 있고, 어느 색칠이나 $\emptyset$을 넓히기 때문이다.

*한 칸 넓히기.* $Z_n$의 색칠 $h$가 좋다고 하자. $j \in \{1, \dots, r\}$에 대하여 $h$를 넓히고 $e(n+1)$에서의 값이 $j$인 $Z_{n+1}$의 색칠을 $h^{(j)}$로 쓴다. $h^{(j)}$가 좋은 $j$가 있음을 보이자. 좋다는 조건이 성립하는 $N$ 가운데 $N \ge n + 1$인 것 전체의 집합을 $M$이라 하면, 앞 항목의 (3)의 (iii)에 의해 $M$은 무한집합이다(많아야 $n$ 하나를 뺐다). $N \in M$에 대하여
$$
\begin{aligned}
I_N = \{&j \in \{1, \dots, r\} : \\
&h^{(j)} \text{를 넓히고 } \mathcal{T} \text{를} \\
&\text{피하는 } Z_N \text{의 색칠이 있다}\}
\end{aligned}
$$
이라 하자. $N \in M$이므로 $h$를 넓히고 $\mathcal{T}$를 피하는 $Z_N$의 색칠 $h'$이 있다. $j = h'(e(n+1))$이면 $h'$은 $h^{(j)}$를 넓히므로 $j \in I_N$이고, 따라서 $I_N \ne \emptyset$이다. $N$을 $I_N$의 가장 작은 원소로 보내는 함수 $M \to \{1, \dots, r\}$에 앞 항목의 (6)을 쓰면, $I_N$의 가장 작은 원소가 $j$인 $N \in M$이 무한히 많은 $j$가 있다. 그 $N$에서는 $j \in I_N$이고 $N \ge n + 1$이므로 $h^{(j)}$는 좋다. 이 논법에서 $N$마다 $h'$을 하나씩 정해 두지는 않았다. $I_N$은 색칠이 있는지 없는지만으로 정해진다.

*재귀.* 어떤 $n \ge 0$에 대한 $Z_n$의 좋은 색칠 전체의 집합을 $\mathcal{G}$라 하자. $e$가 단사이므로 $n \ne n'$이면 $Z_n \ne Z_{n'}$이고($Z_n$은 원소를 $n$개 갖는다), 따라서 $h \in \mathcal{G}$의 정의역이 $Z_n$인 $n$은 $h$에 의해 하나로 정해진다. $h \in \mathcal{G}$에 대하여 $h^{(j)}$가 좋은 $j$ 가운데 가장 작은 것을 쓴 $h^{(j)}$를 $h^{+} \in \mathcal{G}$라 하자. [[recursion-theorem|재귀 정리]]를 상태의 집합 $\mathcal{G}$와 $(n, h)$를 $h^{+}$로 보내는 함수에 쓰면, $n$에서의 값을 $h_n$으로 쓸 때
$$
h_1 = \emptyset^{+}, \qquad h_{n+1} = (h_n)^{+}
$$
인 함수 $\mathbb{N} \to \mathcal{G}$를 얻는다. 귀납에 의해 $h_n$은 $Z_n$의 좋은 색칠이고, $h_{n+1}$이 $h_n$을 넓히므로 $n \le m$이면 $h_m$은 $h_n$을 넓힌다.

*전체의 색칠.* $y \in Y$는 하나뿐인 자연수 $n$에 의해 $y = e(n)$이다. $h(y) = h_n(y)$로 정하면 $h$는 $Y$의 색칠이다. $m$이 자연수이고 $y = e(n) \in Z_m$이면 $e$가 단사이므로 $n \le m$이고, $h_m$이 $h_n$을 넓히므로 $h_m(y) = h_n(y) = h(y)$이다. 곧 모든 $m$에서 $h|_{Z_m} = h_m$이다.

*$h$가 피한다는 것.* $h$가 $\mathcal{T}$를 피하지 않는다고 하면 $h|_F = g$인 $(F, g) \in \mathcal{T}$가 있다. $\{n \in \mathbb{N} : e(n) \in F\}$는 $e$에 의해 $F$와 전단사로 대응하므로 유한집합이고, 앞 항목의 (3)의 (i)에 의해 이 집합의 모든 원소가 $m$ 이하인 자연수 $m$이 있다. 따라서 $F \subseteq Z_m$이다. $h_m$은 좋으므로 $N \ge m$과, $h_m$을 넓히고 $\mathcal{T}$를 피하는 $Z_N$의 색칠 $h'$이 있다. 그런데 $F \subseteq Z_m \subseteq Z_N$이고
$$
h'|_F = h_m|_F = h|_F = g
$$
이므로 $h'$은 $\mathcal{T}$를 피하지 않는다. 이것은 모순이다.

**(2)** $F \in \mathcal{F}$이고 $g : F \to \{1, \dots, r\}$이 어떤 색 $j$에 대하여 모든 $y \in F$에서 $g(y) = j$인 함수인 무늬 $(F, g)$ 전체의 집합을 $\mathcal{T}$라 하자. $Z \subseteq Y$의 색칠 $h$가 $\mathcal{T}$를 피하지 않는 것은 정확히, $F \subseteq Z$이고 어떤 색 $j$가 있어 모든 $y \in F$에서 $h(y) = j$인 $F \in \mathcal{F}$가 있을 때이다. (가)에 의해 $Y$에는 $\mathcal{T}$를 피하는 색칠이 없다. 따라서 (1)에 의해 $\mathcal{T}$를 피하는 색칠이 없는 유한 부분집합 $Z$가 있다. $Z \subseteq Z' \subseteq Y$이고 $h$가 $Z'$의 색칠이면 $h|_Z$는 $\mathcal{T}$를 피하지 않으므로 $F \subseteq Z$이고 $h|_Z$의 값이 $F$에서 모두 같은 $F \in \mathcal{F}$가 있다. $h$와 $h|_Z$는 $F$에서 같은 값을 가지므로 (나)가 성립한다.
:::

## 예시와 반례

:::example[이웃한 두 수의 색이 다른 색칠]
$Y = \mathbb{N}$, $r = 2$이고, $n$마다 $n$과 $n + 1$의 색이 같은 두 무늬를 금지합시다. 처음 $N$개의 수에서 피하는 색칠은 $1, 2, 1, 2, \dots$와 $2, 1, 2, 1, \dots$ 둘입니다. $e(n) = n$으로 증명을 따라가면 $h_1$은 $1$에 색 $1$을 주고(두 색이 모두 좋으므로 작은 것을 씁니다), 그다음부터는 색이 하나로 정해져 $h$는 홀수에 $1$, 짝수에 $2$를 줍니다.
:::

:::example[네 번째 수까지만 넓혀지는 색칠]
$Y = \mathbb{N}$, $r = 2$이고 금지된 무늬는 $1$의 색이 $1$이고 $5$의 색이 $1$인 것과, $1$의 색이 $1$이고 $5$의 색이 $2$인 것 둘뿐이라 합시다. $1$에 색 $1$을 주는 색칠은 $\{1, 2, 3, 4\}$에서는 금지된 무늬를 피합니다. $\{1, 2, 3, 4, 5\}$로는 넓힐 수 없습니다. 그래서 $1$의 색 $1$은 증명의 뜻으로 좋지 않고, 증명은 $1$에 색 $2$를 줍니다. "지금까지 피했다"만으로 다음 색을 정하면 안 되는 까닭입니다.
:::

:::counterexample[무한집합이 한 색이 되는 것을 금지하기]
(2)에서 $\mathcal{F}$의 원소가 유한집합이라는 가정을 빼 봅시다. $Y = \mathbb{N}$, $r = 2$이고 $\mathcal{F}$를 $\mathbb{N}$의 무한 부분집합 전체의 집합으로 두면, $\mathbb{N}$의 모든 색칠에 한 색인 무한집합이 있습니다([[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (6)). 그러나 유한집합 $Z$에는 $F \subseteq Z$인 $F \in \mathcal{F}$가 하나도 없습니다.
:::

:::counterexample[색이 무한히 많은 색칠]
$Y = \{0, 1, 2, \dots\}$이고 자연수 전부를 색으로 쓴다고 합시다. $n \ge 1$마다 $n$의 색이 $0$의 색 이상인 것을 금지하고, $1$ 이상인 서로 다른 두 수의 색이 같은 것을 금지합니다. 무늬는 모두 원소가 둘인 집합 위에 있습니다. $\{0, 1, \dots, N\}$은 $0$에 색 $N + 1$, $n \ge 1$에 색 $n$을 주어 칠할 수 있고, 유한 부분집합의 색칠은 이것을 제한하면 됩니다. 그러나 $Y$ 전체는 칠할 수 없습니다. $0$의 색이 $m$이면 $1, 2, 3, \dots$이 $m$보다 작은 서로 다른 자연수를 색으로 받아야 하는데, 그런 색은 $m - 1$개뿐입니다. (1)은 색이 유한 개일 때의 정리입니다.
:::

## 확인 질문

:::check[$Y = \mathbb{N}$, $r = 2$이고 $\mathcal{F}$가 $\{n, n+1\}$과 $\{n, n+2\}$ 꼴의 집합 전체일 때, (2)의 $Z$로 무엇을 쓸 수 있습니까?]
$Z = \{1, 2, 3\}$이면 됩니다. 세 수를 두 색으로 칠하면 색이 같은 두 수가 있고, 그 두 수는 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$ 가운데 하나로 모두 $\mathcal{F}$의 원소입니다. $\{1, 2\}$는 $1$과 $2$를 다른 색으로 칠할 수 있으므로 모자랍니다. (2)는 이런 유한한 $Z$가 있다는 것만 말하고 크기를 알려 주지는 않습니다.
:::

:::check[(2)에서 $\emptyset \in \mathcal{F}$이면 어떻게 됩니까?]
공집합에서는 "모든 $y \in F$에서 $h(y) = 1$"이 늘 참입니다. 그래서 (가)가 성립하고, $Z = \emptyset$으로도 (나)가 성립합니다. 증명에서는 $(\emptyset, \emptyset)$이 금지된 무늬가 되어 (3)에 의해 어떤 색칠도 피하지 못하는 경우에 해당합니다.
:::
