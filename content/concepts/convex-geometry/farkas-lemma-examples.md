---
title: 파르카스 보조정리의 예
title_en: Examples of Farkas' Lemma
aliases: [해가 없다는 증거의 예, infeasibility certificate examples, examples of Farkas lemma]
kind: proposition
field: convex-geometry
msc: ["15A39", "52B11"]
level: undergrad
summary: 해가 없는 일차부등식계와 음이 아닌 해가 없는 연립방정식에서 파르카스 보조정리의 증거를 직접 구한다. 평면의 부등식 세 개로 된 계의 증거를 모두 구하고, 하나를 빼면 해가 생김을 보이며, 두 변수씩의 합이 1 이하인 세 수의 합이 가질 수 있는 가장 큰 값이 3/2 임을 증거로 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-vector-product, transpose, standard-inner-product, componentwise-order-on-rn, farkas-lemma, affine-farkas-lemma, finitely-generated-convex-cone]
proof: full
sources:
  - ref: nathanson-polytopes-farkas
    loc: "4. Convex cones, Theorem 5 (Farkas lemma), pp.7–8; 5. A duality, 예, pp.8–10"
    checked: original
    note: "세 계의 증거는 출처의 Theorem 5 를 이 사이트의 꼴로 쓴 것이다. 출처 5절도 평면에서 두 벡터가 생성하는 볼록 뿔을 부등식으로 적는 계산을 하지만 벡터는 이 항목과 다르다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이다.

1. (평면의 부등식 세 개) $x \in \mathbb{R}^2$에 관한 일차부등식계
   $$
   \begin{aligned}
   x_1 + x_2 &\le 1, \\
   -x_1 &\le -1, \\
   -x_2 &\le -1
   \end{aligned}
   $$
   의 해는 없다. 이 계를 $Ax \le b$로 쓸 때, $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^3$은 정확히 $t > 0$인 실수 $t$에 대한 $(t, t, t)$이다. 세 부등식 가운데 아무 하나를 빼면 나머지 둘을 만족하는 $x$가 있다.
2. (음이 아닌 해) $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$이고 $b = (1, 3)$이라 하자. $Ax = b$의 해는 $x = (\frac{5}{3}, -\frac{1}{3})$ 하나이고, 따라서 $x \ge 0$인 해는 없다. $y = (2, -1)$은 $A^T y \ge 0$이고 $\langle b, y \rangle < 0$이다.
3. (둘씩의 합이 $1$ 이하인 세 수) $\beta$가 실수라 하자. $x \in \mathbb{R}^3$에 관한 일차부등식계
   $$
   \begin{aligned}
   x_1 + x_2 &\le 1, \\
   x_2 + x_3 &\le 1, \\
   x_3 + x_1 &\le 1, \\
   -x_1 - x_2 - x_3 &\le -\beta
   \end{aligned}
   $$
   의 해가 있는 것은 정확히 $\beta \le \frac{3}{2}$일 때이다. $\beta > \frac{3}{2}$이면 $y = (\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, 1)$이 이 계를 $Ax \le b$로 쓴 것에 대하여 $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$을 만족한다.
:::

:::english
Between vectors $\le$ is the componentwise order.

1. (Three inequalities in the plane) The system of linear inequalities
   $$
   \begin{aligned}
   x_1 + x_2 &\le 1, \\
   -x_1 &\le -1, \\
   -x_2 &\le -1
   \end{aligned}
   $$
   in $x \in \mathbb{R}^2$ has no solution. When the system is written $Ax \le b$, the vectors $y \in \mathbb{R}^3$ with $y \ge 0$, $A^T y = 0$ and $\langle b, y \rangle < 0$ are exactly the vectors $(t, t, t)$ with $t > 0$. If any one of the three inequalities is removed, there is $x$ satisfying the other two.
