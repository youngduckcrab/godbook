---
title: 페아노 산술은 결정가능한 참인 공리 집합이다
title_en: Peano Arithmetic Is a Decidable Set of True Axioms
aliases: [페아노 산술의 무모순, 페아노 산술은 공리화 가능하다, 표준 모형은 페아노 산술의 모형이다, PA is axiomatizable, PA is consistent]
kind: theorem
field: logic-foundations
msc: ["03F30", "03D20"]
level: undergrad
summary: 산술의 표준 모형은 페아노 산술의 모형이다. 그래서 페아노 산술은 무모순이고 ω-무모순이며, 표준 모형에서 참인 문장만 도출한다. 또 주어진 수가 페아노 산술의 공리의 괴델 수인지는 원시 재귀로 판정되므로, 페아노 산술은 결정가능한 공리 집합이고 그 정리 전체는 공리화 가능하다.
requires: [peano-arithmetic, robinson-arithmetic, structure-for-a-language, satisfaction-depends-on-free-variables, mathematical-induction, derivability-first-order, omega-consistency, axiomatizable-theory, godel-numbering-of-strings, code-of-finite-sequence, codes-of-terms-and-formulas-are-primitive-recursive, numeral-and-substitution-are-primitive-recursive, primitive-recursive-function, primitive-recursive-relation, basic-primitive-recursive-functions, bounded-quantifier-and-sigma1-formulas]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Introduction to Incompleteness 장, Definitions 절, content/incompleteness/introduction/definitions.tex:137–153, 201–235"
    checked: original
    note: "137–153행은 귀납꼴의 문장이 표준 모형에서 참이라는 설명이고, 자유변수가 x 하나뿐인 경우를 든다. 이 항목의 (1)은 페아노 산술 항목의 (4)로 자유변수가 더 있는 경우를 함께 다룬다. 201–235행은 공리화 가능의 정의와, PA 의 공리인지 가리는 절차를 말로 적은 예이다. 출처의 절차는 앞의 전칭 양화사를 떼고, 조건문의 뒤쪽 ∀x A 에서 A 를 읽은 뒤, 자유변수가 묶인 변수와 맞는지와 앞쪽이 맞는 꼴인지를 확인한다. 이 항목의 (3)은 거꾸로, 그 수보다 크지 않은 논리식의 괴델 수와 변수의 부호를 모두 훑어 귀납 공리를 만들어 보고 같은지 비교한다."
  - ref: open-logic-project-text
    loc: "Introduction to Incompleteness 장, Undecidability and Incompleteness 절, content/incompleteness/introduction/undecidability.tex:58–65; The Derivability Conditions for PA 절, content/incompleteness/incompleteness-provability/provability-conditions.tex:19–24"
    checked: original
    note: "앞의 곳은 Q 를 품는 이론 PA 와 TA 가 표준 모형에서 참이므로 무모순이라고 괄호 안에 적는다. 뒤의 곳은 귀납 공리인지를 실제로 가릴 수 있으므로 PA 의 공리의 집합이 계산 가능하다고 적고, PA 가 유한 개의 공리로는 공리화되지 않는다는 것을 증명 없이 언급한다. 이 항목은 뒤의 사실을 진술하지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
페아노 산술 $\mathsf{PA}$는 [[peano-arithmetic|페아노 산술]]의 것이다. $L_A$와 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고, ω-무모순은 [[omega-consistency|ω-무모순]]의 것이다. 정리 전체 $\operatorname{Thm}(\Gamma)$, 결정가능한 문장 집합, 공리화 가능과 $2$자리 관계 $W_\Gamma$는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\ulcorner \Gamma \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이며, 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다.

1. (참) $\mathfrak{N} \models \mathsf{PA}$이다. 그래서 $L_A$-문장 $A$에서 $\mathsf{PA} \vdash_{L_A} A$이면 $\mathfrak{N} \models A$이다.
2. (무모순) $\mathsf{PA}$는 무모순이고 ω-무모순이다.
3. (결정가능) $\ulcorner \mathsf{PA} \urcorner$은 원시 재귀 관계이다. 그래서 $\mathsf{PA}$는 결정가능하고, $\operatorname{Thm}(\mathsf{PA})$는 공리화 가능하며, $W_{\mathsf{PA}}$는 원시 재귀 관계이다.
:::

