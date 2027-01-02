---
title: 실수 전체 위의 정상해
title_en: Steady States on the Whole Line
aliases: [정상 혹, 정상해의 분류, 바닥상태, 두 평형을 잇는 정상해, ground state on the line, steady bump, standing wave of a bistable equation]
kind: theorem
field: partial-differential-equations
msc: ["34C37", "35K57", "34C25", "35B08"]
level: grad
summary: "실수 전체에서 −u″ = f(u) 를 만족하고 값이 f 의 정의역 안의 유한한 닫힌구간에 머무르는 상수가 아닌 해는 주기함수, 혹 하나, 두 평형을 잇는 단조함수의 셋뿐이다. 혹과 단조한 이음이 언제 있는지를 정하고, 세제곱 반응항과 거듭제곱 반응항에서 식을 구한다."
proof: full
requires: [reaction-diffusion-equation, types-of-scalar-reaction-terms, newtonian-equation-and-energy, uniqueness-on-an-interval, continuously-differentiable-maps-are-locally-lipschitz, higher-order-equation-as-system, intermediate-value-theorem, extreme-value-theorem, limits-of-monotone-functions, derivative-of-inverse-function, inverse-of-strictly-monotone-function, derivative-limit-theorem, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, time-map-for-steady-states]
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "Section 3, 식 (3.1)–(3.4) (p.9), Proposition 3.1 과 식 (3.5) (p.10)"
    checked: original
    note: "출처는 쌍안정형 등의 반응항에서 실수 전체 위의 혹 모양의 정상해의 존재와 지수적으로 줄어드는 비율을 다룬다. 높이가 θ* 이고 평행이동을 빼면 하나라는 것과 0 에서의 미분계수가 음수일 때의 비율이 (2)의 (i), (ii)에 해당하며, θ* 가 여기의 m₀ 이다. 출처는 높이와 유일성을 다른 문헌에서 가져온다. 해의 분류 (1), 단조한 이음 (3)과 (4), 식 (2)의 (iv)와 (5)의 계산, 모든 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Theorem 13.2 의 증명 뒤 Motivation for the choice of trial function (p.74)"
    checked: original
    note: "출처는 정상해의 방정식을 미분하여 정상해의 도함수가 선형화한 작용소의 값을 0 으로 만든다는 것을 적는다. (6)의 첫 문장과 같은 계산이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J \subseteq \mathbb{R}$는 열린구간, $f : J \to \mathbb{R}$는 연속미분가능한 함수이고 $F : J \to \mathbb{R}$는 $F' = f$인 함수이다. $F$는 상수를 더하는 것만큼 정해지지 않으며, 아래의 조건은 그 상수에 따라 달라지지 않는다. **정상해**란 두 번 미분가능하고
$$
u'' + f(u) = 0 \quad (z \in \mathbb{R})
$$
을 만족하는 $u : \mathbb{R} \to J$이다. 확산계수가 $1$이고 공간이 $\mathbb{R}$인 [[reaction-diffusion-equation|반응확산 방정식]]의 정상해와 같은 것이다. 정상해가 **갇혀 있다**는 것은 $u$의 값이 모두 $J$에 들어 있는 어떤 유한한 닫힌구간에 속한다는 뜻이다.

다음이 성립한다.

1. (**분류**) 상수가 아니고 갇혀 있는 정상해 $u$는 다음 가운데 정확히 하나이다.
   - (i) $u'$이 $0$이 되는 점이 둘 이상이다. 이때 $u$는 주기함수이다.
   - (ii) $u'$이 $0$이 되는 점이 $z_0$ 하나뿐이다. 이때 $u(2z_0 - z) = u(z)$이고, $u$는 $z_0$의 양쪽에서 순단조이며, $z \to \pm\infty$일 때 같은 극한 $s_\infty$로 간다. $m = u(z_0)$으로 두면 $f(s_\infty) = 0$, $F(s_\infty) = F(m)$이고, $s_\infty$와 $m$ 사이의 모든 $s$에서 $F(s) < F(m)$이다. 이런 $u$를 **혹**(bump)이라 한다.
   - (iii) $u'$이 $0$이 되지 않는다. 이때 $u$는 순단조이고 $z \to -\infty$, $z \to \infty$일 때의 극한 $s_-$, $s_+$는 서로 다르며, $f(s_-) = f(s_+) = 0$, $F(s_-) = F(s_+)$이고, 둘 사이의 모든 $s$에서 $F(s) < F(s_-)$이다.
