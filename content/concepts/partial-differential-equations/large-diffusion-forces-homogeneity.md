---
title: 확산이 세면 해는 고르게 된다
title_en: Large Diffusion Forces Spatial Homogeneity
aliases: [큰 확산과 균질화, 공간 평균으로 다가가는 해, 확산이 반응보다 빠를 때, homogenization by large diffusion, spatial averaging, decay to spatially homogeneous solutions]
kind: theorem
field: partial-differential-equations
msc: ["35B40", "35K57", "35K51"]
level: grad
summary: 단열된 상자에서 가장 느린 확산이 반응의 세기를 이기면 연립방정식의 해가 자기의 공간 평균으로 지수적으로 다가가고 평균은 상미분방정식을 거의 따른다. 그래서 무늬가 있는 정상해가 없다. 제곱의 적분이 작으면 최댓값도 작다는 부등식을 함께 둔다.
requires: [reflection-method-for-reaction-diffusion, reaction-diffusion-equation, energy-functional-for-reaction-diffusion, poincare-wirtinger-inequality-on-a-box, weak-derivatives-of-classical-functions, mean-value-inequality, operator-norm, stability-of-linear-systems, complex-roots-of-characteristic-polynomial, parameter-integrals-over-open-sets, invariant-rectangles-for-reaction-diffusion-systems, classical-reaction-diffusion-systems, turing-instability-in-reaction-diffusion]
proof: full
sources:
  - ref: dilao-reaction-diffusion-morphogenesis
    loc: "II.A절 식 (7), (8) (p.5), 식 (9)–(12) (p.6)"
    checked: original
    note: "출처에서 본 것은 성분이 둘인 반응확산 방정식 (7)과 그 선형화 (8), 한 변의 길이가 S 인 정육면체의 노이만 조건에서 코사인 꼴의 해와 그 계수의 행렬 (10), 그 고윳값 (11)이다. 행렬 (10)의 대각성분에서 확산계수에 비례하고 S² 에 반비례하는 수를 빼는 모양이 (4)와 맞는다. (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathsf{B} = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j\}$는 열린 상자이고($n = 1$이면 구간) 모든 면이 노이만 면이다. $\ell_{\max}$와 $\ell_{\min}$은 변의 길이 가운데 가장 큰 것과 작은 것이고 $|\mathsf{B}|$는 부피이다. $f : \mathbb{R}^m \to \mathbb{R}^m$은 연속미분가능하고 $d_1, \dots, d_m > 0$이며, $\mathsf{R} = [\alpha_1, \beta_1] \times \cdots \times [\alpha_m, \beta_m]$은 유계인 닫힌 직사각형이다. $\lVert\ \rVert$는 유클리드 노름이고
$$
\begin{gathered}
d = \min_i d_i, \qquad \mu_2 = \frac{\pi^2}{\ell_{\max}^2}, \\
M = \max_{y \in \mathsf{R}} \lVert Df(y) \rVert_{\mathrm{op}}, \\
\theta = d\mu_2 - M
\end{gathered}
$$
로 둔다($\lVert\ \rVert_{\mathrm{op}}$은 [[operator-norm|연산자 노름]]). $u$는 $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$의 모든 시각 $t \ge 0$에서 있는 [[reflection-method-for-reaction-diffusion|상자의 문제의 해]]이고 값이 모두 $\mathsf{R}$에 든다. 성분마다 평균을 내어
$$
\overline{u}(t) = \frac{1}{|\mathsf{B}|}\int_{\mathsf{B}} u(x, t)\,dx
$$
로 쓴다. 다음이 성립한다.

1. (**평균에서 벗어난 정도**) 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\int_{\mathsf{B}} \lVert u(x, t) - \overline{u}(t) \rVert^2\,dx \\
   &\ \le e^{-2\theta t}\int_{\mathsf{B}} \lVert u(x, 0) - \overline{u}(0) \rVert^2\,dx
   \end{aligned}
   $$
   이다.
2. (**고르게 되는 빠르기**) $\theta > 0$이면 $n$, $\mathsf{B}$, $d_1, \dots, d_m$, $f$, $\mathsf{R}$만으로 정해지는 $C$가 있어 모든 $t \ge 0$에서
   $$
   \max_{x \in \overline{\mathsf{B}}} \lVert u(x, t) - \overline{u}(t) \rVert \le Ce^{-\frac{2\theta t}{n + 2}}
   $$
   이고, 모든 $t > 0$에서 $\lVert \overline{u}'(t) - f(\overline{u}(t)) \rVert \le Ce^{-\theta t}$이다.
