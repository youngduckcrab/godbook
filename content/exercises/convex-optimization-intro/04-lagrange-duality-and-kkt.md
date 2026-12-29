---
written_by: Claude
status: reviewed
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "Appendix C, Example C.3, p.52 — 문제 '절댓값의 합이 가장 작은 해'와 같은 꼴의 문제(τ = 0); 9.5 Augmented Lagrangian duality, Property 9.9, p.33 — 문제 '충분히 큰 벌점'의 1과 같은 발상"
added: 2026-12-29
---

:::exercise[비용이 다른 몫으로 나누기]
$s_1, \dots, s_n$은 양수이고 $S = s_1^{-1} + \cdots + s_n^{-1}$이라 하자. $x_1 + \cdots + x_n = 1$인 $x \in \mathbb{R}^n$에서 $f(x) = s_1x_1^2 + \cdots + s_nx_n^2$을 최소화한다.

1. KKT 조건으로 최적해와 최적값을 구하고, 최적해가 하나뿐임을 보여라.
2. 쌍대함수 $q(\kappa)$를 구하고 그 최댓값이 1의 최적값과 같음을 확인하라.
3. $s = (1, 2, 6)$일 때의 최적해를 구하라. 여기에 조건 $x_1 \le \tfrac{1}{2}$을 더하면 최적해와 승수는 어떻게 되는가?
:::

:::solution
$K = \mathbb{R}^n$으로 둔다. $s_i > 0$이므로 $f$는 순볼록이다([[convexity-by-hessian|여러 변수 함수의 볼록 판정]]의 (4)). "안장점 (n)"은 [[saddle-points-and-kkt-conditions|라그랑지언의 안장점과 KKT 조건]]의 번호이다.

**1.** 정류 조건은 모든 $i$에서 $2s_ix_i + \kappa = 0$, 곧 $x_i = -\tfrac{\kappa}{2s_i}$이다. 합이 $1$이려면 $-\tfrac{\kappa S}{2} = 1$이므로 $\kappa = -\tfrac{2}{S}$이고
$$
x_i = \frac{1}{s_iS}
$$
이다. KKT 조건이 성립하므로 안장점 (4)의 (ii)에 의해 이 $x$는 최적해이고, 최적값은
$$
\sum_{i=1}^{n} \frac{s_i}{s_i^2S^2} = \frac{S}{S^2} = \frac{1}{S}
$$
이다. 순볼록함수의 최소점은 많아야 하나이므로([[minimum-of-a-convex-function|볼록함수의 최솟값]]의 (2)) 최적해는 하나뿐이다.

**2.** 라그랑지언은 $-\kappa + \sum_{i=1}^{n} (s_ix_i^2 + \kappa x_i)$이고, 각 항은 $x_i = -\tfrac{\kappa}{2s_i}$에서 최솟값 $-\tfrac{\kappa^2}{4s_i}$을 갖는다. 따라서 모든 실수 $\kappa$에서
$$
\begin{aligned}
q(\kappa) &= -\kappa - \frac{S}{4}\kappa^2 \\
&= \frac{1}{S} - \frac{S}{4}\Bigl(\kappa + \frac{2}{S}\Bigr)^2
\end{aligned}
$$
이고, 최댓값은 $\kappa = -\tfrac{2}{S}$에서 $\tfrac{1}{S}$이다.

**3.** $S = 1 + \tfrac{1}{2} + \tfrac{1}{6} = \tfrac{5}{3}$이므로 최적해는 $(\tfrac{3}{5}, \tfrac{3}{10}, \tfrac{1}{10})$이고 최적값은 $\tfrac{3}{5}$이다.

