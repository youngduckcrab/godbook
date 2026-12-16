---
title: 무모순과 도출 가능성의 관계
title_en: Consistency and Derivability
aliases: [모순인 집합의 판정, 무모순과 도출, 귀류에 의한 도출, inconsistency and derivability, explicit inconsistency]
kind: proposition
field: logic-foundations
msc: ["03F03", "03B05"]
level: undergrad
summary: 명제 논리의 자연연역에서, 모순인 집합은 모든 논리식을 도출하고, Γ ⊢ A 는 Γ ∪ {¬A} 가 모순인 것과 같으며, Γ ⊢ ¬A 는 Γ ∪ {A} 가 모순인 것과 같다. Γ ∪ {A} 와 Γ ∪ {¬A} 가 둘 다 모순이면 Γ 도 모순이고, 그래서 무모순인 Γ 에는 A 나 ¬A 가운데 하나를 더해도 무모순으로 남는다.
requires: [structural-properties-of-derivability, basic-derivations-propositional, derivability-and-consistency, propositional-formula, set-operations, subset]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Proof-Theoretic Notions 절, Proposition prop:incons, content/first-order-logic/natural-deduction/proof-theoretic-notions.tex:110–134; Derivability and Consistency 절, Proposition prop:provability-contr, prop:prov-incons, 연습문제, Proposition prop:explicit-inc, prop:provability-exhaustive, content/first-order-logic/natural-deduction/provability-consistency.tex:19–129; Lindenbaum's Lemma 절, content/first-order-logic/completeness/lindenbaums-lemma.tex:46–64"
    checked: original
    note: "FOL 태그를 끈 명제판을 읽었다. (1)은 출처의 Proposition prop:incons(proof-theoretic-notions.tex:110–122)이고, 출처는 증명을 'Exercise' 로 두고 124–134행의 연습문제로 낸다. (2)의 첫 문장은 prop:provability-contr(provability-consistency.tex:19–42)이고, 출처는 ¬I 다음 ¬E 의 나무로, 이 항목은 구조적 성질의 (3)(추이)으로 증명했다. (3)은 prop:prov-incons(44–75행)이고 출처의 증명(¬E 와 ⊥C)과 같은 길이다. (4)는 출처 77–80행의 연습문제 'Γ ⊢ ¬A iff Γ ∪ {A} is inconsistent' 이다. (5)는 prop:explicit-inc(82–101행)이다. (6)의 첫 문장은 prop:provability-exhaustive(103–129행)이고, 출처는 ¬I 를 두 번 써서 ¬¬A 와 ¬A 를 얻어 ¬E 로 증명하며, 이 항목은 (3)과 (2)로 증명했다. (6)의 둘째 문장(대우)은 출처의 Lindenbaum's Lemma 절이 증명 안에서 '두 집합이 모두 모순이면 Γ_n 이 모순' 으로 쓰는 꼴이다(completeness/lindenbaums-lemma.tex:46–64). (2)의 둘째 문장은 첫 문장의 대우를 이 항목이 적어 둔 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 인용 오류와 규칙 열 가지의 귀납 대조, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\vdash$, 모순인 집합과 무모순인 집합은 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이다. 아래에서 $\Gamma$는 $\mathrm{Frm}$의 부분집합(유한집합이 아니어도 된다)이고 $A$는 논리식이다.

1. (모순인 집합) 다음 셋은 서로 동치이다.
   - (i) $\Gamma$는 모순인 집합이다.
   - (ii) 모든 논리식 $B$에 대해 $\Gamma \vdash B$이다.
   - (iii) 어떤 논리식 $B$에 대해 $\Gamma \vdash B$이고 $\Gamma \vdash \neg B$이다.
2. $\Gamma \vdash A$이고 $\Gamma \cup \{A\}$가 모순인 집합이면 $\Gamma$는 모순인 집합이다. 따라서 $\Gamma$가 무모순이고 $\Gamma \vdash A$이면 $\Gamma \cup \{A\}$도 무모순이다.
3. $\Gamma \vdash A$인 것은 정확히 $\Gamma \cup \{\neg A\}$가 모순인 집합일 때이다.
4. $\Gamma \vdash \neg A$인 것은 정확히 $\Gamma \cup \{A\}$가 모순인 집합일 때이다.
5. $\Gamma \vdash A$이고 $\neg A \in \Gamma$이면 $\Gamma$는 모순인 집합이다.
6. $\Gamma \cup \{A\}$와 $\Gamma \cup \{\neg A\}$가 둘 다 모순인 집합이면 $\Gamma$는 모순인 집합이다. 따라서 $\Gamma$가 무모순이면 $\Gamma \cup \{A\}$와 $\Gamma \cup \{\neg A\}$ 가운데 적어도 하나는 무모순이다.
:::

