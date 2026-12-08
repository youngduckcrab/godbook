---
written_by: Claude
status: reviewed
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 递推关系 소절의 증명, continued-fraction.md:170–200 — 문제 '수렴분수의 행렬 꼴'과 같은 발상(행렬 M(a) = ((a, 1), (1, 0)) 의 곱 M(a_0)M(a_1)⋯M(a_k) 가 ((p_k, p_{k−1}), (q_k, q_{k−1})) 이고, 곱의 행렬식이 ±1 이라는 것으로 p_k 와 q_k 가 서로소임을 본다)"
added: 2026-12-08
---

:::exercise[음수의 바닥]
1. 모든 실수 $x$에 대하여, $x$가 정수이면 $\lfloor -x \rfloor = -\lfloor x \rfloor$이고 $x$가 정수가 아니면 $\lfloor -x \rfloor = -\lfloor x \rfloor - 1$임을 보여라.
2. $\left\lfloor -\dfrac{22}{7} \right\rfloor$를 1로 구하고, $-22$를 $7$로 나눈 나눗셈 정리의 몫과 나머지를 구하라.
:::

:::solution
**1.** $n = \lfloor x \rfloor$로 두면 [[floor-function|바닥 함수]]의 (1)에 의해 $n$은 정수이고 $n \le x < n + 1$이다.

*$x$가 정수일 때.* 바닥 함수의 (3)에 의해 $\lfloor x \rfloor = x$이다. $-x$도 정수이므로 다시 (3)에 의해 $\lfloor -x \rfloor = -x = -\lfloor x \rfloor$이다.

*$x$가 정수가 아닐 때.* 바닥 함수의 (5)에 의해 $0 < x - n < 1$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (3)의 (i)과 (2)의 (ii)에 의해 $n < x < n + 1$이다. 같은 성질의 (3)의 (iii)으로 부호를 바꾸면 $-(n + 1) < -x < -n$, 곧 $-n - 1 < -x < (-n - 1) + 1$이다. $-n - 1$은 정수이고 $-n - 1 \le -x$이므로, 바닥 함수의 (1)의 둘째 문장(그런 정수는 바닥뿐이다)에 의해 $\lfloor -x \rfloor = -n - 1 = -\lfloor x \rfloor - 1$이다.

