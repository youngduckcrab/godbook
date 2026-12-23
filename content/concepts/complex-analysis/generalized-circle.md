---
title: ℙ¹(ℂ) 의 원
title_en: Circles of the Extended Complex Plane
aliases: [일반화된 원, generalized circle, clircle, 원과 직선, 리만 구의 원]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "행렬식이 음수인 2 × 2 에르미트 행렬이 정하는 이차식이 0 이 되는 점 전체를 확장된 복소평면의 원이라 한다. 이것은 복소평면의 원이거나, 복소평면의 직선에 무한원점을 더한 것이다. 같은 원을 정하는 행렬은 실수배뿐이고, 구면으로 옮기면 구면과 평면이 만나는 원이 된다."
requires: [extended-complex-plane, lines-and-circles-through-points, unit-circle-parametrization, complex-self-adjoint-map, conjugate-transpose, standard-complex-inner-product, complex-field, stereographic-projection, complex-triangle-inequality]
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Möbius Transformations 절, source/sec_mobius.ptx:192–238(원과 직선의 식); Stereographic Projection 절, source/sec_stereoproj.ptx:128–200(StereoCircle 과 증명); 연습문제 source/exercises-chap3.ptx:27–38, :465–474, :475–484; Infinity and the Cross Ratio 절, source/sec_riemannspere.ptx:228–257(∞ 를 지나는 원)"
    checked: original
    note: "출처는 α(x² + y²) + βx + γy + δ = 0 이라는 식과 조건 β² + γ² > 4αδ 로 원과 직선을 함께 다루고, 그 조건이 필요충분하다는 것을 연습문제 :27–38 로 남긴다. 이 항목은 네 실수를 에르미트 행렬로 묶었다. 조건은 행렬식이 음수라는 것이 된다. (5)는 Theorem StereoCircle 이고, 평면 위의 모든 원이 이렇게 나온다는 부분은 출처에서 연습문제 :475–484 이다. 연습문제 :465–474 는 평면 x + y − z = 0 이 구면과 만나는 원의 상을 구하게 하는 것으로 (5)의 한 경우이다. sec_riemannspere.ptx:228–257 은 직선에 ∞ 를 더한 것을 ∞ 를 지나는 원으로 보기로 하고, 이 항목의 약속과 같다."
  - ref: lebl-guide-complex-analysis
    loc: "1.4절 Linear fractional transformations (p.22)"
    checked: original
    note: "출처는 직선을 원에 넣어 'a straight line is just a circle through infinity' 라고 설명한다. 이 항목에서는 직선에 무한원점을 더한 집합이 ℙ¹(ℂ) 의 원이고, 직선 자체를 원이라 부르지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
확장된 복소평면 $\mathbb{P}^1(\mathbb{C})$, 함수 $\jmath(z) = [z : 1]$, 무한원점 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]]의 것이다. $\mathbb{C}$의 부분집합인 **원**과 **직선**은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이다. 곧 $\mathbb{C}$의 원은 중심 $a$와 양의 실수인 반지름 $r$에 대하여 $\{z \in \mathbb{C} : |z - a| = r\}$이고, $\mathbb{C}$의 직선은 서로 다른 두 복소수를 지나는 직선이다. $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고 중심이 $0$이고 반지름이 $1$인 원이다. 에르미트 행렬은 $H^* = H$인 행렬이고([[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]]), $H^*$는 [[conjugate-transpose|켤레전치]]이다. $\mathbb{C}^2$에는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]] $\langle v, w \rangle = v_1\overline{w_1} + v_2\overline{w_2}$를 준다. 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다.

$2 \times 2$ 에르미트 행렬은 실수 $\alpha$, $\gamma$와 복소수 $\beta$에 대하여
$$
H = \begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \gamma \end{pmatrix}
$$
꼴이다. $\det H = \alpha\gamma - |\beta|^2$은 실수이고, $v \in \mathbb{C}^2$이면
$$
\begin{aligned}
\langle Hv, v \rangle &= \alpha|v_1|^2 \\
&\quad + 2\operatorname{Re}(\overline{\beta}v_1\overline{v_2}) + \gamma|v_2|^2
\end{aligned}
$$
도 실수이다. $c \ne 0$이면 $\langle H(cv), cv \rangle = |c|^2\langle Hv, v \rangle$이므로, 이 수가 $0$인지, 양수인지, 음수인지는 점 $[v]$로 정해진다.

