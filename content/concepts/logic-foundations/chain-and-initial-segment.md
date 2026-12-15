---
title: 사슬과 시작 마디
title_en: Chains and Initial Segments
aliases: [사슬, 시작 마디, 진부분 시작 마디, 아래 마디, chain, initial segment, proper initial segment, segment]
kind: definition
field: logic-foundations
msc: ["06A06"]
level: intro
summary: 부분순서집합에서 어느 두 원소도 비교할 수 있는 부분집합을 사슬, 아래로 닫힌 부분집합을 시작 마디라 하고, 사슬들의 합집합, 시작 마디의 시작 마디, 시작 마디들의 합집합·교집합, 사슬의 두 시작 마디의 비교, 시작 마디 밖의 원소가 엄격한 상계라는 것, 엄격한 상계를 덧붙인 사슬, 서로의 시작 마디인 집합들의 합집합을 증명한다.
requires: [set, subset, set-operations, power-set, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, real-order-axioms, order-properties-of-reals]
sources:
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "2. The greatest good chain, p.2 (initial segment, ⊑, ⊏; Lemma 2 와 Lemma 3 의 증명); 3. Chain Bounding and applications, Lemma 5 의 증명, p.3; Lewin 의 증명과 비교하는 문단, p.4"
    checked: original
    note: "출처는 부분순서집합 P 의 부분집합 C 와 S ⊆ C 에 대해 'for all x ∈ C, x ⩽ y ∈ S implies x ∈ S' 일 때 S 를 C 의 initial segment 라 하고 S ⊑ C 로 쓰며, 'S ⊑ C and S ≠ C' 를 S ⊏ C 로 쓴다(p.2). 이 항목의 시작 마디와 진부분 시작 마디는 같은 정의이고, 이 항목은 기호 ⊑, ⊏ 를 두지 않는다. 출처 Lemma 2 의 증명(p.2)은 두 사슬의 공통 시작 마디들의 합집합이 공통 시작 마디라는 것((5)의 합집합 쪽)을 근거 없이 쓴다. 출처 Lemma 3 의 증명(p.2)은 'U is a chain by Comparability'((11)의 사슬 쪽), 'every good chain D such that D ⊆ U is a segment of U'((11)의 시작 마디 쪽과 같은 논법), 진부분 시작 마디 S 에 대해 'there exists d ∈ U such that ∀c ∈ S, c < d'((7)), 'since S is a segment of U, it is a segment of D'((4)의 (ii))를 쓴다. 출처는 앞의 둘에는 근거(Comparability 의 인용, 두 줄의 논법)를 적고 뒤의 둘에는 근거를 적지 않는다. 출처 Lemma 5 의 증명(p.3)의 'Hence C is a proper segment of g(C) := C ∪ {f(C)}' 는 (10)의 (i)과 같고, 출처는 f(C) 가 엄격한 상계라는 것에서 'Hence' 로만 잇는다. 출처는 p.4 에서 Lewin 의 증명이 '{x ∈ P | x ⩽ p} 꼴'의 principal 시작 마디만 쓰는 것과 달리 일반 시작 마디를 쓴다고 적는다. 반례 '$C_{\\prec a}$ 꼴이 아닌 진부분 시작 마디'가 이 두 종류의 차이를 보인다."
  - ref: sep-axiom-of-choice
    loc: "3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:457–458 (chain)"
    checked: original
    note: "출처는 사슬을 'a subset C of P such that, for any x, y ∈ P, either x ≤ y or y ≤ x' 로 적는다. 적힌 그대로는 x, y 가 C 가 아니라 P 의 원소를 돈다. 이 항목은 C 의 어느 두 원소도 비교 가능한 것으로 정의한다."
  - ref: open-logic-project-text
    loc: "Trees 절, content/sets-functions-relations/relations/trees.tex:90–97 (branch, maximal chain); Isomorphisms 절, content/set-theory/ordinals/iso.tex:62–67 (A_a, initial segment)"
    checked: original
    note: "출처는 나무의 가지를 'maximal chain' 이라 하고 'for any x, y ∈ B either x ≤ y or y ≤ x' 인 B 로 적는다(trees.tex:90–97). 이 조건이 이 항목의 사슬이다. 출처는 정렬집합 ⟨A, <⟩ 와 a ∈ A 에 대해 A_a = {x ∈ A : x < a} 를 A 의 'proper initial segment', A 자신을 'improper initial segment' 라 부른다(iso.tex:62–67). 출처의 initial segment 는 이 두 꼴만 가리키고, 이 항목의 시작 마디는 아래로 닫힌 부분집합 전체이다. A_a 는 이 항목의 A_{≺a} 와 같은 집합이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. 상계, 엄격한 상계, 최대 원소, 최소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

