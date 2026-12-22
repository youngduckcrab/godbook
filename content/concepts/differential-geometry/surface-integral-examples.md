---
title: 면적분과 고전적 스토크스 정리의 예
title_en: Examples of Surface Integrals and the Classical Stokes Theorem
aliases: [면적분의 예, 반구의 무게중심, 비스듬히 자른 원기둥의 순환, 뫼비우스 띠의 유량, examples of surface integrals, flux through a Möbius band]
kind: proposition
field: differential-geometry
msc: ["26B20", "53A05"]
level: undergrad
summary: "반구에서 컬의 유량과 적도의 선적분을 견주고, 원기둥을 비스듬한 평면으로 자른 타원을 도는 선적분을 평평한 조각의 유량으로 바꾸어 구한다. 반구면의 높이의 평균이 반지름의 절반임을 계산하고, 뫼비우스 띠 모양의 2-입방체에서는 외적의 방향이 상의 점만으로 정해지지 않음을 보인다."
requires: [cube-in-rn, cross-product, surface-integral-of-a-function, flux-through-a-surface, vector-fields-and-forms, vector-field-and-line-integral, areas-of-closed-surfaces, classical-stokes-theorem, boundary-of-a-cube, rules-for-k-times-continuously-differentiable-maps, derivatives-of-cosine-and-sine, real-number-arithmetic, order-properties-of-reals, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.7 Surface Integrals, Example 16.7.1 과 유량을 설명하는 문단, Exercise 16.7.1; 16.8 Stokes's Theorem, Examples 16.8.4, 16.8.5, Exercises 16.8.2, 16.8.3"
    checked: original
    note: "Example 16.7.1 은 밀도가 z 인 단위 반구면의 질량과 무게중심을 구한다. 그 질량이 r = 1 일 때 (3)의 첫 적분과 같은 수이다. Example 16.8.5 는 반지름 1 인 원기둥과 평면 y + z = 2 가 만나는 타원에서 ⟨−y², x, z²⟩ 의 선적분을 양쪽으로 계산하고, (2)는 평면과 벡터장과 반지름을 바꾸어 같은 방법을 쓴다. Example 16.8.4 는 반구를 원판으로 바꾸어 컬의 유량을 구한다. 유량을 설명하는 문단은 뫼비우스 띠에서는 법벡터를 어떻게 고르더라도 아주 가까이에서 반대 방향을 향하는 것이 생긴다고 적으며, (4)의 (i)은 식으로 정한 띠에서 그 까닭을 한 점의 두 외적으로 보인다. Exercise 16.7.1 은 밀도가 x² + y² 인 같은 반구면의 무게중심을 구하게 한다((3)은 밀도가 일정한 경우이다). Exercise 16.8.2 는 원을 테두리로 갖는 포물면 조각을 지나는 컬의 유량을 묻고, Exercise 16.8.3 은 원기둥 안에 든 비스듬한 평면 조각의 경계를 도는 선적분을 물으므로 각각 (1), (2)와 같은 방법을 쓰는 문제이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$2$-입방체는 [[cube-in-rn|k-입방체]], 외적은 [[cross-product|외적]], 면적분은 [[surface-integral-of-a-function|함수의 면적분]], 유량은 [[flux-through-a-surface|벡터장의 유량]], $\operatorname{curl}$과 형식 ${\operatorname{wk}_F}$, ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 선적분은 [[vector-field-and-line-integral|벡터장의 선적분]], 구면 입방체 $s_{0,r}$은 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 것이다. $r > 0$이고, 위쪽 반구의 입방체를
$$
\begin{gathered}
h_r = s_{0,r}|_{T_+}, \\
\begin{aligned}
T_+ = \{t \in \mathbb{R}^2 :\ &0 \le t_1 \le 2\pi, \\
&0 \le t_2 \le \pi/2\}
\end{aligned}
\end{gathered}
$$
로 쓴다. $h_r$, $T_+$와 (4)의 $M$은 이 항목 안의 이름이다.

1. (반구와 적도) $F(x) = (-x_2, x_1, x_3)$이면 $\operatorname{curl} F = (0, 0, 2)$이고, 적도 $\gamma(t) = (r\cos t, r\sin t, 0)$($0 \le t \le 2\pi$)에 대하여
   $$
   \int_{h_r} {\operatorname{fl}_{\operatorname{curl} F}} = \int_\gamma F = 2\pi r^2
   $$
   이다.
2. (비스듬히 자른 원기둥) 원기둥 $x_1^2 + x_2^2 = 4$와 평면 $x_3 = x_1 + 3$이 만나는 곡선을 $0 \le t \le 2\pi$에서
   $$
   \gamma(t) = (2\cos t, 2\sin t, 2\cos t + 3)
   $$
   으로 돌고 $F(x) = (x_2x_3, x_1x_2, x_1x_3)$이면 $\int_\gamma F = -12\pi$이다.
3. (반구면의 높이의 평균)
   $$
   \begin{aligned}
   \int_{h_r} x_3\,dA &= \pi r^3, \\
   \int_{h_r} 1\,dA &= 2\pi r^2
   \end{aligned}
   $$
   이고 앞의 것을 뒤의 것으로 나눈 값은 $\frac{r}{2}$이다. 또 $\int_{h_r} x_1\,dA = \int_{h_r} x_2\,dA = 0$이다.
4. (뫼비우스 띠 모양의 $2$-입방체) $0 \le t_1 \le 2\pi$, $-1 \le t_2 \le 1$에서
   $$
   \begin{aligned}
   M(t) = \Bigl(&\bigl(2 + t_2\cos\tfrac{t_1}{2}\bigr)\cos t_1, \\
   &\bigl(2 + t_2\cos\tfrac{t_1}{2}\bigr)\sin t_1, \\
   &t_2\sin\tfrac{t_1}{2}\Bigr)
   \end{aligned}
   $$
   라 하자.
   - (i) $M((0, 0)) = M((2\pi, 0)) = (2, 0, 0)$이지만, 이 점에서 $\partial_1M(t) \times \partial_2M(t)$는 $t = (0, 0)$이면 $(0, 0, -2)$, $t = (2\pi, 0)$이면 $(0, 0, 2)$이다. 따라서 벡터장의 유량의 (2)의 (ii)의 등식을 정의역의 모든 점 $t$에서 만족하는 사상 $N$은 $M$의 상 위에 없다. $N$이 연속이 아니어도 된다고 해도 없다.
   - (ii) 그래도 $M$을 지나는 유량은 정해진다. 상수 벡터장 $e_1$, $e_2$, $e_3$이 $M$을 지나는 유량은 차례로 $-\frac{16}{3}$, $0$, $0$이다.
:::

:::english
Let $r > 0$ and let $h_r$ be the restriction of the sphere cube $s_{0,r}$ to $0 \le t_1 \le 2\pi$, $0 \le t_2 \le \pi/2$, the cube of the upper hemisphere.

1. (Hemisphere and equator) If $F(x) = (-x_2, x_1, x_3)$, then $\operatorname{curl} F = (0, 0, 2)$ and, with the equator $\gamma(t) = (r\cos t, r\sin t, 0)$, $0 \le t \le 2\pi$, $\int_{h_r} {\operatorname{fl}_{\operatorname{curl} F}} = \int_\gamma F = 2\pi r^2$.
2. (A cylinder cut by a slanted plane) If $\gamma(t) = (2\cos t, 2\sin t, 2\cos t + 3)$, $0 \le t \le 2\pi$, runs around the intersection of the cylinder $x_1^2 + x_2^2 = 4$ and the plane $x_3 = x_1 + 3$, and $F(x) = (x_2x_3, x_1x_2, x_1x_3)$, then $\int_\gamma F = -12\pi$.
3. (Mean height of the hemisphere) $\int_{h_r} x_3\,dA = \pi r^3$ and $\int_{h_r} 1\,dA = 2\pi r^2$, and the first divided by the second is $\frac{r}{2}$. Moreover $\int_{h_r} x_1\,dA = \int_{h_r} x_2\,dA = 0$.
4. (A $2$-cube shaped like a Möbius band) Let $M$ be the displayed $2$-cube on $0 \le t_1 \le 2\pi$, $-1 \le t_2 \le 1$. (i) $M((0, 0)) = M((2\pi, 0)) = (2, 0, 0)$, but there $\partial_1M(t) \times \partial_2M(t)$ is $(0, 0, -2)$ for $t = (0, 0)$ and $(0, 0, 2)$ for $t = (2\pi, 0)$. Hence no map $N$ on the image of $M$ satisfies the equation in (2)(ii) of the flux of a vector field at all points $t$ of the domain, even if $N$ is not required to be continuous. (ii) The flux through $M$ is nevertheless defined: the fluxes of the constant fields $e_1$, $e_2$, $e_3$ through $M$ are $-\frac{16}{3}$, $0$, $0$ respectively.
:::

## 직관

(1)과 (2)는 고전적 스토크스 정리의 양쪽을 오가며 편한 쪽에서 계산합니다. (2)의 타원을 따라 직접 선적분하면 코사인과 사인을 세 번 곱한 항까지 나오지만, 타원 안쪽의 평평한 조각에서는 외적의 방향이 일정해서 적분이 짧아집니다.

(3)에서 반구면의 평균 높이가 정확히 반지름의 절반이라는 것은 구면의 띠의 넓이가 높이의 차에만 비례하기 때문입니다. 높이 $0$에서 $r$까지 넓이가 고르게 퍼져 있으니 평균은 한가운데입니다.

(4)의 띠에서는 매개변수를 따라 한 바퀴 돌아오면 같은 점에 왔는데 외적이 반대쪽을 향합니다. 구면에서는 "바깥쪽"처럼 점만 보고 방향을 말할 수 있었지만 여기서는 그럴 수 없습니다. 유량의 정의는 상이 아니라 매개변수를 따라가므로 값은 여전히 나오지만, 그 값을 어느 한쪽으로 지나간 양이라고 읽을 수 없습니다.

## 증명

:::idea
구면 입방체의 외적의 식과 고전적 스토크스 정리를 쓰고, 나머지는 한 변수씩 적분한다.
:::

:::hint
- $h_r$의 네 변 가운데 경계의 적분에 남는 것은 어느 것인가?
- (2)의 곡선을 끝 면으로 갖는 $2$-입방체를 극좌표로 적어 보라.
:::

:::proof
**1의 증명.** 구면과 원환면의 넓이의 (2)에 의해 $h_r$의 외적의 셋째 값은 $r\cos t_2 \cdot r\sin t_2$이므로 왼쪽은
$$
\begin{aligned}
&\int_0^{2\pi}\!\int_0^{\pi/2} 2r^2\sin t_2\cos t_2\,dt_2\,dt_1 \\
&\quad = 2\pi r^2
\end{aligned}
$$
이다. $\gamma$ 위에서는 $\int_0^{2\pi} (r^2(\sin t)^2 + r^2(\cos t)^2)\,dt = 2\pi r^2$이다. 두 값이 같다는 것은 [[classical-stokes-theorem|고전적 스토크스 정리]]의 (1)에서도 나온다. $h_r$의 두 변 $(h_r)_1^+$와 $(h_r)_1^-$는 같고 $(h_r)_2^+$는 값이 $re_3$인 상수 입방체이므로, [[boundary-of-a-cube|입방체의 경계]]의 (6)에 의해 $\partial h_r$과 계수가 $1$인 $(h_r)_2^- = \overline{\gamma}$의 적분이 같다.

**2의 증명.** $0 \le t_1 \le 2$, $0 \le t_2 \le 2\pi$에서
$$
\begin{aligned}
c(t) = (&t_1\cos t_2,\ t_1\sin t_2, \\
&t_1\cos t_2 + 3)
\end{aligned}
$$
이라 하자. $c$는 두 번 연속미분가능한 $2$-입방체이다. $c_2^+ = c_2^-$이고 $c_1^-$는 상수 입방체이며 $c_1^+ = \overline{\gamma}$이므로 1의 증명과 같이 $\partial c$와 $\overline{\gamma}$의 적분이 같다. 고전적 스토크스 정리의 (1)에 의해 $\int_\gamma F$는 $\operatorname{curl} F$가 $c$를 지나는 유량이다.
$$
\begin{aligned}
&\operatorname{curl} F(x) \\
&\quad = (0,\ x_2 - x_3,\ x_2 - x_3), \\
&\partial_1c(t) \times \partial_2c(t) \\
&\quad = (-t_1,\ 0,\ t_1)
\end{aligned}
$$
이므로 유량은
$$
\begin{aligned}
&\int_0^2\!\int_0^{2\pi} t_1(t_1\sin t_2 \\
&\qquad\quad - t_1\cos t_2 - 3)\,dt_2\,dt_1 \\
&\quad = -6\pi\int_0^2 t_1\,dt_1 = -12\pi
\end{aligned}
$$
이다.

**3의 증명.** 구면과 원환면의 넓이의 (2)에 의해 외적의 노름은 $r^2\cos t_2$이다. 따라서
$$
\begin{aligned}
&\int_{h_r} x_3\,dA \\
&\ = \int_0^{2\pi}\!\int_0^{\pi/2} r\sin t_2 \\
&\qquad\qquad \cdot r^2\cos t_2\,dt_2\,dt_1 \\
&\ = 2\pi r^3 \cdot \frac{1}{2} = \pi r^3
\end{aligned}
$$
이고, 넓이는 같은 항목의 (4)의 (ii)에 의해 $r^2 \cdot 2\pi \cdot (1 - 0)$이다. $x_1$과 $x_2$의 적분에는 $\int_0^{2\pi} \cos t_1\,dt_1 = 0$과 $\int_0^{2\pi} \sin t_1\,dt_1 = 0$이 곱해진다.

**4의 증명.** $\varrho(t) = 2 + t_2\cos\frac{t_1}{2}$라 하자. $M$의 식은 좌표 함수와 코사인, 사인의 합성, 곱, 합이므로 $M$은 $2$-입방체이고([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)과 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)),
$$
\begin{aligned}
&\partial_1M(t) \\
&\ = \Bigl(-\tfrac{t_2}{2}\sin\tfrac{t_1}{2}\cos t_1 - \varrho(t)\sin t_1, \\
&\quad -\tfrac{t_2}{2}\sin\tfrac{t_1}{2}\sin t_1 + \varrho(t)\cos t_1, \\
&\quad \tfrac{t_2}{2}\cos\tfrac{t_1}{2}\Bigr), \\
&\partial_2M(t) \\
&\ = \Bigl(\cos\tfrac{t_1}{2}\cos t_1, \\
&\quad \cos\tfrac{t_1}{2}\sin t_1,\ \sin\tfrac{t_1}{2}\Bigr)
\end{aligned}
$$
이다.