**$\mathbb{P}^1(\mathbb{C})$의 원.** $H$가 $\det H < 0$인 $2 \times 2$ 에르미트 행렬일 때
$$
\begin{aligned}
&\operatorname{Zer}(H) \\
&\quad = \{[v] \in \mathbb{P}^1(\mathbb{C}) : \langle Hv, v \rangle = 0\}
\end{aligned}
$$
으로 쓰고, 이런 꼴의 집합을 **$\mathbb{P}^1(\mathbb{C})$의 원**이라 한다. $\mathbb{C}$의 원과 구별하려고 언제나 "$\mathbb{P}^1(\mathbb{C})$의"를 붙여 부른다.

다음이 성립한다. 아래에서 $H$는 위의 꼴이고 $\det H < 0$이다.

1. (무엇인가)
   - (i) $\alpha \ne 0$이면 $\operatorname{Zer}(H) = \jmath(A)$이다. 여기서 $A$는 중심이 $-\beta/\alpha$이고 반지름이 $\sqrt{|\beta|^2 - \alpha\gamma}\,/\,|\alpha|$인 $\mathbb{C}$의 원이다. 이때 $[1 : 0] \notin \operatorname{Zer}(H)$이다.
   - (ii) $\alpha = 0$이면 $\beta \ne 0$이고 $\operatorname{Zer}(H) = \jmath(A) \cup \{[1 : 0]\}$이다. 여기서 $A = \{z \in \mathbb{C} : 2\operatorname{Re}(\overline{\beta}z) + \gamma = 0\}$은 $\mathbb{C}$의 직선이다.
2. (모두 이렇게 나온다) $A$가 $\mathbb{C}$의 원이면 $\jmath(A)$는 $\mathbb{P}^1(\mathbb{C})$의 원이고, $A$가 $\mathbb{C}$의 직선이면 $\jmath(A) \cup \{[1 : 0]\}$은 $\mathbb{P}^1(\mathbb{C})$의 원이다. 따라서 $\mathbb{P}^1(\mathbb{C})$의 원은 이 두 가지가 전부이고, 무한원점을 품는 것은 정확히 직선에서 나온 것이다. 특히 $\mathbb{P}^1(\mathbb{C})$의 원은 무한집합이다.
3. (같은 원을 주는 행렬) $H'$도 $\det H' < 0$인 $2 \times 2$ 에르미트 행렬이라 하자. $\operatorname{Zer}(H) = \operatorname{Zer}(H')$인 것은 정확히 $H' = sH$인 실수 $s \ne 0$이 있을 때이다.
4. (두 쪽) 집합
   $$
   \begin{aligned}
   &\{[v] : \langle Hv, v \rangle > 0\}, \\
   &\{[v] : \langle Hv, v \rangle < 0\}
   \end{aligned}
   $$
   은 $\mathbb{P}^1(\mathbb{C})$의 공집합이 아닌 열린집합이고, 둘과 $\operatorname{Zer}(H)$는 어느 둘도 만나지 않으며 합하면 $\mathbb{P}^1(\mathbb{C})$이다. 두 집합의 쌍은 순서를 빼고 $\mathbb{P}^1(\mathbb{C})$의 원 $\operatorname{Zer}(H)$로 정해진다. 이 둘을 그 원의 **두 쪽**이라 한다. $\alpha \ne 0$이고 (1)의 (i)의 중심과 반지름이 $a$, $r$이면 한쪽은 $\{\jmath(z) : |z - a| < r\}$이고, 다른 쪽은 $\{\jmath(z) : |z - a| > r\} \cup \{[1 : 0]\}$이다. $\alpha = 0$이면 두 쪽은 직선이 가르는 두 열린 반평면 $\{z : 2\operatorname{Re}(\overline{\beta}z) + \gamma > 0\}$, $\{z : 2\operatorname{Re}(\overline{\beta}z) + \gamma < 0\}$의 $\jmath$에 의한 상이다.
5. (구면의 원) [[stereographic-projection|입체사영]]의 $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$에 의한 $\operatorname{Zer}(H)$의 상은
   $$
   \begin{aligned}
   &\{x \in \mathbb{S}^2 : \langle n, x \rangle = k\}, \\
   &n = \bigl(\operatorname{Re}\beta,\ \operatorname{Im}\beta,\ \tfrac{\alpha - \gamma}{2}\bigr), \\
   &k = -\tfrac{\alpha + \gamma}{2}
   \end{aligned}
   $$
   이고 $|k| < \lVert n \rVert$이다. 거꾸로 $n \in \mathbb{R}^3$과 실수 $k$가 $|k| < \lVert n \rVert$이면, $\{x \in \mathbb{S}^2 : \langle n, x \rangle = k\}$는 $\mathbb{P}^1(\mathbb{C})$의 어떤 원의 상이다.
6. (두 예) $\jmath(\mathbb{T})$는 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이 정하는 $\mathbb{P}^1(\mathbb{C})$의 원이고, $\{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}$은 $\begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}$이 정하는 $\mathbb{P}^1(\mathbb{C})$의 원이다. 뒤의 행렬에서 $\langle H(z, 1), (z, 1) \rangle = 2\operatorname{Im} z$이다.
:::