이 점은 $x_1 \le \tfrac{1}{2}$을 어긴다. $g_1(x) = x_1 - \tfrac{1}{2}$을 더한 문제에서 $x_1 = \tfrac{1}{2}$이라 해 보면 정류 조건은
$$
\begin{aligned}
&1 + \lambda_1 + \kappa = 0, \\
&4x_2 + \kappa = 0, \quad 12x_3 + \kappa = 0
\end{aligned}
$$
이다. $x_2 + x_3 = \tfrac{1}{2}$에서 $x_2 = \tfrac{3}{8}$, $x_3 = \tfrac{1}{8}$, $\kappa = -\tfrac{3}{2}$이고 $\lambda_1 = \tfrac{1}{2} \ge 0$이다. KKT 조건이 모두 성립하므로 $(\tfrac{1}{2}, \tfrac{3}{8}, \tfrac{1}{8})$이 최적해이고 최적값은 $\tfrac{1}{4} + \tfrac{9}{32} + \tfrac{3}{32} = \tfrac{5}{8}$이다. $f$가 순볼록이므로 최적해는 이것뿐이다. 막힌 $x_1$에서 넘친 몫은 나머지 둘이 $s_i$에 반비례하게 나누어 갖는다.
:::

:::exercise[두 일에 시간 나누기]
$K = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_2 > 0\}$에서 $f(x) = \dfrac{1}{x_1} + \dfrac{4}{x_2}$라 하고, $x_1 + x_2 \le 3$에서 $f$를 최소화한다.

1. 최적해와 승수를 구하라.
2. 쌍대함수 $q$를 정의역까지 구하고 최댓값을 확인하라.
3. 조건을 $x_1 + x_2 \le 3 + u$로 바꾼 문제의 값 함수 $v(u)$를 구하고, $v'(0)$을 승수와 견주어라.
:::

:::solution
**1.** [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iii)에 의해 $x^{-1}$은 볼록이므로 $f$는 볼록이고, $g_1(x) = x_1 + x_2 - 3$은 아핀 함수이다. $K$가 열린집합이므로 정류 조건은
$$
-\frac{1}{x_1^2} + \lambda = 0, \quad -\frac{4}{x_2^2} + \lambda = 0
$$
이다. $\lambda > 0$이고 $x_2 = 2x_1$이며, 상보성에서 $x_1 + x_2 = 3$이다. 따라서 $x = (1, 2)$, $\lambda = 1$이다. 거꾸로 이 값은 KKT 조건을 모두 만족하므로 [[saddle-points-and-kkt-conditions|라그랑지언의 안장점과 KKT 조건]]의 (4)의 (ii)에 의해 $(1, 2)$는 최적해이고 최적값은 $1 + 2 = 3$이다. 이 문제에는 슬레이터 점 $(1, 1)$이 있으므로 그 항목의 (4)의 (iii)에 의해 모든 최적해는 KKT 조건을 만족하는 승수를 갖는다. 위의 계산에서 그런 점은 $(1, 2)$뿐이다.

**2.** 라그랑지언은
$$
\begin{aligned}
&\Bigl(\frac{1}{x_1} + \lambda x_1\Bigr) + \Bigl(\frac{4}{x_2} + \lambda x_2\Bigr) \\
&\quad - 3\lambda
\end{aligned}
$$
이다. $\lambda > 0$이면 [[weighted-am-gm-inequality|산술–기하 평균 부등식]]의 (2)에 의해 두 괄호의 최솟값은 $2\sqrt{\lambda}$와 $4\sqrt{\lambda}$이고, $x_1 = \lambda^{-1/2}$, $x_2 = 2\lambda^{-1/2}$에서 나온다. $\lambda = 0$이면 두 괄호의 하한은 $0$이다. 따라서 $Q = \{\lambda : \lambda \ge 0\}$이고
$$
\begin{aligned}
q(\lambda) &= 6\sqrt{\lambda} - 3\lambda \\
&= 3 - 3(\sqrt{\lambda} - 1)^2
\end{aligned}
$$
이다. 최댓값은 $\lambda = 1$에서 $3$이고 1의 최적값과 같다.

**3.** 가능한 점이 있는 것은 정확히 $3 + u > 0$일 때이므로 $V = \{u : u > -3\}$이다. $c = \tfrac{3 + u}{3}$라 하면 $x$가 $x_1 + x_2 \le 3$을 만족하는 $K$의 점인 것은 정확히 $cx$가 흔든 문제의 가능한 점일 때이고, $f(cx) = c^{-1}f(x)$이다. 따라서
$$
v(u) = \frac{3}{c} = \frac{9}{3 + u}
$$
이다. $v'(u) = -9(3 + u)^{-2}$이므로 $v'(0) = -1 = -\lambda$이다. [[value-function-and-multipliers|제약을 흔들 때의 값과 승수]]의 (5)가 말하는 대로이다. 시간을 조금 늘리면 비용은 대략 늘린 시간만큼 준다.
:::

