---
title: 원 위의 경계 자취
title_en: Boundary Trace on Circles
aliases: [원판의 경계 자취, 고리의 경계 자취, 원 위의 단면, trace on circles, boundary trace on a disc, boundary trace on an annulus]
kind: theorem
field: partial-differential-equations
msc: ["46E35"]
level: undergrad
summary: "평면의 원판과 고리에서 𝐇¹ 의 원소를 동심원으로 제한한 단면을 각의 𝐋² 의 원소로 정한다. 두 단면의 차이는 반지름의 비의 로그와 약한 기울기로 눌린다. 경계의 원에서의 단면이 경계 자취이고, 바깥 법선이 들어간 부분적분의 식이 성립하며, 경계 자취가 0 인 것은 𝐇¹₀ 의 원소인 것과 같다."
requires: [l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, smooth-map-on-a-subset, multiplication-operators-on-l2-of-an-open-set, sobolev-space-h1-zero, change-of-variables-in-l2, product-and-change-of-variables-in-h1, local-approximation-in-h1, smooth-bump-functions, change-of-variables-on-open-sets, iterated-integrals-on-open-sets, cauchy-schwarz-inequality, extension-from-a-dense-subspace, divergence-theorem-on-familiar-regions, zero-extension-and-zero-on-a-ball, fourier-series-and-dirichlet-problem, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "Theorem 2.5 (p.17)"
    checked: original
    note: "매끄러운 경계를 갖는 유계 열린집합에서 경계 자취가 유계 작용소라는 것을 증명 없이 적는다. 이 항목은 평면의 원판과 고리에서만 다루고, 극좌표의 한 변수 적분으로 상수를 셈한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, (S5), (S6), (S7) (p.5)"
    checked: original
    note: "립시츠 영역에서 경계 자취의 존재, 경계까지 매끄러운 함수의 조밀성, 𝐇¹₀ 가 경계값이 0 인 원소 전체라는 것을 증명 없이 적는다. 원판과 고리에서의 이 세 사실이 (2), (1), (6)이다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Robin Laplacian, 식 (5.2) (p.36)"
    checked: original
    note: "립시츠 영역에서 경계 자취가 유계 작용소라는 것과 𝐇¹₀ 의 원소의 경계 자취가 0 이라는 것을 다른 책을 인용하여 적는다. 원판과 고리에서의 앞의 것이 (2)이고 뒤의 것이 (6)의 한쪽이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$p \in \mathbb{R}^2$이고 $y(\theta) = (\cos\theta, \sin\theta)$이다. $G$는 다음 둘 가운데 하나이다.

- **원판**: $R > 0$이고 $G = B(p, R)$. 이때 $\mathcal{I} = (0, R]$로 둔다.
- **고리**: $0 < R_1 < R_2$이고 $G = \{x \in \mathbb{R}^2 : R_1 < \lVert x - p \rVert < R_2\}$. 이때 $\mathcal{I} = [R_1, R_2]$로 둔다.

$\mathbf{L}^2(G)$와 $J_G$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(G)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이고 $\lVert \mathsf{D}u \rVert^2 = \lVert \mathsf{D}_1u \rVert^2 + \lVert \mathsf{D}_2u \rVert^2$이다. $\overline{G}$를 포함하는 열린집합에서 [[smooth-map-on-a-subset|매끄러운]] 함수를 $\overline{G}$로 제한한 것 전체의 집합을 $C^\infty(\overline{G})$로 쓴다. $\mathbf{L}^2((-\pi, \pi))$의 사상을 $J$로 쓰고, $r \in \mathcal{I}$와 연속함수 $f : \overline{G} \to \mathbb{R}$에 대하여 $\theta$에서의 값이 $f(p + r\,y(\theta))$인 함수를 $f_r : (-\pi, \pi) \to \mathbb{R}$라 한다.

1. (조밀성) $\{J_Gf : f \in C^\infty(\overline{G})\}$는 $\mathbf{H}^1(G)$에서 조밀하다.
2. (단면) $r \in \mathcal{I}$마다, 모든 $f \in C^\infty(\overline{G})$에서 $\mathsf{s}_r(J_Gf) = Jf_r$인 연속 사상 $\mathsf{s}_r : \mathbf{H}^1(G) \to \mathbf{L}^2((-\pi, \pi))$가 정확히 하나 있다. $\mathsf{s}_r$은 선형이고, 모든 $u \in \mathbf{H}^1(G)$와 $r, s \in \mathcal{I}$에서
   $$
   \lVert \mathsf{s}_ru - \mathsf{s}_su \rVert^2 \le \Bigl|\ln\frac{r}{s}\Bigr|\,\lVert \mathsf{D}u \rVert^2
   $$
   이다. 원판에서는 모든 $r \in \mathcal{I}$에서
   $$
   \lVert \mathsf{s}_ru \rVert \le \frac{2}{r}\lVert u \rVert + \lVert \mathsf{D}u \rVert
   $$
   이고, 고리에서는 모든 $r \in \mathcal{I}$에서
   $$
   \begin{aligned}
   \lVert \mathsf{s}_ru \rVert &\le \Bigl(\frac{2}{R_2^2 - R_1^2}\Bigr)^{1/2}\lVert u \rVert \\
   &\quad + \Bigl(\ln\frac{R_2}{R_1}\Bigr)^{1/2}\lVert \mathsf{D}u \rVert
   \end{aligned}
   $$
   이다. $\mathsf{s}_ru$를 반지름이 $r$인 원에서의 $u$의 **단면**이라 하고, 원판의 $\mathsf{s}_Ru$와 고리의 $\mathsf{s}_{R_1}u$, $\mathsf{s}_{R_2}u$를 경계인 원에서의 **경계 자취**라 한다.
3. (단면으로 적분하기) 모든 $u, v \in \mathbf{H}^1(G)$에서 $r\langle \mathsf{s}_ru, \mathsf{s}_rv \rangle$는 $r \in \mathcal{I}$의 연속함수이고, 원판에서는 $r = 0$에서의 값을 $0$으로 두면 $[0, R]$에서 연속이다. $\mathcal{I}$ 위에서 이것을 적분한 값은 $\langle u, v \rangle$이다.
4. (부분적분) $\nu_1(\theta) = \cos\theta$, $\nu_2(\theta) = \sin\theta$라 하고, $\mathsf{M}_{\nu_j}$를 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]라 하자. $u, v \in \mathbf{H}^1(G)$이고 $j \in \{1, 2\}$이면 원판에서
   $$
   \begin{aligned}
   &\langle \mathsf{D}_ju, v \rangle + \langle u, \mathsf{D}_jv \rangle \\
   &\quad = R\,\langle \mathsf{s}_Ru, \mathsf{M}_{\nu_j}\mathsf{s}_Rv \rangle
   \end{aligned}
   $$
   이고, 고리에서
   $$
   \begin{aligned}
   &\langle \mathsf{D}_ju, v \rangle + \langle u, \mathsf{D}_jv \rangle \\
   &\quad = R_2\,\langle \mathsf{s}_{R_2}u, \mathsf{M}_{\nu_j}\mathsf{s}_{R_2}v \rangle \\
   &\qquad - R_1\,\langle \mathsf{s}_{R_1}u, \mathsf{M}_{\nu_j}\mathsf{s}_{R_1}v \rangle
   \end{aligned}
   $$
   이다.
