---
title: 무모순성이 도출되는 논리식
title_en: A Provability Formula Whose Consistency Statement Is Derivable
aliases: [모스토프스키의 증명가능성 논리식, 모스토프스키의 논리식, Mostowski's provability predicate, Mostowski's example]
kind: proposition
field: logic-foundations
msc: ["03F40"]
level: undergrad
summary: 증명 관계를 표현하는 논리식 P 에 "이 도출은 ⊥ 의 도출이 아니다"를 붙인 논리식도 같은 증명 관계를 표현하지만, 그것으로 말한 무모순성은 아무 공리 없이 도출된다. 이 논리식은 도출가능성 조건 (P1)을 만족하고, (P2)와 (P3) 가운데 적어도 하나를 만족하지 않는다. 어긋나는 문장을 셋 가운데 하나로 좁혀 적는다.
requires: [derivability-conditions, diagonal-lemma, axiomatizable-theory, representable-function-and-relation, robinson-arithmetic, derivability-first-order, substitution-of-closed-terms, free-variables-and-sentences, godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, structure-for-a-language, nonstandard-model-of-arithmetic, satisfaction-depends-on-free-variables, recursive-functions-are-representable-in-q]
proof: full
sources:
  - ref: kurahashi-rosser-provability
    loc: "1절 Introduction, p.2, 모스토프스키의 논리식 Pr^M_T(x) 와 로서 논리식에 관한 문단; 2절, Theorem 2.10 의 증명, p.5; 3절, Proposition 3.2, p.6; Corollary 3.3, p.7"
    checked: original
    note: "P^M 은 출처가 Mostowski 의 것이라고 적는 Σ₁ 논리식 ∃y(Prf_T(x, y) ∧ ¬Prf_T(⌜0 ≠ 0⌝, y))에서 0 ≠ 0 을 ⊥ 로 바꾼 것이다. 출처는 PA 를 품는 이론 T 와 Δ₁(PA) 논리식 Prf_T 를 쓰고, 그때 ¬Pr^M_T(⌜0 ≠ 0⌝) 이 'trivially provable in PA' 이며 이 논리식은 'satisfies D1 and D3, it does not satisfy D2'라고 적는다. 출처의 D2, D3 은 이 사이트의 (P2), (P3)이다. 이 항목은 P 가 𝖰 에서 W_Γ 를 표현한다는 것만 가정하므로 (P3)이 성립한다는 것을 말하지 않고, (3)은 둘 가운데 적어도 하나가 깨진다는 것까지만 진술한다. (3)의 세 문장을 고른 방법은 출처 Theorem 2.10 의 증명(p.5)처럼 ϕ ↔ ¬Pr_T(⌜ϕ⌝) 인 문장을 쓰는 것이다. 출처는 로서 증명가능성 논리식에서도 무모순성을 말하는 문장이 PA 에서 도출된다고 적고(Proposition 3.2), 그래서 D2 와 D3 을 모두 만족하는 로서 증명가능성 논리식은 없다고 적는다(Corollary 3.3)."
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Second Incompleteness Theorem 절, Theorem second-incompleteness 뒤의 설명과 유도 G2-1–G2-9, content/incompleteness/incompleteness-provability/second-incompleteness-thm.tex:26–31, 57–94"
    checked: original
    note: "출처는 'the theorem depends on the particular representation of Con_PA (i.e., the particular representation of Prov_PA(y))'(26–28행)라고 적는다. 이 항목은 이 말이 가리키는 일이 실제로 일어나는 예이다. (3)의 증명은 출처의 유도(57–94행)에서 G2-1 부터 G2-8 까지가 쓰는 P2 의 두 사례와 P3 의 한 사례를 골라낸 것이다."
  - ref: sep-goedel-incompleteness
    loc: "3.1절 Preliminaries, 마지막 두 문단"
    checked: original
    note: "출처는 로서의 증명가능성 논리식으로 말한 무모순성은 도출할 수 있다고 적고, 그래서 제2 정리에는 'some further conditions for the provability predicate'가 필요하다고 설명한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{Prv}[A]$와 도출가능성 조건 (P1), (P2), (P3)은 [[derivability-conditions|도출가능성 조건]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이며, 결정가능한 문장 집합과 $2$자리 관계 $W_\Gamma$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이며, 괴델 수는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다. $\operatorname{FV}$와 $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입은 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이며, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 아래에서 $\vdash$는 $\vdash_{L_A}$이다. $\ulcorner \bot \urcorner = 3$이다([[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (3)(i)).

