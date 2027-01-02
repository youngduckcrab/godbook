---
title: 슈나켄베르크 모형의 튜링 분기
title_en: Turing Bifurcation in the Schnakenberg System
aliases: [슈나켄베르크 모형의 무늬, 튜링 무늬의 분기, 무늬가 갈라지는 방향, Turing pattern in the Schnakenberg model, supercritical and subcritical Turing bifurcation, branch of patterned steady states]
kind: theorem
field: mathematical-biology
msc: ["35B36", "35B32", "35K57", "92C15"]
level: grad
summary: 슈나켄베르크 모형에서 둘째 성분의 확산계수를 키우면 정해진 문턱에서 고른 상태로부터 코사인 꼴의 정상 무늬가 갈라져 나온다. 문턱과 무늬의 파장, 무늬가 문턱의 어느 쪽에 생기는지와 진폭을 모두 식으로 구한다. 방향은 두 공급량의 비만으로 정해진다.
requires: [classical-reaction-diffusion-systems, turing-instability-criterion, bifurcation-of-steady-states-by-shooting, reaction-diffusion-equation, convex-function, intermediate-value-theorem, nonlinear-turing-instability]
proof: full
sources:
  - ref: gambino-lupo-sammartino-schnakenberg
    loc: "1절 식 (1.1)–(1.2) (pp.1–2), 2절 식 (2.1) (p.3), (2.3), (2.4) (p.4), (2.6) (p.7), 2.1절 (pp.9–11)"
    checked: original
    note: "출처의 모형은 교차확산이 있는 이차원 영역의 것이고, 여기서는 교차확산이 0 인 일차원의 경우를 다룬다. 출처에서 본 것은 평형점, 불안정의 조건과 문턱, 진폭의 방정식과 그 계수의 부호로 나눈 두 경우이다. (2.4)에서 교차확산의 계수를 0 으로 두면 (1)의 d_c 가 된다. 아임계인 경우에 문턱보다 작은 d 에서도 무늬가 남는다는 이력 현상(pp.10–11)은 예시 '문턱에 이르기 전에 있는 무늬'와 같은 현상이다. 출처의 진폭 방정식은 형식적인 전개이므로 증명에 쓰지 않았다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
  - ref: krause-et-al-turing-systems
    loc: "2절 (a)의 끝, p.5"
    checked: original
    note: "문턱 가까이에서는 진폭의 방정식으로 분기가 초임계인지 아임계인지를 가르고, 초임계이면 작은 진폭의 가지가 갈퀴 분기처럼 균일한 평형점에서 나온다고 적는다. (3)과 (4)에서 δ₂ 의 부호로 나누는 두 경우에 해당한다. 출처는 계산 없이 설명하고 다른 문헌을 가리킨다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a \ge 0$, $b > 0$이고 $b - a < (a + b)^3$이라 하자. $d > 0$이고 $[0, \ell]$에서 노이만 조건을 준 [[classical-reaction-diffusion-systems|슈나켄베르크 모형]]
$$
\begin{aligned}
\partial_tu_1 &= \partial_x\partial_xu_1 + a - u_1 + u_1^2u_2, \\
\partial_tu_2 &= d\,\partial_x\partial_xu_2 + b - u_1^2u_2
\end{aligned}
$$
를 본다. $S = a + b$로 쓰면 평형점은 $q = (S, b/S^2)$ 하나이고, $J$는 $q$에서의 야코비 행렬이다. 위의 조건은 $\operatorname{tr} J < 0$과 같고 $\det J = S^2$이다. 또
$$
\omega = \sqrt{\frac{2b}{a + b}}
$$
로 둔다. $0 < \omega \le \sqrt{2}$이고, $\omega > 1$인 것은 $b > a$인 것과 같다. 다음이 성립한다.

1. (**문턱**) $b \le a$이면 어떤 $d$에서도 $(J, \operatorname{diag}(1, d))$에 [[turing-instability-criterion|튜링 불안정성]]이 없다. $b > a$이면 튜링 불안정성이 있는 것은 정확히
   $$
   d > d_c = \frac{S^2}{(\omega - 1)^2}
   $$
   일 때이다. $\rho_* = \omega - 1$이라 하면 모든 실수 $\rho$에서
   $$
   \begin{aligned}
   &\det(J - \rho\operatorname{diag}(1, d_c)) \\
   &\quad = d_c(\rho - \rho_*)^2
   \end{aligned}
   $$
   이다.
