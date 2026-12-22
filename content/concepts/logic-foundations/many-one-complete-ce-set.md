---
title: 다대일로 완전한 계산 가능 열거 집합
title_en: Many-One Complete Computably Enumerable Set
aliases: [완전한 계산 가능 열거 집합, m-완전, 정지 집합은 다대일로 완전하다, m-complete set, complete c.e. set, RE-complete]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 모든 계산 가능 열거 집합이 다대일 환원되는 계산 가능 열거 집합을 다대일로 완전하다고 한다. 정지 집합 K 는 다대일로 완전하고, 환원하는 함수는 원시 재귀로 잡을 수 있다. 다대일로 완전한 집합은 결정가능 집합이 아니며 자신도 여집합도 무한집합이다. 계산 가능 열거 집합이 다대일로 완전한 것은 정확히 K 가 그 집합으로 환원될 때이다.
requires: [many-one-reduction, computably-enumerable-set, halting-problem, domain-of-a-numbered-partial-function, notation-for-partial-recursive-functions, primitive-recursive-function, decidable-set-and-relation, finite-set, partial-recursive-function, complement-of-halting-set-not-ce, decidable-iff-set-and-complement-ce, fixed-points-with-parameters]
sources:
  - ref: open-logic-project-text
    loc: "Complete Computably Enumerable Sets 절, content/computability/computability-theory/complete-ce-sets.tex:12–49; An Example of Reducibility 절, content/computability/computability-theory/k-1.tex:47–81; Totality is Undecidable 절, content/computability/computability-theory/total.tex:24–52"
    checked: original
    note: "출처는 다대일 환원으로 완전을 정의하고(12–19행), K, K₀, K₁ 이 모두 완전하다고 진술한다(25–27행). 출처의 증명은 K₀ 이 완전하다는 것을 W_e 의 수로 바로 보이고, K₁ 은 K₀ 을 환원해 얻으며, K 에 대해서는 'K can be reduced to K₀ in much the same way' 라고 적고 끝낸다(29–45행). K 가 완전하다는 것에는 거꾸로 완전한 집합을 K 로 환원하는 것이 필요하다. K 를 K₀ 으로 환원하는 것은 연습문제이다(47–49행). (1)은 K 를 바로 다루고, 출처가 K₁ 을 다룰 때처럼(k-1.tex 47–81행) s-m-n 정리로 둘째 인자에 관계없는 부분함수를 만든다. 출처가 K 를 전역인 함수의 수 전체 Tot 로 환원할 때 쓰는 k(x) 도 x ∈ K 이면 전역이고 아니면 어디서도 정의되지 않는 부분함수의 수이고(total.tex 24–52행), B = K 일 때의 σ 와 같은 구실을 한다."
  - ref: sep-recursive-functions
    loc: "3.5.1절 The many-one degrees, Definition 3.4 와 그 뒤의 설명"
    checked: original
    note: "출처는 완전한 계산 가능 열거 집합을 같은 방식으로 정의하고, A = W_i 에 대해 φ_i(x) 가 정의되면 값이 1 이고 아니면 정의되지 않는 f(x, y) 에 s-m-n 정리를 써서 A 를 K 로 환원한다. (1)의 증명은 이것을 증인의 관계로 쓴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
다대일 환원 $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, $1$자리 표기는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이며, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 무한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다.

**다대일로 완전.** $A$가 계산 가능 열거 집합이고 모든 계산 가능 열거 집합 $B$에서 $B \le_{\mathrm{m}} A$일 때, $A$를 **다대일로 완전한 계산 가능 열거 집합**(many-one complete computably enumerable set)이라 하고, $A$가 다대일로 완전하다고 한다.

다음이 성립한다.

1. (정지 집합) $B$가 계산 가능 열거 집합이면 $1$자리 원시 재귀 함수 $\sigma$가 있어, 모든 수 $x$에서 $\sigma(x)$는 $1$자리 표기이고
   $$
   \begin{aligned}
   x \in B \text{이면} \quad &\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}, \\
   x \notin B \text{이면} \quad &\operatorname{dmn}(\sigma(x)) = \emptyset
   \end{aligned}
   $$
   이다. 이 $\sigma$는 $B$를 $\mathrm{K}$로 다대일로 환원한다. 따라서 $\mathrm{K}$는 다대일로 완전하다.
2. (완전한 집합의 성질) $A$가 다대일로 완전하면 $A$는 결정가능 집합이 아니고, $\mathbb{Z}_{\ge 0} - A$는 계산 가능 열거 집합이 아니며, $A$와 $\mathbb{Z}_{\ge 0} - A$는 둘 다 무한집합이다.
3. (옮기기) $A$가 다대일로 완전하고 $A \le_{\mathrm{m}} C$이며 $C$가 계산 가능 열거 집합이면 $C$도 다대일로 완전하다.
4. (판정) $A$가 다대일로 완전한 것은 정확히 $A$가 계산 가능 열거 집합이고 $\mathrm{K} \le_{\mathrm{m}} A$일 때이다.
:::

