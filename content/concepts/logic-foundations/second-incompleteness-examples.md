---
title: 무모순성 문장을 더한 이론
title_en: Theories Extended by Consistency Statements
aliases: [무모순성을 차례로 더하기, 자기가 모순이라고 도출하는 무모순인 이론, iterated consistency statements, consistent theory proving its own inconsistency]
kind: proposition
field: logic-foundations
msc: ["03F40", "03F30"]
level: undergrad
summary: 도출가능성 조건을 만족하고 표준 모형에서 참인 이론 Γ 에 "Γ 는 무모순이다"를 말하는 문장이나 그 부정을 공리로 더하면 어떻게 되는지를 본다. 무모순성을 말하는 문장을 점점 강하게 더하면 이론이 끝없이 강해진다. 부정을 더한 이론은 무모순이지만 ω-무모순이 아니고, 자기 자신의 도출을 말하는 논리식을 알맞게 잡으면 자기가 모순이라고 도출한다.
requires: [second-incompleteness-theorem, formalized-lob-theorem, theory-with-derivability-conditions, lob-theorem, derivability-conditions, omega-consistency, godel-first-incompleteness-theorem, rosser-theorem, axiomatizable-theory, decidable-set-and-relation, recursion-theorem, diagonal-lemma, representable-function-and-relation, recursive-functions-are-representable-in-q, robinson-arithmetic, derivability-first-order, first-order-language, substitution-of-closed-terms, free-variables-and-sentences, satisfaction-depends-on-free-variables, structure-for-a-language, nonstandard-model-of-arithmetic, codes-of-terms-and-formulas-are-primitive-recursive]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Models of Arithmetic 장, Introduction 절, content/model-theory/models-of-arithmetic/introduction.tex:55–70; Incompleteness and Provability 장, The First Incompleteness Theorem 절, Lemma omega-cons-G-unref 와 연습문제, content/incompleteness/incompleteness-provability/first-incompleteness-thm.tex:85–112"
    checked: original
    note: "출처의 앞의 곳은 PA 가 Con_PA 도 ¬Con_PA 도 도출하지 않아 'either can be consistently added to PA' 라고 적고, PA ∪ {¬Con_PA} 의 모형은 𝔑 이 아니며 표준 수가 아닌 원소를 ⊥ 의 도출의 부호 자리에 갖는다고 설명한다. (4)는 이 설명을 조건을 만족하는 Γ 에 대해 ω-무모순의 말로 적은 것이다. 뒤의 곳의 연습문제(107–112행)는 Q ∪ {¬G_Q} 가 무모순이지만 ω-무모순이 아님을 보이라는 것이고, (4)는 더하는 문장을 Prv[⊥] 로 바꾼 것이다. (5)의 마지막 문장은 출처의 Lemma(85–88행)의 ω-무모순을 무모순으로 바꿀 수 없게 하는 P 의 예이다. (2), (3), (5)의 증명은 이 사이트가 썼다."
  - ref: sep-goedel-incompleteness
    loc: "2.5절 The First Incompleteness Theorem—Proof Completed; 2.6절 Incompleteness and Non-standard Models; 4.3절 Reflection Principles and Löb's Theorem"
    checked: original
    note: "출처는 괴델 문장의 부정이 도출되지 않는다는 쪽에는 1-무모순이나 ω-무모순이 필요하다고 적는다. (5)는 무모순만으로는 모자란 예이다. 2.6절은 ¬G_F 를 만족하는 모형에서는 ∃x Prf_F(x, ⌜G_F⌝) 의 증인이 있지만, F 가 자연수 n 마다 ¬Prf_F(n, ⌜G_F⌝) 를 증명하므로 그 증인은 자연수가 아니라고 설명한다. (4)의 C 도 이런 꼴이다. 4.3절의 반사 원리는 (2)의 증명에서 B_{n+1} → B_n 의 꼴로 쓰인다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{Prv}[A]$와 도출가능성 조건 (P1), (P2), (P3)은 [[derivability-conditions|도출가능성 조건]]의 것이다. $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이며, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. $\operatorname{FV}$, 문장, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, ω-무모순은 [[omega-consistency|ω-무모순]]의 것이다. 정리 전체 $\operatorname{Thm}(\Gamma)$, 결정가능한 문장 집합, $W_\Gamma$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. $\ulcorner \bot \urcorner = 3$이다([[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (3)(i)). 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

