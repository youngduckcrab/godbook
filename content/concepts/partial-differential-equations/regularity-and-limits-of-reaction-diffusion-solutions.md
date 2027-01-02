---
title: 해의 매끄러움, 안쪽 추정, 해의 극한
title_en: "Regularity, Interior Estimates and Limits of Reaction–Diffusion Solutions"
aliases: [반응확산 방정식의 해의 매끄러움, 반응확산 방정식의 안쪽 추정, 반응확산 방정식의 해의 극한, interior estimates for semilinear heat equations, parabolic regularity, limits of solutions of reaction-diffusion equations]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35K58", "35B65", "35B45"]
level: grad
summary: 반응확산 방정식의 적분방정식의 해와 유계인 고전적 해는 같은 것이고, 해의 도함수는 과거 쪽 원기둥에서의 해의 크기만으로 눌린다. 그래서 유계인 해들이 점마다 수렴하면 기울기까지 콤팩트 집합마다 고르게 수렴하고 극한도 해이며, 해가 시간이 지나 점마다 수렴하는 곳은 정상해이다.
requires: [mild-solutions-of-reaction-diffusion-equations, reaction-diffusion-equation, heat-equation-in-n-variables, initial-value-problem-on-rn, inhomogeneous-heat-equation-on-rn, interior-regularity-for-the-heat-equation, uniqueness-for-the-heat-equation-on-rn, heat-kernel-on-rn, mollification-in-l2, parameter-integrals-over-open-sets, smooth-bump-functions, smooth-map-on-a-subset, square-integrable-functions-on-an-open-set, change-of-variables-on-open-sets, classical-and-weak-solutions, symmetry-of-mixed-partial-derivatives, uniform-convergence-and-derivative, derivative-limit-theorem, one-sided-derivative, mean-value-theorem, continuous-on-compact-is-uniformly-continuous, compact-space, open-set-in-metric-space, euclidean-metric-on-rn, error-function-and-step-data, chain-rule]
proof: full
sources:
  - ref: castillo-freire-loayza-abstract-semilinear-heat
    loc: "2절 Definition 1 (p.8), 식 (7)"
    checked: original
    note: "출처의 적분방정식 (7)은 이 항목이 출발점으로 삼는 식과 같은 꼴이다. 매끄러움과 안쪽 추정과 극한에 관한 (1)–(7)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. 국소 립시츠인 $f : \mathbb{R}^m \to \mathbb{R}^m$과 그 수 $\mathcal{L}_R$, 크기 $|y| = \max_i |y_i|$, 적분방정식의 해는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이고, $d_1, \dots, d_m > 0$이다. 방정식은 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (\ast)
$$
이고 $1 \le i \le m$이다. $m = 1$이고 $d_1 = 1$이면 $\partial_tu = \operatorname{lap} u + f(u)$이다.

**마지막 시각을 품는 집합.** $T$는 실수이거나 $\infty$이다. $\mathsf{E}_T = \{(x, t) \in \mathbb{R}^{n+1} : t \le T\}$라 하고 $\mathsf{E}_\infty = \mathbb{R}^{n+1}$로 둔다. $Q \subseteq \mathsf{E}_T$는 $\mathsf{E}_T$에서 [[open-set-in-metric-space|열린집합]]이고 $Q^\circ = \{(x, t) \in Q : t < T\}$이다. $Q^\circ$는 $\mathbb{R}^{n+1}$의 열린집합이다. 보기로 $\mathbb{R}^n \times (0, T]$가 이런 $Q$이다.

연속함수 $v : Q \to \mathbb{R}$에 대하여 모든 $i$, $j$에서 $\partial_jv$, $\partial_i\partial_jv$, $\partial_tv$가 $Q$의 모든 점에서 있고 $Q$에서 연속일 때 $v \in C^{2,1}(Q)$라 한다. $t = T$인 점에서 $\partial_tv$는 $t \le T$에서만 잡은 [[one-sided-derivative|한쪽 미분계수]]이다. $u_1, \dots, u_m \in C^{2,1}(Q)$이고 $(\ast)$가 $Q$의 모든 점에서 성립하면 $u$를 $Q$에서의 **고전적 해**(classical solution)라 한다. 점 $P_0 = (x_0, t_0)$과 $R > 0$에 대하여
$$
\begin{aligned}
Z_R(P_0) &= \{(x, t) : \lVert x - x_0 \rVert < R, \\
&\qquad t_0 - R^2 < t \le t_0\}
\end{aligned}
$$
를 **과거 쪽 원기둥**이라 한다. 콤팩트 집합마다 고르게 수렴한다는 것은 [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 것이다.

1. (**두 해는 같은 것이다**) $0 < T < \infty$라 하자.
   - (i) $[0, T]$에서의 적분방정식의 해는 $\mathbb{R}^n \times (0, T]$에서 고전적 해이다.
   - (ii) $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}^m$이 유계이고 연속이며 $\mathbb{R}^n \times (0, T)$에서 고전적 해이면, $u$는 $[0, T]$에서 처음 값이 $u(\cdot, 0)$인 적분방정식의 해이다.
2. (**안쪽 추정**) $n$과 $d_1, \dots, d_m$만으로 정해지는 실수 $C$가 있어 다음이 성립한다. $R, M > 0$이고 $u$가 $Z_{2R}(P_0)$에서 고전적 해이며 $|u| \le M$이라 하자. $|y| \le M$에서 $|f(y)|$의 최댓값을 $A$, $\mathcal{L} = \mathcal{L}_M$이라 하면 $Z_R(P_0)$에서 모든 $i$, $j$, $k$에 대하여
   $$
   \begin{aligned}
   &|\partial_ju_k| \le C\Bigl(\frac{M}{R} + RA\Bigr), \\
   &|\partial_i\partial_ju_k| \\
   &\quad \le C(1 + \mathcal{L}R^2)\Bigl(\frac{M}{R^2} + A\Bigr)
   \end{aligned}
   $$
   이다. $|\partial_tu_k|$도 둘째 줄의 오른쪽 이하이다.
