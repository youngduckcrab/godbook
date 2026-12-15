---
title: 초한 귀납법
title_en: Transfinite Induction
aliases: [초한 귀납, 정렬집합 위의 귀납법, 가장 작은 반례, transfinite induction, well-founded induction, least counterexample]
kind: theorem
field: logic-foundations
msc: ["06A05"]
level: intro
proof: full
summary: 정렬집합 W 의 부분집합 S 가 "a 보다 작은 원소가 모두 S 에 속하면 a 도 S 에 속한다"를 만족하면 S = W 라는 초한 귀납법과, 그 가장 작은 반례 꼴, 최소 원소·다음 원소·극한 원소로 나눈 꼴을 증명하고, 이 성질이 거꾸로 정렬을 특징짓는다는 것과 자연수에서는 강한 귀납법과 보통 귀납법이 된다는 것을 보인다.
requires: [set, subset, set-operations, function, proposition, mathematical-induction, strong-induction, well-ordering-principle, prime-number, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, well-ordered-set]
sources:
  - ref: open-logic-project-text
    loc: "Well-Orderings 절, Proposition propwoinduction, content/set-theory/ordinals/wo.tex:47–62; Successor and Limit Ordinals 절, Theorem 'Simple Transfinite Induction', content/set-theory/ordinals/opps.tex:43–61; Basic Properties of the Ordinals 절, 'Any strictly descending sequence of ordinals is finite' 의 Proposition, content/set-theory/ordinals/basic.tex:175–182; The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:21–39"
    checked: original
    note: "출처 wo.tex:47–55 는 < 가 A 를 정렬하면 모든 식 φ(x) 에 대하여 '(∀a ∈ A)((∀b < a)φ(b) → φ(a)) 이면 (∀a ∈ A)φ(a)' 라는 명제를 진술하고, X = {x ∈ A : ¬φ(x)} 의 <-극소 원소를 잡는 대우로 증명한다. 이 항목의 (1)과 (2)는 이 명제를 부분집합 S 의 꼴과 열린 문장의 꼴로 적은 것이고 증명도 같은 길이다. 출처는 바로 뒤(wo.tex:59–62)에서 이 성질이 자연수의 강한 귀납법을 떠올리게 한다고 적는다. (5)는 그 관계를 이 사이트의 strong-induction 의 틀(m = 1, r = 0)과 맞춰 증명한 것이다. 출처 opps.tex:43–61 의 'Simple Transfinite Induction' 은 서수에 대한 세 조건(∅, 다음 서수, 극한 서수)의 꼴이고, 이 항목의 (3)은 같은 세 갈래를 정렬집합의 최소 원소·다음 원소·극한 원소로 적은 것이다. 출처의 증명은 가장 작은 반례가 세 경우 가운데 하나라고만 적고, 이 항목은 그 갈래를 well-ordered-set (6)의 (ii)로 정당화한다. 예시 '정렬집합 안의 내려가는 함수'는 출처 basic.tex:175–182 의 '서수의 엄격하게 내려가는 열은 유한하다'와 같은 발상(내려가는 열에는 극소 원소가 없다)을 정렬집합과 함수 d : ℕ → W 로 적은 것이다. 반례 '극한 원소를 건너뛴 부분집합'의 순서(1 을 맨 뒤로 보낸 ℕ)는 출처 idea.tex:21–39 의 '0 을 맨 뒤로 옮긴 순서'와 같은 모양이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$(W, \preceq)$를 [[well-ordered-set|정렬집합]]이라 하고 $\prec$를 엄격한 부분, $W_{\prec a} = \{x \in W : x \prec a\}$라 하자. 최소 원소 $\min$, 다음 원소, 극한 원소는 [[well-ordered-set|정렬집합]]의 것이다.

1. (초한 귀납법) $S \subseteq W$가 다음 조건을 만족하면 $S = W$이다.

   모든 $a \in W$에 대하여 $W_{\prec a} \subseteq S$이면 $a \in S$이다.

   열린 문장의 꼴로 쓰면, $x \in W$에 대한 열린 문장 $P(x)$가 "모든 $a \in W$에 대하여, $x \prec a$인 모든 $x \in W$에서 $P(x)$가 참이면 $P(a)$가 참이다"를 만족하면, 모든 $a \in W$에서 $P(a)$가 참이다.
