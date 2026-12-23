---
title: 열방정식의 최대 원리
title_en: Maximum Principle for the Heat Equation
aliases: [열방정식의 약한 최대 원리, 포물 경계, 열방정식의 비교 원리, weak maximum principle for the heat equation, parabolic boundary, comparison principle for the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "35K05"]
level: undergrad
summary: "직사각형 [a, b] × [0, T] 에서 연속이고 안에서 ∂₂u ≤ ∂₁∂₁u 인 함수는 아랫변과 두 옆변에서 최댓값을 가진다. 이것에서 비교 원리, 열방정식의 해의 유일성과 안정성, 오른쪽 변의 크기로 하는 어림을 얻고, x 에 대하여 2π-주기인 함수와 0차항이 있는 부등식에서도 같은 결론을 보인다. 윗변에서는 편도함수를 가정하지 않는다."
requires: [euclidean-metric-on-rn, continuous-map, partial-derivative, second-partial-derivatives, partial-differential-equation, heine-borel-in-rn, periodic-function, one-sided-derivative, one-sided-limit, interior-extremum, second-derivative-test]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Maximum Principle 절, heat.tex:965–1038 (Weak Maximum Principle), heat.tex:1040–1060 (유일성 따름정리)"
    checked: original
    note: "출처는 ℝⁿ 의 유계 열린집합 Ω 와 Ω̄ × [0, T] 에서 연속인 열방정식의 해로 말하고, 최댓값이 나오는 집합을 (Ω × {0}) ∪ (∂Ω × [0, T]) 로 적는다. 이 항목은 공간의 차원이 1 인 경우를 부등식 ∂₂u ≤ ∂₁∂₁u 로 진술하고 아랫변을 닫힌구간으로 적는다. 출처의 증명은 u 에 ε‖x‖² 을 더하고 T′ < T 로 자른다. T′ 이 필요한 까닭으로 t = T 에서 이계 편도함수가 있다는 보장이 없다는 것('there is no guarantee')을 든다. 이 항목의 증명은 εt 를 빼고, T′ 으로 자르는 까닭은 같다. 출처는 u 의 매끄러움을 방정식의 일반 성질로 얻고, 이 항목은 필요한 편도함수가 있다는 것을 가정에 적는다. 따름정리의 유일성은 (3)에서 η = 0 인 경우이다."
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.1 소절 Heat on an insulated wire (p.232–233)"
    checked: original
    note: "시각을 고정한 그래프가 최대인 곳에서는 x 에 대한 이계 편도함수가 음수이고 열이 그 점에서 흘러 나가 t 에 대한 편도함수도 음수여야 한다고 설명한다. 이 항목의 직관이 같은 설명에서 출발한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리를 주고, $\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 편도함수와 "$\partial_j g(p)$가 있다"는 [[partial-derivative|편도함수와 방향 미분계수]], $\partial_1\partial_1$은 [[second-partial-derivatives|이계 편도함수]]의 것이고, 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (i)의 것이다.

$a < b$이고 $T > 0$이라 하자.
$$
\begin{aligned}
Q &= \{(x, t) : a \le x \le b,\ 0 \le t \le T\}, \\
G &= \{(x, t) : a < x < b,\ 0 < t < T\}
\end{aligned}
$$
로 두고, $t = 0$이거나 $x = a$이거나 $x = b$인 $Q$의 점 전체의 집합을 $\Gamma$로 쓴다. $\Gamma$를 직사각형 $Q$의 **포물 경계**(parabolic boundary)라 한다. $\Gamma$는 아랫변과 두 옆변을 합한 것이고, 윗변 $t = T$에서는 두 끝점만 $\Gamma$에 든다. 기호 $Q$, $G$, $\Gamma$는 이 항목에서만 이 뜻으로 쓴다.

