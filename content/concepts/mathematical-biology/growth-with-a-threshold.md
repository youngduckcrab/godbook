---
title: 문턱이 있는 성장
title_en: Growth with a Threshold
aliases: [문턱이 있는 로지스틱 방정식, 강한 앨리 효과, threshold growth, strong Allee effect]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34C11", "34D20"]
level: undergrad
summary: 로지스틱 방정식에 문턱 A 를 넣은 삼차 방정식에서 모든 해의 극한을 정한다. A 보다 작은 데서 출발한 해는 0 으로, 큰 데서 출발한 해는 K 로 수렴하고, A 는 불안정한 평형점이다. 한 개체당 성장률은 크기가 (A + K)/2 일 때 가장 크다.
requires: [real-number-arithmetic, order-properties-of-reals, unbounded-interval-notation, equilibrium-and-stability, continuously-differentiable, autonomous-scalar-equation]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "1.5절 Qualitative analysis of first-order equations, (1.62) 와 그 뒤의 논의 (pp.20–21), Lemma 1.1 (p.21)"
    checked: original
    note: "출처는 오른쪽 변의 부호로 해가 움직이는 방향을 읽는 방법을 수확이 있는 로지스틱 방정식에서 보이고, Lemma 1.1 로 일반적인 꼴을 적는다. 이 항목은 같은 방법을 문턱 A 가 든 삼차식에 쓴 것이다."
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations (pp.52–53, p.53 의 각주), Exercise 1.6.101 (p.56)"
    checked: original
    note: "출처는 평형점 사이의 부호를 화살표로 그려 해의 극한을 읽는다. Exercise 1.6.101 은 x′ = (x − 1)(x − 2)x² 의 평형점을 분류하게 한다. 이 항목의 방정식은 평형점이 셋이고 모두 단순근이다. 반례 '문턱과 수용력이 같을 때' 의 한쪽에서만 끌어당기는 평형점은 출처의 각주(p.53)가 semistable 이라 부르는 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 한 점 구간의 경우와 반복의 식의 꼴을 고치고 리커 사상의 수렴 진술을 강하게 했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
proof: full
---

:::statement
한 변수 자율 방정식 $y' = g(y)$와 그 최대 해 $u_{y_0} : I_{y_0} \to \mathbb{R}$, 평형점과 그 점근 안정·불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이다. $r$, $A$, $K$는 실수이고 $0 < r$, $0 < A < K$라 하자. 모든 실수 $y$에서
$$
g(y) = ry\Bigl(\frac yA - 1\Bigr)\Bigl(1 - \frac yK\Bigr)
$$
로 정하고 방정식 $y' = g(y)$를 생각한다. $A$를 이 방정식의 **문턱**(threshold)이라 한다. $y_0$은 실수이다.

1. (평형점) 평형점은 $0$, $A$, $K$ 셋이다. $0$과 $K$는 점근 안정이고 $A$는 불안정이다.
2. (모든 해의 극한) $0$ 이상인 모든 실수가 $I_{y_0}$에 든다. $t$가 $\infty$로 갈 때 $u_{y_0}(t)$는 $y_0 < A$이면 $0$으로, $A < y_0$이면 $K$로 수렴한다. $y_0 = A$이면 모든 실수 $t$에서 $u_{y_0}(t) = A$이다.
3. (한 개체당 성장률) $0 < y$에서 $\gamma(y) = \dfrac{g(y)}{y}$라 하자. $\gamma$는 $\left(0, \frac{A + K}{2}\right]$에서 순증가하고 $\left[\frac{A + K}{2}, \infty\right)$에서 순감소하며, 그 최댓값은
   $$
   \gamma\Bigl(\frac{A + K}{2}\Bigr) = \frac{r(K - A)^2}{4AK}
   $$
   이다. $0 < \gamma(y)$인 것은 정확히 $A < y < K$일 때이다.
:::

:::english
The scalar autonomous equation $y' = g(y)$ and its maximal solution $u_{y_0} : I_{y_0} \to \mathbb{R}$, equilibrium points and their asymptotic stability and instability are as in (4) of the entry on equilibria and asymptotic stability. Let $r$, $A$ and $K$ be real numbers with $0 < r$ and $0 < A < K$. For every real number $y$ put
$$
g(y) = ry\Bigl(\frac yA - 1\Bigr)\Bigl(1 - \frac yK\Bigr),
$$
and consider the equation $y' = g(y)$. The number $A$ is called the **threshold** of this equation. Let $y_0$ be a real number.

