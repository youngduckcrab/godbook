---
title: 쌍곡 직각삼각형
title_en: Hyperbolic Right Triangles
aliases: [쌍곡 피타고라스 정리, 쌍곡 직각삼각형의 삼각비, 이등변인 쌍곡 삼각형, hyperbolic Pythagorean theorem, hyperbolic right triangle, trigonometry of right hyperbolic triangles]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "한 각이 직각인 쌍곡 삼각형에서 빗변의 쌍곡코사인이 다른 두 변의 쌍곡코사인의 곱이라는 것과, 두 예각의 코사인과 사인을 변의 길이로 적는 식을 증명한다. 두 예각은 세 변의 길이를 정하고, 빗변은 두 변의 합보다 ln 2 넘게 짧아질 수 없다. 길이가 같은 두 변을 갖는 쌍곡 삼각형은 중점에서 두 직각삼각형으로 나뉜다."
requires: [real-number-arithmetic, order-properties-of-reals, exponential-function, natural-logarithm, cosine-and-sine, definition-of-pi, inverse-cosine, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, hyperbolic-law-of-sines, angle-sum-of-a-hyperbolic-triangle, hyperbolic-triangle-from-sides-or-angles]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, F The Pythagorean theorem, 13.16 Hyperbolic Pythagorean theorem, 13.17 Exercise, p.112"
    checked: original
    note: "13.16 은 (1)의 첫 문장이다. 출처는 직각인 꼭짓점을 원판의 중심에 놓고 거리의 식으로 계산한다. 13.17 은 c + ln 2 > a + b 를 보이라는 연습문제로 (4)의 마지막 부등식이다. 출처는 13.16 의 뒤에서 작은 삼각형에서는 유클리드 평면의 피타고라스 정리가, 큰 삼각형에서는 c ≈ a + b − ln 2 가 나온다고 설명한다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2 의 16, p.100"
    checked: original
    note: "빗변이 c 인 쌍곡 직각삼각형에서 sin ∠A = sinh a/sinh c, cos ∠A = tanh b/tanh c, cosh c = cosh a cosh b 를 보이라는 연습문제이다. (1)과 (2)의 앞의 식들이고, 출처는 상반평면의 그림에서 두 유클리드 반지름을 견주는 힌트를 준다."
  - ref: papadopoulos-lobachevsky-trigonometry
    loc: "4. The hyperbolic trigonometric formulae, 식 (3), p.11"
    checked: original
    note: "출처의 식 (3)은 일반 삼각형의 식이다. 셋째 식에 C = π/2 를 넣으면 (3)의 첫 식 cosh a = cos α/sin β 가 되고, 둘째 식에서 꼭짓점의 이름을 바꾸어 직각을 넣으면 (1)이 된다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, C Isosceles triangles, 4.2 Theorem, p.32; 5 Perpendicular lines, F The perpendicular is shortest, 5.13 Lemma, p.41–42, 5.14 Classroom exercise, p.42"
    checked: original
    note: "5.13 은 직선 밖의 점에서 수선의 발까지가 직선의 다른 점까지보다 가깝다는 것이고 (4)의 a < c, b < c 이다. 5.14 의 (a)는 직각삼각형의 나머지 두 각이 예각이라는 연습문제이다. 4.2 는 길이가 같은 두 변의 맞은편 각이 같다는 것으로 (6)의 β = γ 이다."
  - ref: girondo-munoz-triangle-groups
    loc: "5. The vertex criterion, Remark 5.3, 식 (7), p.10–11"
    checked: original
    note: "출처는 각이 2π/q 인 정 m각형의 외접원의 반지름, 내접원의 반지름, 변의 길이의 반을 각의 코사인 법칙으로 적는다. 세 값은 세 각이 π/2, π/q, π/m 인 직각삼각형의 빗변과 두 변의 길이이고, 식은 (3)의 세 식에 α, β 로 π/q, π/m 을 넣은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 선분과 쌍곡 중점은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 각은 [[hyperbolic-angle|쌍곡 각]], 쌍곡 삼각형 $PQR$와 그 변의 길이 $a$, $b$, $c$, 각 $\alpha$, $\beta$, $\gamma$는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 합동은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 것이다. $\tanh$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다.

