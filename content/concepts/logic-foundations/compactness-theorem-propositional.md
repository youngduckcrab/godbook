---
title: 명제 논리의 콤팩트성 정리
title_en: Compactness Theorem for Propositional Logic
aliases: [콤팩트성 정리, 콤팩트성 정리 (명제 논리), 유한 만족가능, compactness theorem, finitely satisfiable]
kind: theorem
field: logic-foundations
msc: ["03B05"]
level: undergrad
summary: 명제 논리식의 집합이 만족가능한 것은 정확히 그 유한 부분집합이 모두 만족가능할 때이다. 또 Γ ⊨ A 인 것은 정확히 Γ 의 어떤 유한 부분집합 Γ0 에서 Γ0 ⊨ A 일 때이다. 도출이 유한 개의 가정만 쓴다는 것과 완전성 정리로 증명한다.
requires: [lindenbaum-lemma-propositional, derivability-and-consistency, structural-properties-of-derivability, soundness-of-propositional-natural-deduction, satisfiable-implies-consistent-propositional, completeness-theorem-propositional, truth-assignment, tautology-and-satisfiable-formula, semantic-entailment, finite-set]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Compactness Theorem 절, 정의(finitely satisfiable)와 Theorem thm:compactness, content/first-order-logic/completeness/compactness.tex:12–88; Completeness of Propositional Logic 절, Proposition prop:compactness 와 그 따름정리, content/propositional-logic/syntax-and-semantics/completeness.tex:105–121; Introduction 절, content/first-order-logic/completeness/introduction.tex:49–67"
    checked: original
    note: "compactness.tex 는 FOL 태그를 끈 명제판을 읽었다. '유한 만족가능'의 정의는 출처 29–31행의 'finitely satisfiable' 과 같다. (1)과 (3)은 출처 Theorem thm:compactness(33–42행)의 (2)와 (1)이다. 출처는 자기 번호 (2), 곧 이 항목의 (1)만 증명하고(44–76행, 건전성으로 유한 부분집합이 무모순, 도출의 유한성으로 Γ 가 무모순, 완전성으로 만족가능 — 이 항목의 증명과 같은 길), 자기 번호 (1), 곧 이 항목의 (3)의 증명은 연습문제(78–88행 'Prove (1) of thm:compactness')로 남긴다. 명제 논리 장 completeness.tex:105–121 의 Proposition prop:compactness 는 이 항목의 (1)을 '만족 불가능 ⇔ 모순 ⇔ 어떤 유한 부분집합이 모순 ⇔ 어떤 유한 부분집합이 만족 불가능'의 사슬로 증명하고(이 항목의 (2)의 꼴), 따름정리로 (3)을 증명 없이 적는다. 장 첫머리 introduction.tex:49–67 은 콤팩트성이 도출의 유한성에서 완전성 정리를 거쳐 나온다고 설명하고, 완전성 정리의 증명을 '유한 만족가능' 집합에서 출발해 고치면 도출을 거치지 않고 직접 얻을 수도 있다고 적는다(그 길은 같은 장의 compactness-direct.tex. 이 항목은 그 길을 따르지 않고 완전성 정리를 쓴다)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 재귀 정의·Kikyo 원문 대조, 색칠 정리 증명의 통독과 선택을 쓰지 않음, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
만족가능과 만족 불가능은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이고, 논리적 귀결 $\models$는 [[semantic-entailment|논리적 귀결]]의 것이며, 유한집합은 [[finite-set]]의 것이다. 아래에서 $\Gamma$는 $\mathrm{Frm}$의 부분집합이고 $A$는 논리식이다.

**유한 만족가능.** $\Gamma$의 유한 부분집합이 모두 만족가능할 때 $\Gamma$가 **유한 만족가능하다**(finitely satisfiable)고 한다.

다음이 성립한다.

