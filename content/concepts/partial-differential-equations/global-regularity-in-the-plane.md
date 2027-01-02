---
title: 평면에서는 언제까지나 매끄럽다
title_en: Global Regularity in the Plane
aliases: [2차원 나비에–스토크스 방정식의 대역 해, 평면 흐름의 매끄러움, 평면 주기 흐름의 대역 존재, 3차원 매끄러운 해의 문제, global regularity in two dimensions, two-dimensional Navier–Stokes equations, global smooth solutions in the plane, millennium problem for the Navier–Stokes equations]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35A01", "35B65", "76D05"]
level: grad
summary: 평면의 주기 흐름에서는 강한 해가 끝나지 않고 기울기가 지수적으로 줄어든다는 것을 증명한다. 처음 속도의 에너지만 유한해도 해가 정확히 하나 있고, 처음 시각을 지나면 매끄럽다. 3차원에서 같은 일이 언제나 성립하는지는 풀리지 않은 문제이다.
proof: full
requires: [finite-sum-of-reals, local-strong-solutions-for-navier-stokes, periodic-flows-by-fourier-series, solenoidal-spaces, improper-integral, vorticity-equation, smoothness-of-strong-solutions, iterated-integrals-on-a-box, cauchy-schwarz-inequality, gronwall-inequality]
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§13 (pp.53–55), §14 (pp.73–74)"
    checked: original
    note: "출처는 3차원의 매끄러운 해가 언제까지나 이어지는지를 묻는 문제를 전체 공간과 주기 조건의 두 꼴로 적는다. 직관의 마지막 문단이 이것을 말한다. 평면의 정리 (1)–(4)의 진술과 증명은 이 사이트에서 썼다. 출처는 2차원에서는 모든 시각에 걸친 매끄러운 해가 있다고 적고(p.55), §14 에서 전체 평면의 기울기의 크기가 커지지 않는다는 등식을 그 증명으로 든다. 이 항목의 (1)의 증명의 첫 등식과 같은 까닭이다."
  - ref: ozanski-pooley-leray-review
    loc: "1절 Introduction (p.3)"
    checked: original
    note: "출처는 2차원 유계 영역에서 모든 시각에 걸친 강한 해의 존재와 유일성을 Ladyzhenskaya (1959)가 증명했고, 전체 평면은 Leray (1933)가 다루었다고 증명 없이 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 2$, $\nu > 0$이고 힘은 $0$이다. 강한 해와 갈레르킨 방정식의 해 $u_M$은 [[local-strong-solutions-for-navier-stokes|강한 해의 국소 존재]], $\lVert u \rVert_s$와 $\mathsf{T}_M$은 [[periodic-flows-by-fourier-series|주기 흐름의 푸리에 계수]]의 것이고 $H_{\mathrm{per}}$, $V_{\mathrm{per}}$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이다. $V_{\mathrm{per}}$에서 $\lVert u \rVert_1 = \lVert \mathsf{D}u \rVert$이다. 다음이 성립한다.

1. (**강한 해는 끝나지 않는다**) $u_0 \in V_{\mathrm{per}}$이면 처음 속도가 $u_0$인 강한 해의 최대 존재 시각은 $T_* = \infty$이고, $0 \le s \le t$에서
   $$
   \lVert \mathsf{D}u(t) \rVert \le e^{-\nu(t-s)}\lVert \mathsf{D}u(s) \rVert
   $$
   이다.
2. (**에너지만 유한한 처음 속도**) $u_0 \in H_{\mathrm{per}}$이면 다음을 만족하는 연속함수 $u : [0, \infty) \to H_{\mathrm{per}}$가 정확히 하나 있다. $u(0) = u_0$이고, 모든 $\delta > 0$에서 $t$에서의 값이 $u(\delta + t)$인 함수는 $[0, \infty)$ 위의 강한 해이다. 이 $u$는 $\mathbb{R}^2 \times (0, \infty)$에서 매끄러운 주기해가 주고, $u_0 \in V_{\mathrm{per}}$이면 (1)의 해이다. $u$와 $v$가 각각 처음 속도 $u_0$, $v_0$의 이런 함수이면 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\lVert u(t) - v(t) \rVert \\
   &\ \le \exp\Bigl(\frac{25\lVert v_0 \rVert^2}{128\nu^2}\Bigr)\lVert u_0 - v_0 \rVert
   \end{aligned}
   $$
   이다.