5. (이미 아는 함수, 곱, 자르기) $r \in \mathcal{I}$이고 $u \in \mathbf{H}^1(G)$라 하자.
   - (i) $f : \overline{G} \to \mathbb{R}$가 연속이고 $J_Gf \in \mathbf{H}^1(G)$이면 $f$가 매끄럽지 않아도 $\mathsf{s}_r(J_Gf) = Jf_r$이다.
   - (ii) $\eta \in C^\infty(\overline{G})$이면 $\mathsf{s}_r(\mathsf{M}_\eta u) = \mathsf{M}_{\eta_r}(\mathsf{s}_ru)$이다.
   - (iii) $G' \subseteq G$가 중심이 $p$인 원판이나 고리이고 중심이 $p$이고 반지름이 $r$인 원이 $\overline{G'}$에 포함되면, $\mathsf{s}_ru$는 $\mathbf{H}^1(G')$의 원소 $\operatorname{res}_{G'}u$의 같은 원에서의 단면과 같다.
6. (경계 자취로 하는 판정) $u \in \mathbf{H}^1(G)$가 [[sobolev-space-h1-zero|𝐇¹₀(G)]]의 원소인 것은 정확히 경계인 모든 원에서 $u$의 경계 자취가 $0$일 때이다.
:::

:::english
Let $p \in \mathbb{R}^2$ and $y(\theta) = (\cos\theta, \sin\theta)$. Let $G$ be one of the following.

