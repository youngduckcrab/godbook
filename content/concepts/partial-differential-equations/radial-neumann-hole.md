---
title: 동심원 노이만 구멍
title_en: A Concentric Hole with a Neumann Condition
aliases: [원판의 가운데 노이만 구멍, 두 동심원 사이의 섞인 경계조건, concentric Neumann hole, torsion problem on an annulus]
kind: proposition
field: partial-differential-equations
msc: ["35J05", "49Q12", "35B25"]
level: undergrad
summary: "원판의 푸아송 방정식에서 가운데에 작은 구멍을 내고 구멍의 원 위에서 노이만 조건을 주면 해를 식으로 적을 수 있다. 해의 적분이 줄어드는 양은 구멍의 넓이에 거의 비례하고, 그 첫 계수의 절반은 구멍에서 사라진 적분이며 절반은 해가 바뀐 결과이다."
requires: [second-partial-derivatives, vector-fields-and-forms, natural-logarithm, topological-derivative, interior-and-closure, integral-in-spherical-coordinates, divergence-theorem-on-familiar-regions, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, chain-rule-along-a-curve, harmonic-function-in-rn, antiderivative-and-integral-of-power, laws-of-logarithm, limits-of-exponential-logarithm-and-powers, topological-derivative-of-domain-integrals]
proof: full
sources:
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "1절 Introduction, 식 (1)과 그 뒤 문단 (p.2)"
    checked: original
    note: "출처는 구멍의 부피로 나누는 위상미분과, 구멍의 경계에서 주는 조건이 공식에 큰 영향을 준다는 것을 일반적으로 적는다. 이 항목은 원판, 하중 1, 가운데 구멍, 노이만 조건이라는 특수한 경우를 직접 풀어 그 위상미분을 구한다. 계산과 증명은 여기서 새로 적었다."
  - ref: gangl-multi-material-topology-optimization
    loc: "2.1절 Definition 2.1과 그 뒤 문단 (p.3)"
    checked: original
    note: "대부분의 응용에서는 크기 함수를 구멍의 부피로 두어야 하고, 다른 선택이 필요한 응용도 있다고 적은 곳이다. (4)가 그 선택이 맞는 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 자연로그는 [[natural-logarithm|자연로그]], 첫 계수와 위상미분은 [[topological-derivative|위상미분]]의 것이다. $R$가 양수이고 $0 < \varepsilon < R$라 하자. 원점을 중심으로
$$
K_\varepsilon = \{x \in \mathbb{R}^2 : \varepsilon \le \lVert x \rVert \le R\}
$$
로 쓰고, $x \in \mathbb{R}^2$에서 $u(x)$를, $x \ne (0, 0)$에서 $u_\varepsilon(x)$를
$$
\begin{aligned}
u(x) &= \frac{R^2 - \lVert x \rVert^2}{4}, \\
u_\varepsilon(x) &= \frac{R^2 - \lVert x \rVert^2}{4} + \frac{\varepsilon^2}{2}\ln\frac{\lVert x \rVert}{R}
\end{aligned}
$$
로 정한다.

1. (유일성) $v$와 $w$가 $K_\varepsilon$을 포함하는 열린집합 위의 두 번 연속미분가능한 함수이고 다음을 만족하면, $K_\varepsilon$에서 $v = w$이다.
   - $K_\varepsilon$의 [[interior-and-closure|내부]]에서 $\operatorname{lap} v = \operatorname{lap} w$이다.
   - $\lVert x \rVert = R$이면 $v(x) = w(x)$이다.
   - $\lVert x \rVert = \varepsilon$이면 $\langle \operatorname{grad} v(x), x \rangle = \langle \operatorname{grad} w(x), x \rangle$이다.
2. (해) $u$는 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $-\operatorname{lap} u = 1$이며 $\lVert x \rVert = R$에서 $u = 0$이다. $u_\varepsilon$은 $\mathbb{R}^2 - \{(0, 0)\}$에서 두 번 연속미분가능하고 $-\operatorname{lap} u_\varepsilon = 1$이며, $\lVert x \rVert = R$에서 $u_\varepsilon = 0$이고 $\lVert x \rVert = \varepsilon$에서 $\langle \operatorname{grad} u_\varepsilon(x), x \rangle = 0$이다.
3. (적분) $C_0 = \int_{C((0, 0), R)} u$, $C_\varepsilon = \int_{K_\varepsilon} u_\varepsilon$으로 쓰면 $C_0 = \pi R^4/8$이고
   $$
   \begin{aligned}
   C_\varepsilon &= \frac{\pi R^4}{8} - \frac{\pi R^2\varepsilon^2}{2} \\
   &\quad + \frac{\pi\varepsilon^4}{2}\ln\frac{R}{\varepsilon} + \frac{3\pi\varepsilon^4}{8}
   \end{aligned}
   $$
   이다.
