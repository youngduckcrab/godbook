---
title: 질량작용 반응항의 부호와 보존량
title_en: Signs and Conserved Quantities of Mass-Action Reaction Terms
aliases: [질량작용 법칙, 질량작용 반응항, 준양성, 준양성인 반응항, 보존량이 있는 반응확산 방정식, 자기촉매 반응, law of mass action, mass-action reaction term, quasi-positivity, quasi-positive, conservation law, autocatalysis]
kind: proposition
field: mathematical-biology
msc: ["92E20", "35K57", "80A30"]
level: grad
summary: "질량작용 방정식의 오른쪽을 반응확산 연립방정식의 반응항으로 쓸 때 물려받는 성질을 모은다. 성분마다 양인 부분과 그 물질의 양이 곱해진 음인 부분으로 나뉘므로 없는 물질은 줄지 않는다. 반응이 바꾸지 않는 일차식은, 흐름이 없는 상자에서는 적분이 보존되고 확산계수가 같으면 열방정식을 만족한다."
requires: [chemical-reaction-network, reaction-diffusion-equation, heat-equation-in-n-variables, uniqueness-for-the-heat-equation-on-rn, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-maps-are-locally-lipschitz, continuously-differentiable-map, compact-space, heine-borel-in-rn, power-of-a-real-number, sum-over-a-finite-set, finite-sum-of-reals, standard-inner-product, orthogonal-complement, fubini-theorem-on-a-box, divergence-theorem-on-familiar-regions, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, properties-of-integral-over-jordan-sets, fundamental-theorem-of-calculus-second-form, continuous-on-compact-is-uniformly-continuous, cosine-and-sine, exponential-function]
proof: full
sources:
  - ref: dilao-reaction-diffusion-morphogenesis
    loc: "II장 A절 The mass action law and the Turing hypothesis, 식 (1) (p.3), 가정 i)–iii)과 식 (2)–(4) (p.4), 식 (5), (6) (p.5), II장 B절 식 (13)–(15) (p.7), C절 식 (18)–(20) (p.9)"
    checked: original
    note: "출처의 식 (2)가 질량작용 방정식이고, 식 (4), (5)는 계수행렬의 행 사이의 일차관계에서 나오는 보존 법칙을 상미분방정식에 대해 적는다. (3)의 (i)이 이것에 해당한다. 튜링의 반응망 (13)과 브뤼셀레이터의 반응망 (18)에서 보존 법칙 (15), (20)을 적는 것이 그 보기이고, (18)의 반응 2X + Y → 3X 는 (4)의 (ii)의 마지막 반응과 같은 꼴이다. 출처는 물질이 매체에 고르게 섞여 있고 밀도가 낮다는 것, 부피와 온도가 일정하다는 것, 분자가 서로 독립으로 움직인다는 것을 가정으로 든다. 확산이 있을 때의 (3)의 (ii), (iii)과 모든 증명은 이 사이트에서 썼다."
  - ref: gambino-lupo-sammartino-schnakenberg
    loc: "1절 식 (1.2) (p.2)"
    checked: original
    note: "(4)의 (ii)의 반응항은 출처의 식 (1.2)이고 슈나켄베르크 반응이라 불린다. 반응항을 내는 반응망은 이 사이트에서 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m$은 자연수이고 $(\mathcal{Y}, \mathcal{R})$은 종이 $m$개인 [[chemical-reaction-network|화학 반응망]], $\kappa$는 그 비율상수이며
