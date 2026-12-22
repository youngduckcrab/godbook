---
title: 단순 집합
title_en: Simple Set
aliases: [포스트의 단순 집합, simple set, Post simple set]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 여집합이 무한집합이지만 그 안에 무한 계산 가능 열거 집합이 하나도 없는 계산 가능 열거 집합을 단순 집합이라 한다. 수 e 마다 e 가 정하는 계산 가능 열거 집합에서 2e 보다 큰 원소를 하나씩 찾아 모으면 단순 집합이 된다. 단순 집합은 결정가능 집합이 아니고, 유한 개의 수를 더하거나 빼도 단순하다.
requires: [computably-enumerable-set, decidable-set-and-relation, finite-set, domain-of-a-numbered-partial-function, kleene-t-predicate, pairing-on-nonnegative-integers, unbounded-minimization, partial-recursive-function, ce-sets-equivalent-definitions, adding-or-removing-an-element, subset-of-finite-set, many-one-reduction, basic-primitive-recursive-functions, primitive-recursive-relation, image-of-finite-set]
sources:
  - ref: sep-recursive-functions
    loc: "3.5.1절 The many-one degrees, Proposition 3.6 과 그 다음 문단"
    checked: original
    note: "출처는 계산 가능 열거 집합이고 여집합이 무한이지만 무한 계산 가능 열거 부분집합을 품지 않는 집합을 단순 집합(simple sets)이라 하고, 포스트가 1944년에 그런 집합이 있다는 것을 보였다고 적는다. 단순 집합이 결정가능하지 않다는 것은 'It is easy to see' 라고만 적는다. 구성은 적지 않는다."
  - ref: coq-synthetic-computability
    loc: "theories/ReducibilityDegrees/simple.v:79–94; simple_construction.v:198–199, 305–323, 334–335, 379–399, 404–453, 559–584"
    checked: original
    note: "simple.v 79–80행이 정의이고 이 항목의 정의와 같은 꼴이다. simple_non_enumerable(82–87행)과 simple_undecidable(89–94행)은 (1)의 마지막 문장에 해당한다. 구성은 simple_construction.v 에 있다. 번호 c 의 열거 가능한 술어에 드는 x 가운데 x > 2c 인 것을 찾는 psi 의 값 전체를 S 로 두고(198–199, 305–323, 334–335행), 무한 부분 술어와 만난다는 것(379–399행), 2n 이하인 S 의 원소가 많아야 n 개라는 것(404–453행)에서 여집합이 유한이 아니라는 것(559–571행)을 얻고, 이것들을 모아 S 가 단순하다고 맺는다(575–584행). (3)–(5)는 이 구성을 클리니의 T 관계와 최소화로 쓴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 유한집합과 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이며, $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고, $\mu z\, [\dots]$는 [[unbounded-minimization|최소화]]의 것이다. 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, 부분함수의 값 전체는 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 것이다. 수는 $\mathbb{Z}_{\ge 0}$의 원소이다.

**단순 집합.** $S \subseteq \mathbb{Z}_{\ge 0}$이 다음 셋을 만족할 때 $S$를 **단순 집합**(simple set)이라 하고, $S$가 단순하다고 한다.
- $S$는 계산 가능 열거 집합이다.
- $\mathbb{Z}_{\ge 0} - S$는 무한집합이다.
- $B \subseteq \mathbb{Z}_{\ge 0} - S$인 무한 계산 가능 열거 집합 $B$는 없다.

다음이 성립한다.

1. (단순 집합의 성질) $S$가 단순하면, 모든 무한 계산 가능 열거 집합 $B$에서 $S \cap B$는 무한집합이다. 특히 $S$는 무한집합이다. 또 $S$는 결정가능 집합이 아니고 $\mathbb{Z}_{\ge 0} - S$는 계산 가능 열거 집합이 아니다.
2. (유한 개의 수를 더하거나 빼기) $S$가 단순하고 $F \subseteq \mathbb{Z}_{\ge 0}$이 유한집합이면 $S \cup F$와 $S - F$도 단순하다.
3. (번호마다 원소 하나 찾기) $\langle e \rangle$에서 값이
   $$
   \begin{aligned}
   &\psi(e) = \operatorname{left}\bigl(\mu z\, [ \\
   &\quad \mathrm{T}_1(e, \operatorname{left}(z), \operatorname{right}(z)) \\
   &\quad \text{이고 } 2e < \operatorname{left}(z)]\bigr)
   \end{aligned}
   $$
   인 $1$자리 부분함수 $\psi$(최소화가 정의되는 $e$에서 정의된다)는 부분 재귀 함수이다. $\psi$가 $\langle e \rangle$에서 정의되는 것은 정확히 $2e < x$인 $x \in \operatorname{dmn}(e)$가 있을 때이고, 그때 $\psi(e) \in \operatorname{dmn}(e)$이고 $2e < \psi(e)$이다.
