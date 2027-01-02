---
title: 불 대수의 쌍대 원리
title_en: Duality in Boolean Algebras
aliases: [불 대수의 쌍대성, 뒤집은 불 대수, 쌍대인 식, principle of duality for Boolean algebras, dual Boolean algebra]
kind: theorem
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 불 대수에서 두 연산을 맞바꾸고 0과 1을 맞바꾸어도 불 대수이다. 그래서 모든 불 대수에서 성립하는 법칙의 두 연산과 0, 1을 맞바꾼 것도 모든 불 대수에서 성립한다.
requires: [set, strong-induction, boolean-algebra, boolean-algebra-examples]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.3절 Principle of Duality for Boolean Algebras, S133.xml:177–182; 13.3절 연습문제 6번, S133.xml:276–287"
    checked: original
    note: "출처는 불 대수에 대한 참인 진술에서 두 연산과 0, 1과 순서의 방향을 바꾼 것도 참이라고 적고 증명은 적지 않는다. 불 대수 하나를 정해 놓고 그 불 대수에 대한 진술이라고 적는데, 이 항목의 (3)은 모든 불 대수에서 성립하는 법칙으로 적고 조건이 붙은 법칙까지 다룬다. 연습문제 6번은 식을 주고 쌍대를 적게 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
불 대수와 (B1)–(B5)는 [[boolean-algebra|불 대수]]의 것이다.

**뒤집은 불 대수.** $B = (B, \vee, \wedge, {}', 0, 1)$이 불 대수일 때, 같은 집합에서 두 연산을 맞바꾸고 $0$과 $1$을 맞바꾼 $(B, \wedge, \vee, {}', 1, 0)$을 $B$를 **뒤집은 불 대수**(dual)라 하고 $B^{\mathrm{op}}$로 쓴다. 곧 $B^{\mathrm{op}}$의 $\vee$는 $B$의 $\wedge$이고, $B^{\mathrm{op}}$의 $\wedge$는 $B$의 $\vee$이며, $B^{\mathrm{op}}$의 $0$은 $B$의 $1$이고 $B^{\mathrm{op}}$의 $1$은 $B$의 $0$이다.

**식과 그 쌍대.** $n \ge 0$이 정수이고 $x_1, \dots, x_n$이 문자라 하자. 이 항목에서 **식**이란 문자와 기호 $0$, $1$에서 시작하여, 이미 만든 식 $s$, $t$로 $(s \vee t)$, $(s \wedge t)$, $s'$을 만드는 일을 유한 번 되풀이하여 얻는 것이다. 괄호가 만든 차례를 적는다. $B$가 불 대수이고 $a_1, \dots, a_n \in B$일 때, 식 $s$의 $x_i$에 $a_i$를 넣고 $B$의 연산과 $B$의 $0$, $1$로 계산한 값을 $s_B(a_1, \dots, a_n)$으로 쓴다. 식 $s$에 나오는 모든 $\vee$를 $\wedge$로, $\wedge$를 $\vee$로, $0$을 $1$로, $1$을 $0$으로 한꺼번에 바꾼 식을 $s$의 **쌍대**(dual)라 하고 $s^{\mathrm{op}}$로 쓴다.

다음이 성립한다.

1. $B$가 불 대수이면 $B^{\mathrm{op}}$도 불 대수이고, $(B^{\mathrm{op}})^{\mathrm{op}} = B$이다.
2. $B$가 불 대수이고 $a_1, \dots, a_n \in B$이며 $s$가 식이면 $s_{B^{\mathrm{op}}}(a_1, \dots, a_n) = (s^{\mathrm{op}})_B(a_1, \dots, a_n)$이다.
3. (쌍대 원리) $k \ge 0$이 정수이고 $s_1, t_1, \dots, s_k, t_k, s, t$가 식이라 하자. 모든 불 대수와 그 원소 $a_1, \dots, a_n$에 대하여 "$k$개의 등식 $s_j = t_j$가 모두 성립하면 $s = t$가 성립한다"가 참이면, 모든 불 대수와 그 원소 $a_1, \dots, a_n$에 대하여 "$k$개의 등식 $s_j^{\mathrm{op}} = t_j^{\mathrm{op}}$가 모두 성립하면 $s^{\mathrm{op}} = t^{\mathrm{op}}$가 성립한다"도 참이다. 특히($k = 0$) 모든 불 대수의 모든 원소에서 $s = t$이면 모든 불 대수의 모든 원소에서 $s^{\mathrm{op}} = t^{\mathrm{op}}$이다.
:::

