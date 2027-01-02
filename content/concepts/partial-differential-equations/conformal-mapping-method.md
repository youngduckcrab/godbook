---
title: 등각사상으로 푸는 방법
title_en: The Method of Conformal Mapping
aliases: [등각사상의 방법, 등각사상법, 쌍정칙 함수로 푸는 디리클레 문제, 단일연결 영역의 그린 함수, conformal mapping method, Green's function of a simply connected domain]
kind: method
field: partial-differential-equations
msc: ["30C20", "35J05", "35J08", "31A05"]
level: grad
summary: "평면의 단일연결 영역을 쌍정칙 함수로 원판이나 상반평면에 옮겨 디리클레 문제와 푸아송 방정식을 풀고 되돌리는 방법이다. 라플라시안이 어떻게 바뀌는지, 단순 닫힌 곡선의 안쪽에서는 모든 연속인 경계값에 해가 있다는 것, 그린 함수의 공식을 증명한다. 반원판, 쐐기, 띠와 원판을 이차식으로 옮긴 영역을 끝까지 푼다."
requires: [harmonic-functions-and-holomorphic-functions, riemann-mapping-theorem, caratheodory-extension-theorem, jordan-curve-theorem, inside-of-a-simple-closed-curve, biholomorphic-function, biholomorphic-maps-between-standard-regions, elementary-biholomorphic-maps, cayley-transform, cauchy-riemann-equations, cauchy-theorem-for-simply-connected-regions, riemann-removable-singularity-theorem, dirichlet-problem-on-a-disc, green-function-of-a-disc, green-function-of-a-bounded-domain, poisson-kernel-of-a-ball, maximum-principle-on-a-compact-set, maximum-principle-for-harmonic-functions, method-of-images, images-in-a-slab, vector-fields-and-forms, principal-logarithm, compact-space]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem in a Ball 소절, 단위 공의 그린 함수와 푸아송 적분 laplace.tex:2430–3031"
    checked: original
    note: "출처에서 가져온 것은 단위 공의 공식에서 n = 2 로 둔 원판의 그린 함수와 푸아송 적분이다. 그것을 쌍정칙 함수로 다른 영역에 옮기는 절차와 (1)–(4)의 증명, 예시는 이 항목에서 다시 세운 것이다."
  - ref: lebl-guide-complex-analysis
    loc: "2.2.3소절, Exercise 2.2.15 (p.37); 7.1.1소절 Real and imaginary parts of holomorphic functions, Exercise 7.1.4 (p.168); 7.3.2소절 Schwarz reflection principle, Theorem 7.3.3 뒤의 문장 (p.186)"
    checked: original
    note: "Exercise 7.1.4 는 조화함수에 정칙함수를 합성하면 조화이고 쌍정칙이면 거꾸로도 성립한다는 것이며 (1)의 뒷부분에 해당한다. Exercise 2.2.15 는 띠를 상반평면과 원판으로 보내는 쌍정칙 함수를 찾는 문제이고, 예시 '띠'의 첫째 단계와 같은 사상을 쓴다. p.186 은 실수축이 아닌 곡선에서의 반사도 쌍정칙 함수를 합성하여 다룰 수 있다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
평면의 점 $(x_1, x_2)$를 복소수 $x_1 + x_2i$로 쓴다. $\mathbb{D}$는 단위원판, $\mathfrak{H}$는 상반평면이고, 쌍정칙 함수는 [[biholomorphic-function|쌍정칙 함수]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]], 복소평면의 열린집합 위의 조화함수는 [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 것이다.

**등각사상으로 푸는 방법**은 영역 $U$의 문제를 쌍정칙 함수 $\varphi : U \to \mathbb{D}$로 원판에 옮겨 푸는 다음 절차이다.

- **쓸 수 있는 때.** 평면의 문제이고, $U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이며, $\varphi$나 그 역함수를 식으로 알 때. 원판 대신 상반평면이나 띠로 옮겨도 된다.
- **첫째 단계.** $U$를 아는 영역으로 보내는 쌍정칙 함수를 기본 함수의 합성으로 찾고, 경계의 어느 조각이 어디로 가는지 적는다.
- **둘째 단계.** 경계값 $g$를 $g \circ \varphi^{-1}$로 옮긴다. 방정식이 $\operatorname{lap}u = f$이면 $F = \varphi^{-1}$로 두어 오른쪽을 $|F'|^2(f \circ F)$로 바꾼다.
- **셋째 단계.** 옮긴 문제를 푼다. 원판이면 푸아송 적분이나 그린 함수를 쓴다.
- **넷째 단계.** 얻은 함수에 $\varphi$를 합성하여 되돌리고, 경계값을 $U$에서 다시 확인한다.
- **안 되는 때.** $n \ge 3$일 때, $U$에 구멍이 있을 때, 사상을 식으로 알 수 없을 때. 노이만 조건은 경계와 사상이 매끄러운 곳에서만 그대로 옮겨지고, 모서리에서는 따로 살펴야 한다.

다음이 성립한다.

1. (**옮기기**) $U$, $V$가 $\mathbb{C}$의 열린집합이고 $F : V \to U$가 정칙함수이며 $u : U \to \mathbb{R}$가 두 번 연속미분가능하면
   $$
   \operatorname{lap}(u \circ F) = |F'|^2\,(\operatorname{lap}u) \circ F
   $$
   이다. $F$가 쌍정칙 함수이면, $u$가 $U$에서 조화인 것은 정확히 $u \circ F$가 $V$에서 조화일 때이다.
2. (**단순 닫힌 곡선의 안쪽**) $\mathcal{J}$가 단순 닫힌 곡선이고 $U$가 그 [[jordan-curve-theorem|안쪽]]이라 하자. 모든 연속함수 $g : \mathcal{J} \to \mathbb{R}$에 대하여 $U \cup \mathcal{J}$에서 연속이고 $U$에서 조화이며 $\mathcal{J}$에서 $g$와 같은 함수가 정확히 하나 있다. $\varphi : U \to \mathbb{D}$가 쌍정칙 함수이고 $\Phi$가 그것을 $U \cup \mathcal{J}$로 넓힌 [[caratheodory-extension-theorem|카라테오도리의 연장 정리]]의 위상동형사상이면, 그 함수는 단위원에서 $g \circ \Phi^{-1}$과 같은 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 해에 $\Phi$를 합성한 것이다.
3. (**단일연결 영역의 그린 함수**) $U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $\varphi : U \to \mathbb{D}$가 쌍정칙 함수라 하자. $z, w \in U$, $z \ne w$에서
   $$
   \begin{aligned}
   &\mathfrak{G}_U(z, w) \\
   &\ = \frac{1}{2\pi}\ln\left|\frac{\varphi(z) - \varphi(w)}{1 - \overline{\varphi(w)}\,\varphi(z)}\right|
   \end{aligned}
   $$
   로 두고 $U$의 **그린 함수**라 한다.
   - (i) $\mathfrak{G}_U(z, w) = \mathfrak{G}_U(w, z) < 0$이다.
   - (ii) $w$를 고정하면 $\mathfrak{G}_U(z, w) - \frac{1}{2\pi}\ln|z - w|$는 $U$ 위의 조화함수로 넓혀진다. 또 모든 $\varepsilon > 0$에 대하여 $U$의 콤팩트 부분집합 $K$가 있어 $U - K$에서 $|\mathfrak{G}_U(z, w)| < \varepsilon$이다.
   - (iii) (ii)의 두 성질을 가지는 함수 $U - \{w\} \to \mathbb{R}$는 $\mathfrak{G}_U(\cdot, w)$뿐이다. 따라서 $\mathfrak{G}_U$는 $\varphi$를 고르는 데 따르지 않는다. $U$가 유계이고 모든 경계점에서 바깥 공 조건을 만족하면 [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 것과 같다.
4. (**모든 쐐기**) $0 < \beta \le 2\pi$, $U = \{re^{i\theta} : r > 0,\ 0 < \theta < \beta\}$이고 $\kappa = \pi/\beta$라 하자. $z = re^{i\theta}$, $w = te^{i\psi}$가 $U$의 서로 다른 점이고 $0 < \theta, \psi < \beta$이면
   $$
   \begin{aligned}
   &\mathfrak{G}_U(z, w) = \frac{1}{4\pi}\ln\frac{N(\theta - \psi)}{N(\theta + \psi)}, \\
   &N(\eta) = r^{2\kappa} + t^{2\kappa} \\
   &\qquad\quad - 2r^\kappa t^\kappa\cos\kappa\eta
   \end{aligned}
   $$
   이다.
:::

:::english
Write the point $(x_1, x_2)$ of the plane as the complex number $x_1 + x_2i$. Let $\mathbb{D}$ be the unit disc and $\mathfrak{H}$ the upper half-plane. Biholomorphic functions, simply connected regions, and harmonic functions on open subsets of the complex plane are those of the corresponding entries.

The **method of conformal mapping** is the following procedure, which carries a problem on a region $U$ to the disc by a biholomorphic function $\varphi : U \to \mathbb{D}$.

- **When it applies.** The problem is in the plane, $U$ is a simply connected region other than $\mathbb{C}$, and $\varphi$ or its inverse is known by a formula. One may map to the upper half-plane or a strip instead of the disc.
- **First step.** Find a biholomorphic function from $U$ to a known region as a composition of elementary functions, and record where each piece of the boundary goes.
- **Second step.** Carry the boundary values $g$ to $g \circ \varphi^{-1}$. If the equation is $\operatorname{lap}u = f$, put $F = \varphi^{-1}$ and replace the right-hand side by $|F'|^2(f \circ F)$.
- **Third step.** Solve the transported problem; on the disc use the Poisson integral or the Green's function.
- **Fourth step.** Compose the result with $\varphi$ and check the boundary values again on $U$.
- **When it fails.** For $n \ge 3$, when $U$ has a hole, or when the map is not known by a formula. A Neumann condition carries over directly only where the boundary and the map are smooth; corners need separate attention.

The following hold.

1. (**Transport**) If $U$, $V$ are open subsets of $\mathbb{C}$, $F : V \to U$ is holomorphic and $u : U \to \mathbb{R}$ is twice continuously differentiable, then $\operatorname{lap}(u \circ F) = |F'|^2\,(\operatorname{lap}u) \circ F$. If $F$ is biholomorphic, then $u$ is harmonic in $U$ exactly when $u \circ F$ is harmonic in $V$.
2. (**The inside of a simple closed curve**) Let $\mathcal{J}$ be a simple closed curve and $U$ its inside. For every continuous $g : \mathcal{J} \to \mathbb{R}$ there is exactly one function that is continuous on $U \cup \mathcal{J}$, harmonic in $U$ and equal to $g$ on $\mathcal{J}$. If $\varphi : U \to \mathbb{D}$ is biholomorphic and $\Phi$ is its extension to $U \cup \mathcal{J}$, the homeomorphism of Carathéodory's theorem, then this function is the composition with $\Phi$ of the solution of the Dirichlet problem on the disc with boundary values $g \circ \Phi^{-1}$.
3. (**Green's function of a simply connected region**) Let $U$ be a simply connected region other than $\mathbb{C}$ and $\varphi : U \to \mathbb{D}$ biholomorphic. For $z, w \in U$, $z \ne w$, put $\mathfrak{G}_U(z, w) = \frac{1}{2\pi}\ln\left|\frac{\varphi(z) - \varphi(w)}{1 - \overline{\varphi(w)}\,\varphi(z)}\right|$ and call it the **Green's function** of $U$.
   - (i) $\mathfrak{G}_U(z, w) = \mathfrak{G}_U(w, z) < 0$.
   - (ii) For fixed $w$, $\mathfrak{G}_U(z, w) - \frac{1}{2\pi}\ln|z - w|$ extends to a harmonic function in $U$. For every $\varepsilon > 0$ there is a compact subset $K$ of $U$ with $|\mathfrak{G}_U(z, w)| < \varepsilon$ on $U - K$.
   - (iii) $\mathfrak{G}_U(\cdot, w)$ is the only function $U - \{w\} \to \mathbb{R}$ with the two properties in (ii). Hence $\mathfrak{G}_U$ does not depend on the choice of $\varphi$. If $U$ is bounded and satisfies the exterior ball condition at every boundary point, it is the Green's function of the entry on bounded open sets.
4. (**All wedges**) Let $0 < \beta \le 2\pi$, $U = \{re^{i\theta} : r > 0,\ 0 < \theta < \beta\}$ and $\kappa = \pi/\beta$. If $z = re^{i\theta}$ and $w = te^{i\psi}$ are distinct points of $U$ with $0 < \theta, \psi < \beta$, then $\mathfrak{G}_U(z, w) = \frac{1}{4\pi}\ln\frac{r^{2\kappa} + t^{2\kappa} - 2r^\kappa t^\kappa\cos\kappa(\theta - \psi)}{r^{2\kappa} + t^{2\kappa} - 2r^\kappa t^\kappa\cos\kappa(\theta + \psi)}$.
:::

## 직관

정칙함수는 작은 정사각형을 거의 정사각형으로 옮깁니다. 돌리고 늘일 뿐 찌그러뜨리지 않습니다. 라플라시안은 돌려도 그대로이고 $\lambda$배로 늘이면 $\lambda^2$만큼 바뀝니다. 늘이는 비율이 점마다 $|F'|$이므로 (1)의 식에서 인수 $|F'|^2$이 나옵니다. 오른쪽이 $0$인 라플라스 방정식에서는 이 인수가 보이지 않아서, 조화함수는 조화함수로 옮겨집니다.

그래서 어려운 모양의 영역을 원판으로 펴면 문제가 쉬워집니다. 방정식은 그대로이고 경계값만 자리를 옮깁니다. 영상법이 막혔던 벌어진 각이 $2\pi/3$인 쐐기도 $z^{3/2}$으로 펴면 상반평면이 됩니다. 상반평면에서는 반사한 점이 하나면 됩니다. 반사할 수 없는 쐐기를 먼저 반사할 수 있는 모양으로 편 셈입니다.

이 방법은 복소수의 미분이라는 평면의 도구에 기대므로 삼차원의 문제에는 그대로 옮길 수 없습니다.

## 왜 올바른가

**(1) 옮기기.** $F = p + qi$로 쓰고 $V$의 좌표를 $(\xi, \eta)$, $U$의 좌표를 $(x_1, x_2)$라 합시다. [[cauchy-riemann-equations|코시–리만 방정식]]은 $p_\xi = q_\eta$, $p_\eta = -q_\xi$이고, $F' = p_\xi + q_\xi i$입니다. 연쇄법칙을 두 번 쓰면
$$
\begin{aligned}
(u \circ F)_{\xi\xi} &= u_{11}p_\xi^2 + 2u_{12}p_\xi q_\xi + u_{22}q_\xi^2 \\
&\quad + u_1p_{\xi\xi} + u_2q_{\xi\xi}
\end{aligned}
$$
이고 $\eta$에 대해서도 같은 꼴입니다. $u$의 편도함수는 $F(\xi, \eta)$에서의 값입니다. 두 식을 더합니다. $p_\xi^2 + p_\eta^2 = q_\xi^2 + q_\eta^2 = |F'|^2$이고 $p_\xi q_\xi + p_\eta q_\eta = 0$이며, $p$와 $q$는 조화이므로(조화함수와 정칙함수의 (2)) 일계 편도함수의 항은 사라집니다. 남는 것이 $|F'|^2(u_{11} + u_{22})$입니다.

둘째 문장은 조화함수와 정칙함수의 (5)입니다.

**(2) 단순 닫힌 곡선의 안쪽.** $U$는 [[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (1)에 의해 단일연결이고 유계이므로 $\mathbb{C}$ 전체가 아닙니다. [[riemann-mapping-theorem|리만 사상 정리]]의 (1)에 의해 쌍정칙 함수 $\varphi : U \to \mathbb{D}$가 있고, 카라테오도리의 연장 정리의 (2)에 의해 위상동형사상 $\Phi : U \cup \mathcal{J} \to C(0, 1)$로 넓혀지며 $\Phi(\mathcal{J})$는 단위원입니다. $g \circ \Phi^{-1}$은 단위원에서 연속이므로 원판의 디리클레 문제의 (2)에 의해 해 $h$가 있습니다. $h \circ \Phi$는 $U \cup \mathcal{J}$에서 연속이고, (1)에 의해 $U$에서 조화이며, $\mathcal{J}$에서 $g$입니다.

$U \cup \mathcal{J}$는 콤팩트이고 내부가 $U$이므로(조르당 곡선 정리의 (3)) 유일성은 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에서 나옵니다.

**(3)의 (i)과 (ii).** $\zeta, \omega \in \mathbb{D}$에 대하여 $\frac{1}{2\pi}\ln\left|\frac{\zeta - \omega}{1 - \overline{\omega}\zeta}\right|$은 [[green-function-of-a-disc|원판의 그린 함수]] $\mathfrak{G}(\zeta, \omega)$이고, 그 항목의 (2)에 의해 대칭이고 음수입니다. 그러므로 $\mathfrak{G}_U$도 그렇습니다.

$\varphi$는 단사이고 $\varphi'(w) \ne 0$이므로(쌍정칙 함수의 (1)) $\varphi(z) - \varphi(w) = (z - w)k(z)$이고 $k$는 $U$에서 $0$이 되지 않는 정칙함수입니다([[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (2)). 그래서
$$
\begin{aligned}
&\mathfrak{G}_U(z, w) - \frac{1}{2\pi}\ln|z - w| \\
&\quad = \frac{1}{2\pi}\ln\left|\frac{k(z)}{1 - \overline{\varphi(w)}\varphi(z)}\right|
\end{aligned}
$$
이고 오른쪽은 조화함수와 정칙함수의 (6)에 의해 $U$ 전체에서 조화입니다.

$\omega = \varphi(w)$라 합시다. $|\zeta| \to 1$이면 $\mathfrak{G}(\zeta, \omega) \to 0$이므로, $\mathfrak{G}(\zeta, \omega) \le -\varepsilon$인 $\zeta$ 전체에 $\omega$를 더한 집합은 $\mathbb{D}$의 콤팩트 부분집합입니다. 이것을 $\varphi^{-1}$로 옮긴 것이 (ii)의 $K$입니다.

**(3)의 (iii).** 두 성질을 가지는 함수가 둘이면 그 차 $d$는 $U$ 위의 조화함수로 넓혀지고, $\varepsilon > 0$마다 콤팩트 집합 밖에서 $|d| < 2\varepsilon$입니다. 어떤 점에서 $d > 0$이라 하고 그 값을 $2\varepsilon$이라 합시다. $d \ge 2\varepsilon$인 점 전체는 공집합이 아닌 콤팩트 집합이므로 $d$는 $U$에서 최댓값을 가집니다. $U$는 연결이므로 [[maximum-principle-for-harmonic-functions|조화함수의 최대 원리]]의 (3)에 의해 $d$는 $2\varepsilon$ 이상인 상수입니다. 그런데 $U$는 공집합이 아니고 $\mathbb{C}$ 전체도 아닌 열린집합이라 콤팩트가 아니므로, 콤팩트 집합 밖에 점이 남고 거기서 $d < 2\varepsilon$입니다. 모순입니다. $-d$에도 같은 논법을 쓰면 $d = 0$입니다.

$U$가 유계이고 바깥 공 조건을 만족하면, 유계 열린집합의 그린 함수는 극을 뺀 $\overline{U}$에서 연속이고 $\partial U$에서 $0$입니다. 따라서 값이 $-\varepsilon$ 이하인 점 전체에 극을 더한 집합은 $U$의 콤팩트 부분집합이고, 이 함수도 (ii)의 두 성질을 가집니다.

**(4) 모든 쐐기.** $U$의 점 $z = re^{i\theta}$($0 < \theta < \beta$)에 대하여 $P(z) = r^\kappa e^{i\kappa\theta}$로 둡니다. [[biholomorphic-maps-between-standard-regions|기본 영역 사이의 쌍정칙 함수]]의 (5)의 함수에 $i$를 곱한 것이므로 $P$는 $U$에서 $\mathfrak{H}$로의 쌍정칙 함수입니다. $w \in U$를 고정하고
$$
\varphi(z) = \frac{P(z) - P(w)}{P(z) - \overline{P(w)}}
$$
로 두면 [[cayley-transform|케일리 변환]]의 (1)에 의해 $\varphi$는 $U$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $\varphi(w) = 0$입니다. (3)에 의해 $\mathfrak{G}_U(z, w) = \frac{1}{2\pi}\ln|\varphi(z)|$입니다. $|r^\kappa e^{i\kappa\theta} - t^\kappa e^{\pm i\kappa\psi}|^2 = r^{2\kappa} + t^{2\kappa} - 2r^\kappa t^\kappa\cos\kappa(\theta \mp \psi)$를 넣으면 진술의 식입니다.

## 예시와 반례

:::example[반원판: 호에서 1, 지름에서 0]
$U = \{z \in \mathbb{D} : \operatorname{Im}z > 0\}$에서 조화이고, 열린 지름에서 $0$, 양 끝을 뺀 호에서 $1$인 유계 함수를 구합시다.

**첫째 단계.** $q(z) = \frac{1 + z}{1 - z}$라 합시다. 지름의 점 $-1 < z < 1$은 양의 실수로 갑니다. 호의 점 $e^{it}$은 $q(e^{it}) = i\cot\frac{t}{2}$이므로 양의 허수축으로 갑니다. $U$는 제1사분면으로 갑니다.

**둘째, 셋째 단계.** 사분면에서 실수축에서 $0$, 허수축에서 $1$인 조화함수는 편각을 쓰면 바로 적힙니다. $\frac{2}{\pi}\arg\zeta$이고, [[principal-logarithm|주 로그]]의 허수부이므로 조화입니다.

**넷째 단계.** $z = x_1 + x_2i$이면 $q(z) = \frac{1 - |z|^2 + 2x_2i}{|1 - z|^2}$이므로
$$
u(z) = \frac{2}{\pi}\arctan\frac{2x_2}{1 - x_1^2 - x_2^2}
$$
입니다. 지름에서는 $x_2 = 0$이라 $0$이고, 호에 다가가면 분수가 $\infty$로 가므로 $1$로 갑니다. $z = i/2$에서는 $\frac{2}{\pi}\arctan\frac{4}{3} \approx 0.590$입니다.

두 끝 $\pm 1$에서는 경계값이 뛰므로 $u$는 거기까지 연속이 아닙니다. (2)는 연속인 경계값에 대한 것이라 이 예의 유일성까지 말해 주지는 않습니다.
:::

:::example[푸아송 방정식: 원판을 이차식으로 옮긴 영역]
$F(\zeta) = \zeta + \frac{1}{4}\zeta^2$이고 $U = F(\mathbb{D})$라 합시다. $\zeta_1, \zeta_2 \in \mathbb{D}$이면
$$
\begin{aligned}
&F(\zeta_1) - F(\zeta_2) \\
&\quad = (\zeta_1 - \zeta_2)\Bigl(1 + \frac{\zeta_1 + \zeta_2}{4}\Bigr)
\end{aligned}
$$
이고 둘째 인수는 $0$이 아니므로 $F$는 단사입니다. $U$에서 $\operatorname{lap}u = 1$, 경계에서 $0$인 $u$를 구합시다.

$v = u \circ F$의 방정식은 $\operatorname{lap}v = |F'(\zeta)|^2 = |1 + \frac{1}{2}\zeta|^2 = 1 + \operatorname{Re}\zeta + \frac{1}{4}|\zeta|^2$입니다. $\rho = |\zeta|$로 쓰면 $\rho^2$, $\rho^2\operatorname{Re}\zeta$, $\rho^4$의 라플라시안은 차례로 $4$, $8\operatorname{Re}\zeta$, $16\rho^2$입니다. 여기에 원에서 $0$이 되도록 조화함수를 더하면
$$
\begin{aligned}
v(\zeta) &= \frac{\rho^2 - 1}{4} + \frac{(\rho^2 - 1)\operatorname{Re}\zeta}{8} \\
&\quad + \frac{\rho^4 - 1}{64}
\end{aligned}
$$
입니다. 구하는 해는 $u = v \circ F^{-1}$입니다. $F(0) = 0$이므로 $u(0) = -\frac{1}{4} - \frac{1}{64} = -\frac{17}{64}$입니다.
:::

:::example[벌어진 각이 120도인 쐐기]
[[method-of-images|영상법]]의 (4)에 의해 이 쐐기의 그린 함수는 점전하 유한 개로 적을 수 없습니다. 여기서는 $\beta = \frac{2\pi}{3}$, $\kappa = \frac{3}{2}$을 (4)에 넣으면 됩니다. 극과 점이 모두 가운데 반직선 $\theta = \psi = \frac{\pi}{3}$에 있으면 $\cos\kappa(\theta - \psi) = 1$, $\cos\kappa(\theta + \psi) = \cos\pi = -1$이므로
$$
\mathfrak{G}_U(z, w) = \frac{1}{2\pi}\ln\frac{|r^{3/2} - t^{3/2}|}{r^{3/2} + t^{3/2}}
$$
입니다. $t = 1$, $r = 4$이면 $\frac{1}{2\pi}\ln\frac{7}{9} \approx -0.0400$입니다.

경계값 문제도 같습니다. 쐐기 $0 < \theta < \beta$의 변 $\theta = 0$에서 $0$, $\theta = \beta$에서 $1$인 유계 조화함수로 $\theta/\beta$가 있습니다.
:::

:::example[띠]
$U = \{z : 0 < \operatorname{Re}z < L\}$이면 $P(z) = e^{i\pi z/L}$이 $U$를 $\mathfrak{H}$로 보내는 쌍정칙 함수입니다. $i\pi z/L$의 허수부가 $0$과 $\pi$ 사이를 움직이기 때문입니다([[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (2)). 쐐기에서와 같이 하면
$$
\mathfrak{G}_U(z, w) = \frac{1}{2\pi}\ln\left|\frac{P(z) - P(w)}{P(z) - \overline{P(w)}}\right|
$$
입니다. 이것은 [[images-in-a-slab|판 사이의 영상]]의 (4)에서 무한히 많은 점전하를 더해 얻은 함수입니다. 그 항목의 증명에 나오는 두 함수의 비가 바로 이 분수입니다.
:::

:::counterexample[오른쪽 변의 인수를 잊은 풀이]
$U$가 중심이 $0$이고 반지름이 $2$인 원판이고 $\operatorname{lap}u = 1$, 경계에서 $0$이라 합시다. $F(\zeta) = 2\zeta$로 단위원판에 옮깁니다.

인수를 잊고 $\operatorname{lap}v = 1$을 풀면 $v = \frac{|\zeta|^2 - 1}{4}$이고 중심의 값은 $-\frac{1}{4}$입니다. 바른 식은 $\operatorname{lap}v = |F'|^2 = 4$이고 $v = |\zeta|^2 - 1$이므로 중심의 값은 $-1$입니다. $u = \frac{|z|^2 - 4}{4}$를 직접 넣어 보면 뒤의 것이 맞습니다. 라플라스 방정식에서는 이 실수가 드러나지 않습니다. 오른쪽이 $0$이면 인수를 곱해도 $0$이기 때문입니다.
:::

:::counterexample[구멍이 있는 영역]
고리 $\{z : 1 < |z| < 2\}$에는 이 방법을 쓸 수 없습니다. 쌍정칙 함수는 위상동형사상이므로 단일연결이 아닌 영역을 원판으로 보내지 못합니다. 고리의 문제가 풀리지 않는다는 뜻은 아닙니다. 경계가 두 동심원이므로 변수분리가 통합니다.
:::

## 확인 질문

:::check[상반평면 $\mathfrak{H}$에서 (3)의 식은 반평면의 그린 함수와 같습니까?]
같습니다. $\beta = \pi$인 쐐기이므로 (4)에서 $\kappa = 1$이고 $\mathfrak{G}_U(z, w) = \frac{1}{2\pi}\ln\left|\frac{z - w}{z - \overline{w}}\right|$입니다. 분모는 실수축에 대해 반사한 점까지의 거리입니다.
:::

:::check[평면에서 반직선 하나를 뺀 영역, 곧 $\beta = 2\pi$인 쐐기에서 가운데 반직선 위의 두 점 $z = -4$, $w = -1$에 대한 그린 함수의 값은 얼마입니까?]
$\kappa = \frac{1}{2}$, $\theta = \psi = \pi$, $r = 4$, $t = 1$입니다. $\cos 0 = 1$, $\cos\pi = -1$이므로
$$
\begin{aligned}
\mathfrak{G}_U(-4, -1) &= \frac{1}{4\pi}\ln\frac{(2 - 1)^2}{(2 + 1)^2} \\
&= -\frac{\ln 3}{2\pi} \approx -0.175
\end{aligned}
$$
입니다.
:::
