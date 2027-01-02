---
title: 하위헌스 원리
title_en: Huygens' Principle
aliases: [호이겐스 원리, 강한 하위헌스 원리, Huygens' principle, strong Huygens principle, sharp propagation of signals]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15", "35B40"]
level: grad
summary: 공 안에서만 일어난 일이 만든 파동이 지나간 뒤에 무엇이 남는지를 공간의 차원이 하나, 둘, 셋일 때 견준다. 세 차원에서는 정확히 0 이 되고, 두 차원에서는 꼬리가 남아 시각에 반비례해 줄어들며, 한 차원에서는 상수가 남는다.
requires: [kirchhoff-formula-for-the-wave-equation, wave-equation-in-the-plane, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, energy-in-a-backward-cone, radial-waves, dalembert-formula, integral-on-an-open-set, change-of-variables-on-open-sets, divergence-theorem-on-balls-in-rn, norm-in-inner-product-space, open-ball]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Huygens Principle 절, wave_equ_Rn.tex:1069–1125"
    checked: original
    note: "출처는 세 차원에서 소리가 유한한 시간만 들리고 한 차원과 두 차원에서는 계속 들린다는 것을 말로 설명한다. 여기서는 (1)–(3)의 정리로 적고 이 사이트의 공식으로 증명했다. 두 차원에서 값이 0 이 아니라는 (2)의 (i)에는 f = 0, g ≥ 0 이라는 가정을 두었다. (4)는 (1)과 에너지의 보존을 합친 것이다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1.3절 Lemma 1.8 의 (i)–(iii), 식 (1.15)–(1.19) (p.6)"
    checked: original
    note: "홀수 차원과 짝수 차원의 공식을 나란히 적고, 홀수 차원에서 자료가 공 안에 있을 때 해가 있는 곳을 껍질로 적은 것(식 (1.18))을 (1)과 견주었다. 식 (1.19)는 같은 사실을 한 점의 값이 어느 자료에 따르는지로 바꾸어 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$와 $R$는 양의 실수이고 $n$은 $1$, $2$, $3$ 가운데 하나이다. $u$는 $\mathbb{R}^n \times \mathbb{R}$에서 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$의 [[wave-equation-in-several-dimensions|해]]이고, 초깃값 $f$, $g$는 $\lVert x \rVert > R$인 모든 $x$에서 $0$이라 하자. $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]], $B(x, r)$는 [[open-ball|열린 공]]이다. 적분 $\int g$와 $\int f$는 $\mathbb{R}^n$ 위의 [[integral-on-an-open-set|적분]]이다.

1. (**하위헌스 원리**) $n = 3$이라 하자.
   - (i) $\bigl|c|t| - \lVert x \rVert\bigr| \ge R$이면 $u(x, t) = 0$이다. 따라서 한 점 $x$에서 $u(x, t) \ne 0$인 $t > 0$은 모두 길이가 $\frac{2R}{c}$인 열린구간 $\frac{\lVert x \rVert - R}{c} < t < \frac{\lVert x \rVert + R}{c}$ 안에 있다.
   - (ii) (구면만 본다) $u_1$, $u_2$가 $\mathbb{R}^3 \times \mathbb{R}$에서 파동방정식의 해이고 초깃값이 차례로 $f_1, g_1$과 $f_2, g_2$라 하자(이 둘이 공 밖에서 $0$일 필요는 없다). $\lVert y - x \rVert = c|t|$인 모든 $y$에서 $f_1 = f_2$, $\operatorname{grad} f_1 = \operatorname{grad} f_2$, $g_1 = g_2$이면 $u_1(x, t) = u_2(x, t)$이다.
2. (**꼬리**) $n = 2$라 하자.
   - (i) $f = 0$이고 $g \ge 0$이며 $t > 0$이라 하자. $B(x, ct)$의 어떤 점에서 $g > 0$이면 $u(x, t) > 0$이다. 특히 $g$가 영함수가 아니면 $ct \ge \lVert x \rVert + R$인 모든 $(x, t)$에서 $u(x, t) > 0$이다.
   - (ii) 모든 $x \in \mathbb{R}^2$에서
     $$
     \lim_{t \to \infty} t\,u(x, t) = \frac{1}{2\pi c^2}\int g
     $$
     이다. $\int g \ne 0$이면 $x$마다 어떤 $t_0$이 있어 $t > t_0$인 모든 $t$에서 $u(x, t) \ne 0$이다.
   - (iii) $g = 0$이면 모든 $x \in \mathbb{R}^2$에서
     $$
     \lim_{t \to \infty} t^2u(x, t) = -\frac{1}{2\pi c^2}\int f
     $$
     이다.
3. (**상수**) $n = 1$이라 하자. $ct \ge |x| + R$이면
   $$
   u(x, t) = \frac{1}{2c}\int g
   $$
   이다.
4. (**세 차원의 에너지는 껍질 안에 있다**) $n = 3$이고 $c|t| \ge R$라 하자. $e_u = \frac12(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$은 [[energy-in-a-backward-cone|에너지 밀도]]이고 $\mathfrak{E}_u(t) = \int_{\mathbb{R}^3} e_u(x, t)\,dx$는 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (4)의 에너지이다. $A_t = \{x : c|t| - R < \lVert x \rVert < c|t| + R\}$로 두면 $x \notin A_t$인 모든 $x$에서 $e_u(x, t) = 0$이고
   $$
   \int_{A_t} e_u(x, t)\,dx = \mathfrak{E}_u(0)
   $$
   이다.
:::

:::english
Let $c$ and $R$ be positive real numbers and let $n$ be one of $1$, $2$, $3$. Let $u$ be a solution of the wave equation $\partial_t\partial_tu = c^2\operatorname{lap} u$ on $\mathbb{R}^n \times \mathbb{R}$ whose initial data $f$, $g$ vanish at all $x$ with $\lVert x \rVert > R$. Here $\lVert \cdot \rVert$ is the Euclidean norm, $B(x, r)$ an open ball, and $\int g$, $\int f$ are integrals over $\mathbb{R}^n$.

1. (**Huygens' principle**) Let $n = 3$.
   - (i) If $\bigl|c|t| - \lVert x \rVert\bigr| \ge R$ then $u(x, t) = 0$. Hence, at a given point $x$, all $t > 0$ with $u(x, t) \ne 0$ lie in the open interval $\frac{\lVert x \rVert - R}{c} < t < \frac{\lVert x \rVert + R}{c}$ of length $\frac{2R}{c}$.
   - (ii) (Only the sphere matters) Let $u_1$, $u_2$ be solutions of the wave equation on $\mathbb{R}^3 \times \mathbb{R}$ with initial data $f_1, g_1$ and $f_2, g_2$ (not necessarily vanishing outside a ball). If $f_1 = f_2$, $\operatorname{grad} f_1 = \operatorname{grad} f_2$ and $g_1 = g_2$ at all $y$ with $\lVert y - x \rVert = c|t|$, then $u_1(x, t) = u_2(x, t)$.
2. (**The tail**) Let $n = 2$.
   - (i) Let $f = 0$, $g \ge 0$ and $t > 0$. If $g > 0$ at some point of $B(x, ct)$, then $u(x, t) > 0$. In particular, if $g$ is not the zero function, then $u(x, t) > 0$ for all $(x, t)$ with $ct \ge \lVert x \rVert + R$.
   - (ii) For every $x \in \mathbb{R}^2$, $\lim_{t \to \infty} t\,u(x, t) = \frac{1}{2\pi c^2}\int g$. If $\int g \ne 0$, then for each $x$ there is $t_0$ with $u(x, t) \ne 0$ for all $t > t_0$.
   - (iii) If $g = 0$ then for every $x \in \mathbb{R}^2$, $\lim_{t \to \infty} t^2u(x, t) = -\frac{1}{2\pi c^2}\int f$.
3. (**A constant**) Let $n = 1$. If $ct \ge |x| + R$ then $u(x, t) = \frac{1}{2c}\int g$.
4. (**In three dimensions the energy is in a shell**) Let $n = 3$ and $c|t| \ge R$. Let $e_u = \frac12(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$ be the energy density and $\mathfrak{E}_u(t) = \int_{\mathbb{R}^3} e_u(x, t)\,dx$ the energy. With $A_t = \{x : c|t| - R < \lVert x \rVert < c|t| + R\}$ one has $e_u(x, t) = 0$ for all $x \notin A_t$, and $\int_{A_t} e_u(x, t)\,dx = \mathfrak{E}_u(0)$.
:::

## 직관

손뼉 소리는 한 번 지나가고 끝나지만, 연못의 물결은 첫 둥근 물결이 지나간 안쪽도 계속 일렁입니다(물결의 방정식은 여기의 것과 꼭 같지는 않지만 평면에서 퍼진다는 점은 같습니다). 파동이 속력 $c$보다 빨리 가지 못한다는 것은 어느 차원에서나 같습니다. 다른 것은 늦게 도착하는 것이 있느냐입니다.

세 차원에서 시각 $t$의 값은 거리가 꼭 $ct$인 구면 위의 자료만 봅니다. 구면이 자료가 있는 공을 다 지나가 버리면 더 들을 것이 없습니다. 두 차원에서는 원판 전체를 봅니다. 원판은 커지기만 하므로 한번 들어온 자료는 나가지 않고, 다만 그 무게가 $1/t$로 작아집니다. 한 차원에서는 구간 전체를 똑같은 무게로 보므로 작아지지도 않습니다.

평면의 꼬리는 공간에 세운 끝없는 막대로도 이해할 수 있습니다. 막대의 가까운 곳에서 난 소리가 지나간 뒤에도, 먼 위쪽과 아래쪽에서 난 소리가 차례로 늦게 도착합니다.

(4)는 세 차원의 파동이 어떻게 작아지는지 말해 줍니다. 에너지의 양은 그대로인데 두께가 $2R$인 껍질에 실려 있고, 그 껍질의 부피는 $t^2$에 비례해 커집니다. 에너지는 사라지지 않고 넓게 퍼질 뿐입니다.

빛이 나아갈 때 파면의 모든 점이 새로운 작은 파동을 낸다는 그림도 하위헌스 원리라고 부릅니다. 이 항목의 이름은 그 작은 파동들이 앞머리에만 남고 뒤에는 남지 않는다는 더 강한 성질을 가리킵니다.

:::figure{name="huygens-principle" alt="거리가 2인 점에서 듣는 값을 시각의 함수로 그린 그래프가 차원 3, 2, 1의 차례로 놓여 있다. 시각 1과 3 사이의 띠를 지난 뒤 차원 3의 그래프는 0이고, 차원 2의 그래프는 꼬리를 남기며 줄고, 차원 1의 그래프는 상수이다."}
예시의 처음 속도 $g(x) = (1 - \lVert x \rVert^2)^3$($\lVert x \rVert \le 1$), $f = 0$, $c = 1$에서 거리 $\lVert x \rVert$인 점이 듣는 $u(x, t)$입니다. 세로 배율은 그래프마다 가장 큰 값에 맞추었습니다. 시각을 주황 띠의 오른쪽으로 옮기면 $n = 3$에서는 $0$, $n = 2$에서는 작아지는 꼬리, $n = 1$에서는 상수가 남습니다.
:::

## 증명

:::idea
세 차원에서는 구면 $\lVert y - x \rVert = c|t|$가 자료가 있는 공의 안쪽과 만나지 않는다는 것만 보면 된다. 두 차원에서는 원판 위의 적분에서 $t$가 클 때 무게 $1/\sqrt{c^2t^2 - \lVert y - x \rVert^2}$이 거의 $\frac{1}{ct}$이라는 것을 쓴다.
:::

:::hint
$\lVert y - x \rVert = c|t|$이면 $\lVert y \rVert \ge \bigl|c|t| - \lVert x \rVert\bigr|$이다.
:::

:::hint
(2)의 (iii)에서는 벡터장 $f(y)(y - x)$의 발산을 적분해 보라.
:::

:::proof
$f$와 $g$는 연속이므로 $\lVert x \rVert \ge R$에서도 $0$이다. $f$는 연속미분가능하고([[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (6)) $\lVert x \rVert > R$에서 $\operatorname{grad} f = 0$이므로, 연속성에 의해 $\lVert x \rVert \ge R$에서 $\operatorname{grad} f = 0$이다.

**1의 증명.** (i) $\lVert y - x \rVert = c|t|$이면 삼각부등식에 의해 $\lVert y \rVert \ge \bigl|c|t| - \lVert x \rVert\bigr| \ge R$이므로 $y$에서 $f$, $\operatorname{grad} f$, $g$가 모두 $0$이다. [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (4)에 의해 $u(x, t) = 0$이다. $t > 0$이고 $u(x, t) \ne 0$이면 $-R < ct - \lVert x \rVert < R$이므로 적은 구간에 든다.

(ii) 같은 (4)의 식에서 평균하는 함수에는 $\lVert y - x \rVert = c|t|$인 점 $y$에서의 $f$, $\operatorname{grad} f$, $g$의 값만 나온다.

**2의 증명.** (i) [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (3)과 (2)에 의해
$$
\begin{aligned}
&u(x, t) \\
&\ = \frac{1}{2\pi c}\int_{B(x, ct)} \frac{g(y)\,dy}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}}
\end{aligned}
$$
이다. 적분하는 함수는 $B(x, ct)$에서 연속이고 $0$ 이상이며 어떤 점에서 양수이므로, [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 적분은 $0$이 아니고 따라서 양수이다. $g$가 영함수가 아니면 $g(y) > 0$인 $y$가 있고 $\lVert y \rVert < R$이다. $ct \ge \lVert x \rVert + R$이면 $\lVert y - x \rVert < ct$이므로 $y \in B(x, ct)$이다.

(ii) $x$를 고정하고 $\rho = \lVert x \rVert + R$라 하자. $ct > \rho$이면 $B(0, R) \subseteq B(x, ct)$이다. 푸아송 공식의 (3)에서 $y = x + ctz$로 바꾸고([[change-of-variables-on-open-sets|열린집합 위의 변수변환]]의 (5)) $B(0, R)$ 밖에서 $0$인 것을 쓰면
$$
\begin{aligned}
&2\pi ct\,u(x, t) \\
&\ = \int_{B(0, R)} \tfrac{W(y) + t\,g(y)}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}}\,dy
\end{aligned} \quad (\dagger)
$$
이다. 여기서 $W(y) = f(y) + \langle \operatorname{grad} f(y), y - x \rangle$이다. $y \in B(0, R)$이면 $\lVert y - x \rVert \le \rho$이므로
$$
\begin{aligned}
1 &\le \frac{ct}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}} \\
&\le \frac{ct}{\sqrt{c^2t^2 - \rho^2}}
\end{aligned}
$$
이고 오른쪽은 $t \to \infty$일 때 $1$로 수렴한다. 곧 가운데의 값은 $y$에 대하여 고르게 $1$로 수렴한다. $W$와 $g$는 유계이므로 $(\dagger)$에서 얻는
$$
\begin{aligned}
&2\pi c^2\,t\,u(x, t) \\
&\ = \int_{B(0, R)} \Bigl(\frac{W(y)}{t} + g(y)\Bigr) \\
&\qquad \cdot \frac{ct\,dy}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}}
\end{aligned}
$$
는 $\int g$로 수렴한다. 이 극한이 $0$이 아니면 $t$가 충분히 클 때 $t\,u(x, t) \ne 0$이다.

(iii) $g = 0$이면 같은 계산에서 $t^2u(x, t)$는 $\frac{1}{2\pi c^2}\int_{B(0, R)} W$로 수렴한다. $X(y) = f(y)(y - x)$는 $\mathbb{R}^2$에서 연속미분가능하고
$$
\begin{aligned}
\operatorname{div} X &= \langle \operatorname{grad} f, y - x \rangle + 2f \\
&= W + f
\end{aligned}
$$
이다($\partial_jX_j = (y_j - x_j)\,\partial_jf + f$를 더한 것이다). $\lVert y \rVert = R$에서 $X = 0$이므로 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)에 의해 $\int_{B(0, R)} (W + f) = 0$이다. 따라서 $\int_{B(0, R)} W = -\int f$이다.

