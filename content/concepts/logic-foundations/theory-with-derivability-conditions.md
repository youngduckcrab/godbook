---
title: 도출가능성 조건을 만족하는 이론
title_en: A Theory Satisfying the Derivability Conditions
aliases: [조건을 만족하는 이론, 도출가능성 조건을 공리로 더한 이론, theory satisfying the derivability conditions, self-referential theory with derivability conditions]
kind: theorem
field: logic-foundations
msc: ["03F40", "03F30"]
level: undergrad
summary: 로빈슨 산술 𝖰 를 품고 표준 모형 𝔑 에서 참인 결정가능한 문장 집합 Γ 와, Γ 의 증명 관계를 𝖰 에서 표현하는 논리식 P 로서, ∃x₂P 가 Γ 에서 도출가능성 조건을 만족하는 것이 있다. 공리에 (P2)와 (P3)의 문장을 직접 넣되, 공리를 정하는 논리식의 괴델 수를 매개변수로 두었다가 나중에 정한다. 그래서 제2 불완전성 정리의 가정을 만족하는 예가 실제로 있다.
requires: [derivability-conditions, second-incompleteness-theorem, derivations-are-primitive-recursive, numeral-and-substitution-are-primitive-recursive, codes-of-terms-and-formulas-are-primitive-recursive, godel-numbering-of-strings, code-of-finite-sequence, pairing-on-nonnegative-integers, primitive-recursive-relation, primitive-recursive-function, decidable-set-and-relation, axiomatizable-theory, recursive-functions-are-representable-in-q, representable-function-and-relation, robinson-arithmetic, derivability-first-order, substitution-of-closed-terms, free-variables-and-sentences, satisfaction-depends-on-free-variables, structure-for-a-language, nonstandard-model-of-arithmetic]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Second Incompleteness Theorem 절, Theorem second-incompleteness-gen 과 그 앞의 설명, content/incompleteness/incompleteness-provability/second-incompleteness-thm.tex:26–31, 96–103; The Derivability Conditions for PA 절, content/incompleteness/incompleteness-provability/provability-conditions.tex:55–62"
    checked: original
    note: "출처는 제2 불완전성 정리가 세 조건을 만족하는 증명가능성 논리식을 갖는 모든 이론으로 일반화된다고 적고(28–31행), PA 가 그런 이론이라는 것은 증명 없이 둔다(provability-conditions.tex:55–62). 이 항목은 가정을 만족하는 Γ 와 P 가 있다는 것을 다른 방법으로 증명하기 위해 둔 것이다. Γ 는 이 사이트가 만든 것이고 출처의 PA 가 아니며, 구성과 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\operatorname{Prv}[A]$와 도출가능성 조건 (P1), (P2), (P3)은 [[derivability-conditions|도출가능성 조건]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이며, 문장과 $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 결정가능한 문장 집합과 $2$자리 관계 $W_\Gamma$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

다음을 모두 만족하는 문장 집합 $\Gamma$와 $L_A$-논리식 $P$가 있다.

1. (이론) $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\Gamma$는 결정가능하며 $\mathfrak{N} \models \Gamma$이다. 따라서 $\Gamma$는 무모순이다.
2. (증명 관계) $P$는 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다.
3. (조건) $\operatorname{Prv} = \exists x_2\, P$는 $\Gamma$에서 도출가능성 조건을 만족한다.
4. (제2 불완전성 정리가 쓰인다) $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$이고 $\mathfrak{N} \models \neg \operatorname{Prv}[\bot]$이다. 또 $\Gamma \nvdash \operatorname{Prv}[\bot]$이다.
:::

:::english
There are a set $\Gamma$ of $L_A$-sentences and an $L_A$-formula $P$ such that: (1) $\mathsf{Q} \subseteq \Gamma$, $\Gamma$ is decidable and $\mathfrak{N} \models \Gamma$, so $\Gamma$ is consistent; (2) $P$ represents $W_\Gamma$ in $\mathsf{Q}$; (3) $\operatorname{Prv} = \exists x_2\, P$ satisfies the derivability conditions (P1)–(P3) over $\Gamma$; (4) $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$ although $\mathfrak{N} \models \neg \operatorname{Prv}[\bot]$, and also $\Gamma \nvdash \operatorname{Prv}[\bot]$.
:::

## 직관

