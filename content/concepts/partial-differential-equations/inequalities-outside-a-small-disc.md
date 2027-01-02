---
title: 작은 원판 밖의 부등식
title_en: Inequalities Outside a Small Disc
aliases: [구멍 바깥의 푸앵카레 부등식, 작은 원 위의 적분의 어림, 원의 범함수, Poincaré inequality outside a hole, trace estimate on a small circle]
kind: theorem
field: partial-differential-equations
msc: ["35A23", "46E35"]
level: undergrad
summary: "바깥 경계에서 0 이고 작은 구멍의 원에서는 조건이 없는 원소에 대하여, 구멍의 반지름에 따르지 않는 상수의 푸앵카레 부등식과 원 위의 제곱의 적분이 ln(R/ε) 배의 에너지 이하라는 부등식을 증명한다. 원 위의 적분을 에너지 노름에 연속인 범함수로 늘이고, 원 가까이의 고리에서 제곱의 적분을 어림한다. 모든 상수를 적는다."
requires: [function-space-with-a-hole, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, weak-derivatives-of-classical-functions, integral-in-spherical-coordinates, extension-from-a-dense-subspace, smooth-bump-functions, multiplication-operators-on-l2-of-an-open-set, product-and-change-of-variables-in-h1, vanishing-boundary-values-criterion, poincare-friedrichs-inequality]
proof: full
sources:
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "6절, 보조정리 6.8 의 증명, 식 (6.23) (p.32)"
    checked: original
    note: "출처는 원 위의 제곱의 적분이 𝐇¹ 노름의 제곱의 C_R/ε 배 이하라는 부등식을 부록의 보조정리 7.2 와 소볼레프 자취 정리에서 얻는다. 이 항목은 바깥 경계에서 0 인 원소에 대하여 로그가 붙은 더 작은 상수를 반지름 방향의 적분으로 직접 증명한다."
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "2.2절, 식 (31) 앞의 문단 (p.13)"
    checked: original
    note: "예 '등호가 성립하는 로그 함수'의 함수를 ln(R/ε) 로 나눈 것이 동심원 사이에서 출처의 함수 log(r/R)/log(δ/R) 이다. 출처는 원판의 용량을 셈하는 데 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$, $\mathbf{V}_\varepsilon$은 [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 것이다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}v$는 [[weak-derivative|약한 도함수]]의 것이다.
$$
\begin{aligned}
y(\theta) &= (\cos\theta, \sin\theta), \\
\Lambda &= \ln\frac{R}{\varepsilon}
\end{aligned}
$$
로 쓴다. $\frac{R}{\varepsilon} > 2$이므로 $\Lambda > \ln2 > \frac{1}{2}$이다.

1. (원 위의 제곱) $\varphi \in C_c^1(\Omega)$이고 $\varepsilon \le r < \rho_0$이면
   $$
   \begin{aligned}
   &\int_0^{2\pi} \varphi(z + r\,y(\theta))^2\,d\theta \\
   &\quad \le \ln\frac{R}{r}\int_{\Omega_\varepsilon} \lVert \operatorname{grad} \varphi \rVert^2
   \end{aligned}
   $$
   이다.
2. (푸앵카레 부등식) 모든 $v \in \mathbf{V}_\varepsilon$에서
   $$
   \lVert v \rVert \le \frac{R}{2}\,\lVert \mathsf{D}v \rVert
   $$
   이다. 상수 $\frac{R}{2}$는 $\varepsilon$에 따르지 않는다.
