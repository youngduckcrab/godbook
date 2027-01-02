---
title: 일차함수를 경계값으로 준 구멍 난 원판
title_en: A Punctured Disc with Linear Boundary Data
aliases: [두 동심원 사이의 일차 경계값, 작은 구멍 둘레의 기울기, disc with a hole and linear boundary data, circular inclusion in a disc]
kind: proposition
field: partial-differential-equations
msc: ["35J05", "49Q12", "35B25"]
level: undergrad
summary: "반지름이 1인 원 위에서 첫째 좌표를 경계값으로 주고, 가운데의 작은 원판을 노이만 구멍, 디리클레 구멍, 전도율이 다른 원판으로 바꿀 때의 해와 에너지를 식으로 구한다. 노이만 구멍에서 에너지는 구멍에 있던 에너지의 두 배쯤 줄고, 전도율이 k인 원판에서 첫 계수는 −2(1 − k)/(1 + k)이다."
requires: [harmonic-function-in-rn, vector-fields-and-forms, topological-derivative, radial-dirichlet-hole, divergence-theorem-on-familiar-regions, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, antiderivative-and-integral-of-power, dirichlet-problem-on-a-disc, chain-rule-along-a-curve, area-of-a-disc, radial-neumann-hole, maximum-principle-on-a-compact-set, uniqueness-for-the-dirichlet-problem, topological-derivative-of-domain-integrals]
proof: full
sources:
  - ref: ammari-kang-voltage-potential-expansions
    loc: "1절의 식 (1.2), (1.3), Theorem 1.1과 그 뒤 문단 (pp.2–4), 4절 Theorem 4.2 (p.16)"
    checked: original
    note: "출처는 전도율이 다른 작은 물체가 있을 때의 전위를 물체의 크기의 거듭제곱으로 전개하고, 그 전개가 전도율이 0이거나 무한대인 경우(빈 곳이나 완전 도체)에도 성립한다고 적는다. 이 항목은 원판의 가운데에 원판이 있고 경계값이 일차함수인 경우를 직접 푼 것이며, 전도율이 0, k, 무한대인 세 경우가 (2), (4), (3)에 해당한다. 출처의 Theorem 1.1은 바깥 경계에서 흐름을 주는 문제이고, 이 항목처럼 값을 주는 문제의 전개는 Theorem 4.2에 있다. 계산과 증명은 여기서 새로 적었다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "1절 Introduction, 식 (2) 뒤의 문단 (p.2), Proposition 8의 끝 문장 (p.41)"
    checked: original
    note: "출처는 원판의 분극 행렬이 2|ω|(Ã + I)⁻¹(Ã − I)라고 적는다. Ã가 단위행렬의 k배이면 2|ω|(k − 1)/(k + 1)이고, 이것을 |ω|로 나눈 수가 (4)의 첫 계수이다. p.2 에는 작은 집합 안의 계수가 0으로 가는 극한에서 구멍에 노이만 조건을 준 위상미분이 나온다는 말이 있고, 확인 질문 'k가 0으로 갈 때와 한없이 커질 때 (4)의 첫 계수는 어디로 가는가?'의 앞부분이 그 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 첫 계수는 [[topological-derivative|위상미분]]의 것이다. $0 < \varepsilon < 1$이고 $P = \mathbb{R}^2 - \{(0, 0)\}$이라 하자. 원점을 중심으로
$$
\begin{aligned}
K_\varepsilon &= \{x \in \mathbb{R}^2 : \varepsilon \le \lVert x \rVert \le 1\}, \\
D_\varepsilon &= C((0, 0), \varepsilon)
\end{aligned}
$$
로 쓴다. 조화함수의 그래디언트의 길이의 제곱을 적분한 것을 그 함수의 에너지라 부른다. $-1 \le m \le 1$인 실수 $m$에 대하여 $x \in P$에서의 값이
$$
v_m(x) = \frac{x_1}{1 + m\varepsilon^2}\Bigl( 1 + \frac{m\varepsilon^2}{\lVert x \rVert^2} \Bigr)
$$
인 함수 $v_m : P \to \mathbb{R}$를 생각하자. 크기 함수는 $s(\varepsilon) = \pi\varepsilon^2$이다.

