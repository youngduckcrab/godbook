---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[계수가 줄어드는 빠르기와 공간]
$\Omega = (0, 1)$, $V = \mathbf{H}^1_0(\Omega)$, $H = \mathbf{L}^2(\Omega)$, $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$이고 $(e_k)$는 고유벡터의 정규직교 기저이다. 실수 $s$에 대하여 계수가 $f_k = k^{-s}$인 $f$를 생각한다.

1. $f$가 $H$, $V$, $D(A)$, $D(A^2)$의 원소가 되는 $s$의 범위를 각각 구하라.
2. $s = 1$일 때 자료 $f$, $F = 0$의 약해가 $C^1([0, 1]; H)$에 드는가? $t > 0$에서 $\mathsf{S}(t)f$는 어떤 $D(A^j)$에 드는가?
:::

:::solution
$\lambda_k = k^2\pi^2$이다([[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (iii)).

**1.** $\{e_k\}$는 $H$의 정규직교 기저이므로 $f \in H$인 것은 $\sum k^{-2s} < \infty$, 곧 $s > \frac{1}{2}$일 때이다. $V$에 드는 것은 $\sum \lambda_kf_k^2 < \infty$일 때이고([[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (4)의 (ii)), $D(A^j)$에 드는 것은 $\sum \lambda_k^{2j}f_k^2 < \infty$일 때이다([[heat-semigroup|열 반군과 매끄러워짐]]의 정의와 (2)의 (i)). 항은 차례로 $k^{2 - 2s}$, $k^{4j - 2s}$의 상수배이므로

- $V$: $2s - 2 > 1$, 곧 $s > \frac{3}{2}$
- $D(A)$: $2s - 4 > 1$, 곧 $s > \frac{5}{2}$
- $D(A^2)$: $2s - 8 > 1$, 곧 $s > \frac{9}{2}$

이다. 미분을 한 번 더 하려면 $s$가 $1$ 더 커야 하고, $A$는 미분 두 번에 해당한다.

**2.** $s = 1$이면 $f \in H$이지만 $f \notin D(A)$이다. 열 반군 항목의 (5)의 (i)에 의해 약해는 $C^1([0, 1]; H)$에 들지 않는다. 그러나 $t > 0$이면 그 항목의 (3)의 (i)에 의해 $\mathsf{S}(t)f$는 모든 $D(A^j)$에 든다. 걸리는 것은 시각 $0$뿐이다.
:::

:::exercise[식는 동안의 온도를 모두 더하면]
[[heat-semigroup|열 반군과 매끄러워짐]]의 틀에서 $f \in H_0$이고 $T > 0$이라 하자. $w_T = \int_0^T \mathsf{S}(t)f\,dt$로 둔다([[integral-of-a-banach-valued-function|바나흐 공간값 함수의 적분]]).

1. $w_T \in D(A)$이고 $Aw_T = f - \mathsf{S}(T)f$임을 보여라.
2. $w = \sum_{k \in I} \lambda_k^{-1}f_ke_k$라 하면 $w \in D(A)$, $Aw = f$이고
   $$
   \lVert w - w_T \rVert \le \frac{e^{-\lambda_1T}}{\lambda_1}\lVert f \rVert
   $$
   임을 보여라.
3. 길이 $1$인 막대의 처음 온도가 $1$이고 두 끝을 $0$으로 지킨다. 점 $x$의 온도를 처음부터 끝까지 시각에 대하여 적분한 함수 $w$를 구하라.
:::

:::solution
**1.** $t$를 $\mathsf{S}(t)f$로 보내는 함수는 연속이므로(열 반군 항목의 (1)의 (ii)) 적분이 정해진다. $H_0$은 닫힌 부분공간이고 값이 모두 거기 들므로 $w_T \in H_0$이다(적분 항목의 (2)의 (iv)). $e_k$와의 내적은 유계 범함수이므로 같은 항목의 (2)의 (iii)에 의해 적분과 바꿀 수 있고
$$
\begin{aligned}
\langle w_T, e_k \rangle &= \int_0^T e^{-\lambda_kt}f_k\,dt \\
&= \frac{1 - e^{-\lambda_kT}}{\lambda_k}f_k
\end{aligned}
$$
이다. $\sum_k \lambda_k^2\langle w_T, e_k \rangle^2 \le \sum_k f_k^2 < \infty$이므로 열 반군 항목의 (2)의 (i)에 의해 $w_T \in D(A)$이고
$$
\begin{aligned}
Aw_T &= \sum_{k \in I}(1 - e^{-\lambda_kT})f_ke_k \\
&= f - \mathsf{S}(T)f
\end{aligned}
$$
이다.

**2.** $\lambda_k \ge \lambda_1 > 0$이므로 $\sum_k \lambda_k^{-2}f_k^2 < \infty$이고 $w$가 $H_0$에 있다. $\sum_k \lambda_k^2\langle w, e_k \rangle^2 = \sum_k f_k^2 < \infty$이므로 $w \in D(A)$, $Aw = f$이다. 1의 계수를 빼면 $w - w_T$의 계수는 $\lambda_k^{-1}e^{-\lambda_kT}f_k$이고 그 절댓값은 $\lambda_1^{-1}e^{-\lambda_1T}|f_k|$ 이하이다. 제곱하여 더하면 부등식이 나온다.

**3.** $V = \mathbf{H}^1_0((0, 1))$, $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$이고 $f$는 상수함수 $1$이 주는 원소이다. 2에 의해 $w_T$는 $Aw = f$인 $w$로 수렴한다. $Aw = f$는 모든 $v \in V$에서 $\langle \mathsf{D}v, \mathsf{D}w \rangle = \langle v, f \rangle$이라는 것, 곧 $w$가 $-w'' = 1$의 디리클레 문제의 약한 해라는 것이다. $\frac{x(1 - x)}{2}$은 $-w'' = 1$이고 양 끝에서 $0$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 그 약한 해이고, 약한 해는 하나뿐이다($D(A)$의 원소 $w$는 $Aw$의 계수를 $\lambda_k$로 나눈 것으로 정해진다). 따라서
$$
w(x) = \frac{x(1 - x)}{2}
$$
이다. 식는 동안의 온도를 모두 더한 것은, 세기 $1$의 열원을 계속 켜 둔 막대의 정상 온도와 같다.
:::

:::exercise[물질이 바뀌는 막대: 방법을 고르라]
막대 $\Omega = (0, 1)$의 전도율이 $(0, \frac{1}{4})$에서 $1$, $[\frac{1}{4}, 1)$에서 $9$이다. 이 값을 $\gamma$라 하자. 두 끝은 온도 $0$이고 처음 온도는 $\mathbf{L}^2(\Omega)$의 원소 $f$이며 열원은 없다.

1. 이 문제를 어떤 뜻으로 어떻게 풀지 까닭과 함께 정하라. 앞 단원들의 방법은 어디서 막히는가?
2. $0 \le x \le \frac{1}{4}$에서 $\varphi(x) = \sin 2\pi x$, $\frac{1}{4} < x \le 1$에서 $\varphi(x) = \sin\frac{2\pi(1 - x)}{3}$으로 두자. $J_\Omega\varphi$가 고윳값 $4\pi^2$의 고유벡터임을 보여라.
3. $\lambda_1 = 4\pi^2$임을 보이고, $\lVert u(t) \rVert$가 줄어드는 빠르기를 말하라. (도움말: $\psi \in C_c^1(\Omega)$일 때 $\gamma\bigl(\psi' - \psi\frac{\varphi'}{\varphi}\bigr)^2 \ge 0$을 펼친다.)
:::

:::solution
**1.** $\gamma$가 $x = \frac{1}{4}$에서 끊기므로 $\gamma\partial_1u$를 그 점에서 미분한 방정식은 뜻이 없고, $\partial_1\partial_1u$가 연속인 고전적 해를 찾을 수 없다. 영상법과 푸리에 변환법은 계수가 상수일 때의 방법이다. 최대 원리는 유일성과 크기를 줄 뿐 해를 만들지 않는다. 도함수를 시험함수 쪽으로 옮긴 약해는 $\gamma$를 미분하지 않으므로 이 문제에 맞는다.

$V = \mathbf{H}^1_0(\Omega)$, $H = \mathbf{L}^2(\Omega)$, $a(v, w) = \langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}w \rangle$로 둔다. $\mathsf{M}_\gamma$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]이다. 그 항목의 (1)과 (3)에 의해 $a$는 대칭이고 유계이며
$$
\lVert \mathsf{D}v \rVert^2 \le a(v, v) \le 9\lVert \mathsf{D}v \rVert^2
$$
이다. $V$와 $H$와 형식 $\langle \mathsf{D}v, \mathsf{D}w \rangle$가 [[weak-solution-of-a-parabolic-problem|포물형 문제의 약해]]의 틀을 만족하므로([[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)) $a$도 그렇다. [[existence-of-weak-parabolic-solutions|약해의 존재와 에너지 어림]]의 (1)이 해를 주고, 식은 $a$의 고유벡터로 적힌다. 남은 일은 고윳값 문제이다.

**2.** $\varphi$는 $x = \frac{1}{4}$에서 두 식의 값이 모두 $\sin\frac{\pi}{2} = 1$이므로 연속이고, 양 끝에서 $0$이다. $x \ne \frac{1}{4}$에서 $\varphi'$은 왼쪽이 $2\pi\cos 2\pi x$, 오른쪽이 $-\frac{2\pi}{3}\cos\frac{2\pi(1 - x)}{3}$이고 $x = \frac{1}{4}$로 갈 때 둘 다 $0$으로 간다. 따라서 $\varphi$는 $[0, 1]$에서 연속미분가능하고 $\varphi'(\frac{1}{4}) = 0$이다. $J_\Omega\varphi \in V$이고 $\mathsf{D}(J_\Omega\varphi) = J_\Omega\varphi'$이다([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)).

왼쪽에서 $-\varphi'' = 4\pi^2\varphi$이고 오른쪽에서 $-9\varphi'' = 9 \cdot \frac{4\pi^2}{9}\varphi = 4\pi^2\varphi$이다. $\psi \in C_c^1(\Omega)$이면 두 구간에서 [[integration-by-parts|부분적분]]하여, $\psi(0) = \psi(1) = 0$과 $\varphi'(\frac{1}{4}) = 0$ 때문에 끝의 항이 모두 사라지고
$$
\int_0^1 \gamma\psi'\varphi' = 4\pi^2\int_0^1 \psi\varphi
$$
이다. 곧 $v = J_\Omega\psi$에서 $a(v, J_\Omega\varphi) = 4\pi^2\langle v, J_\Omega\varphi \rangle$이다. 이런 $v$는 $V$에서 조밀하고([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (i)) 두 쪽은 $v$에 대하여 연속이므로 모든 $v \in V$에서 성립한다.

**3.** $0 < x < 1$에서 $\varphi(x) > 0$이다($0 < 2\pi x \le \frac{\pi}{2}$이거나 $0 < \frac{2\pi(1 - x)}{3} < \frac{\pi}{2}$). $\psi \in C_c^1(\Omega)$라 하자. $x \ne \frac{1}{4}$에서 도움말의 식을 펼치면
$$
\begin{aligned}
\gamma\psi'^2 &\ge 2\gamma\psi\psi'\frac{\varphi'}{\varphi} - \gamma\psi^2\frac{\varphi'^2}{\varphi^2} \\
&= \Bigl(\gamma\psi^2\frac{\varphi'}{\varphi}\Bigr)' - \psi^2\frac{\gamma\varphi''}{\varphi} \\
&= \Bigl(\gamma\psi^2\frac{\varphi'}{\varphi}\Bigr)' + 4\pi^2\psi^2
\end{aligned}
$$
이다. 괄호 안의 함수는 $0$과 $1$ 가까이에서 $0$이고, $x \to \frac{1}{4}$일 때 양쪽에서 $0$으로 간다. 두 구간에서 적분하여 더하면 $\int_0^1 \gamma\psi'^2 \ge 4\pi^2\int_0^1 \psi^2$이다. 조밀성과 연속성에 의해 모든 $v \in V$에서 $a(v, v) \ge 4\pi^2\lVert v \rVert^2$이다.

$\lambda_1$은 $v \ne 0$에서 $\frac{a(v, v)}{\lVert v \rVert^2}$의 최솟값이므로([[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (5)의 (i)) $\lambda_1 \ge 4\pi^2$이고, 2에 의해 $4\pi^2$이 고윳값이므로 $\lambda_1 = 4\pi^2$이다. 따라서 $\lVert u(t) \rVert \le e^{-4\pi^2t}\lVert f \rVert$이고([[existence-of-weak-parabolic-solutions|약해의 존재와 에너지 어림]]의 (3)), $f = J_\Omega\varphi$이면 등식이다. 전체가 $1$인 물질이면 지수가 $\pi^2$, 전체가 $9$인 물질이면 $9\pi^2$이다.
:::

:::exercise[함수 하나로 하는 갤러킨 방법]
길이 $1$인 막대의 두 끝을 $0$으로 지키고 처음 온도는 $f(x) = \sin\pi x$이다. 부분공간을 함수 하나 $b$의 생성으로 잡아 [[galerkin-method-for-parabolic-problems|포물형 문제의 갤러킨 방법]]의 절차를 따른다.

1. $b_1(x) = x(1 - x)$와 $b_2(x) = 1 - |2x - 1|$ 각각에서 근사해를 구하고, $t = 0.1$에 막대 가운데의 값을 정확한 값과 견주어라.
2. 어떤 $b \in V$, $b \ne 0$을 잡아도 근사해가 정확한 해보다 느리게 식을 수는 없음을, 곧 $e^{-ct}$의 지수 $c$가 $\pi^2$ 이상임을 보여라. $c = \pi^2$이 되는 것은 언제인가?
:::

:::solution
**1.** 근사해를 $x_1(t)b$라 하면 $Mx_1' + Kx_1 = 0$, $Mx_1(0) = \langle b, f \rangle$이고 $M = \int_0^1 b^2$, $K = \int_0^1 b'^2$이다. 따라서 $x_1(t) = \frac{\langle b, f \rangle}{M}e^{-(K/M)t}$이다.

*$b_1$.* $M = \frac{1}{30}$, $K = \int_0^1(1 - 2x)^2dx = \frac{1}{3}$이므로 $\frac{K}{M} = 10$이다. 부분적분을 두 번 하면 $\int_0^1 x(1 - x)\sin\pi x\,dx = \frac{4}{\pi^3}$이므로 근사해는
$$
\frac{120}{\pi^3}\,e^{-10t}\,x(1 - x)
$$
이다. 가운데에서는 $\frac{30}{\pi^3}e^{-10t}$이고 $t = 0.1$에서 $0.3559$이다.

*$b_2$.* $0 \le x \le \frac{1}{2}$에서 $b_2 = 2x$이고 가운데에 대하여 대칭이므로 $M = 2\int_0^{1/2}4x^2dx = \frac{1}{3}$, $K = 4$, $\frac{K}{M} = 12$이다. $\langle b_2, f \rangle = 2\int_0^{1/2}2x\sin\pi x\,dx = \frac{4}{\pi^2}$이므로 근사해는 $\frac{12}{\pi^2}e^{-12t}b_2(x)$이고 가운데의 값은 $t = 0.1$에서 $0.3662$이다.

정확한 해는 $e^{-\pi^2t}\sin\pi x$이고 가운데의 값은 $t = 0.1$에서 $e^{-\pi^2/10} = 0.3727$이다. 이 시각 한 점의 오차는 $b_2$ 쪽이 작지만, 지수는 $b_1$의 $10$이 $b_2$의 $12$보다 $\pi^2 = 9.87$에 훨씬 가깝다. 두 오차가 섞여 있기 때문이다. $b_2$는 처음 값 $\frac{12}{\pi^2} = 1.216$이 너무 크고 그 뒤 너무 빨리 준다. $t$가 커지면 $b_1$ 쪽이 낫다. 이를테면 $t = 0.2$의 값은 $b_1$이 $0.1309$, $b_2$가 $0.1103$, 정확한 값이 $0.1389$이다.

**2.** $c = \frac{K}{M} = \frac{a(b, b)}{\lVert b \rVert^2}$이다. [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (5)의 (i)에 의해 이것은 $\lambda_1 = \pi^2$ 이상이고, 등호는 정확히 $b$가 $\lambda_1$의 고유벡터, 곧 $\sin\pi x$의 $0$이 아닌 상수배일 때이다.
:::

:::exercise[식, 존재, 안정성: 방법을 고르라]
다음 물음마다 지금까지 배운 방법 가운데 하나를 까닭과 함께 골라 답하라. 경계 온도는 모두 $0$이다.

1. 직사각형 $(0, 1) \times (0, 2)$의 처음 온도가 $1$이고 열원이 없다. 시각 $0.1$에 한가운데의 온도를 소수 셋째 자리까지 구하라.
2. 막대 $(0, 1)$의 온도가 $\partial_tu = \partial_1\bigl((1 + x)\partial_1u\bigr)$를 따르고 처음 온도가 $1$이다. 해가 있는가? $\lVert u(t) \rVert$는 얼마나 빨리 주는가? 첫 고윳값의 위와 아래 한계를 구하라.
3. $\Omega$는 첫 디리클레 고윳값이 $\lambda_1$인 유계 열린집합이다. 열원 $F$를 잘못 재어 $\widetilde{F}$를 썼고 모든 $t$에서 $\lVert F(t) - \widetilde{F}(t) \rVert \le \varepsilon$이다. 처음 온도는 정확하다. 계산한 온도의 오차는 시간이 지나면 한없이 커질 수 있는가?
:::

:::solution
**1. 변수분리.** 영역이 상자이고 계수가 상수이며 한 점의 값을 묻는다. 처음 온도가 상수함수의 곱이므로 [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (2)에 의해 답은 두 구간의 가운데 온도의 곱이다. 길이 $\ell$인 구간에서는
$$
\begin{aligned}
s_\ell(t) &= \frac{4}{\pi}\Bigl(e^{-\pi^2t/\ell^2} - \frac{1}{3}e^{-9\pi^2t/\ell^2} \\
&\qquad + \frac{1}{5}e^{-25\pi^2t/\ell^2} - \cdots\Bigr)
\end{aligned}
$$
이므로 $s_1(0.1) = 0.47449$, $s_2(0.1) = 0.94931$이고 곱은 $0.450$이다. 약해의 존재 정리는 이 수를 주지 않는다. 갤러킨 방법으로도 되지만 고유함수를 이미 아는데 연립방정식을 풀 까닭이 없다.

**2. 약해와 갤러킨 방법.** 계수가 자리에 따라 변하므로 사인함수는 고유함수가 아니고, 처음 온도 $1$은 경계값과 어긋난다. 약해는 둘 다 허용한다. $\gamma(x) = 1 + x$이고 $a(v, w) = \langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}w \rangle$로 두면 $1 \le \gamma \le 2$이므로 앞의 "물질이 바뀌는 막대" 문제와 같은 논증으로 틀의 가정이 성립하고, [[existence-of-weak-parabolic-solutions|약해의 존재와 에너지 어림]]의 (1)에 의해 약해가 정확히 하나 있다. 모든 $v \in V$에서 $a(v, v) \ge \lVert \mathsf{D}v \rVert^2 \ge \pi^2\lVert v \rVert^2$이므로 $\lambda_1 \ge \pi^2$이고, 같은 항목의 (3)에 의해
$$
\lVert u(t) \rVert \le e^{-\pi^2t}
$$
이다($\lVert f \rVert = 1$). 위의 한계는 $b(x) = x(1 - x)$의 몫으로 얻는다.
$$
\begin{aligned}
\lambda_1 &\le \frac{\int_0^1(1 + x)(1 - 2x)^2dx}{\int_0^1x^2(1 - x)^2dx} \\
&= \frac{1/2}{1/30} = 15
\end{aligned}
$$
이다. 더 정확한 값이 필요하면 갤러킨 방법의 부분공간을 키운다.

**3. 계수의 어림(에너지 어림).** 해의 식도 영역의 모양도 모르고, 두 해의 차의 크기만 묻는다. 차 $u - \widetilde{u}$는 처음 온도 $0$, 열원 $F - \widetilde{F}$의 약해이므로 약해의 존재 항목의 (3)에 의해
$$
\begin{aligned}
\lVert u(t) - \widetilde{u}(t) \rVert &\le \int_0^t e^{-\lambda_1(t - s)}\varepsilon\,ds \\
&\le \frac{\varepsilon}{\lambda_1}
\end{aligned}
$$
이다. 커지지 않는다. 최대 원리로 어림하면 $\varepsilon t$의 꼴이어서 시각이 지날수록 나빠지고, 노름이 아니라 모든 점에서 열원의 오차를 알아야 한다.
:::

:::exercise[처음 온도로 돌아가는 빠르기]
[[heat-semigroup|열 반군과 매끄러워짐]]의 틀에서 $f \in H_0$이고 $t > 0$이라 하자. 그 항목의 (1)의 (iii)에 의해, $V$가 무한차원이면 $\lVert \mathsf{S}(t)f - f \rVert$가 $0$으로 가는 빠르기는 모든 $f$에 공통일 수 없다.

1. $f \in V$이면 $\lVert \mathsf{S}(t)f - f \rVert \le \sqrt{t}\,a(f, f)^{1/2}$이고, $f \in D(A)$이면 $\lVert \mathsf{S}(t)f - f \rVert \le t\,\lVert Af \rVert$임을 보여라.
2. $\Omega = (0, 1)$의 디리클레 문제에서 $f$가 상수함수 $1$이 주는 원소라 하자. 양수 $c$가 있어 $0 < t \le \frac{1}{\pi^2}$에서 $\lVert \mathsf{S}(t)f - f \rVert \ge ct^{1/4}$임을 보여라. 이것으로 $f \notin V$임을 다시 확인하라.
:::

:::solution
$\mathsf{S}(t)f - f$의 계수는 $-(1 - e^{-\lambda_kt})f_k$이므로
$$
\begin{aligned}
&\lVert \mathsf{S}(t)f - f \rVert^2 \\
&\quad = \sum_{k \in I}(1 - e^{-\lambda_kt})^2f_k^2
\end{aligned}
$$
이다.

**1.** $y \ge 0$이면 $0 \le 1 - e^{-y} \le \min\{1, y\}$이므로 $(1 - e^{-y})^2 \le y$이고 $(1 - e^{-y})^2 \le y^2$이다. $y = \lambda_kt$를 넣어 더하면, $f \in V$일 때
$$
\begin{aligned}
\lVert \mathsf{S}(t)f - f \rVert^2 &\le t\sum_{k \in I}\lambda_kf_k^2 \\
&= t\,a(f, f)
\end{aligned}
$$
이고([[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (3)), $f \in D(A)$일 때 $t^2\sum_k\lambda_k^2f_k^2 = t^2\lVert Af \rVert^2$ 이하이다.

**2.** $e_k$는 $\sqrt{2}\sin k\pi x$가 주는 원소이고 $f_k = \sqrt{2}\,\frac{1 - (-1)^k}{k\pi}$이다. $k$가 홀수이면 $f_k^2 = \frac{8}{k^2\pi^2}$, 짝수이면 $0$이다. $0 < t \le \frac{1}{\pi^2}$이라 하고 $K = \frac{1}{\pi\sqrt{t}} \ge 1$로 둔다. $k \ge K$이면 $\lambda_kt = k^2\pi^2t \ge 1$이므로
$$
\begin{aligned}
&\lVert \mathsf{S}(t)f - f \rVert^2 \\
&\quad \ge \frac{8(1 - e^{-1})^2}{\pi^2}\sum_{\substack{k \ge K \\ k \text{ 홀수}}}\frac{1}{k^2}
\end{aligned}
$$
이다. $k_0$을 $K$ 이상인 가장 작은 홀수라 하면 $k_0 < K + 2 \le 3K$이고
$$
\begin{aligned}
&\sum_{\substack{k \ge K \\ k \text{ 홀수}}}\frac{1}{k^2} \\
&\ \ge \sum_{i=0}^{\infty}\frac{1}{(k_0 + 2i)(k_0 + 2i + 2)} \\
&\ = \frac{1}{2k_0} \ge \frac{1}{6K} = \frac{\pi\sqrt{t}}{6}
\end{aligned}
$$
이다(가운데 등식은 $\frac{1}{m(m + 2)} = \frac{1}{2}\bigl(\frac{1}{m} - \frac{1}{m + 2}\bigr)$로 차례로 지워진다). 따라서 $c^2 = \frac{4(1 - e^{-1})^2}{3\pi}$로 잡으면 된다.

$f \in V$라면 1에 의해 $ct^{1/4} \le \sqrt{t}\,a(f, f)^{1/2}$, 곧 $c \le t^{1/4}a(f, f)^{1/2}$이 모든 작은 $t$에서 성립해야 한다. $t \to 0$이면 오른쪽이 $0$으로 가므로 모순이다.
:::
