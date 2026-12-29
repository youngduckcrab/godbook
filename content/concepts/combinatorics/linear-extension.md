---
title: 선형 확장
title_en: Linear Extensions
aliases: [선형 확장, 선형 확대, 위상 정렬, linear extension, topological sorting]
kind: definition
field: combinatorics
msc: ["06A07", "06A05"]
level: undergrad
summary: 유한 부분순서집합의 원소를 작은 것이 앞에 오도록 한 줄로 늘어놓은 것을 선형 확장이라 한다. 시작 마디마다 그것을 맨 앞에 몰아 놓은 선형 확장이 있고, 비교 가능하지 않은 두 원소는 어느 쪽이든 앞에 둘 수 있으며, 원래의 순서는 모든 선형 확장에서 같은 쪽이 앞에 온다는 것으로 되찾는다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, covering-relation-and-hasse-diagram]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.3 Zeta polynomials and order polynomials, p. 68"
    checked: original
    note: "전단사 f : P → [n] 으로서 p < q 이면 f(p) < f(q) 인 것을 linear extension 이라 하고, 그 개수를 e(P) 로 쓴다. 이 항목은 거꾸로 자리에서 원소로 가는 전단사 σ 로 적는다. 이 책의 f 는 σ 의 역함수이다. Proposition 4.3.3 은 e(P) 를 J(P) 위의 점화식으로 구하고, 증명에서 선형 확장의 마지막 자리에는 극대 원소가 온다고 적는다. (1)의 증명이 극대 원소를 마지막에 두는 것과 같은 관찰이다. 이 자리에서는 선형 확장이 있다는 것을 따로 증명하지 않는다. Example 4.3.4 의 첫째 식은 서로 비교 가능하지 않은 사슬 k 개를 모은 것의 선형 확장이 다항계수만큼 있다고 적으며, 예시 '선형 확장이 가장 많은 순서와 가장 적은 순서'의 두 경우는 그 양 끝(모든 사슬이 원소 하나, 사슬이 하나)이다. 둘째 식은 원소가 2개인 사슬과 n 개인 사슬의 곱의 선형 확장이 카탈랑 수 C_n 만큼 있다는 것이고, n = 3 이면 5 이다. 12 의 약수의 순서가 그 곱과 같은 모양이므로 예시 '$12$의 약수의 선형 확장'의 다섯 개와 맞는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Linear Extensions of Partially Ordered Sets, source/s_posets_sorting.ptx:3–40; Partially Ordered Sets 장의 연습문제, source/s_posets_exercises.ptx:38–72"
    checked: original
    note: "X 위의 linear order L 로서 P 에서 x < y 이면 L 에서도 x < y 인 것을 linear extension 이라 하고, topological sort 라고도 한다고 적는다. (5)가 말하는 전순서와 같다. 원소가 6개인 부분순서집합의 선형 확장 11개를 표로 늘어놓는데, 예시 '$12$의 약수의 선형 확장'도 같은 방식으로 모두 적는다. 모든 유한 부분순서집합에 선형 확장이 있는가는 Bob 과 Alice 의 대화로 묻고, 이 절에 증명은 없다. (1)의 끝 문장이 그 답이다. 연습문제는 세 부분순서집합의 선형 확장을 하나씩 들고 개수를 세어 보게 한다."
  - ref: godsil-introduction-to-the-moebius-function
    loc: "1 Posets and Matrices, p.3"
    checked: original
    note: "원소의 번호를 다시 매겨 p_i ≤ p_j 이면 i ≤ j 이게 할 수 있음을 간단한 귀납법으로 알 수 있다고 적는다. 선형 확장이 있다는 (1)의 끝 문장과 같은 내용이며, 귀납법의 자세한 내용은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
