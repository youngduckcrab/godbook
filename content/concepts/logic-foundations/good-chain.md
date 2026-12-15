---
title: 좋은 사슬
title_en: Good Chain
aliases: [좋은 사슬, 가장 큰 좋은 사슬, good chain, greatest good chain]
kind: definition
field: logic-foundations
msc: ["06A06", "03E25"]
level: undergrad
summary: 부분순서집합의 부분집합마다 부분집합을 대응시키는 함수 g 가 주어졌을 때, 진부분 시작 마디마다 g 가 정한 다음 모습으로 이어지는 사슬을 g 에 대해 좋은 사슬이라 하고, 두 좋은 사슬 가운데 하나는 다른 것의 시작 마디라는 것, 좋은 사슬들의 합집합은 좋은 사슬이라는 것, 가장 큰 좋은 사슬이 있다는 것, 좋은 사슬에 엄격한 상계를 덧붙인 것이 다시 좋은 사슬이 되는 조건을 선택 공리 없이 증명한다.
requires: [set, subset, set-operations, power-set, function, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment]
sources:
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "1. Introduction, p.1; 2. The greatest good chain, Definition 1, Lemma 2 (Comparability), Lemma 3 과 증명, p.2; Theorem 4 (Greatest Good Chain), p.3; 3. Chain Bounding and applications, Lemma 5 의 증명, p.3; Appendix A, p.7; Appendix B, sUnion_of_IsSegment, p.8, Good 의 정의, p.10"
    checked: original
    note: "출처는 부분순서집합 P 와 함수 g : 𝒫(P) → 𝒫(P) 에 대해 사슬 C ⊆ P 가 'for all S ⊏ C, S ⊏ g(S) ⊑ C' 일 때 g 에 대해 좋다(good for g)고 정의한다(Definition 1, p.2). 이 항목의 정의는 이것을 조건 (가)와 (나)로 나눠 적은 것이다. 이름 '좋은 사슬'은 good chain 을 옮긴 것이다. (2)는 출처의 Lemma 2 이고, 출처의 증명(p.2)은 두 사슬의 공통 시작 마디 전체의 합집합 ⋃𝒮 가 공통 시작 마디라는 것을 'Hence' 로만 잇는다. 이 항목은 이것을 chain-and-initial-segment 의 (5)로 보인다. 출처는 이 사실을 Appendix B(p.8)에서 Lean 의 보조정리 sUnion_of_IsSegment 로 형식화한다. (3)의 (ii)는 출처의 Lemma 3 이고, 출처의 증명(p.2)은 진부분 시작 마디 S 에 대해 'Then, there exists d ∈ U such that ∀c ∈ S, c < d' 로 근거를 적지 않고 잇는다. 이 항목은 이것을 chain-and-initial-segment 의 (7)로 보인다. (3)의 (i)은 출처 Lemma 3 의 증명 안의 'every good chain D such that D ⊆ U is a segment of U' 를 𝒢 의 원소에 대해 진술로 올린 것이다. (4)는 출처의 Theorem 4 이고, 출처는 'By considering the union of all good chains, we readily obtain' 이라고만 적는다(p.3). (5)는 출처 Lemma 5 의 증명(p.3)이 'g(U) is easily seen to be a good chain' 이라고만 적는 단계를 g(C) = C ∪ {s} 인 경우로 진술해 증명한 것이다. 출처의 Appendix A(p.7)는 g(C) 가 C 에 엄격한 상계 하나를 더한 집합인 경우에 좋은 사슬을 조건 '(*) If S ≠ C is a segment of C, then g(S) also is.' 로 더 짧게 정의한다. 출처의 Appendix B(p.10)의 Lean 정의 Good 은 Definition 1 과 같은 조건이다. 기호 𝒢_g, U_g 는 이 사이트가 붙였다. 확인 질문 '좋은 사슬 $C_1$, $C_2$가 $C_1 \\subseteq C_2$이면 $C_1$은 $C_2$의 시작 마디인가?'는 출처 Lemma 3 의 증명 안의 'every good chain D such that D ⊆ U is a segment of U'(p.2)와 같은 발상이다. 반례 '항등함수와 원소 둘인 부분순서집합'이 짚는 (2)의 증명의 모순 g(M) ⊆ M 은 출처 Lemma 2 의 증명의 마지막 문장 'this contradicts the fact that g(⋃𝒮) ⊈ ⋃𝒮'(p.2)와 같은 단계이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 선택 없이(ZF)"
