---
title: 순서격자
title_en: Lattices (in the Sense of Order Theory)
aliases: [순서격자, 격자(순서론), 두 원소의 상한과 하한, 흡수법칙, lattice, order lattice, join and meet, absorption laws]
kind: definition
field: combinatorics
msc: ["06B05", "06A12"]
level: undergrad
summary: 어느 두 원소에도 상한과 하한이 있는 공집합이 아닌 부분순서집합을 순서격자라 한다. 상한과 하한을 두 연산으로 보면 교환·결합·멱등·흡수 법칙이 성립하고 그 연산이 순서를 되찾아 주며, 유한한 순서격자에는 최소 원소와 최대 원소가 있고, 유한 부분순서집합은 최대 원소와 두 원소의 하한만 있으면 순서격자이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, mathematical-induction, strong-induction, partial-order, bounds-in-a-partially-ordered-set, order-preserving-map]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, p. 64"
    checked: original
    note: "어느 두 원소에도 최소 상계 p ∨ q 와 최대 하계 p ∧ q 가 있는 부분순서집합을 lattice 라 한다. 이 항목의 정의와 같되, 이 항목은 공집합을 뺀다고 밝힌다. 이어서 lattice 에는 최소 원소와 최대 원소가 하나씩 있다고 적는데, (4)의 (ii)는 이것을 유한한 경우에만 말한다(정수의 순서에는 둘 다 없다). 유한 부분순서집합에 최대 원소가 있고 어느 두 원소에도 하한이 있으면 공통 상계들의 하한이 상한이 되어 lattice 이고, 최소 원소와 상한에 대해서도 같다고 적는다. (5)와 같은 진술과 논법이다. (1)–(3), (6), (7)의 진술은 이 자리에 없다. Example 4.2.1 은 부분집합 전체에서 두 연산이 교집합과 합집합이라고 적고, 예시 '합집합과 교집합'은 원소가 3개인 경우이다."
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.2 The lattice of flats, Definition 8.13, p.79"
    checked: original
    note: "최소 원소와 최대 원소가 있고 어느 두 원소에도 meet 와 join 이 있는 부분순서집합을 lattice 라 한다. (4)의 (ii)에 의해 유한한 경우에는 이 항목의 정의와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합, 함수, 전단사는 [[set]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고, 유한집합은 [[finite-set]]의 것이다. 부분순서집합 $(P, \preceq)$, 제한한 순서, 거꾸로 된 순서는 [[partial-order|부분순서와 전순서]]의 것이고, 상계, 하계, 최대 원소, 최소 원소, 상한 $\sup E$, 하한 $\inf E$는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이며, 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다.

**순서격자.** 부분순서집합 $(L, \preceq)$가 **순서격자**(lattice)인 것은 정확히 $L \ne \emptyset$이고 모든 $x, y \in L$에 대하여 $\{x, y\}$의 상한과 하한이 $L$에 있을 때이다. 이때
$$
\begin{aligned}
x \vee y &= \sup \{x, y\}, \\
x \wedge y &= \inf \{x, y\}
\end{aligned}
$$
로 쓴다. 순서가 문맥에서 분명하면 $L$이라고만 쓴다. $\mathbb{R}^n$의 부분군인 격자와는 다른 뜻이어서 이 사이트는 "순서격자"라 하고, "안정 매칭의 격자"의 격자는 순서격자의 뜻이다. 여기의 $\vee$와 $\wedge$는 순서격자의 원소 사이에 쓰는 기호이고, 명제를 잇는 "또는", "그리고"와 다르다.

순서격자 $L$에 최소 원소가 있으면 그것을 $0_L$로, 최대 원소가 있으면 그것을 $1_L$로 쓴다.

다음이 성립한다. 아래에서 $L$은 순서격자이고 $x, y, z, u \in L$이다.

1. (계산 법칙)
   - (i) $x \vee y = y \vee x$이고 $x \wedge y = y \wedge x$이다.
   - (ii) $(x \vee y) \vee z = x \vee (y \vee z)$이고 $(x \wedge y) \wedge z = x \wedge (y \wedge z)$이다.
   - (iii) $x \vee x = x$이고 $x \wedge x = x$이다.
   - (iv) (흡수) $x \vee (x \wedge y) = x$이고 $x \wedge (x \vee y) = x$이다.