**쌍곡 직각삼각형.** $\gamma = \pi/2$인 쌍곡 삼각형 $PQR$를 $R$에서 직각인 **쌍곡 직각삼각형**(hyperbolic right triangle)이라 하고, 변 $[P, Q]_{\mathfrak{H}}$를 그 **빗변**이라 한다. $a$는 $\alpha$의 맞은편 변, $b$는 $\beta$의 맞은편 변, $c$는 빗변의 길이이다.

다음이 성립한다. (2)부터 (4)까지 $PQR$는 $R$에서 직각인 쌍곡 직각삼각형이다.

1. (**쌍곡 피타고라스 정리**) $PQR$가 쌍곡 삼각형일 때, $\gamma = \pi/2$인 것은 정확히
   $$
   \cosh c = \cosh a\cosh b
   $$
   일 때이다.
2. (한 예각과 변)
   $$
   \begin{aligned}
   \sin\alpha &= \frac{\sinh a}{\sinh c}, \\
   \cos\alpha &= \frac{\tanh b}{\tanh c}, \\
   \frac{\sin\alpha}{\cos\alpha} &= \frac{\tanh a}{\sinh b}
   \end{aligned}
   $$
   이고, $\alpha$와 $\beta$, $a$와 $b$를 함께 맞바꾼 세 식도 성립한다.
3. (**두 예각이 정하는 변**)
   $$
   \begin{aligned}
   \cosh a &= \frac{\cos\alpha}{\sin\beta}, \\
   \cosh b &= \frac{\cos\beta}{\sin\alpha}, \\
   \cosh c &= \frac{\cos\alpha\cos\beta}{\sin\alpha\sin\beta}
   \end{aligned}
   $$
   이다.
4. (크기) $0 < \alpha$, $0 < \beta$이고 $\alpha + \beta < \pi/2$이다. $a < c$이고 $b < c$이며
   $$
   a + b - \ln 2 < c < a + b
   $$
   이다.
5. (존재) $a$, $b$가 양의 실수이면 직각을 낀 두 변의 길이가 $a$, $b$인 쌍곡 직각삼각형이 있다. $\alpha$, $\beta$가 양의 실수이고 $\alpha + \beta < \pi/2$이면 두 예각이 $\alpha$, $\beta$인 쌍곡 직각삼각형이 있다. 두 경우 모두 어느 둘을 잡아도 합동이다.
6. (**길이가 같은 두 변**) $PQR$가 $b = c$인 쌍곡 삼각형이고 $M$이 $Q$와 $R$의 쌍곡 중점이면, $PQM$과 $PRM$은 $M$에서 직각인 쌍곡 직각삼각형이고
   $$
   \angle_P(Q, M) = \angle_P(M, R) = \frac{\alpha}{2}
   $$
   이다. 따라서 $\beta = \gamma < \pi/2$이고
   $$
   \begin{aligned}
   \sinh\frac{a}{2} &= \sinh b\,\sin\frac{\alpha}{2}, \\
   \cosh b &= \frac{\cos\frac{\alpha}{2}\cos\beta}{\sin\frac{\alpha}{2}\sin\beta}
   \end{aligned}
   $$
   이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic segments, hyperbolic midpoints, hyperbolic angles, a hyperbolic triangle $PQR$ with side lengths $a$, $b$, $c$ and angles $\alpha$, $\beta$, $\gamma$, congruence, and $\tanh$ are those of their entries.

**Hyperbolic right triangles.** A hyperbolic triangle $PQR$ with $\gamma = \pi/2$ is called a **hyperbolic right triangle** with right angle at $R$, and the side $[P, Q]_{\mathfrak{H}}$ is its **hypotenuse**. Here $a$ is the length of the side opposite $\alpha$, $b$ that of the side opposite $\beta$, and $c$ that of the hypotenuse.

The following hold. In (2) through (4), $PQR$ is a hyperbolic right triangle with right angle at $R$.

