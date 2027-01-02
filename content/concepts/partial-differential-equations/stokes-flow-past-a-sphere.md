---
title: 구를 지나는 느린 흐름
title_en: Stokes Flow past a Sphere
aliases: [구를 지나는 스토크스 흐름, 구 둘레의 느린 흐름, 스토크스의 해, Stokes flow past a sphere, creeping flow past a sphere, Stokes solution]
kind: theorem
field: partial-differential-equations
msc: ["76D07", "35Q35", "35C05"]
level: grad
summary: 멈춘 구를 지나는 고른 흐름을 스토크스 방정식으로 구한다. 답은 고른 흐름에 점힘이 만드는 흐름과 빨리 줄어드는 항 하나를 더한 것이다. 구가 일으킨 변화는 거리에 반비례하여 천천히 줄고, 먼 곳에서 알맞게 줄어드는 해는 이것 하나뿐이다.
requires: [stokeslet, fundamental-solution-of-the-laplacian, stream-function-in-the-plane, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary, zero-derivative-on-connected-open-set, reynolds-number-and-scaling]
proof: full
sources:
  - ref: veysey-goldenfeld-simple-viscous-flows
    loc: "II장, 식 (11)–(14) (p.12); II장 A절 1 (pp.18–19); II장 B절 1, 식 (28) (p.26); II장 B절 2 의 b, 식 (33) (pp.30–31)"
    checked: original
    note: "출처는 구의 반지름과 먼 곳의 속도를 1 로 둔 흐름 함수 (28)을 스토크스의 해로 적는다. 이 항목의 (2)에서 a = U = 1, μ = cos θ 로 둔 것이다. 점힘 흐름으로 만드는 방법과 유일성의 증명은 이 사이트에서 썼다. 직관의 '이 답을 믿어도 되는 범위.'는 출처가 먼 곳에서 관성과 점성의 비를 O(Rr) 로 어림한 식 (33)과 같은 발상이다. 예시 '속도가 1% 안으로 돌아오는 거리'는 출처가 그릇의 지름이 구의 지름의 백 배를 넘어야 항력의 오차가 2% 아래라고 옮겨 적은 것과 같은 발상이다."
  - ref: schoeffel-fluid-mechanics
    loc: "§12 (pp.50–51)"
    checked: original
    note: "출처는 레이놀즈 수가 작으면 대류항을 뺄 수 있다고 하고 남는 선형 방정식을 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a > 0$이고 $U$는 실수이며 $\Omega = \{x \in \mathbb{R}^3 : |x| > a\}$이다. $r = |x|$로 쓰고 $e_1, e_2, e_3$은 표준기저이다. 스토크스 방정식은 [[stokeslet|점힘이 만드는 스토크스 흐름]]의 꼴 $-\mu\operatorname{lap} u + \operatorname{grad} P = 0$, $\operatorname{div} u = 0$이고 해의 뜻도 그 항목의 것이다. $x \ne 0$에서
$$
\begin{aligned}
&u(x) = Ue_3 \\
&\quad - \frac{3aU}{4}\Bigl(\frac{e_3}{r} + \frac{x_3x}{r^3}\Bigr) \\
&\quad - \frac{a^3U}{4}\Bigl(\frac{e_3}{r^3} - \frac{3x_3x}{r^5}\Bigr), \\
&P(x) = -\frac{3\mu aU}{2}\cdot\frac{x_3}{r^3}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (**구를 지나는 흐름**) $(u, P)$는 $\mathbb{R}^3 - \{0\}$에서 매끄러운 해이고, $|x| = a$에서 $u = 0$이며, $|x| \to \infty$에서 $u(x) \to Ue_3$, $P(x) \to 0$이다.
2. (**성분과 흐름 함수**) $x_1 = r\sin\theta\cos\phi$, $x_2 = r\sin\theta\sin\phi$, $x_3 = r\cos\theta$이고 $0 < \theta < \pi$이면, $r$와 $\theta$가 커지는 방향의 $u$의 성분은
   $$
   \begin{aligned}
   u_r &= U\cos\theta\Bigl(1 - \frac{3a}{2r} + \frac{a^3}{2r^3}\Bigr), \\
   u_\theta &= -U\sin\theta\Bigl(1 - \frac{3a}{4r} - \frac{a^3}{4r^3}\Bigr)
   \end{aligned}
   $$
   이고 $\phi$ 방향의 성분은 $0$이다. [[stream-function-in-the-plane|평면의 흐름 함수]]의 (5)의 (ii)에서 말한 축대칭 흐름의 흐름 함수는
   $$
   \begin{aligned}
   G(r, \theta) &= \frac{U}{2}r^2\sin^2\theta \\
   &\quad \cdot \Bigl(1 - \frac{3a}{2r} + \frac{a^3}{2r^3}\Bigr)
   \end{aligned}
   $$
   이다.
