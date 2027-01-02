---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[유한 에너지 함수의 제곱]
$B = B(0, \frac12) \subseteq \mathbb{R}^2$이고, $\beta > 0$일 때 $x \in B - \{0\}$에서 $f_\beta(x) = (\ln(1/\lVert x \rVert))^\beta$으로 둔다.

1. 모든 $\beta > 0$에서 $f_\beta \in \mathcal{R}^2(B - \{0\})$이고, $J_Bf_\beta \in \mathbf{H}^1(B)$인 것은 정확히 $\beta < \frac12$일 때임을 보여라.
2. $J_Bf \in \mathbf{H}^1(B)$이고 $f^2 \in \mathcal{R}^2(B - \{0\})$이지만 $J_B(f^2) \notin \mathbf{H}^1(B)$인 함수 $f$를 들어라.
3. $a < b$이고 $f, g : [a, b] \to \mathbb{R}$가 $\mathbf{H}^1((a, b))$의 원소를 주는 연속함수이면 $fg$도 $\mathbf{H}^1((a, b))$의 원소를 줌을 보여라.
:::

:::solution
**1.** $\rho = \lVert x \rVert$로 쓴다. $s = \ln(1/\rho)$가 한없이 커질 때 $\rho s^{2\beta} = e^{-s}s^{2\beta}$은 $0$으로 가므로 $\rho(\ln(1/\rho))^{2\beta}$은 $0 < \rho < \frac12$에서 유계이다. [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)로 고리에서 적분하고 안쪽 반지름을 $0$으로, 바깥 반지름을 $\frac12$로 보내면 $f_\beta \in \mathcal{R}^2(B - \{0\})$이다.

기울기의 크기는 $\beta\rho^{-1}(\ln(1/\rho))^{\beta - 1}$이므로 같은 방법으로 $s = \ln(1/\rho)$로 바꾸면
$$
\begin{aligned}
&\int_{B - \{0\}}\lVert \operatorname{grad}f_\beta \rVert^2 \\
&\quad = 2\pi\beta^2\int_0^{1/2}\frac{(\ln(1/\rho))^{2\beta - 2}}{\rho}\,d\rho \\
&\quad = 2\pi\beta^2\int_{\ln2}^{\infty}s^{2\beta - 2}\,ds
\end{aligned}
$$
이고, 이것이 유한한 것은 정확히 $2\beta - 2 < -1$, 곧 $\beta < \frac12$일 때이다. 이때 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (3)의 (ii)에 의해 $J_Bf_\beta \in \mathbf{H}^1(B)$이다. 거꾸로 $J_Bf_\beta \in \mathbf{H}^1(B)$이면 $B - \{0\}$으로 제한한 원소의 약한 도함수도 있으므로 그 항목의 (1)의 (ii)에 의해 모든 $\partial_jf_\beta$가 $\mathcal{R}^2(B - \{0\})$에 들고 위의 적분은 유한하다.

**2.** $f = f_{1/3}$으로 둔다. $\frac13 < \frac12$이므로 $J_Bf \in \mathbf{H}^1(B)$이다. $f^2 = f_{2/3}$은 $\mathcal{R}^2(B - \{0\})$의 원소이지만 $\frac23 \ge \frac12$이므로 $J_B(f^2) \notin \mathbf{H}^1(B)$이다. 평면에서는 $\mathbf{H}^1$의 원소를 곱할 때 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)처럼 한쪽이 더 좋은 함수라는 가정이 필요하다.