4. (개수) $\psi$의 값 전체를 $S_\psi$로 쓰자. 모든 $n \ge 0$에서 $S_\psi \cap \{0, 1, \dots, 2n\}$은 원소를 많아야 $n$개 갖고, $\{0, 1, \dots, 2n\} - S_\psi$는 원소를 적어도 $n + 1$개 갖는다.
5. (단순 집합이 있다) $S_\psi$는 단순하다.
:::

:::english
Computably enumerable sets are as in "computably enumerable set", decidable sets are as in "recursive relations and decidable sets", and finite and infinite sets are as in "finite sets and the number of elements". $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function", $\mathrm{T}_1$ is as in "Kleene's T predicate", $\operatorname{left}$, $\operatorname{right}$ are as in "pairing on nonnegative integers", and $\mu z\, [\dots]$ is as in "minimization". Partial recursive functions are as in "partial recursive functions and recursive functions", and the set of all values of a partial function is as in "equivalent definitions of computably enumerable sets". Numbers are elements of $\mathbb{Z}_{\ge 0}$.

**Simple sets.** When $S \subseteq \mathbb{Z}_{\ge 0}$ satisfies the following three conditions, we call $S$ a **simple set**, and say that $S$ is simple.
- $S$ is computably enumerable.
- $\mathbb{Z}_{\ge 0} - S$ is infinite.
- There is no infinite computably enumerable set $B$ with $B \subseteq \mathbb{Z}_{\ge 0} - S$.

The following hold.

1. (Properties of simple sets) If $S$ is simple, then $S \cap B$ is infinite for every infinite computably enumerable set $B$. In particular, $S$ is infinite. Moreover, $S$ is not decidable and $\mathbb{Z}_{\ge 0} - S$ is not computably enumerable.
2. (Adding or removing finitely many numbers) If $S$ is simple and $F \subseteq \mathbb{Z}_{\ge 0}$ is finite, then $S \cup F$ and $S - F$ are simple.
3. (Finding one element for each number) The $1$-place partial function $\psi$ whose value at $\langle e \rangle$ is
   $$
   \begin{aligned}
   &\psi(e) = \operatorname{left}\bigl(\mu z\, [ \\
   &\quad \mathrm{T}_1(e, \operatorname{left}(z), \operatorname{right}(z)) \\
   &\quad \text{and } 2e < \operatorname{left}(z)]\bigr)
   \end{aligned}
   $$
   (defined at those $e$ for which the minimization is defined) is partial recursive. $\psi$ is defined at $\langle e \rangle$ exactly when there is $x \in \operatorname{dmn}(e)$ with $2e < x$, and then $\psi(e) \in \operatorname{dmn}(e)$ and $2e < \psi(e)$.
4. (Counting) Write $S_\psi$ for the set of all values of $\psi$. For every $n \ge 0$, $S_\psi \cap \{0, 1, \dots, 2n\}$ has at most $n$ elements, and $\{0, 1, \dots, 2n\} - S_\psi$ has at least $n + 1$ elements.
5. (Simple sets exist) $S_\psi$ is simple.
:::

## 직관

단순 집합은 계산 가능 열거 집합으로 된 그물입니다. 무한 계산 가능 열거 집합은 어느 것이든 이 그물에 걸립니다. 그런데 그물 밖에도 수는 무한히 많습니다. 그물 밖의 수들은 무한히 많으면서도 계산으로는 유한 개밖에 모을 수 없는 수들입니다.

