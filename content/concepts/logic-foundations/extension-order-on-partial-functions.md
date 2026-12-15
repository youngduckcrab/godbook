---
title: 부분함수의 확장 순서
title_en: The Extension Order on Partial Functions
aliases: [부분함수, 부분함수의 확장, 확장 순서, 서로 맞는 부분함수, 정의역, partial function, extension of a partial function, extension order, compatible partial functions, domain of a partial function]
kind: definition
field: logic-foundations
msc: ["03E20", "06A06"]
level: intro
summary: X 의 부분집합에서 Y 로의 함수를 X 에서 Y 로의 부분함수라 하고, 그 전체의 집합 위에서 "확장한다"가 집합의 포함과 같다는 것, 그래서 포함이 부분순서라는 것, 극대 원소가 무엇인지, 서로 맞는 부분함수들과 사슬의 합집합이 부분함수이고 상한이라는 것을 증명한다.
requires: [set, subset, set-operations, cartesian-product, power-set, function, adding-or-removing-an-element, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment]
sources:
  - ref: sep-axiom-of-choice
    loc: "3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:431–448 (potential choice function 과 그 순서), 500–504"
    checked: original
    note: "출처는 집합족 {A_i : i ∈ I} 의 'potential choice function' 을 정의역이 I 의 부분집합인 함수 f 로서 정의역의 모든 i 에서 f(i) ∈ A_i 인 것으로 정하고, 그런 함수 전체 P 에 'f ≤ g 는 f 의 정의역이 g 의 정의역에 포함되고 f 의 정의역의 원소에서 f 와 g 의 값이 같을 때' 로 순서를 준다(sep-ac.txt:431–445). 이 순서를 출처는 'partially ordered by inclusion' 이라 부른다(sep-ac.txt:441–442). 이 항목의 확장은 출처의 이 정의를 모든 부분함수로 넓힌 것이고, (2)는 출처가 'inclusion' 이라 부른 것이 집합의 포함과 같다는 것을 증명한다. 출처는 P 의 극대 원소가 바로 선택함수라고 적고(sep-ac.txt:445–447), 뒤에서 P 가 공집합이 아니고 'strongly inductive' 라는 것은 쉽게 보일 수 있다고만 적는다(sep-ac.txt:500–504). (3)의 (ii)와 (6)은 이 두 문장을 모든 부분함수와, 사슬의 합집합에 대해 닫힌 부분집합으로 적은 것이다."
  - ref: open-logic-project-text
    loc: "Partial Functions 절, content/sets-functions-relations/functions/partial-functions.tex:21–28 (partial function, domain), 30–35, 50–75 (graph of a partial function, 명제와 증명); Orders 절, content/sets-functions-relations/relations/orders.tex:72–80 (extension relation on sequences)"
    checked: original
    note: "출처는 부분함수 f : A ⇀ B 를 A 의 각 원소에 B 의 원소를 많아야 하나 대응시키는 'mapping' 으로 정의하고, 값이 정해지는 A 의 원소 전체를 정의역 dom(f) 라 한다(partial-functions.tex:21–28). 출처는 부분함수의 그래프 R_f ⊆ A × B 를 따로 정의하고, 'Rxy 이고 Rxy′ 이면 y = y′' 인 관계 R ⊆ A × B 는 어떤 부분함수의 그래프라는 명제를 증명한다(partial-functions.tex:50–75). 이 항목은 함수를 순서쌍의 집합으로 보는 이 사이트의 함수의 정의를 따라 부분함수를 그 그래프와 같은 집합으로 정의하고, (1)의 첫 문장이 출처의 이 명제에 해당한다. 출처는 모든 함수가 부분함수이고 정의역이 A 전체인 부분함수를 'total' 이라 부른다고 적는다(partial-functions.tex:30–35). 이것은 (1)의 '정의역이 X 인 부분함수는 X 에서 Y 로의 함수' 와 같다. 출처의 Orders 절은 유한열의 'extension' 관계 s ⊑ s′(s 가 s′ 의 앞부분)가 부분순서이고 전순서가 아니라는 예를 든다(orders.tex:72–80). 유한열을 첫 n 개 자연수 위의 함수로 보면 이것은 이 항목의 확장 순서를 앞부분이 정의역인 부분함수로 제한한 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