4. (위상미분) $s(\varepsilon) = \pi\varepsilon^2$에 대한 $C_\varepsilon$의 $C_0$에서의 첫 계수는 $-R^2/2$이다. 곧 위상미분의 정의의 (가)의 방식으로 원점에 구멍을 낼 때 해의 적분의 위상미분은 $-R^2/2$이다.
5. (해의 차) $K_\varepsilon$의 모든 점 $x$에서
   $$
   0 \le u(x) - u_\varepsilon(x) \le \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon}
   $$
   이다.
:::

:::english
Let $0 < \varepsilon < R$, $K_\varepsilon = \{x \in \mathbb{R}^2 : \varepsilon \le \lVert x \rVert \le R\}$, $u(x) = (R^2 - \lVert x \rVert^2)/4$ and $u_\varepsilon(x) = u(x) + \frac{\varepsilon^2}{2}\ln(\lVert x \rVert/R)$ for $x \ne (0, 0)$.

1. Let $v$, $w$ be twice continuously differentiable on an open set containing $K_\varepsilon$. If $\operatorname{lap} v = \operatorname{lap} w$ in the interior of $K_\varepsilon$, $v = w$ for $\lVert x \rVert = R$, and $\langle \operatorname{grad} v(x), x \rangle = \langle \operatorname{grad} w(x), x \rangle$ for $\lVert x \rVert = \varepsilon$, then $v = w$ on $K_\varepsilon$.
2. $-\operatorname{lap} u = 1$ and $u = 0$ for $\lVert x \rVert = R$; $-\operatorname{lap} u_\varepsilon = 1$ away from the origin, $u_\varepsilon = 0$ for $\lVert x \rVert = R$, and $\langle \operatorname{grad} u_\varepsilon(x), x \rangle = 0$ for $\lVert x \rVert = \varepsilon$.
3. With $C_0 = \int_{C((0, 0), R)} u$ and $C_\varepsilon = \int_{K_\varepsilon} u_\varepsilon$ we have $C_0 = \pi R^4/8$ and $C_\varepsilon = \frac{\pi R^4}{8} - \frac{\pi R^2\varepsilon^2}{2} + \frac{\pi\varepsilon^4}{2}\ln\frac{R}{\varepsilon} + \frac{3\pi\varepsilon^4}{8}$.
4. The first coefficient of $C_\varepsilon$ at $C_0$ with respect to $s(\varepsilon) = \pi\varepsilon^2$ is $-R^2/2$.
5. On $K_\varepsilon$ we have $0 \le u - u_\varepsilon \le \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon}$.
:::

## 직관

가장자리를 고정한 둥근 막을 고르게 누르면 처진 모양이 $u$입니다. 가운데를 오려 내고 오린 가장자리를 자유롭게 두면 처진 모양이 $u_\varepsilon$으로 바뀝니다. 구멍의 원 위에서 기울기가 $0$이어야 하므로 로그 항이 하나 붙고, 그 계수 $\varepsilon^2/2$는 구멍의 넓이처럼 작습니다.

해의 적분은 두 가지 이유로 줄어듭니다. 구멍 위의 적분이 사라지고, 남은 곳의 해도 조금 작아집니다. 구멍 밖에서 해가 바뀐 양은 점마다 작지만 넓은 곳에 걸쳐 있어서, 모으면 구멍에서 사라진 양과 같은 크기가 됩니다. 그래서 해를 그대로 둔 채 적분의 구멍만 생각하면 위상미분의 절반만 얻습니다.

## 증명

:::idea
해가 반지름만의 함수라고 보고 찾은 식이 $u_\varepsilon$입니다. 식이 조건을 만족하는지는 미분해서 확인하고, 다른 해가 없다는 것은 두 해의 차에 발산 정리를 써서 보입니다.
:::

:::hint
두 해의 차를 $g$라 하면 $\operatorname{div}(g\operatorname{grad} g) = \lVert \operatorname{grad} g \rVert^2$입니다. 두 원 위에서 $g\operatorname{grad} g$의 유량은 얼마인가요?
:::

:::hint
반지름만의 함수의 적분은 $2\pi\int \rho\,\varphi(\rho)\,d\rho$이고, $\rho\ln\rho$의 원시함수는 $\frac{\rho^2}{2}\ln\rho - \frac{\rho^2}{4}$입니다.
:::

:::proof
"반지름 ($n$)"은 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 번호이고, $y(\theta) = (\cos\theta, \sin\theta)$로 쓴다.

