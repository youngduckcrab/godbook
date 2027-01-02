---
title: 인공 경계의 흡수 조건
title_en: Absorbing Conditions on an Artificial Boundary
aliases: [흡수 경계 조건, 인공 경계 조건, absorbing boundary condition, artificial boundary condition, non-reflecting boundary condition, ABC]
kind: method
field: numerical-analysis
msc: ["65N99", "35J05", "78A45"]
level: grad
summary: "바깥 문제를 큰 공에서 자르고, 정확한 디리클레–노이만 조건 대신 점마다 적는 간단한 조건을 준다. 자른 문제에 해가 하나 있다는 것을 증명하고, 조건 때문에 되돌아오는 파동의 크기를 구면조화함수의 차수마다 정확히 계산한다."
requires: [exterior-problems-on-a-truncated-domain, dirichlet-to-neumann-map-on-a-sphere, exterior-helmholtz-problem-for-a-ball, spherical-hankel-functions, galerkin-method-for-garding-forms, reflection-of-plane-waves, scattering-by-a-soft-sphere, boundary-trace-on-smooth-domains, approximation-on-smooth-domains, complex-l2-and-sobolev-spaces, orthogonality-of-spherical-harmonics, plane-wave-expansion]
sources:
  - ref: johnson-perfectly-matched-layers
    loc: "1절, p.2"
    checked: original
    note: "출처는 흡수 경계 조건을 격자의 끝에서 값을 정하는 규칙으로 소개하고, 1차원에서는 완전하게 만들 수 있지만 2·3차원에서는 기존의 조건들이 몇 개의 각, 특히 수직으로 부딪히는 파동만 정확히 흡수한다고 적는다. (5)는 그 말을 평면의 벽에서 식으로 적은 것이다."
  - ref: graessle-sauter-dtn-sphere
    loc: "1절, pp.1–2; Theorem 4.1, pp.10–11"
    checked: original
    note: "출처는 바깥 문제를 공의 경계에 디리클레–노이만 조건을 준 유계 영역의 문제로 바꾸는 것과, 그 작용소의 계수의 실수부와 허수부의 어림을 다룬다. 이 항목은 그 계수를 상수로 바꾸었을 때 생기는 차이를 계산한다. 진술과 증명은 이 사이트에서 썼다."
  - ref: moiola-spence-acoustic-transmission
    loc: "1절 p.3, 주의 3.3 p.9"
    checked: original
    note: "방사 조건을 대신하는 가장 간단한 경계 조건으로 임피던스 조건 ∂ₙu − iku = 0 을 들고, 산란 문제를 이것으로 자르면 안쪽 임피던스 문제가 된다고 적는다. 구면에서는 (A₀)이고, D 가 공집합인 경우의 확인 질문이 같은 말을 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 반사율·상수·표의 값을 따로 계산해 맞추어 보았다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 (5)를 빼면 $3$이다. $k > 0$이다. $D$, $E$, $R$, $\Omega_R$, $S_R$과 두 벽(부드러운 벽, 임피던스 벽)의 공간 $V_R$과 함수 $\beta$, 자취 $\operatorname{Trc}_R$, $\operatorname{Trc}_D$는 [[exterior-problems-on-a-truncated-domain|잘라 낸 영역에서 푸는 바깥 문제]]의 것이다. $\mathsf{h}_n$과 $\mathfrak{z}_n(x) = x\mathsf{h}_n'(x)/\mathsf{h}_n(x)$는 [[spherical-hankel-functions|구면 한켈 함수]]의 것이고, $\mathscr{Y}_n$은 $n$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]의 공간이다. $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$이다.

**흡수 조건.** 방사하는 해는 $S_R$에서 $\partial_ru = \operatorname{DtN}_Ru$를 만족한다. 오른쪽은 구면 전체의 값을 쓴다. 이것을 한 점의 값만 쓰는 조건
$$
\partial_ru = iku \qquad (\mathrm{A}_0)
$$
또는
$$
\partial_ru = \Bigl(ik - \frac1R\Bigr)u \qquad (\mathrm{A}_1)
$$
로 바꾼 것을 각각 $0$차, $1$차 **흡수 조건**(absorbing boundary condition)이라 하고, $S_R$을 **인공 경계**라 한다. $\gamma_0 = ikR$, $\gamma_1 = ikR - 1$이라 하면 $(\mathrm{A}_j)$는 $R\,\partial_ru = \gamma_ju$이다.

**쓸 수 있는 때.** 물체와 원천이 유계인 영역에 있는 바깥 문제를 차분법이나 유한요소로 풀 때 쓴다. 인공 경계를 물체에서 몇 파장 떨어뜨릴 수 있고, 오차가 $R$의 거듭제곱으로 줄어드는 것으로 충분할 때 알맞다.

**절차.**

- 첫째, 물체와 원천을 담는 공 $B(0, R)$를 정한다.
- 둘째, $S_R$에 $(\mathrm{A}_0)$이나 $(\mathrm{A}_1)$을 준다. 약한 꼴에서는 경계의 항 $-\frac{\gamma_j}{R}\int_{S_R}u\overline{v}$ 하나가 더해질 뿐이다.
- 셋째, $\Omega_R$에서 (1)의 문제를 푼다.
- 넷째, $R$을 키워 다시 풀고 물체 가까이의 값이 얼마나 달라지는지 본다.

**안 되는 때.** $kR$이 작으면 낮은 차수의 파동도 되돌아온다. 차수 $n$이 $kR$보다 훨씬 큰 성분은 거의 그대로 되돌아온다((2)의 (iv)). 이 성분은 $S_R$에 이르기 전에 물체에서 멀어지며 줄어드는 것에 기대야 하므로, $S_R$을 물체에 바싹 붙이면 안 된다. 경계에 비스듬히 부딪히는 파동은 덜 흡수된다((5)).

