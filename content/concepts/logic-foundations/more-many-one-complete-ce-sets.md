---
title: 다대일로 완전한 계산 가능 열거 집합의 예
title_en: Examples of Many-One Complete Computably Enumerable Sets
aliases: [정지 관계의 집합은 완전하다, 수 하나에서 멈추는가, 정의역이 공집합이 아닌가, examples of m-complete sets, halting problem variants]
kind: proposition
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 정지 관계의 두 수를 짝지은 집합, 정해진 수 a 에서 정의되는 부분함수의 수 전체, 정의역이 공집합이 아닌 부분함수의 수 전체는 모두 다대일로 완전하다. 그래서 정의역이 공집합인 수 전체는 계산 가능 열거 집합이 아니다. 다대일로 완전한 집합에 유한 개의 수를 더하거나 빼도 다대일로 완전하다.
requires: [many-one-complete-ce-set, many-one-reduction, halting-problem, domain-of-a-numbered-partial-function, pairing-on-nonnegative-integers, finite-set, computably-enumerable-set, kleene-t-predicate, primitive-recursive-relation, decidable-set-and-relation, subset-of-finite-set, kleene-normal-form-theorem, partial-recursive-function, s-m-n-theorem]
sources:
  - ref: open-logic-project-text
    loc: "An Example of Reducibility 절, content/computability/computability-theory/k-1.tex:14–81; Complete Computably Enumerable Sets 절, content/computability/computability-theory/complete-ce-sets.tex:25–45; Rice's Theorem 절, content/computability/computability-theory/rice-theorem.tex:47–50, 111–124; Totality is Undecidable 절, content/computability/computability-theory/total.tex:12–58"
    checked: original
    note: "출처의 K₀ 은 φ_e(x) 가 정의되는 부호 ⟨e, x⟩ 의 집합이고 K₁ 은 φ_e(0) 이 정의되는 e 의 집합이다. (1)이 K₀ 에, (2)의 a = 0 인 경우가 K₁ 에 해당하며 짝을 부호화하는 함수는 다르다. 출처는 둘이 완전하다고 진술하고, K₀ 을 K₁ 로 환원할 때 (2)의 증명처럼 입력을 쓰지 않는 부분함수를 만든다. 예시 '17 을 값으로 갖는 부분함수의 수'의 집합은 출처가 라이스 정리의 따름정리에서 결정가능하지 않다고 적은 첫째 집합이고(114행), 이 예시는 완전하다는 것까지 보인다. (2)의 a = 0 인 경우와 (3)은 출처가 라이스 정리로 답하는 물음으로 든 것 가운데 입력 0 에서 멈추는가, 한 번이라도 멈추는가에 해당한다(rice-theorem.tex 48–49행). 확인 질문 '{e : dmn(e) 가 전체이다} 로도 σ 가 K 를 환원한다. 이 집합도 다대일로 완전한가?'의 집합은 출처의 Tot 이고, 출처는 K 를 Tot 로 환원한 뒤 Tot 가 계산 가능 열거 집합도 아니라고 증명 없이 적는다(total.tex 24–58행)."
  - ref: sep-recursive-functions
    loc: "3.5.1절 The many-one degrees, Proposition 3.5 뒤의 설명과 Definition 3.4 뒤의 설명"
    checked: original
    note: "출처는 Proposition 3.5 를 쓰는 예로 K 를 정지 문제의 집합 HP 로 환원하는 f(x) = ⟨x, x⟩ 를 든다. (1)의 환원이 같은 대각선 짝을 쓴다. 출처는 Definition 3.4 뒤에서 HP 를 완전한 집합의 예로 들고, A = W_i 를 n ↦ ⟨i, n⟩ 으로 HP 에 바로 환원한다. 또 K 는 TOT 로 환원되지만 TOT 는 K 로 환원되지 않는다고 적는데, TOT 는 마지막 확인 질문의 집합이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이고, $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이다. 정지 관계 $\mathrm{H}$와 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이고, $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이며, $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다. 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다.

다음이 성립한다.

