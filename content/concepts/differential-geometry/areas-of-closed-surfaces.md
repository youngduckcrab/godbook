---
title: 구면과 원환면의 넓이
title_en: Areas of the Sphere and the Torus
aliases: [구면의 넓이, 원환면의 넓이, 구의 겉넓이, 구면 입방체, 원환면 입방체, 구면 위의 적분, area of the sphere, surface area of a torus, integral over a sphere]
kind: theorem
field: differential-geometry
msc: ["26B20", "26B15", "53A05"]
level: undergrad
summary: "중심이 p 이고 반지름이 r 인 구면을 경도와 위도로 덮는 2-입방체 s_{p,r} 를 정하고, 상이 구면 전체이고 상자의 내부에서 단사이며 두 편도함수의 외적이 바깥쪽을 향하고 노름이 r² cos t₂ 임을 보인다. 이것으로 구면 위의 적분을 상자 위의 적분으로 쓰고 넓이 4πr² 과 띠의 넓이를 얻는다. 회전 원환면의 넓이 4π²Rr, 원기둥 옆면의 넓이 2πrh, 원판의 넓이 πr² 도 2-입방체 하나로 계산한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, intermediate-value-theorem, continuous-function, real-function-space, standard-basis, norm-in-inner-product-space, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, partial-derivative, injective-surjective-bijective, closed-box-in-rn, complex-number, modulus-of-complex-number, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, polar-form, riemann-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, cross-product, cube-in-rn, surface-integral-of-a-function, examples-of-parametrized-surfaces, area-of-a-parametrized-surface]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, p.40–41, Exercises 2.1 의 4, p.41"
    checked: original
    note: "출처는 매개 곡면의 넓이를 ‖x_u × x_v‖ 의 이중적분으로 계산한다고 적고(p.40–41), Exercises 2.1 의 4 에서 (a) 원환면 x(u, v) = ((a + b cos u) cos v, (a + b cos u) sin v, b sin u) (0 < b < a, 0 ≤ u, v ≤ 2π)와 (c) 구면 x(u, v) = a(sin u cos v, sin u sin v, cos u) 의 0 ≤ u₀ ≤ u ≤ u₁ ≤ π, 0 ≤ v ≤ 2π 인 띠(zone)의 넓이를 구하게 하며, 각주 3 에 그 띠의 넓이가 두 평행 평면 사이의 거리에만 기댄다고 적는다(p.41). 이 항목의 (5)의 넓이는 (a)의 것이고, (4)의 (i), (ii)는 (c)와 u₀ = 0, u₁ = π 인 경우의 것이다. 이 항목은 두 매개변수의 순서를 (경도, 위도)로 두고, 출처의 u 자리에 적도에서 잰 위도를 쓴다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, E Surface integral and area, p.86–87, first-order.tex:226–252; A.17 Lemma 의 증명, p.178, prelim.tex:354–362"
    checked: original
    note: "출처는 부록 A.17 의 증명에서 단위 구면의 넓이가 4π 라는 것을 이미 아는 것으로 떠올리고('Recall that'), 두 경선 사이의 조각의 넓이가 2α 라는 것을(α 는 두 경선이 이루는 각) 비례로 얻는다. 이 항목의 (4)의 (i)에서 r = 1 이면 앞의 값이고, (4)의 (ii)에서 r = 1 이고 위도의 범위가 전체이면 뒤의 값이다. 출처의 적분은 차트의 상에 드는 영역마다 정하고 그런 영역으로 나눈 합으로 넓히며(p.87), 이 항목은 구면 전체를 2-입방체 하나로 덮는다."
  - ref: guichard-calculus-online
    loc: "16.6 Vector Functions for Surfaces, Exercises 16.6.6–16.6.8, 16.6.14; 16.7 Surface Integrals, Example 16.7.1, Exercises 16.7.1, 16.7.4"
    checked: original
    note: "출처의 Example 16.7.1 은 단위 반구면을 ⟨cos θ sin φ, sin θ sin φ, cos φ⟩ (0 ≤ φ ≤ π/2, 0 ≤ θ ≤ 2π)로 매개화해 밀도가 z 인 껍질의 질량과 무게중심을 구하고, Exercise 16.7.1 은 밀도가 x² + y² 인 반구면의 무게중심을 묻는다. Exercises 16.6.7, 16.6.8 은 반지름이 a 인 구면의 첫째 팔분공간에 드는 부분과, 반지름이 b 인 원판 위쪽에 놓이는 부분의 넓이를 구하게 한다. 예 '구면 위에서 좌표의 제곱의 적분' 은 같은 방법으로 구면 전체에서 (x₃ − p₃)² 을 적분한 것이다. Exercise 16.7.4 는 직원뿔 옆면의 중심을 묻고, 예 '원뿔 옆면의 넓이' 는 그 옆면의 넓이를 계산한 것이다. Exercise 16.6.6 은 원뿔면 z = √(x² + y²) 의 z = 2 아래쪽의 넓이를, Exercise 16.6.14 는 z = k√(x² + y²) 가운데 넓이가 A 인 영역 위에 놓인 부분의 넓이를 구하게 하며, 같은 예의 h = r = 2 인 경우와, 영역이 원판이고 k = h/r 인 경우이다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 6절 Integration on oriented manifolds, Exercise 11, p.11"
    checked: original
    note: "출처의 Exercise 11 은 단위 공의 경계로 방향을 준 단위 구면 위에서 2-형식 x dy∧dz + y dz∧dx + z dx∧dy 의 적분을, 방향을 지키는 차트로 ℝ² 의 부분집합에 당겨서 계산하게 하고, 측도가 0 인 집합을 빠뜨린 좌표조각 하나로 충분하다고 적는다. (2)의 외적의 식과 바깥 방향은 그런 매개화에 필요한 계산이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
