---
title: 부분순서의 예
title_en: Examples of Partial Orders
aliases: [나누어떨어짐 순서, divisibility order, examples of partially ordered sets]
kind: proposition
field: logic-foundations
msc: ["06A06"]
level: intro
summary: 자연수의 나누어떨어짐, 원소 셋인 집합의 공집합도 전체도 아닌 부분집합들, ℕ × ℕ 의 사전식 순서, 정의역이 유한집합인 부분함수들, 0 과 1 사이의 실수에서 상계·상한·최대 원소·극대 원소와 사슬의 상계를 계산한다.
requires: [set, subset, set-operations, cartesian-product, power-set, function, adding-or-removing-an-element, finite-set, natural-numbers-are-infinite, family-of-sets, even-and-odd, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, greatest-common-divisor, coprime-divisors-product-divides, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, extension-order-on-partial-functions, lexicographic-and-ordered-sum]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Orders 절, content/sets-functions-relations/relations/orders.tex:53–59 (⊆ 의 예), 61–70 (divisibility 의 예), 72–80 (extension relation on sequences)"
    checked: original
    note: "(1)의 (i)과 (iv)는 출처의 예(orders.tex:61–70)와 같다. 출처는 ℕ 위의 나누어떨어짐이 부분순서이고 2 ∤ 3, 3 ∤ 2 이므로 전순서가 아니며, ℤ 위에서는 1 | −1, −1 | 1 이지만 1 ≠ −1 이어서 반대칭적이 아니라고 적는다. (2)는 출처의 예(orders.tex:53–59: 𝒫({a, b}) 에서 {a} 와 {b} 가 ⊆ 로 비교 가능하지 않다)와 같은 집합 위의 순서를 쓰고, 이 항목은 원소 셋인 집합에서 공집합과 전체를 뺀 뒤 극대·극소 원소를 계산한다. (4)는 출처의 유한열의 'extension' 관계(orders.tex:72–80)와 같은 발상의 순서(앞부분을 늘려 가는 확장)를 부분함수에서 쓴다."
  - ref: sep-axiom-of-choice
    loc: "3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:431–463"
    checked: original
    note: "출처는 부분 선택함수들의 집합에 확장의 순서를 주고 그 극대 원소가 선택함수라고 적은 뒤(sep-ac.txt:431–447), 모든 사슬이 상계를 갖는 공집합이 아닌 부분순서집합이 극대 원소를 갖는다는 초른 보조정리를 진술한다(sep-ac.txt:449–463). (4)의 정의역이 유한집합인 부분함수들은 공집합이 아니고 극대 원소를 갖지 않으며, 상계를 갖지 않는 사슬을 가져서 이 진술의 가정 가운데 '모든 사슬이 상계를 갖는다' 가 성립하지 않는 예이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
부분순서, 제한한 순서, 전순서는 [[partial-order|부분순서와 전순서]], 상계, 상한, 최대 원소, 최소 원소, 극대 원소, 극소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 순서동형은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 부분함수와 $\operatorname{Par}(X, Y)$는 [[extension-order-on-partial-functions|부분함수의 확장 순서]], 사전식 순서 $\preceq_{\mathrm{lex}}$는 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 것이다. $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이고 $\mathbb{N} = \{1, 2, 3, \dots\}$이다. 다음이 성립한다.

1. (나누어떨어짐) $\mathbb{N}$ 위의 관계 $\{(a, b) \in \mathbb{N} \times \mathbb{N} : a \mid b\}$를 같은 기호 $\mid$로 쓴다.
   - (i) $\mid$는 $\mathbb{N}$ 위의 부분순서이고 전순서가 아니다. $2 \nmid 3$이고 $3 \nmid 2$이다.
   - (ii) $1$은 $(\mathbb{N}, \mid)$의 최소 원소이고, $(\mathbb{N}, \mid)$는 극대 원소를 갖지 않는다.
   - (iii) $(\mathbb{N}, \mid)$에서 $\{2, 3\}$의 상계 전체는 $\{u \in \mathbb{N} : 6 \mid u\}$이고, $\{2, 3\}$의 상한은 $6$이다. $\{2, 3\}$은 최대 원소를 갖지 않는다.
   - (iv) $\mathbb{Z}$ 위의 관계 $\{(a, b) \in \mathbb{Z} \times \mathbb{Z} : a \mid b\}$는 반사적이고 추이적이지만 반대칭적이 아니다. $1 \mid -1$이고 $-1 \mid 1$이며 $1 \ne -1$이다.
