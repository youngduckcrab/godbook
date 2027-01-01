---
title: 출생과 사망이 있는 SIR 모형
title_en: The SIR Model with Births and Deaths
aliases: [인구 변동이 있는 SIR 모형, 풍토병 평형점, 전염병이 없는 평형점, SIR model with demography, endemic equilibrium, disease-free equilibrium]
kind: theorem
field: mathematical-biology
msc: ["92D30", "34D23", "34D05"]
level: undergrad
proof: full
summary: "SIR 모형에 같은 비율의 출생과 사망을 더한다. 재생산수가 1 이하이면 모든 해는 감염된 사람이 없는 평형점으로 가고, 1 보다 크면 처음에 감염된 사람이 있는 모든 해는 감염된 사람이 일정한 비율로 남는 평형점으로 간다. 두 경우 모두 해를 따라 커지지 않는 함수와 라살의 불변 원리로 증명한다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, derivative, limit-at-infinity, continuity-of-maps-into-rn, open-set-in-metric-space, compact-space, partial-derivative, trace, determinant, equilibrium-and-stability, sir-epidemic-model, lotka-volterra-system, competitive-planar-system-converges, invariant-set-of-an-autonomous-system, population-equation-in-product-form, derivative-along-solutions, exponential-function, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, first-order-linear-equation, derivative-and-monotonicity, heine-borel-in-rn, flow-of-an-autonomous-system, lasalle-invariance-principle, limit-set-in-a-compact-set, jacobian-matrix, stability-of-planar-linear-systems, asymptotic-stability-by-linearization]
sources:
  - ref: adda-bichara-sir-stability
    loc: "2절 식 (1)–(3) (p.2), 2.1절 Theorem 2.1 (p.3), 3절 Theorem 3.1 (pp.3–4)"
    checked: original
    note: "출처는 사망률이 구획마다 다른 모형을 다루고, 이 항목은 세 사망률이 모두 출생률 μ 와 같은 경우이다. Theorem 2.1 은 감염자의 비율 I 자체를 함수로 써서 라살의 원리로 끌려옴을 보이고, Remark 2.1 은 그것만으로는 안정이 나오지 않는다고 밝힌다. 이 항목은 거기에 S 의 로그 꼴 항을 더해 한 함수로 안정과 수렴을 함께 얻는다. Theorem 3.1 의 함수도 로그 꼴이고, 사망률이 같으면 이 항목의 (4)의 함수 W 와 같다. 출처 4쪽의 도함수 계산은 마지막 줄의 분모가 −μ₂ + β + βS 로 적혀 있는데, 앞 줄을 이어 계산하면 −μ₂ + μ₃ + βS 이고 사망률이 같으면 (4)의 식이 된다. 출처는 비율의 합이 1 이하인 삼각형에서, 이 항목은 두 좌표가 0 이상인 모든 점에서 말한다. Theorem 3.1 은 감염자가 없는 선분을 빼고 말하며, 반례 '재생산수가 1 보다 크면 Q 의 모든 해가 같은 곳으로 간다는 짐작' 이 그 까닭에 해당한다."
  - ref: britton-pardoux-stochastic-epidemics
    loc: "1부 4.1절 식 (4.1.1)–(4.1.3)과 Exercise 4.1.2 (p.61)"
    checked: original
    note: "출처의 λ 가 이 항목의 β 이고 R0 = λ/(γ + μ) 가 𝓡 이다. 출처는 ε = μ/(γ + μ) 로 두어 평형점을 (1/R0, ε(1 − 1/R0), 1 − 1/R0 − ε(1 − 1/R0)) 로 적는다. ε(1 − 1/R0) = μ(R0 − 1)/λ 이므로 이 항목의 (2)와 같다. R0 > 1 일 때의 (4)에 해당하는 결론도 잘 알려진 사실로 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\beta$, $\gamma$, $\mu$는 양수이고 $x \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
