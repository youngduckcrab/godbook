---
title: 쌍곡원판의 넓이와 둘레
title_en: Area and Circumference of a Hyperbolic Circle
aliases: [쌍곡원의 둘레, 쌍곡원의 길이, 쌍곡 원판의 넓이, area of a hyperbolic disc, circumference of a hyperbolic circle]
kind: theorem
field: geometry
msc: ["51M25", "51M10"]
level: undergrad
summary: "반지름이 r 인 닫힌 쌍곡 원판의 넓이는 cosh r 에서 1 을 뺀 수의 2π 배이고, 쌍곡원을 한 바퀴 도는 곡선의 쌍곡 길이는 sinh r 의 2π 배이다. 둘 다 같은 반지름의 유클리드 원보다 크고, 반지름을 키우면 지수함수처럼 늘어난다. 둘레의 제곱과 넓이 사이의 등식도 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, exponential-function, derivative, derivative-and-monotonicity, fundamental-theorem-of-calculus-first-form, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, definition-of-pi, curve-on-a-closed-interval, jordan-measurable-set, jordan-measurable-set-operations, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-rectangle, polar-cylindrical-and-spherical-cubes, complex-number, modulus-of-complex-number, unit-circle-parametrization, derivative-of-complex-valued-function, primitive-and-path-integral, holomorphic-derivatives-and-cauchy-estimates, biholomorphic-function, plane-and-complex-plane, upper-half-plane, cayley-transform, area-of-a-holomorphic-image, hyperbolic-distance, hyperbolic-circles-and-topology, hyperbolic-length, disc-model-of-hyperbolic-distance, hyperbolic-area, invariance-of-hyperbolic-area]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.4.1 Area and curvature, Proposition 2.4.1, p.68; Corollary 2.4.2 의 증명, p.69"
    checked: original
    note: "출처는 반지름이 r 인 원판의 넓이가 4π sinh²(r/2) = 2π(cosh r − 1) 임을, 원판 모형의 중심으로 옮겨 유클리드 반지름이 tanh(r/2) 인 원판 위에서 극좌표로 적분해 보인다. (1)과 그 증명의 길이 같다. Corollary 2.4.2 의 증명은 이 넓이를 πr² + πr⁴/12 로 시작하는 꼴로 전개해 곡률이 −1 임을 얻는다. (3)의 앞 부등식이 가리키는 차이의 가장 큰 항이 πr⁴/12 이다."
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, E The conformal interpretation, 13.14 Proposition, p.110–111, 13.15 Exercise, p.111"
    checked: original
    note: "출처는 h-반지름이 r 인 h-원의 둘레가 2π sh r 임을 보인다. 둘레를 원에 내접하는 정n각형의 둘레의 극한으로 보고 유클리드 둘레와의 비 2/(1 − a²) 를 쓴다. 이 항목의 (2)는 쌍곡 길이의 적분으로 같은 값을 얻는다. 13.15 는 반지름을 1 늘리면 둘레가 두 배보다 커진다는 것을 보이는 문제이고, 확인 질문 '반지름을 $1$ 늘리면 둘레는 몇 배가 되는가?'가 같은 것을 다룬다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2 의 17(d), p.100, 17(e), p.101"
    checked: original
    note: "17(d)는 쌍곡 반지름이 R 인 원의 둘레가 2π sinh R 임을, 17(e)는 그 원판의 넓이가 4π sinh²(R/2) 임을 이중적분으로 확인하라는 문제이고, 각각 R 의 거듭제곱으로 전개한 처음 두 항을 적는다. (1), (2)와 같은 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡원과 닫힌 쌍곡 원판은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], 쌍곡 넓이 $\operatorname{area}_{\mathfrak{H}}$는 [[hyperbolic-area|쌍곡 넓이]], 쌍곡 길이 $\ell_{\mathfrak{H}}$와 $\mathfrak{H}$ 안의 곡선은 [[hyperbolic-length|곡선의 쌍곡 길이]]의 것이다. $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], $\operatorname{Cay}_p$는 [[cayley-transform|케일리 변환]], $\cosh$, $\sinh$와 $\tanh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]과 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

