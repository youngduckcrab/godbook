---
title: 추이적 집합과 폰 노이만 서수
title_en: "Transitive Sets and von Neumann Ordinals"
aliases: [추이적 집합, 폰 노이만 서수, 폰 노이만의 서수, 부랄리포르티 역설, transitive set, von Neumann ordinal, Burali-Forti paradox]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "원소가 모두 자기의 부분집합인 집합을 추이적 집합이라 하고, 소속 관계로 정렬된 추이적 집합을 폰 노이만 서수라 한다. 두 폰 노이만 서수는 같거나 하나가 다른 하나의 원소이고 순서동형이면 같다는 것, 원소가 n 개인 것이 하나씩 있다는 것, 모두를 원소로 갖는 집합은 없다는 것을 증명한다."
requires: [set, subset, power-set, set-operations, relation, function, image-and-preimage, family-of-sets, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, mathematical-induction, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, well-ordered-set, well-founded-relation, extensional-well-founded-relation, order-type-in-a-hartogs-set]
sources:
  - ref: open-logic-project-text
    loc: "Von Neumann's Construction of the Ordinals, content/set-theory/ordinals/vn.tex:26–44; Basic Properties of the Ordinals, ordmemberord 부터 probunionordinalsordinal 까지, content/set-theory/ordinals/basic.tex:13–209; Successor and Limit Ordinals, content/set-theory/ordinals/opps.tex:11–39"
    checked: original
    note: "(2)는 ordmemberord, (3)은 ordtrichotomy 와 ordinalsaresubsets, (4)는 ordisoidentity, (5)의 (iv)는 corordtransitiveord, (7)은 buraliforti 에 대응한다. (5)의 (iii)의 앞부분은 출처에 연습문제(probunionordinalsordinal)로 있고, (5)의 (ii)는 opps.tex 의 다음 서수에 관한 명제에 대응한다. 예시 '처음 네 개'는 vn.tex 이 처음에 적는 서수들과 같은 대상이다. 출처는 집합만을 대상으로 다루므로 원소가 집합이라는 조건을 적지 않지만, 이 항목은 정의에 적는다. 이 항목의 (3)의 증명은 교집합을 보는 방법으로 출처의 증명과 다르고, 합집합은 어떤 집합의 집합족인 경우만 말한다."
  - ref: open-logic-project-text
    loc: "Ordinals as Order-Types, thmOrdinalRepresentation, content/set-theory/ordinals/ordtype.tex:10–43"
    checked: original
    note: "모든 정렬집합이 폰 노이만 서수 하나와 순서동형이라는 정리이다. 출처는 치환 공리를 써서 증명하고, 이 항목은 이 정리를 진술하지 않는다."
  - ref: mathlib4-set-theory
    loc: "IsTransitive, IsOrdinal 과 그 성질, SetTheory/ZFC/Ordinal.lean:43–260; isOrdinal_notCMem_univ, SetTheory/ZFC/Ordinal.lean:401"
    checked: original
    note: "출처의 집합에서는 소속 관계가 늘 정초이므로 IsOrdinal 은 추이성만 요구하고, 정렬과 같다는 것을 isOrdinal_iff_isWellOrder 로 증명한다. 이 항목은 소속 관계가 정초라고 가정하지 않으므로 정렬 순서라는 조건을 정의에 둔다. IsTransitive 의 inter(56), sUnion'(68), powerset(86)이 (1)의 (ii)에, subset_iff_eq_or_mem(158)과 mem_trichotomous(203)가 (3)의 (iii)과 (ii)에, isOrdinal_iff_forall_mem_isOrdinal(152)이 (5)의 (iv)에, isOrdinal_empty(254)와 isOrdinal_succ(257)가 (5)의 (i)과 (ii)에, isOrdinal_notCMem_univ 가 (7)에 대응한다."
  - ref: stacks-project-sets
    loc: "Ordinals 절(태그 05N1), sets.tex:85–115"
    checked: original
    note: "출처도 추이적이고 소속 관계로 정렬되는 집합을 서수라 정한다. 다음 서수가 서수라는 것, 서수의 집합의 합집합이 그 상한이라는 것, 서수 전체가 집합이 아니라는 것을 증명 없이 적으며, 이것이 (5)의 (ii), (iii)과 (7)에 대응한다. 정렬집합마다 순서동형인 서수가 하나뿐이라는 말의 하나뿐이라는 부분이 (4)의 마지막 문장이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
