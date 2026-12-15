---
title: 선택함수
title_en: Choice Function
aliases: [선택함수, 집합족의 선택함수, 선택 공리, choice function, axiom of choice]
kind: definition
field: logic-foundations
msc: ["03E25"]
level: undergrad
summary: 집합 X 의 선택함수는 X 의 공집합이 아닌 부분집합마다 그 집합의 원소 하나를 대응시키는 함수이다. 공집합이 아닌 집합들로 된 집합족의 선택함수도 같은 방식으로 정의한다. 모든 집합에 선택함수가 있다는 명제를 선택 공리라 부르지만 이 사이트는 그것을 받아들이지 않는다. 선택함수가 있으면 그 부분집합이나 단사로 들어가는 집합에도 있고, 유한집합과 가산집합에는 선택함수가 있으며, 원소가 유한 개인 집합족은 선택함수를 갖는다는 것을 증명한다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, inverse-function, image-and-preimage, well-ordering-principle, recursion-theorem, family-of-sets, finite-set, adding-or-removing-an-element, countably-infinite-set, comparing-cardinalities]
proof: full
sources:
  - ref: sep-axiom-of-choice
    loc: "1. Origins and Chronology of the Axiom of Choice, sep-ac.txt:65–112, 187–192"
    checked: original
    note: "출처는 체르멜로가 1904년에 선택 공리를 집합 M 의 공집합이 아닌 부분집합 M′ 마다 그 원소 하나를 'distinguished' 원소로 대응시키는 'covering' 으로 처음 적었다고 인용한다(65–83). 이것이 이 항목의 'X 의 선택함수'이다. 이어서 공집합이 아닌 집합들의 모임 ℋ 의 선택함수를 정의역이 ℋ 이고 모든 X ∈ ℋ 에서 f(X) ∈ X 인 함수로 정의하고(84–88), 이 항목의 '집합족의 선택함수'가 이것을 X 의 집합족으로 좁힌 것이다. 출처는 ℋ = {{0}, {1}, {0, 1}} 의 선택함수 f₁, f₂ 둘을 적는다(89–101). 예 '원소 셋인 집합의 선택함수의 개수'는 같은 종류의 셈을 원소 셋인 집합에서 한 것이다. 출처는 실수의 두 원소 집합들의 모임에서 작은 원소를 주는 함수를 선택함수의 예로 든다(102–108). 출처는 'AC1: Any collection of nonempty sets has a choice function.' 을 적고(111–112), 유한 개의 집합으로 된 모임에 대해서는 AC1 이 귀납으로 증명된다고 적는다(187–189). (5)가 이것을 X 의 집합족으로 진술한 것이다. 확인 질문 '원소가 둘인 집합 $\\{a, b\\}$에는 선택함수가 몇 개 있는가?'는 출처의 ℋ = {{0}, {1}, {0, 1}} 의 선택함수 f₁, f₂ 두 개(89–101)와 같은 대상이고 원소의 이름만 다르다. 예 '원소 셋인 집합의 선택함수의 개수'에서 개수를 부분집합마다의 가짓수의 곱으로 세는 것은 출처가 인용하는 체르멜로의 'covering 의 개수는 부분집합 M′ 들의 크기의 곱과 같다'(76–78)와 같은 발상이고, 그 예의 늘 가장 작은 원소를 주는 함수와 늘 가장 큰 원소를 주는 함수는 출처가 실수의 쌍에서 드는 두 선택함수(102–108)와 같은 발상이다."
  - ref: open-logic-project-text
    loc: "The Well-Ordering Problem, content/set-theory/choice/wellorderingproblem.tex:24–34, 42–46; Countable Choice, content/set-theory/choice/countablechoice.tex:10–21, 26–28; Enumerations and Enumerable Sets, content/sets-functions-relations/size-of-sets/enumerability-alt.tex:104–114"
    checked: original
    note: "wellorderingproblem.tex:24–26 의 정의는 모든 x ∈ dom f 에서 f(x) ∈ x 인 함수 f 를 'choice function' 이라 하고, 정의역이 A ∖ {∅} 인 것을 'choice function for A' 라 한다. 여기서 A 는 집합들을 원소로 갖는 집합이고 선택함수는 A 의 원소들의 원소를 값으로 갖는다. 따라서 출처의 'A 의 선택함수'는 이 항목의 '집합족 𝒜 의 선택함수'에 해당하고, 이 항목의 'X 의 선택함수'는 출처의 말로 𝒫(X) ∖ {∅} 의 선택함수이다. 출처의 Axiom (Choice) 'Every set has a choice function.'(32–34)은 이 항목이 (6)에서 집합족의 꼴로 적은 선택 공리에 해당한다. 출처는 정렬 정리에서 선택 공리를 끌어낼 때 A 의 원소들의 합집합을 정렬하고 각 원소의 가장 작은 원소를 값으로 준다(42–46). countablechoice.tex:10–12 의 Lemma 'Every finite set has a choice function.'(Z⁻ 에서)은 출처의 뜻으로 원소가 유한 개인 집합족의 선택함수에 관한 것이고, 이 항목의 (5)에 해당한다. 출처의 증명(14–21)은 원소 b₁, …, b_n 마다 c_i ∈ b_i 를 잡아 순서쌍들의 집합을 만든다. (5)의 증명은 원소의 개수에 대한 귀납이다. 출처의 'Countable Choice. Every countable set has a choice function.'(26–28)도 원소가 가산 개인 집합족에 관한 것이어서, 원소가 가산 개인 집합 X 의 선택함수를 말하는 (4)와 다른 명제이다. 예 '정수의 선택함수'에서 정수를 0, 1, −1, 2, −2, … 의 차례로 세우는 것은 출처가 정수를 0, −1, 1, −2, 2, … 로 열거하는 것(enumerability-alt.tex:104–114)과 같은 발상이고 부호의 차례만 다르다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