그물을 짜는 방법은 단순합니다. 계산 가능 열거 집합은 $\operatorname{dmn}(0), \operatorname{dmn}(1), \dots$로 번호가 붙어 있습니다. 번호 $e$마다 $\operatorname{dmn}(e)$에서 원소를 하나씩 뽑아 $S$에 넣으면, $S$는 무한집합인 $\operatorname{dmn}(e)$를 모두 만납니다. 문제는 이렇게 하다가 $S$가 너무 커지는 것입니다. 그래서 번호 $e$에서는 $2e$보다 큰 원소만 뽑습니다. 그러면 $2n$ 이하의 수를 뽑을 수 있는 번호는 $0, 1, \dots, n - 1$뿐이어서, $2n + 1$개의 수 가운데 많아야 $n$개만 $S$에 들어갑니다. $2e$보다 큰 원소가 없는 $\operatorname{dmn}(e)$에서는 뽑지 못하지만, 그런 집합은 유한집합이라 만나지 않아도 됩니다.

$\operatorname{dmn}(e)$의 어느 원소를 뽑을지는 우리가 정하지 않습니다. 원소 $x$와 그 증인 $s$를 짝 하나로 묶어, 조건에 맞는 가장 작은 짝을 찾습니다. $2e$보다 큰 가장 작은 원소가 아니라, 가장 작은 짝에 들어 있는 원소를 뽑는 것입니다.

## 증명

:::idea
번호 $e$에서는 $\operatorname{dmn}(e)$의 원소를 많아야 하나, 그것도 $2e$보다 큰 것만 뽑는다. $2n$ 이하의 원소는 $n$보다 작은 번호에서만 나온다.
:::

:::hint
$\psi(e) \le 2n$이면 $e$는 얼마나 클 수 있는가?
:::

:::hint
$\{0, \dots, 2n\}$의 수는 $S_\psi$에 드는 것과 들지 않는 것뿐이다. 앞의 것이 많아야 $n$개이면 뒤의 것은 몇 개인가?
:::

:::proof
먼저 다음을 보인다. (가) $B \subseteq \mathbb{Z}_{\ge 0}$이 무한집합이면 모든 수 $N$에서 $b > N$인 $b \in B$가 있다. 그런 $b$가 없으면 $B \subseteq \{0\} \cup \{1, \dots, N\}$이고, 오른쪽은 유한집합과 원소의 개수의 (F2)와 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $B$가 유한집합이 되기 때문이다. (나) $B$가 무한집합이고 $F$가 유한집합이면 $B - F$는 무한집합이다. $B - F$가 유한집합이면 $F$의 원소를 하나씩 더해, 원소 하나를 더하거나 빼기의 (a)를 되풀이하여 $(B - F) \cup F$가 유한집합이고, 그 부분집합 $B$도 유한집합이 되기 때문이다.

또 $F \subseteq \mathbb{Z}_{\ge 0}$이 유한집합이면 $F$와 $\mathbb{Z}_{\ge 0} - F$는 [[many-one-reduction|다대일 환원]]의 (5)에 의해 결정가능 집합이다. 따라서 $B$가 계산 가능 열거 집합이면 계산 가능 열거 집합의 (1), (2)에 의해 $B \cup F$와 $B - F$도 계산 가능 열거 집합이다.

**(1)** $S$가 단순하고 $B$가 무한 계산 가능 열거 집합이라 하자. $G = S \cap B$가 유한집합이면 $B - G$는 계산 가능 열거 집합이고 (나)에 의해 무한집합이며 $\mathbb{Z}_{\ge 0} - S$에 든다. 이것은 $S$가 단순하다는 것과 어긋난다. $B = \mathbb{Z}_{\ge 0}$으로 두면 $S$가 무한집합이다. $\mathbb{Z}_{\ge 0} - S$는 무한집합이므로, 계산 가능 열거 집합이라면 그 자신이 정의의 셋째 조건을 어긴다. $S$가 결정가능 집합이면 재귀 관계와 결정가능 집합의 (7)과 계산 가능 열거 집합의 (1)에 의해 $\mathbb{Z}_{\ge 0} - S$가 계산 가능 열거 집합이 되므로, $S$는 결정가능 집합이 아니다.

