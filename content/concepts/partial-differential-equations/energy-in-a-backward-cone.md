---
title: 거꾸로 선 빛원뿔 안의 에너지
title_en: Energy in a Backward Light Cone
aliases: [파동의 국소 에너지, 거꾸로 선 빛원뿔, 원뿔 안의 에너지 부등식, 에너지 밀도, 움직이는 공 위의 적분의 미분, energy in a backward light cone, local energy inequality, energy density of a wave, domain of dependence inequality]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35B45", "35L15"]
level: grad
summary: 꼭짓점이 미래에 있고 시각이 흐를수록 속력 c 로 줄어드는 공 안의 파동의 에너지를 미분한다. 공의 경계에서 빠지는 양이 들어오는 양보다 적지 않으므로 외력이 없으면 에너지가 늘지 않는다. 외력과 낮은 차수의 항이 있을 때의 어림도 얻는다.
requires: [wave-equation-in-several-dimensions, energy-of-the-wave-equation, spherical-mean-in-rn, polar-coordinates-in-rn, divergence-theorem-on-balls-in-rn, parameter-integrals-over-open-sets, change-of-variables-on-open-sets, integral-on-an-open-set, square-integrable-functions-on-an-open-set, symmetry-of-mixed-partial-derivatives, continuous-partials-imply-differentiable, chain-rule-along-a-curve, derivative-rules, derivative-and-monotonicity, fundamental-theorem-of-calculus-second-form, exponential-function, heine-borel-in-rn, open-ball, cauchy-schwarz-inequality, standard-inner-product, norm-in-inner-product-space, volume-of-the-n-ball, interval, finite-sum-of-reals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Uniqueness of the Solution 절, wave_equ_Rn.tex:85–245"
    checked: original
    note: "출처는 외력이 없는 해에서 줄어드는 공 위의 에너지 E(t) 를 미분해 E′(t) ≤ 0 을 얻는다. 증명의 길은 같고, 공 위의 적분을 미분하는 계산은 출처의 메모(223–245행)에 해당한다. 출처는 t = s/√c 로 바꾸어 c = 1 로 만든다고 적지만, c = 1 이 되게 하는 치환은 t = s/c 이다. 이 항목은 c 를 없애지 않고 계산하며, 외력과 낮은 차수의 항이 있는 (3), (4)의 어림을 더했다."
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "3.3.3절, 식 (3.76)–(3.93) (pp.74–77)"
    checked: original
    note: "전파 속도가 1 인 파동방정식에서, 위쪽을 자른 원뿔의 경계에 대한 적분으로 윗면의 에너지가 밑면의 에너지 이하라는 것 (3.80)을 얻고, 그것으로 u² 의 적분을 어림한다 (3.89). 앞의 것은 (2)에서 따라 나오는 부등식이고, 뒤의 것은 에너지에 u² 을 더해 어림하는 (4)와 견줄 수 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$와 $t_0$은 양의 실수이며 $p \in \mathbb{R}^n$이다. 점 $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$과 $U \times I$에서의 해는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다. [[open-ball|열린 공과 닫힌 공]]은 $B(p, r)$, $C(p, r)$로 쓴다. 단위구면 위의 평균 $\mathsf{m}$과 단위공의 부피 $\kappa_n$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], 열린집합 위의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다.

**거꾸로 선 빛원뿔.**
$$
\begin{aligned}
&\Gamma(p, t_0) = \{(x, t) : \\
&\quad 0 \le t \le t_0,\ \lVert x - p \rVert \le c(t_0 - t)\}
\end{aligned}
$$
를 꼭짓점이 $(p, t_0)$인 **거꾸로 선 빛원뿔**(backward light cone)이라 한다. $0 \le t < t_0$일 때 $\rho(t) = c(t_0 - t)$, $B_t = B(p, \rho(t))$로 쓴다.

$U \subseteq \mathbb{R}^n$은 $C(p, ct_0) \subseteq U$인 열린집합이고 $I$는 $[0, t_0] \subseteq I$인 구간이다. $u : U \times I \to \mathbb{R}$는 어떤 외력에 대한 방정식의 $U \times I$에서의 해이고, $h : \Gamma(p, t_0) \to \mathbb{R}$는 연속이며 $0 < t < t_0$인 $\Gamma(p, t_0)$의 모든 점에서
$$
\partial_t\partial_tu = c^2\operatorname{lap} u + h
$$
라 하자. 곧 이 식은 원뿔에서만 요구한다.

**에너지 밀도.** $U \times I$에서
$$
e_u = \tfrac{1}{2}(\partial_tu)^2 + \tfrac{c^2}{2}\lVert \operatorname{grad} u \rVert^2
$$
으로 정한 연속함수 $e_u$를 $u$의 **에너지 밀도**(energy density)라 하고, $0 \le t < t_0$에서
$$
\Phi(t) = \int_{B_t} e_u(x, t)\,dx
$$
로 둔다.

다음이 성립한다.

1. (**에너지의 흐름**) $0 < t < t_0$인 $\Gamma(p, t_0)$의 모든 점에서
   $$
   \begin{aligned}
   \partial_te_u &= \operatorname{div}(c^2\,\partial_tu\operatorname{grad} u) \\
   &\quad + h\,\partial_tu
   \end{aligned}
   $$
   이다.
2. (**줄어드는 공 안의 에너지**) $\Phi$는 $[0, t_0)$에서 연속이고 $(0, t_0)$에서 미분가능하다. $0 < t < t_0$이고 $\rho = \rho(t)$이면
   $$
   \begin{aligned}
   \Phi'(t) &= \int_{B_t} h\,\partial_tu\,dx \\
   &\quad - c\,n\kappa_n\rho^{n-1}\,\mathsf{m}(k_t)
   \end{aligned}
   $$
   이다. 여기서 단위벡터 $\omega$에 대하여 $y = p + \rho\omega$로 쓸 때
   $$
   \begin{aligned}
   &k_t(\omega) = e_u(y, t) \\
   &\ - c\,\partial_tu(y, t)\langle \operatorname{grad} u(y, t), \omega \rangle
   \end{aligned}
   $$
   이고 $k_t(\omega) \ge 0$이다. 따라서 $\Phi'(t) \le \int_{B_t} h\,\partial_tu\,dx$이다.
3. (**외력이 있을 때의 크기**) $0 \le t < t_0$이면
   $$
   \begin{aligned}
   &\Phi(t)^{1/2} \le \Phi(0)^{1/2} \\
   &\ + \frac{1}{\sqrt{2}}\int_0^t \Bigl(\int_{B_s} h(x, s)^2dx\Bigr)^{1/2}ds
   \end{aligned}
   $$
   이다. 특히 $h = 0$이면 $\Phi$는 [[derivative-and-monotonicity|단조감소]]이다.
4. (**낮은 차수의 항**) $a, q, h_1 : \Gamma(p, t_0) \to \mathbb{R}$와 $b : \Gamma(p, t_0) \to \mathbb{R}^n$이 연속이고, $\Gamma(p, t_0)$에서
   $$
   \begin{aligned}
   h &= a\,\partial_tu + \langle b, \operatorname{grad} u \rangle \\
   &\quad + qu + h_1
   \end{aligned}
   $$
   이며 $|a| \le A$, $\lVert b \rVert \le B$, $|q| \le Q$라 하자. $K = 2A + B/c + Q + 2$이고
   $$
   \Psi(t) = \int_{B_t} \bigl(e_u + \tfrac{1}{2}u^2\bigr)(x, t)\,dx
   $$
   이면 $0 \le t < t_0$에서
   $$
   \begin{aligned}
   &\Psi(t) \le e^{Kt}\Bigl(\Psi(0) \\
   &\ + \frac{1}{2}\int_0^t\int_{B_s} h_1(x, s)^2\,dx\,ds\Bigr)
   \end{aligned}
   $$
   이다.
5. (**움직이는 공 위의 적분**) $w : U \times I \to \mathbb{R}$가 연속이고, $U \times I^\circ$의 모든 점에서 $\partial_tw$가 있으며 $\partial_tw : U \times I^\circ \to \mathbb{R}$가 연속이라 하자. $0 \le t < t_0$에서 $\Theta(t) = \int_{B_t} w(x, t)\,dx$로 두면 $\Theta$는 $[0, t_0)$에서 연속이고, $0 < t < t_0$에서 미분가능하며
   $$
   \begin{aligned}
   \Theta'(t) &= \int_{B_t} \partial_tw(x, t)\,dx \\
   &\quad - c\,n\kappa_n\rho^{n-1}\,\mathsf{m}(w_t)
   \end{aligned}
   $$
   이다. 여기서 $\rho = \rho(t)$이고 $w_t(\omega) = w(p + \rho\omega, t)$이다.
:::

:::english
Let $n$ be a natural number, $c$ and $t_0$ positive real numbers and $p \in \mathbb{R}^n$. Points $(x, t)$, the symbols $\partial_t$, $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$ and solutions on $U \times I$ are those of the entry on the wave equation in several dimensions. Open and closed balls are written $B(p, r)$ and $C(p, r)$. The mean $\mathsf{m}$ over the unit sphere and the volume $\kappa_n$ of the unit ball are those of the entry on spherical means, and integrals over open sets are those of their entry.

**The backward light cone.** The set $\Gamma(p, t_0) = \{(x, t) : 0 \le t \le t_0,\ \lVert x - p \rVert \le c(t_0 - t)\}$ is the **backward light cone** with vertex $(p, t_0)$. For $0 \le t < t_0$ write $\rho(t) = c(t_0 - t)$ and $B_t = B(p, \rho(t))$.

Let $U \subseteq \mathbb{R}^n$ be open with $C(p, ct_0) \subseteq U$ and let $I$ be an interval with $[0, t_0] \subseteq I$. Let $u : U \times I \to \mathbb{R}$ be a solution on $U \times I$ of the equation with some forcing term, let $h : \Gamma(p, t_0) \to \mathbb{R}$ be continuous, and suppose $\partial_t\partial_tu = c^2\operatorname{lap} u + h$ at all points of $\Gamma(p, t_0)$ with $0 < t < t_0$. Thus this equation is required in the cone only.

**Energy density.** The continuous function $e_u = \frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$ on $U \times I$ is the **energy density** of $u$. For $0 \le t < t_0$ put $\Phi(t) = \int_{B_t} e_u(x, t)\,dx$.

The following hold.

1. (Flow of energy) At all points of $\Gamma(p, t_0)$ with $0 < t < t_0$, $\partial_te_u = \operatorname{div}(c^2\,\partial_tu\operatorname{grad} u) + h\,\partial_tu$.
2. (Energy in the shrinking ball) $\Phi$ is continuous on $[0, t_0)$ and differentiable on $(0, t_0)$. For $0 < t < t_0$ and $\rho = \rho(t)$, $\Phi'(t) = \int_{B_t} h\,\partial_tu\,dx - c\,n\kappa_n\rho^{n-1}\,\mathsf{m}(k_t)$, where for a unit vector $\omega$ and $y = p + \rho\omega$ we put $k_t(\omega) = e_u(y, t) - c\,\partial_tu(y, t)\,\langle \operatorname{grad} u(y, t), \omega \rangle$, and $k_t(\omega) \ge 0$. Hence $\Phi'(t) \le \int_{B_t} h\,\partial_tu\,dx$.
3. (Size in the presence of a forcing term) For $0 \le t < t_0$, $\Phi(t)^{1/2} \le \Phi(0)^{1/2} + \frac{1}{\sqrt{2}}\int_0^t \bigl(\int_{B_s} h(x, s)^2\,dx\bigr)^{1/2}ds$. In particular, $\Phi$ is decreasing (in the weak sense) if $h = 0$.
4. (Lower-order terms) Let $a, q, h_1 : \Gamma(p, t_0) \to \mathbb{R}$ and $b : \Gamma(p, t_0) \to \mathbb{R}^n$ be continuous with $h = a\,\partial_tu + \langle b, \operatorname{grad} u \rangle + qu + h_1$ on $\Gamma(p, t_0)$, and let $|a| \le A$, $\lVert b \rVert \le B$, $|q| \le Q$. Put $K = 2A + B/c + Q + 2$ and $\Psi(t) = \int_{B_t} (e_u + \frac{1}{2}u^2)(x, t)\,dx$. Then $\Psi(t) \le e^{Kt}\bigl(\Psi(0) + \frac{1}{2}\int_0^t\int_{B_s} h_1(x, s)^2\,dx\,ds\bigr)$ for $0 \le t < t_0$.
5. (Integrals over a moving ball) Let $w : U \times I \to \mathbb{R}$ be continuous, and suppose $\partial_tw$ exists at every point of $U \times I^\circ$ and is continuous there. For $0 \le t < t_0$ put $\Theta(t) = \int_{B_t} w(x, t)\,dx$. Then $\Theta$ is continuous on $[0, t_0)$, and for $0 < t < t_0$ it is differentiable with $\Theta'(t) = \int_{B_t} \partial_tw(x, t)\,dx - c\,n\kappa_n\rho^{n-1}\,\mathsf{m}(w_t)$, where $\rho = \rho(t)$ and $w_t(\omega) = w(p + \rho\omega, t)$.
:::

## 직관

시각 $t_0$에 점 $p$에 서 있는 사람에게 영향을 줄 수 있는 것은 무엇일까요? 파동이 속력 $c$로 온다면, 시각 $t$에 $p$에서 거리 $c(t_0 - t)$보다 먼 곳에 있던 것은 제때 닿지 못합니다. 닿을 수 있는 곳만 모은 것이 거꾸로 선 빛원뿔이고, 시각마다 자른 단면이 줄어드는 공 $B_t$입니다.

이 공 안의 에너지가 변하는 까닭은 세 가지입니다. 외력이 안에서 일을 하고($\int h\,\partial_tu$), 공의 경계를 지나 에너지가 흘러들거나 나가고($c^2\,\partial_tu\operatorname{grad} u$의 흐름), 공이 줄어들면서 바깥으로 밀려나는 몫이 생깁니다($-c$에 경계의 에너지 밀도를 곱한 것). 에너지가 흘러드는 빠르기는 경계의 넓이마다 $c^2|\partial_tu|\,\lVert \operatorname{grad} u \rVert$를 넘지 않고, 이것은 $c\,e_u$를 넘지 않습니다. 곧 에너지는 속력 $c$보다 빨리 흐르지 못하는데 공의 경계는 속력 $c$로 물러나므로, 흘러드는 것이 밀려나는 것을 이기지 못합니다. (2)의 $k_t \ge 0$이 그 말입니다.

에너지에는 $u$ 자신이 들어 있지 않습니다. 방정식에 $qu$가 있으면 $u$의 크기도 함께 다스려야 하므로 (4)에서는 $\frac{1}{2}u^2$을 더합니다. 이것을 더해도 공이 줄어드는 데서 나오는 항은 $-\frac{c}{2}u^2$이라 도움이 되는 부호입니다.

## 증명

:::idea
공의 반지름 $r$과 시각 $s$를 따로 움직이는 두 변수 함수 $H(r, s) = \int_{B(p,r)} w(x, s)\,dx$를 만든다. 두 편도함수를 구한 뒤 $r = c(t_0 - s)$를 따라 연쇄법칙을 쓰면 (5)이다. (2)는 여기에 에너지의 흐름과 공 위의 발산 정리를 넣은 것이다.
:::

:::hint
$k_t$를 제곱의 합으로 적을 수 있다. $\operatorname{grad} u$를 $\omega$ 방향의 성분과 그에 수직인 성분으로 나눈다.
:::

:::hint
(3)에서 $\Phi^{1/2}$을 미분하고 싶지만 $\Phi$가 $0$일 수 있다. $\Phi + \varepsilon$의 제곱근을 미분한 뒤 $\varepsilon$을 $0$으로 보낸다.
:::

:::proof
$\Gamma = \Gamma(p, t_0)$으로 쓴다. $\Gamma$는 닫혀 있고 유계이므로 [[heine-borel-in-rn|하이네–보렐 정리]]에 의해 콤팩트이고, 그 위의 연속함수는 유계이다. $[0, t_0] \subseteq I$이므로 $(0, t_0) \subseteq I^\circ$이다.

**움직이는 공의 연속.** 연속함수 $w : \Gamma \to \mathbb{R}$에 대하여 $t \in [0, t_0)$에서의 값이 $\int_{B_t} w(x, t)\,dx$인 함수는 연속이다. 실제로 [[change-of-variables-on-open-sets|열린집합 위의 변수 변환]]의 (3)과 (5)에 의해 이 값은
$$
\rho(t)^n\int_{B(0,1)} w(p + \rho(t)z, t)\,dz
$$
이고, 피적분함수는 $(t, z)$의 연속함수이며 크기가 $|w|$의 최댓값을 넘지 않는다. $B(0, 1)$ 위의 상수함수는 적분이 유한하므로 [[parameter-integrals-over-open-sets|매개변수가 있는 열린집합 위의 적분]]의 (1)을 쓸 수 있다. 이 사실을 $(\dagger)$라 하자.

**5의 증명.** $\Theta$의 연속은 $(\dagger)$이다. $R = ct_0$이라 하고 $0 < r < R$, $s \in (0, t_0)$에서
$$
H(r, s) = \int_{B(p,r)} w(x, s)\,dx
$$
로 둔다. $C(p, R) \subseteq U$이므로 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (5)에 의해
$$
\partial_1H(r, s) = n\kappa_nr^{n-1}\,\mathsf{m}(w_{r,s})
$$
이다. 여기서 $w_{r,s}(\omega) = w(p + r\omega, s)$이다. $(r, s, \omega)$의 함수 $w(p + r\omega, s)$가 연속이므로 [[spherical-mean-in-rn|구면 위의 평균]]의 (5)에 의해 $\partial_1H$는 연속이다.

$s_0 \in (0, t_0)$이면 $s_0$을 안쪽 점으로 갖는 닫힌구간 $I_0 \subseteq (0, t_0)$을 잡는다. $\partial_tw$는 콤팩트 집합 $C(p, R) \times I_0$에서 유계이므로, 매개변수가 있는 열린집합 위의 적분의 (4)를 $B(p, r)$에서 써서
$$
\partial_2H(r, s) = \int_{B(p,r)} \partial_tw(x, s)\,dx
$$
를 얻는다. 이 값은 $r^n\int_{B(0,1)} \partial_tw(p + rz, s)\,dz$이므로 $(\dagger)$와 같은 까닭으로 $(r, s)$의 연속함수이다.

$\partial_1H$와 $\partial_2H$가 연속이므로 [[continuous-partials-imply-differentiable|H 는 미분가능]]하다. $0 < t < t_0$이면 $0 < \rho(t) < R$이고 $\Theta(t) = H(\rho(t), t)$이므로, [[chain-rule-along-a-curve|곡선을 따르는 연쇄법칙]]의 (2)에 의해 $\Theta'(t) = -c\,\partial_1H(\rho(t), t) + \partial_2H(\rho(t), t)$이다. 이것이 (5)이다.

**1의 증명.** $U \times I^\circ$에서 $u$는 두 번 연속미분가능하므로 $\partial_tu\operatorname{grad} u$는 연속미분가능하고, [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{div}(c^2\,\partial_tu\operatorname{grad} u) \\
&= c^2\sum_{j=1}^{n} \partial_ju\,\partial_t\partial_ju + c^2\,\partial_tu\operatorname{lap} u
\end{aligned}
$$
이다. 한편 $\partial_te_u = \partial_tu\,\partial_t\partial_tu + c^2\sum_{j=1}^{n} \partial_ju\,\partial_t\partial_ju$이다. 두 식의 차는 $\partial_tu(\partial_t\partial_tu - c^2\operatorname{lap} u)$이고, 이것은 $0 < t < t_0$인 $\Gamma$의 점에서 $h\,\partial_tu$이다.

**2의 증명.** $e_u$는 $U \times I$에서 연속이고 위의 식에 의해 $\partial_te_u$는 $U \times I^\circ$에서 연속이다. (5)를 $w = e_u$에 쓰면 $\Phi$의 연속과 미분가능성이 나온다. $0 < t < t_0$을 고정하면 $c^2\,\partial_tu(\cdot, t)\operatorname{grad} u(\cdot, t)$는 $C(p, \rho)$를 포함하는 열린집합 $U$에서 연속미분가능하므로 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리]]의 (1)을 쓸 수 있다. (1)과 함께 쓰면
$$
\begin{aligned}
\int_{B_t} \partial_te_u\,dx &= \int_{B_t} h\,\partial_tu\,dx \\
&\quad + n\kappa_n\rho^{n-1}\,\mathsf{m}(l_t)
\end{aligned}
$$
이다. 여기서 $l_t(\omega) = c^2\,\partial_tu(y, t)\,\langle \operatorname{grad} u(y, t), \omega \rangle$이다. (5)의 식에 넣으면 $\mathsf{m}$의 선형성에 의해 적은 식을 얻는다.