2-입방체, 그 상과 편도함수 $\partial_j c(t)$는 [[cube-in-rn|k-입방체]]의 것이고, 면적분 $\int_c f\,dA$와 $c$의 넓이 $\int_c 1\,dA$는 [[surface-integral-of-a-function|함수의 면적분]]의 것이다. $\mathbb{R}^2$, $\mathbb{R}^3$과 노름 $\lVert \cdot \rVert$는 [[real-function-space|실숫값 함수의 공간]]과 [[norm-in-inner-product-space|내적공간의 노름]]의 것이고, $e_3 = (0, 0, 1)$이며, 외적 $\times$는 [[cross-product|외적]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 구간 위의 적분 $\int_a^b$는 [[riemann-integral|리만 적분]]의 것이다.

**구면 입방체.** $p \in \mathbb{R}^3$이고 $r > 0$이라 하자. 집합 $\{x \in \mathbb{R}^3 : \lVert x - p \rVert = r\}$를 중심이 $p$이고 반지름이 $r$인 **구면**(sphere)이라 한다.
$$
\begin{aligned}
T = \{t \in \mathbb{R}^2 :\ &0 \le t_1 \le 2\pi, \\
&-\pi/2 \le t_2 \le \pi/2\}
\end{aligned}
$$
에서
$$
\begin{aligned}
s_{p,r}(t) = p + r\,(&\cos t_2 \cos t_1, \\
&\cos t_2 \sin t_1, \\
&\sin t_2)
\end{aligned}
$$
로 정한 사상 $s_{p,r} : T \to \mathbb{R}^3$을 중심이 $p$이고 반지름이 $r$인 **구면 입방체**(sphere cube)라 한다. $t_1$이 경도, $t_2$가 위도이다. $s_{p,r}(t) = p + r\,s_{0,1}(t)$이고, 여기서 $s_{0,1}$은 $p = 0_{\mathbb{R}^3}$, $r = 1$인 구면 입방체이다.

**원환면 입방체.** $0 < r < R$이라 하자. $T' = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2\pi,\ 0 \le t_2 \le 2\pi\}$에서
$$
\begin{aligned}
w_{R,r}(t) = (&(R + r\cos t_2)\cos t_1, \\
&(R + r\cos t_2)\sin t_1, \\
&r\sin t_2)
\end{aligned}
$$
로 정한 사상 $w_{R,r} : T' \to \mathbb{R}^3$을 **원환면 입방체**(torus cube)라 한다.

다음이 성립한다. (1)–(4)에서 $p \in \mathbb{R}^3$이고 $r > 0$이며 $s = s_{p,r}$이다.

1. (구면 입방체의 상과 변)
   - (i) $s$는 모든 자연수 $k$에서 $k$번 연속미분가능한 2-입방체이고, 그 상은 중심이 $p$이고 반지름이 $r$인 구면이다.
   - (ii) $t \in \operatorname{Int} T$이고 $t' \in T$이며 $s(t) = s(t')$이면 $t = t'$이다. 특히 $s$는 $\operatorname{Int} T$에서 단사이다.
   - (iii) (두 변이 맞붙는다) $-\pi/2 \le u \le \pi/2$인 모든 $u$에서 $s((0, u)) = s((2\pi, u))$이다.
   - (iv) (두 변이 오그라든다) $0 \le u \le 2\pi$인 모든 $u$에서 $s((u, \pi/2)) = p + re_3$이고 $s((u, -\pi/2)) = p - re_3$이다.
2. (외적은 바깥쪽을 향한다) $T$의 모든 점 $t$에서
   $$
   \begin{aligned}
   &\partial_1 s(t) = r\,(-\cos t_2 \sin t_1, \\
   &\qquad \cos t_2 \cos t_1,\ 0), \\
   &\partial_2 s(t) = r\,(-\sin t_2 \cos t_1, \\
   &\qquad -\sin t_2 \sin t_1,\ \cos t_2), \\
   &\partial_1 s(t) \times \partial_2 s(t) \\
   &\quad = r \cos t_2\,(s(t) - p), \\
   &\lVert \partial_1 s(t) \times \partial_2 s(t) \rVert = r^2 \cos t_2
   \end{aligned}
   $$
   이고 $0 \le \cos t_2$이다. 외적이 $0_{\mathbb{R}^3}$인 것은 정확히 $t_2 = \pi/2$이거나 $t_2 = -\pi/2$일 때이다.
