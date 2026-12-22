---
title: 산술 위계의 단마다 있는 완전 집합
title_en: Complete Sets at Each Level of the Arithmetical Hierarchy
aliases: [Σ⁰ₙ-완전, Π⁰ₙ-완전, 산술 위계의 완전 집합, Sigma^0_n-complete, Pi^0_n-complete]
kind: proposition
field: logic-foundations
msc: ["03D55", "03D30"]
level: undergrad
proof: full
summary: Σ⁰ₙ-집합이면서 모든 Σ⁰ₙ-집합이 다대일 환원되는 집합을 Σ⁰ₙ-완전 집합이라 한다. n 이 1 이상이면 보편 관계를 짝으로 묶은 집합이 Σ⁰ₙ-완전이고 그 여집합이 Π⁰ₙ-완전이다. 완전 집합은 반대쪽 단에도 아랫단에도 들지 않으므로, 완전성을 보이면 그 집합의 자리가 정확히 정해진다. n = 1 이면 다대일로 완전한 계산 가능 열거 집합과 같다.
requires: [many-one-reduction, arithmetical-hierarchy, universal-relations-in-the-arithmetical-hierarchy, pairing-on-nonnegative-integers, many-one-complete-ce-set, halting-problem, closure-of-the-arithmetical-hierarchy, arithmetical-hierarchy-theorem, first-level-of-the-arithmetical-hierarchy, partial-recursive-function, many-one-equivalence-and-join, kleene-t-predicate, kleene-normal-form-theorem]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Theorem 3.10 뒤의 설명과 Theorem 3.11; 3.5.1절 The many-one degrees, Proposition 3.5, Definition 3.4 와 그 뒤의 설명, Proposition 3.6"
    checked: original
    note: "정의는 출처가 Theorem 3.11 앞에서 말로 주는 정의(Σ⁰ₙ 로 정의되고, Σ⁰ₙ 로 정의되는 모든 B 에서 B ≤_m A)를 관계의 위계로 옮긴 것이다. (5)의 K 와 그 여집합에 관한 것도 출처의 같은 자리에 있다. 출처는 단마다 완전 집합이 있다는 것을 Theorem 3.11(포스트 1944년)에서 거듭 뜀(jump) ∅⁽ⁿ⁾ 으로 말하고, 이 항목은 (1)에서 보편 관계로 보인다. (3)의 앞 문장에 해당하는 것을 출처는 ∅⁽ⁿ⁾ 에 대해 Theorem 3.11 뒤에서 말한다. 3.5.1절은 Definition 3.4 뒤에서 HP = {⟨i, n⟩ : φ_i(n) 이 정의된다} 가 완전한 계산 가능 열거 집합이라는 것을, A = W_i 를 n 에 ⟨i, n⟩ 을 주는 함수로 환원해 보인다. (1)의 M₁ 은 짝을 수로 부호화하는 방법만 정하면 이 집합이고, (1)의 환원은 모든 단에서 이와 같은 꼴이다. n = 0 에 관한 반례의 바탕인 사실, 곧 ∅ 도 ℕ 도 아닌 계산 가능한 집합이 모두 서로 환원된다는 것은 출처의 Proposition 3.6 에 있다."
  - ref: coq-synthetic-computability
    loc: "theories/PostsTheorem/PostsTheorem.v:269–294"
    checked: original
    note: "출처의 보조정리 jump_in_Σn 과 jump_Σn_complete 는 거듭 뜀이 Σₙ 관계이고 모든 Σₙ 관계가 거기로 다대일 환원된다는 것을 배중률 꼴의 가정(LEM_Σ n) 아래 증명한다. (1)은 같은 결론을 신탁 없이 보편 관계의 집합 Mₙ 에서 얻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
다대일 환원 $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이고, $\Sigma^0_n$-집합과 $\Pi^0_n$-집합은 [[arithmetical-hierarchy|산술 위계]]의 것이며, 보편 관계 $\mathrm{V}^n_1$은 [[universal-relations-in-the-arithmetical-hierarchy|산술 위계의 보편 관계]]의 것이다. $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고, 다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이며, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. 아래에서 $n \ge 1$은 정수이고 $A, B \subseteq \mathbb{Z}_{\ge 0}$이다.

**완전 집합.** $A$가 $\Sigma^0_n$-집합이고 모든 $\Sigma^0_n$-집합 $B$에서 $B \le_{\mathrm{m}} A$일 때 $A$를 **$\Sigma^0_n$-완전**(complete)이라 한다. $A$가 $\Pi^0_n$-집합이고 모든 $\Pi^0_n$-집합 $B$에서 $B \le_{\mathrm{m}} A$일 때 $A$를 **$\Pi^0_n$-완전**이라 한다.

