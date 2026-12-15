---
title: 사슬 유계 보조정리
title_en: Chain Bounding Lemma
aliases: [사슬 유계 보조정리, 사슬 유계, chain bounding, Chain Bounding Lemma]
kind: lemma
field: logic-foundations
msc: ["06A06", "03E25"]
level: undergrad
summary: 부분순서집합의 사슬 전체의 집합에서 그 부분순서집합으로 가는 함수로서 모든 사슬에 그 사슬의 엄격한 상계를 대응시키는 것은 없다. 그런 함수가 있다고 하면 사슬에 그 값을 덧붙이는 함수의 가장 큰 좋은 사슬에서 모순이 생기며, 증명은 선택 공리를 쓰지 않는다. 공집합이 아닌 부분집합마다 그 원소를 대응시키는 함수가 있으면 엄격한 상계가 없는 사슬이 있다는 것도 증명한다.
requires: [set, subset, set-operations, power-set, function, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, good-chain]
proof: full
sources:
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "Abstract 와 1. Introduction, p.1; 3. Chain Bounding and applications, Lemma 5 (Chain Bounding) 와 증명, Lemma 6 (Unbounded Chain) 과 증명, Corollary 8, p.3; Appendix B, OrderSelector 와 unbounded_chain, p.10"
    checked: original
    note: "(2)는 출처의 Lemma 5 이다. 출처는 이것을 'There is no assignment of a strict upper bound to each chain in P.' 로 진술하고 'assignment' 가 무엇인지 따로 정하지 않는다. 이 항목은 그것을 P 의 사슬 전체의 집합 Ch(P) 에서 P 로 가는 함수로 진술한다. 출처의 증명은 g(C) := C ∪ {f(C)} 를 'extend this g arbitrarily to the rest of the subsets of P' 로 𝒫(P) 전체로 넓히고 가장 큰 좋은 사슬 U 에서 'g(U) is easily seen to be a good chain, but g(U) ⊈ U' 로 모순을 낸다. 이 항목은 사슬이 아닌 부분집합에서 g_f(A) = A 로 식으로 정해 고르는 일을 없앴고, 'g(U) 가 좋은 사슬'은 good-chain 의 (5)로 보였다. (1)은 그 증명이 실제로 가리키는 사슬 U 를 진술로 올린 것이다. 출처의 Appendix B(p.10)의 Lean 형식화는 f 를 사슬만이 아니라 모든 부분집합 위의 함수(OrderSelector 의 f : Set α → α)로 두고 g = C ∪ {f(C)} 를 모든 부분집합에서 쓴다. (3)은 출처의 Lemma 6 (Unbounded Chain, 'Assume AC. For every poset P there exists a chain C ⊆ P with no strict upper bound.')을 선택 공리 대신 P 의 공집합이 아닌 부분집합마다 원소를 대응시키는 함수 c 하나를 가정해 진술한 것이다. 출처의 증명은 'Using AC, let f assign to each C such a bound' 이고, 이 항목은 f(C) = c(B(C)) 로 f 를 식으로 정했다. 출처는 Lemma 6 이 ZF 위에서 선택 공리와 동치라고 적는다(Corollary 8, p.3, 초른 보조정리가 선택 공리를 함의한다는 것을 근거로). 이 보조정리의 이름 'Chain Bounding' 은 출처의 것이고, 우리말 이름 '사슬 유계 보조정리'는 이 사이트가 붙였다. 기호 Ch(P), g_f, B(C) 는 이 사이트가 붙였다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 선택 없이(ZF)"
added: 2026-12-15
---

:::statement
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]]의 것, 엄격한 상계는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것, 좋은 사슬과 가장 큰 좋은 사슬은 [[good-chain|좋은 사슬]]의 것이다. $P$의 사슬 전체의 집합을
$$
\begin{aligned}
\operatorname{Ch}(P) = \{&C \in \mathscr{P}(P) : C \text{는} \\
&(P, \preceq) \text{의 사슬}\}
\end{aligned}
$$
로 쓴다. $\emptyset \in \operatorname{Ch}(P)$이다. 다음이 성립한다.

