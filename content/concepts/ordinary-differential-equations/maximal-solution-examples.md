---
title: 최대 해의 예
title_en: Examples of Maximal Solutions
aliases: [최대 구간의 예, 해가 유한 시각에 발산하는 예, 로지스틱 방정식의 최대 해, examples of maximal solutions, finite-time blow-up examples]
kind: proposition
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "최대 구간의 끝을 찾는 데 쓰는 판정(해의 노름이 구간의 끝 가까이에서 얼마든지 크면 최대 구간은 거기서 끝난다)을 보이고, 로지스틱 방정식 y′ = y(1 − y), y(0) = −1 의 최대 구간이 ln 2 보다 작은 시각 전체이고 해가 ln 2 에서 −∞ 로 발산한다는 것, x′ = (2x)⁻¹ 의 해 √(1 + t) 가 유계인 채로 정의역의 가장자리에서 멈춘다는 것, 선형 증가 조건을 만족하지 않는 평면의 방정식의 해가 모두 실수 전체에서 있다는 것을 계산한다."
requires: [set, subset, function, function-diverges-to-infinity, triangle-inequality-for-norm, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, real-valued-function, continuous-function, continuity-of-sum-and-product, continuity-agrees-with-analysis, derivative, derivative-rules, chain-rule, square-root-exists, natural-logarithm, laws-of-logarithm, exponential-function, real-power, real-function-space, norm-in-inner-product-space, metric-space-examples, open-set-in-metric-space, open-ball, continuity-in-metric-spaces, lipschitz-map, extreme-value-theorem-for-compact-spaces, continuity-of-maps-into-rn, euclidean-metric-on-rn, curves-and-mean-value-inequality, system-of-first-order-equations, lipschitz-in-the-state-variable, maximal-solution, maximal-solution-leaves-compact-sets, global-existence-under-linear-growth]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "1.6절 Autonomous equations, 로지스틱 방정식 dx/dt = kx(M − x) 와 그 뒤 문단 (pp.51–52); 1.2절 Example 1.2.3 (p.30)"
    checked: original
    note: "출처 1.6절(pp.51–52)은 로지스틱 방정식 x′ = 0.1x(5 − x) 의 기울기장에서 x(0) < 0 이면 극한이 'DNE or −∞' 라 적고, 해가 모든 시각에 있지 않으며 −∞ 로 가지만 그것을 보려면 방정식을 풀어야 한다고 적는다. (2)는 k = 1, M = 1 인 로지스틱 방정식에서 x(0) = −1 의 해를 실제로 구해 그 최대 구간과 −∞ 로의 발산을 보인다. 첫째 확인 질문(초깃값 2e₁)도 같은 방정식이다. (1)의 판정은 출처 Example 1.2.3(p.30)이 y′ = y², y(0) = 1 의 해가 x = 1 에서 'blows up' 하여 (−∞, 1) 에서만 있다고 적는 것을 일반화한 것이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.3절 First order autonomous equations, 식 (1.23)–(1.25) 와 그 뒤의 예 (pp.9–11), 연습문제 1.9 (p.11), 1.15 (p.12); 1.5절 Qualitative analysis of first-order equations, 로지스틱 성장 모형의 예 (pp.20–21); 2.6절 Extensibility of solutions, 연습문제 2.18, 2.20 (pp.53–54)"
    checked: original
    note: "출처 1.3절(pp.9–11)은 자율 방정식 ẋ = f(x) 의 해가 최대 구간의 끝에서 어디로 가는지를 1/f 의 적분으로 따지고 ẋ = x² 등을 예로 든다. 출처 1.5절의 예(pp.20–21)는 수확 항 h (0 < h < 1/4) 가 있는 로지스틱 모형 ẋ = (1 − x)x − h 에서 작은 근보다 아래에서 시작한 해가 감소하여 −∞ 로 간다고 적는다. (2)는 h = 0 인 방정식에서 같은 행동을 식으로 구해 그 시각 ln 2 까지 보인 것이다. 출처 연습문제 1.9 (ii)(p.11)는 (2)와 같은 방정식 ẋ = x(1 − x) 를 풀라고 한다. 출처 연습문제 1.15(p.12)도 로지스틱 방정식을 0 < N₀ < N_max 에서 풀라고 한다. 출처 연습문제 2.20(p.54)은 f(0) = f(1) = 0 인 자율 방정식의 해가 [0, 1] 을 떠나지 못한다는 것과 그 최대 구간을 묻는다. (2)의 로지스틱 방정식은 f(0) = f(1) = 0 인 경우이지만 초깃값 −1 이 [0, 1] 밖에 있다. (4)는 어림 |x|^α (α > 1) 아래에서 정리 2.17 이 거짓이 된다는 출처 연습문제 2.18(p.53)과 반대 방향의 예로, 선형 증가 조건 없이도 해가 모든 시각에 있을 수 있다는 것을 보인다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(로지스틱 예의 해와 발산 시각 ln 2, √(1+t) 의 끝 재계산). 독립 검토 없음."
