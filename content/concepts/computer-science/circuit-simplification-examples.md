---
title: 회로를 줄이는 예
title_en: Examples of Simplifying Circuits
aliases: [회로의 간소화, 전가산기, 올림과 합, 더하기 회로, full adder, half adder, circuit simplification]
kind: theorem
field: computer-science
msc: ["94C11", "06E30"]
level: undergrad
summary: 흡수법칙으로 줄어드는 식, 괄호로 묶으면 최소식보다 글자가 적어지는 식, 세 자리를 더하는 올림과 합의 최소식을 계산한다. 합은 곱의 합으로는 조금도 줄지 않지만 중간 결과를 함께 쓰면 짧아진다.
requires: [function, set, set-operations, subset, boolean-algebra, laws-of-boolean-algebra, boolean-function, boolean-term-and-implicant, prime-implicant, minimal-sum-of-products, essential-prime-implicant]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.7절 A Brief Introduction to Switching Theory and Logic Design, 예 Simplification of a circuit, S137.xml:148–182, 그다음 예, S137.xml:184–224, 연습문제 3번과 그 답, S137.xml:258–271, 연습문제 7번, S137.xml:343–350, 8번, S137.xml:351–358; 3.2절의 다수결의 진리표, S32.xml:197–211"
    checked: original
    note: "(1)은 첫째 예의 식이다. 출처는 분배법칙으로 풀어 계산하고, 이 항목은 흡수법칙으로 계산한다. (2)의 함수는 둘째 예의 표와 같고, 묶은 식은 연습문제 3번의 답과 같다. 이 항목은 그 함수의 최소식을 구해 묶은 식과 견준다. 연습문제 7번은 배타적 논리합을, 8번은 다수결 함수((3)의 c)를 AND, OR, NOT 으로 만들게 한다. 출처는 ∨, ∧ 와 여원을 +, · 와 윗줄로 쓴다. 3.2절은 (3)의 c 의 식과 같은 (p ∧ q) ∨ (q ∧ r) ∨ (r ∧ p) 의 진리표를 적는다."
  - ref: udovenko-denseqmc
    loc: "1절 Introduction, PDF 1쪽"
    checked: original
    note: "3비트 다수결 함수를 곱 세 개의 합으로 적은 식이 (3)의 (ii)의 최소식과 같다."
  - ref: barak-introduction-tcs
    loc: "#halffulladderex, lec_03a_computing_every_function.md:841–849, Extended example: Addition and Multiplication, lec_03a_computing_every_function.md:322–350; #xorthreebits, lec_03_computation.md:289–328, #majorityfunctionex, lec_03_computation.md:167–199; #logicalex, lec_00_1_math_background.md:1086–1090"
    checked: original
    note: "출처의 전가산기는 세 비트의 합을 올림과 합의 두 비트로 내는 함수이고 (3)의 c, s 와 같은 함수이다. 출처의 덧셈 프로그램은 자리마다 올림은 다수결로, 합은 XOR 두 번으로 구하여 다음 자리로 넘긴다. 예시 '두 자리 이진수 더하기'와 같은 방법이고, 출처도 두 자리 덧셈의 회로를 그림으로 보인다. XOR(XOR(a, b), c) 로 세 변수의 XOR 을 얻는 것은 (4)의 s 의 식과 같은 발상이고, 올라온 것이 없는 맨 아래 자리를 묻는 확인 질문은 출처의 반가산기와 같은 함수를 다룬다. 출처의 연습문제는 이 회로를 NAND 로 만들 때의 개수를 묻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
곱항을 $0$, $1$, ${*}$의 열로 적는 법은 [[boolean-term-and-implicant|곱항과 함축항]], 곱의 합과 비용 (항의 수, 글자 수), 최소식은 [[minimal-sum-of-products|곱의 합으로 쓴 최소식]]의 것이다. 최소식은 곱의 합으로 쓴 식들 가운데 비용이 가장 작은 것이고, 비용은 항의 수를 먼저 견준다. 변수 $x_1, x_2, x_3$은 [[boolean-function|3변수 불 함수]]이다.

