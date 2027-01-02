---
title: 최소항과 최대항
title_en: Minterms and Maxterms
aliases: [최소항, 최대항, minterm, maxterm]
kind: definition
field: logic-foundations
msc: ["06E30"]
level: undergrad
summary: 점 하나마다 그 점에서만 1인 불 함수를 모든 변수나 그 여원을 한 번씩 묶은 식으로 적은 것이 최소항이고, 그 점에서만 0인 것이 최대항이다. 최소항은 불 함수의 불 대수의 원자이다.
requires: [set, function, finite-set, number-of-elements-is-unique, boolean-algebra, laws-of-boolean-algebra, order-of-a-boolean-algebra, atom-of-a-boolean-algebra, boolean-function]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.6절 정의 Minterm과 그 뒤의 글, S136.xml:60–68; 4.3절 Minsets, 정의 Minset과 그 앞의 글, S43.xml:44–60, 정의 Compact Minset Notation, S43.xml:97–100; 4.4절 연습문제 4번과 그 답(정의 Maxset), S44.xml:53–63"
    checked: original
    note: "출처는 yᵢ가 xᵢ이거나 그 여원인 y₁ ∧ … ∧ yₖ 꼴의 식을 최소항이라 하고, δᵢ = 1이면 xᵢ, δᵢ = 0이면 여원인 것을 대문자 M에 첨자 δ₁…δₖ를 붙여 쓴다. 이 항목은 그것을 소문자 m으로 쓰고 대문자 M은 최대항에 쓴다. 출처의 대문자 M은 이 항목의 m이므로 견줄 때 조심해야 한다. 출처는 최소항을 식으로, 이 항목은 그 식이 나타내는 함수로 정한다. 최소항이 2ᵏ개라는 것도 여기 있다. 예시 '3변수의 최소항과 최대항'의 최소항 쪽은 출처의 첨자 110의 보기와 같은 꼴이다. 4.3절은 집합마다 자신이나 여집합을 골라 모두 교집합한 것을 minset이라 하고 minterm이라고도 부른다고 적으며, 첨자가 1이면 집합 자신, 0이면 여집합으로 읽는 기호를 쓴다. 4.4절 연습문제 4번은 그 쌍대인 합집합 꼴을 maxset으로 정하게 한다. 이것이 집합으로 적은 최대항이다. 최대항의 영어 maxterm은 출처에 나오지 않는다."
  - ref: barak-introduction-tcs
    loc: "#circuit-univ-alt-thm의 증명 첫 단계, lec_03a_computing_every_function.md:680–692"
    checked: original
    note: "점 α에서만 1인 함수 δ_α를 (i번째 값이 αᵢ와 같다)들의 논리곱으로 적고, αᵢ가 0이면 부정을, 1이면 변수 자신을 쓴다. (2)의 앞부분에 해당한다."
  - ref: udovenko-denseqmc
    loc: "정의 1, PDF 4쪽"
    checked: original
    note: "이 글은 변수의 일부만 나오는 곱항도 minterm이라 부른다. 이 항목의 최소항은 변수가 모두 나오는 것만이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이 정수라 하자. $n$변수 불 함수 전체의 불 대수 $\mathrm{BF}_n$, 점 $a = (a_1, \dots, a_n) \in \{0, 1\}^n$, 변수 $x_1, \dots, x_n$은 [[boolean-function|불 함수의 불 대수]]의 것이다. 곧 $x_i(a) = a_i$이고 연산은 점마다 계산한다. 유한한 첨자에 대한 $\bigwedge_{i}$와 $\bigvee_{i}$는 [[order-of-a-boolean-algebra|불 대수의 순서]]의 (5)의 (v)의 것이고, 여기서는 $n$개의 함수를 모두 $\wedge$로, 또는 모두 $\vee$로 묶은 것이다.

