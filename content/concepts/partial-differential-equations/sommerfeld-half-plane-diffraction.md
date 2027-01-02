---
title: 조머펠트의 반평면 회절
title_en: Sommerfeld's Half-Plane Diffraction
aliases: [반직선 가리개의 회절, 모서리 회절, 모서리파, half-plane diffraction, Sommerfeld half-plane problem, edge wave, knife-edge diffraction]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "78A45"]
level: grad
summary: 곧은 모서리를 가진 얇은 가리개에 평면파가 부딪힐 때의 파동을 프레넬 적분 두 개로 정확히 적는다. 방정식과 경계 조건, 모서리에서의 크기를 확인하고, 멀리에서는 빛이 드는 곳과 그림자에 모서리에서 나온 둥근 물결이 더해진 모양이 된다는 것을 오차와 함께 증명한다. 해가 이것뿐이라는 것은 증명하지 않는다.
requires: [fresnel-and-fraunhofer-approximations, images-for-the-helmholtz-equation, geometric-optics-ansatz, principal-logarithm, harmonic-functions-and-holomorphic-functions, polar-coordinates-in-rn]
proof: full
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "7절 pp.13–19(식 (57)–(59) pp.13–14, 식 (80)–(82) p.19, 식 (83)과 각주 p.20), 부록 F p.34"
    checked: original
    note: "전기장이 모서리와 나란한 평면파가 완전 도체인 반평면에 부딪히는 문제를 평면파의 겹침과 복소 경로의 적분으로 풀어 식 (81), (82)를 얻는다. 값이 가리개에서 0 인 (1)의 u₋ 가 그것이다. 출처는 각을 시계 방향으로 재고 θ₀ 으로 들어오는 파동이 나아가는 방향을 나타낸다. 식 (81)의 θ 와 θ₀ 에 2π − θ 와 π − θ₀ 을 넣으면 사인이 코사인으로 바뀌어 u₋ 가 된다. 부록 F 는 그림자의 경계에서 프레넬 적분의 크기가 √π/2 쯤이라고 설명한다. 이 항목은 답을 적어 놓고 방정식과 조건을 확인하며, 단단한 가리개의 u₊ 와 (3)–(5)의 어림은 이 사이트에서 썼다."
  - ref: nethercote-assier-abrahams-wedge-diffraction
    loc: "1절 식 (1.2)–(1.5) pp.3–4, 5.1절 식 (5.8)–(5.13) pp.21–22, 5.2절 식 (5.14)–(5.16) p.22"
    checked: original
    note: "쐐기에 부딪히는 평면파의 문제를 여러 방법으로 푸는 해설 논문이다. 식 (5.8)은 쐐기가 반평면으로 닫힌 경우의 해를 프레넬 적분으로 적은 것이고, 윗부호가 u₋, 아랫부호가 u₊ 와 같다. 출처의 각은 π 에서 이 항목의 각을 뺀 것이다. 식 (5.15), (5.16)은 멀리에서의 주된 항과 회절 계수이며, 쐐기가 반평면일 때 (5)의 모서리에서 나온 물결과 같다. 출처는 오차의 한계를 적지 않는다. 모서리에서의 크기에 대한 조건 (1.5)는 (3)과 견주었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 2$, $k > 0$이다. 가리개는 반직선 $\{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 = 0\}$이고 $\Omega$는 그 여집합이다. $\Omega$의 점을 $x = (r\cos\theta, r\sin\theta)$, $r > 0$, $0 < \theta < 2\pi$로 쓴다. $0 < \theta_0 < \pi$이고
$$
u^i(x) = e^{-ikr\cos(\theta - \theta_0)}
$$
은 각이 $\theta_0$인 쪽에서 원점을 향해 오는 평면파이다. $\mathfrak{F}$는 [[fresnel-and-fraunhofer-approximations|프레넬 근사와 프라운호퍼 근사]]의 (5)의 프레넬 적분이다. $\alpha = \pm\theta_0$에 대하여
$$
\begin{aligned}
&\mathsf{a}_\alpha(x) = \sqrt{2kr}\cos\frac{\theta - \alpha}{2}, \\
&V_\alpha(x) = \frac{e^{-i\pi/4}}{\sqrt\pi}\,e^{-ikr\cos(\theta - \alpha)} \\
&\qquad\qquad \cdot \mathfrak{F}(-\mathsf{a}_\alpha(x))
\end{aligned}
$$
로 두고
$$
u_\mp = V_{\theta_0} \mp V_{-\theta_0}
$$
이라 하자. 다음이 성립한다.