1. (정지 관계) $\{\operatorname{pair}(e, x) : \mathrm{H}(e, x)\}$는 다대일로 완전하다.
2. (수 하나에서 정의되는가) 모든 수 $a$에서 $\{e : a \in \operatorname{dmn}(e)\}$는 다대일로 완전하다.
3. (어디선가 정의되는가) $\{e : \operatorname{dmn}(e) \ne \emptyset\}$은 다대일로 완전하다. 그 여집합 $\{e : \operatorname{dmn}(e) = \emptyset\}$으로는 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 다대일 환원되고, 이 여집합은 계산 가능 열거 집합이 아니다.
4. (유한 개의 수를 더하거나 빼기) $A$가 다대일로 완전하고 $F \subseteq \mathbb{Z}_{\ge 0}$이 유한집합이면 $A \cup F$와 $A - F$는 다대일로 완전하다.
:::

:::english
Many-one completeness is as in "many-one complete computably enumerable set", and $\le_{\mathrm{m}}$ is as in "many-one reduction". The halting relation $\mathrm{H}$ and the halting set $\mathrm{K}$ are as in "the halting problem", $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function", and $\operatorname{pair}$ is as in "pairing on the nonnegative integers". Finite sets are as in "finite sets and the number of elements", and computably enumerable sets are as in "computably enumerable set".

The following hold.

1. (The halting relation) $\{\operatorname{pair}(e, x) : \mathrm{H}(e, x)\}$ is many-one complete.
2. (Defined at a given number) For every number $a$, $\{e : a \in \operatorname{dmn}(e)\}$ is many-one complete.
3. (Defined somewhere) $\{e : \operatorname{dmn}(e) \ne \emptyset\}$ is many-one complete. The set $\mathbb{Z}_{\ge 0} - \mathrm{K}$ is many-one reducible to its complement $\{e : \operatorname{dmn}(e) = \emptyset\}$, and this complement is not computably enumerable.
4. (Adding or removing finitely many numbers) If $A$ is many-one complete and $F \subseteq \mathbb{Z}_{\ge 0}$ is finite, then $A \cup F$ and $A - F$ are many-one complete.
:::

## 직관

프로그램에 대한 "멈추는가" 하는 물음은 여러 모양으로 던질 수 있습니다. 이 입력에서 멈추는가, 입력 $17$에서 멈추는가, 어떤 입력에서든 한 번이라도 멈추는가. 이 명제는 이 물음들이 서로 번역된다고 말합니다. 하나를 풀 수 있으면 모두 풀 수 있고, 실제로는 하나도 풀 수 없습니다.

번역은 앞 정리의 $\sigma$ 하나로 됩니다. $\sigma(x)$가 정하는 부분함수는 $x \in \mathrm{K}$이면 모든 곳에서 정의되고 아니면 어디서도 정의되지 않습니다. 모든 곳과 아무 데도 아닌 곳의 차이는 $a$ 하나에서 보아도 드러나고, "어디선가"로 물어도 드러납니다.

(4)는 완전하다는 것이 유한 개의 수를 고치는 일에 흔들리지 않는다고 말합니다. 답이 바뀐 유한 개의 수를 표로 적어 두고, 그 수가 나오면 다른 수로 바꾸어 물으면 됩니다. 바꾸어 물을 수가 있다는 것은 완전한 집합도 그 여집합도 무한집합이라는 데서 나옵니다.

## 증명

:::idea
먼저 증인의 관계를 적어 계산 가능 열거 집합임을 보이고, $\mathrm{K}$를 그 집합으로 환원한다. (2)와 (3)의 환원은 $\mathrm{K}$를 $\mathrm{K}$로 옮기는 $\sigma$가 함께 해 준다.
:::

:::hint
(4)에서는 $F$ 안의 수에서만 값을 바꾼 함수를 만든다. 바꾼 값으로 $A - F$의 원소 하나와 $A \cup F$ 밖의 수 하나가 필요하다.
:::

:::proof
[[many-one-reduction|다대일 환원]]을 "MR", [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]을 "MC"로 줄여 번호를 인용한다. MC의 (4)에 의해, 계산 가능 열거 집합이라는 것과 $\mathrm{K}$가 환원된다는 것을 보이면 된다. $\operatorname{left}$, $\operatorname{right}$는 짝짓기의 것이고, 짝짓기의 (4)에 의해 $\operatorname{pair}$와 함께 원시 재귀 함수이다. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 그 (1)에 의해 원시 재귀 관계이다. 아래에 나오는 증인의 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 (3)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다.

