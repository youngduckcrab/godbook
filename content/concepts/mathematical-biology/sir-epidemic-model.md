---
title: SIR 모형
title_en: The SIR Epidemic Model
aliases: [SIR 방정식, 커맥–매켄드릭 모형, 감염 가능자·감염자·회복자 모형, SIR model, Kermack-McKendrick model, susceptible-infected-recovered model]
kind: theorem
field: mathematical-biology
msc: ["92D30", "34C60", "34D05"]
level: undergrad
proof: full
summary: "인구를 아직 걸리지 않은 사람, 감염된 사람, 회복한 사람의 비율로 나눈 SIR 모형을 정의한다. 감염된 사람의 비율은 반드시 0 으로 가고, 처음에 늘어나는지는 재생산수와 처음 비율의 곱이 1 보다 큰지로 정해진다. 감염된 사람이 있던 해에서 끝까지 걸리지 않는 비율은 재생산수의 역수보다 작다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, limit-at-infinity, upper-bound-and-supremum, continuity-of-maps-into-rn, compact-space, partial-derivative, equilibrium-and-stability, invariant-set-of-an-autonomous-system, derivative-along-solutions, derivative-and-monotonicity, exponential-function, natural-logarithm, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, population-equation-in-product-form, heine-borel-in-rn, limits-of-monotone-functions, omega-limit-set, first-order-linear-equation, intermediate-value-theorem, laws-of-logarithm]
sources:
  - ref: britton-pardoux-stochastic-epidemics
    loc: "1부 2.1절 식 (2.1.1) (p.22), 감염자의 증감과 문턱 (pp.22–23), 최종 규모 식의 유도 (p.24), 처음부터 면역인 비율이 있을 때의 문턱 (p.25)"
    checked: original
    note: "출처의 λ 가 이 항목의 β 이고 R0 = λ/γ 가 𝓡 이다. 출처는 처음 값을 i(0) = ε, s(0) = 1 − ε, r(0) = 0 으로 두고, 이 항목은 합이 1 이고 성분이 0 이상인 모든 처음 값에서 말한다. 출처는 s 가 줄고 r 이 느는 것과 i 의 증감이 바뀌는 문턱을 식의 부호로 설명하고, s 의 식을 적분해 최종 규모의 식에 이른다. 이 항목의 (3)은 같은 적분을 쓰되, 극한이 있는 것을 단조와 유계에서, 그 극한에서 감염자가 0 인 것을 극한이 평형점이라는 데서 얻는다. 예시 '처음부터 회복한 사람이 많은 경우' 는 출처가 면역인 비율 v 가 R0(1 − v) ≤ 1 을 만족하면 유행이 일어나지 않는다고 한 것(p.25)과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\beta$, $\gamma$는 양수이고 $x \in \mathbb{R}^3$에 대하여
$$
\begin{aligned}
f(x) = (&-\beta x_1x_2, \\
&\beta x_1x_2 - \gamma x_2, \\
&\gamma x_2)
\end{aligned}
$$
라 하자. $x' = f(x)$를 **SIR 모형**(SIR model)이라 하고
$$
\mathcal{R} = \frac{\beta}{\gamma}
$$
를 그 **기초 재생산수**(basic reproduction number)라 한다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고(아래 증명), 최대 해 $\varphi_x : I_x \to \mathbb{R}^3$과 평형점, 수렴의 뜻은 그 항목의 것이다. $\varphi_x = (S, I, R)$로 쓰고
$$
\begin{aligned}
M = \{&x \in \mathbb{R}^3 : 0 \le x_1,\ 0 \le x_2, \\
&0 \le x_3,\ x_1 + x_2 + x_3 = 1\}
\end{aligned}
$$
이라 하자. $S$, $I$, $R$는 차례로 아직 걸리지 않은 사람, 지금 감염되어 남에게 옮기는 사람, 회복한 사람의 비율로 읽는다. 모형의 가정은 다음과 같다. 태어남과 죽음과 드나듦이 없다. 새로 감염되는 비율은 $S$와 $I$의 곱에 비례한다. 감염된 사람은 일정한 비율 $\gamma$로 회복하고, 회복한 사람은 다시 걸리지도 옮기지도 않는다. 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], 제일적분은 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], 단조와 순증가·순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]], $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이다. 다음이 성립한다.

