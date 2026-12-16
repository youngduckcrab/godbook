---
title: 만족가능하면 무모순 (1차 논리)
title_en: Satisfiable Sets of Sentences Are Consistent
aliases: [만족가능한 문장의 집합은 무모순이다, 1차 논리의 무모순성, 1차 자연연역의 무모순성, satisfiable implies consistent (first-order), consistency of first-order logic]
kind: corollary
field: logic-foundations
msc: ["03B10", "03F03"]
level: undergrad
summary: 1차 논리의 자연연역에서 만족가능한 L(𝔞)-문장의 집합은 무모순이다. 특히 공집합은 무모순이어서 ⊥ 은 정리가 아니고, Γ ∪ {¬A} 에 모형이 있으면 Γ ⊬_L A 이다. L-문장의 집합은 L-구조인 모형이 있으면 무모순이다.
requires: [soundness-of-first-order-natural-deduction, derivability-first-order, validity-and-entailment-first-order, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, structure-for-a-language, satisfaction-in-a-structure, free-variables-and-sentences, substitution-of-closed-terms, basic-derivations-with-quantifiers]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Soundness 절, Corollary cor:consistency-soundness 와 그 증명, content/first-order-logic/natural-deduction/soundness.tex:296–312, 같은 절의 explain 문단 soundness.tex:15–31"
    checked: original
    note: "soundness.tex 는 FOL 태그를 켠 1차판을 읽었다. (1)은 출처의 Corollary cor:consistency-soundness(296–299행)이고, 출처도 대우로, 건전성 정리와 '어떤 구조도 ⊥ 을 만족시키지 않는다'로 증명한다(301–312행). 같은 절 첫머리의 explain 문단(15–31행)은 건전성의 결과로 '모순인 집합은 만족 불가능하다'(25행)를 든다. 출처의 1차판에서 Γ 는 언어 L 의 문장의 집합이고 '만족가능'은 L-구조로 정한 것이다. 이 항목은 매개 상수가 든 L(𝔞)-문장에 대해 (1)을 진술하고, L-문장에 대해서는 L-구조와 L(𝔞)-구조로 정한 만족가능이 같다는 것(validity-and-entailment-first-order 의 (1))으로 (4)를 얻었다. (3)은 (1)과 1차 논리의 무모순과 도출의 관계(derivability-first-order 의 (11)의 (iii), (iv))를 이은 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(헨킨 걸음과 건전성의 ∃E 경우, 반례 대입)"
updated: 2026-12-16
---

:::statement
$\vdash_L$, 무모순인 집합, 모순인 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, "만족가능하다"와 "만족 불가능하다"는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. 아래에서 $L$은 언어, $\Gamma$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합(유한집합이 아니어도 된다), $A$는 $L(\mathfrak{a})$-문장이다.

1. $\Gamma$가 만족가능하면 $\Gamma$는 무모순인 집합이다. 같은 말로, 모순인 집합은 만족 불가능하다.
2. $\emptyset$은 무모순인 집합이다. 곧 $\nvdash_L \bot$이다.
3. $\Gamma \cup \{\neg A\}$가 만족가능하면 $\Gamma \nvdash_L A$이고, $\Gamma \cup \{A\}$가 만족가능하면 $\Gamma \nvdash_L \neg A$이다.
4. $\Gamma \subseteq \mathrm{Sent}_L$이고 $\Gamma$의 모형인 $L$-구조가 있으면 $\Gamma$는 무모순인 집합이다.
:::

:::english
Let $L$ be a language, $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$ and $A \in \mathrm{Sent}_{L(\mathfrak{a})}$.

1. If $\Gamma$ is satisfiable, then $\Gamma$ is consistent. Equivalently, an inconsistent set is unsatisfiable.
2. $\emptyset$ is consistent, that is, $\nvdash_L \bot$.
3. If $\Gamma \cup \{\neg A\}$ is satisfiable, then $\Gamma \nvdash_L A$; if $\Gamma \cup \{A\}$ is satisfiable, then $\Gamma \nvdash_L \neg A$.
4. If $\Gamma \subseteq \mathrm{Sent}_L$ has a model that is an $L$-structure, then $\Gamma$ is consistent.
:::

