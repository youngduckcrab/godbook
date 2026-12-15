---
title: 부르바키–비트 고정점 정리
title_en: Bourbaki–Witt Fixed Point Theorem
aliases: [부르바키–비트 정리, 부르바키-비트 고정점 정리, Bourbaki-Witt theorem, Bourbaki–Witt fixed point theorem]
kind: theorem
field: logic-foundations
msc: ["06A06", "03E25"]
level: undergrad
summary: 모든 사슬이 상한을 갖는 부분순서집합은 공집합이 아니고, 그 위의 함수 h 가 모든 x 에서 x ⪯ h(x) 를 만족하면 h 는 고정점을 갖는다. 사슬 유계 보조정리로 선택 공리 없이 증명하고, 고정점을 가장 큰 좋은 사슬의 상한으로 명시하며, 주어진 원소보다 크거나 같은 고정점이 있다는 것도 증명한다.
requires: [set, subset, function, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, good-chain, chain-bounding-lemma, order-preserving-map, power-set, family-of-sets, well-ordering-principle, prime-number, finite-set]
proof: full
sources:
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "Abstract, p.1; 3. Chain Bounding and applications, Corollary 10 (Bourbaki-Witt) 와 증명, 그 뒤 두 문단, p.4; Lang 의 증명에 관한 문단, pp.3–4"
    checked: original
    note: "(2)의 첫 문장은 출처의 Corollary 10 이다. 출처는 'Let P be a non-empty poset such every chain C ⊆ P has a least upper bound.' 로 P 가 공집합이 아니라는 것을 가정에 따로 적는다. 이 항목은 공집합도 사슬이므로 그 가정이 '모든 사슬이 상한을 갖는다'에서 나온다는 것을 (1)로 증명했다. 출처의 증명은 귀류법으로 'x < h(x) for all x ∈ P' 를 가정하고 'f(C) := h(sup C) immediately contradicts Chain Bounding' 이라고만 적는다. 이 항목은 h(sup C) 가 C 의 엄격한 상계라는 것을 partial-order 의 (1)의 (iv)로 보였고, 귀류법 대신 chain-bounding-lemma 의 (1)의 사슬 U 에서 sup U 가 고정점임을 보였다((2)의 둘째 문장). 출처는 Corollary 10 뒤의 문단(p.4)에서 C 에 C ∪ {h(sup C)} 를 대응시키는 함수의 가장 큰 좋은 사슬이 h 에 대해 닫힌 P 의 가장 작은 완비 부분순서집합이고, 그 서수 길이가 P 의 가장 아래 원소에서 출발해 가장 작은 고정점에 이르는 h 의 반복 횟수(의 다음)라고 증명 없이 적는다. 이 항목은 sup U 가 가장 작은 고정점이라는 것은 진술하지 않는다. (3)은 출처에 진술로 없다(논문 전체에서 검색어 'fixed', 'Bourbaki', 'least', 'above' 로 찾았고, 3절과 Appendix A 를 처음부터 끝까지 읽었다. 이 논문에는 연습문제가 없다). '고정점'의 정의(x = h(x))는 출처 Corollary 10 의 'i.e., there is some x ∈ P such that x = h(x)' 와 같다. (1)의 min P 는 출처가 Corollary 10 뒤의 문단에서 말하는 'the bottom element of P'(p.4)이다. 예시 '멱집합에서 가장 작은 빠진 수를 더하는 함수'에서 가장 아래 원소 ∅ 부터 h 를 거듭 적용하다가 지나온 사슬의 상한으로 건너뛰어 고정점 ℕ 에 닿는 것은 그 문단이 말하는 '가장 아래 원소에서 출발해 가장 작은 고정점에 이르는 h 의 반복'과 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 선택 없이(ZF)"
added: 2026-12-15
---

:::statement
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]]의 것, 상한 $\sup$, 최소 원소 $\min$은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것, $\operatorname{Ch}(P)$와 사슬 유계 보조정리는 [[chain-bounding-lemma|사슬 유계 보조정리]]의 것이다. [[function|함수]] $h : P \to P$와 $x \in P$에 대하여 $x$가 $h$의 **고정점**(fixed point)인 것은 정확히 $h(x) = x$일 때이다.

$(P, \preceq)$의 모든 사슬이 $(P, \preceq)$에서 상한을 갖는다고 하자. 다음이 성립한다.