집합, 부분집합, 차집합은 [[set]], [[subset]], [[set-operations|집합의 연산]]의 것이고, $\mathscr{P}(X)$는 [[power-set]], 함수와 단사는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], 상 $f(A)$는 [[image-and-preimage|상과 역상]], $X$의 집합족은 [[family-of-sets|집합족]]의 것이다. 아래에서 $X$, $Y$는 집합이다.

- $X$의 **선택함수**(choice function)는 함수 $c : \mathscr{P}(X) - \{\emptyset\} \to X$로서 공집합이 아닌 모든 $A \subseteq X$에서 $c(A) \in A$인 것이다. 그런 함수가 하나라도 있으면 "$X$에 선택함수가 있다"고 한다.
- $\mathcal{A}$가 $X$의 집합족이고 $\emptyset \notin \mathcal{A}$일 때, $\mathcal{A}$의 **선택함수**는 함수 $c : \mathcal{A} \to X$로서 모든 $A \in \mathcal{A}$에서 $c(A) \in A$인 것이다. $\mathscr{P}(X) - \{\emptyset\}$은 공집합을 원소로 갖지 않는 $X$의 집합족이고, 그 선택함수가 곧 $X$의 선택함수이다.
- "모든 집합에 선택함수가 있다"는 명제를 **선택 공리**(axiom of choice)라 부른다. 이 사이트는 선택 공리를 받아들이지 않는다. 선택함수가 필요한 정리는 "이 집합에 선택함수가 있으면" 꼴로 진술하고, 선택 공리는 다른 명제와 함께 "이것이 성립하면 저것이 성립한다"의 꼴로만 쓴다.

다음이 성립한다.

