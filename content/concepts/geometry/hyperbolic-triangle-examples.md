---
title: 쌍곡 삼각형의 예
title_en: Hyperbolic Triangles with Prescribed Angles
aliases: [각이 정해진 쌍곡 삼각형, 정삼각형인 쌍곡 삼각형, 각이 π/2 와 π/3 과 π/7 인 쌍곡 삼각형, equilateral hyperbolic triangle, the 2 3 7 triangle, isosceles hyperbolic triangle]
kind: proposition
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "세 변의 길이가 같은 쌍곡 삼각형에서 변의 길이와 각이 서로를 정하고, 변이 길수록 각이 작아짐을 보인다. 꼭지각을 정한 채 두 변을 늘이면 밑각이 줄어든다는 것과, 세 각이 π 를 정수로 나눈 것인 쌍곡 삼각형이 언제 있는지, 그 가운데 각의 결손이 가장 작은 것이 π/2, π/3, π/7 인 것임을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, interval, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-law-of-cosines, hyperbolic-law-of-sines, angle-sum-of-a-hyperbolic-triangle, hyperbolic-triangle-from-sides-or-angles, hyperbolic-right-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, 장 첫머리의 그림, p.91; 13 Geometry of the h-plane, A The angle of parallelism, 13.5 Exercise, p.105; D Hyperbolic triangles, 13.11 AAA congruence condition 앞의 설명, p.108"
    checked: original
    note: "출처의 장 첫머리 그림은 원판을 각이 π/3, π/3, π/4 인 삼각형으로 나눈 것이다. 이 세 각은 (3)의 (p, q, r) = (3, 3, 4) 에 해당한다. 13.5 는 한 변의 길이가 100 인 정삼각형의 각이 10⁻¹⁰ 보다 작다는 것을 보이라는 연습문제이다. 예시 '한 변의 길이가 100인 정삼각형'은 같은 자료를 (1)로 어림한 것이다. 13.11 의 앞은 쌍곡기하에서는 닮은 삼각형이 합동이어야 한다고 적고, 반례 '열 배로 키운 삼각형의 각'과 통한다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Figure 2.7 앞의 설명, p.96"
    checked: original
    note: "출처는 꼭지각 α 와 두 변의 길이 r 를 정한 이등변삼각형의 밑각이 r → 0⁺ 일 때 (π − α)/2 에, r → ∞ 일 때 0 에 다가간다고 적고, 밑각이 연속으로 변한다는 것을 받아들여 0 < β < (π − α)/2 인 밑각을 얻는다. (2)는 변의 길이와 밑각의 관계를 식으로 적어 이것을 증명한다."
  - ref: martelli-geometric-topology
    loc: "2.1.6 The Poincaré disc, Figure 2.4, p.52; 3.3.1 Triangles, p.83–84, Figure 3.7, p.84"
    checked: original
    note: "출처는 안쪽 각이 π 를 세 자연수 a, b, c 로 나눈 것인 삼각형이 1/a + 1/b + 1/c 가 1 보다 작은지, 같은지, 큰지에 따라 H², R², S² 에 놓인다고 적고, 유클리드 평면에서는 (2, 3, 6), (2, 4, 4), (3, 3, 3) 이라고 한다. Figure 3.7 은 (2, 3, 7), (2, 4, 5), (3, 3, 4) 의 타일 깔기를 그린다. (3)의 첫 문장과 겹친다. 앞의 두 세쌍은 각을 π/2, π/3, π/7 과 π/2, π/4, π/5 로 둔 두 예시의 것이고, (2, 3, 6) 은 첫째 확인 질문의 것이다. Figure 2.4 의 타일은 각이 π/2, π/5, π/5 인 삼각형이다."
  - ref: girondo-munoz-triangle-groups
    loc: "2. Preliminaries, p.3; 6.2. The rigid cases, 식 (8), p.12, 식 (12), p.14"
    checked: original
    note: "p.3 은 각이 π/n₁, π/n₂, π/n₃ 인 삼각형이 쌍곡이려면 1/n₁ + 1/n₂ + 1/n₃ < 1 이어야 한다고 적는다. (3)의 첫 문장의 한 방향이다. 식 (8)은 각이 2π/3 인 정칠각형의 외접원의 반지름, 내접원의 반지름, 변의 길이의 반의 쌍곡코사인이고, 차례로 (4)의 a, b, c 의 식과 같다. 식 (12)는 각이 π/2 인 정오각형의 같은 세 값이고, 세 각이 π/2, π/4, π/5 인 삼각형의 세 변의 길이를 준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 삼각형 $PQR$와 그 변의 길이 $a$, $b$, $c$, 각 $\alpha$, $\beta$, $\gamma$는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 각의 결손은 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]], 합동은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 것이다. 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

