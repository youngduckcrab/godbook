---
title: 밖으로 나가는 부피 퍼텐셜
title_en: Outgoing Volume Potential
aliases: [헬름홀츠 방정식의 부피 퍼텐셜, 지연 퍼텐셜의 진폭, outgoing volume potential, Helmholtz volume potential]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35C15", "47B07"]
level: grad
summary: 공 안에 퍼져 있는 유계인 원천이 만드는 나가는 파동을 기본해의 적분으로 적는다. 이것이 방사하는 유일한 해라는 것, 먼 곳에서의 모양이 원천의 푸리에 변환이라는 것, 크기의 어림과 콤팩트성, 밖으로 아무것도 내보내지 않는 원천이 있다는 것을 증명한다.
requires: [complex-valued-integrals-over-open-sets, fundamental-solution-of-the-helmholtz-equation, hoelder-continuous-data-for-the-poisson-equation, radiation-condition, far-field-pattern, fourier-transform-on-rn, compact-operator, newtonian-potential-of-bounded-data, smooth-bump-functions, polar-coordinates-in-rn, parameter-integrals-over-open-sets, uniform-limit-of-continuous-maps, uniform-convergence-and-derivative, mollification-in-l2, analyticity-of-helmholtz-solutions, integral-on-an-open-set, helmholtz-representation-formula, radial-poisson-equation, stone-weierstrass-theorem, mean-value-property-for-the-helmholtz-equation]
proof: full
sources:
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "2절 식 (2.2)와 (2.4) p.3, 2.1절 식 (2.6) p.4"
    checked: original
    note: "평면에서 원천이 κ²q(y)u(y, d) 인 부피 퍼텐셜을 산란파로 쓰고 그 먼 곳에서의 모양을 exp(−iκx̂·y) 를 곱한 적분으로 적는다. 2.1절에서는 u 를 들어오는 평면파로 바꾼 (2.6)을 적고, 모든 방향에서 이 값을 아는 것은 q 의 푸리에 변환을 반지름이 2κ 인 원판에서 아는 것과 같다고 말한다. (1)의 (iii)의 푸리에 변환과 같은 발상이다. 이 항목은 3차원이고 원천이 주어진 함수이다. 증명은 이 사이트에서 썼다."
  - ref: mansuripur-scattering-tutorial
    loc: "9절 식 (98)–(100) p.23, 10절 식 (106)–(110) p.24"
    checked: original
    note: "3차원에서 오른쪽에 원천이 있는 헬름홀츠 방정식의 해를 exp(ikr)/r 을 곱한 부피 적분으로 적고, 관측점이 멀 때 exp(−ikx̂·y) 를 곱한 적분으로 바꾼다. 10절의 것이 스칼라 방정식이며 상수는 물리의 단위로 적혀 있다. (1)의 (iii)의 식과 같은 꼴이고, 출처는 적분의 미분가능성과 오차를 따지지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 3$이고 $\kappa$는 $\operatorname{Im}\kappa \ge 0$인 복소수, $R > 0$이며 $Q = B(0, R)$, $\overline{Q} = C(0, R)$이다. $f : Q \to \mathbb{C}$는 [[complex-valued-integrals-over-open-sets|상자마다 적분가능]]하고 실수 $M$이 $|f| \le M$을 만족한다. $\Phi_\kappa$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]이다. $x \in \mathbb{R}^3$에서
$$
\begin{aligned}
&\operatorname{VP}_\kappa f(x) \\
&\quad = \int_{Q - \{x\}}\Phi_\kappa(x - y)f(y)\,dy
\end{aligned}
$$
로 정하고 $f$의 **부피 퍼텐셜**(volume potential)이라 한다. 피적분함수는 절대적분가능하다. $\varphi$가 $C_c^m$에 든다는 것은 $\varphi : \mathbb{R}^3 \to \mathbb{C}$가 $m$번 연속미분가능하고 어떤 콤팩트 집합 밖에서 $0$이라는 뜻이고, 복소수 벡터 $a$, $b$에서 $a \cdot b = \sum_ja_jb_j$로 쓴다. 다음이 성립한다.