1. (콤팩트성 정리) $\Gamma$가 만족가능한 것은 정확히 $\Gamma$가 유한 만족가능할 때이다.
2. (만족 불가능) $\Gamma$가 만족 불가능한 것은 정확히 $\Gamma$의 어떤 유한 부분집합이 만족 불가능할 때이다.
3. (귀결) $\Gamma \models A$인 것은 정확히 $\Gamma$의 어떤 유한 부분집합 $\Gamma_0$에서 $\Gamma_0 \models A$일 때이다.

이 "콤팩트성"은 위상수학 입문 강의의 콤팩트 공간의 콤팩트성과 이름만 같고, 이 사이트는 둘을 잇는 진술을 두지 않는다. 앞 항목의 "완전성"도 거리공간의 완비성(completeness)과 이름만 같다.
:::

:::english
A set $\Gamma \subseteq \mathrm{Frm}$ is **finitely satisfiable** if every finite subset of $\Gamma$ is satisfiable.

1. (Compactness theorem) $\Gamma$ is satisfiable if and only if it is finitely satisfiable.
2. $\Gamma$ is unsatisfiable if and only if some finite subset of $\Gamma$ is unsatisfiable.
3. $\Gamma \models A$ if and only if $\Gamma_0 \models A$ for some finite subset $\Gamma_0$ of $\Gamma$.

This "compactness" shares only its name with compactness of topological spaces; this site states no result connecting the two. Likewise, the "completeness" of the previous item shares only its name with completeness of metric spaces.
:::

## 직관

무한히 많은 논리식을 한꺼번에 참으로 만드는 할당이 있는지는 유한 개씩만 보아서는 알기 어려워 보입니다. 유한 부분집합마다 그것을 만족하는 할당이 있어도, 그 할당들은 서로 다를 수 있고 하나로 모이지 않을 수도 있을 것 같습니다. 콤팩트성 정리는 그런 일이 없다는 것입니다. 무한집합의 모순은 늘 유한 개의 논리식 안에서 이미 드러납니다.

까닭은 도출 쪽에 있습니다. 도출은 유한 개의 가정만 쓰므로, 모순인 집합에서는 어느 유한 부분집합이 이미 모순입니다. 완전성 정리가 "무모순"과 "만족가능"을 같게 만들어 주므로, 이 유한성이 만족가능의 유한성으로 옮겨 옵니다.

(3)은 같은 생각을 귀결에 쓴 것입니다. 무한히 많은 가정에서 $A$가 따라 나오면, 그 가운데 유한 개만으로 이미 따라 나옵니다.

## 증명

:::idea
만족가능을 완전성 정리로 무모순으로 바꾸고, 무모순은 도출의 유한성 때문에 유한 부분집합에서 정해진다는 것을 쓴다. (3)은 도출로 옮겨 같은 유한성을 쓴다.
:::

:::proof
**(1)** $\Gamma$가 만족가능하면 $v \models \Gamma$인 할당 $v$가 있고, 유한 부분집합 $\Gamma_0 \subseteq \Gamma$마다 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (3)에 의해 $v \models \Gamma_0$이므로 $\Gamma$는 유한 만족가능하다.

거꾸로 $\Gamma$가 유한 만족가능하다고 하자. $\Gamma$가 모순인 집합이라 가정하면 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (5)에 의해 모순인 유한 부분집합 $\Gamma_0 \subseteq \Gamma$가 있다. 가정에 의해 $\Gamma_0$은 만족가능하므로 [[satisfiable-implies-consistent-propositional|만족가능한 집합은 무모순이다]]의 (1)에 의해 무모순이 되어 어긋난다. 따라서 $\Gamma$는 무모순이고, [[completeness-theorem-propositional|명제 논리의 완전성 정리]]의 (1)에 의해 만족가능하다.

**(2)** (1)의 두 쪽을 부정한 것이다. $\Gamma$가 만족 불가능한 것은 정확히 $\Gamma$가 유한 만족가능하지 않을 때, 곧 만족 불가능한 유한 부분집합이 있을 때이다.

