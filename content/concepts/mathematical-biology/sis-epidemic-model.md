---
title: SIS 모형
title_en: The SIS Epidemic Model
aliases: [SIS 방정식, 회복하면 다시 걸릴 수 있는 모형, 감염 가능자·감염자 모형, SIS model, susceptible-infected-susceptible model]
kind: theorem
field: mathematical-biology
msc: ["92D30", "34A05", "34D05"]
level: undergrad
proof: full
summary: "회복한 사람이 곧바로 다시 걸릴 수 있는 SIS 모형을 정의하고 해의 식을 구한다. 재생산수가 1 이하이면 감염된 사람의 비율은 0 으로 가고, 1 보다 크면 처음에 감염된 사람이 있는 한 1 에서 재생산수의 역수를 뺀 비율로 간다. 재생산수가 정확히 1 일 때는 0 으로 가되 지수함수보다 느리다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, derivative-rules, chain-rule, limit-at-infinity, equilibrium-and-stability, exponential-function, derivative-and-monotonicity, maximal-solution, asymptotic-stability-by-linearization, autonomous-scalar-equation, instability-by-linearization]
sources:
  - ref: segovia-petri-nets-epidemiology
    loc: "2.1절 Example 5 와 Figure 3 (pp.5–6), Table 6 의 SIS 줄 (p.37)"
    checked: original
    note: "출처의 α 가 이 항목의 γ 이다. 출처는 SIS 모형의 뜻과 그림을 적고, 해를 식으로 구할 수 있다는 말과 재생산수 βS/α 를 적는다. 이 항목의 𝓡 은 S = 1 일 때의 값이다. 해의 식과 수렴, 안정성은 이 사이트의 로지스틱 방정식과 같은 계산으로 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\beta$, $\gamma$는 양수이다. 연립 방정식
$$
\begin{aligned}
S' &= -\beta SI + \gamma I, \\
I' &= \beta SI - \gamma I
\end{aligned}
$$
를 **SIS 모형**(SIS model)이라 하고 $\mathcal{R} = \beta/\gamma$를 그 **기초 재생산수**라 한다. $S$는 걸리지 않은 사람, $I$는 감염되어 남에게 옮기는 사람의 비율로 읽는다. 모형의 가정은 다음과 같다. 태어남과 죽음과 드나듦이 없다. 새로 감염되는 비율은 $S$와 $I$의 곱에 비례한다. 감염된 사람은 일정한 비율 $\gamma$로 회복하고, 회복하면 곧바로 다시 걸릴 수 있다. 실수 $y$에 대하여
$$
g(y) = \beta y(1 - y) - \gamma y
$$
라 하자. 한 변수 자율 방정식 $y' = g(y)$와 그 최대 해 $u_{y_0} : I_{y_0} \to \mathbb{R}$, 평형점과 그 안정·점근 안정·불안정은 [[equilibrium-and-stability|평형점과 점근 안정]]의 (4)의 것이고, $\exp$는 [[exponential-function|지수함수]], 단조증가와 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 다음이 성립한다.

1. (한 변수로 줄이기) $J$가 구간이라 하자. 미분가능한 실함수 $S$, $I$가 $J$ 위에서 SIS 모형의 해이고 어느 한 $t_0 \in J$에서 $S(t_0) + I(t_0) = 1$이면, 모든 $t \in J$에서 $S(t) = 1 - I(t)$이고 $I$는 $J$ 위에서 $y' = g(y)$의 해이다. 거꾸로 $I$가 $J$ 위에서 $y' = g(y)$의 해이면 $1 - I$와 $I$는 SIS 모형의 해이다.
2. (해의 식) $0 \le y_0 \le 1$이고 $r = \beta - \gamma$라 하자. $0 \le t$인 실수 $t$에 대하여 $r \ne 0$이면 $E(t) = (1 - \exp(-rt))/r$, $r = 0$이면 $E(t) = t$라 하자. 그러면 $0 \le t$인 모든 실수 $t$가 $I_{y_0}$에 들고, 그 모든 $t$에서 $0 \le u_{y_0}(t) \le 1$이며
   $$
   \begin{aligned}
   &u_{y_0}(t) \\
   &\quad = \frac{y_0}{\exp(-rt) + \beta y_0E(t)}
   \end{aligned}
   $$
   이다. $0 \le t$에서 $u_{y_0}$은 $r \le \beta y_0$이면 단조감소이고 $\beta y_0 \le r$이면 단조증가이다.