2. (원소 셋인 집합의 부분집합들) $X = \{1, 2, 3\}$이고
   $$
   \begin{aligned}
   \mathcal{A} = \{&A \in \mathscr{P}(X) : \\
   &A \ne \emptyset,\ A \ne X\}
   \end{aligned}
   $$
   에 $\subseteq$를 제한한 순서를 준다.
   - (i) $(\mathcal{A}, \subseteq)$의 극대 원소는 정확히 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$이고, $(\mathcal{A}, \subseteq)$는 최대 원소를 갖지 않는다.
   - (ii) $(\mathcal{A}, \subseteq)$의 극소 원소는 정확히 $\{1\}$, $\{2\}$, $\{3\}$이고, $(\mathcal{A}, \subseteq)$는 최소 원소를 갖지 않는다.
   - (iii) $\{\{1\}, \{2\}, \{3\}\}$은 $(\mathcal{A}, \subseteq)$에서 상계를 갖지 않는다. $(\mathscr{P}(X), \subseteq)$에서는 그 상한이 $X$이다.
3. ($\mathbb{N} \times \mathbb{N}$의 사전식 순서) $(\mathbb{N}, \le)$와 $(\mathbb{N}, \le)$의 사전식 순서 $\preceq_{\mathrm{lex}}$를 생각하고 $E = \{1\} \times \mathbb{N}$이라 하자.
   - (i) $\preceq_{\mathrm{lex}}$는 $\mathbb{N} \times \mathbb{N}$ 위의 전순서이다.
   - (ii) $E$의 상계 전체는 $\{(a, b) \in \mathbb{N} \times \mathbb{N} : 2 \le a\}$이고, $E$의 상한은 $(2, 1)$이다. $E$는 최대 원소를 갖지 않는다. $(2, 1)$보다 엄격하게 작은 원소 전체는 $E$이다.
   - (iii) $(a, b) \in \mathbb{N} \times \mathbb{N}$이면 $(a, b) \prec_{\mathrm{lex}} (a, b + 1)$이고 $(a, b) \prec_{\mathrm{lex}} w \prec_{\mathrm{lex}} (a, b + 1)$인 $w$는 없다. 한편 $w \prec_{\mathrm{lex}} (2, 1)$이면 $w \prec_{\mathrm{lex}} w' \prec_{\mathrm{lex}} (2, 1)$인 $w'$이 있다.
   - (iv) $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$는 $(\mathbb{N}, \le)$와 순서동형이 아니다.
4. (정의역이 유한집합인 부분함수들) $Y = \{0, 1\}$이고
   $$
   \begin{aligned}
   \mathcal{F} = \{&f \in \operatorname{Par}(\mathbb{N}, Y) : \\
   &\operatorname{dom} f \text{는 유한집합}\}
   \end{aligned}
   $$
   에 $\subseteq$를 제한한 순서를 준다. 자연수 $n$마다 $g_n = \{1, \dots, n\} \times \{0\}$이라 하자.
   - (i) $g_n \in \mathcal{F}$이고, $\{f \in \mathcal{F} : f = g_n \text{인 자연수 } n \text{이 있다}\}$는 $(\mathcal{F}, \subseteq)$의 사슬이며 $(\mathcal{F}, \subseteq)$에서 상계를 갖지 않는다.
   - (ii) $(\mathcal{F}, \subseteq)$는 공집합이 아니고 극대 원소를 갖지 않는다.
5. ($0$과 $1$ 사이의 실수) $P = \{x \in \mathbb{R} : 0 < x < 1\}$에 실수의 $\le$를 제한한 순서를 주고 $C = \{x \in P : \tfrac{1}{2} \le x\}$라 하자.
   - (i) $(P, \le)$는 전순서집합이고 $C$는 그 사슬이다. $C$는 $(P, \le)$에서 상계를 갖지 않는다.
   - (ii) $(\mathbb{R}, \le)$에서는 $C$의 상한이 $1$이고 $1 \notin P$이다.
   - (iii) $(P, \le)$는 극대 원소를 갖지 않는다.