**2.** $7 \cdot 3 = 21 < 22 < 28 = 7 \cdot 4$의 각 변을 양수 $7$로 나누면([[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)) $3 < \dfrac{22}{7} < 4$이다. 바닥 함수의 (1)에 의해 $\left\lfloor \dfrac{22}{7} \right\rfloor = 3$이고, $\dfrac{22}{7} \ne 3$이므로 (3)에 의해 $\dfrac{22}{7}$은 정수가 아니다. 1에 의해
$$
\left\lfloor -\frac{22}{7} \right\rfloor = -3 - 1 = -4
$$
이다. 바닥 함수의 (4)를 $a = -22$, $b = 7$에 쓰면 몫은 $\left\lfloor -\dfrac{22}{7} \right\rfloor = -4$이고 나머지는 $-22 - 7 \cdot (-4) = 6$이다. 실제로 $-22 = (-4) \cdot 7 + 6$이고 $0 \le 6 < 7$이다.
:::

:::exercise[x와 x + 1/2의 바닥]
모든 실수 $x$에 대하여
$$
\lfloor x \rfloor + \Bigl\lfloor x + \frac{1}{2} \Bigr\rfloor = \lfloor 2x \rfloor
$$
임을 보여라.
:::

:::solution
$n = \lfloor x \rfloor$, $f = x - n$으로 두면 [[floor-function|바닥 함수]]의 (3)에 의해 $0 \le f < 1$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (iii)에 의해 $f < \tfrac{1}{2}$이거나 $\tfrac{1}{2} \le f$이다. 아래에서 부등식의 양변에 같은 수를 더하는 것은 같은 성질의 (2)의 (ii), 양변에 양수 $2$를 곱하는 것은 (6)의 (iv)이다.

*$f < \tfrac{1}{2}$일 때.* $n \le x < n + \tfrac{1}{2}$이다. 각 변에 $\tfrac{1}{2}$을 더하면 $n + \tfrac{1}{2} \le x + \tfrac{1}{2} < n + 1$이고, $n < n + \tfrac{1}{2}$이므로 $n \le x + \tfrac{1}{2} < n + 1$이다. 바닥 함수의 (1)의 둘째 문장에 의해 $\bigl\lfloor x + \tfrac{1}{2} \bigr\rfloor = n$이다. 또 각 변에 $2$를 곱하면 $2n \le 2x < 2n + 1$이고, $2n$은 정수이므로 같은 이유로 $\lfloor 2x \rfloor = 2n$이다. 따라서 왼쪽은 $n + n = 2n$이고 오른쪽과 같다.

*$\tfrac{1}{2} \le f$일 때.* $f < 1$이므로 $n + \tfrac{1}{2} \le x < n + 1$이다. 각 변에 $\tfrac{1}{2}$을 더하면 $n + 1 \le x + \tfrac{1}{2} < n + \tfrac{3}{2}$이고 $n + \tfrac{3}{2} < n + 2$이므로 $\bigl\lfloor x + \tfrac{1}{2} \bigr\rfloor = n + 1$이다. 각 변에 $2$를 곱하면 $2n + 1 \le 2x < 2n + 2$이므로 $\lfloor 2x \rfloor = 2n + 1$이다. 왼쪽은 $n + (n + 1) = 2n + 1$이고 오른쪽과 같다.
:::

:::exercise[바닥 안의 바닥]
1. $x$가 실수이고 $n$이 자연수이면
   $$
   \Bigl\lfloor \frac{\lfloor x \rfloor}{n} \Bigr\rfloor = \Bigl\lfloor \frac{x}{n} \Bigr\rfloor
   $$
   임을 보여라.
2. $x$가 실수이고 $a$, $b$가 자연수이면 $\Bigl\lfloor \dfrac{\lfloor x/a \rfloor}{b} \Bigr\rfloor = \Bigl\lfloor \dfrac{x}{ab} \Bigr\rfloor$임을 보여라.
3. 1의 $n$을 정수가 아닌 양의 실수로 바꾸면 등식이 성립하지 않는 $x$와 $n$이 있음을 보여라.
:::

:::solution
**1.** $A = \lfloor x/n \rfloor$, $B = \bigl\lfloor \lfloor x \rfloor / n \bigr\rfloor$로 두자. 정수 $m$을 아무것이나 잡으면 다음 다섯 조건은 서로 같다.

- $m \le A$인 것은 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 정확히 $m \le \dfrac{x}{n}$일 때이다.
- $n > 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)에 의해 $m \le \dfrac{x}{n}$인 것은 정확히 $mn \le x$일 때이다.
- $mn$은 정수이므로([[even-and-odd|짝수와 홀수]]에서 받아들인 정수의 곱) 바닥 함수의 (1)의 (i)에 의해 $mn \le x$인 것은 정확히 $mn \le \lfloor x \rfloor$일 때이다.
- 다시 (6)의 (iv)에 의해 $mn \le \lfloor x \rfloor$인 것은 정확히 $m \le \dfrac{\lfloor x \rfloor}{n}$일 때이다.
- 바닥 함수의 (1)의 (i)에 의해 $m \le \dfrac{\lfloor x \rfloor}{n}$인 것은 정확히 $m \le B$일 때이다.