1. (공집합이 아님) $\emptyset$은 사슬이므로 $\sup \emptyset$이 있고, $\sup \emptyset = \min P$이다. 따라서 $P \ne \emptyset$이다.
2. (**부르바키–비트 고정점 정리**, Bourbaki–Witt fixed point theorem) $h : P \to P$가 모든 $x \in P$에서 $x \preceq h(x)$를 만족하면 $h$는 고정점을 갖는다. 더 자세히, $f : \operatorname{Ch}(P) \to P$를 $f(C) = h(\sup C)$로 정하고 $U$를 사슬 유계 보조정리의 (1)의 사슬(함수 $g_f$에 대한 가장 큰 좋은 사슬)이라 하면 $\sup U$는 $h$의 고정점이다.
3. (주어진 원소 위의 고정점) (2)의 $h$와 $a \in P$에 대하여 $a \preceq x$인 $h$의 고정점 $x$가 있다.
:::

:::english
Let $(P, \preceq)$ be a partially ordered set with strict part $\prec$. Chains, suprema $\sup$, and least elements $\min$ are as defined earlier, and $\operatorname{Ch}(P)$ and the Chain Bounding Lemma are as in that lemma. For a function $h : P \to P$ and $x \in P$, $x$ is a **fixed point** of $h$ exactly when $h(x) = x$.

Suppose every chain of $(P, \preceq)$ has a supremum in $(P, \preceq)$. The following hold.

1. (Nonemptiness) Since $\emptyset$ is a chain, $\sup \emptyset$ exists and $\sup \emptyset = \min P$. Hence $P \ne \emptyset$.
2. (**Bourbaki–Witt fixed point theorem**) If $h : P \to P$ satisfies $x \preceq h(x)$ for every $x \in P$, then $h$ has a fixed point. More precisely, define $f : \operatorname{Ch}(P) \to P$ by $f(C) = h(\sup C)$, and let $U$ be the chain in item (1) of the Chain Bounding Lemma (the greatest good chain for the function $g_f$); then $\sup U$ is a fixed point of $h$.
3. (A fixed point above a given element) For $h$ as in (2) and $a \in P$, there is a fixed point $x$ of $h$ with $a \preceq x$.
:::

## 직관

$h$는 원소를 제자리에 두거나 위로 올리기만 합니다. 가장 작은 원소에서 출발해 $h$를 거듭 적용하면 값이 올라가거나 멈추는데, 몇 번을 적용해도 멈추지 않을 수 있습니다(예시 '멱집합에서 가장 작은 빠진 수를 더하는 함수'). 그때는 지금까지 지나온 값들(사슬)의 상한으로 건너뛰어 다시 $h$를 적용합니다. 모든 사슬이 상한을 갖는다는 가정은 이 건너뛰기가 늘 가능하다는 뜻입니다.

이렇게 "상한을 잡고 $h$를 적용하기"를 끝까지 하는 것이 [[chain-bounding-lemma|사슬 유계 보조정리]]의 $f(C) = h(\sup C)$입니다. 고정점이 없으면 이 $f$가 모든 사슬에 엄격한 상계를 주게 되어 사슬 유계 보조정리에 어긋납니다. 보조정리의 (1)이 가리키는 사슬 $U$에서는 $h$가 $\sup U$를 더 올리지 못하고, 그래서 $\sup U$가 고정점입니다.

가정 둘은 모두 필요합니다. 상한이 없는 사슬이 있으면 $h$가 끝없이 올라갈 수 있고(반례 'ℕ 위의 다음 수 함수'), $x \preceq h(x)$가 아니면 $h$가 원소를 아래로 돌려보내 맴돌 수 있습니다(반례 '두 원소를 맞바꾸는 함수'). 반면 $h$가 순서를 지킬 필요는 없습니다(확인 질문 '순서를 지키지 않는 함수 $h(1) = 3$, $h(2) = 2$, $h(3) = 3$에 이 정리를 쓸 수 있는가?').

## 증명

:::idea
$x \preceq h(x)$이고 $h(x) \ne x$이면 $x \prec h(x)$이므로, $h(\sup C) \ne \sup C$인 사슬 $C$에서는 $h(\sup C)$가 $C$의 엄격한 상계가 됩니다. 사슬 유계 보조정리의 (1)의 사슬 $U$에서는 그럴 수 없으므로 $h(\sup U) = \sup U$입니다.
:::

:::hint
$c \in C$이면 $c \preceq \sup C$입니다. $\sup C \prec h(\sup C)$와 이어 보세요.
:::

:::hint
(3)은 $Q = \{x \in P : a \preceq x\}$에 (2)를 씁니다. $Q$의 공집합인 사슬의 상한은 $Q$ 안에서 무엇인가요?
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "유계 보조정리 (n)"은 [[chain-bounding-lemma|사슬 유계 보조정리]]의 번호이다.