집합, 곱집합, 멱집합, 함수와 그 정의역, 함수의 제한 $f|_D$는 [[set]], [[cartesian-product|곱집합]], [[power-set]], [[function|함수]], [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이고, 집합족의 합집합 $\bigcup$은 [[family-of-sets|집합족]]의 것이다. 부분순서, 제한한 순서, 상계, 상한, 극대 원소, 사슬은 [[partial-order|부분순서와 전순서]], [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], [[chain-and-initial-segment|사슬과 시작 마디]]의 것이다. 아래에서 $X$와 $Y$는 집합이다.

- $X$에서 $Y$로의 **부분함수**(partial function)는 $X$의 어떤 부분집합 $D$에서 $Y$로의 함수 $f : D \to Y$이다. 이때 $f \subseteq D \times Y \subseteq X \times Y$이므로 $f \in \mathscr{P}(X \times Y)$이다. $f$의 정의역은 집합 $f$에서 정해지고
  $$
  \begin{aligned}
  \operatorname{dom} f = \{&x \in X : (x, y) \in f \\
  &\text{인 } y \in Y \text{가 있다}\}
  \end{aligned}
  $$
  이다. 이것을 $f$의 **정의역**이라 한다.
- $X$에서 $Y$로의 부분함수 전체의 집합을
  $$
  \begin{aligned}
  &\operatorname{Par}(X, Y) \\
  &\quad = \{f \in \mathscr{P}(X \times Y) : \\
  &\qquad f \text{는 } X \text{에서 } Y \text{로의} \\
  &\qquad \text{부분함수}\}
  \end{aligned}
  $$
  로 쓴다.
- $f, g \in \operatorname{Par}(X, Y)$일 때 $g$가 $f$의 **확장**(extension)인 것은 정확히 $\operatorname{dom} f \subseteq \operatorname{dom} g$이고 모든 $x \in \operatorname{dom} f$에서 $g(x) = f(x)$일 때이다.
- $f, g \in \operatorname{Par}(X, Y)$가 **서로 맞는다**(compatible)는 것은 정확히 모든 $x \in \operatorname{dom} f \cap \operatorname{dom} g$에서 $f(x) = g(x)$일 때이다. $\operatorname{Par}(X, Y)$의 부분집합 $\mathcal{A}$의 어느 두 원소도 서로 맞으면 $\mathcal{A}$가 **서로 맞는 부분함수들의 집합**이라 한다.
- [[partial-order|부분순서와 전순서]]의 (6)의 (iii)과 (4)에 의해 $\subseteq$를 $\operatorname{Par}(X, Y)$로 제한한 순서로 $(\operatorname{Par}(X, Y), \subseteq)$는 부분순서집합이다. 이 순서를 **확장 순서**(extension order)라 한다. (2)가 이 이름의 까닭이다.

다음이 성립한다.

1. (부분함수의 판정) $f \subseteq X \times Y$가 $X$에서 $Y$로의 부분함수인 것은 정확히 모든 $x \in X$와 $y, y' \in Y$에 대하여 $(x, y) \in f$이고 $(x, y') \in f$이면 $y = y'$일 때이다. 이때 $f$는 $\operatorname{dom} f$에서 $Y$로의 함수이고, $x \in \operatorname{dom} f$에서 $f(x)$는 $(x, y) \in f$인 하나뿐인 $y$이다. 특히 다음이 성립한다.
   - (i) $\emptyset \in \operatorname{Par}(X, Y)$이고 $\operatorname{dom} \emptyset = \emptyset$이다.
   - (ii) $D \subseteq X$이고 $h : D \to Y$가 함수이면 $h \in \operatorname{Par}(X, Y)$이고 $\operatorname{dom} h = D$이다. 특히 $X$에서 $Y$로의 함수는 정의역이 $X$인 부분함수이고, 거꾸로 정의역이 $X$인 부분함수는 $X$에서 $Y$로의 함수이다.
   - (iii) $f \in \operatorname{Par}(X, Y)$이고 $D \subseteq \operatorname{dom} f$이면 $f|_D \in \operatorname{Par}(X, Y)$이고 $\operatorname{dom} f|_D = D$이다.
2. (확장과 포함) $f, g \in \operatorname{Par}(X, Y)$이면 다음 셋은 서로 같다.
   - (i) $g$는 $f$의 확장이다.
   - (ii) $f \subseteq g$이다.
   - (iii) $\operatorname{dom} f \subseteq \operatorname{dom} g$이고 $f = g|_{\operatorname{dom} f}$이다.

   $f \subseteq g$이면 $f$와 $g$는 서로 맞는다.
3. (확장 순서의 최소 원소와 극대 원소)
   - (i) $\emptyset$은 $(\operatorname{Par}(X, Y), \subseteq)$의 최소 원소이다.
   - (ii) $Y \ne \emptyset$이면, $f \in \operatorname{Par}(X, Y)$가 $(\operatorname{Par}(X, Y), \subseteq)$의 극대 원소인 것은 정확히 $\operatorname{dom} f = X$일 때, 곧 $f$가 $X$에서 $Y$로의 함수일 때이다.
   - (iii) $Y = \emptyset$이면 $\operatorname{Par}(X, Y) = \{\emptyset\}$이고 $\emptyset$은 그 최대 원소이다. $X \ne \emptyset$이면 이 $\emptyset$은 $X$에서 $Y$로의 함수가 아니다.
   - (iv) $Y$의 원소가 하나뿐이면, 곧 $Y = \{c\}$이면 $X \times \{c\}$는 $X$에서 $Y$로의 함수이고 $(\operatorname{Par}(X, Y), \subseteq)$의 최대 원소이다.
   - (v) $X \ne \emptyset$이고 $Y$에 서로 다른 두 원소가 있으면 $(\operatorname{Par}(X, Y), \subseteq)$는 최대 원소를 갖지 않는다.
4. (두 부분함수) $f, g \in \operatorname{Par}(X, Y)$이면 다음이 성립한다.
   - (i) $f$와 $g$가 서로 맞는 것은 정확히 $f \cup g \in \operatorname{Par}(X, Y)$일 때이다. 이때 $\operatorname{dom}(f \cup g) = \operatorname{dom} f \cup \operatorname{dom} g$이고 $f \cup g$는 $(\operatorname{Par}(X, Y), \subseteq)$에서 $\{f, g\}$의 상한이다.
   - (ii) $f$와 $g$가 서로 맞지 않으면 $\{f, g\}$는 $(\operatorname{Par}(X, Y), \subseteq)$에서 상계를 갖지 않는다.
