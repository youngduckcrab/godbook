---
title: 확산하며 경쟁하는 두 종의 랴푸노프 함수
title_en: A Lyapunov Functional for Competition with Diffusion
aliases: [경쟁 확산 방정식의 공존, 확산이 있는 경쟁 모형의 전역 수렴, 공간으로 적분한 랴푸노프 함수, Lyapunov functional for the competition-diffusion system, global convergence to coexistence, separated convex Lyapunov function]
kind: theorem
field: mathematical-biology
msc: ["35B40", "35K57", "92D25"]
level: grad
summary: 서로를 약하게 누르는 두 종이 단열된 상자에서 확산하며 경쟁하면, 확산계수가 무엇이든 두 밀도가 모든 지점에서 공존하는 평형점으로 고르게 다가간다. 공간이 없는 모형의 랴푸노프 함수를 지점마다 계산해 적분한 것이 줄어드는 양이 된다.
requires: [reaction-diffusion-equation, classical-reaction-diffusion-systems, reflection-method-for-reaction-diffusion, invariant-rectangles-for-reaction-diffusion-systems, competitive-lotka-volterra-classification, lotka-volterra-system, global-stability-of-lotka-volterra-systems, energy-functional-for-reaction-diffusion, large-diffusion-forces-homogeneity, parameter-integrals-over-open-sets, turing-instability-criterion]
proof: full
sources:
  - ref: kenne-sign-of-the-wave-speed
    loc: "1절 식 (1.1) (p.1)"
    checked: original
    note: "출처에서 본 것은 확산하며 경쟁하는 두 종의 방정식 (1.1)이다. 두 경쟁의 세기가 같은 수 k 이고 한 종의 확산계수가 1 인 꼴로 적는다. 출처는 서로를 세게 누르는 경우의 진행파를 다루고, 이 항목은 서로를 약하게 누르는 경우를 단열된 상자에서 다룬다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$0 < a < 1$, $0 < b < 1$, $\rho > 0$, $d_1, d_2 > 0$이고, $\mathsf{B} \subseteq \mathbb{R}^n$은 모든 면이 노이만 면인 열린 상자이다($n = 1$이면 구간). [[classical-reaction-diffusion-systems|경쟁 모형]]
$$
\begin{aligned}
\partial_tu_1 &= d_1\operatorname{lap} u_1 \\
&\quad + u_1(1 - u_1 - au_2), \\
\partial_tu_2 &= d_2\operatorname{lap} u_2 \\
&\quad + \rho u_2(1 - u_2 - bu_1)
\end{aligned}
$$
의 [[reflection-method-for-reaction-diffusion|상자의 문제의 해]] $u = (u_1, u_2)$를 본다. 처음 값은 $\overline{\mathsf{B}}$에서 연속이고 두 성분이 모두 $0$ 이상이며 어느 성분도 영함수가 아니다. 그러면 $u$는 모든 $t \ge 0$에서 있고 유계이다.
$$
q = \Bigl(\frac{1 - a}{1 - ab},\ \frac{1 - b}{1 - ab}\Bigr)
$$
은 [[competitive-lotka-volterra-classification|공존하는 평형점]]이고, 양수 $c$, $s$에 대한 $h_c(s) = s - c - c\ln\frac{s}{c}$는 [[lotka-volterra-system|로트카–볼테라 방정식]]의 함수이다. 다음이 성립한다.

1. (**줄어드는 양**) $t > 0$이면 $\overline{\mathsf{B}}$에서 $u_1, u_2 > 0$이다.
   $$
   \begin{aligned}
   V(t) &= \int_{\mathsf{B}} h_{q_1}(u_1(x, t))\,dx \\
   &\quad + \frac{a}{\rho b}\int_{\mathsf{B}} h_{q_2}(u_2(x, t))\,dx
   \end{aligned}
   $$
   은 $(0, \infty)$에서 $0$ 이상이고 연속미분가능하며, $X = u_1 - q_1$, $Y = u_2 - q_2$로 쓰면
   $$
   \begin{aligned}
   &V'(t) = -d_1q_1\int_{\mathsf{B}} \frac{\lVert \operatorname{grad} u_1 \rVert^2}{u_1^2}\,dx \\
   &\ - \frac{ad_2q_2}{\rho b}\int_{\mathsf{B}} \frac{\lVert \operatorname{grad} u_2 \rVert^2}{u_2^2}\,dx \\
   &\ - \int_{\mathsf{B}} (X + aY)^2\,dx \\
   &\ - \frac{a(1 - ab)}{b}\int_{\mathsf{B}} Y^2\,dx
   \end{aligned}
   $$
   이다. 특히 $V' \le 0$이다.