:::english
1. $\mathfrak{N} \models \mathsf{PA}$. Hence $\mathsf{PA} \vdash_{L_A} A$ implies $\mathfrak{N} \models A$ for every $L_A$-sentence $A$.
2. $\mathsf{PA}$ is consistent and $\omega$-consistent.
3. $\ulcorner \mathsf{PA} \urcorner$ is a primitive recursive relation. Hence $\mathsf{PA}$ is decidable, $\operatorname{Thm}(\mathsf{PA})$ is axiomatizable, and $W_{\mathsf{PA}}$ is a primitive recursive relation.
:::

## 직관

(1)은 우리가 $0$ 이상인 정수에 대해 수학적 귀납법을 쓸 수 있다는 것을, 논리식으로 말할 수 있는 성질마다 옮겨 적은 것입니다. 귀납 공리 하나하나는 수학적 귀납법 한 번입니다. (2)는 거기서 나옵니다. 모형이 있는 문장 집합에서는 $\bot$이 도출되지 않습니다. 이 논법은 $\mathfrak{N}$이 있다는 것과 수학적 귀납법을 $\mathsf{PA}$ 바깥에서 쓴 것이고, $\mathsf{PA}$ 안의 도출이 아닙니다.

(3)은 공리가 무한히 많아도 어떤 문장이 공리인지는 가릴 수 있다는 것입니다. 서류가 정해진 양식을 따랐는지 검사하는 일과 비슷합니다. 양식을 채운 서류는 끝없이 많지만, 한 장을 받으면 칸마다 맞는지 볼 수 있습니다. 귀납 공리의 빈칸은 논리식 $B$와 변수 $x$, $y$, 앞에 붙은 변수들이고, 이것들은 모두 그 문장 안에 들어 있으므로 부호가 문장의 괴델 수를 넘지 않습니다. 그래서 유한한 범위만 훑으면 됩니다.

## 증명

:::idea
(1)은 귀납 공리의 참을 집합 $X$의 말로 바꾼 뒤 $X \subseteq \mathbb{Z}_{\ge 0}$에 수학적 귀납법을 쓴다. (2)는 $\mathfrak{N}$이 모형이라는 것뿐이다. (3)은 $\ulcorner B \urcorner$, $\operatorname{sc}(x)$, $\operatorname{sc}(y)$에서 $\ulcorner \operatorname{IndAx}(B, x, y) \urcorner$를 내는 원시 재귀 함수를 만들고, 재료의 부호를 $n$ 이하에서 찾는다.
:::

:::hint
[[peano-arithmetic|페아노 산술]]의 (4)를 $\mathfrak{M} = \mathfrak{N}$에 쓰면 무엇을 보여야 합니까?
:::

:::hint
$n = \ulcorner \forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y) \urcorner$일 때 $\ulcorner B \urcorner$와 $\operatorname{sc}(x)$는 $n$과 비교해 얼마나 큽니까?
:::

:::proof
**(1)** $\mathfrak{N} \models \mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 (2)이다. $\forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)$가 귀납 공리라 하자. 페아노 산술의 (4)에 의해, $\mathbb{Z}_{\ge 0}$ 위의 모든 할당 $s$에서 $X = \{a \in \mathbb{Z}_{\ge 0} : \mathfrak{N} \models B[s[a/x]]\}$가 그 항목의 (3)의 조건을 만족하는 것을 보이면 된다. $\mathfrak{N}$에서 $\dot{0}$의 해석은 $0$이고 $\dot{s}$의 해석은 $a$를 $a + 1$로 보내는 함수이다. $0 \in X$이고 $X$의 모든 원소 $a$에서 $a + 1 \in X$라 하자. 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]을 "$a \in X$"에 쓰면 $X = \mathbb{Z}_{\ge 0}$이다. 그래서 조건이 성립하고, $\mathfrak{N} \models \mathsf{PA}$이다. $\mathsf{PA} \subseteq \mathrm{Sent}_{L_A}$이므로(페아노 산술의 (2)) 둘째 문장은 로빈슨 산술의 (3)이다.

