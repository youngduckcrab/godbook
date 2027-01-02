---
title: 안으로 꺾인 모서리
title_en: A Re-entrant Corner
aliases: [오목한 모서리에서의 특이성, 모서리 특이 함수, 꺾인 모서리의 약한 해, re-entrant corner, corner singularity]
kind: proposition
field: partial-differential-equations
msc: ["35B65", "35J05", "35J25"]
level: undergrad
summary: "꼭짓점의 각이 π 보다 큰 부채꼴에서는, 푸아송 방정식의 오른쪽이 꼭짓점의 둘레에서 0 이고 닫힌 부채꼴까지 매끄러워도 경계에서 0 인 약한 해의 기울기가 유계가 아니고 해가 𝐇² 에 들지 않는 경우가 있다."
requires: [open-set-in-metric-space, interior-and-closure, integral-on-an-open-set, integral-in-spherical-coordinates, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivatives-of-classical-functions, sobolev-space-h1, sobolev-space-h1-zero, higher-sobolev-spaces-and-continuity, weak-solution-of-the-dirichlet-problem, classical-and-weak-solutions, vector-fields-and-forms, smooth-bump-functions, k-times-differentiable-inverse-function-theorem, trigonometric-addition-formulas, slit-disc-example]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "Theorem 2.10 과 그 뒤의 설명 (p.23)"
    checked: original
    note: "출처는 볼록한 다각형에서 해가 H² 에 든다는 정리를 증명 없이 적고, 볼록하지 않은 다각형에서는 꺾인 모서리의 특이성 때문에 그렇지 않다고 설명한다. 이 항목은 그 설명에 맞는 해 하나를 부채꼴에서 식으로 적은 것이고, 증명은 직접 썼다. 볼록한 경우의 정리는 이 강의에서 다루지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathbf{H}^2(\Omega)$는 [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]]의 것이다. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 것이고, $\overline{\Sigma}$는 [[interior-and-closure|폐포]]이다. $x \in \mathbb{R}^2$에서 $\rho = \lVert x \rVert$로 쓴다.

$\pi < \omega < 2\pi$이고 $\alpha = \pi/\omega$라 하자. $\frac12 < \alpha < 1$이다. 꼭짓점이 $0$이고 각이 $\omega$인 부채꼴을
$$
\begin{aligned}
\Sigma = \{(r\cos\theta, r\sin\theta) :\ &0 < r < 1, \\
&|\theta| < \omega/2\}
\end{aligned}
$$
라 한다. $\Sigma$는 유계 [[open-set-in-metric-space|열린집합]]이고 볼록하지 않다. $0 < r$이고 $|\theta| < \pi$일 때
$$
h(r\cos\theta, r\sin\theta) = r^\alpha\cos(\alpha\theta)
$$
인 함수 $h$는 $G = \mathbb{R}^2 - \{x : x_2 = 0,\ x_1 \le 0\}$에서 정해지고 매끄럽다. $\eta$를 $C(0, \frac14)$과 $B(0, \frac12)$의 [[smooth-bump-functions|범프 함수]]라 하고, $G$에서
$$
\begin{gathered}
u = \eta h, \\
f_0 = -\operatorname{lap} u
\end{gathered}
$$
로 둔다.

1. (해) $G$에서 $\operatorname{lap} h = 0$이다. $f_0$은 $0 < \rho < \frac14$인 곳과 $\rho > \frac12$인 곳에서 $0$이고, $f_0$을 $\Sigma$로 제한한 함수는 $\overline{\Sigma}$를 포함하는 열린집합에서 매끄러운 함수의 제한이다. $J_\Sigma u \in \mathbf{H}^1_0(\Sigma)$이고, $J_\Sigma u$는 $\Sigma$에서
   $$
   -\operatorname{lap} u = J_\Sigma f_0
   $$
   의 디리클레 문제의 하나뿐인 약한 해이다.
2. (기울기) $\Sigma$에서 $0 < \rho < \frac14$이면
   $$
   \lVert \operatorname{grad} u(x) \rVert = \alpha\rho^{\alpha - 1}
   $$
   이다. $\alpha < 1$이므로 이것은 $0$의 둘레에서 유계가 아니다.
3. (둘째 도함수) 모든 $0 < s \le 1$에서 $\operatorname{res}_{\Sigma \cap B(0, s)}(J_\Sigma u)$는 $\mathbf{H}^2(\Sigma \cap B(0, s))$의 원소가 아니다. 특히 $J_\Sigma u \notin \mathbf{H}^2(\Sigma)$이다.
:::