f_1(x) &= \mu - \mu x_1 - \beta x_1x_2, \\
f_2(x) &= \beta x_1x_2 - (\gamma + \mu)x_2
\end{aligned}
$$
이고 $f(x) = (f_1(x), f_2(x))$라 하자. $x' = f(x)$를 **출생과 사망이 있는 SIR 모형**(SIR model with births and deaths)이라 하고
$$
\mathcal{R} = \frac{\beta}{\gamma + \mu}
$$
를 그 **기초 재생산수**라 한다. $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족하고(아래 증명), 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$과 평형점, 점근 안정, 불안정, 수렴의 뜻은 그 항목의 것이다. $\varphi_x = (S, I)$로 쓴다. $S$는 아직 걸리지 않은 사람, $I$는 감염되어 남에게 옮기는 사람의 비율이고, 회복한 사람의 비율은 $R = 1 - S - I$로 둔다. 그러면 $R' = \gamma I - \mu R$이다. 모형의 가정은 [[sir-epidemic-model|SIR 모형]]의 것에서 태어남과 죽음만 바꾼 것이다. 태어나는 비율과 죽는 비율은 같은 수 $\mu$이고, 태어나는 사람은 모두 걸리지 않은 사람이며, 죽는 비율은 세 무리에서 같다.

$D = \{x : 0 < x_1,\ 0 < x_2\}$와 $h_a$는 [[lotka-volterra-system|로트카–볼테라 방정식]], $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$는 [[competitive-planar-system-converges|경쟁하는 두 종의 해의 수렴]], 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], $Q$ 안의 점근 안정은 [[population-equation-in-product-form|성장률이 곱해진 방정식]]의 (5), $V_f$는 [[derivative-along-solutions|해를 따른 도함수]], $\exp$는 [[exponential-function|지수함수]]의 것이다. $E_0 = (1, 0)$이라 하고, $1 < \mathcal{R}$이면
$$
E^* = \Bigl(\frac{1}{\mathcal{R}},\ \frac{\mu(\mathcal{R} - 1)}{\beta}\Bigr)
$$
이라 하자. 아래에서 "$p$로 수렴한다"는 "$t$가 $\infty$로 갈 때 $p$로 수렴한다"를 줄인 것이다. 다음이 성립한다.

1. (불변과 유계) $Q$와 $\{x \in Q : x_1 + x_2 \le 1\}$은 앞쪽 불변이다. $x \in Q$라 하자.
   - (i) $0 \le t$인 모든 실수 $t$가 $I_x$에 들고, 그 모든 $t$에서
     $$
     \begin{aligned}
     &S(t) + I(t) \\
     &\ \le 1 + (x_1 + x_2 - 1) \\
     &\quad \cdot \exp(-\mu t)
     \end{aligned}
     $$
     이다.
   - (ii) $0 < t$이면 $0 < S(t)$이다. $0 < x_2$이면 $0 \le t$인 모든 $t$에서 $0 < I(t)$이다.
   - (iii) $x_2 = 0$이면 $I(t) = 0$이고 $S(t) = 1 + (x_1 - 1)\exp(-\mu t)$이다. 따라서 $\varphi_x(t)$는 $E_0$으로 수렴한다.
2. (평형점) $Q$의 평형점은 $\mathcal{R} \le 1$이면 $E_0$뿐이고, $1 < \mathcal{R}$이면 $E_0$과 $E^*$ 둘이다. 이때 $E^* \in D$이고 두 좌표의 합은 $1$보다 작다.
3. ($\mathcal{R} \le 1$) $0 < x_1$인 $x \in \mathbb{R}^2$에 대하여 $V(x) = h_1(x_1) + x_2$라 하면
   $$
   \begin{aligned}
   V_f(x) &= -\frac{\mu(x_1 - 1)^2}{x_1} \\
   &\quad - (\gamma + \mu)(1 - \mathcal{R})x_2
   \end{aligned}
   $$
   이다. $\mathcal{R} \le 1$이면 모든 $x \in Q$에서 $\varphi_x(t)$는 $E_0$으로 수렴하고, $E_0$은 $Q$ 안에서 점근 안정이다. $\mathcal{R} < 1$이면 $E_0$은 점근 안정이다.
4. ($1 < \mathcal{R}$) $1 < \mathcal{R}$이면 $E_0$은 불안정이고 $E^*$는 점근 안정이다. $E^* = (S^*, I^*)$로 쓰고 $x \in D$에 대하여 $W(x) = h_{S^*}(x_1) + h_{I^*}(x_2)$라 하면
   $$
   W_f(x) = -\frac{\mu\mathcal{R}(x_1 - S^*)^2}{x_1}
   $$
   이다. $0 < x_2$인 모든 $x \in Q$에서 $\varphi_x(t)$는 $E^*$로 수렴한다.
:::