**1의 증명.** 사슬 (1)의 (i)에 의해 $\emptyset$은 사슬이므로 가정에 의해 $\emptyset$의 상한이 있다. 유계 (7)에 의해 $\emptyset$의 상한이 있으면 $P$의 최소 원소가 있고 $\sup \emptyset = \min P$이다. $\min P \in P$이므로 $P \ne \emptyset$이다.

**2의 증명.** 가정과 유계 (2)에 의해 $C \in \operatorname{Ch}(P)$마다 $\sup C$가 하나로 정해지므로, $\{(C, x) \in \operatorname{Ch}(P) \times P : x = h(\sup C)\}$는 $\operatorname{Ch}(P)$에서 $P$로의 함수이고 이것이 $f$이다. [[good-chain|좋은 사슬]]의 정의에 의해 좋은 사슬 $U$는 사슬이므로 $U \in \operatorname{Ch}(P)$이고, 유계 보조정리 (1)에 의해 $f(U) = h(\sup U)$는 $U$의 엄격한 상계가 아니다.

$s = \sup U$라 하고 $h(s) \ne s$라고 하자. 가정에 의해 $s \preceq h(s)$이므로 $s \prec h(s)$이다. $c \in U$이면 $s$가 $U$의 상계이므로 $c \preceq s$이고, 순서 (1)의 (iv)에 의해 $c \prec h(s)$이다. 따라서 $h(s) = f(U)$는 $U$의 엄격한 상계인데, 이는 앞 문단에 어긋난다. 따라서 $h(\sup U) = \sup U$이고 $\sup U$는 $h$의 고정점이다.

**3의 증명.** $Q = \{x \in P : a \preceq x\}$라 하고, 순서 (4)에 의해 $\preceq$를 $Q$로 제한한 순서로 $(Q, \preceq)$를 부분순서집합으로 본다.

먼저 $(Q, \preceq)$의 모든 사슬이 $(Q, \preceq)$에서 상한을 가짐을 보이자. $C$를 $(Q, \preceq)$의 사슬이라 하자. 사슬 (1)의 (iv)에 의해 $C$는 $(P, \preceq)$의 사슬이므로 $(P, \preceq)$에서의 상한 $s$가 있다.

- $C \ne \emptyset$인 경우: $c \in C$를 하나 잡으면 $a \preceq c$이고 $c \preceq s$이므로 추이성에 의해 $a \preceq s$, 곧 $s \in Q$이다. 유계 (8)의 (iii)에 의해 $s$는 $(Q, \preceq)$에서도 $C$의 상한이다.
- $C = \emptyset$인 경우: 반사성에 의해 $a \in Q$이고, $Q$의 정의에 의해 $a$는 $(Q, \preceq)$에서 $Q$의 하계이므로 $a$는 $Q$의 최소 원소이다. 유계 (7)을 $(Q, \preceq)$에 쓰면 $\emptyset$은 $(Q, \preceq)$에서 상한 $a$를 갖는다.

다음으로 $x \in Q$이면 $a \preceq x \preceq h(x)$이므로 $h(x) \in Q$이다. 따라서 $k = \{(x, h(x)) : x \in Q\}$는 $Q$에서 $Q$로의 함수이고, 모든 $x \in Q$에서 $x \preceq k(x)$이다. (2)를 $(Q, \preceq)$와 $k$에 쓰면 $k(x) = x$인 $x \in Q$가 있다. 이 $x$는 $h(x) = k(x) = x$이고 $a \preceq x$이다.
:::

## 예시와 반례

:::example[멱집합에서 가장 작은 빠진 수를 더하는 함수]
$(\mathscr{P}(\mathbb{N}), \subseteq)$([[partial-order|부분순서와 전순서]]의 (6)의 (iii))를 봅시다. 사슬 $\mathcal{C}$는 $\mathbb{N}$의 집합족이므로 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (ii)에 의해 합집합 $\bigcup \mathcal{C}$를 상한으로 갖습니다. $A \ne \mathbb{N}$이면 $\mathbb{N} - A$는 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]에 의해 최소 원소 $m_A$를 갖습니다. $h(A) = A \cup \{m_A\}$ ($A \ne \mathbb{N}$), $h(\mathbb{N}) = \mathbb{N}$으로 두면 모든 $A$에서 $A \subseteq h(A)$입니다.

