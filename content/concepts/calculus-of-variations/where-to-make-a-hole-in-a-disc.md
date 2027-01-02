---
title: 둥근 판의 어디에 구멍을 낼까
title_en: Where to Make a Hole in a Disc
aliases: [원판에서 구멍의 자리, 위상미분이 가장 작은 자리, where to put a hole in a disc, most negative topological derivative]
kind: proposition
field: calculus-of-variations
msc: ["49Q12", "49Q10", "35J25"]
level: undergrad
summary: "고르게 누른 둥근 판의 컴플라이언스를 자리의 함수로 보고, 노이만 구멍과 디리클레 구멍, 전도율이 다른 원판과 그래디언트가 0인 원판의 첫 계수를 나란히 적는다. 첫 계수가 더 작은 자리의 구멍은 충분히 작을 때 값을 더 작게 한다. 가장 작은 자리를 고르는 것은 큰 구멍에까지 맞는 말은 아니다."
requires: [open-ball, l2-space-of-an-open-set, weak-solution-of-the-dirichlet-problem, classical-and-weak-solutions, topological-derivative, one-sided-limit, compliance-with-a-neumann-hole, topological-expansion-for-a-dirichlet-hole, topological-expansion-for-an-inclusion, rigid-inclusion, topological-optimality-condition, radial-neumann-hole, topological-derivative-of-domain-integrals]
proof: full
sources:
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "6.1절 Reconstruction algorithm의 첫 문단 (p.18)"
    checked: original
    note: "출처는 위상미분이 음수이면 충분히 작은 장애물이 비용을 줄인다는 것에서, 위상미분이 가장 작은 곳에서 장애물을 찾는 규칙을 얻고 그것을 어림 규칙(heuristic selection rule)이라고 부른다. 이 항목의 (3)은 그 규칙 가운데 증명할 수 있는 부분이고, 반례는 구멍이 작지 않으면 규칙이 틀릴 수 있음을 보인다."
  - ref: gangl-multi-material-topology-optimization
    loc: "2.1절 Remark 2.2 뒤의 문단과 Definition 2.3 (pp.3–4)"
    checked: original
    note: "출처는 모든 점에서 위상미분이 양수인 것을 위상 변화에 대한 국소 최적의 정의로 삼는다. 이 항목의 (4)는 넓이에 값을 매긴 둥근 판에서 위상미분이 음수인 자리를 셈한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$가 양수이고 $\Omega = B((0, 0), R)$는 $\mathbb{R}^2$의 [[open-ball|열린 공]]이다. 하중은 $f = J_\Omega1$이고($J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것), $u$는 $-\operatorname{lap} u = f$의 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]이다. 값은 컴플라이언스 $J(\Omega) = \langle f, u \rangle$이다. $z \in \Omega$이고 $r = \lVert z \rVert$로 쓴다. 첫 계수와 위상미분은 [[topological-derivative|위상미분]]의 것이다.

1. (자리의 함수) $u$를 주는 함수는 $U(x) = \frac14(R^2 - \lVert x \rVert^2)$이고, 중심이 $z$인 작은 원판에 대한 컴플라이언스의 첫 계수는 다음과 같다. (i), (iii), (iv)에서는 $s(\varepsilon) = \pi\varepsilon^2$, (ii)에서는 $s(\varepsilon) = 1/\ln(1/\varepsilon)$이다.
   - (i) 노이만 구멍: $D_{\mathrm{N}}(z) = r^2 - \frac{R^2}{2}$
   - (ii) 디리클레 구멍: $D_{\mathrm{D}}(z) = -\frac{\pi}{8}(R^2 - r^2)^2$
   - (iii) 전도율을 $k > 0$으로 바꾼 원판: $D_k(z) = \frac{1 - k}{2(1 + k)}\,r^2$
   - (iv) [[rigid-inclusion|그래디언트가 0 인 원판]]: $D_\infty(z) = -\frac{r^2}{2}$
2. (가장 작은 자리)
   - (i) $D_{\mathrm{N}}$은 가운데에서만 가장 작고 그 값은 $-\frac{R^2}{2}$이다. $D_{\mathrm{N}}(z) < 0$인 것은 정확히 $r < \frac{R}{\sqrt2}$일 때이다.
   - (ii) $D_{\mathrm{D}}$는 가운데에서만 가장 작고 그 값은 $-\frac{\pi R^4}{8}$이다. 모든 $z \in \Omega$에서 $D_{\mathrm{D}}(z) < 0$이다.
   - (iii) $D_k$는 $k < 1$이면 가운데에서만 가장 작고 그 값은 $0$이며, $k = 1$이면 늘 $0$이고, $k > 1$이면 $\Omega$에서 최솟값을 갖지 않는다.
   - (iv) $D_\infty$는 $\Omega$에서 최솟값을 갖지 않는다. 모든 $z \in \Omega$에서 $-\frac{R^2}{2} < D_\infty(z) \le 0$이고, $-\frac{R^2}{2}$보다 큰 어떤 수도 모든 $D_\infty(z)$ 이하일 수는 없다.
