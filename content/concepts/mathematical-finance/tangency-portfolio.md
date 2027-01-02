---
title: 무위험자산과 접점 포트폴리오
title_en: The Risk-Free Asset and the Tangency Portfolio
aliases: [접점 포트폴리오, 샤프 비율, 한 펀드 정리, tangency portfolio, Sharpe ratio, one-fund theorem]
kind: theorem
field: mathematical-finance
msc: ["91G10"]
level: undergrad
summary: 수익이 상수인 자산이 하나 더 있으면, 평균을 정해 둔 최소분산의 해는 모두 벡터 하나의 실수배가 된다. 이 벡터가 평균의 초과분을 표준편차로 나눈 비율을 가장 크게 하며, 성분의 합이 0 이 아니면 비중으로 맞춘 것이 접점 포트폴리오이다.
requires: [portfolio-mean-and-variance, efficient-frontier, positive-definite-matrix, invertible-matrix, inverse-matrix-properties, cauchy-schwarz-inequality, inner-product-space, standard-inner-product, matrix-game, self-adjoint-map, square-root-exists, absolute-value]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MeanVariance-CAPM.pdf, 1.2 The Efficient Frontier with a Risk-free Asset, (3)–(5), Exercise 3, pp.2–3"
    checked: original
    note: "출처의 (4)와 (5)가 이 항목의 (2)의 해와 최소분산이고, 접점 포트폴리오와 한 펀드 정리, 샤프 비율이 가장 큰 것이 접점 포트폴리오라는 말이 이어서 나온다. 출처는 접점 포트폴리오를 말할 때 무위험 수익이 최소분산 비중의 평균보다 작다고 둔다. 이 항목의 (3)은 그 조건을 ⟨𝖢⁻¹ν, 𝟏⟩ 의 부호로 적고 나머지 경우도 적는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Portfolio/MarkowitzLagrangian.lean, isTangentPortfolioN_and_dotProduct_mulVec_le 483행, sharpe_le_of_covariance_proportional 640행"
    checked: original
    note: "483행은 𝖢w 가 초과수익에 비례하는 비중이 같은 평균의 비중 가운데 분산이 가장 작다는 것이고 (4)에 해당한다. 640행은 양수인 비례상수로 그런 벡터의 샤프 비율이 가장 크다는 것이며 (1)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $\mathsf{C}$가 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ [[self-adjoint-map|대칭행렬]]이며 $\mu \in \mathbb{R}^n$, $f \in \mathbb{R}$라 하자. $\mathbf{1}_n$은 모든 성분이 $1$인 벡터([[matrix-game|행렬 게임과 혼합 전략]])이고 $\mathsf{C}$는 [[invertible-matrix|가역]]이다. $\nu = \mu - f\mathbf{1}_n$으로 두고 $\nu \ne 0$이라 한다.

**무위험자산.** [[portfolio-mean-and-variance|포트폴리오의 평균과 분산]]의 수익 $R_1, \dots, R_n$의 평균벡터가 $\mu$이고 공분산행렬이 $\mathsf{C}$일 때, 수익이 상수 $f$인 자산을 **무위험자산**(risk-free asset)이라 하여 하나 더 둔다. 금액 $1$ 가운데 $x_i$를 자산 $i$에 넣고 나머지 $1 - \langle \mathbf{1}_n, x \rangle$를 무위험자산에 넣는 것을 벡터 $x \in \mathbb{R}^n$으로 나타낸다. 성분의 합은 $1$이 아니어도 된다. 이때 받는 금액의 평균은 $f + \langle \nu, x \rangle$이고 분산은 $\langle \mathsf{C}x, x \rangle$이다. $\langle \nu, x \rangle$를 $x$의 **초과수익**(excess return)이라 하고, $x \ne 0$이면
$$
\frac{\langle \nu, x \rangle}{\sqrt{\langle \mathsf{C}x, x \rangle}}
$$
를 $x$의 **샤프 비율**(Sharpe ratio)이라 한다. 일반의 $\mathsf{C}$, $\mu$, $f$에서도 이 이름을 쓴다.

