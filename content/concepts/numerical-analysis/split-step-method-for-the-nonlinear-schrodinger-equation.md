---
title: 비선형 방정식의 분할 단계 방법
title_en: The Split-Step Method for the Nonlinear Schrödinger Equation
aliases: [비선형 슈뢰딩거 방정식의 분할 단계 방법, 분할 단계 방법의 수치 공명, 비선형 방정식의 리 분해, split-step method, split-step Fourier method for NLS, numerical resonance]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M70", "35Q55"]
level: grad
summary: "비선형 슈뢰딩거 방정식은 비선형항만 있는 부분이 점마다 정확히 풀리므로 둘로 나누어 번갈아 풀 수 있다. 원 위에서 해의 존재와 유일성을 짧게 보이고, 리 분해가 걸음의 일차로 수렴하는 것을 증명한다. 스트랭 분해의 이차는 계산으로만 본다. 상수 해 둘레에서 걸음이 크면 참해에 없는 성장이 생기는 조건을 정확히 구한다."
requires: [absolute-value, exponential-function, geometric-series, cosine-and-sine, integrals-of-real-rational-functions, modulus-of-complex-number, complex-exponential-function, bounded-linear-operator, normed-space, integral-of-a-banach-valued-function, banach-fixed-point-theorem, gronwall-inequality, mathematical-induction, matrix-product, periodic-sobolev-spaces-and-trigonometric-interpolation, strang-splitting-for-the-schrodinger-equation]
proof: full
sources:
  - ref: blanes-casas-murua-splitting-methods
    loc: "6.3절의 Nonlinear Schrödinger equations, 식 (6.37)–(6.41), p.101–102"
    checked: original
    note: "퍼텐셜과 세제곱 비선형항이 있는 직선 위의 방정식 (6.37)을 두 부분으로 나누고, 둘째 부분은 점에서의 크기가 보존되어 식 (6.41)로 풀린다고 설명한다. 이 항목의 것은 퍼텐셜이 0 이고 원 위이며 지수가 일반인 경우이다. 원 위의 해의 존재 (1), 리 분해의 오차 (3), 상수 해 둘레의 판정 (5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\kappa$는 실수, $\sigma$는 자연수이다. $\mathbf{L}^2_{\mathrm{per}}$, $\mathbf{H}^s_{\mathrm{per}}$, $\lVert \cdot \rVert_s$, $c_s$, $U_0(t)$, $\mathcal{T}_M$, $I_M$은 [[periodic-sobolev-spaces-and-trigonometric-interpolation|주기적 소볼레프 공간과 삼각다항식 보간]]의 것이고, $s > \tfrac{1}{2}$일 때 $\mathbf{H}^s_{\mathrm{per}}$의 원소를 연속함수로 본다. 원 위의 비선형 방정식
$$
i\partial_tu = -\tfrac{1}{2}\partial_x^2u + \kappa|u|^{2\sigma}u
$$
를 생각한다. $\mathsf{N}(v) = \kappa|v|^{2\sigma}v$로 쓴다. $s > \tfrac{1}{2}$, $T > 0$일 때 연속함수 $u : [0, T] \to \mathbf{H}^s_{\mathrm{per}}$가 모든 $t \in [0, T]$에서
$$
\begin{aligned}
&u(t) = U_0(t)u(0) \\
&\quad - i\int_0^tU_0(t - \tau)\mathsf{N}(u(\tau))\,d\tau
\end{aligned}
$$
를 만족하면 $u$를 $[0, T]$에서의 **$\mathbf{H}^s_{\mathrm{per}}$-해**라 한다.

**방법.** 실수 $t$와 $v \in \mathbf{H}^s_{\mathrm{per}}$에 대하여 $(\mathsf{N}_tv)(x) = \exp\bigl( -i\kappa t|v(x)|^{2\sigma} \bigr)v(x)$로 두고, $k > 0$에 대하여
$$
\begin{aligned}
\Phi_k(v) &= \mathsf{N}_k(U_0(k)v), \\
\Psi_k(v) &= \mathsf{N}_{k/2}\bigl( U_0(k)\mathsf{N}_{k/2}(v) \bigr)
\end{aligned}
$$
로 둔다. $\Phi_k$를 되풀이하는 것을 **리 분해**, $\Psi_k$를 되풀이하는 것을 **스트랭 분해**라 하고, 둘을 **분할 단계 방법**(split-step method)이라 한다. [[strang-splitting-for-the-schrodinger-equation|스트랭 분해 방법]]에서 퍼텐셜 $V$의 자리에 그때의 $\kappa|u|^{2\sigma}$을 넣은 것이다.

다음이 성립한다.

