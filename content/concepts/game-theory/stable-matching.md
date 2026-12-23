---
title: 매칭 시장과 안정 매칭
title_en: Matching Markets and Stable Matchings
aliases: [안정 매칭, 매칭 시장, 막는 쌍, 안정 결혼 문제, 지원자와 자리, stable matching, matching market, blocking pair, stable marriage problem]
kind: definition
field: game-theory
msc: ["91B68", "05C70"]
level: undergrad
summary: 두 유한집합의 원소를 하나씩 짝짓되 저마다 받아들이는 상대에게 순위를 매겨 둔 자료를 매칭 시장이라 한다. 지금의 짝보다 서로를 더 좋아하는 쌍을 막는 쌍이라 하고, 막는 쌍이 없는 매칭을 안정 매칭이라 한다. 그래프의 매칭과 같은 자료라는 것, 두 매칭을 사람마다 견주는 방법, 안정 매칭이 극대 매칭이라는 것을 증명한다.
requires: [partial-order, well-ordered-set, finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, injective-surjective-bijective, graph, bipartite-graph, matching-and-hall-theorem, well-ordering-principle]
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 15 - Matching games, Content/Chapter_15_Matching_games.md:26–80"
    checked: original
    note: "출처의 정의는 두 집합의 크기가 같고 모두가 상대편 전체에 순위를 매긴 경우이고, 매칭을 두 집합 사이의 전단사로 정한다. 이 항목은 받아들이지 않는 상대와 짝이 없는 사람을 허락하며, 출처의 경우가 (8)의 둘째 문장이다. 막는 쌍과 안정 매칭의 정의는 그 경우에 출처의 것과 같다. 출처는 세 명씩의 예에서 막는 쌍이 있는 매칭과 안정 매칭 두 개를 그림으로 보인다. 예시 '안정 매칭이 둘인 시장' 은 두 명씩의 시장으로 같은 현상을 보인다."
  - ref: afp-games-and-social-choice
    loc: "thys/Stable_Matching/Sotomayor.thy:26–113; thys/Gale_Shapley/Gale_Shapley1.thy:162–163"
    checked: original
    note: "Sotomayor.thy 의 match, m_strictly_prefers, blocks, stable 이 이 항목의 매칭, '매칭보다 좋아한다', 막는 쌍, 안정 매칭에 대응한다. 출처는 저마다 받아들이는 상대에게만 순위를 매기게 하고 매칭을 쌍의 집합으로 다루며, 순위에 동점을 허락한다. 이 항목은 동점이 없는 엄격한 전순서만 다룬다. 출처에서는 한쪽만 받아들이는 쌍도 있을 수 있고 매칭의 정의가 그런 쌍을 뺀다. 이 항목은 서로 받아들이는 쌍의 집합 E 를 처음부터 자료로 둔다."
  - ref: gangam-stable-matching-lattices
    loc: "2.1 The stable matching problem and the lattice of stable matchings, PDF 쪽 p.6"
    checked: original
    note: "크기가 같은 두 집합과 상대편 전체에 대한 순위로 정의한다. 막는 쌍을 매칭에 들지 않는 쌍 가운데서 정한다. (5)의 (i)이 이 항목의 정의와 그 정의가 같다는 것을 보인다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Stable Matching Theorem, source/s_kitchensink_stable-match.ptx:3–17"
    checked: original
    note: "집을 사려는 사람과 팔려는 사람을 같은 수로 두고 저마다 상대편 전체에 순위를 매기게 한 뒤, 이 항목의 막는 쌍에 해당하는 두 쌍이 없는 일대일 매칭을 'stable' 이라 한다. 짝이 없는 경우는 나오지 않는다."
  - ref: knight-game-theory-class-site
    loc: "Matching Games: worked solutions, Question 2 (a), Question 3 (a), src/solutions/matching-games.md:74–96, 161–172"
    checked: original
    note: "Question 2 (a)의 정의는 크기가 같고 모두가 상대편 전체에 순위를 매긴 경우이다. Question 3 (a)는 한 병원이 여러 사람을 받는 경우로 넓히며, 짝이 없는 지원자와 빈자리가 있는 병원은 상대를 지금보다 좋아하는 것으로 친다. 짝이 없는 사람에 대한 이 항목의 약속과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이고, 엄격한 전순서는 [[partial-order|부분순서와 전순서]]의 것이다.

