---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[꺾인 퍼텐셜의 처음 두 준위]
$n = 1$, $V(x) = |x|$이고 $a(u, v) = \frac12\langle \mathsf{D}u, \mathsf{D}v \rangle + \langle |x|^{1/2}u, |x|^{1/2}v \rangle$의 준위를 $\mu_1 \le \mu_2 \le \cdots$라 하자([[rayleigh-ritz-method|레일리–리츠 방법]]의 (4)의 (i)).

1. $b_0, b_1 > 0$일 때 시험함수 $\varphi_0(x) = e^{-b_0x^2}$, $\varphi_1(x) = xe^{-b_1x^2}$의 생성 $F$에서 $\lambda_1^F$와 $\lambda_2^F$를 구하고, $b_0$과 $b_1$을 가장 좋게 골라 $\mu_1$과 $\mu_2$의 위쪽 한계를 구하라.
2. $\varphi_1$ 하나만 쓴 계산이 $\mu_2$의 한계라고 말할 수 있는가?
3. 1의 값을 에어리 함수로 얻는 준위와 견주어라.
:::

:::solution
**1.** $\varphi_0$은 짝함수, $\varphi_1$은 홀함수이므로 $\langle \varphi_0, \varphi_1 \rangle = 0$이고 $a(\varphi_0, \varphi_1) = 0$이다. 레일리–리츠 방법의 두 행렬은 대각행렬이고, $\lambda$의 두 값은 시험함수마다의 에너지의 비이다. $b > 0$일 때
$$
\begin{gathered}
\int_{\mathbb{R}}e^{-2bx^2}\,dx = \sqrt{\frac{\pi}{2b}}, \\
\int_{\mathbb{R}}x^2e^{-2bx^2}\,dx = \frac{1}{4b}\sqrt{\frac{\pi}{2b}}, \\
\int_{\mathbb{R}}|x|e^{-2bx^2}\,dx = \frac{1}{2b}, \\
\int_{\mathbb{R}}|x|^3e^{-2bx^2}\,dx = \frac{1}{4b^2}
\end{gathered}
$$
이고, 이것으로 계산하면
$$
\begin{aligned}
\frac{a(\varphi_0, \varphi_0)}{\lVert \varphi_0 \rVert^2} &= \frac{b_0}{2} + \frac{1}{\sqrt{2\pi b_0}}, \\
\frac{a(\varphi_1, \varphi_1)}{\lVert \varphi_1 \rVert^2} &= \frac{3b_1}{2} + \sqrt{\frac{2}{\pi b_1}}
\end{aligned}
$$
이다. 첫째는 $b_0^{3/2} = (2\pi)^{-1/2}$에서 가장 작고 그때 둘째 항이 $b_0$과 같다. 둘째는 $b_1^{3/2} = \frac13\sqrt{2/\pi}$에서 가장 작고 그때 둘째 항이 $3b_1$과 같다. 따라서
$$
\begin{aligned}
\lambda_1^F &= \frac32(2\pi)^{-1/3} = 0.81288\ldots, \\
\lambda_2^F &= \frac92\Bigl(\frac{2}{9\pi}\Bigr)^{1/3} \\
&= 1.86105\ldots
\end{aligned}
$$
이고, 레일리–리츠 방법의 (1)에 의해 $\mu_1 \le 0.8129$, $\mu_2 \le 1.8611$이다.

**2.** 그 계산만으로는 말할 수 없다. $1$차원 공간 $\{c\varphi_1\}$에서 (1)이 주는 것은 $\mu_1 \le 1.8611$이다. $\mu_2$에 대한 한계는 $2$차원 공간이 있어야 나온다. 여기서는 $\varphi_0$을 함께 넣은 $F$에서 $\lambda_2^F$가 $\varphi_1$의 에너지와 같았으므로 $\mu_2 \le 1.8611$이 된다.

**3.** $\psi(x) = \operatorname{Ai}\bigl(2^{1/3}(|x| - E)\bigr)$은 $x \ne 0$에서 $-\frac12\psi'' + |x|\psi = E\psi$를 만족한다([[airy-function|에어리 함수]]의 (1)). 짝함수로 읽으면 $\operatorname{Ai}'(-2^{1/3}E) = 0$일 때, $x < 0$에서 부호를 바꾸어 홀함수로 읽으면 $\operatorname{Ai}(-2^{1/3}E) = 0$일 때 원점에서 매끄럽게 이어진다. 컴퓨터로 구한 처음 두 값은 $0.80862$와 $1.85576$이다(계산한 값이며, 이것이 $\mu_1$, $\mu_2$라는 것을 여기서 증명하지는 않는다). 1의 한계는 각각 약 $0.5\%$, $0.3\%$ 크다. 매개변수가 하나뿐인 함수로 얻은 것치고 잘 맞는 것은 시험함수의 오차가 에너지에는 제곱으로 들어가기 때문이다((3)의 (i)).
:::