:::exercise[세 열린 원판의 공통점]
$a_1 = (5, 0)$, $a_2 = (-3, 4)$, $a_3 = (-3, -4)$이고 $r > 0$이라 하자.

1. $\lVert x - a_i \rVert < r$($i = 1, 2, 3$)를 모두 만족하는 $x \in \mathbb{R}^2$이 있는 것은 정확히 $r > 5$일 때임을 보여라. $r \le 5$이면 볼록 부등식계의 양자택일이 주는 $\lambda$를 하나 적어라.
2. 일반으로 $a_1, \dots, a_m \in \mathbb{R}^n$이면
   $$
   \begin{aligned}
   &\min_{x \in \mathbb{R}^n}\ \max_{1 \le i \le m} \lVert x - a_i \rVert^2 \\
   &\quad = \max_{\lambda \in \operatorname{Mix}_m} \Bigl(\sum_{i=1}^{m} \lambda_i\lVert a_i \rVert^2 \\
   &\qquad\quad - \Bigl\lVert \sum_{i=1}^{m} \lambda_ia_i \Bigr\rVert^2\Bigr)
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
$\lambda \in \operatorname{Mix}_m$이고 $c = \sum_{i=1}^{m} \lambda_ia_i$이면, 노름의 제곱을 전개하고 $\lambda_1 + \cdots + \lambda_m = 1$을 써서
$$
\begin{aligned}
&\sum_{i=1}^{m} \lambda_i\lVert x - a_i \rVert^2 \\
&\quad = \lVert x - c \rVert^2 - \lVert c \rVert^2 \\
&\qquad + \sum_{i=1}^{m} \lambda_i\lVert a_i \rVert^2
\end{aligned}
$$
를 얻는다. 이 식을 (∗)이라 하자.

**1.** 세 점의 노름은 모두 $5$이므로 $r > 5$이면 $0_{\mathbb{R}^2}$이 공통점이다. $r \le 5$라 하고 $f_i(x) = \lVert x - a_i \rVert^2 - r^2$이라 하자. $\lambda = (\tfrac{3}{8}, \tfrac{5}{16}, \tfrac{5}{16})$은 $\operatorname{Mix}_3$의 원소이고
$$
\sum_{i=1}^{3} \lambda_ia_i = \Bigl(\frac{15}{8} - \frac{15}{8},\ 0\Bigr) = 0_{\mathbb{R}^2}
$$
이다. (∗)에 의해 모든 $x$에서 $\sum_{i=1}^{3} \lambda_if_i(x) = \lVert x \rVert^2 + 25 - r^2 \ge 0$이다. [[convex-theorem-of-the-alternative|볼록 부등식계의 양자택일]]의 (1)의 (나)가 성립하므로 모든 $f_i$를 음수로 만드는 $x$는 없다.

**2.** $f_i(x) = \lVert x - a_i \rVert^2$, $\varphi = \max\{f_1, \dots, f_m\}$이라 하자. (∗)에 의해 $\lambda \in \operatorname{Mix}_m$마다 $\sum_{i=1}^{m} \lambda_if_i$는 $x = c$에서 최솟값을 갖고, 그 값은 구하려는 등식의 오른쪽 괄호 안의 수이다. $\varphi$의 값은 $0$ 이상이므로 볼록 부등식계의 양자택일의 (2)의 (ii)에 의해 이 수들의 최댓값이 있고 $\inf\{\varphi(x) : x \in \mathbb{R}^n\}$과 같다.