1. (Equilibria) The equilibrium points are $0$, $A$ and $K$. The points $0$ and $K$ are asymptotically stable and $A$ is unstable.
2. (Limits of all solutions) Every real number that is at least $0$ belongs to $I_{y_0}$. As $t$ tends to $\infty$, $u_{y_0}(t)$ converges to $0$ if $y_0 < A$ and to $K$ if $A < y_0$. If $y_0 = A$, then $u_{y_0}(t) = A$ for every real number $t$.
3. (Growth rate per individual) For $0 < y$ put $\gamma(y) = \dfrac{g(y)}{y}$. The function $\gamma$ is strictly increasing on $\left(0, \frac{A + K}{2}\right]$ and strictly decreasing on $\left[\frac{A + K}{2}, \infty\right)$, and its maximum value is
   $$
   \gamma\Bigl(\frac{A + K}{2}\Bigr) = \frac{r(K - A)^2}{4AK}.
   $$
   We have $0 < \gamma(y)$ exactly when $A < y < K$.
:::

## 직관

[[logistic-growth-equation|로지스틱 방정식]]에서 한 개체당 성장률 $r(1 - y/K)$는 수가 적을수록 큽니다. 그래서 아무리 적은 수에서 출발해도 $K$로 갑니다. 그런데 수가 너무 적으면 짝을 만나기 어려워 오히려 줄어든다고 가정할 수도 있습니다. 이런 가정을 앨리 효과라 부르고, 어떤 수 아래에서 성장률이 음수까지 되면 강한 앨리 효과라 합니다. 이 항목의 식은 그 가정을 담은 가장 간단한 다항식 가운데 하나입니다. $y/A - 1$이라는 몫이 $y < A$에서 음수가 됩니다.

수직선 위에 부호를 적으면 모든 것이 보입니다. $0 < y < A$에서는 $g$가 음수라 왼쪽으로, $A < y < K$에서는 양수라 오른쪽으로, $K$보다 크면 다시 왼쪽으로 갑니다. 화살표가 $0$과 $K$로는 모여들고 $A$에서는 갈라집니다. $A$는 물이 양쪽으로 갈라지는 산등성이와 같습니다. 정확히 $A$에 있으면 머물지만, 조금만 벗어나도 어느 한쪽으로 끝까지 갑니다.

로지스틱 방정식에서는 음수에서 출발한 해가 유한한 시각에 $-\infty$로 갔습니다. 여기서는 $y < 0$일 때 세 인수의 부호가 음, 음, 양이라 $g$가 양수이고, 해가 $0$으로 올라옵니다. (2)가 음수까지 한꺼번에 말하는 것은 수학의 편의이고, 음수를 개체수로 읽지는 않습니다.

## 증명

:::idea
세 인수의 부호표를 만들고, 부호로 해의 극한과 안정을 정하는 앞의 판정을 구간마다 쓴다. (3)은 완전제곱이다.
:::

:::hint
$g(y)$의 부호를 $y < 0$, $0 < y < A$, $A < y < K$, $K < y$의 네 구간에서 구한다.
:::