2. (**무늬가 갈라진다**) $b > a$이고 $N \ge 1$이 정수이며 $\ell = N\pi/\sqrt{\rho_*}$라 하자.
   $$
   v_0 = \Bigl(1,\ -\frac{\omega(\omega - 1)}{S^2}\Bigr)
   $$
   로 둔다. $s_0 > 0$과 $(-s_0, s_0)$에서 연속미분가능한 함수 $d(s)$가 있어 $d(0) = d_c$이고, $0 < |s| < s_0$마다 확산계수가 $d(s)$일 때의 상수가 아닌 [[reaction-diffusion-equation|정상해]] $U_s$가 있으며, $s \to 0$일 때 $x \in [0, \ell]$에서 고르게
   $$
   \begin{aligned}
   &U_s(x) = q \\
   &\quad + s\bigl(v_0\cos(\sqrt{\rho_*}\,x) + o(1)\bigr)
   \end{aligned}
   $$
   이다. $(q, d_c)$ 가까이에 있는 정상해와 확산계수의 쌍 $(U, d)$ 가운데 $U \ne q$인 것은 $(U_s, d(s))$뿐이고 $s$가 다르면 정상해가 다르다.
3. (**방향과 진폭**) (2)에서 $d(s) = d_c + \delta_2s^2 + o(s^2)$이고
   $$
   \begin{aligned}
   \delta_2 &= -\frac{P(\omega)}{36(\omega - 1)^4}, \\
   P(\omega) &= 18\omega^3 - 30\omega^2 \\
   &\quad - 19\omega + 33
   \end{aligned}
   $$
   이다. $\delta_2 \ne 0$이면 $(q, d_c)$ 가까이에서, $d_c$에 충분히 가까운 $d$마다 $(d - d_c)\delta_2 > 0$이면 상수가 아닌 정상해가 정확히 둘이고 그 밖에는 없다. 그 둘은
   $$
   s = \pm\sqrt{\frac{d - d_c}{\delta_2}}\,(1 + o(1))
   $$
   에 해당한다.
4. (**방향을 정하는 비**) $1 < \omega < \sqrt{2}$에서 $P(\omega) = 0$인 $\omega$는 하나이고, 그것을 $\omega_0$이라 하면 $\omega_0 \approx 1.08791$이다. $1 < \omega < \omega_0$이면 $\delta_2 < 0$이고 $\omega_0 < \omega \le \sqrt{2}$이면 $\delta_2 > 0$이다. 곧 $b > a$일 때 $\delta_2$의 부호는 비 $\frac{b}{a + b}$가 $\frac{\omega_0^2}{2} \approx 0.59177$보다 작은지 큰지로 정해진다.
:::

:::english
Let $a \ge 0$, $b > 0$ and $b - a < (a + b)^3$. For $d > 0$ consider the Schnakenberg model $\partial_tu_1 = \partial_x\partial_xu_1 + a - u_1 + u_1^2u_2$, $\partial_tu_2 = d\,\partial_x\partial_xu_2 + b - u_1^2u_2$ on $[0, \ell]$ with Neumann conditions. With $S = a + b$ the only equilibrium is $q = (S, b/S^2)$; let $J$ be the Jacobian matrix at $q$. The condition above is equivalent to $\operatorname{tr} J < 0$, and $\det J = S^2$. Put $\omega = \sqrt{2b/(a + b)}$. Then $0 < \omega \le \sqrt{2}$, and $\omega > 1$ is equivalent to $b > a$. The following hold.