$\Gamma$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이며 $\mathfrak{N} \models \Gamma$라 하자. $L_A$-논리식 $P$가 $W_\Gamma$를 $\mathsf{Q}$에서 표현하고, $\operatorname{Prv} = \exists x_2\, P$가 $\Gamma$에서 도출가능성 조건을 만족한다고 하자. 이런 $\Gamma$와 $P$가 있다([[theory-with-derivability-conditions|도출가능성 조건을 만족하는 이론]]).

**되풀이한 문장.** $L_A$-문장 $B_n$($n \ge 1$)을 $B_1 = \operatorname{Prv}[\bot]$, $B_{n+1} = \operatorname{Prv}[B_n]$으로 재귀적으로 정의하고([[recursion-theorem|재귀 정리]]), $\Delta_n = \Gamma \cup \{\neg B_n\}$으로 둔다. $\neg B_1$은 $\neg \operatorname{Prv}[\bot]$이다.

다음이 성립한다.

1. (모두 거짓이고 갈리지 않는다) $n \ge 1$이면 $\mathfrak{N} \models \neg B_n$이고, $\Gamma$는 $B_n$도 $\neg B_n$도 도출하지 않는다.
2. (끝없이 강해진다) $n \ge 1$이면 $\Delta_n$은 결정가능하고 $\mathfrak{N} \models \Delta_n$이다. 또
   $$
   \begin{gathered}
   \operatorname{Thm}(\Gamma) \subseteq \operatorname{Thm}(\Delta_1), \\
   \operatorname{Thm}(\Delta_n) \subseteq \operatorname{Thm}(\Delta_{n+1})
   \end{gathered}
   $$
   이고 두 포함 관계 모두에서 양쪽은 같지 않다.
