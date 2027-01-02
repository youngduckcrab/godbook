---
title: 강한 해는 매끄럽다
title_en: Strong Solutions Are Smooth
aliases: [강한 해의 매끄러움, 강한 해와 주기해, 강한 해의 압력, 강한 해의 에너지 등식, 높은 노름의 부등식, smoothness of strong solutions, regularity of strong solutions, higher-order energy inequality, pressure of a strong solution]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35B65", "76D05"]
level: grad
summary: 주기 상자의 강한 해는 처음 시각을 지나자마자 시각과 자리에 대하여 매끄럽고, 매끄러운 압력과 함께 나비에–스토크스 방정식의 고전적인 주기해가 된다는 것을 증명한다. 처음 속도가 매끄러우면 처음 시각까지 매끄럽다. 거꾸로 평균이 0 인 주기해는 강한 해이므로 처음 속도로 정해진다.
proof: full
requires: [finite-sum-of-reals, local-strong-solutions-for-navier-stokes, periodic-flows-by-fourier-series, incompressible-navier-stokes-equations, multiplication-operators-on-l2-of-an-open-set, hilbert-space-valued-functions-of-time, termwise-partial-differentiation-of-series, solenoidal-spaces, gronwall-inequality, energy-balance-of-viscous-flow]
sources:
  - ref: ozanski-pooley-leray-review
    loc: "3.1절, 정리 3.2 (p.24), 따름정리 3.3 (p.25), 정리 3.4 (pp.25–26)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 강한 해의 모든 공간 도함수를 오센 핵으로 눌러 해가 매끄럽고 고전적 해라는 것, 에너지 등식이 성립한다는 것을 보인다. 이 항목의 (2)와 (4)가 주기 상자에서 이에 해당한다. 푸리에 계수의 무게로 누르는 증명과 (1), (3), (5)는 이 사이트에서 썼다."
  - ref: leray-viscous-liquid-translation
    loc: "§15 의 끝의 정리 (원문 p.219, PDF p.55)"
    checked: original
    note: "출처는 전체 공간에서 정칙인 해의 모든 편도함수가 있고 시각에 대해 연속이라는 것을 증명한다. 이 항목의 (2)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$, $\nu > 0$이고 힘은 $0$이다. 강한 해는 [[local-strong-solutions-for-navier-stokes|강한 해의 국소 존재]]의 것이고, $\lVert u \rVert_s$, $\langle u, v \rangle_s$, $V^s_{\mathrm{per}}$, $\mathsf{A}(u)$, $\mathsf{B}(u, v)$, $\Lambda$와 푸리에 계수는 [[periodic-flows-by-fourier-series|주기 흐름의 푸리에 계수]]의 것이다. $0 < T \le \infty$이고 $u$는 $[0, T)$ 위의 강한 해이며 $u_0 = u(0)$이다. $\widehat{u}(k, t)$는 $u(t)$의 푸리에 계수이다.

1. (**높은 노름의 부등식**) $0 < t < T$이면 모든 $s \ge 0$에서 $\lVert u(t) \rVert_s < \infty$이고, $u : (0, T) \to V^s_{\mathrm{per}}$는 노름 $\lVert \cdot \rVert_s$로 연속이다. $\lVert u \rVert_s^2$은 $(0, T)$에서 연속미분가능하고
   $$
   \begin{aligned}
   &\tfrac12\frac{d}{dt}\lVert u \rVert_s^2 \\
   &\ = -\nu\lVert u \rVert_{s+1}^2 - \langle \mathsf{B}(u, u), u \rangle_s
   \end{aligned}
   $$
   이다. $s \ge 1$이면
   $$
   \begin{aligned}
   &\frac{d}{dt}\lVert u \rVert_s^2 + \nu\lVert u \rVert_{s+1}^2 \\
   &\quad \le \frac{4^s}{\nu}\mathsf{A}(u)^2\lVert u \rVert_s^2
   \end{aligned}
   $$
   이다.