2. (**공존으로 수렴**) $t \to \infty$일 때 $u(x, t)$는 $x \in \overline{\mathsf{B}}$에서 고르게 $q$로 수렴한다.
3. (**무늬가 없다**) $d_1, d_2 > 0$이 무엇이든, 노이만 조건을 만족하고 두 성분이 모두 $0$ 이상인 정상해는 상수함수 $(0, 0)$, $(1, 0)$, $(0, 1)$, $q$ 넷뿐이다.
4. (**성분마다 나뉜 볼록함수**) $I_1, \dots, I_m$은 열린 구간이고 $f : \mathbb{R}^m \to \mathbb{R}^m$은 국소 립시츠이며, $\varphi_i : I_i \to \mathbb{R}$는 두 번 연속미분가능하고 $\varphi_i'' \ge 0$이라 하자. 모든 $y \in I_1 \times \cdots \times I_m$에서
   $$
   \sum_{i=1}^{m} \varphi_i'(y_i)f_i(y) \le 0
   $$
   이라 하자. $d_1, \dots, d_m > 0$이고 $u$가 $[0, T]$에서 $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$의 상자의 문제의 해이며 $0 < t \le T$에서 $u_i$의 값이 $I_i$에 들면, $\int_{\mathsf{B}} \sum_i \varphi_i(u_i(x, t))\,dx$는 $(0, T]$에서 단조감소이다.
:::

:::english
Let $0 < a < 1$, $0 < b < 1$, $\rho > 0$, $d_1, d_2 > 0$, and let $\mathsf{B} \subseteq \mathbb{R}^n$ be an open box all of whose faces are Neumann faces (an interval if $n = 1$). Consider the solution $u = (u_1, u_2)$ of the box problem for the competition model $\partial_tu_1 = d_1\operatorname{lap} u_1 + u_1(1 - u_1 - au_2)$, $\partial_tu_2 = d_2\operatorname{lap} u_2 + \rho u_2(1 - u_2 - bu_1)$. The initial value is continuous on $\overline{\mathsf{B}}$, both components are $\ge 0$ and neither is the zero function. Then $u$ exists for all $t \ge 0$ and is bounded. Let $q = (\frac{1 - a}{1 - ab}, \frac{1 - b}{1 - ab})$ be the coexistence equilibrium and, for positive $c$, $s$, $h_c(s) = s - c - c\ln\frac{s}{c}$ the function of the Lotka–Volterra system. Then:

1. (**A decreasing quantity**) For $t > 0$, $u_1, u_2 > 0$ on $\overline{\mathsf{B}}$. The function $V(t) = \int_{\mathsf{B}} h_{q_1}(u_1)\,dx + \frac{a}{\rho b}\int_{\mathsf{B}} h_{q_2}(u_2)\,dx$ is $\ge 0$ and continuously differentiable on $(0, \infty)$ and, with $X = u_1 - q_1$, $Y = u_2 - q_2$, $V' = -d_1q_1\int_{\mathsf{B}} \frac{\lVert \operatorname{grad} u_1 \rVert^2}{u_1^2}\,dx - \frac{ad_2q_2}{\rho b}\int_{\mathsf{B}} \frac{\lVert \operatorname{grad} u_2 \rVert^2}{u_2^2}\,dx - \int_{\mathsf{B}} (X + aY)^2\,dx - \frac{a(1 - ab)}{b}\int_{\mathsf{B}} Y^2\,dx$. In particular $V' \le 0$.
2. (**Convergence to coexistence**) As $t \to \infty$, $u(x, t)$ converges to $q$ uniformly in $x \in \overline{\mathsf{B}}$.
3. (**No patterns**) Whatever $d_1, d_2 > 0$ are, the only steady states satisfying the Neumann condition with both components $\ge 0$ are the four constants $(0, 0)$, $(1, 0)$, $(0, 1)$, $q$.
4. (**Convex functions separated by components**) Let $I_1, \dots, I_m$ be open intervals, $f : \mathbb{R}^m \to \mathbb{R}^m$ locally Lipschitz, and $\varphi_i : I_i \to \mathbb{R}$ twice continuously differentiable with $\varphi_i'' \ge 0$. Suppose $\sum_i \varphi_i'(y_i)f_i(y) \le 0$ for all $y \in I_1 \times \cdots \times I_m$. If $d_1, \dots, d_m > 0$ and $u$ is a solution on $[0, T]$ of the box problem for $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ with the values of $u_i$ in $I_i$ for $0 < t \le T$, then $\int_{\mathsf{B}} \sum_i \varphi_i(u_i(x, t))\,dx$ is nonincreasing on $(0, T]$.
:::

