---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[반사를 없애는 얇은 층]
$E = 8$이고 퍼텐셜이 $x \le 0$에서 $0$, $x \ge \frac\pi4$에서 $\frac{15}{2}$이다. 그 사이 $0 < x < \frac\pi4$에서는 $6$이다.

1. $0 < x < \frac\pi4$에 층이 없고 $x > 0$에서 바로 $\frac{15}{2}$인 계단의 투과 계수를 구하라.
2. 층이 있을 때의 투과 계수를 구하라.
3. 계단의 양쪽에서 파수가 $k_-$, $k_+$일 때, 사이에 넣어 반사를 없앨 수 있는 층의 파수 $q$와 폭 $a$를 하나씩 구하라.
4. 그 층은 모든 에너지에서 반사를 없애는가?
:::

:::solution
**1.** $k_- = \sqrt{16} = 4$, $k_+ = \sqrt{2 \cdot \frac12} = 1$이므로 [[scattering-by-a-one-dimensional-potential|1차원 퍼텐셜의 투과와 반사]]의 (6)에 의해 $T = \frac{4 \cdot 4 \cdot 1}{25} = \frac{16}{25}$이다.

**2.** 층에서 파수는 $q = \sqrt{2 \cdot 2} = 2$이고 $qa = \frac\pi2$이다. 반사가 없는 해가 있는지 왼쪽에서부터 이어 본다. $x \le 0$에서 $\psi = e^{4ix}$라 하면 $\psi(0) = 1$, $\psi'(0) = 4i$이므로 층에서
$$
\psi(x) = \cos 2x + 2i\sin 2x
$$
이다. $x = \frac\pi4$에서 $\psi = 2i$, $\psi' = -2$이고 $\psi' = i\psi$이다. $k_+ = 1$이므로 오른쪽에서 $\psi$는 $\mathsf{t}e^{ix}$ 꼴로 이어지고 $|\mathsf{t}| = 2$이다. 같은 항목의 (2)에서 이런 해는 하나뿐이므로 $\mathsf{r} = 0$이다. $T = \frac14|\mathsf{t}|^2 = 1$이고 (3)과 맞는다.