:::english
**The dual algebra.** For a Boolean algebra $B = (B, \vee, \wedge, {}', 0, 1)$, the structure $(B, \wedge, \vee, {}', 1, 0)$ obtained on the same set by interchanging the two operations and interchanging $0$ and $1$ is called the **dual** of $B$ and is written $B^{\mathrm{op}}$. Thus the $\vee$ of $B^{\mathrm{op}}$ is the $\wedge$ of $B$, the $\wedge$ of $B^{\mathrm{op}}$ is the $\vee$ of $B$, the $0$ of $B^{\mathrm{op}}$ is the $1$ of $B$, and the $1$ of $B^{\mathrm{op}}$ is the $0$ of $B$.

**Expressions and their duals.** Let $n \ge 0$ be an integer and let $x_1, \dots, x_n$ be letters. In this entry an **expression** is anything obtained from the letters and the symbols $0$, $1$ by finitely many steps, each forming $(s \vee t)$, $(s \wedge t)$ or $s'$ from expressions $s$, $t$ already formed. The parentheses record the order of formation. If $B$ is a Boolean algebra and $a_1, \dots, a_n \in B$, then $s_B(a_1, \dots, a_n)$ denotes the value computed by putting $a_i$ for $x_i$ in $s$ and using the operations and the $0$, $1$ of $B$. The expression obtained from $s$ by simultaneously changing every $\vee$ to $\wedge$, $\wedge$ to $\vee$, $0$ to $1$ and $1$ to $0$ is called the **dual** of $s$ and is written $s^{\mathrm{op}}$.

The following hold.

1. If $B$ is a Boolean algebra, then so is $B^{\mathrm{op}}$, and $(B^{\mathrm{op}})^{\mathrm{op}} = B$.
2. If $B$ is a Boolean algebra, $a_1, \dots, a_n \in B$ and $s$ is an expression, then $s_{B^{\mathrm{op}}}(a_1, \dots, a_n) = (s^{\mathrm{op}})_B(a_1, \dots, a_n)$.
3. (principle of duality) Let $k \ge 0$ be an integer and let $s_1, t_1, \dots, s_k, t_k, s, t$ be expressions. Suppose that for every Boolean algebra and all elements $a_1, \dots, a_n$ of it, "if the $k$ equalities $s_j = t_j$ all hold, then $s = t$ holds" is true. Then for every Boolean algebra and all elements $a_1, \dots, a_n$ of it, "if the $k$ equalities $s_j^{\mathrm{op}} = t_j^{\mathrm{op}}$ all hold, then $s^{\mathrm{op}} = t^{\mathrm{op}}$ holds" is also true. In particular ($k = 0$), if $s = t$ for all elements of all Boolean algebras, then $s^{\mathrm{op}} = t^{\mathrm{op}}$ for all elements of all Boolean algebras.
:::

## 직관

불 대수의 공리는 두 줄짜리 표와 같습니다. 왼쪽 줄의 $a \vee 0 = a$에서 $\vee$를 $\wedge$로, $0$을 $1$로 바꾸면 오른쪽 줄의 $a \wedge 1 = a$가 됩니다. 다섯 쌍이 모두 그렇습니다. 그래서 공리에서 이끌어 낸 계산을 거울에 비추듯 통째로 바꾸어 적으면, 그것도 공리에서 이끌어 낸 계산입니다.

덕분에 법칙을 쌍으로 얻습니다. $a \vee (a \wedge b) = a$를 한 번 증명하면 $a \wedge (a \vee b) = a$는 공짜입니다.

여기서 조심할 것이 하나 있습니다. 쌍대 원리는 **모든** 불 대수의 **모든** 원소에서 성립하는 법칙에 대한 말입니다. 특정한 원소에 대한 사실은 바꾸면 거짓이 될 수 있습니다. 바꾼 식은 같은 원소들이 아니라 뒤집은 불 대수에서의 계산에 해당하기 때문입니다.