(1)–(4)와 (6)에서 $u, v : Q \to \mathbb{R}$는 연속이고, $G$의 모든 점에서 $\partial_1$, $\partial_2$, $\partial_1\partial_1$을 한 값이 있다고 하자. 이 편도함수들이 연속이라고는 가정하지 않으며, $\Gamma$와 윗변에서는 편도함수에 대해 아무것도 가정하지 않는다. $Q$에서 연속이고 $G$에서 열방정식의 해인 함수는 이 가정을 만족한다. $G$의 점에서
$$
Lu = \partial_2 u - \partial_1\partial_1 u
$$
로 줄여 쓴다. 이 줄임도 이 항목에서만 쓴다.

1. (**약한 최대 원리**)
   - (i) $G$의 모든 점에서 $Lu \le 0$이면, $\Gamma$의 점 $p$가 있어 $Q$의 모든 점 $q$에서 $u(q) \le u(p)$이다.
   - (ii) $G$의 모든 점에서 $Lu \ge 0$이면, $\Gamma$의 점 $p$가 있어 $Q$의 모든 점 $q$에서 $u(p) \le u(q)$이다.
   - (iii) $u$가 $G$에서 열방정식의 해이면 $u$는 $\Gamma$에서 $Q$ 위의 최댓값과 최솟값을 모두 가진다.
2. (비교) $G$의 모든 점에서 $Lu \le Lv$이고 $\Gamma$의 모든 점에서 $u \le v$이면, $Q$의 모든 점에서 $u \le v$이다.
3. (안정성과 유일성) $G$의 모든 점에서 $Lu = Lv$이고 실수 $\eta$가 $\Gamma$의 모든 점에서 $|u - v| \le \eta$를 만족하면, $Q$의 모든 점에서 $|u - v| \le \eta$이다. 특히 $\Gamma$에서 $u = v$이면 $Q$에서 $u = v$이다.
4. (오른쪽 변의 크기로 하는 어림) $\beta$, $M$이 $0$ 이상인 실수이고 $\Gamma$의 모든 점에서 $|u| \le \beta$, $G$의 모든 점에서 $|Lu| \le M$이면, $Q$의 모든 점 $(x, t)$에서
   $$
   |u(x, t)| \le \beta + Mt
   $$
   이다.
5. ($x$에 대하여 $2\pi$-주기인 함수) $u, v : \mathbb{R} \times [0, T] \to \mathbb{R}$가 연속이고 모든 $x$와 모든 $t \in [0, T]$에서 $u(x + 2\pi, t) = u(x, t)$, $v(x + 2\pi, t) = v(x, t)$이며, $0 < t < T$인 모든 점 $(x, t)$에서 $\partial_1$, $\partial_2$, $\partial_1\partial_1$을 한 값이 있다고 하자. $Lu$는 그 점들에서 위와 같은 식으로 정한다.
   - (i) $0 < t < T$에서 $Lu \le 0$이면, 실수 $x_0$이 있어 모든 $(x, t) \in \mathbb{R} \times [0, T]$에서 $u(x, t) \le u(x_0, 0)$이다. $Lu \ge 0$이면, 실수 $x_0$이 있어 모든 $(x, t)$에서 $u(x_0, 0) \le u(x, t)$이다.
   - (ii) $0 < t < T$에서 $Lu = Lv$이고 실수 $\eta$가 모든 실수 $x$에서 $|u(x, 0) - v(x, 0)| \le \eta$를 만족하면, 모든 $(x, t) \in \mathbb{R} \times [0, T]$에서 $|u(x, t) - v(x, t)| \le \eta$이다.