:::

:::english
Partial orders, restricted orders, and total orders are as in the entry on partial orders; upper bounds, suprema, greatest, least, maximal, and minimal elements as in the entry on bounds; chains as in the entry on chains; order isomorphisms as in the entry on order-preserving maps; partial functions and $\operatorname{Par}(X, Y)$ as in the entry on the extension order; the lexicographic order $\preceq_{\mathrm{lex}}$ as in the entry on lexicographic order and ordered sum. $a \mid b$ is divisibility and $\mathbb{N} = \{1, 2, 3, \dots\}$. The following hold.

1. (Divisibility) We write the relation $\{(a, b) \in \mathbb{N} \times \mathbb{N} : a \mid b\}$ on $\mathbb{N}$ with the same symbol $\mid$.
   - (i) $\mid$ is a partial order on $\mathbb{N}$ and not a total order: $2 \nmid 3$ and $3 \nmid 2$.
   - (ii) $1$ is the least element of $(\mathbb{N}, \mid)$, and $(\mathbb{N}, \mid)$ has no maximal element.
   - (iii) In $(\mathbb{N}, \mid)$ the set of upper bounds of $\{2, 3\}$ is $\{u \in \mathbb{N} : 6 \mid u\}$, and the supremum of $\{2, 3\}$ is $6$. The set $\{2, 3\}$ has no greatest element.
   - (iv) The relation $\{(a, b) \in \mathbb{Z} \times \mathbb{Z} : a \mid b\}$ on $\mathbb{Z}$ is reflexive and transitive but not antisymmetric: $1 \mid -1$, $-1 \mid 1$, and $1 \ne -1$.
2. (Subsets of a three-element set) Let $X = \{1, 2, 3\}$ and give
   $$
   \begin{aligned}
   \mathcal{A} = \{&A \in \mathscr{P}(X) : \\
   &A \ne \emptyset,\ A \ne X\}
   \end{aligned}
   $$
   the restriction of $\subseteq$.
   - (i) The maximal elements of $(\mathcal{A}, \subseteq)$ are exactly $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, and $(\mathcal{A}, \subseteq)$ has no greatest element.
   - (ii) The minimal elements of $(\mathcal{A}, \subseteq)$ are exactly $\{1\}$, $\{2\}$, $\{3\}$, and $(\mathcal{A}, \subseteq)$ has no least element.
   - (iii) $\{\{1\}, \{2\}, \{3\}\}$ has no upper bound in $(\mathcal{A}, \subseteq)$. In $(\mathscr{P}(X), \subseteq)$ its supremum is $X$.
3. (Lexicographic order on $\mathbb{N} \times \mathbb{N}$) Consider the lexicographic order $\preceq_{\mathrm{lex}}$ of $(\mathbb{N}, \le)$ and $(\mathbb{N}, \le)$, and let $E = \{1\} \times \mathbb{N}$.
   - (i) $\preceq_{\mathrm{lex}}$ is a total order on $\mathbb{N} \times \mathbb{N}$.
   - (ii) The set of upper bounds of $E$ is $\{(a, b) \in \mathbb{N} \times \mathbb{N} : 2 \le a\}$, and the supremum of $E$ is $(2, 1)$. $E$ has no greatest element. The set of elements strictly below $(2, 1)$ is $E$.
   - (iii) If $(a, b) \in \mathbb{N} \times \mathbb{N}$, then $(a, b) \prec_{\mathrm{lex}} (a, b + 1)$ and there is no $w$ with $(a, b) \prec_{\mathrm{lex}} w \prec_{\mathrm{lex}} (a, b + 1)$. On the other hand, if $w \prec_{\mathrm{lex}} (2, 1)$, then there is $w'$ with $w \prec_{\mathrm{lex}} w' \prec_{\mathrm{lex}} (2, 1)$.
   - (iv) $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$ is not order-isomorphic to $(\mathbb{N}, \le)$.