3. (원의 범함수) $g : [0, 2\pi] \to \mathbb{R}$가 연속이면, 모든 $\varphi \in C_c^1(\Omega)$에서
   $$
   \begin{aligned}
   &\Gamma_g(J_{\Omega_\varepsilon}\varphi) \\
   &\quad = \varepsilon\int_0^{2\pi} g(\theta)\,\varphi(z + \varepsilon\,y(\theta))\,d\theta
   \end{aligned}
   $$
   인 연속인 선형사상 $\Gamma_g : \mathbf{V}_\varepsilon \to \mathbb{R}$가 정확히 하나 있다. 모든 $\theta$에서 $|g(\theta)| \le G$이면 모든 $v \in \mathbf{V}_\varepsilon$에서
   $$
   |\Gamma_g(v)| \le G\,\varepsilon\sqrt{2\pi\Lambda}\;\lVert \mathsf{D}v \rVert
   $$
   이다. 실수 $\alpha$, $\beta$와 연속함수 $g_1$, $g_2$에 대하여 $\Gamma_{\alpha g_1 + \beta g_2} = \alpha\Gamma_{g_1} + \beta\Gamma_{g_2}$이다.
4. (실제의 적분) $v \in \mathbf{V}_\varepsilon$이고 $0 < \varepsilon_1 < \varepsilon < \rho \le \rho_0$이라 하자. 연속미분가능한 $w : \{x : \varepsilon_1 < \lVert x - z \rVert < \rho\} \to \mathbb{R}$가 있어, 고리 $A = \{x : \varepsilon < \lVert x - z \rVert < \rho\}$에서 $\operatorname{res}_Av = J_Aw$이면
   $$
   \begin{aligned}
   &\Gamma_g(v) \\
   &\quad = \varepsilon\int_0^{2\pi} g(\theta)\,w(z + \varepsilon\,y(\theta))\,d\theta
   \end{aligned}
   $$
   이다.
5. (구멍 가까이의 고리) $A_\varepsilon = \{x : \varepsilon < \lVert x - z \rVert < 2\varepsilon\}$이면 모든 $v \in \mathbf{V}_\varepsilon$에서
   $$
   \begin{aligned}
   &\lVert \operatorname{res}_{A_\varepsilon}v \rVert^2 \\
   &\quad \le \tfrac{3}{2}\,\varepsilon^2\Lambda\,\lVert \mathsf{D}v \rVert^2
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$ and $\mathbf{V}_\varepsilon$ be as in the entry on the function space outside a hole. The notation $J_V$, $\operatorname{res}_V$ and $\mathsf{D}v$ is that of the entries on the $\mathbf{L}^2$ space of an open set, restriction and zero extension in $\mathbf{L}^2$, and weak derivatives. Write
$$
\begin{aligned}
y(\theta) &= (\cos\theta, \sin\theta), \\
\Lambda &= \ln\frac{R}{\varepsilon}.
\end{aligned}
$$
Since $\frac{R}{\varepsilon} > 2$, we have $\Lambda > \ln2 > \frac{1}{2}$.

1. (Squares on a circle) If $\varphi \in C_c^1(\Omega)$ and $\varepsilon \le r < \rho_0$, then
   $$
   \begin{aligned}
   &\int_0^{2\pi} \varphi(z + r\,y(\theta))^2\,d\theta \\
   &\quad \le \ln\frac{R}{r}\int_{\Omega_\varepsilon} \lVert \operatorname{grad} \varphi \rVert^2.
   \end{aligned}
   $$
2. (Poincaré inequality) For all $v \in \mathbf{V}_\varepsilon$
   $$
   \lVert v \rVert \le \frac{R}{2}\,\lVert \mathsf{D}v \rVert.
   $$
   The constant $\frac{R}{2}$ does not depend on $\varepsilon$.
