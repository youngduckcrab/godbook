---
title: 뢰브 정리의 안쪽 꼴과 괴델 문장
title_en: The Formalized Löb Theorem and Gödel Sentences
aliases: [형식화된 뢰브의 정리, 안쪽 뢰브 정리, 형식화된 제2 불완전성 정리, 괴델 문장과 무모순성 문장의 동치, formalized Löb's theorem, internal Löb's theorem, Gödel–Löb axiom, formalized second incompleteness theorem]
kind: proposition
field: logic-foundations
msc: ["03F45", "03F40"]
level: undergrad
summary: 로빈슨 산술 𝖰 를 품는 Γ 에서 Prv 가 도출가능성 조건을 만족하면, 뢰브의 정리를 Prv 안에서 말한 함의 Prv[Prv[A] → A] → Prv[A] 가 Γ 에서 도출된다. 또 "나는 도출되지 않는다"를 말하는 문장은 모두 무모순성을 말하는 문장 ¬Prv[⊥] 과 Γ 에서 동치이고, 따라서 서로도 동치이다.
requires: [derivability-conditions, lob-theorem, diagonal-lemma, mostowski-provability-formula, derivability-first-order, robinson-arithmetic, free-variables-and-sentences, structure-for-a-language, godel-first-incompleteness-theorem]
proof: full
sources:
  - ref: sep-logic-provability
    loc: "1절 The history of provability logic, 뢰브의 정리의 형식화된 꼴; 2.1절 Axioms and rules, 공리 (GL); 4.1절 Arithmetical soundness"
    checked: original
    note: "(1)은 출처가 페아노 산술에 대해 'a formalized version of his theorem'이라고 적는 함의이고, 출처의 공리 (GL)을 문장으로 읽은 것이다. 출처는 증명을 'the proof of the formalized version is similar'라고만 하고 뢰브의 정리의 증명을 싣는다. 이 항목의 (1)의 증명은 뢰브의 정리를 문장 Prv[Prv[A] → A] → Prv[A] 자신에 쓰는 것이다. 2.1절은 공리 (GL)에서 A 를 ⊥ 로 둔 □(□⊥ → ⊥) → □⊥ 를 예로 든다. (2)는 이것의 대우에 해당한다."
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Second Incompleteness Theorem 절, 유도 G2-1–G2-9 와 연습문제, content/incompleteness/incompleteness-provability/second-incompleteness-thm.tex:33–94, 105–107"
    checked: original
    note: "(3)의 한 방향 ¬Prv[⊥] → D 는 출처의 유도(57–86행)이고, 거꾸로 방향 D → ¬Prv[⊥] 은 출처의 연습문제(105–107행)이다. 출처는 PA 와 그 괴델 문장에 대해 적고, 이 항목은 조건을 만족하는 Γ, Prv 와 Γ ⊢ D ↔ ¬Prv[D] 인 모든 문장 D 에 대해 적는다. 확인 질문 '(3)과 괴델 문장이 도출되지 않는다는 것만으로 제2 불완전성 정리를 얻을 수 있는가?' 의 길은 출처가 유도 앞에서 말로 적는 괴델의 논법(33–55행)이다."
  - ref: sep-goedel-incompleteness
    loc: "3.1절 Preliminaries; 3.2절 Derivability Conditions, 조건 목록 뒤의 문단"
    checked: original
    note: "출처는 조건을 만족하면 F ⊢ G_F ↔ Cons(F) 를 보이기 어렵지 않다고 적고(3.2절), 여기서 제1 불완전성 정리로 제2 불완전성 정리를 얻는다. 이것이 (3)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{Prv}[A]$와 도출가능성 조건 (P1), (P2), (P3)은 [[derivability-conditions|도출가능성 조건]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 것이며, $\operatorname{FV}$, 문장, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고, $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$인 $L_A$-논리식 $\operatorname{Prv}$가 $\Gamma$에서 도출가능성 조건을 만족한다고 하자. 다음이 성립한다.

1. (뢰브 정리의 안쪽 꼴) 모든 $L_A$-문장 $A$에서
   $$
   \Gamma \vdash \operatorname{Prv}\bigl[\operatorname{Prv}[A] \to A\bigr] \to \operatorname{Prv}[A]
   $$
   이다.
