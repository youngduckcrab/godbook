---
written_by: Claude
status: reviewed
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.4절 연습문제, S134.xml:172 — 문제 '부분 불 대수와 분할'과 같은 발상(한 집합의 부분집합 몇 개로 된 불 대수를 만든다)"
added: 2027-01-02
---

:::exercise[30의 약수에서 식과 방정식]
불 대수 $\operatorname{Div}(30)$([[boolean-algebra-examples|불 대수의 예]]의 (5))에서 $a = 6$, $b = 15$라 하자.

1. $(a \wedge b') \vee (a' \wedge b)$와 $(a \vee b) \wedge (a \wedge b)'$을 계산하라.
2. 1의 답을 원자들의 상한으로 나타내라.
3. $6 \vee x = 30$이고 $6 \wedge x = 2$인 $x \in \operatorname{Div}(30)$을 모두 구하라.
:::

:::solution
**1.** $a' = 30/6 = 5$이고 $b' = 30/15 = 2$이다. $a \wedge b' = \gcd(6, 2) = 2$, $a' \wedge b = \gcd(5, 15) = 5$이고, $2$와 $5$를 모두 약수로 갖는 가장 작은 $30$의 약수는 $10$이므로 첫째 식은 $10$이다. 한편 $a \vee b = 30$, $a \wedge b = 3$, $3' = 10$이므로 둘째 식은 $\gcd(30, 10) = 10$이다.

**2.** $\operatorname{Div}(30)$의 원자는 $2$, $3$, $5$이고([[atom-of-a-boolean-algebra|불 대수의 원자]]의 (6)의 (iii)) 그 가운데 $10$을 나누는 것은 $2$와 $5$이다. [[structure-of-finite-boolean-algebras|유한 불 대수의 구조 정리]]의 (2)에 의해 $10 = 2 \vee 5$이고, 원자들의 상한으로 쓰는 다른 방법은 없다.

**3.** $x = 10$은 $6 \vee 10 = 30$, $\gcd(6, 10) = 2$이므로 두 조건을 만족한다. $x$가 두 조건을 만족하면 $x \vee 6 = 10 \vee 6$이고 $x \wedge 6 = 10 \wedge 6$이므로 [[laws-of-boolean-algebra|불 대수의 법칙]]의 (7)에 의해 $x = 10$이다. 답은 $10$ 하나이다.
:::

:::exercise[두 원소가 다른 만큼을 재는 식]
$B$가 불 대수일 때 $a, b \in B$에 대하여 $a \oplus b = (a \wedge b') \vee (a' \wedge b)$라 하자.

1. $a \oplus b = (a \vee b) \wedge (a \wedge b)'$임을 보여라.
2. $a \oplus b = 0$인 것은 정확히 $a = b$일 때임을 보여라.
3. $a, b, c, d \in B$라 하자. "$a = b$이고 $c = d$"인 것은 정확히 $(a \oplus b) \vee (c \oplus d) = 0$일 때임을 보여라.
:::

:::solution
**1.** [[laws-of-boolean-algebra|불 대수의 법칙]]의 (6)에 의해 $(a \wedge b)' = a' \vee b'$이다. [[boolean-algebra|불 대수]]의 (B3)을 거듭 쓰고 (B1), (B5), (B4)로 정리하면
$$
\begin{aligned}
&(a \vee b) \wedge (a' \vee b') \\
&\quad = \bigl((a \vee b) \wedge a'\bigr) \vee \bigl((a \vee b) \wedge b'\bigr) \\
&\quad = \bigl((a \wedge a') \vee (b \wedge a')\bigr) \\
&\qquad \vee \bigl((a \wedge b') \vee (b \wedge b')\bigr) \\
&\quad = (b \wedge a') \vee (a \wedge b') \\
&\quad = a \oplus b
\end{aligned}
$$
이다.

**2.** $a = b$이면 $a \wedge b' = a \wedge a' = 0$이고 $a' \wedge b = a' \wedge a = 0$이므로 $a \oplus b = 0 \vee 0 = 0$이다.

