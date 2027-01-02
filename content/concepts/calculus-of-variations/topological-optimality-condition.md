---
title: 위상미분으로 적은 최적성 조건
title_en: Optimality Condition in Terms of the Topological Derivative
aliases: [구멍에 대한 최적성의 필요조건, 위상 최적성 조건, topological optimality condition, necessary condition for optimality under small holes]
kind: theorem
field: calculus-of-variations
msc: ["49Q12", "49Q10", "49K20"]
level: undergrad
summary: "작은 구멍을 내도 값이 작아지지 않으면 위상미분은 0 이상이고, 위상미분이 음수이면 충분히 작은 구멍은 값을 줄인다. 넓이에 값을 매긴 범함수에서는 위상미분이 그 값 이상이어야 한다. 모든 점에서 위상미분이 양수라도 큰 변화까지 막지는 못한다."
requires: [topological-derivative, one-sided-limit, topological-derivative-of-domain-integrals, radial-neumann-hole]
proof: full
sources:
  - ref: gangl-multi-material-topology-optimization
    loc: "2.1절 Remark 2.2 뒤의 문단과 Definition 2.3 (pp.3–4)"
    checked: original
    note: "출처는 모든 점에서 위상미분이 양수인 것(물질을 빼는 점과 더하는 점 모두)을 위상 변화에 대한 국소 최적의 정의로 삼는다. 이 항목은 작은 구멍을 내는 것만 다루고, 정의로 두지 않고 위상미분의 부호와 작은 구멍에서의 값의 비교를 (1)과 (2)로 증명한다. (1)의 필요조건은 0을 허락하는 부등식이고, 양수이면 (2)에 의해 작은 구멍에서 값이 커진다."
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "6.1절 Reconstruction algorithm의 첫 문단 (p.18)"
    checked: original
    note: "출처는 위상미분이 음수이면 충분히 작은 장애물에서 값이 줄어든다고 적고, 위상미분이 가장 작은 곳을 찾는 것을 어림 규칙(heuristic selection rule)으로 쓴다. 앞의 것이 (2)의 첫 문장이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
크기 함수, 첫 계수와 위상미분은 [[topological-derivative|위상미분]], "$0$의 오른쪽 가까이에서 성립한다"는 [[one-sided-limit|한쪽 극한]]의 것이다. $s$는 크기 함수이고, $j$는 어떤 양수까지의 $(0, \varepsilon_1]$ 위의 실함수이며, $D$는 $j$의 실수 $j_0$에서의 $s$에 대한 첫 계수라 하자.

1. (필요조건) "$j_0 \le j(\varepsilon)$"이 $0$의 오른쪽 가까이에서 성립하면 $D \ge 0$이다. "$j(\varepsilon) \le j_0$"이 $0$의 오른쪽 가까이에서 성립하면 $D \le 0$이다.
2. (부호가 정하는 비교) $D < 0$이면 $0$의 오른쪽 가까이에서
   $$
   j(\varepsilon) < j_0 + \frac{D}{2}s(\varepsilon) < j_0
   $$
   이다. $D > 0$이면 $0$의 오른쪽 가까이에서 $j_0 < j_0 + \frac{D}{2}s(\varepsilon) < j(\varepsilon)$이다.
3. (모든 점에서의 조건) $\Omega$가 $\mathbb{R}^2$의 열린집합이고, $\Omega$의 모든 점 $z$에서 $J$가 $s$에 대한 위상미분을 갖는다고 하자. $\Omega$의 점 $z$마다, $z$를 중심으로 하는 충분히 작은 구멍을 내었을 때의 값이 $J(\Omega)$ 이상이면, $\Omega$의 모든 점 $z$에서
   $$
   \mathrm{D}^{\mathrm{top}}_{s}J(z) \ge 0
   $$
   이다. 얼마나 작아야 하는지는 $z$마다 달라도 된다.
4. (넓이에 값을 매기기) $s(\varepsilon) = \pi\varepsilon^2$이고 $\Omega$가 조르당 가측인 열린집합이며 $\lambda$가 실수라 하자. $J$가 $z \in \Omega$에서 $s$에 대한 위상미분 $D$를 가지면, 구멍이 없을 때의 값이 $J(\Omega) + \lambda\operatorname{vol}(\Omega)$이고 구멍을 내었을 때의 값이 $j(\varepsilon) + \lambda\operatorname{vol}(\Omega - C(z, \varepsilon))$인 범함수의 $z$에서의 위상미분은 $D - \lambda$이다. 따라서 이 범함수의 값이 $z$의 충분히 작은 구멍으로 작아지지 않으면 $D \ge \lambda$이다.
:::

