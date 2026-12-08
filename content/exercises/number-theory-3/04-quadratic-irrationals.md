---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "5.8절, 연습문제 5.4 (p.121) — 문제 '(6 − √22)/2 의 연분수 전개'와 같은 종류의 계산(이차 무리수의 연분수 전개를 구한다. 출처는 (1 + √13)/2 의 전개를 묻는다)"
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 纯循环连分数 소절의 例子：√74 的连分数展开, continued-fraction.md:1679–1703 — 문제 '(6 − √22)/2 의 연분수 전개'와 같은 종류의 계산(완전몫을 (P + √D)/Q 꼴로 차례로 구해 되풀이를 찾는다)"
  - ref: stein-elementary-number-theory
    loc: "5.8절, 연습문제 5.3 (p.121) — 문제 '3 다음에 1, 7 이 되풀이되는 연분수'와 같은 종류의 계산(주기 연분수의 값을 구한다. 출처는 [2, 1, 2, 1] 의 값을 묻는다)"
  - ref: stein-elementary-number-theory
    loc: "5.5절, Example 5.5.4 (p.112) — 문제 '3 다음에 1, 7 이 되풀이되는 연분수'와 같은 방법(값이 만족하는 이차식을 세워 두 근 가운데 하나를 고른다. 출처는 [1, 2] 의 되풀이)"
added: 2026-12-08
---

:::exercise[√(55 + 10√30) 과 √(55 − 10√30)]
1. $\sqrt{55 + 10\sqrt{30}} = 5 + \sqrt{30}$임을 보이고, 이 수가 이차 무리수임을 보여라.
2. $\alpha = 5 + \sqrt{30}$의 켤레 $\alpha'$과 노름 $N_{30}(\alpha)$를 구하고, $\alpha$와 $\alpha'$을 근으로 갖는 정수 계수 이차식을 하나 써라.
3. $\sqrt{55 - 10\sqrt{30}}$을 $x + y\sqrt{30}$($x$, $y$는 유리수) 꼴로 쓰고, 그것이 $-\alpha'$임을 보여라. 답이 $5 - \sqrt{30}$이 아닌 까닭은 무엇인가?
:::

:::solution
**준비.** $30$은 제곱수가 아니다. $30 = k^2$인 정수 $k$가 있다면 $k$와 $-k$ 가운데 $0$ 이상인 것을 $s$라 할 때 $s^2 = k^2 = 30$이고 $5^2 = 25 < 30 < 36 = 6^2$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)에 의해 $5 < s < 6$인데, (Z1)에 의해 이런 정수 $s$는 없다. 따라서 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $5 < \sqrt{30} < 6$이다. 또 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{30}\sqrt{30} = 30$이다.