거꾸로 $a \oplus b = 0$이라 하자. [[order-of-a-boolean-algebra|불 대수의 순서]]의 (3)에 의해 $a \wedge b'$과 $a' \wedge b$는 모두 $a \oplus b = 0$보다 작거나 같고, $0$은 최소 원소이므로 둘 다 $0$이다. 같은 항목의 (1)에 의해 $a \wedge b' = 0$은 $a \le b$와 같고 $b \wedge a' = 0$은 $b \le a$와 같다. $\le$는 부분순서이므로 $a = b$이다.

**3.** 불 대수의 순서의 (3)에 의해 $p \vee q = 0$인 것은 정확히 $p = 0$이고 $q = 0$일 때이다($p, q \le p \vee q$이고, 거꾸로 $0 \vee 0 = 0$이다). $p = a \oplus b$, $q = c \oplus d$로 두고 2를 쓰면 된다. 등식 두 개를 등식 하나로 합친 것이다.
:::

:::exercise[빼도 되는 항]
$B$가 불 대수이고 $a, b, c \in B$라 하자.

1. $(a \wedge b) \vee (a' \wedge c) \vee (b \wedge c) = (a \wedge b) \vee (a' \wedge c)$임을 보여라.
2. 1에서 쌍대 원리로 얻는 등식을 적어라.
3. $(a \vee b) \wedge (a' \vee c) = (a \wedge c) \vee (a' \wedge b)$임을 보여라.
4. $(a \wedge b) \vee (b \wedge c) \vee (c \wedge a)$에서는 $b \wedge c$를 뺄 수 없음을 $\{0, 1\}$의 예로 보여라.
:::

:::solution
**1.** [[laws-of-boolean-algebra|불 대수의 법칙]]의 (9)에 의해
$$
\begin{aligned}
b \wedge c = {}&(b \wedge c \wedge a) \\
&\vee (b \wedge c \wedge a')
\end{aligned}
$$
이다. 이것을 왼쪽에 넣고 (B1)과 (B2)로 순서를 바꾸면 왼쪽은
$$
\begin{aligned}
&\bigl((a \wedge b) \vee ((a \wedge b) \wedge c)\bigr) \\
&\quad \vee \bigl((a' \wedge c) \vee ((a' \wedge c) \wedge b)\bigr)
\end{aligned}
$$
이다. 불 대수의 법칙의 (3)에 의해 앞의 큰 괄호는 $a \wedge b$이고 뒤의 큰 괄호는 $a' \wedge c$이다.

