---
title: 감염병의 진행파
title_en: Travelling Waves of an Epidemic
aliases: [감염병 진행파, 공간이 있는 SIR 모형의 진행파, 유행의 퍼짐, epidemic wave, spatial SIR wave, travelling epidemic]
kind: theorem
field: mathematical-biology
msc: ["92D30", "35C07", "34C37"]
level: grad
summary: 감염된 쪽만 움직이는 SIR 모형에서, 유행이 지나가는 진행파가 있을 조건은 감염이 늘어날 수 있다는 것과 빠르기가 어떤 값 이상이라는 것 둘뿐임을 증명한다. 지나간 뒤 남는 사람의 비율은 빠르기와 관계없이 최종 규모 방정식이 정한다.
requires: [sir-epidemic-model, final-size-equation, slope-equation-of-a-travelling-wave, autonomous-scalar-equation, maximal-solution-leaves-compact-sets, uniqueness-on-an-interval, limits-of-monotone-functions, mean-value-theorem, derivative-and-monotonicity, natural-logarithm]
proof: full
sources:
  - ref: britton-pardoux-stochastic-epidemics
    loc: "1부 2.1절 식 (2.1.1) (p.22), 식 (2.1.2) (p.24), 식 (2.1.3)과 그 뒤의 문단, Exercise 2.1.1 (p.25)"
    checked: original
    note: "출처에서 가져온 것은 공간을 두지 않은 SIR 방정식 (2.1.1)과 최종 규모의 식 (2.1.2)이다. 출처의 λ 가 이 항목의 β 이다. Exercise 2.1.1 은 (2.1.2)의 양수인 해가 하나뿐임을 보이는 문제이다. p.25 는 백신으로 처음에 면역인 사람이 어떤 비율을 넘으면 유행이 없다고 적으며, 예시 '단위를 붙인 빠르기'에서 백신으로 s₀ 을 낮추는 것과 같은 발상이다. 감염된 쪽에 확산을 더한 방정식에 대한 (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\beta$, $\gamma$, $s_0$은 양수이다. [[sir-epidemic-model|SIR 모형]]에서 감염된 쪽만 직선 위를 확산하는 방정식
$$
\begin{aligned}
\partial_tS &= -\beta SI, \\
\partial_tI &= \partial_1\partial_1I + \beta SI - \gamma I
\end{aligned}
$$
를 생각한다. $S$는 감염될 수 있는 쪽, $I$는 감염된 쪽의 밀도이다.

**감염병의 진행파.** $c > 0$이고 $S$는 연속미분가능, $I$는 두 번 연속미분가능한 $\mathbb{R}$ 위의 함수로서 모든 $z$에서
$$
\begin{aligned}
&cS' = \beta SI, \\
&I'' + cI' + \beta SI - \gamma I = 0
\end{aligned}
$$
이고 $I > 0$이며, $z \to \infty$일 때 $S \to s_0$, $I \to 0$이고 $z \to -\infty$일 때 $I \to 0$이면, $(S, I)$를 빠르기 $c$의 **감염병의 진행파**라 한다. 두 식은 $(S(x - ct), I(x - ct))$가 위의 방정식을 만족한다는 것과 같다.

$0 \le w < s_0$에서
$$
\chi(w) = w + \frac\gamma\beta\ln\Bigl(1 - \frac{w}{s_0}\Bigr)
$$
라 하자([[natural-logarithm|자연로그]]). $\chi$는 $\beta s_0 > \gamma$이면 $(0, s_0)$에서 정확히 한 번 $0$이 되고, 그 점을 $w_-$라 쓴다. $\beta s_0 \le \gamma$이면 $(0, s_0)$에서 $\chi < 0$이다.

1. (**첫 적분**) $(S, I)$가 빠르기 $c$의 감염병의 진행파이면 $S$는 양수이고 순증가한다. $w = s_0 - S$라 하면 $0 < w < s_0$이고
   $$
   \begin{aligned}
   w' &= -\frac\beta c(s_0 - w)I, \\
   I' &= c\bigl(\chi(w) - I\bigr)
   \end{aligned}
   $$
   이다.