## 직관

어떤 구조가 $\Gamma$의 문장을 모두 참으로 만들면, 건전성 정리에 의해 $\Gamma$에서 도출되는 문장도 그 구조에서 참입니다. 그런데 $\bot$은 어떤 구조에서도 거짓이므로 $\Gamma$에서 도출될 수 없습니다.

8단원의 완전성 정리는 이것의 역, 곧 "무모순이면 만족가능하다"를 보입니다. 둘을 합치면 무모순과 만족가능이 같은 말이 되고, 9단원의 콤팩트성 정리는 그 위에서 무모순의 유한성을 만족가능으로 옮깁니다. 이 항목은 그 두 방향 가운데 쉬운 쪽입니다.

## 증명

:::proof
아래에서 "귀결 (k)"는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (k)를 어휘 $L(\mathfrak{a})$에 쓴 것이다.

**(1)** 대우를 보인다. $\Gamma$가 모순인 집합, 곧 $\Gamma \vdash_L \bot$이면 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (2)에 의해 $\Gamma \models \bot$이고, 귀결 (5)의 (iii)의 (a)에서 (b)로 가는 부분에 의해 $\Gamma$는 만족 불가능하다.

**(2)** [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)의 마지막 문장을 $D = \{1\}$과 어휘 $L(\mathfrak{a})$에 쓰면 $L(\mathfrak{a})$-구조 $\mathfrak{M}$이 있다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 $\mathfrak{M}$은 $\emptyset$의 모형이므로 $\emptyset$은 만족가능하고, (1)에 의해 무모순이다. 곧 $\emptyset \nvdash_L \bot$이다.

**(3)** $\Gamma \cup \{\neg A\}$가 만족가능하면 (1)에 의해 무모순이므로, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)의 (iii)에 의해 $\Gamma \nvdash_L A$이다. $\Gamma \cup \{A\}$가 만족가능하면 (1)에 의해 무모순이므로, 같은 항목의 (11)의 (iv)에 의해 $\Gamma \nvdash_L \neg A$이다.

**(4)** [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (1)에 의해 $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$이다. 귀결 (1)을 $L \subseteq L(\mathfrak{a})$에 쓰면, $\Gamma$가 $L$-구조로 만족가능한 것은 정확히 $L(\mathfrak{a})$-구조로 만족가능할 때이다. 그래서 $\Gamma$는 $L(\mathfrak{a})$-구조로 만족가능하고, (1)에 의해 무모순이다.
:::

## 예시와 반례

아래에서 $L = \{\dot{P}, \dot{Q}\}$이고, $\dot{P} = R^1_1$과 $\dot{Q} = R^1_2$는 한 자리 관계 기호입니다. 원자 문장과 양화 문장의 참은 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1), (3)–(5)로 셉니다.

:::example[이미 쓰인 이름과 헨킨 문장]
$\Gamma = \{\neg \dot{P}(\mathfrak{a}_1), \exists x_1 \dot{P}(x_1)\}$은 무모순입니다. 정의역이 $\{1, 2\}$이고 $\dot{P}$를 $\{\langle 2 \rangle\}$로, $\dot{Q}$를 $\emptyset$으로, 매개 상수를 모두 $1$로 해석한 $L(\mathfrak{a})$-구조에서 $\dot{P}(\mathfrak{a}_1)$은 거짓이라 $\neg \dot{P}(\mathfrak{a}_1)$이 참이고, $\exists x_1 \dot{P}(x_1)$은 $a = 2$에서 참입니다. (1)에 의해 $\Gamma$는 무모순입니다. 그런데 [[basic-derivations-with-quantifiers|양화사의 도출]]의 반례 '이미 쓰인 이름으로 만든 헨킨 문장'에서 본 것처럼 $\Gamma \cup \{(\exists x_1 \dot{P}(x_1) \to \dot{P}(\mathfrak{a}_1))\}$은 모순인 집합입니다. 그래서 그 항목의 (6)의 가정 "$\mathfrak{a}$가 $\Gamma$에 나오지 않는다"는 뺄 수 없습니다. (6)을 새 이름 $\mathfrak{a}_2$에 쓰면 $\Gamma \cup \{(\exists x_1 \dot{P}(x_1) \to \dot{P}(\mathfrak{a}_2))\}$은 무모순입니다.
:::

