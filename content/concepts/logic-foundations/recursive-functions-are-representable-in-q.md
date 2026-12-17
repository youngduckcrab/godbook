---
title: 재귀 함수는 𝖰 에서 표현가능하다
title_en: Recursive Functions Are Representable in Q
aliases: [재귀 함수의 표현가능성, 재귀 관계의 표현가능성, 계산 가능한 함수는 표현가능하다, recursive functions are representable, computable functions are representable in Q]
kind: theorem
field: logic-foundations
msc: ["03F30", "03D20"]
level: undergrad
summary: 재귀 함수는 모두 로빈슨 산술 𝖰 에서 표현가능하고, 재귀 관계도 모두 𝖰 에서 표현가능하다. 재귀 함수는 덧셈, 곱셈, 같음의 특성함수에서 합성과 정칙 최소화만으로 만들어지고, 그 둘이 표현가능성을 지키기 때문이다. 𝖰 를 품는 문장의 집합에서도 같은 논리식이 같은 것을 도출한다.
requires: [representable-function-and-relation, class-c-functions, composition-and-minimization-preserve-representability, partial-recursive-function, decidable-set-and-relation, robinson-arithmetic, basic-facts-provable-in-q, derivability-first-order, substitution-of-closed-terms, free-variables-and-sentences, nonstandard-model-of-arithmetic, primitive-recursive-relation]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Introduction 절, Theorem representable-iff-comp, content/incompleteness/representability-in-q/introduction.tex:91–94; Computable Functions are Representable in Q 절, 정리와 그 증명, 설명, content/incompleteness/representability-in-q/comp-representable.tex:12–57; Representing Relations 절, Theorem representing-rels 와 그 증명, content/incompleteness/representability-in-q/representing-relations.tex:24–56; Theories and Computability 장, Consistent Extensions of Q are Undecidable 절, content/incompleteness/theories-computability/extensions-of-q-not-decidable.tex:55–58; Incompleteness and Provability 장, The First Incompleteness Theorem 절, content/incompleteness/incompleteness-provability/first-incompleteness-thm.tex:31–46"
    checked: original
    note: "(1)은 출처 comp-representable.tex:12–14 의 정리 'Every computable function is representable in Q' 이다. 출처는 증명에서 'using the Church--Turing Thesis, let's say that a function is computable iff it is general recursive'(17–18행)라 정하고 일반 재귀 함수가 표현가능하다는 것을 보인다. 이 항목은 '계산 가능하다' 를 재귀 함수로 정의한 이 강의의 뜻으로 진술하고, class-c-functions 의 (3)(재귀 함수 전체가 C 와 같다)과 composition-and-minimization-preserve-representability 의 (5)를 잇는다. 출처 introduction.tex:91–94 의 Theorem representable-iff-comp 'A function is representable in Q if and only if it is computable' 의 한쪽 방향이 (1)이고, 다른 방향은 representable-implies-recursive 이다. (2)는 출처 representing-relations.tex:24–27 의 Theorem representing-rels 'A relation is representable in Q if and only if it is computable' 의 한쪽 방향이다. 출처는 그 증명(38–55행)에서 χ_R 을 표현하는 A_{χ_R}(x_0, …, x_k, y) 의 y 자리에 숫자항 1 을 넣은 A_{χ_R}(x_0, …, x_k, \\num{1}) 으로 R 을 표현하고, 이 항목은 representable-function-and-relation 의 (4)(i)의 논리식 ∃x_{k+1}(A ∧ x_{k+1} ≐ 1̄) 을 쓴다. (3)은 출처가 extensions-of-q-not-decidable.tex:57 과 first-incompleteness-thm.tex:44 에서 Q 다음에 '(and hence' T ')' 를 덧붙여 Q 를 품는 이론 T 로 넘어가는 단계를 진술한 것이다. 출처는 정리 뒤의 설명(comp-representable.tex:40–57)에서도 'any theory extending Q (or in which one can interpret Q) can represent the computable functions'(44–46행)라고 적는다. (3)과 같은 내용이고, 출처는 그것을 'it is not hard to see' 라고만 적는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 representable-comp 의 (s)_1 에 숫자항 표시가 빠진 것을 원문으로 확인하고 증인 논법을 통독"
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. $\operatorname{FV}$와 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, $\vdash_L$과 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 숫자항을 넣기 $A(\underline{\vec{n}})$, $A(\underline{\vec{n}}, t)$와 함수와 관계의 $\mathsf{Q}$에서의 표현, 표현가능은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이며, $k$자리 관계와 특성함수 $\chi_R$은 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 아래에서 $k \ge 0$이고 $\vec{n} \in (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$이며, $\vdash$는 $\vdash_{L_A}$이다.

다음이 성립한다.

1. (함수) $k$자리 재귀 함수는 모두 $\mathsf{Q}$에서 표현가능하다.
2. (관계) $k$자리 재귀 관계는 모두 $\mathsf{Q}$에서 표현가능하다. 더 자세히, $L_A$-논리식 $A$가 $\chi_R$을 $\mathsf{Q}$에서 표현하면 $\exists x_{k+1}\, (A \land x_{k+1} \doteq \underline{1})$이 $R$을 $\mathsf{Q}$에서 표현한다.
3. ($\mathsf{Q}$를 품는 집합) $\Gamma$가 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$인 집합이라 하자.
   - (i) $A$가 $k$자리 함수 $f$를 $\mathsf{Q}$에서 표현하고 $u = f(\vec{n})$이면 $\Gamma \vdash A(\underline{\vec{n}}, \underline{u})$이고 $\Gamma \vdash \forall x_{k+1}\, (A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})$이다. 또 닫힌 $L_A(\mathfrak{a})$-항 $t$에서 $\Gamma \vdash A(\underline{\vec{n}}, t)$인 것은 정확히 $\Gamma \vdash t \doteq \underline{u}$일 때이다.
   - (ii) $B$가 $k$자리 관계 $R$을 $\mathsf{Q}$에서 표현하면, $R(\vec{n})$이면 $\Gamma \vdash B(\underline{\vec{n}})$이고 $R(\vec{n})$이 아니면 $\Gamma \vdash \neg B(\underline{\vec{n}})$이다.
