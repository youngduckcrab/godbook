---
title: 끌린 진행파와 밀린 진행파
title_en: Pulled and Pushed Waves
aliases: [끌린 진행파, 밀린 진행파, 선형 퍼짐 빠르기, pulled front, pushed front, pulled wave, pushed wave, linear spreading speed]
kind: theorem
field: partial-differential-equations
msc: ["35C07", "35K57", "34C37"]
level: grad
summary: 가장 느린 진행파의 빠르기가 0 가까이에서 선형으로 바꾼 방정식이 주는 값과 같으면 끌린 진행파, 그보다 크면 밀린 진행파라 한다. 한 매개변수를 둔 반응항에서 경계를 정확히 찾고, 가장 느린 진행파는 가파른 꼬리를, 더 빠른 진행파는 완만한 꼬리를 갖는다는 것을 증명한다.
requires: [travelling-wave-of-reaction-diffusion, slope-equation-of-a-travelling-wave, types-of-scalar-reaction-terms, minimal-speed-of-monostable-waves, explicit-travelling-fronts]
proof: full
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절의 pulled 와 pushed 의 정의 (pp.2–3), 2절 식 (2.8)–(2.10) (p.5), 2.1절 Remark 1 의 b) (p.7)"
    checked: original
    note: "출처는 가장 느린 빠르기보다 빠른 진행파도 모두 pulled 라고 부르고, 이 항목은 가장 느린 진행파에만 두 이름을 쓴다. (1)의 식은 출처의 Remark 1 의 b) 에 a ≥ 0 인 경우로 있고(출처의 a 가 ν 이다), 출처는 이것을 문헌에서 인용한다. 출처의 λ−(c), λ+(c) 가 이 항목의 κ−(c), κ+(c) 이다. 출처는 f′(1) < 0 을 가정하고 φ 자체의 주된 항을 문헌에서 인용하며, (2)는 −φ′/φ 의 극한만 말한다. 끌린 진행파의 빠르기가 0 에서 선형으로 바꾼 방정식의 해의 빠르기와 같다는 p.2 의 설명은 (4)와 이어진다. (1)–(4)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$f$는 [[types-of-scalar-reaction-terms|단안정형]]이고 $r = f'(0) > 0$이라 하자. $c^*$는 [[minimal-speed-of-monostable-waves|가장 느린 빠르기]]이다. $c^* \ge 2\sqrt r$이다.

**끌린 진행파와 밀린 진행파.** $c^* = 2\sqrt r$이면 빠르기 $c^*$의 [[travelling-wave-of-reaction-diffusion|진행파]]를 **끌린 진행파**(pulled wave), $c^* > 2\sqrt r$이면 **밀린 진행파**(pushed wave)라 한다.

$c \ge 2\sqrt r$에서 $\kappa_-(c) \le \kappa_+(c)$를 $\kappa^2 - c\kappa + r = 0$의 두 근이라 하자. 곧
$$
\kappa_\pm(c) = \frac{c \pm \sqrt{c^2 - 4r}}{2}
$$
이다. 다음이 성립한다.

1. (**정확한 경계**) $\nu > -1$이고 $f(u) = u(1 - u)(1 + \nu u)$이면
   $$
   c^* = \begin{cases} 2 & (\nu \le 2), \\ \sqrt{\dfrac\nu2} + \sqrt{\dfrac2\nu} & (\nu \ge 2) \end{cases}
   $$
   이다. 곧 $\nu \le 2$이면 끌린 진행파, $\nu > 2$이면 밀린 진행파이다.
