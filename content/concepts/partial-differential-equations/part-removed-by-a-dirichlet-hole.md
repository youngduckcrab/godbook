---
title: 디리클레 구멍이 없애는 부분
title_en: The Part Removed by a Dirichlet Hole
aliases: [구멍이 없애는 부분의 전개, 디리클레 구멍의 에너지 내적, part removed by a Dirichlet hole]
kind: theorem
field: partial-differential-equations
msc: ["35B25", "35J25", "49Q12"]
level: undergrad
summary: "구멍 둘레에서 두 번 연속미분가능한 함수로 주어지는 원소에서 디리클레 구멍이 없애는 부분은, 중심에서의 값에 비례하는 로그 윤곽 함수와 에너지 노름이 ε의 상수배 이하인 나머지의 합이다. 두 원소에서 없어지는 부분의 에너지 내적은 2π에 두 값의 곱을 곱하고 ln(1/ε)과 로뱅 상수의 합으로 나눈 것과, ε²의 상수배 이하인 오차의 합이다."
requires: [hole-with-dirichlet-condition, circle-mean-functional, logarithmic-profile, second-partial-derivatives, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, sobolev-space-h1-zero, smooth-bump-functions, vector-fields-and-forms, hessian-matrix, operator-norm, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, operator-norm-properties, cauchy-schwarz-inequality, mean-value-inequality, weak-derivatives-of-classical-functions, area-of-a-disc, weak-problem-on-a-closed-subspace, second-order-taylor-theorem-in-rn, poincare-friedrichs-inequality, radial-dirichlet-hole, integral-in-spherical-coordinates]
proof: full
sources:
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "식 (6)–(8) (p.2–3), Proposition 1.5 와 1.6 (p.4), Theorem 1.13 (p.6)"
    checked: original
    note: "출처의 u-용량은 이 항목의 에너지 내적에서 두 원소가 같은 경우이다. 출처는 u가 그 점에서 0이 아니면 첫 항이 2πu²/|log ε|이고, 점에서 처음으로 0이 아닌 차수가 k ≥ 1이면 2kπβ²ε^{2k}임을 적는다(Theorem 1.13 의 u는 고유함수이다). 이 항목은 서로 다른 두 원소의 내적을 다루고, 로뱅 상수까지 넣어 오차를 ε²의 상수배로 누르며 상수를 적는다. Theorem 1.13 은 구멍을 x₁² + x₂² ≤ ε으로 적었으나 결과의 식은 반지름이 ε인 원판의 것이다."
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "Theorem 5.3 과 그 증명의 식 (5.17) (p.11)"
    checked: original
    note: "출처는 구멍이 해에 주는 변화를 기본해의 배수와 구멍 둘레의 값의 어긋남을 메우는 항으로 나눈다. 이 항목의 로그 윤곽 함수와 나머지가 그 둘에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$과 내적 $a$, 부분공간 $W_\varepsilon$, 에너지 사영 $P_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 설정을 따른다. $m_\varepsilon$은 [[circle-mean-functional|작은 원 위의 적분이 정하는 범함수]]의 것이고, $\eta$, 보정 함수 $H$, 로뱅 상수 $\kappa_z$, 로그 윤곽 함수 $g_\varepsilon$, $L_\varepsilon = \ln\frac{1}{\varepsilon} + \kappa_z$는 [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 것이다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $\operatorname{Hess}$는 [[hessian-matrix|헤세 행렬]], $\lVert \operatorname{Hess} w_0(x) \rVert_{\mathrm{op}}$은 이 행렬이 정하는 선형사상의 [[operator-norm|연산자 노름]]이다.

$w \in \mathbf{H}^1_0(\Omega)$가 **$z$의 둘레에서 매끈하다**는 것은, 두 번 연속미분가능한 함수 $w_0 : B(z, \rho_0) \to \mathbb{R}$가 있어 $\operatorname{res}_{B(z, \rho_0)}w = J_{B(z, \rho_0)}w_0$이라는 뜻이라 하자. 이런 $w_0$은 하나뿐이고, $w(z) = w_0(z)$로 쓴다. 이 말은 이 단원에서만 쓴다.