다음이 성립한다. $j$는 $0$ 또는 $1$이다.

1. (**자른 문제의 해**) $u, v \in V_R$에 대하여
   $$
   \begin{aligned}
   &b_j(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
   &\quad - \frac{\gamma_j}{R}\langle \operatorname{Trc}_Ru, \operatorname{Trc}_Rv \rangle_{S_R} \\
   &\quad - ik\langle \mathsf{M}_\beta\operatorname{Trc}_Du, \operatorname{Trc}_Dv \rangle
   \end{aligned}
   $$
   로 둔다.
   - (i) 유계인 켤레선형 함수 $F : V_R \to \mathbb{C}$마다 모든 $v \in V_R$에서 $b_j(u, v) = F(v)$인 $u \in V_R$이 정확히 하나 있고, $F$에 따르지 않는 $C$가 있어 $\lVert u \rVert_{\mathbf{H}^1} \le C\lVert F \rVert$이다.
   - (ii) (오차의 방정식) 같은 $F$에 대한 잘라 낸 영역의 문제의 (2)의 해를 $u_*$, $g_* = \operatorname{Trc}_Ru_*$라 하면, 모든 $v \in V_R$에서
     $$
     \begin{aligned}
     &b_j(u_* - u, v) \\
     &= \langle \operatorname{DtN}_Rg_*, \operatorname{Trc}_Rv \rangle_{S_R} \\
     &\quad - \frac{\gamma_j}{R}\langle g_*, \operatorname{Trc}_Rv \rangle_{S_R}
     \end{aligned}
     $$
     이다.
2. (**되돌아오는 파동**) $n \ge 0$, $Y \in \mathscr{Y}_n$, $Y \ne 0$이고 $x = kR$, $\nu = n(n + 1)$이라 하자. 복소수 $\varrho$에 대하여
   $$
   \bigl(\mathsf{h}_n(kr) + \varrho\,\overline{\mathsf{h}_n(kr)}\bigr)Y(\hat{x})
   $$
   가 $S_R$에서 $(\mathrm{A}_j)$를 만족하는 것은 정확히
   $$
   \varrho = \varrho_n^{(j)} = -\frac{\mathfrak{z}_n(x) - \gamma_j}{\overline{\mathfrak{z}_n(x)} - \gamma_j}\cdot\frac{\mathsf{h}_n(x)}{\overline{\mathsf{h}_n(x)}}
   $$
   일 때이다. $|\varrho_n^{(j)}|$를 **반사율**이라 하자. 이것은 $S_R$에서 안으로 들어오는 파동과 나가는 파동의 크기의 비이다.
   - (i) $|\varrho_n^{(j)}| < 1$이다.
   - (ii) $|\varrho_0^{(0)}| = (1 + 4k^2R^2)^{-1/2}$이고 $\varrho_0^{(1)} = 0$이다.
   - (iii) 모든 $n$과 $R$에서
     $$
     \begin{aligned}
     |\varrho_n^{(0)}| &\le \frac{1}{kR}\Bigl(1 + \frac{\sqrt2\,\nu}{kR}\Bigr), \\
     |\varrho_n^{(1)}| &\le \frac{\sqrt2\,\nu}{(kR)^2}
     \end{aligned}
     $$
     이다.
   - (iv) $R$을 고정하고 $n \to \infty$이면 $|\varrho_n^{(j)}| \to 1$이다.
3. (**먼 경계**) $n$을 고정하고 $kR \to \infty$이면
   $$
   \begin{aligned}
   2kR\,|\varrho_n^{(0)}| &\to 1, \\
   4(kR)^2|\varrho_n^{(1)}| &\to n(n + 1)
   \end{aligned}
   $$
   이다.
4. (**공 모양의 부드러운 물체**) $D = B(0, a)$, $0 < a < R$이고 $Y \in \mathscr{Y}_n$이라 하자. $S_a$에서 $Y(\hat{x})$와 같은 방사하는 해를 $u_*$라 하자. $\Omega_R$에서 헬름홀츠 방정식을 만족하고 $S_a$에서 $Y(\hat{x})$이며 $S_R$에서 $(\mathrm{A}_j)$를 만족하는 해(약한 꼴로는 $\operatorname{Trc}_Du$가 $Y(\hat{x})$가 주는 원소이고 모든 $v \in V_R$에서 $b_j(u, v) = 0$인 $u$)는 하나이고, $\varrho = \varrho_n^{(j)}$로 쓸 때
   $$
   \begin{aligned}
   u_*(x) &= \frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(ka)}\,Y(\hat{x}), \\
   u(x) &= \frac{\mathsf{h}_n(kr) + \varrho\,\overline{\mathsf{h}_n(kr)}}{\mathsf{h}_n(ka) + \varrho\,\overline{\mathsf{h}_n(ka)}}\,Y(\hat{x})
   \end{aligned}
   $$
   이다. $a \le r \le R$에서
   $$
   |u - u_*| \le \frac{2|\varrho|}{1 - |\varrho|}\,|u_*|
   $$
   이다.
5. (**평평한 경계와 각**) 평면에서 직선 $x_2 = 0$을 인공 경계로 하고 $\partial_2u = iku$를 주자. 법선과 이루는 각이 $\theta$($0 \le \theta < \frac\pi2$)인 평면파가 $x_2 < 0$에서 와서 부딪히면, 되돌아오는 평면파의 계수는
   $$
   -\frac{1 - \cos\theta}{1 + \cos\theta}
   $$
   이다.
