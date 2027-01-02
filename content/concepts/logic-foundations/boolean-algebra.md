---
title: 불 대수
title_en: Boolean Algebra
aliases: [불 대수, 부울 대수, 불 대수의 공리, 여원, Boolean algebra, complement]
kind: definition
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 또는, 그리고, 아니다를 닮은 두 이항연산과 여원, 그리고 두 원소 0과 1이 교환·결합·분배·항등·여원의 법칙 다섯 쌍을 만족하는 집합을 불 대수라 한다. 가장 작은 본보기는 0과 1만으로 된 것이다.
requires: [set, function, binary-operation, logical-connectives]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.3절 Boolean Algebras, 정의 Boolean Algebra, S133.xml:101–106, 표 Basic Boolean Algebra Laws, S133.xml:116–175; 13.4절 연습문제 5번, S134.xml:174–229, 6번, S134.xml:230–236; 13.5절의 첫머리, S135.xml:13–37; 13.7절, S137.xml:16–37"
    checked: original
    note: "출처는 최소 원소와 최대 원소가 있고 모든 원소에 여원이 있는 분배격자를 불 대수라 정의하고, 법칙들을 쌍으로 표에 모은다. 이 항목은 그 표의 교환, 결합, 분배, 항등, 여원의 법칙을 공리로 삼아 연산에서 출발한다. 출처는 여원을 글자 위의 줄로 쓴다. 연습문제 13.4절 5번(S134.xml:174)은 원소가 3개인 불 대수가 없음을 연산표로 보인다. 반례 '가운데 값이 있으면 여원이 없을 수 있다'의 대상은 그 풀이의 표와 같은 꼴이다. 연습문제 13.4절 6번은 원소 0, 1의 연산표를 적게 하고, 13.5절(S135.xml)의 첫머리는 그 표가 또는, 그리고, 아니다의 표임을 적는다((1)의 표). 13.7절은 스위치의 켜짐과 꺼짐을 1과 0으로 적고, 잇따라 놓은 두 스위치를 곱으로, 나란히 놓은 두 스위치를 합으로 적는다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Order/BooleanAlgebra/Defs.lean:90–109 (class BooleanAlgebra)"
    checked: original
    note: "최소 원소와 최대 원소가 있는 분배격자에 여원을 더한 것으로 정의한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이항연산은 [[binary-operation|이항연산]]의 것이다. $B$가 집합이고, $\vee$와 $\wedge$가 $B$ 위의 이항연산, ${}'$가 $B$에서 $B$로의 [[function|함수]]($a$에서의 값을 $a'$으로 쓴다), $0$과 $1$이 $B$의 원소라 하자. $(B, \vee, \wedge, {}', 0, 1)$이 **불 대수**(Boolean algebra)인 것은 정확히 모든 $a, b, c \in B$에 대하여 다음 다섯 쌍의 등식이 성립할 때이다.

- (B1) (교환법칙) $a \vee b = b \vee a$이고 $a \wedge b = b \wedge a$이다.
- (B2) (결합법칙) $(a \vee b) \vee c = a \vee (b \vee c)$이고 $(a \wedge b) \wedge c = a \wedge (b \wedge c)$이다.
- (B3) (분배법칙) $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$이고 $a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)$이다.
- (B4) (항등원) $a \vee 0 = a$이고 $a \wedge 1 = a$이다.
- (B5) (여원) $a \vee a' = 1$이고 $a \wedge a' = 0$이다.

$a'$을 $a$의 **여원**(complement)이라 한다. 연산이 문맥에서 분명하면 불 대수 $B$라고만 쓴다. $0$과 $1$은 $B$에서 정해 둔 두 원소의 이름이고 수일 필요가 없으며, $0 = 1$인 것도 허락한다. 결합법칙에 의해 $a \vee b \vee c$, $a \wedge b \wedge c$처럼 괄호를 줄여 쓴다. $\vee$와 $\wedge$가 섞인 식에서는 괄호를 줄이지 않는다.

다음이 성립한다.

1. (원소가 둘인 불 대수) 수 $0$, $1$의 집합 $\{0, 1\}$은 다음 표의 연산으로 불 대수이다.

   | $a$ | $b$ | $a \vee b$ | $a \wedge b$ | $a'$ |
   |---|---|---|---|---|
   | $0$ | $0$ | $0$ | $0$ | $1$ |
   | $0$ | $1$ | $1$ | $0$ | $1$ |
   | $1$ | $0$ | $1$ | $0$ | $0$ |
   | $1$ | $1$ | $1$ | $1$ | $0$ |

   앞으로 불 대수 $\{0, 1\}$은 이것을 말한다. $0$을 거짓, $1$을 참으로 읽으면 이 표는 [[logical-connectives|논리 연결사]] "또는", "그리고", "아니다"의 진리표이다.
