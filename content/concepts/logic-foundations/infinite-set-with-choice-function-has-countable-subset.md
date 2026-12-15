---
title: 선택함수가 있는 무한집합의 가산 무한 부분집합
title_en: An Infinite Set with a Choice Function Has a Countably Infinite Subset
aliases: [무한집합의 가산 무한 부분집합, 가산 무한 부분집합, every infinite set has a countably infinite subset]
kind: theorem
field: logic-foundations
msc: ["03E25", "03E10"]
level: undergrad
summary: 무한집합 X 에 선택함수가 있으면, 아직 쓰지 않은 원소 전체에서 선택함수로 원소 하나를 꺼내는 일을 재귀로 되풀이해 자연수에서 X 로의 단사를 만들 수 있다. 그래서 X 는 가산 무한 부분집합을 갖고, X 에서 원소 하나를 뺀 집합과 같은 크기이다. 선택함수가 있는 집합에서는 무한이라는 것, 자연수에서 단사가 있다는 것, 전사가 아닌 단사로 자기 자신에 들어간다는 것이 서로 같다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, image-and-preimage, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, subset-of-finite-set, natural-numbers-are-infinite, countably-infinite-set, comparing-cardinalities, equal-cardinality, properties-of-cardinality-comparison, choice-function]
proof: full
sources:
  - ref: sep-axiom-of-choice
    loc: "4. Mathematical Applications of the Axiom of Choice, sep-ac.txt:585–588"
    checked: original
    note: "출처는 선택 공리의 이른 응용으로 'Every infinite set has a denumerable subset.' 을 들고, 이 원리가 선택 공리보다 약하지만 집합론의 나머지 공리만으로는 증명할 수 없다고 적는다. 이 항목은 그 원리를 무한집합 X 에 선택함수가 있다는 가정 아래 증명하고, 선택 공리가 성립하면 그 원리가 성립한다는 것을 (4)의 마지막 문장으로 진술한다."
  - ref: open-logic-project-text
    loc: "Countable Choice, content/set-theory/choice/countablechoice.tex:35–85; Hilbert's Hotel, content/sets-functions-relations/infinite/hilberts-hotel.tex:25–30, 60–64; Enumerations and Enumerable Sets, content/sets-functions-relations/size-of-sets/enumerability-alt.tex:104–114"
    checked: original
    note: "countablechoice.tex 의 예(35–85)는 모든 집합 A 에서 ω ≤ |A| 이거나 어떤 n ∈ ω 와 A ≈ n 이라는 정리를 Z⁻ 와 가산 선택에서 진술하고(49–52), 데데킨트의 증명을 적는다. 그 증명은 n 마다 원소가 2ⁿ 개인 부분집합 A_n 을 잡고 B_n = A_n ∖ ⋃_{i<n} A_i 에서 원소 c_n 을 잡으며(54–73), 출처는 이 증명이 가산 선택을 두 번 쓴다고 적는다(78–80). 출처는 코언(1966)이 선택이 없으면 이 결과가 성립하지 않을 수 있음을, 곧 ω 와 비교할 수 없는 집합이 ZF 와 모순되지 않음을 보였다고 적는다(80–84). 이 항목의 (2)는 그 정리의 무한집합 쪽을 X 의 선택함수 하나로 증명한 것이고, 증명은 A_n 을 쓰지 않고 쓴 원소의 유한집합 S(n) 을 재귀로 늘린다. hilberts-hotel.tex:60–64 는 A 에서 A 의 진부분집합으로의 단사가 있는 집합을 'Dedekind infinite' 라 정의한다. (4)의 (c)가 이 조건이다. 예시 '자연수 위에서 가장 작은 원소로 꺼내기'의 h(n) = n + 1 과 h(ℕ) = ℕ − {1} 은 출처가 인용하는 힐베르트의 호텔에서 손님을 한 칸씩 옮겨 1번 방을 비우는 것(hilberts-hotel.tex:25–30)과 같은 대상이고, (3)은 같은 발상이다. 예시 '정수를 차례로 꺼내기'에서 정수가 0, 1, −1, 2, −2, … 의 차례로 나오는 것은 출처가 정수를 0, −1, 1, −2, 2, … 로 열거하는 것(enumerability-alt.tex:104–114)과 같은 발상이고 부호의 차례만 다르다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