## 직관

공간이 없는 경쟁 모형에서는 서로를 약하게 누르는 두 종이 늘 함께 살게 됩니다. 평형에서 떨어진 정도를 재는 함수가 줄어들기 때문입니다. 이제 땅의 지점마다 두 종이 있고, 둘은 저마다 다른 빠르기로 퍼집니다. 함께 사는 일이 깨질 수 있을까요?

지점마다 그 함수의 값을 계산해 땅 전체에서 더해 봅시다. 반응은 지점마다 이 값을 줄입니다. 확산은 어떨까요? 확산은 옆 지점과 섞는 일이고, 볼록함수의 값의 합은 섞으면 줄어듭니다. 두 종이 다른 빠르기로 섞여도 괜찮습니다. 이 함수가 첫째 종의 몫과 둘째 종의 몫의 합으로 나뉘어 있어서, 종마다 따로 따져도 되기 때문입니다.

나뉘어 있다는 것이 핵심입니다. 튜링 불안정성이 생기는 모형에도 공간이 없을 때의 평형점을 지키는 이차식은 있습니다. 그러나 그 이차식에는 두 성분의 곱이 섞여 있고, 두 성분이 다른 빠르기로 퍼지면 곱의 항이 커질 수 있습니다.

## 증명

:::idea
$V$를 미분해 부분적분하면 확산의 항은 $h''$의 부호로, 반응의 항은 이차형식의 부호로 정리된다. 줄어드는 양의 총합이 유한하므로 평형에서 벗어난 정도의 제곱이 시간에 대해 적분되고, 기울기의 상계가 그것을 고른 수렴으로 바꾼다.
:::

:::hint
$1 = q_1 + aq_2$이고 $1 = q_2 + bq_1$이므로 괄호 안의 식은 $-(X + aY)$와 $-(Y + bX)$이다.
:::

:::hint
$\int_1^\infty Z(t)\,dt < \infty$이고 $Z \ge 0$의 도함수가 유계이면 $Z(t) \to 0$이다.
:::

:::proof
[[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형]]의 (5)에 의해, $K \ge 1$을 처음 값의 상계로 잡으면 모든 시각에 $0 \le u_1, u_2 \le K$이고 $T^* = \infty$이다.

**4의 증명.** $0 < t \le T$에서 $u_i$의 값은 $I_i$의 콤팩트 부분집합에 들고 $\varphi_i'(u_i)$는 $C^1(\overline{\mathsf{B}})$에 든다. [[parameter-integrals-over-open-sets|매개변수 적분]]의 (4)로 미분하고, 노이만 조건과 [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (7)을 쓰면
$$
\begin{aligned}
&\frac{d}{dt}\int_{\mathsf{B}} \sum_i \varphi_i(u_i)\,dx \\
&\ = -\sum_i d_i\int_{\mathsf{B}} \varphi_i''(u_i)\lVert \operatorname{grad} u_i \rVert^2\,dx \\
&\quad + \int_{\mathsf{B}} \sum_i \varphi_i'(u_i)f_i(u)\,dx \quad (\mathrm{A})
\end{aligned}
$$
이다($t = T$에서는 왼쪽 미분계수). 두 항 모두 $0$ 이하이다.

