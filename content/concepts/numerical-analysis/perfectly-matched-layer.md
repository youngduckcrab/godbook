---
title: 완전 정합층
title_en: The Perfectly Matched Layer
aliases: [PML, 완전 정합 흡수층, 복소 좌표 늘이기, perfectly matched layer, complex coordinate stretching]
kind: method
field: numerical-analysis
msc: ["65N06", "65N99", "78M20"]
level: grad
summary: "계산 영역의 끝에 좌표를 복소수로 늘인 층을 붙여 나가는 파동을 줄인다. 1차원과 도파관에서 층의 경계에서는 반사가 전혀 없고 층을 끊은 데서 오는 반사는 지수함수로 작다는 것, 소멸 모드와 차단에서는 그렇지 않다는 것, 격자로 바꾸면 반사가 다시 생긴다는 것을 식으로 계산한다."
requires: [waveguide-modes-and-cutoff, helmholtz-equation-on-an-interval, finite-differences-for-the-helmholtz-equation, reflection-of-plane-waves, artificial-boundary-conditions, dirichlet-eigenvalues-of-a-bounded-open-set, complex-l2-and-sobolev-spaces, leibniz-integral-rule, complex-valued-products-and-integration-by-parts, derivative-of-complex-valued-function, derivative-and-monotonicity, complex-exponential-function, modulus-of-complex-number]
sources:
  - ref: johnson-perfectly-matched-layers
    loc: "3.2절 식 (7), (8), pp.8–9; 3.3절, p.9; 5절과 6절 식 (9), pp.13–14; 7.1절, p.14; 7.2절과 7.3절, pp.15–16"
    checked: original
    note: "출처는 ∂/∂x 를 (1 + iσ_x/ω)^{-1} ∂/∂x 로 바꾸는 것을 완전 정합층으로 설명하고, 층의 끝을 디리클레 조건의 벽으로 끊었을 때의 영향이 지수함수로 작다는 것, 소멸파에는 도움이 되지 않고 실수로 늘이면 도움이 된다는 것, 격자로 바꾸면 반사가 생기므로 흡수를 이차나 삼차로 천천히 켠다는 것, 스치는 각과 x 에 따라 변하는 매질에서의 실패를 말로 적는다. 이 항목의 s 는 그 1 + iσ_x/ω 를 실수 늘이기까지 넣어 적은 것이다. (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
  - ref: ortiz-saavedra-londono-cartesian-pml
    loc: "초록, pp.1–2; 1절, p.2"
    checked: original
    note: "출처는 속력이 자리에 따라 변하는 평면의 헬름홀츠 방정식에서 직사각형의 완전 정합층을 준 문제에 해가 하나 있고 본래의 해로 지수함수로 수렴한다는 것을 다룬다. 이 항목은 그 결과를 쓰지 않는다. 진술의 끝에서 다루지 않는다고 적은, 두 방향으로 늘인 층의 존재와 수렴이 이 출처의 주제이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 반사율·상수·표의 값을 따로 계산해 맞추어 보았다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell, L > 0$이고 $X = \ell + L$이다. $[0, \ell]$이 답을 알고 싶은 곳, $[\ell, X]$가 덧붙인 층이다. 복소수의 지수함수는 [[complex-exponential-function|복소수에서의 exp]]의 것이고 $i$는 허수단위이다.

**늘인 좌표.** 함수 $s : [0, X] \to \mathbb{C}$는 $[0, \ell)$에서 $1$이고, $[\ell, X]$에서 $s = \tau + i\alpha$이다. $\tau \ge 1$과 $\alpha \ge 0$은 유한 개의 점에서만 뛰는 조각마다 연속인 함수이다. 조각마다 연속이라는 것은 나눈 구간마다 닫힌구간의 연속함수로 늘어난다는 뜻이다.
$$
\begin{gathered}
\widetilde{x}(x) = \int_0^xs, \\
\Lambda = \int_\ell^X\tau, \quad \mathsf{A} = \int_\ell^X\alpha
\end{gathered}
$$
로 둔다. $\widetilde{x}(X) = \ell + \Lambda + i\mathsf{A}$이고 $\Lambda \ge L$이다.

**층의 방정식.** $\beta$는 복소수이고 $f : [0, X] \to \mathbb{C}$는 $[0, \ell]$에서 연속이고 층에서 $0$이다. $u$와 $p$가 $[0, X]$에서 연속이고 나눈 구간마다 연속미분가능하며
$$
u' = sp, \quad p' = -\beta^2su - f
$$
일 때 $u$를 층의 방정식의 해라 한다. $p = s^{-1}u'$을 없애면 $-(s^{-1}u')' - \beta^2su = f$이고, $[0, \ell]$에서는 $-u'' - \beta^2u = f$이다. 본래의 방정식에서 $\frac{d}{dx}$를 $\frac1s\frac{d}{dx}$로 바꾼 것이다. $\alpha > 0$인 이런 층을 **완전 정합층**(perfectly matched layer, PML)이라 한다.

**쓸 수 있는 때.** 계산 영역의 끝 가까이에서 매질이 그 끝에 수직인 방향으로 변하지 않고, 나가는 파동의 그 방향의 파수 $\beta$가 $0$에서 떨어져 있을 때 쓴다. 차분법에도 유한요소법에도 쓸 수 있다.

**절차.**

- 첫째, 나가는 파동의 파수 가운데 가장 작은 $\beta$를 어림하고, 허용할 오차에 맞추어 $e^{-2\beta\mathsf{A}}$가 충분히 작도록 $\mathsf{A}$를 정한다.
- 둘째, 층의 두께 $L$을 정하고, $\alpha$를 층의 입구에서 $0$으로 시작하여 천천히 커지게 잡는다. 흔히 $\alpha(x) = \frac{3\mathsf{A}}{L}\bigl(\frac{x - \ell}{L}\bigr)^2$으로 둔다.
- 셋째, 방정식의 $\frac{d}{dx}$를 $\frac1s\frac{d}{dx}$로 바꾸고 $x = X$에서 $u = 0$으로 둔다.
- 넷째, 본래의 영역과 층을 함께 나누어 연립방정식을 풀고, $[0, \ell]$의 값만 쓴다.
- 다섯째, $h$를 줄이고 $L$을 늘려 답이 달라지는지 본다.