1. (**원 위의 해**) $s > \tfrac{1}{2}$이라 하자.
   - (i) $R > 0$이면 $s$, $\sigma$, $\kappa$, $R$에만 의존하는 $T > 0$이 있어, $\lVert u_0 \rVert_s \le R$인 모든 $u_0$에 $u(0) = u_0$인 $[0, T]$에서의 $\mathbf{H}^s_{\mathrm{per}}$-해가 있다.
   - (ii) 같은 구간 $[0, T]$에서의 두 $\mathbf{H}^s_{\mathrm{per}}$-해가 $t = 0$에서 같으면 둘은 같다.
   - (iii) $\mathbf{H}^s_{\mathrm{per}}$-해에서 $\lVert u(t) \rVert$는 $t$에 따라 변하지 않는다.
2. (**나눈 방정식과 보존**)
   - (i) $\mathsf{N}_t$는 $\mathbf{H}^s_{\mathrm{per}}$($s > \tfrac{1}{2}$)를 자신으로 보내고 $|\mathsf{N}_tv| = |v|$, $\mathsf{N}_{t+t'} = \mathsf{N}_t\mathsf{N}_{t'}$이다. $y(t) = \mathsf{N}_tv$는 $iy' = \mathsf{N}(y)$, $y(0) = v$를 만족한다.
   - (ii) $\lVert \Phi_k(v) \rVert = \lVert \Psi_k(v) \rVert = \lVert v \rVert$이다. $\Psi_k$는 역을 가지며 그 역은 식에서 $k$를 $-k$로 바꾼 것이다. $\kappa = 0$이면 $\Phi_k = \Psi_k = U_0(k)$이다.
   - (iii) $w \in \mathcal{T}_M$일 때 $\Psi_{k,M}(w) = I_M\bigl( \mathsf{N}_{k/2}(U_0(k)I_M(\mathsf{N}_{k/2}w)) \bigr)$로 두면 $\lVert \Psi_{k,M}(w) \rVert = \lVert w \rVert$이다.
3. (**리 분해의 오차**) $u$가 $[0, T]$에서의 $\mathbf{H}^3_{\mathrm{per}}$-해라 하자. $u_0 = u(0)$, $u_{m+1} = \Phi_k(u_m)$이면, $u$, $\kappa$, $\sigma$, $T$에만 의존하는 실수 $C$와 $k_0 > 0$이 있어 $0 < k \le k_0$이고 $mk \le T$일 때
   $$
   \lVert u_m - u(mk) \rVert_1 \le Ck
   $$
   이다.
4. (**평면파는 정확하다**) $a$가 복소수, $p$가 정수이고 $\omega = \tfrac{1}{2}p^2 + \kappa|a|^{2\sigma}$이면 $u(x, t) = a\exp(i(px - \omega t))$는 방정식을 만족하고, 모든 $m$에서 $\Phi_k^m(u(\cdot, 0)) = \Psi_k^m(u(\cdot, 0)) = u(\cdot, mk)$이다.
5. (**상수 해 둘레의 성장**) $a \ne 0$은 복소수, $\nu \ge 1$은 정수이고 $\gamma = \kappa|a|^{2\sigma}$, $g = 2\sigma\gamma k$, $\theta = \tfrac{1}{2}k\nu^2$, $\phi = \arctan\tfrac{g}{2}$라 하자.
   - (i) 실수 $\alpha$, $\beta$와 $\varepsilon$에 대하여
     $$
     \begin{aligned}
     &\tfrac{1}{a}e^{i\gamma k}\,\Psi_k(v_\varepsilon), \\
     &v_\varepsilon(x) = a \\
     &\quad + a\varepsilon(\alpha + i\beta)\cos\nu x
     \end{aligned}
     $$
     의 첫째 줄은 $\varepsilon = 0$에서 $\mathbf{H}^1_{\mathrm{per}}$의 노름으로 미분가능하고 도함수는 $(\alpha' + i\beta')\cos\nu x$이다. 여기서 $(\alpha', \beta')$은 $(\alpha, \beta)$에 행렬식이 $1$이고 대각합이 $2\cos\theta - g\sin\theta$인 실행렬 $G$를 쓴 것이다.
   - (ii) $G$가 절댓값이 $1$보다 큰 고윳값을 갖는 것은 정확히, 어떤 정수 $n$에서 $g > 0$이면 $n\pi - 2\phi < \theta < n\pi$이고 $g < 0$이면 $n\pi < \theta < n\pi + 2|\phi|$일 때이다.
   - (iii) $M \ge 1$, $\kappa > 0$이고 $\tfrac{1}{2}kM^2 + 2\arctan(\sigma\gamma k) < \pi$이면, $1 \le \nu \le M$인 모든 $\nu$에서 $G$의 거듭제곱은 유계이다.
:::