$\kappa = \langle \mathsf{C}^{-1}\nu, \nu \rangle$, $\delta = \langle \mathsf{C}^{-1}\nu, \mathbf{1}_n \rangle$으로 두면 다음이 성립한다.

1. (샤프 비율의 한계) $\kappa > 0$이고 모든 $x \in \mathbb{R}^n$에서
   $$
   \langle \nu, x \rangle^2 \le \kappa\,\langle \mathsf{C}x, x \rangle
   $$
   이다. 등호가 성립하는 것은 정확히 $x = s\mathsf{C}^{-1}\nu$인 실수 $s$가 있을 때이다. 따라서 $x \ne 0$인 $x$의 샤프 비율은 $\sqrt{\kappa}$ 이하이고, $\sqrt{\kappa}$인 것은 정확히 $x = s\mathsf{C}^{-1}\nu$인 양수 $s$가 있을 때이다.
2. (최소분산) 실수 $e$마다 $\langle \nu, x \rangle = e$인 $x$ 가운데 $\langle \mathsf{C}x, x \rangle$가 가장 작은 것이 정확히 하나 있고, 그것은 $\frac{e}{\kappa}\mathsf{C}^{-1}\nu$이며 그 값은 $\frac{e^2}{\kappa}$이다.
3. (**접점 포트폴리오**) $\mathsf{C}^{-1}\nu$의 실수배 가운데 비중, 곧 성분의 합이 $1$인 것이 있는 것은 정확히 $\delta \ne 0$일 때이다. 이때 그런 비중은
   $$
   t = \frac{1}{\delta}\,\mathsf{C}^{-1}\nu
   $$
   하나이고, 이것을 **접점 포트폴리오**(tangency portfolio)라 한다. $t$의 초과수익은 $\frac{\kappa}{\delta}$, 분산은 $\frac{\kappa}{\delta^2}$이며, (2)의 해는 모두 $t$의 실수배이다. $a = \langle \mathsf{C}^{-1}\mathbf{1}_n, \mathbf{1}_n \rangle$, $b = \langle \mathsf{C}^{-1}\mathbf{1}_n, \mu \rangle$이면 $\delta = b - fa$이므로, $\delta > 0$, $\delta = 0$, $\delta < 0$인 것은 각각 정확히 $f < \frac{b}{a}$, $f = \frac{b}{a}$, $f > \frac{b}{a}$일 때이다.
4. (투자선과의 접점) $\mu$가 $\mathbf{1}_n$의 실수배가 아니고 $\delta \ne 0$이라 하자. $e_t = \langle \mu, t \rangle$이면 [[efficient-frontier|효율적 투자선]]의 기호로 $t = w(e_t)$이다. 평균이 $e$인 모든 비중 $w$에서
   $$
   (e - f)^2 \le \kappa\,\langle \mathsf{C}w, w \rangle
   $$
   이고, 등호가 성립하는 것은 정확히 $w = t$일 때이다.
:::

:::english
Let $n$ be a natural number, $\mathsf{C}$ a positive definite symmetric $n \times n$ matrix, $\mu \in \mathbb{R}^n$ and $f \in \mathbb{R}$. Let $\mathbf{1}_n$ be the all-ones vector; $\mathsf{C}$ is invertible. Put $\nu = \mu - f\mathbf{1}_n$ and assume $\nu \ne 0$.

**The risk-free asset.** When returns $R_1, \dots, R_n$ have mean vector $\mu$ and covariance matrix $\mathsf{C}$, one further asset with the constant return $f$ is added and called the risk-free asset. A vector $x \in \mathbb{R}^n$ stands for putting $x_i$ of the amount $1$ into asset $i$ and the rest $1 - \langle \mathbf{1}_n, x \rangle$ into the risk-free asset; the components of $x$ need not add up to $1$. The amount received then has mean $f + \langle \nu, x \rangle$ and variance $\langle \mathsf{C}x, x \rangle$. The number $\langle \nu, x \rangle$ is called the excess return of $x$, and for $x \ne 0$
$$
\frac{\langle \nu, x \rangle}{\sqrt{\langle \mathsf{C}x, x \rangle}}
$$
is called the Sharpe ratio of $x$. These names are also used for general $\mathsf{C}$, $\mu$ and $f$.