**1의 증명.** $\Lambda = (1 + \rho)(1 + a + b)K$로 두면 $u_1(1 - u_1 - au_2) \ge -\Lambda u_1$이고 $u_2$의 반응항도 $-\Lambda u_2$ 이상이다. $\eta_i$를 $\partial_t\eta = d_i\operatorname{lap}\eta$의 처음 값이 $u_i(\cdot, 0)$인 노이만 문제의 해라 하자. 처음 값이 $0$ 이상이고 영함수가 아니므로, 반사법의 (5)의 (ii)를 반응항 $0$에 쓰면 $t > 0$에서 $\overline{\mathsf{B}}$의 모든 점에서 $\eta_i > 0$이다. $e^{-\Lambda t}\eta_i$는 $\partial_tw = d_i\operatorname{lap} w - \Lambda w$의 해이고 $u_i$는 윗해이며 처음 값이 같으므로, 반사법의 (5)의 (i)에 의해 $u_i \ge e^{-\Lambda t}\eta_i > 0$이다.

$h_c$는 $0$ 이상이고 $h_c'(s) = 1 - \frac{c}{s}$, $h_c''(s) = \frac{c}{s^2}$이다. $(\mathrm{A})$를 $I_i = (0, \infty)$, $\varphi_1 = h_{q_1}$, $\varphi_2 = \frac{a}{\rho b}h_{q_2}$에 쓰면 기울기의 항은 진술의 것이다. 힌트의 등식을 넣으면 반응의 항의 피적분함수는
$$
\begin{aligned}
&X(1 - u_1 - au_2) \\
&\quad + \tfrac{a}{b}Y(1 - u_2 - bu_1) \\
&= -X(X + aY) - \tfrac{a}{b}Y(Y + bX) \\
&= -X^2 - 2aXY - \tfrac{a}{b}Y^2 \\
&= -(X + aY)^2 - \tfrac{a(1 - ab)}{b}Y^2
\end{aligned}
$$
이다. $(\mathrm{A})$의 오른쪽은 $t$의 연속함수이므로 $V$는 연속미분가능하다.

**2의 증명.** $Z(t) = \int_{\mathsf{B}} (X^2 + Y^2)\,dx$라 하자. $(X + aY)^2 + \frac{a(1 - ab)}{b}Y^2$은 $(X, Y) \ne (0, 0)$에서 양수인 이차형식이므로, 단위원에서의 최솟값을 $\kappa > 0$이라 하면 $\kappa(X^2 + Y^2)$ 이상이다. 그래서 (1)에 의해 $V' \le -\kappa Z$이고
$$
\int_1^\infty Z(t)\,dt \le \frac{V(1)}{\kappa} < \infty
$$
이다. 반사법의 (3)의 (i)을 $R = \frac{1}{2}$로 쓰면 $t \ge 1$에서 $|\partial_tu_i|$와 $|\partial_ju_i|$는 $t$에 따르지 않는 상계를 갖는다. 그래서 $|Z'| \le L_0$인 $L_0 > 0$이 있다. 어떤 $\varepsilon > 0$에서 $Z(t) \ge \varepsilon$인 $t$가 얼마든지 크게 있다면, 그런 $t$마다 $\bigl[t, t + \frac{\varepsilon}{2L_0}\bigr]$에서 $Z \ge \frac{\varepsilon}{2}$이므로 $\int_t^\infty Z \ge \frac{\varepsilon^2}{4L_0}$이다. $\int_t^\infty Z \to 0$이므로 어긋난다. 따라서 $Z(t) \to 0$이다. $t \ge 1$에서 $X$와 $Y$는 $t$에 따르지 않는 하나의 립시츠 상수를 갖고 유계이므로, $L$을 크게 잡아 [[large-diffusion-forces-homogeneity|확산이 세면 해는 고르게 된다]]의 (5)를 쓰면 $\max|X|$와 $\max|Y|$도 $0$으로 간다.