- $C \subseteq P$가 $(P, \preceq)$의 **사슬**(chain)인 것은 정확히 $C$의 어느 두 원소도 비교 가능할 때이다. 이 낱말은 선형대수의 "조르당 사슬", 기본행렬의 곱을 정할 때의 "$E$에 이르는 사슬", 위상수학의 "연결집합의 사슬"과 다른 뜻이다. 여기서 사슬은 부분순서집합의 부분집합이다.
- $C \subseteq P$이고 $S \subseteq C$일 때, $S$가 $C$의 **시작 마디**(initial segment)인 것은 정확히 모든 $x \in C$와 $y \in S$에 대하여 $x \preceq y$이면 $x \in S$일 때이다. $C$의 시작 마디 $S$가 $S \ne C$이면 $S$를 $C$의 **진부분 시작 마디**(proper initial segment)라 한다.
- $C \subseteq P$이고 $a \in P$일 때 $C_{\prec a} = \{x \in C : x \prec a\}$, $C_{\preceq a} = \{x \in C : x \preceq a\}$로 쓴다.

다음이 성립한다. 아래에서 $C \subseteq P$이다.

1. (사슬의 기본 성질)
   - (i) $\emptyset$은 사슬이고, $a \in P$이면 $\{a\}$는 사슬이다. 사슬의 부분집합은 사슬이다.
   - (ii) $C$가 사슬인 것은 정확히 $\preceq$를 $C$로 제한한 순서([[partial-order|부분순서와 전순서]]의 (4))가 전순서일 때이다. 특히 $\preceq$가 전순서인 것은 정확히 $P$가 사슬일 때이다.
   - (iii) $C$가 $(P, \preceq)$의 사슬인 것은 정확히 거꾸로 된 순서 $(P, \succeq)$의 사슬일 때이다.
   - (iv) $Q \subseteq P$이고 $C \subseteq Q$이면, $C$가 제한한 순서 $(Q, \preceq)$의 사슬인 것은 정확히 $(P, \preceq)$의 사슬일 때이다.
2. (사슬들의 합집합) $\mathcal{K} \subseteq \mathscr{P}(P)$의 원소가 모두 $P$의 사슬이고 $\mathcal{K}$가 $(\mathscr{P}(P), \subseteq)$의 사슬이면 $\bigcup \mathcal{K}$는 $P$의 사슬이다. $\mathcal{K} = \emptyset$이면 $\bigcup \mathcal{K} = \emptyset$이다.
3. (기본 시작 마디) $\emptyset$과 $C$는 $C$의 시작 마디이다. $a \in P$이면 $C_{\prec a}$와 $C_{\preceq a}$는 $C$의 시작 마디이다. $a \in C$이면 $a \notin C_{\prec a}$이고 $a \in C_{\preceq a}$이며, 따라서 $C_{\prec a}$는 $C$의 진부분 시작 마디이다. $a, b \in P$이고 $a \preceq b$이면 $(C_{\prec b})_{\prec a} = C_{\prec a}$이다.
4. (시작 마디의 시작 마디)
   - (i) $S$가 $C$의 시작 마디이고 $T$가 $S$의 시작 마디이면 $T$는 $C$의 시작 마디이다.
   - (ii) $S$가 $C$의 시작 마디이고 $S \subseteq T \subseteq C$이면 $S$는 $T$의 시작 마디이다.