2. (연산과 순서)
   - (i) $x \preceq u$이고 $y \preceq u$인 것은 정확히 $x \vee y \preceq u$일 때이다. $u \preceq x$이고 $u \preceq y$인 것은 정확히 $u \preceq x \wedge y$일 때이다. 특히 $x \wedge y \preceq x \preceq x \vee y$이다.
   - (ii) $x \preceq y$, $x \vee y = y$, $x \wedge y = x$는 서로 같은 조건이다.
   - (iii) $x \preceq x'$이고 $y \preceq y'$이면($x', y' \in L$) $x \vee y \preceq x' \vee y'$이고 $x \wedge y \preceq x' \wedge y'$이다.
3. (유한 부분집합의 상한과 하한) $S$가 $L$의 공집합이 아닌 부분집합이고 유한집합이면 $\sup S$와 $\inf S$가 있다. $a \in L$이면 $\sup(S \cup \{a\}) = \sup S \vee a$이고 $\inf(S \cup \{a\}) = \inf S \wedge a$이다. 따라서 $k \ge 1$이고 $x_1, \dots, x_k \in L$이면 $x_1 \vee x_2 \vee \cdots \vee x_k$는 괄호와 순서에 상관없이 $\sup \{x_1, \dots, x_k\}$이고, $x_1 \wedge x_2 \wedge \cdots \wedge x_k$는 $\inf \{x_1, \dots, x_k\}$이다.
4. (최소 원소와 최대 원소)
   - (i) $0_L$이 있으면 $x \vee 0_L = x$이고 $x \wedge 0_L = 0_L$이다. $1_L$이 있으면 $x \vee 1_L = 1_L$이고 $x \wedge 1_L = x$이다.
   - (ii) $L$이 유한집합이면 $0_L$과 $1_L$이 있다. 이때 $L$의 모든 부분집합 $S$에 $\sup S$와 $\inf S$가 있고, $\sup \emptyset = 0_L$, $\inf \emptyset = 1_L$이다. $S, T \subseteq L$이면 $\sup(S \cup T) = \sup S \vee \sup T$이고 $\inf(S \cup T) = \inf S \wedge \inf T$이며, $S \subseteq T$이면 $\sup S \preceq \sup T$이고 $\inf T \preceq \inf S$이다.
   - (iii) $0_L$과 $1_L$이 모두 있을 때, $0_L = 1_L$인 것은 정확히 $L$의 원소가 하나뿐일 때이다.
5. (유한 부분순서집합의 판정) $(P, \preceq)$가 유한 부분순서집합이라 하자. $P$에 최대 원소가 있고 $P$의 어느 두 원소에도 하한이 있으면 $P$는 순서격자이고, $x, y \in P$에 대하여
   $$
   \begin{aligned}
   x \vee y = \inf \{&u \in P : x \preceq u \\
   &\text{이고 } y \preceq u\}
   \end{aligned}
   $$
   이다. $P$에 최소 원소가 있고 $P$의 어느 두 원소에도 상한이 있으면 $P$는 순서격자이다.
6. (거꾸로 된 순서와 순서동형)
   - (i) 거꾸로 된 순서 $(L, \succeq)$는 순서격자이고, 그 두 원소의 상한은 $x \wedge y$, 하한은 $x \vee y$이다.
   - (ii) $f$가 $L$에서 부분순서집합 $L'$으로의 순서동형사상이면 $L'$은 순서격자이고, $f(x \vee y) = f(x) \vee f(y)$이고 $f(x \wedge y) = f(x) \wedge f(y)$이다. $0_L$이 있으면 $f(0_L) = 0_{L'}$이고 $1_L$이 있으면 $f(1_L) = 1_{L'}$이다.
   - (iii) $L'$이 순서격자이고 $f : L \to L'$이 전단사라 하자. 모든 $x, y \in L$에서 $f(x \vee y) = f(x) \vee f(y)$이면 $f$는 순서동형사상이다. 모든 $x, y \in L$에서 $f(x \wedge y) = f(x) \wedge f(y)$일 때도 그렇다.
7. ($\vee$와 $\wedge$로 닫힌 부분집합) $K$가 $L$의 공집합이 아닌 부분집합이고 모든 $x, y \in K$에서 $x \vee y \in K$이고 $x \wedge y \in K$이면, 제한한 순서 $(K, \preceq)$는 순서격자이고 $K$에서의 두 원소의 상한과 하한은 $L$에서의 것과 같다.
:::

