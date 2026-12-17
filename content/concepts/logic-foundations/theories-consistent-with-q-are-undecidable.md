---
title: 𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다
title_en: Theories Consistent with Q Are Undecidable
aliases: [𝖰 와 어긋나지 않는 집합의 결정 불가능성, 𝖰 의 공리의 논리곱, theories consistent with Q are undecidable]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D35", "03B25"]
level: undergrad
summary: "L_A-문장의 집합 Γ 에 대해 Γ ∪ 𝖰 가 무모순이면, Γ 의 정리 전체의 괴델 수의 집합은 결정가능 집합이 아니다. Γ 가 𝖰 를 품지 않아도 된다. 𝖰 의 여덟 공리의 논리곱 E_𝖰 로 Γ ∪ 𝖰 ⊢ A 와 Γ ⊢ (E_𝖰 → A) 가 같은 말이 되므로, Γ ⊢ (E_𝖰 → A) 인 문장 A 의 괴델 수 전체가 𝖰 가 도출하는 문장과 부정을 도출하는 문장을 결정가능 집합으로 분리하게 되기 때문이다. 𝔑 에서 참인 문장만으로 된 집합의 정리 전체도 결정가능하지 않다."
requires: [computable-inseparability-of-q, complete-axiomatizable-theory-is-decidable, axiomatizable-theory, robinson-arithmetic, basic-facts-provable-in-q, derivability-first-order, numeral-and-substitution-are-primitive-recursive, godel-numbering-of-strings, code-of-finite-sequence, codes-of-terms-and-formulas-are-primitive-recursive, decidable-set-and-relation, partial-recursive-function, primitive-recursive-function, basic-primitive-recursive-functions, structure-for-a-language, satisfaction-depends-on-free-variables, consistent-extensions-of-q-are-undecidable]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Theories Consistent with Q are Undecidable 절, Theorem 과 증명, content/incompleteness/theories-computability/consis-with-q.tex:11–47"
    checked: original
    note: "출처의 Theorem(16–20행)은 산술의 언어의 이론 T 가 Q 와 함께 무모순이면(T ∪ Q 가 무모순이면) T 는 결정가능하지 않다는 것으로 (2)와 같은 내용이다. 출처에서 이론은 도출에 닫힌 문장 집합이므로(같은 장 introduction.tex:31–34) T 의 정리 전체는 T 자신이다. 이 항목의 Γ 는 도출에 닫혀 있지 않아도 되고, 결정가능하지 않다고 하는 것은 Γ 의 정리 전체이다. 증명(22–47행)은 E = Q₁ ∧ … ∧ Q₈ 과 C = {A : T ⊢ E → A} 를 두고, C 가 Q 와 Q̄ 의 계산 가능한 분리가 된다는 것을 연역 정리로 보인다. 이 항목도 같은 길이다. 이 절의 증명은 Q ⊢ A 이면 1차 논리에서 E → A 가 도출된다는 방향을 쓰고, (1)의 두 방향은 Representability in Q 장 undecidability.tex:69–71 이 'Q ⊢ A iff ⊢ T → A'(T 는 Q 의 공리의 논리곱)로 적는다. 출처의 C 는 문장의 집합이고, 이 항목은 문장의 괴델 수가 아닌 수를 C 밖에 둔다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(분리 불가능성에 𝖰 의 무모순이 쓰이지 않음, 분리 집합 C 의 두 조건을 따라감)"
updated: 2026-12-17
---

