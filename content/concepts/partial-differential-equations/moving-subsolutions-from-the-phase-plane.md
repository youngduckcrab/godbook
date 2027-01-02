---
title: 위상평면에서 만드는 움직이는 아랫해
title_en: Moving Subsolutions from the Phase Plane
aliases: [움직이는 아랫해, 퍼지는 아랫해, 진행파로 만드는 윗해, 반응확산 방정식의 아랫해 만들기, moving subsolution, travelling subsolution, expanding subsolution, phase plane construction of subsolutions]
kind: method
field: partial-differential-equations
msc: ["35B51", "35K57", "35C07"]
level: grad
summary: "진행파보다 조금 느린 빠르기에서는 기울기 방정식의 해가 0 에 닿는다. 그 조각을 평평한 가운데와 0 에 이어 붙이면 일정한 빠르기로 넓어지는 아랫해가 된다. 진행파와 지수함수로는 윗해를 만든다. 해를 위아래에서 가두는 네 가지 재료를 만드는 순서와 막히는 곳을 적는다."
requires: [reaction-diffusion-equation, types-of-scalar-reaction-terms, spatially-homogeneous-solutions, mild-solutions-of-reaction-diffusion-equations, regularity-and-limits-of-reaction-diffusion-solutions, maximal-solutions-of-reaction-diffusion-equations, comparison-on-space-time-regions, travelling-wave-of-reaction-diffusion, slope-equation-of-a-travelling-wave, minimal-speed-of-monostable-waves, unique-speed-of-bistable-waves, maximal-solution-leaves-compact-sets, uniqueness-on-an-interval, interior-extremum, second-derivative-test, derivative-of-inverse-function]
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "2절 Proposition 2.4 와 그 증명 (p.6)"
    checked: original
    note: "출처는 n = 1 에서 무게 e^{cx} 을 준 에너지의 최소점으로 아랫해를 만들어, 해가 콤팩트 집합마다 고르게 1 로 가면 앞쪽 끝이 진행파보다 느린 모든 빠르기로 나아간다는 것을 보인다. 이 항목은 같은 쓰임의 아랫해를 위상평면에서, 곧 기울기 방정식으로 만든다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $J$는 $[0, 1]$을 포함하는 열린구간이고 $f : J \to \mathbb{R}$는 연속미분가능하며 $f(0) = f(1) = 0$이다. $L = \max_{[0, 1]}|f'|$이라 하고, [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \operatorname{lap} u + f(u)
$$
를 생각한다. $0 \le s \le 1$이면 $|f(s)| \le Ls$이다.

**해.** $u_0 : \mathbb{R}^n \to [0, 1]$이 연속이라 하자. 연속함수 $u : \mathbb{R}^n \times [0, \infty) \to [0, 1]$이 $u(x, 0) = u_0(x)$를 만족하고 $\mathbb{R}^n \times (0, \infty)$에서 위 방정식의 [[regularity-and-limits-of-reaction-diffusion-solutions|고전적 해]]일 때 $u$를 처음 값이 $u_0$인 **해**라 한다. [[comparison-on-space-time-regions|아랫해와 윗해]]는 $\partial_tw = \operatorname{lap} w + g(w)$의 것이다. $g : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고 $[0, 1]$에서 $f$와 같은 함수이며, 값이 $[0, 1]$에 드는 함수가 아랫해인지 윗해인지는 $g$를 고르는 방법에 따르지 않는다. 다음을 되풀이해 쓴다.

- (가) 처음 값이 $u_0$인 해는 정확히 하나 있다.
- (나) $u$가 처음 값이 $u_0$인 해이고 $\tau \ge 0$, $y \in \mathbb{R}^n$이면 $u(x - y, \tau + t)$는 처음 값이 $u(x - y, \tau)$인 해이다.
- (다) $T > 0$이고 $v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 유계인 연속함수라 하자. $v$가 $\mathbb{R}^n \times (0, T]$에서 어떤 $g$에 대한 아랫해이고 $v(\cdot, 0) \le u_0$이면 $\mathbb{R}^n \times [0, T]$에서 $v \le u$이다. 윗해이고 $v(\cdot, 0) \ge u_0$이면 $v \ge u$이다. 따라서 처음 값이 $u_0 \le v_0$이면 해도 $u \le v$이다.

방법은 다음과 같다.