:::english
Let $\pi < \omega < 2\pi$ and $\alpha = \pi/\omega$, so $\frac12 < \alpha < 1$. Consider the sector with vertex $0$ and angle $\omega$,
$$
\begin{aligned}
\Sigma = \{(r\cos\theta, r\sin\theta) :\ &0 < r < 1, \\
&|\theta| < \omega/2\}.
\end{aligned}
$$
It is a bounded open set and is not convex. The function $h$ with
$$
h(r\cos\theta, r\sin\theta) = r^\alpha\cos(\alpha\theta)
$$
for $0 < r$ and $|\theta| < \pi$ is defined and smooth on $G = \mathbb{R}^2 - \{x : x_2 = 0,\ x_1 \le 0\}$. Let $\eta$ be the bump function of $C(0, \frac14)$ and $B(0, \frac12)$, and on $G$ put
$$
\begin{gathered}
u = \eta h, \\
f_0 = -\operatorname{lap} u.
\end{gathered}
$$
Write $\rho = \lVert x \rVert$.

1. (The solution) $\operatorname{lap} h = 0$ on $G$. The function $f_0$ is $0$ where $0 < \rho < \frac14$ and where $\rho > \frac12$, and its restriction to $\Sigma$ is the restriction of a function smooth on an open set containing $\overline{\Sigma}$. Moreover $J_\Sigma u \in \mathbf{H}^1_0(\Sigma)$, and $J_\Sigma u$ is the only weak solution of the Dirichlet problem
   $$
   -\operatorname{lap} u = J_\Sigma f_0
   $$
   on $\Sigma$.
2. (The gradient) On $\Sigma$, where $0 < \rho < \frac14$,
   $$
   \lVert \operatorname{grad} u(x) \rVert = \alpha\rho^{\alpha - 1}.
   $$
   Since $\alpha < 1$, this is not bounded near $0$.
3. (Second derivatives) For every $0 < s \le 1$, $\operatorname{res}_{\Sigma \cap B(0, s)}(J_\Sigma u)$ is not an element of $\mathbf{H}^2(\Sigma \cap B(0, s))$. In particular $J_\Sigma u \notin \mathbf{H}^2(\Sigma)$.
:::

## 직관

방 안으로 튀어나온 기둥의 모서리를 떠올려 봅시다. 막을 벽과 기둥에 모두 높이 $0$으로 붙이고 한쪽을 밀어 올리면, 막은 튀어나온 모서리에서 대개 갑자기 올라가야 합니다. 모서리의 끝에 다가갈수록 막이 가팔라지고, 이상적인 막에서는 기울기가 끝없이 커집니다. 방의 보통 구석에서는 반대로 두 벽이 막을 함께 누르고 있어 막이 평평해집니다.

식으로 보면 각이 $\omega$인 부채꼴의 두 변에서 $0$인 조화함수 가운데 가장 단순한 것이 $r^{\pi/\omega}\cos(\pi\theta/\omega)$입니다. 지수 $\pi/\omega$가 $1$보다 크면 꼭짓점에서 기울기가 $0$으로 가고, $1$보다 작으면 한없이 커집니다. 갈림길은 $\omega = \pi$, 곧 모서리가 없는 곧은 경계입니다.

오른쪽의 함수를 아무리 좋게 잡아도 이것을 막지 못합니다. 여기서 $f_0$은 꼭짓점 둘레에서 아예 $0$입니다. 오른쪽이 매끄러우면 약한 해는 영역의 안쪽에서 매끄럽지만, 경계까지 그러려면 경계의 모양에도 조건이 있어야 합니다.

## 증명

:::idea
$\rho^\beta\cos(\beta\theta)$와 $\rho^\beta\sin(\beta\theta)$를 짝으로 놓으면 편도함수가 지수를 하나 낮춘 같은 꼴의 함수가 된다. 그래서 두 번 미분한 것도 바로 적을 수 있다. $f_0$이 좋은 함수가 되는 것은 $\operatorname{lap}(\eta h)$에서 $\eta$가 상수가 아닌 고리만 남기 때문이다.
:::

:::hint
(3)에서 부채꼴 위의 적분을 직접 셈할 필요는 없다. $\omega > \pi$이므로 $\Sigma$는 오른쪽 반원판을 포함하고, 반원판 위의 적분은 원판 위의 적분의 절반이다.
:::

