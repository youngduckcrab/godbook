---
title: 정렬집합
title_en: Well-Ordered Set
aliases: [정렬 순서, 정렬, 정렬할 수 있다, 정렬 가능, 다음 원소, 극한 원소, well-ordered set, well-order, well-ordering, well-orderable, successor element, limit element]
kind: definition
field: logic-foundations
msc: ["06A05"]
level: intro
summary: 공집합이 아닌 모든 부분집합이 최소 원소를 갖는 전순서를 정렬 순서라 하고, 최소 원소만 요구해도 전순서가 된다는 것, 엄격한 꼴의 정의와의 일치, 부분집합과 순서동형과 단사로 정렬을 옮기는 것, 다음 원소와 극한 원소로 원소를 세 갈래로 나누는 것, 자연수의 정렬과 유한 전순서를 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, image-and-preimage, equal-cardinality, finite-set, adding-or-removing-an-element, subset-of-finite-set, mathematical-induction, natural-numbers-are-infinite, even-and-odd, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, comparing-cardinalities, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map]
sources:
  - ref: open-logic-project-text
    loc: "Well-Orderings 절, content/set-theory/ordinals/wo.tex:10–19 (Definition, well-orders), 24–27 (Problem), 32–45 (Proposition wo:strictorder); Order-Isomorphisms 절, content/set-theory/ordinals/iso.tex:11–13 (well-ordering ⟨A, <⟩); The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:21–39 (0 을 맨 뒤로 옮긴 순서); Successor and Limit Ordinals 절, content/set-theory/ordinals/opps.tex:11–17 (successor, limit ordinal); Cardinals as Ordinals 절, content/set-theory/cardinals/cardsasords.tex:18–22 ('can be well-ordered'); Comparability and Hartogs' Lemma 절, content/set-theory/choice/hartogs.tex:69–74 (단사로 정한 순서); Trees 절, content/sets-functions-relations/relations/trees.tex:44–47 (least element, well-ordered by ≤)"
    checked: original
    note: "출처는 '< 가 A 를 정렬한다'를 '< 가 연결되어 있고(모든 a, b ∈ A 에서 a < b, a = b, b < a 가운데 하나), A 의 공집합이 아닌 부분집합마다 <-극소 원소가 있다'로 정의하고(wo.tex:10–19), 그러면 공집합이 아닌 부분집합마다 <-최소 원소가 하나 있고 < 가 비반사적·비대칭적·추이적이라는 것을 증명한다(wo.tex:32–45). 이 항목은 부분순서 ⪯ 로 '전순서이고 공집합이 아닌 부분집합마다 최소 원소가 있다'를 정의로 두고, 출처의 정의가 그 엄격한 부분과 같은 것임을 (2)로 증명한다. 출처의 Trees 절(trees.tex:44–47)은 부분순서 ≤ 에서 최소 원소를 정의하고 '공집합이 아닌 모든 부분집합이 최소 원소를 가지면 ≤ 로 정렬된다'고 적는데, 전순서를 조건에 넣지 않은 이 꼴은 이 항목의 (1)의 가정과 같다. (2)의 비반사성 증명은 출처와 같이 {a} 를 쓰고, 추이성은 출처가 '{a, b, c} 가 <-최소 원소를 가지므로 a < c' 라고 적는 곳을 a = c 와 c < a 의 두 경우로 나누어 적은 것이다. (2)의 'm 은 최소 원소이다'는 출처 Proposition 의 첫 부분과 같은 내용이다. '정렬할 수 있다'는 출처 cardsasords.tex:18–22 의 'A can be well-ordered' 는 'A 를 정렬하는 관계가 있다'는 뜻이라는 설명과 같은 뜻이다. (5)의 (ii)는 출처 hartogs.tex:69–74 가 단사 f : A → β 로 A 위의 순서 {(a, b) ∈ A × A : f(a) ∈ f(b)} 를 정해 A 를 정렬하는 것과 같은 발상이다(출처는 β 가 서수일 때). 출처의 '다음'(successor)과 '극한'(limit)은 폰 노이만 서수 α 에 대한 것으로, α 의 다음 서수를 α ∪ {α} 로 정의하고 극한 서수를 '공집합도 아니고 다음 서수도 아닌 서수'로 정의한다(opps.tex:11–17). 이 항목은 정렬집합의 원소에 대해 순서만으로 정의하고, (6)의 (ii)가 출처의 세 갈래(공집합, 다음 서수, 극한 서수)와 같은 나눔이다. 출처는 idea.tex 에서 자연수의 보통 순서, 0 을 맨 뒤로 옮긴 순서, 짝수 뒤에 홀수를 둔 순서를 보이고(idea.tex:8–62), wo.tex:24–27 의 문제로 이 셋이 정렬임을 확인하게 한다. 예시 '맨 뒤에 1을 둔 실수의 집합'의 순서는 출처의 '0 을 맨 뒤로 옮긴 순서'(idea.tex:21–39, 끝없이 이어지는 열 뒤에 원소 하나)와 같은 모양이고, 첫째 확인 질문의 집합(짝수인 자연수 전체)은 출처의 셋째 순서의 앞부분(짝수 전체)과 같은 집합이다."
  - ref: sep-settheory-early
    loc: "2. Consolidation 절, 'The study of the transfinite ordinals directed Cantor’s attention' 로 시작하는 문단"
    checked: original
    note: "출처는 '< 가 전순서이고 S 의 모든 부분집합이 < 에 대해 가장 작은 원소를 가질 때' S 가 < 로 정렬된다고 적는다. 공집합은 가장 작은 원소를 갖지 않으므로 이 항목은 '공집합이 아닌 모든 부분집합'으로 쓴다. 출처는 보통 순서의 실수는 정렬되지 않는다(열린구간을 보라)고, N 이 가장 단순한 무한 정렬집합이라고 적는다. (7)의 (ii)는 실수에 대해 정수 전체를 부분집합으로 쓰고, 반례 '0 이상인 실수 전체'는 출처가 가리키는 열린구간과 같은 발상이다. 출처는 칸토어가 자연수를 다시 늘어놓아 순서형 ω + 1, ω + 2, … 에 맞출 수 있었다고 적고(예: ω·3), 예시 '맨 뒤에 1을 둔 실수의 집합'의 순서는 ω + 1 꼴과 같은 모양이다. 역사와 맥락 절의 두 문장은 이 문단의 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