- **쓸 수 있는 때.** 해의 식은 모르지만 얼마나 빨리 퍼지는지, 사라지지 않는지를 알고 싶을 때. 처음 값이 진행파의 모양이 아니어도 된다.
- **첫째 단계.** 반응항의 종류와 진행파의 빠르기 $c^*$를 정한다.
- **둘째 단계(아래).** $c < c^*$를 잡고, 꼭대기 $m$에서 기울기 $0$으로 출발하여 $0$까지 내려오는 조각 $q$를 찾는다((1)).
- **셋째 단계.** 가운데를 높이 $m$으로 채우고 밖을 $0$으로 두어 반지름이 $c'$의 빠르기로 커지게 한다((2)). $0$ 가까이에서 반응이 충분히 크면 더 쉬운 코사인 조각을 쓴다((3)).
- **넷째 단계(위).** 진행파나 지수함수를 윗해로 쓴다((4)).
- **다섯째 단계.** 처음 값 또는 어떤 시각의 값과 순서를 맞추고 (다)를 쓴다.
- **안 되는 때.** 처음 값이 아랫해의 밑에 놓일 만큼 넓고 높지 않으면 아래의 어림을 시작할 수 없다. $2$차원 이상에서 평평한 가운데가 너무 작으면 (2)의 함수는 아랫해가 아닐 수 있다.

다음이 성립한다. (1)과 (2)에서 $f$는 [[types-of-scalar-reaction-terms|단안정형]]이거나, $F(1) = \int_0^1 f > 0$인 쌍안정형이거나, 점화형이다. $c^* > 0$은 단안정형이면 [[minimal-speed-of-monostable-waves|가장 느린 빠르기]], 나머지이면 [[unique-speed-of-bistable-waves|하나뿐인 빠르기]]이다.

1. (**$0$에 닿는 조각**) $0 \le c < c^*$라 하자. $f$와 $c$만으로 정해지는 $m_c \in (0, 1)$이 있어 $[m_c, 1)$에서 $f > 0$이고 다음이 성립한다. $m_c < m < 1$이면 $\ell > 0$과 두 번 연속미분가능한 함수 $q : [0, \ell] \to [0, m]$이 정확히 하나씩 있어
   $$
   \begin{gathered}
   q'' + cq' + f(q) = 0, \\
   q(0) = m, \quad q'(0) = 0, \\
   q(\ell) = 0
   \end{gathered}
   $$
   이고 $0 < z \le \ell$에서 $q'(z) < 0$이다.
2. (**넓어지는 아랫해**) $c \ge 0$이고 $m$, $\ell$, $q$가 (1)의 마지막 문장의 조건을 만족하며 $0 < m < 1$, $f(m) > 0$이라 하자. $0 \le c' \le c$, $R_0 \ge 0$이고 $(c - c')R_0 \ge n - 1$이라 하자. $R(t) = R_0 + c't$로 두고, $r = \lVert x \rVert$로 쓰자. 함수 $v$를 다음과 같이 정한다. $r \le R(t)$이면 $v(x, t) = m$, $R(t) < r < R(t) + \ell$이면
   $$
   v(x, t) = q(r - R(t)),
   $$
   $r \ge R(t) + \ell$이면 $v(x, t) = 0$이라 한다. 그러면 모든 $T > 0$에서 $v$는 $\mathbb{R}^n \times (0, T]$에서 아랫해이다. 따라서 $y \in \mathbb{R}^n$이고 모든 $x$에서 $u_0(x) \ge v(x - y, 0)$이면, 해 $u$는 모든 $t \ge 0$에서 $u(x, t) \ge v(x - y, t)$이다. $n = 1$이면 $c' = c$, $R_0 = 0$이어도 된다.
3. (**작은 씨앗**) $f'(0) > 0$이라 하자. $\ell, \eta > 0$이 $\dfrac{n\pi^2}{\ell^2} + \eta < f'(0)$을 만족한다고 하자. 모든 $j$에서 $|x_j| < \ell/2$이면
   $$
   e(x) = \prod_{j=1}^{n} \cos\frac{\pi x_j}{\ell}
   $$
   이고 그 밖에서 $e(x) = 0$이라 하자. $\varepsilon_0 \in (0, 1)$이 있어 $0 \le s \le \varepsilon_0$에서 $f(s) \ge \bigl(\frac{n\pi^2}{\ell^2} + \eta\bigr)s$이고, 이런 $\varepsilon_0$마다 다음이 성립한다.
   - (i) $0 < \varepsilon \le \varepsilon_0$이면 $\varepsilon e$는 $\mathbb{R}^n$에서 정상 아랫해이다.
   - (ii) $0 < \varepsilon \le \varepsilon_0$, $y \in \mathbb{R}^n$이고 모든 $x$에서 $u_0(x) \ge \varepsilon e(x - y)$이면, 시각 $T = \frac1\eta\ln\frac{\varepsilon_0}{\varepsilon}$에서 모든 $x$에 대하여 $u(x, T) \ge \varepsilon_0e(x - y)$이다.