1. (**Threshold**) If $b \le a$, there is no Turing instability for $(J, \operatorname{diag}(1, d))$ for any $d$. If $b > a$, there is Turing instability exactly when $d > d_c = \frac{S^2}{(\omega - 1)^2}$. With $\rho_* = \omega - 1$, $\det(J - \rho\operatorname{diag}(1, d_c)) = d_c(\rho - \rho_*)^2$ for all real $\rho$.
2. (**Patterns branch off**) Let $b > a$, $N \ge 1$ an integer and $\ell = N\pi/\sqrt{\rho_*}$, and put $v_0 = (1, -\frac{\omega(\omega - 1)}{S^2})$. There are $s_0 > 0$ and a continuously differentiable function $d(s)$ on $(-s_0, s_0)$ with $d(0) = d_c$, and for $0 < |s| < s_0$ a nonconstant steady state $U_s$ for the diffusion coefficient $d(s)$, such that $U_s(x) = q + s(v_0\cos(\sqrt{\rho_*}\,x) + o(1))$ uniformly in $x \in [0, \ell]$ as $s \to 0$. Among the pairs $(U, d)$ of a steady state and a diffusion coefficient near $(q, d_c)$, those with $U \ne q$ are exactly the $(U_s, d(s))$, and different $s$ give different steady states.
3. (**Direction and amplitude**) In (2), $d(s) = d_c + \delta_2s^2 + o(s^2)$ with $\delta_2 = -\frac{P(\omega)}{36(\omega - 1)^4}$, $P(\omega) = 18\omega^3 - 30\omega^2 - 19\omega + 33$. If $\delta_2 \ne 0$, then near $(q, d_c)$, for each $d$ close enough to $d_c$, there are exactly two nonconstant steady states if $(d - d_c)\delta_2 > 0$ and none otherwise. The two correspond to $s = \pm\sqrt{(d - d_c)/\delta_2}\,(1 + o(1))$.
4. (**The ratio that decides the direction**) There is exactly one $\omega$ with $1 < \omega < \sqrt{2}$ and $P(\omega) = 0$; calling it $\omega_0$, $\omega_0 \approx 1.08791$. If $1 < \omega < \omega_0$ then $\delta_2 < 0$, and if $\omega_0 < \omega \le \sqrt{2}$ then $\delta_2 > 0$. Thus, for $b > a$, the sign of $\delta_2$ is decided by whether the ratio $\frac{b}{a + b}$ is smaller or larger than $\frac{\omega_0^2}{2} \approx 0.59177$.
:::

## 직관

첫째 성분은 스스로를 늘리고, 둘째 성분은 그 재료입니다. 첫째 성분이 조금 많은 곳에서는 더 늘어나면서 재료를 빨아들입니다. 재료가 아주 빨리 퍼지면 먼 곳의 재료까지 끌려와 그곳은 계속 자라고, 그 옆은 재료를 빼앗겨 자라지 못합니다. 봉우리와 골이 번갈아 생깁니다.

재료가 얼마나 빨라야 할까요? 그 값이 $d_c$입니다. $d_c$를 막 넘으면 자랄 수 있는 물결은 파장이 $2\pi/\sqrt{\rho_*}$에 가까운 것뿐입니다. 식을 보면 문턱에서의 파장은 두 공급량의 비 $\omega$만으로 정해지고, 전체 공급량 $S$는 문턱의 높이와 둘째 성분의 진폭에 들어갑니다.

갈라진 무늬가 문턱의 어느 쪽에 있는지는 짐작하기 어렵습니다. $\delta_2 > 0$이면 무늬는 문턱을 넘은 뒤에 작은 크기에서 시작합니다. $\delta_2 < 0$이면 무늬를 가진 정상해가 문턱에 이르기 전, 선형화한 방정식에서 모든 물결이 줄어들 때 이미 있습니다. 이 모형에서는 두 경우가 모두 일어납니다.

:::figure{name="turing-bifurcation-in-the-schnakenberg-system" alt="위 그림은 ρ에 따른 행렬식의 포물선이고 ρ가 ρ* 근처일 때 조금 음수이다. 아래 그림은 확산계수의 비가 1인 곳에서 오른쪽으로 벌어지는 무늬의 진폭의 곡선이다. 비가 1.06인 세로선이 이 곡선과 위아래 두 점에서 만난다."}
$S = a + b = 1$이고 $N = 1$일 때입니다. $d/d_c$가 $1$을 넘으면 행렬식이 음수인 $\rho$가 생기고, 그런 $\rho$의 물결이 자랍니다. 아래의 실선은 정상해를 수치로 구해 첫 성분의 $\cos(\sqrt{\rho_*}\,x)$의 계수를 적은 것이고, 점선은 (3)의 첫 어림 $d = d_c + \delta_2s^2$입니다. 공급량의 비를 $0.55$로 내리면 $\delta_2 < 0$이 되어 가지가 문턱 앞쪽으로 갈라집니다. 이때 위아래 끝에 보이는 선은 문턱에서 멀리 떨어진 정상해로, (3)이 말하는 범위 밖에 있습니다.
:::

## 증명

:::idea
평형점에서의 행렬을 $\omega$와 $S$로 적으면 문턱의 모든 양이 간단해진다. 나머지는 쏘기로 얻은 분기 정리에 넣는 일이다. 연립일차방정식 둘을 풀고 다항식 하나의 부호를 본다.
:::