3. (두 자리의 비교) $s$가 크기 함수이고 $j_1$, $j_2$가 어떤 양수까지의 $(0, \varepsilon_1]$ 위의 실함수이며, 같은 수 $j_0$에서의 $s$에 대한 첫 계수가 각각 $D_1$, $D_2$라 하자. $D_1 < D_2$이면 $0$의 [[one-sided-limit|오른쪽 가까이]]에서 $j_1(\varepsilon) < j_2(\varepsilon)$이다. 따라서 (1)의 네 경우 각각에서, 첫 계수가 더 작은 자리에 낸 원판은 충분히 작을 때 컴플라이언스를 더 작게 한다. 얼마나 작아야 하는지는 두 자리에 따라 달라도 된다.
4. (넓이에 값을 매기기) $\lambda$가 실수이고 노이만 구멍을 낼 때의 값을 컴플라이언스에 영역의 넓이의 $\lambda$배를 더한 것으로 하면, $z$에서의 $\pi\varepsilon^2$에 대한 위상미분은
   $$
   r^2 - \frac{R^2}{2} - \lambda
   $$
   이다. 이것은 $r^2 < \frac{R^2}{2} + \lambda$인 자리에서만 음수이다. $\lambda \ge \frac{R^2}{2}$이면 $\Omega$의 모든 점에서 음수이고, $\lambda \le -\frac{R^2}{2}$이면 모든 점에서 $0$ 이상이다.
:::

:::english
Let $R > 0$, $\Omega = B((0, 0), R) \subseteq \mathbb{R}^2$ and $f = J_\Omega1$, let $u$ be the weak solution of the Dirichlet problem for $-\operatorname{lap} u = f$, and let the value be the compliance $J(\Omega) = \langle f, u \rangle$. Let $z \in \Omega$ and $r = \lVert z \rVert$.

1. (As a function of the place) The function giving $u$ is $U(x) = \frac14(R^2 - \lVert x \rVert^2)$, and the first coefficients of the compliance for a small disc centred at $z$ are as follows, with $s(\varepsilon) = \pi\varepsilon^2$ in (i), (iii), (iv) and $s(\varepsilon) = 1/\ln(1/\varepsilon)$ in (ii).
   - (i) Neumann hole: $D_{\mathrm{N}}(z) = r^2 - \frac{R^2}{2}$
   - (ii) Dirichlet hole: $D_{\mathrm{D}}(z) = -\frac{\pi}{8}(R^2 - r^2)^2$
   - (iii) A disc of conductivity $k > 0$: $D_k(z) = \frac{1 - k}{2(1 + k)}\,r^2$
   - (iv) A disc with zero gradient: $D_\infty(z) = -\frac{r^2}{2}$
2. (Smallest values)
   - (i) $D_{\mathrm{N}}$ is smallest exactly at the centre, with value $-\frac{R^2}{2}$. $D_{\mathrm{N}}(z) < 0$ exactly when $r < \frac{R}{\sqrt2}$.
   - (ii) $D_{\mathrm{D}}$ is smallest exactly at the centre, with value $-\frac{\pi R^4}{8}$. $D_{\mathrm{D}}(z) < 0$ for all $z \in \Omega$.
   - (iii) If $k < 1$, $D_k$ is smallest exactly at the centre, with value $0$; if $k = 1$ it is always $0$; if $k > 1$ it has no minimum on $\Omega$.
   - (iv) $D_\infty$ has no minimum on $\Omega$. For all $z \in \Omega$ we have $-\frac{R^2}{2} < D_\infty(z) \le 0$, and no number greater than $-\frac{R^2}{2}$ is at most every $D_\infty(z)$.
3. (Comparing two places) Let $s$ be a size function and let real functions $j_1$, $j_2$ on some $(0, \varepsilon_1]$ have first coefficients $D_1$, $D_2$ with respect to $s$ at the same number $j_0$. If $D_1 < D_2$, then $j_1(\varepsilon) < j_2(\varepsilon)$ for all sufficiently small $\varepsilon > 0$. Hence in each of the four cases of (1), a sufficiently small disc at the place with the smaller first coefficient makes the compliance smaller. How small it must be may depend on the two places.
4. (A price for area) Let $\lambda$ be real. For Neumann holes, if the value is the compliance plus $\lambda$ times the area of the domain, the topological derivative at $z$ with respect to $\pi\varepsilon^2$ is
   $$
   r^2 - \frac{R^2}{2} - \lambda.
   $$
   It is negative only where $r^2 < \frac{R^2}{2} + \lambda$. If $\lambda \ge \frac{R^2}{2}$ it is negative at every point of $\Omega$, and if $\lambda \le -\frac{R^2}{2}$ it is at least $0$ at every point.
