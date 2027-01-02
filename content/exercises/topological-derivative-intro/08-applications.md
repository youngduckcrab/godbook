---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[목표에서 한쪽으로 기운 판]
$\Omega = B((0, 0), 1)$, $f = J_\Omega1$이고 $U(x) = \frac{1}{4}(1 - \lVert x \rVert^2)$이다. 목표는 $u_{\mathrm{d}}(x) = U(x) - x_1$이고, 비용은 해와 목표의 차의 $\mathbf{L}^2$ 노름의 제곱의 절반이다. $z \in \Omega$이고 $r = \lVert z \rVert$로 쓴다.

1. 수반 상태를 주는 함수 $Q$를 구하고, $s(\varepsilon) = \pi\varepsilon^2$에 대한 노이만 구멍의 위상미분 $D_{\mathrm{N}}(z)$, 같은 $s$에 대한 전도율 $k$인 원판의 위상미분 $D_k(z)$, $s(\varepsilon) = 1/\ln(1/\varepsilon)$에 대한 디리클레 구멍의 위상미분 $D_{\mathrm{D}}(z)$를 구하라.
2. $z = (t, 0)$, $-1 < t < 1$일 때 $D_{\mathrm{N}}(z) < 0$인 $t$를 모두 구하라.
3. $0 < k < 1$이라 하자. $z = (\frac{1}{2}, 0)$과 $z = (-\frac{1}{2}, 0)$에서 세 위상미분의 부호를 구하라. 부호가 갈리는 자리에서는 까닭을 말하라.
:::

:::solution
**1.** $-\operatorname{lap} U = 1$이고 단위원에서 $U = 0$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$이다. 따라서 $h_0 = U - u_{\mathrm{d}}$의 $x$에서의 값은 $x_1$이다. $\operatorname{lap}(x_1\lVert x \rVert^2) = 8x_1$이므로
$$
Q(x) = \frac{x_1}{8}(1 - \lVert x \rVert^2)
$$
은 $-\operatorname{lap} Q = x_1$이고 단위원에서 $0$이다. 고전적 해와 약한 해의 (1)에 의해 $J_\Omega Q$가 수반 상태이다.

$\operatorname{grad} U(z) = -\frac{1}{2}z$이고 $\operatorname{grad} Q(z) = \frac{1}{8}(1 - r^2)(1, 0) - \frac{1}{4}z_1z$이므로
$$
\begin{aligned}
&\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
&\quad = -\frac{z_1(1 - r^2)}{16} + \frac{z_1r^2}{8} \\
&\quad = \frac{z_1(3r^2 - 1)}{16}
\end{aligned}
$$
이다. [[topological-derivative-of-the-tracking-functional|목표 추적 범함수의 위상미분]]의 (1)에 넣으면
$$
\begin{aligned}
D_{\mathrm{N}}(z) &= \frac{z_1(3r^2 - 1)}{8} \\
&\quad - \frac{z_1(1 - r^2)}{8} - \frac{z_1^2}{2} \\
&= \frac{z_1}{4}(2r^2 - 1 - 2z_1)
\end{aligned}
$$
이고, 같은 정리의 (2)와 (3)에 넣으면
$$
\begin{aligned}
D_k(z) &= \frac{1 - k}{1 + k} \cdot \frac{z_1(3r^2 - 1)}{8}, \\
D_{\mathrm{D}}(z) &= -\frac{\pi}{16}z_1(1 - r^2)^2
\end{aligned}
$$
이다.

**2.** $z = (t, 0)$이면 $D_{\mathrm{N}}(z) = \frac{t}{4}(2t^2 - 2t - 1)$이다. $2t^2 - 2t - 1$의 근은 $\frac{1 \pm \sqrt3}{2}$이고, $-1$과 $1$ 사이의 근은 $t_0 = \frac{1 - \sqrt3}{2} \approx -0.366$뿐이다. 이 이차식은 $-1 < t < t_0$에서 양수이고 $t_0 < t < 1$에서 음수이다. 따라서 $D_{\mathrm{N}}(z) < 0$인 것은 정확히 $-1 < t < t_0$이거나 $0 < t < 1$일 때이다.

**3.** 1의 식에 넣으면 다음과 같다.

| $z$ | $D_{\mathrm{N}}$ | $D_k$ | $D_{\mathrm{D}}$ |
|---|---|---|---|
| $(\frac{1}{2}, 0)$ | $-\frac{3}{16}$ | $-\frac{1}{64} \cdot \frac{1 - k}{1 + k}$ | $-\frac{9\pi}{512}$ |
| $(-\frac{1}{2}, 0)$ | $-\frac{1}{16}$ | $\frac{1}{64} \cdot \frac{1 - k}{1 + k}$ | $\frac{9\pi}{512}$ |

