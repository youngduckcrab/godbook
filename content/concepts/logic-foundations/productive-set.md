---
title: 생산적 집합
title_en: Productive Set
aliases: [생산 함수, productive set, productive function]
kind: definition
field: logic-foundations
msc: ["03D25"]
level: undergrad
summary: 집합 P 가 생산적이라는 것은, P 에 든 계산 가능 열거 집합의 수를 넣으면 그 집합에 들지 않는 P 의 원소를 내는 부분 재귀 함수가 있다는 것이다. 생산적 집합은 계산 가능 열거 집합이 아니고, 정지 집합의 여집합은 항등함수를 생산 함수로 갖는 생산적 집합이며, 생산적 집합이 다대일 환원되는 집합은 생산적이다.
requires: [domain-of-a-numbered-partial-function, partial-recursive-function, partial-functions-of-several-variables, computably-enumerable-set, halting-problem, many-one-reduction, finite-set, more-many-one-complete-ce-sets, kleene-t-predicate, primitive-recursive-relation, decidable-set-and-relation, many-one-complete-ce-set]
sources:
  - ref: spreen-partiality
    loc: "5절, 26쪽(정의와 Proposition 5.16, 그 뒤의 문장), 27쪽 Theorem 5.18 (1)"
    checked: original
    note: "출처는 C ⊆ ω 가 A-생산적이라는 것을, 1자리 함수 p 가 있어 W_i^A ⊆ C 이면 p(i) 가 정의되고 p(i) ∈ C∖W_i^A 라는 것으로 정의한다. W^A 는 출처의 번호 매기기가 정하는 것이고, 이 항목은 그 자리에 dmn(e) 를 쓴다. 출처는 이 p 가 전역이 된다는 것을 정의역의 모양에서 바로 얻는다(26쪽). (2)의 생산 함수는 출처 Theorem 5.18 (1)의 증명과 같은 항등함수이다. 다대일 환원을 따라 생산성이 위로 옮겨 간다는 것은 26쪽 끝에 증명 없이 적혀 있다."
  - ref: coq-synthetic-computability
    loc: "theories/ReducibilityDegrees/simple.v:18–33, 57–67"
    checked: original
    note: "출처의 productive 는 전역 함수 f 로 정의한다(18행). (1)의 첫 문장은 productive_nonenumerable(20–26행), (2)는 K0_productive(28–33행), (3)은 productive_red(57–67행)와 같은 내용이고, (3)의 생산 함수 f(p(r(e))) 는 productive_red 의 f (g (k c)) 와 같은 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이며, 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이며, 다대일 환원과 $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이고, 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 수는 $\mathbb{Z}_{\ge 0}$의 원소이고, 아래에서 $P, Q \subseteq \mathbb{Z}_{\ge 0}$이다.

**생산적 집합.** $1$자리 부분 재귀 함수 $p$가 다음을 만족할 때 $p$를 $P$의 **생산 함수**(productive function)라 한다. $\operatorname{dmn}(e) \subseteq P$인 모든 수 $e$에서 $p$는 $\langle e \rangle$에서 정의되고
$$
p(e) \in P - \operatorname{dmn}(e)
$$
이다. 생산 함수가 있는 집합을 **생산적 집합**(productive set)이라 하고, 그 집합이 생산적이라고 한다.

다음이 성립한다.

1. (계산 가능 열거 집합이 아니다) $P$가 생산적이면 $P$는 계산 가능 열거 집합이 아니다. 따라서 $P$와 $\mathbb{Z}_{\ge 0} - P$는 둘 다 무한집합이다.
2. (정지 집합의 여집합) $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 생산적이고, $\langle e \rangle$에서 값이 $e$인 $1$자리 함수가 그 생산 함수이다.
3. (환원으로 옮기기) $p$가 $P$의 생산 함수이고 $f$가 $P$를 $Q$로 다대일로 환원한다고 하자. $r$이 모든 수 $e$에서 $\operatorname{dmn}(r(e)) = \{x : f(x) \in \operatorname{dmn}(e)\}$인 $1$자리 재귀 함수이면, 값이
   $$
   q(e) = f(p(r(e)))
   $$
   인 $1$자리 부분함수 $q$($p$가 $\langle r(e) \rangle$에서 정의되는 $e$에서 정의된다)는 $Q$의 생산 함수이다. $p$가 재귀 함수이면 $q$도 재귀 함수이다. 이런 $r$은 늘 있으므로, $P$가 생산적이고 $P \le_{\mathrm{m}} Q$이면 $Q$도 생산적이다.