With $\kappa = \langle \mathsf{C}^{-1}\nu, \nu \rangle$ and $\delta = \langle \mathsf{C}^{-1}\nu, \mathbf{1}_n \rangle$ the following hold.

1. (Bound for the Sharpe ratio) One has $\kappa > 0$, and for all $x \in \mathbb{R}^n$
   $$
   \langle \nu, x \rangle^2 \le \kappa\,\langle \mathsf{C}x, x \rangle ,
   $$
   with equality if and only if $x = s\mathsf{C}^{-1}\nu$ for some real $s$. Hence the Sharpe ratio of any $x \ne 0$ is at most $\sqrt{\kappa}$, and it equals $\sqrt{\kappa}$ if and only if $x = s\mathsf{C}^{-1}\nu$ for some positive $s$.
2. (Least variance) For each real $e$ there is exactly one $x$ with the smallest $\langle \mathsf{C}x, x \rangle$ among those with $\langle \nu, x \rangle = e$; it is $\frac{e}{\kappa}\mathsf{C}^{-1}\nu$, and the smallest value is $\frac{e^2}{\kappa}$.
3. (Tangency portfolio) Some real multiple of $\mathsf{C}^{-1}\nu$ is a vector of weights, that is, has components adding up to $1$, if and only if $\delta \ne 0$. In that case the only such multiple is
   $$
   t = \frac{1}{\delta}\,\mathsf{C}^{-1}\nu ,
   $$
   which is called the tangency portfolio. Its excess return is $\frac{\kappa}{\delta}$ and its variance is $\frac{\kappa}{\delta^2}$, and all solutions in (2) are real multiples of $t$. If $a = \langle \mathsf{C}^{-1}\mathbf{1}_n, \mathbf{1}_n \rangle$ and $b = \langle \mathsf{C}^{-1}\mathbf{1}_n, \mu \rangle$, then $\delta = b - fa$, so $\delta > 0$, $\delta = 0$ and $\delta < 0$ hold if and only if $f < \frac{b}{a}$, $f = \frac{b}{a}$ and $f > \frac{b}{a}$, respectively.
4. (Tangency to the frontier) Let $\mu$ be no real multiple of $\mathbf{1}_n$ and let $\delta \ne 0$. With $e_t = \langle \mu, t \rangle$ one has $t = w(e_t)$ in the notation of the item on the efficient frontier. For all weights $w$ with mean $e$
   $$
   (e - f)^2 \le \kappa\,\langle \mathsf{C}w, w \rangle ,
   $$
   with equality if and only if $w = t$.
:::

## 직관

수익이 상수인 자산이 있으면 문제가 더 단순해집니다. 비중의 합이 $1$이라는 조건이 사라지기 때문입니다. 모자라거나 남는 금액은 무위험자산이 받아 줍니다. 그래서 평균을 정한 최소분산 문제에 조건이 하나만 남고, 답은 모두 벡터 $\mathsf{C}^{-1}\nu$의 실수배입니다.

시럽과 물로 음료를 만드는 일과 비슷합니다. 시럽의 재료들의 비율은 한 가지로 정해 두고, 진하기는 물을 얼마나 타느냐로 바꿉니다. 시럽이 $\mathsf{C}^{-1}\nu$의 방향이고, 물이 무위험자산이며, 진하기가 초과수익 $e$입니다. $\delta \ne 0$일 때 물을 전혀 타지 않은 것이 접점 포트폴리오 $t$입니다.

"접점"이라는 이름은 그림에서 왔습니다. 가로축에 표준편차, 세로축에 평균을 놓으면, $\delta > 0$일 때 무위험자산의 점 $(0, f)$에서 출발하여 기울기가 $\sqrt{\kappa}$인 반직선은 모든 비중의 점들보다 위에 있거나 그것과 만나고, 만나는 곳은 $t$의 점 하나입니다. (4)의 부등식과 등호가 이 그림입니다.

