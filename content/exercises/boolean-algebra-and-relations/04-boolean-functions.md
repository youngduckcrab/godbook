---
written_by: Claude
status: reviewed
sources:
  - ref: barak-introduction-tcs
    loc: "lec_03_computation.md:1152 (#andorex) — 문제 '부정 없이 만들 수 있는 함수'의 3과 겹치는 내용(AND, OR과 상수로 계산하는 함수는 단조이다. 문제 3은 거꾸로 상수함수가 아닌 단조인 함수가 모두 만들어진다는 것까지 묻는다)"
added: 2027-01-02
---

:::exercise[표에서 두 표준형과 섀넌 전개로]
$f = (x_1 \wedge x_3) \vee (x_2' \wedge x_3') \in \mathrm{BF}_3$이라 하자.

1. $f$의 값이 $1$인 점을 모두 구하고, 최소항 표준형과 최대항 표준형을 적어라.
2. $f[3 := 1]$과 $f[3 := 0]$을 구하고, 셋째 변수에 대한 섀넌 전개를 적어라.
3. $f'$의 최소항 표준형에서 묶는 최소항은 몇 개인가?
:::

:::solution
**1.** $f(a) = 1$인 것은 $a_1 = a_3 = 1$이거나 $a_2 = a_3 = 0$일 때이다. 앞의 조건을 만족하는 점은 $101$, $111$이고 뒤의 조건을 만족하는 점은 $000$, $100$이다. 나머지 네 점 $001$, $010$, $011$, $110$에서는 값이 $0$이다. [[minterm-and-maxterm-normal-forms|최소항 표준형과 최대항 표준형]]의 (1)에 의해
$$
\begin{aligned}
f = {}&(x_1' \wedge x_2' \wedge x_3') \\
&\vee (x_1 \wedge x_2' \wedge x_3') \\
&\vee (x_1 \wedge x_2' \wedge x_3) \\
&\vee (x_1 \wedge x_2 \wedge x_3)
\end{aligned}
$$
이고, (2)에 의해
$$
\begin{aligned}
f = {}&(x_1 \vee x_2 \vee x_3') \\
&\wedge (x_1 \vee x_2' \vee x_3) \\
&\wedge (x_1 \vee x_2' \vee x_3') \\
&\wedge (x_1' \vee x_2' \vee x_3)
\end{aligned}
$$
이다. 최대항에서는 점의 항이 $0$인 자리에 변수를 그대로 쓴다.

**2.** 점 $a$에서 $f[3 := 1](a) = f(a_1, a_2, 1) = (a_1 \wedge 1) \vee (a_2' \wedge 0) = a_1$이고 $f[3 := 0](a) = f(a_1, a_2, 0) = (a_1 \wedge 0) \vee (a_2' \wedge 1) = a_2'$이다. 그래서 $f[3 := 1] = x_1$, $f[3 := 0] = x_2'$이고, 최소항 표준형과 최대항 표준형의 (5)의 섀넌 전개는 $f = (x_3 \wedge x_1) \vee (x_3' \wedge x_2')$이다. 처음에 준 식과 같다.

**3.** $f'$의 값이 $1$인 점은 $f$의 값이 $0$인 네 점이므로 $4$개이다.
:::

:::exercise[조건에 맞는 불 함수의 개수]
1. $x_1 \wedge x_2 \le f \le x_1 \vee x_2$인 $f \in \mathrm{BF}_3$은 몇 개인가?
2. $n \ge 2$라 하자. 모든 점 $a$에서 $f(a^{(n)}) = f(a)$인 $f \in \mathrm{BF}_n$은 몇 개인가? 여기서 $a^{(n)}$은 $a$의 $n$번째 항만 뒤집은 점이다.
3. $n \ge 1$이라 하자. [[incomplete-sets-of-boolean-operations|완전하지 않은 연산의 집합]]의 뜻으로 아핀인 $f \in \mathrm{BF}_n$은 정확히 $2^{n+1}$개임을 보여라.
:::

:::solution
**1.** [[boolean-function|불 함수의 불 대수]]의 (1)의 (i)에 의해 조건은, $a_1 = a_2 = 1$인 점에서 $f(a) = 1$이고 $a_1 = a_2 = 0$인 점에서 $f(a) = 0$이라는 것이다. 앞의 점은 $110$, $111$이고 뒤의 점은 $000$, $001$이다. 남은 네 점 $010$, $011$, $100$, $101$에서는 값이 아무것이나 되므로, 불 함수의 불 대수의 (3)의 (i)에 의해 답은 네 점의 집합의 부분집합의 수 $2^4 = 16$이다.

**2.** 조건을 만족하는 $f$에 $g(b) = f(b_1, \dots, b_{n-1}, 0)$인 $g \in \mathrm{BF}_{n-1}$을 대응시킨다. $f(b_1, \dots, b_{n-1}, 1)$도 조건에 의해 $g(b)$이므로 $f$는 $g$로 정해진다. 거꾸로 $g \in \mathrm{BF}_{n-1}$이 주어지면 $f(a) = g(a_1, \dots, a_{n-1})$은 조건을 만족하고 $g$에 대응한다. 그래서 이 대응은 전단사이고, 불 함수의 불 대수의 (2)에 의해 답은 $2^{2^{n-1}}$이다.

**3.** 아핀인 함수는 $T \subseteq \{1, \dots, n\}$과 $c \in \{0, 1\}$로 정해진다. $T$를 고르는 방법이 [[number-of-functions|함수의 개수]]의 (5)에 의해 $2^n$가지, $c$를 고르는 방법이 $2$가지이므로, 서로 다른 쌍 $(T, c)$가 서로 다른 함수를 준다는 것을 보이면 된다.

$g$가 $T$와 $c$로 정한 함수라 하자. 점 $(0, \dots, 0)$에서는 $a_i = 1$인 $i \in T$가 없고 $0$은 짝수이므로 $g(0, \dots, 0) = c$이다. $i$번째 항만 $1$인 점을 $e_i$라 하면, $a_j = 1$인 $j \in T$의 개수는 $i \in T$일 때 $1$이고 아닐 때 $0$이다. 그래서 $i \in T$인 것은 정확히 $g(e_i) \ne g(0, \dots, 0)$일 때이다. 곧 $c$와 $T$가 모두 $g$의 값에서 읽히고, 아핀인 함수는 $2^n \cdot 2 = 2^{n+1}$개이다.
:::

:::exercise[1이 꼭 하나일 때만 참인 연산]
$E \in \mathrm{BF}_3$을 세 값 가운데 $1$이 꼭 하나일 때만 값이 $1$인 함수라 하자.

1. $\{E\}$는 완전하지 않음을 보여라.
2. $E(x_1, x_1, x_1)$, $E(x_1, x_1, x_2)$를 구하고, $[\{E\}]_2$가 정확히 $0$을 지키는 $\mathrm{BF}_2$의 원소 전체임을 보여라.
3. $\{E, \mathrm{ONE}\}$과 $\{E, \mathrm{NOT}\}$은 완전하고 $\{E, \mathrm{AND}\}$는 완전하지 않음을 보여라.
:::

:::solution
**1.** $E(0, 0, 0) = 0$이므로 $E$는 $0$을 지킨다. [[incomplete-sets-of-boolean-operations|완전하지 않은 연산의 집합]]의 (3)에 의해 $\{E\}$는 완전하지 않다.

**2.** 세 값이 모두 같으면 $1$의 개수는 $0$ 또는 $3$이므로 $E(x_1, x_1, x_1) = 0$이다. $E(a_1, a_1, a_2) = 1$이려면 $1$이 하나여야 하는데, $a_1 = 1$이면 둘 이상이므로 $a_1 = 0$, $a_2 = 1$이어야 한다. 그래서 $E(x_1, x_1, x_2) = x_1' \wedge x_2$이다.

완전하지 않은 연산의 집합의 (2)의 (iii)에 의해 $[\{E\}]_2$의 원소는 모두 $0$을 지킨다. 거꾸로 $0$을 지키는 함수가 모두 들어 있음을 보인다. $T = [\{E\}]_2$라 하면 $0 = E(x_1, x_1, x_1)$, $x_1' \wedge x_2 = E(x_1, x_1, x_2)$, $x_1 \wedge x_2' = E(x_2, x_2, x_1)$이 $T$에 속한다. 또
$$
E(x_1, x_2, 0) = x_1 \oplus x_2
$$
도 $T$에 속하고, $g = x_1' \wedge x_2$로 두면
$$
\begin{aligned}
E(g, g, x_2) &= g' \wedge x_2 \\
&= (x_1 \vee x_2') \wedge x_2 \\
&= x_1 \wedge x_2
\end{aligned}
$$
도 $T$에 속한다.

$x_1$, $x_2$와 위의 다섯 함수로 일곱 개이다. 남은 것은 $x_1 \vee x_2$인데, $x_1$과 $x_1' \wedge x_2$는 한꺼번에 $1$이 되는 점이 없으므로 $E(x_1, x_1' \wedge x_2, 0) = x_1 \vee (x_1' \wedge x_2) = x_1 \vee x_2$이다. $0$을 지키는 $\mathrm{BF}_2$의 원소는 $00$이 아닌 세 점에서의 값으로 정해져 $2^3 = 8$개이므로, 이 여덟 개가 그 전부이다.

**3.** $\Omega$가 $E$를 원소로 가지면, 2와 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (3)에 의해 $\mathrm{AND}, \mathrm{OR}, \mathrm{XOR} \in [\Omega]_2$이다. 그래서 그 항목의 (5)에 의해 $\mathrm{NOT} \in [\Omega]_1$인지만 보면 된다. $\mathrm{NOT} \in \Omega$이면 이것은 (1)의 (iii)이다. $\mathrm{ONE} \in \Omega$이면 $\mathrm{ONE}(x_1) = 1$과 $x_1$이 $[\Omega]_1$에 속하고, 대입(2)에 의해 $\mathrm{XOR}(x_1, 1) = x_1' = \mathrm{NOT}$도 속한다. 그래서 두 집합은 완전하다.

$E(0, 0, 0) = 0$이고 $\mathrm{AND}(0, 0) = 0$이므로 $\{E, \mathrm{AND}\}$의 원소는 모두 $0$을 지키고, 이 집합은 완전하지 않다.
:::

:::exercise[부정 없이 만들 수 있는 함수]
$n \ge 1$이라 하자. 점 $a \in \{0, 1\}^n$에 대하여 $p_a = \bigwedge \{x_i : a_i = 1\} \in \mathrm{BF}_n$으로 둔다.

1. $p_a(b) = 1$인 것은 정확히 $a \le b$일 때임을 보여라.
2. $g \in \mathrm{BF}_n$이 단조이면 $g = \bigvee \{p_a : g(a) = 1\}$임을 보여라.
3. $[\{\mathrm{AND}, \mathrm{OR}\}]_n$은 정확히 상수함수가 아닌 단조인 함수 전체임을 보여라.
4. 2에서 단조라는 조건을 빼면 거짓임을 예로 보여라.
:::

:::solution
**1.** [[boolean-function|불 함수의 불 대수]]의 (1)의 (ii)에 의해 $p_a(b) = 1$인 것은 정확히 $a_i = 1$인 모든 $i$에서 $b_i = 1$일 때이다. $a_i = 0$인 자리에서는 늘 $a_i \le b_i$이므로, 이것은 모든 $i$에서 $a_i \le b_i$라는 것과 같다. $a = (0, \dots, 0)$이면 묶을 것이 없어 $p_a = 1$이고, 이때도 모든 $b$에서 $a \le b$이다.

**2.** 점 $b$에서 오른쪽의 값이 $1$인 것은, 1에 의해 정확히 $g(a) = 1$이고 $a \le b$인 점 $a$가 있을 때이다. $g(b) = 1$이면 $a = b$가 그런 점이다. 거꾸로 그런 $a$가 있으면 $g$가 단조이므로 $1 = g(a) \le g(b)$이고 $g(b) = 1$이다.

**3.** $T$를 상수함수가 아닌 단조인 함수 전체라 하자. 먼저 $g$가 단조일 때, 상수함수가 아닌 것은 정확히 $g(0, \dots, 0) = 0$이고 $g(1, \dots, 1) = 1$일 때임을 본다. 모든 점 $b$가 $(0, \dots, 0) \le b \le (1, \dots, 1)$을 만족하므로, $g(0, \dots, 0) = 1$이면 $g = 1$이고 $g(1, \dots, 1) = 0$이면 $g = 0$이다. 거꾸로는 두 값이 다르므로 분명하다.

$\mathrm{AND}$와 $\mathrm{OR}$은 단조이고 $0$과 $1$을 모두 지킨다. 그래서 [[incomplete-sets-of-boolean-operations|완전하지 않은 연산의 집합]]의 (2)의 (iii)을 (ㄱ), (ㄴ), (ㄷ)에 쓰면 $[\{\mathrm{AND}, \mathrm{OR}\}]_n \subseteq T$이다.

거꾸로 $g \in T$라 하자. $g(1, \dots, 1) = 1$이므로 2의 상한에서 묶는 $p_a$가 적어도 하나 있다. $g(0, \dots, 0) = 0$이므로 그런 $a$는 모두 $1$인 항을 가져, $p_a$는 하나 이상의 변수를 $\wedge$로 묶은 것이다. 그래서 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (1)의 (i)을 거듭 쓰면 $p_a$가 모두, 이어서 $g$가 $[\{\mathrm{AND}, \mathrm{OR}\}]_n$에 속한다.

**4.** $n = 1$이고 $g = x_1'$이면 $g(a) = 1$인 점은 $0$뿐이고 $p_0 = 1$이다. 그래서 오른쪽은 상수함수 $1$이고 $g$와 다르다.
:::

:::exercise[변수 하나를 더하여 자기쌍대로]
$n \ge 1$이고 $g \in \mathrm{BF}_n$이라 하자. $g^{d}(a) = g(a')'$인 $g^{d} \in \mathrm{BF}_n$을 생각하고, $f \in \mathrm{BF}_{n+1}$을
$$
\begin{aligned}
&f(a_1, \dots, a_n, 1) = g(a_1, \dots, a_n), \\
&f(a_1, \dots, a_n, 0) = g^{d}(a_1, \dots, a_n)
\end{aligned}
$$
으로 정한다.

1. $f$는 자기쌍대임을 보여라.
2. 자기쌍대인 $\mathrm{BF}_{n+1}$의 원소는 모두 1과 같이 $g \in \mathrm{BF}_n$ 하나에서 나오고, 그런 $g$는 하나뿐임을 보여라. 자기쌍대인 $\mathrm{BF}_{n+1}$의 원소는 몇 개인가?
3. $g = x_1 \vee x_2 \in \mathrm{BF}_2$일 때 $f$는 어떤 함수인가?
4. $\mathrm{BF}_1$의 자기쌍대인 원소를 모두 적어라.
:::

:::solution
**1.** $a \in \{0, 1\}^n$이라 하자. 점 $(a_1, \dots, a_n, 1)$의 모든 항을 뒤집으면 $(a_1', \dots, a_n', 0)$이고, $a'' = a$이므로
$$
\begin{aligned}
&f(a_1', \dots, a_n', 0) \\
&\quad = g^{d}(a') = g(a'')' = g(a)' \\
&\quad = f(a_1, \dots, a_n, 1)'
\end{aligned}
$$
이다. 마지막 항이 $0$인 점 $(a_1, \dots, a_n, 0)$을 뒤집으면 $(a_1', \dots, a_n', 1)$이고, 그 값은 $g(a') = \bigl(g(a')'\bigr)' = g^{d}(a)' = f(a_1, \dots, a_n, 0)'$이다. 그래서 $f$는 자기쌍대이다.

**2.** $h \in \mathrm{BF}_{n+1}$이 자기쌍대라 하자. $h$가 $g$에서 나온 것이면 $g(a) = h(a_1, \dots, a_n, 1)$이어야 하므로 $g$는 많아야 하나이다. 이 식으로 $g$를 정하면, $h$가 자기쌍대이므로
$$
\begin{aligned}
h(a_1, \dots, a_n, 0) &= h(a_1', \dots, a_n', 1)' \\
&= g(a')' = g^{d}(a)
\end{aligned}
$$
이고, $h$는 $g$에서 나온 함수이다. 그래서 자기쌍대인 $\mathrm{BF}_{n+1}$의 원소와 $\mathrm{BF}_n$의 원소가 하나씩 짝지어지고, [[boolean-function|불 함수의 불 대수]]의 (2)에 의해 그 개수는 $2^{2^n}$이다.

**3.** $g^{d}(a) = (a_1' \vee a_2')' = a_1 \wedge a_2$이다. 그래서 $f(a_1, a_2, 1) = 1$인 것은 $a_1$, $a_2$ 가운데 $1$이 있을 때이고, $f(a_1, a_2, 0) = 1$인 것은 둘 다 $1$일 때이다. 어느 쪽이든 세 값 가운데 $1$이 둘 이상이라는 것이므로 $f = \mathrm{MAJ}$이다.

**4.** $g \in \mathrm{BF}_1$이 자기쌍대인 것은 정확히 $g(1) = g(0)'$일 때이다. $x_1$과 $x_1'$ 둘이다.
:::

:::exercise[배타적 논리합으로 적는 하나뿐인 꼴]
$n \ge 1$이고 $N = \{1, \dots, n\}$이라 하자. $S \subseteq N$에 대하여 $x^S = \bigwedge_{i \in S} x_i \in \mathrm{BF}_n$으로 두고($x^{\emptyset} = 1$이다), $N$의 부분집합들의 집합 $\mathcal{A}$에 대하여 $f_{\mathcal{A}} \in \mathrm{BF}_n$을 다음과 같이 정한다: $x^S(a) = 1$인 $S \in \mathcal{A}$의 개수가 홀수이면 $f_{\mathcal{A}}(a) = 1$, 짝수이면 $0$이다. 곧 $f_{\mathcal{A}}$는 $S \in \mathcal{A}$의 $x^S$를 모두 $\oplus$로 묶은 함수이다.

1. $n = 2$일 때 $x_1 \vee x_2 = f_{\mathcal{A}}$인 $\mathcal{A}$를 하나 찾아라.
2. $\mathcal{A} \ne \mathcal{B}$이면 $f_{\mathcal{A}} \ne f_{\mathcal{B}}$임을 보여라. (힌트: 둘 가운데 한쪽에만 속하는 $S$ 가운데 원소가 가장 적은 것을 보라.)
3. 모든 $f \in \mathrm{BF}_n$에 대하여 $f = f_{\mathcal{A}}$인 $\mathcal{A}$가 정확히 하나 있음을 보여라.
4. $\mathrm{MAJ} \in \mathrm{BF}_3$에 대한 $\mathcal{A}$를 구하라.
:::

:::solution
**1.** $\mathcal{A} = \{\{1\}, \{2\}, \{1, 2\}\}$이다. $x^S$의 값이 $1$인 $S$의 개수는 점 $00$에서 $0$, $10$과 $01$에서 $1$, $11$에서 $3$이므로 $f_{\mathcal{A}}$는 $00$에서만 $0$이다.

**2.** $\mathcal{A}$와 $\mathcal{B}$ 가운데 꼭 한쪽에만 속하는 부분집합이 있다. 그런 것 가운데 원소의 개수가 가장 작은 것 하나를 $S$라 하고, $i \in S$에서 $1$, 그 밖에서 $0$인 점을 $a$라 하자. $x^R(a) = 1$인 것은 정확히 $R \subseteq S$일 때이다.

$R \subseteq S$이고 $R \ne S$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $|R| < |S|$이므로, $S$를 고른 방법에 의해 $R$은 $\mathcal{A}$와 $\mathcal{B}$에 함께 속하거나 어느 쪽에도 속하지 않는다. 그래서 $x^R(a) = 1$인 $R \in \mathcal{A}$의 개수와 $x^R(a) = 1$인 $R \in \mathcal{B}$의 개수는 $S$ 때문에 꼭 하나 차이 난다. 하나는 짝수이고 하나는 홀수이므로 $f_{\mathcal{A}}(a) \ne f_{\mathcal{B}}(a)$이다.

**3.** $\mathcal{A}$는 $\mathscr{P}(N)$의 부분집합이므로 [[number-of-functions|함수의 개수]]의 (5)를 두 번 쓰면 $2^{2^n}$개 있다. 2에 의해 서로 다른 $\mathcal{A}$는 서로 다른 함수를 주므로, $f_{\mathcal{A}}$ 꼴의 함수도 $2^{2^n}$개이다. $\mathrm{BF}_n$의 원소도 $2^{2^n}$개이므로 유한집합의 부분집합의 (2)에 의해 $f_{\mathcal{A}}$ 꼴의 함수 전체가 $\mathrm{BF}_n$이다. 하나뿐이라는 것은 2이다.

**4.** $\mathcal{A} = \{\{1, 2\}, \{1, 3\}, \{2, 3\}\}$이다. 점 $a$에 $1$인 항이 $0$개나 $1$개 있으면 이 가운데 $x^S(a) = 1$인 $S$가 없고, $2$개 있으면 하나, $3$개 있으면 셋이다. 그래서 $f_{\mathcal{A}}(a) = 1$인 것은 $1$이 둘 이상일 때이다.
:::

:::exercise[혼자서 완전한 연산을 가려내기]
$r \ge 1$이고 $\omega \in \mathrm{BF}_r$라 하자.

1. $\omega(0, \dots, 0) = 1$이고 $\omega(1, \dots, 1) = 0$이면 $\mathrm{NOT} \in [\{\omega\}]_1$임을 보여라.
2. 1의 조건에 더하여 $\omega$가 자기쌍대가 아니면 $\{\omega\}$는 완전함을 보여라.
3. $\{\omega\}$가 완전한 것은 정확히 $\omega(0, \dots, 0) = 1$이고 $\omega(1, \dots, 1) = 0$이며 $\omega$가 자기쌍대가 아닐 때임을 보여라.
4. $\{\omega\}$가 완전한 $\omega \in \mathrm{BF}_3$은 몇 개인가?
:::

:::solution
**1.** $\omega(x_1, \dots, x_1) \in [\{\omega\}]_1$이다. 이 함수의 값은 $0$에서 $\omega(0, \dots, 0) = 1$, $1$에서 $\omega(1, \dots, 1) = 0$이므로 $\mathrm{NOT}$이다.

**2.** $\omega$가 자기쌍대가 아니므로 $\omega(a') \ne \omega(a)'$인 점 $a \in \{0, 1\}^r$가 있다. 값은 $0$과 $1$뿐이므로 $\omega(a') = \omega(a)$이다. 1의 조건에 의해 $a$는 $(0, \dots, 0)$도 $(1, \dots, 1)$도 아니다. $a_i = 1$이면 $g_i = x_1$, $a_i = 0$이면 $g_i = x_2$로 두고
$$
h = \omega(g_1, \dots, g_r) \in [\{\omega\}]_2
$$
라 하자. 그러면 $h(1, 0) = \omega(a)$, $h(0, 1) = \omega(a')$이고 $h(0, 0) = 1$, $h(1, 1) = 0$이다.

$\omega(a) = \omega(a') = 1$이면 $h$는 $11$에서만 $0$이므로 $h = \mathrm{NAND}$이다. $\omega(a) = \omega(a') = 0$이면 $h$는 $00$에서만 $1$이므로 $h = \mathrm{NOR}$이다. [[nand-and-nor-are-complete|NAND와 NOR은 혼자서 완전하다]]의 (3)에 의해 $\{h\}$는 완전하고, $h \in [\{\omega\}]_2$이므로 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (3)에 의해 $\{\omega\}$도 완전하다.

**3.** 세 조건이 있으면 완전하다는 것이 2이다. 거꾸로 $\{\omega\}$가 완전하면 앞의 두 조건은 [[single-complete-binary-operations|혼자서 완전한 두 변수 연산은 둘뿐이다]]의 (3)이고, 자기쌍대가 아니라는 것은 [[incomplete-sets-of-boolean-operations|완전하지 않은 연산의 집합]]의 (3)이다.

**4.** $\omega(0, 0, 0) = 1$, $\omega(1, 1, 1) = 0$인 것은 나머지 여섯 점에서의 값으로 정해지므로 $2^6 = 64$개이다. 이 가운데 자기쌍대인 것을 뺀다. 여섯 점은 $\{001, 110\}$, $\{010, 101\}$, $\{100, 011\}$의 세 쌍으로 나뉘고, 자기쌍대인 것은 쌍마다 두 값이 서로 다를 때이므로 한쪽 값만 고르면 된다. 그래서 $2^3 = 8$개이고 답은 $64 - 8 = 56$개이다.
:::
