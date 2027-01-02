---
title: 평면파의 변조 불안정
title_en: Modulational Instability of Plane Waves
aliases: [변조 불안정, 벤저민–페어 불안정, 평면파의 불안정, modulational instability, Benjamin–Feir instability]
kind: proposition
field: partial-differential-equations
msc: ["35Q55", "35B35"]
level: grad
summary: 고른 세기의 파동에 작은 물결무늬를 얹고 선형화한 방정식을 정확히 푼다. 흩어지는 쪽에서는 무늬가 흔들리기만 하고, 모이는 쪽에서는 파장이 충분히 긴 무늬가 지수적으로 자란다. 가장 빨리 자라는 파장과 원의 둘레에 따른 조건을 구한다.
requires: [local-existence-for-the-nonlinear-schrodinger-equation, derivative-and-monotonicity]
proof: full
sources:
  - ref: besse-et-al-energy-preserving-nls
    loc: "1절, 식 (1), p.1"
    checked: original
    note: "출처에서 가져온 것은 방정식이다. 평면파 둘레의 선형화와 (1)–(4)의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 1$, $\sigma$는 자연수, $\kappa$는 실수, $A_0 > 0$이고 $\gamma = \kappa A_0^{2\sigma}$이다. [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식]] $i\partial_tu = -\frac12\partial_x^2u + \kappa|u|^{2\sigma}u$의 고전적인 해를 본다. 다음이 성립한다.

1. (**고른 해**) $U(x, t) = A_0e^{-i\gamma t}$는 해이다.
2. (**선형화**) 두 번 연속미분가능한 $w : \mathbb{R}^2 \to \mathbb{C}$에 대하여 $U(1 + w)$가 해인 것은 정확히
   $$
   \begin{aligned}
   i\partial_tw &= -\frac12\partial_x^2w \\
   &\quad + 2\sigma\gamma\operatorname{Re}w + \rho(w)
   \end{aligned}
   $$
   일 때이다. 여기서 $\rho(z) = \gamma(|1 + z|^{2\sigma} - 1)(1 + z) - 2\sigma\gamma\operatorname{Re}z$이고, $\sigma$와 $\gamma$로만 정해지는 $C$가 있어 $|z| \le 1$인 모든 $z \in \mathbb{C}$에서 $|\rho(z)| \le C|z|^2$이다. $\rho$를 뺀 방정식
   $$
   \begin{aligned}
   (L)\quad i\partial_tw &= -\frac12\partial_x^2w \\
   &\quad + 2\sigma\gamma\operatorname{Re}w
   \end{aligned}
   $$
   를 $U$ 둘레의 **선형화한 방정식**이라 한다.
3. (**물결무늬의 성장**) $q > 0$, $\delta \in \mathbb{R}$이고 $\alpha, \beta : \mathbb{R} \to \mathbb{R}$가 연속미분가능할 때, $w(x, t) = (\alpha(t) + i\beta(t))\cos(qx + \delta)$가 $(L)$의 해인 것은 정확히
   $$
   \begin{gathered}
   \alpha' = \frac{q^2}{2}\beta, \\
   \beta' = -\Bigl(\frac{q^2}{2} + 2\sigma\gamma\Bigr)\alpha
   \end{gathered}
   $$
   일 때이다. $\Delta = \frac{q^2}{2}\bigl(\frac{q^2}{2} + 2\sigma\gamma\bigr)$이라 하자.
   - (i) $\Delta > 0$이면 이런 해는 모두 $t \in \mathbb{R}$에서 유계이고 $\alpha$, $\beta$는 각진동수 $\sqrt\Delta$로 진동한다.
   - (ii) $\Delta = 0$이면 $\beta$는 상수이고 $\alpha(t) = \alpha(0) + \frac{q^2}{2}\beta(0)t$이다.
   - (iii) $\Delta < 0$이면 $\lambda = \sqrt{-\Delta}$로 자라는 해 $\alpha(t) = e^{\lambda t}$, $\beta(t) = \frac{2\lambda}{q^2}e^{\lambda t}$가 있다.

   $\kappa \ge 0$이면 모든 $q > 0$에서 (i)이다. $\kappa < 0$이면 $q^2 > 4\sigma|\gamma|$, $q^2 = 4\sigma|\gamma|$, $q^2 < 4\sigma|\gamma|$일 때 차례로 (i), (ii), (iii)이다. (iii)의 $\lambda$는 $q^2 = 2\sigma|\gamma|$에서 가장 크고 그 값은 $\sigma|\gamma|$이다.