3. (**무늬가 없다**) $\theta > 0$이면, 값이 $\mathsf{R}$에 드는 [[reaction-diffusion-equation|정상해]]는 모두 상수함수이다. 어떤 $T > 0$에서 $u(\cdot, T) = u(\cdot, 0)$인 $u$는 모든 시각에 $x$에 따르지 않는다.
4. (**선형화한 방정식**) $J$가 $m \times m$ 실행렬이고 $D = \operatorname{diag}(d_1, \dots, d_m)$, $\rho \ge 0$이면, 모든 $y \in \mathbb{R}^m$과 $t \ge 0$에서
   $$
   \begin{aligned}
   &\lVert \exp(t(J - \rho D))y \rVert \\
   &\quad \le e^{(\lVert J \rVert_{\mathrm{op}} - d\rho)t}\lVert y \rVert
   \end{aligned}
   $$
   이고, $J - \rho D$의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 실수부는 모두 $\lVert J \rVert_{\mathrm{op}} - d\rho$ 이하이다. 따라서 $\theta > 0$, $q \in \mathsf{R}$, $f(q) = 0$, $J = Df(q)$이면 $\rho \ge \mu_2$인 모든 $\rho$에서 이 실수부는 음수이다.
5. (**제곱의 적분에서 최댓값으로**) $w : \overline{\mathsf{B}} \to \mathbb{R}$와 $L > 0$이 모든 $x, x' \in \overline{\mathsf{B}}$에서 $|w(x) - w(x')| \le L\lVert x - x' \rVert$를 만족하고 $\max|w| \le \sqrt{n}\,\ell_{\min}L$이면
   $$
   \begin{aligned}
   &\bigl(\max_{\overline{\mathsf{B}}}|w|\bigr)^{n+2} \\
   &\quad \le 4(2\sqrt{n})^nL^n\int_{\mathsf{B}} w^2\,dx
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\mathsf{B} = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j\}$ be an open box (an interval if $n = 1$) all of whose faces are Neumann faces, $\ell_{\max}$ and $\ell_{\min}$ the largest and smallest side lengths and $|\mathsf{B}|$ the volume. Let $f : \mathbb{R}^m \to \mathbb{R}^m$ be continuously differentiable, $d_1, \dots, d_m > 0$, and $\mathsf{R} = [\alpha_1, \beta_1] \times \cdots \times [\alpha_m, \beta_m]$ a bounded closed rectangle. With the Euclidean norm put $d = \min_i d_i$, $\mu_2 = \pi^2/\ell_{\max}^2$, $M = \max_{y \in \mathsf{R}} \lVert Df(y) \rVert_{\mathrm{op}}$ and $\theta = d\mu_2 - M$. Let $u$ be a solution of the box problem for $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ existing for all $t \ge 0$ with all values in $\mathsf{R}$, and $\overline{u}(t) = \frac{1}{|\mathsf{B}|}\int_{\mathsf{B}} u(x, t)\,dx$ its mean, taken in each component. Then:

1. (**Deviation from the mean**) For all $t \ge 0$, $\int_{\mathsf{B}} \lVert u(x, t) - \overline{u}(t) \rVert^2\,dx \le e^{-2\theta t}\int_{\mathsf{B}} \lVert u(x, 0) - \overline{u}(0) \rVert^2\,dx$.
2. (**Rate of homogenisation**) If $\theta > 0$, there is $C$ depending only on $n$, $\mathsf{B}$, $d_1, \dots, d_m$, $f$, $\mathsf{R}$ with $\max_{x \in \overline{\mathsf{B}}} \lVert u(x, t) - \overline{u}(t) \rVert \le Ce^{-2\theta t/(n + 2)}$ for all $t \ge 0$ and $\lVert \overline{u}'(t) - f(\overline{u}(t)) \rVert \le Ce^{-\theta t}$ for all $t > 0$.
3. (**No patterns**) If $\theta > 0$, every steady state with values in $\mathsf{R}$ is constant. If $u(\cdot, T) = u(\cdot, 0)$ for some $T > 0$, then $u$ does not depend on $x$ at any time.
4. (**The linearised equation**) Let $J$ be a real $m \times m$ matrix, $D = \operatorname{diag}(d_1, \dots, d_m)$ and $\rho \ge 0$. Then $\lVert \exp(t(J - \rho D))y \rVert \le e^{(\lVert J \rVert_{\mathrm{op}} - d\rho)t}\lVert y \rVert$ for all $y \in \mathbb{R}^m$, $t \ge 0$, and all complex roots of the characteristic polynomial of $J - \rho D$ have real part at most $\lVert J \rVert_{\mathrm{op}} - d\rho$. Hence, if $\theta > 0$, $q \in \mathsf{R}$, $f(q) = 0$ and $J = Df(q)$, these real parts are negative for every $\rho \ge \mu_2$.
5. (**From the integral of the square to the maximum**) If $w : \overline{\mathsf{B}} \to \mathbb{R}$ and $L > 0$ satisfy $|w(x) - w(x')| \le L\lVert x - x' \rVert$ for all $x, x' \in \overline{\mathsf{B}}$ and $\max|w| \le \sqrt{n}\,\ell_{\min}L$, then $(\max_{\overline{\mathsf{B}}}|w|)^{n+2} \le 4(2\sqrt{n})^nL^n\int_{\mathsf{B}} w^2\,dx$.
:::

## 직관

작은 냄비의 국은 한쪽만 짜게 만들기 어렵습니다. 소금이 퍼지는 것이 훨씬 빠르기 때문입니다. 넓은 바다라면 이야기가 다릅니다.

두 빠르기를 견주면 됩니다. 반응이 두 지점의 차이를 벌리는 빠르기는 기껏해야 $M$입니다. 확산이 차이를 지우는 빠르기는 적어도 $d\mu_2$입니다. 길이가 $\ell_{\max}$인 상자에서 가장 천천히 사라지는 물결은 가장 긴 변을 따라 반 번 오르내리는 코사인이고, 그것이 사라지는 비율이 $d\pi^2/\ell_{\max}^2$입니다. 확산이 이기면 모든 지점이 평균으로 모이고, 남는 것은 평균 하나가 따르는 상미분방정식입니다.

여기서 세야 하는 것은 가장 작은 확산계수입니다. 한 성분만 빨리 퍼지고 다른 성분이 느리면 이 정리는 쓸 수 없고, 실제로 그럴 때 무늬가 생길 수 있습니다.

## 증명

:::idea
평균에서 벗어난 정도의 제곱을 적분하고 시간으로 미분한다. 확산의 항은 푸앵카레–비르팅거 부등식으로, 반응의 항은 평균값 부등식으로 누른다. 최댓값의 어림은 기울기의 상계를 빌려 얻는다.
:::

:::hint
$\int_{\mathsf{B}} (u - \overline{u})\,dx = 0$이므로 $f(u)$를 $f(u) - f(\overline{u})$로 바꾸어도 적분이 변하지 않는다.
:::

:::hint
(5)에서, $|w|$가 최댓값을 갖는 점 둘레의 작은 정육면체에서는 $|w|$가 최댓값의 절반 이상이다.
:::

:::proof
**1의 증명.** $\mathsf{R}$가 직사각형이므로 $\overline{u}(t) \in \mathsf{R}$이다. $w = u - \overline{u}$, $\Phi(t) = \int_{\mathsf{B}} \lVert w \rVert^2\,dx$라 하자. [[parameter-integrals-over-open-sets|매개변수 적분]]의 (1)과 (4)에 의해 $\Phi$는 $[0, \infty)$에서 연속이고 $(0, \infty)$에서 연속미분가능하며, $\int_{\mathsf{B}} w\,dx = 0$이므로 $\overline{u}'$이 든 항과 $f(\overline{u})$가 든 항은 사라져
$$
\begin{aligned}
\tfrac{1}{2}\Phi' &= \int_{\mathsf{B}} \langle w, \partial_tu \rangle\,dx \\
&= \sum_i d_i\int_{\mathsf{B}} w_i\operatorname{lap} u_i\,dx \\
&\quad + \int_{\mathsf{B}} \langle w, f(u) - f(\overline{u}) \rangle\,dx
\end{aligned}
$$
이다. 노이만 조건과 [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (7)에 의해 첫 합은 $-\sum_i d_i\int_{\mathsf{B}} \lVert \operatorname{grad} w_i \rVert^2$이다. $w_i$는 $\mathsf{B}$에서 연속미분가능하고 편도함수와 함께 유계이므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)에 의해 [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (1)을 쓸 수 있고, $w_i$의 평균이 $0$이므로
$$
\int_{\mathsf{B}} \lVert \operatorname{grad} w_i \rVert^2\,dx \ge \mu_2\int_{\mathsf{B}} w_i^2\,dx
$$
이다. $\mathsf{R}$는 볼록이므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)에 의해 $\lVert f(u) - f(\overline{u}) \rVert \le M\lVert w \rVert$이다. 모으면 $\tfrac{1}{2}\Phi' \le -(d\mu_2 - M)\Phi = -\theta\Phi$이다. $e^{2\theta t}\Phi(t)$는 $(0, \infty)$에서 도함수가 $0$ 이하이고 $[0, \infty)$에서 연속이므로 단조감소이다.

**5의 증명.** $\eta = \max|w|$라 하자. $\eta = 0$이면 분명하다. $\eta > 0$이고 $|w(x_0)| = \eta$라 하자. $r = \frac{\eta}{2\sqrt{n}L}$이면 가정에 의해 $r \le \frac{\ell_{\min}}{2}$이다. 그래서 좌표마다 $x_{0,j} + r \le \ell_j$이거나 $x_{0,j} - r \ge 0$이고, $x_0$을 꼭짓점으로 하고 한 변이 $r$인 정육면체 $Q_0 \subseteq \overline{\mathsf{B}}$가 있다. $x \in Q_0$이면 $\lVert x - x_0 \rVert \le \sqrt{n}\,r$이므로 $|w(x)| \ge \eta - L\sqrt{n}\,r = \frac{\eta}{2}$이다. 따라서
$$
\int_{\mathsf{B}} w^2\,dx \ge \frac{\eta^2}{4}r^n = \frac{\eta^{n+2}}{4(2\sqrt{n}L)^n}
$$
이다.

**2의 증명.** $\theta > 0$이라 하자. $\mathsf{R}$에서의 $\max_i|y_i|$와 $\max_i|f_i(y)|$의 상계를 반사법의 (3)의 (i)에 $R = \frac{1}{2}$로 넣으면, $t \ge 1$에서 모든 $|\partial_ju_i|$가 $n$, $d_i$, $f$, $\mathsf{R}$만으로 정해지는 $L_1$ 이하이다. $\overline{\mathsf{B}}$가 볼록이므로 $w_i(\cdot, t)$는 $\sqrt{n}L_1$을 상수로 하는 (5)의 부등식을 만족한다. $\delta_{\mathsf{R}}$를 $\mathsf{R}$의 두 점 사이의 거리의 최댓값이라 하고
$$
L = \sqrt{n}L_1 + \frac{\delta_{\mathsf{R}}}{\sqrt{n}\,\ell_{\min}} + 1
$$
로 두면 (5)의 가정이 모두 성립한다. (1)에 의해 $\Phi(t) \le |\mathsf{B}|\,\delta_{\mathsf{R}}^2e^{-2\theta t}$이므로, $t \ge 1$에서 $\max|w_i|^{n+2}$은 $e^{-2\theta t}$의 상수배 이하이고 그 상수는 적힌 것들만으로 정해진다. $t \le 1$에서는 $\lVert w \rVert \le \delta_{\mathsf{R}}$이므로 $C$를 키우면 된다.

반사법의 (4)에 의해 $t > 0$에서 $\overline{u}' = \frac{1}{|\mathsf{B}|}\int_{\mathsf{B}} f(u)\,dx$이다. 평균을 낸 것의 크기는 크기의 평균 이하이고, 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
\lVert \overline{u}' - f(\overline{u}) \rVert &\le \frac{M}{|\mathsf{B}|}\int_{\mathsf{B}} \lVert w \rVert\,dx \\
&\le M\Bigl(\frac{\Phi(t)}{|\mathsf{B}|}\Bigr)^{1/2} \\
&\le M\delta_{\mathsf{R}}e^{-\theta t}
\end{aligned}
$$
이다.

**3의 증명.** 둘째 말에서는 (1)에 의해 $\Phi(0) = \Phi(T) \le e^{-2\theta T}\Phi(0)$이므로 $\Phi(0) = 0$이고, 다시 (1)에 의해 $\Phi = 0$이다. $w$는 연속이므로 $w = 0$이다. 정상해 $U$는 $u(x, t) = U(x)$인 해이므로 둘째 말의 특별한 경우이다.

**4의 증명.** $A = J - \rho D$이고 $y(t) = \exp(tA)y$라 하면
$$
\begin{aligned}
\frac{d}{dt}\lVert y(t) \rVert^2 &= 2\langle y, Jy \rangle - 2\rho\langle y, Dy \rangle \\
&\le 2(\lVert J \rVert_{\mathrm{op}} - d\rho)\lVert y \rVert^2
\end{aligned}
$$
이므로 첫 부등식을 얻는다. $c$가 $A$의 특성다항식의 복소수 근이고 $\operatorname{Re} c = a$라 하자. $A - aI$의 특성다항식은 실수부가 $0$인 근 $c - a$를 가지므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (3)에 의해 $v \ne 0$이 있어, 얼마든지 큰 $t$에서 $\lVert e^{-at}\exp(tA)v \rVert \ge \lVert v \rVert$이다. $a > \lVert J \rVert_{\mathrm{op}} - d\rho$이면 첫 부등식에 의해 모든 $t > 0$에서 왼쪽이 $\lVert v \rVert$보다 작으므로 어긋난다. 마지막 말은 $\lVert J \rVert_{\mathrm{op}} \le M$과 $\rho \ge \mu_2$에서 $\lVert J \rVert_{\mathrm{op}} - d\rho \le -\theta$이기 때문이다.
:::

## 예시와 반례

:::example[경쟁하는 두 종이 사는 좁은 땅]
[[classical-reaction-diffusion-systems|경쟁 모형]]에서 $a = b = \frac{1}{2}$, $\rho = 1$이라 합시다. [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형]]의 (5)에 의해 $\mathsf{R} = [0, 1]^2$에서 출발한 해는 모든 시각에 $\mathsf{R}$ 안에 있습니다.
$$
\begin{pmatrix} 1 - 2y_1 - \frac{y_2}{2} & -\frac{y_1}{2} \\[2pt] -\frac{y_2}{2} & 1 - 2y_2 - \frac{y_1}{2} \end{pmatrix}
$$
이 $Df(y)$의 행렬이고, 그 성분은 $y$의 일차식이므로 연산자 노름은 $y$의 볼록함수이고, 최댓값은 꼭짓점에서 납니다. 네 꼭짓점의 값은 $1$, 약 $1.144$(두 번), $2$이므로 $M = 2$입니다. $d_1 = d_2 = 1$이고 땅이 길이 $\ell$인 구간이면 $\theta = \frac{\pi^2}{\ell^2} - 2$입니다. $\ell < \frac{\pi}{\sqrt{2}} \approx 2.221$이면 두 종의 밀도는 땅 전체에서 고르게 되고, 그 뒤의 일은 상미분방정식의 일입니다.
:::