added: 2026-12-02
---

:::statement
연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이고, 상태 변수에 대한 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이며, 최대 해와 최대 구간은 [[maximal-solution|최대 해]]의 것이다. 조건 (선형 증가)는 [[global-existence-under-linear-growth|선형 증가 조건과 전역 존재]]의 것이다. $\exp$, $\ln$, 양수의 실수 거듭제곱 $a^y$는 [[exponential-function]], [[natural-logarithm]], [[real-power]]의 것이다.

1. (끝에서 유계가 아닌 해) $n$은 자연수이고 $D \subseteq \mathbb{R} \times \mathbb{R}^n$, $F : D \to \mathbb{R}^n$는 연속이며 상태 변수에 대하여 국소 립시츠이며, $t_0$은 실수, $x_0 \in \mathbb{R}^n$이라 하자. 구간 $I'$ 위의 $\varphi : I' \to \mathbb{R}^n$이 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해이면 최대 해 $\Phi : J \to \mathbb{R}^n$이 있고 $I' \subseteq J$이다. 또
   - (i) $I'$이 위로 유계이고 $\beta = \sup I'$가 $I'$의 원소가 아니며, 모든 실수 $R$와 $s < \beta$인 모든 실수 $s$에 대하여 $s < t$이고 $R < \lVert \varphi(t) \rVert$인 $t \in I'$이 있으면, $\beta \notin J$이고 $J$에는 $\beta$보다 큰 원소가 없다.
   - (ii) $I'$이 아래로 유계이고 $\alpha = \inf I'$가 $I'$의 원소가 아니며, 모든 실수 $R$와 $\alpha < s$인 모든 실수 $s$에 대하여 $t < s$이고 $R < \lVert \varphi(t) \rVert$인 $t \in I'$이 있으면, $\alpha \notin J$이고 $J$에는 $\alpha$보다 작은 원소가 없다.