**매칭 시장.** 다음 자료를 **매칭 시장**(matching market)이라 한다.

- $P \cap Q = \emptyset$인 유한집합 $P$와 $Q$. $P$의 원소를 **지원자**, $Q$의 원소를 **자리**라 한다. $P$나 $Q$는 공집합이어도 된다.
- 집합 $E \subseteq P \times Q$. $(p, q) \in E$일 때 $p$와 $q$가 **서로 받아들인다**(mutually acceptable)고 한다.
- $x \in P \cup Q$마다 집합 $E_x$ 위의 엄격한 전순서 $\succ_x$. 여기서 $p \in P$에 대하여 $E_p = \{q \in Q : (p, q) \in E\}$이고, $q \in Q$에 대하여 $E_q = \{p \in P : (p, q) \in E\}$이다. $E_x$는 공집합이어도 된다.

$y, z \in E_x$일 때 $y \succ_x z$를 "$x$가 $y$를 $z$보다 좋아한다"고 읽고, $y \succeq_x z$는 "$y \succ_x z$이거나 $y = z$"를 뜻한다. $\succ_x$를 $x$의 **선호**(preference)라 하고, $E_x$의 원소를 $\succ_x$에 따라 좋은 것부터 적은 것을 $x$의 목록이라 한다. 아래에서 매칭 시장 하나를 이 기호로 쓴다.

**$E$의 매칭.** $M \subseteq E$가 **$E$의 매칭**인 것은 정확히 $M$의 서로 다른 두 원소 $(p, q)$, $(p', q')$에서 늘 $p \ne p'$이고 $q \ne q'$일 때이다. $M$이 $E$의 매칭이라 하자. $(p, q) \in M$이면 $p$와 $q$가 $M$에서 **짝이 있다**고 하고 $M(p) = q$, $M(q) = p$로 쓴다. $M$에서 짝이 없는 $x \in P \cup Q$에는 $M(x)$를 정하지 않는다. $M$에서 짝이 있는 지원자 전체의 집합을 $P^M$, 짝이 있는 자리 전체의 집합을 $Q^M$으로 쓴다.

**안정 매칭.** $M$이 $E$의 매칭이라 하자.

- $x \in P \cup Q$이고 $y \in E_x$일 때, $x$가 $y$를 **$M$보다 좋아한다**는 것은 정확히 $M(x)$가 없거나 $y \succ_x M(x)$일 때이다.
- $(p, q) \in E$가 $M$을 **막는다**(blocks)는 것은 정확히 $p$가 $q$를 $M$보다 좋아하고 $q$가 $p$를 $M$보다 좋아할 때이다. 이때 $(p, q)$를 $M$의 **막는 쌍**(blocking pair)이라 한다.
- $M$이 **안정 매칭**(stable matching)인 것은 정확히 $M$의 막는 쌍이 없을 때이다.

**두 매칭의 비교.** $M$과 $M'$이 $E$의 매칭이고 $x \in P \cup Q$일 때, $x$가 **$M'$을 $M$보다 좋아한다**는 것은 정확히 $M'(x)$가 있고 $x$가 $M'(x)$를 $M$보다 좋아할 때이다.

다음이 성립한다. $M$, $M'$, $M''$은 $E$의 매칭이고 $x \in P \cup Q$이다.

1. (유한성과 개수)
   - (i) $E$, $E_x$, $M$, $P^M$, $Q^M$은 유한집합이다. $p$에 $M(p)$를 대응시키는 함수 $P^M \to Q^M$은 전단사이고, $|M| = |P^M| = |Q^M|$이다.
   - (ii) $A \subseteq P$이고 $f : A \to Q$가 단사이며 모든 $p \in A$에서 $(p, f(p)) \in E$이면, $L = \{(p, f(p)) : p \in A\}$는 $E$의 매칭이고 $P^L = A$이며 모든 $p \in A$에서 $L(p) = f(p)$이다.
   - (iii) $E_x = \emptyset$이면 $x$는 $E$의 어느 매칭에서도 짝이 없다. $\emptyset$은 $E$의 매칭이고, $\emptyset$이 안정 매칭인 것은 정확히 $E = \emptyset$일 때이다. 특히 $P = \emptyset$이거나 $Q = \emptyset$이면 $\emptyset$이 $E$의 하나뿐인 매칭이고 안정 매칭이다.