다음이 성립한다.

1. (**세 변의 길이가 같은 쌍곡 삼각형**) 쌍곡 삼각형에서 $a = b = c$인 것은 정확히 $\alpha = \beta = \gamma$일 때이고, 이때
   $$
   \begin{aligned}
   \cos\alpha &= \frac{\cosh a}{\cosh a + 1}, \\
   2\sin\frac{\alpha}{2}\cosh\frac{a}{2} &= 1
   \end{aligned}
   $$
   이다. 모든 양의 실수 $a$에 대하여 세 변의 길이가 모두 $a$인 쌍곡 삼각형이 있고, $0 < \alpha < \pi/3$인 모든 실수 $\alpha$에 대하여 세 각이 모두 $\alpha$인 쌍곡 삼각형이 있다. 세 각이 모두 $\alpha$이면 $\alpha < \pi/3$이고, $a$가 클수록 $\alpha$는 작다.
2. (**꼭지각을 정하고 변을 늘이기**) $0 < \alpha < \pi$라 하자. 양의 실수 $t$마다 $b = c = t$이고 $P$에서의 각이 $\alpha$인 쌍곡 삼각형이 있고, 그 $Q$와 $R$에서의 각은 같다. 이 값을 $\beta(t)$라 하면
   $$
   \frac{\cos\beta(t)}{\sin\beta(t)} = \cosh t\cdot\frac{\sin\frac{\alpha}{2}}{\cos\frac{\alpha}{2}}
   $$
   이다. $\beta$는 순감소이고, 양의 실수 전체에서 열린구간 $\Bigl(0, \dfrac{\pi - \alpha}{2}\Bigr)$로의 전단사이다.
3. (**$\pi$를 정수로 나눈 각**) $p$, $q$, $r$가 $2$ 이상인 정수일 때, 세 각이 $\dfrac{\pi}{p}$, $\dfrac{\pi}{q}$, $\dfrac{\pi}{r}$인 쌍곡 삼각형이 있는 것은 정확히
   $$
   \frac{1}{p} + \frac{1}{q} + \frac{1}{r} < 1
   $$
   일 때이다. 이때 각의 결손은 $\dfrac{\pi}{42}$ 이상이고, $\dfrac{\pi}{42}$인 것은 정확히 $p$, $q$, $r$가 어떤 순서로 $2$, $3$, $7$일 때이다.
4. ($2$, $3$, $7$) 세 각이 $\alpha = \dfrac{\pi}{2}$, $\beta = \dfrac{\pi}{3}$, $\gamma = \dfrac{\pi}{7}$인 쌍곡 삼각형에서
   $$
   \begin{aligned}
   \cosh a &= \frac{\cos(\pi/7)}{\sqrt{3}\sin(\pi/7)}, \\
   \cosh b &= \frac{1}{2\sin(\pi/7)}, \\
   \cosh c &= \frac{2\cos(\pi/7)}{\sqrt{3}}
   \end{aligned}
   $$
   이다.
:::

:::english
A hyperbolic triangle $PQR$ with side lengths $a$, $b$, $c$ and angles $\alpha$, $\beta$, $\gamma$, the angular defect, congruence, and $\pi$ are those of their entries.

The following hold.

1. (**Hyperbolic triangles with three equal sides**) In a hyperbolic triangle, $a = b = c$ if and only if $\alpha = \beta = \gamma$, and then
   $$
   \begin{aligned}
   \cos\alpha &= \frac{\cosh a}{\cosh a + 1}, \\
   2\sin\frac{\alpha}{2}\cosh\frac{a}{2} &= 1.
   \end{aligned}
   $$
   For every positive real number $a$ there is a hyperbolic triangle whose three sides all have length $a$, and for every real $\alpha$ with $0 < \alpha < \pi/3$ there is a hyperbolic triangle whose three angles are all $\alpha$. If the three angles are all $\alpha$, then $\alpha < \pi/3$, and the larger $a$ is, the smaller $\alpha$ is.
