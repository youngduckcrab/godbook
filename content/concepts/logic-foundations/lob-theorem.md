---
title: 뢰브의 정리
title_en: Löb's Theorem
aliases: [뢰프의 정리, 뢰브 정리, 반사 원리, Löb's theorem, Loeb's theorem, Henkin sentence, reflection principle]
kind: theorem
field: logic-foundations
msc: ["03F40", "03F45"]
level: undergrad
summary: 로빈슨 산술 𝖰 를 품는 문장 집합 Γ 에서 논리식 Prv 가 도출가능성 조건 (P1)–(P3)을 만족하면, "A 가 도출되면 A 이다"라는 함의 Prv[A] → A 를 Γ 가 도출하는 것은 A 를 이미 도출할 때뿐이다. 그래서 자기 자신이 도출된다고 말하는 문장은 도출된다.
requires: [derivability-conditions, diagonal-lemma, derivability-first-order, robinson-arithmetic, free-variables-and-sentences, structure-for-a-language, mostowski-provability-formula]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, Löb's Theorem 절, Theorem lob 과 그 증명, 앞뒤 설명, content/incompleteness/incompleteness-provability/lob-thm.tex:13–134"
    checked: original
    note: "(1)의 한 방향은 출처의 Theorem lob(48–53행)이고, 거꾸로 방향은 출처가 앞 설명에서 'Certainly all those where A itself is derivable'(45행)라고 적는 것이다. 증명은 출처의 증명(85–119행)과 같은 순서로, 출처의 L-1 부터 L-12 까지를 도출의 규칙 번호를 달아 적었다. 출처는 T 가 'an axiomatizable theory extending Q' 라고 가정하고, 이 항목은 Γ 가 결정가능하다거나 공리화 가능하다고 가정하지 않는다. 증명이 쓰는 것은 대각화 보조정리와 세 조건뿐이다. (2)의 H 가 도출된다는 것은 출처의 정리 뒤 문단(127–134행)이고, 출처는 이런 문장의 물음을 정리 앞에서 꺼낸다(23–33행). 출처는 Prov(⌜A⌝) → A 꼴을 'a reflection principle'이라 부른다(35–38행). 직관의 '만약 이 문장이 참이면' 이야기는 출처의 산타클로스 논법(59–83행)이다. H 와 괴델 문장을 견주는 확인 질문의 내용은 출처의 첫 두 문단(13–33행)에 있고, 예시 'A 가 ⊥ 인 경우' 의 뒷부분은 출처가 제2 불완전성 정리를 얻는 논법(121–127행)이다."
  - ref: sep-goedel-incompleteness
    loc: "4.3절 Reflection Principles and Löb's Theorem"
    checked: original
    note: "출처는 정리를 이 항목의 (1)처럼 필요충분조건 꼴로 적는다. 자기 자신의 증명가능성을 말하는 문장의 물음은 Henkin 이 1952년에 냈고, Löb 의 1955년 논문이 답했으며, 일반화한 정리는 Löb 이 심사자의 것이라고 적었고 그 심사자가 Henkin 이었다고 출처는 적는다."
  - ref: sep-logic-provability
    loc: "1절 The history of provability logic; 4.1절 Arithmetical soundness, Proof of Löb's theorem"
    checked: original
    note: "4.1절의 증명은 이 항목과 같은 문장 B ↔ (Prov(⌜B⌝) → A) 에서 출발한다. 페아노 산술에 대해 적은 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{Prv}[A]$와 도출가능성 조건 (P1), (P2), (P3)은 [[derivability-conditions|도출가능성 조건]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 것이며, $\operatorname{FV}$, 문장, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $\vdash_{L_A}$는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고, $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$인 $L_A$-논리식 $\operatorname{Prv}$가 $\Gamma$에서 도출가능성 조건을 만족한다고 하자. 다음이 성립한다.

1. (뢰브의 정리) $A$가 $L_A$-문장이면, $\Gamma \vdash \operatorname{Prv}[A] \to A$인 것은 정확히 $\Gamma \vdash A$일 때이다.
2. (자기가 도출된다고 말하는 문장) $\Gamma \vdash H \leftrightarrow \operatorname{Prv}[H]$인 $L_A$-문장 $H$가 있고, 그런 $H$는 모두 $\Gamma$에서 도출된다.
:::

