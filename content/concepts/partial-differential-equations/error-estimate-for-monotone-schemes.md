---
title: 단조 방법의 오차
title_en: Error Estimate for Monotone Schemes
aliases: [쿠즈네초프의 어림, Kuznetsov estimate, convergence rate of monotone schemes]
kind: theorem
field: partial-differential-equations
msc: ["65M15", "65M12", "35L65"]
level: grad
summary: 초깃값의 전변동이 유한하면 단조 방법의 수치해와 엔트로피 해의 차의 적분은 칸의 너비의 제곱근에 비례하는 수 이하이다. 상수를 숫자로 적어 증명하고, 지수 2분의 1을 줄일 수 없는 예를 들며, 전변동이 유한하지 않은 초깃값에서도 수치해가 엔트로피 해로 모인다는 것을 얻는다.
requires: [finite-volume-method, monotone-schemes, discrete-entropy-inequality, godunov-flux, upwind-scheme, entropy-solution, bounds-for-entropy-solutions, l1-contraction-for-entropy-solutions, existence-of-entropy-solutions, riemann-problem-with-general-flux, integrable-functions-continuous-in-time, total-variation-on-the-line, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, kruzkov-doubling-of-variables]
proof: full
sources:
  - ref: fjordholm-lye-monotone-schemes
    loc: "Lemma 1, Lemma 2 와 그 증명 (p.3–5), Theorem 4 와 증명 (p.6–7)"
    checked: original
    note: "출처의 Lemma 1(쿠즈네초프의 보조정리)은 다른 논문을 가리키고 증명하지 않는다. Lemma 2 의 증명은 수치해의 초깃값에서 출발한 엔트로피 해를 사이에 두고, 상수를 C 로 남긴다. 이 항목은 사이에 두는 해 없이 두 변수를 겹쳐 직접 증명하고, 단조인 방법에서는 립시츠 상수들이 1/r 이하여도 된다는 것을 써서 상수를 숫자로 적었다. 시험함수의 칸 평균을 쓰고 부분합으로 바꾸는 계산은 출처의 것이다. Theorem 4 는 횔더 연속인 초깃값에서 겹친 두 변수의 거리를 칸의 너비의 제곱근으로 잡아 오차를 얻는다. 이 항목의 ε = √n h 도 시각을 정해 두면 같은 크기이다."
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Theorem 30.1 과 그 뒤의 글 (인쇄 p.191–192)"
    checked: original
    note: "출처는 여러 차원의 일반 격자에서 h 의 1/4제곱 어림을 증명하고, 네모 격자이면 1/2제곱을 얻는다고 적는다. 이 항목은 차원이 하나이고 격자가 고른 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F : \mathbb{R} \to \mathbb{R}$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이다. $h$, $\tau$, 격자비 $r = \tau/h$, $t_n = n\tau$, 수치 유량, 수치해는 [[finite-volume-method|유한부피법과 CFL 조건]]의 것이고, $E_T$는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이며, $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다.

$m \le M$은 실수이고 $f : \mathbb{R} \to [m, M]$은 상자마다 적분가능하다. $\mathsf{g}$는 $F$의 수치 유량이고, 격자비가 $r$인 $\mathsf{g}$의 방법은 [[monotone-schemes|단조 방법의 안정성]]의 뜻으로 $[m, M]$에서 단조이다. $u_h$는 초깃값이 $f$인 수치해이다. $0 < T \le \infty$이고 $u$는 초깃값이 $f$인 $E_T$ 위의 $F$의 엔트로피 해이다.

1. (**오차**) $\operatorname{TV}(f) < \infty$이고 $n$이 $t_n < T$인 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t_n) - u(x, t_n)|\,dx \\
   &\quad \le \bigl(2 + 9\sqrt{n}\bigr)\,h\operatorname{TV}(f)
   \end{aligned}
   $$
   이다.
2. (모든 시각) $\operatorname{TV}(f) < \infty$이고 $0 \le t < T$이면
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t) - u(x, t)|\,dx \\
   &\quad \le \Bigl(3h + 9\sqrt{\frac{th}{r}}\Bigr)\operatorname{TV}(f)
   \end{aligned}
   $$
   이다.
3. (**수렴**) $F$가 $[m, M]$에서 연속미분가능하다고 하자. $r$과 $\mathsf{g}$를 정해 두면, $\operatorname{TV}(f) = \infty$이어도 모든 $R > 0$과 $0 < T' < T$인 모든 실수 $T'$에서 $h \to 0$일 때
   $$
   \begin{aligned}
   &\sup_{0 \le t \le T'} \int_{-R}^{R} |u_h(x, t) \\
   &\qquad\qquad - u(x, t)|\,dx \to 0
   \end{aligned}
   $$
   이다.
4. (**지수를 줄일 수 없다**) $F(s) = s$이고 $\mathsf{g}$가 왼쪽 유량이며 $r = \frac{1}{2}$이라 하자. $x < 0$이면 $f(x) = 1$, $x \ge 0$이면 $f(x) = 0$이라 하면 $\operatorname{TV}(f) = 1$이고, 모든 $h > 0$과 $n \ge 0$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t_n) - u(x, t_n)|\,dx \\
   &\quad \ge \frac{1}{4}\sqrt{n}\,h = \frac{1}{4}\sqrt{2t_nh}
   \end{aligned}
   $$
   이다.