:::english
Let $s$ be a size function and let $D$ be the first coefficient of $j$ at $j_0$ with respect to $s$.

1. If $j_0 \le j(\varepsilon)$ for all small $\varepsilon > 0$, then $D \ge 0$. If $j(\varepsilon) \le j_0$ for all small $\varepsilon > 0$, then $D \le 0$.
2. If $D < 0$, then $j(\varepsilon) < j_0 + \frac{D}{2}s(\varepsilon) < j_0$ for all small $\varepsilon > 0$. If $D > 0$, then $j_0 < j_0 + \frac{D}{2}s(\varepsilon) < j(\varepsilon)$ for all small $\varepsilon > 0$.
3. Let $J$ have a topological derivative with respect to $s$ at every point of the open set $\Omega \subseteq \mathbb{R}^2$. If for each $z \in \Omega$ the value with a sufficiently small hole centred at $z$ is at least $J(\Omega)$, then $\mathrm{D}^{\mathrm{top}}_{s}J(z) \ge 0$ for every $z \in \Omega$. How small the hole must be may depend on $z$.
4. Let $s(\varepsilon) = \pi\varepsilon^2$, let $\Omega$ be open and Jordan measurable, and let $\lambda \in \mathbb{R}$. If $J$ has topological derivative $D$ at $z \in \Omega$, then the functional obtained by adding $\lambda$ times the area has topological derivative $D - \lambda$ at $z$. Hence, if small holes at $z$ do not decrease this functional, then $D \ge \lambda$.
:::

## 직관

한 변수 함수 $f : [0, 1] \to \mathbb{R}$가 왼쪽 끝 $0$에서 가장 작고 거기서 미분가능하면 $0$에서의 미분계수는 $0$ 이상입니다. 움직일 수 있는 방향이 오른쪽뿐이기 때문입니다. 구멍의 크기도 $0$에서 커지기만 하므로 조건은 등식이 아니라 부등식입니다.

위상미분의 부호는 어디에 구멍을 내 볼지 알려 줍니다. 음수인 점에서는 충분히 작은 구멍이 값을 줄입니다. 그러나 얼마나 큰 구멍까지 괜찮은지, 여러 곳에 한꺼번에 구멍을 내면 어떻게 되는지는 이 정리가 말하지 않습니다. 위상미분이 가장 작은 곳에 정해진 크기의 구멍을 내는 계산법이 쓰이지만, 한 걸음마다 값이 줄어든다고 보장하는 정리가 아니라 어림 규칙입니다.

재료를 쓰는 데에도 값이 들면 넓이에 $\lambda$만큼 값을 매겨 더합니다. 넓이의 위상미분은 $-1$이므로, 구멍을 내지 않는 것이 나으려면 첫 계수로 보아 구멍 때문에 늘어나는 몫 $D$가 아끼는 몫 $\lambda$보다 작지 않아야 합니다.

## 증명

:::idea
극한이 음수이면 가까이에서 몫도 음수입니다. $s(\varepsilon)$이 양수이므로 몫의 부호가 $j(\varepsilon) - j_0$의 부호입니다.
:::

:::hint
(2)에서는 $D < D/2$라는 것과, 극한이 $D/2$보다 작으면 가까이에서 몫도 $D/2$보다 작다는 것을 쓰세요.
:::

:::proof
"한쪽 ($n$)"은 [[one-sided-limit|한쪽 극한]]의 번호이고 그 (8)에 의해 오른쪽에 쓴다. $q(\varepsilon) = (j(\varepsilon) - j_0)/s(\varepsilon)$으로 쓰면 $q$는 $0$에서 오른쪽에서 $D$로 수렴하고 $s(\varepsilon) > 0$이다.

**1의 증명.** $j_0 \le j(\varepsilon)$이면 $q(\varepsilon) \ge 0$이다. 이것이 $0$의 오른쪽 가까이에서 성립하므로 한쪽 (5)의 (vi)에 의해 $D \ge 0$이다. 둘째 문장도 같다.

**2의 증명.** $D < 0$이면 $D < D/2 < 0$이므로 한쪽 (5)의 (v)에 의해 $0$의 오른쪽 가까이에서 $q(\varepsilon) < D/2$이다. 양수 $s(\varepsilon)$을 곱하면 $j(\varepsilon) - j_0 < \frac{D}{2}s(\varepsilon) < 0$이다. $D > 0$이면 $0 < D/2 < D$이므로 같은 방법으로 $0 < \frac{D}{2}s(\varepsilon) < j(\varepsilon) - j_0$이다.

