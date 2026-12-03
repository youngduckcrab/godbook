---
written_by: Claude
status: reviewed
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.4 Recurrence Relations, Exercises 3.4 의 1, 2번, p.65"
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.4 Recurrence Relations, Exercises 3.4 의 3번, p.65"
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.4 Recurrence Relations, Exercises 3.4 의 5번, p.65"
added: 2026-12-03
---

:::exercise[두 실수 점화식 풀기]
실수의 수열 $a$, $b$가 $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
a_{n+2} &= 3a_{n+1} + 10a_n, \quad a_0 = 2,\ a_1 = 3, \\
b_{n+2} &= 8b_{n+1} - 16b_n, \quad b_0 = 1,\ b_1 = 0
\end{aligned}
$$
을 만족한다고 하자. $a_n$과 $b_n$을 $n$의 식으로 나타내고, $n = 2, 3$에서 점화식으로 구한 값과 맞는지 확인하라.
:::

:::solution
**수열 $a$.** 계수는 $c_1 = 3$, $c_0 = 10$이다. [[linear-recurrence-distinct-roots|서로 다른 특성근]]의 (1)에 의해 특성다항식에 $5$를 대입한 값은 $25 - 15 - 10 = 0$이므로 $r = 5$는 특성근이다. 같은 항목의 (3)에 의해 $s = c_1 - r = -2$도 특성근이고 $r \ne s$이다. (4)에 의해 $a_n = \lambda 5^n + \mu (-2)^n$이고 $r - s = 7$이므로
$$
\begin{aligned}
\lambda &= 7^{-1}\bigl(3 - (-2) \cdot 2\bigr) = 1, \\
\mu &= 7^{-1}(5 \cdot 2 - 3) = 1
\end{aligned}
$$
이다. 곧 $a_n = 5^n + (-2)^n$이다. 점화식으로 구하면 $a_2 = 3 \cdot 3 + 10 \cdot 2 = 29$, $a_3 = 3 \cdot 29 + 10 \cdot 3 = 117$이고, 식으로는 $25 + 4 = 29$, $125 - 8 = 117$이다.

**수열 $b$.** 계수는 $c_1 = 8 = 2 \cdot 4$, $c_0 = -16 = -4^2$이므로 [[linear-recurrence-repeated-root|중근인 특성근]]의 (1)에 의해 특성다항식은 $(X - 4)^2$이다. $4 \ne 0$이므로 같은 항목의 (2)에 의해 $b_n = \lambda 4^n + \mu\,(n \cdot 4^n)$이고 $\lambda = b_0 = 1$, $\mu = 4^{-1} \cdot 0 - 1 = -1$이다. 곧 $b_n = 4^n - n \cdot 4^n$이다. 점화식으로 구하면 $b_2 = 8 \cdot 0 - 16 \cdot 1 = -16$, $b_3 = 8 \cdot (-16) - 16 \cdot 0 = -128$이고, 식으로는 $16 - 2 \cdot 16 = -16$, $64 - 3 \cdot 64 = -128$이다.
:::

:::exercise[짝수인 피보나치 수의 자리]
$0$ 이상인 정수 $n$에 대하여 [[fibonacci-numbers|피보나치 수]] $F_n$이 짝수인 것은 정확히 $3 \mid n$일 때임을 증명하라.
:::

:::solution
**한 단계 건너뛴 점화식.** [[fibonacci-numbers|피보나치 수]]의 정의 $F_{n+2} = F_{n+1} + F_n$을 $n$과 $n + 1$에 쓰면, $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
F_{n+3} &= F_{n+2} + F_{n+1} \\
&= 2F_{n+1} + F_n
\end{aligned}
$$
이다.

**세 개씩 묶은 귀납.** $0$ 이상인 정수 $q$에 대한 명제 "$F_{3q}$는 짝수이고 $F_{3q+1}$과 $F_{3q+2}$는 홀수이다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다([[even-and-odd|짝수와 홀수]]). $q = 0$이면 $F_0 = 0 = 2 \cdot 0$, $F_1 = 1 = 2 \cdot 0 + 1$, $F_2 = 1$이다. $q$에서 성립한다고 하고 $F_{3q} = 2u$, $F_{3q+1} = 2v + 1$로 두자. 위 등식에서
$$
\begin{aligned}
F_{3q+3} &= 2F_{3q+1} + F_{3q} \\
&= 2(F_{3q+1} + u)
\end{aligned}
$$
는 짝수이다. 또 $F_{3q+4} = 2F_{3q+2} + F_{3q+1} = 2(F_{3q+2} + v) + 1$은 홀수이다. 마지막으로 $F_{3q+5} = F_{3q+4} + F_{3q+3} = 2(F_{3q+2} + v + F_{3q+1} + u) + 1$도 홀수이다. 따라서 $q + 1$에서도 성립한다.

