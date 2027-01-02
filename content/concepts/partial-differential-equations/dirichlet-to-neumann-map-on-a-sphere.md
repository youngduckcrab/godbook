---
title: 구면의 디리클레–노이만 작용소
title_en: The Dirichlet-to-Neumann Map on a Sphere
aliases: [DtN 작용소, 디리클레-노이만 사상, 투명 경계 조건, Dirichlet-to-Neumann operator, DtN map, transparent boundary condition, capacity operator]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35P25", "47A07"]
level: grad
summary: 구면에서의 값에서 밖으로 나가는 파동의 바깥쪽 미분을 얻는 작용소를 구면조화함수의 계수로 적는다. 실수부와 허수부의 부호를 밝히고, 이 작용소가 주는 형식이 구면 안쪽 영역의 소볼레프 공간에서 파수를 드러낸 상수로 유계이며 음의 부분과 콤팩트한 부분으로 나뉜다는 것을 증명한다.
requires: [exterior-helmholtz-problem-for-a-ball, spherical-hankel-functions, radiation-condition, orthogonality-of-spherical-harmonics, explicit-spherical-harmonics, completeness-of-spherical-harmonics, spherical-mean-in-rn, polar-coordinates-in-rn, surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, boundary-trace-on-smooth-domains, complex-l2-and-sobolev-spaces, compact-operator, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "3.2절과 Theorem 3.4 p.6; Corollary 3.6 식 (3.8) pp.7–8; 4.1절 식 (4.13) p.10; 4.2절 Theorem 4.1 pp.10–11; 4.4절 식 (4.41)–(4.43) p.17; 노름 식 (2.1) p.3"
    checked: original
    note: "모든 차원 n ≥ 2 에서 작용소를 정의하고 계수를 로그도함수로 적으며, 유계, 실수부와 허수부의 부호, 파수가 0 으로 갈 때의 극한을 분수 차수 소볼레프 공간에서 증명한다. 출처의 파수 s 는 이 사이트의 −ik 이다. 식 (3.8)은 구면의 둘레에서 방정식을 만족하고 구면에서 이 작용소의 조건을 만족하는 함수의 경계 자취를, 파수를 드러낸 노름으로 어림한다. (3)은 그런 조건이 없는 함수를 다룬다. 이 항목은 분수 차수의 공간 대신 성분의 가중합을 쓰고, 계수의 어림과 (3)의 증명은 이 사이트에서 썼다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2.1.1절 식 (2.5) p.3"
    checked: original
    note: "기울기의 노름의 제곱과 k² 곱하기 함수의 노름의 제곱을 더한 가중 노름을 헬름홀츠 문제의 자연스러운 노름으로 쓴다. (3)의 (iii)의 노름이 그것이다."
  - ref: moiola-spence-acoustic-transmission
    loc: "Remark 3.3 p.9"
    checked: original
    note: "방사 조건을 어림하는 가장 간단한 경계 조건으로 ∂u/∂n − iku = 0 을 든다. 반례 'DtN 을 ik 로 바꾸면 같지 않다'는 이 조건과 작용소를 견준 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $k > 0$, $R > 0$이고 $S_R = \{x \in \mathbb{R}^3 : \lVert x \rVert = R\}$이다. $r$, $\hat{x}$, 성분 $g_n$, $\mathsf{h}_n$, $\mathfrak{z}_n$은 [[exterior-helmholtz-problem-for-a-ball|공의 바깥 문제를 급수로 풀기]]의 것이다. $\mathbf{L}^2(S_R; \mathbb{C})$는 공 $B(0, R)$의 경계 위의 $\mathbf{L}^2$ 공간([[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]])의 [[complex-l2-and-sobolev-spaces|복소화]]이다.

**성분.** $g \in \mathbf{L}^2(S_R; \mathbb{C})$의 $n$차 성분은
$$
\begin{aligned}
g_n &= \frac{1}{4\pi R^2}\sum_{j=-n}^{n}\bigl\langle g, \widehat{\mathsf{Y}}_{n,j}(\cdot/R) \bigr\rangle \\
&\qquad \cdot \widehat{\mathsf{Y}}_{n,j}
\end{aligned}
$$
이고, $\langle g_n, h_n \rangle = 4\pi R^2\,\mathsf{m}(g_n\overline{h_n})$, $\lVert g_n \rVert^2 = \langle g_n, g_n \rangle$으로 쓴다. 연속함수의 성분은 공의 바깥 문제에서 정한 것과 같고, $\langle g, h \rangle = \sum_n\langle g_n, h_n \rangle$이다.

**형식.** $[g]^2 = \frac1R\sum_{n=0}^{\infty}(n + 1)\lVert g_n \rVert^2$이 유한한 $g \in \mathbf{L}^2(S_R; \mathbb{C})$ 전체를 $\mathcal{D}_R$이라 하고, $g, h \in \mathcal{D}_R$에 대하여
$$
\begin{aligned}
&\langle \operatorname{DtN}_Rg, h \rangle_{S_R} \\
&\quad = \frac1R\sum_{n=0}^{\infty}\mathfrak{z}_n(kR)\,\langle g_n, h_n \rangle
\end{aligned}
$$
으로 둔다. 급수는 절대수렴한다. 계수마다 $\frac1R\mathfrak{z}_n(kR)$를 곱하는 $\operatorname{DtN}_R$을 구면 $S_R$의 **디리클레–노이만 작용소**(Dirichlet-to-Neumann map)라 한다. 다음이 성립한다.

1. (**뜻**) $g : S_R \to \mathbb{C}$가 연속이고 $\sum_n(n + 1)\max|g_n| < \infty$라 하자.
   - (i) $\operatorname{DtN}_Rg = \frac1R\sum_n\mathfrak{z}_n(kR)g_n$은 고르게 수렴하여 $S_R$의 연속함수이고, 위의 형식은 이 함수와 $h$의 내적이다. $u$가 $r > R$에서 [[radiation-condition|방사하는 해]]이고 $r \ge R$에서 연속이며 $S_R$에서 $g$이면, $r \to R+$일 때 $\partial_ru(r\omega)$는 $\omega \in \mathbb{S}^2$에 대하여 고르게 $(\operatorname{DtN}_Rg)(R\omega)$로 수렴한다.
   - (ii) $0 \le R_0 < R$이고 $u$가 $r > R_0$에서 방사하는 해이면 $g = u|_{S_R}$은 가정을 만족하고 $S_R$에서 $\partial_ru = \operatorname{DtN}_Rg$이다.
2. (**부호와 크기**) $g, h \in \mathcal{D}_R$이라 하자.
   - (i) $-\operatorname{Re}\langle \operatorname{DtN}_Rg, g \rangle_{S_R}$은 $\frac1R\lVert g \rVert^2$ 이상이고 $[g]^2 - k\lVert g \rVert^2$ 이상이다.
   - (ii) $0 \le \operatorname{Im}\langle \operatorname{DtN}_Rg, g \rangle_{S_R} \le k\lVert g \rVert^2$이고, 가운데 값이 $0$인 것은 정확히 $g = 0$일 때이다.
   - (iii) $|\langle \operatorname{DtN}_Rg, h \rangle_{S_R}| \le [g]\,[h] + k\lVert g \rVert\,\lVert h \rVert$이다.
   - (iv) $\langle \operatorname{DtN}_Rg, h \rangle_{S_R} = \langle \operatorname{DtN}_R\overline{h}, \overline{g} \rangle_{S_R}$이다.
3. (**안쪽 영역의 형식**) $D \subset \mathbb{R}^3$은 공집합이거나 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $\overline{D} \subset B(0, R)$이며 $\Omega_R = B(0, R) - \overline{D}$라 하자. $w \in \mathbf{H}^1(\Omega_R; \mathbb{C})$의 경계 자취를 $S_R$로 제한한 것을 $\operatorname{Trc}_Rw \in \mathbf{L}^2(S_R; \mathbb{C})$로 쓴다.
   - (i) $\Omega_R$만으로 정해지는 실수 $C$가 있어 모든 $w$에서 $[\operatorname{Trc}_Rw]^2 \le C\lVert w \rVert_{\mathbf{H}^1}^2$이다. 따라서 $v, w \in \mathbf{H}^1(\Omega_R; \mathbb{C})$에 대하여 $\langle \operatorname{DtN}_R\operatorname{Trc}_Rv, \operatorname{Trc}_Rw \rangle_{S_R}$이 정해진다.
   - (ii) $\mathbf{L}^2(S_R; \mathbb{C})$의 유계 작용소 $\mathsf{T}_k$가 있어 $\lVert \mathsf{T}_k \rVert_{\mathrm{op}} \le k$이고, $g, h \in \mathcal{D}_R$이면
     $$
     \begin{aligned}
     &\langle \operatorname{DtN}_Rg, h \rangle_{S_R} \\
     &\ = -\frac1R\sum_{n=0}^{\infty}(n + 1)\langle g_n, h_n \rangle \\
     &\qquad + \langle \mathsf{T}_kg, h \rangle
     \end{aligned}
     $$
     이다. $\mathsf{T}_k\operatorname{Trc}_R : \mathbf{H}^1(\Omega_R; \mathbb{C}) \to \mathbf{L}^2(S_R; \mathbb{C})$는 [[compact-operator|콤팩트 작용소]]이다.
   - (iii) $\lVert w \rVert_k^2 = \lVert \mathsf{D}w \rVert^2 + k^2\lVert w \rVert^2$으로 쓰자. $k_0 > 0$이면 $\Omega_R$과 $k_0$만으로 정해지는 실수 $C_0$이 있어, 모든 $k \ge k_0$과 $v, w$에서
     $$
     \begin{aligned}
     &|\langle \operatorname{DtN}_R\operatorname{Trc}_Rv, \operatorname{Trc}_Rw \rangle_{S_R}| \\
     &\quad \le C_0\lVert v \rVert_k\,\lVert w \rVert_k
     \end{aligned}
     $$
     이다. $\operatorname{DtN}_R$은 $k$에 따라 달라진다.
4. (**낮은 진동수**) $g, h \in \mathcal{D}_R$이면
   $$
   \begin{aligned}
   &\Bigl|\langle \operatorname{DtN}_Rg, h \rangle_{S_R} \\
   &\quad + \frac1R\sum_{n=0}^{\infty}(n + 1)\langle g_n, h_n \rangle\Bigr| \\
   &\qquad \le k\lVert g \rVert\,\lVert h \rVert
   \end{aligned}
   $$
   이다. $k \to 0+$일 때의 계수 $-\frac{n+1}{R}$은 공의 바깥에서 조화이고 $0$으로 줄어드는 함수 $(R/r)^{n+1}Y(\hat{x})$($Y$는 $n$차 구면조화함수)의 바깥쪽 미분의 계수이다.
5. (**높은 진동수**) $\mathfrak{z}_0(kR) = ikR - 1$이고, $n$을 고정하고 $x \to \infty$이면
   $$
   \begin{aligned}
   &x\bigl(\mathfrak{z}_n(x) - ix + 1\bigr) \\
   &\quad \to -\frac{i\,n(n + 1)}{2}
   \end{aligned}
   $$
   이다.
:::

:::english
The space dimension is $3$. Let $k > 0$, $R > 0$ and $S_R = \{x \in \mathbb{R}^3 : \lVert x \rVert = R\}$. The symbols $r$, $\hat{x}$, the components $g_n$, $\mathsf{h}_n$ and $\mathfrak{z}_n$ are those of the series solution of the exterior problem for a ball. $\mathbf{L}^2(S_R; \mathbb{C})$ is the complexification of the $\mathbf{L}^2$ space on the boundary of $B(0, R)$.

**Components.** The component of degree $n$ of $g \in \mathbf{L}^2(S_R; \mathbb{C})$ is
$$
\begin{aligned}
g_n &= \frac{1}{4\pi R^2}\sum_{j=-n}^{n}\bigl\langle g, \widehat{\mathsf{Y}}_{n,j}(\cdot/R) \bigr\rangle \\
&\qquad \cdot \widehat{\mathsf{Y}}_{n,j} .
\end{aligned}
$$
We write $\langle g_n, h_n \rangle = 4\pi R^2\,\mathsf{m}(g_n\overline{h_n})$ and $\lVert g_n \rVert^2 = \langle g_n, g_n \rangle$. For continuous functions these are the components used for the exterior problem, and $\langle g, h \rangle = \sum_n\langle g_n, h_n \rangle$.

**Form.** Let $\mathcal{D}_R$ be the set of $g \in \mathbf{L}^2(S_R; \mathbb{C})$ for which $[g]^2 = \frac1R\sum_{n=0}^{\infty}(n + 1)\lVert g_n \rVert^2$ is finite. For $g, h \in \mathcal{D}_R$ put
$$
\begin{aligned}
&\langle \operatorname{DtN}_Rg, h \rangle_{S_R} \\
&\quad = \frac1R\sum_{n=0}^{\infty}\mathfrak{z}_n(kR)\,\langle g_n, h_n \rangle .
\end{aligned}
$$
The series converges absolutely. $\operatorname{DtN}_R$, which multiplies each component by $\frac1R\mathfrak{z}_n(kR)$, is the **Dirichlet-to-Neumann map** of $S_R$. The following hold.

1. (**Meaning**) Let $g : S_R \to \mathbb{C}$ be continuous with $\sum_n(n + 1)\max|g_n| < \infty$.
   - (i) $\operatorname{DtN}_Rg = \frac1R\sum_n\mathfrak{z}_n(kR)g_n$ converges uniformly to a continuous function on $S_R$, and the form above is the inner product of this function with $h$. If $u$ is an outgoing solution for $r > R$, continuous for $r \ge R$ and equal to $g$ on $S_R$, then $\partial_ru(r\omega)$ converges to $(\operatorname{DtN}_Rg)(R\omega)$ uniformly in $\omega \in \mathbb{S}^2$ as $r \to R+$.
   - (ii) If $0 \le R_0 < R$ and $u$ is an outgoing solution for $r > R_0$, then $g = u|_{S_R}$ satisfies the assumption and $\partial_ru = \operatorname{DtN}_Rg$ on $S_R$.
2. (**Signs and size**) Let $g, h \in \mathcal{D}_R$.
   - (i) $-\operatorname{Re}\langle \operatorname{DtN}_Rg, g \rangle_{S_R}$ is at least $\frac1R\lVert g \rVert^2$ and at least $[g]^2 - k\lVert g \rVert^2$.
   - (ii) $0 \le \operatorname{Im}\langle \operatorname{DtN}_Rg, g \rangle_{S_R} \le k\lVert g \rVert^2$, and the middle value is $0$ exactly when $g = 0$.
   - (iii) $|\langle \operatorname{DtN}_Rg, h \rangle_{S_R}| \le [g]\,[h] + k\lVert g \rVert\,\lVert h \rVert$.
   - (iv) $\langle \operatorname{DtN}_Rg, h \rangle_{S_R} = \langle \operatorname{DtN}_R\overline{h}, \overline{g} \rangle_{S_R}$.
3. (**The form on an inner domain**) Let $D \subset \mathbb{R}^3$ be empty or a bounded open set with smooth boundary, $\overline{D} \subset B(0, R)$ and $\Omega_R = B(0, R) - \overline{D}$. For $w \in \mathbf{H}^1(\Omega_R; \mathbb{C})$ let $\operatorname{Trc}_Rw \in \mathbf{L}^2(S_R; \mathbb{C})$ be the restriction of its trace to $S_R$.
   - (i) There is a real $C$, determined by $\Omega_R$, with $[\operatorname{Trc}_Rw]^2 \le C\lVert w \rVert_{\mathbf{H}^1}^2$ for all $w$. Hence $\langle \operatorname{DtN}_R\operatorname{Trc}_Rv, \operatorname{Trc}_Rw \rangle_{S_R}$ is defined for $v, w \in \mathbf{H}^1(\Omega_R; \mathbb{C})$.
   - (ii) There is a bounded operator $\mathsf{T}_k$ on $\mathbf{L}^2(S_R; \mathbb{C})$ with $\lVert \mathsf{T}_k \rVert_{\mathrm{op}} \le k$ such that for $g, h \in \mathcal{D}_R$
     $$
     \begin{aligned}
     &\langle \operatorname{DtN}_Rg, h \rangle_{S_R} \\
     &\ = -\frac1R\sum_{n=0}^{\infty}(n + 1)\langle g_n, h_n \rangle \\
     &\qquad + \langle \mathsf{T}_kg, h \rangle .
     \end{aligned}
     $$
     The operator $\mathsf{T}_k\operatorname{Trc}_R : \mathbf{H}^1(\Omega_R; \mathbb{C}) \to \mathbf{L}^2(S_R; \mathbb{C})$ is compact.
   - (iii) Write $\lVert w \rVert_k^2 = \lVert \mathsf{D}w \rVert^2 + k^2\lVert w \rVert^2$. For $k_0 > 0$ there is a real $C_0$, determined by $\Omega_R$ and $k_0$, such that for all $k \ge k_0$ and all $v, w$
     $$
     \begin{aligned}
     &|\langle \operatorname{DtN}_R\operatorname{Trc}_Rv, \operatorname{Trc}_Rw \rangle_{S_R}| \\
     &\quad \le C_0\lVert v \rVert_k\,\lVert w \rVert_k .
     \end{aligned}
     $$
     Here $\operatorname{DtN}_R$ depends on $k$.
4. (**Low frequency**) For $g, h \in \mathcal{D}_R$,
   $$
   \begin{aligned}
   &\Bigl|\langle \operatorname{DtN}_Rg, h \rangle_{S_R} \\
   &\quad + \frac1R\sum_{n=0}^{\infty}(n + 1)\langle g_n, h_n \rangle\Bigr| \\
   &\qquad \le k\lVert g \rVert\,\lVert h \rVert .
   \end{aligned}
   $$
   The coefficients $-\frac{n+1}{R}$ obtained as $k \to 0+$ are those of the outward derivative of the functions $(R/r)^{n+1}Y(\hat{x})$, $Y$ a spherical harmonic of degree $n$, which are harmonic outside the ball and decay to $0$.
5. (**High frequency**) $\mathfrak{z}_0(kR) = ikR - 1$, and for fixed $n$, as $x \to \infty$,
   $$
   \begin{aligned}
   &x\bigl(\mathfrak{z}_n(x) - ix + 1\bigr) \\
   &\quad \to -\frac{i\,n(n + 1)}{2} .
   \end{aligned}
   $$
:::

## 직관

바깥 공간은 끝이 없어서 그대로는 계산하기 어렵습니다. 그래서 물체를 큰 구면으로 둘러싸고 그 안만 보고 싶습니다. 그러려면 구면에 어떤 조건을 붙여야 할까요. 밖으로 나가는 파동은 구면에서의 값만으로 바깥 전체가 정해지고, 그러면 구면에서의 미분도 정해집니다. 값을 주면 미분을 돌려주는 이 규칙이 디리클레–노이만 작용소입니다. 구면에 이 규칙을 조건으로 걸면 파동은 구면이 있는 줄도 모르고 지나갑니다.

두 부호에는 뜻이 있습니다. 허수부가 양수라는 것은 어떤 파동이든 구면을 지나 밖으로 에너지를 내보낸다는 말입니다. 실수부가 음수라는 것은 바깥으로 갈수록 파동이 약해진다는 말입니다.

차수 $n$이 $kR$보다 훨씬 작은 무늬는 구면을 거의 수직으로 지나가는 파동이어서 계수가 $ik$에 가깝습니다. $n$이 $kR$보다 훨씬 큰 무늬는 밖으로 나가지 못하고 표면 가까이에서 줄어들 뿐이어서 계수가 $-\frac{n+1}{R}$에 가깝습니다. 이것은 진동하지 않을 때의 계수와 같습니다. (3)의 (ii)는 이 두 번째 모습이 작용소의 주된 부분이고, 파동다운 성질은 그보다 약한 나머지에 들어 있다는 말입니다.

## 증명

:::idea
모든 것은 계수 $\mathfrak{z}_n(kR)$의 어림에서 나온다. 부호는 구면 한켈 함수의 로그도함수의 부호이고, 콤팩트한 부분은 $|\mathfrak{z}_n(x) + n + 1| \le x$가 $n$에 상관없이 성립한다는 것이다. 안쪽 영역의 함수의 자취가 $\mathcal{D}_R$에 든다는 것은 자취의 성분으로 만든 조화다항식과 부분적분하여 얻는다.
:::

:::hint[1]
$h = \operatorname{Trc}_Rw$일 때 $p = \sum_{n \le N}(r/R)^nh_n(\hat{x})$는 조화다항식이고 $\int_{B(0,R)}\lVert \operatorname{grad} p \rVert^2 = \frac1R\sum_{n \le N}n\lVert h_n \rVert^2$이다.
:::

:::hint[2]
$D$의 둘레에서 $0$이고 $S_R$의 둘레에서 $1$인 매끄러운 함수 $\chi$를 잡아 $w$와 $\chi p$에 부분적분을 쓴다.
:::

:::proof
**성분.** $\mathbf{L}^2(S_R; \mathbb{C})$의 내적은 연속함수에서 $4\pi R^2\mathsf{m}$으로 적힌다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)). 그러므로 연속함수의 성분은 공의 바깥 문제의 것과 같고, [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (4)에 의해 $\lVert g \rVert^2 = \sum_n\lVert g_n \rVert^2$이다. 연속함수는 조밀하고, 유한 합 $\sum_{n \le N}\lVert g_n \rVert^2$은 $g$에 대하여 연속이며 $\lVert g \rVert^2$ 이하이므로 모든 $g$에서 $\lVert g \rVert^2 = \sum_n\lVert g_n \rVert^2$이다. 내적의 등식은 노름의 등식에서 나온다. 구면 한켈 함수의 (5)와 공의 바깥 문제의 (8)의 (ii)에 의해 $x > 0$에서
$$
\begin{aligned}
&\operatorname{Re}\mathfrak{z}_n(x) \le -1, \\
&0 < \operatorname{Im}\mathfrak{z}_n(x) \le x, \\
&|\mathfrak{z}_n(x) + n + 1| \le x \quad (\mathrm{Z})
\end{aligned}
$$
이다. 따라서 $|\mathfrak{z}_n(kR)| \le n + 1 + kR$이고, 코시–슈바르츠 부등식([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]])에 의해 형식의 급수는 절대수렴하며 (2)의 (iii)이 나온다.