:::

:::english
(1) Every recursive function is representable in $\mathsf{Q}$. (2) Every recursive relation is representable in $\mathsf{Q}$; if $A$ represents $\chi_R$, then $\exists x_{k+1}\,(A \land x_{k+1} \doteq \underline{1})$ represents $R$. (3) If $\mathsf{Q} \subseteq \Gamma$, a formula representing a function or a relation in $\mathsf{Q}$ derives the same sentences from $\Gamma$; moreover $\Gamma \vdash A(\underline{\vec{n}}, t)$ iff $\Gamma \vdash t \doteq \underline{f(\vec{n})}$.
:::

## 직관

재귀 함수는 영함수, 다음 수 함수, 사영에서 합성, 원시 재귀, 최소화로 만듭니다. 이 만드는 길을 그대로 따라가며 표현하는 논리식을 만들려면 원시 재귀를 논리식으로 옮겨야 하는데, 그것이 어렵습니다. 그래서 앞의 두 항목은 길을 바꾸었습니다. [[class-c-functions|함수의 집합 C]]는 재귀 함수 전체가 덧셈, 곱셈, 같음의 특성함수에서 합성과 정칙 최소화만으로 만들어진다는 것을 보이고, [[composition-and-minimization-preserve-representability|합성과 정칙 최소화는 𝖰 에서의 표현가능성을 지킨다]]는 그 둘이 표현가능성을 지킨다는 것을 보입니다. 이 항목은 그 둘을 이은 것입니다.

관계는 특성함수로 다룹니다. 특성함수의 값이 $1$이라는 것을 도출하면 관계가 참이라는 것을 도출한 것으로 봅니다.