added: 2026-12-15
---

:::statement
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. 사슬, 시작 마디, 진부분 시작 마디는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이고, 엄격한 상계와 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $\mathscr{P}(P)$는 [[power-set|멱집합]]이고, 집합족의 합집합 $\bigcup$은 [[family-of-sets|집합족]]의 것이다. 아래에서 $g : \mathscr{P}(P) \to \mathscr{P}(P)$는 [[function|함수]]이다.

- $(P, \preceq)$의 사슬 $C$가 **$g$에 대해 좋은 사슬**(good chain for $g$)인 것은 정확히 $C$의 모든 진부분 시작 마디 $S$에 대하여 다음 두 조건이 성립할 때이다.
  - (가) $S$는 $g(S)$의 진부분 시작 마디이다.
  - (나) $g(S)$는 $C$의 시작 마디이다.

  $g$가 문맥에서 분명하면 "좋은 사슬"이라고만 한다.
- $g$에 대해 좋은 사슬 전체의 집합을
  $$
  \begin{aligned}
  \mathcal{G}_g = \{&C \in \mathscr{P}(P) : C \text{는 } g \text{에} \\
  &\text{대해 좋은 사슬}\}
  \end{aligned}
  $$
  로 쓰고, $U_g = \bigcup \mathcal{G}_g$로 쓴다. $\mathcal{G}_g$는 $P$의 집합족이다.

다음이 성립한다.

1. (기본 성질)
   - (i) $\emptyset$은 $g$에 대해 좋은 사슬이다.
   - (ii) $C$가 좋은 사슬이고 $S$가 $C$의 진부분 시작 마디이면 $S \subseteq g(S) \subseteq C$이고 $S \ne g(S)$이며, $g(S) \subseteq S$는 성립하지 않는다.
2. (비교 가능성) $C_1$, $C_2$가 좋은 사슬이면 $C_1$이 $C_2$의 시작 마디이거나 $C_2$가 $C_1$의 시작 마디이다.
3. (좋은 사슬들의 합집합) $\mathcal{G} \subseteq \mathcal{G}_g$라 하자.
   - (i) $\mathcal{G}$의 원소는 모두 $\bigcup \mathcal{G}$의 시작 마디이다.
   - (ii) $\bigcup \mathcal{G}$는 좋은 사슬이다. $\mathcal{G} = \emptyset$이면 $\bigcup \mathcal{G} = \emptyset$이다.
4. (가장 큰 좋은 사슬) $U_g$는 $g$에 대해 좋은 사슬이고, $\subseteq$를 $\mathcal{G}_g$로 제한한 순서([[partial-order|부분순서와 전순서]]의 (6)의 (iii))에서 $(\mathcal{G}_g, \subseteq)$의 최대 원소이다. 모든 좋은 사슬은 $U_g$의 시작 마디이다. $U_g$를 $g$에 대한 **가장 큰 좋은 사슬**(greatest good chain)이라 한다.
5. (엄격한 상계를 덧붙이기) $C$가 좋은 사슬이고 $s \in P$가 $C$의 엄격한 상계이며 $g(C) = C \cup \{s\}$이면 $C \cup \{s\}$는 좋은 사슬이다. 특히 $s \in P$가 $U_g$의 엄격한 상계이면서 $g(U_g) = U_g \cup \{s\}$인 일은 없다.
:::

:::english
Let $(P, \preceq)$ be a partially ordered set with strict part $\prec$. Chains, initial segments, and proper initial segments are as defined earlier, and so are strict upper bounds and greatest elements. $\mathscr{P}(P)$ is the power set, and $\bigcup$ is the union of a family of sets. Below, $g : \mathscr{P}(P) \to \mathscr{P}(P)$ is a function.

