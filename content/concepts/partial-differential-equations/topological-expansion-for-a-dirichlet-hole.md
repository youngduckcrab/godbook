---
title: 디리클레 구멍의 위상미분
title_en: The Topological Derivative for a Dirichlet Hole
aliases: [디리클레 구멍의 점근 전개, 디리클레 조건의 구멍에 대한 위상미분, topological derivative for a Dirichlet hole, topological expansion for a Dirichlet hole]
kind: theorem
field: partial-differential-equations
msc: ["49Q12", "35B25", "35J25"]
level: undergrad
summary: "푸아송 방정식의 해의 선형 범함수는 반지름이 ε인 디리클레 구멍을 내면 구멍의 중심에서 상태와 수반 상태의 값의 곱에 −2π를 곱하고 ln(1/ε)과 로뱅 상수의 합으로 나눈 만큼 바뀌며, 오차는 ε²의 상수배 이하이다. 따라서 1/ln(1/ε)에 대한 위상미분은 두 값의 곱에 −2π를 곱한 것이다."
requires: [hole-with-dirichlet-condition, logarithmic-profile, part-removed-by-a-dirichlet-hole, topological-derivative, second-partial-derivatives, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, natural-logarithm, square-integrable-functions-on-an-open-set, weak-solutions-near-smooth-data, limits-of-exponential-logarithm-and-powers, function-diverges-to-infinity, radial-dirichlet-hole, capacity-of-a-small-disc]
proof: full
sources:
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "Theorem 5.10 (p.17), 식 (5.42)와 Remark 5.12 (p.18)"
    checked: original
    note: "출처는 파동방정식에서 일반적인 모양의 디리클레 구멍을 다루어 비용의 변화가 −2πρ(ε)에 상태와 수반 상태의 곱의 시간 적분의 실수부를 곱한 것과 o(ρ(ε))의 합임을 증명한다(ρ(ε) = 1/|log ε|). 수반 상태의 시간에 대한 이계도함수에 가정을 더하면 나머지가 O(ρ^{3/2})임도 적는다. 이 항목은 푸아송 방정식, 원판 구멍, 선형 범함수로 좁힌 대신 로뱅 상수를 넣어 오차를 ε²의 상수배로 누른다. 증명은 사영으로 새로 적었다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "식 (1) 아래의 문단 (p.2)"
    checked: original
    note: "출처는 구멍의 경계에 주는 조건이 위상미분의 공식에 큰 영향을 준다고 적고, 부피 대신 0으로 가는 양의 함수 f(ε)으로 나누는 꼴 (1)이 디리클레 조건도 다룰 수 있게 한다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$과 하중 $f$, $h$, 상태 $u$, 수반 상태 $q$, 범함수 $J(v) = \langle h, v \rangle$, 구멍이 있는 상태 $u_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 설정을 따르고, 로뱅 상수 $\kappa_z$와 $L_\varepsilon = \ln\frac{1}{\varepsilon} + \kappa_z$는 [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 것이다. 크기 함수, 첫 계수, 위상미분과 구멍을 내는 방식 (나)는 [[topological-derivative|위상미분]]의 것이다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathcal{R}^2(V)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

$V = B(z, \rho_0)$이라 하고, $f$와 $h$가 $V$에서 두 번 연속미분가능한 함수로 주어진다고 하자. 곧 $\operatorname{res}_Vf = J_Vf_0$, $\operatorname{res}_Vh = J_Vh_0$인 두 번 연속미분가능한 함수 $f_0, h_0 \in \mathcal{R}^2(V)$가 있다. 그러면 [[weak-solutions-near-smooth-data|오른쪽 변이 매끄러운 곳의 약한 해]]의 (2)에 의해 $u$와 $q$도 $V$에서 하나씩의 두 번 연속미분가능한 함수로 주어진다. 그 함수들의 $z$에서의 값을 $u(z)$, $q(z)$로 쓴다.

1. (전개) $0 < \varepsilon \le \rho_0/8$인 모든 $\varepsilon$에서
   $$
   \begin{aligned}
   &\Bigl| J(u_\varepsilon) - J(u) + \frac{2\pi u(z)q(z)}{L_\varepsilon} \Bigr| \\
   &\quad \le A_{u,q}\,\varepsilon^2
   \end{aligned}
   $$
   이다. $A_{u,q}$는 [[part-removed-by-a-dirichlet-hole|디리클레 구멍이 없애는 부분]]의 (2)의 상수에서 $w = u$, $w' = q$로 둔 것이고 $\varepsilon$에 따르지 않는다.