2. (가장 작은 반례) $S \subseteq W$이고 $S \ne W$이면 $a = \min(W - S)$가 있고, $W_{\prec a} \subseteq S$이며 $a \notin S$이다.
3. (세 갈래의 꼴) $S \subseteq W$가 다음 셋을 만족하면 $S = W$이다.
   - (가) $W \ne \emptyset$이면 $\min W \in S$이다.
   - (나) $b \in S$이고 $b$가 $W$의 최대 원소가 아니면 $b$의 다음 원소가 $S$에 속한다.
   - (다) $a$가 극한 원소이고 $W_{\prec a} \subseteq S$이면 $a \in S$이다.
4. (정렬의 특징) $(P, \preceq)$가 전순서집합이고, $P$의 부분집합 $S$ 가운데 "모든 $a \in P$에 대하여 $P_{\prec a} \subseteq S$이면 $a \in S$이다"를 만족하는 것은 모두 $P$와 같다고 하자. 그러면 $\preceq$는 정렬 순서이다.
5. (자연수에서) $(W, \preceq) = (\mathbb{N}, \le)$이고 $S \subseteq \mathbb{N}$이라 하자.
   - (i) $S$가 (1)의 조건을 만족하는 것은 정확히 "$1 \in S$이고, 모든 자연수 $k$에 대하여 $\{1, \dots, k\} \subseteq S$이면 $k + 1 \in S$이다"가 성립할 때이다. 자연수 $n$에 대한 명제 $S_n$을 "$n \in S$"로 두면 이것은 [[strong-induction|강한 귀납법]]의 틀에서 $m = 1$, $r = 0$인 기초 단계와 귀납 단계이다.
   - (ii) $(\mathbb{N}, \le)$에는 극한 원소가 없고 최소 원소는 $1$, $n$의 다음 원소는 $n + 1$이므로, (3)의 (가)와 (나)는 "$1 \in S$"와 "모든 자연수 $n$에 대하여 $n \in S$이면 $n + 1 \in S$"이고 (다)는 늘 성립한다. 이것은 [[mathematical-induction|수학적 귀납법]]의 기초 단계와 귀납 단계이다.
:::

:::english
Let $(W, \preceq)$ be a well-ordered set with strict part $\prec$, and $W_{\prec a} = \{x \in W : x \prec a\}$. The least element $\min$, successors, and limit elements are as for well-ordered sets.

1. (Transfinite induction) If $S \subseteq W$ satisfies the following condition, then $S = W$:

   for every $a \in W$, if $W_{\prec a} \subseteq S$, then $a \in S$.

   In the form of open sentences: if an open sentence $P(x)$ about $x \in W$ satisfies "for every $a \in W$, if $P(x)$ holds for all $x \in W$ with $x \prec a$, then $P(a)$ holds", then $P(a)$ holds for every $a \in W$.
2. (Least counterexample) If $S \subseteq W$ and $S \ne W$, then $a = \min(W - S)$ exists, $W_{\prec a} \subseteq S$, and $a \notin S$.
3. (Three-case form) If $S \subseteq W$ satisfies the following three conditions, then $S = W$:
   - (a) if $W \ne \emptyset$, then $\min W \in S$;
   - (b) if $b \in S$ and $b$ is not the greatest element of $W$, then the successor of $b$ belongs to $S$;
   - (c) if $a$ is a limit element and $W_{\prec a} \subseteq S$, then $a \in S$.
4. (Characterization of well-orders) Let $(P, \preceq)$ be a totally ordered set such that every subset $S$ of $P$ satisfying "for every $a \in P$, if $P_{\prec a} \subseteq S$ then $a \in S$" equals $P$. Then $\preceq$ is a well-order.
5. (On the natural numbers) Let $(W, \preceq) = (\mathbb{N}, \le)$ and $S \subseteq \mathbb{N}$.
   - (i) $S$ satisfies the condition in (1) exactly when "$1 \in S$, and for every natural number $k$, if $\{1, \dots, k\} \subseteq S$ then $k + 1 \in S$". Writing $S_n$ for the statement "$n \in S$", these are the base step and inductive step of strong induction with $m = 1$, $r = 0$.
   - (ii) $(\mathbb{N}, \le)$ has no limit elements, its least element is $1$, and the successor of $n$ is $n + 1$; so (a) and (b) of (3) read "$1 \in S$" and "for every natural number $n$, if $n \in S$ then $n + 1 \in S$", while (c) always holds. These are the base step and inductive step of mathematical induction.