**나머지로 나누기.** $n \ge 0$이면 [[division-theorem|나눗셈 정리]]에 의해 $n = 3q + r$, $0 \le r < 3$인 정수 $q$, $r$이 하나뿐이다. $q \le -1$이면 $n \le -3 + 2 < 0$이 되므로 $q \ge 0$이다. $r = 0$이면 $F_n = F_{3q}$는 짝수이다. $r = 1$이나 $r = 2$이면 $F_n$은 홀수이고, 짝수이면서 홀수인 정수는 없으므로 짝수가 아니다.

마지막으로 $3 \mid n$인 것은 정확히 $r = 0$일 때이다. $r = 0$이면 $n = 3q$이다. 거꾸로 $n = 3c$이면 $n = 3c + 0$이고 $0 \le 0 < 3$이므로 나눗셈 정리의 유일성에 의해 $r = 0$이다. 따라서 $F_n$이 짝수인 것은 정확히 $3 \mid n$일 때이다.
:::

:::exercise[Fₙ 이 나누는 피보나치 수]
1. $n \ge 1$이고 $k \ge 1$인 정수이면 $F_n \mid F_{kn}$임을 증명하라.
2. $F_m \mid F_l$이어도 $m \mid l$이 아닐 수 있음을 예로 보여라.
:::

:::solution
**(1)** $n \ge 1$을 고정하고 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 1$이면 $F_n = F_n \cdot 1$이다. $F_{kn} = F_n c$인 정수 $c$가 있다고 하자. [[fibonacci-numbers|피보나치 수]]의 (4)(덧셈 공식)를 그 항목의 $m$ 자리에 $kn$, $n$ 자리에 $n - 1 \ge 0$을 넣어 쓰면, $kn + (n - 1) + 1 = (k + 1)n$이므로
$$
\begin{aligned}
F_{(k+1)n} &= F_{kn+1} F_n + F_{kn} F_{n-1} \\
&= F_n\,(F_{kn+1} + c\,F_{n-1})
\end{aligned}
$$
이다. 괄호 안은 정수이므로 $F_n \mid F_{(k+1)n}$이다([[divisibility|나누어떨어짐]]).

$n = 3$이면 $F_3 = 2$이므로 $F_{3k}$가 짝수라는 것을 얻는다. 이것은 문제 2의 한 방향이다.

**(2)** 피보나치 수의 (1)에 의해 $F_2 = 1$, $F_3 = 2$이고 $2 = 1 \cdot 2$이므로 $F_2 \mid F_3$이다. 그러나 $3 = 2c$인 정수 $c$가 있으면 $3$은 짝수이면서 $3 = 2 \cdot 1 + 1$인 홀수가 되어 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실과 어긋나므로 $2 \nmid 3$이다. $F_1 = F_2 = 1$은 모든 정수를 나누므로, 이런 예는 $m = 1, 2$에서 생긴다.
:::

:::exercise[더해지는 항이 n 인 일계 점화식]
$\alpha$가 실수이고 실수의 수열 $a$가 $a_0 = \alpha$이며 $0$ 이상인 모든 정수 $n$에서 $a_{n+1} = 2a_n + n$을 만족한다고 하자. 정수 $n$은 실수로 본다.

1. $p_n = -n - 1$인 수열 $p$도 $p_{n+1} = 2p_n + n$을 만족함을 보여라.
2. $a_n = 2^n(\alpha + 1) - n - 1$임을 증명하라.
3. $\alpha = 0$일 때 $a_1$, $a_2$, $a_3$, $a_4$를 점화식과 (2)의 식으로 각각 구하라.
:::

:::solution
**(1)** $p_{n+1} = -(n + 1) - 1 = -n - 2$이고 $2p_n + n = -2n - 2 + n = -n - 2$이다.

