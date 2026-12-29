---
title: 비르코프의 표현 정리
title_en: Birkhoff's Representation Theorem
aliases: [비르코프의 표현 정리, 유한 분배 순서격자의 기본 정리, 버코프의 정리, Birkhoff's representation theorem, fundamental theorem for finite distributive lattices]
kind: theorem
field: combinatorics
msc: ["06D05"]
level: undergrad
summary: 유한한 분배 순서격자는 그 결합 기약원들의 부분순서집합의 시작 마디 전체와 순서동형이다. 따라서 유한한 분배 순서격자와 유한 부분순서집합은 순서동형을 빼면 하나씩 짝지어지고, 유한한 순서격자가 분배인 것은 합집합과 교집합으로 닫힌 집합족으로 나타낼 수 있다는 것과 같다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, power-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, partial-order, bounds-in-a-partially-ordered-set, order-preserving-map, chain-and-initial-segment, lym-inequality, covering-relation-and-hasse-diagram, linear-extension, order-lattice, order-lattice-examples, distributive-order-lattice, lattice-of-down-sets, join-irreducible-element]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, Theorem 4.2.3 과 증명 줄거리, p. 64–65"
    checked: original
    note: "Theorem 4.2.3 은 부분순서집합 L 이 분배 lattice 인 것이 L 과 J(P) 가 동형인 부분순서집합 P 가 있는 것과 같다고 진술한다. (3)의 (i)과 (ii)가 같다는 것이 유한한 경우의 이 진술이다. 줄거리는 P 를 결합 기약원의 집합으로 잡고, 시작 마디 I 를 그 원소들의 상한으로 보내는 함수와 l 을 l 이하인 결합 기약원의 집합으로 보내는 함수가 서로 역이라고 적는다. (1)의 두 함수이다. 왜 서로 역인지는 적지 않으며 이 항목에서 증명한다."
  - ref: afp-posets-and-matroids
    loc: "Birkhoff_Finite_Distributive_Lattices.thy:413, 495, 563–636, 729"
    checked: original
    note: "x 를 x 이하인 결합 기약원의 집합으로 보내는 함수를 두고, 어떤 x 의 그런 집합인 것 전체의 모임을 정한 뒤, 정리 birkhoffs_theorem 에서 이 함수가 격자에서 그 모임으로의 전단사라고 진술한다(495행). 뒤의 보조정리들은 이 함수가 순서와 두 연산을 지킨다고 진술한다(563–636행). 413행의 보조정리는 그 모임의 S 에서 S 의 상한 이하인 결합 기약원의 집합이 S 라는 것이다. (1)과 (ㄱ), (ㄴ)이 말하는 내용에 해당하고, 이 항목은 그 모임 대신 결합 기약원의 시작 마디 전체로 진술한다. 729행의 보조정리는 유한 불 대수에서 그 모임이 결합 기약원의 집합의 부분집합 전체와 같다는 것이다."
  - ref: mathlib4-matroids-and-order
    loc: "OrderIso.lowerSetSupIrred, exists_birkhoff_representation (Order/Birkhoff.lean:152, 240)"
    checked: original
    note: "앞의 것은 유한 분배 격자에서 상한 기약원의 부분순서집합의 시작 마디의 격자로 가는 순서동형사상을, 뒤의 것은 유한 분배 격자에서 유한집합의 부분집합 전체로 가는 단사인 격자 준동형이 있다는 것을 준다. 각각 (1)과, (3)의 (i)에서 (iii)이 나온다는 것과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한 부분순서집합과 $\lessdot$로 이은 열은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 순서동형과 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 반사슬은 [[lym-inequality|반사슬과 LYM 부등식]], 선형 확장은 [[linear-extension|선형 확장]]의 것이다. 순서격자, $\vee$, $\wedge$, $0_L$, $1_L$은 [[order-lattice|순서격자]], 분배 순서격자는 [[distributive-order-lattice|분배 순서격자]], 시작 마디의 순서격자 $J(P)$는 [[lattice-of-down-sets|시작 마디의 순서격자]], 결합 기약원의 부분순서집합 $\operatorname{Ji}(L)$은 [[join-irreducible-element|결합 기약원]]의 것이다.

$L$이 유한한 순서격자일 때 $x \in L$에 대하여
$$
\varphi_L(x) = \{p \in \operatorname{Ji}(L) : p \preceq x\}
$$
로 쓴다. 다음이 성립한다.

