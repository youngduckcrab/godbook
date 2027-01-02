---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[다섯 연립방정식에서 정리 고르기]
상황마다 물음에 답하고 쓴 항목과 진술 번호를 적어라. 공간은 모두 단열된 구간 $(0, \ell)$이고, 5만 직선 전체이다.

1. 경쟁 모형에서 $a = 0.5$, $b = 0.8$, $\rho = 1$, $d_1 = 0.001$, $d_2 = 10$, $\ell = 100$이다. 두 종이 처음에 조금씩이라도 있으면 오랜 뒤의 밀도는 얼마인가?
2. 슈나켄베르크 모형에서 공급량이 $a = 0.3$, $b = 0.2$이다. 둘째 성분의 확산계수 $d$를 아주 크게 하면 튜링 불안정성이 생기는가?
3. 슈나켄베르크 모형에서 $a = 0.1$, $b = 0.9$, $d = 20$, $\ell = 1$이다. 고른 상태는 안정한가?
4. 경쟁 모형에서 $a = b = 2$, $\rho = 1$, $d_1 = d_2 = 1$, $\ell = 1$이고 처음 값은 $[0, 1]^2$에 든다. 두 종이 땅을 나누어 차지한 채로 멈출 수 있는가?
5. 감염된 쪽만 움직이는 SIR 모형에서 $\beta = 2$, $\gamma = 1$, $s_0 = 1$이다. 빠르기 $1.5$인 감염병의 진행파가 있는가? 빠르기 $3$은?
:::

:::solution
**1.** $0 < a, b < 1$이므로 [[lyapunov-functional-for-competition-diffusion|확산하며 경쟁하는 두 종의 랴푸노프 함수]]의 (2)를 쓴다. 확산계수와 구간의 길이에는 조건이 없다. 두 밀도는 고르게
$$
q = \Bigl(\frac{0.5}{0.6}, \frac{0.2}{0.6}\Bigr) = \Bigl(\frac56, \frac13\Bigr)
$$
로 간다.

**2.** $b - a = -0.1 < (a + b)^3$이므로 모형의 가정은 성립한다. $b \le a$이므로 [[turing-bifurcation-in-the-schnakenberg-system|슈나켄베르크 모형의 튜링 분기]]의 (1)에 의해 어떤 $d$에서도 생기지 않는다.

**3.** 안정하다. $S = 1$, $\omega^2 = 1.8$이고 같은 항목의 (1)에서 $d_c = (\sqrt{1.8} - 1)^{-2} \approx 8.57 < 20$이므로 튜링 불안정성은 있다. 그러나 구간이 짧다.
$$
J = \begin{pmatrix} 0.8 & 1 \\ -1.8 & -1 \end{pmatrix}
$$
에서 $\det(J - \rho D) = 20\rho^2 - 15\rho + 1$이고 큰 근은 $\rho_+ = \frac{15 + \sqrt{145}}{40} \approx 0.676$이다. $k \ge 1$이면 $\rho(k) \ge \pi^2 > \rho_+$이므로 모든 물결이 줄어들고, $k = 0$의 물결은 $\operatorname{tr}J < 0 < \det J$에서 줄어든다. 따라서 $\Lambda_0 < 0$이고 [[nonlinear-turing-instability|비선형 방정식의 튜링 불안정성]]의 (4)에 의해 고른 상태 가까이에서 출발한 해는 그리로 돌아온다. 멀리서 출발한 해에 대한 말은 아니다.