:::english
Let $\kappa$ be real and $\sigma$ a natural number. Let $\mathbf{L}^2_{\mathrm{per}}$, $\mathbf{H}^s_{\mathrm{per}}$, $\lVert \cdot \rVert_s$, $c_s$, $U_0(t)$, $\mathcal{T}_M$ and $I_M$ be as in the entry on periodic Sobolev spaces and trigonometric interpolation; for $s > \tfrac{1}{2}$ elements of $\mathbf{H}^s_{\mathrm{per}}$ are regarded as continuous functions. Consider $i\partial_tu = -\tfrac{1}{2}\partial_x^2u + \kappa|u|^{2\sigma}u$ on the circle and write $\mathsf{N}(v) = \kappa|v|^{2\sigma}v$. For $s > \tfrac{1}{2}$ and $T > 0$, a continuous $u : [0, T] \to \mathbf{H}^s_{\mathrm{per}}$ with $u(t) = U_0(t)u(0) - i\int_0^tU_0(t - \tau)\mathsf{N}(u(\tau))\,d\tau$ for all $t \in [0, T]$ is called an **$\mathbf{H}^s_{\mathrm{per}}$-solution** on $[0, T]$.

**Method.** For real $t$ and $v \in \mathbf{H}^s_{\mathrm{per}}$ let $(\mathsf{N}_tv)(x) = \exp\bigl( -i\kappa t|v(x)|^{2\sigma} \bigr)v(x)$, and for $k > 0$ let $\Phi_k(v) = \mathsf{N}_k(U_0(k)v)$ and $\Psi_k(v) = \mathsf{N}_{k/2}\bigl( U_0(k)\mathsf{N}_{k/2}(v) \bigr)$. Iterating $\Phi_k$ is the **Lie splitting**, iterating $\Psi_k$ the **Strang splitting**; both are called **split-step methods**.

The following hold.

1. (**Solutions on the circle**) Let $s > \tfrac{1}{2}$.
   - (i) For $R > 0$ there is $T > 0$ depending only on $s$, $\sigma$, $\kappa$, $R$ such that for every $u_0$ with $\lVert u_0 \rVert_s \le R$ there is an $\mathbf{H}^s_{\mathrm{per}}$-solution on $[0, T]$ with $u(0) = u_0$.
   - (ii) Two $\mathbf{H}^s_{\mathrm{per}}$-solutions on the same interval $[0, T]$ that agree at $t = 0$ are equal.
   - (iii) $\lVert u(t) \rVert$ is constant for an $\mathbf{H}^s_{\mathrm{per}}$-solution.
2. (**The split equations and conservation**)
   - (i) $\mathsf{N}_t$ maps $\mathbf{H}^s_{\mathrm{per}}$ ($s > \tfrac{1}{2}$) into itself, $|\mathsf{N}_tv| = |v|$ and $\mathsf{N}_{t+t'} = \mathsf{N}_t\mathsf{N}_{t'}$. The function $y(t) = \mathsf{N}_tv$ satisfies $iy' = \mathsf{N}(y)$, $y(0) = v$.
   - (ii) $\lVert \Phi_k(v) \rVert = \lVert \Psi_k(v) \rVert = \lVert v \rVert$. The inverse of $\Psi_k$ is obtained by replacing $k$ by $-k$. If $\kappa = 0$, then $\Phi_k = \Psi_k = U_0(k)$.
   - (iii) If $\Psi_{k,M}(w) = I_M\bigl( \mathsf{N}_{k/2}(U_0(k)I_M(\mathsf{N}_{k/2}w)) \bigr)$ for $w \in \mathcal{T}_M$, then $\lVert \Psi_{k,M}(w) \rVert = \lVert w \rVert$.
