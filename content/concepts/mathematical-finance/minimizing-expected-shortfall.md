---
title: 기대부족액의 최소화와 선형계획
title_en: Minimizing Expected Shortfall by Linear Programming
aliases: [기대부족액의 최소화, 기대부족액과 선형계획, CVaR 최적화, minimizing expected shortfall, CVaR optimization]
kind: theorem
field: mathematical-finance
msc: ["91G10", "90C05", "91G70"]
level: undergrad
summary: 손실 여러 개의 일차결합에서 계수가 공집합이 아닌 유계 다면체를 움직일 때, 기대부족액을 가장 작게 하는 문제는 변수를 더한 선형계획 문제와 최적값이 같다. 최솟값이 있고, 선형계획의 최적해에서 최적의 계수와 기대부족액의 최소점을 함께 읽을 수 있다.
requires: [expected-shortfall, value-at-risk, dual-form-of-expected-shortfall, coherent-risk-measure, matrix-game, matrix, matrix-vector-product, polyhedron, linear-program, strong-duality-theorem, convex-function, componentwise-order-on-rn, standard-inner-product, cauchy-schwarz-inequality, norm-in-inner-product-space, compact-metric-closed-and-bounded, rn-identifications-and-concatenation, linear-map, transpose]
proof: full
sources:
  - ref: acerbi-tasche-coherence-of-expected-shortfall
    loc: "Definition 2.5 와 그 앞 문단, p.4; Corollary 4.3, p.10"
    checked: original
    note: "최솟값 꼴로 적은 CVaR 이 효율적인 최적화 절차의 바탕이 될 수 있다고 적고 다른 문헌을 가리킨다. 이 항목은 그 최솟값 꼴의 변수를 계수와 함께 움직여 선형계획 문제로 적는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/ExpectedShortfall.lean, isLeast_rockafellarUryasev 173행"
    checked: original
    note: "기대부족액이 c 를 움직인 식의 최솟값이라는 정리이다. 이 항목의 증명이 쓰는 기대부족액의 (1)에 해당한다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "AssetAlloc-and-RiskManagement.pdf, 4 의 Proposition 3, (28), p.14; 4.1 The Linear Programming Formulation, (29)–(33), Exercise 12, pp.14–15"
    checked: original
    note: "Proposition 3 은 보조 변수에 대한 최솟값이 기대부족액이라는 것이고, (28)은 비중과 보조 변수를 함께 움직이는 최소화이다. (30)–(33)은 표본마다 무게가 같은 경우의 선형계획 문제이며 이 항목의 문제와 같은 꼴이다. 그 문제가 옳은지 확인하는 것은 Exercise 12 로 남긴다. 이 항목은 상태의 확률이 서로 달라도 되는 꼴로 쓰고 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $d$가 자연수이고 $m \in \operatorname{Mix}_n$, $0 < \alpha < 1$이라 하자. 확률 $m$과 수준 $\alpha$의 $\operatorname{VaR}_\alpha(L)$과 $\operatorname{ES}_\alpha(L)$은 [[value-at-risk|최대예상손실]]과 [[expected-shortfall|기대부족액]]의 것이다. $\Lambda$는 $n \times d$ [[matrix|행렬]]이고 그 열이 손실 $L^{(1)}, \dots, L^{(d)} \in \mathbb{R}^n$이라 하자. $x \in \mathbb{R}^d$이면 [[matrix-vector-product|행렬과 벡터의 곱]]
$$
\Lambda x = x_1 L^{(1)} + \cdots + x_d L^{(d)}
$$
도 손실이다. $X$는 $\mathbb{R}^d$의 공집합이 아닌 [[compact-metric-closed-and-bounded|유계]] [[polyhedron|다면체]]라 하자. 벡터 사이의 $\le$는 [[componentwise-order-on-rn|성분별 순서]]이고, 선형계획 문제와 가능한 점, 최적해, 최적값은 [[linear-program|선형계획 문제]]의 것이다.