**(2)** $S \cup F$는 계산 가능 열거 집합이고, 여집합 $(\mathbb{Z}_{\ge 0} - S) - F$는 (나)에 의해 무한집합이다. 이 여집합의 부분집합은 $\mathbb{Z}_{\ge 0} - S$의 부분집합이므로 무한 계산 가능 열거 집합이 아니다. $S - F$도 계산 가능 열거 집합이고, 여집합 $(\mathbb{Z}_{\ge 0} - S) \cup F$는 무한집합 $\mathbb{Z}_{\ge 0} - S$를 품으므로 유한집합의 부분집합의 1에 의해 무한집합이다. $B$가 이 여집합에 드는 무한 계산 가능 열거 집합이면 $S \cap B \subseteq F$는 유한집합이어서 (1)과 어긋난다.

**(3)** 최소화 안의 조건을 만족하는 $\langle e, z \rangle$ 전체는, 클리니의 T 관계의 (1), 0 이상인 정수의 짝짓기의 (4), [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2)와 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)에 의해 원시 재귀인 $2$자리 관계이다. 부분 재귀 함수와 재귀 함수의 (6)에 의해 그 최소화는 부분 재귀 함수이고, 같은 항목의 (4), (1)에 의해 $\operatorname{left}$와의 합성 $\psi$도 부분 재귀 함수이다.

최소화의 (3)에 의해 $\psi$가 $\langle e \rangle$에서 정의되는 것은 정확히 조건을 만족하는 $z$가 있을 때이다. 그런 $z$가 있으면 $x = \operatorname{left}(z)$에서 $\mathrm{T}_1(e, x, \operatorname{right}(z))$이므로 수가 정하는 부분함수의 정의역의 (1)에 의해 $x \in \operatorname{dmn}(e)$이고 $2e < x$이다. 거꾸로 $x \in \operatorname{dmn}(e)$이고 $2e < x$이면 $\mathrm{T}_1(e, x, s)$인 $s$가 있고, 짝짓기의 (2)에 의해 $x$와 $s$의 짝 $z = \operatorname{pair}(x, s)$가 조건을 만족한다. $\psi(e)$는 조건을 만족하는 가장 작은 $z$의 $\operatorname{left}(z)$이므로 $\psi(e) \in \operatorname{dmn}(e)$이고 $2e < \psi(e)$이다.

**(4)** $x \in S_\psi$이고 $x \le 2n$이면 $x = \psi(e)$인 $e$가 있고, (3)에 의해 $2e < \psi(e) \le 2n$이므로 $e < n$이다. 함수 $g : \{1, \dots, n\} \to \mathbb{Z}_{\ge 0}$을, $\psi$가 $\langle i - 1 \rangle$에서 정의되면 $g(i) = \psi(i - 1)$이고 아니면 $g(i) = 0$인 것으로 두자. 그러면 $S_\psi \cap \{0, \dots, 2n\}$은 $g$의 치역의 부분집합이고, [[image-of-finite-set|유한집합의 상]]의 1과 유한집합의 부분집합의 1에 의해 원소를 많아야 $n$개 갖는다.

$C = \{0, \dots, 2n\} - S_\psi$는 $\{0, \dots, 2n\}$의 부분집합이므로 유한집합이다. $C$가 원소를 $m$개 갖는다고 하고 전단사 $h : \{1, \dots, m\} \to C$를 잡자. $1 \le i \le m$이면 $g'(i) = h(i)$, $m < i \le m + n$이면 $g'(i) = g(i - m)$인 함수 $g' : \{1, \dots, m + n\} \to \mathbb{Z}_{\ge 0}$의 치역은 $C$와 $S_\psi \cap \{0, \dots, 2n\}$을 품으므로 $\{0, \dots, 2n\}$을 품는다. $i$를 $i - 1$로 보내는 전단사 $\{1, \dots, 2n + 1\} \to \{0, \dots, 2n\}$이 있으므로 $\{0, \dots, 2n\}$은 원소를 $2n + 1$개 갖는다. 다시 유한집합의 상의 1과 유한집합의 부분집합의 1에 의해 $2n + 1 \le m + n$이고, 따라서 $n + 1 \le m$이다.