- A chain $C$ of $(P, \preceq)$ is a **good chain for $g$** exactly when, for every proper initial segment $S$ of $C$, the following two conditions hold.
  - (a) $S$ is a proper initial segment of $g(S)$.
  - (b) $g(S)$ is an initial segment of $C$.

  When $g$ is clear from context we just say "good chain".
- The set of all good chains for $g$ is denoted
  $$
  \begin{aligned}
  \mathcal{G}_g = \{&C \in \mathscr{P}(P) : C \text{ is a good} \\
  &\text{chain for } g\},
  \end{aligned}
  $$
  and we write $U_g = \bigcup \mathcal{G}_g$. Here $\mathcal{G}_g$ is a family of subsets of $P$.

The following hold.

1. (Basic properties)
   - (i) $\emptyset$ is a good chain for $g$.
   - (ii) If $C$ is a good chain and $S$ is a proper initial segment of $C$, then $S \subseteq g(S) \subseteq C$ and $S \ne g(S)$, and $g(S) \subseteq S$ fails.
2. (Comparability) If $C_1$ and $C_2$ are good chains, then $C_1$ is an initial segment of $C_2$ or $C_2$ is an initial segment of $C_1$.
3. (Unions of good chains) Let $\mathcal{G} \subseteq \mathcal{G}_g$.
   - (i) Every element of $\mathcal{G}$ is an initial segment of $\bigcup \mathcal{G}$.
   - (ii) $\bigcup \mathcal{G}$ is a good chain. If $\mathcal{G} = \emptyset$, then $\bigcup \mathcal{G} = \emptyset$.
4. (Greatest good chain) $U_g$ is a good chain for $g$, and it is the greatest element of $(\mathcal{G}_g, \subseteq)$, where $\subseteq$ is restricted to $\mathcal{G}_g$. Every good chain is an initial segment of $U_g$. We call $U_g$ the **greatest good chain** for $g$.
5. (Adding a strict upper bound) If $C$ is a good chain, $s \in P$ is a strict upper bound of $C$, and $g(C) = C \cup \{s\}$, then $C \cup \{s\}$ is a good chain. In particular, there is no $s \in P$ that is a strict upper bound of $U_g$ with $g(U_g) = U_g \cup \{s\}$.
:::

## 직관

$g$를 "지금까지 쌓은 것 $S$를 보고 다음 모습 $g(S)$를 알려 주는 설명서"로 읽어 봅시다. 좋은 사슬은 이 설명서대로 아래에서부터 쌓아 올린 탑입니다. 탑의 어느 중간 단계(진부분 시작 마디 $S$)를 보아도, 설명서가 말하는 다음 모습 $g(S)$는 $S$보다 실제로 더 쌓은 것이고(조건 (가)), 탑은 정말 그 모습을 거쳐 올라갑니다(조건 (나)). 비유의 "중간 단계"가 정의의 "진부분 시작 마디"에, "더 쌓았다"가 "$S$는 $g(S)$의 진부분 시작 마디"에, "그 모습을 거친다"가 "$g(S)$는 $C$의 시작 마디"에 해당합니다.

같은 설명서를 따라 쌓은 두 탑은 어느 높이까지 같고, 그 뒤에는 한쪽이 끝났을 수밖에 없습니다. 두 탑이 공통으로 가진 아래쪽 부분을 모두 모은 것이 두 탑 모두의 중간 단계라면, 설명서는 그 위에 같은 것을 더 쌓으라고 하므로 공통 부분이 더 커져 모순이기 때문입니다. 이것이 (2)이고, 이 논법에서 "실제로 더 쌓는다"(조건 (가)의 "진부분")가 쓰입니다(반례 '항등함수와 원소 둘인 부분순서집합'). 비교할 수 있으니 좋은 사슬을 모두 합쳐도 다시 좋은 사슬이 되고((3)), 그것이 가장 큰 좋은 사슬입니다((4)).

가장 큰 좋은 사슬 $U_g$ 위에서는 설명서가 엄격한 상계 하나를 얹으라고 할 수 없습니다. 그렇게 얹은 탑도 좋은 사슬이 되어((5)) "가장 큰"에 어긋나기 때문입니다. 이 모든 것은 무엇을 하나씩 고르지 않고, 조건으로 정한 집합과 그 합집합만으로 이루어집니다.

