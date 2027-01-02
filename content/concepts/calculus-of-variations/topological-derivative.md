---
title: 위상미분
title_en: Topological Derivative
aliases: [위상 미분, 크기 함수, 첫 계수, 구멍의 크기 함수, topological derivative, topological sensitivity, size function]
kind: definition
field: calculus-of-variations
msc: ["49Q12", "49Q10"]
level: undergrad
summary: "영역의 한 점에 반지름이 ε인 작은 구멍을 냈을 때 값이 얼마나 바뀌는지를, 0으로 가는 양의 함수 s(ε)으로 나누어 잰 극한이 위상미분이다. 무엇으로 나누는지와 구멍에서 어떤 조건을 주는지가 정의의 일부이다. 유일성, 나누는 함수를 바꿀 때의 규칙, 연쇄 법칙을 증명한다."
requires: [real-valued-function, one-sided-limit, function-diverges-to-infinity, derivative, open-ball, open-set-in-metric-space, interval, domain-perturbation, continuous-function, limit-of-composition, limits-of-exponential-logarithm-and-powers, area-of-a-disc, periodicity-of-trigonometric-functions, natural-logarithm]
sources:
  - ref: gangl-multi-material-topology-optimization
    loc: "2.1절 Topological derivative, Definition 2.1과 그 앞뒤 문단 (p.3)"
    checked: original
    note: "출처는 모양 함수 J와 열린집합 Ω₁의 점 z에 대하여 (J(Ω₁ ∖ ω_ε) − J(Ω₁))/ℓ(ε)의 ε ↘ 0에서의 극한을 위상미분으로 정의한다. ω_ε = z + εω이고 ℓ은 양수 값을 갖고 0으로 가는 연속함수이다. 출처의 ω는 0을 포함하는 열린집합이고, 이 항목은 닫힌 원판을 도려내는 경우만 다루며, 나누는 함수에 연속을 요구하지 않는다. 출처는 정의 뒤에 대부분의 응용에서는 ℓ(ε) = |ω_ε|로 두어야 하지만 다른 ℓ이 필요한 응용도 있다고 적는다. '역사와 맥락'의 두 문헌은 이 절의 첫 문단이 드는 것이다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "1절 Introduction, 식 (1), (2)와 그 둘레의 문단 (p.2)"
    checked: original
    note: "출처는 위상미분을 전개식 J(Ω_ε) − J(Ω) = f(ε)G(x₀) + o(f(ε))의 G(x₀)로 정의한다. 이 항목의 진술 (1)은 이 전개식의 꼴과 극한의 꼴이 같다는 것이다. 출처는 구멍의 경계에서 어떤 조건을 주는지가 공식에 큰 영향을 준다고 적고, 영역을 그대로 두고 계수만 바꾸는 경우를 식 (2)로 따로 적는다. 정의의 세 가지 방식이 이것을 따른다."
  - ref: sturm-topological-sensitivities
    loc: "1절 Introduction, 식 (1.1)과 그 뒤 문단 (p.2)"
    checked: original
    note: "출처의 식 (1.1)도 같은 극한이다. 출처는 벡터장이 만드는 변환으로 영역을 바꾸고 ℓ(ε) = ε으로 두면 이 극한이 모양 미분이 된다고 적는다. (2)–(4)는 몫의 극한의 성질에서 여기서 직접 증명했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
실함수는 [[real-valued-function|실함수]], 오른쪽에서의 수렴과 "$0$의 오른쪽 가까이에서 성립한다"는 [[one-sided-limit|한쪽 극한]], $0^+$에서 $\infty$나 $-\infty$로 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]], 미분가능과 미분계수는 [[derivative|미분계수와 도함수]]의 것이다. $B(z, r)$와 $C(z, r)$는 $\mathbb{R}^2$의 [[open-ball|열린 공과 닫힌 공]]이다.