**안 되는 때.** $\beta$가 $0$에 가까우면, 곧 차단 진동수에 가깝거나 파동이 층을 스치듯 지나가면 (2)의 지수가 작아 파동이 거의 줄지 않는다. 소멸 모드는 $\alpha$를 키워도 더 빨리 줄지 않는다. 매질이 층을 가로지르는 방향으로 변하면 좌표를 늘인다는 생각을 쓸 수 없다. 칸이 거친데 $\alpha$를 크게 하면 층의 입구에서 파동이 되돌아온다((4)).

다음이 성립한다. (1), (2), (4), (5)는 1차원, (3)은 2차원의 진술이다.

1. (**층의 입구에는 반사가 없다**) $\beta \ne 0$이라 하자.
   - (i) $f = 0$인 층의 방정식의 해는 $c_1e^{i\beta\widetilde{x}} + c_2e^{-i\beta\widetilde{x}}$($c_1, c_2 \in \mathbb{C}$) 전체이다. $c_1$, $c_2$는 $u$가 정한다.
   - (ii) $u$가 $[0, \ell]$에서 두 번 연속미분가능하고 $-u'' - \beta^2u = f$, $u'(\ell) = i\beta u(\ell)$이면, 층에서 $u(\ell)e^{i\beta(\widetilde{x} - \ell)}$로 이은 함수는 층의 방정식의 해이다. 나가는 해가 $[0, \ell]$에서 조금도 바뀌지 않고 층으로 들어간다.
2. (**끊은 층**) $\beta > 0$이거나, $\kappa > 0$이 있어 $\beta = i\kappa$라 하자. $\mathsf{r} = e^{2i\beta\widetilde{x}(X)}$라 하면
   $$
   |\mathsf{r}| =
   \begin{cases}
   e^{-2\beta\mathsf{A}} & (\beta > 0), \\
   e^{-2\kappa(\ell + \Lambda)} & (\beta = i\kappa)
   \end{cases}
   $$
   이다. $g \in \mathbb{C}$라 하고, $[0, \ell]$에서 $-u'' - \beta^2u = f$, $u(0) = g$, $u'(\ell) = i\beta u(\ell)$인 하나뿐인 해를 $u$라 하자. $\mathsf{r} \ne 1$이면 $u_L(0) = g$, $u_L(X) = 0$인 층의 방정식의 해 $u_L$은 하나이고, $0 \le x \le \ell$에서
   $$
   \begin{aligned}
   &u_L(x) - u(x) \\
   &\ = \frac{2i\,\mathsf{r}}{1 - \mathsf{r}}\,e^{-i\beta\ell}u(\ell)\sin(\beta x)
   \end{aligned}
   $$
   이다. 특히 $0 \le x \le \ell$에서 다음이 성립한다.
   - (i) $\beta > 0$이고 $\mathsf{A} > 0$이면
     $$
     |u_L - u| \le \frac{2e^{-2\beta\mathsf{A}}}{1 - e^{-2\beta\mathsf{A}}}\,|u(\ell)|
     $$
     이다.
   - (ii) $\beta = i\kappa$이고 $f = 0$이면
     $$
     |u_L - u| \le \frac{e^{-\kappa(\ell + 2\Lambda)}}{1 - e^{-2\kappa(\ell + \Lambda)}}\,|g|
     $$
     이다. 오른쪽에 $\alpha$는 나타나지 않는다.
3. (**도파관**) $H$, $\mu_m$, $\beta_m$은 [[waveguide-modes-and-cutoff|도파관의 모드와 차단]]의 것이고 $k > 0$, $\mathsf{A} > 0$이다. 부드러운 벽이면 $m \ge 1$이고 $Y_m(y) = \sin(\mu_my)$, 단단한 벽이면 $m \ge 0$이고 $Y_m(y) = \cos(\mu_my)$라 한다. 유한 개의 $m$에 대한 합 $g = \sum_mg_mY_m$이 주어졌다. $[0, H] \times [0, X]$에서 연속인 $u$, $p$로서, $[0, X]$를 나눈 구간마다 만드는 닫힌 직사각형에서 $\partial_xu$, $\partial_xp$, $\partial_yu$, $\partial_y^2u$가 연속이고(경계로 연속으로 늘어난다는 뜻이다)
   $$
   \begin{aligned}
   \partial_xu &= sp, \\
   \partial_xp &= -s(\partial_y^2u + k^2u)
   \end{aligned}
   $$
   이며 두 벽의 조건과 $u(y, 0) = g(y)$, $u(y, X) = 0$을 만족하는 $u$를 찾는다. 이런 $u$는 정확히 하나이고
   $$
   u(y, x) = \sum_mg_mY_m(y)\,w_m(x)
   $$
   이다. $\beta_m \ne 0$이면 $w_m$은 $\beta = \beta_m$, $f = 0$, $g = 1$인 (2)의 $u_L$이다.
   - (i) 전파하는 모드의 오차 $|w_m(x) - e^{i\beta_mx}|$는 $0 \le x \le \ell$에서 $\frac{2e^{-2\beta_m\mathsf{A}}}{1 - e^{-2\beta_m\mathsf{A}}}$ 이하이다. 소멸 모드의 오차는 $\kappa = |\beta_m|$인 (2)의 (ii)의 것이다.
   - (ii) (차단) $k = \mu_m$이면 $w_m(x) = 1 - \frac{\widetilde{x}(x)}{\widetilde{x}(X)}$이다. 관을 따라 변하지 않는 해 $Y_m(y)$와의 차의 계수는 $0 \le x \le \ell$에서 크기가 $\frac{x}{|\widetilde{x}(X)|}$이므로, $\mathsf{A}$를 키워도 $\frac{1}{\mathsf{A}}$의 빠르기로만 줄어든다.