2. (위상미분) $0 < \varepsilon \le \frac{1}{2}$에서 $s(\varepsilon) = 1/\ln(1/\varepsilon)$로 둔다. $s$는 크기 함수이고, (나)의 방식으로 구멍을 낼 때
   $$
   \mathrm{D}^{\mathrm{top}}_{s}J(z) = -2\pi u(z)q(z)
   $$
   이다. 그다음 항까지 보면
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \frac{1}{s(\varepsilon)^2}\bigl( J(u_\varepsilon) - J(u) \\
   &\qquad\qquad + 2\pi u(z)q(z)s(\varepsilon) \bigr) \\
   &\quad = 2\pi\kappa_z u(z)q(z)
   \end{aligned}
   $$
   이다.
3. (컴플라이언스) $h = f$이면 $q = u$이고 $\mathrm{D}^{\mathrm{top}}_{s}J(z) = -2\pi u(z)^2 \le 0$이다.
4. (넓이로 나누기) $u(z)q(z) > 0$이면 $(J(u_\varepsilon) - J(u))/(\pi\varepsilon^2)$은 $0^+$에서 $-\infty$로, $u(z)q(z) < 0$이면 $\infty$로 발산한다. $u(z)q(z) = 0$이면 $0 < \varepsilon \le \rho_0/8$에서 $|J(u_\varepsilon) - J(u)| \le A_{u,q}\,\varepsilon^2$이다.
:::

:::english
In the setting of a hole with a Dirichlet condition, suppose that the loads $f$ and $h$ are given on $V = B(z, \rho_0)$ by twice continuously differentiable functions in $\mathcal{R}^2(V)$. Then $u$ and $q$ are given on $V$ by twice continuously differentiable functions, whose values at $z$ are written $u(z)$ and $q(z)$. Let $J(v) = \langle h, v \rangle$, let $\kappa_z$ be the Robin constant and $L_\varepsilon = \ln(1/\varepsilon) + \kappa_z$.

1. For all $0 < \varepsilon \le \rho_0/8$ we have
   $$
   \begin{aligned}
   &\Bigl| J(u_\varepsilon) - J(u) + \frac{2\pi u(z)q(z)}{L_\varepsilon} \Bigr| \\
   &\quad \le A_{u,q}\,\varepsilon^2,
   \end{aligned}
   $$
   where $A_{u,q}$ is the constant of the theorem on the part removed by a Dirichlet hole with $w = u$, $w' = q$; it does not depend on $\varepsilon$.
2. With $s(\varepsilon) = 1/\ln(1/\varepsilon)$ for $0 < \varepsilon \le \frac{1}{2}$, the topological derivative for holes with a Dirichlet condition is $\mathrm{D}^{\mathrm{top}}_{s}J(z) = -2\pi u(z)q(z)$. Moreover $(J(u_\varepsilon) - J(u) + 2\pi u(z)q(z)s(\varepsilon))/s(\varepsilon)^2 \to 2\pi\kappa_z u(z)q(z)$ as $\varepsilon \to 0^+$.
3. If $h = f$, then $q = u$ and $\mathrm{D}^{\mathrm{top}}_{s}J(z) = -2\pi u(z)^2 \le 0$.
4. The quotient $(J(u_\varepsilon) - J(u))/(\pi\varepsilon^2)$ diverges to $-\infty$ if $u(z)q(z) > 0$ and to $\infty$ if $u(z)q(z) < 0$. If $u(z)q(z) = 0$, then $|J(u_\varepsilon) - J(u)| \le A_{u,q}\,\varepsilon^2$ for $0 < \varepsilon \le \rho_0/8$.
:::

## 직관

구멍이 없는 영역에서 방정식을 두 번 풀어 $u$와 $q$를 얻었다고 합시다. 정리에 따르면 어느 자리에 디리클레 구멍을 내든, 그 영향의 첫 항은 그 자리의 두 값의 곱 $u(z)q(z)$만 알면 됩니다. 자리마다 방정식을 새로 풀 필요가 없습니다.

