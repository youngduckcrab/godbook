---
title: 스토크스의 역설
title_en: Stokes' Paradox
aliases: [스토크스 역설, 원기둥을 지나는 느린 흐름, 평면의 느린 흐름의 역설, Stokes paradox, slow flow past a cylinder]
kind: theorem
field: partial-differential-equations
msc: ["76D07", "35Q35", "35A01"]
level: grad
summary: 멈춘 원기둥을 지나 먼 곳에서 고르게 흐르는 느린 흐름은 스토크스 방정식에 없다. 원기둥에서 멈추는 흐름 가운데 속도가 거리보다 천천히 커지는 것을 모두 찾으면 로그로 커지는 것뿐이고, 유계인 것은 영뿐이다. 바깥 벽을 멀리 보내는 극한에서 무엇이 잘못되는지도 계산한다.
requires: [newtonian-fluid-model, reynolds-number-and-scaling, vorticity-equation, stokeslet, stokes-flow-past-a-sphere, connected-space, natural-logarithm, harmonic-function-in-rn, weyl-lemma, fourier-coefficients, uniqueness-of-fourier-coefficients, leibniz-integral-rule, divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary]
proof: full
sources:
  - ref: veysey-goldenfeld-simple-viscous-flows
    loc: "II장 B절 1, 식 (30)–(32) (pp.26–27); 2, 오센의 방정식의 소개 (p.28), 식 (34) (p.32), 식 (35) (p.33), 유한한 공간에서 푼 Faxén 의 계산 (p.37)"
    checked: original
    note: "출처는 흐름 함수가 sin θ 의 꼴이라고 두고 (C₁r³ + C₂r ln r + C₃r + C₄/r) sin θ 의 어느 것도 먼 곳의 고른 흐름과 맞지 않는다고 적으며, C₁ = 0 인 식 (30)을 준다. 이 항목의 (1)에서 a = 1 로 둔 것이다. 출처에는 차원 해석으로 본 설명도 있다. 각도의 꼴을 가정하지 않는 (2)와 (3), 그리고 (4)의 계산은 이 사이트에서 썼다. 직관의 '무엇이 잘못되었는가.'는 출처가 원기둥에서 먼 곳의 관성과 점성의 비를 O(Rr) 로 어림한 식 (34)와 같은 발상이다. 출처는 바깥이 막힌 공간에서 풀고 벽을 멀리 보내는 계산도 말로 소개하며, 그 대상은 원기둥 안의 구이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a > 0$이고 $\Omega = \{x \in \mathbb{R}^2 : |x| > a\}$는 반지름이 $a$인 원기둥의 밖을 축에 수직으로 자른 단면이다. $r = |x|$로 쓰고 $\log$는 [[natural-logarithm|자연로그]]이다. 스토크스 방정식은 [[stokeslet|점힘이 만드는 스토크스 흐름]]의 꼴 $-\mu\operatorname{lap} u + \operatorname{grad} P = 0$, $\operatorname{div} u = 0$이고 해의 뜻도 그 항목의 것이다. $\Omega$나 $\{a < |x| < L\}$에서의 해 $(u, P)$ 가운데 $|x| \to a$일 때 고르게 $u(x) \to 0$인 것을 **원기둥에서 멈추는 해**라 하자. 응력텐서 $T$는 [[newtonian-fluid-model|뉴턴 유체의 모형과 방정식의 유도]]의 것이고, 유체가 원기둥을 미는 힘은 축의 길이 $1$마다 $\int_{\partial B(0, a)} T\hat{n}\,d\sigma$, $\hat{n} = x/a$이다.

