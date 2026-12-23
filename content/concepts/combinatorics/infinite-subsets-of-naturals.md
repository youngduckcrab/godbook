---
title: 자연수의 무한 부분집합과 크기가 k 인 부분집합
title_en: Infinite Subsets of the Natural Numbers and Subsets of Size k
aliases: [k원소 부분집합, 자연수의 무한 부분집합을 크기순으로 늘어놓기, 무한 비둘기집 원리, 동질 부분집합, k-subsets, infinite pigeonhole principle, homogeneous set]
kind: theorem
field: combinatorics
msc: ["05D10", "03E05"]
level: undergrad
summary: 아무 집합 A 에서 원소를 k 개 갖는 부분집합 전체의 집합과, 그런 부분집합의 색칠에 대한 동질 부분집합을 정의한다. 자연수의 무한 부분집합을 알아보는 판정과 크기순으로 늘어놓는 함수, 무한집합을 유한 개의 색으로 칠하면 어떤 색이 무한히 자주 나온다는 것, 가산 무한 집합에서 원소를 k 개 갖는 부분집합 전체가 가산 무한이라는 것을 증명한다.
requires: [set, subset, set-operations, power-set, function, function-composition, injective-surjective-bijective, inverse-function, image-and-preimage, composition-preserves-injectivity-and-surjectivity, adding-or-removing-an-element, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, countably-infinite-set, natural-numbers-are-infinite, prime-number, well-ordering-principle, recursion-theorem, operations-on-countable-sets, number-of-subsets-of-given-size, graph-homogeneous-set]
proof: full
sources:
  - ref: gasarch-termination-and-ramsey
    loc: "6절, Definition 6.2, p.9; 부록 C, Notation C.7, p.36–37; Theorem C.8 의 증명, p.37–38"
    checked: original
    note: "Definition 6.2 는 꼭짓점이 유한 개이거나 ℕ 인 완전그래프의 변을 유한 개의 색으로 칠할 때, 안의 변이 모두 한 색인 꼭짓점의 집합을 homogeneous 라 한다. 이 항목의 '색 j 로 동질'은 이것을 원소가 k 개인 부분집합의 색칠로 넓히고 색 j 를 밝혀 적은 것이다. Notation C.7 은 집합 A 의 서로 다른 두 원소로 된 쌍 전체의 집합에 기호를 준다. Theorem C.8 의 증명은 무한집합의 가장 작은 수를 차례로 잡고, 두 색 가운데 무한히 자주 나오는 색을 쓴다. (4)와 (6)이 그 두 단계에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합, 부분집합, 합집합과 차집합, 멱집합 $\mathscr{P}(X)$는 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]]의 것이고, 함수와 단사·전사·전단사, 상 $f(S)$는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[image-and-preimage|상과 역상]]의 것이다. 유한집합과 무한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]).

**원소가 $k$개인 부분집합.** $A$가 집합이고 $k$가 $0$ 이상인 정수일 때
$$
\begin{aligned}
\mathscr{P}_k(A) = \{&S \in \mathscr{P}(A) : \\
&S \text{는 원소를 } k \text{개 갖는다}\}
\end{aligned}
$$
로 쓴다. $A$는 무한집합이어도 된다. $A$가 유한집합이면 이것은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 $\mathscr{P}_k(A)$와 같은 집합이다.

**동질.** $A$와 $C$가 집합이고 $k$가 자연수이며 $c : \mathscr{P}_k(A) \to C$가 함수라 하자. $C$의 원소를 색이라 부른다. $B \subseteq A$이고 $j \in C$일 때 $B$가 $c$에 대하여 **색 $j$로 동질**(homogeneous)인 것은 정확히 모든 $S \in \mathscr{P}_k(B)$에서 $c(S) = j$일 때이다. $A$가 유한집합이고 $k = 2$이면 이것은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 "쌍의 색칠 $c$에 대하여 색 $j$로 동질"과 같은 말이다.

