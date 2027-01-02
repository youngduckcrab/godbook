---
title: 평면의 약한 해는 하나뿐이다
title_en: Uniqueness of Weak Solutions in the Plane
aliases: [2차원 나비에–스토크스 방정식의 유일성, 라디젠스카야의 유일성 정리, 평면의 에너지 등식, uniqueness of weak solutions in two dimensions, two-dimensional Navier–Stokes equations]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35A02"]
level: grad
summary: "평면의 유계 영역과 주기 상자에서 나비에–스토크스 방정식의 모든 약한 해가 에너지 등식을 만족하고 처음 속도와 힘만으로 정해진다는 것을 증명한다. 두 해의 차가 자라는 정도를 상수까지 적고, 갈레르킨 근사 전체가 해로 수렴한다는 것을 보인다. 같은 방법이 3차원에서 멈추는 자리도 짚는다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - leray-hopf-weak-solution
  - existence-of-leray-hopf-solutions
  - weakly-continuous-functions-with-finite-dissipation
  - energy-identity-for-coefficient-systems
  - hilbert-space-valued-functions-of-time
  - weak-convergence-in-a-hilbert-space
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "1절 Introduction (p.3)"
    checked: original
    note: "출처는 2차원 유계 영역에서 모든 시각에 걸친 강한 해의 존재와 유일성을 Ladyzhenskaya (1959)가 증명했다고 증명 없이 적는다. 이 항목은 약한 해의 유일성을 다룬다. 진술의 상수와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 2$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$, $\lambda_1$, $c_k$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $c_2$는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (1)의 상수이다. (D)에서는 $c_2 = 2^{-1/2}$으로 둔다. 약한 해와 그 처음 속도, 힘은 [[leray-hopf-weak-solution|르레–호프 약한 해]]의 것이고, $C([0, T]; H)$는 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 것이다. $T > 0$이고 $f \in C([0, T]; \mathbf{L}^2(\Omega)^2)$이다. 다음이 성립한다.

1. (**에너지 등식**) 힘이 $f$인 $[0, T]$에서의 모든 약한 해 $u$는 $C([0, T]; H)$의 원소이고, $0 \le a \le t \le T$이면
   $$
   \begin{aligned}
   &\tfrac12\lVert u(t) \rVert^2 + \nu\int_a^t\lVert \mathsf{D}u \rVert^2\,ds \\
   &\quad = \tfrac12\lVert u(a) \rVert^2 + \int_a^t\langle f, u \rangle\,ds
   \end{aligned}
   $$
   이다. 에너지 부등식을 미리 가정하지 않는다. 그러므로 $n = 2$에서 약한 해는 모두 르레–호프 약한 해이다.
2. (**두 해의 차와 유일성**) $u$와 $v$가 같은 힘 $f$를 받는 $[0, T]$에서의 약한 해이면 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &\lVert u(t) - v(t) \rVert^2 \le \lVert u(0) - v(0) \rVert^2 \\
   &\quad \cdot \exp\Bigl(\frac{c_2^2}{2\nu}\int_0^t\lVert \mathsf{D}v \rVert^2\,ds\Bigr)
   \end{aligned}
   $$
   이다. (D)에서 지수의 계수는 $\frac{1}{4\nu}$이다. 따라서 $u(0) = v(0)$이면 $u = v$이다. $[0, \infty)$에서 정해진 연속인 힘과 $u_0 \in H$마다 $[0, \infty)$에서의 약한 해가 정확히 하나 있다.
3. (**힘이 없을 때**) $f = 0$이면 (2)의 $u$, $v$와 $0 \le s \le t \le T$에서
   $$
   \begin{gathered}
   \lVert u(t) \rVert \le e^{-\nu\lambda_1(t-s)}\lVert u(s) \rVert, \\
   \lVert u(t) - v(t) \rVert \\
   \le \exp\Bigl(\frac{c_2^2\lVert v(0) \rVert^2}{8\nu^2}\Bigr) \\
   \cdot\,\lVert u(0) - v(0) \rVert
   \end{gathered}
   $$
   이다.
4. (**갈레르킨 근사 전체의 수렴**) $u_0 \in H$이고 $f : [0, \infty) \to \mathbf{L}^2(\Omega)^2$이 연속이며 $u_m$이 [[existence-of-leray-hopf-solutions|르레–호프 약한 해의 존재]]의 (1)의 갈레르킨 근사라 하자. $u$가 (2)의 하나뿐인 약한 해이면 모든 $T > 0$, $k$와 $t \ge 0$에서, $m \to \infty$일 때
   $$
   \begin{gathered}
   \sup_{[0, T]}|c_k(u_m) - c_k(u)| \to 0, \\
   \lVert u_m(t) - u(t) \rVert \to 0, \\
   \int_0^T\lVert \mathsf{D}(u_m - u) \rVert^2\,ds \to 0
   \end{gathered}
   $$
   이다. 부분열을 고를 필요가 없다.