3. (구면 위의 적분) $S$가 중심이 $p$이고 반지름이 $r$인 구면을 포함하는 $\mathbb{R}^3$의 부분집합이고 $f : S \to \mathbb{R}$가 그 구면 위에서 연속이라 하자.
   - (i)
     $$
     \begin{aligned}
     &\int_s f\,dA \\
     &\quad = r^2 \int_T f(p + r\,s_{0,1}(t)) \\
     &\qquad\qquad \cdot \cos t_2\,dt \\
     &\quad = r^2 \int_{s_{0,1}} f(p + rx)\,dA
     \end{aligned}
     $$
     이다.
   - (ii) 실수 $\alpha$, $\varepsilon$이 구면의 모든 점 $x$에서 $|f(x) - \alpha| \le \varepsilon$을 만족하면
     $$
     \begin{aligned}
     &\Bigl| \frac{1}{4\pi r^2} \int_s f\,dA - \alpha \Bigr| \\
     &\quad \le \varepsilon
     \end{aligned}
     $$
     이다.
4. (구면과 띠의 넓이)
   - (i) $\int_s 1\,dA = 4\pi r^2$이다.
   - (ii) $0 \le c < d \le 2\pi$이고 $-\pi/2 \le a < b \le \pi/2$이며 $T_0 = \{t : c \le t_1 \le d,\ a \le t_2 \le b\}$이면, $s|_{T_0}$의 넓이는 $r^2(d - c)(\sin b - \sin a)$이다. $-\pi/2 < a$이고 $b < \pi/2$이면 이것은 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (7)의 (ii)의 넓이와 같은 수이다.
5. (원환면) $0 < r < R$이고 $w = w_{R,r}$이라 하자.
   - (i) $w$는 모든 자연수 $k$에서 $k$번 연속미분가능한 2-입방체이고, 그 상은
     $$
     \begin{aligned}
     \{x \in \mathbb{R}^3 :\ &\bigl( \sqrt{x_1^2 + x_2^2} - R \bigr)^2 \\
     &+ x_3^2 = r^2\}
     \end{aligned}
     $$
     이다. $w$는 $\operatorname{Int} T'$에서 단사이다.
   - (ii) $0 \le u \le 2\pi$인 모든 $u$에서 $w((0, u)) = w((2\pi, u))$이고 $w((u, 0)) = w((u, 2\pi))$이다.
   - (iii) $T'$의 모든 점 $t$에서
     $$
     \begin{aligned}
     &\partial_1 w(t) \times \partial_2 w(t) \\
     &\quad = r\,(R + r\cos t_2) \\
     &\qquad \cdot (\cos t_2 \cos t_1, \\
     &\qquad\quad \cos t_2 \sin t_1,\ \sin t_2)
     \end{aligned}
     $$
     이고 그 노름은 $r\,(R + r\cos t_2) > 0$이다.
   - (iv) $\int_w 1\,dA = 4\pi^2 Rr$이다. 이것은 매개 곡면의 넓이의 (7)의 (iii)에서 한 바퀴씩 돈 넓이와 같은 수이다.
6. (원기둥의 옆면과 원판) $p \in \mathbb{R}^3$, $r > 0$, $h > 0$이라 하자.
   - (i) $0 \le t_1 \le 2\pi$, $0 \le t_2 \le h$에서 $c(t) = p + (r\cos t_1,\ r\sin t_1,\ t_2)$로 정한 2-입방체에서는 $\partial_1 c(t) \times \partial_2 c(t) = (r\cos t_1,\ r\sin t_1,\ 0)$이고, 넓이는 $2\pi rh$이다.
   - (ii) $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$에서 $c(t) = p + (t_1\cos t_2,\ t_1\sin t_2,\ 0)$으로 정한 2-입방체에서는 $\partial_1 c(t) \times \partial_2 c(t) = (0, 0, t_1)$이고, 넓이는 $\pi r^2$이다.

구면 입방체의 매개변수의 순서는 (경도, 위도)이다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표는 순서가 (위도, 경도)이고, (8)의 회전 원환면은 $w_{R,r}$의 두 매개변수를 맞바꾼 순서이다. 그래서 거기서는 두 편도함수의 외적이 (2), (5)의 것과 반대쪽을 향한다.
:::

:::english
For $p \in \mathbb{R}^3$ and $r > 0$, the **sphere** with centre $p$ and radius $r$ is $\{x \in \mathbb{R}^3 : \lVert x - p \rVert = r\}$. On $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2\pi,\ -\pi/2 \le t_2 \le \pi/2\}$ the map
$$
\begin{aligned}
s_{p,r}(t) = p + r\,(&\cos t_2 \cos t_1, \\
&\cos t_2 \sin t_1, \\
&\sin t_2)
\end{aligned}
$$
is the **sphere cube** with centre $p$ and radius $r$; $t_1$ is the longitude and $t_2$ the latitude, and $s_{p,r}(t) = p + r\,s_{0,1}(t)$. For $0 < r < R$, on $T' = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2\pi,\ 0 \le t_2 \le 2\pi\}$ the map
$$
\begin{aligned}
w_{R,r}(t) = (&(R + r\cos t_2)\cos t_1, \\
&(R + r\cos t_2)\sin t_1, \\
&r\sin t_2)
\end{aligned}
$$
is the **torus cube**. In (1)–(4), $s = s_{p,r}$.

