---
title: 최소항 표준형과 최대항 표준형
title_en: Minterm and Maxterm Normal Forms
aliases: [최소항 표준형, 최대항 표준형, 섀넌 전개, minterm normal form, maxterm normal form, canonical sum of products, canonical product of sums, Shannon expansion]
kind: theorem
field: logic-foundations
msc: ["06E30"]
level: undergrad
summary: 모든 불 함수는 값이 1인 점들의 최소항을 또는으로 묶은 식과 값이 0인 점들의 최대항을 그리고로 묶은 식으로 적히고, 묶는 최소항과 최대항은 하나로 정해진다. 변수 하나의 값으로 함수를 둘로 나누는 전개도 보인다.
requires: [set, function, image-and-preimage, finite-set, disjoint-union-count, number-of-elements-is-unique, boolean-algebra, laws-of-boolean-algebra, order-of-a-boolean-algebra, boolean-function, minterm-and-maxterm]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.6절 정의 Minterm Normal Form, S136.xml:70–82, 정리 Uniqueness of Minterm Normal Form과 그 뒤의 글, S136.xml:83–86, x₁ ∨ x₂′의 예, S136.xml:92–110, 함수 g의 표와 예, S136.xml:111–137, 연습문제 1번의 (c), S136.xml:149–155, 연습문제 2번의 (b), S136.xml:219; 4.3절 정의 Minset Normal Form과 그 앞뒤의 글, S43.xml:85–95; 4.4절, S44.xml:15와 연습문제 5번과 그 답, S44.xml:64–82"
    checked: original
    note: "출처는 아무 불 대수 B 위의 식에 대해 계수를 붙인 꼴의 최소항 표준형이 하나 있다고 진술하고, 증명은 길어서 독자에게 맡긴다고 적는다. 이 항목은 {0, 1}에서만 진술하고 (1)과 (3)으로 증명한다. 최대항 쪽인 (2)는 최소항 쪽에 드 모르간 법칙을 써서 얻는다. 예시의 계산은 표에서 값이 1인 줄의 최소항을 모으는 출처의 방법과 같다. 반례 '최소항이 아닌 항을 섞어 적은 두 식'의 함수 x₁ ∨ x₂의 최소항 표준형은 연습문제 1번의 (c)의 첫째 물음이다(S136.xml:151). 4.3절과 4.4절은 같은 두 표준형을 집합으로 적은 것으로, 서로 다른 minset의 합집합과 서로 다른 maxset의 교집합이다."
  - ref: barak-introduction-tcs
    loc: "#circuit-univ-alt-thm과 그 증명, lec_03a_computing_every_function.md:660–705; #lookup-rec-lem, lec_03a_computing_every_function.md:430–441; 다수결 함수, lec_03_computation.md:167–199 (#majorityfunctionex)와 812–835 (#majbynandex); #xorthreebits, lec_03_computation.md:289–328; 조건문의 연습문제, lec_03a_computing_every_function.md:830–837"
    checked: original
    note: "첫째는 f의 값이 1인 점마다 그 점에서만 1인 함수를 만들어 모두 OR로 묶는다((1)). f가 상수함수 0이면 묶을 것이 없어 x₀과 그 부정의 AND를 대신 쓴다. 둘째는 번호의 첫 자리가 0인지 1인지로 표를 반씩 나누어 찾는 것으로, (5)와 같은 발상이다. 섀넌 전개라는 널리 쓰이는 이름은 이 두 출처에서 (5)를 가리키는 말로 나오지 않는다. 예시 '세 사람의 다수결'은 셋째와 같은 함수이고, 두 사람씩 묶은 짧은 식도 그곳의 식과 같다. 1의 개수가 홀수인지를 묻는 확인 질문의 함수는 넷째의 세 변수 XOR과 같은 함수이다. 마지막 연습문제는 한 변수의 값이 0이면 f, 1이면 g의 값을 내는 함수를 만들게 하는 것으로, (5)의 식과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이 정수라 하자. 불 대수 $\mathrm{BF}_n$, 점, 변수 $x_i$는 [[boolean-function|불 함수의 불 대수]]의 것이고, 점 $a$에서만 값이 $1$인 최소항 $m_a$와 점 $a$에서만 값이 $0$인 최대항 $M_a$는 [[minterm-and-maxterm|최소항과 최대항]]의 것이다. 상한 $\bigvee$와 하한 $\bigwedge$는 묶을 것이 하나도 없을 때도 쓰며, 그때 $\bigvee$는 함수 $0$, $\bigwedge$는 함수 $1$이다. $\{a : f(a) = 1\}$이나 $\{m_a : f(a) = 1\}$처럼 적을 때 $a$는 점 전체 $\{0, 1\}^n$을 움직인다.