1. (작은 경우) $\mathscr{P}(\emptyset) - \{\emptyset\} = \emptyset$이므로 정의역이 공집합인 함수 $\emptyset$이 $\emptyset$의 선택함수이고, $\emptyset$의 선택함수는 이것 하나뿐이다. $X = \{x\}$이면 $\mathscr{P}(X) - \{\emptyset\} = \{\{x\}\}$이고 $X$의 선택함수는 $\{(\{x\}, x)\}$ 하나뿐이다. 일반적으로 $X$의 선택함수 $c$와 $x \in X$에서 $c(\{x\}) = x$이다.
2. (집합족으로 제한하기) $c$가 $X$의 선택함수이고 $\mathcal{A}$가 $\emptyset \notin \mathcal{A}$인 $X$의 집합족이면 $\mathcal{A} \subseteq \mathscr{P}(X) - \{\emptyset\}$이고, 제한 $c|_{\mathcal{A}}$([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 함수의 제한)는 $\mathcal{A}$의 선택함수이다.
3. (단사로 옮기기) $f : X \to Y$가 단사이고 $d$가 $Y$의 선택함수라 하자. 공집합이 아닌 $A \subseteq X$마다 $f(a) = d(f(A))$인 $a \in A$가 정확히 하나 있고, 그것을 $c(A)$로 하는 함수 $c : \mathscr{P}(X) - \{\emptyset\} \to X$는 $X$의 선택함수이다. 따라서 $|X| \le |Y|$([[comparing-cardinalities|크기의 비교]])이고 $Y$에 선택함수가 있으면 $X$에도 선택함수가 있다. 특히 $X \subseteq Y$이면 $d|_{\mathscr{P}(X) - \{\emptyset\}}$가 $X$의 선택함수이다.
4. (가장 작은 원소로) 공집합이 아닌 $A \subseteq \mathbb{N}$마다 $A$의 최소 원소([[well-ordering-principle|정렬 원리]]의 (2), 하나뿐이라는 것은 같은 항목의 (1))를 $c_{\mathbb{N}}(A)$로 하는 함수 $c_{\mathbb{N}}$은 $\mathbb{N}$의 선택함수이다. 따라서 $\mathbb{N}$으로의 단사가 있는 집합에는 선택함수가 있다. 특히 [[finite-set|유한집합]]과 [[countably-infinite-set|가산집합]]에는 선택함수가 있다.
5. (유한 개의 집합으로 된 집합족) $\mathcal{A}$가 $\emptyset \notin \mathcal{A}$인 $X$의 집합족이고 유한집합이면 $\mathcal{A}$의 선택함수가 있다. 이것은 $X$에 선택함수가 있다는 가정 없이 성립한다.
6. (선택 공리의 두 꼴) $X$에 선택함수가 있는 것은 정확히 $\emptyset$을 원소로 갖지 않는 $X$의 모든 집합족이 선택함수를 가질 때이다. 따라서 선택 공리가 성립하는 것은 정확히 "모든 집합 $X$와 $\emptyset$을 원소로 갖지 않는 $X$의 모든 집합족 $\mathcal{A}$에 대하여 $\mathcal{A}$의 선택함수가 있다"가 성립할 때이다.
:::

:::english
Let $X$ and $Y$ be sets.

- A **choice function** of $X$ is a function $c : \mathscr{P}(X) - \{\emptyset\} \to X$ with $c(A) \in A$ for every nonempty $A \subseteq X$.
- If $\mathcal{A}$ is a family of subsets of $X$ with $\emptyset \notin \mathcal{A}$, a choice function of $\mathcal{A}$ is a function $c : \mathcal{A} \to X$ with $c(A) \in A$ for all $A \in \mathcal{A}$.
- The statement "every set has a choice function" is called the **axiom of choice**. This site does not assume it; theorems that need a choice function are stated as "if this set has a choice function, then …".

1. The empty function is the only choice function of $\emptyset$; $\{(\{x\}, x)\}$ is the only choice function of $\{x\}$; and $c(\{x\}) = x$ for every choice function $c$ of $X$.
2. If $c$ is a choice function of $X$ and $\emptyset \notin \mathcal{A} \subseteq \mathscr{P}(X)$, then $c|_{\mathcal{A}}$ is a choice function of $\mathcal{A}$.
3. If $f : X \to Y$ is injective and $d$ is a choice function of $Y$, then letting $c(A)$ be the unique $a \in A$ with $f(a) = d(f(A))$ gives a choice function of $X$. So if $|X| \le |Y|$ and $Y$ has a choice function, so does $X$.
4. Taking the least element is a choice function of $\mathbb{N}$; hence every set that injects into $\mathbb{N}$, in particular every finite or countable set, has a choice function.
5. Every finite family of nonempty subsets of $X$ has a choice function, with no assumption on $X$.
6. $X$ has a choice function if and only if every family of nonempty subsets of $X$ has a choice function. Hence the axiom of choice is equivalent to its family form.
:::

## 직관

선택함수는 "공집합이 아닌 부분집합을 하나 내밀면 그 안의 원소 하나를 돌려주는 규칙"입니다. 공집합이 아닌 집합에는 원소가 있으므로 집합 하나에서 원소 하나를 꺼내는 데에는 아무 문제가 없습니다. 증명에서 "$A \ne \emptyset$이므로 $a \in A$인 $a$가 있다"라고 쓰고 그 $a$로 논증을 이어 가는 것이 바로 이것입니다. 유한 개의 집합에서 하나씩 꺼내는 것도 이 일을 유한 번 되풀이하면 되므로 (5)가 성립합니다.

문제는 무한히 많은 집합에서 한꺼번에 꺼낼 때입니다. 함수는 순서쌍들의 집합이므로, 그 순서쌍들을 모으려면 "$A$에서 꺼낸 원소가 무엇인가"를 조건 하나로 적을 수 있어야 합니다. $X = \mathbb{N}$이면 "가장 작은 원소"가 그런 조건이어서 (4)의 $c_{\mathbb{N}}$이 생깁니다. $\mathbb{N}$으로 단사가 있는 집합은 그 단사로 번호를 붙인 뒤 "번호가 가장 작은 원소"를 고르면 되고, (3)이 이것을 일반적인 단사로 적은 것입니다.

$\mathbb{R}$이나 $\mathscr{P}(\mathbb{N})$에서는 그런 조건이 바로 보이지 않습니다. 그래서 이 사이트는 "모든 집합에 선택함수가 있다"를 받아들이지 않고, 선택함수가 필요한 정리마다 그 집합에 선택함수가 있다는 것을 가정으로 적습니다. 이렇게 하면 어느 정리가 어느 집합의 선택함수를 쓰는지가 진술에 드러납니다.

(6)은 선택함수를 $X$의 모든 공집합이 아닌 부분집합에서 요구하는 것과 일부 집합족에서만 요구하는 것이 같은 힘이라는 뜻입니다. 전체에서 정해지면 일부로 제한하면 되고, 거꾸로 $\mathscr{P}(X) - \{\emptyset\}$ 자체가 그런 집합족 하나이기 때문입니다.

## 증명

:::idea
(2)와 (6)은 정의역을 줄이는 것뿐입니다. (3)은 $A$를 $f$로 $Y$에 옮긴 $f(A)$에서 $d$가 꺼낸 원소를 $f$로 되돌립니다. (4)는 정렬 원리의 최소 원소를 $c_{\mathbb{N}}$의 값으로 하고, (3)으로 $\mathbb{N}$으로 단사가 있는 집합에 옮깁니다. (5)는 집합족의 원소의 개수에 대한 귀납입니다.
:::

:::hint
(3)에서 $a$가 하나뿐이라는 것은 $f$가 단사라는 것에서, $c$가 함수라는 것은 [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수)에서 나옵니다. (4)의 마지막 문장은 유한집합과 가산 무한 집합에서 $\mathbb{N}$으로의 단사를 역함수로 만듭니다.
:::

:::proof
**정의에 대하여.** $\mathscr{P}(X) - \{\emptyset\}$은 $\mathscr{P}(X)$의 부분집합이므로 $X$의 집합족이고, $\emptyset$을 원소로 갖지 않는다. 그 선택함수는 정의역이 $\mathscr{P}(X) - \{\emptyset\}$이고 그 모든 원소 $A$에서 $c(A) \in A$인 함수 $c$이며, 이것이 $X$의 선택함수의 정의와 같다.

**(1)** $\emptyset$의 부분집합은 $\emptyset$뿐이므로 $\mathscr{P}(\emptyset) = \{\emptyset\}$이고 $\mathscr{P}(\emptyset) - \{\emptyset\} = \emptyset$이다. 정의역이 $\emptyset$인 함수는 순서쌍을 하나도 갖지 않으므로 $\emptyset$ 하나뿐이고, "모든 $A \in \emptyset$에서 $c(A) \in A$"는 확인할 $A$가 없어 참이다. $X = \{x\}$이면 $X$의 부분집합은 $\emptyset$과 $\{x\}$뿐이므로 $\mathscr{P}(X) - \{\emptyset\} = \{\{x\}\}$이고, 선택함수 $c$는 $c(\{x\}) \in \{x\}$, 곧 $c(\{x\}) = x$여야 한다. 따라서 $c = \{(\{x\}, x)\}$이고 이것은 선택함수이다. 일반적인 $X$와 $x \in X$에서도 $\{x\}$는 $X$의 공집합이 아닌 부분집합이므로 $c(\{x\}) \in \{x\}$, 곧 $c(\{x\}) = x$이다.

**(2)** $A \in \mathcal{A}$이면 $A \subseteq X$이고 $A \ne \emptyset$($\emptyset \notin \mathcal{A}$이므로)이므로 $A \in \mathscr{P}(X) - \{\emptyset\}$이다. 따라서 $\mathcal{A} \subseteq \mathscr{P}(X) - \{\emptyset\}$이고, 제한 $c|_{\mathcal{A}}$는 $\mathcal{A}$에서 $X$로의 함수이며 $A \in \mathcal{A}$에서 $c|_{\mathcal{A}}(A) = c(A) \in A$이다.

**(3)** $A \subseteq X$가 공집합이 아니면 $A$의 원소 $x$에서 $f(x) \in f(A)$이므로 $f(A)$는 $Y$의 공집합이 아닌 부분집합이다. 따라서 $d(f(A)) \in f(A)$이고, 상의 정의에 의해 $f(a) = d(f(A))$인 $a \in A$가 있다. $a, a' \in A$가 둘 다 이 등식을 만족하면 $f(a) = f(a')$이고 $f$가 단사이므로 $a = a'$이다. 곧 그런 $a$는 정확히 하나이다. 이 $a$를 $c(A)$로 하면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 순서쌍 $(A, c(A))$ 전체의 집합 $c$는 $\mathscr{P}(X) - \{\emptyset\}$에서 $X$로의 함수이고, $c(A) \in A$이므로 $X$의 선택함수이다.