:::

:::english
$F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz in the sense of the item on entropy solutions. $h$, $\tau$, the mesh ratio $r = \tau/h$, $t_n = n\tau$, numerical fluxes and numerical solutions are those of the item on the finite volume method; $E_T$ is that of the item on bounded functions continuous in time, and $\operatorname{TV}$ is that of the item on total variation.

$m \le M$ are real numbers and $f : \mathbb{R} \to [m, M]$ is integrable on every box. $\mathsf{g}$ is a numerical flux of $F$, and the scheme of $\mathsf{g}$ with mesh ratio $r$ is monotone on $[m, M]$ in the sense of the item on monotone schemes. $u_h$ is the numerical solution with initial value $f$. $0 < T \le \infty$ and $u$ is an entropy solution of $F$ on $E_T$ with initial value $f$.

1. (**Error**) If $\operatorname{TV}(f) < \infty$ and $n$ is an integer $\ge 0$ with $t_n < T$, then
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t_n) - u(x, t_n)|\,dx \\
   &\quad \le \bigl(2 + 9\sqrt{n}\bigr)\,h\operatorname{TV}(f).
   \end{aligned}
   $$
2. (All times) If $\operatorname{TV}(f) < \infty$ and $0 \le t < T$, then
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t) - u(x, t)|\,dx \\
   &\quad \le \Bigl(3h + 9\sqrt{\frac{th}{r}}\Bigr)\operatorname{TV}(f).
   \end{aligned}
   $$