:::hint
$\frac{b - a}{a + b} = \omega^2 - 1$이고 $\frac{2b}{a + b} = \omega^2$이다.
:::

:::hint
$P$는 $\omega > \frac{5}{9}$에서 볼록이다. 구간의 두 끝에서의 부호를 본다.
:::

:::proof
자주 쓰는 반응확산 연립방정식의 (3)의 (i)에 의해
$$
J = \begin{pmatrix} \omega^2 - 1 & S^2 \\ -\omega^2 & -S^2 \end{pmatrix}
$$
이고 $\det J = S^2$이다.

**1의 증명.** $b \le a$이면 $J$의 두 대각성분이 $0$ 이하이므로 튜링 불안정성의 판정의 (4)의 (iii)이 첫 말이다. $b > a$이면 $\omega > 1$이고 같은 항목의 (4)의 (i)에 의해 문턱은
$$
\Bigl(\frac{S + \omega S}{\omega^2 - 1}\Bigr)^2 = \frac{S^2}{(\omega - 1)^2} = d_c
$$
이다. $d = d_c$이면 그 항목의 (2)의 (ii)의 경우이므로 행렬식은 양수인 중근을 갖는 $d_c(\rho - \rho_*)^2$이고, $d_c\rho_*^2 = \det J = S^2$에서 $\rho_* = S/\sqrt{d_c} = \omega - 1$이다. 두 다항식이 같으므로 이 등식은 모든 실수 $\rho$에서 성립한다.

**2의 증명.** $w = U - q$로 두고 [[bifurcation-of-steady-states-by-shooting|쏘기로 보는 정상해의 분기]]의 (6)을 $\mathcal{D}(d) = \operatorname{diag}(1, d)$, $\mathcal{G}(w, d) = f(q + w)$, $\lambda_0 = d_c$에 쓴다($f$는 반응항). $f$가 다항식이므로 몇 번이든 연속미분가능하고 $d_c > 0$ 가까이에서 $\mathcal{D}(d)$는 가역이다. 그 항목의 (2)의 가정을 확인하자. 그 항목의 $q$는 여기서 $\sqrt{\rho_*} = N\pi/\ell$이다.

(가) $(j\pi/\ell)^2 = \frac{j^2}{N^2}\rho_*$가 $\rho_*$와 같은 것은 $j = N$일 때뿐이므로, (1)에 의해 $j \ne N$인 $j \ge 0$에서 행렬은 가역이다. $j = N$일 때
$$
\begin{aligned}
&J - \rho_*\operatorname{diag}(1, d_c) \\
&\ = \begin{pmatrix} \omega(\omega - 1) & S^2 \\ -\omega^2 & -\frac{\omega S^2}{\omega - 1} \end{pmatrix}
\end{aligned}
$$
이다($\rho_*d_c = \frac{S^2}{\omega - 1}$). 영행렬이 아니고 행렬식이 $0$이므로 핵은 일차원이고 $v_0$이 생성한다. 왼쪽 핵의 벡터는 $\hat{W} = \bigl(1, \frac{\omega - 1}{\omega}\bigr)$이다.

(나) $D_w\mathcal{G}(0, d) = J$는 $d$에 따르지 않고 $\mathcal{D}'(d) = \operatorname{diag}(0, 1)$이므로
$$
\begin{aligned}
\hat{d}_0 &= -\rho_*\hat{W}_2v_{0,2} \\
&= (\omega - 1)\cdot\frac{\omega - 1}{\omega}\cdot\frac{\omega(\omega - 1)}{S^2} \\
&= \frac{(\omega - 1)^3}{S^2} > 0
\end{aligned}
$$
이다. $B(d) = \mathcal{D}(d)^{-1}J$라 하자. $W_0 = \mathcal{D}(d_c)\hat{W}$는 $B(d_c) - \rho_*I$의 왼쪽 핵의 벡터이고, $\mathcal{D}(d)(B(d) - \rho_*I) = J - \rho_*\mathcal{D}(d)$를 $d$로 미분해 $v_0$에 쓰면 $(B(d_c) - \rho_*I)v_0 = 0$이므로 $W_0 \cdot B'(d_c)v_0 = \hat{d}_0 \ne 0$이다. 따라서 (나)가 성립하고, 그 항목의 (2)가 결론을 준다. $s \ne 0$이 작으면 $U_s(0)$과 $U_s(\ell/N)$의 첫 성분의 차는 $2s(1 + o(1))$이므로, $s_0$을 줄이면 $U_s$는 상수가 아니다.