1. (**비르코프의 표현 정리**) $L$이 유한한 분배 순서격자이면 $\varphi_L$은 $L$에서 $J(\operatorname{Ji}(L))$로의 순서동형사상이고, 그 역함수는 $D \in J(\operatorname{Ji}(L))$를 $L$에서의 상한 $\sup D$로 보낸다. 모든 $x, y \in L$에서 $\varphi_L(x \vee y) = \varphi_L(x) \cup \varphi_L(y)$이고 $\varphi_L(x \wedge y) = \varphi_L(x) \cap \varphi_L(y)$이다.
2. (부분순서집합은 하나로 정해진다) $P$와 $Q$가 유한 부분순서집합이라 하자.
   - (i) 유한한 순서격자 $L$이 $J(P)$와 순서동형이면 $P$는 $\operatorname{Ji}(L)$과 순서동형이다.
   - (ii) $J(P)$와 $J(Q)$가 순서동형인 것은 정확히 $P$와 $Q$가 순서동형일 때이다.
3. (분배의 판정) $L$이 유한한 순서격자라 하자. 다음 넷은 서로 같은 조건이다.
   - (i) $L$은 분배이다.
   - (ii) $L$이 $J(P)$와 순서동형인 유한 부분순서집합 $P$가 있다.
   - (iii) 유한집합 $X$와, 합집합과 교집합으로 닫힌 $X$의 공집합이 아닌 집합족 $\mathcal{R}$로서 $L$이 $(\mathcal{R}, \subseteq)$와 순서동형인 것이 있다.
   - (iv) $|L| = |J(\operatorname{Ji}(L))|$이다.

   분배가 아니어도 $x \preceq y$인 것은 정확히 $\varphi_L(x) \subseteq \varphi_L(y)$일 때이고, $|L| \le |J(\operatorname{Ji}(L))|$이다.
4. (맨 아래에서 맨 위까지의 길이) $L$이 유한한 분배 순서격자이면, $L$에서 $0_L$에서 $1_L$까지 $\lessdot$로 이은 열의 길이는 모두 $|\operatorname{Ji}(L)|$이고, 그런 열의 개수는 $\operatorname{Ji}(L)$의 선형 확장의 개수와 같다.
5. (부분집합 전체인 경우) $L$이 유한한 분배 순서격자라 하자. $\operatorname{Ji}(L)$이 반사슬인 것은 정확히 $L$이 $(\mathscr{P}(X), \subseteq)$와 순서동형인 유한집합 $X$가 있을 때이다. 이때 $\varphi_L$은 $L$에서 $(\mathscr{P}(\operatorname{Ji}(L)), \subseteq)$로의 순서동형사상이다.
:::

:::english
Finite partially ordered sets and sequences linked by $\lessdot$ are as in the entry on the covering relation, order-isomorphic sets and order isomorphisms as in the entry on order-preserving maps, antichains as in the entry on antichains and the LYM inequality, and linear extensions as in the entry on them. Lattices, $\vee$, $\wedge$, $0_L$ and $1_L$ are as in the entry on lattices, distributive lattices as in the entry on them, the lattice $J(P)$ as in the entry on the lattice of order ideals, and the partially ordered set $\operatorname{Ji}(L)$ of join-irreducible elements as in the entry on join-irreducible elements.

For a finite lattice $L$ and $x \in L$ we write
$$
\varphi_L(x) = \{p \in \operatorname{Ji}(L) : p \preceq x\}.
$$
The following hold.