4. (**원 위의 무늬**) $\kappa < 0$이고 $L > 0$이라 하자. 주기가 $L$인 무늬, 곧 $q = \frac{2\pi m}{L}$($m$은 자연수)인 (3)의 무늬 가운데 (iii)인 것이 없는 것은 정확히 $L^2\sigma|\gamma| \le \pi^2$일 때이다.
:::

:::english
Let $n = 1$, $\sigma$ a natural number, $\kappa$ real, $A_0 > 0$ and $\gamma = \kappa A_0^{2\sigma}$. We consider classical solutions of $i\partial_tu = -\frac12\partial_x^2u + \kappa|u|^{2\sigma}u$.

1. (**The uniform solution**) $U(x, t) = A_0e^{-i\gamma t}$ is a solution.
2. (**Linearisation**) For twice continuously differentiable $w : \mathbb{R}^2 \to \mathbb{C}$, $U(1 + w)$ is a solution if and only if $i\partial_tw = -\frac12\partial_x^2w + 2\sigma\gamma\operatorname{Re}w + \rho(w)$, where $\rho(z) = \gamma(|1 + z|^{2\sigma} - 1)(1 + z) - 2\sigma\gamma\operatorname{Re}z$, and there is $C$ depending only on $\sigma$ and $\gamma$ with $|\rho(z)| \le C|z|^2$ for all $z \in \mathbb{C}$ with $|z| \le 1$. The equation without $\rho$, $(L)$: $i\partial_tw = -\frac12\partial_x^2w + 2\sigma\gamma\operatorname{Re}w$, is called the **linearised equation** around $U$.
3. (**Growth of ripples**) For $q > 0$, $\delta \in \mathbb{R}$ and continuously differentiable $\alpha, \beta : \mathbb{R} \to \mathbb{R}$, $w(x, t) = (\alpha(t) + i\beta(t))\cos(qx + \delta)$ solves $(L)$ if and only if $\alpha' = \frac{q^2}{2}\beta$ and $\beta' = -(\frac{q^2}{2} + 2\sigma\gamma)\alpha$. Let $\Delta = \frac{q^2}{2}(\frac{q^2}{2} + 2\sigma\gamma)$.
   - (i) If $\Delta > 0$, all such solutions are bounded for $t \in \mathbb{R}$, and $\alpha$, $\beta$ oscillate with angular frequency $\sqrt\Delta$.
   - (ii) If $\Delta = 0$, $\beta$ is constant and $\alpha(t) = \alpha(0) + \frac{q^2}{2}\beta(0)t$.
   - (iii) If $\Delta < 0$, there is a solution growing with $\lambda = \sqrt{-\Delta}$: $\alpha(t) = e^{\lambda t}$, $\beta(t) = \frac{2\lambda}{q^2}e^{\lambda t}$.

   If $\kappa \ge 0$, case (i) holds for every $q > 0$. If $\kappa < 0$, cases (i), (ii), (iii) hold for $q^2 > 4\sigma|\gamma|$, $q^2 = 4\sigma|\gamma|$, $q^2 < 4\sigma|\gamma|$ respectively. The $\lambda$ in (iii) is largest at $q^2 = 2\sigma|\gamma|$, where it equals $\sigma|\gamma|$.