2. (**$0$으로 가는 혹**) $0 \in J$, $f(0) = 0$, $f'(0) < 0$이라 하고 $F(0) = 0$인 $F$를 쓰며 $\nu = \sqrt{-f'(0)}$으로 둔다.
   - (i) $m_0 \in J$, $m_0 > 0$이고 $(0, m_0)$에서 $F < 0$, $F(m_0) = 0$, $f(m_0) > 0$이라 하자. $B(0) = m_0$이고 $[0, \infty)$에서 순감소하며 $z \to \pm\infty$일 때 $0$으로 가는 우함수인 정상해 $B$가 정확히 하나 있다. $B > 0$이고, $z \to \infty$일 때 $B'(z)/B(z) \to -\nu$이며, $0 < \eta < \nu$인 $\eta$마다 $C > 0$이 있어 모든 $z$에서 $B(z) \le Ce^{-\eta|z|}$이다.
   - (ii) (i)의 가정에서, 양수이고 $z \to \pm\infty$일 때 $0$으로 가는 정상해는 모두 $B(z - z_0)$($z_0 \in \mathbb{R}$)의 꼴이다.
   - (iii) $[0, 1] \subseteq J$이고 $0 < a < 1$이며 $f(a) = f(1) = 0$, $(0, a)$에서 $f < 0$, $(a, 1)$에서 $f > 0$이라 하자. 양수이고 $[0, 1]$에서 값을 가지며 $z \to \pm\infty$일 때 $0$으로 가는 정상해가 있는 것은 정확히 $F(1) > 0$일 때이다.
   - (iv) $f(s) = s(1 - s)(s - a)$, $0 < a < \frac{1}{2}$이면 $D = (1 - 2a)(2 - a)$로 두어
     $$
     \begin{aligned}
     \frac{3a}{B(z)} &= 1 + a \\
     &\quad + \sqrt{\tfrac{D}{2}}\cosh(\sqrt{a}\,z), \\
     m_0 &= \frac{2(1 + a) - \sqrt{2D}}{3}
     \end{aligned}
     $$
     이다.
3. (**두 평형을 잇는 정상해**) $s_1 < s_2$가 $J$의 점이고 $f(s_1) = f(s_2) = 0$, $F(s_1) = F(s_2)$이며 $(s_1, s_2)$에서 $F < F(s_1)$이라 하자. $z \to -\infty$일 때 $s_1$로, $z \to \infty$일 때 $s_2$로 가는 정상해가 있고, 그 모두가 하나를 평행이동한 것이며 순증가한다. 거꾸로 $s_2$에서 $s_1$로 가는 정상해는 이것들을 좌우로 뒤집은 것이다. $f(s) = s(1 - s)(s - \frac{1}{2})$이면 $U(z) = (1 + e^{z/\sqrt{2}})^{-1}$이 $1$에서 $0$으로 가고, $f(s) = s - s^3$이면 $\tanh(z/\sqrt{2})$가 $-1$에서 $1$로 간다.
4. (**이을 수 없는 경우**) $s_-, s_+ \in J$이고 $F(s_-) \ne F(s_+)$이면 $z \to -\infty$일 때 $s_-$로, $z \to \infty$일 때 $s_+$로 가는 정상해는 없다.
5. (**거듭제곱**) $p > 1$이 실수이고 $f(s) = -s + |s|^{p-1}s$이면 (2)의 (i)의 가정이 성립하고
   $$
   B(z)^{p-1} = \frac{p + 1}{2(\cosh(\frac{p - 1}{2}z))^2}
   $$
   이다.
6. (**미분한 방정식**) $u$가 정상해이면 $w = u'$은 두 번 미분가능하고 $w'' + f'(u)w = 0$을 만족한다. $u = B$가 (2)의 혹이면 $w$는 $z = 0$에서만 $0$이 되고 거기서 부호가 바뀐다. $u$가 (3)의 정상해이면 $w$는 $0$이 되지 않는다.
:::

