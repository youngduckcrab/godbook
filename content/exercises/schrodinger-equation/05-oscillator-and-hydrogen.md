---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[가운데가 빈 상태에서 출발한 진동자]
진동수가 $1$인 1차원 조화진동자에서 처음 상태가 $x^2e^{-x^2/2}$의 상수배이고 노름이 $1$이다.

1. 에너지를 재면 어떤 값이 어떤 확률로 나오는가? 평균은 얼마인가?
2. 시각 $t$의 상태를 구하라.
3. 시각 $0$과 $\frac\pi2$의 확률밀도에서 $0$인 자리를 견주고, $x^2$의 평균이 시각에 따라 어떻게 변하는지 구하라.
:::

:::solution
**1.** $e^{-x^2/2}$에 $-\frac12\frac{d^2}{dx^2} + \frac12x^2$을 쓰면 $\frac12$배가 되고, $(x^2 - \frac12)e^{-x^2/2}$에 쓰면 $\frac52$배가 된다. 그래서 [[quantum-harmonic-oscillator|양자 조화진동자]]의 (2)에 의해 둘은 $e_0$과 $e_2$의 상수배이다. $x^2 = \frac12 + (x^2 - \frac12)$이고
$$
\begin{gathered}
\int\tfrac14e^{-x^2} = \frac{\sqrt\pi}{4}, \\
\int(x^2 - \tfrac12)^2e^{-x^2} = \frac{\sqrt\pi}{2}
\end{gathered}
$$
이므로 확률은 $\frac12$이 $\frac13$, $\frac52$가 $\frac23$이다. 평균은 $\frac16 + \frac53 = \frac{11}{6}$이다.

**2.** 같은 항목의 (4)에 의해, 상수배를 빼면
$$
\begin{aligned}
u(x, t) &= e^{-it/2}e^{-x^2/2} \\
&\quad \cdot \bigl(\tfrac12 + (x^2 - \tfrac12)e^{-2it}\bigr)
\end{aligned}
$$
이다. 노름의 제곱은 $\frac{3\sqrt\pi}{4}$이다.

**3.** 시각 $0$에는 $x = 0$에서만 $0$이다. 시각 $\frac\pi2$에는 $e^{-2it} = -1$이므로 괄호가 $1 - x^2$이고, $x = \pm1$에서 $0$이다. 비어 있던 가운데가 차고 양옆에 빈 자리가 생긴다.

괄호의 절댓값의 제곱은
$$
\begin{aligned}
&\tfrac14 + (x^2 - \tfrac12)^2 \\
&\quad + (x^2 - \tfrac12)\cos 2t
\end{aligned}
$$
이다. $e^{-x^2}$을 곱한 $1$, $x^2$, $x^4$, $x^6$의 적분은 $\sqrt\pi$의 $1$, $\frac12$, $\frac34$, $\frac{15}{8}$배이므로, $x^2$을 곱해 적분하고 $\frac{3\sqrt\pi}{4}$로 나누면 평균은
$$
\frac{11}{6} + \frac23\cos 2t
$$
이다. 시각 $0$에 $\frac52$, 시각 $\frac\pi2$에 $\frac76$이고 주기는 $\pi$이다. 시간에 대한 평균 $\frac{11}{6}$은 에너지의 평균과 같다.
:::

:::exercise[용수철이 갑자기 세어질 때]
입자가 진동수 $1$인 조화진동자의 바닥 상태 $\pi^{-1/4}e^{-x^2/2}$에 있다. 시각 $0$에 퍼텐셜이 $\frac12x^2$에서 $2x^2$으로 순식간에 바뀌고 상태는 그대로라고 하자.

1. [[coherent-states|결맞은 상태]]의 (5)로 그 뒤의 해와 확률밀도의 분산을 구하라. 분산은 어느 범위에서 어떤 주기로 변하는가?
2. 에너지를 재면 새 바닥 상태의 에너지가 나올 확률은 얼마인가?
3. 새 퍼텐셜에서 에너지의 평균을 구하라. 2의 확률이 $\frac{15}{16}$ 이상이라는 것을 평균만으로 알 수 있음을 보여라.
:::