2. (**기울기 방정식의 꼴**) $\beta s_0 > \gamma$라 하자. (1)에서 $I$는 $w$의 함수 $P$가 되고, $P$는 $(0, w_-)$에서 양수이며 $P(0+) = P(w_--) = 0$이고
   $$
   \begin{aligned}
   \frac{dP}{dw} &= A(w)\Bigl(1 - \frac{\chi(w)}{P}\Bigr), \\
   A(w) &= \frac{c^2}{\beta(s_0 - w)}
   \end{aligned}
   $$
   이다. 거꾸로 이런 $P$마다 감염병의 진행파가, 옮기는 것을 빼면 하나씩 있다.
3. (**있을 조건**) 빠르기 $c$의 감염병의 진행파가 있는 것은 정확히
   $$
   \beta s_0 > \gamma, \quad c \ge 2\sqrt{\beta s_0 - \gamma}
   $$
   일 때이다. 이때 옮기는 것을 빼면 하나뿐이다.
4. (**지나간 뒤에 남는 사람**) 감염병의 진행파에서 $z \to -\infty$일 때 $S \to S_- = s_0 - w_-$이다. $0 < S_- < s_0$이고
   $$
   \ln\frac{s_0}{S_-} = \frac\beta\gamma(s_0 - S_-)
   $$
   이다. $\mathcal{R} = \beta s_0/\gamma$라 하면 걸린 비율 $w_-/s_0$은 [[final-size-equation|최종 규모 방정식]]의 $0$이 아닌 해 $z(\mathcal{R})$이다. 이것은 $c$에 따르지 않는다.
5. (**한꺼번에 감염된 사람의 어림**) 감염병의 진행파에서 모든 $z$에 대하여
   $$
   \begin{aligned}
   &I(z) \\
   &\ \le s_0 - \frac\gamma\beta - \frac\gamma\beta\ln\frac{\beta s_0}{\gamma}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\beta$, $\gamma$, $s_0$ be positive. Consider the SIR model in which only the infected diffuse on the line: $\partial_tS = -\beta SI$, $\partial_tI = \partial_1\partial_1I + \beta SI - \gamma I$, where $S$ and $I$ are the densities of susceptibles and infected.

**Epidemic wave.** Let $c > 0$, $S$ continuously differentiable and $I$ twice continuously differentiable on $\mathbb{R}$ with $cS' = \beta SI$, $I'' + cI' + \beta SI - \gamma I = 0$ and $I > 0$ everywhere, $S \to s_0$ and $I \to 0$ as $z \to \infty$, and $I \to 0$ as $z \to -\infty$. Then $(S, I)$ is called an **epidemic wave** with speed $c$. The two equations say that $(S(x - ct), I(x - ct))$ satisfies the system above.

For $0 \le w < s_0$ put $\chi(w) = w + (\gamma/\beta)\ln(1 - w/s_0)$. If $\beta s_0 > \gamma$, $\chi$ vanishes exactly once in $(0, s_0)$, at a point denoted $w_-$. If $\beta s_0 \le \gamma$, then $\chi < 0$ on $(0, s_0)$.

1. (**First integral**) If $(S, I)$ is an epidemic wave with speed $c$, then $S$ is positive and strictly increasing. With $w = s_0 - S$ one has $0 < w < s_0$, $w' = -(\beta/c)(s_0 - w)I$ and $I' = c(\chi(w) - I)$.
2. (**In the form of a slope equation**) Let $\beta s_0 > \gamma$. In (1), $I$ becomes a function $P$ of $w$; $P$ is positive on $(0, w_-)$, $P(0+) = P(w_--) = 0$, and $dP/dw = A(w)(1 - \chi(w)/P)$ with $A(w) = c^2/(\beta(s_0 - w))$. Conversely each such $P$ gives an epidemic wave, unique up to shifts.
3. (**Condition for existence**) An epidemic wave with speed $c$ exists exactly when $\beta s_0 > \gamma$ and $c \ge 2\sqrt{\beta s_0 - \gamma}$. It is then unique up to shifts.
4. (**Those who remain**) In an epidemic wave $S \to S_- = s_0 - w_-$ as $z \to -\infty$; $0 < S_- < s_0$ and $\ln(s_0/S_-) = (\beta/\gamma)(s_0 - S_-)$. With $\mathcal{R} = \beta s_0/\gamma$, the infected fraction $w_-/s_0$ is the nonzero solution $z(\mathcal{R})$ of the final size equation. It does not depend on $c$.
5. (**Bound for the number infected at one time**) In an epidemic wave $I(z) \le s_0 - \gamma/\beta - (\gamma/\beta)\ln(\beta s_0/\gamma)$ for all $z$.
:::