:::english
Let $J \subseteq \mathbb{R}$ be an open interval, let $f : J \to \mathbb{R}$ be continuously differentiable and let $F : J \to \mathbb{R}$ satisfy $F' = f$. The function $F$ is determined up to an additive constant, and the conditions below do not depend on it. A **steady state** is a twice differentiable $u : \mathbb{R} \to J$ with $u'' + f(u) = 0$ on $\mathbb{R}$. It is called **confined** if all its values lie in some bounded closed interval contained in $J$.

The following hold.

1. (**Classification**) A nonconstant confined steady state $u$ is exactly one of the following.
   - (i) $u'$ has at least two zeros. Then $u$ is periodic.
   - (ii) $u'$ has exactly one zero $z_0$. Then $u(2z_0 - z) = u(z)$, $u$ is strictly monotone on each side of $z_0$, and it tends to the same limit $s_\infty$ as $z \to \pm\infty$. With $m = u(z_0)$ one has $f(s_\infty) = 0$, $F(s_\infty) = F(m)$, and $F(s) < F(m)$ for all $s$ between $s_\infty$ and $m$. Such a $u$ is called a **bump**.
   - (iii) $u'$ has no zero. Then $u$ is strictly monotone, its limits $s_-$, $s_+$ as $z \to -\infty$, $z \to \infty$ are different, $f(s_-) = f(s_+) = 0$, $F(s_-) = F(s_+)$, and $F(s) < F(s_-)$ for all $s$ between them.
2. (**Bumps tending to $0$**) Let $0 \in J$, $f(0) = 0$, $f'(0) < 0$; use the $F$ with $F(0) = 0$ and put $\nu = \sqrt{-f'(0)}$.
   - (i) Let $m_0 \in J$, $m_0 > 0$, $F < 0$ on $(0, m_0)$, $F(m_0) = 0$ and $f(m_0) > 0$. There is exactly one even steady state $B$ with $B(0) = m_0$ that is strictly decreasing on $[0, \infty)$ and tends to $0$ as $z \to \pm\infty$. It satisfies $B > 0$, $B'(z)/B(z) \to -\nu$ as $z \to \infty$, and for each $0 < \eta < \nu$ there is $C > 0$ with $B(z) \le Ce^{-\eta|z|}$ for all $z$.
   - (ii) Under the assumptions of (i), every positive steady state tending to $0$ as $z \to \pm\infty$ has the form $B(z - z_0)$ with $z_0 \in \mathbb{R}$.
   - (iii) Let $[0, 1] \subseteq J$, $0 < a < 1$, $f(a) = f(1) = 0$, $f < 0$ on $(0, a)$ and $f > 0$ on $(a, 1)$. A positive steady state with values in $[0, 1]$ tending to $0$ as $z \to \pm\infty$ exists exactly when $F(1) > 0$.
   - (iv) If $f(s) = s(1 - s)(s - a)$ with $0 < a < \frac{1}{2}$ and $D = (1 - 2a)(2 - a)$, then $B(z) = 3\sqrt{2}\,a\,/\bigl(\sqrt{2}(1 + a) + \sqrt{D}\cosh(\sqrt{a}\,z)\bigr)$ and $m_0 = \bigl(2(1 + a) - \sqrt{2D}\bigr)/3$.
3. (**Steady states joining two equilibria**) Let $s_1 < s_2$ be points of $J$ with $f(s_1) = f(s_2) = 0$, $F(s_1) = F(s_2)$ and $F < F(s_1)$ on $(s_1, s_2)$. There is a steady state tending to $s_1$ as $z \to -\infty$ and to $s_2$ as $z \to \infty$; all of them are translates of one another and are strictly increasing. The steady states going from $s_2$ to $s_1$ are their reflections. For $f(s) = s(1 - s)(s - \frac{1}{2})$ the function $U(z) = (1 + e^{z/\sqrt{2}})^{-1}$ goes from $1$ to $0$, and for $f(s) = s - s^3$ the function $\tanh(z/\sqrt{2})$ goes from $-1$ to $1$.
4. (**When no connection exists**) If $s_-, s_+ \in J$ and $F(s_-) \ne F(s_+)$, there is no steady state tending to $s_-$ as $z \to -\infty$ and to $s_+$ as $z \to \infty$.
5. (**Powers**) If $p > 1$ is real and $f(s) = -s + |s|^{p-1}s$, the assumptions of (2)(i) hold and $B(z) = \bigl(\frac{p+1}{2}\bigr)^{1/(p-1)}\bigl(\cosh\frac{(p-1)z}{2}\bigr)^{-2/(p-1)}$.
6. (**The differentiated equation**) If $u$ is a steady state, then $w = u'$ is twice differentiable and $w'' + f'(u)w = 0$. If $u = B$ is the bump of (2), then $w$ vanishes only at $z = 0$ and changes sign there. If $u$ is a steady state of (3), then $w$ has no zero.
:::