**3.** $\Omega = (a, b)$, $u = J_\Omega f$, $v = J_\Omega g$라 하자. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (6)에 의해 $J_\Omega f_m \to u$, $J_\Omega g_m \to v$가 $\mathbf{H}^1(\Omega)$에서 성립하는, $[a, b]$에서 연속미분가능한 함수의 열 $(f_m)$, $(g_m)$이 있다. 그 항목의 (2)의 마지막 부등식을 $J_\Omega(f_m - f)$와 $J_\Omega(g_m - g)$에 쓰면 $f_m \to f$, $g_m \to g$가 $[a, b]$에서 고르게 성립한다. 그러므로 $J_\Omega(f_mg_m) \to J_\Omega(fg)$이고
$$
\begin{aligned}
&\mathsf{D}_1J_\Omega(f_mg_m) \\
&\quad = \mathsf{M}_{g_m}\mathsf{D}_1J_\Omega f_m + \mathsf{M}_{f_m}\mathsf{D}_1J_\Omega g_m
\end{aligned}
$$
은 $\mathbf{L}^2(\Omega)$에서 $\mathsf{M}_g\mathsf{D}_1u + \mathsf{M}_f\mathsf{D}_1v$로 수렴한다. [[weak-derivative|약한 도함수]]의 (4)의 (ii)에 의해 이것이 $J_\Omega(fg)$의 약한 도함수이고, $J_\Omega(fg) \in \mathbf{H}^1(\Omega)$이다. 한 변수에서는 $\mathbf{H}^1$의 원소를 유계인 연속함수가 주기 때문에 곱이 공간을 벗어나지 않는다.
:::

:::exercise[모서리의 각이 달라도 같은 에너지]
$0 < \omega \le 2\pi$이고 $\alpha = \frac\pi\omega$이다. $0 < r < 1$, $|\theta| < \frac\omega2$인 점 $(r\cos\theta, r\sin\theta)$ 전체의 집합을 $\Sigma$라 하고, $\Sigma$에서
$$
h(r\cos\theta, r\sin\theta) = r^\alpha\cos(\alpha\theta)
$$
로 둔다.

1. $J_\Sigma h \in \mathbf{H}^1(\Sigma)$이고 $\omega$가 무엇이든 $\lVert \mathsf{D}J_\Sigma h \rVert^2 = \frac\pi2$임을 보여라.
2. $\lVert J_\Sigma h \rVert^2 = \dfrac{\omega^2}{4(\pi + \omega)}$임을 보여라.
3. $\Sigma \cap B(0, s)$에서의 에너지가 전체의 절반인 $s$를 $\omega$로 나타내고, $\omega = \frac\pi2$, $\pi$, $2\pi$에서 그 값을 비교하라.
:::

:::solution
$|\theta| < \frac\omega2 \le \pi$이므로 $(r, \theta)$를 $(r\cos\theta, r\sin\theta)$로 보내는 사상은 $(0, 1) \times (-\frac\omega2, \frac\omega2)$에서 $\Sigma$로의 매끄러운 전단사이고 야코비 행렬식은 $r$이다. 따라서 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)과 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)로 적분을 $r$와 $\theta$로 나누어 셈할 수 있다.

**1.** $r$에 대한 미분계수는 $\alpha r^{\alpha - 1}\cos(\alpha\theta)$이고 $\theta$에 대한 미분계수를 $r$로 나눈 것은 $-\alpha r^{\alpha - 1}\sin(\alpha\theta)$이므로 기울기의 크기의 제곱은 $\alpha^2r^{2\alpha - 2}$이다. 그러므로
$$
\begin{aligned}
\int_\Sigma\lVert \operatorname{grad}h \rVert^2 &= \omega\int_0^1\alpha^2r^{2\alpha - 1}\,dr \\
&= \frac{\omega\alpha}{2} = \frac\pi2
\end{aligned}
$$
이다. $|h| \le 1$이고 $\Sigma$는 유계이므로 $h \in \mathcal{R}^2(\Sigma)$이고, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $J_\Sigma h \in \mathbf{H}^1(\Sigma)$이며 에너지는 $\frac\pi2$이다.

**2.** $\alpha\omega = \pi$이므로
$$
\begin{aligned}
\int_{-\omega/2}^{\omega/2}\cos^2(\alpha\theta)\,d\theta &= \frac\omega2 + \frac{\sin(\alpha\omega)}{2\alpha} \\
&= \frac\omega2
\end{aligned}
$$
이고
$$
\begin{aligned}
\lVert J_\Sigma h \rVert^2 &= \frac\omega2\int_0^1r^{2\alpha + 1}\,dr \\
&= \frac{\omega}{4(\alpha + 1)} = \frac{\omega^2}{4(\pi + \omega)}
\end{aligned}
$$
이다. $\omega = 2\pi$이면 $\frac\pi3$이다.