함수, 전단사, 역함수, 상은 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[image-and-preimage|상과 역상]]의 것이고, $\{1, \dots, n\}$과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 부분순서, 엄격한 부분, 비교 가능, 전순서는 [[partial-order|부분순서와 전순서]]의 것이고, 유한 부분순서집합은 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 것이다. 시작 마디는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다. 이 항목에서 "$P$의 시작 마디"는 그 항목에서 $C = P$로 둔 것, 곧 $x \in P$, $y \in D$이고 $x \preceq y$이면 $x \in D$인 $D \subseteq P$이다.

**선형 확장.** $(P, \preceq)$가 유한 부분순서집합이고 $n = |P|$라 하자. 전단사 $\sigma : \{1, \dots, n\} \to P$가 $P$의 **선형 확장**(linear extension)인 것은 정확히 모든 $i, j \in \{1, \dots, n\}$에 대하여 $\sigma(i) \prec \sigma(j)$이면 $i < j$일 때이다. $x \in P$에 대하여 $\sigma^{-1}(x)$를 $\sigma$에서 $x$의 **자리**라 한다. 곧 선형 확장은 $P$의 원소를 $\sigma(1), \sigma(2), \dots, \sigma(n)$으로 한 줄로 늘어놓되 더 작은 원소를 더 앞자리에 둔 것이다.

다음이 성립한다. 아래에서 $(P, \preceq)$는 유한 부분순서집합이고 $n = |P|$이다.

1. (시작 마디를 맨 앞에 두기) $D$가 $P$의 시작 마디이면 $\sigma(\{1, \dots, |D|\}) = D$인 $P$의 선형 확장 $\sigma$가 있다. 특히 모든 유한 부분순서집합에 선형 확장이 있다.
2. (앞부분은 시작 마디이다) 전단사 $\sigma : \{1, \dots, n\} \to P$가 선형 확장인 것은 정확히 $0 \le i \le n$인 모든 정수 $i$에서 $\sigma(\{1, \dots, i\})$가 $P$의 시작 마디일 때이다.
3. (비교 가능하지 않은 두 원소) $x, y \in P$가 비교 가능하지 않으면, $\sigma^{-1}(x) < \sigma^{-1}(y)$인 선형 확장 $\sigma$와 $\tau^{-1}(y) < \tau^{-1}(x)$인 선형 확장 $\tau$가 모두 있다.
4. (선형 확장들이 순서를 정한다) $x, y \in P$에 대하여, $x \preceq y$인 것은 정확히 $P$의 모든 선형 확장 $\sigma$에서 $\sigma^{-1}(x) \le \sigma^{-1}(y)$일 때이다.
5. (전순서로 보기) $\sigma$가 $P$의 선형 확장이면
   $$
   \begin{aligned}
   \sqsubseteq_{\sigma} = \{&(x, y) \in P \times P : \\
   &\sigma^{-1}(x) \le \sigma^{-1}(y)\}
   \end{aligned}
   $$
   는 $P$ 위의 전순서이고, $x \preceq y$이면 $x \sqsubseteq_{\sigma} y$이다. 거꾸로 $\sqsubseteq$가 $P$ 위의 전순서이고 모든 $x, y \in P$에서 $x \preceq y$이면 $x \sqsubseteq y$일 때, $\sqsubseteq$가 $\sqsubseteq_{\sigma}$와 같은 선형 확장 $\sigma$가 정확히 하나 있다. 특히 $P$가 사슬이면 $P$의 선형 확장 $\sigma$는 하나뿐이고, 모든 $i, j$에서 $\sigma(i) \prec \sigma(j)$인 것은 정확히 $i < j$일 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Functions, bijections, inverse functions and images are as in the entries on them, and $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Partial orders, strict parts, comparability and total orders are as in the entry on partial orders, and finite partially ordered sets as in the entry on the covering relation. Initial segments are as in the entry on chains and initial segments. In this entry an "initial segment of $P$" is the notion of that entry with $C = P$, that is, a set $D \subseteq P$ such that $x \in P$, $y \in D$ and $x \preceq y$ imply $x \in D$.