$|X| \le |Y|$이면 단사 $f : X \to Y$가 있으므로 위에서 $X$의 선택함수를 얻는다. $X \subseteq Y$이면 $f = \{(x, x) : x \in X\}$가 단사이고 $f(A) = A$이므로, $c(A)$는 $a = d(A)$인 $a \in A$, 곧 $d(A)$이다. 그러면 $c$는 $d|_{\mathscr{P}(X) - \{\emptyset\}}$이다($X \subseteq Y$이면 $\mathscr{P}(X) - \{\emptyset\} \subseteq \mathscr{P}(Y) - \{\emptyset\}$이다).

**(4)** 공집합이 아닌 $A \subseteq \mathbb{N}$은 [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소를 갖고, 같은 항목의 (1)에 의해 최소 원소는 하나뿐이다. 그래서 $c_{\mathbb{N}}(A)$는 재귀 정리의 (1)의 뜻으로 정해져 있고, $c_{\mathbb{N}}$은 $\mathscr{P}(\mathbb{N}) - \{\emptyset\}$에서 $\mathbb{N}$으로의 함수이며 $c_{\mathbb{N}}(A) \in A$이다. 곧 $c_{\mathbb{N}}$은 $\mathbb{N}$의 선택함수이다. 집합 $X$에서 $\mathbb{N}$으로의 단사가 있으면 (3)을 $Y = \mathbb{N}$, $d = c_{\mathbb{N}}$으로 써서 $X$의 선택함수를 얻는다.

$X$가 유한집합이면 어떤 정수 $n \ge 0$과 전단사 $h : \{1, \dots, n\} \to X$가 있고, [[finite-set|유한집합]]의 (F3)에 의해 역관계 $h^{-1}$은 $X$에서 $\{1, \dots, n\}$으로의 전단사이다. $\{1, \dots, n\} \subseteq \mathbb{N}$이므로 같은 순서쌍들의 집합 $h^{-1}$을 $X$에서 $\mathbb{N}$으로의 함수로 보면 단사이다. $X$가 가산 무한이면 전단사 $h : \mathbb{N} \to X$가 있고, 역관계 $h^{-1}$은 $X$에서 $\mathbb{N}$으로의 전단사([[inverse-function|역관계와 역함수]])이다. 가산집합은 유한집합이거나 가산 무한이므로([[countably-infinite-set|가산 무한 집합]]의 정의) 어느 경우에나 $\mathbb{N}$으로의 단사가 있고, 위에서 선택함수를 얻는다.

**(5)** 정수 $n \ge 0$에 대하여 $P(n)$을 "원소를 $n$개 갖고 $\emptyset$을 원소로 갖지 않는 $X$의 모든 집합족은 선택함수를 갖는다"라 하고, $n$에 대한 귀납으로 모든 $n$에서 $P(n)$을 보인다.

$n = 0$: 원소를 $0$개 갖는 집합은 $\emptyset$뿐이고([[finite-set|유한집합]]의 (F2)), 정의역이 $\emptyset$인 함수 $\emptyset$은 $\emptyset$에서 $X$로의 함수이며 확인할 원소가 없어 선택함수이다.

$P(n)$을 가정하고 $\mathcal{A}$가 원소를 $n + 1$개 갖고 $\emptyset \notin \mathcal{A}$인 $X$의 집합족이라 하자. $\{1, \dots, n+1\}$에서 $\mathcal{A}$로의 전단사가 있으므로 $\mathcal{A}$는 원소를 갖는다. 그 원소 하나를 $A_0$이라 하자. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\mathcal{A} - \{A_0\}$은 원소를 $n$개 갖고, $\mathcal{A}$의 부분집합이므로 $\emptyset$을 원소로 갖지 않는 $X$의 집합족이다. $P(n)$에 의해 $\mathcal{A} - \{A_0\}$의 선택함수 $c'$이 있다. $A_0 \ne \emptyset$이므로 $A_0$의 원소가 있고, 그 하나를 $x_0$이라 하자. 이제 $c = c' \cup \{(A_0, x_0)\}$라 하자. $c$는 $\mathcal{A} \times X$의 부분집합이고, $A \in \mathcal{A} - \{A_0\}$이면 첫 성분이 $A$인 순서쌍은 $c'$의 $(A, c'(A))$ 하나뿐이며($A \ne A_0$), 첫 성분이 $A_0$인 순서쌍은 $(A_0, x_0)$ 하나뿐이다($c'$의 순서쌍의 첫 성분은 $\mathcal{A} - \{A_0\}$에 있다). 따라서 $c$는 $\mathcal{A}$에서 $X$로의 함수이고, $c(A) = c'(A) \in A$($A \ne A_0$), $c(A_0) = x_0 \in A_0$이므로 $\mathcal{A}$의 선택함수이다. 곧 $P(n+1)$이 성립한다.

$\mathcal{A}$가 유한집합이면 어떤 $n \ge 0$에 대하여 원소를 $n$개 가지므로 $P(n)$에 의해 선택함수가 있다. 이 증명에서 원소에 이름을 붙인 것은 $A_0$과 $x_0$ 두 번뿐이고, 귀납의 한 단계마다 두 번이다. 여러 집합에서 한꺼번에 원소를 정한 곳은 없다.

**(6)** $X$에 선택함수 $c$가 있으면 (2)에 의해 $\emptyset$을 원소로 갖지 않는 $X$의 모든 집합족이 선택함수를 갖는다. 거꾸로 그런 모든 집합족이 선택함수를 가지면, 그 하나인 $\mathscr{P}(X) - \{\emptyset\}$의 선택함수가 $X$의 선택함수이다(정의에 대하여). 이 동치가 모든 집합 $X$에서 성립하므로, "모든 $X$에 선택함수가 있다"와 "모든 $X$와 $\emptyset$을 원소로 갖지 않는 $X$의 모든 집합족에 선택함수가 있다"는 둘 중 하나가 성립하면 다른 하나도 성립한다.
:::

## 예시와 반례

:::example[원소 셋인 집합의 선택함수의 개수]
$X = \{1, 2, 3\}$이라 합시다. $X$의 공집합이 아닌 부분집합은 일곱 개입니다. 원소가 하나인 $\{1\}$, $\{2\}$, $\{3\}$에서는 값이 (1)대로 정해지고, 원소가 둘인 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$에서는 각각 두 가지, $X$ 자신에서는 세 가지 값을 줄 수 있습니다. 그래서 $X$의 선택함수는 $2 \cdot 2 \cdot 2 \cdot 3 = 24$개입니다. 그 가운데 하나는 (4)의 $c_{\mathbb{N}}$을 제한한 것, 곧 언제나 가장 작은 원소를 주는 함수이고, 언제나 가장 큰 원소를 주는 함수도 그 하나입니다.
:::

:::example[정수의 선택함수]
$f : \mathbb{Z} \to \mathbb{N}$을 $n \ge 1$이면 $f(n) = 2n$, $n \le 0$이면 $f(n) = 1 - 2n$으로 정하면 $f$는 단사입니다. (3)과 (4)로 만든 $\mathbb{Z}$의 선택함수 $c$는 공집합이 아닌 $A \subseteq \mathbb{Z}$에서 $f$의 값이 가장 작은 원소를 줍니다. $f$의 값은 $0, 1, -1, 2, -2, \dots$의 차례로 $1, 2, 3, 4, 5, \dots$이므로, $c(A)$는 $A$에서 절댓값이 가장 작은 원소이고, 그런 원소가 둘($k$와 $-k$)이면 양수 쪽입니다. 예를 들어 $c(\{-3, 3, 5\}) = 3$, $c(\{-3, -1\}) = -1$, $c(\{n \in \mathbb{Z} : n \le 0\}) = 0$입니다.
:::

:::counterexample[가장 작은 원소를 주는 규칙은 정수의 선택함수가 아니다]
$\mathbb{Z}$의 공집합이 아닌 부분집합마다 가장 작은 원소를 주려 하면, 음의 정수 전체의 집합 $\{n \in \mathbb{Z} : n < 0\}$에는 가장 작은 원소가 없습니다($n$이 그 원소이면 $n - 1$도 원소이고 $n - 1 < n$입니다). 그래서 이 규칙은 $\mathscr{P}(\mathbb{Z}) - \{\emptyset\}$ 위의 함수를 정하지 못합니다. 위의 예처럼 $\mathbb{N}$으로의 단사를 거치면 선택함수가 생깁니다.
:::

:::example[두 집합으로 된 집합족]
$X = \mathbb{Z}$, $A_- = \{n \in \mathbb{Z} : n < 0\}$, $A_+ = \{n \in \mathbb{Z} : n > 0\}$이고 $\mathcal{A} = \{A_-, A_+\}$라 합시다. (5)에 의해 $\mathcal{A}$의 선택함수가 있고, 실제로 음의 정수 전체에 $-1$, 양의 정수 전체에 $1$을 주는 함수가 그 하나입니다. 이것은 위의 정수의 선택함수 $c$를 (2)대로 $\mathcal{A}$에 제한한 것과 같습니다.
:::

## 확인 질문

:::check[원소가 둘인 집합 $\{a, b\}$에는 선택함수가 몇 개 있는가?]
공집합이 아닌 부분집합은 $\{a\}$, $\{b\}$, $\{a, b\}$이고, 앞의 둘에서는 값이 정해지며 $\{a, b\}$에서만 $a$와 $b$ 두 가지 값을 줄 수 있습니다. 따라서 $a \ne b$이면 두 개입니다. $a = b$이면 집합은 $\{a\}$이므로 (1)대로 하나입니다.
:::

:::check[(5)는 $X$에 선택함수가 있다는 것을 주는가?]
주지 않습니다. (5)는 원소가 유한 개인 집합족에 관한 것이고, $X$의 선택함수는 집합족 $\mathscr{P}(X) - \{\emptyset\}$의 선택함수입니다. $X$가 무한집합이면 이 집합족은 $\{\{x\} : x \in X\}$를 부분집합으로 품어 유한집합이 아니므로 (5)를 쓸 수 없습니다. $X$가 유한집합이면 (4)가 선택함수를 줍니다.
:::

:::check[(3)에서 $f$가 단사가 아니면 같은 식으로 $c$를 정할 수 있는가?]
그대로는 정할 수 없습니다. $f(a) = d(f(A))$인 $a \in A$는 있지만 여럿일 수 있어서 $c(A)$를 하나로 정하는 조건이 없습니다. 예를 들어 $X = \{1, 2\}$, $Y = \{0\}$, $f(1) = f(2) = 0$이면 $A = X$에서 $1$과 $2$가 모두 조건을 만족합니다. 이 경우는 $X$가 유한집합이어서 (4)가 따로 선택함수를 줍니다.
:::
