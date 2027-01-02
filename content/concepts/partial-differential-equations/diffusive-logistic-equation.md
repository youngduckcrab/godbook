---
title: 확산이 있는 로지스틱 방정식
title_en: The Diffusive Logistic Equation
aliases: [확산 로지스틱 방정식, 로지스틱 반응확산 방정식, diffusive logistic equation, persistence threshold]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B40", "35J61", "92D25"]
level: grad
summary: "로지스틱 꼴의 반응항과 0 인 경계값을 가진 방정식에서, 성장률이 영역의 첫째 디리클레 고윳값 이하이면 모든 해가 사라지고 그보다 크면 하나뿐인 양의 정상해로 간다는 것을 증명한다. 정상해는 영역과 성장률이 커지면 커지고, 문턱 가까이에서 그 크기는 문턱을 넘은 정도에 비례하는 수로 눌린다."
requires: [reaction-diffusion-equation, monotone-flow-to-steady-states, time-map-for-steady-states, reaction-diffusion-on-bounded-domains, comparison-on-space-time-regions, boundary-continuity-by-barriers, dirichlet-eigenvalues-of-a-bounded-open-set, first-dirichlet-eigenfunction, smoothness-of-eigenfunctions, bounds-for-dirichlet-eigenfunctions, dirichlet-heat-kernel-of-a-domain, classical-and-weak-solutions, weak-solution-of-the-dirichlet-problem, l2-space-of-an-open-set, integral-on-an-open-set, sard-theorem-in-rn, bounded-domain-with-smooth-boundary, min-max-and-domain-monotonicity, square-integrable-functions-on-an-open-set, heat-kernel-on-rn, second-derivative-test, connected-space, convex-set, classical-solvability-of-the-poisson-problem, continuously-differentiable, open-set-in-metric-space]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Stability of the zero steady state (p.71)"
    checked: original
    note: "출처는 구간에서 f(0) = 0 일 때 선형화 고윳값의 부호로 0 의 안정성을 정하고, 짧은 구간에서는 경계조건이 0 을 안정하게 한다고 적는다. 여기서는 로지스틱 꼴의 반응항에서 모든 처음 값의 끝을 정한다. 진술 (1)–(5)와 증명은 이 사이트에서 썼다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "Section 2, Proof of Proposition 2.1 (p.4)"
    checked: original
    note: "1 과 처음 값의 상한 가운데 큰 수가 윗해라는 것을 쓴다는 점이 같다. 출처의 공간은 실수 전체이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[connected-space|연결]] [[open-set-in-metric-space|열린집합]]이고 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. $f : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하고
$$
\begin{gathered}
f(0) = f(1) = 0, \\
f(s) < 0 \quad (s > 1)
\end{gathered}
$$
이며 $(0, 1]$에서 $f(s)/s$는 순감소한다고 하자. $r = f'(0)$으로 둔다. 그러면 $r > 0$이고 $0 < s < 1$에서 $f(s) > 0$이며 모든 $s > 0$에서 $f(s) < rs$이다. 본보기는 $f(s) = rs(1 - s)$이다.

경계값이 $0$인 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \operatorname{lap} u + f(u)$의 [[reaction-diffusion-on-bounded-domains|디리클레 문제]]를 본다. 정상해는 [[monotone-flow-to-steady-states|아랫해에서 출발한 해는 단조롭게 정상해로 간다]]의 문제 (D)의 것이고, $\Omega$의 모든 점에서 양수이면 **양의 정상해**라 한다. $\lambda_1 = \lambda_1(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|첫째 디리클레 고윳값]]이고, $U_1$은 $\int_\Omega U_1^2 = 1$인 양의 [[first-dirichlet-eigenfunction|첫째 고유함수]]이다.

다음이 성립한다.