**상수.** $D = C(z, \rho_0/4)$라 하자. $z$의 둘레에서 매끈한 $w$에 대하여
$$
\begin{aligned}
G_w &= \max_{x \in D}\lVert \operatorname{grad} w_0(x) \rVert \\
&\quad + \frac{|w(z)|}{\ln 2}\max_{x \in D}\lVert \operatorname{grad} H(x) \rVert, \\
M_w &= \max_{x \in D}\lVert \operatorname{Hess} w_0(x) \rVert_{\mathrm{op}} \\
&\quad + \frac{|w(z)|}{\ln 2}\max_{x \in D}\lVert \operatorname{Hess} H(x) \rVert_{\mathrm{op}}
\end{aligned}
$$
로 둔다. $\zeta$를 $C((0, 0), 1)$과 $B((0, 0), 2)$의 [[smooth-bump-functions|범프 함수]], $b$를 $\lVert \operatorname{grad} \zeta(x) \rVert$의 최댓값이라 하고 $A_w = 2\sqrt{\pi}\,(1 + 2b)\,G_w$로 둔다. 이 수들은 $\varepsilon$에 따르지 않는다.

$w, w' \in \mathbf{H}^1_0(\Omega)$가 $z$의 둘레에서 매끈하고 $0 < \varepsilon \le \rho_0/8$이라 하자.

1. (없어지는 부분의 모양) $\tau_\varepsilon \in \mathbf{H}^1_0(\Omega)$가 있어
   $$
   \begin{gathered}
   w - P_\varepsilon w = \frac{w(z)}{L_\varepsilon}J_\Omega g_\varepsilon + \tau_\varepsilon, \\
   \lVert \mathsf{D}\tau_\varepsilon \rVert \le A_w\varepsilon
   \end{gathered}
   $$
   이다.