:::

## 직관

정렬집합의 원소를 맨 앞부터 차례로 확인해 나간다고 생각해 봅시다. (1)의 조건은 "앞의 원소들이 모두 확인되었으면 지금 원소도 확인된다"는 것입니다. 확인되지 않은 원소가 하나라도 있다면, 정렬집합이므로 그런 원소들 가운데 맨 앞의 것이 있습니다. 그 원소 앞의 원소들은 모두 확인되었으니 조건에 의해 그 원소도 확인되어야 하고, 이것이 모순입니다. 증명은 이 "가장 작은 반례"가 있다는 것, 곧 정렬 순서의 정의 하나만 씁니다((2)).

자연수의 보통 귀납법은 "바로 앞 원소에서 다음 원소로" 넘어가지만, 정렬집합에는 바로 앞 원소가 없는 극한 원소가 있을 수 있습니다. 그래서 (3)에서는 최소 원소, 다음 원소와 함께 극한 원소에서 넘어가는 단계 (다)가 따로 필요합니다(반례 '극한 원소를 건너뛴 부분집합'). (1)의 꼴은 세 경우를 한 문장에 담고 있어서 따로 나눌 필요가 없습니다.

(4)는 거꾸로, 전순서에서 이 귀납법이 늘 통하면 그 순서는 정렬 순서라는 것입니다. 최소 원소가 없는 공집합이 아닌 부분집합 $E$가 있으면 $E$ 밖의 원소 전체가 (1)의 조건을 만족하는데도 전체가 아니게 됩니다.

## 증명

:::idea
(1)과 (2)는 $S$ 밖의 원소 전체의 최소 원소를 잡는 것으로 끝납니다. (3)은 (1)의 조건을 확인하면서 원소를 [[well-ordered-set|정렬집합]] (6)의 (ii)의 세 갈래로 나눕니다. (4)는 최소 원소가 없는 부분집합의 여집합에 (1)의 조건을 확인합니다.
:::

:::hint
(4)에서 $E$가 최소 원소를 갖지 않는 공집합이 아닌 부분집합이라 하고 $S = P - E$로 두세요. $P_{\prec a} \subseteq S$인 $a$가 $E$에 속한다면 $a$는 $E$의 무엇이 될까요?
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호이고, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호이다.

**2의 증명.** $S \ne W$이고 $S \subseteq W$이므로 $W - S$는 $W$의 공집합이 아닌 부분집합이고, 정렬 (3)의 (i)에 의해 $a = \min(W - S)$가 있다. $a \in W - S$이므로 $a \notin S$이다. $x \in W_{\prec a}$라 하자. $x \in W - S$라고 하면 $a$가 최소 원소이므로 $a \preceq x$이고, 이는 $x \prec a$와 함께 순서 (1)의 (iii)에 어긋난다. 따라서 $x \in S$이고, $W_{\prec a} \subseteq S$이다.

**1의 증명.** $S$가 조건을 만족하는데 $S \ne W$라고 하자. (2)의 $a$는 $W_{\prec a} \subseteq S$를 만족하므로 조건에 의해 $a \in S$인데, (2)에 의해 $a \notin S$이므로 모순이다. 따라서 $S = W$이다. 열린 문장의 꼴은 [[set|집합]]의 조건으로 정한 부분집합 $S = \{x \in W : P(x)\}$에 이것을 쓴 것이다. $x \prec a$인 모든 $x \in W$에서 $P(x)$가 참이라는 것은 $W_{\prec a} \subseteq S$와 같고, $P(a)$가 참이라는 것은 $a \in S$와 같다.

**3의 증명.** $S$가 (1)의 조건을 만족함을 보이면 된다. $a \in W$이고 $W_{\prec a} \subseteq S$라 하자. 정렬 (6)의 (ii)에 의해 다음 셋 가운데 하나가 성립한다.

