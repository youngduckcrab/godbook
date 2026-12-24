---
title: 𝔑 에서 정의가능한 관계
title_en: Relations Definable in the Standard Model
aliases: [정의가능한 관계, 산술에서 정의가능한 집합, 산술적으로 정의가능, 표준 모형에서 정의가능, definable relation, definable in N, arithmetically definable]
kind: definition
field: logic-foundations
msc: ["03F40", "03D25"]
level: undergrad
summary: 산술의 논리식 A 가 모든 수의 열 n⃗ 에서 "R(n⃗) 인 것은 정확히 A(n̲⃗) 가 표준 모형 𝔑 에서 참일 때"를 만족하면 A 가 관계 R 를 𝔑 에서 정의한다고 한다. 𝖰 에서 R 를 표현하는 논리식은 R 를 정의하고, 정의가능한 관계는 여집합, 교집합, 합집합과 한 자리를 ∃ 로 없애는 것에 닫혀 있으므로, 계산 가능 열거 집합과 결정가능한 공리 집합의 정리의 괴델 수 전체도 정의가능하다.
requires: [representable-function-and-relation, recursive-functions-are-representable-in-q, robinson-arithmetic, nonstandard-model-of-arithmetic, structure-for-a-language, substitution-of-closed-terms, free-variables-and-sentences, satisfaction-depends-on-free-variables, substitution-lemma, primitive-recursive-relation, decidable-set-and-relation, computably-enumerable-set, axiomatizable-theory, halting-problem, kleene-t-predicate, basic-facts-provable-in-q, term-and-first-order-formula]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Undefinability of Truth 절, 정의, Lemma 두 개와 그 증명, 연습문제, content/incompleteness/incompleteness-provability/tarski-thm.tex:13–76"
    checked: original
    note: "정의는 출처 22–28행 'A relation R(x_1, …, x_k) of natural numbers is definable in N if and only if there is a formula A(x_1, …, x_k) in the language of arithmetic such that for every n_1, …, n_k, R(n_1, …, n_k) if and only if N ⊨ A(n̄_1, …, n̄_k).' 이다. 이 항목은 A 의 자유변수가 x_1, …, x_k 가운데 있다는 것을 정의에 적는다. 출처는 정의가능이 참인 문장 전체 TA 에서 표현가능한 것과 같은 말이라고 적는다(30–35행). (2)는 출처 Lemma 'Every computable relation is definable in N'(37–39행)이고, 출처의 증명은 'It is easy to check that the formula representing a relation in Q defines the same relation in N.'(42–43행)이며, 이 항목은 그것을 로빈슨 산술 항목의 (3)으로 보인다. 출처 Lemma 'The halting relation is definable in N'(50–52행)은 클리니 표준형의 T 를 정의하는 D_T 로 ∃s D_T(e, x, s) 꼴이 정지 관계를 정의한다고 보이고(54–71행), 70행은 앞 줄의 ē 자리에 변수 z 를 적는다. 이 항목은 그 논법을 (3)의 ∃ 로 없애기와 (4)의 계산 가능 열거 집합으로 진술하고, 반례 '정의가능하지만 결정가능하지 않은 집합'이 정지 관계와 정지 집합을 다룬다. 출처의 연습문제(73–76행)는 𝖰 에서 도출되는 문장의 괴델 수 전체가 정의가능함을 보이라는 것이고, (4)의 둘째 문장의 Γ = 𝖰 인 경우이다. 이 절은 정의가능한 관계가 논리 연산에 닫혀 있다는 것을 명제로 두지 않고, 정지 관계의 증명에서 ∃ 로 자리를 없애는 것만 쓴다."
  - ref: open-logic-project-text
    loc: "Theories and Their Models 장, Expressing Relations in a Structure 절, 정의, 예, 연습문제, content/first-order-logic/models-theories/expressing-relations.tex:42–119"
    checked: original
    note: "출처는 할당으로 '논리식이 구조에서 관계를 표현한다(expresses)'를 정의하고(42–53행), 𝔑 에서 v_1 < v_2 ∨ v_1 = v_2 가 ≤ 관계를 표현한다는 것을 예로 든다(55–67행). 예시 '작거나 같다는 관계'는 그 첫 예와 같은 논리식이다. 출처의 연습문제(80–88행)는 '사이에 있다', '나눈다', '소수이다'를 정의하는 L_A 의 논리식을 찾으라는 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(로서 정리의 n = 0 경우를 출처와 대조, 참인 산술의 두 따름을 괴델 (4)(5)에서 따라감)"