**크기 함수.** $\varepsilon_0$이 양수이고 $s : (0, \varepsilon_0] \to \mathbb{R}$라 하자. 모든 $\varepsilon$에서 $s(\varepsilon) > 0$이고 $\lim_{\varepsilon \to 0^+} s(\varepsilon) = 0$일 때 $s$를 **크기 함수**(size function)라 한다.

**첫 계수.** $s$가 크기 함수, $\varepsilon_1$이 양수, $j : (0, \varepsilon_1] \to \mathbb{R}$이고 $j_0$과 $D$가 실수라 하자. $s$와 $j$가 모두 정해지는 $\varepsilon$에서 정한 몫이
$$
\lim_{\varepsilon \to 0^+} \frac{j(\varepsilon) - j_0}{s(\varepsilon)} = D
$$
를 만족할 때, $D$를 $j$의 $j_0$에서의 $s$에 대한 **첫 계수**(first coefficient)라 한다.

**위상미분.** $\Omega$가 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]], $z \in \Omega$이고 $\varepsilon_1$이 $C(z, \varepsilon_1) \subseteq \Omega$인 양수라 하자. $J(\Omega)$는 $\Omega$ 위의 문제 하나가 정하는 실수이다. $0 < \varepsilon \le \varepsilon_1$마다 원판 $C(z, \varepsilon)$의 자리에 구멍을 낸 문제를 정하고, 그 문제가 정하는 실수를 $j(\varepsilon)$이라 하자. 구멍을 내는 **방식**은 미리 정해 둔다. 이 강의가 쓰는 방식은 다음 셋이다.

- (가) $\Omega - C(z, \varepsilon)$ 위의 문제를 풀고 구멍의 원 위에서 노이만 조건을 준다.
- (나) $\Omega - C(z, \varepsilon)$ 위의 문제를 풀고 구멍의 원 위에서 디리클레 조건을 준다.
- (다) $\Omega$는 그대로 두고 $C(z, \varepsilon)$ 안의 계수만 바꾼다.

$j$가 $J(\Omega)$에서 $s$에 대한 첫 계수를 가지면, 그 수를 $J$의 $z$에서의 $s$에 대한 **위상미분**(topological derivative)이라 하고
$$
\mathrm{D}^{\mathrm{top}}_{s}J(z)
$$
로 쓴다. 기호에 방식은 보이지 않으므로 말로 밝힌다.

다음이 성립한다. $s$와 $t$는 크기 함수이고, $j$, $h$는 어떤 양수까지의 $(0, \varepsilon_1]$ 위의 실함수, $j_0$, $h_0$, $D$, $E$는 실수이다.

1. (유일성과 전개식) $j$의 $j_0$에서의 $s$에 대한 첫 계수는 많아야 하나이다. $D$가 그 첫 계수인 것은 정확히, $0$의 오른쪽 가까이의 $\varepsilon$에서
   $$
   j(\varepsilon) = j_0 + D\,s(\varepsilon) + s(\varepsilon)\,r(\varepsilon)
   $$
   이고 $\lim_{\varepsilon \to 0^+} r(\varepsilon) = 0$인 실함수 $r$가 있을 때이다. 이때 $\lim_{\varepsilon \to 0^+} j(\varepsilon) = j_0$이다.
2. (선형성과 상수배) $D$가 $j$의 $j_0$에서의, $E$가 $h$의 $h_0$에서의 $s$에 대한 첫 계수이면, 실수 $a$, $b$에 대하여 $aj + bh$의 $aj_0 + bh_0$에서의 $s$에 대한 첫 계수는 $aD + bE$이다. $c > 0$이면 $cs$는 크기 함수이고, $j$의 $j_0$에서의 $cs$에 대한 첫 계수는 $D/c$이다.
3. (크기 함수 바꾸기) $D$가 $j$의 $j_0$에서의 $s$에 대한 첫 계수라 하자.
   - (i) $s/t$가 $0$에서 오른쪽에서 실수 $\lambda$로 수렴하면, $t$에 대한 첫 계수는 $\lambda D$이다. 특히 $\lambda = 0$이면 $0$이다.
   - (ii) $D \ne 0$이고 $E$가 $t$에 대한 첫 계수이면, $s/t$는 $0$에서 오른쪽에서 $E/D$로 수렴한다.
   - (iii) $t/s$가 $0$에서 오른쪽에서 $0$으로 수렴한다고 하자. $(j - j_0)/t$는 $D > 0$이면 $0^+$에서 $\infty$로 발산하고, $D < 0$이면 $-\infty$로 발산한다.