**4.** 없다. $a, b > 1$이므로 1의 정리는 쓸 수 없다. [[large-diffusion-forces-homogeneity|확산이 세면 해는 고르게 된다]]를 쓴다. $[0, 1]^2$은 지켜지는 직사각형이다. $Df(y)$의 성분이 $y$의 일차식이므로 연산자 노름은 볼록함수이고 최댓값은 꼭짓점에 있다. $(1, 1)$에서
$$
\begin{pmatrix} -3 & -2 \\ -2 & -3 \end{pmatrix}
$$
의 노름이 $5$이고, 나머지 꼭짓점에서는 $1$과 $1 + \sqrt2$이다. $M = 5$이고 $\theta = \pi^2 - 5 > 0$이므로 (3)에 의해 정상해는 모두 상수이고, (2)에 의해 해는 평균으로 모인다. 어느 종이 남는지는 이 정리가 말하지 않는다.

**5.** [[epidemic-waves|감염병의 진행파]]의 (3)을 쓴다. $\beta s_0 - \gamma = 1$이므로 있을 조건은 $c \ge 2$이다. $1.5$에는 없고 $3$에는 있다.
:::

:::exercise[결합이 아무리 세도 바뀌지 않는 길이]
모든 면이 단열된 열린 상자에서 $\partial_tu_i = d_i\operatorname{lap}u_i + f_i(u)$의 해가 모든 시각에 있고 값이 유계인 닫힌 직사각형 $\mathsf{R}$에 든다고 하자. $f$는 연속미분가능하다. $d = \min_id_i$, $\mu_2 = \pi^2/\ell_{\max}^2$, $\bar u(t)$는 평균이다.

1. 실수 $\Lambda$가 있어 모든 $y \in \mathsf{R}$와 $z$에서
   $$
   \langle Df(y)z, z\rangle \le \Lambda\lVert z\rVert^2
   $$
   이라 하자. $\Phi(t) = \int\lVert u - \bar u\rVert^2dx$가
   $$
   \Phi(t) \le e^{-2(d\mu_2 - \Lambda)t}\,\Phi(0)
   $$
   을 만족함을 보여라.
2. $k \ge 0$이고 구간 $(0, \ell)$에서
   $$
   \begin{aligned}
   \partial_tu_1 &= \partial_x\partial_xu_1 + u_1 - u_1^3 \\
   &\quad + k(u_2 - u_1), \\
   \partial_tu_2 &= \partial_x\partial_xu_2 + u_2 - u_2^3 \\
   &\quad + k(u_1 - u_2)
   \end{aligned}
   $$
   를 본다. 처음 값은 $[-1, 1]^2$에 든다. 1의 부등식으로 얻는 길이의 조건과 [[large-diffusion-forces-homogeneity|확산이 세면 해는 고르게 된다]]의 (3)으로 얻는 조건을 견주어라.
3. 1로 얻은 길이 $\pi$를 더 늘릴 수 없음을 보여라.
:::