4. (**Ripples on a circle**) Let $\kappa < 0$ and $L > 0$. Among the ripples in (3) with period $L$, that is $q = \frac{2\pi m}{L}$ with $m$ a natural number, none is in case (iii) if and only if $L^2\sigma|\gamma| \le \pi^2$.
:::

## 직관

잔잔한 물 위로 고른 물결이 나아갑니다. 그런데 오래 나아가다 보면 물결의 높이가 들쭉날쭉해지고 몇 개씩 무리를 짓기도 합니다. 누가 밀어서가 아니라 고른 상태 자체가 불안정하기 때문입니다. 물결의 높이의 변화를 나타내는 방정식이 이 비선형 방정식이고, 고른 물결에 해당하는 해가 $U$입니다.

모이는 쪽에서 어떤 곳의 세기가 조금 커졌다고 합시다. 그곳의 우물이 깊어지고 주변의 파동을 끌어옵니다. 세기는 더 커집니다. 되먹임이 양의 방향입니다. 한편 퍼짐은 무늬를 지우려 합니다. 퍼짐은 무늬가 촘촘할수록 강하므로, 촘촘한 무늬에서는 퍼짐이 이기고 성긴 무늬에서는 되먹임이 이깁니다. 경계가 $q^2 = 4\sigma|\gamma|$입니다.

그렇다고 가장 성긴 무늬가 가장 빨리 자라는 것은 아닙니다. 무늬가 아주 성기면 파동을 멀리서 끌어와야 하므로 오래 걸립니다. 가장 빠른 것은 가운데쯤에 있고, 처음의 작은 흔들림이 여러 파장을 섞어 가졌다면 얼마 뒤에는 이 파장이 눈에 띄게 됩니다.

흩어지는 쪽에서는 되먹임의 방향이 반대입니다. 세기가 커진 곳은 언덕이 되어 파동을 밀어내므로 무늬가 흔들리기만 합니다.

:::figure{name="modulational-instability-of-plane-waves" alt="위 그림은 파수에 따른 성장률의 곡선이다. 0에서 시작해 파수가 약 1.41일 때 가장 큰 값 1에 이르고 2에서 0으로 내려온 뒤 계속 0이다. 아래 그림은 파수 1.4인 무늬의 진폭이 지수적으로 자라는 곡선이다."}
$\sigma = 1$일 때 (3)의 성장률 $\lambda$와, $\alpha(0) = \beta(0) = 1$인 무늬의 $\alpha(t)$입니다. 자라지 않는 $q$에서는 $\lambda$를 $0$으로 그렸습니다. $\kappa < 0$이면 진폭 $A_0$을 키울수록 자라는 $q$의 범위가 넓어지고 성장이 빨라집니다. $q$를 $2\sqrt{|\gamma|}$보다 크게 하거나 $\kappa \ge 0$으로 두면 무늬는 진동만 합니다.
:::

## 증명

:::idea
$w = \alpha\cos + i\beta\cos$를 넣으면 실수부와 허수부가 계수가 상수인 두 식으로 나뉜다. $\alpha'' = -\Delta\alpha$이므로 $\Delta$의 부호가 모든 것을 정한다.
:::

:::hint
$|1 + z|^2 = 1 + 2\operatorname{Re}z + |z|^2$을 $\sigma$제곱하여 일차인 항을 찾는다.
:::

:::hint
$\lambda^2 = \frac{q^2}{2}\bigl(2\sigma|\gamma| - \frac{q^2}{2}\bigr)$은 합이 일정한 두 수의 곱이다.
:::

:::proof
**(1).** $i\partial_tU = \gamma U = \kappa|U|^{2\sigma}U$이고 $\partial_x^2U = 0$이다.

