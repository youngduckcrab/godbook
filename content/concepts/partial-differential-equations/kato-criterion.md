---
title: 카토의 판정
title_en: Kato's Criterion
aliases: [카토 조건, 점성이 0 으로 가는 극한의 판정, 벽이 있을 때의 비점성 극한, Kato criterion for the vanishing viscosity limit, Kato's theorem on the inviscid limit]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35Q31", "76D10"]
level: grad
summary: "벽이 있는 평면의 영역에서 점성을 0 으로 보낼 때 흐름이 오일러 방정식의 주어진 해로 모이는 것은 정확히 두께가 점성에 비례하는 벽 가까이의 띠에서 없어지는 에너지가 0 으로 갈 때라는 것을 증명한다. 그 조건이 언제나 성립하는지는 다루지 않고, 원판에서 도는 흐름에서는 성립한다는 것을 계산으로 확인한다."
requires:
  - boundary-layer-corrector
  - incompressible-navier-stokes-equations
  - bounded-domain-with-smooth-boundary
  - divergence-theorem-on-smooth-domains
  - weak-derivatives-of-classical-functions
  - connected-space
  - distance-to-a-set
  - restriction-and-zero-extension-in-l2
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - weakly-continuous-functions-with-finite-dissipation
  - energy-identity-for-coefficient-systems
  - leray-hopf-weak-solution
  - uniqueness-of-weak-solutions-in-the-plane
  - fourier-bessel-expansion
proof: full
sources:
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "정리 3.7 과 그 앞뒤의 설명 (p.18), §3.2 의 대칭인 흐름의 설명 (pp.19–20)"
    checked: original
    note: "출처는 3차원 영역에서 카토의 판정을 증명 없이 적는다. 정리 3.7 은 (2)의 (가)와 (라)가 같은 말이라는 것이다. 또 일반적인 흐름이 짧은 시간만이라도 이 조건을 만족하는지는 알려져 있지 않다고 적는다. 참고 '모르는 것'이 이것이다. 출처는 카토의 조건이 저절로 성립하는 부류로 대칭인 흐름을 들고, 원판에서 원을 따라 도는 흐름에서는 나비에–스토크스 방정식이 열방정식으로 줄고 오일러 흐름이 정상이라고 적는다. 예 '원판에서 도는 흐름은 모인다'가 이 부류에 든다. 이 항목은 흐름 함수가 경계에서 0 인 평면의 영역을 다룬다. (1)의 부등식의 꼴과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega \subseteq \mathbb{R}^2$는 [[connected-space|연결]]이고 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이다. $H$와 $V$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 틀 (D)의 것, 르레–호프 약한 해는 [[leray-hopf-weak-solution|그 항목]], $\operatorname{res}$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. 힘은 $0$이고 $T > 0$, $c > 0$이다.

**벽 가까이의 띠.** $r > 0$에 대하여
$$
S_r = \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) < r\}
$$
로 두고, $w \in V$에 대하여 $\lVert \mathsf{D}w \rVert_{S_r}^2 = \sum_{i,j=1}^{2}\lVert \operatorname{res}_{S_r}\mathsf{D}_jw_i \rVert^2$으로 쓴다.

**가정.** $\psi$는 [[boundary-layer-corrector|벽 가까이의 보정장]]의 "벽에서 미끄러지는 흐름"의 가정을 만족하는 함수이다. 특히 $\partial\Omega \times [0, T]$에서 $\psi = 0$이다. $v = \nabla^\perp\psi$이고, $t \in [0, T]$마다 $\pi(\cdot, t) \in C^1(\overline{\Omega})$([[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]])이 있어 $\Omega \times [0, T]$에서
$$
\partial_tv + (v \cdot \nabla)v = -\operatorname{grad}\pi
$$
이다. 곧 $v$는 벽을 따라 흐르는 [[incompressible-navier-stokes-equations|비압축 오일러 방정식]]의 매끄러운 해이다. 이런 해가 있다는 것은 이 항목에서 증명하지 않는다. $v(t)$로 $J_\Omega v(\cdot, t) \in H$도 나타낸다.