3. (같은 $\operatorname{Prv}$는 $\Delta_1$에서 조건을 만족하지 않는다) $\Delta_1 \vdash \neg B_1$이지만 $\Delta_1 \nvdash \operatorname{Prv}[\neg B_1]$이다. 그래서 $\operatorname{Prv}$는 $\Delta_1$에서 (P1)을 만족하지 않는다. (P2)와 (P3)은 만족한다.
4. (무모순이지만 ω-무모순이 아니다) $\Gamma' = \Gamma \cup \{\operatorname{Prv}[\bot]\}$으로 두자. $\Gamma'$은 결정가능하고 무모순이지만 $\mathfrak{N} \not\models \Gamma'$이고 ω-무모순이 아니다. $C = P(\underline{3}/x_1)$로 두면 $\Gamma' \vdash \exists x_2\, C$이고, 모든 $d \in \mathbb{Z}_{\ge 0}$에서 $\Gamma' \vdash \neg C(\underline{d}/x_2)$이다.
5. (자기가 모순이라고 도출하는 무모순인 이론) $W_{\Gamma'}$을 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $P_1$이 있다. 그런 $P_1$마다 $P^{+} = (P_1 \lor C)$도 $W_{\Gamma'}$을 $\mathsf{Q}$에서 표현한다. $\operatorname{Prv}^{+} = \exists x_2\, P^{+}$로 두면 다음이 성립한다.
   - (i) 모든 $L_A$-문장 $A$에서 $\Gamma' \vdash \operatorname{Prv}^{+}[A]$이다. 특히 $\Gamma' \vdash \operatorname{Prv}^{+}[\bot]$이지만 $\mathfrak{N} \models \neg \operatorname{Prv}^{+}[\bot]$이다. $\operatorname{Prv}^{+}$는 $\Gamma'$에서 도출가능성 조건을 만족한다.
   - (ii) $\Gamma' \vdash D \leftrightarrow \neg \operatorname{Prv}^{+}[D]$인 $L_A$-문장 $D$는 모두 $\Gamma' \vdash \neg D$이다. 그래서 [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]에서 $P_{\Gamma'}$을 $P^{+}$로 잡으면 $\Gamma' \vdash \neg G_{\Gamma'}$이고 $\mathfrak{N} \models G_{\Gamma'}$이다.
:::

:::english
Let $\Gamma$ be a decidable set of $L_A$-sentences with $\mathsf{Q} \subseteq \Gamma$ and $\mathfrak{N} \models \Gamma$, let $P$ represent $W_\Gamma$ in $\mathsf{Q}$, and let $\operatorname{Prv} = \exists x_2\, P$ satisfy the derivability conditions over $\Gamma$. (Such $\Gamma$ and $P$ exist.) Put $B_1 = \operatorname{Prv}[\bot]$, $B_{n+1} = \operatorname{Prv}[B_n]$ and $\Delta_n = \Gamma \cup \{\neg B_n\}$ for $n \ge 1$. (1) Every $\neg B_n$ is true in $\mathfrak{N}$, and $\Gamma$ derives neither $B_n$ nor $\neg B_n$. (2) Every $\Delta_n$ is decidable and true in $\mathfrak{N}$, $\operatorname{Thm}(\Gamma)$ is a proper subset of $\operatorname{Thm}(\Delta_1)$, and $\operatorname{Thm}(\Delta_n)$ is a proper subset of $\operatorname{Thm}(\Delta_{n+1})$. (3) $\Delta_1 \vdash \neg B_1$ but $\Delta_1 \nvdash \operatorname{Prv}[\neg B_1]$, so over $\Delta_1$ the formula $\operatorname{Prv}$ satisfies (P2) and (P3) but not (P1). (4) $\Gamma' = \Gamma \cup \{\operatorname{Prv}[\bot]\}$ is decidable and consistent, but it is not true in $\mathfrak{N}$ and not ω-consistent: with $C = P(\underline{3}/x_1)$, $\Gamma' \vdash \exists x_2\, C$ and $\Gamma' \vdash \neg C(\underline{d}/x_2)$ for every $d$. (5) If $P_1$ represents $W_{\Gamma'}$ in $\mathsf{Q}$, so does $P^{+} = (P_1 \lor C)$. With $\operatorname{Prv}^{+} = \exists x_2\, P^{+}$: (i) $\Gamma' \vdash \operatorname{Prv}^{+}[A]$ for every $L_A$-sentence $A$, in particular $\Gamma' \vdash \operatorname{Prv}^{+}[\bot]$, although $\mathfrak{N} \models \neg \operatorname{Prv}^{+}[\bot]$, and $\operatorname{Prv}^{+}$ satisfies the derivability conditions over $\Gamma'$; (ii) $\Gamma' \vdash \neg D$ for every $D$ with $\Gamma' \vdash D \leftrightarrow \neg \operatorname{Prv}^{+}[D]$; so if $P_{\Gamma'}$ is chosen to be $P^{+}$, then $\Gamma' \vdash \neg G_{\Gamma'}$ while $\mathfrak{N} \models G_{\Gamma'}$.
:::

## 직관

이론이 자신의 무모순성을 도출하지 못한다면, 그것을 공리로 더하면 되지 않을까요? 더할 수는 있습니다. $\neg \operatorname{Prv}[\bot]$은 $\mathfrak{N}$에서 참이므로 $\Delta_1$은 여전히 참인 이론이고 $\Gamma$보다 강합니다. 하지만 문제는 한 칸 옮겨 갈 뿐입니다. $\neg B_2 = \neg \operatorname{Prv}\bigl[\operatorname{Prv}[\bot]\bigr]$은 "$\Gamma$는 자기가 모순이라고 도출하지 않는다"를 말합니다. $\Gamma$가 $\operatorname{Prv}[\bot]$을 도출한다는 것은 $\Gamma$에 $\neg \operatorname{Prv}[\bot]$을 더하면 모순이 된다는 것과 같으므로, 이것은 $\Delta_1$이 무모순이라는 말이기도 합니다. (2)는 $\Delta_1$이 이것을 도출하지 못하고, 이 문장을 더해도 다음 문장에서 같은 일이 되풀이된다고 말합니다. 뢰브의 정리가 매번 다음 칸으로 가는 길을 막습니다.

(3)은 제2 불완전성 정리를 읽을 때 놓치기 쉬운 점을 짚습니다. $\Delta_1$은 $\neg \operatorname{Prv}[\bot]$을 도출하는데도 제2 불완전성 정리와 어긋나지 않습니다. $\operatorname{Prv}$는 $\Gamma$에서의 도출을 말하는 논리식이지 $\Delta_1$에서의 도출을 말하는 논리식이 아니고, 실제로 $\Delta_1$에서 (P1)을 만족하지 않습니다.

반대로 거짓인 $\operatorname{Prv}[\bot]$을 더한 $\Gamma'$은 이상하지만 무모순입니다. $\Gamma'$은 "$\bot$의 도출의 부호가 있다"고 도출하면서, $0, 1, 2, \dots$ 하나하나에 대해서는 "이것은 아니다"라고 도출합니다. 이것이 (4)입니다. (5)는 여기서 한 걸음 더 나아갑니다. $\Gamma'$에서의 도출을 정확히 표현하는 논리식 가운데, $\Gamma'$이 그것으로 "나는 모순이다"를 도출하는 것이 있습니다. 표현가능성은 수를 하나씩 넣었을 때만 보장해 주므로, 어떤 표준적인 수에서도 성립하지 않는 $C$를 "또는"으로 덧붙여도 표현하는 관계는 그대로입니다. 그런데 $\Gamma'$은 $C$를 만족하는 것이 있다고 도출하기 때문에, 그것을 모든 문장의 도출로 착각합니다.

## 증명

:::idea
(1)은 "$\mathfrak{N} \models \operatorname{Prv}[A]$인 것은 정확히 $\Gamma \vdash A$일 때"와 $\Gamma$의 참에서 나온다. (2)에서 $\Delta_n$이 $\neg B_{n+1}$을 도출한다면 $\Gamma \vdash \operatorname{Prv}[B_n] \to B_n$이 되어 뢰브의 정리가 $\Gamma \vdash B_n$을 준다. (5)는 $C$의 증인이 그대로 $P^{+}(\underline{a}/x_1)$의 증인이라는 것이다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[derivability-conditions|도출가능성 조건]]을 "조건"으로 줄여 쓰고 그 번호를 그대로 쓴다. 조건 (3)에 의해 모든 $L_A$-문장 $A$에서 $\mathfrak{N} \models \operatorname{Prv}[A]$인 것은 정확히 $\Gamma \vdash A$일 때이다. $\mathfrak{N} \models \Gamma$이므로 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\Gamma$에서 도출되는 $L_A$-문장은 $\mathfrak{N}$에서 참이고, 그 (4)에 의해 $\Gamma$는 무모순이다. $B_n$은 재귀 정리를 $X = \mathrm{Sent}_{L_A}$, $a = \operatorname{Prv}[\bot]$, $g(n, A) = \operatorname{Prv}[A]$에 쓴 것이고, 조건 (1)에 의해 $g$의 값은 $L_A$-문장이다.