**(2)** (1)과 로빈슨 산술의 (4)에 의해 $\mathsf{PA}$는 무모순이고, [[omega-consistency|ω-무모순]]의 (2)에 의해 ω-무모순이다.

**(3)** $\operatorname{sc}$, $\operatorname{VarC}$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{app}$, $\operatorname{conc}$, $\operatorname{lh}$, $(c)_j$는 [[code-of-finite-sequence|유한열의 부호]]의 것이며, $\operatorname{FVC}$는 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 것이고, $\operatorname{Sb}$는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 것이다.

*귀납 논리식의 괴델 수.* $a$, $b$, $d$, $e \in \mathbb{Z}_{\ge 0}$에서 이 증명 안에서만
$$
\begin{aligned}
\operatorname{ca}(a, b) &= \operatorname{conc}(\operatorname{conc}(11, a), b), \\
\operatorname{ci}(a, b) &= \operatorname{conc}(\operatorname{conc}(19, a), b), \\
\operatorname{ce}(a, b) &= \operatorname{conc}(\operatorname{conc}(31, a), b), \\
\operatorname{cu}(d, a) &= \operatorname{conc}(\operatorname{app}(23, d), a)
\end{aligned}
$$
로 쓴다. 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (1)에 의해 이 넷은 원시 재귀 함수이고, 괴델 수에서 차례로 $\land$, $\to$, $\doteq$, $\forall$로 만든 논리식의 괴델 수를 낸다($\operatorname{cu}$의 $d$는 묶는 변수의 기호의 부호이다). 변수 $x$에서 $d = \operatorname{sc}(x)$이면 기호열의 괴델 수의 (2)의 (ii)에 의해 $\ulcorner \langle x \rangle \urcorner = 2d + 1$이고 $\ulcorner \dot{s}\, x \urcorner = \operatorname{conc}(161, 2d + 1)$이다. 또 $\ulcorner \dot{0} \urcorner = 97$이다.
$$
\begin{aligned}
&q(b, d, e) \\
&\ = \operatorname{cu}\bigl(d, \\
&\quad\ \operatorname{ci}(\operatorname{ce}(2d + 1, 2e + 1), b)\bigr), \\
&h(b, d, e) \\
&\ = \operatorname{cu}\bigl(e, \operatorname{ci}( \\
&\quad\ \operatorname{ce}(2e + 1, \operatorname{conc}(161, 2d + 1)), \\
&\quad\ q(b, d, e))\bigr), \\
&I(b, d, e) \\
&\ = \operatorname{ci}\bigl(\operatorname{ca}(\operatorname{Sb}(b, d, 97), \\
&\quad\ \operatorname{cu}(d, \operatorname{ci}(b, h(b, d, e)))), \\
&\quad\ \operatorname{cu}(d, b)\bigr)
\end{aligned}
$$
로 두자. 같은 항목의 (4)와 유한열의 부호의 (4), [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-function|원시 재귀 함수]]의 (4), (7)에 의해 $I$는 $3$자리 원시 재귀 함수이다. $B$가 $L_A$-논리식이고 $x$, $y$가 서로 다른 변수이며 $y \notin \operatorname{FV}(B)$이면, $q$, $h$, $I$의 값은 $b = \ulcorner B \urcorner$, $d = \operatorname{sc}(x)$, $e = \operatorname{sc}(y)$에서 차례로 $\forall x\, (x \doteq y \to B)$, $\forall y\, (y \doteq \dot{s}\, x \to \forall x\, (x \doteq y \to B))$, $\operatorname{IndAx}(B, x, y)$의 괴델 수이다.