:::exercise[바닥 에너지를 양쪽에서 가두기]
원 위의 입자에 퍼텐셜 $g\cos x$를 더한 $A_g = A^0 + g\mathsf{M}_{\cos x}$의 스펙트럼의 가장 작은 값을 $\lambda_1$이라 하자. $A^0$은 [[particle-on-a-circle|원 위의 입자]]의 $\theta = 0$인 작용소이다. $g = \frac{1}{10}$에서 $\lambda_1$의 위쪽과 아래쪽 한계를 구하려고 한다.

1. [[perturbation-of-an-isolated-eigenvalue|외딴 고윳값의 섭동]]을 쓸 수 있는가?
2. 시험벡터 $1$과 [[residual-bounds-for-eigenvalues|나머지로 재는 고윳값의 오차]]의 (3)으로 $0 < g < \frac12$에서 쓸 수 있는 한계를 구하라. $\zeta$를 어떻게 얻었는지 밝혀라.
3. 시험벡터 $1 - 2g\cos x$로 되풀이하여 $g = \frac{1}{10}$에서 $\lambda_1$이 드는 구간을 구하라.
:::

:::solution
**1.** $A^0$의 고윳값은 $0, \frac12, \frac12, 2, \dots$이므로 $\lambda = 0$에서 $d = \frac12$이고 $\lVert \mathsf{M}_{\cos x} \rVert_{\mathrm{op}} \le 1$이다. 이 어림으로는 $\beta \le 2g = \frac15$만 알 수 있고 가정 $\beta \le \frac18$을 확인할 수 없다. 실제로 $\lVert \mathsf{M}_{\cos x} \rVert_{\mathrm{op}} = 1$이어서($x = 0$ 가까이에 모인 함수를 넣어 본다) $\beta = \frac15$이다. 그 항목의 한계는 쓸 수 없다.

**2.** $g\cos x \ge -g$이므로 스펙트럼은 아래로 유계인 닫힌집합이고 $\lambda_1$이 있다. 상수함수와 직교하는 $z \in D(A^0)$에서는 $A^0$의 고윳값 $0$이 빠지므로
$$
\langle A_gz, z \rangle \ge \Bigl(\frac12 - g\Bigr)\lVert z \rVert^2
$$
이다. 나머지로 재는 고윳값의 오차의 (7)을 상수함수 $w$에 쓰면 $\zeta = \frac12 - g$ 아래의 스펙트럼은 많아야 한 점이다. $\eta < \zeta$이면 $\lambda_1 \le \eta$가 그 한 점이므로 $(\lambda_1, \zeta)$에는 스펙트럼이 없고 (3)을 쓸 수 있다.

아래에서 $\langle\!\langle f \rangle\!\rangle$는 한 주기의 평균 $\frac{1}{2\pi}\int_0^{2\pi}f$이다. 시험벡터 $1$에서 $A_g1 = g\cos x$이고 $s_0 = 1$, $s_1 = 0$, $s_2 = \frac{g^2}{2}$이므로(평균으로 셈했다) $\eta = 0$, $\varepsilon^2 = \frac{g^2}{2}$이다. $0 < g < \frac12$에서
$$
-\frac{g^2}{1 - 2g} \le \lambda_1 \le 0
$$
이다. $g = \frac1{10}$이면 $[-0.0125, 0]$이다.