:::english
Many-one reduction $\le_{\mathrm{m}}$ is as in "many-one reduction", computably enumerable sets are as in "computably enumerable set", and the halting set $\mathrm{K}$ is as in "the halting problem". $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function", $1$-place notations as in "notation for partial recursive functions", and primitive recursive functions as in "primitive recursive function". Decidable sets are as in "recursive relations and decidable sets", and infinite sets as in "finite sets and the number of elements".

**Many-one completeness.** When $A$ is computably enumerable and $B \le_{\mathrm{m}} A$ for every computably enumerable set $B$, we call $A$ a **many-one complete computably enumerable set**, and say that $A$ is many-one complete.

The following hold.

1. (The halting set) If $B$ is computably enumerable, then there is a $1$-place primitive recursive function $\sigma$ such that for all numbers $x$, $\sigma(x)$ is a $1$-place notation, $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$ if $x \in B$, and $\operatorname{dmn}(\sigma(x)) = \emptyset$ if $x \notin B$. This $\sigma$ many-one reduces $B$ to $\mathrm{K}$. Hence $\mathrm{K}$ is many-one complete.
2. (Properties) If $A$ is many-one complete, then $A$ is not decidable, $\mathbb{Z}_{\ge 0} - A$ is not computably enumerable, and both $A$ and $\mathbb{Z}_{\ge 0} - A$ are infinite.
3. (Transfer) If $A$ is many-one complete, $A \le_{\mathrm{m}} C$ and $C$ is computably enumerable, then $C$ is many-one complete.
4. (Criterion) $A$ is many-one complete exactly when $A$ is computably enumerable and $\mathrm{K} \le_{\mathrm{m}} A$.
:::

## 직관

여러 나라 말로 된 질문을 모두 받아 줄 수 있는 창구가 하나 있다고 합시다. 어떤 말로 물어도 그 창구의 질문으로 옮길 수 있습니다. 계산 가능 열거 집합의 세계에서 정지 집합 $\mathrm{K}$가 그런 창구입니다. "$x$가 $B$에 드는가"는 "어떤 계산이 멈추는가"로 옮겨집니다. $B$의 증인을 찾는 계산이 멈추는 것이 $x \in B$라는 것과 같기 때문입니다.

(1)의 $\sigma(x)$는 "입력은 무시하고 $x$의 증인을 찾는 프로그램"의 표기입니다. 증인이 있으면 어떤 입력에서나 멈추고, 없으면 어떤 입력에서도 멈추지 않습니다. 입력을 무시하므로 자기 자신의 번호를 넣어도 결과가 같고, 그래서 $\sigma(x) \in \mathrm{K}$인 것이 $x \in B$인 것과 같습니다. 전부 아니면 아무것도 아니라는 이 두 갈래는 $\mathrm{K}$ 말고 다른 집합으로 옮길 때도 그대로 쓸 수 있습니다.

(4)는 완전하다는 것을 보이는 일을 크게 줄여 줍니다. 모든 계산 가능 열거 집합을 옮기는 대신 $\mathrm{K}$ 하나만 옮기면 됩니다.

## 증명

:::idea
$x \in B$의 증인을 찾되 입력 $z$는 쓰지 않는 부분함수를 만들고, 그 정의역의 수를 $x$에서 고르게 얻는다.
:::

:::hint
$B = \{x : \exists y\, R(x, y)\}$일 때, $\langle x, z, y \rangle$에 대한 관계 "$R(x, y)$"는 $z$에 관계없다.
:::

:::proof
[[many-one-reduction|다대일 환원]]을 "MR"로 줄여 번호를 인용한다.

**(1)** $B = \{x : \exists y\, R(x, y)\}$인 $2$자리 재귀 관계 $R$을 잡고, $R(x, y)$인 $\langle x, z, y \rangle$ 전체의 $3$자리 관계를 $R'$이라 하자. 재귀 관계와 결정가능 집합의 (3)에 의해 $R'$은 재귀 관계이다. 수가 정하는 부분함수의 정의역의 (4)를 $m = 1$로 $R'$에 쓰면 $1$자리 원시 재귀 함수 $\sigma$가 있어, $\sigma(x)$는 $1$자리 표기이고 $\operatorname{dmn}(\sigma(x)) = \{z : \exists y\, R(x, y)\}$이다. 오른쪽은 $x \in B$이면 $\mathbb{Z}_{\ge 0}$이고 아니면 $\emptyset$이다.

$x \in B$이면 $\sigma(x) \in \operatorname{dmn}(\sigma(x))$이고, $x \notin B$이면 $\sigma(x) \notin \operatorname{dmn}(\sigma(x))$이다. 같은 항목의 (3)에 의해 $x \in B$인 것은 정확히 $\sigma(x) \in \mathrm{K}$일 때이다. $\sigma$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 재귀 함수이므로 $B \le_{\mathrm{m}} \mathrm{K}$이다. $\mathrm{K}$는 정지 문제의 (1)에 의해 계산 가능 열거 집합이다.