부분순서집합, 그 엄격한 부분 $\prec$, 전순서, 제한한 순서, 거꾸로 된 순서는 [[partial-order|부분순서와 전순서]]의 것이고, 최소 원소·최대 원소·상계는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이며, $C \subseteq P$와 $a \in P$에 대한 $C_{\prec a} = \{x \in C : x \prec a\}$와 $C_{\preceq a}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다. 순서를 지키는 함수와 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다.

**정렬집합.** 집합 $W$ 위의 부분순서 $\preceq$가 **정렬 순서**(well-order)인 것은 정확히 $\preceq$가 전순서이고 $W$의 공집합이 아닌 모든 부분집합이 최소 원소를 가질 때이다. 이때 $\preceq$가 $W$를 **정렬한다**(well-orders)고 하고, $(W, \preceq)$를 **정렬집합**(well-ordered set)이라 한다. 집합 $X$를 **정렬할 수 있다**(well-orderable)는 것은 정확히 $X$ 위의 정렬 순서가 있을 때이다. 여기서 "정렬"은 정수론 입문에서 소수를 크기순으로 늘어놓은 열을 "정렬된 열"이라 할 때의 뜻과 다르다.

**다음 원소와 극한 원소.** $(W, \preceq)$가 정렬집합이고 $a \in W$라 하자.

- $a \prec x$인 $x \in W$가 있으면 $\{x \in W : a \prec x\}$는 $W$의 공집합이 아닌 부분집합이므로 최소 원소를 갖는다. 이 최소 원소를 $a$의 **다음 원소**(successor)라 한다. $a \prec x$인 $x \in W$가 없으면 $a$의 다음 원소는 정하지 않는다.
- $a$가 **극한 원소**(limit element)인 것은 정확히 $W_{\prec a}$가 공집합이 아니고 최대 원소를 갖지 않을 때이다.

다음이 성립한다.

1. (최소 원소만 요구해도 된다) $(P, \preceq)$가 부분순서집합이고 $P$의 공집합이 아닌 모든 부분집합이 최소 원소를 가지면 $\preceq$는 전순서이고, 따라서 정렬 순서이다.
2. (엄격한 꼴) $A$가 집합이고 $R$이 $A$ 위의 관계이며 다음 두 조건을 만족한다고 하자.
   - (가) $x \ne y$인 모든 $x, y \in A$에 대하여 $x R y$이거나 $y R x$이다.
   - (나) $A$의 공집합이 아닌 모든 부분집합 $E$에 $x R m$인 $x \in E$가 없는 $m \in E$가 있다.

   그러면 $R$은 엄격한 전순서이고, [[partial-order|부분순서와 전순서]]의 (2)의 $R^{+}$는 $A$ 위의 정렬 순서이며 그 엄격한 부분은 $R$이다. 또 (나)의 $m$은 $(A, R^{+})$에서 $E$의 최소 원소이다. 거꾸로 $\preceq$가 $W$ 위의 정렬 순서이면 그 엄격한 부분 $\prec$는 $A = W$, $R = \prec$로 둔 (가)와 (나)를 만족한다.
3. (작은 경우와 최소 원소) 공집합과 공집합 위의 관계 $\emptyset$의 쌍 $(\emptyset, \emptyset)$은 정렬집합이다. 원소가 하나인 집합 $\{a\}$ 위의 관계 $\{(a, a)\}$는 정렬 순서이다. $(W, \preceq)$가 정렬집합이면 다음이 성립한다.
   - (i) $W$의 공집합이 아닌 부분집합 $E$의 최소 원소는 하나뿐이고 $\min E$로 쓴다. 특히 $W \ne \emptyset$이면 $\min W$가 있다.
   - (ii) $a \in W$에 대하여 $W_{\prec a} = \emptyset$인 것은 정확히 $a = \min W$일 때이다.
4. (부분집합) $(W, \preceq)$가 정렬집합이고 $Q \subseteq W$이면, 제한한 순서 $(Q, \preceq)$는 정렬집합이고, $Q$의 공집합이 아닌 부분집합의 최소 원소는 $(Q, \preceq)$에서 정하나 $(W, \preceq)$에서 정하나 같다.
5. (정렬을 옮기기)
   - (i) $(W, \preceq_1)$이 정렬집합이고 부분순서집합 $(Q, \preceq_2)$가 $(W, \preceq_1)$과 순서동형이면 $(Q, \preceq_2)$도 정렬집합이다.
   - (ii) (당겨 오기) $(W, \preceq)$가 정렬집합이고 $X$가 집합이며 $f : X \to W$가 단사이면
     $$
     \begin{aligned}
     R_f = \{&(x, y) \in X \times X : \\
     &f(x) \preceq f(y)\}
     \end{aligned}
     $$
     는 $X$ 위의 정렬 순서이고, $x, y \in X$에서 $x$가 $R_f$의 엄격한 부분으로 $y$보다 작은 것은 정확히 $f(x) \prec f(y)$일 때이며, $f$를 상 $f(X)$로의 함수 $f : X \to f(X)$로 보면 이것은 $(X, R_f)$에서 $(f(X), \preceq)$로의 순서동형사상이다.
   - (iii) (보내기) $(W, \preceq)$가 정렬집합이고 $X$가 집합이며 $g : W \to X$가 단사라 하자. $S = g(W)$로 두고 $g^{-1} : S \to W$를 전단사 $g : W \to S$의 역함수라 하면, $\{(u, v) \in S \times S : g^{-1}(u) \preceq g^{-1}(v)\}$는 $S$ 위의 정렬 순서이고 $g : W \to S$는 $(W, \preceq)$에서 이 순서를 준 $S$로의 순서동형사상이다.
   - (iv) $X$, $Y$가 집합이고 [[comparing-cardinalities|크기의 비교]]의 뜻으로 $|X| \le |Y|$이며 $Y$를 정렬할 수 있으면 $X$도 정렬할 수 있다. 특히 $|X| = |Y|$이고 $Y$를 정렬할 수 있으면 $X$도 정렬할 수 있다.
