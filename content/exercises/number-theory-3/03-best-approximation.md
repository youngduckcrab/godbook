---
written_by: Claude
status: reviewed
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "丢番图逼近, 渐近分数的判定 소절의 定理（Vahlen）과 그 证明, continued-fraction.md:975–994 — 문제 '이웃한 두 수렴분수 가운데 하나'와 같은 정리와 같은 증명(x 가 두 수렴분수 사이에 있어 두 거리의 합이 1/(q_k q_{k+1}) 이 된다). 출처는 q_k = q_{k+1} 에서 k = 0, a_1 = 1 로 마무리한다"
  - ref: oi-wiki-continued-fraction-pell
    loc: "丢番图逼近, 用渐近分数逼近实数 소절의 定理（Dirichlet）과 그 证明, continued-fraction.md:597–617 — 문제 '수렴분수로 얻는 디리클레 근사'와 닮은 발상(수렴분수가 |x − p/q| < 1/q² 인 기약분수를 준다)"
  - ref: oi-wiki-continued-fraction-pell
    loc: "丢番图逼近, 第一类最佳逼近：中间分数 소절, continued-fraction.md:700–844 — 문제 '가장 가깝지만 최선 근사가 아닌 분수'와 같은 발상(분모가 q 이하인 분수 가운데 x 에 가장 가까운 분수가 |qx − p| 로 재는 최선 근사와 다를 수 있다)"
added: 2026-12-08
---

:::exercise[√10의 수렴분수와 분모가 100 이하인 가장 좋은 분수]
1. $\sqrt{10}$은 무리수이고 그 연분수 전개는 $3, 6, 6, 6, \dots$($0$번째 항이 $3$이고 $k \ge 1$에서 $k$번째 항이 $6$)임을 보여라.
2. $\sqrt{10}$의 수렴분수 $c_0$, $c_1$, $c_2$, $c_3$을 구하라.
3. $0$ 이상인 모든 $n$에서 $\dfrac{1}{8 q_n^2} < |\sqrt{10} - c_n| < \dfrac{1}{6 q_n^2}$임을 보여라.
4. $1 \le q \le 100$인 정수 $q$와 정수 $p$ 가운데 $|q\sqrt{10} - p|$를 가장 작게 하는 것은 $p = 117$, $q = 37$ 하나뿐임을 보여라.
:::