---

:::statement
$L_A$, $\mathbb{Z}_{\ge 0}$, 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이며, 문장의 참 $\mathfrak{M} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 숫자항을 넣기 $A(\underline{\vec{n}})$, $A(\underline{\vec{n}}, t)$와 $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. $k$자리 관계와 $R(\vec{n})$은 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, 재귀 관계와 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이다. 정리 전체 $\operatorname{Thm}(\Gamma)$, 결정가능한 문장 집합, $2$자리 관계 $W_\Gamma$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. 아래에서 $k \ge 0$은 정수이고 $\vec{n} = \langle n_1, \dots, n_k \rangle$은 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$의 원소이다.

**𝔑 에서 정의가능한 관계.** $R$이 $k$자리 관계이고 $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_k\}$인 $L_A$-논리식이라 하자. 모든 $\vec{n}$에서 $R(\vec{n})$인 것이 정확히 $\mathfrak{N} \models A(\underline{\vec{n}})$일 때 $A$가 $R$을 **$\mathfrak{N}$에서 정의한다**(defines $R$ in $\mathfrak{N}$)고 하고, 그런 $L_A$-논리식이 있을 때 $R$이 **$\mathfrak{N}$에서 정의가능하다**(definable in $\mathfrak{N}$)고 한다.

$X \subseteq \mathbb{Z}_{\ge 0}$에 대해서는 $1$자리 관계 $\{\langle n \rangle : n \in X\}$를 정의하는 $L_A$-논리식, 곧 $\operatorname{FV}(B) \subseteq \{x_1\}$이고 모든 수 $n$에서 $n \in X$인 것이 정확히 $\mathfrak{N} \models B(\underline{n}/x_1)$일 때인 $L_A$-논리식 $B$를 $X$를 **$\mathfrak{N}$에서 정의하는** 논리식이라 하고, 그런 $B$가 있을 때 $X$가 **$\mathfrak{N}$에서 정의가능하다**고 한다.

다음이 성립한다.

1. (숫자항으로 읽는 참) $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_k\}$인 $L_A$-논리식 $A$에서 $A(\underline{\vec{n}})$은 $L_A$-문장이다. 변수 $x$와 $\operatorname{FV}(C) \subseteq \{x\}$인 $L_A$-논리식 $C$에서, $\mathfrak{N} \models \exists x C$인 것은 정확히 어떤 수 $m$에서 $\mathfrak{N} \models C(\underline{m}/x)$일 때이고, $\mathfrak{N} \models \forall x C$인 것은 정확히 모든 수 $m$에서 $\mathfrak{N} \models C(\underline{m}/x)$일 때이다.
2. (표현하면 정의한다) $B$가 $k$자리 관계 $R$을 $\mathsf{Q}$에서 표현하면 $B$는 $R$을 $\mathfrak{N}$에서 정의한다. 그래서 재귀 관계는 모두 $\mathfrak{N}$에서 정의가능하고, 결정가능 집합도 모두 $\mathfrak{N}$에서 정의가능하다.
3. (논리 연산) $A$, $B$가 $k$자리 관계 $R$, $S$를 각각 $\mathfrak{N}$에서 정의한다고 하자. $\neg A$는 여집합 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}} - R$을, $(A \land B)$는 $R \cap S$를, $(A \lor B)$는 $R \cup S$를 $\mathfrak{N}$에서 정의한다. 또 $A$가 $(k+1)$자리 관계 $R$을 $\mathfrak{N}$에서 정의하면, $R(\vec{n}, m)$인 수 $m$이 있는 $\vec{n}$ 전체의 $k$자리 관계를 $\exists x_{k+1} A$가 $\mathfrak{N}$에서 정의한다.
4. (계산 가능 열거 집합) 계산 가능 열거 집합은 모두 $\mathfrak{N}$에서 정의가능하다. 더 자세히, $B$가 $2$자리 재귀 관계 $R$을 $\mathsf{Q}$에서 표현하면 $\exists x_2\, B$는 $\{x : \exists y\, R(x, y)\}$를 $\mathfrak{N}$에서 정의한다. 특히 $\Gamma \subseteq \mathrm{Sent}_{L_A}$가 결정가능하고 $P$가 $W_\Gamma$를 $\mathsf{Q}$에서 표현하면 $\exists x_2\, P$는 $\{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\}$를 $\mathfrak{N}$에서 정의한다. 여기서 $\ulcorner A \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다.
:::