2. (**고전적인 해**) $(x, t) \in \mathbb{R}^n \times (0, T)$에서
   $$
   \widetilde{u}(x, t) = \sum_{k \in \Lambda}\widehat{u}(k, t)\,e^{i\langle k, x \rangle}
   $$
   로 둔 $\widetilde{u}$는 매끄럽다. 푸리에 계수가
   $$
   \begin{aligned}
   &\widehat{p}(k, t) \\
   &= -\frac{1}{|k|^2}\sum_{\substack{l, m \in \Lambda \\ l + m = k}}(k \cdot \widehat{u}(l, t)) \\
   &\qquad\qquad \cdot (k \cdot \widehat{u}(m, t))
   \end{aligned}
   $$
   인 급수의 합 $p(x, t) = \sum_{k \in \Lambda}\widehat{p}(k, t)e^{i\langle k, x \rangle}$도 매끄럽고, $(\widetilde{u}, p)$는 [[incompressible-navier-stokes-equations|나비에–스토크스 방정식]]의 $\mathbb{R}^n \times (0, T)$에서의 주기해이다. 시각마다 $\int_Qp = 0$이고, 이 조건을 만족하는 압력은 $p$뿐이다.
3. (**처음 시각까지**) 모든 $s \ge 0$에서 $\lVert u_0 \rVert_s < \infty$이면, 모든 차수의 $\widetilde{u}$와 $p$의 편도함수는 $\mathbb{R}^n \times [0, T)$까지 연속으로 늘어나고, 늘린 $(\widetilde{u}, p)$는 $\mathbb{R}^n \times [0, T)$에서의 주기해이다.
4. (**에너지 등식과 약한 꼴**) $0 \le t < T$이면
   $$
   \begin{aligned}
   &\lVert u(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}u \rVert^2\,ds \\
   &\quad = \lVert u_0 \rVert^2
   \end{aligned}
   $$
   이고, 모든 $\varphi \in \mathcal{V}_{\mathrm{per}}$에서
   $$
   \begin{aligned}
   &\langle u(t), J_Q\varphi \rangle - \langle u_0, J_Q\varphi \rangle \\
   &\ = -\nu\int_0^t\langle \mathsf{D}u, \mathsf{D}J_Q\varphi \rangle\,ds \\
   &\quad + \int_0^t\sum_{i=1}^{n}\sum_{j=1}^{n}\langle u_iu_j, \partial_j\varphi_i \rangle\,ds
   \end{aligned}
   $$
   이다. 여기서 $w \in \mathbf{L}^2(Q)^n$과 주기 다항식 $g$에 대하여 $\langle w_iw_j, g \rangle$는 $w_j$에 $g$를 곱한 것과 $w_i$의 내적 $\langle \mathsf{M}_gw_j, w_i \rangle$이다([[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]). 세 적분의 피적분함수는 $[0, t]$에서 연속이다.
5. (**주기해는 강한 해이다**) $(\widetilde{v}, q)$가 힘이 $0$인 나비에–스토크스 방정식의 $\mathbb{R}^n \times [0, T)$에서의 주기해이고 모든 $i$에서 $\int_Q\widetilde{v}_i(x, 0)\,dx = 0$이면, $v(t) = J_Q\widetilde{v}(\cdot, t)$는 $[0, T)$ 위의 강한 해이다. 따라서 $v(0) = u_0$이면 $v = u$이다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$, with no force. Strong solutions are those of the entry on their local existence, and $\lVert u \rVert_s$, $\langle u, v \rangle_s$, $V^s_{\mathrm{per}}$, $\mathsf{A}(u)$, $\mathsf{B}(u, v)$, $\Lambda$ and Fourier coefficients are those of the entry on periodic flows. Let $0 < T \le \infty$, let $u$ be a strong solution on $[0, T)$, and put $u_0 = u(0)$. The Fourier coefficients of $u(t)$ are $\widehat{u}(k, t)$.

1. (Inequalities for higher norms) If $0 < t < T$, then $\lVert u(t) \rVert_s < \infty$ for all $s \ge 0$, and $u : (0, T) \to V^s_{\mathrm{per}}$ is continuous for the norm $\lVert \cdot \rVert_s$. The function $\lVert u \rVert_s^2$ is continuously differentiable on $(0, T)$ with $\frac12\frac{d}{dt}\lVert u \rVert_s^2 = -\nu\lVert u \rVert_{s+1}^2 - \langle \mathsf{B}(u, u), u \rangle_s$. If $s \ge 1$, then $\frac{d}{dt}\lVert u \rVert_s^2 + \nu\lVert u \rVert_{s+1}^2 \le \frac{4^s}{\nu}\mathsf{A}(u)^2\lVert u \rVert_s^2$.
2. (A classical solution) The function $\widetilde{u}(x, t) = \sum_{k \in \Lambda}\widehat{u}(k, t)e^{i\langle k, x \rangle}$ on $\mathbb{R}^n \times (0, T)$ is smooth. So is the sum $p(x, t) = \sum_{k \in \Lambda}\widehat{p}(k, t)e^{i\langle k, x \rangle}$ of the series with Fourier coefficients $\widehat{p}(k, t) = -|k|^{-2}\sum_{l + m = k}(k \cdot \widehat{u}(l, t))(k \cdot \widehat{u}(m, t))$, the sum being over $l, m \in \Lambda$, and $(\widetilde{u}, p)$ is a periodic solution of the Navier–Stokes equations on $\mathbb{R}^n \times (0, T)$. At each time $\int_Qp = 0$, and $p$ is the only pressure with this property.
3. (Up to the initial time) If $\lVert u_0 \rVert_s < \infty$ for all $s \ge 0$, then the partial derivatives of $\widetilde{u}$ and $p$ of all orders extend continuously to $\mathbb{R}^n \times [0, T)$, and the extended $(\widetilde{u}, p)$ is a periodic solution on $\mathbb{R}^n \times [0, T)$.
4. (The energy equality and the weak form) For $0 \le t < T$ we have $\lVert u(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}u \rVert^2\,ds = \lVert u_0 \rVert^2$, and for all $\varphi \in \mathcal{V}_{\mathrm{per}}$, $\langle u(t), J_Q\varphi \rangle - \langle u_0, J_Q\varphi \rangle = -\nu\int_0^t\langle \mathsf{D}u, \mathsf{D}J_Q\varphi \rangle\,ds + \int_0^t\sum_{i,j}\langle u_iu_j, \partial_j\varphi_i \rangle\,ds$. Here, for $w \in \mathbf{L}^2(Q)^n$ and a periodic polynomial $g$, $\langle w_iw_j, g \rangle$ means the inner product $\langle \mathsf{M}_gw_j, w_i \rangle$ of $w_i$ with the product of $w_j$ and $g$, as in the entry on multiplication by bounded functions. The integrands are continuous on $[0, t]$.
5. (Periodic solutions are strong solutions) Let $(\widetilde{v}, q)$ be a periodic solution on $\mathbb{R}^n \times [0, T)$ of the Navier–Stokes equations without force, with $\int_Q\widetilde{v}_i(x, 0)\,dx = 0$ for all $i$. Then $v(t) = J_Q\widetilde{v}(\cdot, t)$ is a strong solution on $[0, T)$. Hence $v = u$ if $v(0) = u_0$.
:::

## 직관

강한 해의 정의에는 $x$로 두 번 미분한 것까지만 나옵니다. 그런데도 해는 무한히 여러 번 미분할 수 있습니다. 까닭은 점성입니다. 점성은 진동수 $k$인 물결을 $e^{-\nu|k|^2t}$의 빠르기로 지우므로, 시간이 조금만 지나도 잔물결은 거의 남지 않습니다. 열방정식의 해가 처음 자료보다 매끄러워지는 것과 같습니다. 대류항이 새 잔물결을 만들지만, 기울기가 눌려 있는 동안은 점성을 이기지 못합니다.

(1)의 부등식은 이 일을 모든 차수에서 한꺼번에 말합니다. 눈여겨볼 것은 오른쪽의 계수가 차수와 거의 관계없이 $\mathsf{A}(u)^2$이라는 점입니다. 곧 $\int\mathsf{A}(u)^2$만 유한하면 모든 차수의 노름이 함께 눌립니다. 어떤 차수는 괜찮은데 더 높은 차수가 먼저 무너지는 일은 없습니다.

시각에 대한 매끄러움은 방정식에서 공짜로 나옵니다. 방정식은 $\partial_tu$를 $x$의 미분만으로 적어 주므로, $x$로 얼마든지 미분할 수 있으면 $t$로도 얼마든지 미분할 수 있습니다.

(5) 덕분에 강한 해는 새로운 종류의 해가 아닙니다. 평균이 $0$인 매끄러운 흐름은 모두 강한 해이고, 강한 해는 $t > 0$에서 모두 매끄러운 흐름입니다. 강한 해라는 말은 처음 속도가 매끄럽지 않아도 되게 하려고 넓힌 것입니다.

## 증명

:::idea
아무 시각 $t_0$에서 다시 시작해 얻은 해는 유일성 때문에 원래의 해이고, 갈레르킨 어림에서 얻은 높은 노름의 어림을 갖는다. 시각 미분은 방정식으로 바꾸고, 급수는 항별로 미분한다.
:::

:::hint
$[a, b] \subset (0, T)$에서 $\lVert u \rVert_1$은 유계이다. 그래서 다시 시작한 해가 있는 시간의 길이를 $t_0$과 관계없이 잡을 수 있다.
:::

:::hint
$|\widehat{u}(k, t)| \le (2\pi)^{-n/2}|k|^{-s}\lVert u(t) \rVert_s$이다. $s$를 크게 잡으면 몇 번 미분한 급수든 수렴하는 수의 급수로 눌린다.
:::

:::proof
강한 해의 국소 존재 항목의 (1)–(4)를 국소 (1)–국소 (4)로, 푸리에 계수 항목의 번호를 계수 (1), 계수 (2), 계수 (4), 계수 (5)로 부른다.

**1의 증명.** $0 < a < b < T$라 하자. $\lVert u \rVert_1$은 $[0, b]$에서 연속이므로 어떤 $B_0 > 0$ 이하이다. 국소 (3)에서 $\tau = \frac{4\nu^3}{27B_0^4}$으로 잡으면, 모든 $t_0 \in [0, b]$에서 $u(t_0)$을 처음 속도로 하는 강한 해가 $[0, \tau]$에서 있고, 국소 (2)의 가정이 $T = \tau$와 $B = 2^{1/4}B_0$으로 성립한다($u(t_0) = 0$이면 해는 $0$이다). 국소 (4)에 의해 이 해는 $t_0 + \tau$나 $T$에 이를 때까지 $u(t_0 + \cdot)$이다. 그러므로 국소 (2)에 의해, $0$ 이상인 정수 $j$와 $0 < r \le \tau$, $t_0 + r < T$에서
$$
\lVert u(t_0 + r) \rVert_{j+1}^2 \le r^{-j}K_jB^2
$$
이고 $K_j$는 $t_0$과 관계없다. $r = \min\{a, \tau\}$, $t_0 = t - r$로 두면 $[a, b]$에서 $\lVert u(t) \rVert_s$는 모든 $s$에서 유계이다. $u$는 $H_{\mathrm{per}}$로의 연속함수이므로 $\lVert u(t) - u(t') \rVert_s^2 \le \lVert u(t) - u(t') \rVert\lVert u(t) - u(t') \rVert_{2s}$에서(계수 (1)의 (iii)) $\lVert \cdot \rVert_s$로도 연속이다.

$g = \nu\operatorname{lap} u - \mathsf{B}(u, u)$라 하자. 계수 (4)의 (iii)과 $\mathsf{B}(u, u) - \mathsf{B}(v, v) = \mathsf{B}(u, u - v) + \mathsf{B}(u - v, v)$에 의해 $g$도 모든 $s$에서 $\lVert \cdot \rVert_s$로 연속이다. 푸리에 계수에 $|k|^s$을 곱하는 사상을 $L_s$로 쓰자. $L_su$와 $L_sg$는 $(0, T)$에서 $H_{\mathrm{per}}$로의 연속함수이고, 계수가 유한 개만 $0$이 아닌 $h \in H_{\mathrm{per}}$에서 $\langle L_su, h \rangle = \langle u, L_sh \rangle$의 미분은 $\langle g, L_sh \rangle = \langle L_sg, h \rangle$이다. 이런 $h$는 조밀하므로 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 (2)의 (ii)에 의해 $L_su$는 연속미분가능하고 $(L_su)' = L_sg$이다 $(*)$. 같은 항목의 (2)의 (i)에 의해 $\frac12\frac{d}{dt}\lVert u \rVert_s^2 = \langle g, u \rangle_s$이고 이것이 적힌 등식이다. $s \ge 1$이면 계수 (4)의 (iii)에 의해
$$
\begin{aligned}
&2|\langle \mathsf{B}(u, u), u \rangle_s| \\
&\ \le 2 \cdot 2^s\mathsf{A}(u)\lVert u \rVert_s\lVert u \rVert_{s+1} \\
&\ \le \nu\lVert u \rVert_{s+1}^2 + \frac{4^s}{\nu}\mathsf{A}(u)^2\lVert u \rVert_s^2
\end{aligned}
$$
이므로 부등식이 나온다.

**2의 증명: 매끄러움.** $(0, T)$에서 정의된 $v$가 모든 $s$에서 $(*)$의 뜻으로 몇 번이든 연속미분가능한지를 본다. $\mathsf{B}$는 두 자리에 대하여 각각 선형이고 계수 (4)의 (iii)과 $\mathsf{A}(v) \le \lVert v \rVert_2$에 의해, $s \ge 2$에서 $\lVert \mathsf{B}(v, w) \rVert_{s-1} \le 2^s\lVert v \rVert_s\lVert w \rVert_s$이다. 그러므로 $v$와 $w$가 모든 $s$에서 연속미분가능하면 $\mathsf{B}(v, w)$도 그렇고 미분은 $\mathsf{B}(v', w) + \mathsf{B}(v, w')$이다. $u' = \nu\operatorname{lap} u - \mathsf{B}(u, u)$의 오른쪽에 이것을 되풀이해 쓰면, $u$는 모든 $s$에서 몇 번이든 연속미분가능하다.

$[a, b] \subset (0, T)$, $0$ 이상인 정수 $r$, 실수 $s \ge 0$에 대하여 $[a, b]$에서 $|\partial_t^r\widehat{u}(k, t)| \le C|k|^{-s}$인 $C$가 있다. $C$는 $a$, $b$, $r$, $s$에 따르고 $k$와 관계없다. 급수를 $t$로 $r$번, $x$로 $d$번 편미분한 항은 $C|k|^{d-s}$ 이하이고, $s > d + n$이면 $\sum_{k \in \Lambda}|k|^{d-s} < \infty$이다. [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (1), (5)에 의해($\Lambda$의 원소에 번호를 붙인다) $\widetilde{u}$는 $\mathbb{R}^n \times (0, T)$에서 매끄럽고 항마다 미분한다.

$\widehat{p}(k, t)$도 이런 어림을 갖는다. 곱의 미분으로 $\partial_t^r\widehat{p}$은 $\partial_t^{r'}\widehat{u}(l)$과 $\partial_t^{r - r'}\widehat{u}(m)$의 곱의 합이 되고, $l + m = k$이면 $|l| \ge |k|/2$이거나 $|m| \ge |k|/2$이므로 $\sum_{l + m = k}|l|^{-\sigma}|m|^{-\sigma} \le 2 \cdot 2^\sigma|k|^{-\sigma}\sum_{l \in \Lambda}|l|^{-\sigma}$이기 때문이다($\sigma > n$). 합과 미분을 바꾸는 것은 고르게 수렴하기 때문이다. 그러므로 $p$도 매끄럽다. $\widehat{p}(-k, t) = \overline{\widehat{p}(k, t)}$이므로 $p$의 값은 실수이다.

**2의 증명: 방정식.** $(\widetilde{u} \cdot \nabla)\widetilde{u}$의 $k$번째 계수는 $k \in \Lambda$일 때
$$
c(k) = i\sum_{l + m = k}(\widehat{u}(l) \cdot k)\,\widehat{u}(m)
$$
이고 $k = 0$일 때 $0$이다($\widehat{u}(l) \cdot m = \widehat{u}(l) \cdot k$). $\mathsf{B}(u, u)$의 계수는 $\Pi_kc(k) = c(k) - |k|^{-2}(c(k) \cdot k)k$이고, $|k|^{-2}(c(k) \cdot k) = -i\,\widehat{p}(k)$이므로 $\Pi_kc(k) = c(k) + ik\,\widehat{p}(k)$이다. 따라서 $u' = \nu\operatorname{lap} u - \mathsf{B}(u, u)$의 계수의 식은 $\partial_t\widetilde{u} + (\widetilde{u} \cdot \nabla)\widetilde{u} + \operatorname{grad} p - \nu\operatorname{lap}\widetilde{u}$의 모든 푸리에 계수가 $0$이라는 것이다. 연속인 주기함수의 푸리에 계수가 모두 $0$이면 그 함수는 $0$이므로(계수 (1)의 (v)) 방정식이 성립한다. $k \cdot \widehat{u}(k) = 0$이므로 $\operatorname{div}\widetilde{u} = 0$이다. 압력은 시각만의 함수만큼만 달라질 수 있으므로(나비에–스토크스 방정식 항목의 (1)) 평균이 $0$이면 하나뿐이다.

**3의 증명.** $u_0 \ne 0$이라 하고 (1)의 증명처럼 $t_0 = 0$에서 $\tau$를 잡는다. 갈레르킨 어림 $u_M$에서, $s \ge 1$이면 (1)의 마지막 계산이 그대로 성립한다($\mathsf{T}_M$은 $u_M$과의 내적에서 사라진다). 그론월 부등식([[gronwall-inequality|그론월 부등식]]의 (1))에 의해 $[0, \tau]$에서
$$
\begin{aligned}
&\lVert u_M(t) \rVert_s^2 \\
&\ \le \lVert u_0 \rVert_s^2\exp\Bigl(\frac{4^s}{\nu}\int_0^\tau\mathsf{A}(u_M)^2\Bigr)
\end{aligned}
$$
이고, 국소 (1)의 마지막 부등식을 적분하면 $\nu\int_0^\tau\lVert u_M \rVert_2^2 \le B^2 + \frac{27}{16\nu^3}B^6\tau$이고 $\mathsf{A}(u_M) \le \lVert u_M \rVert_2$이므로(계수 (2)의 (i)) 지수의 적분은 $M$과 관계없이 눌린다. 계수마다 극한을 취하면 $\lVert u(t) \rVert_s$가 $[0, \tau]$에서 유계이다. 그러면 (1)의 증명의 연속성, $g$의 연속성, $(*)$이 $[0, T)$에서 그대로 성립한다. 힐베르트 공간 값 함수 항목의 (2)의 (ii)는 끝점을 가진 구간에도 쓸 수 있고, $\langle u, h \rangle$는 $[0, T)$에서 연속이며 $(0, T)$에서의 도함수 $\langle g, h \rangle$가 $0$까지 연속이므로 $0$에서의 오른쪽 미분계수도 $\langle g(0), h \rangle$이기 때문이다. 따라서 (2)의 계수의 어림이 $[0, b]$에서 성립하고, 미분한 급수는 모두 $\mathbb{R}^n \times [0, b]$에서 고르게 수렴하므로 연속으로 늘어난다. $t$에 대한 오른쪽 미분계수도 늘린 값과 같고, 방정식은 극한에서도 성립한다.

**4의 증명.** (1)의 등식에서 $s = 0$이면 $\langle \mathsf{B}(u, u), u \rangle = 0$이므로 $0 < \delta < t$에서 $\lVert u(t) \rVert^2 + 2\nu\int_\delta^t\lVert u \rVert_1^2 = \lVert u(\delta) \rVert^2$이다. $\lVert u \rVert_1$은 $0$까지 연속이므로 $\delta \to 0^+$로 보낸다. 약한 꼴은 (다)에 $J_Q\varphi$를 내적해 같은 일을 한 것이다. $-\langle \mathsf{B}(u, u), J_Q\varphi \rangle = \langle \mathsf{B}(u, J_Q\varphi), u \rangle$이고(계수 (4)의 (ii)), 같은 (4)의 (i)과 $\mathbb{P}u = u$에 의해 이것은 $t > 0$에서 $\int_Q\langle (\widetilde{u} \cdot \nabla)\varphi, \widetilde{u} \rangle = \sum_{i,j}\langle u_iu_j, \partial_j\varphi_i \rangle$이다. $\langle \mathsf{M}_gw_j, w_i \rangle$는 $w \in \mathbf{L}^2(Q)^n$에 대하여 연속이고 $u : [0, T) \to H_{\mathrm{per}}$가 연속이므로 피적분함수는 $0$까지 연속이다.

**5의 증명.** 평균은 모든 시각에 $0$이다([[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 (6)). 계수 (5)에 의해 $v(t) \in H_{\mathrm{per}}$, $\lVert v(t) \rVert_2 < \infty$이다. $\widetilde{v}$, $\partial_j\widetilde{v}$, $\operatorname{lap}\widetilde{v}$, $\partial_t\widetilde{v}$는 $\mathbb{R}^n \times [0, T)$에서 연속이고 주기적이므로, 이들이 주는 $t$의 함수는 $\mathbf{L}^2(Q)^n$으로의 연속함수이다(힐베르트 공간 값 함수 항목의 (4)의 (i)). 연속미분가능한 주기함수의 약한 도함수는 보통의 도함수가 준다. 그래서 (가)와 (나)가 성립하고, $\lVert v \rVert_2^2$은 $0$까지 연속이므로 이상적분은 보통의 적분이다.

$h \in H_{\mathrm{per}}$의 계수가 유한 개만 $0$이 아니면 계수 (5)에 의해 $\langle v, h \rangle$의 미분은 $\langle \nu\operatorname{lap} v - \mathsf{B}(v, v), h \rangle$이다. 계수 (4)의 (i)에 의해 $\mathsf{B}(v, v) = \mathbb{P}J_Q((\widetilde{v} \cdot \nabla)\widetilde{v})$는 연속이므로 다시 힐베르트 공간 값 함수 항목의 (2)의 (ii)에서 (다)가 나온다. 마지막 말은 국소 (4)이다.
:::

## 예시와 반례

:::example[물결 하나의 압력]
$n = 2$이고 $\widetilde{u}(x, t) = e^{-2\nu t}(\sin x_1\cos x_2, -\cos x_1\sin x_2)$인 흐름을 봅시다. 대류항은 기울기이고
$$
p(x, t) = \frac{e^{-4\nu t}}{4}(\cos 2x_1 + \cos 2x_2)
$$
입니다. 평균은 $0$입니다. 속도의 진동수는 $|k| = \sqrt2$뿐인데 압력에는 진동수 $(2, 0)$과 $(0, 2)$가 나타납니다. (2)의 식에서 $l + m = k$인 두 진동수가 더해지기 때문입니다.
:::

:::example[매끄러움은 처음 속도가 아니라 점성에서 나온다]
$u_0$의 푸리에 계수의 크기가 $|k|^{-3}$쯤이고 $n = 3$이면 $\lVert u_0 \rVert_1$은 유한하지만 $\lVert u_0 \rVert_2$는 무한합니다. $\sum|k|^{-4} < \infty$이고 $\sum|k|^{-2} = \infty$이기 때문입니다. 이 $u_0$는 두 번 미분한 것이 제곱적분가능하지 않지만, 강한 해는 $t > 0$이면 매끄럽습니다.
:::

:::counterexample[처음 시각의 매끄러움에는 가정이 필요하다]
(3)의 가정을 빼면 결론이 거짓입니다. 결론이 성립하면 $\widetilde{u}(\cdot, 0)$이 매끄러운 주기 벡터장이고 모든 $\lVert u_0 \rVert_s$가 유한해야 합니다. 그러므로 위의 예의 $u_0$에서는 $\widetilde{u}$의 모든 편도함수가 $t = 0$까지 연속으로 늘어날 수 없습니다.
:::

:::counterexample[압력의 평균을 정하지 않으면]
$p$에 시각만의 매끄러운 함수를 더해도 주기해입니다. 더하는 함수가 시각에 대하여 매끄럽지 않아도 방정식은 성립합니다. 압력이 매끄럽다는 (2)의 말은 평균을 $0$으로 정한 압력에 대한 것입니다.
:::

## 확인 질문

:::check[강한 해 $u$와 $0 < b < T$가 있고 $\int_0^b\mathsf{A}(u)^2\,dt$의 값을 안다. $s \ge 1$일 때 $0 < a < b$에서 $\lVert u(b) \rVert_s$를 $\lVert u(a) \rVert_s$로 어떻게 누르는가?]
(1)의 부등식에서 $\nu\lVert u \rVert_{s+1}^2$을 버리고 그론월 부등식을 쓰면
$$
\begin{aligned}
&\lVert u(b) \rVert_s^2 \\
&\ \le \lVert u(a) \rVert_s^2\exp\Bigl(\frac{4^s}{\nu}\int_a^b\mathsf{A}(u)^2\,dt\Bigr)
\end{aligned}
$$
입니다. 지수는 $\int_0^b\mathsf{A}(u)^2$으로 눌립니다.
:::

:::check[(5)에서 평균이 $0$이라는 조건을 빼면 무엇이 깨지는가?]
$v(t)$가 $H_{\mathrm{per}}$의 원소가 아니게 됩니다. $H_{\mathrm{per}}$의 벡터장은 평균이 $0$이기 때문입니다. 평균이 $a$인 주기해는 속도 $a$로 움직이는 관찰자의 좌표로 옮기면 평균이 $0$인 주기해가 되고, 거기에 (5)를 씁니다.
:::