식의 모양은 두 단계로 읽을 수 있습니다. 구멍은 $z$의 둘레에서 해를 높이 $u(z)$만큼 끌어내려야 합니다. 높이 한 단위에 드는 힘이 [[capacity-of-a-small-disc|작은 원판의 용량]]과 거의 같은 $2\pi/L_\varepsilon$이므로 드는 힘은 거의 $2\pi u(z)/L_\varepsilon$입니다. $q(z)$는 $z$를 한 단위의 힘으로 끌어내릴 때 범함수 $J$가 얼마나 줄어드는지를 알려 줍니다. 둘을 곱하고 줄어든다는 뜻의 부호를 붙이면 첫 항입니다.

기울기가 아니라 값이 나오는 것도 눈여겨보세요. 디리클레 조건은 해의 값을 $0$으로 묶으므로, 그 자리의 해가 이미 $0$이면 첫 항의 영향이 없습니다.

## 증명

:::idea
범함수의 차는 $u$와 $q$에서 구멍이 없애는 부분의 에너지 내적에 음의 부호를 붙인 것입니다. 그 내적의 전개는 이미 알고 있습니다. 남은 일은 $1/L_\varepsilon$과 $1/\ln(1/\varepsilon)$의 차를 셈하는 것입니다.
:::

:::hint
$\dfrac{1}{L_\varepsilon} - \dfrac{1}{\ln(1/\varepsilon)}$을 통분하세요. 분자에는 로뱅 상수만 남습니다.
:::

:::proof
**1의 증명.** $u$와 $q$는 디리클레 구멍이 없애는 부분의 뜻으로 $z$의 둘레에서 매끈하다. 디리클레 조건을 준 구멍의 (3)에 의해 $J(u_\varepsilon) - J(u) = -a(u - P_\varepsilon u, q - P_\varepsilon q)$이므로, 디리클레 구멍이 없애는 부분의 (2)를 $w = u$, $w' = q$로 쓰면 된다.