6. (다음 원소와 극한 원소) $(W, \preceq)$가 정렬집합이고 $a \in W$라 하자.
   - (i) $a \prec x$인 $x \in W$가 있는 것은 정확히 $a$가 $W$의 최대 원소가 아닐 때이다. 이때 $a$의 다음 원소 $c$에 대하여 $a \prec c$이고, $a \prec x \prec c$인 $x \in W$는 없으며, $W_{\prec c} = W_{\preceq a}$이다.
   - (ii) 다음 셋 가운데 정확히 하나가 성립한다. (가) $a = \min W$이다. (나) $a$는 어떤 $b \in W$의 다음 원소이다. (다) $a$는 극한 원소이다. 또 (나)가 성립하는 것은 정확히 $W_{\prec a}$가 공집합이 아니고 최대 원소를 가질 때이고, 그때 $a$를 다음 원소로 갖는 $b$는 $\max W_{\prec a}$ 하나뿐이다.
7. (이미 있는 순서)
   - (i) $(\mathbb{N}, \le)$([[partial-order|부분순서와 전순서]]의 (6)의 (i))는 정렬집합이다. 이것은 [[well-ordering-principle|정렬 원리]]의 2번 명제를 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (9)의 (i)로 옮겨 읽은 것이다. $(\mathbb{N}, \le)$에서 $\min \mathbb{N} = 1$이고, $\mathbb{N}$은 최대 원소를 갖지 않으며, 자연수 $n$의 다음 원소는 $n + 1$이고, $\mathbb{N}_{< n} = \{1, \dots, n - 1\}$([[finite-set]]의 기호. $n = 1$이면 공집합)이며, 극한 원소는 없다.
   - (ii) $(\mathbb{Z}, \le)$와 $(\mathbb{R}, \le)$([[partial-order|부분순서와 전순서]]의 (6)의 (ii))는 정렬집합이 아니다. $\mathbb{Z}$의 부분집합 $\mathbb{Z}$ 자신과 $\mathbb{R}$의 부분집합 $\mathbb{Z}$가 최소 원소를 갖지 않는다.
   - (iii) 전순서집합 $(P, \preceq)$의 공집합이 아닌 [[finite-set|유한]] 부분집합은 최소 원소를 갖는다. 따라서 $P$가 유한집합이면 $\preceq$는 정렬 순서이다.
:::

:::english
Partially ordered sets, the strict part $\prec$, total orders, restricted orders, and reverse orders are as defined earlier; least and greatest elements and upper bounds are as for partially ordered sets; for $C \subseteq P$ and $a \in P$, $C_{\prec a} = \{x \in C : x \prec a\}$ and $C_{\preceq a}$ are as for chains and initial segments. Order-preserving maps and order isomorphisms are as defined earlier.

**Well-ordered sets.** A partial order $\preceq$ on a set $W$ is a **well-order** exactly when $\preceq$ is a total order and every nonempty subset of $W$ has a least element. We then say that $\preceq$ **well-orders** $W$ and call $(W, \preceq)$ a **well-ordered set**. A set $X$ is **well-orderable** exactly when there is a well-order on $X$. Here "well-order" has a different meaning from the "ordered" list of primes arranged by size in elementary number theory.

**Successors and limit elements.** Let $(W, \preceq)$ be a well-ordered set and $a \in W$.

- If there is $x \in W$ with $a \prec x$, then $\{x \in W : a \prec x\}$ is a nonempty subset of $W$ and so has a least element; this least element is called the **successor** of $a$. If there is no $x \in W$ with $a \prec x$, no successor of $a$ is defined.
- $a$ is a **limit element** exactly when $W_{\prec a}$ is nonempty and has no greatest element.

The following hold.

1. (Least elements suffice) If $(P, \preceq)$ is a partially ordered set in which every nonempty subset has a least element, then $\preceq$ is a total order and hence a well-order.
2. (Strict form) Let $A$ be a set and $R$ a relation on $A$ satisfying:
   - (a) for all $x, y \in A$ with $x \ne y$, $x R y$ or $y R x$;
   - (b) every nonempty subset $E$ of $A$ contains an $m$ such that no $x \in E$ satisfies $x R m$.

   Then $R$ is a strict total order, the relation $R^{+}$ from (2) of partial orders is a well-order on $A$, and its strict part is $R$. Moreover, the $m$ in (b) is the least element of $E$ in $(A, R^{+})$. Conversely, if $\preceq$ is a well-order on $W$, then its strict part $\prec$ satisfies (a) and (b) with $A = W$ and $R = \prec$.
3. (Small cases and least elements) The pair $(\emptyset, \emptyset)$ of the empty set and the empty relation on it is a well-ordered set. On a one-element set $\{a\}$, the relation $\{(a, a)\}$ is a well-order. If $(W, \preceq)$ is a well-ordered set, then:
   - (i) a nonempty subset $E$ of $W$ has exactly one least element, written $\min E$; in particular, $\min W$ exists if $W \ne \emptyset$;
   - (ii) for $a \in W$, $W_{\prec a} = \emptyset$ exactly when $a = \min W$.