**1의 증명.** $g = v - w$는 $K_\varepsilon$을 포함하는 어떤 열린집합 $U$ 위에서 두 번 연속미분가능하다. $\operatorname{lap} g$는 $K_\varepsilon$의 내부에서 $0$이다. $\varepsilon < \lVert x \rVert < R$인 점은 내부의 점이고 두 원의 점은 그런 점의 극한이며 $\operatorname{lap} g$는 연속이므로([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (8)의 (i)), $K_\varepsilon$에서 $\operatorname{lap} g = 0$이다. 같은 항목의 (8)의 (ii)에 의해 $K_\varepsilon$에서
$$
\begin{aligned}
\operatorname{div}(g\operatorname{grad} g) &= g\operatorname{lap} g + \lVert \operatorname{grad} g \rVert^2 \\
&= \lVert \operatorname{grad} g \rVert^2
\end{aligned}
$$
이다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (iii)과 (i)에 의해
$$
\begin{aligned}
&\int_{K_\varepsilon} \lVert \operatorname{grad} g \rVert^2 \\
&\ = R\int_0^{2\pi} g(Ry)\langle \operatorname{grad} g(Ry), y \rangle\,d\theta \\
&\quad - \varepsilon\int_0^{2\pi} g(\varepsilon y)\langle \operatorname{grad} g(\varepsilon y), y \rangle\,d\theta
\end{aligned}
$$
이다($y = y(\theta)$). $g(Ry) = 0$이고 $\langle \operatorname{grad} g(\varepsilon y), \varepsilon y \rangle = 0$이므로 오른쪽은 $0$이다.

따라서 $\operatorname{grad} g$는 $K_\varepsilon$에서 $0$이다. 이것을 보이려고 먼저 다음을 확인한다. $a < b$이고 $f : [a, b] \to \mathbb{R}$가 연속이며 $f \ge 0$, $\int_a^b f = 0$이면 $f = 0$이다. $F(t) = \int_a^t f$는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 미분가능하고 $F' = f \ge 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조증가이다. $F(a) = F(b) = 0$이므로 $F$는 상수함수 $0$이고 $f = F' = 0$이다. 이제 반지름 (4)에 의해 $h(\rho) = \int_0^{2\pi} \lVert \operatorname{grad} g(\rho y(\theta)) \rVert^2\,d\theta$는 $[\varepsilon, R]$에서 연속이고 $\int_\varepsilon^R \rho\,h(\rho)\,d\rho = 0$이다. $h \ge 0$이므로 방금 확인한 것을 $\rho\,h(\rho)$에 쓰면 모든 $\rho \in [\varepsilon, R]$에서 $h(\rho) = 0$이고, 다시 $\theta$의 함수에 쓰면 $[0, 2\pi]$의 모든 $\theta$에서 $\operatorname{grad} g(\rho y(\theta)) = 0$이다.

$\theta$를 고정하자. $\rho \in [\varepsilon, R]$에서의 값이 $g(\rho y(\theta))$인 함수의 도함수는 $\langle \operatorname{grad} g(\rho y(\theta)), y(\theta) \rangle = 0$이므로([[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)) 이 함수는 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)), $\rho = R$에서의 값이 $0$이므로 $0$이다. $K_\varepsilon$의 모든 점은 $\rho y(\theta)$ 꼴이므로 $g = 0$이다.

**2의 증명.** $u$는 $x_1$, $x_2$의 다항식이고 $\operatorname{lap} u = -\frac{2}{4} - \frac{2}{4} = -1$이다. $\lVert x \rVert = R$에서 $u = 0$이다. $\varphi(\rho) = \frac{\varepsilon^2}{2}(\ln\rho - \ln R)$로 두면 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $\varphi(\lVert x \rVert)$는 $\mathbb{R}^2 - \{(0, 0)\}$ 위의 조화함수이고 그 그래디언트는 $\frac{\varepsilon^2}{2}\lVert x \rVert^{-2}x$이다. 따라서 $\operatorname{lap} u_\varepsilon = -1$이고
$$
\begin{aligned}
&\operatorname{grad} u_\varepsilon(x) = -\frac{x}{2} + \frac{\varepsilon^2}{2\lVert x \rVert^2}x, \\
&\langle \operatorname{grad} u_\varepsilon(x), x \rangle = \frac{\varepsilon^2 - \lVert x \rVert^2}{2}
\end{aligned}
$$
이다. 마지막 식은 $\lVert x \rVert = \varepsilon$에서 $0$이다. $\lVert x \rVert = R$이면 $\ln 1 = 0$이므로 $u_\varepsilon(x) = 0$이다.