:::english
Let $\Gamma \subseteq \mathrm{Frm}$ (not necessarily finite) and let $A$ be a formula.

1. The following are equivalent: (i) $\Gamma$ is inconsistent; (ii) $\Gamma \vdash B$ for every formula $B$; (iii) $\Gamma \vdash B$ and $\Gamma \vdash \neg B$ for some formula $B$.
2. If $\Gamma \vdash A$ and $\Gamma \cup \{A\}$ is inconsistent, then $\Gamma$ is inconsistent. Hence if $\Gamma$ is consistent and $\Gamma \vdash A$, then $\Gamma \cup \{A\}$ is consistent.
3. $\Gamma \vdash A$ if and only if $\Gamma \cup \{\neg A\}$ is inconsistent.
4. $\Gamma \vdash \neg A$ if and only if $\Gamma \cup \{A\}$ is inconsistent.
5. If $\Gamma \vdash A$ and $\neg A \in \Gamma$, then $\Gamma$ is inconsistent.
6. If both $\Gamma \cup \{A\}$ and $\Gamma \cup \{\neg A\}$ are inconsistent, then so is $\Gamma$. Hence if $\Gamma$ is consistent, at least one of $\Gamma \cup \{A\}$ and $\Gamma \cup \{\neg A\}$ is consistent.
:::

## 직관

(1)은 모순인 집합이 쓸모없다는 말입니다. $\bot$을 끌어낼 수 있으면 무엇이든 끌어낼 수 있으니, 그 집합에서 "도출된다"는 아무것도 구별하지 못합니다.

(3)과 (4)는 귀류법을 도출 가능성으로 옮긴 것입니다. $A$가 도출되는 것은 "$A$가 아니다"를 더하면 모순이 되는 것과 같고, $\neg A$가 도출되는 것은 $A$를 더하면 모순이 되는 것과 같습니다. (3)의 "모순이면 도출된다" 쪽은 고전 귀류 규칙 $\bot\mathrm{C}$를, (4)의 같은 쪽은 부정 도입 $\neg\mathrm{I}$를 씁니다.

(6)의 둘째 문장은 무모순인 집합을 한 걸음씩 키우는 데 씁니다. 무모순인 $\Gamma$와 아무 논리식 $A$가 주어지면 $A$나 $\neg A$ 가운데 적어도 하나는 더해도 무모순이 유지됩니다.

## 증명

:::idea
모두 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (1)–(3)과 (6)의 규칙의 $\vdash$ 판을 한두 번 쓰면 된다. (6)은 (3)으로 $\Gamma \vdash A$를 얻은 뒤 (2)에 넣는다.
:::

:::proof
아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k)를 뜻하고, 집합의 같음 $\Gamma \cup \Gamma = \Gamma$와 포함 $\Gamma \subseteq \Gamma \cup \{A\}$는 [[set-operations|합집합, 교집합, 차집합]]과 [[subset]]의 정의로 확인한다. "모순인 집합"은 정의에 의해 $\bot$이 도출되는 집합이다.

**(1)** (i)에서 (ii): $\Gamma \vdash \bot$이면 구조 (6)의 (v)의 첫 문장에 의해 모든 $B$에 대해 $\Gamma \vdash B$이다. (ii)에서 (iii): $B = p_1$로 두면 (ii)에 의해 $\Gamma \vdash p_1$이고 $\Gamma \vdash \neg p_1$이다. (iii)에서 (i): $\Gamma \vdash \neg B$이고 $\Gamma \vdash B$이면 구조 (6)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \Gamma = \Gamma \vdash \bot$이다.

**(2)** $\Gamma \vdash A$이고 $\Gamma \cup \{A\} \vdash \bot$이면 구조 (3)의 "특히"에 의해 $\Gamma \vdash \bot$이다. 둘째 문장은 첫 문장의 대우이다.