3. (극한) $0 \le y_0 \le 1$이라 하자. 아래의 수렴은 $t$가 $\infty$로 갈 때의 것이다.
   - (i) $\mathcal{R} \le 1$이면 $u_{y_0}(t)$는 $0$으로 수렴하고, $0 \le t$인 모든 $t$에서 $u_{y_0}(t) \le y_0$이다. $\mathcal{R} < 1$이면 $u_{y_0}(t) \le y_0\exp(-(\gamma - \beta)t)$이다.
   - (ii) $\mathcal{R} = 1$이면 $u_{y_0}(t) = y_0/(1 + \beta y_0t)$이고, $0 < y_0$일 때 $t\,u_{y_0}(t)$는 $1/\beta$로 수렴한다.
   - (iii) $1 < \mathcal{R}$이고 $0 < y_0$이면 $u_{y_0}(t)$는 $1 - 1/\mathcal{R}$로 수렴한다. $y_0 = 0$이면 $u_{y_0}$은 값이 $0$인 상수함수이다.
4. (평형점의 안정성) $y' = g(y)$의 평형점은 $0$과 $1 - 1/\mathcal{R}$이고, $\mathcal{R} = 1$이면 둘은 같다.
   - (i) $\mathcal{R} < 1$이면 $0$은 점근 안정이다.
   - (ii) $\mathcal{R} = 1$이면 $0$은 불안정이다. 이것은 음수인 처음 값 때문이고, $0 \le y_0 \le 1$인 처음 값만 보면 (3)의 (i)이 성립한다.
   - (iii) $1 < \mathcal{R}$이면 $0$은 불안정이고 $1 - 1/\mathcal{R}$은 점근 안정이다.
:::

:::english
Let $\beta$, $\gamma$ be positive. The system
$$
\begin{aligned}
S' &= -\beta SI + \gamma I, \\
I' &= \beta SI - \gamma I
\end{aligned}
$$
is called the **SIS model**, and $\mathcal{R} = \beta/\gamma$ is called its **basic reproduction number**. We read $S$ as the fraction of people who are not infected and $I$ as the fraction who are infected and infectious. The assumptions of the model are as follows. There are no births, deaths or migration. The rate of new infections is proportional to the product of $S$ and $I$. Infected people recover at a constant rate $\gamma$ and can be infected again as soon as they recover. For real $y$ let
$$
g(y) = \beta y(1 - y) - \gamma y.
$$
The autonomous equation $y' = g(y)$ in one variable, its maximal solution $u_{y_0} : I_{y_0} \to \mathbb{R}$, equilibrium points and their stability, asymptotic stability and instability are those of (4) of the entry on equilibrium points and asymptotic stability, $\exp$ is that of the entry on the exponential function, and increasing and decreasing are those of the entry on derivatives and monotonicity. Then the following hold.

1. (Reduction to one variable) Let $J$ be an interval. If differentiable real functions $S$, $I$ solve the SIS model on $J$ and $S(t_0) + I(t_0) = 1$ for some $t_0 \in J$, then $S(t) = 1 - I(t)$ for all $t \in J$, and $I$ is a solution of $y' = g(y)$ on $J$. Conversely, if $I$ is a solution of $y' = g(y)$ on $J$, then $1 - I$ and $I$ solve the SIS model.
2. (Formula for the solution) Let $0 \le y_0 \le 1$ and $r = \beta - \gamma$. For real $t$ with $0 \le t$ let $E(t) = (1 - \exp(-rt))/r$ if $r \ne 0$ and $E(t) = t$ if $r = 0$. Then every real $t$ with $0 \le t$ belongs to $I_{y_0}$, and for all these $t$ we have $0 \le u_{y_0}(t) \le 1$ and
   $$
   \begin{aligned}
   &u_{y_0}(t) \\
   &\quad = \frac{y_0}{\exp(-rt) + \beta y_0E(t)}.
   \end{aligned}
   $$
   For $0 \le t$, $u_{y_0}$ is decreasing if $r \le \beta y_0$ and increasing if $\beta y_0 \le r$.