$$
f(x) = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y\,(y' - y)
$$
는 그 항목의 질량작용 방정식의 오른쪽이다. $[0, \infty)^m$과 반응 공간 $S$도 그 항목의 것이고, $S^\perp$는 [[orthogonal-complement|직교 여공간]]이다. 여기의 $\kappa$는 비율상수이고 확산계수가 아니다. $d_1, \dots, d_m$은 양수이고
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (1 \le i \le m)
$$
의 해는 [[reaction-diffusion-equation|반응확산 방정식]]의 것이다.

**준양성.** $K \subseteq \mathbb{R}^m$이 $[0, \infty)^m$을 포함하고 $h : K \to \mathbb{R}^m$이라 하자. 모든 $i$와, $x_i = 0$인 모든 $x \in [0, \infty)^m$에서 $h_i(x) \ge 0$이면 $h$를 **준양성**(quasi-positive)이라 한다.

다음이 성립한다.

1. (**다항식과 부호의 꼴**) 모든 $i$에서, 계수가 모두 $0$ 이상인 $m$변수 다항함수 $P_i$, $Q_i$가 있어 모든 $x \in \mathbb{R}^m$에서
   $$
   f_i(x) = P_i(x) - x_i\,Q_i(x)
   $$
   이다. $f$는 모든 자연수 $k$에서 $k$번 연속미분가능하고, $\mathbb{R}^m$의 모든 콤팩트 부분집합 위에서 립시츠이다.
2. (**없는 물질은 줄지 않는다**) $f$는 준양성이다.
3. (**보존량**) $\ell \in S^\perp$, 곧 모든 반응 $y \to y'$에서 $\langle \ell, y' - y \rangle = 0$이라 하자.
   - (i) 모든 $x \in \mathbb{R}^m$에서 $\langle \ell, f(x) \rangle = 0$이다.
   - (ii) $u$가 $\Omega \times (0, T)$에서 위의 연립방정식의 해이고, $d > 0$이 있어 $\ell_i \ne 0$인 모든 $i$에서 $d_i = d$이면, $w = \langle \ell, u \rangle$는 $\partial_tw = d\operatorname{lap} w$의 해이다.
   - (iii) $L_1, \dots, L_n$이 양수이고 $\Omega = \{x \in \mathbb{R}^n : 0 < x_j < L_j\ (1 \le j \le n)\}$, $0 < T < \infty$라 하자. $u$가 $\Omega \times (0, T)$에서 해이고, $u_i$는 $\overline{\Omega} \times [0, T]$의 연속함수로, $\partial_ju_i$는 $\overline{\Omega} \times (0, T)$의 연속함수로 늘어나며, 늘인 $\partial_ju_i$가 $x_j = 0$이거나 $x_j = L_j$인 모든 점에서 $0$이라 하자. 그러면
     $$
     \int_{\overline{\Omega}} \langle \ell, u(x, t) \rangle\,dx
     $$
     는 $0 \le t \le T$에서 $t$에 따르지 않는다. $d_i$는 서로 달라도 된다.
4. (**두 반응망**) $k$, $\alpha$, $\beta$는 양수이다.
   - (i) 종이 $X_1$, $X_2$이고 반응이 $X_1 + X_2 \to 2X_2$ 하나이며 비율상수가 $k$이면 $f(x) = (-kx_1x_2,\ kx_1x_2)$이고 $\ell = (1, 1) \in S^\perp$이다. 연립방정식의 해 $u$와 실수 $N$이 모든 점에서 $u_1 + u_2 = N$을 만족하면
     $$
     \begin{aligned}
     \partial_tu_2 &= d_2\operatorname{lap} u_2 \\
     &\quad + ku_2(N - u_2)
     \end{aligned}
     $$
     이다.
   - (ii) 종이 $X_1$, $X_2$이고 반응이 $0 \to X_1$, $X_1 \to 0$, $0 \to X_2$, $2X_1 + X_2 \to 3X_1$이며 비율상수가 차례로 $\alpha$, $1$, $\beta$, $1$이면
     $$
     \begin{aligned}
     f_1(x) &= \alpha - x_1 + x_1^2x_2, \\
     f_2(x) &= \beta - x_1^2x_2
     \end{aligned}
     $$
     이고 $S^\perp = \{0\}$이다.
:::

:::english
Let $m$ be a natural number, $(\mathcal{Y}, \mathcal{R})$ a chemical reaction network with $m$ species, $\kappa$ its rate constants, and $f(x) = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y\,(y' - y)$ the right-hand side of the mass-action equation of that entry. The set $[0, \infty)^m$ and the stoichiometric subspace $S$ are also from that entry, and $S^\perp$ is the orthogonal complement. Here $\kappa$ stands for rate constants, not for a diffusivity. Let $d_1, \dots, d_m$ be positive. Solutions of $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ ($1 \le i \le m$) are those of the entry on reaction–diffusion equations.

**Quasi-positivity.** Let $K \subseteq \mathbb{R}^m$ contain $[0, \infty)^m$ and let $h : K \to \mathbb{R}^m$. If $h_i(x) \ge 0$ for every $i$ and every $x \in [0, \infty)^m$ with $x_i = 0$, then $h$ is called **quasi-positive**.

The following hold.

1. (Polynomials and the form of the signs) For every $i$ there are polynomial functions $P_i$, $Q_i$ in $m$ variables with nonnegative coefficients such that $f_i(x) = P_i(x) - x_i\,Q_i(x)$ for all $x \in \mathbb{R}^m$. The map $f$ is $k$ times continuously differentiable for every natural number $k$ and Lipschitz on every compact subset of $\mathbb{R}^m$.
2. (An absent substance does not decrease) $f$ is quasi-positive.
3. (Conserved quantities) Let $\ell \in S^\perp$, that is, $\langle \ell, y' - y \rangle = 0$ for every reaction $y \to y'$.
   - (i) $\langle \ell, f(x) \rangle = 0$ for all $x \in \mathbb{R}^m$.
   - (ii) If $u$ solves the system on $\Omega \times (0, T)$ and there is $d > 0$ with $d_i = d$ for every $i$ with $\ell_i \ne 0$, then $w = \langle \ell, u \rangle$ solves $\partial_tw = d\operatorname{lap} w$.
   - (iii) Let $L_1, \dots, L_n$ be positive, $\Omega = \{x \in \mathbb{R}^n : 0 < x_j < L_j\ (1 \le j \le n)\}$ and $0 < T < \infty$. Let $u$ be a solution on $\Omega \times (0, T)$ such that $u_i$ extends to a continuous function on $\overline{\Omega} \times [0, T]$, $\partial_ju_i$ extends to a continuous function on $\overline{\Omega} \times (0, T)$, and the extended $\partial_ju_i$ vanishes at all points with $x_j = 0$ or $x_j = L_j$. Then $\int_{\overline{\Omega}} \langle \ell, u(x, t) \rangle\,dx$ does not depend on $t$ for $0 \le t \le T$. The $d_i$ may differ.
4. (Two networks) Let $k$, $\alpha$, $\beta$ be positive.
   - (i) If the species are $X_1$, $X_2$ and the only reaction is $X_1 + X_2 \to 2X_2$ with rate constant $k$, then $f(x) = (-kx_1x_2,\ kx_1x_2)$ and $\ell = (1, 1) \in S^\perp$. If a solution $u$ of the system and a real number $N$ satisfy $u_1 + u_2 = N$ at every point, then $\partial_tu_2 = d_2\operatorname{lap} u_2 + ku_2(N - u_2)$.
   - (ii) If the species are $X_1$, $X_2$ and the reactions $0 \to X_1$, $X_1 \to 0$, $0 \to X_2$, $2X_1 + X_2 \to 3X_1$ have rate constants $\alpha$, $1$, $\beta$, $1$ in this order, then $f_1(x) = \alpha - x_1 + x_1^2x_2$, $f_2(x) = \beta - x_1^2x_2$ and $S^\perp = \{0\}$.
:::

## 직관

분자가 만나야 반응이 일어난다면, 반응의 빠르기는 재료의 농도를 곱한 것에 비례합니다. 여기서 두 가지가 곧바로 나옵니다. 첫째, 어떤 물질이 줄어드는 반응은 그 물질을 재료로 써야 하므로, 물질이 바닥나면 줄어드는 반응도 멈춥니다. (1)에서 음인 항마다 $x_i$가 곱해져 있는 것이 이것이고, (2)는 그 결과입니다. 농도를 나타내는 방정식이 음수를 내놓지 않으려면 꼭 있어야 할 성질입니다.

둘째, 반응은 원자를 만들거나 없애지 않습니다. 반응마다 바뀌지 않는 합이 있으면 그 합은 반응항에서 사라집니다. 확산은 물질을 옮길 뿐이므로, 벽으로 나가는 흐름이 없으면 전체의 양도 그대로입니다. 그러나 자리마다의 합까지 단순하게 움직인다는 보장은 없습니다. 물질마다 퍼지는 빠르기가 다르면 합을 이루는 두 물질이 서로 다른 속도로 흩어지기 때문입니다. 빠르기가 같으면 합이 열방정식을 따른다는 것이 (3)의 (ii)이고, 다르면 그렇지 않을 수 있습니다.

## 증명

:::idea
반응을 하나씩 봅니다. 한 반응이 $i$번째 종을 줄이면 재료에 그 종이 적어도 하나 들어 있으므로 $x^y$에서 $x_i$를 하나 꺼낼 수 있습니다. 보존량은 반응항과 내적해서 없앱니다.
:::

:::hint
(3)의 (iii)에서 이계 도함수가 경계까지 연속이라고는 하지 않았습니다. 조금 작은 상자에서 적분하고, 상자를 키울 때 겉면의 흐름이 어떻게 되는지 보세요.
:::

:::proof
**1의 증명.** 반응 $y \to y'$이 $f_i(x)$에 더하는 항은 $\kappa_{y \to y'}(y'_i - y_i)x^y$이다. $y'_i \ge y_i$이면 이 항을 $P_i$에 넣는다. 계수는 $0$ 이상이다. $y'_i < y_i$이면 $y_i \ge 1$이므로, $y$의 $i$번째 성분을 $1$ 줄인 벡터를 $z$라 하면 $z$의 성분은 $0$ 이상인 정수이고 $x^y = x_i\,x^z$이다. 이때 $\kappa_{y \to y'}(y_i - y'_i)x^z$를 $Q_i$에 넣는다. 계수는 양수이다. 반응 전체에 대해 더하면 등식을 얻는다. 더할 항이 없으면 $P_i$나 $Q_i$는 $0$이다.

좌표함수와 상수함수는 $k$번 연속미분가능하므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]에 의해 다항함수를 성분으로 갖는 $f$도 그렇다. 콤팩트 집합 위에서 립시츠라는 것은 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상의 국소 립시츠 성질]]의 (4)이다.

