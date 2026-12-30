---
title: 정초 관계
title_en: "Well-Founded Relations"
aliases: [정초, 극소 원소를 갖는 관계, 정초 귀납, 정초 재귀, E-닫힌 부분집합, 앞 원소의 집합, well-founded relation, well-founded induction, well-founded recursion]
kind: theorem
field: logic-foundations
msc: ["03E20"]
level: undergrad
proof: full
summary: "집합 위의 관계 가운데 공집합이 아닌 부분집합마다 앞 원소가 그 안에 없는 원소를 갖는 것을 정초 관계로 정의하고, 이것이 앞 원소에서 뒤 원소로 옮겨 가는 귀납법이 성립하는 것과 같다는 것, 앞 원소에서의 값들로 다음 값을 정하는 재귀가 함수를 하나로 정한다는 것, 고리와 끝없는 내림열이 없다는 것을 증명한다."
requires: [set, subset, power-set, cartesian-product, relation, function, set-operations, image-and-preimage, recursion-theorem, family-of-sets, adding-or-removing-an-element, extension-order-on-partial-functions, partial-order, well-ordered-set, chain-and-initial-segment, transfinite-induction, transfinite-recursion-theorem]
sources:
  - ref: mathlib4-set-theory
    loc: "Acc.rank 과 그 뒤, WellFounded.rank 와 그 뒤, SetTheory/Ordinal/Rank.lean:32–98"
    checked: original
    note: "출처는 정초 관계의 귀납과 재귀를 이미 있는 것으로 쓴다. 이 항목은 정초를 극소 원소가 있다는 조건으로 정하고 귀납과 재귀를 그 조건에서 증명한다."
  - ref: open-logic-project-text
    loc: "Foundation, 추이적 폐포와 lem:TransitiveWellFounded, content/set-theory/spine/foundation.tex:38–86; The Transfinite Recursion Theorem(s), Bounded Recursion 의 증명, content/set-theory/spine/recursion.tex:18–49; Well-Orderings, propwoinduction, content/set-theory/ordinals/wo.tex:47–59; Rank, ∈-Induction Scheme, content/set-theory/spine/rank.tex:53–69; Basic Properties of the Ordinals, content/set-theory/ordinals/basic.tex:175–182"
    checked: original
    note: "출처는 소속 관계와 정렬에 대하여 귀납과 재귀를 말하고, 이 항목은 집합 위의 임의의 관계에 대하여 말한다. (2)의 증명은 출처의 근사 함수를 이어 붙이는 방법을 따르되, 값이 들 집합 Y 를 미리 정해 두어 근사 함수 전체가 이미 있는 집합의 부분집합이 되게 했고, 치환 공리를 쓰지 않는다. 근사 함수의 정의역을 시작 마디 대신 관계에 닫힌 부분집합으로 두어 추이적 폐포도 쓰지 않는다. (1)의 증명은 정렬에 대한 출처의 증명과 같은 방법이다. 출처의 ∈-Induction Scheme 은 (1)의 귀납을 모든 집합의 소속 관계에 대하여 말한 것이고, 서수의 순감소하는 열이 유한하다는 명제는 (3)의 (ii)에 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
관계는 [[relation|관계]], 함수의 제한 $h|_D$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이고, 부분함수와 $\operatorname{dom} h$, $\operatorname{Par}(X, Y)$는 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. $X$를 집합, $E$를 $X$ 위의 관계라 하자.

**앞 원소와 닫힌 부분집합.** $y E x$일 때 $y$를 $x$의 **$E$-앞 원소**라 하고, $x \in X$의 $E$-앞 원소 전체의 집합을

$$
\operatorname{pred}_E(x) = \{y \in X : y E x\}
$$

로 쓴다. $D \subseteq X$가 **$E$-닫힌 부분집합**인 것은 정확히 모든 $x \in D$에 대하여 $\operatorname{pred}_E(x) \subseteq D$일 때이다. $\emptyset$과 $X$는 $E$-닫힌 부분집합이고, $E$-닫힌 부분집합들로 된 $X$의 [[family-of-sets|집합족]]의 합집합도 $E$-닫힌 부분집합이다.