3. (**해의 극한**) 자연수 $k$마다 $u^{(k)}$가 $Q$에서 고전적 해이고 $|u^{(k)}| \le M$이며, $Q$의 모든 점에서 $u^{(k)}$가 $u$로 수렴한다고 하자. 그러면 $u$는 $Q$에서 고전적 해이고, $u^{(k)}$와 모든 $\partial_ju^{(k)}$는 $Q$의 콤팩트 집합마다 $u$와 $\partial_ju$로 고르게 수렴한다.
4. (**긴 시간의 극한은 정상해이다**) $\Omega \subseteq \mathbb{R}^n$이 열린집합이고 $u$가 $\Omega \times (0, \infty)$에서 유계인 고전적 해이며, 모든 $x \in \Omega$에서 $t \to \infty$일 때 $u(x, t)$가 $U(x)$로 수렴한다고 하자. 그러면 $U$는 두 번 연속미분가능하고, $\Omega$에서 모든 $i$에 대하여
   $$
   d_i\operatorname{lap} U_i + f_i(U) = 0
   $$
   이다. $u(\cdot, t)$와 모든 $\partial_ju(\cdot, t)$는 $\Omega$의 콤팩트 집합마다 $U$와 $\partial_jU$로 고르게 수렴한다.
5. (**매끄러움**) $u$가 $Q$에서 고전적 해이고, $O \subseteq \mathbb{R}^m$이 $u(Q^\circ)$를 포함하는 열린집합이며 $f$가 $O$에서 [[smooth-map-on-a-subset|매끄러우면]], $u$는 $Q^\circ$에서 매끄럽다.
6. (**약한 해는 고전적 해이다**) $u : Q \to \mathbb{R}^m$이 연속이고 모든 $i$와 모든 시험함수 $\varphi \in C_c^\infty(Q^\circ)$에서
   $$
   \begin{aligned}
   &\int_{Q^\circ} \bigl(u_i\,(\partial_t\varphi + d_i\operatorname{lap}\varphi) \\
   &\qquad + f_i(u)\,\varphi\bigr) = 0
   \end{aligned}
   $$
   이면 $u$는 $Q$에서 고전적 해이다. 거꾸로 고전적 해는 이 식을 만족한다.
7. (**열원이 주어진 방정식**) $0 < T < \infty$, $d > 0$이고 $g : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이며 $|g| \le A$라 하자. $v_0 : \mathbb{R}^n \to \mathbb{R}$는 유계인 연속함수이고 $v(x, t) = (\mathsf{H}_{dt}v_0)(x) + \mathsf{W}^d[g](x, t)$이며 $|v| \le M$이라 하자. 아래의 $C$는 $n$과 $d$만으로 정해진다.
   - (i) 모든 $\varphi \in C_c^\infty(\mathbb{R}^n \times (0, T))$에서
     $$
     \begin{aligned}
     &\int_{\mathbb{R}^n \times (0, T)} \bigl(v\,(\partial_t\varphi + d\operatorname{lap}\varphi) \\
     &\qquad + g\varphi\bigr) = 0
     \end{aligned}
     $$
     이다. $v$를 $\mathsf{W}^d[g]$로 바꾸어도 그렇다.
   - (ii) 모든 $\partial_jv$가 $\mathbb{R}^n \times (0, T]$에서 있고 연속이며, $R > 0$이고 $R^2 \le t \le T$이면 $|\partial_jv(x, t)| \le C\bigl(\frac{M}{R} + RA\bigr)$이다.
   - (iii) $0 \le \tau < T$, $L \ge 0$이고 $\tau \le s \le T$인 모든 $s$에서 $|g(x, s) - g(y, s)| \le L\lVert x - y \rVert$이면, $v \in C^{2,1}(\mathbb{R}^n \times (\tau, T])$이고 그곳에서 $\partial_tv = d\operatorname{lap} v + g$이다. $R > 0$이고 $\tau + R^2 \le t \le T$이면 $(x, t)$에서 $|\partial_i\partial_jv|,\ |\partial_tv| \le C\bigl(\frac{M}{R^2} + A + LR\bigr)$이다.
:::

:::english
Let $n, m$ be natural numbers; points of $\mathbb{R}^{n+1}$ are written $(x, t)$. The locally Lipschitz $f : \mathbb{R}^m \to \mathbb{R}^m$ with its constants $\mathcal{L}_R$, the size $|y| = \max_i |y_i|$ and mild solutions are as in the item on mild solutions, and $d_1, \dots, d_m > 0$. The equation is $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$, $1 \le i \le m$ $(\ast)$.

**Sets containing their last time.** Let $T$ be a real number or $\infty$, $\mathsf{E}_T = \{(x, t) : t \le T\}$, $\mathsf{E}_\infty = \mathbb{R}^{n+1}$. Let $Q \subseteq \mathsf{E}_T$ be open in $\mathsf{E}_T$ and $Q^\circ = \{(x, t) \in Q : t < T\}$, an open subset of $\mathbb{R}^{n+1}$. A continuous $v : Q \to \mathbb{R}$ belongs to $C^{2,1}(Q)$ if all $\partial_jv$, $\partial_i\partial_jv$, $\partial_tv$ exist at every point of $Q$ and are continuous on $Q$; at points with $t = T$, $\partial_tv$ is the one-sided derivative taken from $t \le T$. If $u_1, \dots, u_m \in C^{2,1}(Q)$ and $(\ast)$ holds at every point of $Q$, then $u$ is a **classical solution** on $Q$. For $P_0 = (x_0, t_0)$ and $R > 0$ let $Z_R(P_0) = \{(x, t) : \lVert x - x_0 \rVert < R,\ t_0 - R^2 < t \le t_0\}$, the **past cylinder**.