1. (**Birkhoff's representation theorem**) If $L$ is a finite distributive lattice, then $\varphi_L$ is an order isomorphism from $L$ to $J(\operatorname{Ji}(L))$, and its inverse sends $D \in J(\operatorname{Ji}(L))$ to the supremum $\sup D$ in $L$. For all $x, y \in L$, $\varphi_L(x \vee y) = \varphi_L(x) \cup \varphi_L(y)$ and $\varphi_L(x \wedge y) = \varphi_L(x) \cap \varphi_L(y)$.
2. (The partially ordered set is determined) Let $P$ and $Q$ be finite partially ordered sets.
   - (i) If a finite lattice $L$ is order-isomorphic to $J(P)$, then $P$ is order-isomorphic to $\operatorname{Ji}(L)$.
   - (ii) $J(P)$ and $J(Q)$ are order-isomorphic exactly when $P$ and $Q$ are order-isomorphic.
3. (A criterion for distributivity) Let $L$ be a finite lattice. The following four conditions are equivalent.
   - (i) $L$ is distributive.
   - (ii) There is a finite partially ordered set $P$ such that $L$ is order-isomorphic to $J(P)$.
   - (iii) There are a finite set $X$ and a nonempty family $\mathcal{R}$ of subsets of $X$ closed under unions and intersections such that $L$ is order-isomorphic to $(\mathcal{R}, \subseteq)$.
   - (iv) $|L| = |J(\operatorname{Ji}(L))|$.

   Even if $L$ is not distributive, $x \preceq y$ exactly when $\varphi_L(x) \subseteq \varphi_L(y)$, and $|L| \le |J(\operatorname{Ji}(L))|$.
4. (The length from bottom to top) If $L$ is a finite distributive lattice, every sequence linked by $\lessdot$ from $0_L$ to $1_L$ in $L$ has length $|\operatorname{Ji}(L)|$, and the number of such sequences equals the number of linear extensions of $\operatorname{Ji}(L)$.
5. (The case of all subsets) Let $L$ be a finite distributive lattice. $\operatorname{Ji}(L)$ is an antichain exactly when there is a finite set $X$ such that $L$ is order-isomorphic to $(\mathscr{P}(X), \subseteq)$. In this case $\varphi_L$ is an order isomorphism from $L$ to $(\mathscr{P}(\operatorname{Ji}(L)), \subseteq)$.
:::

## 직관

합집합과 교집합으로 닫힌 집합족은 분배 순서격자입니다. 이 정리는 거꾸로, 유한한 분배 순서격자는 모두 그렇게 생겼다고 말합니다. 추상적으로 주어진 $\vee$와 $\wedge$가 알고 보면 어떤 집합들의 합집합과 교집합입니다.

어떤 집합들일까요? 원소 $x$를 "$x$ 이하인 결합 기약원의 목록"으로 바꾸어 적습니다. 자연수를 소인수의 목록으로 적는 것과 같습니다. 이 목록은 아무 집합이나 될 수 없습니다. 목록에 $p$가 있고 $q \preceq p$이면 $q$도 있어야 하므로, 목록은 $\operatorname{Ji}(L)$의 시작 마디입니다. 정리의 핵심은 그 밖에는 제약이 없다는 것입니다. 시작 마디를 하나 아무렇게나 골라도 그것을 목록으로 갖는 원소가 있습니다.

바로 여기서 분배법칙이 쓰입니다. 시작 마디 $D$의 원소를 모두 합친 $\sup D$의 목록에는 $D$가 들어 있지만, 합치는 과정에서 $D$에 없던 결합 기약원이 끼어들 수도 있습니다. $M_3$에서 $a$와 $b$를 합치면 $c$가 끼어듭니다. 분배이면 결합 기약원은 여럿을 합친 것 아래에 있을 때 그 가운데 하나의 아래에 있으므로 그런 일이 없습니다.

이 정리 덕분에 분배 순서격자를 그보다 훨씬 작은 부분순서집합 하나로 적을 수 있습니다. 원소가 $2^n$개인 $\mathscr{P}(X)$는 원소 $n$개인 반사슬로, 원소가 $n + 1$개인 사슬은 원소 $n$개인 사슬로 적힙니다.

## 증명

:::idea
$\varphi_L$이 순서를 양쪽으로 지킨다는 것은 모든 원소가 결합 기약원의 상한이라는 것에서 나온다. 전사라는 것은 시작 마디 $D$에 대하여 $\varphi_L(\sup D) = D$임을 보이면 되고, 여기서 분배인 순서격자의 결합 기약원의 성질을 쓴다. 나머지는 시작 마디의 순서격자에 관한 앞 항목들을 옮긴 것이다.
:::

:::hint
$D$가 $\operatorname{Ji}(L)$의 시작 마디이고 $p \in \operatorname{Ji}(L)$이 $p \preceq \sup D$를 만족하면, $p \preceq d$인 $d \in D$가 있는가? 그러면 $p$는 $D$에 속하는가?
:::

:::proof
$L$이 유한한 순서격자라 하자. 먼저 분배를 쓰지 않는 것을 적는다. $x \in L$이라 하자. $p \in \varphi_L(x)$이고 $q \in \operatorname{Ji}(L)$이 $q \preceq p$이면 $q \preceq x$이므로 $q \in \varphi_L(x)$이다. 곧 $\varphi_L(x)$는 $\operatorname{Ji}(L)$의 시작 마디이고, $\varphi_L$은 $L$에서 $J(\operatorname{Ji}(L))$로의 함수이다. [[join-irreducible-element|결합 기약원]]의 (2)에 의해

(ㄱ) $x = \sup \varphi_L(x)$이고, $x \preceq y$인 것은 정확히 $\varphi_L(x) \subseteq \varphi_L(y)$일 때이다.

특히 $\varphi_L(x) = \varphi_L(y)$이면 $x = y$이므로 $\varphi_L$은 단사이고, [[number-of-elements-is-unique|원소의 개수의 유일성]]의 3에 의해 $|L| \le |J(\operatorname{Ji}(L))|$이다. (3)의 마지막 문장이 나왔다.

**(1)의 증명.** $L$이 분배라 하고 $D \in J(\operatorname{Ji}(L))$, $x = \sup D$라 하자. $p \in D$이면 $p \preceq x$이므로 $D \subseteq \varphi_L(x)$이다. 거꾸로 $p \in \varphi_L(x)$이면 $p \in \operatorname{Ji}(L)$이고 $p \preceq \sup D$이므로 결합 기약원의 (3)에 의해 $p \preceq d$인 $d \in D$가 있다. $D$가 $\operatorname{Ji}(L)$의 시작 마디이므로 $p \in D$이다. 따라서

(ㄴ) $\varphi_L(\sup D) = D$이다.

$D = \emptyset$이면 $\sup D = 0_L$이고, $\varphi_L(0_L)$은 $p \preceq 0_L$인 결합 기약원이 없으므로 $\emptyset$이다. 위의 논법은 이 경우를 포함한다. (ㄴ)에 의해 $\varphi_L$은 전사이고, (ㄱ)과 함께 순서동형사상이며, 역함수는 $D$를 $\sup D$로 보낸다. [[order-lattice|순서격자]]의 (6)의 (ii)에 의해 $\varphi_L$은 $\vee$와 $\wedge$를 지키고, [[lattice-of-down-sets|시작 마디의 순서격자]]의 (1)에 의해 $J(\operatorname{Ji}(L))$에서 이것은 합집합과 교집합이다.

**(2)의 증명.** (i): 결합 기약원의 (4)에 의해 $P$는 $\operatorname{Ji}(J(P))$와 순서동형이고, 그 (5)에 의해 $\operatorname{Ji}(J(P))$는 $\operatorname{Ji}(L)$과 순서동형이다. [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (5)에 의해 $P$는 $\operatorname{Ji}(L)$과 순서동형이다. (ii): $J(P)$와 $J(Q)$가 순서동형이면 $L = J(Q)$에 (i)을 써서 $P$는 $\operatorname{Ji}(J(Q))$와 순서동형이고, 이것은 $Q$와 순서동형이다. 거꾸로 $P$와 $Q$가 순서동형이면 시작 마디의 순서격자의 (5)에 의해 $J(P)$와 $J(Q)$는 순서동형이다.

**(3)의 증명.** (i)이면 (1)에 의해 $P = \operatorname{Ji}(L)$로 (ii)가 성립한다. (ii)이면 $X = P$, $\mathcal{R} = J(P)$로 두면 시작 마디의 순서격자의 (1)에 의해 (iii)이 성립한다. (iii)이면 [[distributive-order-lattice|분배 순서격자]]의 (3)의 (i)에 의해 $(\mathcal{R}, \subseteq)$는 분배이고, 그 (5)의 (i)에 의해 $L$은 분배이므로 (i)이 성립한다. (i)이면 (1)에 의해 $\varphi_L$이 전단사이므로 (iv)가 성립한다. (iv)라 하자. $\varphi_L$은 단사이므로 그 치역은 원소를 $|L| = |J(\operatorname{Ji}(L))|$개 갖고([[image-of-finite-set|유한집합의 상]]의 2), [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 치역은 $J(\operatorname{Ji}(L))$ 전체이다. 따라서 $\varphi_L$은 전단사이고 (ㄱ)에 의해 순서동형사상이므로 (ii)가 성립한다.

**(4)의 증명.** [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (i)에 의해 순서동형사상 $\varphi_L$은 $\lessdot$로 이은 열을 $\lessdot$로 이은 열로 옮기고, 역함수도 그렇다. $\varphi_L(0_L) = \emptyset$이고 $\varphi_L(1_L) = \operatorname{Ji}(L)$이므로, $0_L$에서 $1_L$까지의 열은 $J(\operatorname{Ji}(L))$에서 $\emptyset$에서 $\operatorname{Ji}(L)$까지의 열과 하나씩 짝지어지고 길이가 같다. 시작 마디의 순서격자의 (4)를 $P = \operatorname{Ji}(L)$에 쓰면 된다.

**(5)의 증명.** $\operatorname{Ji}(L)$이 반사슬이면 $q \preceq p$인 $p, q \in \operatorname{Ji}(L)$은 $q = p$를 만족하므로 $\operatorname{Ji}(L)$의 모든 부분집합이 시작 마디이다. 곧 $J(\operatorname{Ji}(L)) = \mathscr{P}(\operatorname{Ji}(L))$이고, (1)에 의해 $\varphi_L$은 $L$에서 $(\mathscr{P}(\operatorname{Ji}(L)), \subseteq)$로의 순서동형사상이다. $X = \operatorname{Ji}(L)$로 두면 된다.

거꾸로 유한집합 $X$에 대하여 $L$이 $(\mathscr{P}(X), \subseteq)$와 순서동형이라 하자. $X$에 "$x \preceq y$인 것은 $x = y$일 때"로 정한 부분순서를 주면 $X$의 모든 부분집합이 시작 마디이므로 $J(X) = \mathscr{P}(X)$이다. (2)의 (i)에 의해 $\operatorname{Ji}(L)$은 이 부분순서집합 $X$와 순서동형이고, 서로 다른 두 원소가 비교 가능하지 않으므로 반사슬이다.
:::

## 예시와 반례

:::example[원소가 여섯인 분배 순서격자]
$P = \{a, b, c\}$에서 $a \prec b$뿐이면 $J(P)$는 원소가 여섯입니다. 그 결합 기약원은 $P_{\preceq a} = \{a\}$, $P_{\preceq b} = \{a, b\}$, $P_{\preceq c} = \{c\}$이고, 포함 관계는 $\{a\} \subseteq \{a, b\}$뿐이어서 $P$와 같은 모양입니다. 나머지 세 원소는 $\emptyset$, $\{a, c\} = \{a\} \cup \{c\}$, $\{a, b, c\} = \{a, b\} \cup \{c\}$입니다. $\emptyset$에서 $P$까지 $\lessdot$로 이은 열은 길이가 $3$이고 세 개 있으며, $P$의 선형 확장도 세 개입니다.
:::

:::example[원소의 개수에 관한 결과]
원소가 $m$개인 유한한 분배 순서격자 $L$에서 $n = |\operatorname{Ji}(L)|$이라 하면 $n + 1 \le m \le 2^n$입니다. (4)에 의해 길이 $n$인 열이 있어 서로 다른 원소가 $n + 1$개 있고, (1)에 의해 $L$의 원소는 $\operatorname{Ji}(L)$의 부분집합과 짝지어지기 때문입니다. 양 끝은 사슬과 부분집합 전체에서 나타납니다. 예를 들어 원소가 $5$개인 분배 순서격자의 결합 기약원은 $3$개이거나 $4$개입니다.
:::

:::counterexample[분배가 아니면 전사가 아니다]
[[order-lattice-examples|순서격자의 예]]의 $M_3$에서 $\operatorname{Ji}(M_3) = \{a, b, c\}$는 반사슬이므로 시작 마디는 $2^3 = 8$개이지만 $M_3$의 원소는 $5$개입니다. $\{a, b\}$는 시작 마디인데 $\varphi_{M_3}(x) = \{a, b\}$인 $x$가 없습니다. $a$와 $b$를 모두 넘어서는 원소는 $1_{M_3}$뿐이고 그것은 $c$도 넘어섭니다. 그래도 $\varphi_{M_3}$은 단사이고 순서를 양쪽으로 지킵니다.
:::

## 확인 질문

:::check[원소가 하나뿐인 순서격자에 (1)을 쓰면 어떻게 되는가?]
$\operatorname{Ji}(L) = \emptyset$이고 $J(\emptyset) = \{\emptyset\}$이므로 $\varphi_L$은 하나뿐인 원소를 $\emptyset$으로 보내는 전단사입니다. (4)의 길이는 $0$이고, $\emptyset$의 선형 확장은 하나입니다.
:::

:::check[유한한 순서격자 $L$에서 $0_L$에서 $1_L$까지 $\lessdot$로 이은 열의 길이가 서로 다르면 무엇을 알 수 있는가?]
(4)에 의해 $L$은 분배가 아닙니다. $N_5$에는 $0, a, b, 1$로 가는 길이 $3$인 열과 $0, c, 1$로 가는 길이 $2$인 열이 있습니다. 길이가 모두 같다고 해서 분배인 것은 아닙니다. $M_3$에서는 모두 길이가 $2$입니다.
:::