5. (서로 맞는 부분함수들의 합집합) $\mathcal{A}$가 서로 맞는 부분함수들의 집합이면, $X \times Y$의 집합족 $\mathcal{A}$의 합집합 $\bigcup \mathcal{A}$에 대하여 다음이 성립한다.
   - (i) $\bigcup \mathcal{A} \in \operatorname{Par}(X, Y)$이고 $\operatorname{dom} \bigcup \mathcal{A} = \bigcup \{\operatorname{dom} f : f \in \mathcal{A}\}$이다.
   - (ii) $f \in \mathcal{A}$이고 $x \in \operatorname{dom} f$이면 $\bigl(\bigcup \mathcal{A}\bigr)(x) = f(x)$이다.
   - (iii) $\bigcup \mathcal{A}$는 $(\operatorname{Par}(X, Y), \subseteq)$에서 $\mathcal{A}$의 상한이다.
   - (iv) $\mathcal{A} = \emptyset$이면 $\bigcup \mathcal{A} = \emptyset$이다.
6. (사슬의 합집합) $\mathcal{C}$가 $(\operatorname{Par}(X, Y), \subseteq)$의 사슬이면 $\mathcal{C}$는 서로 맞는 부분함수들의 집합이다. 따라서 (5)에 의해 $\bigcup \mathcal{C} \in \operatorname{Par}(X, Y)$이고 $\bigcup \mathcal{C}$는 $\mathcal{C}$의 상한이며, $\operatorname{dom} \bigcup \mathcal{C} = \bigcup \{\operatorname{dom} f : f \in \mathcal{C}\}$이고 $f \in \mathcal{C}$, $x \in \operatorname{dom} f$이면 $\bigl(\bigcup \mathcal{C}\bigr)(x) = f(x)$이다.
7. (사슬의 합집합에 대해 닫힌 부분집합) $\mathcal{Q} \subseteq \operatorname{Par}(X, Y)$이고, $(\mathcal{Q}, \subseteq)$의 모든 사슬 $\mathcal{C}$에서 $\bigcup \mathcal{C} \in \mathcal{Q}$라 하자. 그러면 $(\mathcal{Q}, \subseteq)$의 모든 사슬 $\mathcal{C}$는 $(\mathcal{Q}, \subseteq)$에서 상한 $\bigcup \mathcal{C}$를 갖고, 특히 $\mathcal{Q}$ 안에 상계를 갖는다. 또 $\emptyset \in \mathcal{Q}$이고 $\emptyset$은 $(\mathcal{Q}, \subseteq)$의 최소 원소이다.
:::

:::english
Sets, Cartesian products, power sets, functions with their domains, and the restriction $f|_D$ are as in the earlier entries, and $\bigcup$ is the union of a family of sets. Partial orders, restricted orders, upper bounds, suprema, maximal elements, and chains are as in the entries on partial orders, bounds, and chains. Below, $X$ and $Y$ are sets.

- A **partial function** from $X$ to $Y$ is a function $f : D \to Y$ from some subset $D$ of $X$ to $Y$. Then $f \subseteq D \times Y \subseteq X \times Y$, so $f \in \mathscr{P}(X \times Y)$. The domain of $f$ is determined by the set $f$:
  $$
  \begin{aligned}
  \operatorname{dom} f = \{&x \in X : (x, y) \in f \\
  &\text{ for some } y \in Y\}.
  \end{aligned}
  $$
  We call it the **domain** of $f$.
- We write
  $$
  \begin{aligned}
  &\operatorname{Par}(X, Y) \\
  &\quad = \{f \in \mathscr{P}(X \times Y) : \\
  &\qquad f \text{ is a partial function} \\
  &\qquad \text{from } X \text{ to } Y\}
  \end{aligned}
  $$
  for the set of all partial functions from $X$ to $Y$.
- For $f, g \in \operatorname{Par}(X, Y)$, $g$ is an **extension** of $f$ exactly when $\operatorname{dom} f \subseteq \operatorname{dom} g$ and $g(x) = f(x)$ for every $x \in \operatorname{dom} f$.
- $f, g \in \operatorname{Par}(X, Y)$ are **compatible** exactly when $f(x) = g(x)$ for every $x \in \operatorname{dom} f \cap \operatorname{dom} g$. If any two elements of a subset $\mathcal{A}$ of $\operatorname{Par}(X, Y)$ are compatible, $\mathcal{A}$ is called a **set of compatible partial functions**.
- By (6)(iii) and (4) of the entry on partial orders, $(\operatorname{Par}(X, Y), \subseteq)$ with the restriction of $\subseteq$ is a partially ordered set. This order is called the **extension order**; (2) explains the name.

The following hold.