1. (**방정식**) $u_-$와 $u_+$는 $\Omega$에서 매끄럽고 $\operatorname{lap} u + k^2u = 0$이다.
2. (**가리개에서**) $r > 0$을 고정하자. $\theta \to 0$일 때와 $\theta \to 2\pi$일 때 $u_- \to 0$이고 $\partial_\theta u_+ \to 0$이다. 곧 $u_-$는 부드러운 가리개의, $u_+$는 단단한 가리개의 조건을 양쪽 면에서 만족한다.
3. (**모서리에서**) $\Omega$에서 $|u_\mp| \le 6$이고
   $$
   \lVert \operatorname{grad} u_\mp(x) \rVert \le 6k + 2\sqrt{\frac{k}{2\pi r}}
   $$
   이다. 따라서 $\lVert \operatorname{grad} u_\mp \rVert^2$은 $\Omega \cap B(0, 1)$에서 절대적분가능하다. $r \to 0$일 때 방향에 상관없이 고르게 $u_- \to 0$, $u_+ \to 1$이고
   $$
   \begin{aligned}
   &\sqrt r\,\lVert \operatorname{grad} u_- \rVert \to \sqrt{\frac{2k}{\pi}}\sin\frac{\theta_0}{2}, \\
   &\sqrt r\,\lVert \operatorname{grad} u_+ \rVert \to \sqrt{\frac{2k}{\pi}}\cos\frac{\theta_0}{2}
   \end{aligned}
   $$
   이다.
4. (**빛과 그림자**) $u^r(x) = e^{-ikr\cos(\theta + \theta_0)}$이라 하자. 기하광학의 파동 $g_\mp$를
   $$
   \begin{aligned}
   g_\mp &= u^i \mp u^r & &(\theta < \pi - \theta_0), \\
   g_\mp &= u^i & &(|\theta - \pi| < \theta_0), \\
   g_\mp &= 0 & &(\theta > \pi + \theta_0)
   \end{aligned}
   $$
   로 정하면 $\theta \ne \pi \pm \theta_0$인 $\Omega$의 모든 점에서
   $$
   \begin{aligned}
   &|u_\mp - g_\mp| \\
   &\quad \le \frac{1}{\sqrt\pi}\Bigl(\frac{1}{|\mathsf{a}_{\theta_0}|} + \frac{1}{|\mathsf{a}_{-\theta_0}|}\Bigr)
   \end{aligned}
   $$
   이다. 그림자의 경계 $\theta = \pi + \theta_0$에서는
   $$
   \begin{aligned}
   &\Bigl|u_\mp - \frac12e^{ikr}\Bigr| \\
   &\quad \le \frac{1}{\sqrt{2\pi kr}\,\sin\theta_0}
   \end{aligned}
   $$
   이다.
5. (**모서리에서 나온 물결**) $\theta \ne \pi \pm \theta_0$일 때
   $$
   \begin{aligned}
   &\mathsf{D}_\mp(\theta) = \frac{1}{\cos\frac{\theta - \theta_0}{2}} \\
   &\qquad\quad \mp \frac{1}{\cos\frac{\theta + \theta_0}{2}}
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   &\Bigl|u_\mp - g_\mp \\
   &\quad + \frac{e^{i\pi/4}}{2\sqrt{2\pi kr}}\,e^{ikr}\,\mathsf{D}_\mp(\theta)\Bigr| \\
   &\ \le \frac{1}{2\sqrt\pi}\Bigl(\frac{1}{|\mathsf{a}_{\theta_0}|^3} + \frac{1}{|\mathsf{a}_{-\theta_0}|^3}\Bigr)
   \end{aligned}
   $$
   이다.

이 문제의 답이 $u_\mp$ 하나뿐이라는 것과, 그러려면 멀리에서 어떤 조건을 걸어야 하는지는 이 항목에서 다루지 않는다.
:::