## 증명

:::idea
(2)는 두 사슬의 공통 시작 마디 전체의 합집합 $M$을 잡아, $M$이 두 사슬 모두와 다르면 $g(M)$도 공통 시작 마디가 되어 $g(M) \subseteq M$이라는 모순을 끌어냅니다. (3)은 (2)로 좋은 사슬들이 서로의 시작 마디임을 얻고, 진부분 시작 마디를 품는 좋은 사슬 하나 안에서 조건을 확인합니다.
:::

:::hint
(2)에서 $\mathcal{S}$를 $C_1$의 시작 마디이면서 $C_2$의 시작 마디인 $P$의 부분집합 전체로 두고 $M = \bigcup \mathcal{S}$가 $\mathcal{S}$에 속함을 먼저 보이세요. [[chain-and-initial-segment|사슬과 시작 마디]]의 (5)를 씁니다.
:::

:::hint
(3)에서 $S$가 $\bigcup \mathcal{G}$의 진부분 시작 마디이면 $S$의 엄격한 상계 $d \in \bigcup \mathcal{G}$가 있습니다. $d$를 원소로 갖는 $D \in \mathcal{G}$ 안에서 $S$가 무엇인지 따져 보세요.
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "집합족 (n)"은 [[family-of-sets|집합족]]의 번호이다. 시작 마디의 정의에 의해 $C$의 시작 마디는 $C$의 부분집합이다. $\mathcal{G}_g$는 조건으로 정한 $\mathscr{P}(P)$의 부분집합이므로 $P$의 집합족이다.

**1의 증명.** (i) 사슬 (1)의 (i)에 의해 $\emptyset$은 사슬이다. $\emptyset$의 부분집합은 $\emptyset$ 자신뿐이므로 $\emptyset$의 진부분 시작 마디는 없고, 조건 (가), (나)는 저절로 성립한다.

(ii) 조건 (가)에 의해 $S$는 $g(S)$의 시작 마디이므로 $S \subseteq g(S)$이고, 진부분이므로 $S \ne g(S)$이다. 조건 (나)에 의해 $g(S)$는 $C$의 시작 마디이므로 $g(S) \subseteq C$이다. $g(S) \subseteq S$라면 $S \subseteq g(S)$와 함께 $S = g(S)$가 되어 $S \ne g(S)$에 어긋난다.

**2의 증명.** 좋은 사슬은 사슬이므로 $C_1, C_2 \subseteq P$이다.
$$
\begin{aligned}
\mathcal{S} = \{&S \in \mathscr{P}(P) : \\
&S \text{는 } C_1 \text{의 시작 마디이고} \\
&C_2 \text{의 시작 마디}\}
\end{aligned}
$$
라 하고 $M = \bigcup \mathcal{S}$라 하자. $\mathcal{S}$의 원소는 모두 $C_1$의 부분집합이므로 $\mathcal{S}$는 $C_1$의 집합족이기도 하고, 집합족 (10)에 의해 $\mathcal{S}$를 $C_1$의 집합족으로 보아 정한 합집합도 $M$이다. 사슬 (5)에 의해 $M$은 $C_1$의 시작 마디이다. 같은 방법으로 $\mathcal{S}$를 $C_2$의 집합족으로 보면 $M$은 $C_2$의 시작 마디이다. 따라서 $M \in \mathcal{S}$이다.

$M \ne C_1$이고 $M \ne C_2$라고 하자. 그러면 $M$은 $C_1$의 진부분 시작 마디이고 $C_2$의 진부분 시작 마디이다. $C_1$이 좋은 사슬이므로 조건 (나)에 의해 $g(M)$은 $C_1$의 시작 마디이고, $C_2$가 좋은 사슬이므로 $g(M)$은 $C_2$의 시작 마디이다. $g(M) \in \mathscr{P}(P)$이므로 $g(M) \in \mathcal{S}$이고, 집합족 (1)에 의해 $g(M) \subseteq M$이다. 이는 $C = C_1$, $S = M$에 쓴 (1)의 (ii)에 어긋난다. 따라서 $M = C_1$이거나 $M = C_2$이다. $M = C_1$이면 $M$이 $C_2$의 시작 마디이므로 $C_1$은 $C_2$의 시작 마디이다. $M = C_2$이면 $M$이 $C_1$의 시작 마디이므로 $C_2$는 $C_1$의 시작 마디이다.

