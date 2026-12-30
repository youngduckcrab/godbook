---
title: 외연적인 정초 관계
title_en: "Extensional Well-Founded Relations"
aliases: [외연적 관계, 외연적, 관계의 동형사상, 외연적 정초 관계의 유일성, extensional relation, isomorphism of relations, rigidity of extensional well-founded relations]
kind: theorem
field: logic-foundations
msc: ["03E20"]
level: undergrad
proof: full
summary: "앞 원소의 집합이 같으면 같은 원소인 관계를 외연적이라 하고, 외연적인 정초 관계 사이의 동형사상은 많아야 하나라는 것과, 관계에 닫힌 부분집합들 사이의 동형사상이 모두 가장 큰 동형사상 하나의 제한이라는 것을 증명한다."
requires: [set, subset, relation, function, set-operations, image-and-preimage, injective-surjective-bijective, inverse-function, function-composition, family-of-sets, adding-or-removing-an-element, extension-order-on-partial-functions, chain-and-initial-segment, order-preserving-map, well-ordered-set, well-founded-relation]
sources:
  - ref: open-logic-project-text
    loc: "Order-Isomorphisms, ordisounique, wellordnotinitial, lemordsegments, thm:woalwayscomparable, content/set-theory/ordinals/iso.tex:39–58, 72–90, 116–136, 138–162"
    checked: original
    note: "출처는 정렬집합 사이의 동형사상이 많아야 하나라는 것(ordisounique)과 두 정렬의 시작 마디를 짝지어 비교하는 것(thm:woalwayscomparable)을 증명한다. 정렬집합이 자기의 진부분인 시작 마디와 동형이 아니라는 wellordnotinitial 은 (1)의 (iii)의 둘째 문장에 대응한다. 이 항목은 같은 생각을 외연적인 정초 관계로 넓혀 새로 쓴 것이다. 시작 마디의 구실은 관계에 닫힌 부분집합이 하고, 두 원소의 비교 가능성 대신 외연성을 쓴다."
  - ref: open-logic-project-text
    loc: "Extensionality, content/set-theory/story/extensionality.tex:11–29"
    checked: original
    note: "집합이 원소로 정해진다는 외연성 공리를 적은 곳이다. 이 항목은 그 조건을 집합 위의 임의의 관계의 성질로 옮겨 적었다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정초 관계와 $\operatorname{pred}_E(x)$, $E$-닫힌 부분집합은 [[well-founded-relation|정초 관계]]의 것이고, $\operatorname{Par}(X, X')$은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이며, 상 $f(A)$는 [[image-and-preimage|상과 역상]]의 것이다. $E$는 집합 $X$ 위의 관계, $E'$은 집합 $X'$ 위의 관계이다.

**외연적.** $E$가 **외연적**(extensional)인 것은 정확히 모든 $x, y \in X$에 대하여 $\operatorname{pred}_E(x) = \operatorname{pred}_E(y)$이면 $x = y$일 때이다.

**동형사상.** $D \subseteq X$, $D' \subseteq X'$이라 하자. 전단사 $f : D \to D'$이 $E$와 $E'$에 대한 **동형사상**(isomorphism)인 것은 정확히 모든 $x, y \in D$에 대하여 $x E y$인 것이 정확히 $f(x) E' f(y)$일 때이다. $X$에서 $X'$으로의 동형사상이 있으면 $(X, E)$와 $(X', E')$이 **동형**이라 한다. 항등함수, 동형사상의 역함수, 동형사상의 합성은 동형사상이다.

다음이 성립한다.

1. (동형사상은 하나로 정해진다) $E$가 정초이고 $E'$이 외연적이라 하자.
   - (i) $C$, $D$가 $X$의 $E$-닫힌 부분집합, $C'$, $D'$이 $X'$의 $E'$-닫힌 부분집합이고 $f : C \to C'$, $g : D \to D'$이 동형사상이면, 모든 $x \in C \cap D$에서 $f(x) = g(x)$이다.
   - (ii) $(X, E)$에서 $(X', E')$으로의 동형사상은 많아야 하나이다.
   - (iii) $E$가 정초이고 외연적이면 $(X, E)$에서 $(X, E)$로의 동형사상은 항등함수뿐이다. 또 $D$가 $E$-닫힌 부분집합이고 $X$에서 $D$로의 동형사상이 있으면 $D = X$이다.