:::english
Let $n = 2$, $k > 0$. The screen is the half-line $\{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_2 = 0\}$ and $\Omega$ is its complement. Write points of $\Omega$ as $x = (r\cos\theta, r\sin\theta)$ with $r > 0$, $0 < \theta < 2\pi$. Let $0 < \theta_0 < \pi$, and let
$$
u^i(x) = e^{-ikr\cos(\theta - \theta_0)}
$$
be the plane wave that comes towards the origin from the side with angle $\theta_0$. Let $\mathfrak{F}$ be the Fresnel integral in (5) of the item on the Fresnel and Fraunhofer approximations. For $\alpha = \pm\theta_0$ put
$$
\begin{aligned}
&\mathsf{a}_\alpha(x) = \sqrt{2kr}\cos\frac{\theta - \alpha}{2}, \\
&V_\alpha(x) = \frac{e^{-i\pi/4}}{\sqrt\pi}\,e^{-ikr\cos(\theta - \alpha)} \\
&\qquad\qquad \cdot \mathfrak{F}(-\mathsf{a}_\alpha(x))
\end{aligned}
$$
and
$$
u_\mp = V_{\theta_0} \mp V_{-\theta_0} .
$$
The following hold.

1. (**Equation**) $u_-$ and $u_+$ are smooth in $\Omega$ and satisfy $\operatorname{lap} u + k^2u = 0$.
2. (**On the screen**) Fix $r > 0$. As $\theta \to 0$ and as $\theta \to 2\pi$ we have $u_- \to 0$ and $\partial_\theta u_+ \to 0$. Thus $u_-$ satisfies the condition of a sound-soft screen and $u_+$ that of a sound-hard screen on both faces.
3. (**At the edge**) In $\Omega$ we have $|u_\mp| \le 6$ and
   $$
   \lVert \operatorname{grad} u_\mp(x) \rVert \le 6k + 2\sqrt{\frac{k}{2\pi r}} .
   $$
   Hence $\lVert \operatorname{grad} u_\mp \rVert^2$ is absolutely integrable on $\Omega \cap B(0, 1)$. As $r \to 0$, uniformly in the direction, $u_- \to 0$, $u_+ \to 1$ and
   $$
   \begin{aligned}
   &\sqrt r\,\lVert \operatorname{grad} u_- \rVert \to \sqrt{\frac{2k}{\pi}}\sin\frac{\theta_0}{2}, \\
   &\sqrt r\,\lVert \operatorname{grad} u_+ \rVert \to \sqrt{\frac{2k}{\pi}}\cos\frac{\theta_0}{2} .
   \end{aligned}
   $$
4. (**Light and shadow**) Let $u^r(x) = e^{-ikr\cos(\theta + \theta_0)}$, and define the geometric-optics wave $g_\mp$ by
   $$
   \begin{aligned}
   g_\mp &= u^i \mp u^r & &(\theta < \pi - \theta_0), \\
   g_\mp &= u^i & &(|\theta - \pi| < \theta_0), \\
   g_\mp &= 0 & &(\theta > \pi + \theta_0) .
   \end{aligned}
   $$
   At all points of $\Omega$ with $\theta \ne \pi \pm \theta_0$
   $$
   \begin{aligned}
   &|u_\mp - g_\mp| \\
   &\quad \le \frac{1}{\sqrt\pi}\Bigl(\frac{1}{|\mathsf{a}_{\theta_0}|} + \frac{1}{|\mathsf{a}_{-\theta_0}|}\Bigr) .
   \end{aligned}
   $$
   On the shadow boundary $\theta = \pi + \theta_0$
   $$
   \begin{aligned}
   &\Bigl|u_\mp - \frac12e^{ikr}\Bigr| \\
   &\quad \le \frac{1}{\sqrt{2\pi kr}\,\sin\theta_0} .
   \end{aligned}
   $$