4. (Subsets) If $(W, \preceq)$ is a well-ordered set and $Q \subseteq W$, then the restricted order $(Q, \preceq)$ is a well-ordered set, and the least element of a nonempty subset of $Q$ is the same whether computed in $(Q, \preceq)$ or in $(W, \preceq)$.
5. (Transferring well-orders)
   - (i) If $(W, \preceq_1)$ is a well-ordered set and a partially ordered set $(Q, \preceq_2)$ is order-isomorphic to $(W, \preceq_1)$, then $(Q, \preceq_2)$ is a well-ordered set.
   - (ii) (Pulling back) If $(W, \preceq)$ is a well-ordered set, $X$ is a set, and $f : X \to W$ is injective, then
     $$
     \begin{aligned}
     R_f = \{&(x, y) \in X \times X : \\
     &f(x) \preceq f(y)\}
     \end{aligned}
     $$
     is a well-order on $X$; for $x, y \in X$, $x$ is below $y$ in the strict part of $R_f$ exactly when $f(x) \prec f(y)$; and $f$, regarded as a map $f : X \to f(X)$ onto its image, is an order isomorphism from $(X, R_f)$ to $(f(X), \preceq)$.
   - (iii) (Pushing forward) Let $(W, \preceq)$ be a well-ordered set, $X$ a set, and $g : W \to X$ injective. Put $S = g(W)$ and let $g^{-1} : S \to W$ be the inverse of the bijection $g : W \to S$. Then $\{(u, v) \in S \times S : g^{-1}(u) \preceq g^{-1}(v)\}$ is a well-order on $S$, and $g : W \to S$ is an order isomorphism from $(W, \preceq)$ to $S$ with this order.
   - (iv) If $X$ and $Y$ are sets with $|X| \le |Y|$ in the sense of comparing cardinalities and $Y$ is well-orderable, then $X$ is well-orderable. In particular, if $|X| = |Y|$ and $Y$ is well-orderable, so is $X$.
6. (Successors and limit elements) Let $(W, \preceq)$ be a well-ordered set and $a \in W$.
   - (i) There is $x \in W$ with $a \prec x$ exactly when $a$ is not the greatest element of $W$. In that case the successor $c$ of $a$ satisfies $a \prec c$, there is no $x \in W$ with $a \prec x \prec c$, and $W_{\prec c} = W_{\preceq a}$.
   - (ii) Exactly one of the following holds: (a) $a = \min W$; (b) $a$ is the successor of some $b \in W$; (c) $a$ is a limit element. Moreover, (b) holds exactly when $W_{\prec a}$ is nonempty and has a greatest element, and then the only $b$ whose successor is $a$ is $\max W_{\prec a}$.
7. (Orders already present)
   - (i) $(\mathbb{N}, \le)$ is a well-ordered set; this is the well-ordering principle (statement 2) read through (9)(i) of bounds in partially ordered sets. In $(\mathbb{N}, \le)$, $\min \mathbb{N} = 1$, $\mathbb{N}$ has no greatest element, the successor of a natural number $n$ is $n + 1$, $\mathbb{N}_{< n} = \{1, \dots, n - 1\}$ (empty when $n = 1$), and there are no limit elements.
   - (ii) $(\mathbb{Z}, \le)$ and $(\mathbb{R}, \le)$ are not well-ordered sets: the subset $\mathbb{Z}$ of $\mathbb{Z}$ and the subset $\mathbb{Z}$ of $\mathbb{R}$ have no least element.
   - (iii) Every nonempty finite subset of a totally ordered set $(P, \preceq)$ has a least element. Hence if $P$ is a finite set, then $\preceq$ is a well-order.
:::

## 직관

정렬집합은 "어디서부터 세기 시작해도 맨 앞이 있는" 줄입니다. 줄에서 아무 사람들을 골라 모으면, 그 무리 안에서 가장 앞에 선 사람이 늘 한 명 있습니다. 비유의 "아무 사람들을 골라 모은다"가 정의의 "공집합이 아닌 모든 부분집합"에, "가장 앞에 선 사람"이 "최소 원소"에 해당합니다. 자연수의 줄 $1, 2, 3, \dots$이 그런 줄이고, 그 사실이 정렬 원리입니다((7)의 (i)).

정수나 실수의 줄은 그렇지 않습니다. 정수에서는 어디서나 한 칸 앞이 또 있어서 맨 앞이 없고((7)의 (ii)), $0$ 이상인 실수처럼 맨 앞($0$)이 있는 줄도 그 맨 앞을 빼고 나면 다시 맨 앞이 없습니다(반례 '$0$ 이상인 실수 전체'). 정렬은 줄 전체가 아니라 모든 부분 무리에 맨 앞을 요구합니다.

정렬집합에서는 맨 끝이 아닌 원소마다 "바로 다음" 원소가 있습니다((6)의 (i)). 그러나 "바로 앞" 원소는 없을 수 있습니다. 끝없이 이어지는 원소들 뒤에 원소 하나를 더 둔 줄에서 그 마지막 원소는 바로 앞이 없고, 이런 원소가 극한 원소입니다(예시 '맨 뒤에 $1$을 둔 실수의 집합'). (6)의 (ii)는 모든 원소가 맨 앞, 어떤 원소의 바로 다음, 극한 원소 가운데 정확히 하나라는 것을 말합니다.

## 증명

:::idea
(1)과 (2)는 원소 두세 개로 된 부분집합에 최소(극소) 원소가 있다는 것을 써서 비교 가능성과 추이성을 얻습니다. (5)는 순서를 단사로 옮겨도 "최소 원소"가 그대로 옮겨진다는 것이고, (6)은 정렬집합이 전순서이므로 "$x \preceq a$가 아니면 $a \prec x$"를 쓸 수 있다는 것이 핵심입니다.
:::

:::hint
(1)에서 $x, y \in P$일 때 부분집합 $\{x, y\}$의 최소 원소는 $x$이거나 $y$입니다.
:::

:::hint
(6)의 (ii)에서 $W_{\prec a}$에 대해 "공집합이다", "공집합이 아니고 최대 원소를 갖는다", "공집합이 아니고 최대 원소를 갖지 않는다"는 정확히 하나가 성립합니다. 각각을 (가), (나), (다)와 맞춰 보세요.
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호이다.

**1의 증명.** $x, y \in P$라 하자. $\{x, y\}$는 $P$의 공집합이 아닌 부분집합이므로 최소 원소 $m$을 갖고 $m \in \{x, y\}$이다. $m = x$이면 $m$이 하계이므로 $x \preceq y$이고, $m = y$이면 $y \preceq x$이다. 따라서 $x$와 $y$는 비교 가능하고 $\preceq$는 전순서이다. 가정에 의해 공집합이 아닌 부분집합마다 최소 원소가 있으므로 정렬 순서이다.