왼쪽이 최솟값이라는 것이 남았다. $\varphi$는 $\mathbb{R}^n$에서 볼록이므로 [[convex-functions-are-locally-lipschitz|볼록함수의 국소 립시츠 성질]]의 (3)의 (i)에 의해 연속이고, [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)에 의해 $\operatorname{epi}\varphi$는 닫힌집합이다. $\varphi(x) \le \beta$이면 $\lVert x - a_1 \rVert^2 \le \beta$이므로 이런 $x$ 전체는 유계이고, $\beta = \varphi(a_1)$이면 공집합이 아니다. [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]]의 (1)에 의해 $\varphi$는 최소점을 갖는다. 이 최소점은 $a_1, \dots, a_m$을 모두 담는 가장 작은 닫힌 공의 중심이다. $m = 1$이면 두 쪽이 모두 $0$이다.
:::

:::exercise[구면 위의 세제곱의 합]
$D = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}$에서 $f(x) = x_1^3 + x_2^3 + x_3^3$을 생각하자.

1. $f$가 $p \in D$에서 $D$ 위의 극값을 가지면, $p$의 성분 가운데 $0$이 아닌 것은 모두 같음을 보여라.
2. $D$에서 $f$의 최댓값과 최솟값을 구하라.
3. $p = \tfrac{1}{\sqrt{2}}(1, 1, 0)$은 승수를 갖지만 $f$는 $p$에서 $D$ 위의 극값을 갖지 않음을 보여라.
:::

:::solution
$h(x) = \lVert x \rVert^2 - 1$이라 하면 $D = \{x : h(x) = 0\}$이고, $x \in D$에서 $\operatorname{grad} h(x) = 2x$는 영벡터가 아니다. $\operatorname{grad} f(x) = (3x_1^2, 3x_2^2, 3x_3^2)$이다.

**1.** [[lagrange-multipliers-in-rn|유한 차원의 라그랑주 승수 정리]]의 (2)에 의해 실수 $\kappa$가 있어 모든 $i$에서 $3p_i^2 + 2\kappa p_i = 0$이다. 따라서 $p_i = 0$이거나 $p_i = -\tfrac{2}{3}\kappa$이다.

**2.** $D$는 콤팩트이고 $f$는 연속이므로 최댓값과 최솟값이 있다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)과 (4)). 그 점은 1의 꼴이다. $0$이 아닌 성분이 $k$개이고 모두 $t$이면 $kt^2 = 1$이므로 $t = \pm\tfrac{1}{\sqrt{k}}$이고 $f(p) = kt^3 = t$이다. $k$는 $1$, $2$, $3$ 가운데 하나이므로 최댓값은 $1$, 최솟값은 $-1$이다. 각각 $e_i$와 $-e_i$에서 나온다.

**3.** $\kappa = -\tfrac{3}{2\sqrt{2}}$이면 $i = 1, 2$에서 $\tfrac{3}{2} + 2\kappa \cdot \tfrac{1}{\sqrt{2}} = 0$이고 $i = 3$에서 두 항이 모두 $0$이므로 승수가 있다. $f(p) = \tfrac{1}{\sqrt{2}}$이다.

$0 < s < \tfrac{1}{\sqrt{2}}$일 때 $a = \sqrt{\tfrac{1}{2}(1 - s^2)}$로 두면 $x = (a, a, s) \in D$이다. $\sqrt{1 - s^2} \le 1$이므로
$$
\begin{aligned}
f(x) &= \frac{(1 - s^2)\sqrt{1 - s^2}}{\sqrt{2}} + s^3 \\
&\le \frac{1 - s^2}{\sqrt{2}} + s^3 \\
&= \frac{1}{\sqrt{2}} - s^2\Bigl(\frac{1}{\sqrt{2}} - s\Bigr) \\
&< f(p)
\end{aligned}
$$
이다. $s$를 $0$에 가깝게 하면 $x$는 $p$에 얼마든지 가까워지므로 $f$는 $p$에서 $D$ 위의 극소가 아니다.

$0 < s < \tfrac{1}{2}$일 때 $y = \bigl(\sqrt{\tfrac{1}{2} + s}, \sqrt{\tfrac{1}{2} - s}, 0\bigr) \in D$이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (iii)에 의해 $t^{3/2}$은 양수에서 순볼록이므로
$$
\begin{aligned}
f(y) &= \bigl(\tfrac{1}{2} + s\bigr)^{3/2} + \bigl(\tfrac{1}{2} - s\bigr)^{3/2} \\
&> 2\bigl(\tfrac{1}{2}\bigr)^{3/2} = \frac{1}{\sqrt{2}} = f(p)
\end{aligned}
$$
이다. $y$도 $p$에 얼마든지 가까우므로 극대도 아니다. 승수가 있다는 것은 극값의 필요조건일 뿐이다.
:::

