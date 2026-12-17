---
title: 대각화 보조정리
title_en: The Diagonal Lemma
aliases: [고정점 보조정리, 대각 보조정리, 자기 지시 문장, diagonal lemma, fixed-point lemma, diagonalization lemma]
kind: lemma
field: logic-foundations
msc: ["03F40", "03F30"]
level: undergrad
summary: 자유변수가 많아야 x₁ 인 산술의 논리식 B 마다, 로빈슨 산술 𝖰 에서 "A 와 B 에 A 자신의 괴델 수의 숫자항을 넣은 문장이 동치"가 도출되는 문장 A 가 있다. 대각 함수를 표현하는 논리식 D 로 E = ∃x₂(D ∧ ∀x₁(x₁ ≐ x₂ → B)) 를 만들고, A 를 E 의 대각화로 잡는다.
requires: [diagonal-function, representable-function-and-relation, composition-and-minimization-preserve-representability, robinson-arithmetic, nonstandard-model-of-arithmetic, godel-numbering-of-strings, substitution-of-closed-terms, free-variables-and-sentences, term-and-first-order-formula, derivability-first-order, satisfaction-depends-on-free-variables, structure-for-a-language, basic-facts-provable-in-q]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Fixed-Point Lemma 절, 설명과 Lemma fixed-point, 그 증명, content/incompleteness/incompleteness-provability/fixed-point-lemma.tex:13–138; The First Incompleteness Theorem 절, content/incompleteness/incompleteness-provability/first-incompleteness-thm.tex:40–48; The Undefinability of Truth 절, content/incompleteness/incompleteness-provability/tarski-thm.tex:87–95"
    checked: original
    note: "(3)의 첫 문장은 출처 Lemma fixed-point(85–89행) 'Let B(x) be any formula with one free variable x. Then there is a sentence A such that Q ⊢ A ↔ B(⌜A⌝)' 이다. 출처는 D_diag(x, y) 가 diag 를 표현한다고 두고 E(x) 를 ∃y(D_diag(x, y) ∧ B(y)) 로, A 를 그 대각화 E(⌜E(x)⌝) 로 잡는다(93–95행). 이 항목은 변수에 변수를 대입하는 연산을 두지 않으므로 출처의 B(y) 자리에 한 점 꼴 B⟨x₁ := x₂⟩ = ∀x₁(x₁ ≐ x₂ → B) 를 쓴다. 출처는 증명에서 'We argue informally, using just logic and facts derivable in Q'(104–105행)라 하고, 'Consider such a y'(112행)로 ∃ 빼기를, repdiag2(101–102행)로 y = ⌜A⌝ 를 얻는다. 이 항목의 증명은 그 단계를 매개 상수와 도출 가능성의 규칙으로 적은 것이다. 출처의 설명(13–83행)은 Quine 의 거짓말쟁이 문장 'yields a falsehood when preceded by its own quotation'(21–22행)과 견주어 대각화를 설명하고, diag 를 나타내는 함수 기호가 있다면 A 를 B(diag(⌜B(diag(x))⌝)) 로 잡을 수 있다고 적는다(60–62행). 출처의 연습문제(134–138행)는 'Q ⊢ B ↔ A(⌜B⌝) for all sentences B' 인 논리식 A 를 truth definition 이라 하고, 그런 논리식이 없다는 것을 이 보조정리로 보이라는 것이다. 이 강의의 tarski-undefinability-theorem 은 같은 대각화 발상을 Q 에서의 도출 대신 𝔑 에서의 정의가능성에 쓴다. 출처의 설명(14–16행)은 이 보조정리를 'T ⊢ A ↔ B(⌜A⌝), provided T extends Q' 로 적는다. (3)의 Γ 판과 같은 꼴이다. (3)의 Γ 판은 출처가 The First Incompleteness Theorem 절에서 'Q (and hence T) derives' 로 Q 를 품는 이론으로 넘어가는 단계(first-incompleteness-thm.tex:43–44)이고, (4)는 출처 The Undefinability of Truth 절의 타르스키 정리 증명이 Q ⊢ A ↔ ¬D(⌜A⌝) 에서 'and hence' 로 이 문장이 𝔑 에서 참이라고 넘어가는 단계(tarski-thm.tex:89–91)이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(ω-무모순 반례의 모형, 괴델 (5)의 참 방향)"
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이며, $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이다. 괴델 수 $\ulcorner s \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, 대각 함수 $\operatorname{dg}$와 대각화는 [[diagonal-function|대각 함수는 원시 재귀이다]]의 것이다. 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이고, $\operatorname{FV}$와 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 줄임말 $\leftrightarrow$는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 숫자항을 넣기, $\mathsf{Q}$에서의 표현, 한 점 꼴 $E\langle \vec{v} := \vec{r} \rangle$은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이고, $\vdash_L$과 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이며, 문장의 참 $\mathfrak{M} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