집합과 그 원소, 부분집합은 [[set|집합]], [[subset|부분집합]]의 것이고, 정렬 순서와 그 엄격한 부분은 [[well-ordered-set|정렬집합]], [[partial-order|부분순서와 전순서]]의 것이다. $E$-닫힌 부분집합과 $\operatorname{pred}_E$는 [[well-founded-relation|정초 관계]]의 것이고, 외연적이라는 것과 관계의 동형사상은 [[extensional-well-founded-relation|외연적인 정초 관계]]의 것이다.

**추이적 집합.** 집합 $a$가 **추이적 집합**(transitive set)인 것은 정확히 $a$의 모든 원소가 집합이고 $a$의 부분집합일 때이다. 곧 $x \in y$이고 $y \in a$이면 $x \in a$라는 것이다. 관계가 추이적이라는 말과는 다른 뜻이므로 늘 "추이적 집합"이라고 쓴다. 집합 $a$의 원소가 모두 집합일 때 $a$ 위의 관계

$$
{\in_a} = \{(x, y) \in a \times a : x \in y\}
$$

를 $a$ 위의 **소속 관계**라 한다.

**폰 노이만 서수.** 추이적 집합 $a$가 **폰 노이만 서수**(von Neumann ordinal)인 것은 정확히 $\in_a$가 $a$ 위의 어떤 정렬 순서의 엄격한 부분일 때이다. 그 정렬 순서는 "$x \in y$이거나 $x = y$"로 하나뿐이고, $a$를 정렬집합으로 볼 때는 늘 이 순서를 준다. 폰 노이만 서수는 집합 $X$의 서수, 곧 [[order-type-in-a-hartogs-set|순서형과 서수]]의 $H(X)$의 원소와 다른 것이고, 그냥 "서수"라고 줄여 쓰지 않는다.

다음이 성립한다.

1. (추이적 집합)
   - (i) $a$가 추이적 집합이고 $y \in a$이면 $\operatorname{pred}_{\in_a}(y) = y$이다. 따라서 $\in_a$는 외연적이고, $a$의 $\in_a$-닫힌 부분집합은 정확히 $a$의 부분집합인 추이적 집합이다.
   - (ii) $\emptyset$은 추이적 집합이다. $a$와 $b$가 추이적 집합이면 $a \cap b$, $a \cup \{a\}$, 멱집합 $\mathscr{P}(a)$도 추이적 집합이다. $Z$가 집합이고 $\mathcal{A}$가 추이적 집합들로 된 $Z$의 [[family-of-sets|집합족]]이면 $\bigcup \mathcal{A}$는 추이적 집합이다.
2. (원소) $a$가 폰 노이만 서수이면 $a \notin a$이다. 또 $b \in a$이면 $b$는 폰 노이만 서수이고 $b$는 $a$의 원소 가운데 $b$ 앞에 있는 것 전체의 집합, 곧 $b = \{x \in a : x \in b\}$이다.
3. (비교) $a$와 $b$가 폰 노이만 서수라 하자.
   - (i) $a$의 부분집합인 추이적 집합은 $a$이거나 $a$의 원소이다.
   - (ii) $a \in b$, $a = b$, $b \in a$ 가운데 정확히 하나가 성립한다.
   - (iii) $a \subseteq b$인 것은 정확히 $a \in b$이거나 $a = b$일 때이다.
4. (순서동형이면 같다) $a$, $b$가 추이적 집합이고 $\in_a$가 정초이며 $f : a \to b$가 $\in_a$와 $\in_b$에 대한 동형사상이면 $a = b$이고 $f$는 항등함수이다. 특히 두 폰 노이만 서수가 순서동형이면 둘은 같다.
5. (만드는 법)
   - (i) $\emptyset$은 폰 노이만 서수이다.
   - (ii) $a$가 폰 노이만 서수이면 $a \cup \{a\}$도 폰 노이만 서수이고, $a \in c$이고 $c \in a \cup \{a\}$인 집합 $c$는 없다.
   - (iii) $Z$가 집합이고 $\mathcal{A}$가 폰 노이만 서수들로 된 $Z$의 집합족이면 $\bigcup \mathcal{A}$는 폰 노이만 서수이고, 모든 $a \in \mathcal{A}$에서 $a \in \bigcup \mathcal{A}$이거나 $a = \bigcup \mathcal{A}$이다.
   - (iv) 추이적 집합 $s$의 원소가 모두 폰 노이만 서수이면 $s$는 폰 노이만 서수이다.