:::proof
**준비: 방향을 나타내는 함수.** $(r, \theta)$를 $(r\cos\theta, r\sin\theta)$로 보내는 사상은 $r > 0$, $|\theta| < \pi$인 점들의 열린집합에서 $G$로의 매끄러운 전단사이고 야코비 행렬식은 $r > 0$이다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (3)에 의해 역함수도 매끄러우므로, $G$의 점 $x$에서
$$
\begin{gathered}
x = (\rho\cos\vartheta(x),\ \rho\sin\vartheta(x)), \\
|\vartheta(x)| < \pi
\end{gathered}
$$
인 매끄러운 함수 $\vartheta : G \to \mathbb{R}$가 있다. $\cos\vartheta = x_1/\rho$와 $\sin\vartheta = x_2/\rho$를 $x_j$로 미분한 두 식에 각각 $-\sin\vartheta$와 $\cos\vartheta$를 곱해 더하면
$$
\begin{aligned}
\partial_j\vartheta = &-\sin\vartheta\ \partial_j\Bigl(\frac{x_1}{\rho}\Bigr) \\
&+ \cos\vartheta\ \partial_j\Bigl(\frac{x_2}{\rho}\Bigr)
\end{aligned}
$$
이고, 셈하면
$$
\partial_1\vartheta = -\frac{\sin\vartheta}{\rho}, \qquad \partial_2\vartheta = \frac{\cos\vartheta}{\rho}
$$
이다. 또 $\partial_1\rho = \cos\vartheta$, $\partial_2\rho = \sin\vartheta$이다.

**준비: $h$의 도함수.** 실수 $\beta$에 대하여 $G$에서
$$
\begin{gathered}
C_\beta = \rho^\beta\cos(\beta\vartheta), \\
D_\beta = \rho^\beta\sin(\beta\vartheta)
\end{gathered}
$$
로 두자. 앞의 식과 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해
$$
\begin{aligned}
\partial_1C_\beta &= \beta\rho^{\beta - 1}\bigl(\cos(\beta\vartheta)\cos\vartheta \\
&\qquad + \sin(\beta\vartheta)\sin\vartheta\bigr) \\
&= \beta C_{\beta - 1}
\end{aligned}
$$
이고, 같은 방법으로
$$
\begin{gathered}
\partial_2C_\beta = -\beta D_{\beta - 1}, \\
\partial_1D_\beta = \beta D_{\beta - 1}, \\
\partial_2D_\beta = \beta C_{\beta - 1}
\end{gathered}
$$
이다. $h = C_\alpha$이므로 $h$는 매끄럽고 $\partial_1h = \alpha C_{\alpha - 1}$, $\partial_2h = -\alpha D_{\alpha - 1}$이며
$$
\begin{gathered}
\partial_1\partial_1h = \alpha(\alpha - 1)C_{\alpha - 2}, \\
\partial_1\partial_2h = -\alpha(\alpha - 1)D_{\alpha - 2}, \\
\partial_2\partial_2h = -\alpha(\alpha - 1)C_{\alpha - 2}
\end{gathered}
$$
이다. 따라서 $\operatorname{lap} h = 0$이고, $C_\beta^2 + D_\beta^2 = \rho^{2\beta}$이므로
$$
\lVert \operatorname{grad} h \rVert = \alpha\rho^{\alpha - 1}
$$
이고
$$
\begin{aligned}
&(\partial_1\partial_1h)^2 + (\partial_1\partial_2h)^2 \\
&\quad = \alpha^2(1 - \alpha)^2\rho^{2\alpha - 4}
\end{aligned}
$$
이다.

**준비: $\Sigma$와 그 폐포.** $x = (r\cos\theta, r\sin\theta)$, $0 < r$, $|\theta| \le \pi$이면 $x_1 = \rho\cos\theta$이고, 코사인은 $[0, \pi]$에서 순감소한다. $\kappa = \cos(\omega/2)$로 두면 $\omega/2 < \pi$이므로
$$
\Sigma = \{x : 0 < \rho < 1,\ x_1 > \kappa\rho\}
$$
이고 $\Sigma$는 열린집합이다. $\overline{\Sigma}$는 닫힌집합 $\{x : \rho \le 1,\ x_1 \ge \kappa\rho\}$에 포함된다. 그러므로 $\overline{\Sigma} - \{0\} \subseteq G$이고, $\Sigma$에 들지 않는 $\overline{\Sigma}$의 점은 $0$이거나, $\rho = 1$이거나, $|\theta| = \omega/2$인 점이다. $\omega/2 > \pi/2$이므로 $\kappa < 0$이고, $x_1 > 0$이며 $\rho < 1$인 점은 모두 $\Sigma$에 든다. $(0, \pm\frac12)$은 $\Sigma$의 점이고 두 점의 중점 $0$은 아니므로 $\Sigma$는 볼록하지 않다.

