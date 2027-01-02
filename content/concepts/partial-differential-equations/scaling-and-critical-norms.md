---
title: 크기 바꾸기와 임계 노름
title_en: Scaling and Critical Norms
aliases: [임계 노름, 크기 바꾸기에 변하지 않는 노름, 초임계, 점성을 1로 맞추기, critical norm, scale-invariant norm, supercritical, scaling of the Navier–Stokes equations]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35B33", "76D05"]
level: grad
summary: 나비에–스토크스 방정식의 해를 같은 점성의 해로 옮기는 크기 바꾸기에서 에너지와 기울기의 크기가 어떻게 변하는지 계산한다. 변하지 않는 곱은 평면에서는 에너지 하나이고 3차원에서는 에너지와 기울기를 같은 제곱으로 곱한 것이다. 3차원에서는 에너지를 아무리 작게 해도 기울기를 누를 수 없다.
proof: full
requires: [finite-sum-of-reals, square-integrable-functions-on-an-open-set, reynolds-number-and-scaling, periodic-flows-by-fourier-series, change-of-variables-on-open-sets, solenoidal-spaces, symmetry-of-mixed-partial-derivatives]
sources:
  - ref: ozanski-pooley-leray-review
    loc: "3.3절, 따름정리 3.13 (p.35), 1절의 점성에 관한 글 (p.4)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 ‖u₀‖‖∇u₀‖ 가 작으면 강한 해가 끝나지 않는다고 적는다. 이 곱이 (1)의 (iii)에서 변하지 않는 곱이다. 출처는 ν = 1 인 경우만 쓰고 다른 ν 는 크기 바꾸기로 얻는다고 적는다. 출처가 적은 식은 u(νx, νt), p(νx, νt) 이고 이 항목의 (4)의 식은 νw(x, νt), ν²q(x, νt) 이다. (1)–(4)의 진술을 이 꼴로 적은 것과 증명은 이 사이트에서 했다."
  - ref: schoeffel-fluid-mechanics
    loc: "§12 (p.50), §14 의 끝 (p.76)"
    checked: original
    note: "출처는 v 를 λv(λx, λ²t) 로 바꾸어도 방정식이 변하지 않는다고 적는다. 시각 0 에서 본 것이 이 항목의 v_λ 이다. 3차원에서 속도와 기울기의 크기의 곱이 작으면 해가 끝나지 않는다는 것도 적으며, 그 곱이 (1)의 (iii)의 곱이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이다. 성분이 $C_c^\infty(\mathbb{R}^n)$의 원소인 벡터장 $v$에 대하여 ($C_c^\infty(\mathbb{R}^n)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것)
$$
\begin{gathered}
\lVert v \rVert^2 = \int_{\mathbb{R}^n}|v|^2, \\
\lVert Dv \rVert^2 = \sum_{i=1}^{n}\sum_{j=1}^{n}\int_{\mathbb{R}^n}(\partial_jv_i)^2, \\
\lVert v \rVert_\infty = \max_{x \in \mathbb{R}^n}|v(x)|
\end{gathered}
$$
로 쓴다. $\lambda > 0$일 때
$$
v_\lambda(x) = \lambda\,v(\lambda x)
$$
로 쓴다. 이것은 나비에–스토크스 방정식의 해를 같은 동점성계수의 해로 옮기는 [[reynolds-number-and-scaling|크기 바꾸기]]의 (3)의 $u_\lambda$를 시각 $0$에서 본 것이다. 주기 상자에서는 [[periodic-flows-by-fourier-series|주기 흐름의 푸리에 계수]]의 $\lVert u \rVert_s$, $\mathsf{A}(u)$를 쓴다. 다음이 성립한다.