3. (**기울기가 생기는 빠르기**) (2)의 $u$와 $t > 0$에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}u \rVert^2\,ds \\
   &\quad = \lVert u_0 \rVert^2, \\
   &t\,\lVert \mathsf{D}u(t) \rVert^2 \le \frac{\lVert u_0 \rVert^2}{2\nu}
   \end{aligned}
   $$
   이다. 적분은 $0$에서의 [[improper-integral|이상적분]]이다.
4. (**모든 노름이 지수적으로 준다**) 실수 $s \ge 0$마다 $\nu$, $s$, $\lVert u_0 \rVert$만으로 정해지는 수 $C$가 있어, (2)의 $u$와 $t \ge 1$에서
   $$
   \lVert u(t) \rVert_s \le Ce^{-\nu t}
   $$
   이다.
:::

:::english
Let $n = 2$ and $\nu > 0$, with no force. Strong solutions and the solutions $u_M$ of the Galerkin equations are those of the entry on local existence, $\lVert u \rVert_s$ and $\mathsf{T}_M$ those of the entry on the Fourier coefficients of periodic flows, and $H_{\mathrm{per}}$, $V_{\mathrm{per}}$ those of the entry on divergence-free fields. On $V_{\mathrm{per}}$ we have $\lVert u \rVert_1 = \lVert \mathsf{D}u \rVert$. The following hold.

1. (Strong solutions do not end) If $u_0 \in V_{\mathrm{per}}$, the maximal time of existence of the strong solution with initial velocity $u_0$ is $T_* = \infty$, and $\lVert \mathsf{D}u(t) \rVert \le e^{-\nu(t-s)}\lVert \mathsf{D}u(s) \rVert$ for $0 \le s \le t$.
2. (Initial velocities of finite energy) If $u_0 \in H_{\mathrm{per}}$, there is exactly one continuous $u : [0, \infty) \to H_{\mathrm{per}}$ with the following properties: $u(0) = u_0$, and for every $\delta > 0$ the function with value $u(\delta + t)$ at $t$ is a strong solution on $[0, \infty)$. This $u$ is given by a periodic solution that is smooth on $\mathbb{R}^2 \times (0, \infty)$, and it is the solution of (1) if $u_0 \in V_{\mathrm{per}}$. If $u$ and $v$ are such functions with initial velocities $u_0$ and $v_0$, then $\lVert u(t) - v(t) \rVert \le \exp(\frac{25\lVert v_0 \rVert^2}{128\nu^2})\lVert u_0 - v_0 \rVert$ for all $t \ge 0$.
3. (How fast the gradient appears) For the $u$ of (2) and $t > 0$ we have $\lVert u(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}u \rVert^2\,ds = \lVert u_0 \rVert^2$ and $t\,\lVert \mathsf{D}u(t) \rVert^2 \le \frac{\lVert u_0 \rVert^2}{2\nu}$. The integral is improper at $0$.
4. (All norms decay exponentially) For each real $s \ge 0$ there is a number $C$, determined by $\nu$, $s$ and $\lVert u_0 \rVert$ alone, such that $\lVert u(t) \rVert_s \le Ce^{-\nu t}$ for the $u$ of (2) and $t \ge 1$.
:::

## 직관

강한 해가 끝나려면 기울기의 크기가 무한히 커져야 합니다. 평면에서는 그럴 수가 없습니다. 발산이 없는 주기 흐름에서 기울기의 크기는 소용돌이도의 크기와 같고, 평면의 소용돌이도는 흐름에 실려 다니면서 점성 때문에 줄어들기만 합니다. 대류항은 소용돌이를 옮길 뿐 세게 만들지 못합니다. 이 등식 하나가 국소 존재를 대역 존재로 바꿉니다.