1. (**방정식**) $u = \operatorname{VP}_\kappa f$라 하자.
   - (i) $u$는 $\mathbb{R}^3$에서 연속미분가능하고
     $$
     \begin{aligned}
     &\partial_ju(x) \\
     &\ = \int_{Q - \{x\}}(\partial_j\Phi_\kappa)(x - y) \\
     &\qquad\qquad \cdot f(y)\,dy
     \end{aligned}
     $$
     이며, 모든 $\varphi \in C_c^1$에서
     $$
     \begin{aligned}
     &\int_{\mathbb{R}^3}\bigl(\operatorname{grad} u \cdot \operatorname{grad}\varphi \\
     &\qquad - \kappa^2u\varphi\bigr) \\
     &\quad = \int_Qf\varphi
     \end{aligned}
     $$
     이다.
   - (ii) $G \subseteq Q$가 열린집합이고 $f$의 실수부와 허수부가 $G$에서 [[hoelder-continuous-data-for-the-poisson-equation|국소적으로 횔더 연속]]이면 $u$는 $G$에서 두 번 연속미분가능하고 $-\operatorname{lap} u - \kappa^2u = f$이다. $\lVert x \rVert > R$에서는 $u$가 매끄럽고 $\operatorname{lap} u + \kappa^2u = 0$이다.
   - (iii) $\kappa = k > 0$이면 $u$는 [[radiation-condition|방사하는 해]]이고, 그 [[far-field-pattern|먼 곳에서의 모양]]은
     $$
     \begin{aligned}
     &A(\hat{x}) \\
     &\ = \frac{1}{4\pi}\int_Qe^{-ik\langle \hat{x}, y \rangle}f(y)\,dy
     \end{aligned}
     $$
     이다. $f$를 $Q$ 밖에서 $0$으로 늘린 함수의 [[fourier-transform-on-rn|푸리에 변환]]으로 쓰면 $A(\hat{x}) = \dfrac{1}{4\pi}\mathsf{F}f\Bigl(\dfrac{k\hat{x}}{2\pi}\Bigr)$이다.
   - (iv) $\kappa = k > 0$이고 $r > R$이면
     $$
     \begin{aligned}
     &\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
     &\quad = -\int_Q\operatorname{Im}(\overline{u}f)
     \end{aligned}
     $$
     이다.
2. (**유일성**) $\kappa = k > 0$이고 $R' \ge R$이라 하자. 연속함수 $v : \mathbb{R}^3 \to \mathbb{C}$가 모든 $\varphi \in C_c^2$에서
   $$
   \begin{aligned}
   &-\int_{\mathbb{R}^3}v\,(\operatorname{lap}\varphi + k^2\varphi) \\
   &\quad = \int_Qf\varphi
   \end{aligned}
   $$
   를 만족하고 $\lVert x \rVert > R'$에서 방사하는 해이면 $v = \operatorname{VP}_kf$이다. $\operatorname{VP}_kf$는 이 조건을 만족한다.
3. (**크기와 콤팩트성**)
   - (i) $x \in \mathbb{R}^3$에서 $|\operatorname{VP}_\kappa f(x)| \le \dfrac{R^2}{2}M$이다.
   - (ii) $C(\overline{Q}, \mathbb{C})$를 $\overline{Q}$ 위의 복소수값 연속함수 전체에 최대 노름을 준 공간이라 하고, $w : Q \to \mathbb{C}$가 유계이고 상자마다 적분가능하다고 하자. $g \in C(\overline{Q}, \mathbb{C})$를 $\operatorname{VP}_\kappa(wg)$의 $\overline{Q}$로의 제한으로 보내는 선형사상 $C(\overline{Q}, \mathbb{C}) \to C(\overline{Q}, \mathbb{C})$는 [[compact-operator|콤팩트 작용소]]이다.
4. (**내보내지 않는 원천**) $\kappa = k > 0$이다.
   - (i) $\varphi \in C_c^2$가 $Q$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이고 $f = -\operatorname{lap}\varphi - k^2\varphi$이면 $\operatorname{VP}_kf = \varphi$이고 $A = 0$이다. 따라서 $A$는 $f$를 정하지 않는다.
   - (ii) $F : [0, R] \to \mathbb{C}$가 연속이고 $f(y) = F(\lVert y \rVert)$이면 $A$는 상수
     $$
     A = \frac{1}{k}\int_0^RF(s)\,s\sin(ks)\,ds
     $$
     이고, $r = \lVert x \rVert \ge R$에서 $\operatorname{VP}_kf(x) = \dfrac{Ae^{ikr}}{r}$이다.
