---
title: 작은 원판의 용량
title_en: The Capacity of a Small Disc
aliases: [디리클레 용량, 원판의 응축기 용량, 정전 용량, capacity of a small disc, condenser capacity]
kind: proposition
field: partial-differential-equations
msc: ["31A15", "35J20", "35B25"]
level: undergrad
summary: "작은 원판 위에서 1이고 영역의 경계에서 0인 원소의 에너지 가운데 가장 작은 값을 원판의 용량이라 한다. 반지름이 ε이면 이 값은 2π를 ln(1/ε)과 로뱅 상수의 합으로 나눈 수 이상이고, 그 수와의 차는 ε²의 상수배 이하이다. 가운데에 원판이 있는 원판에서는 정확히 2π/ln(R/ε)이다."
requires: [hole-with-dirichlet-condition, logarithmic-profile, part-removed-by-a-dirichlet-hole, circle-mean-functional, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, sobolev-space-h1-zero, smooth-bump-functions, weak-problem-on-a-closed-subspace, zero-extension-and-zero-on-a-ball, cauchy-schwarz-inequality, limits-of-exponential-logarithm-and-powers, harmonic-function-in-rn, vanishing-boundary-values-criterion, weak-derivatives-of-classical-functions, weak-derivative, classical-and-weak-solutions, weak-solution-of-the-dirichlet-problem, integral-in-spherical-coordinates, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "식 (1)–(3) (p.2), Theorem 1.4 뒤의 문단과 Proposition 1.6 (p.4), 식 (31)과 그 앞의 문단 (p.13)"
    checked: original
    note: "용량의 정의와 가운데 원판의 값 2π/log(R/δ), 영역이 커지면 용량이 커지지 않는다는 것은 출처와 같다. 출처의 Proposition 1.6 은 한 점으로 줄어드는 연결 콤팩트 집합에서 용량이 지름 δ로 2π/|log δ| + O(1/log²δ)임을 적는다. 위쪽 어림 (31)은 안에 든 동심원판과 견주어 얻은 것이고, 이 항목의 (5)의 오른쪽 부등식과 같은 논법이다. 2차원 이상에서 한 점의 용량이 0이라는 것은 p.4에 적혀 있다. 이 항목은 원판에서 로뱅 상수를 넣어 오차를 ε²의 상수배로 누른다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 유계 열린집합이고 $z \in \Omega$이다. 내적 $a$와 부분공간 $W_\varepsilon$, 에너지 사영 $P_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 것이고, 로뱅 상수 $\kappa_z$와 $L_\varepsilon = \ln\frac{1}{\varepsilon} + \kappa_z$는 [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 것이다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다.

$\varepsilon$이 $C(z, \varepsilon) \subseteq \Omega$인 양수일 때
$$
\begin{aligned}
K_\varepsilon &= \{v \in \mathbf{H}^1_0(\Omega) : \\
&\qquad \operatorname{res}_{B(z, \varepsilon)}v = J_{B(z, \varepsilon)}1\}
\end{aligned}
$$
로 쓴다.

1. (가장 작은 에너지) $K_\varepsilon$은 공집합이 아니고, $v \in K_\varepsilon$에서 $\lVert \mathsf{D}v \rVert^2$의 값을 가장 작게 하는 원소 $e_\varepsilon \in K_\varepsilon$이 정확히 하나 있다. $v$가 $K_\varepsilon$의 어느 원소이든 $e_\varepsilon = v - P_\varepsilon v$이다.

**용량.** 이 가장 작은 값을 $\Omega$ 안에서 $C(z, \varepsilon)$의 **용량**(capacity)이라 하고
$$
\operatorname{cap}_\Omega(z, \varepsilon) = \lVert \mathsf{D}e_\varepsilon \rVert^2
$$
으로 쓴다. 정보이론의 채널 용량이나 그래프의 섀넌 용량과는 다른 말이다.

2. (작은 원판) $C(z, \rho_0) \subseteq \Omega$인 양수 $\rho_0$에 대하여 실수 $A \ge 0$이 있어, $0 < \varepsilon \le \rho_0/8$인 모든 $\varepsilon$에서
   $$
   \begin{aligned}
   \frac{2\pi}{L_\varepsilon} &\le \operatorname{cap}_\Omega(z, \varepsilon) \\
   &\le \frac{2\pi}{L_\varepsilon} + A\varepsilon^2
   \end{aligned}
   $$
   이다. 따라서 $\varepsilon \to 0^+$일 때 $\operatorname{cap}_\Omega(z, \varepsilon)$은 $0$으로, $\operatorname{cap}_\Omega(z, \varepsilon)\ln\frac{1}{\varepsilon}$은 $2\pi$로 수렴한다.
3. (비교) $0 < \varepsilon_1 \le \varepsilon_2$이고 $C(z, \varepsilon_2) \subseteq \Omega$이면 $\operatorname{cap}_\Omega(z, \varepsilon_1) \le \operatorname{cap}_\Omega(z, \varepsilon_2)$이다. $\Omega'$이 $\Omega \subseteq \Omega'$인 유계 열린집합이고 $C(z, \varepsilon) \subseteq \Omega$이면 $\operatorname{cap}_{\Omega'}(z, \varepsilon) \le \operatorname{cap}_\Omega(z, \varepsilon)$이다.
4. (가운데의 원판) $0 < \varepsilon < R$이고 $\Omega = B(z, R)$이면
   $$
   \operatorname{cap}_\Omega(z, \varepsilon) = \frac{2\pi}{\ln(R/\varepsilon)}
   $$
   이고, $e_\varepsilon$은 $x$에서의 값이 $\dfrac{\ln(R/\max\{\lVert x - z \rVert, \varepsilon\})}{\ln(R/\varepsilon)}$인 함수가 주는 원소이다.
5. (두 원판 사이의 영역) $0 < \varepsilon < R_1$이고 $B(z, R_1) \subseteq \Omega \subseteq B(z, R_2)$이면
   $$
   \begin{aligned}
   \frac{2\pi}{\ln(R_2/\varepsilon)} &\le \operatorname{cap}_\Omega(z, \varepsilon) \\
   &\le \frac{2\pi}{\ln(R_1/\varepsilon)}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^2$ be bounded and open, $z \in \Omega$, $C(z, \varepsilon) \subseteq \Omega$, and $K_\varepsilon = \{v \in \mathbf{H}^1_0(\Omega) : \operatorname{res}_{B(z, \varepsilon)}v = J_{B(z, \varepsilon)}1\}$.

1. $K_\varepsilon$ is not empty and $\lVert \mathsf{D}v \rVert^2$ has exactly one minimizer $e_\varepsilon$ on $K_\varepsilon$; $e_\varepsilon = v - P_\varepsilon v$ for every $v \in K_\varepsilon$.

The **capacity** of $C(z, \varepsilon)$ in $\Omega$ is $\operatorname{cap}_\Omega(z, \varepsilon) = \lVert \mathsf{D}e_\varepsilon \rVert^2$.

2. If $C(z, \rho_0) \subseteq \Omega$, there is $A \ge 0$ with $\frac{2\pi}{L_\varepsilon} \le \operatorname{cap}_\Omega(z, \varepsilon) \le \frac{2\pi}{L_\varepsilon} + A\varepsilon^2$ for all $0 < \varepsilon \le \rho_0/8$. Hence, as $\varepsilon \to 0^+$, $\operatorname{cap}_\Omega(z, \varepsilon) \to 0$ and $\operatorname{cap}_\Omega(z, \varepsilon)\ln(1/\varepsilon) \to 2\pi$.
3. The capacity does not decrease when $\varepsilon$ increases, and does not increase when $\Omega$ is replaced by a larger bounded open set $\Omega'$.
4. If $\Omega = B(z, R)$ and $0 < \varepsilon < R$, then $\operatorname{cap}_\Omega(z, \varepsilon) = 2\pi/\ln(R/\varepsilon)$ and $e_\varepsilon$ is given by the function $\ln(R/\max\{\lVert x - z \rVert, \varepsilon\})/\ln(R/\varepsilon)$.
5. If $0 < \varepsilon < R_1$ and $B(z, R_1) \subseteq \Omega \subseteq B(z, R_2)$, then $\frac{2\pi}{\ln(R_2/\varepsilon)} \le \operatorname{cap}_\Omega(z, \varepsilon) \le \frac{2\pi}{\ln(R_1/\varepsilon)}$.
:::

## 직관

테두리를 높이 $0$에 고정한 막에서 작은 원판을 높이 $1$까지 들어 올린다고 합시다. 그때 드는 에너지를 재는 수가 용량입니다. 이름은 전기에서 왔습니다. 안쪽 원판을 전위 $1$, 바깥 테두리를 전위 $0$으로 두었을 때 모이는 전하의 양이 이 수에 비례합니다.

원판이 작을수록 들어 올리기 쉽고, 반지름이 $0$으로 가면 용량도 $0$으로 갑니다. 이 사실이 평면에서 점이 아무 구실도 하지 못하는 까닭입니다. 그런데 $0$으로 가는 속도는 아주 느립니다. $R = 1$일 때 가운데 원판의 반지름을 $10^{-3}$에서 $10^{-6}$으로 줄여도 용량은 약 $0.91$에서 약 $0.45$로 절반이 될 뿐입니다. 디리클레 구멍의 크기를 재는 함수가 넓이가 아니라 $1/\ln(1/\varepsilon)$인 것은, 그 함수가 용량을 $2\pi$로 나눈 것과 거의 같기 때문입니다.

## 증명

:::idea
구멍 위에서 $1$인 원소들은 $W_\varepsilon$의 원소만큼만 다르므로, 에너지가 가장 작은 것은 사영이 없애는 부분입니다. 아래쪽 부등식은 로그 윤곽 함수와의 내적이 늘 $2\pi$라는 것과 코시–슈바르츠 부등식에서, 위쪽은 앞 항목의 전개에서 나옵니다.
:::

:::hint
$v \in K_\varepsilon$이면 $m_\varepsilon(v) = 2\pi$입니다. 이것을 $a(J_\Omega g_\varepsilon, v)$로 적어 보세요.
:::

:::hint
(4)에서는 진술에 적힌 함수가 주는 원소가 $K_\varepsilon$에 들고 $W_\varepsilon$의 모든 원소와 직교하는지만 보면 됩니다.
:::

:::proof
디리클레 조건을 준 구멍의 설정에서 $\rho_0 = \varepsilon$으로 잡으면 $C(z, \varepsilon) \subseteq \Omega$인 모든 $\varepsilon$에서 $W_\varepsilon$과 $P_\varepsilon$을 쓸 수 있다. 에너지 노름은 $\lVert \mathsf{D}v \rVert$이다.

**1의 증명.** $C(z, \varepsilon)$은 $\Omega$에 포함되는 콤팩트 집합이므로 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 $C(z, \varepsilon)$에서 $1$이고 $\Omega$에 포함되는 어떤 콤팩트 집합 밖에서 $0$인 매끄러운 함수가 있다. 그 함수가 주는 원소는 $K_\varepsilon$에 든다. $v_0 \in K_\varepsilon$을 하나 잡고 $e = v_0 - P_\varepsilon v_0$이라 하자. $P_\varepsilon v_0 \in W_\varepsilon$이므로 $e \in K_\varepsilon$이다. $v \in K_\varepsilon$이면 $v - v_0 \in W_\varepsilon$이므로 [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (2)의 (iv)에 의해 $v - P_\varepsilon v = e$이고, 그 (ii)에 의해
$$
\lVert \mathsf{D}v \rVert^2 = \lVert \mathsf{D}(P_\varepsilon v) \rVert^2 + \lVert \mathsf{D}e \rVert^2
$$
이다. 이것은 $\lVert \mathsf{D}e \rVert^2$ 이상이고, 같은 것은 정확히 $P_\varepsilon v = 0$, 곧 $v = e$일 때이다.

**2의 증명.** $g_\varepsilon$, $m_\varepsilon$, $\eta$는 로그 윤곽 함수와 로뱅 상수의 것이다. $B(z, \varepsilon)$에서 $e_\varepsilon$은 값이 $1$인 상수함수로 주어지므로 [[circle-mean-functional|작은 원 위의 적분이 정하는 범함수]]의 (3)에 의해 $m_\varepsilon(e_\varepsilon) = 2\pi$이다. 로그 윤곽 함수와 로뱅 상수의 (1), (2)와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
4\pi^2 &= a(J_\Omega g_\varepsilon, e_\varepsilon)^2 \\
&\le 2\pi L_\varepsilon\,\lVert \mathsf{D}e_\varepsilon \rVert^2
\end{aligned}
$$
이고 $L_\varepsilon > 0$이므로 왼쪽 부등식을 얻는다. $w = J_\Omega\eta$는 $\mathbf{H}^1_0(\Omega)$의 원소이고 $B(z, \rho_0)$에서 매끄러운 함수 $\eta$로 주어지며 $\eta(z) = 1$이다. $C(z, \rho_0/2)$에서 $\eta = 1$이므로 $w \in K_\varepsilon$이고 (1)에 의해 $e_\varepsilon = w - P_\varepsilon w$이다. [[part-removed-by-a-dirichlet-hole|디리클레 구멍이 없애는 부분]]의 (2)를 $w' = w$로 쓰면 $A = A_{w,w}$로 오른쪽 부등식을 얻는다.

[[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)와 (5)에 의해 $\varepsilon \to 0^+$일 때 $L_\varepsilon$은 $\infty$로 발산하고, $\varepsilon^2\ln\frac{1}{\varepsilon}$은 $0$으로, $\frac{1}{L_\varepsilon}\ln\frac{1}{\varepsilon} = 1 - \frac{\kappa_z}{L_\varepsilon}$는 $1$로 수렴한다. 두 극한은 여기서 나온다.

**3의 증명.** $\varepsilon_1 \le \varepsilon_2$이면 $K_{\varepsilon_2} \subseteq K_{\varepsilon_1}$이므로 첫 부등식이 성립한다. $e_\varepsilon$이 $\Omega$의 것이면 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $\operatorname{ext}_{\Omega'}e_\varepsilon$은 $\mathbf{H}^1_0(\Omega')$의 원소이고 $B(z, \varepsilon)$에서 $1$로 주어지며 에너지가 같다. 따라서 $\Omega'$의 용량은 이 에너지 이하이다.

**4의 증명.** $\Lambda = \ln(R/\varepsilon) > 0$이라 하고 진술의 함수를 $C(z, R)$에서 생각해 $\omega$라 하자. $\omega$는 연속이고 $\lVert x - z \rVert = R$에서 $0$이며, $S = \{x : \lVert x - z \rVert = \varepsilon\}$ 밖에서 연속미분가능하고 편도함수가 유계이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)와 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)에 의해 $J_\Omega\omega \in \mathbf{H}^1_0(\Omega)$이고 그 약한 도함수는 $\partial_j\omega$가 준다. $B(z, \varepsilon)$에서 $\omega = 1$이므로 $J_\Omega\omega \in K_\varepsilon$이다.

$E = \Omega - C(z, \varepsilon)$이라 하자. $E$에서 $\omega$는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 조화이고, $\operatorname{res}_E(J_\Omega\omega) \in \mathbf{H}^1(E)$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)와 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)에 의해 모든 $\psi \in \mathbf{H}^1_0(E)$에서 $\langle \mathsf{D}\psi, \mathsf{D}(\operatorname{res}_EJ_\Omega\omega) \rangle = 0$이다. 디리클레 조건을 준 구멍의 (1)에 의해 $W_\varepsilon$의 원소는 $\operatorname{ext}_\Omega\psi$ 꼴이고
$$
\begin{aligned}
&a(\operatorname{ext}_\Omega\psi, J_\Omega\omega) \\
&\quad = \langle \mathsf{D}\psi, \operatorname{res}_E\mathsf{D}(J_\Omega\omega) \rangle = 0
\end{aligned}
$$
이다. 마지막 등식에서는 제한이 약한 도함수와 순서를 바꿀 수 있다는 것([[weak-derivative|약한 도함수]]의 (5)의 (i))을 썼다. 따라서 $P_\varepsilon(J_\Omega\omega) = 0$이고 (1)에 의해 $e_\varepsilon = J_\Omega\omega$이다. $B(z, \varepsilon)$에서 기울기는 $0$이고 $E$에서 $\lVert \operatorname{grad} \omega(x) \rVert = \frac{1}{\Lambda\lVert x - z \rVert}$이므로 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해
$$
\begin{aligned}
\lVert \mathsf{D}e_\varepsilon \rVert^2 &= \frac{2\pi}{\Lambda^2}\int_\varepsilon^R \rho \cdot \frac{1}{\rho^2}\,d\rho \\
&= \frac{2\pi}{\Lambda}
\end{aligned}
$$
이다.