:::solution
**1.** [[continued-fraction-examples|무한 연분수의 예]]의 (1)의 (i)를 $n = 6$에 쓰면 모든 항이 $6$인 무한 단순 연분수의 값은 $\dfrac{6 + \sqrt{40}}{2}$이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{4} = \sqrt{2 \cdot 2} = 2$이고 $\sqrt{40} = \sqrt{4}\sqrt{10} = 2\sqrt{10}$이므로 그 값은 $3 + \sqrt{10}$이다. [[infinite-continued-fraction|무한 단순 연분수]]의 (4)를 $m = -3$에 쓰면 $3, 6, 6, 6, \dots$는 값이 $\sqrt{10}$인 무한 단순 연분수이다. [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 $\sqrt{10}$은 무리수이고, [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (2)에 의해 $\sqrt{10}$의 연분수 전개는 이 열이다.

**2.** [[continued-fraction-convergents|수렴분수와 점화식]]의 정의 $p_k = a_k p_{k-1} + p_{k-2}$, $q_k = a_k q_{k-1} + q_{k-2}$($p_{-1} = 1$, $p_0 = 3$, $q_{-1} = 0$, $q_0 = 1$)로 계산하면
$$
\begin{aligned}
p_1 &= 6 \cdot 3 + 1 = 19, \\
q_1 &= 6 \cdot 1 + 0 = 6, \\
p_2 &= 6 \cdot 19 + 3 = 117, \\
q_2 &= 6 \cdot 6 + 1 = 37, \\
p_3 &= 6 \cdot 117 + 19 = 721, \\
q_3 &= 6 \cdot 37 + 6 = 228
\end{aligned}
$$
이므로 $c_0 = 3$, $c_1 = \dfrac{19}{6}$, $c_2 = \dfrac{117}{37}$, $c_3 = \dfrac{721}{228}$이다.

**3.** 1에 의해 $\sqrt{10}$의 수렴분수는 [[convergent-error-bounds|수렴분수의 오차 어림]]의 뜻의 수렴분수이고, $0$ 이상인 모든 $n$에서 $a_{n+1} = 6$이다. 그 항목의 (1)에 $a_{n+1} = 6$을 넣으면 $\dfrac{1}{8 q_n^2} < |\sqrt{10} - c_n| < \dfrac{1}{6 q_n^2}$이다.

**4.** $1 \le q \le 100$이면 $q < 228 = q_3$이므로 [[convergents-are-best-approximations|수렴분수와 최선 근사]]의 (1)을 $n = 2$에 쓸 수 있다. 그러면 모든 정수 $p$에서 $|q\sqrt{10} - p| \ge |37\sqrt{10} - 117|$이고 등호는 $p = 117$, $q = 37$일 때만 성립한다. $37 \le 100$이므로 $p = 117$, $q = 37$은 범위 안에 있고, 따라서 가장 작게 하는 것은 이것 하나뿐이다. 수로 보면 $|37\sqrt{10} - 117| = 0.00427\cdots$이다.
:::

:::exercise[이웃한 두 수렴분수 가운데 하나]
$x$를 무리수, $p_k$, $q_k$, $c_k$를 $x$의 것이라 하자. $0$ 이상인 모든 $n$에서, 두 수렴분수 $c_n$과 $c_{n+1}$ 가운데 적어도 하나는
$$
\Bigl|x - \frac{p_k}{q_k}\Bigr| < \frac{1}{2 q_k^2}
$$
($k = n$ 또는 $k = n + 1$)을 만족함을 보여라.
:::

:::solution
$p_k$, $q_k$, $c_k$는 [[convergent-error-bounds|수렴분수의 오차 어림]]의 것이고, 그것은 $x$의 연분수 전개라는 무한 단순 연분수의 것이다. 둘 다 만족하지 않는다고 하자. 곧
$$
\begin{gathered}
|x - c_n| \ge \frac{1}{2 q_n^2}, \\
|x - c_{n+1}| \ge \frac{1}{2 q_{n+1}^2}
\end{gathered}
$$
이라 하자.

$n$과 $n + 1$ 가운데 하나는 짝수이고 하나는 홀수이므로 [[infinite-continued-fraction|무한 단순 연분수]]의 (2)에 의해 $x$는 $c_n$과 $c_{n+1}$ 사이에 엄격하게 놓인다. $c_n < x < c_{n+1}$이면 $c_{n+1} - c_n = (x - c_n) + (c_{n+1} - x)$이고, $c_{n+1} < x < c_n$이면 $c_n - c_{n+1} = (c_n - x) + (x - c_{n+1})$이므로, 어느 쪽이든 [[absolute-value|절댓값]]의 (1), (3)에 의해
$$
|c_{n+1} - c_n| = |x - c_n| + |x - c_{n+1}|
$$
이다. [[convergent-determinant-identity|수렴분수의 행렬식 항등식]]의 (3)의 (i)와 (6)에 의해 $c_{n+1} - c_n = \dfrac{(-1)^{n+2}}{q_{n+1} q_n}$이므로 왼쪽은 $\dfrac{1}{q_n q_{n+1}}$이다. 따라서
$$
\frac{1}{q_n q_{n+1}} \ge \frac{1}{2 q_n^2} + \frac{1}{2 q_{n+1}^2}
$$
이다. 양수 $2 q_n^2 q_{n+1}^2$을 곱하면 $2 q_n q_{n+1} \ge q_{n+1}^2 + q_n^2$, 곧 $(q_n - q_{n+1})^2 \le 0$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)에 의해 제곱은 $0$ 이상이므로 $(q_n - q_{n+1})^2 = 0$이고, 같은 성질의 (5)의 (i)에 의해 $q_n = q_{n+1}$이다. 이 공통의 값을 $q$라 하면 위 부등식의 두 변은 모두 $\dfrac{1}{q^2}$이 되어 등호가 성립한다. 그런데 $|x - c_n| > \dfrac{1}{2q^2}$이었다면 두 항의 합이 $\dfrac{1}{q^2}$보다 커지므로 $|x - c_n| = \dfrac{1}{2q^2}$이다. 그러면 $x = c_n + \dfrac{1}{2q^2}$이거나 $x = c_n - \dfrac{1}{2q^2}$이고, 어느 쪽이든 $x$는 유리수끼리의 합이나 차이므로 [[rational-numbers-field|유리수체]]의 (1)에 의해 유리수이다. 이것은 $x$가 무리수라는 데 어긋난다. 따라서 $c_n$과 $c_{n+1}$ 가운데 적어도 하나는 주어진 부등식을 만족한다.

$q_n = q_{n+1}$은 실제로 일어날 수 있는 경우이다. $n = 0$이고 $a_1 = 1$이면 $q_0 = q_1 = 1$이다. 그래서 증명은 $q_n < q_{n+1}$에 기대지 않고 $x$가 무리수라는 것으로 마무리한다.
:::

:::exercise[x² − dy²이 작은 양수인 분수]
$d$를 자연수라 하고 $\sqrt{d}$가 무리수라 하자.

1. 자연수 $x$, $y$가 $0 < x^2 - d y^2 < \sqrt{d}$를 만족하면 $\dfrac{x}{y}$는 $\sqrt{d}$의 수렴분수임을 보여라. 또 $\gcd(x, y) = 1$이면 $x = p_n$, $y = q_n$인 $n$이 있음을 보여라.
2. $\sqrt{5}$가 무리수임을 보이고, 연분수 전개를 계산하지 않고 $\dfrac{9}{4}$와 $\dfrac{161}{72}$가 $\sqrt{5}$의 수렴분수임을 보여라.
:::

:::solution
**1.** $y\sqrt{d} \ge 0$이고 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $(y\sqrt{d})^2 = d y^2 < x^2$이며 $x > 0$이므로, [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)에 의해 $y\sqrt{d} < x$이다. 그러면 $x + y\sqrt{d} > 2y\sqrt{d} > 0$이고 $(x - y\sqrt{d})(x + y\sqrt{d}) = x^2 - d y^2$이므로
$$
\frac{x}{y} - \sqrt{d} = \frac{x - y\sqrt{d}}{y} = \frac{x^2 - d y^2}{y\,(x + y\sqrt{d})}
$$
이고 이것은 양수이다. 분자는 $\sqrt{d}$보다 작고 분모는 $2y^2\sqrt{d}$보다 크므로(실수의 순서의 성질의 (6)의 (ii), (4)의 (i))
$$
0 < \frac{x}{y} - \sqrt{d} < \frac{\sqrt{d}}{2 y^2 \sqrt{d}} = \frac{1}{2y^2}
$$
이다. [[legendre-convergent-criterion|르장드르의 수렴분수 판정]]에 의해 $\dfrac{x}{y} = c_n$인 $n$이 있고, $\gcd(x, y) = 1$이면 $x = p_n$, $y = q_n$이다.

**2.** 황금비 $\alpha = \dfrac{1 + \sqrt{5}}{2}$는 [[continued-fraction-examples|무한 연분수의 예]]의 (2)의 (i)에 의해 무한 단순 연분수의 값이므로 [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 무리수이다. $\sqrt{5}$가 유리수라면 [[rational-numbers-field|유리수체]]의 (1)에 의해 $\alpha = (1 + \sqrt{5}) \cdot 2^{-1}$도 유리수이므로, $\sqrt{5}$는 무리수이다.

$1 < 5$이므로 제곱근의 존재의 (2)에 의해 $1 = \sqrt{1 \cdot 1} < \sqrt{5}$이다. 그런데
$$
\begin{aligned}
9^2 - 5 \cdot 4^2 &= 81 - 80 = 1, \\
161^2 - 5 \cdot 72^2 &= 25921 - 25920 = 1
\end{aligned}
$$
이므로 두 쌍 모두 $0 < x^2 - 5y^2 < \sqrt{5}$를 만족한다. 1에 의해 $\dfrac{9}{4}$와 $\dfrac{161}{72}$는 $\sqrt{5}$의 수렴분수이다. $\gcd(9, 4) = 1$이고 $\gcd(161, 72) = 1$($161 = 7 \cdot 23$, $72 = 2^3 \cdot 3^2$)이므로 이들은 어떤 $n$에서의 $p_n$, $q_n$이기도 하다.
:::

:::exercise[수렴분수로 얻는 디리클레 근사]
$x$를 무리수, $N$을 자연수라 하고, $p_k$, $q_k$를 $x$의 것이라 하자.

1. $q_k \le N$인 $0$ 이상인 정수 $k$ 가운데 가장 큰 것이 있음을 보여라. 이것을 $n$이라 하자.
2. $|q_n x - p_n| < \dfrac{1}{N + 1}$임을 보여라. 곧 [[dirichlet-approximation-theorem|디리클레 근사 정리]]의 $p$, $q$로 $p_n$, $q_n$을 잡을 수 있다.
3. $1 \le q \le N$인 모든 정수 $q$와 모든 정수 $p$에서 $|qx - p| \ge |q_n x - p_n|$임을 보여라.
4. 황금비 $\alpha$와 $N = 20$에서 $n$, $p_n$, $q_n$을 구하라.
:::

:::solution
**1.** $A = \{k \in \mathbb{Z} : k \ge 0 \text{이고 } q_k \le N\}$으로 두자. $q_0 = 1 \le N$이므로 $0 \in A$이다. [[convergent-error-bounds|수렴분수의 오차 어림]]의 (3)에 의해 $q_k \ge k$이므로 $k \in A$이면 $k \le q_k \le N$이고, $A$는 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 (4)에 의해 $A$는 최대 원소 $n$을 갖는다. $n + 1 \notin A$이므로 $q_{n+1} > N$이고, 정수이므로 $q_{n+1} \ge N + 1$이다.

**2.** [[continued-fraction-tail|연분수의 꼬리와 완전몫]]의 (5)에 의해 $|q_n x - p_n| < \dfrac{1}{q_{n+1}}$이고, $q_{n+1} \ge N + 1 > 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)(같으면 그대로)에 의해 $\dfrac{1}{q_{n+1}} \le \dfrac{1}{N + 1}$이다. 따라서 $|q_n x - p_n| < \dfrac{1}{N + 1}$이고, $1 \le q_n \le N$이며 수렴분수의 오차 어림의 (3)에 의해 $\gcd(p_n, q_n) = 1$이다.

**3.** $1 \le q \le N < q_{n+1}$이므로 [[convergents-are-best-approximations|수렴분수와 최선 근사]]의 (1)에 의해 $|qx - p| \ge |q_n x - p_n|$이다. 곧 2의 $p_n$, $q_n$은 디리클레 근사 정리가 주는 범위 $1 \le q \le N$ 안에서 $|qx - p|$를 가장 작게 하는 쌍이다.

**4.** [[continued-fraction-examples|무한 연분수의 예]]의 (2)의 (i)에 의해 모든 항이 $1$인 무한 단순 연분수의 값이 $\alpha$이고 그 $p_k = F_{k+2}$, $q_k = F_{k+1}$이다. [[rational-iff-terminating-expansion|유리수와 멈추는 전개]]의 (1)에 의해 $\alpha$는 무리수이고 [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (2)에 의해 그 연분수 전개는 이 열이므로, 이것이 $\alpha$의 $p_k$, $q_k$이다. 피보나치 수는 $F_1, \dots, F_8 = 1, 1, 2, 3, 5, 8, 13, 21$이므로 $q_6 = F_7 = 13 \le 20 < 21 = F_8 = q_7$이다. 따라서 $n = 6$, $q_6 = 13$, $p_6 = F_8 = 21$이고, 2에 의해 $|13\alpha - 21| < \dfrac{1}{21}$이다. 수로 보면 $|13\alpha - 21| = 0.0344\cdots$이다.
:::

:::exercise[가장 가깝지만 최선 근사가 아닌 분수]
$x = \sqrt{5}$라 하자.

1. $2.23 < x < 2.24$임을 보여라.
2. 분모가 $3$ 이하인 분수 $\dfrac{p'}{q'}$($p'$은 정수, $q' \in \{1, 2, 3\}$) 가운데 $\dfrac{p'}{q'} \ne \dfrac{7}{3}$인 것은 모두 $\Bigl|x - \dfrac{p'}{q'}\Bigr| > \Bigl|x - \dfrac{7}{3}\Bigr|$을 만족함을 보여라. 곧 분모가 $3$ 이하인 분수 가운데 $x$에 가장 가까운 것은 $\dfrac{7}{3}$이다.
3. 그런데도 $\dfrac{7}{3}$은 $x$의 [[best-approximation-of-the-second-kind|둘째 종류의 최선 유리 근사]]가 아님을 보여라.
:::

:::solution
**1.** $2.23^2 = 4.9729 < 5 < 5.0176 = 2.24^2$이므로 [[square-root-exists|제곱근의 존재]]의 (2)(제곱근은 순서를 지키고 $\sqrt{aa} = a$)에 의해 $2.23 < \sqrt{5} < 2.24$이다.

**2.** 1에서 각 변에 $3$을 곱하면 $6.69 < 3x < 6.72$이므로 $-0.31 < 3x - 7 < -0.28$이고, [[absolute-value|절댓값]]의 (1)에 의해 $0.28 < |3x - 7| < 0.31$이다. 따라서 $\Bigl|x - \dfrac{7}{3}\Bigr| = \dfrac{|3x - 7|}{3} < \dfrac{0.31}{3} < 0.11$이다.

$p'$은 정수이므로 실수 $t$에 대하여 $|t - p'|$은 $p' \le \lfloor t \rfloor$이면 $t - p' \ge t - \lfloor t \rfloor$이고, $p' \ge \lfloor t \rfloor + 1$이면 $p' - t \ge \lfloor t \rfloor + 1 - t$이다([[floor-function|바닥 함수]]의 (1)). 이것으로 경우를 나눈다.

- $q' = 1$: $2.23 < x < 2.24$에서 $\lfloor x \rfloor = 2$이므로 $|x - p'| \ge \min\{x - 2, 3 - x\} > 0.23$이다.
- $q' = 2$: $4.46 < 2x < 4.48$에서 $|2x - p'| \ge \min\{2x - 4, 5 - 2x\} > 0.46$이므로 $\Bigl|x - \dfrac{p'}{2}\Bigr| > 0.23$이다.
- $q' = 3$이고 $p' \ne 7$: $\lfloor 3x \rfloor = 6$이므로 $p' \le 6$이면 $3x - p' \ge 3x - 6 > 0.69$이고, $p' \ge 8$이면 $p' - 3x \ge 8 - 3x > 1.28$이다. 어느 쪽이든 $\Bigl|x - \dfrac{p'}{3}\Bigr| > 0.23$이다.

세 경우 모두 $\Bigl|x - \dfrac{p'}{q'}\Bigr| > 0.23 > 0.11 > \Bigl|x - \dfrac{7}{3}\Bigr|$이다.

**3.** $\gcd(7, 3) = 1$이므로 $\dfrac{7}{3}$은 기약분수 꼴이다. $q' = 1 \le 3$, $p' = 2$로 두면 $\dfrac{2}{1} \ne \dfrac{7}{3}$이고, 1에 의해 $|1 \cdot x - 2| = x - 2 < 0.24$이며 2에 의해 $|3x - 7| > 0.28$이다. 따라서 $|1 \cdot x - 2| < |3x - 7|$이어서 최선 근사의 정의의 부등식 $|3x - 7| < |q'x - p'|$이 $p' = 2$, $q' = 1$에서 성립하지 않는다. 곧 $\dfrac{7}{3}$은 $x$의 최선 근사가 아니다.

$\dfrac{7}{3}$은 $x$와의 거리 $\Bigl|x - \dfrac{p}{q}\Bigr|$로 재면 분모가 $3$ 이하인 분수 가운데 가장 가깝지만, 최선 근사는 거리에 분모를 곱한 $|qx - p|$로 잰다. $\dfrac{7}{3}$의 거리 $0.097\cdots$에 $3$을 곱하면 $0.29\cdots$가 되어 $\dfrac{2}{1}$의 $0.236\cdots$보다 커진다.
:::
