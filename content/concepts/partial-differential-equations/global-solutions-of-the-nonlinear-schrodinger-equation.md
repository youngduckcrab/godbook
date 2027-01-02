---
title: 비선형 슈뢰딩거 방정식의 모든 시각의 해
title_en: Global Solutions of the Nonlinear Schrödinger Equation
aliases: [비선형 슈뢰딩거 방정식의 대역 해, 비선형 슈뢰딩거 방정식의 대역 존재, global well-posedness for NLS, Brezis–Gallouët inequality]
kind: theorem
field: partial-differential-equations
msc: ["35Q55", "35A01", "35B45"]
level: grad
summary: 질량과 에너지가 보존되면 미분의 크기가 눌리고, 그러면 해가 모든 시각에 있다. 흩어지는 쪽이거나, 거듭제곱이 작거나, 처음값이 정해진 문턱보다 작을 때 1차원에서 그렇게 되고, 2차원의 세제곱 방정식에서는 로그가 든 부등식을 더해 같은 결론을 얻는다.
requires: [local-existence-for-the-nonlinear-schrodinger-equation, conservation-laws-of-the-nonlinear-schrodinger-equation, sharp-sextic-gagliardo-nirenberg-inequality, ladyzhenskaya-and-sobolev-inequalities, sobolev-spaces-on-rn-by-fourier, gronwall-inequality, polar-coordinates-in-rn, intermediate-value-theorem]
proof: full
sources:
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "1절, 정리 1.1, p.2–3; 2절, p.8–11"
    checked: original
    note: "출처는 보존되는 에너지와 가글리아르도–니런버그 부등식으로 미분의 노름을 누르는 방법(p.11)을 ℝᴺ 의 일반적인 거듭제곱에서 쓴다. 문턱은 바닥상태의 양으로 적는다. 주 2.4(p.10–11)는 질량 임계인 거듭제곱에서 문턱이 바닥상태의 질량이 된다고 적고, (1)의 (iii)은 N = 1 에서 그 경우이다. 이 항목의 (1)은 N = 1 에서 정확한 상수나 셀 수 있는 상수로 적은 것이고, (2)–(4)와 모든 증명은 이 사이트에서 썼다."
  - ref: besse-et-al-energy-preserving-nls
    loc: "3절, 주 3, p.6–7"
    checked: original
    note: "세제곱 방정식의 해가 모든 시각에 있는 두 경우, 곧 β > 0 이거나 β < 0 이고 처음값의 노름이 작은 경우를 다른 문헌에서 인용해 적는다. 이 항목의 κ 가 β 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbf{H}^s$-해, 최대 해와 $T_\pm$, 함수 $f_u$는 [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]의 것이고, $A(u)$와 $\lVert \cdot \rVert_s$는 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 것이다. 첨자가 없는 노름은 $\mathbf{L}^2$의 것이다. $u$는 처음값이 $u_0 \in \mathbf{H}^s$인 최대 해이다.

1. (**1차원**) $n = 1$이고 $s \ge 1$이라 하자. 다음 가운데 하나가 성립하면 $T_\pm = \pm\infty$이고 $\lVert u(t) \rVert_1$은 $\mathbb{R}$에서 유계이다.
   - (i) $\kappa \ge 0$이다.
   - (ii) $\kappa < 0$이고 $\sigma = 1$이다.
   - (iii) $\kappa < 0$, $\sigma = 2$이고 $\lVert u_0 \rVert^4 < \dfrac{3\pi^2}{8|\kappa|}$이다.
   - (iv) $\kappa < 0$, $\sigma \ge 3$이고
     $$
     \begin{aligned}
     &2^{\sigma+1}|\kappa|\,\lVert u_0 \rVert^{\sigma+2} \\
     &\quad \cdot \lVert \mathsf{D}u_0 \rVert^{\sigma-2} < 3(\sigma + 1)
     \end{aligned}
     $$
     이다. 이때 모든 $t$에서 $\lVert \mathsf{D}u(t) \rVert \le 2\lVert \mathsf{D}u_0 \rVert$이다.
2. (**2차원의 세제곱 방정식**) $n = 2$, $\sigma = 1$, $s \ge 2$라 하자. $\kappa \ge 0$이거나, $\kappa < 0$이고 $\lVert u_0 \rVert^2 < \dfrac{2}{|\kappa|}$이면 $T_\pm = \pm\infty$이고 $\lVert u(t) \rVert_1$은 $\mathbb{R}$에서 유계이다.
3. (**로그가 든 부등식**) $n = 2$이고 $0 \ne z \in \mathbf{H}^2(\mathbb{R}^2; \mathbb{C})$이면
   $$
   \begin{aligned}
   A(z) &\le \frac{1}{2\sqrt\pi}\,\lVert z \rVert_1 \\
   &\quad \cdot \Bigl(1 + \sqrt{2\ln\frac{\lVert z \rVert_2}{\lVert z \rVert_1}}\Bigr)
   \end{aligned}
   $$
   이다. $|f_z| \le A(z)$이므로 $|f_z|$도 오른쪽 이하이다.