4. (**격자의 층에는 반사가 있다**) $\beta, h > 0$이고 $t = \beta h < 2$라 하자. 정수 $j$마다 $s_{j+1/2}$은 $j < 0$이면 $1$, $j \ge 0$이면 $s_* = \tau_* + i\alpha_*$($\tau_* \ge 1$, $\alpha_* > 0$은 상수)이고, $s_j = \frac12(s_{j-1/2} + s_{j+1/2})$이다. 모든 정수 $j$에서
   $$
   \begin{aligned}
   &-\frac{U_{j+1} - U_j}{s_{j+1/2}} + \frac{U_j - U_{j-1}}{s_{j-1/2}} \\
   &\quad - t^2s_jU_j = 0
   \end{aligned}
   $$
   인 복소수의 열을 생각한다. $0 < \theta < \pi$, $\sin\frac\theta2 = \frac t2$라 하고
   $$
   \begin{aligned}
   a &= \sqrt{1 - \frac{t^2}{4}}, \\
   b^2 &= 1 - \frac{s_*^2t^2}{4}, \quad \operatorname{Re}b > 0
   \end{aligned}
   $$
   이라 하자. 이런 $b$는 하나이다.
   - (i) $j \le 0$에서 $U_j = e^{ij\theta} + \varrho_he^{-ij\theta}$이고 $j \to \infty$일 때 유계인 해와 복소수 $\varrho_h$는 하나씩 있고
     $$
     \varrho_h = \frac{a - b}{a + b} = \frac{t^2(s_*^2 - 1)}{4(a + b)^2}
     $$
     이다. $0 < |\varrho_h| < 1$이다.
   - (ii) $s_*$를 고정하고 $t \to 0$이면 $\frac{\varrho_h}{t^2} \to \frac{s_*^2 - 1}{16}$이다.
   - (iii) $t$와 $\tau_*$를 고정하고 $\alpha_* \to \infty$이면 $\varrho_h \to -1$이다.
5. (**유일성**) $\beta$가 (2)와 같다고 하자. $f = 0$이고 $u(0) = u(X) = 0$인 층의 방정식의 해가 $0$뿐인 것은 정확히 $\mathsf{r} \ne 1$일 때이다. $\beta > 0$이고 $\mathsf{A} > 0$이면, 또 $\beta = i\kappa$이면 언제나 그렇다. $\beta > 0$이고 $\mathsf{A} = 0$이면 $\beta(\ell + \Lambda)$가 $\pi$의 정수배일 때 $0$이 아닌 해가 있다.

둘 이상의 방향으로 좌표를 늘인 층이나 공 모양의 층에서 해가 하나 있고 본래의 해로 수렴한다는 것은 여기서 증명하지 않는다.
:::

:::english
Let $\ell, L > 0$ and $X = \ell + L$. The interval $[0, \ell]$ is where we want the answer, and $[\ell, X]$ is the added layer. The exponential function is the complex one and $i$ is the imaginary unit.

**The stretched coordinate.** The function $s : [0, X] \to \mathbb{C}$ is $1$ on $[0, \ell)$ and $s = \tau + i\alpha$ on $[\ell, X]$. Here $\tau \ge 1$ and $\alpha \ge 0$ are piecewise continuous functions that jump only at finitely many points. Piecewise continuous means that on each interval of the subdivision they extend to continuous functions on the closed interval. Put
$$
\begin{gathered}
\widetilde{x}(x) = \int_0^xs, \\
\Lambda = \int_\ell^X\tau, \quad \mathsf{A} = \int_\ell^X\alpha .
\end{gathered}
$$
Then $\widetilde{x}(X) = \ell + \Lambda + i\mathsf{A}$ and $\Lambda \ge L$.

**The layer equation.** Let $\beta$ be a complex number and let $f : [0, X] \to \mathbb{C}$ be continuous on $[0, \ell]$ and $0$ in the layer. We call $u$ a solution of the layer equation if $u$ and $p$ are continuous on $[0, X]$, continuously differentiable on each interval of the subdivision, and
$$
u' = sp, \quad p' = -\beta^2su - f .
$$
Eliminating $p = s^{-1}u'$ gives $-(s^{-1}u')' - \beta^2su = f$, and on $[0, \ell]$ this is $-u'' - \beta^2u = f$. It is the original equation with $\frac{d}{dx}$ replaced by $\frac1s\frac{d}{dx}$. Such a layer with $\alpha > 0$ is called a perfectly matched layer (PML).

**When it applies.** The method is used when, near the end of the computational domain, the medium does not vary in the direction perpendicular to that end, and the wavenumbers $\beta$ of the outgoing waves in that direction stay away from $0$. It can be used both with finite differences and with finite elements.

**Procedure.**

- First, estimate the smallest wavenumber $\beta$ of the outgoing waves and choose $\mathsf{A}$ so that $e^{-2\beta\mathsf{A}}$ is small enough for the error allowed.
- Second, choose the thickness $L$ of the layer, and let $\alpha$ start at $0$ at the entrance of the layer and grow slowly. A common choice is $\alpha(x) = \frac{3\mathsf{A}}{L}\bigl(\frac{x - \ell}{L}\bigr)^2$.
- Third, replace $\frac{d}{dx}$ in the equation by $\frac1s\frac{d}{dx}$ and put $u = 0$ at $x = X$.
- Fourth, divide the original region and the layer together into cells, solve the linear system, and use only the values in $[0, \ell]$.
- Fifth, decrease $h$ and increase $L$ and see whether the answer changes.

**When it fails.** If $\beta$ is close to $0$, that is, near a cutoff frequency or when a wave grazes the layer, the exponent in (2) is small and the wave hardly decays. Evanescent modes do not decay faster when $\alpha$ is increased. If the medium varies in the direction across the layer, the idea of stretching the coordinate cannot be used. If $\alpha$ is large while the cells are coarse, waves are reflected at the entrance of the layer (see (4)).