5. (**The wave from the edge**) For $\theta \ne \pi \pm \theta_0$ put
   $$
   \begin{aligned}
   &\mathsf{D}_\mp(\theta) = \frac{1}{\cos\frac{\theta - \theta_0}{2}} \\
   &\qquad\quad \mp \frac{1}{\cos\frac{\theta + \theta_0}{2}} .
   \end{aligned}
   $$
   Then
   $$
   \begin{aligned}
   &\Bigl|u_\mp - g_\mp \\
   &\quad + \frac{e^{i\pi/4}}{2\sqrt{2\pi kr}}\,e^{ikr}\,\mathsf{D}_\mp(\theta)\Bigr| \\
   &\ \le \frac{1}{2\sqrt\pi}\Bigl(\frac{1}{|\mathsf{a}_{\theta_0}|^3} + \frac{1}{|\mathsf{a}_{-\theta_0}|^3}\Bigr) .
   \end{aligned}
   $$

This item does not treat whether $u_\mp$ is the only answer to the problem, or which condition far away would be needed for that.
:::

## 직관

햇빛이 벽의 모서리를 지나면 그림자가 생깁니다. 빛이 곧게만 간다면 모서리의 그림자는 칼로 자른 듯해야 하지만, 파동은 끊어진 모양을 가질 수 없습니다. 그래서 그림자의 경계를 가로지를 때 크기가 $1$ 둘레에서 $0$ 쪽으로 끊기지 않고 이어지고, 그 이음매의 모양이 프레넬 적분입니다. 경계 위에서는 꼭 절반입니다.

$V_{\theta_0}$은 들어오는 평면파에 이런 이음매를 곱한 것입니다. 이것 하나는 가리개의 조건을 만족하지 않습니다. 가리개에서 $0$이 되게 하려면 거울상 $V_{-\theta_0}$을 빼야 합니다. 평면 벽의 거울상과 다른 점은, $V_\alpha$가 원점을 한 바퀴 돌면 제자리로 오지 않고 두 바퀴를 돌아야 돌아온다는 것입니다. 각의 절반의 코사인이 들어 있기 때문입니다. 조머펠트는 원점에서 꼬인 두 겹의 평면을 생각했습니다. 들어오는 파동은 진짜 평면에, 거울상은 둘째 평면에 있습니다.

벌어진 각이 $\pi/m$인 쐐기에서는 거울상을 몇 번 반사해 답을 얻습니다. 가리개 둘레의 각은 $2\pi$이고 이런 꼴이 아니므로 그 방법을 쓸 수 없습니다. [[images-for-the-helmholtz-equation|헬름홀츠 방정식의 영상법]]으로 풀리지 않는 모서리의 문제에서도 정확한 답을 적을 수 있다는 것이 이 예의 값어치입니다.

(5)를 보면 그림자 안에는 모서리에서 나온 둥근 물결이 있습니다. 벽 뒤에서 소리가 들리는 것이 이 물결 때문입니다. 크기가 $1/\sqrt{kr}$이므로 파장이 짧을수록 약합니다. 높은 소리는 벽에 막히고 낮은 소리는 돌아 들어옵니다.

[[geometric-optics-ansatz|기하광학의 근사해]]만 쓰면 $g_\mp$가 나옵니다. 그 식은 그림자의 경계에서 끊어져 있고, 모서리파는 그 안에 나타나지 않습니다.

:::figure{name="sommerfeld-half-plane-diffraction" alt="위 그림은 오른쪽으로 뻗은 가리개와 그 모서리를 중심으로 한 원이다. 60도 쪽에서 파동이 오고, 원의 안은 빛과 반사파가 있는 곳, 빛만 있는 곳, 그림자로 나뉜다. 아래 그림은 그 원 위의 파동의 크기로, 반사가 있는 곳에서 0과 2 사이를 오르내리고 그림자의 경계인 240도에서 약 0.46이며 그림자 안에서 끊기지 않고 줄어든다."}
모서리에서 $r$만큼 떨어진 원 위의 $|u_\mp|$입니다. $\lambda = \frac{2\pi}{k}$는 파장이고, 프레넬 적분은 수치로 계산했습니다. 점선인 기하광학의 $|g_\mp|$는 $\theta = \pi \pm \theta_0$에서 끊어지지만 실제의 파동은 이어집니다. $r$를 키우면 그림자의 경계에서의 값이 (4)의 $\frac12$에 가까워지고, 그림자 안의 모서리파가 약해집니다. 가리개를 단단한 것으로 바꾸면 그림자 안이 더 밝습니다.
:::

## 증명