2. (제2 불완전성 정리의 안쪽 꼴) $\Gamma \vdash \neg \operatorname{Prv}[\bot] \to \neg \operatorname{Prv}\bigl[\neg \operatorname{Prv}[\bot]\bigr]$이다.
3. (괴델 문장) $D$가 $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$인 $L_A$-문장이면 $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[\bot]$이다.
4. (괴델 문장은 $\Gamma$에서 하나뿐이다) $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$인 $L_A$-문장 $D$가 있고, $D$와 $D'$이 그런 문장이면 $\Gamma \vdash D \leftrightarrow D'$이다. $\Gamma$가 무모순이면 그런 $D$는 $\Gamma$에서 도출되지 않고, $\Gamma \vdash \neg D$인 것은 정확히 $\Gamma \vdash \operatorname{Prv}[\bot]$일 때이다.
:::

:::english
Let $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$ and let $\operatorname{Prv}$ satisfy the derivability conditions over $\Gamma$. (1) $\Gamma \vdash \operatorname{Prv}[\operatorname{Prv}[A] \to A] \to \operatorname{Prv}[A]$ for every $L_A$-sentence $A$. (2) $\Gamma \vdash \neg \operatorname{Prv}[\bot] \to \neg \operatorname{Prv}[\neg \operatorname{Prv}[\bot]]$. (3) If $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$, then $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[\bot]$. (4) Such sentences $D$ exist, and any two of them are equivalent over $\Gamma$. If $\Gamma$ is consistent, such a $D$ is not derivable from $\Gamma$, and $\Gamma \vdash \neg D$ if and only if $\Gamma \vdash \operatorname{Prv}[\bot]$.
:::

## 직관

뢰브의 정리는 $\Gamma$ 바깥에서 하는 말입니다. "$\operatorname{Prv}[A] \to A$가 도출되면 $A$가 도출된다." 이 말에서 "도출된다"를 $\operatorname{Prv}$로 바꾸면 산술의 문장 하나가 되고, (1)은 $\Gamma$가 그 문장을 도출한다고 말합니다. $A = \bot$을 넣은 것이 (2)와 거의 같은 말입니다. "내가 무모순이면 나는 내가 무모순이라는 것을 증명하지 못한다"를 $\Gamma$가 스스로 도출합니다. 무모순인 $\Gamma$가 도출하지 못하는 것은 이 함의의 앞부분입니다.

(3)은 괴델 문장이 무엇이었는지를 알려 줍니다. [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 괴델 문장은 "나는 도출되지 않는다"는 자기 지시로 만들어져 뜻을 짐작하기 어려웠습니다. 조건을 만족하는 $\operatorname{Prv}$에서는 그런 문장이 모두 "$\bot$은 도출되지 않는다"와 $\Gamma$에서 동치입니다. 그래서 자기 지시를 어떻게 만들었든, $\Gamma$에서는 자기 지시가 없는 문장 하나와 바꾸어 쓸 수 있습니다. 제1 불완전성 정리의 절반, 곧 괴델 문장이 도출되지 않는다는 것이 (3)을 거쳐 제2 불완전성 정리가 됩니다.

## 증명

:::idea
(1)은 $C = \bigl(\operatorname{Prv}[\operatorname{Prv}[A] \to A] \to \operatorname{Prv}[A]\bigr)$에서 $\Gamma \vdash \operatorname{Prv}[C] \to C$를 보이고 뢰브의 정리를 $C$에 쓴다. (3)은 $D$에서 $\operatorname{Prv}[D] \to \bot$이 나온다는 것을 $\operatorname{Prv}$ 안에 넣어 $\operatorname{Prv}[D] \to \operatorname{Prv}[\bot]$을 얻는다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[derivability-conditions|도출가능성 조건]]을 "조건"으로 줄여 쓰고 그 번호를 그대로 쓴다. 도출 (7)(iii)의 둘째 문장을 "함의 빼기"라 부른다. $\Gamma \subseteq \Delta$이면 도출 (3)에 의해 $\Gamma$에서 도출되는 문장은 $\Delta$에서도 도출된다.

**(1)** $Y = \operatorname{Prv}[A]$, $F = (Y \to A)$, $X = \operatorname{Prv}[F]$, $C = (X \to Y)$로 두자. 보일 것은 $\Gamma \vdash C$이다. 다음 세 함의가 $\Gamma$에서 도출된다.
$$
\begin{gathered}
\operatorname{Prv}[C] \to (\operatorname{Prv}[X] \to \operatorname{Prv}[Y]), \\
X \to \operatorname{Prv}[X], \\
X \to (\operatorname{Prv}[Y] \to Y)
\end{gathered}
$$
첫째는 $C = (X \to Y)$이므로 (P2)이고, 둘째는 $X = \operatorname{Prv}[F]$이므로 (P3)을 $F$에 쓴 것이며, 셋째는 $F = (Y \to A)$이고 $\operatorname{Prv}[A] = Y$이므로 (P2)이다. $\Delta = \Gamma \cup \{\operatorname{Prv}[C], X\}$에서 함의 빼기로 차례로 $\operatorname{Prv}[X]$, $\operatorname{Prv}[Y]$, $Y$가 도출된다. 도출 (8)을 두 번 쓰면 $\Gamma \vdash \operatorname{Prv}[C] \to (X \to Y)$, 곧 $\Gamma \vdash \operatorname{Prv}[C] \to C$이다. [[lob-theorem|뢰브의 정리]]의 (1)을 $C$에 쓰면 $\Gamma \vdash C$이다.