:::

:::english
Let $n = 3$, $\kappa$ a complex number with $\operatorname{Im}\kappa \ge 0$, $R > 0$, $Q = B(0, R)$, $\overline{Q} = C(0, R)$. Let $f : Q \to \mathbb{C}$ be integrable on every box with $|f| \le M$, and let $\Phi_\kappa$ be the fundamental solution of the Helmholtz equation. For $x \in \mathbb{R}^3$
$$
\begin{aligned}
&\operatorname{VP}_\kappa f(x) \\
&\quad = \int_{Q - \{x\}}\Phi_\kappa(x - y)f(y)\,dy
\end{aligned}
$$
is the **volume potential** of $f$; the integrand is absolutely integrable. $C_c^m$ is the set of $m$ times continuously differentiable $\varphi : \mathbb{R}^3 \to \mathbb{C}$ vanishing outside a compact set, and $a \cdot b = \sum_ja_jb_j$ for complex vectors.

1. (**Equation**) Let $u = \operatorname{VP}_\kappa f$.
   - (i) $u$ is continuously differentiable on $\mathbb{R}^3$,
     $$
     \begin{aligned}
     &\partial_ju(x) \\
     &\ = \int_{Q - \{x\}}(\partial_j\Phi_\kappa)(x - y) \\
     &\qquad\qquad \cdot f(y)\,dy,
     \end{aligned}
     $$
     and for all $\varphi \in C_c^1$
     $$
     \begin{aligned}
     &\int_{\mathbb{R}^3}\bigl(\operatorname{grad} u \cdot \operatorname{grad}\varphi \\
     &\qquad - \kappa^2u\varphi\bigr) \\
     &\quad = \int_Qf\varphi .
     \end{aligned}
     $$
   - (ii) If $G \subseteq Q$ is open and the real and imaginary parts of $f$ are locally Hölder continuous in $G$, then $u$ is twice continuously differentiable in $G$ and $-\operatorname{lap} u - \kappa^2u = f$ there. For $\lVert x \rVert > R$ the function $u$ is smooth and $\operatorname{lap} u + \kappa^2u = 0$.
   - (iii) If $\kappa = k > 0$, then $u$ is an outgoing solution with far field pattern
     $$
     \begin{aligned}
     &A(\hat{x}) \\
     &\ = \frac{1}{4\pi}\int_Qe^{-ik\langle \hat{x}, y \rangle}f(y)\,dy
     \end{aligned}.
     $$
     In terms of the Fourier transform of $f$ extended by $0$ outside $Q$, $A(\hat{x}) = \dfrac{1}{4\pi}\mathsf{F}f\Bigl(\dfrac{k\hat{x}}{2\pi}\Bigr)$.
   - (iv) If $\kappa = k > 0$ and $r > R$, then
     $$
     \begin{aligned}
     &\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
     &\quad = -\int_Q\operatorname{Im}(\overline{u}f) .
     \end{aligned}
     $$
2. (**Uniqueness**) Let $\kappa = k > 0$ and $R' \ge R$. If $v : \mathbb{R}^3 \to \mathbb{C}$ is continuous, satisfies
   $$
   \begin{aligned}
   &-\int_{\mathbb{R}^3}v\,(\operatorname{lap}\varphi + k^2\varphi) \\
   &\quad = \int_Qf\varphi
   \end{aligned}
   $$
   for all $\varphi \in C_c^2$ and is an outgoing solution for $\lVert x \rVert > R'$, then $v = \operatorname{VP}_kf$. The function $\operatorname{VP}_kf$ has these properties.
3. (**Size and compactness**)
   - (i) $|\operatorname{VP}_\kappa f(x)| \le \dfrac{R^2}{2}M$ for $x \in \mathbb{R}^3$.
   - (ii) Let $C(\overline{Q}, \mathbb{C})$ be the space of continuous complex functions on $\overline{Q}$ with the maximum norm and let $w : Q \to \mathbb{C}$ be bounded and integrable on every box. The linear map of $C(\overline{Q}, \mathbb{C})$ into itself taking $g$ to the restriction of $\operatorname{VP}_\kappa(wg)$ to $\overline{Q}$ is a **compact operator**.