**3의 증명.** $\rho > 0$에서 $\frac{\rho^2}{2}\ln\frac{\rho}{R} - \frac{\rho^2}{4}$의 도함수는 $\rho\ln\frac{\rho}{R} + \frac{\rho}{2} - \frac{\rho}{2} = \rho\ln\frac{\rho}{R}$이다. 반지름 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2), (3)에 의해
$$
\begin{aligned}
C_0 &= 2\pi\int_0^R \frac{\rho(R^2 - \rho^2)}{4}\,d\rho \\
&= \frac{\pi}{2}\Bigl( \frac{R^4}{2} - \frac{R^4}{4} \Bigr) = \frac{\pi R^4}{8}
\end{aligned}
$$
이고, 같은 방법으로
$$
\begin{aligned}
&2\pi\int_\varepsilon^R \frac{\rho(R^2 - \rho^2)}{4}\,d\rho \\
&\quad = \frac{\pi R^4}{8} - \frac{\pi R^2\varepsilon^2}{4} + \frac{\pi\varepsilon^4}{8}, \\
&2\pi\int_\varepsilon^R \frac{\varepsilon^2}{2}\rho\ln\frac{\rho}{R}\,d\rho \\
&\quad = \pi\varepsilon^2\Bigl( -\frac{R^2}{4} + \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon} + \frac{\varepsilon^2}{4} \Bigr)
\end{aligned}
$$
이다. 둘째 식에서는 $\ln\frac{\varepsilon}{R} = -\ln\frac{R}{\varepsilon}$을 썼다([[laws-of-logarithm|로그의 성질]]의 (2)). 두 식을 더하면 진술의 $C_\varepsilon$이다.

**4의 증명.** (3)에 의해
$$
\frac{C_\varepsilon - C_0}{\pi\varepsilon^2} = -\frac{R^2}{2} + \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon} + \frac{3\varepsilon^2}{8}
$$
이다. $\varepsilon^2\ln\frac{R}{\varepsilon} = \varepsilon^2\ln R - \varepsilon^2\ln\varepsilon$은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $0$으로 수렴하므로 몫은 $-R^2/2$로 수렴한다.

**5의 증명.** $u(x) - u_\varepsilon(x) = \frac{\varepsilon^2}{2}\ln\frac{R}{\lVert x \rVert}$이고, $\varepsilon \le \lVert x \rVert \le R$이면 $1 \le \frac{R}{\lVert x \rVert} \le \frac{R}{\varepsilon}$이다. $\ln$은 순증가이고 $\ln 1 = 0$이므로 부등식을 얻는다.
:::

## 예시와 반례

:::example[반지름이 1인 원판에서의 값]
$R = 1$이면 $C_0 = \pi/8$은 약 $0.3927$입니다. $\varepsilon = \frac{1}{10}$이면 구멍의 넓이는 약 $0.0314$이고, 첫 계수로 어림한 변화 $-\frac{1}{2}\pi\varepsilon^2$은 약 $-0.01571$입니다. (3)으로 구한 실제 변화는 약 $-0.01523$입니다.
:::

:::example[첫 계수의 절반은 해가 바뀐 결과이다]
해를 $u$로 그대로 두고 적분에서 구멍만 빼면, [[topological-derivative-of-domain-integrals|영역 적분의 위상미분]]의 (1)에 의해 $\pi\varepsilon^2$에 대한 첫 계수는 $-u((0, 0)) = -R^2/4$입니다. 실제 값 $-R^2/2$의 절반입니다. 나머지는 해의 차 $u_\varepsilon - u$를 $K_\varepsilon$에서 적분한 것에서 옵니다. (3)의 증명에 따르면 그 적분은
$$
\pi\varepsilon^2\Bigl( -\frac{R^2}{4} + \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon} + \frac{\varepsilon^2}{4} \Bigr)
$$
이고, $\pi\varepsilon^2$으로 나누면 $-R^2/4$로 갑니다.
:::

:::counterexample[바깥 원에서도 노이만 조건을 주는 경우]
(1)에서 바깥 원의 조건을 $\langle \operatorname{grad} v(x), x \rangle = \langle \operatorname{grad} w(x), x \rangle$으로 바꾸면 유일성이 성립하지 않습니다. $v$가 값이 $1$인 상수함수이고 $w$가 값이 $0$인 상수함수이면 라플라시안과 두 원 위의 조건이 모두 같지만 $v \ne w$입니다.
:::

## 확인 질문

:::check[구멍의 원 위에서 해의 값은 얼마나 바뀌는가?]
$\lVert x \rVert = \varepsilon$에서 $u - u_\varepsilon = \frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon}$입니다. (5)의 오른쪽 부등식이 등식이 되는 곳이 이 원이고, 이 값은 $\varepsilon$이 $0$으로 갈 때 $0$으로 갑니다. 구멍의 원 위에서도 해는 원래 해에 가까워집니다.
:::

:::check[하중이 1이 아니라 상수 c이면 (4)의 첫 계수는 어떻게 되는가?]
$-\operatorname{lap} v = c$의 해는 $cu$와 $cu_\varepsilon$이므로 해의 적분의 첫 계수는 $-cR^2/2$입니다. 하중과 해를 곱한 것의 적분을 보면 $c$를 한 번 더 곱해 $-c^2R^2/2$입니다.
:::