**3의 증명.** 정상해 $U$를 시간에 따르지 않는 해로 본다. 두 성분이 모두 영함수가 아니면 $V' = 0$이므로 (1)에 의해 $Y = 0$, $X = 0$이고 $U = q$이다. $U_1 = 0$이고 $U_2$가 영함수가 아니면 (1)의 증명의 첫 문단에 의해 $U_2 > 0$이고, $(\mathrm{A})$의 계산을 $\int_{\mathsf{B}} h_1(U_2)\,dx$에 쓰면
$$
\begin{aligned}
0 &= -d_2\int_{\mathsf{B}} \frac{\lVert \operatorname{grad} U_2 \rVert^2}{U_2^2}\,dx \\
&\quad - \rho\int_{\mathsf{B}} (U_2 - 1)^2\,dx
\end{aligned}
$$
이므로 $U_2 = 1$이다. $U_2 = 0$이고 $U_1$이 영함수가 아닌 경우도 같다. 네 상수는 평형점이므로 정상해이다.
:::

## 예시와 반례

:::example[상수를 넣어 보기]
$a = b = \frac{1}{2}$, $\rho = 1$이면 $q = \bigl(\frac{2}{3}, \frac{2}{3}\bigr)$이고
$$
\begin{aligned}
V(t) &= \int_{\mathsf{B}} \bigl(h_{2/3}(u_1) + h_{2/3}(u_2)\bigr)\,dx, \\
V'(t) &\le -\int_{\mathsf{B}} (X^2 + XY + Y^2)\,dx \\
&\le -\tfrac{1}{2}\int_{\mathsf{B}} (X^2 + Y^2)\,dx
\end{aligned}
$$
입니다. 첫째 종이 땅의 왼쪽 끝에만, 둘째 종이 오른쪽 끝에만 조금 있었더라도, 그리고 한 종이 다른 종보다 천 배 빨리 퍼지더라도, 두 밀도는 모든 지점에서 $\frac{2}{3}$로 갑니다.
:::

:::counterexample[한 종이 처음부터 없으면]
$u_1(\cdot, 0) = 0$이면 $u_1$은 계속 $0$이고 해는 $q$로 가지 않습니다. 이때 $h_{q_1}(u_1)$은 정해지지 않으므로 $V$도 쓸 수 없습니다. 처음 값이 아주 작더라도 영함수가 아니기만 하면 (2)가 성립합니다.
:::

:::counterexample[튜링 불안정성이 있는 모형]
[[turing-instability-criterion|튜링 불안정성의 판정]]의 $J$에서 $a_{1,1} > 0$이라 합시다. $f(y) = Jy$이고 $I_1$, $I_2$가 $0$을 품는 열린 구간이면, $\varphi_i'(0) = 0$이고 $\varphi_i''(0) > 0$인 (4)의 함수는 없습니다. 있다면 $y = (s, 0)$을 넣어 $\varphi_1'(s)a_{1,1}s \le 0$인데, 작은 $s > 0$에서 $\varphi_1'(s) > 0$이므로 어긋납니다. $\operatorname{tr} J < 0 < \det J$이면 $y' = Jy$의 $0$은 점근 안정이지만, 그것을 보여 주는 함수는 이렇게 성분마다 나뉜 꼴이 아닙니다.
:::

## 확인 질문

:::check[$V$의 둘째 항에 곱한 $\frac{a}{\rho b}$는 왜 필요합니까?]
반응의 항에서 두 종이 서로에게 주는 영향은 $-aXY$와 $-\rho bXY$입니다. 둘째 함수에 $\frac{a}{\rho b}$를 곱하면 두 계수가 같아지고 $Y^2$의 계수는 $\frac{a}{b}$가 됩니다. 그러면 이차형식은 $ab < 1$이기만 하면 정부호입니다. 공간이 없는 모형에서 쓰는 [[global-stability-of-lotka-volterra-systems|로트카–볼테라 방정식의 전역 안정]]의 계수와 같은 구실입니다.
:::

:::check[두 확산계수가 달라도 증명이 그대로 통하는 까닭은 무엇입니까?]
기울기의 항이 성분마다 $-d_i\int \varphi_i''(u_i)\lVert \operatorname{grad} u_i \rVert^2$으로 따로 나옵니다. $\operatorname{grad} u_1$과 $\operatorname{grad} u_2$의 곱이 든 항이 없으므로 $d_1$과 $d_2$의 크기를 견줄 일이 없습니다.
:::