4. (연쇄 법칙) $I$가 [[interval|구간]]이고 $j_0 \in I$이며 모든 $\varepsilon$에서 $j(\varepsilon) \in I$라 하자. $\varphi : I \to \mathbb{R}$가 $j_0$에서 미분가능하고 $D$가 $j$의 $j_0$에서의 $s$에 대한 첫 계수이면, $\varphi(j(\varepsilon))$의 $\varphi(j_0)$에서의 $s$에 대한 첫 계수는 $\varphi'(j_0)D$이다.
:::

:::english
Limits are limits from the right at $0$, and $C(z, r)$ is the closed disc in $\mathbb{R}^2$.

A **size function** is a function $s : (0, \varepsilon_0] \to \mathbb{R}$ with $s(\varepsilon) > 0$ for all $\varepsilon$ and $\lim_{\varepsilon \to 0^+} s(\varepsilon) = 0$. If $j : (0, \varepsilon_1] \to \mathbb{R}$ and $j_0$, $D$ are real numbers with
$$
\lim_{\varepsilon \to 0^+} \frac{j(\varepsilon) - j_0}{s(\varepsilon)} = D,
$$
then $D$ is the **first coefficient** of $j$ at $j_0$ with respect to $s$.

Let $\Omega \subseteq \mathbb{R}^2$ be open, $z \in \Omega$ and $C(z, \varepsilon_1) \subseteq \Omega$. Let $J(\Omega)$ be a real number determined by a problem on $\Omega$, and let $j(\varepsilon)$ be the number determined by the problem with a hole at $C(z, \varepsilon)$. The way of making the hole is fixed beforehand; this course uses three: (a) solve on $\Omega - C(z, \varepsilon)$ with a Neumann condition on the circle of the hole, (b) the same with a Dirichlet condition, (c) keep $\Omega$ and change only the coefficient inside $C(z, \varepsilon)$. If $j$ has a first coefficient at $J(\Omega)$ with respect to $s$, that number is the **topological derivative** of $J$ at $z$ with respect to $s$, written $\mathrm{D}^{\mathrm{top}}_{s}J(z)$.

Let $s$, $t$ be size functions.

1. There is at most one first coefficient. $D$ is the first coefficient exactly when $j(\varepsilon) = j_0 + D\,s(\varepsilon) + s(\varepsilon)\,r(\varepsilon)$ near $0$ on the right with $r(\varepsilon) \to 0$. Then $j(\varepsilon) \to j_0$.
2. If $j$, $h$ have first coefficients $D$, $E$ at $j_0$, $h_0$, then $aj + bh$ has first coefficient $aD + bE$ at $aj_0 + bh_0$. If $c > 0$, the first coefficient of $j$ with respect to $cs$ is $D/c$.
3. Let $D$ be the first coefficient with respect to $s$.
   - (i) If $s/t \to \lambda \in \mathbb{R}$, the first coefficient with respect to $t$ is $\lambda D$.
   - (ii) If $D \ne 0$ and $E$ is the first coefficient with respect to $t$, then $s/t \to E/D$.
   - (iii) If $t/s \to 0$, then $(j - j_0)/t$ diverges to $\infty$ when $D > 0$ and to $-\infty$ when $D < 0$.