$f \in \mathrm{BF}_n$이라 하자. 다음이 성립한다.

1. (최소항 표준형) $f$는 값이 $1$인 점들의 최소항을 모두 $\vee$로 묶은 것이다.
   $$
   f = \bigvee \{m_a : f(a) = 1\}
   $$
   오른쪽을 $f$의 **최소항 표준형**(minterm normal form)이라 한다.
2. (최대항 표준형) $f$는 값이 $0$인 점들의 최대항을 모두 $\wedge$로 묶은 것이다.
   $$
   f = \bigwedge \{M_a : f(a) = 0\}
   $$
   오른쪽을 $f$의 **최대항 표준형**(maxterm normal form)이라 한다.
3. (유일성) $S \subseteq \{0, 1\}^n$이라 하자. $f = \bigvee \{m_a : a \in S\}$인 것은 정확히 $S = \{a : f(a) = 1\}$일 때이다. $f = \bigwedge \{M_a : a \in S\}$인 것은 정확히 $S = \{a : f(a) = 0\}$일 때이다.
4. (항의 수) 최소항 표준형에서 묶는 최소항의 수와 최대항 표준형에서 묶는 최대항의 수를 더하면 $2^n$이다.
5. (변수 하나로 나누기) 정수 $i$가 $1 \le i \le n$이고 $c \in \{0, 1\}$일 때, 점 $a$의 $i$번째 항을 $c$로 바꾼 점을 $a[i := c]$로 쓰고, $f[i := c] \in \mathrm{BF}_n$을
   $$
   f[i := c](a) = f(a[i := c])
   $$
   로 정한다. $f[i := c]$의 값은 $a_i$에 달려 있지 않고
   $$
   \begin{aligned}
   f = {}&(x_i \wedge f[i := 1]) \\
   &\vee (x_i' \wedge f[i := 0])
   \end{aligned}
   $$
   이다. 이것을 **섀넌 전개**(Shannon expansion)라 한다.
:::

:::english
Let $n \ge 1$ be an integer. The Boolean algebra $\mathrm{BF}_n$, points and the variables $x_i$ are as defined earlier, and so are the minterm $m_a$, whose value is $1$ only at the point $a$, and the maxterm $M_a$, whose value is $0$ only at the point $a$. The supremum $\bigvee$ and the infimum $\bigwedge$ are also used when there is nothing to join; then $\bigvee$ is the function $0$ and $\bigwedge$ is the function $1$. In expressions such as $\{a : f(a) = 1\}$ or $\{m_a : f(a) = 1\}$, $a$ ranges over all points of $\{0, 1\}^n$.

Let $f \in \mathrm{BF}_n$. The following hold.

1. (minterm normal form) $f$ is the join by $\vee$ of the minterms of all points at which its value is $1$:
   $$
   f = \bigvee \{m_a : f(a) = 1\} .
   $$
   The right-hand side is called the **minterm normal form** of $f$.
2. (maxterm normal form) $f$ is the meet by $\wedge$ of the maxterms of all points at which its value is $0$:
   $$
   f = \bigwedge \{M_a : f(a) = 0\} .
   $$
   The right-hand side is called the **maxterm normal form** of $f$.
3. (uniqueness) Let $S \subseteq \{0, 1\}^n$. Then $f = \bigvee \{m_a : a \in S\}$ precisely when $S = \{a : f(a) = 1\}$, and $f = \bigwedge \{M_a : a \in S\}$ precisely when $S = \{a : f(a) = 0\}$.
4. (number of terms) The number of minterms in the minterm normal form and the number of maxterms in the maxterm normal form add up to $2^n$.
5. (splitting by one variable) For an integer $i$ with $1 \le i \le n$ and $c \in \{0, 1\}$, write $a[i := c]$ for the point obtained from $a$ by changing its $i$-th term to $c$, and define $f[i := c] \in \mathrm{BF}_n$ by
   $$
   f[i := c](a) = f(a[i := c]) .
   $$
   The value of $f[i := c]$ does not depend on $a_i$, and
   $$
   \begin{aligned}
   f = {}&(x_i \wedge f[i := 1]) \\
   &\vee (x_i' \wedge f[i := 0]) .
   \end{aligned}
   $$
   This is called the **Shannon expansion**.
:::

## 직관

표로 주어진 함수를 식으로 적는 가장 곧은 방법입니다. 스위치가 둘이고 $01$과 $10$에서만 켜지는 전등이라면 "상태가 $01$이거나 $10$이다"라고 말하면 됩니다. "상태가 $01$이다"는 최소항 $x_1' \wedge x_2$이고 "상태가 $10$이다"는 $x_1 \wedge x_2'$이므로
$$
f = (x_1' \wedge x_2) \vee (x_1 \wedge x_2')
$$
입니다. 켜지는 상태를 하나씩 불러 "또는"으로 이은 것이 최소항 표준형입니다.

최대항 표준형은 꺼지는 상태를 하나씩 막습니다. "$00$이 아니고 $11$이 아니다"라고 말하는 것입니다. "$00$이 아니다"는 $x_1 \vee x_2$, "$11$이 아니다"는 $x_1' \vee x_2'$이므로 $f = (x_1 \vee x_2) \wedge (x_1' \vee x_2')$입니다.

같은 함수를 적는 식은 많지만, 최소항만 써서 적는 방법은 (순서와 되풀이를 따지지 않으면) 하나뿐입니다. 그래서 두 식이 같은 함수를 나타내는지 알고 싶으면 둘 다 최소항 표준형으로 고쳐 견주면 됩니다. 표준형이라는 말은 이런 뜻입니다.

(5)는 질문 하나로 경우를 나눕니다. "$i$번째 스위치가 올라가 있는가?" 그렇다면 $f[i := 1]$을, 아니라면 $f[i := 0]$을 보면 됩니다. 두 함수의 값은 $i$번째 스위치에 달려 있지 않으므로 살펴볼 스위치가 하나 줄어듭니다.

최소항 표준형과 최대항 표준형은 명제 논리에서 말하는 논리합 표준형과 논리곱 표준형의 특별한 꼴입니다. 그쪽에서는 항마다 변수가 모두 나오지 않아도 됩니다. 논리곱 표준형은 [[cnf-formula|논리곱 표준형과 그 부호]]에서 절들의 열로 다룹니다.

:::figure{name="minterm-and-maxterm-normal-forms" alt="3변수 불 함수의 표. 점 000부터 111까지 여덟 줄이 있다. 값이 1인 011, 101, 110, 111의 줄에는 최소항이, 값이 0인 000, 001, 010, 100의 줄에는 최대항이 적혀 있고, 아래에 두 표준형이 있다."}
$3$변수 함수의 표입니다. 값이 $1$인 줄에는 그 점의 최소항을(왼쪽 주황 칸), 값이 $0$인 줄에는 최대항을(오른쪽 파랑 칸) 적었습니다. 한 줄에는 둘 가운데 하나만 있으므로 항의 수를 더하면 늘 $8$입니다. 함수 번호를 이진법 여덟 자리로 적으면 위에서부터 읽은 $f(a)$의 값들이 됩니다. 처음의 $23$번은 아래 예시의 다수결이고, $241$번은 $x_1' \vee (x_2 \wedge x_3)$입니다.
:::

## 증명

:::idea
두 함수가 같은지는 점마다 값을 견주면 됩니다. 점 $b$에서 값이 $1$인 최소항은 $m_b$ 하나뿐이므로, 최소항을 묶은 것의 $b$에서의 값은 $m_b$가 들어 있는지로 정해집니다.
:::

:::hint
$S$의 점들의 최소항을 묶은 함수의 점 $b$에서의 값을 먼저 구해 보세요. (1)과 (3)의 앞부분이 함께 나옵니다.
:::

:::hint
(2)는 $f'$에 (1)을 쓰고 여원을 취하면 됩니다.
:::

:::proof
"함수 ($k$)"는 [[boolean-function|불 함수의 불 대수]]의 ($k$)를, "항 ($k$)"는 [[minterm-and-maxterm|최소항과 최대항]]의 ($k$)를 가리킨다. $f^{-1}(\{1\}) = \{a : f(a) = 1\}$이다.

**(가)** $S \subseteq \{0, 1\}^n$이고 $g = \bigvee \{m_a : a \in S\}$이면 $g^{-1}(\{1\}) = S$이다. 점 $b$에서 $g(b) = 1$인 것은 정확히 $m_a(b) = 1$인 $a \in S$가 있을 때이고(함수 (1)의 (ii)), $m_a(b) = 1$인 것은 정확히 $a = b$일 때이므로(항 (2)), $g(b) = 1$인 것은 정확히 $b \in S$일 때이다. $S = \emptyset$이면 $g = 0$이어서 역시 맞다.

**(1)과 (3)의 앞부분의 증명.** 불 함수는 값이 $1$인 점들의 집합으로 정해진다(함수 (3)의 (i)). 그러므로 (가)에 의해 $f = \bigvee \{m_a : a \in S\}$인 것은 정확히 $f^{-1}(\{1\}) = S$일 때이다. 이것이 (3)의 앞부분이고, $S = f^{-1}(\{1\})$로 두면 (1)이다.

**(2)와 (3)의 뒷부분의 증명.** $S \subseteq \{0, 1\}^n$이라 하자. [[order-of-a-boolean-algebra|불 대수의 순서]]의 (5)의 (iv)와 항 (3)에 의해
$$
\begin{aligned}
&\Bigl(\bigwedge \{M_a : a \in S\}\Bigr)' \\
&\qquad = \bigvee \{M_a' : a \in S\} \\
&\qquad = \bigvee \{m_a : a \in S\}
\end{aligned}
$$
이다. 여원의 여원은 자기 자신이므로([[laws-of-boolean-algebra|불 대수의 법칙]]의 (5)) $f = \bigwedge \{M_a : a \in S\}$인 것은 정확히 $f' = \bigvee \{m_a : a \in S\}$일 때이고, 앞부분을 $f'$에 쓰면 이것은 정확히 $S = \{a : f'(a) = 1\} = \{a : f(a) = 0\}$일 때이다. 이것이 (3)의 뒷부분이고, $S = \{a : f(a) = 0\}$으로 두면 (2)이다.

**(4)의 증명.** 서로 다른 점의 최소항은 서로 다르고 최대항도 그러하므로(항 (4)) 두 수는 $|\{a : f(a) = 1\}|$과 $|\{a : f(a) = 0\}|$이다. 둘째 집합은 첫째 집합의 여집합이고 점은 모두 $2^n$개이므로(함수 (2)) 합은 $2^n$이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)).

**(5)의 증명.** 점 $a$와 $b$의 항이 $i$번째 말고는 모두 같으면 $a[i := c] = b[i := c]$이므로 $f[i := c](a) = f[i := c](b)$이다. 등식의 오른쪽의 점 $a$에서의 값을 구한다. $a_i = 1$이면 $a[i := 1] = a$이고 $x_i(a) = 1$, $x_i'(a) = 0$이므로 값은
$$
\begin{aligned}
&(1 \wedge f(a)) \vee (0 \wedge f(a[i := 0])) \\
&\qquad = f(a) \vee 0 = f(a)
\end{aligned}
$$
이다. $a_i = 0$이면 $a[i := 0] = a$이고 $x_i(a) = 0$, $x_i'(a) = 1$이므로 값은
$$
\begin{aligned}
&(0 \wedge f(a[i := 1])) \vee (1 \wedge f(a)) \\
&\qquad = 0 \vee f(a) = f(a)
\end{aligned}
$$
이다. 모든 점에서 값이 같으므로 두 함수는 같다.
:::

## 예시와 반례

:::example[세 사람의 다수결]
세 사람이 찬성($1$)이나 반대($0$)를 누르고, 찬성이 둘 이상이면 통과($1$)입니다. 값이 $1$인 점은 $011$, $101$, $110$, $111$이고 값이 $0$인 점은 $000$, $001$, $010$, $100$입니다. 최소항 표준형은
$$
\begin{aligned}
f = {}&(x_1' \wedge x_2 \wedge x_3) \\
&\vee (x_1 \wedge x_2' \wedge x_3) \\
&\vee (x_1 \wedge x_2 \wedge x_3') \\
&\vee (x_1 \wedge x_2 \wedge x_3)
\end{aligned}
$$
이고, 최대항 표준형은
$$
\begin{aligned}
f = {}&(x_1 \vee x_2 \vee x_3) \\
&\wedge (x_1 \vee x_2 \vee x_3') \\
&\wedge (x_1 \vee x_2' \vee x_3) \\
&\wedge (x_1' \vee x_2 \vee x_3)
\end{aligned}
$$
입니다. 항의 수는 $4 + 4 = 2^3$입니다.

같은 함수를 $(x_1 \wedge x_2) \vee (x_1 \wedge x_3) \vee (x_2 \wedge x_3)$으로 더 짧게 적을 수도 있습니다. "어느 두 사람이 찬성했다"는 뜻입니다. 표준형은 반드시 있고 하나로 정해지지만 가장 짧은 식이라는 보장은 없습니다.
:::

:::example[식에서 두 표준형과 섀넌 전개 구하기]
$f = x_1' \vee (x_2 \wedge x_3) \in \mathrm{BF}_3$이라 합시다. $x_1 = 0$인 네 점 $000$, $001$, $010$, $011$에서는 값이 $1$입니다. $x_1 = 1$인 점에서는 $x_2 \wedge x_3$의 값이므로 $111$에서 $1$, $100$, $101$, $110$에서 $0$입니다. 따라서
$$
\begin{aligned}
f &= m_{000} \vee m_{001} \vee m_{010} \\
&\qquad \vee m_{011} \vee m_{111} \\
&= M_{100} \wedge M_{101} \wedge M_{110}
\end{aligned}
$$
입니다. 값이 $0$인 점이 더 적어서 최대항 표준형이 더 짧습니다. 풀어 적으면 $(x_1' \vee x_2 \vee x_3) \wedge (x_1' \vee x_2 \vee x_3') \wedge (x_1' \vee x_2' \vee x_3)$입니다.

첫째 변수로 나누면 $f[1 := 1] = x_2 \wedge x_3$이고 $f[1 := 0] = 1$이므로 섀넌 전개는 $f = (x_1 \wedge (x_2 \wedge x_3)) \vee (x_1' \wedge 1)$입니다. 처음 식과 모양은 다르지만 같은 함수입니다.
:::

:::counterexample[최소항이 아닌 항을 섞어 적은 두 식]
(3)은 묶는 항이 모두 최소항일 때의 말입니다. $\mathrm{BF}_2$에서 $x_1 \vee x_2$와 $x_1 \vee (x_1' \wedge x_2)$는 묶은 항이 서로 다르지만 같은 함수입니다. 둘 다 $00$에서만 $0$입니다. 첫 식의 두 항은 모두 변수가 하나씩 빠져 있어 최소항이 아니고, 둘째 식의 $x_1$도 그렇습니다. 최소항만 쓰면 이 함수를 적는 방법은 $m_{01} \vee m_{10} \vee m_{11}$ 하나입니다.
:::

:::counterexample[값이 0인 점으로 최소항을 모으면]
표에서 값이 $0$인 줄을 골라 최소항을 묶으면 $f$가 아니라 $f'$의 최소항 표준형이 나옵니다. 위의 다수결에서 $m_{000} \vee m_{001} \vee m_{010} \vee m_{100}$은 "찬성이 하나 이하"입니다. 값이 $0$인 점을 쓰려면 최소항이 아니라 최대항을 쓰고, $\vee$가 아니라 $\wedge$로 묶어야 합니다.
:::

## 확인 질문

:::check[$f$와 $g$의 최소항 표준형을 알 때 $f \vee g$와 $f \wedge g$의 최소항 표준형은 어떻게 적을까요?]
$f \vee g$에는 둘 가운데 적어도 한쪽에 나오는 최소항을, $f \wedge g$에는 양쪽에 모두 나오는 최소항을 묶습니다. 값이 $1$인 점들의 집합이 합집합과 교집합이 되기 때문입니다([[boolean-function|불 함수의 불 대수]]의 (3)의 (ii)). 이를테면 $f = m_{00} \vee m_{01}$, $g = m_{01} \vee m_{11}$이면 $f \vee g = m_{00} \vee m_{01} \vee m_{11}$이고 $f \wedge g = m_{01}$입니다.
:::

:::check[3변수 불 함수 $f$의 값은 $1$의 개수가 홀수인 점에서 $1$, 짝수인 점에서 $0$입니다. $f[1 := 0]$과 $f[1 := 1]$은 어떤 관계일까요?]
서로 여원입니다. 첫째 항을 $0$에서 $1$로 바꾸면 $1$의 개수가 하나 늘어 홀짝이 바뀌므로 $f[1 := 1](a) = f[1 := 0](a)'$입니다. $g = f[1 := 0]$이라 하면 섀넌 전개는 $f = (x_1 \wedge g') \vee (x_1' \wedge g)$입니다.
:::