1. (**The two notions agree**) Let $0 < T < \infty$. (i) A mild solution on $[0, T]$ is a classical solution on $\mathbb{R}^n \times (0, T]$. (ii) If $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}^m$ is bounded, continuous, and a classical solution on $\mathbb{R}^n \times (0, T)$, then it is the mild solution on $[0, T]$ with initial value $u(\cdot, 0)$.
2. (**Interior estimate**) There is a real $C$ determined by $n$ and $d_1, \dots, d_m$ alone such that the following holds. Let $R, M > 0$, let $u$ be a classical solution on $Z_{2R}(P_0)$ with $|u| \le M$, let $A$ be the maximum of $|f(y)|$ over $|y| \le M$, and $\mathcal{L} = \mathcal{L}_M$. Then on $Z_R(P_0)$, for all $i, j, k$, $|\partial_ju_k| \le C(\frac{M}{R} + RA)$ and $|\partial_i\partial_ju_k|, |\partial_tu_k| \le C(1 + \mathcal{L}R^2)(\frac{M}{R^2} + A)$.
3. (**Limits of solutions**) Let $u^{(k)}$ be classical solutions on $Q$ with $|u^{(k)}| \le M$, converging to $u$ at every point of $Q$. Then $u$ is a classical solution on $Q$, and $u^{(k)}$ and all $\partial_ju^{(k)}$ converge to $u$ and $\partial_ju$ uniformly on compact subsets of $Q$.
4. (**Long-time limits are steady states**) Let $\Omega \subseteq \mathbb{R}^n$ be open and $u$ a bounded classical solution on $\Omega \times (0, \infty)$ such that $u(x, t) \to U(x)$ as $t \to \infty$ for every $x \in \Omega$. Then $U$ is twice continuously differentiable and $d_i\operatorname{lap} U_i + f_i(U) = 0$ on $\Omega$; $u(\cdot, t)$ and all $\partial_ju(\cdot, t)$ converge to $U$ and $\partial_jU$ uniformly on compact subsets of $\Omega$.
5. (**Smoothness**) If $u$ is a classical solution on $Q$ and $f$ is smooth on an open set $O \subseteq \mathbb{R}^m$ containing $u(Q^\circ)$, then $u$ is smooth on $Q^\circ$.
6. (**Weak solutions are classical**) If $u : Q \to \mathbb{R}^m$ is continuous and $\int_{Q^\circ} (u_i(\partial_t\varphi + d_i\operatorname{lap}\varphi) + f_i(u)\varphi) = 0$ for all $i$ and all $\varphi \in C_c^\infty(Q^\circ)$, then $u$ is a classical solution on $Q$. Conversely, classical solutions satisfy this identity.
7. (**Equations with a given source**) Let $0 < T < \infty$, $d > 0$, let $g : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous with $|g| \le A$, $v_0 : \mathbb{R}^n \to \mathbb{R}$ bounded and continuous, $v(x, t) = (\mathsf{H}_{dt}v_0)(x) + \mathsf{W}^d[g](x, t)$ and $|v| \le M$. Below $C$ depends on $n$ and $d$ only. (i) $\int_{\mathbb{R}^n \times (0, T)} (v(\partial_t\varphi + d\operatorname{lap}\varphi) + g\varphi) = 0$ for all $\varphi \in C_c^\infty(\mathbb{R}^n \times (0, T))$, and the same holds with $v$ replaced by $\mathsf{W}^d[g]$. (ii) All $\partial_jv$ exist and are continuous on $\mathbb{R}^n \times (0, T]$, and $|\partial_jv(x, t)| \le C(\frac{M}{R} + RA)$ if $R > 0$ and $R^2 \le t \le T$. (iii) If $0 \le \tau < T$, $L \ge 0$ and $|g(x, s) - g(y, s)| \le L\lVert x - y \rVert$ for all $s$ with $\tau \le s \le T$, then $v \in C^{2,1}(\mathbb{R}^n \times (\tau, T])$ and $\partial_tv = d\operatorname{lap} v + g$ there. If $R > 0$ and $\tau + R^2 \le t \le T$, then $|\partial_i\partial_jv|, |\partial_tv| \le C(\frac{M}{R^2} + A + LR)$ at $(x, t)$.
:::

## 직관

적분방정식의 해는 연속이라는 것밖에 모르는 함수입니다. 그런데 열흐름은 무엇이든 매끄럽게 만듭니다. 이 힘을 두 번 빌리면 해가 정말로 방정식을 만족한다는 것을 알 수 있습니다.

첫 번째에는 $f(u)$를 연속인 열원으로만 봅니다. 연속인 열원이 만드는 온도는 공간으로 한 번 미분됩니다. 그러면 $u$가 한 번 미분되고, $f$가 립시츠이므로 $f(u)$는 이제 공간으로 립시츠인 열원입니다. 두 번째에는 이 더 나은 열원을 넣습니다. 립시츠인 열원이 만드는 온도는 두 번 미분되고 방정식을 만족합니다.

이 일은 한 점의 둘레에서만 해도 됩니다. 한 점의 둘레 밖에서 열원을 $0$으로 줄여 버리면, 원래의 해와 새 열원이 만든 온도의 차는 그 둘레에서 열원이 없는 열방정식의 해입니다. 이런 해는 도함수까지 크기로 눌린다는 것을 이미 압니다. 그래서 반응확산 방정식의 해도 크기만 알면 기울기와 이계 도함수까지 눌립니다.

도함수가 한꺼번에 눌린 함수들은 서로 비슷한 기울기를 가지므로, 몇 개의 점에서 가까우면 모든 점에서 가깝습니다. 점마다의 수렴이 고른 수렴으로 올라가는 까닭이 이것입니다.

## 증명

:::idea
원기둥에서 $u$를 잘라 낸 열원의 $\mathsf{W}$와 나머지로 나눈다. 나머지는 열방정식의 약한 해이므로 매끄럽고 크기로 눌린다. $\mathsf{W}$는 열원이 연속이면 한 번, 립시츠이면 두 번 미분된다. 이것을 두 번 되풀이하면 모든 주장이 나온다.
:::

