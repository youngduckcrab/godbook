---
title: 작은 구멍과 첫째 고윳값
title_en: Small Holes and the First Eigenvalue
aliases: [구멍을 뚫은 영역의 첫째 고윳값, 작은 구멍의 로그 어림, eigenvalues of perforated domains, small Dirichlet hole]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "35J25", "35B20"]
level: undergrad
summary: "평면의 유계 열린집합에서 반지름이 ε 인 닫힌 원판을 빼고 구멍의 가장자리도 고정하면 첫째 디리클레 고윳값은 커지지만, 늘어나는 양은 상수를 ln(1/ε) 로 나눈 것을 넘지 못한다. 따라서 구멍이 작아지면 고윳값은 원래의 것으로 돌아온다. 구간에서 한 점을 둘러싼 작은 구간을 뺄 때는 그렇지 않다."
requires: [open-set-in-metric-space, dirichlet-eigenvalues-of-a-bounded-open-set, open-ball, smoothness-of-eigenfunctions, connected-space, min-max-and-domain-monotonicity, weak-derivatives-of-classical-functions, product-and-change-of-variables-in-h1, sobolev-space-h1-zero, zero-extension-and-zero-on-a-ball, first-dirichlet-eigenfunction]
proof: full
sources:
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "1. Introduction, 디리클레 조건의 구멍에 관한 앞선 결과의 소개 (pp.2–3)"
    checked: original
    note: "디리클레 조건을 둔 작은 구멍에서 고윳값이 얼마나 변하는지에 관한 앞선 결과들을 더 정밀한 점근식으로 소개하고 증명은 싣지 않는다. 이 항목은 첫째 고윳값을 위와 아래에서 어림하기만 하며, 로그 잘라내기를 곱한 고유벡터로 증명한다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 10, Theorem 10.2 (p.59)"
    checked: original
    note: "영역을 줄이면 디리클레 고윳값이 작아지지 않는다는 것으로, (1)의 왼쪽 부등식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 유계 [[open-set-in-metric-space|열린집합]]이고 $p \in \Omega$이다. $\lambda_1(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]] 가운데 첫째이고, $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. $\lambda_1(\Omega)$의 [[smoothness-of-eigenfunctions|고유함수]] $U$로 $\int_\Omega U^2 = 1$인 것을 하나 정한다.

1. (두 쪽의 어림) $0 < \varepsilon < 1$이고 $C(p, \sqrt\varepsilon) \subseteq \Omega$라 하고, $M$을 $C(p, \sqrt\varepsilon)$에서의 $|U|$의 최댓값이라 하자. $\pi\varepsilon M^2 < 1$이면
   $$
   \begin{aligned}
   \lambda_1(\Omega) &\le \lambda_1(\Omega - C(p, \varepsilon)) \\
   &\le \lambda_1(\Omega) \\
   &\quad + \frac{4\pi M^2}{(1 - \pi\varepsilon M^2)\ln(1/\varepsilon)}
   \end{aligned}
   $$
   이다.
2. (구멍이 작아질 때) 실수 $C$와 $0 < \varepsilon_0 < 1$이 있어, $0 < \varepsilon \le \varepsilon_0$이면 $C(p, \varepsilon) \subseteq \Omega$이고
   $$
   \begin{aligned}
   0 &\le \lambda_1(\Omega - C(p, \varepsilon)) - \lambda_1(\Omega) \\
   &\le \frac{C}{\ln(1/\varepsilon)}
   \end{aligned}
   $$
   이다. 따라서 $\varepsilon \to 0$일 때 $\lambda_1(\Omega - C(p, \varepsilon)) \to \lambda_1(\Omega)$이다.
3. (반드시 커진다) $\Omega$가 [[connected-space|연결]]이고 $C(p, \varepsilon) \subseteq \Omega$이면 $\lambda_1(\Omega) < \lambda_1(\Omega - C(p, \varepsilon))$이다.
:::