1. (Image and sides of the sphere cube) (i) $s$ is a $k$ times continuously differentiable 2-cube for every natural number $k$, and its image is the sphere with centre $p$ and radius $r$. (ii) If $t \in \operatorname{Int} T$, $t' \in T$ and $s(t) = s(t')$, then $t = t'$; in particular $s$ is injective on $\operatorname{Int} T$. (iii) $s((0, u)) = s((2\pi, u))$ for $-\pi/2 \le u \le \pi/2$. (iv) $s((u, \pi/2)) = p + re_3$ and $s((u, -\pi/2)) = p - re_3$ for $0 \le u \le 2\pi$.
2. (The cross product points outwards) For every $t \in T$,
   $$
   \begin{aligned}
   &\partial_1 s(t) = r\,(-\cos t_2 \sin t_1, \\
   &\qquad \cos t_2 \cos t_1,\ 0), \\
   &\partial_2 s(t) = r\,(-\sin t_2 \cos t_1, \\
   &\qquad -\sin t_2 \sin t_1,\ \cos t_2), \\
   &\partial_1 s(t) \times \partial_2 s(t) \\
   &\quad = r \cos t_2\,(s(t) - p), \\
   &\lVert \partial_1 s(t) \times \partial_2 s(t) \rVert = r^2 \cos t_2
   \end{aligned}
   $$
   and $0 \le \cos t_2$. The cross product is $0_{\mathbb{R}^3}$ exactly when $t_2 = \pi/2$ or $t_2 = -\pi/2$.
3. (Integrals over the sphere) Let $S \subseteq \mathbb{R}^3$ contain the sphere with centre $p$ and radius $r$ and let $f : S \to \mathbb{R}$ be continuous on that sphere. (i) $\int_s f\,dA = r^2 \int_T f(p + r\,s_{0,1}(t)) \cos t_2\,dt = r^2 \int_{s_{0,1}} f(p + rx)\,dA$. (ii) If $|f(x) - \alpha| \le \varepsilon$ at every point $x$ of the sphere, then $\bigl| \frac{1}{4\pi r^2} \int_s f\,dA - \alpha \bigr| \le \varepsilon$.
4. (Areas of the sphere and of a zone) (i) $\int_s 1\,dA = 4\pi r^2$. (ii) If $0 \le c < d \le 2\pi$, $-\pi/2 \le a < b \le \pi/2$ and $T_0 = \{t : c \le t_1 \le d,\ a \le t_2 \le b\}$, then $s|_{T_0}$ has area $r^2(d - c)(\sin b - \sin a)$. If $-\pi/2 < a$ and $b < \pi/2$, this is the area in (7)(ii) of the entry on the area of a parametrized surface.
5. (The torus) Let $0 < r < R$ and $w = w_{R,r}$. (i) $w$ is a $k$ times continuously differentiable 2-cube for every natural number $k$, its image is
   $$
   \begin{aligned}
   \{x \in \mathbb{R}^3 :\ &\bigl( \sqrt{x_1^2 + x_2^2} - R \bigr)^2 \\
   &+ x_3^2 = r^2\},
   \end{aligned}
   $$
   and $w$ is injective on $\operatorname{Int} T'$. (ii) $w((0, u)) = w((2\pi, u))$ and $w((u, 0)) = w((u, 2\pi))$ for $0 \le u \le 2\pi$. (iii) For every $t \in T'$, $\partial_1 w(t) \times \partial_2 w(t)$ is $r\,(R + r\cos t_2)$ times $(\cos t_2 \cos t_1, \cos t_2 \sin t_1, \sin t_2)$, and its norm is $r\,(R + r\cos t_2) > 0$. (iv) $\int_w 1\,dA = 4\pi^2 Rr$, the same number as the area of one full turn in each direction in (7)(iii) of the entry on the area of a parametrized surface.
6. (The side of a cylinder and a disc) Let $p \in \mathbb{R}^3$, $r > 0$, $h > 0$. (i) For the 2-cube $c(t) = p + (r\cos t_1, r\sin t_1, t_2)$, $0 \le t_1 \le 2\pi$, $0 \le t_2 \le h$, we have $\partial_1 c(t) \times \partial_2 c(t) = (r\cos t_1, r\sin t_1, 0)$ and the area is $2\pi rh$. (ii) For the 2-cube $c(t) = p + (t_1\cos t_2, t_1\sin t_2, 0)$, $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$, we have $\partial_1 c(t) \times \partial_2 c(t) = (0, 0, t_1)$ and the area is $\pi r^2$.

The parameters of the sphere cube are in the order (longitude, latitude). The spherical coordinates in (4) of the entry on examples of parametrized surfaces use the order (latitude, longitude), and the torus of revolution in (8) there has the two parameters of $w_{R,r}$ interchanged, so there the cross product of the partial derivatives points the opposite way from (2) and (5).
:::

## 직관

