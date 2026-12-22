---
title: 𝖰 의 정리 전체는 다대일로 완전하다
title_en: The Theorems of Robinson Arithmetic Are Many-One Complete
aliases: [로빈슨 산술의 정리 전체는 완전하다, 1차 논리의 정리 전체는 다대일로 완전하다, theorems of Q are m-complete, validity is m-complete]
kind: theorem
field: logic-foundations
msc: ["03D25", "03D35"]
level: undergrad
proof: full
summary: 계산 가능 열거 집합 B 마다 수 n 에 산술의 문장 하나를 대응시키는 원시 재귀 함수가 있어, 로빈슨 산술 𝖰 를 품고 표준 모형에서 참인 공리 집합이면 어느 것에서나 그 문장이 도출되는 것이 n 이 B 에 드는 것과 같다. 그래서 표준 모형에서 참인 결정가능한 공리 집합의 정리의 괴델 수 전체는 다대일로 완전하다. 𝖰 의 정리 전체와, 공리가 없는 산술의 언어의 1차 논리의 정리 전체가 그 예이다.
requires: [many-one-complete-ce-set, computably-enumerable-set, primitive-recursive-function, robinson-arithmetic, structure-for-a-language, free-variables-and-sentences, satisfaction-depends-on-free-variables, axiomatizable-theory, complete-axiomatizable-theory-is-decidable, godel-numbering-of-strings, derivability-first-order, nonstandard-model-of-arithmetic, representable-function-and-relation, numeral-and-substitution-are-primitive-recursive, code-of-finite-sequence, recursive-functions-are-representable-in-q, basic-primitive-recursive-functions, definable-relation-in-standard-model, theories-consistent-with-q-are-undecidable, partial-recursive-function, many-one-reduction, pairing-on-nonnegative-integers, consistent-extensions-of-q-are-undecidable, halting-problem, complement-of-halting-set-not-ce, soundness-of-first-order-natural-deduction]
sources:
  - ref: open-logic-project-text
    loc: "Complete Computably Enumerable Sets 절, content/computability/computability-theory/complete-ce-sets.tex:12–45; Undecidability 절, content/incompleteness/representability-in-q/undecidability.tex:23–72"
    checked: original
    note: "앞의 곳은 완전의 정의와, 완전한 집합으로 환원해 완전함을 얻는 방법의 근거이다. 뒤의 곳에서 출처는 φ_e(n) 이 정의되는 것이 𝖰 가 문장 ∃y B_T(e, n, y) 를 도출하는 것과 같다는 것을 보여 𝖰 의 결정 불가능성을 정지 문제로 옮긴다. 증인이 없을 때 도출되지 않는다는 것은 𝖰 의 공리가 표준 모형에서 참이라는 데서 얻는 ω-무모순성으로 보인다. (1)의 문장은 T 대신 아무 계산 가능 열거 집합의 증인 관계를 쓴 것이고, 표준 모형에서 참인 문장만 도출된다는 것을 바로 쓴다. (2)에서 𝖰 의 공리를 가정으로 옮기는 것은 출처가 1차 논리의 결정 불가능성을 얻는 따름정리(64–72행)의 방법이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $L_A$와 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이며, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $\Gamma$의 모든 원소가 $\mathfrak{N}$에서 참이라는 $\mathfrak{N} \models \Gamma$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 정리 전체와 결정가능한 문장 집합은 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이며, 괴델 수는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다.

다음이 성립한다.

1. (문장으로 옮기기) $B$가 계산 가능 열거 집합이면 $1$자리 원시 재귀 함수 $\sigma$가 있어, 모든 수 $n$에서 $\sigma(n)$은 $L_A$-문장의 괴델 수이고, $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\mathfrak{N} \models \Gamma$인 모든 $\Gamma$에서
   $$
   \begin{gathered}
   n \in B \text{인 것은 정확히} \\
   \sigma(n) \in \Theta_\Gamma \text{일 때이다.}
   \end{gathered}
   $$
   $\sigma$는 $\Gamma$에 관계없이 하나로 잡을 수 있다.
2. (정리 전체) $\Gamma \subseteq \mathrm{Sent}_{L_A}$가 결정가능하고 $\mathfrak{N} \models \Gamma$이면 $\Theta_\Gamma$는 다대일로 완전하다. $\mathsf{Q} \subseteq \Gamma$가 아니어도 된다.
3. (두 경우) $\Theta_{\mathsf{Q}}$와 $\Theta_\emptyset$은 다대일로 완전하다.
:::