2. (가장 좋은 원소) $T$가 $E_x$의 공집합이 아닌 부분집합이면, 모든 $z \in T$에서 $y \succeq_x z$인 $y \in T$가 정확히 하나 있다. 이 $y$를 $T$에서 $x$에게 **가장 좋은 원소**라 한다.
3. (그래프의 매칭) $P \cup Q \ne \emptyset$이라 하자. $G = (P \cup Q, \{\{p, q\} : (p, q) \in E\})$는 [[graph|그래프]]이고 $(P, Q)$는 $G$의 [[bipartite-graph|이분할]]이다. $L \subseteq E$에 $\{\{p, q\} : (p, q) \in L\}$을 대응시키는 것은 $E$의 매칭 전체에서 $G$의 [[matching-and-hall-theorem|매칭]] 전체로의 전단사이다.
4. (두 쪽을 바꾸기) $P$와 $Q$를 바꾸고 $E$를 $E^{\ast} = \{(q, p) : (p, q) \in E\}$로 바꾼 것은, 같은 선호 $\succ_x$와 함께 매칭 시장이다. 이것을 **두 쪽을 바꾼 시장**이라 한다. $L \subseteq E$에 대하여 $L^{\ast} = \{(q, p) : (p, q) \in L\}$로 두면, $L$이 $E$의 매칭인 것은 정확히 $L^{\ast}$이 $E^{\ast}$의 매칭일 때이고, 이때 $L$에서의 $x$의 짝과 $L^{\ast}$에서의 $x$의 짝은 같다(한쪽에 없으면 다른 쪽에도 없다). $(p, q)$가 $L$을 막는 것은 정확히 $(q, p)$가 $L^{\ast}$을 막을 때이고, $L$이 안정 매칭인 것은 정확히 $L^{\ast}$이 안정 매칭일 때이다.
5. (막지 않는 쌍)
   - (i) $M$의 막는 쌍은 $M$의 원소가 아니다.
   - (ii) $(p, q) \in E$이고 $(p, q) \notin M$이라 하자. $(p, q)$가 $M$을 막지 않는 것은 정확히 다음 둘 가운데 적어도 하나가 성립할 때이다. (가) $M(p)$가 있고 $M(p) \succ_p q$이다. (나) $M(q)$가 있고 $M(q) \succ_q p$이다.
6. (두 매칭의 비교)
   - (i) 다음 셋 가운데 정확히 하나가 성립한다. (가) $x$가 $M'$을 $M$보다 좋아한다. (나) $x$가 $M$을 $M'$보다 좋아한다. (다) $M(x)$와 $M'(x)$가 둘 다 없거나, 둘 다 있고 같다.
   - (ii) 모든 $p \in P$에서 (i)의 (다)가 성립하면 $M = M'$이다.
   - (iii) $x$가 $M'$을 $M$보다 좋아하고 $M''$을 $M'$보다 좋아하면, $M''$을 $M$보다 좋아한다.
   - (iv) $x$가 $M'$을 $M$보다 좋아하지 않고 $M''$을 $M'$보다 좋아하지 않으면, $M''$을 $M$보다 좋아하지 않는다.
7. (극대 매칭) $M$이 안정 매칭이고 $M \subseteq M'$이면 $M' = M$이다.
8. (모두가 서로 받아들일 때) $E = P \times Q$이고 $|P| \le |Q|$이며 $M$이 안정 매칭이면, $P^M = P$이고 $|M| = |P|$이다. 특히 $|P| = |Q|$이면 $p$에 $M(p)$를 대응시키는 함수 $P \to Q$는 전단사이다.
:::

:::english
Finite sets and the number of elements $|A|$ are those of the entries on finite sets and on the number of elements, and strict total orders are those of the entry on partial and total orders.

**Matching markets.** The following data are called a **matching market**.

- Finite sets $P$ and $Q$ with $P \cap Q = \emptyset$. Elements of $P$ are called **applicants** and elements of $Q$ are called **positions**. Either set may be empty.
- A set $E \subseteq P \times Q$. When $(p, q) \in E$, we say that $p$ and $q$ are **mutually acceptable**.
- For each $x \in P \cup Q$, a strict total order $\succ_x$ on the set $E_x$. Here $E_p = \{q \in Q : (p, q) \in E\}$ for $p \in P$, and $E_q = \{p \in P : (p, q) \in E\}$ for $q \in Q$. The set $E_x$ may be empty.