$(\frac{1}{2}, 0)$에서는 셋 다 음수이다. $(-\frac{1}{2}, 0)$에서는 노이만 구멍만 음수이다. 이 자리에서 $D_{\mathrm{N}}$의 세 항은 차례로 $\frac{1}{64}$, $\frac{3}{64}$, $-\frac{1}{8}$이다. 앞의 두 항의 합은 양수인데, 셋째 항 $-\frac{1}{2}h_0(z)^2$이 그보다 크게 줄인다. 셋째 항은 구멍 자리에서 비용을 재지 않아서 생긴다. 곧 이 자리의 노이만 구멍은 목표와의 차가 있던 자리를 재는 데서 빼어 비용을 줄인다.
:::

:::exercise[직사각형 판의 첫 고윳값]
$a$, $b$는 양수이고 $\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < a,\ 0 < x_2 < b\}$이다. 반지름이 $\varepsilon$인 디리클레 구멍을 $z \in \Omega$에 내고 $s(\varepsilon) = 1/\ln(1/\varepsilon)$을 쓴다.

1. 첫째 디리클레 고윳값의 $z$에서의 위상미분 $D(z)$를 구하고, 가장 큰 자리와 그 값을 구하라.
2. 넓이가 $A$인 직사각형들의 가운데에 구멍을 낼 때 위상미분을 서로 견주어라. 넓이가 $A$인 원판의 가운데에 낸 구멍과도 견주어라. [[eigenvalue-of-a-punctured-disc|구멍 난 원판의 첫 고윳값]]의 수 $2/\operatorname{J}_1(j)^2 \approx 7.42$를 써도 된다.
3. 가운데에 구멍을 낼 때 고윳값이 늘어나는 비율을 $D(z)/\lambda_1(\Omega)$로 잰다. $a$, $b$가 바뀔 때 이 비율이 가장 큰 직사각형을 구하라.
:::

:::solution
**1.** $\Omega$에서
$$
\begin{aligned}
U_1(x) = {}&\frac{2}{\sqrt{ab}}\sin\frac{\pi x_1}{a} \\
&\cdot \sin\frac{\pi x_2}{b}
\end{aligned}
$$
로 둔다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (i)에 의해 $\lVert J_\Omega U_1 \rVert^2 = \frac{4}{ab} \cdot \frac{ab}{4} = 1$이고, 그 항목의 (5)의 (iii)에 의해 $\lambda_1(\Omega) = \pi^2(a^{-2} + b^{-2})$이다. $-\operatorname{lap} U_1 = \lambda_1(\Omega)U_1$이고 $U_1$은 경계에서 $0$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega U_1 \in E_{\lambda_1(\Omega)}(\Omega)$이다. $\Omega$는 볼록하므로 [[convex-set|볼록집합]]의 (5)에 의해 연결이다. 그래서 [[expansion-of-the-first-eigenvalue|첫 고윳값의 점근 전개]]의 (3)을 쓸 수 있고
$$
\begin{aligned}
D(z) &= 2\pi U_1(z)^2 \\
&= \frac{8\pi}{ab}\sin^2\frac{\pi z_1}{a}\,\sin^2\frac{\pi z_2}{b}
\end{aligned}
$$
이다. 두 사인은 $0$보다 크고 $1$ 이하이며 둘 다 $1$인 것은 가운데에서뿐이다. 따라서 가장 큰 자리는 $(\frac{a}{2}, \frac{b}{2})$이고 그 값은 $\frac{8\pi}{ab}$이다.

**2.** $ab = A$이면 가운데의 값은 $\frac{8\pi}{A}$이다. 변의 비에 따르지 않으므로 넓이가 같은 직사각형에서는 모두 같다. 넓이가 $A$인 원판의 반지름을 $\varrho$라 하면 $\varrho^2 = \frac{A}{\pi}$이고, 구멍 난 원판의 첫 고윳값의 (4)에 의해 가운데의 위상미분은
$$
\begin{aligned}
\frac{2}{\varrho^2\operatorname{J}_1(j)^2} &= \frac{\pi}{A} \cdot \frac{2}{\operatorname{J}_1(j)^2} \\
&\approx \frac{7.42\,\pi}{A}
\end{aligned}
$$
이다. $7.42 < 8$이므로 직사각형의 값이 원판의 값보다 크다.

**3.** 비율은
$$
\begin{aligned}
\frac{8\pi}{ab} \cdot \frac{a^2b^2}{\pi^2(a^2 + b^2)} &= \frac{4}{\pi} \cdot \frac{2ab}{a^2 + b^2} \\
&\le \frac{4}{\pi}
\end{aligned}
$$
이다. 부등식은 $(a - b)^2 \ge 0$에서 나오고 등호는 $a = b$일 때만 성립한다. 따라서 비율이 가장 큰 것은 정사각형이고, 크기에는 따르지 않는다. 길쭉한 직사각형은 구멍이 없을 때의 고윳값이 이미 커서 같은 만큼 늘어도 비율이 작다.
:::