(2)는 여기에 점성이 매끄럽게 만드는 힘을 더한 것입니다. 처음 속도의 에너지만 유한하고 기울기는 무한해도 괜찮습니다. 점성이 에너지를 없애는 만큼 기울기의 제곱의 적분이 유한하고, 기울기는 줄기만 하므로, 시각 $t$의 기울기의 제곱은 그때까지의 평균 이하입니다. 이것이 (3)의 $t\lVert \mathsf{D}u(t) \rVert^2 \le \lVert u_0 \rVert^2/(2\nu)$입니다.

3차원에서 무엇이 다른지는 소용돌이도의 방정식을 보면 분명합니다. 3차원의 [[vorticity-equation|소용돌이도 방정식]]에는 $(\omega \cdot \nabla)u$라는 항이 있습니다. 흐름이 소용돌이를 길게 늘이면 소용돌이는 가늘어지면서 더 빨리 돕니다. 피겨 선수가 팔을 오므리는 것과 같습니다. 평면에서는 소용돌이의 축이 평면과 수직이라 늘어날 수 없습니다. 3차원에서 이 늘어남이 기울기를 얼마나 키우는지를 에너지만으로 누르는 방법은 알려져 있지 않습니다.

매끄러운 처음 속도를 준 3차원의 흐름이 언제까지나 매끄러운지, 아니면 어떤 흐름은 유한한 시각에 매끄러움을 잃는지는 풀리지 않은 문제입니다. 클레이 수학연구소가 상금을 건 문제 가운데 하나이고, 전체 공간과 주기 조건의 어느 쪽으로 풀어도 됩니다. 이 항목의 증명은 평면의 등식에 기대므로 3차원으로 옮겨지지 않습니다.

## 증명

:::idea
평면의 등식으로 $\lVert u \rVert_1$이 단조감소임을 보이면 해가 끝날 수 없다. 처음 속도가 거칠면 계수를 잘라 얻은 해들을 쓰고, 두 해의 차이를 에너지만으로 누르는 평면의 부등식으로 극한을 얻는다.
:::

:::hint
주기가 $2\pi$인 연속미분가능한 함수 $g$의 값은 평균에 $\frac12\int_0^{2\pi}|g'|$을 더한 것 이하이다. $g = |u|^2$을 각 변수에 대하여 쓴다.
:::

:::hint
$\lVert \mathsf{D}u \rVert$은 단조감소이므로 $t\lVert \mathsf{D}u(t) \rVert^2 \le \int_0^t\lVert \mathsf{D}u \rVert^2$이다.
:::

:::proof
**1의 증명.** 푸리에 계수 항목의 (4)의 (v)에 의해 $\langle \mathsf{B}(u, u), u \rangle_1 = 0$이다. [[smoothness-of-strong-solutions|강한 해는 매끄럽다]]의 (1)의 등식에서 $s = 1$로 두면 $0 < t < T_*$에서
$$
\begin{aligned}
&\frac{d}{dt}\lVert u \rVert_1^2 = -2\nu\lVert u \rVert_2^2 \\
&\quad \le -2\nu\lVert u \rVert_1^2
\end{aligned}
$$
이므로 $e^{2\nu t}\lVert u(t) \rVert_1^2$은 $(0, T_*)$에서 단조감소이고, $0$까지 연속이므로 $[0, T_*)$에서 그렇다. 특히 $\lVert u(t) \rVert_1 \le \lVert u_0 \rVert_1$이다. $T_* < \infty$이면 국소 존재 항목의 (5)에 의해 $t \to T_*$일 때 $\lVert u(t) \rVert_1$이 끝없이 커져야 하므로 어긋난다.