1. (Recognizing partial functions) A set $f \subseteq X \times Y$ is a partial function from $X$ to $Y$ exactly when, for all $x \in X$ and $y, y' \in Y$, $(x, y) \in f$ and $(x, y') \in f$ imply $y = y'$. In that case $f$ is a function from $\operatorname{dom} f$ to $Y$, and for $x \in \operatorname{dom} f$ the value $f(x)$ is the unique $y$ with $(x, y) \in f$. In particular:
   - (i) $\emptyset \in \operatorname{Par}(X, Y)$ and $\operatorname{dom} \emptyset = \emptyset$.
   - (ii) If $D \subseteq X$ and $h : D \to Y$ is a function, then $h \in \operatorname{Par}(X, Y)$ and $\operatorname{dom} h = D$. In particular a function from $X$ to $Y$ is a partial function with domain $X$, and conversely a partial function with domain $X$ is a function from $X$ to $Y$.
   - (iii) If $f \in \operatorname{Par}(X, Y)$ and $D \subseteq \operatorname{dom} f$, then $f|_D \in \operatorname{Par}(X, Y)$ and $\operatorname{dom} f|_D = D$.
2. (Extension and inclusion) For $f, g \in \operatorname{Par}(X, Y)$ the following three are equivalent.
   - (i) $g$ is an extension of $f$.
   - (ii) $f \subseteq g$.
   - (iii) $\operatorname{dom} f \subseteq \operatorname{dom} g$ and $f = g|_{\operatorname{dom} f}$.

   If $f \subseteq g$, then $f$ and $g$ are compatible.
3. (Least and maximal elements of the extension order)
   - (i) $\emptyset$ is the least element of $(\operatorname{Par}(X, Y), \subseteq)$.
   - (ii) If $Y \ne \emptyset$, then $f \in \operatorname{Par}(X, Y)$ is a maximal element of $(\operatorname{Par}(X, Y), \subseteq)$ exactly when $\operatorname{dom} f = X$, that is, when $f$ is a function from $X$ to $Y$.
   - (iii) If $Y = \emptyset$, then $\operatorname{Par}(X, Y) = \{\emptyset\}$ and $\emptyset$ is its greatest element. If $X \ne \emptyset$, this $\emptyset$ is not a function from $X$ to $Y$.
   - (iv) If $Y$ has exactly one element, say $Y = \{c\}$, then $X \times \{c\}$ is a function from $X$ to $Y$ and the greatest element of $(\operatorname{Par}(X, Y), \subseteq)$.
   - (v) If $X \ne \emptyset$ and $Y$ has two distinct elements, then $(\operatorname{Par}(X, Y), \subseteq)$ has no greatest element.
4. (Two partial functions) For $f, g \in \operatorname{Par}(X, Y)$:
   - (i) $f$ and $g$ are compatible exactly when $f \cup g \in \operatorname{Par}(X, Y)$. In that case $\operatorname{dom}(f \cup g) = \operatorname{dom} f \cup \operatorname{dom} g$, and $f \cup g$ is the supremum of $\{f, g\}$ in $(\operatorname{Par}(X, Y), \subseteq)$.
   - (ii) If $f$ and $g$ are not compatible, then $\{f, g\}$ has no upper bound in $(\operatorname{Par}(X, Y), \subseteq)$.
5. (Unions of compatible partial functions) If $\mathcal{A}$ is a set of compatible partial functions, then for the union $\bigcup \mathcal{A}$ of $\mathcal{A}$ as a family of subsets of $X \times Y$:
   - (i) $\bigcup \mathcal{A} \in \operatorname{Par}(X, Y)$ and $\operatorname{dom} \bigcup \mathcal{A} = \bigcup \{\operatorname{dom} f : f \in \mathcal{A}\}$.
   - (ii) If $f \in \mathcal{A}$ and $x \in \operatorname{dom} f$, then $\bigl(\bigcup \mathcal{A}\bigr)(x) = f(x)$.
   - (iii) $\bigcup \mathcal{A}$ is the supremum of $\mathcal{A}$ in $(\operatorname{Par}(X, Y), \subseteq)$.
   - (iv) If $\mathcal{A} = \emptyset$, then $\bigcup \mathcal{A} = \emptyset$.
6. (Unions of chains) If $\mathcal{C}$ is a chain of $(\operatorname{Par}(X, Y), \subseteq)$, then $\mathcal{C}$ is a set of compatible partial functions. Hence by (5), $\bigcup \mathcal{C} \in \operatorname{Par}(X, Y)$ and $\bigcup \mathcal{C}$ is the supremum of $\mathcal{C}$; moreover $\operatorname{dom} \bigcup \mathcal{C} = \bigcup \{\operatorname{dom} f : f \in \mathcal{C}\}$, and if $f \in \mathcal{C}$ and $x \in \operatorname{dom} f$ then $\bigl(\bigcup \mathcal{C}\bigr)(x) = f(x)$.
7. (Subsets closed under unions of chains) Let $\mathcal{Q} \subseteq \operatorname{Par}(X, Y)$ and suppose $\bigcup \mathcal{C} \in \mathcal{Q}$ for every chain $\mathcal{C}$ of $(\mathcal{Q}, \subseteq)$. Then every chain $\mathcal{C}$ of $(\mathcal{Q}, \subseteq)$ has the supremum $\bigcup \mathcal{C}$ in $(\mathcal{Q}, \subseteq)$, and in particular an upper bound in $\mathcal{Q}$. Moreover $\emptyset \in \mathcal{Q}$, and $\emptyset$ is the least element of $(\mathcal{Q}, \subseteq)$.
:::

## 직관

함수는 정의역의 모든 원소에 값을 하나씩 줍니다. 부분함수는 $X$의 일부에만 값을 준 "만들다 만 함수"로 볼 수 있습니다. 값을 정한 원소를 늘리되 이미 정한 값은 바꾸지 않는 것이 확장입니다. 함수가 순서쌍의 집합이므로, 이것은 순서쌍을 더 넣는 것, 곧 집합으로 커지는 것과 같습니다((2)).

