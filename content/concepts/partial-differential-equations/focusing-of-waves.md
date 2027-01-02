---
title: 초점 맺음과 미분가능성의 손실
title_en: Focusing and Loss of Differentiability
aliases: [파동의 초점, 구면파의 집중, 처음 모양보다 높아지는 파동, focusing of waves, loss of derivatives for the wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35B65", "35B45"]
level: grad
summary: 3차원에서 안으로 모이는 둥근 파동은 처음 모양의 높이와 상관없이 얼마든지 높아질 수 있다. 처음 모양이 두 번 연속미분가능해도 파동이 중심에 모이는 순간에 해가 끝날 수 있다. 에너지는 그동안 변하지 않는다.
requires: [radial-waves, kirchhoff-formula-for-the-wave-equation, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, dalembert-formula, smooth-bump-functions, smooth-map-on-a-subset, rules-for-k-times-continuously-differentiable-maps, k-times-continuously-differentiable, higher-derivative, mean-value-theorem, real-power, interval, norm-in-inner-product-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Higher Odd Dimensional Spaces 절, 자료의 조건은 wave_equ_Rn.tex:765–770, n = 3 의 식은 862–871"
    checked: original
    note: "출처의 n = 3 의 공식은 처음 모양에 세 번 연속미분가능을 요구한다. 이 항목은 그 공식을 반지름만의 함수에 써서, 처음 모양의 크기로 해를 누를 수 없다는 것과 한 번 더 미분가능하다는 조건이 어디에서 쓰이는지를 본다. 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $c$는 양의 실수이다. 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$의 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이다. [[interval|구간]] 위의 실함수가 $k$번 연속미분가능하다는 것은 $k$번 [[higher-derivative|미분가능]]하고 $k$계 도함수가 연속이라는 뜻이다.

1. (**얼마든지 높아진다**) $\eta : \mathbb{R} \to \mathbb{R}$는 [[smooth-map-on-a-subset|매끄럽고]] $0 \le \eta \le 1$이며 $|s| \ge 1$에서 $0$이고 영함수가 아니라 하자. $\Lambda$를 $\eta'$의 최댓값이라 하면 $\Lambda > 0$이다. $0 < \varepsilon \le \frac12$에 대하여
   $$
   f_\varepsilon(x) = \eta\Bigl(\frac{\lVert x \rVert - 1}{\varepsilon}\Bigr)
   $$
   는 $\mathbb{R}^3$에서 매끄럽고 $0 \le f_\varepsilon \le 1$이며 $\lVert x \rVert \ge \frac32$에서 $0$이다. $\mathbb{R}^3 \times \mathbb{R}$에서 초깃값이 $f_\varepsilon$, $0$인 해를 $u_\varepsilon$이라 하면, $\bigl|ct - 1\bigr| < \varepsilon$인 어떤 $t$에서
   $$
   u_\varepsilon(0, t) \ge \frac{(1 - \varepsilon)\Lambda}{\varepsilon}
   $$
   이다. 따라서 $T > \frac1c$이면, 공 밖에서 $0$인 모든 매끄러운 처음 모양 $f$와 처음 속도 $0$의 해에 대하여
   $$
   \sup_{x,\ 0 \le t \le T} |u(x, t)| \le C\,\sup_x |f(x)|
   $$
   가 성립하는 실수 $C$는 없다.
2. (**두 번 연속미분가능한 것으로는 모자라다**) $T > 0$이고 $\hat{f} : [0, \infty) \to \mathbb{R}$가 연속이며 $f(x) = \hat{f}(\lVert x \rVert)$라 하자.
   - (i) $\mathbb{R}^3 \times [0, T]$에서 초깃값이 $f$, $0$인 해가 있으면 $\hat{f}$는 열린구간 $(0, cT)$에서 세 번 연속미분가능하다.
   - (ii) $s_+ = \max(s, 0)$으로 쓰고, $\chi : \mathbb{R} \to \mathbb{R}$는 매끄럽고 $s \le 2$에서 $1$, $s \ge 3$에서 $0$이라 하자.
     $$
     f(x) = (\lVert x \rVert - 1)_+^{5/2}\,\chi(\lVert x \rVert)
     $$
     는 $\mathbb{R}^3$에서 두 번 연속미분가능하고 $\lVert x \rVert \ge 3$에서 $0$이며 $\lVert x \rVert \le 1$에서도 $0$이다. $\mathbb{R}^3 \times [0, \frac1c)$에서는 초깃값이 $f$, $0$인 해가 정확히 하나 있다. 그러나 $T > \frac1c$이면 $\mathbb{R}^3 \times [0, T]$에서 그런 해는 없다.
3. (**에너지는 그대로이다**) (1)의 $u_\varepsilon$과 (2)의 (ii)의 $\mathbb{R}^3 \times [0, \frac1c)$의 해에서, [[finite-propagation-speed-of-waves|에너지]] $\mathfrak{E}_u(t)$는 모든 시각 $t$에서
   $$
   \frac{c^2}{2}\int_{\mathbb{R}^3} \lVert \operatorname{grad} f(x) \rVert^2\,dx
   $$
   이다. 여기서 $f$는 그 해의 처음 모양이다.
:::

:::english
The space dimension is $3$ and $c > 0$.

1. (**Arbitrarily high**) Let $\eta : \mathbb{R} \to \mathbb{R}$ be smooth, $0 \le \eta \le 1$, zero for $|s| \ge 1$ and not the zero function, and let $\Lambda > 0$ be the maximum of $\eta'$. For $0 < \varepsilon \le \frac12$ the function $f_\varepsilon(x) = \eta\bigl(\frac{\lVert x \rVert - 1}{\varepsilon}\bigr)$ is smooth on $\mathbb{R}^3$, $0 \le f_\varepsilon \le 1$, and zero for $\lVert x \rVert \ge \frac32$. If $u_\varepsilon$ is the solution on $\mathbb{R}^3 \times \mathbb{R}$ with initial data $f_\varepsilon$, $0$, then $u_\varepsilon(0, t) \ge \frac{(1 - \varepsilon)\Lambda}{\varepsilon}$ for some $t$ with $|ct - 1| < \varepsilon$. Hence for $T > \frac1c$ there is no real $C$ such that $\sup_{x, 0 \le t \le T}|u(x, t)| \le C\sup_x|f(x)|$ for all smooth $f$ vanishing outside a ball, $u$ being the solution with initial data $f$, $0$.
2. (**Twice continuously differentiable is not enough**) Let $T > 0$, $\hat{f} : [0, \infty) \to \mathbb{R}$ continuous and $f(x) = \hat{f}(\lVert x \rVert)$. (i) If there is a solution on $\mathbb{R}^3 \times [0, T]$ with initial data $f$, $0$, then $\hat{f}$ is three times continuously differentiable on the open interval $(0, cT)$. (ii) Let $\chi$ be smooth, $1$ for $s \le 2$ and $0$ for $s \ge 3$. The function $f(x) = (\lVert x \rVert - 1)_+^{5/2}\chi(\lVert x \rVert)$ is twice continuously differentiable on $\mathbb{R}^3$ and zero for $\lVert x \rVert \ge 3$ and for $\lVert x \rVert \le 1$. On $\mathbb{R}^3 \times [0, \frac1c)$ there is exactly one solution with initial data $f$, $0$, but for $T > \frac1c$ there is none on $\mathbb{R}^3 \times [0, T]$.
3. (**The energy does not change**) For $u_\varepsilon$ in (1) and for the solution on $\mathbb{R}^3 \times [0, \frac1c)$ in (2)(ii), the energy $\mathfrak{E}_u(t)$ equals $\frac{c^2}{2}\int_{\mathbb{R}^3} \lVert \operatorname{grad} f(x) \rVert^2\,dx$ at every time, $f$ being the initial shape.
:::

## 직관

찻잔 가장자리를 톡 치면 둥근 물결이 가운데로 모여 작은 물기둥이 솟습니다. 가장자리에서는 낮던 물결이 가운데에서는 높습니다. 세 차원의 둥근 파동도 그렇습니다. 반지름이 $1$인 얇은 껍질에 높이 $1$의 물결을 놓으면 절반은 안으로 들어가고, 껍질이 줄어드는 만큼 물결은 높아집니다.

얼마나 높아지는지는 껍질의 두께 $\varepsilon$에 달려 있습니다. 반지름이 $r$일 때 안으로 가는 물결의 높이는 $\frac1r$에 비례해 자라는데, 이 성장은 물결이 중심에 닿아 나가는 물결과 겹칠 때, 곧 $r$가 $\varepsilon$만 해질 때 멈춥니다. 그래서 가장 높은 값이 $\frac1\varepsilon$ 정도입니다.

같은 일이 매끄러움에도 일어납니다. 원점의 값 $\hat{f}(ct) + ct\,\hat{f}'(ct)$에는 처음 모양의 도함수가 들어 있습니다. 껍질 위에서는 두 번까지 괜찮던 미분이 중심에서는 한 번 모자라게 됩니다. 사방의 작은 거칠음이 한 점에 한꺼번에 도착해 더해지는 것입니다.

에너지는 값의 높이가 아니라 기울기와 속도의 제곱을 공간 전체에서 더한 것입니다. 중심은 높지만 아주 좁으므로 에너지는 그대로입니다. 여러 차원의 파동을 높이가 아니라 에너지로 재는 까닭이 여기에 있습니다.

## 증명

:::idea
반지름만의 처음 모양에서는 원점의 값이 $\hat{f}(ct) + ct\,\hat{f}'(ct)$이다. 이 식이 처음 모양의 기울기를 담고 있다는 것이 (1)이고, 해가 있으면 이 식이 두 번 연속미분가능해야 한다는 것이 (2)이다.
:::

:::hint
(2)의 (i)에서 $s\hat{f}(s)$의 도함수가 두 번 연속미분가능하다는 것을 읽어 낸다.
:::

:::hint
(2)의 (ii)에서 $t < \frac1c$이면 원점 둘레에는 아직 파동이 닿지 않았다. 원점 밖에서는 $\lVert x \rVert$를 곱한 것이 줄의 파동이다.
:::

:::proof
**1의 증명.** $\eta$는 어떤 점 $s_1 \in (-1, 1)$에서 양수이고 $\eta(-1) = 0$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $\eta'$은 어떤 점에서 양수이다. $\eta'$은 연속이고 $|s| > 1$에서 $0$이므로 최댓값 $\Lambda > 0$이 있고, $\eta'(s_0) = \Lambda$인 $s_0 \in (-1, 1)$이 있다.

$\hat{f}(s) = \eta\bigl(\frac{|s| - 1}{\varepsilon}\bigr)$는 짝함수이고 $|s| \le \frac12$에서 $0$이며 매끄럽다. $f_\varepsilon(x) = \hat{f}(\lVert x \rVert)$는 원점 둘레에서 $0$이고 원점 밖에서 매끄러운 함수의 합성이므로 매끄럽다. [[radial-waves|3차원의 구면파]]의 (2)에 의해
$$
u_\varepsilon(0, t) = \hat{f}(ct) + ct\,\hat{f}'(ct)
$$
이다. $ct = 1 + \varepsilon s_0$로 잡으면 $|ct - 1| < \varepsilon$이고, $\hat{f} \ge 0$이며 $\hat{f}'(ct) = \frac{\Lambda}{\varepsilon}$이므로
$$
\begin{aligned}
u_\varepsilon(0, t) &\ge (1 + \varepsilon s_0)\,\frac{\Lambda}{\varepsilon} \\
&\ge \frac{(1 - \varepsilon)\Lambda}{\varepsilon}
\end{aligned}
$$
이다. $T > \frac1c$이면 $\varepsilon$이 작을 때 이 $t$는 $[0, T]$에 든다. $\sup f_\varepsilon \le 1$인데 $\varepsilon \to 0$일 때 오른쪽은 한없이 커지므로 적은 $C$는 없다. 이런 $\eta$가 있다는 것은 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)이다.

**2의 증명.** (i) $u$를 그런 해라 하자. [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (6)에 의해 $f$는 연속미분가능하다. 따라서 $\hat{f}$는 $(0, \infty)$에서 연속미분가능하고, $\lVert y \rVert = s > 0$이면 $\langle \operatorname{grad} f(y), y/s \rangle = \hat{f}'(s)$이다. [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (4)를 $x = 0$에서 쓰면 $0 < t \le T$에서
$$
u(0, t) = \hat{f}(ct) + ct\,\hat{f}'(ct)
$$
이다. $u$는 $\mathbb{R}^3 \times (0, T)$에서 두 번 연속미분가능하므로 왼쪽은 $(0, T)$에서 $t$의 두 번 연속미분가능한 함수이다. 곧 $(0, cT)$에서 $F(s) = s\hat{f}(s)$의 도함수 $F'(s) = \hat{f}(s) + s\hat{f}'(s)$는 두 번 연속미분가능하고, $F$는 세 번 연속미분가능하다. $\hat{f}(s) = F(s)/s$도 그렇다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (3)과 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (4)).

(ii) $p(s) = (s - 1)_+^{5/2}$은 $\mathbb{R}$에서 두 번 연속미분가능하고 $s \le 1$에서 $0$이다. 실제로 $s > 1$에서 $p'(s) = \frac52(s - 1)^{3/2}$, $p''(s) = \frac{15}{4}(s - 1)^{1/2}$이고([[real-power|양수의 실수 거듭제곱]]) $s \to 1$일 때 $0$으로 가며, $s = 1$에서의 미분계수도 몫의 극한으로 $0$이다. $\hat{f} = p\chi$라 하면 $f$는 $\lVert x \rVert < 1$에서 $0$이고 원점 밖에서 두 번 연속미분가능한 함수의 합성이므로 두 번 연속미분가능하다.

*$\frac1c$ 전까지.* $F : \mathbb{R} \to \mathbb{R}$를 $F(s) = s\hat{f}(|s|)$로 정하면 $F$는 홀함수이고 두 번 연속미분가능하며 $|s| \le 1$에서 $0$이다. $J = (-\frac1c, \frac1c)$라 하고 $x \ne 0$, $r = \lVert x \rVert$, $t \in J$에서
$$
u(x, t) = \frac{F(r + ct) + F(r - ct)}{2r}
$$
로, $u(0, t) = 0$으로 정하자. 3차원의 구면파의 (1)의 (ii)를 $a = 0$, $b = \infty$로 쓰면 $u$는 $(\mathbb{R}^3 - \{0\}) \times J$에서 해이다. $r < 1 - c|t|$이면 $|r \pm ct| < 1$이므로 $u = 0$이다. 곧 점 $(0, t)$마다 그 둘레에서 $u$는 $0$이고, $u$는 $\mathbb{R}^3 \times J$에서 해이다. $u(x, 0) = F(r)/r = f(x)$이고
$$
\partial_tu(x, 0) = \frac{c\,F'(r) - c\,F'(r)}{2r} = 0
$$
이다. $[0, \frac1c)$로 제한한 것이 구하는 해이고, 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다.

*$\frac1c$을 지나면.* $T > \frac1c$이고 $\mathbb{R}^3 \times [0, T]$의 해가 있다면 (i)에 의해 $\hat{f}$는 $1$을 품는 구간 $(0, cT)$에서 세 번 연속미분가능하다. 그러나 $1 < s < 2$에서 $\hat{f}'''(s) = \frac{15}{8}(s - 1)^{-1/2}$은 $s \to 1$일 때 한없이 커지므로 모순이다.

**3의 증명.** 두 해의 초깃값은 어떤 공 밖에서 $0$이고 외력은 $0$이므로 유한한 전파 속도와 유일성의 (4)에 의해 $\mathfrak{E}_u$는 상수함수이다. $t = 0$에서 $\partial_tu = 0$이므로 값은 적은 적분이다.
:::

## 예시와 반례

:::example[높이는 커지고 에너지도 커지는 까닭]
(1)에서 $f_\varepsilon$의 높이는 늘 $1$ 이하이지만 에너지는 $\varepsilon$에 따라 다릅니다. 기울기는 $\frac1\varepsilon$ 정도이고 껍질의 부피는 $\varepsilon$ 정도이므로 에너지는 $\frac1\varepsilon$ 정도입니다. 극좌표로 계산하면
$$
\begin{aligned}
&\frac{c^2}{2}\int \lVert \operatorname{grad} f_\varepsilon \rVert^2 \\
&\ = \frac{2\pi c^2}{\varepsilon}\int_{-1}^{1} (1 + \varepsilon s)^2\,\eta'(s)^2\,ds
\end{aligned}
$$
입니다. 처음 모양의 높이는 에너지가 얼마나 큰지를 말해 주지 않습니다.
:::

:::example[한 차원과 견주기]
한 차원에서는 처음 속도가 $0$이면 [[dalembert-formula|달랑베르 공식]]의 (3)에 의해 $|u(x, t)| \le \sup|f|$입니다. 상수 $C = 1$로 충분합니다. $f$가 두 번 연속미분가능하면 해는 모든 시각에 있습니다. 한 차원에는 모일 점이 없기 때문입니다.
:::

:::counterexample[모이기 전과 모인 뒤]
(2)의 (ii)의 해는 $t < \frac1c$에서 아무 문제가 없습니다. 원점의 값은 $0$입니다. $t > \frac1c$인 시각까지 해가 있다고 하면 원점의 값은 $\tau = ct - 1 > 0$이 작을 때 $\tau^{5/2} + \frac52(1 + \tau)\tau^{3/2}$이어야 합니다. 이 함수는 연속미분가능하지만 $\tau \to 0$일 때 이계도함수가 한없이 커집니다. 원점의 점은 시각 $\frac1c$의 바로 뒤에 한없이 큰 가속도를 가져야 하므로 방정식의 고전적인 해가 될 수 없습니다.
:::

:::counterexample[처음 모양의 크기에 기울기를 더하면]
(1)의 마지막 말은 오른쪽을 $C\sup|f|$로 적었기 때문에 거짓입니다. 오른쪽을 $\sup|f| + cT\sup\lVert \operatorname{grad} f \rVert$로 바꾸면 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (3)에 의해 참입니다. 해의 값을 누르는 데 처음 모양의 도함수 하나가 필요합니다.
:::

## 확인 질문

:::check[(1)의 예에서 $T < \frac1c$인 동안에도 해가 얼마든지 높아집니까?]
이 예에서는 아닙니다. $cT < 1$이면 $\varepsilon$이 작을 때 안으로 가는 물결이 반지름 $1 - cT - \varepsilon$보다 안쪽에 아직 닿지 않았고, $r$에 반비례하는 성장은 $\frac{1}{1 - cT}$의 몇 배에 그칩니다. 다만 껍질의 반지름을 $1$ 대신 더 작은 수로 잡으면 더 짧은 시간에 모입니다.
:::

:::check[$\mathbb{R}^3 \times [0, T]$에서 $T < \frac1c$일 때 (2)의 (i)은 (ii)의 $f$에 대하여 무엇을 요구합니까?]
$\hat{f}$가 $(0, cT)$에서 세 번 연속미분가능할 것을 요구합니다. $cT < 1$이면 그곳에서 $\hat{f} = 0$이므로 저절로 성립합니다. 그래서 해가 있는 것과 어긋나지 않습니다.
:::