세계 지도는 네모난 종이에 지구의 겉면을 모두 담습니다. 가로는 경도, 세로는 위도입니다. 지도의 왼쪽 변과 오른쪽 변은 같은 경선이고, 맨 위의 변 전체는 북극 한 점, 맨 아래의 변 전체는 남극 한 점입니다. 구면 입방체 $s_{p,r}$는 이 지도에서 지구로 가는 사상입니다.

지도에서는 극에 가까운 땅이 실제보다 가로로 길게 그려집니다. 위도가 $t_2$인 위선의 반지름은 $r\cos t_2$이므로 지도의 가로 방향은 $r\cos t_2$배로, 세로 방향은 $r$배로 옮겨집니다. 두 방향이 수직이라 넓이의 배율은 그 곱 $r^2\cos t_2$입니다. 이 배율을 지도 전체에서 적분하면 $4\pi r^2$입니다. 극에서는 배율이 $0$이어서 정칙 매개 곡면은 아니지만, [[surface-integral-of-a-function|함수의 면적분]]은 그런 점을 허락하므로 극을 잘라 내고 극한을 취할 필요가 없습니다.

매개변수의 순서도 뜻이 있습니다. 구면의 바깥에서 보면 동쪽에서 북쪽으로 도는 방향이 시계 반대 방향입니다. 그래서 경도를 앞에, 위도를 뒤에 두면 두 편도함수의 외적이 바깥을 향합니다. 순서를 바꾸면 넓이는 그대로이고 외적의 방향만 반대가 됩니다.

## 증명

:::idea
편도함수와 외적은 직접 계산합니다. 상과 단사는 위도를 먼저 정하고 경도를 나중에 정하는 방법으로 봅니다. $-\pi/2 \le t_2 \le \pi/2$에서는 $\cos t_2$가 $0$ 이상이므로 $\sin t_2$가 $\cos t_2$를 정하고, 극이 아닌 점에서는 나머지 두 좌표가 경도를 $2\pi$의 정수배를 빼고 정합니다. 넓이는 면적분의 반복 적분 꼴로 계산합니다. 원환면도 같습니다.
:::

:::hint
구면의 점 $x$에 대하여 $y = r^{-1}(x - p)$로 두고, 먼저 $\sin t_2 = y_3$인 $t_2$를 사잇값 정리로 찾아 보세요. $(\cos t_2)^2$이 무엇인지 보면 $t_1$을 찾는 문제는 원 위의 점의 편각을 찾는 문제가 됩니다.
:::

:::proof
$t = (t_1, t_2)$에서 $y(t) = (\cos t_2 \cos t_1,\ \cos t_2 \sin t_1,\ \sin t_2)$로 쓴다. [[cosine-and-sine|코사인과 사인]]의 (4)를 두 번 쓰면
$$
\begin{aligned}
&\lVert y(t) \rVert^2 \\
&\quad = (\cos t_2)^2 \bigl( (\cos t_1)^2 + (\sin t_1)^2 \bigr) \\
&\qquad + (\sin t_2)^2 \\
&\quad = 1
\end{aligned}
$$
이다. 또 다음 두 사실을 쓴다.