**3의 증명.** $U = \bigcup \mathcal{G}$라 하자. $\mathcal{G} \subseteq \mathcal{G}_g \subseteq \mathscr{P}(P)$이다. $K, L \in \mathcal{G}$이면 (2)에 의해 $K$가 $L$의 시작 마디이거나 $L$이 $K$의 시작 마디이다. 또 $\mathcal{G}$의 원소는 모두 사슬이다. 따라서 사슬 (11)에 의해 $\mathcal{G}$의 원소는 모두 $U$의 시작 마디이고(이것이 (i)이다) $U$는 사슬이다.

(ii) $U$가 좋은 사슬임을 보이자. $S$를 $U$의 진부분 시작 마디라 하자. $U$가 사슬이므로 사슬 (7)에 의해 $S$의 엄격한 상계인 $d \in U$가 있다. 집합족의 합집합의 정의에 의해 $d \in D$인 $D \in \mathcal{G}$가 있다.

먼저 $S \subseteq D$이다. $c \in S$라 하자. $S \subseteq U$이므로 $c \in U$이다. $d$가 $S$의 엄격한 상계이므로 $c \prec d$이고, 순서 (1)의 (i)에 의해 $c \preceq d$이다. $d \in D$이고 (i)에 의해 $D$는 $U$의 시작 마디이므로 $c \in D$이다.

$S$는 $U$의 시작 마디이고 $S \subseteq D \subseteq U$이므로(집합족 (1)) 사슬 (4)의 (ii)에 의해 $S$는 $D$의 시작 마디이다. 유계 (5)의 (iii)에 의해 $d \notin S$이고 $d \in D$이므로 $S \ne D$이다. 곧 $S$는 $D$의 진부분 시작 마디이다. $D$가 좋은 사슬이므로 조건 (가)에 의해 $S$는 $g(S)$의 진부분 시작 마디이고, 조건 (나)에 의해 $g(S)$는 $D$의 시작 마디이다. $D$는 $U$의 시작 마디이므로 사슬 (4)의 (i)에 의해 $g(S)$는 $U$의 시작 마디이다. 따라서 $U$의 진부분 시작 마디 $S$마다 조건 (가), (나)가 성립하고, $U$는 좋은 사슬이다.

$\mathcal{G} = \emptyset$이면 $\bigcup \mathcal{G} = \emptyset$은 [[family-of-sets|집합족]]의 빈 집합족 문단이다.

**4의 증명.** (3)을 $\mathcal{G} = \mathcal{G}_g$에 쓰면 $U_g$는 좋은 사슬이고, 모든 좋은 사슬 $C$는 $U_g$의 시작 마디이다. $U_g \subseteq P$이므로 $U_g \in \mathcal{G}_g$이다. $C \in \mathcal{G}_g$이면 집합족 (1)에 의해 $C \subseteq U_g$이므로 $U_g$는 $(\mathcal{G}_g, \subseteq)$에서 $\mathcal{G}_g$의 상계이고, $U_g \in \mathcal{G}_g$이므로 최대 원소이다.

**5의 증명.** $D = C \cup \{s\}$라 하자. 사슬 (10)의 (i)에 의해 $D$는 사슬이고 $C$는 $D$의 진부분 시작 마디이다. $S$를 $D$의 진부분 시작 마디라 하자. 사슬 (10)의 (ii)에 의해 $S$는 $D$ 자신이거나 $C$의 시작 마디인데, $S \ne D$이므로 $S$는 $C$의 시작 마디이다.