6. ($0$차항이 있는 부등식) $\kappa : G \to \mathbb{R}$가 $G$의 모든 점에서 $\kappa \ge 0$인 함수라 하자. $\kappa$는 연속이 아니어도 된다.
   - (i) $G$의 모든 점에서 $Lu + \kappa u \le 0$이고, $m \ge 0$인 실수 $m$이 $\Gamma$의 모든 점에서 $u \le m$을 만족하면, $Q$의 모든 점에서 $u \le m$이다.
   - (ii) $G$의 모든 점에서 $Lu + \kappa u = 0$이고 실수 $\eta$가 $\Gamma$의 모든 점에서 $|u| \le \eta$를 만족하면, $Q$의 모든 점에서 $|u| \le \eta$이다.
:::

:::english
Give $\mathbb{R}^2$ the Euclidean metric and write its points as $(x, t)$. Let $a < b$ and $T > 0$, put $Q = \{(x, t) : a \le x \le b,\ 0 \le t \le T\}$ and $G = \{(x, t) : a < x < b,\ 0 < t < T\}$, and let $\Gamma$ be the set of points of $Q$ with $t = 0$ or $x = a$ or $x = b$. We call $\Gamma$ the **parabolic boundary** of $Q$; of the top side $t = T$ it contains only the two end points. In (1)–(4) and (6), $u, v : Q \to \mathbb{R}$ are continuous and $\partial_1$, $\partial_2$, $\partial_1\partial_1$ of them exist at every point of $G$. These derivatives are not assumed continuous, and nothing is assumed about derivatives on $\Gamma$ or on the top side. We write $Lu = \partial_2 u - \partial_1\partial_1 u$ on $G$.

1. (**Weak maximum principle**) (i) If $Lu \le 0$ on $G$, there is $p \in \Gamma$ with $u(q) \le u(p)$ for all $q \in Q$. (ii) If $Lu \ge 0$ on $G$, there is $p \in \Gamma$ with $u(p) \le u(q)$ for all $q \in Q$. (iii) If $u$ solves the heat equation on $G$, then $u$ attains both its maximum and its minimum over $Q$ on $\Gamma$.
2. (Comparison) If $Lu \le Lv$ on $G$ and $u \le v$ on $\Gamma$, then $u \le v$ on $Q$.
3. (Stability and uniqueness) If $Lu = Lv$ on $G$ and $|u - v| \le \eta$ on $\Gamma$ for a real number $\eta$, then $|u - v| \le \eta$ on $Q$. In particular $u = v$ on $\Gamma$ implies $u = v$ on $Q$.
4. (Bound by the size of the right-hand side) If $\beta, M \ge 0$, $|u| \le \beta$ on $\Gamma$ and $|Lu| \le M$ on $G$, then $|u(x, t)| \le \beta + Mt$ on $Q$.
5. (Functions $2\pi$-periodic in $x$) Let $u, v : \mathbb{R} \times [0, T] \to \mathbb{R}$ be continuous and $2\pi$-periodic in $x$, and let $\partial_1$, $\partial_2$, $\partial_1\partial_1$ of them exist where $0 < t < T$. (i) If $Lu \le 0$ for $0 < t < T$, there is a real $x_0$ with $u(x, t) \le u(x_0, 0)$ for all $(x, t)$; if $Lu \ge 0$, there is a real $x_0$ with $u(x_0, 0) \le u(x, t)$ for all $(x, t)$. (ii) If $Lu = Lv$ for $0 < t < T$ and $|u(x, 0) - v(x, 0)| \le \eta$ for all real $x$, then $|u - v| \le \eta$ on $\mathbb{R} \times [0, T]$.
6. (Inequalities with a term of order zero) Let $\kappa : G \to \mathbb{R}$ satisfy $\kappa \ge 0$; it need not be continuous. (i) If $Lu + \kappa u \le 0$ on $G$ and $u \le m$ on $\Gamma$ for a real number $m \ge 0$, then $u \le m$ on $Q$. (ii) If $Lu + \kappa u = 0$ on $G$ and $|u| \le \eta$ on $\Gamma$, then $|u| \le \eta$ on $Q$.
:::

## 직관