The following hold. Parts (1), (2), (4), (5) are statements in dimension $1$, and (3) is in dimension $2$.

1. (**No reflection at the entrance of the layer**) Let $\beta \ne 0$.
   - (i) The solutions of the layer equation with $f = 0$ are exactly the functions $c_1e^{i\beta\widetilde{x}} + c_2e^{-i\beta\widetilde{x}}$ with $c_1, c_2 \in \mathbb{C}$. The numbers $c_1$, $c_2$ are determined by $u$.
   - (ii) If $u$ is twice continuously differentiable on $[0, \ell]$ with $-u'' - \beta^2u = f$ and $u'(\ell) = i\beta u(\ell)$, then the function continued by $u(\ell)e^{i\beta(\widetilde{x} - \ell)}$ in the layer is a solution of the layer equation. The outgoing solution enters the layer without being changed at all on $[0, \ell]$.
2. (**The truncated layer**) Let $\beta > 0$, or $\beta = i\kappa$ for some $\kappa > 0$. With $\mathsf{r} = e^{2i\beta\widetilde{x}(X)}$ we have
   $$
   |\mathsf{r}| =
   \begin{cases}
   e^{-2\beta\mathsf{A}} & (\beta > 0), \\
   e^{-2\kappa(\ell + \Lambda)} & (\beta = i\kappa) .
   \end{cases}
   $$
   Let $g \in \mathbb{C}$ and let $u$ be the unique solution on $[0, \ell]$ of $-u'' - \beta^2u = f$, $u(0) = g$, $u'(\ell) = i\beta u(\ell)$. If $\mathsf{r} \ne 1$, there is exactly one solution $u_L$ of the layer equation with $u_L(0) = g$, $u_L(X) = 0$, and for $0 \le x \le \ell$
   $$
   \begin{aligned}
   &u_L(x) - u(x) \\
   &\ = \frac{2i\,\mathsf{r}}{1 - \mathsf{r}}\,e^{-i\beta\ell}u(\ell)\sin(\beta x) .
   \end{aligned}
   $$
   In particular, for $0 \le x \le \ell$ the following hold.
   - (i) If $\beta > 0$ and $\mathsf{A} > 0$, then
     $$
     |u_L - u| \le \frac{2e^{-2\beta\mathsf{A}}}{1 - e^{-2\beta\mathsf{A}}}\,|u(\ell)| .
     $$
   - (ii) If $\beta = i\kappa$ and $f = 0$, then
     $$
     |u_L - u| \le \frac{e^{-\kappa(\ell + 2\Lambda)}}{1 - e^{-2\kappa(\ell + \Lambda)}}\,|g| .
     $$
     The function $\alpha$ does not appear on the right.
3. (**Waveguide**) Let $H$, $\mu_m$, $\beta_m$ be those of the entry on waveguide modes and cutoff, and let $k > 0$, $\mathsf{A} > 0$. For soft walls let $m \ge 1$ and $Y_m(y) = \sin(\mu_my)$; for hard walls let $m \ge 0$ and $Y_m(y) = \cos(\mu_my)$. Let $g = \sum_mg_mY_m$ be a given sum over finitely many $m$. We look for $u$ such that $u$, $p$ are continuous on $[0, H] \times [0, X]$, the derivatives $\partial_xu$, $\partial_xp$, $\partial_yu$, $\partial_y^2u$ are continuous on each closed rectangle coming from an interval of the subdivision of $[0, X]$ (meaning that they extend continuously to the boundary),
   $$
   \begin{aligned}
   \partial_xu &= sp, \\
   \partial_xp &= -s(\partial_y^2u + k^2u),
   \end{aligned}
   $$
   and the conditions on the two walls and $u(y, 0) = g(y)$, $u(y, X) = 0$ hold. There is exactly one such $u$, namely
   $$
   u(y, x) = \sum_mg_mY_m(y)\,w_m(x) .
   $$
   If $\beta_m \ne 0$, then $w_m$ is the $u_L$ of (2) with $\beta = \beta_m$, $f = 0$, $g = 1$.
   - (i) For a propagating mode the error $|w_m(x) - e^{i\beta_mx}|$ is at most $\frac{2e^{-2\beta_m\mathsf{A}}}{1 - e^{-2\beta_m\mathsf{A}}}$ for $0 \le x \le \ell$. For an evanescent mode it is the one in (2)(ii) with $\kappa = |\beta_m|$.
   - (ii) (Cutoff) If $k = \mu_m$, then $w_m(x) = 1 - \frac{\widetilde{x}(x)}{\widetilde{x}(X)}$. The coefficient of its difference from the solution $Y_m(y)$, which does not vary along the guide, has size $\frac{x}{|\widetilde{x}(X)|}$ for $0 \le x \le \ell$; so even when $\mathsf{A}$ is increased it decreases only at the rate $\frac{1}{\mathsf{A}}$.
4. (**A layer on a grid does reflect**) Let $\beta, h > 0$ and $t = \beta h < 2$. For integers $j$ let $s_{j+1/2}$ be $1$ if $j < 0$ and $s_* = \tau_* + i\alpha_*$ if $j \ge 0$, where $\tau_* \ge 1$ and $\alpha_* > 0$ are constants, and let $s_j = \frac12(s_{j-1/2} + s_{j+1/2})$. Consider sequences of complex numbers such that for all integers $j$
   $$
   \begin{aligned}
   &-\frac{U_{j+1} - U_j}{s_{j+1/2}} + \frac{U_j - U_{j-1}}{s_{j-1/2}} \\
   &\quad - t^2s_jU_j = 0 .
   \end{aligned}
   $$
   Let $0 < \theta < \pi$, $\sin\frac\theta2 = \frac t2$ and
   $$
   \begin{aligned}
   a &= \sqrt{1 - \frac{t^2}{4}}, \\
   b^2 &= 1 - \frac{s_*^2t^2}{4}, \quad \operatorname{Re}b > 0 .
   \end{aligned}
   $$
   There is exactly one such $b$.
   - (i) There are exactly one complex number $\varrho_h$ and one solution with $U_j = e^{ij\theta} + \varrho_he^{-ij\theta}$ for $j \le 0$ that is bounded as $j \to \infty$, and
     $$
     \varrho_h = \frac{a - b}{a + b} = \frac{t^2(s_*^2 - 1)}{4(a + b)^2} .
     $$
     We have $0 < |\varrho_h| < 1$.
   - (ii) If $s_*$ is fixed and $t \to 0$, then $\frac{\varrho_h}{t^2} \to \frac{s_*^2 - 1}{16}$.
   - (iii) If $t$ and $\tau_*$ are fixed and $\alpha_* \to \infty$, then $\varrho_h \to -1$.