아래에서 $X$는 [[set|집합]]이다. 유한집합, 무한집합, "원소를 $n$개 갖는다"는 [[finite-set|유한집합]]의 것, 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것, 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것, $X$의 선택함수와 선택 공리는 [[choice-function|선택함수]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다.

$X$가 무한집합이고 $c$가 $X$의 선택함수라 하자. 그러면 $\mathbb{N}$에서 $X$로의 단사가 있다. 따라서 $|\mathbb{N}| \le |X|$이고, $X$는 가산 무한 부분집합을 갖는다.

다음이 성립한다.

1. (만드는 법) $S \in \mathscr{P}(X)$와 $n \in \mathbb{N}$에 대하여 $S \ne X$이면 $g(n, S) = S \cup \{c(X - S)\}$, $S = X$이면 $g(n, S) = S$로 정한 $g : \mathbb{N} \times \mathscr{P}(X) \to \mathscr{P}(X)$는 함수이다. [[recursion-theorem|재귀 정리]]로 $S(1) = \emptyset$, $S(n+1) = g(n, S(n))$인 $S : \mathbb{N} \to \mathscr{P}(X)$를 정하면, 모든 $n \in \mathbb{N}$에서 다음이 성립한다.
   - (i) $S(n)$은 원소를 $n - 1$개 갖고, $S(n) \ne X$이다.
   - (ii) $a(n) = c(X - S(n))$라 하면 $a(n) \in X$, $a(n) \notin S(n)$이고 $S(n+1) = S(n) \cup \{a(n)\}$이다.
   - (iii) $m \le n$인 $m \in \mathbb{N}$에서 $S(m) \subseteq S(n)$이고, $m < n$이면 $a(m) \in S(n)$이다.

   이렇게 정한 $a : \mathbb{N} \to X$는 단사이고, $a(\mathbb{N})$은 $X$의 가산 무한 부분집합이다.
2. (자연수에서 오는 단사) 위의 가정 아래 $|\mathbb{N}| \le |X|$이고 $|\mathbb{N}| = |a(\mathbb{N})|$이다.
3. (원소 하나를 빼도 크기가 같다) $X$가 아무 집합이고 $a : \mathbb{N} \to X$가 단사이면, $x = a(n)$이면 $h(x) = a(n+1)$이고 $x \in X - a(\mathbb{N})$이면 $h(x) = x$로 정한 $h : X \to X$는 단사이고 $h(X) = X - \{a(1)\}$이다. 따라서 $|X| = |X - \{a(1)\}|$이고, $h$는 전사가 아닌 단사이다.
4. (무한의 세 가지 말) $X$에 선택함수가 있으면 다음 셋은 서로 같다.
   - (a) $X$는 무한집합이다.
   - (b) $|\mathbb{N}| \le |X|$이다.
   - (c) $X$에서 $X$로의 단사로서 전사가 아닌 것이 있다.

   이 가운데 (b)이면 (c)이고 (c)이면 (a)라는 것은 $X$에 선택함수가 있다는 가정 없이 모든 집합 $X$에서 성립한다. 따라서 선택 공리가 성립하면 모든 무한집합은 가산 무한 부분집합을 갖는다.
:::

:::english
Let $X$ be an infinite set with a choice function $c$. Then there is an injection $\mathbb{N} \to X$, so $|\mathbb{N}| \le |X|$ and $X$ has a countably infinite subset.

1. Define $g(n, S) = S \cup \{c(X - S)\}$ if $S \ne X$ and $g(n, S) = S$ otherwise, and let $S(1) = \emptyset$, $S(n+1) = g(n, S(n))$. Then $S(n)$ has $n - 1$ elements and $S(n) \ne X$; with $a(n) = c(X - S(n))$ we have $a(n) \notin S(n)$ and $S(n+1) = S(n) \cup \{a(n)\}$; the sets $S(n)$ increase, and $a(m) \in S(n)$ for $m < n$. Hence $a : \mathbb{N} \to X$ is injective and $a(\mathbb{N})$ is a countably infinite subset of $X$.
2. $|\mathbb{N}| \le |X|$ and $|\mathbb{N}| = |a(\mathbb{N})|$.
3. For any set $X$ and injection $a : \mathbb{N} \to X$, the map $h$ sending $a(n)$ to $a(n+1)$ and fixing every point outside $a(\mathbb{N})$ is an injection $X \to X$ with image $X - \{a(1)\}$.
4. If $X$ has a choice function, the following are equivalent: $X$ is infinite; $|\mathbb{N}| \le |X|$; there is a non-surjective injection $X \to X$. The implications "(b) implies (c)" and "(c) implies (a)" hold for every set. Hence the axiom of choice implies that every infinite set has a countably infinite subset.
:::

## 직관

무한집합에서 원소를 하나 꺼내고, 남은 것에서 또 하나를 꺼내고, 이것을 끝없이 되풀이하면 서로 다른 원소의 열 $a(1), a(2), a(3), \dots$이 생길 것 같습니다. 무한집합이므로 유한 번 꺼낸 뒤에도 늘 남는 것이 있기 때문입니다. 그런데 "끝없이 되풀이한다"를 함수 하나로 적으려면 $n$번째에 무엇을 꺼내는지가 그 앞의 상태에서 하나로 정해져야 합니다. 선택함수 $c$가 바로 그 규칙입니다. 지금까지 꺼낸 원소의 집합이 $S$이면 다음에 꺼낼 원소는 $c(X - S)$입니다.

그래서 이 증명의 재귀에서 넘겨주는 상태는 "지금까지 꺼낸 원소들의 집합" $S(n)$이고, 각 단계는 $S(n)$에 $c(X - S(n))$ 하나를 더합니다. $S(n)$은 원소가 $n - 1$개인 유한집합이므로 무한집합 $X$와 같을 수 없고, 그래서 $X - S(n)$은 비어 있지 않아 $c$를 쓸 수 있습니다. 무한집합이라는 가정은 이 한 곳에서 쓰입니다. 새로 꺼낸 원소는 앞에서 꺼낸 원소들과 다르므로 $a$는 단사입니다.

(3)은 이렇게 얻은 열을 한 칸씩 밀어 보는 것입니다. $a(1)$ 자리에 $a(2)$를, $a(2)$ 자리에 $a(3)$을 넣고 나머지는 그대로 두면, $X$ 전체가 $a(1)$이 빠진 $X - \{a(1)\}$에 빈틈없이 들어갑니다. 유한집합에서는 이런 일이 일어나지 않으므로, 이것이 무한집합을 알아보는 다른 방법이 됩니다.

## 증명

:::idea
(1)은 $n$에 대한 귀납으로 (i)과 (ii)를 함께 보이고, (iii)은 $S(n) \subseteq S(n+1)$을 되풀이합니다. 단사라는 것은 $m < n$이면 $a(m) \in S(n)$이고 $a(n) \notin S(n)$이라는 것에서 나옵니다. (3)은 $h$가 함수이고 단사이며 그 상을 계산합니다. (4)는 (1)–(3)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (3)을 엮습니다.
:::

:::hint
(i)에서 $S(n) \ne X$는 귀류로 봅니다. $S(n) = X$이면 원소를 $n - 1$개 갖는 집합이 무한집합 $X$와 같아집니다. (4)에서 (c)이면 (a)는, 유한집합 $X$의 진부분집합 $h(X)$로 $X$에서 단사가 갈 수 없다는 것입니다.
:::

:::proof
**(1)** $S \in \mathscr{P}(X)$이고 $S \ne X$이면 $X - S$는 $X$의 공집합이 아닌 부분집합이므로 $c(X - S) \in X - S$이고, $S \cup \{c(X - S)\}$는 $X$의 부분집합이다. 따라서 $g(n, S)$는 두 경우 모두 $\mathscr{P}(X)$의 원소로 정해져 있고, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g : \mathbb{N} \times \mathscr{P}(X) \to \mathscr{P}(X)$는 함수이다. 재귀 정리에 의해 $S(1) = \emptyset$, $S(n+1) = g(n, S(n))$인 함수 $S : \mathbb{N} \to \mathscr{P}(X)$가 정확히 하나 있다.

*(i)과 (ii).* $n$에 대한 귀납으로 "$S(n)$은 원소를 $n - 1$개 갖는다"를 보이면서 (i)의 나머지와 (ii)를 함께 얻는다. $n = 1$이면 $S(1) = \emptyset$은 원소를 $0$개 갖는다([[finite-set|유한집합]]의 (F2)). $S(n)$이 원소를 $n - 1$개 갖는다고 하자. 그러면 $S(n)$은 유한집합이고 $X$는 무한집합이므로 $S(n) \ne X$이다. 따라서 $g$의 정의에 의해 $S(n+1) = S(n) \cup \{c(X - S(n))\}$, 곧 $S(n+1) = S(n) \cup \{a(n)\}$이고, $a(n) = c(X - S(n)) \in X - S(n)$이므로 $a(n) \in X$, $a(n) \notin S(n)$이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $S(n+1)$은 원소를 $n$개 갖는다. 귀납이 끝났고, 위의 논증이 모든 $n$에서 $S(n) \ne X$와 (ii)를 준다.

*(iii).* (ii)에 의해 모든 $n$에서 $S(n) \subseteq S(n+1)$이다. $m$을 고정하고 $n \ge m$에 대한 귀납으로 $S(m) \subseteq S(n)$을 보인다. $n = m$이면 자명하고, $S(m) \subseteq S(n)$이면 $S(m) \subseteq S(n) \subseteq S(n+1)$이다. $m < n$이면 $m + 1 \le n$이므로 $a(m) \in S(m+1) \subseteq S(n)$이다.

*단사.* $a(n) = c(X - S(n))$는 $n$마다 $X$의 원소로 정해져 있으므로 재귀 정리의 (1)에 의해 $a : \mathbb{N} \to X$는 함수이다. $m \ne n$이라 하고, 둘의 이름을 바꿔 $m < n$이라 하자. (iii)에 의해 $a(m) \in S(n)$이고 (ii)에 의해 $a(n) \notin S(n)$이므로 $a(m) \ne a(n)$이다. 곧 $a$는 단사이다. [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (5)에 의해 $a$를 $\mathbb{N}$에서 $a(\mathbb{N})$으로의 함수로 보면 전단사이므로 $a(\mathbb{N})$은 가산 무한이고, $a(\mathbb{N}) \subseteq X$이다.

**(2)** $a$가 $\mathbb{N}$에서 $X$로의 단사이므로 $|\mathbb{N}| \le |X|$이고, (1)의 마지막 문장에서 $|\mathbb{N}| = |a(\mathbb{N})|$이다.

**(3)** $x \in a(\mathbb{N})$이면 $a$가 단사이므로 $x = a(n)$인 $n \in \mathbb{N}$은 하나뿐이다. 따라서 $h(x)$는 두 경우 모두 $X$의 원소로 하나씩 정해져 있고, 재귀 정리의 (1)에 의해 $h : X \to X$는 함수이다.

*단사.* $h(x) = h(y)$라 하자. $x = a(n)$, $y = a(m)$이면 $a(n+1) = a(m+1)$에서 $n + 1 = m + 1$, 곧 $n = m$이고 $x = y$이다. $x, y \in X - a(\mathbb{N})$이면 $x = h(x) = h(y) = y$이다. $x = a(n)$이고 $y \in X - a(\mathbb{N})$이면 $h(x) = a(n+1) \in a(\mathbb{N})$이고 $h(y) = y \notin a(\mathbb{N})$이므로 $h(x) = h(y)$일 수 없다. 반대 경우도 같다.

*상.* $h(a(n)) = a(n+1)$이고 $a$가 단사이며 $n + 1 \ne 1$이므로 $h(a(n)) \ne a(1)$이다. $x \in X - a(\mathbb{N})$이면 $h(x) = x \ne a(1)$이다. 곧 $h(X) \subseteq X - \{a(1)\}$이다. 거꾸로 $y \in X - \{a(1)\}$이라 하자. $y \notin a(\mathbb{N})$이면 $y = h(y)$이다. $y = a(k)$이면 $k \ne 1$이므로 $k \ge 2$이고 $k - 1 \in \mathbb{N}$이며 $y = a(k) = h(a(k - 1))$이다. 곧 $h(X) = X - \{a(1)\}$이다.

$a(1) \in X$이고 $a(1) \notin h(X)$이므로 $h$는 전사가 아니다. 크기 비교의 성질의 (5)에 의해 $h$를 $X$에서 $h(X) = X - \{a(1)\}$로의 함수로 보면 전단사이므로 $|X| = |X - \{a(1)\}|$이다.

**(4)** *(b)이면 (c).* 단사 $a : \mathbb{N} \to X$가 있으면 (3)의 $h$가 전사가 아닌 단사이다. 이 논증은 선택함수를 쓰지 않는다.

*(c)이면 (a).* $h : X \to X$가 단사이고 전사가 아니라 하자. 그러면 $h(X) \subseteq X$이고 $h(X) \ne X$이며, $h$를 $X$에서 $h(X)$로의 함수로 보면 단사이다. $X$가 유한집합이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (3)에 의해 $X$에서 그 진부분집합 $h(X)$로의 단사는 없으므로 모순이다. 따라서 $X$는 무한집합이다. 이 논증도 선택함수를 쓰지 않는다.

*(a)이면 (b).* $X$에 선택함수가 있으므로 (2)이다.

마지막 문장: 선택 공리가 성립하면 모든 무한집합 $X$에 선택함수가 있으므로 (1)에 의해 $X$는 가산 무한 부분집합 $a(\mathbb{N})$을 갖는다.
:::

## 예시와 반례

:::example[자연수 위에서 가장 작은 원소로 꺼내기]
$X = \mathbb{N}$이고 $c$가 [[choice-function|선택함수]]의 (4)의 $c_{\mathbb{N}}$이면, $S(n) = \{1, \dots, n - 1\}$이고 $a(n) = c_{\mathbb{N}}(\{k \in \mathbb{N} : k \ge n\}) = n$입니다. 만든 단사는 항등함수이고, (3)의 $h$는 $h(n) = n + 1$입니다. $h(\mathbb{N}) = \mathbb{N} - \{1\}$입니다.
:::

:::example[정수를 차례로 꺼내기]
$X = \mathbb{Z}$이고 $c$가 [[choice-function|선택함수]]의 예 '정수의 선택함수'의 함수(절댓값이 가장 작은 원소, 둘이면 양수 쪽)라 합시다. $S(1) = \emptyset$에서 $a(1) = c(\mathbb{Z}) = 0$, $a(2) = c(\mathbb{Z} - \{0\}) = 1$, $a(3) = c(\mathbb{Z} - \{0, 1\}) = -1$, $a(4) = 2$, $a(5) = -2$로 이어집니다. 일반적으로 $S(n)$은 그 예의 단사 $f$의 값이 $n - 1$ 이하인 정수 전체이고 $a(n)$은 $f$의 값이 $n$인 정수입니다. 이 $a$는 $\mathbb{Z}$의 모든 원소를 값으로 가지므로, 이 경우 $a(\mathbb{N})$은 $\mathbb{Z}$ 전체이고 $a$는 $\mathbb{N}$에서 $\mathbb{Z}$로의 전단사입니다.
:::

:::counterexample[유한집합 $\{1, 2\}$에서는 남은 원소가 바닥난다]
$X = \{1, 2\}$이고 $c$가 가장 작은 원소를 주는 선택함수라 합시다. $S(1) = \emptyset$, $S(2) = \{1\}$, $S(3) = \{1, 2\} = X$이고, 그 뒤로는 $g$의 둘째 경우에 의해 $S(n) = X$입니다. $X - S(3) = \emptyset$에서는 $c$를 쓸 수 없으므로 $a(3)$이 정해지지 않습니다. (1)의 (i)이 $S(n) \ne X$를 보이는 곳에서 $X$가 무한집합이라는 가정을 썼고, 이 예에서는 그 가정이 없어 $n = 3$에서 멈춥니다.
:::

## 확인 질문

:::check[$S(n)$과 $\{a(1), \dots, a(n-1)\}$은 같은 집합인가?]
같습니다. $n = 1$이면 둘 다 공집합이고, (ii)의 $S(n+1) = S(n) \cup \{a(n)\}$에 의해 한 단계마다 같은 원소 $a(n)$이 더해집니다. 정확히는 $S(n) = \{a(m) : m \in \mathbb{N}, m < n\}$을 $n$에 대한 귀납으로 보입니다.
:::

:::check[(3)에서 $a$가 전사이면 $h$는 무엇인가?]
$X - a(\mathbb{N}) = \emptyset$이므로 모든 $x$가 어떤 $a(n)$이고 $h(a(n)) = a(n+1)$입니다. 위의 정수의 예에서는 $h(0) = 1$, $h(1) = -1$, $h(-1) = 2$, …이고 $h(\mathbb{Z}) = \mathbb{Z} - \{0\}$입니다.
:::

:::check[(4)에서 $X$의 선택함수가 쓰이는 방향은 어느 것인가?]
(a)이면 (b)뿐입니다. 무한집합에서 자연수로부터의 단사를 만드는 데 원소를 차례로 꺼내야 하고, 그 꺼내는 규칙이 선택함수입니다. (b)이면 (c)는 열을 한 칸 미는 것, (c)이면 (a)는 유한집합의 성질이어서 선택함수를 쓰지 않습니다.
:::