2. (원소가 하나인 불 대수) 원소가 하나뿐인 집합 $\{e\}$는 $e \vee e = e \wedge e = e' = e$와 $0 = 1 = e$로 불 대수이다.
:::

:::english
Let $B$ be a set, let $\vee$ and $\wedge$ be binary operations on $B$, let ${}'$ be a function from $B$ to $B$ (its value at $a$ is written $a'$), and let $0$ and $1$ be elements of $B$. Then $(B, \vee, \wedge, {}', 0, 1)$ is a **Boolean algebra** precisely when the following five pairs of identities hold for all $a, b, c \in B$.

- (B1) (commutative laws) $a \vee b = b \vee a$ and $a \wedge b = b \wedge a$.
- (B2) (associative laws) $(a \vee b) \vee c = a \vee (b \vee c)$ and $(a \wedge b) \wedge c = a \wedge (b \wedge c)$.
- (B3) (distributive laws) $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$ and $a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)$.
- (B4) (identity laws) $a \vee 0 = a$ and $a \wedge 1 = a$.
- (B5) (complement laws) $a \vee a' = 1$ and $a \wedge a' = 0$.

The element $a'$ is called the **complement** of $a$. When the operations are clear from context we simply speak of the Boolean algebra $B$. Here $0$ and $1$ are names of two designated elements of $B$; they need not be numbers, and $0 = 1$ is allowed. By associativity we drop parentheses in expressions such as $a \vee b \vee c$ and $a \wedge b \wedge c$. We never drop them in expressions mixing $\vee$ and $\wedge$.

The following hold.

1. (the two-element Boolean algebra) The set $\{0, 1\}$ of the numbers $0$ and $1$ is a Boolean algebra under the operations in the table below.

   | $a$ | $b$ | $a \vee b$ | $a \wedge b$ | $a'$ |
   |---|---|---|---|---|
   | $0$ | $0$ | $0$ | $0$ | $1$ |
   | $0$ | $1$ | $1$ | $0$ | $1$ |
   | $1$ | $0$ | $1$ | $0$ | $0$ |
   | $1$ | $1$ | $1$ | $1$ | $0$ |

   From now on the Boolean algebra $\{0, 1\}$ means this one. Reading $0$ as false and $1$ as true, the table is the truth table of the connectives "or", "and" and "not".
2. (the one-element Boolean algebra) A set $\{e\}$ with exactly one element is a Boolean algebra with $e \vee e = e \wedge e = e' = e$ and $0 = 1 = e$.
:::

## 직관

스위치 두 개를 생각합니다. 켜짐을 $1$, 꺼짐을 $0$으로 적습니다. 나란히 이으면(병렬) 하나만 켜져도 전기가 흐르고, 한 줄로 이으면(직렬) 둘 다 켜져야 흐릅니다. 앞의 것이 $a \vee b$, 뒤의 것이 $a \wedge b$이고, $a'$은 $a$가 켜지면 꺼지고 $a$가 꺼지면 켜지는 스위치입니다. (1)의 표가 바로 이것입니다.

공리 다섯 쌍은 새로 지어낸 것이 아닙니다. 명제의 "또는, 그리고, 아니다"에서, 그리고 집합의 합집합, 교집합, 여집합에서 이미 본 계산 법칙을 추린 것입니다. 이 법칙만 남기고 원소가 무엇인지는 잊으면, 여기서 이끌어 낸 것은 명제에도 집합에도 스위치에도 한꺼번에 통합니다.

수의 계산과 닮은 곳도 있고 다른 곳도 있습니다. $\vee$를 덧셈, $\wedge$를 곱셈처럼 보면 (B1), (B2), (B4)와 (B3)의 첫째 등식은 낯익습니다. 그러나 $1 \vee 1 = 1$이고, (B3)의 둘째 등식처럼 $\vee$도 $\wedge$ 위로 분배됩니다. 또 공리가 모두 쌍으로 되어 있어서 $\vee$와 $\wedge$, $0$과 $1$을 함께 맞바꾸어도 공리 전체는 그대로입니다.

순서에서 출발해 최소 원소와 최대 원소가 있고 모든 원소에 여원이 있는 [[distributive-order-lattice|분배 순서격자]]로 불 대수를 정하는 책도 있습니다. 그렇게 정해도 같은 대상에 이릅니다.

## 증명

:::idea
원소가 적으므로 경우를 나누어 표를 읽으면 됩니다. 세 글자가 나오는 법칙은 $a$의 값 하나로 나누면 경우가 둘로 줄어듭니다.
:::

:::hint
표에서 $0 \vee b = b$, $1 \vee b = 1$, $1 \wedge b = b$, $0 \wedge b = 0$을 먼저 읽어 두세요.
:::

:::proof
**(1)의 증명.** 표에서 모든 $b \in \{0, 1\}$에 대하여 다음을 읽는다. 이것을 "표의 네 줄"이라 부른다.
$$
\begin{aligned}
0 \vee b &= b, & 1 \vee b &= 1, \\
1 \wedge b &= b, & 0 \wedge b &= 0
\end{aligned}
$$