- $S = C$인 경우: $C$는 $D = g(C)$의 진부분 시작 마디이므로 조건 (가)가 성립한다. 사슬 (3)에 의해 $D$는 $D$의 시작 마디이므로 $g(C) = D$는 $D$의 시작 마디이고, 조건 (나)가 성립한다.
- $S \ne C$인 경우: $S$는 $C$의 진부분 시작 마디이다. $C$가 좋은 사슬이므로 $S$는 $g(S)$의 진부분 시작 마디이고 $g(S)$는 $C$의 시작 마디이다. $C$가 $D$의 시작 마디이므로 사슬 (4)의 (i)에 의해 $g(S)$는 $D$의 시작 마디이다.

따라서 $D$는 좋은 사슬이다.

마지막 문장: $s \in P$가 $U_g$의 엄격한 상계이고 $g(U_g) = U_g \cup \{s\}$라고 하자. (4)에 의해 $U_g$는 좋은 사슬이므로, 방금 보인 것에 의해 $U_g \cup \{s\}$는 좋은 사슬이고 $U_g \cup \{s\} \in \mathcal{G}_g$이다. 집합족 (1)에 의해 $U_g \cup \{s\} \subseteq U_g$이므로 $s \in U_g$이다. 그런데 유계 (5)의 (iii)에 의해 $s \notin U_g$이므로 모순이다.
:::

## 예시와 반례

:::example[네 원소 부분순서집합에서 따라가 보기]
$P = \{a, b, c, d\}$ 위의 관계
$$
\begin{aligned}
{\preceq} = \{&(a, a), (b, b), (c, c), (d, d), \\
&(a, b), (a, c), (a, d), (b, d)\}
\end{aligned}
$$
를 봅시다. 대각선 밖의 순서쌍 $(a, b)$, $(a, c)$, $(a, d)$, $(b, d)$의 거꾸로 된 쌍은 하나도 없으므로 반대칭적입니다. $x \preceq y$이고 $y \preceq z$일 때 두 쌍 가운데 하나가 대각선의 쌍이면 $(x, z)$는 다른 쌍과 같고, 둘 다 대각선 밖의 쌍으로 이어지는 것은 $(a, b)$, $(b, d)$뿐이며 $(a, d)$가 들어 있으므로 추이적입니다. 반사성은 대각선으로 성립하므로 $(P, \preceq)$는 [[partial-order|부분순서집합]]입니다. $b$와 $c$, $c$와 $d$는 비교할 수 없습니다.

$g(\emptyset) = \{a\}$, $g(\{a\}) = \{a, b\}$, $g(\{a, b\}) = \{a, b, d\}$로 두고, 그 밖의 $A \subseteq P$에서는 $g(A) = A$로 둡니다. $P$의 사슬은 $\emptyset$, 원소 하나인 네 집합, $\{a, b\}$, $\{a, c\}$, $\{a, d\}$, $\{b, d\}$, $\{a, b, d\}$의 열 개입니다.

- $\{a, b, d\}$의 시작 마디는 $\emptyset$, $\{a\}$, $\{a, b\}$, $\{a, b, d\}$입니다. $d$를 품는 시작 마디는 $b$와 $a$를, $b$를 품는 시작 마디는 $a$를 품어야 하기 때문입니다. 진부분 시작 마디 $\emptyset$, $\{a\}$, $\{a, b\}$에서 $g$의 값은 차례로 $\{a\}$, $\{a, b\}$, $\{a, b, d\}$입니다. 이 셋은 각각 $\emptyset$, $\{a\}$, $\{a, b\}$를 진부분 시작 마디로 품고, 모두 $\{a, b, d\}$의 시작 마디입니다. 따라서 $\{a, b, d\}$는 좋은 사슬이고, 같은 계산으로 $\emptyset$, $\{a\}$, $\{a, b\}$도 좋은 사슬입니다.
- $\{a, c\}$와 $\{a, d\}$는 진부분 시작 마디 $\{a\}$에서 $g(\{a\}) = \{a, b\}$가 부분집합이 아니어서 조건 (나)가 깨집니다. $\{b\}$, $\{c\}$, $\{d\}$, $\{b, d\}$는 진부분 시작 마디 $\emptyset$에서 $g(\emptyset) = \{a\}$가 부분집합이 아니어서 조건 (나)가 깨집니다.