3. (Limits) Let $0 \le y_0 \le 1$. Convergence below is as $t$ tends to $\infty$.
   - (i) If $\mathcal{R} \le 1$, then $u_{y_0}(t)$ converges to $0$, and $u_{y_0}(t) \le y_0$ for all $t$ with $0 \le t$. If $\mathcal{R} < 1$, then $u_{y_0}(t) \le y_0\exp(-(\gamma - \beta)t)$.
   - (ii) If $\mathcal{R} = 1$, then $u_{y_0}(t) = y_0/(1 + \beta y_0t)$, and if $0 < y_0$, then $t\,u_{y_0}(t)$ converges to $1/\beta$.
   - (iii) If $1 < \mathcal{R}$ and $0 < y_0$, then $u_{y_0}(t)$ converges to $1 - 1/\mathcal{R}$. If $y_0 = 0$, then $u_{y_0}$ is the constant function with value $0$.
4. (Stability of the equilibrium points) The equilibrium points of $y' = g(y)$ are $0$ and $1 - 1/\mathcal{R}$, and they coincide if $\mathcal{R} = 1$.
   - (i) If $\mathcal{R} < 1$, then $0$ is asymptotically stable.
   - (ii) If $\mathcal{R} = 1$, then $0$ is unstable. This is because of negative initial values; for initial values with $0 \le y_0 \le 1$ only, (i) of (3) holds.
   - (iii) If $1 < \mathcal{R}$, then $0$ is unstable and $1 - 1/\mathcal{R}$ is asymptotically stable.
:::

## 직관

[[sir-epidemic-model|SIR 모형]]에서는 회복한 사람이 다시 걸리지 않으므로 걸릴 수 있는 사람이 줄기만 했고, 감염은 반드시 끝났습니다. SIS 모형에서는 회복한 사람이 다시 걸릴 수 있는 쪽으로 돌아옵니다. 그래서 감염되는 속도와 회복하는 속도가 맞서는 자리가 생길 수 있습니다. 그 자리에서 $\beta S = \gamma$, 곧 $S = 1/\mathcal{R}$입니다. $S$는 $1$을 넘지 못하므로 감염된 사람이 있는 그런 자리는 $1 < \mathcal{R}$일 때에만 있습니다.

식으로 보면 새로운 것이 없습니다. $y' = \beta y(1 - y) - \gamma y$는 성장률이 $\beta$이고 환경 수용력이 $1$인 로지스틱 방정식에서 수에 비례하는 양 $\gamma y$를 거두어 가는 [[harvesting-in-the-logistic-equation|수확이 있는 로지스틱 방정식]]의 (4)와 같은 꼴입니다. 감염된 사람의 비율이 불어나는 수이고, 회복이 수확입니다.

$\mathcal{R} = 1$은 두 속도가 처음에 꼭 비기는 경우입니다. 이때 남는 것은 $y' = -\beta y^2$뿐이고, $y$가 작아질수록 줄어드는 속도가 훨씬 더 작아집니다. 그래서 $0$으로 가기는 하지만 지수함수처럼 빨리 가지 못합니다.

## 증명

:::idea
$S + I$가 상수이므로 방정식은 하나로 준다. 해의 식은 미분해서 확인하고, 초깃값 문제의 해가 하나뿐임을 쓴다. 극한과 증감은 식의 분모에서 읽는다.
:::

:::hint
$0 < y_0$일 때 $1/u$가 만족하는 방정식은 1계 선형 방정식이다. 그것을 풀면 (2)의 분모가 나온다.
:::

:::hint
분모를 $D(t)$라 할 때 $D'(t) = (\beta y_0 - r)\exp(-rt)$이다.
:::

:::proof
**(1)** SIS 모형의 해에서 $(S + I)' = 0$이므로 도함수와 증가·감소의 (1)에 의해 $S + I$는 상수함수이고 그 값은 $1$이다. $S = 1 - I$를 둘째 식에 넣으면 $I' = \beta(1 - I)I - \gamma I = g(I)$이다. 거꾸로 $I' = g(I)$이고 $S = 1 - I$이면 둘째 식이 성립하고, $S' = -I'$이므로 첫째 식도 성립한다.