**3.** $0 < s \le 1$이면 1의 셈에서 적분 구간을 $(0, s)$로 바꾸어 $\Sigma \cap B(0, s)$에서의 에너지가 $\frac\pi2s^{2\alpha}$임을 안다. 이것이 $\frac\pi4$인 것은 정확히
$$
s = 2^{-1/(2\alpha)} = 2^{-\omega/(2\pi)}
$$
일 때이다. $\omega = \frac\pi2$이면 $2^{-1/4}$, 약 $0.84$이고, $\omega = \pi$이면 $2^{-1/2}$, 약 $0.71$이며, $\omega = 2\pi$이면 $\frac12$이다. 전체 에너지는 같지만 각이 클수록 꼭짓점 가까이에 몰린다.
:::

:::exercise[꼭짓점 하나를 눈감아 주면 생기는 둘째 해]
$\pi < \omega < 2\pi$이고 $\alpha$, $\Sigma$, $h$는 [[reentrant-corner-example|안으로 꺾인 모서리]]의 것이다. $\Sigma$에서
$$
k(x) = \bigl(\lVert x \rVert^{-2\alpha} - 1\bigr)h(x)
$$
로 둔다.

1. $k$는 $\Sigma$ 위의 조화함수이고 $\Sigma$에서 양수이며, $0$이 아닌 모든 $p \in \partial\Sigma$에서 $x \in \Sigma$가 $p$에 다가갈 때 $k(x) \to 0$임을 보여라.
2. $k \in \mathcal{R}^2(\Sigma)$이지만 $J_\Sigma k \notin \mathbf{H}^1(\Sigma)$임을 보여라.
3. $\Sigma$에서 $-\operatorname{lap}u = 0$의 디리클레 문제의 약한 해는 $0$뿐이다. $k$가 이것과 어긋나지 않는 까닭을 말하라.
:::

:::solution
$\rho = \lVert x \rVert$, $x = (\rho\cos\theta, \rho\sin\theta)$, $|\theta| < \frac\omega2$로 쓰면 $k = (\rho^{-\alpha} - \rho^\alpha)\cos(\alpha\theta)$이다.

**1.** $\phi(x) = \rho^{-2\alpha} - 1$로 두자. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)의 식에 의해 $\operatorname{grad}\phi = -2\alpha\rho^{-2\alpha - 2}x$이고
$$
\begin{aligned}
\operatorname{lap}\phi &= 2\alpha(2\alpha + 1)\rho^{-2\alpha - 2} \\
&\quad - 2\alpha\rho^{-2\alpha - 2} \\
&= 4\alpha^2\rho^{-2\alpha - 2}
\end{aligned}
$$
이다. $t > 0$일 때 $h(tx) = t^\alpha h(x)$이므로 $t = 1$에서 미분하면 $\langle x, \operatorname{grad}h(x) \rangle = \alpha h(x)$이다. 안으로 꺾인 모서리의 (1)에 의해 $\operatorname{lap}h = 0$이므로
$$
\begin{aligned}
\operatorname{lap}k &= h\operatorname{lap}\phi + 2\langle \operatorname{grad}\phi, \operatorname{grad}h \rangle \\
&= (4\alpha^2 - 4\alpha^2)\rho^{-2\alpha - 2}h = 0
\end{aligned}
$$
이다. $\Sigma$에서 $0 < \rho < 1$이고 $|\alpha\theta| < \frac\pi2$이므로 $k > 0$이다.