점 $(y, t)$에서 $\alpha = \partial_tu$, $\sigma = \langle \operatorname{grad} u, \omega \rangle$로 쓰면
$$
\begin{aligned}
k_t(\omega) &= \tfrac{1}{2}(\alpha - c\sigma)^2 \\
&\quad + \tfrac{c^2}{2}\bigl(\lVert \operatorname{grad} u \rVert^2 - \sigma^2\bigr)
\end{aligned}
$$
이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\sigma^2 \le \lVert \operatorname{grad} u \rVert^2$이므로 $k_t(\omega) \ge 0$이다. 구면 위의 평균의 (1)에 의해 $\mathsf{m}(k_t) \ge 0$이다.

**3의 증명.** $N(s) = \bigl(\int_{B_s} h(x, s)^2\,dx\bigr)^{1/2}$은 $(\dagger)$에 의해 $[0, t_0)$에서 연속이다. $\varepsilon > 0$이라 하자. $0 < t < t_0$에서 [[square-integrable-functions-on-an-open-set|제곱적분가능한 함수]]의 (1)의 부등식과 $(\partial_tu)^2 \le 2e_u$를 쓰면
$$
\begin{aligned}
\Phi'(t) &\le N(t)\Bigl(\int_{B_t} (\partial_tu)^2\,dx\Bigr)^{1/2} \\
&\le \sqrt{2}\,N(t)\,(\Phi(t) + \varepsilon)^{1/2}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\bigl((\Phi + \varepsilon)^{1/2}\bigr)'(t) \\
&\quad = \frac{\Phi'(t)}{2(\Phi(t) + \varepsilon)^{1/2}} \le \frac{N(t)}{\sqrt{2}}
\end{aligned}
$$
이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)에 의해 $(\Phi(t) + \varepsilon)^{1/2} - \frac{1}{\sqrt{2}}\int_0^t N$의 도함수는 $(0, t_0)$에서 $0$ 이하이고, 이 함수는 $[0, t_0)$에서 연속이므로 단조감소이다([[derivative-and-monotonicity|도함수의 부호와 단조]]의 (3)으로 $(0, t_0)$에서 얻고 $0$에서는 연속으로 얻는다). $t$에서의 값은 $0$에서의 값 $(\Phi(0) + \varepsilon)^{1/2}$을 넘지 않는다. $\varepsilon \to 0$이면 첫째 주장이다. $h = 0$이면 (2)에 의해 $(0, t_0)$에서 $\Phi' \le 0$이고 $\Phi$는 $[0, t_0)$에서 연속이므로 단조감소이다.