1. (비율로 남는다) $M$은 앞쪽 불변이다. $x \in M$이면 $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, 그 $t$ 전체에서 $S$는 단조감소, $R$는 단조증가이다. $0 < x_1$이면 그 모든 $t$에서 $0 < S(t)$이고, $0 < x_2$이면 그 모든 $t$에서 $0 < I(t)$이다. $x_1$과 $x_2$가 모두 양수이면 $S$는 순감소하고 $R$는 순증가한다. $M$의 원소 $x$가 평형점인 것은 정확히 $x_2 = 0$일 때이다.
2. (제일적분) $0 < x_1$인 $x \in \mathbb{R}^3$ 전체의 집합에서 정의되고 $x$에서의 값이
   $$
   H(x) = x_1 + x_2 - \frac{1}{\mathcal{R}}\ln x_1
   $$
   인 함수 $H$는 제일적분이다.
3. (감염은 끝난다) $x \in M$이라 하자. $0$ 이상인 실수 $S_\infty$가 있어 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $(S_\infty, 0, 1 - S_\infty)$로 수렴한다. $0 \le t$인 모든 $t$에서
   $$
   S(t) = x_1\exp\bigl(-\mathcal{R}(R(t) - x_3)\bigr)
   $$
   이고
   $$
   \begin{aligned}
   &S_\infty \\
   &\ = x_1\exp\bigl(-\mathcal{R}(1 - S_\infty - x_3)\bigr)
   \end{aligned}
   $$
   이다. 또
   - (i) $0 < x_1$이면 $0 < x_1\exp(-\mathcal{R}(1 - x_3)) \le S_\infty$이다.
   - (ii) $0 < x_2$이면 $S_\infty < 1/\mathcal{R}$이다.
   - (iii) $x_1$과 $x_2$가 모두 양수이면 $S_\infty < x_1$이다.
   - (iv) $x_1 = 0$이면 $S(t) = 0$이고 $I(t) = x_2\exp(-\gamma t)$이다.
4. (문턱) $x \in M$이고 $0 < x_2$라 하자. 아래의 증가와 감소는 $0 \le t$에서의 것이다.
   - (i) $\mathcal{R}x_1 \le 1$이면 $I$는 순감소한다.
   - (ii) $1 < \mathcal{R}x_1$이면 $S(t_m) = 1/\mathcal{R}$인 양수 $t_m$이 정확히 하나 있다. $I$는 $0 \le t \le t_m$에서 순증가하고 $t_m \le t$에서 순감소하며, 그 최댓값은
     $$
     \begin{aligned}
     I(t_m) &= x_1 + x_2 \\
     &\quad - \frac{1 + \ln(\mathcal{R}x_1)}{\mathcal{R}}
     \end{aligned}
     $$
     이다.
:::

:::english
Let $\beta$, $\gamma$ be positive, and for $x \in \mathbb{R}^3$ let
$$
\begin{aligned}
f(x) = (&-\beta x_1x_2, \\
&\beta x_1x_2 - \gamma x_2, \\
&\gamma x_2).
\end{aligned}
$$
The system $x' = f(x)$ is called the **SIR model**, and
$$
\mathcal{R} = \frac{\beta}{\gamma}
$$
is called its **basic reproduction number**. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^3$, equilibrium points and the meaning of convergence are those of that entry. We write $\varphi_x = (S, I, R)$ and put
$$
\begin{aligned}
M = \{&x \in \mathbb{R}^3 : 0 \le x_1,\ 0 \le x_2, \\
&0 \le x_3,\ x_1 + x_2 + x_3 = 1\}.
\end{aligned}
$$
We read $S$, $I$, $R$ as the fractions of people who have not yet been infected, who are now infected and infectious, and who have recovered. The assumptions of the model are as follows. There are no births, deaths or migration. The rate of new infections is proportional to the product of $S$ and $I$. Infected people recover at a constant rate $\gamma$, and recovered people are neither infected again nor infectious. Forward invariance is that of the entry on invariant sets of an autonomous system, first integrals are those of the entry on derivatives along solutions, monotonicity and strict monotonicity are those of the entry on derivatives and monotonicity, and $\exp$ and $\ln$ are those of the entries on the exponential function and the natural logarithm. Then the following hold.

