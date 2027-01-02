---
title: 한 점을 지우는 잘라내기
title_en: Logarithmic Cut-offs at a Point
aliases: [점은 𝐇¹₀ 에서 보이지 않는다, 로그 잘라내기, logarithmic cut-off, removability of points]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "31B15", "35J25"]
level: undergrad
summary: "차원이 2 이상이면 한 점의 둘레에서만 1 이고 에너지가 얼마든지 작은 함수가 있다. 그래서 열린집합에서 유한 개의 점을 빼도 𝐇¹₀ 는 바뀌지 않고, 시험함수의 한 점에서의 값은 𝐇¹ 의 노름으로 누를 수 없다. 한 변수에서는 둘 다 거짓이고, 점을 빼면 그 점에서 값이 0 인 원소만 남는다."
requires: [open-set-in-metric-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, sobolev-space-h1, sobolev-space-h1-zero, weak-derivatives-of-classical-functions, sobolev-functions-on-an-interval, zero-extension-and-zero-on-a-ball, vanishing-boundary-values-criterion]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1 Preliminaries: Sobolev and Hölder spaces, n = 2 에서 유계가 아닌 유한 에너지 함수의 예 (p.6)"
    checked: original
    note: "출처는 로그의 로그로 만든 유계가 아닌 함수가 n 차원 단위공의 W^{1,n} 에 든다는 예를 적는다. 이 항목은 같은 현상을 로그 하나로 만든 유계인 잘라내기로 다루고, (2)–(4)를 더한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 [[open-set-in-metric-space|열린집합]]이다. $C_c^1(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathbf{H}^1(\Omega)$의 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다. $n \ge 2$이고 $0 < \delta < 1$일 때 로그 잘라내기 $\chi_\delta$, 그 에너지 $E_n(\delta)$, 매끄러운 꼴 $\eta_\delta$는 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (5)의 것이다. $E_2(\delta) = 2\pi/\ln(1/\delta)$이고, 모든 $n \ge 2$에서 $\delta \to 0$일 때 $E_n(\delta) \to 0$이다.

1. (에너지가 작은 봉우리) $n \ge 2$이고 $p \in \mathbb{R}^n$이며 $C(p, \delta) \subseteq \Omega$라 하자($0 < \delta < 1$). $x$에서의 값이 $\chi_\delta(x - p)$인 함수가 주는 원소를 $u_\delta \in \mathbf{L}^2(\Omega)$라 하면 $u_\delta \in \mathbf{H}^1_0(\Omega)$이고
   $$
   \sum_{j=1}^{n} \lVert \mathsf{D}_ju_\delta \rVert^2 = E_n(\delta)
   $$
   이다. $\delta \to 0$일 때 $\lVert u_\delta \rVert_{\mathbf{H}^1} \to 0$이다.
2. (점을 빼도 같다) $n \ge 2$이고 $S$가 $\Omega$의 유한 부분집합이면
   $$
   \operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega - S)) = \mathbf{H}^1_0(\Omega)
   $$
   이다.
3. (점에서의 값은 눌리지 않는다) $n \ge 2$이고 $p \in \Omega$라 하자. 모든 $\varphi \in C_c^1(\Omega)$에서 $|\varphi(p)| \le C\lVert J_\Omega\varphi \rVert_{\mathbf{H}^1}$인 실수 $C$는 없다.
4. (한 변수에서는 다르다) $n = 1$, $\Omega = (a, b)$, $a < c < b$라 하자. $u \in \mathbf{H}^1(\Omega)$를 주는 연속함수를 $f_u : [a, b] \to \mathbb{R}$라 하면([[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2))
   $$
   \begin{aligned}
   &\operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega - \{c\})) \\
   &\quad = \{u \in \mathbf{H}^1_0(\Omega) : f_u(c) = 0\}
   \end{aligned}
   $$
   이고, 이것은 $\mathbf{H}^1_0(\Omega)$와 같지 않다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be bounded and open. For $n \ge 2$ and $0 < \delta < 1$ the logarithmic cut-off $\chi_\delta$, its energy $E_n(\delta)$ and its smooth form $\eta_\delta$ are those of part (5) of the item on weak derivatives of classical functions. Here $E_2(\delta) = 2\pi/\ln(1/\delta)$, and $E_n(\delta) \to 0$ as $\delta \to 0$ for every $n \ge 2$.