**(1)** $\mathfrak{N} \not\models B_n$을 $n$에 대한 귀납으로 보인다. $\Gamma \nvdash \bot$이므로 $\mathfrak{N} \not\models \operatorname{Prv}[\bot] = B_1$이다. $\mathfrak{N} \not\models B_n$이면 $\Gamma \nvdash B_n$이고, 따라서 $\mathfrak{N} \not\models \operatorname{Prv}[B_n] = B_{n+1}$이다. 그래서 모든 $n \ge 1$에서 $\mathfrak{N} \models \neg B_n$이고([[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)(ii)) $\Gamma \nvdash B_n$이다. $B_n$은 어떤 $L_A$-문장 $A$에서의 $\operatorname{Prv}[A]$이므로 [[second-incompleteness-theorem|제2 불완전성 정리]]의 (2)에 의해 $\Gamma \nvdash \neg B_n$이다.

**(2)** $\ulcorner \Delta_n \urcorner = \ulcorner \Gamma \urcorner \cup \{\ulcorner \neg B_n \urcorner\}$이고 원소가 하나인 집합은 원시 재귀이므로, [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)와 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2)에 의해 $\Delta_n$은 결정가능하다. (1)에 의해 $\mathfrak{N} \models \Delta_n$이다.

$\Gamma \subseteq \Delta_1$이므로 $\operatorname{Thm}(\Gamma) \subseteq \operatorname{Thm}(\Delta_1)$이다. $\neg B_1$은 $\Delta_1$에서 도출되지만 (1)에 의해 $\Gamma$에서 도출되지 않으므로 두 집합은 같지 않다.