:::hint
$g$가 연속이기만 하면 $\mathsf{W}[g]$가 방정식을 점마다 만족하는지는 알 수 없다. $g$를 공간으로 매끄럽게 한 함수로 어림하고 적분 꼴의 식에서 극한을 잡는다.
:::

:::hint
$|u| \le M$인 해의 기울기를 어림할 때 열원 $f(u)$의 크기는 $A$ 이하이다. 한 번 어림한 기울기로 $f(u)$의 립시츠 상수를 정하고, 더 작은 원기둥에서 다시 시작한다.
:::

:::proof
시험함수의 집합 $C_c^\infty(G)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. $G \subseteq \mathbb{R}^{n+1}$이 열린집합이고 $d > 0$이며 $v, g : G \to \mathbb{R}$가 연속일 때, 모든 $\varphi \in C_c^\infty(G)$에서
$$
\int_G \bigl(v\,(\partial_t\varphi + d\operatorname{lap}\varphi) + g\varphi\bigr) = 0
$$
이면 $v$가 $G$에서 $\partial_tv = d\operatorname{lap} v + g$의 **약한 해**라 하자. $v$가 이 방정식의 해이면 약한 해이고, $g$가 매끄럽고 $v$가 약한 해이면 $v$는 매끄러운 해이다. $d = 1$이면 [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (1)이고, 일반의 $d$는 $v(x, t/d)$와 $\frac{1}{d}g(x, t/d)$를 보면 된다([[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (3), [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)). $\mathsf{H}_t$, $\mathsf{W}^d$와 그 성질 (가)–(다)는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이다. 이 증명에서 $C$는 $n$과 $d_1, \dots, d_m$(보조정리에서는 $n$과 $d$)만으로 정해지는 수이고, 나올 때마다 달라도 된다.

**보조정리 1.** $S > 0$이고 $g : \mathbb{R}^n \times [0, S] \to \mathbb{R}$가 연속이며 $|g| \le A$이면, $\mathsf{W}^d[g]$는 $\mathbb{R}^n \times (0, S)$에서 $\partial_tv = d\operatorname{lap} v + g$의 약한 해이다.

적분방정식의 해의 (다)에 의해 $d = 1$이면 된다. $\varrho_\varepsilon$을 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 핵이라 하고
$$
\begin{aligned}
g_\varepsilon(x, s) &= \int_{\mathbb{R}^n} \varrho_\varepsilon(x - y)\,g(y, s)\,dy \\
&= \int_{\mathbb{R}^n} \varrho_\varepsilon(z)\,g(x - z, s)\,dz
\end{aligned}
$$
로 둔다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)–(3)에 의해 $g_\varepsilon$과 $x$에 대한 그 모든 편도함수는 $\mathbb{R}^n \times [0, S]$에서 연속이고, 둘째 줄의 식에서 $|g_\varepsilon| \le A$이며, 편도함수의 크기는 $A\int|\partial_\alpha\varrho_\varepsilon|$ 이하이다. [[inhomogeneous-heat-equation-on-rn|ℝⁿ 의 뒤아멜 원리]]의 (2)에 의해 $\mathsf{W}[g_\varepsilon]$은 열원이 $g_\varepsilon$인 해이고, 따라서 약한 해이다. $\varepsilon \to 0$으로 보내자. $|z| \le \varepsilon$ 밖에서 $\varrho_\varepsilon(z) = 0$이고 $g$는 콤팩트 집합에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 $g_\varepsilon \to g$는 $\mathbb{R}^n \times [0, S]$의 콤팩트 집합마다 고르다. $\rho > 0$, $a > 0$이라 하자. $\lVert x \rVert \le a$이고 $0 < \tau \le S$이면 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 (3)에 의해
$$
\begin{aligned}
&\bigl|\mathsf{H}_\tau\bigl(g_\varepsilon(\cdot, s) - g(\cdot, s)\bigr)(x)\bigr| \\
&\quad \le \sup_{\lVert y \rVert \le a + \rho} |g_\varepsilon(y, s) - g(y, s)| \\
&\qquad + 2A \cdot 2^{n/2}e^{-\rho^2/(8S)}
\end{aligned}
$$
이다. $\rho$를 크게 잡은 뒤 $\varepsilon$을 작게 하면 오른쪽은 $s$에 고르게 작아진다. 그래서 $\mathsf{W}[g_\varepsilon] \to \mathsf{W}[g]$도 콤팩트 집합마다 고르다. 시험함수는 콤팩트 집합 밖에서 $0$이므로 약한 해의 식에서 극한을 잡을 수 있다.

**보조정리 2.** $d, r > 0$, $S = r^2$, $x_0 \in \mathbb{R}^n$이고, $C(x_0, r) = \{x : \lVert x - x_0 \rVert \le r\}$에 대하여 $v, g : C(x_0, r) \times [0, S] \to \mathbb{R}$가 연속이며 $|v| \le M$, $|g| \le A$라 하자. $v$가 $B(x_0, r) \times (0, S)$에서 $\partial_tv = d\operatorname{lap} v + g$의 약한 해라 하고
$$
N = B(x_0, \tfrac{r}{2}) \times (\tfrac{S}{2}, S]
$$
로 두자. $N$은 $\mathsf{E}_S$에서 열린집합이다.

- (i) 모든 $\partial_jv$가 $N$에서 있고 연속이며 $|\partial_jv| \le C(\frac{M}{r} + rA)$이다.
- (ii) $L \ge 0$이고 $|g(x, t) - g(y, t)| \le L\lVert x - y \rVert$가 언제나 성립하면, $v \in C^{2,1}(N)$이고 $N$에서 $\partial_tv = d\operatorname{lap} v + g$이며 $|\partial_i\partial_jv| \le C(\frac{M}{r^2} + A + Lr)$이다.

*나누기.* $C(0, \frac78)$과 $B(0, 1)$의 [[smooth-bump-functions|범프 함수]] $\beta$를 $n$만으로 하나 정하고 $\chi(x) = \beta(\frac{x - x_0}{r})$라 하자. $\chi g$는 $\lVert x - x_0 \rVert = r$에서 $0$이므로 밖에서 $0$으로 늘이면 $\mathbb{R}^n \times [0, S]$에서 연속이다. $S \le t \le 2S$에서는 시각 $S$의 값으로 늘이고, 이렇게 얻은 $\mathbb{R}^n \times [0, 2S]$의 함수를 $\bar{g}$라 하자. $|\bar{g}| \le A$이다. $w = \mathsf{W}^d[\bar{g}]$, $h = v - w$로 둔다. $w$는 $\mathbb{R}^n \times [0, 2S]$에서 정해지고 $t \le S$에서는 $\bar{g}$의 $t \le S$인 부분만 쓴다.

*나머지 $h$.* $G_0 = B(x_0, \frac{7r}{8}) \times (0, S)$에서 $\chi = 1$이므로 보조정리 1에 의해 $h$는 $\partial_th = d\operatorname{lap} h$의 약한 해이고, 따라서 매끄러운 해이다. 또 $|h| \le M + SA = M + r^2A$이다. $\tilde{h}(x, \tau) = h(x, \tau/d)$는 열방정식의 해이다. $\varrho = \frac{r}{4}\min(1, \sqrt{d})$로 두자. $(x, t) \in N$, $t < S$이면 $C(x, \varrho) \subseteq B(x_0, \frac{7r}{8})$이고
$$
dt - \varrho^2 \ge \frac{dr^2}{2} - \frac{dr^2}{16} > 0
$$
이므로 안쪽 매끄러움의 (3)을 점 $(x, dt)$와 반지름 $\varrho$로 $\tilde{h}$에 쓸 수 있다. 번호 열 $\alpha$마다 $n$, $d$, $\alpha$만으로 정해지는 $C_\alpha$가 있어
$$
\begin{aligned}
&|\partial_\alpha h(x, t)| \\
&\quad \le C_\alpha(M + r^2A)\,r^{-|\alpha|_*}
\end{aligned} \quad (\mathrm{A})
$$
이다($|\alpha|_*$는 포물 길이). 이제 $t = S$까지 간다. $(\mathrm{A})$에 의해 $h$의 모든 편도함수는 $\{(x, t) \in N : t < S\}$에서 $x$와 $t$에 대하여 립시츠이다. 그래서 $t \to S$일 때 $\partial_\alpha h(\cdot, t)$는 $B(x_0, \frac{r}{2})$에서 고르게 수렴하고, 극한을 시각 $S$의 값으로 정하면 $\partial_\alpha h$는 $N$에서 연속이다. $x$에 대한 편도함수라면 [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (4)를 좌표축에 평행한 선분과 $S$로 가는 시각의 열에 써서, 이 극한이 시각 $S$의 함수 $h(\cdot, S)$의 편도함수임을 안다. $t$에 대해서는 [[derivative-limit-theorem|도함수의 한쪽 극한과 미분계수]]의 (2)를 쓴다. 따라서 $h \in C^{2,1}(N)$이고, $N$ 전체에서 $\partial_th = d\operatorname{lap} h$이며 $(\mathrm{A})$이 $\partial_jh$, $\partial_i\partial_jh$에 대하여 성립한다.

*(i).* 뒤아멜 원리의 (1)과 적분방정식의 해의 (다)에 의해 $0 < t \le 2S$에서 $\partial_jw$가 있고 연속이며, $t \le S$이면
$$
|\partial_jw(x, t)| \le \frac{1}{d} \cdot 2A\sqrt{\frac{dt}{\pi}} \le CrA
$$
이다. $(\mathrm{A})$의 $|\alpha|_* = 1$인 경우와 더하면 (i)이다.

*(ii).* $|\partial_j\chi| \le \frac{C}{r}$이므로 $x, y \in C(x_0, r)$이면 $|\bar{g}(x, t) - \bar{g}(y, t)| \le (L + \frac{CA}{r})\lVert x - y \rVert$이다. $y$가 공 밖에 있으면 선분 위에서 $\lVert z - x_0 \rVert = r$인 점 $z$에서 $\bar{g} = 0$이므로 $x$와 $z$를 견주면 되고, 둘 다 밖에 있으면 차는 $0$이다. 그래서 같은 부등식이 $\mathbb{R}^n$ 전체에서 성립한다. 뒤아멜 원리의 (3)을 $\gamma = 1$로 쓰고 (다)로 시간을 맞추면 $w$는 $\mathbb{R}^n \times (0, 2S)$에서 $\partial_tw = d\operatorname{lap} w + \bar{g}$의 해이고, $t \le S$에서
$$
\begin{aligned}
|\partial_i\partial_jw(x, t)| &\le C\Bigl(L + \frac{A}{r}\Bigr)t^{1/2} \\
&\le C(Lr + A)
\end{aligned}
$$
이다. $N$에서는 $\bar{g} = g$이므로 $v = h + w$가 (ii)를 만족한다. 보조정리 2가 증명되었다.

시각의 시작이 $0$이 아닌 원기둥에도 보조정리 2를 평행이동해서 쓴다. 그때 $t_1$을 원기둥의 마지막 시각이라 부르고, 원기둥은 $C(x_0, r) \times [t_1 - r^2, t_1]$이다.

**6의 증명.** 거꾸로의 방향은 위에서 말한 "해이면 약한 해이다"를 열원 $f_i(u)$에 쓴 것이다. $u$가 식을 만족한다고 하고 $P_0 = (x_0, t_0) \in Q$라 하자. $t_0 = T$이면 $t_1 = T$로, $t_0 < T$이면 $t_1 = t_0 + \frac{r^2}{64}$으로 둔다. $r > 0$이 충분히 작으면 $t_1 \le T$이고 $C(x_0, r) \times [t_1 - r^2, t_1] \subseteq Q$이다. 이 콤팩트 집합에서 $|u| \le M$, $|f(u)| \le A$라 하자. 보조정리 2의 (i)을 $v = u_i$, $g = f_i(u)$에 쓰면 $B(x_0, \frac{r}{2}) \times (t_1 - \frac{r^2}{2}, t_1]$에서 $|\partial_ju_i| \le C(\frac{M}{r} + rA)$이다. [[mean-value-theorem|평균값 정리]]에 의해 그곳에서
$$
\begin{aligned}
&|f_i(u(x, t)) - f_i(u(y, t))| \\
&\ \le \mathcal{L}_M\,|u(x, t) - u(y, t)| \\
&\ \le C\mathcal{L}_M\Bigl(\frac{M}{r} + rA\Bigr)\lVert x - y \rVert
\end{aligned} \quad (\mathrm{B})
$$
이다. 이제 마지막 시각은 그대로 두고 반지름을 $\frac{r}{4}$로 줄인 원기둥에서 보조정리 2의 (ii)를 쓴다. $u_i$는 $B(x_0, \frac{r}{8}) \times (t_1 - \frac{r^2}{32}, t_1]$에서 $C^{2,1}$이고 방정식을 만족한다. 이 집합은 $P_0$을 품는 $Q$의 열린집합이다. $P_0$은 임의이므로 $u$는 $Q$에서 고전적 해이다.

**7의 증명.** [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (1)에 의해 $(\mathsf{H}_{dt}v_0)(x)$는 $t > 0$에서 $\partial_tv = d\operatorname{lap} v$의 해이므로 열원이 $0$인 약한 해이다. 보조정리 1과 더하면 (i)이다. $0 < R^2 \le t \le T$일 때 $v$는 $C(x, R) \times [t - R^2, t]$에서 연속이므로 반지름 $R$, 마지막 시각 $t$로 보조정리 2의 (i)을 쓰면 (ii)의 부등식이 나온다. $0 < t < T$이면 마지막 시각을 $t$보다 조금 뒤로 잡아 $(x, t)$의 둘레에서 $\partial_jv$가 연속임을 얻고, $t = T$이면 $T$로 잡는다. (iii)은 같은 원기둥이 $\tau \le s$인 곳에 들 때 보조정리 2의 (ii)를 쓴 것이다. $\partial_tv = d\operatorname{lap} v + g$이므로 $|\partial_tv|$도 같은 꼴로 눌린다.

**1의 증명.** (i) [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (1)에 의해 $(\mathsf{H}_{d_it}u_{0,i})(x)$는 $t > 0$에서 $\partial_tv = d_i\operatorname{lap} v$의 해이다. 보조정리 1에 의해 $\mathsf{W}^{d_i}[f_i(u)]$는 열원이 $f_i(u)$인 약한 해이다. 둘을 더한 $u_i$도 그러하므로 $Q = \mathbb{R}^n \times (0, T]$로 (6)을 쓴다.

(ii) $u_0 = u(\cdot, 0)$이라 하고
$$
\begin{aligned}
z_i(x, t) &= u_i(x, t) - (\mathsf{H}_{d_it}u_{0,i})(x) \\
&\quad - \mathsf{W}^{d_i}[f_i(u)](x, t)
\end{aligned}
$$
로 둔다. $z_i$는 $\mathbb{R}^n \times [0, T]$에서 연속이고 유계이며 $z_i(x, 0) = 0$이다. 열원이 같은 두 약한 해의 차이므로 $z_i$는 $\mathbb{R}^n \times (0, T)$에서 $\partial_tz_i = d_i\operatorname{lap} z_i$의 약한 해이고, 따라서 해이다. 시간의 단위를 바꾸고 [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (2)를 쓰면 $z_i = 0$이다.

**2의 증명.** $P = (x, t) \in Z_R(P_0)$이라 하자. $C(x, R) \times [t - R^2, t] \subseteq Z_{2R}(P_0)$이다. $\lVert x - x_0 \rVert < R$이고 $t - R^2 > t_0 - 2R^2$이기 때문이다. $u_k$는 여기서 열원이 $f_k(u)$인 약한 해이고 $|f_k(u)| \le A$이므로, 반지름 $R$, 마지막 시각 $t$로 보조정리 2의 (i)을 쓰면 $B(x, \frac{R}{2}) \times (t - \frac{R^2}{2}, t]$에서 첫 부등식을 얻는다. 특히 $P$에서 성립한다. 그러면 같은 집합에서 $(\mathrm{B})$가 $r = R$로 성립하므로, 반지름 $\frac{R}{4}$, 마지막 시각 $t$로 보조정리 2의 (ii)를 쓰면 $P$에서
$$
\begin{aligned}
&|\partial_i\partial_ju_k| \\
&\ \le C\Bigl(\frac{M}{R^2} + A + \mathcal{L}R\Bigl(\frac{M}{R} + RA\Bigr)\Bigr) \\
&\ = C(1 + \mathcal{L}R^2)\Bigl(\frac{M}{R^2} + A\Bigr)
\end{aligned}
$$
이다. 마지막으로 $|\partial_tu_k| \le d_k|\operatorname{lap} u_k| + A$이다.

**3의 증명.** $P_0 = (x_0, t_0) \in Q$라 하자. $\rho > 0$을 작게 잡아 $\lVert x - x_0 \rVert < 4\rho$, $|t - t_0| < 8\rho^2$, $t \le T$인 $(x, t)$가 모두 $Q$에 들게 하고
$$
\begin{aligned}
D &= \{(x, t) : \lVert x - x_0 \rVert \le \rho, \\
&\qquad |t - t_0| \le \rho^2,\ t \le T\}
\end{aligned}
$$
라 하자. $D$는 콤팩트이고 볼록하다. $P \in D$이면 $Z_{2\rho}(P) \subseteq Q$이므로, (2)에 의해 $M$, $\rho$, $f$, $n$, $d_i$만으로 정해지는 $C_0$이 있어 모든 $k$와 $D$의 모든 점에서 $u^{(k)}$의 $\partial_j$, $\partial_i\partial_j$, $\partial_t$의 크기가 $C_0$ 이하이다. 평균값 정리를 $x$의 선분과 $t$의 선분에 차례로 쓰면 $(x, t), (x', t') \in D$에서
$$
\begin{aligned}
&|u^{(k)}(x, t) - u^{(k)}(x', t')| \\
&\quad \le nC_0\lVert x - x' \rVert + C_0|t - t'|
\end{aligned}
$$
이다. $k \to \infty$로 보내면 $u$도 같은 부등식을 만족하므로 $D$에서 연속이다. $\eta > 0$이라 하자. $D$는 [[compact-space|콤팩트]]이므로 유한 개의 점 $P_1, \dots, P_q \in D$가 있어 $D$의 모든 점 $P$에서 어떤 $P_l$과의 $u^{(k)}$의 값의 차가 모든 $k$에서 $\eta$ 이하이고 $u$의 값의 차도 그렇다. $k$가 충분히 크면 모든 $l$에서 $|u^{(k)}(P_l) - u(P_l)| \le \eta$이므로 $D$에서 $|u^{(k)} - u| \le 3\eta$이다. 곧 $D$에서 수렴은 고르다. $Q$의 콤팩트 집합은 이런 $D$들의 안쪽 유한 개로 덮이므로 그 위에서도 고르다.

$|u^{(k)}|, |u| \le M$이므로 $f(u^{(k)}) \to f(u)$도 콤팩트 집합마다 고르다. $u^{(k)}$의 (6)의 식에서 극한을 잡으면 $u$도 그 식을 만족하고, (6)에 의해 $u$는 고전적 해이다.

*기울기.* (2)에 의해 $u$의 이계 도함수의 크기도 $D$에서 $C_0$ 이하이다. $w = u^{(k)}_i - u_i$, $\mu = \sup_D |w|$라 하자. $(x, t) \in D$이고 $\lVert x - x_0 \rVert \le \frac{\rho}{2}$이며 $0 < \delta \le \frac{\rho}{2}$이면, 평균값 정리에 의해 $w(x + \delta e_j, t) - w(x, t) = \delta\,\partial_jw(x + \theta\delta e_j, t)$인 $\theta \in (0, 1)$이 있고, $|\partial_j\partial_jw| \le 2C_0$이므로
$$
|\partial_jw(x, t)| \le \frac{2\mu}{\delta} + 2C_0\delta \quad (\mathrm{C})
$$
이다. $\eta > 0$에 대하여 $2C_0\delta \le \eta$인 $\delta$를 먼저 정하고 $k$를 크게 하면 오른쪽은 $2\eta$ 이하이다.

**4의 증명.** $|u| \le M$이라 하자. 자연수 $k$에 대하여 $u^{(k)}(x, t) = u(x, t + k)$는 $\Omega \times (0, \infty)$에서 고전적 해이고 $|u^{(k)}| \le M$이며 점마다 $U(x)$로 수렴한다. (3)에 의해 $(x, t)$에서의 값이 $U(x)$인 함수는 고전적 해이고, $t$에 대한 편도함수가 $0$이므로 $d_i\operatorname{lap} U_i + f_i(U) = 0$이다.

고른 수렴을 보이자. $x_0 \in \Omega$이고 $B(x_0, 4\rho) \subseteq \Omega$, $\rho > 0$이라 하자. $\lVert x - x_0 \rVert \le \rho$이고 $t \ge 8\rho^2$이면 $Z_{2\rho}(x, t) \subseteq \Omega \times (0, \infty)$이므로 (2)에 의해 $(x, t)$에서 $u$의 $\partial_j$, $\partial_i\partial_j$의 크기는 $t$에 따르지 않는 $C_0$ 이하이다. $U$도 고전적 해이므로 $U$의 도함수도 그렇다. (3)의 증명에서처럼 $C(x_0, \rho)$의 유한 개의 점에서 견주면 $t \to \infty$일 때 $\sup_{C(x_0, \rho)} |u(\cdot, t) - U| \to 0$이고, $w = u_i(\cdot, t) - U_i$에 부등식 $(\mathrm{C})$을 쓰면 $C(x_0, \frac{\rho}{2})$에서 기울기도 고르게 수렴한다. $\Omega$의 콤팩트 집합은 이런 작은 공 유한 개로 덮인다.

**5의 증명.** $G = Q^\circ$라 하자. 항이 $1, \dots, n$ 가운데 있는 번호 열 $\alpha$에 대하여 다음을 $\alpha$의 길이에 대한 귀납법으로 보인다.

(가′) 모든 $i$에서 $\partial_\alpha u_i$가 있고 $C^{2,1}(G)$에 들며 $\partial_t\partial_\alpha u_i = d_i\operatorname{lap}\partial_\alpha u_i + \partial_\alpha(f_i(u))$이다.

길이 $0$이면 가정이다. 길이가 $l$ 이하인 모든 번호 열에서 성립한다고 하자. 그러면 길이가 $l + 1$ 이하인 $\partial_\beta u_k$는 모두 연속이고 $x$에 대한 편도함수도 있고 연속이다. 길이 $l$인 $\alpha$와 $j$를 잡고 $w = \partial_\alpha u_i$, $g = \partial_\alpha(f_i(u))$, $v = \partial_jw$라 하자. [[chain-rule|연쇄 법칙]]에 의해 $g$는 $f_i$의 편도함수에 $u$를 넣은 것과 길이 $l$ 이하인 $\partial_\beta u_k$들의 곱의 합이고, $\partial_jg$는 길이 $l + 1$ 이하인 것들로 된 같은 꼴의 합이다. 그래서 $\partial_jg$는 연속이고 $x$에 대한 연속인 편도함수를 갖는다. $\varphi \in C_c^\infty(G)$이면 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)와 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]에 의해
$$
\begin{aligned}
&\int_G v\,(\partial_t\varphi + d_i\operatorname{lap}\varphi) \\
&\quad = -\int_G w\,(\partial_t\partial_j\varphi + d_i\operatorname{lap}\partial_j\varphi) \\
&\quad = \int_G g\,\partial_j\varphi = -\int_G (\partial_jg)\varphi
\end{aligned}
$$
이다. 곧 $v$는 열원이 $\partial_jg$인 약한 해이고, $\partial_jg$는 $G$에 포함되는 닫힌 원기둥에서 $x$에 대하여 립시츠이다. 보조정리 2의 (ii)에 의해 $v$는 (가′)을 만족한다. 길이 $l + 1$인 번호 열은 모두 이런 꼴이다.

$\mathcal{P}$를 $\partial_\beta u_k$들과 $f_i$의 편도함수에 $u$를 넣은 함수들의 다항식으로 쓰이는 함수 전체의 집합이라 하자. $\mathcal{P}$의 함수는 연속이다. (가′)과 연쇄 법칙에 의해 $\mathcal{P}$의 함수는 모든 $x_j$와 $t$로 미분할 수 있고 그 편도함수는 다시 $\mathcal{P}$에 든다. $u_i \in \mathcal{P}$이므로 $u_i$의 모든 편도함수가 있고 연속이다. 곧 $u$는 매끄럽다.
:::

## 예시와 반례

:::example[유계인 해의 도함수는 시각이 지나면서 얼마나 눌리는가]
$u$가 $\mathbb{R}^n \times (0, T]$에서 고전적 해이고 $|u| \le M$이라 합시다. 점 $P_0 = (x, t)$에서 $R = \frac{\sqrt{t}}{2}$로 두면 $Z_{2R}(P_0)$은 시각 $0$과 $t$ 사이에 놓이므로 (2)를 쓸 수 있고
$$
|\partial_ju_k(x, t)| \le C\Bigl(\frac{2M}{\sqrt{t}} + \frac{\sqrt{t}}{2}A\Bigr)
$$
입니다. $t \to 0$일 때 $\frac{1}{\sqrt{t}}$의 꼴로 커지는 것은 피할 수 없습니다. $n = 1$, $f = 0$이고 $u(x, t) = e^{-k^2t}\sin kx$이면 $|u| \le 1$이고 $\partial_1u(0, t) = ke^{-k^2t}$입니다. 시각 $t$를 정하고 $k = \frac{1}{\sqrt{2t}}$로 두면 이 값은 $\frac{1}{\sqrt{2et}} \approx \frac{0.429}{\sqrt{t}}$입니다.
:::

:::example[콤팩트 집합마다 고른 수렴과 전체에서 고른 수렴]
$n = 1$, $f = 0$이고
$$
u(x, t) = \frac{1}{2}\Bigl(1 + \operatorname{erf}\Bigl(\frac{x}{2\sqrt{t}}\Bigr)\Bigr)
$$
이라 합시다([[error-function-and-step-data|오차함수와 계단 자료]]). $0 < u < 1$이고 $t \to \infty$이면 모든 $x$에서 $u(x, t) \to \frac{1}{2}$입니다. (4)에 의해 수렴은 콤팩트 집합마다 고르고, 극한 $\frac{1}{2}$은 정상해입니다. 그러나 $\mathbb{R}$ 전체에서는 고르지 않습니다. 어떤 $t$에서도 $x \to \infty$이면 $u(x, t) \to 1$이므로 $\sup_x |u(x, t) - \frac{1}{2}| = \frac{1}{2}$입니다.
:::

:::counterexample[반응항이 립시츠이기만 하면 세 번 미분되지 않을 수 있다]
$n = 1$, $f(s) = |s|$이고 $-1 < x < 1$에서
$$
U(x) = \begin{cases} \sin x & (x \ge 0) \\ \sinh x & (x < 0) \end{cases}
$$
이라 합시다. $x \ge 0$에서 $U'' = -\sin x = -|U|$이고, $x < 0$에서는 $U < 0$이므로 $U'' = \sinh x = -|U|$입니다. $x = 0$의 양쪽에서 $U$, $U'$, $U''$의 값은 $0$, $1$, $0$으로 맞습니다. 그래서 $u(x, t) = U(x)$는 $(-1, 1) \times \mathbb{R}$에서 고전적 해입니다. 그러나 $U'''$의 극한은 오른쪽에서 $-1$, 왼쪽에서 $1$이므로 $U$는 $0$에서 세 번 미분되지 않습니다. (5)에서 $f$가 매끄럽다는 가정이 필요합니다.
:::

## 확인 질문

:::check[(3)에서 $|u^{(k)}| \le M$을 빼면 어디가 무너집니까?]
(2)의 상수가 $M$으로 정해지므로 도함수를 모든 $k$에서 한꺼번에 누르지 못합니다. 그러면 유한 개의 점에서 가깝다는 것으로 모든 점에서 가깝다는 것을 얻을 수 없고, 적분 꼴의 식에서 극한을 잡을 근거도 사라집니다. 다만 $Q$의 콤팩트 집합마다 $k$에 따르지 않는 상한이 있으면 증명은 그대로 됩니다. 증명이 한 점의 둘레에서만 이루어지기 때문입니다.
:::

:::check[(2)의 어림에는 $t_0$ 뒤의 해가 쓰이지 않습니다. 이것이 왜 중요합니까?]
해가 시각 $t_0$까지만 있을 때도 마지막 시각 $t_0$에서의 도함수를 어림할 수 있기 때문입니다. 해를 더 이을 수 있는지 아직 모르는 때에 특히 그렇습니다. 열은 과거에서 미래로만 가므로, 한 시각의 모습은 그 앞의 일로 정해집니다.
:::