**2의 증명.** 비반사성: $a \in A$이면 (나)를 $E = \{a\}$에 쓰면 $x R m$인 $x \in \{a\}$가 없는 $m \in \{a\}$가 있고, $m = a$이므로 $a R a$가 아니다.

추이성: $a R b$이고 $b R c$라 하자. 비반사성에 의해 $a \ne b$이고 $b \ne c$이다. $a = c$라고 하면 $a R b$이고 $b R a$이다. (나)를 $\{a, b\}$에 쓰면 $m = a$이거나 $m = b$인데, $m = a$이면 $b R a$에, $m = b$이면 $a R b$에 어긋난다. 따라서 $a \ne c$이고, (가)에 의해 $a R c$이거나 $c R a$이다. $c R a$라고 하자. (나)를 $\{a, b, c\}$에 쓰면 그 $m$은 $a$, $b$, $c$ 가운데 하나인데, $m = a$이면 $c R a$에, $m = b$이면 $a R b$에, $m = c$이면 $b R c$에 어긋난다. 따라서 $a R c$이다.

그러므로 $R$은 엄격한 부분순서이고, (가)에 의해 엄격한 전순서이다. 순서 (2)에 의해 $R^{+}$는 $A$ 위의 전순서이고 그 엄격한 부분은 $R$이다. $E \subseteq A$가 공집합이 아니고 $m$이 (나)의 원소라 하자. $x \in E$이면 $x = m$이거나, $x \ne m$이어서 (가)에 의해 $x R m$이거나 $m R x$인데 $x R m$은 $m$의 성질에 어긋나므로 $m R x$이다. 어느 경우에도 $m R^{+} x$이므로 $m$은 $(A, R^{+})$에서 $E$의 하계이고, $m \in E$이므로 최소 원소이다. 따라서 $R^{+}$는 정렬 순서이다.

거꾸로 $\preceq$가 $W$ 위의 정렬 순서라 하자. 순서 (3)의 (i)에 의해 $\prec$는 엄격한 전순서이므로 (가)를 만족한다. $E \subseteq W$가 공집합이 아니면 최소 원소 $m$이 있다. $x \in E$이고 $x \prec m$이라고 하면 $m \preceq x$이기도 하므로 순서 (1)의 (iii)에 어긋난다. 따라서 $m$이 (나)의 원소이다.

**3의 증명.** $\emptyset \times \emptyset = \emptyset$이므로 $\emptyset$은 $\emptyset$ 위의 관계이고, 반사성·반대칭성·추이성·비교 가능성은 $\emptyset$의 원소에 대한 조건이므로 저절로 성립한다. $\emptyset$의 공집합이 아닌 부분집합은 없으므로 $(\emptyset, \emptyset)$은 정렬집합이다. $\{(a, a)\}$는 반사적이고, 반대칭성·추이성·비교 가능성에 쓰이는 원소가 모두 $a$이므로 전순서이다. $\{a\}$의 공집합이 아닌 부분집합은 $\{a\}$뿐이고 $a \preceq a$이므로 $a$가 그 최소 원소이다.

(i) 정렬 순서의 정의에 의해 최소 원소가 있고, 유계 (2)에 의해 하나뿐이다. $W \ne \emptyset$이면 $W$ 자신이 공집합이 아닌 부분집합이다.

(ii) $a = \min W$라 하자. $x \in W_{\prec a}$라고 하면 $x \prec a$이고 $a \preceq x$이므로 순서 (1)의 (iii)에 어긋난다. 따라서 $W_{\prec a} = \emptyset$이다. 거꾸로 $W_{\prec a} = \emptyset$이라 하자. $x \in W$이면 $x \prec a$가 아니므로 $\preceq$가 전순서여서 순서 (3)의 (ii)에 의해 $a \preceq x$이다. 따라서 $a$는 $W$의 하계이고 $a \in W$이므로 $a = \min W$이다.

**4의 증명.** 순서 (4)에 의해 $(Q, \preceq)$는 전순서집합이다. $E \subseteq Q$가 공집합이 아니면 $E \subseteq W$이므로 $(W, \preceq)$에서 최소 원소 $m$을 갖고, 유계 (8)의 (i)에 의해 $m$은 $(Q, \preceq)$에서도 $E$의 최소 원소이다.

**5의 증명.** (i) $f : W \to Q$를 순서동형사상이라 하자. 동형 (6)의 (v)에 의해 $\preceq_2$는 전순서이다. 동형 (4)의 (iii)에 의해 $g = f^{-1} : Q \to W$는 $(Q, \preceq_2)$에서 $(W, \preceq_1)$로의 순서동형사상이다. $E \subseteq Q$가 공집합이 아니라 하자. 상 $g(E)$는 $W$의 공집합이 아닌 부분집합이므로 최소 원소 $m$을 갖고, $m \in g(E)$이므로 $m = g(e)$인 $e \in E$가 있다. 동형 (6)의 (ii)를 순서동형사상 $g$와 $E$에 쓰면 $g(e)$가 $g(E)$의 최소 원소이므로 $e$는 $E$의 최소 원소이다.

(ii) $x, y, z \in X$라 하자. $f(x) \preceq f(x)$이므로 $x R_f x$이다. $x R_f y$이고 $y R_f x$이면 $f(x) \preceq f(y)$, $f(y) \preceq f(x)$이므로 반대칭성에 의해 $f(x) = f(y)$이고, $f$가 단사이므로 $x = y$이다. $x R_f y$이고 $y R_f z$이면 추이성에 의해 $f(x) \preceq f(z)$, 곧 $x R_f z$이다. $f(x)$와 $f(y)$는 비교 가능하므로 $x$와 $y$는 $R_f$로 비교 가능하다. 따라서 $R_f$는 전순서이다. $x$가 $R_f$의 엄격한 부분으로 $y$보다 작다는 것은 "$f(x) \preceq f(y)$이고 $x \ne y$"이고, $f$가 단사이므로 $x \ne y$는 $f(x) \ne f(y)$와 같아서 이것은 $f(x) \prec f(y)$와 같다.

