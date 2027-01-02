---
title: 벽이 없을 때 점성을 0 으로 보내기
title_en: Vanishing Viscosity Without Boundary
aliases: [점성이 0 으로 가는 극한, 주기 상자에서의 비점성 극한, 오일러 방정식으로의 수렴, inviscid limit on the torus, vanishing viscosity limit]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35Q31", "76D05"]
level: grad
summary: "주기 상자에서 오일러 방정식의 매끄러운 해가 주어졌을 때, 점성을 0 으로 보내면 나비에–스토크스 방정식의 약한 해가 그 해로 모이는 빠르기를 증명한다. 점성이 없애는 에너지도 함께 0 으로 가고, 빠르기의 차수는 더 좋게 할 수 없다는 것을 테일러–그린 소용돌이로 확인한다. 오일러 방정식의 해가 있다는 것은 가정한다."
requires:
  - incompressible-navier-stokes-equations
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - energy-identity-for-coefficient-systems
  - leray-hopf-weak-solution
  - existence-of-leray-hopf-solutions
  - hilbert-space-valued-functions-of-time
  - weak-derivatives-of-classical-functions
  - uniqueness-of-weak-solutions-in-the-plane
  - taylor-green-vortex
proof: full
sources:
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "정리 2.1 과 그 뒤의 설명 (p.4)"
    checked: original
    note: "출처는 전체 공간에서 처음 속도가 소볼레프 공간 H^s (s > n/2 + 1) 의 원소일 때 점성이 0 으로 가면 나비에–스토크스 방정식의 해가 오일러 방정식의 해로 모인다는 것과 그 빠르기를 적는다. 미분의 차수를 둘 낮춘 노름에서는 차가 점성에 비례하고, 이 경우는 표준적인 에너지 방법으로 얻는다고 설명한다. 처음 속도가 서로 다른 경우는 다른 논문을 가리킨다. 예 '처음 속도가 조금 다를 때'가 그런 경우이다. 이 항목은 주기 상자에서 𝐋² 노름의 경우만 다루고 오일러 방정식의 해를 가정으로 둔다. 진술의 상수와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 $T > 0$이다. 주기 상자의 틀 (P)와 $V$, $H$, $Q$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, 오일러 방정식과 주기해는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]], 르레–호프 약한 해는 [[leray-hopf-weak-solution|그 항목]]의 것이다. 힘은 $0$이다.

**가정.** $(v, \pi)$는 힘이 $0$인 비압축 오일러 방정식의 $\mathbb{R}^n \times [0, T]$에서의 주기해이고, 모든 $\partial_i\partial_jv$가 있고 연속이며, 모든 $t$와 $i$에서 $\int_Qv_i(x, t)\,dx = 0$이다. 이런 해가 있다는 것은 이 항목에서 증명하지 않는다. $v(t)$로 $J_Qv(\cdot, t)$도 나타내고
$$
\begin{aligned}
L &= \sup\Bigl|\sum_{i,j=1}^{n}\partial_jv_i(x, t)\,\xi_j\eta_i\Bigr|, \\
K &= \sup_{0 \le t \le T}\lVert \operatorname{lap} v(t) \rVert
\end{aligned}
$$
로 둔다. $L$의 상한은 $x \in Q$, $t \in [0, T]$와 $|\xi| = |\eta| = 1$인 모든 $\xi, \eta \in \mathbb{R}^n$에서 취한다. 둘 다 유한하다.

$\nu > 0$이고 $u_0^\nu \in H$이며, $u^\nu$는 처음 속도가 $u_0^\nu$인 $[0, T]$에서의 아무 르레–호프 약한 해라 하자. $a = \lVert u_0^\nu - v(0) \rVert$로 쓴다. 다음이 성립한다.

1. (**빠르기**) 모든 $t \in [0, T]$에서
   $$
   \lVert u^\nu(t) - v(t) \rVert \le (a + \nu Kt)\,e^{Lt}
   $$
   이다.
2. (**점성이 없애는 에너지**)
   $$
   \begin{aligned}
   &\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2\,dt \\
   &\ \le (a + \nu KT)^2e^{2LT} \\
   &\quad + 2\nu\int_0^T\lVert \mathsf{D}v \rVert^2\,dt
   \end{aligned}
   $$
   이다.