:::english
Let $\Omega$ be a bounded open subset of $\mathbb{R}^2$ and $p \in \Omega$. Let $\lambda_1(\Omega)$ be the first Dirichlet eigenvalue, $B(p, r)$ and $C(p, r)$ the open and closed balls. Fix one eigenfunction $U$ for $\lambda_1(\Omega)$ with $\int_\Omega U^2 = 1$.

1. (Two-sided bound) Let $0 < \varepsilon < 1$ with $C(p, \sqrt\varepsilon) \subseteq \Omega$, and let $M$ be the maximum of $|U|$ on $C(p, \sqrt\varepsilon)$. If $\pi\varepsilon M^2 < 1$, then
   $$
   \begin{aligned}
   \lambda_1(\Omega) &\le \lambda_1(\Omega - C(p, \varepsilon)) \\
   &\le \lambda_1(\Omega) \\
   &\quad + \frac{4\pi M^2}{(1 - \pi\varepsilon M^2)\ln(1/\varepsilon)}.
   \end{aligned}
   $$
2. (Shrinking holes) There are a real $C$ and $0 < \varepsilon_0 < 1$ such that for $0 < \varepsilon \le \varepsilon_0$ we have $C(p, \varepsilon) \subseteq \Omega$ and
   $$
   \begin{aligned}
   0 &\le \lambda_1(\Omega - C(p, \varepsilon)) - \lambda_1(\Omega) \\
   &\le \frac{C}{\ln(1/\varepsilon)}.
   \end{aligned}
   $$
   Hence $\lambda_1(\Omega - C(p, \varepsilon)) \to \lambda_1(\Omega)$ as $\varepsilon \to 0$.
3. (Strict increase) If $\Omega$ is connected and $C(p, \varepsilon) \subseteq \Omega$, then $\lambda_1(\Omega) < \lambda_1(\Omega - C(p, \varepsilon))$.
:::

## 직관

북의 한가운데를 가는 막대로 눌러 고정하면 소리가 높아집니다. 얼마나 높아질까요? 막대가 아주 가늘어지면 막은 막대 바로 옆에서만 가파르게 내려오고 나머지에서는 거의 원래의 모양을 지킬 수 있습니다. 그 가파른 부분의 에너지가 높아지는 양을 정합니다.

평면에서는 반지름 $\sqrt\varepsilon$에서 $\varepsilon$까지 로그 모양으로 내려오면 에너지가 $4\pi/\ln(1/\varepsilon)$로 작습니다. 원래 모양에 이 함수를 곱한 것을 후보로 쓰면 (1)의 오른쪽이 나옵니다.

로그는 매우 천천히 커집니다. $\varepsilon$을 $10^{-2}$에서 $10^{-4}$으로 줄여도 $\ln(1/\varepsilon)$은 두 배가 될 뿐입니다. 이 어림만 보면 구멍의 영향은 반지름이 작아져도 더디게 사라집니다.

## 증명

:::idea
$u = J_\Omega U$에 구멍에서 $0$이고 멀리서 $1$인 로그 모양의 함수 $\psi$를 곱합니다. 곱한 것의 에너지는 $\psi^2u$로 시험한 식을 쓰면 깔끔하게 정리됩니다.
:::

:::hint
$\langle \mathsf{D}(\psi^2u), \mathsf{D}u \rangle = \lambda_1(\Omega)\lVert \psi u \rVert^2$의 왼쪽을 $\lVert \mathsf{D}(\psi u) \rVert^2$과 비교하십시오.
:::

:::proof
$\lambda_1 = \lambda_1(\Omega)$, $u = J_\Omega U$, $D = \Omega - C(p, \varepsilon)$으로 쓴다.

**1의 증명.** $D$는 열린집합이고, $C(p, \varepsilon)$은 $B(p, \sqrt\varepsilon) \subseteq \Omega$에 포함되고 같지 않으므로 $D \ne \emptyset$이다. 왼쪽 부등식은 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)이다.