3. (**Convergence**) Let $F$ be continuously differentiable on $[m, M]$. With $r$ and $\mathsf{g}$ fixed, even if $\operatorname{TV}(f) = \infty$, for every $R > 0$ and every real $T'$ with $0 < T' < T$, as $h \to 0$,
   $$
   \begin{aligned}
   &\sup_{0 \le t \le T'} \int_{-R}^{R} |u_h(x, t) \\
   &\qquad\qquad - u(x, t)|\,dx \to 0.
   \end{aligned}
   $$
4. (**The exponent cannot be improved**) Let $F(s) = s$, let $\mathsf{g}$ be the left flux and $r = \frac{1}{2}$. If $f(x) = 1$ for $x < 0$ and $f(x) = 0$ for $x \ge 0$, then $\operatorname{TV}(f) = 1$ and for all $h > 0$ and $n \ge 0$
   $$
   \begin{aligned}
   &\int_{\mathbb{R}} |u_h(x, t_n) - u(x, t_n)|\,dx \\
   &\quad \ge \frac{1}{4}\sqrt{n}\,h = \frac{1}{4}\sqrt{2t_nh}.
   \end{aligned}
   $$
:::

## 직관

수치해도 상수 $k$마다 엔트로피 부등식을 거의 만족합니다. 참된 해는 정확히 만족합니다. 그러므로 두 해의 차가 늘지 않는다는 것을 증명할 때 쓴 변수 겹치기를 여기서도 쓸 수 있습니다. 달라지는 것은 두 점의 거리 $\varepsilon$을 $0$으로 보내지 않는다는 점입니다.

$\varepsilon$을 어떻게 잡을지가 이 정리의 핵심입니다. 두 점이 $\varepsilon$만큼 떨어져 있어서 생기는 오차는 $\varepsilon$에 비례합니다. 수치해가 엔트로피 부등식을 정확히 만족하지 않아서 생기는 오차는 걸음마다 쌓이고, 시험함수가 가파를수록 커서 $nh^2/\varepsilon$에 비례합니다. 둘이 비슷해지는 $\varepsilon = \sqrt{n}\,h$에서 합이 가장 작고, 그 크기가 $\sqrt{n}\,h$입니다. $t_n$을 정해 두면 이것은 $\sqrt{h}$에 비례합니다.

(4)의 예에서는 도약 하나가 칸을 따라 번집니다. 한 걸음마다 절반은 제자리에 있고 절반은 한 칸 가므로, $n$걸음 뒤에 도약이 번진 너비는 동전을 $n$번 던질 때의 흩어짐처럼 $\sqrt{n}$칸쯤입니다.

## 증명

:::idea
$\Phi = \omega_\varepsilon(x - y)\,\omega_\delta(t - s)$를 시험함수로, $u$의 부등식에는 $k = u_h(y, s)$를, $u_h$의 이산 부등식에는 $k = u(x, t)$를 넣어 더한다. $\Phi$를 미분한 항은 모두 지워진다. 시각 $0$과 $t_n$의 항에서 두 점을 겹칠 때의 오차는 전변동으로 누르고, 마지막에 $\varepsilon = \sqrt{n}\,h$, $\delta = r\varepsilon$으로 둔다.
:::

:::hint
단조인 방법에서는 $\frac{1}{r}$이 $\mathsf{g}$의 첫째, 둘째 립시츠 상수이다. $F(a) - F(b) = \bigl(\mathsf{g}(a, a) - \mathsf{g}(b, a)\bigr) + \bigl(\mathsf{g}(b, a) - \mathsf{g}(b, b)\bigr)$의 두 괄호의 부호를 보면 $\frac{1}{r}$은 $F$의 립시츠 상수이기도 하다.
:::

:::hint
끝 시각 $t_n$에서 $\omega_\delta(t_n - s)$를 $0 \le s \le t_n$에서 적분하면 $1$이 아니라 $\frac{1}{2}$이다. 처음 시각에서도 그렇다.
:::

:::hint
전변동이 유한하지 않으면, 넓은 구간에서 $f$와 적분의 뜻으로 가깝고 전변동이 유한한 초깃값으로 바꾸고 두 L¹ 축소를 쓴다.
:::

:::proof
**상수.** $V = \operatorname{TV}(f)$로 쓴다. 단조 방법의 안정성의 (1)의 (ii)에 의해 $\mathsf{g}$는 $[m, M]^2$에서 첫째 변수에 대하여 단조증가, 둘째 변수에 대하여 단조감소이고, $[m, M]$에서의 두 립시츠 상수를 모두 $\frac{1}{r}$로 둘 수 있다. $a > b$가 $[m, M]$의 수이면
$$
\begin{aligned}
F(a) - F(b) &= \bigl(\mathsf{g}(a, a) - \mathsf{g}(b, a)\bigr) \\
&\quad + \bigl(\mathsf{g}(b, a) - \mathsf{g}(b, b)\bigr)
\end{aligned}
$$
에서 첫 괄호는 $0$ 이상 $\frac{a - b}{r}$ 이하이고 둘째 괄호는 $-\frac{a - b}{r}$ 이상 $0$ 이하이다. 그러므로 $\frac{1}{r}$은 $[m, M]$에서의 $F$의 립시츠 상수이기도 하다.

[[bounds-for-entropy-solutions|엔트로피 해의 최대 원리와 변동]]의 (1)의 (iii)에 의해 $u$의 값이 모두 $[m, M]$에 든다고 해도 된다. 이때 바뀌는 것은 거의 같은 함수로 바꾸는 것뿐이므로 결론의 적분은 그대로이다. $u_h$의 값도 $[m, M]$에 든다.

**(1).** $n = 0$이면 유한부피법과 CFL 조건의 (2)의 (iii)에 의해 왼쪽은 $hV$ 이하이다. $n \ge 1$이라 하고
$$
\begin{gathered}
\theta = t_n, \quad v = u_h, \\
\varepsilon = \sqrt{n}\,h, \quad \delta = r\varepsilon = \sqrt{n}\,\tau
\end{gathered}
$$
로 둔다. $\delta \le n\tau = \theta$이다. $|z| \le 1$이면 $\omega(z) = \frac{15}{16}(1 - z^2)^2$, $|z| > 1$이면 $\omega(z) = 0$이라 하자. $\omega$는 연속미분가능하고 $0$ 이상이며 짝함수이고 $\int_{\mathbb{R}} \omega = 1$이다. $\omega_\varepsilon(z) = \frac{1}{\varepsilon}\omega\bigl(\frac{z}{\varepsilon}\bigr)$로 두면 $\omega_\varepsilon$은 $(-\infty, 0]$에서 단조증가, $[0, \infty)$에서 단조감소이므로 전변동이 $2\omega_\varepsilon(0) = \frac{\kappa}{\varepsilon}$, $\kappa = \frac{15}{8}$이다. 함수의 전변동의 (3)에 의해 모든 실수 $z$에서
$$
\begin{aligned}
&\int_{\mathbb{R}} |\omega_\varepsilon(x + z) - \omega_\varepsilon(x)|\,dx \\
&\quad \le \frac{\kappa|z|}{\varepsilon}
\end{aligned}
$$
이다. $\omega_\delta$도 같다. 점 $(x, t)$, $(y, s)$에 대하여
$$
\Phi = \omega_\varepsilon(x - y)\,\omega_\delta(t - s)
$$
로 둔다. 네 변수에 대한 편도함수를 $\partial_x$, $\partial_t$, $\partial_y$, $\partial_s$로 쓰면 $(\partial_x + \partial_y)\Phi = 0$이고 $(\partial_t + \partial_s)\Phi = 0$이다.

**쓸 어림.** $0 \le t, t' \le \theta$이고 $0 \le s \le \theta$라 하자. 엔트로피 해의 최대 원리와 변동의 (3)의 (ii)와 (4), 단조 방법의 안정성의 (5)와 (6)의 (ii), 함수의 전변동의 (3), 유한부피법과 CFL 조건의 (2)의 (iii)에 의해 모든 실수 $z$에서
$$
\begin{aligned}
&\int_{\mathbb{R}} |u(x + z, t) - u(x, t)|\,dx \le |z|V, \\
&\int_{\mathbb{R}} |v(x + z, s) - v(x, s)|\,dx \le |z|V, \\
&\int_{\mathbb{R}} |u(x, t) - u(x, t')|\,dx \\
&\qquad \le \tfrac{1}{r}|t - t'|V, \\
&\int_{\mathbb{R}} |v(x, \theta) - v(x, s)|\,dx \\
&\qquad \le \tfrac{2}{r}(\theta - s + \tau)V, \\
&\int_{\mathbb{R}} |v(x, s) - v(x, 0)|\,dx \le \tfrac{2}{r}sV, \\
&\int_{\mathbb{R}} |v(x, 0) - f(x)|\,dx \le hV
\end{aligned}
$$
이다. 다섯째 줄에서는 $v(\cdot, s) = v(\cdot, t_i)$이고 $t_i \le s$인 $i$가 있으므로 $\tau$가 붙지 않는다. 이 어림들을 이으면 $|z| \le \varepsilon$일 때 $y$의 함수 $|u(y + z, t) - v(y, s)|$의 $\mathbb{R}$ 위의 적분이 $z$, $t$, $s$에 관계없는 실수 이하이다.

**적분의 순서.** 아래의 네 변수의 적분에서 적분하는 함수는 $|u(x, t) - v(y, s)|$ 또는 $q_F(u(x, t), v(y, s))$에 $\Phi$의 편도함수를 곱한 것이다. $|q_F(a, b)| \le \frac{1}{r}|a - b|$이고 $\Phi$의 편도함수는 유계이며 $|x - y| \ge \varepsilon$이면 $0$이므로, 방금 말한 것에 의해 이 함수들은 절대적분가능하다. $(x, t)$를 정하면 $y$의 유계인 구간 밖에서 $0$이고 그 구간은 $(x, t)$가 상자를 움직이는 동안 하나로 잡힌다. $(y, s)$를 정할 때도 같다. 따라서 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)과 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (ii)에 의해 적분의 순서를 바꿀 수 있다. 시각 하나를 $0$이나 $\theta$로 둔 세 변수의 적분에서도 그렇다. 상자마다 적분가능한 것은 [[kruzkov-doubling-of-variables|크루시코프의 변수 겹치기]]의 증명에서와 같다.

**$u$의 부등식.** $(y, s)$를 정하고 $k = v(y, s)$로 두면 엔트로피 짝과 엔트로피 해의 (2)를 $[0, \theta]$에서 쓸 수 있다. $\theta < T$이고 $\Phi(\cdot\,; y, s)$가 $0$ 이상인 $C_c^1(\mathbb{R}^2)$의 원소이기 때문이다.
$$
\begin{aligned}
&\int_{\mathbb{R}} |u(x, \theta) - k|\,\Phi|_{t=\theta}\,dx \\
&\le \int_{\mathbb{R}} |f(x) - k|\,\Phi|_{t=0}\,dx \\
&\ + \int_0^\theta\!\int_{\mathbb{R}} \bigl(|u - k|\,\partial_t\Phi \\
&\qquad\quad + q_F(u, k)\,\partial_x\Phi\bigr)\,dx\,dt
\end{aligned}
$$

**$v$의 부등식.** $(x, t)$를 정하고 $k = u(x, t)$로 둔다. $u_j^i$를 격자해, $t_i = i\tau$라 하고
$$
\begin{aligned}
\overline{\Phi}_j^{\,i} &= \frac{1}{h}\int_{x_j}^{x_{j+1}} \Phi|_{s=t_i}\,dy, \\
\widetilde{\Phi}_j^{\,i} &= \frac{1}{\tau}\int_{t_i}^{t_{i+1}} \Phi|_{y=x_j}\,ds
\end{aligned}
$$
로 둔다. [[discrete-entropy-inequality|이산 엔트로피 부등식]]의 (4)를 $\varphi_j^i = \overline{\Phi}_j^{\,i}$, $n_0 = 0$, $n_1 = n$으로 쓴다. $v$는 칸과 시각 간격마다 상수이므로
$$
\begin{aligned}
&h|u_j^i - k|\,\overline{\Phi}_j^{\,i} \\
&\quad = \int_{x_j}^{x_{j+1}} |v(y, t_i) - k|\,\Phi|_{s=t_i}\,dy, \\
&h|u_j^i - k|\bigl(\overline{\Phi}_j^{\,i+1} - \overline{\Phi}_j^{\,i}\bigr) \\
&\quad = \int_{t_i}^{t_{i+1}}\!\int_{x_j}^{x_{j+1}} |v - k|\,\partial_s\Phi\,dy\,ds
\end{aligned}
$$
이다. 곧 시각에 대한 항은 오차 없이 적분이 된다. 유량의 항에서는 $Q_j = Q_k(u_j^i, u_{j+1}^i)$, $q_j = q_F(u_j^i, k)$라 할 때
$$
\begin{aligned}
&\int_{t_i}^{t_{i+1}}\!\int_{\mathbb{R}} q_F(v, k)\,\partial_y\Phi\,dy\,ds \\
&\quad = \tau\sum_{j \in \mathbb{Z}} q_j\bigl(\widetilde{\Phi}_{j+1}^{\,i} - \widetilde{\Phi}_j^{\,i}\bigr)
\end{aligned}
$$
이고, 부등식의 항에서 이것을 뺀 것은, $0$이 아닌 항이 유한 개이므로 번호를 옮겨
$$
\begin{aligned}
&\tau\sum_{j \in \mathbb{Z}} (Q_j - q_j)\bigl(\overline{\Phi}_{j+1}^{\,i+1} - \overline{\Phi}_j^{\,i+1}\bigr) \\
&\ + \tau\sum_{j \in \mathbb{Z}} (q_{j-1} - q_j)\bigl(\overline{\Phi}_j^{\,i+1} - \widetilde{\Phi}_j^{\,i}\bigr)
\end{aligned}
$$
이다. $d_j^i = |u_{j+1}^i - u_j^i|$로 쓰면 이산 엔트로피 부등식의 (3)의 (i)에 의해 $|Q_j - q_j| \le \frac{1}{r}d_j^i$이고, $q_F$의 립시츠 어림에 의해 $|q_{j-1} - q_j| \le \frac{1}{r}d_{j-1}^i$이다. 그러므로
$$
\begin{aligned}
&\mathcal{E}(x, t) = \frac{\tau}{r}\sum_{i=0}^{n-1}\sum_{j \in \mathbb{Z}} \Bigl( \\
&\quad d_j^i\,\bigl|\overline{\Phi}_{j+1}^{\,i+1} - \overline{\Phi}_j^{\,i+1}\bigr| \\
&\quad + d_{j-1}^i\,\bigl|\overline{\Phi}_j^{\,i+1} - \widetilde{\Phi}_j^{\,i}\bigr| \Bigr)
\end{aligned}
$$
로 두면
$$
\begin{aligned}
&\int_{\mathbb{R}} |v(y, \theta) - k|\,\Phi|_{s=\theta}\,dy \\
&\le \int_{\mathbb{R}} |v(y, 0) - k|\,\Phi|_{s=0}\,dy \\
&\ + \int_0^\theta\!\int_{\mathbb{R}} \bigl(|v - k|\,\partial_s\Phi \\
&\qquad\quad + q_F(v, k)\,\partial_y\Phi\bigr)\,dy\,ds \\
&\ + \mathcal{E}(x, t)
\end{aligned}
$$
이다.

**$\mathcal{E}$의 적분.** $\overline{\Phi}_{j+1}^{\,i+1} - \overline{\Phi}_j^{\,i+1}$은 $y \in I_j$에서 $\omega_\varepsilon(x - y - h) - \omega_\varepsilon(x - y)$를 평균하여 $\omega_\delta(t - t_{i+1})$을 곱한 것이다. $\int_{\mathbb{R}} \omega_\delta = 1$이므로
$$
\begin{aligned}
&\int_0^\theta\!\int_{\mathbb{R}} \bigl|\overline{\Phi}_{j+1}^{\,i+1} - \overline{\Phi}_j^{\,i+1}\bigr|\,dx\,dt \\
&\quad \le \frac{\kappa h}{\varepsilon}
\end{aligned}
$$
이다. $\overline{\Phi}_j^{\,i+1} - \widetilde{\Phi}_j^{\,i}$는 $y \in I_j$, $t_i \le s \le t_{i+1}$에서 $\Phi$의 $(y, t_{i+1})$에서의 값과 $(x_j, s)$에서의 값의 차를 평균한 것이고, 그 차의 $(x, t)$에 대한 적분은 $\frac{\kappa(y - x_j)}{\varepsilon} + \frac{\kappa(t_{i+1} - s)}{\delta}$ 이하이다. 평균하면
$$
\begin{aligned}
&\int_0^\theta\!\int_{\mathbb{R}} \bigl|\overline{\Phi}_j^{\,i+1} - \widetilde{\Phi}_j^{\,i}\bigr|\,dx\,dt \\
&\quad \le \frac{\kappa h}{2\varepsilon} + \frac{\kappa\tau}{2\delta} = \frac{\kappa h}{\varepsilon}
\end{aligned}
$$
이다. 단조 방법의 안정성의 (5)에 의해 모든 $i$에서 $\sum_{j \in \mathbb{Z}} d_j^i \le V$이고 $\frac{\tau}{r} = h$이므로
$$
\begin{aligned}
&\int_0^\theta\!\int_{\mathbb{R}} \mathcal{E}\,dx\,dt \\
&\quad \le nh \cdot V \cdot \frac{2\kappa h}{\varepsilon} \\
&\quad = \frac{15}{4}\sqrt{n}\,hV \le 4\sqrt{n}\,hV
\end{aligned}
$$
이다.

**더하기.** $u$의 부등식을 $(y, s) \in \mathbb{R} \times (0, \theta)$에서, $v$의 부등식을 $(x, t) \in \mathbb{R} \times (0, \theta)$에서 적분하여 더한다. $q_F(a, b) = q_F(b, a)$이므로 $\Phi$의 편도함수가 들어 있는 항은
$$
\begin{aligned}
&|u - v|(\partial_t + \partial_s)\Phi \\
&\quad + q_F(u, v)(\partial_x + \partial_y)\Phi = 0
\end{aligned}
$$
으로 모두 지워진다. 남는 것은
$$
\begin{aligned}
&A_1 + A_2 \\
&\quad \le B_1 + B_2 + 4\sqrt{n}\,hV
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
A_1 &= \int_0^\theta \omega_\delta(\theta - s)\,a_1(s)\,ds, \\
A_2 &= \int_0^\theta \omega_\delta(t - \theta)\,a_2(t)\,dt, \\
B_1 &= \int_0^\theta \omega_\delta(s)\,b_1(s)\,ds, \\
B_2 &= \int_0^\theta \omega_\delta(t)\,b_2(t)\,dt
\end{aligned}
$$
이고, $a_1(s)$, $a_2(t)$, $b_1(s)$, $b_2(t)$는 차례로
$$
\begin{gathered}
|u(x, \theta) - v(y, s)|, \\
|v(y, \theta) - u(x, t)|, \\
|f(x) - v(y, s)|, \\
|v(y, 0) - u(x, t)|
\end{gathered}
$$
에 $\omega_\varepsilon(x - y)$를 곱해 $x$와 $y$로 적분한 것이다. $\omega_\delta$는 짝함수이고 $\delta \le \theta$이므로 네 적분에서 $\omega_\delta$의 적분은 모두 정확히 $\frac{1}{2}$이고, 시각은 $\theta$나 $0$에서 $\delta$ 안에 있을 때만 본다.

$e = \int_{\mathbb{R}} |u(x, \theta) - v(x, \theta)|\,dx$로 둔다. 점을 하나씩 옮기며 위의 어림을 쓰면 그 범위의 시각에서
$$
\begin{aligned}
a_1(s) &\ge e - \tfrac{2}{r}(\delta + \tau)V - \varepsilon V, \\
a_2(t) &\ge e - \tfrac{1}{r}\delta V - \varepsilon V, \\
b_1(s) &\le \varepsilon V + hV + \tfrac{2}{r}\delta V, \\
b_2(t) &\le hV + \varepsilon V + \tfrac{1}{r}\delta V
\end{aligned}
$$
이다. 첫 줄은 $v(y, s)$를 $v(x, s)$로, 다시 $v(x, \theta)$로 바꾼 것이고, 둘째 줄은 $u(x, t)$를 $u(y, t)$로, 다시 $u(y, \theta)$로 바꾼 것이다. 셋째 줄은 $f(x)$, $f(y)$, $v(y, 0)$, $v(y, s)$의 차례로, 넷째 줄은 $v(y, 0)$, $f(y)$, $f(x)$, $u(x, t)$의 차례로 옮긴 것이다. 모두 $\frac{1}{2}$을 곱해 넣으면
$$
\begin{aligned}
e &\le \Bigl(2\varepsilon + h + \frac{3\delta}{r} + \frac{\tau}{r}\Bigr)V \\
&\quad + 4\sqrt{n}\,hV \\
&= \bigl(5\varepsilon + 2h + 4\sqrt{n}\,h\bigr)V
\end{aligned}
$$
이고, $\varepsilon = \sqrt{n}\,h$를 넣으면 결론이다.

**(2).** $t_n \le t < t_{n+1}$인 $n$을 잡으면 $t_n \le t < T$이고 $u_h(\cdot, t) = u_h(\cdot, t_n)$이다. $u$의 시각에 대한 어림에 의해 $\int_{\mathbb{R}} |u(x, t) - u(x, t_n)|\,dx \le \frac{\tau}{r}V = hV$이다. $n \le \frac{t}{\tau} = \frac{t}{rh}$이므로 $\sqrt{n}\,h \le \sqrt{th/r}$이고, (1)에 더하면 된다.

**(3).** $m = M$이면 $u_h$와 $u$가 모두 상수 $m$과 거의 같으므로 분명하다. $m < M$이라 하자. $R > 0$, $0 < T' < T$, $\eta > 0$을 정하고 $R' = R + 1 + \frac{T'}{r}$로 둔다. 유한부피법과 CFL 조건의 (2)의 (iv)에 의해, 너비가 어떤 $h_0$인 칸에서의 $f$의 평균으로 만든 함수 $f_0$이 $\int_{-R'}^{R'} |f_0 - f| \le \eta$를 만족한다. $[-R', R')$에서는 $f_0$이고 그 밖에서는 $m$인 함수를 $g$라 하자. $g$의 값은 $[m, M]$에 들고, $g$는 유한 개의 점에서만 뛰며 오른쪽에서 연속이므로 함수의 전변동의 (1)의 (v)에 의해 $\operatorname{TV}(g) < \infty$이다. [[existence-of-entropy-solutions|엔트로피 해의 존재]]의 (1)에 의해 초깃값이 $g$이고 값이 $[m, M]$에 드는 $E_\infty$ 위의 엔트로피 해 $w$가 있다. $w_h$를 초깃값이 $g$인 수치해라 하자.

$0 \le t \le T'$이라 하자. $\frac{1}{r}$이 $F$의 립시츠 상수이므로 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (1)에 의해
$$
\begin{aligned}
&\int_{-R}^{R} |u(x, t) - w(x, t)|\,dx \\
&\quad \le \int_{-R'}^{R'} |f - g| \le \eta
\end{aligned}
$$
이다. $h \le 1$이고 $t_n \le t < t_{n+1}$이면 $nh \le \frac{t}{r} \le \frac{T'}{r}$이다. $[-R, R]$과 만나는 칸들은 $[-R - h, R + h]$에 포함되고 거기서 양쪽으로 $n$칸을 더한 것은 $[-R', R']$에 포함되므로, 단조 방법의 안정성의 (4)의 (i)을 $n$번 쓰고 유한부피법과 CFL 조건의 (2)의 (ii)를 쓰면
$$
\int_{-R}^{R} |u_h(x, t) - w_h(x, t)|\,dx \le \eta
$$
이다. $g$에 (2)를 쓰면
$$
\begin{aligned}
&\int_{\mathbb{R}} |w_h(x, t) - w(x, t)|\,dx \\
&\quad \le \Bigl(3h + 9\sqrt{\frac{T'h}{r}}\Bigr)\operatorname{TV}(g)
\end{aligned}
$$
이다. $g$는 $h$와 관계없이 정했으므로 $h$가 충분히 작으면 오른쪽은 $\eta$ 이하이다. 세 어림을 더하면 그런 $h$와 모든 $t \in [0, T']$에서 $\int_{-R}^{R} |u_h - u|(x, t)\,dx \le 3\eta$이다.

**(4).** 단조 방법의 안정성의 (7)의 (i)에 의해 이 방법은 $[0, 1]$에서 단조이다. $n \ge 1$이라 하자. [[riemann-problem-with-general-flux|일반 유량의 리만 문제]]의 (2)에서 $F(k) - \xi k = (1 - \xi)k$를 $[0, 1]$에서 가장 크게 하는 가장 작은 $k$는 $\xi < 1$이면 $1$, $\xi \ge 1$이면 $0$이므로, $u(x, t)$는 $x < t$일 때 $1$, $x \ge t$일 때 $0$인 함수와 거의 같다.

격자해는 $\rho = \frac{1}{2}$인 [[upwind-scheme|상류 방법]]의 격자해이다. 그 항목의 (1)의 (i)의 $w_0^n, \dots, w_n^n$을 쓰고 나머지 $i$에서는 $w_i^n = 0$이라 하자. $x \in I_j$이면 $u_{j-i}^0 = 1$인 것은 정확히 $i \ge j + 1$, 곧 $x < ih$일 때이므로 $u_h(x, t_n)$은 $x < ih$인 $i$에 대한 $w_i^n$의 합이다. $t_n = \frac{nh}{2}$이다. $x < t_n$에서는 $1 - u_h$가 $ih \le x$인 $w_i^n$의 합이고 $x \ge t_n$에서는 $u_h$가 $x < ih$인 $w_i^n$의 합이므로, $x$로 적분하면
$$
\begin{aligned}
&\int_{\mathbb{R}} |u_h(x, t_n) - u(x, t_n)|\,dx \\
&\quad = h\sum_{i=0}^{n} w_i^n\,\bigl|i - \tfrac{n}{2}\bigr|
\end{aligned}
$$
이다.

둘째와 넷째 적률을 구한다. $\mu_2(n)$, $\mu_4(n)$을 $\bigl(i - \frac{n}{2}\bigr)^2$, $\bigl(i - \frac{n}{2}\bigr)^4$에 $w_i^n$을 곱해 더한 것이라 하자. 상류 방법의 (1)의 (i)에 의해 $\mu_2(n) = \frac{n}{4}$이다. $u_0^0 = 1$이고 나머지 처음 값이 $0$인 격자해는 $u_i^n = w_i^n$이므로 $w_i^{n+1} = \frac{1}{2}(w_i^n + w_{i-1}^n)$이고, $\frac{1}{2}\bigl((y - \tfrac{1}{2})^4 + (y + \tfrac{1}{2})^4\bigr) = y^4 + \frac{3}{2}y^2 + \frac{1}{16}$이므로
$$
\begin{aligned}
\mu_4(n + 1) &= \mu_4(n) + \tfrac{3}{2}\mu_2(n) + \tfrac{1}{16} \\
&= \mu_4(n) + \tfrac{6n + 1}{16}
\end{aligned}
$$
이다. $\mu_4(0) = 0$이므로 $\mu_4(n) = \frac{3n^2 - 2n}{16} \le \frac{3n^2}{16}$이다.

$y \ge 0$이면 $y - y^3$의 최댓값은 $y = \frac{1}{\sqrt{3}}$에서의 $\frac{2}{3\sqrt{3}}$이고 이것은 $\frac{2}{5}$보다 작다. 그러므로 $\sigma > 0$이면 모든 실수 $y$에서
$$
|y| \ge \frac{5}{2}\Bigl(\frac{y^2}{\sigma} - \frac{y^4}{\sigma^3}\Bigr)
$$
이다. $\sigma = \frac{3}{2}\sqrt{n}$으로 두고 $y = i - \frac{n}{2}$에서 $w_i^n$을 곱해 더하면
$$
\begin{aligned}
&\sum_{i=0}^{n} w_i^n\,\bigl|i - \tfrac{n}{2}\bigr| \\
&\ge \frac{5}{2}\Bigl(\frac{n/4}{\sigma} - \frac{3n^2/16}{\sigma^3}\Bigr) \\
&= \frac{5}{2}\Bigl(\frac{1}{6} - \frac{1}{18}\Bigr)\sqrt{n} \\
&= \frac{5}{18}\sqrt{n} \ge \frac{1}{4}\sqrt{n}
\end{aligned}
$$
이다. $n = 0$이면 오른쪽이 $0$이다. $h = 2t_n/n$이므로 $\sqrt{n}\,h = \sqrt{2t_nh}$이다.
:::

## 예시와 반례

:::example[버거스 방정식에서 잰 오차]
$F(s) = \frac{1}{2}s^2$, $r = \frac{1}{2}$로 두고 시각 $1$에서 $\int_{\mathbb{R}} |u_h - u|$를 계산기로 구했습니다. 표의 고두노프는 [[godunov-flux|고두노프 유량]]의 방법입니다. 두 방법 모두 $[0, 1]$에서 단조입니다.

초깃값이 $0 \le x < 1$에서 $1$, 나머지에서 $0$일 때는 다음과 같습니다.

| $h$ | 고두노프 | 랙스–프리드릭스 |
|---|---|---|
| $1/50$ | 0.0389 | 0.1490 |
| $1/100$ | 0.0223 | 0.0844 |
| $1/200$ | 0.0126 | 0.0482 |
| $1/400$ | 0.0071 | 0.0272 |

$h$를 반으로 줄일 때마다 오차는 $0.55$–$0.58$배가 됩니다. 이 표에서는 $\frac{1}{\sqrt{2}} \approx 0.71$배보다 빨리 줄어듭니다. $h = \frac{1}{400}$이면 걸음 수는 $800$이고 전변동은 $2$이므로 (1)의 오른쪽은 약 $1.28$입니다. (1)은 어떤 단조 방법과 어떤 초깃값에서도 통하는 상한이고, 자료 하나의 오차를 맞히는 식이 아닙니다.
:::

:::example[충격파 하나와 희박파 하나]
같은 방정식과 $r = \frac{1}{2}$에서 고두노프 유량을 쓰고 시각 $1$의 오차를 잽니다.

| $h$ | 충격파 | 희박파 |
|---|---|---|
| $1/100$ | 0.0047 | 0.0174 |
| $1/200$ | 0.0024 | 0.0102 |
| $1/400$ | 0.0012 | 0.0059 |
| $1/800$ | 0.0006 | 0.0033 |

충격파의 초깃값은 $x < 0$에서 $1$, $x \ge 0$에서 $0$이고, 희박파의 초깃값은 그 반대입니다. 충격파의 오차는 표에서 $h$에 비례합니다. 특성곡선이 양쪽에서 충격파로 모여들어 번진 것을 도로 모으기 때문입니다. (4)의 도약은 다릅니다. 거기서는 특성곡선이 모두 나란해서 번진 것을 모아 줄 힘이 없습니다.
:::

:::counterexample[단조를 빼면 오차의 상한도 없다]
$F(s) = s$, $r = 3$이고 왼쪽 유량을 씁시다. 점화식은 $u_j^{n+1} = -2u_j^n + 3u_{j-1}^n$입니다. $0 \le x < h$에서 $1$, 나머지에서 $0$인 초깃값의 전변동은 $2$입니다. $u_0^n = (-2)^n$이므로 수치해의 적분의 크기는 $2^n h$ 이상이고, 참된 해의 적분은 언제나 $h$입니다. 그래서 오차는 $(2^n - 1)h$ 이상입니다. (1)이 맞다면 $2(2 + 9\sqrt{n})h$ 이하여야 하는데 $n = 6$에서 이미 $63 > 2(2 + 9\sqrt{6}) \approx 48.1$입니다.
:::

## 확인 질문

:::check[$f$가 상수이거나 $n = 0$이면 (1)은 무엇을 말하는가?]
$f$가 상수이면 $\operatorname{TV}(f) = 0$이므로 두 해가 거의 같다고 말합니다. 실제로 둘 다 그 상수입니다. $n = 0$이면 오른쪽은 $2h\operatorname{TV}(f)$이고, 왼쪽은 칸 평균으로 바꾼 오차이므로 $h\operatorname{TV}(f)$ 이하입니다.
:::

:::check[증명에서 $\varepsilon \to 0$으로 보내면 왜 안 되는가?]
$\mathcal{E}$의 적분이 $nh \cdot V \cdot \frac{2\kappa h}{\varepsilon}$ 이하라는 어림에서 $\varepsilon$이 분모에 있습니다. 칸의 너비 $h$가 정해져 있으므로 $\varepsilon$을 $h$보다 훨씬 작게 하면 이 상한이 커집니다. 두 해가 모두 정확한 엔트로피 해이면 이 항이 없고, 그때는 $\varepsilon \to 0$으로 보내도 됩니다.
:::