## 증명

:::idea
두 연산과 $0$, $1$을 맞바꾸면 공리의 쌍이 서로 자리를 바꿀 뿐입니다. 그래서 $B^{\mathrm{op}}$도 불 대수이고, 모든 불 대수에서 성립하는 법칙은 $B^{\mathrm{op}}$에서도 성립합니다. 그것을 $B$의 말로 다시 읽으면 쌍대인 법칙입니다.
:::

:::hint
$B^{\mathrm{op}}$에서 (B3)의 첫째 등식을 $B$의 연산으로 적어 보세요. $B$의 (B3)의 둘째 등식이 됩니다.
:::

:::proof
**(1)의 증명.** $B^{\mathrm{op}}$의 (B1)–(B5)를 $B$의 연산으로 적는다. 각 번호의 첫째 등식에서 $\vee$, $\wedge$, $0$, $1$을 각각 $\wedge$, $\vee$, $1$, $0$으로 바꾸면 다음과 같다.

- (B1) $a \wedge b = b \wedge a$
- (B2) $(a \wedge b) \wedge c = a \wedge (b \wedge c)$
- (B3) $a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)$
- (B4) $a \wedge 1 = a$
- (B5) $a \wedge a' = 0$

이것은 $B$의 같은 번호의 둘째 등식이다. 각 번호의 둘째 등식을 바꾸면 차례로 $a \vee b = b \vee a$, $(a \vee b) \vee c = a \vee (b \vee c)$, $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$, $a \vee 0 = a$, $a \vee a' = 1$이고, 이것은 $B$의 같은 번호의 첫째 등식이다. $B$가 불 대수이므로 모두 성립하고, 따라서 $B^{\mathrm{op}}$는 불 대수이다. 두 번 맞바꾸면 처음으로 돌아오므로 $(B^{\mathrm{op}})^{\mathrm{op}} = B$이다.

**(2)의 증명.** $a_1, \dots, a_n$을 정해 두고 $s_B(a_1, \dots, a_n)$을 $s_B$로 줄여 쓴다. 식 $s$를 만드는 데 연산을 쓴 횟수 $m \ge 0$에 대한 [[strong-induction|강한 귀납법]]으로 보인다.

$m = 0$이면 $s$는 문자이거나 $0$이거나 $1$이다. $s = x_i$이면 $s^{\mathrm{op}} = x_i$이고 양쪽이 모두 $a_i$이다. $s = 0$이면 왼쪽은 $B^{\mathrm{op}}$의 $0$, 곧 $B$의 $1$이고, $s^{\mathrm{op}} = 1$이므로 오른쪽도 $B$의 $1$이다. $s = 1$이면 왼쪽은 $B^{\mathrm{op}}$의 $1$, 곧 $B$의 $0$이고, $s^{\mathrm{op}} = 0$이므로 오른쪽도 $B$의 $0$이다.

$m \ge 1$이고 연산을 $m$번보다 적게 쓴 식에 대해서는 성립한다고 하자. 마지막에 쓴 연산에 따라 나눈다. 아래의 $u$, $v$는 연산을 $m$번보다 적게 쓴 식이다. 등식마다 오른쪽의 연산은 $B$의 것이다.

- $s = (u \vee v)$이면 $s^{\mathrm{op}} = (u^{\mathrm{op}} \wedge v^{\mathrm{op}})$이고, $s_{B^{\mathrm{op}}} = u_{B^{\mathrm{op}}} \wedge v_{B^{\mathrm{op}}} = (u^{\mathrm{op}})_B \wedge (v^{\mathrm{op}})_B = (s^{\mathrm{op}})_B$이다.
- $s = (u \wedge v)$이면 $s^{\mathrm{op}} = (u^{\mathrm{op}} \vee v^{\mathrm{op}})$이고, $s_{B^{\mathrm{op}}} = u_{B^{\mathrm{op}}} \vee v_{B^{\mathrm{op}}} = (u^{\mathrm{op}})_B \vee (v^{\mathrm{op}})_B = (s^{\mathrm{op}})_B$이다.
- $s = u'$이면 $s^{\mathrm{op}} = (u^{\mathrm{op}})'$이고, 두 불 대수의 여원은 같은 함수이므로 $s_{B^{\mathrm{op}}} = (u_{B^{\mathrm{op}}})' = ((u^{\mathrm{op}})_B)' = (s^{\mathrm{op}})_B$이다.

