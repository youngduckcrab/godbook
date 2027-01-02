---
title: 괄호를 친 식
title_en: Fully Parenthesized Expression
aliases: [완전히 괄호를 친 식, 식의 재귀적 정의, 괄호의 개수, fully parenthesized expression, arithmetic expression, balanced parentheses in expressions]
kind: definition
field: logic-foundations
msc: ["68R15", "03B10"]
level: undergrad
summary: 변수에서 시작해 두 식 s, t 를 (s+t) 나 (s×t) 로 묶어 얻는 기호열을 괄호를 친 식이라 한다. 식에는 여는 괄호와 닫는 괄호가 같은 횟수로 나오고, 식의 앞쪽을 중간까지만 잘라 내면 여는 괄호가 더 많다. 그래서 식의 진앞부분은 식이 아니다.
requires: [structural-induction, closure-under-operations, string-of-symbols]
sources:
  - ref: open-logic-project-text
    loc: "Inductive Definitions 절, Definition Nice terms, content/methods/induction/inductive-definitions.tex:18–30, 41–50, 119–123; Structural Induction 절의 두 Proposition 과 증명, 그 사이의 Exercise, content/methods/induction/structural-induction.tex:44–105; Preliminaries 절(명제 논리)의 두 Proposition, content/propositional-logic/syntax-and-semantics/preliminaries.tex:41–56"
    checked: original
    note: "출처의 nice term 은 글자 네 개와 연산 기호 ∘ 하나, 대괄호로 [s₁ ∘ s₂] 를 만든 것이다. 이 항목은 변수의 집합 V 를 일반으로 두고 연산 기호를 둘로 했으며 소괄호를 쓴다. (2)는 출처의 첫 Proposition(44–62행), (3)은 둘째 Proposition(75–105행)이고, 증명도 출처처럼 구조적 귀납법이며 앞부분이 어디에서 끝나는지로 경우를 나눈다. 출처의 둘째 Proposition 은 빈 기호열도 진앞부분으로 세면 성립하지 않으므로, 이 항목은 (3)에서 빈 기호열이 아닌 것만 말하고 빈 기호열은 (4)에서 길이로 따로 다룬다. 출처의 Exercise(64–66행)는 nice term 이 닫는 괄호로 시작하지 않는다는 것을 묻는다. 이 항목의 (1)이 이것을 포함한다. preliminaries.tex:41–56 은 명제 논리식에서 (2)와 (4)에 해당하는 두 명제를 적고 증명을 문제로 둔다. inductive-definitions.tex:18–30 은 대괄호의 수가 맞으면서 nice term 이 아닌 기호열의 예를 든다. 반례 '괄호의 개수는 맞지만 식이 아닌 기호열'과 같은 발상이다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "10.4절 Binary Trees, Expression Trees, S104.xml:131–157"
    checked: original
    note: "출처는 a*b − c/d + e 를 연산의 우선순위에 따라 ((a*b) − (c/d)) + e 로 읽고, 식을 왼쪽 식과 연산과 오른쪽 식으로 나누어 가며 나무로 그린다. 이 항목의 식은 처음부터 맨 바깥까지 괄호를 모두 친 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호열, 길이 $\operatorname{len}$, $\langle a \rangle$, 빈 기호열 $\varepsilon$, 이어 붙이기 $\frown$, 앞부분과 진앞부분, 나오는 횟수는 [[string-of-symbols|기호열]]의 것이고, 연산의 족과 그 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이다.

$V$를 공집합이 아닌 집합이라 하고 그 원소를 **변수**라 부른다. $V$에 들지 않는 서로 다른 네 기호 $\texttt{(}$, $\texttt{)}$, $+$, $\times$를 잡아
$$
\Sigma = V \cup \{\texttt{(},\ \texttt{)},\ +,\ \times\}
$$
라 하자. $+$와 $\times$를 **연산 기호**라 하고, 둘 가운데 하나를 $\ast$로 쓴다. $s, t \in \Sigma^*$에 대하여 기호열
$$
\langle \texttt{(} \rangle \frown s \frown \langle \ast \rangle \frown t \frown \langle \texttt{)} \rangle
$$
를 $(s \ast t)$로 쓴다. 곧 $(s + t)$와 $(s \times t)$이다. 변수 $v$ 하나로 된 기호열 $\langle v \rangle$은 줄여서 $v$로 쓴다.