**(가)** $-\pi/2 \le u \le \pi/2$이면 $0 \le \cos u$이고, $\cos u = 0$인 것은 정확히 $u = \pi/2$이거나 $u = -\pi/2$일 때이다. $|u| < \pi/2$이면 [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 $0 < \cos u$이고, 같은 항목의 (1)과 코사인과 사인의 (3)에 의해 $\cos(\pi/2) = \cos(-\pi/2) = 0$이다. 또 원주율의 (3)의 (ii)와 코사인과 사인의 (3)에 의해 $\sin(\pi/2) = 1$, $\sin(-\pi/2) = -1$이다.

**(나)** 실수 $\alpha$, $\beta$가 $\alpha^2 + \beta^2 = \rho^2$이고 $\rho > 0$이면 $\alpha = \rho\cos\theta$, $\beta = \rho\sin\theta$이고 $0 \le \theta < 2\pi$인 $\theta$가 있다. 복소수 $\alpha + \beta i$의 절댓값은 $\rho$이고([[modulus-of-complex-number|복소수의 절댓값]]) $0$이 아니므로 [[polar-form|극형식과 편각]]의 (1)과 (4)에서 나온다. 거꾸로 $\cos\theta = \cos\theta'$이고 $\sin\theta = \sin\theta'$이며 $|\theta - \theta'| < 2\pi$이면 $\theta = \theta'$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\theta - \theta'$은 $2\pi$의 정수배이기 때문이다.

이 증명의 사상들은 모두 같은 식으로 $\mathbb{R}^2$ 전체에서 정해진다. 좌표 함수, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2), [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 그 성분 함수는 모든 $k$에서 $k$번 연속미분가능하고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의에 의해 사상도 그렇다. 따라서 [[cube-in-rn|k-입방체]]의 정의에 의해 이들을 비퇴화 닫힌 상자로 제한한 것은 모든 $k$에서 $k$번 연속미분가능한 2-입방체이고, 편도함수는 k-입방체의 (1)의 (i)에 의해 이 식을 성분마다 편미분한 것이다.

**1의 증명.** (i) $s(t) = p + r\,y(t)$이므로 $\lVert s(t) - p \rVert = r$이고 상은 구면에 포함된다. 거꾸로 $\lVert x - p \rVert = r$이라 하고 $y = r^{-1}(x - p)$로 두면 $\lVert y \rVert = 1$이므로 $-1 \le y_3 \le 1$이다. $\sin$은 연속이고 $\sin(-\pi/2) = -1$, $\sin(\pi/2) = 1$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $\sin t_2 = y_3$이고 $-\pi/2 \le t_2 \le \pi/2$인 $t_2$가 있다. $(\cos t_2)^2 = 1 - y_3^2 = y_1^2 + y_2^2$이다. $\cos t_2 = 0$이면 $y_1 = y_2 = 0$이고 $t_1 = 0$으로 둔다. $\cos t_2 \ne 0$이면 (가)에 의해 $0 < \cos t_2$이고, (나)를 $\alpha = y_1$, $\beta = y_2$, $\rho = \cos t_2$에 쓰면 $y_1 = \cos t_2 \cos t_1$, $y_2 = \cos t_2 \sin t_1$이고 $0 \le t_1 < 2\pi$인 $t_1$이 있다. 두 경우 모두 $t \in T$이고 $s(t) = p + ry = x$이다.

(ii) $s(t) = s(t')$이면 $y(t) = y(t')$이다. 셋째 성분에서 $\sin t_2 = \sin t_2'$이므로 $(\cos t_2)^2 = (\cos t_2')^2$이고, (가)에 의해 두 코사인은 $0$ 이상이므로 $\cos t_2 = \cos t_2'$이다. $|t_2 - t_2'| \le \pi < 2\pi$이므로 (나)에 의해 $t_2 = t_2'$이다. $t \in \operatorname{Int} T$이면 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 $|t_2| < \pi/2$이고 $0 < t_1 < 2\pi$이므로, $0 < \cos t_2$이고 앞의 두 성분을 $\cos t_2$로 나누면 $\cos t_1 = \cos t_1'$, $\sin t_1 = \sin t_1'$이다. $0 \le t_1' \le 2\pi$이므로 $|t_1 - t_1'| < 2\pi$이고 (나)에 의해 $t_1 = t_1'$이다.

(iii) 삼각함수의 주기성의 (1)과 코사인과 사인의 (2)에 의해 $\cos(2\pi) = 1 = \cos 0$, $\sin(2\pi) = 0 = \sin 0$이다. (iv) (가)에 의해 $\cos(\pm\pi/2) = 0$이고 $\sin(\pm\pi/2)$는 차례로 $1$, $-1$이다.

**2의 증명.** 편도함수의 식은 코사인과 사인의 도함수의 (1)에서 나온다. [[cross-product|외적]]의 정의에 의해 $\partial_1 s(t) \times \partial_2 s(t)$의 세 성분을 $r^2$으로 나눈 것은 차례로
$$
\begin{gathered}
(\cos t_2)^2 \cos t_1, \\
(\cos t_2)^2 \sin t_1, \\
\cos t_2 \sin t_2 \bigl( (\sin t_1)^2 + (\cos t_1)^2 \bigr)
\end{gathered}
$$
이고, 이것은 $\cos t_2\,y(t)$의 성분이다. $r\,y(t) = s(t) - p$이므로 외적은 $r\cos t_2\,(s(t) - p)$이다. $\lVert s(t) - p \rVert = r$이고 (가)에 의해 $0 \le \cos t_2$이므로 노름은 $r^2\cos t_2$이다. 마지막 문장은 (가)이다.

**3의 증명.** (i) 첫째 등식은 (2)와 면적분의 정의, 그리고 $s(t) = p + r\,s_{0,1}(t)$에서 나온다($r^2$은 [[surface-integral-of-a-function|함수의 면적분]]의 (2)의 선형성에서처럼 적분 밖으로 나온다). $\psi(x) = rx + p$이면 $s = \psi \circ s_{0,1}$이므로 둘째 등식은 함수의 면적분의 (8)의 (ii)이다. (ii)는 (4)의 (i) 뒤에 보인다.

**4의 증명.** (ii) $T_0 \subseteq T$이므로 k-입방체의 (6)에 의해 $s|_{T_0}$은 2-입방체이고 외적의 노름은 (2)의 것과 같다. 함수의 면적분의 (6)에 의해 넓이는
$$
\begin{aligned}
&\int_c^d \Bigl( \int_a^b r^2 \cos u\,du \Bigr)\,dv \\
&\quad = \int_c^d r^2(\sin b - \sin a)\,dv \\
&\quad = r^2(d - c)(\sin b - \sin a)
\end{aligned}
$$
이다. 안쪽 적분에는 $\sin' = \cos$와 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1), [[linearity-of-the-integral|적분의 선형성]]의 (4)를, 바깥쪽에는 [[riemann-integral|리만 적분]]의 (5)를 썼다. $-\pi/2 < a$, $b < \pi/2$이면 이 값은 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 (7)의 (ii)의 값이다.

(i) (ii)에서 $c = 0$, $d = 2\pi$, $a = -\pi/2$, $b = \pi/2$로 두면 $T_0 = T$이고 $\sin b - \sin a = 2$이다.

