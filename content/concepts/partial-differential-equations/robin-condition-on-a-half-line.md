---
title: 로뱅 조건의 반직선
title_en: The Half-Line with a Robin Condition
aliases: [로뱅 경계 조건의 반직선, 로빈 조건의 반직선, 뉴턴 냉각의 반직선, 공기에 식는 긴 막대, Robin problem on the half-line, convective boundary condition, radiation boundary condition, Robin heat kernel]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K20", "35K08"]
level: grad
summary: "끝에서 온도 차이에 비례해 열을 잃는 긴 막대의 해를 적는다. 핵은 거울상 하나에 반직선을 따라 이어진 찬 영상들을 더한 것이다. 해의 존재와 유일성, 핵이 디리클레 핵과 노이만 핵 사이에 있는 것, 잃는 비율이 0 이나 무한대로 갈 때 두 조건으로 가는 것을 어림과 함께 증명한다."
requires: [heat-equation-in-n-variables, heat-kernel, heat-conduction-model, initial-value-problem-on-rn, heat-equation-on-a-half-line, maximum-principle-for-the-heat-equation, error-function-and-step-data, constant-flux-and-contact-temperature, first-order-linear-equation, fundamental-theorem-of-calculus-second-form, laplace-transform-method]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장의 첫머리, heat.tex:31–38; Laplace Equation 장의 첫머리, Robin Boundary Conditions (laplace.tex:30–45)"
    checked: original
    note: "출처는 로뱅 경계 조건 ∂u/∂ν + α(u − u₀) = 0 을 열방정식과 라플라스 방정식에 대하여 적고, 경계를 지나는 열이 안팎의 온도 차에 비례한다는 뉴턴의 법칙으로 읽는다. 이 항목의 조건은 바깥 온도가 0 인 경우이다. 진술의 틀은 영상법에서 오고, 핵의 식과 어림과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
열방정식 $\partial_tu = \partial_1\partial_1u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우, $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]], $\operatorname{erf}$와 $\operatorname{erfc}$는 [[error-function-and-step-data|오차함수와 계단 자료]], 로뱅 조건은 [[heat-conduction-model|열전도의 모형]]의 것이다. $x = 0$에서의 미분계수는 오른쪽 미분계수이다. $h > 0$이고 $f : [0, \infty) \to \mathbb{R}$는 연속이고 유계이며 $\lVert f \rVert = \sup_{y \ge 0} |f(y)|$로 쓴다.

**로뱅 문제.** 함수 $u : [0, \infty) \times [0, \infty) \to \mathbb{R}$가 연속이고 $x > 0$, $t > 0$에서 열방정식의 해이며, 모든 $x \ge 0$에서 $u(x, 0) = f(x)$이고 모든 $t > 0$에서
$$
\partial_1u(0, t) = h\,u(0, t)
$$
라고 하자. 이런 $u$ 가운데 유계인 것을 **유계 해**라 한다. $x, y \ge 0$, $t > 0$에서
$$
\begin{aligned}
&R_h(x, y, t) = \mathsf{K}_{4\pi t}(x - y) \\
&\quad + \mathsf{K}_{4\pi t}(x + y) \\
&\quad - 2h\int_0^\infty e^{-hz}\,\mathsf{K}_{4\pi t}(x + y + z)\,dz
\end{aligned}
$$
로 정한다.

1. (**핵과 유일성**)
   - (i) 로뱅 문제의 유계 해가 정확히 하나 있고, $t > 0$에서
     $$
     \begin{aligned}
     &u(x, t) \\
     &\ = \int_0^\infty R_h(x, y, t)f(y)\,dy
     \end{aligned}
     $$
     이다. $f(0)$에 대한 조건도, $f$의 미분가능성에 대한 조건도 없다.
   - (ii) $R_h$의 셋째 항은
     $$
     \begin{aligned}
     &2h\int_0^\infty e^{-hz} \\
     &\qquad \cdot \mathsf{K}_{4\pi t}(x + y + z)\,dz \\
     &= h\,e^{h(x + y) + h^2t} \\
     &\quad \cdot \operatorname{erfc}\Bigl(\frac{x + y}{2\sqrt{t}} + h\sqrt{t}\Bigr)
     \end{aligned}
     $$
     이다.
   - (iii) (비교) $v : [0, \infty) \times [0, \infty) \to \mathbb{R}$가 연속이고 위로 유계이며 $x > 0$, $t > 0$에서 열방정식의 해라 하자. $M \ge 0$이고 모든 $x$에서 $v(x, 0) \le M$, 모든 $t > 0$에서 $\partial_1v(0, t)$가 있고 $\partial_1v(0, t) \ge h\,v(0, t)$이면 $v \le M$이다.