:::english
Sets, functions and bijections are as in the entries on them, and finite sets are as in the entry on finite sets. Partially ordered sets $(P, \preceq)$, restricted orders and reversed orders are as in the entry on partial orders; upper bounds, lower bounds, greatest elements, least elements, suprema $\sup E$ and infima $\inf E$ are as in the entry on bounds in a partially ordered set, and order isomorphisms are as in the entry on order-preserving maps.

**Lattice.** A partially ordered set $(L, \preceq)$ is a **lattice** exactly when $L \ne \emptyset$ and, for all $x, y \in L$, the set $\{x, y\}$ has a supremum and an infimum in $L$. We then write
$$
\begin{aligned}
x \vee y &= \sup \{x, y\}, \\
x \wedge y &= \inf \{x, y\}.
\end{aligned}
$$
If the order is clear from the context we write only $L$. This notion differs from that of a lattice as a subgroup of $\mathbb{R}^n$, so this site uses a separate Korean name for it; the lattice of stable matchings is a lattice in the present sense. Here $\vee$ and $\wedge$ are symbols used between elements of a lattice, and differ from the "or" and "and" joining propositions.

If a lattice $L$ has a least element, it is written $0_L$; if it has a greatest element, it is written $1_L$.

The following hold. Below, $L$ is a lattice and $x, y, z, u \in L$.

1. (Laws of calculation)
   - (i) $x \vee y = y \vee x$ and $x \wedge y = y \wedge x$.
   - (ii) $(x \vee y) \vee z = x \vee (y \vee z)$ and $(x \wedge y) \wedge z = x \wedge (y \wedge z)$.
   - (iii) $x \vee x = x$ and $x \wedge x = x$.
   - (iv) (Absorption) $x \vee (x \wedge y) = x$ and $x \wedge (x \vee y) = x$.
2. (The operations and the order)
   - (i) $x \preceq u$ and $y \preceq u$ exactly when $x \vee y \preceq u$. $u \preceq x$ and $u \preceq y$ exactly when $u \preceq x \wedge y$. In particular $x \wedge y \preceq x \preceq x \vee y$.
   - (ii) $x \preceq y$, $x \vee y = y$ and $x \wedge y = x$ are equivalent conditions.
   - (iii) If $x \preceq x'$ and $y \preceq y'$ ($x', y' \in L$), then $x \vee y \preceq x' \vee y'$ and $x \wedge y \preceq x' \wedge y'$.
3. (Suprema and infima of finite subsets) If $S$ is a nonempty subset of $L$ which is a finite set, then $\sup S$ and $\inf S$ exist. If $a \in L$, then $\sup(S \cup \{a\}) = \sup S \vee a$ and $\inf(S \cup \{a\}) = \inf S \wedge a$. Hence if $k \ge 1$ and $x_1, \dots, x_k \in L$, then $x_1 \vee x_2 \vee \cdots \vee x_k$ is $\sup \{x_1, \dots, x_k\}$ regardless of brackets and order, and $x_1 \wedge x_2 \wedge \cdots \wedge x_k$ is $\inf \{x_1, \dots, x_k\}$.
4. (Least and greatest elements)
   - (i) If $0_L$ exists, then $x \vee 0_L = x$ and $x \wedge 0_L = 0_L$. If $1_L$ exists, then $x \vee 1_L = 1_L$ and $x \wedge 1_L = x$.
   - (ii) If $L$ is a finite set, then $0_L$ and $1_L$ exist. In this case every subset $S$ of $L$ has $\sup S$ and $\inf S$, with $\sup \emptyset = 0_L$ and $\inf \emptyset = 1_L$. If $S, T \subseteq L$, then $\sup(S \cup T) = \sup S \vee \sup T$ and $\inf(S \cup T) = \inf S \wedge \inf T$, and if $S \subseteq T$, then $\sup S \preceq \sup T$ and $\inf T \preceq \inf S$.
   - (iii) When $0_L$ and $1_L$ both exist, $0_L = 1_L$ exactly when $L$ has only one element.
5. (A criterion for finite partially ordered sets) Let $(P, \preceq)$ be a finite partially ordered set. If $P$ has a greatest element and any two elements of $P$ have an infimum, then $P$ is a lattice, and for $x, y \in P$
   $$
   x \vee y = \inf \{u \in P : x \preceq u \text{ and } y \preceq u\}.
   $$
   If $P$ has a least element and any two elements of $P$ have a supremum, then $P$ is a lattice.