3의 (ii)를 보이자. 함수의 면적분의 (3)의 (ii)를 $m = \alpha - \varepsilon$, $M = \alpha + \varepsilon$에 쓰고 (i)을 쓰면
$$
\begin{aligned}
4\pi r^2(\alpha - \varepsilon) &\le \int_s f\,dA \\
&\le 4\pi r^2(\alpha + \varepsilon)
\end{aligned}
$$
이다. $4\pi r^2 > 0$으로 나누면 된다.

**5의 증명.** $\rho(t) = R + r\cos t_2$로 두면 $\cos t_2 \ge -1$이므로 $\rho(t) \ge R - r > 0$이다.

(i) $x = w(t)$이면 $x_1^2 + x_2^2 = \rho(t)^2$이고 $\rho(t) > 0$이므로 $\sqrt{x_1^2 + x_2^2} = \rho(t)$이며, $(\rho(t) - R)^2 + x_3^2 = r^2\bigl( (\cos t_2)^2 + (\sin t_2)^2 \bigr) = r^2$이다. 거꾸로 $x$가 주어진 집합의 점이고 $\rho = \sqrt{x_1^2 + x_2^2}$이라 하자. $(\rho - R)^2 + x_3^2 = r^2$이고 $r > 0$이므로 (나)에 의해 $\rho - R = r\cos t_2$, $x_3 = r\sin t_2$이고 $0 \le t_2 < 2\pi$인 $t_2$가 있다. $\rho = R + r\cos t_2 > 0$이므로 다시 (나)에 의해 $x_1 = \rho\cos t_1$, $x_2 = \rho\sin t_1$이고 $0 \le t_1 < 2\pi$인 $t_1$이 있다. 그러면 $w(t) = x$이다.

$t, t' \in \operatorname{Int} T'$이고 $w(t) = w(t')$이라 하자. 방금 본 대로 $\rho(t) = \sqrt{x_1^2 + x_2^2} = \rho(t')$이므로 $\cos t_2 = \cos t_2'$이고, 셋째 성분에서 $\sin t_2 = \sin t_2'$이다. $0 < t_2, t_2' < 2\pi$이므로 (나)에 의해 $t_2 = t_2'$이다. 앞의 두 성분을 $\rho(t) > 0$으로 나누면 $\cos t_1 = \cos t_1'$, $\sin t_1 = \sin t_1'$이고 같은 까닭으로 $t_1 = t_1'$이다.

(ii) $\cos 0 = \cos(2\pi)$, $\sin 0 = \sin(2\pi)$에서 나온다.

(iii) 편도함수는
$$
\begin{aligned}
&\partial_1 w(t) = \rho(t)\,(-\sin t_1,\ \cos t_1,\ 0), \\
&\partial_2 w(t) = r\,(-\sin t_2 \cos t_1, \\
&\qquad -\sin t_2 \sin t_1,\ \cos t_2)
\end{aligned}
$$
이다. 외적의 정의에 의해 두 벡터의 외적은 $r\rho(t)$에, 세 성분이 차례로 $\cos t_1 \cos t_2$, $\sin t_1 \cos t_2$, $\sin t_2 \bigl( (\sin t_1)^2 + (\cos t_1)^2 \bigr)$인 벡터 $y(t)$를 곱한 것이고, $\lVert y(t) \rVert = 1$이므로 노름은 $r\rho(t)$이다.

(iv) 함수의 면적분의 (6)에 의해 넓이는
$$
\begin{aligned}
&\int_0^{2\pi} \Bigl( \int_0^{2\pi} (rR + r^2\cos u)\,du \Bigr)\,dv \\
&\quad = \int_0^{2\pi} 2\pi rR\,dv = 4\pi^2 Rr
\end{aligned}
$$
이다. 안쪽 적분에서 $\int_0^{2\pi} \cos u\,du = \sin(2\pi) - \sin 0 = 0$이다. 매개 곡면의 넓이의 (7)의 (iii)에서 $a = c = 0$, $b = d = 2\pi$인 값과 같다.

**6의 증명.** (i) $\partial_1 c(t) = (-r\sin t_1,\ r\cos t_1,\ 0)$, $\partial_2 c(t) = (0, 0, 1)$이므로 외적은 $(r\cos t_1,\ r\sin t_1,\ 0)$이고 노름은 $r$이다. 넓이는 함수의 면적분의 (6)에 의해 $\int_0^{2\pi} \bigl( \int_0^h r\,du \bigr)\,dv = 2\pi rh$이다.

(ii) $\partial_1 c(t) = (\cos t_2,\ \sin t_2,\ 0)$, $\partial_2 c(t) = (-t_1\sin t_2,\ t_1\cos t_2,\ 0)$이므로 외적은 $(0, 0, t_1)$이고 $0 \le t_1$이므로 노름은 $t_1$이다. 넓이는 $\int_0^r \bigl( \int_0^{2\pi} v\,du \bigr)\,dv = \int_0^r 2\pi v\,dv = \pi r^2$이다.
:::

## 예시와 반례