[[second-incompleteness-theorem|제2 불완전성 정리]]는 (P1)–(P3)을 만족하는 $\operatorname{Prv}$가 있을 때의 정리입니다. 그런 $\operatorname{Prv}$ 가운데 정말로 "$\Gamma$에서 도출된다"를 뜻하는 것이 하나도 없다면 정리는 할 말이 없습니다. 이 항목은 그런 예를 하나 만듭니다. 문장의 집합을 공리로 볼 때 그것을 편하게 이론이라고도 부르겠습니다.

(P1)은 증명 관계를 표현하기만 하면 나오므로, 문제는 (P2)와 (P3)입니다. 가장 게으른 방법은 이 두 조건의 문장을 모두 공리로 넣는 것입니다. 그런데 그 문장 안에 $\operatorname{Prv}$가 나오고, $\operatorname{Prv}$는 $\Gamma$의 증명 관계를 말해야 하며, $\Gamma$의 증명 관계는 $\Gamma$의 공리로 정해집니다. 공리를 정하려면 $\operatorname{Prv}$가 있어야 하고 $\operatorname{Prv}$를 정하려면 공리가 있어야 하니, 그대로는 순환입니다.

이 순환은 매개변수로 풉니다. 아무 논리식 $R$의 괴델 수 $p$를 잡고, "$\operatorname{Prv}$를 $R$로 적었다면" 넣었을 공리로 이론 $\Gamma_p$를 만듭니다. 이것은 $p$마다 바로 정해지고 $R$이 무엇을 뜻하는지는 묻지 않습니다. 그다음 모든 $p$에 대해 한꺼번에 "$d$는 $\Gamma_p$에서의 $a$의 도출이다"라는 세 자리 관계를 만들면, 이것은 재귀 관계이므로 $\mathsf{Q}$에서 표현하는 논리식 $P_0$이 있습니다. 이제 $p$ 자리에 $P_0$ 자신의 괴델 수를 넣습니다. 대각화 보조정리와 같은 발상이고, 문장 하나가 아니라 이론 전체가 자기 자신을 가리키게 하는 것입니다.

남는 걱정은 이렇게 마음대로 넣은 공리가 참인가 하는 것입니다. $\mathfrak{N}$에서 $\operatorname{Prv}[A]$가 참인 것은 정확히 $\Gamma \vdash A$일 때인데, 이 사실은 $\Gamma$의 공리가 참인지와 상관없이 성립합니다. 그러면 (P2)의 문장은 "도출은 함의 빼기에 닫혀 있다"는 참인 말이 되고, (P3)의 문장은 (P1) 덕분에 참인 말이 됩니다. 그래서 $\Gamma$는 $\mathfrak{N}$에서 참이고 무모순입니다.

이 $\Gamma$는 정리를 비추어 보려고 만든 것이라, 수학자가 산술의 공리로 고를 만한 이론은 아닙니다. 이 항목은 $\mathsf{Q}$나 페아노 산술의 증명가능성 논리식이 조건을 만족하는지에 대해서는 아무 말도 하지 않습니다.

## 증명

:::idea
수 $p$마다 "$p$를 괴델 수로 갖는 논리식으로 적은 $\operatorname{Prv}$"의 (P2)와 (P3)을 $\mathsf{Q}$에 더해 $\Gamma_p$를 만든다. $W_{\Gamma_p}(a, d)$는 $\langle a, d, p \rangle$의 원시 재귀 관계이다. 그것을 표현하는 $P_0$의 괴델 수를 $p$에 넣는다.
:::

:::proof
아래에서 [[derivability-conditions|도출가능성 조건]]을 "조건"으로, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[substitution-of-closed-terms|닫힌 항의 대입]]을 "대입"으로, [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]를 "증명 관계"로, [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]를 "논리식의 부호"로, [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]를 "대입의 부호"로 줄여 쓰고 그 번호를 그대로 쓴다. 원시 재귀 관계의 논리 연산, 함수의 대입, 유계 한정은 [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3), (4)이다. $\ulcorner \cdot \urcorner$, $\operatorname{sc}$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, 그 (1)에 의해 $\operatorname{sc}(x_1) = 12$, $\operatorname{sc}(x_2) = 20$, $\operatorname{sc}(x_3) = 28$이다.

