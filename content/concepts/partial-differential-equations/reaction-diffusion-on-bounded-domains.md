---
title: 반응확산 방정식의 디리클레 문제
title_en: "The Dirichlet Problem for Reaction–Diffusion Equations on Bounded Domains"
aliases: [유계 영역의 반응확산 방정식, 유계 영역의 적분방정식의 해, 영역의 단조성, semilinear heat equation on a bounded domain, Dirichlet problem for a semilinear heat equation, domain monotonicity]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35K58", "35K20", "35B51"]
level: grad
summary: 바깥 공 조건을 만족하는 유계 영역에서 경계값이 0인 반응확산 방정식은 유계인 연속함수에서 출발하는 해를 하나만 갖고, 전체 공간에서와 같은 폭발의 양자택일을 만족한다. 처음 값의 순서와 정상 아랫해, 정상 윗해와의 순서는 보존되고, 반응항이 0 에서 음수가 아니면 음이 아닌 해는 영역이 커져도 작아지지 않는다.
requires: [mild-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, maximal-solutions-of-reaction-diffusion-equations, comparison-on-space-time-regions, reaction-diffusion-equation, dirichlet-heat-kernel-of-a-domain, dirichlet-heat-problem-on-a-domain, boundary-continuity-by-barriers, heat-kernel-on-rn, integral-on-an-open-set, square-integrable-functions-on-an-open-set, parameter-integrals-over-open-sets, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, change-of-variables, graph-of-integrable-function-has-content-zero, classical-and-weak-solutions, smooth-bump-functions, space-of-bounded-functions-is-banach, closed-subset-of-complete-space, banach-fixed-point-theorem, continuous-on-compact-is-uniformly-continuous, extreme-value-theorem-for-compact-spaces, interior-and-closure, boundary, open-set-in-metric-space]
proof: full
sources:
  - ref: castillo-freire-loayza-abstract-semilinear-heat
    loc: "2절 Definition 1 (p.8), Proposition 3 과 그 증명 (pp.9–10)"
    checked: original
    note: "출처는 측도공간의 일반 반군에서 적분방정식의 0 이상인 최대 해와 폭발의 양자택일을 보인다. 이 항목의 (2)와 (3)은 반군이 영역의 디리클레 열핵으로 주어진 경우에 대응하지만 유계인 연속함수와 경계값으로 말하고 해의 부호를 가정하지 않는다. (1)과 (4)–(6)을 포함한 모든 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이며 [[boundary|경계]] $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. 연결이 아니어도 된다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $p_\Omega$는 $\Omega$의 [[dirichlet-heat-kernel-of-a-domain|디리클레 열핵]]이다. $f : \mathbb{R}^m \to \mathbb{R}^m$은 국소 립시츠이고 $d_1, \dots, d_m > 0$이며, $|y| = \max_i |y_i|$, 국소 립시츠의 수 $\mathcal{L}_R$, 수 $T(M)$, 전체 공간의 $\mathsf{H}_t$는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]], $C^{2,1}$과 고전적 해는 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 것이다. $f(0) = 0$은 가정하지 않는다.

**영역의 열흐름의 기호.** $\varphi : \Omega \to \mathbb{R}$가 유계이고 [[integral-on-an-open-set|상자마다 적분가능]]할 때 $x \in \overline{\Omega}$, $t > 0$에서
$$
(\mathsf{H}^\Omega_t\varphi)(x) = \int_\Omega p_\Omega(x, y, t)\,\varphi(y)\,dy
$$
로 두고 $\Omega$에서 $\mathsf{H}^\Omega_0\varphi = \varphi$로 둔다. $0 < T < \infty$이고
$$
D_T = (\overline{\Omega} \times (0, T]) \cup (\Omega \times \{0\})
$$
라 하자. $\Omega$의 점은 처음 시각에도 들어 있고 $\partial\Omega$의 점은 $t > 0$에서만 들어 있다. $d > 0$이고 $g : \Omega \times (0, T] \to \mathbb{R}$가 유계인 연속함수일 때 $x \in \overline{\Omega}$, $0 \le t \le T$에서
$$
\begin{aligned}
&\mathsf{W}^d_\Omega[g](x, t) \\
&\quad = \int_0^t \bigl(\mathsf{H}^\Omega_{d(t - s)}g(\cdot, s)\bigr)(x)\,ds
\end{aligned}
$$
로 쓰고 $\mathsf{W}_\Omega[g] = \mathsf{W}^1_\Omega[g]$라 한다.

**적분방정식의 해.** $u_0 : \Omega \to \mathbb{R}^m$은 유계인 연속함수이다. 경계에서의 행동은 묻지 않는다. 유계인 연속함수 $u : D_T \to \mathbb{R}^m$이 모든 $i$와 $D_T$의 모든 점에서
$$
\begin{aligned}
u_i(x, t) &= (\mathsf{H}^\Omega_{d_it}u_{0,i})(x) \\
&\quad + \mathsf{W}^{d_i}_\Omega[f_i(u)](x, t)
\end{aligned}
$$
를 만족할 때 $u$를 $[0, T]$에서 경계값이 $0$이고 처음 값이 $u_0$인 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$의 적분방정식의 해라 한다.