$1 \le i \le n$이고 $c \in \{0, 1\}$일 때
$$
x_i^{1} = x_i, \qquad x_i^{0} = x_i'
$$
으로 쓴다. 위첨자는 거듭제곱이 아니라 변수를 그대로 쓸지 여원으로 쓸지를 적은 것이다. 점 $a \in \{0, 1\}^n$에 대하여
$$
\begin{aligned}
m_a &= \bigwedge_{i=1}^{n} x_i^{a_i} = x_1^{a_1} \wedge \dots \wedge x_n^{a_n}, \\
M_a &= \bigvee_{i=1}^{n} x_i^{1 - a_i} = x_1^{1 - a_1} \vee \dots \vee x_n^{1 - a_n}
\end{aligned}
$$
이라 하고, $m_a$를 $a$의 **최소항**(minterm), $M_a$를 $a$의 **최대항**(maxterm)이라 한다. 둘 다 $\mathrm{BF}_n$의 원소이다.

다음이 성립한다. 아래에서 $a, b \in \{0, 1\}^n$이다.

1. (위첨자 읽기) $c \in \{0, 1\}$일 때 $x_i^{c}(b) = 1$인 것은 정확히 $b_i = c$일 때이다. 또 $(x_i^{c})' = x_i^{1 - c}$이다.
2. (한 점에서만) $m_a(b) = 1$인 것은 정확히 $b = a$일 때이다. $M_a(b) = 0$인 것은 정확히 $b = a$일 때이다.
3. (서로의 여원) $M_a = m_a'$이고 $m_a = M_a'$이다.
4. (겹치지 않는다) $a \ne b$이면 $m_a \ne m_b$, $m_a \wedge m_b = 0$이고 $M_a \ne M_b$, $M_a \vee M_b = 1$이다. 따라서 $\mathrm{BF}_n$의 최소항은 $2^n$개, 최대항도 $2^n$개이다.
5. (원자) $\mathrm{BF}_n$의 [[atom-of-a-boolean-algebra|원자]]는 정확히 최소항들이다.
:::

:::english
Let $n \ge 1$ be an integer. The Boolean algebra $\mathrm{BF}_n$ of all Boolean functions of $n$ variables, the points $a = (a_1, \dots, a_n) \in \{0, 1\}^n$ and the variables $x_1, \dots, x_n$ are as defined earlier; that is, $x_i(a) = a_i$ and the operations are computed at each point. The symbols $\bigwedge_i$ and $\bigvee_i$ over finitely many indices denote infima and suprema in the order of the Boolean algebra; here they join all of the $n$ functions by $\wedge$, or all of them by $\vee$.

For $1 \le i \le n$ and $c \in \{0, 1\}$ we write
$$
x_i^{1} = x_i, \qquad x_i^{0} = x_i' .
$$
The superscript is not a power; it records whether the variable itself or its complement is used. For a point $a \in \{0, 1\}^n$ put
$$
\begin{aligned}
m_a &= \bigwedge_{i=1}^{n} x_i^{a_i} = x_1^{a_1} \wedge \dots \wedge x_n^{a_n}, \\
M_a &= \bigvee_{i=1}^{n} x_i^{1 - a_i} = x_1^{1 - a_1} \vee \dots \vee x_n^{1 - a_n} .
\end{aligned}
$$
We call $m_a$ the **minterm** of $a$ and $M_a$ the **maxterm** of $a$. Both are elements of $\mathrm{BF}_n$.

The following hold, where $a, b \in \{0, 1\}^n$.

1. (reading the superscript) For $c \in \{0, 1\}$, $x_i^{c}(b) = 1$ precisely when $b_i = c$. Moreover $(x_i^{c})' = x_i^{1 - c}$.
2. (at one point only) $m_a(b) = 1$ precisely when $b = a$. $M_a(b) = 0$ precisely when $b = a$.
3. (complements of each other) $M_a = m_a'$ and $m_a = M_a'$.
4. (no overlap) If $a \ne b$, then $m_a \ne m_b$ and $m_a \wedge m_b = 0$, and $M_a \ne M_b$ and $M_a \vee M_b = 1$. Hence $\mathrm{BF}_n$ has $2^n$ minterms and $2^n$ maxterms.
5. (atoms) The atoms of $\mathrm{BF}_n$ are precisely the minterms.
:::

## 직관

스위치가 세 개이고 상태가 정확히 $101$일 때만 켜지는 전등을 만들어 봅시다. "첫째가 올라가 있고, 둘째가 내려가 있고, 셋째가 올라가 있다"를 그대로 적으면 $x_1 \wedge x_2' \wedge x_3$입니다. 비밀번호 $101$을 맞출 때만 열리는 자물쇠인 셈입니다. 이것이 점 $101$의 최소항 $m_{101}$입니다. 점의 항이 $1$이면 변수를 그대로, $0$이면 여원을 씁니다.

