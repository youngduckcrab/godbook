---
title: 열린집합에서 제곱적분가능한 함수
title_en: Square-Integrable Functions on an Open Set
aliases: [제곱적분가능한 함수, 콤팩트 집합 밖에서 0 인 연속함수, 시험함수, square-integrable function, test function, compactly supported function]
kind: definition
field: real-analysis
msc: ["26B15", "46E30"]
level: undergrad
summary: ℝⁿ 의 열린집합에서 상자마다 적분가능하고 제곱의 적분이 유한한 함수의 공간을 정한다. 곱의 적분이 내적의 성질을 거의 모두 갖는다는 것과, 이 공간의 모든 함수를 콤팩트 집합 밖에서 0 인 연속함수로 얼마든지 가깝게 어림할 수 있다는 것을 증명한다.
requires: [euclidean-metric-on-rn, open-set-in-metric-space, compact-space, continuous-map, real-function-space, subspace, inner-product-space, integral-on-an-open-set, closed-box-in-rn, partition-of-a-box, darboux-sums-on-a-box, riemann-integral-on-a-box, set-of-content-zero, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, smooth-map-on-a-subset, partial-derivative, continuity-of-maps-into-rn, sum-over-a-finite-set, heine-borel-in-rn]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, Lebesgue spaces (p.13)"
    checked: original
    note: "출처의 L²(Ω) 는 르베그 적분으로 제곱적분가능한 가측함수의 공간이고, 그 사실들은 다른 책을 가리키며 증명하지 않는다. 이 항목은 르베그 적분을 쓰지 않고 열린집합 위의 리만 적분으로 제곱적분가능한 함수를 정한다. 그래서 이 항목의 공간은 출처의 공간보다 작고 완비가 아니다. 진술의 (1)–(6)과 증명은 이 정의에 맞추어 새로 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]], 콤팩트 집합은 [[compact-space|콤팩트 공간]], 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 상자마다 적분가능, 절대적분가능, 집합족 $\mathcal{K}(\Omega)$, 정해진 소진열 $(E_m(\Omega))$, 적분 $\int_\Omega$, 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 매끄러운 함수는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\Omega$는 공집합이어도 되고, 유계나 연결이 아니어도 된다.

**제곱적분가능한 함수.** 상자마다 적분가능한 함수 $f : \Omega \to \mathbb{R}$가 $\int_\Omega f^2 < \infty$를 만족할 때, $f$가 $\Omega$에서 **제곱적분가능**(square-integrable)하다고 한다. 이런 함수 전체의 집합을 $\mathcal{R}^2(\Omega)$로 쓴다. 이것은 리만 적분으로 정한 이 강의의 뜻이고, 르베그 적분으로 정하는 제곱적분가능성과 다르다. $f \in \mathcal{R}^2(\Omega)$이면
$$
\lVert f \rVert_\Omega = \Bigl(\int_\Omega f^2\Bigr)^{1/2}
$$
로 쓴다.

**콤팩트 집합 밖에서 $0$인 함수.** 연속함수 $\varphi : \Omega \to \mathbb{R}$ 가운데, $\Omega$에 포함되는 콤팩트 집합 $K$가 있어 $\Omega - K$의 모든 점에서 $\varphi(x) = 0$인 것 전체의 집합을 $C_c(\Omega)$로 쓴다. 자연수 $k$에 대하여 $C_c(\Omega)$의 원소 가운데 $k$번 연속미분가능한 것 전체의 집합을 $C_c^k(\Omega)$, 매끄러운 것 전체의 집합을 $C_c^\infty(\Omega)$로 쓴다. $C_c^0(\Omega) = C_c(\Omega)$로 둔다. $C_c^1(\Omega)$의 원소를 $\Omega$의 **시험함수**(test function)라 하고, $C_c^\infty(\Omega)$의 원소를 매끄러운 시험함수라 한다.

다음이 성립한다.