*앞에 붙은 양화사.* 다음을 모두 만족하는 $c$ 전체의 $1$자리 관계를 $\operatorname{Pre}$로 쓴다. $k \le \operatorname{lh}(c)$인 어떤 $k$에서 $\operatorname{lh}(c) = 2k$이고, $j < k$인 모든 $j$에서 $(c)_{2j+1} = 11$이고 $\operatorname{VarC}((c)_{2j+2})$이며, $j < k$이고 $l < j$인 모든 $j$, $l$에서 $(c)_{2j+2} \ne (c)_{2l+2}$이다. $\operatorname{sc}(\forall) = 11$이고(위의 $\operatorname{ca}$에 나온 $11$은 기호의 부호가 아니라 길이 $1$인 기호열 $\langle \land \rangle$의 괴델 수이다) $\operatorname{sc}$는 단사이므로, 기호열의 괴델 수의 (2)의 (iii), (iv)와 (4)의 (i)에 의해 $\operatorname{Pre}(c)$인 것은 정확히 어떤 $m \ge 0$과 서로 다른 변수 $v_1, \dots, v_m$에서 $c = \ulcorner \langle \forall, v_1, \dots, \forall, v_m \rangle \urcorner$일 때이다($m = 0$이면 빈 기호열이고 $c = 0$이다). [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (1)의 (i)을 $m$에 대한 귀납으로 쓰면, $m \ge 1$일 때 $\forall v_1 \cdots \forall v_m E$는 기호열로 $\langle \forall, v_1, \dots, \forall, v_m \rangle \frown E$이다. $\operatorname{Pre}$는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(4)에 의해 원시 재귀 관계이다.

*판정.* 다음 조건 (†)를 생각한다. $n \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고, $n$ 이하인 $c$, $b$, $d$, $e$로서 다음을 모두 만족하는 것이 있다.
- $\operatorname{Pre}(c)$, $b \in \ulcorner \mathrm{Frm}_{L_A} \urcorner$, $\operatorname{VarC}(d)$, $\operatorname{VarC}(e)$이다.
- $d \ne e$이고 $\operatorname{FVC}(e, b)$가 아니다.
- $n = \operatorname{conc}(c, I(b, d, e))$이다.

$n$이 귀납 공리의 괴델 수인 것이 정확히 (†)일 때임을 보인다. $n = \ulcorner \forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y) \urcorner$이라 하자. 귀납 공리는 $L_A$-문장이다. $c = \ulcorner \langle \forall, v_1, \dots, \forall, v_m \rangle \urcorner$, $b = \ulcorner B \urcorner$, $d = \operatorname{sc}(x)$, $e = \operatorname{sc}(y)$로 두면 기호열의 괴델 수의 (2)의 (ii)에 의해 $n = \operatorname{conc}(c, I(b, d, e))$이고, 항과 논리식의 괴델 수는 원시 재귀로 판정된다의 (6)에 의해 $\operatorname{FVC}(e, b)$가 아니다. $\langle \forall, v_1, \dots, \forall, v_m \rangle$과 $B$는 이 문장 안에 이어진 부분으로 나오고 $x$와 $y$는 이 문장에 나오므로, 기호열의 괴델 수의 (3)에 의해 $c$, $b$, $d$, $e$는 $n$ 이하이다.

거꾸로 (†)가 성립한다고 하자. $b = \ulcorner B \urcorner$인 $L_A$-논리식 $B$와 $d = \operatorname{sc}(x)$, $e = \operatorname{sc}(y)$인 변수 $x$, $y$가 있다. $d \ne e$이므로 $x \ne y$이고, 같은 (6)에 의해 $y \notin \operatorname{FV}(B)$이다. 그래서 $I(b, d, e) = \ulcorner \operatorname{IndAx}(B, x, y) \urcorner$이고, $n$은 $\langle \forall, v_1, \dots, \forall, v_m \rangle \frown \operatorname{IndAx}(B, x, y)$의 괴델 수이다. $n \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 괴델 수는 단사이므로 이 기호열은 문장이다. 페아노 산술의 (1)과 유계 양화사와 Δ₀·Σ₁ 논리식의 (1)의 (ii)에 의해 그 자유변수의 집합은 $(\operatorname{FV}(B) - \{x\}) - \{v_1, \dots, v_m\}$이므로 $\operatorname{FV}(B) - \{x\} \subseteq \{v_1, \dots, v_m\}$이고, 이 문장은 귀납 공리이다.