1. (**열흐름과 열원의 항**)
   - (i) $\varphi$가 유계이고 연속이면 $\mathsf{H}^\Omega_t\varphi$는 $(x, t)$의 함수로 $D_T$에서 연속이고, $\partial\Omega \times (0, T]$에서 $0$이며, $\Omega \times (0, \infty)$에서 열방정식의 해이다. $|\varphi| \le B$이면 $|\mathsf{H}^\Omega_t\varphi| \le B$이고, $\varphi \le \psi$이면 $\mathsf{H}^\Omega_t\varphi \le \mathsf{H}^\Omega_t\psi$이며, $\mathsf{H}^\Omega_s\mathsf{H}^\Omega_t\varphi = \mathsf{H}^\Omega_{s + t}\varphi$이다. $\varphi$가 $\partial\Omega$에서 $0$인 $\overline{\Omega}$의 연속함수로 늘어나면 $\mathsf{H}^\Omega_t\varphi$는 $\overline{\Omega} \times [0, T]$의 연속함수로 늘어난다.
   - (ii) $|g| \le A$이면 $\mathsf{W}^d_\Omega[g]$는 $\overline{\Omega} \times [0, T]$에서 연속이고, $\partial\Omega \times [0, T]$와 $t = 0$에서 $0$이며, $|\mathsf{W}^d_\Omega[g](x, t)| \le At$이다. 모든 $\varphi \in C_c^\infty(\Omega \times (0, T))$에서, $\zeta = \partial_t\varphi + d\operatorname{lap}\varphi$로 쓰면
     $$
     \int_{\Omega \times (0, T)} \bigl(\mathsf{W}^d_\Omega[g]\,\zeta + g\varphi\bigr) = 0
     $$
     이다.
2. (**존재와 유일성**)
   - (i) 모든 $x$에서 $|u_0(x)| \le M$이면 $[0, T(M)]$에서 처음 값이 $u_0$인 적분방정식의 해 $u$가 있고 $|u| \le M + 1$이다. 어떤 $T$에서도 $[0, T]$에서의 해는 많아야 하나이다.
   - (ii) $u : D_T \to \mathbb{R}^m$이 처음 값이 $u_0$인 적분방정식의 해인 것은 정확히, $u$가 유계이고 연속이며 $\partial\Omega \times (0, T]$에서 $0$이고 $u(\cdot, 0) = u_0$이며 $\Omega \times (0, T]$에서 고전적 해일 때이다.
   - (iii) $u_0$이 $\partial\Omega$에서 $0$인 $\overline{\Omega}$의 연속함수로 늘어나면, 해 $u$는 $\overline{\Omega} \times [0, T]$의 연속함수로 늘어나고 $\partial\Omega$에서 $0$이다.