For $y, z \in E_x$ we read $y \succ_x z$ as "$x$ prefers $y$ to $z$", and $y \succeq_x z$ means "$y \succ_x z$ or $y = z$". We call $\succ_x$ the **preference** of $x$, and the elements of $E_x$ written in the order $\succ_x$ from the best one on are called the list of $x$. Below, one matching market is given in this notation.

**Matchings of $E$.** A set $M \subseteq E$ is a **matching of $E$** exactly when any two different elements $(p, q)$, $(p', q')$ of $M$ satisfy $p \ne p'$ and $q \ne q'$. Let $M$ be a matching of $E$. If $(p, q) \in M$, we say that $p$ and $q$ are **matched** in $M$ and write $M(p) = q$, $M(q) = p$. For $x \in P \cup Q$ that is not matched in $M$, we do not define $M(x)$. The set of all applicants matched in $M$ is written $P^M$, and the set of all positions matched in $M$ is written $Q^M$.

**Stable matchings.** Let $M$ be a matching of $E$.

- For $x \in P \cup Q$ and $y \in E_x$, we say that $x$ **prefers $y$ to $M$** exactly when $M(x)$ does not exist or $y \succ_x M(x)$.
- A pair $(p, q) \in E$ **blocks** $M$ exactly when $p$ prefers $q$ to $M$ and $q$ prefers $p$ to $M$. Then $(p, q)$ is called a **blocking pair** of $M$.
- $M$ is a **stable matching** exactly when $M$ has no blocking pair.

**Comparing two matchings.** For matchings $M$ and $M'$ of $E$ and $x \in P \cup Q$, we say that $x$ **prefers $M'$ to $M$** exactly when $M'(x)$ exists and $x$ prefers $M'(x)$ to $M$.

The following hold. Here $M$, $M'$, $M''$ are matchings of $E$ and $x \in P \cup Q$.

1. (Finiteness and cardinality)
   - (i) $E$, $E_x$, $M$, $P^M$, $Q^M$ are finite sets. The function $P^M \to Q^M$ sending $p$ to $M(p)$ is a bijection, and $|M| = |P^M| = |Q^M|$.
   - (ii) If $A \subseteq P$, $f : A \to Q$ is injective, and $(p, f(p)) \in E$ for every $p \in A$, then $L = \{(p, f(p)) : p \in A\}$ is a matching of $E$ with $P^L = A$ and $L(p) = f(p)$ for every $p \in A$.
   - (iii) If $E_x = \emptyset$, then $x$ is not matched in any matching of $E$. The set $\emptyset$ is a matching of $E$, and $\emptyset$ is a stable matching exactly when $E = \emptyset$. In particular, if $P = \emptyset$ or $Q = \emptyset$, then $\emptyset$ is the only matching of $E$ and it is a stable matching.
2. (Best elements) If $T$ is a nonempty subset of $E_x$, there is exactly one $y \in T$ with $y \succeq_x z$ for every $z \in T$. This $y$ is called the **best element** of $T$ for $x$.
3. (Matchings of graphs) Let $P \cup Q \ne \emptyset$. Then $G = (P \cup Q, \{\{p, q\} : (p, q) \in E\})$ is a graph and $(P, Q)$ is a bipartition of $G$. Sending $L \subseteq E$ to $\{\{p, q\} : (p, q) \in L\}$ is a bijection from the set of all matchings of $E$ to the set of all matchings of $G$.
4. (Exchanging the two sides) Exchanging $P$ and $Q$ and replacing $E$ by $E^{\ast} = \{(q, p) : (p, q) \in E\}$ gives, with the same preferences $\succ_x$, a matching market. It is called the **market with the two sides exchanged**. For $L \subseteq E$ put $L^{\ast} = \{(q, p) : (p, q) \in L\}$. Then $L$ is a matching of $E$ exactly when $L^{\ast}$ is a matching of $E^{\ast}$, and in that case the partner of $x$ in $L$ and the partner of $x$ in $L^{\ast}$ are the same (if one does not exist, neither does the other). The pair $(p, q)$ blocks $L$ exactly when $(q, p)$ blocks $L^{\ast}$, and $L$ is a stable matching exactly when $L^{\ast}$ is a stable matching.
5. (Pairs that do not block)
   - (i) A blocking pair of $M$ is not an element of $M$.
   - (ii) Let $(p, q) \in E$ and $(p, q) \notin M$. Then $(p, q)$ does not block $M$ exactly when at least one of the following holds. (a) $M(p)$ exists and $M(p) \succ_p q$. (b) $M(q)$ exists and $M(q) \succ_q p$.