2. (**Fixing the apex angle and lengthening the sides**) Let $0 < \alpha < \pi$. For every positive real $t$ there is a hyperbolic triangle with $b = c = t$ and angle $\alpha$ at $P$, and its angles at $Q$ and $R$ are equal. If $\beta(t)$ denotes their value, then
   $$
   \frac{\cos\beta(t)}{\sin\beta(t)} = \cosh t\cdot\frac{\sin\frac{\alpha}{2}}{\cos\frac{\alpha}{2}}.
   $$
   The function $\beta$ is strictly decreasing and is a bijection from the positive real numbers to the open interval $\Bigl(0, \dfrac{\pi - \alpha}{2}\Bigr)$.
3. (**Angles that are $\pi$ divided by integers**) If $p$, $q$, $r$ are integers greater than or equal to $2$, there is a hyperbolic triangle with angles $\dfrac{\pi}{p}$, $\dfrac{\pi}{q}$, $\dfrac{\pi}{r}$ if and only if
   $$
   \frac{1}{p} + \frac{1}{q} + \frac{1}{r} < 1.
   $$
   In that case the angular defect is at least $\dfrac{\pi}{42}$, and it equals $\dfrac{\pi}{42}$ if and only if $p$, $q$, $r$ are $2$, $3$, $7$ in some order.
4. ($2$, $3$, $7$) In a hyperbolic triangle with angles $\alpha = \dfrac{\pi}{2}$, $\beta = \dfrac{\pi}{3}$, $\gamma = \dfrac{\pi}{7}$,
   $$
   \begin{aligned}
   \cosh a &= \frac{\cos(\pi/7)}{\sqrt{3}\sin(\pi/7)}, \\
   \cosh b &= \frac{1}{2\sin(\pi/7)}, \\
   \cosh c &= \frac{2\cos(\pi/7)}{\sqrt{3}}.
   \end{aligned}
   $$
:::

## 직관

유클리드 평면의 정삼각형은 크기와 상관없이 세 각이 모두 $\pi/3$입니다. 쌍곡 정삼각형은 크기마다 각이 다릅니다. 아주 작으면 $\pi/3$에 가깝고, 커질수록 뾰족해져서 각이 $0$에 다가갑니다. 그래서 각을 보면 크기를 알 수 있습니다.

(2)도 같은 일입니다. 꼭지각을 정해 놓고 두 변을 늘이면 밑각이 끝없이 줄어듭니다. 꼭지각이 $2\pi/m$인 이등변삼각형 $m$개를 꼭짓점 둘레에 돌려 놓는다고 생각하면, 밑각을 원하는 값으로 맞출 수 있으므로 변의 수가 같은 정다각형도 각을 여러 가지로 정할 수 있습니다.

(3)은 삼각형을 뒤집어 가며 평면을 채우는 무늬와 이어지는 물음입니다. 꼭짓점의 각이 $\pi/p$이면 그 점 둘레에 $2p$개가 빈틈없이 모입니다. 유클리드 평면에서는 세 각의 합이 $\pi$여야 하므로 $(2, 3, 6)$, $(2, 4, 4)$, $(3, 3, 3)$뿐인데, 쌍곡 삼각형은 합이 $\pi$보다 작기만 하면 되므로 끝없이 많습니다. 그 가운데 합이 $\pi$에 가장 가까운 것이 $(2, 3, 7)$입니다.

## 증명

:::idea
(1)은 코사인 법칙에 $a = b = c$를 넣은 것이고, (2)는 중점에서 직각삼각형 둘로 나눈 것이다. (3)은 세 각의 조건을 정수의 부등식으로 옮긴 뒤 작은 정수부터 나누어 본다.
:::

:::hint
(3)에서 $p \le q \le r$라 하고 $p = 2$이고 $q = 3$인 경우, $p = 2$이고 $q = 4$인 경우, $p = 2$이고 $q \ge 5$인 경우, $p = 3$인 경우, $p \ge 4$인 경우를 나누어 본다.
:::

:::proof
"코사인 (5)"는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], "합 (1)"은 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]], "합동 (3)"은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]], "직각 (6)"은 [[hyperbolic-right-triangle|쌍곡 직각삼각형]], "아크 (1)"은 [[inverse-cosine|아크코사인]]의 번호이다.