:::counterexample[두 빠르기가 같으면]
$m = 1$, $f(s) = \mu s$($\mu > 0$), $d_1 = 1$이고 $\mathsf{B} = (0, \ell)$, $\ell = \frac{\pi}{\sqrt{\mu}}$라 합시다. $M = \mu = \mu_2$이므로 $\theta = 0$입니다. $U(x) = \cos\frac{\pi x}{\ell}$는 $U'' + \mu U = 0$과 노이만 조건을 만족하고 값이 $\mathsf{R} = [-1, 1]$에 드는 정상해입니다. 상수가 아닙니다. 그래서 (3)의 $\theta > 0$을 $\theta \ge 0$으로 바꿀 수 없습니다.
:::

:::counterexample[한 성분만 빨리 퍼지면]
[[turing-instability-in-reaction-diffusion|확산이 만드는 불안정]]에서는 $d_1 = 1$로 두고 $d_2$만 크게 할 때 고른 상태가 불안정해질 수 있습니다. 이때 $d = \min(d_1, d_2) = 1$은 그대로이므로 $\theta$는 커지지 않습니다. (4)와 어긋나지 않습니다. 다만 구간이 아주 짧으면 $\mu_2$가 커져 (4)가 적용되고, 어느 코사인 꼴의 물결도 자라지 못합니다.
:::

## 확인 질문

:::check[(2)에서 평균이 따르는 식은 정확히 상미분방정식입니까?]
아닙니다. $\overline{u}' = f(\overline{u})$에서 벗어난 정도가 $Ce^{-\theta t}$ 이하라는 것입니다. 처음에는 해가 고르지 않아 $f(u)$의 평균과 평균의 $f$값이 다릅니다. $u(\cdot, 0)$이 상수이면 벗어난 정도가 $0$입니다.
:::

:::check[디리클레 면이 있으면 (1)의 증명은 어디에서 막힙니까?]
$w = u - \overline{u}$는 디리클레 면에서 $-\overline{u}$이고 $0$이 아닐 수 있습니다. 그러면 부분적분에서 면의 항 $w_i\,\partial_\nu u_i$가 남습니다. 벽의 값이 $0$으로 묶여 있으면 해가 $0$이 아닌 상수로 고르게 될 수도 없습니다.
:::