1. (Fractions stay fractions) $M$ is forward invariant. If $x \in M$, then every real $t$ with $0 \le t$ belongs to $I_x$, and on the set of these $t$ the function $S$ is decreasing and $R$ is increasing. If $0 < x_1$, then $0 < S(t)$ for all these $t$, and if $0 < x_2$, then $0 < I(t)$ for all these $t$. If $x_1$ and $x_2$ are both positive, $S$ is strictly decreasing and $R$ is strictly increasing. An element $x$ of $M$ is an equilibrium point exactly when $x_2 = 0$.
2. (First integral) The function $H$ defined on the set of all $x \in \mathbb{R}^3$ with $0 < x_1$, whose value at $x$ is
   $$
   H(x) = x_1 + x_2 - \frac{1}{\mathcal{R}}\ln x_1,
   $$
   is a first integral.
3. (The infection ends) Let $x \in M$. There is a real $S_\infty \ge 0$ such that $\varphi_x(t)$ converges to $(S_\infty, 0, 1 - S_\infty)$ as $t$ tends to $\infty$. For all $t$ with $0 \le t$,
   $$
   S(t) = x_1\exp\bigl(-\mathcal{R}(R(t) - x_3)\bigr),
   $$
   and
   $$
   \begin{aligned}
   &S_\infty \\
   &\ = x_1\exp\bigl(-\mathcal{R}(1 - S_\infty - x_3)\bigr).
   \end{aligned}
   $$
   Moreover:
   - (i) If $0 < x_1$, then $0 < x_1\exp(-\mathcal{R}(1 - x_3)) \le S_\infty$.
   - (ii) If $0 < x_2$, then $S_\infty < 1/\mathcal{R}$.
   - (iii) If $x_1$ and $x_2$ are both positive, then $S_\infty < x_1$.
   - (iv) If $x_1 = 0$, then $S(t) = 0$ and $I(t) = x_2\exp(-\gamma t)$.
4. (Threshold) Let $x \in M$ and $0 < x_2$. Increase and decrease below are on the set of $t$ with $0 \le t$.
   - (i) If $\mathcal{R}x_1 \le 1$, then $I$ is strictly decreasing.
   - (ii) If $1 < \mathcal{R}x_1$, there is exactly one positive $t_m$ with $S(t_m) = 1/\mathcal{R}$. $I$ is strictly increasing for $0 \le t \le t_m$ and strictly decreasing for $t_m \le t$, and its maximum is
     $$
     \begin{aligned}
     I(t_m) &= x_1 + x_2 \\
     &\quad - \frac{1 + \ln(\mathcal{R}x_1)}{\mathcal{R}}.
     \end{aligned}
     $$
:::

## 직관

감염된 사람의 비율의 변화율은 $(\beta S - \gamma)I$입니다. 감염된 사람이 있을 때 $I$는 괄호 안이 양수이면 늘고 음수이면 줍니다. 곧 지금 $I$가 얼마인지가 아니라 아직 걸리지 않은 사람이 얼마나 남았는지가 증감을 정합니다. 경계는 $S = \gamma/\beta = 1/\mathcal{R}$입니다.

$\mathcal{R}$은 두 비율의 몫입니다. $\gamma$의 비율로 회복하면 감염된 상태로 있는 시간은 평균 $1/\gamma$이고, 모두가 아직 걸리지 않았을 때 한 사람은 단위 시간에 $\beta$명 꼴로 옮깁니다. 둘을 곱하면 한 사람이 옮기는 수 $\beta/\gamma$가 됩니다. 실제로는 $S$가 $1$보다 작으므로 그때의 값은 $\mathcal{R}S$입니다.