:::english
Many-one completeness is as in "many-one complete computably enumerable set", computably enumerable sets are as in "computably enumerable set", and primitive recursive functions are as in "primitive recursive function". Robinson arithmetic $\mathsf{Q}$ is as in "Robinson arithmetic", $L_A$ and the standard model $\mathfrak{N}$ are as in (4) of "structure for a language", and $\mathrm{Sent}_{L_A}$ is as in "free variables and sentences". That every element of $\Gamma$ is true in $\mathfrak{N}$, written $\mathfrak{N} \models \Gamma$, is as in "satisfaction depends only on the values of the free variables". The set of all theorems and decidable sets of sentences are as in "decidable sets of axioms and their theorems", $\Theta_\Gamma$ is as in "the theorems of a decidable set of axioms deciding every sentence are decidable", and Gödel numbers are as in "Gödel numbering of strings".

The following hold.

1. (Translating into sentences) If $B$ is computably enumerable, then there is a $1$-place primitive recursive function $\sigma$ such that for every number $n$, $\sigma(n)$ is the Gödel number of an $L_A$-sentence, and for every $\Gamma$ with $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$ and $\mathfrak{N} \models \Gamma$, $n \in B$ exactly when $\sigma(n) \in \Theta_\Gamma$. One $\sigma$ can be chosen for all such $\Gamma$.
2. (All theorems) If $\Gamma \subseteq \mathrm{Sent}_{L_A}$ is decidable and $\mathfrak{N} \models \Gamma$, then $\Theta_\Gamma$ is many-one complete. It is not required that $\mathsf{Q} \subseteq \Gamma$.
3. (Two cases) $\Theta_{\mathsf{Q}}$ and $\Theta_\emptyset$ are many-one complete.
:::

## 직관

"이 문장은 증명되는가"라는 물음은 "이 계산은 멈추는가"라는 물음만큼 어렵고, 그보다 더 어렵지도 않습니다. 증명은 하나씩 살펴보면 언젠가 찾아지므로 정리 전체는 계산 가능 열거 집합입니다. 이것이 더 어렵지 않다는 쪽입니다. 거꾸로 "$n$의 증인이 있다"를 산술의 문장으로 적으면, 증인이 정말 있을 때 $\mathsf{Q}$는 그 증인을 넣은 문장을 증명하고 거기서 "있다"를 끌어냅니다. 이것이 적어도 그만큼 어렵다는 쪽입니다.

증인이 없을 때 그 문장이 도출되지 않는다는 것은 표준 모형에서 나옵니다. $\Gamma$의 문장이 모두 $\mathfrak{N}$에서 참이면 $\Gamma$는 거짓인 문장을 도출하지 않습니다. 그래서 가정에 $\mathfrak{N} \models \Gamma$가 있습니다.

$\mathsf{Q}$의 공리는 여덟 개뿐이므로 모두 한 문장 $E_{\mathsf{Q}}$로 묶어 "$E_{\mathsf{Q}}$이면 $A$이다"의 앞에 넣을 수 있습니다. 그러면 공리가 하나도 없어도 같은 물음을 던질 수 있습니다. 논리만으로 증명되는 문장을 가려내는 일이 이미 정지 문제만큼 어렵습니다.

## 증명

:::idea
$B$의 증인 관계 $R$을 $\mathsf{Q}$에서 표현하는 논리식 앞에 "$\exists x_2$"를 붙이고 $x_1$에 숫자항을 넣는다. $\mathsf{Q}$를 품지 않는 $\Gamma$는 $\mathsf{Q}$의 공리를 가정으로 옮겨 다룬다.
:::

:::hint
$n \in B$이면 증인 $m$을 넣은 문장이 $\Gamma$에서 도출된다. $n \notin B$이면 $\exists x_2$로 시작하는 문장이 $\mathfrak{N}$에서 거짓이다.
:::

:::proof
$\vdash$는 $\vdash_{L_A}$이고, 이것과 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이고, 숫자항을 넣기와 $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. $\operatorname{num}$, $\operatorname{Sb}$는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 것이고 이 항목을 "NS"로 줄인다. $\operatorname{conc}$은 [[code-of-finite-sequence|유한열의 부호]]의 것이다.