5. (**Uniqueness**) Let $\beta$ be as in (2). The only solution of the layer equation with $f = 0$ and $u(0) = u(X) = 0$ is $0$ exactly when $\mathsf{r} \ne 1$. This is always so if $\beta > 0$ and $\mathsf{A} > 0$, and also if $\beta = i\kappa$. If $\beta > 0$ and $\mathsf{A} = 0$, there is a nonzero solution when $\beta(\ell + \Lambda)$ is an integer multiple of $\pi$.

We do not prove here that layers stretched in two or more directions, or spherical layers, have exactly one solution and that it converges to the original one.
:::

## 직관

바닷가의 긴 모래밭을 떠올려 봅시다. 방파제에 부딪힌 물결은 되돌아오지만, 완만한 모래밭으로 올라간 물결은 조금씩 힘을 잃고 사라집니다. 흡수층은 계산 영역의 끝에 놓는 모래밭입니다. 그런데 보통의 흡수층은 물과 모래의 경계에서 물결을 조금 되돌려 보냅니다. 매질이 바뀌는 곳에서는 반사가 생기기 때문입니다.

완전 정합층은 매질을 바꾸지 않고 자를 바꿉니다. 나가는 파동 $e^{i\beta x}$의 식에는 $x$에 복소수를 넣을 수 있습니다. $x$에 $x + iA$를 넣으면 $e^{i\beta x}e^{-\beta A}$가 되어 크기가 줄어듭니다. 층 안에서 좌표를 이렇게 복소수 쪽으로 기울여도 파동은 여전히 같은 식 $e^{i\beta\widetilde{x}}$이므로, 입구에서 아무 일도 없었던 것처럼 들어갑니다. $\alpha$가 입구에서 갑자기 뛰어도 그렇습니다.

층을 끝없이 둘 수는 없으니 어디선가 끊어야 합니다. 끝의 벽에 부딪힌 파동은 되돌아오지만, 가면서 $e^{-\beta\mathsf{A}}$배로 줄고 오면서 또 그만큼 줄어듭니다. (2)의 $\mathsf{r}$가 이 왕복의 인자입니다. [[artificial-boundary-conditions|인공 경계의 흡수 조건]]에서 반사율이 경계까지의 거리의 거듭제곱으로 줄어들던 것과 견주면 훨씬 빠릅니다.

약점도 같은 식에 보입니다. 지수는 $\mathsf{A}$와 $\beta$의 곱이므로 $\beta$가 작은 파동은 층을 통과하면서 거의 줄지 않습니다. $\beta = i\kappa$인 소멸 모드에서는 복소수 쪽으로 기울인 것이 크기가 아니라 위상만 바꿉니다. 이때는 $\tau$를 키워 실수 쪽으로 늘이는 것이 도움이 됩니다.

이 방법은 나가는 파동이 $e^{i\beta x}$에서 $\beta > 0$인 꼴이라는 데 기대고 있습니다. 어떤 특별한 구조의 관에서는 에너지는 오른쪽으로 가는데 위상은 왼쪽으로 가는 파동, 곧 $\beta < 0$인 나가는 파동이 생깁니다. 그때 $|e^{i\beta\widetilde{x}}|$는 층 안에서 오히려 커집니다. 이 강의의 도파관에는 그런 모드가 없습니다.

:::figure{name="perfectly-matched-layer" alt="위 그림은 흡수의 평균 m에 대한 반사의 크기를 로그 눈금으로 그린 것이다. 층을 끊은 데서 오는 반사는 m이 커지면 곧게 내려간다. 격자에서 계산한 두 반사는 처음에는 함께 내려가다가 m이 0.6과 0.8쯤에서 가장 작아지고 다시 커진다. 아래 그림은 격자 위의 파동의 크기로, 흡수층에서 0으로 줄어든다."}
$\beta = 10$, $\ell = 1$, $L = \frac12$, $\tau = 1$, $h = \frac1N$이고 $\mathsf{A} = \frac m2$입니다. (2)의 $|\mathsf{r}|$(주황 점선)는 $m$을 키울수록 작아지지만, (4)의 차분식을 풀어 수치로 계산한 반사는 어느 $m$부터 다시 커집니다. 파랑은 $\alpha$가 입구에서 바로 $m$이 되는 층이고, 초록은 절차의 둘째 단계처럼 이차로 커지는 층입니다. 가는 파랑 선은 끝없는 층의 $|\varrho_h|$입니다. 아래 그림에서는 나가는 파의 크기를 $1$로 맞추었고, 입구 앞에서 출렁이는 것이 되돌아온 파동입니다.
:::

## 왜 올바른가

:::idea
$u' = sp$, $p' = -\beta^2su$에서 $p \mp i\beta u$는 각각 일계 방정식 하나를 만족한다. 그래서 $s$가 어떻게 변하든 해는 $e^{\pm i\beta\widetilde{x}}$의 결합이고, 층을 끊은 문제는 계수 하나를 정하는 일이 된다. 격자에서는 한 칸의 비를 직접 계산하면, 입구의 식에서 $t^2$의 항들이 지워지고 $a$와 $b$의 차이만 남는다.
:::

:::hint
$w = p - i\beta u$의 도함수를 계산하고 $we^{i\beta\widetilde{x}}$를 미분하라.
:::