[[image-and-preimage|상]] $f(X)$로의 함수 $f : X \to f(X)$는 단사이고 $f(X)$의 원소는 모두 어떤 $f(x)$이므로 전사이다. 따라서 [[injective-surjective-bijective|전단사]]이고, 정의에 의해 $x R_f y$인 것은 정확히 $f(x) \preceq f(y)$일 때이므로 $(X, R_f)$에서 제한한 순서 $(f(X), \preceq)$로의 순서동형사상이다. (4)에 의해 $(f(X), \preceq)$는 정렬집합이다. 동형 (5)에 의해 $(f(X), \preceq)$는 $(X, R_f)$와 순서동형이므로, (i)에 의해 $(X, R_f)$는 정렬집합이다.

(iii) $g : W \to S$는 단사이고 $S = g(W)$이므로 전단사이고, [[finite-set]]의 (F3)에 의해 $g^{-1} : S \to W$는 전단사이며 특히 단사이다. (ii)를 $X = S$와 $f = g^{-1}$에 쓰면 $R_{g^{-1}}$은 주어진 관계 $\{(u, v) \in S \times S : g^{-1}(u) \preceq g^{-1}(v)\}$이므로 $S$ 위의 정렬 순서이고, $g^{-1}(S) = W$이므로 $g^{-1}$은 $(S, R_{g^{-1}})$에서 $(W, \preceq)$로의 순서동형사상이다. 동형 (4)의 (iii)에 의해 그 역함수 $g$는 $(W, \preceq)$에서 $(S, R_{g^{-1}})$로의 순서동형사상이다.

(iv) [[comparing-cardinalities|크기의 비교]]의 정의에 의해 단사 $h : X \to Y$가 있고, $Y$를 정렬할 수 있으므로 $Y$ 위의 정렬 순서 $\preceq$가 있다. (ii)를 $(Y, \preceq)$와 $h$에 쓰면 $R_h$는 $X$ 위의 정렬 순서이다. $|X| = |Y|$이면 [[equal-cardinality|크기가 같다는 정의]]의 전단사 $X \to Y$는 단사이므로 $|X| \le |Y|$이다.

**6의 증명.** (i) $a$가 $W$의 최대 원소가 아니라 하자. $a \in W$이므로 $a$는 $W$의 상계가 아니고, $x \preceq a$가 아닌 $x \in W$가 있다. 순서 (3)의 (ii)에 의해 $a \prec x$이다. 거꾸로 $a \prec x$인 $x \in W$가 있는데 $a$가 최대 원소라고 하면 $x \preceq a$이므로 순서 (1)의 (iii)에 어긋난다.

$c$를 $a$의 다음 원소라 하자. $c \in \{x \in W : a \prec x\}$이므로 $a \prec c$이다. $a \prec x \prec c$인 $x \in W$가 있다고 하면 $x \in \{x \in W : a \prec x\}$이므로 $c \preceq x$인데, 이는 $x \prec c$와 함께 순서 (1)의 (iii)에 어긋난다. $W_{\prec c} = W_{\preceq a}$임을 보인다. $x \in W_{\prec c}$이고 $x \preceq a$가 아니라고 하면 순서 (3)의 (ii)에 의해 $a \prec x$이고, 그러면 $a \prec x \prec c$가 되어 방금 보인 것에 어긋난다. 따라서 $x \preceq a$이다. 거꾸로 $x \preceq a$이면 $a \prec c$이므로 순서 (1)의 (iv)에 의해 $x \prec c$이다.

(ii) 먼저 (나)에 관한 둘째 문장을 보인다. $a$가 $b$의 다음 원소라 하자. (i)에 의해 $b \prec a$이므로 $b \in W_{\prec a}$이다. $x \in W_{\prec a}$이고 $x \preceq b$가 아니라고 하면 순서 (3)의 (ii)에 의해 $b \prec x$이고, $b \prec x \prec a$가 되어 (i)에 어긋난다. 따라서 $b$는 $W_{\prec a}$의 상계이고 $b \in W_{\prec a}$이므로 $b = \max W_{\prec a}$이다. 특히 $W_{\prec a}$는 공집합이 아니고 최대 원소를 갖고, 유계 (2)에 의해 $a$를 다음 원소로 갖는 $b$는 $\max W_{\prec a}$ 하나뿐이다. 거꾸로 $W_{\prec a}$가 최대 원소 $b$를 갖는다고 하자. $b \prec a$이므로 (i)에 의해 $b$의 다음 원소 $c$가 있고, $a \in \{x \in W : b \prec x\}$이므로 $c \preceq a$이다. $c \ne a$라고 하면 $c \prec a$이므로 $c \in W_{\prec a}$이고 $c \preceq b$인데, 이는 $b \prec c$와 함께 순서 (1)의 (iii)에 어긋난다. 따라서 $a = c$는 $b$의 다음 원소이다.

이제 $W_{\prec a}$에 대하여 "공집합이다", "공집합이 아니고 최대 원소를 갖는다", "공집합이 아니고 최대 원소를 갖지 않는다" 가운데 정확히 하나가 성립한다. 첫째는 (3)의 (ii)에 의해 (가)와 같고, 둘째는 방금 보인 것에 의해 (나)와 같으며, 셋째는 극한 원소의 정의에 의해 (다)와 같다. 따라서 (가), (나), (다) 가운데 정확히 하나가 성립한다.

**7의 증명.** (i) 순서 (6)의 (i)에 의해 $(\mathbb{N}, \le)$는 전순서집합이고, 유계 (9)의 (i)에 의해 [[well-ordering-principle|정렬 원리]]의 2번 명제는 $\mathbb{N}$의 공집합이 아닌 부분집합이 이 순서에서 최소 원소를 갖는다는 것과 같다. 따라서 정렬집합이다. 아래의 정수에 관한 사실은 [[prime-number]]의 (Z1), 정렬 원리의 (Z5)–(Z8), (L1)–(L3)이고, 정수의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 진술에 의해 $\mathbb{N}$은 양의 정수의 집합이다.