**(2).** $u = U(1 + w)$이면 $i\partial_tu = \gamma U(1 + w) + iU\partial_tw$이고, $\kappa|u|^{2\sigma}u = \gamma U|1 + w|^{2\sigma}(1 + w)$이다. $u$가 해라는 등식을 $U$로 나누면
$$
\begin{aligned}
i\partial_tw &= -\frac12\partial_x^2w \\
&\quad + \gamma(|1 + w|^{2\sigma} - 1)(1 + w)
\end{aligned}
$$
이고, $\rho$의 정의를 넣은 것이 진술의 식이다. $|1 + z|^{2\sigma} = (1 + 2\operatorname{Re}z + |z|^2)^\sigma$은 $z$, $\overline{z}$의 다항식이고 상수항은 $1$, 일차인 부분은 $2\sigma\operatorname{Re}z$이다. 그래서 $\rho(z)$는 이차 이상의 항만 갖는 다항식이고, $|z| \le 1$에서 계수의 절댓값의 합으로 $|\rho(z)| \le C|z|^2$이다.

**(3).** $w$를 $(L)$에 넣으면 $\cos(qx + \delta)$의 계수에서
$$
i\alpha' - \beta' = \frac{q^2}{2}(\alpha + i\beta) + 2\sigma\gamma\alpha
$$
이고, 실수부와 허수부가 진술의 두 식이다. 이때 $\alpha$, $\beta$는 두 번 연속미분가능하고 $\alpha'' = -\Delta\alpha$, $\beta'' = -\Delta\beta$이다.

