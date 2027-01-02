---
title: 중심력 퍼텐셜과 반지름 방정식
title_en: Central Potentials and the Radial Equation
aliases: [중심력장, 반지름 방정식, 원심 퍼텐셜, 각운동량 양자수, central potential, radial equation, centrifugal potential]
kind: theorem
field: partial-differential-equations
msc: ["35J10", "81Q05", "35P05", "33C55"]
level: grad
summary: 퍼텐셜이 중심까지의 거리에만 달려 있으면 3차원의 고윳값 문제가 반직선 위의 상미분방정식으로 나누어진다는 것을 증명한다. 구면조화함수로 나누는 것이 모든 고유벡터를 빠뜨리지 않는다는 것과, 원점에서 어떤 해만 허용되는지를 정확히 정하고, 공 속에 갇힌 입자의 에너지를 구한다.
requires: [hardy-and-coulomb-inequalities, orthogonality-of-spherical-harmonics, explicit-spherical-harmonics, completeness-of-spherical-harmonics, harmonic-homogeneous-polynomials, spherical-mean-in-rn, polar-coordinates-in-rn, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, weak-derivatives-of-classical-functions, sobolev-functions-on-an-interval, dini-theorem, linear-equation-of-order-n, zero-extension-and-zero-on-a-ball, logarithmic-cutoffs-at-a-point, bessel-function, bessel-differential-equation, bessel-recurrence-relations]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "Section 7, 식 (7.29)–(7.33) (p.67)"
    checked: original
    note: "출처는 일반의 차원 ν 에서 전개와 반지름 방향의 연산자를 증명 없이 적는다. ν = 3 을 넣고 ½ 을 곱하면 이 항목의 (1), (2)의 꼴이다."
  - ref: komech-lectures-on-quantum-mechanics
    loc: "Section 8.1 (pp.63–65), Section 8.2, 식 (8.13)–(8.18) (p.65), Section 8.3, 식 (8.21)–(8.26) (p.66)"
    checked: original
    note: "출처는 변수분리의 보조정리 8.5 를 형식적인 증명(Formal Proof)으로 적고, 구면좌표의 라플라시안을 8.2 에서 계산하며, 원점에서 지수가 음수인 해를 유한한 에너지의 조건으로 버린다. 이 항목의 (1)의 완비성과 (3), (4)의 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[33] Scattering in a spherical geometry (p.168), [47.1] (pp.236–237), 식 (47.1)–(47.8)"
    checked: original
    note: "출처는 u(r) = rR(r) 로 놓으면 1차원 방정식이 되고 u(0) = 0 을 경계조건으로 쓴다고 적는다. [47.1]은 원심 퍼텐셜을 더한 유효 퍼텐셜로 같은 방정식을 적는다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "5장, The 3D HO (pp.100–103), 식 (101)–(115), 6장, Solution for the radial part (pp.124–125)"
    checked: original
    note: "두 곳에서 모두 거리를 곱한 함수로 바꾸어 반지름 방정식을 얻고, 원점에서 두 지수 l + 1 과 −l 가운데 앞의 것을 고른다. p.125 는 모든 l 에서 원점의 값이 0 이라고 적는다. 3차원 조화진동자의 풀이는 예시 '조화진동자를 거리로 풀기'의 함수를 포함한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $r = \lVert x \rVert$이다. $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}^3; \mathbb{C})$, $\mathbf{H}^1 = \mathbf{H}^1(\mathbb{R}^3; \mathbb{C})$, $J$, $\mathsf{D}_j$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고, $\mathbf{L}^2_+ = \mathbf{L}^2((0, \infty); \mathbb{C})$에서는 $J_+$로 쓴다. $\mathscr{Y}_l$은 $l$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]의 공간, $\widehat{\mathsf{Y}}_{l,m}$($-l \le m \le l$)은 [[explicit-spherical-harmonics|구면조화함수의 명시적 기저]]의 (4)의 것, $\mathsf{m}$은 구면 위의 평균이다. 복소수값 함수의 평균은 실수부와 허수부에서 정한다.

**퍼텐셜.** $V : (0, \infty) \to \mathbb{R}$는 연속이고, 실수 $C$가 있어 모든 $r > 0$에서 $|V(r)| \le C(1 + \frac1r)$이라 하자. [[hardy-and-coulomb-inequalities|하디 부등식]]에 의해 $u \in \mathbf{H}^1$이면 $V(r)u \in \mathbf{L}^2$이다. $E$가 실수이고 $u \in \mathbf{H}^1$이 모든 $z \in \mathbf{H}^1$에서
$$
\begin{aligned}
&\tfrac12\sum_{j=1}^{3}\langle \mathsf{D}_ju, \mathsf{D}_jz \rangle \\
&\quad + \langle V(r)u, z \rangle = E\langle u, z \rangle
\end{aligned}
$$
를 만족할 때 $u$가 $E$의 **고유공간**에 든다고 하고, $0$이 아닌 그런 $u$가 있으면 $E$를 **고윳값**이라 한다.