## 직관

$z$를 시각으로 읽으면 정상해는 높이가 $F$인 지형을 마찰 없이 구르는 구슬의 운동입니다. 구슬이 영원히 정해진 범위 안에 머무르는 방법은 셋뿐입니다. 골짜기에서 왔다 갔다 하거나, 언덕 꼭대기에서 무한히 천천히 떠나 반대쪽 비탈에서 되돌아와 같은 꼭대기에 무한히 천천히 다가가거나, 높이가 꼭 같은 두 꼭대기 사이를 건너갑니다. 차례로 주기함수, 혹, 이음입니다.

꼭대기에 도착하는 데 무한한 시간이 걸리는 까닭은 꼭대기가 평평하기 때문입니다. 거기서 가만히 있는 것도 운동이고, 미분방정식의 해는 한 점에서 갈라지지 않으므로 유한한 시간에 도착할 수 없습니다.

두 꼭대기의 높이가 다르면 건너는 정상해가 없습니다. 낮은 꼭대기에서 떠난 구슬은 높은 꼭대기에 오를 에너지가 없고, 높은 꼭대기에서 떠난 구슬은 낮은 꼭대기를 지나쳐 버립니다. 반응항의 말로는 $F(s_+) - F(s_-) = \int_{s_-}^{s_+} f$가 $0$일 때에만 두 상태가 비긴 채 서 있을 수 있습니다.

혹은 두 상태가 비기지 않을 때에도 있습니다. [[types-of-scalar-reaction-terms|쌍안정형]]에서 $F(1) > 0$이면, 이기는 쪽의 상태가 조금 차지한 자리가 확산으로 잃는 양과 반응으로 얻는 양이 꼭 맞아 그대로 서 있는 모양이 혹입니다. 이 항목은 이런 모양이 작은 흔들림을 견디는지는 다루지 않습니다.

## 증명

:::idea
에너지 $\frac{1}{2}(u')^2 + F(u)$가 상수라는 것과 해의 유일성만 쓴다. $u'$이 $0$이 되는 점에서는 그래프가 좌우로 접히므로, 그런 점의 수로 해가 나뉜다. 존재는 에너지의 식을 $u$에 대해 풀어 적분하고 역함수를 잡아서 얻는다.
:::

:::hint
$u'(z_0) = 0$이면 $u(2z_0 - z)$도 같은 초깃값을 갖는 해이다. 이런 점이 둘이면 어떻게 되는가?
:::

:::hint
$u$가 $z \to \infty$일 때 극한 $s_\infty$를 가지면 $u'$과 $u''$의 극한은 무엇인가? 유계인 함수의 도함수가 $0$이 아닌 극한을 가질 수 있는가?
:::

:::proof
**준비.** $f$가 연속미분가능하므로 한 점에서 값과 미분계수가 같은 두 정상해는 같다([[higher-order-equation-as-system|연립으로 바꾸기]], [[continuously-differentiable-maps-are-locally-lipschitz|국소 립시츠]], [[uniqueness-on-an-interval|구간 전체에서의 유일성]]). 이것을 (유일)이라 하자. $f(c) = 0$이면 상수 $c$는 정상해이므로, 상수가 아닌 정상해 $u$가 $u(z_1) = c$이고 $f(c) = 0$이면 $u'(z_1) \ne 0$이다. [[newtonian-equation-and-energy|에너지의 보존]](그 (1))에 의해 $\frac{1}{2}(u')^2 + F(u)$는 상수이고, 이 값을 $E$로 쓴다.