2. (**두 핵의 사이**) $x, y \ge 0$, $t > 0$이면
   $$
   \begin{aligned}
   &\mathsf{K}_{4\pi t}(x - y) - \mathsf{K}_{4\pi t}(x + y) \\
   &\quad < R_h(x, y, t) \\
   &\quad < \mathsf{K}_{4\pi t}(x - y) + \mathsf{K}_{4\pi t}(x + y)
   \end{aligned}
   $$
   이다. 특히 $R_h > 0$이고, $f \ge 0$이면 $u \ge 0$이다. $x$, $y$, $t$를 고정하면 $R_h(x, y, t)$는 $h > 0$에 대하여 순감소한다.
3. (**처음 온도가 $1$인 막대**) $x \ge 0$, $t > 0$에서
   $$
   \begin{aligned}
   &\int_0^\infty R_h(x, y, t)\,dy = \operatorname{erf}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) \\
   &\quad + e^{hx + h^2t}\operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}} + h\sqrt{t}\Bigr)
   \end{aligned}
   $$
   이고 이 값은 $0$과 $1$ 사이에 있다. 따라서 (1)의 $u$는 $|u| \le \lVert f \rVert$를 만족한다. $f = 1$이면 끝의 온도는 $e^{h^2t}\operatorname{erfc}(h\sqrt{t})$이고
   $$
   \begin{aligned}
   &\frac{1}{h\sqrt{\pi t}}\Bigl(1 - \frac{1}{2h^2t}\Bigr) < u(0, t) \\
   &\quad < \frac{1}{h\sqrt{\pi t}}
   \end{aligned}
   $$
   이다.
4. (**두 극한**) $u_h$를 (1)의 해라 하고
   $$
   \begin{aligned}
   &u_\pm(x, t) = \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \\
   &\qquad \pm \mathsf{K}_{4\pi t}(x + y)\bigr)f(y)\,dy
   \end{aligned}
   $$
   로 두면 모든 $x \ge 0$, $t > 0$에서
   $$
   \begin{aligned}
   &|u_h(x, t) - u_+(x, t)| \\
   &\quad \le 2h\sqrt{\frac{t}{\pi}}\,\lVert f \rVert, \\
   &|u_h(x, t) - u_-(x, t)| \\
   &\quad \le \frac{\lVert f \rVert}{h\sqrt{\pi t}}
   \end{aligned}
   $$
   이다. $u_+$는 [[heat-equation-on-a-half-line|반직선 위의 열방정식]]의 노이만 문제의 해이고, $f(0) = 0$이면 $u_-$는 디리클레 문제의 해이다.
5. (**부호가 반대이면 자란다**) $\beta > 0$이면 $v(x, t) = e^{-\beta x + \beta^2t}$는 열방정식의 해이고 $0 < v(x, 0) \le 1$, $\partial_1v(0, t) = -\beta\,v(0, t)$이며 $v(0, t) = e^{\beta^2t}$은 한없이 커진다.
:::

:::english
Solutions of the heat equation $\partial_tu = \partial_1\partial_1u$ are those of the entry on the heat equation in $n$ space variables with $n = 1$, $\mathsf{K}_{4\pi t}$ is the heat kernel, $\operatorname{erf}$ and $\operatorname{erfc}$ are the error function and its complement, and the Robin condition is that of the entry on the model of heat conduction. Derivatives at $x = 0$ are right-hand derivatives. Let $h > 0$, let $f : [0, \infty) \to \mathbb{R}$ be continuous and bounded, and write $\lVert f \rVert = \sup_{y \ge 0} |f(y)|$.