**3의 증명.** [[dalembert-formula|달랑베르 공식]]의 (1)의 (iii)에 의해 $u$는 $f$, $g$의 달랑베르 식이다. $ct \ge |x| + R$이면 $x + ct \ge R$이고 $x - ct \le -R$이므로 $f(x \pm ct) = 0$이고, $[x - ct, x + ct]$는 $[-R, R]$를 품으므로 $\int_{x-ct}^{x+ct} g = \int g$이다.

**4의 증명.** 집합 $\{(x, t) : c|t| - \lVert x \rVert > R\}$와 $\{(x, t) : \lVert x \rVert - c|t| > R\}$는 $\mathbb{R}^4$의 열린집합이고 (1)의 (i)에 의해 거기서 $u = 0$이다. 따라서 거기서 $\partial_tu$와 $\operatorname{grad} u$도 $0$이고, $\bigl|c|t| - \lVert x \rVert\bigr| = R$인 점은 이 두 집합의 점들의 극한이므로($x$를 그대로 두고 $|t|$를 조금 늘리거나 줄인다) 연속성에 의해 거기서도 $0$이다. $x \notin A_t$이면 $\bigl|c|t| - \lVert x \rVert\bigr| \ge R$이므로 $e_u(x, t) = 0$이다. 그러므로 $\int_{A_t} e_u(x, t)\,dx = \mathfrak{E}_u(t)$이고, 파동의 유한한 전파 속도와 유일성의 (4)에 의해 이것은 $\mathfrak{E}_u(0)$이다.
:::