$x \in \mathbb{R}^d$, $c \in \mathbb{R}$, $z \in \mathbb{R}^n$을 변수로 하는 다음 최소화 문제를 생각하자. 아래 (1)에 의해 이것은 선형계획 문제이다.
$$
\begin{aligned}
&\text{최소화} && c + \frac{1}{1 - \alpha}\langle m, z \rangle \\
&\text{조건} && x \in X,\ z \ge 0, \\
& && \Lambda x - c\mathbf{1}_n \le z
\end{aligned}
$$
다음이 성립한다.

1. (가능한 점) 가능한 점 $(x, c, z)$를 $\mathbb{R}^{d+1+n}$의 원소로 볼 때 그 전체는 공집합이 아닌 다면체이다. 모든 가능한 점에서 목적함수의 값은 $\operatorname{ES}_\alpha(\Lambda x)$ 이상이다. 거꾸로 $x \in X$이면 $c = \operatorname{VaR}_\alpha(\Lambda x)$로 두고 $z$의 $k$번째 값을 $\max\{(\Lambda x)_k - c, 0\}$으로 둔 점은 가능한 점이고, 그 값은 $\operatorname{ES}_\alpha(\Lambda x)$이다.
2. (최솟값) 이 문제에는 최적해가 있고, 최적값은
   $$
   \min_{x \in X} \operatorname{ES}_\alpha(\Lambda x)
   $$
   이다. 특히 오른쪽의 최솟값이 있다.
3. (최적해 읽기) $(x^*, c^*, z^*)$가 최적해이면 모든 $x \in X$에서 $\operatorname{ES}_\alpha(\Lambda x^*) \le \operatorname{ES}_\alpha(\Lambda x)$이고, 확률 $m$으로 잰 확률 $P$에 대하여
   $$
   \begin{aligned}
   P(\Lambda x^* < c^*) &\le \alpha \\
   &\le P(\Lambda x^* \le c^*)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{VaR}_\alpha(\Lambda x^*) \le c^*$이다.
4. (볼록) $x$에서의 값이 $\operatorname{ES}_\alpha(\Lambda x)$인 함수 $\mathbb{R}^d \to \mathbb{R}$는 [[convex-function|볼록함수]]이다.
:::

:::english
Let $n$, $d$ be natural numbers, $m \in \operatorname{Mix}_n$ and $0 < \alpha < 1$. The quantities $\operatorname{VaR}_\alpha(L)$ and $\operatorname{ES}_\alpha(L)$ for the probability $m$ and the level $\alpha$ are those of the items on value at risk and expected shortfall. Let $\Lambda$ be an $n \times d$ matrix whose columns are losses $L^{(1)}, \dots, L^{(d)} \in \mathbb{R}^n$. For $x \in \mathbb{R}^d$ the matrix–vector product
$$
\Lambda x = x_1 L^{(1)} + \cdots + x_d L^{(d)}
$$
is a loss too. Let $X$ be a nonempty bounded polyhedron in $\mathbb{R}^d$. The order $\le$ between vectors is the componentwise order, and linear programs, feasible points, optimal solutions and optimal values are as in the item on linear programs.

Consider the following minimisation problem in the variables $x \in \mathbb{R}^d$, $c \in \mathbb{R}$, $z \in \mathbb{R}^n$; by (1) below it is a linear program.
$$
\begin{aligned}
&\text{minimise} && c + \frac{1}{1 - \alpha}\langle m, z \rangle \\
&\text{subject to} && x \in X,\ z \ge 0, \\
& && \Lambda x - c\mathbf{1}_n \le z
\end{aligned}
$$
The following hold.