**2의 증명.** $x \in [0, \infty)^m$이고 $x_i = 0$이면 (1)에 의해 $f_i(x) = P_i(x)$이고, 계수와 변수가 모두 $0$ 이상이므로 $P_i(x) \ge 0$이다.

**3의 증명.** (i) 내적의 선형성에 의해
$$
\begin{aligned}
&\langle \ell, f(x) \rangle \\
&\ = \sum_{(y, y') \in \mathcal{R}} \kappa_{y \to y'}\,x^y\,\langle \ell, y' - y \rangle = 0
\end{aligned}
$$
이다.

(ii) 방정식에 $\ell_i$를 곱해 더하면 (i)에 의해
$$
\begin{aligned}
\partial_tw &= \sum_{i=1}^{m} \ell_id_i\operatorname{lap} u_i \\
&= d\sum_{i=1}^{m} \ell_i\operatorname{lap} u_i = d\operatorname{lap} w
\end{aligned}
$$
이다. 둘째 등호는 $\ell_i = 0$인 항이 양쪽에서 $0$이기 때문이다. 필요한 편도함수는 $u_i$의 것의 일차결합이므로 있고 연속이다.

(iii) $g = \langle \ell, u \rangle$라 하자. (i)에 의해 $\Omega \times (0, T)$에서
$$
\partial_tg = \sum_{i=1}^{m}\sum_{j=1}^{n} \ell_id_i\,\partial_j\partial_ju_i
$$
이다. $0 < t_1 < t_2 < T$를 정하고, $L_j/2$ 가운데 가장 작은 것보다 작은 $\delta > 0$에 대하여 $R_\delta = \{x : \delta \le x_j \le L_j - \delta\ (1 \le j \le n)\}$라 하자. $R_\delta \times [t_1, t_2]$는 $\Omega \times (0, T)$에 포함되는 닫힌 상자이고 그 위에서 위의 함수들은 연속이다. $t$에 대해 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]을 쓰고 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5)로 순서를 바꾸면
$$
\begin{aligned}
&\int_{R_\delta} \bigl(g(x, t_2) - g(x, t_1)\bigr)\,dx \\
&\ = \sum_{i=1}^{m}\sum_{j=1}^{n} \ell_id_i \\
&\qquad \cdot \int_{t_1}^{t_2}\Bigl(\int_{R_\delta} \partial_j\partial_ju_i(x, t)\,dx\Bigr)\,dt
\end{aligned}
$$
이다. 안쪽 적분은 $j$번째 성분이 $\partial_ju_i$이고 나머지 성분이 $0$인 벡터장의 발산의 적분이므로, [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (1)에 의해 $x_j = L_j - \delta$인 면에서의 $\partial_ju_i$의 적분에서 $x_j = \delta$인 면에서의 적분을 뺀 것이다($n = 1$이면 두 값의 차 자체이다).

$\varepsilon > 0$이라 하자. $\overline{\Omega} \times [t_1, t_2]$는 콤팩트이므로 늘인 $\partial_ju_i$는 그 위에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이고, $x_j = 0$과 $x_j = L_j$에서 $0$이다. 따라서 $\delta$가 충분히 작으면 $x_j = \delta$와 $x_j = L_j - \delta$인 점에서 모든 $i$, $j$에 대하여 $|\partial_ju_i| \le \varepsilon$이다. $V$를 $1$과 $L_j$ 가운데 큰 것을 모든 $j$에 대해 곱한 수라 하면 안쪽 적분의 크기는 $2\varepsilon V$ 이하이다. $C = \sum_{i=1}^{m} |\ell_i|d_i$라 하면 위 식의 오른쪽의 크기는 $2\varepsilon nVCT$ 이하이다. 한편 $g$는 $\overline{\Omega} \times [0, T]$에서 연속이므로 어떤 $M$으로 $|g| \le M$이고, [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)와 (4)에 의해 $\overline{\Omega}$ 위의 적분과 $R_\delta$ 위의 적분의 차는 $M(\operatorname{vol}(\overline{\Omega}) - \operatorname{vol}(R_\delta))$ 이하이며 $\delta$가 $0$으로 가면 $0$으로 간다. 따라서
$$
\int_{\overline{\Omega}} g(x, t_2)\,dx = \int_{\overline{\Omega}} g(x, t_1)\,dx
$$
이다. 곧 이 적분은 $(0, T)$에서 상수이다. $g$는 콤팩트 집합 $\overline{\Omega} \times [0, T]$에서 고르게 연속이므로 이 적분은 $t \in [0, T]$의 연속함수이고, 따라서 $[0, T]$에서 상수이다.

**4의 증명.** (i) $y = (1, 1)$, $y' = (0, 2)$이고 $y' - y = (-1, 1)$, $x^y = x_1x_2$이다. $\langle (1, 1), (-1, 1) \rangle = 0$이다. $u_1 = N - u_2$를 $u_2$의 방정식에 넣으면 된다. (ii) 반응 벡터는 차례로 $(1, 0)$, $(-1, 0)$, $(0, 1)$, $(1, -1)$이고 $x^y$는 차례로 $1$, $x_1$, $1$, $x_1^2x_2$이다. 더하면 $f$를 얻는다. $(1, 0)$과 $(0, 1)$이 $S$에 들므로 $S = \mathbb{R}^2$이고 $S^\perp = \{0\}$이다.
:::

## 예시와 반례

:::example[전염되듯 퍼지는 반응에서 로지스틱 반응항이 나온다]
(4)의 (i)에서 $X_2$는 $X_1$을 만나 자기와 같은 것을 하나 더 만듭니다. 소문이나 불씨, 자기촉매 반응의 가장 단순한 꼴입니다. 공간이 $\mathbb{R}^n$ 전체이고 $d_1 = d_2 = 1$이며 처음에 어디에서나 $u_1 + u_2 = N$이라 합시다. $u$가 $\mathbb{R}^n \times [0, T]$에서 연속이고 유계이면, (3)의 (ii)에 의해 $w = u_1 + u_2$는 처음 값이 상수 $N$인 열방정식의 유계인 해이므로 [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (2)에 의해 $w = N$입니다. 그래서 연립방정식이
$$
\partial_tu_2 = \operatorname{lap} u_2 + ku_2(N - u_2)
$$
하나로 줄어듭니다. 로지스틱 반응항의 한계 $N$은 밖에서 정한 수가 아니라 재료의 총량입니다.
:::

:::counterexample[퍼지는 빠르기가 다르면 자리마다의 합은 열방정식을 따르지 않는다]
반응이 하나도 없는 반응망을 봅시다. $f = 0$이고 $S^\perp = \mathbb{R}^2$이므로 $\ell = (1, 1)$을 쓸 수 있습니다. 구간 $(0, \pi)$에서
$$
\begin{aligned}
u_1(x, t) &= 1 + e^{-d_1t}\cos x, \\
u_2(x, t) &= 1 + e^{-d_2t}\cos x
\end{aligned}
$$
는 양 끝에서 기울기가 $0$인 해입니다. 합 $w$의 적분은 늘 $2\pi$입니다. (3)의 (iii)대로입니다. 그러나 $\partial_tw = -(d_1e^{-d_1t} + d_2e^{-d_2t})\cos x$이고 $\operatorname{lap} w = -(e^{-d_1t} + e^{-d_2t})\cos x$이므로, $\partial_tw = d\operatorname{lap} w$가 모든 $t > 0$에서 성립하려면
$$
\begin{aligned}
&(d_1 - d)e^{-d_1t} \\
&\quad + (d_2 - d)e^{-d_2t} = 0
\end{aligned}
$$
이어야 합니다. $d_1 \ne d_2$이면 그런 상수 $d$는 없습니다.
:::

:::counterexample[준양성이지만 질량작용이 아닌 반응항]
$m = 1$에서 $h(x) = \dfrac{x}{1 + x}$($x \ge 0$)는 $h(0) = 0$이므로 준양성입니다. 그러나 다항식이 아니므로 어떤 반응망의 반응항도 아닙니다. 재료가 많아지면 빠르기가 한계에 이르는 반응의 모형에서 이런 식이 나옵니다. 준양성은 질량작용보다 넓은 성질입니다.
:::

## 확인 질문

:::check[지수 0 을 쓰는 약속은 반응 0 → X₁ 에서 어떤 구실을 하는가? 이 반응이 있으면 (1, 1) 이 보존량의 계수가 될 수 있는가?]
재료가 없는 반응에서는 $y = 0$이고 $x^y = 1$입니다. $x_1 = 0$인 점에서도 $0^0 = 1$로 두므로 빠르기는 언제나 비율상수 그대로이고, 물질이 없을 때에도 일정하게 들어옵니다. 반응 벡터가 $(1, 0)$이므로 $\langle (1, 1), (1, 0) \rangle = 1 \ne 0$이고, $(1, 1)$은 $S^\perp$에 들지 않습니다. 밖에서 들어오는 물질이 있으면 전체의 양은 보존되지 않습니다.
:::

:::check[(3)의 (iii)에서 겉면의 기울기가 0 이라는 가정을 디리클레 조건으로 바꾸면 어떻게 되는가?]
겉면을 지나는 흐름이 남습니다. 반응이 없는 $m = 1$에서 구간 $(0, \pi)$의 $u(x, t) = e^{-d_1t}\sin x$는 양 끝에서 $0$이지만, 적분은 $2e^{-d_1t}$로 줄어듭니다. 끝으로 물질이 빠져나갔기 때문입니다.
:::