$n \ge 1$이라 하자. 먼저 $\Gamma \vdash B_n \to B_{n+1}$이다. $B_n = \operatorname{Prv}[A]$ 꼴이므로 이것은 (P3)이다. 그래서 $\Gamma \cup \{\neg B_{n+1}, B_n\}$은 $B_{n+1}$과 그 부정을 도출하고, 도출 (7)(iv)에 의해 $\Delta_{n+1} \vdash \neg B_n$이다. $\Delta_n$의 원소가 모두 $\Delta_{n+1}$에서 도출되므로 도출의 추이성(도출 (5))에 의해 $\operatorname{Thm}(\Delta_n) \subseteq \operatorname{Thm}(\Delta_{n+1})$이다.

두 집합이 같다면 $\Delta_n \vdash \neg B_{n+1}$이다. $\Gamma \cup \{B_{n+1}, \neg B_n\}$은 $B_{n+1}$과 그 부정을 도출하므로 도출 (7)(iv)의 둘째 문장에 의해 $\bot$을 도출하고, 도출 (7)(v)의 둘째 문장에 의해 $\Gamma \cup \{B_{n+1}\} \vdash B_n$이다. 도출 (8)에 의해 $\Gamma \vdash \operatorname{Prv}[B_n] \to B_n$이고, [[lob-theorem|뢰브의 정리]]의 (1)에 의해 $\Gamma \vdash B_n$이다. 이것은 (1)과 어긋난다.

**(3)** $\Delta_1 \vdash \neg B_1$은 도출 (2)이다. [[formalized-lob-theorem|뢰브 정리의 안쪽 꼴과 괴델 문장]]의 (2)에 의해 $\Gamma \vdash \neg B_1 \to \neg \operatorname{Prv}[\neg B_1]$이므로 $\Delta_1 \vdash \neg \operatorname{Prv}[\neg B_1]$이다. $\mathfrak{N} \models \Delta_1$이므로 로빈슨 산술의 (4)에 의해 $\Delta_1$은 무모순이고, 도출 (7)(iv)의 둘째 문장에 의해 $\Delta_1 \nvdash \operatorname{Prv}[\neg B_1]$이다. (P2)와 (P3)의 문장은 $\Gamma$에서 도출되므로 $\Delta_1$에서도 도출된다.

**(4)** $\Gamma'$이 결정가능하다는 것은 (2)의 첫머리와 같고, 무모순이라는 것은 제2 불완전성 정리의 (3)이다. (1)에 의해 $\mathfrak{N} \not\models \operatorname{Prv}[\bot]$이므로 $\mathfrak{N} \not\models \Gamma'$이다. $x_2 \ne x_1$이므로 대입의 정의([[substitution-of-closed-terms|닫힌 항의 대입]])에 의해 $\operatorname{Prv}[\bot] = \exists x_2\, C$이고, 이것은 $\Gamma'$에서 도출된다. $\Gamma \nvdash \bot$이므로 결정가능한 공리 집합과 정리 전체의 (5)에 의해 $W_\Gamma(3, d)$인 $d$는 없고, $P$가 $W_\Gamma$를 표현하므로 모든 $d$에서
$$
\mathsf{Q} \vdash \neg C(\underline{d}/x_2)
$$
이다. $\mathsf{Q} \subseteq \Gamma'$이므로 $\Gamma'$도 이것을 도출한다. $\operatorname{FV}(C) \subseteq \{x_2\}$이므로 $x_2$와 $C$는 $\Gamma'$이 ω-무모순이 아님을 보인다.