$\delta < 0$이면 $t$의 초과수익이 음수입니다. 이때 샤프 비율이 가장 큰 방향은 $t$의 반대쪽이어서, 비중의 합이 $1$인 벡터로는 $\sqrt{\kappa}$를 얻지 못합니다.

샤프 비율이 크다는 것은 이 모형의 두 수의 비가 크다는 뜻일 뿐이며, 좋은 선택이라는 판단을 담고 있지 않습니다.

## 증명

:::idea
$\langle \nu, x \rangle = \langle \mathsf{C}(\mathsf{C}^{-1}\nu), x \rangle$이므로 (1)은 $\mathsf{C}$가 주는 내적의 코시–슈바르츠 부등식입니다. 나머지는 등호의 조건을 읽은 것입니다.
:::

:::hint
(2)에서는 (1)의 부등식에 $\langle \nu, x \rangle = e$를 넣으세요. (4)에서는 비중 $w$에서 $\langle \nu, w \rangle = \langle \mu, w \rangle - f$임을 쓰세요.
:::

:::proof
$y = \mathsf{C}^{-1}\nu$로 쓰자. $\nu \ne 0$이므로 $y \ne 0$이다.

**(1)의 증명.** 양의 정부호 행렬의 (7)에 의해 $(x, x')$에서의 값이 $\langle \mathsf{C}x, x' \rangle$인 함수는 $\mathbb{R}^n$ 위의 [[inner-product-space|내적]]이다. $\kappa = \langle y, \mathsf{C}y \rangle = \langle \mathsf{C}y, y \rangle > 0$이고 $\langle \nu, x \rangle = \langle \mathsf{C}y, x \rangle$이다. 이 내적에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)을 쓰면
$$
\begin{aligned}
\langle \nu, x \rangle^2 &= \langle \mathsf{C}y, x \rangle^2 \\
&\le \langle \mathsf{C}y, y \rangle \langle \mathsf{C}x, x \rangle \\
&= \kappa\langle \mathsf{C}x, x \rangle
\end{aligned}
$$
이다. $y \ne 0$이므로 그 항목의 (3)에 의해 등호가 성립하는 것은 정확히 $x = sy$인 실수 $s$가 있을 때이다.

$x \ne 0$이면 $\langle \mathsf{C}x, x \rangle > 0$이므로 샤프 비율의 절댓값은 $\sqrt{\kappa}$ 이하이다. 샤프 비율이 $\sqrt{\kappa}$이면 등호가 성립하므로 $x = sy$이고, $\langle \nu, sy \rangle = s\kappa$가 양수이므로 $s > 0$이다. 거꾸로 $s > 0$이면 $sy$의 샤프 비율은 $s\kappa / \sqrt{s^2\kappa} = \sqrt{\kappa}$이다.

**(2)의 증명.** $\langle \nu, x \rangle = e$이면 (1)에 의해 $\langle \mathsf{C}x, x \rangle \ge \frac{e^2}{\kappa}$이고, 등호가 성립하는 것은 정확히 $x = sy$인 실수 $s$가 있을 때이다. $\langle \nu, sy \rangle = s\kappa = e$이므로 $s = \frac{e}{\kappa}$이다.

**(3)의 증명.** $\langle \mathbf{1}_n, sy \rangle = s\delta$이다. $\delta = 0$이면 이 값은 늘 $0$이고, $\delta \ne 0$이면 $s\delta = 1$인 $s$는 $\frac{1}{\delta}$ 하나이다. $t = \frac{1}{\delta}y$의 초과수익은 $\frac{\kappa}{\delta}$이고 분산은 $\frac{1}{\delta^2}\langle \mathsf{C}y, y \rangle = \frac{\kappa}{\delta^2}$이다. (2)의 해는 $y$의 실수배이므로 $t$의 실수배이다.