**(2)** $b_n = a_n - p_n$으로 두면
$$
\begin{aligned}
b_{n+1} &= (2a_n + n) - (2p_n + n) \\
&= 2(a_n - p_n) = 2b_n
\end{aligned}
$$
이다. [[first-order-linear-recurrence|일계 선형 점화식]]의 (2)를 $c = 2$, 모든 $d_n = 0$인 점화식에 쓰면 $b_n = 2^n b_0 = 2^n(\alpha + 1)$이다. 따라서 $a_n = b_n + p_n = 2^n(\alpha + 1) - n - 1$이다.

같은 항목의 (1)의 합의 꼴 $a_n = 2^n \alpha + \sum_{k=0}^{n-1} 2^{n-1-k} k$로도 해가 정해지지만, 여기서는 그 합을 계산하지 않고 점화식을 만족하는 수열 $p$ 하나를 빼서 동차인 경우로 돌렸다.

**(3)** 점화식으로 $a_1 = 0 + 0 = 0$, $a_2 = 0 + 1 = 1$, $a_3 = 2 + 2 = 4$, $a_4 = 8 + 3 = 11$이다. 식 $2^n - n - 1$로는 $2 - 2 = 0$, $4 - 3 = 1$, $8 - 4 = 4$, $16 - 5 = 11$이다.
:::

:::exercise[피보나치 수 두 줄로 쓴 해]
$\operatorname{Sol}_{\mathbb{R}}(1, 1)$, 곧 $a_{n+2} = a_{n+1} + a_n$의 실수 해 전체를 보자. $u_n = F_n$, $v_n = F_{n+1}$인 실수의 수열 $u$, $v$를 둔다.

1. $u$와 $v$가 해이고 열 $u, v$가 $\operatorname{Sol}_{\mathbb{R}}(1, 1)$의 기저임을 보여라.
2. $a_0 = 2$, $a_1 = 5$인 해 $a$를 $a_n = \lambda F_n + \mu F_{n+1}$ 꼴로 나타내고, $a_2$, $a_3$, $a_4$로 확인하라.
:::

:::solution
**(1)** [[fibonacci-numbers|피보나치 수]]의 (7)에 의해 $u$는 해이다. 피보나치 수의 정의를 $n + 1$에 쓰면 $v_{n+2} = F_{n+3} = F_{n+2} + F_{n+1} = v_{n+1} + v_n$이므로 $v$도 해이다. $u_0 = F_0 = 0$, $u_1 = F_1 = 1$, $v_0 = F_1 = 1$, $v_1 = F_2 = 1$이므로
$$
D = u_0 v_1 - u_1 v_0 = 0 - 1 = -1 \ne 0
$$
이다. [[two-term-recurrence|두 항으로 정하는 점화식]]의 (4)의 (iii)에 의해 열 $u, v$는 기저이다.

**(2)** 같은 (iii)의 좌표 공식에서 $D^{-1} = -1$이므로
$$
\begin{aligned}
\lambda &= -(a_0 v_1 - a_1 v_0) = -(2 - 5) = 3, \\
\mu &= -(u_0 a_1 - u_1 a_0) = -(0 - 2) = 2
\end{aligned}
$$
이고 $a_n = 3F_n + 2F_{n+1}$이다. 점화식으로 $a_2 = 7$, $a_3 = 12$, $a_4 = 19$이고, 식으로는 $3 \cdot 1 + 2 \cdot 2 = 7$, $3 \cdot 2 + 2 \cdot 3 = 12$, $3 \cdot 3 + 2 \cdot 5 = 19$이다.
:::

:::exercise[길이가 n 이하인 비트열 세기]
$n \ge 0$인 정수에 대하여, 길이가 $0$ 이상 $n$ 이하인 비트열 가운데 연속한 두 1이 없는 것 전체의 집합을 $C_n$이라 하자. 곧 $C_n$의 원소는 어떤 $k \in \{0, \dots, n\}$에 대하여 [[counting-with-recurrences|점화식으로 세기]]의 $B_k$에 속하는 비트열이다. $|C_n| = F_{n+4} - 2$임을 증명하라.
:::

:::solution
길이 $k$인 비트열은 $\{1, \dots, k\} \times \{0, 1\}$의 부분집합이므로 $X = \mathscr{P}(\mathbb{Z} \times \{0, 1\})$의 원소이다. $k \in \{0, \dots, n\}$에 $B_k$를 대응시키는 함수 $\{0, \dots, n\} \to \mathscr{P}(X)$를 두면($\{0, \dots, n\}$은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 정수 구간), $C_n$은 [[counting-by-fibres|섬유로 나누어 세기]]의 (4)의 합집합 $U$이다.