- **Disc**: $R > 0$ and $G = B(p, R)$; put $\mathcal{I} = (0, R]$.
- **Annulus**: $0 < R_1 < R_2$ and $G = \{x \in \mathbb{R}^2 : R_1 < \lVert x - p \rVert < R_2\}$; put $\mathcal{I} = [R_1, R_2]$.

Let $C^\infty(\overline{G})$ be the set of restrictions to $\overline{G}$ of functions smooth on an open set containing $\overline{G}$. Write $J$ for the map of $\mathbf{L}^2((-\pi, \pi))$, and for $r \in \mathcal{I}$ and continuous $f : \overline{G} \to \mathbb{R}$ let $f_r : (-\pi, \pi) \to \mathbb{R}$ have the value $f(p + r\,y(\theta))$ at $\theta$.

1. (Density) $\{J_Gf : f \in C^\infty(\overline{G})\}$ is dense in $\mathbf{H}^1(G)$.
2. (Slices) For each $r \in \mathcal{I}$ there is exactly one continuous map $\mathsf{s}_r : \mathbf{H}^1(G) \to \mathbf{L}^2((-\pi, \pi))$ with $\mathsf{s}_r(J_Gf) = Jf_r$ for every $f \in C^\infty(\overline{G})$. It is linear, and for all $u \in \mathbf{H}^1(G)$ and $r, s \in \mathcal{I}$
   $$
   \lVert \mathsf{s}_ru - \mathsf{s}_su \rVert^2 \le \Bigl|\ln\frac{r}{s}\Bigr|\,\lVert \mathsf{D}u \rVert^2.
   $$
   On the disc, for every $r \in \mathcal{I}$,
   $$
   \lVert \mathsf{s}_ru \rVert \le \frac{2}{r}\lVert u \rVert + \lVert \mathsf{D}u \rVert,
   $$
   and on the annulus, for every $r \in \mathcal{I}$,
   $$
   \begin{aligned}
   \lVert \mathsf{s}_ru \rVert &\le \Bigl(\frac{2}{R_2^2 - R_1^2}\Bigr)^{1/2}\lVert u \rVert \\
   &\quad + \Bigl(\ln\frac{R_2}{R_1}\Bigr)^{1/2}\lVert \mathsf{D}u \rVert.
   \end{aligned}
   $$
   Call $\mathsf{s}_ru$ the **slice** of $u$ on the circle of radius $r$, and $\mathsf{s}_Ru$ on the disc, $\mathsf{s}_{R_1}u$ and $\mathsf{s}_{R_2}u$ on the annulus, the **boundary traces** on the boundary circles.