2. (정렬) $(W, \preceq)$가 [[well-ordered-set|정렬집합]]이면 그 엄격한 부분 $\prec$는 정초이고 외연적이다. $W$의 $\prec$-닫힌 부분집합은 정확히 $W$의 [[chain-and-initial-segment|시작 마디]]이다. 두 정렬집합의 엄격한 부분에 대한 동형사상은 정확히 [[order-preserving-map|순서동형사상]]이다.
3. (가장 큰 동형사상) $E$와 $E'$이 둘 다 정초이고 외연적이라 하고, $X$의 $E$-닫힌 부분집합에서 $X'$의 $E'$-닫힌 부분집합으로의 동형사상 전체의 집합을 $\mathcal{F} \subseteq \operatorname{Par}(X, X')$이라 하자. $F = \bigcup \mathcal{F}$이고 $M = \operatorname{dom} F$라 하면 다음이 성립한다.
   - (i) $F \in \mathcal{F}$이다. 곧 $M$과 $F(M)$은 각각 $E$-닫힌, $E'$-닫힌 부분집합이고 $F : M \to F(M)$은 동형사상이다.
   - (ii) 모든 $f \in \mathcal{F}$에 대하여 $\operatorname{dom} f \subseteq M$이고 $f = F|_{\operatorname{dom} f}$이다.
   - (iii) $x \in X$가 $M$의 원소인 것은 정확히 $\operatorname{pred}_E(x) \subseteq M$이고 $\operatorname{pred}_{E'}(x') = F(\operatorname{pred}_E(x))$인 $x' \in X'$이 있을 때이다. 이때 $x' = F(x)$이다.
:::

:::english
Let $E$ and $E'$ be relations on sets $X$ and $X'$. The relation $E$ is **extensional** if $\operatorname{pred}_E(x) = \operatorname{pred}_E(y)$ implies $x = y$. For $D \subseteq X$ and $D' \subseteq X'$, a bijection $f : D \to D'$ is an **isomorphism** if, for all $x, y \in D$, $x E y$ holds if and only if $f(x) E' f(y)$ holds.