**3.** $y = 1 - 2g\cos x$이면 $A^0y = -g\cos x$이고 $g\cos x \cdot y = g\cos x - 2g^2\cos^2x$이므로
$$
\begin{aligned}
A_gy &= -2g^2\cos^2x \\
&= -g^2(1 + \cos2x)
\end{aligned}
$$
이다. $g$의 일차항이 지워졌다. 평균을 내면
$$
\begin{aligned}
s_0 &= \langle\!\langle y^2 \rangle\!\rangle = 1 + 2g^2, \\
s_1 &= \langle\!\langle (A_gy)\,y \rangle\!\rangle = -g^2, \\
s_2 &= \langle\!\langle (A_gy)^2 \rangle\!\rangle = \tfrac32g^4
\end{aligned}
$$
이므로
$$
\begin{aligned}
\eta &= -\frac{g^2}{1 + 2g^2}, \\
\varepsilon^2 &= \frac{s_2}{s_0} - \eta^2 \\
&= \frac{g^4(\frac12 + 3g^2)}{(1 + 2g^2)^2}
\end{aligned}
$$
이다. $g = \frac1{10}$이면 $\eta = -\frac{1}{102} = -0.0098039\ldots$, $\varepsilon^2 = 5.0942 \times 10^{-5}$이고 $\zeta - \eta = 0.4098\ldots$이다. 따라서
$$
-0.009929 \le \lambda_1 \le -0.009803
$$
이다. 폭은 2의 $0.0125$에서 $1.3 \times 10^{-4}$으로 줄었다. 행렬로 바꾸어 계산한 값은 $-0.0098312$로 이 안에 있다. 같은 시험벡터의 $\eta$만으로는 위쪽 한계만 얻고, 아래쪽 한계는 나머지와 $\zeta$가 준다.
:::

:::exercise[일차에서 갈라지지 않는 두 준위]
[[particle-on-a-circle|원 위의 입자]]의 $A^0$에서 고윳값 $\frac12$은 두 번 나온다. $|g| \le \frac{1}{16}$이라 하자.

1. $A^0 + g\mathsf{M}_{\cos2x}$에서 $\frac12$ 가까이의 두 고윳값은 일차로 어떻게 갈라지는가?
2. $A^0 + g\mathsf{M}_{\cos x}$에서는 일차의 행렬이 $0$임을 보여라. 이때 [[perturbation-of-an-isolated-eigenvalue|외딴 고윳값의 섭동]]의 (5)에서 무엇을 알 수 있는가?
3. 2의 퍼텐셜에서 짝함수와 홀함수를 나누어, 두 고윳값이 $\frac12 + \frac{5g^2}{6}$과 $\frac12 - \frac{g^2}{6}$에서 각각 얼마나 떨어져 있는지 어림하라. $0 < |g| < \frac{1}{20}$이면 두 고윳값이 다름을 보여라.
:::

:::solution
$\frac12$에 가장 가까운 다른 고윳값은 $0$이므로 $d = \frac12$이고, 두 퍼텐셜의 작용소 노름은 $1$ 이하이다. 따라서 $\beta \le 2|g| \le \frac18$이다. $M$의 정규직교 기저로 $c = \frac{1}{\sqrt\pi}\cos x$, $s = \frac{1}{\sqrt\pi}\sin x$를 쓴다.

**1.** $\cos^2x = \frac12(1 + \cos2x)$, $\sin^2x = \frac12(1 - \cos2x)$이므로 $\langle \cos2x\,c, c \rangle = \frac12$, $\langle \cos2x\,s, s \rangle = -\frac12$이고 $\langle \cos2x\,c, s \rangle = 0$이다. (5)에 의해 두 고윳값은 $\frac12 - \frac{|g|}{2}$와 $\frac12 + \frac{|g|}{2}$에서 각각 $6g^2$ 이내에 있다. 간격은 $|g|$ 정도이다.

**2.** $\cos^3x$, $\cos x\sin^2x$, $\cos^2x\sin x$의 한 주기의 적분은 모두 $0$이므로 일차의 행렬은 $0$이다. (5)는 두 고윳값이 $\frac12$에서 $6g^2$ 이내에 있다는 것만 말한다. 둘이 갈라지는지는 알 수 없다.