**정초 관계.** $A \subseteq X$일 때 $m \in A$가 $A$의 **$E$-극소 원소**인 것은 정확히 $y E m$인 $y \in A$가 없을 때, 곧 $\operatorname{pred}_E(m) \cap A = \emptyset$일 때이다. $E$가 $X$ 위의 **정초 관계**(well-founded relation)인 것은 정확히 $X$의 공집합이 아닌 모든 부분집합이 $E$-극소 원소를 가질 때이다. 이때 $(X, E)$가 정초라고도 한다. $X = \emptyset$이면 $E = \emptyset$이고 이것은 정초이다.

다음이 성립한다.

1. ($E$-귀납) $E$가 정초인 것은 정확히 다음을 만족하는 $P \subseteq X$가 $X$ 하나뿐일 때이다. 모든 $x \in X$에 대하여, $\operatorname{pred}_E(x) \subseteq P$이면 $x \in P$이다.
2. ($E$-재귀) $E$가 정초이고 $Y$가 집합이라 하자.
   $$
   \begin{aligned}
   \mathcal{D} = \{&(x, h) \in X \times \operatorname{Par}(X, Y) : \\
   &\operatorname{dom} h = \operatorname{pred}_E(x)\}
   \end{aligned}
   $$
   로 두고 $G : \mathcal{D} \to Y$를 함수라 하자. 그러면 함수 $F : X \to Y$로서
   $$
   \begin{gathered}
   \text{모든 } x \in X \text{에서} \\
   F(x) = G\bigl(x, F|_{\operatorname{pred}_E(x)}\bigr)
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. 이 $F$를 $G$로 **$E$-재귀로 정의한** 함수라 한다. 또 $D$가 $E$-닫힌 부분집합이고 함수 $h : D \to Y$가 모든 $x \in D$에서 $h(x) = G(x, h|_{\operatorname{pred}_E(x)})$를 만족하면 $h = F|_D$이다.
3. (고리와 끝없는 내림열) $E$가 정초이면 다음이 성립한다.
   - (i) $n \ge 1$이 정수이고 $x_0, x_1, \dots, x_n$이 $X$의 원소이며 $0 \le k < n$인 모든 정수 $k$에서 $x_{k+1} E x_k$이면 $x_0 \ne x_n$이다. 특히 $x E x$인 $x \in X$는 없고, $x E y$이고 $y E x$인 $x, y \in X$도 없다.
   - (ii) 모든 자연수 $n$에서 $f(n + 1) E f(n)$인 함수 $f : \mathbb{N} \to X$는 없다.
4. (정초 관계를 얻는 법)
   - (i) (당겨 오기) $E$가 정초이고, $Z$가 집합, $R$이 $Z$ 위의 관계, $g : Z \to X$가 함수이며, $u R v$인 모든 $u, v \in Z$에서 $g(u) E g(v)$라 하자. 그러면 $R$은 정초이다.
   - (ii) (제한) $E$가 정초이고 $X' \subseteq X$이면 $E \cap (X' \times X')$은 $X'$ 위의 정초 관계이다. $X'$이 $E$-닫힌 부분집합이면 $x \in X'$의 앞 원소의 집합은 두 관계에서 같다.
   - (iii) (정렬) $(W, \preceq)$가 [[well-ordered-set|정렬집합]]이면 그 엄격한 부분 $\prec$는 $W$ 위의 정초 관계이고, $a \in W$이면 $\operatorname{pred}_{\prec}(a) = W_{\prec a}$이다.
:::

:::english
Let $E$ be a relation on a set $X$. If $y E x$, then $y$ is an **$E$-predecessor** of $x$, and $\operatorname{pred}_E(x) = \{y \in X : y E x\}$. A subset $D \subseteq X$ is **$E$-closed** if $\operatorname{pred}_E(x) \subseteq D$ for all $x \in D$. The sets $\emptyset$ and $X$ are $E$-closed, and so is the union of any family of $E$-closed subsets.

An element $m \in A$ is **$E$-minimal** in $A \subseteq X$ if no $y \in A$ satisfies $y E m$. The relation $E$ is **well-founded** if every nonempty subset of $X$ has an $E$-minimal element. The empty relation on $\emptyset$ is well-founded.

