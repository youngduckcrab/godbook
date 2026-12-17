---
title: 대각 함수는 원시 재귀이다
title_en: The Diagonal Function Is Primitive Recursive
aliases: [대각 함수, 대각화, 논리식의 대각화, diagonal function, diagonalization, diag]
kind: theorem
field: logic-foundations
msc: ["03F40", "03D20"]
level: undergrad
summary: 수 n 에서 Sb(n, 12, num(n)) 을 내는 함수 dg 는 원시 재귀이다. n 이 L_A-논리식 E 의 괴델 수이면 dg(n) 은 E 의 x₁ 에 E 자신의 괴델 수의 숫자항을 대입한 논리식, 곧 E 의 대각화의 괴델 수이고, 자유변수가 많아야 x₁ 이면 그 대각화는 문장이다.
requires: [numeral-and-substitution-are-primitive-recursive, godel-numbering-of-strings, basic-primitive-recursive-functions, codes-of-terms-and-formulas-are-primitive-recursive, primitive-recursive-function, substitution-of-closed-terms, free-variables-and-sentences, nonstandard-model-of-arithmetic, term-and-first-order-formula, structure-for-a-language, code-of-finite-sequence, pairing-on-nonnegative-integers]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, The Fixed-Point Lemma 절, content/incompleteness/incompleteness-provability/fixed-point-lemma.tex:34–58"
    checked: original
    note: "출처는 한 자유변수를 갖는 논리식 E(x) 의 대각화를 E(n̲), n = ⌜E(x)⌝ 로 정하고(34–38행), 그 괴델 수를 내는 함수 diag(n) 이 원시 재귀라고 적은 뒤(55–58행) 그 까닭을 증명하지 않는다. 이 항목은 앞 항목의 Sb 와 num 을 합성해 dg(n) = Sb(n, 12, num(n)) 으로 정의하므로 원시 재귀성이 바로 따른다. 출처의 이름 diag 대신 dg 를 쓴다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. =E 의 새 변수 상한과 기호 바꾸기 보조 사실, 모든 문장을 가르는 경우의 여집합 증인을 따라가 보고 OL fixed-point-lemma 를 원문으로"
updated: 2026-12-17
---

:::statement
괴델 수 $\ulcorner s \urcorner$, 기호의 부호 $\operatorname{sc}$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\ulcorner \mathrm{Sent}_{L_A} \urcorner$과 그 판정은 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 것이다. $\operatorname{num}$, $\operatorname{Rp}$, $\operatorname{Sb}$는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 것이고, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 대입 $E(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이고, $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 산술의 언어이다.

**대각 함수.** $n \in \mathbb{Z}_{\ge 0}$에서
$$
\operatorname{dg}(n) = \operatorname{Sb}(n, 12, \operatorname{num}(n))
$$
인 $1$자리 함수 $\operatorname{dg}$를 **대각 함수**(diagonal function)라 한다. $12 = \operatorname{sc}(x_1)$이다. $L_A$-논리식 $E$와 $n = \ulcorner E \urcorner$에서 $L_A$-논리식 $E(\underline{n}/x_1)$을 $E$의 **대각화**(diagonalization)라 한다.

다음이 성립한다.

1. (원시 재귀) $\operatorname{dg}$는 $1$자리 원시 재귀 함수이다.
2. (대각화의 괴델 수) $E$가 $L_A$-논리식이고 $n = \ulcorner E \urcorner$이면 $\operatorname{dg}(n) = \ulcorner E(\underline{n}/x_1) \urcorner$이다.
3. (문장이 된다) $E$가 $\operatorname{FV}(E) \subseteq \{x_1\}$인 $L_A$-논리식이면 $E$의 대각화는 $L_A$-문장이고, 따라서 $\operatorname{dg}(\ulcorner E \urcorner) \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이다.
4. (논리식의 괴델 수가 아닌 수) $n$이 어떤 $L_A$-논리식의 괴델 수도 아니어도 $\operatorname{dg}(n)$은 정해진 수이다. $n$이 어떤 $M_{\max}$-논리식의 괴델 수도 아니면 $\operatorname{dg}(n) = \operatorname{Rp}(n, 12, \operatorname{num}(n))$이다.
:::

:::english
Let $\operatorname{dg}(n) = \operatorname{Sb}(n, 12, \operatorname{num}(n))$, where $12 = \operatorname{sc}(x_1)$; this is the **diagonal function**. For an $L_A$-formula $E$ with $n = \ulcorner E \urcorner$, the formula $E(\underline{n}/x_1)$ is the **diagonalization** of $E$. Then:

1. $\operatorname{dg}$ is primitive recursive.
2. If $E$ is an $L_A$-formula and $n = \ulcorner E \urcorner$, then $\operatorname{dg}(n) = \ulcorner E(\underline{n}/x_1) \urcorner$.
3. If moreover $\operatorname{FV}(E) \subseteq \{x_1\}$, the diagonalization of $E$ is an $L_A$-sentence, so $\operatorname{dg}(\ulcorner E \urcorner)$ is the Gödel number of a sentence.
4. $\operatorname{dg}(n)$ is defined for every $n$; if $n$ is not the Gödel number of any $M_{\max}$-formula, $\operatorname{dg}(n) = \operatorname{Rp}(n, 12, \operatorname{num}(n))$.
:::

:::idea
논리식 $E$가 $x_1$에 대해 무엇인가를 말한다고 합시다. 그 $x_1$ 자리에 $E$ 자신의 괴델 수를 숫자항으로 넣으면, 대각화 $E(\underline{\ulcorner E \urcorner}/x_1)$은 "$E$ 자신의 괴델 수"에 대해 그것을 말하는 문장이 됩니다. 이렇게 논리식이 자기 괴델 수를 받는 일을 괴델 수 위의 함수로 쓴 것이 $\operatorname{dg}$입니다. 숫자항을 만드는 일($\operatorname{num}$)과 닫힌 항을 대입하는 일($\operatorname{Sb}$)이 이미 원시 재귀이므로, 같은 수 $n$을 두 자리에 넣어 합성하기만 하면 됩니다.
:::

:::proof
**(1)** 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (2), (4)에 의해 $\operatorname{num}$과 $\operatorname{Sb}$가 원시 재귀이고, $\operatorname{Proj}^1_1$은 기본 함수이고 $\operatorname{Const}^1_{12}$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)에 의해 원시 재귀이므로 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 $\operatorname{dg} = \operatorname{Comp}_1(\operatorname{Sb}, \operatorname{Proj}^1_1, \operatorname{Const}^1_{12}, \operatorname{num})$은 원시 재귀이다.