1. Let $E$ be well-founded and $E'$ extensional. (i) If $C, D \subseteq X$ are $E$-closed, $C', D' \subseteq X'$ are $E'$-closed and $f : C \to C'$, $g : D \to D'$ are isomorphisms, then $f(x) = g(x)$ for all $x \in C \cap D$. (ii) There is at most one isomorphism from $(X, E)$ to $(X', E')$. (iii) If $E$ is well-founded and extensional, the only isomorphism from $(X, E)$ to itself is the identity, and if $X$ is isomorphic to an $E$-closed subset $D$, then $D = X$.
2. The strict part of a well-order on $W$ is well-founded and extensional, its closed subsets are exactly the initial segments of $W$, and isomorphisms between strict parts of well-orders are exactly order isomorphisms.
3. Let $E$ and $E'$ both be well-founded and extensional, let $\mathcal{F}$ be the set of all isomorphisms from an $E$-closed subset of $X$ to an $E'$-closed subset of $X'$, and put $F = \bigcup \mathcal{F}$, $M = \operatorname{dom} F$. (i) $F \in \mathcal{F}$. (ii) Every $f \in \mathcal{F}$ is the restriction of $F$ to $\operatorname{dom} f \subseteq M$. (iii) An element $x \in X$ lies in $M$ if and only if $\operatorname{pred}_E(x) \subseteq M$ and some $x' \in X'$ satisfies $\operatorname{pred}_{E'}(x') = F(\operatorname{pred}_E(x))$. In that case $x' = F(x)$.
:::

## 직관

두 집합은 원소가 같으면 같은 집합입니다. 관계 $E$가 외연적이라는 것은 이 성질을 흉내 낸 것입니다. $y E x$를 "$y$가 $x$의 원소이다"로 읽으면, $\operatorname{pred}_E(x)$는 $x$의 원소 전체이고, 원소 전체가 같으면 $x$와 $y$가 같다는 것이 외연성입니다.

외연적이고 정초인 관계에서는 원소마다 자리가 완전히 정해집니다. 앞 원소가 없는 원소는 외연성에 의해 많아야 하나입니다. 앞 원소가 그 하나뿐인 원소도 많아야 하나이고, 이렇게 올라가면 어느 원소나 "무엇 위에 놓였는가"만으로 이름이 붙습니다. 그래서 두 관계 사이에 동형사상이 있다면 각 원소가 갈 자리가 하나뿐입니다. 이것이 (1)이고, 증명은 갈 자리가 둘인 원소 가운데 극소인 것을 보는 것입니다.

(2)는 정렬집합 사이의 순서동형사상이 많아야 하나라는 사실이 이 정리의 한 경우임을 말합니다. (3)은 정렬집합의 비교 정리에서 짝을 맞추던 방법을 넓힌 것입니다. 두 관계를 밑에서부터 맞추어 가다가 더 맞출 수 없을 때까지 간 것이 $F$입니다. 정렬집합이라면 어느 한쪽이 다 쓰여야 멈추지만, 일반의 외연적인 관계에서는 양쪽에 모두 남은 원소가 있을 수 있습니다.

## 증명

:::idea
동형사상 $f$는 닫힌 부분집합 사이에서 $x$의 앞 원소 전체를 $f(x)$의 앞 원소 전체로 옮깁니다. 두 동형사상이 $x$의 앞 원소에서 같으면 $f(x)$와 $g(x)$의 앞 원소가 같고, 외연성이 $f(x) = g(x)$를 줍니다.
:::

:::proof
"확장 (n)"은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 번호이다.

**앞 원소를 옮긴다.** $D$가 $E$-닫힌, $D'$이 $E'$-닫힌 부분집합이고 $f : D \to D'$이 동형사상이면 모든 $x \in D$에서

$$
\operatorname{pred}_{E'}(f(x)) = f(\operatorname{pred}_E(x))
$$

이다. $y E x$이면 $y \in D$이고 $f(y) E' f(x)$이므로 $\supseteq$이다. $y' E' f(x)$이면 $f(x) \in D'$이므로 $y' \in D'$이고 $y' = f(y)$인 $y \in D$가 있으며, $f(y) E' f(x)$이므로 $y E x$이다. 따라서 $\subseteq$이다. 이 등식을 (∗)이라 하자.

진술에서 말한 항등함수, 역함수, 합성이 동형사상이라는 것은 정의의 조건이 양쪽 방향으로 되어 있어 바로 나온다.

**1의 증명.** (i) $A = \{x \in C \cap D : f(x) \ne g(x)\}$가 공집합이 아니라 하고 그 $E$-극소 원소 $m$을 잡자. $\operatorname{pred}_E(m) \subseteq C \cap D$이고 그 원소에서 $f$와 $g$의 값이 같으므로, (∗)에 의해 $\operatorname{pred}_{E'}(f(m)) = f(\operatorname{pred}_E(m)) = g(\operatorname{pred}_E(m)) = \operatorname{pred}_{E'}(g(m))$이다. $E'$이 외연적이므로 $f(m) = g(m)$이고, 이는 모순이다.

(ii) $C = D = X$, $C' = D' = X'$으로 둔 (i)이다.

(iii) 앞 문장은 (ii)를 $(X', E') = (X, E)$와 항등함수에 쓴 것이다. $f : X \to D$가 동형사상이면 (i)을 $f$와 항등함수 $X \to X$에 써서 모든 $x \in X$에서 $f(x) = x$이다. 따라서 $D = f(X) = X$이다.

**2의 증명.** 정초라는 것과 $\operatorname{pred}_{\prec}(a) = W_{\prec a}$는 [[well-founded-relation|정초 관계]]의 (4)의 (iii)이다. $W_{\prec a} = W_{\prec b}$이면 [[chain-and-initial-segment|사슬과 시작 마디]]의 (9)의 (ii)에 의해 $a = b$이므로 외연적이다. $D \subseteq W$가 $\prec$-닫힌 부분집합인 것은 정확히 $x \in W$, $y \in D$이고 $x \prec y$이면 $x \in D$일 때이고, $x = y$이면 늘 $x \in D$이므로 이것은 $D$가 시작 마디라는 조건과 같다. 마지막 문장은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (2)의 (a)와 (c)가 같다는 것이다.

**3의 증명.** (i)과 (ii). (1)의 (i)에 의해 $\mathcal{F}$의 어느 두 원소도 서로 맞으므로, 확장 (5)에 의해 $F \in \operatorname{Par}(X, X')$이고 $M$은 $f \in \mathcal{F}$의 정의역들의 합집합이며, $f \in \mathcal{F}$이고 $x \in \operatorname{dom} f$이면 $F(x) = f(x)$이다. 이것이 (ii)이다. $M$은 $E$-닫힌 부분집합들의 합집합이고 $F(M)$은 $f$의 상들, 곧 $E'$-닫힌 부분집합들의 합집합이므로 각각 닫혀 있다.

*$F$는 단사이다.* $x, y \in M$이고 $F(x) = F(y)$라 하자. $x \in \operatorname{dom} f$, $y \in \operatorname{dom} g$인 $f, g \in \mathcal{F}$를 잡으면 $x' = f(x) = g(y)$는 두 상에 모두 속한다. $f^{-1}$과 $g^{-1}$은 $X'$의 $E'$-닫힌 부분집합에서 $X$의 $E$-닫힌 부분집합으로의 동형사상이고, $E'$이 정초이고 $E$가 외연적이므로 (1)의 (i)에 의해 $x = f^{-1}(x') = g^{-1}(x') = y$이다.

*관계를 지킨다.* $x, y \in M$이고 $y \in \operatorname{dom} g$, $g \in \mathcal{F}$라 하자. $x E y$이면 $x \in \operatorname{dom} g$이므로 $F(x) = g(x) \mathrel{E'} g(y) = F(y)$이다. $F(x) E' F(y)$이면 $F(y) = g(y)$가 $g$의 상에 속하고 그 상이 닫혀 있으므로 $F(x) = g(z) = F(z)$인 $z \in \operatorname{dom} g$가 있다. $F$가 단사이므로 $z = x$이고, $g(x) E' g(y)$에서 $x E y$이다. 따라서 $F \in \mathcal{F}$이다.

(iii) $x \in M$이면 $M$이 닫혀 있으므로 $\operatorname{pred}_E(x) \subseteq M$이고, (∗)에 의해 $x' = F(x)$가 조건을 만족한다. $E'$이 외연적이므로 조건을 만족하는 $x'$은 이것뿐이다.

거꾸로 $\operatorname{pred}_E(x) \subseteq M$이고 $\operatorname{pred}_{E'}(x') = F(\operatorname{pred}_E(x))$라 하고, $x \notin M$이라 가정하자. $x' = F(z)$인 $z \in M$이 있으면 (∗)에 의해 $F(\operatorname{pred}_E(z)) = F(\operatorname{pred}_E(x))$이고, $F$가 단사이므로 $\operatorname{pred}_E(z) = \operatorname{pred}_E(x)$, 외연성에 의해 $z = x$가 되어 $x \notin M$에 어긋난다. 따라서 $x' \notin F(M)$이고, $F^{+} = F \cup \{(x, x')\}$는 $M \cup \{x\}$에서 $F(M) \cup \{x'\}$으로의 전단사이다. 두 집합은 각각 닫혀 있다. $\operatorname{pred}_E(x) \subseteq M$이고 $\operatorname{pred}_{E'}(x') = F(\operatorname{pred}_E(x)) \subseteq F(M)$이기 때문이다.

$F^{+}$가 관계를 지키는지 보자. $M$의 두 원소에서는 $F$가 지킨다. $y \in M$일 때, $y E x$인 것은 $y \in \operatorname{pred}_E(x)$라는 것이고 $F$가 단사이므로 이것은 $F(y) \in F(\operatorname{pred}_E(x)) = \operatorname{pred}_{E'}(x')$, 곧 $F(y) E' x'$과 같다. $y \in M$이면 $x E y$가 아니다. $M$이 닫혀 있어 $x \in M$이 되기 때문이다. 같은 까닭으로 $x' E' F(y)$도 아니다. 끝으로 [[well-founded-relation|정초 관계]]의 (3)의 (i)에 의해 $x E x$도 $x' E' x'$도 아니다. 따라서 $F^{+} \in \mathcal{F}$이고 $x \in \operatorname{dom} F^{+} \subseteq M$이 되어 모순이다.
:::

## 예시와 반례

:::example[원소가 셋인 두 관계의 가장 큰 동형사상]
$X = \{0, 1, 2\}$에 $E = \{(0, 1), (0, 2), (1, 2)\}$를 주고, $X' = \{a, b, c\}$에 $E' = \{(a, b), (b, c)\}$를 줍시다. $\operatorname{pred}_E$의 값은 차례로 $\emptyset$, $\{0\}$, $\{0, 1\}$이고 $\operatorname{pred}_{E'}$의 값은 차례로 $\emptyset$, $\{a\}$, $\{b\}$입니다. 두 관계 모두 외연적이고 정초입니다. (3)의 $F$는 $0$을 $a$로, $1$을 $b$로 보냅니다. $2$의 앞 원소의 상은 $\{a, b\}$인데 $X'$에는 앞 원소의 집합이 $\{a, b\}$인 원소가 없으므로 (iii)에 의해 $2 \notin M$입니다. 그래서 $M = \{0, 1\}$, $F(M) = \{a, b\}$이고, $X$의 $2$와 $X'$의 $c$가 모두 남습니다.
:::

:::counterexample[외연적이 아니면 동형사상이 여럿일 수 있다]
$X = \{a, b\}$이고 $E = \emptyset$이면 정초이지만 $\operatorname{pred}_E(a) = \operatorname{pred}_E(b) = \emptyset$이므로 외연적이 아닙니다. $a$와 $b$를 서로 바꾸는 함수는 항등함수가 아닌 동형사상입니다.
:::

:::counterexample[정초가 아니면 동형사상이 여럿일 수 있다]
$(\mathbb{Z}, <)$는 외연적입니다. $x < y$이면 $x \in \operatorname{pred}_{<}(y)$이고 $x \notin \operatorname{pred}_{<}(x)$이기 때문입니다. 그러나 정초가 아니고, 정수 $c$마다 $x$를 $x + c$로 보내는 함수가 $(\mathbb{Z}, <)$에서 자신으로의 동형사상입니다.
:::

## 확인 질문

:::check[외연적인 정초 관계 $(X, E)$에서 $X \ne \emptyset$이면 앞 원소가 없는 원소는 몇 개인가?]
정확히 하나입니다. $X$가 공집합이 아니므로 $X$의 $E$-극소 원소가 있고, 그 앞 원소의 집합은 공집합입니다. 그런 원소가 둘이면 앞 원소의 집합이 모두 $\emptyset$으로 같으므로 외연성에 의해 같은 원소입니다.
:::

:::check[외연적인 관계를 부분집합으로 제한하면 늘 외연적인가?]
아닙니다. $\{0, 1, 2\}$ 위의 $<$는 외연적이고, 부분집합으로 제한해도 외연적입니다. 그러나 $X = \{a, b, c, d\}$에 $E = \{(a, b), (b, c), (a, d), (b, d)\}$를 주면 앞 원소의 집합이 차례로 $\emptyset$, $\{a\}$, $\{b\}$, $\{a, b\}$라서 외연적인데, $\{b, c, d\}$로 제한하면 $c$와 $d$의 앞 원소의 집합이 모두 $\{b\}$입니다. $E$-닫힌 부분집합으로 제한하면 앞 원소의 집합이 그대로이므로 외연성이 유지됩니다.
:::