:::proof
$g$는 다항식이므로 [[continuously-differentiable|연속미분가능]]하고, [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 (v)에 의해 그 (4)의 가정을 만족한다. "단조 (n)"은 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 번호이다.

$g(y) = 0$인 것은 정확히 $y$가 $0$, $A$, $K$ 가운데 하나일 때이므로 평형점은 이 셋이다. 부호는 다음과 같다.

| 구간 | $y$ | $\frac yA - 1$ | $1 - \frac yK$ | $g(y)$ |
|---|---|---|---|---|
| $y < 0$ | $-$ | $-$ | $+$ | $+$ |
| $0 < y < A$ | $+$ | $-$ | $+$ | $-$ |
| $A < y < K$ | $+$ | $+$ | $+$ | $+$ |
| $K < y$ | $+$ | $+$ | $-$ | $-$ |

**(1)** 단조 (5)를 $c = 0$, 반지름 $A$로 쓴다. $-A < y < 0$에서 $0 < g(y)$이고 $0 < y < A$에서 $g(y) < 0$이므로 $0$은 점근 안정이다. 단조 (5)를 $c = K$, 반지름 $K - A$로 쓴다. $A < y < K$에서 $0 < g(y)$이고 $K < y$에서 $g(y) < 0$이므로 $K$는 점근 안정이다. $A < y < K$에서 $0 < g(y)$이므로 단조 (6)의 (i)에 의해 $A$는 불안정이다.

**(2)** $y_0$이 평형점이면 평형점과 점근 안정의 (4)의 (iii)에 의해 $I_{y_0} = \mathbb{R}$이고 $u_{y_0}$은 값이 $y_0$인 상수함수이다. $y_0 = 0$, $y_0 = A$, $y_0 = K$인 경우의 결론이 이것이다.

- $y_0 < 0$이면 $0 < g(y_0)$이고 $y_0$보다 큰 평형점 가운데 가장 작은 것은 $0$이다. 단조 (2)에 의해 $0$ 이상인 모든 실수가 $I_{y_0}$에 들고 $u_{y_0}$은 $0$으로 수렴한다.
- $0 < y_0 < A$이면 $g(y_0) < 0$이고 $y_0$보다 작은 평형점은 $0$뿐이다. 단조 (4)의 (i)에 의해 $0$ 이상인 모든 실수가 $I_{y_0}$에 들고 $u_{y_0}$은 $0$으로 수렴한다.
- $A < y_0 < K$이면 $0 < g(y_0)$이고 $y_0$보다 큰 평형점은 $K$뿐이므로, 단조 (2)에 의해 같은 꼴로 $u_{y_0}$은 $K$로 수렴한다.
- $K < y_0$이면 $g(y_0) < 0$이고 $y_0$보다 작은 평형점 가운데 가장 큰 것은 $K$이므로, 단조 (4)의 (i)에 의해 같은 꼴로 $u_{y_0}$은 $K$로 수렴한다.

**(3)** $m = \frac{A + K}{2}$라 하면 $y - A = (y - m) + \frac{K - A}{2}$이고 $K - y = \frac{K - A}{2} - (y - m)$이므로, $0 < y$에서
$$
\begin{aligned}
&\gamma(y) = \frac{r(y - A)(K - y)}{AK} \\
&\quad = \frac{r}{AK}\Bigl(\frac{(K - A)^2}{4} - (y - m)^2\Bigr)
\end{aligned}
$$
이다. $(y - m)^2$은 $y \le m$에서 순감소하고 $m \le y$에서 순증가하며 $y = m$에서만 $0$이다. $\frac{r}{AK} > 0$이므로 $\gamma$의 증가와 감소, 최댓값이 나온다. $0 < y$이므로 $\gamma(y)$의 부호는 $g(y)$의 부호와 같고, 부호표에서 마지막 문장을 얻는다.
:::

## 예시와 반례

:::example[문턱의 양쪽에서 출발한 두 해]
수는 만든 것입니다. $r = 1$, $A = 1$, $K = 4$이면 $g(y) = y(y - 1)\left(1 - \frac y4\right)$입니다. $g\left(\frac12\right) = -\frac{7}{32}$이므로 $\frac12$에서 출발한 해는 줄어들어 $0$으로 가고, $g\left(\frac32\right) = \frac32 \cdot \frac12 \cdot \frac58 = \frac{15}{32}$이므로 $\frac32$에서 출발한 해는 늘어나 $4$로 갑니다. 한 개체당 성장률은 $y = \frac52$에서 가장 크고 그 값은 $\frac{9}{16}$입니다.
:::

:::counterexample[문턱과 수용력이 같을 때]
$A < K$라는 가정을 버리고 $A = K$로 두면 $g(y) = -ry\left(\frac yK - 1\right)^2$입니다. $0 < y$이고 $y \ne K$이면 $g(y) < 0$이므로, $K$보다 큰 데서 출발한 해는 여전히 $K$로 내려오지만 $0 < y_0 < K$에서 출발한 해는 $0$으로 갑니다. [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (6)의 (ii)에 의해 $K$는 불안정합니다. 한쪽에서만 끌어당기는 평형점이고, (1)의 "$K$는 점근 안정"은 더는 성립하지 않습니다.
:::

## 확인 질문

:::check[K 에 있던 해를 순간적으로 줄여 놓으면 다시 K 로 돌아올까요?]
줄인 뒤의 값 $y_0$이 $A$보다 크면 (2)에 의해 $K$로 돌아오고, $A$보다 작으면 $0$으로 갑니다. 정확히 $A$이면 그 자리에 머뭅니다. 로지스틱 방정식이었다면 $y_0$이 양수이기만 하면 돌아옵니다.
:::

:::check[0 이 점근 안정이면 양수에서 출발한 해도 모두 0 으로 갈까요?]
아닙니다. 점근 안정은 $0$에 충분히 가까운 데서 출발한 해만 말합니다. 여기서는 (2)에 의해 $y_0 < A$인 해만 $0$으로 갑니다. 점근 안정인 평형점이 둘 있으면 끌어오는 출발점도 둘로 나뉘고, 그 경계가 $A$입니다.
:::