1. ($E$-induction) $E$ is well-founded if and only if $X$ is the only $P \subseteq X$ such that, for all $x \in X$, $\operatorname{pred}_E(x) \subseteq P$ implies $x \in P$.
2. ($E$-recursion) Let $E$ be well-founded, $Y$ a set, $\mathcal{D} = \{(x, h) \in X \times \operatorname{Par}(X, Y) : \operatorname{dom} h = \operatorname{pred}_E(x)\}$ and $G : \mathcal{D} \to Y$ a function. There is exactly one $F : X \to Y$ with $F(x) = G(x, F|_{\operatorname{pred}_E(x)})$ for all $x \in X$. If $D$ is $E$-closed and $h : D \to Y$ satisfies $h(x) = G(x, h|_{\operatorname{pred}_E(x)})$ for all $x \in D$, then $h = F|_D$.
3. Let $E$ be well-founded. (i) If $n \ge 1$ and $x_{k+1} E x_k$ for $0 \le k < n$, then $x_0 \ne x_n$. In particular $x E x$ never holds, and $x E y$, $y E x$ never hold together. (ii) There is no $f : \mathbb{N} \to X$ with $f(n + 1) E f(n)$ for all $n$.
4. (i) If $E$ is well-founded, $R$ is a relation on $Z$ and $g : Z \to X$ satisfies $g(u) E g(v)$ whenever $u R v$, then $R$ is well-founded. (ii) If $E$ is well-founded and $X' \subseteq X$, then $E \cap (X' \times X')$ is well-founded on $X'$. If $X'$ is $E$-closed, elements of $X'$ have the same predecessors for both relations. (iii) The strict part $\prec$ of a well-order on $W$ is well-founded, and $\operatorname{pred}_{\prec}(a) = W_{\prec a}$.
:::

## 직관

정렬집합에서 귀납법과 재귀가 되는 까닭은 공집합이 아닌 부분집합마다 가장 작은 원소가 있기 때문이었습니다. 그런데 [[transfinite-induction|초한 귀납법]]과 [[transfinite-recursion-theorem|초한 재귀 정리]]의 증명을 다시 보면, 두 원소를 늘 비교할 수 있다는 것은 꼭 필요하지 않습니다. 반례를 모은 집합에서 "앞 원소가 모두 반례가 아닌 반례"를 하나 잡을 수 있으면 됩니다. 그것이 $E$-극소 원소이고, 늘 잡을 수 있다는 조건이 정초입니다.

$y E x$는 "$x$를 다루기 전에 $y$를 먼저 다루어야 한다"로 읽으면 됩니다. 줄 하나로 세울 필요는 없습니다. 식을 계산할 때 부분식을 먼저 계산하고, 집합을 말할 때 그 원소를 먼저 말하는 것이 이런 꼴입니다.

(2)의 증명은 초한 재귀 정리의 증명과 같은 모양입니다. 규칙을 지키는 함수를 작은 정의역에서 모두 모아 합집합을 잡습니다. 시작 마디가 하던 일은 $E$-닫힌 부분집합이 합니다. 어떤 $x$를 정의역에 넣으려면 $x$의 앞 원소, 또 그 앞 원소가 모두 들어 있어야 하는데, 그것이 바로 닫혔다는 조건입니다.

값이 들 집합 $Y$를 먼저 정해 둔다는 점을 눈여겨보기 바랍니다. 규칙을 지키는 함수들이 모두 $X \times Y$의 부분집합이므로, 그 전체는 멱집합에서 조건으로 고른 집합입니다. $Y$ 없이 "각 $x$마다 어떤 집합을 하나 정한다"고만 하면 정해진 값들이 한 집합에 모인다는 것을 따로 보장해야 합니다.

(3)의 (ii)의 역, 곧 끝없는 내림열이 없으면 정초라는 문장은 이 항목에서 다루지 않습니다. 극소 원소가 없는 집합에서 앞 원소를 하나씩 끝없이 골라 내림열을 만드는 방법이 먼저 떠오르지만, 그렇게 끝없이 고를 수 있다는 것은 이 강의가 받아들이지 않은 선택 원리의 하나이기 때문입니다.

## 증명

:::idea
(1)은 $P$와 $A = X - P$를 바꾸어 읽는 것입니다. (2)는 $E$-닫힌 정의역 위에서 규칙을 지키는 함수를 모두 모읍니다. 둘은 겹치는 곳에서 같으므로 합집합이 함수가 되고, 정의역에 빠진 원소가 있으면 그 가운데 극소인 것에 값을 하나 더할 수 있어 모순입니다.
:::

:::hint
(2)에서 두 근사 함수가 다른 값을 갖는 원소 전체의 집합을 $A$라 하고 그 $E$-극소 원소 $m$을 잡아 보세요. $m$의 앞 원소에서 두 함수의 값은 어떤가요?
:::