2. (Nonnegative solutions) Let $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ and $b = (1, 3)$. The only solution of $Ax = b$ is $x = (\frac{5}{3}, -\frac{1}{3})$, so there is no solution with $x \ge 0$. The vector $y = (2, -1)$ satisfies $A^T y \ge 0$ and $\langle b, y \rangle < 0$.
3. (Three numbers with pairwise sums at most $1$) Let $\beta$ be a real number. The system of linear inequalities
   $$
   \begin{aligned}
   x_1 + x_2 &\le 1, \\
   x_2 + x_3 &\le 1, \\
   x_3 + x_1 &\le 1, \\
   -x_1 - x_2 - x_3 &\le -\beta
   \end{aligned}
   $$
   in $x \in \mathbb{R}^3$ has a solution exactly when $\beta \le \frac{3}{2}$. If $\beta > \frac{3}{2}$, then $y = (\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, 1)$ satisfies $y \ge 0$, $A^T y = 0$ and $\langle b, y \rangle < 0$ for the system written as $Ax \le b$.
:::

## 직관

[[farkas-lemma|파르카스 보조정리]]는 해가 없으면 증거가 있다고 말하지만 증거를 어떻게 찾는지는 진술에 나오지 않습니다. 작은 계에서는 $A^T y = 0$을 풀고 $y \ge 0$인 것을 고르면 됩니다. (1)에서는 그런 $y$가 배수를 빼면 하나뿐이고, 세 성분이 모두 양수입니다. 세 부등식을 모두 써야만 모순이 나온다는 뜻이고, 실제로 하나를 빼면 해가 생깁니다.

(3)은 해가 있고 없음이 수 $\beta$에 따라 갈리는 계입니다. 증거 $y$의 앞 세 성분은 세 부등식에 $\frac{1}{2}$씩 곱해 더하면 $x_1 + x_2 + x_3 \le \frac{3}{2}$이 된다는 것을 말합니다. 넷째 부등식은 이 합이 $\beta$ 이상이기를 요구하므로 $\beta > \frac{3}{2}$이면 어긋납니다. 하나의 $y$가 $\frac{3}{2}$보다 큰 모든 $\beta$에서 통하는 것은 $\beta$가 우변에만 있기 때문입니다.

## 증명

:::idea
각 계에서 $A^T y$와 $\langle b, y \rangle$를 계산하고, 해가 있다고 하는 곳에는 해를 적는다. (1)에서 증거를 모두 구하는 것은 $A^T y = 0$을 푸는 일이다.
:::

:::hint
(1)에서 $A^T y = 0$은 식 두 개입니다. $y_2$와 $y_3$을 $y_1$로 나타내세요.
:::

:::proof
**(1)의 증명.**
$$
\begin{gathered}
A = \begin{pmatrix} 1 & 1 \\ -1 & 0 \\ 0 & -1 \end{pmatrix}, \\
b = (1, -1, -1)
\end{gathered}
$$
이고 $A^T y = (y_1 - y_2, y_1 - y_3)$, $\langle b, y \rangle = y_1 - y_2 - y_3$이다. $A^T y = 0$인 것은 정확히 $y_1 = y_2 = y_3$일 때이고, 이 값을 $t$라 하면 $\langle b, y \rangle = -t$이다. 따라서 $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$인 $y$는 정확히 $t > 0$인 $(t, t, t)$이다. 특히 $(1, 1, 1)$이 있으므로 파르카스 보조정리의 (1)에 의해 해가 없다. 첫째 부등식을 빼면 $x = (1, 1)$이, 둘째를 빼면 $x = (0, 1)$이, 셋째를 빼면 $x = (1, 0)$이 나머지 둘을 만족한다.

**(2)의 증명.** $x_1 + 2x_2 = 1$, $2x_1 + x_2 = 3$에서 첫째 식의 두 배에서 둘째 식을 빼면 $3x_2 = -1$이고 $x_2 = -\frac{1}{3}$, $x_1 = 1 + \frac{2}{3} = \frac{5}{3}$이다. 이 $x$는 두 식을 만족한다. $x_2 < 0$이므로 $x \ge 0$인 해는 없다. $y = (2, -1)$이면 $A^T y = (2 - 2, 4 - 1) = (0, 3) \ge 0$이고 $\langle b, y \rangle = 2 - 3 = -1 < 0$이다.