**(2)** $\mathrm{K}$가 계산 가능 열거 집합이므로 $\mathrm{K} \le_{\mathrm{m}} A$이다. $A$가 결정가능 집합이면 MR의 (3)에 의해 $\mathrm{K}$가 결정가능 집합이 되어 정지 문제의 (2)와 어긋난다. $\mathbb{Z}_{\ge 0} - A$가 계산 가능 열거 집합이면, MR의 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - A$이므로 MR의 (4)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 계산 가능 열거 집합이 되어 [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 어긋난다. $A$나 $\mathbb{Z}_{\ge 0} - A$가 유한집합이면 MR의 (5)에 의해 $A$가 결정가능 집합이 되어 방금 보인 것과 어긋난다.

**(3)** $B$가 계산 가능 열거 집합이면 $B \le_{\mathrm{m}} A$이고 $A \le_{\mathrm{m}} C$이므로 MR의 (1)에 의해 $B \le_{\mathrm{m}} C$이다.

**(4)** $A$가 다대일로 완전하면 $\mathrm{K}$가 계산 가능 열거 집합이므로 $\mathrm{K} \le_{\mathrm{m}} A$이다. 거꾸로는 (1)에 의해 $\mathrm{K}$가 다대일로 완전하므로 (3)이다.
:::

## 예시와 반례

:::example[짝수의 집합을 정지 집합으로]
$B$를 짝수인 수 전체라 하고 $R(x, y)$를 "$x = y + y$"로 둡시다. (1)의 $\sigma$는 $x$가 짝수이면 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$, 홀수이면 $\operatorname{dmn}(\sigma(x)) = \emptyset$인 표기를 냅니다. 예를 들어 $\sigma(6) \in \mathrm{K}$이고 $\sigma(7) \notin \mathrm{K}$입니다. $B$는 결정가능 집합이므로 이 환원은 $B$에 대해 새로운 것을 말해 주지 않습니다. 같은 식이 $B$가 무엇이든 통한다는 것이 (1)의 내용입니다.
:::

:::counterexample[K 가 환원되지만 완전하지 않은 집합]
(4)에서 $A$가 계산 가능 열거 집합이라는 조건을 뺄 수 없습니다.
$$
\begin{aligned}
A = {}&\{2x : x \in \mathrm{K}\} \\
&\cup \{2x + 1 : x \in \mathbb{Z}_{\ge 0} - \mathrm{K}\}
\end{aligned}
$$
로 둡시다. $x$를 $2x$로 보내는 함수가 $\mathrm{K}$를 $A$로 환원합니다. 그런데 $x$를 $2x + 1$로 보내는 함수는 $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 $A$로 환원하므로, $A$가 계산 가능 열거 집합이면 [[many-one-reduction|다대일 환원]]의 (4)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$도 그렇게 되어 모순입니다. $A$는 계산 가능 열거 집합이 아니고, 따라서 다대일로 완전한 계산 가능 열거 집합이 아닙니다.
:::

:::counterexample[계산 가능 열거 집합이지만 완전하지 않은 집합]
짝수인 수 전체는 결정가능 집합이므로 계산 가능 열거 집합이고, 자신도 여집합도 무한집합입니다. 그러나 (2)에 의해 다대일로 완전하지 않습니다. (2)의 마지막 조건은 필요조건일 뿐입니다.
:::

## 확인 질문

:::check[다대일로 완전한 집합의 여집합으로 환원되는 계산 가능 열거 집합은 어떤 것인가?]
$A$가 다대일로 완전하고 $B$가 계산 가능 열거 집합이며 $B \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - A$라 합시다. 다대일 환원의 (2)에 의해 $\mathbb{Z}_{\ge 0} - B \le_{\mathrm{m}} A$이므로 (4)에 의해 $\mathbb{Z}_{\ge 0} - B$도 계산 가능 열거 집합입니다. $B$와 여집합이 모두 계산 가능 열거 집합이므로 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $B$는 결정가능 집합입니다. 거꾸로 결정가능 집합은 다대일 환원의 (5)에 의해 모두 환원됩니다. 그러므로 정확히 결정가능 집합들입니다.
:::

:::check[(1)에서 전체 대신 원소 하나인 집합을 써도 B 를 K 로 환원할 수 있는가?]
있습니다. $R'(x, e, z, y)$를 "$R(x, y)$이고 $z = e$"로 두고 [[fixed-points-with-parameters|매개변수가 있는 고정점 정리]]의 (2)를 $m = 1$로 쓰면, $x \in B$이면 $\operatorname{dmn}(\nu(x)) = \{\nu(x)\}$이고 아니면 $\operatorname{dmn}(\nu(x)) = \emptyset$인 원시 재귀 함수 $\nu$를 얻습니다. $x \in B$인 것은 정확히 $\nu(x) \in \mathrm{K}$일 때입니다. 그러나 이 $\nu$로는 $B$를 $\{e : 0 \in \operatorname{dmn}(e)\}$로 옮길 수 없습니다. $\nu(x)$는 표기여서 $0$이 아니므로 $0 \in \operatorname{dmn}(\nu(x))$인 $x$가 없기 때문입니다. (1)의 $\sigma$는 정의역을 전체로 잡아 두어 이 집합으로도 옮깁니다.
:::
