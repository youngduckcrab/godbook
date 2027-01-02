---
title: 프레넬 근사와 프라운호퍼 근사
title_en: The Fresnel and Fraunhofer Approximations
aliases: [근축 근사, 프레넬 회절, 프라운호퍼 회절, 곧은 모서리의 회절, 에어리 원반, Fresnel diffraction, Fraunhofer diffraction, paraxial approximation, Airy disc]
kind: method
field: partial-differential-equations
msc: ["35J05", "78A45", "41A60"]
level: grad
summary: 구멍을 지난 파동의 적분을 축 가까이에서 간단한 적분으로 바꾸는 두 단계의 근사이다. 단계마다 오차를 상수가 드러난 부등식으로 누르고, 둥근 구멍의 축 위와 먼 곳의 무늬, 네모난 구멍, 곧은 모서리의 그림자에서 밝기를 계산한다. 구멍 바로 앞이나 넓은 각에서 쓸 수 없는 까닭도 본다.
requires: [complex-valued-integrals-over-open-sets, rayleigh-sommerfeld-diffraction-formula, zeros-of-bessel-functions, parameter-integrals-over-open-sets, bessel-generating-function, integrals-of-bessel-functions, oscillatory-integral-with-an-endpoint-singularity, fundamental-theorem-for-complex-valued-functions]
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "6절 식 (46)–(49) pp.10–11, 식 (53)–(54) pp.12–13, 부록 F pp.33–34"
    checked: original
    note: "비스듬히 들어오는 평면파가 곧은 모서리를 지날 때 거리를 이차식으로 바꾸어 프레넬 적분 F 를 얻고(식 (48), (49)), 그림자의 경계에서 진폭이 1/2 이라고 적는다. (5)는 수직으로 들어올 때의 그것이고, 예시 '곧은 모서리의 그림자'는 그림자의 경계에서 밝기가 0.25 인 그림 3(p.11)과 같은 대상이다. 둥근 구멍에서 J₁ 이 나오는 것은 식 (54), 프레넬 적분을 부분적분으로 펼치는 것은 부록 F 에 있다. 출처는 전자기장을 다루고 오차를 부등식으로 적지 않는다. (1)–(4)의 오차와 (5)의 극한의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 3$, $k > 0$이고 $\lambda = 2\pi/k$는 파장이다. $x \in \mathbb{R}^3$을 $(x', z)$로 쓰고 $z > 0$이라 한다. $g : \mathbb{R}^2 \to \mathbb{C}$는 유계이고 [[complex-valued-integrals-over-open-sets|상자마다 적분가능]]하며 $\lVert y \rVert > \rho$에서 $0$이고($\rho > 0$), $u$는 $g$로 만든 [[rayleigh-sommerfeld-diffraction-formula|레일리–조머펠트 회절 공식]]의 (1)의 함수이다. $N = \int_{\mathbb{R}^2}|g|$로 쓴다.
