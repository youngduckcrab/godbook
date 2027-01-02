---
title: 엔트로피 해의 감소
title_en: Decay of Entropy Solutions
aliases: [엔트로피 해의 감쇠, 주기 자료의 감소, 충격파에 의한 감소, decay of entropy solutions, decay for periodic data, decay of scalar conservation laws]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35B40", "35L67"]
level: grad
summary: 유량함수의 이계도함수가 양수로 아래에서 눌리면 엔트로피 해는 시간이 지나며 평평해진다. 주기인 초깃값의 해는 시각에 반비례하여 평균으로 가고, 적분가능한 초깃값의 해는 시각의 제곱근에 반비례하여 영으로 간다. 상수까지 줄일 수 없고, 유량함수가 일차식이면 줄지 않는다.
requires: [lax-oleinik-formula, entropy-solution, integrable-functions-continuous-in-time, integral-on-an-open-set, l1-contraction-for-entropy-solutions, rankine-hugoniot-condition, entropy-condition-for-shocks, wave-interactions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Asymptotic Behaviour (1460–1509행)"
    checked: original
    note: "콤팩트한 받침의 초깃값에서 시각의 제곱근에 반비례하는 감소와, 주기인 초깃값에서 시각에 반비례하는 감소를 증명 없이 적는다. 주기인 경우의 상한 1/(ky) 에는 주기 P 가 들어 있지 않은데, 이 항목의 (3)의 (ii)처럼 주기에 비례하는 예가 있으므로 이 항목의 상한에는 주기가 있다. 진술의 상수와 증명은 이 사이트에서 썼다."
  - ref: bec-khanin-burgers-turbulence
    loc: "3.2절과 Fig. 7 (p.11)"
    checked: original
    note: "주기인 버거스 방정식의 해가 긴 시간 뒤에 주기마다 충격파 하나와 기울기가 시각의 역수인 비탈이 되고 에너지가 시각의 제곱에 반비례한다는 설명을 (1), (3)의 (ii)와 견주었다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers.ipynb 칸 30"
    checked: original
    note: "출처는 언덕 모양의 초깃값에서 앞쪽에 충격파가 생기고 뒤쪽이 희박파로 퍼지는 것을 수치해의 움직이는 그림으로 보인다. (2)의 적분가능한 초깃값의 한 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F$, $\theta$, $f$와 랙스–올레이닉 함수 $u : E_\infty \to \mathbb{R}$는 [[lax-oleinik-formula|랙스–올레이닉 공식]]의 것이다. 곧 $F$는 두 번 연속미분가능하고 모든 점에서 $F'' \ge \theta > 0$이며, $f : \mathbb{R} \to \mathbb{R}$는 유계이고 상자마다 적분가능하며, $u$는 초깃값이 $f$인 $F$의 [[entropy-solution|엔트로피 해]]이다. 초깃값이 $f$인 다른 엔트로피 해는 모두 $u$와 거의 같다. 실수 $a$에 대하여 $a^+ = \max(a, 0)$, $a^- = \max(-a, 0)$이고, $\int_{\mathbb{R}}$은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다.

다음이 성립한다.

1. (**주기인 초깃값**) $\ell > 0$이고 모든 $x$에서 $f(x + \ell) = f(x)$라 하자. $\bar f = \tfrac{1}{\ell}\int_0^\ell f$로 둔다.
   - (i) 모든 $t \ge 0$과 $x$에서 $u(x + \ell, t) = u(x, t)$이고
     $$
     \int_x^{x + \ell} u(z, t)\,dz = \ell\bar f
     $$
     이다.
   - (ii) 모든 $t > 0$과 $x$, $x'$에서
     $$
     \begin{gathered}
     |u(x, t) - \bar f| \le \frac{\ell}{2\theta t}, \\
     |u(x, t) - u(x', t)| \le \frac{\ell}{\theta t}
     \end{gathered}
     $$
     이다.
2. (**적분가능한 초깃값**) $f$가 $\mathbb{R}$에서 절대적분가능하면 모든 $t > 0$과 $x$에서
   $$
   \begin{aligned}
   &-\sqrt{\frac{2}{\theta t}\int_{\mathbb{R}} f^-} \le u(x, t) \\
   &\quad \le \sqrt{\frac{2}{\theta t}\int_{\mathbb{R}} f^+}
   \end{aligned}
   $$
   이다.
3. (상수를 줄일 수 없다) $F(s) = \tfrac12s^2$, $\theta = 1$이라 하자.
   - (i) $f$가 $[0, 1)$에서 $1$, 나머지에서 $0$이면 $t \ge 2$일 때 $\sup_x u(x, t) = \sqrt{2/t}$이다. 곧 (2)의 오른쪽 부등식의 상한이 이 값이다.
   - (ii) $\ell > 0$이고 $f$가 $-\tfrac{\ell}{2} \le x < \tfrac{\ell}{2}$에서 $f(x) = x$이고 모든 $x$에서 $f(x + \ell) = f(x)$이면, $\bar f = 0$이고 $\sup_x |u(x, t)| = \tfrac{\ell}{2(1 + t)}$이다.
4. (일차식인 유량함수) $c$, $d$가 실수이고 $F_0(s) = cs + d$이며 $f$가 유계이고 연속미분가능하면, $(x, t)$에서의 값이 $f(x - ct)$인 함수는 초깃값이 $f$인 $F_0$의 엔트로피 해이다. 그 상한과 하한은 시각에 따라 변하지 않는다.
:::

:::english
$F$, $\theta$, $f$ and the Lax–Oleinik function $u : E_\infty \to \mathbb{R}$ are those of the item on the Lax–Oleinik formula: $F$ is twice continuously differentiable with $F'' \ge \theta > 0$ everywhere, $f : \mathbb{R} \to \mathbb{R}$ is bounded and integrable on every box, and $u$ is an entropy solution of $F$ with initial value $f$; every other entropy solution with initial value $f$ is almost equal to $u$. For real $a$ put $a^+ = \max(a, 0)$, $a^- = \max(-a, 0)$; $\int_{\mathbb{R}}$ is that of the item on integrals over an open set. The following hold.

1. (**Periodic initial values**) Let $\ell > 0$ and $f(x + \ell) = f(x)$ for all $x$, and put $\bar f = \tfrac{1}{\ell}\int_0^\ell f$. (i) For all $t \ge 0$ and $x$, $u(x + \ell, t) = u(x, t)$ and $\int_x^{x + \ell} u(z, t)\,dz = \ell\bar f$. (ii) For all $t > 0$ and $x$, $x'$, $|u(x, t) - \bar f| \le \frac{\ell}{2\theta t}$ and $|u(x, t) - u(x', t)| \le \frac{\ell}{\theta t}$.
2. (**Integrable initial values**) If $f$ is absolutely integrable on $\mathbb{R}$, then $-\sqrt{\frac{2}{\theta t}\int_{\mathbb{R}} f^-} \le u(x, t) \le \sqrt{\frac{2}{\theta t}\int_{\mathbb{R}} f^+}$ for all $t > 0$ and $x$.
3. (The constants cannot be reduced) Let $F(s) = \tfrac12s^2$ and $\theta = 1$. (i) If $f$ is $1$ on $[0, 1)$ and $0$ elsewhere, then $\sup_x u(x, t) = \sqrt{2/t}$ for $t \ge 2$; the supremum is the bound on the right in (2). (ii) If $\ell > 0$, $f(x) = x$ for $-\tfrac{\ell}{2} \le x < \tfrac{\ell}{2}$ and $f(x + \ell) = f(x)$ for all $x$, then $\bar f = 0$ and $\sup_x |u(x, t)| = \tfrac{\ell}{2(1 + t)}$.
4. (Affine fluxes) If $c$, $d$ are real, $F_0(s) = cs + d$ and $f$ is bounded and continuously differentiable, then the function with value $f(x - ct)$ at $(x, t)$ is an entropy solution of $F_0$ with initial value $f$. Its supremum and infimum do not change with time.
:::

## 직관

이 방정식에는 마찰이 보이지 않습니다. 그런데도 해는 평평해집니다. 매끄러운 동안에는 값이 특성직선을 따라 그대로 옮겨 가므로 최댓값이 줄지 않습니다. 값을 없애는 것은 충격파입니다. 특성직선이 충격파로 들어가면 그 직선이 싣고 온 값은 사라집니다. 버거스 방정식에서 큰 값은 빨리 움직여 앞에 있는 충격파를 따라잡습니다.

계산은 짧습니다. 시각 $t$의 그래프는 오르막의 기울기가 $\tfrac{1}{\theta t}$ 이하입니다. 주기가 $\ell$이면 오를 수 있는 거리가 $\ell$뿐이므로 가장 높은 곳과 낮은 곳의 차가 $\tfrac{\ell}{\theta t}$을 넘지 못합니다. 적분가능한 경우에는 높이 $m$인 봉우리의 왼쪽에 기울기 $\tfrac{1}{\theta t}$인 삼각형이 들어가야 하고, 그 넓이 $\tfrac12m \cdot m\theta t$가 처음 넓이보다 클 수 없습니다.

두 경우의 빠르기가 다릅니다. 주기인 초깃값은 $\tfrac1t$로, 덩어리 하나는 $\tfrac{1}{\sqrt t}$로 줄어듭니다. 물결이 온 직선에 퍼져 있는 쪽이 덩어리 하나보다 빨리 사라진다는 말이라 뜻밖으로 들릴 수 있습니다. 주기인 경우에는 봉우리가 바로 옆의 골짜기와 상쇄됩니다. 덩어리는 상쇄할 상대가 없어 넓게 퍼지는 수밖에 없습니다.

## 증명

:::idea
모두 랙스–올레이닉 공식의 (3), 곧 $x_1 < x_2$이면 $u(x_2, t) - u(x_1, t) \le \tfrac{x_2 - x_1}{\theta t}$라는 부등식에서 나온다. 주기인 경우에는 이것을 한 주기에서 평균하고, 적분가능한 경우에는 봉우리 아래에 들어가는 삼각형의 넓이를 [[l1-contraction-for-entropy-solutions|L¹ 축소]]로 누른다.
:::

:::hint
(1)의 (ii)에서는 $u(z, t) - u(x, t) \le \tfrac{z - x}{\theta t}$를 $x < z < x + \ell$에서 적분하세요.
:::

:::hint
(2)에서는 $u(x_0, t) = m > 0$일 때 $x_0$의 왼쪽에서 $u$가 얼마 이상이어야 하는지 적어 보세요.
:::

:::proof
랙스–올레이닉 공식의 글자 $h(y) = \int_0^y f$, $\mathsf{L}$, $w$, $y^+$를 쓴다.

**1의 증명.** (i) $t = 0$이면 분명하다. $f$가 주기 $\ell$을 가지므로 $h(y + \ell) = h(y) + \ell\bar f$이다. $t > 0$일 때
$$
\begin{aligned}
&t\,\mathsf{L}\Bigl(\frac{(x + \ell) - (y + \ell)}{t}\Bigr) + h(y + \ell) \\
&\ = t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + h(y) + \ell\bar f
\end{aligned}
$$
이므로 $y$가 $(x, t)$의 최소점인 것과 $y + \ell$이 $(x + \ell, t)$의 최소점인 것은 같은 말이다. 따라서 $y^+(x + \ell, t) = y^+(x, t) + \ell$이고 $u(x + \ell, t) = u(x, t)$이다. 또 $w(x + \ell, t) = w(x, t) + \ell\bar f$이므로 그 공식의 (4)에 의해 적분의 식을 얻는다.

(ii) $x < z < x + \ell$에서 $u(z, t) - u(x, t) \le \tfrac{z - x}{\theta t}$이다. $z$에 대하여 적분하고 $\ell$로 나누면 (i)에 의해 $\bar f - u(x, t) \le \tfrac{\ell}{2\theta t}$이다. $x - \ell < z < x$에서 $u(x, t) - u(z, t) \le \tfrac{x - z}{\theta t}$를 적분하면 $u(x, t) - \bar f \le \tfrac{\ell}{2\theta t}$이다. 둘째 부등식은 첫째를 두 번 쓴 것이다.

**2의 증명.** 값이 늘 $0$인 함수는 엔트로피 해이다(엔트로피 해의 (4)). L¹ 축소의 (3)에 의해 모든 $a \le b$에서
$$
\begin{aligned}
\int_a^b u^+(x, t)\,dx &\le \int_{\mathbb{R}} f^+, \\
\int_a^b u^-(x, t)\,dx &\le \int_{\mathbb{R}} f^-
\end{aligned}
$$
이다. $u(x_0, t) = m > 0$이라 하자. $x_0 - m\theta t \le x \le x_0$이면
$$
u(x, t) \ge m - \frac{x_0 - x}{\theta t} \ge 0
$$
이므로, 이 구간에서 적분하면 $\tfrac12m^2\theta t \le \int_{\mathbb{R}} f^+$이다. 이것이 오른쪽 부등식이고, $u(x_0, t) \le 0$이면 분명하다. $u(x_0, t) = -m < 0$이면 $x_0 \le x \le x_0 + m\theta t$에서 $u(x, t) \le -m + \tfrac{x - x_0}{\theta t} \le 0$이므로 같은 방법으로 왼쪽 부등식을 얻는다.

**3의 증명.** (i) $\int f^+ = 1$이므로 (2)에 의해 $u \le \sqrt{2/t}$이다. [[wave-interactions|파의 만남을 따라가는 방법]]의 (다)의 함수는 같은 초깃값의 엔트로피 해이므로 $u$와 거의 같고, $t \ge 2$일 때 $0 < x < \sqrt{2t}$에서 값이 $\tfrac{x}{t}$이며 연속이다. 랙스–올레이닉 공식의 (5)에 의해 $u(\cdot, t)$는 가산인 집합 밖에서 연속이므로, [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 (4)의 (iv)에 의해 그런 $x$에서 $u(x, t) = \tfrac{x}{t}$이다. $x$를 $\sqrt{2t}$에 가깝게 잡으면 $\sup_x u(x, t) \ge \sqrt{2/t}$이다.

(ii) $\bar f = 0$은 분명하다. $v$를 $-\tfrac{\ell}{2} \le x < \tfrac{\ell}{2}$에서 $v(x, t) = \tfrac{x}{1 + t}$이고 $x$에 대하여 주기 $\ell$을 갖는 함수라 하자. 수직인 반직선 $x = \tfrac{\ell}{2} + k\ell$($k$는 정수) 밖에서 $v$는 연속미분가능하고
$$
\begin{aligned}
\partial_2v + v\,\partial_1v &= -\frac{x}{(1 + t)^2} + \frac{x}{(1 + t)^2} \\
&= 0
\end{aligned}
$$
이다(한 주기에서 적었다). 반직선에서 왼쪽 값은 $\tfrac{\ell}{2(1 + t)}$, 오른쪽 값은 그 부호를 바꾼 것이므로 빠르기 $0$으로 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]이 성립하고, 왼쪽 값이 더 크므로 올레이닉 조건도 성립한다([[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 (4)). 그 항목의 (1)에 의해 $v$는 초깃값이 $f$인 엔트로피 해이고 $u$와 거의 같다. (i)에서와 같이 반직선 밖의, $u(\cdot, t)$가 연속인 점에서 $u = v$이므로 $\sup_x |u(x, t)| \ge \tfrac{\ell}{2(1 + t)}$이다. 거꾸로 $|u(x_0, t)|$가 이 수보다 크다고 하자. 랙스–올레이닉 공식의 (3)에 의해 $u(\cdot, t)$는 모든 점에서 한쪽 극한을 가지고 $u(x_0, t)$는 오른쪽 극한과 왼쪽 극한 사이에 있는데, 두 극한의 절댓값은 모두 $\tfrac{\ell}{2(1 + t)}$ 이하이므로 모순이다.

**4의 증명.** $v(x, t) = f(x - ct)$는 유계이고 연속미분가능하며 $\partial_2v + c\,\partial_1v = 0$이므로 엔트로피 해의 (4)에 의해 엔트로피 해이다. 시각마다 $v(\cdot, t)$는 $f$를 옮긴 것이므로 상한과 하한이 같다.
:::

## 예시와 반례

:::example[톱니 물결]
(3)의 (ii)에서 $\ell = 2$이면 처음 높이는 $1$이고 시각 $t$의 높이는 $\tfrac{1}{1 + t}$입니다. (1)의 상한은 $\tfrac1t$입니다. $t = 1$이면 $\tfrac12$과 $1$로 차이가 크지만 $t = 9$이면 $\tfrac1{10}$과 $\tfrac19$로 가까워집니다. 톱니의 오르막은 $x/(1 + t)$로 누워 가고, 내려가는 절벽은 제자리에 서서 양쪽에서 들어오는 값을 없앱니다.
:::

:::example[처음 높이를 잊는다]
$F(s) = \tfrac12s^2$이고 초깃값이 $0 \le x < \tfrac1K$에서 $K$, 나머지에서 $0$이라 합시다($K > 0$). 넓이는 $K$가 무엇이든 $1$입니다. (2)에 의해 시각 $t$의 높이는 $\sqrt{2/t}$ 이하이고 이 상한에는 $K$가 없습니다. $K = 100$이어도 $t = 2$에는 높이가 $1$을 넘지 못합니다.
:::

:::counterexample[높이는 줄어도 넓이는 줄지 않는다]
$F(s) = \tfrac12s^2$이고 $f$가 $[0, 1)$에서 $1$, 나머지에서 $0$이면 높이는 $\sqrt{2/t}$로 $0$에 가지만 $\int_{\mathbb{R}} |u(x, t)|\,dx$는 모든 시각에 $1$입니다. $u \ge 0$이고 전체 적분이 보존되기 때문입니다. 해가 $0$으로 간다는 말은 높이에 대한 말이고, L¹의 뜻으로는 이 해는 $0$으로 가지 않습니다.
:::

## 확인 질문

:::check[주기인 초깃값에서 봉우리를 그대로 두고 주기만 두 배로 늘이면 (1)의 상한은 어떻게 되는가?]
$\ell$에 비례하므로 두 배가 됩니다. 초깃값의 높이는 상한에 들어가지 않습니다. 물결의 길이가 길수록 오르막이 길고, 특성직선이 충격파에 닿는 데 시간이 더 걸립니다.
:::

:::check[F가 볼록하지만 F''이 0이 되는 점이 있으면 이 증명의 어디를 쓸 수 없는가?]
$\theta > 0$을 잡을 수 없으므로 올라가는 기울기를 $\tfrac{1}{\theta t}$로 누르는 부등식을 쓸 수 없습니다. (4)는 $F''$이 모든 점에서 $0$인 끝의 경우이고, 그때는 해가 전혀 줄지 않습니다.
:::