$\mathsf{C}$가 대칭행렬이므로 [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $\mathsf{C}^{-1}$도 대칭행렬이고
$$
\begin{aligned}
\delta &= \langle \nu, \mathsf{C}^{-1}\mathbf{1}_n \rangle \\
&= \langle \mu, \mathsf{C}^{-1}\mathbf{1}_n \rangle - f\langle \mathbf{1}_n, \mathsf{C}^{-1}\mathbf{1}_n \rangle \\
&= b - fa
\end{aligned}
$$
이다. $z = \mathsf{C}^{-1}\mathbf{1}_n$으로 두면 $\mathbf{1}_n = \mathsf{C}z \ne 0$이므로 $z \ne 0$이고 $a = \langle z, \mathsf{C}z \rangle > 0$이므로 마지막 문장을 얻는다.

**(4)의 증명.** $w$가 비중이고 평균이 $e$이면 $\langle \nu, w \rangle = \langle \mu, w \rangle - f\langle \mathbf{1}_n, w \rangle = e - f$이다. (1)에 의해 적은 부등식이 성립하고, 등호가 성립하는 것은 정확히 $w$가 $y$의 실수배일 때이며, (3)에 의해 그런 비중은 $t$ 하나이다.

평균이 $e_t$인 비중 $w$는 $\kappa\langle \mathsf{C}w, w \rangle \ge (e_t - f)^2 = \kappa\langle \mathsf{C}t, t \rangle$를 만족한다. 따라서 $t$는 평균이 $e_t$인 비중 가운데 분산이 가장 작고, 효율적 투자선의 (1)에 의해 $t = w(e_t)$이다.
:::

## 예시와 반례

:::example[두 자산과 무위험자산]
$\mathsf{C} = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $\mu = (1, 2)$, $f = 0$이라 합시다. $\nu = \mu$이고 $\mathsf{C}^{-1}\nu = (1, 1)$이므로 $\kappa = 3$, $\delta = 2$입니다. 접점 포트폴리오는 $t = \left(\frac{1}{2}, \frac{1}{2}\right)$이고 평균은 $\frac{3}{2}$, 분산은 $\frac{3}{4}$입니다. 샤프 비율은 $\frac{3}{2} / \sqrt{\frac{3}{4}} = \sqrt{3}$입니다.

초과수익을 $1$로 정하면 (2)의 해는 $\left(\frac{1}{3}, \frac{1}{3}\right)$이고 나머지 $\frac{1}{3}$은 무위험자산에 들어갑니다. 분산은 $\frac{1}{3}$입니다.
:::

:::counterexample[접점이 없는 경우]
같은 $\mathsf{C}$와 $\mu$에서 $f = \frac{4}{3}$이면 $\nu = \left(-\frac{1}{3}, \frac{2}{3}\right)$이고 $\mathsf{C}^{-1}\nu = \left(-\frac{1}{3}, \frac{1}{3}\right)$이므로 $\delta = 0$입니다. 최소분산의 해는 모두 성분의 합이 $0$인 벡터이고, 금액 $1$은 모두 무위험자산에 남습니다. $\frac{4}{3}$은 가장 작은 분산을 주는 비중의 평균 $\frac{b}{a}$입니다.
:::

:::counterexample[무위험 수익이 크면 접점 포트폴리오의 초과수익은 음수이다]
같은 $\mathsf{C}$와 $\mu$에서 $f = 3$이면 $\nu = (-2, -1)$이고 $\mathsf{C}^{-1}\nu = \left(-2, -\frac{1}{2}\right)$, $\delta = -\frac{5}{2}$이므로 $t = \left(\frac{4}{5}, \frac{1}{5}\right)$입니다. $t$의 평균은 $\frac{6}{5}$으로 $f = 3$보다 작습니다.
:::

## 확인 질문

:::check[초과수익이 $0$인 벡터 가운데 분산이 가장 작은 것은 무엇인가요?]
(2)에 $e = 0$을 넣으면 $x = 0$이고 분산은 $0$입니다. 금액 $1$을 모두 무위험자산에 넣는 것입니다.
:::

:::check[$n = 1$이면 (1)의 등호는 언제 성립하나요?]
언제나 성립합니다. $\nu \ne 0$이면 $\mathsf{C}^{-1}\nu$가 $0$이 아닌 실수 하나를 적은 벡터이므로 $\mathbb{R}^1$의 모든 벡터가 그 실수배입니다.
:::