**반지름 방정식.** $l$이 $0$ 이상인 정수일 때 $(0, \infty)$에서의 방정식
$$
-\tfrac12v'' + \Bigl(\frac{l(l + 1)}{2r^2} + V(r)\Bigr)v = Ev
$$
를 각운동량 양자수가 $l$인 **반지름 방정식**(radial equation)이라 하고, $\frac{l(l+1)}{2r^2}$을 **원심 퍼텐셜**(centrifugal potential)이라 한다.

다음이 성립한다.

1. (**구면조화함수로 나누기**) $Y \in \mathscr{Y}_l$이고 $\mathsf{m}(Y^2) = 1$이라 하자. 연속이고 제곱적분가능한 모든 $v : (0, \infty) \to \mathbb{C}$에서 $T_YJ_+v$가 함수
   $$
   (4\pi)^{-1/2}\,\frac{v(r)}{r}\,Y\Bigl(\frac xr\Bigr)
   $$
   가 주는 원소인, 내적을 보존하는 선형사상 $T_Y : \mathbf{L}^2_+ \to \mathbf{L}^2$가 정확히 하나 있다.
   - (i) $f \in C_c(\mathbb{R}^3; \mathbb{C})$이면 $T_Y^*Jf$는 $r$에서의 값이 $(4\pi)^{1/2}r\,\mathsf{m}\bigl(f(r\omega)Y(\omega)\bigr)$인 함수가 주는 원소이다.
   - (ii) $T_{l,m} = T_{\widehat{\mathsf{Y}}_{l,m}}$으로 쓰면, 서로 다른 짝 $(l, m)$에서 $T_{l,m}$의 상은 서로 직교하고, 모든 $u \in \mathbf{L}^2$에서
     $$
     \begin{aligned}
     u &= \sum_{l=0}^{\infty}\sum_{m=-l}^{l}T_{l,m}T_{l,m}^*u, \\
     \lVert u \rVert^2 &= \sum_{l=0}^{\infty}\sum_{m=-l}^{l}\lVert T_{l,m}^*u \rVert^2
     \end{aligned}
     $$
     이다.
2. (**라플라시안**) $v$가 $(0, \infty)$에서 두 번 연속미분가능하면 $x \ne 0$에서
   $$
   \begin{aligned}
   &-\tfrac12\operatorname{lap}\Bigl(\frac{v(r)}{r}Y\Bigl(\frac xr\Bigr)\Bigr) \\
   &= \frac1r\Bigl(-\tfrac12v'' + \frac{l(l + 1)}{2r^2}v\Bigr)Y\Bigl(\frac xr\Bigr)
   \end{aligned}
   $$
   이다.
3. (**고유벡터의 성분**) $u$가 $E$의 고유공간에 들면, $Y$가 (1)과 같을 때 $T_Y^*u = J_+v$인 연속함수 $v$가 있고 다음이 성립한다.
   - (i) $v$는 두 번 연속미분가능하고 $l$에 대한 반지름 방정식을 만족한다.
   - (ii) $r \to 0$일 때 $r^{-l-1}v(r)$는 복소수 $\alpha$로 수렴한다. $\alpha = 0$이면 $v = 0$이다.