:::idea
$V_\alpha$가 방정식을 만족하는지는 위상 $r\cos(\theta - \alpha)$와 $\mathsf{a}_\alpha$의 기울기 사이의 관계로 확인한다. 경계 조건은 각에 대한 짝함수이고 주기가 $4\pi$라는 것에서 나온다. 멀리에서의 모양은 프레넬 적분의 어림을 $\mathsf{a}_\alpha$의 부호에 따라 쓴 것이다.
:::

:::hint[1]
$\mathsf{a}_\alpha^2 = k(r + r\cos(\theta - \alpha))$이다. 이 식을 미분하라.
:::

:::hint[2]
$\mathsf{a}_\alpha$는 어떤 정칙함수의 실수부인가?
:::

:::hint[3]
$\mathsf{a}_\alpha > 0$이면 $\mathfrak{F}(-\mathsf{a}_\alpha)$를 $\mathfrak{F}(\mathsf{a}_\alpha)$로 바꾸어 적어라.
:::

:::proof
$c = \pi^{-1/2}e^{-i\pi/4}$, $\ell_\alpha(x) = r\cos(\theta - \alpha)$로 쓴다. $\ell_\alpha(x) = x_1\cos\alpha + x_2\sin\alpha$이므로 일차함수이고 $\lVert \operatorname{grad}\ell_\alpha \rVert = 1$, $\operatorname{lap}\ell_\alpha = 0$이다. $V_\alpha = c\,e^{-ik\ell_\alpha}\mathfrak{F}(-\mathsf{a}_\alpha)$이다.

**$\mathsf{a}_\alpha$의 성질.** $\mathbb{R}^2$의 점 $(x_1, x_2)$를 복소수 $z = x_1 + ix_2$로 보자. $x \in \Omega$이면 $-z$는 $0$ 이하의 실수가 아니므로 [[principal-logarithm|주 로그]]로
$$
\mathsf{w}(z) = i\exp\Bigl(\frac12\operatorname{Log}(-z)\Bigr)
$$
를 정할 수 있다. $\operatorname{Log}(-z) = \ln r + i(\theta - \pi)$이므로 $\mathsf{w}(z) = \sqrt r\,e^{i\theta/2}$이고, $\mathsf{w}$는 정칙이며 $\mathsf{w}^2 = z$, $\mathsf{w}' = \frac{1}{2\mathsf{w}}$이다. $\mathsf{f}_\alpha = \sqrt{2k}\,e^{-i\alpha/2}\mathsf{w}$라 하면 $\mathsf{a}_\alpha = \operatorname{Re}\mathsf{f}_\alpha$이다. [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 (2)와 (3)에 의해 $\mathsf{a}_\alpha$는 매끄럽고 $\operatorname{lap}\mathsf{a}_\alpha = 0$이며 $\mathsf{f}_\alpha' = \partial_1\mathsf{a}_\alpha - i\,\partial_2\mathsf{a}_\alpha$이다$(\mathrm{a})$. 따라서
$$
\begin{aligned}
&\lVert \operatorname{grad}\mathsf{a}_\alpha \rVert^2 = |\mathsf{f}_\alpha'|^2 \\
&\quad = \frac{2k}{4r} = \frac{k}{2r} \qquad (\mathrm{b})
\end{aligned}
$$
이다. 또 $\mathsf{a}_\alpha^2 = kr(1 + \cos(\theta - \alpha)) = k(r + \ell_\alpha)$이다$(\mathrm{c})$. 이것을 미분하고 $\operatorname{grad}\ell_\alpha$와 내적하면 $\langle \operatorname{grad} r, \operatorname{grad}\ell_\alpha \rangle = \ell_\alpha/r$이므로
$$
\begin{aligned}
&2\mathsf{a}_\alpha\langle \operatorname{grad}\ell_\alpha, \operatorname{grad}\mathsf{a}_\alpha \rangle \\
&\quad = k\Bigl(\frac{\ell_\alpha}{r} + 1\Bigr) = \frac{\mathsf{a}_\alpha^2}{r}
\end{aligned}
$$
이다. $\mathsf{a}_\alpha \ne 0$인 점에서 나누고, $\mathsf{a}_\alpha = 0$인 점은 원점에서 나가는 한 반직선 위에만 있으므로 연속성을 쓰면 $\Omega$ 전체에서
$$
\langle \operatorname{grad}\ell_\alpha, \operatorname{grad}\mathsf{a}_\alpha \rangle = \frac{\mathsf{a}_\alpha}{2r} \qquad (\mathrm{d})
$$
이다.