**2의 증명.** $\ell = \ln(1/\varepsilon)$로 쓰자. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\varepsilon \to 0^+$일 때 $\ell$은 $\infty$로 발산하므로 $s$는 $0$으로 수렴하고([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (9)의 (i)), $0 < \varepsilon \le \frac{1}{2}$에서 $s(\varepsilon) > 0$이다. 곧 $s$는 크기 함수이다. $\frac{\ell}{L_\varepsilon} = 1 - \frac{\kappa_z}{L_\varepsilon}$는 $1$로 수렴한다. $c = 2\pi u(z)q(z)$로 쓰고 $R_\varepsilon = J(u_\varepsilon) - J(u) + c/L_\varepsilon$으로 두면 (1)에 의해 $|R_\varepsilon| \le A_{u,q}\varepsilon^2$이다. $\varepsilon^2\ell$과 $\varepsilon^2\ell^2 = (\varepsilon\ell)^2$은 같은 극한의 (5)에 의해 $0$으로 수렴한다. 따라서
$$
\frac{J(u_\varepsilon) - J(u)}{s(\varepsilon)} = -\frac{c\,\ell}{L_\varepsilon} + \ell R_\varepsilon
$$
은 $-c$로 수렴한다. 이것이 첫 계수이고, 디리클레 조건을 준 구멍의 (2)에 의해 구멍을 내는 방식은 (나)이다. 또
$$
\frac{1}{\ell} - \frac{1}{L_\varepsilon} = \frac{L_\varepsilon - \ell}{\ell L_\varepsilon} = \frac{\kappa_z}{\ell L_\varepsilon}
$$
이므로
$$
\begin{aligned}
&\frac{J(u_\varepsilon) - J(u) + c\,s(\varepsilon)}{s(\varepsilon)^2} \\
&\quad = \frac{c\,\kappa_z\,\ell}{L_\varepsilon} + \ell^2R_\varepsilon
\end{aligned}
$$
이고, 오른쪽은 $c\,\kappa_z$로 수렴한다.

**3의 증명.** $h = f$이면 약한 해의 유일성에 의해 $q = u$이다. (2)에 넣는다.

**4의 증명.** $t(\varepsilon) = \pi\varepsilon^2$으로 두면 $t(\varepsilon)/s(\varepsilon) = \pi\varepsilon^2\ell$은 $0$으로 수렴한다. $u(z)q(z) \ne 0$이면 (2)의 첫 계수는 $0$이 아니고 그 부호는 $u(z)q(z)$의 부호와 반대이므로, 위상미분의 (3)의 (iii)에서 두 발산을 얻는다. $u(z)q(z) = 0$이면 (1)의 가운데 항이 없다.
:::

## 예시와 반례

:::example[원판의 가운데에서 견주기]
$\Omega = B((0, 0), R)$, $z = (0, 0)$, $f = h = J_\Omega1$이면 $u = q$는 $\frac{R^2 - \lVert x \rVert^2}{4}$이 주고 $u(z) = R^2/4$입니다. $\kappa_z = \ln R$이므로 (1)의 첫 항은 $-\frac{2\pi R^4}{16\ln(R/\varepsilon)} = -\frac{\pi R^4}{8\ln(R/\varepsilon)}$입니다. 해를 직접 적어 얻은 [[radial-dirichlet-hole|동심원 디리클레 구멍]]의 (2)의 첫 항과 같고, 거기 남은 두 항은 $\varepsilon^2$의 상수배로 눌립니다.
:::

:::example[가운데가 아닌 구멍을 수치로 확인하기]
단위원판에서 $f = h = J_\Omega1$이고 $z = (\frac{1}{2}, 0)$이면 $u(z) = \frac{3}{16}$이고 $\kappa_z = \ln\frac{3}{4}$입니다. 구멍이 있는 문제를 컴퓨터로 따로 풀어 견주면 다음과 같습니다.

| $\varepsilon$ | $J(u_\varepsilon) - J(u)$ | $-\dfrac{2\pi u(z)^2}{L_\varepsilon}$ | $-2\pi u(z)^2s(\varepsilon)$ |
|---|---|---|---|
| $0.05$ | $-0.08169$ | $-0.08157$ | $-0.07374$ |
| $0.01$ | $-0.05118$ | $-0.05116$ | $-0.04797$ |
| $0.001$ | $-0.03337$ | $-0.03337$ | $-0.03198$ |

표의 세 반지름에서 로뱅 상수를 넣은 식의 오차는 $0.0002$보다 작지만, 위상미분만 쓴 마지막 열은 $\varepsilon = 0.001$에서도 사 퍼센트쯤 다릅니다. (2)의 둘째 극한이 이 차이를 말해 줍니다.
:::

:::counterexample[값이 0이면 로그의 항이 없다]
단위원판에서 $u = q$가 $x_1(1 - \lVert x \rVert^2)$으로 주어지도록 하중을 $8x_1$로 잡고 $z = (0, 0)$에 구멍을 냅시다. $u(z) = 0$이므로 $s$에 대한 위상미분은 $0$입니다. 디리클레 구멍이 없애는 부분의 예에서 셈한 대로 $J(u_\varepsilon) - J(u) = -\pi(2\varepsilon^2 - 2\varepsilon^4 + \frac{2}{3}\varepsilon^6)$이므로 변화 자체가 $0$인 것은 아닙니다. 위상미분이 $0$이라는 것은 $1/\ln(1/\varepsilon)$의 크기로는 보이지 않는다는 뜻입니다. 이 예에서는 넓이 $\pi\varepsilon^2$으로 나눈 몫이 $-2$로 수렴합니다.
:::

## 확인 질문

:::check[하중 f가 영역 전체에서 0이면 정리는 무엇을 말하는가?]
$u = 0$이므로 $u(z) = 0$이고 $J(u_\varepsilon) = J(u) = 0$입니다. 모든 식이 $0$입니다. $f$가 $z$의 둘레에서만 $0$이면 그렇지 않습니다. 다른 곳의 하중 때문에 $u(z)$는 $0$이 아닐 수 있습니다.
:::

:::check[단위원판에서 f = h = 1일 때 디리클레 구멍이 해의 적분을 가장 적게 줄이는 자리는 어디인가?]
위상미분은 $-2\pi\bigl( \frac{1 - \lVert z \rVert^2}{4} \bigr)^2 = -\frac{\pi(1 - \lVert z \rVert^2)^2}{8}$입니다. 크기는 가운데에서 가장 크고 테두리로 갈수록 $0$에 가까워집니다. 따라서 가장 적게 줄이는 자리는 원판 안에 없고, 테두리에 가까울수록 첫 항이 작습니다. 다만 정리는 자리를 고정하고 $\varepsilon$을 줄일 때의 것이라, 테두리에 가까운 자리에서는 구멍도 그만큼 작아야 어림이 맞습니다.
:::