(3)은 뒤의 불완전성 정리가 쓰는 꼴입니다. $\mathsf{Q}$보다 공리가 많은 집합에서도 같은 논리식이 같은 문장을 도출하므로, 표현하는 논리식을 집합마다 새로 찾지 않아도 됩니다.

## 증명

:::idea
(1)은 재귀 함수가 $\operatorname{C}$의 원소라는 것과 $\operatorname{C}$의 원소가 표현가능하다는 것을 잇는다. (2)는 특성함수에 (1)을 쓰고 특성함수에서 관계로 옮긴다. (3)은 단조성과 값이 하나로 정해진다는 것, 같음 규칙으로 보인다.
:::

:::proof
**(1)** $f$가 $k$자리 재귀 함수이면 [[class-c-functions|함수의 집합 C]]의 (3)에 의해 $f \in \operatorname{C}$이고, [[composition-and-minimization-preserve-representability|합성과 정칙 최소화는 𝖰 에서의 표현가능성을 지킨다]]의 (5)에 의해 $f$는 $\mathsf{Q}$에서 표현가능하다.

**(2)** $R$이 $k$자리 재귀 관계이면 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 정의에 의해 $\chi_R$은 $k$자리 재귀 함수이고, (1)에 의해 $\chi_R$을 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $A$가 있다. 그런 $A$마다 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (4)(i)에 의해 $\exists x_{k+1}\, (A \land x_{k+1} \doteq \underline{1})$이 $R$을 $\mathsf{Q}$에서 표현한다.

**(3)** [[robinson-arithmetic|로빈슨 산술]]의 (1)에 의해 $\mathsf{Q} \subseteq \mathrm{Sent}_{L_A} \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이므로 이런 $\Gamma$가 있다.

(i) 표현의 정의의 (a), (b)에 의해 두 문장은 $\mathsf{Q}$에서 도출되고, $\mathsf{Q} \subseteq \Gamma$이므로 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (3)에 의해 $\Gamma$에서도 도출된다. $\Gamma \vdash A(\underline{\vec{n}}, t)$이면 𝖰 에서 표현가능한 함수와 관계의 (2)에 의해 $\Gamma \vdash t \doteq \underline{u}$이다. 거꾸로 $\Gamma \vdash t \doteq \underline{u}$라 하자. 𝖰 에서 표현가능한 함수와 관계의 (1)(i)에 의해 $E = A(\underline{\vec{n}})$은 $\operatorname{FV}(E) \subseteq \{x_{k+1}\}$인 $L_A$-논리식이고, $E(\underline{u}/x_{k+1}) = A(\underline{\vec{n}}, \underline{u})$, $E(t/x_{k+1}) = A(\underline{\vec{n}}, t)$이다. $\Gamma \vdash E(\underline{u}/x_{k+1})$이므로 1차 논리의 도출 가능과 무모순의 (7)(viii)의 둘째 문장, 곧 $t_1 = t$, $t_2 = \underline{u}$로 둔 같음 규칙에 의해 $\Gamma \vdash E(t/x_{k+1})$, 곧 $\Gamma \vdash A(\underline{\vec{n}}, t)$이다.

(ii) $R(\vec{n})$이면 $\mathsf{Q} \vdash B(\underline{\vec{n}})$이고, 아니면 $\mathsf{Q} \vdash \neg B(\underline{\vec{n}})$이다. 1차 논리의 도출 가능과 무모순의 (3)에 의해 두 경우 모두 $\Gamma$에서도 도출된다.
:::

## 예시와 반례