3. (**유일성**) $(v, Q)$가 $\Omega$에서의 해이고 $v$, $v$의 일계 편도함수, $Q$가 $|x| \ge a$까지 연속으로 늘어나며 $|x| = a$에서 $v = 0$이라 하자. 또 실수 $C$가 있어 $|x| \ge 2a$에서
   $$
   \begin{aligned}
   |v(x) - Ue_3| &\le \frac{C}{|x|}, \\
   |\partial_jv(x)| &\le \frac{C}{|x|^2}, \\
   |Q(x)| &\le \frac{C}{|x|^2}
   \end{aligned}
   $$
   이라 하자. 그러면 $\Omega$에서 $v = u$, $Q = P$이다.
4. (**멀리서는 점힘**) $F = 6\pi\mu aUe_3$이라 하면 $x \ne 0$에서
   $$
   \begin{aligned}
   &\Bigl|u(x) - Ue_3 + \frac{1}{\mu}E(x)F\Bigr| \\
   &\quad \le \frac{a^3|U|}{2r^3}
   \end{aligned}
   $$
   이다. $E$는 점힘이 만드는 스토크스 흐름의 것이다.
:::

:::english
Let $a > 0$, let $U$ be a real number, and let $\Omega = \{x \in \mathbb{R}^3 : |x| > a\}$. We write $r = |x|$, and $e_1, e_2, e_3$ is the standard basis. The Stokes equations are in the form $-\mu\operatorname{lap} u + \operatorname{grad} P = 0$, $\operatorname{div} u = 0$ of the entry on the Stokeslet, and solutions are those of that entry. For $x \ne 0$ put $u(x) = Ue_3 - \frac{3aU}{4}\bigl(\frac{e_3}{r} + \frac{x_3x}{r^3}\bigr) - \frac{a^3U}{4}\bigl(\frac{e_3}{r^3} - \frac{3x_3x}{r^5}\bigr)$ and $P(x) = -\frac{3\mu aU}{2}\cdot\frac{x_3}{r^3}$. The following hold.

1. (The flow past the sphere) The pair $(u, P)$ is a smooth solution on $\mathbb{R}^3 - \{0\}$, $u = 0$ on $|x| = a$, and $u(x) \to Ue_3$, $P(x) \to 0$ as $|x| \to \infty$.
2. (Components and stream function) If $x_1 = r\sin\theta\cos\phi$, $x_2 = r\sin\theta\sin\phi$, $x_3 = r\cos\theta$ and $0 < \theta < \pi$, the components of $u$ in the directions of increasing $r$ and $\theta$ are $u_r = U\cos\theta\bigl(1 - \frac{3a}{2r} + \frac{a^3}{2r^3}\bigr)$ and $u_\theta = -U\sin\theta\bigl(1 - \frac{3a}{4r} - \frac{a^3}{4r^3}\bigr)$, and the component in the direction of $\phi$ is $0$. The stream function of axisymmetric flow in the sense of (5)(ii) of the entry on stream functions in the plane is $G(r, \theta) = \frac{U}{2}r^2\sin^2\theta\bigl(1 - \frac{3a}{2r} + \frac{a^3}{2r^3}\bigr)$.
3. (Uniqueness) Let $(v, Q)$ be a solution on $\Omega$ such that $v$, its first partial derivatives and $Q$ extend continuously to $|x| \ge a$, with $v = 0$ on $|x| = a$. Suppose also that there is a real number $C$ with $|v(x) - Ue_3| \le \frac{C}{|x|}$, $|\partial_jv(x)| \le \frac{C}{|x|^2}$ and $|Q(x)| \le \frac{C}{|x|^2}$ for $|x| \ge 2a$. Then $v = u$ and $Q = P$ on $\Omega$.
4. (A point force seen from afar) With $F = 6\pi\mu aUe_3$ we have $\bigl|u(x) - Ue_3 + \frac{1}{\mu}E(x)F\bigr| \le \frac{a^3|U|}{2r^3}$ for $x \ne 0$. Here $E$ is that of the entry on the Stokeslet.
:::