조금씩 값을 정해 가며 함수를 만드는 논법에서는 "지금까지 만든 것들을 모두 모은 것"이 필요합니다. 만든 것들이 서로 어긋나지 않으면, 곧 같은 원소에서 같은 값을 주면, 순서쌍을 모두 모은 합집합이 다시 부분함수가 되고 그것들을 모두 확장하는 가장 작은 부분함수입니다((5)). 한 원소에서 두 부분함수의 값이 다르면 둘을 함께 확장하는 부분함수는 없습니다((4)의 (ii)). 확장 순서의 사슬은 늘 서로 맞으므로 합집합으로 상한을 얻습니다((6)).

극대 원소, 곧 더 확장할 수 없는 부분함수는 $X$ 전체에 값을 준 함수입니다((3)의 (ii)). 다만 이것은 값을 줄 원소가 $Y$에 있을 때의 이야기이고, $Y = \emptyset$이면 빈 부분함수밖에 없습니다((3)의 (iii)).

## 증명

:::idea
(1)은 [[function|함수]]의 정의에서 (존재) 조건을 정의역에 대해서만 요구한 것입니다. (2)는 "$g$의 값이 $f$의 값과 같다"를 순서쌍으로 옮겨 적으면 나옵니다. (5)에서 합집합이 부분함수인지는 (1)의 판정으로 봅니다. 한 $x$에 대한 두 순서쌍이 서로 다른 두 원소 $f, g \in \mathcal{A}$에서 왔을 수 있으므로 "서로 맞는다"는 가정이 바로 거기서 쓰입니다. 상한이라는 것은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (ii)와 (8)의 (iii)으로 $\mathscr{P}(X \times Y)$에서 옮겨 옵니다.
:::

:::hint
(3)의 (ii)에서 $\operatorname{dom} f \ne X$이면 $x \in X - \operatorname{dom} f$와 $y \in Y$를 잡아 $f \cup \{(x, y)\}$를 보세요. 이것이 부분함수인지는 (1)로 확인할 수 있습니다.
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "집합족 (n)"은 [[family-of-sets|집합족]]의 번호이다.