5. (시작 마디들의 합집합과 교집합) $\mathcal{S} \subseteq \mathscr{P}(C)$의 원소가 모두 $C$의 시작 마디이면, [[family-of-sets|집합족]] $\mathcal{S}$의 합집합 $\bigcup \mathcal{S}$와 $C$의 집합족으로 본 교집합 $\bigcap \mathcal{S}$는 $C$의 시작 마디이다. $\mathcal{S} = \emptyset$이면 둘은 각각 $\emptyset$과 $C$이다.
6. (사슬의 두 시작 마디) $C$가 사슬이고 $S$, $T$가 $C$의 시작 마디이면 $S \subseteq T$이거나 $T \subseteq S$이다.
7. (시작 마디 밖의 원소) $C$가 사슬이고 $S$가 $C$의 시작 마디이며 $d \in C$이고 $d \notin S$이면 $d$는 $S$의 엄격한 상계이다. 따라서 $S$가 $C$의 진부분 시작 마디이면 $S$의 엄격한 상계인 $C$의 원소가 있다.
8. ($C_{\prec a}$ 꼴의 시작 마디) $C$가 사슬이고 $S$가 $C$의 시작 마디이며 $a \in C$이면, $S = C_{\prec a}$인 것은 정확히 $a$가 $C - S$의 최소 원소일 때이다.
9. (아래 마디의 비교) $C$가 사슬이고 $a, b \in C$이면 다음이 성립한다.
   - (i) $a \preceq b$인 것은 정확히 $C_{\prec a} \subseteq C_{\prec b}$일 때이다.
   - (ii) $a = b$인 것은 정확히 $C_{\prec a} = C_{\prec b}$일 때이다.
   - (iii) $a \prec b$인 것은 정확히 $C_{\prec a} \subseteq C_{\prec b}$이고 $C_{\prec a} \ne C_{\prec b}$일 때이다.
10. (엄격한 상계를 덧붙인 사슬) $C$가 사슬이고 $s \in P$가 $C$의 엄격한 상계라 하자.
    - (i) $s \notin C$이고, $C \cup \{s\}$는 사슬이며, $s$는 $C \cup \{s\}$의 최대 원소이고, $(C \cup \{s\})_{\prec s} = C$이다. 따라서 $C$는 $C \cup \{s\}$의 진부분 시작 마디이다.
    - (ii) $C \cup \{s\}$의 시작 마디는 $C \cup \{s\}$ 자신이거나 $C$의 시작 마디이고, $C$의 시작 마디는 $C \cup \{s\}$의 시작 마디이다.
11. (서로의 시작 마디인 집합들의 합집합) $\mathcal{K} \subseteq \mathscr{P}(P)$이고, 모든 $K, L \in \mathcal{K}$에 대하여 $K$가 $L$의 시작 마디이거나 $L$이 $K$의 시작 마디라 하자. 그러면 $\mathcal{K}$의 원소는 모두 $\bigcup \mathcal{K}$의 시작 마디이다. $\mathcal{K}$의 원소가 모두 사슬이면 $\bigcup \mathcal{K}$는 사슬이다.
:::

:::english
Let $(P, \preceq)$ be a partially ordered set with strict part $\prec$. Upper bounds, strict upper bounds, and greatest and least elements are as in the entry on bounds in a partially ordered set.

- A subset $C \subseteq P$ is a **chain** of $(P, \preceq)$ exactly when any two elements of $C$ are comparable. This word has a different meaning from "Jordan chain" in linear algebra, the "chain leading to $E$" used to define products of elementary matrices, and "chain of connected sets" in topology; here a chain is a subset of a partially ordered set.
- For $C \subseteq P$ and $S \subseteq C$, $S$ is an **initial segment** of $C$ exactly when, for all $x \in C$ and $y \in S$, $x \preceq y$ implies $x \in S$. An initial segment $S$ of $C$ with $S \ne C$ is a **proper initial segment** of $C$.
- For $C \subseteq P$ and $a \in P$ we write $C_{\prec a} = \{x \in C : x \prec a\}$ and $C_{\preceq a} = \{x \in C : x \preceq a\}$.

The following hold, where $C \subseteq P$.

1. (Basic properties of chains)
   - (i) $\emptyset$ is a chain, and $\{a\}$ is a chain for $a \in P$. A subset of a chain is a chain.
   - (ii) $C$ is a chain exactly when the restriction of $\preceq$ to $C$ is a total order. In particular, $\preceq$ is a total order exactly when $P$ is a chain.
   - (iii) $C$ is a chain of $(P, \preceq)$ exactly when it is a chain of the reverse order $(P, \succeq)$.
   - (iv) If $Q \subseteq P$ and $C \subseteq Q$, then $C$ is a chain of the restricted order $(Q, \preceq)$ exactly when it is a chain of $(P, \preceq)$.