막대의 온도를 $0$초부터 $T$초까지 지켜본다고 합시다. 안쪽 어느 곳에도 열을 내는 것이 없다면, 가장 높은 온도는 처음 시각에 이미 있었거나 막대의 양 끝에서 들어온 것입니다. 막대 안쪽의 한 점이 어느 순간 둘레보다 뚜렷이 뜨겁다면 그 점에서 열이 빠져나가 온도가 내려가는 중이어야 합니다.

식으로 옮기면 이렇습니다. 안쪽의 최대점에서 $x$ 방향으로 보면 봉우리이므로 $\partial_1\partial_1 u \le 0$입니다. 시각 방향으로 보면 바로 앞 시각의 온도가 그 순간보다 높지 않았으므로 $\partial_2 u \ge 0$입니다. 두 부등식을 합하면 $\partial_2 u - \partial_1\partial_1 u \ge 0$입니다. 그러니 이 값이 안에서 언제나 음수라면 안쪽에 최대점이 있을 수 없습니다. 가정은 $0$ 이하라는 것뿐이므로 $u$에서 $\varepsilon t$를 빼서 값을 $\varepsilon$만큼 낮춘 뒤 모순을 얻고, 나중에 $\varepsilon$을 작게 합니다.

윗변 $t = T$의 안쪽 점은 $G$의 점이 아닌데도 포물 경계에 넣지 않습니다. 마지막 순간의 온도는 그 전까지의 온도로 정해지기 때문입니다. 시각 방향의 부등식에는 앞 시각만 쓰이므로, 윗변보다 조금 아래의 $t = T'$에서 자른 직사각형에서는 윗변의 점에서도 같은 논법을 쓸 수 있습니다. $T'$을 $T$로 보내면 전체의 결론이 됩니다.

(5)에는 옆변이 없습니다. 둥근 고리 모양의 철사에는 끝이 없고, 최댓값은 처음 시각에서만 찾으면 됩니다. (6)의 $\kappa u$는 온도가 양수인 곳에서 열을 더 빼앗는 항입니다. 이 항은 양수인 최댓값에 대해서만 도움이 되므로 $m \ge 0$이라는 조건이 붙습니다.

## 증명

:::idea
여섯 진술이 모두 하나의 보조 사실에서 나옵니다. $Lu + \kappa u \le 0$이고 포물 경계에서 $u \le m$이면 전체에서 $u \le m$이라는 것입니다. $u - \varepsilon t$의 최대점이 안에 있고 그 값이 $m$보다 크다고 하면, 그 점에서 편도함수의 부호가 가정과 어긋납니다.
:::

:::hint
$0 < T' < T$로 두고 $w(x, t) = u(x, t) - \varepsilon t$가 $a \le x \le b$, $0 \le t \le T'$에서 최댓값을 가지는 점을 보세요.
:::

:::hint
그 점이 $\Gamma$에 없으면 $G$의 점입니다. $t$ 방향에서는 왼쪽 차분몫의 부호만 보면 됩니다.
:::

:::hint
(4)는 $u - Mt$와 $-u - Mt$에 (1)의 논법을 쓴 것입니다.
:::

:::proof
집합 $E$와 $E_0$, $\Gamma_E$를 다음 둘 가운데 하나로 둔다.

- (가) $E = Q$, $E_0 = G$, $\Gamma_E = \Gamma$이고, 다루는 함수는 (1)의 앞에서 말한 가정을 만족한다.
- (나) $E = \mathbb{R} \times [0, T]$, $E_0 = \mathbb{R} \times (0, T)$, $\Gamma_E = \mathbb{R} \times \{0\}$이고, 다루는 함수는 (5)의 가정을 만족한다.

어느 쪽이든 $E_0$은 $\mathbb{R}^2$의 열린집합이고, $0 < t < T$인 $E$의 점은 $\Gamma_E$의 점이거나 $E_0$의 점이다.