3. (Integrating by slices) For all $u, v \in \mathbf{H}^1(G)$ the function $r\langle \mathsf{s}_ru, \mathsf{s}_rv \rangle$ of $r \in \mathcal{I}$ is continuous, and on the disc it is continuous on $[0, R]$ when given the value $0$ at $r = 0$. Its integral over $\mathcal{I}$ is $\langle u, v \rangle$.
4. (Integration by parts) Let $\nu_1(\theta) = \cos\theta$, $\nu_2(\theta) = \sin\theta$. If $u, v \in \mathbf{H}^1(G)$ and $j \in \{1, 2\}$, then on the disc
   $$
   \begin{aligned}
   &\langle \mathsf{D}_ju, v \rangle + \langle u, \mathsf{D}_jv \rangle \\
   &\quad = R\,\langle \mathsf{s}_Ru, \mathsf{M}_{\nu_j}\mathsf{s}_Rv \rangle,
   \end{aligned}
   $$
   and on the annulus
   $$
   \begin{aligned}
   &\langle \mathsf{D}_ju, v \rangle + \langle u, \mathsf{D}_jv \rangle \\
   &\quad = R_2\,\langle \mathsf{s}_{R_2}u, \mathsf{M}_{\nu_j}\mathsf{s}_{R_2}v \rangle \\
   &\qquad - R_1\,\langle \mathsf{s}_{R_1}u, \mathsf{M}_{\nu_j}\mathsf{s}_{R_1}v \rangle.
   \end{aligned}
   $$
5. (Known functions, products, cutting) Let $r \in \mathcal{I}$ and $u \in \mathbf{H}^1(G)$.
   - (i) If $f : \overline{G} \to \mathbb{R}$ is continuous and $J_Gf \in \mathbf{H}^1(G)$, then $\mathsf{s}_r(J_Gf) = Jf_r$ even if $f$ is not smooth.
   - (ii) If $\eta \in C^\infty(\overline{G})$, then $\mathsf{s}_r(\mathsf{M}_\eta u) = \mathsf{M}_{\eta_r}(\mathsf{s}_ru)$.
   - (iii) If $G' \subseteq G$ is a disc or annulus with centre $p$ and the circle with centre $p$ and radius $r$ is contained in $\overline{G'}$, then $\mathsf{s}_ru$ equals the slice on the same circle of the element $\operatorname{res}_{G'}u$ of $\mathbf{H}^1(G')$.
6. (Criterion by boundary traces) An element $u \in \mathbf{H}^1(G)$ lies in $\mathbf{H}^1_0(G)$ exactly when its boundary trace is $0$ on every boundary circle.
:::

## 직관

상자에서는 면과 나란한 판으로 잘랐습니다. 원판에서는 경계와 나란한 것이 동심원이므로 원으로 자릅니다. 원은 반지름마다 길이가 다르지만 각 $\theta$로 적으면 모두 같은 구간 $(-\pi, \pi)$ 위의 함수가 되어 서로 견줄 수 있습니다.

상자에서는 두 단면의 거리 $|t - s|$가 나왔는데 여기서는 반지름의 비의 로그가 나옵니다. 넓이의 요소가 $r\,dr\,d\theta$여서 작은 원 가까이의 기울기는 적게 셈해지기 때문입니다. 반지름을 $2$에서 $1$로 줄이는 것과 $0.02$에서 $0.01$로 줄이는 것은 값이 같습니다. 중심까지 가려면 무한히 많은 걸음이 필요하고, 그래서 $r = 0$에서의 단면은 (2)에 없습니다.

원의 바깥 법선은 각이 $\theta$인 점에서 $(\cos\theta, \sin\theta)$입니다. (4)는 [[divergence-theorem-on-familiar-regions|발산 정리]]의 경계항을 경계 자취로 적은 것이고, 고리의 안쪽 원에서는 바깥 법선이 중심을 향하므로 부호가 음입니다.

## 증명

:::idea
원판은 중심에서 늘이고, 고리는 안쪽 원 가까이의 조각과 바깥쪽 원 가까이의 조각으로 나눈 뒤 저마다 자기 원에서 멀어지는 쪽으로 늘입니다. 단면의 어림은 반지름 방향의 한 변수 적분에 코시–슈바르츠 부등식을 쓴 것입니다.
:::

:::hint
$f(p + ry) - f(p + sy) = \int_s^r\partial_\rho\,d\rho$에서 피적분함수를 $\rho^{-1/2} \cdot \rho^{1/2}\partial_\rho$로 나누어 보십시오.
:::