**Linear extension.** Let $(P, \preceq)$ be a finite partially ordered set and $n = |P|$. A bijection $\sigma : \{1, \dots, n\} \to P$ is a **linear extension** of $P$ exactly when, for all $i, j \in \{1, \dots, n\}$, $\sigma(i) \prec \sigma(j)$ implies $i < j$. For $x \in P$ we call $\sigma^{-1}(x)$ the **position** of $x$ in $\sigma$. Thus a linear extension lists the elements of $P$ in a line $\sigma(1), \sigma(2), \dots, \sigma(n)$, with smaller elements in earlier positions.

The following hold. Below, $(P, \preceq)$ is a finite partially ordered set and $n = |P|$.

1. (Putting an initial segment first) If $D$ is an initial segment of $P$, there is a linear extension $\sigma$ of $P$ with $\sigma(\{1, \dots, |D|\}) = D$. In particular every finite partially ordered set has a linear extension.
2. (Front parts are initial segments) A bijection $\sigma : \{1, \dots, n\} \to P$ is a linear extension exactly when $\sigma(\{1, \dots, i\})$ is an initial segment of $P$ for every integer $i$ with $0 \le i \le n$.
3. (Two incomparable elements) If $x, y \in P$ are not comparable, there are both a linear extension $\sigma$ with $\sigma^{-1}(x) < \sigma^{-1}(y)$ and a linear extension $\tau$ with $\tau^{-1}(y) < \tau^{-1}(x)$.
4. (The linear extensions determine the order) For $x, y \in P$, $x \preceq y$ exactly when $\sigma^{-1}(x) \le \sigma^{-1}(y)$ for every linear extension $\sigma$ of $P$.
5. (Viewing them as total orders) If $\sigma$ is a linear extension of $P$, then
   $$
   \begin{aligned}
   \sqsubseteq_{\sigma} = \{&(x, y) \in P \times P : \\
   &\sigma^{-1}(x) \le \sigma^{-1}(y)\}
   \end{aligned}
   $$
   is a total order on $P$, and $x \preceq y$ implies $x \sqsubseteq_{\sigma} y$. Conversely, if $\sqsubseteq$ is a total order on $P$ such that $x \preceq y$ implies $x \sqsubseteq y$ for all $x, y \in P$, there is exactly one linear extension $\sigma$ for which $\sqsubseteq$ equals $\sqsubseteq_{\sigma}$. In particular, if $P$ is a chain, then $P$ has only one linear extension $\sigma$, and for all $i, j$ we have $\sigma(i) \prec \sigma(j)$ exactly when $i < j$.

In the proofs we use (Z1) of the entry on prime numbers and the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

할 일이 여럿 있고 "이 일을 마쳐야 저 일을 할 수 있다"는 조건이 몇 개 붙어 있다고 합시다. 혼자서 일을 하나씩 한다면 조건을 어기지 않는 차례를 정해야 합니다. 그런 차례가 선형 확장입니다. 조건이 없는 두 일은 어느 쪽을 먼저 해도 되므로 차례는 보통 여러 가지입니다.

차례를 만드는 방법은 뒤에서부터 채우는 것입니다. 마지막 자리에는 "이것보다 뒤에 와야 하는 것이 없는" 원소, 곧 극대 원소를 놓을 수 있습니다. 그것을 떼어 내고 남은 원소로 같은 일을 되풀이합니다. 극대 원소가 여럿이면 고를 여지가 생기고, 그래서 선형 확장이 여러 개가 됩니다.

차례 하나만 보면 원래 없던 앞뒤 관계까지 보입니다. $x$가 $y$보다 앞에 있다고 해서 $x \preceq y$인 것은 아닙니다. 그러나 가능한 차례를 모두 모아 놓고 "어느 차례에서나 $x$가 앞"인 쌍만 고르면 원래의 순서가 그대로 나옵니다((4)).

## 증명