**4의 증명.** $m = e_u + \frac{1}{2}u^2$으로 쓴다. $\partial_tm = \partial_te_u + u\,\partial_tu$는 $U \times I^\circ$에서 연속이다. (5)를 $m$과 $e_u$에 써서 빼고 (2)를 쓰면, $0 < t < t_0$에서
$$
\begin{aligned}
\Psi'(t) &= \int_{B_t} (h + u)\,\partial_tu\,dx \\
&\quad - c\,n\kappa_n\rho^{n-1}\,\mathsf{m}\bigl(k_t + \tfrac{1}{2}u_t^2\bigr) \\
&\le \int_{B_t} (h + u)\,\partial_tu\,dx
\end{aligned}
$$
이다($u_t(\omega) = u(p + \rho\omega, t)$). $h$의 식을 넣고 항마다 $2|\alpha\beta| \le \alpha^2 + \beta^2$을 쓰면 $B_t$에서
$$
\begin{aligned}
a(\partial_tu)^2 &\le 2A\,m, \\
\langle b, \operatorname{grad} u \rangle\,\partial_tu &\le \tfrac{B}{c}\,(c\lVert \operatorname{grad} u \rVert)\,|\partial_tu| \\
&\le \tfrac{B}{c}\,m, \\
qu\,\partial_tu &\le Q\,m, \\
h_1\,\partial_tu &\le \tfrac{1}{2}h_1^2 + m, \\
u\,\partial_tu &\le m
\end{aligned}
$$
이므로 $\Psi'(t) \le K\Psi(t) + \frac{1}{2}\int_{B_t} h_1^2\,dx$이다. $\theta(s) = \int_{B_s} h_1(x, s)^2\,dx$는 $(\dagger)$에 의해 $[0, t_0)$에서 연속이다. $K \ge 0$이므로 $0 < t < t_0$에서
$$
\begin{aligned}
&\Bigl(e^{-Kt}\Psi(t) - \tfrac{1}{2}\int_0^t \theta\Bigr)' \\
&= e^{-Kt}\bigl(\Psi'(t) - K\Psi(t)\bigr) - \tfrac{1}{2}\theta(t) \\
&\le \tfrac{1}{2}\bigl(e^{-Kt} - 1\bigr)\theta(t) \le 0
\end{aligned}
$$
이다. 괄호 안의 함수는 $[0, t_0)$에서 연속이므로 단조감소이고, $t$에서의 값은 $0$에서의 값 $\Psi(0)$을 넘지 않는다. $e^{Kt}$를 곱하면 주장이다.
:::

## 예시와 반례

:::example[한 방향으로 가는 파동에서 공에 남는 에너지]
$n = 1$이고 $F : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능할 때 $u(x, t) = F(x - ct)$를 봅니다. $e_u = c^2F'(x - ct)^2$입니다. $s = x - ct$로 바꾸면
$$
\begin{aligned}
\Phi(t) &= c^2\int_{p - ct_0 + ct}^{p + ct_0 - ct} F'(x - ct)^2\,dx \\
&= c^2\int_{p - ct_0}^{p + ct_0 - 2ct} F'(s)^2\,ds
\end{aligned}
$$
입니다. 왼쪽 끝은 파동과 같은 쪽으로 같은 속력으로 움직이므로 지나는 에너지가 없고, 오른쪽 끝은 파동과 마주 움직이므로 그쪽으로만 에너지가 나갑니다. 미분하면 $\Phi'(t) = -2c^3F'(p + ct_0 - 2ct)^2$입니다.

(2)의 식과 견주어 봅시다. $n = 1$에서 $n\kappa_n\rho^{n-1}\mathsf{m}(k_t)$는 $k_t(e_1) + k_t(-e_1)$입니다. $\partial_tu = -cF'$이고, $\omega = \pm e_1$을 $\pm 1$로 적으면 $\langle \operatorname{grad} u, \omega \rangle = \omega F'$이므로 $k_t(\omega) = c^2F'^2 + c^2\omega F'^2$입니다. $\omega = -1$이면 $0$, $\omega = 1$이면 $2c^2F'^2$이고, $-c$를 곱하면 위의 값과 같습니다.
:::

:::counterexample[공이 더 천천히 줄어들 때]
줄어드는 속력이 $c$보다 작으면 공 안의 에너지가 늘어날 수 있습니다. 움직이지 않는 공에서 봅시다. $n = 1$이고 $F$가 구간 $(-2, -1)$ 밖에서 $0$이고 영함수가 아니면, $u(x, t) = F(x - ct)$의 $(-1, 1)$ 안의 에너지는 $t = 0$에서 $0$이지만 $t = 2/c$에서는 $c^2\int F'^2 > 0$입니다. 밖에 있던 파동이 들어왔기 때문입니다.
:::

:::counterexample[에너지만으로는 u 의 크기를 알 수 없다]
$u(x, t) = 1$은 외력이 $0$인 해이고 모든 공에서 $\Phi(t) = 0$입니다. 에너지가 $0$이라고 해서 해가 $0$인 것은 아닙니다. 해가 $0$이라는 결론을 얻으려면 초깃값 $f$가 $0$이라는 것을 따로 쓰거나, (4)처럼 $\frac{1}{2}u^2$을 더한 $\Psi$를 써야 합니다. 이 예에서 $\Psi(t)$는 $B_t$의 부피의 절반입니다.
:::

## 확인 질문

:::check[$h = 0$이고 $\Phi(0) = 0$이면 원뿔 안에서 무엇을 알 수 있습니까?]
(3)에 의해 모든 $t$에서 $\Phi(t) = 0$입니다. $e_u$가 연속이고 $0$ 이상이므로 원뿔 안에서 $\partial_tu = 0$, $\operatorname{grad} u = 0$입니다. 따라서 $u$는 원뿔에서 상수입니다.
:::

:::check[(2)에서 $k_t$가 구면 전체에서 $0$인 것은 어떤 때입니까?]
두 제곱항이 모두 $0$일 때입니다. 곧 $\operatorname{grad} u$가 $\omega$와 나란하고 $\partial_tu = c\,\langle \operatorname{grad} u, \omega \rangle$인 때로, 경계에서 $u$가 $\lVert x - p \rVert + ct$의 함수처럼 보이는 때입니다. 안쪽으로 모여드는 파동은 공의 경계와 나란히 움직이므로 그곳에서 에너지가 나가지 않습니다.
:::