$p \in \partial\Sigma$이고 $p \ne 0$이면 $\lVert p \rVert = 1$이거나 $p$의 각이 $\pm\frac\omega2$이다. $\frac\omega2 < \pi$이므로 $k$의 식은 $p$의 둘레에서도 연속인 함수를 정하고, $\rho = 1$에서는 첫 인수가, 각이 $\pm\frac\omega2$인 곳에서는 $\cos(\pm\frac\pi2) = 0$이므로 둘째 인수가 $0$이다. 따라서 $k(x) \to 0$이다.

**2.** $0 \le k \le \rho^{-\alpha}$이고 $\alpha < 1$이므로 극좌표로 적분하면
$$
\int_\Sigma k^2 \le \omega\int_0^1r^{1 - 2\alpha}\,dr = \frac{\omega}{2 - 2\alpha}
$$
이다. 그러므로 $k \in \mathcal{R}^2(\Sigma)$이다.

$k$의 $\rho$에 대한 미분계수와, $\theta$에 대한 미분계수를 $\rho$로 나눈 것의 제곱을 더하면
$$
\begin{aligned}
&\lVert \operatorname{grad}k \rVert^2 \\
&\ = \alpha^2(\rho^{-\alpha - 1} + \rho^{\alpha - 1})^2\cos^2(\alpha\theta) \\
&\quad + \alpha^2(\rho^{-\alpha - 1} - \rho^{\alpha - 1})^2\sin^2(\alpha\theta) \\
&\ \ge \alpha^2\rho^{-2\alpha - 2}(1 - \rho^{2\alpha})^2
\end{aligned}
$$
이다. $s = 2^{-1/(2\alpha)}$로 두면 $0 < \rho < s$에서 $1 - \rho^{2\alpha} > \frac12$이므로
$$
\begin{aligned}
\int_\Sigma\lVert \operatorname{grad}k \rVert^2 &\ge \frac{\omega\alpha^2}{4}\int_0^sr^{-2\alpha - 1}\,dr \\
&= \infty
\end{aligned}
$$
이다. $J_\Sigma k \in \mathbf{H}^1(\Sigma)$라면 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (ii)에 의해 $\partial_1k$, $\partial_2k$가 $\mathcal{R}^2(\Sigma)$에 들어야 하므로 모순이다.

**3.** 디리클레 문제의 약한 해는 $\mathbf{H}^1_0(\Sigma)$의 원소이어야 한다. 2에 의해 $J_\Sigma k$는 $\mathbf{H}^1(\Sigma)$에도 들지 않으므로 약한 해가 아니다. 방정식을 안에서 만족하고 꼭짓점 하나만 빼고 경계에서 $0$으로 간다는 것만으로는 해가 하나로 정해지지 않는다. 제곱적분가능하다는 것을 더해도 그렇다. 해를 하나로 정하는 것은 에너지가 유한하다는 조건이 함께 든 $\mathbf{H}^1_0(\Sigma)$이다.
:::

:::exercise[틈의 위와 아래가 대칭이면 틈이 보이지 않는다]
$Q = (-1, 1) \times (-1, 1)$, $N = \{x \in Q : x_2 = 0,\ x_1 \le 0\}$, $S = Q - N$이고
$$
\begin{aligned}
Q_+ &= \{x \in Q : x_2 > 0\}, \\
Q_- &= \{x \in Q : x_2 < 0\}
\end{aligned}
$$
이다. $T(x) = (x_1, -x_2)$로 둔다. $T$는 $S$를 $S$로 보낸다.

1. $u \in \mathbf{H}^1(S)$이고 $T^*u = u$이면 $\operatorname{res}_Sw = u$인 $w \in \mathbf{H}^1(Q)$가 있음을 보여라.
2. $u \in \mathbf{H}^1(S)$이고 $u_{\mathrm{o}} = \frac12(u - T^*u)$라 하자. $\operatorname{res}_Sw = u$인 $w \in \mathbf{H}^1(Q)$가 있는 것은 정확히 $\mathsf{s}^2_0(\operatorname{res}_{Q_+}u_{\mathrm{o}}) = 0$일 때임을 보여라.
:::