1. (**전체 공간에서 변하는 비율**) $v$가 위와 같고 $\lambda > 0$이라 하자.
   - (i) $\operatorname{div} v = 0$이면 $\operatorname{div} v_\lambda = 0$이다.
   - (ii) $\lVert v_\lambda \rVert_\infty = \lambda\lVert v \rVert_\infty$이고
     $$
     \begin{aligned}
     \lVert v_\lambda \rVert^2 &= \lambda^{2-n}\lVert v \rVert^2, \\
     \lVert Dv_\lambda \rVert^2 &= \lambda^{4-n}\lVert Dv \rVert^2, \\
     \lVert \operatorname{lap} v_\lambda \rVert^2 &= \lambda^{6-n}\lVert \operatorname{lap} v \rVert^2
     \end{aligned}
     $$
     이다.
   - (iii) $v \ne 0$이고 $a, b$가 실수라 하자. 모든 $\lambda > 0$에서 $\lVert v_\lambda \rVert^a\lVert Dv_\lambda \rVert^b = \lVert v \rVert^a\lVert Dv \rVert^b$인 것은 정확히 $a(2 - n) + b(4 - n) = 0$일 때이다. 곧 $n = 2$이면 $b = 0$일 때이고, $n = 3$이면 $a = b$일 때이다.
2. (**주기 상자에서**) $u \in H_{\mathrm{per}}$이고 $m$이 자연수라 하자. 푸리에 계수가 $\widehat{u_m}(mk) = m\,\widehat{u}(k)$($k \in \Lambda$)이고 나머지는 $0$인 $u_m \in H_{\mathrm{per}}$가 있다. $u$가 주기가 $2\pi$인 연속 벡터장 $\widetilde{u}$가 주는 원소이면 $u_m$은 $m\,\widetilde{u}(mx)$가 주는 원소이다. 모든 $s$에서
   $$
   \begin{aligned}
   \lVert u_m \rVert_s &= m^{1+s}\lVert u \rVert_s, \\
   \mathsf{A}(u_m) &= m\,\mathsf{A}(u)
   \end{aligned}
   $$
   이다.
3. (**3차원의 에너지는 기울기를 누르지 못한다**) $n = 3$이라 하자. 모든 양수 $\varepsilon$, $K$에 대하여, 성분이 $C_c^\infty(\mathbb{R}^3)$의 원소이고 $\operatorname{div} v = 0$, $\lVert v \rVert < \varepsilon$, $\lVert Dv \rVert > K$인 $v$가 있다. 이와 함께 $\lVert v \rVert\lVert Dv \rVert$를 $\varepsilon$, $K$와 관계없는 수로 잡을 수 있다.
4. (**점성을 1로 맞추기**) $\nu > 0$이고 $(w, q)$가 동점성계수가 $1$이고 힘이 $0$인 나비에–스토크스 방정식의 $\Omega \times I$에서의 고전적 해라 하자. $\nu t \in I$일 때
   $$
   \begin{aligned}
   u(x, t) &= \nu\,w(x, \nu t), \\
   p(x, t) &= \nu^2q(x, \nu t)
   \end{aligned}
   $$
   로 두면 $(u, p)$는 동점성계수가 $\nu$인 방정식의 고전적 해이다. 이 대응은 일대일이고, 시각마다 속도의 노름은 $\nu$배가 된다.
:::

:::english
Let $n \in \{2, 3\}$. For a vector field $v$ whose components lie in $C_c^\infty(\mathbb{R}^n)$ write $\lVert v \rVert^2 = \int_{\mathbb{R}^n}|v|^2$, $\lVert Dv \rVert^2 = \sum_{i,j}\int_{\mathbb{R}^n}(\partial_jv_i)^2$ and $\lVert v \rVert_\infty = \max_{x \in \mathbb{R}^n}|v(x)|$. For $\lambda > 0$ write $v_\lambda(x) = \lambda\,v(\lambda x)$. This is the $u_\lambda$ of (3) of the entry on the Reynolds number and scaling, which carries solutions of the Navier–Stokes equations to solutions with the same kinematic viscosity, seen at time $0$. In the periodic box we use the $\lVert u \rVert_s$ and $\mathsf{A}(u)$ of the entry on the Fourier coefficients of periodic flows. The following hold.

1. (The rates on the whole space) Let $v$ be as above and $\lambda > 0$.
   - (i) If $\operatorname{div} v = 0$, then $\operatorname{div} v_\lambda = 0$.
   - (ii) $\lVert v_\lambda \rVert_\infty = \lambda\lVert v \rVert_\infty$, $\lVert v_\lambda \rVert^2 = \lambda^{2-n}\lVert v \rVert^2$, $\lVert Dv_\lambda \rVert^2 = \lambda^{4-n}\lVert Dv \rVert^2$ and $\lVert \operatorname{lap} v_\lambda \rVert^2 = \lambda^{6-n}\lVert \operatorname{lap} v \rVert^2$.
   - (iii) Let $v \ne 0$ and let $a, b$ be real. Then $\lVert v_\lambda \rVert^a\lVert Dv_\lambda \rVert^b = \lVert v \rVert^a\lVert Dv \rVert^b$ for all $\lambda > 0$ exactly when $a(2 - n) + b(4 - n) = 0$; that is, when $b = 0$ if $n = 2$, and when $a = b$ if $n = 3$.
