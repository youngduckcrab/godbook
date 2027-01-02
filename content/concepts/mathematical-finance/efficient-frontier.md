---
title: 효율적 투자선
title_en: The Efficient Frontier
aliases: [효율적 투자선, 최소분산 비중, 두 펀드 정리, efficient frontier, minimum variance portfolio, two-fund theorem]
kind: theorem
field: mathematical-finance
msc: ["91G10", "90C20"]
level: undergrad
summary: 공분산행렬이 양의 정부호이고 평균이 모두 같지는 않을 때, 평균을 정해 둔 비중 가운데 분산이 가장 작은 것은 하나이고 평균의 일차식으로 적힌다. 그 분산은 평균의 이차식이며, 이런 비중은 모두 그 가운데 둘의 일차결합이다.
requires: [portfolio-mean-and-variance, positive-definite-matrix, invertible-matrix, inverse-matrix-properties, cauchy-schwarz-inequality, inner-product-space, standard-inner-product, matrix-vector-product, matrix-game, self-adjoint-map]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MeanVariance-CAPM.pdf, 1.1 The Efficient Frontier without a Risk-free Asset, (1), Exercise 1, Exercise 2, p.2"
    checked: original
    note: "문제 (1)의 최소화를 푸는 것이 Exercise 1 이고, 두 효율적 포트폴리오의 일차결합으로 나머지를 모두 얻는다는 것이 Exercise 2 이다. 출처는 풀이를 적지 않고 라그랑주 승수법을 쓰면 된다고 적는다. 이 항목은 후보를 적고 나머지 비중과의 차로 분산을 나누어 견준다. 출처는 평균이 최소분산 비중의 평균보다 큰 점들을 효율적 투자선이라 하며, 이 항목은 최소분산 비중도 넣는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Portfolio/MarkowitzLagrangian.lean, isMin_iff_lagrangian_FOC 269행, exists_lagrangian_FOC 354행, isMin_iff_eq_two_fund 420행"
    checked: original
    note: "269행은 𝖢w 가 𝟏 과 μ 의 일차결합인 것이 최소의 필요충분조건이라는 것, 354행은 이 항목의 a, b, c 로 적은 (1)의 비중이 그 조건을 만족한다는 것, 420행은 (3)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $\mathsf{C}$가 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ [[self-adjoint-map|대칭행렬]]이며 $\mu \in \mathbb{R}^n$이라 하자. $\mathbf{1}_n$은 모든 성분이 $1$인 벡터([[matrix-game|행렬 게임과 혼합 전략]])이고, $\mu$는 $\mathbf{1}_n$의 실수배가 아니라고 한다. 비중은 $\langle \mathbf{1}_n, w \rangle = 1$인 $w \in \mathbb{R}^n$이다. $\mathsf{C}$와 $\mu$가 [[portfolio-mean-and-variance|수익의 공분산행렬과 평균벡터]]이면 $\langle \mu, w \rangle$와 $\langle \mathsf{C}w, w \rangle$는 $R_w$의 평균과 분산이다. 일반의 $\mathsf{C}$와 $\mu$에서도 이 두 수를 $w$의 **평균**과 **분산**이라 부른다. $\mathsf{C}$는 양의 정부호 행렬의 (6)의 (i)에 의해 [[invertible-matrix|가역]]이다.
$$
\begin{aligned}
a &= \langle \mathsf{C}^{-1}\mathbf{1}_n, \mathbf{1}_n \rangle, \\
b &= \langle \mathsf{C}^{-1}\mathbf{1}_n, \mu \rangle, \\
c &= \langle \mathsf{C}^{-1}\mu, \mu \rangle, \\
\Delta &= ac - b^2
\end{aligned}
$$
로 두자. 다음이 성립한다.

1. (평균을 정한 최소분산 비중) $a > 0$, $c > 0$, $\Delta > 0$이다. 실수 $e$마다 평균이 $e$인 비중 가운데 분산이 가장 작은 것이 정확히 하나 있고, 그것은
   $$
   \begin{aligned}
   w(e) &= \frac{c - be}{\Delta}\,\mathsf{C}^{-1}\mathbf{1}_n \\
   &\quad + \frac{ae - b}{\Delta}\,\mathsf{C}^{-1}\mu
   \end{aligned}
   $$
   이다. 그 분산은
   $$
   V(e) = \frac{ae^2 - 2be + c}{\Delta}
   $$
   이다.