2. (로지스틱 방정식) $D = \mathbb{R} \times \mathbb{R}^1$, $F(t, x) = x_1(1 - x_1)e_1$이고 초깃값이 $x(0) = -e_1$이라 하자. $P = \{t \in \mathbb{R} : t < \ln 2\}$의 $t$에서 $1 - 2\exp(-t) < 0$이고, $f(t) = \bigl(1 - 2\exp(-t)\bigr)^{-1}$로 정한 $f : P \to \mathbb{R}$에 대하여 $fe_1$이 최대 해이며 최대 구간은 $P$이다. $P$의 모든 $t$에서 $f(t) < 0$이고, 모든 실수 $R$에 대하여 $t_1 \in P$가 있어 $t_1 < t$인 $P$의 모든 $t$에서 $f(t) < -R$이다. 곧 $f$는 $(\ln 2)^-$에서 $-\infty$로 발산한다.
3. (정의역의 가장자리에서 멈추는 해) $D = \{(t, x) \in \mathbb{R} \times \mathbb{R}^1 : 0 < x_1\}$, $F(t, x) = (2x_1)^{-1}e_1$이고 초깃값이 $x(0) = e_1$이라 하자. $D$는 열린집합이고 $F$는 연속이며 상태 변수에 대하여 국소 립시츠이다. $Q = \{t \in \mathbb{R} : -1 < t\}$의 $t$에서의 값이 $\sqrt{1 + t}\,e_1$인 곡선이 최대 해이고 최대 구간은 $Q$이다. $-1 < t \le 0$에서 이 해의 노름은 $1$ 이하이다.
4. (선형 증가 없이 전역인 해) $D = \mathbb{R} \times \mathbb{R}^2$, $F(t, x) = (x_1x_2,\ x_2)$라 하자.
   - (i) $F$는 연속이고 상태 변수에 대하여 국소 립시츠이지만, $a < b$인 어떤 닫힌구간 $[a, b]$에서도 (선형 증가)의 부등식을 만족하는 $M$, $L$이 없다.
   - (ii) 모든 실수 $p$, $q$에 대하여 초깃값 문제 $x' = F(t, x)$, $x(0) = (p, q)$의 최대 해 $\varphi$는 $\mathbb{R}$의 $t$에서의 성분이 $\varphi_1(t) = p\exp(q(\exp(t) - 1))$과 $\varphi_2(t) = q\exp(t)$인 곡선이고 최대 구간은 $\mathbb{R}$이다.
:::

:::english
Systems of first-order differential equations and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations; local Lipschitz continuity in the state variable is that of the entry on the Lipschitz condition in the state variable, and maximal solutions and maximal intervals are those of the entry on maximal solutions. The condition (선형 증가) is that of the entry on global existence under linear growth. $\exp$, $\ln$ and real powers $a^y$ of positive numbers are those of the entries on the exponential function, the natural logarithm and real powers.

1. (Solutions unbounded near an end) Let $n$ be a natural number, $D \subseteq \mathbb{R} \times \mathbb{R}^n$, and $F : D \to \mathbb{R}^n$ continuous and locally Lipschitz in the state variable, and let $t_0$ be a real number and $x_0 \in \mathbb{R}^n$. If $\varphi : I' \to \mathbb{R}^n$ on an interval $I'$ is a solution of the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$, then the maximal solution $\Phi : J \to \mathbb{R}^n$ exists and $I' \subseteq J$. Moreover:
   - (i) If $I'$ is bounded above, $\beta = \sup I'$ is not an element of $I'$, and for every real number $R$ and every real number $s < \beta$ there is $t \in I'$ with $s < t$ and $R < \lVert \varphi(t) \rVert$, then $\beta \notin J$ and $J$ has no element greater than $\beta$.
   - (ii) If $I'$ is bounded below, $\alpha = \inf I'$ is not an element of $I'$, and for every real number $R$ and every real number $s$ with $\alpha < s$ there is $t \in I'$ with $t < s$ and $R < \lVert \varphi(t) \rVert$, then $\alpha \notin J$ and $J$ has no element less than $\alpha$.