**(1)** 짝짓기의 (2)에 의해 수 $z$가 이 집합에 드는 것은 정확히 $\mathrm{H}(\operatorname{left}(z), \operatorname{right}(z))$, 곧 정지 문제의 (1)에 의해 $\exists s\, \mathrm{T}_1(\operatorname{left}(z), \operatorname{right}(z), s)$일 때이다. 따라서 이 집합은 계산 가능 열거 집합이다. $x \in \mathrm{K}$인 것은 정확히 $\mathrm{H}(x, x)$일 때이므로, $x$에서 값이 $\operatorname{pair}(x, x)$인 원시 재귀 함수가 $\mathrm{K}$를 환원한다.

**(2)** 수가 정하는 부분함수의 정의역의 (1)에 의해 $a \in \operatorname{dmn}(e)$인 것은 정확히 $\exists s\, \mathrm{T}_1(e, a, s)$일 때이므로 계산 가능 열거 집합이다. MC의 (1)을 $B = \mathrm{K}$에 써서 얻은 $\sigma$에서, $x \in \mathrm{K}$이면 $a \in \mathbb{Z}_{\ge 0} = \operatorname{dmn}(\sigma(x))$이고 $x \notin \mathrm{K}$이면 $a \notin \emptyset = \operatorname{dmn}(\sigma(x))$이다. 따라서 $\sigma$가 $\mathrm{K}$를 환원한다.

**(3)** $\operatorname{dmn}(e) \ne \emptyset$인 것은 정확히 $\mathrm{T}_1(e, x, s)$인 수 $x$, $s$가 있을 때이고, 짝짓기의 (2)에 의해 이것은 정확히 $\exists y\, \mathrm{T}_1(e, \operatorname{left}(y), \operatorname{right}(y))$일 때이다. 따라서 계산 가능 열거 집합이다. (2)의 $\sigma$에서 $x \in \mathrm{K}$이면 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0} \ne \emptyset$이고 아니면 $\operatorname{dmn}(\sigma(x)) = \emptyset$이므로 $\sigma$가 $\mathrm{K}$를 환원한다. MR의 (2)에 의해 같은 $\sigma$가 $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 여집합으로 환원하고, MC의 (2)에 의해 여집합은 계산 가능 열거 집합이 아니다.

**(4)** MR의 (5)에 의해 $F$와 $\mathbb{Z}_{\ge 0} - F$는 결정가능 집합이므로 계산 가능 열거 집합이고, $A - F = A \cap (\mathbb{Z}_{\ge 0} - F)$이다. [[computably-enumerable-set|계산 가능 열거 집합]]의 (1), (2)에 의해 $A \cup F$와 $A - F$는 계산 가능 열거 집합이다.

$A - F$와 $\mathbb{Z}_{\ge 0} - (A \cup F)$는 공집합이 아니다. 앞의 것이 공집합이면 $A \subseteq F$이고, 뒤의 것이 공집합이면 $\mathbb{Z}_{\ge 0} - A \subseteq F$인데, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $A$나 $\mathbb{Z}_{\ge 0} - A$가 유한집합이 되어 MC의 (2)와 어긋나기 때문이다. $a \in A - F$와 $b \notin A \cup F$를 하나씩 잡고
$$
f(x) = \begin{cases}
a & (x \in A \cap F) \\
b & (x \in F - A) \\
x & (x \notin F)
\end{cases}
$$
로 둔다. $A \cap F$와 $F - A$는 $F$의 부분집합이어서 유한집합이고 MR의 (5)에 의해 결정가능 집합이므로, 재귀 관계와 결정가능 집합의 (7), (4)에 의해 $f$는 재귀 함수이다.

$x \in A$이면 $f(x)$는 $a$이거나, $F$에 들지 않는 $A$의 원소 $x$이므로 $f(x) \in A - F$이다. $x \notin A$이면 $f(x)$는 $b$이거나, $F$에도 $A$에도 들지 않는 $x$이므로 $f(x) \notin A \cup F$이다. $A - F \subseteq A \cup F$이므로 $f$는 $A$를 $A - F$로도 $A \cup F$로도 환원한다. MC의 (3)에 의해 둘 다 다대일로 완전하다.
:::