**Robin problem.** Consider functions $u : [0, \infty) \times [0, \infty) \to \mathbb{R}$ that are continuous, solve the heat equation for $x > 0$, $t > 0$, satisfy $u(x, 0) = f(x)$ for all $x \ge 0$, and satisfy $\partial_1u(0, t) = h\,u(0, t)$ for all $t > 0$. Those that are bounded are called **bounded solutions**. For $x, y \ge 0$ and $t > 0$ put $R_h(x, y, t) = \mathsf{K}_{4\pi t}(x - y) + \mathsf{K}_{4\pi t}(x + y) - 2h\int_0^\infty e^{-hz}\,\mathsf{K}_{4\pi t}(x + y + z)\,dz$.

1. (Kernel and uniqueness)
   - (i) The Robin problem has exactly one bounded solution, and for $t > 0$ it is $u(x, t) = \int_0^\infty R_h(x, y, t)f(y)\,dy$. There is no condition on $f(0)$ and none on the differentiability of $f$.
   - (ii) The third term of $R_h$ is $2h\int_0^\infty e^{-hz}\,\mathsf{K}_{4\pi t}(x + y + z)\,dz = h\,e^{h(x + y) + h^2t}\operatorname{erfc}\bigl(\frac{x + y}{2\sqrt{t}} + h\sqrt{t}\bigr)$.
   - (iii) (Comparison) Let $v : [0, \infty) \times [0, \infty) \to \mathbb{R}$ be continuous, bounded above, and a solution of the heat equation for $x > 0$, $t > 0$. If $M \ge 0$, $v(x, 0) \le M$ for all $x$, and for all $t > 0$ the derivative $\partial_1v(0, t)$ exists with $\partial_1v(0, t) \ge h\,v(0, t)$, then $v \le M$.
2. (Between the two kernels) For $x, y \ge 0$ and $t > 0$, $\mathsf{K}_{4\pi t}(x - y) - \mathsf{K}_{4\pi t}(x + y) < R_h(x, y, t) < \mathsf{K}_{4\pi t}(x - y) + \mathsf{K}_{4\pi t}(x + y)$. In particular $R_h > 0$, and $u \ge 0$ if $f \ge 0$. For fixed $x$, $y$, $t$ the value $R_h(x, y, t)$ is strictly decreasing in $h > 0$.
3. (Rod of initial temperature $1$) For $x \ge 0$ and $t > 0$, $\int_0^\infty R_h(x, y, t)\,dy = \operatorname{erf}\bigl(\frac{x}{2\sqrt{t}}\bigr) + e^{hx + h^2t}\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}} + h\sqrt{t}\bigr)$, and this value lies between $0$ and $1$. Hence the $u$ of (1) satisfies $|u| \le \lVert f \rVert$. If $f = 1$, the end temperature is $e^{h^2t}\operatorname{erfc}(h\sqrt{t})$ and $\frac{1}{h\sqrt{\pi t}}\bigl(1 - \frac{1}{2h^2t}\bigr) < u(0, t) < \frac{1}{h\sqrt{\pi t}}$.
4. (Two limits) Let $u_h$ be the solution of (1) and $u_\pm(x, t) = \int_0^\infty \bigl(\mathsf{K}_{4\pi t}(x - y) \pm \mathsf{K}_{4\pi t}(x + y)\bigr)f(y)\,dy$. For all $x \ge 0$ and $t > 0$, $|u_h(x, t) - u_+(x, t)| \le 2h\sqrt{\frac{t}{\pi}}\,\lVert f \rVert$ and $|u_h(x, t) - u_-(x, t)| \le \frac{\lVert f \rVert}{h\sqrt{\pi t}}$. Here $u_+$ is the solution of the Neumann problem on the half-line, and if $f(0) = 0$ then $u_-$ is the solution of the Dirichlet problem.
5. (With the opposite sign it grows) If $\beta > 0$, then $v(x, t) = e^{-\beta x + \beta^2t}$ solves the heat equation, $0 < v(x, 0) \le 1$, $\partial_1v(0, t) = -\beta\,v(0, t)$, and $v(0, t) = e^{\beta^2t}$ grows without bound.
:::

## 직관