## 직관

구가 흐름을 붙잡고 있으므로, 멀리서 보면 구는 유체를 뒤로 미는 점힘 하나로 보입니다. 그래서 고른 흐름 $Ue_3$에서 점힘 흐름을 뺀 것을 먼저 써 봅니다. 이것만으로는 구의 겉면에서 속도가 $0$이 되지 않습니다. 구는 점이 아니라 크기가 있어서 그만큼 유체를 옆으로 밀어내야 하기 때문입니다. 밀어내는 몫이 마지막 항이고 $1/r^3$으로 빨리 사라집니다. 두 항의 크기는 겉면에서 $e_3$ 방향의 부분과 $x$ 방향의 부분이 함께 지워지게 맞춥니다.

흐름은 구의 앞과 뒤에서 똑같이 생겼습니다. 유선만 보고는 어느 쪽으로 흐르는지 알 수 없습니다. 빠른 흐름에서 물체 뒤에 생기는 소용돌이나 자취는 여기에 없습니다. 그런 것은 여기에서 뺀 대류항이 만듭니다.

구의 영향은 놀랄 만큼 멀리 갑니다. $1/r$은 천천히 줄기 때문입니다. 실험에서 통의 벽이 구에서 아주 멀지 않으면 벽의 영향이 나타나는 까닭입니다.

**이 답을 믿어도 되는 범위.** [[reynolds-number-and-scaling|레이놀즈 수와 닮은 흐름]]의 (5)처럼 대류항을 버렸습니다. 먼 곳에서 점성의 항은 $\nu Ua/r^3$ 정도이고 버린 대류항은 $U^2a/r^2$ 정도이므로, 둘의 비는 $\frac{Ua}{\nu}\cdot\frac{r}{a}$ 정도입니다. 레이놀즈 수 $Ua/\nu$가 아무리 작아도 $r$가 $\nu/U$만큼 커지면 버린 항이 더 큽니다. 구 가까이의 흐름에는 좋은 어림이지만, 아주 먼 곳의 흐름까지 맞는 것은 아닙니다. 이 항목의 정리는 스토크스 방정식의 해에 대한 것이고, 나비에–스토크스 방정식의 해와 얼마나 가까운지는 증명하지 않습니다.

:::figure{name="stokes-flow-past-a-sphere" alt="위는 왼쪽에서 오른쪽으로 흐르는 유선이 둥근 구를 비켜 가는 그림으로, 구의 앞과 뒤가 대칭이다. 한 점에 그곳의 속도와 구가 없을 때의 속도가 화살표로 있다. 아래는 거리에 대한 빠르기의 그래프로, 구의 겉면에서 0이고 천천히 1에 가까워진다."}
축을 지나는 평면의 유선입니다. $\theta$는 오른쪽, 곧 흐름의 방향 $e_3$에서 잰 각입니다. 주황 화살표가 점 $x$의 속도이고 초록 점선 화살표가 구가 없을 때의 속도 $Ue_3$입니다. 점을 멀리 보내도 둘의 차이는 $\frac{1}{r}$ 정도로만 천천히 줄어듭니다.
:::

## 증명

:::idea
고른 흐름, 점힘 흐름, 그리고 조화함수의 기울기 하나를 더한다. 유일성은 두 해의 차에 대한 에너지 등식을 큰 껍질에서 쓰고 껍질을 넓혀 얻는다.
:::

:::hint
$\operatorname{grad}\dfrac{x_3}{r^3} = \dfrac{e_3}{r^3} - \dfrac{3x_3x}{r^5}$이다.
:::

