---
title: 로그 윤곽 함수와 로뱅 상수
title_en: The Logarithmic Profile and the Robin Constant
aliases: [로그 윤곽 함수, 로뱅 상수, 점의 로뱅 상수, 디리클레 구멍의 로그 윤곽, logarithmic profile, Robin constant]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "31A15", "35B25"]
level: undergrad
summary: "구멍 밖에서는 로그에 조화인 보정을 더한 모양이고 경계에서 0인 함수를 만든다. 이것은 구멍에서 0인 모든 원소와 직교하고, 작은 원 위의 적분을 에너지 내적으로 나타내며, 그 에너지는 2π에 ln(1/ε)과 로뱅 상수의 합을 곱한 것이다. 로뱅 상수는 영역과 점만으로 정해지고, 원판에서는 식으로 적힌다."
requires: [hole-with-dirichlet-condition, circle-mean-functional, natural-logarithm, l2-space-of-an-open-set, sobolev-space-h1-zero, weak-solution-of-the-dirichlet-problem, harmonic-function-in-rn, smooth-bump-functions, vector-fields-and-forms, weak-solutions-near-smooth-data, vanishing-boundary-values-criterion, divergence-theorem-on-familiar-regions, weak-problem-on-a-closed-subspace, limits-of-exponential-logarithm-and-powers, integral-in-spherical-coordinates, zero-extension-and-zero-on-a-ball, green-function-of-a-disc, classical-and-weak-solutions, cauchy-schwarz-inequality, radial-dirichlet-hole, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "식 (5.12)의 앞뒤 문단과 Lemma 5.2 (pp.10–11), Theorem 5.3 (p.11)"
    checked: original
    note: "출처는 구멍이 해에 주는 변화의 첫 항이 라플라시안의 기본해, 곧 로그라는 것과 그 기본해의 제곱적분이 구멍의 크기에 상관없이 눌린다는 것을 적는다. 이 항목은 로그에 영역의 경계조건을 맞추는 보정을 더해 에너지를 정확히 셈한다."
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "식 (31) 앞의 문단 (p.13)"
    checked: original
    note: "출처의 반지름만의 함수 log(r/R)/log(δ/R)는 원판의 가운데에서 이 항목의 윤곽 함수를 그 에너지의 2π분의 일로 나눈 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$과 내적 $a$, 에너지 사영 $P_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 설정을 따르고, 범함수 $m_\varepsilon$과 $y(\theta) = (\cos\theta, \sin\theta)$는 [[circle-mean-functional|작은 원 위의 적분이 정하는 범함수]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**보정 함수.** $\eta : \mathbb{R}^2 \to [0, 1]$을 $C(z, \rho_0/2)$와 $B(z, \rho_0)$의 [[smooth-bump-functions|범프 함수]]라 하자. $x \in \mathbb{R}^2 - \{z\}$에서
$$
N(x) = -\eta(x)\ln\lVert x - z \rVert
$$
로 둔다. $0 < \lVert x - z \rVert < \rho_0/2$이면 $\operatorname{lap} N(x) = 0$이므로, $x \ne z$에서 $r_0(x) = \operatorname{lap} N(x)$이고 $r_0(z) = 0$인 함수 $r_0$은 매끄럽고 $B(z, \rho_0)$ 밖에서 $0$이다. $-\operatorname{lap} H = J_\Omega r_0$의 디리클레 문제의 약한 해를 주는 두 번 연속미분가능한 함수를 $H : \Omega \to \mathbb{R}$라 하자. 그런 함수는 [[weak-solutions-near-smooth-data|오른쪽 변이 매끄러운 곳의 약한 해]]의 (2)에 의해 정확히 하나 있고, $B(z, \rho_0/2)$에서 조화이다.

**로뱅 상수와 로그 윤곽 함수.** $\kappa_z = H(z)$를 $\Omega$의 $z$에서의 **로뱅 상수**(Robin constant)라 한다. $0 < \varepsilon \le \rho_0/4$일 때 $x \in \Omega$에서
$$
\begin{aligned}
g_\varepsilon(x) &= -\eta(x)\ln\max\{\lVert x - z \rVert, \varepsilon\} \\
&\quad + H(x)
\end{aligned}
$$
로 정한 $g_\varepsilon$을 **로그 윤곽 함수**(logarithmic profile)라 하고
$$
L_\varepsilon = \ln\frac{1}{\varepsilon} + \kappa_z
$$
로 쓴다. 로뱅 경계조건의 고윳값과는 다른 말이다.

1. (직교) $g_\varepsilon$은 연속이고 $J_\Omega g_\varepsilon \in \mathbf{H}^1_0(\Omega)$이며, 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   a(J_\Omega g_\varepsilon, v) = m_\varepsilon(v)
   $$
   이다. 따라서 $P_\varepsilon(J_\Omega g_\varepsilon) = 0$이다.
2. (에너지) $C(z, \varepsilon)$에서 $g_\varepsilon = \ln\frac{1}{\varepsilon} + H$이고
   $$
   \lVert \mathsf{D}(J_\Omega g_\varepsilon) \rVert^2 = m_\varepsilon(J_\Omega g_\varepsilon) = 2\pi L_\varepsilon
   $$
   이며 $L_\varepsilon > 0$이다. $0 < \varepsilon \le \rho_0/8$이면 $L_\varepsilon > \ln 2$이다.
3. ($\mathbf{L}^2$의 크기) $0 < \varepsilon \le \rho_0/4$인 모든 $\varepsilon$에서
   $$
   \begin{aligned}
   \lVert J_\Omega g_\varepsilon \rVert &\le \bigl( 8\pi(\rho_0^3 + 2\rho_0) \bigr)^{1/2} \\
   &\quad + \lVert J_\Omega H \rVert
   \end{aligned}
   $$
   이다. 오른쪽은 $\varepsilon$에 따르지 않는다.
4. (고른 것에 따르지 않는다) $g_\varepsilon$과 $\kappa_z$는 $\rho_0$을 어떻게 잡아도 같다. $\kappa_z$는 $\Omega$와 $z$만으로 정해진다.
5. (영역이 커질 때) $\Omega'$이 $\Omega \subseteq \Omega'$인 $\mathbb{R}^2$의 유계 열린집합이고 $\kappa_z'$이 $\Omega'$의 $z$에서의 로뱅 상수이면 $\kappa_z \le \kappa_z'$이다.
6. (원판) $\Omega = B(p, R)$($p \in \mathbb{R}^2$, $R > 0$)이면
   $$
   \kappa_z = \ln\frac{R^2 - \lVert z - p \rVert^2}{R}
   $$
   이다. 특히 $z = p$이면 $\kappa_z = \ln R$이고, 단위원판 $B((0, 0), 1)$에서는 $\kappa_z = \ln(1 - \lVert z \rVert^2)$이다.
:::

:::english
In the setting of a hole with a Dirichlet condition, let $\eta$ be a bump function for $C(z, \rho_0/2)$ and $B(z, \rho_0)$, $N(x) = -\eta(x)\ln\lVert x - z \rVert$ for $x \ne z$, and $r_0 = \operatorname{lap} N$ for $x \ne z$, $r_0(z) = 0$; $r_0$ is smooth and vanishes outside $B(z, \rho_0)$. Let $H : \Omega \to \mathbb{R}$ be the twice continuously differentiable function that gives the weak solution of the Dirichlet problem for $-\operatorname{lap} H = J_\Omega r_0$; it is harmonic in $B(z, \rho_0/2)$. The **Robin constant** is $\kappa_z = H(z)$. For $0 < \varepsilon \le \rho_0/4$ the **logarithmic profile** is $g_\varepsilon(x) = -\eta(x)\ln\max\{\lVert x - z \rVert, \varepsilon\} + H(x)$, and $L_\varepsilon = \ln(1/\varepsilon) + \kappa_z$.

1. $g_\varepsilon$ is continuous, $J_\Omega g_\varepsilon \in \mathbf{H}^1_0(\Omega)$ and $a(J_\Omega g_\varepsilon, v) = m_\varepsilon(v)$ for all $v \in \mathbf{H}^1_0(\Omega)$. Hence $P_\varepsilon(J_\Omega g_\varepsilon) = 0$.
2. On $C(z, \varepsilon)$ we have $g_\varepsilon = \ln(1/\varepsilon) + H$, and $\lVert \mathsf{D}(J_\Omega g_\varepsilon) \rVert^2 = m_\varepsilon(J_\Omega g_\varepsilon) = 2\pi L_\varepsilon$ with $L_\varepsilon > 0$. If $\varepsilon \le \rho_0/8$, then $L_\varepsilon > \ln 2$.
3. $\lVert J_\Omega g_\varepsilon \rVert \le (8\pi(\rho_0^3 + 2\rho_0))^{1/2} + \lVert J_\Omega H \rVert$ for all $0 < \varepsilon \le \rho_0/4$.
4. $g_\varepsilon$ and $\kappa_z$ do not depend on the choice of $\rho_0$; $\kappa_z$ is determined by $\Omega$ and $z$.
5. If $\Omega \subseteq \Omega'$ with $\Omega'$ bounded and open and $\kappa_z'$ is the Robin constant of $\Omega'$ at $z$, then $\kappa_z \le \kappa_z'$.
6. If $\Omega = B(p, R)$, then $\kappa_z = \ln\frac{R^2 - \lVert z - p \rVert^2}{R}$. In particular $\kappa_z = \ln R$ for $z = p$, and $\kappa_z = \ln(1 - \lVert z \rVert^2)$ in the unit disc.
:::

## 직관

막의 한 점 둘레를 아주 작은 원판 모양으로 들어 올리면, 막은 그 둘레에서 로그 모양으로 가라앉습니다. 평면에서 반지름만의 조화함수는 상수와 로그의 일차결합뿐이기 때문입니다. 그러나 로그만으로는 테두리에서 높이가 $0$이 되지 않습니다. $H$는 그 어긋남을 메우는 보정입니다. 구멍의 둘레에서 $H$는 매끄러우므로 구멍이 작으면 상수 $H(z)$처럼 보입니다. 이 상수가 로뱅 상수입니다.

로뱅 상수는 길이의 로그처럼 읽을 수 있습니다. (6)에서 가운데에 구멍이 있으면 $\kappa_z = \ln R$이고 $L_\varepsilon = \ln(R/\varepsilon)$입니다. 일반 영역에서도 $e^{\kappa_z}$은 $z$에서 본 영역의 크기 구실을 합니다. (5)와 (6)을 함께 쓰면, $B(z, R_1) \subseteq \Omega \subseteq B(z, R_2)$일 때 $\ln R_1 \le \kappa_z \le \ln R_2$입니다. 원판에서는 $z$가 테두리에 가까워지면 (6)의 식에 따라 이 크기가 $0$으로 갑니다.

## 증명

:::idea
시험함수 $\varphi$에 대하여 $\langle \operatorname{grad} g_\varepsilon, \operatorname{grad} \varphi \rangle$의 적분을 두 원 사이에서 부분적분합니다. 바깥 원에서는 항이 없고, 안쪽 원에서 $\varphi$의 적분이 남으며, 안에 남은 $-\langle r_0, \varphi \rangle$는 $H$가 지웁니다. (1)은 $g_\varepsilon$을 범함수 $m_\varepsilon$만으로 정해 주므로 (4)도 여기서 나옵니다.
:::

:::hint
$\max\{\lVert x - z \rVert, \varepsilon\}$은 $C(z, \varepsilon)$에서 상수이므로 그 위의 기울기는 $0$입니다. $\varepsilon \le \lVert x - z \rVert \le \rho_0$인 점에서만 적분하면 됩니다.
:::

:::hint
(5)에서는 $\Omega$의 윤곽 함수를 $\Omega'$까지 $0$으로 늘여 $\Omega'$의 등식 (1)에 넣고 코시–슈바르츠 부등식을 쓰세요.
:::

:::proof
정의가 뜻을 갖는 것부터 확인한다. $N$은 $\mathbb{R}^2 - \{z\}$에서 매끄럽고, $\eta = 1$인 $0 < \lVert x - z \rVert < \rho_0/2$에서는 $-\ln\lVert x - z \rVert$이므로 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 조화이다. 따라서 $r_0$은 매끄럽고 $C(z, \rho_0)$ 밖에서 $0$이며, $r_0 \in C_c^\infty(\Omega)$이다. 특히 $r_0 \in \mathcal{R}^2(\Omega)$이므로 오른쪽 변이 매끄러운 곳의 약한 해의 (2)를 $V = \Omega$로 쓸 수 있고, $\Omega$의 모든 점에서 $-\operatorname{lap} H = r_0$이다. 이것은 $B(z, \rho_0/2)$에서 $0$이므로 $H$는 거기서 조화이다. 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a(J_\Omega H, v) = \langle J_\Omega r_0, v \rangle$이다.

아래에서 $0 < \varepsilon \le \rho_0/4$이고 $N_\varepsilon(x) = -\eta(x)\ln\max\{\lVert x - z \rVert, \varepsilon\}$이라 하자.

**1의 증명.** $N_\varepsilon$은 연속이고 $C(z, \rho_0)$ 밖에서 $0$이다. $\lVert x - z \rVert < \varepsilon$에서는 $\eta = 1$이므로 상수이고, $\lVert x - z \rVert > \varepsilon$에서는 $N$과 같으며 편도함수가 유계이다($\varepsilon \le \lVert x - z \rVert \le \rho_0$인 콤팩트 집합에서 연속이고 그 밖에서는 $0$이다). [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (4)에 의해 $J_\Omega N_\varepsilon \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_j(J_\Omega N_\varepsilon) = J_\Omega(\partial_jN_\varepsilon)$이다.

$\varphi \in C_c^1(\Omega)$라 하고 $K = \{x : \varepsilon \le \lVert x - z \rVert \le \rho_0\}$이라 하자. $\partial_jN_\varepsilon$은 $K$ 밖에서 $0$이므로
$$
\begin{aligned}
&a(J_\Omega N_\varepsilon, J_\Omega\varphi) \\
&\quad = \int_K \langle \operatorname{grad} N, \operatorname{grad} \varphi \rangle
\end{aligned}
$$
이다. $\varphi\operatorname{grad} N$은 $\Omega - \{z\}$에서 연속미분가능하고 그 발산은 $\varphi\operatorname{lap} N + \langle \operatorname{grad} \varphi, \operatorname{grad} N \rangle$이다. $K \subseteq \Omega - \{z\}$이므로 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (iii)과 (i)을 쓸 수 있다. $N$은 $B(z, \rho_0)$ 밖에서 $0$이므로 $\lVert x - z \rVert > \rho_0$에서 $\operatorname{grad} N = 0$이고, 연속이므로 $\lVert x - z \rVert = \rho_0$에서도 $0$이다. $\lVert x - z \rVert = \varepsilon$에서는 $\operatorname{grad} N(z + \varepsilon\,y(\theta)) = -\varepsilon^{-1}y(\theta)$이다. 따라서
$$
\begin{aligned}
&\int_K \operatorname{div}(\varphi\operatorname{grad} N) \\
&= -\varepsilon\int_0^{2\pi} \varphi(z + \varepsilon\,y(\theta)) \\
&\qquad \cdot (-\varepsilon^{-1})\,d\theta \\
&= \int_0^{2\pi} \varphi(z + \varepsilon\,y(\theta))\,d\theta \\
&= m_\varepsilon(J_\Omega\varphi)
\end{aligned}
$$
이다. 마지막 등식은 작은 원 위의 적분이 정하는 범함수의 (3)이다. $r_0$은 $K$ 밖에서 $0$이므로 $\int_K \varphi\operatorname{lap} N = \langle J_\Omega r_0, J_\Omega\varphi \rangle$이고
$$
\begin{aligned}
&a(J_\Omega N_\varepsilon, J_\Omega\varphi) \\
&\quad = m_\varepsilon(J_\Omega\varphi) - \langle J_\Omega r_0, J_\Omega\varphi \rangle
\end{aligned}
$$
이다. $a(J_\Omega H, J_\Omega\varphi)$를 더하면 $a(J_\Omega g_\varepsilon, J_\Omega\varphi) = m_\varepsilon(J_\Omega\varphi)$이다. 양쪽은 $\mathbf{H}^1_0(\Omega)$에서 연속이고 $J_\Omega\varphi$ 전체는 조밀하므로([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (1)의 (i)) 모든 $v$에서 등식이 성립한다. $v \in W_\varepsilon$이면 $m_\varepsilon(v) = 0$이므로(작은 원 위의 적분이 정하는 범함수의 (2)) [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (2)의 (i)에 의해 $P_\varepsilon(J_\Omega g_\varepsilon) = 0$이다.

**2의 증명.** $C(z, \varepsilon)$에서 $\eta = 1$이고 최댓값은 $\varepsilon$이므로 $g_\varepsilon = -\ln\varepsilon + H$이다. 이것은 $C(z, \varepsilon)$을 포함하는 $B(z, \rho_0/2)$에서 조화인 함수 $\ln\frac{1}{\varepsilon} + H$를 제한한 것이므로, (1)에 $v = J_\Omega g_\varepsilon$을 넣고 작은 원 위의 적분이 정하는 범함수의 (3)을 쓰면
$$
\begin{aligned}
\lVert \mathsf{D}(J_\Omega g_\varepsilon) \rVert^2 &= m_\varepsilon(J_\Omega g_\varepsilon) \\
&= 2\pi\Bigl( \ln\frac{1}{\varepsilon} + H(z) \Bigr)
\end{aligned}
$$
이다. 따라서 $L_\varepsilon \ge 0$이다. $L_\varepsilon = 0$이면 $J_\Omega g_\varepsilon = 0$이고 (1)에 의해 모든 $v$에서 $m_\varepsilon(v) = 0$인데, $C(z, \rho_0/2)$에서 $\eta = 1$이므로 $m_\varepsilon(J_\Omega\eta) = 2\pi$이어서 모순이다. 그러므로 $L_\varepsilon > 0$이다. $\varepsilon \le \rho_0/8$이면
$$
\begin{aligned}
L_\varepsilon &= L_{\rho_0/4} + \ln\frac{\rho_0}{4\varepsilon} \\
&\ge L_{\rho_0/4} + \ln 2 > \ln 2
\end{aligned}
$$
이다.

**3의 증명.** [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (4)에 의해 모든 $t > 0$에서 $\ln t < 2t^{1/2}$이고 $-\ln t = \ln t^{-1} < 2t^{-1/2}$이므로
$$
\begin{aligned}
(\ln t)^2 &\le 4\bigl( t^{1/2} + t^{-1/2} \bigr)^2 \\
&\le 8(t + t^{-1})
\end{aligned}
$$
이다. $0 \le \eta \le 1$이므로 $t = \max\{\rho, \varepsilon\}$으로 두고 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)를 쓰면
$$
\begin{aligned}
&\lVert J_\Omega N_\varepsilon \rVert^2 \\
&\le 2\pi\int_0^{\rho_0} \rho\,(\ln\max\{\rho, \varepsilon\})^2\,d\rho \\
&\le 16\pi\int_0^{\rho_0} (\rho\rho_0 + 1)\,d\rho \\
&= 8\pi(\rho_0^3 + 2\rho_0)
\end{aligned}
$$
이다. 둘째 부등식에서는 $\max\{\rho, \varepsilon\} \le \rho_0$과 $\rho/\max\{\rho, \varepsilon\} \le 1$을 썼다. 삼각부등식으로 $\lVert J_\Omega H \rVert$를 더하면 된다.

**4의 증명.** $\rho_0$과 $\rho_0'$으로 만든 것을 각각 $g_\varepsilon$, $H$와 $g_\varepsilon'$, $H'$이라 하고 $0 < \varepsilon \le \frac{1}{4}\min\{\rho_0, \rho_0'\}$이라 하자. 범함수 $m_\varepsilon$의 정의에는 $\rho_0$이 들지 않는다. (1)에 의해 모든 $v$에서 $a(J_\Omega g_\varepsilon - J_\Omega g_\varepsilon', v) = 0$이므로 $J_\Omega g_\varepsilon = J_\Omega g_\varepsilon'$이고, 두 함수가 연속이므로 $g_\varepsilon = g_\varepsilon'$이다([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)). $z$에서의 값을 비교하면 $H(z) = H'(z)$이다.

**5의 증명.** (4)에 의해 두 영역에서 같은 $\rho_0$을 쓸 수 있다($C(z, \rho_0) \subseteq \Omega \subseteq \Omega'$). $\Omega'$의 내적, 범함수, 윤곽 함수, $L_\varepsilon$을 $a'$, $m_\varepsilon'$, $g_\varepsilon'$, $L_\varepsilon'$이라 하자. $v = \operatorname{ext}_{\Omega'}(J_\Omega g_\varepsilon)$이라 하면 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $v \in \mathbf{H}^1_0(\Omega')$이고 $\lVert \mathsf{D}v \rVert^2 = 2\pi L_\varepsilon$이다. $v$를 $B(z, \varepsilon)$으로 제한한 것은 $J_\Omega g_\varepsilon$을 제한한 것이므로 $m_\varepsilon'(v) = m_\varepsilon(J_\Omega g_\varepsilon) = 2\pi L_\varepsilon$이다. (1)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
(2\pi L_\varepsilon)^2 &= a'(J_{\Omega'}g_\varepsilon', v)^2 \\
&\le 2\pi L_\varepsilon' \cdot 2\pi L_\varepsilon
\end{aligned}
$$
이고 $L_\varepsilon > 0$이므로 $L_\varepsilon \le L_\varepsilon'$, 곧 $\kappa_z \le \kappa_z'$이다.

**6의 증명.** $\zeta = R^{-1}(z - p)$라 하면 $\lVert \zeta \rVert < 1$이다. [[green-function-of-a-disc|원판의 그린 함수]]의 $\beta_{\zeta, \xi} = 1 - 2\langle \zeta, \xi \rangle + \lVert \zeta \rVert^2\lVert \xi \rVert^2$과 (3)의 $k_\zeta$를 쓴다. $\xi = R^{-1}(x - p)$로 두고
$$
\begin{aligned}
h(x) &= \ln R - 2\pi k_\zeta(\xi) \\
&= \ln R + \tfrac{1}{2}\ln\beta_{\zeta, \xi}
\end{aligned}
$$
라 하자. $k_\zeta$는 $C((0, 0), 1)$을 포함하는 열린집합에서 조화이므로 $h$는 $C(p, R)$를 포함하는 열린집합에서 조화이다(ℝⁿ 의 조화함수의 (3)의 (ii)와 (i)). $\lVert x - p \rVert = R$이면 $\lVert \xi \rVert = 1$이므로 원판의 그린 함수의 (1)에 의해 $\beta_{\zeta, \xi} = \lVert \zeta - \xi \rVert^2 = R^{-2}\lVert x - z \rVert^2$이고
$$
h(x) = \ln\lVert x - z \rVert
$$
이다.

$C(p, R)$의 점 $x \ne z$에서 $H_1(x) = h(x) - (1 - \eta(x))\ln\lVert x - z \rVert$, $H_1(z) = h(z)$로 정한다. $C(z, \rho_0/2)$에서 $1 - \eta = 0$이므로 $H_1$은 $C(p, R)$에서 연속이고 $\Omega$에서 두 번 연속미분가능하다. $C(z, \rho_0) \subseteq B(p, R)$이므로 $\lVert x - p \rVert = R$인 점에서 $\eta = 0$이고 $H_1(x) = 0$이다. $x \ne z$인 $\Omega$의 점에서 $H_1 = h - \ln\lVert x - z \rVert - N$이고 앞의 두 항은 조화이므로 $-\operatorname{lap} H_1 = \operatorname{lap} N = r_0$이고, $z$에서도 양쪽이 $0$이다. $r_0 \in \mathcal{R}^2(\Omega)$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega H_1$은 $-\operatorname{lap} H = J_\Omega r_0$의 디리클레 문제의 약한 해이고, 유일성에 의해 $H = H_1$이다. 따라서
$$
\begin{aligned}
\kappa_z &= h(z) \\
&= \ln R + \tfrac{1}{2}\ln\beta_{\zeta, \zeta} \\
&= \ln R + \ln(1 - \lVert \zeta \rVert^2) \\
&= \ln\frac{R^2 - \lVert z - p \rVert^2}{R}
\end{aligned}
$$
이다. 여기서 $\beta_{\zeta, \zeta} = (1 - \lVert \zeta \rVert^2)^2$을 썼다.
:::

## 예시와 반례

:::example[원판의 가운데]
$\Omega = B(z, R)$이면 (6)의 증명에서 $\zeta = (0, 0)$이므로 $h = \ln R$이고, $\Omega$의 모든 점에서 $g_\varepsilon(x) = \ln\frac{R}{\max\{\lVert x - z \rVert, \varepsilon\}}$입니다. 구멍 밖에서 에너지를 직접 셈하면 $2\pi\int_\varepsilon^R \rho \cdot \rho^{-2}\,d\rho = 2\pi\ln(R/\varepsilon)$으로 (2)와 같습니다. [[radial-dirichlet-hole|동심원 디리클레 구멍]]에서 해에서 뺀 로그 함수가 구멍 밖에서 이것의 상수배입니다.
:::

:::example[테두리 가까이의 로뱅 상수]
단위원판에서 $\lVert z \rVert = 0.9$이면 $\kappa_z = \ln 0.19$로 약 $-1.66$입니다. 음수여도 괜찮습니다. 반지름이 $\varepsilon \le \rho_0/4 < 0.025$인 구멍에서는 $\ln(1/\varepsilon)$이 $3.68$보다 커서 $L_\varepsilon$은 양수입니다.
:::

:::counterexample[g_ε은 구멍 위에서 상수가 아니다]
구멍 안에서 $g_\varepsilon = \ln\frac{1}{\varepsilon} + H$이고, $H$는 상수가 아닐 수 있습니다. 단위원판의 $z = (\frac{1}{2}, 0)$에서는 (6)의 증명에 의해 구멍 둘레의 $H$가 $\frac{1}{2}\ln(1 - x_1 + \frac{1}{4}\lVert x \rVert^2)$이고, $z$에서의 기울기는 $(-\frac{2}{3}, 0)$입니다. 그래서 $g_\varepsilon$을 상수로 나누어도 구멍 위에서 정확히 $1$인 함수는 되지 않고, 다음 항목들에서 크기가 $\varepsilon$인 오차를 따로 다루어야 합니다.
:::

## 확인 질문

:::check[(1)의 등식은 ε이 작아질 때 무엇에 가까워지는가?]
$\varphi \in C_c^1(\Omega)$이면 오른쪽 $m_\varepsilon(J_\Omega\varphi)$는 $2\pi\varphi(z)$로 갑니다. 왼쪽의 $g_\varepsilon$은 $z$가 아닌 점마다 $N + H$의 값이 됩니다. 그러니 $\frac{1}{2\pi}(N + H)$는 한 점에 모인 하중에 대한 반응, 곧 $-\operatorname{lap}$에 맞춘 그린 함수의 구실을 합니다. 원판의 그린 함수는 부호가 반대입니다. 이 반응의 기울기의 크기는 $z$의 둘레에서 거의 $1/\lVert x - z \rVert$이고 그 제곱의 적분은 $\infty$입니다. 그래서 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (ii)를 $\Omega - \{z\}$에서 쓰면, $N + H$가 주는 원소는 $\mathbf{H}^1_0(\Omega)$에 들지 않습니다.
:::

:::check[원판에서 길이의 단위를 바꾸면 로뱅 상수는 어떻게 되는가?]
모든 길이를 $\lambda$배 하면 (6)에서 $\kappa_z$에 $\ln\lambda$가 더해집니다. 구멍의 반지름도 $\lambda$배가 되므로 $\ln\frac{1}{\varepsilon}$은 $\ln\lambda$만큼 줄고 $L_\varepsilon$은 그대로입니다. $\ln(1/\varepsilon)$의 값은 단위에 따라 달라지지만 $L_\varepsilon$은 그렇지 않습니다.
:::