$p \in \mathfrak{H}$이고 $r$이 양의 실수라 하자.

**쌍곡원을 도는 곡선.** 실수 $\theta$에서의 값이
$$
\begin{aligned}
&\varpi^{-1}\Bigl(\operatorname{Cay}_p^{-1}\bigl( \\
&\quad \tanh\tfrac{r}{2} \cdot \exp(i\theta)\bigr)\Bigr)
\end{aligned}
$$
인 함수 $\mathbb{R} \to \mathbb{R}^2$를 $[0, 2\pi]$로 제한한 것을 $\operatorname{circ}_{p,r}$로 쓴다. 여기서 $\operatorname{Cay}_p^{-1} : \mathbb{D} \to \mathfrak{H}$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 전단사 $\operatorname{Cay}_p$의 역함수이다. 기호 $\operatorname{circ}_{p,r}$는 이 항목 안의 이름이고, 중심이 $p$이고 반지름이 $r$인 유클리드 원의 경로와는 다르다.

다음이 성립한다.

1. (**원판의 넓이**) 중심이 $p$이고 반지름이 $r$인 닫힌 쌍곡 원판을 $D$라 하면
   $$
   \begin{aligned}
   \operatorname{area}_{\mathfrak{H}}(D) &= 4\pi\Bigl(\sinh\frac{r}{2}\Bigr)^2 \\
   &= 2\pi(\cosh r - 1)
   \end{aligned}
   $$
   이다. $0 < s < r$이면 집합 $\{z \in \mathfrak{H} : s \le d_{\mathfrak{H}}(p, z) \le r\}$의 쌍곡 넓이는 $2\pi(\cosh r - \cosh s)$이다.
2. (**원의 둘레**) $\operatorname{circ}_{p,r}$는 $\mathfrak{H}$ 안의 연속미분가능한 닫힌 곡선이고, $\operatorname{circ}_{p,r}$의 $\mathfrak{H}$에서의 상은 중심이 $p$이고 반지름이 $r$인 쌍곡원이다. $0 \le \theta < 2\pi$인 서로 다른 $\theta$에서의 값은 서로 다르다. 그리고
   $$
   \ell_{\mathfrak{H}}(\operatorname{circ}_{p,r}) = 2\pi\sinh r
   $$
   이다. 더 일반으로 $0 \le \alpha < \beta \le 2\pi$이면 $\operatorname{circ}_{p,r}$를 $[\alpha, \beta]$로 제한한 곡선의 쌍곡 길이는 $(\beta - \alpha)\sinh r$이다. 수 $2\pi\sinh r$을 이 쌍곡원의 **둘레**(circumference)라 한다.