**1의 증명.** 첨자 $\alpha$를 생략한다. $G(t) = \mathfrak{F}(-t)$라 하면 $G'(t) = e^{it^2}$, $G''(t) = 2it\,e^{it^2}$이므로 $G$는 매끄럽고 $V = c\,e^{-ik\ell}G(\mathsf{a})$도 매끄럽다. $\operatorname{lap}\ell = \operatorname{lap}\mathsf{a} = 0$이므로
$$
\begin{aligned}
&\frac{e^{ik\ell}}{c}\bigl(\operatorname{lap} V + k^2V\bigr) \\
&= -2ik\langle \operatorname{grad}\ell, \operatorname{grad}\mathsf{a} \rangle G'(\mathsf{a}) \\
&\quad + \lVert \operatorname{grad}\mathsf{a} \rVert^2G''(\mathsf{a}) \\
&= \Bigl(-\frac{ik\mathsf{a}}{r} + \frac{k}{2r} \cdot 2i\mathsf{a}\Bigr)e^{i\mathsf{a}^2} = 0
\end{aligned}
$$
이다.

**2의 증명.** $r > 0$을 고정하고 실수 $\varphi$에 대하여
$$
\begin{aligned}
&W(\varphi) = c\,e^{-ikr\cos\varphi} \\
&\qquad \cdot \mathfrak{F}\Bigl(-\sqrt{2kr}\cos\frac\varphi2\Bigr)
\end{aligned}
$$
라 하자. $W$는 매끄럽고 $W(-\varphi) = W(\varphi)$, $W(\varphi + 4\pi) = W(\varphi)$이며 $V_\alpha = W(\theta - \alpha)$이다. 따라서 $u_\mp = W(\theta - \theta_0) \mp W(\theta + \theta_0)$은 모든 실수 $\theta$에서 매끄러운 함수이고, 극한은 $\theta = 0$, $2\pi$에서의 값이다. $W(-\theta_0) = W(\theta_0)$이고
$$
\begin{aligned}
W(2\pi + \theta_0) &= W(-2\pi - \theta_0) \\
&= W(2\pi - \theta_0)
\end{aligned}
$$
이므로 두 곳에서 $u_- = 0$이다. $W'$은 홀함수이고 주기가 $4\pi$이므로 같은 방법으로 $W'(-\theta_0) = -W'(\theta_0)$, $W'(2\pi + \theta_0) = -W'(2\pi - \theta_0)$이고 두 곳에서 $\partial_\theta u_+ = 0$이다.