**5의 증명.** (3)의 둘째 부등식과 (4)에서 나온다.
:::

## 예시와 반례

:::example[가운데가 아닌 원판]
단위원판의 $z = (\frac{1}{2}, 0)$에서는 로그 윤곽 함수와 로뱅 상수의 (6)에 의해 $\kappa_z = \ln\frac{3}{4}$이므로 용량의 첫 항은 $\frac{2\pi}{\ln(3/(4\varepsilon))}$입니다. $\varepsilon = 10^{-3}$이면 약 $0.949$이고, 같은 크기의 원판이 가운데에 있을 때의 약 $0.910$보다 큽니다. 단위원판에서는 구멍이 테두리에 가까울수록 첫 항이 커집니다. (5)로는 $B(z, \frac{1}{2}) \subseteq \Omega \subseteq B(z, \frac{3}{2})$에서 약 $0.859$와 약 $1.011$ 사이라는 것만 압니다.
:::

:::counterexample[점의 용량]
반지름이 $0$인 원판, 곧 점 $z$의 둘레에서 $1$인 원소들의 에너지를 생각하면 그 하한은 (2)에 의해 $0$입니다. 그러나 $0$은 어떤 원소도 갖지 못하는 값입니다. 에너지가 $0$인 $\mathbf{H}^1_0(\Omega)$의 원소는 $0$뿐이기 때문입니다. "점을 높이 $1$에 고정한 막"은 이 모형에 없습니다. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]가 만드는 봉우리의 에너지도 $2\pi/\ln(1/\delta)$입니다.
:::

## 확인 질문

:::check[구멍 위에서 1이 아니라 상수 c이면 가장 작은 에너지는 얼마인가?]
$c^2\operatorname{cap}_\Omega(z, \varepsilon)$입니다. $c \ne 0$이면 $v$가 그런 원소인 것과 $v/c \in K_\varepsilon$인 것이 같고, $c = 0$이면 $v = 0$이 에너지 $0$을 줍니다. 구멍이 없애는 에너지의 첫 항이 $w(z)^2$에 비례하는 까닭이 이것입니다.
:::

:::check[영역이 연결이 아니면 용량은 어떻게 되는가?]
$\Omega$의 부분 가운데 $z$가 든 연결된 조각만 셈에 들어옵니다. 다른 조각에서는 $0$으로 두는 것이 에너지를 가장 작게 하기 때문입니다. (2)도 그대로 성립하고 로뱅 상수도 그 조각의 것과 같습니다.
:::