:::example[작다는 관계를 표현하는 원자 논리식]
$x < y$인 $\langle x, y \rangle$ 전체인 $2$자리 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)에 의해 원시 재귀이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이고, (2)에 의해 $\mathsf{Q}$에서 표현가능합니다. (2)가 주는 논리식은 $\chi_<$를 $\operatorname{C}$ 안에서 만든 길을 따라 만든 긴 논리식이지만, 원자 논리식 $x_1 \mathrel{\dot{<}} x_2$도 이 관계를 표현합니다. $x_1$, $x_2$에 $\underline{m}$, $\underline{n}$을 넣으면 $\underline{m} \mathrel{\dot{<}} \underline{n}$이고, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)에 의해 $m < n$이면 $\mathsf{Q} \vdash \underline{m} \mathrel{\dot{<}} \underline{n}$, $n \le m$이면 $\mathsf{Q} \vdash \neg\, \underline{m} \mathrel{\dot{<}} \underline{n}$입니다. 예컨대 $\mathsf{Q} \vdash \underline{2} \mathrel{\dot{<}} \underline{3}$이고 $\mathsf{Q} \vdash \neg\, \underline{3} \mathrel{\dot{<}} \underline{3}$입니다.
:::

:::counterexample[𝔑 에서 모든 수에서 참인데 표현하지 않는 논리식]
로빈슨 산술의 (6)의 $L_A$-문장 $U = \forall x\, \neg\, x \doteq \dot{s}\, x$로 $B = (x_1 \doteq x_1 \land U)$를 둡니다. $U$는 문장이므로 대입의 정의와 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (4)에 의해 $B(\underline{n}) = (\underline{n} \doteq \underline{n} \land U)$이고, $U$가 $\mathfrak{N}$에서 참이므로 이 문장은 모든 $n$에서 $\mathfrak{N}$에서 참입니다. 그런데 $B$는 모든 수에서 참인 $1$자리 관계 $(\mathbb{Z}_{\ge 0})^{\{1\}}$을 $\mathsf{Q}$에서 표현하지 않습니다. $\mathsf{Q} \vdash B(\underline{0})$이면 $\land$ 빼기로 $\mathsf{Q} \vdash U$인데, 로빈슨 산술의 (6)에 의해 $U$는 $\mathsf{Q}$에서 도출되지 않기 때문입니다. 같은 관계를 $x_1 \doteq x_1$은 표현합니다. 표현은 $\mathfrak{N}$에서의 참이 아니라 $\mathsf{Q}$에서의 도출로 정해집니다.
:::

## 확인 질문

:::check[$R$이 재귀 관계이면 그 여집합을 $\mathsf{Q}$에서 표현하는 논리식으로 무엇을 쓸 수 있는가?]
$B$가 $R$을 표현하면 $\neg B$가 여집합을 표현합니다. $R(\vec{n})$이 아니면 $\mathsf{Q} \vdash \neg B(\underline{\vec{n}})$이고, $R(\vec{n})$이면 $\mathsf{Q} \vdash B(\underline{\vec{n}})$이므로 $\mathsf{Q} \cup \{\neg B(\underline{\vec{n}})\}$에서 $\bot$이 도출되어 $\mathsf{Q} \vdash \neg \neg B(\underline{\vec{n}})$입니다. 여기서 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (1)(ii)에 의해 $(\neg B)(\underline{\vec{n}}) = \neg\, B(\underline{\vec{n}})$입니다. 여집합도 재귀 관계이므로 (2)로 다른 표현 논리식을 얻을 수도 있습니다.
:::

:::check[(3)의 $\Gamma$가 모순인 집합이어도 (3)이 성립하는가?]
성립합니다. 모순인 집합에서는 모든 문장이 도출되므로 (i)과 (ii)의 문장이 모두 도출되고, (i)의 "정확히 $\Gamma \vdash t \doteq \underline{u}$일 때"도 두 쪽이 늘 도출되어 참입니다. 다만 그때는 $u$가 아닌 $m$에서도 $\Gamma \vdash A(\underline{\vec{n}}, \underline{m})$이어서, 도출만으로 값을 하나로 정할 수 없습니다. 값이 하나로 정해진다는 것은 무모순인 $\mathsf{Q}$에서 숫자항 $\underline{m}$을 넣을 때의 말입니다.
:::