2. (The logistic equation) Let $D = \mathbb{R} \times \mathbb{R}^1$, $F(t, x) = x_1(1 - x_1)e_1$, and the initial value $x(0) = -e_1$. For $t$ in $P = \{t \in \mathbb{R} : t < \ln 2\}$ we have $1 - 2\exp(-t) < 0$, and for $f : P \to \mathbb{R}$ given by $f(t) = \bigl(1 - 2\exp(-t)\bigr)^{-1}$, $fe_1$ is the maximal solution and the maximal interval is $P$. $f(t) < 0$ for every $t$ in $P$, and for every real number $R$ there is $t_1 \in P$ such that $f(t) < -R$ for every $t$ in $P$ with $t_1 < t$. That is, $f$ diverges to $-\infty$ at $(\ln 2)^-$.
3. (A solution stopping at the edge of the domain) Let $D = \{(t, x) \in \mathbb{R} \times \mathbb{R}^1 : 0 < x_1\}$, $F(t, x) = (2x_1)^{-1}e_1$, and the initial value $x(0) = e_1$. $D$ is open and $F$ is continuous and locally Lipschitz in the state variable. The curve whose value at $t$ in $Q = \{t \in \mathbb{R} : -1 < t\}$ is $\sqrt{1 + t}\,e_1$ is the maximal solution, and the maximal interval is $Q$. For $-1 < t \le 0$ the norm of this solution is at most $1$.
4. (Global solutions without linear growth) Let $D = \mathbb{R} \times \mathbb{R}^2$ and $F(t, x) = (x_1x_2,\ x_2)$.
   - (i) $F$ is continuous and locally Lipschitz in the state variable, but on no closed interval $[a, b]$ with $a < b$ are there $M$, $L$ satisfying the inequality of (선형 증가).
   - (ii) For all real numbers $p$, $q$, the maximal solution of the initial value problem $x' = F(t, x)$, $x(0) = (p, q)$ is the curve $\varphi$ whose components at $t$ in $\mathbb{R}$ are $\varphi_1(t) = p\exp(q(\exp(t) - 1))$ and $\varphi_2(t) = q\exp(t)$, and the maximal interval is $\mathbb{R}$.
:::

## 직관

최대 해의 끝을 찾으려면 두 가지를 봐야 합니다. 식으로 구한 해가 어떤 구간 위의 해라는 것은 미분해서 확인하면 되므로 최대 구간이 그 구간을 품는다는 것은 쉽습니다. 어려운 쪽은 그보다 더 늘일 수 없다는 것입니다. (1)은 해의 노름이 구간의 끝 가까이에서 얼마든지 커지면 그 끝을 넘어갈 수 없다고 말합니다. 늘인 해는 끝에서 연속이어야 하므로 그 가까이에서 유계여야 하기 때문입니다.

(2)와 (3)은 최대 해가 멈추는 두 모습입니다. (2)의 로지스틱 해는 상태가 $-\infty$로 달아나며 멈춥니다. (3)의 해는 상태가 $0$에 다가가 유계인 채로 멈추는데, $D$가 $0 < x_1$인 곳뿐이어서 그래프가 $D$의 가장자리에 다가가기 때문입니다. $D$가 $I \times \mathbb{R}^1$ 꼴이 아니어서 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (4)를 쓸 수 없고, 그 항목의 (1)만 남습니다.

(4)는 [[global-existence-under-linear-growth|선형 증가 조건과 전역 존재]]의 조건이 충분조건일 뿐이라는 것을 보입니다. 오른쪽 변의 첫 성분 $x_1x_2$는 노름의 제곱만큼 클 수 있지만, 해의 둘째 성분은 지수함수의 상수배이고 첫 성분은 그 지수함수의 지수함수의 상수배여서 유한한 시각에 무한대가 되지 않습니다.

## 증명

:::idea
(1)은 최대 해의 끝점에서의 연속으로 끝점 가까이에서 노름이 유계라는 것과 가정을 견준다. (2)–(4)는 식으로 쓴 해를 미분해 확인하고, 구간의 끝에서 (1)이나 연속을 쓴다.
:::

:::hint
(2)에서 $\exp(-t) > \tfrac{1}{2}$는 $t < \ln 2$와 같습니다. $f(t) < -R$를 $\exp(-t)$에 대한 부등식으로 바꾸어 $t_1$을 찾으세요.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]], "최대 (n)"은 [[maximal-solution|최대 해]], "멱 (n)"은 [[real-power]]의 번호이다.

**(1).** 최대 (1)에 의해 최대 해 $\Phi : J \to \mathbb{R}^n$이 있고, 최대 (2)에 의해 $I' \subseteq J$이며 $I'$에서 $\Phi = \varphi$이다.

