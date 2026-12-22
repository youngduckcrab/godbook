---
title: 도출가능성 조건
title_en: Derivability Conditions
aliases: [도출 가능성 조건, 증명가능성 조건, 뢰브의 도출가능성 조건, 힐베르트–베르나이스–뢰브 도출가능성 조건, derivability conditions, provability conditions, Hilbert-Bernays-Löb derivability conditions]
kind: definition
field: logic-foundations
msc: ["03F40", "03F45"]
level: undergrad
summary: 자유변수가 많아야 x₁ 인 산술의 논리식 Prv 와 문장 집합 Γ 에 대해, 도출되면 Prv 도 도출된다는 (P1), 함의를 나눈다는 (P2), Prv 를 한 번 더 붙일 수 있다는 (P3)을 도출가능성 조건이라 한다. 증명 관계를 𝖰 에서 표현하는 논리식으로 만든 것은 (P1)을 만족한다. 세 조건을 만족해도 Prv 가 "도출된다"를 뜻하지는 않을 수 있다.
requires: [substitution-of-closed-terms, free-variables-and-sentences, term-and-first-order-formula, derivability-first-order, godel-numbering-of-strings, nonstandard-model-of-arithmetic, structure-for-a-language, satisfaction-depends-on-free-variables, robinson-arithmetic, axiomatizable-theory, representable-function-and-relation, recursive-functions-are-representable-in-q, definable-relation-in-standard-model, godel-first-incompleteness-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Derivability Conditions for PA 절, 조건 P1–P4 와 그 앞뒤 설명, content/incompleteness/incompleteness-provability/provability-conditions.tex:30–67; Löb's Theorem 절, 연습문제, content/incompleteness/incompleteness-provability/lob-thm.tex:140–151; Introduction to Incompleteness 장, Overview of Incompleteness Results 절, content/incompleteness/introduction/overview.tex:84–98"
    checked: original
    note: "세 조건의 순서와 이름은 출처의 P1, P2, P3(41–54행)을 따랐다. 출처는 PA 와, Q 에서 증명 관계를 표현하는 논리식으로 만든 Prov 에 대해 조건을 적고, 이 항목은 문장 집합 Γ 와 논리식 Prv 를 정하지 않은 채 조건만 정의한다. 출처는 PA 가 세 조건을 만족한다는 것을 증명하지 않고 'here we will ask you to take it on faith that PA has the three properties listed above'(60–62행)라고 적는다. 앞의 Overview of Incompleteness Results 절에서는 'we will show that PA satisfies them'(overview.tex:98)이라고 적었다. 출처는 이어서 Prov 가 도출되면 원래 문장도 도출된다는 P4 를 적고 'But we will not need this fact'(67행)라고 한다. (5)의 논리식은 Γ 가 무모순이면 P4 를 만족하지 않는다. 확인 질문 '(P1)은 문장마다 그 도출을 말하는 문장으로 가는 함의가 도출된다는 말인가?'는 출처 Löb's Theorem 절의 연습문제(lob-thm.tex:140–151)의 첫째와 둘째 문장을 견준 것이다."
  - ref: kurahashi-rosser-provability
    loc: "1절 Introduction, p.1, 조건 D1–D3; 2절, Definition 2.1, p.3; Proposition 2.4 의 3번, p.4"
    checked: original
    note: "출처의 D1, D2, D3 이 차례로 (P1), (P2), (P3)이다. 출처는 PA 를 품는 이론 T 와 Σ₁ 논리식 Pr_T(x) 에 대해 적고, 이 조건들을 'the Hilbert-Bernays-Löb derivability conditions' 라고 부른다. (4)의 (i)은 출처가 B₂ 라고 부르는 조건이고, D1 과 D2 가 B₂ 를 준다는 것이 Proposition 2.4 의 3번이다."
  - ref: sep-goedel-incompleteness
    loc: "3.2절 Derivability Conditions, Löb's Derivability Conditions (D1)–(D3)"
    checked: original
    note: "출처의 (D1)이 (P1), (D2)가 (P3)이고, (D3)은 (P2)를 ∧ 로 적은 꼴 Prov(⌜A⌝) ∧ Prov(⌜A → B⌝) → Prov(⌜B⌝)이다. 출처는 이 목록이 Löb 의 1955년 논문에 나온 것이라고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이며, 괴델 수 $\ulcorner s \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다. 어휘, 항, 논리식, 줄임말 $\leftrightarrow$는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$, 문장, $\mathrm{Sent}_{L_A}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, $\mathsf{Q}$에서의 표현은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이며, 결정가능한 문장 집합과 $2$자리 관계 $W_\Gamma$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. 아래에서 $\Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\vdash$는 $\vdash_{L_A}$이다.

**괴델 수를 넣기.** $\operatorname{Prv}$가 $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$인 $L_A$-논리식이고 $A$가 $L_A$-문장일 때
$$
\operatorname{Prv}[A] = \operatorname{Prv}(\underline{\ulcorner A \urcorner}/x_1)
$$
로 쓴다. $\operatorname{Prv}$는 하나로 정해진 논리식의 이름이 아니고, 그때그때 주어진 논리식을 가리킨다.

**도출가능성 조건.** $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$인 $L_A$-논리식 $\operatorname{Prv}$에 대한 다음 세 조건을 **도출가능성 조건**(derivability conditions)이라 한다.

- (P1) 모든 $L_A$-문장 $A$에서, $\Gamma \vdash A$이면 $\Gamma \vdash \operatorname{Prv}[A]$이다.
- (P2) 모든 $L_A$-문장 $A$, $B$에서 $\Gamma \vdash \operatorname{Prv}[A \to B] \to (\operatorname{Prv}[A] \to \operatorname{Prv}[B])$이다.
- (P3) 모든 $L_A$-문장 $A$에서 $\Gamma \vdash \operatorname{Prv}[A] \to \operatorname{Prv}\bigl[\operatorname{Prv}[A]\bigr]$이다.

세 조건이 모두 성립할 때 $\operatorname{Prv}$가 **$\Gamma$에서 도출가능성 조건을 만족한다**고 한다.

다음이 성립한다. $\operatorname{Prv}$는 $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$인 $L_A$-논리식이다.

1. (문장이 된다) $A$, $C$가 $L_A$-문장이면 $\operatorname{Prv}[A]$는 $L_A$-문장이고, $a = \ulcorner A \urcorner$로 두면 $(\neg \operatorname{Prv})(\underline{a}/x_1) = \neg \operatorname{Prv}[A]$이고 $(\operatorname{Prv} \to C)(\underline{a}/x_1) = (\operatorname{Prv}[A] \to C)$이다.
2. (대입의 차례) $M$이 어휘, $x$와 $y$가 서로 다른 변수, $t$와 $u$가 닫힌 $M$-항이면, 모든 $M$-항 $s$와 $M$-논리식 $A$에서 $s(t/x)(u/y) = s(u/y)(t/x)$이고 $A(t/x)(u/y) = A(u/y)(t/x)$이다.
3. (증명 관계를 표현하는 논리식) $\Gamma$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma$이며, $L_A$-논리식 $P$가 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다고 하자. $\operatorname{Prv} = \exists x_2\, P$로 두면 $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$이고 $\operatorname{Prv}$는 (P1)을 만족한다. 또 모든 $L_A$-문장 $A$에서, $\mathfrak{N} \models \operatorname{Prv}[A]$인 것은 정확히 $\Gamma \vdash A$일 때이다.
4. (함의를 옮기기) $\operatorname{Prv}$가 $\Gamma$에서 (P1)과 (P2)를 만족하고 $A$, $B$, $C$가 $L_A$-문장이라 하자.
   - (i) $\Gamma \vdash A \to B$이면 $\Gamma \vdash \operatorname{Prv}[A] \to \operatorname{Prv}[B]$이다. 따라서 $\Gamma \vdash A \leftrightarrow B$이면 $\Gamma \vdash \operatorname{Prv}[A] \leftrightarrow \operatorname{Prv}[B]$이다.
   - (ii) $\Gamma \vdash A \to (B \to C)$이면 $\Gamma \vdash \operatorname{Prv}[A] \to (\operatorname{Prv}[B] \to \operatorname{Prv}[C])$이다.
5. (세 조건은 "도출된다"를 뜻하지 않는다) $\operatorname{Prv} = (x_1 \doteq x_1)$은 모든 $\Gamma$에서 도출가능성 조건을 만족하고, 모든 $L_A$-문장 $A$에서 $\Gamma \vdash \operatorname{Prv}[A]$이다. 특히 $\Gamma \vdash \operatorname{Prv}[\bot]$이다. 또 $\Gamma$가 모순인 집합이면 $\operatorname{FV}(\operatorname{Prv}) \subseteq \{x_1\}$인 모든 $L_A$-논리식 $\operatorname{Prv}$가 $\Gamma$에서 도출가능성 조건을 만족한다.
:::

:::english
For an $L_A$-formula $\operatorname{Prv}$ with free variables among $x_1$ and an $L_A$-sentence $A$, write $\operatorname{Prv}[A]$ for $\operatorname{Prv}(\underline{\ulcorner A \urcorner}/x_1)$. The **derivability conditions** for $\operatorname{Prv}$ over $\Gamma \subseteq \mathrm{Sent}_{L_A}$ are: (P1) if $\Gamma \vdash A$ then $\Gamma \vdash \operatorname{Prv}[A]$; (P2) $\Gamma \vdash \operatorname{Prv}[A \to B] \to (\operatorname{Prv}[A] \to \operatorname{Prv}[B])$; (P3) $\Gamma \vdash \operatorname{Prv}[A] \to \operatorname{Prv}[\operatorname{Prv}[A]]$, for all $L_A$-sentences $A$, $B$. (1) $\operatorname{Prv}[A]$ is a sentence, and substitution commutes with $\neg$ and with $\to C$ for a sentence $C$. (2) Substitutions of closed terms for distinct variables commute. (3) If $\Gamma \supseteq \mathsf{Q}$ is decidable and $P$ represents $W_\Gamma$ in $\mathsf{Q}$, then $\exists x_2\, P$ satisfies (P1), and $\mathfrak{N} \models (\exists x_2\, P)[A]$ iff $\Gamma \vdash A$. (4) Under (P1) and (P2), $\Gamma \vdash A \to B$ gives $\Gamma \vdash \operatorname{Prv}[A] \to \operatorname{Prv}[B]$, and $\Gamma \vdash A \to (B \to C)$ gives $\Gamma \vdash \operatorname{Prv}[A] \to (\operatorname{Prv}[B] \to \operatorname{Prv}[C])$. (5) The formula $x_1 \doteq x_1$ satisfies all three conditions over every $\Gamma$; over an inconsistent $\Gamma$ every formula does.
:::

## 직관

[[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]에서는 "도출된다"를 말하는 논리식 $\operatorname{Prov}_\Gamma$에 대해 한 가지만 알면 되었습니다. 도출이 실제로 있으면 $\Gamma$가 그 사실을 안다는 것입니다. 이것이 (P1)입니다. 증명 관계는 재귀 관계이므로 $\mathsf{Q}$에서 표현되고, 실제로 있는 도출의 부호를 숫자항으로 넣으면 (P1)이 나옵니다. (3)이 이 말입니다.

(P2)와 (P3)은 종류가 다릅니다. (P1)은 $\Gamma$ 바깥에서 "이것이 도출되면 저것도 도출된다"고 말하지만, (P2)와 (P3)은 $\Gamma$ 안에서 도출되는 함의입니다. (P2)는 $\Gamma$가 "$A \to B$의 도출과 $A$의 도출을 이으면 $B$의 도출이 된다"를 안다는 것이고, (P3)은 $\Gamma$가 "$A$의 도출이 있으면 그것이 도출이라는 사실의 도출도 있다"를 안다는 것, 곧 (P1) 자체를 $\Gamma$ 안에서 말한 것입니다. 이런 함의를 도출하려면 $\Gamma$가 도출의 부호에 대한 일반적인 사실을 증명할 수 있어야 하므로, $P$가 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다는 것만으로 두 조건이 함께 따라오지는 않습니다. 이 단원의 모스토프스키의 논리식이 그런 예입니다.

그래서 이 단원은 (P2)와 (P3)을 가정으로 둡니다. Open Logic Project 의 책은 페아노 산술의 증명가능성 논리식이 세 조건을 만족한다고 말하지만 그 증명은 싣지 않습니다. 이 사이트도 그것을 증명하지 않으며, 받아들이는 사실로 두지도 않습니다.

(5)는 조건을 거꾸로 읽지 말라는 경고입니다. 조건은 "도출된다"를 말하는 논리식이 가져야 할 성질을 적은 것이지, 그런 논리식을 하나로 정하는 정의가 아닙니다. 언제나 참인 $x_1 \doteq x_1$도 세 조건을 만족합니다.

## 증명

:::idea
(2)는 항과 논리식에 대한 귀납이다. 변수 $x$ 자리에 들어간 닫힌 항에는 $y$가 없으므로 뒤의 대입이 그것을 건드리지 않는다. (3)은 도출의 부호 $d$를 숫자항으로 넣어 $\exists$를 넣는다. (4)는 (P1)로 함의를 $\operatorname{Prv}$ 안에 넣고 (P2)로 나눈다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[substitution-of-closed-terms|닫힌 항의 대입]]을 "대입"으로 줄여 쓰고 그 번호를 그대로 쓴다.

**(1)** 숫자항은 닫힌 $L_A$-항이므로([[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)) 대입 (3)에 의해 $\operatorname{Prv}[A]$는 $L_A$-문장이다. 두 등식은 대입의 정의에서 나온다. $C$는 문장이므로 대입 (4)에 의해 $C(\underline{a}/x_1) = C$이다.

**(2)** 먼저 $M$-항 $s$에 대한 귀납([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로 보인다. $s = \langle x \rangle$이면 $x \ne y$이므로 $s(t/x)(u/y) = t(u/y)$이고 $s(u/y)(t/x) = \langle x \rangle(t/x) = t$이다. $t$는 닫힌 항이므로 대입 (1)에 의해 $t(u/y) = t$이다. $s = \langle y \rangle$이면 $s(t/x)(u/y) = \langle y \rangle(u/y) = u$이고 $s(u/y)(t/x) = u(t/x) = u$이다. $x$도 $y$도 아닌 변수 $z$에서 $s = \langle z \rangle$이면 두 쪽이 모두 $\langle z \rangle$이다. $s = f s_1 \dots s_k$이면 두 대입이 모두 $s_1, \dots, s_k$마다 이루어지므로 귀납 가정에 의해 두 쪽이 같다.

이제 $M$-논리식 $A$에 대한 귀납으로 보인다. $A$가 원자 논리식이면 $\bot$이거나, 대입이 그 안의 항마다 이루어지므로 앞의 결과에서 나온다. $\neg B$와 $(B \ast C)$에서는 대입이 각 부분에 이루어지므로 귀납 가정에서 나온다. $Q$가 $\forall$이나 $\exists$이고 $A = Q z B$라 하자. $z$가 $x$도 $y$도 아니면 두 쪽은 $Q z\, B(t/x)(u/y)$와 $Q z\, B(u/y)(t/x)$이고 귀납 가정에 의해 같다. $z = x$이면 $(Q x B)(t/x) = Q x B$이고 $y \ne x$이므로 $A(t/x)(u/y) = Q x\, B(u/y)$이며, $A(u/y)(t/x) = (Q x\, B(u/y))(t/x) = Q x\, B(u/y)$이다. $z = y$인 경우도 $x$와 $y$, $t$와 $u$의 역할을 바꾸면 같다.

**(3)** 관계의 표현의 정의에 의해 $\operatorname{FV}(P) \subseteq \{x_1, x_2\}$이므로 $\operatorname{FV}(\operatorname{Prv}) = \operatorname{FV}(P) - \{x_2\} \subseteq \{x_1\}$이다. $A$를 $L_A$-문장, $a = \ulcorner A \urcorner$라 하자. $x_2 \ne x_1$이므로 대입의 정의에 의해 $\operatorname{Prv}[A] = \exists x_2\, P(\underline{a}/x_1)$이다.

$\Gamma \vdash A$라 하자. [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에 의해 $W_\Gamma(a, d)$인 수 $d$가 있다. [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (3)(ii)에 의해 $\Gamma \vdash P(\underline{a}, \underline{d})$이다. $P(\underline{a}, \underline{d}) = P(\underline{a}/x_1)(\underline{d}/x_2)$이고 $\operatorname{FV}(P(\underline{a}/x_1)) \subseteq \{x_2\}$이므로(대입 (3)), 도출 (7)(vii)의 첫 문장에 의해 $\Gamma \vdash \exists x_2\, P(\underline{a}/x_1)$, 곧 $\Gamma \vdash \operatorname{Prv}[A]$이다.

[[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 (4)에 의해 $\exists x_2\, P$는 $\Gamma$에서 도출되는 $L_A$-문장의 괴델 수 전체를 $\mathfrak{N}$에서 정의한다. 곧 $\mathfrak{N} \models \operatorname{Prv}(\underline{a}/x_1)$인 것은 정확히 $a$가 $\Gamma \vdash B$인 어떤 $L_A$-문장 $B$의 괴델 수일 때이다. [[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)에 의해 그런 $B$는 $A$뿐이므로 이것은 정확히 $\Gamma \vdash A$일 때이다.

**(4)** (i) $\Gamma \vdash A \to B$이면 (P1)에 의해 $\Gamma \vdash \operatorname{Prv}[A \to B]$이고, (P2)와 도출 (7)(iii)의 둘째 문장에 의해 $\Gamma \vdash \operatorname{Prv}[A] \to \operatorname{Prv}[B]$이다. $\Gamma \vdash A \leftrightarrow B$이면 도출 (7)(i)에 의해 두 방향의 함의가 도출되므로, 방금 보인 것을 두 번 쓰고 도출 (7)(i)을 쓴다.

(ii) (i)을 $A$와 $B \to C$에 쓰면 $\Gamma \vdash \operatorname{Prv}[A] \to \operatorname{Prv}[B \to C]$이다. $\Delta = \Gamma \cup \{\operatorname{Prv}[A]\}$로 두면 도출 (2), (3), (7)(iii)에 의해 $\Delta \vdash \operatorname{Prv}[B \to C]$이고, (P2)와 도출 (3), (7)(iii)에 의해 $\Delta \vdash \operatorname{Prv}[B] \to \operatorname{Prv}[C]$이다. 도출 (8)에 의해 결론을 얻는다.

**(5)** $\operatorname{Prv} = (x_1 \doteq x_1)$이면 $\operatorname{Prv}[A]$는 닫힌 항 $t = \underline{\ulcorner A \urcorner}$에서의 $t \doteq t$이므로 도출 (7)(viii)의 첫 문장과 (3)에 의해 $\Gamma \vdash \operatorname{Prv}[A]$이다. 이것이 모든 $L_A$-문장 $A$에서 성립하므로 (P1)이 성립한다. $\Gamma \vdash D$이면 도출 (3)과 (7)(iii)의 첫 문장에 의해 모든 $L_A$-문장 $C$에서 $\Gamma \vdash C \to D$이다. 이것을 쓰면 $\Gamma \vdash \operatorname{Prv}[B]$에서 (P2)가, $\Gamma \vdash \operatorname{Prv}[\operatorname{Prv}[A]]$에서 (P3)이 나온다. $\Gamma$가 모순인 집합이면 도출 (11)(i)에 의해 모든 $L_A$-문장이 도출되므로 세 조건이 모두 성립한다.
:::

## 예시와 반례

:::example[$\mathsf{Q}$의 증명가능성 논리식]
[[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 $P_{\mathsf{Q}}$로 만든 $\operatorname{Prov}_{\mathsf{Q}} = \exists x_2\, P_{\mathsf{Q}}$는 (3)에 의해 $\mathsf{Q}$에서 (P1)을 만족합니다. 또 $\mathsf{Q}$는 무모순이므로([[robinson-arithmetic|로빈슨 산술]]의 (4)) (3)에 의해 $\operatorname{Prov}_{\mathsf{Q}}[\bot]$은 $\mathfrak{N}$에서 거짓이고, 로빈슨 산술의 (3)에 의해 $\mathsf{Q}$는 $\operatorname{Prov}_{\mathsf{Q}}[\bot]$을 도출하지 않습니다. 이 논리식이 (P2)와 (P3)을 만족하는지는 (3)이 말해 주지 않습니다.
:::

:::counterexample[(P2)와 (P3)은 만족하지만 (P1)은 만족하지 않는 논리식]
$\Gamma$가 무모순이고 $\operatorname{Prv} = \neg\, x_1 \doteq x_1$이라 합시다. $L_A$-문장 $A$마다 (5)의 증명처럼 $\Gamma \vdash \underline{\ulcorner A \urcorner} \doteq \underline{\ulcorner A \urcorner}$이므로, [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(iv)의 둘째 문장과 (7)(v)의 첫 문장에 의해 $\Gamma \cup \{\operatorname{Prv}[A]\}$는 모든 $L_A$-문장을 도출합니다. 그래서 $\Gamma \vdash \operatorname{Prv}[A] \to C$가 모든 $L_A$-문장 $C$에서 성립하고, (P3)이 성립합니다. (P2)의 문장에서는 $\operatorname{Prv}[A \to B]$를 가정으로 넣으면 같은 까닭으로 나머지가 도출됩니다. 하지만 $\Gamma \vdash \neg \bot$인데도 $\Gamma \nvdash \operatorname{Prv}[\neg \bot]$입니다. 도출된다면 $\Gamma$가 $t \doteq t$와 $\neg\, t \doteq t$를 함께 도출하는 항 $t$가 있어 모순인 집합이 되기 때문입니다.
:::

## 확인 질문

:::check[(P1)은 문장마다 그 도출을 말하는 문장으로 가는 함의가 도출된다는 말인가?]
아닙니다. 모든 $L_A$-문장 $A$에서 $\Gamma \vdash A \to \operatorname{Prv}[A]$라는 것은 (P1)과 다른 말입니다. (P1)은 $\Gamma \vdash A$일 때만 $\operatorname{Prv}[A]$를 줍니다. $\Gamma = \mathsf{Q}$이고 $\operatorname{Prv} = \operatorname{Prov}_{\mathsf{Q}}$일 때 [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 문장 $G_{\mathsf{Q}}$를 $A$로 놓아 봅시다. 그 정리의 (2)와 (5)에 의해 $\mathsf{Q} \nvdash G_{\mathsf{Q}}$이고 $\mathfrak{N} \models G_{\mathsf{Q}}$입니다. (3)에 의해 $\mathfrak{N} \not\models \operatorname{Prv}[G_{\mathsf{Q}}]$이므로 $G_{\mathsf{Q}} \to \operatorname{Prv}[G_{\mathsf{Q}}]$는 $\mathfrak{N}$에서 거짓이고, [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathsf{Q}$에서 도출되지 않습니다. 그래도 (P1)은 성립합니다.
:::

:::check[(2)에서 $x \ne y$라는 가정을 빼면 어떻게 되는가?]
$A = (x_1 \doteq \dot{0})$, $t = \underline{1}$, $u = \underline{2}$로 두고 $x$와 $y$를 둘 다 $x_1$로 놓으면, 첫 대입 뒤에는 $x_1$이 남지 않으므로 $A(t/x_1)(u/x_1) = (\underline{1} \doteq \dot{0})$이고 $A(u/x_1)(t/x_1) = (\underline{2} \doteq \dot{0})$입니다. 두 숫자항의 길이가 달라 두 문장은 다른 기호열입니다. 같은 변수에 두 번 대입하면 먼저 한 것만 남습니다.
:::