:::proof
"확장 (n)"은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 번호이다.

**진술의 첫 부분.** $\mathcal{S}$가 $E$-닫힌 부분집합들로 된 $X$의 집합족이고 $x \in \bigcup \mathcal{S}$이면 $x \in D$인 $D \in \mathcal{S}$가 있고 $\operatorname{pred}_E(x) \subseteq D \subseteq \bigcup \mathcal{S}$이다. $\emptyset$과 $X$가 닫혔다는 것은 정의에서 바로 나온다. $X = \emptyset$이면 공집합이 아닌 부분집합이 없으므로 $E$는 정초이다.

**1의 증명.** $P \subseteq X$이고 $A = X - P$라 하자. "모든 $x \in X$에 대하여 $\operatorname{pred}_E(x) \subseteq P$이면 $x \in P$이다"의 대우는 "모든 $x \in A$에 대하여 $\operatorname{pred}_E(x) \cap A \ne \emptyset$이다"이고, 이것은 $A$가 $E$-극소 원소를 갖지 않는다는 것이다. 따라서 이 조건을 만족하는 $P$는 정확히 $E$-극소 원소가 없는 $A$의 여집합 $X - A$이다. $\emptyset$은 $E$-극소 원소를 갖지 않고 그때 $P = X$이다. 그러므로 조건을 만족하는 $P$가 $X$뿐인 것은 정확히 $E$-극소 원소가 없는 $A \subseteq X$가 $\emptyset$뿐일 때, 곧 $E$가 정초일 때이다.

**2의 증명.** $D$가 $E$-닫힌 부분집합이고 $h : D \to Y$가 함수이면 확장 (1)의 (ii)에 의해 $h \in \operatorname{Par}(X, Y)$이고 $\operatorname{dom} h = D$이다. $x \in D$이면 $\operatorname{pred}_E(x) \subseteq D$이므로 확장 (1)의 (iii)에 의해 $(x, h|_{\operatorname{pred}_E(x)}) \in \mathcal{D}$이고 $G(x, h|_{\operatorname{pred}_E(x)})$가 정해진다. 모든 $x \in D$에서 $h(x) = G(x, h|_{\operatorname{pred}_E(x)})$인 $h$를 $D$ 위의 **근사 함수**라 하자.

*겹치는 곳에서 같다.* $h$, $h'$이 각각 $D$, $D'$ 위의 근사 함수이고 $A = \{x \in D \cap D' : h(x) \ne h'(x)\}$가 공집합이 아니라고 하자. $A$의 $E$-극소 원소 $m$을 잡는다. $\operatorname{pred}_E(m) \subseteq D \cap D'$이고 $\operatorname{pred}_E(m)$의 원소는 $A$에 속하지 않으므로 그 위에서 $h$와 $h'$의 값이 같다. 따라서 $h|_{\operatorname{pred}_E(m)} = h'|_{\operatorname{pred}_E(m)}$이고, $h(m) = G(m, h|_{\operatorname{pred}_E(m)}) = G(m, h'|_{\operatorname{pred}_E(m)}) = h'(m)$이다. 이것은 $m \in A$에 어긋난다.

*합집합.* 근사 함수 전체의 집합을 $\mathcal{T} \subseteq \operatorname{Par}(X, Y)$라 하자. 앞 문단에 의해 $\mathcal{T}$의 어느 두 원소도 서로 맞으므로 확장 (5)에 의해 $F_0 = \bigcup \mathcal{T}$는 $\operatorname{Par}(X, Y)$에 속하고, $\operatorname{dom} F_0$는 $h \in \mathcal{T}$의 정의역들의 합집합이며, $x \in \operatorname{dom} h$에서 $F_0(x) = h(x)$이다. 정의역들이 $E$-닫힌 부분집합이므로 $\operatorname{dom} F_0$도 그렇다. $x \in \operatorname{dom} F_0$이면 $x \in \operatorname{dom} h$인 $h \in \mathcal{T}$가 있고, $\operatorname{pred}_E(x) \subseteq \operatorname{dom} h$이므로 $F_0|_{\operatorname{pred}_E(x)} = h|_{\operatorname{pred}_E(x)}$이다. 따라서 $F_0(x) = h(x) = G(x, F_0|_{\operatorname{pred}_E(x)})$이고 $F_0 \in \mathcal{T}$이다.