## 예시와 반례

:::example[17 을 값으로 갖는 부분함수의 수]
$A = \{e : \llbracket e \rrbracket_1 \text{이 어떤 수에서 값 } 17 \text{을 갖는다}\}$도 다대일로 완전합니다. $\mathrm{U}$를 클리니의 T 관계의 것이라 하면 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 $e \in A$인 것은 정확히
$$
\begin{gathered}
\mathrm{T}_1(e, \operatorname{left}(y), \operatorname{right}(y)) \text{이고} \\
\mathrm{U}(\operatorname{right}(y)) = 17
\end{gathered}
$$
인 수 $y$가 있을 때이므로 $A$는 계산 가능 열거 집합입니다. $x \in \mathrm{K}$이면 모든 $z$에서 값이 $17$이고 $x \notin \mathrm{K}$이면 정의되지 않는 $2$자리 부분함수 $h(x, z)$는, $\operatorname{Const}^1_{17}$에 $\mu s\, [\mathrm{T}_1(x, x, s)]$를 넣은 것이므로 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6), (5), (1)에 의해 부분 재귀 함수입니다. [[s-m-n-theorem|s-m-n 정리]]의 (5)가 주는 $\tau$에서 $\llbracket \tau(x) \rrbracket_1$은 $x \in \mathrm{K}$이면 값이 늘 $17$이고 아니면 $\emptyset$입니다. 그래서 $\tau$가 $\mathrm{K}$를 $A$로 환원합니다.
:::

:::counterexample[무한집합을 더하면]
(4)에서 $F$가 유한집합이라는 조건을 빼면 $F$가 결정가능 집합이어도 결론이 깨질 수 있습니다. $A = \{2x : x \in \mathrm{K}\}$는 계산 가능 열거 집합이고($x$가 $A$에 드는 것은 정확히 $x = 2u$이고 $\mathrm{T}_1(u, u, s)$인 $u$, $s$가 있을 때입니다) $x$를 $2x$로 보내는 함수가 $\mathrm{K}$를 환원하므로 다대일로 완전합니다. $F$를 짝수인 수 전체라 하면 $A \cup F = F$는 결정가능 집합이고 $A - F = \emptyset$입니다. [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 (2)에 의해 둘 다 다대일로 완전하지 않습니다.
:::

## 확인 질문

:::check[(2)에서 a 가 다르면 집합도 다른가?]
다릅니다. $a \ne a'$이면, $\{a\}$가 결정가능 집합이어서 계산 가능 열거 집합이므로 $\operatorname{dmn}(e) = \{a\}$인 $e$가 있고(수가 정하는 부분함수의 정의역의 (2)), 이 $e$는 $a$에 대한 집합에만 듭니다. 그래도 둘 다 다대일로 완전하므로 서로 다대일 환원됩니다.
:::

:::check[{e : dmn(e) 가 전체이다} 로도 σ 가 K 를 환원한다. 이 집합도 다대일로 완전한가?]
아닙니다. 계산 가능 열거 집합이 아니기 때문입니다. $R(x, y, s)$를 "$t \le y$인 모든 $t$에서 $\mathrm{T}_1(x, x, t)$가 아니다"로 두면($s$는 쓰지 않습니다) 원시 재귀 관계의 (4), (2), (3)에 의해 원시 재귀 관계입니다. 수가 정하는 부분함수의 정의역의 (4)가 주는 $\tau$에서 $\operatorname{dmn}(\tau(x))$는 $t \le y$인 $t$가 모두 증인이 아닌 $y$ 전체입니다. $x \notin \mathrm{K}$이면 전체이고, $x \in \mathrm{K}$이면 가장 작은 증인 이상의 $y$가 빠집니다. 그래서 $\tau$가 $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 이 집합으로 환원하고, [[many-one-reduction|다대일 환원]]의 (4)에 의해 이 집합은 계산 가능 열거 집합이 아닙니다.
:::