3. (**Error of Lie splitting**) Let $u$ be an $\mathbf{H}^3_{\mathrm{per}}$-solution on $[0, T]$, $u_0 = u(0)$ and $u_{m+1} = \Phi_k(u_m)$. There are real numbers $C$ and $k_0 > 0$ depending only on $u$, $\kappa$, $\sigma$, $T$ such that $\lVert u_m - u(mk) \rVert_1 \le Ck$ whenever $0 < k \le k_0$ and $mk \le T$.
4. (**Plane waves are exact**) If $a$ is complex, $p$ is an integer and $\omega = \tfrac{1}{2}p^2 + \kappa|a|^{2\sigma}$, then $u(x, t) = a\exp(i(px - \omega t))$ satisfies the equation and $\Phi_k^m(u(\cdot, 0)) = \Psi_k^m(u(\cdot, 0)) = u(\cdot, mk)$ for all $m$.
5. (**Growth about a constant solution**) Let $a \ne 0$ be complex, $\nu \ge 1$ an integer, $\gamma = \kappa|a|^{2\sigma}$, $g = 2\sigma\gamma k$, $\theta = \tfrac{1}{2}k\nu^2$ and $\phi = \arctan\tfrac{g}{2}$.
   - (i) For real $\alpha$, $\beta$ and $\varepsilon$, $\frac{1}{a}e^{i\gamma k}\,\Psi_k\bigl( a(1 + \varepsilon(\alpha + i\beta)\cos\nu x) \bigr)$ is differentiable at $\varepsilon = 0$ in the norm of $\mathbf{H}^1_{\mathrm{per}}$ with derivative $(\alpha' + i\beta')\cos\nu x$, where $(\alpha', \beta')$ is the image of $(\alpha, \beta)$ under a real matrix $G$ with determinant $1$ and trace $2\cos\theta - g\sin\theta$.
   - (ii) $G$ has an eigenvalue of absolute value greater than $1$ if and only if, for some integer $n$, $n\pi - 2\phi < \theta < n\pi$ when $g > 0$, or $n\pi < \theta < n\pi + 2|\phi|$ when $g < 0$.
   - (iii) If $M \ge 1$, $\kappa > 0$ and $\tfrac{1}{2}kM^2 + 2\arctan(\sigma\gamma k) < \pi$, then the powers of $G$ are bounded for every $\nu$ with $1 \le \nu \le M$.
:::

## 직관

빛이 유리섬유를 지날 때는 두 가지 일이 함께 일어납니다. 색마다 빠르기가 달라 펄스가 퍼지고, 빛이 센 곳일수록 위상이 더 밀립니다. 섬유를 아주 얇은 조각으로 잘라, 한 조각에서는 퍼지기만 하고 다음 조각에서는 위상만 밀리게 한다고 합시다. 조각이 얇으면 진짜 섬유와 거의 같습니다.

비선형항만 있는 방정식이 쉽게 풀리는 까닭은 크기가 변하지 않기 때문입니다. 점 하나에서 보면 $iy' = \kappa|y|^{2\sigma}y$이고 $|y|$가 그대로이므로 위상이 일정한 빠르기로 돌 뿐입니다. 그래서 [[strang-splitting-for-the-schrodinger-equation|선형인 경우]]의 프로그램에서 $V(x_j)$를 그때의 $\kappa|u_j|^{2\sigma}$으로 바꾸기만 하면 됩니다. 이어지는 반걸음끼리도 그대로 묶을 수 있습니다.

선형일 때와 다른 점이 셋 있습니다.

첫째, 오차가 커지는 빠르기를 미리 알 수 없습니다. 선형일 때는 한 걸음이 오차의 크기를 늘리지 않았습니다. 여기서는 오차가 $e^{\Lambda t}$만큼 커질 수 있고 $\Lambda$는 해의 크기에 의존합니다. (3)이 해가 $T$까지 있다는 것을 가정하는 까닭입니다.

둘째, 스트랭 분해의 차수입니다. 계산하면 이차로 보입니다. 이 항목은 그것을 증명하지 않고 아래의 표로만 보입니다. 증명한 것은 리 분해의 일차입니다.

셋째, (5)의 공명입니다. $\kappa > 0$이면 상수 해에 더한 작은 물결은 참방정식에서 일차까지 보아 자라지 않고 흔들릴 뿐입니다. 그런데 걸음이 커서 어떤 주파수의 위상이 한 걸음에 반 바퀴 가까이 돌면, 비선형항이 걸음마다 같은 박자로 그 주파수를 밀어 줍니다. 그네를 박자에 맞추어 미는 것과 같습니다. 그러면 반올림 오차만 한 잡음이 지수로 자랍니다.

## 증명

:::idea
$\mathbf{H}^s_{\mathrm{per}}$가 곱에 대하여 닫혀 있으므로 $\mathsf{N}$은 다항식처럼 다룰 수 있다. 오차는 한 걸음의 오차 $O(k^2)$과 공 안에서의 립시츠 상수 $e^{\Lambda k}$로 나누어 어림하고, 수치해가 공을 벗어나지 않는 것을 귀납으로 함께 보인다.
:::

:::hint
$\mathsf{N}_tv = \sum_j\tfrac{1}{j!}(-i\kappa t)^j|v|^{2\sigma j}v$로 펼치면 각 항은 $v$와 $\overline{v}$를 $2\sigma j + 1$번 곱한 것이다.
:::

:::hint
(5)에서 $2\cos\theta - g\sin\theta = \sqrt{4 + g^2}\cos(\theta + \phi)$이고 $\cos\phi = 2/\sqrt{4 + g^2}$이다.
:::

:::proof
$s > \tfrac{1}{2}$을 고정하고 $b = 2^{s+1}c_s$로 쓴다. 주기적 소볼레프 공간과 삼각다항식 보간 항목의 (3)의 (i)에 의해 $\lVert fh \rVert_s \le b\lVert f \rVert_s\lVert h \rVert_s$, $\lVert \overline{f} \rVert_s = \lVert f \rVert_s$이다.