:::

:::english
Let $n = 2$ and $\nu > 0$, with the frames (D) and (P), $(\mathcal{V}, V, H)$, $\lambda_1$, $c_k$ as before; $c_2$ is the constant of (1) of the item on the trilinear form, and in (D) $c_2 = 2^{-1/2}$. Let $T > 0$ and $f \in C([0, T]; \mathbf{L}^2(\Omega)^2)$.

1. (Energy equality) Every weak solution $u$ on $[0, T]$ with force $f$ lies in $C([0, T]; H)$ and satisfies $\frac12\lVert u(t) \rVert^2 + \nu\int_a^t\lVert \mathsf{D}u \rVert^2 = \frac12\lVert u(a) \rVert^2 + \int_a^t\langle f, u \rangle$ for $0 \le a \le t \le T$. The energy inequality is not assumed; so for $n = 2$ every weak solution is a Leray–Hopf weak solution.
2. (Difference and uniqueness) If $u$, $v$ are weak solutions on $[0, T]$ with the same force, then $\lVert u(t) - v(t) \rVert^2 \le \lVert u(0) - v(0) \rVert^2\exp(\frac{c_2^2}{2\nu}\int_0^t\lVert \mathsf{D}v \rVert^2)$; in (D) the coefficient in the exponent is $\frac{1}{4\nu}$. So $u(0) = v(0)$ implies $u = v$, and for every continuous force on $[0, \infty)$ and $u_0 \in H$ there is exactly one weak solution on $[0, \infty)$.
3. (Without force) If $f = 0$, then for $0 \le s \le t \le T$ we have $\lVert u(t) \rVert \le e^{-\nu\lambda_1(t-s)}\lVert u(s) \rVert$ and $\lVert u(t) - v(t) \rVert \le \exp(\frac{c_2^2\lVert v(0) \rVert^2}{8\nu^2})\lVert u(0) - v(0) \rVert$.
4. (Convergence of all Galerkin approximations) Let $u_0 \in H$, let $f : [0, \infty) \to \mathbf{L}^2(\Omega)^2$ be continuous, let $u_m$ be the Galerkin approximations and $u$ the unique weak solution. For all $T > 0$, $k$ and $t \ge 0$, as $m \to \infty$: $\sup_{0 \le s \le T}|c_k(u_m(s)) - c_k(u(s))| \to 0$, $\lVert u_m(t) - u(t) \rVert \to 0$ and $\int_0^T\lVert \mathsf{D}(u_m - u) \rVert^2 \to 0$. No subsequence is needed.
:::

## 직관

두 해의 차 $w$의 에너지를 계산하면 점성이 $w$를 줄이고, 비선형항은 $-b(w, v, w)$ 하나만 남아 $w$를 키울 수 있습니다. 속도 $v$의 기울기가 클수록 차가 빨리 자랍니다. 문제는 이 항을 점성이 쓰는 $\nu\lVert \mathsf{D}w \rVert^2$으로 누르고 남는 것이 시각에 대해 적분가능한가입니다.

평면에서는 속도를 네제곱해 적분한 것이 에너지와 기울기의 제곱의 곱으로 눌립니다. 그래서 남는 것은 $\lVert w \rVert^2$에 $\lVert \mathsf{D}v \rVert^2$을 곱한 것이고, $\lVert \mathsf{D}v \rVert^2$의 시간 적분은 에너지가 이미 누르고 있습니다. 지수의 어깨에 오르는 수가 유한하므로 같은 곳에서 시작한 두 해는 벌어질 수 없습니다.

공간이 3차원이면 같은 부등식의 지수가 달라져 $\lVert \mathsf{D}v \rVert^2$ 자리에 $\lVert \mathsf{D}v \rVert^4$이 옵니다. 에너지는 제곱의 적분만 누르므로 이 적분이 유한하다는 보장이 없습니다. 에너지 등식도 같은 까닭으로 막힙니다. $b(u, u, \cdot)$의 크기의 제곱이 2차원에서는 $\lVert \mathsf{D}u \rVert^2$의 상수배인데 3차원에서는 $\lVert \mathsf{D}u \rVert^3$의 꼴이기 때문입니다.