막대의 끝이 온도 $0$인 공기에 닿아 있으면, 끝이 따뜻할수록 열을 빨리 잃습니다. 단열된 끝($h = 0$)과 온도가 $0$으로 묶인 끝($h = \infty$)은 이것의 두 극단입니다. $\frac{1}{h}$은 길이이고, 막대 끝에 그만한 두께의 막대가 더 붙어 있고 그 바깥 끝이 $0$인 것과 비슷하다고 읽습니다.

영상으로 풀어 봅시다. 단열된 끝이라면 거울 자리 $-y$에 똑같이 뜨거운 점 하나를 놓으면 됩니다. 열을 잃는 끝은 여기에 찬 점을 더해야 하는데, 한 점에 몰아 놓으면 잃는 비율이 시각에 따라 맞지 않습니다. 거울 자리에서 더 먼 쪽으로 찬 점을 $2he^{-hz}$의 빽빽함으로 늘어놓으면 모든 시각에서 꼭 맞습니다. 찬 점의 몫을 다 더하면 $2$입니다. 뜨거운 거울상 하나를 지우고 하나가 더 찬 셈이라 길게 보면 디리클레 조건처럼 보입니다.

이 빽빽함은 처음 온도를 음수 쪽으로 늘이는 미분방정식에서 나옵니다. $u' - hu$가 홀함수가 되게 늘이면 $x = 0$에서 그 값이 $0$입니다.

:::figure{name="robin-condition-on-a-half-line" alt="처음 온도가 1인 막대의 시각 1의 온도 곡선. 위의 단열된 끝의 해와 아래의 점선 곡선 사이에 있고, x가 0인 곳에서의 접선은 막대 밖의 점 −1/h에서 가로축과 만난다."}
처음 온도가 $f = 1$인 (3)의 해 $u_h$와 (4)의 $u_+$, $u_-$입니다. 끝의 조건 $\partial_1u = hu$는 $x = 0$에서의 접선이 점 $(-\frac{1}{h}, 0)$을 지난다는 말입니다. $h$를 줄이면 $u_h$가 $u_+$로, 키우면 $u_-$로 다가갑니다. $h$를 그대로 두고 시각 $t$만 키워도 끝의 온도는 $0$ 쪽으로 내려갑니다.
:::

## 증명

:::idea
$f$를 음수 쪽으로 알맞게 늘인 함수 $F$의 열핵 적분을 해로 잡는다. 늘이는 법은 일계 선형 방정식 하나로 정해지고, 그 덕분에 끝의 조건이 $\int_0^\infty$ 안의 완전한 도함수가 된다. 유일성은 끝에서 최대인 점이 있으면 기울기가 양수라는 것과 최대 원리로 얻는다. 나머지 어림은 모두 핵의 셋째 항의 크기를 재는 것이다.
:::

:::hint[1단계: 늘이기]
$J(y) = \int_0^y e^{-h(y - z)}f(z)\,dz$로 두면 $J' = f - hJ$이다. $y > 0$에서 $F(-y) = f(y) - 2hJ(y)$로 늘이고, $F$의 열핵 적분이 끝의 조건을 만족하는지 계산하라.
:::

:::hint[2단계: 핵으로 모으기]
$m(z) = \int_0^\infty e^{-h\zeta}\mathsf{K}_{4\pi t}(x + z + \zeta)\,d\zeta$로 두고 $(mJ)'$을 계산하라.
:::

:::hint[3단계: 어림]
셋째 항의 피적분함수에서 $\mathsf{K}_{4\pi t}(x + y + z) < \mathsf{K}_{4\pi t}(x + y)$이다. (4)는 $|f| \le \lVert f \rVert$이므로 핵의 차를 $y$로 적분한 값만 재면 된다.
:::

:::proof
$t > 0$을 고정한 곳에서는 $\mathsf{K} = \mathsf{K}_{4\pi t}$로 쓴다. $\mathsf{K}'(r) = -\frac{r}{2t}\mathsf{K}(r)$이다.