**무한히 많은 자연수.** 자연수 $n$에 관한 조건이 **무한히 많은** 자연수 $n$에서 성립한다는 것은, 그 조건이 성립하는 $n$ 전체의 집합이 무한집합이라는 뜻이다.

다음이 성립한다.

1. (원소가 $k$개인 부분집합의 기본 사실) $A$, $A'$은 집합이고 $k$는 $0$ 이상인 정수이다.
   - (i) $\mathscr{P}_0(A) = \{\emptyset\}$이고 $\mathscr{P}_1(A) = \{\{a\} : a \in A\}$이다.
   - (ii) $B \subseteq A$이면 $\mathscr{P}_k(B) = \{S \in \mathscr{P}_k(A) : S \subseteq B\}$이다.
   - (iii) $x \in A$이고 $S \in \mathscr{P}_k(A - \{x\})$이면 $S \cup \{x\} \in \mathscr{P}_{k+1}(A)$이다. $T \in \mathscr{P}_{k+1}(A)$이고 $x \in T$이면 $T - \{x\} \in \mathscr{P}_k(A - \{x\})$이다.
   - (iv) $f : A \to A'$이 단사이면, $S$를 $f(S)$로 보내는 것은 $\mathscr{P}_k(A)$에서 $\mathscr{P}_k(A')$으로의 단사이다. $f$가 전단사이면 이것도 전단사이다.
   - (v) $A$가 무한집합이거나, $A$가 유한집합이고 $|A| \ge k$이면 $\mathscr{P}_k(A) \ne \emptyset$이다.
2. (동질의 기본 사실) $c : \mathscr{P}_k(A) \to C$가 위와 같고 $B \subseteq A$라 하자.
   - (i) $B$가 색 $j$로 동질이고 $D \subseteq B$이면 $D$도 색 $j$로 동질이다.
   - (ii) $\mathscr{P}_k(B) = \emptyset$이면 $B$는 모든 $j \in C$에 대하여 색 $j$로 동질이다. $\mathscr{P}_k(B) \ne \emptyset$이면, 특히 $B$가 무한집합이면, $B$가 색 $j$로 동질인 $j$는 많아야 하나이다.
3. (무한집합의 판정)
   - (i) $A \subseteq \mathbb{N}$이라 하자. $A$가 무한집합인 것은 정확히 모든 자연수 $m$에 대하여 $a > m$인 $a \in A$가 있을 때이다.
   - (ii) $A \subseteq \mathbb{N}$이 무한집합이고 $m$이 자연수이면 $\{a \in A : a > m\}$도 무한집합이다.
   - (iii) $A$가 무한집합이면, $A \subseteq B$인 집합 $B$는 무한집합이고, $F$가 유한집합일 때 $A - F$도 무한집합이다.
4. (크기순으로 늘어놓기) 순증가 함수는 [[recursion-theorem|재귀 정리]]의 (4)의 것이다.
   - (i) $x : \mathbb{N} \to \mathbb{N}$이 순증가이면, $x$는 단사이고 모든 자연수 $n$에서 $x(n) \ge n$이며, $\mathbb{N}$의 무한 부분집합 $M$의 상 $x(M)$은 무한집합이다.
   - (ii) $A$가 $\mathbb{N}$의 무한 부분집합이면 $x(\mathbb{N}) = A$인 순증가 함수 $x : \mathbb{N} \to \mathbb{N}$이 정확히 하나 있다. 공역을 $A$로 선언하면 $x$는 전단사이므로 $A$는 가산 무한이다. $x(1)$은 $A$의 가장 작은 원소이고, 모든 자연수 $n$에서 $x(n+1)$은 $A$의 원소 가운데 $x(n)$보다 큰 가장 작은 것이다.