:::exercise[절댓값의 합이 가장 작은 해]
$\lVert x \rVert_1 = |x_1| + \cdots + |x_n|$으로 쓴다.

1. $a \in \mathbb{R}^n$은 영벡터가 아니고 $M = \max\{|a_1|, \dots, |a_n|\}$이라 하자. 실수 $b$에 대하여 $\langle a, x \rangle = b$인 $x$ 가운데 $\lVert x \rVert_1$의 최솟값을 구하라.
2. $\mathbb{R}^3$에서 $x_1 + x_3 = 2$, $x_2 + x_3 = 3$일 때 $\lVert x \rVert_1$을 최소화하는 문제의 최적해가 $(0, 1, 2)$임을 승수로 보이고, 다른 최적해가 없음을 보여라.
3. 2의 조건에서 $\lVert x \rVert$가 가장 작은 점을 구하고 $0$인 성분의 개수를 견주어라.
:::

:::solution
**1.** $\langle a, x \rangle = b$이면
$$
|b| \le \sum_{i=1}^{n} |a_i||x_i| \le M\lVert x \rVert_1
$$
이므로 $\lVert x \rVert_1 \ge \tfrac{|b|}{M}$이다. $|a_j| = M$인 $j$를 잡아 $x = \tfrac{b}{a_j}e_j$라 하면 조건을 만족하고 등호가 성립한다. 최솟값은 $\tfrac{|b|}{M}$이다.

**2.** 등식의 벡터를 $r_1 = (1, 0, 1)$, $r_2 = (0, 1, 1)$이라 하고 $p = (0, 1, 2)$라 하자. $p$는 가능한 점이다. $\kappa = (0, -1)$이면 $-(\kappa_1r_1 + \kappa_2r_2) = (0, 1, 1)$이다. [[subgradient-examples|부분기울기의 예]]의 (2)에 의해 $\lVert x \rVert_1$의 $p$에서의 부분기울기는 $|z_1| \le 1$, $z_2 = z_3 = 1$인 $z$ 전체이므로 $z = (0, 1, 1)$은 그 원소이다. [[kkt-with-affine-constraints|아핀 제약과 KKT]]의 (2)에 의해 $p$는 최적해이고 최적값은 $3$이다.

$x$가 최적해이면 $\lVert x \rVert_1 = 3$이고 둘째 등식에서 $x_2 + x_3 = 3$이다. 따라서
$$
\begin{aligned}
3 &= |x_1| + |x_2| + |x_3| \\
&\ge |x_1| + x_2 + x_3 = |x_1| + 3
\end{aligned}
$$
이고 $x_1 = 0$이다. 두 등식에서 $x_3 = 2$, $x_2 = 1$이므로 $x = p$이다.

**3.** 가능한 점은 실수 $t$에 대한 $(2 - t, 3 - t, t)$이고
$$
\begin{aligned}
&(2 - t)^2 + (3 - t)^2 + t^2 \\
&\quad = 3\bigl(t - \tfrac{5}{3}\bigr)^2 + \tfrac{14}{3}
\end{aligned}
$$
이다. 노름이 가장 작은 점은 $t = \tfrac{5}{3}$인 $(\tfrac{1}{3}, \tfrac{4}{3}, \tfrac{5}{3})$이다. $0$인 성분이 없고, 절댓값의 합은 $\tfrac{10}{3}$으로 $3$보다 크다. 2의 최적해에는 $0$인 성분이 하나 있다.
:::

:::exercise[함수에서 따라 나오는 부등식의 증거]
$K \subseteq \mathbb{R}^n$은 공집합이 아닌 볼록집합이고 $f, g_1, \dots, g_m : K \to \mathbb{R}$는 볼록이며 $m \ge 1$이라 하자. 다음 두 조건을 생각한다.