**1의 증명.** $G$에서 $\operatorname{lap} h = 0$이므로
$$
\begin{aligned}
f_0 &= -h\operatorname{lap}\eta \\
&\quad - 2\langle \operatorname{grad}\eta, \operatorname{grad} h \rangle
\end{aligned}
$$
이다. $\rho < \frac14$인 곳과 $\rho > \frac12$인 곳에서 $\eta$는 상수이므로 $f_0 = 0$이다. $O = G \cup B(0, \frac14)$은 $\overline{\Sigma}$를 포함하는 열린집합이고, $G$에서 $f_0$이며 $B(0, \frac14)$에서 $0$인 함수는 두 열린집합의 공통부분에서 값이 맞으므로 $O$에서 매끄럽다. $\overline{\Sigma}$는 콤팩트이므로 $f_0$은 $\Sigma$에서 유계이고 $f_0 \in \mathcal{R}^2(\Sigma)$이다.

$w : \overline{\Sigma} \to \mathbb{R}$를 $0$이 아닌 점에서 $u$, $w(0) = 0$으로 정하자. $|u| \le \rho^\alpha$이므로 $w$는 $0$에서도 연속이다. $\partial\Sigma$의 점은 $0$이거나, $\eta = 0$인 $\rho = 1$의 점이거나, $\cos(\alpha\theta) = \cos(\pi/2) = 0$인 $|\theta| = \omega/2$의 점이므로 거기서 $w = 0$이다. $w$는 $\Sigma$에서 매끄럽고 $-\operatorname{lap} w = f_0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Sigma u$는 $\mathbf{H}^1_0(\Sigma)$의 원소이고 약한 해이다. 약한 해가 하나뿐인 것은 디리클레 문제의 약한 해의 (2)이다.

**2의 증명.** $\rho < \frac14$에서 $u = h$이므로 준비에서 나온다. $\Sigma$에는 $\rho$가 얼마든지 작은 점이 있다.

**3의 증명.** $0 < s \le 1$이고 $E = \Sigma \cap B(0, s)$라 하자. $\operatorname{res}_E(J_\Sigma u) = J_E(u|_E)$가 $\mathbf{H}^2(E)$의 원소라고 하자. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (ii)를 $u$에 쓰면 $\partial_ju \in \mathcal{R}^2(E)$이고 $\mathsf{D}_j(J_Eu) = J_E(\partial_ju)$이다. 이 원소에도 약한 도함수가 있으므로 같은 번호를 $\partial_1u$에 쓰면 $\partial_1\partial_1u$와 $\partial_2\partial_1u$가 $\mathcal{R}^2(E)$의 원소이다.