$b \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
u^b(x) &= \Bigl(\log\frac{r}{a} + \frac12 - \frac{a^2}{2r^2}\Bigr)b \\
&\quad - \Bigl(1 - \frac{a^2}{r^2}\Bigr)\frac{\langle b, x \rangle}{r^2}\,x, \\
P^b(x) &= -\frac{2\mu\langle b, x \rangle}{r^2}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (**로그로 커지는 흐름**) $(u^b, P^b)$는 $\Omega$에서 원기둥에서 멈추는 해이고, 유체가 원기둥을 미는 힘은 축의 길이 $1$마다 $4\pi\mu b$이다. $b \ne 0$이면 $|x| \to \infty$에서 $|u^b(x)| \to \infty$이다.
2. (**다른 것은 없다**) $(u, P)$가 $\Omega$에서 원기둥에서 멈추는 해이고 $|x| \to \infty$에서 $\dfrac{|u(x)|}{|x|} \to 0$이면, $u = u^b$인 $b \in \mathbb{R}^2$가 정확히 하나 있고 $P - P^b$는 상수이다.
3. (**스토크스의 역설**) $\Omega$에서 원기둥에서 멈추는 해 가운데 $u$가 유계인 것은 $u = 0$뿐이다. 따라서 $U \in \mathbb{R}^2$가 $0$이 아니면, $\Omega$에서 원기둥에서 멈추고 $|x| \to \infty$에서 $u(x) \to U$인 해는 없다.
4. (**바깥 벽이 있는 경우**) $L > a$이고 $U$가 실수라 하자.
   $$
   \lambda(L) = \log\frac{L}{a} - \frac{L^2 - a^2}{L^2 + a^2}
   $$
   은 양수이고 $L \to \infty$에서 $\infty$로 간다. $\{a < |x| < L\}$에서 원기둥에서 멈추고 $|x| \to L$에서 고르게 $u(x) \to Ue_1$인 해 가운데, 유체가 원기둥을 미는 힘이 축의 길이 $1$마다
   $$
   \frac{4\pi\mu U}{\lambda(L)}\,e_1
   $$
   이고, $x$를 고정하고 $L \to \infty$로 보내면 $u(x) \to 0$인 것이 있다. 이 해는 증명에 식으로 적는다.
:::

:::english
Let $a > 0$, and let $\Omega = \{x \in \mathbb{R}^2 : |x| > a\}$ be the cross section, perpendicular to the axis, of the outside of a cylinder of radius $a$. We write $r = |x|$, and $\log$ is the natural logarithm. The Stokes equations are in the form $-\mu\operatorname{lap} u + \operatorname{grad} P = 0$, $\operatorname{div} u = 0$ of the entry on the Stokeslet, and solutions are those of that entry. A solution $(u, P)$ on $\Omega$ or on $\{a < |x| < L\}$ is called a **solution at rest on the cylinder** if $u(x) \to 0$ uniformly as $|x| \to a$. The stress tensor $T$ is that of the entry on the Newtonian fluid model, and the force with which the fluid pushes the cylinder is $\int_{\partial B(0, a)} T\hat{n}\,d\sigma$ per unit length of the axis, with $\hat{n} = x/a$.

For $b \in \mathbb{R}^2$ put $u^b(x) = \bigl(\log\frac{r}{a} + \frac12 - \frac{a^2}{2r^2}\bigr)b - \bigl(1 - \frac{a^2}{r^2}\bigr)\frac{\langle b, x \rangle}{r^2}\,x$ and $P^b(x) = -\frac{2\mu\langle b, x \rangle}{r^2}$. The following hold.