1. (**Hyperbolic Pythagorean theorem**) If $PQR$ is a hyperbolic triangle, then $\gamma = \pi/2$ if and only if
   $$
   \cosh c = \cosh a\cosh b.
   $$
2. (An acute angle and the sides)
   $$
   \begin{aligned}
   \sin\alpha &= \frac{\sinh a}{\sinh c}, \\
   \cos\alpha &= \frac{\tanh b}{\tanh c}, \\
   \frac{\sin\alpha}{\cos\alpha} &= \frac{\tanh a}{\sinh b},
   \end{aligned}
   $$
   and the three formulas obtained by exchanging $\alpha$ with $\beta$ and $a$ with $b$ also hold.
3. (**The sides from the two acute angles**)
   $$
   \begin{aligned}
   \cosh a &= \frac{\cos\alpha}{\sin\beta}, \\
   \cosh b &= \frac{\cos\beta}{\sin\alpha}, \\
   \cosh c &= \frac{\cos\alpha\cos\beta}{\sin\alpha\sin\beta}.
   \end{aligned}
   $$
4. (Sizes) $0 < \alpha$, $0 < \beta$ and $\alpha + \beta < \pi/2$. Also $a < c$, $b < c$ and
   $$
   a + b - \ln 2 < c < a + b.
   $$
5. (Existence) If $a$, $b$ are positive real numbers, there is a hyperbolic right triangle whose sides enclosing the right angle have lengths $a$, $b$. If $\alpha$, $\beta$ are positive real numbers with $\alpha + \beta < \pi/2$, there is a hyperbolic right triangle with acute angles $\alpha$, $\beta$. In both cases any two such triangles are congruent.
6. (**Two sides of equal length**) If $PQR$ is a hyperbolic triangle with $b = c$ and $M$ is the hyperbolic midpoint of $Q$ and $R$, then $PQM$ and $PRM$ are hyperbolic right triangles with right angle at $M$, and
   $$
   \angle_P(Q, M) = \angle_P(M, R) = \frac{\alpha}{2}.
   $$
   Hence $\beta = \gamma < \pi/2$ and
   $$
   \begin{aligned}
   \sinh\frac{a}{2} &= \sinh b\,\sin\frac{\alpha}{2}, \\
   \cosh b &= \frac{\cos\frac{\alpha}{2}\cos\beta}{\sin\frac{\alpha}{2}\sin\beta}.
   \end{aligned}
   $$
:::

## 직관

직각삼각형에서는 코사인 법칙의 둘째 항이 사라져 $\cosh c = \cosh a\cosh b$만 남습니다. 길이가 작을 때 $\cosh x$를 $1 + \tfrac{1}{2}x^2$으로 바꾸어 읽으면 $c^2 = a^2 + b^2$에 가깝습니다. 길이가 클 때는 $\cosh x$가 $\tfrac{1}{2}\exp(x)$에 가까우므로 $c$는 $a + b - \ln 2$에 가깝습니다. 큰 직각삼각형에서 빗변을 따라가는 지름길은 두 변을 따라 돌아가는 것보다 겨우 $\ln 2$만큼 짧습니다.

삼각비도 유클리드 평면의 것과 모양이 비슷하지만 자리마다 다른 함수가 들어갑니다. 맞은편 변과 빗변의 비에는 쌍곡사인이, 이웃한 변과 빗변의 비에는 쌍곡탄젠트가 나옵니다. 짧은 변에서는 둘 다 길이와 비슷하므로 익숙한 삼각비가 됩니다.

(3)은 유클리드 평면에 짝이 없는 식입니다. 유클리드 직각삼각형이라면 $\cos\alpha = \sin\beta$이므로 오른쪽이 모두 $1$입니다. 쌍곡 직각삼각형에서는 두 예각의 합이 $\pi/2$에 못 미치는 만큼 오른쪽이 $1$보다 커지고 거기서 변의 길이가 나옵니다.

## 증명

:::idea
앞의 두 코사인 법칙과 사인 법칙에 $\cos\gamma = 0$, $\sin\gamma = 1$을 넣는다. (6)은 $M$에서 두 조각의 세 변이 같으므로 $M$에서의 두 각이 같고, 합이 $\pi$라는 것에서 나온다.
:::