2. (Unions of chains) If every element of $\mathcal{K} \subseteq \mathscr{P}(P)$ is a chain of $P$ and $\mathcal{K}$ is a chain of $(\mathscr{P}(P), \subseteq)$, then $\bigcup \mathcal{K}$ is a chain of $P$. If $\mathcal{K} = \emptyset$, then $\bigcup \mathcal{K} = \emptyset$.
3. (Basic initial segments) $\emptyset$ and $C$ are initial segments of $C$. If $a \in P$, then $C_{\prec a}$ and $C_{\preceq a}$ are initial segments of $C$. If $a \in C$, then $a \notin C_{\prec a}$ and $a \in C_{\preceq a}$, so $C_{\prec a}$ is a proper initial segment of $C$. If $a, b \in P$ and $a \preceq b$, then $(C_{\prec b})_{\prec a} = C_{\prec a}$.
4. (Initial segments of initial segments)
   - (i) If $S$ is an initial segment of $C$ and $T$ is an initial segment of $S$, then $T$ is an initial segment of $C$.
   - (ii) If $S$ is an initial segment of $C$ and $S \subseteq T \subseteq C$, then $S$ is an initial segment of $T$.
5. (Unions and intersections of initial segments) If every element of $\mathcal{S} \subseteq \mathscr{P}(C)$ is an initial segment of $C$, then the union $\bigcup \mathcal{S}$ and the intersection $\bigcap \mathcal{S}$, taken with $\mathcal{S}$ regarded as a family of subsets of $C$, are initial segments of $C$. If $\mathcal{S} = \emptyset$, they are $\emptyset$ and $C$ respectively.
6. (Two initial segments of a chain) If $C$ is a chain and $S$, $T$ are initial segments of $C$, then $S \subseteq T$ or $T \subseteq S$.
7. (Elements outside an initial segment) If $C$ is a chain, $S$ is an initial segment of $C$, $d \in C$, and $d \notin S$, then $d$ is a strict upper bound of $S$. Hence if $S$ is a proper initial segment of $C$, some element of $C$ is a strict upper bound of $S$.
8. (Initial segments of the form $C_{\prec a}$) If $C$ is a chain, $S$ is an initial segment of $C$, and $a \in C$, then $S = C_{\prec a}$ exactly when $a$ is the least element of $C - S$.
9. (Comparing lower segments) If $C$ is a chain and $a, b \in C$, then:
   - (i) $a \preceq b$ exactly when $C_{\prec a} \subseteq C_{\prec b}$;
   - (ii) $a = b$ exactly when $C_{\prec a} = C_{\prec b}$;
   - (iii) $a \prec b$ exactly when $C_{\prec a} \subseteq C_{\prec b}$ and $C_{\prec a} \ne C_{\prec b}$.
10. (Adjoining a strict upper bound to a chain) Let $C$ be a chain and let $s \in P$ be a strict upper bound of $C$.
    - (i) $s \notin C$, $C \cup \{s\}$ is a chain, $s$ is the greatest element of $C \cup \{s\}$, and $(C \cup \{s\})_{\prec s} = C$. Hence $C$ is a proper initial segment of $C \cup \{s\}$.
    - (ii) An initial segment of $C \cup \{s\}$ is either $C \cup \{s\}$ itself or an initial segment of $C$, and every initial segment of $C$ is an initial segment of $C \cup \{s\}$.
11. (Unions of sets that are initial segments of one another) Let $\mathcal{K} \subseteq \mathscr{P}(P)$, and suppose that for all $K, L \in \mathcal{K}$, $K$ is an initial segment of $L$ or $L$ is an initial segment of $K$. Then every element of $\mathcal{K}$ is an initial segment of $\bigcup \mathcal{K}$. If every element of $\mathcal{K}$ is a chain, then $\bigcup \mathcal{K}$ is a chain.
:::

## 직관

사슬은 부분순서집합 안에서 한 줄로 늘어선 부분입니다. 부분순서 전체에는 비교할 수 없는 원소가 있어도, 사슬 안에서는 어느 두 원소나 앞뒤가 정해집니다((1)의 (ii)).

시작 마디는 "아래로 닫힌" 부분집합입니다. 줄을 선 사람들에서 앞쪽 몇 사람을 잘라 낸 무리처럼, 무리에 든 사람보다 앞에 선 사람은 모두 무리에 듭니다. 비유에서 "앞에 선 사람"이 정의의 "$x \preceq y$인 $x \in C$"에, "무리에 든다"가 "$x \in S$"에 해당합니다. 이 비유는 $C$가 사슬일 때 잘 맞습니다. $C$가 사슬이 아니면 시작 마디 둘이 서로 포함하지 않을 수 있습니다(반례 '사슬이 아닌 집합의 두 시작 마디').