**(2)** $N = \neg \operatorname{Prv}[\bot]$으로 두자. 도출 (2)와 (7)(iv)의 둘째 문장에 의해 $\{N, \operatorname{Prv}[\bot]\} \vdash \bot$이므로 도출 (8)과 (3)에 의해 $\Gamma \vdash N \to (\operatorname{Prv}[\bot] \to \bot)$이다. 조건 (4)(i)에 의해 $\Gamma \vdash \operatorname{Prv}[N] \to \operatorname{Prv}\bigl[\operatorname{Prv}[\bot] \to \bot\bigr]$이고, (1)에 $A = \bot$을 넣은 것과 함의 빼기로 $\Gamma \cup \{\operatorname{Prv}[N]\} \vdash \operatorname{Prv}[\bot]$이다. 그래서 $\Gamma \cup \{N, \operatorname{Prv}[N]\} \vdash \bot$이고, 도출 (7)(iv)의 첫 문장과 (8)에 의해 $\Gamma \vdash N \to \neg \operatorname{Prv}[N]$이다.

**(3)** $E = \operatorname{Prv}[D]$로 두자. 도출 (7)(i)에 의해 $\Gamma \vdash D \to \neg E$이고 $\Gamma \vdash \neg E \to D$이다. 먼저
$$
\Gamma \vdash E \leftrightarrow \operatorname{Prv}[\bot]
$$
을 보인다. 도출 (2)와 (7)(v)의 첫 문장, (7)(iii)에 의해 $\Gamma \vdash \bot \to D$이므로 조건 (4)(i)에 의해 $\Gamma \vdash \operatorname{Prv}[\bot] \to E$이다. 거꾸로, $\Gamma \cup \{D, E\}$는 $\neg E$와 $E$를 도출하므로 도출 (7)(iv)의 둘째 문장에 의해 $\bot$을 도출하고, 도출 (8)에 의해 $\Gamma \vdash D \to (E \to \bot)$이다. 조건 (4)(ii)에 의해 $\Gamma \vdash E \to (\operatorname{Prv}[E] \to \operatorname{Prv}[\bot])$이고, (P3)을 $D$에 쓰면 $\Gamma \vdash E \to \operatorname{Prv}[E]$이다. 그래서 $\Gamma \cup \{E\} \vdash \operatorname{Prv}[\bot]$이고 도출 (8)에 의해 $\Gamma \vdash E \to \operatorname{Prv}[\bot]$이다. 도출 (7)(i)로 둘을 합친다.

이제 $\Gamma \cup \{D, \operatorname{Prv}[\bot]\}$은 $\neg E$와 $E$를 도출하므로 $\bot$을 도출하고, 도출 (7)(iv)의 첫 문장과 (8)에 의해 $\Gamma \vdash D \to \neg \operatorname{Prv}[\bot]$이다. $\Gamma \cup \{\neg \operatorname{Prv}[\bot], E\}$는 $\operatorname{Prv}[\bot]$과 그 부정을 도출하므로 $\bot$을 도출하고, 도출 (7)(iv)의 첫 문장에 의해 $\Gamma \cup \{\neg \operatorname{Prv}[\bot]\} \vdash \neg E$이다. $\Gamma \vdash \neg E \to D$와 함의 빼기로 이 집합은 $D$를 도출하고, 도출 (8)에 의해 $\Gamma \vdash \neg \operatorname{Prv}[\bot] \to D$이다. 도출 (7)(i)로 결론을 얻는다.

**(4)** $B = \neg \operatorname{Prv}$에 [[diagonal-lemma|대각화 보조정리]]의 (3)과 조건 (1)을 쓰면 그런 $D$를 얻는다. $D$와 $D'$이 그런 문장이고 $N = \neg \operatorname{Prv}[\bot]$이라 하면 (3)에 의해 $\Gamma \vdash D \leftrightarrow N$이고 $\Gamma \vdash D' \leftrightarrow N$이다. 도출 (7)(i)과 함의 빼기로 $\Gamma \cup \{D\} \vdash N$이고 $\Gamma \cup \{D\} \vdash D'$이며, $D$와 $D'$을 바꾸어도 같다. 도출 (8)과 (7)(i)에 의해 $\Gamma \vdash D \leftrightarrow D'$이다.