6. (**2차 조건**) $n$차 성분마다 $\gamma_1$을
   $$
   \gamma_{2,n} = ikR - 1 + \frac{n(n + 1)}{2(ikR - 1)}
   $$
   로 바꾼 것을 $2$차 흡수 조건이라 하자. $x = kR$, $\nu = n(n + 1)$이다. $\overline{\mathfrak{z}_n(x)} \ne \gamma_{2,n}$이면 (2)의 식의 $\gamma_j$를 $\gamma_{2,n}$으로 바꾼 것을 $\varrho_n^{(2)}$라 하자.
   - (i) $\varrho_0^{(2)} = \varrho_1^{(2)} = 0$이다.
   - (ii) $n$을 고정하고 $x \to \infty$이면 $16x^4|\varrho_n^{(2)}| \to \nu|\nu - 2|$이다.
   - (iii) $|\varrho_n^{(2)}| > 1$인 것은 정확히 $\nu > 2(1 + x^2)$일 때이다.

(1)의 상수 $C$가 $R$과 $k$에 어떻게 따르는지는 말하지 않는다. 공이 아닌 물체에서 $R \to \infty$일 때의 오차의 어림도 여기서 증명하지 않는다. $2$차 조건을 준 자른 문제에 해가 하나 있다는 것도 말하지 않는다.
:::

:::english
The space dimension is $3$ except in (5). Let $k > 0$. The sets $D$, $E$, $\Omega_R$, $S_R$, the radius $R$, the space $V_R$ and the function $\beta$ for the two kinds of walls (soft wall, impedance wall) and the traces $\operatorname{Trc}_R$, $\operatorname{Trc}_D$ are those of the entry on exterior problems on a truncated domain. $\mathsf{h}_n$ and $\mathfrak{z}_n(x) = x\mathsf{h}_n'(x)/\mathsf{h}_n(x)$ are those of the entry on spherical Hankel functions, and $\mathscr{Y}_n$ is the space of spherical harmonics of degree $n$. Put $r = \lVert x \rVert$ and $\hat{x} = r^{-1}x$.

**Absorbing conditions.** A radiating solution satisfies $\partial_ru = \operatorname{DtN}_Ru$ on $S_R$. The right-hand side uses the values on the whole sphere. Replace it by a condition that uses the value at one point only,
$$
\partial_ru = iku \qquad (\mathrm{A}_0)
$$
or
$$
\partial_ru = \Bigl(ik - \frac1R\Bigr)u . \qquad (\mathrm{A}_1)
$$
These are called the absorbing boundary conditions of order $0$ and order $1$, and $S_R$ is called the artificial boundary. With $\gamma_0 = ikR$ and $\gamma_1 = ikR - 1$, the condition $(\mathrm{A}_j)$ reads $R\,\partial_ru = \gamma_ju$.

**When it applies.** The method is used to solve, by finite differences or finite elements, an exterior problem whose obstacle and sources lie in a bounded region. It is suitable when the artificial boundary can be placed a few wavelengths away from the obstacle and an error that decreases like a power of $R$ is good enough.

**Procedure.**

- First, choose a ball $B(0, R)$ containing the obstacle and the sources.
- Second, impose $(\mathrm{A}_0)$ or $(\mathrm{A}_1)$ on $S_R$. In the weak form this only adds the single boundary term $-\frac{\gamma_j}{R}\int_{S_R}u\overline{v}$.
- Third, solve the problem of (1) in $\Omega_R$.
- Fourth, enlarge $R$, solve again and see how much the values near the obstacle change.

**When it fails.** If $kR$ is small, waves of low degree are reflected too. Components whose degree $n$ is much larger than $kR$ are reflected almost completely (see (2)(iv)). For them one has to rely on their decay away from the obstacle before they reach $S_R$, so $S_R$ must not be placed right next to the obstacle. Waves that hit the boundary obliquely are absorbed less well (see (5)).

The following hold. Here $j$ is $0$ or $1$.

1. (**The solution of the truncated problem**) For $u, v \in V_R$ put
   $$
   \begin{aligned}
   &b_j(u, v) = \langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
   &\quad - \frac{\gamma_j}{R}\langle \operatorname{Trc}_Ru, \operatorname{Trc}_Rv \rangle_{S_R} \\
   &\quad - ik\langle \mathsf{M}_\beta\operatorname{Trc}_Du, \operatorname{Trc}_Dv \rangle .
   \end{aligned}
   $$
   - (i) For every bounded conjugate-linear $F : V_R \to \mathbb{C}$ there is exactly one $u \in V_R$ with $b_j(u, v) = F(v)$ for all $v \in V_R$, and there is $C$ independent of $F$ with $\lVert u \rVert_{\mathbf{H}^1} \le C\lVert F \rVert$.
   - (ii) (Equation for the error) Let $u_*$ be the solution, for the same $F$, of part (2) of the entry on the truncated domain, and put $g_* = \operatorname{Trc}_Ru_*$. Then for all $v \in V_R$
     $$
     \begin{aligned}
     &b_j(u_* - u, v) \\
     &= \langle \operatorname{DtN}_Rg_*, \operatorname{Trc}_Rv \rangle_{S_R} \\
     &\quad - \frac{\gamma_j}{R}\langle g_*, \operatorname{Trc}_Rv \rangle_{S_R} .
     \end{aligned}
     $$