**3의 증명.** $z$를 고정하고 (1)의 첫 문장을 그 점의 구멍에 쓴다.

**4의 증명.** [[topological-derivative-of-domain-integrals|영역 적분의 위상미분]]의 (1)에 의해 $\operatorname{vol}(\Omega - C(z, \varepsilon))$의 $\operatorname{vol}(\Omega)$에서의 첫 계수는 $-1$이다. [[topological-derivative|위상미분]]의 (2)에 의해 합의 첫 계수는 $D + \lambda \cdot (-1)$이다. 마지막 문장은 (1)이다.
:::

## 예시와 반례

:::example[원판의 가운데에 노이만 구멍을 내는 것이 나은 때]
반지름이 $R$인 원판에서 $-\operatorname{lap} u = 1$이고 원 위에서 $u = 0$인 해의 적분을 $C$라 하면, 가운데의 노이만 구멍에 대한 $C$의 위상미분은 [[radial-neumann-hole|동심원 노이만 구멍]]의 (4)에 의해 $-R^2/2$입니다. 해의 적분을 크게 하면서 넓이를 아끼려 한다고 합시다. 넓이의 값을 $\lambda > 0$으로 매긴 $-C + \lambda\operatorname{vol}$의 위상미분은 $\frac{R^2}{2} - \lambda$입니다. $\lambda > \frac{R^2}{2}$이면 가운데의 충분히 작은 구멍이 값을 줄이고, $\lambda < \frac{R^2}{2}$이면 값을 늘립니다. $\lambda = \frac{R^2}{2}$이면 이 정리로는 알 수 없습니다.
:::

:::counterexample[위상미분이 0이면 두 경우가 모두 있다]
$s(\varepsilon) = \varepsilon^2$일 때 $j_0 + \varepsilon^3$과 $j_0 - \varepsilon^3$의 첫 계수는 모두 $0$입니다. 앞의 것은 $j_0$보다 크고 뒤의 것은 작습니다. (1)의 거꾸로, 곧 $D \ge 0$이면 작은 구멍이 값을 줄이지 않는다는 것은 성립하지 않습니다.
:::

:::counterexample[모든 점에서 위상미분이 양수이지만 큰 구멍이 더 나은 경우]
반지름이 $1$인 열린 원판 $\Omega$와 넓이만의 범함수 $J(S) = \operatorname{vol}(S)\bigl( \frac{3\pi}{2} - \operatorname{vol}(S) \bigr)$를 생각합시다. $J(\Omega) = \frac{\pi^2}{2}$입니다. $\varphi(y) = y\bigl( \frac{3\pi}{2} - y \bigr)$이면 $\varphi'(\pi) = -\frac{\pi}{2}$이므로, [[topological-derivative|위상미분]]의 (4)에 의해 $\pi\varepsilon^2$에 대한 위상미분은 $\Omega$의 모든 점에서 $\bigl( -\frac{\pi}{2} \bigr) \cdot (-1) = \frac{\pi}{2} > 0$입니다. 그래서 어느 점에서든 충분히 작은 구멍은 값을 늘립니다. 그러나 가운데에 반지름이 $\frac{9}{10}$인 구멍을 내면 남은 넓이는 $0.19\pi$이고 값은 $0.19 \cdot 1.31\,\pi^2 = 0.2489\pi^2$으로 $\frac{\pi^2}{2}$보다 작습니다.
:::

## 확인 질문

:::check[(3)에서 얼마나 작은 구멍이어야 하는지가 점마다 달라도 되는 까닭은 무엇인가?]
위상미분은 점 하나를 고정하고 $\varepsilon$을 $0$으로 보낸 극한이기 때문입니다. 한 점의 부등식에는 그 점의 작은 구멍만 쓰입니다.
:::

:::check[D가 음수일 때 구멍을 키울수록 값이 더 작아지는가?]
그렇다고 할 수 없습니다. 예를 들어 $j_0 = 0$, $j(\varepsilon) = -\varepsilon^2 + \varepsilon^3$이면 $\varepsilon^2$에 대한 첫 계수는 $-1$이지만, $\varepsilon > 1$이면 $j(\varepsilon) > 0$입니다. (2)는 충분히 작은 $\varepsilon$에 대한 진술입니다.
:::