4. (**거꾸로**) $v$가 두 번 연속미분가능하고 $l$에 대한 반지름 방정식을 만족하며, $r \to 0$일 때 $r^{-l-1}v(r)$가 수렴하고, $\int_0^\infty|v|^2$과 $\int_1^\infty|v'|^2$이 유한하다고 하자. 그러면 $T_YJ_+v$는 $E$의 고유공간에 든다. 정해진 $l$과 $E$에서 이런 $v$ 전체의 차원은 $1$ 이하이다.
5. (**공 속의 입자**) $\rho > 0$이라 하자. 반지름이 $\rho$인 공 $B$ 안에서 퍼텐셜이 $0$이고 벽을 넘지 못하는 입자의 에너지, 곧 모든 $z \in \mathbf{H}^1_0(B; \mathbb{C})$에서 $\frac12\sum_j\langle \mathsf{D}_ju, \mathsf{D}_jz \rangle = E\langle u, z \rangle$인 $0$ 아닌 $u \in \mathbf{H}^1_0(B; \mathbb{C})$가 있는 $E$는
   $$
   E = \frac{\zeta^2}{2\rho^2}
   $$
   전체이다. $\zeta$는 $\operatorname{J}_{l+1/2}$($l = 0, 1, 2, \dots$)의 양의 영점이다. 정해진 $E$에서 $\zeta = \rho\sqrt{2E}$가 $\operatorname{J}_{l+1/2}$의 영점인 $l$은 유한 개이고, 그런 $l$마다 $r^{-1/2}\operatorname{J}_{l+1/2}\bigl(\frac{\zeta r}{\rho}\bigr)\widehat{\mathsf{Y}}_{l,m}\bigl(\frac xr\bigr)$($-l \le m \le l$)가 주는 $2l + 1$개의 원소를 모은 것이 고유공간의 기저이다. $l = 0$이면 $\zeta = k\pi$($k$는 자연수)이고, $l = 1$이면 $\zeta$는 $\tan\zeta = \zeta$의 양의 해이며 가장 작은 것은 약 $4.4934$이다.
:::

:::english
In $\mathbb{R}^3$ let $V : (0, \infty) \to \mathbb{R}$ be continuous with $|V(r)| \le C(1 + \frac1r)$, and let eigenvectors $u \in \mathbf{H}^1$ be defined by the weak equation with the form $\frac12\sum\langle \mathsf{D}_ju, \mathsf{D}_jz \rangle + \langle Vu, z \rangle$. The **radial equation** is $-\frac12v'' + \bigl(\frac{l(l+1)}{2r^2} + V\bigr)v = Ev$ on $(0, \infty)$.

1. (**Decomposition**) For $Y \in \mathscr{Y}_l$ with $\mathsf{m}(Y^2) = 1$, $T_Yv = (4\pi)^{-1/2}r^{-1}v(r)Y(x/r)$ defines an isometry from $\mathbf{L}^2((0, \infty); \mathbb{C})$ into $\mathbf{L}^2(\mathbb{R}^3; \mathbb{C})$. (i) $T_Y^*f(r) = (4\pi)^{1/2}r\,\mathsf{m}(f(r\omega)Y(\omega))$ for $f \in C_c$. (ii) The ranges for the basis $\widehat{\mathsf{Y}}_{l,m}$ are mutually orthogonal and $u = \sum T_{l,m}T_{l,m}^*u$ for every $u$.
2. (**Laplacian**) $-\frac12\operatorname{lap}(r^{-1}vY) = r^{-1}\bigl(-\frac12v'' + \frac{l(l+1)}{2r^2}v\bigr)Y$ off the origin.
3. (**Components of eigenvectors**) If $u$ lies in the eigenspace of $E$, each component $v = T_Y^*u$ is $C^2$ and solves the radial equation, and $r^{-l-1}v(r)$ has a limit $\alpha$ at $0$; $\alpha = 0$ forces $v = 0$.
4. (**Converse**) A solution $v$ of the radial equation for which $r^{-l-1}v$ converges at $0$, and $v$ and (on $(1, \infty)$) $v'$ are square integrable, gives an element $T_Yv$ of the eigenspace. For given $l$ and $E$ such $v$ form a space of dimension at most $1$.
5. (**Particle in a ball**) In a ball of radius $\rho$ with hard walls the energies are $\zeta^2/(2\rho^2)$, with $\zeta$ the positive zeros of $\operatorname{J}_{l+1/2}$, each pair $(l, \zeta)$ contributing $2l + 1$ independent eigenvectors. For $l = 0$, $\zeta = k\pi$; for $l = 1$, $\tan\zeta = \zeta$, smallest $\zeta \approx 4.4934$.
:::

## 직관

태양 둘레를 도는 행성의 운동은 방향과 거리로 나누어 봅니다. 각운동량이 보존되므로 거리만의 문제가 되고, 그 대신 중심에서 밀어내는 원심력이 나타납니다. 양자역학에서도 똑같이 합니다. 방향에 따른 모양은 구면조화함수 $Y$가 맡고, 거리에 따른 모양 $v(r)$만 남습니다. 원심력은 퍼텐셜 $\frac{l(l+1)}{2r^2}$으로 나타납니다.

$\frac{v(r)}{r}$로 적는 까닭은 구면의 넓이가 $r^2$에 비례하기 때문입니다. $|v(r)|^2$은 거리가 $r$인 구면 전체에서 입자를 발견할 확률의 밀도입니다. 이렇게 적으면 방정식이 1차원의 슈뢰딩거 방정식과 똑같아집니다.