사슬에서는 시작 마디 밖의 원소가 마디의 모든 원소보다 뒤에 있습니다((7)). 그래서 사슬의 시작 마디들은 포함 관계로 한 줄로 늘어서고((6)), 마디 바로 뒤에 첫 원소 $a$가 있으면 그 마디는 "$a$보다 앞의 것 전체" $C_{\prec a}$입니다((8)). 실수에서처럼 마디 바로 뒤의 첫 원소가 없을 수도 있습니다(반례 '$C_{\prec a}$ 꼴이 아닌 진부분 시작 마디').

## 증명

:::idea
모든 진술은 정의를 펼쳐 추이성과 [[partial-order|부분순서와 전순서]]의 (1)을 쓰는 것으로 나옵니다. 사슬이라는 가정은 "두 원소가 비교 가능하다"로 한 번씩 쓰이고, 쓰이는 곳은 (2), (6)–(10)과 (11)의 사슬 쪽입니다.
:::

:::hint
(6)에서 $S \subseteq T$가 아니라고 하고 $s \in S$, $s \notin T$를 잡아 보세요. $T$의 원소 $t$와 $s$를 비교하면 어느 쪽이 될 수 있나요?
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "집합족 (n)"은 [[family-of-sets|집합족의 합집합과 교집합]]의 번호이다.

**1의 증명.** (i) $\emptyset$에는 원소가 없으므로 조건이 저절로 성립한다. $\{a\}$의 두 원소는 둘 다 $a$이고 반사성에 의해 $a \preceq a$이다. 사슬 $C$의 부분집합의 두 원소는 $C$의 두 원소이므로 비교 가능하다.

(ii) 순서 (4)에 의해 제한한 순서 $\preceq_C$는 $C$ 위의 부분순서이고 $x, y \in C$에서 $x \preceq_C y$인 것은 정확히 $x \preceq y$일 때이다. 따라서 $C$의 두 원소가 $\preceq_C$로 비교 가능한 것은 정확히 $\preceq$로 비교 가능할 때이고, $\preceq_C$가 전순서인 것은 $C$가 사슬인 것과 같다. 둘째 문장은 전순서의 정의에서 바로 나온다.

(iii) 순서 (5)에 의해 두 원소가 $\succeq$로 비교 가능한 것은 정확히 $\preceq$로 비교 가능할 때이다.

(iv) 순서 (4)에 의해 $Q$의 두 원소가 $\preceq_Q$로 비교 가능한 것은 정확히 $\preceq$로 비교 가능할 때이다.

**2의 증명.** $\mathcal{K}$는 $P$의 집합족이므로 $\bigcup \mathcal{K} \subseteq P$이다. $x, y \in \bigcup \mathcal{K}$라 하자. 집합족의 합집합의 정의에 의해 $x \in K$, $y \in L$인 $K, L \in \mathcal{K}$가 있다. $\mathcal{K}$가 $\subseteq$에 대한 사슬이므로 $K \subseteq L$이거나 $L \subseteq K$이다. 앞의 경우 $x, y \in L$이고 뒤의 경우 $x, y \in K$이며, $K$와 $L$은 사슬이므로 어느 경우에도 $x$와 $y$는 비교 가능하다. $\bigcup \emptyset = \emptyset$은 [[family-of-sets|집합족]]의 빈 집합족 문단이다.

**3의 증명.** $\emptyset$에는 $y$가 없으므로 조건이 저절로 성립한다. $C$에 대해서는 $x \in C$이면 $x \in C$이다. $a \in P$라 하자. $C_{\prec a} \subseteq C$이다. $x \in C$, $y \in C_{\prec a}$이고 $x \preceq y$이면 $y \prec a$이므로 순서 (1)의 (iv)에 의해 $x \prec a$이고, 따라서 $x \in C_{\prec a}$이다. $C_{\preceq a}$도 같은 방법으로, $x \preceq y$이고 $y \preceq a$이면 추이성에 의해 $x \preceq a$이다. $a \in C$이면 순서 (1)의 (ii)에 의해 $a \prec a$가 아니므로 $a \notin C_{\prec a}$이고, 반사성에 의해 $a \in C_{\preceq a}$이다. $a \in C$이고 $a \notin C_{\prec a}$이므로 $C_{\prec a} \ne C$이다. 마지막 문장: $(C_{\prec b})_{\prec a}$는 $x \in C$이고 $x \prec b$이며 $x \prec a$인 $x$ 전체이다. $x \prec a$이고 $a \preceq b$이면 순서 (1)의 (iv)에 의해 $x \prec b$이므로, 이 조건은 "$x \in C$이고 $x \prec a$"와 같다.