따라서 모든 정수 $m$에서 $m \le A$인 것은 정확히 $m \le B$일 때이다. $m = A$로 두면 $A \le A$이므로 $A \le B$이고, $m = B$로 두면 $B \le A$이다. [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $A = B$이다.

**2.** 1을 실수 $\dfrac{x}{a}$와 자연수 $b$에 쓰면 $\Bigl\lfloor \dfrac{\lfloor x/a \rfloor}{b} \Bigr\rfloor = \Bigl\lfloor \dfrac{x/a}{b} \Bigr\rfloor$이고, $\dfrac{x/a}{b} = \dfrac{x}{ab}$이다.

**3.** $x = \tfrac{3}{2}$, $n = \tfrac{1}{2}$로 두자. $\dfrac{x}{n} = 3$은 정수이므로 바닥 함수의 (3)에 의해 $\lfloor x/n \rfloor = 3$이다. 한편 $1 \le \tfrac{3}{2} < 2$이므로 $\lfloor x \rfloor = 1$이고, $\dfrac{\lfloor x \rfloor}{n} = 2$이므로 $\bigl\lfloor \lfloor x \rfloor / n \bigr\rfloor = 2$이다. $3 \ne 2$이다. 1의 증명에서 깨지는 곳은 셋째 줄이다. $m = 2$이면 $mn = 1$은 정수이지만 $m = 3$이면 $mn = \tfrac{3}{2}$은 정수가 아니어서, $\tfrac{3}{2} \le x$이지만 $\tfrac{3}{2} \le \lfloor x \rfloor = 1$은 아니다.
:::

:::exercise[수렴분수의 행렬 꼴]
$m$을 $0$ 이상인 정수, $a_0, a_1, \dots, a_m$을 유한 연분수라 하고 $p_k$, $q_k$를 그 수렴분수의 분자와 분모라 하자. $0 \le k \le m$에서 $2 \times 2$ 행렬
$$
M_k = \begin{pmatrix} a_k & 1 \\ 1 & 0 \end{pmatrix}
$$
을 두고, $P_0 = M_0$, $1 \le k \le m$에서 $P_k = P_{k-1} M_k$로 행렬 $P_0, P_1, \dots, P_m$을 차례로 정한다.

1. $0 \le k \le m$인 모든 $k$에서 $P_k = \begin{pmatrix} p_k & p_{k-1} \\ q_k & q_{k-1} \end{pmatrix}$임을 보여라.
2. 1과 행렬식으로 [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (1), 곧 $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k+1}$을 다시 보여라.
:::

:::solution
**1.** $k$에 대한 귀납으로 보인다. $k = 0$이면 [[continued-fraction-convergents|수렴분수와 점화식]]의 정의에 의해 $p_0 = a_0$, $p_{-1} = 1$, $q_0 = 1$, $q_{-1} = 0$이므로 $P_0 = M_0$은 주장의 행렬이다.

$1 \le k \le m$이고 $P_{k-1} = \begin{pmatrix} p_{k-1} & p_{k-2} \\ q_{k-1} & q_{k-2} \end{pmatrix}$라 하자. [[matrix-product|행렬의 곱]]의 (2)에 의해 $P_k = P_{k-1} M_k$의 $(j, l)$ 성분은 $P_{k-1}$의 $(j, 1)$ 성분과 $M_k$의 $(1, l)$ 성분의 곱에 $P_{k-1}$의 $(j, 2)$ 성분과 $M_k$의 $(2, l)$ 성분의 곱을 더한 것이다. 따라서 네 성분은
$$
\begin{aligned}
(1, 1)&:\ p_{k-1} a_k + p_{k-2} \cdot 1 = p_k, \\
(1, 2)&:\ p_{k-1} \cdot 1 + p_{k-2} \cdot 0 = p_{k-1}, \\
(2, 1)&:\ q_{k-1} a_k + q_{k-2} \cdot 1 = q_k, \\
(2, 2)&:\ q_{k-1} \cdot 1 + q_{k-2} \cdot 0 = q_{k-1}
\end{aligned}
$$
이다. 첫째와 셋째 줄은 수렴분수와 점화식의 점화식이다. [[matrix|행렬]]의 (2)에 의해 $P_k = \begin{pmatrix} p_k & p_{k-1} \\ q_k & q_{k-1} \end{pmatrix}$이다.

**2.** [[determinant|행렬식]]의 (4)에 의해 $\det M_k = a_k \cdot 0 - 1 \cdot 1 = -1$이다. $0 \le k \le m$에서 $\det P_k = (-1)^{k+1}$임을 귀납으로 보인다. $\det P_0 = \det M_0 = -1 = (-1)^1$이다. $1 \le k \le m$이고 $\det P_{k-1} = (-1)^k$이면 [[determinant-of-product|곱의 행렬식]]의 (1)에 의해
$$
\begin{aligned}
\det P_k &= \det P_{k-1} \cdot \det M_k \\
&= (-1)^k \cdot (-1) = (-1)^{k+1}
\end{aligned}
$$
이다(마지막 등식은 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)). 한편 1과 행렬식의 (4)에 의해 $\det P_k = p_k q_{k-1} - q_k p_{k-1}$이다. 두 식을 견주면 $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k+1}$이다.
:::

:::exercise[거꾸로 읽어도 같은 연분수]
$m$을 $0$ 이상인 정수, $a_0, a_1, \dots, a_m$을 $a_0 \ge 1$인 유한 단순 연분수라 하고, $0 \le k \le m$인 모든 $k$에서 $a_k = a_{m-k}$라 하자. $p_k$, $q_k$는 그 수렴분수의 분자와 분모이다.

1. $q_m = p_{m-1}$이고 $p_{m-1}^2 - (-1)^m = p_m q_{m-1}$임을 보여라. 따라서 $p_m$은 $p_{m-1}^2 - (-1)^m$을 나눈다.
2. $[2; 3, 3, 2]$에 1을 써서 $23^2 + 1$이 $53$으로 나누어떨어진다는 것을 보여라.
:::