:::solution
**1.** 퍼텐셜이 $\frac12\kappa x^2$이고 $\kappa = 4$이므로 $q = 0$, $g = 0$, $\theta = 0$으로 두고 $z'' = -4z$를 푼다. 처음 모양이 $e^{-x^2/2}$이려면 $\frac{iz'(0)}{2z(0)} = -\frac12$이어야 하므로 $z(0) = 1$, $z'(0) = i$로 잡는다. 그러면
$$
z(t) = \cos 2t + \frac i2\sin 2t
$$
이고 $\varpi = \operatorname{Im}(z'(0)\overline{z(0)}) = 1 > 0$이다. 해는 $z^{-1/2}$을 $t = 0$에서 $1$이 되게 연속으로 잡은
$$
\pi^{-1/4}z(t)^{-1/2}\exp\Bigl(\frac{iz'(t)}{2z(t)}x^2\Bigr)
$$
이다. 분산은
$$
\frac{|z|^2}{2} = \frac12\Bigl(\cos^22t + \frac14\sin^22t\Bigr)
$$
이고 $\frac12$과 $\frac18$ 사이를 주기 $\frac\pi2$로 오간다. 새 바닥 상태의 분산은 $\frac14$이므로 너비가 그보다 넓어졌다 좁아졌다 한다.

**2.** [[quantum-harmonic-oscillator|양자 조화진동자]]의 (5)에서 $\omega = 2$이고 새 바닥 상태는 $(\frac2\pi)^{1/4}e^{-x^2}$이다. 내적은
$$
\frac{2^{1/4}}{\sqrt\pi}\int_{\mathbb{R}}e^{-3x^2/2}\,dx = 2^{1/4}\sqrt{\frac23}
$$
이므로 확률은 $\frac{2\sqrt2}{3} \approx 0.943$이다.

**3.** 처음 상태를 $u$라 하면 $\lVert \mathsf{D}u \rVert^2 = \lVert xu \rVert^2 = \frac12$이므로
$$
\tfrac12\lVert \mathsf{D}u \rVert^2 + 2\lVert xu \rVert^2 = \frac14 + 1 = \frac54
$$
이다. 같은 항목의 (3)의 (i)을 (5)의 $S_\omega$로 옮기면 이것은 준위 $2(n + \frac12)$을 확률 $p_n$으로 평균한 값이다. 실제로 $u = S_\omega v$이면 $\lVert \mathsf{D}u \rVert^2 = \omega\lVert \mathsf{D}v \rVert^2$이고 $\omega^2\lVert xu \rVert^2 = \omega\lVert xv \rVert^2$이다.

처음 상태는 짝함수이고 $n$이 홀수인 고유함수는 홀함수이므로 홀수 $n$의 확률은 $0$이다. 바닥 다음으로 나올 수 있는 준위는 $n = 2$의 $5$이고 바닥보다 $4$만큼 높다. 그래서 바닥이 아닐 확률을 $p$라 하면 $\frac54 \ge 1 + 4p$이고 $p \le \frac{1}{16}$이다. 실제 값은 약 $0.057$이다.
:::

:::exercise[계산하지 않고 고르기]
물음마다 이 단원의 어느 사실을 쓰면 되는지 고르고 답하라.

1. 진동수 $1$인 1차원 진동자의 처음 상태가 $(0, 1)$에서 $1$, 그 밖에서 $0$인 함수이다. 시각 $\pi$에 입자는 어디에 있는가?
2. 처음 상태가 $|x| \le 1$에서 $\frac{1}{\sqrt2}$, 그 밖에서 $0$이면 시각 $\frac\pi2$의 확률밀도는 무엇인가? 그때 $x^2$의 평균은 유한한가?
3. 4차원의 조화진동자에서 에너지 $5$의 중복도는 얼마인가?
4. 3차원에서 $V(x) = -\dfrac{1}{9\lVert x \rVert^2 + 1}$인 입자에 음의 고윳값이 있는가?
5. $Z = 1$인 수소 원자에서 에너지가 $-0.03$과 $-0.01$ 사이인 고유벡터로 이루어진, 서로 직교하는 벡터를 몇 개까지 고를 수 있는가?
:::

:::solution
**1.** [[mehler-kernel-and-oscillator-propagator|멜러 핵과 조화진동자의 전파핵]]의 (4)에서 $U(\pi) = -iR$이다. 상태는 처음 것을 뒤집고 $-i$를 곱한 것이므로 입자는 $(-1, 0)$에 있고, 그 안에서 고르게 퍼져 있다.

**2.** 같은 항목의 (3)에서 $t = \frac\pi2$이면 $\cos t = 0$, $\sin t = 1$이므로 상태를 주는 연속함수의 절댓값은
$$
\begin{aligned}
&\frac{1}{\sqrt{2\pi}}\Bigl|\int_{-1}^1\frac{e^{-ixy}}{\sqrt2}\,dy\Bigr| \\
&\ = \frac{1}{\sqrt\pi}\Bigl|\frac{\sin x}{x}\Bigr|
\end{aligned}
$$
이다($x = 0$에서는 $\frac{1}{\sqrt\pi}$). 확률밀도는 $\frac{\sin^2x}{\pi x^2}$이다. 여기에 $x^2$을 곱하면 $\frac{\sin^2x}{\pi}$이므로 평균은 유한하지 않다. 처음에 끊긴 상태의 운동량이 넓게 흩어져 있던 것이 사분의 일 주기 뒤에 자리로 나타난다.

**3.** [[quantum-harmonic-oscillator|양자 조화진동자]]의 (6)에서 $d = 4$이면 준위는 $M + 2$이고($M = 0, 1, 2, \dots$) $M = 3$이다. 중복도는 $\binom{6}{3} = 20$이다.

**4.** 없다. $r = \lVert x \rVert > 0$에서 $0 < \frac{1}{9r^2 + 1} < \frac{1}{8r^2}$이므로 [[hardy-and-coulomb-inequalities|하디 부등식과 쿨롱 부등식]]의 (5)의 (i)에 의해 모든 $u \in \mathbf{H}^1$에서 $\frac12\lVert \mathsf{D}u \rVert^2 + \int V|u|^2 \ge 0$이다. $u \ne 0$이 고윳값 $E$의 고유벡터이면 왼쪽은 $E\lVert u \rVert^2$이므로 $E \ge 0$이다.

**5.** [[hydrogen-atom-energy-levels|수소 원자의 에너지 준위]]의 (3)에서 고윳값은 $-\frac{1}{2N^2}$이고 중복도는 $N^2$이다. $0.01 < \frac{1}{2N^2} < 0.03$은 $16.7 < N^2 < 50$쯤이므로 $N = 5, 6, 7$이다. 서로 다른 고윳값의 고유공간은 직교하므로 $25 + 36 + 49 = 110$개까지 고를 수 있다.
:::

:::exercise[다른 차원의 수소 원자]
$n \ge 2$는 정수이고 $r = \lVert x \rVert$, $Z > 0$이다. $u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$에 대하여
$$
q(u) = \tfrac12\lVert \mathsf{D}u \rVert^2 - Z\lVert r^{-1/2}u \rVert^2
$$
라 하자.

1. $\lVert u \rVert = 1$인 $u$에 걸친 $q(u)$의 최솟값과 최솟값이 되는 $u$를 모두 구하라.
2. $\lVert u \rVert = 1$이고 $q(u) \le 0$이면 $\lVert \mathsf{D}u \rVert \le \frac{4Z}{n - 1}$임을 보여라.
3. 1의 최솟값은 $n$이 커지면 어떻게 되는가? $n = 1$에서는 같은 문제가 왜 처음부터 막히는가?
:::

:::solution
**1.** [[hardy-and-coulomb-inequalities|하디 부등식과 쿨롱 부등식]]의 (2)의 등식에서 $b = \frac{2Z}{n - 1}$로 둔다. $b(n - 1) = 2Z$이므로
$$
\begin{aligned}
q(u) &= \frac12\sum_{j=1}^n\Bigl\lVert \mathsf{D}_ju + b\frac{x_j}{r}u \Bigr\rVert^2 \\
&\quad - \frac{b^2}{2}\lVert u \rVert^2
\end{aligned}
$$
이다. 따라서 $q(u) \ge -\frac{b^2}{2}$이고, 등호는 정확히 모든 $j$에서 $\mathsf{D}_ju = -b\frac{x_j}{r}u$일 때이다. 같은 항목의 (4)의 (ii)에 의해 그런 $u$는 $e^{-br}$의 상수배가 주는 원소뿐이다. 최솟값은
$$
-\frac{2Z^2}{(n - 1)^2}
$$
이고, 노름이 $1$이 되게 맞춘 $e^{-2Zr/(n - 1)}$의 상수배에서만 나온다. $n = 3$이면 $-\frac{Z^2}{2}$이고 $n = 2$이면 $-2Z^2$이다.

**2.** 같은 항목의 (2)의 부등식에서 $\lVert r^{-1/2}u \rVert^2 \le \frac{2}{n - 1}\lVert \mathsf{D}u \rVert$이다. $q(u) \le 0$이면
$$
\tfrac12\lVert \mathsf{D}u \rVert^2 \le \frac{2Z}{n - 1}\lVert \mathsf{D}u \rVert
$$
이다. $\mathsf{D}u = 0$이면 부등식은 분명하고, 아니면 $\lVert \mathsf{D}u \rVert$로 나눈다.

**3.** $n$이 커지면 최솟값은 $0$으로 올라간다. 차원이 높으면 원점 가까이에 모여 있는 데 드는 운동에너지가 커서 퍼텐셜이 낮은 곳을 쓰기 어렵다. $n = 1$이면 원점에서 $0$이 아닌 연속함수 $f$에서 $\int\frac{|f|^2}{|x|} = \infty$이다. $e^{-x^2}$이 주는 원소는 $\mathbf{H}^1(\mathbb{R}; \mathbb{C})$에 들지만 $|x|^{-1/2}$을 곱한 것이 $\mathbf{L}^2$에 없으므로 $q$를 모든 $u \in \mathbf{H}^1$에서 정할 수 없다.
:::

:::exercise[직선에서는 묶고 공간에서는 묶지 못하는 우물]
공간의 차원은 $3$이고 $r = \lVert x \rVert$이다. 퍼텐셜이 $V(r) = -c(\operatorname{sech}r)^2$인 입자를 생각하자. $l = 0$인 고유벡터는 [[central-potentials-and-the-radial-equation|중심력 퍼텐셜과 반지름 방정식]]의 $T_YJ_+v$($Y = 1$) 꼴인 고유벡터이다.

1. $c = 1$이면 $l = 0$인 고유벡터가 없음을 보여라.
2. $c = 3$이면 에너지가 $-\frac12$인 $l = 0$의 고유벡터가 있음을 보여라.
3. 1차원에서 $c = 3$일 때에는 에너지가 $-2$인 묶인 상태 $(\operatorname{sech}x)^2$이 있다. 이것에서 3차원의 $l = 0$인 고유벡터가 나오는가?
:::

:::solution
$V$는 연속이고 $|V| \le c$이므로 그 항목의 가정을 만족한다.

**1.** $T_YJ_+v$가 고윳값 $E$의 고유벡터라 하자. (3)에 의해 $v$는 두 번 연속미분가능하고 $-\frac12v'' + Vv = Ev$이며, $r \to 0$일 때 $\frac{v(r)}{r}$는 어떤 $\alpha$로 수렴한다. 그래서 $v(r) \to 0$이고, $v'' = 2(V - E)v \to 0$이므로 $v'$도 $0$에서 극한을 가지며 그 극한은 $\alpha$이다.

$\psi(r) = v(r)$, $\psi(0) = 0$, $\psi(-r) = -v(r)$로 $\psi : \mathbb{R} \to \mathbb{C}$를 정하자. $\psi'$은 $0$에서 $\alpha$로 이어지고 $\psi''$은 $0$에서 $0$으로 이어지므로 $\psi$는 두 번 연속미분가능하고 $-\frac12\psi'' - (\operatorname{sech}x)^2\psi = E\psi$를 만족한다. $\int|\psi|^2 = 2\int_0^\infty|v|^2 < \infty$이다. [[bound-states-by-the-birman-schwinger-method|비르만–슈윙거 방법으로 음의 고윳값 세기]]의 (7)에 의해 $J\psi$는 1차원 퍼텐셜 $-(\operatorname{sech}x)^2$의 고윳값 $E$의 고유공간에 든다. 그런데 [[reflectionless-potential|되비치지 않는 퍼텐셜]]의 (2)에 의해 그 고유공간의 원소는 $\operatorname{sech}$의 상수배뿐이다. $\psi$는 홀함수이고 $\operatorname{sech}$는 $0$이 되지 않는 짝함수이므로 $\psi = 0$이다. 이것은 $T_YJ_+v \ne 0$에 어긋난다.

**2.** $v(r) = \operatorname{sech}r\tanh r$로 둔다. $a = \operatorname{sech}r$, $\theta = \tanh r$로 쓰면 $a' = -a\theta$, $\theta' = a^2 = 1 - \theta^2$이므로
$$
\begin{aligned}
v' &= a^3 - a\theta^2 = 2a^3 - a, \\
v'' &= -6a^3\theta + a\theta = (1 - 6a^2)v
\end{aligned}
$$
이다. 그래서 $-\frac12v'' - 3a^2v = -\frac12v$이다. $\frac{v(r)}{r} \to 1$이고 $v$와 $v'$은 $e^{-r}$의 상수배로 눌리므로 (4)의 가정이 모두 성립한다. 따라서 $\frac{v(r)}{r}$의 상수배가 에너지 $-\frac12$의 고유벡터를 준다.

**3.** 나오지 않는다. $v(r) = (\operatorname{sech}r)^2$은 반지름 방정식을 만족하지만 $r \to 0$일 때 $\frac{v(r)}{r}$가 수렴하지 않으므로 (3)의 (ii)에 어긋난다. 원점에서 $0$이 되는 해만 공간의 상태가 된다. 직선에서 이 우물의 바닥 상태는 짝함수이므로 빠지고, 홀함수인 상태가 생길 만큼 우물이 깊어야 $l = 0$인 상태가 생긴다.
:::

:::exercise[핵의 전하가 갑자기 두 배가 될 때]
$Z = 1$인 수소 원자가 바닥 상태 $u = \pi^{-1/2}e^{-r}$에 있다. 시각 $0$에 핵의 전하가 순식간에 $Z = 2$로 바뀌고 전자의 상태는 그대로라고 하자. 아래의 $E_N$, $w_{N,l,m}$, $q$는 [[hydrogen-atom-energy-levels|수소 원자의 에너지 준위]]에서 $Z = 2$로 둔 것이고, $P_N$은 에너지를 재어 $E_N = -\frac{2}{N^2}$가 나올 확률, 곧 $u$를 $E_N$의 고유공간에 정사영한 것의 노름의 제곱이다.

1. $P_1$과 $P_2$를 구하라.
2. $q(u)$를 구하라.
3. $u_M$을 $u$를 $E_1, \dots, E_M$의 고유공간의 합에 정사영한 것이라 하자. $u_M$이 $u$로 수렴한다면 $q(u) \le \sum_{N=1}^\infty P_NE_N$이어야 함을 보여라.
4. 전자가 어느 준위에도 있지 않을 확률이 양수임을 보여라.
:::

:::solution
**1.** $u$는 $l = 0$인 $T_{0,0}$의 상에 들므로 $l \ge 1$인 $w_{N,l,m}$과 직교한다. 그래서 $l = 0$만 보면 된다. $\int_0^\infty r^je^{-sr}dr = \frac{j!}{s^{j+1}}$을 쓴다.

$N = 1$의 고유벡터는 $(\frac8\pi)^{1/2}e^{-2r}$이고 내적은
$$
4\sqrt8\int_0^\infty r^2e^{-3r}\,dr = \frac{16\sqrt2}{27}
$$
이므로 $P_1 = \frac{512}{729} \approx 0.702$이다.

$N = 2$의 고유벡터는 $(1 - r)e^{-r}$의 상수배이고, 노름의 제곱은 $4\pi(\frac14 - \frac34 + \frac34) = \pi$이다. 내적은
$$
\begin{aligned}
&4\int_0^\infty r^2(1 - r)e^{-2r}\,dr \\
&\ = 4\Bigl(\frac14 - \frac38\Bigr) = -\frac12
\end{aligned}
$$
이므로 $P_2 = \frac14$이다.

**2.** $Z = 1$일 때의 비리얼 등식((4))에서 $\frac12\lVert \mathsf{D}u \rVert^2 = \frac12$이고 $\langle r^{-1}u, u \rangle = 1$이다. 따라서 $q(u) = \frac12 - 2 = -\frac32$이다.

**3.** $u_M$은 서로 직교하는 고유벡터 $y_1, \dots, y_M$의 합이고 $y_N$은 $E_N$의 고유공간에 든다. 고유벡터의 정의에서 서로 다른 $N$의 항은 $q$에서 섞이지 않으므로
$$
q(u_M) = \sum_{N=1}^MP_NE_N
$$
이고 $M$에 대하여 줄어든다. $q(u_M) \le 0$이므로 [[hardy-and-coulomb-inequalities|하디 부등식과 쿨롱 부등식]]의 (2)에서 $\frac12\lVert \mathsf{D}u_M \rVert^2 \le 2\lVert u_M \rVert\lVert \mathsf{D}u_M \rVert$이고, $\lVert \mathsf{D}u_M \rVert \le 4$이다.

$u_M \to u$라 하자. 같은 항목의 (2)에서
$$
\begin{aligned}
&\lVert r^{-1/2}(u_M - u) \rVert^2 \\
&\ \le \lVert u_M - u \rVert\,\lVert \mathsf{D}(u_M - u) \rVert
\end{aligned}
$$
이고 오른쪽은 $0$으로 가므로 $\lVert r^{-1/2}u_M \rVert \to \lVert r^{-1/2}u \rVert$이다.

운동에너지를 보자. $\varphi \in C_c^\infty(\mathbb{R}^3; \mathbb{C})$이면 $\langle \mathsf{D}_ju_M, J\varphi \rangle = -\langle u_M, J\partial_j\varphi \rangle$는 $\langle \mathsf{D}_ju, J\varphi \rangle$로 간다. $J\varphi$들은 $\mathbf{L}^2$에서 조밀하고 $\lVert \mathsf{D}_ju_M \rVert$은 유계이므로, $J\varphi$를 $\mathsf{D}_ju$로 바꾸어도 수렴한다. 그래서
$$
\begin{aligned}
\lVert \mathsf{D}u \rVert^2 &= \lim_{M \to \infty}\operatorname{Re}\sum_{j=1}^3\langle \mathsf{D}_ju_M, \mathsf{D}_ju \rangle \\
&\le \lVert \mathsf{D}u \rVert\,\liminf_{M \to \infty}\lVert \mathsf{D}u_M \rVert
\end{aligned}
$$
이고 $\lVert \mathsf{D}u \rVert \le \liminf\lVert \mathsf{D}u_M \rVert$이다. 두 결과를 합치면
$$
q(u) \le \liminf_{M \to \infty}q(u_M) = \sum_{N=1}^\infty P_NE_N
$$
이다.

**4.** 모든 $E_N$이 음수이므로
$$
\begin{aligned}
\sum_{N=1}^\infty P_NE_N &\le -2P_1 - \frac12P_2 \\
&= -\frac{1024}{729} - \frac18 < -1.52
\end{aligned}
$$
이다. $q(u) = -\frac32$는 이보다 크므로 3에 의해 $u_M$은 $u$로 수렴하지 않는다. 피타고라스 정리에서 $\lVert u_M \rVert^2 = \sum_{N \le M}P_N$이고 $\lVert u - u_M \rVert^2 = 1 - \sum_{N \le M}P_N$이므로 $\sum_NP_N < 1$이다. 모자란 만큼이 전자가 어느 준위에도 묶이지 않을 확률이다. 에너지의 평균을 $-\frac32$로 맞추려면 묶이지 않은 몫이 양의 에너지를 가져야 한다.
:::
