---
title: ω-무모순
title_en: Omega-Consistency
aliases: [오메가 무모순, ω-무모순인 집합, ω-consistent, omega-consistent, ω-consistency]
kind: definition
field: logic-foundations
msc: ["03F30", "03F40"]
level: undergrad
summary: 산술의 문장의 집합 Γ 가 ∃xA 를 도출하면서 모든 수 n 에서 ¬A(n̲) 도 도출하는 일이 없을 때 Γ 를 ω-무모순이라 한다. ω-무모순인 집합은 무모순이고, 표준 모형 𝔑 에서 참인 문장의 집합(특히 로빈슨 산술 𝖰)은 ω-무모순이다.
requires: [robinson-arithmetic, nonstandard-model-of-arithmetic, structure-for-a-language, free-variables-and-sentences, substitution-of-closed-terms, derivability-first-order, satisfaction-depends-on-free-variables, substitution-lemma, satisfaction-in-a-structure, satisfiable-implies-consistent, basic-facts-provable-in-q]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The First Incompleteness Theorem 절, 정의(thm:oconsis-q)와 그 뒤 문단, 연습문제, content/incompleteness/incompleteness-provability/first-incompleteness-thm.tex:69–112; Representability in Q 장, Undecidability 절의 증명, content/incompleteness/representability-in-q/undecidability.tex:41–46; Theories and Computability 장, ω-Consistent Extensions of Q are Undecidable 절, 설명과 정의, content/incompleteness/theories-computability/oconsis-ext-of-q-undec.tex:13–30; Consistent Extensions of Q are Undecidable 절, 설명, content/incompleteness/theories-computability/extensions-of-q-not-decidable.tex:14–22"
    checked: original
    note: "정의는 출처 first-incompleteness-thm.tex:69–75 의 Definition 'A theory T is ω-consistent if the following holds: if ∃x A(x) is any sentence and T derives ¬A(0̄), ¬A(1̄), ¬A(2̄), … then T does not prove ∃x A(x)' 이다. 출처는 이 정의의 label 을 thm:oconsis-q 로 단다(70행). 출처의 이론 T 대신 이 항목은 L_A-문장의 집합 Γ 를 쓴다. (1)은 출처가 정의 다음 문단(77–83행)에서 'every ω-consistent theory is also consistent' 라 하고 모순인 이론은 모든 것을 도출한다는 것으로 보이는 것과 같은 논법이다. (2)는 출처가 Undecidability 절의 증명(undecidability.tex:42–45)에서 'But Q is ω-consistent' 라 하고 그 까닭을 'because the axioms of Q are true in the standard model N' 이라고만 적는 것을, 참인 문장의 집합 전체로 넓혀 증명한 것이다. 출처의 연습문제(first-incompleteness-thm.tex:107–112)는 Q ∪ {¬G_Q} 가 무모순이지만 ω-무모순이 아님을 보이라는 것이고, 반례 '무모순이지만 ω-무모순이 아닌 집합'은 같은 결론을 로빈슨 산술 항목의 모형 𝔎 로 보인다. 같은 정의는 Theories and Computability 장의 ω-Consistent Extensions of Q are Undecidable 절(oconsis-ext-of-q-undec.tex:25–30)에도 있고, 그 앞 설명(13–22행)은 괴델의 원래 논문이 ω-무모순을 썼고 곧 보통의 무모순으로 바뀌었다고 적는다. 같은 장 Consistent Extensions of Q are Undecidable 절의 설명(extensions-of-q-not-decidable.tex:17–19)은 ω-무모순이면 무모순이고 그 역은 성립하지 않는다고 적는다. (1)과 반례 '무모순이지만 ω-무모순이 아닌 집합'과 같은 내용이고, 출처는 거기서 증명을 적지 않는다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(ω-무모순 반례의 모형, 괴델 (5)의 참 방향)"
---

:::statement
$L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. $\operatorname{FV}$, 문장, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. $\vdash_{L_A}$, 모순인 집합, 무모순인 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 문장의 참 $\mathfrak{M} \models A$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 아래에서 $\Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\vdash$는 $\vdash_{L_A}$이다.