2. (In the periodic box) Let $u \in H_{\mathrm{per}}$ and let $m$ be a natural number. There is $u_m \in H_{\mathrm{per}}$ with Fourier coefficients $\widehat{u_m}(mk) = m\,\widehat{u}(k)$ for $k \in \Lambda$ and all others $0$. If $u$ is given by a continuous vector field $\widetilde{u}$ with period $2\pi$, then $u_m$ is given by $m\,\widetilde{u}(mx)$. For all $s$ we have $\lVert u_m \rVert_s = m^{1+s}\lVert u \rVert_s$, and $\mathsf{A}(u_m) = m\,\mathsf{A}(u)$.
3. (In three dimensions the energy does not control the gradient) Let $n = 3$. For all positive $\varepsilon$, $K$ there is $v$ with components in $C_c^\infty(\mathbb{R}^3)$, $\operatorname{div} v = 0$, $\lVert v \rVert < \varepsilon$ and $\lVert Dv \rVert > K$. Moreover $\lVert v \rVert\lVert Dv \rVert$ can be taken to be a number independent of $\varepsilon$ and $K$.
4. (Normalizing the viscosity) Let $\nu > 0$ and let $(w, q)$ be a classical solution on $\Omega \times I$ of the Navier–Stokes equations with kinematic viscosity $1$ and no force. For $\nu t \in I$ put $u(x, t) = \nu\,w(x, \nu t)$ and $p(x, t) = \nu^2q(x, \nu t)$. Then $(u, p)$ is a classical solution of the equations with kinematic viscosity $\nu$. This correspondence is one-to-one, and at each time the norms of the velocity are multiplied by $\nu$.
:::

## 직관

나비에–스토크스 방정식은 현미경으로 들여다보아도 같은 모양입니다. 공간을 $\lambda$배 확대하면서 시간을 $\lambda^2$배로 늘이고 속도를 $\lambda$배로 읽으면, 확대해서 본 흐름도 같은 점성의 방정식을 만족합니다. 그렇다면 어떤 크기가 작을 때 해가 좋다는 정리는, 확대해도 변하지 않는 크기로 적혀야 자연스럽습니다. 확대해서 작아지거나 커지는 크기라면, 같은 흐름을 확대해서 보는 것만으로 가정이 생기거나 없어질 것이기 때문입니다. 변하지 않는 크기를 **임계**(critical)라고 부릅니다.

평면에서는 에너지가 바로 그런 크기입니다. 에너지 등식은 언제나 있으므로, 우리가 늘 가진 정보가 꼭 필요한 만큼의 정보입니다. 3차원에서는 사정이 다릅니다. 작은 소용돌이 하나를 크기만 줄이면서 세게 돌리면, 에너지는 $0$으로 가는데 기울기는 끝없이 커집니다. 에너지는 잔 흐름을 보지 못합니다. 이럴 때 에너지가 **초임계**(supercritical)라고 합니다.

3차원에서 변하지 않는 것은 $\lVert v \rVert\lVert Dv \rVert$입니다. 그래서 3차원에서 처음 속도가 작을 때의 정리는 이 곱을 $\nu^2$과 견주는 모양을 합니다. (4)에 의해 속도의 노름은 $\nu$에 비례하므로 두 노름의 곱은 $\nu^2$과 견주어야 합니다.

크기 바꾸기만으로 매끄러운 해가 언제까지나 있는지를 알 수는 없습니다. 이 항목이 말하는 것은 어떤 모양의 어림을 기대할 수 없는지입니다. 3차원에서 처음 에너지만으로 나중의 기울기를 누르려는 어림은, 시각이 $0$에 가까워질 때 나빠져야만 합니다.

## 증명