1. (증명이 가리키는 사슬) $f : \operatorname{Ch}(P) \to P$가 [[function|함수]]라 하자. 함수 $g_f : \mathscr{P}(P) \to \mathscr{P}(P)$를 $A \in \operatorname{Ch}(P)$이면 $g_f(A) = A \cup \{f(A)\}$, $A \notin \operatorname{Ch}(P)$이면 $g_f(A) = A$로 정하고, $U$를 $g_f$에 대한 가장 큰 좋은 사슬이라 하자. 그러면 $f(U)$는 $U$의 엄격한 상계가 아니다.
2. (**사슬 유계 보조정리**, Chain Bounding Lemma) $\operatorname{Ch}(P)$에서 $P$로 가는 함수 $f$로서 모든 $C \in \operatorname{Ch}(P)$에서 $f(C)$가 $C$의 엄격한 상계인 것은 없다. 곧 $\operatorname{Ch}(P)$에서 $P$로 가는 함수 $f$마다 $f(C)$가 $C$의 엄격한 상계가 아닌 사슬 $C$가 있다.
3. (원소를 대응시키는 함수가 있을 때) 함수 $c : \mathscr{P}(P) - \{\emptyset\} \to P$가 공집합이 아닌 모든 $A \subseteq P$에서 $c(A) \in A$를 만족한다고 하자. 그러면 $(P, \preceq)$에는 엄격한 상계를 갖지 않는 사슬이 있다. 곧 $C$의 엄격한 상계인 $P$의 원소가 없는 $C \in \operatorname{Ch}(P)$가 있다.
:::

:::english
Let $(P, \preceq)$ be a partially ordered set with strict part $\prec$. Chains, strict upper bounds, good chains, and the greatest good chain are as defined earlier. The set of all chains of $P$ is denoted
$$
\begin{aligned}
\operatorname{Ch}(P) = \{&C \in \mathscr{P}(P) : C \text{ is a chain} \\
&\text{of } (P, \preceq)\}.
\end{aligned}
$$
Note that $\emptyset \in \operatorname{Ch}(P)$. The following hold.

1. (The chain the proof points to) Let $f : \operatorname{Ch}(P) \to P$ be a function. Define $g_f : \mathscr{P}(P) \to \mathscr{P}(P)$ by $g_f(A) = A \cup \{f(A)\}$ if $A \in \operatorname{Ch}(P)$ and $g_f(A) = A$ if $A \notin \operatorname{Ch}(P)$, and let $U$ be the greatest good chain for $g_f$. Then $f(U)$ is not a strict upper bound of $U$.
2. (**Chain Bounding Lemma**) There is no function $f$ from $\operatorname{Ch}(P)$ to $P$ such that $f(C)$ is a strict upper bound of $C$ for every $C \in \operatorname{Ch}(P)$. That is, for every function $f$ from $\operatorname{Ch}(P)$ to $P$ there is a chain $C$ such that $f(C)$ is not a strict upper bound of $C$.
3. (When there is a function picking elements) Suppose a function $c : \mathscr{P}(P) - \{\emptyset\} \to P$ satisfies $c(A) \in A$ for every nonempty $A \subseteq P$. Then $(P, \preceq)$ has a chain with no strict upper bound; that is, there is $C \in \operatorname{Ch}(P)$ such that no element of $P$ is a strict upper bound of $C$.
:::

## 직관

사슬마다 "그 사슬의 모든 원소보다 큰 원소"를 하나씩 정해 주는 규칙이 있다고 해 봅시다. 그 규칙대로 사슬을 한 칸씩 늘려 가면 사슬이 끝없이 자라야 할 것 같습니다. 그런데 이렇게 늘려 가는 과정을 끝까지, 극한 단계까지 모은 것이 [[good-chain|좋은 사슬]]의 가장 큰 것 $U$이고, 규칙은 $U$도 한 칸 더 늘리라고 합니다. 늘린 것도 좋은 사슬이 되므로 "가장 큰"에 어긋납니다. 그래서 그런 규칙은 처음부터 있을 수 없습니다.

