---
title: 구가 받는 항력
title_en: The Drag on a Sphere
aliases: [스토크스의 항력 법칙, 스토크스 항력, 스토크스 법칙, 구의 가라앉는 속도, 종단 속도, Stokes' law, Stokes drag, drag on a sphere, settling velocity, terminal velocity]
kind: theorem
field: partial-differential-equations
msc: ["76D07", "35Q35"]
level: grad
summary: 느린 흐름이 멈춘 구를 미는 힘을 구한다. 힘은 점성계수, 반지름, 속도에 비례하고, 삼분의 일은 압력이, 삼분의 이는 마찰이 맡는다. 가라앉는 작은 구의 속도를 이것으로 계산하고, 레이놀즈 수를 확인하여 그 계산을 믿어도 되는지 판단한다.
requires: [newtonian-fluid-model, reynolds-number-and-scaling, stokeslet, stokes-flow-past-a-sphere, bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, spherical-mean-in-rn, divergence-theorem-on-smooth-domains]
proof: full
sources:
  - ref: veysey-goldenfeld-simple-viscous-flows
    loc: "II장, 식 (15), (16) (p.13), 항력 계수의 정의와 스토크스 항력 (p.15); II장 A절 (p.17); II장 B절 1, 식 (29) (p.26)"
    checked: original
    note: "출처는 겉면의 힘을 응력텐서로 적고, 항력을 ρU²a² 로 나눈 항력 계수가 스토크스의 해에서 6π/R 라고 적는다. 이 항목의 (2)와 (5)이다. 겉면의 힘이 일정하다는 것, 압력과 마찰의 몫, 곡면을 바꾸어도 된다는 것, 가라앉는 속도의 증명은 이 사이트에서 썼다. 출처는 떨어지는 작은 구의 끝 속도를 재어 항력을 얻는 실험도 적는다. 예시 '꿀 속의 쇠구슬'과 같은 발상이다."
  - ref: schoeffel-fluid-mechanics
    loc: "§11 의 겉면의 힘 (pp.48–49), §12 (p.51)"
    checked: original
    note: "출처는 작은 레이놀즈 수에서 구의 항력이 6πηRU 라고 증명 없이 적는다. 출처의 R 는 구의 반지름이고 η 는 이 항목의 μ 이다. 겉면의 힘을 압력과 마찰의 두 몫으로 나누는 것은 §11 에 있고, 좌표계를 바꾸어 멈춘 유체 속을 움직이는 구로 읽는 것은 p.51 에 있다. 뒤의 것은 확인 질문 '구가 멈춘 유체 속을 속도 $Ve_3$으로 움직이면 유체가 구에 주는 힘은 얼마인가?'와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a > 0$, 점성계수 $\mu > 0$, 실수 $U$에 대하여 $(u, P)$는 [[stokes-flow-past-a-sphere|구를 지나는 느린 흐름]]의 흐름이다. 먼 곳의 속도는 $Ue_3$이고 반지름 $a$인 구가 멈춰 있다. $T$는 그 응력텐서([[newtonian-fluid-model|뉴턴 유체의 모형과 방정식의 유도]])이고, 구의 겉면에서 $\hat{n} = x/a$는 유체 쪽을 가리키는 단위법벡터이다. 유체가 구의 겉면을 넓이 $1$마다 미는 힘은 $T\hat{n}$이다. 적분 $d\sigma$는 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]이다. 다음이 성립한다.

1. (**겉면의 힘은 어디에서나 같다**) $|x| = a$인 모든 점에서
   $$
   T\hat{n} = \frac{3\mu U}{2a}\,e_3
   $$
   이다.
2. (**스토크스의 항력 법칙**) 유체가 구를 미는 힘은
   $$
   \int_{\partial B(0, a)} T\hat{n}\,d\sigma = 6\pi\mu aU\,e_3
   $$
   이다. 이 가운데 압력의 몫 $\int -P\hat{n}\,d\sigma$는 $2\pi\mu aUe_3$이고 마찰의 몫은 $4\pi\mu aUe_3$이다.
3. (**어느 곡면에서 재어도 같다**) $W \subseteq \mathbb{R}^3$가 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $|x| \le a$인 점을 모두 품으면, $W$의 바깥쪽 단위법벡터 $\hat{n}$으로
   $$
   \int_{\partial W} T\hat{n}\,d\sigma = 6\pi\mu aU\,e_3
   $$
   이다.
4. (**가라앉는 속도**) 밀도가 $\rho$인 유체 속에서 밀도가 $\rho_s > \rho$인 구가 일정한 속도 $V > 0$으로 가라앉고, 항력이 (2)의 $6\pi\mu aV$라 하자. $g > 0$이 중력가속도이면 항력이 무게에서 부력을 뺀 것과 비기는 것은 정확히
   $$
   V = \frac{2(\rho_s - \rho)ga^2}{9\mu}
   $$
   일 때이다. 이때 반지름으로 정한 레이놀즈 수는
   $$
   R = \frac{\rho Va}{\mu} = \frac{2\rho(\rho_s - \rho)ga^3}{9\mu^2}
   $$
   이다.
5. (항력 계수) $U > 0$이고 $R = \rho Ua/\mu$이면 항력의 크기를 $\rho U^2a^2$으로 나눈 것은 $\dfrac{6\pi}{R}$이다.
:::

:::english
For $a > 0$, a dynamic viscosity $\mu > 0$ and a real number $U$, let $(u, P)$ be the flow of the entry on Stokes flow past a sphere. The velocity far away is $Ue_3$, and the sphere of radius $a$ is at rest. Let $T$ be its stress tensor in the sense of the entry on the Newtonian fluid model. On the surface of the sphere $\hat{n} = x/a$ is the unit normal pointing to the fluid. The force per unit area with which the fluid pushes the surface of the sphere is $T\hat{n}$. Integrals with $d\sigma$ are integrals over a smooth boundary. The following hold.

1. (The force on the surface is the same everywhere) At every point with $|x| = a$ we have $T\hat{n} = \frac{3\mu U}{2a}\,e_3$.
2. (Stokes' drag law) The force with which the fluid pushes the sphere is $\int_{\partial B(0, a)} T\hat{n}\,d\sigma = 6\pi\mu aU\,e_3$. Of this, the pressure contributes $\int -P\hat{n}\,d\sigma = 2\pi\mu aUe_3$ and friction contributes $4\pi\mu aUe_3$.
3. (The same on any surface) If $W \subseteq \mathbb{R}^3$ is a bounded open set with smooth boundary containing all points with $|x| \le a$, then $\int_{\partial W} T\hat{n}\,d\sigma = 6\pi\mu aU\,e_3$ with the outward unit normal $\hat{n}$ of $W$.
4. (Settling velocity) Let a sphere of density $\rho_s > \rho$ settle with a constant velocity $V > 0$ in a fluid of density $\rho$, and suppose that the drag is the $6\pi\mu aV$ of (2). If $g > 0$ is the acceleration of gravity, the drag balances the weight minus the buoyancy exactly when $V = \frac{2(\rho_s - \rho)ga^2}{9\mu}$. The Reynolds number based on the radius is then $R = \frac{\rho Va}{\mu} = \frac{2\rho(\rho_s - \rho)ga^3}{9\mu^2}$.
5. (Drag coefficient) If $U > 0$ and $R = \rho Ua/\mu$, then the magnitude of the drag divided by $\rho U^2a^2$ is $\frac{6\pi}{R}$.
:::

## 직관

빠르게 달리는 자동차의 항력은 앞에 있는 공기를 밀쳐 내는 데에서 오고 속도의 제곱과 단면의 넓이에 비례합니다. 느린 흐름에서는 다릅니다. 힘은 유체의 층이 서로 미끄러지는 마찰에서 오고, 속도의 기울기는 $U/a$ 정도이며 겉면의 넓이는 $a^2$ 정도이므로 힘은 $\mu aU$ 정도입니다. $6\pi$는 정확히 풀어야 나오는 수입니다. 밀도 $\rho$가 식에 없다는 것도 눈여겨봅시다. 관성을 버렸기 때문입니다.

(1)은 식을 보기 전에는 짐작하기 어렵습니다. 앞쪽에서는 압력이 밀고 옆쪽에서는 마찰이 끄는데, 둘을 더하면 겉면의 모든 점에서 방향도 크기도 같습니다.

(3)은 힘의 장부입니다. 관성이 없으면 구와 곡면 사이의 유체가 받는 힘의 합이 $0$이므로 구가 받는 힘은 어느 곡면으로 재어도 같습니다. 멀리서 재면 [[stokeslet|점힘 흐름]]의 힘만 보입니다.

무게는 $a^3$에 비례하고 항력은 $a$에 비례하므로, 작은 알갱이일수록 천천히 가라앉습니다. 안개 방울이 떠 있는 것처럼 보이는 까닭입니다. 그러나 $R$은 $a^3$에 비례하여 커지므로, 이 식을 쓴 다음에는 꼭 $R$를 계산해 보아야 합니다.

## 증명

:::idea
겉면에서 속도가 $0$이므로 응력에는 법선 방향의 미분만 남는다. 압력이 주는 것과 더하면 상수벡터가 된다.
:::

:::hint
$|x| = a$에서 $u = 0$이면 $\partial_ku_i = \hat{n}_k\,\partial_ru_i$이다.
:::

:::proof
**1의 증명.** $r = |x|$, $e_r = x/r$로 쓰고 $\partial_r$는 $e_r$의 방향의 미분이다. 방향 $e_r$를 고정하고 구를 지나는 느린 흐름의 식을 $r$로 미분하면 $r = a$에서
$$
\begin{aligned}
\partial_ru &= \frac{3U}{4a}(e_3 + \cos\theta\,e_r) \\
&\quad + \frac{3U}{4a}(e_3 - 3\cos\theta\,e_r) \\
&= \frac{3U}{2a}(e_3 - \cos\theta\,e_r)
\end{aligned}
$$
이다. $\cos\theta = x_3/r$이다. $|x| = a$에서 $u = 0$이므로 겉면에 접하는 방향의 미분은 $0$이고 $\partial_ku_i = \hat{n}_k\partial_ru_i$이다. 따라서
$$
\begin{aligned}
&\sum_k(\partial_ku_i + \partial_iu_k)\hat{n}_k \\
&\quad = \partial_ru_i + \hat{n}_i\langle \partial_ru, \hat{n} \rangle
\end{aligned}
$$
이고 $\langle \partial_ru, \hat{n} \rangle = \frac{3U}{2a}(\cos\theta - \cos\theta) = 0$이다. $r = a$에서 $P = -\frac{3\mu U}{2a}\cos\theta$이므로
$$
\begin{aligned}
T\hat{n} &= -P\hat{n} + \mu\,\partial_ru \\
&= \frac{3\mu U}{2a}\bigl(\cos\theta\,\hat{n} + e_3 - \cos\theta\,\hat{n}\bigr)
\end{aligned}
$$
이다.

**2의 증명.** 구면의 넓이는 $4\pi a^2$이므로 첫째 식은 $\frac{3\mu U}{2a}\cdot 4\pi a^2 = 6\pi\mu aU$이다. 압력의 몫은 $\frac{3\mu U}{2a}\int \hat{n}_3\hat{n}\,d\sigma$이고, [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)의 (ii)에 의해 $\hat{n}_3\hat{n}_i$의 구면 평균은 $i = 3$일 때 $\frac13$, 아니면 $0$이다. 그러므로 압력의 몫은 $\frac{3\mu U}{2a}\cdot\frac{4\pi a^2}{3}e_3 = 2\pi\mu aUe_3$이고 나머지가 마찰의 몫이다.

**3의 증명.** $u$와 $P$의 식은 $\mathbb{R}^3 - \{0\}$에서 매끄러운 스토크스 방정식의 해이므로, 거기서 $\operatorname{div} T = -\operatorname{grad} P + \mu\operatorname{lap} u = 0$이다(뉴턴 유체 항목의 (2)). $W' = \{x \in W : |x| > a\}$는 경계가 매끄러운 유계 열린집합 항목의 (5)의 (ii)에 의해 경계가 매끄럽고, 그 바깥쪽 단위법벡터는 $\partial W$에서 $\hat{n}$, $|x| = a$에서 $-x/a$이다. $T$의 행마다 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)을 쓰고 매끄러운 경계 위의 적분의 (3)의 (iii)으로 나누면
$$
\begin{aligned}
0 &= \int_{W'}\operatorname{div} T \\
&= \int_{\partial W}T\hat{n}\,d\sigma \\
&\quad - \int_{\partial B(0, a)}T\frac{x}{a}\,d\sigma
\end{aligned}
$$
이다.

**4의 증명.** 구의 부피는 $\frac43\pi a^3$이므로 무게에서 부력을 뺀 것은 $\frac43\pi a^3(\rho_s - \rho)g$이다. 이것을 $6\pi\mu aV$와 같게 놓고 $V$에 대해 푼다. $R$의 식은 대입한 것이다.

**5의 증명.** $\dfrac{6\pi\mu aU}{\rho U^2a^2} = \dfrac{6\pi\mu}{\rho Ua}$이다.
:::

## 예시와 반례

:::example[안개 방울]
반지름이 $10\ \mathrm{\mu m}$인 물방울이 공기 속에서 떨어집니다. $\mu = 1.8 \times 10^{-5}\ \mathrm{Pa\cdot s}$, $\rho = 1.2\ \mathrm{kg/m^3}$, $\rho_s = 1000\ \mathrm{kg/m^3}$, $g = 9.8\ \mathrm{m/s^2}$이면 (4)에서
$$
\begin{aligned}
V &= \frac{2 \cdot 998.8 \cdot 9.8 \cdot 10^{-10}}{9 \cdot 1.8 \times 10^{-5}} \\
&\approx 0.012\ \mathrm{m/s}
\end{aligned}
$$
입니다. $1$초에 $1.2\ \mathrm{cm}$입니다. 레이놀즈 수는 $R \approx 0.008$로 아주 작으므로 스토크스 방정식을 쓴 것이 이치에 맞습니다. 공기가 조금만 위로 불어도 방울은 떠 있습니다.
:::

:::example[꿀 속의 쇠구슬]
반지름이 $1\ \mathrm{mm}$인 쇠구슬($\rho_s = 7800\ \mathrm{kg/m^3}$)을 점성계수가 $10\ \mathrm{Pa\cdot s}$이고 밀도가 $1400\ \mathrm{kg/m^3}$인 꿀에 떨어뜨리면 $V = \frac{2 \cdot 6400 \cdot 9.8 \cdot 10^{-6}}{90} \approx 1.4\ \mathrm{mm/s}$이고 $R \approx 2 \times 10^{-4}$입니다. 구슬이 가라앉는 시간을 재어 (4)를 거꾸로 쓰면 꿀의 점성계수를 알 수 있습니다.
:::

:::counterexample[빗방울에 같은 식을 쓰면]
반지름이 $1\ \mathrm{mm}$인 빗방울에 (4)를 쓰면 $V \approx 121\ \mathrm{m/s}$가 나옵니다. 실제의 빗방울은 그렇게 빠르지 않습니다. 계산한 값으로 레이놀즈 수를 구하면 $R \approx 8000$이어서, 작은 레이놀즈 수라는 전제가 무너집니다. [[reynolds-number-and-scaling|레이놀즈 수와 닮은 흐름]]의 (5)에서 버린 항이 남긴 항보다 훨씬 큽니다. (4)의 식은 항력이 (2)의 것이라는 가정 아래의 계산이고, 그 가정이 맞는지는 식이 알려 주지 않습니다.
:::

:::counterexample[겉면에서 미끄러지는 유체]
[[stokes-flow-past-a-sphere|구를 지나는 느린 흐름]]의 반례에 나온, 소용돌이도가 없는 흐름 $u = Ue_3 + \frac{a^3U}{2}\bigl(\frac{e_3}{r^3} - \frac{3x_3x}{r^5}\bigr)$, $P = 0$에서는 점성이 있는데도 구가 받는 힘이 $0$입니다. (3)과 같은 까닭으로 반지름이 $L$인 구면에서 재어도 힘이 같은데, 응력은 $1/L^4$의 크기이고 넓이는 $L^2$의 크기이므로 $L \to \infty$에서 $0$이 되기 때문입니다. 항력은 점착 조건이 만드는 점힘의 항에서만 나옵니다.
:::

## 확인 질문

:::check[같은 물질의 두 구가 한 유체에서 느리게 가라앉는다. 반지름이 두 배이면 속도와 레이놀즈 수는 몇 배인가?]
(4)에서 $V$는 $a^2$에 비례하므로 네 배, $R$은 $a^3$에 비례하므로 여덟 배입니다.
:::

:::check[구가 멈춘 유체 속을 속도 $Ve_3$으로 움직이면 유체가 구에 주는 힘은 얼마인가?]
구와 함께 움직이는 눈으로 보면 유체가 먼 곳에서 $-Ve_3$으로 다가오므로 $U = -V$인 경우이고 힘은 $-6\pi\mu aVe_3$입니다. 일정한 속도를 더해도 응력텐서는 바뀌지 않으므로 힘도 같습니다. 움직이는 방향의 반대쪽으로 붙잡는 힘입니다.
:::