:::proof
**1의 증명.** $E(x)e_3 = \frac{1}{8\pi}\bigl(\frac{e_3}{r} + \frac{x_3x}{r^3}\bigr)$이고 $q_3 = \frac{x_3}{4\pi r^3}$이므로, $u$의 둘째 항과 $P$는 점힘이 만드는 스토크스 흐름의 (1)에서 $F = -6\pi\mu aUe_3$으로 둔 해이다. $\frac{x_3}{r^3} = 4\pi\,\partial_3\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]] $\mathfrak{v}$의 편도함수이므로 원점 밖에서 조화이다. 그러므로 $w = \operatorname{grad}\frac{x_3}{r^3} = \frac{e_3}{r^3} - \frac{3x_3x}{r^5}$은 $\operatorname{div} w = 0$이고 $\operatorname{lap} w = 0$이어서 압력이 $0$인 해이다. 상수 $Ue_3$도 그렇다. 방정식이 선형이므로 합은 해이다. $r = a$이면
$$
\begin{aligned}
u &= Ue_3\Bigl(1 - \frac34 - \frac14\Bigr) \\
&\quad + \frac{Ux_3x}{a^2}\Bigl(-\frac34 + \frac34\Bigr) = 0
\end{aligned}
$$
이다. 극한은 식에서 바로 보인다.

**2의 증명.** $e_r = x/r$라 하면 $\langle e_3, e_r \rangle = \cos\theta$, $x_3 = r\cos\theta$이므로
$$
\begin{aligned}
u_r &= U\cos\theta\Bigl(1 - \frac{3a}{4r}(1 + 1) \\
&\qquad - \frac{a^3}{4r^3}(1 - 3)\Bigr)
\end{aligned}
$$
이다. $\theta$가 커지는 방향의 단위벡터 $e_\theta$는 $x$와 수직이고 $\langle e_3, e_\theta \rangle = -\sin\theta$이므로 $u_\theta$의 식이 나온다. $\phi$가 커지는 방향의 단위벡터는 $e_3$, $x$와 수직이다. 적힌 $G$는
$$
\begin{aligned}
\frac{\partial_\theta G}{r^2\sin\theta} &= U\cos\theta \\
&\quad \cdot \Bigl(1 - \frac{3a}{2r} + \frac{a^3}{2r^3}\Bigr), \\
-\frac{\partial_rG}{r\sin\theta} &= -\frac{U\sin\theta}{2r} \\
&\quad \cdot \Bigl(2r - \frac{3a}{2} - \frac{a^3}{2r^2}\Bigr)
\end{aligned}
$$
을 만족하고, 이것이 $u_r$와 $u_\theta$이다.

