---
title: 고정점 정리로 보는 라이스 정리
title_en: Rice's Theorem via the Fixed-Point Theorem
aliases: [라이스 정리의 다른 증명, 라이스 정리의 고정점 증명, Rice's theorem via the recursion theorem]
kind: proposition
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 같은 부분함수를 정하는 수는 함께 들거나 함께 들지 않는 집합 A 에 드는 수와 들지 않는 수가 모두 있으면, 드는 수는 들지 않는 수로, 들지 않는 수는 드는 수로 옮기는 함수에는 표기 고정점이 없다. A 가 결정가능 집합이면 이 함수가 재귀 함수가 되어 클리니의 고정점 정리와 어긋나므로, A 는 결정가능 집합이 아니다. 정지 문제를 옮겨 오지 않는 라이스 정리의 증명이다.
requires: [kleene-normal-form-theorem, kleene-fixed-point-theorem, decidable-set-and-relation, basic-primitive-recursive-functions, partial-recursive-function, notation-for-partial-recursive-functions, domain-of-a-numbered-partial-function]
sources:
  - ref: open-logic-project-text
    loc: "Rice's Theorem 절, content/computability/computability-theory/rice-theorem.tex:23–51, 53–107"
    checked: original
    note: "출처는 라이스 정리를 s-m-n 정리로 정지 집합을 옮겨 증명한다(53–107행). 이 항목은 같은 정리의 다른 증명이고, 가정은 출처가 index set 이라 부르는 조건(30–35행)을 n자리 부분함수로 쓴 것이다. (2)의 n = 1 인 경우가 출처의 정리를 index set 으로 말한 것이다(38–39행). 출처가 이 정리로 답하는 물음의 예에 프로그램이 입력 0 에서 멈추는가가 있고(48–49행), 예시 '입력이 없는 계산이 끝나는가'는 입력이 없는 경우이다."
  - ref: sep-recursive-functions
    loc: "3.4절 The Recursion Theorem, Theorem 3.5; 3.2절 Non-Computable Functions and Undecidable Problems, Theorem 3.4"
    checked: original
    note: "증명에 쓰는 재귀 정리의 진술이다. 출처는 라이스 정리(Theorem 3.4)를 3.2절에 두고, 정지 집합을 옮기는 증명을 준다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\llbracket e \rrbracket_n$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $n$자리 표기 고정점은 [[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 것이며, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. $n \ge 0$이고, $A \subseteq \mathbb{Z}_{\ge 0}$은 다음을 만족한다고 하자.
$$
\begin{gathered}
\llbracket e \rrbracket_n = \llbracket e' \rrbracket_n \text{이면, } e \in A \text{인 것은} \\
\text{정확히 } e' \in A \text{일 때이다.}
\end{gathered}
$$

다음이 성립한다.

1. (표기 고정점이 없는 함수) $a \in A$이고 $b \notin A$이면, $x \in A$일 때 $f(x) = b$이고 $x \notin A$일 때 $f(x) = a$인 $1$자리 함수 $f$에는 $n$자리 표기 고정점이 없다.
2. (라이스 정리) $A$가 결정가능 집합이면 $A = \emptyset$이거나 $A = \mathbb{Z}_{\ge 0}$이다.
:::

:::english
$\llbracket e \rrbracket_n$ is as in "Kleene's normal form theorem", $n$-place fixed points up to notation are as in "Kleene's fixed-point theorem", and decidable sets are as in "recursive relations and decidable sets". Let $n \ge 0$ and suppose that $A \subseteq \mathbb{Z}_{\ge 0}$ satisfies the following: if $\llbracket e \rrbracket_n = \llbracket e' \rrbracket_n$, then $e \in A$ exactly when $e' \in A$.

The following hold.

1. (A function without fixed points) If $a \in A$ and $b \notin A$, then the $1$-place function $f$ with $f(x) = b$ for $x \in A$ and $f(x) = a$ for $x \notin A$ has no $n$-place fixed point up to notation.
2. (Rice's theorem) If $A$ is decidable, then $A = \emptyset$ or $A = \mathbb{Z}_{\ge 0}$.
:::

## 직관

사람들에게 모자를 바꿔 씌우는 규칙을 생각해 봅시다. 빨간 모자를 쓴 사람은 파란 모자로, 파란 모자를 쓴 사람은 빨간 모자로 바꿉니다. 이 규칙을 따르면 모자 색이 그대로인 사람은 없습니다. $A$에 드는 것이 빨간 모자이고 들지 않는 것이 파란 모자입니다. $f$는 수를 언제나 반대쪽 수로 보냅니다. $A$는 부분함수 $\llbracket e \rrbracket_n$만으로 정해지는 색이므로, 색이 달라지면 부분함수도 달라집니다. 그래서 $f$에는 표기 고정점이 없습니다.

그런데 클리니의 고정점 정리는 재귀 함수에는 반드시 표기 고정점이 있다고 합니다. $A$가 결정가능 집합이면 $f$는 재귀 함수이므로 둘이 부딪칩니다. [[rice-theorem|라이스 정리]]의 증명은 정지 집합을 $A$로 옮겨 정지 문제에 기댔습니다. 이 증명에는 정지 집합이 나오지 않습니다. 대각선 논법은 고정점 정리 안에 이미 들어 있습니다.

## 증명

:::idea
$A$의 안과 밖을 맞바꾸는 함수에는 표기 고정점이 있을 수 없다. $A$가 결정가능 집합이면 이 함수는 재귀 함수이다.
:::

:::hint
$x \in A$인지에 따라 $f(x)$가 $A$에 드는지를 따져 본다. $\llbracket x \rrbracket_n = \llbracket f(x) \rrbracket_n$이면 무엇이 어긋나는가?
:::

:::proof
**(1)** 수 $e$에 대하여, $e \in A$이면 $f(e) = b \notin A$이고 $e \notin A$이면 $f(e) = a \in A$이다. 어느 경우에나 $e \in A$인 것과 $f(e) \in A$인 것이 다르다. $\llbracket e \rrbracket_n = \llbracket f(e) \rrbracket_n$이면 $A$의 가정에 의해 둘이 같아야 하므로, $\llbracket e \rrbracket_n \ne \llbracket f(e) \rrbracket_n$이다.

**(2)** $A \ne \emptyset$이고 $A \ne \mathbb{Z}_{\ge 0}$이라 하고 $a \in A$, $b \notin A$를 하나씩 잡아 (1)의 $f$를 둔다. $A$가 결정가능 집합이면 $1$자리 관계 $\{\langle x \rangle : x \in A\}$가 재귀 관계이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7), (4)에 의해 $f$는 재귀 함수이다($a$, $b$를 값으로 갖는 상수함수는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)과 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 재귀 함수이다). 클리니의 고정점 정리의 (2)에 의해 $f$에 $n$자리 표기 고정점이 있고, 이것은 (1)과 어긋난다. 따라서 $A$는 결정가능 집합이 아니다.
:::