**서로소.** $w \in B_k \cap B_l$이면 $w$는 $\{1, \dots, k\}$에서의 함수이면서 $\{1, \dots, l\}$에서의 함수이다. 함수의 정의역은 순서쌍의 첫째 성분 전체로 정해지므로([[function|함수]]) $\{1, \dots, k\} = \{1, \dots, l\}$이고, [[finite-set|유한집합과 원소의 개수]]의 (F2)와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 1에 의해 $k = l$이다. 따라서 $k \ne l$이면 $B_k \cap B_l = \emptyset$이다.

**합.** [[counting-with-recurrences|점화식으로 세기]]의 (2)의 (iii)에 의해 $B_k$는 원소를 $F_{k+2}$개 갖는 유한집합이다. 섬유로 나누어 세기의 (4)와 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 $(\mathbb{Z}, +)$에서
$$
|C_n| = \sum_{k=0}^{n} F_{k+2}
$$
이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (5)로 첨자를 $2$만큼 옮기면 이 합은 $\sum_{j=2}^{n+2} F_j$이다. 같은 항목의 (4)와 (1)로 $\sum_{j=0}^{n+2} F_j$를 $j = 1$ 뒤에서 쪼개면
$$
\begin{aligned}
\sum_{j=0}^{n+2} F_j &= (F_0 + F_1) + \sum_{j=2}^{n+2} F_j \\
&= 1 + \sum_{j=2}^{n+2} F_j
\end{aligned}
$$
이고, [[fibonacci-numbers|피보나치 수]]의 (3)에 의해 왼쪽은 $F_{n+4} - 1$이다. 따라서 $|C_n| = F_{n+4} - 1 - 1 = F_{n+4} - 2$이다.

$n = 0$이면 $C_0 = B_0 = \{\emptyset\}$이고 $F_4 - 2 = 3 - 2 = 1$이다. $n = 2$이면 길이 $0$, $1$, $2$인 것이 $1 + 2 + 3 = 6$개이고 $F_6 - 2 = 8 - 2 = 6$이다.
:::

:::exercise[상수 계수 점화식으로는 안 되는 교란순열의 개수]
[[derangement|교란순열과 그 개수]]의 $d_n$에 대하여, $0$ 이상인 모든 정수 $n$에서
$$
d_{n+2} = c_1 d_{n+1} + c_0 d_n
$$
인 실수 $c_1$, $c_0$이 없음을 증명하라. 곧 정수를 실수로 볼 때, $n$에서의 값이 $d_n$인 실수의 수열은 어떤 $\operatorname{Sol}_{\mathbb{R}}(c_1, c_0)$에도 속하지 않는다.
:::

:::solution
[[derangement|교란순열과 그 개수]]의 (3)에서 $d_0 = 1$, $d_1 = 0$이고 $d_2 = 1 \cdot (0 + 1) = 1$, $d_3 = 2 \cdot (1 + 0) = 2$, $d_4 = 3 \cdot (2 + 1) = 9$이다.

그런 $c_1$, $c_0$이 있다고 하자. $n = 0$에서 $d_2 = c_1 d_1 + c_0 d_0$, 곧 $1 = c_0$이다. $n = 1$에서 $d_3 = c_1 d_2 + c_0 d_1$, 곧 $2 = c_1$이다. 그러면 $n = 2$에서
$$
c_1 d_3 + c_0 d_2 = 2 \cdot 2 + 1 \cdot 1 = 5
$$
이어야 하는데 $d_4 = 9 \ne 5$이다. 모순이므로 그런 실수는 없다.

[[counting-with-recurrences|점화식으로 세기]]의 (3)의 점화식 $d_{n+2} = (n + 1)(d_{n+1} + d_n)$은 계수 $n + 1$이 $n$에 따라 바뀐다. 처음 두 항으로 수열이 하나로 정해진다는 것은 [[two-term-recurrence|두 항으로 정하는 점화식]]의 (2)에 의해 이런 점화식에서도 성립하지만, 해가 $2$차원 벡터공간을 이룬다는 같은 항목의 (4)는 계수가 $n$에 따라 바뀌지 않는 점화식에 대한 것이다.
:::