1. (A peak of small energy) Let $n \ge 2$, $p \in \mathbb{R}^n$ and $C(p, \delta) \subseteq \Omega$ with $0 < \delta < 1$. Let $u_\delta \in \mathbf{L}^2(\Omega)$ be the element given by the function with value $\chi_\delta(x - p)$ at $x$. Then $u_\delta \in \mathbf{H}^1_0(\Omega)$ and
   $$
   \sum_{j=1}^{n} \lVert \mathsf{D}_ju_\delta \rVert^2 = E_n(\delta).
   $$
   As $\delta \to 0$, $\lVert u_\delta \rVert_{\mathbf{H}^1} \to 0$.
2. (Removing points changes nothing) If $n \ge 2$ and $S$ is a finite subset of $\Omega$, then
   $$
   \operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega - S)) = \mathbf{H}^1_0(\Omega).
   $$
3. (Values at a point are not controlled) Let $n \ge 2$ and $p \in \Omega$. There is no real $C$ with $|\varphi(p)| \le C\lVert J_\Omega\varphi \rVert_{\mathbf{H}^1}$ for every $\varphi \in C_c^1(\Omega)$.
4. (One variable is different) Let $n = 1$, $\Omega = (a, b)$ and $a < c < b$. If $f_u : [a, b] \to \mathbb{R}$ is the continuous function giving $u \in \mathbf{H}^1(\Omega)$, then
   $$
   \begin{aligned}
   &\operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega - \{c\})) \\
   &\quad = \{u \in \mathbf{H}^1_0(\Omega) : f_u(c) = 0\},
   \end{aligned}
   $$
   and this is not equal to $\mathbf{H}^1_0(\Omega)$.
:::

## 직관

막의 한 점을 바늘로 찔러 높이를 정할 수 있을까요? 평면의 이상적인 막에서는 할 수 없습니다. 바늘 끝 둘레에서만 뾰족하게 솟은 모양은 기울기가 크지만 넓이가 아주 작은 곳에서만 크므로, 에너지를 얼마든지 작게 만들 수 있습니다. 로그가 그런 모양을 줍니다. 원점에서 멀어질 때마다 높이를 로그로 천천히 내리면 에너지가 $2\pi/\ln(1/\delta)$이고, $\delta$를 줄이면 $0$으로 갑니다.

그래서 에너지로 재는 세계에서는 한 점의 높이를 $0$으로 정하라는 조건이 아무 조건도 아닙니다. 이것이 (2)입니다. 막을 아주 작은 구멍 위에서 $0$으로 누르는 데 드는 에너지가 구멍과 함께 줄어드는 것도 같은 까닭입니다.

줄에서는 다릅니다. 줄의 한 점을 누르면 그 양쪽이 모두 내려가야 하고, 짧은 거리에서 내려갈수록 에너지가 더 듭니다. (4)는 한 변수에서 점의 조건이 진짜 조건이라는 말입니다.

## 증명

:::idea
시험함수 $\varphi$에 $p$의 둘레에서 $0$이고 나머지에서 $1$인 $\eta_\delta(x - p)$를 곱합니다. 곱은 $p$를 뺀 집합의 시험함수이고, $\varphi$와의 차이는 에너지가 작습니다.
:::

:::hint
$\varphi - \eta_\delta\varphi = (1 - \eta_\delta)\varphi$의 도함수를 곱의 규칙으로 나누어 보세요. 한 항은 작은 공 위에만 있고, 다른 항은 $\eta_\delta$의 에너지로 눌립니다.
:::

:::proof
$n \ge 2$에서 이미 아는 함수의 약한 도함수의 (5)의 (ii)의 이음 함수 $\sigma$와 수 $B$를 하나 정한다. $C(p, \delta)$는 모든 변의 길이가 $2\delta$인 닫힌 상자에 포함된다.