- (가) 모든 $i$에서 $g_i(x) \le 0$인 모든 $x \in K$에서 $f(x) \ge 0$이다.
- (나) $\lambda \ge 0$인 $\lambda \in \mathbb{R}^m$이 있어 모든 $x \in K$에서 $f(x) + \sum_{i=1}^{m} \lambda_ig_i(x) \ge 0$이다.

1. (나)이면 (가)임을 보여라. 또 모든 $i$에서 $g_i(\bar{x}) < 0$인 $\bar{x} \in K$가 있으면 (가)이면 (나)임을 보여라.
2. $d \in \mathbb{R}^n$은 영벡터가 아니고 $c$는 실수이다. "$\lVert x \rVert \le 1$이면 $\langle d, x \rangle \le c$"가 참일 $c$를 모두 구하고, $f(x) = c - \langle d, x \rangle$, $g_1(x) = \lVert x \rVert^2 - 1$에 대한 (나)의 $\lambda$를 하나 적어라.
3. $\mathbb{R}^2$에서 $f(x) = x_2$, $g_1(x) = \lVert x \rVert - x_1$이면 (가)는 참이고 (나)는 거짓임을 보여라.
:::

:::solution
**1.** (나)의 $\lambda$가 있고 모든 $i$에서 $g_i(x) \le 0$이면 $f(x) \ge -\sum_{i=1}^{m} \lambda_ig_i(x) \ge 0$이다.

거꾸로 (가)가 성립하고 $\bar{x}$가 있다고 하자. 조건 $x \in K$, $g_i(x) \le 0$에서 $f$를 최소화하는 문제는 볼록계획 문제이고 $\bar{x}$는 슬레이터 점이다. (가)에 의해 값의 집합 $E$는 아래로 유계이고 $\inf E \ge 0$이다. [[slater-condition-and-strong-duality|슬레이터 조건과 강 쌍대성]]의 (1)에 의해 $q(\lambda) = \inf E \ge 0$인 $\lambda \in Q$가 있다. $q(\lambda)$는 $f(x) + \sum_{i=1}^{m} \lambda_ig_i(x)$($x \in K$)의 하한이므로 (나)가 성립한다.

**2.** $x = \lVert d \rVert^{-1}d$를 넣으면 $\lVert d \rVert \le c$이어야 하고, $\lVert d \rVert \le c$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 참이다. 따라서 $c \ge \lVert d \rVert$이다. $\lambda = \tfrac{1}{2}\lVert d \rVert$로 두면
$$
\begin{aligned}
&c - \langle d, x \rangle + \lambda(\lVert x \rVert^2 - 1) \\
&\quad = \lambda\bigl\lVert x - \lVert d \rVert^{-1}d \bigr\rVert^2 \\
&\qquad + c - \lVert d \rVert
\end{aligned}
$$
이고, 오른쪽은 $c \ge \lVert d \rVert$일 때 $0$ 이상이다.

**3.** $\lVert x \rVert \le x_1$이면 $x_1 \ge 0$이고 $x_1^2 + x_2^2 \le x_1^2$이므로 $x_2 = 0$이다. 따라서 $f(x) = 0$이고 (가)는 참이다. $\lambda \ge 0$이라 하자. $t > 0$이고 $x = (t, -1)$이면
$$
\begin{aligned}
&f(x) + \lambda g_1(x) \\
&\quad = -1 + \lambda\bigl(\sqrt{t^2 + 1} - t\bigr) \\
&\quad = -1 + \frac{\lambda}{\sqrt{t^2 + 1} + t}
\end{aligned}
$$
이다. $t > \lambda$이면 분모가 $\lambda$보다 크므로 이 값은 음수이다. 어떤 $\lambda$도 (나)를 만족하지 않는다. $g_1$의 값은 모두 $0$ 이상이므로 $g_1(\bar{x}) < 0$인 $\bar{x}$가 없고, 1과 어긋나지 않는다.
:::

:::exercise[충분히 큰 벌점]
등식이 없고 부등식이 $m \ge 1$개인 볼록계획 문제가 슬레이터 조건을 만족하고, 값의 집합 $E$가 아래로 유계라 하자. $\lambda$는 쌍대 문제의 최적해이고 $\rho$는 모든 $i$에서 $\rho > \lambda_i$인 실수이다. $x \in K$에 대하여
$$
F(x) = f(x) + \rho\sum_{i=1}^{m} \max\{g_i(x), 0\}
$$
라 하자.