$\nu > 0$마다 $u_0^\nu \in H$가 주어지고, $u^\nu$는 처음 속도가 $u_0^\nu$인 $[0, T]$에서의 르레–호프 약한 해이다. [[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]에 의해 $u^\nu$는 정확히 하나 있다.
$$
X_\nu = \nu\int_0^T\lVert \mathsf{D}u^\nu \rVert_{S_{c\nu}}^2\,dt
$$
로 둔다. 다음이 성립한다.

1. (**띠의 소산으로 누르기**) 모든 $\nu \in (0, 1]$에서 $\lVert u_0^\nu \rVert \le R$라 하자. $\nu$에 따르지 않는 $\nu_1 \in (0, 1]$과 $C$가 있어 $0 < \nu \le \nu_1$이면
   $$
   \begin{aligned}
   &\sup_{0 \le t \le T}\lVert u^\nu(t) - v(t) \rVert^2 \\
   &\ \le C\bigl(\lVert u_0^\nu - v(0) \rVert^2 \\
   &\qquad\ + \nu^{1/2} + X_\nu^{1/2} + X_\nu\bigr)
   \end{aligned}
   $$
   이다. $\nu_1$은 $\Omega$와 $c$로, $C$는 $\Omega$, $c$, $\psi$, $T$, $R$로 정해진다.
2. (**카토의 판정**) $\nu \to 0$일 때 $\lVert u_0^\nu - v(0) \rVert \to 0$이라 하자. $\nu \to 0$일 때의 다음 네 말은 서로 같은 말이다.
   - (가) $\displaystyle\sup_{0 \le t \le T}\lVert u^\nu(t) - v(t) \rVert \to 0$
   - (나) 모든 $h \in H$에서 $\langle u^\nu(T), h \rangle \to \langle v(T), h \rangle$
   - (다) $\displaystyle\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2\,dt \to 0$
   - (라) $\displaystyle\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert_{S_{c\nu}}^2\,dt \to 0$

   (가), (나), (다)에는 $c$가 나오지 않으므로, 어떤 $c > 0$에서 (라)가 성립하면 모든 $c > 0$에서 성립한다.

이 정리는 (라)가 성립한다고 말하지 않는다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^2$ be a connected bounded open set with smooth boundary; $H$, $V$ belong to the frame (D), the force is zero, $T > 0$ and $c > 0$.

**Strip.** $S_r = \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) < r\}$ and $\lVert \mathsf{D}w \rVert_{S_r}^2 = \sum_{i,j}\lVert \operatorname{res}_{S_r}\mathsf{D}_jw_i \rVert^2$ for $w \in V$.

**Assumption.** $\psi$ satisfies the hypotheses on a slipping flow in the item on the boundary layer corrector, in particular $\psi = 0$ on $\partial\Omega \times [0, T]$; $v = \nabla^\perp\psi$, and for each $t$ there is $\pi(\cdot, t) \in C^1(\overline{\Omega})$ with $\partial_tv + (v \cdot \nabla)v = -\operatorname{grad}\pi$ in $\Omega \times [0, T]$. Thus $v$ is a smooth solution of the incompressible Euler equations tangent to the wall; its existence is assumed, not proved.

For each $\nu > 0$ let $u_0^\nu \in H$ be given and let $u^\nu$ be the Leray–Hopf weak solution on $[0, T]$ with initial velocity $u_0^\nu$, which exists and is unique in the plane. Put $X_\nu = \nu\int_0^T\lVert \mathsf{D}u^\nu \rVert_{S_{c\nu}}^2\,dt$.