**1단계. 모든 $p$에서 $\Gamma_p$를 정한다.** 수 $p$가 $\operatorname{FV}(R) \subseteq \{x_1, x_2, x_3\}$이고 $x_1 \in \operatorname{FV}(R)$인 $L_A$-논리식 $R$의 괴델 수일 때 $p$를 **좋은 수**라 하자. 괴델 수는 단사이므로 그런 $R$은 $p$로 정해진다. 좋은 수 $p$에서
$$
\operatorname{Prv}_p = \exists x_2\, R(\underline{p}/x_3)
$$
로 둔다. 대입 (3)에 의해 $\operatorname{FV}(\operatorname{Prv}_p) = \operatorname{FV}(R) - \{x_2, x_3\} = \{x_1\}$이다. $\Gamma_p$를 $\mathsf{Q}$에 다음 문장을 모두 더한 집합으로 정한다. $A$와 $B$는 모든 $L_A$-문장이다.
- $\operatorname{Prv}_p[A \to B] \to (\operatorname{Prv}_p[A] \to \operatorname{Prv}_p[B])$
- $\operatorname{Prv}_p[A] \to \operatorname{Prv}_p\bigl[\operatorname{Prv}_p[A]\bigr]$

좋은 수가 아닌 $p$에서는 $\Gamma_p = \mathsf{Q}$로 둔다. 조건 (1)에 의해 모든 $p$에서 $\mathsf{Q} \subseteq \Gamma_p \subseteq \mathrm{Sent}_{L_A}$이다. 이 정의는 $R$이 어떤 논리식인지만 쓰고, $R$이 무엇을 표현하는지는 쓰지 않는다.

**2단계. $m \in \ulcorner \Gamma_p \urcorner$인 $\langle m, p \rangle$ 전체는 원시 재귀 관계이다.** $p$가 좋은 수인 것은 정확히 $p \in \ulcorner \mathrm{Frm}_{L_A} \urcorner$이고, $\operatorname{FVC}(12, p)$이며, $c < p$인 모든 $c$에서 $\operatorname{FVC}(c, p)$이면 $c$가 $12$, $20$, $28$ 가운데 하나일 때이다(논리식의 부호 (6), (8)). 그래서 좋은 수 전체는 원시 재귀인 $1$자리 관계이다.