5. (유한 부분집합을 크기순으로) $k$가 자연수이고 $S \in \mathscr{P}_k(\mathbb{N})$이면, $h(\{1, \dots, k\}) = S$이고 $i < j$일 때 늘 $h(i) < h(j)$인 함수 $h : \{1, \dots, k\} \to \mathbb{N}$이 정확히 하나 있다.
6. (유한 개의 색과 무한집합) $A$가 무한집합, $r$이 자연수, $f : A \to \{1, \dots, r\}$이 함수이면 $\{a \in A : f(a) = j\}$가 무한집합인 $j \in \{1, \dots, r\}$이 있다. 따라서 그런 $j$ 가운데 가장 작은 것이 $f$에 의해 정해진다. $\{1, \dots, r\}$ 대신 원소를 $r$개 갖는 집합 $C$를 공역으로 하는 함수 $f : A \to C$에 대해서도 $\{a \in A : f(a) = j\}$가 무한집합인 $j \in C$가 있다.
7. (가산 무한) $Y$가 [[countably-infinite-set|가산 무한 집합]]이고 $k$가 자연수이면 $\mathscr{P}_k(Y)$는 가산 무한이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Sets, subsets, unions and differences, the power set $\mathscr{P}(X)$, functions, injections, surjections, bijections and the image $f(S)$ are those of the corresponding entries. Finite and infinite sets, "having $n$ elements" and $\{1, \dots, n\}$ are those of the entry on finite sets, and $|A|$ is the number of elements. $\mathbb{N}$ is the set of positive integers.

**Subsets with $k$ elements.** For a set $A$ and an integer $k \ge 0$ we write
$$
\begin{aligned}
\mathscr{P}_k(A) = \{&S \in \mathscr{P}(A) : \\
&S \text{ has } k \text{ elements}\}.
\end{aligned}
$$
The set $A$ may be infinite. If $A$ is finite, this is the same set as the $\mathscr{P}_k(A)$ of the entry on the number of subsets of a given size.

**Homogeneous.** Let $A$ and $C$ be sets, $k$ a natural number and $c : \mathscr{P}_k(A) \to C$ a function. The elements of $C$ are called colors. For $B \subseteq A$ and $j \in C$, the set $B$ is **homogeneous with color $j$** for $c$ exactly when $c(S) = j$ for all $S \in \mathscr{P}_k(B)$. If $A$ is finite and $k = 2$, this means the same as "homogeneous with color $j$ for the coloring $c$ of pairs" in the entry on homogeneous sets, ω(G) and α(G).

**Infinitely many natural numbers.** A condition on natural numbers $n$ holds for **infinitely many** natural numbers $n$ when the set of all $n$ for which it holds is infinite.

The following hold.

1. (Basic facts on subsets with $k$ elements) Let $A$, $A'$ be sets and $k$ an integer with $k \ge 0$.
   - (i) $\mathscr{P}_0(A) = \{\emptyset\}$ and $\mathscr{P}_1(A) = \{\{a\} : a \in A\}$.
   - (ii) If $B \subseteq A$, then $\mathscr{P}_k(B) = \{S \in \mathscr{P}_k(A) : S \subseteq B\}$.
   - (iii) If $x \in A$ and $S \in \mathscr{P}_k(A - \{x\})$, then $S \cup \{x\} \in \mathscr{P}_{k+1}(A)$. If $T \in \mathscr{P}_{k+1}(A)$ and $x \in T$, then $T - \{x\} \in \mathscr{P}_k(A - \{x\})$.
   - (iv) If $f : A \to A'$ is injective, then sending $S$ to $f(S)$ is an injection from $\mathscr{P}_k(A)$ to $\mathscr{P}_k(A')$. If $f$ is a bijection, so is this map.
   - (v) If $A$ is infinite, or if $A$ is finite and $|A| \ge k$, then $\mathscr{P}_k(A) \ne \emptyset$.
2. (Basic facts on homogeneous sets) Let $c : \mathscr{P}_k(A) \to C$ be as above and $B \subseteq A$.
   - (i) If $B$ is homogeneous with color $j$ and $D \subseteq B$, then $D$ is homogeneous with color $j$.
   - (ii) If $\mathscr{P}_k(B) = \emptyset$, then $B$ is homogeneous with color $j$ for every $j \in C$. If $\mathscr{P}_k(B) \ne \emptyset$, in particular if $B$ is infinite, there is at most one $j$ for which $B$ is homogeneous with color $j$.