4. (정의역으로 정한 예) 다음 세 집합은 생산적이다.
   - (i) $\{e : \operatorname{dmn}(e) = \emptyset\}$
   - (ii) $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$
   - (iii) $\{e : \operatorname{dmn}(e) \ne \mathbb{Z}_{\ge 0}\}$
:::

:::english
$\operatorname{dmn}(e)$ is as in "domain of a numbered partial function", partial recursive functions and recursive functions are as in "partial recursive functions and recursive functions", and "defined" is as in "composition and primitive recursion of partial functions of several variables". Computably enumerable sets are as in "computably enumerable set", the halting set $\mathrm{K}$ is as in "the halting problem", many-one reductions and $\le_{\mathrm{m}}$ are as in "many-one reduction", and infinite sets are as in "finite sets and the number of elements". Numbers are elements of $\mathbb{Z}_{\ge 0}$, and $P, Q \subseteq \mathbb{Z}_{\ge 0}$ below.

**Productive sets.** A $1$-place partial recursive function $p$ is a **productive function** of $P$ when the following holds: for every number $e$ with $\operatorname{dmn}(e) \subseteq P$, $p$ is defined at $\langle e \rangle$ and $p(e) \in P - \operatorname{dmn}(e)$. A set that has a productive function is called a **productive set**, and is said to be productive.

The following hold.

1. (Not computably enumerable) If $P$ is productive, then $P$ is not computably enumerable. Hence $P$ and $\mathbb{Z}_{\ge 0} - P$ are both infinite.
2. (Complement of the halting set) $\mathbb{Z}_{\ge 0} - \mathrm{K}$ is productive, and the $1$-place function whose value at $\langle e \rangle$ is $e$ is a productive function of it.
3. (Transfer along reductions) Let $p$ be a productive function of $P$ and let $f$ many-one reduce $P$ to $Q$. If $r$ is a $1$-place recursive function with $\operatorname{dmn}(r(e)) = \{x : f(x) \in \operatorname{dmn}(e)\}$ for all numbers $e$, then the $1$-place partial function $q$ with value $q(e) = f(p(r(e)))$ (defined at those $e$ for which $p$ is defined at $\langle r(e) \rangle$) is a productive function of $Q$. If $p$ is recursive, so is $q$. Such an $r$ always exists, so if $P$ is productive and $P \le_{\mathrm{m}} Q$, then $Q$ is productive.
4. (Examples given by domains) The following three sets are productive.
   - (i) $\{e : \operatorname{dmn}(e) = \emptyset\}$
   - (ii) $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$
   - (iii) $\{e : \operatorname{dmn}(e) \ne \mathbb{Z}_{\ge 0}\}$
:::

## 직관

어떤 목록이 완전하다고 주장하는 사람에게 "여기 하나 빠졌습니다"라고 말하는 방법은 두 가지입니다. 목록이 완전할 수 없다는 것만 증명할 수도 있고, 목록을 받을 때마다 빠진 것 하나를 실제로 짚어 줄 수도 있습니다. 생산적 집합은 뒤의 일이 되는 집합입니다. $P$의 원소만 담은 계산 가능 열거 집합을 이름표 $e$로 건네면, 생산 함수 $p$가 거기서 빠진 $P$의 원소 $p(e)$를 계산해 줍니다. "계산 가능 열거 집합이 아니다"라는 사실에 증거를 만들어 내는 함수가 붙어 있는 셈입니다.

정지 집합의 여집합에서는 이 일이 놀랄 만큼 쉽습니다. 이름표 $e$를 받으면 $e$ 자신을 돌려주면 됩니다. $\operatorname{dmn}(e)$가 $\mathrm{K}$ 밖의 수로만 되어 있을 때 $e$가 $\operatorname{dmn}(e)$에 든다면 $e$는 $\mathrm{K}$에 들어야 하므로, $e$는 $\operatorname{dmn}(e)$에 들 수 없고 그래서 $\mathrm{K}$ 밖에 있습니다. 대각선 논법이 그대로 생산 함수가 된 것입니다.