4. (**위에서 막는 함수**) $e_0 \in \mathbb{R}^n$, $\lVert e_0 \rVert = 1$이고 $u$는 처음 값이 $u_0$인 해이다.
   - (i) $\varphi$가 $f$의 빠르기 $c_0$의 [[travelling-wave-of-reaction-diffusion|진행파]]이고($c_0$은 아무 실수) $s \in \mathbb{R}$이며 모든 $x$에서 $u_0(x) \le \varphi(x \cdot e_0 - s)$이면, 모든 $t \ge 0$에서 $u(x, t) \le \varphi(x \cdot e_0 - c_0t - s)$이다.
   - (ii) $r > 0$이고 $[0, 1]$에서 $f(s) \le rs$라 하자(KPP형이면 $r = f'(0)$을 쓸 수 있다). $\lambda, K > 0$이고 모든 $x$에서 $u_0(x) \le Ke^{-\lambda x \cdot e_0}$이면, 모든 $t \ge 0$에서
     $$
     \begin{aligned}
     &u(x, t) \\
     &\ \le \min\{1,\ Ke^{-\lambda(x \cdot e_0 - \gamma t)}\}
     \end{aligned}
     $$
     이다. 여기서 $\gamma = \lambda + r/\lambda$이다.
:::

:::english
Let $n$ be a natural number, let $J$ be an open interval containing $[0, 1]$, and let $f : J \to \mathbb{R}$ be continuously differentiable with $f(0) = f(1) = 0$. Put $L = \max_{[0,1]}|f'|$ and consider $\partial_tu = \operatorname{lap} u + f(u)$. For $0 \le s \le 1$ we have $|f(s)| \le Ls$.

**Solutions.** Let $u_0 : \mathbb{R}^n \to [0, 1]$ be continuous. A continuous $u : \mathbb{R}^n \times [0, \infty) \to [0, 1]$ with $u(x, 0) = u_0(x)$ that is a classical solution on $\mathbb{R}^n \times (0, \infty)$ is called the **solution** with initial value $u_0$. Sub- and supersolutions are those of $\partial_tw = \operatorname{lap} w + g(w)$, where $g : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz and equals $f$ on $[0, 1]$; for functions with values in $[0, 1]$ the choice of $g$ does not matter. We use repeatedly:

- (a) There is exactly one solution with initial value $u_0$.
- (b) If $u$ is the solution with initial value $u_0$, $\tau \ge 0$ and $y \in \mathbb{R}^n$, then $u(x - y, \tau + t)$ is the solution with initial value $u(x - y, \tau)$.
- (c) Let $T > 0$ and let $v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be bounded and continuous. If $v$ is a subsolution on $\mathbb{R}^n \times (0, T]$ for some $g$ and $v(\cdot, 0) \le u_0$, then $v \le u$ on $\mathbb{R}^n \times [0, T]$. If it is a supersolution and $v(\cdot, 0) \ge u_0$, then $v \ge u$. Hence $u_0 \le v_0$ implies $u \le v$ for the solutions.

The method is as follows.

- **When it applies.** No formula for the solution is known, but one wants to know how fast it spreads or that it does not die out. The initial value need not look like a wave.
- **First step.** Determine the type of the reaction term and the wave speed $c^*$.
- **Second step (below).** Take $c < c^*$ and find the piece $q$ that starts at height $m$ with slope $0$ and comes down to $0$ (1).
- **Third step.** Fill the middle with height $m$, put $0$ outside, and let the radius grow with speed $c'$ (2). If the reaction near $0$ is strong enough, use the simpler cosine piece (3).
- **Fourth step (above).** Use travelling waves or exponentials as supersolutions (4).
- **Fifth step.** Arrange the order at the initial time or at some later time and apply (c).
- **Where it fails.** If the initial value is not wide and high enough to lie above the subsolution, the lower bound cannot start. In dimension two or more the function in (2) may fail to be a subsolution when the flat middle is too small.

The following hold. In (1) and (2), $f$ is monostable, or bistable with $F(1) = \int_0^1 f > 0$, or of ignition type; $c^* > 0$ is the minimal speed in the monostable case and the unique speed otherwise.

1. (**A piece that reaches $0$**) Let $0 \le c < c^*$. There is $m_c \in (0, 1)$, depending only on $f$ and $c$, such that $f > 0$ on $[m_c, 1)$ and the following holds. If $m_c < m < 1$, there are exactly one $\ell > 0$ and exactly one twice continuously differentiable $q : [0, \ell] \to [0, m]$ with $q'' + cq' + f(q) = 0$, $q(0) = m$, $q'(0) = 0$, $q(\ell) = 0$ and $q'(z) < 0$ for $0 < z \le \ell$.
2. (**An expanding subsolution**) Let $c \ge 0$, let $m, \ell, q$ satisfy the conditions in the last sentence of (1), and let $0 < m < 1$, $f(m) > 0$. Let $0 \le c' \le c$, $R_0 \ge 0$ and $(c - c')R_0 \ge n - 1$. Put $R(t) = R_0 + c't$ and let $v(x, t)$ be $m$ for $\lVert x \rVert \le R(t)$, $q(\lVert x \rVert - R(t))$ for $R(t) < \lVert x \rVert < R(t) + \ell$, and $0$ for $\lVert x \rVert \ge R(t) + \ell$. Then $v$ is a subsolution on $\mathbb{R}^n \times (0, T]$ for every $T > 0$. Hence if $y \in \mathbb{R}^n$ and $u_0(x) \ge v(x - y, 0)$ for all $x$, the solution satisfies $u(x, t) \ge v(x - y, t)$ for all $t \ge 0$. For $n = 1$ one may take $c' = c$ and $R_0 = 0$.
3. (**A small seed**) Let $f'(0) > 0$, let $\ell, \eta > 0$ satisfy $n\pi^2/\ell^2 + \eta < f'(0)$, and let $e(x) = \prod_{j=1}^{n}\cos(\pi x_j/\ell)$ if $|x_j| < \ell/2$ for all $j$, and $e(x) = 0$ otherwise. There is $\varepsilon_0 \in (0, 1)$ with $f(s) \ge (n\pi^2/\ell^2 + \eta)s$ for $0 \le s \le \varepsilon_0$, and for every such $\varepsilon_0$:
   - (i) if $0 < \varepsilon \le \varepsilon_0$, then $\varepsilon e$ is a stationary subsolution on $\mathbb{R}^n$;
   - (ii) if $0 < \varepsilon \le \varepsilon_0$, $y \in \mathbb{R}^n$ and $u_0(x) \ge \varepsilon e(x - y)$ for all $x$, then at time $T = \frac1\eta\ln\frac{\varepsilon_0}{\varepsilon}$ we have $u(x, T) \ge \varepsilon_0e(x - y)$ for all $x$.