6. (유한한 것) $n \ge 0$인 정수마다 원소를 $n$개 갖는 폰 노이만 서수가 정확히 하나 있다. 이것을 $\nu_n$으로 쓰면 $\nu_0 = \emptyset$, $\nu_{n+1} = \nu_n \cup \{\nu_n\}$이고
   $$
   \nu_n = \{\nu_k : 0 \le k < n\}
   $$
   이다. $m, n \ge 0$이면 $\nu_m \in \nu_n$인 것은 정확히 $m < n$일 때이다.
7. (모두를 모은 집합은 없다) 폰 노이만 서수를 모두 원소로 갖는 집합은 없다.
:::

:::english
A set $a$ is **transitive** if every element of $a$ is a set and a subset of $a$. For a set $a$ of sets, let ${\in_a} = \{(x, y) \in a \times a : x \in y\}$. A transitive set $a$ is a **von Neumann ordinal** if $\in_a$ is the strict part of a well-order on $a$.

1. (i) If $a$ is transitive and $y \in a$, then $\operatorname{pred}_{\in_a}(y) = y$. Hence $\in_a$ is extensional, and the $\in_a$-closed subsets of $a$ are exactly the transitive subsets of $a$. (ii) $\emptyset$ is transitive; if $a$ and $b$ are transitive, so are $a \cap b$, $a \cup \{a\}$ and $\mathscr{P}(a)$; if $\mathcal{A}$ is a family of subsets of a set $Z$ consisting of transitive sets, then $\bigcup \mathcal{A}$ is transitive.
2. If $a$ is a von Neumann ordinal, then $a \notin a$, and every $b \in a$ is a von Neumann ordinal with $b = \{x \in a : x \in b\}$.
3. Let $a$, $b$ be von Neumann ordinals. (i) A transitive subset of $a$ is $a$ itself or an element of $a$. (ii) Exactly one of $a \in b$, $a = b$, $b \in a$ holds. (iii) $a \subseteq b$ if and only if $a \in b$ or $a = b$.
4. If $a$, $b$ are transitive, $\in_a$ is well-founded and $f : a \to b$ is an isomorphism for $\in_a$ and $\in_b$, then $a = b$ and $f$ is the identity. In particular, order-isomorphic von Neumann ordinals are equal.
5. (i) $\emptyset$ is a von Neumann ordinal. (ii) If $a$ is one, so is $a \cup \{a\}$, and no set $c$ satisfies $a \in c \in a \cup \{a\}$. (iii) If $\mathcal{A}$ is a family of subsets of a set $Z$ consisting of von Neumann ordinals, then $\bigcup \mathcal{A}$ is a von Neumann ordinal, and each $a \in \mathcal{A}$ is an element of $\bigcup \mathcal{A}$ or equal to it. (iv) A transitive set of von Neumann ordinals is a von Neumann ordinal.
6. For every integer $n \ge 0$ there is exactly one von Neumann ordinal $\nu_n$ with $n$ elements. We have $\nu_0 = \emptyset$, $\nu_{n+1} = \nu_n \cup \{\nu_n\}$ and $\nu_n = \{\nu_k : 0 \le k < n\}$, and $\nu_m \in \nu_n$ if and only if $m < n$.
7. No set has all von Neumann ordinals as elements.
:::

## 직관

이 강의는 정렬의 모양을 동치류로 나타냈습니다. 모양마다 대표를 하나씩 고르지 않고, $X$의 부분집합 위의 정렬을 순서동형인 것끼리 묶은 것이 $X$의 서수였습니다. 많은 교재는 다른 길을 갑니다. 정렬집합의 모양마다 표준이 되는 정렬집합을 하나 정하는데, 그것이 폰 노이만 서수입니다.