(극한) $u$가 정상해이고 $z \to \infty$일 때 $u \to s_\infty \in J$라 하자. $(u')^2 \to 2(E - F(s_\infty))$이다. 이 극한이 양수이면 $u'$은 연속이고 큰 $z$에서 $0$이 아니므로 부호가 일정하고 $|u'|$이 양수인 수보다 크게 남아 $u$가 유계가 아니게 된다. 그러므로 $E = F(s_\infty)$이고 $u' \to 0$이다. $u'' \to -f(s_\infty)$이고, 이것이 $0$이 아니면 같은 까닭으로 $u'$이 유계가 아니게 된다. 따라서 $f(s_\infty) = 0$이다. $z \to -\infty$일 때도 같다.

**(1)의 증명.** $u'(z_0) = 0$이면 $u(2z_0 - z)$도 정상해이고 $z_0$에서 값과 미분계수가 $u$와 같으므로 $u(2z_0 - z) = u(z)$이다.

(i) $u'$이 $z_0 < z_1$에서 $0$이면 $u(z + 2(z_1 - z_0)) = u(2z_1 - (2z_0 - z)) = u(2z_0 - z) = u(z)$이므로 주기함수이다.

(ii) $z > z_0$에서 $u'$은 $0$이 되지 않고 연속이므로 부호가 일정하고, $u$는 거기서 순단조이다. 갇혀 있으므로 $z \to \infty$일 때의 극한 $s_\infty$가 있고([[limits-of-monotone-functions|단조함수의 극한]]) 갇혀 있는 닫힌구간에 속하므로 $J$의 점이다. 대칭에 의해 $z \to -\infty$일 때의 극한도 $s_\infty$이다. (극한)에 의해 $f(s_\infty) = 0$이고 $F(s_\infty) = E = F(m)$이다. $s_\infty$와 $m$ 사이의 $s$는 $z > z_0$인 점에서 갖는 값이고 거기서 $u' \ne 0$이므로 $F(s) < E$이다.

(iii) $u$는 순단조이고 (ii)와 같이 두 극한이 $J$에 있으며 서로 다르다. (극한)과 에너지에서 나머지가 나온다.

세 경우는 $u'$의 영점의 수로 나뉘므로 정확히 하나가 성립한다.

**(2)의 (i).** $0 < s < m_0$에서 $F(s) < 0$이고, $s$가 $m_0$에 가까우면 $-F(s) \ge \frac{1}{2}f(m_0)(m_0 - s)$이므로
$$
T(s) = \int_s^{m_0} \frac{d\sigma}{\sqrt{-2F(\sigma)}}
$$
가 $0 < s \le m_0$에서 수렴한다. $F(0) = f(0) = 0$이므로 $s \to 0$일 때 $F(s)/s^2 \to f'(0)/2$이고, $C_1 > 0$이 있어 $(0, m_0/2]$에서 $-2F(\sigma) \le C_1\sigma^2$이므로 $s \to 0$이면 $T(s) \to \infty$이다. $T$는 연속이고 순감소이며 $(0, m_0]$에서 $[0, \infty)$로 가는 전단사이다. 그 역함수를 $B : [0, \infty) \to (0, m_0]$이라 하자. [[time-map-for-steady-states|길이 함수로 정상해 세기]]의 (1)의 (ii)를 보인 것과 같이 $z > 0$에서 $B' = -\sqrt{-2F(B)}$, $B'' = -f(B)$이고, $z \to 0$일 때 $B' \to 0$, $B'' \to -f(m_0)$이므로 [[derivative-limit-theorem|도함수의 한쪽 극한과 미분계수]]에 의해 $B(|z|)$는 $\mathbb{R}$ 위의 정상해이다. 이것을 다시 $B$로 쓴다. 우함수이고 미분가능하면 $B'(0) = 0$이므로 $B(0) = m_0$인 우함수인 정상해는 (유일)에 의해 이것뿐이다.

$z \to \infty$이면 $B \to 0$이므로
$$
\frac{B'}{B} = -\sqrt{\frac{-2F(B)}{B^2}} \to -\nu
$$
이다. $0 < \eta < \nu$이면 $z_1 > 0$이 있어 $z \ge z_1$에서 $B'/B \le -\eta$이고, 곧 $e^{\eta z}B(z)$가 거기서 단조감소한다. $|z| \le z_1$에서는 $B \le m_0$이므로 $C = m_0e^{\eta z_1}$로 충분하다.

**(2)의 (ii).** $u$가 그런 정상해라 하자. $u$는 양수이고 양 끝에서 $0$으로 가므로 최댓값 $m$을 어떤 점 $z_0$에서 가지고, 값이 $[0, m] \subseteq J$에 있어 갇혀 있다. 양수이면서 $0$으로 가므로 상수도 주기함수도 아니고, 두 극한이 같으므로 (1)에 의해 혹이다. $s_\infty = 0$이므로 $F(m) = 0$이고 $(0, m)$에서 $F < 0$이다. $m < m_0$이면 $F(m) < 0$이라 모순이고, $m > m_0$이면 $F(m_0) < 0$이어야 하므로 모순이다. 그래서 $m = m_0$이고 $u'(z_0) = 0$이므로 (유일)에 의해 $u(z) = B(z - z_0)$이다.

**(2)의 (iii).** $F$는 $[0, a]$에서 순감소하고 $[a, 1]$에서 순증가한다. $F(1) > 0$이면 $F(m_0) = 0$인 $m_0 \in (a, 1)$이 하나 있고([[intermediate-value-theorem|사잇값 정리]]) $(0, m_0)$에서 $F < 0$이며 $f(m_0) > 0$이므로 (i)의 $B$가 있다. 거꾸로 그런 정상해가 있으면 (ii)의 증명과 같이 최댓값 $m \le 1$에서 $F(m) = 0$이다. $F(1) < 0$이면 $(0, 1]$에서 $F < 0$이므로 불가능하다. $F(1) = 0$이면 $m = 1$인데, 최댓점에서 미분계수가 $0$이고 $f(1) = 0$이므로 $u$가 상수 $1$이 되어 모순이다.

**(2)의 (iv).** $F(s) = -\frac{a}{2}s^2 + \frac{1+a}{3}s^3 - \frac{1}{4}s^4$이므로
$$
-2F(s) = s^2\Bigl(a - \frac{2(1 + a)}{3}s + \frac{s^2}{2}\Bigr)
$$
이다. 괄호 안의 두 근은 $\frac{1}{3}(2(1 + a) \pm \sqrt{4(1 + a)^2 - 18a})$이고 $4(1 + a)^2 - 18a = 2D > 0$이다. $F(1) = (1 - 2a)/12 > 0$이므로 (iii)에서 본 것처럼 $F$의 첫째 양의 영점은 $(a, 1)$에 있고, 작은 근 $m_0$이 그것이다.

진술의 식으로 정해지는 함수를 $B_1$이라 하고 $y = 1/B_1 = A_1 + C_1\cosh(\sqrt{a}\,z)$로 쓰면 $A_1 = \frac{1+a}{3a}$, $C_1 = \frac{\sqrt{D}}{3\sqrt{2}\,a}$이고
$$
\begin{aligned}
(y')^2 &= aC_1^2\bigl((\cosh(\sqrt{a}\,z))^2 - 1\bigr) \\
&= a(y - A_1)^2 - aC_1^2 \\
&= ay^2 - \frac{2(1 + a)}{3}y + \frac{1}{2}
\end{aligned}
$$
이다. 마지막 줄에서 $a(A_1^2 - C_1^2) = \frac{2(1 + a)^2 - D}{18a} = \frac{9a}{18a} = \frac{1}{2}$을 썼다. $B_1' = -y'/y^2$이므로 $(B_1')^2 = -2F(B_1)$이고, 미분하면 $B_1'(B_1'' + f(B_1)) = 0$이다. $z \ne 0$이면 $B_1' \ne 0$이므로 $B_1'' + f(B_1) = 0$이고, 연속이므로 $z = 0$에서도 그렇다. $B_1$은 양수이고 우함수이며 $0$으로 가므로 (ii)에 의해 $B_1 = B$이다.

**(3)의 증명.** $c_0 \in (s_1, s_2)$를 하나 잡고 $(s_1, s_2)$에서
$$
T(s) = \int_{c_0}^s \frac{d\sigma}{\sqrt{2(F(s_1) - F(\sigma))}}
$$
로 둔다. $f(s_1) = f(s_2) = 0$이고 $f$가 연속미분가능하므로 $C_2 > 0$이 있어 $i = 1, 2$와 $(s_1, s_2)$의 모든 $\sigma$에서 $F(s_1) - F(\sigma) \le C_2(\sigma - s_i)^2$이다. 그래서 $T$는 양 끝에서 $-\infty$와 $\infty$로 가는 순증가 전단사이고, 역함수 $U : \mathbb{R} \to (s_1, s_2)$는 $U' = \sqrt{2(F(s_1) - F(U))} > 0$, $U'' = -f(U)$를 만족하는 바라던 정상해이다.

$u$가 $s_1$에서 $s_2$로 가는 정상해라 하자. 두 극한이 다르므로 주기함수도 혹도 상수도 아니고, 연속이고 극한이 $J$에 있으므로 갇혀 있다. (1)의 (iii)에 의해 순증가하고 $E = F(s_1)$이다. $u(z_0) = c_0$인 $z_0$에서 $u'(z_0) = \sqrt{2(F(s_1) - F(c_0))} = U'(0)$이므로 (유일)에 의해 $u(z) = U(z - z_0)$이다. $u(-z)$를 생각하면 반대 방향의 것을 얻는다.

$U = (1 + e^{z/\sqrt{2}})^{-1}$이면 $U' = -U(1 - U)/\sqrt{2}$이고
$$
\begin{aligned}
U'' &= -\tfrac{1}{\sqrt{2}}(1 - 2U)U' \\
&= \tfrac{1}{2}U(1 - U)(1 - 2U) = -f(U)
\end{aligned}
$$
이다. $U = \tanh(z/\sqrt{2})$이면 $U' = (1 - U^2)/\sqrt{2}$이고 $U'' = -\sqrt{2}\,UU' = -(U - U^3)$이다.

**(4)의 증명.** 그런 정상해가 있으면 (극한)에 의해 $F(s_-) = E = F(s_+)$이다.

**(5)의 증명.** $F(s) = -\frac{s^2}{2} + \frac{s^{p+1}}{p+1}$($s \ge 0$)이므로 첫째 양의 영점은 $m_0 = (\frac{p+1}{2})^{1/(p-1)}$이고 $(0, m_0)$에서 $F < 0$이며 $f(m_0) = m_0\frac{p-1}{2} > 0$이다. $f'(0) = -1$이다. 진술의 식으로 정해지는 양의 함수를 $B_1$, $b = \frac{p-1}{2}$라 하면 $B_1' = -B_1\tanh(bz)$이고 $(B_1/m_0)^{p-1} = (\cosh(bz))^{-2}$이므로
$$
\begin{aligned}
(B_1')^2 &= B_1^2\bigl(1 - (\cosh(bz))^{-2}\bigr) \\
&= B_1^2 - \frac{2}{p + 1}B_1^{p+1} \\
&= -2F(B_1)
\end{aligned}
$$
이다. 나머지는 (2)의 (iv)와 같다.

**(6)의 증명.** $u'' = -f(u)$의 오른쪽은 미분가능하므로 $u''' = -f'(u)u'$이다. $B$는 $[0, \infty)$에서 순감소하는 우함수이고 상수가 아니며 주기함수가 아니므로 (1)에 의해 $B'$의 영점은 $0$뿐이고, $z < 0$에서 $B' > 0$, $z > 0$에서 $B' < 0$이다. (3)의 정상해는 (1)의 (iii)에 해당한다.
:::

## 예시와 반례

:::example[a = 0.4 인 세제곱 반응항의 혹]
$D = 0.2 \cdot 1.6 = 0.32$이고 $\sqrt{2D} = 0.8$이므로
$$
\begin{gathered}
m_0 = \frac{2.8 - 0.8}{3} = \frac{2}{3}, \\
B(z) = \frac{1.2}{1.4 + 0.4\cosh(\sqrt{0.4}\,z)}
\end{gathered}
$$
입니다. $B(0) = 1.2/1.8 = \frac{2}{3}$이 맞습니다. 높이가 반이 되는 곳은 $\cosh(\sqrt{0.4}\,z) = 5.5$, 곧 $z \approx 3.78$입니다. 멀리서는 $e^{-\sqrt{0.4}\,|z|}$의 비율로 줄어듭니다.

$a$가 $\frac{1}{2}$에 다가가면 혹이 높아지고 넓어집니다. $a = 0.49$이면 높이가 약 $0.911$이고 반이 되는 곳이 $4.77$, $a = 0.4999$이면 높이가 약 $0.992$이고 반이 되는 곳이 $7.80$입니다. 가운데에 $1$에 가까운 평지가 생기고, 그 양쪽의 비탈이 (3)의 이음과 닮아 갑니다. $a = \frac{1}{2}$에서는 혹이 사라지고 이음이 나타납니다.
:::

:::example[제곱 반응항의 혹]
(5)에서 $p = 2$이면 $-u'' = -u + u^2$의 혹은
$$
B(z) = \frac{3}{2}\Bigl(\cosh\frac{z}{2}\Bigr)^{-2}
$$
입니다. $u = 1$도 평형이지만 혹의 높이는 $\frac{3}{2}$으로 $1$을 넘습니다. 그리고 $1$ 둘레에는 주기함수인 정상해가 있습니다. $F$가 $s = 1$에서 가장 낮은 골짜기이므로 $F(1) < E < 0$인 에너지마다 하나씩(평행이동은 빼고) 있고, $E$가 $0$으로 올라가면 주기가 끝없이 길어지며 혹이 됩니다.
:::

:::counterexample[갇혀 있지 않은 정상해]
$J = (0, \infty)$, $f(s) = -s$이면 $u(z) = e^z$은 유계가 아닌 정상해이고, $u'$이 $0$이 되지 않지만 $z \to \infty$일 때의 유한한 극한이 없습니다. $z \to -\infty$일 때의 극한 $0$은 $J$의 점이 아닙니다. 같은 $f$를 $J = \mathbb{R}$에서 보면 $\cosh z$는 $u'$의 영점이 하나인데 혹이 아닙니다. (1)에서 값이 $J$ 안의 유한한 닫힌구간에 머무른다는 가정을 빼면 분류가 성립하지 않습니다.
:::

:::counterexample[로지스틱 반응항에는 0 으로 가는 양의 정상해가 없다]
$f(s) = s(1 - s)$이면 $f'(0) = 1 > 0$입니다. $F(s) = \frac{s^2}{2} - \frac{s^3}{3}$은 $0$의 가까이에서 $F(0)$보다 크므로, $0$은 언덕이 아니라 골짜기의 바닥입니다. 양수이고 양 끝에서 $0$으로 가는 정상해가 있다면 (1)에 의해 $0$과 최댓값 사이에서 $F < F(0)$이어야 하므로 모순입니다. 바닥에 영원히 천천히 다가가는 운동은 없습니다.

$0$과 $1$을 잇는 정상해도 (4)에 의해 없습니다. $F(1) = \frac{1}{6} \ne 0 = F(0)$이기 때문입니다.
:::

## 확인 질문

:::check[f(s) = s(1 − s)(s − 0.7) 에는 0 과 1 사이의 값을 갖는 혹이 있습니까?]
$F(0) = 0$으로 잡으면 $F(1) = (1 - 1.4)/12 < 0$이므로 (2)의 (iii)에 의해 $0$으로 가는 혹은 없습니다. 그러나 $1$로 가는 혹, 곧 가운데가 파인 모양은 있습니다. $v = 1 - u$로 두면 $v'' + v(1 - v)(v - 0.3) = 0$이 되고 $0.3 < \frac{1}{2}$이므로 (2)의 (iv)가 $v$의 혹을 줍니다. $u = 1 - v$가 그것입니다.
:::

:::check[f(s) = sin s 이면 0 과 2π 를 잇는 정상해가 있습니까? π 와 3π 는 어떻습니까?]
$F(s) = -\cos s$입니다. $0$과 $2\pi$에서 $F$는 가장 작은 값 $-1$이므로, 그 사이에서 $F < F(0)$일 수 없고 (1)의 (iii)에 의해 없습니다. $\pi$와 $3\pi$에서는 $F = 1$이 가장 큰 값이고 그 사이에서 $F < 1$이므로 (3)에 의해 있습니다. 진자가 거꾸로 선 자리에서 떠나 한 바퀴를 돌아 다시 거꾸로 선 자리로 다가가는 운동입니다.
:::