**(5)** $\Gamma'$은 결정가능하므로 $W_{\Gamma'}$은 재귀 관계이고, [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $P_1$이 있다. $x_1 \notin \operatorname{FV}(C)$이므로 모든 수 $a$, $d$에서
$$
\begin{gathered}
P^{+}(\underline{a}/x_1) = \bigl(P_1(\underline{a}/x_1) \lor C\bigr), \\
P^{+}(\underline{a}, \underline{d}) = \bigl(P_1(\underline{a}, \underline{d}) \lor C(\underline{d}/x_2)\bigr)
\end{gathered}
$$
이고 $\operatorname{FV}(P^{+}) \subseteq \{x_1, x_2\}$이다. $W_{\Gamma'}(a, d)$이면 $\mathsf{Q} \vdash P_1(\underline{a}, \underline{d})$이므로 도출 (7)(ii)의 첫 문장에 의해 $\mathsf{Q} \vdash P^{+}(\underline{a}, \underline{d})$이다. $W_{\Gamma'}(a, d)$가 아니면 $\mathsf{Q}$는 $\neg P_1(\underline{a}, \underline{d})$와 $\neg C(\underline{d}/x_2)$를 도출하므로, $\mathsf{Q}$에 $P_1(\underline{a}, \underline{d})$를 더해도 $C(\underline{d}/x_2)$를 더해도 $\bot$이 도출된다. 도출 (7)(ii)의 둘째 문장과 (7)(iv)의 첫 문장에 의해 $\mathsf{Q} \vdash \neg P^{+}(\underline{a}, \underline{d})$이다. 그래서 $P^{+}$는 $W_{\Gamma'}$을 $\mathsf{Q}$에서 표현한다.

(i) $A$를 $L_A$-문장, $a = \ulcorner A \urcorner$이라 하자. 매개 상수 $\mathfrak{b} = \mathfrak{a}_1$([[first-order-language|1차 언어]])에서 $\{C(\mathfrak{b}/x_2)\} \vdash P^{+}(\underline{a}/x_1)(\mathfrak{b}/x_2)$이다(도출 (2), (7)(ii)). 도출 (7)(vii)의 첫 문장에 의해 $\{C(\mathfrak{b}/x_2)\} \vdash \operatorname{Prv}^{+}[A]$이다. $\mathfrak{b}$는 $L_A$-논리식 $C$와 $\operatorname{Prv}^{+}[A]$에 나오지 않으므로, $\Gamma' \vdash \exists x_2\, C$와 도출 (7)(vii)의 둘째 문장($\Delta = \emptyset$)에 의해 $\Gamma' \vdash \operatorname{Prv}^{+}[A]$이다.

$\Gamma'$은 무모순이므로 $P^{+}$에 쓴 조건 (3)에 의해 $\mathfrak{N} \not\models \operatorname{Prv}^{+}[\bot]$이다. 또 모든 $L_A$-문장 $A$에서 $\Gamma' \vdash \operatorname{Prv}^{+}[A]$이므로 (P1)이 성립하고, 도출 (3)과 (7)(iii)의 첫 문장에 의해 $\operatorname{Prv}^{+}[B]$나 $\operatorname{Prv}^{+}\bigl[\operatorname{Prv}^{+}[A]\bigr]$를 결론으로 갖는 함의인 (P2)와 (P3)의 문장도 도출된다.

(ii) (i)에 의해 $\Gamma' \vdash \operatorname{Prv}^{+}[D]$이다. $\Gamma' \cup \{D\}$는 $\neg \operatorname{Prv}^{+}[D]$도 도출하므로 $\bot$을 도출하고, 도출 (7)(iv)의 첫 문장에 의해 $\Gamma' \vdash \neg D$이다. $P_{\Gamma'} = P^{+}$로 잡으면 $\operatorname{Prov}_{\Gamma'} = \operatorname{Prv}^{+}$이고, 제1 불완전성 정리의 (1)에 의해 $G_{\Gamma'}$은 그런 $D$이다. $\Gamma'$이 무모순이므로 그 (5)에 의해 $\mathfrak{N} \models G_{\Gamma'}$이다.
:::