(3)의 상수는 유한하지만 매우 클 수 있습니다. 해가 하나뿐이라는 것과 미래를 쓸모 있게 내다볼 수 있다는 것은 다른 말입니다.

## 증명

:::idea
비선형항의 크기의 제곱이 $\lVert \mathsf{D}u \rVert^2$의 상수배로 눌리므로 계수로 적은 에너지 등식을 $u$와 두 해의 차에 모두 쓸 수 있다. 차의 등식에 그론월 부등식을 쓴다. 전체 수열의 수렴은, 수렴하지 않는 번호들만 모은 부분열에서 다시 수렴하는 부분열을 뽑아 모순을 얻는다.
:::

:::hint
$y = \sum_{k \le K}y_ke_k$일 때 $\sum_{k \le K}g_ky_k$를 $b(u, u, y)$로 적고 그 제곱을 누르세요.
:::

:::hint
$2c_2\lVert w \rVert\lVert \mathsf{D}w \rVert\lVert \mathsf{D}v \rVert$를 $2\nu\lVert \mathsf{D}w \rVert^2$과 나머지로 나누세요.
:::

:::proof
$N$은 삼중선형 형식의 것이다. 그 항목의 (1)에 의해 $h \in V$이면 $N(h)^2 \le c_2\lVert h \rVert\lVert \mathsf{D}h \rVert$이다.