2. (**The reflected wave**) Let $n \ge 0$, $Y \in \mathscr{Y}_n$, $Y \ne 0$, $x = kR$ and $\nu = n(n + 1)$. For a complex number $\varrho$ the function
   $$
   \bigl(\mathsf{h}_n(kr) + \varrho\,\overline{\mathsf{h}_n(kr)}\bigr)Y(\hat{x})
   $$
   satisfies $(\mathrm{A}_j)$ on $S_R$ exactly when
   $$
   \varrho = \varrho_n^{(j)} = -\frac{\mathfrak{z}_n(x) - \gamma_j}{\overline{\mathfrak{z}_n(x)} - \gamma_j}\cdot\frac{\mathsf{h}_n(x)}{\overline{\mathsf{h}_n(x)}} .
   $$
   Call $|\varrho_n^{(j)}|$ the reflection ratio. It is the ratio on $S_R$ of the size of the incoming wave to that of the outgoing wave.
   - (i) $|\varrho_n^{(j)}| < 1$.
   - (ii) $|\varrho_0^{(0)}| = (1 + 4k^2R^2)^{-1/2}$ and $\varrho_0^{(1)} = 0$.
   - (iii) For all $n$ and $R$
     $$
     \begin{aligned}
     |\varrho_n^{(0)}| &\le \frac{1}{kR}\Bigl(1 + \frac{\sqrt2\,\nu}{kR}\Bigr), \\
     |\varrho_n^{(1)}| &\le \frac{\sqrt2\,\nu}{(kR)^2} .
     \end{aligned}
     $$
   - (iv) If $R$ is fixed and $n \to \infty$, then $|\varrho_n^{(j)}| \to 1$.
3. (**Distant boundary**) If $n$ is fixed and $kR \to \infty$, then
   $$
   \begin{aligned}
   2kR\,|\varrho_n^{(0)}| &\to 1, \\
   4(kR)^2|\varrho_n^{(1)}| &\to n(n + 1) .
   \end{aligned}
   $$
4. (**A soft ball as obstacle**) Let $D = B(0, a)$, $0 < a < R$, and $Y \in \mathscr{Y}_n$. Let $u_*$ be the radiating solution equal to $Y(\hat{x})$ on $S_a$. There is exactly one solution of the Helmholtz equation in $\Omega_R$ that equals $Y(\hat{x})$ on $S_a$ and satisfies $(\mathrm{A}_j)$ on $S_R$ (in weak form: $u$ such that $\operatorname{Trc}_Du$ is the element given by $Y(\hat{x})$ and $b_j(u, v) = 0$ for all $v \in V_R$), and with $\varrho = \varrho_n^{(j)}$
   $$
   \begin{aligned}
   u_*(x) &= \frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(ka)}\,Y(\hat{x}), \\
   u(x) &= \frac{\mathsf{h}_n(kr) + \varrho\,\overline{\mathsf{h}_n(kr)}}{\mathsf{h}_n(ka) + \varrho\,\overline{\mathsf{h}_n(ka)}}\,Y(\hat{x}) .
   \end{aligned}
   $$
   For $a \le r \le R$
   $$
   |u - u_*| \le \frac{2|\varrho|}{1 - |\varrho|}\,|u_*| .
   $$
5. (**Flat boundary and angle**) In the plane, take the line $x_2 = 0$ as artificial boundary and impose $\partial_2u = iku$. If a plane wave making the angle $\theta$, $0 \le \theta < \frac\pi2$, with the normal arrives from $x_2 < 0$, the coefficient of the reflected plane wave is
   $$
   -\frac{1 - \cos\theta}{1 + \cos\theta} .
   $$
6. (**The second-order condition**) Call the condition obtained by replacing $\gamma_1$, for each component of degree $n$, by
   $$
   \gamma_{2,n} = ikR - 1 + \frac{n(n + 1)}{2(ikR - 1)}
   $$
   the absorbing condition of order $2$. Put $x = kR$ and $\nu = n(n + 1)$. If $\overline{\mathfrak{z}_n(x)} \ne \gamma_{2,n}$, let $\varrho_n^{(2)}$ be the expression in (2) with $\gamma_j$ replaced by $\gamma_{2,n}$.
   - (i) $\varrho_0^{(2)} = \varrho_1^{(2)} = 0$.
   - (ii) If $n$ is fixed and $x \to \infty$, then $16x^4|\varrho_n^{(2)}| \to \nu|\nu - 2|$.
   - (iii) $|\varrho_n^{(2)}| > 1$ exactly when $\nu > 2(1 + x^2)$.

We do not say how the constant $C$ of (1) depends on $R$ and $k$. Nor do we prove here an estimate of the error as $R \to \infty$ for obstacles other than balls. We also do not claim that the truncated problem with the second-order condition has exactly one solution.
:::

## 직관

방음이 된 녹음실을 생각해 봅시다. 벽에 붙인 흡음재는 소리를 삼켜서, 방 안에서는 벽이 없는 들판에 있는 것처럼 들립니다. 그러나 완전하지는 않습니다. 정면으로 부딪힌 소리는 잘 삼키지만 벽을 스치듯 비스듬히 온 소리는 꽤 되돌아옵니다. 흡수 조건은 계산 영역의 끝에 붙이는 흡음재입니다.

정확한 조건은 이미 알고 있습니다. 디리클레–노이만 작용소를 쓰면 되돌아오는 것이 전혀 없습니다. 대신 구면의 한 점에서 식을 세우는 데 구면 전체의 값이 필요합니다. 유한요소의 행렬에서는 경계의 미지수가 모두 서로 얽힙니다. 흡수 조건은 그 얽힘을 버립니다. 정확한 계수 $\mathfrak{z}_n(kR)$은 차수 $n$마다 다른데 그것을 모든 $n$에 같은 수 하나로 바꾸는 것입니다.

어떤 수로 바꿀지는 멀리에서의 모양이 말해 줍니다. 먼 곳의 파동은 $e^{ikr}$처럼 떨리므로 $ik$를 곱하는 것이 $0$차입니다. 크기가 $\frac1r$로 줄어드는 것까지 넣으면 $ik - \frac1R$이고 이것이 $1$차입니다. $1$차 조건은 모든 방향으로 고르게 퍼지는 파동을 정확히 내보냅니다.