**1의 (iii)의 증명.** $T > 0$을 고정하고 $v \le B$인 $B \ge 0$을 잡는다. $q(x, t) = (x - 1)^2 + 2t$는 $q \ge 0$이고 열방정식의 해이며 $\partial_1q(0, t) = -2$이다. $\eta > 0$이라 하고 $z = v - M - \eta q$로 두자. $R > 1$을 $\eta(R - 1)^2 \ge B$가 되게 잡는다. [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (1)의 (i)에 의해 $[0, R] \times [0, T]$에서 $z$의 최댓값을 $t = 0$이거나 $x = 0$이거나 $x = R$인 점 $p$에서 얻는다. $z(p) > 0$이라 하자. $t = 0$에서 $z \le 0$이고 $x = R$에서 $z \le B - \eta q \le 0$이므로 $p = (0, t_0)$, $t_0 > 0$이다. 그러면 $v(0, t_0) > M \ge 0$이므로 $\partial_1v(0, t_0) \ge hv(0, t_0) > 0$이고, $z$의 $x$에 대한 오른쪽 미분계수는 $2\eta$보다 크다. $x > 0$이 작을 때 $z(x, t_0) > z(p)$가 되어 모순이다. 따라서 $[0, R] \times [0, T]$에서 $v \le M + \eta q$이다. $R$은 얼마든지 크게 잡을 수 있으므로 이 부등식은 $0 \le t \le T$인 모든 점에서 성립하고, $\eta \to 0$으로 보내면 $v \le M$이다.

**1의 유일성.** 두 유계 해의 차 $w$와 $-w$는 (iii)의 가정을 $M = 0$으로 만족하므로 $w = 0$이다.

**1의 존재.** $y \ge 0$에서
$$
J(y) = \int_0^y e^{-h(y - z)}f(z)\,dz
$$
로 둔다. $J$는 연속미분가능하고 $J(0) = 0$, $J' = f - hJ$이며([[first-order-linear-equation|1계 선형 방정식과 적분인자]]), $|J| \le \lVert f \rVert\int_0^\infty e^{-hr}\,dr = \frac{\lVert f \rVert}{h}$이다. $y \ge 0$에서
$$
\begin{aligned}
F(y) &= f(y), \\
F(-y) &= f(y) - 2hJ(y)
\end{aligned}
$$
로 $F : \mathbb{R} \to \mathbb{R}$를 정한다. $J(0) = 0$이므로 $y = 0$에서 두 식이 같고 $F$는 연속이며 $|F| \le 3\lVert f \rVert$이다. $F$의 열핵 적분을 $u$라 하면, [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (1), (2), (4)에 의해 $u$는 $\mathbb{R} \times [0, \infty)$에서 연속이고 유계이며 $t > 0$에서 매끄러운 해이고 $x \ge 0$에서 $u(x, 0) = f(x)$이다.

끝의 조건을 확인한다. 같은 항목의 (1)에 의해 적분 안에서 미분할 수 있고, $\mathsf{K}$가 짝함수이므로
$$
\begin{aligned}
&\partial_1u(0, t) = \int_{-\infty}^\infty \frac{y}{2t}\mathsf{K}(y)F(y)\,dy \\
&\ = \int_0^\infty \frac{y}{2t}\mathsf{K}(y) \\
&\qquad \cdot \bigl(F(y) - F(-y)\bigr)\,dy \\
&\ = 2h\int_0^\infty \frac{y}{2t}\mathsf{K}(y)J(y)\,dy, \\
&u(0, t) \\
&\ = 2\int_0^\infty \mathsf{K}(y)\bigl(f(y) - hJ(y)\bigr)\,dy
\end{aligned}
$$
이다. $f - hJ = J'$이고 $\frac{y}{2t}\mathsf{K}(y) = -\mathsf{K}'(y)$이므로
$$
\begin{aligned}
&\partial_1u(0, t) - hu(0, t) \\
&\quad = -2h\int_0^\infty (\mathsf{K}J)'(y)\,dy
\end{aligned}
$$
이다. $J(0) = 0$이고 $J$가 유계이며 $y \to \infty$일 때 $\mathsf{K}(y) \to 0$이므로 오른쪽은 $0$이다([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]을 $[0, N]$에 쓰고 $N \to \infty$). 따라서 $u$는 유계 해이다.

*핵의 식.* $x \ge 0$, $t > 0$을 고정하고 $z \ge 0$에서
$$
\begin{aligned}
m(z) &= \int_0^\infty e^{-h\zeta}\,\mathsf{K}(x + z + \zeta)\,d\zeta \\
&= e^{hz}\int_z^\infty e^{-hr}\,\mathsf{K}(x + r)\,dr
\end{aligned}
$$
로 둔다. $m$은 연속미분가능하고 $m'(z) = hm(z) - \mathsf{K}(x + z)$이며, $0 < m(z) \le \int_z^\infty \mathsf{K}(x + r)\,dr$이므로 $z \to \infty$이면 $m(z) \to 0$이다. 그러므로
$$
\begin{aligned}
(mJ)' &= hmJ - \mathsf{K}(x + \cdot)J \\
&\quad + mf - hmJ \\
&= mf - \mathsf{K}(x + \cdot)J
\end{aligned}
$$
이고, $J(0) = 0$이며 $mJ$는 $\infty$에서 $0$으로 가므로
$$
\begin{aligned}
&\int_0^\infty \mathsf{K}(x + y)J(y)\,dy \\
&\quad = \int_0^\infty m(y)f(y)\,dy
\end{aligned}
$$
이다. 왼쪽은 $J$가 유계여서, 오른쪽은 $0 < m(y) \le \frac{1}{2}\operatorname{erfc}\bigl(\frac{x + y}{2\sqrt{t}}\bigr)$이고 $f$가 유계여서 절대수렴한다. 따라서
$$
\begin{aligned}
u(x, t) &= \int_0^\infty \mathsf{K}(x - y)f(y)\,dy \\
&\quad + \int_0^\infty \mathsf{K}(x + y) \\
&\qquad \cdot \bigl(f(y) - 2hJ(y)\bigr)\,dy \\
&= \int_0^\infty \bigl(\mathsf{K}(x - y) + \mathsf{K}(x + y) \\
&\qquad - 2hm(y)\bigr)f(y)\,dy
\end{aligned}
$$
이고 괄호 안은 $R_h(x, y, t)$이다.

**1의 (ii)의 증명.** $r = x + y$로 쓰면
$$
\begin{aligned}
&\frac{(r + z)^2}{4t} + hz \\
&\quad = \frac{(r + z + 2ht)^2}{4t} - hr - h^2t
\end{aligned}
$$
이므로 왼쪽은 $2he^{hr + h^2t}\int_{r + 2ht}^\infty \mathsf{K}(\rho)\,d\rho$이다. $\int_c^\infty \mathsf{K} = \frac{1}{2}\operatorname{erfc}\bigl(\frac{c}{2\sqrt{t}}\bigr)$에 $c = r + 2ht$를 넣으면 된다.

**2의 증명.** $r = x + y \ge 0$이고 $z > 0$이면 $0 < \mathsf{K}(r + z) < \mathsf{K}(r)$이므로
$$
\begin{aligned}
0 &< 2h\int_0^\infty e^{-hz}\,\mathsf{K}(r + z)\,dz \\
&< 2\mathsf{K}(r)
\end{aligned}
$$
이다. 이것이 두 부등식이다. $x, y \ge 0$이면 $\mathsf{K}(x - y) \ge \mathsf{K}(x + y)$이므로 $R_h > 0$이다. $z = \frac{\zeta}{h}$로 바꾸면 셋째 항은 $2\int_0^\infty e^{-\zeta}\,\mathsf{K}\bigl(r + \frac{\zeta}{h}\bigr)\,d\zeta$이고, $h$가 커지면 모든 $\zeta > 0$에서 피적분함수가 커지므로 적분도 커진다. 따라서 $R_h$는 순감소한다.

**3의 증명.** $\int_0^\infty (\mathsf{K}(x - y) + \mathsf{K}(x + y))\,dy = \int_{-\infty}^\infty \mathsf{K} = 1$이다. $m' = hm - \mathsf{K}(x + \cdot)$을 $[0, \infty)$에서 적분하면
$$
\begin{aligned}
2h\int_0^\infty m &= 2\int_0^\infty \mathsf{K}(x + y)\,dy \\
&\quad - 2m(0) \\
&= \operatorname{erfc}\Bigl(\frac{x}{2\sqrt{t}}\Bigr) - 2m(0)
\end{aligned}
$$
이고, (1)의 (ii)에서 $y = 0$으로 두면 $2m(0) = e^{hx + h^2t}\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}} + h\sqrt{t}\bigr)$이다. $1$에서 빼면 적은 식이다. $R_h > 0$이므로 이 값은 양수이고, $m > 0$이므로 $1$보다 작다. $|u| \le \lVert f \rVert\int_0^\infty R_h\,dy \le \lVert f \rVert$이다. $x = 0$인 경우의 두 부등식은 오차함수와 계단 자료의 (2)에 $z = h\sqrt{t}$를 넣고 $e^{h^2t}$을 곱한 것이다.