:::english
An $L_A$-formula $A$ with free variables among $x_1, \dots, x_k$ **defines** the $k$-ary relation $R$ in $\mathfrak{N}$ if for all $\vec{n}$, $R(\vec{n})$ holds exactly when $\mathfrak{N} \models A(\underline{\vec{n}})$; $R$ is **definable in $\mathfrak{N}$** if some formula defines it, and likewise for sets of numbers. (1) For $C$ with free variables among $x$, $\mathfrak{N} \models \exists x C$ iff $\mathfrak{N} \models C(\underline{m}/x)$ for some $m$, and similarly for $\forall$. (2) A formula representing $R$ in $\mathsf{Q}$ defines $R$ in $\mathfrak{N}$; so every recursive relation is definable. (3) Definable relations are closed under complement, intersection, union and existential projection. (4) Every computably enumerable set is definable; in particular, for a decidable $\Gamma$, $\exists x_2\, P$ defines the set of Gödel numbers of theorems of $\Gamma$ when $P$ represents $W_\Gamma$.
:::

## 직관

$\mathsf{Q}$에서의 표현은 "도출된다"로 말하고, 정의는 "$\mathfrak{N}$에서 참이다"로 말합니다. $\mathsf{Q}$에서 도출되는 문장은 모두 $\mathfrak{N}$에서 참이므로 표현은 정의보다 강한 조건입니다. 표현하는 논리식은 관계가 성립할 때와 성립하지 않을 때 모두 $\mathsf{Q}$의 도출을 요구하지만, 정의하는 논리식은 $\mathfrak{N}$에서 참인지만 맞으면 됩니다. 그래서 정의가능한 관계는 $\exists$로 자리를 없애는 것에 닫혀 있습니다. "어떤 $m$이 있다"는 $\mathfrak{N}$에서 그대로 참과 거짓이 정해지지만, 그런 $m$이 없을 때 $\mathsf{Q}$가 그 부정을 도출한다는 보장은 없습니다. 그 결과 결정가능하지 않은 정지 집합도 정의가능합니다.

## 증명

:::idea
(1)은 $\mathfrak{N}$의 원소가 모두 숫자항의 값이라는 것과 대입 보조정리이다. (2)는 $\mathsf{Q}$에서 도출된 것은 참이고 부정이 도출된 것은 거짓이라는 것이다. (3)은 연결사와 양화사의 참의 정의에 (1)을 쓴 것이고, (4)는 (2)와 (3)을 합친 것이다.
:::

:::proof
**(1)** [[substitution-of-closed-terms|닫힌 항의 대입]]의 (3)을 $k$번 쓰면 $\operatorname{FV}(A(\underline{\vec{n}})) = \operatorname{FV}(A) - \{x_1, \dots, x_k\} = \emptyset$이다. $C$에 대해서는, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)(iii)에 의해 $\mathfrak{N} \models \exists x C$인 것은 정확히 어떤 $m \in \mathbb{Z}_{\ge 0}$과 할당 $s$에서 $\mathfrak{N} \models C[s[m/x]]$일 때이다. [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)에 의해 $\underline{m}^{\mathfrak{N}} = m$이므로 [[substitution-lemma|대입 보조정리]]의 (3)에 의해 이것은 정확히 $\mathfrak{N} \models C(\underline{m}/x)$일 때이다. $\forall$은 같은 항목의 (5)(ii)로 같게 보인다.