(2)의 표현에서 눈여겨볼 것은 $n$이 큰 쪽입니다. $n$이 $kR$보다 훨씬 큰 성분은 $S_R$에서 아직 파동이 아닙니다. 떨리지 않고 줄어들기만 하는 가까운 곳의 무늬입니다. 흡음재는 이것을 삼키지 못합니다. 다행히 물체에서 $S_R$까지 가는 동안 대략 $(a/R)^{n+1}$의 비로 줄어들므로, $R$이 $a$보다 넉넉히 크면 되돌아올 것이 거의 없습니다.

:::figure{name="artificial-boundary-conditions" alt="위 그림은 차수 n을 고정했을 때의 반사율을 kR에 대하여 로그 눈금으로 그린 것이다. 세 조건의 곡선이 모두 내려가고 2차가 가장 빨리 내려간다. 아래 그림은 kR을 고정했을 때의 반사율을 n에 대하여 점으로 찍은 것이다. n이 kR보다 넉넉히 크면 세 조건의 점이 모두 1 가까이에 모인다."}
(2)의 $|\varrho_n^{(0)}|$(파랑 동그라미), $|\varrho_n^{(1)}|$(주황 네모)과 (6)의 $|\varrho_n^{(2)}|$(초록 세모)를 식대로 계산하여 로그 눈금으로 그렸습니다. $kR$이 $n$보다 넉넉히 크면 $R$을 키울수록 셋 다 줄고, 줄어드는 빠르기는 차수가 높은 조건에서 더 큽니다. $n$이 $kR$보다 훨씬 크면 어느 조건에서나 $1$에 가깝습니다. 값이 $0$인 $\varrho_0^{(1)}$, $\varrho_0^{(2)}$, $\varrho_1^{(2)}$는 로그 눈금에 그릴 수 없어 뺐습니다.
:::

## 왜 올바른가

:::idea
(1)의 유일성은 $b_j(u, u)$의 허수부에서 $S_R$의 자취가 $0$이라는 것을 얻은 다음, 그런 $u$에서는 흡수 조건과 정확한 조건의 차이가 없다는 것을 쓴다. (2)부터는 모두 수 $\mathfrak{z}_n(x)$와 $\gamma$의 거리를 재는 일이다. $w = \mathfrak{z}_n(x) - ix + 1$이 $1$차 조건의 어긋남이고, 구면 한켈 함수의 크기의 제곱의 식에서 그 실수부와 허수부를 누른다.
:::

:::hint
$|\overline{\mathfrak{z}} - \gamma|^2 - |\mathfrak{z} - \gamma|^2$을 계산하면 무엇만 남는가?
:::

:::hint
$x^2|\mathsf{h}_n(x)|^2 = \sum_jc_jx^{-2j}$에서 이웃한 계수의 비는 $n(n + 1)$을 넘지 않는다. $w$의 실수부와 허수부를 이 합으로 적어라.
:::

:::hint
(6)의 (ii)에서는 $\mathsf{h}_n$의 유한합의 식에 $s = \frac{i}{2x}$를 넣고 $w$를 $s$의 거듭제곱으로 세제곱까지 전개하라.
:::