:::exercise[고윳값과 넓이를 함께 재기]
$\Omega$는 $\mathbb{R}^2$의 공집합이 아니고 연결이며 조르당 가측인 유계 열린집합이고 $z \in \Omega$이다. $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$, $s(\varepsilon) = 1/\ln(1/\varepsilon)$이고 $U_1$은 $\lambda_1(\Omega)$의 고유함수로 $\int_\Omega U_1^2 = 1$인 것이다.

1. $F(\varepsilon) = \lambda_1(\Omega_\varepsilon)\operatorname{vol}(\Omega_\varepsilon)$의 $\lambda_1(\Omega)\operatorname{vol}(\Omega)$에서의 $s$에 대한 첫 계수를 구하라. 작은 구멍을 내어 넓이를 줄이면 이 곱이 작아질 수 있는가?
2. $\lambda > 0$이고 $G_\lambda(\varepsilon) = \lambda_1(\Omega_\varepsilon) + \lambda\operatorname{vol}(\Omega_\varepsilon)$이라 하자. $\lambda$가 아무리 커도 $0$의 오른쪽 가까이에서 $G_\lambda(\varepsilon) > \lambda_1(\Omega) + \lambda\operatorname{vol}(\Omega)$임을 보여라.
3. $C(z, \varepsilon) \subseteq \Omega$인 $\varepsilon$을 하나 고정하면, $\lambda$가 충분히 클 때 $G_\lambda(\varepsilon) < \lambda_1(\Omega) + \lambda\operatorname{vol}(\Omega)$임을 보여라. 이것은 왜 2와 어긋나지 않는가?
:::

:::solution
$\lambda_1 = \lambda_1(\Omega)$, $A = \operatorname{vol}(\Omega)$로 쓴다. $\operatorname{vol}(\Omega_\varepsilon) = A - \pi\varepsilon^2$이다. $\Omega$가 연결이므로 [[expansion-of-the-first-eigenvalue|첫 고윳값의 점근 전개]]의 (3)에 의해 $\lambda_1(\Omega_\varepsilon)$의 $\lambda_1$에서의 $s$에 대한 첫 계수는 $D = 2\pi U_1(z)^2$이고 $D > 0$이다. 또 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\varepsilon \to 0^+$일 때
$$
\frac{\pi\varepsilon^2}{s(\varepsilon)} = \pi\varepsilon^2\ln\frac{1}{\varepsilon} \to 0
$$
이다.

**1.** 다음과 같이 나눈다.
$$
\begin{aligned}
\frac{F(\varepsilon) - \lambda_1A}{s(\varepsilon)} = {}&A\,\frac{\lambda_1(\Omega_\varepsilon) - \lambda_1}{s(\varepsilon)} \\
&- \lambda_1(\Omega_\varepsilon)\frac{\pi\varepsilon^2}{s(\varepsilon)}
\end{aligned}
$$
[[topological-derivative|위상미분]]의 (1)에 의해 $\lambda_1(\Omega_\varepsilon) \to \lambda_1$이므로 둘째 항은 $0$으로 간다. 따라서 첫 계수는 $2\pi AU_1(z)^2$이고 양수이다. [[topological-optimality-condition|위상미분으로 적은 최적성 조건]]의 (2)에 의해 $0$의 오른쪽 가까이에서 $F(\varepsilon) > \lambda_1A$이다. 어느 자리에서든 충분히 작은 구멍은 이 곱을 키우므로, 그런 구멍으로는 곱이 작아지지 않는다.

**2.** 마찬가지로
$$
\begin{aligned}
&\frac{G_\lambda(\varepsilon) - (\lambda_1 + \lambda A)}{s(\varepsilon)} \\
&\quad = \frac{\lambda_1(\Omega_\varepsilon) - \lambda_1}{s(\varepsilon)} - \lambda\frac{\pi\varepsilon^2}{s(\varepsilon)} \\
&\quad \to D
\end{aligned}
$$
이다. 첫 계수가 $\lambda$에 따르지 않고 양수이므로 위상미분으로 적은 최적성 조건의 (2)에서 결론이 나온다.

**3.** $G_\lambda(\varepsilon) - (\lambda_1 + \lambda A) = \lambda_1(\Omega_\varepsilon) - \lambda_1 - \lambda\pi\varepsilon^2$이므로
$$
\lambda > \frac{\lambda_1(\Omega_\varepsilon) - \lambda_1}{\pi\varepsilon^2}
$$
이면 이 수는 음수이다. 2는 $\lambda$를 먼저 고정하고 그에 맞추어 $\varepsilon$을 작게 잡은 말이고, 3은 $\varepsilon$을 먼저 고정하고 $\lambda$를 크게 잡은 말이다. 위의 경계는 $\frac{s(\varepsilon)}{\pi\varepsilon^2}$에 $D$로 수렴하는 수를 곱한 것이어서 $\varepsilon \to 0^+$일 때 $\infty$로 발산한다. 그래서 $\lambda$가 크면 2가 말하는 $\varepsilon$의 범위가 그만큼 좁아질 뿐이고, 둘은 어긋나지 않는다.
:::