생각은 단순합니다. 정렬집합의 원소를 "자기 앞의 원소 전체의 집합"으로 바꾸어 적는 것입니다. 첫 원소 앞에는 아무것도 없으므로 첫 원소는 $\emptyset$입니다. 둘째 원소 앞에는 $\emptyset$뿐이므로 둘째는 $\{\emptyset\}$이고, 셋째는 $\{\emptyset, \{\emptyset\}\}$입니다. 이렇게 적으면 "앞에 있다"가 "원소이다"와 같아져서 순서를 따로 적을 필요가 없습니다. (2)의 $b = \{x \in a : x \in b\}$가 이 생각을 식으로 쓴 것입니다.

추이적 집합이라는 조건은 이 읽기를 가능하게 합니다. $y \in a$일 때 $y$의 원소가 모두 $a$에 들어 있으므로, $a$ 안에서 보는 $y$의 앞 원소의 집합이 바로 $y$ 자신입니다. 그래서 추이적 집합의 소속 관계는 저절로 외연적이고, 동형사상이 하나로 정해지는 성질은 여기서 "동형이면 아예 같은 집합이다"로 강해집니다.

폰 노이만 서수가 정렬집합마다 하나씩 있는지는 다른 물음입니다. 정렬집합 $W$의 원소를 앞에서부터 바꾸어 적으려면, 바꾸어 적은 결과들이 한 집합에 모인다는 것을 알아야 합니다. Open Logic Project 의 책은 이 자리에서 치환 공리를 씁니다. 이 사이트는 치환 공리를 받아들이지 않으므로 (5)와 (6)에서 만들 수 있는 것까지만 말합니다. 폰 노이만 서수 $a$가 있고 $|a| \le |X|$이면 $a$의 순서형 $\operatorname{ot}_X(a)$가 있고, (4)에 의해 서로 다른 폰 노이만 서수의 순서형은 서로 다릅니다.

(7)은 부랄리포르티 역설이라 불리는 것입니다. 폰 노이만 서수를 모두 모은 것이 집합이라면 그 자신이 폰 노이만 서수가 되어 자기의 원소가 됩니다. 모순이 나오는 것은 모두를 모은 집합이 있다고 가정했기 때문입니다.

## 증명

:::idea
(3)이 핵심입니다. $a$의 부분집합인 추이적 집합 $c$가 $a$와 다르면 $a$에서 $c$에 빠진 첫 원소가 바로 $c$입니다. 이것을 $c = a \cap b$에 쓰면, $a$와 $b$가 서로 포함하지 않을 때 $a \cap b$가 자기의 원소가 되어 모순입니다.
:::

:::hint
$m$을 $a - c$의 최소 원소라 하고 $m = c$를 보이세요. $x \in c$이면 $x$와 $m$은 $a$ 안에서 비교할 수 있습니다. $m \in x$이거나 $m = x$이면 무엇이 잘못되나요?
:::

:::proof
**1의 증명.** (i) $y \in a$이면 $y \subseteq a$이므로 $\{x \in a : x \in y\} = y$이다. 따라서 $y, z \in a$이고 $\operatorname{pred}_{\in_a}(y) = \operatorname{pred}_{\in_a}(z)$이면 $y = z$이다. $D \subseteq a$가 $\in_a$-닫힌 부분집합이라는 것은 모든 $y \in D$에서 $y \subseteq D$라는 것이고, $D$의 원소는 $a$의 원소이므로 모두 집합이다. 이것은 $D$가 추이적 집합이라는 것이다.

(ii) $\emptyset$에는 원소가 없다. $x \in a \cap b$이면 $x \subseteq a$이고 $x \subseteq b$이므로 $x \subseteq a \cap b$이다. $x \in a \cup \{a\}$이면 $x \in a$이거나 $x = a$이고, 어느 경우에나 $x \subseteq a \subseteq a \cup \{a\}$이다. $x \in \mathscr{P}(a)$이면 $x \subseteq a$이고, $x$의 원소 $y$는 $a$의 원소이므로 $y \subseteq a$, 곧 $y \in \mathscr{P}(a)$이다. 따라서 $x \subseteq \mathscr{P}(a)$이다. $x \in \bigcup \mathcal{A}$이면 $x \in a$인 $a \in \mathcal{A}$가 있고 $x \subseteq a \subseteq \bigcup \mathcal{A}$이다.