4. (**거친 노름의 성장**) (2)의 가정에 더해 $u_0 \ne 0$이라 하고 $m = \lVert u_0 \rVert$로 쓰자. $K \ge 0$이 있어 모든 $t \in \mathbb{R}$에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert_2 \le m\exp\Bigl( \\
   &\quad \tfrac12\Bigl(1 + 2\ln\frac{\lVert u_0 \rVert_2}{m}\Bigr)e^{K|t|}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$\mathbf{H}^s$-solutions, maximal solutions, $T_\pm$ and $f_u$ are as in the entry on local existence; $A(u)$ and $\lVert \cdot \rVert_s$ are as in the entry on Sobolev spaces by the Fourier transform. Norms without index are those of $\mathbf{L}^2$. Let $u$ be the maximal solution with initial value $u_0 \in \mathbf{H}^s$.

1. (**One dimension**) Let $n = 1$, $s \ge 1$. If one of the following holds, then $T_\pm = \pm\infty$ and $\lVert u(t) \rVert_1$ is bounded on $\mathbb{R}$.
   - (i) $\kappa \ge 0$.
   - (ii) $\kappa < 0$ and $\sigma = 1$.
   - (iii) $\kappa < 0$, $\sigma = 2$ and $\lVert u_0 \rVert^4 < \frac{3\pi^2}{8|\kappa|}$.
   - (iv) $\kappa < 0$, $\sigma \ge 3$ and $2^{\sigma+1}|\kappa|\lVert u_0 \rVert^{\sigma+2}\lVert \mathsf{D}u_0 \rVert^{\sigma-2} < 3(\sigma + 1)$. In this case $\lVert \mathsf{D}u(t) \rVert \le 2\lVert \mathsf{D}u_0 \rVert$ for all $t$.
2. (**The cubic equation in two dimensions**) Let $n = 2$, $\sigma = 1$, $s \ge 2$. If $\kappa \ge 0$, or if $\kappa < 0$ and $\lVert u_0 \rVert^2 < \frac{2}{|\kappa|}$, then $T_\pm = \pm\infty$ and $\lVert u(t) \rVert_1$ is bounded on $\mathbb{R}$.
3. (**An inequality with a logarithm**) If $n = 2$ and $0 \ne z \in \mathbf{H}^2(\mathbb{R}^2; \mathbb{C})$, then $A(z) \le \frac{1}{2\sqrt\pi}\lVert z \rVert_1\bigl(1 + \sqrt{2\ln(\lVert z \rVert_2/\lVert z \rVert_1)}\bigr)$. Since $|f_z| \le A(z)$, $|f_z|$ is bounded by the right side too.
4. (**Growth of the stronger norm**) Assume in addition to (2) that $u_0 \ne 0$, and write $m = \lVert u_0 \rVert$. There is $K \ge 0$ such that $\lVert u(t) \rVert_2 \le m\exp\bigl(\frac12\bigl(1 + 2\ln\frac{\lVert u_0 \rVert_2}{m}\bigr)e^{K|t|}\bigr)$ for all $t \in \mathbb{R}$.
:::

## 직관

짧은 시각의 정리는 노름이 유계이면 해가 계속된다고 말합니다. 그러니 해가 모든 시각에 있음을 보이는 일은 노름이 커지지 못하게 막는 일입니다. 막는 도구는 변하지 않는 두 수, 질량과 에너지입니다.

$\kappa \ge 0$이면 쉽습니다. 에너지의 두 항이 모두 $0$ 이상이므로 운동에너지 $\frac12\lVert \mathsf{D}u \rVert^2$은 처음의 에너지를 넘지 못합니다.

$\kappa < 0$이면 줄다리기를 봐야 합니다. 질량이 $m^2$으로 정해진 채 $\lVert \mathsf{D}u \rVert = y$일 때, 1차원에서 끌어모으는 항은 $y^\sigma$에 비례하는 수를 넘지 못합니다. 이것을 $\frac12y^2$과 견줍니다.

- $\sigma = 1$이면 $y^2$이 $y$를 이깁니다. $y$가 커지면 에너지가 커져야 하므로 $y$는 커질 수 없습니다.
- $\sigma = 2$이면 둘이 비깁니다. 상수의 크기, 곧 질량이 승부를 정합니다. 그래서 (iii)에는 질량의 문턱만 있습니다.
- $\sigma \ge 3$이면 $y$가 큰 곳에서는 끌어모으는 쪽이 이깁니다. 그러나 $y$가 작은 곳에서는 운동에너지가 이기므로 사이에 언덕이 하나 생깁니다. 처음에 언덕의 안쪽에 있으면 연속으로 움직이는 $y$는 언덕을 넘지 못합니다. (iv)가 그 말입니다.

2차원에서는 한 가지 어려움이 더 있습니다. $\lVert \mathsf{D}u \rVert$를 눌러도 해의 크기의 최댓값을 누를 수 없습니다. $\mathbf{H}^1$의 원소는 점 하나에서 아주 천천히, 로그의 제곱근보다 느리게 발산할 수 있습니다. (3)은 그 발산이 정말로 로그뿐이라고 말합니다. 그래서 $\lVert u \rVert_2$의 부등식에 로그가 하나 더 곱해지는데, $L' \le KL$의 꼴은 여전히 유한한 시간에 발산하지 않습니다. 대가는 (4)의 어림이 지수함수의 지수함수라는 것입니다. 실제의 해가 그렇게 빨리 커진다는 뜻은 아닙니다.

## 증명

:::idea
$\lVert u(t) \rVert$가 일정하므로 $\lVert \mathsf{D}u(t) \rVert$만 누르면 된다. 에너지의 음의 항을 질량과 $\lVert \mathsf{D}u \rVert$로 누르는 부등식을 경우마다 쓴다.
:::

:::hint
(iv)에서는 $g(y) = \frac12y^2 - \beta y^\sigma$이 $y = 2\lVert \mathsf{D}u_0 \rVert$에서 처음의 에너지보다 크다는 것을 확인한다.
:::

:::hint
(3)은 푸리에 쪽의 적분을 $\varpi \le \Lambda$인 곳과 그 밖으로 나누고 $\Lambda = \lVert z \rVert_2/\lVert z \rVert_1$로 잡는다.
:::

:::proof
$M = \lVert u_0 \rVert^2$, $y(t) = \lVert \mathsf{D}u(t) \rVert$, $\mathcal{E}_0 = \mathcal{E}(u_0)$로 쓴다. [[conservation-laws-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 보존 법칙]]의 (1), (2)에 의해 $\lVert u(t) \rVert^2 = M$이고 $\mathcal{E}(u(t)) = \mathcal{E}_0$이다. $\lVert u(t) \rVert_1^2 = M + y(t)^2$이다.

**(1).** 매끄러움의 보존([[local-existence-for-the-nonlinear-schrodinger-equation|짧은 시각의 해]]의 (4))에 의해 $u$는 최대 $\mathbf{H}^1$-해이기도 하다. 그 항목의 (2)를 $s = 1$에 쓰면, $T_+ < \infty$일 때 $\lVert u(t) \rVert_1 \to \infty$이다. 그러므로 $y$가 유계임을 보이면 충분하다. 음의 시각도 같다.

(i) $\frac12y(t)^2 \le \mathcal{E}_0$이다.

$\kappa < 0$이라 하자. [[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]의 (1)을 $p = 2\sigma + 2$로 쓰면 $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$에서 $\int|\varphi|^{2\sigma+2} \le \lVert \varphi \rVert^{\sigma+2}\lVert \varphi' \rVert^\sigma$이고, 두 쪽이 $\mathbf{H}^1$에서 연속이므로 모든 $\mathbf{H}^1$의 원소에서 성립한다. 따라서
$$
\begin{gathered}
\mathcal{E}_0 \ge \frac12y(t)^2 - \beta y(t)^\sigma, \\
\beta = \frac{|\kappa|\,\lVert u_0 \rVert^{\sigma+2}}{\sigma + 1}
\end{gathered}
\quad (*)
$$
이다.

(ii) $\sigma = 1$이면 $y^2 \le 2\beta y + 2|\mathcal{E}_0|$이므로 $y \le 2\beta + \sqrt{2|\mathcal{E}_0|}$이다.

(iii) [[sharp-sextic-gagliardo-nirenberg-inequality|여섯제곱 가글리아르도–니런버그 부등식]]의 (3)에 의해 $\mathcal{E}_0 \ge \frac12\theta y(t)^2$이고 $\theta = 1 - \frac{8|\kappa|}{3\pi^2}M^2 > 0$이다.

(iv) $u_0 = 0$이면 $u = 0$이다. $u_0 \ne 0$이면 $y_0 = y(0) > 0$이다. $g(y) = \frac12y^2 - \beta y^\sigma$으로 두면 가정은 $2^\sigma\beta y_0^{\sigma-2} < \frac32$이라는 말이므로
$$
\begin{aligned}
g(2y_0) &= y_0^2\bigl(2 - 2^\sigma\beta y_0^{\sigma-2}\bigr) \\
&> \tfrac12y_0^2 \ge \mathcal{E}_0
\end{aligned}
$$
이다. $(*)$에 의해 $g(y(t)) \le \mathcal{E}_0$이므로 $y(t) \ne 2y_0$이다. $y$는 연속이고 $y(0) < 2y_0$이므로 [[intermediate-value-theorem|중간값 정리]]에 의해 늘 $y(t) < 2y_0$이다.

**(3).** $a = \lVert z \rVert_1$, $b = \lVert z \rVert_2$, $\Lambda = b/a$로 두면 $\Lambda \ge 1$이다. $\Lambda^2 = 1 + 4\pi^2\rho^2$인 $\rho \ge 0$을 잡는다. $\varphi \in C_c(\mathbb{R}^2; \mathbb{C})$이고 $|\varphi| \le 1$이라 하자. $\varphi$를 $\lVert \xi \rVert \le \rho$인 곳의 것과 그 밖의 것으로 나누고 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&|\langle \mathbf{F}z, J\varphi \rangle| \\
&\ \le \lVert \varpi\mathbf{F}z \rVert\Bigl(\int_{\lVert \xi \rVert < \rho}\varpi^{-2}\Bigr)^{1/2} \\
&\quad + \lVert \varpi^2\mathbf{F}z \rVert\Bigl(\int_{\lVert \xi \rVert > \rho}\varpi^{-4}\Bigr)^{1/2}
\end{aligned}
$$
이다. [[polar-coordinates-in-rn|극좌표]]로 계산하면
$$
\begin{aligned}
&2\pi\int_0^\rho\frac{r\,dr}{1 + 4\pi^2r^2} = \frac{\ln\Lambda^2}{4\pi}, \\
&2\pi\int_\rho^\infty\frac{r\,dr}{(1 + 4\pi^2r^2)^2} = \frac{1}{4\pi\Lambda^2}
\end{aligned}
$$
이므로 오른쪽은 $\frac{1}{2\sqrt\pi}\bigl(a\sqrt{2\ln\Lambda} + \frac{b}{\Lambda}\bigr)$이고 $\frac{b}{\Lambda} = a$이다. 상한을 잡으면 (3)이다.

**(2)와 (4).** $u_0 \ne 0$이라 해도 된다. 매끄러움의 보존에 의해 $s = 2$로 둔다. $n = 2$에서 $\int|f_u|^4 \le \frac12\lVert u \rVert^2\lVert \mathsf{D}u \rVert^2$이다([[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]의 (5)의 (ii), (iv)). $\kappa \ge 0$이면 $y^2 \le 2\mathcal{E}_0$이고, $\kappa < 0$이면
$$
\mathcal{E}_0 \ge \frac12\Bigl(1 - \frac{|\kappa|M}{2}\Bigr)y(t)^2
$$
이며 괄호는 양수이다. 그래서 $(T_-, T_+)$에서 $\lVert u(t) \rVert_1 \le B$인 $B$가 있다.

$m = \lVert u_0 \rVert$, $L(t) = 1 + 2\ln\dfrac{\lVert u(t) \rVert_2}{m}$로 둔다. $m = \lVert u(t) \rVert \le \lVert u(t) \rVert_1 \le \lVert u(t) \rVert_2$이므로 $L \ge 1$이고, (3)과 $(1 + \sqrt{r})^2 \le 2(1 + r)$에 의해
$$
A(u(t))^2 \le \frac{B^2}{2\pi}L(t)
$$
이다. [[local-existence-for-the-nonlinear-schrodinger-equation|짧은 시각의 해]]의 (2)의 마지막 부등식에 로그를 취하면 $0 \le t < T_+$에서
$$
\begin{aligned}
&L(t) \le L(0) + K\int_0^tL(\tau)\,d\tau, \\
&K = \frac{C|\kappa|B^2}{\pi}
\end{aligned}
$$
이고, [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $L(t) \le L(0)e^{Kt}$이다. $L$의 정의를 풀면 (4)의 부등식이다. $T_+ < \infty$이면 $\lVert u(t) \rVert_2$가 $[0, T_+)$에서 유계가 되어 같은 (2)에 어긋나므로 $T_+ = \infty$이다. 음의 시각은 시간을 뒤집는다.
:::

## 예시와 반례

:::example[문턱과 가우스 함수]
$n = 1$, $\sigma = 2$, $\kappa = -1$이고 $u_0$의 함수가 $ce^{-x^2/2}$이라 합시다. 질량은 $c^2\sqrt\pi$이고 (iii)의 문턱은 $\pi c^4 < \frac{3\pi^2}{8}$, 곧 $c^2 < \sqrt{\frac{3\pi}{8}} \approx 1.085$입니다. 이때 해는 모든 시각에 있습니다. 한편 에너지 $\frac{c^2\sqrt\pi}{4} - \frac{c^6}{3}\sqrt{\frac\pi3}$은 $c^4 > \frac{3\sqrt3}{4}$, 곧 $c^2 > 1.140$일 때 음수이고, 그때는 해가 유한한 시각에 폭발합니다. 이 단원의 뒤에서 제곱한 거리의 평균을 두 번 미분하여 증명합니다. 사이의 좁은 틈에서는 두 정리가 모두 아무 말도 하지 않습니다.
:::

:::example[모든 시각에 있다고 해서 퍼지는 것은 아니다]
(1)은 해가 모든 시각에 있다고만 말하고 어떤 모습인지는 말하지 않습니다. $n = 1$, $\sigma = 1$, $\kappa = -1$에서 함수가 $\dfrac{e^{it/2}}{\cosh x}$인 해는 모양이 전혀 변하지 않습니다. 같은 방정식에서 $\kappa$의 부호만 바꾸면 제곱적분가능한 이런 해가 없습니다.
:::

:::counterexample[2차원에서 미분의 크기는 최댓값을 누르지 못한다]
(3)에서 로그를 뺄 수는 없습니다. 작은 $\varepsilon > 0$에 대하여 $z_\varepsilon \in \mathbf{H}^2(\mathbb{R}^2; \mathbb{C})$을 $\mathbf{F}z_\varepsilon$이 $\lVert \xi \rVert \le \frac1\varepsilon$에서 $\varpi^{-2}$, 그 밖에서 $0$이 되게 정합니다. (3)의 계산에서처럼
$$
\begin{aligned}
&f_{z_\varepsilon}(0) = \int_{\lVert \xi \rVert \le 1/\varepsilon}\varpi^{-2} \\
&\quad = \frac{1}{4\pi}\ln(1 + 4\pi^2\varepsilon^{-2})
\end{aligned}
$$
이고 $\lVert z_\varepsilon \rVert_1^2$도 같은 값입니다. 그래서 $f_{z_\varepsilon}(0)/\lVert z_\varepsilon \rVert_1$은 $\varepsilon \to 0$일 때 로그의 제곱근처럼 커집니다.
:::

:::counterexample[질량의 문턱이 쓸모없는 거듭제곱]
$\sigma \ge 3$이면 (iv)의 조건에서 $\lVert \mathsf{D}u_0 \rVert$를 뺄 수 없습니다. 크기를 바꾸는 대칭 $\mu^{1/\sigma}f(\mu x)$에서 질량은 $\mu^{2/\sigma - 1}$배가 되고, $\sigma \ge 3$이면 $\mu$가 커질 때 $0$으로 갑니다. 폭발하는 해가 하나 있으면 질량이 얼마든지 작은 폭발하는 해도 있습니다. (iv)의 왼쪽은 이 대칭에서 변하지 않습니다.
:::

여기서 증명하지 않은 것을 적어 둡니다. $n = 1$이고 $\frac12 < s < 1$인 처음값은 에너지가 정해지지 않아 이 방법으로 다룰 수 없습니다. $n = 3$에서는 흩어지는 세제곱 방정식의 해도 모든 시각에 있지만, 그 증명에는 시간과 공간에서 함께 잰 어림이 필요합니다. (2)의 $\frac{2}{|\kappa|}$는 가장 좋은 문턱이 아닙니다.

## 확인 질문

:::check[$n = 1$, $\sigma = 2$, $\kappa = -3$이면 (iii)은 어떤 질량까지 보장하는가?]
$M^2 < \frac{3\pi^2}{24} = \frac{\pi^2}{8}$, 곧 $M < \frac{\pi}{2\sqrt2} \approx 1.111$입니다.
:::

:::check[(1)의 (ii)에서 $\lVert \mathsf{D}u(t) \rVert$의 한계를 $u_0$의 질량과 에너지로 적어 보라.]
$\beta = \frac{|\kappa|}{2}\lVert u_0 \rVert^3$이므로 $\lVert \mathsf{D}u(t) \rVert \le |\kappa|\,\lVert u_0 \rVert^3 + \sqrt{2|\mathcal{E}(u_0)|}$입니다.
:::