좋은 사슬 넷 $\emptyset \subseteq \{a\} \subseteq \{a, b\} \subseteq \{a, b, d\}$는 (2)대로 서로의 시작 마디이고, 가장 큰 좋은 사슬은 $U_g = \{a, b, d\}$입니다. $\{a, b, d\}$에는 엄격한 상계가 없고 $g(U_g) = U_g$입니다.
:::

:::counterexample[항등함수와 원소 둘인 부분순서집합]
$P = \{a, b\}$ ($a \ne b$) 위의 같음 관계 ${\preceq} = \{(a, a), (b, b)\}$는 반사적이고, 서로 다른 두 원소 사이에 순서쌍이 없으므로 반대칭적이고 추이적이어서 부분순서입니다. $a$와 $b$는 비교할 수 없고, 사슬은 $\emptyset$, $\{a\}$, $\{b\}$입니다. $g$를 항등함수 $g(A) = A$라 합시다.

이 $g$에서는 조건 (가)가 어떤 $S$에서도 성립하지 않습니다. $S$는 $S$ 자신의 진부분 시작 마디가 아니기 때문입니다. $\{a\}$와 $\{b\}$는 진부분 시작 마디 $\emptyset$을 가지므로 좋은 사슬이 아니고, 좋은 사슬은 $\emptyset$뿐입니다.

조건 (가)의 "진부분"을 빼고 "$S$는 $g(S)$의 시작 마디"만 요구하면, $\emptyset$은 $\{a\}$와 $\{b\}$의 시작 마디이므로 세 사슬이 모두 그 약한 조건을 만족합니다. 그런데 $\{a\}$와 $\{b\}$는 어느 쪽도 다른 쪽의 시작 마디가 아니므로 (2)의 결론이 깨집니다. (2)의 증명에서 $g(M) \subseteq M$이 모순이 되는 까닭이 바로 이 "진부분"입니다.
:::

## 역사와 맥락

Incatasciato 와 Sanchez Terraf 는 좋은 사슬을 정의하고 그 비교 가능성과 가장 큰 좋은 사슬을 얻는 것을 논문의 2절에 두며, 3절의 사슬 유계 보조정리를 가장 큰 좋은 사슬의 따름으로 증명한다고 적습니다. 두 저자는 처음에는 이 개념들을 귀류법 증명 안에서 정의했다가, 따로 떼어 양의 결과로 내놓는 편이 낫다고 보았다고 적습니다(1절). 또 증명의 세부를 확인하려고 주요 결과를 증명 보조기 Lean 으로 형식화했다고 적습니다(Appendix B).

## 확인 질문

:::check[원소가 하나인 $P = \{a\}$에서 $g(\emptyset) = \{a\}$이면 $\{a\}$는 좋은 사슬인가? $g(\emptyset) = \emptyset$이면?]
$\{a\}$의 진부분 시작 마디는 $\emptyset$뿐입니다. $g(\emptyset) = \{a\}$이면 $\emptyset$은 $\{a\}$의 진부분 시작 마디이고 $\{a\}$는 $\{a\}$의 시작 마디이므로 조건 (가), (나)가 성립해 좋은 사슬입니다. $g(\emptyset) = \emptyset$이면 $\emptyset$이 $\emptyset$ 자신의 진부분 시작 마디가 아니므로 조건 (가)가 깨져 좋은 사슬이 아닙니다. 어느 경우든 $g(\{a\})$의 값은 상관이 없습니다.
:::

:::check[좋은 사슬 $C_1$, $C_2$가 $C_1 \subseteq C_2$이면 $C_1$은 $C_2$의 시작 마디인가?]
그렇습니다. (2)에 의해 $C_1$이 $C_2$의 시작 마디이거나 $C_2$가 $C_1$의 시작 마디입니다. 뒤의 경우 $C_2 \subseteq C_1$이므로 $C_1 \subseteq C_2$와 함께 $C_1 = C_2$이고, [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $C_2$는 $C_2$ 자신의 시작 마디이므로 이때도 $C_1$은 $C_2$의 시작 마디입니다.
:::