**1의 증명.** $[0, T]$에서 $\lVert u \rVert \le R$라 하자. 르레–호프 약한 해의 (1)에 의해 $u$는 $g_k = -b(u, u, e_k) + \langle f, e_k \rangle$로 $-\nu\lambda_kc_k(u) + g_k$인 변화율의 계수를 갖는다. $y = \sum_{k=1}^{K}y_ke_k$로 두면 $s \notin Z_u$에서
$$
\begin{aligned}
&\Bigl(\sum_{k=1}^{K}g_ky_k\Bigr)^2 \\
&\ = (-b(u, u, y) + \langle f, y \rangle)^2 \\
&\ \le 2\Bigl(N(u)^4 + \frac{\lVert f \rVert^2}{\lambda_1}\Bigr)\lVert \mathsf{D}y \rVert^2 \\
&\ \le 2\Bigl(c_2^2R^2\lVert \mathsf{D}u \rVert^2 + \frac{\lVert f \rVert^2}{\lambda_1}\Bigr) \\
&\qquad \cdot \sum_{k=1}^{K}\lambda_ky_k^2
\end{aligned}
$$
이다. 마지막 괄호는 적분가능하므로 [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (3)을 쓸 수 있다. $s \notin Z_u$에서 $V$의 수렴 $P_Ku \to u$에 의해
$$
\begin{aligned}
G_u &= \lim_{K \to \infty}\bigl(-b(u, u, P_Ku) \\
&\qquad\quad + \langle f, P_Ku \rangle\bigr) \\
&= \langle f, u \rangle
\end{aligned}
$$
이다.

**2의 증명.** $w = u - v$는 $\mathcal{W}_T$의 원소이고 변화율의 계수 $-\nu\lambda_kc_k(w) + g_k$를 갖는다. 여기서 $g_k = -b(u, u, e_k) + b(v, v, e_k)$이다. $\lVert u \rVert, \lVert v \rVert \le R$이면 위와 같이
$$
\begin{aligned}
&\Bigl(\sum_{k=1}^{K}g_ky_k\Bigr)^2 \\
&\ \le 2c_2^2R^2(\lVert \mathsf{D}u \rVert^2 + \lVert \mathsf{D}v \rVert^2)\sum_{k=1}^{K}\lambda_ky_k^2
\end{aligned}
$$
이고, 삼중선형 형식의 (4)에 의해 $G_w = -b(u, u, w) + b(v, v, w) = -b(w, v, w)$이다. 그러므로 계수로 적은 에너지 등식의 (3)에서
$$
\begin{aligned}
&\lVert w(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}w \rVert^2 \\
&\quad = \lVert w(0) \rVert^2 - 2\int_0^tb(w, v, w)
\end{aligned}
$$
이다. 같은 (4)에서
$$
\begin{aligned}
&2|b(w, v, w)| \le 2N(w)^2\lVert \mathsf{D}v \rVert \\
&\ \le 2c_2\lVert w \rVert\lVert \mathsf{D}w \rVert\lVert \mathsf{D}v \rVert \\
&\ \le 2\nu\lVert \mathsf{D}w \rVert^2 + \frac{c_2^2}{2\nu}\lVert \mathsf{D}v \rVert^2\lVert w \rVert^2
\end{aligned}
$$
이다. $\beta = \frac{c_2^2}{2\nu}\lVert \mathsf{D}v \rVert^2$으로 두면 $\lVert w(t) \rVert^2 \le \lVert w(0) \rVert^2 + \int_0^t\beta\lVert w \rVert^2$이고, 계수로 적은 에너지 등식의 (5)의 (i)에서 부등식을 얻는다. 마지막 말은 르레–호프 약한 해의 존재의 (3)과 이 부등식을 모든 $T$에서 쓴 것이다.

**3의 증명.** (1)에서 $\lVert u(t) \rVert^2 + 2\nu\lambda_1\int_a^t\lVert u \rVert^2 \le \lVert u(a) \rVert^2$이므로 계수로 적은 에너지 등식의 (5)의 (ii)에서 첫 식을 얻는다. (1)에서 $\int_0^t\lVert \mathsf{D}v \rVert^2 \le \frac{1}{2\nu}\lVert v(0) \rVert^2$이다. (2)에 넣고 제곱근을 취한다.

**4의 증명.** $T$와 $k$를 고정하고 $\sup_{[0, T]}|c_k(u_m) - c_k(u)|$가 $0$으로 수렴하지 않는다고 하자. 그러면 양수 $\eta$가 있어 이 값이 $\eta$ 이상인 $m$이 무한히 많다. 그런 $m$을 모두 차례로 늘어놓은 첨자열을 $(m_i)$라 하자. 르레–호프 약한 해의 존재의 (2)에 의해 $(u_{m_i})$의 부분열로서 그 계수들이 어떤 르레–호프 약한 해의 계수로 $[0, T]$에서 고르게 수렴하는 것이 있다. 그 해는 처음 속도가 $u_0$이고 힘이 $f$이므로 (2)에 의해 $u$이다. 이것은 모순이다.

그러므로 모든 $T$에서 $(u_m)$은 [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (4), (5)의 가정을 극한 $u$로 만족하고($\int_0^T\lVert \mathsf{D}u_m \rVert^2$과 $\lVert u_m \rVert$의 고른 어림은 존재 항목의 (1)에서 나온다), $\int_0^T\lVert u_m - u \rVert \to 0$이다. 존재 항목의 (1)과 여기의 (1)의 등식에서, $t \ge 0$이면
$$
\begin{aligned}
&\lVert u_m(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}u_m \rVert^2 \\
&\ = \lVert P_mu_0 \rVert^2 + 2\int_0^t\langle f, u_m \rangle \\
&\ \to \lVert u(t) \rVert^2 + 2\nu\int_0^t\lVert \mathsf{D}u \rVert^2
\end{aligned}
$$
이다. 왼쪽의 두 항의 하극한은 각각 오른쪽의 두 항 이상이고 합의 극한은 오른쪽의 합이므로, 두 항이 각각 수렴한다. $u_m(t)$는 $u(t)$로 약하게 수렴하고 노름도 수렴하므로 [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (2)에 의해 $\lVert u_m(t) - u(t) \rVert \to 0$이다. 또
$$
\begin{aligned}
&\int_0^T\lVert \mathsf{D}(u_m - u) \rVert^2 = \int_0^T\lVert \mathsf{D}u_m \rVert^2 \\
&\quad - 2\int_0^T\langle \mathsf{D}u_m, \mathsf{D}u \rangle + \int_0^T\lVert \mathsf{D}u \rVert^2
\end{aligned}
$$
이다. $\int_0^T\langle \mathsf{D}u_m, \mathsf{D}P_Ku \rangle = \sum_{k \le K}\lambda_k\int_0^Tc_k(u_m)c_k(u)$는 $m \to \infty$일 때 $\int_0^T\lVert \mathsf{D}P_Ku \rVert^2$으로 수렴한다. $P_Ku$를 $u$로 바꾸는 오차는 $m$과 관계없는 상수에
$$
\Bigl(\int_0^T\lVert \mathsf{D}(u - P_Ku) \rVert^2\,ds\Bigr)^{1/2}
$$
을 곱한 것 이하이고, 약하게 연속이고 소산이 유한한 함수의 (2)의 (ii)에 의해 $K \to \infty$일 때 $0$으로 수렴한다. 그러므로 가운데 적분은 $\int_0^T\lVert \mathsf{D}u \rVert^2$으로 수렴하고 전체는 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[끊어진 속도에서 시작해도 하나뿐이다]
주기 상자에서 위쪽 절반과 아래쪽 절반이 반대로 미끄러지는 속도를 생각합니다. [[leray-hopf-weak-solution|르레–호프 약한 해]]의 예에서 이 속도로 시작하는 해를 급수로 적었습니다. 처음 기울기가 무한해도 (2)에 의해 약한 해는 그것 하나입니다. 처음의 경계면이 말려 올라가는 흐름을 떠올릴 수 있지만, 점성이 있는 방정식에서 정확히 이 속도로 시작하면 그런 해는 없습니다. 말려 올라가려면 처음 속도가 조금이라도 달라야 하고, (3)은 그 차가 얼마까지 자랄 수 있는지를 말합니다.
:::

:::example[유한하지만 쓸모없는 상수]
(D)에서 (3)의 상수는 $\exp\bigl(\lVert v(0) \rVert^2/(16\nu^2)\bigr)$입니다. $\lVert v(0) \rVert = 4\nu$이면 $e \approx 2.7$이고, $\lVert v(0) \rVert = 20\nu$이면 $e^{25} \approx 7.2 \times 10^{10}$입니다. 평면에서 $\lVert v(0) \rVert/\nu$는 차원이 없는 수이고 레이놀즈 수와 같은 노릇을 합니다. 이 수가 수백이면 부등식은 아무것도 내다보게 해 주지 않습니다. 이것은 위쪽 한계이므로 차가 정말로 그만큼 자란다는 말은 아닙니다.
:::

:::counterexample[같은 계산은 3차원에서 멈춘다]
$n = 3$이면 $N(u)^4 \le c_3^2\lVert u \rVert\lVert \mathsf{D}u \rVert^3$입니다. 이제 $\lVert \mathsf{D}u(s) \rVert$가 $s^{-2/5}$처럼 움직인다고 하면
$$
\begin{gathered}
\int_0^1(s^{-2/5})^2\,ds = 5, \\
\int_0^1(s^{-2/5})^3\,ds = \infty
\end{gathered}
$$
입니다. 소산의 적분이 유한해도 1의 증명에서 쓴 함수는 적분가능하지 않을 수 있습니다. 이것은 증명이 통하지 않는다는 것을 보이는 숫자이고, 실제로 이렇게 움직이는 해가 있다는 말은 아닙니다.
:::

:::remark[3차원에서는 어떤가]
$n = 3$이고 힘이 없을 때 르레–호프 약한 해가 처음 속도만으로 정해지는지는 이 항목에서 답하지 않습니다. 2025년에 Hou, Wang, Yang 은 전체 공간 $\mathbb{R}^3$에서 같은 처음 속도를 갖는 르레–호프 약한 해가 무한히 많은 예가 있다는 컴퓨터 보조 증명을 프리프린트(arXiv:2509.25116)로 발표했습니다. 그 처음 속도는 콤팩트 집합 밖에서 $0$이고 원점을 뺀 곳에서 매끄럽습니다. 이 사이트는 그 증명을 확인하지 않았고, 유일하다는 것도 유일하지 않다는 것도 증명하지 않습니다. 그 글의 공간은 이 항목의 유계 영역이나 주기 상자가 아닙니다. 둘 가운데 하나가 더 좋은 해이면 같다는 것은 증명할 수 있습니다.
:::

## 확인 질문

:::check[(1)에서 에너지 부등식을 가정하지 않아도 되는 까닭은 무엇인가?]
평면에서는 비선형항 $b(u, u, \cdot)$의 크기의 제곱이 $c_2^2\lVert u \rVert^2\lVert \mathsf{D}u \rVert^2$ 이하이고 이것이 시각에 대해 적분가능하기 때문입니다. 그러면 계수마다의 방정식만으로 에너지의 변화를 정확히 계산할 수 있습니다.
:::

:::check[(2)의 지수에 u 의 기울기가 아니라 v 의 기울기만 있는 것은 무엇 덕분인가?]
$b(u, u, w) - b(v, v, w) = b(w, v, w)$이기 때문입니다. $w$가 실어 나르는 것이 $u$이든 $v$이든 그 차는 $b(w, w, w) = 0$입니다. 그래서 둘 가운데 기울기가 작은 쪽을 골라 쓸 수 있습니다.
:::

:::check[(4)에서 부분열을 고를 필요가 없어진 까닭은 무엇인가?]
수렴하는 부분열의 극한이 언제나 같은 해이기 때문입니다. 수렴하지 않는 번호가 무한히 많으면 그 번호들만으로 다시 부분열을 뽑을 수 있고, 그 극한이 다시 $u$여야 하므로 모순입니다.
:::