**(1)** $B = \{n : \exists m\, R(n, m)\}$인 $2$자리 재귀 관계 $R$을 잡는다. [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $R$을 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $P$가 있다. $\operatorname{FV}(P) \subseteq \{x_1, x_2\}$이므로 $E = \exists x_2\, P$로 두면 $\operatorname{FV}(E) \subseteq \{x_1\}$이고, 𝖰 에서 표현가능한 함수와 관계의 (1)의 (i)에 의해 $E(\underline{n})$은 $L_A$-문장이다.
$$
\sigma(n) = \operatorname{Sb}(\ulcorner E \urcorner, 12, \operatorname{num}(n))
$$
으로 둔다. NS의 (2), (4)와 원시 재귀 함수의 (4)에 의해 $\sigma$는 원시 재귀 함수이다($\ulcorner E \urcorner$와 $12$는 상수함수로 넣는다. [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)). $\operatorname{sc}(x_1) = 12$이므로(기호열의 괴델 수의 (1)의 (ii)) NS의 (4)에 의해 $\sigma(n) = \ulcorner E(\underline{n}) \urcorner$이다. 괴델 수가 같은 기호열은 같으므로(기호열의 괴델 수의 (2)의 (i)) $\sigma(n) \in \Theta_\Gamma$인 것은 정확히 $\Gamma \vdash E(\underline{n})$일 때이다.

$\Gamma$가 진술의 조건을 만족한다고 하자.

$n \in B$이면 $R(n, m)$인 수 $m$이 있다. 재귀 함수는 𝖰 에서 표현가능하다의 (3)의 (ii)에 의해 $\Gamma \vdash P(\underline{n}, \underline{m})$이다. 𝖰 에서 표현가능한 함수와 관계의 (1)을 $k = 1$로 쓰면 (i)에 의해 $P(\underline{n}, \underline{m}) = P(\underline{n})(\underline{m}/x_2)$이고 (ii)에 의해 $E(\underline{n}) = \exists x_2\, P(\underline{n})$이다. 따라서 1차 논리의 도출 가능과 무모순의 (7)의 (vii)에 의해 $\Gamma \vdash E(\underline{n})$이다.

거꾸로 $\Gamma \vdash E(\underline{n})$이면 로빈슨 산술의 (3)에 의해 $\mathfrak{N} \models E(\underline{n})$이다. [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 (4)에 의해 $E$는 $B$를 $\mathfrak{N}$에서 정의하므로 $n \in B$이다.

**(2)** $\Gamma$가 결정가능하므로 결정가능한 공리 집합과 정리 전체의 (5)에 의해 $\Theta_\Gamma$는 계산 가능 열거 집합이다. $B$를 아무 계산 가능 열거 집합이라 하고 $\sigma$를 (1)의 함수라 하자. 로빈슨 산술의 (2)에 의해 $\mathfrak{N} \models \Gamma \cup \mathsf{Q}$이므로 (1)을 $\Gamma \cup \mathsf{Q}$에 쓸 수 있다.

$E_{\mathsf{Q}}$는 [[theories-consistent-with-q-are-undecidable|𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 것이고
$$
\sigma'(n) = \operatorname{conc}(\operatorname{conc}(19, \ulcorner E_{\mathsf{Q}} \urcorner), \sigma(n))
$$
으로 둔다. NS의 (1)에 의해 $\sigma'$은 원시 재귀 함수이고 $\sigma'(n) = \ulcorner (E_{\mathsf{Q}} \to E(\underline{n})) \urcorner$이다. 𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다의 (1)에 의해 $\Gamma \vdash (E_{\mathsf{Q}} \to E(\underline{n}))$인 것은 정확히 $\Gamma \cup \mathsf{Q} \vdash E(\underline{n})$일 때이고, (1)에 의해 이것은 정확히 $n \in B$일 때이다. 따라서 $\sigma'(n) \in \Theta_\Gamma$인 것은 정확히 $n \in B$일 때이고, $\sigma'$은 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 재귀 함수이므로 $B$를 $\Theta_\Gamma$로 다대일로 환원한다([[many-one-reduction|다대일 환원]]).

**(3)** $\mathsf{Q}$와 $\emptyset$은 유한집합이므로 결정가능한 공리 집합과 정리 전체의 (4)에 의해 결정가능하다. $\mathfrak{N} \models \mathsf{Q}$이고(로빈슨 산술의 (2)) $\mathfrak{N} \models \emptyset$이므로 (2)를 쓴다.
:::

## 예시와 반례

:::example[합성수를 𝖰 의 문장으로]
$B$를 $2$ 이상인 두 수의 곱으로 쓸 수 있는 수 전체라 합시다. $R(n, m)$을 "$2 \le \operatorname{left}(m)$이고 $2 \le \operatorname{right}(m)$이고 $n = \operatorname{left}(m) \cdot \operatorname{right}(m)$"으로 두면 $B = \{n : \exists m\, R(n, m)\}$입니다. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것입니다. (1)의 $\sigma(6)$은 "$6$의 증인이 있다"는 뜻의 문장의 괴델 수이고, $6 = 2 \cdot 3$이므로 $m = \operatorname{pair}(2, 3)$이 증인이 되어 $\mathsf{Q}$에서 도출됩니다. $\sigma(7)$에 해당하는 문장은 $\mathsf{Q}$에서 도출되지 않습니다. 증명이 말해 주는 것은 여기까지이고, 그 부정이 도출된다고는 말하지 않습니다.
:::

:::counterexample[모순인 공리 집합]
(2)에서 $\mathfrak{N} \models \Gamma$를 뺄 수 없습니다. $\Gamma = \mathsf{Q} \cup \{\bot\}$은 유한집합이므로 결정가능하지만 모순인 집합이어서, [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 (2)에 의해 $\Theta_\Gamma$는 모든 $L_A$-문장의 괴델 수 전체이고 결정가능 집합입니다. [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 (2)에 의해 $\Theta_\Gamma$는 다대일로 완전하지 않습니다.
:::

:::counterexample[참인 문장 전체]
(2)에서 $\Gamma$가 결정가능하다는 조건도 뺄 수 없습니다. $\mathfrak{N}$에서 참인 $L_A$-문장 전체를 $\Gamma_{\mathfrak{N}}$이라 하면 $\mathsf{Q} \subseteq \Gamma_{\mathfrak{N}}$이고 [[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (3)에 의해 $\Gamma_{\mathfrak{N}}$의 정리 전체는 $\Gamma_{\mathfrak{N}}$ 자신입니다. [[halting-problem|정지 문제]]의 정지 집합 $\mathrm{K}$를 $B$로 하여 (1)을 쓰고, $\sigma(n)$을 괴델 수로 갖는 문장을 $A_n$이라 합시다. $n \notin \mathrm{K}$인 것은 정확히 $A_n$이 $\mathfrak{N}$에서 거짓일 때, 곧 $\neg A_n \in \Gamma_{\mathfrak{N}}$일 때입니다. 그래서 $n$을 $\operatorname{conc}(7, \sigma(n)) = \ulcorner \neg A_n \urcorner$으로 보내는 함수가 $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 $\Theta_{\Gamma_{\mathfrak{N}}}$으로 환원하고, [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 다대일 환원의 (4)에 의해 $\Theta_{\Gamma_{\mathfrak{N}}}$은 계산 가능 열거 집합이 아닙니다. (1)은 이 $\Gamma_{\mathfrak{N}}$에도 쓸 수 있으므로, 모든 계산 가능 열거 집합이 환원되지만 다대일로 완전한 계산 가능 열거 집합은 아닙니다.
:::

## 확인 질문

:::check[(2)에서 𝖰 의 결정 불가능성이 다시 나오는가?]
나옵니다. 다대일로 완전한 집합은 결정가능 집합이 아니므로(다대일로 완전한 계산 가능 열거 집합의 (2)) $\Theta_{\mathsf{Q}}$와 $\Theta_\emptyset$은 결정가능 집합이 아닙니다. (2)는 여기에 더해, 정지 집합을 포함한 모든 계산 가능 열거 집합이 이 둘로 옮겨진다고 말합니다.
:::

:::check[같은 σ 로 𝖰 와 ∅ 을 함께 다룰 수 없는 까닭은 무엇인가?]
(1)의 증명에서 $\sigma(n)$은 $E(\underline{n})$의 괴델 수이고, 그 증명은 $n \in B$이면 $\Gamma$가 $P(\underline{n}, \underline{m})$을 도출한다는 데서 $\mathsf{Q} \subseteq \Gamma$를 씁니다. $\Gamma = \emptyset$이면 논리만으로 도출해야 하는데, 증인이 있다는 산술의 사실은 공리 없이는 나오지 않을 수 있습니다. 예를 들어 $B = \mathbb{Z}_{\ge 0}$이고 $P$가 $\neg\, \dot{0} \doteq \dot{s}\, \dot{0}$이면 $P$는 모든 $\langle n, m \rangle$에서 참인 관계를 $\mathsf{Q}$에서 표현하지만, 정의역의 원소가 하나뿐인 $L_A$-구조에서는 $P$도 $\exists x_2\, P$도 거짓이므로 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $E(\underline{n})$은 $\emptyset$에서 도출되지 않습니다. 그래서 $\mathsf{Q}$의 공리를 가정으로 붙인 $\sigma'$을 씁니다.
:::