:::statement
로빈슨 산술 $\mathsf{Q}$와 그 공리 $\mathsf{Q}_1, \dots, \mathsf{Q}_8$은 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 유한 논리곱 $(B_0 \land \cdots \land B_n)$은 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 것이다. 정리 전체 $\operatorname{Thm}(\Gamma)$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이며, $\Theta^{\neg}_\Gamma$와 결정가능 집합으로 분리되지 않는다는 것은 [[computable-inseparability-of-q|𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고 $\vdash$는 $\vdash_{L_A}$이다. $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이며, $\mathfrak{N} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 아래에서 $\Gamma \subseteq \mathrm{Sent}_{L_A}$이다.

**𝖰 의 공리의 논리곱.** $k \in \{0, \dots, 7\}$마다 $B_k = \mathsf{Q}_{k+1}$로 두고, 유한 논리곱 $(B_0 \land \cdots \land B_7)$을 $E_{\mathsf{Q}}$로 쓴다. 화면에서는 $(\mathsf{Q}_1 \land \cdots \land \mathsf{Q}_8)$로도 적는다.

1. (공리를 문장 하나로) $E_{\mathsf{Q}}$는 $L_A$-문장이다. 모든 $L_A$-문장 $A$에서 $\Gamma \cup \mathsf{Q} \vdash A$인 것은 정확히 $\Gamma \vdash (E_{\mathsf{Q}} \to A)$일 때이다. 특히 $\mathsf{Q} \vdash A$인 것은 정확히 $\vdash (E_{\mathsf{Q}} \to A)$일 때이다.
2. (결정가능하지 않다) $\Gamma \cup \mathsf{Q}$가 무모순이면 $\Theta_\Gamma$는 결정가능 집합이 아니다.
3. ($\mathfrak{N}$에서 참인 문장) $\Gamma$의 모든 원소 $A$에서 $\mathfrak{N} \models A$이면 $\Theta_\Gamma$는 결정가능 집합이 아니다.
:::

:::english
Let $E_{\mathsf{Q}} = (\mathsf{Q}_1 \land \cdots \land \mathsf{Q}_8)$ and $\Gamma \subseteq \mathrm{Sent}_{L_A}$.

1. $E_{\mathsf{Q}}$ is an $L_A$-sentence, and for every $L_A$-sentence $A$, $\Gamma \cup \mathsf{Q} \vdash A$ iff $\Gamma \vdash (E_{\mathsf{Q}} \to A)$; in particular $\mathsf{Q} \vdash A$ iff $\vdash (E_{\mathsf{Q}} \to A)$.
2. If $\Gamma \cup \mathsf{Q}$ is consistent, then $\Theta_\Gamma$ is not decidable.
3. If every sentence of $\Gamma$ is true in $\mathfrak{N}$, then $\Theta_\Gamma$ is not decidable.
:::

:::idea
[[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]는 $\mathsf{Q} \subseteq \Gamma$를 가정했습니다. 그 가정이 쓰인 곳은 "$\mathsf{Q}$가 도출하는 것은 $\Gamma$도 도출한다"였습니다. 여기서는 그 자리를 $\mathsf{Q}$의 공리를 앞에 붙인 조건문으로 채웁니다. $\Gamma$가 $\mathsf{Q}$를 품지 않아도 $\Gamma \vdash (E_{\mathsf{Q}} \to A)$는 "$\mathsf{Q}$의 공리를 더하면 $A$가 도출된다"는 뜻이므로, $\mathsf{Q}$가 도출하는 $A$는 모두 이 조건을 만족합니다. 반대로 $\mathsf{Q}$가 부정을 도출하는 $A$가 이 조건을 만족하면 $\Gamma \cup \mathsf{Q}$에서 $A$와 $\neg A$가 함께 도출되므로, $\Gamma \cup \mathsf{Q}$가 무모순이면 그럴 수 없습니다. 그래서 이 조건을 만족하는 문장의 괴델 수 전체는 $\Theta_{\mathsf{Q}}$를 품고 $\Theta^{\neg}_{\mathsf{Q}}$와 만나지 않습니다. $\Theta_\Gamma$가 결정가능하면 이 집합도 결정가능해져서, 둘이 결정가능 집합으로 분리되지 않는다는 것과 어긋납니다.
:::

:::proof
**(1)** [[robinson-arithmetic|로빈슨 산술]]의 (1)에 의해 $\mathsf{Q}_1, \dots, \mathsf{Q}_8$은 $L_A$-문장이므로, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (1)(ii)에 의해 $E_{\mathsf{Q}}$는 자유변수가 없는 $L_A$-논리식, 곧 $L_A$-문장이다.

$A$가 $L_A$-문장이라 하자. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (8)에 의해 $\Gamma \vdash (E_{\mathsf{Q}} \to A)$인 것은 정확히 $\Gamma \cup \{E_{\mathsf{Q}}\} \vdash A$일 때이므로, $\Gamma \cup \mathsf{Q} \vdash A$와 $\Gamma \cup \{E_{\mathsf{Q}}\} \vdash A$가 같은 말임을 보이면 된다.

1차 논리의 도출 가능과 무모순의 (2)에 의해 $\Gamma \cup \{E_{\mathsf{Q}}\} \vdash E_{\mathsf{Q}}$이므로 𝖰 가 도출하는 숫자항의 사실의 (1)(iv)(c)에 의해 모든 $k$에서 $\Gamma \cup \{E_{\mathsf{Q}}\} \vdash \mathsf{Q}_k$이고, 같은 (2)에 의해 $\Gamma$의 원소도 모두 $\Gamma \cup \{E_{\mathsf{Q}}\}$에서 도출된다. 그래서 $\Gamma \cup \mathsf{Q} \vdash A$이면 1차 논리의 도출 가능과 무모순의 (5)에 의해 $\Gamma \cup \{E_{\mathsf{Q}}\} \vdash A$이다. 거꾸로 1차 논리의 도출 가능과 무모순의 (2)에 의해 모든 $k$에서 $\Gamma \cup \mathsf{Q} \vdash \mathsf{Q}_k$이므로 𝖰 가 도출하는 숫자항의 사실의 (1)(iv)(c)에 의해 $\Gamma \cup \mathsf{Q} \vdash E_{\mathsf{Q}}$이고, $\Gamma$의 원소도 모두 $\Gamma \cup \mathsf{Q}$에서 도출된다. 그래서 $\Gamma \cup \{E_{\mathsf{Q}}\} \vdash A$이면 1차 논리의 도출 가능과 무모순의 (5)에 의해 $\Gamma \cup \mathsf{Q} \vdash A$이다. $\Gamma = \emptyset$이면 마지막 문장이 된다.

**(2)** $\Gamma \cup \mathsf{Q}$가 무모순이고 $\Theta_\Gamma$가 결정가능 집합이라 하자. $e = \ulcorner E_{\mathsf{Q}} \urcorner$으로 두고, $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 $\operatorname{conc}(\operatorname{conc}(19, e), a) \in \Theta_\Gamma$인 $a$ 전체를 $C$라 하자. $\operatorname{conc}$은 [[code-of-finite-sequence|유한열의 부호]]의 것이다.

먼저 $C$는 결정가능 집합이다. [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 $\langle b, a \rangle$에서의 값이 $\operatorname{conc}(\operatorname{conc}(19, b), a)$인 함수는 원시 재귀이므로, [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)의 $\operatorname{Const}^1_e$와 $\operatorname{Proj}^1_1$을 합성한 함수, 곧 $a$에서의 값이 $\operatorname{conc}(\operatorname{conc}(19, e), a)$인 $1$자리 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이고, [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 정의에 의해 재귀 함수이다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7), (3)에 의해 이 함수를 $\Theta_\Gamma$에 대입한 $1$자리 관계는 재귀 관계이다. [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 원시 재귀이므로, 재귀 관계와 결정가능 집합의 (1), (2), (7)에 의해 그 교집합 $C$는 결정가능 집합이다.

$A$가 $L_A$-문장이면 $(E_{\mathsf{Q}} \to A)$도 $L_A$-문장이고, 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (1)에 의해 $\ulcorner (E_{\mathsf{Q}} \to A) \urcorner = \operatorname{conc}(\operatorname{conc}(19, e), \ulcorner A \urcorner)$이다. 괴델 수 매기기는 단사이므로([[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)) $\ulcorner A \urcorner \in C$인 것은 정확히 $(E_{\mathsf{Q}} \to A) \in \operatorname{Thm}(\Gamma)$, 곧 $\Gamma \vdash (E_{\mathsf{Q}} \to A)$일 때이다.

$\Theta_{\mathsf{Q}} \subseteq C$이다. $a \in \Theta_{\mathsf{Q}}$이면 $a = \ulcorner A \urcorner$이고 $\mathsf{Q} \vdash A$인 $L_A$-문장 $A$가 있다. (1)에 의해 $\vdash (E_{\mathsf{Q}} \to A)$이고, 1차 논리의 도출 가능과 무모순의 (3)에 의해 $\Gamma \vdash (E_{\mathsf{Q}} \to A)$이므로 $a \in C$이다.

$C \cap \Theta^{\neg}_{\mathsf{Q}} = \emptyset$이다. $a \in \Theta^{\neg}_{\mathsf{Q}}$이면 $a = \ulcorner A \urcorner$이고 $\mathsf{Q} \vdash \neg A$인 $L_A$-문장 $A$가 있으며, 1차 논리의 도출 가능과 무모순의 (3)에 의해 $\Gamma \cup \mathsf{Q} \vdash \neg A$이다. $a \in C$라면 $\Gamma \vdash (E_{\mathsf{Q}} \to A)$이므로 (1)에 의해 $\Gamma \cup \mathsf{Q} \vdash A$이고, 1차 논리의 도출 가능과 무모순의 (11)(i)에 의해 $\Gamma \cup \mathsf{Q}$는 모순인 집합이 되어 가정과 어긋난다.

그래서 $C$는 $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$의 결정가능한 분리이고, 이것은 [[computable-inseparability-of-q|𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다]]의 (2)와 어긋난다. 따라서 $\Theta_\Gamma$는 결정가능 집합이 아니다.

**(3)** 로빈슨 산술의 (2)에 의해 $\mathfrak{N} \models \mathsf{Q}$이므로 $\Gamma \cup \mathsf{Q}$의 모든 원소가 $\mathfrak{N}$에서 참이고, $\Gamma \cup \mathsf{Q} \subseteq \mathrm{Sent}_{L_A}$이다. 같은 항목의 (4)에 의해 $\Gamma \cup \mathsf{Q}$는 무모순이고, (2)에 의해 $\Theta_\Gamma$는 결정가능 집합이 아니다.
:::

:::example[𝖰 를 품지 않는 참인 문장 하나]
$\Gamma = \{\forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1\}$로 두자. [[robinson-arithmetic|로빈슨 산술]]의 (6)에 의해 이 문장은 $\mathfrak{N}$에서 참이고 $\mathsf{Q}$에서 도출되지 않는다. $\Gamma$는 원소가 하나이고 $\mathsf{Q}$는 서로 다른 원소 여덟 개를 가지므로 $\mathsf{Q} \not\subseteq \Gamma$이고, [[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (2)는 이 $\Gamma$에 쓸 수 없다. (3)에 의해 $\Theta_\Gamma$는 결정가능 집합이 아니다. $\Gamma$는 원소가 하나인 유한집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4), (5)에 의해 $\Theta_\Gamma$는 계산 가능 열거 집합이다.
:::

:::counterexample[스스로 모순인 문장 하나]
$\Gamma = \{\neg\, \dot{0} \doteq \dot{0}\}$로 두자. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(viii)에 의해 $\vdash \dot{0} \doteq \dot{0}$이므로 $\Gamma$는 모순인 집합이고 $\Gamma \cup \mathsf{Q}$도 모순인 집합이다. [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 (2)에 의해 $\Theta_\Gamma = \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 이것은 원시 재귀이므로 결정가능 집합이다. (2)의 가정 "$\Gamma \cup \mathsf{Q}$가 무모순"을 빼면 결론도 없다.
:::

:::check[Γ = {¬∀x₁¬x₁ ≐ ṡx₁} 에 (2) 를 쓸 수 있는가?]
쓸 수 있다. $A = \forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1$로 두면 $\Gamma \cup \mathsf{Q} = \mathsf{Q} \cup \{\neg A\}$이다. [[robinson-arithmetic|로빈슨 산술]]의 (6)에 의해 $\mathsf{Q} \vdash A$가 아니므로, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)(iii)에 의해 $\mathsf{Q} \cup \{\neg A\}$는 무모순이다. 그래서 (2)에 의해 $\Theta_\Gamma$는 결정가능 집합이 아니다. $\Gamma$의 원소 $\neg A$는 $\mathfrak{N}$에서 거짓이므로 (3)으로는 이것을 얻을 수 없다.
:::