4. (**Functions that block from above**) Let $e_0 \in \mathbb{R}^n$, $\lVert e_0 \rVert = 1$, and let $u$ be the solution with initial value $u_0$.
   - (i) If $\varphi$ is a travelling wave of $f$ with speed $c_0$ (any real number), $s \in \mathbb{R}$, and $u_0(x) \le \varphi(x \cdot e_0 - s)$ for all $x$, then $u(x, t) \le \varphi(x \cdot e_0 - c_0t - s)$ for all $t \ge 0$.
   - (ii) Let $r > 0$ and $f(s) \le rs$ on $[0, 1]$ (for the KPP type, $r = f'(0)$ is allowed). If $\lambda, K > 0$ and $u_0(x) \le Ke^{-\lambda x \cdot e_0}$ for all $x$, then $u(x, t) \le \min\{1, Ke^{-\lambda(x \cdot e_0 - (\lambda + r/\lambda)t)}\}$ for all $t \ge 0$.
:::

## 직관

모래를 쌓아 만든 낮은 언덕을 생각합시다. 진짜 해가 그 언덕보다 높은 곳에서 출발했고, 언덕이 방정식이 허락하는 것보다 느리게 자란다면, 해는 언덕 밑으로 내려갈 수 없습니다. 아랫해가 이 언덕입니다. 언덕의 식은 마음대로 만들 수 있으므로, 해의 식을 몰라도 해가 어디까지 왔는지 말할 수 있습니다.

좋은 언덕은 진행파에서 나옵니다. 진행파는 $0$에 닿지 않고 꼬리를 끝없이 늘어뜨립니다. 빠르기를 조금 줄이면 높은 쪽에서 내려오는 곡선은 $0$에 도착했을 때 기울기가 남아 있어 $0$을 뚫고 지나갑니다. 뚫린 자리에서 잘라 내고 밖을 $0$으로 두면 유한한 폭의 경사가 생깁니다. 위쪽은 $1$에서 시작할 수 없으므로 $1$보다 조금 낮은 $m$에서 평평하게 출발합니다.

공 모양으로 퍼질 때는 경사가 굽어 있어 확산이 조금 더 많이 빼앗아 갑니다. 그 손해가 반지름 $r$에서 기울기의 $\frac{n - 1}{r}$배입니다. 그래서 반지름이 충분히 클 때 시작하고, 조각의 빠르기 $c$보다 조금 느린 $c'$으로 넓힙니다.

(3)의 코사인 조각은 높이가 아무리 낮아도 됩니다. $0$ 가까이에서 늘어나는 비율이 그 폭에서 확산으로 잃는 비율보다 크면 조각 전체가 지수함수로 자랍니다.

위쪽은 더 쉽습니다. 진행파 자신이 해이므로, 처음에 그 밑에 있던 것은 끝까지 밑에 있습니다.

## 왜 올바른가

:::idea
느린 빠르기에서는 $1$에서 끝나는 기울기 $Q_c$가 $0$에서도 양수이다. 꼭대기가 $1$에 가까운 해의 기울기는 $Q_c$에 가까우므로 역시 $0$까지 양수로 남는다. 이어 붙인 자리에서는 위에서 닿는 함수의 미분계수만 살피면 된다.
:::

:::hint
$D = Q_c - p$의 방정식은 $D' = \dfrac{f}{pQ_c}D$입니다. $f \ge 0$인 높은 쪽에서는 왼쪽으로 가며 $D$가 커지지 않고, 낮은 쪽에서는 커지더라도 정해진 배수를 넘지 않습니다.
:::

:::hint
안쪽 경계에서 $v$에 위에서 닿는 함수는, $q$를 $z < 0$으로 조금 늘여 만든 매끄러운 함수에도 위에서 닿습니다.
:::

:::proof
$s < 0$이거나 $s > 1$이면 $\hat f(s) = 0$, $0 \le s \le 1$이면 $\hat f(s) = f(s)$라 하자. $f(0) = f(1) = 0$이므로 [[spatially-homogeneous-solutions|자리에 관계없는 해]]의 (6)에 의해 $\hat f$는 립시츠이다. $|f(s)| \le Ls$는 평균값 정리에서 나온다.

**(가).** $\hat f$에 대한 처음 값이 $u_0$인 [[maximal-solutions-of-reaction-diffusion-equations|최대 해]]를 $u$, 최대 존재 시각을 $T^*$라 하자. $0 < T < T^*$이면 $u$는 $[0, T]$에서 적분방정식의 해이므로 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움]]의 (1)의 (i)에 의해 유계인 고전적 해이고, 자리에 관계없는 해의 (6)에 의해 값이 $[0, 1]$에 든다. 따라서 최대 존재 시각의 (2)에 의해 $T^* = \infty$이다. $[0, 1]$에서 $\hat f = f$이므로 $u$는 구하는 해이다. 거꾸로 위의 뜻의 해는 $\hat f$에 대한 유계인 고전적 해이므로 해의 매끄러움의 (1)의 (ii)에 의해 모든 $[0, T]$에서 적분방정식의 해이고, [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 (2)에 의해 하나뿐이다.

**(나).** 방정식의 계수가 $x$와 $t$에 따르지 않으므로 정의에서 바로 나온다.

**(다).** $u$의 값은 $[0, 1]$에 들므로 $u$는 그 $g$에 대한 방정식의 고전적 해이고, 아랫해이면서 윗해이다. $G = \mathbb{R}^n \times (0, T]$로 두면 $\Gamma_G = \mathbb{R}^n \times \{0\}$이고 $u$와 $v$는 유계이므로 [[comparison-on-space-time-regions|비교 원리]]의 (5)를 쓴다. 처음 값이 $u_0 \le v_0$인 두 해에는 $v$의 자리에 처음 값이 $u_0$인 해를 놓는다.

**(1).** 단안정형이면 $b = \tfrac12$, 나머지이면 $b$를 문턱 $a$라 하자. $(b, 1)$에서 $f > 0$이다. 단안정형이면 가장 느린 빠르기의 (7), 나머지이면 하나뿐인 빠르기의 (5)에 의해, $(0, 1)$에서 양수이고 $Q_c' = c - f/Q_c$이며 $Q_c(1-) = 0$, $Q_c(0+) > 0$인 함수 $Q_c$가 있다. [[slope-equation-of-a-travelling-wave|진행파의 기울기 방정식]]의 (3)의 것이다. $Q_c$는 유계이다. $\mu = \inf_{(0, b]}Q_c$라 하면 $Q_c$가 연속이고 $Q_c(0+) > 0$이므로 $\mu > 0$이다. $N = 2L/\mu^2$으로 두고, $m_c \in (b, 1)$을
$$
Q_c(u) \le \frac\mu4e^{-N} \quad (m_c \le u < 1)
$$
이게 잡는다. $m_c > b$이므로 $[m_c, 1)$에서 $f > 0$이다.

$m_c < m < 1$이라 하고, $q$를 $q'' + cq' + f(q) = 0$, $q(0) = m$, $q'(0) = 0$의 최대 해라 하자. $q''(0) = -f(m) < 0$이므로 작은 $z > 0$에서 $q' < 0$이다. $q$가 $[0, z_1]$에서 정해지고 $(0, z_1]$에서 $q' < 0$이며 $[0, z_1)$에서 $q > 0$인 $z_1 > 0$ 전체의 상한을 $Z \in (0, \infty]$라 하자. $(0, Z)$에서 $q$는 순감소하고 그 값은 $(0, m)$에 든다. 그 값 전체인 구간 $I$에서 $p(u) = -q'(q^{-1}(u))$로 두면 $p > 0$이고, $q'' = -cq' - f(q)$와 [[derivative-of-inverse-function|역함수의 미분]]에 의해 $p' = c - f/p$이며 $u \to m$일 때 $p(u) \to 0$이다.

*$Q_c$와의 차.* $D = Q_c - p$는 $I$에서
$$
D' = \frac{f}{p\,Q_c}\,D
$$
를 만족한다. 이것은 연속인 계수를 가진 일차 방정식이고 $u \to m$일 때 $D \to Q_c(m) > 0$이므로 $D$는 $0$이 되지 않고 $I$에서 $D > 0$이다. 곧 $0 < p < Q_c$이다. $u \in I$, $u \ge b$이면 $[u, m)$에서 $f \ge 0$이므로 $D' \ge 0$이고
$$
D(u) \le Q_c(m) \le \frac\mu4e^{-N}
$$
이다. 다음으로 $u \in I$, $u \le b$이면 $p(u) > \mu/2$임을 보이자. $b$가 $I$에 들면 $p(b) \ge \mu - \mu/4$이다. 어떤 $u \in I$, $u < b$에서 $p(u) \le \mu/2$라면 $p(u_1) = \mu/2$인 가장 큰 $u_1 < b$가 있고, $[u_1, b]$에서 $p \ge \mu/2$, $Q_c \ge \mu$, $|f| \le L$이므로 $|D'| \le ND$이다. 따라서 $D(u_1) \le D(b)e^N \le \mu/4$이고 $p(u_1) \ge \mu - \mu/4$가 되어 모순이다.

*$Z < \infty$이면.* $(0, Z)$에서 $q$의 값은 $[0, m]$에, $q'$의 값은 $[-\sup Q_c, 0]$에 들므로 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다는 정리]]에 의해 $q$는 $Z$를 넘어서까지 정해지고, $Z$의 정의에 의해 $q(Z) = 0$이거나 $q'(Z) = 0$이다. $u_1 = q(Z)$라 하자. $u_1 > b$이고 $q'(Z) = 0$이면 $q''(Z) = -f(u_1) < 0$이므로 $Z$ 바로 앞에서 $q' > 0$이 되어 모순이다. $u_1 \le b$이면 $u \to u_1$일 때 $p(u)$의 극한은 $\mu/2$ 이상이다. $u_1 < b$이면 방금 보인 것에서, $u_1 = b$이면 $u > b$에서 $p(u) \ge Q_c(u) - \mu/4$라는 것에서 나온다. 그러므로 $q'(Z) \le -\mu/2 < 0$이다. 따라서 $q(Z) = 0$이고 $q'(Z) < 0$이다.

*$Z = \infty$일 수는 없다.* $Z = \infty$라면 $q$는 $[0, \infty)$에서 감소하여 어떤 $q_\infty \in [0, m)$으로 수렴한다. $q_\infty > b$이면 $\kappa = \min_{[q_\infty, m]}f > 0$이고 $(e^{cz}q')' = -e^{cz}f(q) \le -\kappa e^{cz}$이므로 $z \ge 1$에서
$$
\begin{aligned}
q'(z) &\le -\kappa\int_0^ze^{-c(z - s)}\,ds \\
&\le -\kappa\int_0^1e^{-cs}\,ds < 0
\end{aligned}
$$
이다. 그러면 $q$가 아래로 유계일 수 없다. $q_\infty \le b$이면 큰 $z$에서 $q(z) \le b$이거나, $q_\infty = b$이고 모든 $z$에서 $q(z) > b$이다. 앞의 경우에는 $q'(z) < -\mu/2$이고, 뒤의 경우에는 $p(u) \ge Q_c(u) - \mu/4$에 의해 큰 $z$에서 $q'(z) \le -\mu/2$이다. 어느 쪽이든 $q$가 아래로 유계일 수 없다.

$\ell = Z$로 두면 $q$는 구하는 함수이다. $q$는 초깃값 문제의 해이므로 [[uniqueness-on-an-interval|해의 유일성]]에 의해 하나뿐이고, $\ell$은 $q$가 처음으로 $0$이 되는 점이므로 하나뿐이다.

**(2).** $r = \lVert x \rVert$로 쓴다. $G = \mathbb{R}^n \times (0, T]$, $G' = \{(x, t) \in G : r < R(t) + \ell\}$이라 하자. $v$는 연속이고 값이 $[0, m]$에 든다. $v$가 $G'$에서 아랫해임을 보이면 충분하다. 그러면 $G'$에서 $v > 0$이고 $G'$ 밖으로 다가갈 때 $v \to 0$이며 $f(0) = 0$이므로, 비교 원리의 항목의 (3)에서 $c$의 자리에 $0$을 놓아 $v$가 $G$에서 아랫해임을 얻는다.

*$r > R(t)$인 점.* $r > 0$이고 그 둘레에서 $v$는 $C^{2,1}$에 들며, $z = r - R(t)$에서
$$
\begin{aligned}
&\operatorname{lap} v + f(v) - \partial_tv \\
&\ = q'' + \frac{n - 1}{r}q' + f(q) + c'q' \\
&\ = \Bigl(\frac{n - 1}{r} - (c - c')\Bigr)q'(z)
\end{aligned}
$$
이다. $n = 1$이면 괄호 안은 $-(c - c') \le 0$이다. $n \ge 2$이면 $(c - c')R_0 \ge n - 1 > 0$에서 $R_0 > 0$이고 $r > R_0$이므로 괄호 안은 $0$보다 작다. $q' < 0$이므로 전체는 $0$ 이상이고, 비교 원리의 항목의 (1)에 의해 아랫해의 조건이 성립한다.

*$r \le R(t)$인 점.* $P = (x_0, t_0)$이 그런 점이고 $\psi$가 $P$에서 과거 쪽으로 $v$에 위에서 닿는다고 하자. $P$의 둘레에서 $C^{2,1}$인 함수 $V$를 다음과 같이 잡는다. 그 둘레에서 $V \le v$이고 $V(P) = m$이며, $P$에서 $\partial_tV = 0$, $\operatorname{lap} V \ge -f(m)$이다.
- $\lVert x_0 \rVert < R(t_0)$이면 $V = m$으로 둔다.
- $\lVert x_0 \rVert = R(t_0) > 0$이면 $q$를 방정식의 해로서 $z < 0$으로 조금 늘인 것을 $\bar q$라 하고 $V(x, t) = \bar q(r - R(t))$로 둔다. $\bar q'(0) = 0$, $\bar q''(0) = -f(m) < 0$이므로 작은 $z < 0$에서 $\bar q(z) \le m$이고 $V \le v$이다. $P$에서 $\partial_tV = -c'\bar q'(0) = 0$이고 $\operatorname{lap} V = \bar q''(0) + \frac{n - 1}{r}\bar q'(0) = -f(m)$이다.
- $\lVert x_0 \rVert = R(t_0) = 0$이면 $R_0 = 0$이므로 $n = 1$이고, $t_0 > 0$이므로 $c' = 0$이다. 이때 $v(x, t) = q(|x|)$이고 $q'(0) = 0$이므로 $v$는 $0$의 둘레에서 두 번 연속미분가능하고 $v''(0) = -f(m)$이다. $V = v$로 둔다.

어느 경우에나 $\psi - V$는 $P$의 작은 과거 쪽 원기둥에서 $0$ 이상이고 $P$에서 $0$이다. 그래서 $P$에서 $\partial_t(\psi - V) \le 0$이고, [[interior-extremum|극값에서 미분계수는 0 이라는 정리]]와 [[second-derivative-test|이계도함수 판정법]]에 의해 좌표마다의 이계 미분계수가 $0$ 이상이므로 $\operatorname{lap}(\psi - V) \ge 0$이다. 따라서
$$
\partial_t\psi \le 0 \le \operatorname{lap}\psi + f(m)
$$
이고 아랫해의 조건이 성립한다.

(나)와 (다)에 의해 $v(x - y, t)$와 해를 견주면 마지막 말이 나온다. $n = 1$이면 $c' = c$, $R_0 = 0$은 가정을 만족한다.

**(3).** $\nu = n\pi^2/\ell^2$이라 하자. $s \to 0+$일 때 $f(s)/s \to f'(0) > \nu + \eta$이므로 $\varepsilon_0$이 있다. $E = \{x : \text{모든 } j\text{에서 } |x_j| < \ell/2\}$에서 $e > 0$이고 $\operatorname{lap} e = -\nu e$이며, $e$는 $\mathbb{R}^n$에서 연속이고 $0 \le e \le 1$이다.

(ii)부터 보인다. $\varepsilon = \varepsilon_0$이면 (i)과 (다)에서 나오고 $T = 0$이면 가정 그대로이므로 $\varepsilon < \varepsilon_0$이라 하자. $z(x, t) = \varepsilon e^{\eta t}e(x)$로 두면 $0 \le t \le T$에서 $0 \le z \le \varepsilon_0$이다. $E \times (0, T]$에서
$$
\begin{aligned}
&\operatorname{lap} z + f(z) - \partial_tz \\
&\ \ge (-\nu + \nu + \eta - \eta)z = 0
\end{aligned}
$$
이므로 $z$는 그곳에서 고전적인 아랫해이다. 밖에서는 $0$이고 경계로 가면 $z \to 0$이므로 비교 원리의 항목의 (3)에 의해 $z$는 $\mathbb{R}^n \times (0, T]$에서 아랫해이다. (나)와 (다)에 의해 $u(x, T) \ge z(x - y, T) = \varepsilon_0e(x - y)$이다.

(i)은 같은 계산에서 $\eta$가 드는 지수함수를 빼면 된다. $E$에서 $\operatorname{lap}(\varepsilon e) + f(\varepsilon e) \ge \eta\varepsilon e \ge 0$이고, 같은 방법으로 $0$과 잇는다.

**(4).** (i) 진행파의 (6)에 의해 $\varphi(x \cdot e_0 - c_0t - s)$는 고전적 해이고 값이 $(0, 1)$에 든다. (다)를 쓴다.

(ii) $z(x, t) = Ke^{-\lambda(x \cdot e_0 - (\lambda + r/\lambda)t)}$은 $\partial_tz = (\lambda^2 + r)z$, $\operatorname{lap} z = \lambda^2z$를 만족한다. $z > 0$이고 $\hat f(z) \le rz$이므로 $\partial_tz = \operatorname{lap} z + rz \ge \operatorname{lap} z + \hat f(z)$이고 $z$는 $\hat f$에 대한 고전적인 윗해이다. 상수 $1$은 해이므로 비교 원리의 항목의 (2)에 의해 $\min(1, z)$는 윗해이고, 유계이며 처음에 $u_0$ 이상이다. (다)를 쓴다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 로지스틱형의 넓어지는 언덕]
$n = 1$이고 $f(s) = s(1 - s)$이면 $c^* = 2$입니다. $c = 1$, $m = \frac12$로 $q'' + q' + q(1 - q) = 0$을 수치로 풀면 $\ell \approx 3.50$에서 $q = 0$이 되고 그때의 기울기는 약 $-0.092$입니다. $f(\frac12) = \frac14 > 0$이므로 (2)를 $c' = c = 1$, $R_0 = 0$으로 쓸 수 있습니다.

결론은 이렇습니다. 처음에 $u_0(x) \ge q(|x|)$이면 모든 $t$에서 $|x| \le t$인 곳의 $u$는 $\frac12$ 이상입니다. 높이가 $\frac12$이고 반폭이 $3.5$인 작은 언덕 하나로 빠르기 $1$의 퍼짐을 보장합니다. $c$를 $2$에 가깝게 잡으면 더 빠른 퍼짐을 얻지만 조각이 길어집니다. $c = 1.5$이면 $\ell \approx 5.61$입니다.
:::

:::example[멈추어 있는 언덕의 폭과 기울기]
$f(s) = s(1 - s)(s - \frac14)$, $n = 1$이고 $c = c' = 0$이라 합시다. $q'' + f(q) = 0$에 $q'$을 곱해 적분하면 $q'(z)^2 = 2(F(m) - F(q(z)))$입니다. $m = 0.8$이면 $F(0.8) \approx 0.0309$이고, $0 \le s < 0.8$에서 $F(s) < F(0.8)$이므로 $q$는 $0$까지 내려옵니다. 도착할 때의 기울기는 $-\sqrt{2F(0.8)} \approx -0.249$이고 수치로 얻은 폭은 $\ell \approx 4.57$입니다.

따라서 처음 값이 $q(|x|)$ 이상이면 해는 언제까지나 $q(|x|)$ 이상입니다. 문턱 $\frac14$이 있는 반응항에서도 이만큼 넓고 높은 것은 사라지지 않습니다.
:::

:::counterexample[진행파가 있는 빠르기에서는 조각이 0에 닿지 않는다]
$f$가 단안정형이고 $c \ge c^*$이면 (1)의 $q$는 없습니다. 있다면 그 기울기 $p$는 증명에서처럼 $0 < p < Q_c$입니다. $c \ge c^*$이면 $Q_c(0+) = 0$이므로 $p(0+) = 0$, 곧 $q'(\ell) = 0$입니다. 그런데 $q(\ell) = q'(\ell) = 0$인 해는 상수 $0$뿐입니다. (1)의 $c < c^*$는 뺄 수 없습니다.
:::

:::counterexample[3차원에서 가운데가 작은 언덕]
$n = 3$, $c - c' = 0.1$인데 $R_0 = 1$로 잡으면, 처음 무렵에 경사가 시작하는 곳 가까이에서 $\frac{n - 1}{r} - (c - c') \approx 2 - 0.1 > 0$입니다. $q' < 0$이므로 증명의 식이 음수가 되고, $v$는 그 점에서 아랫해의 부등식을 어깁니다. 이 $c$와 $c'$에서는 $R_0 \ge 20$이어야 합니다.
:::

## 확인 질문

:::check[n = 2이고 c = 1.5인 조각을 c′ = 1로 넓히려면 평평한 가운데의 반지름을 얼마 이상으로 잡으면 되는가?]
$(c - c')R_0 \ge n - 1$은 $0.5R_0 \ge 1$이므로 $R_0 \ge 2$입니다.
:::

:::check[f(s) = s(1 − s), n = 1일 때 (3)을 쓸 수 있는 코사인 조각의 폭 ℓ은 얼마보다 커야 하는가?]
$\pi^2/\ell^2 + \eta < 1$인 $\eta > 0$이 있어야 하므로 $\ell > \pi$입니다. 이것은 양 끝을 $0$으로 묶은 구간에서 개체군이 살아남는 임계 길이와 같은 수입니다.
:::