6. (Comparing two matchings)
   - (i) Exactly one of the following three holds. (a) $x$ prefers $M'$ to $M$. (b) $x$ prefers $M$ to $M'$. (c) Neither $M(x)$ nor $M'(x)$ exists, or both exist and are equal.
   - (ii) If (c) of (i) holds for every $p \in P$, then $M = M'$.
   - (iii) If $x$ prefers $M'$ to $M$ and $M''$ to $M'$, then $x$ prefers $M''$ to $M$.
   - (iv) If $x$ does not prefer $M'$ to $M$ and does not prefer $M''$ to $M'$, then $x$ does not prefer $M''$ to $M$.
7. (Maximal matchings) If $M$ is a stable matching and $M \subseteq M'$, then $M' = M$.
8. (When everyone accepts everyone) If $E = P \times Q$, $|P| \le |Q|$, and $M$ is a stable matching, then $P^M = P$ and $|M| = |P|$. In particular, if $|P| = |Q|$, then the function $P \to Q$ sending $p$ to $M(p)$ is a bijection.
:::

## 직관

두 무리를 하나씩 짝짓는 문제입니다. 지원자마다 가고 싶은 자리의 순위가 있고, 자리마다 받고 싶은 지원자의 순위가 있습니다. 어떤 쌍은 한쪽이라도 받아들이지 않아서 짝이 될 수 없고, 그런 쌍은 처음부터 $E$에서 빼 둡니다. $E_x$에 없는 상대와는 짝이 되지 않으므로, 짝이 없는 것보다 못한 상대는 목록에 없다고 읽을 수 있습니다. 설명에서는 자리까지 합쳐 $P \cup Q$의 원소를 "사람"이라 부르기도 합니다.

$E$의 매칭은 쌍의 집합일 뿐이고, 순위를 보지 않습니다. 그래서 그래프의 매칭과 같은 자료입니다((3)). 순위는 매칭을 견줄 때 들어옵니다. 매칭 $M$에 들지 않은 쌍 $(p, q)$를 하나 봅시다. $p$는 지금의 짝보다 $q$가 낫고 $q$도 지금의 짝보다 $p$가 나으면, 둘은 지금의 짝을 버리고 서로 짝이 될 까닭이 있다고 읽을 수 있습니다. 이런 쌍이 막는 쌍입니다. 둘 가운데 한쪽만 상대를 더 좋아하는 쌍은 막는 쌍이 아닙니다. (5)의 (ii)는 이것을 거꾸로 적은 것으로, 뒤의 증명에서 "막지 않으므로 $q$는 더 좋은 짝을 갖고 있다"는 꼴로 되풀이해 쓰입니다.

짝이 없는 사람이 있을 수 있으므로 $M(x)$가 없는 경우를 늘 따로 보아야 합니다. 약속은 하나입니다. 짝이 없는 사람은 목록에 있는 상대라면 누구든 지금보다 좋아합니다. 이 약속 덕분에 "매칭보다 좋아한다"를 짝이 있을 때와 없을 때 한 가지 말로 쓸 수 있고, (6)에서 보듯이 한 사람이 매칭들을 견주는 일이 동점이 있는 순위처럼 움직입니다. 동점은 두 매칭에서 처지가 똑같을 때, 곧 짝이 같거나 둘 다 짝이 없을 때입니다.

(8)에서는 모든 쌍이 서로 받아들인다는 가정이 짝이 없는 지원자와 짝이 없는 자리를 막는 쌍으로 만듭니다. 그 가정이 없으면 두 쪽의 크기가 같아도 짝이 없는 사람이 남을 수 있습니다.

이 항목의 "안정 매칭"은 한 낱말입니다. 미분방정식의 해나 그 밖의 곳에서 쓰는 "안정"과는 다른 뜻입니다.

## 증명