- $a = \min W$이면 $W \ne \emptyset$이므로 (가)에 의해 $a \in S$이다.
- $a$가 어떤 $b \in W$의 다음 원소이면 정렬 (6)의 (i)에 의해 $b \prec a$이므로 $b \in W_{\prec a} \subseteq S$이다. 또 $b \prec a$이므로 정렬 (6)의 (i)에 의해 $b$는 $W$의 최대 원소가 아니다. (나)에 의해 $b$의 다음 원소 $a$가 $S$에 속한다.
- $a$가 극한 원소이면 (다)에 의해 $a \in S$이다.

따라서 (1)에 의해 $S = W$이다.

**4의 증명.** $\preceq$가 전순서이므로 $P$의 공집합이 아닌 모든 부분집합이 최소 원소를 가짐을 보이면 된다. $E \subseteq P$가 공집합이 아니고 최소 원소를 갖지 않는다고 하고 $S = P - E$로 둔다. $a \in P$이고 $P_{\prec a} \subseteq S$라 하자. $a \in E$라고 하자. $x \in E$이면 $x \notin S$이므로 $x \notin P_{\prec a}$, 곧 $x \prec a$가 아니고, $\preceq$가 전순서이므로 순서 (3)의 (ii)에 의해 $a \preceq x$이다. 따라서 $a$는 $E$의 하계이고 $a \in E$이므로 $E$의 최소 원소가 되어 가정에 어긋난다. 그러므로 $a \notin E$, 곧 $a \in S$이다. 이렇게 $S$가 조건을 만족하므로 가정에 의해 $S = P$이고, $E = P - S = \emptyset$이 되어 $E$가 공집합이 아니라는 것에 어긋난다.

**5의 증명.** (i) 정렬 (7)의 (i)에 의해 자연수 $n$에 대하여 $\mathbb{N}_{< n} = \{1, \dots, n - 1\}$이고 $n = 1$이면 이것은 공집합이다. $S$가 (1)의 조건을 만족한다고 하자. $n = 1$에서 $\emptyset \subseteq S$이므로 $1 \in S$이다. 자연수 $k$에 대하여 $n = k + 1$은 자연수이고 $\mathbb{N}_{< k+1} = \{1, \dots, k\}$이므로, $\{1, \dots, k\} \subseteq S$이면 $k + 1 \in S$이다.

거꾸로 "$1 \in S$이고, 모든 자연수 $k$에 대하여 $\{1, \dots, k\} \subseteq S$이면 $k + 1 \in S$"라 하자. $n \in \mathbb{N}$이고 $\mathbb{N}_{< n} \subseteq S$라 하자. $n = 1$이면 $n \in S$이다. $n \ne 1$이면 정렬 (7)의 (i)의 증명에서처럼 [[prime-number]]의 (Z1)에 의해 $1 < n$에서 $2 \le n$이고, $k = n - 1$은 $1 \le k$인 정수이므로 자연수이다. $\mathbb{N}_{< n} = \{1, \dots, k\} \subseteq S$이므로 $n = k + 1 \in S$이다. 따라서 $S$는 (1)의 조건을 만족한다.

$S_n$을 "$n \in S$"로 두면, "$1 \in S$"는 [[strong-induction|강한 귀납법]]의 $m = 1$, $r = 0$인 기초 단계 $S_1$이고, "$\{1, \dots, k\} \subseteq S$이면 $k + 1 \in S$"는 $k \ge 1$인 $k$에 대한 귀납 단계 $(S_1 \land \cdots \land S_k) \Rightarrow S_{k+1}$이다.

(ii) 정렬 (7)의 (i)에 의해 $(\mathbb{N}, \le)$의 최소 원소는 $1$이고, 최대 원소가 없으며, 자연수 $n$의 다음 원소는 $n + 1$이고, 극한 원소가 없다. 따라서 (가)는 "$1 \in S$"이고, (나)는 "모든 자연수 $n$에 대하여 $n \in S$이면 $n + 1 \in S$"이며, (다)는 가정을 만족하는 $a$가 없으므로 늘 성립한다. 이 둘은 [[mathematical-induction|수학적 귀납법]]의 기초 단계와 귀납 단계이다.
:::

## 예시와 반례