$\chi(x) = \chi_\delta(x - p)$를 $\delta = \sqrt\varepsilon$인 로그 잘라내기([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (5))라 하고 $\psi = 1 - \chi$로 둔다. $\psi$의 값은 $0$과 $1$ 사이이고, $C(p, \varepsilon)$에서 $0$, $B(p, \sqrt\varepsilon)$ 밖에서 $1$이다. $\psi$는 중심이 $p$이고 반지름이 $\varepsilon$, $\sqrt\varepsilon$인 두 원 밖에서 연속미분가능하고 그 편도함수는 유계이며, $E_2(\sqrt\varepsilon) = 2\pi/\ln(1/\sqrt\varepsilon)$이므로
$$
\begin{aligned}
\int_\Omega\bigl((\partial_1\psi)^2 + (\partial_2\psi)^2\bigr) &= E_2(\sqrt\varepsilon) \\
&= \frac{4\pi}{\ln(1/\varepsilon)}
\end{aligned}
$$
이다(두 원 위에서는 피적분함수를 정하지 않는다). [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (5)에 의해 $w = \mathsf{M}_\psi u$와 $\mathsf{M}_{\psi^2}u$는 $\mathbf{H}^1(\Omega)$의 원소이다. $u - w = \mathsf{M}_\chi u$와 $u - \mathsf{M}_{\psi^2}u = \mathsf{M}_{2\chi - \chi^2}u$는 $\Omega$에 포함되는 콤팩트 집합 $C(p, \sqrt\varepsilon)$ 밖에서 $0$이므로 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (ii)에 의해 $\mathbf{H}^1_0(\Omega)$의 원소이고, 따라서 $w$와 $\mathsf{M}_{\psi^2}u$도 그렇다.

$a_j = \mathsf{M}_\psi\mathsf{D}_ju$, $b_j = \mathsf{M}_{\partial_j\psi}u$로 쓰면 $\mathsf{D}_jw = a_j + b_j$이고 $\langle \mathsf{D}_j(\mathsf{M}_{\psi^2}u), \mathsf{D}_ju \rangle = \lVert a_j \rVert^2 + 2\langle a_j, b_j \rangle$이다. $u \in E_{\lambda_1}(\Omega)$이므로
$$
\begin{aligned}
\lVert \mathsf{D}w \rVert^2 &= \sum_{j=1}^{2}\bigl(\lVert a_j \rVert^2 + 2\langle a_j, b_j \rangle + \lVert b_j \rVert^2\bigr) \\
&= \langle \mathsf{D}(\mathsf{M}_{\psi^2}u), \mathsf{D}u \rangle + \sum_{j=1}^{2}\lVert b_j \rVert^2 \\
&= \lambda_1\lVert w \rVert^2 + \sum_{j=1}^{2}\lVert b_j \rVert^2
\end{aligned}
$$
이다. $\partial_j\psi$는 $C(p, \sqrt\varepsilon)$ 밖에서 $0$이므로 $\sum_j\lVert b_j \rVert^2 \le 4\pi M^2/\ln(1/\varepsilon)$이다. 또 $C(p, \sqrt\varepsilon)$ 밖에서 $\psi = 1$이므로
$$
\begin{aligned}
\lVert w \rVert^2 &\ge 1 - \int_{C(p, \sqrt\varepsilon)}U^2 \\
&\ge 1 - \pi\varepsilon M^2 > 0
\end{aligned}
$$
이다.

$\operatorname{res}_{B(p, \varepsilon)}w = 0$이므로 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (2)에 의해 $w = \operatorname{ext}_\Omega z$인 $z \in \mathbf{H}^1_0(D)$가 있고, 그 (1)의 (i)에 의해 $\lVert z \rVert = \lVert w \rVert$, $\lVert \mathsf{D}z \rVert = \lVert \mathsf{D}w \rVert$이다. 유계 열린집합의 디리클레 고윳값의 (1)의 (ii)에 의해 $\lambda_1(D) \le \lVert \mathsf{D}w \rVert^2/\lVert w \rVert^2$이고, 위의 두 어림에서 오른쪽 부등식이 나온다.

**2의 증명.** $0 < r < 1$이고 $C(p, r) \subseteq \Omega$인 $r$를 하나 잡고 $C(p, r)$에서의 $|U|$의 최댓값을 $M_0$이라 하자. $\varepsilon_0 = \min\{r^2, 1/(2\pi M_0^2 + 1)\}$으로 둔다. $0 < \varepsilon \le \varepsilon_0$이면 $\sqrt\varepsilon \le r$이므로 (1)의 $M$은 $M_0$ 이하이고 $\pi\varepsilon M^2 \le \frac12$이다. 따라서 $C = 8\pi M_0^2$이면 된다.

**3의 증명.** 점 $p + (\varepsilon, 0)$은 $\Omega$에 들고 $\Omega$는 열린집합이므로, $\varepsilon$보다 조금 큰 $t$에서 $p + (t, 0) \in D$이고 $D \ne \emptyset$이다. $B(p, \varepsilon)$은 $D$와 만나지 않는 열린집합이므로 $p$는 $D$의 폐포에 들지 않는다. [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (4)에서 나온다.
:::

## 예시와 반례

:::example[원판의 한가운데]
$\Omega = B(0, 1)$, $p = 0$이라 합시다. $\Omega$는 연결이므로 (3)에 의해 모든 $0 < \varepsilon < 1$에서 $\lambda_1(\Omega - C(0, \varepsilon)) > j_{0,1}^2$이고, $j_{0,1}^2$은 약 $5.78$입니다. 구멍을 $\varepsilon \to 0$으로 줄이면 (2)에 의해 이 값으로 내려갑니다.
:::

:::counterexample[구간에서는 돌아오지 않는다]
한 변수에서는 결론이 다릅니다. $\Omega = (-1, 1)$이면 $\lambda_1(\Omega) = \pi^2/4$입니다. $[-\varepsilon, \varepsilon]$을 빼면 길이가 $1 - \varepsilon$인 구간 두 개가 남고 첫째 고윳값은 $\pi^2/(1 - \varepsilon)^2$입니다. $\varepsilon \to 0$일 때 이것은 $\pi^2$으로 가고, $\pi^2/4$로 돌아가지 않습니다. 줄의 한 점을 누르는 것은 아무리 가늘게 눌러도 줄을 둘로 나누는 것과 같습니다.
:::

:::counterexample[연결이 아니면 커지지 않을 수 있다]
$\Omega = B(0, 2) \cup B((4, 0), 1)$이고 $p = (4, 0)$이라 합시다. 구멍을 작은 원판에 뚫으면 첫째 고윳값은 큰 원판의 첫째 고윳값 그대로입니다. 구멍을 뚫은 작은 원판의 첫째 고윳값은 큰 원판의 것의 네 배보다 크기 때문입니다. (3)에서 연결이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)의 오른쪽에서 U 의 값이 구멍 가까이에서 작으면 어떻게 되는가?]
$M$이 작아지므로 늘어나는 양의 어림도 작아집니다. 막이 거의 움직이지 않는 곳을 고정하는 것은 소리에 영향을 적게 줍니다.
:::

:::check[증명에서 곱하는 함수를 로그가 아니라 반지름에 비례하게 올라가는 함수로 바꾸면 무엇이 달라지는가?]
반지름 $\varepsilon$에서 $0$, $2\varepsilon$에서 $1$이 되게 일차로 올리면 기울기의 크기는 $1/\varepsilon$이고 고리의 넓이는 $3\pi\varepsilon^2$이므로 에너지는 $3\pi$입니다. $\varepsilon$이 작아져도 줄지 않아서 (2)의 수렴이 나오지 않습니다.
:::
