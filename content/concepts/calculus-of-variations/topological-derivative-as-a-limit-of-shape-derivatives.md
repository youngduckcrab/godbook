---
title: 모양 미분의 극한으로 본 위상미분
title_en: The Topological Derivative as a Limit of Shape Derivatives
aliases: [구멍을 키우며 구하는 위상미분, 위상미분과 모양 미분의 관계, topological-shape sensitivity method, limit of shape derivatives]
kind: theorem
field: calculus-of-variations
msc: ["49Q12", "49Q10", "26A24"]
level: undergrad
summary: "이미 낸 구멍의 반지름을 늘릴 때의 미분계수를 크기 함수의 미분계수로 나눈 몫이 수렴하면, 그 극한이 첫 계수이다. 반지름에 대한 미분계수는 구멍이 있는 영역의 모양 미분이므로, 위상미분을 모양 미분의 극한으로 구할 수 있다는 뜻이다. 거꾸로, 첫 계수가 있어도 이 몫은 수렴하지 않을 수 있다."
requires: [topological-derivative, continuous-function, derivative, domain-perturbation, open-ball, mean-value-theorem, cauchy-mean-value-theorem, limits-of-exponential-logarithm-and-powers, function-diverges-to-infinity, derivative-rules, natural-logarithm, smooth-bump-functions, radial-neumann-hole]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "1절 Introduction, 식 (1.1) 뒤의 문단 (p.2)"
    checked: original
    note: "출처는 영역이 타원형 편미분방정식에 묶인 몇몇 경우에 위상미분을 모양 미분의 특이한 극한으로 얻을 수 있다고 적고 단행본 하나를 가리킨다. 증명은 적혀 있지 않다. 이 항목은 그 생각을 한 변수의 함수 j와 s에 대한 진술로 적고, 코시의 평균값 정리로 직접 증명했다. 반지름에 대한 미분계수가 모양 미분이라는 (5)도 구멍의 원을 미는 변형장을 만들어 직접 보였다."
  - ref: baumann-sturm-higher-order-topological-derivatives
    loc: "1절 Introduction의 끝 부분 (p.3)"
    checked: original
    note: "출처는 위상미분을 모양 미분의 극한으로 구하는 방법이 늘 쓸 수 있는 것은 아니지만 빠른 방법이라고 적는다. 반례 '첫 계수는 있지만 도함수의 몫이 수렴하지 않는 경우'가 (2)의 가정을 만족하지 않는 경우를 보여 준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
크기 함수와 첫 계수는 [[topological-derivative|위상미분]], 연속은 [[continuous-function|연속함수]], 미분가능은 [[derivative|미분계수와 도함수]]의 것이다. $\varepsilon_0$이 양수이고 $j, s : [0, \varepsilon_0] \to \mathbb{R}$가 연속함수이며 열린구간 $(0, \varepsilon_0)$에서 미분가능하다고 하자. $s(0) = 0$이고 $0 < \varepsilon < \varepsilon_0$인 모든 $\varepsilon$에서 $s'(\varepsilon) > 0$이라 하자.

1. (크기 함수) $s$를 $(0, \varepsilon_0]$으로 제한한 함수는 크기 함수이다.
2. (도함수의 몫의 극한) $D$가 실수이고
   $$
   \lim_{\varepsilon \to 0^+} \frac{j'(\varepsilon)}{s'(\varepsilon)} = D
   $$
   이면, $j$의 $j(0)$에서의 $s$에 대한 첫 계수는 $D$이다.
3. (도함수의 몫의 범위) $0 < \delta \le \varepsilon_0$이고 실수 $a$, $b$가 $0 < \varepsilon < \delta$인 모든 $\varepsilon$에서 $a \le j'(\varepsilon)/s'(\varepsilon) \le b$를 만족하면, $0 < \varepsilon \le \delta$인 모든 $\varepsilon$에서
   $$
   a\,s(\varepsilon) \le j(\varepsilon) - j(0) \le b\,s(\varepsilon)
   $$
   이다.
