---
title: 생산적 집합의 무한 계산 가능 열거 부분집합
title_en: Infinite Computably Enumerable Subsets of a Productive Set
aliases: [생산적 집합은 무한 계산 가능 열거 집합을 품는다, productive set has an infinite c.e. subset]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 생산 함수가 짚어 준 원소를 이미 가진 집합에 더하고 다시 생산 함수를 쓰는 일을 되풀이하면, 서로 다른 원소를 끝없이 내는 재귀 함수를 얻는다. 그래서 생산적 집합에 든 계산 가능 열거 집합은 모두 그 집합 안에서 무한 개의 원소를 더해 더 큰 계산 가능 열거 집합으로 넓힐 수 있고, 특히 생산적 집합은 무한 계산 가능 열거 집합을 품는다.
requires: [productive-set, domain-of-a-numbered-partial-function, partial-functions-of-several-variables, partial-recursive-function, primitive-recursive-function, computably-enumerable-set, finite-set, kleene-t-predicate, kleene-normal-form-theorem, primitive-recursive-relation, decidable-set-and-relation, mathematical-induction, basic-primitive-recursive-functions, ce-sets-equivalent-definitions, image-of-finite-set, subset-of-finite-set, halting-problem, least-notations-have-no-infinite-ce-subset, many-one-reduction]
sources:
  - ref: spreen-partiality
    loc: "5절, Theorem 5.17, 27쪽"
    checked: original
    note: "출처는 생산적 집합이 무한 계산 가능 열거 부분집합을 갖는다는 것을 진술하고, 공집합의 번호 i₀ 에서 시작해 g(a + 1) = un(v(p(g(a))), g(a)) 로 정한 함수 g 와 p 의 합성이 일대일이라는 것으로 증명한다. un 은 합집합의 번호, v 는 원소 하나인 집합의 번호를 내는 함수이다. (2)의 구성은 이것과 같은 되풀이이고, 시작하는 집합을 P 에 든 아무 계산 가능 열거 집합으로 잡았다. 출처의 p 는 전역 함수라 되풀이가 언제나 정의되지만, 이 항목의 p 는 부분함수이므로 (1)의 u 가 p 의 값이 없는 경우까지 정한다."
  - ref: coq-synthetic-computability
    loc: "theories/ReducibilityDegrees/simple.v:35–55"
    checked: original
    note: "출처는 생산적인 술어가 무한이라는 것을 이미 나온 원소의 유한 목록에서 새 원소를 얻는 방식으로 보이고(35–46행), 그것에서 무한이고 열거 가능한 부분 술어를 얻는다(48–55행)."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
생산적과 생산 함수는 [[productive-set|생산적 집합]]의 것이고, $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다. 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이며, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 수는 $\mathbb{Z}_{\ge 0}$의 원소이다.

다음이 성립한다.

1. (값 하나를 더하는 함수) $p$가 $1$자리 부분 재귀 함수이면 $1$자리 원시 재귀 함수 $u$가 있어, 모든 수 $e$에서 $u(e)$는 $1$자리 표기이고, $p$가 $\langle e \rangle$에서 정의되면
   $$
   \operatorname{dmn}(u(e)) = \operatorname{dmn}(e) \cup \{p(e)\}
   $$
   이며, 정의되지 않으면 $\operatorname{dmn}(u(e)) = \operatorname{dmn}(e)$이다.
2. (되풀이) $p$가 $P \subseteq \mathbb{Z}_{\ge 0}$의 생산 함수이고 $u$가 (1)의 것이며 $\operatorname{dmn}(a) \subseteq P$라 하자. $e_0 = a$, $e_{n+1} = u(e_n)$으로 두면 모든 $n \ge 0$에서 $p$는 $\langle e_n \rangle$에서 정의된다. $b_n = p(e_n)$으로 쓰면 다음이 성립한다.
   - (i) $\operatorname{dmn}(e_n) = \operatorname{dmn}(a) \cup \{b_i : 0 \le i < n\}$이고 이 집합은 $P$의 부분집합이다.
   - (ii) $\langle n \rangle$에서 값이 $b_n$인 $1$자리 함수는 재귀 함수이고, $m \ne n$이면 $b_m \ne b_n$이다.
   - (iii) $\{b_n : n \ge 0\}$은 $P$에 들고 $\operatorname{dmn}(a)$와 서로소인 무한 계산 가능 열거 집합이다.