:::

## 직관

같은 판이라도 무엇을 하느냐에 따라 좋은 자리가 다릅니다. 고르게 누른 둥근 판은 가운데에서 가장 많이 처지고 기울기는 가운데에서 $0$이며 가장자리로 갈수록 가파릅니다. 노이만 구멍은 가파른 자리에서 판을 약하게 하고, 많이 처진 자리에서는 그곳의 하중을 없애 짐을 덜어 줍니다. 그래서 가운데가 좋고 가장자리는 나쁩니다. 디리클레 구멍은 그 자리를 높이 $0$에 묶는 것이므로 가장 많이 처지는 가운데를 묶는 것이 가장 효과가 큽니다. 원판을 단단하게 만드는 것은 기울기가 $0$인 가운데에서는 첫 계수로 아무 이득이 없고, 가파른 가장자리 쪽에서 이득이 큽니다.

(4)의 $\lambda$가 양수이면 재료에 값을 매긴 것입니다. 재료가 비쌀수록 구멍을 내는 것이 이로운 자리가 넓어집니다.

실제 설계에서는 위상미분이 가장 작은 자리에 구멍을 하나 내고, 방정식을 다시 풀고, 다시 가장 작은 자리를 찾는 일을 되풀이하곤 합니다. 이것은 어림 규칙입니다. (3)이 보증하는 것은 두 자리를 견줄 때 구멍이 충분히 작으면 비교가 맞다는 것뿐입니다. 구멍의 크기가 정해져 있을 때 그 자리가 가장 좋다거나, 되풀이한 끝에 가장 좋은 모양에 이른다는 것은 이 강의에서 증명하지 않습니다.

## 증명

:::idea
$U$와 그 기울기를 앞 단원들의 네 공식에 넣습니다. 컴플라이언스에서는 수반 상태가 $u$ 자신입니다.
:::

:::hint
$\operatorname{grad} U(z) = -\frac12z$이므로 그 노름의 제곱은 $\frac{r^2}{4}$입니다.
:::

:::hint
(3)에서는 $\frac{j_2(\varepsilon) - j_1(\varepsilon)}{s(\varepsilon)}$의 극한을 보십시오.
:::

:::proof
**1의 증명.** $U$는 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $-\operatorname{lap} U = 1$이며 $\lVert x \rVert = R$에서 $0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u = J_\Omega U$이다. $\lVert \operatorname{grad} U(z) \rVert^2 = \frac{r^2}{4}$이다. 하중은 모든 점의 둘레에서 상수함수 $1$이 주므로 아래의 정리들을 $\Omega$의 모든 점 $z$에서 쓸 수 있다.

