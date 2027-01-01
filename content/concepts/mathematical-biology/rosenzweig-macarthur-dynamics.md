---
title: 로젠즈바이그–맥아더 모형의 두 가지 움직임
title_en: The Two Kinds of Behaviour in the Rosenzweig–MacArthur Model
aliases: [로젠즈바이그-맥아더 모형의 전역 안정과 진동, 포식 모형의 주기해, 풍요의 역설, paradox of enrichment, global stability and periodic orbits in the Rosenzweig-MacArthur model]
kind: theorem
field: mathematical-biology
msc: ["92D25", "34C25", "34D23"]
level: undergrad
proof: full
summary: "로젠즈바이그–맥아더 모형에서 두 종이 함께 있는 평형점이 있을 때, 두 종이 모두 있는 해가 어디로 가는지를 정한다. 먹이의 환경 수용력이 어떤 값 이하이면 모든 해가 그 평형점으로 수렴하고, 그 값보다 크면 평형점이 아닌 모든 점에서 출발한 해가 주기해의 궤도로 다가간다."
requires: [set, subset, real-number-arithmetic, real-order-axioms, order-properties-of-reals, derivative, derivative-and-monotonicity, natural-logarithm, real-power, limits-of-monotone-functions, continuity-of-maps-into-rn, open-set-in-metric-space, partial-derivative, rules-for-k-times-continuously-differentiable-maps, equilibrium-and-stability, flow-of-an-autonomous-system, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, derivative-along-solutions, lyapunov-stability-theorem, lasalle-invariance-principle, lotka-volterra-system, poincare-bendixson-theorem, generalized-poincare-bendixson-theorem, population-equation-in-product-form, rosenzweig-macarthur-model]
sources:
  - ref: dalziel-et-al-predator-prey
    loc: "4절 첫 문단 (p.17), Theorem 5 (p.18)와 풍요의 역설 (p.19), 2절 Theorem 2 의 증명 (pp.7–8)"
    checked: original
    note: "Theorem 5 가 이 모형의 결과를 K > 1/(sh), 곧 이 항목의 기호로 κ > 1 일 때에 요약한다. N̄_max ≤ N* 이면 함께 있는 평형점이 전역 점근 안정이라는 것이 이 항목의 (2)이고, N* < N̄_max 이면 안정한 극한 순환이 하나뿐이며 평형점이 아닌 모든 해를 끌어당긴다고 적는다. 이 항목의 (3)은 그보다 약하다. 해마다 ω-극한집합이 주기해의 궤도라는 것만 증명하고 궤도가 하나뿐인지는 말하지 않는다. 출처는 Theorem 5 의 증명을 다른 문헌에 맡긴다. 이 항목의 증명은 이 사이트가 썼다. 출처는 비슷한 모형의 Theorem 2 에서 주기해가 없다는 것을 벤딕손–뒬락 판정법으로 보이고 푸앵카레–벤딕손 정리로 수렴을 얻는다. 이 항목은 (2)를 랴푸노프 함수로 보인다. 예시 '환경 수용력이 커질 때의 세 구간'은 19쪽의 풍요의 역설과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 확인 질문과 직관의 빠진 가정을 고치고 평형점·유계 계산을 기호로 맞추었다. 지휘자가 대각합, 랴푸노프 함수의 도함수와 두 종의 판정을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\kappa$, $m$, $d$는 $d(1 + \kappa) < m\kappa$인 양수이고, $x' = f(x)$는 [[rosenzweig-macarthur-model|로젠즈바이그–맥아더 모형]]이다. $U$, $\varphi_x = (u, v)$, $D$, 그리고
$$
\begin{aligned}
\lambda &= \frac{d}{m - d}, \qquad \sigma = \frac{\kappa - 1}{2}, \\
x^* &= \Bigl(\lambda,\ (1 + \lambda)\Bigl(1 - \frac{\lambda}{\kappa}\Bigr)\Bigr)
\end{aligned}
$$
는 그 항목의 것이다. 그 항목의 (2)에 의해 $x^*$는 $D$에 든 하나뿐인 평형점이다. 점근 안정, 불안정, 수렴은 [[equilibrium-and-stability|평형점과 점근 안정]], $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]], 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 주기해의 궤도는 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]], 해를 따른 도함수 $V_f$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]], $h_\lambda(s) = s - \lambda - \lambda\ln(s/\lambda)$는 [[lotka-volterra-system|로트카–볼테라 방정식]]의 것이다. 다음이 성립한다.