## 예시와 반례

:::example[입력이 없는 계산이 끝나는가]
$n = 0$으로 두고 $A = \{e : \llbracket e \rrbracket_0 \text{이 } \varepsilon \text{에서 정의된다}\}$를 봅시다. $A$는 가정을 만족합니다. $\operatorname{code}(0, 0) = 2$는 $\operatorname{Zero}$의 $0$자리 표기이므로([[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)) $2 \in A$이고, $0$은 표기가 아니어서 $\llbracket 0 \rrbracket_0 = \emptyset$이므로 $0 \notin A$입니다. (2)에 의해 $A$는 결정가능 집합이 아닙니다. 이때 (1)의 함수는 $x \in A$이면 $f(x) = 0$, 아니면 $f(x) = 2$입니다. 멈추는 것은 멈추지 않는 것으로, 멈추지 않는 것은 멈추는 것으로 보냅니다.
:::

:::counterexample[짝수의 집합]
$A$에 대한 가정을 빼면 (1)도 (2)도 성립하지 않습니다. $A$가 짝수인 수 전체이면 $A$는 결정가능 집합이고 공집합도 전체도 아닙니다. $a = 0$, $b = 1$로 (1)의 $f$를 만들면 $f(0) = 1$입니다. $0$과 $1$은 표기가 아니므로 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket 0 \rrbracket_1 = \emptyset = \llbracket 1 \rrbracket_1$이고, $0$은 $f$의 표기 고정점입니다. $\llbracket 0 \rrbracket_1 = \llbracket 1 \rrbracket_1$인데 $0 \in A$이고 $1 \notin A$이므로 $A$는 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[(1)은 A 가 결정가능 집합이 아니어도 성립하는가?]
성립합니다. (1)의 증명은 $f$가 재귀 함수라는 것을 쓰지 않습니다. 예를 들어 $A = \{e : \llbracket e \rrbracket_1 = \emptyset\}$, $a = 0$, $b = 24$로 두면 $f$는 표기 고정점이 없는 함수이고, 클리니의 고정점 정리의 (2)에 의해 $f$는 재귀 함수가 아닙니다.
:::

:::check[A = {e : 3 ∈ dmn(e)} 에 (2)를 쓰려면 무엇을 확인해야 하는가?]
$\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것입니다. 그 (1)에 의해 $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$이면 $\operatorname{dmn}(e) = \operatorname{dmn}(e')$이므로 $n = 1$로 가정이 성립합니다. 그리고 $\{3\}$과 $\emptyset$은 계산 가능 열거 집합이므로 같은 항목의 (2)에 의해 $\operatorname{dmn}(e) = \{3\}$인 $e$와 $\operatorname{dmn}(e) = \emptyset$인 $e$가 있어 $A$는 공집합도 전체도 아닙니다. 따라서 $A$는 결정가능 집합이 아닙니다.
:::