6. (The reversed order and order isomorphisms)
   - (i) The reversed order $(L, \succeq)$ is a lattice, in which the supremum of two elements is $x \wedge y$ and the infimum is $x \vee y$.
   - (ii) If $f$ is an order isomorphism from $L$ to a partially ordered set $L'$, then $L'$ is a lattice, and $f(x \vee y) = f(x) \vee f(y)$ and $f(x \wedge y) = f(x) \wedge f(y)$. If $0_L$ exists then $f(0_L) = 0_{L'}$, and if $1_L$ exists then $f(1_L) = 1_{L'}$.
   - (iii) Let $L'$ be a lattice and $f : L \to L'$ a bijection. If $f(x \vee y) = f(x) \vee f(y)$ for all $x, y \in L$, then $f$ is an order isomorphism. The same holds if $f(x \wedge y) = f(x) \wedge f(y)$ for all $x, y \in L$.
7. (Subsets closed under $\vee$ and $\wedge$) If $K$ is a nonempty subset of $L$ with $x \vee y \in K$ and $x \wedge y \in K$ for all $x, y \in K$, then the restricted order $(K, \preceq)$ is a lattice, and suprema and infima of two elements in $K$ are the same as in $L$.
:::

## 직관

부분순서집합에서 두 원소 $x$, $y$가 비교 가능하지 않을 수 있습니다. 그래도 둘을 모두 넘어서는 원소들 가운데 가장 작은 것이 있으면 그것을 "둘을 합친 것" $x \vee y$로, 둘 모두의 아래에 있는 원소들 가운데 가장 큰 것이 있으면 "둘의 공통 부분" $x \wedge y$로 볼 수 있습니다. 부분집합의 합집합과 교집합, 자연수의 최소공배수와 최대공약수가 이 모양의 대표입니다. 순서격자는 이 두 일이 언제나 되는 순서입니다.

순서격자를 보는 눈은 두 가지입니다. 하나는 순서이고 하나는 두 연산입니다. (2)의 (ii)는 둘이 같은 정보라는 말입니다. $x \vee y = y$인지를 계산해 보면 $x \preceq y$인지를 알 수 있습니다. 그래서 연산 하나만 지키는 전단사도 순서를 지키고, 따라서 다른 연산도 지킵니다((6)의 (iii)과 (ii)).

유한한 경우에는 한쪽 연산이 다른 쪽을 만들어 냅니다((5)). $x$와 $y$를 모두 넘어서는 원소를 전부 모아 그 하한을 잡으면, 그것이 다시 $x$와 $y$를 넘어서므로 가장 작은 상계입니다. 최대 원소가 있다는 가정은 모을 원소가 하나는 있게 하려고 씁니다.

## 증명

:::idea
상한은 "$u$가 $\{x, y\}$의 상계인 것은 정확히 $x \vee y \preceq u$일 때"라는 한 문장으로 다룬다. 계산 법칙은 양변의 상계의 집합이 같다는 것으로 보이고, 하한 쪽은 거꾸로 된 순서로 옮긴다.
:::

:::hint
부분순서집합의 두 원소 $s$, $t$가 "모든 $u$에서 $s \preceq u$인 것은 정확히 $t \preceq u$일 때"를 만족하면 $s = t$이다. $u = s$와 $u = t$를 넣어 본다.
:::

:::proof
증명에서 상계와 상한에 관한 번호는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. 다음 두 가지를 먼저 적는다. $P$가 부분순서집합이고 $E \subseteq P$, $s \in P$라 하자.

(ㄱ) $s$가 $E$의 상한인 것은 정확히 모든 $u \in P$에 대하여 "$u$가 $E$의 상계인 것은 정확히 $s \preceq u$일 때"일 때이다. $s$가 상한이라 하자. $u$가 $E$의 상계이면 정의에 의해 $s \preceq u$이다. $s \preceq u$이면 $s$가 $E$의 상계이므로 그 항목의 (5)의 (i)에 의해 $u$도 상계이다. 거꾸로 이 조건이 성립하면 $u = s$로 두어 $s$가 상계임을 알고, 모든 상계 $u$에서 $s \preceq u$이므로 $s$는 상한이다.