(i) $t = (0, 0)$이면 두 벡터는 $(0, 2, 0)$, $(1, 0, 0)$이고, $t = (2\pi, 0)$이면 $(0, 2, 0)$, $(-1, 0, 0)$이다. 외적은 적힌 것과 같다. 등식을 만족하는 $N$이 있으면 $N((2, 0, 0))$은 $(0, 0, -1)$이면서 $(0, 0, 1)$이어야 하므로 모순이다.

(ii) 외적을 계산하면
$$
\begin{aligned}
&\partial_1M(t) \times \partial_2M(t) \\
&\ = \Bigl(\varrho(t)\sin\tfrac{t_1}{2}\cos t_1 - \tfrac{t_2}{2}\sin t_1, \\
&\qquad \varrho(t)\sin\tfrac{t_1}{2}\sin t_1 + \tfrac{t_2}{2}\cos t_1, \\
&\qquad -\varrho(t)\cos\tfrac{t_1}{2}\Bigr)
\end{aligned}
$$
이다. 상수 벡터장 $e_i$의 유량은 $i$번째 값의 적분이다. $t_2$로 먼저 적분하면 $t_2$의 일차항은 $0$이 되고 $\varrho(t)$는 $4$가 되므로, 세 유량은
$$
\begin{aligned}
&4\int_0^{2\pi} \sin\tfrac{u}{2}\cos u\,du, \\
&4\int_0^{2\pi} \sin\tfrac{u}{2}\sin u\,du, \\
&-4\int_0^{2\pi} \cos\tfrac{u}{2}\,du
\end{aligned}
$$
이다. $\sin\frac{u}{2}\cos u$의 원시함수는 $-\frac{1}{3}\cos\frac{3u}{2} + \cos\frac{u}{2}$이고, $2\pi$와 $0$에서의 값은 $\frac{1}{3} - 1$과 $-\frac{1}{3} + 1$이므로 첫째는 $4 \cdot \bigl(-\frac{4}{3}\bigr) = -\frac{16}{3}$이다. $\sin\frac{u}{2}\sin u$의 원시함수는 $\sin\frac{u}{2} - \frac{1}{3}\sin\frac{3u}{2}$, $\cos\frac{u}{2}$의 원시함수는 $2\sin\frac{u}{2}$이고, 둘 다 $0$과 $2\pi$에서 $0$이므로 나머지는 $0$이다.
:::