**1.** 실수의 계산으로
$$
\begin{aligned}
(5 + \sqrt{30})^2 &= 25 + 10\sqrt{30} + 30 \\
&= 55 + 10\sqrt{30}
\end{aligned}
$$
이다. $5 + \sqrt{30} > 0$이므로 $5 + \sqrt{30}$은 제곱하여 $55 + 10\sqrt{30}$이 되는 $0$ 이상인 실수이고, 제곱근의 존재의 (1)(그런 수는 정확히 하나)에 의해 $\sqrt{55 + 10\sqrt{30}} = 5 + \sqrt{30}$이다. [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (1)에 의해 $\alpha = 5 + 1 \cdot \sqrt{30} \in \mathbb{Q}(\sqrt{30})$이고, $\sqrt{30}$의 계수가 $1 \ne 0$이므로 같은 (1)에 의해 $\alpha \notin \mathbb{Q}$이다. 따라서 [[quadratic-irrational|이차 무리수]]의 (3)에 의해 $\alpha$는 이차 무리수이다.

**2.** 켤레와 노름의 정의와 실수 속의 ℚ(√d)의 (3)의 (i)에 의해
$$
\begin{gathered}
\alpha' = 5 - \sqrt{30}, \\
N_{30}(\alpha) = 5^2 - 30 \cdot 1^2 = -5
\end{gathered}
$$
이다. 실수 속의 ℚ(√d)의 (4)의 (ii)($x = 5$)에 의해 모든 실수 $t$에서 $t^2 - 10t - 5 = (t - \alpha)(t - \alpha')$이므로, $\alpha$와 $\alpha'$은 정수 계수 이차식 $t^2 - 10t - 5$의 근이다. 직접 넣어 보면 $\alpha^2 = 55 + 10\sqrt{30}$, $10\alpha = 50 + 10\sqrt{30}$이므로 $\alpha^2 - 10\alpha - 5 = 0$이다.

**3.** 1과 같은 계산으로 $(5 - \sqrt{30})^2 = 55 - 10\sqrt{30}$이고, $(-u)^2 = u^2$이므로 $(\sqrt{30} - 5)^2 = 55 - 10\sqrt{30}$이다. 준비의 $5 < \sqrt{30}$과 실수의 순서의 성질의 (3)의 (i)에 의해 $\sqrt{30} - 5 > 0$이므로, 제곱근의 존재의 (1)에 의해
$$
\begin{aligned}
\sqrt{55 - 10\sqrt{30}} &= \sqrt{30} - 5 \\
&= -5 + 1 \cdot \sqrt{30}
\end{aligned}
$$
이다. 곧 $x = -5$, $y = 1$이고, 이것은 $-\alpha' = -(5 - \sqrt{30})$과 같다. $5 - \sqrt{30}$도 제곱하면 $55 - 10\sqrt{30}$이지만 같은 성질의 (3)의 (i)에 의해 $5 - \sqrt{30} < 0$이고, 제곱근 $\sqrt{a}$는 $0$ 이상인 것으로 정해진 수이므로 답이 될 수 없다. $\sqrt{30}$의 계수가 $1 \ne 0$이므로 1과 같은 이유로 $\sqrt{55 - 10\sqrt{30}}$도 이차 무리수이다.
:::

:::exercise[(6 − √22)/2 의 연분수 전개]
$\alpha = \dfrac{6 - \sqrt{22}}{2}$라 하자.

1. $(P_0, Q_0, D) = (-6, -2, 22)$가 [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 설정을 만족함을 보여라.
2. 이 $(P_0, Q_0, D)$에서 시작한 $\alpha$의 $P_k$, $Q_k$와 연분수 전개의 항 $a_k$를 $0 \le k \le 8$에서 구하고, $(P_9, Q_9) = (P_3, Q_3)$임을 보여라.
3. $\alpha$의 연분수 전개를 주기 연분수의 기호로 쓰고, 그 가장 작은 주기를 구하라.
4. $r_1'$과 $r_2'$의 부호를 구하라. 정리의 (5)에서 $N = 1$로 잡을 수 있음을 보이고, 그때 (7)의 $K$, $M$을 2에서 찾은 $i = 3$, $j = 9$와 견주어라.
:::

:::solution
"정리의 ($k$)"는 [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 ($k$)이다.

**1.** $22 = k^2$인 정수 $k$가 있다면 $0$ 이상인 $s$($k$ 또는 $-k$)로 $s^2 = 22$이고 $4^2 = 16 < 22 < 25 = 5^2$이므로, 문제 1의 준비와 같이 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)과 (Z1)에서 모순이 나온다. 따라서 $22$는 제곱수가 아닌 자연수이고, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $4 < \sqrt{22} < 5$이다. 실수의 계산으로 $\alpha = \dfrac{-6 + \sqrt{22}}{-2}$이고, $Q_0 = -2 \ne 0$이며 $D - P_0^2 = 22 - 36 = -14 = (-2) \cdot 7$이므로 $Q_0 \mid D - P_0^2$이다. [[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]의 (3)의 (ii)에 의해 $\alpha$는 이차 무리수이다. 이것이 설정이 요구하는 전부이다.

**2.** 정리의 (1)에 의해 $r_k = \dfrac{P_k + \sqrt{22}}{Q_k}$이고, 정리의 (2)에 의해
$$
\begin{gathered}
a_k = \left\lfloor \frac{P_k + \sqrt{22}}{Q_k} \right\rfloor, \\
P_{k+1} = a_k Q_k - P_k, \\
Q_{k+1} = \frac{22 - P_{k+1}^2}{Q_k}
\end{gathered}
$$
이다. $a_k$는 다음처럼 구한다. $4 < \sqrt{22} < 5$이므로 $Q_k > 0$이면 실수의 순서의 성질의 (2)의 (ii)와 (6)의 (iv)에 의해
$$
\frac{P_k + 4}{Q_k} < r_k < \frac{P_k + 5}{Q_k}
$$
이다. 아래 표의 "범위"는 이 두 끝이고, 매번 정수 $a$가 $a \le \dfrac{P_k + 4}{Q_k}$, $\dfrac{P_k + 5}{Q_k} \le a + 1$을 만족하므로 $a \le r_k < a + 1$이며 [[floor-function|바닥 함수]]의 (1)에 의해 $a_k = a$이다. $k = 0$이면 $Q_0 = -2 < 0$이므로 이 식 대신 $\alpha = \dfrac{6 - \sqrt{22}}{2}$에서 $1 < 6 - \sqrt{22} < 2$를 $2$로 나누어 $\dfrac{1}{2} < \alpha < 1$을 얻고, $a_0 = 0$이다.

| $k$ | $P_k$ | $Q_k$ | 범위 | $a_k$ |
|---|---|---|---|---|
| $0$ | $-6$ | $-2$ | $\tfrac{1}{2}$, $1$ | $0$ |
| $1$ | $6$ | $7$ | $\tfrac{10}{7}$, $\tfrac{11}{7}$ | $1$ |
| $2$ | $1$ | $3$ | $\tfrac{5}{3}$, $2$ | $1$ |
| $3$ | $2$ | $6$ | $1$, $\tfrac{7}{6}$ | $1$ |
| $4$ | $4$ | $1$ | $8$, $9$ | $8$ |
| $5$ | $4$ | $6$ | $\tfrac{4}{3}$, $\tfrac{3}{2}$ | $1$ |
| $6$ | $2$ | $3$ | $2$, $\tfrac{7}{3}$ | $2$ |
| $7$ | $4$ | $2$ | $4$, $\tfrac{9}{2}$ | $4$ |
| $8$ | $4$ | $3$ | $\tfrac{8}{3}$, $3$ | $2$ |
| $9$ | $2$ | $6$ | | |

$P$와 $Q$는 점화식으로 차례로 얻는다.
$$
\begin{aligned}
P_1 &= 0 \cdot (-2) + 6 = 6, \\
P_2 &= 1 \cdot 7 - 6 = 1, \\
P_3 &= 1 \cdot 3 - 1 = 2, \\
P_4 &= 1 \cdot 6 - 2 = 4, \\
P_5 &= 8 \cdot 1 - 4 = 4, \\
P_6 &= 1 \cdot 6 - 4 = 2, \\
P_7 &= 2 \cdot 3 - 2 = 4, \\
P_8 &= 4 \cdot 2 - 4 = 4, \\
P_9 &= 2 \cdot 3 - 4 = 2
\end{aligned}
$$
이고
$$
\begin{aligned}
Q_1 &= \tfrac{22 - 36}{-2} = 7, & Q_2 &= \tfrac{22 - 1}{7} = 3, \\
Q_3 &= \tfrac{22 - 4}{3} = 6, & Q_4 &= \tfrac{22 - 16}{6} = 1, \\
Q_5 &= \tfrac{22 - 16}{1} = 6, & Q_6 &= \tfrac{22 - 4}{6} = 3, \\
Q_7 &= \tfrac{22 - 16}{3} = 2, & Q_8 &= \tfrac{22 - 16}{2} = 3, \\
Q_9 &= \tfrac{22 - 4}{3} = 6
\end{aligned}
$$
이다.
따라서 $(P_9, Q_9) = (2, 6) = (P_3, Q_3)$이다.

**3.** 2와 정리의 (1)에 의해 $r_9 = \dfrac{2 + \sqrt{22}}{6} = r_3$이고, [[periodic-continued-fraction|주기 연분수]]의 (4)에 의해 $\alpha$의 연분수 전개는 $3$부터 주기 $6$을 갖는다. 그 (1)에 의해
$$
\alpha = [0; 1, 1, \overline{1, 8, 1, 2, 4, 2}]
$$
이다. 가장 작은 주기를 $\ell_1$이라 하면 주기 연분수의 (3)의 (ii)에 의해 $6 = s\ell_1$인 자연수 $s$가 있으므로 $\ell_1$은 $1$, $2$, $3$, $6$ 가운데 하나이고, (3)의 (i)에 의해 전개는 $3$부터 주기 $\ell_1$을 갖는다. 그런데 $a_4 = 8 \ne 1 = a_3$이므로 $\ell_1 \ne 1$이고, $a_6 = 2 \ne 8 = a_4$이므로 $\ell_1 \ne 2$이며, $a_6 = 2 \ne 1 = a_3$이므로 $\ell_1 \ne 3$이다. 따라서 가장 작은 주기는 $6$이다.

**4.** 정리의 (4)에 의해 $r_k' = \dfrac{P_k - \sqrt{22}}{Q_k}$이다. $\sqrt{22} < 5 < 6$이므로 $r_1' = \dfrac{6 - \sqrt{22}}{7} > 0$이고, $1 < 4 < \sqrt{22}$이므로 $r_2' = \dfrac{1 - \sqrt{22}}{3} < 0$이다.

정리의 (4)($k = 0$)에 의해 $\alpha - \alpha' = \dfrac{2\sqrt{22}}{-2} = -\sqrt{22}$이므로 $\dfrac{|\alpha - \alpha'|}{2} = \dfrac{\sqrt{22}}{2} > 2 > 1 = \dfrac{1}{1}$이다. 따라서 (5)의 $N$으로 $1$을 잡을 수 있고, 그러면 (5)는 $k \ge 3$에서 $r_k' < 0$이라고 말한다. 표의 $2 \le k \le 8$에서는 $P_k \le 4 < \sqrt{22}$이고 $Q_k > 0$이므로 $r_k' < 0$이어서 실제로는 $k = 2$부터 음수가 나오지만, $k = 1$에서는 $r_1' > 0$이어서 (6)이 적용되지 않는다. 실제로 $P_1 = 6$은 (6)의 범위 $-4 \le P_k \le 4$를 벗어난다. 설정의 $m$은 $4$이므로 $M = (2 \cdot 4 + 1)^2 = 81$이고 $K = N + 2 = 3$이다. (7)은 $3 \le i < j \le 84$인 되풀이가 있다고 말하고, 2에서 찾은 $i = 3$, $j = 9$는 그 범위에서도 맨 앞쪽이다.
:::

:::exercise[Q 가 양수일 때 바닥을 정수 나눗셈으로 구하기]
$D$를 제곱수가 아닌 자연수, $m = \lfloor \sqrt{D} \rfloor$이라 하자.

1. 정수 $P$와 자연수 $Q$에 대하여
   $$
   \left\lfloor \frac{P + \sqrt{D}}{Q} \right\rfloor = \left\lfloor \frac{P + m}{Q} \right\rfloor
   $$
   임을 보이고, 따라서 이것은 $P + m$을 $Q$로 나눈 [[division-theorem|나눗셈 정리]]의 몫임을 보여라.
2. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 설정에서 $k \ge 1$이고 $Q_k \ge 1$이면 $a_k$는 $P_k + m$을 $Q_k$로 나눈 몫임을 보이고, 정리의 (5)의 $N$에 대하여 $k \ge N + 2$이면 늘 그렇다는 것을 보여라. 문제 2의 $a_4$, $a_7$, $a_8$을 이 방법으로 다시 구하라.
:::

:::solution
**1.** [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $m' < \sqrt{D} < m' + 1$인 자연수 $m'$이 있고, [[floor-function|바닥 함수]]의 (1)에 의해 $m' = \lfloor \sqrt{D} \rfloor = m$이다. 그러므로 $m$은 자연수이다.

$x = \dfrac{P + \sqrt{D}}{Q}$, $y = \dfrac{P + m}{Q}$로 두고 정수 $n$을 아무것이나 잡자. $Q > 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (iv)와 (2)의 (ii)에 의해 $n \le x$인 것은 정확히 $nQ \le P + \sqrt{D}$일 때, 곧 $nQ - P \le \sqrt{D}$일 때이다. $nQ - P$는 정수이므로 바닥 함수의 (1)의 (i)에 의해 $nQ - P \le \sqrt{D}$인 것은 정확히 $nQ - P \le \lfloor \sqrt{D} \rfloor = m$일 때이다. 같은 두 성질을 거꾸로 쓰면 이것은 정확히 $n \le y$일 때이다. 따라서 모든 정수 $n$에서 "$n \le x$"와 "$n \le y$"는 같은 말이고, 바닥 함수의 (1)의 (i)을 $x$와 $y$에 쓰면 모든 정수 $n$에서 "$n \le \lfloor x \rfloor$"와 "$n \le \lfloor y \rfloor$"도 같은 말이다. $n = \lfloor x \rfloor$를 넣으면 $\lfloor x \rfloor \le \lfloor y \rfloor$이고, $n = \lfloor y \rfloor$를 넣으면 $\lfloor y \rfloor \le \lfloor x \rfloor$이므로 실수의 순서의 성질의 (1)의 (ii)에 의해 $\lfloor x \rfloor = \lfloor y \rfloor$이다. $P + m$은 정수이고 $Q$는 자연수이므로, 바닥 함수의 (4)에 의해 $\lfloor y \rfloor$는 $P + m$을 $Q$로 나눈 몫이다.

**2.** 정리의 설정의 $m$은 $m < \sqrt{D} < m + 1$인 자연수이므로 1의 처음 줄과 같이 $\lfloor \sqrt{D} \rfloor$이다. 정리의 (3)에 의해 $P_k$, $Q_k$는 정수이고, (2)에 의해 $a_k = \left\lfloor \dfrac{P_k + \sqrt{D}}{Q_k} \right\rfloor$이다. $Q_k \ge 1$이면 $Q_k$는 자연수이므로 1을 $P = P_k$, $Q = Q_k$에 쓰면 $a_k$는 $P_k + m$을 $Q_k$로 나눈 몫이다. $k \ge N + 2$이면 정리의 (5)에 의해 $r_k' < 0$이고 $k \ge 3 \ge 1$이므로, 정리의 (6)에 의해 $1 \le Q_k$이다. 따라서 이때 늘 위의 방법을 쓸 수 있다.

문제 2에서 $m = 4$이다. $(P_4, Q_4) = (4, 1)$이고 $8 = 8 \cdot 1 + 0$이므로 $a_4 = 8$, $(P_7, Q_7) = (4, 2)$이고 $8 = 4 \cdot 2 + 0$이므로 $a_7 = 4$, $(P_8, Q_8) = (4, 3)$이고 $8 = 2 \cdot 3 + 2$이므로 $a_8 = 2$이다. 모두 문제 2의 표와 같다.
:::

:::exercise[√a + √b 꼴의 수와 √(11 + 2√30)]
1. 자연수 $a$, $b$에 대하여 $a$, $b$, $ab$가 모두 제곱수가 아니면 $\sqrt{a} + \sqrt{b}$는 이차 무리수가 아님을 보여라.
2. $\sqrt{11 + 2\sqrt{30}}$은 이차 무리수가 아님을 보여라. 문제 1의 $\sqrt{55 + 10\sqrt{30}}$과 무엇이 다른가?
:::

:::solution
**1.** 먼저 작은 사실 하나를 보인다.

**보조 사실.** $d$가 제곱수가 아닌 자연수이고 $\gamma \in \mathbb{Q}(\sqrt{d})$가 유리수가 아니며 $\gamma^2$은 유리수이면, $\gamma = y\sqrt{d}$인 유리수 $y$가 있다.

[[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (1)에 의해 $\gamma = x + y\sqrt{d}$인 유리수 $x$, $y$가 있고, 같은 (1)의 곱셈 공식에 의해
$$
\gamma^2 = (x^2 + dy^2) + 2xy\sqrt{d}
$$
이다. $\gamma^2 \in \mathbb{Q}$이므로 같은 (1)("$\mathbb{Q}$에 드는 것은 정확히 $\sqrt{d}$의 계수가 $0$일 때")에 의해 $2xy = 0$이다. $\gamma \notin \mathbb{Q}$이므로 같은 (1)에 의해 $y \ne 0$이고, 따라서 $x = 0$이다.

이제 $\alpha = \sqrt{a} + \sqrt{b}$가 이차 무리수라고 하자. [[quadratic-irrational|이차 무리수]]의 (3)에 의해 $\alpha \in \mathbb{Q}(\sqrt{d})$인 제곱수가 아닌 자연수 $d$가 있다. $K = \mathbb{Q}(\sqrt{d})$는 $\mathbb{Q}$를 포함하는 $\mathbb{R}$의 부분체이다(실수 속의 ℚ(√d)의 (1)).

- $a = b$이면 $ab = a^2$이 제곱수이므로 가정에 어긋난다. 따라서 $a \ne b$이다.
- [[square-root-exists|제곱근의 존재]]의 (1), (2)에 의해 $\sqrt{a}\sqrt{a} = a$, $\sqrt{b}\sqrt{b} = b$, $\sqrt{a}\sqrt{b} = \sqrt{ab}$이므로 $\alpha^2 = a + b + 2\sqrt{ab}$이다. $K$는 체이므로 $\sqrt{ab} = \dfrac{\alpha^2 - a - b}{2} \in K$이다.
- 같은 등식으로 $\alpha\sqrt{ab} = \sqrt{a}\sqrt{a}\sqrt{b} + \sqrt{b}\sqrt{a}\sqrt{b} = a\sqrt{b} + b\sqrt{a}$이므로 $a\sqrt{b} + b\sqrt{a} \in K$이고,
  $$
  \begin{aligned}
  &(a\sqrt{b} + b\sqrt{a}) - a\alpha \\
  &\quad = (b - a)\sqrt{a} \in K
  \end{aligned}
  $$
  이다. $b - a \ne 0$이므로 $\sqrt{a} \in K$이고, $\sqrt{b} = \alpha - \sqrt{a} \in K$이다.
- [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{a}$, $\sqrt{b}$, $\sqrt{ab}$는 무리수이다. $(\sqrt{a})^2 = a$와 $(\sqrt{b})^2 = b$는 유리수이므로 보조 사실에 의해 $\sqrt{a} = u\sqrt{d}$, $\sqrt{b} = v\sqrt{d}$인 유리수 $u$, $v$가 있다.

그러면 $\sqrt{ab} = \sqrt{a}\sqrt{b} = uv\sqrt{d}\sqrt{d} = uvd$는 유리수이어서 $\sqrt{ab}$가 무리수라는 것과 어긋난다. 따라서 $\alpha$는 이차 무리수가 아니다.

**2.** 제곱근의 존재의 (1), (2)에 의해
$$
\begin{aligned}
(\sqrt{5} + \sqrt{6})^2 &= 5 + 2\sqrt{30} + 6 \\
&= 11 + 2\sqrt{30}
\end{aligned}
$$
이고 $\sqrt{5} + \sqrt{6} \ge 0$이므로, 제곱근의 존재의 (1)에 의해 $\sqrt{11 + 2\sqrt{30}} = \sqrt{5} + \sqrt{6}$이다. $5$, $6$, $30$은 제곱수가 아니다($2^2 < 5 < 6 < 3^2$, $5^2 < 30 < 6^2$이고, 문제 1의 준비와 같은 논법). 따라서 1에 의해 $\sqrt{11 + 2\sqrt{30}}$은 이차 무리수가 아니다.

두 수 모두 $\sqrt{p + q\sqrt{30}}$ 꼴이지만, 문제 1에서는 그 값이 $\mathbb{Q}(\sqrt{30})$의 원소 $5 + \sqrt{30}$이었고 여기서는 1에 의해 이차 무리수가 아닌 $\sqrt{5} + \sqrt{6}$이다.
:::

:::exercise[3 다음에 1, 7 이 되풀이되는 연분수]
$x = [3; \overline{1, 7}]$이라 하자.

1. [[periodic-implies-quadratic-irrational|주기 연분수는 이차 무리수 (오일러)]]의 (1), (2)를 써서 $x = \dfrac{-1 + \sqrt{77}}{2}$임을 보이고 $x'$을 구하라.
2. $x$를 근으로 갖는 정수 계수 이차식을 하나 써라.
3. $(P_0, Q_0, D) = (-1, 2, 77)$에서 시작한 [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 점화식으로 $x$의 연분수 전개를 다시 구해, 처음 열과 같음을 확인하라.
:::

:::solution
$64 < 77 < 81$이므로 문제 1의 준비와 같은 논법으로 $77$은 제곱수가 아니고, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $8 < \sqrt{77} < 9$이다.

**1.** $x$의 열 $a$는 $a_0 = 3$이고 $k \ge 1$에서 $1, 7$이 되풀이되는 열이므로, [[periodic-continued-fraction|주기 연분수]]의 (1)에 의해 무한 단순 연분수이고 $1$부터 주기 $2$를 갖는다. $y = r_1$로 두면 오일러 정리의 (2)의 (i)에 의해 $y$는 $0$부터 주기 $2$를 갖는 순순환 연분수 $b = 1, 7, 1, 7, \dots$의 값이다.

$b$의 수렴분수의 분자와 분모는 [[continued-fraction-convergents|수렴분수와 점화식]]의 정의에 의해 $p_0 = 1$, $p_1 = 7 \cdot 1 + 1 = 8$, $q_0 = 1$, $q_1 = 7$이다. 오일러 정리의 (1)의 (i)($\ell = 2$)에 의해 $f(t) = 7t^2 + (1 - 8)t - 1 = 7t^2 - 7t - 1$은 $f(y) = 0$을 만족하고, (1)의 (ii)에 의해 $y$는 이차 무리수이며 $f(t) = 0$인 실수 $t$는 정확히 $y$와 $y'$이다. [[quadratic-irrational|이차 무리수]]의 (2)($a = 7$, $b = -7$, $c = -1$, $\Delta = 49 + 28 = 77$)에 의해 $y$는 $\dfrac{7 + \sqrt{77}}{14}$이거나 $\dfrac{7 - \sqrt{77}}{14}$이다. 주기 연분수의 (1)에 의해 순순환 연분수의 값은 $1$보다 크고, $\sqrt{77} > 7$이므로 $\dfrac{7 - \sqrt{77}}{14} < 0$이다. 따라서
$$
y = \frac{7 + \sqrt{77}}{14}
$$
이다.

다음으로 오일러 정리의 (2)의 (iii)($n_0 = 1$)을 쓴다. $a$의 $p_0 = 3$, $p_{-1} = 1$, $q_0 = 1$, $q_{-1} = 0$이므로
$$
\begin{aligned}
x &= \frac{3y + 1}{y} = 3 + \frac{14}{7 + \sqrt{77}} \\
&= 3 + \frac{14(\sqrt{77} - 7)}{77 - 49} \\
&= 3 + \frac{\sqrt{77} - 7}{2} = \frac{-1 + \sqrt{77}}{2}
\end{aligned}
$$
이다. [[quadratic-irrational-normal-form|이차 무리수의 표준꼴]]의 (3)의 (ii)($P = -1$, $Q = 2$, $D = 77$)에 의해 $x' = \dfrac{-1 - \sqrt{77}}{2}$이다.

**2.** 표준꼴의 (3)의 (iii)에 의해 $x + x' = \dfrac{-2}{2} = -1$, $xx' = \dfrac{1 - 77}{4} = -19$이다. $x = -\tfrac{1}{2} + \tfrac{1}{2}\sqrt{77}$이므로 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (4)의 (ii)에 의해 모든 실수 $t$에서 $t^2 + t - 19 = (t - x)(t - x')$이고, $x$는 정수 계수 이차식 $t^2 + t - 19$의 근이다.

**3.** $D - P_0^2 = 77 - 1 = 76 = 2 \cdot 38$이므로 $Q_0 \mid D - P_0^2$이고, $x = \dfrac{-1 + \sqrt{77}}{2}$는 이차 무리수이므로 정리의 설정을 만족한다. 정리의 (1), (2)의 점화식으로 계산하고, $a_k$는 문제 2처럼 $8 < \sqrt{77} < 9$에서 나오는 범위와 [[floor-function|바닥 함수]]의 (1)로 정한다.

- $k = 0$: $\dfrac{7}{2} < x < 4$이므로 $a_0 = 3$이다. $P_1 = 3 \cdot 2 + 1 = 7$, $Q_1 = \dfrac{77 - 49}{2} = 14$이다.
- $k = 1$: $\dfrac{15}{14} < r_1 < \dfrac{16}{14}$이므로 $a_1 = 1$이다. $P_2 = 1 \cdot 14 - 7 = 7$, $Q_2 = \dfrac{28}{14} = 2$이다.
- $k = 2$: $\dfrac{15}{2} < r_2 < 8$이므로 $a_2 = 7$이다. $P_3 = 7 \cdot 2 - 7 = 7$, $Q_3 = \dfrac{28}{2} = 14$이다.

$(P_3, Q_3) = (P_1, Q_1)$이므로 정리의 (1)에 의해 $r_3 = r_1$이고, 주기 연분수의 (4)에 의해 $x$의 연분수 전개는 $1$부터 주기 $2$를 가지며 그 (1)에 의해 $[3; \overline{1, 7}]$이다. 처음 열과 같다. 이것은 [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (1)이 말하는 대로이다.
:::

:::exercise[Q 가 음수인 (2 + √22)/(−6) 의 바닥]
$D = 22$로 두자($m = \lfloor \sqrt{22} \rfloor = 4$).

1. $(P, Q) = (2, -6)$이면 $Q \mid D - P^2$인데 $\left\lfloor \dfrac{2 + \sqrt{22}}{-6} \right\rfloor \ne \left\lfloor \dfrac{2 + 4}{-6} \right\rfloor$임을 보여라.
2. 일반적으로 $D$가 제곱수가 아닌 자연수, $m = \lfloor \sqrt{D} \rfloor$, $P$가 정수, $Q \le -1$이면
   $$
   \left\lfloor \frac{P + \sqrt{D}}{Q} \right\rfloor = \left\lfloor \frac{P + m + 1}{Q} \right\rfloor
   $$
   임을 보여라. 1의 수와 문제 2의 $a_0$으로 확인하라.
:::

:::solution
**1.** $22 - 2^2 = 18 = (-6) \cdot (-3)$이므로 $Q \mid D - P^2$이다. 문제 2의 1에서 본 $4 < \sqrt{22} < 5$에 의해 $6 < 2 + \sqrt{22} < 7$이고, 음수 $-\tfrac{1}{6}$을 곱하면([[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (ii)) $-\tfrac{7}{6} < \dfrac{2 + \sqrt{22}}{-6} < -1$이다. $-2 \le -\tfrac{7}{6}$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 왼쪽은 $-2$이다. 한편 $\dfrac{2 + 4}{-6} = -1$은 정수이므로 오른쪽은 $-1$이다. 두 값이 다르므로 문제 3의 1은 $Q$가 자연수라는 가정 없이는 성립하지 않는다.

**2.** 문제 3의 1의 처음 줄과 같이 $m < \sqrt{D} < m + 1$이고, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{D}$는 무리수이다. 정수 $k$에 대하여 다음이 성립한다.

- $k \ge \sqrt{D}$이면 $k$는 유리수이므로 $k \ne \sqrt{D}$이고 $k > \sqrt{D} > m$이며, (Z1)에 의해 $k \ge m + 1$이다.
- 거꾸로 $k \ge m + 1$이면 $k > \sqrt{D}$이다.

곧 정수 $k$에 대하여 $k \ge \sqrt{D}$인 것은 정확히 $k \ge m + 1$일 때이다.

$x = \dfrac{P + \sqrt{D}}{Q}$, $y = \dfrac{P + m + 1}{Q}$로 두고 정수 $n$을 잡자. $Q < 0$이고 실수의 순서의 성질의 (6)의 (i)에 의해 $Q^{-1} < 0$이므로, 같은 성질의 (4)의 (iii)을 $Q$와 $Q^{-1}$에 한 번씩 쓰면 $n \le x$인 것은 정확히 $nQ \ge P + \sqrt{D}$일 때, 곧 (2)의 (ii)에 의해 $nQ - P \ge \sqrt{D}$일 때이다. 위의 사실에 의해 이것은 정확히 $nQ - P \ge m + 1$일 때이고, 같은 두 성질을 거꾸로 쓰면 정확히 $n \le y$일 때이다. 문제 3의 1의 끝과 같은 논법(바닥 함수의 (1)의 (i)을 $x$와 $y$에 쓰고 $n = \lfloor x \rfloor$, $n = \lfloor y \rfloor$를 넣는다)으로 $\lfloor x \rfloor = \lfloor y \rfloor$이다.

확인: 1에서 $\dfrac{2 + 4 + 1}{-6} = -\dfrac{7}{6}$이고 $-2 \le -\tfrac{7}{6} < -1$이므로 그 바닥은 $-2$로 1의 값과 같다. 문제 2의 $k = 0$에서 $(P_0, Q_0) = (-6, -2)$이고 $\dfrac{-6 + 4 + 1}{-2} = \dfrac{1}{2}$의 바닥은 $0 = a_0$이다.
:::