최대항은 거꾸로 점 $101$에서만 꺼지는 전등입니다. 꺼지지 않으려면 세 자리 가운데 적어도 하나가 $101$과 달라야 하므로 $x_1' \vee x_2 \vee x_3'$입니다. 이번에는 점의 항이 $1$인 자리에 여원을 씁니다. 그래서 위첨자가 $a_i$가 아니라 $1 - a_i$입니다.

이름은 순서로 기억할 수 있습니다. 최소항은 값이 $1$인 점이 하나뿐이어서 $0$ 바로 위에 있는 함수, 곧 원자입니다. 최대항은 값이 $0$인 점이 하나뿐이어서 $1$ 바로 아래에 있습니다.

## 증명

:::idea
$x_i^{c}$는 "$i$번째 값이 $c$이다"라는 조건입니다. 모든 $i$에서 이 조건을 $\wedge$로 묶으면 "모든 자리가 $a$와 같다"가 됩니다.
:::

:::hint
(1)은 $c = 1$일 때와 $c = 0$일 때를 따로 봅니다.
:::

:::hint
(3)을 먼저 보이면 최대항에 관한 것은 모두 최소항에 관한 것의 여원입니다.
:::

:::proof
"함수 ($k$)"는 [[boolean-function|불 함수의 불 대수]]의 ($k$)를, "순서 ($k$)"는 [[order-of-a-boolean-algebra|불 대수의 순서]]의 ($k$)를 가리킨다. $n$개를 묶은 식이 $\bigwedge_i$, $\bigvee_i$와 같은 것은 순서 (5)의 (i)과 (ii)에서 한 항씩 더해 얻는다.

**(1)의 증명.** $c = 1$이면 $x_i^{c} = x_i$이고 $x_i(b) = 1$인 것은 정확히 $b_i = 1$일 때이다. $c = 0$이면 $x_i^{c} = x_i'$이고 $x_i'(b) = 1$인 것은 정확히 $b_i = 0$일 때이다(함수 (4)). 또 $(x_i^{1})' = x_i' = x_i^{0}$이고 $(x_i^{0})' = (x_i')' = x_i = x_i^{1}$이다([[laws-of-boolean-algebra|불 대수의 법칙]]의 (5)).

**(2)의 앞부분의 증명.** 함수 (1)의 (ii)에 의해 $m_a(b) = 1$인 것은 정확히 모든 $i$에서 $x_i^{a_i}(b) = 1$일 때이고, (1)에 의해 이것은 모든 $i$에서 $b_i = a_i$라는 것, 곧 $b = a$라는 것이다.

**(3)의 증명.** 순서 (5)의 (iv)에 의해
$$
m_a' = \Bigl(\bigwedge_{i=1}^{n} x_i^{a_i}\Bigr)' = \bigvee_{i=1}^{n} (x_i^{a_i})'
$$
이고, (1)에 의해 오른쪽은 $\bigvee_{i=1}^{n} x_i^{1 - a_i} = M_a$이다. 양변의 여원을 취하면 $M_a' = (m_a')' = m_a$이다([[laws-of-boolean-algebra|불 대수의 법칙]]의 (5)).

**(2)의 뒷부분의 증명.** (3)에 의해 $M_a(b) = m_a(b)'$이므로 $M_a(b) = 0$인 것은 정확히 $m_a(b) = 1$일 때, 곧 $b = a$일 때이다.

**(4)의 증명.** $a \ne b$라 하자. (2)에 의해 $m_a(a) = 1$이고 $m_b(a) = 0$이므로 $m_a \ne m_b$이다. 점 $d$에서 $m_a(d) = m_b(d) = 1$이면 $d = a$이고 $d = b$가 되어 모순이므로 $m_a \wedge m_b$의 값은 모두 $0$이다. $M_a$와 $M_b$는 $m_a$와 $m_b$의 여원이므로 $M_a \ne M_b$이고($M_a = M_b$이면 (3)에 의해 $m_a = m_b$이다), 드 모르간 법칙에 의해 $M_a \vee M_b = (m_a \wedge m_b)' = 0' = 1$이다([[laws-of-boolean-algebra|불 대수의 법칙]]의 (6)과 (5)). 따라서 점 $a$에 $m_a$를 대응시키는 것은 점 전체의 집합에서 최소항 전체의 집합으로의 전단사이고, 점은 $2^n$개이므로(함수 (2)) 최소항은 $2^n$개이다. 최대항도 같은 까닭으로 $2^n$개이다.