1. (포식자는 사라지지 않는다) $x \in D$이면 $\omega_f(x)$는 공집합이 아닌 콤팩트 집합이고 $\omega_f(x) \cap D \ne \emptyset$이다. 따라서 $v(t)$는 $t$가 $\infty$로 갈 때 $0$으로 수렴하지 않는다.
2. (모두 평형점으로) $\lambda \ge \sigma$, 곧 $\kappa \le 2\lambda + 1$이라 하자.
   - (i) $\theta = \dfrac{2\lambda}{\kappa(m - d)}$라 하고, $x \in D$에서
     $$
     \begin{aligned}
     V(x) &= (m - d)\,x_2^{\theta}\,h_\lambda(x_1) \\
     &\quad + \frac{x_2^{\theta + 1} - (x^*_2)^{\theta + 1}}{\theta + 1} \\
     &\quad - x^*_2\,\frac{x_2^{\theta} - (x^*_2)^{\theta}}{\theta}
     \end{aligned}
     $$
     라 하자. $V$는 $D$에서 $x^*$의 [[lyapunov-stability-theorem|랴푸노프 함수]]이고, $x \in D$에서 $V_f(x) = 0$인 것은 정확히 $x_1 = \lambda$일 때이다.
   - (ii) $x^*$는 점근 안정이고, 모든 $x \in D$에서 $\varphi_x(t)$는 $t$가 $\infty$로 갈 때 $x^*$로 수렴한다. 따라서 $x \in D$이면 $\varphi_x$는 주기해가 아니다.
3. (모두 주기해의 궤도로) $\lambda < \sigma$, 곧 $2\lambda + 1 < \kappa$라 하자. $x^*$는 불안정이고, $x \ne x^*$인 모든 $x \in D$에서 $\omega_f(x)$는 $D$에 포함된 주기해의 궤도이다. 특히 $D$에 주기해의 궤도가 적어도 하나 있다.

(3)은 $x$에 따라 다른 궤도가 나오는지를 말하지 않는다.
:::

:::english
Let $\kappa$, $m$, $d$ be positive with $d(1 + \kappa) < m\kappa$, and let $x' = f(x)$ be the Rosenzweig–MacArthur model. $U$, $\varphi_x = (u, v)$, $D$ and
$$
\begin{aligned}
\lambda &= \frac{d}{m - d}, \qquad \sigma = \frac{\kappa - 1}{2}, \\
x^* &= \Bigl(\lambda,\ (1 + \lambda)\Bigl(1 - \frac{\lambda}{\kappa}\Bigr)\Bigr)
\end{aligned}
$$
are those of the entry on that model. By (2) of that entry, $x^*$ is the only equilibrium point in $D$. Asymptotic stability, instability and convergence are those of the entry on equilibrium points and asymptotic stability, $\omega_f(x)$ is the ω-limit set, periodic solutions are those of the entry on orbits and periodic solutions, orbits of periodic solutions are those of the Poincaré–Bendixson theorem, the derivative along solutions $V_f$ is that of the entry on the derivative along solutions and first integrals, and $h_\lambda(s) = s - \lambda - \lambda\ln(s/\lambda)$ is that of the entry on the Lotka–Volterra system. Then the following hold.

1. (The predator does not disappear) If $x \in D$, then $\omega_f(x)$ is a nonempty compact set and $\omega_f(x) \cap D \ne \emptyset$. Hence $v(t)$ does not converge to $0$ as $t$ tends to $\infty$.
2. (Everything goes to the equilibrium) Let $\lambda \ge \sigma$, that is, $\kappa \le 2\lambda + 1$.
   - (i) Put $\theta = \dfrac{2\lambda}{\kappa(m - d)}$, and for $x \in D$ let
     $$
     \begin{aligned}
     V(x) &= (m - d)\,x_2^{\theta}\,h_\lambda(x_1) \\
     &\quad + \frac{x_2^{\theta + 1} - (x^*_2)^{\theta + 1}}{\theta + 1} \\
     &\quad - x^*_2\,\frac{x_2^{\theta} - (x^*_2)^{\theta}}{\theta}.
     \end{aligned}
     $$
     Then $V$ is a Lyapunov function of $x^*$ on $D$, and for $x \in D$ we have $V_f(x) = 0$ exactly when $x_1 = \lambda$.
   - (ii) $x^*$ is asymptotically stable, and for every $x \in D$, $\varphi_x(t)$ converges to $x^*$ as $t$ tends to $\infty$. Hence $\varphi_x$ is not a periodic solution if $x \in D$.