**괄호를 친 식.** 길이 $1$인 기호열 $\langle v \rangle$($v \in V$) 전체를 출발점으로 하고, 두 연산
$$
\begin{aligned}
o_+(\langle s, t \rangle) &= (s + t), \\
o_\times(\langle s, t \rangle) &= (s \times t)
\end{aligned}
\qquad (s, t \in \Sigma^*)
$$
에 대해 닫힌 $\Sigma^*$의 가장 작은 부분집합을 $\mathrm{Expr}_V$로 쓰고, 그 원소를 $V$ 위의 **괄호를 친 식**(fully parenthesized expression), 줄여서 **식**이라 한다. 곧 $\mathrm{Expr}_V$는 "변수는 식이고, $s$와 $t$가 식이면 $(s + t)$와 $(s \times t)$도 식이다"로 [[structural-induction|재귀적으로 정의된 집합]]이다.

**괄호의 차.** $w \in \Sigma^*$에 $\texttt{(}$가 나오는 횟수에서 $\texttt{)}$가 나오는 횟수를 뺀 정수를 $h(w)$로 쓰고 $w$의 **괄호의 차**라 한다.

다음이 성립한다.

1. (식의 꼴) 식은 $\langle v \rangle$($v \in V$)이거나, 어떤 연산 기호 $\ast$와 식 $s$, $t$로 $(s \ast t)$이다. 앞의 것은 길이가 $1$이고, 뒤의 것은 길이가 $\operatorname{len}(s) + \operatorname{len}(t) + 3 \ge 5$이며 $\texttt{(}$로 시작하고 $\texttt{)}$로 끝난다.
2. (괄호의 개수) $s$가 식이면 $h(s) = 0$이다. 곧 $s$에는 $\texttt{(}$와 $\texttt{)}$가 같은 횟수로 나온다.
3. (앞부분의 괄호) $w$가 식 $s$의 진앞부분이고 $w \ne \varepsilon$이면 $h(w) \ge 1$이다. 곧 $w$에는 $\texttt{(}$가 $\texttt{)}$보다 많이 나온다.
4. (진앞부분은 식이 아니다) 식의 진앞부분은 식이 아니다.
:::

:::english
Strings, the length $\operatorname{len}$, $\langle a \rangle$, the empty string $\varepsilon$, concatenation $\frown$, prefixes and proper prefixes, and the number of occurrences are as in "string of symbols"; families of operations and their closures are as in (7) of "closure under rules".

Let $V$ be a nonempty set, whose elements are called **variables**. Take four distinct symbols $\texttt{(}$, $\texttt{)}$, $+$, $\times$ not in $V$ and let $\Sigma = V \cup \{\texttt{(}, \texttt{)}, +, \times\}$. We call $+$ and $\times$ **operation symbols**, and write $\ast$ for one of the two. For $s, t \in \Sigma^*$ the string $\langle \texttt{(} \rangle \frown s \frown \langle \ast \rangle \frown t \frown \langle \texttt{)} \rangle$ is written $(s \ast t)$; that is, $(s + t)$ and $(s \times t)$. The string $\langle v \rangle$ consisting of a single variable $v$ is abbreviated $v$.

**Fully parenthesized expressions.** The smallest subset of $\Sigma^*$ that contains all strings $\langle v \rangle$ ($v \in V$) of length $1$ and is closed under the two operations $o_+(\langle s, t \rangle) = (s + t)$ and $o_\times(\langle s, t \rangle) = (s \times t)$ ($s, t \in \Sigma^*$) is written $\mathrm{Expr}_V$, and its elements are called **fully parenthesized expressions** over $V$, or **expressions** for short. That is, $\mathrm{Expr}_V$ is the set recursively defined by "variables are expressions, and if $s$ and $t$ are expressions then so are $(s + t)$ and $(s \times t)$".