## 예시와 반례

:::example[같은 충격을 세 차원에서 견주기]
$c = 1$, $f = 0$이고 $\lVert x \rVert \le 1$에서 $g(x) = (1 - \lVert x \rVert^2)^3$, 그 밖에서 $g = 0$입니다. 시각 $t \ge 1$에 원점에 남는 값은 다음과 같습니다.

- $n = 3$: [[radial-waves|3차원의 구면파]]의 (4)에서 $u(0, t) = t(1 - t^2)_+^3 = 0$입니다.
- $n = 2$: $\int g = \frac{\pi}{4}$이므로 (2)의 (ii)에 의해 $t\,u(0, t) \to \frac18$입니다. 실제로 $t = 5$에서 $t\,u(0, t) \approx 0.1255$입니다.
- $n = 1$: $\int g = \frac{32}{35}$이므로 $u(0, t) = \frac{16}{35} \approx 0.457$이고 더 변하지 않습니다.
:::

:::example[소리가 들리는 시간]
공기의 소리의 속력을 $c = 340$ 미터 매초로 보고, 반지름이 $1$ 미터인 공 안에서 난 소리를 $340$ 미터 떨어진 곳에서 듣는다고 합시다. (1)의 (i)에 의해 소리는 $\frac{339}{340}$초와 $\frac{341}{340}$초 사이, 곧 길이가 약 $0.006$초인 동안에만 들립니다. 두 배 먼 곳에서도 들리는 동안의 길이는 이 값을 넘지 않습니다.
:::