1. (**사라짐**) $r \le \lambda_1$이면 $0$ 이상인 정상해는 $0$뿐이고, $u_0 \ge 0$인 모든 유계 연속 처음 값에서 해는 모든 시각에 있으며 $\overline{\Omega}$에서 고르게 $0$으로 간다.
2. (**살아남음**) $r > \lambda_1$이면 양의 정상해 $U$가 정확히 하나 있다. $0$ 이상인 정상해는 $0$과 $U$뿐이고 $\Omega$에서 $0 < U < 1$이다. $u_0 \ge 0$이고 $u_0 \ne 0$인 모든 유계 연속 처음 값에서 해는 모든 시각에 있으며 $\overline{\Omega}$에서 고르게 $U$로 간다.
3. (**단조성**)
   - (i) $\Omega' \subseteq \Omega$가 $\Omega$와 같은 가정을 만족하고 $r > \lambda_1(\Omega')$이면 $r > \lambda_1(\Omega)$이고, 두 영역의 양의 정상해 $U'$, $U$는 $\Omega'$에서 $U' \le U$이다. $\Omega' \ne \Omega$이면 $\Omega'$에서 $U' < U$이다.
   - (ii) $f_1$, $f_2$가 $f$와 같은 가정을 만족하고 $(0, 1)$에서 $f_1 < f_2$이며 $f_1'(0) > \lambda_1$이면, 저마다의 양의 정상해 $U^{(1)}$, $U^{(2)}$는 $\Omega$에서 $U^{(1)} < U^{(2)}$이다.
4. (**구간**) $\Omega = (0, L)$이라 하자. 양의 정상해가 있는 것은 정확히 $L > \pi/\sqrt{r}$일 때이다. $f$의 [[time-map-for-steady-states|길이 함수]] $\Lambda$는 $(0, 1)$에서 $(\pi/\sqrt{r}, \infty)$로 가는 순증가 전단사이고, $\max U$는 $\Lambda(m) = L$인 $m$이다.
5. (**문턱 가까이의 크기**) $f(s) = rs(1 - s)$이고 $r > \lambda_1$이라 하자. $\vartheta = 1 - \lambda_1/r$로 두면 $0 < \vartheta < 1$이고
   $$
   \begin{gathered}
   \vartheta\,\frac{U_1}{\max U_1} \le U, \\
   \int_\Omega U \le \vartheta\operatorname{vol}(\Omega), \\
   \max U \le \frac{e^r\operatorname{vol}(\Omega)}{(4\pi)^{n/2}}\,\vartheta
   \end{gathered}
   $$
   이다. 특히 $\vartheta \le \max U$이고, $r$가 $\lambda_1$로 내려가면 $\max U \to 0$이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded connected open set satisfying the exterior ball condition at every boundary point. Let $f : \mathbb{R} \to \mathbb{R}$ be continuously differentiable with $f(0) = f(1) = 0$ and $f(s) < 0$ for $s > 1$, and let $f(s)/s$ be strictly decreasing on $(0, 1]$. Put $r = f'(0)$. Then $r > 0$, $f(s) > 0$ for $0 < s < 1$, and $f(s) < rs$ for all $s > 0$. The model case is $f(s) = rs(1 - s)$.

Consider the Dirichlet problem for $\partial_tu = \operatorname{lap} u + f(u)$ with boundary values $0$. Steady states are those of problem (D) of the item on monotone flow; a steady state that is positive at every point of $\Omega$ is called a **positive steady state**. Let $\lambda_1 = \lambda_1(\Omega)$ be the first Dirichlet eigenvalue and $U_1$ the positive first eigenfunction with $\int_\Omega U_1^2 = 1$.

The following hold.