1. (A flow growing like a logarithm) The pair $(u^b, P^b)$ is a solution on $\Omega$ at rest on the cylinder, and the force with which the fluid pushes the cylinder is $4\pi\mu b$ per unit length of the axis. If $b \ne 0$, then $|u^b(x)| \to \infty$ as $|x| \to \infty$.
2. (There are no others) If $(u, P)$ is a solution on $\Omega$ at rest on the cylinder and $\frac{|u(x)|}{|x|} \to 0$ as $|x| \to \infty$, then there is exactly one $b \in \mathbb{R}^2$ with $u = u^b$, and $P - P^b$ is constant.
3. (Stokes' paradox) Among the solutions on $\Omega$ at rest on the cylinder, the only one with bounded $u$ is $u = 0$. Hence if $U \in \mathbb{R}^2$ is not $0$, there is no solution on $\Omega$ at rest on the cylinder with $u(x) \to U$ as $|x| \to \infty$.
4. (With an outer wall) Let $L > a$ and let $U$ be a real number. The number $\lambda(L) = \log\frac{L}{a} - \frac{L^2 - a^2}{L^2 + a^2}$ is positive and tends to $\infty$ as $L \to \infty$. Among the solutions on $\{a < |x| < L\}$ at rest on the cylinder with $u(x) \to Ue_1$ uniformly as $|x| \to L$, there is one for which the force with which the fluid pushes the cylinder is $\frac{4\pi\mu U}{\lambda(L)}\,e_1$ per unit length of the axis and for which $u(x) \to 0$ as $L \to \infty$ with $x$ fixed. It is written out in the proof.
:::

## 직관

구를 지나는 느린 흐름은 있었습니다([[stokes-flow-past-a-sphere|구를 지나는 느린 흐름]]). 같은 방법을 긴 원기둥에 쓰면 답이 없습니다. 계산을 못하는 것이 아니라 정말로 없습니다.

까닭은 힘에 있습니다. 원기둥이 흐름을 붙잡고 있으면 유체에 힘을 줍니다. 평면에서 점힘이 만드는 속도는 로그로 커지므로, 힘이 있으면 먼 곳의 속도가 끝없이 커집니다. 힘을 주지 않으면 원기둥은 고른 흐름을 겉면에서 멈춰 세울 수 없습니다. 고른 흐름이 오는 것처럼 보이게 하려고 로그의 계수를 줄이면 원기둥 가까이의 흐름까지 함께 사라집니다.

(4)가 이것을 눈으로 보여 줍니다. 바깥 벽을 두면 답이 있습니다. 벽을 멀리 보내면 답은 원기둥 가까이의 어느 점에서나 $0$으로 갑니다. 원기둥이 온 세상을 붙잡아 멈춘 것입니다. 다만 $1/\log(L/a)$의 빠르기라서 몹시 느립니다.

**무엇이 잘못되었는가.** 실제의 가는 막대는 느린 바람 속에서 잘만 서 있고 바람은 그 둘레를 지나갑니다. 잘못된 것은 대류항을 버린 일입니다. [[reynolds-number-and-scaling|레이놀즈 수와 닮은 흐름]]의 (5)에서 대류항은 작은 수 $R$가 곱해져 있지만, 막대에서 거리가 $a/R$ 정도인 곳부터는 남긴 항보다 작지 않습니다. 작은 수를 $0$으로 놓는 일이 공간 전체에서 고르게 옳지는 않은 것입니다. 구에서는 답이 있어서 이 잘못이 드러나지 않았을 뿐입니다.

고치는 방법으로 오센은 대류항 $(u \cdot \nabla)u$를 모두 버리는 대신 먼 곳의 속도 $U$로 실려 가는 항 $(U \cdot \nabla)u$를 남겼습니다. 그 방정식에서는 원기둥을 지나는 흐름이 있다고 알려져 있습니다. 이 항목은 그것을 증명하지 않습니다.

## 증명

:::idea
$x$와 $u$의 내적 $\langle x, u \rangle$의 라플라시안은 압력만으로 적힌다. 압력은 조화함수이므로 각도에 대한 푸리에 계수마다 상미분방정식이 나오고, 그 해를 모두 안다. 벽의 조건과 먼 곳의 조건이 계수를 거의 다 지운다.
:::

:::hint
$\operatorname{lap}\langle x, u \rangle = \langle x, \operatorname{lap} u \rangle + 2\operatorname{div} u$이다.
:::

:::hint
$f'' + \frac{f'}{r} - \frac{m^2f}{r^2} = r^{-m-1}\bigl(r^{2m+1}(r^{-m}f)'\bigr)'$이다.
:::

:::proof
**1의 증명.** $\frac{b}{r^2} - \frac{2\langle b, x \rangle x}{r^4} = \operatorname{grad}\frac{\langle b, x \rangle}{r^2}$이므로, $E$를 점힘이 만드는 스토크스 흐름의 평면의 행렬이라 하면
$$
\begin{aligned}
u^b(x) &= -4\pi E(x)b \\
&\quad + \Bigl(\frac12 - \log a\Bigr)b \\
&\quad - \frac{a^2}{2}\operatorname{grad}\frac{\langle b, x \rangle}{r^2}
\end{aligned}
$$
이다. 첫 항은 그 항목의 (1)에서 $F = -4\pi\mu b$로 둔 것이고 그 압력이 $P^b$이다. $\frac{\langle b, x \rangle}{r^2}$은 $\log|x|$의 편도함수의 일차결합이므로 조화이고, 그 기울기는 발산과 라플라시안이 $0$이어서 압력이 $0$인 해이다. 상수도 그렇다. 그러므로 $(u^b, P^b)$는 원점 밖에서 매끄러운 해이고, $r = a$에서 $u^b = 0$이다. $|u^b| \ge |b|\log\frac{r}{a} - |b|$이므로 마지막 말도 나온다.

원점 밖에서 $\operatorname{div} T = 0$이므로, 원 $|x| = r$마다 $\int T\hat{n}\,d\sigma$는 $r$에 따르지 않는다([[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)과 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (3)의 (iii)). 첫 항의 몫은 점힘이 만드는 스토크스 흐름의 (2)에 의해 $4\pi\mu b$이다. 상수의 몫은 $0$이다. 마지막 항의 응력은 $1/r^3$의 크기이고 원의 둘레는 $2\pi r$이므로 그 몫은 $r \to \infty$에서 $0$으로 가고, $r$에 따르지 않으므로 $0$이다.

**2의 증명.** 준비로 $\Omega$의 함수 $h$에 대하여 $H(r, \theta) = h(r\cos\theta, r\sin\theta)$로 쓴다. $h$가 두 번 연속미분가능하면 연쇄법칙으로
$$
\operatorname{lap} h = \partial_r\partial_rH + \frac1r\partial_rH + \frac{1}{r^2}\partial_\theta\partial_\theta H
$$
이다. 정수 $m \ge 1$과 실수 $\phi$에 대하여
$$
\begin{aligned}
&[h](r) \\
&\ = \frac{1}{\pi}\int_0^{2\pi}H(r, \theta)\cos(m\theta - \phi)\,d\theta
\end{aligned}
$$
로 둔다. [[leibniz-integral-rule|라이프니츠 적분 규칙]]과 $\theta$에 대한 두 번의 부분적분으로
$$
\begin{aligned}
[\operatorname{lap} h] &= D_m[h], \\
D_mf &= f'' + \frac{f'}{r} - \frac{m^2f}{r^2}
\end{aligned}
$$
이다.

*압력.* $P$는 $\Omega$에서 매끄러운 [[harmonic-function-in-rn|조화함수]]이다. $\Omega$에 닫힌 공이 포함되는 열린 공마다, 점힘이 만드는 스토크스 흐름의 (4)의 증명의 첫 계산으로 모든 시험함수 $\varphi$에서 $\int P\operatorname{lap}\varphi = 0$이고, [[weyl-lemma|바일의 보조정리]]의 (3)의 (i)을 쓰면 되기 때문이다. 따라서 $D_m[P] = 0$이고, 둘째 힌트의 식에 의해 $r^{2m+1}(r^{-m}[P])'$이 상수이므로 실수 $\alpha$, $\beta$가 있어 $[P] = \alpha r^m + \beta r^{-m}$이다.

*반지름 방향의 성분.* $h = \langle x, u \rangle$라 하면 $\mu\operatorname{lap} h = \mu\langle x, \operatorname{lap} u \rangle + 2\mu\operatorname{div} u = \langle x, \operatorname{grad} P \rangle$이고, 이것은 $r\,\partial_r$를 $P$에 쓴 것이다. 그러므로 $f = [\langle x, u \rangle]$는
$$
\mu D_mf = m(\alpha r^m - \beta r^{-m})
$$
을 만족한다. $D_m(r^{m+2}) = 4(m + 1)r^m$, $m \ge 2$이면 $D_m(r^{2-m}) = 4(1 - m)r^{-m}$, $D_1(r\log\frac{r}{a}) = \frac{2}{r}$이고 $D_mf = 0$의 해는 $r^m$과 $r^{-m}$의 일차결합이므로, 실수 $c_1, \dots, c_4$가 있어 $m = 1$이면
$$
f = c_1r^3 + c_2r\log\frac{r}{a} + c_3r + \frac{c_4}{r},
$$
$m \ge 2$이면
$$
\begin{aligned}
f &= c_1r^{m+2} + c_2r^{2-m} \\
&\quad + c_3r^m + c_4r^{-m}
\end{aligned}
$$
이다.

*각 방향의 성분.* $u_r = \langle u, (\cos\theta, \sin\theta) \rangle$, $u_\theta = \langle u, (-\sin\theta, \cos\theta) \rangle$라 하면 $\langle x, u \rangle = ru_r$이고, $\operatorname{div} u = 0$은 $\partial_r(ru_r) + \partial_\theta u_\theta = 0$이다. $\cos(m\theta - \phi)$를 곱해 적분하면
$$
f'(r) = -\frac{m}{\pi}\int_0^{2\pi}u_\theta\sin(m\theta - \phi)\,d\theta
$$
이다.

*조건을 쓴다.* $M(r)$를 $|x| = r$에서 $|u|$의 최댓값이라 하면 $|f| \le 2rM(r)$이고 $|f'| \le 2mM(r)$이다. $r \to a$에서 $M(r) \to 0$이므로 $f$의 식을 $r = a$까지 이은 것은 $f(a) = f'(a) = 0$을 만족한다. $r \to \infty$에서 $M(r)/r \to 0$이므로 $f/r^2 \to 0$이다. $m \ge 2$이면 먼저 $c_1 = 0$, 이어서 $c_3 = 0$이고, $f(a) = 0$과 $af'(a) = 0$은 $c_2a^{2-m} + c_4a^{-m} = 0$과 $(2 - m)c_2a^{2-m} - mc_4a^{-m} = 0$이다. 첫 식에 $m$을 곱해 둘째 식에 더하면 $2c_2a^{2-m} = 0$이므로 $c_2 = c_4 = 0$이다. 곧 $f = 0$이다. $m = 1$이면 $c_1 = 0$이고, $f(a) = 0$은 $c_3a + c_4/a = 0$, $f'(a) = 0$은 $c_2 + c_3 - c_4/a^2 = 0$이므로 $c_3 = -\frac{c_2}{2}$, $c_4 = \frac{a^2c_2}{2}$이다. 곧 $f = c_2f_*$이고
$$
f_*(r) = r\log\frac{r}{a} - \frac{r}{2} + \frac{a^2}{2r}
$$
이다.

*각도에 따르지 않는 부분.* $ru_r$의 $\theta$에 대한 평균은 그 도함수가 $-\partial_\theta u_\theta$의 평균인 $0$이므로 상수이고, $r \to a$에서 $0$으로 가므로 $0$이다. $h = -x_2u_1 + x_1u_2 = ru_\theta$라 하고 [[vorticity-equation|소용돌이도]]를 $\omega$로 쓰면 $\mu\operatorname{lap} h = \partial_\theta P + 2\mu\omega$이고 $\omega = \frac1r(\partial_rh - \partial_\theta u_r)$이다. 평균을 취하여 $h$의 평균을 $\bar{h}(r)$라 하면 $\bar{h}'' + \frac{\bar{h}'}{r} = \frac{2\bar{h}'}{r}$, 곧 $(\bar{h}'/r)' = 0$이므로 $\bar{h} = c_5r^2 + c_6$이다. $|\bar{h}| \le rM(r)$이므로 먼 곳에서 $c_5 = 0$, $r \to a$에서 $c_6 = 0$이다.

*맺음.* $m = 1$일 때 $\phi = 0$과 $\phi = \frac{\pi}{2}$의 $c_2$를 $b_1$, $b_2$라 하고 $b = (b_1, b_2)$라 하자. $\langle x, u^b \rangle = f_*(r)\frac{\langle b, x \rangle}{r}$이고 $u^b$도 (2)의 조건을 만족하므로 위의 계산을 $v = u - u^b$에 쓸 수 있다. $v$의 $m = 1$인 $f$는 $\phi = 0$, $\frac{\pi}{2}$에서 $0$이고, $\cos(\theta - \phi) = \cos\phi\cos\theta + \sin\phi\sin\theta$이므로 모든 $\phi$에서 $0$이다. 그러므로 $r > a$마다 $\theta$의 함수 $rv_r$와 $v_\theta$의 평균이 $0$이고, 모든 $m \ge 1$에서 $\cos m\theta$, $\sin m\theta$를 곱한 적분이 $0$이다($v_\theta$에는 $f' = 0$을 $\phi = 0$과 $\phi = -\frac{\pi}{2}$에서 쓴다). 곧 [[fourier-coefficients|푸리에 계수]]의 (4)에 의해 푸리에 계수가 모두 $0$이고, [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 $v = 0$이다. $\langle x, u^b \rangle$의 $m = 1$인 계수가 $b_1f_*$, $b_2f_*$이므로 $b$는 하나뿐이다. $\operatorname{grad}(P - P^b) = \mu\operatorname{lap} v = 0$이고 $\Omega$는 [[connected-space|연결]]이므로 $P - P^b$는 상수이다.

**3의 증명.** $u$가 유계이면 (2)에 의해 $u = u^b$이고, (1)에 의해 $b = 0$이다. $u(x) \to U$인 해는 먼 곳에서 유계이고, $a < |x| \le L$인 곳에서도 $|x| \to a$에서 $0$으로 가는 연속함수이므로 유계이다. 그러면 $u = 0$이고 $U = 0$이다.

**4의 증명.** $\lambda(a) = 0$으로 읽으면
$$
\begin{aligned}
\lambda'(L) &= \frac1L - \frac{4a^2L}{(L^2 + a^2)^2} \\
&= \frac{(L^2 - a^2)^2}{L(L^2 + a^2)^2}
\end{aligned}
$$
이므로 $L > a$에서 $\lambda(L) > 0$이다. $b = \frac{U}{\lambda(L)}e_1$, $k = \frac{U}{2\lambda(L)(L^2 + a^2)}$로 두고
$$
\begin{aligned}
w(x) &= \Bigl(3r^2 - 2a^2 - \frac{a^4}{r^2}\Bigr)e_1 \\
&\quad - 2\Bigl(r^2 - \frac{a^4}{r^2}\Bigr)\frac{x_1x}{r^2}, \\
u &= u^b - kw, \\
P &= P^b - 8k\mu x_1
\end{aligned}
$$
이라 하자. $w = (3r^2e_1 - 2x_1x) - 2a^2e_1 - a^4\operatorname{grad}\frac{x_1}{r^2}$이다. $\operatorname{div}(3r^2e_1 - 2x_1x) = 6x_1 - 6x_1 = 0$이고 $\operatorname{lap}(3r^2e_1 - 2x_1x) = 12e_1 - 4e_1 = 8e_1$이므로 $(w, 8\mu x_1)$은 해이고, 따라서 $(u, P)$도 해이다. $r = a$에서 $w = 0$이다. $r = L$에서 $x_1x$의 계수는
$$
\begin{aligned}
&-\frac{U}{\lambda(L)L^2}\Bigl(1 - \frac{a^2}{L^2}\Bigr) \\
&\quad + \frac{2k}{L^2}\Bigl(L^2 - \frac{a^4}{L^2}\Bigr) = 0
\end{aligned}
$$
이고, $e_1$의 계수는 $\frac{U}{\lambda(L)}$에
$$
\begin{aligned}
&\log\frac{L}{a} + \frac{L^2 - a^2}{2L^2} \\
&\ - \frac{(3L^2 + a^2)(L^2 - a^2)}{2L^2(L^2 + a^2)} \\
&= \log\frac{L}{a} - \frac{L^2 - a^2}{L^2 + a^2} = \lambda(L)
\end{aligned}
$$
를 곱한 $U$이다. 곧 $r = L$에서 $u = Ue_1$이다.

힘은 $u^b$의 몫 $4\pi\mu b$에서 $kw$의 몫을 뺀 것이다. $w$의 세 부분 가운데 $3r^2e_1 - 2x_1x$와 $8\mu x_1$은 평면 전체에서 매끄러운 해이므로 원판 $|x| < a$에서 발산 정리를 쓰면 그 몫은 $0$이고, 나머지 두 부분의 몫은 (1)의 증명에서처럼 $0$이다. 마지막으로 $x$를 고정하면 $L \to \infty$에서 $b \to 0$, $k \to 0$이므로 $u(x) \to 0$이다.
:::

## 예시와 반례

:::example[벽을 아무리 멀리 두어도]
(4)의 힘을 $4\pi\mu U$로 나눈 $1/\lambda(L)$는 다음과 같습니다.

| $L/a$ | $1/\lambda(L)$ |
|---|---|
| $10$ | $0.756$ |
| $10^2$ | $0.277$ |
| $10^3$ | $0.169$ |
| $10^6$ | $0.078$ |

벽까지의 거리가 천 배 늘어도 힘은 몇 분의 일로만 줄어듭니다. 실험이나 수치 계산에서 벽을 멀리 두었으니 벽의 영향이 없다고 말할 수 없습니다. 구에서는 벽의 영향이 $a/L$ 정도로 줄어드는 것과 견주어 봅시다.
:::

:::example[가까이에서 본 흐름의 모양]
$b = e_1$이면 $u^b$의 흐름 함수는 $f_*(r)\sin\theta = \bigl(\log\frac{r}{a} - \frac12 + \frac{a^2}{2r^2}\bigr)x_2$입니다. 앞뒤가 똑같은 모양입니다. 실제의 느린 흐름에서도 원기둥 가까이는 어떤 상수 $k$로 $ku^{e_1}$과 비슷합니다. 다만 $k$를 얼마로 할지는 스토크스 방정식만으로 알 수 없고, 먼 곳의 대류항이 정합니다.
:::

:::counterexample[도는 원기둥]
"평면에서는 원기둥 밖의 느린 흐름이 늘 어긋난다"고 말하면 틀립니다. 각속도 $\Omega_1$로 제자리에서 도는 원기둥의 밖에는 $u = a^2\Omega_1(-x_2, x_1)/r^2$, $P = 0$이라는 해가 있고 먼 곳에서 $0$으로 갑니다. 원기둥이 유체에 주는 힘의 합이 $0$이고 돌림힘만 있기 때문입니다. 역설은 힘의 합이 $0$이 아닐 때의 일입니다.
:::

:::counterexample[거리만큼 커지는 해를 허락하면]
(2)에서 $|u|/|x| \to 0$을 유계로 늦추면 다른 해가 생깁니다. $u = \bigl(1 - \frac{a^2}{r^2}\bigr)(-x_2, x_1)$은 $P = 0$과 함께 원기둥에서 멈추는 해이고 $|u|/|x| < 1$입니다. 멈춘 원기둥 밖의 유체가 먼 곳에서 통째로 도는 흐름입니다.
:::

## 확인 질문

:::check[(1)의 흐름에 상수벡터를 더하여 먼 곳의 속도를 맞출 수는 없는가?]
없습니다. 상수벡터를 더하면 원기둥에서 속도가 $0$이 되지 않습니다. 게다가 $b \ne 0$이면 로그로 커지는 부분이 그대로 남습니다.
:::

:::check[구에서는 왜 같은 어긋남이 생기지 않는가?]
3차원에서 점힘이 만드는 속도는 $1/r$로 줄어듭니다. 구가 유체에 주는 힘 $-6\pi\mu aUe_3$의 영향이 먼 곳에서 사라지므로, 힘이 있어도 먼 곳의 속도를 $Ue_3$으로 맞출 수 있습니다.
:::