**(1)의 증명.** (i) [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 $P \times Q$는 유한집합이다. $E$와 $M$은 $P \times Q$의, $P^M$은 $P$의, $Q^M$은 $Q$의, $E_x$는 $P$나 $Q$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 모두 유한집합이다. $M$의 서로 다른 두 원소는 첫째 자리도 둘째 자리도 다르므로, $(p, q)$에 $p$를 대응시키는 함수 $M \to P^M$과 $q$를 대응시키는 함수 $M \to Q^M$은 단사이다. $P^M$과 $Q^M$의 정의에 의해 둘은 전사이기도 하다. $p$에 $M(p)$를 대응시키는 함수는 앞의 것의 역함수와 뒤의 것의 합성이므로 전단사이다. [[number-of-elements-is-unique]]의 2에 의해 세 집합의 원소의 개수가 같다.

(ii) $L$의 두 원소 $(p, f(p))$와 $(p', f(p'))$이 다르면 $p \ne p'$이고, $f$가 단사이므로 $f(p) \ne f(p')$이다. 따라서 $L$은 $E$의 매칭이고, 나머지는 $L$의 정의에서 나온다.

(iii) $(p, q) \in M \subseteq E$이면 $q \in E_p$이고 $p \in E_q$이다. 따라서 $E_x = \emptyset$이면 $x$는 짝이 없다. $\emptyset$에는 서로 다른 두 원소가 없으므로 $\emptyset$은 $E$의 매칭이다. $\emptyset$에서는 누구도 짝이 없으므로 $E$의 모든 원소가 $\emptyset$을 막는다. 따라서 $\emptyset$이 안정 매칭인 것은 정확히 $E = \emptyset$일 때이다. $P$나 $Q$가 공집합이면 $E = \emptyset$이고, $\emptyset$의 부분집합은 $\emptyset$뿐이다.