:::counterexample[벽에서 되돌아오는 메아리]
반공간 $x_3 > 0$에서 벽 $x_3 = 0$에 $u = 0$이라는 조건을 두고, $f = 0$이고 $g$는 중심이 $(0, 0, 3)$이고 반지름이 $1$인 공 안에서만 양수라 합시다($g$는 두 번 연속미분가능합니다). 벽 너머의 대칭인 공에 부호를 바꾼 $g$를 더한 것을 $\mathbb{R}^3$의 처음 속도로 쓰면, 이 자료는 $x_3$에 대하여 홀함수이므로 해도 그렇고 벽에서 $0$입니다. 점 $x = (0, 0, 6)$까지의 거리는 처음 공의 중심에서 $3$, 대칭인 공의 중심에서 $9$입니다. 그래서 $2 < ct < 4$에 처음 소리가, $8 < ct < 10$에 부호가 바뀐 메아리가 들립니다. 하위헌스 원리는 전체 공간의 정리이고 경계가 있으면 그대로 성립하지 않습니다.
:::

:::counterexample[공 밖에서도 0 이 아닌 자료]
$n = 3$이고 $f(x) = \cos x_1$, $g = 0$이면 $u(x, t) = \cos x_1\cos ct$는 모든 점에서 끝없이 떨립니다. 구면은 언제나 자료가 있는 곳을 지나기 때문입니다. 이 해도 (1)의 (ii)는 만족합니다.
:::

## 확인 질문

:::check[두 차원에서 $\int g = 0$이면 꼬리가 없습니까?]
그렇게 말할 수는 없습니다. (2)의 (ii)는 $t\,u(x, t) \to 0$이라고만 합니다. $g = 0$이고 $\int f \ne 0$이면 (iii)에 의해 $t^2u(x, t)$가 $0$이 아닌 수로 수렴하므로 꼬리가 있고, $1/t^2$의 빠르기로 작아집니다.
:::

:::check[세 차원에서 $ct = \lVert x \rVert$인 순간에는 반드시 $u(x, t) \ne 0$입니까?]
아닙니다. (1)은 어디서 $0$인지만 말합니다. 예를 들어 $f = 0$이고 $g$가 $x_1$에 대하여 홀함수이면 $x_1 = 0$인 모든 점에서 언제나 $u = 0$입니다.
:::