**3의 증명.** $f(q + w)$의 둘째 차수의 항은 $(g_2, -g_2)$, 셋째 차수의 항은 $(w_1^2w_2, -w_1^2w_2)$이고
$$
\begin{gathered}
g_2 = \frac{b}{S^2}w_1^2 + 2Sw_1w_2, \\
\frac{b}{S^2} = \frac{\omega^2}{2S}
\end{gathered}
$$
이다. $y, z \in \mathbb{R}^2$에 대하여 $\beta(y, z) = \frac{\omega^2}{2S}y_1z_1 + S(y_1z_2 + y_2z_1)$로 두면 $\hat{Q}(y, z) = \beta(y, z)(1, -1)$이다. $\gamma = \omega(3\omega - 4)$로 쓰면
$$
\begin{aligned}
\beta(v_0, v_0) &= \frac{\omega^2}{2S} - \frac{2\omega(\omega - 1)}{S} \\
&= -\frac{\gamma}{2S}
\end{aligned}
$$
이다. 따라서 풀어야 할 두 방정식의 오른쪽은 모두 $\frac{\gamma}{4S}(1, -1)$이다. 첫째 방정식 $Jy_0 = \frac{\gamma}{4S}(1, -1)$의 해는
$$
y_0 = \Bigl(0,\ \frac{\gamma}{4S^3}\Bigr)
$$
이다. 둘째 방정식의 행렬은
$$
\begin{aligned}
&J - 4\rho_*\operatorname{diag}(1, d_c) \\
&\ = \begin{pmatrix} (\omega - 1)(\omega - 3) & S^2 \\ -\omega^2 & -\frac{(\omega + 3)S^2}{\omega - 1} \end{pmatrix}
\end{aligned}
$$
이고 해는
$$
y_2 = \frac{\gamma}{36S^3}\Bigl(-\frac{4S^2}{\omega - 1},\ 4\omega - 3\Bigr)
$$
이다. 실제로 첫 줄은 $\frac{\gamma}{36S}\bigl(-4(\omega - 3) + 4\omega - 3\bigr) = \frac{9\gamma}{36S}$이고, 둘째 줄은
$$
\begin{aligned}
&\frac{\gamma}{36S}\cdot\frac{4\omega^2 - (\omega + 3)(4\omega - 3)}{\omega - 1} \\
&\ = \frac{\gamma}{36S}\cdot\frac{-9\omega + 9}{\omega - 1} = -\frac{9\gamma}{36S}
\end{aligned}
$$
이다. 이제
$$
\begin{aligned}
2\beta(v_0, y_0) &= \frac{\gamma}{2S^2}, \\
\beta(v_0, y_2) &= \frac{\omega(2 - \omega)}{2S}y_{2,1} + Sy_{2,2} \\
&= \frac{\gamma}{36S^2}\Bigl(4\omega - 3 \\
&\qquad - \frac{2\omega(2 - \omega)}{\omega - 1}\Bigr), \\
\tfrac{3}{4}v_{0,1}^2v_{0,2} &= -\frac{3\omega(\omega - 1)}{4S^2}
\end{aligned}
$$
이다. 세 수의 합을 $\Sigma$라 하자. $\frac{36S^2(\omega - 1)}{\omega}$을 곱하면
$$
\begin{aligned}
&18(3\omega - 4)(\omega - 1) \\
&\quad + (3\omega - 4)(6\omega^2 - 11\omega + 3) \\
&\quad - 27(\omega - 1)^2 = P(\omega)
\end{aligned}
$$
이므로 $\Sigma = \frac{\omega P(\omega)}{36S^2(\omega - 1)}$이다. $\hat{n}_0 = \Sigma(1, -1)$이고 $\hat{W} \cdot (1, -1) = \frac{1}{\omega}$이므로
$$
\begin{aligned}
\delta_2 &= -\frac{\Sigma}{\omega\hat{d}_0} \\
&= -\frac{P(\omega)}{36(\omega - 1)^4}
\end{aligned}
$$
이다. 나머지는 분기 항목의 (4)이다.