:::hint
(2)의 둘째 식에서는 $\cos\alpha = \dfrac{\cosh b\cosh c - \cosh a}{\sinh b\sinh c}$에 $\cosh a = \dfrac{\cosh c}{\cosh b}$를 넣는다.
:::

:::hint
(4)의 왼쪽 부등식은 $2\cosh a\cosh b = \cosh(a + b) + \cosh(a - b)$에서 시작한다.
:::

:::proof
"코사인 (1)"은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], "사인 (2)"는 [[hyperbolic-law-of-sines|쌍곡 사인 법칙과 각의 코사인 법칙]], "합 (1)"은 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]], "합동 (1)"은 [[hyperbolic-triangle-from-sides-or-angles|세 변이나 세 각으로 정해지는 삼각형]]의 번호이다.

**1의 증명.** 꼭짓점 $R$에 쓴 코사인 (1)은 $\cosh c = \cosh a\cosh b - \sinh a\sinh b\cos\gamma$이다. $\sinh a\sinh b > 0$이므로 $\cosh c = \cosh a\cosh b$인 것은 $\cos\gamma = 0$인 것과 같고, $0 < \gamma < \pi$에서 이것은 $\gamma = \pi/2$인 것과 같다([[inverse-cosine|아크코사인]]의 (1)).

**2의 증명.** 첫 식은 $\sin\gamma = 1$을 넣은 사인 (2)이다. 코사인 (2)와 $\cosh a = \cosh c/\cosh b$에서
$$
\begin{aligned}
\cos\alpha &= \frac{\cosh b\cosh c - \dfrac{\cosh c}{\cosh b}}{\sinh b\sinh c} \\
&= \frac{\cosh c\,(\sinh b)^2}{\cosh b\sinh b\sinh c} \\
&= \frac{\tanh b}{\tanh c}
\end{aligned}
$$
이다. $(\cosh b)^2 - 1 = (\sinh b)^2$을 썼다. 이 값은 양수이므로 나눌 수 있고
$$
\begin{aligned}
\frac{\sin\alpha}{\cos\alpha} &= \frac{\sinh a\tanh c}{\sinh c\tanh b} \\
&= \frac{\sinh a}{\cosh c\tanh b}
\end{aligned}
$$
이다. $\cosh c = \cosh a\cosh b$를 넣으면 $\dfrac{\sinh a}{\cosh a\sinh b} = \dfrac{\tanh a}{\sinh b}$이다. $P$와 $Q$를 맞바꾼 $QPR$도 $R$에서 직각이므로 나머지 식도 성립한다.

**3의 증명.** 사인 (3)의 $\cos\alpha = -\cos\beta\cos\gamma + \sin\beta\sin\gamma\cosh a$에 $\cos\gamma = 0$, $\sin\gamma = 1$을 넣으면 $\cos\alpha = \sin\beta\cosh a$이고 $\sin\beta > 0$이다. 둘째 식은 $P$와 $Q$를 맞바꾼 것이고, 셋째 식은 (1)에 의해 두 식의 곱이다.

**4의 증명.** 합 (1)에 의해 $\alpha + \beta < \pi - \pi/2$이다. $\alpha < \gamma$이고 $\beta < \gamma$이므로 코사인 (5)에 의해 $a < c$, $b < c$이다. $c < a + b$는 코사인 (4)이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (5)에 의해
$$
\begin{aligned}
2\cosh c &= 2\cosh a\cosh b \\
&= \cosh(a + b) \\
&\quad + \cosh(a - b)
\end{aligned}
$$
이고 $2\cosh c = \exp(c) + \exp(-c)$이다. $\cosh(a - b) \ge 1 > \exp(-c)$이므로 $\exp(c) > \cosh(a + b) > \tfrac{1}{2}\exp(a + b)$이다. [[natural-logarithm|자연로그]]를 취하면 $c > a + b - \ln 2$이다.

**5의 증명.** 앞의 것은 합동 (4)의 (i)에서 끼인 각을 $\pi/2$로 둔 것이고, 뒤의 것은 합동 (3)에서 셋째 각을 $\pi/2$로 둔 것이다. 합동이라는 것은 합동 (1)의 (마)와 (라)이다.