:::hint
(6)에서 영 연장을 늘이거나 줄이면 콤팩트 집합 밖에서 $0$인 원소가 됩니다.
:::

:::proof
평행이동은 모든 노름과 약한 도함수를 지키므로 $p = 0$으로 둔다.

**늘이기.** $s > 0$에 대하여 $T_s(x) = sx$라 하자. $w \in \mathbf{L}^2(\mathbb{R}^2)$이면 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (4)에 의해 $s \to 1$일 때 $T_s^*w \to w$이다. $U$가 열린집합이고 $u \in \mathbf{H}^1(U)$이면 $U_s = \{x : sx \in U\}$에서 $T_s^*u \in \mathbf{H}^1(U_s)$이고 $\mathsf{D}_jT_s^*u = s\,T_s^*(\mathsf{D}_ju)$이다([[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (ii)). 따라서 $V \subseteq U$가 열린집합이고 $1$에 가까운 $s$에서 $V \subseteq U_s$이면, $u$와 $\mathsf{D}_ju$의 영 연장에 앞의 것을 써서 $\operatorname{res}_VT_s^*u$가 $\mathbf{H}^1(V)$에서 $\operatorname{res}_Vu$로 수렴함을 안다. 또 $\overline{V}$가 $U_s$에 포함되는 콤팩트 집합이면 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (2)의 (i)에 의해 $\operatorname{res}_VT_s^*u$는 $\overline{V}$를 포함하는 열린집합에서 매끄러운 함수가 주는 원소로 $\mathbf{H}^1(V)$에서 얼마든지 가까이 어림된다.

**1의 증명.** 원판에서는 $U = V = G$로 두고 $s < 1$을 $1$로 보낸다. 이때 $\overline{G} \subseteq U_s$이다.

$G$가 고리라 하자. $R_1 < \rho_1 < \rho_2 < R_2$를 잡고, $\omega : \mathbb{R}^2 \to [0, 1]$을 $\lVert x \rVert \le \rho_1$에서 $1$, $\lVert x \rVert \ge \rho_2$에서 $0$인 매끄러운 함수라 하자([[smooth-bump-functions|매끄러운 범프 함수]]의 (2)). $u = \mathsf{M}_{1-\omega}u + \mathsf{M}_\omega u$이고 두 항은 $\mathbf{H}^1(G)$의 원소이다. 앞의 것은 $\lVert x \rVert < \rho_1$에서 $0$이므로 $B(0, R_2)$까지 $0$으로 늘이면 [[weak-derivative|약한 도함수]]의 (5)의 (ii)에 의해 $\mathbf{H}^1(B(0, R_2))$의 원소이고, 원판의 경우에서 $C^\infty$의 함수로 어림되며, 그것을 $G$로 제한하면 된다. 뒤의 것은 $\lVert x \rVert > \rho_2$에서 $0$이므로 같은 까닭으로 $U = \{x : \lVert x \rVert > R_1\}$까지 $0$으로 늘인 것이 $\mathbf{H}^1(U)$의 원소이다. $V = G$로 두고 $s > 1$을 $1$로 보내면 $U_s = \{x : \lVert x \rVert > R_1/s\}$는 $\overline{G}$를 포함하므로 늘이기의 마지막 문장을 쓸 수 있다.

**극좌표.** $h$가 $\overline{G}$에서 연속이면
$$
\int_Gh = \int_{\mathcal{I}}r\int_{-\pi}^{\pi}h(r\,y(\theta))\,d\theta\,dr
$$
이다. 극좌표의 사상은 $r$의 열린구간과 $(-\pi, \pi)$의 곱에서, $G$에서 $x_2 = 0$, $x_1 \le 0$인 점을 뺀 집합으로의 연속미분가능한 단사이고 야코비 행렬식은 $r$이며, 뺀 집합은 $G$에서 뺄 수 있는 집합이므로 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (8)의 (ii)와 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)에서 나온다.

**2의 증명.** $f \in C^\infty(\overline{G})$이고 $s < r$라 하자. $\rho$에서의 값이 $f(\rho\,y(\theta))$인 함수의 도함수는 $\langle \operatorname{grad}f(\rho\,y(\theta)), y(\theta) \rangle$이고 그 절댓값은 $\lVert \operatorname{grad}f(\rho\,y(\theta)) \rVert$ 이하이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&(f_r(\theta) - f_s(\theta))^2 \\
&\ \le \int_s^r\frac{d\rho}{\rho}\int_s^r\rho\,\lVert \operatorname{grad}f(\rho\,y(\theta)) \rVert^2\,d\rho
\end{aligned}
$$
이다. $\theta$에 대하여 적분하면 $\lVert Jf_r - Jf_s \rVert^2 \le \ln(r/s)\lVert \mathsf{D}J_Gf \rVert^2$이다.

$\mathcal{I}$의 부분구간 $[\alpha, \beta]$가 $r$를 포함한다고 하고 $m = \frac12(\beta^2 - \alpha^2)$이라 하자. $\rho \in [\alpha, \beta]$에서 $\lVert Jf_r \rVert \le \lVert Jf_\rho \rVert + (\ln(\beta/\alpha))^{1/2}\lVert \mathsf{D}J_Gf \rVert$이다. $\rho$를 무게로 하여 $[\alpha, \beta]$에서 평균하고 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&\frac1m\int_\alpha^\beta\rho\,\lVert Jf_\rho \rVert\,d\rho \\
&\ \le \Bigl(\frac1m\int_\alpha^\beta\rho\,\lVert Jf_\rho \rVert^2\,d\rho\Bigr)^{1/2} \\
&\ \le m^{-1/2}\lVert J_Gf \rVert
\end{aligned}
$$
이므로 $\lVert Jf_r \rVert \le m^{-1/2}\lVert J_Gf \rVert + (\ln(\beta/\alpha))^{1/2}\lVert \mathsf{D}J_Gf \rVert$이다. 고리에서는 $[\alpha, \beta] = [R_1, R_2]$로, 원판에서는 $[\alpha, \beta] = [r/2, r]$로 잡는다. 뒤의 경우 $m^{-1/2} = (8/3)^{1/2}/r \le 2/r$이고 $(\ln2)^{1/2} \le 1$이다.

$J_Gf$는 연속인 $f$를 $\overline{G}$에서 정하므로 $J_Gf$를 $Jf_r$로 보내는 사상은 잘 정해지고 선형이며 유계이다. (1)과 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 정확히 하나의 연속 사상으로 늘어나고 부등식은 극한에서 유지된다.

**3의 증명.** (2)에 의해 $\mathsf{s}_ru$는 $r \in \mathcal{I}$에 대하여 연속이므로 $r\langle \mathsf{s}_ru, \mathsf{s}_rv \rangle$도 그렇다. 원판에서는 (2)의 첫 부등식에서
$$
\begin{aligned}
\lVert \mathsf{s}_ru \rVert^2 &\le 2\lVert \mathsf{s}_Ru \rVert^2 + 2\ln\frac{R}{r}\,\lVert \mathsf{D}u \rVert^2 \\
&\le C\Bigl(1 + \ln\frac{R}{r}\Bigr)\lVert u \rVert_{\mathbf{H}^1}^2
\end{aligned}
$$
이고($C$는 $R$만으로 정해진다) $r \to 0$일 때 $r\ln(R/r) \to 0$이므로 $r = 0$에서도 연속이다. $u = J_Gf$, $v = J_Gg$이면 식은 극좌표의 적분이다. 위의 어림과 $\int_0^Rr(1 + \ln(R/r))\,dr < \infty$에 의해 양변은 $\mathbf{H}^1(G)$의 노름으로 연속이므로 모든 $u$, $v$에서 성립한다. 고리에서는 (2)의 어림이 $r$에 따르지 않는다.

**4의 증명.** $u = J_Gf$, $v = J_Gg$($f, g \in C^\infty(\overline{G})$)라 하자. $j$번째 성분이 $fg$이고 다른 성분이 $0$인 벡터장에 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)를 쓰면, $\partial_j(fg) = g\,\partial_jf + f\,\partial_jg$이므로 식이 나온다. 주기함수의 한 주기의 적분이므로 $[0, 2\pi]$를 $[-\pi, \pi]$로 바꾸어도 된다. 양변은 연속이므로 (1)에서 모든 $u$, $v$로 넓어진다.