3. (**극한**) $\nu > 0$마다 $u_0^\nu \in H$가 주어지고 $\nu \to 0$일 때 $\lVert u_0^\nu - v(0) \rVert \to 0$이라 하자. 그러면 르레–호프 약한 해 $u^\nu$를 어떻게 고르든 $\nu \to 0$일 때
   $$
   \begin{gathered}
   \sup_{0 \le t \le T}\lVert u^\nu(t) - v(t) \rVert \to 0, \\
   \nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2\,dt \to 0
   \end{gathered}
   $$
   이다. $u_0^\nu = v(0)$이면 두 양은 모두 $\nu$의 상수배 이하이다($0 < \nu \le 1$). 그 상수는 $v$와 $T$만으로 정해진다.
4. (**오일러 해의 유일성**) 가정을 만족하는 두 해의 처음 속도가 같으면 두 해의 속도는 $\mathbb{R}^n \times [0, T]$에서 같다.
5. (**차수는 더 좋게 할 수 없다**) $n = 2$이고 $v(x, t) = v_0(x) = (\sin x_1\cos x_2, -\cos x_1\sin x_2)$라 하자. $v$는 시각에 따르지 않는 오일러 방정식의 해이고 가정을 만족하며, $u_0^\nu = v_0$이면
   $$
   \lVert u^\nu(t) - v(t) \rVert = (1 - e^{-2\nu t})\lVert v_0 \rVert
   $$
   이다. $K = 2\lVert v_0 \rVert$이므로 $t > 0$을 고정하고 $\nu \to 0$으로 보내면 이 값을 $\nu Kt$로 나눈 것은 $1$로 수렴한다.
:::

:::english
Let $n \in \{2, 3\}$ and $T > 0$, in the periodic frame (P), with zero force.

**Assumption.** $(v, \pi)$ is a periodic solution on $\mathbb{R}^n \times [0, T]$ of the incompressible Euler equations with zero force, all $\partial_i\partial_jv$ exist and are continuous, and $\int_Qv_i(x, t)\,dx = 0$ for all $t$, $i$. The existence of such a solution is assumed, not proved. Let $L$ be the supremum of $|\sum_{i,j}\partial_jv_i(x, t)\xi_j\eta_i|$ over $x \in Q$, $t \in [0, T]$ and unit vectors $\xi$, $\eta$, and $K = \sup_{0 \le t \le T}\lVert \operatorname{lap} v(t) \rVert$; both are finite.

Let $\nu > 0$, $u_0^\nu \in H$, let $u^\nu$ be any Leray–Hopf weak solution on $[0, T]$ with initial velocity $u_0^\nu$, and $a = \lVert u_0^\nu - v(0) \rVert$.

1. (Rate) $\lVert u^\nu(t) - v(t) \rVert \le (a + \nu Kt)e^{Lt}$ for $0 \le t \le T$.
2. (Energy removed by viscosity) $\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2 \le (a + \nu KT)^2e^{2LT} + 2\nu\int_0^T\lVert \mathsf{D}v \rVert^2$.
3. (Limit) If $u_0^\nu \in H$ is given for each $\nu > 0$ and $\lVert u_0^\nu - v(0) \rVert \to 0$ as $\nu \to 0$, then for every choice of Leray–Hopf weak solutions $u^\nu$, $\sup_{0 \le t \le T}\lVert u^\nu(t) - v(t) \rVert \to 0$ and $\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2 \to 0$. If $u_0^\nu = v(0)$, both quantities are at most a constant times $\nu$ for $0 < \nu \le 1$, the constant depending only on $v$ and $T$.
4. (Uniqueness for Euler) Two solutions satisfying the assumption with the same initial velocity have the same velocity on $\mathbb{R}^n \times [0, T]$.
5. (The order is sharp) Let $n = 2$ and $v(x, t) = v_0(x) = (\sin x_1\cos x_2, -\cos x_1\sin x_2)$. Then $v$ is a steady Euler solution satisfying the assumption, and for $u_0^\nu = v_0$ we have $\lVert u^\nu(t) - v(t) \rVert = (1 - e^{-2\nu t})\lVert v_0 \rVert$. Since $K = 2\lVert v_0 \rVert$, this divided by $\nu Kt$ tends to $1$ as $\nu \to 0$ for fixed $t > 0$.
:::

## 직관

점성이 아주 작은 유체를 점성이 없는 유체로 보아도 되는가 하는 물음입니다. 방정식에서 $\nu\operatorname{lap} u$를 지우는 일은 무해해 보이지만, 가장 높은 계의 도함수를 지우는 일이므로 늘 괜찮지는 않습니다. 벽이 없으면 괜찮다는 것이 이 정리입니다.