:::english
The extended complex plane $\mathbb{P}^1(\mathbb{C})$, the function $\jmath(z) = [z : 1]$ and the point at infinity $[1 : 0]$ are those of the entry on the extended complex plane. **Circles** and **lines** that are subsets of $\mathbb{C}$ are those of the entry on lines and circles through two points: a circle of $\mathbb{C}$ is $\{z \in \mathbb{C} : |z - a| = r\}$ for a centre $a$ and a radius $r$, a positive real number, and a line of $\mathbb{C}$ is the line through two distinct complex numbers. $\mathbb{T}$ is that of its entry, the circle with centre $0$ and radius $1$. A Hermitian matrix is a matrix with $H^* = H$, where $H^*$ is the conjugate transpose. We give $\mathbb{C}^2$ the standard inner product $\langle v, w \rangle = v_1\overline{w_1} + v_2\overline{w_2}$. The operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers are those of the entry on the field of complex numbers.

A $2 \times 2$ Hermitian matrix has the form
$$
H = \begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \gamma \end{pmatrix}
$$
with real numbers $\alpha$, $\gamma$ and a complex number $\beta$. The number $\det H = \alpha\gamma - |\beta|^2$ is real, and for $v \in \mathbb{C}^2$ so is
$$
\begin{aligned}
\langle Hv, v \rangle &= \alpha|v_1|^2 \\
&\quad + 2\operatorname{Re}(\overline{\beta}v_1\overline{v_2}) + \gamma|v_2|^2.
\end{aligned}
$$
If $c \ne 0$ then $\langle H(cv), cv \rangle = |c|^2\langle Hv, v \rangle$, so whether this number is $0$, positive or negative is determined by the point $[v]$.

**Circles of $\mathbb{P}^1(\mathbb{C})$.** For a $2 \times 2$ Hermitian matrix $H$ with $\det H < 0$ we write
$$
\begin{aligned}
&\operatorname{Zer}(H) \\
&\quad = \{[v] \in \mathbb{P}^1(\mathbb{C}) : \langle Hv, v \rangle = 0\},
\end{aligned}
$$
and a set of this form is called a **circle of $\mathbb{P}^1(\mathbb{C})$**. To distinguish it from circles of $\mathbb{C}$ we always add "of $\mathbb{P}^1(\mathbb{C})$".

The following hold. Below, $H$ has the form above and $\det H < 0$.

1. (What it is)
   - (i) If $\alpha \ne 0$, then $\operatorname{Zer}(H) = \jmath(A)$, where $A$ is the circle of $\mathbb{C}$ with centre $-\beta/\alpha$ and radius $\sqrt{|\beta|^2 - \alpha\gamma}\,/\,|\alpha|$. In this case $[1 : 0] \notin \operatorname{Zer}(H)$.
   - (ii) If $\alpha = 0$, then $\beta \ne 0$ and $\operatorname{Zer}(H) = \jmath(A) \cup \{[1 : 0]\}$, where $A = \{z \in \mathbb{C} : 2\operatorname{Re}(\overline{\beta}z) + \gamma = 0\}$ is a line of $\mathbb{C}$.