3. (**최대 존재 시각**) $T^* = T^*(u_0) \in (0, \infty]$를 $[0, T]$에서 처음 값이 $u_0$인 적분방정식의 해가 있는 $T$ 전체의 상한이라 하자. [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 (1), (2), (3), (5)가 $\mathbb{R}^n$을 $\Omega$로, $\lVert u(t) \rVert_\infty$를 $\sup_{x \in \Omega} |u(x, t)|$로 바꾸어 그대로 성립한다. 특히 $T^* < \infty$이면 $t \to T^*$일 때 $\sup_\Omega |u(\cdot, t)| \to \infty$이다.

(4)–(6)에서는 $m = 1$이고 $\kappa = d_1$이라 하며, $u$는 처음 값이 $u_0$인 최대 해이다.

4. (**처음 값의 순서**) $v$가 처음 값이 $v_0$인 최대 해이고 $u_0 \le v_0$이면, 두 해가 모두 있는 시각에서 $u \le v$이다.
5. (**정상 아랫해, 정상 윗해와의 순서**) $W \in C(\overline{\Omega})$가 $\Omega$에서 $\partial_tw = \kappa\operatorname{lap} w + f(w)$의 [[comparison-on-space-time-regions|정상 윗해]]이고 $\partial\Omega$에서 $W \ge 0$이며 $\Omega$에서 $u_0 \le W$이면, $0 \le t < T^*$에서 $u(\cdot, t) \le W$이다. $W \in C(\overline{\Omega})$가 정상 아랫해이고 $\partial\Omega$에서 $W \le 0$이며 $u_0 \ge W$이면 $u(\cdot, t) \ge W$이다.
6. (**영역의 단조성**) $\Omega' \subseteq \Omega$가 공집합이 아닌 열린집합이고 경계의 모든 점에서 바깥 공 조건을 만족하며, $u_0 \ge 0$이고 $f(0) \ge 0$이라 하자. $u'$을 $\Omega'$에서 처음 값이 $u_0|_{\Omega'}$인 최대 해라 하면 $T^*(u') \ge T^*(u)$이고, $x \in \Omega'$, $0 \le t < T^*(u)$에서
   $$
   0 \le u'(x, t) \le u(x, t)
   $$
   이다($T^*(u')$은 $u'$의 최대 존재 시각이다). $u_0$이 $\mathbb{R}^n$에서 정해진 $0$ 이상이고 유계인 연속함수이면, $u$의 자리에 $\mathbb{R}^n$에서 처음 값이 $u_0$인 최대 해를 놓아도 같은 말이 성립한다.
:::

:::english
Let $n, m$ be natural numbers and $\Omega \subseteq \mathbb{R}^n$ a nonempty bounded open set satisfying the exterior ball condition at every point of $\partial\Omega$; it need not be connected. Let $p_\Omega$ be its Dirichlet heat kernel. Let $f : \mathbb{R}^m \to \mathbb{R}^m$ be locally Lipschitz, $d_1, \dots, d_m > 0$; $|y| = \max_i |y_i|$, $\mathcal{L}_R$, $T(M)$ and $\mathsf{H}_t$ are those of the item on mild solutions, $C^{2,1}$ and classical solutions those of the item on regularity and limits. We do not assume $f(0) = 0$.

**Notation.** For bounded $\varphi : \Omega \to \mathbb{R}$, integrable on every box, put $(\mathsf{H}^\Omega_t\varphi)(x) = \int_\Omega p_\Omega(x, y, t)\varphi(y)\,dy$ for $x \in \overline{\Omega}$, $t > 0$, and $\mathsf{H}^\Omega_0\varphi = \varphi$ on $\Omega$. For $0 < T < \infty$ let $D_T = (\overline{\Omega} \times (0, T]) \cup (\Omega \times \{0\})$. For $d > 0$ and bounded continuous $g : \Omega \times (0, T] \to \mathbb{R}$ let $\mathsf{W}^d_\Omega[g](x, t) = \int_0^t (\mathsf{H}^\Omega_{d(t - s)}g(\cdot, s))(x)\,ds$ and $\mathsf{W}_\Omega[g] = \mathsf{W}^1_\Omega[g]$.

**Mild solutions.** Let $u_0 : \Omega \to \mathbb{R}^m$ be bounded and continuous; nothing is asked about its behaviour at the boundary. A bounded continuous $u : D_T \to \mathbb{R}^m$ with $u_i(x, t) = (\mathsf{H}^\Omega_{d_it}u_{0,i})(x) + \mathsf{W}^{d_i}_\Omega[f_i(u)](x, t)$ for all $i$ and all points of $D_T$ is called a mild solution on $[0, T]$ of $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ with boundary value $0$ and initial value $u_0$.

1. (**The heat flow and the source term**) (i) If $\varphi$ is bounded and continuous, $\mathsf{H}^\Omega_t\varphi$ is continuous on $D_T$ as a function of $(x, t)$, vanishes on $\partial\Omega \times (0, T]$ and solves the heat equation on $\Omega \times (0, \infty)$. If $|\varphi| \le B$ then $|\mathsf{H}^\Omega_t\varphi| \le B$; if $\varphi \le \psi$ then $\mathsf{H}^\Omega_t\varphi \le \mathsf{H}^\Omega_t\psi$; $\mathsf{H}^\Omega_s\mathsf{H}^\Omega_t\varphi = \mathsf{H}^\Omega_{s+t}\varphi$. If $\varphi$ extends to a continuous function on $\overline{\Omega}$ vanishing on $\partial\Omega$, then $\mathsf{H}^\Omega_t\varphi$ extends continuously to $\overline{\Omega} \times [0, T]$. (ii) If $|g| \le A$, then $\mathsf{W}^d_\Omega[g]$ is continuous on $\overline{\Omega} \times [0, T]$, vanishes on $\partial\Omega \times [0, T]$ and at $t = 0$, and $|\mathsf{W}^d_\Omega[g](x, t)| \le At$. For all $\varphi \in C_c^\infty(\Omega \times (0, T))$, $\int_{\Omega \times (0, T)} (\mathsf{W}^d_\Omega[g](\partial_t\varphi + d\operatorname{lap}\varphi) + g\varphi) = 0$.
2. (**Existence and uniqueness**) (i) If $|u_0| \le M$, there is a mild solution $u$ on $[0, T(M)]$ with initial value $u_0$, and $|u| \le M + 1$. For every $T$ there is at most one mild solution on $[0, T]$. (ii) A function $u : D_T \to \mathbb{R}^m$ is the mild solution with initial value $u_0$ if and only if it is bounded and continuous, vanishes on $\partial\Omega \times (0, T]$, satisfies $u(\cdot, 0) = u_0$, and is a classical solution on $\Omega \times (0, T]$. (iii) If $u_0$ extends to a continuous function on $\overline{\Omega}$ vanishing on $\partial\Omega$, then $u$ extends to a continuous function on $\overline{\Omega} \times [0, T]$ vanishing on $\partial\Omega$.
3. (**Maximal existence time**) Let $T^* = T^*(u_0)$ be the supremum of all $T$ for which there is a mild solution on $[0, T]$ with initial value $u_0$. Parts (1), (2), (3), (5) of the item on maximal solutions hold with $\mathbb{R}^n$ replaced by $\Omega$ and $\lVert u(t) \rVert_\infty$ by $\sup_{x \in \Omega} |u(x, t)|$. In particular $\sup_\Omega |u(\cdot, t)| \to \infty$ as $t \to T^*$ if $T^* < \infty$.

In (4)–(6) let $m = 1$, $\kappa = d_1$, and let $u$ be the maximal solution with initial value $u_0$.

4. (**Order of initial values**) If $v$ is the maximal solution with initial value $v_0$ and $u_0 \le v_0$, then $u \le v$ as long as both exist.
5. (**Order with steady sub- and supersolutions**) If $W \in C(\overline{\Omega})$ is a steady supersolution of $\partial_tw = \kappa\operatorname{lap} w + f(w)$ on $\Omega$, $W \ge 0$ on $\partial\Omega$ and $u_0 \le W$ on $\Omega$, then $u(\cdot, t) \le W$ for $0 \le t < T^*$. If $W \in C(\overline{\Omega})$ is a steady subsolution, $W \le 0$ on $\partial\Omega$ and $u_0 \ge W$, then $u(\cdot, t) \ge W$.
6. (**Larger domains give larger solutions**) Let $\Omega' \subseteq \Omega$ be a nonempty open set satisfying the exterior ball condition at every boundary point, $u_0 \ge 0$ and $f(0) \ge 0$. If $u'$ is the maximal solution on $\Omega'$ with initial value $u_0|_{\Omega'}$, then $T^*(u') \ge T^*(u)$ and $0 \le u'(x, t) \le u(x, t)$ for $x \in \Omega'$, $0 \le t < T^*(u)$ ($T^*(u')$ is the maximal existence time of $u'$). If $u_0$ is a nonnegative bounded continuous function on $\mathbb{R}^n$, the same holds with $u$ replaced by the maximal solution on $\mathbb{R}^n$ with initial value $u_0$.
:::

## 직관

전체 공간에서 한 일을 벽이 있는 방에서 되풀이합니다. 열을 퍼뜨리는 핵이 가우스 함수에서 방의 디리클레 열핵으로 바뀔 뿐이고, 적분방정식을 세우고 고정점을 찾는 순서는 같습니다. 방의 핵은 가우스 핵보다 작으므로 크기의 어림은 모두 그대로 통합니다.

새로 살필 것은 구석입니다. 처음 값이 벽에서 $0$이 아니어도 벽의 온도는 $t > 0$이 되자마자 $0$입니다. 그래서 해는 벽의 처음 시각에서는 연속이 아닐 수 있습니다. 비교 원리는 경계까지 연속인 함수에 대한 것이므로 그대로 쓸 수 없습니다. 대신 아주 짧은 시간 $\tau$ 동안에는 반응이 온도를 $\tau$의 상수배만큼밖에 바꾸지 못한다는 것을 씁니다. 그 시간 동안은 순수한 열흐름의 순서로 견주고, $\tau$부터는 비교 원리로 견준 뒤 $\tau$를 $0$으로 보냅니다.

벽은 열을 빼앗아 갑니다. 그래서 온도가 음이 아니면 방을 키울 때 어느 자리도 차가워지지 않고, 방 안의 온도는 벽이 아예 없을 때의 온도를 넘지 못합니다.

## 증명

:::idea
열원의 항이 약한 해라는 것은 한 시각의 열원이 만든 열흐름의 적분 꼴의 식을 시각에 대하여 더해 얻는다. 나머지는 전체 공간의 증명과 같다. 비교는 짧은 시간 $\tau$까지는 열흐름의 순서로, 그 뒤는 시공간 영역의 비교 원리로 한다.
:::

:::hint
$\mathsf{W}^d_\Omega[g]$의 연속성은 $s = t\theta$로 치환하여 적분 구간을 $(0, 1)$로 고정하면 쉽게 보인다.
:::

:::hint
$|f(u)| \le A$이면 $u(x, \tau)$와 $(\mathsf{H}^\Omega_{\kappa\tau}u_0)(x)$의 차는 얼마 이하인가?
:::

:::proof
**1의 증명.** (i) [[dirichlet-heat-kernel-of-a-domain|영역의 열핵과 열 자취]]의 (4)에 의해 $0 \le p_\Omega(x, y, t) \le (4\pi t)^{-n/2}$이고 $\int_\Omega p_\Omega(x, y, t)\,dy \le 1$이다. 크기와 순서는 여기서 나온다. $\Omega$가 유계이므로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에 의해 $\mathsf{H}^\Omega_t\varphi$는 $\overline{\Omega} \times (0, \infty)$에서 연속이고, 열핵의 (1)에 의해 $\partial\Omega$에서 $0$이다. $\varphi$는 유계이므로 [[square-integrable-functions-on-an-open-set|제곱적분가능]]하고, 열핵의 (2)에 의해 $\Omega \times (0, \infty)$에서 열방정식의 해이다. 반군의 식은 열핵의 (3)과 반복적분의 순서 바꾸기([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2), (3). 피적분함수는 유계인 영역의 유계인 연속함수이다)이다. 마지막 문장은 열핵의 (2)와 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (1)이다.

$x_0 \in \Omega$일 때 $(x_0, 0)$에서의 연속을 보인다. $C(x_0, 2\delta) \subseteq \Omega$인 $\delta > 0$과, $C(x_0, \delta)$에서 $1$이고 $B(x_0, 2\delta)$ 밖에서 $0$인 [[smooth-bump-functions|범프 함수]] $\chi$를 잡는다. $\chi\varphi$는 $\partial\Omega$에서 $0$인 $\overline{\Omega}$의 연속함수이므로 $\mathsf{H}^\Omega_t(\chi\varphi)$는 $(x_0, 0)$에서 연속이고 그 값은 $\varphi(x_0)$이다. $|\varphi| \le B$, $\lVert x - x_0 \rVert < \frac{\delta}{2}$이면 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 (3)에 의해
$$
\begin{aligned}
&\bigl|\mathsf{H}^\Omega_t((1 - \chi)\varphi)(x)\bigr| \\
&\quad \le B\int_{\{\lVert z \rVert > \delta/2\}} \mathsf{K}^n_{4\pi t}(z)\,dz \\
&\quad \le 2^{n/2}B\,e^{-\delta^2/(32t)}
\end{aligned}
$$
이고, $t \to 0$이면 이것은 $0$으로 간다.

(ii) *연속.* $q(x, \tau, s) = (\mathsf{H}^\Omega_\tau g(\cdot, s))(x)$는 $\overline{\Omega} \times (0, \infty) \times (0, T]$에서 연속이고 $|q| \le A$이다. 매개변수 적분의 (1)을 쓰면 된다. $0 < t \le T$에서 $s = t\theta$로 [[change-of-variables|치환적분]]하면
$$
\begin{aligned}
&\mathsf{W}^d_\Omega[g](x, t) \\
&\quad = t\int_0^1 q\bigl(x, dt(1 - \theta), t\theta\bigr)\,d\theta
\end{aligned}
$$
이다. 피적분함수는 $\theta \in (0, 1)$과 $(x, t)$에 대하여 연속이고 $A$ 이하이므로, 같은 (1)에 의해 $\overline{\Omega} \times (0, T]$에서 연속이다. 크기는 $At$ 이하이므로 $t = 0$에서도 연속이다. $x \in \partial\Omega$이면 $q = 0$이다.

*적분 꼴의 식.* $\varphi \in C_c^\infty(\Omega \times (0, T))$이고 $\zeta = \partial_t\varphi + d\operatorname{lap}\varphi$라 하자. $0 < s < T$를 정하고 $t > s$에서 $Q(x, t) = q(x, d(t - s), s)$라 하면, (i)에 의해 $Q$는 $\Omega \times (s, \infty)$에서 $\partial_tQ = d\operatorname{lap} Q$의 해이다. $s < t < T$에서
$$
E(t) = \int_\Omega Q(x, t)\,\varphi(x, t)\,dx
$$
라 하자. $\varphi$는 콤팩트 집합 밖에서 $0$이므로 매개변수 적분의 (4)에 의해 적분 안에서 미분할 수 있고, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 두 번 써서
$$
\begin{aligned}
E'(t) &= \int_\Omega (d\operatorname{lap} Q\,\varphi + Q\,\partial_t\varphi) \\
&= \int_\Omega Q(x, t)\,\zeta(x, t)\,dx
\end{aligned}
$$
를 얻는다. $T$의 둘레에서 $\varphi = 0$이므로 $E = 0$이다. $t \to s$일 때를 보자. $p_\Omega(x, y, \tau) = p_\Omega(y, x, \tau)$이므로 적분의 순서를 바꾸면
$$
\begin{aligned}
&E(t) = \\
&\quad \int_\Omega g(y, s)\bigl(\mathsf{H}^\Omega_{d(t - s)}\varphi(\cdot, t)\bigr)(y)\,dy
\end{aligned}
$$
이다. (i)의 크기의 어림에 의해
$$
\begin{aligned}
&\bigl|\mathsf{H}^\Omega_\tau\varphi(\cdot, t) - \varphi(\cdot, s)\bigr| \\
&\quad \le \sup_\Omega |\varphi(\cdot, t) - \varphi(\cdot, s)| \\
&\qquad + \bigl|\mathsf{H}^\Omega_\tau\varphi(\cdot, s) - \varphi(\cdot, s)\bigr|
\end{aligned}
$$
이고, $\mathsf{H}^\Omega_\tau\varphi(\cdot, s)$는 콤팩트 집합 $\overline{\Omega} \times [0, 1]$에서 연속이므로 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이다. 그래서 $t \to s$일 때 오른쪽은 $\Omega$에서 고르게 $0$으로 가고 $E(t) \to \int_\Omega g(y, s)\varphi(y, s)\,dy$이다. 따라서
$$
\begin{aligned}
&\int_s^T \Bigl(\int_\Omega Q(x, t)\,\zeta(x, t)\,dx\Bigr)dt \\
&\quad = -\int_\Omega g(x, s)\,\varphi(x, s)\,dx
\end{aligned}
$$
이다. 이제 $s$로 $0$부터 $T$까지 적분한다. $s < t$이면 $q(x, d(t - s), s)\zeta(x, t)$, $s \ge t$이면 $0$인 함수는 $\Omega \times (0, T) \times (0, T)$에서 유계이고, $s = t$인 점 밖에서 연속이다. $s = t$인 점은 닫힌 상자 안에서 [[graph-of-integrable-function-has-content-zero|연속함수의 그래프]]이므로 부피가 $0$이고, 이 함수와 그 단면은 모두 상자마다 적분가능하다(제곱적분가능한 함수의 (4)의 (ii)). 반복적분의 (2), (3)과 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)에 의해 적분의 순서를 바꿀 수 있고, $s$로 먼저 적분하면 왼쪽은 $\int_{\Omega \times (0, T)} \mathsf{W}^d_\Omega[g]\,\zeta$가 된다. 이것이 구하는 식이다.