**6의 증명.** $M \in [Q, R]_{\mathfrak{H}}$이고 $M$은 $Q$도 $R$도 아니므로 합 (2)에 의해 $PQM$과 $PMR$는 쌍곡 삼각형이다. $PQM$과 $PRM$은 세 변의 길이가 차례로 같으므로 코사인 (2)에 의해 $\angle_M(P, Q) = \angle_M(P, R)$이고 $\angle_P(Q, M) = \angle_P(R, M)$이다. [[hyperbolic-angle|쌍곡 각]]의 (7)에 의해 $\angle_M(Q, P) + \angle_M(P, R) = \pi$이므로 두 각은 $\pi/2$이고, $\angle_P(Q, M) + \angle_P(M, R) = \alpha$이므로 두 각은 $\alpha/2$이다. $M$은 $Q$에서 $R$를 향한 반직선에 들므로 $\angle_Q(P, M) = \beta$이고, 코사인 (5)에 의해 $\beta = \gamma$이며 (4)에 의해 $\pi/2$보다 작다. $M$에서 직각인 쌍곡 직각삼각형 $PQM$의 빗변의 길이는 $c = b$, $P$의 맞은편 변의 길이는 $a/2$이므로 (2)의 첫 식과 (3)의 셋째 식이 마지막 두 등식이다.
:::

## 예시와 반례

:::example[$i$를 직각인 꼭짓점으로 하는 쌍곡 직각삼각형]
허수축과 $|z| = 1$은 $i$에서 만나고 수직입니다. $R = i$에서 $P$를 허수축 위의 $2i$로, $Q$를 $|z| = 1$ 위의 $\tfrac{3}{5} + \tfrac{4}{5}i$로 잡으면 $R$에서 직각입니다. $\cosh b = \tfrac{5}{4}$이고 $\cosh a = \tfrac{5}{4}$이며
$$
\begin{aligned}
|P - Q|^2 &= \tfrac{9}{25} + \tfrac{36}{25} = \tfrac{9}{5}, \\
\cosh c &= 1 + \frac{\frac{9}{5}}{2 \cdot 2 \cdot \frac{4}{5}} = \frac{25}{16}
\end{aligned}
$$
로 $\cosh a\cosh b$와 같습니다.
:::

:::example[두 변의 길이가 $3$, $4$인 직각삼각형의 빗변]
$\cosh c = \cosh 3\cosh 4$에서 $c \approx 6.3097$입니다. $3 + 4 - \ln 2 \approx 6.3069$보다 조금 크고, 유클리드 평면의 값 $5$보다 훨씬 깁니다. 두 변의 길이가 $0.3$, $0.4$이면 $c \approx 0.5048$입니다.
:::

:::counterexample[유클리드의 삼각비를 그대로 쓴 예각]
$a = b = 1$이면 $\cosh c = (\cosh 1)^2$이고 $c \approx 1.5134$입니다. (2)의 셋째 식에서 $\dfrac{\sin\alpha}{\cos\alpha} = \dfrac{\tanh 1}{\sinh 1} = \dfrac{1}{\cosh 1} \approx 0.6481$이므로 $\alpha \approx 0.5750$입니다. 유클리드 평면에서 직각을 낀 두 변의 길이가 같으면 예각은 $\pi/4 \approx 0.7854$입니다.
:::

## 확인 질문

:::check[두 예각이 모두 $\pi/6$인 쌍곡 직각삼각형의 변의 길이는 어떻게 되는가?]
(3)에서 $\cosh a = \cosh b = \dfrac{\cos(\pi/6)}{\sin(\pi/6)} = \sqrt{3}$이고 $\cosh c = 3$입니다. $a = b \approx 1.1462$, $c \approx 1.7627$입니다.
:::

:::check[(4)에서 $c$가 $a + b - \ln 2$와 같아질 수 있는가?]
같아질 수 없습니다. 부등호가 순부등호입니다. $a = b = t$로 두고 $t$를 키우면 차가 얼마든지 작아지지만 $0$이 되지는 않습니다.
:::