3. (넓히기) $P$가 생산적이고 $A \subseteq P$가 계산 가능 열거 집합이면, $A \subseteq A' \subseteq P$이고 $A' - A$가 무한집합인 계산 가능 열거 집합 $A'$이 있다. 특히 $P$는 무한 계산 가능 열거 집합을 부분집합으로 갖는다.
:::

:::english
"Productive" and productive functions are as in "productive set", and $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function". "Defined" is as in "composition and primitive recursion of partial functions of several variables", partial recursive functions and recursive functions are as in "partial recursive functions and recursive functions", and primitive recursive functions are as in "primitive recursive function". Computably enumerable sets are as in "computably enumerable set", and infinite sets are as in "finite sets and the number of elements". Numbers are elements of $\mathbb{Z}_{\ge 0}$.

The following hold.

1. (Adding one value) If $p$ is a $1$-place partial recursive function, then there is a $1$-place primitive recursive function $u$ such that for every number $e$, $u(e)$ is a $1$-place notation, $\operatorname{dmn}(u(e)) = \operatorname{dmn}(e) \cup \{p(e)\}$ if $p$ is defined at $\langle e \rangle$, and $\operatorname{dmn}(u(e)) = \operatorname{dmn}(e)$ if it is not.
2. (Iteration) Let $p$ be a productive function of $P \subseteq \mathbb{Z}_{\ge 0}$, let $u$ be as in (1), and let $\operatorname{dmn}(a) \subseteq P$. Put $e_0 = a$ and $e_{n+1} = u(e_n)$. Then $p$ is defined at $\langle e_n \rangle$ for all $n \ge 0$. Writing $b_n = p(e_n)$, the following hold.
   - (i) $\operatorname{dmn}(e_n) = \operatorname{dmn}(a) \cup \{b_i : 0 \le i < n\}$, and this set is a subset of $P$.
   - (ii) The $1$-place function whose value at $\langle n \rangle$ is $b_n$ is recursive, and $b_m \ne b_n$ if $m \ne n$.
   - (iii) $\{b_n : n \ge 0\}$ is an infinite computably enumerable set that is contained in $P$ and disjoint from $\operatorname{dmn}(a)$.
3. (Extension) If $P$ is productive and $A \subseteq P$ is computably enumerable, then there is a computably enumerable set $A'$ with $A \subseteq A' \subseteq P$ such that $A' - A$ is infinite. In particular, $P$ has an infinite computably enumerable subset.
:::

## 직관

생산 함수는 목록을 받아 빠진 원소를 하나 짚어 줍니다. 짚어 준 원소를 목록에 적어 넣고 새 목록을 다시 건네면 또 다른 원소를 짚어 줍니다. 이 문답은 끝나지 않습니다. 목록은 언제나 $P$의 원소만 담고 있으므로 생산 함수가 답을 하지 않는 일이 없고, 답은 늘 목록에 없던 것이기 때문입니다. 빈 목록에서 시작하면 서로 다른 원소가 끝없이 나오고, 그 과정 전체가 계산이므로 나온 원소들은 계산 가능 열거 집합을 이룹니다.

되풀이에서 우리가 고르는 것은 없습니다. 다음 원소는 생산 함수가 정하고, 다음 목록의 이름표는 $u$가 정합니다. (1)은 생산 함수만이 아니라 아무 부분 재귀 함수에서나 성립하는데, $u(e)$를 만들 때 $p(e)$가 정의되는지 미리 알 필요가 없기 때문입니다. $\operatorname{dmn}(u(e))$에 드는지는 "$\operatorname{dmn}(e)$에 드는 증인이 있거나, $p(e)$의 계산이 끝나고 그 값이 이 수이다"로 묻습니다.

(3)은 $P$에 든 계산 가능 열거 집합 가운데 가장 큰 것이 없다는 말입니다. 아무리 많이 모아도 무한 개를 더 모을 수 있습니다.

## 증명

:::idea
$e$에서 $\operatorname{dmn}(e) \cup \{p(e)\}$의 수를 내는 원시 재귀 함수를 만들어 되풀이한다.
:::

:::hint
$p = \llbracket d \rrbracket_1$로 쓰면, $x = p(e)$라는 것은 $\mathrm{T}_1(d, e, y)$이고 $\mathrm{U}(y) = x$인 $y$가 있다는 것이다.
:::

:::hint
$b_n$은 $\operatorname{dmn}(e_n)$에 들지 않고 $\operatorname{dmn}(e_{n+1})$에는 든다.
:::