*정의역은 $X$이다.* $X - \operatorname{dom} F_0 \ne \emptyset$이라 하고 그 $E$-극소 원소 $m$을 잡자. $\operatorname{pred}_E(m) \subseteq \operatorname{dom} F_0$이므로 $b = G(m, F_0|_{\operatorname{pred}_E(m)})$가 정해진다. $m \notin \operatorname{dom} F_0$이므로 $F_0$와 $\{(m, b)\}$는 서로 맞고, 확장 (4)의 (i)에 의해 $h^{+} = F_0 \cup \{(m, b)\}$는 정의역이 $\operatorname{dom} F_0 \cup \{m\}$인 부분함수이다. 이 정의역의 원소 $x$는 모두 $\operatorname{pred}_E(x) \subseteq \operatorname{dom} F_0$를 만족하므로 정의역은 $E$-닫힌 부분집합이고, $h^{+}|_{\operatorname{pred}_E(x)} = F_0|_{\operatorname{pred}_E(x)}$이다. 따라서 $x \in \operatorname{dom} F_0$에서 $h^{+}(x) = F_0(x) = G(x, h^{+}|_{\operatorname{pred}_E(x)})$이고 $x = m$에서도 $h^{+}(m) = b = G(m, h^{+}|_{\operatorname{pred}_E(m)})$이다. 곧 $h^{+} \in \mathcal{T}$이고 $m \in \operatorname{dom} h^{+} \subseteq \operatorname{dom} F_0$가 되어 모순이다.

그러므로 $F = F_0$는 $X$에서 $Y$로의 함수이고 원하는 식을 만족한다. 식을 만족하는 $X$ 위의 함수는 $X$ 위의 근사 함수이므로 겹치는 곳에서 같다는 것에 의해 하나뿐이다. $E$-닫힌 부분집합 $D$ 위의 근사 함수 $h$도 $F$와 $D$에서 값이 같으므로 $h = F|_D$이다.

**3의 증명.** (i) $x_0 = x_n$이라 하고 $A = \{x_1, \dots, x_n\}$으로 두자. $n \ge 1$이므로 $A \ne \emptyset$이다. $1 \le k < n$이면 $x_{k+1} \in A$이고 $x_{k+1} E x_k$이다. $x_n = x_0$이므로 $x_1 \in A$이고 $x_1 E x_n$이다. 곧 $A$의 어느 원소에도 $E$-앞 원소가 $A$ 안에 있어 $A$는 $E$-극소 원소를 갖지 않는다. 이는 정초에 어긋난다. $x E x$이면 $n = 1$, $x_0 = x_1 = x$로, $x E y$이고 $y E x$이면 $n = 2$이고 $x_0 = x_2 = x$, $x_1 = y$로 두면 된다.

(ii) 그런 $f$가 있으면 [[image-and-preimage|상]] $A = f(\mathbb{N})$은 공집합이 아니고, $A$의 원소 $f(n)$마다 $f(n + 1) \in A$이고 $f(n + 1) E f(n)$이므로 $A$는 $E$-극소 원소를 갖지 않는다. 이는 정초에 어긋난다.

**4의 증명.** (i) $A \subseteq Z$이고 $A \ne \emptyset$이라 하자. $g(A)$는 $X$의 공집합이 아닌 부분집합이므로 $E$-극소 원소 $m$을 갖고, $g(a) = m$인 $a \in A$가 있다. $u \in A$이고 $u R a$이면 $g(u) \in g(A)$이고 $g(u) E m$이 되어 $m$이 극소라는 것에 어긋난다. 따라서 $a$는 $A$의 $R$-극소 원소이다.

(ii) $x \in X'$을 $x$로 보내는 함수 $X' \to X$와 $R = E \cap (X' \times X')$에 (i)을 쓴다. $X'$이 $E$-닫힌 부분집합이고 $x \in X'$이면 $\operatorname{pred}_E(x) \subseteq X'$이므로 $y E x$인 $y$는 모두 $X'$에 속하고, 두 관계에서 앞 원소의 집합이 같다.

(iii) $A \subseteq W$이고 $A \ne \emptyset$이면 $m = \min A$가 있다. $y \in A$이면 $m \preceq y$이므로 [[partial-order|부분순서와 전순서]]의 (1)의 (iii)에 의해 $y \prec m$이 아니다. 따라서 $m$은 $A$의 $\prec$-극소 원소이다. $\operatorname{pred}_{\prec}(a) = \{y \in W : y \prec a\} = W_{\prec a}$이다.
:::