1. (**Extinction**) If $r \le \lambda_1$, then $0$ is the only nonnegative steady state, and for every bounded continuous initial datum $u_0 \ge 0$ the solution exists for all times and tends to $0$ uniformly on $\overline{\Omega}$.
2. (**Persistence**) If $r > \lambda_1$, there is exactly one positive steady state $U$. The only nonnegative steady states are $0$ and $U$, and $0 < U < 1$ in $\Omega$. For every bounded continuous initial datum $u_0 \ge 0$ with $u_0 \ne 0$ the solution exists for all times and tends to $U$ uniformly on $\overline{\Omega}$.
3. (**Monotonicity**)
   - (i) If $\Omega' \subseteq \Omega$ satisfies the same assumptions as $\Omega$ and $r > \lambda_1(\Omega')$, then $r > \lambda_1(\Omega)$, and the positive steady states $U'$, $U$ of the two domains satisfy $U' \le U$ in $\Omega'$. If $\Omega' \ne \Omega$, then $U' < U$ in $\Omega'$.
   - (ii) If $f_1$, $f_2$ satisfy the same assumptions as $f$, $f_1 < f_2$ on $(0, 1)$ and $f_1'(0) > \lambda_1$, then their positive steady states satisfy $U^{(1)} < U^{(2)}$ in $\Omega$.
4. (**Intervals**) Let $\Omega = (0, L)$. A positive steady state exists exactly when $L > \pi/\sqrt{r}$. The time map $\Lambda$ of $f$ is a strictly increasing bijection from $(0, 1)$ onto $(\pi/\sqrt{r}, \infty)$, and $\max U$ is the $m$ with $\Lambda(m) = L$.
5. (**Size near the threshold**) Let $f(s) = rs(1 - s)$ and $r > \lambda_1$, and put $\vartheta = 1 - \lambda_1/r$. Then $0 < \vartheta < 1$ and
   $$
   \begin{gathered}
   \vartheta\,\frac{U_1}{\max U_1} \le U, \\
   \int_\Omega U \le \vartheta\operatorname{vol}(\Omega), \\
   \max U \le \frac{e^r\operatorname{vol}(\Omega)}{(4\pi)^{n/2}}\,\vartheta .
   \end{gathered}
   $$
   In particular $\vartheta \le \max U$, and $\max U \to 0$ as $r$ decreases to $\lambda_1$.
:::

## 직관

섬 하나에 사는 생물을 생각합시다. 섬 안에서는 로지스틱 규칙으로 늘고, 바닷가에 닿은 개체는 모두 사라집니다. 개체가 적을 때 섬 안에서 늘어나는 빠르기는 $r$이고, 바닷가로 새어 나가는 빠르기는 섬의 모양이 정하는 수 $\lambda_1$입니다. $r$가 $\lambda_1$ 이하이면 새는 쪽이 이겨서 사라지고, 크면 살아남습니다. 섬이 클수록 $\lambda_1$이 작으므로 살아남기 쉽습니다.

로지스틱 규칙에는 한 가지가 더 들어 있습니다. 한 마리마다의 성장률 $f(s)/s$가 밀도와 함께 줄어든다는 것입니다. 그래서 가장 잘 자라는 때는 밀도가 아주 낮을 때이고, 그때에도 줄어든다면 언제나 줄어듭니다. 선형화한 방정식 하나가 모든 처음 값의 운명을 정하는 까닭이 이것입니다.

같은 성질이 정상해가 하나뿐이라는 것도 줍니다. 정상해 둘이 있어 하나가 다른 하나보다 크다면, 큰 쪽은 한 마리마다의 성장률이 모든 자리에서 더 작습니다. 그런데 두 해 모두 성장과 유출이 꼭 맞아야 하고, 유출의 비율은 영역이 정합니다. 두 조건은 함께 설 수 없습니다.

문턱을 겨우 넘었을 때의 정상해는 낮습니다. 본보기 $f(s) = rs(1 - s)$에서 (5)의 $\vartheta$는 문턱을 넘은 정도이고, 정상해의 평균은 $\vartheta$ 이하, 최댓값은 $\vartheta$ 이상입니다. 살아남는다는 것과 많이 산다는 것은 다른 말입니다.

## 증명