4. If $I$ is an interval containing $j_0$ and all $j(\varepsilon)$, and $\varphi : I \to \mathbb{R}$ is differentiable at $j_0$, then $\varphi(j(\varepsilon))$ has first coefficient $\varphi'(j_0)D$ at $\varphi(j_0)$ with respect to $s$.
:::

## 직관

[[domain-perturbation|영역의 섭동]]은 영역을 조금 밀고 늘이는 변형이고, $t$가 작으면 미분동형이므로 구멍의 수를 바꾸지 못합니다. 영역 안의 한 점에 새 구멍을 내는 일은 그런 변형이 아니므로 모양 미분과 따로 재야 합니다. 구멍의 반지름 $\varepsilon$을 $0$으로 보내면 바뀐 양 $j(\varepsilon) - J(\Omega)$도 대개 $0$으로 갑니다. 그래서 미분계수처럼 무엇인가로 나누어 극한을 봅니다.

무엇으로 나눌지는 문제마다 다릅니다. 바뀐 양이 구멍의 넓이에 비례해 작아지면 $s(\varepsilon) = \pi\varepsilon^2$으로 나누면 됩니다. 넓이보다 훨씬 느리게 작아지면 그 몫은 발산하고, 더 큰 크기 함수를 골라야 합니다. (3)은 이 선택에 여유가 거의 없다는 것을 말합니다. 어떤 $s$로 $0$이 아닌 수를 얻었다면, 다른 $t$로도 $0$이 아닌 수를 얻는 것은 $s/t$가 $0$이 아닌 수로 수렴할 때뿐입니다. 너무 큰 $t$로 나누면 $0$이 되고, 너무 작은 $t$로 나누면 발산합니다.

"위상"이라는 말은 구멍의 수가 바뀐다는 뜻으로 붙은 것입니다. 위상공간의 열린집합을 미분한다는 뜻이 아니고, 매끄러운 다양체를 연구하는 미분위상과도 다른 말입니다.

## 증명

:::idea
모두 몫 $(j(\varepsilon) - j_0)/s(\varepsilon)$의 극한을 다루는 계산입니다. 크기 함수를 바꿀 때는 이 몫에 $s/t$를 곱하고, 연쇄 법칙에서는 $\varphi$의 차분몫을 곱합니다.
:::

:::hint
(3)에서는 $\dfrac{j - j_0}{t} = \dfrac{j - j_0}{s} \cdot \dfrac{s}{t}$로 쓰세요.
:::

:::hint
(4)에서 $j(\varepsilon) = j_0$인 $\varepsilon$이 있으면 $\varphi$의 차분몫을 그대로 쓸 수 없습니다. 차분몫을 $j_0$에서 $\varphi'(j_0)$으로 채운 함수를 쓰세요.
:::

:::proof
"한쪽 ($n$)"은 [[one-sided-limit|한쪽 극한]]의 번호이고 그 (8)에 의해 오른쪽에 쓴다. 두 함수의 정의역은 $(0, \varepsilon_0]$과 $(0, \varepsilon_1]$ 꼴이므로 공통 부분도 그런 꼴이고, $0$은 그 집적점이다(한쪽 (2)의 (ii)). 정의역을 더 작은 $(0, \delta]$로 줄여도 수렴은 바뀌지 않는다(한쪽 (6)의 (iii)). $q(\varepsilon) = (j(\varepsilon) - j_0)/s(\varepsilon)$으로 쓴다.

**1의 증명.** 유일성은 한쪽 (3)이다. $q$가 $D$로 수렴하면 $r = q - D$는 $0$으로 수렴하고(한쪽 (5)의 (ii)) 전개식을 만족한다. 거꾸로 전개식이 성립하면 $0$의 오른쪽 가까이에서 $q = D + r$이므로 $q$는 $D$로 수렴한다. 이때 $j = j_0 + Ds + sr$이고 $s$와 $r$가 $0$으로 수렴하므로 $j$는 $j_0$으로 수렴한다.