(Z8)에 의해 $1 \in \mathbb{N}$이고, $n \in \mathbb{N}$이면 (Z1)에 의해 $1 \le n$이므로 $\min \mathbb{N} = 1$이다. $n \in \mathbb{N}$이면 (L3)에 의해 $n < n + 1$이고, $0 < n$이므로 (Z6)에 의해 $0 < n + 1$이어서 $n + 1 \in \mathbb{N}$이다. 그래서 $\mathbb{N}$의 최대 원소 $M$이 있다고 하면 $M + 1 \le M$이고 $M < M + 1$이 되어 (L1)에 어긋나므로 최대 원소는 없다. 자연수 $n$의 다음 원소는 $\{x \in \mathbb{N} : n < x\}$의 최소 원소인데, $n + 1$이 이 집합에 속하고 $n < x$이면 (Z1)에 의해 $n + 1 \le x$이므로 그 최소 원소는 $n + 1$이다.

$\mathbb{N}_{< n} = \{1, \dots, n - 1\}$을 보인다. $n \ge 1$이므로 $n - 1 \ge 0$은 정수이다. $x \in \mathbb{N}$이고 $x < n$이면 (Z1)에 의해 $1 \le x$이고 $x + 1 \le n$이며, (Z7)에 의해 양변에서 $1$을 빼면 $x \le n - 1$이다. 거꾸로 $x$가 정수이고 $1 \le x \le n - 1$이면 (Z8)과 (Z6)에 의해 $0 < x$이므로 $x \in \mathbb{N}$이고, (L3)에 의해 $n - 1 < n$이므로 (Z6)에 의해 $x < n$이다. $n = 1$이면 [[finite-set]]의 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이다.

극한 원소가 없음을 보인다. $n = 1$이면 $n = \min \mathbb{N}$이다. $n \ne 1$이면 $1 \le n$이므로 $1 < n$이고, (Z1)에 의해 $2 \le n$이며, (Z7)에 의해 $1 \le n - 1$이어서 $n - 1 \in \mathbb{N}$이다. 방금 보인 것에 의해 $n - 1$의 다음 원소는 $(n - 1) + 1 = n$이다. 어느 경우에도 $n$은 (6)의 (ii)의 (가)나 (나)를 만족하므로, "정확히 하나"에 의해 극한 원소가 아니다.

(ii) $a \in \mathbb{Z}$이면 $a - 1 \in \mathbb{Z}$이고 (L3)에 의해 $a - 1 < a$이다. $\mathbb{Z}$가 정수의 순서에서 최소 원소 $m$을 갖는다고 하면 $m \le m - 1$이고 $m - 1 < m$이어서 (L1)에 어긋난다. 따라서 $(\mathbb{Z}, \le)$의 공집합이 아닌 부분집합 $\mathbb{Z}$는 최소 원소를 갖지 않는다. 실수의 순서에서 $\mathbb{Z}$가 최소 원소 $m$을 갖는다고 하면 $m \le m - 1$(실수로서)인데, [[order-properties-of-reals|실수의 순서에 관한 성질]]의 (10)에 의해 이것은 정수로서 $m \le m - 1$과 같으므로 같은 까닭으로 어긋난다. 따라서 $(\mathbb{R}, \le)$도 정렬집합이 아니다.

(iii) 자연수 $n$에 대하여 $S_n$을 "$P$의 부분집합 가운데 원소를 $n$개 갖는 것은 모두 최소 원소를 갖는다"라는 명제로 두고 [[mathematical-induction|수학적 귀납법]]을 쓴다. $E \subseteq P$가 원소를 $1$개 가지면 전단사 $h : \{1\} \to E$가 있고, $E$의 원소는 모두 $h(1)$이므로 $E = \{h(1)\}$이다. $h(1) \preceq h(1)$이므로 $h(1)$이 $E$의 최소 원소이다. 곧 $S_1$이 참이다. 자연수 $k$에 대하여 $S_k$가 참이라 하고 $E \subseteq P$가 원소를 $k + 1$개 갖는다고 하자. 전단사 $h : \{1, \dots, k + 1\} \to E$가 있으므로 $a = h(k + 1) \in E$이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $E - \{a\}$는 원소를 $k$개 갖고, 귀납 가정에 의해 최소 원소 $m$을 갖는다. $\preceq$가 전순서이므로 $m \preceq a$이거나 $a \preceq m$이다. $m \preceq a$이면 $E$의 원소 $x$는 $x = a$이거나 $x \in E - \{a\}$이어서 어느 경우에도 $m \preceq x$이고, $m \in E$이므로 $m$이 $E$의 최소 원소이다. $a \preceq m$이면 $x \in E - \{a\}$에서 $a \preceq m \preceq x$이므로 추이성에 의해 $a \preceq x$이고, $a \preceq a$이므로 $a$가 $E$의 최소 원소이다. 따라서 $S_{k+1}$이 참이다.

$E$가 $P$의 공집합이 아닌 유한 부분집합이면 $E$는 어떤 정수 $n \ge 0$에 대하여 원소를 $n$개 갖는다. $n = 0$이면 (F2)에 의해 $E = \emptyset$이 되어 가정에 어긋나므로 $n \ne 0$이고, (Z5)와 (Z1)에 의해 $n \ge 1$이다. 따라서 $S_n$에 의해 $E$는 최소 원소를 갖는다. $P$가 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $P$의 부분집합은 모두 유한집합이므로, 공집합이 아닌 부분집합마다 최소 원소가 있고 $\preceq$는 정렬 순서이다.
:::

## 예시와 반례

:::example[맨 뒤에 1을 둔 실수의 집합]
$A = \{1 - n^{-1} : n \in \mathbb{N}\} \cup \{1\} \subseteq \mathbb{R}$에 실수의 $\le$를 제한한 순서를 줍니다. 원소를 작은 것부터 적으면 $0, \tfrac{1}{2}, \tfrac{2}{3}, \tfrac{3}{4}, \dots$가 끝없이 이어지고 그 모두의 뒤에 $1$이 있습니다. 아래의 실수의 부등식은 [[order-properties-of-reals|실수의 순서에 관한 성질]]의 번호이고, 자연수 $n$이 양의 실수라는 것과 $0 < n^{-1}$은 그 (10)입니다.