**4의 증명.** $[1, \sqrt{2}]$에서 $P''(\omega) = 108\omega - 60 > 0$이므로 $P$는 그곳에서 [[convex-function|볼록]]이고
$$
\begin{gathered}
P(1) = 2 > 0, \\
P(\sqrt{2}) = 17\sqrt{2} - 27 < 0
\end{gathered}
$$
이다. [[intermediate-value-theorem|사잇값 정리]]에 의해 영점 $\omega_0$이 있다. $\omega_0 < \omega \le \sqrt{2}$이면 $\omega$는 $\omega_0$과 $\sqrt{2}$를 잇는 선분에서 $\omega_0$이 아닌 점이므로 볼록성에 의해 $P(\omega) < 0$이다. $1 < \omega < \omega_0$이면 $\omega_0$은 $\omega$와 $\sqrt{2}$ 사이에 있으므로, $P(\omega) \le 0$이라면 볼록성에 의해 $P(\omega_0) < 0$이 되어 어긋난다. 그래서 $P(\omega) > 0$이고 영점은 하나이다. $P(1.0879) > 0 > P(1.08792)$에서 적힌 값을 얻는다.
:::

## 예시와 반례

:::example[문턱을 넘어 생기는 무늬]
$a = 0.1$, $b = 0.9$이면 $S = 1$, $\omega = \sqrt{1.8} \approx 1.34164$입니다. $\frac{b}{a + b} = 0.9$이므로 $\delta_2 > 0$입니다. 값은
$$
\begin{gathered}
d_c \approx 8.56763, \quad \rho_* \approx 0.34164, \\
v_0 \approx (1, -0.45836), \\
\delta_2 \approx 6.1619
\end{gathered}
$$
이고 무늬의 파장은 $2\pi/\sqrt{\rho_*} \approx 10.750$입니다. $N = 1$, 곧 $\ell \approx 5.375$로 두고 정상해를 수치로 구해 첫 성분의 $\cos(\sqrt{\rho_*}\,x)$의 계수를 (3)의 값과 견주면 다음과 같습니다.

| $d - d_c$ | $\sqrt{(d - d_c)/\delta_2}$ | 계산한 계수 |
|---|---|---|
| $0.05$ | $0.0901$ | $0.0895$ |
| $0.2$ | $0.1802$ | $0.1756$ |
| $0.5$ | $0.2849$ | $0.2684$ |

이 표에서는 문턱에서 멀수록 어긋남이 큽니다. (3)은 문턱 가까이의 식입니다.
:::

:::example[문턱에 이르기 전에 있는 무늬]
$a = 0.25$, $b = 0.35$이면 $S = 0.6$, $\omega = \sqrt{7/6} \approx 1.08012 < \omega_0$입니다. $b - a = 0.1 < 0.216 = S^3$이므로 가정을 만족하고
$$
d_c \approx 56.0768, \quad \delta_2 \approx -108.01
$$
입니다. $N = 1$로 두고 $d = d_c - 0.1$에서 정상해를 수치로 구하면 무늬를 가진 것이 가까이에 있습니다. 첫 성분의 계수는 크기가 $0.0312$이고 (3)의 값은 $0.0304$입니다. 이 $d$에서는 튜링 불안정성이 없으므로 선형화한 방정식에서는 모든 물결이 줄어듭니다.
:::

:::counterexample[구간의 길이가 맞지 않으면]
$\ell$이 $\pi/\sqrt{\rho_*}$의 정수배가 아니면 $(j\pi/\ell)^2 = \rho_*$인 정수 $j$가 없고, $d = d_c$에서 모든 정수 $j \ge 0$의 행렬식이 양수입니다. 분기 항목의 (3)에 의해 $(q, d_c)$에 충분히 가까운 곳에는 $q$ 말고 정상해가 없습니다.
:::

## 확인 질문

:::check[$N$이 홀수일 때 (3)의 두 정상해는 서로 어떤 관계입니까?]
구간의 좌우를 뒤집은 것입니다. $U$가 정상해이면 $x$에서의 값이 $U(\ell - x)$인 함수도 같은 $d$의 정상해입니다. $N$이 홀수이면 $\cos(\sqrt{\rho_*}(\ell - x)) = -\cos(\sqrt{\rho_*}\,x)$이므로 이것은 $s$의 부호가 반대인 쪽의 정상해입니다.
:::

:::check[$\delta_2 > 0$이면 갈라진 무늬는 안정합니까?]
(1)–(4)는 안정성을 말하지 않고, 이 사이트에서는 증명하지 않습니다. [[nonlinear-turing-instability|비선형 방정식의 튜링 불안정성]]이 말하는 것은 자라는 물결이 있을 때 고른 상태를 떠나는 해가 있다는 데까지입니다. 떠난 해가 이 무늬로 간다는 것은 따로 보여야 합니다.
:::