**대각화로 만드는 문장.** $\operatorname{dg}$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $D$ 하나와 $\operatorname{FV}(B) \subseteq \{x_1\}$인 $L_A$-논리식 $B$가 주어졌다고 하자. ([[composition-and-minimization-preserve-representability|합성과 정칙 최소화는 𝖰 에서의 표현가능성을 지킨다]]의 (5)에 의해 그런 $D$가 있고, 표현의 정의에 의해 $\operatorname{FV}(D) \subseteq \{x_1, x_2\}$이다.)
$$
E = \exists x_2\, (D \land B\langle x_1 := x_2 \rangle)
$$
로 두고, $e = \ulcorner E \urcorner$, $A = E(\underline{e}/x_1)$, $a = \ulcorner A \urcorner$로 쓴다. 곧 $A$는 $E$의 대각화이다. 여기서 $B\langle x_1 := x_2 \rangle = \forall x_1\, (x_1 \doteq x_2 \to B)$이다.

다음이 성립한다.

1. (문장이다) $E$는 $\operatorname{FV}(E) \subseteq \{x_1\}$인 $L_A$-논리식이고, $A$는 $L_A$-문장이며 $a = \operatorname{dg}(e)$이다.
2. (꼴) $A = \exists x_2\, (D(\underline{e}/x_1) \land B\langle x_1 := x_2 \rangle)$이다.
3. (대각화 보조정리) $\mathsf{Q} \vdash A \leftrightarrow B(\underline{a}/x_1)$이다. 그래서 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이면 $\Gamma \vdash A \leftrightarrow B(\underline{a}/x_1)$이고, $\Gamma \vdash A$인 것은 정확히 $\Gamma \vdash B(\underline{a}/x_1)$일 때이며, $\Gamma \vdash \neg A$인 것은 정확히 $\Gamma \vdash \neg B(\underline{a}/x_1)$일 때이다.
4. (참) $\mathfrak{N} \models A$인 것은 정확히 $\mathfrak{N} \models B(\underline{a}/x_1)$일 때이다.
:::

:::english
Let $D$ represent the diagonal function $\operatorname{dg}$ in $\mathsf{Q}$ and let $B$ be an $L_A$-formula with free variables among $x_1$. Put $E = \exists x_2\,(D \land \forall x_1\,(x_1 \doteq x_2 \to B))$, $e = \ulcorner E \urcorner$, and let $A = E(\underline{e}/x_1)$ be its diagonalization, with $a = \ulcorner A \urcorner$. (1) $A$ is a sentence and $a = \operatorname{dg}(e)$. (2) $A = \exists x_2\,(D(\underline{e}/x_1) \land \forall x_1\,(x_1 \doteq x_2 \to B))$. (3) $\mathsf{Q} \vdash A \leftrightarrow B(\underline{a}/x_1)$; hence for $\mathsf{Q} \subseteq \Gamma$, $\Gamma$ derives $A$ (resp. $\neg A$) iff it derives $B(\underline{a}/x_1)$ (resp. $\neg B(\underline{a}/x_1)$). (4) $A$ is true in $\mathfrak{N}$ iff $B(\underline{a}/x_1)$ is.
:::

## 직관

$B$가 수에 대한 성질이라 하면, 대각화 보조정리는 "내 괴델 수는 성질 $B$를 가진다"고 말하는 문장 $A$를 만들어 줍니다. $A$를 직접 적으려 하면 $A$ 안에 $A$의 괴델 수의 숫자항을 써 넣어야 하는데, 그 괴델 수는 $A$를 다 적은 뒤에야 정해집니다. 그래서 간접적으로 갑니다.