:::exercise[이미 있는 구멍을 조금 넓히기]
$\Omega$, $z$, $\rho_0$, $R$, $\Omega_\varepsilon$과 $f$, $f_0$, $u_\varepsilon$, $U$, $j$는 [[derivative-with-respect-to-the-hole-radius|구멍의 반지름에 대한 미분]]의 (2)와 같고
$$
D = -\lVert \operatorname{grad} U(z) \rVert^2 + f_0(z)U(z)
$$
이다. 반지름 $\varepsilon$인 노이만 구멍이 이미 있을 때 반지름을 $\varepsilon + \varepsilon^3$으로 넓힌다. 없어지는 넓이는 $a(\varepsilon) = \pi\bigl((\varepsilon + \varepsilon^3)^2 - \varepsilon^2\bigr)$이다.

1. $\varepsilon \to 0^+$일 때 $\dfrac{j(\varepsilon + \varepsilon^3) - j(\varepsilon)}{a(\varepsilon)} \to D$임을 보여라.
2. 1은 그 정리의 (3)의 부등식만으로는 나오지 않는다. $\varepsilon > 0$에서
   $$
   g(\varepsilon) = \varepsilon^3\sin\frac{\pi}{2\varepsilon^2}
   $$
   이고 $g(0) = 0$인 함수로 이것을 확인하라. 곧 $0 < \varepsilon \le R/e$에서 $|g(\varepsilon)| \le \varepsilon^3\sqrt{\ln(R/\varepsilon)}$이지만 $\bigl(g(\varepsilon + \varepsilon^3) - g(\varepsilon)\bigr)/a(\varepsilon)$은 수렴하지 않음을 보여라. 여기서 $e$는 자연로그의 밑이다.
3. $\Omega = B((0, 0), R)$, $f = J_\Omega1$이라 하자. 컴플라이언스 $C(\Omega_\varepsilon) = \langle \operatorname{res}_{\Omega_\varepsilon}f, u_\varepsilon \rangle$은 $\varepsilon$이 충분히 작을 때 구멍을 이렇게 넓히면 커지는가, 작아지는가? $\lVert z \rVert \ne \frac{R}{\sqrt2}$인 자리에서 답하라.
:::

:::solution
**1.** $\varepsilon + \varepsilon^3 < \frac{\rho_0}{4}$이게 $\varepsilon$을 작게 잡는다. 구멍의 반지름에 대한 미분의 (1)에 의해 $j$는 $[\varepsilon, \varepsilon + \varepsilon^3]$에서 미분가능하므로 [[mean-value-theorem|평균값 정리]]에 의해
$$
j(\varepsilon + \varepsilon^3) - j(\varepsilon) = \varepsilon^3j'(\xi)
$$
이고 $\varepsilon < \xi < \varepsilon + \varepsilon^3$인 $\xi$가 있다. 그 정리의 (2)에 의해 $j'(\xi) = 2\pi\xi D + \eta$로 쓰면
$$
\begin{aligned}
|\eta| &\le C\xi^2\sqrt{\ln\frac{R}{\xi}} \\
&\le C\varepsilon^2(1 + \varepsilon^2)^2\sqrt{\ln\frac{R}{\varepsilon}}
\end{aligned}
$$
이다. 한편 $a(\varepsilon) = 2\pi\varepsilon^4\bigl(1 + \frac{\varepsilon^2}{2}\bigr)$이므로 몫은
$$
\frac{1}{1 + \varepsilon^2/2}\Bigl( \frac{\xi}{\varepsilon}D + \frac{\eta}{2\pi\varepsilon} \Bigr)
$$
이다. $1 < \frac{\xi}{\varepsilon} < 1 + \varepsilon^2$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\varepsilon\sqrt{\ln(R/\varepsilon)} \to 0$이므로 $\frac{\eta}{\varepsilon} \to 0$이다. 따라서 몫은 $D$로 수렴한다.

**2.** $0 < \varepsilon \le R/e$이면 $\ln(R/\varepsilon) \ge 1$이므로 $|g(\varepsilon)| \le \varepsilon^3 \le \varepsilon^3\sqrt{\ln(R/\varepsilon)}$이다. 이것은 그 정리의 (3)의 부등식에서 $j(0) = 0$, $D = 0$으로 둔 꼴이다.