3. (The functional of the circle) If $g : [0, 2\pi] \to \mathbb{R}$ is continuous, there is exactly one continuous linear map $\Gamma_g : \mathbf{V}_\varepsilon \to \mathbb{R}$ such that for all $\varphi \in C_c^1(\Omega)$
   $$
   \begin{aligned}
   &\Gamma_g(J_{\Omega_\varepsilon}\varphi) \\
   &\quad = \varepsilon\int_0^{2\pi} g(\theta)\,\varphi(z + \varepsilon\,y(\theta))\,d\theta.
   \end{aligned}
   $$
   If $|g(\theta)| \le G$ for all $\theta$, then for all $v \in \mathbf{V}_\varepsilon$
   $$
   |\Gamma_g(v)| \le G\,\varepsilon\sqrt{2\pi\Lambda}\;\lVert \mathsf{D}v \rVert.
   $$
   For real $\alpha$, $\beta$ and continuous $g_1$, $g_2$ we have $\Gamma_{\alpha g_1 + \beta g_2} = \alpha\Gamma_{g_1} + \beta\Gamma_{g_2}$.
4. (The actual integral) Let $v \in \mathbf{V}_\varepsilon$ and $0 < \varepsilon_1 < \varepsilon < \rho \le \rho_0$. If there is a continuously differentiable $w : \{x : \varepsilon_1 < \lVert x - z \rVert < \rho\} \to \mathbb{R}$ with $\operatorname{res}_Av = J_Aw$ on the annulus $A = \{x : \varepsilon < \lVert x - z \rVert < \rho\}$, then
   $$
   \begin{aligned}
   &\Gamma_g(v) \\
   &\quad = \varepsilon\int_0^{2\pi} g(\theta)\,w(z + \varepsilon\,y(\theta))\,d\theta.
   \end{aligned}
   $$
5. (The annulus next to the hole) If $A_\varepsilon = \{x : \varepsilon < \lVert x - z \rVert < 2\varepsilon\}$, then for all $v \in \mathbf{V}_\varepsilon$
   $$
   \begin{aligned}
   &\lVert \operatorname{res}_{A_\varepsilon}v \rVert^2 \\
   &\quad \le \tfrac{3}{2}\,\varepsilon^2\Lambda\,\lVert \mathsf{D}v \rVert^2.
   \end{aligned}
   $$
:::

## 직관

둘레의 높이가 $0$이고 반지름이 $R$인 둥근 막이 구멍의 가장자리에서 높이 $1$까지 올라가려면 어딘가에서 기울어져야 합니다. 평면에서는 이 일이 놀라울 만큼 싸게 됩니다. 높이를 중심까지의 거리의 로그로 잡으면 에너지가 $2\pi/\ln(R/\varepsilon)$밖에 들지 않고, $\varepsilon$이 $0$으로 가면 이 값도 $0$으로 갑니다. (1)의 $\ln\frac{R}{r}$은 이 사정을 그대로 적은 것입니다. 에너지가 작아도 작은 원 위의 높이는 클 수 있으므로 로그를 없앨 수는 없습니다.

(3)의 앞에는 $\varepsilon$이 곱해져 있습니다. 원의 둘레가 짧기 때문입니다. 그래서 높이의 제곱에 로그가 붙어도 원 위의 적분 전체는 $\varepsilon\sqrt{\Lambda}$로 작습니다. 구멍이 해에 주는 영향은 모두 이런 원 위의 적분으로 들어오므로, 이 부등식이 오차의 크기를 정합니다.

(2)는 구멍이 아무리 작아도, 그리고 $\frac{\rho_0}{2}$까지는 아무리 커도 같은 상수로 성립합니다. 구멍의 가장자리가 자유로워도 바깥 둘레가 묶여 있으면 막은 통째로 들리지 않습니다.

## 증명

:::idea
원 위의 값을 바깥쪽으로 반지름을 따라 적분한 것으로 나타내고, $\rho^{-1/2}\cdot\rho^{1/2}$로 나누어 코시–슈바르츠 부등식을 쓴다. 나머지는 이 부등식을 반지름에 대하여 적분하고 극한으로 넘기는 일이다.
:::

:::hint
$\int_\varepsilon^R r\ln\frac{R}{r}\,dr \le \frac{R^2}{4}$이다.
:::