**1의 증명.** $w(x) = \chi_\delta(x - p)$는 $\mathbb{R}^n$에서 연속이고 $C(p, \delta) \subseteq \Omega$ 밖에서 $0$이며, 중심이 $p$이고 반지름이 $\delta^2$과 $\delta$인 두 구면 밖에서 연속미분가능하고 편도함수가 유계이다. 그 항목의 (2)의 (i), (ii), (iv)에 의해 $\mathsf{D}_ju_\delta = J_\Omega(\partial_jw)$이므로 $u_\delta \in \mathbf{H}^1(\Omega)$이고 에너지는 (5)의 (i)의 $E_n(\delta)$이다. 공간 𝐇¹₀(Ω) 의 (1)의 (ii)에 의해 $u_\delta \in \mathbf{H}^1_0(\Omega)$이다. $0 \le w \le 1$이므로 $\lVert u_\delta \rVert^2 \le (2\delta)^n$이고, $E_n(\delta) \to 0$과 합하면 $\lVert u_\delta \rVert_{\mathbf{H}^1} \to 0$이다.

**2의 증명.** $S$의 원소의 개수에 대한 귀납법으로 $S = \{p\}$인 경우만 보이면 된다. $S = S' \cup \{p\}$이고 $p \notin S'$이면 $\Omega' = \Omega - S'$은 유계 열린집합이고, $\Omega'$과 $\{p\}$에 쓴 것과 $\Omega$와 $S'$에 쓴 것을 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (5)로 이으면 되기 때문이다.

$E = \Omega - \{p\}$라 하자. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)에 의해 왼쪽은 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이다. 그러므로 $\varphi \in C_c^1(\Omega)$에 대하여 $J_\Omega\varphi$가 왼쪽에 드는 것을 보이면 된다. $C(p, \delta) \subseteq \Omega$이고 $0 < \delta < 1$인 $\delta$에 대하여 $\zeta(x) = \eta_\delta(x - p)$로 두자. $\zeta$는 매끄럽고 $C(p, \delta^2)$을 품는 열린집합에서 $0$이므로 $\zeta\varphi$는 $E$에 포함되는 콤팩트 집합 밖에서 $0$이고, $J_\Omega(\zeta\varphi) \in \operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$이다. $\psi = (1 - \zeta)\varphi$는 $C(p, \delta)$ 밖에서 $0$이고 $|\psi| \le |\varphi|$이며
$$
\partial_j\psi = (1 - \zeta)\,\partial_j\varphi - \varphi\,\partial_j\zeta
$$
이다. $|\varphi|$와 모든 $|\partial_j\varphi|$가 $A$ 이하라 하면
$$
\begin{gathered}
\lVert J_\Omega\psi \rVert \le A(2\delta)^{n/2}, \\
\lVert J_\Omega\partial_j\psi \rVert \le A(2\delta)^{n/2} + AB\,E_n(\delta)^{1/2}
\end{gathered}
$$
이다. $\delta \to 0$일 때 오른쪽이 모두 $0$으로 가므로 $J_\Omega(\zeta\varphi) = J_\Omega\varphi - J_\Omega\psi$는 $\mathbf{H}^1(\Omega)$에서 $J_\Omega\varphi$로 수렴한다.

**3의 증명.** $\varphi_\delta(x) = 1 - \eta_\delta(x - p)$로 두자. $C(p, \delta) \subseteq \Omega$이면 $\varphi_\delta$를 $\Omega$로 제한한 함수는 $C_c^1(\Omega)$의 원소이고 $\varphi_\delta(p) = 1$이다. $0 \le \varphi_\delta \le 1$이므로
$$
\begin{aligned}
&\lVert J_\Omega\varphi_\delta \rVert_{\mathbf{H}^1}^2 \\
&\quad \le (2\delta)^n + B^2E_n(\delta)
\end{aligned}
$$
이고 오른쪽은 $\delta \to 0$일 때 $0$으로 간다. 그런 $C$가 있다면 $1 \le C\lVert J_\Omega\varphi_\delta \rVert_{\mathbf{H}^1}$이 모든 작은 $\delta$에서 성립해야 하므로 모순이다.

**4의 증명.** 구간 위의 소볼레프 공간의 (2)에 의해 $u$에 $f_u(c)$를 짝짓는 함수는 $\mathbf{H}^1(\Omega)$에서 선형이고 연속이다. 영 연장과 공 위에서 0 인 원소의 (1)에 의해 왼쪽은 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이고, $\varphi \in C_c^\infty(\Omega - \{c\})$를 $0$으로 늘인 함수가 주는 원소들이 거기서 조밀하다. 이런 원소에서 이 값은 $0$이므로 왼쪽은 오른쪽에 포함된다.