**평면의 네제곱 부등식.** $w$가 $V_{\mathrm{per}}$의 원소를 주는 매끄러운 주기 벡터장이면
$$
\int_Q|w|^4 \le \frac{25}{16}\lVert w \rVert^2\lVert w \rVert_1^2 \quad (*)
$$
이다. 이것을 보이자. $g : \mathbb{R} \to \mathbb{R}$가 주기가 $2\pi$이고 연속미분가능하면, $g$의 값이 평균과 같은 점 $c$가 있다. $c$에서 $x$까지 가는 두 길의 $\int|g'|$을 더하면 한 주기의 적분이므로
$$
g(x) \le \frac{1}{2\pi}\int_0^{2\pi}g + \frac12\int_0^{2\pi}|g'|
$$
이다. $g = |w|^2$을 $x_1$의 함수로 보면 $|\partial_1|w|^2| \le 2|w||\partial_1w|$이므로
$$
\begin{aligned}
&|w(x)|^2 \le a(x_2), \\
&a(x_2) = \int_0^{2\pi}\Bigl(\frac{|w|^2}{2\pi} + |w||\partial_1w|\Bigr)dx_1
\end{aligned}
$$
이고, 두 변수를 바꾼 $|w(x)|^2 \le b(x_1)$도 성립한다. [[iterated-integrals-on-a-box|상자 위의 반복 적분]]과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&\int_Q|w|^4 \le \int_0^{2\pi}a \cdot \int_0^{2\pi}b \\
&\ \le \lVert w \rVert^2\Bigl(\frac{\lVert w \rVert}{2\pi} + \lVert \partial_1w \rVert\Bigr) \\
&\qquad \cdot \Bigl(\frac{\lVert w \rVert}{2\pi} + \lVert \partial_2w \rVert\Bigr)
\end{aligned}
$$
이다. $\lVert w \rVert \le \lVert w \rVert_1$이므로 오른쪽은 $(1 + \frac{1}{2\pi})^2\lVert w \rVert^2\lVert w \rVert_1^2$ 이하이고 $1 + \frac{1}{2\pi} < \frac54$이다.

**강한 해의 차이.** $u$와 $v$가 $[0, \infty)$ 위의 강한 해이고 $w = u - v$라 하자. $t > 0$에서 셋은 매끄러운 벡터장이 주고(강한 해는 매끄럽다의 (2)), 국소 존재 항목의 (4)의 증명처럼
$$
\begin{aligned}
&\tfrac12\frac{d}{dt}\lVert w \rVert^2 + \nu\lVert w \rVert_1^2 \\
&\ = -\langle \mathsf{B}(w, v), w \rangle \\
&\ = -\int_Q\langle (w \cdot \nabla)v, w \rangle
\end{aligned}
$$
이다. 점마다 $|(w \cdot \nabla)v| \le |w||Dv|$이므로(행렬의 크기는 성분의 제곱합의 제곱근) 오른쪽은 $(*)$에 의해 $(\int_Q|w|^4)^{1/2}\lVert v \rVert_1 \le \frac54\lVert w \rVert\lVert w \rVert_1\lVert v \rVert_1$ 이하이고, 이것은 $\nu\lVert w \rVert_1^2 + \frac{25}{64\nu}\lVert v \rVert_1^2\lVert w \rVert^2$ 이하이다. 그러므로 [[gronwall-inequality|그론월 부등식]]의 (1)과 $0$에서의 연속에 의해
$$
\begin{aligned}
&\lVert w(t) \rVert^2 \\
&\ \le \lVert w(0) \rVert^2\exp\Bigl(\frac{25}{32\nu}\int_0^t\lVert v \rVert_1^2\Bigr)
\end{aligned}
$$
이다. 강한 해의 에너지 등식(강한 해는 매끄럽다의 (4))에 의해 $\int_0^t\lVert v \rVert_1^2 \le \lVert v(0) \rVert^2/(2\nu)$이므로
$$
\begin{aligned}
&\lVert w(t) \rVert \\
&\ \le \exp\Bigl(\frac{25\lVert v(0) \rVert^2}{128\nu^2}\Bigr)\lVert w(0) \rVert \quad (**)
\end{aligned}
$$
이다.

**2의 증명: 유일성과 어림.** $u$, $v$가 (2)의 성질을 가지면 $\delta > 0$마다 $u(\delta + \cdot)$, $v(\delta + \cdot)$에 $(**)$를 쓰고 $\delta \to 0^+$로 보낸다. $u$와 $v$는 $0$에서 $H_{\mathrm{per}}$로 연속이므로 적힌 어림이 나오고, $u_0 = v_0$이면 $u = v$이다.

