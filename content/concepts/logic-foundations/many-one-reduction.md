---
title: 다대일 환원
title_en: Many-One Reduction
aliases: [다대일 환원 가능, 환원, many-one reducibility, m-reduction, mapping reduction, reducibility]
kind: definition
field: logic-foundations
msc: ["03D30"]
level: undergrad
summary: 재귀 함수 f 가 있어 x 가 A 에 드는 것이 정확히 f(x) 가 B 에 드는 것과 같을 때 A 가 B 로 다대일 환원된다고 한다. 환원은 반사적이고 추이적이며, B 가 결정가능 집합이거나 계산 가능 열거 집합이면 A 도 그렇다. 그래서 A 가 그렇지 않다는 것을 알면 B 도 그렇지 않다. 공집합과 전체로는 자기 자신만 환원되고, 정지 집합과 그 여집합은 서로 환원되지 않는다.
requires: [partial-recursive-function, primitive-recursive-relation, decidable-set-and-relation, computably-enumerable-set, halting-problem, finite-set, partial-functions-of-several-variables, primitive-recursive-function, mathematical-induction, basic-primitive-recursive-functions, adding-or-removing-an-element, complement-of-halting-set-not-ce, division-and-primes-are-primitive-recursive, kleene-normal-form-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Reducibility 절, content/computability/computability-theory/reducibility.tex:50–61; Properties of Reducibility 절, content/computability/computability-theory/prop-reduce.tex:19–89"
    checked: original
    note: "출처의 정의는 계산 가능 함수 f 가 있어 모든 자연수 x 에서 x ∈ A iff f(x) ∈ B 라는 것이고 A ≤_m B 로 쓴다. (1)의 추이는 Proposition prop:trans-red(prop-reduce.tex 19–27행)이고 두 환원의 합성으로 보이는 것은 연습문제이며(29–33행), (3)과 (4)는 Proposition prop:reduce(35–61행)이고, (2)는 연습문제이다(63–66행). 출처는 (3)을 특성함수의 합성으로 증명하는 것을 연습문제로 둔다(68–71행). (6)은 출처가 정지 관계의 집합 K₀ 의 여집합이 K₀ 으로 환원되지 않는다고 적은 것(76–78행)과 같은 까닭에서 나온다. 직관에서 질문을 한 번만 하고 받은 답을 뒤집지 않는다고 한 것은 출처가 튜링 환원과 견주며 적은 두 제약(83–86행)과 같다."
  - ref: sep-recursive-functions
    loc: "3.5.1절 The many-one degrees, Definition 3.3, Proposition 3.5, Definition 3.5 뒤의 설명, Proposition 3.6"
    checked: original
    note: "출처도 같은 정의를 쓰고, Proposition 3.5 가 (3)과 (4)이다. 추이를 설명하면서 두 환원의 합성을 f(g(x)) 로 적는데, f 가 A 를 B 로, g 가 B 를 C 로 환원하면 (1)처럼 g(f(x)) 이다. 출처는 공집합과 자연수 전체가 저마다 혼자 하나의 차수를 이룬다고 적는데, (5)의 둘째 문장이 그 까닭이 되는 사실이다(Proposition 3.6 의 ii). (5)의 마지막 문장은 결정가능 집합의 차수가 둘을 빼면 하나뿐이고 가장 낮다는 iii 에 해당한다. K 와 그 여집합의 차수가 다르다는 것도 적는다. K 를 정지 문제의 집합 HP 로 환원해 HP 가 계산 가능하지 않다는 것을 얻는 설명은 확인 질문 'B 가 결정가능 집합이 아니라는 것을 보이려면 K 를 B 로 옮겨야 하는가, B 를 K 로 옮겨야 하는가?'의 답과 같은 쓰임이다."
  - ref: mathlib4-reducibility
    loc: "Reduce.lean:36–59, 116–121"
    checked: original
    note: "ManyOneReducible 의 정의와 반사, 추이, 결정가능 집합을 옮기는 정리 computable_of_manyOneReducible 이 있다. 출처는 형 α, β 위의 술어로 정의하고, 이 항목은 수의 집합으로 정의한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, $k$자리 관계와 $R(\vec{x})$는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이며, 재귀 관계와 결정가능 집합, 특성함수 $\chi_A$는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이며, 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. $W_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 수는 $\mathbb{Z}_{\ge 0}$의 원소이고, 아래에서 $A, B, C \subseteq \mathbb{Z}_{\ge 0}$이다.

**다대일 환원.** $1$자리 재귀 함수 $f$가 모든 수 $x$에서 "$x \in A$인 것은 정확히 $f(x) \in B$일 때이다"를 만족할 때, $f$가 $A$를 $B$로 **다대일로 환원한다**(many-one reduces)고 한다. 그런 $f$가 있을 때 $A$가 $B$로 **다대일 환원된다**고 하고
$$
A \le_{\mathrm{m}} B
$$
로 쓴다. $k \ge 0$이고 $R$이 $k$자리 관계일 때, $k$자리 재귀 함수 $f$가 모든 $\vec{x} \in W_k$에서 "$R(\vec{x})$인 것은 정확히 $f(\vec{x}) \in B$일 때이다"를 만족하면 $f$가 $R$을 $B$로 다대일로 환원한다고 한다.

다음이 성립한다.

1. (반사와 추이) $A \le_{\mathrm{m}} A$이다. $A \le_{\mathrm{m}} B$이고 $B \le_{\mathrm{m}} C$이면 $A \le_{\mathrm{m}} C$이다. 더 자세히, $k$자리 관계 $R$을 $B$로 환원하는 함수가 $f$이고 $B$를 $C$로 환원하는 함수가 $g$이면, $\vec{x}$에서 값이 $g(f(\vec{x}))$인 함수가 $R$을 $C$로 다대일로 환원한다.
2. (여집합) $f$가 $A$를 $B$로 환원하면 같은 $f$가 $\mathbb{Z}_{\ge 0} - A$를 $\mathbb{Z}_{\ge 0} - B$로 환원한다. 그래서 $A \le_{\mathrm{m}} B$인 것은 정확히 $\mathbb{Z}_{\ge 0} - A \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - B$일 때이다.
3. (결정가능) $A \le_{\mathrm{m}} B$이고 $B$가 결정가능 집합이면 $A$도 결정가능 집합이다. $k$자리 관계 $R$이 결정가능 집합 $B$로 다대일로 환원되면 $R$은 재귀 관계이다.
4. (계산 가능 열거) $A \le_{\mathrm{m}} B$이고 $B$가 계산 가능 열거 집합이면 $A$도 계산 가능 열거 집합이다.
5. (유한집합, 공집합, 전체) $A$가 유한집합이면 $A$와 $\mathbb{Z}_{\ge 0} - A$는 결정가능 집합이다. $A \le_{\mathrm{m}} \emptyset$인 것은 정확히 $A = \emptyset$일 때이고, $A \le_{\mathrm{m}} \mathbb{Z}_{\ge 0}$인 것은 정확히 $A = \mathbb{Z}_{\ge 0}$일 때이다. $A$가 결정가능 집합이고 $B \ne \emptyset$, $B \ne \mathbb{Z}_{\ge 0}$이면 $A \le_{\mathrm{m}} B$이다.
6. (정지 집합과 그 여집합) $\mathrm{K} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - \mathrm{K}$도 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathrm{K}$도 성립하지 않는다.
:::

:::english
Recursive functions are as in "partial recursive functions and recursive functions", $k$-place relations and $R(\vec{x})$ as in "primitive recursive relation", and recursive relations, decidable sets and the characteristic function $\chi_A$ as in "recursive relations and decidable sets". Computably enumerable sets are as in "computably enumerable set", the halting set $\mathrm{K}$ as in "the halting problem", and finite sets as in "finite sets and the number of elements". $W_k$ is as in "composition and primitive recursion of partial functions of several variables". A number is an element of $\mathbb{Z}_{\ge 0}$, and below $A, B, C \subseteq \mathbb{Z}_{\ge 0}$.

**Many-one reduction.** When a $1$-place recursive function $f$ satisfies "$x \in A$ exactly when $f(x) \in B$" for all numbers $x$, we say that $f$ **many-one reduces** $A$ to $B$. When there is such an $f$, we say that $A$ is **many-one reducible** to $B$ and write $A \le_{\mathrm{m}} B$. For $k \ge 0$ and a $k$-place relation $R$, if a $k$-place recursive function $f$ satisfies "$R(\vec{x})$ exactly when $f(\vec{x}) \in B$" for all $\vec{x} \in W_k$, we say that $f$ many-one reduces $R$ to $B$.

The following hold.

1. (Reflexivity and transitivity) $A \le_{\mathrm{m}} A$. If $A \le_{\mathrm{m}} B$ and $B \le_{\mathrm{m}} C$, then $A \le_{\mathrm{m}} C$. In more detail, if $f$ reduces a $k$-place relation $R$ to $B$ and $g$ reduces $B$ to $C$, then the function with value $g(f(\vec{x}))$ at $\vec{x}$ many-one reduces $R$ to $C$.
2. (Complements) If $f$ reduces $A$ to $B$, then the same $f$ reduces $\mathbb{Z}_{\ge 0} - A$ to $\mathbb{Z}_{\ge 0} - B$. Hence $A \le_{\mathrm{m}} B$ exactly when $\mathbb{Z}_{\ge 0} - A \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - B$.
3. (Decidability) If $A \le_{\mathrm{m}} B$ and $B$ is decidable, then $A$ is decidable. If a $k$-place relation $R$ is many-one reduced to a decidable set $B$, then $R$ is a recursive relation.
4. (Computable enumerability) If $A \le_{\mathrm{m}} B$ and $B$ is computably enumerable, then $A$ is computably enumerable.
5. (Finite sets, the empty set, the whole set) If $A$ is finite, then $A$ and $\mathbb{Z}_{\ge 0} - A$ are decidable. $A \le_{\mathrm{m}} \emptyset$ exactly when $A = \emptyset$, and $A \le_{\mathrm{m}} \mathbb{Z}_{\ge 0}$ exactly when $A = \mathbb{Z}_{\ge 0}$. If $A$ is decidable and $B \ne \emptyset$, $B \ne \mathbb{Z}_{\ge 0}$, then $A \le_{\mathrm{m}} B$.
6. (The halting set and its complement) Neither $\mathrm{K} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - \mathrm{K}$ nor $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathrm{K}$ holds.
:::

## 직관

외국어로 된 질문을 받았는데 그 언어를 아는 사람이 옆에 없고, 한국어 질문에 답해 주는 사람만 있다고 합시다. 질문을 한국어로 옮길 수만 있으면 답을 얻을 수 있습니다. 옮긴 질문의 답이 "예"인 것과 원래 질문의 답이 "예"인 것이 같기만 하면 됩니다. 다대일 환원이 이 번역입니다. "$x$가 $A$에 드는가"를 "$f(x)$가 $B$에 드는가"로 옮깁니다. 번역은 계산할 수 있어야 하고, 질문은 한 번만 하며, 받은 답을 뒤집지 않고 그대로 씁니다.

(3)과 (4)는 쉬운 쪽이 $B$에서 $A$로 옮겨 간다고 말합니다. 실제로는 뒤집어 쓰는 일이 많습니다. $\mathrm{K} \le_{\mathrm{m}} B$를 보이면 $B$는 결정가능 집합이 아닙니다. 정지 문제의 어려움이 $B$로 옮겨 갑니다. 방향을 헷갈리기 쉬우므로 "$A$의 질문을 $B$의 질문으로 옮긴다, 그래서 $B$는 적어도 $A$만큼 어렵다"고 새겨 둡니다.

이름의 "다대일"은 $f$가 단사일 필요가 없다는 뜻입니다. $A$의 여러 원소를 $B$의 한 원소로 보내도 됩니다. (5)의 마지막 문장이 그것을 가장 심하게 씁니다. $A$의 원소를 모두 $B$의 한 원소로, 나머지를 모두 $B$ 밖의 한 수로 보냅니다.

받은 답을 뒤집을 수 없다는 제약은 (6)에서 드러납니다. $\mathrm{K}$에 드는지 알면 $\mathbb{Z}_{\ge 0} - \mathrm{K}$에 드는지도 바로 알지만, 다대일 환원으로는 한쪽을 다른 쪽으로 옮길 수 없습니다. 이 제약 덕분에 (4)가 성립합니다.

## 증명

:::proof
[[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]을 "DR", [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]를 "PRec"로 줄여 번호를 인용한다.

**(1)** $x$에서 값이 $x$인 함수 $\operatorname{Proj}^1_1$([[primitive-recursive-function|원시 재귀 함수]])은 PRec의 (4)에 의해 재귀 함수이고 $A$를 $A$로 환원한다. $f$가 $R$을 $B$로, $g$가 $B$를 $C$로 환원하면, $R(\vec{x})$인 것은 정확히 $f(\vec{x}) \in B$일 때이고 이것은 정확히 $g(f(\vec{x})) \in C$일 때이다. $\vec{x}$에서 값이 $g(f(\vec{x}))$인 함수는 PRec의 (5)에 의해 재귀 함수이다. $R = \{\langle x \rangle : x \in A\}$로 두면 추이가 나온다.

**(2)** $x \notin A$인 것은 정확히 $f(x) \notin B$일 때이고, $x$와 $f(x)$는 수이다. 뒤의 문장은 두 집합의 여집합에 앞의 문장을 다시 쓴 것이다.

**(3)** $B$가 결정가능 집합이면 $\{\langle y \rangle : y \in B\}$는 재귀 관계이고, DR의 (3)에 의해 $f(\vec{x}) \in B$인 $\vec{x}$ 전체, 곧 $R$은 재귀 관계이다. $A$에 대해서는 $R = \{\langle x \rangle : x \in A\}$로 두고 DR의 (7)을 쓴다.

**(4)** $B = \{y : \exists z\, S(y, z)\}$인 $2$자리 재귀 관계 $S$를 잡고 $f$가 $A$를 $B$로 환원한다고 하자. DR의 (3)에 의해 $S(f(x), z)$인 $\langle x, z \rangle$ 전체는 재귀 관계이고, $x \in A$인 것은 정확히 $f(x) \in B$, 곧 $\exists z\, S(f(x), z)$일 때이다.

**(5)** 유한집합 $A$가 원소를 $n$개 갖는다고 하고, $\{\langle x \rangle : x \in A\}$가 원시 재귀 관계임을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $A = \emptyset$이고 특성함수가 $\operatorname{Const}^1_0$이다([[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)). $A$가 원소를 $n + 1$개 가지면 원소 $a$를 하나 잡는다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A - \{a\}$는 원소를 $n$개 가지므로 귀납 가정과 PRR의 (1)–(3)에 의해 "$x \in A - \{a\}$이거나 $x = a$"는 원시 재귀 관계이다. DR의 (1), (7)에 의해 $A$와 $\mathbb{Z}_{\ge 0} - A$는 결정가능 집합이다.

$f$가 $A$를 $\emptyset$으로 환원하면 $f(x) \in \emptyset$인 $x$가 없으므로 $A = \emptyset$이다. $f$가 $A$를 $\mathbb{Z}_{\ge 0}$으로 환원하면 모든 $x$에서 $f(x) \in \mathbb{Z}_{\ge 0}$이므로 $A = \mathbb{Z}_{\ge 0}$이다. 거꾸로는 (1)의 반사이다.

$A$가 결정가능 집합이고 $b \in B$, $c \notin B$라 하자. $x \in A$이면 $f(x) = b$이고 $x \notin A$이면 $f(x) = c$인 $f$는 DR의 (7), (4)에 의해 재귀 함수이고 $A$를 $B$로 환원한다.

**(6)** $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathrm{K}$이면, $\mathrm{K}$가 계산 가능 열거 집합이므로(정지 문제의 (1)) (4)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$도 계산 가능 열거 집합이다. 이것은 [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 어긋난다. $\mathrm{K} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - \mathrm{K}$이면 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathrm{K}$가 되어 같은 모순이 나온다.
:::

## 예시와 반례

:::example[3의 배수를 4의 배수로]
$A$를 $3$의 배수인 수 전체, $B$를 $4$의 배수인 수 전체라 합시다. $x$를 $3$으로 나눈 나머지를 $f(x)$로 두면 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)에 의해 재귀 함수입니다. $f(x)$는 $0$, $1$, $2$ 가운데 하나이고 이 가운데 $4$의 배수는 $0$뿐이므로, $x \in A$인 것은 정확히 $f(x) \in B$일 때입니다. 예를 들어 $f(9) = 0 \in B$이고 $f(10) = 1 \notin B$입니다. $f$는 단사가 아니고 $B$의 원소를 $0$ 하나만 씁니다.
:::

:::example[정지 집합을 두 배로]
$B = \{2x : x \in \mathrm{K}\}$로 둡시다. $f(x) = 2x$는 재귀 함수이고 $x \in \mathrm{K}$인 것은 정확히 $2x \in B$일 때이므로 $\mathrm{K} \le_{\mathrm{m}} B$입니다. (3)에 의해 $B$는 결정가능 집합이 아닙니다. 거꾸로 $B \le_{\mathrm{m}} \mathrm{K}$도 성립합니다. $x$가 짝수이면 $g(x)$를 $x$의 절반으로, 홀수이면 $g(x) = 0$으로 두면 $g$는 재귀 함수이고(나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다의 (2)와 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3), (4)) $B$를 $\mathrm{K}$로 환원합니다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket 0 \rrbracket_1 = \emptyset$이어서 $0 \notin \mathrm{K}$이기 때문입니다($0$은 표기가 아닙니다).
:::

:::counterexample[결정가능 집합끼리도 환원되지 않을 수 있다]
$\{0\}$과 $\emptyset$은 둘 다 결정가능 집합이지만 (5)에 의해 $\{0\} \le_{\mathrm{m}} \emptyset$이 아닙니다. $0$을 보낼 원소가 $\emptyset$에 없습니다. (5)의 마지막 문장에서 $B \ne \emptyset$이라는 조건을 빼면 거짓이 됩니다.
:::

:::counterexample[(3)의 방향을 바꾸면]
$A \le_{\mathrm{m}} B$이고 $A$가 결정가능 집합이라는 것에서 $B$가 결정가능 집합이라는 결론은 나오지 않습니다. $\mathrm{K}$는 $\emptyset$도 $\mathbb{Z}_{\ge 0}$도 아니므로(둘은 결정가능 집합이고 $\mathrm{K}$는 그렇지 않습니다) (5)에 의해 $\{0\} \le_{\mathrm{m}} \mathrm{K}$입니다. $\{0\}$은 결정가능 집합이고 $\mathrm{K}$는 정지 문제의 (2)에 의해 결정가능 집합이 아닙니다.
:::

## 확인 질문

:::check[정의에서 f 가 재귀 함수라는 조건을 빼면 어떻게 되는가?]
환원이 아무것도 말하지 않게 됩니다. 어떤 $A$에서나 $f = \chi_A$로 두면 $x \in A$인 것은 정확히 $f(x) \in \{1\}$일 때이므로, 모든 집합이 $\{1\}$로 옮겨집니다. $\{1\}$은 결정가능 집합이지만 $\mathrm{K}$는 그렇지 않으므로 (3)도 성립하지 않습니다.
:::

:::check[B 가 결정가능 집합이 아니라는 것을 보이려면 K 를 B 로 옮겨야 하는가, B 를 K 로 옮겨야 하는가?]
$\mathrm{K}$를 $B$로 옮겨야 합니다. $\mathrm{K} \le_{\mathrm{m}} B$이고 $B$가 결정가능 집합이면 (3)에 의해 $\mathrm{K}$가 결정가능 집합이 되어 정지 문제와 어긋납니다. $B \le_{\mathrm{m}} \mathrm{K}$는 (4)에 의해 $B$가 계산 가능 열거 집합이라는 것을 줄 뿐입니다. 예를 들어 $\{0\} \le_{\mathrm{m}} \mathrm{K}$입니다.
:::