**4의 증명.** $\int_0^\infty (\mathsf{K}(x - y) + \mathsf{K}(x + y) - R_h)\,dy = 2h\int_0^\infty m$이다. $2m(y) \le \operatorname{erfc}\bigl(\frac{x + y}{2\sqrt{t}}\bigr) \le \operatorname{erfc}\bigl(\frac{y}{2\sqrt{t}}\bigr)$이고, [[constant-flux-and-contact-temperature|정해진 열류와 접촉 온도]]의 (1)의 $w$에 대하여 $\partial_1w = -\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr)$, $w(0, t) = 2\sqrt{t/\pi}$이며 $x \to \infty$이면 $w(x, t) \to 0$이므로
$$
\begin{aligned}
2h\int_0^\infty m &\le h\int_0^\infty \operatorname{erfc}\Bigl(\frac{y}{2\sqrt{t}}\Bigr)\,dy \\
&= 2h\sqrt{\frac{t}{\pi}}
\end{aligned}
$$
이다. 이것에 $\lVert f \rVert$를 곱하면 첫 부등식이다.

다음으로 $\int_0^\infty (\mathsf{K}(x - y) - \mathsf{K}(x + y))\,dy = \operatorname{erf}\bigl(\frac{x}{2\sqrt{t}}\bigr)$이므로 (3)에 의해
$$
\begin{aligned}
&\int_0^\infty \bigl(R_h - \mathsf{K}(x - y) + \mathsf{K}(x + y)\bigr)\,dy \\
&\quad = e^{hx + h^2t}\operatorname{erfc}(z_0), \\
&z_0 = \frac{x}{2\sqrt{t}} + h\sqrt{t}
\end{aligned}
$$
이다. $z_0^2 = \frac{x^2}{4t} + hx + h^2t$이고 $\operatorname{erfc}z_0 < \frac{e^{-z_0^2}}{z_0\sqrt{\pi}}$이므로 이 값은 $\frac{1}{z_0\sqrt{\pi}} \le \frac{1}{h\sqrt{\pi t}}$보다 작다. (2)에 의해 왼쪽의 피적분함수는 양수이므로 둘째 부등식을 얻는다. $u_\pm$에 관한 말은 반직선 위의 열방정식의 (2), (3)이다.