**1의 증명.** (i) $|\mathfrak{z}_n(kR)| \le n + 1 + kR$이므로 $\operatorname{DtN}_Rg$의 급수는 고르게 수렴하고, 형식이 그 함수와의 내적인 것은 성분을 견주면 된다. 공의 바깥 문제의 (1)에 의해 $u$는 $a = R$인 급수이다. $R < r \le 2R$에서 항마다 미분하면
$$
\begin{aligned}
&\partial_ru(r\omega) = \frac1r\sum_{n=0}^{\infty}\mathfrak{z}_n(kr) \\
&\qquad \cdot \frac{\mathsf{h}_n(kr)}{\mathsf{h}_n(kR)}\,g_n(\omega)
\end{aligned}
$$
이고 항의 절댓값은 $(n + 1 + 2kR)\max|g_n|$의 $\frac1R$배 이하이다. 그러므로 급수는 $R \le r \le 2R$에서 고르게 수렴하고 합은 연속이며 $r = R$에서 $\operatorname{DtN}_Rg$이다.

(ii) 공의 바깥 문제의 (7)의 (ii)에 의해 $\sum_n\rho^n\max|g_n| < \infty$인 $\rho > 1$이 있으므로 가정이 성립한다. $\partial_ru$는 $S_R$의 둘레에서 연속이므로 (i)의 극한과 같다.