$\Gamma$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이며, $L_A$-논리식 $P$가 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다고 하자.
$$
\begin{gathered}
P^{\mathsf{M}} = \bigl(P \land \neg P(\underline{3}/x_1)\bigr), \\
\operatorname{Prv} = \exists x_2\, P^{\mathsf{M}}
\end{gathered}
$$
으로 둔다. 다음이 성립한다.

1. (같은 관계를 표현한다) $\Gamma$가 무모순이면 $P^{\mathsf{M}}$도 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다. 그래서 $\operatorname{Prv}$는 $\Gamma$에서 (P1)을 만족하고, 모든 $L_A$-문장 $A$에서 $\mathfrak{N} \models \operatorname{Prv}[A]$인 것은 정확히 $\Gamma \vdash A$일 때이다.
2. (무모순성이 도출된다) $\vdash \neg \operatorname{Prv}[\bot]$이다. 따라서 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이다.
3. (깨지는 조건) $\Gamma$가 무모순이라 하자. $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$인 $L_A$-문장 $D$가 있다. 그런 $D$마다 $E = \operatorname{Prv}[D]$로 두면 다음 세 문장 가운데 적어도 하나는 $\Gamma$에서 도출되지 않는다.
   - (가) $\operatorname{Prv}[D \to (E \to \bot)] \to (\operatorname{Prv}[D] \to \operatorname{Prv}[E \to \bot])$
   - (나) $\operatorname{Prv}[E \to \bot] \to (\operatorname{Prv}[E] \to \operatorname{Prv}[\bot])$
   - (다) $\operatorname{Prv}[D] \to \operatorname{Prv}\bigl[\operatorname{Prv}[D]\bigr]$

   (가)와 (나)는 (P2)의 문장이고 (다)는 (P3)의 문장이므로, $\operatorname{Prv}$는 $\Gamma$에서 (P2)와 (P3) 가운데 적어도 하나를 만족하지 않는다. (P3)을 만족하면 (P2)를 만족하지 않고, (P2)를 만족하면 (P3)을 만족하지 않는다.
:::

:::english
Let $\Gamma \supseteq \mathsf{Q}$ be a decidable set of $L_A$-sentences and let $P$ represent $W_\Gamma$ in $\mathsf{Q}$. Put $P^{\mathsf{M}} = (P \land \neg P(\underline{3}/x_1))$, where $3 = \ulcorner \bot \urcorner$, and $\operatorname{Prv} = \exists x_2\, P^{\mathsf{M}}$. (1) If $\Gamma$ is consistent, $P^{\mathsf{M}}$ also represents $W_\Gamma$ in $\mathsf{Q}$; hence $\operatorname{Prv}$ satisfies (P1), and $\mathfrak{N} \models \operatorname{Prv}[A]$ iff $\Gamma \vdash A$. (2) $\vdash \neg \operatorname{Prv}[\bot]$. (3) If $\Gamma$ is consistent, there is a sentence $D$ with $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$, and for every such $D$, with $E = \operatorname{Prv}[D]$, at least one of the instances (가), (나) of (P2) and the instance (다) of (P3) is not derivable from $\Gamma$. So $\operatorname{Prv}$ fails at least one of (P2) and (P3).
:::

## 직관

"$\Gamma$는 무모순이다"를 산술의 문장으로 적는 자연스러운 방법은 "$\bot$의 도출이 없다", 곧 $\neg \operatorname{Prv}[\bot]$입니다. 그런데 이 문장은 $\operatorname{Prv}$를 어떻게 적었느냐에 따라 달라집니다.