이 보조정리는 "엄격한 상계가 없는 사슬이 있다"고 말하지 않고 "모든 사슬에 엄격한 상계를 정해 주는 함수가 없다"고 말합니다. 앞의 것으로 가려면, 모든 사슬이 엄격한 상계를 가질 때 그 가운데 하나씩을 함수로 묶어야 합니다. (3)은 공집합이 아닌 부분집합마다 원소 하나를 정해 주는 함수 $c$가 주어졌을 때 그 묶기를 $c$로 해서 앞의 것을 얻습니다. Incatasciato 와 Sanchez Terraf 는 "모든 부분순서집합에 엄격한 상계가 없는 사슬이 있다"는 명제가 체르멜로–프렝켈 집합론 위에서 선택 공리와 동치라고 적습니다.

(1)은 이 보조정리를 반박의 꼴이 아니라 사슬 하나를 가리키는 꼴로 말합니다. $f$가 주어지면 $g_f$와 그 가장 큰 좋은 사슬 $U$는 식으로 정해지고, $f$는 바로 그 $U$에서 실패합니다.

## 증명

:::idea
$f(U)$가 $U$의 엄격한 상계라면 $g_f(U) = U \cup \{f(U)\}$이므로 [[good-chain|좋은 사슬]]의 (5)의 마지막 문장에 어긋납니다. (2)는 (1)에서, (3)은 $c$로 $f$를 만들어 (2)에서 나옵니다.
:::

:::hint
$g_f$가 함수라는 것은 $A \in \operatorname{Ch}(P)$인지 아닌지가 $A$에 따라 하나로 정해진다는 것에서 나옵니다. 사슬이 아닌 $A$에서의 값은 증명에 쓰이는지 살펴보세요.
:::

:::hint
(3)에서는 모든 사슬이 엄격한 상계를 갖는다고 가정하고, 사슬 $C$마다 엄격한 상계 전체의 집합 $B(C)$를 생각해 보세요.
:::

:::proof
아래에서 "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "좋은 사슬 (n)"은 [[good-chain|좋은 사슬]]의 번호이다. [[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (i)에 의해 $\emptyset$은 사슬이므로 $\emptyset \in \operatorname{Ch}(P)$이다.

**1의 증명.** 먼저 $g_f$가 함수임을 보이자. $g_f$는
$$
\begin{aligned}
\{&(A, B) \in \mathscr{P}(P) \times \mathscr{P}(P) : \\
&(A \in \operatorname{Ch}(P),\ B = A \cup \{f(A)\}) \\
&\text{또는 } (A \notin \operatorname{Ch}(P),\ B = A)\}
\end{aligned}
$$
이다. $A \in \operatorname{Ch}(P)$이면 $f(A) \in P$이므로 $A \cup \{f(A)\} \subseteq P$이다. $A \subseteq P$마다 $A \in \operatorname{Ch}(P)$와 $A \notin \operatorname{Ch}(P)$ 가운데 정확히 하나가 성립하므로, $(A, B)$가 이 집합에 속하는 $B \in \mathscr{P}(P)$는 정확히 하나이다. 따라서 $g_f$는 $\mathscr{P}(P)$에서 $\mathscr{P}(P)$로의 함수이다.

좋은 사슬 (4)에 의해 $U$는 $g_f$에 대해 좋은 사슬이고, 좋은 사슬은 사슬이므로 $U \in \operatorname{Ch}(P)$이다. 따라서 $g_f(U) = U \cup \{f(U)\}$이다. $f(U)$가 $U$의 엄격한 상계라고 하자. 그러면 $s = f(U)$는 $U$의 엄격한 상계이고 $g_f(U) = U \cup \{s\}$인 $P$의 원소이므로, 좋은 사슬 (5)의 마지막 문장에 어긋난다. 따라서 $f(U)$는 $U$의 엄격한 상계가 아니다.