한 가지가 다릅니다. 반직선에는 끝점 $0$이 있습니다. 반지름 방정식의 해는 원점 가까이에서 $r^{l+1}$처럼 작아지거나 $r^{-l}$처럼 행동합니다. 둘째 것은 3차원의 함수로 보면 원점 둘레에서 운동에너지가 무한합니다. 그래서 첫째 것만 허용됩니다. 이 조건이 에너지를 띄엄띄엄하게 만드는 두 조건 가운데 하나이고, 다른 하나는 멀리서 작아지는 것입니다.

## 증명

:::idea
구면마다 구면조화함수로 전개하고, 나머지가 반지름에 대하여 고르게 작아진다는 것을 디니 정리로 얻는다. 고유벡터의 성분이 방정식을 만족하는 것은 $r^{-1}\psi(r)Y$ 꼴의 시험함수를 넣어 얻고, 원점에서의 행동은 $r^{-1}u \in \mathbf{L}^2$라는 하디 부등식에서 얻는다.
:::

:::hint
$r^lY(\frac xr)$는 조화다항식이다. $\frac vrY$를 방사형 함수와 이 다항식의 곱으로 적고 오일러의 등식을 쓴다.
:::

:::hint
(3)의 (ii)에서는 $P = r^{l+1}v' - (l + 1)r^lv$를 미분한다. $P = r^{2l+2}(r^{-l-1}v)'$이다.
:::

:::hint
$P$의 $0$에서의 극한이 $0$이 아니면 $v$는 $r^{-l}$의 크기이고 $\frac vr$는 제곱적분가능하지 않다.
:::

:::proof
**1의 증명.** $v, w$가 연속이고 제곱적분가능하며 $Y \in \mathscr{Y}_l$, $Z \in \mathscr{Y}_k$라 하자. [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^3 - \{0\}}\frac{v\overline{w}}{4\pi r^2}\,Y\Bigl(\frac xr\Bigr)Z\Bigl(\frac xr\Bigr)dx \\
&\quad = \mathsf{m}(YZ)\int_0^\infty v\overline{w}\,dr \quad \text{(가)}
\end{aligned}
$$
이다($n = 3$이면 $n\kappa_n = 4\pi$이다). 따라서 적은 식은 조밀한 부분공간에서 노름을 보존하고, $\mathbf{L}^2_+$ 위의 사상으로 하나뿐인 방법으로 늘어난다. (i)은 $v \in C_c((0, \infty); \mathbb{C})$와 $f$의 내적을 극좌표로 적으면 나온다.