:::idea
아랫해와 윗해 사이에서 해를 끼운다. 윗해는 큰 상수이다. 아랫해는 영역 안에 숨긴 조금 작은 영역의 첫째 고유함수로 만든다. 처음 값이 경계에서 아무리 작아도 안쪽의 콤팩트 집합에서는 금방 양의 하한을 갖기 때문이다. 정상해가 하나라는 것은 두 해를 서로에게 곱하여 적분하면 나온다.
:::

:::hint
(1)에서는 정상해의 방정식에 $U_1$을 곱하여 적분한다. $f(s) < rs$이므로 부호가 맞지 않는다.
:::

:::hint
(2)의 작은 영역은 $\{U_1 > c\}$이다. 사드 정리로 경계가 매끄러운 $c$를 고르고, $U_1 - c$의 레일리 몫이 $c \to 0$일 때 $\lambda_1$로 간다는 것을 본다.
:::

:::hint
(5)의 적분은 $U$ 자신을 곱한 등식과 $\lambda_1\int U^2 \le \int \lVert\operatorname{grad} U\rVert^2$에서 시작한다. 최댓값은 $U$가 시각 $1$ 동안의 열흐름의 $e^r$배 이하라는 것에서 나온다.
:::

:::proof
$f(s)/s$는 $(0, 1]$에서 순감소하고 $s = 1$에서 $0$이므로 $0 < s < 1$에서 양수이다. $s \to 0$일 때의 극한 $r$는 $(0, 1]$에서의 값보다 모두 크다. 그래서 $r > 0$이고 $0 < s \le 1$에서 $f(s) < rs$이며, $s > 1$에서는 $f(s) < 0 < rs$이다. 아래에서 "단조 흐름"은 아랫해에서 출발한 해는 단조롭게 정상해로 간다는 항목, "비교"는 [[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]]를 가리킨다.

**정상해의 적분.** $U$가 $0$ 이상인 정상해라 하자. $U$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며 $\operatorname{lap} U = -f(U)$는 유계이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $U$가 주는 [[l2-space-of-an-open-set|𝐋²(Ω)의 원소]] $J_\Omega U$는 $\mathbf{H}^1_0(\Omega)$에 들고 $-\operatorname{lap} U = f(U)$의 약한 해이다. [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)에 의해 $\mathbf{H}^1_0(\Omega)$의 모든 원소를 시험함수로 쓸 수 있다. $J_\Omega U_1$로 시험한 것과 $U_1$의 고유벡터의 식을 $J_\Omega U$로 시험한 것은 왼쪽이 같으므로
$$
\int_\Omega \bigl(f(U) - \lambda_1U\bigr)U_1 = 0 \quad (\mathrm{I})
$$
이다. $V$도 $0$ 이상인 정상해이면 서로를 시험함수로 써서
$$
\int_\Omega \bigl(f(U)V - f(V)U\bigr) = 0 \quad (\mathrm{J})
$$
이다. 여기서 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i), 곧 $0$ 이상인 연속함수의 적분이 $0$이면 그 함수가 $0$이라는 것을 거듭 쓴다.

**정상해의 크기.** $U$가 $0$ 이상인 정상해이면 $U \le 1$이다. 최댓값 $M > 1$을 $x_0$에서 갖는다면 $x_0 \in \Omega$이고 $\operatorname{lap} U(x_0) = -f(M) > 0$인데, [[second-derivative-test|이계도함수 판정법]]에 의해 최댓점에서는 $\operatorname{lap} U(x_0) \le 0$이므로 모순이다. 또 $U \ne 0$이면 $\Omega$에서 $0 < U < 1$이다. $0$, $U$, $1$은 모두 방정식의 고전적 해이고 $0 \le U \le 1$이며, $U$는 $0$도 아니고 경계값이 $0$이라 상수 $1$도 아니다. 비교의 (6)을 $0$과 $U$에, 또 $U$와 $1$에 쓰면 된다.