**(2)** $g$는 다항함수이므로 연속미분가능하고 평형점과 점근 안정의 (4)의 (v)에 의해 그 (4)의 가정을 만족한다. $0 \le t$에서
$$
D(t) = \exp(-rt) + \beta y_0E(t)
$$
라 하자. $E(0) = 0$이고 어느 경우에나 $E'(t) = \exp(-rt) > 0$이므로 $0 \le E(t)$이고 $D(t)$는 양수이다. 또
$$
\begin{aligned}
&D'(t) + rD(t) \\
&\ = \beta y_0\bigl(\exp(-rt) + rE(t)\bigr) \\
&\ = \beta y_0
\end{aligned}
$$
이다. $r = 0$일 때도 그렇다. $w(t) = y_0/D(t)$라 하면 $w(0) = y_0$이고
$$
\begin{aligned}
w' &= -\frac{y_0D'}{D^2} = -\frac{y_0(\beta y_0 - rD)}{D^2} \\
&= rw - \beta w^2 = g(w)
\end{aligned}
$$
이다. 곧 $w$는 $0 \le t$인 실수 전체 위에서 초깃값 문제 $y' = g(y)$, $y(0) = y_0$의 해이다. [[maximal-solution|최대 해]]의 (5)에 의해 그 모든 $t$가 $I_{y_0}$에 들고 $u_{y_0}(t) = w(t)$이다.

$D'(t) = (\beta y_0 - r)\exp(-rt)$이므로 $r \le \beta y_0$이면 $D$는 단조증가, $\beta y_0 \le r$이면 단조감소이고, $y_0 \ge 0$이므로 $u_{y_0}$은 각각 단조감소, 단조증가이다. $0 \le u_{y_0}(t)$는 식에서 바로 나온다. $u_{y_0}(t) \le 1$을 보인다. $r \le \beta y_0$이면 $u_{y_0}(t) \le y_0 \le 1$이다. $\beta y_0 < r$이면 $0 < r$이고
$$
\begin{aligned}
D(t) &= \frac{\beta y_0}{r} \\
&\quad + \Bigl(1 - \frac{\beta y_0}{r}\Bigr)\exp(-rt) \\
&> \frac{\beta y_0}{r}
\end{aligned}
$$
이므로, $y_0 = 0$이면 $u_{y_0}(t) = 0$이고 $0 < y_0$이면 $u_{y_0}(t) < r/\beta < 1$이다.

**(3)** (i), (ii) $\mathcal{R} \le 1$이면 $r \le 0 \le \beta y_0$이므로 (2)에 의해 $u_{y_0}(t) \le u_{y_0}(0) = y_0$이다. $\mathcal{R} < 1$이면 $D(t) \ge \exp(-rt)$에서 $u_{y_0}(t) \le y_0\exp(rt)$이고 $r = -(\gamma - \beta) < 0$이므로 지수함수의 (4)에 의해 $0$으로 수렴한다. $\mathcal{R} = 1$이면 $r = 0$이고 $D(t) = 1 + \beta y_0t$이다. $y_0 = 0$이면 $u_{y_0}$은 상수 $0$이고, $0 < y_0$이면 $u_{y_0}(t) = y_0/(1 + \beta y_0t)$는 $0$으로, $0 < t$에서
$$
t\,u_{y_0}(t) = \frac{y_0}{1/t + \beta y_0}
$$
는 $1/\beta$로 수렴한다.

(iii) $1 < \mathcal{R}$이면 $0 < r$이고 지수함수의 (4)에 의해 $\exp(-rt)$는 $0$으로 수렴하므로 $D(t)$는 $\beta y_0/r$로 수렴한다. $0 < y_0$이면 $u_{y_0}(t)$는 $r/\beta = 1 - 1/\mathcal{R}$로 수렴한다. $y_0 = 0$이면 (2)의 식에 의해 $u_{y_0}(t) = 0$이고, $0$은 평형점이므로 평형점과 점근 안정의 (4)의 (iii)에 의해 $u_{y_0}$은 $\mathbb{R}$ 위의 상수함수이다.