까닭은 비교의 기준을 $v$로 잡는 데 있습니다. $v$는 매끄러우므로 $\nu\operatorname{lap} v$는 크기가 $\nu K$인 작은 힘일 뿐입니다. $v$를 작은 힘이 빠진 나비에–스토크스 방정식의 해로 볼 수 있고, 두 해의 차는 처음의 차 $a$와 그 작은 힘이 시각 $t$까지 쌓인 $\nu Kt$에서 출발하여 $v$의 층밀림이 키우는 만큼, 곧 $e^{Lt}$배까지만 커집니다.

$u^\nu$의 기울기가 얼마나 큰지는 쓰지 않았습니다. $u^\nu$는 $n = 3$에서 매끄러운지도 모르는 해입니다. 에너지 부등식만 있으면 $v$의 매끄러움이 나머지를 맡습니다.

벽이 있으면 이 논법은 첫 걸음에서 막힙니다. $u^\nu$는 벽에서 $0$인데 $v$는 벽을 따라 미끄러지므로 $v$를 $V$의 시험장으로 쓸 수 없습니다.

## 증명

:::idea
$v$를 시험장으로 하여 $\langle u^\nu, v \rangle$의 등식을 얻고, 에너지 부등식과 합쳐 차 $w = u^\nu - v$의 부등식을 만든다. 오른쪽에 $\lVert w \rVert^2$과 $\lVert w \rVert$가 섞여 있으므로 답이 되는 함수와 직접 비교한다.
:::

:::hint
$-\lVert \mathsf{D}u \rVert^2 + \langle \mathsf{D}u, \mathsf{D}v \rangle$를 $w$로 적어 보세요.
:::