## 직관

병에 걸린 동물은 헤매고 건강한 동물은 제 영역에 머문다고 합시다. 병이 닿지 않은 땅에서는 $S = s_0$입니다. 병이 들어오면 감염된 쪽이 늘었다가, 감염될 수 있는 쪽이 줄면서 꺼집니다. 이 오르내림이 한 덩어리로 옆 땅으로 옮겨 가는 것이 감염병의 진행파입니다. 방정식 하나의 진행파는 계단 모양인데 여기서 $I$는 봉우리 모양입니다. 계단 모양인 것은 $S$입니다.

앞쪽에서는 $S \approx s_0$이므로 감염된 쪽은 $I'' + cI' + (\beta s_0 - \gamma)I = 0$을 거의 따릅니다. 증가율이 $\beta s_0 - \gamma$인 단안정 반응항의 앞쪽과 같으므로 같은 모양의 조건 $c \ge 2\sqrt{\beta s_0 - \gamma}$가 나옵니다. 이 조건은 필요할 뿐 아니라 충분하기도 합니다.

미지함수가 둘인데도 기울기 방정식의 방법이 통하는 까닭은 첫 적분입니다. 감염될 수 있는 쪽이 얼마나 남았는지를 알면 확산까지 셈한 총량의 장부가 나머지를 정해 줍니다. 그래서 높이 $\varphi$의 자리에 "지금까지 걸린 양" $w$가 들어갑니다.

(4)는 공간이 없는 모형의 결과와 같습니다. 어느 땅이든 지나가고 나면 그곳에서 걸린 비율은, 한데 섞인 집단에서 처음 감염된 비율이 아주 작을 때와 같습니다. 병이 빨리 지나가든 천천히 지나가든 마찬가지입니다.

## 증명

:::idea
첫 적분으로 미지함수를 하나로 줄이면 $A(w)$가 상수 $c$의 자리에, $A\chi$가 반응항의 자리에 들어간 기울기 방정식이 된다. 필요조건은 $0$에서의 이차방정식에서, 충분조건은 $\chi$가 오목하다는 것에서 나온다.
:::

:::hint
$\gamma I = \gamma cS'/(\beta S)$로 쓰면 둘째 식의 왼쪽 전체가 어떤 함수의 도함수입니다.
:::

:::hint
$\kappa^2 - A(0)\kappa + A(0)\chi'(0) = 0$의 근 $\kappa$로 직선 $\kappa w$를 만들어 보세요. $\chi$가 오목하므로 $\chi(w) \le \chi'(0)w$입니다.
:::

:::proof
**$\chi$.** $\chi(0) = 0$, $\chi'(w) = 1 - \dfrac{\gamma}{\beta(s_0 - w)}$이고 $\chi'$은 순감소하며, $w \to s_0-$일 때 $\chi \to -\infty$이다. $\beta s_0 \le \gamma$이면 $\chi'(0) \le 0$이므로 $(0, s_0)$에서 $\chi' < 0$이고 $\chi < 0$이다. $\beta s_0 > \gamma$이면 $\chi$는 $w_m = s_0 - \gamma/\beta$까지 순증가하고 그 뒤로 순감소하여 $-\infty$로 간다. 그러므로 $(0, s_0)$의 영점은 하나이고, $(0, w_-)$에서 $\chi > 0$, $(w_-, s_0)$에서 $\chi < 0$이다. 또 [[mean-value-theorem|평균값 정리]]와 $\chi'$의 단조성에 의해 $\chi(w) \le \chi'(0)w$이다.