$$
\begin{aligned}
&u_{\mathrm{F}}(x', z) = \frac{k}{2\pi iz}\,e^{ikz} \\
&\quad \cdot \int_{\mathbb{R}^2}e^{ik\lVert x' - y \rVert^2/(2z)}g(y)\,dy
\end{aligned}
$$
를 **프레넬 근사**(Fresnel approximation)라 하고
$$
\begin{aligned}
&u_{\mathrm{Fr}}(x', z) \\
&\ = \frac{k}{2\pi iz}\,e^{ikz + ik\lVert x' \rVert^2/(2z)} \\
&\quad \cdot \int_{\mathbb{R}^2}e^{-ik\langle x', y \rangle/z}g(y)\,dy
\end{aligned}
$$
를 **프라운호퍼 근사**(Fraunhofer approximation)라 한다. 쓰는 절차는 다음과 같다.

- **쓸 수 있는 때.** $P > 0$을 $g(y) \ne 0$인 모든 $y$에서 $\lVert x' - y \rVert \le P$인 수라 하자. $kz$가 크고, $P$가 $z$보다 훨씬 작고, $\frac{kP^4}{8z^3}$이 $1$보다 훨씬 작으면 프레넬 근사를 쓴다((1)). 여기에 더해 $\frac{k\rho^2}{2z}$이 $1$보다 훨씬 작으면 프라운호퍼 근사를 쓴다((4)).
- **첫째 단계.** $x'$과 구멍의 자리에서 $P$를 정하고 위의 세 수를 계산한다.
- **둘째 단계.** 지수의 거리 $s = \sqrt{z^2 + \lVert x' - y \rVert^2}$을 $z + \frac{\lVert x' - y \rVert^2}{2z}$으로, 나머지 인수의 $s$를 $z$로 바꾼다. 이것이 $u_{\mathrm{F}}$이다.
- **셋째 단계.** $\frac{k\rho^2}{2z}$도 작으면 $\lVert x' - y \rVert^2$에서 $\lVert y \rVert^2$을 버린다. 이것이 $u_{\mathrm{Fr}}$이다.
- **넷째 단계.** (1)과 (4)로 오차를 누른다.
- **안 되는 때.** 구멍 바로 앞, 축에서 크게 벌어진 방향. 구멍이 파장만 하면 구멍 위의 값 $g$부터 알 수 없다.

다음이 성립한다.

1. (**프레넬 근사의 오차**) 위의 $P$에 대하여 모든 $z > 0$에서
   $$
   \begin{aligned}
   &|u(x', z) - u_{\mathrm{F}}(x', z)| \\
   &\ \le \frac{kN}{2\pi z}\Bigl(\frac{1}{kz} + \frac{P^2}{z^2} + \frac{kP^4}{8z^3}\Bigr)
   \end{aligned}
   $$
   이다.
2. (**한쪽으로 나아가는 방정식**) $u_{\mathrm{F}}$는 $z > 0$에서 매끄럽고, $\operatorname{lap}_{x'}$을 $x'$의 두 변수에 대한 라플라시안이라 하면
   $$
   \partial_zu_{\mathrm{F}} = ik\,u_{\mathrm{F}} + \frac{i}{2k}\operatorname{lap}_{x'}u_{\mathrm{F}}
   $$
   이다.
3. (**둥근 구멍의 축 위**) $a > 0$이고 $\lVert y \rVert < a$에서 $g = 1$, 그 밖에서 $g = 0$이면
   $$
   \begin{aligned}
   u_{\mathrm{F}}(0, z) &= e^{ikz}\bigl(1 - e^{ika^2/(2z)}\bigr), \\
   |u_{\mathrm{F}}(0, z)|^2 &= 4\sin^2\Bigl(\frac{ka^2}{4z}\Bigr)
   \end{aligned}
   $$
   이다. $u_{\mathrm{F}}(0, z) = 0$인 것은 정확히 어떤 자연수 $m$에 대하여 $z = \dfrac{a^2}{2m\lambda}$일 때이다. $u(0, z)$는 어느 $z > 0$에서도 $0$이 아니다.
4. (**프라운호퍼 근사의 오차와 무늬**) 모든 $z > 0$에서
   $$
   \begin{aligned}
   &|u_{\mathrm{F}}(x', z) - u_{\mathrm{Fr}}(x', z)| \\
   &\quad \le \frac{kN}{2\pi z} \cdot \frac{k\rho^2}{2z}
   \end{aligned}
   $$
   이다.
   - (i) (3)의 $g$이면 $x' \ne 0$, $\kappa = \dfrac{ka\lVert x' \rVert}{z}$일 때
     $$
     |u_{\mathrm{Fr}}(x', z)| = \frac{ka^2}{z}\Bigl|\frac{\operatorname{J}_1(\kappa)}{\kappa}\Bigr|
     $$
     이다. $\operatorname{J}_1$의 [[zeros-of-bessel-functions|첫 양의 영점]]을 $j_{1,1}$이라 하면, $u_{\mathrm{Fr}}$가 $0$이 되는 가장 작은 $\lVert x' \rVert$은
     $$
     \frac{\lVert x' \rVert}{z} = \frac{j_{1,1}}{\pi} \cdot \frac{\lambda}{2a}
     $$
     로 정해지고 $1.219 < \frac{j_{1,1}}{\pi} < 1.223$이다.
   - (ii) $b_1, b_2 > 0$이고 $|y_1| < b_1$, $|y_2| < b_2$에서 $g = 1$, 그 밖에서 $g = 0$이면, $x_1x_2 \ne 0$일 때
     $$
     \begin{aligned}
     &|u_{\mathrm{Fr}}(x', z)| \\
     &\ = \frac{2z}{\pi k}\Bigl|\frac{\sin(kb_1x_1/z)}{x_1} \\
     &\qquad \cdot \frac{\sin(kb_2x_2/z)}{x_2}\Bigr|
     \end{aligned}
     $$
     이다.
5. (**프레넬 적분과 곧은 모서리**) 실수 $\tau$에 대하여
   $$
   \mathfrak{F}(\tau) = \int_\tau^\infty e^{it^2}\,dt
   $$
   로 둔다.
   - (i) 이 이상적분은 수렴하고 $\mathfrak{F}'(\tau) = -e^{i\tau^2}$이다. $\mathfrak{F}(0) = \frac{\sqrt\pi}{2}e^{i\pi/4}$, $\mathfrak{F}(\tau) + \mathfrak{F}(-\tau) = \sqrt\pi\,e^{i\pi/4}$이고 모든 $\tau$에서 $|\mathfrak{F}(\tau)| \le 4$이다. $\tau > 0$이면
     $$
     \begin{aligned}
     &|\mathfrak{F}(\tau)| \le \frac1\tau, \\
     &\Bigl|\mathfrak{F}(\tau) - \frac{ie^{i\tau^2}}{2\tau}\Bigr| \le \frac{1}{2\tau^3}
     \end{aligned}
     $$
     이다.
   - (ii) $L > 0$이고 $0 < y_1 < L$, $|y_2| < L$에서 $g_L = 1$, 그 밖에서 $g_L = 0$이라 하자. $x'$과 $z$를 고정하고 $w = x_1\sqrt{\dfrac{k}{2z}}$로 두면, $L \to \infty$일 때 $g_L$의 프레넬 근사의 값은
     $$
     e^{ikz}\,\frac{e^{-i\pi/4}}{\sqrt\pi}\,\mathfrak{F}(-w)
     $$
     로 간다. 이 값의 절댓값의 제곱을 $I(w)$라 하면 $I(0) = \frac14$, $w \to \infty$일 때 $I(w) \to 1$, $w < 0$일 때 $I(w) \le \dfrac{1}{\pi w^2}$이다. 이것은 프레넬 근사의 값의 극한이다. $L \to \infty$이면 (1)의 오른쪽도 $\infty$로 가므로, (1)은 이 극한과 무한한 모서리를 지난 파동의 차에 대하여 아무것도 말하지 않는다.
:::

:::english
Let $n = 3$, $k > 0$, and let $\lambda = 2\pi/k$ be the wavelength. Write $x \in \mathbb{R}^3$ as $(x', z)$ with $z > 0$. Let $g : \mathbb{R}^2 \to \mathbb{C}$ be bounded, integrable on boxes and $0$ for $\lVert y \rVert > \rho$ ($\rho > 0$), and let $u$ be the function in (1) of the Rayleigh–Sommerfeld diffraction formula built from $g$. Write $N = \int_{\mathbb{R}^2}|g|$. We call
$$
\begin{aligned}
&u_{\mathrm{F}}(x', z) = \frac{k}{2\pi iz}\,e^{ikz} \\
&\quad \cdot \int_{\mathbb{R}^2}e^{ik\lVert x' - y \rVert^2/(2z)}g(y)\,dy
\end{aligned}
$$
the **Fresnel approximation** and
$$
\begin{aligned}
&u_{\mathrm{Fr}}(x', z) \\
&\ = \frac{k}{2\pi iz}\,e^{ikz + ik\lVert x' \rVert^2/(2z)} \\
&\quad \cdot \int_{\mathbb{R}^2}e^{-ik\langle x', y \rangle/z}g(y)\,dy
\end{aligned}
$$
the **Fraunhofer approximation**. They are used as follows.

- **When it applies.** Let $P > 0$ be such that $\lVert x' - y \rVert \le P$ for all $y$ with $g(y) \ne 0$. If $kz$ is large, $P$ is much smaller than $z$, and $\frac{kP^4}{8z^3}$ is much smaller than $1$, use the Fresnel approximation (see (1)). If in addition $\frac{k\rho^2}{2z}$ is much smaller than $1$, use the Fraunhofer approximation (see (4)).
- **First step.** Determine $P$ from $x'$ and the position of the hole, and compute the three numbers above.
- **Second step.** Replace the distance $s = \sqrt{z^2 + \lVert x' - y \rVert^2}$ in the exponent by $z + \frac{\lVert x' - y \rVert^2}{2z}$, and $s$ in the other factors by $z$. This is $u_{\mathrm{F}}$.
- **Third step.** If $\frac{k\rho^2}{2z}$ is small too, drop $\lVert y \rVert^2$ from $\lVert x' - y \rVert^2$. This is $u_{\mathrm{Fr}}$.
- **Fourth step.** Bound the error by (1) and (4).
- **When it fails.** Right in front of the hole, and in directions far from the axis. If the hole is about as small as the wavelength, already the values $g$ on the hole are not known.

The following hold.

1. (**Error of the Fresnel approximation**) With $P$ as above, for all $z > 0$
   $$
   \begin{aligned}
   &|u(x', z) - u_{\mathrm{F}}(x', z)| \\
   &\ \le \frac{kN}{2\pi z}\Bigl(\frac{1}{kz} + \frac{P^2}{z^2} + \frac{kP^4}{8z^3}\Bigr) .
   \end{aligned}
   $$
2. (**An equation that advances in one direction**) $u_{\mathrm{F}}$ is smooth for $z > 0$, and with $\operatorname{lap}_{x'}$ the Laplacian in the two variables of $x'$
   $$
   \partial_zu_{\mathrm{F}} = ik\,u_{\mathrm{F}} + \frac{i}{2k}\operatorname{lap}_{x'}u_{\mathrm{F}} .
   $$
3. (**On the axis of a circular hole**) Let $a > 0$, $g = 1$ for $\lVert y \rVert < a$ and $g = 0$ elsewhere. Then
   $$
   \begin{aligned}
   u_{\mathrm{F}}(0, z) &= e^{ikz}\bigl(1 - e^{ika^2/(2z)}\bigr), \\
   |u_{\mathrm{F}}(0, z)|^2 &= 4\sin^2\Bigl(\frac{ka^2}{4z}\Bigr) .
   \end{aligned}
   $$
   We have $u_{\mathrm{F}}(0, z) = 0$ exactly when $z = \dfrac{a^2}{2m\lambda}$ for some natural number $m$. The value $u(0, z)$ is not $0$ for any $z > 0$.
4. (**Error and pattern of the Fraunhofer approximation**) For all $z > 0$
   $$
   \begin{aligned}
   &|u_{\mathrm{F}}(x', z) - u_{\mathrm{Fr}}(x', z)| \\
   &\quad \le \frac{kN}{2\pi z} \cdot \frac{k\rho^2}{2z} .
   \end{aligned}
   $$
   - (i) For the $g$ of (3), $x' \ne 0$ and $\kappa = \dfrac{ka\lVert x' \rVert}{z}$,
     $$
     |u_{\mathrm{Fr}}(x', z)| = \frac{ka^2}{z}\Bigl|\frac{\operatorname{J}_1(\kappa)}{\kappa}\Bigr| .
     $$
     Let $j_{1,1}$ be the first positive zero of $\operatorname{J}_1$. The smallest $\lVert x' \rVert$ at which $u_{\mathrm{Fr}}$ is $0$ is given by
     $$
     \frac{\lVert x' \rVert}{z} = \frac{j_{1,1}}{\pi} \cdot \frac{\lambda}{2a} ,
     $$
     and $1.219 < \frac{j_{1,1}}{\pi} < 1.223$.
   - (ii) Let $b_1, b_2 > 0$, $g = 1$ for $|y_1| < b_1$, $|y_2| < b_2$ and $g = 0$ elsewhere. For $x_1x_2 \ne 0$
     $$
     \begin{aligned}
     &|u_{\mathrm{Fr}}(x', z)| \\
     &\ = \frac{2z}{\pi k}\Bigl|\frac{\sin(kb_1x_1/z)}{x_1} \\
     &\qquad \cdot \frac{\sin(kb_2x_2/z)}{x_2}\Bigr| .
     \end{aligned}
     $$
5. (**Fresnel integral and a straight edge**) For real $\tau$ put
   $$
   \mathfrak{F}(\tau) = \int_\tau^\infty e^{it^2}\,dt .
   $$
   - (i) This improper integral converges and $\mathfrak{F}'(\tau) = -e^{i\tau^2}$. We have $\mathfrak{F}(0) = \frac{\sqrt\pi}{2}e^{i\pi/4}$, $\mathfrak{F}(\tau) + \mathfrak{F}(-\tau) = \sqrt\pi\,e^{i\pi/4}$, and $|\mathfrak{F}(\tau)| \le 4$ for all $\tau$. For $\tau > 0$
     $$
     \begin{aligned}
     &|\mathfrak{F}(\tau)| \le \frac1\tau, \\
     &\Bigl|\mathfrak{F}(\tau) - \frac{ie^{i\tau^2}}{2\tau}\Bigr| \le \frac{1}{2\tau^3} .
     \end{aligned}
     $$
   - (ii) Let $L > 0$, $g_L = 1$ for $0 < y_1 < L$, $|y_2| < L$ and $g_L = 0$ elsewhere. Fix $x'$ and $z$ and put $w = x_1\sqrt{\dfrac{k}{2z}}$. As $L \to \infty$ the value of the Fresnel approximation for $g_L$ tends to
     $$
     e^{ikz}\,\frac{e^{-i\pi/4}}{\sqrt\pi}\,\mathfrak{F}(-w) .
     $$
     Let $I(w)$ be the square of its absolute value. Then $I(0) = \frac14$, $I(w) \to 1$ as $w \to \infty$, and $I(w) \le \dfrac{1}{\pi w^2}$ for $w < 0$. This is a limit of values of the Fresnel approximation. As $L \to \infty$ the right-hand side of (1) tends to $\infty$ as well, so (1) says nothing about the difference between this limit and a wave that has passed an infinite edge.
:::

## 직관

구멍에서 멀리 떨어져 축 가까이에 서 있으면 구멍의 모든 점이 거의 같은 거리에 있습니다. 물결이 약해지는 정도는 거의 같으므로 그 인수의 $s$는 $z$로 바꾸어도 됩니다. 그러나 위상은 다릅니다. 거리가 파장의 절반만 달라도 물결의 마루와 골이 바뀌므로, 위상에서는 거리를 훨씬 정확하게 적어야 합니다. 그래서 위상에는 이차항까지 남깁니다.

이차항은 구멍의 한가운데에서 온 물결과 가장자리에서 온 물결의 늦고 빠름을 잽니다. 가운데에서 가장자리로 가며 위상이 여러 번 돌면 구멍의 부분들이 서로 지우고 돕는 것이 복잡하게 섞입니다. 이것이 프레넬의 무늬입니다. 더 멀리 가면 구멍의 크기 때문에 생기는 이차항이 사라지고 기울기만 남습니다. 그러면 무늬는 구멍의 모양을 푸리에 변환한 것이 되고, 더 멀리 가도 모양은 그대로인 채 퍼지기만 합니다. 이것이 프라운호퍼의 무늬입니다.

두 영역을 가르는 거리는 $a^2/\lambda$의 크기입니다. 반지름 $1\ \mathrm{mm}$인 구멍을 파장 $500\ \mathrm{nm}$인 빛으로 비추면 $a^2/\lambda = 2\ \mathrm{m}$입니다. 프라운호퍼 근사는 이것보다 훨씬 먼 곳에서 씁니다.

그림자의 경계에서는 밝기가 갑자기 바뀌지 않습니다. 경계가 번지는 너비는 $\sqrt{\lambda z}$의 크기입니다. 물체에서 멀어질수록 그림자가 흐려지지만, 멀어지는 거리만큼 빠르게 흐려지지는 않습니다.

:::figure{name="fresnel-and-fraunhofer-approximations" alt="위 그림은 둥근 구멍의 축 위의 세기를 거리의 로그 눈금으로 그린 것이다. 정확한 값과 프레넬 근사는 0과 4 사이를 오르내리다가 마지막 봉우리를 지나 함께 줄어들고, 구멍 가까이에서는 서로 어긋난다. 프라운호퍼 근사는 먼 곳에서만 둘과 겹친다. 아래 그림에서 두 값의 차는 언제나 어림의 곡선보다 아래에 있다."}
반지름이 $a$인 둥근 구멍의 축 위입니다. 정확한 $u(0, z)$는 레일리–조머펠트 회절 공식의 (3), 프레넬 근사는 (3)의 식입니다. $z$를 키우면 먼저 프레넬 근사가, 더 멀리에서 프라운호퍼 근사가 맞아 갑니다. 처음의 $ka = 60$, $\frac za = 4.8$은 프레넬 근사의 마지막 어두운 점($m = 1$) 가까이이고, 정확한 값도 작지만 $0$은 아닙니다. 아래의 초록 선은 (1)의 오른쪽에 $P = a$, $N = \pi a^2$을 넣은 것입니다.
:::

## 왜 올바른가

**(1) 프레넬 근사의 오차.** $p = \lVert x' - y \rVert$, $s = \sqrt{z^2 + p^2}$이라 합시다. 두 적분의 핵은
$$
\begin{aligned}
&\frac{1}{2\pi}\cdot\frac{z}{s^2}\Bigl(\frac1s - ik\Bigr)e^{iks}, \\
&\frac{1}{2\pi}\cdot\frac{-ik}{z}\,e^{ikz + ikp^2/(2z)}
\end{aligned}
$$
입니다. 차를 세 부분으로 나눕니다. 첫째, $\frac{z}{s^3} \le \frac{1}{z^2}$입니다. 둘째,
$$
\begin{aligned}
k\Bigl(\frac1z - \frac{z}{s^2}\Bigr) &= \frac{kp^2}{zs^2} \\
&\le \frac{kp^2}{z^3}
\end{aligned}
$$
입니다. 셋째, $t \ge 0$이면 $1 + \frac t2 - \frac{t^2}{8} \le \sqrt{1 + t} \le 1 + \frac t2$이므로 $t = \frac{p^2}{z^2}$으로 두면
$$
0 \le z + \frac{p^2}{2z} - s \le \frac{p^4}{8z^3}
$$
이고, $|e^{i\alpha} - e^{i\beta}| \le |\alpha - \beta|$에 의해 위상을 바꾼 오차는 $\frac kz \cdot \frac{kp^4}{8z^3}$ 이하입니다. $p \le P$를 쓰고 $|g|$를 곱하여 적분하면 됩니다.

왼쪽 부등식은 $\frac{d}{dt}$로 확인합니다. $t = 0$에서 양쪽이 같고, $t \le 2$이면 왼쪽의 도함수 $\frac12 - \frac t4$의 제곱에 $1 + t$를 곱한 것이 $\frac14 - \frac{3t^2}{16} + \frac{t^3}{16} \le \frac14$이므로 $\frac12 - \frac t4 \le \frac{1}{2\sqrt{1 + t}}$입니다. $t > 2$이면 왼쪽의 도함수가 음수입니다.

**(2) 방정식.** $K = \frac{k}{2\pi iz}e^{ikz + ikp^2/(2z)}$라 하면
$$
\begin{aligned}
\partial_zK &= \Bigl(-\frac1z + ik - \frac{ikp^2}{2z^2}\Bigr)K, \\
\operatorname{lap}_{x'}K &= \Bigl(\frac{2ik}{z} - \frac{k^2p^2}{z^2}\Bigr)K
\end{aligned}
$$
이고 둘째 식에 $\frac{i}{2k}$를 곱하면 $-\frac1z - \frac{ikp^2}{2z^2}$가 됩니다. $y$가 유계인 집합에 있고 $z$가 어떤 양수 이상이면 $K$의 편도함수는 모두 유계이므로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 적분 안에서 미분할 수 있습니다.

**(3) 축 위.** 극좌표로 적으면 적분은 $2\pi\int_0^ae^{ikr^2/(2z)}r\,dr = \frac{2\pi z}{ik}\bigl(e^{ika^2/(2z)} - 1\bigr)$입니다. $\frac{k}{2\pi iz}$를 곱하면 $1 - e^{ika^2/(2z)}$이고 그 크기는 $2|\sin\frac{ka^2}{4z}|$입니다. $0$이 되는 것은 $\frac{ka^2}{4z} = m\pi$일 때이고 $k = 2\pi/\lambda$를 넣으면 $z = \frac{a^2}{2m\lambda}$입니다. 레일리–조머펠트 회절 공식의 (3)에서 $|u(0, z)| \ge 1 - \frac{z}{\sqrt{z^2 + a^2}} > 0$입니다.

**(4) 프라운호퍼 근사.** $\lVert x' - y \rVert^2 = \lVert x' \rVert^2 - 2\langle x', y \rangle + \lVert y \rVert^2$이므로 두 적분의 차는 인수 $e^{ik\lVert y \rVert^2/(2z)}$가 있고 없는 차이이고, $|e^{ik\lVert y \rVert^2/(2z)} - 1| \le \frac{k\rho^2}{2z}$입니다.

(i) $\mu = k\lVert x' \rVert/z$라 합시다. 극좌표로 적고 [[bessel-generating-function|베셀 함수의 생성함수와 베셀 적분]]의 (3)에서 $n = 0$인 것을 쓰면 원 위의 적분은 $2\pi\operatorname{J}_0(\mu r)$이고, [[integrals-of-bessel-functions|베셀 함수가 든 적분]]의 (1)에서 $\nu = 0$으로 두면
$$
\begin{aligned}
&2\pi\int_0^a\operatorname{J}_0(\mu r)\,r\,dr \\
&\quad = \frac{2\pi a}{\mu}\operatorname{J}_1(\mu a) = 2\pi a^2\frac{\operatorname{J}_1(\kappa)}{\kappa}
\end{aligned}
$$
입니다. $0$이 되는 가장 작은 $\kappa > 0$은 $j_{1,1}$이고 $\frac{\lVert x' \rVert}{z} = \frac{j_{1,1}}{ka} = \frac{j_{1,1}}{\pi}\cdot\frac{\lambda}{2a}$입니다. $3.83 < j_{1,1} < 3.84$를 $\pi$로 나누면 됩니다.

(ii) 적분이 두 변수의 곱으로 나뉘고 $\int_{-b}^be^{-ikxt/z}\,dt = \frac{2z}{kx}\sin\frac{kbx}{z}$입니다.

**(5) 프레넬 적분.** (i) 수렴과 $\mathfrak{F}(0)$의 값, $|\mathfrak{F}(\tau)| \le \frac1\tau$은 [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]의 (4)입니다. $t$를 $-t$로 바꾸면 $\mathfrak{F}(-\tau)$는 $-\infty$에서 $\tau$까지의 적분이므로 $\mathfrak{F}(\tau)$와의 합은 $\mathbb{R}$ 전체의 적분입니다. 도함수는 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]에서 나옵니다. $\tau \ge 1$이면 $|\mathfrak{F}(\tau)| \le 1$이고, $0 \le \tau \le 1$이면 $|\mathfrak{F}(\tau)| \le |\mathfrak{F}(1)| + 1 \le 2$입니다. $\tau < 0$이면 합의 식에서 $|\mathfrak{F}(\tau)| \le \sqrt\pi + 2 < 4$입니다.

$e^{it^2} = \frac{1}{2it}\cdot\frac{d}{dt}e^{it^2}$으로 적고 부분적분을 두 번 하면 $\tau > 0$일 때
$$
\begin{aligned}
&\mathfrak{F}(\tau) = \frac{ie^{i\tau^2}}{2\tau} + \frac{1}{2i}\int_\tau^\infty\frac{e^{it^2}}{t^2}\,dt, \\
&\int_\tau^\infty\frac{e^{it^2}}{t^2}\,dt \\
&\quad = -\frac{e^{i\tau^2}}{2i\tau^3} + \frac{3}{2i}\int_\tau^\infty\frac{e^{it^2}}{t^4}\,dt
\end{aligned}
$$
입니다. 아래 식의 크기는 $\frac{1}{2\tau^3} + \frac32\cdot\frac{1}{3\tau^3} = \frac{1}{\tau^3}$ 이하이므로 나머지는 $\frac{1}{2\tau^3}$ 이하입니다.

(ii) $g_L$의 적분은 두 변수의 곱으로 나뉩니다. $t = (y_j - x_j)\sqrt{\frac{k}{2z}}$로 바꾸고 $L \to \infty$로 보내면 $y_1$의 적분은 $\sqrt{\frac{2z}{k}}\,\mathfrak{F}(-w)$로, $y_2$의 적분은 $\sqrt{\frac{2z}{k}}\sqrt\pi\,e^{i\pi/4}$으로 갑니다. 곱에 $\frac{k}{2\pi iz}$를 곱하면 $\frac{e^{i\pi/4}}{i\sqrt\pi}\mathfrak{F}(-w) = \frac{e^{-i\pi/4}}{\sqrt\pi}\mathfrak{F}(-w)$입니다. $I(w) = \frac1\pi|\mathfrak{F}(-w)|^2$이므로 $I(0) = \frac14$이고, $w < 0$이면 $|\mathfrak{F}(-w)| \le \frac{1}{|w|}$입니다. $w > 0$이면 $|\mathfrak{F}(-w) - \sqrt\pi e^{i\pi/4}| = |\mathfrak{F}(w)| \le \frac1w$이므로 $I(w) \to 1$입니다.

## 예시와 반례

:::example[오차의 어림을 수로 보기]
$k = 200$, $a = 1$인 둥근 구멍의 축 위에서 $P = \rho = 1$, $N = \pi$입니다. $z = 20$이면 계산한 $|u - u_{\mathrm{F}}|$는 약 $0.0034$이고 (1)의 오른쪽은 약 $0.029$입니다. $z = 5$이면 차가 약 $0.19$인데 (1)의 오른쪽은 $4.8$이어서 쓸모가 없습니다. 이때 $\frac{kP^4}{8z^3} = 0.2$인데도 오른쪽이 큰 것은 구멍 전체의 몫을 절댓값으로 더했기 때문입니다.
:::

:::example[망원경이 가를 수 있는 각]
구멍의 지름이 $2a = 10\ \mathrm{cm}$이고 파장이 $500\ \mathrm{nm}$이면 (4)의 (i)의 각은 약 $6.1 \times 10^{-6}$, 곧 약 $1.26$초각입니다. 렌즈를 통과한 별빛도 초점에서 같은 무늬를 만든다고 알려져 있고(여기서는 증명하지 않습니다), 두 별이 이보다 가까우면 무늬가 겹쳐 나누어 보기 어렵습니다. 지름을 두 배로 하면 각은 반이 됩니다.
:::

:::example[곧은 모서리의 그림자]
$I(w)$를 계산하면 그림자의 경계 $w = 0$에서 $\frac14$이고, 밝은 쪽으로 가면서 커져 $w \approx 1.53$에서 약 $1.37$이 됩니다. 모서리가 없을 때보다 더 밝은 줄이 생긴다는 뜻입니다. 그 뒤로 $1$을 오르내리며 $1$로 갑니다. 파장 $500\ \mathrm{nm}$인 빛을 모서리에서 $1\ \mathrm{m}$ 떨어진 종이에 비추면 이 밝은 줄은 경계에서 약 $0.6\ \mathrm{mm}$ 떨어져 있습니다.
:::

:::counterexample[구멍 바로 앞에서 프레넬 근사]
(3)에서 $z \to 0$으로 보내면 $|u_{\mathrm{F}}(0, z)|$는 $0$과 $2$ 사이를 끝없이 오르내립니다. 그러나 $u(0, z)$는 레일리–조머펠트 회절 공식의 (1)에 의해 구멍 위의 값 $1$로 갑니다. $z$가 작으면 $\frac{kP^4}{8z^3}$이 커서 위상의 어림이 깨진 것입니다.
:::

:::counterexample[축에서 크게 벌어진 방향에 프라운호퍼 근사]
$ka = 5$인 둥근 구멍에서 첫 어두운 고리를 (4)의 (i)로 찾으면 $\tan\theta = \frac{j_{1,1}}{5}$, 곧 $\theta \approx 37.5^\circ$입니다. 그러나 멀리에서의 정확한 모양은 레일리–조머펠트 회절 공식의 (4)이고, 거기에는 $x'/z$가 아니라 방향벡터의 성분이 들어가므로 어두운 고리는 $\sin\theta = \frac{j_{1,1}}{5}$, 곧 $\theta \approx 50.0^\circ$입니다. 방향을 고정하고 멀리 가면 $P$가 $z$에 비례해 커져 (1)의 오른쪽이 작아지지 않습니다.
:::

## 확인 질문

:::check[구멍의 크기를 모든 방향으로 반으로 줄이면 프라운호퍼의 무늬는 어떻게 되나요?]
너비가 두 배로 퍼집니다. (4)의 식에서 $x'$은 $ax'$이나 $b_jx_j$의 꼴로만 사인과 베셀 함수 안에 들어가기 때문입니다.
:::

:::check[(2)의 방정식에서 $u_{\mathrm{F}} = e^{ikz}v$로 쓰면 $v$는 어떤 방정식을 만족하나요?]
$\partial_zv = \frac{i}{2k}\operatorname{lap}_{x'}v$입니다. $z$를 시각으로 읽으면 평면 위의 자유 입자의 슈뢰딩거 방정식과 같은 꼴입니다.
:::