2. (**꼬리의 기울기**) $\varphi$가 빠르기 $c \ge c^*$의 진행파이면 $z \to \infty$일 때
   $$
   -\frac{\varphi'(z)}{\varphi(z)} \to \begin{cases} \kappa_+(c^*) & (c = c^*), \\ \kappa_-(c) & (c > c^*) \end{cases}
   $$
   이다.
3. (KPP형과의 관계) $f$가 KPP형이면 끌린 진행파이다. 거꾸로는 성립하지 않는다. (1)에서 $1 < \nu \le 2$이면 끌린 진행파이지만 $f$는 KPP형이 아니다.
4. (**선형으로 바꾼 방정식**) $\lambda > 0$이고 $c$가 실수이면, $v(x, t) = e^{-\lambda(x - ct)}$이 $\mathbb{R}^2$에서 $\partial_tv = \partial_1\partial_1v + rv$를 만족하는 것은 정확히 $c = \lambda + \dfrac r\lambda$일 때이다. 이런 $c$의 최솟값은 $2\sqrt r$이고 $\lambda = \sqrt r$에서만 그 값이 된다.
:::

:::english
Let $f$ be monostable with $r = f'(0) > 0$, and let $c^*$ be its minimal speed, so that $c^* \ge 2\sqrt r$.

**Pulled and pushed waves.** The wave with speed $c^*$ is called **pulled** if $c^* = 2\sqrt r$ and **pushed** if $c^* > 2\sqrt r$.

For $c \ge 2\sqrt r$ let $\kappa_-(c) \le \kappa_+(c)$ be the two roots of $\kappa^2 - c\kappa + r = 0$, that is, $\kappa_\pm(c) = \tfrac12\bigl(c \pm \sqrt{c^2 - 4r}\bigr)$. The following hold.

1. (**The exact border**) If $\nu > -1$ and $f(u) = u(1 - u)(1 + \nu u)$, then $c^* = 2$ for $\nu \le 2$ and $c^* = \sqrt{\nu/2} + \sqrt{2/\nu}$ for $\nu \ge 2$. So the wave is pulled for $\nu \le 2$ and pushed for $\nu > 2$.
2. (**Slope of the tail**) If $\varphi$ is a travelling wave with speed $c \ge c^*$, then as $z \to \infty$, $-\varphi'(z)/\varphi(z)$ tends to $\kappa_+(c^*)$ if $c = c^*$ and to $\kappa_-(c)$ if $c > c^*$.
3. (Relation to the KPP type) If $f$ is of KPP type, the wave is pulled. The converse fails: in (1) with $1 < \nu \le 2$ the wave is pulled but $f$ is not of KPP type.
4. (**The linearized equation**) For $\lambda > 0$ and real $c$, $v(x, t) = e^{-\lambda(x - ct)}$ satisfies $\partial_tv = \partial_1\partial_1v + rv$ on $\mathbb{R}^2$ exactly when $c = \lambda + r/\lambda$. The least such $c$ is $2\sqrt r$, attained only at $\lambda = \sqrt r$.
:::

## 직관

사람들이 빈 땅으로 퍼져 가는 모습을 생각합시다. 맨 앞의 몇 사람이 가서 자리를 잡고 늘어나는 것만으로 행렬의 빠르기가 정해진다면, 앞쪽이 전체를 끌고 가는 것입니다. 반대로 사람이 어느 정도 모여 있어야 잘 늘어난다면, 맨 앞은 혼자서 빨리 가지 못하고 뒤의 붐비는 곳에서 밀려 나온 사람들이 경계를 밀어냅니다. 이름의 끌림과 밀림은 이 차이입니다.

(4)가 끌린 쪽의 빠르기를 설명합니다. 앞쪽에서는 $u$가 작아 $f(u) \approx ru$이므로 방정식이 선형이고, 지수함수 꼴의 해가 갈 수 있는 가장 느린 빠르기가 $2\sqrt r$입니다. 밀린 진행파의 빠르기는 이 계산으로 나오지 않습니다. $u$가 작지 않은 곳의 $f$가 정하기 때문입니다.

(1)의 $\nu$는 모여 있을 때 얻는 이득입니다. $\nu$가 $1$을 넘으면 한 사람당 증가율 $(1 - u)(1 + \nu u)$가 $u$가 조금 늘 때 커지지만, 빠르기가 바로 달라지지는 않습니다. $\nu$가 $2$를 넘어야 달라집니다.

(2)는 모양만 보고 둘을 구별하게 해 줍니다. 밀린 진행파의 꼬리는 두 근 가운데 가파른 쪽입니다. 뒤에서 밀고 가므로 앞쪽에 미리 깔린 것이 적습니다. 그보다 빠른 진행파의 꼬리는 완만합니다. 넓게 깔린 것이 차례로 자라면서 빨라 보이는 것입니다.

:::figure{name="pulled-and-pushed-fronts" alt="위 그림은 ν에 따른 가장 느린 빠르기이다. ν가 2가 될 때까지 높이 2로 평평하고 그 뒤로 천천히 올라간다. ν가 8이고 빠르기가 3인 점이 곡선 위쪽에 있다. 아래 그림은 그 진행파의 꼬리의 기울기로, 높이가 0으로 갈 때 두 근 가운데 작은 쪽으로 간다."}
$f(u) = u(1 - u)(1 + \nu u)$입니다. 아래 그림은 진행파의 $-\varphi'/\varphi$를 높이 $\varphi$에 대하여 그린 것이고, 왼쪽 끝이 꼬리입니다. $\nu$를 $2$보다 크게 하고 $c = c^*$로 두면 꼬리는 $\kappa_+$로 가지만, $c$를 조금이라도 키우면 $\kappa_-$로 떨어집니다. $\nu \le 2$이고 $c = c^*$이면 두 근이 같습니다. $c = c^*$, $\nu \ge 2$인 경우 말고는 아래의 곡선을 수치로 풀었습니다.
:::

## 증명

:::idea
가장 느린 빠르기에서 꼬리가 완만한 쪽이라면 여유가 남는다. $\kappa_-$와 $\kappa_+$ 사이의 직선으로 위를 막으면서 빠르기를 조금 더 줄일 수 있기 때문이다. 이것은 가장 느리다는 것과 어긋난다.
:::

:::hint
$0$ 가까이에서 직선 $\bar\kappa u$가 견주는 함수가 되려면 $c - \dfrac{f(u)/u}{\bar\kappa} - \bar\kappa \ge 0$이면 됩니다. $\bar\kappa$가 두 근 사이이면 부등호가 엄격합니다.
:::

:::hint
(1)의 $\nu > 2$에서는 식으로 적힌 진행파의 꼬리를 (2)와 견주세요.
:::

:::proof
기울기 방정식의 항목의 번호는 "기울기의 (n)"으로 적는다. $Q_c$는 [[slope-equation-of-a-travelling-wave|기울기]]의 (3)에서 $b = 0$으로 둔 것이고, 가장 느린 빠르기의 (1), (7)에 의해 $Q_c(0+) = 0$인 것은 정확히 $c \ge c^*$일 때이다. $c \ge c^*$이면 진행파의 기울기는 $Q_c$이고 $-\varphi'(z)/\varphi(z) = Q_c(\varphi(z))/\varphi(z)$이다. $z \to \infty$이면 $\varphi(z) \to 0$이므로 $\rho_c(u) = Q_c(u)/u$의 $u \to 0+$에서의 극한을 구하면 된다. 기울기의 (5)의 (iii)에 의해 $\rho_c$는 $\kappa_-(c)$나 $\kappa_+(c)$로 수렴한다.

**(2), $c > c^*$일 때.** 기울기의 (3)의 (iii)에 의해 $Q_c < Q_{c^*}$이므로 $\rho_c$의 극한은 $\rho_{c^*}$의 극한 이하이고, 따라서 $\kappa_+(c^*)$ 이하이다. $c > c^* \ge 2\sqrt r$이면 $\kappa_+(c) > \kappa_+(c^*)$이므로 $\rho_c$의 극한은 $\kappa_-(c)$이다.

**(2), $c = c^*$일 때.** $c^* = 2\sqrt r$이면 두 근이 같으므로 끝났다. $c^* > 2\sqrt r$이고 $\rho_{c^*}$가 $\kappa_-(c^*)$로 수렴한다고 하자. $\kappa_-(c^*) < \bar\kappa < \kappa_+(c^*)$인 $\bar\kappa$를 잡으면 $c^* - \tfrac{r}{\bar\kappa} - \bar\kappa > 0$이다. $f(u)/u \to r$이므로 $c' < c^*$와 $u_0 \in (0, 1)$을 잡아
$$
c' - \frac{f(u)/u}{\bar\kappa} - \bar\kappa > 0 \quad (0 < u \le u_0)
$$
이고 $Q_{c^*}(u_0) < \bar\kappa u_0$이게 할 수 있다. 기울기의 (3)의 (iii)에 의해 $c \to c^*$일 때 $Q_c(u_0) \to Q_{c^*}(u_0)$이므로, $c' \le c < c^*$이고 $Q_c(u_0) < \bar\kappa u_0$인 $c$가 있다. $w(u) = \bar\kappa u$는 $(0, u_0]$에서 $w' = \bar\kappa \le c - f/w$를 만족하고 $w(u_0) \ge Q_c(u_0)$이므로, 기울기의 (4)의 (i)에 의해 $(0, u_0]$에서 $Q_c \le \bar\kappa u$이다. 따라서 $Q_c(0+) = 0$이고 $c \ge c^*$가 되어 모순이다. 그러므로 $\rho_{c^*}$는 $\kappa_+(c^*)$로 수렴한다.

**(1).** $f'(0) = 1$이므로 $c^* \ge 2$이다. $\nu \le 2$라 하자. $w(u) = u(1 - u)$, $c = 2$로 두면 $0 < u < 1$에서
$$
\begin{aligned}
c - \frac{f(u)}{w(u)} &= 2 - (1 + \nu u) \\
&= 1 - \nu u \\
&\ge 1 - 2u = w'(u)
\end{aligned}
$$
이므로 가장 느린 빠르기의 (4)에 의해 $c^* \le 2$이다.

$\nu \ge 2$이고 $\beta = \sqrt{\nu/2} \ge 1$이라 하자. [[explicit-travelling-fronts|식으로 적는 진행파]]의 (4)에 의해 빠르기 $c_\beta = \beta + \tfrac1\beta$에서 기울기가 $\beta u(1 - u)$인 진행파가 있으므로 $c^* \le c_\beta$이다. $\nu = 2$이면 $c_\beta = 2$이므로 $c^* = c_\beta$이다. $\nu > 2$이면 $\beta > 1$이다. $\kappa^2 - c_\beta\kappa + 1 = (\kappa - \beta)(\kappa - \tfrac1\beta)$이므로 $\kappa_-(c_\beta) = \tfrac1\beta < \beta = \kappa_+(c_\beta)$이다. $c^* < c_\beta$라면 (2)에 의해 $\rho_{c_\beta} \to \tfrac1\beta$여야 하지만, $\rho_{c_\beta}(u) = \beta(1 - u) \to \beta$이다. 따라서 $c^* = c_\beta$이다. $\beta > 1$이면 $c_\beta > 2$이므로 밀린 진행파이다.

**(3).** 앞의 말은 가장 느린 빠르기의 (3)이다. 뒤의 말은 (1)과 [[types-of-scalar-reaction-terms|반응항의 세 종류]]의 (1)의 (i)에서 나온다.

**(4).** $\partial_tv = \lambda cv$이고 $\partial_1\partial_1v = \lambda^2v$이며 $v > 0$이므로, 방정식은 $\lambda c = \lambda^2 + r$과 같다. $\lambda + \tfrac r\lambda - 2\sqrt r = \tfrac{(\lambda - \sqrt r)^2}{\lambda} \ge 0$이고 등호는 $\lambda = \sqrt r$일 때뿐이다.
:::

## 예시와 반례

:::example[밀린 진행파의 두 꼬리]
$\nu = 8$이면 $\beta = 2$이고 $c^* = 2 + \tfrac12 = 2.5$입니다. 선형으로 바꾼 방정식이 주는 $2$보다 25% 빠릅니다. 가장 느린 진행파의 꼬리는 $\kappa_+ = 2$로, 앞쪽에서 $-\varphi'/\varphi$가 $2$에 가까워집니다.

빠르기 $c = 3$의 진행파도 있습니다. 그 꼬리는 $\kappa_-(3) = \tfrac{3 - \sqrt5}{2} \approx 0.382$입니다. 더 빠른 쪽이 꼬리는 다섯 배쯤 완만합니다. 빠르기를 $2.5$로 줄여 가면 $\kappa_-(c)$는 $\tfrac12$로 가는데, $c = 2.5$가 되는 순간 꼬리는 $2$로 뜁니다.
:::

:::example[KPP형이 아니지만 끌린 진행파]
$\nu = 1.5$이면 한 사람당 증가율은 $(1 - u)(1 + 1.5u) = 1 + 0.5u - 1.5u^2$이고 $u = \tfrac16$에서 $1.04$쯤으로 $1$보다 큽니다. KPP형이 아니므로 가장 느린 빠르기의 (3)은 쓸 수 없고, (2)의 어림은 $2 \le c^* \le 2\sqrt{1.0417} \approx 2.04$만 줍니다. 그래도 (1)에 의해 정확히 $c^* = 2$입니다.
:::

:::counterexample[선형으로 바꾼 방정식만 믿으면 틀린다]
$\nu = 50$이면 $\beta = 5$이고 $c^* = 5.2$입니다. $0$ 가까이에서 선형으로 바꾸어 얻은 $2$는 실제 가장 느린 빠르기의 반도 되지 않습니다. 앞쪽에서 잰 증가율 $r$만으로 밀린 진행파의 빠르기를 예측할 수 없습니다.
:::

## 확인 질문

:::check[ν = 2에서 (1)의 두 식은 같은 값을 주는가? 이때 꼬리는 무엇인가?]
$\sqrt{1} + \sqrt{1} = 2$로 같습니다. $c^* = 2 = 2\sqrt r$이므로 끌린 진행파이고, 두 근이 모두 $1$이므로 $-\varphi'/\varphi \to 1$입니다. 이때의 진행파는 $1/(1 + e^z)$입니다.
:::

:::check[f′(0) = 1인 단안정형에서 빠르기 2.9의 진행파를 보았더니 앞쪽에서 −φ′/φ가 2.5에 가까워진다. 가장 느린 빠르기는 얼마인가?]
$\kappa^2 - 2.9\kappa + 1 = 0$의 두 근은 $0.4$와 $2.5$입니다. 꼬리가 큰 근이므로 (2)에 의해 $c > c^*$일 수 없고, $c^* = 2.9$입니다. 밀린 진행파입니다.
:::