(i) $\Delta > 0$이면 $\Delta\alpha^2 + \alpha'^2$과 $\Delta\beta^2 + \beta'^2$의 도함수가 $0$이므로 두 양은 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)) $\alpha$, $\beta$는 유계이다. $\nu = \sqrt\Delta$라 하고 $f(t) = \alpha(t) - \alpha(0)\cos\nu t - \frac{\alpha'(0)}{\nu}\sin\nu t$로 두면 $f'' = -\Delta f$, $f(0) = f'(0) = 0$이므로 같은 까닭으로 $f = 0$이다. $\beta$도 같다. (ii) $q > 0$이므로 $\Delta = 0$은 $\frac{q^2}{2} + 2\sigma\gamma = 0$이라는 말이고 $\beta' = 0$이다. (iii) $\alpha' = \lambda e^{\lambda t} = \frac{q^2}{2}\beta$이고, $\beta' = \frac{2\lambda^2}{q^2}e^{\lambda t} = -\bigl(\frac{q^2}{2} + 2\sigma\gamma\bigr)\alpha$이다.

$\Delta$의 부호는 $\frac{q^2}{2} + 2\sigma\gamma$의 부호와 같다. $\kappa \ge 0$이면 양수이고, $\kappa < 0$이면 $q^2 - 4\sigma|\gamma|$의 부호와 같다. 뒤의 경우 $a = \frac{q^2}{2}$, $b = 2\sigma|\gamma| - \frac{q^2}{2}$로 쓰면 $\lambda^2 = ab$이고 $a + b = 2\sigma|\gamma|$이므로 $\lambda^2 = (\sigma\gamma)^2 - \frac14(a - b)^2$이다. 이것은 $a = b$, 곧 $q^2 = 2\sigma|\gamma|$일 때 가장 크다.

**(4).** $q = \frac{2\pi m}{L}$ 가운데 가장 작은 것은 $\frac{2\pi}{L}$이므로, (iii)인 것이 없는 것은 정확히 $\frac{4\pi^2}{L^2} \ge 4\sigma|\gamma|$일 때이다.
:::

## 예시와 반례

:::example[세기가 $1$인 세제곱 방정식]
$\kappa = -1$, $\sigma = 1$, $A_0 = 1$이면 $\gamma = -1$입니다. 가장 빨리 자라는 무늬는 $q = \sqrt2$, 곧 파장이 $\sqrt2\,\pi \approx 4.44$인 것이고 시각 $1$마다 $e$배가 됩니다. 크기가 $10^{-3}$인 무늬가 $1$쯤의 크기가 되려면 $\ln1000 \approx 6.9$만큼의 시각이 걸립니다.

크기가 $10^{-3}$쯤인 그런 무늬로 원래의 방정식을 수치로 풀면 $t = 3$까지는 무늬의 크기가 $e^t$의 법칙과 네 자리쯤까지 맞습니다. $t = 7$쯤에 $|u|$의 최댓값이 약 $2.3$까지 솟은 뒤, 무늬는 도로 잦아들어 $t = 10$에는 $|u|$가 $0.91$과 $1.10$ 사이로 돌아옵니다. 선형화한 방정식은 처음의 성장만 맞히고 그 뒤의 일은 말하지 않습니다.
:::

:::example[원의 둘레가 짧으면 자라지 않는다]
위의 수에서 (4)의 조건은 $L \le \pi$입니다. 둘레가 $2\pi$인 원이면 $q = 1$인 무늬가 (iii)이고 $\lambda = \sqrt{\frac12\cdot\frac32} = \frac{\sqrt3}{2}$입니다. 계산하는 구간을 짧게 잡으면 방정식에 있는 불안정이 계산에서 보이지 않을 수 있습니다. 반대로 걸음이 크면 방정식에는 없는 성장이 계산에 나타나기도 합니다.
:::

:::counterexample[경계에서는 유계가 아니다]
$\kappa < 0$이고 $q^2 = 4\sigma|\gamma|$이면 지수적으로 자라는 무늬가 없습니다. 그렇다고 모든 무늬가 유계인 것은 아닙니다. $\beta(0) \ne 0$이면 $\alpha(t)$가 시각에 비례하여 커집니다. "지수적으로 자라지 않는다"와 "유계이다"는 다른 말입니다.
:::

:::counterexample[선형화한 방정식만으로 안정하다고 말할 수 없다]
$\kappa > 0$이면 (3)의 무늬는 모두 유계입니다. 그러나 이것만으로 원래의 방정식에서 $U$가 안정하다는 결론은 나오지 않습니다. 세기를 $A_0$에서 $A_0(1 + \varepsilon)$으로 바꾼 고른 해를 보면, $|\gamma|$가 달라져 위상이 조금 다른 빠르기로 돕니다. 시각이 $\frac{1}{\sigma\gamma\varepsilon}$쯤 지나면 두 해의 차는 $A_0$과 비슷한 크기가 됩니다. 크기는 가까이 있어도 위상이 멀어집니다.
:::

(3)은 선형화한 방정식의 해에 대한 말입니다. 모이는 쪽에서 원래의 방정식의 해도 $U$에서 멀어진다는 것은 계산으로는 보이지만 여기서 증명하지 않습니다. 자란 무늬가 [[solitons-of-the-nonlinear-schrodinger-equation|솔리톤]]과 비슷한 봉우리의 줄이 되는 까닭도 증명하지 않습니다. 계산 방법이 스스로 만드는 가짜 성장은 [[split-step-method-for-the-nonlinear-schrodinger-equation|비선형 방정식의 분할 단계 방법]]에서 따로 셉니다.

## 확인 질문

:::check[$\kappa = -2$, $\sigma = 1$, $A_0 = 3$일 때 가장 빨리 자라는 무늬의 $q$와 성장률은?]
$\gamma = -18$이므로 $q^2 = 36$, $q = 6$이고 성장률은 $18$입니다.
:::

:::check[$x$에 따라 변하지 않는 흔들림 $w = \alpha + i\beta$는 $(L)$에서 어떻게 되는가?]
$i(\alpha' + i\beta') = 2\sigma\gamma\alpha$이므로 $\alpha$는 상수이고 $\beta(t) = \beta(0) - 2\sigma\gamma\alpha t$입니다. 세기를 조금 바꾸면 위상이 도는 빠르기가 바뀐다는 것을 나타냅니다. 지수적으로 자라지는 않지만 유계도 아닙니다.
:::