1. (함수 $v_m$) $v_m$은 $P$ 위의 조화함수이고, $\lVert x \rVert = 1$이면 $v_m(x) = x_1$이다. $\lVert x \rVert = \varepsilon$이면
   $$
   \begin{aligned}
   v_m(x) &= \frac{1 + m}{1 + m\varepsilon^2}x_1, \\
   \langle \operatorname{grad} v_m(x), x \rangle &= \frac{1 - m}{1 + m\varepsilon^2}x_1
   \end{aligned}
   $$
   이다. 또
   $$
   \begin{aligned}
   &\int_{K_\varepsilon} \lVert \operatorname{grad} v_m \rVert^2 \\
   &\quad = \frac{\pi(1 - \varepsilon^2)(1 + m^2\varepsilon^2)}{(1 + m\varepsilon^2)^2}
   \end{aligned}
   $$
   이다. 구멍이 없을 때 경계값이 $x_1$인 조화함수는 $x_1$ 자신이고, 그 에너지는 $\int_{C((0, 0), 1)} \lVert \operatorname{grad} x_1 \rVert^2 = \pi$이다.
2. (노이만 구멍) $v_1$은 $\lVert x \rVert = \varepsilon$에서 $\langle \operatorname{grad} v_1(x), x \rangle = 0$을 만족하고
   $$
   \int_{K_\varepsilon} \lVert \operatorname{grad} v_1 \rVert^2 = \pi\,\frac{1 - \varepsilon^2}{1 + \varepsilon^2}
   $$
   이다. 이 에너지의 $\pi$에서의 $s$에 대한 첫 계수는 $-2$이다.
3. (디리클레 구멍) $v_{-1}$은 $\lVert x \rVert = \varepsilon$에서 $0$이고
   $$
   \int_{K_\varepsilon} \lVert \operatorname{grad} v_{-1} \rVert^2 = \pi\,\frac{1 + \varepsilon^2}{1 - \varepsilon^2}
   $$
   이다. 이 에너지의 $\pi$에서의 $s$에 대한 첫 계수는 $2$이다.
4. (전도율이 다른 원판) $k > 0$이고 $m = (1 - k)/(1 + k)$라 하자. $x \in \mathbb{R}^2$에서의 값이
   $$
   w(x) = \frac{2}{(1 + k) + (1 - k)\varepsilon^2}x_1
   $$
   인 함수 $w$는 $\lVert x \rVert = \varepsilon$에서
   $$
   \begin{aligned}
   &w(x) = v_m(x), \\
   &k\langle \operatorname{grad} w(x), x \rangle \\
   &\quad = \langle \operatorname{grad} v_m(x), x \rangle
   \end{aligned}
   $$
   를 만족한다. 안쪽의 전도율이 $k$이고 바깥쪽의 전도율이 $1$인 에너지는
   $$
   \begin{aligned}
   &\int_{K_\varepsilon} \lVert \operatorname{grad} v_m \rVert^2 \\
   &\quad + k\int_{D_\varepsilon} \lVert \operatorname{grad} w \rVert^2 \\
   &= \pi\,\frac{(1 + k) - (1 - k)\varepsilon^2}{(1 + k) + (1 - k)\varepsilon^2}
   \end{aligned}
   $$
   이고, $\pi$에서의 $s$에 대한 첫 계수는 $-\dfrac{2(1 - k)}{1 + k}$이다.
5. (유일성) (2), (3), (4)의 해는 각각 하나뿐이다.
   - (i) $K_\varepsilon$을 포함하는 열린집합 위의 조화함수 $g$가 $\lVert x \rVert = 1$에서 $x_1$이고 $\lVert x \rVert = \varepsilon$에서 $\langle \operatorname{grad} g(x), x \rangle = 0$이면 $K_\varepsilon$에서 $g = v_1$이다.
   - (ii) $K_\varepsilon$을 포함하는 열린집합 위의 조화함수 $g$가 $\lVert x \rVert = 1$에서 $x_1$이고 $\lVert x \rVert = \varepsilon$에서 $0$이면 $K_\varepsilon$에서 $g = v_{-1}$이다.
   - (iii) $K_\varepsilon$을 포함하는 열린집합 위의 조화함수 $g$와 $D_\varepsilon$을 포함하는 열린집합 위의 조화함수 $h$가, $\lVert x \rVert = 1$에서 $g(x) = x_1$이고 $\lVert x \rVert = \varepsilon$에서 $g(x) = h(x)$, $\langle \operatorname{grad} g(x), x \rangle = k\langle \operatorname{grad} h(x), x \rangle$이면, $K_\varepsilon$에서 $g = v_m$이고 $D_\varepsilon$에서 $h = w$이다.