**2의 증명.** $f$가 $\operatorname{Ch}(P)$에서 $P$로 가는 함수이면, (1)의 $U$는 $f(U)$가 $U$의 엄격한 상계가 아닌 사슬이다. 따라서 모든 사슬 $C$에서 $f(C)$가 $C$의 엄격한 상계인 $f$는 없다.

**3의 증명.** 모든 $C \in \operatorname{Ch}(P)$가 엄격한 상계를 갖는다고 하자. $C \in \operatorname{Ch}(P)$마다
$$
\begin{aligned}
B(C) = \{&s \in P : s \text{는 } C \text{의} \\
&\text{엄격한 상계}\}
\end{aligned}
$$
라 하면 $B(C)$는 $P$의 공집합이 아닌 부분집합이다. 집합
$$
\begin{aligned}
f = \{&(C, x) \in \operatorname{Ch}(P) \times P : \\
&x = c(B(C))\}
\end{aligned}
$$
를 생각하자. $C \in \operatorname{Ch}(P)$마다 $B(C)$는 조건으로 하나로 정해지고 $c$가 함수이므로 $(C, x) \in f$인 $x \in P$는 $c(B(C))$ 하나뿐이다. 따라서 $f$는 $\operatorname{Ch}(P)$에서 $P$로의 함수이고 $f(C) = c(B(C))$이다. $c$의 성질에 의해 $f(C) \in B(C)$, 곧 $f(C)$는 $C$의 엄격한 상계이다. 이것이 모든 $C \in \operatorname{Ch}(P)$에서 성립하므로 (2)에 어긋난다. 따라서 엄격한 상계를 갖지 않는 사슬 $C \in \operatorname{Ch}(P)$가 있다.
:::

## 예시와 반례

:::example[세 원소 부분순서집합에서 증명이 찾는 사슬]
$P = \{a, b, c\}$ 위의 관계 ${\preceq} = \{(a, a), (b, b), (c, c), (a, b), (a, c)\}$는 반사적이고, 대각선 밖의 쌍 $(a, b)$, $(a, c)$의 거꾸로 된 쌍이 없으므로 반대칭적입니다. $x \preceq y$이고 $y \preceq z$일 때 두 쌍 가운데 하나가 대각선의 쌍이면 $(x, z)$는 다른 쌍과 같고, 대각선 밖의 두 쌍이 이어지는 일은 없으므로 추이적입니다. $b$와 $c$는 비교할 수 없고, 사슬은 $\emptyset$, $\{a\}$, $\{b\}$, $\{c\}$, $\{a, b\}$, $\{a, c\}$의 여섯 개입니다. $f$를
$$
\begin{aligned}
&f(\emptyset) = a, \quad f(\{a\}) = b, \\
&f(\{b\}) = c, \quad f(\{c\}) = b, \\
&f(\{a, b\}) = a, \quad f(\{a, c\}) = b
\end{aligned}
$$
로 둡시다. $g_f(\emptyset) = \{a\}$, $g_f(\{a\}) = \{a, b\}$, $g_f(\{a, b\}) = \{a, b\}$입니다.

좋은 사슬을 따져 봅시다. $\emptyset$은 [[good-chain|좋은 사슬]]의 (1)의 (i)에 의해 좋은 사슬입니다. $\{a\}$의 진부분 시작 마디는 $\emptyset$뿐이고 $g_f(\emptyset) = \{a\}$이므로 $\{a\}$도 좋은 사슬입니다. $\{a, b\}$의 진부분 시작 마디는 $\emptyset$, $\{a\}$이고, $g_f$의 값 $\{a\}$, $\{a, b\}$는 각각 $\emptyset$, $\{a\}$를 진부분 시작 마디로 품으며 $\{a, b\}$의 시작 마디이므로 $\{a, b\}$도 좋은 사슬입니다. $\{a, c\}$는 진부분 시작 마디 $\{a\}$에서 $g_f(\{a\}) = \{a, b\}$가 부분집합이 아니고, $\{b\}$와 $\{c\}$는 진부분 시작 마디 $\emptyset$에서 $g_f(\emptyset) = \{a\}$가 부분집합이 아니어서 좋은 사슬이 아닙니다. 따라서 가장 큰 좋은 사슬은 $U = \{a, b\}$이고, (1)대로 $f(U) = a$는 $a \in U$이므로 $U$의 엄격한 상계가 아닙니다. 실제로 $\{a, b\}$에는 엄격한 상계가 하나도 없습니다.
:::