**(2)의 증명.** [[partial-order|부분순서와 전순서]]의 (2)에 의해, $y \succeq_x z$인 것을 $y$가 $z$보다 앞이거나 같다는 순서로 보면 이것은 $E_x$ 위의 전순서이다. $T$는 (1)의 (i)과 유한집합의 부분집합의 1에 의해 유한집합이므로, [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 이 순서에서의 $T$의 최소 원소 $y$가 있다. 이것은 모든 $z \in T$에서 $y \succeq_x z$라는 말이다. $y'$도 그런 원소이면 $y \succeq_x y'$이고 $y' \succeq_x y$이므로 반대칭성에 의해 $y = y'$이다.

**(3)의 증명.** $V = P \cup Q$라 하자. $V$는 가정에 의해 공집합이 아니고, 유한집합 위의 합의 (5)의 (i)에 의해 유한집합이다. $(p, q) \in E$이면 $P \cap Q = \emptyset$이므로 $p \ne q$이고 $\{p, q\}$는 원소를 $2$개 갖는다. 따라서 $G$는 그래프이다. $\{p, q\} \cap P = \{p\}$이고 $\{p, q\} \cap Q = \{q\}$이므로 $(P, Q)$는 이분할이다.

$(p, q) \in E$에 $\{p, q\}$를 대응시키는 함수 $c$는 $E$에서 $G$의 변 집합으로의 전사이다. $\{p, q\}$에서 $p$는 $P$에 속하는 하나뿐인 원소이고 $q$는 $Q$에 속하는 하나뿐인 원소이므로 $c$는 단사이기도 하다. 그러므로 $L$에 $c(L)$을 대응시키는 것은 $E$의 부분집합 전체에서 $G$의 변들의 집합 전체로의 전단사이다. $E$의 두 원소 $(p, q)$, $(p', q')$에 대하여 $\{p, q\} \cap \{p', q'\} = \emptyset$인 것은, $P \cap Q = \emptyset$이므로 정확히 $p \ne p'$이고 $q \ne q'$일 때이다. 따라서 $L$이 $E$의 매칭인 것은 정확히 $c(L)$이 $G$의 매칭일 때이다.

**(4)의 증명.** $x$마다 $E^{\ast}$에서 정한 $E^{\ast}_x$는 $E_x$와 같은 집합이다. 그러므로 바꾼 것은 매칭 시장이다. 매칭의 조건은 두 자리에 대칭이고, $(p, q) \in L$인 것은 정확히 $(q, p) \in L^{\ast}$일 때이므로 짝도 같다. 막는다는 조건은 $p$에 관한 조건과 $q$에 관한 조건을 함께 적은 것이고, 두 조건은 짝과 선호만으로 적혀 있으므로 바꾼 시장에서도 그대로이다.

**(5)의 증명.** (i) $(p, q) \in M$이면 $M(p) = q$이다. $\succ_p$는 비반사적이므로 $q \succ_p q$가 아니고, $p$는 $q$를 $M$보다 좋아하지 않는다.

(ii) $(p, q)$가 막지 않는 것은 정확히 $p$가 $q$를 $M$보다 좋아하지 않거나 $q$가 $p$를 $M$보다 좋아하지 않을 때이다. 앞의 것은 $M(p)$가 있고 $q \succ_p M(p)$가 아니라는 말이다. $(p, q) \notin M$이므로 $M(p) \ne q$이고, $\succ_p$가 엄격한 전순서이므로 이것은 $M(p)$가 있고 $M(p) \succ_p q$라는 말과 같다. 뒤의 것도 같은 방법으로 (나)와 같다.

**(6)의 증명.** (i) $M(x)$와 $M'(x)$가 둘 다 없으면 (다)만 성립한다. $M'(x)$만 있으면 (가)만, $M(x)$만 있으면 (나)만 성립한다. 둘 다 있으면 (가)는 $M'(x) \succ_x M(x)$, (나)는 $M(x) \succ_x M'(x)$, (다)는 $M(x) = M'(x)$이고, $\succ_x$가 엄격한 전순서이므로 이 가운데 정확히 하나가 성립한다.

(ii) $(p, q) \in M$이면 $M(p) = q$가 있으므로 (다)에 의해 $M'(p) = q$이고 $(p, q) \in M'$이다. $M$과 $M'$을 바꾸어도 같으므로 $M = M'$이다.

(iii) $M'(x)$와 $M''(x)$가 있고 $M''(x) \succ_x M'(x)$이다. $M(x)$가 없으면 결론이 성립한다. $M(x)$가 있으면 $M'(x) \succ_x M(x)$이므로 추이성에 의해 $M''(x) \succ_x M(x)$이다.

(iv) 대우를 보인다. $x$가 $M''$을 $M$보다 좋아하고 $M''$을 $M'$보다 좋아하지는 않는다고 하자. $M''(x)$가 있으므로, 뒤의 조건에 의해 $M'(x)$가 있고 $M'(x) \succeq_x M''(x)$이다. $M(x)$가 없으면 $x$는 $M'$을 $M$보다 좋아한다. $M(x)$가 있으면 $M'(x) \succeq_x M''(x) \succ_x M(x)$이므로 역시 $x$는 $M'$을 $M$보다 좋아한다.

**(7)의 증명.** $(p, q) \in M'$이고 $(p, q) \notin M$이라 하자. $p$가 $M$에서 짝 $r$을 가지면 $(p, r) \in M \subseteq M'$이고 $M'$이 매칭이므로 $r = q$가 되어 $(p, q) \notin M$과 어긋난다. 따라서 $M(p)$가 없고, 같은 까닭으로 $M(q)$도 없다. 그러면 $(p, q) \in E$가 $M$을 막으므로 $M$이 안정 매칭이라는 것과 어긋난다.

**(8)의 증명.** $P^M \ne P$라 하고 $p \in P$를 $M$에서 짝이 없는 지원자라 하자. 유한집합의 부분집합의 2와 (1)의 (i), [[well-ordering-principle|정렬 원리]]의 (Z6)에 의해 $|Q^M| = |P^M| < |P| \le |Q|$이므로 $Q^M \ne Q$이고, 짝이 없는 자리 $q$가 있다. $E = P \times Q$이므로 $(p, q) \in E$이고, 둘 다 짝이 없으므로 $(p, q)$가 $M$을 막는다. 이것은 모순이다. 따라서 $P^M = P$이고 (1)의 (i)에 의해 $|M| = |P|$이다. $|P| = |Q|$이면 $|Q^M| = |Q|$이므로 유한집합의 부분집합의 2에 의해 $Q^M = Q$이고, (1)의 (i)의 전단사가 $P$에서 $Q$로의 전단사이다.

## 예시와 반례

:::example[지원자 셋과 자리 둘]
$P = \{p_1, p_2, p_3\}$, $Q = \{q_1, q_2\}$이고 목록이 다음과 같다고 합시다. 왼쪽이 더 좋은 상대입니다.

| 지원자 | 목록 | 자리 | 목록 |
|---|---|---|---|
| $p_1$ | $q_1, q_2$ | $q_1$ | $p_2, p_1$ |
| $p_2$ | $q_1, q_2$ | $q_2$ | $p_1, p_3, p_2$ |
| $p_3$ | $q_2$ | | |

$p_3$과 $q_1$은 서로 받아들이지 않으므로 $E$는 $(p_3, q_1)$을 뺀 다섯 쌍입니다. $M = \{(p_1, q_2), (p_2, q_1)\}$은 안정 매칭입니다. $M$에 들지 않은 세 쌍을 (5)의 (ii)로 봅시다. $(p_1, q_1)$에서는 $q_1$이 짝 $p_2$를 $p_1$보다 좋아합니다. $(p_2, q_2)$에서는 $p_2$가 짝 $q_1$을 $q_2$보다 좋아합니다. $(p_3, q_2)$에서는 $q_2$가 짝 $p_1$을 $p_3$보다 좋아합니다. $p_3$은 짝이 없습니다.
:::

:::example[안정 매칭이 둘인 시장]
$P = \{p_1, p_2\}$, $Q = \{q_1, q_2\}$이고 네 쌍이 모두 서로 받아들이며, $q_1 \succ_{p_1} q_2$, $q_2 \succ_{p_2} q_1$, $p_2 \succ_{q_1} p_1$, $p_1 \succ_{q_2} p_2$라 합시다. $\{(p_1, q_1), (p_2, q_2)\}$에서는 두 지원자가 모두 자기 목록의 첫째와 짝이므로 어느 지원자도 다른 자리를 더 좋아하지 않고, 막는 쌍이 없습니다. $\{(p_1, q_2), (p_2, q_1)\}$에서는 두 자리가 모두 자기 목록의 첫째와 짝이므로 역시 막는 쌍이 없습니다. (8)에 의해 안정 매칭은 전단사를 주므로 안정 매칭은 이 둘뿐입니다. 두 지원자는 앞의 것을 뒤의 것보다 좋아하고, 두 자리는 뒤의 것을 앞의 것보다 좋아합니다.
:::

:::counterexample[막는 쌍이 있는 극대 매칭]
(7)의 역은 성립하지 않습니다. 첫째 예시의 시장에서 $M_1 = \{(p_1, q_1), (p_2, q_2)\}$를 봅시다. 두 자리에 모두 짝이 있으므로 $M_1$에 $E$의 쌍을 더 넣은 매칭은 없습니다. 그런데 $p_2$는 $q_1$을 짝 $q_2$보다 좋아하고 $q_1$은 $p_2$를 짝 $p_1$보다 좋아하므로 $(p_2, q_1)$이 $M_1$을 막습니다. $q_2$가 $p_3$을 짝 $p_2$보다 좋아하고 $p_3$에게는 짝이 없으므로 $(p_3, q_2)$도 $M_1$을 막습니다.
:::

:::counterexample[크기가 같아도 짝이 없는 사람이 남는 시장]
(8)에서 $E = P \times Q$라는 가정을 빼면 결론이 깨질 수 있습니다. $P = \{p_1, p_2\}$, $Q = \{q_1, q_2\}$, $E = \{(p_1, q_1), (p_2, q_1)\}$이고 $p_1 \succ_{q_1} p_2$라 합시다. $\{(p_1, q_1)\}$은 안정 매칭입니다. $(p_2, q_1)$에서 $q_1$이 짝 $p_1$을 $p_2$보다 좋아하기 때문입니다. $p_2$와 $q_2$는 둘 다 짝이 없지만 서로 받아들이지 않으므로 막는 쌍이 아닙니다.
:::

## 확인 질문

:::check[지원자 한 사람이 목록의 첫째 자리와 짝이면, 그 지원자가 드는 막는 쌍이 있을 수 있습니까?]
없습니다. $M(p)$가 $E_p$에서 $p$에게 가장 좋은 원소이면 $q \succ_p M(p)$인 $q \in E_p$가 없습니다. 그래서 $p$는 어떤 자리도 $M$보다 좋아하지 않고, $(p, q)$ 꼴의 막는 쌍은 없습니다. (4)에 의해 자리에 대해서도 같습니다.
:::

:::check[안정 매칭 $M$에서 쌍 하나 $(p, q)$를 빼면, 남은 $M - \{(p, q)\}$는 안정 매칭입니까?]
아닙니다. $M - \{(p, q)\}$도 $E$의 매칭이지만 $p$와 $q$가 둘 다 짝이 없고 $(p, q) \in E$이므로 $(p, q)$가 이 매칭을 막습니다. (7)로도 알 수 있습니다. $M - \{(p, q)\}$가 안정 매칭이라면 그것을 포함하는 매칭 $M$과 같아야 합니다.
:::