:::example[구면 위에서 좌표의 제곱의 적분]
$f(x) = (x_3 - p_3)^2$이면 (3)의 (i)에 의해 $\int_{s_{p,r}} f\,dA = r^2 \int_T r^2 (\sin t_2)^2 \cos t_2\,dt$입니다. $\frac{1}{3}(\sin u)^3$의 도함수가 $(\sin u)^2\cos u$이므로 [[surface-integral-of-a-function|함수의 면적분]]의 (6)과 미적분의 기본정리에 의해
$$
\begin{aligned}
&\int_{s_{p,r}} (x_3 - p_3)^2\,dA \\
&\quad = r^4 \int_0^{2\pi} \Bigl( \int_{-\pi/2}^{\pi/2} (\sin u)^2 \\
&\qquad\qquad \cdot \cos u\,du \Bigr)\,dv \\
&\quad = 2\pi r^4 \cdot \frac{2}{3} = \frac{4\pi r^4}{3}
\end{aligned}
$$
입니다. 넓이 $4\pi r^2$으로 나누면 평균은 $r^2/3$입니다. 구면 위에서 세 좌표의 차의 제곱을 모두 더하면 늘 $r^2$이므로, 한 좌표의 몫이 그 삼분의 일인 것은 자연스럽습니다.
:::

:::example[원기둥을 둘러싸는 세 조각]
밑면의 반지름이 $r$이고 높이가 $h$인 원기둥의 겉면은 (6)의 (i)의 옆면 하나와 (ii)의 원판 둘로 덮입니다. 한 원판의 중심은 $p$이고 다른 원판의 중심은 $p + he_3$입니다. 세 입방체의 넓이를 더하면 $2\pi rh + 2\pi r^2$입니다. $h = 2r$로 두면 옆면만의 넓이가 $4\pi r^2$이고, 이것은 그 안에 꼭 맞게 들어가는 반지름 $r$인 구면의 넓이와 같습니다.
:::

:::example[원뿔 옆면의 넓이]
$r > 0$, $h > 0$이고 $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$에서 $c(t) = (t_1\cos t_2,\ t_1\sin t_2,\ hr^{-1}t_1)$이라 합시다. $t_1 = 0$인 변이 꼭짓점 하나로 오그라드는 2-입방체입니다. $\partial_1 c(t) \times \partial_2 c(t) = t_1\,(-hr^{-1}\cos t_2,\ -hr^{-1}\sin t_2,\ 1)$이고 노름은 $t_1\sqrt{1 + h^2r^{-2}} = t_1r^{-1}\sqrt{r^2 + h^2}$이므로 넓이는
$$
\begin{aligned}
&\int_0^r \Bigl( \int_0^{2\pi} vr^{-1}\sqrt{r^2 + h^2}\,du \Bigr)\,dv \\
&\quad = \pi r\sqrt{r^2 + h^2}
\end{aligned}
$$
입니다. $\sqrt{r^2 + h^2}$은 꼭짓점에서 가장자리까지 잰 옆면의 길이입니다.
:::

:::counterexample[r = R 이면 원환면의 외적이 0 이 되는 점이 있다]
$r = R$이라 하고 (5)와 같은 식으로 $w$를 정하면 $w$는 여전히 2-입방체이지만 $t_2 = \pi$에서 $R + r\cos t_2 = 0$입니다. $w((t_1, \pi)) = 0_{\mathbb{R}^3}$이 모든 $t_1$에서 성립하므로 $w$는 $\operatorname{Int} T'$에서 단사가 아니고, 그 점들에서 외적은 $0_{\mathbb{R}^3}$입니다. (5)의 (i)의 단사와 (iii)의 $r(R + r\cos t_2) > 0$은 $r < R$에 기댑니다. 넓이의 계산은 그대로 되어 $4\pi^2R^2$입니다. 노름이 $r\,(R + r\cos t_2) \ge 0$이기 때문입니다.
:::

## 확인 질문

:::check[경도를 0 부터 4π 까지 돌게 하면 넓이는 어떻게 되는가?]
같은 식으로 $0 \le t_1 \le 4\pi$인 상자 위의 2-입방체를 만들면 상은 여전히 구면이지만, 외적의 노름이 $r^2\cos t_2$이므로 넓이는 $8\pi r^2$입니다. 구면을 두 번 덮었기 때문입니다. 면적분은 사상으로 정해지며 상만으로 정해지지 않습니다. $s_{p,r}$의 넓이를 구면의 넓이라고 부르는 것은 (1)의 (ii)에 의해 $s_{p,r}$가 상자의 내부에서 겹치지 않기 때문입니다.
:::

:::check[위도를 앞에, 경도를 뒤에 두면 (2)와 (4)에서 무엇이 바뀌는가?]
$\varphi((u, v)) = (v, u)$로 두고 $s_{p,r} \circ \varphi$를 생각하면 됩니다. $\det\,[D\varphi] = -1$이므로 [[surface-integral-of-a-function|함수의 면적분]]의 (7)의 (i)에 의해 외적의 부호가 바뀌어 중심 쪽을 향합니다. 넓이와 면적분은 같은 항목의 (7)의 (ii)에 의해 그대로입니다. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)가 이 순서를 씁니다.
:::