(ㄴ) $s, t \in P$이고 모든 $u \in P$에서 "$s \preceq u$인 것은 정확히 $t \preceq u$일 때"이면 $s = t$이다. $u = s$로 두면 $t \preceq s$이고 $u = t$로 두면 $s \preceq t$이기 때문이다.

**(6)의 (i)의 증명.** 그 항목의 (1)에 의해 $(L, \succeq)$에서의 상한은 $(L, \preceq)$에서의 하한이고, $(L, \succeq)$를 거꾸로 하면 $(L, \preceq)$이므로 $(L, \succeq)$에서의 하한은 $(L, \preceq)$에서의 상한이다. 따라서 $(L, \succeq)$는 순서격자이고 두 원소의 상한과 하한은 각각 $x \wedge y$와 $x \vee y$이다. 그러므로 모든 순서격자에서 성립하는 문장에서 $\preceq$를 $\succeq$로, $\vee$를 $\wedge$로, $\wedge$를 $\vee$로 바꾼 문장도 모든 순서격자에서 성립한다. 이것을 "뒤집는다"고 한다.

**(2)의 증명.** (i): 앞 문장은 $E = \{x, y\}$, $s = x \vee y$에 (ㄱ)을 쓴 것이고, 뒤 문장은 그것을 뒤집은 것이다. $u = x \vee y$와 $u = x \wedge y$를 넣으면 마지막 문장이 나온다.

(ii): $x \preceq y$이면 $y \preceq y$이므로 (i)에 의해 $x \vee y \preceq y$이고, $y \preceq x \vee y$이므로 $x \vee y = y$이다. 거꾸로 $x \vee y = y$이면 $x \preceq x \vee y = y$이다. $x \preceq y$이면 $x \preceq x$이므로 (i)에 의해 $x \preceq x \wedge y$이고, $x \wedge y \preceq x$이므로 $x \wedge y = x$이다. 거꾸로 $x \wedge y = x$이면 $x = x \wedge y \preceq y$이다.

(iii): $x \preceq x' \preceq x' \vee y'$이고 $y \preceq y' \preceq x' \vee y'$이므로 (i)에 의해 $x \vee y \preceq x' \vee y'$이다. $x \wedge y \preceq x \preceq x'$이고 $x \wedge y \preceq y \preceq y'$이므로 (i)에 의해 $x \wedge y \preceq x' \wedge y'$이다.

**(1)의 증명.** (i): $\{x, y\} = \{y, x\}$이다. (ii): (2)의 (i)을 두 번 쓰면, $(x \vee y) \vee z \preceq u$인 것과 $x \vee (y \vee z) \preceq u$인 것은 각각 정확히 $x \preceq u$, $y \preceq u$, $z \preceq u$가 모두 성립할 때이다. (ㄴ)에 의해 두 원소는 같다. 뒤집으면 $\wedge$에 관한 등식을 얻는다. (iii): $x \preceq x$이므로 (2)의 (ii)에 의해 $x \vee x = x$이고 $x \wedge x = x$이다. (iv): $x \wedge y \preceq x$이므로 (2)의 (ii)에 의해 $(x \wedge y) \vee x = x$이다. $x \preceq x \vee y$이므로 (2)의 (ii)에 의해 $x \wedge (x \vee y) = x$이다.

**(3)의 증명.** 먼저 $S \subseteq L$에 상한이 있고 $a \in L$이면 $S \cup \{a\}$의 상한이 $\sup S \vee a$임을 보인다. $u \in L$이 $S \cup \{a\}$의 상계인 것은 정확히 $u$가 $S$의 상계이고 $a \preceq u$일 때이고, (ㄱ)에 의해 정확히 $\sup S \preceq u$이고 $a \preceq u$일 때이며, (2)의 (i)에 의해 정확히 $\sup S \vee a \preceq u$일 때이다. 다시 (ㄱ)에 의해 $\sup(S \cup \{a\}) = \sup S \vee a$이다.