자연수 $n$마다 $\varepsilon_n = (4n + 1)^{-1/2}$로 두면 $\frac{\pi}{2\varepsilon_n^2} = 2\pi n + \frac{\pi}{2}$이므로 $g(\varepsilon_n) = \varepsilon_n^3$이다. $\varepsilon = \varepsilon_n$이라 하자. $t \ge 0$이면 $1 - 2t \le (1 + t)^{-2} \le 1 - 2t + 3t^2$이므로, $t = \varepsilon^2$을 넣으면
$$
\begin{aligned}
\frac{\pi}{2(\varepsilon + \varepsilon^3)^2} &= \frac{\pi}{2\varepsilon^2}(1 + \varepsilon^2)^{-2} \\
&= \frac{\pi}{2\varepsilon^2} - \pi + \theta, \\
0 \le \theta &\le \frac{3\pi\varepsilon^2}{2}
\end{aligned}
$$
이다. 이 수의 사인은 $\sin\bigl(\theta - \frac{\pi}{2}\bigr) = -\cos\theta$이고, $n$이 크면 $\theta \le \frac{\pi}{2}$이므로 $0$ 이하이다. 따라서 $g(\varepsilon + \varepsilon^3) \le 0$이고
$$
\begin{aligned}
&\frac{g(\varepsilon + \varepsilon^3) - g(\varepsilon)}{a(\varepsilon)} \\
&\quad \le -\frac{\varepsilon^3}{\pi(2\varepsilon^4 + \varepsilon^6)} \\
&\quad = -\frac{1}{\pi\varepsilon(2 + \varepsilon^2)}
\end{aligned}
$$
이다. $n \to \infty$일 때 오른쪽은 $-\infty$로 발산하므로 몫은 수렴하지 않는다. (3)의 오차 $\varepsilon^3\sqrt{\ln(R/\varepsilon)}$은 $a(\varepsilon)$보다 훨씬 크다. 1은 도함수에 대한 어림 (2)에서 나온다.

**3.** $C(\Omega_\varepsilon) = -2j(\varepsilon)$이다. [[where-to-make-a-hole-in-a-disc|둥근 판의 어디에 구멍을 낼까]]의 (1)에 의해 $U(x) = \frac{1}{4}(R^2 - \lVert x \rVert^2)$이므로, $r = \lVert z \rVert$로 쓰면
$$
\begin{aligned}
-2D &= 2 \cdot \frac{r^2}{4} - 2 \cdot \frac{R^2 - r^2}{4} \\
&= r^2 - \frac{R^2}{2}
\end{aligned}
$$
이다. 1에 의해 컴플라이언스의 변화를 $a(\varepsilon)$으로 나눈 몫은 이 수로 수렴한다. 따라서 $\varepsilon$이 충분히 작으면 $r < \frac{R}{\sqrt2}$인 자리에서는 구멍을 넓힐 때 컴플라이언스가 작아지고, $r > \frac{R}{\sqrt2}$인 자리에서는 커진다. 구멍을 처음 낼 때와 부호가 같다.
:::

:::exercise[구멍을 낼 자리가 있는지 적분으로 알아보기]
$\Omega = B((0, 0), R)$이고 $O$는 $C((0, 0), R)$를 포함하는 열린집합이다. $U$, $Q$, $u_{\mathrm{d}}$는 $O$에서 매끄러운 실함수이고, 반지름이 $R$인 원 위에서 $U = Q = 0$이며 $\Omega$에서 $-\operatorname{lap} Q = U - u_{\mathrm{d}}$이다. $f_0 = -\operatorname{lap} U$, $f = J_\Omega f_0$으로 두고, $-\operatorname{lap} u = f$의 디리클레 문제의 약한 해 $u$로 비용 $\frac{1}{2}\lVert u - J_\Omega u_{\mathrm{d}} \rVert^2$을 정한다. $D_{\mathrm{N}}(z)$는 이 비용의 $z$에서의 $s(\varepsilon) = \pi\varepsilon^2$에 대한 노이만 구멍의 위상미분이다.

1. $\Omega$의 모든 점에서
   $$
   D_{\mathrm{N}} = \operatorname{lap}(UQ) + \tfrac{1}{2}(U^2 - u_{\mathrm{d}}^2)
   $$
   임을 보여라.
2. $\int_\Omega D_{\mathrm{N}} = \frac{1}{2}\int_\Omega U^2 - \frac{1}{2}\int_\Omega u_{\mathrm{d}}^2$임을 보여라.
3. $\int_\Omega u_{\mathrm{d}}^2 > \int_\Omega U^2$이면 충분히 작은 노이만 구멍을 내어 비용을 줄일 수 있는 자리가 있음을 보여라.
4. 3의 역은 거짓이다. $R = 1$, $U(x) = \frac{1}{4}(1 - \lVert x \rVert^2)$, $u_{\mathrm{d}} = \frac{1}{2}U$로 확인하라.
:::