:::hint
(2)에서 (1)의 (ii)로 이은 해에 $\sin(\beta\widetilde{x})$의 몇 배를 더하면 $x = X$에서 $0$이 되는가?
:::

:::hint
(4)에서 $e^{i\theta} - 1 = -\frac{t^2}{2} + ita$이다. 층 안의 한 칸의 비 $\xi$에서도 $\frac{\xi - 1}{s_*}$을 같은 꼴로 적어라.
:::

:::proof
도함수가 나눈 구간마다 $0$인 연속함수는 상수이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 실수부와 허수부에 쓴다). 지수함수와의 합성의 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다.

**1의 증명.** (i) $u = e^{\pm i\beta\widetilde{x}}$이면 $u' = \pm i\beta su$이므로 $p = \pm i\beta u$이고 $p' = -\beta^2su$이다. 거꾸로 $u$가 해이면 $w = p - i\beta u$는
$$
w' = -\beta^2su - i\beta sp = -i\beta sw
$$
를 만족하므로 $we^{i\beta\widetilde{x}}$는 상수이다. 같은 방법으로 $(p + i\beta u)e^{-i\beta\widetilde{x}}$도 상수이다. $2i\beta u = (p + i\beta u) - w$이므로 $u$는 적은 꼴이고, 두 상수는 $u$와 $p = s^{-1}u'$이 정한다.

(ii) $[0, \ell]$에서는 $p = u'$이다. 층에서는 (i)과 같이 $p = i\beta u$이다. $x = \ell$에서 $u$는 이어지고, $p$의 두 값은 $u'(\ell)$과 $i\beta u(\ell)$로 같다.

**5의 증명.** (1)의 (i)에서 $u(0) = 0$이면 $u = c(e^{i\beta\widetilde{x}} - e^{-i\beta\widetilde{x}})$이고, $u(X) = 0$은 $c(\mathsf{r} - 1) = 0$과 같은 말이다. $c \ne 0$이면 $\widetilde{x} = x$인 $[0, \ell]$에서 $u = 2ic\sin(\beta x)$는 $0$이 아니다. 따라서 첫 문장이 나온다. $|e^z| = e^{\operatorname{Re}z}$이므로 (2)의 $|\mathsf{r}|$의 식이 나오고, $\beta > 0$, $\mathsf{A} > 0$이거나 $\beta = i\kappa$이면 $|\mathsf{r}| < 1$이다. $\mathsf{A} = 0$이면 $\mathsf{r} = e^{2i\beta(\ell + \Lambda)}$이다.

**2의 증명.** *$u$.* 곧바로 미분하면
$$
\begin{aligned}
&v(x) = g\cos(\beta x) \\
&\quad - \frac1\beta\int_0^x\sin(\beta(x - y))f(y)\,dy
\end{aligned}
$$
는 $[0, \ell]$에서 $-v'' - \beta^2v = f$, $v(0) = g$이다. $u(0) = g$인 해는 $u = v + c\sin(\beta x)$ 꼴이다((1)의 (i)을 층이 없는 $[0, \ell]$에 쓴다). $c\sin(\beta x)$에서 $u'(\ell) - i\beta u(\ell)$의 값은 $c\beta e^{-i\beta\ell}$이므로 $c$가 하나로 정해진다.

*$u_L$.* $u$를 (1)의 (ii)로 이은 것을 $\widehat{u}$라 하자. $\widehat{u}(0) = g$이고 $f$가 같으므로 (1)의 (i)에 의해 $u_L = \widehat{u} + c\sin(\beta\widetilde{x})$이다. $\omega = \beta\widetilde{x}(X)$라 하면 $x = X$의 조건은
$$
\begin{aligned}
&u(\ell)e^{-i\beta\ell}e^{i\omega} \\
&\quad + c\,\frac{e^{i\omega} - e^{-i\omega}}{2i} = 0
\end{aligned}
$$
이다. $e^{i\omega}$를 곱하고 $e^{2i\omega} = \mathsf{r}$를 쓰면
$$
c = \frac{2i\,\mathsf{r}}{1 - \mathsf{r}}\,e^{-i\beta\ell}u(\ell)
$$
이다. $[0, \ell]$에서 $\widehat{u} = u$, $\widetilde{x} = x$이므로 적은 식이 나온다.

(i) $|\sin(\beta x)| \le 1$, $|e^{-i\beta\ell}| = 1$이다.

(ii) $u(x) = ge^{-\kappa x}$이므로 $|e^{-i\beta\ell}u(\ell)| = e^{\kappa\ell}e^{-\kappa\ell}|g| = |g|$이고, $|\sin(i\kappa x)| = \frac12(e^{\kappa x} - e^{-\kappa x}) \le \frac12e^{\kappa\ell}$이다. 곱하면 $|g|\,\frac{e^{\kappa\ell}e^{-2\kappa(\ell + \Lambda)}}{1 - |\mathsf{r}|}$이다.

**3의 증명.** *해이다.* $\beta_m^2 = k^2 - \mu_m^2$이고 $Y_m'' = -\mu_m^2Y_m$이므로, $w_m$이 $\beta = \beta_m$인 층의 방정식의 해이면 $Y_mw_m$은 적은 방정식과 벽의 조건을 만족한다. $\beta_m = 0$이면 층의 방정식은 $p' = 0$이므로 해는 $c_1 + c_2\widetilde{x}$이고, $w_m(0) = 1$, $w_m(X) = 0$인 것은 (ii)의 식이다. $\operatorname{Re}\widetilde{x}(X) > 0$이므로 분모는 $0$이 아니다.