**1의 증명.** 첫 문장의 동치는 코사인 (5)이다. $a = b = c$이고 $A = \cosh a$이면 코사인 (1)에서
$$
\cos\alpha = \frac{A^2 - A}{A^2 - 1} = \frac{A}{A + 1}
$$
이다. $1 - \cos\alpha = 2\Bigl(\sin\dfrac{\alpha}{2}\Bigr)^2$이고([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)) $A + 1 = 2\Bigl(\cosh\dfrac{a}{2}\Bigr)^2$이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)) $\Bigl(2\sin\dfrac{\alpha}{2}\cosh\dfrac{a}{2}\Bigr)^2 = 1$이고, 괄호 안이 양수이므로 둘째 식이다. 있다는 말은 합동 (2)의 (i)과 합동 (3)이다. 합 (1)에 의해 $3\alpha < \pi$이다. $A$가 클수록 $\dfrac{A}{A + 1} = 1 - \dfrac{1}{A + 1}$이 크고 $\cos$는 $[0, \pi]$에서 순감소이므로 마지막 말이 나온다.

**2의 증명.** 있다는 것은 합동 (4)의 (i)이고, 두 각이 같다는 것은 직각 (6)이다. 직각 (6)의 마지막 식을 고쳐 쓰면 진술의 식이다. $0 < \beta < \pi/2$에서의 값이 $\dfrac{\cos\beta}{\sin\beta}$인 함수를 $k$라 하자. $\cos$는 이 구간에서 양수이고 순감소이며 $\sin\beta = \cos(\pi/2 - \beta)$는 양수이고 순증가이므로 $k$는 순감소이다. $k$의 값은 모든 양의 실수이다. $m > 0$이면 $\cos\beta = \dfrac{m}{\sqrt{m^2 + 1}}$이고 $\sin\beta = \dfrac{1}{\sqrt{m^2 + 1}}$인 $\beta \in (0, \pi/2)$가 있기 때문이다(아크 (4)의 (ii)와 (5)). 따라서 $k$는 $(0, \pi/2)$에서 양의 실수 전체로의 순감소인 전단사이다. $k_0 = \dfrac{\sin(\alpha/2)}{\cos(\alpha/2)}$로 두면 $\alpha/2 \in (0, \pi/2)$이므로 $k_0 > 0$이고 $k_0 = k\Bigl(\dfrac{\pi - \alpha}{2}\Bigr)$이다. $\cosh$는 양의 실수 전체에서 $1$보다 큰 실수 전체로의 순증가인 전단사이므로(쌍곡탄젠트와 역쌍곡함수의 (1), (2)), $t$에 $k_0\cosh t$를 주는 함수는 $k_0$보다 큰 실수 전체로의 순증가인 전단사이다. $k(\beta(t)) = k_0\cosh t$이고 $k$는 순감소이므로 $\beta$는 순감소이고, $k(\beta) > k_0$인 $\beta \in (0, \pi/2)$, 곧 $\Bigl(0, \dfrac{\pi - \alpha}{2}\Bigr)$로의 전단사이다.

**3의 증명.** 첫 문장은 합동 (3)이다. 각의 결손은 $\pi\delta$이고 $\delta = 1 - \dfrac{1}{p} - \dfrac{1}{q} - \dfrac{1}{r} > 0$이다. $\delta$는 순서와 무관하므로 $p \le q \le r$라 하자.

- $p = 2$, $q = 2$이면 $\delta = -\dfrac{1}{r} < 0$이므로 이 경우는 없다.
- $p = 2$, $q = 3$이면 $\delta = \dfrac{1}{6} - \dfrac{1}{r}$이다. $\delta > 0$이므로 $r \ge 7$이고 $\delta \ge \dfrac{1}{6} - \dfrac{1}{7} = \dfrac{1}{42}$이다. 등호는 $r = 7$일 때뿐이다.
- $p = 2$, $q = 4$이면 $\delta = \dfrac{1}{4} - \dfrac{1}{r}$이다. $r \ge 5$이므로 $\delta \ge \dfrac{1}{20}$이다.
- $p = 2$, $q \ge 5$이면 $\delta \ge \dfrac{1}{2} - \dfrac{2}{5} = \dfrac{1}{10}$이다.
- $p = 3$이면, $q = 3$일 때 $\delta = \dfrac{1}{3} - \dfrac{1}{r}$이고 $r \ge 4$이므로 $\delta \ge \dfrac{1}{12}$이다. $q \ge 4$일 때 $\delta \ge \dfrac{2}{3} - \dfrac{2}{4} = \dfrac{1}{6}$이다.
- $p \ge 4$이면 $\delta \ge 1 - \dfrac{3}{4} = \dfrac{1}{4}$이다.