:::idea
변수 바꾸기이다. 미분 한 번마다 $\lambda$가 하나, 적분 한 번마다 $\lambda^{-n}$이 나온다.
:::

:::hint
$\partial_jv_\lambda(x) = \lambda^2(\partial_jv)(\lambda x)$이다.
:::

:::proof
**1의 증명.** $\partial_jv_\lambda(x) = \lambda^2(\partial_jv)(\lambda x)$이므로 $\operatorname{div} v_\lambda(x) = \lambda^2(\operatorname{div} v)(\lambda x)$이고 (i)이 나온다. $\operatorname{lap} v_\lambda(x) = \lambda^3(\operatorname{lap} v)(\lambda x)$이다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]에 의해 $\int g(\lambda x)\,dx = \lambda^{-n}\int g$이므로, 차례로 $\lambda^2$, $\lambda^4$, $\lambda^6$에 $\lambda^{-n}$을 곱한 비율이 나온다. 최댓값은 $\lambda$배가 된다.

(iii) $v \ne 0$이면 $\lVert v \rVert > 0$이고, $v$는 콤팩트 집합 밖에서 $0$인 상수 아닌 벡터장이므로 $\lVert Dv \rVert > 0$이다. 곱은 $\lambda^{\frac12(a(2-n) + b(4-n))}$배가 되고, 모든 $\lambda > 0$에서 이것이 $1$인 것은 정확히 지수가 $0$일 때이다.

**2의 증명.** $c(mk) = m\,\widehat{u}(k)$, 나머지 $c = 0$으로 정한 $c : \Lambda \to \mathbb{C}^n$은 푸리에 계수 항목의 (1)의 (i)의 조건을 만족한다. $mk \cdot c(mk) = m^2k \cdot \widehat{u}(k) = 0$이고 켤레의 조건도 그대로이기 때문이다. 그러므로 $u_m$이 있고
$$
\begin{aligned}
&\sum_{k \in \Lambda}|mk|^{2s}|m\,\widehat{u}(k)|^2 \\
&\ = m^{2s+2}\sum_{k \in \Lambda}|k|^{2s}|\widehat{u}(k)|^2
\end{aligned}
$$
이다. $\mathsf{A}$도 같다. $\widetilde{u}$가 연속이라 하자. $g(x) = m\,\widetilde{u}(mx)$는 각 변수로 $2\pi/m$만큼 옮겨도 변하지 않으므로, $k$의 모든 성분이 $m$의 배수가 아니면 그 계수는 $0$이다. $k' = mk$이면 $y = mx$로 바꾸고 주기성을 써서 계수가 $m\,\widehat{u}(k)$임을 얻는다. 계수가 모두 같으므로 $g$는 $u_m$을 준다(같은 (1)의 (v)).

**3의 증명.** $0 \ne \chi \in C_c^\infty(\mathbb{R}^3)$을 하나 정하고 $v = (\partial_2\chi, -\partial_1\chi, 0)$이라 하자. 혼합 편도함수의 순서를 바꿀 수 있으므로([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]) $\operatorname{div} v = 0$이다. $v = 0$이면 $\chi$는 $x_1$, $x_2$에 따르지 않는데 콤팩트 집합 밖에서 $0$이므로 $\chi = 0$이 된다. 그래서 $v \ne 0$이다. (1)에 의해 $\lVert v_\lambda \rVert = \lambda^{-1/2}\lVert v \rVert$, $\lVert Dv_\lambda \rVert = \lambda^{1/2}\lVert Dv \rVert$이므로 $\lambda$를 크게 잡으면 되고, 두 수의 곱은 늘 $\lVert v \rVert\lVert Dv \rVert$이다.

**4의 증명.** 모든 항이 $\nu^2$배가 된다. 곧 $\partial_tu = \nu^2\partial_tw$, $(u \cdot \nabla)u = \nu^2(w \cdot \nabla)w$, $\operatorname{grad} p = \nu^2\operatorname{grad} q$이고 $\nu\operatorname{lap} u = \nu^2\operatorname{lap} w$이다. 오른쪽의 값은 시각 $\nu t$에서의 것이다. 거꾸로 $w(x, t) = \nu^{-1}u(x, \nu^{-1}t)$로 되돌릴 수 있다.
:::

## 예시와 반례