**1의 증명.** $f$가 $X$에서 $Y$로의 부분함수, 곧 어떤 $D \subseteq X$에서 $Y$로의 함수라 하자. $(x, y) \in f$이고 $(x, y') \in f$이면 $f \subseteq D \times Y$이므로 $x \in D$이고, 함수의 (유일) 조건에 의해 $y = y'$이다.

거꾸로 $f \subseteq X \times Y$가 조건을 만족한다고 하고 $D = \operatorname{dom} f$라 하자. $(x, y) \in f$이면 정의에 의해 $x \in D$이므로 $f \subseteq D \times Y$이다. $x \in D$이면 $(x, y) \in f$인 $y \in Y$가 있고(존재), 조건이 (유일)이다. 따라서 $f$는 $D$에서 $Y$로의 함수이고 $D \subseteq X$이므로 $f$는 $X$에서 $Y$로의 부분함수이다. 이 경우 $f(x)$는 $(x, y) \in f$인 $y$이고 그런 $y$는 하나뿐이다. 앞 방향에서 $f$가 $D$에서 $Y$로의 함수이면 $D$의 모든 원소 $x$에 $(x, y) \in f$인 $y$가 있고 $f \subseteq D \times Y$이므로 $D = \operatorname{dom} f$이다. 따라서 어느 경우에나 $f$는 $\operatorname{dom} f$에서 $Y$로의 함수이다.

(i) $\emptyset \subseteq X \times Y$이고 원소가 없으므로 조건이 저절로 성립한다. $(x, y) \in \emptyset$인 $x$가 없으므로 $\operatorname{dom} \emptyset = \emptyset$이다.

(ii) $h \subseteq D \times Y \subseteq X \times Y$이고 $h$는 (유일) 조건을 만족하므로 판정에 의해 $h \in \operatorname{Par}(X, Y)$이다. 위에서 본 대로 $\operatorname{dom} h = D$이다. 정의역이 $X$인 부분함수는 앞 문단에 의해 $X$에서 $Y$로의 함수이다.

(iii) [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 함수의 제한에 의해 $f|_D$는 $D$에서 $Y$로의 함수이므로 (ii)에 의해 $f|_D \in \operatorname{Par}(X, Y)$이고 $\operatorname{dom} f|_D = D$이다.

**2의 증명.** (i)에서 (ii)로. $(x, y) \in f$라 하자. 그러면 $x \in \operatorname{dom} f$이고 $y = f(x)$이다. $\operatorname{dom} f \subseteq \operatorname{dom} g$이므로 $g(x)$가 있고 $g(x) = f(x) = y$, 곧 $(x, y) \in g$이다.

(ii)에서 (iii)으로. $x \in \operatorname{dom} f$이면 $(x, f(x)) \in f \subseteq g$이므로 $x \in \operatorname{dom} g$이고 (1)에 의해 $g(x) = f(x)$이다. 따라서 $\operatorname{dom} f \subseteq \operatorname{dom} g$이다. $g|_{\operatorname{dom} f} = \{(x, y) \in g : x \in \operatorname{dom} f\}$이다. $(x, y) \in f$이면 $x \in \operatorname{dom} f$이고 $(x, y) \in g$이므로 $(x, y) \in g|_{\operatorname{dom} f}$이다. 거꾸로 $(x, y) \in g$이고 $x \in \operatorname{dom} f$이면 $y = g(x) = f(x)$이므로 $(x, y) \in f$이다. 따라서 $f = g|_{\operatorname{dom} f}$이다.

(iii)에서 (i)로. $x \in \operatorname{dom} f$이면 함수의 제한에 의해 $f(x) = g|_{\operatorname{dom} f}(x) = g(x)$이다.

$f \subseteq g$이면 (i)에 의해 모든 $x \in \operatorname{dom} f$에서 $g(x) = f(x)$이고, $\operatorname{dom} f \cap \operatorname{dom} g = \operatorname{dom} f$이므로 $f$와 $g$는 서로 맞는다.

**3의 증명.** (i) (1)의 (i)에 의해 $\emptyset \in \operatorname{Par}(X, Y)$이고, 모든 $f$에서 $\emptyset \subseteq f$이다.

(ii) $\operatorname{dom} f = X$라 하자. $g \in \operatorname{Par}(X, Y)$이고 $f \subseteq g$이면 (2)에 의해 $X = \operatorname{dom} f \subseteq \operatorname{dom} g \subseteq X$이므로 $\operatorname{dom} f = \operatorname{dom} g$이고 $f = g|_{\operatorname{dom} f} = g|_{\operatorname{dom} g} = g$이다. 마지막 등호는 제한의 정의 $g|_{\operatorname{dom} g} = \{(x, y) \in g : x \in \operatorname{dom} g\} = g$에서 나온다. 따라서 $f$보다 엄격하게 큰 원소는 없고 $f$는 극대 원소이다.

거꾸로 $\operatorname{dom} f \ne X$라 하자. $\operatorname{dom} f \subseteq X$이므로 $x_0 \in X$이고 $x_0 \notin \operatorname{dom} f$인 $x_0$이 있다. $Y \ne \emptyset$이므로 $y_0 \in Y$가 있다. $g = f \cup \{(x_0, y_0)\} \subseteq X \times Y$라 하자. $(x, y), (x, y') \in g$라 하자. $x = x_0$이면 $x_0 \notin \operatorname{dom} f$이므로 두 쌍 모두 $f$에 속하지 않고, 따라서 둘 다 $(x_0, y_0)$이며 $y = y' = y_0$이다. $x \ne x_0$이면 두 쌍 모두 $f$에 속하므로 (1)에 의해 $y = y'$이다. 따라서 (1)에 의해 $g \in \operatorname{Par}(X, Y)$이다. $f \subseteq g$이고 $(x_0, y_0) \in g$, $(x_0, y_0) \notin f$이므로 $f \ne g$이다. 곧 $f$보다 엄격하게 큰 원소 $g$가 있으므로 $f$는 극대 원소가 아니다.

마지막으로 (1)의 (ii)에 의해 $\operatorname{dom} f = X$인 것은 정확히 $f$가 $X$에서 $Y$로의 함수일 때이다.

(iii) $Y = \emptyset$이면 $X \times Y = \emptyset$이므로 $\mathscr{P}(X \times Y) = \{\emptyset\}$이고, (1)의 (i)에 의해 $\operatorname{Par}(X, Y) = \{\emptyset\}$이다. 원소가 하나인 부분순서집합에서 그 원소는 반사성에 의해 최대 원소이다. $X \ne \emptyset$이면 $x \in X$에 대해 $(x, y) \in \emptyset$인 $y$가 없으므로 $\emptyset$은 $X$에서 $Y$로의 함수의 (존재) 조건을 만족하지 않는다.

(iv) $h = X \times \{c\}$라 하자. $x \in X$이면 $(x, c) \in h$이고, $(x, y) \in h$이면 $y = c$이므로 $h$는 $X$에서 $Y$로의 함수이다. $f \in \operatorname{Par}(X, Y)$이면 $f \subseteq X \times Y = h$이므로 $h$는 최대 원소이다.

(v) $x_0 \in X$와 서로 다른 $y_1, y_2 \in Y$를 잡는다. 최대 원소 $M$이 있다면 유계 (3)의 (i)에 의해 $M$은 하나뿐인 극대 원소이다. 함수 $X \times \{y_1\}$과 $X \times \{y_2\}$는 (iv)의 증명과 같은 이유로 $X$에서 $Y$로의 함수이므로 (ii)에 의해 둘 다 극대 원소이다. $(x_0, y_1)$은 앞의 것에 속하고 뒤의 것에 속하지 않으므로($y_1 \ne y_2$) 두 극대 원소는 다르다. 이것은 극대 원소가 하나뿐이라는 것에 어긋나므로 최대 원소는 없다.

**4의 증명.** (i) $f$와 $g$가 서로 맞는다고 하자. $f \cup g \subseteq X \times Y$이다. $(x, y), (x, y') \in f \cup g$라 하자. 두 쌍이 모두 $f$에 속하거나 모두 $g$에 속하면 (1)에 의해 $y = y'$이다. $(x, y) \in f$이고 $(x, y') \in g$이면 $x \in \operatorname{dom} f \cap \operatorname{dom} g$이므로 $y = f(x) = g(x) = y'$이다. 반대 경우도 같다. 따라서 (1)에 의해 $f \cup g \in \operatorname{Par}(X, Y)$이다.

거꾸로 $f \cup g \in \operatorname{Par}(X, Y)$이고 $x \in \operatorname{dom} f \cap \operatorname{dom} g$라 하자. $(x, f(x))$와 $(x, g(x))$가 둘 다 $f \cup g$에 속하므로 (1)에 의해 $f(x) = g(x)$이다.

이때 $\operatorname{dom}(f \cup g) = \operatorname{dom} f \cup \operatorname{dom} g$는 정의역의 정의에서 바로 나온다. $\{f, g\}$는 $X \times Y$의 집합족이고 집합족 (3)에 의해 $\bigcup \{f, g\} = f \cup g$이므로, 상한이라는 것은 아래 (5)의 (iii)에서 $\mathcal{A} = \{f, g\}$로 둔 것이다($\{f, g\}$는 서로 맞는 부분함수들의 집합이다. $f$와 $f$ 자신은 늘 서로 맞는다).

(ii) $h \in \operatorname{Par}(X, Y)$가 $\{f, g\}$의 상계라 하자. $f \subseteq h$, $g \subseteq h$이므로 (2)에 의해 $x \in \operatorname{dom} f \cap \operatorname{dom} g$이면 $f(x) = h(x) = g(x)$이다. 곧 $f$와 $g$는 서로 맞는다. 대우를 취하면 (ii)가 나온다.

**5의 증명.** $\mathcal{A} \subseteq \operatorname{Par}(X, Y) \subseteq \mathscr{P}(X \times Y)$이므로 $\mathcal{A}$는 $X \times Y$의 집합족이고 $\bigcup \mathcal{A} \subseteq X \times Y$이다.

(i) $(x, y), (x, y') \in \bigcup \mathcal{A}$라 하자. 집합족의 합집합의 정의에 의해 $(x, y) \in f$, $(x, y') \in g$인 $f, g \in \mathcal{A}$가 있다. 그러면 $x \in \operatorname{dom} f \cap \operatorname{dom} g$이고 $f$와 $g$는 서로 맞으므로($f = g$이면 그대로) $y = f(x) = g(x) = y'$이다. 따라서 (1)에 의해 $\bigcup \mathcal{A} \in \operatorname{Par}(X, Y)$이다. $\{\operatorname{dom} f : f \in \mathcal{A}\}$는 [[family-of-sets|집합족]]의 식으로 정한 집합족이다. $x \in \operatorname{dom} \bigcup \mathcal{A}$인 것은 정확히 $(x, y) \in \bigcup \mathcal{A}$인 $y$가 있을 때, 곧 $(x, y) \in f$인 $f \in \mathcal{A}$와 $y$가 있을 때, 곧 $x \in \operatorname{dom} f$인 $f \in \mathcal{A}$가 있을 때이고, 집합족 (9)에 의해 이것은 $x \in \bigcup \{\operatorname{dom} f : f \in \mathcal{A}\}$와 같다.

(ii) 집합족 (1)에 의해 $f \subseteq \bigcup \mathcal{A}$이므로 (2)에 의해 $\bigl(\bigcup \mathcal{A}\bigr)(x) = f(x)$이다.

(iii) 유계 (10)의 (ii)에 의해 $\bigcup \mathcal{A}$는 $(\mathscr{P}(X \times Y), \subseteq)$에서 $\mathcal{A}$의 상한이다. (i)에 의해 $\bigcup \mathcal{A} \in \operatorname{Par}(X, Y)$이므로 유계 (8)의 (iii)에 의해 $\bigcup \mathcal{A}$는 $(\operatorname{Par}(X, Y), \subseteq)$에서도 $\mathcal{A}$의 상한이다.

(iv) 집합족의 빈 집합족에 대한 약속에 의해 $\bigcup \emptyset = \emptyset$이다.

**6의 증명.** $f, g \in \mathcal{C}$이면 $\mathcal{C}$가 사슬이므로 $f \subseteq g$이거나 $g \subseteq f$이고, 어느 쪽이든 (2)의 마지막 문장에 의해 $f$와 $g$는 서로 맞는다. 나머지는 (5)이다.

**7의 증명.** $\mathcal{C}$가 $(\mathcal{Q}, \subseteq)$의 사슬이라 하자. 사슬 (1)의 (iv)에 의해 $\mathcal{C}$는 $(\operatorname{Par}(X, Y), \subseteq)$의 사슬이므로 (6)에 의해 $\bigcup \mathcal{C}$는 $(\operatorname{Par}(X, Y), \subseteq)$에서 $\mathcal{C}$의 상한이다. 가정에 의해 $\bigcup \mathcal{C} \in \mathcal{Q}$이므로 유계 (8)의 (iii)에 의해 $\bigcup \mathcal{C}$는 $(\mathcal{Q}, \subseteq)$에서도 $\mathcal{C}$의 상한이고, 특히 $\mathcal{Q}$에 속하는 상계이다.

사슬 (1)의 (i)에 의해 $\emptyset$은 $(\mathcal{Q}, \subseteq)$의 사슬이므로 가정에 의해 $\bigcup \emptyset = \emptyset \in \mathcal{Q}$이다. 모든 $f \in \mathcal{Q}$에서 $\emptyset \subseteq f$이므로 $\emptyset$은 최소 원소이다.
:::

## 예시와 반례

:::example[정의역이 유한집합에서 ℕ 전체로 자라는 사슬]
$X = Y = \mathbb{N}$이라 합시다. 자연수 $n$마다
$$
\begin{aligned}
f_n = \{&(k, 2k) \in \mathbb{N} \times \mathbb{N} : \\
&1 \le k \le n\}
\end{aligned}
$$
은 $\{1, \dots, n\}$에서 $\mathbb{N}$으로 가는, 값이 $f_n(k) = 2k$인 함수이므로 (1)의 (ii)에 의해 $f_n \in \operatorname{Par}(\mathbb{N}, \mathbb{N})$이고 $\operatorname{dom} f_n = \{1, \dots, n\}$입니다.
$$
\begin{aligned}
\mathcal{C} = \{&f \in \operatorname{Par}(\mathbb{N}, \mathbb{N}) : \\
&f = f_n \text{인 자연수 } n \text{이 있다}\}
\end{aligned}
$$
로 둡니다. $m \le n$이면 $f_m \subseteq f_n$이고 자연수의 $\le$는 전순서이므로 $\mathcal{C}$는 사슬입니다. (6)에 의해 $\bigcup \mathcal{C}$는 부분함수이고 그 정의역은 $\operatorname{dom} f_n$들의 합집합입니다. 자연수 $x$는 $\operatorname{dom} f_x$에 속하므로 이 합집합은 $\mathbb{N}$이고, 값은 (6)에 의해 $\bigl(\bigcup \mathcal{C}\bigr)(x) = f_x(x) = 2x$입니다. 곧 $\bigcup \mathcal{C}$는 자연수를 두 배 하는 함수 $\mathbb{N} \to \mathbb{N}$이고, $\mathbb{N} \ne \emptyset$이므로 (3)의 (ii)에 의해 극대 원소입니다. $\mathcal{C}$의 원소는 모두 정의역이 유한집합이지만 그 상한은 그렇지 않습니다.
:::

:::example[한 점에서 값이 다른 두 부분함수]
$X = \{1, 2, 3\}$, $Y = \{0, 1\}$에서 $f = \{(1, 0), (2, 1)\}$, $g = \{(2, 1), (3, 1)\}$, $k = \{(2, 0)\}$을 봅시다. $\operatorname{dom} f \cap \operatorname{dom} g = \{2\}$이고 $f(2) = g(2) = 1$이므로 $f$와 $g$는 서로 맞습니다. (4)의 (i)에 의해 $f \cup g = \{(1, 0), (2, 1), (3, 1)\}$은 부분함수이고 $\{f, g\}$의 상한입니다. 정의역이 $X$이므로 이것은 $X$에서 $Y$로의 함수입니다.

한편 $f(2) = 1 \ne 0 = k(2)$이므로 $f$와 $k$는 서로 맞지 않고, $f \cup k$는 $(2, 1)$과 $(2, 0)$을 함께 가지므로 부분함수가 아닙니다. (4)의 (ii)에 의해 $\{f, k\}$의 상계인 부분함수는 없습니다. 같은 까닭으로 $\{f, g, k\}$는 서로 맞는 부분함수들의 집합이 아닙니다.
:::

:::counterexample[$Y = \emptyset$일 때의 극대 원소]
$X = \{1\}$, $Y = \emptyset$이면 $\operatorname{Par}(X, Y) = \{\emptyset\}$입니다((3)의 (iii)). 빈 부분함수 $\emptyset$은 이 부분순서집합의 극대 원소이지만 $\operatorname{dom} \emptyset = \emptyset \ne X$입니다. 그래서 (3)의 (ii)의 "극대 원소이면 정의역이 $X$이다"에는 $Y \ne \emptyset$이라는 가정이 필요합니다. 증명에서 이 가정은 새로 더할 값 $y_0$을 잡는 곳에서 쓰였습니다.
:::

## 확인 질문

:::check[$X = \{1, 2\}$, $Y = \{0, 1\}$일 때 $\operatorname{Par}(X, Y)$의 원소는 몇 개이고, 극대 원소는 무엇인가?]
정의역이 $\emptyset$인 것이 $\emptyset$ 하나, 정의역이 $\{1\}$인 것이 $\{(1, 0)\}$, $\{(1, 1)\}$ 둘, 정의역이 $\{2\}$인 것이 둘, 정의역이 $X$인 것이 $\{(1, a), (2, b)\}$ ($a, b \in Y$) 넷이므로 모두 $1 + 2 + 2 + 4 = 9$개입니다. (3)의 (ii)에 의해 극대 원소는 정의역이 $X$인 네 함수이고, (3)의 (v)에 의해 최대 원소는 없습니다.
:::

:::check[서로 맞는 부분함수들의 집합 $\mathcal{A}$가 사슬이 아닐 수도 있는가?]
그렇습니다. $X = \{1, 2\}$, $Y = \{0\}$에서 $\mathcal{A} = \{\{(1, 0)\}, \{(2, 0)\}\}$의 두 원소는 정의역이 겹치지 않으므로 서로 맞지만, 어느 쪽도 다른 쪽에 포함되지 않습니다. (5)는 이런 $\mathcal{A}$에도 쓸 수 있고, $\bigcup \mathcal{A} = \{(1, 0), (2, 0)\}$이 $\mathcal{A}$의 상한입니다.
:::