**곱의 어림.** $v$, $w$의 노름이 $R$ 이하이고 $\lambda = |\kappa|(bR)^{2\sigma}$이라 하자. $j \ge 0$이면 $|v|^{2\sigma j}v$는 $v$ 또는 $\overline{v}$인 인수 $2\sigma j + 1$개의 곱이다. 인수를 하나씩 $w$의 것으로 바꾸면
$$
\begin{aligned}
&\lVert |v|^{2\sigma j}v \rVert_s \le (bR)^{2\sigma j}\lVert v \rVert_s, \\
&\lVert |v|^{2\sigma j}v - |w|^{2\sigma j}w \rVert_s \\
&\quad \le (2\sigma j + 1)(bR)^{2\sigma j}\lVert v - w \rVert_s
\end{aligned}
$$
이다. $j = 1$이면
$$
\begin{aligned}
&\lVert \mathsf{N}(v) - \mathsf{N}(w) \rVert_s \\
&\quad \le (2\sigma + 1)\lambda\lVert v - w \rVert_s
\end{aligned}
\quad (*)
$$
이다. 급수 $\sum_j\tfrac{1}{j!}(-i\kappa t)^j|v|^{2\sigma j}v$는 $\mathbf{H}^s_{\mathrm{per}}$에서 절대수렴하고, 그 합은 점마다 $\mathsf{N}_tv$와 같다. 따라서 $\mathsf{N}_tv \in \mathbf{H}^s_{\mathrm{per}}$이고
$$
\begin{aligned}
&\lVert \mathsf{N}_tv - \mathsf{N}_tw \rVert_s \\
&\ \le (1 + 2\sigma\lambda|t|)e^{\lambda|t|} \\
&\qquad \cdot \lVert v - w \rVert_s \\
&\ \le e^{(2\sigma + 1)\lambda|t|}\lVert v - w \rVert_s, \\
&\lVert \mathsf{N}_tv - v + it\mathsf{N}(v) \rVert_s \\
&\ \le \tfrac{1}{2}\lambda^2t^2e^{\lambda|t|}R
\end{aligned}
\quad (**)
$$
이다.