다음이 성립한다.

1. (단마다 있다) $M_n = \{\operatorname{pair}(e, x) : \mathrm{V}^n_1(e, x)\}$는 $\Sigma^0_n$-완전이고, $\mathbb{Z}_{\ge 0} - M_n$은 $\Pi^0_n$-완전이다.
2. (여집합) $A$가 $\Sigma^0_n$-완전인 것은 정확히 $\mathbb{Z}_{\ge 0} - A$가 $\Pi^0_n$-완전일 때이다.
3. (자리가 정해진다) $A$가 $\Sigma^0_n$-완전이면 $A$는 $\Pi^0_n$-집합이 아니다. $A$가 $\Pi^0_n$-완전이면 $A$는 $\Sigma^0_n$-집합이 아니다. 어느 경우이든 $0 \le m < n$이면 $A$는 $\Sigma^0_m$-집합도 $\Pi^0_m$-집합도 아니다.
4. (옮기기와 판정) $A$가 $\Sigma^0_n$-완전이라 하자. $B$가 $\Sigma^0_n$-집합인 것은 정확히 $B \le_{\mathrm{m}} A$일 때이다. $B$가 $\Sigma^0_n$-완전인 것은 정확히 $B$가 $\Sigma^0_n$-집합이고 $A \le_{\mathrm{m}} B$일 때이다. $\Sigma$를 모두 $\Pi$로 바꾸어도 같다.
5. (첫째 단) $A$가 $\Sigma^0_1$-완전인 것은 정확히 $A$가 다대일로 완전할 때이다. 특히 $\mathrm{K}$는 $\Sigma^0_1$-완전이고 $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 $\Pi^0_1$-완전이다.
:::

:::english
Let $n \ge 1$ and $A, B \subseteq \mathbb{Z}_{\ge 0}$. The set $A$ is **$\Sigma^0_n$-complete** if it is a $\Sigma^0_n$-set and $B \le_{\mathrm{m}} A$ for every $\Sigma^0_n$-set $B$; **$\Pi^0_n$-complete** is defined in the same way with $\Pi^0_n$-sets.

1. $M_n = \{\operatorname{pair}(e, x) : \mathrm{V}^n_1(e, x)\}$ is $\Sigma^0_n$-complete and its complement is $\Pi^0_n$-complete.
2. $A$ is $\Sigma^0_n$-complete iff its complement is $\Pi^0_n$-complete.
3. A $\Sigma^0_n$-complete set is not a $\Pi^0_n$-set, and a $\Pi^0_n$-complete set is not a $\Sigma^0_n$-set. In either case the set is neither a $\Sigma^0_m$-set nor a $\Pi^0_m$-set for $0 \le m < n$.
4. Let $A$ be $\Sigma^0_n$-complete. Then $B$ is a $\Sigma^0_n$-set iff $B \le_{\mathrm{m}} A$, and $B$ is $\Sigma^0_n$-complete iff $B$ is a $\Sigma^0_n$-set with $A \le_{\mathrm{m}} B$. The same holds with $\Pi$ in place of $\Sigma$ throughout.
5. $A$ is $\Sigma^0_1$-complete iff it is a many-one complete computably enumerable set. In particular $\mathrm{K}$ is $\Sigma^0_1$-complete and its complement is $\Pi^0_1$-complete.
:::

## 직관

어떤 집합이 $\Pi^0_2$-집합이라는 것을 보이는 일은 대개 쉽습니다. "모든 $y$마다 이런 $z$가 있다"는 꼴로 적기만 하면 됩니다. 그러나 이것은 자리의 위쪽 한계일 뿐이고, 더 영리하게 적으면 아랫단에 들지도 모릅니다. 더 내려갈 수 없다는 것을 보이는 방법이 완전성입니다. $\Pi^0_2$-완전 집합에 관한 물음을 풀 수 있으면 모든 $\Pi^0_2$-집합에 관한 물음을 풀 수 있으므로, 그 집합이 아랫단에 든다면 $\Pi^0_2$-집합이 모두 따라 내려옵니다. 그러면 산술 위계 정리와 어긋납니다.

완전 집합이 있다는 것은 보편 관계에서 바로 나옵니다. $\mathrm{V}^n_1$은 $\Sigma^0_n$-집합을 한 줄씩 적은 표였습니다. 이 표 전체를 짝으로 묶어 집합 하나로 만들면, $e$번째 줄에 관한 물음 "$x$가 드는가"는 $\operatorname{pair}(e, x)$에 관한 물음이 됩니다.

## 증명