**(5)의 증명.** [[atom-of-a-boolean-algebra|불 대수의 원자]]의 (6)의 (ii)에 의해 $\mathrm{BF}_n$의 원자는 정확히 값이 $1$인 점이 하나뿐인 함수들이다. (2)에 의해 최소항은 그런 함수이다. 거꾸로 $f$의 값이 $1$인 점이 $a$ 하나뿐이면 $f^{-1}(\{1\}) = \{a\} = m_a^{-1}(\{1\})$이므로 $f = m_a$이다(함수 (3)의 (i)).
:::

## 예시와 반례

:::example[2변수의 최소항과 최대항 모두]
$n = 2$일 때 점마다 적으면 다음과 같습니다.

| $a$ | $m_a$ | $M_a$ |
|:---:|:---:|:---:|
| $00$ | $x_1' \wedge x_2'$ | $x_1 \vee x_2$ |
| $01$ | $x_1' \wedge x_2$ | $x_1 \vee x_2'$ |
| $10$ | $x_1 \wedge x_2'$ | $x_1' \vee x_2$ |
| $11$ | $x_1 \wedge x_2$ | $x_1' \vee x_2'$ |

한 줄만 확인해 봅시다. $M_{10} = x_1' \vee x_2$의 값은 $00$에서 $1 \vee 0 = 1$, $01$에서 $1 \vee 1 = 1$, $10$에서 $0 \vee 0 = 0$, $11$에서 $0 \vee 1 = 1$입니다. $10$에서만 $0$입니다.
:::

:::example[3변수의 최소항과 최대항]
점 $a = 100$에서 $m_{100} = x_1 \wedge x_2' \wedge x_3'$이고 $M_{100} = x_1' \vee x_2 \vee x_3$입니다. 점 $110$을 넣으면 $m_{100}(1, 1, 0) = 1 \wedge 0 \wedge 1 = 0$이고 $M_{100}(1, 1, 0) = 0 \vee 1 \vee 0 = 1$이어서 서로 여원입니다. $110$은 $100$과 둘째 자리에서 다르고, $0$을 만든 것도 $1$을 만든 것도 둘째 자리입니다.
:::

:::counterexample[변수가 빠진 식]
$\mathrm{BF}_3$에서 $x_1 \wedge x_3'$은 최소항이 아닙니다. 값이 $1$인 점이 $100$과 $110$ 둘이기 때문입니다. 둘째 변수를 말하지 않았으므로 둘째 자리는 $0$이어도 $1$이어도 됩니다. 실제로 $x_1 \wedge x_3' = m_{100} \vee m_{110}$입니다. 또 $x_1 \wedge x_2'$은 $\mathrm{BF}_2$에서는 최소항이지만 $\mathrm{BF}_3$에서는 아닙니다. 최소항인지는 변수가 몇 개인지에 달려 있습니다.
:::

## 확인 질문

:::check[최소항이면서 최대항인 함수가 있을까요?]
$n = 1$이면 있습니다. $m_1 = x_1$이고 $M_0 = x_1^{1 - 0} = x_1$입니다. 마찬가지로 $m_0 = x_1' = M_1$입니다. $n \ge 2$이면 없습니다. 최소항은 값이 $1$인 점이 $1$개이고, 최대항은 값이 $1$인 점이 $2^n - 1 \ge 3$개이기 때문입니다.
:::

:::check[점 $a$에서 모든 항을 뒤집은 점을 $b$라 할 때, $M_a$의 식에서 $\vee$를 모두 $\wedge$로 바꾸면 무엇이 될까요?]
$b$의 최소항 $m_b$입니다. $b_i = 1 - a_i$이므로 $x_1^{1 - a_1} \wedge \dots \wedge x_n^{1 - a_n} = m_b$입니다. 이를테면 $M_{10} = x_1' \vee x_2$에서 $\vee$를 $\wedge$로 바꾼 $x_1' \wedge x_2$는 $m_{01}$입니다.
:::