:::

:::english
Let $0 < \varepsilon < 1$, $K_\varepsilon = \{\varepsilon \le \lVert x \rVert \le 1\}$, $D_\varepsilon = C((0, 0), \varepsilon)$, $s(\varepsilon) = \pi\varepsilon^2$, and for $-1 \le m \le 1$ and $x \ne (0, 0)$ let
$$
v_m(x) = \frac{x_1}{1 + m\varepsilon^2}\Bigl( 1 + \frac{m\varepsilon^2}{\lVert x \rVert^2} \Bigr).
$$

1. $v_m$ is harmonic away from the origin and $v_m = x_1$ for $\lVert x \rVert = 1$. For $\lVert x \rVert = \varepsilon$ we have $v_m(x) = \frac{1 + m}{1 + m\varepsilon^2}x_1$ and $\langle \operatorname{grad} v_m(x), x \rangle = \frac{1 - m}{1 + m\varepsilon^2}x_1$. Moreover $\int_{K_\varepsilon} \lVert \operatorname{grad} v_m \rVert^2 = \pi(1 - \varepsilon^2)(1 + m^2\varepsilon^2)/(1 + m\varepsilon^2)^2$. Without a hole the solution is $x_1$, with energy $\pi$.
2. $v_1$ satisfies $\langle \operatorname{grad} v_1(x), x \rangle = 0$ for $\lVert x \rVert = \varepsilon$; its energy is $\pi(1 - \varepsilon^2)/(1 + \varepsilon^2)$, with first coefficient $-2$ at $\pi$ with respect to $s$.
3. $v_{-1} = 0$ for $\lVert x \rVert = \varepsilon$; its energy is $\pi(1 + \varepsilon^2)/(1 - \varepsilon^2)$, with first coefficient $2$.
4. Let $k > 0$, $m = (1 - k)/(1 + k)$ and $w(x) = 2x_1/((1 + k) + (1 - k)\varepsilon^2)$. For $\lVert x \rVert = \varepsilon$ we have $w = v_m$ and $k\langle \operatorname{grad} w(x), x \rangle = \langle \operatorname{grad} v_m(x), x \rangle$. The energy $\int_{K_\varepsilon} \lVert \operatorname{grad} v_m \rVert^2 + k\int_{D_\varepsilon} \lVert \operatorname{grad} w \rVert^2$ equals $\pi\frac{(1 + k) - (1 - k)\varepsilon^2}{(1 + k) + (1 - k)\varepsilon^2}$, with first coefficient $-2(1 - k)/(1 + k)$.
5. These solutions are unique among functions harmonic on open sets containing $K_\varepsilon$ (and $D_\varepsilon$ for the inner function) that satisfy the same conditions on the two circles.
:::

## 직관

구멍이 없으면 기울기는 어디서나 $(1, 0)$입니다. 가운데에 구멍을 내면 흐름은 구멍을 돌아가야 하고, 그 때문에 생기는 변화는 $x_1/\lVert x \rVert^2$의 배수입니다. 여기에 $\varepsilon^2$을 곱한 함수는 구멍의 원 위에서는 $x_1$과 같지만 멀어지면 빠르게 작아집니다.

원판 $D_\varepsilon$에 원래 있던 에너지는 $1 \cdot \pi\varepsilon^2$입니다. 그런데 노이만 구멍을 내면 에너지는 대략 그 두 배인 $2\pi\varepsilon^2$만큼 줄어듭니다. 한 몫은 구멍에서 사라진 에너지이고, 나머지 한 몫은 둘레의 흐름이 새로 자리 잡으며 줄어든 것입니다. 바깥 원의 값을 고정했을 때 디리클레 구멍은 반대로 에너지를 늘립니다. 전도율 $k$인 원판은 그 사이를 잇습니다. $k$가 $0$에 가까우면 노이만 구멍에, $k$가 크면 디리클레 구멍에 가까워지고, $k = 1$이면 아무 일도 없습니다.

디리클레 구멍이 여기서 넓이에 비례하는 변화만 일으키는 것은, 구멍이 없는 해 $x_1$이 가운데에서 $0$이기 때문입니다. [[radial-dirichlet-hole|동심원 디리클레 구멍]]에서는 가운데의 값이 $0$이 아니어서 $1/\ln(1/\varepsilon)$에 비례하는 변화가 생겼습니다. $k$가 클 때도 마찬가지로 주의해야 합니다. 전도율이 아주 큰 원판 위에서는 해가 거의 상수가 될 뿐이고, 이 예에서 그 상수가 $0$인 것은 경계값이 좌우로 부호만 다르게 대칭이기 때문입니다.