괴델 수로 문장을 만드는 함수를 정한다. 수 $a$, $b$, $p$에서
$$
\begin{aligned}
&\operatorname{imp}(a, b) \\
&\quad = \operatorname{conc}(\operatorname{conc}(19, a), b), \\
&v(p, a) = \operatorname{Sb}\bigl( \\
&\qquad \operatorname{conc}(\operatorname{app}(27, 20), \\
&\qquad\quad \operatorname{Sb}(p, 28, \operatorname{num}(p))), \\
&\qquad 12, \operatorname{num}(a)\bigr)
\end{aligned}
$$
로 둔다. 대입의 부호 (1), (2), (4)와 [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해 $\operatorname{imp}$과 $v$는 원시 재귀 함수이고, $L_A$-논리식 $X$, $Y$에서 $\operatorname{imp}(\ulcorner X \urcorner, \ulcorner Y \urcorner) = \ulcorner (X \to Y) \urcorner$이며, 좋은 수 $p$와 $L_A$-문장 $A$에서 $v(p, \ulcorner A \urcorner) = \ulcorner \operatorname{Prv}_p[A] \urcorner$이다. 이어서
$$
\begin{aligned}
&\operatorname{ax}_2(p, a, b) \\
&\quad = \operatorname{imp}\bigl(v(p, \operatorname{imp}(a, b)), \\
&\qquad \operatorname{imp}(v(p, a), v(p, b))\bigr), \\
&\operatorname{ax}_3(p, a) \\
&\quad = \operatorname{imp}\bigl(v(p, a), \\
&\qquad v(p, v(p, a))\bigr)
\end{aligned}
$$
로 둔다. 좋은 수 $p$와 $a = \ulcorner A \urcorner$, $b = \ulcorner B \urcorner$에서 $\operatorname{ax}_2(p, a, b)$와 $\operatorname{ax}_3(p, a)$는 1단계의 두 문장의 괴델 수이다.

$T(m, p)$를 다음 셋 가운데 적어도 하나가 성립한다는 $2$자리 관계로 정한다. $S = \ulcorner \mathrm{Sent}_{L_A} \urcorner$이다.
- $m \in \ulcorner \mathsf{Q} \urcorner$이다.
- $p$는 좋은 수이고, $a \le m$, $b \le m$인 어떤 $a, b \in S$에서 $m = \operatorname{ax}_2(p, a, b)$이다.
- $p$는 좋은 수이고, $a \le m$인 어떤 $a \in S$에서 $m = \operatorname{ax}_3(p, a)$이다.

$\mathsf{Q}$는 유한집합이므로 $\ulcorner \mathsf{Q} \urcorner$은 원시 재귀이고([[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)), $S$도 원시 재귀이므로(논리식의 부호 (8)) $T$는 원시 재귀 관계이다.

$T(m, p)$인 것이 정확히 $m \in \ulcorner \Gamma_p \urcorner$일 때임을 보인다. $T(m, p)$이면 $m \in \ulcorner \Gamma_p \urcorner$이라는 것은 $T$의 정의에서 나온다. 거꾸로 $m \in \ulcorner \Gamma_p \urcorner$이고 $m \notin \ulcorner \mathsf{Q} \urcorner$이라 하자. 그러면 $p$는 좋은 수이고, $m$은 어떤 $L_A$-문장 $A$, $B$로 만든 1단계의 두 문장 가운데 하나의 괴델 수이다. 보일 것은 $\ulcorner A \urcorner \le m$이고, 첫째 문장이면 $\ulcorner B \urcorner \le m$이라는 것뿐이다. $C$가 $A$나 $B$라 하자. $\operatorname{num}(0) = 97$이고 $\operatorname{num}(n) < \operatorname{num}(n + 1)$이므로(대입의 부호 (2)) 귀납으로 모든 $n$에서 $n \le \operatorname{num}(n) = \ulcorner \underline{n} \urcorner$이다. $x_1 \in \operatorname{FV}(\operatorname{Prv}_p)$이므로 증명 관계 (1)(ii)에 의해
$$
\ulcorner C \urcorner \le \ulcorner \underline{\ulcorner C \urcorner} \urcorner \le \ulcorner \operatorname{Prv}_p[C] \urcorner
$$
이다. $\operatorname{Prv}_p[A]$는 두 문장 모두에서, $\operatorname{Prv}_p[B]$는 첫째 문장에서 $\to$로 이어진 부분이므로 논리식의 부호 (5)에 의해 그 괴델 수는 $m$보다 작다. 그래서 $\ulcorner C \urcorner \le m$이다. 특히 모든 $p$에서 $\ulcorner \Gamma_p \urcorner$은 $T(m, p)$인 $m$ 전체이므로 원시 재귀이고, 결정가능한 공리 집합과 정리 전체의 (4)에 의해 $\Gamma_p$는 결정가능하다. 그래서 $W_{\Gamma_p}$가 정해진다.

**3단계. $W_{\Gamma_p}(a, d)$는 $\langle a, d, p \rangle$의 원시 재귀 관계이다.** $3$자리 관계 $W^{*}(a, d, p)$를 다음이 모두 성립하는 것으로 정한다. $j = (d)_{\operatorname{lh}(d)}$, $l = \operatorname{left}(j)$이다.
- $a \in S$이고 $\operatorname{Drv}_{L_A}(d)$이며 $\operatorname{right}(j) = a$이다.
- $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $T((l)_i, p)$이다.

증명 관계 (4)와 (7)에 의해 $\operatorname{Drv}_{L_A}$는 원시 재귀이고, [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (4)와 유한열의 부호 (4), (5)에 의해 $W^{*}$는 원시 재귀 관계이다. 2단계에 의해 둘째 조건은 $l$의 성분이 모두 $\ulcorner \Gamma_p \urcorner$에 든다는 것이므로, 증명 관계 (6)(iii)과 $W_{\Gamma_p}$의 정의에 의해 모든 $a$, $d$, $p$에서 $W^{*}(a, d, p)$인 것은 정확히 $W_{\Gamma_p}(a, d)$일 때이다.

**4단계. $p_0$을 정한다.** 원시 재귀 관계는 재귀 관계이므로([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)) [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $W^{*}$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식이 있다. 그런 $P_0$ 하나를 잡고 $p_0 = \ulcorner P_0 \urcorner$으로 둔다. 표현의 정의에 의해 $\operatorname{FV}(P_0) \subseteq \{x_1, x_2, x_3\}$이다.

$p_0$이 좋은 수임을 보이려면 $x_1 \in \operatorname{FV}(P_0)$만 보이면 된다. $x_1 \notin \operatorname{FV}(P_0)$이라 하자. 그러면 대입 (4)에 의해 모든 $a$에서 $P_0(\underline{a}/x_1) = P_0$이므로 문장 $P_0(\underline{a}, \underline{d}, \underline{0})$은 $a$에 기대지 않는다. $\Gamma_0$을 $p = 0$일 때의 $\Gamma_p$라 하면, 도출 (2)와 (7)(iv)의 첫 문장, (3)에 의해 $\Gamma_0 \vdash \neg \bot$이므로 결정가능한 공리 집합과 정리 전체의 (5)에 의해 $W_{\Gamma_0}(\ulcorner \neg \bot \urcorner, d)$인 $d$가 있고, 3단계에 의해 $W^{*}(\ulcorner \neg \bot \urcorner, d, 0)$이다. $W^{*}(a, d, 0)$이면 $a$는 $d$로 정해지는 수 $\operatorname{right}((d)_{\operatorname{lh}(d)})$이고 $\ulcorner \bot \urcorner \ne \ulcorner \neg \bot \urcorner$이므로 $W^{*}(\ulcorner \bot \urcorner, d, 0)$이 아니다. $P_0$이 $W^{*}$를 표현하므로 $\mathsf{Q}$는 같은 문장 $P_0(\underline{a}, \underline{d}, \underline{0})$과 그 부정을 모두 도출하게 되어 [[robinson-arithmetic|로빈슨 산술]]의 (4)와 어긋난다. 그래서 $p_0$은 좋은 수이다.

이제
$$
\begin{gathered}
\Gamma = \Gamma_{p_0}, \\
P = P_0(\underline{p_0}/x_3)
\end{gathered}
$$
으로 둔다. $p_0$은 $P_0$의 괴델 수이므로 1단계의 $R$은 $P_0$이고, $\operatorname{Prv} = \exists x_2\, P = \operatorname{Prv}_{p_0}$이다.

**5단계. (2)와 (3), 그리고 $\Gamma$가 결정가능하다는 것.** 1단계에 의해 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이다. 2단계에 의해 $\Gamma$는 결정가능하다.

대입 (3)에 의해 $\operatorname{FV}(P) \subseteq \{x_1, x_2\}$이다. 수 $a$, $d$에서 조건 (2)를 두 번 써서 $x_3$에 대한 대입을 뒤로 옮기면
$$
\begin{aligned}
&P(\underline{a}, \underline{d}) \\
&= P_0(\underline{p_0}/x_3)(\underline{a}/x_1)(\underline{d}/x_2) \\
&= P_0(\underline{a}/x_1)(\underline{d}/x_2)(\underline{p_0}/x_3) \\
&= P_0(\underline{a}, \underline{d}, \underline{p_0})
\end{aligned}
$$
이다. 3단계에 의해 $W^{*}(a, d, p_0)$인 것은 정확히 $W_\Gamma(a, d)$일 때이다. $P_0$이 $W^{*}$를 $\mathsf{Q}$에서 표현하므로 $P$는 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다. 이것이 (2)이다.

$\Gamma$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma$이므로 조건 (3)에 의해 $\operatorname{Prv}$는 $\Gamma$에서 (P1)을 만족한다. (P2)와 (P3)의 문장은 모두 $\Gamma$의 원소이므로 도출 (2)에 의해 도출된다. 이것이 (3)이다. 여기까지 $\Gamma$가 무모순이라는 것은 쓰지 않았다.

**6단계. (1)의 $\mathfrak{N} \models \Gamma$.** 조건 (3)에 의해 모든 $L_A$-문장 $A$에서
$\mathfrak{N} \models \operatorname{Prv}[A]$인 것은 정확히 $\Gamma \vdash A$일 때이다. 이것도 $\Gamma$가 무모순이라거나 $\mathfrak{N}$에서 참이라는 것을 가정하지 않는다. $\Gamma$의 원소가 $\mathfrak{N}$에서 참임을 차례로 보인다. 함의의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)(iii)으로 읽는다.

$\mathsf{Q}$의 원소는 로빈슨 산술의 (2)에 의해 참이다. $\operatorname{Prv}[A \to B] \to (\operatorname{Prv}[A] \to \operatorname{Prv}[B])$에서, $\operatorname{Prv}[A \to B]$와 $\operatorname{Prv}[A]$가 참이면 $\Gamma \vdash A \to B$이고 $\Gamma \vdash A$이므로 도출 (7)(iii)의 둘째 문장에 의해 $\Gamma \vdash B$이고 $\operatorname{Prv}[B]$는 참이다. 그래서 이 문장은 참이다. $\operatorname{Prv}[A] \to \operatorname{Prv}\bigl[\operatorname{Prv}[A]\bigr]$에서, $\operatorname{Prv}[A]$가 참이면 $\Gamma \vdash A$이고, 5단계에서 보인 (P1)에 의해 $\Gamma \vdash \operatorname{Prv}[A]$이므로 $\operatorname{Prv}\bigl[\operatorname{Prv}[A]\bigr]$는 참이다. 그래서 이 문장도 참이다. 따라서 $\mathfrak{N} \models \Gamma$이고, 로빈슨 산술의 (4)에 의해 $\Gamma$는 무모순이다. 이로써 (1)이 모두 증명되었다.

**7단계. (4).** (1), (2), (3)에 의해 [[second-incompleteness-theorem|제2 불완전성 정리]]의 (1)과 (4)를 $\Gamma$와 $\operatorname{Prv}$에 쓸 수 있고, $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$이고 $\mathfrak{N} \models \neg \operatorname{Prv}[\bot]$이다. $\Gamma \vdash \operatorname{Prv}[\bot]$이면 로빈슨 산술의 (3)에 의해 $\mathfrak{N} \models \operatorname{Prv}[\bot]$이 되어 어긋나므로 $\Gamma \nvdash \operatorname{Prv}[\bot]$이다.
:::

## 예시와 반례

:::example[(P2)와 (P3)의 문장을 하나씩 읽어 보기]
$A = B = \bot$이라 합시다. $\Gamma$의 공리 $\operatorname{Prv}[\bot \to \bot] \to (\operatorname{Prv}[\bot] \to \operatorname{Prv}[\bot])$은 뒤의 함의가 이미 공리 없이 도출되므로 새로 주는 것이 없습니다. 공리 $\operatorname{Prv}[\bot] \to \operatorname{Prv}\bigl[\operatorname{Prv}[\bot]\bigr]$는 $\mathfrak{N}$에서 앞부분이 거짓이라 참입니다. $\Gamma$는 $\operatorname{Prv}[\bot]$도 $\neg \operatorname{Prv}[\bot]$도 도출하지 않으므로, $\Gamma$ 안에서는 앞부분이 거짓이라는 까닭으로 이 공리를 얻을 수 없습니다.
:::

:::counterexample[𝔑 에서 참이 아닌 공리를 넣으면 달라진다]
6단계에서 확인한 것은 (P2)와 (P3)의 문장이 $\mathfrak{N}$에서 참이라는 것입니다. 같은 방법으로 아무 문장이나 공리로 넣을 수 있는 것은 아닙니다. 이 항목의 $\Gamma$에 $\operatorname{Prv}[\bot]$을 더한 $\Gamma'$은 [[second-incompleteness-theorem|제2 불완전성 정리]]의 (3)에 의해 무모순이고 같은 $\operatorname{Prv}$가 조건을 만족하지만, $\mathfrak{N} \not\models \operatorname{Prv}[\bot]$이므로 $\mathfrak{N}$은 $\Gamma'$의 모형이 아닙니다. 조건을 만족하는 무모순인 집합이라고 해서 $\mathfrak{N}$에서 참인 것은 아닙니다.
:::

## 확인 질문

:::check[$\Gamma$가 모순인 집합일 가능성은 어디에서 배제되는가?]
6단계입니다. 5단계까지는 $\Gamma$가 모순인 집합이어도 말이 됩니다. 모순인 집합이라면 모든 문장이 도출되고, $\mathfrak{N}$에서 $\operatorname{Prv}[A]$는 모든 $A$에서 참이 될 것입니다. 6단계는 이 가능성을 미리 버리지 않고 $\Gamma$의 원소가 모두 $\mathfrak{N}$에서 참임을 보이고, 참인 문장의 집합은 모순일 수 없으므로 그 결과로 무모순을 얻습니다. 무모순을 가정하고 무모순을 얻은 것이 아닙니다.
:::

:::check[$\Gamma_p$를 모든 $p$에서 먼저 정하는 까닭은?]
$\Gamma$를 바로 정하려 하면 "$P$가 표현하는 관계"와 "$\Gamma$의 증명 관계"가 서로를 정의에 쓰게 됩니다. $\Gamma_p$의 정의는 $p$를 괴델 수로 갖는 논리식의 기호열만 쓰고, 그 논리식이 무엇을 표현하는지는 묻지 않습니다. 그래서 $W^{*}$와 $P_0$이 $p_0$보다 먼저 정해지고, $p_0$은 이미 있는 논리식 $P_0$의 괴델 수일 뿐입니다. $P$가 $\Gamma$의 증명 관계를 표현한다는 것은 정의가 아니라 5단계에서 증명하는 사실입니다.
:::