## 예시와 반례

:::example[(2)의 타원에서 직접 한 선적분]
$\gamma'(t) = (-2\sin t, 2\cos t, -2\sin t)$이고 $x_3 = 2\cos t + 3$이므로 피적분함수는
$$
\begin{aligned}
&-4(\sin t)^2(2\cos t + 3) \\
&\quad + 8(\cos t)^2\sin t \\
&\quad - 4\sin t\cos t\,(2\cos t + 3)
\end{aligned}
$$
입니다. $0$에서 $2\pi$까지 적분하면 $-12(\sin t)^2$만 남고 나머지는 $0$이 되어 $-12\pi$입니다. 위의 값과 같습니다.
:::

:::counterexample[테두리가 같아도 유량이 다른 벡터장]
$F(x) = (0, 0, x_3)$은 $\operatorname{div} F = 1$이라 어떤 벡터장의 컬도 아닌 것으로 의심됩니다. 실제로 반지름 $r$인 수평 원판에서는 $x_3 = 0$이라 유량이 $0$이고, 같은 원을 테두리로 갖는 반구 $h_r$에서는
$$
\begin{aligned}
&\int_0^{2\pi}\!\int_0^{\pi/2} r^3(\sin t_2)^2\cos t_2\,dt_2\,dt_1 \\
&\quad = \frac{2}{3}\pi r^3
\end{aligned}
$$
입니다. 두 입방체의 경계는 적분이 같으므로, $F$가 벡터 퍼텐셜을 가졌다면 고전적 스토크스 정리의 (4)에 의해 두 유량이 같아야 합니다. 경계만으로 유량이 정해지는 것은 컬인 벡터장에서입니다.
:::

## 확인 질문

:::check[(3)의 평균은 반구 모양의 속이 찬 물체의 무게중심의 높이와 같은가?]
아닙니다. 속이 찬 반구에서는 높이의 평균이 $\frac{3r}{8}$입니다. 높이 $u$의 단면은 넓이가 $\pi(r^2 - u^2)$이므로 $\int_0^r \pi u(r^2 - u^2)\,du = \frac{\pi r^4}{4}$이고, 부피 $\frac{2}{3}\pi r^3$으로 나눈 값입니다. 속이 찬 물체는 아래쪽이 넓어서 평균이 더 낮습니다.
:::

:::check[(4)의 띠에서 매개변수의 두 좌표를 맞바꾸면 e₁ 의 유량은 얼마가 되는가?]
$\frac{16}{3}$입니다. 두 좌표를 맞바꾸면 외적의 부호가 모든 점에서 바뀌므로 유량의 부호도 바뀝니다. 상은 그대로입니다. 그러니 이 띠를 지나는 유량이 얼마인지 물으려면 어떤 입방체로 띠를 매개했는지까지 말해야 합니다.
:::