**3의 증명.** $|\mathfrak{F}| \le 4$이므로 $|V_\alpha| \le \frac{4}{\sqrt\pi} < 3$이다. (c)에 의해 $-k\ell_\alpha + \mathsf{a}_\alpha^2 = kr$이므로
$$
\begin{aligned}
&\operatorname{grad} V_\alpha = -ik\,V_\alpha\operatorname{grad}\ell_\alpha \\
&\quad + c\,e^{ikr}\operatorname{grad}\mathsf{a}_\alpha \qquad (\mathrm{e})
\end{aligned}
$$
이고, (b)에 의해 $\lVert \operatorname{grad} V_\alpha \rVert \le 3k + \frac{1}{\sqrt\pi}\sqrt{\frac{k}{2r}}$이다. 둘을 더하면 기울기의 어림이다. 그 제곱은 $72k^2 + \frac{4k}{\pi r}$ 이하이고 $\frac1r$은 평면의 원판에서 절대적분가능하다([[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)).

$r \to 0$이면 $|\mathsf{a}_\alpha| \le \sqrt{2kr} \to 0$이고 $c\,\mathfrak{F}(0) = \frac12$이므로 $V_\alpha \to \frac12$이 방향에 상관없이 고르게 성립한다. (e)의 첫 항은 유계이므로 $\sqrt r$를 곱하면 $0$으로 간다. 따라서 $\sqrt r\,\lVert \operatorname{grad} u_\mp \rVert$의 극한은 $\frac{\sqrt r}{\sqrt\pi}\lVert \operatorname{grad}\mathsf{a}_{\theta_0} \mp \operatorname{grad}\mathsf{a}_{-\theta_0} \rVert$의 극한이고, (a)에 의해 이것은
$$
\begin{aligned}
&\frac{\sqrt r}{\sqrt\pi}|\mathsf{f}_{\theta_0}' \mp \mathsf{f}_{-\theta_0}'| \\
&\quad = \sqrt{\frac{k}{2\pi}}\,\bigl|e^{-i\theta_0/2} \mp e^{i\theta_0/2}\bigr|
\end{aligned}
$$
로 $x$와 상관없다. 윗부호이면 절댓값이 $2\sin\frac{\theta_0}{2}$, 아랫부호이면 $2\cos\frac{\theta_0}{2}$이다.

**4와 5의 증명.** $-\pi < \theta - \theta_0 < 2\pi$이므로 $\mathsf{a}_{\theta_0} > 0$인 것은 정확히 $\theta < \pi + \theta_0$일 때이다. $0 < \theta + \theta_0 < 3\pi$이므로 $\mathsf{a}_{-\theta_0} > 0$인 것은 정확히 $\theta < \pi - \theta_0$일 때이다. 따라서 $\mathbf{1}_\alpha$를 $\mathsf{a}_\alpha > 0$이면 $1$, $\mathsf{a}_\alpha < 0$이면 $0$이라 하면
$$
g_\mp = \mathbf{1}_{\theta_0}e^{-ik\ell_{\theta_0}} \mp \mathbf{1}_{-\theta_0}e^{-ik\ell_{-\theta_0}}
$$
이다. $\mathsf{a} = \mathsf{a}_\alpha > 0$이면 $\mathfrak{F}(-\mathsf{a}) = \sqrt\pi e^{i\pi/4} - \mathfrak{F}(\mathsf{a})$이므로 $V_\alpha - e^{-ik\ell_\alpha} = -c\,e^{-ik\ell_\alpha}\mathfrak{F}(\mathsf{a})$이고, $\mathsf{a} < 0$이면 $V_\alpha = c\,e^{-ik\ell_\alpha}\mathfrak{F}(|\mathsf{a}|)$이다. 두 경우 모두 $|V_\alpha - \mathbf{1}_\alpha e^{-ik\ell_\alpha}| \le \frac{1}{\sqrt\pi|\mathsf{a}|}$이고, $\mathfrak{F}$의 둘째 어림과 $e^{-ik\ell_\alpha + i\mathsf{a}^2} = e^{ikr}$에서
$$
\begin{aligned}
&\Bigl|V_\alpha - \mathbf{1}_\alpha e^{-ik\ell_\alpha} + \frac{ic}{2\mathsf{a}}e^{ikr}\Bigr| \\
&\quad \le \frac{1}{2\sqrt\pi\,|\mathsf{a}|^3}
\end{aligned}
$$
이다. $\mathsf{a} > 0$일 때와 $\mathsf{a} < 0$일 때의 부호는 $\frac{1}{\mathsf{a}}$의 부호로 하나로 적힌다. $ic = \pi^{-1/2}e^{i\pi/4}$이므로
$$
\frac{ic}{2\mathsf{a}_\alpha} = \frac{e^{i\pi/4}}{2\sqrt{2\pi kr}}\cdot\frac{1}{\cos\frac{\theta - \alpha}{2}}
$$
이다. $\alpha = \theta_0$의 것에서 $\alpha = -\theta_0$의 것을 빼거나 더하면 4의 첫 식과 5를 얻는다.

$\theta = \pi + \theta_0$이면 $\mathsf{a}_{\theta_0} = 0$, $\ell_{\theta_0} = -r$이므로 $V_{\theta_0} = c\,e^{ikr}\mathfrak{F}(0) = \frac12e^{ikr}$이다. $\mathsf{a}_{-\theta_0} = \sqrt{2kr}\cos\bigl(\frac\pi2 + \theta_0\bigr) = -\sqrt{2kr}\sin\theta_0 < 0$이므로 $|V_{-\theta_0}| \le \frac{1}{\sqrt\pi\sqrt{2kr}\sin\theta_0}$이다.
:::

## 예시와 반례

:::example[담 뒤에서 들리는 소리]
소리가 위에서 수직으로 가리개에 부딪힌다고 합시다. $\theta_0 = \frac\pi2$입니다. 그림자 안의 방향 $\theta = \frac{7\pi}{4}$에서 모서리로부터 파장의 열 배만큼 떨어진 점, 곧 $kr = 20\pi$인 점을 봅시다. (5)의 첫 항의 크기는 단단한 가리개에서 약 $0.093$, 부드러운 가리개에서 약 $0.039$입니다. 데시벨로는 약 $21$과 $28$만큼 줄어든 것입니다. 같은 자리에서 진동수를 네 배로 하면 크기는 절반이 됩니다.
:::

:::example[프레넬 근사의 그림자와 비교]
$\theta_0 = \frac\pi2$이고 점 $(x_1, -t)$, $t > 0$에서 보면 (증명의 (c)에서) $\mathsf{a}_{\pi/2}^2 = k(r - t) = \frac{kx_1^2}{r + t}$입니다. $|x_1|$이 $t$보다 훨씬 작으면 이것은 $\frac{kx_1^2}{2t}$에 가깝습니다. 프레넬 근사와 프라운호퍼 근사의 (5)의 (ii)에 나온 $w^2$과 같은 값입니다. 그쪽은 모서리 위의 값을 짐작해서 얻은 어림이고 이쪽은 정확한 해인데, 그림자의 경계 둘레의 밝기는 같은 함수로 적힙니다. 다른 점은 거울상의 몫 $V_{-\theta_0}$이고, 이것은 멀리에서 작습니다.
:::

:::counterexample[모서리에서의 크기를 묻지 않으면]
$v(x) = r^{-1/2}e^{ikr}\sin\frac\theta2$를 봅시다. 극좌표로 계산하면 $\Omega$에서 $\operatorname{lap} v + k^2v = 0$이고, $\theta \to 0$과 $\theta \to 2\pi$에서 $0$으로 갑니다. 그러므로 $u_- + v$도 (1)과 (2)를 만족합니다. 그러나 $v$는 모서리에서 유계가 아니고, $\lVert \operatorname{grad} v \rVert^2$은 $r^{-3}$의 크기여서 모서리 둘레에서 적분할 수 없습니다. 모서리에서 에너지가 솟아나는 파동입니다. (1)과 (2)만으로는 답이 하나로 정해지지 않고, 모서리에서의 크기를 (3)처럼 제한해야 이런 파동을 뺄 수 있습니다.
:::

:::counterexample[그림자의 경계 가까이에서 모서리파의 식]
(5)에서 $\theta \to \pi + \theta_0$이면 $\mathsf{D}_\mp(\theta)$의 크기가 무한히 커지지만 $u_\mp$는 $6$ 이하입니다. 오차의 어림도 함께 커지므로 (5)는 여전히 참이고, 다만 이 식으로 값을 알 수 없게 됩니다. $|\mathsf{a}_{\theta_0}|$이 $1$보다 훨씬 커야 둥근 물결을 그림자나 평면파와 나누어 말할 수 있습니다. 경계에서의 거리로 적으면 $\sqrt{r/k}$보다 훨씬 먼 곳입니다.
:::

## 확인 질문

:::check[$r \to 0$일 때 $u_- \to 0$인데 $u_+ \to 1$인 까닭을 $V_\alpha$로 말하면 무엇인가요?]
두 $V_\alpha$가 모두 $\frac12$로 가기 때문입니다. 빼면 $0$, 더하면 $1$입니다.
:::

:::check[그림자 안에서 가리개의 뒷면 가까이로 가면 부드러운 가리개의 모서리파는 어떻게 되나요?]
$\theta \to 2\pi$이면 $\cos\bigl(\pi - \frac{\theta_0}{2}\bigr) = \cos\bigl(\pi + \frac{\theta_0}{2}\bigr)$이므로 $\mathsf{D}_-(\theta) \to 0$입니다. 단단한 가리개에서는 두 항이 더해져 남습니다.
:::