**4의 증명.** (i) $T \subseteq S \subseteq C$이다. $x \in C$, $y \in T$이고 $x \preceq y$라 하자. $y \in S$이고 $S$가 $C$의 시작 마디이므로 $x \in S$이다. 이제 $x \in S$, $y \in T$이고 $T$가 $S$의 시작 마디이므로 $x \in T$이다.

(ii) $x \in T$, $y \in S$이고 $x \preceq y$라 하자. $T \subseteq C$이므로 $x \in C$이고, $S$가 $C$의 시작 마디이므로 $x \in S$이다.

**5의 증명.** $\mathcal{S}$는 $C$의 집합족이므로 $\bigcup \mathcal{S}$와 $\bigcap \mathcal{S}$는 $C$의 부분집합이다. $x \in C$, $y \in \bigcup \mathcal{S}$이고 $x \preceq y$라 하자. $y \in S$인 $S \in \mathcal{S}$가 있고, $S$가 $C$의 시작 마디이므로 $x \in S$이며, 집합족 (1)에 의해 $x \in \bigcup \mathcal{S}$이다. $x \in C$, $y \in \bigcap \mathcal{S}$이고 $x \preceq y$라 하자. 모든 $S \in \mathcal{S}$에서 $y \in S$이므로 $x \in S$이고, $x \in C$이므로 $x \in \bigcap \mathcal{S}$이다. $\mathcal{S} = \emptyset$일 때의 값은 [[family-of-sets|집합족]]의 빈 집합족 문단의 $\bigcup \emptyset = \emptyset$, $\bigcap \emptyset = C$이다.

**6의 증명.** $S \subseteq T$가 아니라고 하자. 그러면 $s \in S$이고 $s \notin T$인 $s$가 있다. $t \in T$라 하자. $s, t \in C$이고 $C$가 사슬이므로 $s \preceq t$이거나 $t \preceq s$이다. $s \preceq t$이면 $T$가 시작 마디이므로 $s \in T$가 되어 $s$의 선택에 어긋난다. 따라서 $t \preceq s$이고, $S$가 시작 마디이므로 $t \in S$이다. 곧 $T \subseteq S$이다.

**7의 증명.** $x \in S$라 하자. $x, d \in C$이고 $C$가 사슬이므로 $d \preceq x$이거나 $x \preceq d$이다. $d \preceq x$이면 $S$가 시작 마디이므로 $d \in S$가 되어 가정에 어긋난다. 따라서 $x \preceq d$이다. $x = d$이면 $d \in S$가 되므로 $x \ne d$이고, $x \prec d$이다. 곧 $d$는 $S$의 엄격한 상계이다. $S$가 진부분 시작 마디이면 $S \subseteq C$이고 $S \ne C$이므로 $d \in C$이고 $d \notin S$인 $d$가 있고, 방금 보인 것에 의해 $d$는 $S$의 엄격한 상계이다.

**8의 증명.** $S = C_{\prec a}$라 하자. (3)에 의해 $a \notin C_{\prec a} = S$이고 $a \in C$이므로 $a \in C - S$이다. $x \in C - S$라 하자. $x \notin C_{\prec a}$이므로 $x \prec a$가 아니다. $x, a \in C$이므로 $x \preceq a$이거나 $a \preceq x$이다. $x \preceq a$이면 $x \prec a$가 아니므로 순서 (1)의 (i)에 의해 $x = a$이고, 반사성에 의해 $a \preceq x$이다. 어느 경우에도 $a \preceq x$이므로 $a$는 $C - S$의 하계이고, $a \in C - S$이므로 최소 원소이다.

거꾸로 $a$가 $C - S$의 최소 원소라 하자. $x \in S$이면 (7)에 의해 $a$는 $S$의 엄격한 상계이므로($a \in C$, $a \notin S$) $x \prec a$이다. 따라서 $S \subseteq C_{\prec a}$이다. $x \in C_{\prec a}$이고 $x \notin S$라고 하면 $x \in C - S$이므로 $a \preceq x$인데, 이는 $x \prec a$와 함께 순서 (1)의 (iii)에 어긋난다. 따라서 $C_{\prec a} \subseteq S$이고 $S = C_{\prec a}$이다.