**(3)** $\Gamma \vdash A$라 하자. 구조 (2)에 의해 $\Gamma \cup \{\neg A\} \vdash A$이고 구조 (1)에 의해 $\Gamma \cup \{\neg A\} \vdash \neg A$이므로, 구조 (6)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{\neg A\} \vdash \bot$이다. 거꾸로 $\Gamma \cup \{\neg A\} \vdash \bot$이면 구조 (6)의 (v)의 둘째 문장에 의해 $\Gamma \vdash A$이다.

**(4)** $\Gamma \vdash \neg A$라 하자. 구조 (2)에 의해 $\Gamma \cup \{A\} \vdash \neg A$이고 구조 (1)에 의해 $\Gamma \cup \{A\} \vdash A$이므로, 구조 (6)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{A\} \vdash \bot$이다. 거꾸로 $\Gamma \cup \{A\} \vdash \bot$이면 구조 (6)의 (iv)의 첫 문장에 의해 $\Gamma \vdash \neg A$이다.

**(5)** $\neg A \in \Gamma$이므로 구조 (1)에 의해 $\Gamma \vdash \neg A$이다. $\Gamma \vdash A$와 함께 (1)의 (iii)에서 (i)로 가는 부분에 의해 $\Gamma$는 모순인 집합이다.

**(6)** $\Gamma \cup \{\neg A\}$가 모순인 집합이므로 (3)에 의해 $\Gamma \vdash A$이다. $\Gamma \cup \{A\}$도 모순인 집합이므로 (2)에 의해 $\Gamma$는 모순인 집합이다. 둘째 문장은 첫 문장의 대우이다.
:::

## 예시와 반례

:::example[변수 둘과 그 조건문]
$\Gamma = \{p_1, (p_1 \to p_2)\}$일 때 $\Gamma \cup \{\neg p_2\}$는 모순인 집합입니다. [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (3)의 (i)에 의해 $\Gamma \vdash p_2$이므로 (3)에 의해 $\Gamma \cup \{\neg p_2\}$가 모순인 집합이기 때문입니다. 거꾸로 이 집합이 모순이라는 것만 알면 (3)의 반대 방향으로 $\Gamma \vdash p_2$를 되찾습니다.
:::

:::example[부정을 끌어내는 경우]
$\Gamma = \{(p_1 \to p_2), (p_1 \to \neg p_2)\}$이면 $\Gamma \vdash \neg p_1$입니다. $\Gamma \cup \{p_1\}$은 $\{p_1, (p_1 \to p_2)\}$와 $\{p_1, (p_1 \to \neg p_2)\}$를 부분집합으로 가지므로 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (3)의 (i)과 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (2)에 의해 $\Gamma \cup \{p_1\} \vdash p_2$이고 $\Gamma \cup \{p_1\} \vdash \neg p_2$입니다. (1)의 (iii)에서 (i)로 가는 부분에 의해 $\Gamma \cup \{p_1\}$은 모순인 집합이고, (4)에 의해 $\Gamma \vdash \neg p_1$입니다.
:::

:::counterexample[모순인 집합에는 어느 쪽을 더해도 모순]
(6)의 둘째 문장에서 "$\Gamma$가 무모순이면"을 뺄 수 없습니다. $\Gamma = \{p_1, \neg p_1\}$은 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (4)의 (i)에 의해 모순인 집합이고, $A = p_3$으로 두면 $\Gamma \subseteq \Gamma \cup \{p_3\}$, $\Gamma \subseteq \Gamma \cup \{\neg p_3\}$이므로 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (2)에 의해 $\Gamma \cup \{p_3\}$과 $\Gamma \cup \{\neg p_3\}$이 둘 다 모순인 집합입니다.
:::

## 확인 질문

:::check[(5)의 가정 $\neg A \in \Gamma$를 $\Gamma \vdash \neg A$로 바꿔도 결론이 성립하는가?]
성립합니다. $\Gamma \vdash A$이고 $\Gamma \vdash \neg A$이면 (1)의 (iii)에서 (i)로 가는 부분에 의해 $\Gamma$는 모순인 집합입니다. (5)는 그 가운데 $\neg A$가 $\Gamma$에 직접 들어 있는 경우입니다.
:::

:::check[$\{(p_1 \land \neg p_1)\}$은 모순인 집합인가?]
그렇습니다. [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (1)의 (i), (ii)에 의해 $\{(p_1 \land \neg p_1)\} \vdash p_1$이고 $\{(p_1 \land \neg p_1)\} \vdash \neg p_1$이므로, (1)의 (iii)에서 (i)로 가는 부분에 의해 모순인 집합입니다.
:::