이제 원소의 개수 $n \ge 1$에 대한 [[mathematical-induction|수학적 귀납법]]으로, 원소가 $n$개인 $L$의 부분집합에 상한이 있음을 보인다. $n = 1$이면 $S = \{s\}$이고 $s$는 $S$의 최대 원소이므로 그 항목의 (4)에 의해 상한이다. $S$의 원소가 $n + 1$개이면 $a \in S$를 하나 잡는다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $S - \{a\}$는 원소를 $n$개 가지므로 귀납 가정에 의해 상한이 있고, $S = (S - \{a\}) \cup \{a\}$이므로 방금 보인 것에 의해 $S$에도 상한이 있다. 뒤집으면 하한에 관한 문장을 얻는다.

$x_1, \dots, x_k$를 $\vee$로 이은 식은 괄호를 어떻게 치든 두 부분식 $s \vee t$의 꼴로 만들어진다. $s$와 $t$가 각각 유한집합 $S$와 $T$의 상한이면, $u$가 $S \cup T$의 상계인 것은 정확히 $s \preceq u$이고 $t \preceq u$일 때, 곧 $s \vee t \preceq u$일 때이므로 $s \vee t = \sup(S \cup T)$이다. 식에 나오는 항의 개수에 대한 [[strong-induction|강한 귀납법]]에 의해 식의 값은 거기 나오는 항들의 집합 $\{x_1, \dots, x_k\}$의 상한이다. $\wedge$도 뒤집어서 같다.

**(4)의 증명.** (i): $0_L \preceq x$이고 $x \preceq 1_L$이므로 (2)의 (ii)와 (1)의 (i)에서 네 등식이 나온다.

(ii): $L$은 공집합이 아닌 유한집합이므로 (3)에 의해 $\sup L$과 $\inf L$이 $L$에 있다. 이것들은 $L$에 속하는 $L$의 상계와 하계이므로 최대 원소와 최소 원소이다. $S \subseteq L$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $S$는 유한집합이다. $S \ne \emptyset$이면 (3)에 의해 상한과 하한이 있고, $S = \emptyset$이면 그 항목의 (7)에 의해 $\sup \emptyset = 0_L$, $\inf \emptyset = 1_L$이다. $u$가 $S \cup T$의 상계인 것은 정확히 $\sup S \preceq u$이고 $\sup T \preceq u$일 때이므로, (2)의 (i)과 (ㄱ)에 의해 $\sup(S \cup T) = \sup S \vee \sup T$이다. $S \subseteq T$이면 $\sup T$는 $T$의 상계이므로 $S$의 상계이고, 따라서 $\sup S \preceq \sup T$이다. 하한은 뒤집어서 얻는다.

(iii): $0_L = 1_L$이면 모든 $x \in L$에서 $0_L \preceq x \preceq 1_L = 0_L$이므로 $x = 0_L$이다. 원소가 하나뿐이면 $0_L$과 $1_L$은 그 원소이다.

**(5)의 증명.** $P$에 최대 원소 $M$이 있고 어느 두 원소에도 하한이 있다고 하자. $M \in P$이므로 $P \ne \emptyset$이다. (3)의 하한에 관한 증명은 두 원소의 하한이 있다는 것만 쓰므로, $P$의 공집합이 아닌 부분집합은 모두 하한을 갖는다. $x, y \in P$이고 $U = \{u \in P : x \preceq u \text{이고 } y \preceq u\}$라 하자. $M \in U$이므로 $U \ne \emptyset$이고 $t = \inf U$가 있다. $x$와 $y$는 $U$의 하계이므로 $x \preceq t$이고 $y \preceq t$이다. 곧 $t$는 $\{x, y\}$의 상계이고, 모든 상계 $u \in U$에서 $t \preceq u$이므로 $t$는 $\{x, y\}$의 상한이다. 따라서 $P$는 순서격자이다. 둘째 문장은 이것을 $(P, \succeq)$에 쓰고 (6)의 (i)을 쓰면 된다.