(ii) 직교는 (가)와 $\mathsf{m}(\widehat{\mathsf{Y}}_{l,m}\widehat{\mathsf{Y}}_{k,p}) = 0$에서 나온다. 상들의 유한합 전체가 조밀함을 보이면 된다. $C_c(\mathbb{R}^3 - \{0\})$의 실수값 함수 $f$를 잡고, $0 < a < b$이며 $a \le r \le b$가 아닌 곳에서 $f = 0$이라 하자. $a_{l,m}(r) = \mathsf{m}(f(r\omega)\widehat{\mathsf{Y}}_{l,m}(\omega))$는 연속이고([[spherical-mean-in-rn|구면 위의 평균]]의 (5)의 (i)) $[a, b]$ 밖에서 $0$이다.
$$
f_N(x) = \sum_{l=0}^{N}\sum_{m=-l}^{l}a_{l,m}(r)\,\widehat{\mathsf{Y}}_{l,m}\Bigl(\frac xr\Bigr)
$$
은 $(4\pi)^{1/2}ra_{l,m}(r)$의 $T_{l,m}$에 의한 상들의 합이다.
$$
\begin{aligned}
F_N(r) &= \mathsf{m}\bigl((f(r\omega) - f_N(r\omega))^2\bigr) \\
&= \mathsf{m}\bigl(f(r\omega)^2\bigr) \\
&\quad - \sum_{l=0}^{N}\sum_{m=-l}^{l}a_{l,m}(r)^2
\end{aligned}
$$
은 $r$에 대하여 연속이고, [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (3)에 의해 $r$마다 $N$이 커질 때 $0$으로 단조감소한다. [[dini-theorem|디니 정리]]의 (3)에 의해 $[a, b]$에서 고르게 수렴하므로 $\lVert Jf - Jf_N \rVert^2 = 4\pi\int_a^br^2F_N(r)dr \to 0$이다. 이런 $f$의 복소 일차결합은 $\mathbf{L}^2$에서 조밀하다.

**2의 증명.** $h(x) = r^lY(\frac xr)$는 조화인 $l$차 동차다항식이고([[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]의 (1)), $g(r) = r^{-l-1}v(r)$라 하면 $\frac vrY = gh$이다. $\sum_jx_j\partial_jh = lh$이므로([[harmonic-homogeneous-polynomials|조화인 동차다항식]]의 (5)의 (ii))
$$
\begin{aligned}
\operatorname{lap}(gh) &= \Bigl(g'' + \frac2rg'\Bigr)h + \frac{2g'}{r}\,lh \\
&= \Bigl(g'' + \frac{2l + 2}{r}g'\Bigr)h
\end{aligned}
$$
이다. 한편 $v = r^{l+1}g$를 두 번 미분하면 $v'' - \frac{l(l+1)}{r^2}v = r^{l+1}\bigl(g'' + \frac{2l+2}{r}g'\bigr)$이다.

**3의 (i)의 증명.** $v = T_Y^*u \in \mathbf{L}^2_+$라 쓰자. $\psi \in C_c^\infty((0, \infty); \mathbb{R})$이면 $\varphi = \frac{\psi(r)}{r}Y(\frac xr)$는 $C_c^\infty(\mathbb{R}^3)$의 함수이고 $J\varphi = (4\pi)^{1/2}T_YJ_+\psi$이다. 고유공간의 등식에 $z = J\varphi$를 넣고 $\mathsf{D}_j$를 $\varphi$로 옮긴 다음 (2)를 쓰면
$$
\bigl\langle v,\ J_+\bigl(-\tfrac12\psi'' + W\psi\bigr) \bigr\rangle = 0
$$
이다. 여기서 $W = \frac{l(l+1)}{2r^2} + V - E$는 $(0, \infty)$에서 연속이다.

$0 < a < b$라 하자. $(a, b)$에서 $q = 2Wv$는 제곱적분가능한 원소이다. [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (3)에 의해 약한 도함수가 $q$인 연속함수 $k : [a, b] \to \mathbb{C}$가 있다. $K(r) = \int_a^rk$라 하면 $K$는 연속미분가능하고, $\psi \in C_c^\infty((a, b); \mathbb{R})$에서 부분적분을 두 번 하면 $\int K\psi'' = \langle q, \psi \rangle$이다. 따라서 $y = v - K$는 이런 모든 $\psi$에서 $\langle y, \psi'' \rangle = 0$을 만족한다.

$y$는 일차함수이다. 실제로 $\int\chi_0 = 1$, $\int r\chi_0 = 0$, $\int\chi_1 = 0$, $\int r\chi_1 = 1$인 $\chi_0, \chi_1 \in C_c^\infty((a, b); \mathbb{R})$를 잡자. $\chi \in C_c^\infty((a, b); \mathbb{R})$에서 $\chi - (\int\chi)\chi_0 - (\int r\chi)\chi_1$은 $1$과 $r$와의 적분이 모두 $0$이므로, 두 번 적분한 것이 다시 $C_c^\infty((a, b); \mathbb{R})$에 들고 $\psi''$의 꼴이다. 따라서 $\langle y, \chi \rangle = \langle y, \chi_0 \rangle\int\chi + \langle y, \chi_1 \rangle\int r\chi$이고, $y$는 일차함수 $\langle y, \chi_0 \rangle + \langle y, \chi_1 \rangle r$가 주는 원소이다.

그러므로 $v$는 $(a, b)$에서 연속미분가능한 함수가 준다. 그러면 $q = 2Wv$가 연속이므로 $k$는 연속미분가능하고 $v'' = k' = 2Wv$이다. $a$, $b$는 마음대로이므로 (i)이 증명되었다.

**3의 (ii)의 증명.** 하디 부등식에 의해 $r^{-1}u \in \mathbf{L}^2$이고 $T_Y$는 $r^{-1}$을 곱하는 것과 바꿀 수 있으므로([[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (3)의 (iv)) $\int_0^\infty\frac{|v|^2}{r^2} < \infty$이다. $C_1$을 $0 < r \le 1$에서 $2|V(r) - E| \le \frac{C_1}{r}$인 수라 하고
$$
\begin{aligned}
g &= r^{-l-1}v, \\
P &= r^{2l+2}g' = r^{l+1}v' - (l + 1)r^lv
\end{aligned}
$$
라 하자. 방정식에 의해 $P' = r^{l+1}\bigl(v'' - \frac{l(l+1)}{r^2}v\bigr) = 2r^{l+1}(V - E)v$이므로 $0 < r \le 1$에서
$$
\begin{aligned}
|P'(r)| &\le C_1r^{l+1}\frac{|v(r)|}{r} \\
&= C_1r^{2l+1}|g(r)| \quad \text{(나)}
\end{aligned}
$$
이다. $\frac{|v|}{r}$는 $(0, 1)$에서 제곱적분가능하므로 $P'$은 $(0, 1)$에서 절대적분가능하고, $r \to 0$일 때 $P$는 어떤 $P_0$으로 수렴한다.

$P_0 \ne 0$이라 하자. $g' = r^{-2l-2}P$이고 $2l + 2 > 1$이므로 $r^{2l+1}g(r) \to -\frac{P_0}{2l + 1}$이고 $r^lv(r)$도 그렇다. 그러면 $\frac{|v|^2}{r^2}$은 $0$ 가까이에서 $r^{-2l-2}$의 양의 상수배보다 커서 적분이 유한할 수 없다. 모순이므로 $P_0 = 0$이고 $|P(r)| \le \int_0^r|P'|$이다.

코시–슈바르츠 부등식을 (나)의 가운데에 쓰면 $|P(r)| \le C_2r^{l + 3/2}$이므로 $|g'(r)| \le C_2r^{-(l + 1/2)}$이다. 이제 $s$가 $l + \frac12, l - \frac12, \dots, \frac32$ 가운데 하나이고 $|g'| \le Cr^{-s}$이면, $s > 1$이므로 $|g| \le C'r^{1-s}$이고 (나)에 의해 $|P(r)| \le C''r^{2l+3-s}$, 곧 $|g'| \le C''r^{-(s-1)}$이다. $l$번 되풀이하면 $|g'| \le C'''r^{-1/2}$이다. 이것은 $(0, 1)$에서 적분가능하므로 $g$는 수렴한다.

극한 $\alpha$가 $0$이라 하자. $0 < \delta \le 1$이고 $(0, \delta]$에서 $|g|$의 상한을 $S$라 하면 (나)에 의해 $|g'(r)| \le r^{-2l-2}\int_0^rC_1s^{2l+1}S\,ds = \frac{C_1S}{2l + 2}$이고, $g(0+) = 0$이므로 $S \le \frac{C_1\delta}{2l+2}S$이다. $\delta$가 작으면 $S = 0$이다. $(0, \delta]$에서 $v = 0$이므로 상미분방정식의 해의 유일성([[linear-equation-of-order-n|n계 선형 방정식]]의 (3)의 (i))에 의해 $v = 0$이다.

**4의 증명.** $g = r^{-l-1}v$가 $0$에서 수렴하므로 (나)에 의해 $P$는 $0$에서 극한을 갖고, 위에서와 같이 그 극한은 $0$이다($0$이 아니면 $g$가 유계가 아니다). 따라서 $(0, 1]$에서 $|g'(r)| \le r^{-2l-2}\int_0^r|P'|$은 유계이다.

$f = (4\pi)^{-1/2}gh$는 원점 밖에서 두 번 연속미분가능하고
$$
\partial_j(gh) = g'\frac{x_j}{r}h + g\,\partial_jh
$$
이다. $r \le 1$에서는 $g$, $g'$, $h$, $\partial_jh$가 모두 유계이다. $r \ge 1$에서 $|\partial_j(gh)|$는 $\frac{|v|+|v'|}{r}$의 상수배 이하이다. 따라서 $f$와 $\partial_jf$는 제곱적분가능하고 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (3)의 (ii)에 의해 $Jf = T_YJ_+v \in \mathbf{H}^1$이다. $\varphi \in C_c^\infty(\mathbb{R}^3 - \{0\}; \mathbb{C})$에서는 부분적분과 (2)에 의해
$$
\begin{aligned}
&\tfrac12\sum_j\langle \mathsf{D}_jJf, \mathsf{D}_jJ\varphi \rangle \\
&\quad = \int\bigl(-\tfrac12\operatorname{lap}f\bigr)\overline{\varphi} \\
&\quad = \int(E - V)f\overline{\varphi}
\end{aligned}
$$
이다. 이런 $J\varphi$는 $\mathbf{H}^1$에서 조밀하고(하디 부등식과 쿨롱 부등식의 (3)) 양쪽은 $\mathbf{H}^1$에서 연속이므로 모든 $z \in \mathbf{H}^1$에서 같다.

차원에 대한 말은 3의 (ii)에서 나온다. $v_1$, $v_2$가 이런 해이고 극한이 $\alpha_1$, $\alpha_2$이면 $\alpha_2v_1 - \alpha_1v_2$의 극한은 $0$이므로 이것은 영함수이다.

**5의 증명.** $u \ne 0$이 그런 원소라 하고 $\tilde u \in \mathbf{H}^1$을 $u$를 밖에서 $0$으로 늘인 것이라 하자([[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)). $z = u$로 놓으면 $E\lVert u \rVert^2 = \frac12\lVert \mathsf{D}\tilde u \rVert^2$이고 하디 부등식에 의해 이것은 양수이다. $E = \frac{k^2}{2}$, $k > 0$으로 쓰자. $v = T_{l,m}^*\tilde u$라 하면, $\psi \in C_c^\infty((0, \rho); \mathbb{R})$인 시험함수만 쓰고 $r^{-1}\tilde u \in \mathbf{L}^2$를 쓰는 3의 증명이 그대로 통하므로, $v$는 $(0, \rho)$에서 $V = 0$인 반지름 방정식을 만족하고 $r^{-l-1}v$는 $0$에서 수렴하며 극한이 $0$이면 $v = 0$이다. 한편
$$
y_l(r) = \sqrt r\,\operatorname{J}_{l+1/2}(kr)
$$
도 같은 방정식을 만족하고([[bessel-differential-equation|베셀 방정식]]의 (1)과 (4)) $r^{-l-1}y_l$은 $0$에서 양수로 수렴한다([[bessel-function|베셀 함수]]의 급수). 따라서 $v$는 $(0, \rho)$에서 $y_l$의 상수배이다.

$v(\rho) = 0$임을 보이자. $\varphi_i \in C_c^\infty(B; \mathbb{C})$가 주는 원소가 $\mathbf{H}^1(B; \mathbb{C})$에서 $u$로 수렴한다고 하자. $v_i(r) = (4\pi)^{1/2}r\,\mathsf{m}\bigl(\varphi_i(r\omega)\widehat{\mathsf{Y}}_{l,m}(\omega)\bigr)$는 $\mathbf{L}^2_+$에서 $v$로 수렴하고, 연속미분가능하며 $v_i(\rho) = 0$이다. 평균 안에서 미분하고 극좌표로 적분하면 $(\frac\rho2, \rho)$에서 $v_i'$의 노름은 $\varphi_i$의 $\mathbf{H}^1$ 노름의 상수배 이하이다. 코시–슈바르츠 부등식에 의해 $i$와 상관없는 $C_0$이 있어 $\frac\rho2 \le r \le \rho$에서 $|v_i(r)| \le C_0(\rho - r)^{1/2}$이고, 연속함수인 극한에서도 $|v(r)| \le C_0(\rho - r)^{1/2}$이다. 그러므로 $v \ne 0$이면 $\operatorname{J}_{l+1/2}(k\rho) = 0$이다.

$l(l + 1) \ge k^2\rho^2$이면 $y_l'' = \bigl(\frac{l(l+1)}{r^2} - k^2\bigr)y_l$이므로, $0$ 가까이에서 양수이고 $0$에서 $0$으로 가는 $y_l$은 양수인 동안 볼록하여 $(0, \rho]$에서 증가하고 영점을 갖지 않는다. 따라서 $v \ne 0$일 수 있는 $l$은 유한 개이고, (1)의 (ii)에 의해 $u$는 적은 원소들의 일차결합이다.

거꾸로 $\operatorname{J}_{l+1/2}(k\rho) = 0$이라 하자. $B$에서 $\frac{y_l(r)}{r}\widehat{\mathsf{Y}}_{l,m}(\frac xr)$이고 밖에서 $0$인 함수는 원점 밖에서 연속이고 구면과 원점 밖에서 연속미분가능하며, 4의 증명에서 본 것처럼 도함수와 함께 유계이다. 이미 아는 함수의 약한 도함수의 (2)의 (i)과 (3)의 (i)에 의해 이것은 $\mathbf{H}^1$의 원소를 주고, 영 연장의 (3)에 의해 $B$로 제한한 것 $w$는 $\mathbf{H}^1_0(B; \mathbb{C})$에 든다. $\varphi \in C_c^\infty(B - \{0\}; \mathbb{C})$와 짝지으면 4의 증명처럼 (2)에서 등식이 나오고, 이런 $J_B\varphi$는 $\mathbf{H}^1_0(B; \mathbb{C})$에서 조밀하다([[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)). 이 원소들은 (1)에 의해 서로 직교하므로 일차독립이다.

$\operatorname{J}_{1/2}$은 양의 인자를 빼면 $\sin\zeta$이고, $\operatorname{J}_{3/2}$은 $\frac{\sin\zeta}{\zeta} - \cos\zeta$이다([[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)). $\cos\zeta = 0$이면 뒤의 값은 $0$이 아니므로 영점은 $\tan\zeta = \zeta$의 해이다. $\zeta\cos\zeta - \sin\zeta$의 도함수는 $-\zeta\sin\zeta$여서 이 함수는 $(0, \pi)$에서 음수이고 $(\pi, 2\pi)$에서 증가하며, $\zeta = 4.4934$와 $4.4935$에서 부호가 다르다.
:::

:::remark[중심력 문제를 푸는 순서]
1. 퍼텐셜이 $|V| \le C(1 + \frac1r)$인지 확인합니다. 원점에서 $-\frac{\gamma}{r^2}$처럼 깊어지면 허용되는 해의 지수가 달라지므로 이 항목을 그대로 쓸 수 없습니다.
2. $l = 0, 1, 2, \dots$마다 반지름 방정식을 풀고, 원점에서 $r^{l+1}$처럼 작아지는 해를 고릅니다. 이런 해는 상수배를 빼면 하나뿐입니다.
3. 그 해가 멀리서 제곱적분가능한 $E$를 찾습니다. 찾은 $E$마다 $2l + 1$개의 고유벡터가 나옵니다.
4. (1)의 (ii)와 (3)이 있으므로 이렇게 찾은 것 말고 다른 고유벡터는 없습니다.
:::

## 예시와 반례

:::example[공 속의 입자의 낮은 준위]
$\rho = 1$일 때 낮은 에너지는 차례로 $\frac{\pi^2}{2} \approx 4.935$($l = 0$), $10.095$($l = 1$), $16.609$($l = 2$), $2\pi^2 \approx 19.739$($l = 0$)입니다. 중복도는 차례로 $1$, $3$, $5$, $1$입니다. 각운동량이 크면 원심 퍼텐셜이 입자를 벽 쪽으로 밀어 에너지가 올라갑니다.
:::

:::example[조화진동자를 거리로 풀기]
$V = \frac12r^2$은 (3)과 (4)의 조건을 만족하지 않지만 (2)는 그대로 쓸 수 있습니다. $v = r^{l+1}e^{-r^2/2}$을 넣으면
$$
\begin{aligned}
&-\tfrac12v'' + \frac{l(l + 1)}{2r^2}v + \tfrac12r^2v \\
&\quad = \Bigl(l + \frac32\Bigr)v
\end{aligned}
$$
입니다. 3차원 조화진동자의 준위 $N + \frac32$ 가운데 $l = N$인 것들입니다.
:::

:::counterexample[원점의 조건을 빼면 없는 에너지가 생깁니다]
$V = 0$, $l = 0$이면 모든 $s > 0$에서 $v = e^{-sr}$은 $E = -\frac{s^2}{2}$인 반지름 방정식의 해이고 제곱적분가능합니다. 그러나 자유 입자에는 음의 고윳값이 없습니다. $\frac vr = \frac{e^{-sr}}{r}$은 $\mathbf{L}^2$의 원소이지만 $\mathbf{H}^1$의 원소가 아닙니다. $r^{-1}v$의 극한이 없다는 것이 (3)의 (ii)에서 이 해를 걸러 냅니다.
:::

:::counterexample[모든 고유벡터가 $\frac{v(r)}{r}Y$ 꼴인 것은 아닙니다]
공 속의 입자에서 $l = 1$인 고유벡터 셋의 합은 여전히 $\frac{v(r)}{r}Y$ 꼴이지만, 서로 다른 $l$에서 같은 에너지가 나오는 퍼텐셜에서는 그렇지 않습니다. 수소 원자가 그런 경우입니다. (3)이 말하는 것은 고유벡터의 성분이 모두 같은 $E$의 해라는 것입니다.
:::

## 확인 질문

:::check[$l = 0$일 때 반지름 방정식의 해는 원점에서 어떤 조건을 만족합니까?]
$\frac{v(r)}{r}$가 수렴하므로 $v(0) = 0$입니다. 원점에 벽이 있는 1차원 문제와 같습니다. 그래서 3차원 중심력 퍼텐셜의 $l = 0$인 묶인 상태는, 퍼텐셜을 좌우로 대칭이 되게 이어 붙인 직선 위의 문제에서 홀함수인 상태에 해당합니다.
:::

:::check[에너지의 중복도가 $2l + 1$의 꼴로 나오는 까닭은 무엇입니까?]
반지름 방정식에는 $l$만 나오고 $m$은 나오지 않습니다. 따라서 해 $v$ 하나가 $-l \le m \le l$인 모든 $\widehat{\mathsf{Y}}_{l,m}$과 짝을 이룹니다. 물리적으로는 공간을 돌려도 퍼텐셜이 바뀌지 않아서, 궤도의 방향만 다른 상태들이 같은 에너지를 갖는 것입니다.
:::