1. (내적의 성질) $\mathcal{R}^2(\Omega)$는 $\Omega$에서 $\mathbb{R}$로의 함수의 [[real-function-space|공간]]의 부분공간이다. $f, g \in \mathcal{R}^2(\Omega)$이면 $fg$는 절대적분가능하다.
   $$
   \langle f, g \rangle_\Omega = \int_\Omega fg
   $$
   로 쓰면 이것은 대칭이고 두 자리에서 각각 선형이며 $\langle f, f \rangle_\Omega = \lVert f \rVert_\Omega^2 \ge 0$이다. 또
   $$
   \begin{gathered}
   |\langle f, g \rangle_\Omega| \le \lVert f \rVert_\Omega \lVert g \rVert_\Omega, \\
   \lVert f + g \rVert_\Omega \le \lVert f \rVert_\Omega + \lVert g \rVert_\Omega
   \end{gathered}
   $$
   이다.
2. (크기가 $0$인 함수) $f \in \mathcal{R}^2(\Omega)$이고 $\lVert f \rVert_\Omega = 0$이면, $f$가 연속인 $\Omega$의 모든 점 $x$에서 $f(x) = 0$이다. $C_c(\Omega)$는 $\mathcal{R}^2(\Omega)$의 부분공간이고, $\langle \cdot, \cdot \rangle_\Omega$는 $C_c(\Omega)$ 위의 [[inner-product-space|내적]]이다.
3. (연속함수로 어림하기) $f \in \mathcal{R}^2(\Omega)$이고 $\varepsilon > 0$이면 $\lVert f - \varphi \rVert_\Omega < \varepsilon$인 $\varphi \in C_c(\Omega)$가 있다. 여기에 더해 $0 \le f$이면 $0 \le \varphi$이도록, 실수 $M$이 $|f| \le M$을 만족하면 $|\varphi| \le M$이도록 잡을 수 있다. $0 \le f \le M$이면 $0 \le \varphi \le M$이도록 잡을 수 있다.
4. (제곱적분가능한 함수의 예)
   - (i) $\Omega$가 닫힌 상자 $Q$에 포함되고, $f : \Omega \to \mathbb{R}$가 상자마다 적분가능하며 $|f| \le \beta$이면 $f \in \mathcal{R}^2(\Omega)$이고 $\lVert f \rVert_\Omega^2 \le \beta^2 \operatorname{vol}(Q)$이다.
   - (ii) $E \subseteq \mathbb{R}^n$의 부피가 $0$이고, $f : \Omega \to \mathbb{R}$가 유계이며 $\Omega - E$의 모든 점에서 연속이면, $f$는 상자마다 적분가능하다. 따라서 $\Omega$가 유계이면 $f \in \mathcal{R}^2(\Omega)$이다.
   - (iii) $f : \Omega \to \mathbb{R}$가 상자마다 적분가능하고 $\Omega$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이면 $f \in \mathcal{R}^2(\Omega)$이다.
   - (iv) $\Omega$가 [[jordan-measurable-set|조르당 가측]]이고 $f, g : \Omega \to \mathbb{R}$가 유계이며 상자마다 적분가능하면, $f, g \in \mathcal{R}^2(\Omega)$이고 $\langle f, g \rangle_\Omega$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 뜻의 $fg$의 적분과 같다.