**(3)** $\Gamma_0 \subseteq \Gamma$가 유한집합이고 $\Gamma_0 \models A$이면 [[semantic-entailment|논리적 귀결]]의 (4)에 의해 $\Gamma \models A$이다. 거꾸로 $\Gamma \models A$이면 [[completeness-theorem-propositional|명제 논리의 완전성 정리]]의 (3)에 의해 $\Gamma \vdash A$이고, [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (5)에 의해 $\Gamma$의 유한 부분집합 $\Gamma_0$으로서 $\Gamma_0 \vdash A$인 것이 있다. [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (2)에 의해 $\Gamma_0 \models A$이다.
:::

## 예시와 반례

:::example[무한히 많은 가정 가운데 세 개면 충분한 귀결]
$\Gamma = \{p_1\} \cup \{(p_n \to p_{n+1}) : n \in \mathbb{N}\}$이면 $\Gamma \models p_3$입니다. (3)이 말하는 유한 부분집합으로 $\Gamma_0 = \{p_1, (p_1 \to p_2), (p_2 \to p_3)\}$를 잡을 수 있습니다. $v \models \Gamma_0$이면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)을 두 번 써서 $v \models p_2$, $v \models p_3$이기 때문입니다. 이 $\Gamma_0$에서 원소를 하나라도 빼면 $p_3$이 귀결되지 않습니다. $(p_2 \to p_3)$을 빼면 $v(p_1) = v(p_2) = T$, $v(p_3) = F$인 할당이, $(p_1 \to p_2)$를 빼면 $v(p_1) = T$, $v(p_2) = v(p_3) = F$인 할당이, $p_1$을 빼면 모든 명제 변수에서 $F$인 할당이 나머지를 만족하고 $p_3$을 만족하지 않습니다.
:::

:::counterexample[유한 부분집합을 만족하는 할당이 전체를 만족하지 않는 경우]
$\Gamma = \{p_n : n \in \mathbb{N}\}$로 두고, 자연수 $N$마다 $p_n$에서 $n \le N$일 때만 $T$인 할당을 $v_N$이라 합시다([[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)). $N$번째 항이 $\{p_n : n \le N\}$인 $\mathrm{Frm}$의 집합열은 증가하고 합집합이 $\Gamma$이므로, [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)에 의해 $\Gamma$의 유한 부분집합 $\Gamma_0$마다 $\Gamma_0 \subseteq \{p_n : n \le N\}$인 $N$이 있고, 그러면 $v_N \models \Gamma_0$입니다. 그러나 어느 $v_N$도 $p_{N+1}$을 만족하지 않으므로 $\Gamma$를 만족하지 않습니다. $\Gamma$를 만족하는 할당(모든 명제 변수에서 $T$인 할당)은 따로 있습니다. 콤팩트성 정리는 유한 부분집합마다 쓴 할당 가운데 하나가 전체를 만족한다고 말하지 않고, 전체를 만족하는 할당이 어딘가에 있다고 말합니다.
:::

## 확인 질문

:::check[만족 불가능한 집합 $\Gamma$의 만족 불가능한 유한 부분집합이 공집합일 수 있는가?]
없습니다. [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (4)의 (ii)에 의해 $\emptyset$은 만족가능하므로, (2)가 주는 유한 부분집합은 공집합이 아닙니다.
:::

:::check[$\Gamma$가 유한 만족가능하고 $A$가 논리식이면, $\Gamma \cup \{A\}$와 $\Gamma \cup \{\neg A\}$ 가운데 하나는 유한 만족가능한가?]
그렇습니다. (1)에 의해 $\Gamma$를 만족하는 할당 $v$가 있고, [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (iii)에 의해 $v \models A$이거나 $v \models \neg A$입니다. 그러면 $v$는 $\Gamma \cup \{A\}$나 $\Gamma \cup \{\neg A\}$를 만족하므로 그 집합은 만족가능하고, (1)에 의해 유한 만족가능합니다.
:::