2. (에너지 내적)
   $$
   \begin{aligned}
   &\Bigl| a(w - P_\varepsilon w,\, w' - P_\varepsilon w') \\
   &\qquad - \frac{2\pi w(z)w'(z)}{L_\varepsilon} \Bigr| \\
   &\quad \le A_{w,w'}\,\varepsilon^2
   \end{aligned}
   $$
   이다. 여기서
   $$
   \begin{aligned}
   A_{w,w'} &= A_wA_{w'} \\
   &\quad + \frac{\pi}{\ln 2}\bigl( |w(z)|M_{w'} \\
   &\qquad\qquad + |w'(z)|M_w \bigr)
   \end{aligned}
   $$
   이다.
3. ($\mathbf{L}^2$의 크기) $c_g$가 로그 윤곽 함수와 로뱅 상수의 (3)의 오른쪽 수이고, $d > 0$과 실수 $\alpha$와 $j \in \{1, 2\}$가 $\Omega$의 모든 점에서 $\alpha < x_j < \alpha + d$를 만족하면
   $$
   \lVert w - P_\varepsilon w \rVert \le \frac{c_g|w(z)|}{L_\varepsilon} + \frac{d}{\pi}A_w\varepsilon
   $$
   이다.
:::

:::english
In the setting of a hole with a Dirichlet condition, say that $w \in \mathbf{H}^1_0(\Omega)$ is **smooth near $z$** if $w$ is given on $B(z, \rho_0)$ by a twice continuously differentiable function $w_0$; write $w(z) = w_0(z)$. Let $D = C(z, \rho_0/4)$ and
$$
\begin{aligned}
G_w &= \max_D\lVert \operatorname{grad} w_0 \rVert \\
&\quad + \frac{|w(z)|}{\ln 2}\max_D\lVert \operatorname{grad} H \rVert, \\
M_w &= \max_D\lVert \operatorname{Hess} w_0 \rVert_{\mathrm{op}} \\
&\quad + \frac{|w(z)|}{\ln 2}\max_D\lVert \operatorname{Hess} H \rVert_{\mathrm{op}},
\end{aligned}
$$
and $A_w = 2\sqrt{\pi}\,(1 + 2b)\,G_w$, where $b$ is the maximum of $\lVert \operatorname{grad} \zeta \rVert$ for a bump function $\zeta$ of $C((0, 0), 1)$ and $B((0, 0), 2)$. Let $w, w'$ be smooth near $z$ and $0 < \varepsilon \le \rho_0/8$.

1. There is $\tau_\varepsilon \in \mathbf{H}^1_0(\Omega)$ with $w - P_\varepsilon w = \frac{w(z)}{L_\varepsilon}J_\Omega g_\varepsilon + \tau_\varepsilon$ and $\lVert \mathsf{D}\tau_\varepsilon \rVert \le A_w\varepsilon$.
2. We have
   $$
   \begin{aligned}
   &\Bigl| a(w - P_\varepsilon w, w' - P_\varepsilon w') \\
   &\qquad - \frac{2\pi w(z)w'(z)}{L_\varepsilon} \Bigr| \\
   &\quad \le A_{w,w'}\,\varepsilon^2,
   \end{aligned}
   $$
   where $A_{w,w'} = A_wA_{w'} + \frac{\pi}{\ln 2}(|w(z)|M_{w'} + |w'(z)|M_w)$.
3. If $c_g$ is the right-hand side of the $\mathbf{L}^2$ bound for the logarithmic profile and $\alpha < x_j < \alpha + d$ on $\Omega$ for some $j$, then $\lVert w - P_\varepsilon w \rVert \le \frac{c_g|w(z)|}{L_\varepsilon} + \frac{d}{\pi}A_w\varepsilon$.
:::

## 직관

구멍을 내면 $w$는 구멍 위에서 $0$이 되어야 합니다. 없어지는 부분 $w - P_\varepsilon w$는 구멍 위에서 $w$와 같고, 구멍 밖에서는 둘레를 가장 적은 에너지로 잇는 모양입니다. 구멍이 작으면 구멍 위의 $w$는 거의 상수 $w(z)$입니다. 구멍 위를 상수 높이로 들어 올린 막은 거의 로그 윤곽 함수의 상수배이므로, 없어지는 부분의 첫 항은 $g_\varepsilon$의 상수배입니다. 구멍 위에서 $g_\varepsilon$의 값은 거의 $L_\varepsilon$이므로 $w(z)/L_\varepsilon$을 곱하면 됩니다.

남은 어긋남은 구멍 위에서 크기가 $\varepsilon$쯤입니다. 이것을 반지름 $2\varepsilon$ 안에서 잘라 없애는 데 드는 기울기는 $\varepsilon$에 상관없는 크기이고, 그 기울기가 있는 곳의 넓이는 $4\pi\varepsilon^2$입니다. 그래서 에너지는 $\varepsilon^2$의 상수배를 넘지 않습니다. $w(z) \ne 0$이면 로그가 만드는 첫 항은 $1/L_\varepsilon$의 상수배여서, 구멍이 작을 때 이보다 훨씬 큽니다.

## 증명

:::idea
구멍 위에서 $w$와 같은 원소 $\frac{w(z)}{L_\varepsilon}g_\varepsilon + \zeta_\varepsilon\beta$를 만듭니다. $\beta$는 $z$에서 $0$인 나머지이고 $\zeta_\varepsilon$은 반지름 $2\varepsilon$에서 잘라내는 함수입니다. 구멍 위에서 같은 두 원소는 없어지는 부분도 같고, $P_\varepsilon(J_\Omega g_\varepsilon) = 0$이므로 첫 항은 그대로 남습니다.
:::

:::hint
(2)의 엇갈린 항 $a(J_\Omega g_\varepsilon, \tau_\varepsilon')$을 노름의 곱으로 누르면 $\varepsilon\sqrt{L_\varepsilon}$의 크기밖에 얻지 못합니다. 로그 윤곽 함수의 (1)로 원 위의 적분으로 바꾸세요.
:::

:::hint
$\beta(z) = 0$이면 $\beta(z + \varepsilon\,y(\theta))$의 일차항은 $\theta$로 적분하면 사라집니다.
:::

:::proof
$w_0$이 하나뿐인 것은 열린집합의 𝐋² 공간의 (2)의 (iii)에서 나온다. $D$는 콤팩트이고([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)) $w_0$은 $B(z, \rho_0)$에서, $H$는 $\Omega$에서 두 번 연속미분가능하다. $\lVert \operatorname{Hess} w_0(x) \rVert_{\mathrm{op}}$과 $\lVert \operatorname{Hess} H(x) \rVert_{\mathrm{op}}$도 연속이다([[hessian-matrix|헤세 행렬]]의 (3)의 (ii), [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (ii)). 따라서 진술의 최댓값이 있다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). $\zeta$는 $C((0, 0), 2)$ 밖에서 $0$이므로 $b$도 있다. 로그 윤곽 함수와 로뱅 상수의 (2)에 의해 $L_\varepsilon > \ln 2$이다.

**1의 증명.** $B(z, \rho_0)$에서
$$
\beta = w_0 - \frac{w(z)}{L_\varepsilon}\Bigl( \ln\frac{1}{\varepsilon} + H \Bigr)
$$
라 하자. $\beta$는 두 번 연속미분가능하고, $\ln\frac{1}{\varepsilon} + H(z) = L_\varepsilon$이므로 $\beta(z) = 0$이다. $L_\varepsilon > \ln 2$이므로 $D$에서
$$
\begin{aligned}
\lVert \operatorname{grad} \beta \rVert &\le G_w, \\
\lVert \operatorname{Hess} \beta \rVert_{\mathrm{op}} &\le M_w
\end{aligned}
$$
이다. $2\varepsilon \le \rho_0/4$이므로 $C(z, 2\varepsilon) \subseteq D$이고, [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $C(z, 2\varepsilon)$에서 $|\beta(x)| \le G_w\lVert x - z \rVert \le 2\varepsilon G_w$이다.

$\zeta_\varepsilon(x) = \zeta(\varepsilon^{-1}(x - z))$라 하자. $\zeta_\varepsilon$은 $C(z, \varepsilon)$에서 $1$이고 $B(z, 2\varepsilon)$ 밖에서 $0$이며 $0 \le \zeta_\varepsilon \le 1$, $\lVert \operatorname{grad} \zeta_\varepsilon \rVert \le b/\varepsilon$이다. $B(z, \rho_0)$에서 $\zeta_\varepsilon\beta$이고 그 밖에서 $0$인 함수를 $\gamma_\varepsilon : \Omega \to \mathbb{R}$라 하면 $\gamma_\varepsilon \in C_c^1(\Omega)$이고
$$
\begin{aligned}
\lVert \operatorname{grad} \gamma_\varepsilon \rVert &\le \zeta_\varepsilon\lVert \operatorname{grad} \beta \rVert \\
&\quad + |\beta|\,\lVert \operatorname{grad} \zeta_\varepsilon \rVert \\
&\le G_w + 2\varepsilon G_w \cdot \frac{b}{\varepsilon} \\
&= (1 + 2b)G_w
\end{aligned}
$$
이다. $\gamma_\varepsilon$의 기울기는 $C(z, 2\varepsilon)$ 밖에서 $0$이고 이 원판의 넓이는 $4\pi\varepsilon^2$이므로([[area-of-a-disc|원판의 넓이]]의 (1)), [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해
$$
\begin{aligned}
\lVert \mathsf{D}(J_\Omega\gamma_\varepsilon) \rVert &\le (4\pi\varepsilon^2)^{1/2}(1 + 2b)G_w \\
&= A_w\varepsilon
\end{aligned}
$$
이다.

$Y = \frac{w(z)}{L_\varepsilon}J_\Omega g_\varepsilon + J_\Omega\gamma_\varepsilon \in \mathbf{H}^1_0(\Omega)$라 하자. $B(z, \varepsilon)$에서 $g_\varepsilon = \ln\frac{1}{\varepsilon} + H$이고 $\gamma_\varepsilon = \beta$이므로 $\operatorname{res}_{B(z, \varepsilon)}Y = \operatorname{res}_{B(z, \varepsilon)}w$이다. 곧 $Y - w \in W_\varepsilon$이므로 [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (2)의 (iv)에 의해 $w - P_\varepsilon w = Y - P_\varepsilon Y$이다. $P_\varepsilon(J_\Omega g_\varepsilon) = 0$이므로
$$
\tau_\varepsilon = J_\Omega\gamma_\varepsilon - P_\varepsilon(J_\Omega\gamma_\varepsilon)
$$
로 두면 첫 등식이 성립한다. 같은 항목의 (2)의 (ii)의 제곱의 합의 등식에 의해 $\lVert \mathsf{D}\tau_\varepsilon \rVert \le \lVert \mathsf{D}(J_\Omega\gamma_\varepsilon) \rVert \le A_w\varepsilon$이다.

**2의 증명.** $w'$에 대하여 같은 방법으로 만든 것을 $\beta'$, $\gamma_\varepsilon'$, $\tau_\varepsilon'$이라 하자. (1)에 의해 에너지 내적은 네 항의 합이다.
$$
\begin{aligned}
&a(w - P_\varepsilon w, w' - P_\varepsilon w') \\
&= \frac{w(z)w'(z)}{L_\varepsilon^2}\lVert \mathsf{D}(J_\Omega g_\varepsilon) \rVert^2 \\
&\quad + \frac{w(z)}{L_\varepsilon}a(J_\Omega g_\varepsilon, \tau_\varepsilon') \\
&\quad + \frac{w'(z)}{L_\varepsilon}a(J_\Omega g_\varepsilon, \tau_\varepsilon) \\
&\quad + a(\tau_\varepsilon, \tau_\varepsilon')
\end{aligned}
$$
로그 윤곽 함수와 로뱅 상수의 (2)에 의해 첫 항은 $2\pi w(z)w'(z)/L_\varepsilon$이다. 넷째 항의 절댓값은 $A_wA_{w'}\varepsilon^2$ 이하이다.

둘째 항을 보자. 같은 항목의 (1)에 의해 $a(J_\Omega g_\varepsilon, \cdot) = m_\varepsilon$이고 이것은 $W_\varepsilon$에서 $0$이므로
$$
\begin{aligned}
a(J_\Omega g_\varepsilon, \tau_\varepsilon') &= m_\varepsilon(J_\Omega\gamma_\varepsilon') \\
&= \int_0^{2\pi} \beta'(z + \varepsilon\,y(\theta))\,d\theta
\end{aligned}
$$
이다($y(\theta) = (\cos\theta, \sin\theta)$). 마지막 등식은 $B(z, \varepsilon)$에서 $\gamma_\varepsilon' = \beta'$이므로 작은 원 위의 적분이 정하는 범함수의 (3)에서 나온다. $\beta'(z) = 0$이므로 [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (1)에 의해 $\theta$마다
$$
\begin{aligned}
&\bigl| \beta'(z + \varepsilon\,y(\theta)) \\
&\qquad - \varepsilon\langle \operatorname{grad} \beta'(z), y(\theta) \rangle \bigr| \\
&\quad \le \tfrac{1}{2}M_{w'}\varepsilon^2
\end{aligned}
$$
이다(헤세 행렬의 (3)의 (i)). $\int_0^{2\pi} \langle \operatorname{grad} \beta'(z), y(\theta) \rangle\,d\theta = 0$이므로 $|a(J_\Omega g_\varepsilon, \tau_\varepsilon')| \le \pi M_{w'}\varepsilon^2$이고, 둘째 항의 절댓값은 $\frac{\pi}{\ln 2}|w(z)|M_{w'}\varepsilon^2$ 이하이다. 셋째 항은 $w$와 $w'$을 바꾼 것이다. 모두 더하면 (2)이다.

**3의 증명.** (1)과 로그 윤곽 함수와 로뱅 상수의 (3)에 의해 $\lVert w - P_\varepsilon w \rVert \le \frac{|w(z)|}{L_\varepsilon}c_g + \lVert \tau_\varepsilon \rVert$이다. $\tau_\varepsilon \in \mathbf{H}^1_0(\Omega)$이므로 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $\lVert \tau_\varepsilon \rVert \le \frac{d}{\pi}\lVert \mathsf{D}\tau_\varepsilon \rVert \le \frac{d}{\pi}A_w\varepsilon$이다.
:::

## 예시와 반례

:::example[원판의 가운데에서 견주기]
$\Omega = B((0, 0), R)$, $z = (0, 0)$이고 $w = w'$이 $\frac{R^2 - \lVert x \rVert^2}{4}$이 주는 원소이면 $\kappa_z = \ln R$입니다. [[radial-dirichlet-hole|동심원 디리클레 구멍]]의 (2)를 $\Lambda = \ln(R/\varepsilon)$으로 적으면
$$
\begin{aligned}
&\lVert \mathsf{D}(w - P_\varepsilon w) \rVert^2 = \frac{\pi R^4}{8\Lambda} \\
&\quad - \frac{\pi\varepsilon^2(2R^2 - \varepsilon^2)}{8\Lambda} + \frac{\pi\varepsilon^4}{8}
\end{aligned}
$$
입니다. 첫 항이 $2\pi w(z)^2/L_\varepsilon$이고, 나머지는 $\varepsilon^2$의 상수배로 눌립니다.
:::

:::example[가운데에서 0인 원소]
단위원판에서 $w = w'$이 $x_1(1 - \lVert x \rVert^2)$이 주는 원소이고 $z = (0, 0)$이라 합시다. $w(z) = 0$이므로 로그의 항은 없습니다. $r = \lVert x \rVert$로 쓰면 없어지는 부분은 구멍 안에서 $w$이고, 구멍 밖에서는 $\varepsilon^2\bigl( \frac{1}{r} - r \bigr)\frac{x_1}{r}$입니다. 이 함수는 구멍 밖에서 조화이고 $r = 1$에서 $0$이며 $r = \varepsilon$에서 $w$와 같기 때문입니다. 에너지를 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)로 셈하면 구멍 안에서 $\pi(\varepsilon^2 - 2\varepsilon^4 + \frac{5}{3}\varepsilon^6)$, 구멍 밖에서 $\pi(\varepsilon^2 - \varepsilon^6)$이므로
$$
\begin{aligned}
&\lVert \mathsf{D}(w - P_\varepsilon w) \rVert^2 \\
&\quad = \pi\Bigl( 2\varepsilon^2 - 2\varepsilon^4 + \tfrac{2}{3}\varepsilon^6 \Bigr)
\end{aligned}
$$
입니다. 이 예에서 (2)의 오차는 실제로 $\varepsilon^2$의 크기입니다. 첫 항 $2\pi\varepsilon^2$은 구멍의 넓이에 $z$에서의 기울기의 제곱을 곱한 것의 두 배입니다.
:::

:::counterexample[반지름이 2인 원판에서 로뱅 상수를 빼고 적은 식]
(2)에서 $L_\varepsilon$을 $\ln\frac{1}{\varepsilon}$로 바꾸면 오차가 $\varepsilon^2$의 상수배로 눌리지 않을 수 있습니다. 첫 예에서 $R = 2$이면 두 분수의 차는 $\frac{1}{\ln(1/\varepsilon)} - \frac{1}{\ln(2/\varepsilon)} = \frac{\ln 2}{\ln(1/\varepsilon)\ln(2/\varepsilon)}$의 상수배이고, 이것은 $\varepsilon^2$으로 나누면 한없이 커집니다. $\varepsilon = 10^{-3}$에서도 $\ln(1/\varepsilon)$과 $\ln(2/\varepsilon)$은 약 $6.91$과 $7.60$으로 십 퍼센트쯤 다릅니다. 로뱅 상수가 $0$이거나 $w(z)w'(z) = 0$이면 바꾸어도 차이가 없습니다.
:::

## 확인 질문

:::check[w가 구멍 둘레에서 두 번 연속미분가능하다는 가정은 어디에 쓰였는가?]
한 번 미분가능한 것과 기울기가 유계인 것은 (1)에서 $\beta$의 크기를 $2\varepsilon G_w$로 누르는 데 쓰였습니다. 두 번째 미분은 (2)의 엇갈린 항에서 원 위의 적분이 $\varepsilon^2$의 상수배임을 보이는 데 쓰였습니다. $w(z)$라는 값이 뜻을 가지려면 적어도 $z$ 둘레에서 연속함수로 주어져야 합니다.
:::

:::check[구멍 위에서 w가 정확히 상수 c이면 τ_ε = 0인가?]
그렇지는 않습니다. 이때 $\beta = c - \frac{c}{L_\varepsilon}(\ln\frac{1}{\varepsilon} + H)= \frac{c}{L_\varepsilon}(H(z) - H)$이고, $c \ne 0$이고 $H$가 구멍 위에서 상수가 아니면 $\beta$가 $0$이 아닌 곳이 있어 나머지가 남습니다. 원판의 가운데처럼 $H$가 구멍 둘레에서 상수이면 $\beta = 0$이고 $\tau_\varepsilon = 0$입니다.
:::