1. (Feasible points) The set of feasible points $(x, c, z)$, regarded as elements of $\mathbb{R}^{d+1+n}$, is a nonempty polyhedron. At every feasible point the value of the objective function is at least $\operatorname{ES}_\alpha(\Lambda x)$. Conversely, if $x \in X$, the point with $c = \operatorname{VaR}_\alpha(\Lambda x)$ and $k$-th value of $z$ equal to $\max\{(\Lambda x)_k - c, 0\}$ is feasible, and its value is $\operatorname{ES}_\alpha(\Lambda x)$.
2. (Minimum) The problem has an optimal solution, and its optimal value is
   $$
   \min_{x \in X} \operatorname{ES}_\alpha(\Lambda x) .
   $$
   In particular the minimum on the right exists.
3. (Reading an optimal solution) If $(x^*, c^*, z^*)$ is an optimal solution, then $\operatorname{ES}_\alpha(\Lambda x^*) \le \operatorname{ES}_\alpha(\Lambda x)$ for all $x \in X$, and, for the probability $P$ given by $m$,
   $$
   \begin{aligned}
   P(\Lambda x^* < c^*) &\le \alpha \\
   &\le P(\Lambda x^* \le c^*) .
   \end{aligned}
   $$
   In particular $\operatorname{VaR}_\alpha(\Lambda x^*) \le c^*$.
4. (Convexity) The function $\mathbb{R}^d \to \mathbb{R}$ whose value at $x$ is $\operatorname{ES}_\alpha(\Lambda x)$ is convex.
:::

## 직관

손실 $d$개를 얼마씩 섞을지 정하는 문제를 생각합시다. 섞는 양 $x$마다 손실 $\Lambda x$가 하나 나오고, 그 기대부족액을 가장 작게 하려 합니다. 기대부족액을 정의대로 구하려면 손실을 크기순으로 늘어놓아야 하는데, 늘어놓는 차례는 $x$에 따라 바뀝니다. 그래서 $x$의 식으로 그대로 적기가 까다롭습니다.

[[expected-shortfall|기대부족액]]의 최솟값 꼴이 이 어려움을 없앱니다. 기대부족액 자체가 $c$를 움직인 최솟값이므로, $x$와 $c$를 함께 움직여 최솟값을 찾으면 됩니다. 남는 것은 꺾인 식 $\max\{(\Lambda x)_k - c, 0\}$뿐이고, 이것은 $z_k \ge 0$과 $z_k \ge (\Lambda x)_k - c$를 만족하는 가장 작은 수 $z_k$입니다.

약속 시간에 늦을 때 내는 벌금을 정하는 일과 비슷합니다. "늦은 만큼, 늦지 않았으면 $0$"이라는 규칙 대신 "벌금은 $0$ 이상이고 늦은 시간 이상"이라고만 적어 두어도, 벌금을 줄이려는 사람은 스스로 가장 작은 값을 고릅니다. 벌금이 $z_k$이고 약속 시간이 $c$입니다. 최소화하는 문제이기 때문에 등식을 부등식으로 바꾸어도 답이 달라지지 않습니다.

이 항목은 모형 안의 최소화 문제를 다른 꼴로 적는 것이며, $x$를 어떻게 정해야 한다고 권하는 것이 아닙니다.

## 증명

:::idea
$x$를 정해 두면 가장 작은 $z$는 $(\Lambda x - c)^+$이고 그때의 목적함수는 기대부족액 항목의 $h_{\Lambda x}(c)$입니다. 아래로 유계인 것은 기대부족액이 평균 이상이라는 것과 $X$가 유계라는 것에서 나오고, 최적해가 있다는 것은 다면체 위의 일차함수의 성질입니다.
:::

:::hint
$X$가 유계라는 가정은 목적함수가 아래로 유계인 것을 보일 때 씁니다. $\operatorname{ES}_\alpha(\Lambda x) \ge \langle m, \Lambda x \rangle$의 오른쪽을 $x$의 일차함수로 적어 보세요.
:::

:::proof
$b = (1 - \alpha)^{-1}$로 쓰고, 손실 $L$과 실수 $c$에 대하여 $h_L(c) = c + b\,\langle m, (L - c)^+ \rangle$는 [[expected-shortfall|기대부족액]]의 것이라 하자.