4. (Partial functions with finite domain) Let $Y = \{0, 1\}$ and give
   $$
   \begin{aligned}
   \mathcal{F} = \{&f \in \operatorname{Par}(\mathbb{N}, Y) : \\
   &\operatorname{dom} f \text{ is finite}\}
   \end{aligned}
   $$
   the restriction of $\subseteq$. For each natural number $n$ let $g_n = \{1, \dots, n\} \times \{0\}$.
   - (i) $g_n \in \mathcal{F}$, and $\{f \in \mathcal{F} : f = g_n \text{ for some natural number } n\}$ is a chain of $(\mathcal{F}, \subseteq)$ with no upper bound in $(\mathcal{F}, \subseteq)$.
   - (ii) $(\mathcal{F}, \subseteq)$ is nonempty and has no maximal element.
5. (Real numbers between $0$ and $1$) Let $P = \{x \in \mathbb{R} : 0 < x < 1\}$ carry the restriction of the order $\le$ of the reals, and let $C = \{x \in P : \tfrac{1}{2} \le x\}$.
   - (i) $(P, \le)$ is a totally ordered set and $C$ is a chain of it. $C$ has no upper bound in $(P, \le)$.
   - (ii) In $(\mathbb{R}, \le)$ the supremum of $C$ is $1$, and $1 \notin P$.
   - (iii) $(P, \le)$ has no maximal element.
:::

## 직관

정수와 실수의 $\le$에서는 두 수가 늘 비교되고, 공집합이 아니고 위로 유계인 정수의 집합에는 최대 원소가 있습니다. 부분순서에서는 이런 익숙한 일들이 하나씩 깨집니다. 나누어떨어짐에서는 $2$와 $3$이 비교되지 않지만 둘의 상한 $6$이 있습니다((1)). 원소 셋인 집합의 부분집합들에서는 극대 원소가 셋이어서 최대 원소가 없습니다((2)). 사전식 순서는 전순서이지만 $(2, 1)$ 바로 앞의 원소가 없고, 그래서 $(\mathbb{N}, \le)$와 모양이 다릅니다((3)).

(4)와 (5)는 사슬이 상계를 갖지 않는 두 모양입니다. (4)에서는 사슬의 합집합이 있지만 고른 집합 $\mathcal{F}$ 밖으로 나가고, (5)에서는 상한 $1$이 있지만 $P$ 밖에 있습니다. 둘 다 극대 원소가 없습니다.

## 증명

:::idea
모든 계산은 정의를 펼친 것입니다. 최대 원소가 없다는 것은 극대 원소가 둘 이상이라는 것으로((2)), 상계가 없다는 것은 그 상계보다 엄격하게 큰 원소를 사슬에서 찾는 것으로((4), (5)) 보입니다. (3)의 (iv)는 순서동형사상이 최대 원소와 위로 유계를 옮긴다는 것과, 위로 유계인 자연수의 집합에 최대 원소가 있다는 것을 맞세워 봅니다.
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]], "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], "사전식 (n)"은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]], "확장 (n)"은 [[extension-order-on-partial-functions|부분함수의 확장 순서]], "실수 (n)"은 [[order-properties-of-reals|실수의 순서 성질]]의 번호이다.