**(3)의 증명.** $\beta \le \frac{3}{2}$이면 $x = (\frac{1}{2}, \frac{1}{2}, \frac{1}{2})$이 해이다. 둘씩의 합은 $1$이고 셋의 합은 $\frac{3}{2} \ge \beta$이다. $\beta > \frac{3}{2}$이라 하자.
$$
\begin{gathered}
A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \\ -1 & -1 & -1 \end{pmatrix}, \\
b = (1, 1, 1, -\beta)
\end{gathered}
$$
이고 $y = (\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, 1) \ge 0$에서 $A^T y$의 세 성분은 모두 $\frac{1}{2} + \frac{1}{2} - 1 = 0$이며 $\langle b, y \rangle = \frac{3}{2} - \beta < 0$이다. 파르카스 보조정리의 (1)에 의해 해가 없다.
:::

## 예시와 반례

:::example[(2)를 두 벡터가 생성하는 볼록 뿔로 읽기]
(2)의 $A$의 열은 $(1, 2)$와 $(2, 1)$이고, $Ax = b$, $x \ge 0$인 $x$가 없다는 것은 $(1, 3)$이 [[finitely-generated-convex-cone|유한생성 볼록 뿔]] $\operatorname{cone}((1, 2), (2, 1))$의 원소가 아니라는 말입니다. $y = (2, -1)$은 두 열과의 내적이 $0$과 $3$이고 $(1, 3)$과의 내적이 $-1$입니다. 직선 $2v_1 - v_2 = 0$은 원점과 $(1, 2)$를 지나고, $(2, 1)$과 $(1, 3)$은 이 직선의 서로 다른 쪽에 있습니다.
:::

:::example[(3)의 증거를 따라 나오는 부등식으로 읽기]
(3)의 앞 세 부등식만으로 된 계에는 해 $x = 0$이 있습니다. [[affine-farkas-lemma|일차부등식계에서 따라 나오는 부등식]]의 (1)에 의하면, 그 해에서 늘 $x_1 + x_2 + x_3 \le \beta$인 것은 정확히 $y \ge 0$, $A^T y = (1, 1, 1)$, $\langle b, y \rangle \le \beta$인 $y \in \mathbb{R}^3$이 있을 때입니다(여기서 $A$와 $b$는 앞 세 부등식의 것입니다). $A^T y = (1, 1, 1)$은 $y_1 + y_3 = 1$, $y_1 + y_2 = 1$, $y_2 + y_3 = 1$이라 $y = (\frac{1}{2}, \frac{1}{2}, \frac{1}{2})$뿐이고 이때 $\langle b, y \rangle = \frac{3}{2}$입니다. 그래서 $x_1 + x_2 + x_3$의 가장 큰 값은 $\frac{3}{2}$입니다.
:::

:::counterexample[$2x_1 \le 1$, $-2x_1 \le -1$의 정수 해]
$x \in \mathbb{R}^1$에 관한 이 계의 해는 $x_1 = \frac{1}{2}$ 하나이고 정수인 해는 없습니다. 파르카스 보조정리의 증거도 없습니다. $A^T y = 2y_1 - 2y_2 = 0$이면 $\langle b, y \rangle = y_1 - y_2 = 0$이기 때문입니다. 파르카스 보조정리는 실수 해가 있는지에 관한 것이고, 정수 해가 없다는 것까지 알려 주지는 않습니다.
:::

## 확인 질문

:::check[(1)의 셋째 부등식을 $-x_2 \le 0$으로 바꾸면 해가 있습니까?]
있습니다. $x = (1, 0)$이 $x_1 + x_2 = 1 \le 1$, $-1 \le -1$, $0 \le 0$을 만족합니다. 증거 쪽에서 보면 $A$는 그대로이므로 $A^T y = 0$인 $y$는 여전히 $(t, t, t)$이고, $\langle b, y \rangle = t - t + 0 = 0$이라 음수가 되지 않습니다.
:::

:::check[(3)에서 $\beta = 2$일 때 $y = (1, 1, 1, 2)$도 증거입니까?]
그렇습니다. 진술의 $y$에 $2$를 곱한 것이고 $A^T y = 0$, $\langle b, y \rangle = 3 - 4 = -1 < 0$입니다. 증거에 양수를 곱한 것은 늘 증거입니다.
:::