:::hint
(4)에서는 원 가까이에서 $1$인 범프 함수 $\chi$로 $v$를 $\chi v$와 $(1 - \chi)v$로 나누어라. 둘째 것에서는 $\Gamma_g$의 값이 $0$이다.
:::

:::proof
$\varphi \in C_c^1(\Omega)$를 $\Omega$ 밖에서 $0$으로 늘이면 $\mathbb{R}^2$에서 연속미분가능하다. 늘인 것도 $\varphi$로 쓴다. $\Omega \subseteq B(z, R)$이므로 $\lVert x - z \rVert \ge R$이면 $\varphi(x) = 0$이다.
$$
I(\varphi) = \int_{\Omega_\varepsilon} \lVert \operatorname{grad} \varphi \rVert^2
$$
으로 쓰면 $I(\varphi) = \lVert \mathsf{D}J_{\Omega_\varepsilon}\varphi \rVert^2$이다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)). [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 $I(\varphi)$는 $\varepsilon \le \rho \le R$에서
$$
\rho\int_0^{2\pi} \lVert \operatorname{grad} \varphi(z + \rho\,y(\theta)) \rVert^2\,d\theta
$$
를 $\rho$로 적분한 것이다.

**(1).** 부등식을 $\varepsilon \le r < R$인 모든 $r$에서 보인다. $\theta$를 고정하고 $p(\rho) = \varphi(z + \rho\,y(\theta))$로 쓰자. $p(R) = 0$이고 $p'(\rho) = \langle \operatorname{grad} \varphi(z + \rho\,y(\theta)), y(\theta) \rangle$이므로 $p(r) = -\int_r^R p'(\rho)\,d\rho$이다. 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
p(r)^2 &\le \int_r^R \frac{d\rho}{\rho}\int_r^R p'(\rho)^2\rho\,d\rho \\
&= \ln\frac{R}{r}\int_r^R p'(\rho)^2\rho\,d\rho
\end{aligned}
$$
이다. $|p'(\rho)| \le \lVert \operatorname{grad} \varphi(z + \rho\,y(\theta)) \rVert$이고 $r \ge \varepsilon$이므로, $\theta$로 적분하고 두 적분의 순서를 바꾸면 오른쪽은 $\ln\frac{R}{r}\,I(\varphi)$ 이하이다.

**(2).** $v = J_{\Omega_\varepsilon}\varphi$이면 (1)의 부등식에 $r$를 곱해 적분하여
$$
\begin{aligned}
&\lVert v \rVert^2 \\
&\quad = \int_\varepsilon^R r\int_0^{2\pi} \varphi(z + r\,y(\theta))^2\,d\theta\,dr \\
&\quad \le I(\varphi)\int_\varepsilon^R r\ln\frac{R}{r}\,dr
\end{aligned}
$$
를 얻는다. $\frac{r^2}{2}\ln\frac{R}{r} + \frac{r^2}{4}$의 도함수가 $r\ln\frac{R}{r}$이므로 마지막 적분은 $\frac{R^2}{4} - \frac{\varepsilon^2}{2}\Lambda - \frac{\varepsilon^2}{4}$이고 $\frac{R^2}{4}$ 이하이다. 양변은 $\mathbf{H}^1(\Omega_\varepsilon)$의 노름에 대하여 연속이므로 폐포 $\mathbf{V}_\varepsilon$에서도 성립한다.

**(3).** $\varphi \in C_c^1(\Omega)$에 대한 오른쪽의 수를 $\gamma(\varphi)$라 하자. $\gamma$는 $\varphi$에 대하여 선형이고, 코시–슈바르츠 부등식과 $r = \varepsilon$일 때의 (1)에 의해
$$
\begin{aligned}
|\gamma(\varphi)| &\le \varepsilon\,\bigl(2\pi G^2\bigr)^{1/2}\bigl(\Lambda\,I(\varphi)\bigr)^{1/2} \\
&= G\,\varepsilon\sqrt{2\pi\Lambda}\;\lVert \mathsf{D}J_{\Omega_\varepsilon}\varphi \rVert
\end{aligned}
$$
이다. $J_{\Omega_\varepsilon}\varphi = J_{\Omega_\varepsilon}\varphi'$이면 이 부등식을 $\varphi - \varphi'$에 써서 $\gamma(\varphi) = \gamma(\varphi')$을 얻는다. 그러므로 $\gamma(\varphi)$는 원소 $J_{\Omega_\varepsilon}\varphi$만으로 정해지고, 이런 원소들의 부분공간 위의 유계인 선형사상이다. 이 부분공간은 $\mathbf{V}_\varepsilon$에서 조밀하므로 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 연속인 연장 $\Gamma_g$가 정확히 하나 있다. 부등식의 양변은 $v$에 대하여 연속이므로 $\mathbf{V}_\varepsilon$에서도 성립한다. 마지막 등식은 $J_{\Omega_\varepsilon}\varphi$에서 성립하고 양변이 연속이므로 늘 성립한다.

**(4).** $\varepsilon < \rho_1 < \rho_2 < \rho$인 $\rho_1$, $\rho_2$를 잡고 $\chi$를 $C(z, \rho_1)$과 $B(z, \rho_2)$의 [[smooth-bump-functions|범프 함수]]라 하자. 함수 $\chi w$를 $\lVert x - z \rVert \ge \rho$인 점에서 $0$으로 늘인 것은 $\{x \in \Omega : \lVert x - z \rVert > \varepsilon_1\}$에서 연속미분가능하고 $C(z, \rho_2)$ 밖에서 $0$이다. 구멍 바깥의 함수공간의 (3)에 의해 $\lVert x - z \rVert \ge \varepsilon$에서 이 함수와 같은 $\varphi_0 \in C_c^1(\Omega)$가 있다. $\mathsf{M}_\chi$가 $\chi$를 곱하는 작용소([[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]])이면 $\mathsf{M}_\chi v = J_{\Omega_\varepsilon}\varphi_0$이다. $A$로 제한하면 둘 다 $J_A(\chi w)$이고 $\Omega_\varepsilon - C(z, \rho_2)$로 제한하면 둘 다 $0$이며, 이 두 열린집합이 $\Omega_\varepsilon$을 덮기 때문이다(𝐋² 에서의 제한과 영 연장의 (4)).

[[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $1 - \chi$를 곱하는 것은 $\mathbf{H}^1(\Omega_\varepsilon)$의 유계 작용소이다. $\varphi \in C_c^1(\Omega)$이면 $(1 - \chi)\varphi$는 $C_c^1(\Omega)$의 원소이고 $C(z, \rho_1)$에서 $0$이므로 $J_{\Omega_\varepsilon}((1 - \chi)\varphi)$는 $\mathbf{V}_\varepsilon$의 원소이고 $\Gamma_g$의 값이 $0$이다. $\mathbf{V}_\varepsilon$은 닫혀 있고 양변이 $J_{\Omega_\varepsilon}\varphi$에 대하여 연속이므로, 폐포의 원소 $v$에서도 $v - \mathsf{M}_\chi v \in \mathbf{V}_\varepsilon$이고 $\Gamma_g(v - \mathsf{M}_\chi v) = 0$이다. 따라서 $\Gamma_g(v) = \Gamma_g(\mathsf{M}_\chi v) = \Gamma_g(J_{\Omega_\varepsilon}\varphi_0)$이고, 원 위에서 $\varphi_0 = w$이므로 결론을 얻는다.

**(5).** $v = J_{\Omega_\varepsilon}\varphi$이면 (1)의 부등식에 $r$를 곱해 $\varepsilon \le r \le 2\varepsilon$에서 적분한다. $2\varepsilon \le \rho_0 < R$이고 $\ln\frac{R}{r} \le \Lambda$이므로 왼쪽은
$$
\Lambda\,I(\varphi)\int_\varepsilon^{2\varepsilon} r\,dr = \tfrac{3}{2}\,\varepsilon^2\Lambda\,I(\varphi)
$$
이하이다. 양변이 연속이므로 $\mathbf{V}_\varepsilon$에서도 성립한다.
:::

## 예시와 반례

:::example[등호가 성립하는 로그 함수]
$\Omega = B(z, R)$이고 $r = \lVert x - z \rVert > 0$에서 $w(x) = \ln\frac{R}{r}$라 합시다. $w$는 바깥 원에서 $0$입니다. 반지름이 $\varepsilon$인 원 위에서 $w^2$을 $\theta$로 적분하면 $2\pi\Lambda^2$이고, $\Omega_\varepsilon$에서 기울기의 제곱의 적분은
$$
2\pi\int_\varepsilon^R \frac{1}{r^2}\,r\,dr = 2\pi\Lambda
$$
입니다. 그래서 (1)의 부등식의 양변에 $w$를 넣으면 $r = \varepsilon$에서 같은 수가 나옵니다. $w$는 시험함수가 아니지만 $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$입니다([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)을 구멍 안을 매끄럽게 고친 함수에 씁니다). $g(\theta) = \Lambda$로 두면 (4)에 의해 $\Gamma_g(J_{\Omega_\varepsilon}w) = 2\pi\varepsilon\Lambda^2$이고, (3)의 오른쪽도 $\Lambda\,\varepsilon\sqrt{2\pi\Lambda}\cdot\sqrt{2\pi\Lambda} = 2\pi\varepsilon\Lambda^2$입니다. 이 $\Omega$에서 (3)의 상수는 더 작은 수로 바꿀 수 없습니다.
:::

:::counterexample[바깥 경계의 조건을 버리기]
$J_{\Omega_\varepsilon}1$은 $\mathbf{H}^1(\Omega_\varepsilon)$의 원소이고 $\mathsf{D}J_{\Omega_\varepsilon}1 = 0$이지만 노름은 $0$이 아닙니다. 그래서 (2)의 부등식을 만족하지 않습니다. 이것은 $J_{\Omega_\varepsilon}1 \notin \mathbf{V}_\varepsilon$이라는 증명이기도 합니다. 구멍의 원에서 자유로운 것은 괜찮지만 바깥 경계까지 자유로우면 부등식이 깨집니다.
:::

:::remark[보통의 푸앵카레 부등식과의 관계]
구멍이 없는 $\mathbf{H}^1_0(\Omega)$에서는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]이 있습니다. $\mathbf{V}_\varepsilon$의 원소는 구멍에서 $0$으로 늘였을 때 $\mathbf{H}^1_0(\Omega)$의 원소가 아닐 수 있으므로 그 정리를 $\mathbf{V}_\varepsilon$에 바로 쓸 수 없고, 반지름을 따라 바깥으로 나가는 (1)의 셈을 대신 씁니다.
:::

## 확인 질문

:::check[$g$가 상수함수 $1$이고 $\varphi \in C_c^1(\Omega)$가 $C(z, \varepsilon)$에서 $1$이면 $\Gamma_g(J_{\Omega_\varepsilon}\varphi)$는 얼마인가?]
원의 둘레 $2\pi\varepsilon$입니다. (3)에 의해 이런 $\varphi$의 기울기의 제곱의 $\Omega_\varepsilon$ 위의 적분은 $\frac{2\pi}{\Lambda}$ 이상입니다.
:::

:::check[(2)에서 $\varepsilon$을 $0$으로 보내면 상수가 나빠지는가?]
나빠지지 않습니다. $r\ln\frac{R}{r}$의 적분은 $\varepsilon$이 작아져도 $\frac{R^2}{4}$을 넘지 않습니다. 로그가 커지는 곳의 넓이가 작기 때문입니다.
:::