:::english
Let $\beta$, $\gamma$, $\mu$ be positive, and for $x \in \mathbb{R}^2$ let
$$
\begin{aligned}
f_1(x) &= \mu - \mu x_1 - \beta x_1x_2, \\
f_2(x) &= \beta x_1x_2 - (\gamma + \mu)x_2
\end{aligned}
$$
and $f(x) = (f_1(x), f_2(x))$. The system $x' = f(x)$ is called the **SIR model with births and deaths**, and
$$
\mathcal{R} = \frac{\beta}{\gamma + \mu}
$$
is called its **basic reproduction number**. $f$ satisfies the hypothesis of the entry on equilibrium points and asymptotic stability (see the proof below), and the maximal solution $\varphi_x : I_x \to \mathbb{R}^2$, equilibrium points, asymptotic stability, instability and the meaning of convergence are those of that entry. We write $\varphi_x = (S, I)$. $S$ is the fraction of people who have not yet been infected and $I$ the fraction who are infected and infectious, and we let $R = 1 - S - I$ be the fraction who have recovered. Then $R' = \gamma I - \mu R$. The assumptions of the model are those of the SIR model with only births and deaths changed. The birth rate and the death rate are the same number $\mu$, everyone is born not yet infected, and the death rate is the same in the three groups.

$D = \{x : 0 < x_1,\ 0 < x_2\}$ and $h_a$ are those of the entry on the Lotka–Volterra system, $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$ is that of the entry on the convergence of two competing species, forward invariance is that of the entry on invariant sets of an autonomous system, asymptotic stability in $Q$ is that of (5) of the entry on population equations in product form, $V_f$ is the derivative along solutions, and $\exp$ is that of the entry on the exponential function. Put $E_0 = (1, 0)$, and if $1 < \mathcal{R}$ put
$$
E^* = \Bigl(\frac{1}{\mathcal{R}},\ \frac{\mu(\mathcal{R} - 1)}{\beta}\Bigr).
$$
Below, "converges to $p$" is short for "converges to $p$ as $t$ tends to $\infty$". Then the following hold.

1. (Invariance and boundedness) $Q$ and $\{x \in Q : x_1 + x_2 \le 1\}$ are forward invariant. Let $x \in Q$.
   - (i) Every real $t$ with $0 \le t$ belongs to $I_x$, and for all these $t$
     $$
     \begin{aligned}
     &S(t) + I(t) \\
     &\ \le 1 + (x_1 + x_2 - 1) \\
     &\quad \cdot \exp(-\mu t).
     \end{aligned}
     $$
   - (ii) If $0 < t$, then $0 < S(t)$. If $0 < x_2$, then $0 < I(t)$ for all $t$ with $0 \le t$.
   - (iii) If $x_2 = 0$, then $I(t) = 0$ and $S(t) = 1 + (x_1 - 1)\exp(-\mu t)$. Hence $\varphi_x(t)$ converges to $E_0$.
2. (Equilibrium points) The equilibrium points in $Q$ are $E_0$ alone if $\mathcal{R} \le 1$, and the two points $E_0$ and $E^*$ if $1 < \mathcal{R}$. In the latter case $E^* \in D$ and the sum of its two coordinates is less than $1$.
3. ($\mathcal{R} \le 1$) For $x \in \mathbb{R}^2$ with $0 < x_1$ let $V(x) = h_1(x_1) + x_2$. Then
   $$
   \begin{aligned}
   V_f(x) &= -\frac{\mu(x_1 - 1)^2}{x_1} \\
   &\quad - (\gamma + \mu)(1 - \mathcal{R})x_2.
   \end{aligned}
   $$
   If $\mathcal{R} \le 1$, then $\varphi_x(t)$ converges to $E_0$ for every $x \in Q$, and $E_0$ is asymptotically stable in $Q$. If $\mathcal{R} < 1$, then $E_0$ is asymptotically stable.
4. ($1 < \mathcal{R}$) If $1 < \mathcal{R}$, then $E_0$ is unstable and $E^*$ is asymptotically stable. Writing $E^* = (S^*, I^*)$ and $W(x) = h_{S^*}(x_1) + h_{I^*}(x_2)$ for $x \in D$, we have
   $$
   W_f(x) = -\frac{\mu\mathcal{R}(x_1 - S^*)^2}{x_1}.
   $$
   For every $x \in Q$ with $0 < x_2$, $\varphi_x(t)$ converges to $E^*$.