[[net-reproduction-number|순재생산수와 성장률]]의 $R_0$도 한 개체가 다음 세대에 남기는 수를 세지만, 거기서는 시간이 한 걸음씩 가고 태어남과 살아남음을 행렬로 적습니다. 이 단원에서는 시간이 이어져 흐르므로 글자를 $\mathcal{R}$로 달리 쓰고, 회복한 사람의 비율 $R$와도 구별합니다.

감염된 사람이 있는 한 $S$는 줄기만 하므로 언젠가는 $I$가 늘 수 없는 쪽에 머뭅니다. 그래서 감염은 끝납니다. 그런데 $S$가 $0$까지 내려가지는 않습니다. $S$가 줄어드는 속도에 $I$가 곱해져 있어, $I$가 먼저 사라지면 $S$는 남은 자리에서 멈춥니다.

## 증명

:::idea
$S$와 $R$는 단조이고 유계이므로 극한이 있다. 그러면 해 전체가 수렴하고, 수렴하는 해의 극한은 평형점이므로 $I$의 극한은 $0$이다. $S$를 $R$로 적는 식은 두 도함수를 견주어 얻고, 문턱은 $I' = \gamma(\mathcal{R}S - 1)I$의 부호를 읽는다.
:::

:::hint
$S + I + R$의 도함수는 얼마인가?
:::

:::hint
$S(t)\exp(\mathcal{R}R(t))$를 미분해 보라.
:::

:::hint
$S_\infty$가 $1/\mathcal{R}$ 이상이라면 $I$는 늘 증가하는가, 감소하는가? 그것이 $I$의 극한과 어울리는가?
:::

:::proof
**(공통)** $f$의 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. 첫째 식과 둘째 식은 성장률이 $-\beta x_2$와 $\beta x_1 - \gamma$인 곱 꼴이므로 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (1)을 이 두 식에 쓸 수 있다.

**(1)** $x \in M$이라 하자. 성장률이 곱해진 방정식의 (1)에 의해 모든 $t \in I_x$에서 $0 \le S(t)$, $0 \le I(t)$이고, $0 < x_1$이면 $0 < S(t)$, $0 < x_2$이면 $0 < I(t)$이다. $f$의 세 성분의 합은 $0$이므로 $S + I + R$는 상수함수이고 그 값은 $1$이다. $R' = \gamma I \ge 0$이므로 $R$는 $I_x$에서 단조증가이고, $0 \le t$인 $t \in I_x$에서 $0 \le x_3 \le R(t)$이다. 따라서 $M$은 앞쪽 불변이다. $M$은 유계인 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, 자율 연립 방정식의 불변집합의 (4)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.

$S' = -\beta SI \le 0$이므로 $S$는 $0 \le t$에서 단조감소이다. $x_1$과 $x_2$가 모두 양수이면 $S' < 0 < R'$이므로 도함수와 증가·감소의 (4)에 의해 $S$는 순감소, $R$는 순증가한다. $x_2 = 0$이면 $f(x) = 0$이고, $f(x) = 0$이면 셋째 성분에서 $x_2 = 0$이다.

**(2)** $O = \{x \in \mathbb{R}^3 : 0 < x_1\}$은 열린집합이고, k번 연속미분가능한 사상의 규칙의 (1), (2), (6)과 자연로그의 (2)에 의해 $H$는 연속미분가능하다. $1/\mathcal{R} = \gamma/\beta$이므로
$$
\begin{aligned}
H_f(x) &= \Bigl(1 - \frac{\gamma}{\beta x_1}\Bigr)(-\beta x_1x_2) \\
&\quad + \beta x_1x_2 - \gamma x_2 \\
&= \gamma x_2 - \gamma x_2 = 0
\end{aligned}
$$
이다.