:::remark[페아노 산술과의 관계]
이 항목의 $\Gamma$는 도출가능성 조건을 만족하는 $P$가 함께 주어진 집합이다. $\mathsf{Q}$나 페아노 산술의 표준적인 증명가능성 논리식이 (P2)와 (P3)을 만족한다는 것은 이 사이트가 증명하지 않으므로, 위의 진술을 그 논리식들에 대한 정리로 읽지 않는다.
:::

## 예시와 반례

:::example[처음 두 걸음을 말로 읽기]
$\neg B_1 = \neg \operatorname{Prv}[\bot]$은 $\mathfrak{N}$에서 "$\Gamma \nvdash \bot$"과 같은 때에 참이고, $\neg B_2 = \neg \operatorname{Prv}[B_1]$은 "$\Gamma \nvdash \operatorname{Prv}[\bot]$"과 같은 때에 참입니다. 둘 다 참이지만 $\Gamma$ 안에서는 힘이 다릅니다. (2)의 증명에서 본 것처럼 $\Gamma \vdash \neg B_2 \to \neg B_1$이고, 거꾸로 $\Gamma \vdash \neg B_1 \to \neg B_2$라면 $\Delta_1 \vdash \neg B_2$가 되어 (2)와 어긋납니다. 모순인 집합은 $\operatorname{Prv}[\bot]$도 도출하므로 $\neg B_2$ 쪽이 더 강한 말입니다.
:::

:::counterexample[제1 불완전성 정리의 (3)에서 ω-무모순을 무모순으로 바꾸면]
[[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 (3)은 $\Gamma$가 ω-무모순이면 괴델 문장의 부정이 도출되지 않는다고 말하고, 그 정리의 진술은 $P_\Gamma$를 어떻게 잡아도 성립합니다. 가정을 무모순으로 바꾸면 거짓이 됩니다. $\Gamma'$은 결정가능하고 무모순이며 $\mathsf{Q}$를 품는데, $P_{\Gamma'} = P^{+}$로 잡으면 (5)(ii)에 의해 $\Gamma' \vdash \neg G_{\Gamma'}$입니다. 게다가 $G_{\Gamma'}$은 $\mathfrak{N}$에서 참이므로 $\Gamma'$은 거짓인 문장을 도출합니다. 무모순만 가정하고도 어느 쪽도 도출되지 않는 문장을 얻으려면 [[rosser-theorem|로서의 정리]]처럼 문장을 다르게 만들어야 합니다.
:::

## 확인 질문

:::check[$\Gamma' \vdash \operatorname{Prv}^{+}[\bot]$에서 $\Gamma' \vdash \bot$을 얻을 수 있는가?]
얻을 수 없습니다. $\Gamma'$은 무모순입니다. (P1)은 $\Gamma' \vdash A$에서 $\Gamma' \vdash \operatorname{Prv}^{+}[A]$로 가는 방향이고, 거꾸로 가는 방향은 도출가능성 조건에 없습니다. $\mathfrak{N}$에서 참인 이론에서는 $\operatorname{Prv}[A]$가 도출되면 그것이 참이고, 따라서 $A$가 정말로 도출됩니다. $\Gamma'$은 $\mathfrak{N}$에서 참이 아니어서 이 논법을 쓸 수 없습니다.
:::

:::check[모든 $n \ge 1$의 $\neg B_n$을 한꺼번에 더한 집합 $\Delta = \Gamma \cup \{\neg B_n : n \ge 1\}$은 무모순인가?]
그렇습니다. (1)에 의해 $\Delta$의 문장은 모두 $\mathfrak{N}$에서 참이므로 $\mathfrak{N} \models \Delta$이고, [[robinson-arithmetic|로빈슨 산술]]의 (4)에 의해 무모순입니다. (2)에 의해 $\Delta$는 어느 $\Delta_n$보다도 많은 문장을 도출합니다.
:::