**2의 증명.** (i)은 (Z)의 첫째 부등식과 $-\operatorname{Re}\mathfrak{z}_n(kR) \ge n + 1 - kR$에서 나온다. (ii)는 둘째 줄에서 나온다. 모든 $\operatorname{Im}\mathfrak{z}_n(kR)$가 양수이므로 합이 $0$이면 모든 $g_n$이 $0$이다. (iv)는 $\overline{h}$의 성분이 $\overline{h_n}$이고 $\langle \overline{h_n}, \overline{g_n} \rangle = \langle g_n, h_n \rangle$이기 때문이다.

**3의 증명.** (i) $D$가 공집합이 아니면 $\partial\Omega_R$은 서로소인 $S_R$과 $\partial D$의 합집합이고 $S_R$에서 바깥쪽 법벡터는 $\hat{x}$이다([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (ii)). $\partial\Omega_R$ 위의 적분은 두 쪽의 적분의 합이므로(경계 위의 적분의 (3)의 (iii)) $S_R$로 제한하는 사상은 노름을 키우지 않고 $\mathbf{L}^2$까지 연장된다. $r$의 함수인 매끄러운 $\chi : \mathbb{R}^3 \to [0, 1]$을 $S_R$의 둘레에서 $1$, $\overline{D}$를 품는 어떤 열린집합에서 $0$이 되게 잡는다. $D$가 공집합이면 $\chi = 1$로 둔다.

$h = \operatorname{Trc}_Rw$라 하고 $N \ge 0$에 대하여
$$
\begin{aligned}
p(x) &= \sum_{n=0}^{N}\Bigl(\frac rR\Bigr)^nh_n(\hat{x}), \\
Q_N &= \frac1R\sum_{n=0}^{N}n\lVert h_n \rVert^2
\end{aligned}
$$
이라 하자. $p$는 실수부와 허수부가 조화인 다항식이다. $S_R$에서 $\partial_rp = \frac1R\sum_{n \le N}nh_n$이므로 그린의 첫째 항등식([[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (3))에 의해
$$
\begin{aligned}
\int_{B(0,R)}\lVert \operatorname{grad} p \rVert^2 &= \int_{S_R}\overline{p}\,\partial_rp\,d\sigma \\
&= Q_N
\end{aligned}
$$
이다. 또 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해
$$
\begin{aligned}
\int_{B(0,R)}|p|^2 &= \sum_{n=0}^{N}\frac{R}{2n + 3}\lVert h_n \rVert^2 \\
&\le R\lVert h \rVert^2
\end{aligned}
$$
이다.

경계 자취의 (3)을 $w$와 $\partial_j(\chi p)$에 쓰고 $j$에 대하여 더한다. $\chi p$는 $\partial D$의 둘레에서 $0$이고 $S_R$의 둘레에서 $p$이므로
$$
\begin{aligned}
&\langle \mathsf{D}w, \operatorname{grad}(\chi p) \rangle \\
&\quad + \langle w, \operatorname{lap}(\chi p) \rangle \\
&\ = \langle h, \partial_rp \rangle = Q_N
\end{aligned}
$$
이다. 왼쪽의 내적은 $\mathbf{L}^2(\Omega_R; \mathbb{C})$의 것이다. $\operatorname{grad}(\chi p) = \chi\operatorname{grad} p + p\operatorname{grad}\chi$이고 $\operatorname{lap} p = 0$이므로 $\operatorname{lap}(\chi p) = 2\langle \operatorname{grad}\chi, \operatorname{grad} p \rangle + p\operatorname{lap}\chi$이다. $\chi$의 일계와 이계 편도함수는 유계이므로, $\Omega_R$만으로 정해지는 $C_1$이 있어
$$
\begin{aligned}
&Q_N \\
&\ \le C_1\lVert w \rVert_{\mathbf{H}^1}\bigl(\sqrt{Q_N} + \lVert h \rVert\bigr) \\
&\ \le \tfrac12Q_N + C_1^2\lVert w \rVert_{\mathbf{H}^1}^2 + \tfrac12\lVert h \rVert^2
\end{aligned}
$$
이다. 따라서 $Q_N \le 2C_1^2\lVert w \rVert_{\mathbf{H}^1}^2 + \lVert h \rVert^2$이다. 경계 자취의 (2)에 의해 $\lVert h \rVert^2 \le C_2\lVert w \rVert_{\mathbf{H}^1}^2$이므로 $N \to \infty$로 보내면 $[h]^2 = \lim Q_N + \frac1R\lVert h \rVert^2$이 $\lVert w \rVert_{\mathbf{H}^1}^2$의 상수배 이하이다.

(ii) $\mathsf{T}_kg$를 성분이 $\frac1R(\mathfrak{z}_n(kR) + n + 1)g_n$인 원소로 정한다. (Z)에 의해 계수의 절댓값이 $k$ 이하이므로 $\lVert \mathsf{T}_kg \rVert \le k\lVert g \rVert$이고, 등식은 계수를 더한 것이다. 경계 자취의 (5)와 복소수값 𝐋² 과 소볼레프 공간의 (2)의 (iv)에 의해 $\operatorname{Trc}_R$은 콤팩트 작용소이고, 유계 작용소와의 합성도 그렇다(콤팩트 작용소의 (3)).

(iii) $k \ge k_0$이면 $\lVert w \rVert^2 \le k_0^{-2}k^2\lVert w \rVert^2$이므로 (i)에서 $[\operatorname{Trc}_Rw]^2 \le C\max(1, k_0^{-2})\lVert w \rVert_k^2$이다. 경계 자취의 (2)에서
$$
\begin{aligned}
&k\lVert \operatorname{Trc}_Rw \rVert^2 \\
&\ \le C_3\Bigl(\frac{k^2\lVert w \rVert^2}{k} + k\lVert w \rVert\,\lVert \mathsf{D}w \rVert\Bigr) \\
&\ \le C_3\Bigl(\frac{1}{k_0} + 1\Bigr)\lVert w \rVert_k^2
\end{aligned}
$$
이다. 두 어림을 (2)의 (iii)에 넣는다.

**4의 증명.** 왼쪽은 (3)의 (ii)의 $|\langle \mathsf{T}_kg, h \rangle|$이다. $(R/r)^{n+1}Y(\hat{x})$의 $r = R$에서의 바깥쪽 미분은 $-\frac{n+1}{R}Y$이다.

**5의 증명.** 첫 등식은 구면 한켈 함수의 (5)이다. 그 (1)의 (i)에서 $\mathsf{h}_n(x)$는 $\frac{e^{ix}}{x}q(x)$의 상수배이고
$$
q(x) = 1 + \frac{i\,n(n + 1)}{2x} + \dots
$$
은 $\frac1x$의 다항식이다. 그러므로 $\mathfrak{z}_n(x) = ix - 1 + \frac{xq'(x)}{q(x)}$이고, $x^2q'(x) \to -\frac{i\,n(n+1)}{2}$, $q(x) \to 1$이다.
:::

## 예시와 반례

:::example[계수의 값]
$kR = 5$일 때 $\mathfrak{z}_n(5)$는 다음과 같습니다.

| $n$ | $\mathfrak{z}_n(5)$ |
|---|---|
| $0$ | $-1 + 5i$ |
| $3$ | $-1.322 + 3.770i$ |
| $6$ | $-3.841 + 0.738i$ |
| $10$ | $-9.558 + 0.0003i$ |
| $20$ | $-20.35 + 2 \times 10^{-19}i$ |

$n$이 $5$를 지나면서 허수부가 사라지고 실수부가 $-(n + 1)$에 가까워집니다. 어느 줄에서나 $|\mathfrak{z}_n(5) + n + 1| \le 5$입니다.
:::

:::example[구면이 에너지를 얼마나 내보내나]
$u$가 $r > R_0$에서 방사하는 해이고 $g = u|_{S_R}$이면 (1)의 (ii)에서 $\operatorname{Im}\langle \operatorname{DtN}_Rg, g \rangle_{S_R}$은 $\int_{S_R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma$입니다. $u$가 압력의 진폭이면 이것은 내보내는 일률에 비례합니다. $n$차 성분 하나가 내보내는 양은 $\frac{1}{kR^2|\mathsf{h}_n(kR)|^2}\lVert g_n \rVert^2$이고, 같은 크기로 떨려도 $n$이 크면 거의 내보내지 못합니다. $kR = 5$이면 $n = 10$인 무늬는 $n = 0$인 무늬의 약 $18000$분의 $1$만 내보냅니다.
:::

:::counterexample[DtN 을 ik 로 바꾸면 같지 않다]
파동이 구면을 수직으로 지나간다고 보고 $\partial_ru = iku$를 조건으로 쓰면 편합니다. 그러나 $\frac1R\mathfrak{z}_n(kR)$는 어떤 $n$에서도 $ik$가 아닙니다. 실수부가 $-\frac1R$ 이하이기 때문입니다. $n = 0$이면 차가 $-\frac1R$이고, $n$이 크면 차가 $\frac{n}{R}$쯤으로 커집니다. $R$을 키우고 차수를 고정하면 차는 $0$으로 갑니다.
:::

:::counterexample[모든 제곱적분가능한 값에서 정해지지는 않는다]
$\lVert g_n \rVert = \frac{1}{n+1}$인 $g$는 $\sum\lVert g_n \rVert^2 < \infty$이므로 $\mathbf{L}^2(S_R; \mathbb{C})$의 원소가 되게 잡을 수 있습니다. 그러나 $[g]^2 = \frac1R\sum\frac{1}{n+1} = \infty$이므로 $\mathcal{D}_R$에 들지 않습니다. (2)의 (i)의 둘째 어림에서 부분합의 $-\operatorname{Re}\langle \operatorname{DtN}_R\,\cdot, \cdot\rangle$도 끝없이 커집니다. 이런 $g$는 (3)에 의해 $\mathbf{H}^1$의 원소의 경계 자취가 아닙니다.
:::

## 확인 질문

:::check[S_R 에서 값이 상수 1 인 방사하는 해의 바깥쪽 미분은 얼마인가요?]
$n = 0$인 성분만 있으므로 $\frac1R\mathfrak{z}_0(kR) = ik - \frac1R$입니다. $u = \frac Rr e^{ik(r-R)}$을 직접 미분해도 같습니다.
:::

:::check[허수부의 부호가 음이면 어떤 파동의 작용소인가요?]
들어오는 파동입니다. 시간을 거꾸로 돌리면 해가 켤레로 바뀌고 계수는 $\overline{\mathfrak{z}_n(kR)}$가 됩니다. 실수부는 그대로이고 허수부의 부호만 바뀝니다.
:::