:::example[원소가 하나뿐이라는 문장]
$U = \forall x_1 \forall x_2\, (x_1 \doteq x_2)$라 하면 $\{U\} \nvdash_L \neg (\mathfrak{a}_1 \doteq \mathfrak{a}_2)$입니다. 정의역이 $\{1\}$이고 $\dot{P}$, $\dot{Q}$를 $\emptyset$으로, 매개 상수를 모두 $1$로 해석한 구조에서 모든 할당이 $x_1$과 $x_2$에 같은 값 $1$을 주므로 $U$가 참이고, $\mathfrak{a}_1 \doteq \mathfrak{a}_2$도 두 값이 $1$로 같아 참입니다. 그래서 $\{U\} \cup \{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}$가 만족가능하고, (3)의 둘째 문장에 의해 도출되지 않습니다. 거꾸로 $\{U\} \vdash_L \mathfrak{a}_1 \doteq \mathfrak{a}_2$입니다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)의 (vi)의 둘째 문장을 두 번 쓰면 [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의에 의해 $(\forall x_2 (x_1 \doteq x_2))(\mathfrak{a}_1/x_1) = \forall x_2 (\mathfrak{a}_1 \doteq x_2)$이고, 다시 $x_2$에 $\mathfrak{a}_2$를 넣어 $\mathfrak{a}_1 \doteq \mathfrak{a}_2$를 얻습니다.
:::

:::counterexample[문장마다 모형이 있어도 모순일 수 있다]
(1)의 가정은 $\Gamma$ 전체의 모형 하나입니다. 원소마다 모형이 따로 있는 것으로는 부족합니다. $\{\forall x_1 \dot{P}(x_1), \exists x_1 \neg \dot{P}(x_1)\}$의 첫 원소는 $\dot{P}$를 정의역 전체로 해석한 구조에서, 둘째 원소는 $\dot{P}$를 $\emptyset$으로 해석한 구조에서 참입니다. 그런데 [[basic-derivations-with-quantifiers|양화사의 도출]]의 (1)의 (iii)과 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (5)에 의해 이 집합에서 $\neg \forall x_1 \dot{P}(x_1)$이 도출되고, $\forall x_1 \dot{P}(x_1)$은 원소이므로 같은 항목의 (2)에 의해 도출됩니다. 같은 항목의 (11)의 (i)의 (c)에서 (a)로 가는 부분에 의해 모순인 집합입니다. (1)의 대우에 의해 만족 불가능합니다.
:::

## 확인 질문

:::check[$\{\exists x_1 \dot{P}(x_1), \neg \dot{P}(\mathfrak{a}_1), \neg \dot{P}(\mathfrak{a}_2)\}$는 무모순인가?]
그렇습니다. 정의역이 $\{1, 2\}$이고 $\dot{P}$를 $\{\langle 2 \rangle\}$로, $\dot{Q}$를 $\emptyset$으로, 매개 상수를 모두 $1$로 해석한 구조에서 세 문장이 모두 참입니다. $\mathfrak{a}_1$과 $\mathfrak{a}_2$가 같은 원소 $1$을 가리켜도 됩니다. (1)에 의해 무모순입니다.
:::

:::check[$\vdash_L \exists x_1 (\dot{P}(x_1) \lor \neg \dot{P}(x_1))$인데, (2)와 어긋나지 않는가?]
어긋나지 않습니다. (2)는 $\bot$이 정리가 아니라는 것이고, 정리가 있다는 것과는 상관이 없습니다. 이 문장은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (10)(배중률의 1차판)으로 $\vdash_L (\dot{P}(\mathfrak{a}_1) \lor \neg \dot{P}(\mathfrak{a}_1))$을 얻고 (7)의 (vii)의 첫 문장을 써서 도출됩니다. 정리를 모두 모은 집합도 (1)에 의해 무모순입니다. 모든 구조가 그 집합의 모형이기 때문입니다([[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (3)).
:::