:::idea
극대 원소를 마지막 자리에 두는 귀납법으로 선형 확장이 있음을 보인다. 시작 마디 $D$를 앞에 두려면 $D$의 선형 확장 뒤에 $P - D$의 선형 확장을 이어 붙인다. (3)은 $D = P_{\preceq x}$에 이것을 쓴 것이다.
:::

:::hint
$x$와 $y$가 비교 가능하지 않으면 $y$는 $P_{\preceq x} = \{z \in P : z \preceq x\}$에 속하지 않는다. 이 집합은 시작 마디인가?
:::

:::proof
**(1)의 증명.** 먼저 $n = |P|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 원소가 $n$개인 모든 부분순서집합에 선형 확장이 있음을 보인다. $n = 0$이면 $P = \emptyset$이고 공함수 $\emptyset \to \emptyset$은 전단사이며 조건은 확인할 것이 없으므로 선형 확장이다. $|P| = n + 1$이라 하자. $P \ne \emptyset$이므로 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (1)의 (i)에 의해 $P$의 극대 원소 $M$이 있다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $P - \{M\}$은 원소를 $n$개 가지므로 귀납 가정에 의해 제한한 순서 $(P - \{M\}, \preceq)$의 선형 확장 $\sigma'$이 있다. 그 항목의 (a)에 의해 $\sigma = \sigma' \cup \{(n + 1, M)\}$은 $\{1, \dots, n + 1\}$에서 $P$로의 전단사이다. $\sigma(i) \prec \sigma(j)$라 하자. $M$은 극대 원소이므로 $\sigma(i) \ne M$이고 $i \le n$이다. $j = n + 1$이면 $i < j$이고, $j \le n$이면 $\sigma'$이 선형 확장이므로 $i < j$이다. 따라서 $\sigma$는 $P$의 선형 확장이다.

이제 $D$가 $P$의 시작 마디이고 $d = |D|$라 하자. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $|P - D| = n - d$이다. 앞에서 보인 것에 의해 제한한 순서 $(D, \preceq)$의 선형 확장 $\alpha : \{1, \dots, d\} \to D$와 $(P - D, \preceq)$의 선형 확장 $\beta : \{1, \dots, n - d\} \to P - D$가 있다. $1 \le i \le d$이면 $\sigma(i) = \alpha(i)$, $d < i \le n$이면 $\sigma(i) = \beta(i - d)$로 정하자. $i$를 $i - d$로 보내는 함수는 $\{i \in \mathbb{Z} : d < i \le n\}$에서 $\{1, \dots, n - d\}$로의 전단사이고 $D$와 $P - D$는 서로소이며 합집합이 $P$이므로, $\sigma : \{1, \dots, n\} \to P$는 전단사이고 $\sigma(\{1, \dots, d\}) = D$이다. $\sigma(i) \prec \sigma(j)$라 하자. $\sigma(j) \in D$이면 $D$가 시작 마디이므로 $\sigma(i) \in D$이고, $\alpha$가 선형 확장이므로 $i < j$이다. $\sigma(j) \notin D$이고 $\sigma(i) \in D$이면 $i \le d < j$이다. 둘 다 $D$에 속하지 않으면 $\beta$가 선형 확장이므로 $i - d < j - d$, 곧 $i < j$이다. 따라서 $\sigma$는 선형 확장이다.

**(2)의 증명.** $\sigma$가 선형 확장이고 $0 \le i \le n$이라 하자. $y \in \sigma(\{1, \dots, i\})$이고 $x \preceq y$라 하면 $y = \sigma(j)$, $j \le i$이다. $x = y$이면 $x \in \sigma(\{1, \dots, i\})$이다. $x \prec y$이면 $x = \sigma(k)$라 할 때 $k < j \le i$이므로 역시 $x \in \sigma(\{1, \dots, i\})$이다. 따라서 이 집합은 $P$의 시작 마디이다.