**5의 증명.** $\partial_tv = \beta^2v = \partial_1\partial_1v$이고 $\partial_1v = -\beta v$이다.
:::

## 예시와 반례

:::example[바람이 불 때와 바람이 없을 때]
처음 온도가 $1$인 막대의 끝의 온도는 $h^2t$만으로 정해집니다. (3)의 식에 수를 넣으면 다음과 같습니다.

| $h^2t$ | $u(0, t)$ | $\frac{1}{h\sqrt{\pi t}}$ |
|---|---|---|
| $0.01$ | $0.8965$ | $5.642$ |
| $1$ | $0.4276$ | $0.5642$ |
| $4$ | $0.2554$ | $0.2821$ |
| $100$ | $0.0561$ | $0.0564$ |

바람이 불어 $h$가 두 배가 되면 같은 온도에 이르는 시간이 $\frac{1}{4}$이 됩니다. $h^2t$가 크면 (3)의 상한이 거의 맞습니다.
:::

:::example[처음 온도가 1 인 막대의 해를 직접 확인하기]
$E = e^{hx + h^2t}\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}} + h\sqrt{t}\bigr)$로 쓰면 $u = \operatorname{erf}\bigl(\frac{x}{2\sqrt{t}}\bigr) + E$입니다. $\partial_1E = hE - \frac{1}{\sqrt{\pi t}}e^{-x^2/(4t)}$이고 $\partial_1\operatorname{erf}\bigl(\frac{x}{2\sqrt{t}}\bigr) = \frac{1}{\sqrt{\pi t}}e^{-x^2/(4t)}$이므로 $\partial_1u = hE$입니다. $x = 0$에서 $u = E$이므로 끝의 조건이 맞습니다. 같은 식을 [[laplace-transform-method|라플라스 변환법]]의 예에서는 영상 없이 얻습니다.