논리식 $E$는 "$x_1$의 대각화의 괴델 수는 성질 $B$를 가진다"를 뜻하도록 만듭니다. 대각 함수 $\operatorname{dg}$는 논리식의 괴델 수를 받아 그 대각화의 괴델 수를 내므로, $E$는 "$\operatorname{dg}(x_1)$인 $x_2$가 있고 그 $x_2$가 $B$를 만족한다"입니다. 이 $E$를 자기 자신의 괴델 수에서 대각화한 문장 $A$는 "$E$의 대각화의 괴델 수는 $B$를 가진다"를 말하는데, $E$의 대각화가 바로 $A$입니다.

$\mathsf{Q}$가 이것을 도출할 수 있는 것은 두 가지 덕분입니다. $D$가 $\operatorname{dg}$를 표현하므로 $\mathsf{Q}$는 "$\operatorname{dg}(e)$인 수는 $a$뿐이다"를 압니다. 그리고 $\operatorname{dg}(e) = a$는 수의 계산이지 $\mathsf{Q}$ 안의 추론이 아닙니다.

## 증명

:::idea
$A$를 가정하면 $\exists x_2$의 증인 $\mathfrak{b}$에서 $D(\underline{e}, \mathfrak{b})$와 $B(\mathfrak{b}/x_1)$을 얻고, 표현의 둘째 조건이 $\mathfrak{b} \doteq \underline{a}$를 주므로 같음 규칙으로 $B(\underline{a}/x_1)$을 얻는다. 거꾸로 $B(\underline{a}/x_1)$을 가정하면 표현의 첫째 조건 $D(\underline{e}, \underline{a})$와 함께 $x_2$의 증인으로 $\underline{a}$를 쓴다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]를 "표현"으로, [[substitution-of-closed-terms|닫힌 항의 대입]]을 "대입"으로 줄여 쓰고 그 번호를 그대로 쓴다. $H = B\langle x_1 := x_2 \rangle$로 둔다.

**(1)** 한 점 꼴의 정의($m = 1$, $v_1 = x_1$, $r_1 = x_2$이고 $x_1 \notin \operatorname{FV}(x_2)$)에 의해 $H$는 $L_A$-논리식이고, 표현 (5)(ii)에 의해 $\operatorname{FV}(H) = \{x_2\} \cup (\operatorname{FV}(B) - \{x_1\}) = \{x_2\}$이다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의에 의해 $\operatorname{FV}(D \land H) = \operatorname{FV}(D) \cup \operatorname{FV}(H) \subseteq \{x_1, x_2\}$이고 $\operatorname{FV}(E) = \operatorname{FV}(D \land H) - \{x_2\} \subseteq \{x_1\}$이다. [[diagonal-function|대각 함수는 원시 재귀이다]]의 (3)에 의해 $E$의 대각화 $A$는 $L_A$-문장이고, 그 (2)에 의해 $a = \operatorname{dg}(e)$이다.

**(2)** $x_2 \ne x_1$이므로 대입의 정의에 의해 $A = \exists x_2\, (D \land H)(\underline{e}/x_1) = \exists x_2\, (D(\underline{e}/x_1) \land H(\underline{e}/x_1))$이다. $H = \forall x_1\, (x_1 \doteq x_2 \to B)$이므로 대입의 정의에 의해 $H(\underline{e}/x_1) = H$이다.

**(3)** $F = D(\underline{e}/x_1)$로 둔다. 표현 (1)(i)($k = 1$)에 의해 $\operatorname{FV}(F) \subseteq \{x_2\}$이고, 닫힌 $L_A(\mathfrak{a})$-항 $t$에서 $D(\underline{e}, t) = F(t/x_2)$이다. (1), (2)에 의해 $\operatorname{FV}(F \land H) \subseteq \{x_2\}$이고 $A = \exists x_2\, (F \land H)$이다. 닫힌 $L_A(\mathfrak{a})$-항 $t$에서 표현 (5)(iii)($z = x_2$, $s = t$)의 마지막 문장과 $\operatorname{FV}(B) \subseteq \{x_1\}$, 대입의 정의 $x_2(t/x_2) = t$에 의해
$$
H(t/x_2) = B\langle x_1 := t \rangle
$$
이고, 대입의 정의에 의해 $(F \land H)(t/x_2) = (F(t/x_2) \land H(t/x_2))$이다. $\mathsf{Q}$의 원소에는 매개 상수가 나오지 않는다([[robinson-arithmetic|로빈슨 산술]]의 (1)).