**(1)의 증명.** 변수를 $u = (x \frown ce_1) \frown z \in \mathbb{R}^{d+1+n}$으로 [[rn-identifications-and-concatenation|이어 붙이자]]. $x$, $z$, $z - \Lambda x + c\mathbf{1}_n$은 모두 $u$에 대한 선형사상의 값이다. $X$는 $\mathbb{R}^d$의 [[polyhedron|다면체]]이고 $\{w \in \mathbb{R}^n : w \ge 0\}$은 다면체의 (3)에 의해 다면체이므로, 다면체의 (4)의 (iii)에 의해 세 조건 $x \in X$, $z \ge 0$, $z - \Lambda x + c\mathbf{1}_n \ge 0$은 각각 $\mathbb{R}^{d+1+n}$의 다면체를 정한다. 가능한 점 전체는 그 교집합이므로 다면체의 (4)의 (i)에 의해 다면체이다. 목적함수는 벡터 $(0 \frown e_1) \frown bm$과 $u$의 내적이다.

$(x, c, z)$가 가능한 점이면 모든 $k$에서 $z_k \ge \max\{(\Lambda x)_k - c, 0\}$이고 $m_k \ge 0$이므로
$$
\begin{aligned}
c + b\langle m, z \rangle &\ge h_{\Lambda x}(c) \\
&\ge \operatorname{ES}_\alpha(\Lambda x)
\end{aligned}
$$
이다. 둘째 부등식은 기대부족액이 $h_{\Lambda x}$의 최솟값이라는 정의이다.

거꾸로 $x \in X$이고 $c = \operatorname{VaR}_\alpha(\Lambda x)$, $z_k = \max\{(\Lambda x)_k - c, 0\}$이면 조건이 모두 성립하고 값은 $h_{\Lambda x}(c)$이다. 기대부족액의 (1)에 의해 이 값은 $\operatorname{ES}_\alpha(\Lambda x)$이다. $X$가 공집합이 아니므로 가능한 점이 있다.