3. (Everything goes to orbits of periodic solutions) Let $\lambda < \sigma$, that is, $2\lambda + 1 < \kappa$. Then $x^*$ is unstable, and for every $x \in D$ with $x \ne x^*$, $\omega_f(x)$ is the orbit of a periodic solution and is contained in $D$. In particular $D$ contains at least one orbit of a periodic solution.

(3) does not say whether different $x$ give different orbits.
:::

## 직관

포식자가 버틸 수 있을 만큼 $\kappa$가 크면 두 종은 함께 남습니다. 남는 모습이 두 가지입니다. $\kappa$가 $2\lambda + 1$ 이하이면 두 수가 일정한 값으로 잦아들고, 그보다 크면 잦아들지 않고 오르내림을 되풀이하는 모양에 다가갑니다. 먹이의 환경 수용력을 키우면 평형이 튼튼해질 것 같지만 식은 반대로 답합니다. 이 현상을 **풍요의 역설**(paradox of enrichment)이라 부릅니다. 이름은 이 방정식에서 일어나는 일을 가리키고, 실제 생물이 그렇다는 주장이 아닙니다.

(3)의 논리는 "갈 곳이 그것밖에 없다"입니다. 해는 유계이므로 다가가는 곳이 있습니다. 포식자는 사라지지 않으니 축 위의 평형점으로는 가지 않습니다. 하나 남은 평형점 $x^*$는 주위의 해를 밀어냅니다. 평면에서 유계인 해가 다가가는 집합은, 평형점이 유한 개이면, 평형점 하나이거나 주기해의 궤도이거나 평형점들을 해가 이어 놓은 집합입니다. 앞의 두 사실이 첫째와 셋째를 막으므로 주기해의 궤도만 남습니다. 이 논리는 궤도가 있다는 것을 말해 주지만 몇 개인지는 말해 주지 않습니다.

(2)에서는 로트카–볼테라 방정식의 제일적분을 고쳐 씁니다. 그 제일적분은 $h_\lambda(x_1)$과 $x_2$만의 함수를 더한 꼴이었습니다. 여기서는 $h_\lambda(x_1)$에 $x_2$의 거듭제곱을 곱해 줍니다. 그 지수를 $\theta$로 고르면 $V_f$의 부호를 정하는 식이 $x_1$만의 함수가 되고, 그 값은 $x_1 \ne \lambda$이면 음수입니다. 경계의 경우 $\lambda = \sigma$에서는 선형화로 안정성을 알 수 없지만, 이 함수는 그때에도 쓸 수 있습니다.

## 증명

:::idea
포식자의 수가 $0$으로 간다면 해는 $(\kappa, 0)$으로 가야 하는데, 거기서는 포식자의 성장률이 양수이다. (2)는 $V$가 줄지 않는 점에서만 해가 머물 수 있다는 것으로, (3)은 푸앵카레–벤딕손 정리의 일반형이 말하는 세 경우에서 둘을 지우는 것으로 보인다.
:::

:::hint
$F(x_1) = (1 + x_1)(1 - x_1/\kappa)$라 하면 $f_1(x) = x_1(F(x_1) - x_2)/(1 + x_1)$이고 $f_2(x) = (m - d)x_2(x_1 - \lambda)/(1 + x_1)$이다. 두 식에 공통된 것은 무엇인가?
:::

:::hint
$k(s) = (s - \lambda)^2 - 2\lambda h_\lambda(s)$를 미분해 보라.
:::

:::hint
$\lambda < \sigma$일 때 $x^*$는 시각을 뒤집은 방정식의 안정인 평형점이다. 해가 $x^*$에 아주 가까이 갔다면, 거기서 시각을 거꾸로 돌려 출발점까지 돌아올 수 있는가?
:::

:::proof
로젠즈바이그–맥아더 모형을 "모형", [[population-equation-in-product-form|성장률이 곱해진 방정식]]을 "곱 꼴"이라 줄여 부른다. $g_2(x) = mx_1/(1 + x_1) - d$는 둘째 한 개체당 성장률이다. $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$라 하자.

**(1)** $x \in D$라 하자. 모형의 (1)의 (i)에 의해 $0 \le t$에서 $\varphi_x(t)$는 $Q$에 포함된 콤팩트 집합 $K$에 머문다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (2)에 의해 $\omega = \omega_f(x)$는 공집합이 아닌 콤팩트 집합이고 $\omega \subseteq K \subseteq Q$이며, $\omega$는 불변이다(ω-극한집합의 (3)).