:::solution
**1.** [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$이고, $J_\Omega Q$는 하중이 $u - J_\Omega u_{\mathrm{d}}$인 수반 상태이다. [[topological-derivative-of-the-tracking-functional|목표 추적 범함수의 위상미분]]의 (1)을 $V = \Omega$로 쓰면
$$
\begin{aligned}
D_{\mathrm{N}} = {}&2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle - f_0Q \\
&- \tfrac{1}{2}(U - u_{\mathrm{d}})^2
\end{aligned}
$$
이다. 곱의 미분법으로
$$
\begin{aligned}
\operatorname{lap}(UQ) = {}&Q\operatorname{lap} U + U\operatorname{lap} Q \\
&+ 2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle \\
= {}&-f_0Q - U(U - u_{\mathrm{d}}) \\
&+ 2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle
\end{aligned}
$$
이므로
$$
\begin{aligned}
&D_{\mathrm{N}} - \operatorname{lap}(UQ) \\
&\quad = U(U - u_{\mathrm{d}}) - \tfrac{1}{2}(U - u_{\mathrm{d}})^2 \\
&\quad = \tfrac{1}{2}(U - u_{\mathrm{d}})(U + u_{\mathrm{d}})
\end{aligned}
$$
이고, 이것은 $\frac{1}{2}(U^2 - u_{\mathrm{d}}^2)$이다.

**2.** $F = \operatorname{grad}(UQ) = U\operatorname{grad} Q + Q\operatorname{grad} U$는 $O$에서 연속미분가능하고 반지름이 $R$인 원 위에서 영벡터이다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (i)과 (ii)에 의해
$$
\int_{C((0, 0), R)} \operatorname{lap}(UQ) = 0
$$
이다. 원의 넓이는 $0$이므로 $\Omega$에서 적분해도 같다. 1의 등식을 $\Omega$에서 적분하면 결론이 나온다.

**3.** 2에 의해 $\int_\Omega D_{\mathrm{N}} < 0$이다. 모든 점에서 $D_{\mathrm{N}} \ge 0$이면 적분이 $0$ 이상이므로, $D_{\mathrm{N}}(z) < 0$인 $z \in \Omega$가 있다. [[topological-optimality-condition|위상미분으로 적은 최적성 조건]]의 (2)에 의해 이 $z$에 낸 충분히 작은 노이만 구멍은 비용을 줄인다.

**4.** $\int_\Omega u_{\mathrm{d}}^2 = \frac{1}{4}\int_\Omega U^2 < \int_\Omega U^2$이므로 3의 가정은 성립하지 않는다. $U - u_{\mathrm{d}} = \frac{1}{2}U$이므로 $-\operatorname{lap} Q = \frac{1}{8}(1 - \lVert x \rVert^2)$이어야 하고,
$$
Q(x) = \frac{3}{128} - \frac{\lVert x \rVert^2}{32} + \frac{\lVert x \rVert^4}{128}
$$
이 이 식을 만족하며 단위원에서 $0$이다. 가운데에서 기울기는 영벡터이고 $f_0 = 1$, $Q = \frac{3}{128}$, $U - u_{\mathrm{d}} = \frac{1}{8}$이므로
$$
D_{\mathrm{N}} = -\frac{3}{128} - \frac{1}{128} = -\frac{1}{32}
$$
이다. 그래서 가운데의 충분히 작은 구멍은 비용을 줄인다. 적분이 양수라는 것은 $D_{\mathrm{N}}$이 모든 점에서 양수라는 뜻이 아니다.
:::

:::exercise[첫 고윳값이 같은 두 조각에 구멍 하나씩]
$\Omega_1$, $\Omega_2$는 $\mathbb{R}^2$의 서로소이고 공집합이 아니며 연결인 유계 열린집합이고, $\lambda_1(\Omega_1) = \lambda_1(\Omega_2) = \lambda$이다. $i = 1, 2$마다 $V_i$는 $\Omega_i$의 $\lambda$의 고유함수로 $\int_{\Omega_i} V_i^2 = 1$인 것이고 $z_i \in \Omega_i$이다. 작은 $\varepsilon$에서
$$
\begin{aligned}
\Omega_\varepsilon = {}&\bigl(\Omega_1 - C(z_1, \varepsilon)\bigr) \\
&\cup \bigl(\Omega_2 - C(z_2, \varepsilon)\bigr)
\end{aligned}
$$
로 둔다. 구멍 둘에 모두 디리클레 조건을 준다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \bigl(\lambda_1(\Omega_\varepsilon) - \lambda\bigr)\ln\frac{1}{\varepsilon} \\
   &\quad = 2\pi\min\{V_1(z_1)^2, V_2(z_2)^2\}
   \end{aligned}
   $$
2. $\Omega_1$이 반지름 $1$인 원판이고 $\Omega_2$가 변의 길이가 $\ell$인 열린 정사각형이라 하자. $j = j_{0,1}$은 [[zeros-of-bessel-functions|베셀 함수의 영점]]의 것이다. 두 첫 고윳값이 같아지는 $\ell$을 구하고, 구멍이 둘 다 가운데에 있을 때 1의 극한을 구하라. $j \approx 2.405$와 $2/\operatorname{J}_1(j)^2 \approx 7.42$를 써도 된다.
3. 2의 두 조각에서 $z_1$, $z_2$를 바꿀 때 1의 극한의 최댓값을 구하라. 최댓값이 나오는 $(z_1, z_2)$는 하나뿐인가?
:::

:::solution
**1.** $s(\varepsilon) = 1/\ln(1/\varepsilon)$, $\mu_i(\varepsilon) = \lambda_1(\Omega_i - C(z_i, \varepsilon))$으로 쓴다. $\Omega_\varepsilon$의 두 조각은 서로소인 유계 열린집합이므로 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (8)에 의해 $\lambda_1(\Omega_\varepsilon) = \min\{\mu_1(\varepsilon), \mu_2(\varepsilon)\}$이다. $s(\varepsilon) > 0$이므로
$$
\begin{aligned}
&\frac{\lambda_1(\Omega_\varepsilon) - \lambda}{s(\varepsilon)} \\
&\quad = \min\Bigl\{\frac{\mu_1(\varepsilon) - \lambda}{s(\varepsilon)}, \\
&\qquad\qquad \frac{\mu_2(\varepsilon) - \lambda}{s(\varepsilon)}\Bigr\}
\end{aligned}
$$
이다. $\Omega_i$가 연결이므로 [[expansion-of-the-first-eigenvalue|첫 고윳값의 점근 전개]]의 (3)을 $\Omega_i$마다 쓸 수 있고, 두 몫은 $2\pi V_1(z_1)^2$과 $2\pi V_2(z_2)^2$으로 수렴한다. $\min\{a, b\} = \frac{1}{2}(a + b - |a - b|)$이므로 작은 쪽의 극한은 극한의 작은 쪽이다.

**2.** 유계 열린집합의 디리클레 고윳값의 (5)의 (iii)과 (6)에 의해 첫 고윳값은 정사각형에서 $\frac{2\pi^2}{\ell^2}$, 원판에서 $j^2$이다. 따라서 $\ell = \frac{\sqrt2\,\pi}{j}$이다.

원판의 가운데에서 $2\pi V_1(z_1)^2$은 [[eigenvalue-of-a-punctured-disc|구멍 난 원판의 첫 고윳값]]의 (4)에 의해 $\frac{2}{\operatorname{J}_1(j)^2} \approx 7.42$이다. 정사각형의 왼쪽 아래 꼭짓점을 $p$라 하자. 함수
$$
\begin{aligned}
V_2(x) = {}&\frac{2}{\ell}\sin\frac{\pi(x_1 - p_1)}{\ell} \\
&\cdot \sin\frac{\pi(x_2 - p_2)}{\ell}
\end{aligned}
$$
는 $-\operatorname{lap} V_2 = \frac{2\pi^2}{\ell^2}V_2$이고 정사각형의 경계에서 $0$이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 첫 고윳값의 고유함수이다. 제곱의 적분은 $\frac{4}{\ell^2} \cdot \frac{\ell^2}{4} = 1$이다. 가운데에서
$$
\begin{aligned}
2\pi V_2(z_2)^2 &= \frac{8\pi}{\ell^2} \\
&= \frac{4j^2}{\pi} \approx 7.36
\end{aligned}
$$
이다. $7.36 < 7.42$이므로 1의 극한은 정사각형의 값 $\frac{4j^2}{\pi}$이다.

**3.** 정사각형의 모든 점에서 $2\pi V_2(z_2)^2 \le \frac{4j^2}{\pi}$이므로 1의 극한은 $\frac{4j^2}{\pi}$을 넘지 못한다. 2에서 이 값이 나오므로 최댓값은 $\frac{4j^2}{\pi}$이다.

최댓값이 나오는 자리는 하나가 아니다. $z_2$는 정사각형의 가운데여야 한다. 그 밖의 자리에서는 두 사인 가운데 하나가 $1$보다 작기 때문이다. 그러나 $2\pi V_1(z_1)^2$은 $z_1$에 대하여 연속이고 가운데에서 $\frac{4j^2}{\pi}$보다 크므로, 원판의 가운데에 충분히 가까운 모든 $z_1$에서도 $\frac{4j^2}{\pi}$ 이상이다. 그런 $z_1$에서는 모두 최댓값이 나온다.
:::

:::exercise[변화율이 값의 제곱을 따를 때]
$0 < \varepsilon_0 < 1$이고 $j : (0, \varepsilon_0) \to \mathbb{R}$는 미분가능하며 모든 값이 양수이다. $s(\varepsilon) = 1/\ln(1/\varepsilon)$이다. 수 $a$에 대하여 조건
$$
\lim_{\varepsilon \to 0^+} \frac{2\pi\varepsilon\,j'(\varepsilon)}{j(\varepsilon)^2} = a \qquad (*)
$$
를 생각한다.

1. $R \ge 1$이고 $j(\varepsilon) = \operatorname{cap}_{B(z, R)}(z, \varepsilon)$이면 $a = 1$로 $(*)$가 성립함을 보여라.
2. $a > 0$이고 $(*)$가 성립하면 $\varepsilon \to 0^+$일 때 $j(\varepsilon) \to 0$이고, $j$의 $0$에서의 $s$에 대한 첫 계수는 $\frac{2\pi}{a}$임을 보여라.
3. $a = 0$이면 $(*)$가 성립해도 $j(\varepsilon) \to 0$이 아닐 수 있음을 보여라. 또 $a = 0$으로 $(*)$가 성립하고 $j(\varepsilon) \to 0$이지만 $s$에 대한 첫 계수가 없는 $j$를 하나 들어라.
:::

:::solution
**1.** [[capacity-of-a-small-disc|작은 원판의 용량]]의 (4)에 의해 $j(\varepsilon) = \frac{2\pi}{\ln(R/\varepsilon)}$이다. $\ln(R/\varepsilon)$의 도함수는 $-\frac{1}{\varepsilon}$이므로
$$
\begin{aligned}
j'(\varepsilon) &= \frac{2\pi}{\varepsilon(\ln(R/\varepsilon))^2} \\
&= \frac{j(\varepsilon)^2}{2\pi\varepsilon}
\end{aligned}
$$
이다. $(*)$의 몫은 모든 $\varepsilon$에서 $1$이다.

**2.** $g(\varepsilon) = \frac{1}{j(\varepsilon)}$, $L(\varepsilon) = \ln\frac{1}{\varepsilon}$로 둔다. $g' = -\frac{j'}{j^2}$이고 $L'(\varepsilon) = -\frac{1}{\varepsilon}$이므로
$$
\frac{g'(\varepsilon)}{L'(\varepsilon)} = \frac{\varepsilon\,j'(\varepsilon)}{j(\varepsilon)^2} \to \frac{a}{2\pi}
$$
이다. $c = \frac{a}{2\pi}$라 하자. 양수 $\eta$가 주어지면 $0 < \varepsilon < \delta$인 모든 $\varepsilon$에서 $|g'/L' - c| < \eta$인 $0 < \delta < \varepsilon_0$이 있다. $\delta_1 = \frac{\delta}{2}$로 두고 $0 < \varepsilon < \delta_1$이라 하자. $L'$은 $0$이 되지 않으므로 [[cauchy-mean-value-theorem|코시의 평균값 정리]]의 (4)를 두 점 $\varepsilon$, $\delta_1$에 쓰면
$$
\Bigl| \frac{g(\varepsilon) - g(\delta_1)}{L(\varepsilon) - L(\delta_1)} - c \Bigr| < \eta
$$
이다. 곧
$$
\begin{aligned}
&|g(\varepsilon) - g(\delta_1) - cL(\varepsilon) + cL(\delta_1)| \\
&\quad < \eta\bigl(L(\varepsilon) - L(\delta_1)\bigr) \\
&\quad < \eta L(\varepsilon)
\end{aligned}
$$
이다. 마지막 부등식에는 $\delta_1 < 1$에서 나오는 $L(\delta_1) > 0$을 썼다. 그러므로
$$
\begin{aligned}
&\Bigl| \frac{g(\varepsilon)}{L(\varepsilon)} - c \Bigr| \\
&\quad < \eta + \frac{|g(\delta_1)| + cL(\delta_1)}{L(\varepsilon)}
\end{aligned}
$$
이다. $\varepsilon \to 0^+$일 때 $L(\varepsilon)$은 $\infty$로 발산하므로 $\varepsilon$이 충분히 작으면 오른쪽은 $2\eta$보다 작다. $\eta$는 아무 양수여도 되므로 $\frac{g(\varepsilon)}{L(\varepsilon)} \to c$이다. $c > 0$이므로
$$
\frac{j(\varepsilon)}{s(\varepsilon)} = \frac{L(\varepsilon)}{g(\varepsilon)} \to \frac{1}{c} = \frac{2\pi}{a}
$$
이다. 이것이 $0$에서의 $s$에 대한 첫 계수이고, [[topological-derivative|위상미분]]의 (1)에 의해 $j(\varepsilon) \to 0$이다.

**3.** $j$가 값이 $1$인 상수함수이면 $j' = 0$이므로 $a = 0$으로 $(*)$가 성립하지만 $j(\varepsilon)$은 $0$으로 가지 않는다. 2에서 $a > 0$은 $c > 0$으로 쓰였다.

둘째 물음에는 $\varepsilon_0 = e^{-e}$으로 두고 $L = \ln\frac{1}{\varepsilon} > e$에서
$$
j(\varepsilon) = \frac{1}{\ln L}
$$
로 잡는다. $\ln L > 1$이므로 값은 양수이고, $\varepsilon \to 0^+$일 때 $0$으로 간다. $\frac{1}{j} = \ln L$의 도함수는 $-\frac{1}{\varepsilon L}$이므로
$$
\begin{aligned}
\frac{2\pi\varepsilon\,j'(\varepsilon)}{j(\varepsilon)^2} &= -2\pi\varepsilon\Bigl(\frac{1}{j}\Bigr)'(\varepsilon) \\
&= \frac{2\pi}{L} \to 0
\end{aligned}
$$
이다. 그러나 $\frac{j(\varepsilon)}{s(\varepsilon)} = \frac{L}{\ln L}$은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\infty$로 발산하므로 $0$에서의 첫 계수가 없다. $j(\varepsilon) \to 0$이므로 위상미분의 (1)에 의해 다른 수에서의 첫 계수도 없다.
:::