*마무리.* 항과 논리식의 괴델 수는 원시 재귀로 판정된다의 (6), (8), 기호열의 괴델 수의 (4), 원시 재귀 관계의 (1)–(4)에 의해 (†)인 $n$ 전체는 원시 재귀 관계이다($n$ 이하의 범위를 네 번 쓴다). $\mathsf{Q}$는 유한집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 $\ulcorner \mathsf{Q} \urcorner$은 원시 재귀 관계이다. $\ulcorner \mathsf{PA} \urcorner$은 이 둘의 합집합이므로 원시 재귀 관계의 (2)에 의해 원시 재귀 관계이다. 결정가능한 공리 집합과 정리 전체의 (4)에 의해 $\mathsf{PA}$는 결정가능하고(원시 재귀 관계는 재귀 관계이다), 정의에 의해 $\operatorname{Thm}(\mathsf{PA})$는 공리화 가능하며, 같은 항목의 (5)에 의해 $W_{\mathsf{PA}}$는 원시 재귀이다.
:::

## 예시와 반례

:::example[$\neg\, x_1 \doteq x_3$의 귀납 공리가 $\mathfrak{N}$에서 참인 까닭]
$B$가 $\neg\, x \doteq x_3$이고 $x = x_1$이라 합시다. 할당 $s$에서 $x_3$의 값이 $2$이면 $X = \mathbb{Z}_{\ge 0} - \{2\}$입니다. $0 \in X$이지만 $1 \in X$이고 $2 \notin X$이므로 "다음 수로 옮겨 간다"가 깨집니다. $x_3$의 값이 $0$이면 $0 \notin X$입니다. $x_3$의 값이 $1$ 이상인 $v$이면 늘 $v - 1 \in X$이고 $v \notin X$입니다. 그래서 $x_3$의 값이 무엇이든 [[peano-arithmetic|페아노 산술]]의 (3)의 조건은 그 가정이 거짓이어서 성립하고, 귀납 공리 $\forall x_3 \operatorname{IndAx}(B, x_1, x_2)$는 $\mathfrak{N}$에서 참입니다.
:::

:::counterexample[공리마다 가릴 수 있다는 것과 정리마다 가릴 수 있다는 것]
(3)은 $\ulcorner \mathsf{PA} \urcorner$에 대한 말이고, $\{\ulcorner A \urcorner : A \in \operatorname{Thm}(\mathsf{PA})\}$에 대해서는 결정가능한 공리 집합과 정리 전체의 (5)에 의해 계산 가능 열거 집합이라는 것까지 줍니다. 공리는 모양을 보고 가리지만, 정리인지는 그것을 도출하는 $d$가 있는지를 묻는 일이고 $d$의 크기에 미리 정해진 한계가 없습니다. (†)에서는 재료 $c$, $b$, $d$, $e$가 모두 $n$ 이하였다는 점이 다릅니다.
:::

## 확인 질문

:::check[(2)의 증명은 $\mathsf{PA}$ 안에서 $\bot$의 도출이 없다는 것을 도출한 것인가?]
아닙니다. (2)의 증명은 $\mathfrak{N}$이라는 구조와 문장의 참을 써서 $\mathsf{PA}$에 대해 바깥에서 한 말입니다. $\mathsf{PA}$의 도출은 $L_A(\mathfrak{a})$-문장들의 유한한 형성열이고, 이 증명은 그런 것이 아닙니다.
:::

:::check[(†)에서 $n \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이라는 조건을 빼면 어떤 수가 더 들어오는가?]
앞에 붙은 변수가 모자란 논리식의 괴델 수가 들어옵니다. 예를 들어 $B$가 $x_1 \doteq x_3$이면 $\operatorname{IndAx}(B, x_1, x_2)$의 자유변수의 집합은 $\{x_3\}$입니다. $c = 0$으로 두면 나머지 조건은 모두 성립하지만, 이 논리식은 문장이 아니므로 귀납 공리가 아닙니다.
:::