(i) $\beta \in J$라 하자. $\Phi$는 연속이므로([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2)) $B = \lVert \Phi(\beta) \rVert + 1$에 대해 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)와 [[triangle-inequality-for-norm]]의 (4)를 쓰면 양수 $\eta$가 있어 $t \in J$, $|t - \beta| < \eta$이면 $\lVert \Phi(t) \rVert < B$이다. 가정을 $R = B$, $s = \beta - \eta$에 쓰면 $\beta - \eta < t$이고 $B < \lVert \varphi(t) \rVert$인 $t \in I'$이 있다. $t \le \beta$이고 $t \ne \beta$이므로 $|t - \beta| < \eta$이고, $\lVert \Phi(t) \rVert = \lVert \varphi(t) \rVert > B$가 되어 어긋난다. 따라서 $\beta \notin J$이다. $\beta < u$인 $u \in J$가 있다면, $I'$의 원소 $t_2$는 $t_2 < \beta$이므로 $t_2 < \beta < u$이고 $\beta \in J$가 되어 어긋난다.

(ii) $\alpha \in J$라 하면, 같은 $B$와 $\eta$에 대해 가정을 $R = B$, $s = \alpha + \eta$에 쓴 $t \in I'$은 $\alpha < t < \alpha + \eta$이고 $\lVert \Phi(t) \rVert > B$이어서 어긋난다. $u < \alpha$인 $u \in J$가 있다면 $I'$의 원소 $t_2$에 대해 $u < \alpha < t_2$이어서 $\alpha \in J$가 되어 어긋난다.

**(2).** *$F$.* $F$의 성분은 좌표 함수 $x_1$과 그 곱의 차이므로 연속이다([[lipschitz-map|립시츠 사상]]의 (6)의 (iv), [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (4)의 (i)). $K$가 공집합이 아닌 콤팩트 부분집합이면 $(t, x)$를 $|x_1|$로 보내는 연속함수의 최댓값 $c$가 있고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)), 같은 시각의 두 점에서 $|u(1 - u) - v(1 - v)| = |u - v|\,|1 - u - v| \le (1 + 2c)|u - v|$이므로($u = x_1$, $v = y_1$, [[euclidean-metric-on-rn|유클리드 거리]]의 (4)) $F$는 국소 립시츠이다.

*$f$는 해이다.* [[natural-logarithm]]의 (3)과 (6)에 의해 $0 < \ln 2$이고 $0 \in P$이다. [[laws-of-logarithm|로그의 성질]]의 (2)와 [[exponential-function]]의 (1)에 의해 $\exp(-\ln 2) = \exp(\ln(2^{-1})) = \tfrac{1}{2}$이고, 같은 항목의 (2)에 의해 $t < \ln 2$이면 $\exp(-t) > \tfrac{1}{2}$, 곧 $g(t) = 1 - 2\exp(-t) < 0$이다. [[chain-rule|연쇄법칙]]과 [[exponential-function]]의 (3)에 의해 $g'(t) = 2\exp(-t)$이고, [[derivative-rules|미분법]]의 (5)에 의해 $f = 1/g$는 $P$ 위에서 미분가능하며 $f'(t) = -2\exp(-t)\,g(t)^{-2}$이고
$$
\begin{aligned}
&f(t)(1 - f(t)) \\
&\quad = g(t)^{-1}(1 - g(t)^{-1}) \\
&\quad = (g(t) - 1)\,g(t)^{-2} \\
&\quad = -2\exp(-t)\,g(t)^{-2}
\end{aligned}
$$
이다. $f(0) = (1 - 2)^{-1} = -1$이므로 연립 (1)에 의해 $fe_1$은 $P$ 위에서 초깃값 문제의 해이다. $g < 0$이므로 $f < 0$이다.