1. (Bound by the dissipation in the strip) If $\lVert u_0^\nu \rVert \le R$ for $\nu \in (0, 1]$, there are $\nu_1 \in (0, 1]$, determined by $\Omega$ and $c$, and $C$, determined by $\Omega$, $c$, $\psi$, $T$, $R$, such that for $0 < \nu \le \nu_1$, $\sup_{0 \le t \le T}\lVert u^\nu(t) - v(t) \rVert^2 \le C(\lVert u_0^\nu - v(0) \rVert^2 + \nu^{1/2} + X_\nu^{1/2} + X_\nu)$.
2. (Kato's criterion) Let $\lVert u_0^\nu - v(0) \rVert \to 0$ as $\nu \to 0$. The following are equivalent as $\nu \to 0$: (a) $\sup_{0 \le t \le T}\lVert u^\nu(t) - v(t) \rVert \to 0$; (b) $\langle u^\nu(T), h \rangle \to \langle v(T), h \rangle$ for all $h \in H$; (c) $\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2\,dt \to 0$; (d) $\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert_{S_{c\nu}}^2\,dt \to 0$. Since $c$ does not occur in (a), (b), (c), if (d) holds for one $c > 0$ it holds for every $c > 0$.

The theorem does not assert that (d) holds.
:::

## 직관

벽이 없을 때는 점성을 $0$으로 보내면 흐름이 오일러 방정식의 해로 모입니다([[vanishing-viscosity-without-boundary|벽이 없을 때]]). 벽이 있으면 $u^\nu$는 벽에서 멈추고 $v$는 미끄러지므로, 벽 가까이에서 속도가 급하게 변하는 층이 생깁니다. 이 층이 얌전히 벽에 붙어 있으면 괜찮지만, 벽에서 떨어져 나와 흐름의 안쪽을 흔들어 놓을 수도 있습니다.

카토의 판정은 이 일을 재는 곳을 알려 줍니다. 두께가 $c\nu$인 띠입니다. 경계층의 두께는 보통 $\sqrt\nu$ 정도이므로 이 띠는 그보다 훨씬 얇습니다. 수렴을 막으려면 그토록 얇은 곳에서 에너지가 눈에 띄게 없어져야 합니다.

왜 $\nu$일까요? $v$에서 두께 $\delta$인 보정장 $z$를 빼서 시험장으로 쓰면 두 가지 나쁜 항이 나옵니다. 점성의 항은 $\mathsf{D}z$의 크기 $\delta^{-1/2}$ 때문에 $\nu\lVert \mathsf{D}u \rVert\delta^{-1/2}$ 정도이고, 대류항은 $\frac1\delta\lVert u \rVert^2$을 층에서 잰 것입니다. 하디 부등식을 쓰면 뒤의 것은 $\delta\lVert \mathsf{D}u \rVert^2$을 층에서 잰 것으로 바뀝니다. $\delta$가 $\nu$보다 훨씬 두꺼우면 대류항을 소산 $\nu\lVert \mathsf{D}u \rVert^2$으로 누를 수 없고, 훨씬 얇으면 점성의 항을 누를 수 없습니다. 둘을 함께 누르는 두께가 $\nu$의 상수배입니다.

거꾸로 가는 방향은 에너지의 셈입니다. $v$는 에너지를 잃지 않습니다. $u^\nu$가 $v$로 모이면 $u^\nu$가 잃은 에너지도 $0$으로 가야 합니다.

## 증명

:::idea
$v - z$는 $V$에 드는 시험장이다. $\langle u, v - z \rangle$의 등식에서 $z$가 들어간 항을 모두 오차로 모으면, 벽이 없을 때와 같은 부등식에 오차가 더해진 꼴이 된다. 오차의 항마다 보정장의 크기와 하디 부등식을 쓴다.
:::

:::hint
$\langle v, (w \cdot \nabla)v \rangle = \frac12\langle w, \operatorname{grad}|v|^2 \rangle$은 $w \in H$일 때 $0$입니다. $w$가 벽에서 $0$일 필요는 없습니다.
:::

:::hint
두께 $\delta$를 $\nu$의 상수배로 잡되, 하디 부등식의 오른쪽에 나오는 층 $\Gamma_{2\delta}$가 $S_{c\nu}$에 들도록 하세요.
:::

:::proof
$C$는 줄마다 다를 수 있는, 진술에 적힌 것만으로 정해지는 수이다. $u = u^\nu$, $u_0 = u_0^\nu$으로 쓴다.

**준비.** 보정장 항목의 $\Omega$의 정의함수 $g$와 $\chi$를 하나 정하고, 그 항목의 $\delta_0$을 쓰며 (1)의 상수를 $C_0$으로 쓴다. 둘 다 $\Omega$와 $g$만으로 정해진다. 그 항목의 (4)에 의해 $v \in C^1([0, T]; H)$이다. $v$와 $\partial_jv_i$는 유계이고
$$
\Bigl|\sum_{i,j=1}^{2}\partial_jv_i\,\xi_j\eta_i\Bigr| \le L|\xi||\eta|
$$
인 $L$이 있다. $q \in C^1(\overline{\Omega})$이면 $J_\Omega q \in \mathbf{H}^1(\Omega)$이므로([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)) $H$의 원소는 $J_\Omega\operatorname{grad} q$와 직교한다(공간 $H$와 $V$ 항목의 (3)). $q = \pi(\cdot, t)$와 $q = \frac12|v(\cdot, t)|^2$에 쓰면 모든 $h \in H$에서
$$
\begin{gathered}
\langle h, v' \rangle = -\langle h, J_\Omega(v \cdot \nabla)v \rangle, \\
\sum_{i,j=1}^{2}\langle h_j, J_\Omega(v_i\,\partial_jv_i) \rangle = 0
\end{gathered}
$$
이다. $h = v(t)$로 두면 두 식에서 $\langle v, v' \rangle = 0$이므로 $\lVert v(t) \rVert = \lVert v(0) \rVert$이다.

함수 $\lVert \mathsf{D}h \rVert_{S_r}^2$은 $h \in V$에 대하여 연속이고 $\lVert \mathsf{D}h \rVert^2$ 이하이므로 $X_\nu$의 적분은 [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (3)에 의해 있다.

**1의 증명.** 두께를
$$
\delta = \frac{c\nu}{2C_0}
$$
로 두고, $\delta \le \delta_0$이게 $\nu_1 = \min(1, 2C_0\delta_0/c)$로 둔다. $0 < \nu \le \nu_1$이라 하자. $x \in \Gamma_{2\delta}$이면 $\operatorname{dist}(x, \partial\Omega) \le C_0g(x) < c\nu$이므로
$$
\Gamma_\delta \subseteq \Gamma_{2\delta} \subseteq S_{c\nu}
$$
이다. $z = z_\delta$로 쓴다.

*시험장을 넣기.* $v - z \in C([0, T]; V)$이고 $v - z \in C^1([0, T]; H)$이므로 르레–호프 약한 해의 (4)를 쓸 수 있다.
$$
\begin{aligned}
&\langle u(t), (v - z)(t) \rangle \\
&\quad + \nu\int_0^t\langle \mathsf{D}u, \mathsf{D}(v - z) \rangle \\
&\ = \langle u_0, (v - z)(0) \rangle \\
&\quad + \int_0^t\bigl(-b(u, u, v - z) \\
&\qquad\qquad + \langle u, v' - z' \rangle\bigr)
\end{aligned}
$$
이다. [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (3)에 의해 $-b(u, u, v - z) = b(u, v - z, u)$이고, $v - z$의 약한 도함수는 보통의 편도함수가 주므로 유계인 연속함수 $\partial_jv_i$와 $\partial_jz_i$를 곱하는 작용소 $\mathsf{M}$으로
$$
\begin{aligned}
&b(u, v - z, u) \\
&\ = \sum_{i,j=1}^{2}\langle \mathsf{M}_{\partial_jv_i}u_j, u_i \rangle \\
&\quad - \sum_{i,j=1}^{2}\langle \mathsf{M}_{\partial_jz_i}u_j, u_i \rangle
\end{aligned}
$$
이다. 오른쪽의 둘째 합을 $\beta(u)$로 쓴다. $w = u - v$라 하자. 거의 모든 시각에서 준비의 첫 식을 $h = u$로, 둘째 식을 $h = w$로 쓰면
$$
\begin{aligned}
&\sum_{i,j=1}^{2}\langle \mathsf{M}_{\partial_jv_i}u_j, u_i \rangle + \langle u, v' \rangle \\
&\ = \sum_{i,j=1}^{2}\langle \mathsf{M}_{\partial_jv_i}w_j, u_i \rangle \\
&\ = \sum_{i,j=1}^{2}\langle \mathsf{M}_{\partial_jv_i}w_j, w_i \rangle
\end{aligned}
$$
이다. 마지막 식을 $\alpha(w)$로 쓰면 $|\alpha(w)| \le L\lVert w \rVert^2$이고
$$
\begin{aligned}
&\langle u(t), v(t) \rangle \\
&\ = \langle u_0, v(0) \rangle + \int_0^t\alpha(w) + E(t), \\
&E(t) = \langle u(t), z(t) \rangle - \langle u_0, z(0) \rangle \\
&\quad - \nu\int_0^t\langle \mathsf{D}u, \mathsf{D}v \rangle + \nu\int_0^t\langle \mathsf{D}u, \mathsf{D}z \rangle \\
&\quad - \int_0^t\beta(u) - \int_0^t\langle u, z' \rangle
\end{aligned}
$$
이다.

*차의 부등식.* 에너지 부등식과 $\lVert v(t) \rVert = \lVert v(0) \rVert$에서
$$
\begin{aligned}
&\lVert w(t) \rVert^2 \\
&\ = \lVert u(t) \rVert^2 + \lVert v(t) \rVert^2 \\
&\quad - 2\langle u(t), v(t) \rangle \\
&\ \le \lVert w(0) \rVert^2 + 2L\int_0^t\lVert w \rVert^2 \\
&\quad + 2\sup_{[0, T]}|E|
\end{aligned}
$$
이다. [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (5)의 (i)에 의해
$$
\begin{aligned}
&\sup_{[0, T]}\lVert w \rVert^2 \\
&\ \le \bigl(\lVert w(0) \rVert^2 + 2\sup_{[0, T]}|E|\bigr)e^{2LT}
\end{aligned}
$$
이다.

*오차의 크기.* 에너지 부등식에서 $\lVert u(t) \rVert \le R$이고 $\nu\int_0^T\lVert \mathsf{D}u \rVert^2 \le \frac12R^2$이다. 보정장 항목의 (3)과 $\delta \le C\nu$, $\frac1\delta \le \frac C\nu$를 쓴다.

- $|\langle u, z \rangle|$과 $\int_0^T|\langle u, z' \rangle|$은 $CR\delta^{1/2} \le C\nu^{1/2}$ 이하이다.
- 코시–슈바르츠 부등식에서
  $$
  \begin{aligned}
  &\nu\int_0^T|\langle \mathsf{D}u, \mathsf{D}v \rangle| \\
  &\ \le \nu^{1/2}\Bigl(\nu\int_0^T\lVert \mathsf{D}u \rVert^2\Bigr)^{1/2}CT^{1/2} \\
  &\ \le C\nu^{1/2}
  \end{aligned}
  $$
  이다.
- $\mathsf{D}z$는 $\Gamma_\delta$ 밖에서 $0$이므로
  $$
  \begin{aligned}
  &\nu\int_0^T|\langle \mathsf{D}u, \mathsf{D}z \rangle| \\
  &\ \le \nu\int_0^T\lVert \mathsf{D}u \rVert_{S_{c\nu}}C\delta^{-1/2} \\
  &\ \le C\Bigl(\frac\nu\delta\Bigr)^{1/2}T^{1/2}X_\nu^{1/2} \\
  &\ \le CX_\nu^{1/2}
  \end{aligned}
  $$
  이다.
- $|\partial_jz_i| \le \frac C\delta$이고 $\Gamma_\delta$ 밖에서 $0$이므로, 하디 부등식에 의해 거의 모든 시각에서
  $$
  \begin{aligned}
  |\beta(u)| &\le \frac C\delta\sum_{i=1}^{2}\lVert \operatorname{res}_{\Gamma_\delta}u_i \rVert^2 \\
  &\le C\delta\lVert \mathsf{D}u \rVert_{S_{c\nu}}^2 \\
  &\le C\nu\lVert \mathsf{D}u \rVert_{S_{c\nu}}^2
  \end{aligned}
  $$
  이고, 적분하면 $CX_\nu$ 이하이다.

더하면 $\sup|E| \le C(\nu^{1/2} + X_\nu^{1/2} + X_\nu)$이고 (1)이 나온다.

**2의 증명.** (가) ⇒ (나): $|\langle u^\nu(T) - v(T), h \rangle| \le \lVert u^\nu(T) - v(T) \rVert\lVert h \rVert$이다.

(나) ⇒ (다): $h = v(T)$로 두면 $\lVert u^\nu(T) \rVert\lVert v(T) \rVert \ge \langle u^\nu(T), v(T) \rangle \to \lVert v(T) \rVert^2$이므로 $\liminf\lVert u^\nu(T) \rVert \ge \lVert v(T) \rVert = \lVert v(0) \rVert$이다($v(T) = 0$이면 당연하다). 에너지 부등식에서
$$
\begin{aligned}
&2\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2 \\
&\ \le \lVert u_0^\nu \rVert^2 - \lVert u^\nu(T) \rVert^2
\end{aligned}
$$
이고 $\lVert u_0^\nu \rVert \to \lVert v(0) \rVert$이므로 오른쪽의 $\limsup$은 $0$ 이하이다.

(다) ⇒ (라): $\lVert \mathsf{D}u^\nu \rVert_{S_{c\nu}} \le \lVert \mathsf{D}u^\nu \rVert$이다.

(라) ⇒ (가): $\nu$가 작으면 $\lVert u_0^\nu \rVert \le \lVert v(0) \rVert + 1$이다. (1)의 증명은 그런 $\nu$만 있으면 되므로 $R = \lVert v(0) \rVert + 1$로 (1)의 부등식이 작은 $\nu$에서 성립하고, 오른쪽은 $0$으로 간다.
:::

## 예시와 반례

:::example[원판에서 도는 흐름은 모인다]
$\Omega$가 단위원판이고 $v = (-x_2, x_1)$이라 합시다. 시각에 따르지 않는 오일러 방정식의 해이고($\pi = \frac12|x|^2$), $\psi = \frac12(1 - |x|^2)$은 벽에서 $0$입니다. $u_0^\nu = v$로 둡니다. 베셀 함수 $\operatorname{J}_1$의 $k$째 양의 영점을 $j_k$라 하고 $E_k = \operatorname{J}_1(j_k|x|)(-x_2, x_1)/|x|$라 하면, $E_k$의 유한합은 원을 따라 도는 흐름이어서 대류항이 기울기이고 $\operatorname{lap} E_k = -j_k^2E_k$입니다. 그래서 처음 속도가 $\sum_{k \le K}a_kE_k$이면 해는 $\sum_{k \le K}a_ke^{-\nu j_k^2t}E_k$입니다. [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (2)에 의해 $v$는 이런 합의 극한이고, 평면의 약한 해의 차에 대한 부등식에서 극한으로 가면 $u^\nu$는 무한합입니다. $\lVert a_kE_k \rVert^2 = 4\pi/j_k^2$이 나오므로
$$
\begin{aligned}
&\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2\,dt \\
&\ = 2\pi\sum_{k=1}^{\infty}\frac{1 - e^{-2\nu j_k^2T}}{j_k^2}
\end{aligned}
$$
입니다. 항마다 $0$으로 가고 $\frac{1}{j_k^2}$의 합이 유한하므로 전체도 $0$으로 갑니다. (다)가 성립하므로 (가)도 성립합니다. $T = 1$일 때의 값은 다음과 같습니다.

| $\nu$ | 없어진 에너지 | $t = 1$에서 $\lVert u^\nu - v \rVert$ |
|---|---|---|
| $10^{-2}$ | $0.410$ | $0.643$ |
| $10^{-3}$ | $0.149$ | $0.362$ |
| $10^{-4}$ | $0.0492$ | $0.204$ |
| $10^{-5}$ | $0.0158$ | $0.115$ |

$\nu$가 작을 때 없어진 에너지는 $2\sqrt{2\pi\nu}$에 가깝고, 차는 $\nu^{1/4}$에 거의 비례하여 줄어듭니다. 벽이 없을 때의 $\nu$보다 훨씬 느립니다.
:::

:::counterexample[벽에서의 값은 모이지 않는다]
위의 예에서 $u^\nu$는 벽에서 늘 $0$이고 $v$의 속력은 벽에서 $1$입니다. (가)가 성립해도 $t > 0$에서 점마다의 차의 상한은 $1$보다 작아지지 않습니다. 카토의 판정은 에너지의 노름으로 재는 수렴에 대한 말입니다.
:::

:::remark[모르는 것]
일반적인 흐름이 짧은 시간만이라도 (라)를 만족하는지는 알려져 있지 않습니다. 이 정리는 물음을 벽 가까이의 얇은 띠로 옮겨 놓은 것이지 물음에 답한 것이 아닙니다. 또 평면에서 흐름 함수가 벽 전체에서 $0$인 경우만 증명했습니다. 3차원에서도 같은 꼴의 판정이 알려져 있지만 여기서 증명하지 않습니다.
:::

## 확인 질문

:::check[벽이 없을 때의 증명을 그대로 쓸 수 없는 까닭은 무엇인가?]
$v$가 벽에서 $0$이 아니어서 $V$의 원소가 아니기 때문입니다. 약한 해의 등식에는 $V$의 시험장만 넣을 수 있습니다. 그래서 $v - z$를 넣고, $z$가 만드는 항을 따로 어림합니다.
:::

:::check[(나)는 마지막 시각 하나에서의 약한 수렴인데도 모든 시각의 강한 수렴과 같은 말인 까닭은 무엇인가?]
약한 수렴에서는 극한의 노름이 더 클 수 없으므로, 마지막 시각에 $u^\nu$가 가진 에너지는 적어도 $v$의 에너지에 가깝습니다. $v$는 에너지를 잃지 않으므로 $u^\nu$가 $[0, T]$에서 잃은 에너지가 $0$으로 가고, 이것이 (다)입니다.
:::

:::check[수렴하지 않는다면 벽 가까이에서 무슨 일이 일어나야 하는가?]
어떤 $c > 0$을 잡아도 두께 $c\nu$인 띠에서 없어지는 에너지가 $0$으로 가지 않아야 합니다. 넓이가 $\nu$ 정도인 곳에서 기울기의 제곱이 평균으로 $\nu^{-2}$ 정도까지 커지는 $\nu$가 얼마든지 작은 것으로 있다는 뜻입니다.
:::