여기서는 경계값이 주어지고 하중이 없습니다. 경계값이 $0$이고 하중이 주어진 문제에서는 에너지와 위상미분의 부호가 다른 식으로 정해지므로, 이 부호를 그대로 옮겨 쓸 수 없습니다.

## 증명

:::idea
$x_1$과 $x_1/\lVert x \rVert^2$은 둘 다 조화함수이고, 원 위에서 둘 다 $x_1$의 배수입니다. 그래서 두 함수의 일차결합으로 두 원의 조건을 맞출 수 있습니다. 에너지는 발산 정리로 두 원 위의 적분으로 바꾸어 계산합니다.
:::

:::hint
조화함수 $v$에 대하여 $\operatorname{div}(v\operatorname{grad} v) = \lVert \operatorname{grad} v \rVert^2$입니다. 원 위에서 $v$와 $\langle \operatorname{grad} v, x \rangle$는 모두 $x_1$의 배수이므로 $\int_0^{2\pi} (\cos\theta)^2\,d\theta$만 알면 됩니다.
:::

:::hint
전도율이 다른 원판의 유일성에서는 바깥의 식에 안쪽의 식의 $k$배를 더하세요. 안쪽 원 위의 두 적분이 서로 지워집니다.
:::

:::proof
"발산 ($n$)"은 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 번호이고, $y(\theta) = (\cos\theta, \sin\theta)$로 쓴다. $(\theta + \sin\theta\cos\theta)/2$의 도함수는 $(1 + (\cos\theta)^2 - (\sin\theta)^2)/2 = (\cos\theta)^2$이고 $\sin(2\pi) = 0$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1))
$$
\int_0^{2\pi} (\cos\theta)^2\,d\theta = \pi
$$
이다([[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)).

**원 위의 적분으로 바꾸기.** $0 < r_1 < r_2$이고 $v$가 $\{x : r_1 \le \lVert x \rVert \le r_2\}$를 포함하는 열린집합 위의 조화함수라 하자. $r > 0$에 대하여
$$
\begin{aligned}
&\Phi_v(r) = \int_0^{2\pi} v(ry(\theta)) \\
&\quad \cdot \langle \operatorname{grad} v(ry(\theta)), ry(\theta) \rangle\,d\theta
\end{aligned}
$$
로 쓴다. [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (8)의 (ii)에 의해 $\operatorname{div}(v\operatorname{grad} v) = \lVert \operatorname{grad} v \rVert^2$이므로, 발산 (2)의 (i), (iii)에 의해
$$
\begin{aligned}
&\int_{r_1 \le \lVert x \rVert \le r_2} \lVert \operatorname{grad} v \rVert^2 \\
&\quad = \Phi_v(r_2) - \Phi_v(r_1) \qquad (\ast)
\end{aligned}
$$
이다. $v$가 $C((0, 0), r)$를 포함하는 열린집합 위의 조화함수이면 발산 (2)의 (ii)에 의해
$$
\int_{C((0, 0), r)} \lVert \operatorname{grad} v \rVert^2 = \Phi_v(r) \qquad (\ast\ast)
$$
이다.

**1의 증명.** $P$에서 $q(x) = x_1\lVert x \rVert^{-2}$라 하자. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $\ln\lVert x \rVert$는 $P$ 위의 조화함수이고 그 그래디언트는 $\lVert x \rVert^{-2}x$이므로 $q = \partial_1\ln\lVert x \rVert$이다. [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (4)의 (ii)에 의해 $q$는 조화함수이다. $x_1$도 조화함수이므로 일차결합
$$
v_m = (1 + m\varepsilon^2)^{-1}(x_1 + m\varepsilon^2q)
$$
도 그렇다([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (i)). $-1 \le m$이고 $\varepsilon < 1$이므로 $1 + m\varepsilon^2 > 0$이다.

$\langle \operatorname{grad} x_1, x \rangle = x_1$이다. $t > 0$이면 $q(tx) = t^{-1}q(x)$이므로, $t = 1$에서 미분하면 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $\langle \operatorname{grad} q(x), x \rangle = -q(x)$이다. 따라서 $\lVert x \rVert = r$이면
$$
\begin{aligned}
v_m(x) &= \frac{1 + m\varepsilon^2r^{-2}}{1 + m\varepsilon^2}x_1, \\
\langle \operatorname{grad} v_m(x), x \rangle &= \frac{1 - m\varepsilon^2r^{-2}}{1 + m\varepsilon^2}x_1
\end{aligned}
$$
이다. $r = 1$과 $r = \varepsilon$을 넣으면 두 원 위의 값을 얻는다. $x = ry(\theta)$이면 $x_1^2 = r^2(\cos\theta)^2$이므로
$$
\begin{aligned}
\Phi_{v_m}(r) &= \pi r^2\,\frac{1 - m^2\varepsilon^4r^{-4}}{(1 + m\varepsilon^2)^2}, \\
\Phi_{v_m}(1) &= \pi\,\frac{1 - m^2\varepsilon^4}{(1 + m\varepsilon^2)^2}, \\
\Phi_{v_m}(\varepsilon) &= \pi\varepsilon^2\,\frac{1 - m^2}{(1 + m\varepsilon^2)^2}
\end{aligned}
$$
이다. $(\ast)$에 의해 에너지는 둘째 수에서 셋째 수를 뺀 것이고
$$
\begin{aligned}
&1 - m^2\varepsilon^4 - \varepsilon^2 + m^2\varepsilon^2 \\
&\quad = (1 - \varepsilon^2)(1 + m^2\varepsilon^2)
\end{aligned}
$$
이므로 진술의 식을 얻는다. $\operatorname{grad} x_1 = (1, 0)$의 길이의 제곱은 $1$이므로 마지막 에너지는 원판의 넓이 $\pi$이다([[area-of-a-disc|원판의 넓이]]의 (1)).

**2와 3의 증명.** (1)에 $m = 1$과 $m = -1$을 넣는다. $m = 1$이면 에너지는 $\pi(1 - \varepsilon^2)(1 + \varepsilon^2)/(1 + \varepsilon^2)^2$이고, $m = -1$이면 $\pi(1 - \varepsilon^2)(1 + \varepsilon^2)/(1 - \varepsilon^2)^2$이다. 에너지에서 $\pi$를 빼고 $\pi\varepsilon^2$으로 나누면 각각 $-2/(1 + \varepsilon^2)$과 $2/(1 - \varepsilon^2)$이고, 극한은 $-2$와 $2$이다.

**4의 증명.** $k > 0$이면 $-1 < m < 1$이고, $1 + m = 2/(1 + k)$, $1 - m = 2k/(1 + k)$이며
$$
\begin{aligned}
&(1 + k)(1 + m\varepsilon^2) \\
&\quad = (1 + k) + (1 - k)\varepsilon^2
\end{aligned}
$$
이다. 따라서 $w(x) = \frac{1 + m}{1 + m\varepsilon^2}x_1$이고 $k\langle \operatorname{grad} w(x), x \rangle = \frac{k(1 + m)}{1 + m\varepsilon^2}x_1 = \frac{1 - m}{1 + m\varepsilon^2}x_1$이다. (1)에 의해 $\lVert x \rVert = \varepsilon$에서 두 조건이 성립한다. 그러면 $k\Phi_w(\varepsilon) = \Phi_{v_m}(\varepsilon)$이므로 $(\ast)$와 $(\ast\ast)$에 의해 에너지는
$$
\begin{aligned}
&\Phi_{v_m}(1) - \Phi_{v_m}(\varepsilon) + k\Phi_w(\varepsilon) \\
&\quad = \Phi_{v_m}(1) = \pi\,\frac{1 - m\varepsilon^2}{1 + m\varepsilon^2}
\end{aligned}
$$
이다. 분자와 분모에 $1 + k$를 곱하면 진술의 식이다. 이것에서 $\pi$를 빼고 $\pi\varepsilon^2$으로 나누면 $-2m/(1 + m\varepsilon^2)$이고 극한은 $-2m$이다.

**5의 증명.** (i) 바깥 원의 반지름이 $1$인 경우에 [[radial-neumann-hole|동심원 노이만 구멍]]의 (1)을 $g$와 $v_1$에 쓴다.

(ii) $g$와 $v_{-1}$은 $K_\varepsilon$에서 연속이고 내부에서 조화이며 경계에서 같다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 같다.

(iii) $a = g - v_m$, $b = h - w$라 하자. $\lVert x \rVert = 1$에서 $a = 0$이고, $\lVert x \rVert = \varepsilon$에서 $a = b$, $\langle \operatorname{grad} a(x), x \rangle = k\langle \operatorname{grad} b(x), x \rangle$이다. 따라서 $\Phi_a(1) = 0$이고 $\Phi_a(\varepsilon) = k\Phi_b(\varepsilon)$이며, $(\ast)$와 $(\ast\ast)$에 의해
$$
\begin{aligned}
&\int_{K_\varepsilon} \lVert \operatorname{grad} a \rVert^2 + k\int_{D_\varepsilon} \lVert \operatorname{grad} b \rVert^2 \\
&\quad = \Phi_a(1) - \Phi_a(\varepsilon) + k\Phi_b(\varepsilon) = 0
\end{aligned}
$$
이다. 두 적분은 $0$ 이상이고 $k > 0$이므로 둘 다 $0$이다. $D_\varepsilon$은 입방체가 매개하는 영역이고(발산 (2)의 (ii)) $\lVert \operatorname{grad} b \rVert^2$은 연속이고 $0$ 이상이므로, [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 $D_\varepsilon$에서 $\operatorname{grad} b = 0$이다. 그러면 $\lVert x \rVert = \varepsilon$에서 $\langle \operatorname{grad} a(x), x \rangle = k\langle \operatorname{grad} b(x), x \rangle = 0$이고 $\lVert x \rVert = 1$에서 $a = 0$이다. [[radial-neumann-hole|동심원 노이만 구멍]]의 (1)을 $a$와 값이 $0$인 상수함수에 쓰면 $K_\varepsilon$에서 $a = 0$이다. 따라서 $\lVert x \rVert = \varepsilon$에서 $b = a = 0$이고, $D_\varepsilon$에서 연속이며 내부에서 조화인 $b$는 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 $0$이다.
:::

## 예시와 반례

:::example[노이만 구멍의 가장자리에서의 기울기]
$v_1$의 그래디언트를 $x = (0, \varepsilon)$에서 구하면 $\bigl( \frac{2}{1 + \varepsilon^2},\ 0 \bigr)$입니다. 구멍이 없을 때의 기울기는 어디서나 $(1, 0)$이므로 이 점에서는 거의 두 배입니다. 구멍을 아무리 작게 내도 이 비율은 $1$로 가지 않고 $2$로 갑니다. $x = (\varepsilon, 0)$에서는 그래디언트가 $(0, 0)$입니다.
:::

:::example[반지름이 0.1인 구멍]
$\varepsilon = \frac{1}{10}$이면 노이만 구멍의 에너지는 $\pi \cdot \frac{99}{101}$이고, $\pi$에서 줄어든 양은 $\frac{2\pi}{101}$입니다. 구멍의 넓이의 두 배 $\frac{2\pi}{100}$과 가깝습니다. 전도율이 $k = 3$인 원판이면 $\frac{1 - k}{1 + k} = -\frac{1}{2}$이므로 에너지는 $\pi \cdot \frac{201}{199}$로 늘어납니다.
:::

:::counterexample[사라진 에너지만 세면 첫 계수가 틀린다]
해를 $x_1$로 그대로 두고 에너지의 적분에서 구멍만 빼면 [[topological-derivative-of-domain-integrals|영역 적분의 위상미분]]의 (1)에 의해 첫 계수는 $-1$입니다. 실제 값은 $-2$입니다. 구멍의 원 위에서 $\langle \operatorname{grad} x_1, x \rangle = x_1$은 $0$이 아니므로 $x_1$은 노이만 구멍이 있는 문제의 해가 아닙니다.
:::

## 확인 질문

:::check[k가 0으로 갈 때와 한없이 커질 때 (4)의 첫 계수는 어디로 가는가?]
$-\frac{2(1 - k)}{1 + k}$는 $k$가 $0$으로 가면 $-2$로, $k$가 한없이 커지면 $2$로 갑니다. 각각 (2)의 노이만 구멍과 (3)의 디리클레 구멍의 첫 계수입니다.
:::

:::check[경계값을 2x₁로 바꾸면 노이만 구멍의 첫 계수는 얼마인가?]
해는 $2v_1$이고 에너지는 네 배가 되므로, 구멍이 없을 때의 에너지 $4\pi$에서의 첫 계수는 $-8$입니다. 구멍이 없을 때의 기울기의 길이의 제곱 $4$에 $-2$를 곱한 것입니다.
:::