$v(t)$가 $0$으로 수렴한다고 하자. 모형의 (1)의 (iii)에 의해 $\varphi_x(t)$는 $(\kappa, 0)$으로 수렴한다. 그런데 $d(1 + \kappa) < m\kappa$이므로 $0 < g_2(\kappa, 0)$이고, 곱 꼴의 (3)의 (ii)에 의해 이것은 불가능하다. $\omega$의 모든 점의 둘째 좌표가 $0$이면 콤팩트 집합에 머무는 해의 ω-극한집합의 (3)의 (i)을 열린집합 $\{y : |y_2| < \varepsilon\}$에 써서 $v(t)$가 $0$으로 수렴하게 되므로, $0 < y_2$인 $y \in \omega$가 있다. $y_1 = 0$이라 하면 모형의 (1)의 (ii)에 의해 모든 실수 $t$에서 $\varphi_y(t) = (0, y_2\exp(-dt))$이고, 이 값들은 모두 $\omega$에 들므로 $\omega$가 유계라는 것과 어긋난다. 따라서 $y \in D$이다.

**(2)** (i) [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)와 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 $V$는 $D$에서 연속미분가능하다. $V(x)$의 뒤의 두 항의 합을 $G(x_2)$라 하면 $G(x^*_2) = 0$이고 $G'(s) = s^{\theta - 1}(s - x^*_2)$이므로, $G$는 $0 < s \le x^*_2$에서 순감소하고 $x^*_2 \le s$에서 순증가한다. 따라서 $s \ne x^*_2$이면 $0 < G(s)$이다. 로트카–볼테라 방정식의 (1)의 (i)에 의해 $h_\lambda$는 $\lambda$에서만 $0$이고 나머지에서 양수이며, $m - d$는 양수이다. 그러므로 $V(x^*) = 0$이고 $x \ne x^*$인 $x \in D$에서 $0 < V(x)$이다.

$F(s) = (1 + s)(1 - s/\kappa)$라 하자. $d = \lambda(m - d)$이므로
$$
\begin{aligned}
f_1(x) &= \frac{x_1}{1 + x_1}\bigl(F(x_1) - x_2\bigr), \\
f_2(x) &= \frac{(m - d)x_2(x_1 - \lambda)}{1 + x_1}
\end{aligned}
$$
이고, $x^*_2 = F(\lambda)$이다. $h_\lambda'(s) = (s - \lambda)/s$이므로
$$
\begin{aligned}
\partial_1V(x) &= (m - d)x_2^{\theta}\,\frac{x_1 - \lambda}{x_1}, \\
\partial_2V(x) &= x_2^{\theta - 1}\bigl(\theta(m - d)h_\lambda(x_1) \\
&\qquad + x_2 - F(\lambda)\bigr)
\end{aligned}
$$
이다. $\theta(m - d) = 2\lambda/\kappa$이므로
$$
\begin{aligned}
V_f(x) &= \frac{(m - d)x_2^{\theta}(x_1 - \lambda)}{1 + x_1}\,E(x_1), \\
E(s) &= F(s) - F(\lambda) + \frac{2\lambda}{\kappa}h_\lambda(s)
\end{aligned}
$$
이다. $F(s) = 1 + (2\sigma s - s^2)/\kappa$이므로
$$
\begin{aligned}
&F(s) - F(\lambda) \\
&\quad = \frac{(s - \lambda)(2\sigma - s - \lambda)}{\kappa} \\
&\quad = -\frac{(s - \lambda)^2 + 2(\lambda - \sigma)(s - \lambda)}{\kappa}
\end{aligned}
$$
이다. $k(s) = (s - \lambda)^2 - 2\lambda h_\lambda(s)$라 하면
$$
\begin{aligned}
&-\kappa E(s) \\
&\quad = k(s) + 2(\lambda - \sigma)(s - \lambda)
\end{aligned}
$$
이다. $k(\lambda) = 0$이고
$$
\begin{aligned}
k'(s) &= 2(s - \lambda) - \frac{2\lambda(s - \lambda)}{s} \\
&= \frac{2(s - \lambda)^2}{s}
\end{aligned}
$$
이므로, $k$는 $0 < s \le \lambda$와 $\lambda \le s$에서 모두 순증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조증가이고, $\lambda$가 아닌 점에서 도함수가 양수이므로 상수인 구간이 없어 순증가이다). 곧 $s \ne \lambda$이면 $k(s)$의 부호는 $s - \lambda$의 부호와 같다. $0 \le \lambda - \sigma$이므로 $-\kappa E(s)$도 그렇다. 따라서 $x_1 \ne \lambda$이면 $(x_1 - \lambda)E(x_1) < 0$이고 $V_f(x) < 0$이며, $x_1 = \lambda$이면 $V_f(x) = 0$이다.