*하나이다.* 두 해의 차를 $u$, $p$라 하면 $u(y, 0) = u(y, X) = 0$이다. $m$마다 $c(x) = \int_0^Hu(y, x)Y_m(y)\,dy$, $e(x) = \int_0^Hp(y, x)Y_m(y)\,dy$라 하자. 두 함수는 연속이고, 나눈 구간마다 [[leibniz-integral-rule|라이프니츠 적분 규칙]]을 실수부와 허수부에 쓰면 $c' = se$이고
$$
\begin{aligned}
e' &= -s\int_0^H(\partial_y^2u + k^2u)Y_m\,dy \\
&= -s(k^2 - \mu_m^2)c = -\beta_m^2sc
\end{aligned}
$$
이다. 둘째 등호는 [[complex-valued-products-and-integration-by-parts|부분적분]]을 두 번 쓴 것이고, 벽에서 $u$와 $Y_m$이 모두 $0$이거나 $\partial_yu$와 $Y_m'$이 모두 $0$이므로 끝의 항은 없다. $c(0) = c(X) = 0$이므로 $\beta_m \ne 0$이면 (5)에 의해, $\beta_m = 0$이면 위의 꼴에서 $c = 0$이다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (i)과 (ii)에 의해 $Y_m$ 전체의 생성은 $\mathbf{L}^2((0, H))$에서 조밀하므로 $x$마다 $u(\cdot, x) = 0$이다.

(i) 층이 없을 때의 모드는 $e^{i\beta_mx}$이고 $g = 1$인 (2)의 $u$이다. (2)를 쓴다. (ii) $[0, \ell]$에서 $\widetilde{x}(x) = x$이다.

**4의 증명.** $\operatorname{Im}s_*^2 = 2\tau_*\alpha_* > 0$이므로 $1 - \frac{s_*^2t^2}{4}$의 허수부는 음수이다. 따라서 $b$는 하나 있고 $\operatorname{Im}b < 0$이다. $s = 1$이나 $s = s_*$로 일정한 곳에서 식은 $U_{j+1} - 2U_j + U_{j-1} = -s^2t^2U_j$이다.

$\xi = \bigl(b + \frac{is_*t}{2}\bigr)^2$이라 하자. $\bigl(b + \frac{is_*t}{2}\bigr)\bigl(b - \frac{is_*t}{2}\bigr) = 1$이므로 $\xi^{-1} = \bigl(b - \frac{is_*t}{2}\bigr)^2$이고
$$
\begin{aligned}
\xi - 1 &= -\frac{s_*^2t^2}{2} + is_*tb, \\
\xi^{-1} - 1 &= -\frac{s_*^2t^2}{2} - is_*tb
\end{aligned}
$$
이다. 더하면 $\xi + \xi^{-1} - 2 = -s_*^2t^2$이므로 $\xi$와 $\xi^{-1}$은 층 안의 점화식의 두 비이다. 또 $q = \frac{is_*t}{2} = \frac t2(-\alpha_* + i\tau_*)$라 하면
$$
\begin{aligned}
&|b + q|^2 - |b - q|^2 \\
&\quad = 4\operatorname{Re}(b\overline{q}) \\
&\quad = 2t(-\alpha_*\operatorname{Re}b + \tau_*\operatorname{Im}b) < 0
\end{aligned}
$$
이므로 $|\xi| < 1$이다. 따라서 $j \ge 0$에서 유계인 해는 $U_j = T\xi^j$뿐이다($j \ge 1$의 점화식이 $U_0, U_1, \dots$에 걸린다). 같은 계산을 $s = 1$에 쓰면 $e^{\pm i\theta} - 1 = -\frac{t^2}{2} \pm ita$이고, $j \le -1$의 점화식은 $U_j = e^{ij\theta} + \varrho_he^{-ij\theta}$에서 성립한다. $U_0$에서 $T = 1 + \varrho_h$이다. 남은 것은 $j = 0$의 식이다.
$$
\begin{aligned}
&U_0 - U_{-1} = \frac{t^2}{2}T + ita(1 - \varrho_h), \\
&\frac{U_1 - U_0}{s_*} = \Bigl(-\frac{s_*t^2}{2} + itb\Bigr)T
\end{aligned}
$$
이고 $t^2s_0 = \frac{t^2(1 + s_*)}{2}$이므로 $t^2T$의 항들이 지워져 식은
$$
a(1 - \varrho_h) = b(1 + \varrho_h)
$$
이다. $\operatorname{Re}(a + b) > 0$이므로 $\varrho_h = \frac{a - b}{a + b}$ 하나이고, $a^2 - b^2 = \frac{t^2(s_*^2 - 1)}{4}$이다. $s_*^2 \ne 1$이므로 $0$이 아니고, $a > 0$, $\operatorname{Re}b > 0$에서 $|a - b| < |a + b|$이다.

(ii) $t \to 0$이면 $a, b \to 1$이다. (iii) $\alpha_* \to \infty$이면 $|s_*| \to \infty$이므로 $|b| \to \infty$이고 $\varrho_h \to -1$이다.
:::

## 예시와 반례

:::example[층의 두께는 그대로 두고 흡수만 키우기]
$\beta = k = 10$, $\ell = 1$, $L = \frac12$, $\tau = 1$이고 $f = 0$, $g = 1$이라 합시다. 본래의 해는 $e^{10ix}$입니다. $\mathsf{A} = \frac m2$가 되도록 흡수의 평균을 $m$으로 하면 $[0, 1]$에서 $|u_L - u|$의 최댓값은 다음과 같습니다.

| $m$ | $\lvert\mathsf{r}\rvert$ | 최대 오차 |
|---|---|---|
| $0.1$ | $0.37$ | $0.73$ |
| $0.3$ | $0.050$ | $0.10$ |
| $0.6$ | $0.0025$ | $0.0050$ |
| $1$ | $4.5 \times 10^{-5}$ | $9.1 \times 10^{-5}$ |
| $2$ | $2.1 \times 10^{-9}$ | $4.1 \times 10^{-9}$ |

$\alpha$가 층에서 어떻게 변하는지는 상관이 없습니다. 미분방정식을 정확히 푼다면 얇은 층으로도 얼마든지 정확해집니다.
:::