세 경우의 가운데 등식에서 귀납 가정을 썼다.

**(3)의 증명.** $B$가 불 대수이고 $a_1, \dots, a_n \in B$이며 $B$에서 $(s_j^{\mathrm{op}})_B = (t_j^{\mathrm{op}})_B$가 $k$개의 $j$에서 모두 성립한다고 하자. (2)에 의해 $(s_j)_{B^{\mathrm{op}}} = (t_j)_{B^{\mathrm{op}}}$가 모두 성립한다. (1)에 의해 $B^{\mathrm{op}}$는 불 대수이므로 가정을 $B^{\mathrm{op}}$와 그 원소 $a_1, \dots, a_n$에 쓸 수 있고, $s_{B^{\mathrm{op}}} = t_{B^{\mathrm{op}}}$를 얻는다. 다시 (2)에 의해 $(s^{\mathrm{op}})_B = (t^{\mathrm{op}})_B$이다.
:::

## 예시와 반례

:::example[쌍대를 적고 값을 견주기]
식 $s = ((x_1 \vee x_2)' \wedge 1)$의 쌍대는 $s^{\mathrm{op}} = ((x_1 \wedge x_2)' \vee 0)$입니다. 불 대수 $\{0, 1\}$을 $B$라 하고 $a_1 = 1$, $a_2 = 0$을 넣어 (2)를 확인합니다.

- $B^{\mathrm{op}}$에서 $s$의 값: $B^{\mathrm{op}}$의 $\vee$는 $B$의 $\wedge$이므로 $x_1 \vee x_2$의 값은 $1 \wedge 0 = 0$이고, 그 여원은 $1$입니다. $B^{\mathrm{op}}$의 $\wedge$는 $B$의 $\vee$이고 $B^{\mathrm{op}}$의 $1$은 $B$의 $0$이므로 마지막 값은 $1 \vee 0 = 1$입니다.
- $B$에서 $s^{\mathrm{op}}$의 값: $(1 \wedge 0)' \vee 0 = 1 \vee 0 = 1$입니다.

두 값이 같습니다. 한편 $B$에서 $s$의 값은 $(1 \vee 0)' \wedge 1 = 0$이어서 $s^{\mathrm{op}}$의 값과 다릅니다. 쌍대인 식은 원래 식과 값이 다를 수 있습니다.
:::

:::counterexample[특정한 원소의 등식은 옮겨지지 않을 수 있다]
불 대수 $\{0, 1\}$에서 $a = 1$, $b = 0$이면 $a \vee b = a$가 성립합니다. 쌍대로 바꾼 $a \wedge b = a$는 $1 \wedge 0 = 0 \ne 1$이므로 성립하지 않습니다. $x_1 \vee x_2 = x_1$이 모든 원소에서 성립하는 법칙이 아니므로(예컨대 $0 \vee 1 = 1 \ne 0$) 쌍대 원리를 쓸 수 없습니다.
:::

## 확인 질문

:::check[조건문 "x₁ ∨ x₂ = 0 이면 x₁ = 0 이다" 가 모든 불 대수에서 참이라고 하자. 쌍대 원리가 주는 것은 무엇인가?]
$k = 1$인 경우입니다. 조건과 결론을 모두 바꾸어 "$x_1 \wedge x_2 = 1$이면 $x_1 = 1$이다"가 모든 불 대수에서 참이라는 것을 얻습니다.
:::

:::check[멱집합의 불 대수를 뒤집으면 0, 1, ∨, ∧ 는 각각 무엇이 되는가?]
[[boolean-algebra-examples|멱집합의 불 대수]] $\mathscr{P}(X)$에서 $0 = \emptyset$, $1 = X$, $\vee = \cup$, $\wedge = \cap$였으므로 뒤집은 불 대수에서는 $0 = X$, $1 = \emptyset$, $\vee = \cap$, $\wedge = \cup$입니다. 여원은 그대로 $X - S$입니다.
:::