:::solution
**1.** $w = u - \bar u$라 하자. $t > 0$에서 적분 기호 안에서 미분하고([[parameter-integrals-over-open-sets|매개변수 적분]]의 (4)), $\int w = 0$이므로 $\int\langle w, \bar u'\rangle = 0$이고 $\int\langle w, f(\bar u)\rangle = 0$임을 쓰면
$$
\begin{aligned}
\tfrac12\Phi' &= \int\langle w, \partial_tu\rangle \\
&= -\sum_id_i\int\lVert\operatorname{grad}w_i\rVert^2 \\
&\quad + \int\langle w, f(u) - f(\bar u)\rangle
\end{aligned}
$$
이다. 가운데 줄은 [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (7)이다.

$\mathsf{R}$는 볼록이므로 $\bar u \in \mathsf{R}$이고 두 점을 잇는 선분도 $\mathsf{R}$에 든다. $f(u) - f(\bar u) = \int_0^1Df(\bar u + \tau w)w\,d\tau$이므로 마지막 항은 $\Lambda\Phi$ 이하이다. [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (1)에 의해 $\int\lVert\operatorname{grad}w_i\rVert^2 \ge \mu_2\int w_i^2$이다. 여기서 고전적인 도함수가 약한 도함수라는 것은 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)이다. 모두 모으면 $\Phi' \le -2(d\mu_2 - \Lambda)\Phi$이다. $e^{2(d\mu_2 - \Lambda)t}\Phi(t)$는 $t > 0$에서 단조감소하고 $\Phi$는 $0$에서도 연속이므로 부등식이 나온다.

**2.** $u_1 = 1$이면 $f_1 = k(u_2 - 1) \le 0$, $u_1 = -1$이면 $f_1 = k(u_2 + 1) \ge 0$이고 $f_2$도 같으므로, [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 (2)에 의해 $[-1, 1]^2$은 지켜진다.
$$
\begin{aligned}
&\langle Df(y)z, z\rangle \\
&\quad = (1 - 3y_1^2)z_1^2 + (1 - 3y_2^2)z_2^2 \\
&\qquad - k(z_1 - z_2)^2 \le \lVert z\rVert^2
\end{aligned}
$$
이므로 $\Lambda = 1$이다. $\ell < \pi$이면 $\mu_2 > 1$이고 $\Phi \to 0$이다. 특히 상수가 아닌 정상해는 없다.

항목의 $M$은 연산자 노름이다. $y = (1, 1)$에서 $Df$의 고윳값은 $-2$와 $-2 - 2k$이므로 $M \ge 2 + 2k$이고, 조건은 $\ell < \dfrac\pi{\sqrt{2 + 2k}}$보다 넓을 수 없다. $k$가 커지면 $0$으로 줄어든다. 노름은 줄이는 방향과 늘리는 방향을 가리지 않고 크기만 잰다. 두 성분을 묶는 센 결합은 차이를 줄이기만 하는데도 노름에는 큰 값으로 잡힌다.

**3.** $\ell > \pi$라 하자. [[diffusive-logistic-equation|확산이 있는 로지스틱 방정식]]의 (4)를 $f(s) = s - s^3$($f'(0) = 1$)에 쓰면 $(0, \ell)$에서 경계값이 $0$인 양의 정상해 $W$가 있다. $W$는 가운데에 대하여 대칭이므로 $W'(\frac\ell2) = 0$이다. 홀함수로 $[-\ell, \ell]$에 늘이면 $W'(-\frac\ell2) = 0$이기도 하다. $f$가 홀함수이므로 늘인 것도 $W'' + W - W^3 = 0$의 해이다. 따라서 $U(x) = W(x - \frac\ell2)$는 $(0, \ell)$에서 노이만 조건을 만족하는, 상수가 아닌 정상해이다. $(U, U)$에서는 결합의 항이 $0$이므로 이것은 모든 $k$에서 연립방정식의 정상해이고, $|U| < 1$이므로 값이 $[-1, 1]^2$에 든다.
:::

:::exercise[눈에 보이는 무늬까지 걸리는 시간]
단열된 구간 $(0, \ell)$에서
$$
\begin{aligned}
\partial_tu_1 &= \partial_x\partial_xu_1 + u_1 - u_1^3 - u_2, \\
\partial_tu_2 &= d\,\partial_x\partial_xu_2 + 3u_1 - 2u_2
\end{aligned}
$$
를 본다. 고른 상태는 $(0, 0)$이다.

1. $(0, 0)$이 공간이 없는 방정식에서 점근 안정임을 확인하고, 튜링 불안정성이 생기는 $d$의 범위를 구하라.
2. $d = 10$일 때 자라는 물결이 있는 $\ell$은 적어도 얼마보다 커야 하는가?
3. $d = 10$, $\ell = 10$일 때 자라는 물결의 번호 $k$를 모두 찾고, 가장 큰 증가율 $\Lambda_0$과 두 성분의 비를 구하라.
4. 크기 $10^{-3}$인 그 물결이 $0.1$이 되는 데 걸리는 시간을 어림하라. 어느 정리가 이 어림을 뒷받침하고, 그 정리가 말하지 않는 것은 무엇인가?
:::

:::solution
**1.** $J = \begin{pmatrix} 1 & -1 \\ 3 & -2 \end{pmatrix}$이고 $\operatorname{tr}J = -1$, $\det J = 1$이므로 점근 안정이다. [[turing-instability-criterion|튜링 불안정성의 판정]]의 (4)의 (i)에서
$$
\begin{aligned}
d &> \Bigl(\frac{\sqrt1 + \sqrt3}1\Bigr)^2 \\
&= 4 + 2\sqrt3 \approx 7.464
\end{aligned}
$$
이다.

**2.** $d = 10$이면 $\det(J - \rho D) = 10\rho^2 - 8\rho + 1$이고 근은
$$
\rho_\pm = \frac{4 \pm \sqrt6}{10} \approx 0.645,\ 0.155
$$
이다. 자라는 물결은 $\rho_- < (k\pi/\ell)^2 < \rho_+$인 것이다. $\ell \le \pi/\sqrt{\rho_+} \approx 3.912$이면 $k \ge 1$의 물결이 모두 너무 촘촘해서 하나도 없다. 그러므로 $\ell > 3.912$이어야 한다.

**3.** $(k\pi/10)^2$은 $k = 1, 2, 3$에서 약 $0.099$, $0.395$, $0.888$이다. 사이에 드는 것은 $k = 2$뿐이다. $\rho = 0.3948$에서 $J_\rho$의 대각합은 $-1 - 11\rho \approx -5.343$, 행렬식은 약 $-0.5997$이므로
$$
\begin{aligned}
\Lambda_0 &= \tfrac12\bigl(-5.343 \\
&\quad + \sqrt{5.343^2 + 4 \cdot 0.5997}\,\bigr) \\
&\approx 0.110
\end{aligned}
$$
이다. 나머지 물결은 모두 줄어든다. 첫 식에서 $v_2 = (1 - \rho - \Lambda_0)v_1 \approx 0.495v_1$이다. 두 성분은 같은 곳에서 많고, 둘째 성분의 오르내림이 절반쯤이다.

**4.** $\dfrac{\ln100}{\Lambda_0} \approx 41.9$이다. [[nonlinear-turing-instability|비선형 방정식의 튜링 불안정성]]의 (3)에 의해 $\varepsilon e^{\Lambda_0t} \le \delta_0$인 동안 선형화한 해와의 차는 $\frac{(\varepsilon e^{\Lambda_0t})^2}{2\delta_0}$ 이하이다. 다만 정리는 $\delta_0$의 값을 주지 않으므로 $0.1$까지 이 어림이 맞는다고 보장하지는 않는다.

원래 방정식을 수치로 풀면 $t = 41.9$에서 크기는 약 $0.097$로 어림과 3%쯤 다르다. $t = 60$에서는 선형화한 식이 $0.73$을 주지만 계산한 값은 약 $0.33$이고, $t = 200$에서는 약 $0.36$이다. 세제곱의 항이 자람을 멈춘다. 어디서 멈추는지는 이 정리가 말하지 않는다.
:::

:::exercise[같은 모형에서 무늬의 높이 구하기]
앞 문제의 연립방정식에서 이번에는 $d$를 문턱 $d_c = 4 + 2\sqrt3$ 가까이에서 움직인다. $q > 0$이고 $q^2 = \dfrac{\sqrt3 - 1}2$이라 하자.

1. 모든 실수 $\rho$에서 $\det(J - \rho\operatorname{diag}(1, d_c)) = d_c(\rho - q^2)^2$임을 보여라.
2. $N \ge 1$이고 $\ell = N\pi/q$일 때 $d_c$에서 상수가 아닌 정상해가 갈라짐을 보이고, $d(s) = d_c + \delta_2s^2 + o(s^2)$의 $\delta_2$를 구하라.
3. 무늬는 문턱의 어느 쪽에 있는가? $d = d_c + 0.05$일 때 $u_1$의 진폭을 어림하라.
4. $d$가 얼마이고 $\ell$이 얼마일 때 $k = 1$과 $k = 2$의 물결이 함께 문턱에 놓이는가? 그곳에서 2의 방법은 어떻게 되는가?
:::

:::solution
**1.** 행렬식은 $d_c\rho^2 - (d_c - 2)\rho + 1$이다. 문턱에서는 판별식이 $0$이므로 겹근 $\frac{d_c - 2}{2d_c} = \frac{1 + \sqrt3}{4 + 2\sqrt3} = \frac{\sqrt3 - 1}2 = q^2$을 갖는다.

**2.** [[bifurcation-of-steady-states-by-shooting|쏘기로 보는 정상해의 분기]]의 (6)을 쓴다. 매개변수는 $d$이고 $\mathcal{D}(d) = \operatorname{diag}(1, d)$, $A = J$는 $d$에 따르지 않는다. 1에 의해 $J - (j\pi/\ell)^2\mathcal{D}(d_c)$가 가역이 아닌 $j \ge 0$은 $N$뿐이고 핵은 일차원이다.

핵의 벡터는 $v_0 = (1, 1 - q^2)$이다. 왼쪽 핵의 벡터는 첫 열에서 $\hat W_1(1 - q^2) + 3\hat W_2 = 0$이므로 $\hat W = (3, -(1 - q^2))$으로 둔다. $\mathcal{D}'(d) = \operatorname{diag}(0, 1)$이므로
$$
\begin{aligned}
\hat d_0 &= \hat W \cdot (-q^2\mathcal{D}'v_0) \\
&= q^2(1 - q^2)^2 > 0
\end{aligned}
$$
이다. 따라서 갈라진다. 이차항이 없으므로 $y_0 = y_2 = 0$이고, 삼차항은 $(-w_1^3, 0)$이므로 $\hat n_0 = \frac34(-1, 0)$, $\hat W \cdot \hat n_0 = -\frac94$이다. 그러므로
$$
\begin{aligned}
\delta_2 &= \frac9{4q^2(1 - q^2)^2} \\
&= \frac{15 + 9\sqrt3}2 \approx 15.29
\end{aligned}
$$
이다.

**3.** $\delta_2 > 0$이므로 $d > d_c$인 쪽에 둘이 있고, $d \le d_c$이면 가까이에 없다. 진폭은
$$
|s| \approx \sqrt{\frac{0.05}{15.29}} \approx 0.0572
$$
이다. $\ell = \pi/q \approx 5.193$에서 경계값 문제를 수치로 풀면 $u_1$의 $\cos qx$ 성분은 약 $0.0571$이다. 문턱을 1%도 넘지 않았는데 진폭은 $0.05$를 넘는다. 제곱근으로 자라기 때문이다.

**4.** $\rho = (\pi/\ell)^2$과 $4\rho$가 모두 $d\rho^2 - (d - 2)\rho + 1$의 근이어야 한다. 곱에서 $4\rho^2 = \frac1d$, 곧 $\rho = \frac1{2\sqrt d}$이고, 합에서 $5\rho = \frac{d - 2}d$이다. 둘을 모으면 $d - 2 = \frac52\sqrt d$이고
$$
\begin{aligned}
\sqrt d &= \frac{2.5 + \sqrt{14.25}}2 \approx 3.137, \\
d &\approx 9.844, \quad \ell = \frac\pi{\sqrt\rho} \approx 7.870
\end{aligned}
$$
이다. 이 $\ell$을 고정하고 $d$를 움직이면 $j = 1$과 $j = 2$에서 모두 가역이 아니다. 방법의 가정 (가)가 깨지므로 갈라지는지, 몇 개가 갈라지는지 이 정리는 아무 말도 하지 않는다. 두 물결이 서로 영향을 주는 것을 함께 다루는 방법이 필요하다.
:::

:::exercise[움직이는 포식자와 먹이의 되풀이]
$\rho, d_1, d_2 > 0$이고 단열된 상자 $\mathsf{B}$에서 [[lotka-volterra-system|로트카–볼테라 방정식]]에 확산을 더한
$$
\begin{aligned}
\partial_tu_1 &= d_1\operatorname{lap}u_1 + u_1(1 - u_2), \\
\partial_tu_2 &= d_2\operatorname{lap}u_2 + \rho u_2(u_1 - 1)
\end{aligned}
$$
을 본다. $u_1$은 먹이, $u_2$는 포식자이다. $h(s) = s - 1 - \ln s$라 하고, 모든 시각에 있고 $\overline{\mathsf{B}}$에서 두 성분이 모두 양수인 해만 생각한다.

1. $V(t) = \displaystyle\int_{\mathsf{B}}\Bigl(h(u_1) + \frac1\rho h(u_2)\Bigr)dx$의 도함수를 구하라.
2. 어떤 $T > 0$에서 $u(\cdot, T) = u(\cdot, 0)$이면 $u$는 $0 \le t \le T$에서 $x$에 따르지 않음을 보여라.
3. 두 성분이 양수인 정상해를 모두 구하라.
4. 시각에 따라 정말로 되풀이되는 양의 해가 있는가? 경쟁 모형의 랴푸노프 함수와 다른 점은 무엇인가?
:::

:::solution
**1.** $h'(s) = 1 - \frac1s$, $h''(s) = \frac1{s^2}$이다. 반응이 내는 몫은 점마다
$$
\begin{aligned}
&h'(u_1)u_1(1 - u_2) \\
&\qquad + \tfrac1\rho h'(u_2)\rho u_2(u_1 - 1) \\
&\quad = (u_1 - 1)(1 - u_2) \\
&\qquad + (u_2 - 1)(u_1 - 1) = 0
\end{aligned}
$$
이다. 확산이 내는 몫은 [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (7)로 부분적분하면 기울기의 항만 남는다. $t > 0$에서
$$
\begin{aligned}
V'(t) &= -d_1\int_{\mathsf{B}}\frac{\lVert\operatorname{grad}u_1\rVert^2}{u_1^2}\,dx \\
&\quad - \frac{d_2}\rho\int_{\mathsf{B}}\frac{\lVert\operatorname{grad}u_2\rVert^2}{u_2^2}\,dx
\end{aligned}
$$
이다.

**2.** $V$는 $[0, T]$에서 연속이고 $V' \le 0$이며 $V(T) = V(0)$이므로 $V$는 상수이다. 그러면 $0 < t < T$에서 $V'(t) = 0$이고, 두 적분의 피적분함수가 연속이고 $0$ 이상이므로 $\operatorname{grad}u_1 = \operatorname{grad}u_2 = 0$이다. 연속성에 의해 $t = 0$과 $t = T$에서도 $x$에 따르지 않는다.

**3.** 정상해는 모든 $T$에서 2의 가정을 만족하므로 상수이다. 양수인 평형점은 $(1, 1)$뿐이다.

**4.** 있다. $x$에 따르지 않는 해는 로트카–볼테라 방정식의 해이고, 그 항목의 (5)에 의해 $(1, 1)$이 아닌 양수의 점에서 출발한 해는 모두 주기해이다. 2는 되풀이되는 양의 해가 이것뿐이라고 말한다.

[[lyapunov-functional-for-competition-diffusion|확산하며 경쟁하는 두 종의 랴푸노프 함수]]의 (1)에는 기울기의 항 말고도 평형점에서 벗어난 크기의 제곱이 음의 부호로 들어 있다. 그래서 고르게 된 뒤에도 계속 줄어들어 평형점으로 간다. 여기서는 그 몫이 꼭 $0$이다. 확산은 자리마다 다른 것을 지우지만, 모든 자리가 함께 오르내리는 것은 막지 못한다.
:::

:::exercise[지나간 유행에서 거꾸로 읽기]
어떤 동물의 병이 [[epidemic-waves|감염병의 진행파]]의 모형을 따른다. 감염된 동물의 확산계수는 $\kappa = 60$ (km²/년)이고, 병은 해마다 $30$ km씩 나아가며, 지나간 땅에는 감염되지 않은 동물이 처음의 $10\%$ 남았다. 수는 만든 것이다.

1. 진행파가 가장 느린 빠르기로 간다고 가정하고 $\beta s_0 - \gamma$를 구하라. 가정을 버리면 무엇이 남는가?
2. $\mathcal{R} = \beta s_0/\gamma$와 감염이 이어지는 평균 기간 $1/\gamma$를 구하라.
3. 한꺼번에 감염되어 있는 비율 $I/s_0$은 얼마를 넘지 않는가?
4. 처음에 몇 퍼센트에게 백신을 놓으면 진행파가 없어지는가?
5. 일반으로 지나간 땅에서는 $\beta S_- < \gamma$임을 보여라. 뜻을 말하라.
:::

:::solution
**1.** $x$를 $\sqrt\kappa$배로 늘이면 확산계수가 $1$인 모형이 되고 빠르기 $C$는 $c = C/\sqrt\kappa$로 바뀐다. 그 항목의 (3)에서 가장 느린 빠르기이면
$$
\begin{aligned}
30 &= 2\sqrt{60(\beta s_0 - \gamma)}, \\
\beta s_0 - \gamma &= \frac{900}{240} = 3.75 \ (1/\text{년})
\end{aligned}
$$
이다. 가정을 버리면 (3)은 $c \ge 2\sqrt{\beta s_0 - \gamma}$만 주므로 $0 < \beta s_0 - \gamma \le 3.75$만 남는다.

**2.** (4)에서 $S_- = 0.1s_0$을 넣으면 $\ln10 = 0.9\mathcal{R}$이고 $\mathcal{R} \approx 2.558$이다. 이것은 빠르기에 따르지 않으므로 1의 가정과 상관없다. 1의 가정을 쓰면 $\gamma(\mathcal{R} - 1) = 3.75$에서 $\gamma \approx 2.406$이고
$$
\frac1\gamma \approx 0.416\ \text{년} \approx 152\ \text{일}
$$
이다.

**3.** (5)를 $s_0$으로 나누면
$$
\begin{aligned}
\frac I{s_0} &\le 1 - \frac1{\mathcal{R}} - \frac{\ln\mathcal{R}}{\mathcal{R}} \\
&\approx 0.242
\end{aligned}
$$
이다. 모두 $90\%$가 걸리지만 한 순간 한 곳에서 걸려 있는 것은 $24.2\%$ 이하이다.

**4.** 감염될 수 있는 쪽이 $(1 - p)s_0$이 되면 (3)의 조건은 $(1 - p)\mathcal{R} > 1$이다. 그러므로 $p \ge 1 - \frac1{\mathcal{R}} \approx 0.609$이면 진행파가 없다. 약 $61\%$이다.

**5.** $\chi(w) = w + \frac\gamma\beta\ln(1 - \frac w{s_0})$은 순오목이고 $\chi(0) = \chi(w_-) = 0$이다. 그러므로 $\chi'(w_-) < 0$이다.
$$
\begin{aligned}
\chi'(w_-) &= 1 - \frac\gamma{\beta(s_0 - w_-)} \\
&= 1 - \frac\gamma{\beta S_-}
\end{aligned}
$$
이므로 $\beta S_- < \gamma$이다.

지나간 땅의 밀도 $S_-$를 새로운 처음 밀도로 보면 (3)의 첫 조건이 깨진다. 남은 동물만으로는 둘째 진행파가 생길 수 없다. 이 자료에서는 $0.1\mathcal{R} \approx 0.256$으로 $1$보다 훨씬 작다. 태어나는 동물이 있으면 밀도가 다시 차오르므로 이 결론은 그 전까지의 것이다.
:::