:::solution
**준비.** $N$은 $Q$에서 뺄 수 있는 집합이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)과 (2)의 (ii)에 의해 $\operatorname{res}_S : \mathbf{L}^2(Q) \to \mathbf{L}^2(S)$는 전단사이다. $u \in \mathbf{H}^1(S)$이고 $w \in \mathbf{L}^2(Q)$가 $\operatorname{res}_Sw = u$인 원소이면, $Q_+$와 $Q_-$는 $S$에 포함되므로 $\operatorname{res}_{Q_\pm}w = \operatorname{res}_{Q_\pm}u \in \mathbf{H}^1(Q_\pm)$이다. [[gluing-and-extension-across-circles-and-faces|이어 붙이기와 바깥으로 늘이기]]의 (1)의 (ii)에 의해
$$
\begin{gathered}
w \in \mathbf{H}^1(Q)\text{인 것은 정확히} \\
\mathsf{s}^2_0(\operatorname{res}_{Q_+}u) = \mathsf{s}^2_0(\operatorname{res}_{Q_-}u)
\end{gathered}
\qquad (*)
$$
일 때이다.

또 $z \in \mathbf{H}^1(Q_+)$이고 $T^*z$가 $T : Q_- \to Q_+$에 의한 당김이면
$$
\mathsf{s}^2_0(T^*z) = \mathsf{s}^2_0z
$$
이다. $z = J_{Q_+}f$이고 $f \in C^\infty(\overline{Q_+})$이면 $f(T(y, 0)) = f(y, 0)$이므로 성립하고, $T^*$와 $\mathsf{s}^2_0$은 $\mathbf{H}^1$의 노름에 대하여 연속이므로 [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]]의 (1)의 조밀성에 의해 모든 $z$에서 성립한다.

**1.** $T^*u = u$이면 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (iv)에 의해 $\operatorname{res}_{Q_-}u = T^*(\operatorname{res}_{Q_+}u)$이다. 그러므로 두 경계 자취가 같고 $(*)$에서 $w \in \mathbf{H}^1(Q)$이다.

**2.** $u_{\mathrm{e}} = \frac12(u + T^*u)$라 하자. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (2)에 의해 $T^*u \in \mathbf{H}^1(S)$이므로 $u_{\mathrm{e}}, u_{\mathrm{o}} \in \mathbf{H}^1(S)$이고, $u = u_{\mathrm{e}} + u_{\mathrm{o}}$이다. $T \circ T$가 항등사상이므로 $T^*u_{\mathrm{e}} = u_{\mathrm{e}}$이고 $T^*u_{\mathrm{o}} = -u_{\mathrm{o}}$이다. 1에 의해 $u_{\mathrm{e}}$는 $\mathbf{H}^1(Q)$의 원소의 제한이므로, $u$가 그런 제한인 것은 정확히 $u_{\mathrm{o}}$가 그런 제한일 때이다. $\operatorname{res}_{Q_-}u_{\mathrm{o}} = -T^*(\operatorname{res}_{Q_+}u_{\mathrm{o}})$이므로
$$
\mathsf{s}^2_0(\operatorname{res}_{Q_-}u_{\mathrm{o}}) = -\mathsf{s}^2_0(\operatorname{res}_{Q_+}u_{\mathrm{o}})
$$
이고, $(*)$를 $u_{\mathrm{o}}$에 쓰면 두 경계 자취가 같은 것은 정확히 $\mathsf{s}^2_0(\operatorname{res}_{Q_+}u_{\mathrm{o}}) = 0$일 때이다.
:::

:::exercise[직사각형끼리는 절반까지만 낮아진다]
$a, b > 0$이고 $Q = (0, a) \times (0, b)$이다. $P \subseteq Q$는 직사각형, 곧 $\ell, t > 0$인 어떤 상자 $(0, \ell) \times (0, t)$를 직교행렬로 옮기고 평행이동한 것이다.