**(2)의 증명.** $X$가 유계이므로 [[compact-metric-closed-and-bounded|거리공간의 유계]]의 (1)의 (ii)에 의해 모든 $x \in X$에서 $\lVert x \rVert < r$인 실수 $r > 0$이 있다. 가능한 점 $(x, c, z)$에서 (1)과 기대부족액의 (2), [[standard-inner-product|표준내적]]의 (4), [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
c + b\langle m, z \rangle &\ge \operatorname{ES}_\alpha(\Lambda x) \ge \langle m, \Lambda x \rangle \\
&= \langle \Lambda^T m, x \rangle \\
&\ge -r\,\lVert \Lambda^T m \rVert
\end{aligned}
$$
이다. 따라서 목적함수의 값의 집합은 아래로 유계이고, [[strong-duality-theorem|강 쌍대성 정리]]의 (3)에 의해 최솟값을 갖는다. 그 최솟값을 $\mu$라 하고 $(x^*, c^*, z^*)$를 최적해라 하자.

$x \in X$이면 (1)의 마지막 문장의 가능한 점에서 값이 $\operatorname{ES}_\alpha(\Lambda x)$이므로 $\mu \le \operatorname{ES}_\alpha(\Lambda x)$이다. 또 (1)에 의해 $\operatorname{ES}_\alpha(\Lambda x^*) \le \mu$이다. 따라서 $\operatorname{ES}_\alpha(\Lambda x^*) = \mu$이고, 이것이 $X$ 위에서 $\operatorname{ES}_\alpha(\Lambda x)$의 최솟값이다.

**(3)의 증명.** $(x^*, c^*, z^*)$가 최적해이면 (2)의 증명에 의해 $\operatorname{ES}_\alpha(\Lambda x^*) = \mu$가 최솟값이다. 또 (1)의 부등식에서
$$
\begin{aligned}
\mu &= c^* + b\langle m, z^* \rangle \\
&\ge h_{\Lambda x^*}(c^*) \\
&\ge \operatorname{ES}_\alpha(\Lambda x^*) = \mu
\end{aligned}
$$
이므로 $h_{\Lambda x^*}$는 $c^*$에서 최솟값을 갖는다. 기대부족액의 (1)에 의해 적은 두 부등식이 성립하고, 최대예상손실의 (2)에 의해 $\operatorname{VaR}_\alpha(\Lambda x^*) \le c^*$이다.

**(4)의 증명.** [[dual-form-of-expected-shortfall|기대부족액의 쌍대 표현]]의 (3)과 [[coherent-risk-measure|정합 위험측도]]의 (2)에 의해 $L$에서의 값이 $\operatorname{ES}_\alpha(L)$인 함수는 볼록함수이다. $x$에서의 값이 $\Lambda x$인 함수는 선형사상이므로 볼록함수의 (2)의 (iii)에 의해 합성도 볼록함수이다.
:::

## 예시와 반례

:::example[두 손실을 섞기]
상태 셋의 확률이 모두 $\frac{1}{3}$이고 $\alpha = \frac{1}{3}$이라 합시다. 두 손실은 $L^{(1)} = (6, 0, 0)$, $L^{(2)} = (0, 3, 3)$이고, $X = \operatorname{Mix}_2$입니다. $x = (t, 1 - t)$이면 $\Lambda x = (6t, 3 - 3t, 3 - 3t)$입니다.

$1 - \alpha = \frac{2}{3}$이므로 기대부족액의 (5)에 의해 기대부족액은 큰 것 두 개의 평균입니다.

- $t \le \frac{1}{3}$이면 $6t \le 3 - 3t$이므로 값은 $3 - 3t$입니다.
- $t \ge \frac{1}{3}$이면 값은 $\frac{6t + 3 - 3t}{2} = \frac{3 + 3t}{2}$입니다.

앞의 식은 줄고 뒤의 식은 늘므로 최솟값은 $t = \frac{1}{3}$에서 $2$입니다. 이때 손실은 모든 상태에서 $2$이고, 선형계획 문제의 최적해 하나는 $x = \left(\frac{1}{3}, \frac{2}{3}\right)$, $c = 2$, $z = 0$입니다. 두 손실을 따로 보면 기대부족액이 모두 $3$입니다.
:::

:::counterexample[계수의 집합이 유계가 아니면 최솟값이 없을 수 있다]
$n = 1$, $d = 1$이고 $L^{(1)} = (-1)$, $X = \{x \in \mathbb{R}^1 : x \ge 0\}$이라 합시다. 상태가 하나이므로 $\operatorname{ES}_\alpha(\Lambda x) = -x_1$이고, $X$에서 아래로 유계가 아닙니다. 선형계획 문제도 아래로 유계가 아니어서 최적해가 없습니다.
:::

## 확인 질문

:::check[$m_k = 0$인 상태 $k$가 있으면 최적해에서 $z^*_k$는 어떤 수여야 하나요?]
목적함수에서 $z_k$의 계수가 $0$이므로 $z^*_k \ge \max\{(\Lambda x^*)_k - c^*, 0\}$이기만 하면 됩니다. $m_k > 0$인 상태에서는 등호가 성립해야 합니다. 그렇지 않으면 그 $z_k$만 줄여 값을 더 작게 할 수 있습니다.
:::

:::check[예시 '두 손실을 섞기'에서 $\alpha = \frac{2}{3}$로 바꾸면 최솟값은 어떻게 되나요?]
$1 - \alpha = \frac{1}{3}$이므로 기대부족액은 가장 큰 성분, 곧 $\max\{6t, 3 - 3t\}$입니다. 두 식이 같아지는 $t = \frac{1}{3}$에서 최솟값 $2$를 갖습니다.
:::