1. (필요 없는 부분) $a$, $b$, $c$가 [[boolean-algebra|불 대수]]의 원소이면
   $$
   \begin{aligned}
   &(a \wedge b') \wedge \bigl((a \vee b) \vee (a \vee c)\bigr) \\
   &\quad = a \wedge b'
   \end{aligned}
   $$
   이다.
2. (묶으면 더 짧은 식) $f = x_2' \wedge (x_1 \vee x_3)$의 값이 $1$인 점은 $001$, $100$, $101$이다. $f$의 최소식은 $\{{*}01, 10{*}\}$, 곧 $(x_2' \wedge x_3) \vee (x_1 \wedge x_2')$ 하나뿐이고 비용은 $(2, 4)$이다. 처음 식에는 변수가 세 번만 나온다.
3. (올림과 합) 점 $a = a_1 a_2 a_3$에서 $a_1, a_2, a_3$ 가운데 $1$이 둘 이상이면 값이 $1$이고 아니면 $0$인 불 함수를 $c$, $1$이 홀수 개이면 값이 $1$이고 아니면 $0$인 불 함수를 $s$라 하자.
   - (i) 모든 점 $a$에서 정수의 덧셈으로 $a_1 + a_2 + a_3 = 2c(a) + s(a)$이다.
   - (ii) $c$의 최소식은 $\{{*}11, 1{*}1, 11{*}\}$ 하나뿐이고 비용은 $(3, 6)$이다.
   - (iii) $s$의 최소식은 $\{001, 010, 100, 111\}$ 하나뿐이고 비용은 $(4, 12)$이다.
4. (중간 결과를 함께 쓰기) $h = (x_1 \wedge x_2') \vee (x_1' \wedge x_2)$라 하면
   $$
   \begin{aligned}
   s &= (h \wedge x_3') \vee (h' \wedge x_3), \\
   c &= (x_1 \wedge x_2) \vee (h \wedge x_3)
   \end{aligned}
   $$
   이다.
:::

:::english
Product terms written as sequences of $0$, $1$, ${*}$, sums of products, their cost (number of terms, number of literals), and minimal expressions are as defined earlier. A minimal expression is one of smallest cost among the expressions written as sums of products, and costs are compared first by the number of terms. The variables $x_1, x_2, x_3$ are Boolean functions of three variables.

1. (An unnecessary part) If $a$, $b$, $c$ are elements of a Boolean algebra, then
   $$
   \begin{aligned}
   &(a \wedge b') \wedge \bigl((a \vee b) \vee (a \vee c)\bigr) \\
   &\quad = a \wedge b' .
   \end{aligned}
   $$
2. (An expression that is shorter when factored) The points where $f = x_2' \wedge (x_1 \vee x_3)$ has the value $1$ are $001$, $100$, $101$. The only minimal expression of $f$ is $\{{*}01, 10{*}\}$, that is, $(x_2' \wedge x_3) \vee (x_1 \wedge x_2')$, and its cost is $(2, 4)$. In the original expression variables occur only three times.
3. (Carry and sum) Let $c$ be the Boolean function whose value at a point $a = a_1 a_2 a_3$ is $1$ if at least two of $a_1, a_2, a_3$ are $1$, and $0$ otherwise. Let $s$ be the Boolean function whose value is $1$ if an odd number of them are $1$, and $0$ otherwise.
   - (i) At every point $a$ we have $a_1 + a_2 + a_3 = 2c(a) + s(a)$, with addition of integers.
   - (ii) The only minimal expression of $c$ is $\{{*}11, 1{*}1, 11{*}\}$, and its cost is $(3, 6)$.
   - (iii) The only minimal expression of $s$ is $\{001, 010, 100, 111\}$, and its cost is $(4, 12)$.
4. (Sharing an intermediate result) If $h = (x_1 \wedge x_2') \vee (x_1' \wedge x_2)$, then
   $$
   \begin{aligned}
   s &= (h \wedge x_3') \vee (h' \wedge x_3), \\
   c &= (x_1 \wedge x_2) \vee (h \wedge x_3) .
   \end{aligned}
   $$
:::

## 직관

식에 나오는 $\wedge$, $\vee$, ${}'$ 하나하나를 작은 부품으로 보고 선으로 이으면 회로가 됩니다. 이런 부품을 문(gate)이라 합니다. (1)의 왼쪽 식은 문이 여섯 개 필요합니다. $\wedge$가 둘, $\vee$가 셋, ${}'$이 하나입니다. 오른쪽 식은 $\wedge$와 ${}'$ 하나씩이면 됩니다. 두 회로는 들어온 값이 같으면 언제나 같은 값을 냅니다. 게다가 $c$는 아무 구실도 하지 않으므로 그 선은 이을 필요도 없었습니다.

(3)은 이진수의 한 자리를 더하는 일입니다. 아래 자리에서 올라온 것까지 세 값을 더하면 $0$부터 $3$까지이고, 이것을 이진수 두 자리로 적은 것이 올림 $c$와 합 $s$입니다. 올림은 다수결이라 점이 이웃하여 잘 합쳐집니다. 합은 그 반대입니다. 한 자리만 바뀌어도 홀짝이 바뀌므로 합칠 수 있는 두 점이 하나도 없습니다. 지도로 그리면 $1$이 바둑판무늬로 놓입니다.

그렇다고 합을 계산하는 회로를 줄일 수 없다는 말은 아닙니다. 최소식은 곱의 합으로 쓴 식끼리만 견줍니다. (4)처럼 중간 결과 $h$를 한 번 만들어 여러 곳에 나누어 주면 훨씬 작은 회로가 됩니다. 회로의 크기를 정확히 정의하고 재는 일은 [[boolean-circuit|불 회로]]에서 다룹니다.

## 증명

:::idea
(1)은 흡수법칙입니다. (2)와 (3)은 주항을 모두 구한 다음 저마다 혼자 덮는 점이 있는지 봅니다. (4)는 $a_1$과 $a_2$가 같은 경우와 다른 경우로 나눕니다.
:::

:::hint
(3)의 (iii)에서 값이 $1$인 두 점이 꼭 한 자리만 다를 수 있습니까?
:::

:::proof
아래에서 "항의"는 [[boolean-term-and-implicant|곱항과 함축항]]의 번호를 말한다.

**(1)** $d = b \vee c$라 하자. 교환법칙, 결합법칙과 [[laws-of-boolean-algebra|불 대수의 법칙]]의 (1)에 의해 $(a \vee b) \vee (a \vee c) = (a \vee a) \vee (b \vee c) = a \vee d$이다. 다시 교환법칙과 결합법칙, 같은 항목의 (3)에 의해
$$
\begin{aligned}
&(a \wedge b') \wedge (a \vee d) \\
&\quad = b' \wedge \bigl(a \wedge (a \vee d)\bigr) \\
&\quad = b' \wedge a = a \wedge b'
\end{aligned}
$$
이다.

**(2)** 점 $a$에서 $f(a) = 1$인 것은 $a_2 = 0$이고 $a_1$과 $a_3$ 가운데 적어도 하나가 $1$일 때이므로 그런 점은 $001$, $100$, $101$이다. 점이 $3$개이므로 항의 (1)에 의해 함축항의 ${*}$는 많아야 하나이다. 한 자리만 다른 두 점은 $001$과 $101$, $100$과 $101$뿐이므로($001$과 $100$은 두 자리가 다르다) 항의 (3)에 의해 ${*}$가 하나인 함축항은 ${*}01$과 $10{*}$이다. 이 둘은 글자를 지우면 ${*}$가 둘이 되어 함축항이 아니므로 [[prime-implicant|주항]]의 (1)에 의해 주항이고, 세 점은 저마다 이 둘 가운데 하나로 넓어지므로 주항이 아니다. $001$을 덮는 주항은 ${*}01$뿐이고 $100$을 덮는 주항은 $10{*}$뿐이므로 둘은 꼭 필요한 주항이고, 둘이 세 점을 모두 덮는다. [[essential-prime-implicant|꼭 필요한 주항]]의 (4)에 의해 최소식은 $\{{*}01, 10{*}\}$ 하나뿐이다. 글자 수는 $2 + 2 = 4$이다.

**(3)** (i) $a_1, a_2, a_3$ 가운데 $1$의 개수를 $k$라 하면 $a_1 + a_2 + a_3 = k$이다. $k = 0, 1, 2, 3$일 때 $(c(a), s(a))$는 차례로 $(0, 0)$, $(0, 1)$, $(1, 0)$, $(1, 1)$이고 $2c(a) + s(a)$는 $0, 1, 2, 3$이다.

(ii) $c^{-1}(\{1\}) = \{011, 101, 110, 111\}$이다. $011$, $101$, $110$은 저마다 $111$과 한 자리만 다르고 서로는 두 자리가 다르므로, 항의 (3)에 의해 ${*}$가 하나인 함축항은 ${*}11$, $1{*}1$, $11{*}$이다. ${*}$가 둘인 항은 글자가 하나이다. 그 글자가 $0$이면 $000$을 덮고, 그 글자가 $1$이면 그 자리만 $1$인 점을 덮는데, 이 점들에서 $c$의 값은 $0$이다. ${*}$가 셋인 항은 $000$을 덮는다. 따라서 ${*}$가 둘 이상인 함축항은 없다. 그러므로 [[prime-implicant|주항]]의 (1)에 의해 세 항은 주항이고, 네 점은 저마다 이들 가운데 하나로 넓어지므로 주항이 아니다. $011$, $101$, $110$을 덮는 주항은 차례로 ${*}11$, $1{*}1$, $11{*}$뿐이므로 셋이 모두 꼭 필요하고, 셋은 네 점을 모두 덮는다. [[essential-prime-implicant|꼭 필요한 주항]]의 (4)에 의해 최소식은 이 셋으로 된 것 하나뿐이고, 글자 수는 $6$이다.

(iii) $s^{-1}(\{1\}) = \{001, 010, 100, 111\}$이다. 꼭 한 자리만 다른 두 점에서는 $1$의 개수가 $1$만큼 다르므로 둘 가운데 하나에서만 $1$의 개수가 홀수이다. 따라서 $s^{-1}(\{1\})$에는 꼭 한 자리만 다른 두 점이 없고, [[prime-implicant|주항]]의 (4)의 (iii)에 의해 주항은 정확히 이 네 점이다. 점은 자기 자신만 덮으므로 네 주항이 모두 꼭 필요하고 네 점을 모두 덮는다. [[essential-prime-implicant|꼭 필요한 주항]]의 (4)에 의해 최소식은 하나뿐이고, 글자 수는 $4 \cdot 3 = 12$이다.

**(4)** 점 $a$에서 $h(a) = 1$인 것은 $a_1 = 1, a_2 = 0$이거나 $a_1 = 0, a_2 = 1$일 때, 곧 $a_1 \ne a_2$일 때이다.

$a_1 = a_2$이면 $h(a) = 0$이다. 이때 오른쪽 두 식의 값은 차례로 $(0 \wedge a_3') \vee (1 \wedge a_3) = a_3$과 $(a_1 \wedge a_1) \vee (0 \wedge a_3) = a_1$이다. $a_1 + a_2 + a_3 = 2a_1 + a_3$이므로 (3)의 (i)에서 $2c(a) + s(a) = 2a_1 + a_3$이고, $c(a)$, $s(a)$, $a_1$, $a_3$은 $0$ 또는 $1$이므로 $s(a) = a_3$, $c(a) = a_1$이다.

$a_1 \ne a_2$이면 $h(a) = 1$이고 $a_1 \wedge a_2 = 0$이다. 이때 오른쪽 두 식의 값은 $(1 \wedge a_3') \vee (0 \wedge a_3) = a_3'$과 $0 \vee (1 \wedge a_3) = a_3$이다. $1$의 개수는 $1 + a_3$이므로 $a_3 = 0$이면 $s(a) = 1$, $c(a) = 0$이고 $a_3 = 1$이면 $s(a) = 0$, $c(a) = 1$이다. 곧 $s(a) = a_3'$, $c(a) = a_3$이다.

두 경우에 모두 양쪽의 값이 같으므로 두 등식이 성립한다.
:::

## 예시와 반례

:::example[두 자리 이진수 더하기]
(3)의 회로를 두 벌 이으면 두 자리 이진수를 더할 수 있습니다. $11 + 01$, 곧 $3 + 1$을 계산합니다.

- 맨 아래 자리: 더할 값은 $1$, $1$이고 올라온 것이 없으므로 셋째 값은 $0$입니다. $c(1, 1, 0) = 1$, $s(1, 1, 0) = 0$입니다.
- 다음 자리: 더할 값은 $1$, $0$이고 올라온 것이 $1$입니다. $c(1, 0, 1) = 1$, $s(1, 0, 1) = 0$입니다.

마지막 올림과 두 합을 위에서부터 적으면 $100$이고, 이것은 $4$입니다. 자리가 늘면 같은 회로를 한 벌씩 더 이으면 됩니다.
:::

:::example[다른 변수 셋으로 (1)을 다시 쓰기]
$(x_3 \wedge x_1') \wedge \bigl((x_3 \vee x_1) \vee (x_3 \vee x_2)\bigr)$는 (1)에서 $a = x_3$, $b = x_1$, $c = x_2$로 둔 것이므로 $x_3 \wedge x_1'$과 같은 함수입니다. 항으로 적으면 $0{*}1$입니다. 값이 $1$인 점 $001$에서 왼쪽을 계산하면 $(1 \wedge 1) \wedge \bigl((1 \vee 0) \vee (1 \vee 0)\bigr) = 1$이고, $101$에서는 $1 \wedge 0 = 0$이라 전체가 $0$입니다.
:::

:::counterexample[최소식이 가장 작은 회로는 아닌 경우]
합 $s$의 최소식을 그대로 회로로 만들어 $\wedge$와 $\vee$를 세어 봅시다. 글자가 셋인 항은 두 값씩 묶으면 $\wedge$가 $2$개 필요하므로 항 넷에 $8$개, 네 항을 묶는 $\vee$가 $3$개로 모두 $11$개입니다.

(4)처럼 만들면 $h$에 $\wedge$가 $2$개, $\vee$가 $1$개 들고, $h$에서 $s$를 얻는 데 다시 그만큼 들어 모두 $6$개입니다. ${}'$은 세지 않았지만, 앞의 것에는 $x_1', x_2', x_3'$의 $3$개, 뒤의 것에는 $x_1', x_2', h', x_3'$의 $4$개가 필요하므로 더해도 $14$개와 $10$개입니다. $s$를 나타내는 곱의 합 가운데에는 최소식보다 싼 것이 없는데도, 회로는 더 작게 만들 수 있습니다.
:::

## 확인 질문

:::check[$(x_1 \wedge x_2) \vee \bigl(x_1 \wedge (x_2' \wedge x_3)\bigr)$를 변수가 세 번만 나오는 식으로 줄여라.]
분배법칙으로 $x_1$을 묶으면 $x_1 \wedge \bigl(x_2 \vee (x_2' \wedge x_3)\bigr)$이고, [[laws-of-boolean-algebra|불 대수의 법칙]]의 (8)에 의해 $x_2 \vee (x_2' \wedge x_3) = x_2 \vee x_3$이므로 $x_1 \wedge (x_2 \vee x_3)$입니다. 곱의 합으로 쓴 처음 식은 비용이 $(2, 5)$이고, $x_2'$을 지운 $(x_1 \wedge x_2) \vee (x_1 \wedge x_3)$은 $(2, 4)$입니다.
:::

:::check[올라온 것이 없는 맨 아래 자리에서는 (4)의 두 식이 어떻게 줄어드는가?]
셋째 값이 $0$이므로 $x_3$ 자리에 $0$을 넣습니다. $s$는 $(h \wedge 1) \vee (h' \wedge 0) = h$이고 $c$는 $(x_1 \wedge x_2) \vee (h \wedge 0) = x_1 \wedge x_2$입니다. 두 값만 더하는 이 회로는 반가산기라 부르고, (3)의 것은 전가산기라 부릅니다.
:::