**2의 증명.** $aj + bh - (aj_0 + bh_0) = a(j - j_0) + b(h - h_0)$를 $s$로 나누고 한쪽 (5)의 (ii)를 쓴다. $cs$는 양수 값을 갖고 $c \cdot 0 = 0$으로 수렴하므로 크기 함수이며, $(j - j_0)/(cs) = c^{-1}q$는 $D/c$로 수렴한다.

**3의 증명.** (i) $(j - j_0)/t = q \cdot (s/t)$이고 한쪽 (5)의 (ii)에 의해 $D\lambda$로 수렴한다.

(ii) $q$가 $D \ne 0$으로 수렴하므로 한쪽 (5)의 (iv)에 의해 $0$의 오른쪽 가까이에서 $q \ne 0$이다. 거기서 $s/t = \bigl((j - j_0)/t\bigr)/q$이고 이것은 $E/D$로 수렴한다.

(iii) $t/s$는 양수 값을 갖고 $0$으로 수렴하므로 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (10)의 (ii)에 의해 $s/t$는 $0^+$에서 $\infty$로 발산한다. $D > 0$이면 $q$가 양수 $D$로 수렴하므로 같은 항목의 (9)의 (iii)에 의해 $q \cdot (s/t) = (j - j_0)/t$는 $\infty$로 발산한다. $D < 0$이면 (2)에 의해 $-j$의 $-j_0$에서의 첫 계수가 $-D > 0$이므로 $-(j - j_0)/t$가 $\infty$로 발산하고, 그 항목의 (3)에 의해 $(j - j_0)/t$는 $-\infty$로 발산한다.

**4의 증명.** $y \in I$에서 $y \ne j_0$이면 $\eta(y) = (\varphi(y) - \varphi(j_0))/(y - j_0)$, $\eta(j_0) = \varphi'(j_0)$으로 함수 $\eta : I \to \mathbb{R}$를 정한다. $\varphi$가 $j_0$에서 미분가능하므로 $\eta$는 $j_0$에서 $\eta(j_0)$으로 수렴하고, [[continuous-function|연속함수]]의 (3)에 의해 $j_0$에서 연속이다. 모든 $y \in I$에서 $\varphi(y) - \varphi(j_0) = \eta(y)(y - j_0)$이므로
$$
\frac{\varphi(j(\varepsilon)) - \varphi(j_0)}{s(\varepsilon)} = \eta(j(\varepsilon))\,q(\varepsilon)
$$
이다. (1)에 의해 $j$는 $j_0$으로 수렴하므로 [[limit-of-composition|극한의 합성]]의 (1)에 의해 $\eta(j(\varepsilon))$은 $\varphi'(j_0)$으로 수렴한다. 따라서 오른쪽은 $\varphi'(j_0)D$로 수렴한다.
:::

## 예시와 반례

:::example[같은 변화를 네 크기 함수로 재기]
$j(\varepsilon) = 2 + 3\varepsilon^2 + \varepsilon^3$, $j_0 = 2$라 합시다. $s(\varepsilon) = \varepsilon^2$에 대한 첫 계수는 $3$이고, $s(\varepsilon) = \pi\varepsilon^2$에 대한 첫 계수는 (2)에 의해 $3/\pi$입니다. $t(\varepsilon) = \varepsilon$이면 $\varepsilon^2/t(\varepsilon) = \varepsilon$이 $0$으로 가므로 (3)의 (i)에 의해 $0$입니다. $t(\varepsilon) = \varepsilon^3$이면 $(j(\varepsilon) - j_0)/t(\varepsilon) = 3/\varepsilon + 1$이 $\infty$로 발산하여 첫 계수가 없습니다.
:::