1. $\mu_2(P) > \dfrac{\pi^2}{a^2 + b^2}$임을 보여라.
2. $\mu_2(P) > \dfrac12\mu_2(Q)$임을 보여라.
3. $c > \frac12$이면 모든 $Q$와 $P$에서 $\mu_2(P) \ge c\,\mu_2(Q)$라고 말할 수 없음을 보여라.
:::

:::solution
**1.** $\ell \ge t$라 해도 된다. 좌표를 바꾸는 행렬도 직교행렬이기 때문이다. [[neumann-eigenvalues|노이만 고윳값]]의 (5)와 (6)에 의해 $\mu_2(P) = \frac{\pi^2}{\ell^2}$이다.

$0 < \delta < \frac12$일 때 상자의 두 점 $(\delta\ell, \delta t)$와 $((1 - \delta)\ell, (1 - \delta)t)$ 사이의 거리는 $(1 - 2\delta)\sqrt{\ell^2 + t^2}$이고, 직교행렬과 평행이동은 거리를 지킨다. 한편 $Q$의 두 점은 좌표의 차가 각각 $a$와 $b$보다 작으므로 거리가 $\sqrt{a^2 + b^2}$보다 작다. $\delta$를 $0$으로 보내면 $\ell^2 + t^2 \le a^2 + b^2$이고, $t > 0$이므로 $\ell^2 < a^2 + b^2$이다. 여기서 부등식이 나온다.

**2.** $a$와 $b$ 가운데 작지 않은 것을 $d$라 하면 노이만 고윳값의 (6)에 의해 $\mu_2(Q) = \frac{\pi^2}{d^2}$이고 $a^2 + b^2 \le 2d^2$이다. 1에 의해
$$
\mu_2(P) > \frac{\pi^2}{a^2 + b^2} \ge \frac{\pi^2}{2d^2} = \frac12\mu_2(Q)
$$
이다.

**3.** $a = b = 1$로 두고 [[neumann-eigenvalues-are-not-monotone|노이만 고윳값은 영역에 단조가 아니다]]의 $R_{\ell,t}$를 쓰자. $\frac{\sqrt2}{2} \le \ell < \sqrt2$이고 $t = \sqrt2 - \ell$이면 $0 < t \le \ell$이고 $\ell + t = \sqrt2$이므로 그 항목의 (1)에 의해 $P = R_{\ell,t} \subseteq Q$이고
$$
\frac{\mu_2(P)}{\mu_2(Q)} = \frac{1}{\ell^2}
$$
이다. $\ell$을 $\sqrt2$로 보내면 이 비는 $\frac12$로 가므로 $c > \frac12$이면 비가 $c$보다 작은 $P$가 있다.
:::

:::exercise[얇은 벽이 두 목록을 반대쪽으로 민다]
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고 $N$은 $\Omega$에서 뺄 수 있는 집합이다. $\Omega$와 $\Omega - N$에서 모두 $\mathbf{H}^1$에서 $\mathbf{L}^2$로의 포함사상이 콤팩트 작용소라고 하자.

1. 모든 자연수 $k$에서
   $$
   \begin{gathered}
   \mu_k(\Omega - N) \le \mu_k(\Omega), \\
   \lambda_k(\Omega) \le \lambda_k(\Omega - N)
   \end{gathered}
   $$
   임을 보여라.
2. $n \ge 2$이고 $N$이 유한집합이면 1의 두 부등식은 모든 $k$에서 등식임을 보여라.
3. $m \ge 2$가 자연수이고 $Q = (0, 1) \times (0, 1)$에서 $x_1$이 $\frac1m, \frac2m, \dots, \frac{m-1}{m}$ 가운데 하나인 점을 모두 뺀 것을 $Q_m$이라 하자. $Q_m$의 노이만 고윳값 $\mu_1(Q_m), \dots, \mu_{2m}(Q_m)$과 디리클레 고윳값 $\lambda_1(Q_m)$을 구하라.
:::