[[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]의 (1)에 의해 (i)은
$$
2 \cdot \frac{r^2}{4} - 2 \cdot \frac{R^2 - r^2}{4} = r^2 - \frac{R^2}{2}
$$
이다. [[topological-expansion-for-a-dirichlet-hole|디리클레 구멍의 위상미분]]의 (3)에 의해 (ii)는 $-2\pi\bigl(\frac{R^2 - r^2}{4}\bigr)^2$이다. [[topological-expansion-for-an-inclusion|전도율이 다른 원판의 점근 전개]]의 (3)에 의해 (iii)은 $\frac{2(1 - k)}{1 + k} \cdot \frac{r^2}{4}$이고, 그래디언트가 0 인 원판의 (4)에 의해 (iv)는 $-2 \cdot \frac{r^2}{4}$이다.

**2의 증명.** $r$는 $0 \le r < R$인 값을 모두 갖는다. $D_{\mathrm{N}}$은 $r^2$과 함께 커지고, $R^2 - r^2 > 0$이므로 $D_{\mathrm{D}}$도 $r^2$과 함께 커지며 음수이다. 둘 다 $r = 0$에서만 가장 작다. $r^2 < \frac{R^2}{2}$인 것과 $r < \frac{R}{\sqrt2}$인 것은 같다. $D_k$의 $r^2$의 계수는 $k < 1$이면 양수, $k = 1$이면 $0$, $k > 1$이면 음수이고, $D_\infty$의 계수는 음수이다. 계수가 음수이면 $r$보다 크고 $R$보다 작은 $r'$인 자리의 값이 더 작으므로 최솟값이 없다. $r$가 $R$에 가까워지면 $-\frac{r^2}{2}$은 $-\frac{R^2}{2}$에 얼마든지 가까워지므로 (iv)의 마지막 말이 성립한다.

**3의 증명.** $\frac{j_2(\varepsilon) - j_1(\varepsilon)}{s(\varepsilon)}$은 위상미분의 (2)에 의해 $0^+$에서 $D_2 - D_1 > 0$으로 수렴한다. 그러므로 $0$의 오른쪽 가까이에서 양수이고, $s(\varepsilon) > 0$이므로 $j_1(\varepsilon) < j_2(\varepsilon)$이다. (1)의 한 경우에서 두 자리를 견줄 때 $j_0$은 모두 $J(\Omega)$이다.

**4의 증명.** [[topological-optimality-condition|위상미분으로 적은 최적성 조건]]의 (4)에 의해 위상미분은 $D_{\mathrm{N}}(z) - \lambda$이다. $0 \le r^2 < R^2$이므로, $\lambda \ge \frac{R^2}{2}$이면 $r^2 < R^2 \le \frac{R^2}{2} + \lambda$이고, $\lambda \le -\frac{R^2}{2}$이면 $\frac{R^2}{2} + \lambda \le 0 \le r^2$이다.
:::

## 예시와 반례

:::example[가운데와 중간 자리]
$R = 1$이라 합시다. 노이만 구멍을 가운데에 내면 첫 계수는 $-\frac12$이고, $z = (\frac12, 0)$에 내면 $-\frac14$입니다. 뒤의 자리에서 반지름이 $0.05$인 구멍을 낸 문제를 수치로 풀면 컴플라이언스의 변화를 $\pi\varepsilon^2$으로 나눈 값이 약 $-0.2471$입니다. 가운데에서는 [[radial-neumann-hole|동심원 노이만 구멍]]의 (3)으로 셈해 약 $-0.4953$입니다. 이 크기에서도 가운데의 구멍이 컴플라이언스를 더 많이 줄입니다.
:::

:::example[가운데를 단단하게 만들 때]
$D_\infty$는 가운데에서 $0$입니다. 이것은 가운데에 놓은 단단한 원판이 컴플라이언스를 전혀 바꾸지 않는다는 말이 아니라, 변화가 $\varepsilon^2$에 견주어 작다는 말입니다. 같은 크기의 원판을 가운데가 아닌 자리에 놓으면 충분히 작을 때 컴플라이언스가 더 작아집니다.
:::

:::counterexample[가장 작은 자리가 큰 구멍에서도 가장 좋은 자리라고 여기기]
방정식이 없는 [[topological-derivative-of-domain-integrals|영역 적분]]에서도 이 말은 틀립니다. $\Omega = B((0, 0), 5)$, $p = (-2, 0)$, $p' = (2, 0)$이라 하고 연속함수 $F$를
$$
\begin{aligned}
&F(x) = \max\{0,\ 2 - 20\lVert x - p \rVert\} \\
&\ + \max\{0, \min\{1, 2 - \lVert x - p' \rVert\}\}
\end{aligned}
$$
로 정합시다. $C(p', 1)$에서는 $F = 1$이고, $C(p, 1)$에서는 둘째 항이 $0$입니다. $J(\Omega) = \int_\Omega F$의 위상미분은 $-F$이므로 $p$에서 $-2$로 가장 작고 $p'$에서는 $-1$입니다. 그러나 반지름이 $1$인 구멍을 내면 줄어드는 양은 $p'$에서 $\pi$이고, $p$에서는 $2$ 이하인 함수를 반지름이 $\frac{1}{10}$인 원판에서 적분한 것이므로 $\frac{2\pi}{100}$ 이하입니다.
:::

## 확인 질문

:::check[노이만 구멍을 $r = \frac{R}{\sqrt2}$인 자리에 내면 컴플라이언스는 그대로인가?]
그렇게 말할 수 없습니다. 첫 계수가 $0$이라는 것은 변화가 $\pi\varepsilon^2$에 견주어 작다는 뜻일 뿐입니다. 변화의 부호도 이 명제에서는 알 수 없습니다.
:::

:::check[(4)에서 $\lambda = 0$이면 무엇이 되는가? $\lambda$가 음수이면 구멍을 낼 만한 자리는 어떻게 바뀌는가?]
$\lambda = 0$이면 (1)의 (i)입니다. $\lambda$가 음수이면 넓은 영역에 상을 주는 것이어서, 위상미분이 음수인 자리는 $r^2 < \frac{R^2}{2} + \lambda$인 더 작은 원판으로 줄어들고 $\lambda \le -\frac{R^2}{2}$이면 없어집니다.
:::