**3의 증명.** $w = v - u$, $\pi = Q - P$라 하자. $(w, \pi)$는 $\Omega$에서의 해이고 $|x| = a$에서 $w = 0$이다. $u - Ue_3$, $\partial_ju$, $P$도 (3)의 어림을 만족하는 꼴이므로, 실수 $C'$이 있어 $|x| \ge 2a$에서 $|w| \le C'/|x|$, $|\partial_jw| \le C'/|x|^2$, $|\pi| \le C'/|x|^2$이다. 벡터장
$$
X = \sum_{i=1}^{3} w_i\operatorname{grad} w_i - \frac{1}{\mu}\pi w
$$
는 $\Omega$에서 연속미분가능하고 $|x| \ge a$까지 연속으로 늘어난다. $\operatorname{div} w = 0$이고 $\mu\operatorname{lap} w = \operatorname{grad}\pi$이므로
$$
\begin{aligned}
\operatorname{div} X &= \sum_i |\operatorname{grad} w_i|^2 \\
&\quad + \Bigl\langle w, \operatorname{lap} w - \frac{1}{\mu}\operatorname{grad}\pi \Bigr\rangle \\
&= \sum_i |\operatorname{grad} w_i|^2 \ge 0
\end{aligned}
$$
이다. $L > 2a$이면 껍질 $\Omega_L = \{a < |x| < L\}$는 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)에 의해 경계가 매끄럽다. 바깥쪽 단위법벡터를 $\hat{n}$이라 하자. [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)에 의해 $\int_{\Omega_L}\operatorname{div} X$는 $\langle X, \hat{n} \rangle$의 $\partial\Omega_L$ 위의 적분이다. $|x| = a$에서는 $X = 0$이고, $|x| = L$에서는 $|X| \le C''/L^3$인 상수 $C''$이 있으며 구면의 넓이는 $4\pi L^2$이다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (3)의 (iii)과 (4)). 따라서
$$
\int_{\Omega_L}\sum_i |\operatorname{grad} w_i|^2 \le \frac{4\pi C''}{L}
$$
이다. 왼쪽은 $L$이 커질 때 줄지 않으므로 모든 $L$에서 $0$이고, $\Omega$에서 $\operatorname{grad} w_i = 0$이다. $\Omega$는 연결이므로 $w$는 상수이고([[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)), $|x| = a$에서 $0$이므로 $w = 0$이다. 그러면 $\operatorname{grad}\pi = \mu\operatorname{lap} w = 0$이므로 $\pi$도 상수이고, 먼 곳에서 $0$으로 가므로 $0$이다.

**4의 증명.** (1)의 증명에서 왼쪽의 절댓값 안은 $-\frac{a^3U}{4}\bigl(\frac{e_3}{r^3} - \frac{3x_3x}{r^5}\bigr)$이다. 괄호 안의 벡터는 $r^{-3}(e_3 - 3\cos\theta\,e_r)$이고 그 길이는 $r^{-3}\sqrt{1 + 3\cos^2\theta} \le 2r^{-3}$이다.
:::

## 예시와 반례

:::example[속도가 1% 안으로 돌아오는 거리]
구의 바로 앞이나 뒤, 곧 $\theta = 0$인 곳에서 속도가 $U$보다 모자란 비율은 $\frac{3a}{2r} - \frac{a^3}{2r^3}$입니다. 이것이 $10\%$인 곳은 $r \approx 15.0a$이고, $1\%$인 곳은 $r \approx 150a$입니다. 옆쪽 $\theta = \frac{\pi}{2}$에서는 $\frac{3a}{4r} + \frac{a^3}{4r^3}$이 $10\%$인 곳이 $r \approx 7.5a$입니다. 느린 흐름을 실험할 때 통이 구보다 훨씬 커야 합니다.
:::

:::example[가만히 있는 유체 속을 움직이는 구]
$u - Ue_3$은 구를 따라 움직이는 눈이 아니라 유체에 대해 가만히 있는 눈으로 본 흐름입니다. 구가 $-Ue_3$의 속도로 움직이고 먼 곳의 유체는 멈춰 있습니다. 구의 겉면의 유체는 구와 함께 $-Ue_3$으로 움직이고, 구 옆의 유체도 같은 쪽으로 끌려갑니다. $\theta = \frac{\pi}{2}$, $r = 2a$인 곳의 속도는 구의 속도의 $\frac38 + \frac{1}{32} = \frac{13}{32}$배입니다.
:::

:::counterexample[소용돌이도가 없는 흐름]
$u = Ue_3 + \frac{a^3U}{2}\bigl(\frac{e_3}{r^3} - \frac{3x_3x}{r^5}\bigr)$은 압력이 $0$인 스토크스 방정식의 해이고, $|x| = a$에서 $u_r = 0$이며 먼 곳에서 $Ue_3$으로 갑니다. 그러나 겉면에서 $u_\theta = -\frac32U\sin\theta$이므로 구를 따라 미끄러집니다. 벽을 뚫지 않는다는 조건만으로는 이 답이 나오고, 점착 조건까지 맞추려면 천천히 줄어드는 점힘의 항이 꼭 있어야 합니다.
:::

:::counterexample[먼 곳의 조건을 뺀 유일성]
먼 곳에서 줄어든다는 조건이 없으면 (3)은 거짓입니다. $U = 0$일 때에도 $0$이 아닌 해가 많습니다. 예를 들어 [[stokeslet|점힘 흐름]]이 들어간 (1)의 해에서 $U = 1$로 둔 것은 $|x| = a$에서 $0$이고 유계이지만 $0$이 아닙니다. 먼 곳의 속도가 무엇인지를 정해야 해가 정해집니다.
:::

## 확인 질문

:::check[$U$의 부호를 바꾸면 유선의 모양이 바뀌는가?]
바뀌지 않습니다. 모든 점의 속도가 부호만 바뀌므로 유선은 같은 곡선이고 지나가는 방향만 반대입니다. 방정식이 선형이기 때문입니다. 대류항이 있으면 이렇게 되지 않습니다.
:::

:::check[구의 겉면에서 압력이 가장 높은 곳은 어디인가?]
$U > 0$이라 합시다. $r = a$에서 $P = -\frac{3\mu U}{2a}\cos\theta$이므로 흐름이 부딪치는 앞쪽 $\theta = \pi$에서 가장 높고 뒤쪽 $\theta = 0$에서 가장 낮습니다. 두 값의 차이는 $3\mu U/a$입니다.
:::