$b$를 $s$와 $\frac14$ 가운데 작은 수의 절반이라 하고 $0 < \delta < b$, $K = \{x : \delta \le \rho \le b\}$라 하자. $E$는 $0 < \rho \le b$이고 $x_1 \ge 0$인 모든 점을 포함한다. $\kappa < 0$이기 때문이다. $E$에서 $\rho < \frac14$이면 $u = h$이므로, $\{x \in K : x_1 \ge 0\}$에서의 적분은
$$
\begin{aligned}
&\int_{\{x \in K :\ x_1 \ge 0\}}\bigl((\partial_1\partial_1u)^2 + (\partial_2\partial_1u)^2\bigr) \\
&\quad = \frac12\int_K\alpha^2(1 - \alpha)^2\rho^{2\alpha - 4} \\
&\quad = \pi\alpha^2(1 - \alpha)^2\int_\delta^b\rho^{2\alpha - 3}\,d\rho \\
&\quad = \frac{\pi\alpha^2(1 - \alpha)}{2}\bigl(\delta^{2\alpha - 2} - b^{2\alpha - 2}\bigr)
\end{aligned}
$$
이다. 첫 등식은 $x_1$의 부호를 바꾸는 반사([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (2)와 (5))이고, 둘째 등식은 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 정의에 의해 이 값은 $E$ 위의 적분 이하인데, $2\alpha - 2 < 0$이므로 $\delta \to 0$일 때 한없이 커진다. 모순이다.
:::

## 예시와 반례

:::example[ㄱ자 방]
$\omega = 3\pi/2$이면 $\alpha = \frac23$입니다. 꼭짓점 둘레에서 기울기의 크기는 $\frac23\rho^{-1/3}$이고, $\rho = 10^{-3}$에서 약 $6.7$, $10^{-6}$에서 약 $67$, $10^{-9}$에서 약 $667$입니다. 정사각형 $(-1, 1)^2$에서 한 변의 길이가 $1$인 구석 하나를 뺀 ㄱ자 모양의 열린집합을 $0$을 중심으로 돌려, $B(0, 1)$과의 공통부분이 $\Sigma$가 되게 합니다. $\Sigma$ 밖에서 $u$와 $f_0$을 $0$으로 두면 (1)의 증명과 (3)이 이 영역에서도 그대로 통합니다. 그래서 ㄱ자 영역에서도 오른쪽은 매끄럽지만 해가 $\mathbf{H}^2$에 들지 않는 문제가 있습니다.
:::

:::example[볼록한 모서리와 곧은 경계]
$0 < \omega < \pi$이면 $\alpha > 1$이고 기울기 $\alpha\rho^{\alpha - 1}$은 꼭짓점에서 $0$으로 갑니다. $\omega = \pi/2$이면 $\alpha = 2$이고 $h = \rho^2\cos(2\theta) = x_1^2 - x_2^2$은 다항식입니다. $\omega = \pi$이면 $\alpha = 1$이고 $h = x_1$입니다. $\alpha > 1$이면 (3)의 적분에서 $\rho$의 지수 $2\alpha - 3$이 $-1$보다 크므로 $\delta \to 0$일 때 값이 유계입니다.
:::

:::example[틈이 있는 원판]
$\omega = 2\pi$는 진술에 들지 않지만, 이때의 영역은 [[slit-disc-example|틈이 있는 원판]] $S$이고 $\alpha = \frac12$, $h = \sqrt{(\rho + x_1)/2}$입니다. $h$는 닫힌 원판까지 연속이고 틈에서 $0$이므로 같은 증명이 통합니다. 기울기의 크기는 $\frac12\rho^{-1/2}$로 이 항목의 어느 $\omega$에서보다 빨리 커집니다. 그 항목의 $v$는 짝이 되는 함수 $\sqrt{\rho}\sin(\theta/2)$이고 틈의 양쪽에서 $0$이 아니므로 $\mathbf{H}^1_0(S)$의 원소를 주지 않습니다.
:::

:::counterexample[모든 해가 나빠지는 것은 아니다]
안으로 꺾인 모서리가 있어도 좋은 해가 있는 오른쪽이 있습니다. $\varphi \in C_c^\infty(\Sigma)$이면 $J_\Sigma\varphi$는 $f = J_\Sigma(-\operatorname{lap}\varphi)$의 약한 해이고 모든 차수의 도함수가 유계입니다. 이 항목은 오른쪽이 매끄럽다는 것만으로는 해가 $\mathbf{H}^2$에 든다고 말할 수 없다는 뜻입니다.
:::

## 확인 질문

:::check[기울기가 유계가 아닌데 어떻게 에너지가 유한한가?]
$\rho < \frac14$에서 기울기의 제곱은 $\alpha^2\rho^{2\alpha - 2}$이고, 넓이를 셈할 때 $\rho$가 하나 곱해져 $\rho^{2\alpha - 1}$을 적분하게 됩니다. $\alpha > 0$이면 $2\alpha - 1 > -1$이므로 수렴합니다. 둘째 도함수에서는 지수가 $2\alpha - 3$이고, $\alpha < 1$이면 $-1$보다 작아 발산합니다.
:::

:::check[J_Σ u 는 Σ 의 안쪽에서는 얼마나 좋은가?]
$u$가 $\Sigma$에서 매끄러우므로 [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]]의 (5)에 의해 모든 $k$에서 $J_\Sigma u \in \mathbf{H}^k_{\mathrm{loc}}(\Sigma)$입니다. 폐포가 $\Sigma$에 포함되는 콤팩트 집합인 열린집합은 꼭짓점에서 떨어져 있어 (3)과 어긋나지 않습니다.
:::