**2의 증명: 존재.** 자연수 $M$마다 $\mathsf{T}_Mu_0 \in V_{\mathrm{per}}$를 처음 속도로 하는 강한 해를 $z_M : [0, \infty) \to V_{\mathrm{per}}$라 하자((1)). $(**)$에 의해 모든 $M$, $N$에서
$$
\begin{aligned}
&\sup_{t \ge 0}\lVert z_N(t) - z_M(t) \rVert \\
&\ \le \exp\Bigl(\frac{25\lVert u_0 \rVert^2}{128\nu^2}\Bigr)\lVert \mathsf{T}_Nu_0 - \mathsf{T}_Mu_0 \rVert
\end{aligned}
$$
이므로 $z_M$은 $[0, \infty)$에서 고르게 수렴하고 극한 $u : [0, \infty) \to H_{\mathrm{per}}$는 연속이며 $u(0) = u_0$이다.

$\delta > 0$이라 하자. (1)에 의해 $\lVert z_M \rVert_1$은 단조감소이므로 $\delta\lVert z_M(\delta) \rVert_1^2 \le \int_0^\delta\lVert z_M \rVert_1^2 \le \lVert u_0 \rVert^2/(2\nu)$이다. 계수마다 극한을 취하면 $u(\delta) \in V_{\mathrm{per}}$이고
$$
\delta\lVert u(\delta) \rVert_1^2 \le \frac{\lVert u_0 \rVert^2}{2\nu} \quad (\dagger)
$$
이다. $z$를 $u(\delta)$를 처음 속도로 하는 강한 해라 하자. $z_M(\delta + \cdot)$과 $z$에 $(**)$를 쓰면 $\lVert z_M(\delta + t) - z(t) \rVert$은 $\lVert z_M(\delta) - u(\delta) \rVert$의 $M$과 관계없는 상수배 이하이므로 $0$으로 간다. 따라서 $u(\delta + t) = z(t)$이고 $u(\delta + \cdot)$는 강한 해이다. 매끄러움은 강한 해는 매끄럽다의 (2)이고, 압력은 평균이 $0$인 것으로 잡으면 $\delta$와 관계없이 정해진다. $u_0 \in V_{\mathrm{per}}$이면 (1)의 해도 (2)의 성질을 가지므로 유일성에 의해 둘이 같다.

**3의 증명.** 둘째 식은 $(\dagger)$이다. $0 < \delta < t$에서 강한 해의 에너지 등식에 의해 $\lVert u(t) \rVert^2 + 2\nu\int_\delta^t\lVert u \rVert_1^2 = \lVert u(\delta) \rVert^2$이고, $\delta \to 0^+$일 때 오른쪽은 $\lVert u_0 \rVert^2$으로 간다.

**4의 증명.** $t \ge 1$이고 $t_0 = t - \frac12$이라 하자. (1)과 $(\dagger)$에 의해
$$
\begin{aligned}
\lVert u(t_0) \rVert_1 &\le e^{-\nu(t_0 - 1/2)}\lVert u(\tfrac12) \rVert_1 \\
&\le e^{-\nu(t - 1)}\frac{\lVert u_0 \rVert}{\sqrt{\nu}}
\end{aligned}
$$
이다. 오른쪽을 $B$라 하자. $u(t_0)$을 처음 속도로 하는 갈레르킨 방정식의 해에서도 $\langle \mathsf{T}_M\mathsf{B}(u_M, u_M), u_M \rangle_1 = \langle \mathsf{B}(u_M, u_M), u_M \rangle_1 = 0$이므로 $\lVert u_M \rVert_1$은 단조감소이고 $B$ 이하이다. 그러므로 국소 존재 항목의 (2)를 $T = \frac12$과 이 $B$로 쓸 수 있고, 국소 존재 항목의 (4)에 의해 그 해는 $u(t_0 + \cdot)$이다. $0$ 이상인 정수 $j$에서
$$
\begin{aligned}
\lVert u(t) \rVert_{j+1}^2 &\le 2^jK_jB^2 \\
&= 2^jK_j\frac{\lVert u_0 \rVert^2}{\nu}e^{2\nu}e^{-2\nu t}
\end{aligned}
$$
이다. $K_j$는 $B$에 대하여 단조증가이고 $B \le \lVert u_0 \rVert/\sqrt{\nu}$이므로 $t$와 관계없는 수로 바꿀 수 있다. $s \le j + 1$인 $j$를 잡으면 $\lVert u \rVert_s \le \lVert u \rVert_{j+1}$이므로 모든 $s$에서 결론이 나온다.
:::