**ω-무모순.** 다음 두 조건을 함께 만족하는 변수 $x$와 $\operatorname{FV}(A) \subseteq \{x\}$인 $L_A$-논리식 $A$가 없을 때 $\Gamma$가 **ω-무모순**(ω-consistent)이라고 한다.

- (a) $\Gamma \vdash \exists x A$이다.
- (b) 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $\Gamma \vdash \neg A(\underline{n}/x)$이다.

다음이 성립한다.

1. (무모순) $\Gamma$가 ω-무모순이면 $\Gamma$는 무모순인 집합이다.
2. (참인 문장의 집합) $\mathfrak{N} \models \Gamma$이면 $\Gamma$는 ω-무모순이다. 특히 [[robinson-arithmetic|로빈슨 산술]] $\mathsf{Q}$와, $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합은 ω-무모순이다.
3. (부분집합) $\Gamma' \subseteq \Gamma$이고 $\Gamma$가 ω-무모순이면 $\Gamma'$도 ω-무모순이다.
:::

:::english
A set $\Gamma$ of $L_A$-sentences is **ω-consistent** if there is no formula $A$ with free variables among $x$ such that $\Gamma \vdash \exists x A$ and $\Gamma \vdash \neg A(\underline{n}/x)$ for every $n$. (1) An ω-consistent set is consistent. (2) If $\mathfrak{N} \models \Gamma$, then $\Gamma$ is ω-consistent; in particular $\mathsf{Q}$ and the set of all sentences true in $\mathfrak{N}$ are ω-consistent. (3) Subsets of ω-consistent sets are ω-consistent.
:::

## 직관

$\Gamma$가 "$A$를 만족하는 수가 있다"를 도출하면서, 수 $0, 1, 2, \dots$ 하나하나에 대해서는 "이 수는 $A$를 만족하지 않는다"를 모두 도출한다고 합시다. 이것은 모순은 아닙니다. 어느 유한 개의 문장을 골라도 $\bot$이 나오지 않을 수 있습니다. 하지만 $\Gamma$의 모형에는 숫자항으로 적히지 않는 원소, 곧 $\mathfrak{N}$에 없는 원소가 있어서 그것이 $A$를 만족해야 합니다. ω-무모순은 이런 일이 없다는 조건이고, 무모순보다 강합니다.

$\mathfrak{N}$에서 참인 문장만 모은 집합은 이런 일이 생길 수 없습니다. $\mathfrak{N}$의 원소는 모두 숫자항의 값이기 때문입니다.

## 증명

:::idea
(1) 모순인 집합은 모든 문장을 도출하므로 (a)와 (b)를 함께 만족한다. (2) 건전성으로 (a)에서 $\mathfrak{N}$의 어떤 원소 $m$이 $A$를 만족하고, 그 $m$은 숫자항 $\underline{m}$의 값이므로 $A(\underline{m}/x)$가 참이 되어 (b)의 $n = m$과 어긋난다.
:::

:::proof
**(1)** 대우를 보인다. $\Gamma$가 모순인 집합, 곧 $\Gamma \vdash \bot$이라 하자. $x = x_1$, $A = (x_1 \doteq x_1)$로 두면 $\operatorname{FV}(A) = \{x_1\}$이고, $\exists x_1 A$와 모든 $n$에서의 $\neg A(\underline{n}/x_1)$은 $L_A$-문장이다([[substitution-of-closed-terms|닫힌 항의 대입]]의 (3)). [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(v)의 첫 문장에 의해 $\Gamma$는 이 문장들을 모두 도출하므로 (a), (b)가 성립하고, $\Gamma$는 ω-무모순이 아니다.

**(2)** $\mathfrak{N} \models \Gamma$이고, 어떤 $x$와 $A$가 (a), (b)를 만족한다고 하자. (a)와 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathfrak{N} \models \exists x A$이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)(iii)에 의해 어떤 $m \in \mathbb{Z}_{\ge 0}$과 할당 $s$에서 $\mathfrak{N} \models A[s[m/x]]$이다. [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)에 의해 $\underline{m}^{\mathfrak{N}} = m$이므로 [[substitution-lemma|대입 보조정리]]의 (3)에 의해 $\mathfrak{N} \models A(\underline{m}/x)$이다. 한편 (b)의 $n = m$과 로빈슨 산술의 (3)의 둘째 문장에 의해 $\mathfrak{N} \not\models A(\underline{m}/x)$이다. 이것은 모순이므로 그런 $x$, $A$는 없다.