**(3)** $x \in M$이라 하자. (1)에 의해 $0 \le t$에서 $S$는 단조감소하고 $0$ 이상이며 $R$는 단조증가하고 $1$ 이하이다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $S(t)$와 $R(t)$는 $\infty$에서 어떤 실수 $S_\infty$와 $R_\infty$로 수렴하고 $0 \le S_\infty$이다. $I = 1 - S - R$도 수렴하므로 $\varphi_x(t)$는 어떤 점 $p \in \mathbb{R}^3$으로 수렴한다. [[omega-limit-set|ω-극한집합]]의 (5)에 의해 $p$는 평형점이고, $f(p) = 0$의 셋째 성분에서 $p_2 = 0$이다. 따라서 $p = (S_\infty, 0, 1 - S_\infty)$이다.

$0 \le t$에서 $S(t)\exp(\mathcal{R}R(t))$의 도함수는
$$
\begin{aligned}
&(S' + \mathcal{R}R'S)\exp(\mathcal{R}R) \\
&\ = (-\beta SI + \beta IS)\exp(\mathcal{R}R) = 0
\end{aligned}
$$
이므로 이 함수는 상수 $x_1\exp(\mathcal{R}x_3)$이다. 이것이 $S(t)$의 식이고, $t$를 $\infty$로 보내면 $S_\infty$의 식을 얻는다.

(i) $0 \le S_\infty$이므로 $1 - S_\infty - x_3 \le 1 - x_3$이고, $S_\infty$의 식과 지수함수의 (2)에서 나온다.

(ii) $0 < x_2$이고 $1/\mathcal{R} \le S_\infty$라 하자. $S$는 단조감소하므로 $0 \le t$인 모든 $t$에서 $1/\mathcal{R} \le S(t)$이고
$$
I'(t) = \gamma\bigl(\mathcal{R}S(t) - 1\bigr)I(t) \ge 0
$$
이다. 따라서 $I(t) \ge x_2 > 0$이 되어 $I(t)$가 $0$으로 수렴한다는 것에 모순이다.

(iii) $x_1$과 $x_2$가 양수이면 (1)에 의해 $S$는 순감소하므로 $S_\infty \le S(1) < S(0) = x_1$이다.

(iv) $x_1 = 0$이면 성장률이 곱해진 방정식의 (1)에 의해 $S(t) = 0$이고, $I' = -\gamma I$이므로 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (5)에 의해 $I(t) = x_2\exp(-\gamma t)$이다.

**(4)** $0 < x_2$이므로 $0 \le t$에서 $0 < I(t)$이고, $I' = \gamma(\mathcal{R}S - 1)I$의 부호는 $\mathcal{R}S(t) - 1$의 부호와 같다.

(i) $\mathcal{R}x_1 \le 1$이라 하자. $0 < t$이면 $\mathcal{R}S(t) < 1$이다. $0 < x_1$일 때는 $S$가 순감소하기 때문이고, $x_1 = 0$일 때는 $S(t) = 0$이기 때문이다. 따라서 $I$는 $0 < t$에서 순감소하고, $I$가 연속이므로 $0 \le t$에서 단조감소한다. $0 < t$이면 $I(0) \ge I(t/2) > I(t)$이므로 $I$는 $0 \le t$에서 순감소한다.