**(2)** $R(\vec{n})$이면 표현의 정의에 의해 $\mathsf{Q} \vdash_{L_A} B(\underline{\vec{n}})$이고, (1)에 의해 이것은 $L_A$-문장이므로 [[robinson-arithmetic|로빈슨 산술]]의 (3)($\Gamma = \mathsf{Q}$)에 의해 $\mathfrak{N} \models B(\underline{\vec{n}})$이다. $R(\vec{n})$이 아니면 $\mathsf{Q} \vdash_{L_A} \neg B(\underline{\vec{n}})$이므로 같은 (3)의 둘째 문장에 의해 $\mathfrak{N} \not\models B(\underline{\vec{n}})$이다. 그래서 $B$는 $R$을 정의한다. 재귀 관계는 [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $\mathsf{Q}$에서 표현가능하므로 정의가능하다. $X$가 결정가능 집합이면 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)에 의해 $1$자리 관계 $\{\langle n \rangle : n \in X\}$가 재귀 관계이므로 $X$는 정의가능하다.

**(3)** $\operatorname{FV}(\neg A)$, $\operatorname{FV}((A \land B))$, $\operatorname{FV}((A \lor B))$는 $\{x_1, \dots, x_k\}$의 부분집합이고, [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (1)(ii)에 의해 $(\neg A)(\underline{\vec{n}}) = \neg\, A(\underline{\vec{n}})$, $(A \ast B)(\underline{\vec{n}}) = (A(\underline{\vec{n}}) \ast B(\underline{\vec{n}}))$($\ast$는 $\land$나 $\lor$)이다. (1)에 의해 $A(\underline{\vec{n}})$과 $B(\underline{\vec{n}})$은 $L_A$-문장이므로 만족은 자유변수의 값으로 정해진다의 (4)(ii), (iii)에 의해 $\mathfrak{N} \models \neg\, A(\underline{\vec{n}})$인 것은 정확히 $R(\vec{n})$이 아닐 때이고, $\mathfrak{N} \models (A(\underline{\vec{n}}) \land B(\underline{\vec{n}}))$인 것은 정확히 $R(\vec{n})$이고 $S(\vec{n})$일 때이며, $\lor$도 같다.

$A$가 $(k+1)$자리 관계 $R$을 정의하면 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$이므로 $\operatorname{FV}(\exists x_{k+1} A) \subseteq \{x_1, \dots, x_k\}$이다. 표현가능한 함수와 관계의 (1)(ii)와 (1)(i)에 의해 $(\exists x_{k+1} A)(\underline{\vec{n}}) = \exists x_{k+1}\, A(\underline{\vec{n}})$이고, $\operatorname{FV}(A(\underline{\vec{n}})) \subseteq \{x_{k+1}\}$이며, 수 $m$에서 $A(\underline{\vec{n}})(\underline{m}/x_{k+1}) = A(\underline{\vec{n}}, \underline{m})$이다. (1)에 의해 $\mathfrak{N} \models \exists x_{k+1}\, A(\underline{\vec{n}})$인 것은 정확히 어떤 $m$에서 $\mathfrak{N} \models A(\underline{\vec{n}}, \underline{m})$일 때이고, $A$가 $R$을 정의하므로 이것은 정확히 어떤 $m$에서 $R(\vec{n}, m)$일 때이다.

**(4)** $B$가 $2$자리 재귀 관계 $R$을 $\mathsf{Q}$에서 표현하면 (2)에 의해 $B$는 $R$을 정의하고, (3)($k = 1$)에 의해 $\exists x_2\, B$는 $\{\langle x \rangle : \exists y\, R(x, y)\}$를 정의한다. 계산 가능 열거 집합의 정의에 의해 계산 가능 열거 집합은 이런 꼴이고, $R$은 재귀 함수는 𝖰 에서 표현가능하다의 (2)에 의해 $\mathsf{Q}$에서 표현가능하므로 그런 $B$가 있다. $\Gamma$가 결정가능하면 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에 의해 $W_\Gamma$는 재귀 관계이고 $\{\ulcorner A \urcorner : A \in \operatorname{Thm}(\Gamma)\} = \{a : \exists d\, W_\Gamma(a, d)\}$이므로, 앞 문장을 $R = W_\Gamma$, $B = P$에 쓴다.
:::

## 예시와 반례

:::example[작거나 같다는 관계]
$A = (x_1 \mathrel{\dot{<}} x_2 \lor x_1 \doteq x_2)$는 $m \le n$인 $\langle m, n \rangle$ 전체의 $2$자리 관계를 $\mathfrak{N}$에서 정의합니다. $A(\underline{m}, \underline{n}) = (\underline{m} \mathrel{\dot{<}} \underline{n} \lor \underline{m} \doteq \underline{n})$이고, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)과 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathfrak{N} \models \underline{m} \mathrel{\dot{<}} \underline{n}$인 것은 정확히 $m < n$일 때이고, $\mathfrak{N} \models \underline{m} \doteq \underline{n}$인 것은 정확히 $m = n$일 때입니다. (3)의 합집합에 의해 $A$가 그 관계를 정의합니다. 이 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)에 의해 원시 재귀이므로 (2)로도 정의가능하다는 것을 알지만, (2)는 정의하는 논리식을 이렇게 짧게 적어 주지 않습니다.
:::

