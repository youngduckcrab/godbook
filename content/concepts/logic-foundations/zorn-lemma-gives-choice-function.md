---
title: 초른 보조정리에서 선택함수로
title_en: From Zorn's Lemma to a Choice Function
aliases: [부분 선택함수, 초른 보조정리와 선택함수, partial choice function, Zorn's lemma implies the axiom of choice]
kind: theorem
field: logic-foundations
msc: ["03E25"]
level: undergrad
summary: 공집합을 원소로 갖지 않는 집합족의 부분 선택함수 전체에 확장 순서를 주면 모든 사슬이 그 안에 상계를 갖고, 그 극대 원소는 정확히 그 집합족의 선택함수이다. 따라서 이 부분순서집합에서 초른 보조정리의 결론이 성립하면 집합족에 선택함수가 있다.
requires: [set, subset, set-operations, power-set, function, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, extension-order-on-partial-functions, choice-function, zorn-lemma]
proof: full
sources:
  - ref: sep-axiom-of-choice
    loc: "1. Origins and Chronology of the Axiom of Choice, sep-ac.txt:84–101; 3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:430–448, 485–504, 559–563"
    checked: original
    note: "출처는 첨수 붙은 집합족 {A_i : i ∈ I} 의 'potential choice function' 을 정의역이 I 의 부분집합인 함수 f 로서 'f(i) ∈ A_i for all i ∈ J' 인 것으로 정의한다(sep-ac.txt:434–436). 적힌 그대로는 J 가 정해져 있지 않고, 뜻으로 보아 f 의 정의역이다. 이 항목의 부분 선택함수는 이것을 첨수 대신 집합족 𝒜 의 원소를 정의역에 두는 꼴로 적은 것이다(선택함수 항목의 집합족의 선택함수와 같은 꼴). 출처는 그런 함수 전체에 확장의 순서를 주면 극대 원소가 정확히 선택함수라는 것을 'It is now easy to see' 라고만 적는다(445–448). (3)이 이것이고, 증명은 이 사이트가 썼다. 출처는 초른 보조정리를 집합들의 모임에서 'nest'(포함으로 비교 가능한 부분 모임)의 합집합에 대해 닫힌 공집합이 아닌 모임(strongly inductive)이 극대 원소를 갖는다는 꼴로도 적고(485–494), 부분 선택함수 전체가 공집합이 아니고 'readily shown to be strongly inductive' 라고만 적은 뒤 초른 보조정리로 선택함수를 얻는다(500–504). (2)가 이 'strongly inductive' 를 사슬의 합집합으로 증명한 것이다. 출처는 초른 보조정리가 선택 공리를 준다는 것을 처음 알아챈 사람이 아르틴인 것으로 보인다고 적는다(559–563). 예 '원소 둘인 집합의 부분 선택함수 열두 개'의 두 극대 원소는 출처가 ℋ = {{0}, {1}, {0, 1}} 의 두 선택함수 f₁, f₂ 로 적는 것(84–101)과 같은 대상이고 원소의 이름만 1, 2 로 다르다."
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "3. Chain Bounding and applications, Corollary 8 앞 문장, p.3"
    checked: original
    note: "출처는 'Since Zorn’s Lemma implies AC, we immediately have:' 로 초른 보조정리에서 선택 공리가 나온다는 것을 증명 없이 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 꼴 진술과 ZL ⇒ AC 증명 확인, SEP·Incatasciato 위치 대조."
added: 2026-12-15
---

:::statement
집합족과 그 합집합 $\bigcup$은 [[family-of-sets|집합족]]의 것이고, 부분함수, $\operatorname{Par}(X, Y)$, 정의역 $\operatorname{dom} f$, 확장, 확장 순서는 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. 상계, 상한, 최소 원소, 극대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 집합족의 선택함수와 $X$의 선택함수는 [[choice-function|선택함수]], "초른 보조정리의 가정과 결론"은 [[zorn-lemma|초른 보조정리]]의 (3)의 것이다. $X$를 집합이라 하고 $\mathcal{A}$를 $\emptyset \notin \mathcal{A}$인 $X$의 집합족이라 하자.

- $f \in \operatorname{Par}(\mathcal{A}, X)$가 $\mathcal{A}$의 **부분 선택함수**(partial choice function)인 것은 정확히 모든 $A \in \operatorname{dom} f$에서 $f(A) \in A$일 때이다. 그 전체의 집합을
  $$
  \begin{aligned}
  &\operatorname{Sel}(\mathcal{A}) \\
  &\quad = \{f \in \operatorname{Par}(\mathcal{A}, X) : \\
  &\qquad f \text{는 } \mathcal{A} \text{의} \\
  &\qquad \text{부분 선택함수}\}
  \end{aligned}
  $$
  로 쓰고, 확장 순서를 $\operatorname{Sel}(\mathcal{A})$로 제한한 순서([[partial-order|부분순서와 전순서]]의 (4))를 주어 부분순서집합 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$로 본다.

다음이 성립한다.

1. (원소 하나를 더하기) $\emptyset \in \operatorname{Sel}(\mathcal{A})$이다. $f \in \operatorname{Sel}(\mathcal{A})$이고 $A \in \mathcal{A}$, $A \notin \operatorname{dom} f$이며 $a \in A$이면 $g = f \cup \{(A, a)\}$는 $\operatorname{Sel}(\mathcal{A})$의 원소이고, $\operatorname{dom} g = \operatorname{dom} f \cup \{A\}$이며, $f \subseteq g$이고 $f \ne g$이다.
2. (사슬의 합집합) $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 모든 사슬 $\mathcal{C}$에 대하여 $\bigcup \mathcal{C} \in \operatorname{Sel}(\mathcal{A})$이고, $\bigcup \mathcal{C}$는 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$에서 $\mathcal{C}$의 상한이다. 따라서 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 모든 사슬은 $\operatorname{Sel}(\mathcal{A})$ 안에 상계를 갖는다. 또 $\emptyset$은 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 최소 원소이다.
3. (극대 원소와 선택함수) $f \in \operatorname{Sel}(\mathcal{A})$에 대하여 다음 셋은 서로 같다.
   - (i) $f$는 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 극대 원소이다.
   - (ii) $\operatorname{dom} f = \mathcal{A}$이다.
   - (iii) $f$는 $\mathcal{A}$에서 $X$로의 함수이고 $\mathcal{A}$의 선택함수이다.

   또 $\mathcal{A}$의 선택함수는 모두 $\operatorname{Sel}(\mathcal{A})$의 원소이다. 따라서 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 극대 원소 전체의 집합은 $\mathcal{A}$의 선택함수 전체의 집합과 같다.
4. (초른 보조정리의 결론에서 선택함수로) $\mathcal{A}$에 선택함수가 있는 것은 정확히 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$가 극대 원소를 가질 때이다. (2)에 의해 이 부분순서집합은 초른 보조정리의 가정 가운데 "모든 사슬이 그 안에 상계를 갖는다"를 만족하므로, 이 부분순서집합에서 초른 보조정리의 결론이 성립하면 $\mathcal{A}$에 선택함수가 있다. 특히 $X$에 선택함수가 있는 것은 정확히 $(\operatorname{Sel}(\mathscr{P}(X) - \{\emptyset\}), \subseteq)$가 극대 원소를 가질 때이다.
:::

:::english
Families of sets and their unions $\bigcup$, partial functions, $\operatorname{Par}(X, Y)$, the domain $\operatorname{dom} f$, extensions, the extension order, upper bounds, suprema, least and maximal elements, chains, choice functions of a family of sets and of a set $X$, and "the hypothesis and conclusion of Zorn's lemma" (in the form (3) of that entry) are as defined earlier. Let $X$ be a set and let $\mathcal{A}$ be a family of subsets of $X$ with $\emptyset \notin \mathcal{A}$.

- An element $f \in \operatorname{Par}(\mathcal{A}, X)$ is a **partial choice function** of $\mathcal{A}$ exactly when $f(A) \in A$ for every $A \in \operatorname{dom} f$. The set of all of them is denoted
  $$
  \begin{aligned}
  &\operatorname{Sel}(\mathcal{A}) \\
  &\quad = \{f \in \operatorname{Par}(\mathcal{A}, X) : \\
  &\qquad f \text{ is a partial choice} \\
  &\qquad \text{function of } \mathcal{A}\},
  \end{aligned}
  $$
  and it is regarded as the partially ordered set $(\operatorname{Sel}(\mathcal{A}), \subseteq)$ with the extension order restricted to $\operatorname{Sel}(\mathcal{A})$.

The following hold.

1. (Adding one element) $\emptyset \in \operatorname{Sel}(\mathcal{A})$. If $f \in \operatorname{Sel}(\mathcal{A})$, $A \in \mathcal{A}$, $A \notin \operatorname{dom} f$ and $a \in A$, then $g = f \cup \{(A, a)\}$ is an element of $\operatorname{Sel}(\mathcal{A})$, $\operatorname{dom} g = \operatorname{dom} f \cup \{A\}$, $f \subseteq g$ and $f \ne g$.
2. (Unions of chains) For every chain $\mathcal{C}$ of $(\operatorname{Sel}(\mathcal{A}), \subseteq)$ we have $\bigcup \mathcal{C} \in \operatorname{Sel}(\mathcal{A})$, and $\bigcup \mathcal{C}$ is the supremum of $\mathcal{C}$ in $(\operatorname{Sel}(\mathcal{A}), \subseteq)$. Hence every chain of $(\operatorname{Sel}(\mathcal{A}), \subseteq)$ has an upper bound in $\operatorname{Sel}(\mathcal{A})$. Moreover, $\emptyset$ is the least element of $(\operatorname{Sel}(\mathcal{A}), \subseteq)$.
3. (Maximal elements and choice functions) For $f \in \operatorname{Sel}(\mathcal{A})$ the following three are equivalent.
   - (i) $f$ is a maximal element of $(\operatorname{Sel}(\mathcal{A}), \subseteq)$.
   - (ii) $\operatorname{dom} f = \mathcal{A}$.
   - (iii) $f$ is a function from $\mathcal{A}$ to $X$ and a choice function of $\mathcal{A}$.

   Moreover, every choice function of $\mathcal{A}$ is an element of $\operatorname{Sel}(\mathcal{A})$. Hence the set of maximal elements of $(\operatorname{Sel}(\mathcal{A}), \subseteq)$ equals the set of choice functions of $\mathcal{A}$.
4. (From the conclusion of Zorn's lemma to a choice function) $\mathcal{A}$ has a choice function exactly when $(\operatorname{Sel}(\mathcal{A}), \subseteq)$ has a maximal element. By (2) this partially ordered set satisfies the hypothesis of Zorn's lemma that every chain has an upper bound in it; so if the conclusion of Zorn's lemma holds in this partially ordered set, then $\mathcal{A}$ has a choice function. In particular, $X$ has a choice function exactly when $(\operatorname{Sel}(\mathscr{P}(X) - \{\emptyset\}), \subseteq)$ has a maximal element.
:::

## 직관

선택함수를 한꺼번에 만들지 못할 때, 일부 집합에서만 원소를 정해 둔 것을 생각합니다. 그것이 부분 선택함수입니다. 퍼즐을 맞추다 만 판처럼, 몇 칸은 채웠고 나머지는 비어 있습니다. 빈 칸이 하나라도 있으면 그 칸의 집합은 공집합이 아니므로 원소 하나를 넣어 판을 늘릴 수 있고(1), 그래서 더 늘릴 수 없는 판, 곧 극대 원소는 빈 칸이 없는 판, 곧 선택함수입니다(3). 비유의 "칸"이 $\mathcal{A}$의 원소이고, "채운 칸"이 $\operatorname{dom} f$입니다.

빈 칸 하나를 채우는 데에는 선택함수가 필요 없습니다. 원소가 있는 집합에서 원소 하나를 잡는 것은 "있다"를 한 번 쓰는 것이기 때문입니다. 어려운 것은 모든 칸을 한꺼번에 채우는 것이고, 이 항목은 그 일을 "극대 원소가 있다"는 말로 바꿉니다. 사슬의 합집합이 다시 부분 선택함수라는 (2) 덕분에 초른 보조정리의 사슬 가정은 언제나 성립하므로, 남는 것은 결론뿐입니다.

[[zorn-lemma|초른 보조정리]]의 (3)을 이 부분순서집합에 그대로 쓰려면 $\operatorname{Sel}(\mathcal{A})$ 자신의 선택함수를 가정해야 합니다. 그래서 (4)는 선택함수를 가정하는 대신 초른 보조정리의 결론이 이 부분순서집합에서 성립한다는 것을 가정으로 둡니다. 모든 부분순서집합에서 그 결론이 성립한다는 문장과 선택 공리의 관계는 [[choice-zorn-well-ordering-equivalence|선택 공리, 초른 보조정리, 정렬 정리]]가 다룹니다.

## 증명

:::idea
$\operatorname{Sel}(\mathcal{A})$는 사슬의 합집합에 대해 닫혀 있고, 정의역이 $\mathcal{A}$가 아닌 부분 선택함수는 빈 자리에 원소 하나를 더해 늘릴 수 있습니다.
:::

:::hint
(2)에서 $\bigcup \mathcal{C}$의 값은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 (6)에 의해 $\mathcal{C}$의 어느 원소의 값과 같습니다.
:::

:::hint
(3)의 (i)에서 (ii)는 대우로 보이세요. $\operatorname{dom} f \ne \mathcal{A}$이면 (1)을 쓸 수 있습니다. 여기서 $\emptyset \notin \mathcal{A}$가 쓰입니다.
:::

:::proof
아래에서 "확장 (n)"은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 번호이다. $\mathcal{A}$는 $X$의 집합족이므로 집합이고, $\operatorname{Par}(\mathcal{A}, X)$는 $\mathscr{P}(\mathcal{A} \times X)$의 부분집합이다. $\operatorname{Sel}(\mathcal{A})$는 $\operatorname{Par}(\mathcal{A}, X)$의 부분집합으로 조건에 의해 정해진다. $f \in \operatorname{Par}(\mathcal{A}, X)$이면 $\operatorname{dom} f \subseteq \mathcal{A}$이다.

**1의 증명.** 확장 (1)의 (i)에 의해 $\emptyset \in \operatorname{Par}(\mathcal{A}, X)$이고 $\operatorname{dom} \emptyset = \emptyset$이므로, 조건 "모든 $A \in \operatorname{dom} \emptyset$에서 $\emptyset(A) \in A$"는 저절로 성립한다. 따라서 $\emptyset \in \operatorname{Sel}(\mathcal{A})$이다.

이제 $f$, $A$, $a$가 (1)의 가정을 만족한다고 하자. $a \in A \subseteq X$이므로 $h = \{(A, a)\}$는 $\{A\}$에서 $X$로의 함수이고, $\{A\} \subseteq \mathcal{A}$이므로 확장 (1)의 (ii)에 의해 $h \in \operatorname{Par}(\mathcal{A}, X)$이고 $\operatorname{dom} h = \{A\}$이다. $A \notin \operatorname{dom} f$이므로 $\operatorname{dom} f \cap \operatorname{dom} h = \emptyset$이고, 따라서 "모든 $x \in \operatorname{dom} f \cap \operatorname{dom} h$에서 $f(x) = h(x)$"는 저절로 성립해 $f$와 $h$는 서로 맞는다. 확장 (4)의 (i)에 의해 $g = f \cup h \in \operatorname{Par}(\mathcal{A}, X)$이고 $\operatorname{dom} g = \operatorname{dom} f \cup \{A\}$이다. $f \subseteq g$이므로 확장 (2)에 의해 $g$는 $f$의 확장이고, 모든 $B \in \operatorname{dom} f$에서 $g(B) = f(B) \in B$이다. $(A, a) \in g$이므로 $g(A) = a \in A$이다. $\operatorname{dom} g$의 원소는 $\operatorname{dom} f$에 속하거나 $A$이므로 $g \in \operatorname{Sel}(\mathcal{A})$이다. $A \in \operatorname{dom} g$이고 $A \notin \operatorname{dom} f$이므로 $f \ne g$이다.

**2의 증명.** $\mathcal{C}$를 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 사슬이라 하자. $\operatorname{Sel}(\mathcal{A}) \subseteq \operatorname{Par}(\mathcal{A}, X)$이므로 [[chain-and-initial-segment|사슬과 시작 마디]]의 (1)의 (iv)에 의해 $\mathcal{C}$는 $(\operatorname{Par}(\mathcal{A}, X), \subseteq)$의 사슬이다. 확장 (6)에 의해 $\bigcup \mathcal{C} \in \operatorname{Par}(\mathcal{A}, X)$이고, $B \in \operatorname{dom} \bigcup \mathcal{C}$이면 $B \in \operatorname{dom} f$인 $f \in \mathcal{C}$가 있으며 $\bigl(\bigcup \mathcal{C}\bigr)(B) = f(B)$이다. $f \in \operatorname{Sel}(\mathcal{A})$이므로 $f(B) \in B$이다. 따라서 $\bigcup \mathcal{C} \in \operatorname{Sel}(\mathcal{A})$이다. ($\mathcal{C} = \emptyset$이면 $\bigcup \mathcal{C} = \emptyset$이고, 이것은 (1)에서 본 대로 $\operatorname{Sel}(\mathcal{A})$의 원소이다.)

이것이 모든 사슬에서 성립하므로 확장 (7)을 $\mathcal{Q} = \operatorname{Sel}(\mathcal{A})$로 쓸 수 있다. 그러면 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 모든 사슬 $\mathcal{C}$는 그 안에서 상한 $\bigcup \mathcal{C}$를 갖고, 특히 그 안에 상계를 가지며, $\emptyset$은 그 최소 원소이다.

**3의 증명.** (ii)에서 (iii): $\operatorname{dom} f = \mathcal{A}$이면 확장 (1)의 (ii)에 의해 $f$는 $\mathcal{A}$에서 $X$로의 함수이고, $f \in \operatorname{Sel}(\mathcal{A})$이므로 모든 $A \in \mathcal{A}$에서 $f(A) \in A$이다. 곧 $f$는 $\mathcal{A}$의 선택함수이다.

(iii)에서 (ii): $f$가 $\mathcal{A}$에서 $X$로의 함수이면 확장 (1)의 (ii)에 의해 $\operatorname{dom} f = \mathcal{A}$이다.

(ii)에서 (i): $\operatorname{dom} f = \mathcal{A}$라 하고 $g \in \operatorname{Sel}(\mathcal{A})$가 $f \subseteq g$라 하자. $(B, y) \in g$이면 $B \in \operatorname{dom} g \subseteq \mathcal{A} = \operatorname{dom} f$이다. 확장 (2)에 의해 $g$는 $f$의 확장이므로 $y = g(B) = f(B)$이고, 따라서 $(B, y) \in f$이다. 곧 $g \subseteq f$이고 $g = f$이다. 그러므로 $f \subseteq g$이고 $f \ne g$인 $g \in \operatorname{Sel}(\mathcal{A})$는 없고, $f$는 극대 원소이다.

(i)에서 (ii): 대우를 보이자. $\operatorname{dom} f \ne \mathcal{A}$라 하자. $\operatorname{dom} f \subseteq \mathcal{A}$이므로 $A \in \mathcal{A}$이고 $A \notin \operatorname{dom} f$인 $A$가 있다. $\emptyset \notin \mathcal{A}$이므로 $A \ne \emptyset$이고, $a \in A$인 $a$가 있다. (1)에 의해 $g = f \cup \{(A, a)\} \in \operatorname{Sel}(\mathcal{A})$이고 $f \subseteq g$, $f \ne g$이므로 $f$는 극대 원소가 아니다.

끝으로 $c$가 $\mathcal{A}$의 선택함수이면 $c$는 $\mathcal{A}$에서 $X$로의 함수이므로 확장 (1)의 (ii)에 의해 $c \in \operatorname{Par}(\mathcal{A}, X)$, $\operatorname{dom} c = \mathcal{A}$이고, 모든 $A \in \mathcal{A}$에서 $c(A) \in A$이므로 $c \in \operatorname{Sel}(\mathcal{A})$이다. 이것과 (i), (iii)이 같다는 것에서 극대 원소 전체의 집합과 선택함수 전체의 집합이 같다.

**4의 증명.** $(\operatorname{Sel}(\mathcal{A}), \subseteq)$의 극대 원소 $f$가 있으면 (3)에 의해 $f$는 $\mathcal{A}$의 선택함수이다. 거꾸로 $\mathcal{A}$의 선택함수 $c$가 있으면 (3)에 의해 $c$는 극대 원소이다. 둘째 문장은 이것과 (2)를 함께 적은 것이다. 마지막 문장: $\mathscr{P}(X) - \{\emptyset\}$은 $\emptyset$을 원소로 갖지 않는 $X$의 집합족이고, [[choice-function|선택함수]]의 정의에 의해 그 선택함수가 곧 $X$의 선택함수이다. 앞의 결과를 $\mathcal{A} = \mathscr{P}(X) - \{\emptyset\}$으로 쓰면 된다.
:::

## 예시와 반례

:::example[원소 둘인 집합의 부분 선택함수 열두 개]
$X = \{1, 2\}$이고 $\mathcal{A} = \mathscr{P}(X) - \{\emptyset\} = \{\{1\}, \{2\}, \{1, 2\}\}$라 합시다. 부분 선택함수는 세 집합마다 "값을 정하지 않는다" 또는 그 집합의 원소 하나를 정하는 것이므로, $\{1\}$에서 $2$가지, $\{2\}$에서 $2$가지, $\{1, 2\}$에서 $3$가지, 모두 $2 \cdot 2 \cdot 3 = 12$개입니다. 그 가운데 극대 원소는 세 집합에서 모두 값을 정한 것이고, $\{1, 2\}$에서의 값만 고를 수 있으므로
$$
\begin{aligned}
&\{(\{1\}, 1), (\{2\}, 2), (\{1, 2\}, 1)\}, \\
&\{(\{1\}, 1), (\{2\}, 2), (\{1, 2\}, 2)\}
\end{aligned}
$$
두 개입니다. (3)대로 이것이 $X$의 선택함수 전체입니다. 예를 들어 $\emptyset \subseteq \{(\{1, 2\}, 2)\} \subseteq \{(\{1\}, 1), (\{1, 2\}, 2)\}$는 사슬이고, 그 합집합 $\{(\{1\}, 1), (\{1, 2\}, 2)\}$가 (2)의 상한입니다. 이 상한은 $\{2\}$에서 값이 없으므로 극대가 아니고, (1)대로 $(\{2\}, 2)$를 더해 늘릴 수 있습니다.
:::

:::counterexample[공집합을 원소로 갖는 집합족]
(3)의 "(i)이면 (ii)"는 $\emptyset \notin \mathcal{A}$를 씁니다. 이 가정을 빼고 $X = \{1\}$, $\mathcal{A} = \{\emptyset\}$으로 같은 정의를 따라가 봅시다. 부분 선택함수 $f$의 정의역에 $\emptyset$이 들어 있으면 $f(\emptyset) \in \emptyset$이어야 하는데 그런 원소는 없으므로, 부분 선택함수는 정의역이 공집합인 $\emptyset$ 하나뿐입니다. 이 하나뿐인 원소는 극대 원소이지만 정의역이 $\emptyset \ne \mathcal{A}$이므로 $\mathcal{A}$의 선택함수가 아닙니다. 실제로 $\{\emptyset\}$에는 선택함수가 없습니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전의 선택 공리 항목은 부분 선택함수들에 확장의 순서를 주면 극대 원소가 바로 선택함수라는 것을 적고, 그 모임이 공집합이 아니고 사슬의 합집합에 대해 닫혀 있다는 것을 보이면 초른 보조정리로 선택함수를 얻는다고 적습니다(3절). 같은 항목의 연표는 초른 보조정리가 선택 공리를 준다는 것, 곧 둘이 같다는 것을 처음 알아챈 사람이 아르틴인 것으로 보인다고 적습니다.

## 확인 질문

:::check[$\mathcal{A} = \emptyset$이면 $\operatorname{Sel}(\mathcal{A})$와 그 극대 원소는 무엇인가?]
$\emptyset \times X = \emptyset$이므로 $\operatorname{Par}(\emptyset, X) \subseteq \mathscr{P}(\emptyset) = \{\emptyset\}$이고, (1)에 의해 $\operatorname{Sel}(\emptyset) = \{\emptyset\}$입니다. 하나뿐인 원소 $\emptyset$이 극대 원소이고, 정의역이 $\emptyset = \mathcal{A}$이므로 (3)대로 $\mathcal{A}$의 선택함수입니다. [[choice-function|선택함수]]의 (1)에서 공집합의 선택함수가 정의역이 공집합인 함수였던 것과 같은 모습입니다.
:::

:::check[$\mathcal{A}$의 원소가 모두 원소 하나인 집합이면 $(\operatorname{Sel}(\mathcal{A}), \subseteq)$는 최대 원소를 갖는가?]
갖습니다. $A \in \mathcal{A}$마다 $A = \{a\}$인 $a$가 하나뿐이므로 조건 "$A = \{a\}$"로 정한 $c = \{(A, a) \in \mathcal{A} \times X : A = \{a\}\}$는 $\mathcal{A}$의 선택함수이고, (3)에 의해 $c \in \operatorname{Sel}(\mathcal{A})$입니다. $f \in \operatorname{Sel}(\mathcal{A})$이고 $(A, y) \in f$이면 $y = f(A) \in A = \{c(A)\}$이므로 $y = c(A)$, 곧 $(A, y) \in c$입니다. 따라서 모든 $f$에서 $f \subseteq c$이고, $c$는 최대 원소입니다.
:::