3. (유클리드 원과 견주기) $\pi r^2 < 2\pi(\cosh r - 1)$이고 $2\pi r < 2\pi\sinh r$이다.
4. (넓이와 둘레의 관계) $A = 2\pi(\cosh r - 1)$, $\ell = 2\pi\sinh r$로 두면
   $$
   \begin{aligned}
   \ell^2 &= 4\pi A + A^2, \\
   \ell - A &= 2\pi\bigl(1 - \exp(-r)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $A < \ell$이다. 또 양의 실수 $r$에서의 값이 $2\pi(\cosh r - 1)$인 함수의 도함수는 $r$에서의 값이 $2\pi\sinh r$인 함수이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic circles and closed hyperbolic discs, the hyperbolic area $\operatorname{area}_{\mathfrak{H}}$, the hyperbolic length $\ell_{\mathfrak{H}}$ and curves in $\mathfrak{H}$ are those of their entries, as are $\varpi : \mathbb{R}^2 \to \mathbb{C}$, $\operatorname{Cay}_p$, $\cosh$, $\sinh$, $\tanh$ and $\pi$.

Let $p \in \mathfrak{H}$ and let $r$ be a positive real number.

**The curve around a hyperbolic circle.** We write $\operatorname{circ}_{p,r}$ for the restriction to $[0, 2\pi]$ of the function $\mathbb{R} \to \mathbb{R}^2$ whose value at a real number $\theta$ is
$$
\begin{aligned}
&\varpi^{-1}\Bigl(\operatorname{Cay}_p^{-1}\bigl( \\
&\quad \tanh\tfrac{r}{2} \cdot \exp(i\theta)\bigr)\Bigr).
\end{aligned}
$$
Here $\operatorname{Cay}_p^{-1} : \mathbb{D} \to \mathfrak{H}$ is the inverse of the bijection $\operatorname{Cay}_p$ from $\mathfrak{H}$ to $\mathbb{D}$. The symbol $\operatorname{circ}_{p,r}$ is local to this entry, and differs from the path around the Euclidean circle with center $p$ and radius $r$.

The following hold.

1. (**Area of a disc**) If $D$ is the closed hyperbolic disc with center $p$ and radius $r$, then
   $$
   \begin{aligned}
   \operatorname{area}_{\mathfrak{H}}(D) &= 4\pi\Bigl(\sinh\frac{r}{2}\Bigr)^2 \\
   &= 2\pi(\cosh r - 1).
   \end{aligned}
   $$
   If $0 < s < r$, the hyperbolic area of the set $\{z \in \mathfrak{H} : s \le d_{\mathfrak{H}}(p, z) \le r\}$ is $2\pi(\cosh r - \cosh s)$.
2. (**Circumference**) $\operatorname{circ}_{p,r}$ is a continuously differentiable closed curve in $\mathfrak{H}$, and the image of $\operatorname{circ}_{p,r}$ in $\mathfrak{H}$ is the hyperbolic circle with center $p$ and radius $r$. Its values at distinct $\theta$ with $0 \le \theta < 2\pi$ are distinct. Moreover
   $$
   \ell_{\mathfrak{H}}(\operatorname{circ}_{p,r}) = 2\pi\sinh r.
   $$
   More generally, if $0 \le \alpha < \beta \le 2\pi$, the restriction of $\operatorname{circ}_{p,r}$ to $[\alpha, \beta]$ has hyperbolic length $(\beta - \alpha)\sinh r$. The number $2\pi\sinh r$ is called the **circumference** of this hyperbolic circle.
3. (Comparison with Euclidean circles) $\pi r^2 < 2\pi(\cosh r - 1)$ and $2\pi r < 2\pi\sinh r$.
4. (Relation between area and circumference) With $A = 2\pi(\cosh r - 1)$ and $\ell = 2\pi\sinh r$,
   $$
   \begin{aligned}
   \ell^2 &= 4\pi A + A^2, \\
   \ell - A &= 2\pi\bigl(1 - \exp(-r)\bigr).
   \end{aligned}
   $$
   Hence $A < \ell$. Moreover, the derivative of the function whose value at a positive real number $r$ is $2\pi(\cosh r - 1)$ is the function whose value at $r$ is $2\pi\sinh r$.
:::

## 직관

원판의 중심으로 $p$를 옮기면 쌍곡원은 중심이 $0$인 보통의 원이 되고, 그 위에서는 어디서나 같은 배율로 길이를 잽니다. 유클리드 반지름이 $\rho = \tanh\tfrac{r}{2}$인 원의 유클리드 둘레는 $2\pi\rho$이고 배율은 $\tfrac{2}{1 - \rho^2}$입니다. 둘을 곱하면 둘레가 나옵니다. 넓이는 이런 둘레를 안쪽 원부터 바깥쪽 원까지 두께를 곱해 쌓은 것입니다. 그래서 넓이를 반지름으로 미분하면 둘레가 됩니다. 유클리드 원에서 $\pi r^2$을 미분하면 $2\pi r$이 되는 것과 같습니다.

크기가 늘어나는 모습은 아주 다릅니다. 반지름이 작을 때에는 두 원이 거의 같지만, 반지름이 크면 $\cosh r$과 $\sinh r$이 모두 $\tfrac{1}{2}\exp(r)$에 가까워져 넓이도 둘레도 지수함수처럼 커집니다. 넓이는 가장자리에 몰립니다. 원둘레에서 안쪽으로 거리 $1$까지인 고리가 원판의 넓이에서 차지하는 몫은, $r$을 키우면 $1 - \exp(-1) \approx 0.632$에 가까워집니다. 유클리드 원판에서는 이 몫이 $0$에 가까워집니다.

## 증명

:::idea
케일리 변환으로 $p$를 $0$으로 옮긴다. 넓이는 단위 원판으로 옮겨 구하는 식에 극좌표를 쓰고, 둘레는 원판에서 본 쌍곡 길이의 식에 $\rho\exp(i\theta)$를 넣는다. $\rho = \tanh\frac{r}{2}$의 유리식을 $\cosh r$과 $\sinh r$로 바꾸면 된다.
:::

:::hint
$\dfrac{4s}{(1 - s^2)^2}$는 $s$에서의 값이 $\dfrac{2}{1 - s^2}$인 함수의 도함수이다.
:::

:::proof
$\rho = \tanh\frac{r}{2}$로 두자. $0 < r$이므로 $0 < \rho < 1$이고([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)) 같은 항목의 (6)에 의해
$$
\cosh r = \frac{1 + \rho^2}{1 - \rho^2}, \quad \sinh r = \frac{2\rho}{1 - \rho^2}
$$
이다.

**1의 증명.** 쌍곡원과 쌍곡 거리의 위상의 (1)과 (4)에 의해 $D$는 $\mathfrak{H}$의 콤팩트 부분집합이고 유클리드 닫힌 원판이므로 유클리드 넓이가 있다([[area-of-a-holomorphic-image|단사인 정칙함수의 상의 넓이]]의 (1)). $z \in \mathfrak{H}$에서 $|\operatorname{Cay}_p(z)| = \tanh\frac{d_{\mathfrak{H}}(p, z)}{2}$이고(상반평면의 쌍곡 거리의 (2)) $\tanh$는 순증가이며 $\operatorname{Cay}_p$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 전단사이므로
$$
\operatorname{Cay}_p(D) = \{w \in \mathbb{C} : |w| \le \rho\}
$$
이다. [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (6)에 의해, 중심이 $0_{\mathbb{R}^2}$이고 반지름이 $\rho$인 $\mathbb{R}^2$의 닫힌 공을 $C$라 하면
$$
\operatorname{area}_{\mathfrak{H}}(D) = \int_C \frac{4}{(1 - \lVert x \rVert^2)^2}\,dx
$$
이다. 피적분함수는 $C$에서 연속이다. $T$를 $0 \le t_1 \le \rho$, $0 \le t_2 \le 2\pi$인 $t \in \mathbb{R}^2$ 전체의 닫힌 상자라 하면, [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (1)과 (5)에 의해 이 적분은
$$
\int_T \frac{4t_1}{(1 - t_1^2)^2}\,dt
$$
와 같다. $s$에서의 값이 $2/(1 - s^2)$인 함수는 $[0, \rho]$에서 연속미분가능하고 그 도함수의 값은 $4s/(1 - s^2)^2$이다. [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (2)와 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5), [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 이 적분은
$$
\begin{aligned}
&\int_0^{2\pi}\Bigl(\int_0^\rho \frac{4s}{(1 - s^2)^2}\,ds\Bigr)d\theta \\
&\quad = 2\pi\Bigl(\frac{2}{1 - \rho^2} - 2\Bigr) \\
&\quad = 2\pi \cdot \frac{2\rho^2}{1 - \rho^2} = 2\pi(\cosh r - 1)
\end{aligned}
$$
이다. 쌍곡탄젠트와 역쌍곡함수의 (6)에 의해 $\cosh r - 1 = 2\bigl(\sinh\frac{r}{2}\bigr)^2$이므로 첫 등식도 성립한다.

$0 < s < r$이라 하고 중심이 $p$이고 반지름이 $s$인 닫힌 쌍곡 원판을 $D_s$, 문제의 집합을 $E$라 하자. $E$는 $D$의 닫힌 부분집합이어서 콤팩트이고, 유클리드 닫힌 원판에서 유클리드 열린 원판을 뺀 것이므로(쌍곡원과 쌍곡 거리의 위상의 (1)) 유클리드 넓이가 있다. 쌍곡 넓이의 (2)에 의해 $E$는 쌍곡 넓이를 갖는다. $D = D_s \cup E$이고 $D_s \cap E$는 쌍곡원이어서 쌍곡 넓이가 $0$이므로(쌍곡 넓이의 (4)), 쌍곡 넓이의 가법성과 불변의 (1)에 의해 $E$의 쌍곡 넓이는 $2\pi(\cosh r - 1) - 2\pi(\cosh s - 1)$이다.

**2의 증명.** 케일리 변환의 (1)에 의해 $\operatorname{Cay}_p$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수이므로 $H = \operatorname{Cay}_p^{-1}$은 $\mathbb{D}$에서 정칙이고, $\theta$에서의 값이 $g(\theta) = \rho\exp(i\theta)$인 함수는 연속미분가능하고 $g'(\theta) = i\rho\exp(i\theta)$이며 $|g(\theta)| = \rho < 1$이다. $H'$은 연속이므로([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)) [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $H \circ g$는 연속미분가능하고, ℝ² 와 ℂ, 직각 회전의 (8)의 (i)에 의해 $\varpi^{-1} \circ H \circ g$의 $[0, 2\pi]$로의 제한 $\operatorname{circ}_{p,r}$는 연속미분가능한 곡선이다. $H$의 값은 $\mathfrak{H}$에 들므로 이것은 $\mathfrak{H}$ 안의 곡선이고, $g(0) = g(2\pi)$이므로 닫힌 곡선이다.

[[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $g$는 $[0, 2\pi)$에서 단사이고 그 값의 집합은 $\{w : |w| = \rho\}$이다. $H$는 전단사이고, [[disc-model-of-hyperbolic-distance|원판 모형]]의 (3)에 의해 $\operatorname{Cay}_p$는 중심이 $p$이고 반지름이 $r$인 쌍곡원을 이 원으로 보내므로 상과 단사에 관한 말이 나온다.

$0 \le \alpha < \beta \le 2\pi$라 하자. $\operatorname{Cay}_p \circ \varpi \circ \operatorname{circ}_{p,r} = g$이고 $|g'(\theta)| = \rho$이므로 원판 모형의 (5)에 의해 $[\alpha, \beta]$로 제한한 곡선의 쌍곡 길이는
$$
\begin{aligned}
\int_\alpha^\beta \frac{2\rho}{1 - \rho^2}\,d\theta &= (\beta - \alpha)\frac{2\rho}{1 - \rho^2} \\
&= (\beta - \alpha)\sinh r
\end{aligned}
$$
이다. $\alpha = 0$, $\beta = 2\pi$이면 둘레의 식이다.

**3의 증명.** $x$에서의 값이 $\sinh x - x$인 함수의 도함수는 $\cosh x - 1$이고 $x > 0$에서 양수이다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3), (4)). [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 이 함수는 $\{x : 0 \le x\}$에서 단조증가이고, (4)에 의해 $\{x : 0 < x\}$에서 순증가이다. $0$에서의 값이 $0$이므로 $0 < x$이면 $0 \le \sinh\frac{x}{2} - \frac{x}{2} < \sinh x - x$이다. 곧 $0 < x$이면 $x < \sinh x$이다. $x = r$로 두면 둘째 부등식이다. $x = \frac{r}{2}$로 두고 (1)을 쓰면
$$
\pi r^2 = 4\pi\Bigl(\frac{r}{2}\Bigr)^2 < 4\pi\Bigl(\sinh\frac{r}{2}\Bigr)^2
$$
이고 오른쪽은 $2\pi(\cosh r - 1)$이다.

**4의 증명.** $c = \cosh r$로 두면 $(\sinh r)^2 = c^2 - 1$이므로(쌍곡코사인과 쌍곡사인의 (2))
$$
\begin{aligned}
&4\pi A + A^2 \\
&\quad = 8\pi^2(c - 1) + 4\pi^2(c - 1)^2 \\
&\quad = 4\pi^2(c - 1)(c + 1) = \ell^2
\end{aligned}
$$
이다. 또 $\ell - A = 2\pi(\sinh r - \cosh r + 1)$이고 $\cosh r - \sinh r = \exp(-r)$이므로 둘째 등식이 나온다. $r > 0$이면 $\exp(-r) < 1$이므로 $A < \ell$이다. 마지막 문장은 $\cosh' = \sinh$에서 나온다.
:::

## 예시와 반례

:::example[반지름이 ln 3 인 원판]
$\cosh(\ln 3) = \tfrac{5}{3}$이고 $\sinh(\ln 3) = \tfrac{4}{3}$이므로 넓이는 $\tfrac{4\pi}{3}$이고 둘레는 $\tfrac{8\pi}{3}$입니다. (4)의 첫 등식은 $\tfrac{64\pi^2}{9} = \tfrac{16\pi^2}{3} + \tfrac{16\pi^2}{9}$입니다. 중심이 $1 + 2i$이면 이 원판은 유클리드 반지름이 $\tfrac{8}{3}$인 원판이고, 중심이 $i$이면 유클리드 반지름이 $\tfrac{4}{3}$인 원판입니다. 유클리드 넓이는 네 배 차이가 나지만 쌍곡 넓이는 같습니다.
:::

:::example[반지름을 키울 때]
소수 둘째 자리까지 반올림한 값입니다. $r$은 반지름이고, $\pi r^2$과 $2\pi r$은 반지름이 같은 유클리드 원의 넓이와 둘레입니다.

| $r$ | 쌍곡 넓이 | $\pi r^2$ | 쌍곡 둘레 | $2\pi r$ |
|---|---|---|---|---|
| $\tfrac{1}{2}$ | $0.80$ | $0.79$ | $3.27$ | $3.14$ |
| $1$ | $3.41$ | $3.14$ | $7.38$ | $6.28$ |
| $2$ | $17.36$ | $12.57$ | $22.79$ | $12.57$ |
| $5$ | $459.99$ | $78.54$ | $466.23$ | $31.42$ |

반지름이 $5$일 때 쌍곡 넓이와 둘레의 차는 약 $6.2408$로 $2\pi \approx 6.2832$보다 조금 작습니다.
:::

:::counterexample[유클리드 넓이가 작은데 쌍곡 넓이는 큰 원판]
중심이 $\tfrac{1}{10}i$이고 반지름이 $1$인 닫힌 쌍곡 원판은 유클리드 반지름이 $\tfrac{1}{10}\sinh 1 \approx 0.1175$이어서 유클리드 넓이는 약 $0.0434$입니다. 쌍곡 넓이는 $2\pi(\cosh 1 - 1) \approx 3.4123$입니다. 눈에 보이는 크기로 쌍곡 넓이를 짐작하면 틀립니다.
:::

## 확인 질문

:::check[반지름을 $1$ 늘리면 둘레는 몇 배가 되는가?]
$\sinh(r + 1) = \sinh r\cosh 1 + \cosh r\sinh 1$이고 $\sinh r < \cosh r$이므로, $\sinh(r + 1)$은 $\sinh r$의 $\cosh 1 + \sinh 1 = \exp(1)$배보다 큽니다. 곧 둘레는 언제나 $2.718$배보다 많이 늘어납니다. $r$이 크면 이 배율은 $\exp(1)$에 가까워집니다. 유클리드 원에서는 배율 $1 + \tfrac{1}{r}$이 $1$에 가까워집니다.
:::

:::check[넓이가 $2\pi$인 닫힌 쌍곡 원판의 반지름은 얼마인가?]
$\cosh r - 1 = 1$이므로 $r = \operatorname{arcosh} 2 = \ln(2 + \sqrt{3}) \approx 1.3170$입니다. 둘레는 $2\pi\sqrt{3}$이고, (4)의 첫 등식은 $12\pi^2 = 8\pi^2 + 4\pi^2$입니다. 넓이가 어떤 양수이든 그 넓이를 갖는 닫힌 쌍곡 원판이 있습니다. $\cosh$가 $1$보다 큰 값을 모두 갖기 때문입니다.
:::