$\dfrac{1}{20}$, $\dfrac{1}{10}$, $\dfrac{1}{12}$, $\dfrac{1}{6}$, $\dfrac{1}{4}$은 모두 $\dfrac{1}{42}$보다 크다.

**4의 증명.** [[hyperbolic-law-of-sines|쌍곡 사인 법칙과 각의 코사인 법칙]]의 (3)에 $\cos\alpha = 0$, $\sin\alpha = 1$, $\cos\beta = \tfrac{1}{2}$, $\sin\beta = \tfrac{\sqrt{3}}{2}$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2))를 넣는다. $\cosh a = \dfrac{\cos\beta\cos\gamma}{\sin\beta\sin\gamma}$, $\cosh b = \dfrac{\cos\beta}{\sin\gamma}$, $\cosh c = \dfrac{\cos\gamma}{\sin\beta}$이다.
:::

## 예시와 반례

:::example[각이 $\pi/2$, $\pi/3$, $\pi/7$인 쌍곡 삼각형의 크기]
(4)에서 $\cosh a \approx 1.19888$, $\cosh b \approx 1.15238$, $\cosh c \approx 1.04035$이고 $a \approx 0.6207$, $b \approx 0.5453$, $c \approx 0.2831$입니다. 이 세 각을 가진 쌍곡 삼각형의 변은 이보다 길 수도 짧을 수도 없습니다. 각의 결손은 $\pi/42 \approx 0.0748$입니다.
:::

:::example[각이 $\pi/2$, $\pi/4$, $\pi/5$인 쌍곡 삼각형]
$\tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{5} = \tfrac{19}{20} < 1$이므로 있습니다. 맞은편 변의 길이는 $\pi/2$, $\pi/4$, $\pi/5$의 차례로 약 $0.8425$, $0.6269$, $0.5306$이고 각의 결손은 $\pi/20$입니다.
:::

:::example[한 변의 길이가 100인 정삼각형]
(1)에서 $2\sin\tfrac{\alpha}{2} = \dfrac{1}{\cosh 50}$이므로 $\alpha \approx 3.86 \times 10^{-22}$입니다. 한 변의 길이가 $0.5$, $1$, $2$이면 각은 약 $1.0122$, $0.9188$, $0.6600$입니다.
:::

:::counterexample[열 배로 키운 삼각형의 각]
세 변의 길이가 $0.3$, $0.4$, $0.5$인 쌍곡 삼각형의 세 각은 약 $0.6240$, $0.9077$, $1.5511$입니다. 세 변의 길이를 모두 $10$배로 하면 세 각은 약 $0.0918$, $0.2524$, $0.7463$이 됩니다. 유클리드 평면에서는 변의 길이를 모두 같은 배로 하면 각이 그대로입니다. 쌍곡 삼각형에서는 각이 그대로이면 합동이므로 변의 길이도 그대로여야 합니다.
:::

## 확인 질문

:::check[각이 $\pi/2$, $\pi/3$, $\pi/6$인 쌍곡 삼각형은 있는가?]
없습니다. $\tfrac{1}{2} + \tfrac{1}{3} + \tfrac{1}{6} = 1$이므로 세 각의 합이 $\pi$이고, 쌍곡 삼각형의 세 각의 합은 $\pi$보다 작아야 합니다.
:::

:::check[꼭지각이 $\pi/4$이고 밑각이 $\pi/8$인 쌍곡 삼각형의 두 변의 길이는 얼마인가?]
(2)에서 $\cosh t = \Bigl(\dfrac{\cos(\pi/8)}{\sin(\pi/8)}\Bigr)^2$입니다. $\dfrac{\cos(\pi/8)}{\sin(\pi/8)} = 1 + \sqrt{2}$이므로 $\cosh t = 3 + 2\sqrt{2}$이고 $t \approx 2.4485$입니다. $\pi/8 < \tfrac{1}{2}(\pi - \tfrac{\pi}{4})$이므로 (2)에 의해 이런 $t$는 하나뿐입니다.
:::