3. (Tests for infinite sets)
   - (i) Let $A \subseteq \mathbb{N}$. Then $A$ is infinite exactly when for every natural number $m$ there is an $a \in A$ with $a > m$.
   - (ii) If $A \subseteq \mathbb{N}$ is infinite and $m$ is a natural number, then $\{a \in A : a > m\}$ is infinite as well.
   - (iii) If $A$ is infinite, then every set $B$ with $A \subseteq B$ is infinite, and $A - F$ is infinite when $F$ is a finite set.
4. (Listing in increasing order) Strictly increasing functions are those of (4) of the recursion theorem.
   - (i) If $x : \mathbb{N} \to \mathbb{N}$ is strictly increasing, then $x$ is injective, $x(n) \ge n$ for every natural number $n$, and the image $x(M)$ of an infinite subset $M$ of $\mathbb{N}$ is infinite.
   - (ii) If $A$ is an infinite subset of $\mathbb{N}$, there is exactly one strictly increasing function $x : \mathbb{N} \to \mathbb{N}$ with $x(\mathbb{N}) = A$. With codomain declared to be $A$ it is a bijection, so $A$ is countably infinite. The number $x(1)$ is the least element of $A$, and for every natural number $n$ the number $x(n+1)$ is the least element of $A$ greater than $x(n)$.
5. (Finite subsets in increasing order) If $k$ is a natural number and $S \in \mathscr{P}_k(\mathbb{N})$, there is exactly one function $h : \{1, \dots, k\} \to \mathbb{N}$ with $h(\{1, \dots, k\}) = S$ and $h(i) < h(j)$ whenever $i < j$.
6. (Finitely many colors on an infinite set) If $A$ is an infinite set, $r$ a natural number and $f : A \to \{1, \dots, r\}$ a function, there is a $j \in \{1, \dots, r\}$ for which $\{a \in A : f(a) = j\}$ is infinite. Hence the least such $j$ is determined by $f$. For a function $f : A \to C$ into a set $C$ with $r$ elements, too, there is a $j \in C$ for which $\{a \in A : f(a) = j\}$ is infinite.
7. (Countably infinite) If $Y$ is a countably infinite set and $k$ is a natural number, then $\mathscr{P}_k(Y)$ is countably infinite.

For the order of the integers the proofs use (Z1) of the entry on prime numbers and (Z5)–(Z7), (L1)–(L3) of the entry on the well-ordering principle.
:::

## 직관

비둘기집 원리는 유한한 개수를 비교합니다. 무한집합에서는 개수를 비교할 수 없는 대신 더 단순한 말이 성립합니다. 끝없이 많은 것을 유한 개의 상자에 나누어 담으면 어떤 상자는 끝없이 채워집니다. 모든 상자에 유한 개씩만 들었다면 상자가 유한 개이므로 전체도 유한 개였을 것이기 때문입니다. (6)이 이 말입니다.

자연수의 부분집합에는 이점이 하나 더 있습니다. 공집합이 아니면 늘 가장 작은 원소가 있습니다. 그래서 "하나를 고른다"고 할 자리에서 "가장 작은 것"이라고 말할 수 있습니다. (4)에서 무한 부분집합을 한 줄로 늘어놓을 때 다음 항은 지금보다 큰 원소 가운데 가장 작은 것으로 정해지고, (6)에서 무한히 자주 나오는 색이 여럿이면 번호가 가장 작은 색을 씁니다. 색에 $1$부터 $r$까지 번호를 붙여 둔 것도 이 때문입니다.

(3)의 (i)은 $\mathbb{N}$의 부분집합이 무한집합인지를 "아무리 큰 수를 대도 그보다 큰 원소가 있는가"로 바꿉니다. 정수 전체에서는 이 판정이 맞지 않습니다. 음의 정수 전체의 집합은 무한집합이지만 $1$보다 큰 원소가 없습니다.

## 증명