:::idea
환원은 재귀 함수의 대입이므로 단을 올리지 않는다. 이 사실과 보편성, 산술 위계 정리를 잇는다.
:::

:::hint[(3)]
$\Sigma^0_n$-완전인 $A$가 $\Pi^0_n$-집합이라면, 모든 $\Sigma^0_n$-집합이 $A$로 환원되므로 모두 $\Pi^0_n$-집합이 된다. 산술 위계 정리의 (2)를 보라.
:::

:::proof
[[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]을 "CL", [[arithmetical-hierarchy-theorem|산술 위계 정리]]를 "HT", 산술 위계의 보편 관계를 "UN"으로 줄여 번호를 인용한다. 먼저 다음을 적어 둔다.

(가) $B \le_{\mathrm{m}} A$이고 $A$가 $\Sigma^0_n$-집합이면 $B$도 $\Sigma^0_n$-집합이고, $\Pi^0_n$도 같다. 환원하는 재귀 함수를 $f$라 하면 $x \in B$인 것은 정확히 $f(x) \in A$일 때이므로 CL의 (1)이다. 이것은 $n = 0$에서도 성립한다.

**(1)** 0 이상인 정수의 짝짓기의 (2)에 의해 $z \in M_n$인 것은 정확히 $\mathrm{V}^n_1(\operatorname{left}(z), \operatorname{right}(z))$일 때이고, 특히 $\operatorname{pair}(e, x) \in M_n$인 것은 정확히 $\mathrm{V}^n_1(e, x)$일 때이다. 같은 항목의 (4)와 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 $\operatorname{left}$, $\operatorname{right}$는 재귀 함수이므로, UN의 (1)과 CL의 (1)에 의해 $M_n$은 $\Sigma^0_n$-집합이다. $B$가 $\Sigma^0_n$-집합이면 UN의 (2)에 의해 $B = \{x : \mathrm{V}^n_1(e, x)\}$인 수 $e$가 있다. $x$에서 값이 $\operatorname{pair}(e, x)$인 함수는 상수함수와 사영을 $\operatorname{pair}$에 합성한 것이므로 재귀 함수이고, $B$를 $M_n$으로 환원한다. 여집합에 관한 것은 (2)에서 나온다.

**(2)** 산술 위계의 (3)에 의해 $A$가 $\Sigma^0_n$-집합인 것은 정확히 $\mathbb{Z}_{\ge 0} - A$가 $\Pi^0_n$-집합일 때이다. 다대일 환원의 (2)에 의해 $B \le_{\mathrm{m}} A$인 것은 정확히 $\mathbb{Z}_{\ge 0} - B \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - A$일 때이고, $B$가 $\Sigma^0_n$-집합 전체를 훑을 때 $\mathbb{Z}_{\ge 0} - B$는 $\Pi^0_n$-집합 전체를 훑는다.

**(3)** $D_n$을 HT의 것이라 하자. $A$가 $\Sigma^0_n$-완전이면 HT의 (2)에 의해 $\Sigma^0_n$-집합인 $\mathbb{Z}_{\ge 0} - D_n$이 $A$로 환원된다. $A$가 $\Pi^0_n$-집합이면 (가)에 의해 $\mathbb{Z}_{\ge 0} - D_n$이 $\Pi^0_n$-집합이 되어 HT의 (2)와 어긋난다. $A$가 $\Pi^0_n$-완전이면 (2)에 의해 $\mathbb{Z}_{\ge 0} - A$가 $\Sigma^0_n$-완전이므로 $\Pi^0_n$-집합이 아니고, 따라서 $A$는 $\Sigma^0_n$-집합이 아니다. $m < n$이고 $A$가 $\Sigma^0_m$-집합이거나 $\Pi^0_m$-집합이면 CL의 (2)에 의해 $A$는 $\Delta^0_n$-집합, 곧 $\Sigma^0_n$-집합이면서 $\Pi^0_n$-집합이다. 이것은 앞의 두 문장과 어긋난다.

**(4)** $B$가 $\Sigma^0_n$-집합이면 $A$가 완전하므로 $B \le_{\mathrm{m}} A$이고, 거꾸로는 (가)이다. $B$가 $\Sigma^0_n$-완전이면 $A$가 $\Sigma^0_n$-집합이므로 $A \le_{\mathrm{m}} B$이다. 거꾸로 $B$가 $\Sigma^0_n$-집합이고 $A \le_{\mathrm{m}} B$이면, 모든 $\Sigma^0_n$-집합 $C$에서 $C \le_{\mathrm{m}} A$이므로 다대일 환원의 (1)에 의해 $C \le_{\mathrm{m}} B$이다. $\Pi$에서도 글자 그대로 같다.

**(5)** [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (1)에 의해 $\Sigma^0_1$-집합은 정확히 계산 가능 열거 집합이므로 두 정의가 같은 말이다. $\mathrm{K}$는 다대일로 완전한 계산 가능 열거 집합의 (1)에 의해 다대일로 완전하고, 여집합은 (2)이다.
:::

## 예시와 반례

:::example[둘째 단의 완전 집합을 풀어 쓰기]
$n = 2$이면 보편 관계의 정의에 의해 $\mathrm{V}^2_1(e, x)$인 것은 정확히, 어떤 $y$가 있어 모든 $s$에서 $\mathrm{T}_2(e, x, y, s)$가 아닐 때입니다. 여기서 $\mathrm{T}_2$는 [[kleene-t-predicate|클리니의 T 관계]]의 것입니다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 $\mathrm{T}_2(e, x, y, s)$인 $s$가 있다는 것은 수 $e$가 정하는 $2$자리 부분함수가 $\langle x, y \rangle$에서 정의된다는 것이므로, $M_2$는 "그 부분함수가 $\langle x, y \rangle$에서 정의되지 않는 $y$가 있다"인 $\operatorname{pair}(e, x)$ 전체입니다. (1)에 의해 이 집합은 $\Sigma^0_2$-완전이고, 여집합 "모든 $y$에서 정의된다"는 $\Pi^0_2$-완전입니다.
:::

:::example[두 쪽을 함께 받는 집합]
$C = \operatorname{join}(M_n, \mathbb{Z}_{\ge 0} - M_n)$이라 합시다. $\operatorname{join}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것입니다. 그 항목의 (3)과 환원의 추이에 의해 모든 $\Sigma^0_n$-집합과 모든 $\Pi^0_n$-집합이 $C$로 환원됩니다. $M_n$과 여집합은 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (2)에 의해 둘 다 $\Sigma^0_{n+1}$-집합이고 둘 다 $\Pi^0_{n+1}$-집합이므로 둘 다 $M_{n+1}$과 $\mathbb{Z}_{\ge 0} - M_{n+1}$로 환원되고, 결합의 (3)에 의해 $C$도 그 둘로 환원됩니다. (4)에 의해 $C$는 $\Delta^0_{n+1}$-집합입니다. 그래서 (3)에 의해 $C$는 $\Sigma^0_{n+1}$-완전도 $\Pi^0_{n+1}$-완전도 아닙니다. 또 $C$가 $\Sigma^0_n$-집합이라면 $\mathbb{Z}_{\ge 0} - M_n$이, $\Pi^0_n$-집합이라면 $M_n$이 $C$와 같은 쪽에 들게 되어 (3)과 어긋나므로, $C$는 $\Sigma^0_n$-집합도 $\Pi^0_n$-집합도 아닙니다.
:::

:::counterexample[$n = 0$에서 같은 정의를 쓰면]
$\Sigma^0_0$-집합은 결정가능 집합이고 $\Pi^0_0$-집합도 그렇습니다. 다대일 환원의 (5)에 의해 결정가능 집합은 $\emptyset$도 $\mathbb{Z}_{\ge 0}$도 아닌 모든 집합으로 환원됩니다. 그래서 정의를 $n = 0$에 그대로 쓰면 $\{0\}$이나 짝수 전체가 $\Sigma^0_0$-완전이면서 $\Pi^0_0$-완전이 되고, (3)이 성립하지 않습니다. 정의에서 $n \ge 1$로 둔 까닭입니다.
:::

## 확인 질문

:::check[$\Sigma^0_n$-집합이면서 $\Pi^0_n$-집합이 아니면 $\Sigma^0_n$-완전이라고 해도 되는가?]
이 항목에서 나오는 것은 거꾸로입니다. (3)은 완전하면 그렇다는 것이고, 그 역은 증명하지 않았습니다. 어떤 집합이 완전하다는 것을 보이려면 정의대로 모든 $\Sigma^0_n$-집합을 환원하거나, (4)처럼 이미 완전한 집합 하나를 환원해야 합니다.
:::

:::check[$A$가 $\Sigma^0_2$-완전이면 $\mathrm{K}$와 그 여집합은 $A$로 환원되는가?]
둘 다 환원됩니다. $\mathrm{K}$는 $\Sigma^0_1$-집합이고 여집합은 $\Pi^0_1$-집합이므로, 산술 위계가 닫혀 있는 연산의 (2)에 의해 둘 다 $\Sigma^0_2$-집합입니다. 거꾸로 $A \le_{\mathrm{m}} \mathrm{K}$는 성립하지 않습니다. 성립하면 $A$가 $\Sigma^0_1$-집합이 되어 (3)과 어긋납니다.
:::