**2의 증명.** $a \in a$라 하자. $x = a$는 $a$의 원소이고 $x \in x$이므로 $\in_a$가 비반사적이라는 것에 어긋난다. 따라서 $a \notin a$이다.

$b \in a$라 하자. $b \subseteq a$이므로 $b = \{x \in a : x \in b\}$이고 $b$의 원소는 모두 집합이다. $x \in b$이고 $y \in x$이면 $x \in a$이고, $a$가 추이적 집합이므로 $y \in a$이다. $y, x, b$는 $a$의 원소이고 $y \in x$, $x \in b$이므로 엄격한 순서 $\in_a$의 추이성에 의해 $y \in b$이다. 따라서 $x \subseteq b$이고 $b$는 추이적 집합이다. $\in_b$는 $\in_a$를 $b$로 제한한 것이므로 [[partial-order|부분순서와 전순서]]의 (4)와 [[well-ordered-set|정렬집합]]의 (4)에 의해 $b$ 위의 정렬 순서의 엄격한 부분이다.

**3의 증명.** (i) $c \subseteq a$가 추이적 집합이고 $c \ne a$라 하자. $a - c$는 공집합이 아니므로 정렬집합 $a$에서 최소 원소 $m$을 갖는다. $x \in m$이면 $x \in a$이고 $x$는 $m$보다 앞에 있으므로 $x \in c$이다. 곧 $m \subseteq c$이다. $x \in c$라 하자. $x$와 $m$은 $a$의 원소이므로 $x \in m$, $x = m$, $m \in x$ 가운데 하나가 성립한다. $x = m$이면 $m \in c$이고, $m \in x$이면 $x \subseteq c$이므로 역시 $m \in c$인데, $m \notin c$이므로 둘 다 아니다. 따라서 $x \in m$이고 $c \subseteq m$이다. 그러므로 $c = m \in a$이다.

(ii) $c = a \cap b$라 하자. (1)에 의해 $c$는 추이적 집합이다. $c \ne a$이고 $c \ne b$이면 (i)을 $a$와 $b$에 써서 $c \in a$이고 $c \in b$이다. 그러면 $c \in a \cap b = c$인데, (2)에 의해 $a$의 원소인 $c$는 폰 노이만 서수이고 $c \notin c$이므로 모순이다. 따라서 $c = a$이거나 $c = b$, 곧 $a \subseteq b$이거나 $b \subseteq a$이다. $a \subseteq b$이면 (i)에 의해 $a = b$이거나 $a \in b$이고, $b \subseteq a$이면 $a = b$이거나 $b \in a$이다.

둘이 함께 성립하지는 않는다. $a = b$이고 $a \in b$이면 $a \in a$이고, $a = b$이고 $b \in a$여도 $a \in a$이다. $a \in b$이고 $b \in a$이면 $b \subseteq a$이므로 $a \in a$이다. 모두 (2)에 어긋난다.

(iii) $a \subseteq b$이면 (i)에 의해 $a \in b$이거나 $a = b$이다. $a \in b$이면 $b$가 추이적 집합이므로 $a \subseteq b$이다.

**4의 증명.** $A = \{x \in a : f(x) \ne x\}$가 공집합이 아니라 하고 그 $\in_a$-극소 원소 $m$을 잡자. (1)의 (i)에 의해 $\operatorname{pred}_{\in_a}(m) = m$이므로 $m$의 원소 $x$는 모두 $a$에 속하고 $A$에 속하지 않아 $f(x) = x$이다. $f(m)$의 원소를 보자. $x \in m$이면 $x = f(x) \in f(m)$이다. 거꾸로 $z \in f(m)$이면 $f(m) \in b$이고 $b$가 추이적 집합이므로 $z \in b$이고, $z = f(x)$인 $x \in a$가 있다. $f(x) \in f(m)$이므로 $x \in m$이고 $z = f(x) = x \in m$이다. 따라서 $f(m) = m$이 되어 모순이다. 그러므로 $f$는 모든 $x \in a$를 $x$로 보내고 $b = f(a) = a$이다.