(ii) $Z = \{x \in D : x_1 = \lambda\}$라 하자. $z \in D$이고 모든 $t \in I_z$에서 $\varphi_z(t) \in Z$이면, $\varphi_z$의 첫 성분은 상수 $\lambda$이고 그 도함수 $\lambda(F(\lambda) - z_2)/(1 + \lambda)$는 시각 $0$에서 $0$이므로 $z_2 = F(\lambda) = x^*_2$, 곧 $z = x^*$이다. 이 사실을 (가)라 하자. (가)에 의해 $Z$에 포함된 불변집합은 $\emptyset$과 $\{x^*\}$뿐이므로, [[lasalle-invariance-principle|라살의 불변 원리]]의 (4)에 의해 $x^*$는 점근 안정이다.

$x \in D$라 하자. $D$는 불변이고 $V$는 $D$에서 $0$ 이상이며 $V_f \le 0$이므로, 해를 따른 도함수와 제일적분의 (3)에 의해 $V(\varphi_x(t))$는 $0 \le t$에서 단조감소이고 아래로 유계이다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)에 의해 이것은 어떤 실수 $\ell$로 수렴한다. (1)에 의해 $z \in \omega_f(x) \cap D$가 있다. $\omega_f(x)$와 $D$는 불변이므로 모든 $t \in I_z$에서 $\varphi_z(t) \in \omega_f(x) \cap D$이고, ω-극한집합의 (7)에 의해 $V(\varphi_z(t)) = \ell$이다. 따라서 $V_f(\varphi_z(t)) = 0$이고 (i)에 의해 $\varphi_z(t) \in Z$이다. (가)에 의해 $z = x^*$이다. 곧 $x^* \in \omega_f(x)$이고 $x^*$는 점근 안정이므로, [[generalized-poincare-bendixson-theorem|푸앵카레–벤딕손 정리의 일반형]]의 (3)에 의해 $\varphi_x(t)$는 $x^*$로 수렴한다.

$x \in D$이고 $\varphi_x$가 주기해이면 ω-극한집합의 (6)과 (5)에 의해 $x$의 궤도는 $\omega_f(x) = \{x^*\}$이고, $x = x^*$가 평형점이 되어 주기해의 정의와 어긋난다.

**(3)** $\lambda < \sigma$라 하자. $x^*$가 불안정인 것은 모형의 (3)이다. $x \in D$, $x \ne x^*$이고 $\omega = \omega_f(x)$라 하자.