:::proof
$\mathrm{T}_1$, $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이고, [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]을 "DN"으로 줄여 번호를 인용한다.

**(1)** [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $p = \llbracket d \rrbracket_1$인 수 $d$가 있다. $3$자리 관계 $R$을 다음으로 정한다.
$$
\begin{aligned}
R(e, x, y) : {}&\mathrm{T}_1(e, x, y) \text{이거나,} \\
&\mathrm{T}_1(d, e, y) \text{이고 } \mathrm{U}(y) = x
\end{aligned}
$$
클리니의 T 관계의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀 관계이고 $\mathrm{U}$는 원시 재귀 함수이므로, [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 $R$은 재귀 관계이다. DN의 (4)를 $m = 1$로 쓰면 $1$자리 원시 재귀 함수 $u$가 있어, $u(e)$는 $1$자리 표기이고 $\operatorname{dmn}(u(e)) = \{x : \exists y\, R(e, x, y)\}$이다. $\mathrm{T}_1(e, x, y)$인 $y$가 있는 것은 DN의 (1)에 의해 $x \in \operatorname{dmn}(e)$인 것과 같다. 클리니 표준형 정리의 (1)에 의해, $p$가 $\langle e \rangle$에서 정의되면 $\mathrm{T}_1(d, e, y)$인 $y$가 있고 그런 모든 $y$에서 $\mathrm{U}(y) = p(e)$이며, 정의되지 않으면 그런 $y$가 없다. 따라서 $\mathrm{T}_1(d, e, y)$이고 $\mathrm{U}(y) = x$인 $y$가 있는 것은 정확히 $p$가 $\langle e \rangle$에서 정의되고 $x = p(e)$일 때이다. 두 경우를 합하면 (1)이다.

**(2)** 먼저 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 다음을 보인다. $i < n$인 모든 $i \ge 0$에서 $p$는 $\langle e_i \rangle$에서 정의되고, (i)이 $n$에서 성립한다. $n = 0$이면 $\operatorname{dmn}(e_0) = \operatorname{dmn}(a) \subseteq P$이다. $n$에서 성립하면 $\operatorname{dmn}(e_n) \subseteq P$이므로 $p$는 $\langle e_n \rangle$에서 정의되고
$$
b_n = p(e_n) \in P - \operatorname{dmn}(e_n)
$$
이다. (1)에 의해 $\operatorname{dmn}(e_{n+1}) = \operatorname{dmn}(e_n) \cup \{b_n\}$이므로 (i)이 $n + 1$에서 성립한다. 이 귀납의 한 걸음에서 모든 $n$에 대해 $b_n \in P$이고 $b_n \notin \operatorname{dmn}(e_n)$이라는 것도 얻었다.

(ii) $\langle n \rangle$에서 값이 $e_n$인 함수는 값이 $a$인 $0$자리 함수와 $\langle n, y \rangle$에서 값이 $u(y)$인 $2$자리 함수에서 원시 재귀로 얻은 것이므로, [[primitive-recursive-function|원시 재귀 함수]]의 (3), (4), (7)과 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)에 의해 원시 재귀 함수이다. $b_n$은 이것과 $p$의 합성의 값이고 모든 $n$에서 정의되므로, [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4), (1)에 의해 재귀 함수이다. $m < n$이면 (i)에 의해 $b_m \in \operatorname{dmn}(e_n)$이고 $b_n \notin \operatorname{dmn}(e_n)$이므로 $b_m \ne b_n$이다.

(iii) $B = \{b_n : n \ge 0\}$은 재귀 함수의 값 전체이므로 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (1)에 의해 계산 가능 열거 집합이다. $b_n \in P$이고, (i)에 의해 $\operatorname{dmn}(a) \subseteq \operatorname{dmn}(e_n)$이므로 $b_n \notin \operatorname{dmn}(a)$이다. $B$가 원소를 $k$개 갖는 유한집합이라 하자. $i$를 $b_i$로 보내는 함수는 원소가 $k + 1$개인 집합 $\{1, \dots, k + 1\}$ 위에서 단사이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 상은 원소가 $k + 1$개인데, 이 상은 $B$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 원소가 많아야 $k$개이다. 모순이므로 $B$는 무한집합이다.

**(3)** DN의 (2)에 의해 $A = \operatorname{dmn}(a)$인 수 $a$가 있다. $P$의 생산 함수 $p$로 (2)를 쓰고 $A' = A \cup \{b_n : n \ge 0\}$으로 두면, 계산 가능 열거 집합의 (2)에 의해 $A'$은 계산 가능 열거 집합이고 $A \subseteq A' \subseteq P$이며 $A' - A = \{b_n : n \ge 0\}$은 무한집합이다. 마지막 문장은 $A = \emptyset$일 때의 $A'$이다.
:::

## 예시와 반례

:::example[정지 집합의 여집합에서 나오는 수들]
$P = \mathbb{Z}_{\ge 0} - \mathrm{K}$($\mathrm{K}$는 [[halting-problem|정지 문제]]의 것)이고 $p(e) = e$라 합시다. $0$은 표기가 아니어서 $\operatorname{dmn}(0) = \emptyset$이므로 $a = 0$에서 시작할 수 있습니다. 그러면 $b_n = e_n$이고
$$
\begin{gathered}
b_0 = 0, \quad b_1 = u(0), \\
b_2 = u(u(0)), \ \dots
\end{gathered}
$$
입니다. $\operatorname{dmn}(u(0)) = \{0\}$, $\operatorname{dmn}(u(u(0))) = \{0, u(0)\}$이고, 이 수들은 서로 다르며 모두 $\mathrm{K}$ 밖에 있습니다. $\mathrm{K}$에 들지 않는 수를 끝없이 내는 재귀 함수가 있다는 뜻입니다. $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 계산 가능 열거 집합이 아니므로 이 가운데 빠지는 원소는 늘 있습니다.
:::

:::counterexample[계산 가능 열거 집합도 아니고 생산적이지도 않은 집합]
[[least-notations-have-no-infinite-ce-subset|부분 재귀 함수의 가장 작은 번호 전체]]의 집합 $M$은 그 (1)–(3)에 의해 무한집합이고 계산 가능 열거 집합이 아니지만, 무한 계산 가능 열거 집합을 부분집합으로 갖지 않습니다. 따라서 (3)에 의해 $M$은 생산적이지 않습니다. 계산 가능 열거 집합이 아니라는 것만으로는 빠진 원소를 짚어 주는 함수가 생기지 않습니다.
:::

:::counterexample[무한 계산 가능 열거 집합을 품지만 생산적이지 않은 집합]
같은 $M$으로 $P = \{2x : x \in M\} \cup \{2x + 1 : x \in \mathbb{Z}_{\ge 0}\}$이라 합시다. $P$는 홀수 전체를 품습니다. $P$가 생산적이라면 (3)을 홀수 전체의 집합 $A$에 써서, $A \subseteq A' \subseteq P$이고 $A' - A$가 무한집합인 계산 가능 열거 집합 $A'$을 얻습니다. $A' - A$의 원소는 $x \in M$인 $2x$ 꼴이므로 $\{x : 2x \in A'\}$은 $M$의 무한 부분집합이고, [[many-one-reduction|다대일 환원]]의 (4)에 의해 계산 가능 열거 집합입니다. 그런 부분집합은 없으므로 $P$는 생산적이지 않습니다. (3)의 마지막 문장은 필요조건일 뿐이고, 앞 문장까지 써야 이 집합이 걸러집니다.
:::

## 확인 질문

:::check[(3)의 A′ 이 P 전체가 될 수 있는가?]
될 수 없습니다. $A'$은 계산 가능 열거 집합이고, [[productive-set|생산적 집합]]의 (1)에 의해 $P$는 계산 가능 열거 집합이 아닙니다. 그래서 $A'$에 다시 (3)을 쓸 수 있고, 이 일은 몇 번이든 되풀이할 수 있습니다.
:::

:::check[p 가 생산 함수가 아니고 부분 재귀 함수일 뿐이면 (2)의 되풀이는 어떻게 되는가?]
(1)의 $u$는 그대로 있고 $e_n$도 정의되지만, $b_n$이 정의되지 않거나 새 원소가 아닐 수 있습니다. $p$가 어디서도 정의되지 않으면 모든 $n$에서 $\operatorname{dmn}(e_n) = \operatorname{dmn}(a)$이고, $p$의 값이 늘 $5$이면 $n \ge 1$에서 $\operatorname{dmn}(e_n) = \operatorname{dmn}(a) \cup \{5\}$입니다. 생산 함수라는 가정은 $b_n$이 정의되고 $\operatorname{dmn}(e_n)$에 들지 않는다는 데에 쓰입니다.
:::