:::

## 직관

태어남이 없는 [[sir-epidemic-model|SIR 모형]]에서는 걸릴 수 있는 사람이 줄기만 해서 감염이 반드시 끝났습니다. 여기서는 걸리지 않은 사람이 $\mu$의 비율로 계속 들어옵니다. 그래서 감염이 계속될 연료가 생길 수 있습니다.

감염된 상태에서 빠져나가는 길은 회복과 죽음 둘이므로 그 상태에 있는 시간은 평균 $1/(\gamma + \mu)$이고, 모두가 걸리지 않았을 때 한 사람이 옮기는 수는 $\beta/(\gamma + \mu)$입니다. 감염된 사람이 일정한 비율로 남아 있으려면 한 사람이 꼭 한 명에게 옮겨야 하므로 $\mathcal{R}S^* = 1$입니다. 그때의 $I^*$는 걸리지 않은 사람이 들어오는 속도와 걸려 나가는 속도가 비기는 데서 정해집니다.

두 평형점 가운데 어디로 가는지를 가르는 데는 높이 함수를 씁니다. $h_a$는 로트카–볼테라 방정식에서 쓰던 함수로, $a$에서 $0$이고 양쪽으로 커집니다. 도착할 점에서 $0$인 높이를 만들고, 해가 그 높이를 오르지 않음을 보입니다. 다만 높이가 그대로인 점들이 남는데, 그런 점들만 밟으며 계속 머물 수 있는 해는 평형점뿐입니다. 이 마지막 말을 해 주는 것이 라살의 불변 원리입니다.

## 증명

:::idea
$S$의 식은 1계 선형 방정식, $I$의 식은 곱 꼴로 읽어 부호를 얻고, 합의 미분부등식으로 유계를 얻는다. (3)과 (4)는 해를 따라 커지지 않는 함수의 준위로 콤팩트한 앞쪽 불변집합을 만들고, 라살의 불변 원리로 ω-극한집합이 평형점 하나임을 보인다.
:::

:::hint
$(S + I - 1)\exp(\mu t)$를 미분하면 부호가 어떻게 되는가?
:::

:::hint
(4)에서 $\mu$와 $\gamma + \mu$를 $S^*$, $I^*$, $\beta$로 적어 보라.
:::

:::hint
$x_1 = S^*$인 점에만 머무는 해에서 $S' = 0$은 $I$에 대하여 무엇을 말하는가?
:::