:::english
Let $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$ and let $\operatorname{Prv}$ satisfy the derivability conditions (P1)–(P3) over $\Gamma$. (1) (Löb's theorem) For every $L_A$-sentence $A$, $\Gamma \vdash \operatorname{Prv}[A] \to A$ if and only if $\Gamma \vdash A$. (2) (Henkin sentences) There is a sentence $H$ with $\Gamma \vdash H \leftrightarrow \operatorname{Prv}[H]$, and every such $H$ is derivable from $\Gamma$.
:::

## 직관

$\operatorname{Prv}[A] \to A$는 "$A$가 도출된다면 $A$이다"라고 말합니다. $\Gamma$의 공리가 모두 참이라고 믿는 사람에게는 당연한 말이고, $\Gamma$도 이 정도는 모든 $A$에서 도출할 것처럼 보입니다. 뢰브의 정리는 그렇지 않다고 말합니다. $\Gamma$가 이 함의를 도출하는 $A$는 $\Gamma$가 이미 도출하는 $A$뿐이고, 그때는 결론 $A$가 도출되니 함의가 나오는 것이 당연합니다.

증명은 "만약 이 문장이 참이면 $A$이다"라고 말하는 문장의 역설을 닮았습니다. 그 문장을 $X$라 합시다. $X$가 참이라고 가정하면 $X$가 말하는 대로 "$X$가 참이면 $A$"이고, $X$가 참이라고 했으니 $A$입니다. 이로써 "$X$가 참이면 $A$"를 보였는데 이것이 바로 $X$이므로 $X$는 참이고, 따라서 $A$입니다. 아무 $A$나 증명되니 역설입니다. "참"을 "도출된다"로 바꾸면 이 논법은 중간에서 한 번 막힙니다. $X$가 도출된다는 가정에서 얻는 것은 $A$가 아니라 "$A$가 도출된다"뿐입니다. 이 틈을 메우는 것이 가정 $\operatorname{Prv}[A] \to A$입니다. 그래서 역설 대신 정리가 나옵니다.

세 조건은 모두 증명에 쓰입니다. (P1)은 $\Gamma$에서 도출한 것을 $\operatorname{Prv}$ 안에 넣을 때 두 번, (P2)는 함의를 나눌 때 두 번, (P3)은 "$X$가 도출된다"에서 "$X$가 도출된다는 것이 도출된다"로 갈 때 한 번 쓰입니다.

## 증명

:::idea
대각화 보조정리로 $\Gamma \vdash D \leftrightarrow (\operatorname{Prv}[D] \to A)$인 문장 $D$를 잡는다. 세 조건으로 $\operatorname{Prv}[D] \to \operatorname{Prv}[A]$를 얻고, 가정 $\operatorname{Prv}[A] \to A$와 이으면 $\operatorname{Prv}[D] \to A$이다. 이것은 $D$와 동치이므로 $D$가 도출되고, (P1)로 $\operatorname{Prv}[D]$가, 따라서 $A$가 도출된다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로 줄여 쓰고 그 번호를 그대로 쓴다. 도출 (7)(iii)의 둘째 문장, 곧 $\Gamma \vdash A \to B$이고 $\Gamma \vdash A$이면 $\Gamma \vdash B$라는 것을 "함의 빼기"라 부른다.

**(1)** $\Gamma \vdash A$이면 도출 (3)에 의해 $\Gamma \cup \{\operatorname{Prv}[A]\} \vdash A$이고, 도출 (8)에 의해 $\Gamma \vdash \operatorname{Prv}[A] \to A$이다.

거꾸로 $\Gamma \vdash \operatorname{Prv}[A] \to A$라 하자. $B = (\operatorname{Prv} \to A)$로 두면 $A$가 문장이므로 $\operatorname{FV}(B) = \operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$이다. [[diagonal-lemma|대각화 보조정리]]의 (3)에 의해 $L_A$-문장 $D$로서 $\Gamma \vdash D \leftrightarrow B(\underline{\ulcorner D \urcorner}/x_1)$인 것이 있다. [[derivability-conditions|도출가능성 조건]]의 (1)에 의해 $B(\underline{\ulcorner D \urcorner}/x_1) = (\operatorname{Prv}[D] \to A)$이다. $E = \operatorname{Prv}[D]$로 쓰면 도출 (7)(i)에 의해
$$
\begin{gathered}
\Gamma \vdash D \to (E \to A), \\
\Gamma \vdash (E \to A) \to D
\end{gathered}
$$
이다.

첫째 것과 (P1), (P2)에서 나온 도출가능성 조건의 (4)(ii)에 의해, $\operatorname{Prv}[D] = E$이므로
$$
\Gamma \vdash E \to (\operatorname{Prv}[E] \to \operatorname{Prv}[A])
$$
이다. (P3)을 $D$에 쓰면 $\Gamma \vdash E \to \operatorname{Prv}[E]$이다. $\Delta = \Gamma \cup \{E\}$로 두자. 도출 (2)와 (3)에 의해 $\Delta$는 $E$와 $\Gamma$에서 도출되는 문장을 모두 도출한다. 함의 빼기로 차례로
$$
\begin{gathered}
\Delta \vdash \operatorname{Prv}[E], \\
\Delta \vdash \operatorname{Prv}[E] \to \operatorname{Prv}[A], \\
\Delta \vdash \operatorname{Prv}[A]
\end{gathered}
$$
이고, 가정 $\Gamma \vdash \operatorname{Prv}[A] \to A$에 의해 $\Delta \vdash A$이다. 도출 (8)에 의해 $\Gamma \vdash E \to A$이다.

$\Gamma \vdash (E \to A) \to D$와 함의 빼기로 $\Gamma \vdash D$이다. (P1)에 의해 $\Gamma \vdash \operatorname{Prv}[D]$, 곧 $\Gamma \vdash E$이다. $\Gamma \vdash E \to A$와 함의 빼기로 $\Gamma \vdash A$이다.

**(2)** $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$이므로 대각화 보조정리의 (3)을 $B = \operatorname{Prv}$에 쓰면 $\Gamma \vdash H \leftrightarrow \operatorname{Prv}[H]$인 $L_A$-문장 $H$를 얻는다. 그런 $H$는 도출 (7)(i)에 의해 $\Gamma \vdash \operatorname{Prv}[H] \to H$이므로 (1)에 의해 $\Gamma \vdash H$이다.
:::

## 예시와 반례

:::example[A 가 ⊥ 인 경우]
$A = \bot$을 넣으면 (1)은 "$\Gamma \vdash \operatorname{Prv}[\bot] \to \bot$인 것은 정확히 $\Gamma$가 모순인 집합일 때"가 됩니다. $\operatorname{Prv}[\bot] \to \bot$은 "$\bot$은 도출되지 않는다"를 말하므로, 무모순인 $\Gamma$는 이것을 도출하지 못합니다. $\Gamma$가 모순인 집합이면 모든 문장이 도출되어 (1)의 두 쪽이 모두 성립합니다.
:::

:::counterexample[(P2)나 (P3)이 깨진 논리식에서 뢰브의 정리의 결론이 성립하지 않는 예]
$\Gamma$가 결정가능하고 무모순이며 $\mathsf{Q} \subseteq \Gamma$일 때, [[mostowski-provability-formula|무모순성이 도출되는 논리식]]의 $\operatorname{Prv} = \exists x_2\, P^{\mathsf{M}}$을 봅시다. 그 (2)에 의해 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이고, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(iv)의 둘째 문장과 (7)(iii)에 의해 $\Gamma \vdash \operatorname{Prv}[\bot] \to \bot$입니다. 하지만 $\Gamma \nvdash \bot$이므로 (1)의 결론이 성립하지 않습니다. 이 $\operatorname{Prv}$는 (P1)을 만족하지만 (P2)와 (P3) 가운데 적어도 하나를 만족하지 않습니다.
:::

## 확인 질문

:::check[언제나 참인 $\operatorname{Prv} = (x_1 \doteq x_1)$에서 (1)은 무엇을 말하는가?]
[[derivability-conditions|도출가능성 조건]]의 (5)에 의해 이 $\operatorname{Prv}$는 조건을 만족하고 모든 $A$에서 $\Gamma \vdash \operatorname{Prv}[A]$입니다. 그래서 $\Gamma \vdash \operatorname{Prv}[A] \to A$이면 함의를 빼서 바로 $\Gamma \vdash A$입니다. 이 경우 (1)은 대각화 없이도 나오는 말입니다. (2)의 $H$도 $\operatorname{Prv}[H]$가 도출되므로 바로 도출됩니다.
:::

:::check["나는 도출된다"고 말하는 $H$와 "나는 도출되지 않는다"고 말하는 문장은 무엇이 다른가?]
$\Gamma$가 무모순이라 합시다. $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$인 $D$는 $\Gamma$에서 도출되지 않습니다. 도출된다면 (P1)에 의해 $\operatorname{Prv}[D]$와 $\neg \operatorname{Prv}[D]$가 함께 도출되기 때문입니다. $H$에 같은 논법을 쓰면 $\Gamma \vdash H$에서 $\Gamma \vdash \operatorname{Prv}[H]$가 나올 뿐 아무 모순이 없고, 이것만으로는 $H$가 도출되는지 알 수 없습니다. (2)는 세 조건을 모두 써서 $H$가 도출된다고 답합니다.
:::