**3.** 같은 계산을 글자로 하면 층에서 $\psi = \cos qx + \frac{ik_-}{q}\sin qx$이다. $qa = \frac\pi2$로 잡으면 $x = a$에서 $\psi = \frac{ik_-}{q}$, $\psi' = -q$이고
$$
\frac{\psi'(a)}{\psi(a)} = \frac{iq^2}{k_-}
$$
이다. 이것이 $ik_+$이면 되므로 $q = \sqrt{k_-k_+}$, $a = \frac{\pi}{2q}$이면 반사가 없다. 위의 수는 $q^2 = 4 = 4 \cdot 1$을 만족한다. 두 경계에서 되돌아온 파동들이 서로 지운다.

**4.** 아니다. 층의 높이와 폭을 정해 두면 에너지가 바뀔 때 $q^2 = k_-k_+$와 $qa = \frac\pi2$가 깨진다. $E = 10$이면 $k_- = \sqrt{20}$, $q = \sqrt8$, $k_+ = \sqrt5$이고 같은 방법으로 계산하면 $T \approx 0.949$이다. 층이 없을 때의 $\frac89$보다는 낫지만 $1$은 아니다.
:::

:::exercise[장벽을 늘어놓는 간격]
$E = \frac12$이고, 높이가 $\frac12$이고 폭이 $2$인 네모난 장벽 $N$개를 사이를 $g \ge 0$만큼 띄어 나란히 놓는다.

1. 장벽 하나의 투과 계수 $T$와 $\frac RT$를 구하고, $\tau = \cos g - \sin g$임을 보여라. $\tau$는 [[transfer-matrix-method|전달행렬의 방법]]의 (4)의 것이다.
2. $g = \frac\pi4$, $\frac\pi2$, $\frac{3\pi}{4}$에서 $N = 1, 2, 3, 4$의 투과 계수를 구하라.
3. 세 간격에서 $N$을 키우면 투과 계수는 어떻게 되는가? 셋째 간격에서 $N$이 하나 늘 때마다 몇 배쯤이 되는가?
4. $g = 0$이면 폭이 $2N$인 장벽 하나이다. 답이 [[tunnelling-through-a-rectangular-barrier|네모난 장벽과 터널링]]의 (2)와 맞는지 확인하라.
:::

:::solution
**1.** $k = 1$이다. 전달행렬 항목의 (2)의 (iii)에서 $\lambda = 2(\frac12 - \frac12) = 0$이므로 $C = 1$, $S(x) = x$이고
$$
\alpha = e^{-2i}(1 + i), \quad \beta = -ie^{-2i}
$$
이다. $T = \frac{1}{|\alpha|^2} = \frac12$이고 $\frac RT = |\beta|^2 = 1$이다. 되풀이되는 길이는 $d = 2 + g$이므로
$$
\alpha e^{id} = (1 + i)e^{ig}
$$
이고 실수부는 $\cos g - \sin g$이다.

**2.** 같은 항목의 (4)에서 $T_N = \frac{1}{1 + u_N^2}$이고 $u_{j+1} = 2\tau u_j - u_{j-1}$이다.

$g = \frac\pi4$이면 $\tau = 0$이고 $u_N$은 $1, 0, -1, 0$이다. $T_N$은 $\frac12, 1, \frac12, 1$이다.

$g = \frac\pi2$이면 $\tau = -1$이고 $|u_N| = N$이다. $T_N$은 $\frac12, \frac15, \frac{1}{10}, \frac{1}{17}$이다.

$g = \frac{3\pi}{4}$이면 $\tau = -\sqrt2$이고 $u_N$은 $1, -2\sqrt2, 7, -12\sqrt2$이다. 제곱은 $1, 8, 49, 288$이므로 $T_N$은 $\frac12, \frac19, \frac{1}{50}, \frac{1}{289}$이다.

**3.** 첫째 간격에서는 $\frac12$과 $1$을 되풀이하고 $0$으로 가지 않는다. 둘째에서는 $\frac{1}{1 + N^2}$로 천천히 $0$에 간다. 셋째에서는 $|\tau| = \sqrt2 = \cosh\eta$, $\sinh\eta = 1$이므로 $e^\eta = \sqrt2 + 1$이고 $u_N^2 = (\sinh N\eta)^2$이다. 그래서 $T_N = (\cosh N\eta)^{-2}$이고, $N$이 하나 늘 때마다
$$
\begin{aligned}
e^{-2\eta} &= (\sqrt2 - 1)^2 \\
&= 3 - 2\sqrt2 \approx 0.172
\end{aligned}
$$
배쯤이 된다. 장벽은 모두 같은데 간격만으로 통과하는 에너지가 되기도 하고 막히는 에너지가 되기도 한다.

**4.** $g = 0$이면 $\tau = 1$이므로 $|u_N| = N$이고 $T_N = \frac{1}{1 + N^2}$이다. 네모난 장벽의 (2)에서 $V_0 = \frac12$, $a = 2N$을 넣으면 $\frac12V_0a^2 = N^2$이므로 같다.
:::

:::exercise[벽 가까이에 놓인 끌어당기는 점]
$g > 0$, $b > 0$이다. 반직선 $[0, \infty)$에서 연속이고 $\psi(0) = 0$인 $\psi$가 $(0, b)$와 $(b, \infty)$에서 두 번 연속미분가능하며 $-\frac12\psi'' = E\psi$를 만족하고
$$
\psi'(b+) - \psi'(b-) = -2g\,\psi(b)
$$
라 하자. $\psi'$은 $0$에서도 유한한 극한을 갖는다.

1. 이런 $\psi$ 가운데 영함수가 아니고 제곱해서 적분할 수 있는 것이 있는 $E$를 [[delta-potential|한 점에 모인 퍼텐셜]]의 (6)으로 구하라.
2. 벽이 너무 가까우면 점이 입자를 묶지 못함을 보이고, 그 경계의 거리를 구하라.
3. $g = 1$, $b = 1$일 때의 에너지를 벽이 없을 때와 견주어라.
:::

:::solution
**1.** $\psi$를 홀함수로 늘인 것을 $\psi_*$라 하자. 곧 $x < 0$에서 $\psi_*(x) = -\psi(-x)$이다. $\psi(0) = 0$이므로 $\psi_*$는 연속이고, $\psi_*'$은 짝함수이므로 $0$에서 이어진다. $\psi_*'' = -2E\psi_*$도 $0$에서 연속이므로 $0$은 특별한 점이 아니다. $-b$에서는
$$
\begin{aligned}
&\psi_*'(-b+) - \psi_*'(-b-) \\
&\ = \psi'(b-) - \psi'(b+) \\
&\ = 2g\psi(b) = -2g\psi_*(-b)
\end{aligned}
$$
이므로 (6)의 조건이 성립한다. 거꾸로 (6)의 홀함수인 상태를 $x \ge 0$으로 제한하면 위의 조건을 만족한다. 따라서 $E$는 (6)의 (ii)의 것이다. 곧
$$
E = -\frac{k'^2}{2}, \quad k' = g(1 - e^{-2k'b})
$$
이고 $k' > 0$이다.

**2.** (6)의 (ii)에 의해 그런 $k'$은 정확히 $2gb > 1$일 때 있다. 벽까지의 거리가 $\frac{1}{2g}$ 이하이면 묶인 상태가 없다. 벽이 없으면 아무리 약한 점도 입자를 묶지만, 벽에서 $0$이어야 하는 상태는 좁은 곳에서 급히 솟아야 하므로 운동에너지가 든다.

**3.** $k' = 1 - e^{-2k'}$의 양의 근은 $k' \approx 0.7968$이고 $E \approx -0.3175$이다. 벽이 없으면 (3)에 의해 $-\frac12$이다. 벽이 에너지를 올려 묶임을 약하게 한다.
:::

:::exercise[묶인 상태를 세는 방법 고르기]
다음 $V : \mathbb{R} \to \mathbb{R}$마다 알맞은 방법을 골라 음의 고윳값의 수 $N(V)$를 구하라.

1. $V(x) = -\dfrac{2}{5(1 + x^2)^2}$
2. $|x| < 2$에서 $-3$, 그 밖에서 $0$
3. $V(x) = -(1 + |x|)^{-3/2}$
:::

:::solution
**1.** 해의 식을 모르므로 위와 아래에서 누른다. $V$는 연속이고 멀리서 $0$으로 간다.
$$
\begin{aligned}
&\int_{\mathbb{R}}|x|V_-(x)\,dx \\
&\ = \frac45\int_0^\infty\frac{x}{(1 + x^2)^2}\,dx = \frac25
\end{aligned}
$$
이므로 [[bounds-on-the-number-of-bound-states|묶인 상태의 수의 어림]]의 (3)에서 $N(V) \le 1 + \frac45 < 2$이다. 한편 $\int V$는 유한하고 음수이므로 (5)에 의해 $N(V) \ge 1$이다. 따라서 정확히 $1$이다.

**2.** 네모난 우물이므로 정확한 공식이 있다. [[finite-square-well|깊이가 유한한 우물]]의 (2)에서 $a = 2$, $V_0 = 3$이면
$$
\frac{2a\sqrt{2V_0}}{\pi} = \frac{4\sqrt6}{\pi} \approx 3.12
$$
이고, 이 수 이상인 가장 작은 정수는 $4$이다. 묶인 상태의 수의 어림의 (6)에 의해 $N(V) = 4$이다. 이때 어림 (3)은 $25$ 이하라고만 말한다.

**3.** $\int|x|V_-$가 발산하므로 어림 (3)은 쓸 수 없다. 시험함수를 넣는다. $(1, 2)$ 안의 콤팩트 집합 밖에서 $0$인 $\varphi \in C_c^\infty(\mathbb{R})$, $\varphi \ne 0$을 잡고 $\varphi_m(x) = \varphi(2^{-m}x)$라 하자. $y = 2^{-m}x$로 바꾸면 운동에너지는
$$
\tfrac12\int|\varphi_m'|^2 = 2^{-m}\cdot\tfrac12\int|\varphi'|^2
$$
이다. $1 < y < 2$이면 $1 + 2^my \le 3 \cdot 2^m$이므로
$$
\begin{aligned}
\int|V||\varphi_m|^2 &= 2^m\int\frac{|\varphi(y)|^2}{(1 + 2^my)^{3/2}}\,dy \\
&\ge 3^{-3/2}\,2^{-m/2}\int|\varphi|^2
\end{aligned}
$$
이다. $2^{-m}$은 $2^{-m/2}$보다 빨리 작아지므로 어떤 $m_0$부터는 $q_V(J\varphi_m) < 0$이다. $\varphi_m$들은 서로 겹치지 않는 구간에 있어 $\mathbf{H}^1$의 내적과 $\int V$의 항에서 서로 섞이지 않는다. 그래서 몇 개를 골라도 그 일차결합은 $0$이 아니면 $q_V$가 음수이다. [[bound-states-by-the-birman-schwinger-method|비르만–슈윙거 방법으로 음의 고윳값 세기]]의 (3)에 의해 $N(V) = \infty$이다.
:::

:::exercise[적분이 0 인 퍼텐셜의 묶인 상태]
$V : \mathbb{R} \to \mathbb{R}$가 연속이고 어떤 $b > 0$에 대하여 $[-b, b]$ 밖에서 $0$이며, $\int_{\mathbb{R}}V = 0$이고 $V$는 영함수가 아니라 하자.

1. 콤팩트 집합 밖에서 $0$이고 연속미분가능하며 $\int Vh < 0$인 $h : \mathbb{R} \to \mathbb{R}$가 있음을 보여라.
2. $|x| \le \rho$에서 $1$, $|x| \ge 2\rho$에서 $0$이고 그 사이에서 일차식인 연속함수를 $\chi_\rho$라 하자. $\chi_\rho + \varepsilon h$를 시험함수로 써서 $V$에 음의 고윳값이 있음을 보여라.
3. $c \ne 0$이 아무리 작아도, $|x| \le \pi$에서 $c\sin x$, 그 밖에서 $0$인 퍼텐셜이 입자를 묶는 까닭을 말하라.
4. $\int V = 0$을 $\int V > 0$으로 바꾸면 결론이 성립하는가?
:::

:::solution
**1.** $V(x_0) \ne 0$인 $x_0$을 잡는다. $V$가 연속이므로 $|x - x_0| < \delta$이면 $V(x)V(x_0) > 0$인 $\delta > 0$이 있다. 이 구간에서
$$
h(x) = -V(x_0)\bigl(\delta^2 - (x - x_0)^2\bigr)^2
$$
이고 그 밖에서 $0$이라 하자. 구간의 끝에서 값과 미분계수가 모두 $0$이므로 $h$는 연속미분가능하다. 구간 안에서 $Vh < 0$이므로 $\int Vh < 0$이다.

**2.** $[-b, b]$와 $h$가 $0$이 아닌 곳을 포함하는 $[-\rho_0, \rho_0]$을 잡고 $\rho > \rho_0$이라 하자. $f = \chi_\rho + \varepsilon h$는 조각마다 연속미분가능하고 콤팩트 집합 밖에서 $0$인 연속함수이다. 조각마다 부분적분하면 $Jf \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$이고 도함수는 $f'$이 준다. $\chi_\rho'$과 $h'$은 함께 $0$이 아닌 곳이 없고 $\int|\chi_\rho'|^2 = \frac2\rho$이다. $V \ne 0$인 곳에서는 $\chi_\rho = 1$이므로
$$
\begin{aligned}
q_V(Jf) &= \frac1\rho + \frac{\varepsilon^2}{2}\int|h'|^2 + \int V \\
&\quad + 2\varepsilon\int Vh + \varepsilon^2\int Vh^2
\end{aligned}
$$
이다. $\int V = 0$이고 $\int Vh < 0$이므로, $\varepsilon > 0$을 작게 잡으면 첫 항을 뺀 나머지의 합은 음수 $-\kappa$이다. 이 $\varepsilon$을 고정하고 $\rho > \frac1\kappa$로 잡으면 $q_V(Jf) < 0$이다. [[bound-states-by-the-birman-schwinger-method|비르만–슈윙거 방법으로 음의 고윳값 세기]]의 (3)에 의해 $N(V) \ge 1$이다.

**3.** $\sin$은 $\pm\pi$에서 $0$이므로 이 퍼텐셜은 연속이고, 홀함수이므로 적분이 $0$이다. 2를 쓸 수 있다. 입자는 퍼텐셜이 낮은 쪽으로 조금 치우쳐 있을 수 있고, 그래서 얻는 에너지는 $\varepsilon$의 일차이다. 치우치는 데 드는 에너지는 $\varepsilon$의 이차여서 더 작다.

**4.** 일반으로는 성립하지 않는다. $V \ge 0$이면 모든 $u \in \mathbf{H}^1$에서 $q_V(u) \ge 0$이므로 (3)에 의해 $N(V) = 0$이다.
:::

:::exercise[세 배로 깊은 우물의 투과]
$S(x) = (\operatorname{sech}x)^2$으로 쓴다. $\psi : \mathbb{R} \to \mathbb{C}$가 세 번 연속미분가능하고 실수 $E$에 대하여 $-\frac12\psi'' - S\psi = E\psi$를 만족할 때
$$
\Phi = -\psi' + 2\tanh x\,\psi
$$
라 하자.

1. $-\frac12\Phi'' - 3S\Phi = E\Phi$임을 보여라.
2. [[reflectionless-potential|되비치지 않는 퍼텐셜]]의 (3)의 해를 옮겨서, 모든 $k > 0$에서 퍼텐셜 $-3S$에 $x \to -\infty$이면 $e^{ikx}$, $x \to \infty$이면 $\mathsf{t}e^{ikx}$에 가까워지는 해가 있음을 보이고 $\mathsf{t}$를 구하라.
3. $\operatorname{sech}x$를 옮기면 무엇이 되는가? 또 $(\operatorname{sech}x)^2$이 퍼텐셜 $-3S$의 묶인 상태임을 확인하고 그 에너지를 구하라.
:::

:::solution
**1.** $\theta = \tanh x$로 쓰면 $\theta' = S$, $S' = -2\theta S$이고 $\psi'' = -2(E + S)\psi$이다. 먼저
$$
\begin{aligned}
\Phi' &= -\psi'' + 2S\psi + 2\theta\psi' \\
&= (2E + 4S)\psi + 2\theta\psi'
\end{aligned}
$$
이다. 한 번 더 미분하면
$$
\begin{aligned}
\Phi'' &= -8\theta S\psi + (2E + 4S)\psi' \\
&\quad + 2S\psi' - 4\theta(E + S)\psi \\
&= (2E + 6S)\psi' \\
&\quad - 2\theta(2E + 6S)\psi \\
&= -2(E + 3S)\Phi
\end{aligned}
$$
이다. 이것이 구하는 등식이다.

**2.** 그 항목의 (3)의 $\psi(x) = -\frac{(\tanh x - ik)e^{ikx}}{1 + ik}$은 $E = \frac{k^2}{2}$인 해이고 몇 번이든 미분할 수 있다. $S \to 0$이므로 $x \to -\infty$이면 $\psi$와 $\psi'$은 $e^{ikx}$와 $ike^{ikx}$에, $x \to \infty$이면 $\mathsf{t}_1e^{ikx}$와 $ik\mathsf{t}_1e^{ikx}$에 가까워진다. $\mathsf{t}_1 = \frac{ik - 1}{ik + 1}$이다. 따라서 $\Phi$는 왼쪽에서 $-(2 + ik)e^{ikx}$, 오른쪽에서 $(2 - ik)\mathsf{t}_1e^{ikx}$에 가까워진다. $-(2 + ik)$로 나눈 것이 구하는 해이고
$$
\mathsf{t} = \frac{(ik - 1)(ik - 2)}{(ik + 1)(ik + 2)}
$$
이다. 이 해의 왼쪽에는 되돌아오는 $e^{-ikx}$의 항이 없고, $|\mathsf{t}| = 1$이다.

**3.** $\psi = \operatorname{sech}x$는 그 항목의 (2)에 의해 $E = -\frac12$인 해이다. $\psi' = -\tanh x\operatorname{sech}x$이므로
$$
\Phi = 3\operatorname{sech}x\tanh x
$$
이고, 1에 의해 퍼텐셜 $-3S$에서 에너지가 $-\frac12$인 해이다. 영함수가 아니고 제곱적분가능하므로 묶인 상태이다.

$S' = -2\theta S$이므로 $S'' = -2S^2 + 4\theta^2S$이고 $\theta^2 = 1 - S$를 넣으면 $S'' = 4S - 6S^2$이다. 그래서
$$
-\tfrac12S'' - 3S \cdot S = -2S
$$
이고 $(\operatorname{sech}x)^2$은 에너지가 $-2$인 묶인 상태이다. 이것은 $0$이 되지 않는 짝함수이고, 앞의 것은 $x = 0$에서 한 번 $0$이 되는 홀함수이다.
:::