**5의 증명.** (ii)와 (iii)은 $u = J_Gf$, $f \in C^\infty(\overline{G})$이면 정의에서 나오고, $\mathsf{M}_\eta$와 $\operatorname{res}_{G'}$의 $\mathbf{H}^1$에서의 연속성과 (1)에 의해 모든 $u$로 넓어진다. (i) $u = J_Gf$라 하고, $\mathcal{I}$의 내부에 포함되는 콤팩트 집합 밖에서 $0$인 매끄러운 $\eta$와 $\psi \in C_c^\infty((-\pi, \pi))$에 대하여 $g(r\,y(\theta)) = \eta(r)\psi(\theta)$인 $g \in C^\infty(\overline{G})$를 생각한다. $g$는 음의 첫째 축과 중심 가까이에서 $0$이다. (3)과 극좌표의 적분에 의해
$$
\begin{aligned}
&\int_{\mathcal{I}}r\eta(r)\langle \mathsf{s}_ru, J\psi \rangle\,dr = \langle u, J_Gg \rangle \\
&\ = \int_{\mathcal{I}}r\eta(r)\langle Jf_r, J\psi \rangle\,dr
\end{aligned}
$$
이다. $\langle \mathsf{s}_ru, J\psi \rangle$와 $\langle Jf_r, J\psi \rangle$는 $r \in \mathcal{I}$에 대하여 연속이고 $\eta$는 아무 것이나 되므로 모든 $r \in \mathcal{I}$에서 같다. $\psi$도 아무 것이나 되므로 $\mathsf{s}_ru = Jf_r$이다.

**6의 증명.** $\varphi \in C_c^\infty(G)$이면 $J_G\varphi$의 경계 자취는 $0$이고, 경계 자취는 연속이며 $\mathbf{H}^1_0(G)$는 이런 원소의 폐포이므로, $u \in \mathbf{H}^1_0(G)$의 경계 자취는 모두 $0$이다.

거꾸로 경계 자취가 모두 $0$이라 하자. $\varphi \in C_c^1(\mathbb{R}^2)$을 $G$로 제한한 것을 (4)의 $v$로 쓰면 오른쪽이 $0$이므로, $\widetilde{u} = \operatorname{ext}_{\mathbb{R}^2}u$에 대하여 $\langle \widetilde{u}, J_{\mathbb{R}^2}\partial_j\varphi \rangle = -\langle \operatorname{ext}_{\mathbb{R}^2}\mathsf{D}_ju, J_{\mathbb{R}^2}\varphi \rangle$이다. 따라서 $\widetilde{u} \in \mathbf{H}^1(\mathbb{R}^2)$이다. 원판이면 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (3)에 의해 $u \in \mathbf{H}^1_0(G)$이다.

고리이면 (1)의 증명의 $\omega$로 $\widetilde{u} = w_1 + w_2$, $w_1 = \mathsf{M}_\omega\widetilde{u}$, $w_2 = \mathsf{M}_{1-\omega}\widetilde{u}$로 나눈다. $w_1$은 $\{x : R_1 \le \lVert x \rVert \le \rho_2\}$ 밖에서, $w_2$는 $\{x : \rho_1 \le \lVert x \rVert \le R_2\}$ 밖에서 $0$이다. $s < 1$이 $1$에 가까우면 $T_s^*w_1$은 $G$에 포함되는 콤팩트 집합 $\{x : R_1/s \le \lVert x \rVert \le \rho_2/s\}$ 밖에서 $0$이고, $s > 1$이 $1$에 가까우면 $T_s^*w_2$는 $\{x : \rho_1/s \le \lVert x \rVert \le R_2/s\}$ 밖에서 $0$이다. 공간 𝐇¹₀(Ω)의 (1)의 (ii)에 의해 두 원소의 $G$로의 제한은 $\mathbf{H}^1_0(G)$의 원소이고, 늘이기에 의해 $s \to 1$일 때 $\mathbf{H}^1(G)$에서 $\operatorname{res}_Gw_1$, $\operatorname{res}_Gw_2$로 수렴한다. $\mathbf{H}^1_0(G)$는 닫혀 있으므로 $u = \operatorname{res}_Gw_1 + \operatorname{res}_Gw_2 \in \mathbf{H}^1_0(G)$이다.
:::

## 예시와 반례

:::example[각에 따라 물결치는 함수]
$G = B(0, R)$이고 $m$이 자연수일 때 $f(r\,y(\theta)) = r^m\cos(m\theta)$로 주어지는 다항식 $f$([[fourier-series-and-dirichlet-problem|푸리에 급수와 원판의 디리클레 문제]]의 $\operatorname{hc}_m$)에서 $\mathsf{s}_r(J_Gf)$는 $r^m\cos(m\theta)$가 주는 원소이고 노름은 $r^m\sqrt\pi$입니다. 반지름이 작아지면 물결의 높이가 $r^m$의 꼴로 줄어듭니다.
:::

:::example[로그함수와 등호]
고리에서 $f(x) = \ln\lVert x - p \rVert$라 합시다. $\mathsf{s}_r(J_Gf)$는 상수 $\ln r$이 주는 원소이고, $\lVert \mathsf{s}_{R_2}u - \mathsf{s}_{R_1}u \rVert^2 = 2\pi(\ln(R_2/R_1))^2$입니다. $\lVert \mathsf{D}u \rVert^2 = 2\pi\ln(R_2/R_1)$이므로 (2)의 첫 부등식에서 등호가 성립합니다. 로그가 나오는 상수를 더 줄일 수 없습니다.
:::

:::counterexample[중심에서의 단면]
$G = B(0, 1)$이고 $f(x) = (1 - \ln\lVert x \rVert)^{1/4}$($x \ne 0$)이라 합시다. $L = 1 - \ln r$로 쓰면 에너지는 $2\pi\int_0^1\frac{1}{16}L^{-3/2}\,\frac{dr}{r} = \frac{\pi}{8}\int_1^\infty L^{-3/2}\,dL = \frac\pi4$로 유한하고, $f$가 주는 원소는 $\mathbf{H}^1(G)$에 듭니다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (3)의 (ii)). 그런데 $\lVert \mathsf{s}_ru \rVert = \sqrt{2\pi}\,L^{1/4}$은 $r \to 0$일 때 한없이 커집니다. $r = 0$에서의 단면을 연속이 되게 정할 수 없습니다.
:::

## 확인 질문

:::check[바깥 반지름이 안쪽 반지름의 e 배인 고리에서 두 경계 자취는 얼마나 다를 수 있는가?]
$\ln(R_2/R_1) = 1$이므로 (2)에 의해 $\lVert \mathsf{s}_{R_2}u - \mathsf{s}_{R_1}u \rVert \le \lVert \mathsf{D}u \rVert$입니다. 고리 전체의 크기에는 관계없고 비에만 따릅니다.
:::

:::check[원판에서 u = v 이고 j = 1 이면 (4)는 무엇을 말하는가?]
$2\langle \mathsf{D}_1u, u \rangle = R\langle \mathsf{s}_Ru, \mathsf{M}_{\nu_1}\mathsf{s}_Ru \rangle$입니다. 오른쪽에서 $\cos\theta$는 오른쪽 반원에서 양수, 왼쪽 반원에서 음수입니다. $u$의 경계 자취가 상수이면 오른쪽이 $0$이므로 $\langle \mathsf{D}_1u, u \rangle = 0$입니다.
:::