$P^{\mathsf{M}}(x_1, x_2)$는 "$x_2$는 $x_1$의 도출이고, $\bot$의 도출은 아니다"를 말합니다. $\Gamma$가 무모순이면 $\bot$의 도출은 아예 없으니 뒤에 붙인 조건은 수 하나하나에서 언제나 참입니다. 그래서 $P^{\mathsf{M}}$은 $P$와 똑같은 관계를 표현합니다. 하지만 $x_1$에 $\bot$을 넣으면 "$x_2$는 $\bot$의 도출이고 $\bot$의 도출이 아니다"가 되어, 이런 $x_2$가 없다는 것은 $\Gamma$의 공리를 하나도 쓰지 않고 나옵니다. $\Gamma$가 자신의 무모순성에 대해 무언가를 알아낸 것이 아니라, 묻는 말을 바꾸어 답을 말 속에 넣은 것입니다.

그 대가는 도출가능성 조건에서 드러납니다. (P1)은 표현만으로 나오므로 그대로 남지만 (P2)와 (P3)을 함께 만족할 수는 없습니다. 둘 가운데 어느 것이 깨지는지는 이 항목의 가정만으로는 말하지 않습니다. 출처로 삼은 구라하시의 논문은 페아노 산술을 품는 이론과 알맞은 꼴의 $P$에서는 (P3)이 성립하고 (P2)가 깨진다고 적습니다.

## 증명

:::idea
(1)은 $\Gamma$가 무모순이라 $\mathsf{Q}$가 모든 $d$에서 $\neg P(\underline{3}, \underline{d})$를 도출한다는 것이다. (2)는 $C \land \neg C$ 꼴에서 나온다. (3)은 세 문장이 모두 도출된다면 $\operatorname{Prv}[D] \to \operatorname{Prv}[\bot]$이 도출되고, (2)와 합쳐 $D$가 도출되어 무모순과 어긋난다는 것이다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[substitution-of-closed-terms|닫힌 항의 대입]]을 "대입"으로 줄여 쓰고 그 번호를 그대로 쓴다. 관계의 표현의 정의에 의해 $\operatorname{FV}(P) \subseteq \{x_1, x_2\}$이고, $C = P(\underline{3}/x_1)$로 두면 대입 (3)에 의해 $\operatorname{FV}(C) \subseteq \{x_2\}$이다. 그래서 $\operatorname{FV}(P^{\mathsf{M}}) \subseteq \{x_1, x_2\}$이고 $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$이다. $x_1 \notin \operatorname{FV}(C)$이므로 대입 (4)에 의해 모든 수 $a$에서 $C(\underline{a}/x_1) = C$이고, 대입의 정의에 의해
$$
P^{\mathsf{M}}(\underline{a}/x_1) = \bigl(P(\underline{a}/x_1) \land \neg C\bigr)
$$
이다. $C(\underline{d}/x_2) = P(\underline{3}, \underline{d})$이므로 모든 수 $a$, $d$에서
$$
P^{\mathsf{M}}(\underline{a}, \underline{d}) = \bigl(P(\underline{a}, \underline{d}) \land \neg P(\underline{3}, \underline{d})\bigr)
$$
이다.