이 계산에서 하나가 더 보입니다. $\partial_1u = hE > 0$이므로 온도는 안으로 갈수록 높습니다.
:::

:::example[두 극한의 크기]
$\lVert f \rVert = 1$이라 합시다. $t = 1$이고 $h = 0.01$이면 로뱅 해와 단열된 끝의 해의 차는 어디서나 $0.0113$ 이하입니다. $h = 100$이면 로뱅 해와 $u_-$의 차가 $0.0057$ 이하입니다. 그러나 $h$가 아무리 작아도 $t$가 $\frac{1}{h^2}$보다 크면 첫 어림은 쓸모가 없고, $h$가 아무리 커도 $t$가 $\frac{1}{h^2}$보다 작으면 둘째 어림이 거의 쓸모가 없습니다. 짧은 시간에는 단열된 것 같고 긴 시간에는 $0$으로 묶인 것 같습니다.
:::

:::counterexample[부호를 바꾼 조건]
$h$가 음수이면 (1)의 (iii)이 성립하지 않습니다. (5)의 $v = e^{-\beta x + \beta^2t}$는 처음에 $1$ 이하이고 끝에서 온도에 비례해 열을 받아들입니다. 받은 열이 온도를 올리고 오른 온도가 다시 열을 부르므로 한없이 커집니다. 왼쪽 끝의 조건 $\partial_1u = hu$에서 $h > 0$이 열을 잃는 쪽이라는 것을 부호마다 확인해야 합니다. 오른쪽 끝에서는 부호가 반대입니다.
:::

:::counterexample[비교에서 M 이 음수이면]
(1)의 (iii)의 $M \ge 0$은 뺄 수 없습니다. 처음 온도가 $-1$인 막대의 해는 (3)의 해에 $-1$을 곱한 것이고, 끝의 조건을 등식으로 만족하며 처음에 $M = -1$ 이하입니다. 그러나 $t > 0$에서 끝의 온도는 $-e^{h^2t}\operatorname{erfc}(h\sqrt{t}) > -1$입니다. 공기의 온도 $0$이 막대보다 높으므로 막대가 데워진 것입니다.
:::

## 확인 질문

:::check[공기의 온도가 0 이 아니라 상수 c 이면 해를 어떻게 얻는가?]
끝의 조건은 $\partial_1u(0, t) = h(u(0, t) - c)$입니다. $u - c$는 공기의 온도가 $0$인 문제를 처음 온도 $f - c$로 풉니다. 그래서 $u(x, t) = c + \int_0^\infty R_h(x, y, t)(f(y) - c)\,dy$입니다.
:::

:::check[핵 R_h 는 x 와 y 를 바꾸어도 같은가?]
같습니다. 첫 항은 $x - y$의 짝함수이고 나머지는 $x + y$만의 함수입니다. $y$에 놓은 열이 $x$의 온도를 올리는 만큼 $x$에 놓은 열이 $y$의 온도를 올립니다.
:::

:::check[h 를 0 으로 두면 (1)의 핵은 무엇이 되는가?]
셋째 항이 $0$이 되어 노이만 핵 $\mathsf{K}_{4\pi t}(x - y) + \mathsf{K}_{4\pi t}(x + y)$입니다. (3)의 적분은 $\operatorname{erf} + \operatorname{erfc} = 1$이 되고, 열을 잃지 않는다는 것과 맞습니다.
:::