:::solution
**1.** $S = \operatorname{res}_{\Omega - N} : \mathbf{H}^1(\Omega) \to \mathbf{H}^1(\Omega - N)$이라 하자. $N$이 뺄 수 있는 집합이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)에 의해 제한은 $\mathbf{L}^2$의 노름을 지키고, [[weak-derivative|약한 도함수]]의 (5)의 (i)에 의해 $\mathsf{D}_j(Su) = \operatorname{res}_{\Omega - N}(\mathsf{D}_ju)$이므로 $S$는 $\mathbf{H}^1$의 노름도 지킨다. 형식 $\langle v, u \rangle_{\mathbf{H}^1}$의 고윳값의 목록은 두 열린집합에서 각각 $1 + \mu_k(\Omega)$와 $1 + \mu_k(\Omega - N)$이므로, [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (2)에 의해 $\mu_k(\Omega - N) \le \mu_k(\Omega)$이다. 둘째 부등식은 $\Omega - N \subseteq \Omega$와 그 항목의 (3)의 (i)이다.

**2.** [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 (3)에 의해 $S$는 전단사이므로 $S^{-1}$도 두 노름을 지킨다. 같은 비교를 $S^{-1}$에 쓰면 $\mu_k(\Omega) \le \mu_k(\Omega - N)$이다. 또 [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 영 연장은 $\mathbf{H}^1_0(\Omega - N)$에서 $\mathbf{H}^1_0(\Omega)$로의 전단사이고, [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $\mathbf{L}^2$의 노름과 약한 기울기의 노름을 지킨다. 그 역에 같은 비교를 쓰면 $\lambda_k(\Omega - N) \le \lambda_k(\Omega)$이다.

**3.** $Q_m$은 $i = 1, \dots, m$에 대한 직사각형 $P_i = (\frac{i-1}{m}, \frac im) \times (0, 1)$의 합집합이다. $Q_m$의 포함사상은 $P_i$로의 제한, $P_i$의 포함사상, 영 연장을 합성한 것을 $i$에 대하여 더한 것이다. $P_i$의 포함사상은 [[rellich-theorem|렐리히 정리]]의 (2)의 (i)에 의해 콤팩트 작용소이므로 [[compact-operator|콤팩트 작용소]]의 (3)에 의해 $Q_m$의 포함사상도 콤팩트 작용소이다.

소볼레프 공간 𝐇¹(Ω)의 (2)의 (ii)를 되풀이하면 $\mathbf{H}^1(Q_m)$의 원소는 $P_i$마다 $\mathbf{H}^1(P_i)$의 원소를 하나씩 고른 것이다. 한 조각에서만 $0$이 아닌 $v$로 시험하면, $e \in N_\mu(Q_m)$인 것은 정확히 모든 $i$에서 $\operatorname{res}_{P_i}e \in N_\mu(P_i)$일 때이다. 따라서 $\dim N_\mu(Q_m)$은 $\dim N_\mu(P_i)$의 합이다. [[neumann-eigenvalues|노이만 고윳값]]의 (5)와 (6)에 의해 $P_i$의 목록은 $0$ 이상인 정수 $p$, $q$에 대한 $\pi^2(m^2p^2 + q^2)$이고, $m \ge 2$이므로 처음 두 값은 $0$과 $\pi^2$이며 각각 한 번씩만 나온다. 그러므로
$$
\begin{gathered}
\mu_1(Q_m) = \dots = \mu_m(Q_m) = 0, \\
\mu_{m+1}(Q_m) = \dots = \mu_{2m}(Q_m) = \pi^2
\end{gathered}
$$
이다.

[[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (8)을 되풀이하면 $Q_m$의 디리클레 고윳값의 목록은 $P_i$들의 목록을 합친 것이고, 그 (2)와 (5)의 (iii)에 의해 $P_i$마다 첫째 값은 $\pi^2(m^2 + 1)$이다. 따라서 $\lambda_1(Q_m) = \pi^2(m^2 + 1)$이다. $m$이 커지면 $0$인 노이만 고윳값은 점점 많아지고 첫째 디리클레 고윳값은 한없이 커진다.
:::