먼저 자연수 $n < m$이면 $1 - n^{-1} < 1 - m^{-1} < 1$입니다. $0 < n < m$이므로 (6)의 (ii)에 의해 $m^{-1} < n^{-1}$이고, (3)의 (iii)에 의해 $-n^{-1} < -m^{-1}$이며, (2)의 (ii)로 양변에 $1$을 더하면 $1 - n^{-1} < 1 - m^{-1}$입니다. $0 < m^{-1}$에서 같은 방법으로 $1 - m^{-1} < 1$입니다.

$A$가 정렬집합임을 봅니다. 순서 $\le$가 $\mathbb{R}$ 위의 전순서이므로 [[partial-order|부분순서와 전순서]]의 (4)에 의해 $(A, \le)$도 전순서집합입니다. $E \subseteq A$가 공집합이 아니라 하고 $N = \{n \in \mathbb{N} : 1 - n^{-1} \in E\}$로 둡니다. $N = \emptyset$이면 $E = \{1\}$이고 $1$이 최소 원소입니다. $N \ne \emptyset$이면 [[well-ordering-principle|정렬 원리]]의 2번 명제에 의해 $N$의 최소 원소 $n_0$이 있습니다. $E$의 원소 $1$은 $1 - n_0^{-1}$보다 크고, $E$의 원소 $1 - n^{-1}$($n \in N$)은 $n_0 \le n$이므로 $1 - n_0^{-1}$ 이상입니다($n = n_0$이면 같고 $n_0 < n$이면 위의 부등식). 따라서 $1 - n_0^{-1}$이 $E$의 최소 원소입니다.

이 정렬집합에서 $\min A = 1 - 1^{-1} = 0$이고, $1 - n^{-1}$의 다음 원소는 $1 - (n + 1)^{-1}$입니다. $1 - n^{-1}$보다 큰 원소는 $n < m$인 $1 - m^{-1}$과 $1$이고, $n < m$이면 [[prime-number]]의 (Z1)에 의해 $n + 1 \le m$이므로 그 가운데 가장 작은 것이 $1 - (n + 1)^{-1}$입니다. $1$은 $A$의 최대 원소라서 다음 원소가 없습니다. $A_{< 1} = \{1 - n^{-1} : n \in \mathbb{N}\}$은 $0$을 품어 공집합이 아니고, 그 원소 $1 - n^{-1}$마다 더 큰 원소 $1 - (n + 1)^{-1}$이 있어 최대 원소가 없으므로 $1$은 극한 원소입니다. (6)의 (ii)에 의해 $1$은 어떤 원소의 다음 원소도 아닙니다.
:::

:::counterexample[0 이상인 실수 전체]
$P = \{x \in \mathbb{R} : 0 \le x\}$에 실수의 $\le$를 제한한 순서를 주면 전순서집합이고 $P$ 자신은 최소 원소 $0$을 갖습니다. 그러나 부분집합 $E = \{x \in \mathbb{R} : 0 < x\}$는 최소 원소를 갖지 않습니다. $m \in E$이면 [[order-properties-of-reals|실수의 순서에 관한 성질]]의 (8)에 의해 $0 < \tfrac{m}{2} < m$이므로 $\tfrac{m}{2} \in E$이고 $\tfrac{m}{2} < m$이어서, $m$은 $E$의 하계가 아닙니다. 따라서 $(P, \le)$는 정렬집합이 아닙니다. 전체 집합에 최소 원소가 있는 것만으로는 모자라고, 정의는 공집합이 아닌 모든 부분집합에 최소 원소를 요구합니다.
:::

:::counterexample[자연수의 거꾸로 된 순서]
$(\mathbb{N}, \le)$의 거꾸로 된 순서 $(\mathbb{N}, \ge)$([[partial-order|부분순서와 전순서]]의 (5))는 전순서입니다. 이 순서에서 $\mathbb{N}$의 최소 원소는 $(\mathbb{N}, \le)$에서의 최대 원소이고([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (1)), (7)의 (i)에 의해 그런 원소는 없습니다. 따라서 $(\mathbb{N}, \ge)$는 정렬집합이 아닙니다. 정렬집합의 순서를 거꾸로 하면 정렬이 깨질 수 있습니다. 거꾸로 해도 정렬인 경우도 있어서, 원소가 유한 개이면 (7)의 (iii)에 의해 거꾸로 된 순서도 정렬 순서입니다.
:::

## 역사와 맥락

Ferreirós 는 스탠퍼드 철학 백과사전의 글에서 칸토어가 초한 서수를 연구하면서 순서집합, 특히 정렬집합에 관심을 돌렸다고 적습니다. 또 칸토어가 모든 집합을 정렬할 수 있다는 가설을 "근본적이고 중대한 사고의 법칙"(a fundamental and momentous law of thought)으로 내놓았고, 몇 해 뒤 힐베르트가 1900년의 문제 목록에서 연속체 가설과 정렬 문제를 1번 문제로 다루었다고 적습니다.

## 확인 질문

:::check[짝수인 자연수 전체의 집합에 $\le$를 제한한 순서를 줄 때, $4$의 다음 원소는 무엇인가?]
$6$입니다. 짝수인 자연수 전체는 $\mathbb{N}$의 부분집합이므로 (4)에 의해 정렬집합이고, $4$보다 큰 짝수인 자연수 가운데 가장 작은 것은 $6$입니다($4 < x$인 짝수 $x$는 $5 \le x$이고 $5$는 홀수이므로 $6 \le x$). $(\mathbb{N}, \le)$에서 $4$의 다음 원소는 $5$이므로, 다음 원소는 원소만이 아니라 어느 집합에서 보느냐에 따라 정해집니다.
:::

:::check[정렬집합 $(W, \preceq)$의 원소 $a$가 다음 원소를 갖지 않는다면 $a$는 어떤 원소인가?]
$W$의 최대 원소입니다. 다음 원소는 $a \prec x$인 $x$가 있을 때 정하므로, 다음 원소가 없으면 $a \prec x$인 $x$가 없고, (6)의 (i)에 의해 $a$는 $W$의 최대 원소입니다.
:::