:::example[작은 소용돌이]
$n = 3$이고 $\lVert v \rVert = \lVert Dv \rVert = 1$인 벡터장이 있다고 합시다. $\lambda = 10^4$이면 $\lVert v_\lambda \rVert = 10^{-2}$이고 $\lVert Dv_\lambda \rVert = 10^2$입니다. 에너지는 만분의 일로 줄었지만 기울기의 제곱은 만 배가 되었습니다. 곱은 $1$ 그대로입니다.
:::

:::example[평면의 소용돌이]
$n = 2$이면 $\lVert v_\lambda \rVert = \lVert v \rVert$입니다. 소용돌이를 작게 만들면서 에너지를 $0$으로 보낼 수 없습니다. $\lVert Dv_\lambda \rVert = \lambda\lVert Dv \rVert$는 커지지만, 에너지가 작다는 조건은 확대해도 그대로 남습니다.
:::

:::example[주기 상자의 물결]
$\widetilde{u}(x) = (\sin x_2, 0, 0)$에서 만든 $u_m$은 $m(\sin mx_2, 0, 0)$이 줍니다. $\lVert u_m \rVert_0$은 $m$배가 되었습니다. (1)에서는 $n = 3$일 때 에너지가 줄었는데 여기서는 늘었습니다. 주기 상자에서는 작아진 무늬가 $m^3$개 들어차기 때문이고, 무늬 하나의 몫으로 나누면 (1)의 비율과 같습니다. 이 $u_m$에서도 $\lVert u_m \rVert_0\lVert u_m \rVert_1$을 $m^3$으로 나누면 $m$과 관계없는 수입니다.
:::

:::counterexample[변하지 않는다고 눌리는 것은 아니다]
$n = 2$에서 에너지는 크기 바꾸기에 변하지 않고 시각이 지나며 늘지도 않습니다. 그래도 에너지만으로 $\lVert Dv \rVert$를 누를 수는 없습니다. $\lVert v_\lambda \rVert$는 그대로인데 $\lVert Dv_\lambda \rVert$는 $\lambda$배가 되기 때문입니다. 임계인 크기가 유한하다는 것과 그 크기가 작다는 것도 다릅니다.
:::

:::counterexample[방정식을 지키지 않는 크기 바꾸기]
$w(x, t) = u(\lambda x, \lambda^2t)$처럼 속도를 $\lambda$배 하지 않으면 $\partial_tw$와 $\nu\operatorname{lap} w$는 $\lambda^2$배인데 $(w \cdot \nabla)w$는 $\lambda$배입니다. $\lambda \ne 1$이면 대류항이 $0$이 아닌 해는 해로 가지 않습니다. 스토크스 방정식은 선형이므로 속도에 어떤 수를 곱해도 되지만, 나비에–스토크스 방정식에서는 곱하는 수가 정해집니다.
:::

## 확인 질문

:::check[$n = 3$에서 $\lVert v \rVert^a\lVert \operatorname{lap} v \rVert^b$가 크기 바꾸기에 변하지 않으려면 $a$와 $b$는 어떤 관계여야 하는가?]
$\lVert v_\lambda \rVert = \lambda^{-1/2}\lVert v \rVert$이고 $\lVert \operatorname{lap} v_\lambda \rVert = \lambda^{3/2}\lVert \operatorname{lap} v \rVert$이므로 $-\frac{a}{2} + \frac{3b}{2} = 0$, 곧 $a = 3b$입니다.
:::

:::check[3차원의 어떤 정리가 "$\lVert Dv \rVert \le c\,\nu$이면 해가 언제까지나 매끄럽다"는 모양이라고 하자. 단위를 따져 보면 전체 공간에서 무엇이 이상한가?]
$\lVert Dv \rVert$는 크기 바꾸기에 변합니다. 어떤 $v$든 $\lambda$를 작게 하면 $\lVert Dv_\lambda \rVert = \lambda^{1/2}\lVert Dv \rVert$가 $c\,\nu$ 이하가 되고, 매끄러운 해가 언제까지나 있다는 것은 크기 바꾸기에 변하지 않습니다. 그러므로 이 정리는 모든 $v$에서 해가 매끄럽다는 말이 되어 버립니다. 주기 상자에서는 상자의 크기가 정해져 있으므로 이런 꼴의 정리가 있어도 이상하지 않습니다.
:::