**3.** $H$의 원소 가운데 짝함수(곧 $f(2\pi - x) = f(x)$)가 주는 것의 닫힌 부분공간을 $H_+$라 하자. 그 직교여공간 $H_-$는 홀함수의 것이다. 뒤집기 $R$은 $D(A^0)$을 자신으로 보내고 $A^0$, $\mathsf{M}_{\cos x}$와 교환하므로 직교사영 $\frac12(1 + R)$도 그렇고, [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 (8)에 의해 $A^0 + g\mathsf{M}_{\cos x}$는 두 부분의 자기수반작용소로 나뉘며 스펙트럼은 둘의 합집합이다. 두 부분에서 $\frac12$은 각각 한 번만 나오는 고윳값이므로 (3)을 쓴다.

**짝인 부분.** 기저는 $1, \cos x, \cos2x, \dots$의 상수배이고 고윳값은 $0, \frac12, 2, \dots$이다. $d = \frac12$이고 $e = c$이다.
$$
\begin{aligned}
Be &= \frac{\cos^2x}{\sqrt\pi} = \frac{1 + \cos2x}{2\sqrt\pi}, \\
SBe &= \frac{1}{2\sqrt\pi}\Bigl(\frac{1}{0 - \frac12} + \frac{\cos2x}{2 - \frac12}\Bigr) \\
&= \frac{1}{2\sqrt\pi}\Bigl(-2 + \frac23\cos2x\Bigr)
\end{aligned}
$$
이므로 $b = 0$이고
$$
\begin{aligned}
\langle SBe, Be \rangle &= \frac{1}{4\pi}\Bigl(-4\pi + \frac{2\pi}{3}\Bigr) \\
&= -\frac56
\end{aligned}
$$
이다. 고윳값은 $\frac12 + \frac{5g^2}{6}$에서 $\frac92 \cdot \frac{|g|^3}{1/4} = 18|g|^3$ 이내에 있다.

**홀인 부분.** 기저는 $\sin x, \sin2x, \dots$의 상수배이고 고윳값은 $\frac12, 2, \dots$이므로 $d = \frac32$이다. $e = s$이면 $Be = \frac{\sin2x}{2\sqrt\pi}$, $SBe = \frac23Be$이고 $\langle SBe, Be \rangle = \frac23 \cdot \frac14 = \frac16$이다. 고윳값은 $\frac12 - \frac{g^2}{6}$에서 $\frac92 \cdot \frac{|g|^3}{9/4} = 2|g|^3$ 이내에 있다.

둘의 차이는 $g^2 - 20|g|^3$ 이상이므로 $0 < |g| < \frac1{20}$이면 양수이다. 간격은 1과 달리 $g^2$ 정도이다. 예를 들어 $g = 0.05$에서 행렬로 계산한 두 값은 $0.5020724$와 $0.4995834$이고, 식의 값은 $0.5020833$과 $0.4995833$이다. 대칭을 먼저 나누면 겹친 고윳값이 겹치지 않은 문제 둘이 된다.
:::

:::exercise[천천히 켜고 끈 힘]
[[particle-on-a-circle|원 위의 입자]]의 $A^0$에서 상태 $e_i = \frac{1}{\sqrt{2\pi}}$로 출발하여 $0 \le t \le T = 10\pi$ 동안 퍼텐셜 $g\cos x$를 시간에 따라 바꾸며 준다($g > 0$). 끝 상태는 $e_f = \frac{1}{\sqrt\pi}\cos x$이다.

1. $B(t) = g\sin^2\bigl(\frac{\pi t}{T}\bigr)\mathsf{M}_{\cos x}$일 때와, 일정한 $B(t) = \frac g2\mathsf{M}_{\cos x}$일 때 일차의 진폭 $|\mathsf{a}_1(T)|$를 각각 구하라. 일차의 전이 확률의 비는 얼마인가?
2. 두 경우 $\int_0^Tb$가 같다. 그런데 왜 이렇게 다른가? [[time-dependent-perturbation|시각에 따르는 섭동]]의 (6)이 주는 한계와도 견주어라.
3. 같은 항목의 (1)로, $\sin^2$인 경우에 일차의 진폭의 상대오차가 $10\%$ 이하임을 보장할 수 있는 $g$의 범위를 구하라.
:::

:::solution
**1.** $\omega = \frac12$이고 $\langle \cos x\,e_i, e_f \rangle = \frac{1}{\sqrt2\,\pi}\int_0^{2\pi}\cos^2x\,dx = \frac{1}{\sqrt2}$이다. $\nu = \frac{2\pi}{T} = \frac15$로 두면 $\sin^2\frac{\pi s}{T} = \frac12 - \frac14(e^{i\nu s} + e^{-i\nu s})$이고 $e^{i\nu T} = 1$이므로
$$
\begin{aligned}
&\int_0^Te^{i\omega s}\sin^2\frac{\pi s}{T}\,ds \\
&\quad = \frac{e^{i\omega T} - 1}{2i}\Bigl(\frac1\omega - \frac{1}{2(\omega + \nu)} \\
&\qquad\quad - \frac{1}{2(\omega - \nu)}\Bigr) \\
&\quad = \frac{e^{i\omega T} - 1}{2i\omega} \cdot \frac{1}{1 - \omega^2/\nu^2}
\end{aligned}
$$
이다. $e^{i\omega T} = e^{5\pi i} = -1$이고 $\frac{\omega^2}{\nu^2} = \frac{25}{4}$이므로 크기는 $2 \cdot \frac{4}{21} = \frac{8}{21}$이다. 일정한 $\frac12$에서는 둘째 인수가 없어 크기가 $2$이다. 따라서
$$
\begin{aligned}
|\mathsf{a}_1(T)| &= \frac{8}{21\sqrt2}\,g = 0.2693\ldots g, \\
|\mathsf{a}_1(T)| &= \sqrt2\,g
\end{aligned}
$$
이고, 확률의 비는 $\bigl(\frac{21}{4}\bigr)^2 = 27.5625$이다.

**2.** 일차의 진폭은 힘의 총량이 아니라 힘의 시간 변화 가운데 진동수 $\omega$인 성분을 잰다. 갑자기 켜고 끄면 그 성분이 $\frac1\omega$ 정도로 남고, 매끄럽게 켜고 끄면 서로 지운다. (6)에서 $\eta(s) = g\sin^2\pi s$는 $\eta'(0) = \eta'(1) = 0$이고 $\int_0^1|\eta''| = 2\pi^2g\int_0^1|\cos2\pi s|\,ds = 4\pi g$이므로
$$
\begin{aligned}
|\mathsf{a}_1(T)| &\le \frac{1}{\sqrt2} \cdot \frac{4\pi g}{\frac14 \cdot 10\pi} \\
&= \frac{8g}{5\sqrt2} = 1.131\ldots g
\end{aligned}
$$
이다. 참인 한계이지만 실제 값의 네 배가 넘는다.

**3.** $b(t) = g\sin^2\frac{\pi t}{T}$로 둘 수 있고 $\mathfrak{b}(T) = \frac{gT}{2} = 5\pi g$이다. (1)의 오차는 $\frac12(5\pi g)^2 = \frac{25\pi^2}{2}g^2$ 이하이다. 이것이 $\frac{1}{10} \cdot \frac{8g}{21\sqrt2}$ 이하인 것은
$$
g \le \frac{8}{2625\sqrt2\,\pi^2} = 2.18\ldots \times 10^{-4}
$$
일 때이다. 이 한계는 아주 작은 $g$에서만 보장을 준다. 방정식을 수치로 풀면 $g = 10^{-3}$에서도 일차의 진폭과 실제 진폭이 상대적으로 $2 \times 10^{-5}$밖에 다르지 않지만, 이것은 계산으로 본 것이고 (1)이 보장하는 것은 아니다. 일차의 진폭이 서로 지워져 작을 때에는 (1)의 오차 항이 그만큼 작아지지 않는다는 것을 기억해야 한다.
:::

:::exercise[어림이 정확한 해가 될 때]
$f$, $F$, $S$, $\mathcal{V}$는 [[liouville-green-approximation|리우빌–그린 어림]]의 것이다.

1. $\mathcal{V} = 0$인 것은 정확히 $f(x) = (\alpha + \beta x)^{-4}$이고 $[a, b]$에서 $\alpha + \beta x > 0$인 실수 $\alpha$, $\beta$가 있을 때임을 보여라. 이때 $Fe^{\pm i\Lambda S}$는 $y'' = -\Lambda^2fy$의 정확한 해임을 보여라.
2. $[0, 1]$의 양 끝이 벽이고 $V(x) = -\frac12(1 + x)^{-4}$이라 하자. $-\frac12h^2\psi'' + V\psi = 0$, $\psi(0) = \psi(1) = 0$인 영함수가 아닌 $\psi$가 있는 $h > 0$을 모두 구하라.
3. $[0, 1]$에서 $f(x) = (1 + x)^2$일 때, (1)의 상대오차의 한계 $e^{\mathcal{V}/\Lambda} - 1$이 $1\%$ 이하가 되는 $\Lambda$의 범위를 구하라.
:::

:::solution
**1.** $F$는 연속이고 양수이며 $F''$은 연속이다. $|FF''|$이 연속이고 $0$ 이상이므로 적분이 $0$인 것은 정확히 $F'' = 0$일 때, 곧 $F(x) = \alpha + \beta x$일 때이다. $F = f^{-1/4}$이므로 $f = (\alpha + \beta x)^{-4}$이고 $\alpha + \beta x > 0$이다. $\mathcal{V} = 0$이면 리우빌–그린 어림의 (1)에서 $|\varepsilon_\pm| \le e^0 - 1 = 0$이므로 $y_\pm = Fe^{\pm i\Lambda S}$이다.

**2.** $E = 0$이고 $[0, 1]$에서 $V < 0$이므로 $f = 2(0 - V) = (1 + x)^{-4}$, $\Lambda = \frac1h$이다. $F(x) = 1 + x$이고
$$
S(x) = \int_0^x\frac{dt}{(1 + t)^2} = \frac{x}{1 + x}
$$
이다. 1에 의해 모든 해는 $(1 + x)e^{\pm iS(x)/h}$의 일차결합이고, $\psi(0) = 0$인 것은
$$
\psi(x) = (1 + x)\sin\frac{x}{h(1 + x)}
$$
의 상수배이다. $\psi(1) = 2\sin\frac{1}{2h} = 0$인 것은 정확히 $\frac{1}{2h} = k\pi$일 때이므로
$$
h = \frac{1}{2\pi k} \quad (k = 1, 2, \dots)
$$
이다. $(0, 1)$에서 $\psi$는 $\frac{S(x)}{h}$가 $\pi, \dots, (k - 1)\pi$인 $k - 1$곳에서 $0$이므로 이 $k$는 리우빌–그린 어림의 (6)의 번호이다. (6)의 $\int p \approx \pi hk$가 오차 없이 성립하는 예이다($\int_0^1p = S(1) = \frac12$).

**3.** $F(x) = (1 + x)^{-1/2}$, $F''(x) = \frac34(1 + x)^{-5/2}$이므로
$$
\begin{aligned}
\mathcal{V} &= \frac34\int_0^1(1 + x)^{-3}\,dx \\
&= \frac38\Bigl(1 - \frac14\Bigr) = \frac{9}{32}
\end{aligned}
$$
이다. $e^{\mathcal{V}/\Lambda} \le 1.01$은 $\Lambda \ge \frac{9}{32\ln1.01} = 28.26\ldots$과 같다. 수치로 풀어 보면 $\Lambda = 28.26$일 때 실제 상대오차의 최댓값은 약 $0.5\%$이다(계산한 값).
:::

:::exercise[높은 준위의 크기]
$V(x) = |x|$이고 $h = 1$일 때의 준위를 $\mu_1 \le \mu_2 \le \cdots$, $E$ 이하인 준위의 수를 $N(E)$라 하자. $c = \dfrac{4\sqrt2}{3\pi}$로 둔다.

1. $E \ge 1$이면 $\bigl|N(E) - cE^{3/2}\bigr| \le 4\Bigl(1 + \dfrac{\sqrt2}{\pi}\Bigr)E$임을 [[semiclassical-counting-of-eigenvalues|준고전 극한에서 고윳값 세기]]에서 끌어내라.
2. $k \to \infty$일 때 $k^{-2/3}\mu_k \to c^{-2/3}$임을 증명하라.
3. 1의 한계로 $N(E) \ge 1$을 보장할 수 있는 $E$의 범위를 구하라. $E = 10$에서 1은 무엇을 말해 주는가?
4. $N(E)$는 $\mu_k$에서 $k - 1$에서 $k$로 뛰므로 $c\mu_k^{3/2} \approx k - \frac12$로 놓아 보자. 이 어림값을 에어리 함수의 영점으로 계산한 준위 $0.80862$, $1.85576$, $2.57810$, $3.24461$과 견주어라.
:::

:::solution
**1.** 준고전 극한에서 고윳값 세기의 (4)를 $s = 1$에 쓰면 $h = E^{-3/2}$일 때 $N(E) = N_h(1)$이다. $E \ge 1$이면 $0 < h \le 1$이다. 에너지 $1$에서 $|x| > 1$이면 $V(x) > 1$이므로 $R = 1$이고, $L = 1$이다. (1)에 의해
$$
\begin{aligned}
&\Bigl|N_h(1) - \frac{1}{\pi h}\int_{-1}^1\sqrt{2(1 - |x|)}\,dx\Bigr| \\
&\quad \le 4\Bigl(1 + \frac{\sqrt2}{\pi}\Bigr)h^{-2/3}
\end{aligned}
$$
이다. 적분은 $2\sqrt2 \cdot \frac23 = \frac{4\sqrt2}{3}$이고 $h^{-1} = E^{3/2}$, $h^{-2/3} = E$이므로 구하는 식이다.

**2.** $E = \mu_k$이면 $N(\mu_k) \ge k$이고, $\mu_k \to \infty$이므로 1에서
$$
\begin{aligned}
k\mu_k^{-3/2} &\le N(\mu_k)\,\mu_k^{-3/2} \\
&\to c
\end{aligned}
$$
이다. 또 $k$가 커서 $\mu_k > 2$이면 $E = \mu_k - 1$에서 $N(\mu_k - 1) \le k - 1$이므로
$$
\begin{aligned}
k\mu_k^{-3/2} &\ge N(\mu_k - 1)\,\mu_k^{-3/2} \\
&= \frac{N(\mu_k - 1)}{(\mu_k - 1)^{3/2}}\Bigl(1 - \frac{1}{\mu_k}\Bigr)^{3/2} \\
&\to c
\end{aligned}
$$
이다. 따라서 $k\mu_k^{-3/2} \to c$이고, 양쪽을 $-\frac23$제곱하면 $k^{-2/3}\mu_k \to c^{-2/3} = 1.405\ldots$이다.

**3.** $c = 0.60021\ldots$이고 $4(1 + \frac{\sqrt2}{\pi}) = 5.8006\ldots$이므로 $N(E) \ge E(0.60021\sqrt E - 5.8006)$이다. 오른쪽이 양수가 되려면 $\sqrt E > 9.664\ldots$, 곧 $E > 93.3\ldots$이어야 한다. $N(E)$는 정수이므로 그때 $N(E) \ge 1$이다. $E = 10$이면 어림값은 $18.98$이고 오차의 한계는 $58.0$이므로 $N(10) \le 76$이라는 것밖에 알 수 없다. 영점으로 세어 보면 $N(10) = 19$이다(계산한 값). (1)은 $h \to 0$의 극한을 위한 것이고, 그 상수는 낮은 에너지에서 쓰라고 만든 것이 아니다.

**4.** 어림식은 $E_k = \Bigl(\dfrac{3\pi(k - \frac12)}{4\sqrt2}\Bigr)^{2/3}$이다.

| $k$ | 어림식 | 영점으로 계산한 값 |
|---|---|---|
| $1$ | $0.88534$ | $0.80862$ |
| $2$ | $1.84158$ | $1.85576$ |
| $3$ | $2.58875$ | $2.57810$ |
| $4$ | $3.23973$ | $3.24461$ |

$k = 1$에서는 $9\%$쯤 벗어나지만 $k = 4$에서는 $0.2\%$ 안이다. 이 표는 계산으로 본 것이다. 2가 증명하는 것은 비가 $1$로 간다는 것뿐이고, $\frac12$을 빼는 것이 낫다는 말은 거기에 없다.
:::

:::exercise[원뿔을 한 바퀴 도는 자기장]
$0 < \vartheta < \pi$이고 $H = \mathbb{C}^2$에서
$$
A(s) = \frac12\begin{pmatrix}\cos\vartheta & e^{-2\pi is}\sin\vartheta \\ e^{2\pi is}\sin\vartheta & -\cos\vartheta\end{pmatrix}
$$
라 하자. $0 \le s \le 1$이고 $\lambda(s) = \frac12$, $y_0 = \bigl(\cos\frac\vartheta2, \sin\frac\vartheta2\bigr)$이다.

1. [[adiabatic-theorem|단열 정리]]의 가정을 확인하고 상수 $C$를 구하라.
2. $W(1)y_0 = e^{-i\pi(1 - \cos\vartheta)}y_0$임을 보여라. $\vartheta = \frac\pi3$이면 어떻게 되는가?
3. 느린 방정식을 정확히 풀어
   $$
   \begin{aligned}
   &\lVert y_T(1) - P(1)y_T(1) \rVert \\
   &\quad = \frac{2\pi\sin\vartheta}{\Omega}\Bigl|\sin\frac\Omega2\Bigr|, \\
   &\Omega = \sqrt{T^2 - 4\pi T\cos\vartheta + 4\pi^2}
   \end{aligned}
   $$
   임을 보이고, $\vartheta = \frac\pi3$, $T = 100$에서 1의 한계와 견주어라.
:::

:::solution
**1.** $A(s)$는 에르미트 행렬이고 대각합이 $0$, 행렬식이 $-\frac14$이므로 고윳값은 $\pm\frac12$이다. 따라서 $d = 1$이고 $\lambda = \frac12$의 고유공간은 $1$차원이다. $A'(s)$는 대각성분이 $0$이고 나머지 성분의 절댓값이 $\pi\sin\vartheta$인 에르미트 행렬이므로 노름이 $\pi\sin\vartheta$이고, 같은 까닭으로 $\lVert A''(s) \rVert_{\mathrm{op}} = 2\pi^2\sin\vartheta$이다. (3)의 상수는
$$
\begin{aligned}
C &= 2\pi\sin\vartheta + 2\pi^2\sin\vartheta \\
&\quad + 7\pi^2\sin^2\vartheta
\end{aligned}
$$
이다.

**2.** $\psi(s) = \bigl(\cos\frac\vartheta2, e^{2\pi is}\sin\frac\vartheta2\bigr)$는 노름이 $1$이고 $A(s)\psi(s) = \frac12\psi(s)$, $\psi(0) = y_0 = \psi(1)$이다. $\langle \psi', \psi \rangle = 2\pi i\sin^2\frac\vartheta2 = \pi i(1 - \cos\vartheta)$이므로 단열 정리의 (4)에 의해
$$
\begin{aligned}
W(1)y_0 &= e^{-i\pi(1 - \cos\vartheta)}\psi(1) \\
&= e^{-i\pi(1 - \cos\vartheta)}y_0
\end{aligned}
$$
이다. $\vartheta = \frac\pi3$이면 $W(1)y_0 = -iy_0$이다. 자기장은 제자리로 돌아왔지만 상태에는 $T$와 상관없는 위상 $-i$가 남는다.

**3.** $D(s)$를 대각성분이 $1$, $e^{2\pi is}$인 대각행렬이라 하면 $A(s) = D(s)A(0)D(s)^{-1}$이다. $y_T(s) = D(s)z(s)$로 두면
$$
\begin{aligned}
iz'(s) &= Kz(s), \\
K &= TA(0) + \begin{pmatrix}0 & 0 \\ 0 & 2\pi\end{pmatrix}
\end{aligned}
$$
이고 $K$는 $s$와 상관없다. $\sigma_1 = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}$, $\sigma_3 = \begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix}$으로 쓰면
$$
\begin{aligned}
K &= \pi + \tfrac12\bigl(T\sin\vartheta\,\sigma_1 \\
&\quad + (T\cos\vartheta - 2\pi)\sigma_3\bigr)
\end{aligned}
$$
이다. $\sigma_1^2 = \sigma_3^2 = 1$이고 $\sigma_1\sigma_3 = -\sigma_3\sigma_1$이므로 $G = 2(K - \pi)$는 $G^2 = \Omega^2$을 만족한다. $T\sin\vartheta > 0$이므로 $\Omega > 0$이고
$$
e^{-iK} = -\Bigl(\cos\frac\Omega2 - \frac{i}{\Omega}\sin\frac\Omega2\,G\Bigr)
$$
이다. $D(1)$은 항등이므로 $y_T(1) = e^{-iK}y_0$이다. $P(1) = P(0)$은 $y_0$으로의 사영이고, $y_0$과 직교하는 단위벡터는 $y_1 = \bigl(-\sin\frac\vartheta2, \cos\frac\vartheta2\bigr)$이다. $A(0)y_0 = \frac12y_0$이므로 $G = 2TA(0) - 2\pi\sigma_3$에서
$$
\begin{aligned}
\langle Gy_0, y_1 \rangle &= -2\pi\langle \sigma_3y_0, y_1 \rangle \\
&= 4\pi\sin\tfrac\vartheta2\cos\tfrac\vartheta2 \\
&= 2\pi\sin\vartheta
\end{aligned}
$$
이다. 따라서 $|\langle y_T(1), y_1 \rangle| = \frac{2\pi\sin\vartheta}{\Omega}\bigl|\sin\frac\Omega2\bigr|$이고 이것이 구하는 노름이다.

$\vartheta = \frac\pi3$이면 $C = 74.35\ldots$이므로 $T = 100$에서 1의 한계는 $0.7435$이다. $\Omega = 97.01\ldots$이고 정확한 값은 $0.0551$이다. 한계는 참이지만 열 배 넘게 크다. 그래도 둘은 모두 $\frac1T$의 크기로 줄고, 한계는 해를 정확히 풀 수 없는 $A(s)$에도 쓸 수 있다.
:::