5. (시험함수를 $0$으로 늘이기) $k$가 $0$ 이상인 정수이거나 $\infty$이고, $\varphi \in C_c^k(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. $\varphi$를 $0$으로 늘인 함수를 $\widetilde{\varphi} : \mathbb{R}^n \to \mathbb{R}$라 하면 $\widetilde{\varphi} \in C_c^k(\mathbb{R}^n)$이고 $\widetilde{\varphi}$는 $K$ 밖에서 $0$이다. $k \ge 1$이면 $\partial_j \widetilde{\varphi}$는 $\partial_j \varphi$를 $0$으로 늘인 함수이고, $\partial_j \varphi$도 $\Omega$에서 $K$ 밖에서 $0$이다. 거꾸로 $\psi \in C_c^k(\mathbb{R}^n)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이면 $\psi|_\Omega \in C_c^k(\Omega)$이다. $C_c^k(\Omega)$는 벡터공간이고, $\varphi \in C_c^k(\Omega)$와 $k$번 연속미분가능한($k = \infty$이면 매끄러운) $h : \Omega \to \mathbb{R}$에 대하여 $h\varphi \in C_c^k(\Omega)$이다.
6. (제한과 곱) $f \in \mathcal{R}^2(\Omega)$라 하자.
   - (i) $V \subseteq \Omega$가 열린집합이면 $f|_V \in \mathcal{R}^2(V)$이고 $\lVert f|_V \rVert_V \le \lVert f \rVert_\Omega$이다.
   - (ii) $N$이 $\Omega$에서 뺄 수 있는 집합이면 $\lVert f|_{\Omega - N} \rVert_{\Omega - N} = \lVert f \rVert_\Omega$이다.
   - (iii) $g : \Omega \to \mathbb{R}$가 상자마다 적분가능하고 $|g| \le \beta$이면 $gf \in \mathcal{R}^2(\Omega)$이고 $\lVert gf \rVert_\Omega \le \beta \lVert f \rVert_\Omega$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the Euclidean metric. Open sets, compact sets and continuity are as in the entries on open sets in metric spaces, compact spaces and continuous maps. Integrability on every box, absolute integrability, the family $\mathcal{K}(\Omega)$, the standard exhaustion $(E_m(\Omega))$, the integral $\int_\Omega$ and negligible relatively closed subsets are as in the entry on the integral over an open set. Sets of content zero, $k$ times continuously differentiable functions and smooth functions are as in the corresponding entries. Let $\Omega$ be an open subset of $\mathbb{R}^n$. It may be empty, and it need not be bounded or connected.

**Square-integrable functions.** A function $f : \Omega \to \mathbb{R}$ that is integrable on every box is called **square-integrable** on $\Omega$ if $\int_\Omega f^2 < \infty$. The set of all such functions is written $\mathcal{R}^2(\Omega)$. This is the meaning used in this course, defined by Riemann integrals, and it differs from square-integrability defined by the Lebesgue integral. For $f \in \mathcal{R}^2(\Omega)$ we write
$$
\lVert f \rVert_\Omega = \Bigl(\int_\Omega f^2\Bigr)^{1/2}.
$$

**Functions vanishing outside a compact set.** We write $C_c(\Omega)$ for the set of all continuous functions $\varphi : \Omega \to \mathbb{R}$ for which there is a compact set $K$ contained in $\Omega$ with $\varphi(x) = 0$ at all points of $\Omega - K$. For a natural number $k$, the set of all $k$ times continuously differentiable elements of $C_c(\Omega)$ is written $C_c^k(\Omega)$, and the set of all smooth elements is written $C_c^\infty(\Omega)$. We put $C_c^0(\Omega) = C_c(\Omega)$. The elements of $C_c^1(\Omega)$ are called **test functions** on $\Omega$, and the elements of $C_c^\infty(\Omega)$ are called smooth test functions.

The following hold.

1. (Properties of an inner product) $\mathcal{R}^2(\Omega)$ is a subspace of the space of functions from $\Omega$ to $\mathbb{R}$. If $f, g \in \mathcal{R}^2(\Omega)$, then $fg$ is absolutely integrable. If we write
   $$
   \langle f, g \rangle_\Omega = \int_\Omega fg,
   $$
   then this is symmetric, linear in each slot, and $\langle f, f \rangle_\Omega = \lVert f \rVert_\Omega^2 \ge 0$. Moreover
   $$
   \begin{gathered}
   |\langle f, g \rangle_\Omega| \le \lVert f \rVert_\Omega \lVert g \rVert_\Omega, \\
   \lVert f + g \rVert_\Omega \le \lVert f \rVert_\Omega + \lVert g \rVert_\Omega.
   \end{gathered}
   $$
2. (Functions of size $0$) If $f \in \mathcal{R}^2(\Omega)$ and $\lVert f \rVert_\Omega = 0$, then $f(x) = 0$ at every point $x$ of $\Omega$ at which $f$ is continuous. $C_c(\Omega)$ is a subspace of $\mathcal{R}^2(\Omega)$, and $\langle \cdot, \cdot \rangle_\Omega$ is an inner product on $C_c(\Omega)$.
3. (Approximation by continuous functions) If $f \in \mathcal{R}^2(\Omega)$ and $\varepsilon > 0$, there is $\varphi \in C_c(\Omega)$ with $\lVert f - \varphi \rVert_\Omega < \varepsilon$. In addition, if $0 \le f$ we can take $0 \le \varphi$, and if a real number $M$ satisfies $|f| \le M$ we can take $|\varphi| \le M$. If $0 \le f \le M$ we can take $0 \le \varphi \le M$.
4. (Examples of square-integrable functions)
   - (i) If $\Omega$ is contained in a closed box $Q$, and $f : \Omega \to \mathbb{R}$ is integrable on every box with $|f| \le \beta$, then $f \in \mathcal{R}^2(\Omega)$ and $\lVert f \rVert_\Omega^2 \le \beta^2 \operatorname{vol}(Q)$.
   - (ii) If $E \subseteq \mathbb{R}^n$ has content zero, and $f : \Omega \to \mathbb{R}$ is bounded and continuous at every point of $\Omega - E$, then $f$ is integrable on every box. Hence $f \in \mathcal{R}^2(\Omega)$ if $\Omega$ is bounded.
   - (iii) If $f : \Omega \to \mathbb{R}$ is integrable on every box and vanishes outside some compact set contained in $\Omega$, then $f \in \mathcal{R}^2(\Omega)$.
   - (iv) If $\Omega$ is Jordan measurable and $f, g : \Omega \to \mathbb{R}$ are bounded and integrable on every box, then $f, g \in \mathcal{R}^2(\Omega)$, and $\langle f, g \rangle_\Omega$ equals the integral of $fg$ in the sense of the entry on the integral over a Jordan measurable set.
5. (Extending test functions by $0$) Let $k$ be an integer $\ge 0$ or $\infty$, and let $\varphi \in C_c^k(\Omega)$ vanish outside a compact set $K \subseteq \Omega$. Let $\widetilde{\varphi} : \mathbb{R}^n \to \mathbb{R}$ be $\varphi$ extended by $0$. Then $\widetilde{\varphi} \in C_c^k(\mathbb{R}^n)$, and $\widetilde{\varphi}$ vanishes outside $K$. If $k \ge 1$, then $\partial_j \widetilde{\varphi}$ is $\partial_j \varphi$ extended by $0$, and $\partial_j \varphi$ also vanishes in $\Omega$ outside $K$. Conversely, if $\psi \in C_c^k(\mathbb{R}^n)$ vanishes outside a compact set $K \subseteq \Omega$, then $\psi|_\Omega \in C_c^k(\Omega)$. $C_c^k(\Omega)$ is a vector space, and $h\varphi \in C_c^k(\Omega)$ for $\varphi \in C_c^k(\Omega)$ and every $k$ times continuously differentiable (smooth, if $k = \infty$) $h : \Omega \to \mathbb{R}$.
6. (Restrictions and products) Let $f \in \mathcal{R}^2(\Omega)$.
   - (i) If $V \subseteq \Omega$ is open, then $f|_V \in \mathcal{R}^2(V)$ and $\lVert f|_V \rVert_V \le \lVert f \rVert_\Omega$.
   - (ii) If $N$ is a negligible relatively closed subset of $\Omega$, then $\lVert f|_{\Omega - N} \rVert_{\Omega - N} = \lVert f \rVert_\Omega$.
   - (iii) If $g : \Omega \to \mathbb{R}$ is integrable on every box and $|g| \le \beta$, then $gf \in \mathcal{R}^2(\Omega)$ and $\lVert gf \rVert_\Omega \le \beta \lVert f \rVert_\Omega$.
:::

## 직관

두 함수가 얼마나 다른지를 차의 제곱의 적분으로 재려고 합니다. 그러려면 그 적분이 유한해야 하므로, 제곱의 적분이 유한한 함수만 모읍니다. 곱 $fg$의 적분은 벡터의 내적처럼 움직입니다. 다만 한 점에서만 $0$이 아닌 함수도 크기가 $0$이므로 내적의 조건 하나가 모자랍니다. 연속함수만 보면 이 흠이 사라집니다.

(3)은 이 강의 전체를 떠받치는 어림입니다. 함수가 영역의 경계 가까이에서 커지거나, 끊어진 곳이 있거나, 영역이 한없이 뻗어 있어도, 콤팩트 집합 밖에서 $0$인 연속함수로 제곱의 적분의 뜻에서 얼마든지 가깝게 다가갈 수 있습니다. 먼저 넓은 콤팩트 집합 밖을 버리고, 남은 곳을 작은 상자로 잘게 나누어 계단 모양으로 바꾼 다음, 계단의 모서리를 가파른 비탈로 깎습니다. 비탈이 차지하는 부피가 작으면 오차도 작습니다.

## 증명

:::idea
(1)은 $|fg| \le \frac{1}{2}(f^2 + g^2)$에서 나온다. (3)은 세 단계이다. 소진열의 한 항 밖을 버리고, 분할의 작은 상자마다 하한을 값으로 하는 계단 모양을 잡고, 작은 상자마다 가장자리에서 $0$이 되는 연속함수를 곱한다.
:::

:::hint
(3)에서 $|f| \le M$이고 $|\varphi| \le M$이면 $(f - \varphi)^2 \le 2M|f - \varphi|$이다. 제곱이 아닌 차의 적분만 작게 하면 된다.
:::

:::hint
닫힌 상자 $S$의 점 $x$에서 가장자리까지 좌표 방향으로 잰 거리의 최솟값을 $\delta$로 나누고 $1$에서 자른 함수는 연속이고, $S$의 가장자리에서 $0$이며, 안쪽의 조금 작은 상자에서 $1$이다.
:::

:::proof
열린집합 위의 적분의 번호를 "적분 (1)"처럼 적는다. $E_m = E_m(\Omega)$로 쓴다.

**(1).** $f, g$가 상자마다 적분가능하면 적분 (2)의 (iv)에 의해 $fg$, $f^2$, $g^2$, $f + g$, $\alpha f$도 그렇다. 모든 점에서 $|fg| \le \frac{1}{2}(f^2 + g^2)$이므로 적분 (4)의 (i)과 (iii)에 의해 $fg$는 절대적분가능하다. $(f + g)^2 \le 2f^2 + 2g^2$이므로 $f + g \in \mathcal{R}^2(\Omega)$이고, $(\alpha f)^2 = \alpha^2 f^2$이므로 $\alpha f \in \mathcal{R}^2(\Omega)$이다. $0$인 함수도 이 집합에 들므로 부분공간이다. 대칭은 분명하고 선형은 적분 (4)의 (ii)이다.

실수 $t$마다 $0 \le \lVert f + tg \rVert_\Omega^2 = \lVert f \rVert_\Omega^2 + 2t\langle f, g \rangle_\Omega + t^2\lVert g \rVert_\Omega^2$이다. $\lVert g \rVert_\Omega > 0$이면 $t = -\langle f, g \rangle_\Omega / \lVert g \rVert_\Omega^2$을 넣어 첫 부등식을 얻는다. $\lVert g \rVert_\Omega = 0$이면 모든 $t$에서 $0 \le \lVert f \rVert_\Omega^2 + 2t\langle f, g \rangle_\Omega$이므로 $\langle f, g \rangle_\Omega = 0$이다. 따라서 $\lVert f + g \rVert_\Omega^2 \le (\lVert f \rVert_\Omega + \lVert g \rVert_\Omega)^2$이다.

**(2).** $0 \le f^2$이고 $\int_\Omega f^2 = 0$이므로 적분 (7)의 (i)에 의해 $f^2$이 연속인 점에서, 특히 $f$가 연속인 점에서 $f(x)^2 = 0$이다. $\varphi \in C_c(\Omega)$는 적분 (2)의 (ii)에 의해 상자마다 적분가능하고, 아래 (4)의 (iii)에 의해 $\mathcal{R}^2(\Omega)$의 원소이다. $\varphi$, $\psi$가 각각 콤팩트 집합 $K$, $L$ 밖에서 $0$이면 $\varphi + \psi$와 $\alpha\varphi$는 콤팩트 집합 $K \cup L$ 밖에서 $0$이므로 $C_c(\Omega)$는 부분공간이다. 연속함수 $\varphi$에서 $\lVert \varphi \rVert_\Omega = 0$이면 앞의 사실에 의해 $\varphi = 0$이므로, (1)과 함께 내적의 조건이 모두 성립한다.

**(3).** $\eta = \varepsilon^2/2$로 둔다. 적분 (3)의 (i)에 의해 $\int_{E_m} f^2$은 $\int_\Omega f^2$으로 수렴하므로
$$
\int_\Omega f^2 - \int_{E_m} f^2 < \eta
$$
인 $m$이 있다. 적분 (2)의 (i)에 의해 $f$는 콤팩트 집합 $E_m$ 위에서 유계이므로, $E_m$의 모든 점에서 $|f| \le B$인 실수 $B > 0$이 있다.

$E_m$은 한 분할의 작은 상자 유한 개의 합집합이다. 작은 상자가 하나도 없으면 $E_m = \emptyset$이므로 $\varphi = 0$으로 두면 $\lVert f \rVert_\Omega^2 < \eta < \varepsilon^2$이다. 작은 상자가 있으면 그것을 $R_1, \dots, R_q$라 하자. $f$는 각 $R_i$에서 리만 적분가능하므로, [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (9)에 의해 상합과 하합의 차가 $\frac{\eta}{4Bq}$보다 작은 $R_i$의 분할이 있다. 이 $q$개의 분할의 작은 상자를 모두 모아 $S_1, \dots, S_p$라 하자. $E_m = S_1 \cup \dots \cup S_p$이다. $S_l$에서 $f$의 하한을 $c_l$, 상한을 $C_l$이라 하면
$$
\sum_{l=1}^{p} (C_l - c_l)\operatorname{vol}(S_l) < \frac{\eta}{4B}
$$
이고 $|c_l| \le B$이다.

$S_l$의 내부의 점은 다른 $S_{l'}$에 들지 않는다. 두 상자가 같은 $R_i$에서 나왔으면 [[partition-of-a-box|상자의 분할]]의 (5)이다. 서로 다른 $R_i$, $R_{i'}$에서 나왔으면 $\operatorname{Int} S_l \subseteq \operatorname{Int} R_i$이므로 같은 번호를 $R_i$와 $R_{i'}$에 쓴다. 그러므로 $l \ne l'$이면 $S_l \cap S_{l'}$은 내부가 공집합인 닫힌 상자이거나 공집합이고, 부피가 $0$이다.

$S_l$이 점 $a$와 $b$가 정하는 상자일 때, $S_l$의 가장 짧은 변의 길이의 반보다 작은 $\delta > 0$에 대하여
$$
\begin{aligned}
d_l(x) &= \min_{1 \le k \le n}\min\{x_k - a_k,\ b_k - x_k\}, \\
\tau_l(x) &= \min\Bigl\{1,\ \max\Bigl\{0,\ \frac{d_l(x)}{\delta}\Bigr\}\Bigr\}
\end{aligned}
$$
로 둔다. $\tau_l : \mathbb{R}^n \to \mathbb{R}$는 연속이고 $0 \le \tau_l \le 1$이며, $\tau_l(x) > 0$인 것은 정확히 $x \in \operatorname{Int} S_l$일 때이다. 변마다 양쪽에서 $\delta$씩 줄인 닫힌 상자를 $S_l'$이라 하면 $S_l'$ 위에서 $\tau_l = 1$이고, $\operatorname{vol}(S_l')$은 변의 길이의 곱이므로 $\delta$가 $0$으로 가면 $\operatorname{vol}(S_l)$로 수렴한다. 상자가 유한 개이므로
$$
\sum_{l=1}^{p} \bigl(\operatorname{vol}(S_l) - \operatorname{vol}(S_l')\bigr) < \frac{\eta}{4B^2}
$$
인 $\delta$ 하나를 모든 $l$에 함께 쓸 수 있다.
$$
\varphi = \sum_{l=1}^{p} c_l \tau_l
$$
을 $\Omega$로 제한한 것을 다시 $\varphi$라 하자. $\varphi$는 연속이고 콤팩트 집합 $E_m$ 밖에서 $0$이므로 $\varphi \in C_c(\Omega)$이다. 각 점에서 $0$이 아닌 $\tau_l$은 많아야 하나이므로 $|\varphi| \le B$이다. $0 \le f$이면 $0 \le c_l$이므로 $0 \le \varphi$이고, $|f| \le M$이면 $|c_l| \le M$이므로 $|\varphi| \le M$이다. 두 가정이 함께 성립하면 두 결론도 함께 성립한다.

$x \in S_l$이면 다른 $\tau_{l'}$은 $x$에서 $0$이므로 $\varphi(x) = c_l \tau_l(x)$이고
$$
\begin{aligned}
&(f(x) - \varphi(x))^2 \le 2B|f(x) - \varphi(x)| \\
&\quad \le 2B\bigl((f(x) - c_l) + |c_l|(1 - \tau_l(x))\bigr) \\
&\quad \le 2B(C_l - c_l) + 2B^2(1 - \tau_l(x))
\end{aligned}
$$
이다. $1 - \tau_l$은 $S_l'$에서 $0$이고 $1$ 이하이므로 $\int_{S_l}(1 - \tau_l) = \int_{S_l}1 - \int_{S_l}\tau_l \le \operatorname{vol}(S_l) - \operatorname{vol}(S_l')$이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (5)에 의해 $E_m$ 위의 적분은 $S_l$ 위의 적분의 합이므로
$$
\begin{aligned}
\int_{E_m}(f - \varphi)^2 &< 2B \cdot \frac{\eta}{4B} + 2B^2 \cdot \frac{\eta}{4B^2} \\
&= \eta
\end{aligned}
$$
이다. $E_m$ 밖에서 $\varphi = 0$이므로 $(f - \varphi)^2 = \chi_{E_m}(f - \varphi)^2 + (f^2 - \chi_{E_m}f^2)$이다. 적분 (4)의 (ii)와 (5)의 (ii)에 의해
$$
\begin{aligned}
&\int_\Omega (f - \varphi)^2 \\
&\quad = \int_{E_m}(f - \varphi)^2 + \int_\Omega f^2 - \int_{E_m} f^2 \\
&\quad < 2\eta = \varepsilon^2
\end{aligned}
$$
이다.

**(4).** (i) $K \in \mathcal{K}(\Omega)$이면 $K \subseteq Q$이고 $f^2 \le \beta^2$이므로 $\int_K f^2 \le \beta^2\operatorname{vol}(K) \le \beta^2\operatorname{vol}(Q)$이다. $K$에 대한 상한을 잡는다.

(ii) $\Omega$에 포함되는 비퇴화 닫힌 상자 $R$에서 $f|_R$은 유계이고 $R - E$의 점에서 연속이므로, 조르당 가측 집합 위의 적분의 (5)에 의해 리만 적분가능하다. $\Omega$가 유계이면 $\Omega$를 포함하는 닫힌 상자가 있으므로 (i)을 쓴다.

(iii) $f$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. 적분 (1)의 (ii)에 의해 $K \subseteq E_m$인 $m$이 있고, $f^2 = \chi_{E_m}f^2$이므로 적분 (5)의 (ii)에 의해 $\int_\Omega f^2 = \int_{E_m}f^2 < \infty$이다.

(iv) 조르당 가측인 집합은 유계이므로 (i)에 의해 $f, g \in \mathcal{R}^2(\Omega)$이다. $fg$는 유계이고 상자마다 적분가능하므로 적분 (8)의 (ii)에 의해 $\Omega$ 위에서 리만 적분가능하고, 적분 (8)의 (i)에 의해 두 적분이 같다.

**(5).** $\mathbb{R}^n$은 두 열린집합 $\Omega$와 $\mathbb{R}^n - K$의 합집합이다. $K$는 콤팩트이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]에 의해 닫힌집합이기 때문이다. $\widetilde{\varphi}$는 앞의 집합 위에서 $\varphi$이고 뒤의 집합 위에서 $0$이다. 연속과 편도함수의 있음과 값은 점의 둘레에서의 값만으로 정해진다. 그러므로 $\widetilde{\varphi}$는 연속이고, $k \ge 1$이면 $\partial_j\widetilde{\varphi}$는 앞의 집합 위에서 $\partial_j\varphi$, 뒤의 집합 위에서 $0$이다. 특히 $\partial_j\varphi$는 $\Omega - K$에서 $0$이고 $\partial_j\varphi \in C_c^{k-1}(\Omega)$이다($\infty - 1 = \infty$로 읽는다). $k$에 대한 귀납법으로 $\widetilde{\varphi}$는 $k$번 연속미분가능하고, $k = \infty$이면 모든 자연수 번 연속미분가능하므로 매끄럽다. 거꾸로는 k번 연속미분가능한 함수의 (3)이다. 마지막 문장은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)와, 두 콤팩트 집합의 합집합이 콤팩트라는 것, $h\varphi$가 $K$ 밖에서 $0$이라는 것에서 나온다.

**(6).** (i) 적분 (2)의 (iv)와 (5)의 (i)을 $f$와 $f^2$에 쓴다. (ii) 적분 (6)의 (ii)를 $f^2$에 쓴다. (iii) $gf$는 적분 (2)의 (iv)에 의해 상자마다 적분가능하고 $(gf)^2 \le \beta^2 f^2$이므로 적분 (4)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[경계에서 한없이 커지는 함수]
$n = 1$이고 $\Omega = (0, 1)$이라 합시다. $f(x) = x^{-1/3}$은 $0$ 가까이에서 유계가 아니지만 연속이므로 상자마다 적분가능하고, $\int_0^1 x^{-2/3}\,dx = 3$이므로 $f \in \mathcal{R}^2(\Omega)$이고 $\lVert f \rVert_\Omega = \sqrt{3}$입니다.

$g(x) = x^{-1/2}$은 $g^2 = 1/x$의 적분이 $\infty$이므로 $\mathcal{R}^2(\Omega)$의 원소가 아닙니다. 그런데 $g$ 자신의 적분은 $2$로 유한합니다. 적분이 유한한 것과 제곱의 적분이 유한한 것은 다른 조건입니다.
:::

:::example[두 값을 갖는 함수]
$\mathbb{R}^2$의 원판 $\Omega = B(0, 2)$에서 $f$를 $\lVert x \rVert < 1$이면 $3$, 아니면 $1$이라 합시다. $f$는 유계이고 부피가 $0$인 원 $\lVert x \rVert = 1$의 밖에서 연속이므로 (4)의 (ii)에 의해 $f \in \mathcal{R}^2(\Omega)$이고
$$
\lVert f \rVert_\Omega^2 = 9 \cdot \pi + 1 \cdot 3\pi = 12\pi
$$
입니다. 원 위의 값을 다른 수로 바꾸어도 $\lVert f \rVert_\Omega$는 그대로입니다.
:::

:::counterexample[유계가 아닌 열린집합의 상수함수]
$\Omega = \mathbb{R}^n$이면 값이 $1$인 상수함수는 연속이고 유계이지만 제곱의 적분이 $\infty$이므로 $\mathcal{R}^2(\mathbb{R}^n)$의 원소가 아닙니다. (4)의 (ii)의 마지막 문장에서 $\Omega$가 유계라는 가정을 뺄 수 없습니다.
:::

:::counterexample[크기가 0 이지만 0 이 아닌 함수]
$\Omega \ne \emptyset$이고 $p \in \Omega$일 때 $p$에서 $1$이고 다른 점에서 $0$인 함수 $f$는 $\mathcal{R}^2(\Omega)$의 원소이고 $\lVert f \rVert_\Omega = 0$이지만 $f \ne 0$입니다. 그래서 $\langle \cdot, \cdot \rangle_\Omega$는 $\mathcal{R}^2(\Omega)$ 위의 내적이 아닙니다. (2)가 말하는 대로 $f$는 $p$에서 연속이 아닙니다.
:::

:::counterexample[상자마다 적분가능하지 않은 유계 함수]
$(0, 1)$에서 유리수이면 $1$, 무리수이면 $0$인 함수는 유계이지만 어느 비퇴화 닫힌 구간에서도 리만 적분가능하지 않습니다. 르베그 적분으로는 제곱의 적분이 $0$인 함수이지만 이 항목의 $\mathcal{R}^2((0, 1))$에는 들지 않습니다.
:::

## 확인 질문

:::check[$\Omega = \emptyset$이면 $\mathcal{R}^2(\Omega)$와 $C_c(\Omega)$는 무엇인가?]
둘 다 빈 함수 하나만을 원소로 갖는 벡터공간입니다. 빈 함수의 적분은 $0$이고, 콤팩트 집합으로는 $\emptyset$을 잡으면 됩니다. 이때도 (1)–(6)은 모두 성립합니다.
:::

:::check[$f \in \mathcal{R}^2(\Omega)$이고 $\Omega$가 유계이면 $f$는 절대적분가능한가? $\Omega = \mathbb{R}$이면 어떠한가?]
$\Omega$가 유계이면 (4)의 (i)에 의해 상수함수 $1$이 $\mathcal{R}^2(\Omega)$의 원소이므로, (1)을 $f$와 $1$에 쓰면 $f$는 절대적분가능합니다. $\Omega = \mathbb{R}$이면 그렇지 않을 수 있습니다. $f(x) = \frac{1}{1 + |x|}$은 제곱의 적분이 $2$이지만 $|f|$의 적분은 $\infty$입니다.
:::