:::idea
(1)과 (2)는 정의와 유한집합의 항목들에서 바로 나온다. (3)은 "위로 막힌 집합은 $\{1, \dots, m\}$의 부분집합이다"와 "큰 원소가 늘 있으면 재귀로 $\mathbb{N}$에서의 단사를 만든다"를 합친 것이다. (4)는 다음 항을 가장 작은 원소로 정하는 재귀이고, (6)은 색의 개수에 대한 귀납이다.
:::

:::hint
(3)의 (i)에서 $A$에 늘 더 큰 원소가 있다고 하고, $A$ 안에서 끝없이 커지는 열을 만들어 보세요. 다음 항을 "고르지" 않고 정하려면 어떤 원소를 잡으면 될까요?
:::

:::hint
(6)에서 마지막 색 $r + 1$이 유한 번만 나오면, 그 색의 원소를 모두 뺀 나머지는 어떤 집합입니까? 나머지에는 색이 몇 개 쓰입니까?
:::

:::proof
**같은 정의임의 확인.** $A$가 유한집합이면 $A$의 모든 부분집합은 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 1) "$|S| = k$"는 "$S$는 원소를 $k$개 갖는다"를 줄여 쓴 것이므로 두 $\mathscr{P}_k(A)$는 같다. $A$가 유한집합이고 $k = 2$이면 두 "동질"의 조건이 글자 그대로 같다.