**1의 증명.** (i) 반사성: $a = a \cdot 1$이므로 $a \mid a$이다. 추이성은 [[divisibility-is-transitive|나누어떨어짐의 추이성]]이다. 반대칭성: $a, b \in \mathbb{N}$이고 $a \mid b$, $b \mid a$라 하자. [[prime-number]]의 "자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$이다"에 의해 $a \le b$이고 $b \le a$이므로 [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $a = b$이다.

$2 \mid 3$이면 $3 = 2c$인 정수 $c$가 있어 $3$이 짝수가 되는데, $3 = 2 \cdot 1 + 1$은 홀수이고 [[even-and-odd|짝수와 홀수]]에 의해 짝수이면서 홀수인 정수는 없으므로 $2 \nmid 3$이다. $3 \mid 2$이면 위의 사실에 의해 $3 \le 2$인데 이것은 거짓이므로 $3 \nmid 2$이다. 따라서 $2$와 $3$은 비교 가능하지 않고 $\mid$는 전순서가 아니다.

(ii) 모든 $n \in \mathbb{N}$에서 $n = 1 \cdot n$이므로 $1 \mid n$이다. $n \in \mathbb{N}$이면 $2n \in \mathbb{N}$이고 $2n = n \cdot 2$이므로 $n \mid 2n$이며, $2n = n + n$이고 $0 < n$이므로 정렬 원리의 (Z7)에 의해 $n = 0 + n < n + n = 2n$, 곧 $n \ne 2n$이다. 따라서 $n$보다 엄격하게 큰 원소 $2n$이 있어 $n$은 극대 원소가 아니다.

(iii) $2$와 $3$의 양의 공약수 $d$는 위의 사실에 의해 $d \le 2$이고, $d = 2$는 $2 \nmid 3$이므로 아니다. 따라서 [[greatest-common-divisor|최대공약수]]는 $\gcd(2, 3) = 1$이다. $u \in \mathbb{N}$이 $\{2, 3\}$의 상계이면 $2 \mid u$, $3 \mid u$이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $6 \mid u$이다. 거꾸로 $6 \mid u$이면 $2 \mid 6$, $3 \mid 6$과 추이성에 의해 $2 \mid u$, $3 \mid u$이다. 따라서 상계 전체는 $\{u \in \mathbb{N} : 6 \mid u\}$이다. $6$은 그 원소이고 모든 상계 $u$에서 $6 \mid u$이므로 $6$은 상계 가운데 최소 원소, 곧 상한이다. $\{2, 3\}$의 최대 원소가 있다면 그것은 $2$나 $3$이고 다른 하나를 나누어야 하는데, (i)에 의해 그렇지 않다.

(iv) 정수 $a$에서 $a = a \cdot 1$이므로 반사적이고, 추이성은 같은 항목이다. $-1 = 1 \cdot (-1)$이고 $1 = (-1)(-1)$이므로 $1 \mid -1$이고 $-1 \mid 1$이다. $1 \ne -1$이므로 반대칭적이 아니다.

**2의 증명.** $X$의 부분집합은 $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $X$의 여덟 개이므로 $\mathcal{A}$의 원소는 원소가 하나인 셋과 원소가 둘인 셋이다.

(i) $\{1, 2\} \subseteq B$이고 $B \in \mathcal{A}$이면 $B \subseteq X$이고 $B \ne X$이므로 $3 \notin B$이고, 따라서 $B = \{1, 2\}$이다. 곧 $\{1, 2\}$보다 엄격하게 큰 원소가 없으므로 극대 원소이다. $\{1, 3\}$, $\{2, 3\}$도 같다. 원소가 하나인 $\{i\}$는 $\{i\}$를 포함하는 원소가 둘인 집합보다 엄격하게 작으므로 극대 원소가 아니다. 최대 원소가 있다면 유계 (3)의 (i)에 의해 극대 원소는 그것 하나뿐이어야 하는데 극대 원소가 셋이므로 최대 원소는 없다.

(ii) $B \subseteq \{1\}$이고 $B \in \mathcal{A}$이면 $B \ne \emptyset$이므로 $B = \{1\}$이다. 따라서 $\{1\}$, $\{2\}$, $\{3\}$은 극소 원소이다. 원소가 둘인 집합은 자기 안의 원소 하나인 집합보다 엄격하게 크므로 극소 원소가 아니다. 극소 원소가 셋이므로 같은 까닭으로 최소 원소는 없다.

(iii) $U \in \mathcal{A}$가 상계이면 $\{1\}, \{2\}, \{3\} \subseteq U$이므로 $X \subseteq U$, 곧 $U = X$가 되어 $U \notin \mathcal{A}$에 어긋난다. $(\mathscr{P}(X), \subseteq)$에서는 유계 (10)의 (ii)에 의해 상한이 $\bigcup \{\{1\}, \{2\}, \{3\}\} = X$이다.

**3의 증명.** (i) 순서 (6)의 (i)에 의해 $(\mathbb{N}, \le)$는 전순서집합이므로 사전식 (2)의 (i)이다.

(ii) $(a, b)$가 $E$의 상계라 하자. $a = 1$이면 $(1, b + 1) \in E$이고 $b < b + 1$이므로 사전식 (1)에 의해 $(a, b) \prec_{\mathrm{lex}} (1, b + 1)$이 되어 상계가 아니다. 따라서 $a \ne 1$이고 $a \in \mathbb{N}$이므로 $2 \le a$이다. 거꾸로 $2 \le a$이면 $1 < a$이므로 사전식 (3)의 (ii)에 의해 $E$의 모든 원소가 $(a, b)$보다 엄격하게 작다. 상계 가운데 $(2, 1)$은 최소 원소이다. 상계 $(a, b)$가 $2 < a$이면 $(2, 1) \prec_{\mathrm{lex}} (a, b)$이고, $a = 2$이면 $1 \le b$이므로 $(2, 1) \preceq_{\mathrm{lex}} (2, b)$이기 때문이다. 따라서 $\sup E = (2, 1)$이다. $(2, 1) \notin E$이므로 유계 (4)에 의해 $E$는 최대 원소를 갖지 않는다. 마지막으로 $(a, b) \prec_{\mathrm{lex}} (2, 1)$이면 사전식 (1)에 의해 $a < 2$이거나 "$a = 2$이고 $b < 1$"인데 뒤의 것은 $b \in \mathbb{N}$이므로 불가능하고, $a < 2$는 $a = 1$이다. 거꾸로 $E$의 원소는 상계 $(2, 1)$과 같지 않으므로 그보다 엄격하게 작다.

(iii) $b < b + 1$이므로 $(a, b) \prec_{\mathrm{lex}} (a, b + 1)$이다. $w = (c, d)$가 그 사이에 있다면 사전식 (1)에 의해 $a \le c \le a$이므로 $c = a$이고 $b < d < b + 1$인 정수 $d$가 있어야 하는데 그런 정수는 없다([[prime-number]]의 (Z1)에 의해 $b < d$이면 $b + 1 \le d$이고, 정렬 원리의 (L1)에 의해 이것은 $d < b + 1$과 함께 성립하지 않는다). $w \prec_{\mathrm{lex}} (2, 1)$이면 (ii)에 의해 $w = (1, b)$ 꼴이고 $w' = (1, b + 1)$이 $w \prec_{\mathrm{lex}} w'$이며 $w' \in E$이므로 $w' \prec_{\mathrm{lex}} (2, 1)$이다.

(iv) $f$가 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$에서 $(\mathbb{N}, \le)$로의 순서동형사상이라 하자. (ii)에 의해 $E$는 공집합이 아니고 위로 유계이므로, [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (ii)에 의해 $f(E) \subseteq \mathbb{N}$은 공집합이 아니고 $(\mathbb{N}, \le)$에서 위로 유계이다. 유계 (9)의 (i)과 정렬 원리의 (4)에 의해 $f(E)$는 최대 원소를 갖고, 그것은 어떤 $m \in E$의 상 $f(m)$이다. 같은 (6)의 (ii)에 의해 $m$은 $E$의 최대 원소인데, 이것은 (ii)에 어긋난다.

**4의 증명.** (i) $g_n$은 $\{1, \dots, n\}$에서 $Y$로의 함수이므로 확장 (1)의 (ii)에 의해 부분함수이고 정의역 $\{1, \dots, n\}$은 [[finite-set|유한집합]]이다. 사슬이라는 것은 $m \le n$이면 $g_m \subseteq g_n$이고 자연수의 $\le$가 전순서라는 데서 나온다. $h \in \mathcal{F}$가 이 사슬의 상계라 하자. 자연수 $x$마다 $g_x \subseteq h$이므로 확장 (2)에 의해 $x \in \operatorname{dom} g_x \subseteq \operatorname{dom} h$이다. 곧 $\mathbb{N} \subseteq \operatorname{dom} h$이고 [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]에 의해 $\operatorname{dom} h$는 무한집합이 되어 $h \in \mathcal{F}$에 어긋난다.

(ii) $\emptyset \in \mathcal{F}$이다(확장 (1)의 (i)). $f \in \mathcal{F}$라 하자. $\operatorname{dom} f$는 유한집합이고 $\mathbb{N}$은 무한집합이므로 $\operatorname{dom} f \ne \mathbb{N}$이고, $x \in \mathbb{N} - \operatorname{dom} f$가 있다. $\{(x, 0)\}$은 $\{x\}$에서 $Y$로의 함수이므로 확장 (1)의 (ii)에 의해 부분함수이고, $\operatorname{dom} f \cap \{x\} = \emptyset$이므로 $f$와 서로 맞는다. 확장 (4)의 (i)에 의해 $f' = f \cup \{(x, 0)\}$은 부분함수이고 $\operatorname{dom} f' = \operatorname{dom} f \cup \{x\}$이다. $f \subseteq f'$이고 $(x, 0) \in f'$, $(x, 0) \notin f$이므로 $f \ne f'$이다. $\operatorname{dom} f'$은 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 유한집합이다. 곧 $f' \in \mathcal{F}$는 $f$보다 엄격하게 크므로 $f$는 극대 원소가 아니다.

**5의 증명.** (i) 순서 (6)의 (ii)와 (4)에 의해 $(P, \le)$는 전순서집합이고, 그 부분집합 $C$는 사슬이다. $u \in P$가 $C$의 상계라 하자. $0 < \tfrac{1}{2} < 1$이므로 $\tfrac{1}{2} \in C$이고 $\tfrac{1}{2} \le u$이다. $u < 1$이므로 실수 (8)에 의해 $v = \tfrac{u + 1}{2}$은 $u < v < 1$을 만족하고, $0 < \tfrac{1}{2} \le u < v$이므로 $v \in C$이다. $v \le u$이어야 하는데 $u < v$이므로 실수 (1)의 (i)에 어긋난다.

(ii) $C$의 원소는 $1$보다 작으므로 $1$은 $C$의 상계이다. $s < 1$인 상계 $s$가 있다면, $\tfrac{1}{2} \in C$이므로 $\tfrac{1}{2} \le s$이고 $0 < s < 1$이어서 $s \in P$가 되어 (i)에 어긋난다. 따라서 $1$은 상계 가운데 가장 작다([[upper-bound-and-supremum]]의 상한). 유계 (9)의 (ii)에 의해 이것은 $(\mathbb{R}, \le)$에서의 이 항목의 뜻의 상한과 같다. $1 < 1$이 아니므로 $1 \notin P$이다.

(iii) $x \in P$이면 실수 (8)에 의해 $x < \tfrac{x + 1}{2} < 1$이고 $0 < x$이므로 $\tfrac{x + 1}{2} \in P$는 $x$보다 엄격하게 크다. 따라서 $x$는 극대 원소가 아니다.
:::

## 예시와 반례

:::example[나누어떨어짐에서 $\{4, 6\}$의 상계와 하계]
$(\mathbb{N}, \mid)$에서 $12$는 $4 \mid 12$, $6 \mid 12$이므로 $\{4, 6\}$의 상계입니다. $24$, $36$도 상계입니다. $\{4, 6\}$의 하계는 $4$와 $6$을 모두 나누는 자연수, 곧 양의 공약수이고 그것은 $1$과 $2$입니다. $1 \mid 2$이므로 하계 가운데 최대 원소 $2$가 하한입니다. 하한 $2$는 $\{4, 6\}$에 속하지 않습니다.
:::

## 확인 질문

:::check[(2)의 $\mathcal{A}$에 $\emptyset$을 다시 넣은 $\mathcal{A} \cup \{\emptyset\}$에서 최소 원소와 최대 원소는 있는가?]
$\emptyset$은 모든 원소에 포함되므로 최소 원소입니다. 극대 원소는 여전히 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$ 셋이므로(새 원소 $\emptyset$은 $\{1\}$보다 엄격하게 작습니다) 최대 원소는 없습니다.
:::

:::check[(5)의 $P$ 대신 $P' = \{x \in \mathbb{R} : 0 < x \le 1\}$을 쓰면 $C' = \{x \in P' : \tfrac{1}{2} \le x\}$는 $P'$ 안에 상계를 갖는가?]
갖습니다. $1 \in P'$이고 $C'$의 모든 원소가 $1$ 이하이므로 $1$은 상계이고, $1 \in C'$이므로 $C'$의 최대 원소이기도 합니다. 상한 $1$이 부분집합 $P'$에 속하면 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (8)의 (iii)에 의해 $(P', \le)$에서도 상한입니다.
:::