두 폰 노이만 서수 사이의 순서동형사상은 [[extensional-well-founded-relation|외연적인 정초 관계]]의 (2)에 의해 $\in_a$와 $\in_b$에 대한 동형사상이고 $\in_a$는 정초이므로, 앞의 것을 쓸 수 있다.

**5의 증명.** (iv) $\in_s$가 [[well-ordered-set|정렬집합]]의 (2)의 두 조건을 만족하는지 보자. $x, y \in s$이고 $x \ne y$이면 (3)의 (ii)에 의해 $x \in y$이거나 $y \in x$이다. $A \subseteq s$이고 $A \ne \emptyset$이라 하고 $a \in A$를 잡자. $a \cap A = \emptyset$이면 $x \in a$인 $x \in A$가 없다. $a \cap A \ne \emptyset$이면 정렬집합 $a$에서 $a \cap A$의 최소 원소 $m$을 잡는다. $x \in A$이고 $x \in m$이면 $m \in a$, $m \subseteq a$이므로 $x \in a \cap A$인데, $x$가 $m$보다 앞에 있어 $m$의 최소성에 어긋난다. 따라서 $x \in m$인 $x \in A$가 없다. 두 조건이 성립하므로 $\in_s$는 $s$ 위의 정렬 순서의 엄격한 부분이고, $s$는 폰 노이만 서수이다.

(i) $\emptyset$은 추이적 집합이고 원소가 없으므로 (iv)에 의해 폰 노이만 서수이다.

(ii) $a \cup \{a\}$는 (1)에 의해 추이적 집합이고, 그 원소는 (2)에 의해 폰 노이만 서수인 $a$의 원소들과 $a$이다. (iv)에 의해 폰 노이만 서수이다. $c \in a \cup \{a\}$이면 $c \in a$이거나 $c = a$이고, 여기에 $a \in c$이면 (3)의 (ii)에 어긋난다.

(iii) $\bigcup \mathcal{A}$는 (1)에 의해 추이적 집합이고 그 원소는 $\mathcal{A}$의 원소의 원소이므로 (2)에 의해 폰 노이만 서수이다. (iv)에 의해 $\bigcup \mathcal{A}$는 폰 노이만 서수이다. $a \in \mathcal{A}$이면 $a \subseteq \bigcup \mathcal{A}$이므로 (3)의 (iii)에 의해 둘째 결론이 나온다.

**6의 증명.** *하나뿐이다.* $a$와 $b$가 둘 다 원소를 $n$개 갖는 폰 노이만 서수이면 (3)에 의해 $a \subseteq b$이거나 $b \subseteq a$이다. 두 집합의 원소의 개수가 같으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $a = b$이다.

*있다.* [[mathematical-induction|수학적 귀납법]]을 쓴다. $\emptyset$은 원소를 $0$개 갖는 폰 노이만 서수이다. $\nu_n$이 있으면 (2)에 의해 $\nu_n \notin \nu_n$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $\nu_n \cup \{\nu_n\}$은 원소를 $n + 1$개 갖고, (5)의 (ii)에 의해 폰 노이만 서수이다. 유일성에 의해 이것이 $\nu_{n+1}$이다.

*원소.* $m < n$이면 원소의 개수가 다르므로 $\nu_m \ne \nu_n$이다. $\nu_n \in \nu_m$이면 $\nu_n \subseteq \nu_m$이 되어 유한집합의 부분집합의 (1)에 의해 $n \le m$이므로, 이것도 아니다. (3)의 (ii)에 의해 $\nu_m \in \nu_n$이다. 거꾸로 $\nu_m \in \nu_n$이면 $n < m$도 $n = m$도 아니므로 $m < n$이다. $\nu_n$의 원소 $x$는 (2)에 의해 폰 노이만 서수이고 $\nu_n$의 부분집합이므로 유한집합이며, 그 원소의 개수를 $k$라 하면 $x = \nu_k$이고 $\nu_k \in \nu_n$에서 $k < n$이다. 따라서 $\nu_n = \{\nu_k : 0 \le k < n\}$이다.