거꾸로 $u \in \mathbf{H}^1_0(\Omega)$이고 $f_u(c) = 0$이라 하자. $V_1 = (a, c)$, $V_2 = (c, b)$라 하면 $\operatorname{res}_{V_i}u \in \mathbf{H}^1(V_i)$이고 이것을 주는 연속함수는 $f_u$의 제한이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3)에 의해 $f_u(a) = f_u(b) = 0$이므로 같은 번호에 의해 $\operatorname{res}_{V_i}u \in \mathbf{H}^1_0(V_i)$이다. 영 연장과 공 위에서 0 인 원소의 (1)에 의해 이것을 $\Omega - \{c\}$까지 $0$으로 늘인 원소는 $\mathbf{H}^1_0(\Omega - \{c\})$에 들고, 𝐋² 에서의 제한과 영 연장의 (3)과 (5)에 의해 두 원소의 합을 $\Omega$까지 늘인 것이 $u$이다.

두 공간이 다른 것은 $[a, c]$와 $[c, b]$에서 일차식이고 $f(a) = f(b) = 0$, $f(c) = 1$인 연속함수 $f$가 주는 원소에서 보인다. 경계에서 0 인 연속함수의 (2)에 의해 $J_\Omega f \in \mathbf{H}^1_0(\Omega)$이다.
:::

## 예시와 반례

:::example[에너지가 줄어드는 빠르기]
$n = 2$에서 에너지는 $2\pi/\ln(1/\delta)$입니다. $\delta = 10^{-2}$이면 약 $1.36$, $\delta = 10^{-4}$이면 약 $0.68$, $\delta = 10^{-8}$이면 약 $0.34$입니다. $0$으로 가기는 하지만 아주 느립니다. $\delta$를 제곱할 때마다 절반이 됩니다.
:::

:::example[구멍 난 원판의 경계에서 0]
$n = 2$, $\Omega = B(0, 1)$이고 $w(x) = 1 - \lVert x \rVert^2$이라 합니다. $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이므로 (2)에 의해 $w$가 주는 원소는 $\mathbf{H}^1_0(\Omega - \{0\})$에 듭니다. 그런데 $0$은 $\Omega - \{0\}$의 경계의 점이고 $w(0) = 1$입니다. 그래서 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (1)은 거꾸로는 성립하지 않습니다. $n \ge 2$일 때 경계의 외딴점에서는 $\mathbf{H}^1_0$의 원소가 $0$이 아닌 값에 이어질 수 있습니다.
:::

:::counterexample[공은 지울 수 없다]
$n \ge 2$이고 $C(p, r) \subseteq \Omega$, $r > 0$이면 $\operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega - C(p, r)))$는 $\mathbf{H}^1_0(\Omega)$보다 작습니다. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (2)에 의해 왼쪽의 원소는 $B(p, r)$에서 $0$이어야 하는데, $C(p, r)$에서 $1$인 범프 함수로 만든 시험함수가 있기 때문입니다. 작은 공이라도 점과는 다릅니다.
:::

## 확인 질문

:::check[원점에서 1, 반지름 δ 에서 0 으로 곧게 내려오는 원뿔을 쓰면 왜 안 되는가?]
$n = 2$에서 원뿔의 기울기의 크기는 $1/\delta$이고 밑면의 넓이는 $\pi\delta^2$이므로 에너지는 $\delta$와 관계없이 $\pi$입니다. $0$으로 가지 않습니다. 로그는 기울기를 여러 크기의 고리에 고르게 나누어 에너지를 줄입니다. $n \ge 3$이면 원뿔의 에너지도 $\delta^{n-2}$의 상수배여서 $0$으로 갑니다.
:::

:::check[(2)는 𝐇¹₀(Ω − S) 의 원소가 S 의 점에서 0 이라는 말과 어긋나지 않는가?]
어긋나지 않습니다. $\mathbf{H}^1_0(\Omega - S)$의 원소는 $S$의 둘레에서 $0$인 시험함수로 어림할 수 있는 원소이고, $n \ge 2$이면 극한에서 $S$의 점에 관한 흔적이 남지 않습니다.
:::