먼저 $\mathsf{Q} \vdash A \to B(\underline{a}/x_1)$을 보인다. 매개 상수 $\mathfrak{b} = \mathfrak{a}_1$을 잡고 $\Delta = \mathsf{Q} \cup \{(F \land H)(\mathfrak{b}/x_2)\}$로 둔다. 이것은 $L_A(\mathfrak{a})$-문장의 집합이다. 도출 (2)와 (7)(i)에 의해 $\Delta \vdash F(\mathfrak{b}/x_2)$이고 $\Delta \vdash H(\mathfrak{b}/x_2)$이다. 앞의 것은 $D(\underline{e}, \mathfrak{b})$이므로, $D$가 $\operatorname{dg}$를 표현하고 $\operatorname{dg}(e) = a$이므로 표현 (2)에 의해 $\Delta \vdash \mathfrak{b} \doteq \underline{a}$이다. 뒤의 것은 $B\langle x_1 := \mathfrak{b} \rangle$이므로 표현 (5)(iv)에 의해 $\Delta \vdash B(\mathfrak{b}/x_1)$이다. $\operatorname{FV}(B) \subseteq \{x_1\}$이므로 도출 (7)(viii)의 둘째 문장($t_1 = \mathfrak{b}$, $t_2 = \underline{a}$)에 의해 $\Delta \vdash B(\underline{a}/x_1)$이다. 도출 (2)에 의해 $\{A\} \vdash \exists x_2\, (F \land H)$이다. $\mathfrak{b}$는 $\mathsf{Q}$에도, $L_A$-논리식 $F \land H$에도, $L_A$-문장 $B(\underline{a}/x_1)$에도 나오지 않으므로 도출 (7)(vii)의 둘째 문장에 의해 $\{A\} \cup \mathsf{Q} \vdash B(\underline{a}/x_1)$이고, 도출 (7)(iii)에 의해 $\mathsf{Q} \vdash A \to B(\underline{a}/x_1)$이다.

다음으로 $\mathsf{Q} \vdash B(\underline{a}/x_1) \to A$를 보인다. $\Delta' = \mathsf{Q} \cup \{B(\underline{a}/x_1)\}$로 둔다. 표현의 정의 (a)에 의해 $\mathsf{Q} \vdash D(\underline{e}, \underline{a})$, 곧 $\mathsf{Q} \vdash F(\underline{a}/x_2)$이고 도출 (3)에 의해 $\Delta' \vdash F(\underline{a}/x_2)$이다. 도출 (2)에 의해 $\Delta' \vdash B(\underline{a}/x_1)$이므로 표현 (5)(iv)에 의해 $\Delta' \vdash B\langle x_1 := \underline{a} \rangle$, 곧 $\Delta' \vdash H(\underline{a}/x_2)$이다. 도출 (7)(i)에 의해 $\Delta' \vdash (F \land H)(\underline{a}/x_2)$이고, 도출 (7)(vii)의 첫 문장에 의해 $\Delta' \vdash A$이다. 도출 (7)(iii)에 의해 $\mathsf{Q} \vdash B(\underline{a}/x_1) \to A$이다.

두 결과와 도출 (7)(i)에 의해 $\mathsf{Q} \vdash ((A \to B(\underline{a}/x_1)) \land (B(\underline{a}/x_1) \to A))$이고, 이것이 $\mathsf{Q} \vdash A \leftrightarrow B(\underline{a}/x_1)$이다.

$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이면 도출 (3)에 의해 $\Gamma \vdash A \leftrightarrow B(\underline{a}/x_1)$이고, 도출 (7)(i)에 의해 $\Gamma \vdash A \to B(\underline{a}/x_1)$, $\Gamma \vdash B(\underline{a}/x_1) \to A$이다. $\Gamma \vdash A$이면 도출 (7)(iii)의 둘째 문장에 의해 $\Gamma \vdash B(\underline{a}/x_1)$이고, 거꾸로도 같다. $\Gamma \vdash \neg A$라 하자. 도출 (2)와 (7)(iii)에 의해 $\Gamma \cup \{B(\underline{a}/x_1)\} \vdash A$이고, 도출 (3)과 (7)(iv)의 둘째 문장에 의해 $\Gamma \cup \{B(\underline{a}/x_1)\} \vdash \bot$이며, (7)(iv)의 첫 문장에 의해 $\Gamma \vdash \neg B(\underline{a}/x_1)$이다. 거꾸로 $\Gamma \vdash \neg B(\underline{a}/x_1)$이면 $A \to B(\underline{a}/x_1)$로 같은 논법을 써서 $\Gamma \vdash \neg A$이다.