:::proof
**(공통)** $f$의 성분은 좌표 함수의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 연속미분가능하고, [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. 둘째 식은 성장률이 $g_2(x) = \beta x_1 - (\gamma + \mu)$인 곱 꼴이다. $R = 1 - S - I$이면
$$
\begin{aligned}
R' &= -\mu + \mu S + (\gamma + \mu)I \\
&= \gamma I - \mu R
\end{aligned}
$$
이다.

**(1)** $x \in Q$라 하자. 성장률이 곱해진 방정식의 (1)에 의해 모든 $t \in I_x$에서 $0 \le I(t)$이고, $0 < x_2$이면 $0 < I(t)$, $x_2 = 0$이면 $I(t) = 0$이다. $S$는 $I_x$ 위에서 1계 선형 방정식 $y' = -(\mu + \beta I(t))y + \mu$의 해이므로, $\alpha(t) = -\int_0^t(\mu + \beta I)$라 하면 [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (3)에 의해
$$
\begin{aligned}
S(t) &= \exp(\alpha(t))\Bigl(x_1 \\
&\quad + \int_0^t \mu\exp(-\alpha(s))\,ds\Bigr)
\end{aligned}
$$
이다. 적분하는 함수가 양수이므로 $0 \le t$이면 $0 \le S(t)$이고 $0 < t$이면 $0 < S(t)$이다. 따라서 $Q$는 앞쪽 불변이고 (ii)가 성립한다.

$0 \le t$인 $t \in I_x$에서 $(S + I)' = \mu - \mu(S + I) - \gamma I$이므로 $(S + I - 1)\exp(\mu t)$의 도함수는 $-\gamma I\exp(\mu t) \le 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 이 함수는 단조감소하므로 (i)의 부등식을 얻는다. $x_1 + x_2 \le 1$이면 그 오른쪽은 $1$ 이하이므로 $\{x \in Q : x_1 + x_2 \le 1\}$은 앞쪽 불변이다. 일반으로 $c$를 $1$과 $x_1 + x_2$ 가운데 작지 않은 수라 하면 해는 $0 \le t$에서 $\{y \in Q : y_1 + y_2 \le c\}$에 머문다. 이 집합은 유계인 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (7)의 (i)에 의해 $0 \le t$인 모든 실수 $t$가 $I_x$에 든다.

$x_2 = 0$이면 $I(t) = 0$이므로 $(S + I - 1)\exp(\mu t)$의 도함수가 $0$이고 (iii)의 식이 나온다. 지수함수의 (4)에 의해 $\varphi_x(t)$는 $E_0$으로 수렴한다.

**(2)** $x \in Q$이고 $f(x) = 0$이라 하자. $f_2(x) = 0$이므로 $x_2 = 0$이거나 $x_1 = (\gamma + \mu)/\beta = 1/\mathcal{R}$이다. $x_2 = 0$이면 $f_1(x) = 0$에서 $x_1 = 1$이다. $x_1 = 1/\mathcal{R}$이면 $f_1(x) = 0$에서 $\beta x_2 = \mu(\mathcal{R} - 1)$이고, $0 \le x_2$이므로 $1 \le \mathcal{R}$이다. $\mathcal{R} = 1$이면 이 점은 $E_0$이고, $1 < \mathcal{R}$이면 $E^*$이며 $E^* \in D$이다. 거꾸로 두 점에서 $f$는 $0$이다. $\beta = \mathcal{R}(\gamma + \mu)$이므로
$$
\begin{aligned}
&\frac{1}{\mathcal{R}} + \frac{\mu(\mathcal{R} - 1)}{\beta} \\
&\ = \frac{1}{\mathcal{R}} + \frac{\mu}{\gamma + \mu}\Bigl(1 - \frac{1}{\mathcal{R}}\Bigr) < 1
\end{aligned}
$$
이다.

**(3)** $O = \{x \in \mathbb{R}^2 : 0 < x_1\}$은 열린집합이고, k번 연속미분가능한 사상의 규칙의 (1), (2), (6)에 의해 $V : O \to \mathbb{R}$는 연속미분가능하며 $\partial_1V(x) = 1 - 1/x_1$, $\partial_2V(x) = 1$이다. 따라서
$$
\begin{aligned}
V_f(x) &= \frac{x_1 - 1}{x_1} \\
&\quad \cdot \bigl(\mu(1 - x_1) - \beta x_1x_2\bigr) \\
&\quad + \beta x_1x_2 - (\gamma + \mu)x_2 \\
&= -\frac{\mu(x_1 - 1)^2}{x_1} \\
&\quad + \bigl(\beta - (\gamma + \mu)\bigr)x_2
\end{aligned}
$$
이고, $\beta - (\gamma + \mu) = -(\gamma + \mu)(1 - \mathcal{R})$이다.

$\mathcal{R} \le 1$이라 하고 $A = \{y \in Q : 0 < y_1\}$이라 하자. (1)에 의해 $A$는 앞쪽 불변이고, $A$ 위에서 $V_f \le 0$이다. 먼저 $x \in A$라 하고 $c = V(x)$, $K = \{y \in A : V(y) \le c\}$라 하자. $y \in K$이면 로트카–볼테라 방정식의 (1)의 (i)에 의해 $h_1(y_1)$은 $0$ 이상이고 $y_2$도 그러하므로 $h_1(y_1) \le c$, $y_2 \le c$이다. 그 항목의 (1)의 (ii)에 의해 $y$에 관계없는 양수 $s_-$, $s_+$가 있어 $s_- < y_1 < s_+$이다. 따라서 $K$는 $s_- \le y_1 \le s_+$, $0 \le y_2 \le c$인 닫힌집합에서 연속함수 $V$의 값이 $c$ 이하인 점 전체이고, 유계인 닫힌집합이므로 콤팩트이다. 해를 따른 도함수와 제일적분의 (4)의 (i)에 의해 $K$는 앞쪽 불변이다. [[lasalle-invariance-principle|라살의 불변 원리]]의 (1)을 $t_1 = 0$으로 쓰면, $\omega_f(x)$는 공집합이 아닌 불변집합이고 그 위에서 $V_f = 0$이다. $V_f$의 두 항은 $K$ 위에서 모두 $0$ 이하이므로 $\omega_f(x)$의 모든 점은 첫째 좌표가 $1$이다.

$y \in \omega_f(x)$라 하자. $\omega_f(x)$가 불변이므로 $\varphi_y$의 첫째 성분은 상수 $1$이고, 그 도함수의 $0$에서의 값은 $0 = f_1(y) = \mu - \mu - \beta y_2$이다. 곧 $y_2 = 0$이고 $y = E_0$이다. 따라서 $\omega_f(x) = \{E_0\}$이고 [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (5)에 의해 $\varphi_x(t)$는 $E_0$으로 수렴한다.

$x \in Q$이고 $x_1 = 0$이면 (1)에 의해 $y = \varphi_x(1)$은 $A$에 든다. 자율 연립 방정식의 흐름의 (2)에 의해 $\varphi_x(1 + t) = \varphi_y(t)$이므로 $\varphi_x(t)$도 $E_0$으로 수렴한다.

$Q$ 안의 안정을 보인다. 성장률이 곱해진 방정식의 (6)을 $M = Q$, $q = E_0$, $N = A = Q \cap O$로 쓴다. $Q$는 닫힌집합이고 $O$는 열린집합이므로 그 (v)에 의해 거기서 말하는 $r_0$이 있다. $V(E_0) = 0$이고, $x \in A$가 $E_0$이 아니면 $0 < h_1(x_1)$이거나 $0 < x_2$이므로 $0 < V(x)$이다. $A$ 위에서 $V_f \le 0$이므로 (iv)와 (ii)에 의해 $E_0$은 $Q$ 안에서 안정이다. $Q$의 모든 점에서 출발한 해가 $E_0$으로 수렴하므로 $E_0$은 $Q$ 안에서 점근 안정이다.

$\mathcal{R} < 1$이라 하자. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해
$$
[Df(E_0)] = \begin{pmatrix} -\mu & -\beta \\ 0 & \beta - \gamma - \mu \end{pmatrix}
$$
이고 $\beta - \gamma - \mu = -(\gamma + \mu)(1 - \mathcal{R})$은 음수이므로 대각합은 음수, 행렬식은 양수이다. [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)과 [[asymptotic-stability-by-linearization|선형화에 의한 점근 안정 판정]]의 (1)에 의해 $E_0$은 점근 안정이다.

**(4)** $1 < \mathcal{R}$이라 하자. $E_0$의 둘째 좌표는 $0$이고 $g_2(E_0) = \beta - (\gamma + \mu)$는 양수이므로, 성장률이 곱해진 방정식의 (3)의 (iii)에 의해 $E_0$은 불안정이다.

$\beta S^* = \gamma + \mu$이고 $f_1(E^*) = 0$에서 $\mu = \mu S^* + \beta S^*I^*$, 곧 $\mu + \beta I^* = \mu/S^* = \mu\mathcal{R}$이다. 따라서
$$
[Df(E^*)] = \begin{pmatrix} -\mu\mathcal{R} & -\beta S^* \\ \beta I^* & 0 \end{pmatrix}
$$
의 대각합은 $-\mu\mathcal{R} < 0$, 행렬식은 $\beta^2S^*I^* > 0$이고, (3)의 끝에서 쓴 두 판정에 의해 $E^*$는 점근 안정이다.

$W$는 열린집합 $D$에서 연속미분가능하고 $\partial_1W(x) = 1 - S^*/x_1$, $\partial_2W(x) = 1 - I^*/x_2$이다. $\mu = (\mu + \beta I^*)S^*$이므로
$$
\begin{aligned}
f_1(x) &= -(\mu + \beta I^*)(x_1 - S^*) \\
&\quad - \beta x_1(x_2 - I^*), \\
f_2(x) &= \beta x_2(x_1 - S^*)
\end{aligned}
$$
이다. 첫 식에 $(x_1 - S^*)/x_1$을, 둘째 식에 $(x_2 - I^*)/x_2$를 곱해 더하면 $(x_1 - S^*)(x_2 - I^*)$의 항이 지워지고 $W_f(x) = -\mu\mathcal{R}(x_1 - S^*)^2/x_1$이 남는다.

$x \in D$라 하자. (1)에 의해 $D$는 앞쪽 불변이다. $K = \{y \in D : W(y) \le W(x)\}$라 하자. $y \in K$이면 $h_{S^*}(y_1)$과 $h_{I^*}(y_2)$가 모두 $W(x)$ 이하이므로 로트카–볼테라 방정식의 (1)의 (ii)에 의해 $y_1$과 $y_2$는 $y$에 관계없는 양수인 아래끝과 위끝 사이에 있다. (3)에서와 같이 $K$는 콤팩트이고 앞쪽 불변이며, $\omega_f(x)$는 공집합이 아닌 불변집합이고 그 위에서 $W_f = 0$, 곧 첫째 좌표가 $S^*$이다. $y \in \omega_f(x)$이면 $\varphi_y$의 첫째 성분은 상수이므로 $0 = f_1(y) = -\beta S^*(y_2 - I^*)$이고 $y = E^*$이다. 따라서 $\omega_f(x) = \{E^*\}$이고 $\varphi_x(t)$는 $E^*$로 수렴한다.

$x \in Q$이고 $x_1 = 0$, $0 < x_2$이면 (1)에 의해 $\varphi_x(1) \in D$이므로 (3)에서와 같이 시각을 옮겨 같은 결론을 얻는다.
:::

## 예시와 반례

:::example[만든 수로 구한 평형점]
$\mu = 0.1$, $\beta = 1$, $\gamma = 0.2$라 합시다. 설명을 위해 만든 수입니다. $\mathcal{R} = 1/0.3 = 10/3$이고 $S^* = 0.3$, $I^* = 0.1 \cdot (7/3) = 7/30$, 소수로 약 $0.233$입니다. 회복한 사람의 비율은 $1 - S^* - I^* = 7/15$, 약 $0.467$이고, 이것은 $\gamma I^*/\mu$와 같습니다. 처음에 감염된 사람이 조금이라도 있으면 해는 이 평형점으로 갑니다.
:::

:::example[잦아드는 오르내림]
같은 수에서 $[Df(E^*)]$의 대각합은 $-\mu\mathcal{R} = -1/3$이고 행렬식은 $0.07$입니다. 대각합의 제곱 $1/9$은 행렬식의 네 배 $0.28$보다 작으므로 고윳값은 실수가 아니고 실수부가 음수입니다. 이 경우 $E^*$ 가까이에서 $S$와 $I$는 오르내리면서 평형점으로 다가갑니다.
:::

:::counterexample[출생과 사망을 빼도 감염된 사람이 남는다는 짐작]
(4)의 결론에는 $\mu$가 양수라는 가정이 꼭 필요합니다. $\mu = 0$이면 방정식은 SIR 모형의 처음 두 식이 되고, 비율인 처음 값에서는 $\mathcal{R}$이 아무리 커도 $I$는 $0$으로 갑니다. 식에서도 $\mu$가 작아지면 $I^* = \mu(\mathcal{R} - 1)/\beta$가 작아집니다.
:::

:::counterexample[재생산수가 1 보다 크면 Q 의 모든 해가 같은 곳으로 간다는 짐작]
$x_2 = 0$인 점에서 출발한 해는 $1 < \mathcal{R}$이어도 $E_0$으로 갑니다. 없는 감염은 이 방정식에서 생겨나지 않기 때문입니다. 그래서 (4)에는 $0 < x_2$라는 가정이 있습니다.
:::

## 확인 질문

:::check[$\mathcal{R} = 1$일 때 선형화만으로 $E_0$의 안정을 판정할 수 있습니까?]
없습니다. $[Df(E_0)]$의 고윳값은 $-\mu$와 $0$이어서 점근 안정의 판정도 불안정의 판정도 쓸 수 없습니다. (3)은 함수 $V$를 써서 이 경우에도 $Q$의 모든 해가 $E_0$으로 간다는 것을 보입니다.
:::

:::check[$\mathcal{R} = 1$이면 $V_f$가 $0$인 점은 어떤 점들이고, 왜 그것으로 충분합니까?]
$x_1 = 1$인 점 전체입니다. 그런 점이 $E_0$ 하나가 아니므로 $V$가 모든 점에서 줄어든다고 말할 수는 없습니다. 그러나 $x_1 = 1$이고 $0 < x_2$이면 $f_1(x) = -\beta x_2 < 0$이므로 해는 곧바로 이 직선을 떠납니다. 이 직선 위에 계속 머물 수 있는 점은 $E_0$뿐이고, 라살의 불변 원리가 요구하는 것은 이것입니다.
:::
