---
title: 불 대수의 법칙
title_en: Laws of Boolean Algebra
aliases: [멱등법칙, 흡수법칙, 여원의 유일성, 불 대수의 드 모르간 법칙, 합치기, idempotent laws, absorption laws, uniqueness of complements, De Morgan's laws in a Boolean algebra]
kind: theorem
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 불 대수의 공리에서 멱등, 지배, 흡수, 여원의 유일성, 드 모르간, 지우기, 합치기의 법칙이 나온다. 식을 줄이는 계산은 모두 이 법칙들로 한다.
requires: [set, greatest-common-divisor, boolean-algebra, boolean-algebra-examples, duality-in-boolean-algebras]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.2절 Lattices, 연습문제 4번, S132.xml:118–134; 13.3절 예 A Lattice for which complements are not unique, S133.xml:49–52, 정리 One condition for unique complements, S133.xml:63–99, 표 Basic Boolean Algebra Laws, S133.xml:116–175"
    checked: original
    note: "정리와 그 증명이 (4)이다. 출처는 여원이 있는 분배격자에서 두 여원이 같음을 같은 발상의 계산으로 보인다. 표는 (1), (2), (3), (5)의 첫째 등식, (6)을 증명 없이 적는다. 반례 '분배법칙이 없으면 여원이 둘일 수 있다'의 집합은 출처의 예 A Lattice for which complements are not unique 의 것이다. 출처는 그 예에서 2의 여원으로 3과 5를 든다. 13.2절 연습문제 4번은 격자의 교환, 결합, 멱등, 흡수법칙을 적고 증명하게 한다. 출처의 격자는 순서에서 정한 것이고, 이 항목은 멱등법칙과 흡수법칙을 불 대수의 공리에서 계산으로 얻는다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Order/BooleanAlgebra/Basic.lean:479–480 (compl_compl), :514–515 (compl_inf)"
    checked: original
    note: "(5)의 첫째 등식과 (6)의 둘째 등식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$B$가 [[boolean-algebra|불 대수]]이고 $a, b, c \in B$라 하자. 다음이 성립한다.

1. (멱등) $a \vee a = a$이고 $a \wedge a = a$이다.
2. (지배) $a \vee 1 = 1$이고 $a \wedge 0 = 0$이다.
3. (흡수) $a \vee (a \wedge b) = a$이고 $a \wedge (a \vee b) = a$이다.
4. (여원의 유일성) $a \vee b = 1$이고 $a \wedge b = 0$이면 $b = a'$이다.
5. (여원의 여원) $(a')' = a$이고, $0' = 1$, $1' = 0$이다.
6. (드 모르간) $(a \vee b)' = a' \wedge b'$이고 $(a \wedge b)' = a' \vee b'$이다.
7. (지우기) $a \vee c = b \vee c$이고 $a \wedge c = b \wedge c$이면 $a = b$이다.
8. (여원이 낀 흡수) $a \vee (a' \wedge b) = a \vee b$이고 $a \wedge (a' \vee b) = a \wedge b$이다.
9. (합치기) $(a \wedge b) \vee (a \wedge b') = a$이고 $(a \vee b) \wedge (a \vee b') = a$이다.
10. $0 = 1$인 것은 정확히 $B$의 원소가 하나뿐일 때이다.
:::

:::english
Let $B$ be a Boolean algebra and let $a, b, c \in B$. The following hold.

1. (idempotent laws) $a \vee a = a$ and $a \wedge a = a$.
2. (domination laws) $a \vee 1 = 1$ and $a \wedge 0 = 0$.
3. (absorption laws) $a \vee (a \wedge b) = a$ and $a \wedge (a \vee b) = a$.
4. (uniqueness of complements) If $a \vee b = 1$ and $a \wedge b = 0$, then $b = a'$.
5. (double complement) $(a')' = a$, and $0' = 1$, $1' = 0$.
6. (De Morgan's laws) $(a \vee b)' = a' \wedge b'$ and $(a \wedge b)' = a' \vee b'$.
7. (cancellation) If $a \vee c = b \vee c$ and $a \wedge c = b \wedge c$, then $a = b$.
8. (absorption with a complement) $a \vee (a' \wedge b) = a \vee b$ and $a \wedge (a' \vee b) = a \wedge b$.
9. (combining) $(a \wedge b) \vee (a \wedge b') = a$ and $(a \vee b) \wedge (a \vee b') = a$.
10. $0 = 1$ precisely when $B$ has exactly one element.
:::

## 직관

집합으로 읽으면 낯익은 말입니다. 흡수법칙 $a \vee (a \wedge b) = a$는 "$A$에 $A \cap B$를 보태도 이미 $A$ 안의 것이라 늘지 않는다"는 뜻입니다. 합치기 $(a \wedge b) \vee (a \wedge b') = a$는 "$A$를 $B$ 안쪽과 바깥쪽으로 나누었다가 다시 붙이면 $A$"라는 뜻입니다. 여기서는 이것을 원소를 들여다보지 않고 공리만으로 이끌어 냅니다. 그래서 명제, 집합, 0과 1의 열에 한꺼번에 쓸 수 있습니다.

가장 쓸모 있는 것은 (4)입니다. 어떤 원소가 $a'$임을 보이려면 $a$와의 $\vee$가 $1$, $\wedge$가 $0$임을 보이기만 하면 됩니다. 드 모르간 법칙도 이렇게 얻습니다. [[de-morgan-laws-logic|논리의 드 모르간 법칙]]과 [[de-morgan-laws-sets|집합의 드 모르간 법칙]]이 한 계산의 두 모습입니다.

(7)은 수의 계산과 다릅니다. 정수에서는 $a + c = b + c$ 하나로 $a = b$를 얻지만, 불 대수에서는 $\vee$와 $\wedge$의 두 조건이 함께 있어야 합니다. 한쪽만으로는 모자랄 수 있다는 것을 아래 반례에서 봅니다.

## 증명

:::idea
(1)과 (2)는 $1$을 끼워 넣고 그 자리에 $a \vee a'$을 써서 분배법칙을 쓰는 계산입니다. 드 모르간 법칙은 여원이 하나뿐이라는 (4)에서 나옵니다. 쌍대 원리 덕분에 쌍의 첫째 것만 계산하면 됩니다.
:::

:::hint
(1)은 $a \vee a = (a \vee a) \wedge 1$에서 시작해 $1$을 $a \vee a'$으로 바꾸어 보세요.
:::

:::hint
(6)은 (4)의 문제입니다. $a \vee b$와 $a' \wedge b'$의 $\vee$와 $\wedge$를 계산하세요.
:::

:::proof
(B1)–(B5)는 불 대수의 공리이다. (1)–(3), (6), (8), (9)에서는 첫째 등식이 모든 불 대수의 모든 원소에서 성립함을 보인다. 둘째 등식은 첫째 등식의 쌍대이므로 [[duality-in-boolean-algebras|불 대수의 쌍대 원리]]의 (3)에 의해 성립한다. (B1)을 써서 순서를 바꾸는 것과 (B2)를 써서 괄호를 옮기는 것은 따로 적지 않는다.

**(1)의 증명.** (B4), (B5), (B3), (B5), (B4)를 차례로 쓰면
$$
\begin{aligned}
a \vee a &= (a \vee a) \wedge 1 \\
&= (a \vee a) \wedge (a \vee a') \\
&= a \vee (a \wedge a') \\
&= a \vee 0 = a
\end{aligned}
$$
이다.

**(2)의 증명.** (B4), (B5), (B3), (B4), (B5)를 차례로 쓰면
$$
\begin{aligned}
a \vee 1 &= (a \vee 1) \wedge 1 \\
&= (a \vee 1) \wedge (a \vee a') \\
&= a \vee (1 \wedge a') \\
&= a \vee a' = 1
\end{aligned}
$$
이다.

**(3)의 증명.** (B4), (B3), (2), (B4)를 차례로 쓰면
$$
\begin{aligned}
a \vee (a \wedge b) &= (a \wedge 1) \vee (a \wedge b) \\
&= a \wedge (1 \vee b) \\
&= a \wedge 1 = a
\end{aligned}
$$
이다.

**(4)의 증명.** $a \vee b = 1$이고 $a \wedge b = 0$이라 하자. (B4), (B5), (B3)과 가정 $a \wedge b = 0$, 다시 (B4)에 의해
$$
\begin{aligned}
b &= b \wedge 1 = b \wedge (a \vee a') \\
&= (b \wedge a) \vee (b \wedge a') \\
&= 0 \vee (b \wedge a') = b \wedge a'
\end{aligned}
$$
이다. 또 (B4), 가정 $a \vee b = 1$, (B3), (B5), (B4)에 의해
$$
\begin{aligned}
a' &= a' \wedge 1 = a' \wedge (a \vee b) \\
&= (a' \wedge a) \vee (a' \wedge b) \\
&= 0 \vee (a' \wedge b) = b \wedge a'
\end{aligned}
$$
이다. 따라서 $b = a'$이다.

**(5)의 증명.** (B5)에 의해 $a' \vee a = 1$이고 $a' \wedge a = 0$이다. (4)를 $a'$과 $a$에 쓰면 $a = (a')'$이다. (B4)에 의해 $0 \vee 1 = 1$이고 $0 \wedge 1 = 0$이므로 (4)에 의해 $1 = 0'$이고, 같은 두 등식을 (B1)로 바꾸어 적은 $1 \vee 0 = 1$, $1 \wedge 0 = 0$에서 (4)에 의해 $0 = 1'$이다.

**(6)의 증명.** (B3), (B5), (2)에 의해
$$
\begin{aligned}
&(a \vee b) \vee (a' \wedge b') \\
&\quad = (a \vee b \vee a') \wedge (a \vee b \vee b') \\
&\quad = (1 \vee b) \wedge (a \vee 1) \\
&\quad = 1 \wedge 1 = 1
\end{aligned}
$$
이고
$$
\begin{aligned}
&(a \vee b) \wedge (a' \wedge b') \\
&\quad = (a \wedge a' \wedge b') \vee (b \wedge a' \wedge b') \\
&\quad = (0 \wedge b') \vee (a' \wedge 0) \\
&\quad = 0 \vee 0 = 0
\end{aligned}
$$
이다. $1 \wedge 1 = 1$과 $0 \vee 0 = 0$은 (B4)이다. 따라서 (4)에 의해 $a' \wedge b' = (a \vee b)'$이다.

**(7)의 증명.** (3)의 둘째 등식, 가정 $a \vee c = b \vee c$, (B3), 가정 $a \wedge c = b \wedge c$를 차례로 쓰면
$$
\begin{aligned}
a &= a \wedge (a \vee c) \\
&= a \wedge (b \vee c) \\
&= (a \wedge b) \vee (a \wedge c) \\
&= (a \wedge b) \vee (b \wedge c)
\end{aligned}
$$
이다. 이어서 (B3), 가정 $a \vee c = b \vee c$, (3)의 둘째 등식에 의해
$$
\begin{aligned}
(a \wedge b) \vee (b \wedge c) &= b \wedge (a \vee c) \\
&= b \wedge (b \vee c) = b
\end{aligned}
$$
이다. 따라서 $a = b$이다.

**(8)의 증명.** (B3), (B5), (B4)에 의해
$$
\begin{aligned}
a \vee (a' \wedge b) &= (a \vee a') \wedge (a \vee b) \\
&= 1 \wedge (a \vee b) \\
&= a \vee b
\end{aligned}
$$
이다.

**(9)의 증명.** (B3), (B5), (B4)에 의해 $(a \wedge b) \vee (a \wedge b') = a \wedge (b \vee b') = a \wedge 1 = a$이다.

**(10)의 증명.** $0 = 1$이면 모든 $a \in B$에 대하여 (B4)와 (2)에 의해 $a = a \wedge 1 = a \wedge 0 = 0$이므로 $B$의 원소는 $0$ 하나뿐이다. 거꾸로 $B$의 원소가 하나뿐이면 $B$의 원소인 $0$과 $1$은 같다.
:::

## 예시와 반례

:::example[식을 법칙으로 줄이기]
불 대수의 원소 $a$, $b$, $c$로 만든 식 $(a \wedge b) \vee (a \wedge b') \vee (a' \wedge c)$를 줄여 봅시다.

1. 앞의 둘을 (9)로 합치면 $a$이므로 식은 $a \vee (a' \wedge c)$가 됩니다.
2. (8)에 의해 이것은 $a \vee c$입니다.

$\{0, 1\}$에서 $a = 0$, $b = 1$, $c = 1$을 넣어 확인하면 처음 식은 $0 \vee 0 \vee (1 \wedge 1) = 1$이고 줄인 식은 $0 \vee 1 = 1$입니다. $b$가 식에서 사라졌다는 것은 값이 $b$와 상관없다는 뜻입니다.
:::

:::example[여원을 짐작하고 확인하기]
$(a \wedge b')'$은 (6)과 (5)에 의해 $a' \vee (b')' = a' \vee b$입니다. [[boolean-algebra-examples|30의 약수]]에서 $a = 6$, $b = 10$으로 확인합니다. $b' = 3$이고 $a \wedge b' = \gcd(6, 3) = 3$이므로 왼쪽은 $3' = 10$입니다. 오른쪽은 $a' = 5$와 $b = 10$을 모두 약수로 갖는 가장 작은 30의 약수이므로 $10$입니다.
:::

:::counterexample[한쪽 등식만으로는 지우지 못할 수 있다]
불 대수 $\{0, 1\}$에서 $a = 0$, $b = 1$, $c = 1$이면 $a \vee c = 1 = b \vee c$이지만 $a \ne b$입니다. $a \wedge c = 0$이고 $b \wedge c = 1$이어서 (7)의 둘째 조건이 깨집니다. 거꾸로 $c = 0$이면 $a \wedge c = 0 = b \wedge c$이지만 $a \vee c = 0$, $b \vee c = 1$이어서 첫째 조건이 깨집니다.
:::

:::counterexample[분배법칙이 없으면 여원이 둘일 수 있다]
(4)의 증명은 (B3)을 씁니다. 집합 $\{1, 2, 3, 5, 30\}$에서 $d \vee e$를 $d$와 $e$를 모두 약수로 갖는 이 집합의 원소 가운데 가장 작은 것, $d \wedge e$를 [[greatest-common-divisor|최대공약수]] $\gcd(d, e)$로 정합시다. $2 \vee 3 = 30$, $2 \wedge 3 = 1$이고 $2 \vee 5 = 30$, $2 \wedge 5 = 1$이어서, $30$을 $1$의 자리에, $1$을 $0$의 자리에 두면 $3$과 $5$가 모두 $2$의 여원 구실을 합니다. 이 집합에서는 $2 \wedge (3 \vee 5) = 2 \wedge 30 = 2$이지만 $(2 \wedge 3) \vee (2 \wedge 5) = 1 \vee 1 = 1$이라 (B3)이 성립하지 않습니다.
:::

## 확인 질문

:::check[a ∨ b = 0 이면 a = 0 이고 b = 0 임을 보여라.]
(3)의 둘째 등식과 (2)에 의해 $a = a \wedge (a \vee b) = a \wedge 0 = 0$입니다. $a \vee b = b \vee a$이므로 같은 계산으로 $b = b \wedge (b \vee a) = b \wedge 0 = 0$입니다.
:::

:::check[a′ = a 인 원소가 있는 불 대수는 어떤 것인가?]
$a' = a$이면 (B5)와 (1)에 의해 $1 = a \vee a' = a \vee a = a$이고 $0 = a \wedge a' = a \wedge a = a$이므로 $0 = 1$입니다. (10)에 의해 원소가 하나뿐인 불 대수입니다. 거꾸로 원소가 하나뿐이면 그 원소의 여원은 자기 자신입니다.
:::