**Parenthesis difference.** For $w \in \Sigma^*$, the integer obtained by subtracting the number of occurrences of $\texttt{)}$ in $w$ from that of $\texttt{(}$ is written $h(w)$ and called the **parenthesis difference** of $w$.

The following hold.

1. (Form of an expression) An expression is either $\langle v \rangle$ with $v \in V$, or $(s \ast t)$ for some operation symbol $\ast$ and expressions $s$, $t$. The former has length $1$; the latter has length $\operatorname{len}(s) + \operatorname{len}(t) + 3 \ge 5$, starts with $\texttt{(}$ and ends with $\texttt{)}$.
2. (Number of parentheses) If $s$ is an expression, then $h(s) = 0$. That is, $\texttt{(}$ and $\texttt{)}$ occur equally often in $s$.
3. (Parentheses in a prefix) If $w$ is a proper prefix of an expression $s$ and $w \ne \varepsilon$, then $h(w) \ge 1$. That is, $\texttt{(}$ occurs more often than $\texttt{)}$ in $w$.
4. (Proper prefixes are not expressions) No proper prefix of an expression is an expression.
:::

## 직관

학교에서는 $x \times y + z$라고 쓰고 "곱하기를 먼저 한다"는 약속으로 읽습니다. 여기서는 그런 약속을 쓰지 않고, 연산을 한 번 할 때마다 괄호를 한 쌍씩 칩니다. 그러면 $((x \times y) + z)$와 $(x \times (y + z))$처럼 계산의 순서가 글자에 그대로 드러납니다. 맨 바깥 괄호도 빼지 않습니다.

이런 기호열 전체를 한 번에 나열할 수는 없지만, 만드는 방법은 세 마디로 말할 수 있습니다. 변수는 식이고, 두 식을 $+$로 묶으면 식이고, 두 식을 $\times$로 묶으면 식입니다. 예를 들어 $x$, $y$, $z$가 식이므로 $(y + z)$가 식이고, 그래서 $(x \times (y + z))$도 식입니다. 반면 $x + y$, $(x)$, $(x + y + z)$는 이 정의의 뜻으로는 식이 아닙니다.

괄호의 차 $h$는 기호열을 왼쪽부터 읽으면서 여는 괄호를 만나면 한 층 올라가고 닫는 괄호를 만나면 한 층 내려올 때 지금 몇 층에 있는지를 나타냅니다. (2)와 (3)은 식을 읽는 동안에는 적어도 $1$층에 머물다가 마지막 글자에서 비로소 $0$층으로 내려온다는 것입니다. 변수 하나로 된 식은 첫 글자가 곧 마지막 글자입니다. 그래서 식은 어디에서 끝나는지를 스스로 알려 줍니다. 읽다가 처음으로 $0$층이 되는 자리가 식의 끝이고, 그 앞에서 자르면 식이 아닙니다((4)).

연결사를 맨 앞에 쓰는 [[propositional-formula|명제 논리식]]은 괄호 없이도 같은 성질을 갖습니다([[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]]). 여기서는 연산 기호를 가운데에 쓰므로 괄호가 그 일을 합니다.

## 성질의 증명

:::proof
기호열의 번호는 [[string-of-symbols|기호열]]의 것이다. 나오는 횟수는 기호열의 (8)에 의해 이어 붙이면 더해지는 무게이므로, 그 차인 $h$도 모든 $w, w' \in \Sigma^*$에서
$$
h(w \frown w') = h(w) + h(w')
$$
이다. 이것을 가법성이라 부르자. 또 $h(\varepsilon) = 0$, $h(\langle \texttt{(} \rangle) = 1$, $h(\langle \texttt{)} \rangle) = -1$이고, 네 기호가 서로 다르고 $V$에 들지 않으므로 $v \in V$에서 $h(\langle v \rangle) = 0$, 연산 기호 $\ast$에서 $h(\langle \ast \rangle) = 0$이다.

**(1)** [[closure-under-operations|닫힘]]의 (5)와 (7)에 의해 $\mathrm{Expr}_V$의 원소는 출발점의 원소 $\langle v \rangle$이거나, 식 $s$, $t$로 $o_+(\langle s, t \rangle) = (s + t)$ 또는 $o_\times(\langle s, t \rangle) = (s \times t)$이다. 기호열의 (3)의 (i)에 의해 $(s \ast t)$의 길이는 $1 + \operatorname{len}(s) + 1 + \operatorname{len}(t) + 1$이다. 따라서 길이가 $1$이거나 $3$ 이상이므로 식의 길이는 늘 $1$ 이상이고, 그래서 $(s \ast t)$의 길이는 $1 + 1 + 3 = 5$ 이상이다. 첫 기호와 끝 기호는 $(s \ast t)$의 정의에서 나온다.

**(2), (3)** 식 $s$에 대하여 $P(s)$를 "$h(s) = 0$이고, $s$의 진앞부분 $w \ne \varepsilon$에서 $h(w) \ge 1$이다"로 두고 [[structural-induction|구조적 귀납법]]을 쓴다.

*기저 단계.* $s = \langle v \rangle$이면 $h(s) = 0$이다. $s$의 진앞부분은 길이가 $1$보다 작으므로(기호열의 (5)의 (i)) $\varepsilon$뿐이고, 둘째 조건은 확인할 것이 없다.

*재귀 단계.* $s$, $t$가 식이고 $P(s)$, $P(t)$라 하자. $\ast$는 연산 기호이고 $u = (s \ast t)$이다. 두 연산을 함께 다룬다. 먼저 가법성과 귀납 가정에 의해
$$
h(u) = 1 + h(s) + 0 + h(t) - 1 = 0
$$
이다. 또 귀납 가정에서 다음을 얻는다.

- (가) $p$가 $s$의 앞부분이거나 $t$의 앞부분이면 $h(p) \ge 0$이다. $p = \varepsilon$이면 $0$이고, $p$가 전체이면 $0$이며, 그 밖이면 진앞부분이므로 $1$ 이상이다.

이제 $w$가 $u$의 진앞부분이고 $w \ne \varepsilon$이라 하자. $u$를 다섯 조각 $\langle \texttt{(} \rangle$, $s$, $\langle \ast \rangle$, $t$, $\langle \texttt{)} \rangle$을 이어 붙인 것으로 보고, 기호열의 (5)의 (iv)를 앞의 조각부터 차례로 쓰면 $w$는 다음 가운데 하나이다. 첫 조각 안에서 끝나는 $w$는 빈 기호열이 아니므로 $\langle \texttt{(} \rangle$이고, 이것은 (i)에서 $p = \varepsilon$인 경우이다.

- (i) $w = \langle \texttt{(} \rangle \frown p$이고 $p$는 $s$의 앞부분이다. (가)에 의해 $h(w) = 1 + h(p) \ge 1$이다.
- (ii) $w = \langle \texttt{(} \rangle \frown s \frown p$이고 $p$는 $\langle \ast \rangle$의 앞부분이다. $p$는 $\varepsilon$이거나 $\langle \ast \rangle$이므로 $h(p) = 0$이고, $h(w) = 1 + 0 + 0 = 1$이다.
- (iii) $w = \langle \texttt{(} \rangle \frown s \frown \langle \ast \rangle \frown p$이고 $p$는 $t$의 앞부분이다. (가)에 의해 $h(w) = 1 + 0 + 0 + h(p) \ge 1$이다.
- (iv) $w = \langle \texttt{(} \rangle \frown s \frown \langle \ast \rangle \frown t \frown p$이고 $p$는 $\langle \texttt{)} \rangle$의 앞부분이다. $p = \langle \texttt{)} \rangle$이면 $w = u$가 되어 $w$가 진앞부분이라는 것에 어긋나므로 $p = \varepsilon$이고, $h(w) = 1 + 0 + 0 + 0 = 1$이다.

어느 경우에나 $h(w) \ge 1$이므로 $P(u)$이다. 구조적 귀납법에 의해 모든 식 $s$에서 $P(s)$이고, 이것이 (2)와 (3)이다.

**(4)** $w$가 식 $s$의 진앞부분이라 하자. $w = \varepsilon$이면 길이가 $0$이므로 (1)에 의해 식이 아니다. $w \ne \varepsilon$이면 (3)에 의해 $h(w) \ge 1$이므로 (2)에 의해 식이 아니다.
:::

## 예시와 반례

:::example[괄호의 차를 따라 식 읽기]
$V = \{x, y, z\}$에서 식 $s = ((x \times y) + (x \times (y + z)))$를 만드는 순서는 다음과 같습니다. $x$, $y$, $z$, $(x \times y)$, $(y + z)$, $(x \times (y + z))$, 그리고 $s$입니다. 길이는 $17$입니다.

왼쪽부터 기호를 하나씩 더 읽을 때 앞부분의 괄호의 차는 다음과 같습니다.

| 자리 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| 기호 | $\texttt{(}$ | $\texttt{(}$ | $x$ | $\times$ | $y$ | $\texttt{)}$ | $+$ | $\texttt{(}$ | $x$ |
| $h$ | 1 | 2 | 2 | 2 | 2 | 1 | 1 | 2 | 2 |

| 자리 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 |
|---|---|---|---|---|---|---|---|---|
| 기호 | $\times$ | $\texttt{(}$ | $y$ | $+$ | $z$ | $\texttt{)}$ | $\texttt{)}$ | $\texttt{)}$ |
| $h$ | 2 | 3 | 3 | 3 | 3 | 2 | 1 | 0 |

$16$번째 자리까지는 모두 $1$ 이상이고 마지막 자리에서 $0$이 됩니다. (3)과 (2)가 말하는 그대로입니다.
:::

:::counterexample[괄호의 개수는 맞지만 식이 아닌 기호열]
(2)와 (3)의 결론을 만족한다고 모두 식인 것은 아닙니다. 연산 기호를 빠뜨린 길이 $4$인 기호열 $w = \langle \texttt{(}, x, y, \texttt{)} \rangle$에서 앞부분의 괄호의 차는 차례로 $1, 1, 1, 0$입니다. 그래서 $h(w) = 0$이고 빈 기호열이 아닌 진앞부분에서는 모두 $1$입니다. 그러나 (1)에 의해 식의 길이는 $1$이거나 $5$ 이상이므로 $w$는 식이 아닙니다. (2)와 (3)은 식이 되기 위한 필요조건입니다.
:::

## 확인 질문

:::check[$(x + y) \times z$는 이 항목의 뜻으로 식일까요?]
아닙니다. 기호열은 $\texttt{(}$, $x$, $+$, $y$, $\texttt{)}$, $\times$, $z$이고, 앞의 다섯 기호 $(x + y)$는 빈 기호열이 아닌 진앞부분인데 괄호의 차가 $0$입니다. 식이라면 (3)에 의해 $1$ 이상이어야 합니다. 끝 기호가 $\texttt{)}$가 아니라는 것, 곧 (1)로도 알 수 있습니다. 식으로 만들려면 $((x + y) \times z)$로 씁니다.
:::

:::check[길이가 3인 식이나 6인 식이 있을까요?]
없습니다. (1)에 의해 식의 길이는 $1$이거나, 두 식의 길이의 합에 $3$을 더한 것입니다. 식의 길이를 $4$로 나눈 나머지가 늘 $1$이라는 것을 구조적 귀납법으로 보일 수 있습니다. 변수의 길이는 $1$이고, $s$와 $t$의 길이가 $4a + 1$, $4b + 1$이면 $(s \ast t)$의 길이는 $4a + 1 + 4b + 1 + 3 = 4(a + b + 1) + 1$입니다. $3 = 4 \cdot 0 + 3$과 $6 = 4 \cdot 1 + 2$는 그런 꼴이 아닙니다.
:::