$\operatorname{dmn}(e)$가 $P$에 들지 않는 $e$에서는 생산 함수에 아무 요구도 하지 않습니다. 정의되지 않아도 되고, 정의되더라도 그 값에 아무 뜻이 없습니다.

## 증명

:::proof
[[many-one-reduction|다대일 환원]]을 "MR"로, [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]을 "DN"으로 줄여 번호를 인용한다.

**(1)** $p$를 $P$의 생산 함수라 하자. $P$가 계산 가능 열거 집합이면 DN의 (2)에 의해 $P = \operatorname{dmn}(e)$인 $e$가 있다. $\operatorname{dmn}(e) \subseteq P$이므로 $p(e) \in P - \operatorname{dmn}(e) = \emptyset$이 되어 모순이다. $P$나 $\mathbb{Z}_{\ge 0} - P$가 유한집합이면 MR의 (5)에 의해 $P$는 결정가능 집합이고, [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이 되어 방금 보인 것과 어긋난다.

**(2)** 값이 $e$인 함수는 $\operatorname{Proj}^1_1$이고, 기본 함수이므로 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (1)에 의해 부분 재귀 함수이다. $\operatorname{dmn}(e) \subseteq \mathbb{Z}_{\ge 0} - \mathrm{K}$라 하자. $e \in \operatorname{dmn}(e)$이면 DN의 (3)에 의해 $e \in \mathrm{K}$인데, $e$는 $\operatorname{dmn}(e)$의 원소이므로 $\mathrm{K}$에 들지 않아야 하여 모순이다. 따라서 $e \notin \operatorname{dmn}(e)$이고, 다시 DN의 (3)에 의해 $e \notin \mathrm{K}$이다. 곧 $e \in (\mathbb{Z}_{\ge 0} - \mathrm{K}) - \operatorname{dmn}(e)$이다.

**(3)** $q$는 $f$, $p$, $r$의 합성이므로 부분 재귀 함수와 재귀 함수의 (1)에 의해 부분 재귀 함수이고, $p$가 재귀 함수이면 그 (5)에 의해 재귀 함수이다. $\operatorname{dmn}(e) \subseteq Q$라 하자. $x \in \operatorname{dmn}(r(e))$이면 $f(x) \in \operatorname{dmn}(e) \subseteq Q$이고, $f$가 $P$를 $Q$로 환원하므로 $x \in P$이다. 따라서 $\operatorname{dmn}(r(e)) \subseteq P$이고, $p$는 $\langle r(e) \rangle$에서 정의되며 $y = p(r(e))$는 $P - \operatorname{dmn}(r(e))$의 원소이다. $y \in P$이므로 $q(e) = f(y) \in Q$이다. $y \notin \operatorname{dmn}(r(e))$이므로 $f(y) \notin \operatorname{dmn}(e)$이다. 곧 $q(e) \in Q - \operatorname{dmn}(e)$이다. $r$이 있다는 것은 DN의 (5)의 (iv)이다.

**(4)** (2)와 (3)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 세 집합으로 각각 다대일 환원된다는 것을 보이면 된다.

(i) [[more-many-one-complete-ce-sets|다대일로 완전한 계산 가능 열거 집합의 예]]의 (3)이다.

(ii) $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 그 (1)에 의해 원시 재귀 관계이다. $\mathrm{T}_1(a, a, x)$가 아닌 $\langle a, x, y \rangle$ 전체의 $3$자리 관계 $R$은 [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다. DN의 (4)를 $m = 1$로 쓰면 $1$자리 원시 재귀 함수 $\sigma$가 있어 모든 $a$에서
$$
\begin{aligned}
&\operatorname{dmn}(\sigma(a)) \\
&\quad = \{x : \mathrm{T}_1(a, a, x) \text{가 아니다}\}
\end{aligned}
$$
이다. 이것이 $\mathbb{Z}_{\ge 0}$인 것은 정확히 $\mathrm{T}_1(a, a, s)$인 $s$가 없을 때이고, DN의 (1)과 (3)에 의해 정확히 $a \notin \mathrm{K}$일 때이다. $\sigma$는 부분 재귀 함수와 재귀 함수의 (4)에 의해 재귀 함수이다.

(iii) [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 (1)을 $B = \mathrm{K}$로 쓰면, $x \in \mathrm{K}$이면 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$이고 아니면 $\operatorname{dmn}(\sigma(x)) = \emptyset$인 원시 재귀 함수 $\sigma$가 있다. $\emptyset \ne \mathbb{Z}_{\ge 0}$이므로 $x \notin \mathrm{K}$인 것은 정확히 $\operatorname{dmn}(\sigma(x)) \ne \mathbb{Z}_{\ge 0}$일 때이다.
:::

## 예시와 반례

:::example[정지 집합의 여집합에서 두 번 짚어 보기]
$P = \mathbb{Z}_{\ge 0} - \mathrm{K}$이고 생산 함수는 (2)의 것, 곧 $p(e) = e$라 합시다. $0$은 표기가 아니므로 $\operatorname{dmn}(0) = \emptyset \subseteq P$이고, $p$는 $P$의 원소 $0$을 냅니다. 이제 $0$을 아는 원소로 적어 둔 집합 $\{0\}$을 건네 봅시다. $\operatorname{dmn}(e_1) = \{0\}$인 $1$자리 표기 $e_1$을 잡으면 $p(e_1) = e_1$이고, 이것은 $\{0\}$에 들지 않는 $P$의 원소입니다. 실제로 $e_1$은 표기여서 $0$이 아니고, $e_1 \notin \operatorname{dmn}(e_1)$이므로 $\mathrm{K}$에 들지 않습니다.
:::

:::example[자신도 여집합도 생산적인 집합]
(4)의 (ii)와 (iii)은 서로 여집합입니다. $\llbracket e \rrbracket_1$이 전역인 수 전체는 그 자신도 여집합도 생산적이고, (1)에 의해 어느 쪽도 계산 가능 열거 집합이 아닙니다. 정지 집합은 이와 달리 한쪽만 생산적입니다. $\mathrm{K}$는 계산 가능 열거 집합이므로 (1)에 의해 생산적이지 않습니다.
:::

:::counterexample[P 에 들지 않는 집합을 건넬 때]
(2)의 생산 함수에 $\operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}$인 $e$를 넣어 봅시다. 값은 $e$인데 $e \in \operatorname{dmn}(e)$이므로 $e \in \mathrm{K}$입니다. 나온 수는 $P = \mathbb{Z}_{\ge 0} - \mathrm{K}$의 원소가 아니고 $\operatorname{dmn}(e)$ 밖의 수도 아닙니다. 정의는 $\operatorname{dmn}(e) \subseteq P$인 $e$에서만 값을 보장합니다.
:::

## 확인 질문

:::check[생산 함수는 모든 수에서 정의되어야 하는가?]
아닙니다. $\operatorname{dmn}(e_0) = \mathbb{Z}_{\ge 0}$인 $e_0$을 하나 잡고, $e_0$에서는 정의되지 않고 다른 $e$에서는 값이 $e$인 $1$자리 부분함수를 $p'$이라 합시다. $p'(e)$는 "$y = e$이고 $e \ne e_0$"인 $y$의 최소화이므로 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6)에 의해 부분 재귀 함수입니다. $\mathrm{K} \ne \emptyset$이어서 $\operatorname{dmn}(e_0)$은 $\mathbb{Z}_{\ge 0} - \mathrm{K}$에 들지 않으므로, $p'$도 $\mathbb{Z}_{\ge 0} - \mathrm{K}$의 생산 함수입니다.
:::

:::check[생산적 집합에서 원소 하나를 빼면 생산적인가?]
그렇습니다. $p$가 $P$의 생산 함수이고 $a \in P$라 합시다. [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 (5)의 (iii)에는 $\operatorname{dmn}(w(e, a)) = \operatorname{dmn}(e) \cup \{a\}$인 원시 재귀 함수 $w$가 있습니다. $\operatorname{dmn}(e) \subseteq P - \{a\}$이면 $\operatorname{dmn}(w(e, a)) \subseteq P$이므로, $p(w(e, a))$는 $P$의 원소이고 $a$도 $\operatorname{dmn}(e)$의 원소도 아닙니다. 값이 $p(w(e, a))$인 $1$자리 부분함수가 $P - \{a\}$의 생산 함수입니다.
:::