**(4)** $g(y) = y(r - \beta y)$이므로 평형점은 $0$과 $r/\beta = 1 - 1/\mathcal{R}$이다. $g'(y) = r - 2\beta y$이므로 $g'(0) = r$이고 $g'(r/\beta) = -r$이다.

(i) $\mathcal{R} < 1$이면 $r < 0$이므로 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (3)에 의해 $0$은 점근 안정이다.

(ii) $\mathcal{R} = 1$이면 $g(y) = -\beta y^2$이고 $y < 0$인 모든 $y$에서 음수이므로 [[autonomous-scalar-equation|자율 방정식의 해의 단조성과 극한]]의 (6)의 (ii)에 의해 $0$은 불안정이다.

(iii) $1 < \mathcal{R}$이면 $0 < r$이므로 [[instability-by-linearization|선형화에 의한 불안정 판정]]의 (4)에 의해 $0$은 불안정이고, 선형화에 의한 점근 안정 판정의 (3)에 의해 $r/\beta$는 점근 안정이다.
:::

## 예시와 반례

:::example[만든 수로 본 세 경우]
$\gamma = 1$, $y_0 = 1/2$라 하고 $\beta$만 바꾸어 봅시다.

- $\beta = 1/2$이면 $\mathcal{R} = 1/2$이고 $u_{y_0}(t) \le \exp(-t/2)/2$입니다.
- $\beta = 1$이면 $\mathcal{R} = 1$이고 $u_{y_0}(t) = 1/(2 + t)$입니다. $t = 98$일 때에도 $0.01$입니다.
- $\beta = 4$이면 $\mathcal{R} = 4$이고 $u_{y_0}(t)$는 $3/4$로 늘어 갑니다.
:::

:::example[처음에 모두 감염되어 있어도]
$y_0 = 1$이면 $u_{y_0}'(0) = g(1) = -\gamma$이므로 비율은 곧바로 줄기 시작합니다. $1 < \mathcal{R}$이면 위에서 $1 - 1/\mathcal{R}$로 내려가고, $\mathcal{R} \le 1$이면 $0$으로 내려갑니다. 처음 비율이 양수이기만 하면 어디에서 시작하든 가는 곳이 같습니다.
:::

:::counterexample[재생산수가 1 일 때 감염이 어떤 수준에서 버틴다는 짐작]
$\mathcal{R} = 1$이면 감염시키는 수와 회복하는 수가 비긴다고 생각하기 쉽습니다. 그러나 한 사람이 평균 한 명에게 옮기는 것은 모두가 걸리지 않았을 때의 이야기입니다. 감염된 사람의 비율이 $y$이면 새로 걸릴 수 있는 사람은 $1 - y$뿐이므로 실제로는 한 명에 못 미치고, 비율은 $0$으로 갑니다.
:::

:::counterexample[다시 걸릴 수 없는 모형과 같은 극한]
$\beta = 2$, $\gamma = 1$이고 처음 감염된 비율이 $0.01$이라 합시다. SIS 모형에서 감염된 비율은 $1/2$로 갑니다. 같은 수로 SIR 모형을 쓰면 감염된 비율은 $0$으로 갑니다. 재생산수가 같아도 회복한 사람이 어디로 가는지에 따라 먼 뒤의 모습이 다릅니다.
:::

## 확인 질문

:::check[$1 < \mathcal{R}$이고 $y_0 = 1 - 1/\mathcal{R}$이면 (2)의 두 경우 가운데 어느 쪽입니까?]
$\beta y_0 = \beta - \gamma = r$이므로 두 경우에 모두 해당합니다. 단조감소이면서 단조증가인 함수는 상수함수이고, 실제로 $y_0$은 평형점입니다.
:::

:::check[$\mathcal{R} = 1$일 때 $0$이 불안정이라는 말과 감염된 비율이 $0$으로 간다는 말은 왜 어긋나지 않습니까?]
불안정은 $0$ 가까이의 모든 실수를 처음 값으로 볼 때의 말입니다. $y_0 < 0$이면 $y' = -\beta y^2$의 해는 $0$에서 멀어집니다. 비율은 음수가 될 수 없으므로 모형에서 뜻이 있는 처음 값만 보면 해는 처음 값을 넘지 않고 $0$으로 갑니다.
:::