:::counterexample[칸이 거친데 흡수를 크게 한 층]
앞의 문제를 (4)의 식과 같은 차분식으로 풉니다. 간격은 $h = \frac1N$이고, 층에서 $s_{j+1/2}$은 칸의 가운데에서 잰 $s$입니다. $x = 1$ 바로 앞의 두 값에서 읽은 반사파와 나가는 파의 크기의 비입니다. "뛴다"는 $\alpha$가 입구에서 바로 상수 $m$이 되는 것이고, "이차"는 절차의 둘째 단계의 것입니다.

| $N$ | 뛴다, $m = 2$ | 뛴다, $m = 8$ | 이차, $m = 0.6$ | 이차, $m = 2$ | 이차, $m = 8$ |
|---|---|---|---|---|---|
| $40$ | $0.022$ | $0.18$ | $0.0023$ | $0.0014$ | $0.0056$ |
| $80$ | $0.0055$ | $0.058$ | $0.0024$ | $0.00035$ | $0.0014$ |
| $160$ | $0.0014$ | $0.016$ | $0.0025$ | $8.6 \times 10^{-5}$ | $0.00035$ |
| $320$ | $0.00035$ | $0.0040$ | $0.0025$ | $2.2 \times 10^{-5}$ | $8.8 \times 10^{-5}$ |

정확한 방정식에서는 $m$이 클수록 좋았습니다. 격자에서는 $m = 8$이 $m = 2$보다 모두 나쁩니다. 천천히 켜면 같은 $m$에서 반사가 열 배 넘게 줄어듭니다. 셋째 수의 열($m = 0.6$)은 칸을 줄여도 줄지 않는데, 이것은 격자가 아니라 층을 끊은 데서 온 $|\mathsf{r}| = 0.0025$이기 때문입니다. 두 가지 오차를 함께 줄여야 합니다.

$N = 40$일 때 "이차, $m = 2$"의 답 전체의 최대 오차는 $0.025$이고, 층이 전혀 없이 격자 위를 나가는 파의 오차는 $0.026$입니다. 여기서는 층보다 [[finite-differences-for-the-helmholtz-equation|이산 파수]]의 어긋남이 훨씬 큽니다.
:::

:::example[차단에 가까운 도파관]
$H = 1$이고 벽이 부드러우면 첫 모드의 차단은 $k = \pi = 3.14\dots$입니다. 첫 모드의 $|\mathsf{r}|$를 $10^{-3}$으로 만드는 데 필요한 $\mathsf{A}$는 다음과 같습니다.

| $k$ | $\beta_1$ | 필요한 $\mathsf{A}$ |
|---|---|---|
| $10$ | $9.49$ | $0.36$ |
| $5$ | $3.89$ | $0.89$ |
| $3.5$ | $1.54$ | $2.24$ |
| $3.2$ | $0.609$ | $5.68$ |

둘째 모드도 차단 가까이에서 문제가 됩니다. $k = 6.2$이면 둘째 모드는 $\kappa = 1.02$인 소멸 모드입니다. 두께가 $L = \frac12$이고 $\tau = 1$인 층을 왕복하며 줄어드는 비 $e^{-2\kappa L}$는 $0.36$이고, $\alpha$를 아무리 키워도 그대로입니다. $\tau$의 평균을 $4$로 하면 $e^{-2\kappa\Lambda} = 0.017$이 됩니다. 대신 전파하는 첫 모드가 층 안에서 네 배 빨리 떨리므로 칸이 더 촘촘해야 합니다.
:::

:::counterexample[흡수가 없는 층]
$\alpha = 0$, $\tau = 1$이면 층은 그냥 늘어난 영역이고 끝에는 벽이 있습니다. $\beta > 0$이면 $|\mathsf{r}| = 1$이어서 파동이 통째로 되돌아옵니다. $\beta X$가 $\pi$의 정수배이면 [[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]에서 본 공명이 일어나 $u_L$이 없거나 여럿입니다. 흡수를 조금만 넣어도 (5)에 의해 해는 하나가 되지만, $\mathsf{A}$가 작으면 (2)의 $\frac{1}{1 - \mathsf{r}}$이 커서 답은 여전히 쓸모가 없을 수 있습니다.
:::

## 확인 질문

:::check[평면파가 층의 법선과 각 $\phi$를 이루며 부딪히면 왕복에서 얼마나 줄어드는가?]
층에 수직인 방향의 파수는 $\beta = k\cos\phi$이므로 크기의 비는 $e^{-2k\mathsf{A}\cos\phi}$입니다. $k = 10$에서 $10^{-3}$으로 줄이는 데 필요한 $\mathsf{A}$는 $\phi = 0°$이면 $0.35$, $60°$이면 $0.69$, $80°$이면 $1.99$, $89°$이면 $19.8$입니다.
:::

:::check[보통의 흡수하는 매질을 붙이는 것과 무엇이 다른가?]
매질을 바꾸면 입구에서 임피던스가 달라져 [[reflection-of-plane-waves|평면파의 반사와 굴절]]의 (1)처럼 반사가 생깁니다. 완전 정합층에서는 이계 도함수의 항에 $s^{-1}$을, $\beta^2u$에 $s$를 함께 넣습니다. 둘이 짝을 이루어 (1)의 $p = i\beta u$라는 관계가 $s$와 상관없이 지켜지므로 입구에서 어긋날 것이 없습니다.
:::

:::check[층의 끝에서 $u = 0$ 대신 $p = 0$을 주면 (2)의 결론은 어떻게 바뀌는가?]
$x = X$의 조건이 $u(\ell)e^{-i\beta\ell}e^{i\omega} + \frac{c}{i}\cdot\frac{e^{i\omega} + e^{-i\omega}}{2} = 0$으로 바뀌어 $c = -\frac{2i\,\mathsf{r}}{1 + \mathsf{r}}e^{-i\beta\ell}u(\ell)$입니다. 되돌아오는 파동의 부호가 바뀔 뿐 크기는 같은 정도입니다. 끝에 무엇을 두는지보다 거기까지 가는 동안 얼마나 줄었는지가 중요합니다.
:::