**9의 증명.** (i) $a \preceq b$이고 $x \in C_{\prec a}$이면 $x \prec a$이고 $a \preceq b$이므로 순서 (1)의 (iv)에 의해 $x \prec b$, 곧 $x \in C_{\prec b}$이다. 거꾸로 $C_{\prec a} \subseteq C_{\prec b}$이고 $a \preceq b$가 아니라고 하자. $C$가 사슬이므로 $b \preceq a$이고, $a \ne b$이므로($a = b$이면 반사성으로 $a \preceq b$이다) $b \prec a$이다. 그러면 $b \in C_{\prec a} \subseteq C_{\prec b}$이므로 $b \prec b$인데, 이는 순서 (1)의 (ii)에 어긋난다. 따라서 $a \preceq b$이다.

(ii) $a = b$이면 두 집합은 같다. 거꾸로 $C_{\prec a} = C_{\prec b}$이면 (i)을 두 방향으로 써서 $a \preceq b$이고 $b \preceq a$이므로 반대칭성에 의해 $a = b$이다.

(iii) $a \prec b$는 "$a \preceq b$이고 $a \ne b$"이므로 (i)과 (ii)에 의해 "$C_{\prec a} \subseteq C_{\prec b}$이고 $C_{\prec a} \ne C_{\prec b}$"와 같다.

**10의 증명.** (i) 유계 (5)의 (iii)에 의해 $s \notin C$이다. $C \cup \{s\} \subseteq P$의 두 원소 $x$, $y$를 보자. 둘 다 $C$의 원소이면 $C$가 사슬이므로 비교 가능하다. 둘 다 $s$이면 반사성에 의해 비교 가능하다. 하나가 $s$이고 다른 하나가 $c \in C$이면 $c \prec s$이므로 $c \preceq s$이다. 따라서 $C \cup \{s\}$는 사슬이다. 모든 $c \in C$에서 $c \preceq s$이고 $s \preceq s$이므로 $s$는 $C \cup \{s\}$의 상계이고, $s \in C \cup \{s\}$이므로 최대 원소이다. $(C \cup \{s\})_{\prec s}$는 $C \cup \{s\}$의 원소 가운데 $s$보다 엄격하게 작은 것 전체인데, $C$의 원소는 모두 그렇고 $s$는 순서 (1)의 (ii)에 의해 그렇지 않으므로 이 집합은 $C$이다. 마지막 문장은 $s \in C \cup \{s\}$에 (3)을 쓴 것이다.

(ii) $S$가 $C \cup \{s\}$의 시작 마디라 하자. $s \in S$이면, $C \cup \{s\}$의 모든 원소 $x$에서 $x \preceq s$이므로 $x \in S$이고, 따라서 $S = C \cup \{s\}$이다. $s \notin S$이면 $S \subseteq C$이고, $S \subseteq C \subseteq C \cup \{s\}$이므로 (4)의 (ii)에 의해 $S$는 $C$의 시작 마디이다. 거꾸로 $T$가 $C$의 시작 마디이면, (i)에 의해 $C$가 $C \cup \{s\}$의 시작 마디이므로 (4)의 (i)에 의해 $T$는 $C \cup \{s\}$의 시작 마디이다.

**11의 증명.** $U = \bigcup \mathcal{K}$라 하자. $\mathcal{K}$는 $P$의 집합족이므로 $U \subseteq P$이다. $K \in \mathcal{K}$라 하자. 집합족 (1)에 의해 $K \subseteq U$이다. $x \in U$, $y \in K$이고 $x \preceq y$라 하자. $x \in L$인 $L \in \mathcal{K}$가 있다. $L$이 $K$의 시작 마디이면 $L \subseteq K$이므로 $x \in K$이다. $K$가 $L$의 시작 마디이면 $x \in L$, $y \in K$, $x \preceq y$이므로 $x \in K$이다. 따라서 $K$는 $U$의 시작 마디이다.

$\mathcal{K}$의 원소가 모두 사슬이라 하자. $K, L \in \mathcal{K}$이면 한쪽이 다른 쪽의 시작 마디이고 시작 마디는 부분집합이므로 $K \subseteq L$이거나 $L \subseteq K$이다. 곧 $\mathcal{K}$는 $(\mathscr{P}(P), \subseteq)$의 사슬이고, (2)에 의해 $U$는 사슬이다.
:::

## 예시와 반례