:::counterexample[엄격한 상계 대신 상계를 주는 함수]
(2)의 "엄격한 상계"를 "상계"로 바꾸면 결론이 깨질 수 있습니다. $X = \{1, 2\}$이고 $(\mathscr{P}(X), \subseteq)$가 [[partial-order|부분순서와 전순서]]의 (6)의 (iii)의 부분순서집합이라 합시다. 모든 사슬 $\mathcal{C} \in \operatorname{Ch}(\mathscr{P}(X))$에서 $f(\mathcal{C}) = X$로 두면, [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (i)에 의해 $X$는 $\mathscr{P}(X)$의 최대 원소이므로 $f(\mathcal{C})$는 모든 사슬의 상계입니다. 그러나 $\emptyset \subseteq X$이므로 $\mathcal{C} = \{\emptyset, X\}$는 사슬이고, $f(\mathcal{C}) = X \in \mathcal{C}$이므로 같은 항목의 (5)의 (iii)에 의해 $f(\mathcal{C})$는 $\mathcal{C}$의 엄격한 상계가 아닙니다. (2)가 막는 것은 상계가 아니라 엄격한 상계입니다.
:::

## 역사와 맥락

Incatasciato 와 Sanchez Terraf 는 초른 보조정리의 초등적인 증명을 찾다가 증명 방법에서 두 원리, 이 보조정리(Chain Bounding)와 엄격한 상계가 없는 사슬이 있다는 명제(Unbounded Chain Lemma)를 얻었다고 적고, 앞의 것은 선택 공리에 기대지 않으므로 더 기본적이라고 적습니다(1절). 두 저자는 이 보조정리를 초른 보조정리와 부르바키–비트 고정점 정리의 공통 일반화라고 부르고(초록), 선택 공리를 더하면 엄격한 상계가 없는 사슬이 있다는 명제와 초른 보조정리가 나온다고 적습니다(1절).

## 확인 질문

:::check[$P = \emptyset$이면 이 보조정리는 무엇을 말하는가?]
$\operatorname{Ch}(\emptyset) = \{\emptyset\}$이고, $\{\emptyset\}$에서 공집합 $\emptyset$으로 가는 함수는 없습니다($\emptyset$에 대응시킬 값이 없습니다). 따라서 (2)는 저절로 성립합니다. (3)에서는 $\mathscr{P}(\emptyset) - \{\emptyset\} = \emptyset$이므로 $c$는 빈 함수이고, 사슬 $\emptyset$은 $P$에 원소가 없으므로 엄격한 상계를 갖지 않습니다.
:::

:::check[원소가 하나인 $P = \{a\}$에서 $\operatorname{Ch}(P)$에서 $P$로 가는 함수는 몇 개이고, 그것은 어느 사슬에서 엄격한 상계를 주지 못하는가?]
$\operatorname{Ch}(P) = \{\emptyset, \{a\}\}$이고 값은 모두 $a$여야 하므로 함수는 $f(\emptyset) = f(\{a\}) = a$ 하나뿐입니다. $a$는 $\emptyset$의 엄격한 상계이지만, $a \prec a$가 아니므로 $\{a\}$의 엄격한 상계가 아닙니다. (1)의 사슬을 구하면 $g_f(\emptyset) = \{a\}$이므로 $\{a\}$는 좋은 사슬이고 $U = \{a\}$이며, $f(U) = a$에서 실패합니다.
:::