거꾸로 모든 $i$에서 $\sigma(\{1, \dots, i\})$가 시작 마디라 하고 $\sigma(i) \prec \sigma(j)$라 하자. $\sigma(j) \in \sigma(\{1, \dots, j\})$이고 이 집합이 시작 마디이므로 $\sigma(i) \in \sigma(\{1, \dots, j\})$이다. $\sigma$가 단사이므로 $i \le j$이고, $\sigma(i) \ne \sigma(j)$이므로 $i \ne j$이다. 따라서 $i < j$이다.

**(3)의 증명.** $D = P_{\preceq x} = \{z \in P : z \preceq x\}$라 하자. [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $D$는 $P$의 시작 마디이고 $x \in D$이며, $x$와 $y$가 비교 가능하지 않으므로 $y \notin D$이다. (1)의 선형 확장 $\sigma$를 잡으면 $x \in \sigma(\{1, \dots, |D|\})$이고 $y \notin \sigma(\{1, \dots, |D|\})$이므로 $\sigma^{-1}(x) \le |D| < \sigma^{-1}(y)$이다. $x$와 $y$의 역할을 바꾸면 $\tau$를 얻는다.

**(4)의 증명.** $x \preceq y$이고 $\sigma$가 선형 확장이라 하자. $x = y$이면 자리가 같고, $x \prec y$이면 $\sigma^{-1}(x) < \sigma^{-1}(y)$이다. 거꾸로 $x \preceq y$가 아니라고 하자. $y \prec x$이면 (1)에 의해 선형 확장 $\sigma$가 있고 $\sigma^{-1}(y) < \sigma^{-1}(x)$이다. $y \prec x$도 아니면 $x$와 $y$는 비교 가능하지 않으므로 (3)에 의해 $\tau^{-1}(y) < \tau^{-1}(x)$인 선형 확장 $\tau$가 있다. 어느 경우이든 $x$의 자리가 $y$의 자리 이하가 아닌 선형 확장이 있다.

**(5)의 증명.** $\sigma^{-1}$이 단사이고 정수의 $\le$가 전순서이므로 $\sqsubseteq_{\sigma}$는 반사적이고 추이적이며, $x \sqsubseteq_{\sigma} y$이고 $y \sqsubseteq_{\sigma} x$이면 두 자리가 같아 $x = y$이고, 어느 두 원소도 비교 가능하다. 따라서 전순서이다. $x \preceq y$이면 $x \sqsubseteq_{\sigma} y$라는 것은 (4)이다.

거꾸로 $\sqsubseteq$가 문장의 조건을 만족하는 전순서이고 $\sqsubset$이 그 엄격한 부분이라 하자. (1)을 유한 부분순서집합 $(P, \sqsubseteq)$에 쓰면, $\sigma(i) \sqsubset \sigma(j)$이면 $i < j$인 전단사 $\sigma : \{1, \dots, n\} \to P$가 있다. $i < j$이면 $\sigma(i) \ne \sigma(j)$이고 $\sigma(j) \sqsubset \sigma(i)$가 아니므로 [[partial-order|부분순서와 전순서]]의 (3)에 의해 $\sigma(i) \sqsubset \sigma(j)$이다. 따라서 $\sigma(i) \sqsubseteq \sigma(j)$인 것은 정확히 $i \le j$일 때이고, $\sqsubseteq$는 $\sqsubseteq_{\sigma}$와 같다. $\sigma(i) \prec \sigma(j)$이면 $\sigma(i) \sqsubseteq \sigma(j)$이고 두 원소가 다르므로 $\sigma(i) \sqsubset \sigma(j)$이고 $i < j$이다. 곧 $\sigma$는 $(P, \preceq)$의 선형 확장이다. $\sqsubseteq$가 $\sqsubseteq_{\sigma}$와 같으면 $\{y \in P : y \sqsubseteq \sigma(i)\} = \sigma(\{1, \dots, i\})$는 원소를 $i$개 가지므로, $x \in P$의 자리는 $|\{y \in P : y \sqsubseteq x\}|$이다. 이 수는 $\sqsubseteq$만으로 정해지므로 $\sigma$는 하나뿐이다.

$P$가 사슬이면 사슬과 시작 마디의 (1)의 (ii)에 의해 $\preceq$가 전순서이다. $\sigma$가 선형 확장이고 $i < j$이면 $\sigma(i)$와 $\sigma(j)$는 다르고 비교 가능하며 $\sigma(j) \prec \sigma(i)$가 아니므로 $\sigma(i) \prec \sigma(j)$이다. 따라서 $\sqsubseteq_{\sigma}$는 $\preceq$와 같고, 방금 보인 유일성에 의해 그런 $\sigma$는 하나뿐이다.
:::

## 예시와 반례

:::example[$12$의 약수의 선형 확장]
$12$의 양의 약수 $1, 2, 3, 4, 6, 12$에 "나눈다"로 순서를 주면 수의 크기로 늘어놓은 $1, 2, 3, 4, 6, 12$는 선형 확장입니다. 나누는 수가 나누어지는 수보다 크지 않기 때문입니다. 다른 것은
$$
\begin{aligned}
&1, 2, 4, 3, 6, 12 \\
&1, 2, 3, 6, 4, 12 \\
&1, 3, 2, 4, 6, 12 \\
&1, 3, 2, 6, 4, 12
\end{aligned}
$$
이고 모두 다섯 개입니다. $1$은 늘 처음이고 $12$는 늘 마지막입니다. $4$와 $6$은 비교 가능하지 않으므로 (3)대로 두 차례가 모두 나옵니다.
:::

:::example[선형 확장이 가장 많은 순서와 가장 적은 순서]
원소가 $n$개이고 서로 다른 두 원소가 모두 비교 가능하지 않으면 조건이 없으므로 $\{1, \dots, n\}$에서 $P$로의 전단사가 모두 선형 확장입니다. 거꾸로 $P$가 사슬이면 (5)에 의해 하나뿐입니다. 원소가 $3$개이면 앞의 경우는 $6$개, 뒤의 경우는 $1$개입니다.
:::

:::counterexample[한 선형 확장으로는 순서를 알 수 없다]
$\{a, b\}$에 두 순서를 줍니다. 하나는 $a \prec b$이고 다른 하나는 $a$와 $b$가 비교 가능하지 않습니다. $a, b$로 늘어놓은 것은 두 순서 모두의 선형 확장입니다. (4)에서 "모든 선형 확장"을 "어떤 선형 확장"으로 바꾸면 거짓이 됩니다.
:::

## 확인 질문

:::check[선형 확장 $\sigma$는 $(\{1, \dots, n\}, \le)$에서 $P$로의 순서를 지키는 함수인가?]
$P$가 사슬일 때에만 그렇습니다. 선형 확장의 조건은 "$\sigma(i) \prec \sigma(j)$이면 $i < j$"이고, 그 방향이 거꾸로입니다. 순서를 지키는 것은 역함수 $\sigma^{-1} : P \to \{1, \dots, n\}$입니다. $\sigma$도 순서를 지키면 어느 두 원소도 비교 가능해집니다.
:::

:::check[$x \lessdot y$이면 $x$와 $y$가 이웃한 자리에 오는 선형 확장이 있는가?]
있습니다. $D = P_{\preceq y} - \{x, y\}$를 생각합니다. $z \in D$이고 $t \preceq z$이면 $t \prec y$이고, $t = x$이면 $x \prec z \prec y$가 되어 $x \lessdot y$에 어긋나므로 $t \in D$입니다. 곧 $D$는 시작 마디이고, $D \cup \{x\}$와 $D \cup \{x, y\}$도 시작 마디입니다. $D$의 선형 확장 뒤에 $x$, $y$를 놓고 나머지의 선형 확장을 이으면 됩니다.
:::