**(1)** (i) 원소를 $0$개 갖는 집합은 $\emptyset$뿐이다([[finite-set]]의 (F2)). 원소를 $1$개 갖는 집합은 $\{1\}$에서의 전단사의 상이므로 $\{a\}$ 꼴이고, 거꾸로 $\{a\}$는 원소를 $1$개 갖는다. (ii) $B \subseteq A$이면, $S \subseteq B$인 것은 정확히 $S \subseteq A$이고 $S \subseteq B$일 때이다. (iii) [[adding-or-removing-an-element]]의 (a)와 (b)이다. $S \subseteq A - \{x\}$이면 $x \notin S$이고, $T - \{x\} \subseteq A - \{x\}$이다. (iv) $f$가 단사이면 $f$는 $S$ 위에서도 단사이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $f(S)$는 원소를 $k$개 갖는다. $a \in A$에 대하여 $a \in S$인 것은 정확히 $f(a) \in f(S)$일 때이므로($f(a) = f(s)$인 $s \in S$가 있으면 $a = s$이다) $f(S) = f(S')$이면 $S = S'$이다. $f$가 전단사이고 $S' \in \mathscr{P}_k(A')$이면, 역함수 $g : A' \to A$는 단사이므로 $g(S') \in \mathscr{P}_k(A)$이고 $f(g(S')) = S'$이다.

(v) $0 \le m \le k$인 모든 정수 $m$에서 $\mathscr{P}_m(A) \ne \emptyset$임을 $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $m = 0$이면 (i)이다. $m < k$이고 $S \in \mathscr{P}_m(A)$라 하자. $S = A$라면 $A$는 유한집합이고 $|A| = m < k$가 되어 가정에 어긋난다. 따라서 $S \ne A$이고 $x \in A - S$가 있으며, $S \subseteq A - \{x\}$이므로 (iii)에 의해 $S \cup \{x\} \in \mathscr{P}_{m+1}(A)$이다.

**(2)** (i) (1)의 (ii)에 의해 $\mathscr{P}_k(D) \subseteq \mathscr{P}_k(B)$이다. (ii) $\mathscr{P}_k(B) = \emptyset$이면 조건을 확인할 $S$가 없다. $S \in \mathscr{P}_k(B)$가 있고 $B$가 색 $j$로도, 색 $j'$으로도 동질이면 $j = c(S) = j'$이다. $B$가 무한집합이면 (1)의 (v)에 의해 $\mathscr{P}_k(B) \ne \emptyset$이다.

**(3)의 (iii)** $B$가 유한집합이면 유한집합의 부분집합의 1에 의해 $A$도 유한집합이다. $A - F$와 $F$가 유한집합이면 $(A - F) \cup F$는 유한집합이고([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3), $A$는 그 부분집합이므로 유한집합이다. 두 경우 모두 $A$가 무한집합이라는 가정에 어긋난다.

**(4)의 (i)** $x$가 순증가라 하자. $n \ne m$이면 (Z5)에 의해 $n < m$이거나 $m < n$이므로 $x(n) \ne x(m)$이다. $x(1) \ge 1$이고, $x(n) \ge n$이면 $x(n+1) > x(n) \ge n$이므로 (Z1)에 의해 $x(n+1) \ge n + 1$이다. 따라서 모든 $n$에서 $x(n) \ge n$이다. $M$에 관한 부분은 (3)의 (i) 다음에 보인다.

**(3)의 (i)** $A$에 $m$보다 큰 원소가 없는 자연수 $m$이 있으면 (Z5)에 의해 $A \subseteq \{1, \dots, m\}$이므로 $A$는 유한집합이다. 이것으로 한 방향이 증명된다.

거꾸로 모든 자연수 $m$에 대하여 $a > m$인 $a \in A$가 있다고 하자. 자연수 $t$마다 $\{a \in A : a > t\}$는 공집합이 아니므로 가장 작은 원소가 있다([[well-ordering-principle|정렬 원리]]의 2). 그것을 $g(n, t)$로 두면($n$에는 관계없다) $g : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$은 함수이고([[recursion-theorem|재귀 정리]]의 (1)) $g(n, t) > t$이다. $A$의 가장 작은 원소를 $u$라 하고, $x(1) = u$, $x(n+1) = g(n, x(n))$으로 재귀적으로 정의한 함수를 $x : \mathbb{N} \to \mathbb{N}$이라 하자. 재귀 정리의 (4)에 의해 $x$는 순증가이고, $x$의 모든 값은 $A$의 원소이다. $A$가 유한집합이라면 $x(\mathbb{N}) \subseteq A$도 유한집합이고, (4)의 (i)에 의해 단사인 $x$는 $\mathbb{N}$에서 $x(\mathbb{N})$으로의 전단사이므로 유한집합의 (F3), (F4)에 의해 $\mathbb{N}$이 유한집합이 된다. 이것은 [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 1에 어긋난다. 따라서 $A$는 무한집합이다.

**(3)의 (ii)** $m'$이 자연수이면 (i)에 의해 $a > m + m'$인 $a \in A$가 있다. 이 $a$는 $a > m$이고 $a > m'$이다. 따라서 (i)에 의해 $\{a \in A : a > m\}$은 무한집합이다.

**(4)의 (i)의 나머지.** $M \subseteq \mathbb{N}$이 무한집합이고 $m$이 자연수이면 $n > m$인 $n \in M$이 있고 $x(n) \ge n > m$이다. (3)의 (i)에 의해 $x(M)$은 무한집합이다.

**(4)의 (ii)** $A$가 $\mathbb{N}$의 무한 부분집합이면 (3)의 (i)에 의해 위의 $u$, $g$, $x$가 정해진다. $x(\mathbb{N}) \subseteq A$이다. 거꾸로 $a \in A$라 하자. $x(a) \ge a$이므로 $x(n) \ge a$인 자연수 $n$이 있고, 그 가운데 가장 작은 것을 $n$이라 하자. $n = 1$이면 $x(1) = u \le a$이므로 $x(1) = a$이다. $n = p + 1$이고 $p$가 자연수이면 $x(p) < a$이므로 $a$는 $x(p)$보다 큰 $A$의 원소이고, 가장 작은 그런 원소인 $x(n)$은 $x(n) \le a$이다. 따라서 $x(n) = a$이다. 곧 $x(\mathbb{N}) = A$이다. 진술의 마지막 문장은 $u$와 $g$의 정의이고, $x$가 단사이므로 $x : \mathbb{N} \to A$는 전단사이다.

이런 함수가 하나뿐임을 보이자. $y : \mathbb{N} \to \mathbb{N}$이 순증가이고 $y(\mathbb{N}) = A$라 하자. $A$의 원소는 $y(m)$ 꼴이고 $m \ge 1$이면 $y(m) \ge y(1)$이므로 $y(1) = u$이다. 자연수 $n$에 대하여 $a \in A$이고 $a > y(n)$이면 $a = y(m)$인 $m$이 있다. $m \le n$이면 $y(m) \le y(n)$이므로 $m > n$이고, (Z1)에 의해 $m \ge n + 1$이며, 따라서 $a = y(m) \ge y(n+1)$이다. $y(n+1)$ 자신은 $y(n)$보다 큰 $A$의 원소이므로 $y(n+1) = g(n, y(n))$이다. 재귀 정리의 유일성에 의해 $y = x$이다.

**(5)** $k$에 대한 귀납법으로 보인다. $k = 1$이면 $S = \{a\}$이고 $h(1) = a$인 함수 하나뿐이다. $k$에서 성립한다고 하고 $S \in \mathscr{P}_{k+1}(\mathbb{N})$이라 하자. $S$의 가장 작은 원소를 $u$라 하면 (1)의 (iii)에 의해 $S - \{u\} \in \mathscr{P}_k(\mathbb{N})$이고, 귀납 가정이 이 집합에 주는 함수를 $h'$이라 하자. $h(1) = u$이고 $1 \le i \le k$에서 $h(i + 1) = h'(i)$로 정하면 $h$의 상은 $S$이고, $h'$의 값은 모두 $u$보다 크므로 $h$는 조건을 만족한다. 거꾸로 $h$가 조건을 만족하면 $h(1)$은 $S$의 모든 원소 이하이므로 $h(1) = u$이고, $i$를 $h(i+1)$로 보내는 함수는 상이 $S - \{u\}$인 같은 종류의 함수이므로 귀납 가정에 의해 $h'$이다. 따라서 $h$는 하나로 정해진다.

**(6)** $r$에 대한 귀납법으로, 모든 무한집합 $A$와 모든 $f$에 대한 명제를 보인다. $r = 1$이면 $\{a \in A : f(a) = 1\} = A$이다. $r$에서 성립한다고 하고 $f : A \to \{1, \dots, r + 1\}$이라 하자. $F = \{a \in A : f(a) = r + 1\}$이 무한집합이면 $j = r + 1$이다. $F$가 유한집합이면 (3)의 (iii)에 의해 $A - F$는 무한집합이고, 그 위에서 $f$의 값은 모두 $\{1, \dots, r\}$에 있다. 귀납 가정에 의해 $\{a \in A - F : f(a) = j\}$가 무한집합인 $j \le r$이 있고, 이 집합은 $\{a \in A : f(a) = j\}$와 같다.

그런 $j$ 전체의 집합은 $\mathbb{N}$의 공집합이 아닌 부분집합이므로 가장 작은 원소를 하나 갖는다. $C$가 원소를 $r$개 갖는 집합이면 전단사 $u : C \to \{1, \dots, r\}$이 있고, $u \circ f$에 대하여 얻은 색 $i$에 대하여 $u(j) = i$인 $j \in C$를 잡으면 $\{a \in A : f(a) = j\} = \{a \in A : u(f(a)) = i\}$이다.

**(7)** 전단사 $e : \mathbb{N} \to Y$가 있고 (1)의 (iv)에 의해 $\mathscr{P}_k(\mathbb{N})$에서 $\mathscr{P}_k(Y)$로의 전단사가 있으므로 $Y = \mathbb{N}$일 때 보이면 된다. $S \in \mathscr{P}_k(\mathbb{N})$에 (5)의 함수 $h$를 짝짓는 것은 단사이다($h$의 상이 $S$이다). $\{1, \dots, k\}$에서 $\mathbb{N}$으로의 함수 전체의 집합은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 4의 (iii)에 의해 가산이므로, 같은 항목의 2의 (ii)에 의해 $\mathscr{P}_k(\mathbb{N})$은 가산이다. 한편 자연수 $n$에 대하여 $i \in \{1, \dots, k\}$를 $n - 1 + i$로 보내는 함수는 단사이므로 그 상 $\{n, n+1, \dots, n + k - 1\}$은 $\mathscr{P}_k(\mathbb{N})$의 원소이다. $n$에 이 집합을 짝짓는 함수 $\mathbb{N} \to \mathscr{P}_k(\mathbb{N})$은, 이 집합의 가장 작은 원소가 $n$이므로 단사이다. $\mathscr{P}_k(\mathbb{N})$이 유한집합이라면 이 함수의 상도 유한집합이고 $\mathbb{N}$이 유한집합이 되어 어긋난다. 따라서 $\mathscr{P}_k(\mathbb{N})$은 유한집합이 아닌 가산집합, 곧 가산 무한이다.
:::

## 예시와 반례

:::example[3 의 배수 가운데 짝수가 아닌 것]
$A = \{a \in \mathbb{N} : 3 \mid a \text{이고 } 2 \nmid a\}$라 합시다. 자연수 $m$에 대하여 $6m + 3$은 $A$의 원소이고 $m$보다 크므로 (3)의 (i)에 의해 $A$는 무한집합입니다. (4)의 (ii)가 주는 함수의 처음 네 값은 $3, 9, 15, 21$이고, $x(n) = 6n - 3$입니다. 이 함수는 순증가이고 상이 $A$이므로, 그런 함수가 하나뿐이라는 말에 의해 바로 그 함수입니다.
:::

:::example[두 색이 모두 무한히 자주 나올 때]
$f : \mathbb{N} \to \{1, 2, 3\}$을 $a$를 $4$로 나눈 나머지가 $0$이면 $3$, $2$이면 $2$, 홀수인 $5$ 이하의 수이면 $1$, 그 밖의 홀수이면 $2$로 정합시다. 색 $1$인 수는 $1, 3, 5$뿐이고, 색 $2$와 색 $3$인 수는 각각 무한히 많습니다. (6)에서 말하는 가장 작은 색은 $2$입니다. 가장 자주 나오는 색을 찾는 것이 아니라, 무한히 자주 나오는 색 가운데 번호가 가장 작은 것을 잡습니다.
:::

:::counterexample[색이 무한히 많은 함수]
$f : \mathbb{N} \to \mathbb{N}$을 $f(a) = a$로 정하면 어느 색도 한 번만 나옵니다. (6)의 결론은 색이 유한 개라는 가정이 없으면 성립하지 않을 수 있습니다.
:::

:::counterexample[무한 부분집합을 큰 것부터 늘어놓기]
$\mathbb{N}$의 공집합이 아닌 유한 부분집합은 큰 것부터 늘어놓을 수도 있습니다. 무한 부분집합은 그렇지 않습니다. (3)의 (i)에 의해 $\mathbb{N}$의 무한 부분집합에는 가장 큰 원소가 없으므로 첫 항부터 정할 수 없습니다. (4)가 작은 것부터 늘어놓는 까닭입니다.
:::

## 확인 질문

:::check[$A$가 유한집합이고 $\lvert A \rvert = 3$일 때 $\mathscr{P}_4(A)$와, 그것을 정의역으로 하는 함수 $c$에 대하여 동질인 부분집합은 무엇입니까?]
$A$의 부분집합은 원소를 많아야 $3$개 가지므로 $\mathscr{P}_4(A) = \emptyset$입니다. 그러면 $c$는 정의역이 공집합인 함수이고, (2)의 (ii)에 의해 $A$의 모든 부분집합이 모든 색으로 동질입니다. 확인할 부분집합이 하나도 없기 때문입니다.
:::

:::check[$A$가 $\mathbb{N}$의 무한 부분집합일 때, $A$에서 어떤 무한 부분집합 $D$를 빼도 $A - D$는 무한집합입니까?]
아닙니다. (3)의 (iii)은 유한집합 $F$를 뺄 때의 말입니다. $D = A$이면 $A - D = \emptyset$입니다. $A = \mathbb{N}$에서 짝수 전체를 빼면 홀수 전체가 남는 것처럼, 무한집합을 뺀 나머지는 무한집합일 수도 있고 아닐 수도 있습니다.
:::