:::solution
**1.** $0 \le j \le m$에서 $b_j = a_{m-j}$로 두면 가정에 의해 $b_j = a_j$이므로, 열 $b_0, \dots, b_m$은 열 $a_0, \dots, a_m$과 같은 유한 연분수이다. [[continued-fraction-convergents|수렴분수와 점화식]]의 정의에 의해 $p_k$, $q_k$는 열의 항으로 정확히 한 벌 정해지므로, $b$의 분자와 분모 $p^b_k$, $q^b_k$는 $p_k$, $q_k$와 같다. $a_0 \ge 1 > 0$이므로 [[continued-fraction-reversal|연분수의 뒤집기 공식]]의 (2)를 $k = m$에 쓸 수 있고, $q^b_m = p_{m-1}$이다. 따라서 $q_m = p_{m-1}$이다.

[[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (1)을 $k = m$에 쓰고 $q_m = p_{m-1}$을 넣으면
$$
\begin{aligned}
p_m q_{m-1} - p_{m-1}^2 &= (-1)^{m+1} \\
&= -(-1)^m
\end{aligned}
$$
이다([[power-of-a-real-number|실수의 거듭제곱]]의 (1)). 옮기면 $p_{m-1}^2 - (-1)^m = p_m q_{m-1}$이다. 수렴분수와 점화식의 (5)에 의해 $p_m$, $q_{m-1}$, $p_{m-1}$은 정수이고 거듭제곱의 (5)에 의해 $(-1)^m$은 $1$이나 $-1$이므로, 이 등식은 [[divisibility|나누어떨어짐]]의 뜻으로 $p_m$이 $p_{m-1}^2 - (-1)^m$을 나눈다는 말이다.

**2.** $a_0, a_1, a_2, a_3 = 2, 3, 3, 2$는 $a_0 = 2 \ge 1$인 유한 단순 연분수이고 $a_0 = a_3$, $a_1 = a_2$이다. 점화식으로
$$
\begin{aligned}
p_{-1}, \dots, p_3 &= 1, 2, 7, 23, 53, \\
q_{-1}, \dots, q_3 &= 0, 1, 3, 10, 23
\end{aligned}
$$
이다($p_2 = 3 \cdot 7 + 2$, $p_3 = 2 \cdot 23 + 7$, $q_2 = 3 \cdot 3 + 1$, $q_3 = 2 \cdot 10 + 3$). 실제로 $q_3 = 23 = p_2$이다. $m = 3$은 홀수이므로 $(-1)^3 = -1$이고, 1에 의해 $23^2 + 1 = 53 \cdot 10$이다. 직접 계산해도 $529 + 1 = 530 = 53 \cdot 10$이다.
:::

:::exercise[분자와 분모에서 항 되찾기]
항이 셋인 유한 단순 연분수 $a_0, a_1, a_2$의 수렴분수의 분자와 분모가 $p_1 = 7$, $q_1 = 3$, $p_2 = 30$, $q_2 = 13$이라 하자. $a_0$, $a_1$, $a_2$를 구하고, 이 조건을 만족하는 유한 단순 연분수가 하나뿐임을 보여라.
:::

:::solution
*항을 찾기.* [[continued-fraction-reversal|연분수의 뒤집기 공식]]의 (3)의 (ii)를 $m = 2$, $k = 2$에 쓰면
$$
\frac{13}{3} = \frac{q_2}{q_1} = [a_2; a_1]
$$
이다. 같은 항목의 (3)의 (iv)에 의해 $a_2, a_1$은 항이 둘인 유한 단순 연분수이므로, 이것은 $\tfrac{13}{3}$의 유한 단순 연분수 표현이다.

$\tfrac{13}{3}$의 표현을 [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 (2)로 구한다. $13 = 4 \cdot 3 + 1$이고 나머지 $1 \ne 0$이므로 (2)의 (ii)에 의해 $\tfrac{3}{1} = 3$의 끝항이 $1$이 아닌 표현 뒤에 $4$를 앞세운 것이 $\tfrac{13}{3}$의 끝항이 $1$이 아닌 표현이다. $3$은 정수이므로 (2)의 (i)에 의해 그 표현은 $[3;]$이고, 따라서 $\tfrac{13}{3}$의 끝항이 $1$이 아닌 표현은 $4, 3$이다. 같은 항목의 (4)의 (ii)에 의해 $\tfrac{13}{3}$의 표현은 정확히 둘이고 항의 개수는 $2$와 $3$이므로, 항이 둘인 표현은 $4, 3$뿐이다. 따라서 $a_2 = 4$, $a_1 = 3$이다.

[[continued-fraction-convergents|수렴분수와 점화식]]의 정의에 의해 $p_0 = a_0$, $p_{-1} = 1$이고 $p_1 = a_1 p_0 + p_{-1} = 3a_0 + 1$이다. $3a_0 + 1 = 7$이므로 $a_0 = 2$이다. 그래서 조건을 만족하는 유한 단순 연분수는 있다면 $2, 3, 4$ 하나뿐이다.

*확인.* $2, 3, 4$는 첫 항이 정수이고 나머지 항이 자연수인 유한 단순 연분수이다. 점화식으로 $p_{-1}, p_0, p_1, p_2 = 1, 2, 7, 30$, $q_{-1}, q_0, q_1, q_2 = 0, 1, 3, 13$이므로($p_2 = 4 \cdot 7 + 2$, $q_2 = 4 \cdot 3 + 1$) 조건을 만족한다. 답은 $[2; 3, 4] = \tfrac{30}{13}$이다.
:::

:::exercise[마지막 수렴분수 앞에서의 등호]
$m \ge 1$이고 $a_0, a_1, \dots, a_m$이 유한 단순 연분수이며 $x = [a_0; a_1, \dots, a_m]$, $c_k = \dfrac{p_k}{q_k}$라 하자. [[convergents-alternate|수렴분수의 교대]]의 (3)은 $0 \le k \le m - 1$에서 $|x - c_k| \le \dfrac{1}{q_k^2}$이고 $0 \le k \le m - 2$에서는 부등호가 엄격하다고 말한다.

1. $|x - c_{m-1}| = \dfrac{1}{q_{m-1}^2}$인 것은 정확히 $m = 1$이고 $a_1 = 1$일 때임을 보여라.
2. $a_0, \dots, a_m$이 $x$의 끝항이 $1$이 아닌 표현이면 $0 \le k \le m - 1$인 모든 $k$에서 $|x - c_k| < \dfrac{1}{q_k^2}$임을 보여라.
:::

:::solution
**1.** [[convergents-alternate|수렴분수의 교대]]의 (3)에 의해 $k = m - 1$에서는 등호가 성립하므로 $|x - c_{m-1}| = \dfrac{1}{q_{m-1} q_m}$이다. [[continued-fraction-convergents|수렴분수와 점화식]]의 (5)에 의해 $q_{m-1} \ge 1$, $q_m \ge 1$이다. 따라서 $|x - c_{m-1}| = \dfrac{1}{q_{m-1}^2}$인 것은 정확히 $q_{m-1} q_m = q_{m-1}^2$일 때이고, 양변을 $q_{m-1} \ne 0$으로 나누면 정확히 $q_m = q_{m-1}$일 때이다.

$m \ge 2$이면 [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (5)의 (ii)에 의해 $q_{m-1} < q_m$이므로 $q_m = q_{m-1}$이 아니다. $m = 1$이면 같은 항목의 (5)의 (i)에 의해 $q_0 = 1$, $q_1 = a_1$이므로 $q_1 = q_0$인 것은 정확히 $a_1 = 1$일 때이다. 두 경우를 합치면 주장이 나온다. 이때 연분수는 $[a_0; 1]$이고 [[finite-continued-fraction|유한 연분수]]의 (3)의 (iii)에 의해 $x = a_0 + 1$, $c_0 = a_0$이어서 실제로 $|x - c_0| = 1 = \dfrac{1}{q_0^2}$이다.

**2.** $0 \le k \le m - 2$에서는 수렴분수의 교대의 (3)이 엄격한 부등호를 준다. $k = m - 1$이면 (3)에 의해 $|x - c_{m-1}| \le \dfrac{1}{q_{m-1}^2}$이고, 1에 의해 등호는 $m = 1$이고 $a_1 = 1$일 때만 성립한다. 그런데 [[rationals-as-finite-continued-fractions|유리수와 유한 단순 연분수]]의 정의에서 끝항이 $1$이 아닌 표현은 $m = 0$이거나 $a_m \ge 2$인 표현이므로, $m \ge 1$에서는 $a_m \ge 2$이고 "$m = 1$이고 $a_1 = 1$"이 될 수 없다. 따라서 $k = m - 1$에서도 부등호가 엄격하다.
:::