**(2)** 숫자항 $\underline{n}$은 닫힌 $L_A$-항이다. 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (4)의 숫자항의 경우를 $A = E$, $x = x_1$에 쓰면 $\operatorname{Sb}(\ulcorner E \urcorner, \operatorname{sc}(x_1), \operatorname{num}(n)) = \ulcorner E(\underline{n}/x_1) \urcorner$이고, $n = \ulcorner E \urcorner$, $\operatorname{sc}(x_1) = 12$를 넣으면 이것이 $\operatorname{dg}(n)$이다.

**(3)** [[substitution-of-closed-terms|닫힌 항의 대입]]의 (3)에 의해 $\operatorname{FV}(E(\underline{n}/x_1)) = \operatorname{FV}(E) - \{x_1\} = \emptyset$이고, 같은 항목의 (2)에 의해 $E(\underline{n}/x_1)$은 $L_A$-논리식이므로 $L_A$-문장이다. 나머지는 (2)이다.

**(4)** $\operatorname{Sb}$와 $\operatorname{num}$은 모든 인자에서 값을 갖는 함수이므로 $\operatorname{dg}(n)$도 모든 $n$에서 값을 갖는다. $n$이 $\ulcorner \mathrm{Frm}_{M_{\max}} \urcorner$에 들지 않으면 $\operatorname{Sb}$의 정의의 처음 네 경우가 모두 거짓이므로 마지막 경우에 의해 $\operatorname{Sb}(n, 12, \operatorname{num}(n)) = \operatorname{Rp}(n, 12, \operatorname{num}(n))$이다.
:::

:::example[⊥ 과 x₁ ≐ 0̇ 의 대각화]
$\ulcorner \langle \bot \rangle \urcorner = 2\operatorname{sc}(\bot) + 1 = 3$이다. $\bot$에는 변수가 없으므로 $\bot(\underline{3}/x_1) = \bot$이고, (2)에 의해 $\operatorname{dg}(3) = 3$이다.

$E = x_1 \doteq \dot{0}$이면 $\ulcorner E \urcorner$의 성분은 $15, 12, 48$이다. [[code-of-finite-sequence|유한열의 부호]]의 $\operatorname{app}(m, a) = \operatorname{pair}(m, a) + 1$과 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (1) $\operatorname{pair}(m, a) = 2^m(2a + 1) - 1$로 차례로 계산하면 $\operatorname{app}(0, 15) = 31$, $\operatorname{app}(31, 12) = 2^{31} \cdot 25$이므로
$$
n = \ulcorner E \urcorner = 2^{2^{31} \cdot 25} \cdot 97
$$
이다. $\operatorname{FV}(E) = \{x_1\}$이므로 (3)에 의해 대각화 $\underline{n} \doteq \dot{0}$은 $L_A$-문장이고, $\operatorname{dg}(n)$은 그 괴델 수이다. 이 문장은 기호 $\doteq$ 하나, $\dot{s}$가 $n$개 붙은 길이 $n + 1$인 숫자항, $\dot{0}$ 하나로 이루어지므로 길이가 $n + 3$이다.
:::

:::counterexample[자유변수가 x₂ 인 논리식의 대각화]
$E = x_2 \doteq \dot{0}$이면 $x_1 \notin \operatorname{FV}(E)$이므로 닫힌 항의 대입의 (4)에 의해 $E(\underline{n}/x_1) = E$이고, (2)에 의해 $\operatorname{dg}(\ulcorner E \urcorner) = \ulcorner E \urcorner$이다. $\operatorname{FV}(E) = \{x_2\}$이므로 이 대각화는 문장이 아니다. (3)의 가정 $\operatorname{FV}(E) \subseteq \{x_1\}$이 없으면 대각화가 문장이라는 결론도 없다.
:::

:::check[E 가 L_A-문장이면 dg(⌜E⌝) 는 무엇인가?]
$\operatorname{FV}(E) = \emptyset$이므로 닫힌 항의 대입의 (4)에 의해 $E(\underline{n}/x_1) = E$이고, (2)에 의해 $\operatorname{dg}(\ulcorner E \urcorner) = \ulcorner E \urcorner$이다. 위 예시의 $\operatorname{dg}(3) = 3$이 그 경우이다.
:::

:::check[dg(0) 은 무엇인가?]
[[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)에 의해 $0$은 빈 기호열의 괴델 수이고, [[term-and-first-order-formula|항과 1차 논리식]]의 (3)에 의해 논리식은 길이가 $1$ 이상이므로 $0$은 논리식의 괴델 수가 아니다. (4)에 의해 $\operatorname{dg}(0) = \operatorname{Rp}(0, 12, \operatorname{num}(0))$이고, 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (3)에 의해 이것은 $0$이다.
:::