$h$의 고정점은 $\mathbb{N}$ 하나뿐입니다. $A \ne \mathbb{N}$이면 $m_A \notin A$이고 $m_A \in h(A)$이므로 $h(A) \ne A$이기 때문입니다. 그런데 $\emptyset$에서 시작해 $h$를 차례로 적용하면 $\{1\}$, $\{1, 2\}$, $\{1, 2, 3\}$, …이 나오고 어느 것도 $\mathbb{N}$이 아닙니다. 실제로 정수 $n \ge 0$마다 $\mathbb{N} - \{1, \dots, n\}$의 원소는 $n$보다 큰 자연수이고([[finite-set|유한집합]]의 $\{1, \dots, n\}$은 $1$ 이상 $n$ 이하인 정수 전체), [[prime-number|소수]] 항목의 (Z1)에 의해 그런 수는 $n + 1$ 이상이므로 $m_{\{1, \dots, n\}} = n + 1$, 곧 $h(\{1, \dots, n\}) = \{1, \dots, n + 1\}$입니다. ($n = 0$이면 $\{1, \dots, 0\} = \emptyset$, $h(\emptyset) = \{1\}$입니다.) 또 $n + 1 \notin \{1, \dots, n\}$이므로 $\{1, \dots, n\} \ne \mathbb{N}$입니다. 고정점 $\mathbb{N}$은 이 사슬 $\{\emptyset, \{1\}, \{1, 2\}, \dots\}$의 상한으로 건너뛰어야 닿습니다.
:::

:::counterexample[ℕ 위의 다음 수 함수]
$(\mathbb{N}, \le)$([[partial-order|부분순서와 전순서]]의 (6)의 (i))에서 $h(n) = n + 1$이라 합시다. [[well-ordering-principle|정렬 원리]]의 (L3)에 의해 $n < n + 1$이므로 $n + 1$은 자연수이고, $n \le h(n)$이며 $h(n) \ne n$입니다. 따라서 $h$는 고정점을 갖지 않습니다.

이 부분순서집합에서 깨지는 가정은 "모든 사슬이 상한을 갖는다"입니다. $\le$가 전순서이므로 [[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (ii)에 의해 $\mathbb{N}$ 자신이 사슬인데, $u \in \mathbb{N}$이 $\mathbb{N}$의 상계라면 $u + 1 \le u$가 되어 (L3)의 $u < u + 1$과 정렬 원리의 (L1)에 어긋나므로 $\mathbb{N}$은 상계도 상한도 갖지 않습니다.
:::

:::counterexample[두 원소를 맞바꾸는 함수]
$P = \{1, 2\}$에 정수의 $\le$를 제한한 순서([[partial-order|부분순서와 전순서]]의 (4))를 주면 사슬은 $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$이고 상한은 차례로 $1$, $1$, $2$, $2$입니다([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (7)과 (4)). 곧 모든 사슬이 상한을 갖습니다. $h(1) = 2$, $h(2) = 1$이면 $h$는 고정점을 갖지 않습니다. 깨지는 가정은 $x \preceq h(x)$입니다. $h(2) = 1 < 2$이기 때문입니다.
:::

## 역사와 맥락

Incatasciato 와 Sanchez Terraf 는 사슬 유계 보조정리를 초른 보조정리와 부르바키–비트 고정점 정리의 공통 일반화라고 부르고(초록), Lang 이 이 고정점 정리를 써서 초른 보조정리를 증명한다고 적습니다(3절). 또 이 고정점 정리가 선택 공리 없이 증명된다는 점에서, 사슬 유계 보조정리가 선택 공리에 기대지 않는다는 것이 중요하다고 적습니다(3절).

## 확인 질문

:::check[순서를 지키지 않는 함수 $h(1) = 3$, $h(2) = 2$, $h(3) = 3$에 이 정리를 쓸 수 있는가?]
$P = \{1, 2, 3\}$에 정수의 $\le$를 제한한 순서를 주면 전순서이므로 모든 부분집합이 사슬이고, $\emptyset$의 상한은 최소 원소 $1$, 공집합이 아닌 부분집합의 상한은 그 최대 원소입니다([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (7)과 (4)). $1 \le 3$, $2 \le 2$, $3 \le 3$이므로 $x \le h(x)$입니다. 따라서 쓸 수 있고, 실제로 고정점은 $2$와 $3$입니다. $1 \le 2$이지만 $h(1) = 3 \le h(2) = 2$가 아니므로 $h$는 [[order-preserving-map|순서를 지키는 함수]]가 아닙니다. (3)의 고정점은 $a = 1$이나 $a = 2$이면 $2$나 $3$, $a = 3$이면 $3$입니다.
:::

:::check[$P$가 최대 원소 $M$을 가지면 $M$은 (2)의 $h$의 고정점인가?]
그렇습니다. 가정에 의해 $M \preceq h(M)$이고, $M$이 최대 원소이므로 $h(M) \preceq M$입니다. 반대칭성에 의해 $h(M) = M$입니다.
:::