**1의 증명.** $r \le \lambda_1$이고 $U$가 $0$ 이상인 정상해라 하자. $f(U) - \lambda_1U \le f(U) - rU \le 0$이고 $U > 0$인 점에서는 둘째 부등호가 엄격하다. $U_1 > 0$이므로 $(\mathrm{I})$에서 $U = 0$이다. $u_0 \ge 0$이 유계인 연속함수이면 $K = \max\{1, \sup u_0\}$으로 둔다. $f(K) \le 0$이므로 단조 흐름의 (4)의 (i)에 의해 $0$과 $K$는 경계조건에 맞는 정상 아랫해와 윗해이다. 그 사이의 정상해는 $0$뿐이므로 단조 흐름의 (3)에 의해 해는 고르게 $0$으로 간다.

**2의 증명.** $r > \lambda_1$이라 하자.

*작은 영역.* $m_1 = \int_\Omega U_1$이라 하자. $U_1$은 [[smoothness-of-eigenfunctions|매끄러운 함수]]이므로 [[sard-theorem-in-rn|사드 정리]]의 (3)에 의해 $0$에 얼마든지 가까운 양수 $c$가 있어 $U_1 = c$인 모든 점에서 $\operatorname{grad} U_1 \ne 0$이다. $0 < c < \max U_1$이고 $2cm_1 < 1$인 그런 $c$에 대하여 $\Omega_c = \{x \in \Omega : U_1(x) > c\}$라 하자. [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 (2)에 의해 $U_1$은 $\partial\Omega$에서 $0$인 연속함수로 늘어나므로 $\overline{\Omega_c} \subseteq \{U_1 \ge c\} \subseteq \Omega$이고, $\partial\Omega_c$에서 $U_1 = c$이다. $U_1 - c$가 [[bounded-domain-with-smooth-boundary|매끄러운 경계]]의 정의의 함수 $g$가 되므로 $\Omega_c$의 경계는 매끄럽고, 그 항목의 (4)에 의해 $\Omega_c$는 바깥 공 조건을 만족한다.

$\Omega_c$에서 $\varphi = U_1 - c$로 두면 $\varphi$는 $\partial\Omega_c$에서 $0$이고 $-\operatorname{lap}\varphi = \lambda_1U_1$이다. 앞에서처럼 $J_{\Omega_c}\varphi$는 $\mathbf{H}^1_0(\Omega_c)$에 드는 약한 해이고, 자기 자신으로 시험하면 그 레일리 몫은
$$
\begin{aligned}
&\lambda_1\,\frac{\int_{\Omega_c} U_1(U_1 - c)}{\int_{\Omega_c} (U_1 - c)^2} \\
&\quad = \lambda_1\Bigl(1 + \frac{c\int_{\Omega_c}(U_1 - c)}{\int_{\Omega_c}(U_1 - c)^2}\Bigr)
\end{aligned}
$$
이다. 분자의 적분은 $m_1$ 이하이다. $\Omega_c$에서 $(U_1 - c)^2 \ge U_1^2 - 2cU_1$이고 밖에서는 $U_1^2 - 2cU_1 \le 0$이므로 분모는 $1 - 2cm_1$ 이상이다. 유계 열린집합의 디리클레 고윳값의 (1)의 (ii)에 의해
$$
\lambda_1(\Omega_c) \le \lambda_1\Bigl(1 + \frac{cm_1}{1 - 2cm_1}\Bigr)
$$
이고, $c$를 충분히 작게 잡으면 오른쪽이 $r$보다 작다. 그런 $c$를 하나 고정한다.

*아랫해.* 단조 흐름의 (4)의 (ii)를 $\Omega' = \Omega_c$에 쓰면, $\Omega_c$에서 $\varepsilon E$이고 밖에서 $0$인 함수 $V_\varepsilon$가 작은 $\varepsilon > 0$에서 경계조건에 맞는 정상 아랫해이다. $E \ge 0$이고 $E \ne 0$이다.

*정상해의 유일성.* $U$가 $0$이 아닌 $0$ 이상의 정상해라 하자. 짝 $0$, $1$에 대한 단조 흐름의 $U_{\max}$를 $V$라 하면 $U \le 1$이므로 $U \le V$이고, $V$도 $0$이 아닌 정상해이다. $(\mathrm{J})$에서
$$
\int_\Omega UV\Bigl(\frac{f(U)}{U} - \frac{f(V)}{V}\Bigr) = 0
$$
인데 $0 < U \le V < 1$이므로 피적분함수는 $0$ 이상이고 $U < V$인 점에서 양수이다. 그러므로 $U = V$이다. 곧 $0$이 아닌 $0$ 이상의 정상해는 많아야 하나이고, 있으면 $0$과 $1$ 사이의 양의 정상해이다.

*수렴과 존재.* $u_0 \ge 0$이 유계인 연속함수이고 $u_0 \ne 0$이라 하자. $K = \max\{1, \sup u_0\}$이면 $0 \le u \le K$이고 해는 모든 시각에서 있다. 비교의 (6)을 $0$과 $u$에 쓰면 $\Omega$에서 $u(\cdot, 1) > 0$이다. $\overline{\Omega_c}$는 $\Omega$의 콤팩트 부분집합이므로 거기서 $u(\cdot, 1)$은 양의 최솟값을 갖고, $\varepsilon$이 작으면 $V_\varepsilon \le u(\cdot, 1) \le K$이다. 짝 $V_\varepsilon$, $K$에 대한 $U_{\min}$과 $U_{\max}$는 $V_\varepsilon$ 이상이므로 $0$이 아닌 정상해이고, 방금 보인 유일성에 의해 둘은 같다. 이것이 양의 정상해 $U$이고, 단조 흐름의 (3)에 의해 $u$는 고르게 $U$로 간다. $u_0 = 1$에 이 논증을 쓰면 $U$가 있다는 것이 나온다.

**3의 증명.** (i) [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)에 의해 $\lambda_1(\Omega) \le \lambda_1(\Omega') < r$이다. $\Omega'$에서 $U'$, 밖에서 $0$인 함수는 비교의 (3)에 의해 $\Omega$의 아랫해이고 $1$ 이하이다. 이 함수와 $1$의 짝에 대한 $U_{\min}$은 $0$이 아닌 정상해이므로 $U$이고, $U' \le U$이다. $\Omega' \ne \Omega$이면 $\Omega$가 연결이므로 $\partial\Omega'$에 $\Omega$의 점 $p$가 있다. $U'(p) = 0 < U(p)$이므로 $p$ 가까이의 $\Omega'$의 점에서 $U' < U$이고, $\Omega'$에서 비교의 (6)을 쓰면 모든 점에서 $U' < U$이다.

(ii) $f_1'(0) \le f_2'(0)$이므로 $U^{(2)}$가 있다. $\operatorname{lap} U^{(1)} + f_2(U^{(1)}) = (f_2 - f_1)(U^{(1)}) > 0$이므로 $U^{(1)}$은 $f_2$의 방정식의 고전적인 아랫해이다. 이것과 $1$의 짝에서 $U^{(1)} \le U^{(2)}$이다. 둘이 같으면 $f_1(U^{(1)}) = f_2(U^{(1)})$이 되어 $0 < U^{(1)} < 1$에 어긋난다. 그러므로 어떤 점에서 $U^{(1)} < U^{(2)}$이고, 비교의 (6)에 의해 모든 점에서 그렇다.

**4의 증명.** $\lambda_1 = (\pi/L)^2$이므로 앞의 말은 (1)과 (2)이다. $f$의 원시함수 $F$는 $[0, 1]$에서 순증가하고 $m \ge 1$이면 $f(m) \le 0$이므로 허용되는 높이의 집합은 $(0, 1)$이다. 길이 함수로 정상해 세기의 (2), (3)의 (i), (4)의 (i), (5)에 의해 $\Lambda$는 연속이고 순증가이며 $m \to 0$일 때 $\pi/\sqrt{r}$로, $m \to 1$일 때 $\infty$로 간다. 그 항목의 (1)에 의해 $\Lambda(\max U) = L$이다.

**5의 증명.** $V = \vartheta U_1/\max U_1$이면 $0 \le V \le \vartheta$이고
$$
\begin{aligned}
&\operatorname{lap} V + rV(1 - V) \\
&\quad = rV(\vartheta - V) \ge 0
\end{aligned}
$$
이다. $V$와 $1$의 짝에서 $V \le U$이다.

$-\operatorname{lap} U = rU - rU^2$을 $U$로 시험하고 레일리 몫의 최솟값이 $\lambda_1$이라는 것을 쓰면 $\lambda_1\int U^2 \le r\int U^2 - r\int U^3$, 곧 $\int U^3 \le \vartheta\int U^2$이다. 적분은 모두 $\Omega$ 위의 것이다. [[square-integrable-functions-on-an-open-set|코시–슈바르츠 부등식]]을 두 번 쓰면
$$
\begin{aligned}
&\Bigl(\int U^2\Bigr)^2 \le \int U\int U^3 \\
&\qquad \le \vartheta\int U\int U^2, \\
&\Bigl(\int U\Bigr)^2 \le \operatorname{vol}(\Omega)\int U^2 \\
&\qquad \le \vartheta\operatorname{vol}(\Omega)\int U
\end{aligned}
$$
이고, 마지막에서 $\int U \le \vartheta\operatorname{vol}(\Omega)$이다.

$w(x, t) = e^{rt}(\mathsf{H}^\Omega_tU)(x)$로 두자. 반응확산 방정식의 디리클레 문제의 (1)에 의해 $w$는 $0$ 이상이고 $\overline{\Omega} \times [0, 1]$의 연속함수로 늘어나며 $\partial\Omega$에서 $0$이고 $\partial_tw = \operatorname{lap} w + rw \ge \operatorname{lap} w + f(w)$이다. 비교의 (4)를 $U$와 $w$에 쓰면 $U \le w(\cdot, 1)$이다. [[dirichlet-heat-kernel-of-a-domain|영역의 열핵]]의 (4)에 의해 $p_\Omega(x, y, 1)$은 [[heat-kernel-on-rn|전체 공간의 열핵]]의 값 이하이고 그것은 $(4\pi)^{-n/2}$ 이하이므로
$$
U(x) \le \frac{e^r}{(4\pi)^{n/2}}\int_\Omega U
$$
이다. 적분의 부등식을 넣으면 셋째 부등식이 나온다. 첫째 부등식에서 $\max U \ge \vartheta$이고, $r \to \lambda_1$이면 $\vartheta \to 0$이다.
:::

## 예시와 반례

:::example[한 변이 6 인 정사각형]
$n = 2$, $\Omega = (0, 6)^2$, $f(s) = s(1 - s)$라 합시다. $r = 1$이고
$$
\lambda_1 = 2\cdot\frac{\pi^2}{36} \approx 0.5483 < 1
$$
이므로 살아남습니다. 문턱은 $2\pi^2/\ell^2 = 1$, 곧 한 변이 $\ell = \pi\sqrt{2} \approx 4.443$일 때입니다.

$\vartheta = 1 - \lambda_1 \approx 0.4517$이므로 정상해의 평균은 $0.452$ 이하이고 최댓값은 $0.452$ 이상입니다. 격자로 방정식을 풀어 보면 최댓값은 약 $0.599$, 평균은 약 $0.268$입니다. 넓은 땅에서라면 밀도가 $1$인 생물이 이 서식지에서는 평균하여 그 $27\%$만 산다는 뜻입니다. 서식지의 넓이에 밀도를 곱해 개체 수를 어림하면 네 배 가까이 틀립니다.
:::

:::example[길이 5 인 구간에 떨어뜨린 한 줌]
$\Omega = (0, 5)$이고 $f(s) = s(1 - s)$이면 $\lambda_1 = \pi^2/25 \approx 0.395 < 1$입니다. (4)에 의해 정상해의 최댓값은 $\Lambda(m) = 5$인 $m \approx 0.69897$입니다. 처음에 $x = 1$ 근처에 높이 $0.01$인 작은 언덕만 두고 해를 계산하면 시각 $60$에 최댓값이 $0.69897$이 됩니다. 처음 언덕의 자리도 높이도 끝에는 흔적을 남기지 않습니다. 평균은 약 $0.466$으로 $\vartheta \approx 0.605$보다 작습니다.
:::

:::counterexample[한 마리마다의 성장률이 처음에 늘어나면 문턱 아래에서도 산다]
$f(s) = s(1 - s)(1 + 5s)$이면 $f(s)/s$가 $0$ 가까이에서 늘어나므로 가정에 어긋납니다. $f'(0) = 1$입니다. $\Omega = (0, 2.8)$이면 $\lambda_1 = \pi^2/2.8^2 \approx 1.259 > 1$이지만, 길이 함수를 계산하면 $\Lambda(m) = 2.8$인 $m$이 $0.0843$과 $0.8113$ 둘입니다. 그러므로 양의 정상해가 둘이나 있습니다. 선형화한 방정식은 낮은 밀도에서 사라진다고 말하지만, 높은 밀도에서 시작하면 사라지지 않을 수 있습니다.
:::

:::counterexample[영역이 이어져 있지 않으면 하나가 아니다]
$\Omega = (0, 5) \cup (6, 11)$이고 $f(s) = s(1 - s)$라 합시다. 두 조각은 서로 영향을 주지 않습니다. 길이 $5$인 구간의 양의 정상해를 한쪽에만 놓고 다른 쪽을 $0$으로 둔 것도 정상해이므로 $0$ 이상인 정상해는 넷입니다. 왼쪽 섬에만 생물을 풀면 오른쪽 섬은 영영 비어 있습니다. 연결이라는 가정은 양수인 값이 온 영역으로 번진다는 데 쓰입니다.
:::

## 확인 질문

:::check[성장률이 한 해에 0.5, 확산계수가 한 해에 2 km² 인 동물이 정사각형 보호 구역에 삽니다. 구역 밖에서는 살지 못합니다. 한 변이 몇 km 보다 길어야 살아남습니까?]
방정식은 $\partial_tu = 2\operatorname{lap} u + 0.5\,u(1 - u)$입니다. 시각을 $\tau = 2t$로 바꾸면 확산계수는 $1$, 성장률은 $0.25$가 됩니다. 한 변이 $\ell$이면 $\lambda_1 = 2\pi^2/\ell^2$이고, 살아남는 조건은 $2\pi^2/\ell^2 < 0.25$, 곧 $\ell > \pi\sqrt{8} \approx 8.89$입니다. 약 $8.9$ km 보다 길어야 합니다. 정사각형은 [[convex-set|볼록집합]]이므로 바깥 공 조건을 만족합니다([[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)).
:::

:::check[f(s) = rs(1 − s²) 에도 (1)과 (2)를 쓸 수 있습니까? f(s) = rs²(1 − s) 에는 어떻습니까?]
앞의 것에는 쓸 수 있습니다. $f(s)/s = r(1 - s^2)$은 $(0, 1]$에서 순감소하고 $s > 1$에서 $f < 0$입니다. 뒤의 것에는 쓸 수 없습니다. $f(s)/s = rs(1 - s)$는 $[0, \frac{1}{2}]$에서 늘어나기 때문입니다. 뒤의 반응항은 $f'(0) = 0$이라서, 낮은 밀도에서는 영역이 아무리 커도 선형화한 방정식이 사라진다고 말합니다.
:::