:::hint
$z(t) = (a' + \nu Kt)e^{Lt}$의 제곱이 만족하는 적분 부등식을 구하고 $\lVert w \rVert^2 - z^2$을 살펴보세요.
:::

:::proof
$u = u^\nu$, $u_0 = u_0^\nu$으로 쓴다. $v$, $\partial_jv$, $\partial_i\partial_jv$, $\partial_tv$는 콤팩트 집합 $[0, 2\pi]^n \times [0, T]$에서 연속이므로 유계이고 $L$, $K$는 유한하다.

**$v$는 시험장이다.** 르레–호프 약한 해의 (5)의 (ii)의 증명에서처럼, $v(\cdot, t)$는 연속미분가능하고 주기적이며 발산과 평균이 $0$이므로 $v(t) \in V$이고 약한 도함수는 보통의 도함수가 준다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)). [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 (4)의 (i)을 $\partial_jv_i$에 쓰면 $v \in C([0, T]; V)$이다. 같은 (4)와 $v(x, t) - v(x, s) = \int_s^t\partial_tv(x, r)\,dr$에서 $v \in C^1([0, T]; \mathbf{L}^2(Q)^n)$이고 $v'(t) = J_Q\partial_tv(\cdot, t)$이다. $H$는 닫힌 부분공간이므로 $v'(t) \in H$이고 $v \in C^1([0, T]; H)$이다.

$\pi(\cdot, t)$는 주기적이고 연속미분가능하므로 같은 까닭에 $J_Q\pi \in \mathbf{H}^1_{\mathrm{per}}(Q)$이고, $H$의 원소는 $J_Q\operatorname{grad}\pi$와 직교한다(공간 $H$와 $V$ 항목의 (3)). 그러므로 모든 $h \in H$에서
$$
\langle h, v' \rangle = -\langle h, J_Q(v \cdot \nabla)v \rangle
$$
이다. 특히 $\langle v, v' \rangle = -b(v, v, v) = 0$이므로 $\lVert v(t) \rVert = \lVert v(0) \rVert$이다.

**1, 2의 증명.** $w = u - v$로 둔다. 르레–호프 약한 해의 (4)를 $a = 0$으로 쓰면
$$
\begin{aligned}
&\langle u(t), v(t) \rangle + \nu\int_0^t\langle \mathsf{D}u, \mathsf{D}v \rangle \\
&\ = \langle u_0, v(0) \rangle \\
&\quad + \int_0^t\bigl(-b(u, u, v) - b(v, v, u)\bigr)
\end{aligned}
$$
이고, [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (4)에 의해 마지막 피적분함수는 $b(w, v, w)$이다. 에너지 부등식과 $\lVert v(t) \rVert = \lVert v(0) \rVert$를 합치면
$$
\begin{aligned}
\lVert w(t) \rVert^2 &= \lVert u \rVert^2 + \lVert v \rVert^2 - 2\langle u, v \rangle \\
&\le a^2 - 2\int_0^tb(w, v, w) \\
&\quad + 2\nu\int_0^t\bigl(\langle \mathsf{D}u, \mathsf{D}v \rangle \\
&\qquad\qquad - \lVert \mathsf{D}u \rVert^2\bigr)
\end{aligned}
$$
이다. 괄호는
$$
\begin{aligned}
&-\langle \mathsf{D}u, \mathsf{D}w \rangle \\
&\ = -\lVert \mathsf{D}w \rVert^2 - \langle \mathsf{D}v, \mathsf{D}w \rangle
\end{aligned}
$$
이다. 주기 다항식 $\varphi \in \mathcal{V}_{\mathrm{per}}$에서 부분적분하면 $\langle \mathsf{D}v, \mathsf{D}J_Q\varphi \rangle = -\langle J_Q\operatorname{lap} v, J_Q\varphi \rangle$이고, 두 쪽이 $V$에서 연속이므로 $-\langle \mathsf{D}v, \mathsf{D}w \rangle = \langle J_Q\operatorname{lap} v, w \rangle \le K\lVert w \rVert$이다. 삼중선형 형식의 (7)에 의해 $|b(w, v, w)| \le L\lVert w \rVert^2$이다. $y(t) = \lVert w(t) \rVert$로 쓰면
$$
\begin{aligned}
&y(t)^2 + 2\nu\int_0^t\lVert \mathsf{D}w \rVert^2 \\
&\ \le a^2 + \int_0^t(2Ly^2 + 2\nu Ky)
\end{aligned}
$$
이다. 이 부등식을 $(*)$라 하자. $y^2$은 연속함수 $\lVert P_Ku - P_Kv \rVert^2$들의 유계인 극한이므로, $(*)$의 적분은 [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (1)의 (ii)에 의해 있다.

$a' > a$라 하고 $z(t) = (a' + \nu Kt)e^{Lt}$로 두면 $z' = Lz + \nu Ke^{Lt}$이고 $e^{Lt} \ge 1$이므로
$$
(z^2)' = 2zz' \ge 2Lz^2 + 2\nu Kz
$$
이다. 적분하면 $z(t)^2 \ge a'^2 + \int_0^t(2Lz^2 + 2\nu Kz)$이다. $D = \max(y^2 - z^2, 0)$으로 두자. $y > z$이면 $y - z = \frac{y^2 - z^2}{y + z} \le \frac{D}{a'}$이고, $y \le z$이면 $y - z \le 0$이다. 두 부등식을 빼면
$$
D(t) \le \int_0^t\Bigl(2L + \frac{2\nu K}{a'}\Bigr)D
$$
이다. $D$는 $0$ 이상이고 위로 유계이므로 계수로 적은 에너지 등식의 (5)의 (i)에 의해 $D = 0$이다. 곧 $y \le z$이고, $a' \to a$로 보내면 (1)이다.

(1)의 오른쪽을 $z_0(t)$라 하자. $z_0$에도 위의 계산을 쓰면 $(*)$의 오른쪽은 $a^2 + \int_0^t(2Lz_0^2 + 2\nu Kz_0) \le z_0(t)^2$ 이하이다. 그래서 $2\nu\int_0^T\lVert \mathsf{D}w \rVert^2 \le z_0(T)^2$이고, $\lVert \mathsf{D}u \rVert^2 \le 2\lVert \mathsf{D}w \rVert^2 + 2\lVert \mathsf{D}v \rVert^2$에서 (2)를 얻는다.

**3의 증명.** (1)의 오른쪽은 $(a + \nu KT)e^{LT}$ 이하이다. $a = 0$, $\nu \le 1$이면 $\nu^2 \le \nu$이므로 (2)의 오른쪽은 $\nu(K^2T^2e^{2LT} + 2\int_0^T\lVert \mathsf{D}v \rVert^2)$ 이하이다.

**4의 증명.** 두 해 $v$, $\tilde{v}$의 처음 속도가 같다고 하고 $u_0^\nu = v(0)$으로 둔다. [[existence-of-leray-hopf-solutions|르레–호프 약한 해의 존재]]의 (3)에 의해 모든 $\nu > 0$에 $u^\nu$가 있다. (1)을 두 해에 쓰면 $\lVert v(t) - \tilde{v}(t) \rVert$는 $\nu$의 상수배 이하이고 $\nu$는 아무 양수이므로 $0$이다. 연속인 벡터장이므로 모든 점에서 같다.

**5의 증명.** [[taylor-green-vortex|테일러–그린 소용돌이]]의 (1)에서 $V = k = 1$인 흐름을 $u$, 압력을 $p$라 하자. $\operatorname{lap} v_0 = -2v_0$이므로 $\partial_tu = \nu\operatorname{lap} u$이고, 나비에–스토크스 방정식에서 남는 것은 $(u \cdot \nabla)u = -\operatorname{grad} p$이다. $t = 0$으로 두면 $v_0$은 압력 $p(\cdot, 0)$과 함께 오일러 방정식을 만족한다. 평균이 $0$이라는 것과 매끄러움은 식에서 보인다. $u$는 평균이 $0$인 주기해이므로 르레–호프 약한 해의 (5)의 (ii)에 의해 르레–호프 약한 해이고, [[uniqueness-of-weak-solutions-in-the-plane|평면의 약한 해는 하나뿐이다]]의 (2)에 의해 $u^\nu = u$이다. 따라서 $u^\nu(t) - v_0 = (e^{-2\nu t} - 1)v_0$이다. $K = \lVert -2v_0 \rVert$이고 $\frac{1 - e^{-2\nu t}}{2\nu t} \to 1$이다.
:::

## 예시와 반례

:::example[수로 보는 빠르기]
(5)의 흐름에서 $\lVert v_0 \rVert = \sqrt2\,\pi \approx 4.443$입니다. $Dv_0$은 $x = 0$에서 대각성분이 $1$, $-1$인 행렬이고 어디서나 작용소로서의 크기가 $1$ 이하이므로 $L = 1$입니다. $t = 1$에서 다음과 같습니다.

| $\nu$ | 실제의 차 | (1)의 오른쪽 |
|---|---|---|
| $0.1$ | $0.8054$ | $2.4154$ |
| $0.01$ | $0.0880$ | $0.2415$ |
| $0.001$ | $0.0089$ | $0.0242$ |

둘 다 $\nu$에 비례하여 줄고, 비는 $e$에 가까워집니다. 이 흐름에서는 층밀림이 차를 키우지 않아서 $e^{Lt}$만큼 손해를 봅니다.
:::

:::example[처음 속도가 조금 다를 때]
$u_0^\nu = v(0) + \sqrt\nu\,h$($h \in H$)이면 $a = \sqrt\nu\,\lVert h \rVert$이고 (1)의 오른쪽은 $\sqrt\nu$의 상수배입니다. 이때 수렴의 빠르기를 정하는 것은 점성이 아니라 처음 속도의 차입니다.
:::

:::counterexample[오래 기다리면 고르지 않다]
(5)의 흐름에서 $\nu$를 고정하고 $t \to \infty$로 보내면 $u^\nu(t) \to 0$이므로 차는 $\lVert v_0 \rVert$로 갑니다. 그래서
$$
\sup_{t \ge 0}\lVert u^\nu(t) - v_0 \rVert = \lVert v_0 \rVert
$$
이고 이것은 $\nu$가 작아져도 줄지 않습니다. 수렴은 유한한 구간 $[0, T]$에서의 말입니다. 점성이 아무리 작아도 충분히 오래 기다리면 에너지를 모두 없앱니다.
:::

:::remark[가정한 것]
이 정리는 오일러 방정식의 매끄러운 해 $v$가 $[0, T]$ 전체에 있다고 가정합니다. $v$가 없으면 진술에서 비교할 대상이 없습니다. $v$의 미분이 커지는 시각에 가까워지면 $L$과 $K$도 커져서 (1)은 쓸모가 없어집니다.
:::

## 확인 질문

:::check[(2)에서 2ν∫‖𝖣v‖² 이 들어가는 까닭은 무엇인가?]
$u^\nu$가 $v$와 거의 같다면 $u^\nu$의 기울기도 적어도 $v$의 기울기만큼은 있기 때문입니다. 그만큼의 소산은 수렴이 잘 되어도 사라지지 않고, $\nu$가 곱해져서 $0$으로 갑니다.
:::

:::check[증명에서 벽이 없다는 것을 쓴 곳은 어디인가?]
$v(t) \in V$라는 데와 $\langle \mathsf{D}v, \mathsf{D}w \rangle$를 부분적분한 데입니다. 벽이 있으면 $v$가 벽에서 $0$이 아니어서 $V$에 들지 않고 시험장으로 쓸 수 없습니다.
:::

:::check[n = 3 에서 르레–호프 약한 해가 하나뿐인지 몰라도 (3)이 성립하는 까닭은 무엇인가?]
(1)의 오른쪽이 $u^\nu$를 고르는 데 따르지 않기 때문입니다. 여러 개가 있더라도 모두 $v$에서 같은 거리 안에 있습니다.
:::