:::proof
**1의 증명.** $V_R$에서 $\mathbf{L}^2(\Omega_R; \mathbb{C})$로의 포함사상은 [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (3)과 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (2)의 (iv)에 의해 콤팩트 작용소이다. 자취가 연속이므로 $b_j$는 유계이다. $w \in V_R$, $t = \operatorname{Trc}_Dw$라 하자. $\operatorname{Re}\gamma_j \le 0$이므로
$$
\begin{aligned}
&\operatorname{Re}b_j(w, w) \ge \lVert \mathsf{D}w \rVert^2 - k^2\lVert w \rVert^2 \\
&\quad - k\max|\beta|\,\lVert t \rVert^2
\end{aligned}
$$
이다. [[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]]의 (2)에 의해 마지막 항은 $\lVert w \rVert^2 + \lVert w \rVert\,\lVert \mathsf{D}w \rVert$의 상수배 이하이고, 따라서 $\frac12\lVert \mathsf{D}w \rVert^2$과 $\lVert w \rVert^2$의 상수배의 합 이하이다. 그러므로 [[galerkin-method-for-garding-forms|고르딩 부등식과 갤러킨 방법]]의 가정이 성립하고, 그 (1)에 의해 모든 $v$에서 $b_j(u, v) = 0$인 $u$가 $0$뿐임을 보이면 (i)이 나온다.

그런 $u$에서
$$
\begin{aligned}
0 &= -\operatorname{Im}b_j(u, u) \\
&= k\lVert \operatorname{Trc}_Ru \rVert^2 \\
&\quad + k\langle \mathsf{M}_{\operatorname{Re}\beta}\operatorname{Trc}_Du, \operatorname{Trc}_Du \rangle
\end{aligned}
$$
이고 두 항은 $0$ 이상이므로 $\operatorname{Trc}_Ru = 0$이다. 잘라 낸 영역의 문제의 형식 $a_R$은 $b_j$의 $S_R$의 항을 $-\langle \operatorname{DtN}_R\operatorname{Trc}_Ru, \operatorname{Trc}_Rv \rangle_{S_R}$로 바꾼 것이다. $\operatorname{Trc}_Ru = 0$이면 두 항이 모두 $0$이므로 모든 $v$에서 $a_R(u, v) = b_j(u, v) = 0$이고, 그 항목의 (2)의 유일성에 의해 $u = 0$이다.

(ii) $a_R(u_*, v) = F(v) = b_j(u, v)$이고 $b_j(u_*, v) - a_R(u_*, v)$가 오른쪽의 식이다.

**2의 증명.** $\mathfrak{z} = \mathfrak{z}_n(x)$로 쓴다. $r\partial_r\mathsf{h}_n(kr)$은 $r = R$에서 $\mathfrak{z}\,\mathsf{h}_n(x)$이므로 조건은
$$
\begin{aligned}
&(\mathfrak{z} - \gamma_j)\mathsf{h}_n(x) \\
&\quad + \varrho\,(\overline{\mathfrak{z}} - \gamma_j)\overline{\mathsf{h}_n(x)} = 0
\end{aligned}
$$
이다. 구면 한켈 함수의 (2)와 (5)에 의해 $\mathsf{h}_n(x) \ne 0$이고 $0 < \operatorname{Im}\mathfrak{z} \le x$이다. $\operatorname{Im}\gamma_j = x$이므로 $\overline{\mathfrak{z}} - \gamma_j$의 허수부는 $-x$보다 작다. 그러므로 $\varrho$는 적은 것 하나이고
$$
|\overline{\mathfrak{z}} - \gamma_j| > x \qquad (\mathrm{a})
$$
이다. 모든 복소수 $\gamma$에서
$$
\begin{aligned}
&|\overline{\mathfrak{z}} - \gamma|^2 - |\mathfrak{z} - \gamma|^2 \\
&\quad = 4\operatorname{Im}\mathfrak{z}\,\operatorname{Im}\gamma
\end{aligned} \qquad (\mathrm{b})
$$
이므로 (i)이 나온다. $\mathfrak{z}_0(x) = ix - 1$을 넣으면 (ii)이다.

*어긋남의 크기.* $w = \mathfrak{z} - ix + 1$이라 하고
$$
|\operatorname{Re}w| \le \frac{\nu}{x}, \quad |\operatorname{Im}w| \le \frac{\nu}{x} \qquad (\mathrm{c})
$$
임을 보인다. $c_0, \dots, c_n$을 구면 한켈 함수의 (3)의 것, $c_{n+1} = 0$, $P(x) = \sum_{l=0}^nc_lx^{-2l} = x^2|\mathsf{h}_n(x)|^2$이라 하자. 모든 $l \ge 0$에서
$$
\begin{aligned}
&(l + 1)c_{l+1} \\
&\ = \Bigl(l + \frac12\Bigr)(n - l)(n + l + 1)c_l \\
&\ \le \Bigl(l + \frac12\Bigr)\nu c_l
\end{aligned}
$$
이고, 따라서 $c_{l+1} \le \nu c_l$이다. $(n - l)(n + l + 1) = \nu - l(l + 1)$임을 썼다. 구면 한켈 함수의 (5)에서 $\operatorname{Im}\mathfrak{z} = \frac{x}{P(x)}$이므로
$$
\begin{aligned}
|\operatorname{Im}w| &= x\,\frac{P(x) - 1}{P(x)} \\
&= \frac{1}{x P(x)}\sum_{l=0}^{n}c_{l+1}x^{-2l} \le \frac{\nu}{x}
\end{aligned}
$$
이다. 또 $\operatorname{Re}\mathfrak{z}$는 $\frac x2$에 $|\mathsf{h}_n|^2 = x^{-2}P$의 로그도함수를 곱한 것이므로
$$
-\operatorname{Re}w = \frac{1}{P(x)}\sum_{l=0}^nl\,c_lx^{-2l}
$$
이다. 이것을 $A$라 하면 $0 \le A \le n$이고, 위의 부등식에서 $A \le \frac{\nu}{x^2}\bigl(A + \frac12\bigr)$이다. 그러므로 $A^2 \le \frac{\nu}{x^2}\,n\bigl(n + \frac12\bigr) \le \frac{\nu^2}{x^2}$이다.

(iii) $\mathfrak{z} - \gamma_1 = w$, $\mathfrak{z} - \gamma_0 = w - 1$이고 (c)에서 $|w| \le \frac{\sqrt2\,\nu}{x}$이다. (a)로 나눈다.

(iv) (b)에서 $1 - |\varrho_n^{(j)}|^2 = \frac{4x\operatorname{Im}\mathfrak{z}}{|\overline{\mathfrak{z}} - \gamma_j|^2} \le \frac{4}{x}\operatorname{Im}\mathfrak{z}$이다. $\operatorname{Im}\mathfrak{z}_n(x) = \frac{1}{x|\mathsf{h}_n(x)|^2}$이고 구면 한켈 함수의 (4)의 (ii)에서 $|\mathsf{h}_n(x)| \ge (2n - 1)!!\,x^{-n-1} \to \infty$이므로 오른쪽은 $0$으로 간다.

**3의 증명.** $x \to \infty$일 때 [[dirichlet-to-neumann-map-on-a-sphere|구면의 디리클레–노이만 작용소]]의 (5)에 의해 $xw \to -\frac{i\nu}{2}$이다. 따라서 $|\mathfrak{z} - \gamma_0| = |w - 1| \to 1$, $x|\mathfrak{z} - \gamma_1| \to \frac\nu2$이고, $\overline{\mathfrak{z}} = -ix - 1 + \overline{w}$이므로 $\frac1x|\overline{\mathfrak{z}} - \gamma_j| \to 2$이다.

**4의 증명.** $|\varrho| < 1$이므로 $\mathsf{h}_n(ka) + \varrho\overline{\mathsf{h}_n(ka)} \ne 0$이다. [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 (1)에 의해 $\mathsf{h}_n(kr)Y(\hat{x})$는 원점 밖에서 헬름홀츠 방정식의 해이고 $u_*$는 적은 식이다. 켤레를 취하면 $\overline{\mathsf{h}_n(kr)}Y(\hat{x})$도 해이므로 적은 $u$는 $\overline{\Omega_R}$의 둘레에서 매끄러운 해이고, (2)에 의해 $(\mathrm{A}_j)$를 만족한다. $v \in V_R$이면 $\operatorname{Trc}_Dv = 0$이므로 경계 자취의 (3)을 $v$와 $\partial_lu$에 쓰고 $l$에 대하여 더하면
$$
\begin{aligned}
&\langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
&\quad = \langle \partial_ru, \operatorname{Trc}_Rv \rangle_{S_R} \\
&\quad = \frac{\gamma_j}{R}\langle \operatorname{Trc}_Ru, \operatorname{Trc}_Rv \rangle_{S_R}
\end{aligned}
$$
이다. 곧 $b_j(u, v) = 0$이다. 그런 두 해의 차는 $V_R$의 원소이므로 (1)에 의해 $0$이다.

$p = \mathsf{h}_n(kr)$, $q = \mathsf{h}_n(ka)$라 하면
$$
\frac{p + \varrho\overline{p}}{q + \varrho\overline{q}} - \frac pq = \frac{\varrho\,(\overline{p}q - p\overline{q})}{q\,(q + \varrho\overline{q})}
$$
이고, 분자의 절댓값은 $2|\varrho|\,|p|\,|q|$ 이하, 분모의 절댓값은 $|q|^2(1 - |\varrho|)$ 이상이다.

**5의 증명.** [[reflection-of-plane-waves|평면파의 반사와 굴절]]의 (4)의 (i)에서 $\beta = 1$인 경우이다.

**6의 증명.** (iii) $\frac{1}{ix - 1} = -\frac{1 + ix}{1 + x^2}$이므로
$$
\operatorname{Im}\gamma_{2,n} = x\Bigl(1 - \frac{\nu}{2(1 + x^2)}\Bigr)
$$
이다. $\operatorname{Im}\mathfrak{z} > 0$이므로 (b)에서 나온다.

(i)과 (ii) $s = \frac{i}{2x}$, $a_l = \frac{(n + l)!}{l!\,(n - l)!}$($l \le n$), $l > n$이면 $a_l = 0$이라 하고 $T(s) = \sum_la_ls^l$이라 하자. 구면 한켈 함수의 (1)의 (i)에서 $\mathsf{h}_n(x)$는 $\frac{e^{ix}}{x}T(s)$의 상수배이고 $x\frac{ds}{dx} = -s$이므로 $w = -\frac{sT'(s)}{T(s)}$이다. 한편 $ix = -\frac{1}{2s}$이므로
$$
\frac{\nu}{2(ix - 1)} = -\frac{\nu s}{1 + 2s}
$$
이다. $n = 0$이면 둘 다 $0$이고, $n = 1$이면 $T = 1 + 2s$이므로 둘이 같다. (i)이 나온다. 이때 (2)의 논법대로 분모는 $0$이 아니다. $n = 0$이면 $\gamma_{2,0} = \gamma_1$이고, $n = 1$이면 $\nu = 2 < 2(1 + x^2)$이어서 $\operatorname{Im}\gamma_{2,1} > 0 > \operatorname{Im}\overline{\mathfrak{z}}$이기 때문이다.

일반으로 $a_1 = \nu$, $a_2 = \frac{\nu(\nu - 2)}{2}$, $a_3 = \frac{\nu(\nu - 2)(\nu - 6)}{6}$이다($n$이 작아 $a_l = 0$인 경우에도 맞다). $s \to 0$일 때
$$
\begin{aligned}
&\frac{sT'(s)}{T(s)} = a_1s + (2a_2 - a_1^2)s^2 \\
&\quad + (3a_3 - 3a_1a_2 + a_1^3)s^3 \\
&\quad + O(s^4) \\
&= \nu s - 2\nu s^2 + \nu(6 - \nu)s^3 \\
&\quad + O(s^4)
\end{aligned}
$$
이고 $\frac{\nu s}{1 + 2s} = \nu s - 2\nu s^2 + 4\nu s^3 + O(s^4)$이다. 그러므로
$$
\mathfrak{z} - \gamma_{2,n} = \nu(\nu - 2)s^3 + O(s^4)
$$
이고 $8x^3|\mathfrak{z} - \gamma_{2,n}| \to \nu|\nu - 2|$이다. $\frac1x|\overline{\mathfrak{z}} - \gamma_{2,n}| \to 2$로 나눈다. $x$가 충분히 크면 분모는 $0$이 아니다.
:::

## 예시와 반례

:::example[반사율의 표]
$|\varrho_n^{(j)}|$는 $x = kR$만으로 정해집니다.

| $kR$ | 차수 | $n = 0$ | $n = 1$ | $n = 3$ | $n = 6$ | $n = 10$ |
|---|---|---|---|---|---|---|
| $10$ | $0$차 | $0.0499$ | $0.0509$ | $0.0632$ | $0.149$ | $0.584$ |
| $10$ | $1$차 | $0$ | $0.0050$ | $0.0315$ | $0.131$ | $0.565$ |
| $10$ | $2$차 | $0$ | $0$ | $0.00080$ | $0.0157$ | $0.316$ |
| $40$ | $0$차 | $0.0125$ | $0.0125$ | $0.0127$ | $0.0144$ | $0.0221$ |
| $40$ | $1$차 | $0$ | $0.00031$ | $0.0019$ | $0.0066$ | $0.0178$ |
| $40$ | $2$차 | $0$ | $0$ | $2.9 \times 10^{-6}$ | $4.2 \times 10^{-5}$ | $0.00031$ |

$n$이 작으면 $1$차 조건이 $0$차보다 훨씬 낫습니다. $n$이 $kR$에 가까우면 둘이 비슷하게 나쁩니다. 반사율이 $1$에 가까운 것은 차수를 올려서 고칠 수 있는 일이 아닙니다.
:::

:::example[부드러운 공의 산란 단면적]
반지름이 $1$인 부드러운 공에 평면파가 부딪히는 문제([[scattering-by-a-soft-sphere|부드러운 공에 의한 산란]])를 자른 영역에서 푼다고 합시다. 산란파의 $n$차 성분은 (4)의 식의 상수배입니다. $S_R$에서 얻은 값을 방사하는 해로 이어 산란 단면적을 계산하면
$$
\begin{aligned}
&\frac{4\pi}{k^2}\sum_n(2n + 1) \\
&\ \cdot \left|\frac{b_n(k)}{\mathsf{h}_n(k)}\cdot\frac{1 + \varrho\,\overline{\mathsf{h}_n(kR)}/\mathsf{h}_n(kR)}{1 + \varrho\,\overline{\mathsf{h}_n(k)}/\mathsf{h}_n(k)}\right|^2
\end{aligned}
$$
입니다. $b_n$은 [[plane-wave-expansion|평면파의 르장드르 전개]]의 계수이고 $\varrho = \varrho_n^{(j)}$입니다. $n < k + 25$인 항을 더한 값은 다음과 같습니다. 칸을 나누는 데서 오는 오차는 들어 있지 않습니다.

| $k$ | 참값 | $R$ | $0$차 | $1$차 |
|---|---|---|---|---|
| $1$ | $10.626$ | $2$ | $14.76$ | $10.47$ |
| $1$ | | $4$ | $9.58$ | $10.51$ |
| $1$ | | $16$ | $10.05$ | $10.61$ |
| $5$ | $8.176$ | $2$ | $7.84$ | $7.50$ |
| $5$ | | $4$ | $8.03$ | $7.99$ |
| $5$ | | $16$ | $8.17$ | $8.16$ |
| $10$ | $7.531$ | $2$ | $6.76$ | $6.79$ |
| $10$ | | $4$ | $7.37$ | $7.37$ |
| $10$ | | $16$ | $7.51$ | $7.52$ |

$k = 1$에서는 퍼지는 모양이 구에 가까워 $1$차 조건이 크게 낫습니다. $k = 5$, $R = 2$에서는 오히려 $0$차가 참값에 가깝습니다. 단면적의 오차는 되돌아온 파동의 크기뿐 아니라 위상에도 달렸기 때문입니다. $n = 3$인 항을 보면 반사율은 $0$차가 $0.063$, $1$차가 $0.032$인데, 그 항의 오차는 $-0.21$과 $-0.36$입니다. 산란파 자체의 오차를 물체 가까이($1 < r < \frac32$)에서 재면 $0.105$와 $0.063$으로 $1$차가 낫습니다. 어느 조건에서나 반사율을 줄이는 길은 $R$을 충분히 키우는 것입니다. 다만 오차는 줄어들면서 출렁이므로 $R$을 조금 키운 답이 꼭 더 낫지는 않습니다.
:::

:::example[물체 가까이에서의 오차]
같은 문제의 산란파를 $1 < r < \frac32$에서 $\mathbf{L}^2$ 노름으로 재면 $k = 5$일 때 상대 오차는 다음과 같습니다.

| $R$ | $0$차 | $1$차 | $2$차 |
|---|---|---|---|
| $4$ | $0.0397$ | $0.0144$ | $1.9 \times 10^{-4}$ |
| $8$ | $0.0183$ | $0.0035$ | $1.1 \times 10^{-5}$ |
| $16$ | $0.0091$ | $0.00088$ | $6.9 \times 10^{-7}$ |

$R$이 두 배가 될 때마다 오차가 약 $\frac12$배, $\frac14$배, $\frac1{16}$배가 됩니다. (3)과 (6)의 (ii)의 거듭제곱 그대로입니다.
:::

:::counterexample[비스듬히 부딪히는 파동]
(5)의 계수의 크기는 각이 $30°$이면 $0.072$, $45°$이면 $0.172$, $60°$이면 $0.333$, $80°$이면 $0.704$입니다. 경계를 멀리 밀어도 각이 그대로이면 이 수는 달라지지 않습니다. 공 모양의 경계에서 $R$을 키우면 나아지는 까닭은 물체에서 나온 파동이 먼 구면에 거의 수직으로 부딪히기 때문입니다. 길쭉한 직사각형을 계산 영역으로 쓰면 긴 변을 스치는 파동이 생겨 이 이점을 잃습니다.
:::

## 확인 질문

:::check[$D$가 공집합이고 조건이 $(\mathrm{A}_0)$이면 (1)의 문제는 무엇인가?]
공 $B(0, R)$에서 경계 조건 $\partial_ru = iku$를 준 안쪽 임피던스 문제입니다. 경계가 소리를 삼키므로 공명이 없고, 어떤 $k$에서도 해가 하나 있습니다.
:::

:::check[부드러운 벽의 조건 $u = 0$을 $S_R$에 주면 $\varrho$는 무엇인가? 무엇이 나빠지는가?]
$\mathsf{h}_n(x) + \varrho\,\overline{\mathsf{h}_n(x)} = 0$이므로 $|\varrho| = 1$입니다. 모든 차수의 파동이 통째로 되돌아옵니다. (4)의 식의 분모가 $0$이 될 수도 있어서, 자른 영역의 공명이 생깁니다.
:::

:::check[$2$차 조건에서 반사율이 $1$보다 커지는 차수가 있다. 그래도 위의 표에서 $2$차가 가장 나은 까닭은 무엇인가?]
$1$보다 커지는 것은 $n(n + 1) > 2(1 + k^2R^2)$인 성분, 곧 $n$이 대략 $1.4kR$보다 큰 성분뿐입니다. 그런 성분은 물체에서 $S_R$까지 오는 동안 거의 사라져서 되돌아올 것이 없습니다. 다만 허수부의 부호를 쓰는 (1)의 유일성의 논법은 이 조건에 통하지 않습니다.
:::