2. (가장 작은 분산) 모든 비중 가운데 분산이 가장 작은 것은 $w_0 = \frac{1}{a}\mathsf{C}^{-1}\mathbf{1}_n$ 하나이고, 그 평균은 $\frac{b}{a}$, 분산은 $\frac{1}{a}$이다. 또
   $$
   V(e) = \frac{1}{a} + \frac{a}{\Delta}\Bigl(e - \frac{b}{a}\Bigr)^2
   $$
   이다.
3. (**두 펀드 정리**) 모든 실수 $e$, $e'$, $t$에서 $w((1 - t)e + te') = (1 - t)w(e) + tw(e')$이다. 따라서 $e \ne e'$이면, $(1 - t)w(e) + tw(e')$은 $t$가 모든 실수를 움직일 때 (1)의 비중 전체를 한 번씩 지난다.
4. (효율적 비중) 비중 $w$가 **효율적**(efficient)이라는 것은 정확히, $\langle \mu, w' \rangle \ge \langle \mu, w \rangle$이고 $\langle \mathsf{C}w', w' \rangle \le \langle \mathsf{C}w, w \rangle$이며 두 부등식 가운데 적어도 하나가 등호 없이 성립하는 비중 $w'$이 없을 때이다. 효율적인 비중은 정확히 $e \ge \frac{b}{a}$인 $w(e)$이다. 점 $(V(e), e)$ ($e \ge \frac{b}{a}$) 전체의 집합을 **효율적 투자선**(efficient frontier)이라 한다.
5. (자산이 둘일 때) $n \ge 2$이고, $n = 2$이면 모든 비중 $w$는 $w = w(\langle \mu, w \rangle)$이다.
:::

:::english
Let $n$ be a natural number, $\mathsf{C}$ a positive definite symmetric $n \times n$ matrix and $\mu \in \mathbb{R}^n$. Let $\mathbf{1}_n$ be the all-ones vector, and assume that $\mu$ is not a real multiple of $\mathbf{1}_n$. Weights are vectors $w \in \mathbb{R}^n$ with $\langle \mathbf{1}_n, w \rangle = 1$. If $\mathsf{C}$ and $\mu$ are the covariance matrix and the mean vector of returns, then $\langle \mu, w \rangle$ and $\langle \mathsf{C}w, w \rangle$ are the mean and the variance of $R_w$; for general $\mathsf{C}$ and $\mu$ the two numbers are still called the mean and the variance of $w$. The matrix $\mathsf{C}$ is invertible by (6)(i) of the item on positive definite matrices. Put
$$
\begin{aligned}
a &= \langle \mathsf{C}^{-1}\mathbf{1}_n, \mathbf{1}_n \rangle, \\
b &= \langle \mathsf{C}^{-1}\mathbf{1}_n, \mu \rangle, \\
c &= \langle \mathsf{C}^{-1}\mu, \mu \rangle, \\
\Delta &= ac - b^2 .
\end{aligned}
$$
The following hold.

1. (Least variance for a given mean) One has $a > 0$, $c > 0$ and $\Delta > 0$. For each real $e$ there is exactly one vector of weights of least variance among those with mean $e$, namely
   $$
   \begin{aligned}
   w(e) &= \frac{c - be}{\Delta}\,\mathsf{C}^{-1}\mathbf{1}_n \\
   &\quad + \frac{ae - b}{\Delta}\,\mathsf{C}^{-1}\mu .
   \end{aligned}
   $$
   Its variance is
   $$
   V(e) = \frac{ae^2 - 2be + c}{\Delta} .
   $$
2. (Least variance of all) Among all weights, $w_0 = \frac{1}{a}\mathsf{C}^{-1}\mathbf{1}_n$ is the only one of least variance; its mean is $\frac{b}{a}$ and its variance is $\frac{1}{a}$. Moreover
   $$
   V(e) = \frac{1}{a} + \frac{a}{\Delta}\Bigl(e - \frac{b}{a}\Bigr)^2 .
   $$
3. (Two-fund theorem) For all real $e$, $e'$, $t$ one has $w((1 - t)e + te') = (1 - t)w(e) + tw(e')$. Hence, if $e \ne e'$, the vector $(1 - t)w(e) + tw(e')$ runs exactly once through all the weights of (1) as $t$ runs through the real numbers.
4. (Efficient weights) Weights $w$ are efficient if and only if there are no weights $w'$ with $\langle \mu, w' \rangle \ge \langle \mu, w \rangle$ and $\langle \mathsf{C}w', w' \rangle \le \langle \mathsf{C}w, w \rangle$ such that at least one of the two inequalities is strict. The efficient weights are exactly the $w(e)$ with $e \ge \frac{b}{a}$. The set of all points $(V(e), e)$ with $e \ge \frac{b}{a}$ is called the efficient frontier.
5. (Two assets) One has $n \ge 2$, and if $n = 2$ then $w = w(\langle \mu, w \rangle)$ for all weights $w$.
:::

## 직관

평균이 $e$인 비중은 자산이 셋 이상이면 많이 있고, 그 분산은 서로 다를 수 있습니다. 이 정리는 평균마다 분산이 가장 작은 비중이 하나뿐이며 그것을 식으로 적을 수 있다고 말합니다.

증명은 그릇의 바닥을 찾는 일과 같습니다. 바닥에 놓인 점 $w(e)$에서 어느 쪽으로 $h$만큼 움직여도, 평균과 비중의 합을 그대로 두는 한 높이는 $\langle \mathsf{C}h, h \rangle$만큼 올라갑니다. 높이가 분산이고, 움직일 수 있는 방향이 조건 $\langle \mathbf{1}_n, h \rangle = \langle \mu, h \rangle = 0$을 만족하는 $h$입니다. $\mathsf{C}w(e)$가 $\mathbf{1}_n$과 $\mu$의 일차결합이면 이런 $h$와의 내적이 $0$이 되어 일차항이 사라집니다. 그래서 답이 $\mathsf{C}^{-1}\mathbf{1}_n$과 $\mathsf{C}^{-1}\mu$로 만들어집니다.

(2)에 의해 $V$의 그래프는 $e = \frac{b}{a}$에서 가장 낮은 포물선입니다. $e$가 $\frac{b}{a}$보다 작은 쪽의 점은 분산이 같고 평균이 더 큰 점을 반대쪽에 짝으로 갖습니다. 그래서 (4)에서는 한쪽 절반만 남습니다.

(3)은 모든 평균에 대한 답이 직선 하나 위에 놓인다는 뜻입니다. 직선은 서로 다른 두 점으로 정해지므로, 두 평균에서의 답을 알면 나머지는 그 둘을 섞어 얻습니다.

"효율적"은 (4)에서 정한 뜻의 낱말일 뿐이며, 그런 비중을 골라야 한다는 말이 아닙니다.

## 증명

:::idea
$w(e)$가 두 조건을 만족하는지 확인하고, 평균이 $e$인 다른 비중을 $w(e) + h$로 적습니다. $\mathsf{C}w(e)$가 $\mathbf{1}_n$과 $\mu$의 일차결합이므로 $\langle \mathsf{C}w(e), h \rangle = 0$이고, 분산은 $V(e) + \langle \mathsf{C}h, h \rangle$가 됩니다.
:::

:::hint
$\Delta > 0$은 $(x, y)$에서의 값이 $\langle \mathsf{C}^{-1}x, y \rangle$인 내적의 코시–슈바르츠 부등식에서 등호가 성립하지 않는다는 말입니다.
:::

:::proof
**준비.** $\mathsf{C}$가 대칭행렬이므로 [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $(\mathsf{C}^{-1})^T = (\mathsf{C}^T)^{-1} = \mathsf{C}^{-1}$이고 $\mathsf{C}^{-1}$도 대칭행렬이다. $y \in \mathbb{R}^n$이 $0$이 아니면 $x = \mathsf{C}^{-1}y$도 $0$이 아니고 $\langle \mathsf{C}^{-1}y, y \rangle = \langle x, \mathsf{C}x \rangle > 0$이다. 따라서 $\mathsf{C}^{-1}$은 양의 정부호이고, 양의 정부호 행렬의 (7)에 의해 $(x, y)$에서의 값이 $\langle \mathsf{C}^{-1}x, y \rangle$인 함수는 $\mathbb{R}^n$ 위의 [[inner-product-space|내적]]이다.

**(1)의 증명.** $\mathbf{1}_n \ne 0$이므로 $a > 0$이다. $\mu$는 $0\,\mathbf{1}_n$이 아니므로 $\mu \ne 0$이고 $c > 0$이다. 위의 내적에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)을 쓰면 $b^2 \le ac$이다. $\mathbf{1}_n \ne 0$이므로 그 항목의 (3)에 의해 등호가 성립하면 $\mu$가 $\mathbf{1}_n$의 실수배이다. 이것은 가정에 어긋나므로 $\Delta > 0$이다.

$\lambda = \frac{c - be}{\Delta}$, $\gamma = \frac{ae - b}{\Delta}$로 두면 $w(e) = \lambda\mathsf{C}^{-1}\mathbf{1}_n + \gamma\mathsf{C}^{-1}\mu$이고
$$
\begin{aligned}
&\langle \mathbf{1}_n, w(e) \rangle = \lambda a + \gamma b \\
&\quad = \frac{ac - abe + abe - b^2}{\Delta} = 1, \\
&\langle \mu, w(e) \rangle = \lambda b + \gamma c \\
&\quad = \frac{bc - b^2e + ace - bc}{\Delta} = e
\end{aligned}
$$
이다. 따라서 $w(e)$는 평균이 $e$인 비중이다. $\mathsf{C}w(e) = \lambda\mathbf{1}_n + \gamma\mu$이므로 그 분산은
$$
\begin{aligned}
\langle \mathsf{C}w(e), w(e) \rangle &= \lambda + \gamma e \\
&= \frac{c - be + ae^2 - be}{\Delta} \\
&= V(e)
\end{aligned}
$$
이다.

$w$를 평균이 $e$인 비중이라 하고 $h = w - w(e)$로 두자. $\langle \mathbf{1}_n, h \rangle = 1 - 1 = 0$이고 $\langle \mu, h \rangle = e - e = 0$이므로 $\langle \mathsf{C}w(e), h \rangle = \lambda \cdot 0 + \gamma \cdot 0 = 0$이다. $\mathsf{C}$가 대칭행렬이므로 $\langle \mathsf{C}h, w(e) \rangle = \langle \mathsf{C}w(e), h \rangle = 0$이고
$$
\langle \mathsf{C}w, w \rangle = V(e) + \langle \mathsf{C}h, h \rangle
$$
이다. $\mathsf{C}$가 양의 정부호이므로 이 값은 $V(e)$ 이상이고, 등호가 성립하는 것은 정확히 $h = 0$, 곧 $w = w(e)$일 때이다.

**(2)의 증명.** $a\bigl(e - \frac{b}{a}\bigr)^2 = ae^2 - 2be + \frac{b^2}{a}$이고 $c - \frac{b^2}{a} = \frac{\Delta}{a}$이므로 $V(e) = \frac{1}{a} + \frac{a}{\Delta}\bigl(e - \frac{b}{a}\bigr)^2$이다. 평균이 $e$인 비중의 분산은 (1)에 의해 $V(e)$ 이상이고 $V(e) \ge \frac{1}{a}$이므로, 모든 비중의 분산은 $\frac{1}{a}$ 이상이다. 등호가 성립하는 것은 정확히 $e = \frac{b}{a}$이고 $w = w\bigl(\frac{b}{a}\bigr)$일 때이다. $e = \frac{b}{a}$이면 $\frac{ae - b}{\Delta} = 0$이고 $\frac{c - be}{\Delta} = \frac{1}{a}$이므로 $w\bigl(\frac{b}{a}\bigr) = w_0$이다.

**(3)의 증명.** $w(e)$의 두 계수 $\frac{c - be}{\Delta}$와 $\frac{ae - b}{\Delta}$는 $e$의 일차 이하의 식이므로, $e$에 $(1 - t)e + te'$을 넣은 값은 $e$와 $e'$에서의 값에 $1 - t$와 $t$를 곱해 더한 것이다. $e \ne e'$이면 $t$에서의 값이 $(1 - t)e + te'$인 함수 $\mathbb{R} \to \mathbb{R}$는 전단사이고, 서로 다른 평균을 갖는 $w(e)$는 서로 다르므로 뒤 문장을 얻는다.

**(4)의 증명.** $w$가 효율적이고 평균이 $e$라 하자. $w \ne w(e)$이면 (1)에 의해 $w(e)$의 평균은 같고 분산은 더 작으므로 $w$는 효율적이 아니다. 따라서 $w = w(e)$이다. $e < \frac{b}{a}$이면 (2)에 의해 $w_0$의 평균은 더 크고 분산은 더 작으므로 역시 효율적이 아니다. 따라서 $e \ge \frac{b}{a}$이다.

거꾸로 $e \ge \frac{b}{a}$이고 비중 $w'$의 평균 $e'$이 $e' \ge e$이며 분산이 $V(e)$ 이하라 하자. (1)에 의해 $w'$의 분산은 $V(e')$ 이상이고, $e' - \frac{b}{a} \ge e - \frac{b}{a} \ge 0$이므로 (2)의 식에 의해 $V(e') \ge V(e)$이며 등호는 $e' = e$일 때만 성립한다. 따라서 $V(e) \ge \langle \mathsf{C}w', w' \rangle \ge V(e') \ge V(e)$에서 모두 등호이고 $e' = e$이다. 곧 두 부등식이 모두 등호로 성립하므로 $w(e)$는 효율적이다.

**(5)의 증명.** $n = 1$이면 $\mathbb{R}^1$의 모든 벡터가 $\mathbf{1}_1$의 실수배이므로 가정에 어긋난다. 따라서 $n \ge 2$이다. $n = 2$라 하고 비중 $w$의 평균을 $e$라 하자. $h = w - w(e)$는 $h_1 + h_2 = 0$이고 $\mu_1h_1 + \mu_2h_2 = 0$을 만족하므로 $(\mu_1 - \mu_2)h_1 = 0$이다. $\mu$가 $\mathbf{1}_2$의 실수배가 아니므로 $\mu_1 \ne \mu_2$이고, $h_1 = h_2 = 0$이다.
:::

## 예시와 반례

:::example[두 자산]
$\mathsf{C} = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $\mu = (1, 2)$라 합시다. $\mathsf{C}^{-1}\mathbf{1}_2 = \left(1, \frac{1}{2}\right)$이고 $\mathsf{C}^{-1}\mu = (1, 1)$이므로 $a = \frac{3}{2}$, $b = 2$, $c = 3$, $\Delta = \frac{1}{2}$입니다.

가장 작은 분산은 $\frac{1}{a} = \frac{2}{3}$이고 비중은 $w_0 = \left(\frac{2}{3}, \frac{1}{3}\right)$, 평균은 $\frac{4}{3}$입니다. $V(e) = 3e^2 - 8e + 6$이며 $V(1) = 1$과 $V(2) = 2$는 자산 하나에 모두 넣은 비중의 분산입니다. 자산 $1$에 모두 넣은 비중의 평균 $1$은 $\frac{4}{3}$보다 작으므로 (4)에 의해 효율적이 아닙니다.
:::

:::counterexample[평균이 모두 같으면 평균을 정하는 문제가 뜻을 잃는다]
$\mu = r\mathbf{1}_n$이면 모든 비중의 평균이 $r$이므로, 평균이 $e \ne r$인 비중은 없습니다. 이때 $b = ra$, $c = r^2a$이므로 $\Delta = 0$이고 (1)의 식을 쓸 수 없습니다. 분산이 가장 작은 비중 $w_0 = \frac{1}{a}\mathsf{C}^{-1}\mathbf{1}_n$은 여전히 하나입니다.
:::

:::counterexample[양의 정부호가 아니면 최소분산 비중이 여럿일 수 있다]
$n = 3$이고 둘째 자산과 셋째 자산의 수익이 같은 확률변수이며 $\mu = (1, 2, 2)$, $\mathsf{C} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}$이라 합시다. 비중 $(w_1, w_2, w_3)$의 평균은 $w_1 + 2(w_2 + w_3)$이고 분산은 $w_1^2 + (w_2 + w_3)^2$입니다. 두 수는 $w_2 + w_3$에만 달려 있으므로, 둘째와 셋째에 나누는 방법을 바꾸어도 평균과 분산이 그대로입니다.
:::

## 확인 질문

:::check[$w_0$와 아무 비중 $w$의 공분산 $\langle \mathsf{C}w_0, w \rangle$는 얼마인가요?]
$\mathsf{C}w_0 = \frac{1}{a}\mathbf{1}_n$이고 $\langle \mathbf{1}_n, w \rangle = 1$이므로 $\frac{1}{a}$입니다. $w$에 관계없이 가장 작은 분산과 같은 수입니다.
:::

:::check[예시 '두 자산'에서 $w\left(\frac{5}{3}\right)$을 구하고 효율적인지 말해 보세요.]
$n = 2$이므로 평균이 $\frac{5}{3}$인 비중은 $w_1 + 2w_2 = \frac{5}{3}$, $w_1 + w_2 = 1$에서 $\left(\frac{1}{3}, \frac{2}{3}\right)$ 하나입니다. $\frac{5}{3} \ge \frac{4}{3}$이므로 (4)에 의해 효율적입니다. 분산은 $\frac{1}{9} + 2 \cdot \frac{4}{9} = 1$이고 $V\left(\frac{5}{3}\right) = \frac{25}{3} - \frac{40}{3} + 6 = 1$과 같습니다.
:::