**(1).** $S' = \tfrac\beta cIS$는 $S$에 대한 선형 방정식이므로 $S$는 늘 $0$이거나 $0$이 되지 않는다. $S \to s_0 > 0$이므로 $S > 0$이고, $S' > 0$이므로 $S$는 [[derivative-and-monotonicity|순증가]]하며 $S < s_0$이다. 따라서 $0 < w < s_0$이고 $w' = -S'$이 첫째 식이다. $\beta SI = cS'$이고 $\gamma I = \tfrac{\gamma c}{\beta}\cdot\tfrac{S'}{S}$이므로 둘째 식은
$$
\Bigl(I' + cI + cS - \frac{\gamma c}{\beta}\ln S\Bigr)' = 0
$$
이다. 괄호 안은 상수이다. $z \to \infty$이면 $I \to 0$, $S \to s_0$이므로 $I'$은 어떤 실수로 수렴하고, 그 극한이 $0$이 아니면 평균값 정리에 의해 $I$가 유계가 아니다. 따라서 $I' \to 0$이고 상수는 $cs_0 - \tfrac{\gamma c}{\beta}\ln s_0$이다. 정리하면
$$
\begin{aligned}
I' &= c\Bigl(s_0 - S + \frac\gamma\beta\ln\frac{S}{s_0} - I\Bigr) \\
&= c(\chi(w) - I)
\end{aligned}
$$
이다.

**(4)의 앞부분.** $(S, I)$가 감염병의 진행파라 하자. $S$는 단조이고 양수이므로 $z \to -\infty$일 때 [[limits-of-monotone-functions|극한]] $S_- \ge 0$이 있고 $S_- < s_0$이다. $w \to s_0 - S_-$이다. $S_- = 0$이면 $\chi(w) \to -\infty$이므로 $I' \to -\infty$이고, 왼쪽으로 갈수록 $I$가 한없이 커져 $I \to 0$과 어긋난다. 따라서 $S_- > 0$이고 $I' \to c\chi(s_0 - S_-)$이다. $I \to 0$이므로 (1)에서와 같이 이 극한은 $0$이다. $0 < s_0 - S_- < s_0$이고 $\chi(s_0 - S_-) = 0$이므로, 앞에서 본 $\chi$의 부호에 의해 $\beta s_0 > \gamma$이고 $s_0 - S_- = w_-$이다.

**(2).** $(S, I)$가 감염병의 진행파이면 $w$는 순감소하고 방금 본 것에 의해 값 전체가 $(0, w_-)$이며 $w' < 0$이다. $P = I \circ w^{-1}$은 양수이고 연속미분가능하며
$$
\begin{aligned}
\frac{dP}{dw} &= \frac{I'}{w'} = \frac{c(\chi(w) - P)}{-(\beta/c)(s_0 - w)P} \\
&= A(w)\Bigl(1 - \frac{\chi(w)}{P}\Bigr)
\end{aligned}
$$
이다. $w \to 0+$는 $z \to \infty$, $w \to w_--$는 $z \to -\infty$에 해당하므로 $P$는 양 끝에서 $0$으로 간다.

거꾸로 $P$가 주어졌다고 하자. $y' = -\tfrac\beta c(s_0 - y)P(y)$, $y(0) = \tfrac12w_-$의 $(0, w_-)$에서의 최대 해를 $w$라 하고 $I = P(w)$라 하자. $w' < 0$이고, [[autonomous-scalar-equation|한 변수 자율 방정식]]의 (3)의 (iii)과 (4)의 (ii)에 의해 $w$는 최대 구간의 오른쪽 끝에서 $0$으로, 왼쪽 끝에서 $w_-$로 간다(왼쪽은 변수의 부호를 바꾸어 쓴다). $I' = \tfrac{dP}{dw}w' = -c(P - \chi(w)) = c(\chi(w) - I)$이므로 $(w, I)$는 $(-\infty, s_0) \times \mathbb{R}$에서 (1)의 두 식으로 된 연립방정식의 해이다. 이 연립방정식의 오른쪽은 연속미분가능하고 $(0, 0)$과 $(w_-, 0)$은 평형점이다. 최대 구간의 한 끝이 실수이면 그 끝에서 $(w, I)$는 평형점으로 가면서 콤팩트 집합에 머물므로, [[maximal-solution-leaves-compact-sets|콤팩트 집합을 벗어난다는 정리]]에 의해 연립방정식의 해로서 그 끝을 넘어 이어지고 그 끝에서 평형점의 값을 갖는다. [[uniqueness-on-an-interval|유일성]]에 의해 상수여야 하는데 $w(0) = \tfrac12w_-$이므로 모순이다. 따라서 해는 $\mathbb{R}$ 전체에서 정해진다.

$S = s_0 - w$라 하면 $cS' = \beta SI$이다. $I' = c(\chi(w) - I)$의 오른쪽은 연속미분가능하므로 $I$는 두 번 연속미분가능하고, $\chi'(w)w' = -\tfrac\beta cSI + \tfrac\gamma cI$이므로
$$
\begin{aligned}
I'' &= c\chi'(w)w' - cI' \\
&= -\beta SI + \gamma I - cI'
\end{aligned}
$$
이다. 양 끝의 극한은 $P$의 극한에서 나온다. 같은 $P$를 주는 두 진행파는 $w$가 같은 1계 자율 방정식을 만족하고 값 전체가 $(0, w_-)$이므로 서로 옮긴 것이다.

**(3).** 필요조건. 감염병의 진행파가 있으면 (4)의 앞부분에서 $\beta s_0 > \gamma$이다. $g = A\chi$라 하면 (2)의 방정식은 $P' = A - g/P$이고, $[0, w_-]$에서 $A$, $g$는 연속미분가능하며 $g(0) = g(w_-) = 0$, $(0, w_-)$에서 $g > 0$이다. $A_0 = A(0) = \tfrac{c^2}{\beta s_0}$이고 $g_0 = g'(0) = A_0\chi'(0)$이다. $P(0+) = 0$이므로 [[slope-equation-of-a-travelling-wave|기울기 방정식]]의 (5)의 (ii)에 의해 $A_0^2 \ge 4A_0\chi'(0)$이다. 이것은 $\tfrac{c^2}{\beta s_0} \ge 4\bigl(1 - \tfrac{\gamma}{\beta s_0}\bigr)$, 곧 $c^2 \ge 4(\beta s_0 - \gamma)$이다.

충분조건과 유일성. $\beta s_0 > \gamma$이고 $c \ge 2\sqrt{\beta s_0 - \gamma}$라 하자. 기울기 방정식의 (5)의 (i)에 의해 $(0, w_-)$에서 $P' = A - g/P$이고 $P(w_--) = 0$인 양의 함수 $P$가 정확히 하나 있다. 유일성은 여기서 나온다. $P(0+) = 0$을 보이면 된다. 가정에 의해 $\kappa^2 - A_0\kappa + A_0\chi'(0) = 0$은 실근을 갖고, 합과 곱이 양수이므로 근은 양수이다. $\kappa$를 그 하나라 하면 $1 - \tfrac{\chi'(0)}{\kappa} = \tfrac{\kappa}{A_0} > 0$이다. $A \ge A_0$이고 $\chi(w) \le \chi'(0)w$이므로 $(0, w_-)$에서
$$
\begin{aligned}
A(w)\Bigl(1 - \frac{\chi(w)}{\kappa w}\Bigr) &\ge A_0\Bigl(1 - \frac{\chi'(0)}{\kappa}\Bigr) \\
&= \kappa
\end{aligned}
$$
이다. 곧 직선 $\kappa w$는 $(\kappa w)' \le A - \tfrac{g}{\kappa w}$를 만족하고, 기울기 방정식의 (4)의 (iv)에 의해 $P \le \kappa w$이다. 따라서 $P(0+) = 0$이다.

**(4)의 나머지.** $\chi(w_-) = 0$은 $w_- = -\tfrac\gamma\beta\ln\tfrac{S_-}{s_0}$이고, 이것이 적은 등식이다. $\zeta = w_-/s_0$으로 쓰면 $1 - \zeta = \exp(-\mathcal{R}\zeta)$이고 $0 < \zeta < 1$, $\mathcal{R} > 1$이므로, 최종 규모 방정식의 (2)의 (ii)에 의해 $\zeta = z(\mathcal{R})$이다.

**(5).** $I$는 연속이고 양수이며 양 끝에서 $0$으로 가므로 최댓값을 갖고, 그 점에서 $I' = 0$이므로 $I = \chi(w)$이다. $\chi$의 최댓값은 $w_m = s_0 - \gamma/\beta$에서의 값 $s_0 - \tfrac\gamma\beta + \tfrac\gamma\beta\ln\tfrac{\gamma}{\beta s_0}$이다.
:::

## 예시와 반례

:::example[수치로 본 한 유행]
$\beta = 2$, $\gamma = 1$, $s_0 = 1$이라 합시다. $\beta s_0 - \gamma = 1$이므로 가장 느린 빠르기는 $2$입니다. $\mathcal{R} = 2$이므로 걸린 비율은 $1 - \zeta = e^{-2\zeta}$의 해 $\zeta \approx 0.797$이고, 지나간 뒤에는 처음의 약 20%가 남습니다.

(5)의 어림은 $1 - \tfrac12 - \tfrac12\ln2 \approx 0.1534$입니다. 어느 순간 어느 곳에서도 감염된 쪽은 $0.1534$를 넘지 않습니다. $P$의 방정식을 수치로 풀면 $I$의 최댓값은 $c = 2$에서 약 $0.1522$, $c = 3$에서 약 $0.1532$입니다. 이 두 수는 계산한 것입니다.
:::

:::example[단위를 붙인 빠르기]
감염된 쪽의 확산계수가 $\kappa$이면 $x$를 $\sqrt\kappa$배로 늘여 가장 느린 빠르기는 $2\sqrt{\kappa(\beta s_0 - \gamma)}$가 됩니다. 예를 들어 $\kappa = 50$ (km²/년), 감염될 수 있는 밀도가 그대로일 때 감염이 늘어나는 비율이 $\beta s_0 - \gamma = 8$ (1/년)이라고 가정하면 $2\sqrt{400} = 40$ (km/년)입니다.

빠르기를 반으로 줄이려면 $\beta s_0 - \gamma$를 $4$분의 $1$인 $2$로 만들어야 합니다. 백신으로 $s_0$을 낮추어 $\beta s_0 \le \gamma$가 되면 진행파가 아예 없습니다. 경계 앞에 이런 띠를 만들어 두는 것이 차단 지대의 생각입니다. 다만 띠가 얼마나 넓어야 하는지는 이 정리가 말해 주지 않습니다.
:::

:::counterexample[문턱 아래의 밀도]
$\beta = 1$, $\gamma = 1$, $s_0 = 1$이면 $\beta s_0 = \gamma$이고, 빠르기를 아무리 크게 잡아도 감염병의 진행파가 없습니다. $\chi < 0$이므로 (1)의 둘째 식에서 $I' < 0$이 늘 성립하고, 뒤쪽에서 $I \to 0$일 수 없기 때문입니다.
:::

## 확인 질문

:::check[빠르기가 2인 진행파와 3인 진행파 가운데 어느 쪽이 지나간 뒤에 감염되지 않은 사람이 더 많이 남는가? β, γ, s₀은 같다고 하자.]
같습니다. (4)의 $S_-$는 $\beta$, $\gamma$, $s_0$만으로 정해집니다. 다른 것은 $I$의 봉우리의 모양과 너비입니다.
:::

:::check[이 항목의 결과로 "처음에 몇 마리를 감염시키면 유행이 정확히 가장 느린 빠르기로 퍼진다"고 말할 수 있는가?]
없습니다. 이 항목은 모양을 바꾸지 않는 해가 어떤 빠르기에서 있는지만 다룹니다. 주어진 처음 상태에서 출발한 해가 어느 진행파에 다가가는지는 다른 물음입니다.
:::