**(5)** $\psi$가 부분 재귀 함수이므로 계산 가능 열거 집합의 동치인 정의의 (1)에 의해 그 값 전체 $S_\psi$는 계산 가능 열거 집합이다. $\mathbb{Z}_{\ge 0} - S_\psi$가 원소를 $n$개 갖는 유한집합이면, (4)에 의해 원소를 적어도 $n + 1$개 갖는 부분집합이 있게 되어 유한집합의 부분집합의 1과 어긋난다. 따라서 $\mathbb{Z}_{\ge 0} - S_\psi$는 무한집합이다. $B$가 무한 계산 가능 열거 집합이면 수가 정하는 부분함수의 정의역의 (2)에 의해 $B = \operatorname{dmn}(e)$인 $e$가 있고, (가)에 의해 $2e < b$인 $b \in B$가 있다. (3)에 의해 $\psi$는 $\langle e \rangle$에서 정의되고 $\psi(e) \in S_\psi \cap B$이다. 그러므로 $B$는 $\mathbb{Z}_{\ge 0} - S_\psi$에 들지 않는다.
:::

## 예시와 반례

:::example[작은 수에서 (4)를 읽기]
$n = 0$이면 $\{0\}$ 가운데 $S_\psi$에 드는 수가 $0$개라는 말입니다. 실제로 $\psi(e) > 2e \ge 0$이므로 $0 \notin S_\psi$입니다. $n = 1$이면 $0, 1, 2$ 가운데 $S_\psi$에 들 수 있는 것은 $\psi(0)$ 하나뿐입니다. 그런데 $0$은 표기가 아니어서 $\operatorname{dmn}(0) = \emptyset$이고 $\psi(0)$은 정의되지 않습니다. 그래서 $0, 1, 2$는 모두 $S_\psi$에 들지 않습니다. (4)는 개수의 위쪽 끝을 말할 뿐이고, 실제로는 이보다 적게 들 수 있습니다.
:::

:::counterexample[2e 보다 크다는 조건을 빼면]
$\psi$의 정의에서 $2e < \operatorname{left}(z)$를 빼고 $\operatorname{dmn}(e)$의 원소를 아무것이나 하나 찾게 하면, 그 값 전체는 여전히 모든 무한 계산 가능 열거 집합과 만납니다. 그러나 수 $x$마다 $\{x\}$는 계산 가능 열거 집합이므로 $\operatorname{dmn}(e) = \{x\}$인 $e$가 있고, 이 $e$에서 찾은 원소는 $x$입니다. 값 전체가 $\mathbb{Z}_{\ge 0}$이 되어 여집합이 공집합입니다. $2e$라는 문턱은 여집합을 무한집합으로 남겨 두는 일을 합니다.
:::

:::counterexample[여집합이 무한집합이라는 조건을 빼면]
$S = \mathbb{Z}_{\ge 0}$은 계산 가능 열거 집합이고, 여집합 $\emptyset$에 드는 무한집합은 없습니다. 정의의 첫째와 셋째 조건은 성립하지만 $S$는 결정가능 집합입니다. (1)의 "결정가능 집합이 아니다"에는 둘째 조건이 쓰입니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전은 포스트(Emil Post)가 1944년에 단순 집합이 있다는 것을 보였다고 적습니다.

## 확인 질문

:::check[두 단순 집합의 교집합은 단순한가?]
그렇습니다. $S$, $T$가 단순하다고 합시다. $S \cap T$는 [[computably-enumerable-set|계산 가능 열거 집합]]의 (2)에 의해 계산 가능 열거 집합이고, 여집합은 무한집합 $\mathbb{Z}_{\ge 0} - S$를 품으므로 무한집합입니다. $B$가 무한 계산 가능 열거 집합이면 (1)에 의해 $S \cap B$는 무한집합이고 계산 가능 열거 집합이므로, $T$와 만납니다. 곧 $S \cap T \cap B \ne \emptyset$이어서 $B$는 $S \cap T$의 여집합에 들지 않습니다.
:::

:::check[문턱 2e 를 e 로 바꾸면 증명은 어디서 멈추는가?]
$\psi(e) > e$만 알면 $\{0, \dots, n\}$에 드는 값은 $e < n$인 번호에서만 나오므로 많아야 $n$개이고, 여집합은 $\{0, \dots, n\}$에서 적어도 $1$개를 갖습니다. $n$을 키워도 이 어림은 $1$에 머물러서, 여집합이 무한집합이라는 결론이 나오지 않습니다. 나머지 부분, 곧 무한 계산 가능 열거 집합과 만난다는 것은 그대로 통합니다. 문턱을 $3e$로 바꾸면 $\{0, \dots, 3n\}$에서 많아야 $n$개가 되어 증명이 다시 통합니다.
:::