## 예시와 반례

:::example[진약수 관계]
$X = \mathbb{N}$에서 $y E x$를 "$y$는 $x$의 약수이고 $y \ne x$이다"로 정합니다. $y E x$이면 $y < x$이므로, $(\mathbb{N}, <)$에 (4)의 (iii)을 쓰고 항등함수로 (4)의 (i)을 쓰면 $E$는 정초입니다. $\operatorname{pred}_E(12) = \{1, 2, 3, 4, 6\}$이고 $\operatorname{pred}_E(1) = \emptyset$입니다. $A = \{4, 6, 9, 12\}$의 $E$-극소 원소는 $4$, $6$, $9$ 세 개입니다. 정렬집합과 달리 극소 원소는 여러 개일 수 있습니다. $\{1, 2, 3, 4, 6, 12\}$는 $E$-닫힌 부분집합이고, $\{1, 2, 12\}$는 $12$의 앞 원소 $3$이 빠져 있어 닫혀 있지 않습니다.
:::

:::example[앞 원소의 값으로 세기]
앞 예의 관계에서 $Y = \mathbb{Z}$로 두고, $G(x, h)$를 $h$의 값 가운데 가장 큰 것에 $1$을 더한 수로 정합니다. $\operatorname{pred}_E(x)$는 $x$보다 작은 자연수들로 된 유한집합이고, $x = 1$이면 공집합이므로 이때는 $G(1, \emptyset) = 0$으로 정합니다. (2)가 주는 함수 $F$의 값은 $F(1) = 0$, $F(2) = F(3) = 1$, $F(4) = F(6) = 2$, $F(12) = 3$입니다. $F(12)$는 $1, 2, 4, 12$처럼 진약수를 따라 올라가는 가장 긴 길의 걸음 수입니다.
:::

:::counterexample[정수의 순서]
$(\mathbb{Z}, <)$는 정초가 아닙니다. $\mathbb{Z}$ 자신이 $<$-극소 원소를 갖지 않습니다. (1)의 귀납도 성립하지 않습니다. $P = \emptyset$이면 모든 $x \in \mathbb{Z}$에서 $\operatorname{pred}_{<}(x) = \{y \in \mathbb{Z} : y < x\}$가 공집합이 아니어서 $P$에 포함되지 않으므로, "앞 원소가 모두 $P$에 속하면 자신도 속한다"는 조건은 만족하지만 $P \ne \mathbb{Z}$입니다. 재귀도 함수를 하나로 정하지 못합니다. "$F(x)$는 $F(x - 1)$에 $1$을 더한 수"라는 규칙을 지키는 $F : \mathbb{Z} \to \mathbb{Z}$는 $F(x) = x + c$ 꼴로 정수 $c$마다 하나씩 있습니다.
:::

## 확인 질문

:::check[$E$가 정초이고 $R \subseteq E$이면 $R$도 $X$ 위의 정초 관계인가?]
그렇습니다. 항등함수 $g : X \to X$에 대하여 $u R v$이면 $u E v$이므로 (4)의 (i)을 쓸 수 있습니다. 관계에서 순서쌍을 빼면 극소가 되기는 더 쉬워집니다.
:::

:::check[원소가 $a$ 하나인 집합 위의 관계 가운데 정초인 것은 몇 개인가?]
하나입니다. $\{a\}$ 위의 관계는 $\emptyset$과 $\{(a, a)\}$ 두 개입니다. $\emptyset$에서는 $a$가 $\{a\}$의 극소 원소이므로 정초이고, $\{(a, a)\}$에서는 $a E a$이므로 (3)의 (i)에 의해 정초가 아닙니다.
:::

:::check[정초 관계에서 한 원소의 앞 원소가 무한히 많을 수 있는가?]
있습니다. $\mathbb{N}$에 $1$만 맨 뒤로 보낸 정렬 순서를 주고 그 엄격한 부분을 $E$라 하면 (4)의 (iii)에 의해 정초이고, $\operatorname{pred}_E(1) = \{2, 3, 4, \dots\}$입니다. (3)의 (ii)가 막는 것은 한 원소에서 앞으로 끝없이 내려가는 열이지, 앞 원소의 개수가 아닙니다.
:::