로빈슨 산술의 (2)에 의해 $\mathfrak{N} \models \mathsf{Q}$이고, $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합은 정의에 의해 $\mathfrak{N}$을 모형으로 갖는다.

**(3)** $\Gamma'$에서 어떤 $x$, $A$가 (a), (b)를 만족하면 도출 가능의 (3)(단조)에 의해 $\Gamma$에서도 만족하므로 $\Gamma$가 ω-무모순이 아니다. 대우가 (3)이다.
:::

## 예시와 반례

:::counterexample[무모순이지만 ω-무모순이 아닌 집합]
$\Gamma = \mathsf{Q} \cup \{\exists x_1\, x_1 \doteq \dot{s}\, x_1\}$로 둡니다. [[robinson-arithmetic|로빈슨 산술]]의 (6)의 구조 $\mathfrak{K}$는 $\mathsf{Q}$의 모형이고, 원소 $-1$에서 $\dot{s}^{\mathfrak{K}}(-1) = -1$이므로 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)(ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)(iii)에 의해 $\mathfrak{K} \models \exists x_1\, x_1 \doteq \dot{s}\, x_1$입니다. 그래서 $\mathfrak{K} \models \Gamma$이고, [[satisfiable-implies-consistent|만족가능하면 무모순 (1차 논리)]]의 (4)에 의해 $\Gamma$는 무모순인 집합입니다.

한편 $A = (x_1 \doteq \dot{s}\, x_1)$로 두면 (a)는 $\Gamma$의 원소이므로 성립합니다. 모든 $n$에서 $A(\underline{n}/x_1) = (\underline{n} \doteq \dot{s}\, \underline{n})$이고 두 닫힌 항의 $\mathfrak{N}$에서의 값은 $n$과 $n + 1$로 다르므로, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)에 의해 $\mathsf{Q} \vdash \neg A(\underline{n}/x_1)$이고 $\Gamma$도 그것을 도출합니다. 그래서 $\Gamma$는 ω-무모순이 아닙니다. 그러므로 (1)의 거꾸로는 성립하지 않습니다.
:::

:::example[$\mathsf{Q}$에 참인 문장을 더한 집합]
$\Gamma = \mathsf{Q} \cup \{\forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1\}$의 원소는 모두 $\mathfrak{N}$에서 참입니다(로빈슨 산술의 (2), (6)). (2)에 의해 $\Gamma$는 ω-무모순입니다. 앞의 반례와 견주면, $\mathsf{Q}$에서 도출되지도 부정이 도출되지도 않는 문장 $\forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1$을 더하면 ω-무모순이 남고, 그 부정 쪽의 문장 $\exists x_1\, x_1 \doteq \dot{s}\, x_1$을 더하면 무모순이지만 ω-무모순은 깨집니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $\mathfrak{N}$의 모든 원소가 숫자항의 값이라는 것은 어디에 쓰였는가?]
$\mathfrak{N} \models \exists x A$에서 얻은 원소 $m$을 숫자항 $\underline{m}$으로 옮겨 $\mathfrak{N} \models A(\underline{m}/x)$를 얻는 곳입니다. 그래야 (b)의 문장 $\neg A(\underline{m}/x)$와 맞부딪힙니다. 반례의 $\mathfrak{K}$에서는 증인 $-1$이 어떤 숫자항의 값도 아니어서 이 단계가 막힙니다.
:::

:::check[ω-무모순의 정의에서 (b)를 "어떤 $n$에서 $\Gamma \vdash \neg A(\underline{n}/x)$"로 바꾸면 어떻게 되는가?]
$\mathsf{Q}$도 그 조건을 어기게 됩니다. 예컨대 $A = (x_1 \doteq \dot{0})$에서 $\mathsf{Q} \vdash \exists x_1 A$이고([[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(viii)과 (7)(vii)), [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)에 의해 $\mathsf{Q} \vdash \neg A(\underline{1}/x_1)$입니다. 그래서 바꾼 조건은 (2)를 거짓으로 만듭니다.
:::