4. (**Sources that send nothing out**) Let $\kappa = k > 0$.
   - (i) If $\varphi \in C_c^2$ vanishes outside a compact subset of $Q$ and $f = -\operatorname{lap}\varphi - k^2\varphi$, then $\operatorname{VP}_kf = \varphi$ and $A = 0$. Hence $A$ does not determine $f$.
   - (ii) If $F : [0, R] \to \mathbb{C}$ is continuous and $f(y) = F(\lVert y \rVert)$, then $A$ is the constant
     $$
     A = \frac{1}{k}\int_0^RF(s)\,s\sin(ks)\,ds,
     $$
     and $\operatorname{VP}_kf(x) = \dfrac{Ae^{ikr}}{r}$ for $r = \lVert x \rVert \ge R$.
:::

## 직관

연못에 돌을 하나 던지면 둥근 물결이 하나 생깁니다. 여러 곳에서 물을 흔들면 물결들이 겹칩니다. 방정식이 선형이므로 겹친 결과는 점마다의 물결을 더한 것입니다. 원천이 공간에 연속으로 퍼져 있으면 더하기가 적분이 되고, 그것이 $\operatorname{VP}_\kappa f$입니다. 점마다 나가는 파동을 골랐으므로 합도 나가는 파동입니다.

원천 안에서는 기본해의 특이점 $\frac{1}{\lVert x - y \rVert}$을 지나야 하므로 미분이 까다롭습니다. 그러나 이 특이점은 라플라시안의 기본해가 가진 것과 같습니다. 둘의 차이는 유계이고 훨씬 부드러워서, 어려운 부분은 [[newtonian-potential-of-bounded-data|뉴턴 퍼텐셜]]에서 이미 끝난 일입니다.

먼 곳에서의 모양이 원천의 푸리에 변환이라는 (1)의 (iii)은 산란으로 물체의 속을 들여다보는 일의 바탕입니다. 방향 $\hat{x}$를 바꾸어 가며 재면 반지름이 $\frac{k}{2\pi}$인 구면 위에서 푸리에 변환을 읽는 셈입니다. 진동수를 높이면 구면이 커지고 더 잔 무늬가 보입니다.

그러나 구면 위의 값만으로는 원천을 모두 알 수 없습니다. (4)는 안에서는 떨고 있는데 밖으로는 아무것도 나오지 않는 원천을 만듭니다. 안쪽에서 나온 파동과 겉에서 나온 파동이 밖에서 꼭 지워지도록 짠 것입니다.

## 증명

:::idea
기본해를 $-\mathfrak{v}$와 덜 특이한 나머지로 나누어 앞은 뉴턴 퍼텐셜에 맡기고, 뒤는 원점 둘레를 매끄럽게 잘라 낸 핵의 극한으로 두 번 미분한다. 유일성은 매끄럽게 한 차이가 공간 전체의 방사하는 해라는 데서 나온다.
:::

:::hint
$\Phi_\kappa - \Phi_0$의 이계 편도함수는 $\lVert z \rVert^{-1}$의 상수배와 상수의 합 이하이므로 적분가능하다.
:::

:::hint
약한 식만 아는 연속함수는 $\varrho_\varepsilon$으로 매끄럽게 하면 진짜 해가 된다.
:::

:::proof
**준비.** $\operatorname{Im}\kappa \ge 0$이므로 $|\Phi_\kappa(z)| \le \frac{1}{4\pi\lVert z \rVert}$이다. $\sigma : \mathbb{R} \to [0, 1]$은 매끄럽고 $t \le 1$에서 $0$, $t \ge 2$에서 $1$인 함수이다([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (3)). 적분이 유한하다는 것과 그 값은 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)의 (i)로 본다. 특히 $\int_{\{0 < \lVert z \rVert < \rho\}}\frac{dz}{4\pi\lVert z \rVert} = \frac{\rho^2}{2}$이다.