**(6)의 (ii), (iii)의 증명.** (ii): $f$는 전사이므로 $L'$의 원소는 모두 $f(x)$ 꼴이고 $L' \ne \emptyset$이다. [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (ii)에 의해 $\{x, y\}$의 상한 $x \vee y$는 $\{f(x), f(y)\}$의 상한으로, 하한은 하한으로, $L$의 최소 원소와 최대 원소는 $f(L) = L'$의 최소 원소와 최대 원소로 간다. (iii): $f$가 단사이므로 $x \vee y = y$인 것은 정확히 $f(x \vee y) = f(y)$일 때이다. 따라서 (2)의 (ii)를 $L$과 $L'$에 쓰면, $x \preceq y$인 것은 정확히 $x \vee y = y$일 때이고, 정확히 $f(x) \vee f(y) = f(y)$일 때이며, 정확히 $L'$에서 $f(x)$가 $f(y)$ 이하일 때이다. $\wedge$도 같다.

**(7)의 증명.** $x, y \in K$이면 $L$에서의 상한 $x \vee y$와 하한 $x \wedge y$가 $K$에 속하므로, 그 항목의 (8)의 (iii)에 의해 이것들은 $(K, \preceq)$에서도 $\{x, y\}$의 상한과 하한이다.
:::

## 예시와 반례

:::example[합집합과 교집합]
$X = \{1, 2, 3\}$의 부분집합 여덟 개를 포함 관계로 늘어놓으면 순서격자이고 $A \vee B = A \cup B$, $A \wedge B = A \cap B$입니다. 예를 들어 $\{1\}$과 $\{2, 3\}$은 비교 가능하지 않지만 $\{1\} \vee \{2, 3\} = X$이고 $\{1\} \wedge \{2, 3\} = \emptyset$입니다. $0_L = \emptyset$이고 $1_L = X$입니다.
:::

:::example[정수의 순서]
$(\mathbb{Z}, \le)$는 순서격자입니다. $x \vee y$는 둘 가운데 큰 수, $x \wedge y$는 작은 수입니다. 흡수법칙 $x \vee (x \wedge y) = x$는 "$x$와, $x$ 이하인 수 가운데 큰 것은 $x$이다"가 됩니다. 이 순서격자에는 최소 원소도 최대 원소도 없고, $\mathbb{Z}$ 자신을 포함해 상한이 없는 부분집합이 있습니다. (4)의 (ii)에서 $L$이 유한집합이라는 가정이 필요한 까닭입니다.
:::

:::counterexample[하한만으로는 모자란다]
$P = \{0, a, b\}$에서 $0 \prec a$, $0 \prec b$이고 $a$와 $b$는 비교 가능하지 않다고 합시다. 어느 두 원소에도 하한이 있습니다($a \wedge b = 0$). 그러나 $\{a, b\}$에는 상계가 없으므로 $P$는 순서격자가 아닙니다. (5)의 최대 원소가 있다는 가정이 빠진 경우입니다. $P$ 위에 새 원소 $1$을 얹으면 $a \vee b = 1$이 되어 순서격자가 됩니다.
:::

:::counterexample[순서를 지키는 전단사는 연산을 지키지 않을 수 있다]
$L = \{0, a, b, 1\}$에서 $0$이 최소, $1$이 최대이고 $a$와 $b$는 비교 가능하지 않다고 하고, $L' = \{1, 2, 3, 4\}$에 수의 크기로 순서를 줍니다. $f(0) = 1$, $f(a) = 2$, $f(b) = 3$, $f(1) = 4$인 전단사 $f$는 순서를 지키지만 $f(a \vee b) = f(1) = 4$이고 $f(a) \vee f(b) = 3$입니다. $f$는 순서동형사상이 아니므로((6)의 (ii)) 모순이 아닙니다. $f(a) \le f(b)$이지만 $a \preceq b$가 아닙니다.
:::

## 확인 질문

:::check[$x \vee y = x \wedge y$이면 $x$와 $y$에 대하여 무엇을 알 수 있는가?]
$x = y$입니다. (2)의 (i)에 의해 $x \preceq x \vee y = x \wedge y \preceq y$이고, 마찬가지로 $y \preceq x$이기 때문입니다. 거꾸로 $x = y$이면 (1)의 (iii)에 의해 둘 다 $x$입니다.
:::

:::check[$K$가 $L$의 부분집합이고 $(K, \preceq)$가 순서격자이면 $K$에서의 $\vee$는 $L$에서의 $\vee$와 같은가?]
같지 않을 수 있습니다. $L$을 $\{1, 2, 3\}$의 부분집합 전체, $K = \{\emptyset, \{1\}, \{2\}, \{1, 2, 3\}\}$이라 하면 $K$는 순서격자이고 $K$에서 $\{1\}$과 $\{2\}$의 상한은 $\{1, 2, 3\}$이지만, $L$에서는 $\{1, 2\}$입니다. (7)은 $K$가 $L$의 두 연산으로 닫혀 있을 때에만 쓸 수 있습니다.
:::