:::example[멱집합 안의 사슬과 그 시작 마디]
$(\mathscr{P}(\{1, 2, 3\}), \subseteq)$에서 $\mathcal{C} = \{\emptyset, \{2\}, \{2, 3\}, \{1, 2, 3\}\}$을 봅시다. $\emptyset \subseteq \{2\} \subseteq \{2, 3\} \subseteq \{1, 2, 3\}$이므로 추이성에 의해 어느 두 원소도 비교 가능하고, $\mathcal{C}$는 사슬입니다. 반면 $\{1\}$과 $\{2\}$는 비교할 수 없으므로 $\mathscr{P}(\{1, 2, 3\})$ 전체는 사슬이 아닙니다.

$\mathcal{C}$의 시작 마디는 다음 다섯 개입니다.
$$
\begin{aligned}
&\emptyset, \quad \{\emptyset\}, \quad \{\emptyset, \{2\}\}, \\
&\{\emptyset, \{2\}, \{2, 3\}\}, \quad \mathcal{C}.
\end{aligned}
$$
시작 마디가 원소 하나를 품으면 그 아래의 원소를 모두 품어야 하기 때문입니다. 예를 들어 $\{2, 3\}$을 품는 시작 마디는 $\emptyset$과 $\{2\}$도 품습니다. 다섯 개는 (6)대로 포함 관계로 한 줄로 늘어섭니다. $\mathcal{C}_{\prec \{2, 3\}} = \{\emptyset, \{2\}\}$이고, (8)대로 $\{2, 3\}$은 $\mathcal{C} - \{\emptyset, \{2\}\} = \{\{2, 3\}, \{1, 2, 3\}\}$의 최소 원소입니다.
:::

:::counterexample[$C_{\prec a}$ 꼴이 아닌 진부분 시작 마디]
$(\mathbb{R}, \le)$([[partial-order|부분순서와 전순서]]의 (6)의 (ii))에서 $S = \{x \in \mathbb{R} : x \le 0\}$은 $\mathbb{R}$의 시작 마디입니다. $y \le 0$이고 $x \le y$이면 [[order-properties-of-reals]]의 (1)의 (v)에 의해 $x \le 0$이기 때문입니다. $1 \notin S$이므로 진부분 시작 마디입니다.

그러나 $S = \mathbb{R}_{\prec a} = \{x \in \mathbb{R} : x < a\}$인 실수 $a$는 없습니다. (8)에 의해 그런 $a$는 $\mathbb{R} - S$, 곧 양수 전체의 최소 원소여야 하는데, 양수 $a$마다 같은 항목의 (8)에 의해 $0 < a/2 < a$이므로 양수 전체에는 최소 원소가 없습니다. (3)의 $C_{\prec a}$ 꼴은 진부분 시작 마디의 일부일 뿐입니다.
:::

:::counterexample[사슬이 아닌 집합의 두 시작 마디]
$(\mathscr{P}(\{1, 2\}), \subseteq)$에서 $C = \{\{1\}, \{2\}\}$는 두 원소를 비교할 수 없으므로 사슬이 아닙니다. $C$의 서로 다른 두 원소 사이에 $\subseteq$가 없으므로 $C$의 모든 부분집합이 $C$의 시작 마디이고, 특히 $S = \{\{1\}\}$과 $T = \{\{2\}\}$가 그렇습니다. $S$와 $T$는 어느 쪽도 다른 쪽에 포함되지 않으므로 (6)의 결론이 깨집니다. 또 $\{2\} \in C - S$이지만 $\{1\} \subseteq \{2\}$가 아니므로 $\{2\}$는 $S$의 엄격한 상계가 아니고, (7)의 결론도 깨집니다. 두 진술에서 사슬이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[원소가 하나인 사슬 $\{a\}$의 시작 마디는 무엇인가?]
$\emptyset$과 $\{a\}$ 둘입니다. $\{a\}$의 부분집합은 이 둘뿐이고 (3)에 의해 둘 다 시작 마디입니다. 진부분 시작 마디는 $\emptyset$이고, 이것은 $\{a\}_{\prec a}$입니다.
:::

:::check[$\{1, 3\}$은 $(\mathbb{N}, \le)$의 시작 마디인가?]
아닙니다. $2 \in \mathbb{N}$이고 $3 \in \{1, 3\}$이며 $2 \le 3$이지만 $2 \notin \{1, 3\}$입니다. 반면 $\{n \in \mathbb{N} : n \le 3\}$은 (3)의 $C_{\preceq a}$ 꼴(순서는 $\le$, $C = \mathbb{N}$, $a = 3$)이므로 시작 마디입니다.
:::