:::example[원소 셋인 정렬집합에서 가정 따라가기]
$W = \{1, 2, 3\}$에 $\ge$를 줍니다. 이것은 [[partial-order|부분순서와 전순서]]의 (5)의 거꾸로 된 순서를 제한한 전순서이고, $W$가 유한집합이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 정렬 순서입니다. 이 순서의 엄격한 부분은 $>$이므로 $W_{\prec a} = \{x \in W : x > a\}$이고, 최소 원소는 $3$입니다.

$S \subseteq W$가 (1)의 조건을 만족한다고 하고 조건을 차례로 따라가 봅니다.

- $a = 3$: $W_{\prec 3} = \emptyset \subseteq S$이므로 $3 \in S$입니다.
- $a = 2$: $W_{\prec 2} = \{3\} \subseteq S$이므로 $2 \in S$입니다.
- $a = 1$: $W_{\prec 1} = \{2, 3\} \subseteq S$이므로 $1 \in S$입니다.

그래서 $S = W$입니다. 이 순서에서 확인은 $3$에서 시작해 $1$에서 끝납니다. 어느 원소가 "앞"인지는 수의 크기가 아니라 주어진 정렬 순서가 정합니다.
:::

:::example[정렬집합 안의 내려가는 함수]
$(W, \preceq)$가 정렬집합이면, 모든 자연수 $n$에 대하여 $d(n + 1) \prec d(n)$인 함수 $d : \mathbb{N} \to W$는 없습니다.

그런 $d$가 있다고 하고 $S = \{a \in W : \text{모든 } n \in \mathbb{N} \text{에 대하여 } a \ne d(n)\}$으로 둡니다. $S$가 (1)의 조건을 만족함을 봅니다. $a \in W$이고 $W_{\prec a} \subseteq S$인데 $a \notin S$라고 하면 $a = d(n)$인 자연수 $n$이 있습니다. 그러면 $d(n + 1) \prec d(n) = a$이므로 $d(n + 1) \in W_{\prec a} \subseteq S$인데, $d(n + 1)$은 $d$의 값이므로 $S$에 속하지 않습니다. 이 모순으로 $a \in S$입니다. (1)에 의해 $S = W$이고, 그러면 $d(1) \in W = S$인데 $d(1)$은 $d$의 값이므로 다시 모순입니다.

예를 들어 $(\mathbb{N}, \le)$에서 끝없이 작아지는 자연수의 열은 없습니다. 반대로 정렬집합이 아닌 $(\mathbb{Z}, \le)$에서는 $d(n) = -n$이 $d(n + 1) < d(n)$을 만족합니다.
:::

:::counterexample[정수 전체와 공집합]
(1)에서 $W$가 정렬집합이라는 가정은 뺄 수 없습니다. $(\mathbb{Z}, \le)$와 $S = \emptyset$을 봅시다. 모든 $a \in \mathbb{Z}$에서 $a - 1 \in \mathbb{Z}_{< a}$이므로([[well-ordering-principle|정렬 원리]]의 (L3)) $\mathbb{Z}_{< a}$는 공집합이 아니고, 따라서 $\mathbb{Z}_{< a} \subseteq \emptyset$은 거짓입니다. 그래서 "$\mathbb{Z}_{< a} \subseteq S$이면 $a \in S$"는 모든 $a$에서 참이고 $S$는 조건을 만족하지만 $S \ne \mathbb{Z}$입니다. (4)의 증명에서 최소 원소가 없는 부분집합 $E = \mathbb{Z}$에 대해 $S = \mathbb{Z} - E$로 둔 것이 바로 이 $S$입니다.
:::

:::counterexample[극한 원소를 건너뛴 부분집합]
(3)에서 (다)는 뺄 수 없습니다. 자연수의 집합 $\mathbb{N}$ 위에, $1$을 맨 뒤로 보낸 순서 $\preceq$, 곧 "$x \ne 1$, $y \ne 1$이고 $x \le y$"이거나 "$y = 1$"일 때 $x \preceq y$인 순서를 줍니다. 원소를 앞부터 적으면 $2, 3, 4, \dots$가 끝없이 이어지고 그 모두의 뒤에 $1$이 있습니다. 아래의 정수에 관한 사실은 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z6), (L1)–(L3)입니다.