## 예시와 반례

:::example[기울기가 무한한 처음 속도]
$n = 2$이고 $\widehat{u_0}(k)$의 크기가 $|k|^{-2}$이면 $\sum|k|^{-4} < \infty$이므로 $u_0 \in H_{\mathrm{per}}$이지만 $\sum|k|^{-2} = \infty$이므로 $\lVert u_0 \rVert_1 = \infty$입니다. 국소 존재의 정리는 쓸 수 없지만 (2)에 의해 해가 하나 있고, $t > 0$이면 매끄럽습니다. 기울기는 $t \to 0$일 때 끝없이 커지되 $t^{-1/2}$의 상수배를 넘지 않습니다.
:::

:::example[감소율이 가장 좋은 경우]
$u(t) = e^{-\nu t}u_0$이고 $u_0$가 $(\sin x_2, 0)$이 주는 원소이면 (1)에서 늘 등호입니다. $(\sin 2x_2, 0)$에서 시작하면 $e^{-4\nu t}$로 더 빨리 줄어듭니다. 오래 지나면 가장 굵은 물결만 눈에 띄게 남습니다.
:::

:::example[커피를 젓고 나서]
평면의 흐름이라는 어림이 통하는 얕은 그릇에서, 물결의 가장 긴 주기가 $2\pi L$이면 시간의 단위가 $L^2/\nu$입니다. 물의 $\nu = 10^{-6}\ \mathrm{m^2/s}$이고 $L = 1\ \mathrm{cm}$이면 $100$초쯤입니다. 이 시간의 몇 배가 지나면 흐름이 거의 멈춥니다. 바닥의 마찰은 이 모형에 없으므로 실제로는 더 빨리 멈출 수 있습니다.
:::

:::counterexample[처음 시각까지 매끄럽지는 않다]
(2)의 해는 $t > 0$에서 매끄럽지만 $t = 0$까지 매끄럽다는 말은 아닙니다. 첫째 예에서 $\lVert \mathsf{D}u(t) \rVert$은 $t \to 0^+$일 때 유계가 아닙니다. 유계이면 계수마다의 극한에서 $\lVert u_0 \rVert_1$이 유한해지기 때문입니다.
:::

:::counterexample[같은 증명이 3차원에서 멈추는 자리]
$n = 3$이면 $\langle \mathsf{B}(u, u), u \rangle_1$이 $0$이 아닌 벡터장이 있습니다(푸리에 계수 항목의 마지막 반례). 그래서 (1)의 증명의 첫 줄이 성립하지 않습니다. 남는 것은 $y' \le Cy^3$ 꼴의 부등식이고, 이것만으로는 해가 끝나지 않는다고 할 수 없습니다. 증명이 멈춘다는 말이지 해가 끝난다는 말은 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $t\lVert \mathsf{D}u(t) \rVert^2$의 어림이 나오려면 $\lVert \mathsf{D}u \rVert$의 어떤 성질이 꼭 필요한가? 3차원의 강한 해에서는 왜 같은 논법을 쓸 수 없는가?]
단조감소라는 성질입니다. 그래야 마지막 값이 그때까지의 평균 이하입니다. 3차원에서도 $\int_0^t\lVert \mathsf{D}u \rVert^2$은 에너지 등식으로 눌리지만 $\lVert \mathsf{D}u \rVert$이 커질 수 있으므로, 평균이 작다고 마지막 값이 작다고 할 수 없습니다.
:::

:::check[(2)에서 처음 속도를 조금 바꾸면 해는 얼마나 바뀌는가? 시간이 아주 오래 지나도 그 어림이 쓸모 있는가?]
모든 $t$에서 차이는 처음 차이의 $\exp(25\lVert v_0 \rVert^2/(128\nu^2))$배 이하입니다. 이 수는 $t$에 따르지 않으므로 오래 지나도 나빠지지 않습니다. 다만 $\lVert v_0 \rVert/\nu$가 크면 수 자체가 아주 큽니다. $\lVert v_0 \rVert = 10\nu$이면 지수가 약 $19.5$여서 $3 \times 10^8$배쯤입니다.
:::