**(4)** (1)과 대입 (3)에 의해 $A$와 $B(\underline{a}/x_1)$은 $L_A$-문장이다. (3)과 로빈슨 산술의 (3)에 의해 $\mathfrak{N} \models A \leftrightarrow B(\underline{a}/x_1)$이고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)(iii)에 의해 $\mathfrak{N} \models A$와 $\mathfrak{N} \models B(\underline{a}/x_1)$은 둘 다 성립하거나 둘 다 성립하지 않는다.
:::

## 예시와 반례

:::example[자기 괴델 수가 0 이라고 말하는 문장]
$B = (x_1 \doteq \dot{0})$으로 두면 $\operatorname{FV}(B) = \{x_1\}$이고 $B(\underline{a}/x_1) = (\underline{a} \doteq \dot{0})$입니다. (3)에 의해 $\mathsf{Q} \vdash A \leftrightarrow \underline{a} \doteq \dot{0}$이므로, $A$는 "내 괴델 수는 $0$이다"를 말합니다. $A$는 빈 기호열이 아니므로 [[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)에 의해 $a \ne 0$이고, $\dot{0}$은 숫자항 $\underline{0}$이므로 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (4)에 의해 $\mathsf{Q} \vdash \neg\, \underline{a} \doteq \dot{0}$입니다. (3)의 마지막 문장에 의해 $\mathsf{Q} \vdash \neg A$이고, (4)와 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $A$는 $\mathfrak{N}$에서 거짓입니다.
:::

:::counterexample[대각화 보조정리의 A 는 B 에 숫자항을 넣은 문장 자체가 아니다]
위 예시에서 $A$는 (2)에 의해 $\exists$로 시작하는 문장이고 $B(\underline{a}/x_1) = (\underline{a} \doteq \dot{0})$은 원자 문장이므로 둘은 다른 기호열입니다. (3)이 주는 것은 $\mathsf{Q}$에서 도출되는 $\leftrightarrow$이고, $A$가 $B(\underline{a}/x_1)$과 같은 문장이라는 것이 아닙니다. 그래서 $\Gamma \vdash A$에서 $\Gamma \vdash B(\underline{a}/x_1)$로 넘어갈 때는 (3)처럼 $\mathsf{Q} \subseteq \Gamma$가 필요합니다.
:::

## 확인 질문

:::check[$E$에서 $B\langle x_1 := x_2 \rangle$ 대신 "$B$의 $x_1$을 $x_2$로 바꾼 논리식"을 쓰지 않는 까닭은?]
이 사이트의 대입은 변수에 닫힌 항만 넣습니다([[substitution-of-closed-terms|닫힌 항의 대입]]). 변수에 변수를 넣는 연산은 정의되어 있지 않습니다. 한 점 꼴 $\forall x_1\, (x_1 \doteq x_2 \to B)$는 그 연산 없이 같은 일을 하고, [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (5)(iv)가 닫힌 항 $t$를 넣었을 때 $B(t/x_1)$과 같은 것이 도출된다는 것을 보장합니다.
:::

:::check[(3)의 증명에서 $\operatorname{dg}(e) = a$는 어떻게 얻었는가? $\mathsf{Q}$ 안에서 도출한 것인가?]
아닙니다. [[diagonal-function|대각 함수는 원시 재귀이다]]의 (2)에 의해 수 사이의 등식으로 성립합니다. $\mathsf{Q}$ 안에서 쓰는 것은 $D$가 $\operatorname{dg}$를 표현한다는 것, 곧 $\mathsf{Q} \vdash D(\underline{e}, \underline{a})$와 $\mathsf{Q} \vdash \forall x_2\, (D(\underline{e}) \to x_2 \doteq \underline{a})$입니다.
:::