2. (All of them arise) If $A$ is a circle of $\mathbb{C}$, then $\jmath(A)$ is a circle of $\mathbb{P}^1(\mathbb{C})$; if $A$ is a line of $\mathbb{C}$, then $\jmath(A) \cup \{[1 : 0]\}$ is a circle of $\mathbb{P}^1(\mathbb{C})$. Hence these two kinds are all the circles of $\mathbb{P}^1(\mathbb{C})$, and those containing the point at infinity are exactly those coming from lines. In particular a circle of $\mathbb{P}^1(\mathbb{C})$ is an infinite set.
3. (Matrices giving the same circle) Let $H'$ also be a $2 \times 2$ Hermitian matrix with $\det H' < 0$. Then $\operatorname{Zer}(H) = \operatorname{Zer}(H')$ exactly when $H' = sH$ for some real number $s \ne 0$.
4. (The two sides) The sets
   $$
   \begin{aligned}
   &\{[v] : \langle Hv, v \rangle > 0\}, \\
   &\{[v] : \langle Hv, v \rangle < 0\}
   \end{aligned}
   $$
   are nonempty open sets of $\mathbb{P}^1(\mathbb{C})$; no two of these sets and $\operatorname{Zer}(H)$ meet, and their union is $\mathbb{P}^1(\mathbb{C})$. The pair of these two sets is determined, up to order, by the circle $\operatorname{Zer}(H)$ of $\mathbb{P}^1(\mathbb{C})$. They are called the **two sides** of the circle. If $\alpha \ne 0$ and $a$, $r$ are the centre and radius in (1)(i), one side is $\{\jmath(z) : |z - a| < r\}$ and the other is $\{\jmath(z) : |z - a| > r\} \cup \{[1 : 0]\}$. If $\alpha = 0$, the two sides are the images under $\jmath$ of the two open half-planes $\{z : 2\operatorname{Re}(\overline{\beta}z) + \gamma > 0\}$, $\{z : 2\operatorname{Re}(\overline{\beta}z) + \gamma < 0\}$ into which the line divides the plane.
5. (Circles on the sphere) The image of $\operatorname{Zer}(H)$ under $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$ of the entry on stereographic projection is
   $$
   \begin{aligned}
   &\{x \in \mathbb{S}^2 : \langle n, x \rangle = k\}, \\
   &n = \bigl(\operatorname{Re}\beta,\ \operatorname{Im}\beta,\ \tfrac{\alpha - \gamma}{2}\bigr), \\
   &k = -\tfrac{\alpha + \gamma}{2},
   \end{aligned}
   $$
   and $|k| < \lVert n \rVert$. Conversely, if $n \in \mathbb{R}^3$ and a real number $k$ satisfy $|k| < \lVert n \rVert$, then $\{x \in \mathbb{S}^2 : \langle n, x \rangle = k\}$ is the image of some circle of $\mathbb{P}^1(\mathbb{C})$.
6. (Two examples) $\jmath(\mathbb{T})$ is the circle of $\mathbb{P}^1(\mathbb{C})$ given by $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, and $\{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}$ is the circle of $\mathbb{P}^1(\mathbb{C})$ given by $\begin{pmatrix} 0 & i \\ -i & 0 \end{pmatrix}$. For the latter matrix $\langle H(z, 1), (z, 1) \rangle = 2\operatorname{Im} z$.
:::

## 직관

원의 식 $|z - a|^2 = r^2$을 펼치면 $|z|^2 - 2\operatorname{Re}(\overline{a}z) + |a|^2 - r^2 = 0$입니다. 직선의 식에는 $|z|^2$이 없고 나머지는 같습니다. 그래서 $|z|^2$의 계수를 $0$이 아닌 수로만 두지 않고 $0$도 허락하면 원과 직선이 한 식에 들어옵니다. 네 계수를 행렬 하나로 묶은 것이 $H$입니다.

계수가 $0$이 되는 순간에 무엇이 달라지는지는 구면에서 보면 분명합니다. 구면의 원 가운데 북극을 지나는 것을 북극에서 비추면 직선이 되고, 지나지 않는 것은 원이 됩니다. 구면에서는 둘 다 평면으로 자른 자리일 뿐입니다.

$\det H < 0$이라는 조건은 반지름이 양수라는 말입니다. $\det H = 0$이고 $H \ne O$이면 한 점만 남고, $\det H > 0$이면 아무 점도 남지 않습니다. (5)의 $n$이 $0$이 아니면 구면에서는 평면이 구면에 접하거나 비껴가는 경우입니다.

## 증명

:::idea
$v = (z, 1)$을 넣으면 $\alpha|z|^2 + 2\operatorname{Re}(\overline{\beta}z) + \gamma$이다. $\alpha \ne 0$이면 완전제곱으로 고치고, $\alpha = 0$이면 직선의 방정식과 견준다. 구면에서는 $\langle Hv, v \rangle/\lVert v \rVert^2$이 좌표의 일차식이 된다.
:::

:::hint
$b \ne a$인 $a$, $b$를 지나는 직선 위에 $z$가 있는 것은 $(z - a)\overline{(b - a)}$가 실수라는 것과 같다. $\beta = -i(b - a)$로 두면 이것은 $\operatorname{Re}(\overline{\beta}(z - a)) = 0$이다.
:::

:::proof
$H$의 꼴은 복소 자기수반사상과 에르미트 행렬의 (5)의 (ii)이고, 이차식은 $Hv = (\alpha v_1 + \beta v_2, \overline{\beta}v_1 + \gamma v_2)$와 $v$의 내적을 셈한 것이다. $\beta v_2\overline{v_1}$과 $\overline{\beta}v_1\overline{v_2}$는 서로 켤레이다. $h(z) = \langle H(z, 1), (z, 1) \rangle = \alpha|z|^2 + 2\operatorname{Re}(\overline{\beta}z) + \gamma$로 두자($h$는 이 증명 안의 이름이다). $\langle H(1, 0), (1, 0) \rangle = \alpha$이므로 $[1 : 0] \in \operatorname{Zer}(H)$인 것은 정확히 $\alpha = 0$일 때이다.

**직선의 식.** (가) $\beta \ne 0$이고 $z_0$이 복소수이면 $\{z : \operatorname{Re}(\overline{\beta}(z - z_0)) = 0\}$은 $z_0$과 $z_0 + i\beta$를 지나는 직선이다. 거꾸로 $a \ne b$이면 $a$, $b$를 지나는 직선은 $\beta = -i(b - a)$, $z_0 = a$로 둔 이 집합이다. 두 점으로 정하는 직선과 원의 (1)에 의해 $a$, $b$를 지나는 직선은 $(z - a)\overline{(b - a)}$가 실수인 $z$ 전체이다. $b - a = i\beta$이면 이 수는 $-i\overline{\beta}(z - a)$이고, 그 허수부는 $-\operatorname{Re}(\overline{\beta}(z - a))$이다. 두 문장이 모두 여기에서 나온다.

**(1)** (i) $a = -\beta/\alpha$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해 $|z - a|^2 = |z|^2 + 2\operatorname{Re}(\overline{\beta}z)/\alpha + |\beta|^2/\alpha^2$이므로
$$
h(z) = \alpha\left(|z - a|^2 - \frac{|\beta|^2 - \alpha\gamma}{\alpha^2}\right)
$$
이다. 이것을 (나)라 하자. $|\beta|^2 - \alpha\gamma = -\det H > 0$이므로 $h(z) = 0$인 $z$ 전체는 진술의 원이다. (ii) $\alpha = 0$이면 $\det H = -|\beta|^2 < 0$이므로 $\beta \ne 0$이다. $z_0 = -\gamma\beta/(2|\beta|^2)$이면 $2\operatorname{Re}(\overline{\beta}z_0) = -\gamma$이므로 $h(z) = 2\operatorname{Re}(\overline{\beta}(z - z_0))$이고, (가)에 의해 $A$는 직선이다.

**(2)** $A$가 중심이 $a$이고 반지름이 $r$인 원이면 $\alpha = 1$, $\beta = -a$, $\gamma = |a|^2 - r^2$으로 둔다. $\det H = -r^2 < 0$이고 (1)의 (i)에 의해 $\operatorname{Zer}(H) = \jmath(A)$이다. $A$가 $a$, $b$를 지나는 직선이면 $\alpha = 0$, $\beta = -i(b - a)$, $\gamma = -2\operatorname{Re}(\overline{\beta}a)$로 둔다. $\det H = -|b - a|^2 < 0$이고 (가)와 (1)의 (ii)에 의해 $\operatorname{Zer}(H) = \jmath(A) \cup \{[1 : 0]\}$이다. (1)에 의해 다른 것은 없다. $\mathbb{C}$의 직선 위에는 실수 $t$마다 점 $a + t(b - a)$가 있고, 중심이 $a$이고 반지름이 $r$인 원 위에는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $0 \le \theta < 2\pi$인 $\theta$마다 점 $a + r\exp(i\theta)$가 있으며 이들은 서로 다르다. 따라서 무한집합이다.

**(3)** $H' = sH$이면 $\langle H'v, v \rangle = s\langle Hv, v \rangle$이므로 같은 원이다. 거꾸로 $\operatorname{Zer}(H) = \operatorname{Zer}(H')$이라 하고 $H'$의 성분을 $\alpha'$, $\beta'$, $\gamma'$이라 하자. $[1 : 0]$을 품는지를 보면 $\alpha = 0$인 것과 $\alpha' = 0$인 것은 같다.

$\alpha \ne 0$이면 두 원의 중심과 반지름이 같으므로(두 점으로 정하는 직선과 원의 (5)) $\beta/\alpha = \beta'/\alpha'$이고 $|\beta|^2/\alpha^2 - \gamma/\alpha = |\beta'|^2/\alpha'^2 - \gamma'/\alpha'$이다. 따라서 $\gamma/\alpha = \gamma'/\alpha'$이고 $s = \alpha'/\alpha$이면 $H' = sH$이다. $\alpha = 0$이면 (1)의 (ii)의 $z_0$과 $z_0 + i\beta$가 모두 $H'$의 직선 위에 있다. 두 식을 빼면 $\operatorname{Re}(\overline{\beta'}i\beta) = 0$이므로 $\overline{\beta'}\beta$는 실수이다. $s = \overline{\beta'}\beta/|\beta|^2$으로 두면 $\overline{\beta'} = s\overline{\beta}$이고 $s$가 실수이므로 $\beta' = s\beta$이며, $\beta' \ne 0$이므로 $s \ne 0$이다. $\gamma' = -2\operatorname{Re}(\overline{\beta'}z_0) = s\gamma$이다.

**(5)** $x = \operatorname{Sph}([v])$라 하자. 정의에 의해 $|v_1|^2/\lVert v \rVert^2 = (1 + x_3)/2$, $|v_2|^2/\lVert v \rVert^2 = (1 - x_3)/2$이고 $2v_1\overline{v_2}/\lVert v \rVert^2 = x_1 + x_2 i$이다. 따라서
$$
\begin{aligned}
&\frac{\langle Hv, v \rangle}{\lVert v \rVert^2} \\
&\quad = \alpha\frac{1 + x_3}{2} + \gamma\frac{1 - x_3}{2} \\
&\qquad + \operatorname{Re}(\overline{\beta}(x_1 + x_2 i)) \\
&\quad = \langle n, x \rangle - k
\end{aligned}
$$
이다. 이것을 (다)라 하자. $\operatorname{Sph}$가 $\mathbb{S}^2$로의 전단사이므로 상은 진술의 집합이다. 또
$$
\begin{aligned}
&\lVert n \rVert^2 - k^2 \\
&\quad = |\beta|^2 + \frac{(\alpha - \gamma)^2 - (\alpha + \gamma)^2}{4} \\
&\quad = |\beta|^2 - \alpha\gamma
\end{aligned}
$$
이고 이것은 양수이다. 거꾸로 $n = (n_1, n_2, n_3)$과 $k$가 주어지면 $\alpha = n_3 - k$, $\gamma = -n_3 - k$, $\beta = n_1 + n_2 i$로 둔다. 이때 $n$과 $k$는 진술의 식을 만족하고 $-\det H = \lVert n \rVert^2 - k^2 > 0$이다.

**(4)** 어느 둘도 만나지 않고 합하면 전체라는 것은 실수의 부호에서 나온다. $[v]$에서의 값이 (다)의 수인 함수는 연속함수 $\operatorname{Sph}$와 일차식의 합성이므로 연속이고, 두 집합은 각각 양수 전체와 음수 전체의 역상이므로 열린집합이다. $n \ne 0$이므로 $x = \pm n/\lVert n \rVert$이 $\mathbb{S}^2$의 점이고, 이 두 점에서 (다)의 값은 $\lVert n \rVert - k > 0$과 $-\lVert n \rVert - k < 0$이다. 그러므로 두 집합은 공집합이 아니다. (3)에 의해 같은 원을 주는 행렬은 $sH$뿐이고, $s > 0$이면 두 집합은 그대로이며 $s < 0$이면 서로 바뀐다. $\alpha \ne 0$일 때의 모양은 (나)와 $\langle H(1, 0), (1, 0) \rangle = \alpha$에서, $\alpha = 0$일 때의 모양은 $h$의 식에서 나온다.

**(6)** 앞의 행렬에서 $\langle Hv, v \rangle = |v_1|^2 - |v_2|^2$이므로 $[v]$가 원 위에 있는 것은 정확히 $v_2 \ne 0$이고 $|v_1/v_2| = 1$일 때이다. 뒤의 행렬에서 $\alpha = \gamma = 0$, $\beta = i$이고 $h(z) = 2\operatorname{Re}(-iz) = 2\operatorname{Im} z$이다.
:::

## 예시와 반례

:::example[원 하나와 직선 하나]
중심이 $2$이고 반지름이 $1$인 원은 $|z|^2 - 4\operatorname{Re} z + 3 = 0$이므로 $H = \begin{pmatrix} 1 & -2 \\ -2 & 3 \end{pmatrix}$입니다. $\det H = -1$입니다. 직선 $\operatorname{Re} z = 1$은 $2\operatorname{Re} z - 2 = 0$이므로 $\begin{pmatrix} 0 & 1 \\ 1 & -2 \end{pmatrix}$입니다. 직선이 $0$을 지나는 것은 $\gamma = 0$인 것과 같습니다. 이 직선은 $\gamma = -2$이고 $0$을 지나지 않습니다.
:::

:::counterexample[한 점과 공집합]
$H = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이면 $\det H = 0$이고 $\langle Hv, v \rangle = |v_1|^2$이 $0$인 점은 $\jmath(0)$ 하나입니다. $I_2$이면 $\det = 1$이고 $\lVert v \rVert^2 = 0$인 점은 없습니다. 반지름이 $0$인 "원"은 $\mathbb{P}^1(\mathbb{C})$의 원으로 치지 않습니다.
:::

:::counterexample[원의 행렬에서 부호를 바꾸면]
$H$와 $-H$는 같은 원을 주지만 이차식의 부호는 반대입니다. 그래서 두 쪽 가운데 어느 것이 "안쪽"인지는 원만으로 정해지지 않습니다. $\jmath(\mathbb{T})$의 두 쪽은 $\jmath(\{|z| < 1\})$과 $\jmath(\{|z| > 1\}) \cup \{[1 : 0]\}$이고, 구면으로 옮기면 두 열린 반구로서 모양이 같습니다.
:::

:::remark[다른 "원"들]
$\mathbb{T}$와 작도에서 쓰는 원은 $\mathbb{C}$의 부분집합이고, 벡터 미적분 강의의 원 곡선이 그리는 원은 $\mathbb{R}^2$의 부분집합입니다. $\mathbb{P}^1(\mathbb{C})$의 원은 $\mathbb{P}^1(\mathbb{C})$의 부분집합이어서 어느 것과도 같은 집합이 아닙니다. $\mathbb{C}$의 원 $A$는 $\jmath(A)$로 옮겨야 합니다.
:::

## 확인 질문

:::check[$\begin{pmatrix} 2 & 2i \\ -2i & 1 \end{pmatrix}$은 어떤 원을 줍니까?]
$\det = 2 - 4 = -2 < 0$이고 $\alpha = 2$, $\beta = 2i$입니다. 중심은 $-\beta/\alpha = -i$이고 반지름은 $\sqrt{4 - 2}/2 = 1/\sqrt{2}$입니다. 원은 $-i$를 중심으로 하고 $0$을 지나지 않습니다. $\gamma = 1 \ne 0$인 것으로도 알 수 있습니다.
:::

:::check[평행한 두 직선에서 나온 $\mathbb{P}^1(\mathbb{C})$의 두 원은 만납니까?]
$[1 : 0]$에서 만납니다. 직선에서 나온 원은 모두 무한원점을 품기 때문입니다. 서로 다른 평행한 두 직선은 $\mathbb{C}$에서 만나지 않으므로 공통점은 이것 하나입니다.
:::