**2의 증명.** (i) $D_S$($S = T(M)$)의 유계인 연속함수 $u$로서 $|u| \le M + 1$인 것 전체의 집합은 고른 거리로 [[closed-subset-of-complete-space|완비]]이다([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (4)). (1)이 적분방정식의 해의 (가)와 (나)의 자리에 들어가고 어림의 수가 같으므로, 그 (1)의 증명이 글자 그대로 통하여 [[banach-fixed-point-theorem|고정점]]이 있다. 유일성도 그 (2), (3)의 증명과 같다. 곧 두 해에 대하여 $N = \sup_{D_T} e^{-2\mathcal{L}t}|u - v|$로 두면 $N \le \frac{N}{2}$이다.

(ii) $u$가 적분방정식의 해라 하자. (1)에 의해 $u$는 $\partial\Omega \times (0, T]$에서 $0$이고 $u(\cdot, 0) = u_0$이다. $\mathsf{H}^\Omega_{d_it}u_{0,i}$는 $\partial_tv = d_i\operatorname{lap} v$의 해이므로 적분 꼴의 식을 만족하고, (1)의 (ii)와 더하면 $u$는 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 (6)의 가정을 $Q = \Omega \times (0, T]$에서 만족한다. 따라서 고전적 해이다.

거꾸로 $u$가 뒤의 조건들을 만족한다고 하자.
$$
z_i = u_i - \mathsf{H}^\Omega_{d_it}u_{0,i} - \mathsf{W}^{d_i}_\Omega[f_i(u)]
$$
는 $D_T$에서 연속이고 $|z_i| \le B$인 실수 $B$가 있으며, $\partial\Omega \times (0, T]$와 $\Omega \times \{0\}$에서 $0$이다. 열원이 $f_i(u)$인 두 적분 꼴의 식의 차를 보면 $z_i$는 $f = 0$인 그 (6)의 식을 만족하므로 $\Omega \times (0, T]$에서 $\partial_tz_i = d_i\operatorname{lap} z_i$의 고전적 해이다. $0 < \tau < t \le T$라 하자. $z_i(\cdot, \tau)$는 $\partial\Omega$에서 $0$인 $\overline{\Omega}$의 연속함수이므로 유계 영역의 디리클레 문제의 (1)에 의해 $z_i(\cdot, t) = \mathsf{H}^\Omega_{d_i(t - \tau)}z_i(\cdot, \tau)$이다. $\eta > 0$이라 하자. [[integral-on-an-open-set|열린집합 위의 적분]]의 (1)과 (3)에 의해 $\int_\Omega 1 - \int_K 1 < \eta$인 콤팩트 조르당 가측 집합 $K \subseteq \Omega$가 있다. $z_i$는 $K \times [0, T]$에서 연속이고 $t = 0$에서 $0$이므로 $\tau$가 충분히 작으면 $K$에서 $|z_i(\cdot, \tau)| \le \eta$이다. 그래서
$$
|z_i(x, t)| \le \eta + \frac{B\eta}{(4\pi d_i(t - \tau))^{n/2}}
$$
이다. $\tau \to 0$, 다음에 $\eta \to 0$으로 보내면 $z_i(x, t) = 0$이다.

(iii) (1)의 (i)의 마지막 문장과 (ii)에서 나온다. $\mathsf{W}^{d_i}_\Omega[f_i(u)]$는 $\overline{\Omega} \times [0, T]$에서 연속이고 $t = 0$에서 $0$이다.

**3의 증명.** 다시 시작하기: $u$가 $[0, \tau]$에서의 해이고 $0 < \tau_1 < \tau$이면 (2)의 (ii)에 의해 $u(x, \tau_1 + t)$는 처음 값이 $u(\cdot, \tau_1)$인 해이다. 잇기: 적분방정식의 해의 (4)의 (ii)의 증명에서 $\mathsf{H}$를 $\mathsf{H}^\Omega$로 바꾼다. 순서를 바꿀 피적분함수는 $\Omega \times (0, \tau)$에서 유계인 연속함수이고 반군의 식은 (1)의 (i)이다. 이 둘과 (2)의 (i)로 최대 존재 시각과 폭발의 양자택일의 (1)과 (2)의 증명이 그대로 통한다.

그 (3)을 보이자. $g$, $M$, $y$, $S$가 그 (3)의 것이고 $0 < T < \min(S, T^*)$라 하자. $[0, T]$에서 $|u| \le B$, $y \le B$, $|f(u)| \le A$인 $A, B > 0$을 잡고, $L$을 $g$의 $[0, B]$ 위의 립시츠 상수, $\lambda > L$이라 하자. $0 < \tau < T$를 정한다. (1)에 의해 $|u(x, \tau)| \le M + A\tau \le y(\tau) + A\tau$이다. $i$와 부호 $\sigma$마다 콤팩트 집합 $\overline{\Omega} \times [\tau, T]$에서
$$
\Theta_{i,\sigma} = e^{-\lambda t}(\sigma u_i - y)
$$
를 생각하고, 모든 $i$, $\sigma$의 값 가운데 [[extreme-value-theorem-for-compact-spaces|가장 큰 것]]을 $\mu$라 하자. $\mu > A\tau$라고 하자. $t = \tau$에서는 $\Theta_{i,\sigma} \le A\tau$이고 $\partial\Omega$에서는 $\Theta_{i,\sigma} \le 0$이므로, $\mu$는 $x_1 \in \Omega$, $t_1 > \tau$인 점에서 나온다. 그러면 그 (3)의 증명을 $\varepsilon = 0$으로 읽어 $\lambda\mu \le L\mu$를 얻고, 이것은 모순이다. 따라서 $[\tau, T]$에서 $|u| \le y + e^{\lambda T}A\tau$이고, $\tau \to 0$으로 보내면 $|u| \le y$이다. $S \le T^*$는 (2)에서, 그 (5)는 (1)과 (3)에서 전과 같이 나온다.

**4의 증명.** 두 해가 $[0, T]$에서 있고 그곳에서 $|u|, |v| \le R$, $|f(u)|, |f(v)| \le A$라 하자. $\mathcal{L} = \mathcal{L}_{R + 1}$이라 하고, $0 < \tau < T$이며 $2A\tau e^{\mathcal{L}T} \le 1$인 $\tau$를 잡는다. (1)에 의해
$$
\begin{aligned}
u(\cdot, \tau) &\le \mathsf{H}^\Omega_{\kappa\tau}u_0 + A\tau \\
&\le \mathsf{H}^\Omega_{\kappa\tau}v_0 + A\tau \\
&\le v(\cdot, \tau) + 2A\tau
\end{aligned}
$$
이다. $\tau \le t \le T$에서 $\tilde{v}(x, t) = v(x, t) + 2A\tau e^{\mathcal{L}(t - \tau)}$으로 두면 $|\tilde{v}| \le R + 1$이고 $\Omega \times (\tau, T]$에서
$$
\begin{aligned}
\partial_t\tilde{v} &= \kappa\operatorname{lap} v + f(v) + \mathcal{L}(\tilde{v} - v) \\
&\ge \kappa\operatorname{lap}\tilde{v} + f(\tilde{v})
\end{aligned}
$$
이다. $u$와 $\tilde{v}$는 $\overline{\Omega} \times [\tau, T]$에서 연속이고, $t = \tau$와 $\partial\Omega$에서 $u \le \tilde{v}$이다. 시각을 $\tau$만큼 옮겨 [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 (4)를 쓰면 $[\tau, T]$에서 $u \le v + 2A\tau e^{\mathcal{L}T}$이다. $\tau \to 0$으로 보낸다.

**5의 증명.** *열흐름과 $W$.* $W \in C(\overline{\Omega})$이고 $\partial\Omega$에서 $W \ge 0$이라 하자. $\tau > 0$에서
$$
\begin{aligned}
&\eta(\tau) \\
&\ = \sup_{\overline{\Omega}} \max\bigl(\mathsf{H}^\Omega_{\kappa\tau}W - W,\ 0\bigr)
\end{aligned}
$$
라 하면 $\tau \to 0$일 때 $\eta(\tau) \to 0$임을 보인다. $W^+ = \max(W, 0)$, $W^- = \max(-W, 0)$이면 $W = W^+ - W^-$이다. $W^-$는 $\partial\Omega$에서 $0$이므로 (1)의 (i)에 의해 $\mathsf{H}^\Omega_{\kappa\tau}W^-$는 $\overline{\Omega}$에서 고르게 $W^-$로 수렴한다. $\omega > 0$이라 하고 $\lVert x - y \rVert \le \delta$이면 $|W^+(x) - W^+(y)| \le \omega$인 $\delta > 0$을 잡는다. $p_\Omega \le \mathsf{K}^n$과 $\int_\Omega p_\Omega \le 1$을 쓰면
$$
\begin{aligned}
&(\mathsf{H}^\Omega_{\kappa\tau}W^+)(x) \\
&\quad \le W^+(x) + \omega \\
&\qquad + 2^{n/2}e^{-\delta^2/(8\kappa\tau)}\max W^+
\end{aligned}
$$
이다. $\tau$가 작으면 마지막 항은 $\omega$ 이하이므로 주장이 나온다.

$W$가 정상 윗해이고 가정을 만족한다고 하자. $0 < T < T^*$이고 $[0, T]$에서 $|u| \le R$, $|W| \le R$, $|f(u)| \le A$라 하고 $\mathcal{L} = \mathcal{L}_{R + 1}$이라 하자. $u_0 \le W$이므로
$$
\begin{aligned}
u(\cdot, \tau) &\le \mathsf{H}^\Omega_{\kappa\tau}W + A\tau \\
&\le W + \eta(\tau) + A\tau
\end{aligned}
$$
이다. $\xi = \eta(\tau) + A\tau$라 하고 $\xi e^{\mathcal{L}T} \le 1$이 되게 $\tau$를 작게 잡는다. $\tilde{u}(x, t) = u(x, t) - \xi e^{\mathcal{L}(t - \tau)}$은 $\Omega \times (\tau, T]$에서
$$
\begin{aligned}
\partial_t\tilde{u} &= \kappa\operatorname{lap} u + f(u) - \mathcal{L}(u - \tilde{u}) \\
&\le \kappa\operatorname{lap}\tilde{u} + f(\tilde{u})
\end{aligned}
$$
인 고전적인 아랫해이다. $t = \tau$에서 $\tilde{u} \le W$이고 $\partial\Omega$에서 $\tilde{u} \le 0 \le W$이다. 같은 (4)에 의해 $[\tau, T]$에서 $\tilde{u} \le W$이고, $\tau \to 0$이면 $\xi \to 0$이므로 $u \le W$이다.

아랫해의 경우는 $-u$, $-W$와 반응항 $-f(-s)$에 방금 보인 것을 쓴다.

**6의 증명.** $f(0) \ge 0$이므로 영함수는 정상 아랫해이고, (5)에 의해 $u \ge 0$, $u' \ge 0$이다. $[0, T]$에서 두 해가 모두 있고 $|f(u)|, |f(u')| \le A$라 하자. 열핵의 (4)에 의해 $\overline{\Omega'}$에서 $p_{\Omega'} \le p_\Omega$이므로 $\Omega'$에서
$$
\begin{aligned}
u'(\cdot, \tau) &\le \mathsf{H}^{\Omega'}_{\kappa\tau}u_0 + A\tau \\
&\le \mathsf{H}^\Omega_{\kappa\tau}u_0 + A\tau \\
&\le u(\cdot, \tau) + 2A\tau
\end{aligned}
$$
이다. $u$는 $\overline{\Omega'} \times [\tau, T]$에서 연속이고 $\partial\Omega'$에서 $u \ge 0 = u'$이다. (4)의 증명의 나머지를 $\Omega'$에서 $v = u$로 읽으면 $u' \le u$이다. $T^*(u') < T^*(u)$라면 $[0, T^*(u'))$에서 $0 \le u' \le u$가 유계이므로 (3)에 어긋난다.

$u$가 $\mathbb{R}^n$에서의 해일 때도 같다. $u \ge 0$은 비교 원리의 (5)를 영함수와 $u$에 쓴 것이고, $p_{\Omega'}(x, y, t) \le \mathsf{K}^n_{4\pi t}(x - y)$이므로 $\mathsf{H}^{\Omega'}_{\kappa\tau}u_0 \le \mathsf{H}_{\kappa\tau}u_0$이다.
:::

## 예시와 반례

:::example[벽이 빼앗는 열과 반응이 만드는 열]
$n = 1$, $\Omega = (0, \pi)$이고 $f(s) = as$라 합시다. $u(x, t) = e^{(a - 1)t}\sin x$는 $\partial_tu = (a - 1)u = \operatorname{lap} u + au$를 만족하고 경계에서 $0$이므로 (2)의 (ii)에 의해 처음 값이 $\sin x$인 해입니다. $a < 1$이면 식어 사라지고, $a = 1$이면 변하지 않고, $a > 1$이면 한없이 자랍니다.

전체 직선에서 처음 값이 상수 $1$이면 해는 $e^{at}$입니다. $a = \frac{1}{2}$이면 방 안의 해는 $e^{-t/2}\sin x$로 사라지고 직선의 해는 $e^{t/2}$로 자랍니다. 두 처음 값의 순서와 (4), (6)이 말하는 대로 앞의 것은 뒤의 것을 넘지 않습니다.
:::

:::example[경계에서 꺼지지 않는 반응]
$n = 1$, $\Omega = (0, \pi)$, $f(s) = 1$이고 $u_0 = 0$이라 합시다. $W(x) = \frac{x(\pi - x)}{2}$는 $W'' + 1 = 0$이고 경계에서 $0$이므로 정상 윗해입니다. 영함수는 정상 아랫해입니다. (5)에 의해 모든 시각에 $0 \le u \le W$이고, 특히 $u \le \frac{\pi^2}{8} \approx 1.234$입니다.

$f(0) = 1 \ne 0$이므로 구석에서는 도함수까지 맞지 않습니다. 가운데에서는 처음에 $u$가 $1$의 빠르기로 오르지만 벽에서는 언제나 $0$입니다. 그래도 (1)의 (ii)에 의해 $0 \le u \le t$이므로 $u$ 자신은 구석까지 연속입니다.
:::

:::counterexample[윗해는 경계에서도 0 이상이어야 한다]
$n = 1$, $\Omega = (0, \pi)$, $f = 0$이라 합시다. 상수 $W = -1$은 정상해이고 처음 값 $u_0 = -1$은 $u_0 \le W$를 만족합니다. 그러나 경계에서 $W \ge 0$이 아닙니다. 해는 $u(x, t) = -(\mathsf{H}^\Omega_t1)(x)$이고 $x \to 0$이면 $0$으로 가므로 경계 가까이에서 $u > W$입니다. (5)의 결론이 깨집니다.
:::

## 확인 질문

:::check[경계값이 $0$이 아니라 상수 $\beta$이면 이 항목을 어떻게 씁니까?]
$\tilde{u} = u - \beta$로 두면 경계값은 $0$이고 $\partial_t\tilde{u}_i = d_i\operatorname{lap}\tilde{u}_i + f_i(\tilde{u} + \beta)$입니다. $s$를 $f(s + \beta)$로 보내는 함수도 국소 립시츠이므로 이 항목을 $\tilde{u}$에 쓰고 $\beta$를 더하면 됩니다. 이 항목에서 $f(0) = 0$을 가정하지 않은 것이 여기서 쓸모가 있습니다.
:::

:::check[(6)에서 $u_0 \ge 0$을 빼면 어떻게 됩니까?]
깨질 수 있습니다. $f = 0$이고 $u_0 = -1$이면 $u' = -\mathsf{H}^{\Omega'}_t1$이고 $u = -\mathsf{H}^\Omega_t1$입니다. 영역의 열핵은 영역이 크면 크므로 이번에는 $u' \ge u$입니다. 벽은 온도를 $0$으로 끌어당깁니다. 양수인 온도는 벽 때문에 낮아지고, 음수인 온도는 벽 때문에 높아집니다.
:::