:::example[로그로 작아지는 변화]
$0 < \varepsilon \le \frac{1}{2}$에서 $j(\varepsilon) = 1 - 1/\ln(1/\varepsilon)$, $j_0 = 1$이라 합시다. $s(\varepsilon) = 1/\ln(1/\varepsilon)$은 크기 함수이고 이에 대한 첫 계수는 $-1$입니다. $t(\varepsilon) = \pi\varepsilon^2$이면 $t(\varepsilon)/s(\varepsilon) = \pi\varepsilon^2\ln(1/\varepsilon)$입니다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 이것은 $0$으로 가므로, (3)의 (iii)에 의해 넓이로 나눈 몫은 $-\infty$로 발산합니다. $\varepsilon = 10^{-3}$이면 넓이는 약 $3.1 \times 10^{-6}$인데 $j$는 약 $0.145$만큼 줄어듭니다.
:::

:::example[원판 안의 밀도를 바꾸는 방식]
반지름이 $1$인 열린 원판 $\Omega$의 밀도가 $1$이고 $J(\Omega)$가 질량 $\pi$라 합시다. $k \ge 0$이고, $C(z, \varepsilon)$ 안의 밀도만 $k$로 바꾸는 방식으로 구멍을 내면 [[area-of-a-disc|원판의 넓이]]에 의해 $j(\varepsilon) = \pi - (1 - k)\pi\varepsilon^2$입니다. $s(\varepsilon) = \pi\varepsilon^2$에 대한 위상미분은 $-(1 - k)$입니다. $k = 0$이면 $-1$, $k = 1$이면 $0$, $k = 3$이면 $2$입니다. 같은 영역, 같은 점, 같은 크기 함수라도 방식이 다르면 위상미분이 다를 수 있습니다.
:::

:::counterexample[0으로 가지만 첫 계수가 없는 변화]
$j(\varepsilon) = \varepsilon^2\sin(1/\varepsilon)$, $j_0 = 0$이면 $|j(\varepsilon)| \le \varepsilon^2$이므로 $j$는 $0$으로 수렴합니다. 그러나 $s(\varepsilon) = \varepsilon^2$으로 나눈 몫 $\sin(1/\varepsilon)$은 $1/\varepsilon = \pi/2 + 2\pi n$일 때 $1$이고 $1/\varepsilon = 3\pi/2 + 2\pi n$일 때 $-1$이므로 수렴하지 않습니다. $j$가 $j_0$으로 수렴한다는 것만으로는 주어진 $s$에 대한 첫 계수가 있다고 할 수 없습니다. 더 큰 $t(\varepsilon) = \varepsilon$에 대한 첫 계수는 있고, 그 값은 $0$입니다.
:::

## 역사와 맥락

구멍을 낼 때의 민감도를 쓰는 생각은 에셰나우어, 코벨레프, 슈마허의 1994년 논문에서 "거품 방법"(bubble method)으로 쓰였고, 소코워프스키와 조호프스키의 1999년 논문에서 수학적으로 엄밀하게 도입되었습니다.

## 확인 질문

:::check[위상미분이 0이면 작은 구멍은 값을 바꾸지 않는가?]
그렇다고 할 수 없습니다. 첫 계수가 $0$이라는 것은 $j(\varepsilon) - j_0$이 $s(\varepsilon)$보다 빨리 작아진다는 뜻입니다. 예를 들어 $j(\varepsilon) = j_0 + \varepsilon^3$은 $s(\varepsilon) = \pi\varepsilon^2$에 대한 첫 계수가 $0$이지만 모든 $\varepsilon > 0$에서 $j_0$과 다릅니다.
:::

:::check[j의 j₀에서의 첫 계수가 D이면 j²의 첫 계수는 무엇인가?]
$2j_0D$입니다. (4)를 $\varphi(y) = y^2$, $I = \mathbb{R}$에 쓰면 $\varphi'(j_0)D = 2j_0D$입니다. $j_0 = 0$이면 $D$와 상관없이 $0$입니다.
:::