$\Gamma$가 무모순이고 $\Gamma \vdash D$라 하면, (P1)에 의해 $\Gamma \vdash \operatorname{Prv}[D]$이고 $\Gamma \vdash D \to \neg \operatorname{Prv}[D]$에 의해 $\Gamma \vdash \neg \operatorname{Prv}[D]$이므로 $\Gamma \vdash \bot$이 되어 어긋난다. 끝으로 $\Gamma \vdash \operatorname{Prv}[\bot]$이면 $\Gamma \cup \{D\}$는 (3)에 의해 $\operatorname{Prv}[\bot]$의 부정도 도출하므로 $\bot$을 도출하고 $\Gamma \vdash \neg D$이다. $\Gamma \vdash \neg D$이면 $\Gamma \cup \{\neg \operatorname{Prv}[\bot]\}$은 (3)에 의해 $D$를 도출하므로 $\bot$을 도출하고, 도출 (7)(v)의 둘째 문장에 의해 $\Gamma \vdash \operatorname{Prv}[\bot]$이다.
:::

## 예시와 반례

:::example[언제나 참인 논리식의 괴델 문장]
$\mathsf{Q} \subseteq \Gamma$이고 $\operatorname{Prv} = (x_1 \doteq x_1)$이라 합시다. [[derivability-conditions|도출가능성 조건]]의 (5)에 의해 조건이 성립하고 모든 $L_A$-문장 $A$에서 $\Gamma \vdash \operatorname{Prv}[A]$입니다. $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$인 $D$는 $\Gamma \vdash \operatorname{Prv}[D]$이므로 $\Gamma \vdash \neg D$이고, $\Gamma \vdash \operatorname{Prv}[\bot]$이므로 $\neg \operatorname{Prv}[\bot]$도 $\Gamma$에서 부정이 도출됩니다. 두 문장이 함께 부정되니 (3)과 맞습니다. (4)의 마지막 문장이 말하는 $\Gamma \vdash \neg D$인 경우가 실제로 있다는 예이기도 합니다.
:::

:::counterexample[(P2)나 (P3)이 깨져 괴델 문장이 무모순성 문장과 동치가 아닌 예]
$\Gamma$가 결정가능하고 무모순이며 $\mathsf{Q} \subseteq \Gamma$일 때 [[mostowski-provability-formula|무모순성이 도출되는 논리식]]의 $\operatorname{Prv} = \exists x_2\, P^{\mathsf{M}}$을 봅시다. 그 (2)에 의해 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이고, 그 (3)에 의해 $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$인 $D$가 있습니다. $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[\bot]$이라면 $\Gamma \vdash D$입니다. 그런데 이 $\operatorname{Prv}$도 (P1)은 만족하므로 $\Gamma \vdash \operatorname{Prv}[D]$와 $\Gamma \vdash \neg \operatorname{Prv}[D]$가 함께 나와 무모순과 어긋납니다. 그래서 여기서는 (3)의 결론이 성립하지 않습니다.
:::

## 확인 질문

:::check[(3)과 괴델 문장이 도출되지 않는다는 것만으로 제2 불완전성 정리를 얻을 수 있는가?]
얻을 수 있습니다. $\Gamma$가 무모순이고 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이라면 (3)에 의해 $\Gamma \vdash D$이고, 이것은 $D$가 도출되지 않는다는 것과 어긋납니다. $D$가 도출되지 않는다는 것에는 (P1)만 쓰이고, (3)에는 세 조건이 모두 쓰입니다. 뢰브의 정리를 거치지 않는 길이고, [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 (2)와 같은 논법에서 출발합니다.
:::

:::check[(1)은 $\operatorname{Prv}[A] \to A$를 $\Gamma$가 도출한다는 말인가?]
아닙니다. (1)의 앞부분은 $\operatorname{Prv}[A] \to A$가 아니라 $\operatorname{Prv}\bigl[\operatorname{Prv}[A] \to A\bigr]$입니다. $\Gamma$가 무모순이면 $A = \bot$에서 $\operatorname{Prv}[A] \to A$는 [[lob-theorem|뢰브의 정리]]의 (1)에 의해 도출되지 않지만, $A = \bot$인 (1)의 함의는 도출됩니다.
:::