**(1)의 (i)과 (ii).** $\mathfrak{v}$를 라플라시안의 기본해, $\operatorname{New}$를 유계인 자료의 뉴턴 퍼텐셜이라 하고 실수부와 허수부로 나누어 $\operatorname{New} f$를 정한다. $\Phi_0 = -\mathfrak{v}$이므로 $g = \Phi_\kappa - \Phi_0$으로 두면
$$
\begin{aligned}
&\operatorname{VP}_\kappa f = -\operatorname{New} f + W, \\
&W(x) = \int_{Q - \{x\}}g(x - y)f(y)\,dy
\end{aligned}
$$
이다. 기본해의 (4)에 의해, $|\kappa|$로 정해지는 $C$가 있어 $0 < \lVert z \rVert \le 1$에서 $|g|$와 $|\partial_ig|$는 $C$ 이하, $|\partial_i\partial_jg|$는 $C\lVert z \rVert^{-1}$ 이하이다. $0 < \varepsilon \le \frac{1}{2}$에서 $g_\varepsilon(z) = \sigma(\lVert z \rVert/\varepsilon)g(z)$, $g_\varepsilon(0) = 0$으로 두면 $g_\varepsilon$은 $\mathbb{R}^3$에서 매끄럽다. $\lVert z \rVert \ge 2\varepsilon$에서 $g_\varepsilon = g$이고, $0 < \lVert z \rVert < 2\varepsilon$에서는 $\sigma(\lVert z \rVert/\varepsilon)$의 일계와 이계 편도함수가 $\varepsilon^{-1}$과 $\varepsilon^{-2}$의 상수배 이하이므로
$$
\begin{aligned}
|\partial_ig_\varepsilon| &\le C_1\varepsilon^{-1}, \\
|\partial_i\partial_jg_\varepsilon| &\le C_1\bigl(\varepsilon^{-2} + \lVert z \rVert^{-1}\bigr)
\end{aligned}
$$
이다. $W_\varepsilon(x) = \int_Qg_\varepsilon(x - y)f(y)\,dy$로 두자. $x$가 유계인 집합에서 움직일 때 피적분함수와 그 편도함수는 유계이므로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해(복소수값의 것은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (iv)) $W_\varepsilon$은 매끄럽고 적분 안에서 미분할 수 있다. $\partial^\alpha$가 차수 $2$ 이하의 편미분이면
$$
\begin{aligned}
&\Bigl|\partial^\alpha W_\varepsilon(x) \\
&\quad - \int_{Q - \{x\}}(\partial^\alpha g)(x - y)f(y)\,dy\Bigr| \\
&\ \le M\int_{\{0 < \lVert z \rVert < 2\varepsilon\}}|\partial^\alpha(g_\varepsilon - g)|
\end{aligned}
$$
이고, 오른쪽은 $\varepsilon$의 상수배 이하이다. 곧 $W_\varepsilon$과 차수 $2$ 이하의 편도함수는 $\mathbb{R}^3$에서 고르게 수렴한다. [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)와, 좌표축에 나란한 선분 위에서 쓴 [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (4)에 의해 $W$는 두 번 연속미분가능하고 적분 안에서 미분할 수 있다. $z \ne 0$에서 $\operatorname{lap} g = -\kappa^2\Phi_\kappa$이므로
$$
\operatorname{lap} W = -\kappa^2\operatorname{VP}_\kappa f
$$
이다. 유계인 자료의 뉴턴 퍼텐셜의 (1)과 합치면 $u$는 연속미분가능하고 $\partial_ju$의 식이 나온다.

$\varphi \in C_c^2$이면 유계인 자료의 뉴턴 퍼텐셜의 (6)과 경계의 항이 없는 부분적분(복소수값 함수의 열린집합 위의 적분의 (5))에서
$$
\begin{aligned}
&\int_{\mathbb{R}^3}\operatorname{grad} u \cdot \operatorname{grad}\varphi \\
&\ = \int_Qf\varphi - \int_{\mathbb{R}^3}\varphi\operatorname{lap} W \\
&\ = \int_Qf\varphi + \kappa^2\int_{\mathbb{R}^3}u\varphi
\end{aligned}
$$
이다. $\varphi \in C_c^1$이면 $\varphi^{[\varepsilon]}(x) = \int\varrho_\varepsilon(z)\varphi(x - z)\,dz$로 매끄럽게 한다. $\varrho_\varepsilon$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 핵이다. $\varphi^{[\varepsilon]} \in C_c^2$이고 $\partial_j\varphi^{[\varepsilon]} = (\partial_j\varphi)^{[\varepsilon]}$이며, $\varphi$와 $\partial_j\varphi$는 고르게 연속이므로 $\varphi^{[\varepsilon]}$과 그 일계 편도함수는 $\varphi$의 것으로 고르게 수렴하고 $\varepsilon \le 1$이면 모두 한 콤팩트 집합 밖에서 $0$이다. $\varphi^{[\varepsilon]}$의 식에서 극한을 잡으면 된다.

(ii) $G$의 점마다 $f$의 실수부와 허수부가 횔더 연속인 공이 있으므로, [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (1)에 의해 $\operatorname{New} f$는 $G$에서 두 번 연속미분가능하고 $\operatorname{lap}\operatorname{New} f = f$이다. 따라서 $G$에서
$$
\operatorname{lap} u = -f - \kappa^2u
$$
이다. $\lVert x \rVert > R$에서는 유계인 자료의 뉴턴 퍼텐셜의 (3)에 의해 $\operatorname{New} f$가 조화이므로 $\operatorname{lap} u = -\kappa^2u$이고, [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (1)에 의해 $u$는 매끄럽다.

**(1)의 (iii).** $\lVert y \rVert \le R$, $r = \lVert x \rVert \ge 2R$에서 기본해의 (5)의 (ii)를 $u$와 $\partial_ju$의 식에 넣고 $f$를 곱해 적분하면
$$
\begin{aligned}
u(x) &= \frac{e^{ikr}}{r}A(\hat{x}) + O(r^{-2}), \\
\partial_ju(x) &= ik\hat{x}_j\frac{e^{ikr}}{r}A(\hat{x}) + O(r^{-2})
\end{aligned}
$$
이다. $A$는 진술의 적분이고 $O$의 상수는 방향과 상관없다. $\hat{x}_j$를 곱해 더하면 $\partial_ru - iku = O(r^{-2})$이므로 방사 조건의 (1)에 의해 $u$는 방사하는 해이고, 먼 곳에서의 모양은 하나뿐이므로 $A$이다. $f$는 유계이고 $Q$는 조르당 가측이므로 $f$는 $Q$에서 리만 적분가능하고, $0$으로 늘린 함수도 모든 상자에서 리만 적분가능하며 $\mathbb{R}^3$에서 절대적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (8)). $\xi = \frac{k\hat{x}}{2\pi}$이면 $2\pi\langle y, \xi \rangle = k\langle \hat{x}, y \rangle$이다.

**(1)의 (iv).** $R < s_1 < s_2$라 하고 $\eta : [0, \infty) \to [0, 1]$이 매끄럽고 $s \le s_1$에서 $1$, $s \ge s_2$에서 $0$이라 하자. $\varphi(x) = \eta(\lVert x \rVert)\overline{u(x)}$는 $C_c^1$에 든다. (i)의 식에 넣고 허수부를 잡으면, $\eta\lVert \operatorname{grad} u \rVert^2$과 $k^2\eta|u|^2$의 적분은 실수이므로
$$
\begin{aligned}
&\int_{\mathbb{R}^3}\eta'(\lVert x \rVert)\operatorname{Im}(\overline{u}\,\partial_ru)\,dx \\
&\quad = \int_Q\operatorname{Im}(\overline{u}f)
\end{aligned}
$$
이다. $\lVert x \rVert > R$에서 구면 위의 유량은 반지름과 상관없는 수 $F$이므로(방사 조건의 (4)의 (i)) 극좌표 적분의 (1)에 의해 왼쪽은 $F\int_{s_1}^{s_2}\eta'(s)\,ds = -F$이다.

**(2).** $\operatorname{VP}_kf$가 조건을 만족한다는 것은 (1)의 (i)에서 한 번 더 부분적분하고 (iii)을 쓰면 나온다. $v$가 조건을 만족하면 $w = v - \operatorname{VP}_kf$는 연속이고 모든 $\varphi \in C_c^2$에서 $\int w(\operatorname{lap}\varphi + k^2\varphi) = 0$이며, 방사하는 두 해의 차이므로 $\lVert x \rVert > R'$에서 방사한다. $w^{[\varepsilon]}(x) = \int\varrho_\varepsilon(x - y)w(y)\,dy$로 두자. 𝐋² 의 원소를 매끄럽게 하기의 (4)에 의해 $w^{[\varepsilon]}$은 매끄럽고, 열린집합 위의 매개변수 적분의 (3)에 의해 적분 안에서 미분할 수 있으므로
$$
\begin{aligned}
&(\operatorname{lap} w^{[\varepsilon]} + k^2w^{[\varepsilon]})(x) \\
&\ = \int_{\mathbb{R}^3}\bigl(\operatorname{lap}\psi + k^2\psi\bigr)(y)\,w(y)\,dy \\
&\ = 0
\end{aligned}
$$
이다. 여기서 $\psi(y) = \varrho_\varepsilon(x - y)$는 $C_c^2$에 든다. 𝐋² 의 원소를 매끄럽게 하기의 (4)의 (i)에 의해, $\varepsilon = \frac{1}{m}$로 둔 열은 콤팩트 집합마다 $w$로 고르게 수렴한다. 해석성의 (3)에 의해 $w$는 $\mathbb{R}^3$에서 $\operatorname{lap} w + k^2w = 0$의 해이다. $w$는 방사하므로 [[helmholtz-representation-formula|표현 공식]]의 (3)에 의해 $w = 0$이다.

**(3)의 (i).** $|u(x)| \le M\int_{Q - \{x\}}\frac{dy}{4\pi\lVert x - y \rVert} = -M\operatorname{New} 1(x)$이다. $Q$에서 $1$인 자료의 뉴턴 퍼텐셜은 반지름이 $1$인 공에서 구한 것([[radial-poisson-equation|방사형 푸아송 방정식과 뉴턴의 정리]]의 (3))에서 변수를 $R$배 하여
$$
\begin{aligned}
&-\operatorname{New} 1(x) = \frac{R^2}{2} - \frac{\lVert x \rVert^2}{6} \\
&\qquad (\lVert x \rVert \le R), \\
&-\operatorname{New} 1(x) = \frac{R^3}{3\lVert x \rVert} \\
&\qquad (\lVert x \rVert \ge R)
\end{aligned}
$$
이고 둘 다 $\frac{R^2}{2}$ 이하이다.

**(3)의 (ii).** 이 사상을 $T$라 하고 $|w| \le L$이라 하자. (i)과 (1)에 의해 $T$는 정해지고 유계인 선형사상이다. $\varepsilon > 0$에서
$$
\begin{aligned}
&K_\varepsilon(x, y) \\
&\ = \sigma(\lVert x - y \rVert/\varepsilon)\,\Phi_\kappa(x - y)
\end{aligned}
$$
는 ($x = y$에서 $0$으로 읽어) $\overline{Q} \times \overline{Q}$에서 연속이다. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 $x$와 $y$의 좌표들의 다항식 $P_\varepsilon$이 있어 $\overline{Q} \times \overline{Q}$에서 $|K_\varepsilon - P_\varepsilon| \le \varepsilon^2$이다. $S_\varepsilon g(x) = \int_QP_\varepsilon(x, y)w(y)g(y)\,dy$는 $x$의 단항함수들의 일차결합이고 그 가짓수는 $g$와 상관없이 유한하므로 $S_\varepsilon$은 유한 계수 작용소이다. $\lVert x - y \rVert \ge 2\varepsilon$에서 $K_\varepsilon(x, y) = \Phi_\kappa(x - y)$이므로 $\lVert g \rVert \le 1$이면
$$
\begin{aligned}
&|Tg(x) - S_\varepsilon g(x)| \\
&\ \le L\int_{\{0 < \lVert z \rVert < 2\varepsilon\}}\frac{dz}{4\pi\lVert z \rVert} \\
&\qquad + L\varepsilon^2\operatorname{vol}(Q) \\
&\ = L\varepsilon^2\bigl(2 + \operatorname{vol}(Q)\bigr)
\end{aligned}
$$
이다. 콤팩트 작용소의 (6)과 (5)에 의해 $T$는 콤팩트 작용소이다.

**(4)의 (i).** 기본해의 (3)이 $\operatorname{VP}_kf = \varphi$를 준다. $f$는 연속이고 $\lVert x \rVert > R$에서 $\varphi = 0$이므로 $A = 0$이다. $\varphi$가 영함수가 아니면 $f$도 그렇다.

**(4)의 (ii).** $r = \lVert x \rVert > R$라 하자. $\Phi_k(x - y)$는 $y$의 함수로 $B(0, r)$에서 해이므로 [[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (1)의 (i)에 의해 $0 < s < R$에서 $\mathsf{m}(\Phi_k(x - s\omega)) = \frac{\sin(ks)}{ks}\Phi_k(x)$이다. 극좌표로 적분하면
$$
\begin{aligned}
&\operatorname{VP}_kf(x) \\
&\ = 4\pi\Phi_k(x)\int_0^Rs^2F(s)\,\frac{\sin(ks)}{ks}\,ds \\
&\ = \frac{e^{ikr}}{r} \cdot \frac{1}{k}\int_0^RF(s)\,s\sin(ks)\,ds
\end{aligned}
$$
이다. $r = R$에서는 연속이므로 성립하고, $A$는 먼 곳에서의 모양의 유일성에서 나온다.
:::

## 예시와 반례

:::example[고르게 찬 공]
$R = a$이고 $f = 1$이면
$$
\begin{aligned}
A &= \frac{1}{k}\int_0^as\sin(ks)\,ds \\
&= \frac{\sin(ka) - ka\cos(ka)}{k^3}
\end{aligned}
$$
입니다. $ka$가 작으면 $A \approx \frac{a^3}{3}$이고, 이것은 부피를 $4\pi$로 나눈 것입니다. 원천이 파장보다 아주 작으면 모양은 중요하지 않고 양만 중요합니다.
:::

:::example[크기가 맞으면 들리지 않는 원천]
위의 $A$는 $\tan(ka) = ka$일 때 $0$입니다. 가장 작은 양의 근은 $ka \approx 4.4934$입니다. 반지름이 파장의 약 $0.715$배인 공이 고르게 떨면, 공 밖에서는 (4)의 (ii)에 의해 파동이 정확히 $0$입니다. 공 안에서는 그렇지 않습니다. 안에서 해는 $u(x) = \beta\frac{\sin(kr)}{r} - \frac{1}{k^2}$이고 $\beta = \frac{a}{k^2\sin(ka)}$입니다.
:::

:::example[흡수가 있는 매질]
$\operatorname{Im}\kappa = \tau > 0$이면 $|\Phi_\kappa(z)| = \frac{e^{-\tau\lVert z \rVert}}{4\pi\lVert z \rVert}$이므로 파동은 나아가며 지수로 줄어듭니다. (1)의 (i), (ii)와 (3)은 이때도 성립합니다. 이 경우에는 해가 멀리에서 아주 작으므로 먼 곳에서의 모양을 따로 말하지 않습니다.
:::

:::counterexample[유계이기만 한 원천에서 두 번 미분하기]
$f$가 $B(0, a)$에서 $1$이고 그 밖에서 $0$이면($a < R$) $u$는 연속미분가능하지만 구면 $\lVert x \rVert = a$에서 두 번 미분가능하지 않습니다. $\operatorname{lap} u + k^2u$가 안쪽에서 $-1$, 바깥쪽에서 $0$이기 때문입니다. 그래서 (1)의 (i)은 시험함수를 곱한 꼴로 적었습니다.
:::

:::counterexample[방사 조건 없이 유일하다고 하기]
$n = 3$에서 $\operatorname{VP}_kf$에 $\frac{\sin(kr)}{r}$을 더해도 (2)의 적분 식은 그대로 성립합니다. 두 해를 가르는 것은 멀리에서의 조건뿐입니다.
:::

## 확인 질문

:::check[먼 곳에서의 모양 $A$를 모든 진동수 $k > 0$에서 알면 연속인 원천 $f$를 알 수 있나요? $f$는 $k$와 상관없다고 합니다.]
그렇습니다. $k\hat{x}$가 $\mathbb{R}^3 - \{0\}$ 전체를 지나므로 $\mathsf{F}f$를 원점 밖의 모든 점에서 알고, 연속이므로 원점에서도 압니다. 푸리에 변환은 $f$를 정합니다. 진동수 하나로는 (4)의 (i) 때문에 안 됩니다.
:::

:::check[$f$가 실수값이면 (1)의 (iv)의 오른쪽은 무엇인가요?]
$\int_Qf\operatorname{Im} u$입니다. 원천이 한 일의 평균에 비례하는 양이고, 나가는 에너지이므로 $0$ 이상입니다.
:::