**(1)** $\Gamma$가 무모순이라 하자. $\Gamma \nvdash \bot$이고 $\ulcorner \bot \urcorner = 3$이며 괴델 수는 단사이므로, [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에 의해 $W_\Gamma(3, d)$인 $d$는 없다. $P$가 $W_\Gamma$를 표현하므로 모든 $d$에서 $\mathsf{Q} \vdash \neg P(\underline{3}, \underline{d})$이다. 수 $a$, $d$를 잡자. $W_\Gamma(a, d)$이면 $\mathsf{Q} \vdash P(\underline{a}, \underline{d})$이므로 도출 (7)(i)에 의해 $\mathsf{Q} \vdash P^{\mathsf{M}}(\underline{a}, \underline{d})$이다. $W_\Gamma(a, d)$가 아니면 $\mathsf{Q} \vdash \neg P(\underline{a}, \underline{d})$이다. 도출 (2)와 (7)(i)에 의해 $\{P^{\mathsf{M}}(\underline{a}, \underline{d})\} \vdash P(\underline{a}, \underline{d})$이므로 도출 (7)(iv)에 의해 $\mathsf{Q} \vdash \neg P^{\mathsf{M}}(\underline{a}, \underline{d})$이다. 그래서 $P^{\mathsf{M}}$은 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다. 나머지는 [[derivability-conditions|도출가능성 조건]]의 (3)을 $P^{\mathsf{M}}$에 쓴 것이다.

**(2)** 위의 식에 $a = 3$을 넣으면 $P^{\mathsf{M}}(\underline{3}/x_1) = (C \land \neg C)$이고, $x_2 \ne x_1$이므로 $\operatorname{Prv}[\bot] = \exists x_2\, (C \land \neg C)$이다. 매개 상수 $\mathfrak{b} = \mathfrak{a}_1$을 잡자. 도출 (2)와 (7)(i)에 의해 $\{(C \land \neg C)(\mathfrak{b}/x_2)\}$는 $C(\mathfrak{b}/x_2)$와 $\neg C(\mathfrak{b}/x_2)$를 도출하고, 도출 (7)(iv)의 둘째 문장에 의해 $\bot$을 도출한다. $\mathfrak{b}$는 $L_A$-논리식 $C \land \neg C$에도 $\bot$에도 나오지 않으므로, 도출 (2)와 (7)(vii)의 둘째 문장($\Delta = \emptyset$)에 의해 $\{\operatorname{Prv}[\bot]\} \vdash \bot$이다. 도출 (7)(iv)의 첫 문장에 의해 $\vdash \neg \operatorname{Prv}[\bot]$이고, 도출 (3)에 의해 $\Gamma$도 이것을 도출한다.

**(3)** $B = \neg \operatorname{Prv}$는 $\operatorname{FV}(B) \subseteq \{x_1\}$인 $L_A$-논리식이므로 [[diagonal-lemma|대각화 보조정리]]의 (3)과 도출가능성 조건의 (1)에 의해 $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$인 $L_A$-문장 $D$가 있다. 그런 $D$를 하나 잡고 $E = \operatorname{Prv}[D]$라 하자. (가), (나), (다)가 모두 $\Gamma$에서 도출된다고 가정한다.

$\Gamma \cup \{D, E\}$는 도출 (7)(i)과 (7)(iii)에 의해 $\neg E$를 도출하고 $E$도 도출하므로 $\bot$을 도출한다. 도출 (8)을 두 번 쓰면 $\Gamma \vdash D \to (E \to \bot)$이다. (1)에 의해 (P1)이 성립하므로 $\Gamma \vdash \operatorname{Prv}[D \to (E \to \bot)]$이고, (가)와 도출 (7)(iii)에 의해 $\Gamma \vdash E \to \operatorname{Prv}[E \to \bot]$이다.

$\Delta = \Gamma \cup \{E\}$로 두자. 도출 (2), (3), (7)(iii)에 의해 $\Delta \vdash \operatorname{Prv}[E \to \bot]$이고, (다)에 의해 $\Delta \vdash \operatorname{Prv}[E]$이다. (나)에 의해 $\Delta \vdash \operatorname{Prv}[\bot]$이다. (2)와 도출 (7)(iv)의 둘째 문장에 의해 $\Delta \vdash \bot$이고, 그 첫 문장에 의해 $\Gamma \vdash \neg E$이다. $D$를 잡은 방법과 도출 (7)(i), (7)(iii)에 의해 $\Gamma \vdash D$이다. (P1)에 의해 $\Gamma \vdash \operatorname{Prv}[D]$, 곧 $\Gamma \vdash E$이므로 도출 (7)(iv)의 둘째 문장에 의해 $\Gamma \vdash \bot$이다. 이것은 $\Gamma$가 무모순이라는 것과 어긋난다. 그래서 (가), (나), (다) 가운데 적어도 하나는 도출되지 않는다.

(P2)를 만족하면 (가)와 (나)가 도출되고 (P3)을 만족하면 (다)가 도출되므로 마지막 두 문장이 나온다.
:::

## 예시와 반례

:::example[𝔑 에서의 참으로는 구별되지 않는 두 논리식]
$\Gamma = \mathsf{Q}$라 합시다. $\mathsf{Q}$는 유한집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 결정가능하고, [[robinson-arithmetic|로빈슨 산술]]의 (4)에 의해 무모순입니다. $W_{\mathsf{Q}}$를 표현하는 $P$를 잡으면([[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)) 두 논리식 $\exists x_2\, P$와 $\exists x_2\, P^{\mathsf{M}}$은 $\mathfrak{N}$에서 같은 수의 집합을 정의합니다. (1)과 [[derivability-conditions|도출가능성 조건]]의 (3)에 의해 둘 다 "$\mathsf{Q}$에서 도출되는 문장의 괴델 수 전체"입니다. $\mathfrak{N}$에서 참인지만 보아서는 둘을 구별할 수 없고, 둘로 말한 무모순성은 모두 $\mathfrak{N}$에서 참입니다. (2)는 그 가운데 뒤의 것이 $\mathsf{Q}$에서 도출된다는 것을 보입니다. 앞의 것이 도출되는지는 이 항목이 말하지 않습니다.
:::

:::counterexample[모순인 Γ 에서는 (1)과 (3)이 성립하지 않는다]
$\Gamma = \mathsf{Q} \cup \{\bot\}$은 유한집합이라 결정가능하고 모순인 집합입니다. $\bot$의 도출의 부호 $d$를 잡으면 $W_\Gamma(3, d)$입니다. 그런데 $P^{\mathsf{M}}(\underline{3}, \underline{d}) = (P(\underline{3}, \underline{d}) \land \neg P(\underline{3}, \underline{d}))$는 $\mathsf{Q}$에서 도출되지 않습니다. $\mathsf{Q}$가 이것을 도출하면 모순인 집합이 되기 때문입니다. 그래서 $P^{\mathsf{M}}$은 이 $W_\Gamma$를 표현하지 않습니다. (3)의 세 문장은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)(i)에 의해 모두 $\Gamma$에서 도출됩니다. (2)는 $\Gamma$의 무모순을 가정하지 않으므로 여기서도 성립합니다.
:::

## 확인 질문

:::check[(2)의 증명은 $P$가 $W_\Gamma$를 표현한다는 것을 어디에서 쓰는가?]
표현의 정의 가운데 $\operatorname{FV}(P) \subseteq \{x_1, x_2\}$만 씁니다. 자유변수가 그 안에 드는 $L_A$-논리식 $P$라면 무엇이든 $\vdash \neg \exists x_2\, (P(\underline{3}/x_1) \land \neg P(\underline{3}/x_1))$입니다. 그래서 (2)에서 도출된 문장은 $\Gamma$의 도출에 대해 새로 알려 주는 것이 없습니다. 이 문장이 무모순성을 말하게 되는 것은 (1)이 있기 때문입니다.
:::

:::check[(3)에서 $D$는 $\Gamma$에서 도출되는가?]
도출되지 않습니다. $\Gamma \vdash D$이면 (P1)에 의해 $\Gamma \vdash \operatorname{Prv}[D]$이고, $D$를 잡은 방법에 의해 $\Gamma \vdash \neg \operatorname{Prv}[D]$이므로 $\Gamma$가 모순인 집합이 됩니다. 이 논법은 (P2)도 (P3)도 쓰지 않습니다. 그래서 이 $\operatorname{Prv}$에서는 무모순성을 말하는 $\neg \operatorname{Prv}[\bot]$은 도출되지만 $D$는 도출되지 않습니다.
:::