:::counterexample[정의가능하지만 결정가능하지 않은 집합]
[[halting-problem|정지 문제]]의 정지 집합 $\mathrm{K}$를 봅시다. 같은 항목의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합이므로 이 항목의 (4)에 의해 $\mathfrak{N}$에서 정의가능하고, 정지 문제의 (2)에 의해 $\mathrm{K}$는 결정가능 집합이 아닙니다. 정지 관계 $\mathrm{H}$도 같습니다. [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀인 $3$자리 관계이므로 이 항목의 (2)에 의해 정의가능하고, 정지 문제의 (1)에 의해 $\mathrm{H}(e, x)$인 것은 정확히 $\mathrm{T}_1(e, x, s)$인 $s$가 있을 때이므로, $\mathrm{T}_1$을 정의하는 $A$에서 $\exists x_3 A$가 (3)에 의해 $\mathrm{H}$를 정의합니다. 정지 문제의 (3)에 의해 $\mathrm{H}$는 재귀 관계가 아닙니다. 그래서 (2)의 거꾸로, 곧 "$\mathfrak{N}$에서 정의가능하면 재귀 관계이다"는 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_{\ge 0} - \mathrm{K}$는 정의가능한가? 결정가능한가?]
정의가능합니다. $B$가 $\mathrm{K}$를 정의하면 (3)에 의해 $\neg B$가 여집합을 정의합니다. 하지만 결정가능하지는 않습니다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)에 의해 결정가능 집합의 여집합은 결정가능하므로, $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 결정가능하면 $\mathrm{K} = \mathbb{Z}_{\ge 0} - (\mathbb{Z}_{\ge 0} - \mathrm{K})$도 결정가능해져 [[halting-problem|정지 문제]]의 (2)와 어긋납니다.
:::

:::check[정의에서 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_k\}$라는 조건은 왜 필요한가?]
$A$에 $x_1, \dots, x_k$ 밖의 변수가 자유롭게 나오면 $A(\underline{\vec{n}})$이 문장이 아니고, $\mathfrak{N} \models A(\underline{\vec{n}})$은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (3)이 문장에만 정한 "참"이므로 뜻이 없습니다. 예컨대 $k = 1$, $A = (x_1 \doteq x_2)$이면 $A(\underline{n}/x_1) = (\underline{n} \doteq x_2)$는 할당에 따라 만족되기도 하고 안 되기도 합니다.
:::