4. (두 크기 함수) 다음 두 경우에 (2)의 몫은 각각 오른쪽의 식이다.
   - (i) $s(\varepsilon) = \pi\varepsilon^2$: $\dfrac{j'(\varepsilon)}{2\pi\varepsilon}$
   - (ii) $\varepsilon_0 < 1$이고 $s(0) = 0$, $\varepsilon > 0$이면 $s(\varepsilon) = 1/\ln(1/\varepsilon)$: $\varepsilon(\ln\varepsilon)^2\,j'(\varepsilon)$
5. ($j'$과 모양 미분) 모양 범함수와 그 모양 미분, 변형장은 [[domain-perturbation|영역의 섭동]]의 것이다. $\Omega$가 $\mathbb{R}^2$의 유계인 열린집합이고 $C(z, R) \subseteq \Omega$이며 $0 < \varepsilon < r < R$라 하자($C(z, r)$는 [[open-ball|닫힌 공]]). $J$가 $\Omega_\rho = \Omega - C(z, \rho)$($0 < \rho < r$)를 모두 정의역의 원소로 갖는 모양 범함수이고 $j(\rho) = J(\Omega_\rho)$라 하자. 그러면 $C(z, r)$에서 $V(x) = \varepsilon^{-1}(x - z)$이고 $B(z, R)$ 밖에서 영벡터인 변형장 $V$가 있다. 그런 $V$마다, $\mathrm{d}J(\Omega_\varepsilon)[V]$가 있는 것은 정확히 $j$가 $\varepsilon$에서 미분가능할 때이고, 이때
   $$
   \mathrm{d}J(\Omega_\varepsilon)[V] = j'(\varepsilon)
   $$
   이다.
:::

:::english
Let $j, s : [0, \varepsilon_0] \to \mathbb{R}$ be continuous and differentiable on $(0, \varepsilon_0)$, with $s(0) = 0$ and $s' > 0$ on $(0, \varepsilon_0)$.

1. The restriction of $s$ to $(0, \varepsilon_0]$ is a size function.
2. If $j'(\varepsilon)/s'(\varepsilon) \to D \in \mathbb{R}$ as $\varepsilon \to 0^+$, then $D$ is the first coefficient of $j$ at $j(0)$ with respect to $s$.
3. If $a \le j'/s' \le b$ on $(0, \delta)$, then $a\,s(\varepsilon) \le j(\varepsilon) - j(0) \le b\,s(\varepsilon)$ for $0 < \varepsilon \le \delta$.
4. The quotient in (2) is $j'(\varepsilon)/(2\pi\varepsilon)$ when $s(\varepsilon) = \pi\varepsilon^2$, and $\varepsilon(\ln\varepsilon)^2\,j'(\varepsilon)$ when $\varepsilon_0 < 1$, $s(0) = 0$ and $s(\varepsilon) = 1/\ln(1/\varepsilon)$ for $\varepsilon > 0$.
5. Let $\Omega \subseteq \mathbb{R}^2$ be bounded and open, $C(z, R) \subseteq \Omega$, $0 < \varepsilon < r < R$, and let $J$ be a shape functional defined at all $\Omega_\rho = \Omega - C(z, \rho)$ with $0 < \rho < r$. Put $j(\rho) = J(\Omega_\rho)$. There is a deformation field $V$ with $V(x) = \varepsilon^{-1}(x - z)$ on $C(z, r)$ and $V = 0$ outside $B(z, R)$. For every such $V$, the shape derivative $\mathrm{d}J(\Omega_\varepsilon)[V]$ exists exactly when $j$ is differentiable at $\varepsilon$, and then it equals $j'(\varepsilon)$.
:::

## 직관

구멍이 없는 영역에 갑자기 구멍을 내는 일은 영역을 조금씩 미는 변형이 아닙니다. 그러나 반지름이 $\varepsilon$인 구멍이 이미 있으면, 반지름을 조금 더 늘리는 일은 구멍의 원을 밖으로 미는 변형입니다. 그때의 변화율이 $j'(\varepsilon)$이고, (5)는 이것이 구멍이 있는 영역의 모양 미분이라는 말입니다.

구멍의 반지름을 $0$에서 $\varepsilon$까지 키우면 $j$의 변화는 $j'$을 모은 것이고 $s$의 변화는 $s'$을 모은 것입니다. 두 도함수의 몫이 어디서나 $D$에 가까우면 모은 것의 몫도 $D$에 가깝습니다. 이 정리는 그 말을 정확히 한 것이고, 증명에는 코시의 평균값 정리를 씁니다.

방향은 한쪽뿐입니다. 도함수의 몫이 크게 흔들려도 모으면서 흔들림이 지워질 수 있으므로, 첫 계수가 있다고 해서 도함수의 몫이 수렴하지는 않습니다.

## 증명

:::idea
구간 $[0, \varepsilon]$에서 $j$와 $s$에 코시의 평균값 정리를 쓰면, 차의 몫 $(j(\varepsilon) - j(0))/s(\varepsilon)$은 그 사이의 어떤 점에서의 도함수의 몫입니다.
:::

:::hint
$s(0) = 0$이므로 $s(\varepsilon) = s(\varepsilon) - s(0)$입니다.
:::

:::proof
**1의 증명.** $0 < \varepsilon \le \varepsilon_0$이라 하자. [[mean-value-theorem|평균값 정리]]에 의해 $s(\varepsilon) - s(0) = s'(\xi)\varepsilon$인 $\xi \in (0, \varepsilon)$이 있으므로 $s(\varepsilon) > 0$이다. $s$는 $0$에서 연속이므로 $s(\varepsilon)$은 $0$에서 오른쪽에서 $s(0) = 0$으로 수렴한다.

**2의 증명.** $\eta$가 양수라 하자. 가정에 의해 $\delta \le \varepsilon_0$인 양수 $\delta$가 있어 $0 < \xi < \delta$인 모든 $\xi$에서 $|j'(\xi)/s'(\xi) - D| < \eta$이다. $0 < \varepsilon < \delta$라 하자. $(0, \varepsilon)$에서 $s' \ne 0$이므로 [[cauchy-mean-value-theorem|코시의 평균값 정리]]의 (3)에 의해
$$
\frac{j(\varepsilon) - j(0)}{s(\varepsilon)} = \frac{j(\varepsilon) - j(0)}{s(\varepsilon) - s(0)} = \frac{j'(\xi)}{s'(\xi)}
$$
인 $\xi \in (0, \varepsilon)$이 있다. 따라서 왼쪽과 $D$의 차는 $\eta$보다 작다.

**3의 증명.** $0 < \varepsilon \le \delta$이면 위의 식과 같이 몫 $(j(\varepsilon) - j(0))/s(\varepsilon)$은 어떤 $\xi \in (0, \varepsilon)$에서의 $j'(\xi)/s'(\xi)$이므로 $a$ 이상 $b$ 이하이다. 양수 $s(\varepsilon)$을 곱한다.

**4의 증명.** (i) $s'(\varepsilon) = 2\pi\varepsilon > 0$이다. (ii) $0 < \varepsilon \le \varepsilon_0 < 1$이면 $\ln\varepsilon < 0$이고 $s(\varepsilon) = -(\ln\varepsilon)^{-1}$이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln\varepsilon$은 $0^+$에서 $-\infty$로 발산하므로 $s(\varepsilon)$은 $0 = s(0)$으로 수렴하고([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (10)의 (i)), $s$는 $0$에서 연속이다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)와 [[natural-logarithm|자연로그]]의 (2)에 의해 $s'(\varepsilon) = \dfrac{1}{\varepsilon(\ln\varepsilon)^2} > 0$이다.

**5의 증명.** [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)에 의해 $C(z, r)$에서 $1$이고 $B(z, R)$ 밖에서 $0$인 연속미분가능한 함수 $\beta$가 있으므로, $V(x) = \varepsilon^{-1}\beta(x)(x - z)$로 둔다. 이제 $V$가 진술의 변형장이고 $T_t(x) = x + tV(x)$라 하자. $|t|\,M_V < 1$이고 $|t| < \varepsilon$, $|t| < r - \varepsilon$인 $t$만 생각한다. 영역의 섭동의 (1)의 (ii)에 의해 $T_t$는 $\mathbb{R}^2$에서 $\mathbb{R}^2$으로의 전단사이다. $C(z, R) \subseteq \Omega$이고 $\Omega$가 열린집합이므로 $\partial\Omega$의 점은 $C(z, R)$ 밖에 있고 거기서 $V$는 영벡터이다. 같은 항목의 (3)에 의해 $T_t(\Omega) = \Omega$이다. $x \in C(z, \varepsilon)$이면 $T_t(x) - z = (1 + t/\varepsilon)(x - z)$이고 $1 + t/\varepsilon > 0$이므로 $T_t(C(z, \varepsilon)) = C(z, \varepsilon + t)$이다. $T_t$가 단사이므로
$$
T_t(\Omega_\varepsilon) = \Omega - C(z, \varepsilon + t) = \Omega_{\varepsilon + t}
$$
이고 $J(T_t(\Omega_\varepsilon)) = j(\varepsilon + t)$이다. 따라서 모양 미분의 정의의 몫은 $(j(\varepsilon + t) - j(\varepsilon))/t$이고, 이것의 극한이 $j'(\varepsilon)$이다.
:::

## 예시와 반례

:::example[동심원 노이만 구멍]
[[radial-neumann-hole|동심원 노이만 구멍]]의 (3)의 $C_\varepsilon$에 $0$에서의 값을 $C_0$으로 정하면 $0$에서 연속입니다. $\varepsilon > 0$에서 $\varepsilon$으로 미분하면
$$
\begin{aligned}
C_\varepsilon' &= -\pi R^2\varepsilon + 2\pi\varepsilon^3\ln\frac{R}{\varepsilon} + \pi\varepsilon^3 \\
&= -4\pi\varepsilon\Bigl( \frac{R^2 - \varepsilon^2}{4} - \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon} \Bigr)
\end{aligned}
$$
입니다. 괄호 안은 구멍의 원 위에서의 $u_\varepsilon$의 값이므로, $C_\varepsilon'$은 원의 길이 $2\pi\varepsilon$에 그 값의 $-2$배를 곱한 것입니다. $2\pi\varepsilon$으로 나누면 $-2$와 괄호의 곱이 되고, $\varepsilon$이 $0$으로 가면 $-R^2/2$로 갑니다. (2)와 (4)의 (i)에 의해 이것이 첫 계수이고, 그 항목의 (4)와 같습니다.
:::

:::counterexample[첫 계수는 있지만 도함수의 몫이 수렴하지 않는 경우]
$s(\varepsilon) = \varepsilon^2$이고 $j(0) = 0$, $\varepsilon > 0$에서 $j(\varepsilon) = \varepsilon^3\sin(1/\varepsilon^2)$이라 합시다. $|j(\varepsilon)/s(\varepsilon)| \le \varepsilon$이므로 첫 계수는 $0$입니다. 그러나
$$
\frac{j'(\varepsilon)}{s'(\varepsilon)} = \frac{3\varepsilon}{2}\sin\frac{1}{\varepsilon^2} - \frac{1}{\varepsilon}\cos\frac{1}{\varepsilon^2}
$$
입니다. $1/\varepsilon^2 = 2\pi n$이면 이 값은 $-\sqrt{2\pi n}$이므로, 몫은 $0$의 오른쪽 가까이에서 유계가 아니고 수렴하지 않습니다.
:::

:::counterexample[j가 0에서 연속이 아닌 경우]
$j(0) = 0$이고 $\varepsilon > 0$에서 $j(\varepsilon) = 1$이면 $j'(\varepsilon) = 0$이므로 도함수의 몫의 극한은 $0$입니다. 그러나 $(j(\varepsilon) - j(0))/s(\varepsilon) = 1/s(\varepsilon)$은 $\infty$로 발산합니다. 구멍을 낸 값 $j(\varepsilon)$이 구멍이 없는 값으로 간다는 것을 먼저 확인해야 이 정리를 쓸 수 있습니다.
:::

## 확인 질문

:::check[j가 이 항목의 가정을 만족하고 모든 작은 ε에서 j′(ε) ≤ −2πε이면 j(ε)에 대해 무엇을 알 수 있는가?]
그런 $\varepsilon$에서 $j(\varepsilon) \le j(0) - \pi\varepsilon^2$입니다. $j(\varepsilon) + \pi\varepsilon^2$의 도함수가 $0$ 이하이므로 이 함수는 단조감소이고, $0$에서 연속이므로 $0$에서의 값 $j(0)$을 넘지 않습니다.
:::

:::check[j′(ε)이 ε → 0에서 0이 아닌 수 L로 수렴하면 πε²에 대한 첫 계수가 있는가?]
없습니다. $s(\varepsilon) = \varepsilon$에 (2)를 쓰면 $\varepsilon$에 대한 첫 계수가 $L \ne 0$입니다. $\pi\varepsilon^2/\varepsilon$은 $0$으로 가므로 [[topological-derivative|위상미분]]의 (3)의 (iii)에 의해 $\pi\varepsilon^2$으로 나눈 몫은 발산합니다.
:::