**(1).** (i) $\lambda$를 $R$ 대신 $2R$로 셈하고 $T = \tfrac{1}{2(2\sigma + 1)(\lambda + 1)}$로 둔다. 노름이 $2R$ 이하인 값을 갖는 연속함수 $[0, T] \to \mathbf{H}^s_{\mathrm{per}}$ 전체는 노름의 최댓값으로 잰 거리에 대하여 완비이다. 적분방정식의 오른쪽은 이 집합을 자신으로 보낸다. 노름이 $R + T\lambda \cdot 2R \le 2R$ 이하이기 때문이다. $(*)$에 의해 축소 상수는 $T(2\sigma + 1)\lambda \le \tfrac{1}{2}$이다. [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에서 해를 얻는다.
(ii) 두 해의 노름이 모두 $R$ 이하가 되게 $R$을 잡으면 차 $d$는 $\lVert d(t) \rVert_s \le (2\sigma + 1)\lambda\int_0^t\lVert d \rVert_s$를 만족하므로 [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $0$이다.
(iii) $w(t) = U_0(-t)u(t) = u(0) - i\int_0^tU_0(-\tau)\mathsf{N}(u(\tau))d\tau$는 [[integral-of-a-banach-valued-function|미분가능]]하고 $w' = -iU_0(-t)\mathsf{N}(u)$이다. $\tfrac{d}{dt}\lVert w \rVert^2 = 2\operatorname{Re}\bigl( -i\langle \mathsf{N}(u), u \rangle \bigr)$이고 $\langle \mathsf{N}(u), u \rangle = \kappa\int_0^{2\pi}|u|^{2\sigma + 2}$은 실수이므로 $0$이다. $\lVert u(t) \rVert = \lVert w(t) \rVert$이다.

**(2).** (i) 지수의 실수부가 $0$이므로 $|\mathsf{N}_tv| = |v|$이고, 그래서 $\mathsf{N}_t\mathsf{N}_{t'}v = e^{-i\kappa t|v|^{2\sigma}}e^{-i\kappa t'|v|^{2\sigma}}v$이다. $y(t) = \mathsf{N}_tv$이면 $y(t + \tau) - y(t) = \mathsf{N}_\tau y(t) - y(t)$이므로 $(**)$에서 $y' = -i\mathsf{N}(y)$이다.
(ii) $\mathsf{N}_t$는 점마다의 크기를, $U_0(k)$는 노름을 보존한다. $\mathsf{N}_{-t}$가 $\mathsf{N}_t$의 역이고 $U_0(-k)$가 $U_0(k)$의 역이다.
(iii) $I_Mg$의 노름은 점에서의 크기 $|g(x_j)|$만으로 정해지고(보간 항목의 (6)의 (ii)) $\mathsf{N}_{k/2}$는 그것을 바꾸지 않는다.

**(3).** $s = 1$로 두고 $R = 1 + \max_t\lVert u(t) \rVert_1$, $B = \max_t\lVert u(t) \rVert_3$, $\lambda = |\kappa|(4c_1R)^{2\sigma}$이라 하자. $C_1, C_2, \dots$는 $u$, $\kappa$, $\sigma$, $T$에만 의존하는 수이다. $0 < k \le T$, $(m + 1)k \le T$이고 $v = u(mk)$, $z(\tau) = U_0(\tau)v$라 하자.

*한 걸음의 오차.* 적분을 $mk$에서 나누면 $0 \le \tau \le k$에서
$$
\begin{aligned}
&u(mk + \tau) = z(\tau) \\
&\ - i\int_0^\tau U_0(\tau - r)\mathsf{N}(u(mk + r))\,dr
\end{aligned}
$$
이므로 $\lVert u(mk + \tau) - z(\tau) \rVert_1 \le \lambda R\tau$이다. 이것과 $(*)$에 의해 $F(\tau) = U_0(k - \tau)\mathsf{N}(z(\tau))$로 두면
$$
\begin{aligned}
&u(mk + k) = z(k) - i\int_0^kF + \rho_1, \\
&\lVert \rho_1 \rVert_1 \le C_1k^2
\end{aligned}
$$
이다. $v \in \mathbf{H}^3_{\mathrm{per}}$이므로 $z$는 $\mathbf{H}^1_{\mathrm{per}}$의 노름으로 미분가능하고 $z' = \tfrac{i}{2}\mathsf{D}^2z$, $\lVert z' \rVert_1 \le \tfrac{1}{2}B$이다. $q(\tau) = \mathsf{N}(z(\tau))$는 $z$와 $\overline{z}$의 곱이므로 곱의 미분으로 미분가능하고 $\lVert q' \rVert_1 \le \tfrac{1}{2}(2\sigma + 1)\lambda B$이다. 또 $s = 3$일 때의 곱의 어림으로 $q$는 $\mathbf{H}^3_{\mathrm{per}}$의 값을 갖는 연속함수이고 $\lVert q \rVert_3 \le C_2$이다. 따라서
$$
\begin{aligned}
&F'(\tau) \\
&= U_0(k - \tau)\Bigl( q'(\tau) - \frac{i}{2}\mathsf{D}^2q(\tau) \Bigr)
\end{aligned}
$$
이고 이것은 $\mathbf{H}^1_{\mathrm{per}}$의 값을 갖는 연속함수이며 노름이 $C_3$ 이하이다. 그러므로 $\lVert kF(k) - \int_0^kF \rVert_1 \le \tfrac{1}{2}C_3k^2$이다. $F(k) = \mathsf{N}(z(k))$이고 $\Phi_k(v) = \mathsf{N}_k(z(k))$이므로 $(**)$의 둘째 식과 합치면
$$
\begin{aligned}
&\lVert \Phi_k(u(mk)) - u((m + 1)k) \rVert_1 \\
&\quad \le C_4k^2
\end{aligned}
$$
이다.

*더하기.* $\Lambda = (2\sigma + 1)\lambda$라 하고 $C = C_4Te^{\Lambda T}$, $k_0 = \min\{T, 1/(C + 1)\}$로 둔다. $k \le k_0$이면 $mk \le T$인 모든 $m$에서 $\lVert u_m - u(mk) \rVert_1 \le C_4k^2\sum_{j=0}^{m-1}e^{\Lambda jk}$임을 귀납으로 보인다. $m = 0$이면 양쪽이 $0$이다. $m$에서 성립하면 오른쪽은 $C_4k \cdot mk \cdot e^{\Lambda T} \le Ck \le 1$ 이하이므로 $\lVert u_m \rVert_1 \le R$이다. $U_0(k)$는 노름을 보존하므로 $(**)$의 첫 식에 의해
$$
\begin{aligned}
&\lVert \Phi_k(u_m) - \Phi_k(u(mk)) \rVert_1 \\
&\quad \le e^{\Lambda k}\lVert u_m - u(mk) \rVert_1
\end{aligned}
$$
이고, 한 걸음의 오차를 더하면 $m + 1$에서도 성립한다.

**(4).** $v = a\exp(ipx)$이면 $|v| = |a|$이므로 $\mathsf{N}_t$는 $\exp(-i\kappa|a|^{2\sigma}t)$를, $U_0(k)$는 $\exp(-\tfrac{i}{2}p^2k)$를 곱한다. 한 걸음에 곱해지는 수는 두 방법 모두 $\exp(-i\omega k)$이다. 방정식은 넣어서 확인한다.

**(5).** (i) 상수 $c$의 절댓값이 $|a|$이고 $\delta \in \mathbf{H}^1_{\mathrm{per}}$의 노름이 $1$ 이하라 하자. $r(\delta)$로 노름이 $\lVert \delta \rVert_1^2$의 상수배 이하인 원소를 나타낸다(나올 때마다 다를 수 있다). $|1 + \delta|^{2\sigma} = (1 + \delta)^\sigma(1 + \overline{\delta})^\sigma = 1 + 2\sigma\operatorname{Re}\delta + r(\delta)$이고 지수함수의 급수를 쓰면
$$
\begin{aligned}
&\mathsf{N}_t(c(1 + \delta)) \\
&= ce^{-i\gamma t}\bigl( 1 + \delta - 2i\sigma\gamma t\operatorname{Re}\delta + r(\delta) \bigr)
\end{aligned}
$$
이다. $U_0(k)$는 상수를 그대로 두고 $\cos\nu x$에 $e^{-i\theta}$를 곱한다. 따라서 $t = \tfrac{k}{2}$로 두고 세 단계를 이으면 도함수가 있고, $(\alpha, \beta)$에는 차례로
$$
\begin{gathered}
S = \begin{pmatrix} 1 & 0 \\ -\tfrac{g}{2} & 1 \end{pmatrix}, \\
Q = \begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix}, \\
S
\end{gathered}
$$
가 쓰인다. 곱해진 상수의 위상은 $e^{-i\gamma k}$이다. $G = SQS$의 행렬식은 $1$이고, 대각합은 $QS^2$의 대각합이므로 $2\cos\theta - g\sin\theta$이다.
(ii) 두 고윳값은 곱이 $1$이고 합이 실수 $\operatorname{tr}G$이다. $|\operatorname{tr}G| > 2$이면 서로 다른 실수이고 하나의 절댓값이 $1$보다 크다. $|\operatorname{tr}G| \le 2$이면 서로 켤레이거나 같고 절댓값이 $1$이다. $\operatorname{tr}G = \sqrt{4 + g^2}\cos(\theta + \phi)$이고 $\cos\phi = 2/\sqrt{4 + g^2}$이므로 조건은 $|\cos(\theta + \phi)| > \cos\phi$이다. $|\phi| < \tfrac{\pi}{2}$이므로 이것은 어떤 정수 $n$에서 $n\pi - |\phi| < \theta + \phi < n\pi + |\phi|$인 것과 같다. $\phi$의 부호에 따라 적으면 (ii)이다.
(iii) $\phi = \arctan(\sigma\gamma k) > 0$이고 $0 < \theta \le \tfrac{1}{2}kM^2 < \pi - 2\phi$이므로 $\phi < \theta + \phi < \pi - \phi$이고 $|\operatorname{tr}G| < 2$이다. 그때 두 고윳값은 절댓값이 $1$이고 서로 다르므로 $G$는 복소수 위에서 대각화되고 거듭제곱은 유계이다.
:::

## 예시와 반례

:::example[두 분해의 오차와 에너지]
$\sigma = 1$, $\kappa = 1$, $u_0(x) = 1 + \tfrac{1}{2}\cos x$이고 $t = 1$까지 갑니다. 오차는 $\lVert \cdot \rVert_1$로 쟀고, 참해 대신 걸음을 훨씬 작게 한 계산을 썼습니다. 에너지는 $\tfrac{1}{2}\lVert \mathsf{D}u \rVert^2 + \tfrac{1}{2}\kappa\int|u|^4$이고, 표에는 처음 값과의 차를 적습니다.

| $k$ | 리 분해의 오차 | 스트랭 분해의 오차 | 스트랭 분해의 에너지 차 |
|---|---|---|---|
| $1/8$ | $1.67 \times 10^{-1}$ | $1.06 \times 10^{-2}$ | $-9.3 \times 10^{-3}$ |
| $1/16$ | $8.35 \times 10^{-2}$ | $2.56 \times 10^{-3}$ | $-2.3 \times 10^{-3}$ |
| $1/32$ | $4.18 \times 10^{-2}$ | $6.36 \times 10^{-4}$ | $-5.8 \times 10^{-4}$ |
| $1/64$ | $2.09 \times 10^{-2}$ | $1.59 \times 10^{-4}$ | $-1.5 \times 10^{-4}$ |

리 분해는 (3)대로 일차이고, 스트랭 분해는 걸음을 반으로 줄일 때 오차가 $4$분의 $1$쯤 됩니다. 이차라는 것은 이 계산에서 본 것이며 증명한 것이 아닙니다. 제곱합은 $10^{-14}$까지 보존되지만 에너지는 정확히 보존되지 않습니다.
:::

:::example[모이는 쪽의 비선형항]
위의 문제에서 $\kappa$만 $-1$로 바꿉니다. 스트랭 분해의 오차는 $k = 1/8$, $1/16$, $1/32$, $1/64$에서 차례로 $0.537$, $0.173$, $0.0458$, $0.0116$입니다. 같은 걸음에서 $\kappa = 1$일 때보다 수십 배 크고, 비는 $3.11$, $3.77$, $3.94$로 천천히 $4$에 가까워집니다. 이 해에서는 봉우리가 높아지고 작은 차이가 빨리 커지기 때문입니다. 걸음이 충분히 작아지기 전에는 차수를 재도 이론의 값이 나오지 않습니다.
:::

:::example[솔리톤으로 시험하기]
$\sigma = 1$, $\kappa = -1$이면 $u(x, t) = \dfrac{e^{it/2}}{\cosh x}$는 직선 위의 방정식의 해입니다. 길이가 $40$인 구간을 원으로 보고 점 $512$개로 $t = 1$까지 계산합니다. 스트랭 분해의 오차는 $k = 1/10$, $1/20$, $1/40$, $1/80$에서 $1.82 \times 10^{-3}$, $4.55 \times 10^{-4}$, $1.14 \times 10^{-4}$, $2.84 \times 10^{-5}$이고 비는 모두 $4.00$입니다. 정확한 해를 아는 문제로 프로그램을 먼저 시험하는 것이 좋습니다.
:::

:::counterexample[걸음이 만든 성장]
$\sigma = 1$, $\kappa = 1$이고 처음 값이 $1 + 10^{-6}\cos 25x$라 합시다. 참방정식을 상수 해 둘레에서 일차까지 보면 이 작은 물결은 자라지 않습니다. 점 $65$개, 곧 $M = 32$로 스트랭 분해를 씁니다.

$k = 0.01$이면 $\nu = 25$에서 $\theta = 3.125$이고 $\pi - 2\phi \approx 3.1216$이므로 (5)의 (ii)의 띠에 듭니다. $\operatorname{tr}G = -2.00006$이고 큰 고윳값의 절댓값은 $1.00755$입니다. 주파수 $25$의 계수의 크기는 다음과 같이 자랍니다.

| $t$ | $0$ | $2.5$ | $5$ | $7.5$ | $10$ |
|---|---|---|---|---|---|
| 크기 | $5.0 \times 10^{-7}$ | $1.8 \times 10^{-6}$ | $1.2 \times 10^{-5}$ | $7.7 \times 10^{-5}$ | $5.1 \times 10^{-4}$ |

천 걸음 만에 천 배가 되었습니다. $k = 0.006$이면 $\tfrac{1}{2}kM^2 + 2\arctan k = 3.084 < \pi$이므로 (iii)에 의해 그런 주파수가 없고, 계산에서도 크기가 $5.0 \times 10^{-7}$에 머뭅니다. 점을 늘릴 때는 걸음도 $M^{-2}$에 비례해 줄여야 이 조건이 지켜집니다. (5)는 상수 해 둘레에서 일차까지만 본 것이므로, 다른 해에서 무슨 일이 생기는지는 말해 주지 않습니다.
:::

## 확인 질문

:::check[$\kappa < 0$일 때 (5)의 (ii)에서 $n = 0$인 띠도 걸음이 만든 가짜 성장인가?]
아닙니다. 참방정식을 상수 해 둘레에서 일차까지 보면 $\cos\nu x$의 계수는 $\alpha' = \tfrac{1}{2}\nu^2\beta$, $\beta' = -(\tfrac{1}{2}\nu^2 + 2\sigma\gamma)\alpha$를 만족합니다. $\gamma < 0$이고 $\nu^2 < 4\sigma|\gamma|$이면 이 해는 지수로 자랍니다. 곧 $\theta < |g|$일 때입니다. $k$가 작으면 $n = 0$인 띠 $0 < \theta < 2\arctan\tfrac{|g|}{2}$가 거의 같은 범위입니다. $n \ge 1$인 띠가 걸음이 만든 것입니다.
:::

:::check[해가 유한한 시각에 폭발하는 방정식에서 분할 단계 방법을 폭발 시각 너머로 계속 돌리면 어떻게 되는가?]
프로그램은 멈추지 않습니다. (2)의 (iii)에 의해 제곱합이 늘 같고 점의 수가 유한하므로 값은 모두 유계입니다. 그러나 그 값은 아무 해의 어림도 아닙니다. (3)은 해가 $T$까지 있을 때만 말합니다. 걸음과 점의 수를 바꾸어도 봉우리의 높이가 그대로인지, 에너지가 얼마나 어긋나는지를 보아야 합니다.
:::