(ii) $1 < \mathcal{R}x_1$이라 하자. $x_1$과 $x_2$가 양수이므로 $S$는 순감소하고, (3)의 (ii)에 의해 $S_\infty < 1/\mathcal{R} < S(0)$이다. 따라서 $S(T) < 1/\mathcal{R}$인 양수 $T$가 있고, [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $S(t_m) = 1/\mathcal{R}$인 $t_m$이 $0$과 $T$ 사이에 있다. $S$가 순감소하므로 그런 $t_m$은 하나뿐이고, $0 \le t < t_m$에서 $0 < I'(t)$, $t_m < t$에서 $I'(t) < 0$이다. (i)의 끝과 같이 $I$의 연속에서 끝점을 포함한 순증가와 순감소를 얻고, $I$는 $t_m$에서 최댓값을 갖는다. (2)와 해를 따른 도함수와 제일적분의 (2)에 의해 $H(\varphi_x(t_m)) = H(x)$이므로
$$
\begin{aligned}
&\frac{1}{\mathcal{R}} + I(t_m) + \frac{\ln\mathcal{R}}{\mathcal{R}} \\
&\quad = x_1 + x_2 - \frac{\ln x_1}{\mathcal{R}}
\end{aligned}
$$
이다. 여기서 $\ln(1/\mathcal{R}) = -\ln\mathcal{R}$을 썼다. [[laws-of-logarithm|로그의 성질]]의 (1), (2)에 의해 $\ln\mathcal{R} + \ln x_1 = \ln(\mathcal{R}x_1)$이므로 적어 둔 식이 나온다.
:::

## 예시와 반례

:::example[만든 수로 따라가는 한 번의 유행]
$\beta = 2$, $\gamma = 1$이고 처음에 $x = (0.99, 0.01, 0)$이라 합시다. 모두 설명을 위해 만든 수입니다. $\mathcal{R} = 2$이고 $\mathcal{R}x_1 = 1.98$은 $1$보다 크므로 $I$는 늘다가 줍니다. 가장 클 때는 $S = 1/2$일 때이고, 그 값은 $1 - (1 + \ln 1.98)/2$, 소수로 약 $0.158$입니다. 그 뒤 $I$는 $0$으로 가고 $S$는 약 $0.200$에서 멈춥니다. 이 수는 $\mathcal{R}$의 역수 $0.5$보다 작습니다.
:::

:::example[처음부터 회복한 사람이 많은 경우]
같은 $\beta$, $\gamma$에서 $x = (0.4, 0.01, 0.59)$라 합시다. $\mathcal{R} = 2$는 그대로지만 $\mathcal{R}x_1 = 0.8$은 $1$ 이하이므로 (4)의 (i)에 의해 $I$는 처음부터 줄기만 합니다. 증감을 정하는 것은 $\mathcal{R}$이 아니라 $\mathcal{R}x_1$입니다.
:::

:::counterexample[걸릴 사람이 남지 않아서 끝난다는 짐작]
$0 < x_1$이면 (3)의 (i)에 의해 $S_\infty$는 양수입니다. 감염이 끝났을 때에도 한 번도 걸리지 않은 사람의 비율이 남습니다. 앞의 첫 예에서는 그 비율이 약 $0.200$입니다. 이 모형에서 감염이 끝나는 까닭은 $S$가 $1/\mathcal{R}$보다 작아져 새로 감염되는 속도가 회복하는 속도를 따라가지 못하기 때문입니다.
:::

:::counterexample[감염된 사람이 없는 평형점으로 되돌아온다는 짐작]
$M$의 평형점은 $x_2 = 0$인 점 전체이므로 하나로 떨어져 있지 않고 선분을 이룹니다. $1/\mathcal{R} < a < 1$인 $a$가 있다고 하고(곧 $1 < \mathcal{R}$) 평형점 $(a, 0, 1 - a)$를 봅시다. 여기서 $x_2$를 아주 조금 늘리고 $x_1$을 그만큼 줄인 점에서 출발한 해는, (3)의 (ii)에 의해 $S_\infty < 1/\mathcal{R}$인 다른 평형점으로 갑니다. 처음에 민 양이 아무리 작아도 그렇습니다.
:::

## 확인 질문

:::check[$\mathcal{R} = 1$이고 $0 < x_2$일 때 $I$가 잠깐이라도 늘 수 있습니까?]
늘 수 없습니다. $x_1 \le 1$이므로 $\mathcal{R}x_1 \le 1$이고, (4)의 (i)에 의해 $I$는 처음부터 순감소합니다. $\mathcal{R} < 1$일 때도 같습니다.
:::

:::check[$x_2 = 0$인 $x \in M$에서는 (3)과 (4)가 무엇을 말합니까?]
$x$가 평형점이므로 $\varphi_x$는 상수이고 $S_\infty = x_1$입니다. 이때 $x_1$이 $1/\mathcal{R}$보다 커도 됩니다. 그래서 (3)의 (ii)에는 $0 < x_2$라는 가정이 있고, (4)도 같은 가정에서 시작합니다.
:::