**2.** 1은 모든 불 대수의 모든 원소에서 성립하므로 [[duality-in-boolean-algebras|쌍대 원리]]의 (3)에 의해
$$
\begin{aligned}
&(a \vee b) \wedge (a' \vee c) \wedge (b \vee c) \\
&\quad = (a \vee b) \wedge (a' \vee c)
\end{aligned}
$$
도 모든 불 대수의 모든 원소에서 성립한다.

**3.** 왼쪽을 (B3)으로 펼치면 $(a \wedge a') \vee (a \wedge c) \vee (b \wedge a') \vee (b \wedge c)$이다. $a \wedge a' = 0$이므로 이것은
$$
(a \wedge c) \vee (a' \wedge b) \vee (b \wedge c)
$$
이다. 1에서 $b$와 $c$의 자리를 맞바꾸면 $(a \wedge c) \vee (a' \wedge b) \vee (c \wedge b) = (a \wedge c) \vee (a' \wedge b)$이므로 주장이 나온다.

**4.** $a = 0$, $b = c = 1$이면 $a \wedge b = 0$, $b \wedge c = 1$, $c \wedge a = 0$이므로 식의 값은 $1$이지만, $b \wedge c$를 빼면 $0$이다. 1에서는 둘째 항이 $c \wedge a$가 아니라 $a' \wedge c$여서, $b = c = 1$이면 $a$가 무엇이든 앞의 두 항 가운데 하나가 $1$이 된다.
:::

:::exercise[모르는 원소가 하나인 방정식]
$B$가 불 대수이고 $a, b \in B$라 하자.

1. $a \vee x = b$인 $x \in B$가 있는 것은 정확히 $a \le b$일 때임을 보여라.
2. $a \le b$라 하자. $a \vee x = b$인 것은 정확히 $b \wedge a' \le x \le b$일 때임을 보여라.
3. $\mathscr{P}(\{1, 2, 3, 4, 5\})$에서 $\{1, 2\} \cup S = \{1, 2, 3, 4\}$인 $S$는 몇 개인가?
:::

:::solution
아래에서 "순서의 (k)"는 [[order-of-a-boolean-algebra|불 대수의 순서]]의 (k)이다.

**1.** $a \vee x = b$이면 순서의 (3)에 의해 $a \le a \vee x = b$이다. 거꾸로 $a \le b$이면 정의에 의해 $a \vee b = b$이므로 $x = b$가 답의 하나이다.

**2.** $a \vee x = b$라 하자. 순서의 (3)에 의해 $x \le b$이다. 또 (B3)과 (B5)에 의해
$$
\begin{aligned}
b \wedge a' &= (a \vee x) \wedge a' \\
&= (a \wedge a') \vee (x \wedge a') \\
&= x \wedge a' \le x
\end{aligned}
$$
이다.

거꾸로 $b \wedge a' \le x \le b$라 하자. $a \le b$이고 $x \le b$이므로 순서의 (3)에 의해 $a \vee x \le b$이다. 또 순서의 (4)의 (ii)와 [[laws-of-boolean-algebra|불 대수의 법칙]]의 (8)에 의해
$$
\begin{aligned}
a \vee x &\ge a \vee (a' \wedge b) \\
&= a \vee b = b
\end{aligned}
$$
이다. $\le$는 부분순서이므로 $a \vee x = b$이다.

**3.** 2에 의해 $\{3, 4\} \subseteq S \subseteq \{1, 2, 3, 4\}$인 $S$를 세면 된다. $S$는 $\{3, 4\}$에 $\{1, 2\}$의 부분집합을 더한 것이므로 $2^2 = 4$개, 곧 $\{3, 4\}$, $\{1, 3, 4\}$, $\{2, 3, 4\}$, $\{1, 2, 3, 4\}$이다.
:::

:::exercise[여원을 확인하지 않아도 될 때]
$B$, $C$가 불 대수이고 $f : B \to C$가 함수라 하자.

1. $f$가 모든 $a, b \in B$에서 $f(a \vee b) = f(a) \vee f(b)$, $f(a \wedge b) = f(a) \wedge f(b)$를 만족하고 $f(0) = 0$, $f(1) = 1$이면 준동형임을 보여라.
2. 1에서 $f(0) = 0$, $f(1) = 1$ 대신 $f : B \to C$가 전사라고 가정해도 준동형임을 보여라.
3. $f$가 $\wedge$를 지키고 $f(0) = 0$, $f(1) = 1$이며 $a \le b$일 때마다 $f(a) \le f(b)$이지만 준동형이 아닌 예를 $B = \mathscr{P}(\{1, 2\})$, $C = \{0, 1\}$에서 찾아라.
:::

:::solution
**1.** [[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 정의에서 남은 것은 $f(a') = f(a)'$이다. $a \in B$이면
$$
\begin{aligned}
f(a) \vee f(a') &= f(a \vee a') \\
&= f(1) = 1, \\
f(a) \wedge f(a') &= f(a \wedge a') \\
&= f(0) = 0
\end{aligned}
$$
이므로 [[laws-of-boolean-algebra|불 대수의 법칙]]의 (4)에 의해 $f(a') = f(a)'$이다.

**2.** $f(0) = 0$과 $f(1) = 1$을 보이면 1에서 나온다. $f$가 전사이므로 $f(b) = 0$인 $b \in B$가 있다. $f(0) = f(0 \wedge b) = f(0) \wedge 0 = 0$이다(불 대수의 법칙의 (2)). 또 $f(c) = 1$인 $c \in B$가 있고 $f(1) = f(1 \vee c) = f(1) \vee 1 = 1$이다.

**3.** $S \subseteq \{1, 2\}$에 대하여 $S = \{1, 2\}$이면 $f(S) = 1$, 아니면 $f(S) = 0$으로 정한다. $f(\emptyset) = 0$이고 $f(\{1, 2\}) = 1$이다. $S \cap T = \{1, 2\}$인 것은 정확히 $S$와 $T$가 모두 $\{1, 2\}$일 때이므로 $f(S \cap T) = f(S) \wedge f(T)$이다. $S \subseteq T$이고 $f(S) = 1$이면 $S = \{1, 2\}$이므로 $T = \{1, 2\}$이고 $f(T) = 1$이다. 곧 순서도 지킨다. 그러나 $f(\{1\} \cup \{2\}) = 1$이고 $f(\{1\}) \vee f(\{2\}) = 0$이므로 $f$는 준동형이 아니다.
:::

:::exercise[한 원소 아래에 있는 것만 모은 불 대수]
$B$가 불 대수이고 $a \in B$라 하자. $I_a = \{x \in B : x \le a\}$로 두고, $x \in I_a$에 대하여 $x^{\ast} = a \wedge x'$이라 하자.

1. $I_a$는 $B$의 $\vee$, $\wedge$와 여원 $x^{\ast}$, 그리고 $0$과 $a$로 불 대수임을 보여라. 곧 $I_a$의 $1$은 $a$이다.
2. $I_a$의 원자는 정확히 $p \le a$인 $B$의 원자 $p$임을 보여라.
3. $B$가 유한집합이고 $p \le a$인 $B$의 원자가 $k$개이면 $|I_a| = 2^k$임을 보여라.
4. $I_a$가 $B$의 부분 불 대수인 것은 언제인가?
:::

:::solution
**1.** $x, y \in I_a$이면 [[order-of-a-boolean-algebra|불 대수의 순서]]의 (3)에 의해 $x \vee y \le a$이고 $x \wedge y \le x \le a$이며 $a \wedge x' \le a$이다. $0 \le a$이고 $a \le a$이다. 그러므로 두 연산과 $x^{\ast}$은 $I_a$ 안에서 정해지고 $0, a \in I_a$이다.

[[boolean-algebra|불 대수]]의 (B1)–(B3)은 $B$의 모든 원소에서 성립하므로 $I_a$에서도 성립한다. (B4)에서 $x \vee 0 = x$는 $B$의 것이고, $x \wedge a = x$는 $x \le a$와 같은 조건이다(불 대수의 순서의 (1)). (B5)는
$$
\begin{aligned}
x \vee (a \wedge x') &= (x \vee a) \wedge (x \vee x') \\
&= a \wedge 1 = a, \\
x \wedge (a \wedge x') &= a \wedge (x \wedge x') \\
&= a \wedge 0 = 0
\end{aligned}
$$
이다.

**2.** $I_a$의 순서는 $B$와 같은 연산 $\vee$로 정하므로 $B$의 순서를 $I_a$로 제한한 것이다. $p \in I_a$이고 $p \ne 0$이라 하자. $c \in B$이고 $c \le p$이면 $c \le p \le a$이므로 $c \in I_a$이다. 따라서 "$c \le p$인 모든 $c \in B$에서 $c = 0$이거나 $c = p$"와 "$c \le p$인 모든 $c \in I_a$에서 $c = 0$이거나 $c = p$"는 같은 조건이다. 곧 $I_a$의 원소 $p$가 $I_a$의 [[atom-of-a-boolean-algebra|원자]]인 것은 정확히 $B$의 원자일 때이다.

**3.** $B$가 유한집합이므로 $I_a$도 유한집합이고, 2에 의해 $I_a$의 원자는 $k$개이다. [[structure-of-finite-boolean-algebras|유한 불 대수의 구조 정리]]의 (3)을 불 대수 $I_a$에 쓰면 $|I_a| = 2^k$이다.

**4.** 정확히 $a = 1$일 때이다. 부분 불 대수는 $B$의 $1$을 원소로 가지므로 $1 \le a$이고, $1$은 최대 원소이므로 $a = 1$이다. 거꾸로 $a = 1$이면 $I_a = B$이고 $x^{\ast} = 1 \wedge x' = x'$이므로 부분 불 대수이다. $a \ne 1$이면 $I_a$는 그 자체로 불 대수이지만 $1$과 여원이 $B$의 것과 다르다.
:::

:::exercise[0과 1로 가는 준동형과 원자]
$B$가 불 대수이고 유한집합이라 하자.

1. $p$가 $B$의 원자일 때, $p \le b$이면 $f_p(b) = 1$, 아니면 $f_p(b) = 0$으로 정한 $f_p : B \to \{0, 1\}$은 준동형임을 보여라.
2. 모든 준동형 $f : B \to \{0, 1\}$에 대하여 $f = f_p$인 원자 $p$가 정확히 하나 있음을 보여라.
3. $n \ge 0$일 때 $\{0, 1\}^n$에서 $\{0, 1\}$로의 준동형을 모두 구하라.
:::

:::solution
**1.** [[atom-of-a-boolean-algebra|불 대수의 원자]]의 (2)에 의해 $p \le a \vee b$인 것은 정확히 $p \le a$이거나 $p \le b$일 때이고, $p \le b'$인 것은 정확히 $p \le b$가 성립하지 않을 때이다. 따라서 $f_p(a \vee b) = f_p(a) \vee f_p(b)$이고 $f_p(b') = f_p(b)'$이다. [[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 (2)에 의해 $f_p$는 준동형이다.

**2.** $f$가 준동형이라 하자. 먼저 $f(p) = 1$인 원자 $p$가 있음을 보인다. 모든 원자에서 $f(p) = 0$이라 하자. [[structure-of-finite-boolean-algebras|유한 불 대수의 구조 정리]]의 (2)에 의해 $1$은 원자 전체의 상한이다. 원자를 $p_1, \dots, p_m$으로 늘어놓으면 [[order-of-a-boolean-algebra|불 대수의 순서]]의 (5)의 (i)과 (ii)에 의해 $1 = 0 \vee p_1 \vee \cdots \vee p_m$이다($m = 0$이면 $1 = 0$). 그러면 $f(1) = f(0) \vee f(p_1) \vee \cdots \vee f(p_m) = 0$이 되어 $f(1) = 1$과 어긋난다.

$f(p) = 1$인 원자 $p$를 잡고 $f = f_p$임을 보인다. $b \in B$라 하자. $p \le b$이면 불 대수의 준동형과 동형의 (3)의 (i)에 의해 $1 = f(p) \le f(b)$이므로 $f(b) = 1$이다. $p \le b$가 아니면 원자 항목의 (2)의 (iii)에 의해 $p \le b'$이고, 방금 보인 것에 의해 $f(b') = 1$이므로 $f(b) = 0$이다($f(b)' = f(b') = 1$).

이제 하나뿐임을 보인다. $p$, $q$가 서로 다른 원자이면 원자 항목의 (3)에 의해 $q \le p$가 아니므로 $f_p(p) = 1$이고 $f_q(p) = 0$이다. 곧 $f_p \ne f_q$이다.

**3.** 원자 항목의 (6)의 (ii)에 의해 $\{0, 1\}^n$의 원자는 $1 \le i \le n$인 $i$마다 $i$번째 자리만 $1$인 열 $e_i$이다. $e_i \le b$인 것은 정확히 $b$의 $i$번째 자리가 $1$일 때이므로 $f_{e_i}$는 $i$번째 자리의 값을 읽는 함수이다. 2에 의해 준동형은 이 $n$개뿐이다. $n = 0$이면 하나도 없다.
:::

:::exercise[부분 불 대수와 분할]
$X$가 원소를 $n$개 갖는 집합이라 하자($n \ge 0$). $X$의 분할 $\mathcal{S}$에 대하여
$$
C_{\mathcal{S}} = \Bigl\{\bigcup \mathcal{T} : \mathcal{T} \subseteq \mathcal{S}\Bigr\}
$$
라 하자.

1. $C_{\mathcal{S}}$는 $\mathscr{P}(X)$의 부분 불 대수이고 그 원자 전체의 집합은 $\mathcal{S}$임을 보여라.
2. $C$가 $\mathscr{P}(X)$의 부분 불 대수이면 $\operatorname{At}(C)$는 $X$의 분할이고 $C = C_{\operatorname{At}(C)}$임을 보여라.
3. $\mathscr{P}(X)$의 부분 불 대수는 몇 개인가? $n = 4$일 때의 값을 구하라.
:::

:::solution
**1.** $\mathcal{T}, \mathcal{T}' \subseteq \mathcal{S}$라 하자. $X$의 원소마다 그것이 든 $\mathcal{S}$의 조각이 정확히 하나 있고, $x \in \bigcup \mathcal{T}$인 것은 정확히 $x$가 든 조각이 $\mathcal{T}$의 원소일 때이다. 이것에서
$$
\begin{aligned}
\bigcup \mathcal{T} \cup \bigcup \mathcal{T}' &= \bigcup (\mathcal{T} \cup \mathcal{T}'), \\
\bigcup \mathcal{T} \cap \bigcup \mathcal{T}' &= \bigcup (\mathcal{T} \cap \mathcal{T}'), \\
X - \bigcup \mathcal{T} &= \bigcup (\mathcal{S} - \mathcal{T})
\end{aligned}
$$
를 얻는다. 또 $\emptyset = \bigcup \emptyset$이고 $X = \bigcup \mathcal{S}$이다. [[boolean-algebra-examples|불 대수의 예]]의 (3)에 의해 $C_{\mathcal{S}}$는 부분 불 대수이다.

$Y \in \mathcal{S}$라 하자. $Y = \bigcup \{Y\} \in C_{\mathcal{S}}$이고 $Y \ne \emptyset$이다. $\bigcup \mathcal{T} \subseteq Y$이면 $\mathcal{T}$의 조각은 모두 $Y$와 만나므로 $\mathcal{T} \subseteq \{Y\}$이고, $\bigcup \mathcal{T}$는 $\emptyset$이거나 $Y$이다. 따라서 $Y$는 [[atom-of-a-boolean-algebra|원자]]이다. 거꾸로 $\bigcup \mathcal{T}$가 원자이면 공집합이 아니므로 $Y \in \mathcal{T}$가 있고, $Y \subseteq \bigcup \mathcal{T}$이며 $Y \ne \emptyset$이므로 $\bigcup \mathcal{T} = Y \in \mathcal{S}$이다.

**2.** $\mathscr{P}(X)$가 유한집합이므로 $C$는 유한 불 대수이다. 먼저 $\mathcal{T} \subseteq C$이면 $C$에서의 상한 $\bigvee \mathcal{T}$가 합집합 $\bigcup \mathcal{T}$임을 본다. $\mathcal{T}$는 유한집합이고 $C$는 $\emptyset$을 가지며 두 집합의 합집합에 닫혀 있으므로 $\bigcup \mathcal{T} \in C$이다. $C$의 순서는 $\subseteq$이고 $\bigcup \mathcal{T}$는 $\mathcal{T}$의 모든 원소를 포함하는 집합 가운데 가장 작으므로 그것이 $C$에서의 상한이다.

[[structure-of-finite-boolean-algebras|유한 불 대수의 구조 정리]]의 (2)에 의해 $C$의 모든 원소는 원자들의 상한, 곧 합집합이다. 거꾸로 원자들의 합집합은 모두 $C$에 속한다. 따라서 $C = \{\bigcup \mathcal{T} : \mathcal{T} \subseteq \operatorname{At}(C)\}$이다.

$\operatorname{At}(C)$가 분할임을 확인한다. 원자는 $0 = \emptyset$이 아닌 $X$의 부분집합이다. 서로 다른 두 원자의 교집합은 불 대수의 원자의 (3)에 의해 $\emptyset$이다. $X = 1$은 $C$의 원소이므로 원자들의 합집합이고, $X$의 모든 원소는 어떤 원자에 속한다. 그러므로 $\operatorname{At}(C)$는 $X$의 [[partition|분할]]이고 $C = C_{\operatorname{At}(C)}$이다.

**3.** 1에 의해 $\operatorname{At}(C_{\mathcal{S}}) = \mathcal{S}$이고 2에 의해 $C_{\operatorname{At}(C)} = C$이므로, 분할에 부분 불 대수를 대응시키는 것과 부분 불 대수에 그 원자의 집합을 대응시키는 것은 서로 역이다. 따라서 부분 불 대수의 개수는 원소가 $n$개인 집합의 분할의 개수, 곧 [[bell-number|벨 수]]의 (1)의 $\operatorname{Bell}(n)$이다. $n = 4$이면 $\operatorname{Bell}(4) = 15$개이다. $n = 0$이면 $\mathscr{P}(\emptyset) = \{\emptyset\}$ 자신 하나이고 $\operatorname{Bell}(0) = 1$이다.
:::