*정렬집합임.* 반사성: $x \ne 1$이면 $x \le x$이고, $x = 1$이면 둘째 경우입니다. 반대칭성: $x \preceq y$이고 $y \preceq x$라 합시다. 둘 다 $1$이 아니면 $x \le y \le x$이므로 (L2)에 의해 $x = y$입니다. $y = 1$이면 $y \preceq x$의 첫째 경우는 $y \ne 1$을 요구하므로 둘째 경우여서 $x = 1 = y$입니다. $x = 1$이면 같은 까닭으로 $y = 1 = x$입니다. 추이성: $x \preceq y \preceq z$에서 $z = 1$이면 $x \preceq z$이고, $z \ne 1$이면 $y \preceq z$에서 $y \ne 1$, $y \le z$이고, 그러면 $x \preceq y$에서 $x \ne 1$, $x \le y$이므로 $x \le z$입니다. $E \subseteq \mathbb{N}$이 공집합이 아니라 합시다. $E - \{1\}$이 공집합이 아니면 정렬 원리의 2번 명제에 의해 보통 순서로 최소 원소 $m$이 있고, $E$의 원소 $x$는 $x = 1$이거나 $m \le x$, $x \ne 1$이므로 $m \preceq x$입니다. $E - \{1\} = \emptyset$이면 $E = \{1\}$이고 $1$이 최소 원소입니다. [[well-ordered-set|정렬집합]]의 (1)에 의해 이 순서는 정렬 순서입니다.

*구조.* 최소 원소는 $2$입니다($\mathbb{N} - \{1\}$의 보통 순서의 최소 원소가 (Z1)에 의해 $2$). $b \ne 1$이면 $b \prec 1$이므로 $b$는 최대 원소가 아니고, $b$의 다음 원소는 $b + 1$입니다. $b \prec x$인 $x$는 $1$이거나 $b < x$인 $x \ne 1$이고, 후자이면 (Z1)에 의해 $b + 1 \le x$이며, $b + 1 \ne 1$이고 $b < b + 1$이기 때문입니다. $\mathbb{N}_{\prec 1} = \mathbb{N} - \{1\}$은 $2$를 품어 공집합이 아니고, 그 원소 $b$마다 $b \prec b + 1 \in \mathbb{N}_{\prec 1}$이어서 최대 원소가 없으므로 $1$은 극한 원소입니다.

*반례.* $S = \mathbb{N} - \{1\}$로 둡니다. (가) 최소 원소 $2$가 $S$에 속합니다. (나) $b \in S$이면 $b$의 다음 원소 $b + 1$은 $1$이 아니므로 $S$에 속합니다. 그러나 $S \ne \mathbb{N}$입니다. 극한 원소 $1$에서 $\mathbb{N}_{\prec 1} \subseteq S$인데 $1 \notin S$이므로 (다)가 깨집니다. 최소 원소와 다음 원소만 따라가서는 극한 원소에 닿지 못합니다.
:::

## 확인 질문

:::check[공집합이 아닌 정렬집합 $W$의 부분집합 $S$가 (1)의 조건을 만족하면 $\min W$는 $S$에 속하는가?]
속합니다. $a = \min W$이면 [[well-ordered-set|정렬집합]]의 (3)의 (ii)에 의해 $W_{\prec a} = \emptyset$이고, $\emptyset \subseteq S$이므로 조건에 의해 $a \in S$입니다. (1)의 조건 하나가 (3)의 (가)를 이미 담고 있습니다.
:::

:::check[$(\mathbb{N}, \le)$에서 $S = \{n \in \mathbb{N} : 3 \le n\}$은 (1)의 조건의 어느 $a$에서 깨지는가?]
$a = 1$에서 깨집니다. $\mathbb{N}_{< 1} = \emptyset \subseteq S$인데 $1 \notin S$입니다. $a = 2$에서는 $\mathbb{N}_{< 2} = \{1\} \subseteq S$가 거짓이므로 "…이면 $2 \in S$"는 참이고, 조건이 깨지는 것은 $a = 1$뿐입니다. $1 = \min(\mathbb{N} - S)$이므로 이것은 (2)의 가장 작은 반례입니다.
:::