먼저 $x^* \notin \omega$이다. 모형의 (3)에 의해 $x^*$는 $x' = -f(x)$의 안정인 평형점이다. $\varepsilon = \lVert x - x^* \rVert$은 양수이므로, 양수 $\delta$가 있어 $\lVert y - x^* \rVert < \delta$인 모든 $y \in U$에서 출발한 $x' = -f(x)$의 해는 $0$ 이상인 모든 시각에 $x^*$에서 $\varepsilon$보다 가까이 있다. $x^* \in \omega$라 하면 $0 \le t$이고 $y = \varphi_x(t)$가 $\lVert y - x^* \rVert < \delta$인 $t$가 있다. [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (2)와 (6)에 의해, $y$에서 출발한 $x' = -f(x)$의 해의 시각 $t$에서의 값은 $\varphi_y(-t) = x$이다. 그러면 $\lVert x - x^* \rVert < \varepsilon$이 되어 모순이다.

$\omega \subseteq Q$이고 모형의 (2)에 의해 $Q$의 평형점은 셋이므로, 푸앵카레–벤딕손 정리의 일반형의 (2)를 (1)의 $K$에 쓸 수 있다. 그 (가)와 (다)를 지운다. (1)에 의해 $z \in \omega \cap D$가 있다.

- (가)라 하자. $\omega = \{p\}$이고 $p$는 평형점이다. $z = p$는 $D$의 평형점이므로 $x^*$이고, $x^* \notin \omega$와 어긋난다.
- (다)라 하자. $x^* \notin \omega$이므로 $z$는 평형점이 아니고, $\omega_f(z) = \{p_+\}$인 평형점 $p_+ \in \omega$가 있다. $z \in D$이므로 (1)을 $z$에 쓰면 $\omega_f(z) \cap D \ne \emptyset$이다. 곧 $p_+ \in D$이고 $p_+ = x^*$이므로 $x^* \in \omega$가 되어 모순이다.

따라서 (나)가 성립하고 $\omega$는 주기해의 궤도이다. $\omega$는 $z \in D$의 궤도이고([[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (1)의 (i)) $D$는 불변이므로 $\omega \subseteq D$이다. $D$에는 $x^*$가 아닌 점이 있으므로 $D$에 포함된 주기해의 궤도가 적어도 하나 있다.
:::

## 예시와 반례

:::example[환경 수용력이 커질 때의 세 구간]
아래의 수는 모두 계산을 보이려고 만든 것입니다. $m = 2$, $d = 1$로 두고 $\kappa$만 바꾸면 $\lambda = 1$이고 $2\lambda + 1 = 3$입니다. $D$에서 출발한 해는 다음과 같습니다.

- $\kappa \le 1$이면 로젠즈바이그–맥아더 모형의 (4)에 의해 포식자의 수가 $0$으로 갑니다.
- $1 < \kappa \le 3$이면 (2)에 의해 $x^* = (1, 2 - 2/\kappa)$로 갑니다.
- $3 < \kappa$이면, $x^*$에서 출발한 해만 그대로 있고 나머지는 모두 (3)에 의해 주기해의 궤도로 다가갑니다.

$\kappa = 3$은 둘째 구간에 듭니다. 이때 $x^* = (1, 4/3)$이고 $[Df(x^*)]$의 대각합은 $0$입니다.
:::

:::example[경계 경우의 $V$]
$m = 2$, $d = 1$, $\kappa = 3$이면 $\theta = 2/3$이고 $\lambda - \sigma = 0$이므로
$$
\begin{aligned}
V_f(x) = &-\frac{x_2^{2/3}(x_1 - 1)}{3(1 + x_1)} \\
&\cdot \bigl((x_1 - 1)^2 - 2h_1(x_1)\bigr)
\end{aligned}
$$
입니다. $x_1$이 $1$에 가까울 때 $2h_1(x_1)$은 $(x_1 - 1)^2$에 아주 가까우므로 $V_f$는 $0$에 매우 가깝습니다. 예를 들어 $x_1 = 2$이면 괄호 안은 $1 - 2(1 - \ln 2) = 2\ln 2 - 1$로 약 $0.386$입니다.
:::

:::counterexample[축 위의 점]
(3)의 $D$를 $Q = \{x : 0 \le x_1,\ 0 \le x_2\}$로 바꿀 수 없습니다. $x = (1, 0)$이면 로젠즈바이그–맥아더 모형의 (1)의 (iii)에 의해 해는 $(\kappa, 0)$으로 수렴하고, $\omega_f(x) = \{(\kappa, 0)\}$은 주기해의 궤도가 아닙니다.
:::

## 확인 질문

:::check[$\lambda < \sigma$일 때 $D$의 점 $x \ne x^*$에서 출발한 해가 꼭 주기해인가?]
꼭 그렇지는 않습니다. (3)은 해가 다가가는 집합 $\omega_f(x)$가 주기해의 궤도라고 말할 뿐입니다. 예를 들어 $\kappa < x_1$인 $x \in D$에서 출발한 해는 주기해가 아닙니다. 로젠즈바이그–맥아더 모형의 (1)의 (i)에 의해 $u(t) \le \kappa + (x_1 - \kappa)\exp(-t)$이므로 $0 < t$에서 $u(t) < x_1$이고, 해는 $x$로 돌아오지 않습니다.
:::

:::check[(3)의 증명은 $\lambda = \sigma$일 때 어디에서 멈추는가?]
$x^* \notin \omega$를 보이는 데서 멈춥니다. 거기서는 $x^*$가 시각을 뒤집은 방정식의 안정인 평형점이라는 것을 쓰는데, 로젠즈바이그–맥아더 모형의 (3)은 그것을 $\lambda < \sigma$일 때만 말합니다. 실제로 $\lambda = \sigma$이면 (2)에 의해 모든 $x \in D$에서 $\omega_f(x) = \{x^*\}$입니다.
:::