*$-\infty$로의 발산과 최대 구간.* 실수 $R$가 주어지면 $R' = \max\{R, 1\}$, $\kappa = 1 + R'^{-1}$로 두고 $t_1 = \ln(2\kappa^{-1})$이라 하자. $1 < \kappa$이므로 $2\kappa^{-1} < 2$이고 [[natural-logarithm]]의 (3)에 의해 $t_1 < \ln 2$, 곧 $t_1 \in P$이다. $t_1 < t < \ln 2$이면 $-t < -t_1 = \ln(\kappa/2)$이므로(로그의 성질의 (2)) $\exp(-t) < \kappa/2$이고 $0 < -g(t) = 2\exp(-t) - 1 < \kappa - 1 = R'^{-1}$이다. 따라서 $f(t) = -(-g(t))^{-1} < -R' \le -R$이다. $s < \ln 2$이면 $t = \tfrac{1}{2}(\max\{s, t_1\} + \ln 2)$는 $\max\{s, t_1\} < t < \ln 2$이므로 $R < |f(t)| = \lVert f(t)e_1 \rVert$이다([[euclidean-metric-on-rn|유클리드 거리]]의 (4)). 따라서 (1)의 (i)의 가정이 $I' = P$, $\beta = \ln 2$로 성립하고, $J$에는 $\ln 2$ 이상인 원소가 없다. $P$는 아래로 유계가 아니고 $P \subseteq J$이므로 $J = P$이다. 마지막 문장은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 정의를 $(\ln 2)^-$에 쓴 것이다($P$는 $(t_1, \ln 2)$를 품으므로 $(\ln 2)^-$는 $P$의 자리이다).

**(3).** *$D$와 $F$.* $(t, x) \in D$이면 $r = x_1$로 두고 $(s, z) \in B((t, x), r)$이면 $|z_1 - x_1| \le \lVert z - x \rVert < x_1$이므로 $0 < z_1$이다. 따라서 $D$는 [[open-set-in-metric-space|열린집합]]이다. $F$의 성분은 좌표 함수와 $\{u : 0 < u\}$ 위의 연속함수 $(2u)^{-1}$의 합성이므로 연속이다([[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3), [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)). $K$가 $D$의 공집합이 아닌 콤팩트 부분집합이면 $(t, x)$를 $x_1$로 보내는 함수가 $K$ 위에서 최솟값 $m$을 갖고 $K \subseteq D$이므로 $0 < m$이다. 같은 시각의 두 점에서 $|(2u)^{-1} - (2v)^{-1}| = |u - v|\,(2uv)^{-1} \le (2m^2)^{-1}|u - v|$이므로 $F$는 국소 립시츠이다.

*해.* $h(t) = (1 + t)^{1/2}$로 두면 멱 (3)에 의해 $h(t) = \sqrt{1 + t}$이고 멱 (4)의 (i)에 의해 $0 < h(t)$이다. 멱 (7)의 (ii)와 연쇄법칙에 의해 $h'(t) = \tfrac{1}{2}(1 + t)^{-1/2}$이고, 멱 (4)의 (ii)에 의해 이것은 $\tfrac{1}{2}h(t)^{-1} = (2h(t))^{-1}$이다. $h(0) = 1$이므로(멱 (4)의 (iv)) $he_1$은 $Q$ 위에서 초깃값 문제의 해이다. $-1 < t \le 0$이면 $1 + t \le 1$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $h(t) \le 1$이다.

*최대 구간.* 최대 해를 $\Phi$, 최대 구간을 $J$라 하면 최대 (2)에 의해 $Q \subseteq J$이고 $Q$에서 $\Phi = he_1$이다. $-1 \in J$라 하자. (a)에 의해 $c = \Phi(-1)_1$은 양수이다. $\Phi$의 $-1$에서의 연속과 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 양수 $\eta$가 있어 $t \in J$, $|t + 1| < \eta$이면 $|\Phi(t)_1 - c| < c/2$, 특히 $c/2 < \Phi(t)_1$이다. $t = -1 + \tfrac{1}{2}\min\{\eta, c^2/4\}$로 두면 $-1 < t$이고 $1 + t \le c^2/8 < (c/2)^2$이므로 제곱근의 존재의 (2)에 의해 $\Phi(t)_1 = h(t) < c/2$이다. 어긋나므로 $-1 \notin J$이고, $u < -1$인 $u \in J$가 있으면 $u < -1 < 0$이어서 $-1 \in J$가 되어야 하므로 그런 $u$도 없다. $Q$는 위로 유계가 아니므로 $J = Q$이다.

**(4)의 (i).** 연속과 국소 립시츠는 (2)와 같은 근거로 보인다. $K$ 위에서 $\lVert x \rVert \le c$이면 같은 시각의 두 점에서 $|x_1x_2 - y_1y_2| = |x_1(x_2 - y_2) + y_2(x_1 - y_1)| \le 2c\lVert x - y \rVert$이고 $|x_2 - y_2| \le \lVert x - y \rVert$이므로 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)에 의해 $F$는 $K$ 위에서 $(1 + 2c)$-립시츠이다. $a < b$이고 $M, L \ge 0$이라 하자. $u = M + 2L + 1$, $x = (u, u)$로 두면 $1 \le u$이고 $\lVert x \rVert \le 2u$이므로(같은 항목의 (3)의 (ii))
$$
\begin{aligned}
\lVert F(a, x) \rVert &\ge u^2 \\
&= uM + 2uL + u \\
&> M + L\lVert x \rVert
\end{aligned}
$$
이다. 따라서 (선형 증가)의 부등식이 $[a, b]$에서 성립하는 $M$, $L$은 없다.