1. $K$에서 $F$의 최소점 전체의 집합은 주어진 문제의 최적해 전체의 집합과 같음을 보여라.
2. $\mathbb{R}$에서 $f(x) = (x - 3)^2$, $g_1(x) = x - 1$일 때 쌍대 문제의 최적해를 구하라. $\rho = 2$이면 $F$의 최소점은 어디인가?
3. 2의 문제에서 벌점을 제곱으로 바꾼 $(x - 3)^2 + \rho\max\{x - 1, 0\}^2$은 $\rho > 0$이 아무리 커도 최소점이 가능한 점이 아님을 보여라.
:::

:::solution
**1.** $v = \inf E$라 하자. [[slater-condition-and-strong-duality|슬레이터 조건과 강 쌍대성]]의 (1)에 의해 $q(\lambda) = v$이므로 모든 $x \in K$에서 $f(x) + \sum_{i=1}^{m} \lambda_ig_i(x) \ge v$이다. $\lambda_i \ge 0$이고 $g_i(x) \le \max\{g_i(x), 0\}$이므로
$$
\begin{aligned}
&F(x) \ge v \\
&\quad + \sum_{i=1}^{m} (\rho - \lambda_i)\max\{g_i(x), 0\}
\end{aligned}
$$
이다. 이 부등식을 (∗)이라 하자. 특히 $F(x) \ge v$이다. 또 $x$가 가능한 점이면 $F(x) = f(x)$이다.

$x$가 최적해이면 $F(x) = f(x) = v$이므로 $x$는 $F$의 최소점이다. 거꾸로 $x$가 $F$의 최소점이라 하자. 모든 가능한 점 $y$에서 $F(x) \le F(y) = f(y)$이므로 $F(x) \le v$이다. (∗)에 의해 오른쪽의 합은 $0$ 이하인데, 각 항이 $0$ 이상이고 $\rho - \lambda_i > 0$이므로 모든 $i$에서 $\max\{g_i(x), 0\} = 0$이다. 따라서 $x$는 가능한 점이고 $f(x) = F(x) \le v$이므로 최적해이다. 최적해가 없으면 두 집합은 모두 공집합이다.

**2.** $\Lambda(x, \lambda) = (x - 3)^2 + \lambda(x - 1)$은 $x = 3 - \tfrac{\lambda}{2}$에서 최소이고
$$
\begin{aligned}
q(\lambda) &= 2\lambda - \tfrac{1}{4}\lambda^2 \\
&= 4 - \tfrac{1}{4}(\lambda - 4)^2
\end{aligned}
$$
이다. 쌍대 문제의 최적해는 $4$이고, 1에 의해 $\rho > 4$이면 $F$의 최소점은 주어진 문제의 최적해 $1$뿐이다.

$\rho = 2$이면 $x \ge 1$에서 $F(x) = (x - 3)^2 + 2(x - 1) = (x - 2)^2 + 3$이고, $x < 1$에서 $F(x) = (x - 3)^2 > 4$이다. 최소점은 $2$이고 값은 $3$이다. $2$는 가능한 점이 아니고 $3$은 최적값 $4$보다 작다. 벌점이 승수보다 작으면 어기는 쪽이 이익이다.

**3.** $x < 1$이면 값은 $(x - 3)^2 > 4$이고 $x = 1$에서 값이 $4$이다. $x \ge 1$에서 이 함수의 미분계수는 $2(x - 3) + 2\rho(x - 1)$이고, 이것이 $0$인 점은
$$
x = \frac{3 + \rho}{1 + \rho} = 1 + \frac{2}{1 + \rho}
$$
이다. 이 점 앞에서 미분계수가 음수이고 뒤에서 양수이므로 여기에서 값이 가장 작고, 그 값은 $4$보다 작다. 이 점은 모든 $\rho > 0$에서 $1$보다 크므로 가능한 점이 아니다. $\rho$를 키우면 $1$에 가까워질 뿐이다.
:::