**보조 사실.** $\kappa : E_0 \to \mathbb{R}$가 $\kappa \ge 0$인 함수이고 $m$이 실수이며, $\kappa$가 영함수이거나 $m \ge 0$이라 하자. $E_0$에서 $Lu + \kappa u \le 0$이고 $\Gamma_E$에서 $u \le m$이면 $E$에서 $u \le m$이다.

$\varepsilon > 0$, $0 < T' < T$라 하고 $E' = \{(x, t) \in E : t \le T'\}$, $w(x, t) = u(x, t) - \varepsilon t$로 두자. $w$는 $E'$에서 최댓값을 가진다. (가)에서는 $E'$이 $\mathbb{R}^2$에서 닫혀 있고 유계이며 공집합이 아니므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)과 (4)에 의해 그렇다. (나)에서는 $0 \le x \le 2\pi$인 $E'$의 점 전체에서 같은 정리로 최대점을 얻는다. $w$는 $x$에 대하여 $2\pi$-주기이고, 모든 실수는 $2\pi$의 정수배를 더해 $[0, 2\pi]$의 수로 옮길 수 있으므로([[periodic-function|주기함수]]의 (2)와 (4)의 (i)) 그 점은 $E'$ 전체에서도 최대점이다. 최대점을 $(x_0, t_0)$이라 하자.

$w(x_0, t_0) \le m$임을 보인다. $w(x_0, t_0) > m$이라 하자. $\Gamma_E$에서는 $w \le u \le m$이므로 $(x_0, t_0) \notin \Gamma_E$이고, $0 < t_0 \le T' < T$이므로 $(x_0, t_0) \in E_0$이다.

*시각 방향.* $s \in (0, T)$에서의 값이 $w(x_0, s)$인 함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 (2)와 (5), (6)에 의해 $t_0$에서 미분가능하고 그 미분계수는 $\partial_2 u(x_0, t_0) - \varepsilon$이다. $0 < s < t_0$이면 $(x_0, s) \in E'$이므로 $w(x_0, s) \le w(x_0, t_0)$이고, 차분몫
$$
\frac{w(x_0, s) - w(x_0, t_0)}{s - t_0}
$$
은 $0$ 이상이다. 미분계수는 이 차분몫의 왼쪽 극한과 같으므로([[one-sided-derivative|한쪽 미분계수]]의 (4)) [[one-sided-limit|한쪽 극한]]의 (5)의 (vi)에 의해 $0$ 이상이다. 곧
$$
\partial_2 u(x_0, t_0) \ge \varepsilon
$$
이다.

*자리 방향.* $x_0$을 품는 열린구간 $J$를, (가)에서는 $(a, b)$, (나)에서는 $\mathbb{R}$로 두고 $x \in J$에서 $\varphi(x) = w(x, t_0) = u(x, t_0) - \varepsilon t_0$이라 하자. 편도함수와 방향 미분계수의 (2)에 의해 $\varphi$는 미분가능하고 $\varphi'(x) = \partial_1 u(x, t_0)$이며, [[second-partial-derivatives|이계 편도함수]]의 (2)에 의해 $\varphi'$은 $x_0$에서 미분가능하고 $\varphi''(x_0) = \partial_1\partial_1 u(x_0, t_0)$이다. $\varphi$는 $x_0$에서 최댓값을 가지므로 [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1)과 (3)에 의해 $\varphi'(x_0) = 0$이다. $\varphi''(x_0) > 0$이라면 [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $\varphi$는 $x_0$에서 엄격한 극소이므로 $x_0$에 가까운 $x \ne x_0$에서 $\varphi(x) > \varphi(x_0)$이 되어 최댓값이라는 것과 어긋난다. 따라서 $\partial_1\partial_1 u(x_0, t_0) \le 0$이다.

두 부등식에서 $Lu(x_0, t_0) \ge \varepsilon$이다. 한편 $\kappa$가 영함수이면 $\kappa(x_0, t_0)u(x_0, t_0) = 0$이고, $m \ge 0$이면 $u(x_0, t_0) \ge w(x_0, t_0) > m \ge 0$이므로 $\kappa(x_0, t_0)u(x_0, t_0) \ge 0$이다. 어느 경우에나 가정에 의해
$$
\begin{aligned}
Lu(x_0, t_0) &\le -\kappa(x_0, t_0)\,u(x_0, t_0) \\
&\le 0
\end{aligned}
$$
이므로 $\varepsilon \le 0$이 되어 모순이다. 그러므로 $w(x_0, t_0) \le m$이다.

이제 $0 \le t < T$인 $E$의 점 $(x, t)$를 잡자. $t \le T' < T$이고 $T' > 0$인 $T'$을 고르면, 모든 $\varepsilon > 0$에서 $u(x, t) - \varepsilon t \le m$, 곧 $u(x, t) \le m + \varepsilon t$이다. $\varepsilon$은 아무 양수이므로 $u(x, t) \le m$이다. $t = T$이면 $s$에서의 값이 $u(x, s)$인 $[0, T]$ 위의 함수가 연속이고 $s < T$에서 $m$ 이하이므로 $u(x, T) \le m$이다. 이로써 보조 사실이 증명되었다.

$L(-u) = -Lu$, $L(u - v) = Lu - Lv$이고, $c$가 실수이면 $(x, t)$에서의 값이 $u(x, t) + ct$인 함수의 $L$은 $Lu + c$이다(편도함수와 방향 미분계수의 (5)와 (6), 이계 편도함수의 (3)). 이 함수들은 $u$, $v$와 같은 가정을 만족한다. 아래에서 이 사실을 쓴다.

**1의 증명.** (i) $\Gamma$는 닫힌집합 $\{t = 0\}$, $\{x = a\}$, $\{x = b\}$의 합집합과 $Q$의 교집합이므로 닫혀 있고 유계이며 공집합이 아니다. 하이네–보렐 정리의 (3)과 (4)에 의해 $\Gamma$의 점 $p$가 있어 $\Gamma$에서 $u \le u(p)$이다. (가)에서 $\kappa = 0$, $m = u(p)$로 두고 보조 사실을 쓴다. (ii) $-u$에 (i)을 쓴다. (iii) $Lu = 0$이므로 (i)과 (ii)를 함께 쓴다.

**2의 증명.** $L(u - v) \le 0$이고 $\Gamma$에서 $u - v \le 0$이므로 (가)에서 $\kappa = 0$, $m = 0$으로 두고 $u - v$에 보조 사실을 쓴다.

**3의 증명.** $u - v$와 $v - u$에 $\kappa = 0$, $m = \eta$로 두고 보조 사실을 쓴다. $\eta = 0$이면 둘째 문장이다.

**4의 증명.** $u_1(x, t) = u(x, t) - Mt$와 $u_2(x, t) = -u(x, t) - Mt$는 $G$에서 $Lu_1 = Lu - M \le 0$, $Lu_2 = -Lu - M \le 0$이고, $Mt \ge 0$이므로 $\Gamma$에서 $\beta$ 이하이다. $\kappa = 0$, $m = \beta$로 두고 보조 사실을 쓰면 $Q$에서 $\pm u(x, t) - Mt \le \beta$이다.

**5의 증명.** (i) $x$에서의 값이 $u(x, 0)$인 함수는 연속인 $2\pi$-주기 실함수이므로 주기함수의 (6)에 의해 실수 $x_0$이 있어 모든 $x$에서 $u(x, 0) \le u(x_0, 0)$이다. (나)에서 $\kappa = 0$, $m = u(x_0, 0)$으로 두고 보조 사실을 쓰면 앞 문장이고, $-u$에 쓰면 뒤 문장이다. (ii) $u - v$와 $v - u$에 (나)에서 $\kappa = 0$, $m = \eta$로 두고 보조 사실을 쓴다.

**6의 증명.** (i) (가)에서 보조 사실 그대로이다. (ii) $\Gamma$는 공집합이 아니므로 $\eta \ge 0$이다. $u$와 $-u$에 (i)을 $m = \eta$로 쓴다.
:::

## 예시와 반례

:::example[x² + 2t 의 최댓값과 최솟값의 자리]
$a = -1$, $b = 1$, $T = 1$이고 $u(x, t) = x^2 + 2t$라 합시다. $\partial_2 u = 2 = \partial_1\partial_1 u$이므로 $u$는 열방정식의 해입니다. $Q$ 위의 최댓값 $3$은 $(-1, 1)$과 $(1, 1)$에서, 최솟값 $0$은 $(0, 0)$에서 나옵니다. 앞의 두 점은 옆변의 점이고 뒤의 점은 아랫변의 점이므로 모두 포물 경계에 있습니다. 윗변의 가운데 점 $(0, 1)$에서의 값은 $2$입니다.
:::

:::example[더해지는 열이 만드는 만큼만 커지는 온도]
$u(x, t) = \sin x + t$는 $x$에 대하여 $2\pi$-주기이고, $\partial_2 u - \partial_1\partial_1 u = 1 + \sin x$입니다. $[0, \pi] \times [0, T]$에서 보면 $|Lu| \le 2$이고, 옆변에서 $u = t \le T$, 아랫변에서 $u = \sin x \le 1$입니다. (4)는 $|u(x, t)| \le \max\{1, T\} + 2t$라고 말하고, 실제 값은 $1 + t$ 이하입니다.
:::

:::counterexample[아랫변의 안쪽에서만 나오는 최댓값]
$a = -1$, $b = 1$이고 $u(x, t) = -x^2 - 2t$라 합시다. $u$는 열방정식의 해이고 최댓값 $0$은 $(0, 0)$에서만 나옵니다. 옆변에서는 $u \le -1$입니다. 그래서 (1)의 $\Gamma$를 두 옆변만으로 줄일 수 없습니다. 처음 온도는 결론에서 뺄 수 없는 자료입니다.
:::

:::counterexample[0차항이 있고 m 이 음수일 때]
$a = 0$, $b = 1$, $T = 1$이고 $u(x, t) = -2 + t\,x(1 - x)$, $\kappa = 2$라 합시다. $0 < x < 1$, $0 < t < 1$에서
$$
\begin{aligned}
Lu &= x(1 - x) + 2t \le \frac{1}{4} + 2, \\
\kappa u &\le -4 + \frac{1}{2}
\end{aligned}
$$
이므로 $Lu + \kappa u \le -\frac{5}{4}$입니다. $\Gamma$에서는 $u = -2$인데 $u(1/2, 1/2) = -15/8 > -2$입니다. 그러므로 (6)의 (i)에서 $m \ge 0$이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[윗변 t = T 에서 방정식을 요구하지 않아도 되는 까닭은 무엇인가?]
$0 < T' < T$인 $T'$마다 $t \le T'$인 부분에서 결론을 얻고, $u$가 $t = T$까지 연속이라는 것으로 $T'$을 $T$로 보내기 때문입니다. 자른 직사각형의 윗변 $t = T'$은 $0 < t < T$ 안에 있어 편도함수를 쓸 수 있습니다. 그 점에서도 바로 앞 시각과 견주면 $\partial_2 u \ge \varepsilon$을 얻습니다.
:::

:::check[(1)은 해가 안쪽에서 최댓값을 가질 수 없다는 말인가?]
아닙니다. 상수함수는 열방정식의 해이고 모든 점에서 최댓값을 가집니다. (1)이 말하는 것은 최댓값을 가지는 점이 포물 경계에도 있다는 것입니다. 그래서 "약한"이라는 말을 붙입니다.
:::