**(4)의 (ii).** [[chain-rule|연쇄법칙]]과 [[exponential-function]]의 (3)에 의해 $\varphi_2'(t) = q\exp(t) = \varphi_2(t)$이고
$$
\begin{aligned}
\varphi_1'(t) &= p\exp(q(\exp(t) - 1)) \\
&\qquad \cdot q\exp(t) \\
&= \varphi_1(t)\varphi_2(t)
\end{aligned}
$$
이다. 같은 항목의 (1)의 $\exp(0) = 1$에 의해 $\varphi(0) = (p, q)$이다. 연립 (1)에 의해 $\varphi$는 $\mathbb{R}$ 위에서 초깃값 문제의 해이고, 최대 (2)에 의해 최대 구간은 $\mathbb{R}$을 품으므로 $\mathbb{R}$이며 $\varphi$가 최대 해이다. $\blacksquare$
:::

## 확인 질문

:::check[(2)의 로지스틱 방정식에서 초깃값을 $x(0) = 2e_1$로 바꾸면 최대 구간은 무엇인가?]
$k(t) = 1 - 2^{-1}\exp(-t)$로 두면 $k(t) > 0$인 것은 정확히 $-\ln 2 < t$일 때이고, (2)의 증명과 같은 계산으로 $k^{-1}e_1$은 $\{t : -\ln 2 < t\}$ 위에서 $x(0) = 2e_1$인 해입니다($k(0) = 2^{-1}$). $t$가 $-\ln 2$에 오른쪽에서 다가가면 $k(t)$는 $0$에 다가가므로 해는 $\infty$로 커지고, (1)의 (ii)에 의해 최대 구간은 $\{t \in \mathbb{R} : -\ln 2 < t\}$입니다. 이번에는 시각의 뒤쪽에서 멈춥니다.
:::

:::check[(3)의 해에 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (1), (2)를 쓰면 무엇을 말하는가?]
최대 구간 $Q$는 아래로 유계이므로 그 항목의 (2)에 의해, $D$의 어느 콤팩트 부분집합 $K$든 $-1$ 가까이의 그래프를 품지 않습니다. 해의 노름은 $1$ 이하이므로 상태가 커지는 것이 아니라, $K$ 안의 점들의 $x_1$이 양수인 최솟값을 가져 $x_1 = \sqrt{1 + t}$가 그보다 작아지는 시각부터 그래프가 $K$를 벗어납니다. $Q$는 위로 유계가 아니므로 (1)은 아무것도 말하지 않습니다.
:::