(B1) $a = b$이면 양쪽이 같은 식이다. $a \ne b$이면 $\{a, b\} = \{0, 1\}$이고, 표의 둘째 줄과 셋째 줄에서 $0 \vee 1 = 1 = 1 \vee 0$, $0 \wedge 1 = 0 = 1 \wedge 0$이다.

(B2) $\vee$에 대하여: $a = 0$이면 양쪽이 모두 $b \vee c$이고, $a = 1$이면 왼쪽은 $(1 \vee b) \vee c = 1 \vee c = 1$, 오른쪽은 $1 \vee (b \vee c) = 1$이다. $\wedge$에 대하여: $a = 1$이면 양쪽이 모두 $b \wedge c$이고, $a = 0$이면 왼쪽은 $(0 \wedge b) \wedge c = 0 \wedge c = 0$, 오른쪽은 $0 \wedge (b \wedge c) = 0$이다.

(B3) 첫째 등식: $a = 1$이면 양쪽이 모두 $b \vee c$이고, $a = 0$이면 왼쪽은 $0$, 오른쪽은 $0 \vee 0 = 0$이다. 둘째 등식: $a = 0$이면 양쪽이 모두 $b \wedge c$이고, $a = 1$이면 왼쪽은 $1$, 오른쪽은 $1 \wedge 1 = 1$이다.

(B4) $0 \vee 0 = 0$, $1 \vee 0 = 1$이고 $0 \wedge 1 = 0$, $1 \wedge 1 = 1$이다.

(B5) $0 \vee 0' = 0 \vee 1 = 1$, $1 \vee 1' = 1 \vee 0 = 1$이고 $0 \wedge 0' = 0 \wedge 1 = 0$, $1 \wedge 1' = 1 \wedge 0 = 0$이다.

$0$을 거짓, $1$을 참으로 읽으면 $a \vee b$의 열은 둘 다 거짓일 때만 거짓이고, $a \wedge b$의 열은 둘 다 참일 때만 참이며, $a'$의 열은 참과 거짓을 바꾼다. 이것은 [[logical-connectives|논리 연결사]]의 진리표이다.

**(2)의 증명.** (B1)–(B5)의 등식은 모두 양쪽이 $\{e\}$의 원소이고, $\{e\}$의 원소는 $e$뿐이므로 양쪽이 모두 $e$이다.
:::

## 예시와 반례

:::example[두 원소로 분배법칙을 계산하기]
불 대수 $\{0, 1\}$에서 $a = 1$, $b = 0$, $c = 1$을 넣어 (B3)의 둘째 등식의 양쪽을 끝까지 계산합니다.

- 왼쪽: $b \wedge c = 0 \wedge 1 = 0$이므로 $a \vee (b \wedge c) = 1 \vee 0 = 1$입니다.
- 오른쪽: $a \vee b = 1 \vee 0 = 1$이고 $a \vee c = 1 \vee 1 = 1$이므로 $(a \vee b) \wedge (a \vee c) = 1 \wedge 1 = 1$입니다.

두 값이 같습니다.
:::

:::counterexample[가운데 값이 있으면 여원이 없을 수 있다]
"참과 거짓 사이의 값"을 하나 더한 집합 $\{0, \tfrac12, 1\}$에서 $a \vee b$를 두 수 가운데 작지 않은 것, $a \wedge b$를 크지 않은 것으로 정해 봅시다. 그러면 $\tfrac12$의 여원이 될 수 있는 원소가 없습니다. $\tfrac12 \vee y = 1$이 되려면 $y = 1$이어야 하는데, 이때 $\tfrac12 \wedge 1 = \tfrac12$은 $0$이 아니기 때문입니다. 그래서 여원을 어떻게 정해도 (B5)가 성립하지 않고, 이 연산으로는 불 대수가 되지 않습니다.
:::

## 확인 질문

:::check[정수의 덧셈을 ∨ 로, 곱셈을 ∧ 로 삼고 0과 1을 수 0과 1로 두면 어느 공리가 깨지는가?]
(B3)의 둘째 등식과 (B5)가 깨집니다. $a = 1$, $b = 2$, $c = 3$이면 $1 + 2 \cdot 3 = 7$이지만 $(1 + 2)(1 + 3) = 12$입니다. 또 $a = 2$일 때 (B5)의 두 등식은 $2 + y = 1$, $2y = 0$인 정수 $y$를 요구하는데, 첫째에서 $y = -1$이고 그러면 $2y = -2 \ne 0$입니다.
:::

:::check[공리만 써서 0의 여원이 1임을 보여라.]
(B4)와 (B1)에 의해 $0' = 0' \vee 0 = 0 \vee 0'$이고, (B5)에 의해 $0 \vee 0' = 1$입니다. 따라서 $0' = 1$입니다.
:::