**7의 증명.** 그런 집합 $Z$가 있다고 하고 $s = \{a \in Z : a \text{는 폰 노이만 서수}\}$라 하자. $s$의 원소의 원소는 (2)에 의해 폰 노이만 서수이므로 $Z$에, 따라서 $s$에 속한다. 곧 $s$는 추이적 집합이고 원소가 모두 폰 노이만 서수이므로 (5)의 (iv)에 의해 $s$는 폰 노이만 서수이다. 그러면 $s \in Z$이고 $s \in s$인데, 이는 (2)에 어긋난다.
:::

## 예시와 반례

:::example[처음 네 개]
(6)의 처음 네 개는 다음과 같습니다.

$$
\begin{aligned}
\nu_0 &= \emptyset, \\
\nu_1 &= \{\emptyset\}, \\
\nu_2 &= \{\emptyset, \{\emptyset\}\}, \\
\nu_3 &= \{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\}
\end{aligned}
$$

$\nu_3$의 세 원소는 $\nu_0$, $\nu_1$, $\nu_2$이고 $\nu_0 \in \nu_1$, $\nu_0 \in \nu_2$, $\nu_1 \in \nu_2$입니다. $\nu_1 \cup \nu_3 = \nu_3$처럼 두 폰 노이만 서수의 합집합은 둘 가운데 뒤의 것입니다.
:::

:::counterexample[추이적이지만 폰 노이만 서수가 아닌 집합]
$a = \{\emptyset, \{\emptyset\}, \{\{\emptyset\}\}\}$이라 합시다. 원소 $\emptyset$, $\{\emptyset\}$, $\{\{\emptyset\}\}$은 모두 $a$의 부분집합이므로 $a$는 추이적 집합입니다. 그러나 $\emptyset$과 $\{\{\emptyset\}\}$은 서로 다르고 어느 쪽도 다른 쪽의 원소가 아닙니다. $\in_a$는 전순서의 엄격한 부분이 아니므로 $a$는 폰 노이만 서수가 아닙니다. $a$는 원소가 $3$개이지만 $\nu_3$이 아닙니다.
:::

:::counterexample[소속 관계로 정렬되지만 추이적이 아닌 집합]
$b = \{\{\emptyset\}\}$은 원소가 하나이므로 $\in_b = \emptyset$이고, 이것은 원소가 하나인 집합의 정렬 순서의 엄격한 부분입니다. 그러나 원소 $\{\emptyset\}$은 $b$의 부분집합이 아닙니다. $\emptyset \notin b$이기 때문입니다. $b$와 $\nu_1 = \{\emptyset\}$은 정렬집합으로는 순서동형이지만 같은 집합이 아닙니다. (4)에는 두 집합이 모두 추이적이라는 가정이 있어야 합니다.
:::

## 확인 질문

:::check[원소가 하나인 추이적 집합을 모두 찾을 수 있는가? 소속 관계가 정초라고 가정한다.]
$\{\emptyset\}$ 하나입니다. $a = \{x\}$가 추이적 집합이면 $x \subseteq \{x\}$이므로 $x = \emptyset$이거나 $x = \{x\}$입니다. $x = \{x\}$이면 $x \in x$이고 $x \in a$이므로 $x \in_a x$가 되어 정초에 어긋납니다.
:::

:::check[$a$와 $b$가 폰 노이만 서수이고 $a \cup \{a\} = b \cup \{b\}$이면 $a = b$인가?]
그렇습니다. $a \ne b$라 하면 $a \in b \cup \{b\}$에서 $a \in b$이고, $b \in a \cup \{a\}$에서 $b \in a$입니다. 둘이 함께 성립하는 것은 (3)의 (ii)에 어긋납니다.
:::

:::check[$\{\nu_0, \nu_1, \nu_3\}$은 폰 노이만 서수인가?]
아닙니다. $\nu_2 \in \nu_3$이지만 $\nu_2$는 이 집합의 원소가 아니므로 추이적 집합이 아닙니다. 소속 관계는 이 집합을 정렬하고 그 모양은 $\nu_3$과 같지만, 빈자리가 있으면 폰 노이만 서수가 되지 않습니다.
:::
