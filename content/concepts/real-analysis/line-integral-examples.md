---
title: 선적분의 예
title_en: Examples of Line Integrals
aliases: [벡터장의 선적분의 예, 선적분 계산, examples of line integrals of vector fields]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "벡터장의 선적분을 계산하는 예. ∫ x dy 는 (0, 0) 에서 (1, 1) 로 가는 선분과 꺾은선에서 1/2 과 1 로 달라 퍼텐셜이 없고, 같은 선분을 t² 와 1 − t² 로 다시 매기면 1/2 과 −1/2 이 나온다. ℝ³ 에서 (yz, xz, xy) 는 퍼텐셜 xyz 를 가져 (t, t², t³) 를 따른 선적분이 1 이고, (0, 0, x) 는 끝점이 같은 두 곡선에서 값이 달라 퍼텐셜이 없다. 가로 a, 세로 b 인 직사각형의 둘레를 시계 반대 방향으로 도는 ∫ −y dx + x dy 는 2ab 이다."
requires: [real-number-arithmetic, real-function-space, continuity-of-maps-into-rn, standard-basis, standard-inner-product, riemann-integral, linearity-of-the-integral, antiderivative-and-integral-of-power, partial-derivative, curve-on-a-closed-interval, chain-of-curves, reparametrization-of-a-curve, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, potential-of-a-vector-field, fundamental-theorem-for-line-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.11 (p.75), Example 9.2.13 (p.77); 9.3.1소절 Path independent integrals, Example 9.3.1 (p.83); 10.6.1소절 Exercises, Exercise 10.6.4, Exercise 10.6.5 (p.133)"
    checked: original
    note: "(1)은 출처 Example 9.3.1 과 같은 발상이다. 출처는 (0, 0) 에서 (1, 0) 으로 가는 두 경로 γ(t) = (t, 0) 과 β(t) = (t, (1 − t)t) 를 따라 y dx 를 적분해 0 과 1/6 을 얻고, y dx 의 적분이 경로에 무관하지 않다고 적는다. 이 항목은 벡터장 (0, x) 와 다른 두 곡선을 쓴다. (2)는 출처 Example 9.2.11 이 같은 원을 (cos t, sin t), (cos 2πt, sin 2πt), (cos(−t), sin(−t)) 로 매개화해 회오리 꼴의 일차 미분형식을 적분하고 2π, 2π, −2π 를 얻는 것과 같은 발상(방향을 지키는 다시 매기기는 값을 지키고 뒤집는 다시 매기기는 부호를 바꾼다)이다. (5)의 −y dx + x dy 는 출처 Example 9.2.13 이 원을 한 번과 두 번 도는 경로를 따라 적분하는 일차 미분형식이다. 출처 Exercise 10.6.4 는 원판의 경계를 양의 방향으로 도는 −y dx, x dy, (−y/2) dx + (x/2) dy 의 적분을 계산하게 하고, Exercise 10.6.5 는 그것으로 삼각형의 넓이 공식을 그린 정리로 보이게 한다. (5)는 그 직사각형판의 계산을 그린 정리 없이 네 변의 계산으로 한 것이다. 예시 '직사각형 둘레의 x dy 와 −y dx'의 두 적분도 Exercise 10.6.4 (a)(b)의 −y dx, x dy 와 같은 일차 미분형식을 닫힌 경계를 따라 적분한 것이다. 확인 질문 '(1)의 벡터장 대신 y dx 를 같은 두 곡선열을 따라 적분하면 얼마인가?'의 y dx 는 출처 Example 9.3.1 이 적분하는 일차 미분형식이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 정사각형 둘레의 회오리 적분(한 변이 ∫_{−1}^{1}(1+s²)⁻¹ds, 그 값이 1 과 2 사이)을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$와 $\mathbb{R}^3$의 원소 $(x, y)$, $(x, y, z)$, 벡터장과 그 선적분 $\int_\gamma F$, $\int_\Gamma F$, 표기 $\int_\gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 꺾은선은 [[chain-of-curves|곡선열]]의 것이며, 다시 매긴 곡선은 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이고, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이다.

1. (**끝점이 같고 값이 다른 두 곡선열**) $\mathbb{R}^2$ 위에서 $P = 0$, $Q(x, y) = x$인 벡터장에 대하여, $(0, 0)$, $(1, 0)$, $(1, 1)$을 차례로 잇는 꺾은선을 $\Lambda$라 하면
   $$
   \begin{gathered}
   \int_{\sigma_{(0,0),(1,1)}} x\,dy = \frac{1}{2}, \\
   \int_\Lambda x\,dy = 1
   \end{gathered}
   $$
   이다. 따라서 $\mathbb{R}^2$의 열린집합 $V$가 두 상을 모두 포함하면 이 벡터장을 $V$로 제한한 것에는 퍼텐셜이 없다. 특히 $V = \mathbb{R}^2$에서 없다.
2. (**같은 선분의 두 다시 매기기**) (1)의 벡터장과 $t \in [0, 1]$에서 값이 $(t^2, t^2)$, $(1 - t^2, 1 - t^2)$인 곡선 $\alpha$, $\beta : [0, 1] \to \mathbb{R}^2$에 대하여, $\alpha = \sigma_{(0,0),(1,1)} \circ h$, $\beta = \sigma_{(0,0),(1,1)} \circ k$이다(여기서 $h(t) = t^2$, $k(t) = 1 - t^2$). 그리고
   $$
   \int_\alpha x\,dy = \frac{1}{2}, \quad \int_\beta x\,dy = -\frac{1}{2}
   $$
   이다.
3. (**$\mathbb{R}^3$에서 퍼텐셜로 계산하기**) $g(x, y, z) = xyz$인 $g : \mathbb{R}^3 \to \mathbb{R}$는 $(x, y, z)$에서의 값이 $(yz, xz, xy)$인 벡터장 $F$의 퍼텐셜이다. $t \in [0, 1]$에서 값이 $(t, t^2, t^3)$인 곡선 $\gamma$에 대하여 $\int_\gamma F = 1$이고, 이것은 $g(1, 1, 1) - g(0, 0, 0)$과 같다. $(0, 0, 0)$에서 $(1, 1, 1)$로 가는 모든 곡선열을 따른 $F$의 선적분도 $1$이다.
4. (**$\mathbb{R}^3$에서 퍼텐셜이 없는 벡터장**) $(x, y, z)$에서의 값이 $(0, 0, x)$인 벡터장 $G$와, $t \in [0, 1]$에서 값이 $(t, t, t^2)$인 곡선 $\delta$, 그리고 $(0, 0, 0)$, $(0, 0, 1)$, $(1, 1, 1)$을 차례로 잇는 꺾은선 $\Delta$에 대하여
   $$
   \int_\delta G = \frac{2}{3}, \qquad \int_\Delta G = 0
   $$
   이다. 따라서 $G$에는 $\mathbb{R}^3$에서 퍼텐셜이 없다.
5. (**직사각형의 둘레**) $a > 0$, $b > 0$이고 $R_{a,b}$가 $(0, 0)$, $(a, 0)$, $(a, b)$, $(0, b)$, $(0, 0)$을 차례로 잇는 꺾은선이면
   $$
   \int_{R_{a,b}} -y\,dx + x\,dy = 2ab
   $$
   이다.
:::

:::english
1. (Two chains with the same endpoints and different values) For $P = 0$, $Q(x, y) = x$ on $\mathbb{R}^2$, and the polygonal chain $\Lambda$ through $(0, 0)$, $(1, 0)$, $(1, 1)$, we have $\int_{\sigma_{(0,0),(1,1)}} x\,dy = 1/2$ and $\int_\Lambda x\,dy = 1$. Hence the restriction of this field to any open set containing both images has no potential; in particular it has none on $\mathbb{R}^2$.
2. (Two reparametrizations of a segment) For $\alpha(t) = (t^2, t^2)$ and $\beta(t) = (1 - t^2, 1 - t^2)$ on $[0, 1]$, $\alpha = \sigma_{(0,0),(1,1)} \circ h$ and $\beta = \sigma_{(0,0),(1,1)} \circ k$ with $h(t) = t^2$, $k(t) = 1 - t^2$, and $\int_\alpha x\,dy = 1/2$, $\int_\beta x\,dy = -1/2$.
3. (Computing with a potential in $\mathbb{R}^3$) $g(x, y, z) = xyz$ is a potential of $F(x, y, z) = (yz, xz, xy)$. Along $\gamma(t) = (t, t^2, t^3)$, $t \in [0, 1]$, $\int_\gamma F = 1 = g(1, 1, 1) - g(0, 0, 0)$, and the line integral along every chain from $(0, 0, 0)$ to $(1, 1, 1)$ is $1$.
4. (A field without potential in $\mathbb{R}^3$) For $G(x, y, z) = (0, 0, x)$, $\delta(t) = (t, t, t^2)$ and the polygonal chain $\Delta$ through $(0, 0, 0)$, $(0, 0, 1)$, $(1, 1, 1)$, $\int_\delta G = 2/3$ and $\int_\Delta G = 0$, so $G$ has no potential on $\mathbb{R}^3$.
5. (Perimeter of a rectangle) If $a, b > 0$ and $R_{a,b}$ is the polygonal chain through $(0, 0)$, $(a, 0)$, $(a, b)$, $(0, b)$, $(0, 0)$, then $\int_{R_{a,b}} -y\,dx + x\,dy = 2ab$.
:::

## 직관

(1)과 (4)는 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]를 거꾸로 쓰는 전형적인 방법입니다. 퍼텐셜이 있으면 선적분은 끝점만으로 정해지므로, 끝점이 같은데 값이 다른 두 곡선열을 하나 찾으면 퍼텐셜이 없다는 것이 증명됩니다. (1)에서 $x\,dy$는 "$y$ 방향으로 움직일 때 그 자리의 $x$만큼 쌓이는 양"이라서, 먼저 오른쪽으로 갔다가 위로 올라가는 $\Lambda$가 대각선보다 큰 $x$에서 $y$를 올립니다.

(2)는 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (2)를 손으로 확인하는 것입니다. $h$는 끝점을 지키고 $k$는 끝점을 맞바꾸므로 값은 선분 곡선의 것, 그리고 그 부호를 바꾼 것입니다.

(3)은 퍼텐셜이 있으면 곡선이 아무리 꼬여 있어도 끝점의 $g$ 값만 빼면 된다는 것을 보여 줍니다.

(5)의 값 $2ab$는 직사각형의 넓이 $ab$의 두 배입니다. 둘레를 시계 반대 방향으로 돌 때 $x\,dy$는 오른쪽 변에서, $-y\,dx$는 위 변에서 각각 넓이만큼을 냅니다.

## 증명

:::idea
모두 [[vector-field-and-line-integral|벡터장의 선적분]]의 정의와 (1)–(3)으로 피적분함수를 적고 다항식을 적분한다. 거듭제곱의 적분은 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]으로 구한다. 퍼텐셜이 없다는 것은 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)으로 얻는다.
:::

:::proof
"벡터장 ($n$)", "기본정리 ($n$)"은 차례로 [[vector-field-and-line-integral|벡터장의 선적분]], [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 번호를 가리킨다. 아래에 나오는 다항식의 적분 $\int_0^1 t^m\,dt = 1/(m + 1)$ ($m \ge 0$인 정수)은 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)이고, 상수배와 합은 [[linearity-of-the-integral|적분의 선형성]]으로 꺼낸다. 다루는 벡터장의 성분은 모두 좌표 함수의 곱이나 상수이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 연속이고, 같은 항목의 (1)에 의해 $\mathbb{R}^2$, $\mathbb{R}^3$ 전체 위의 벡터장이다.

**1의 증명.** $\sigma_{(0,0),(1,1)}(t) = (t, t)$이고 둘째 성분의 도함수는 $1$이므로, 벡터장 (3)의 (i)에 의해 $\int_{\sigma_{(0,0),(1,1)}} x\,dy = \int_0^1 t \cdot 1\,dt = 1/2$이다. $\Lambda = (\sigma_{(0,0),(1,0)}, \sigma_{(1,0),(1,1)})$이고 $\sigma_{(0,0),(1,0)}(t) = (t, 0)$은 둘째 성분이 상수이므로 벡터장 (3)의 (ii)에 의해 그 위의 $\int x\,dy$는 $0$이다. $\sigma_{(1,0),(1,1)}(t) = (1, t)$에서는 $\int_0^1 1 \cdot 1\,dt = 1$이다([[riemann-integral]]의 (5)). 곡선열의 선적분의 정의에 의해 $\int_\Lambda x\,dy = 0 + 1 = 1$이다. 두 곡선열은 모두 $(0, 0)$에서 $(1, 1)$로 가고, 상이 $V$의 부분집합이면 $V$ 안의 곡선열이므로, 기본정리 (6)의 (i)에 의해 이 벡터장을 $V$로 제한한 것에는 퍼텐셜이 없다.

**2의 증명.** $\sigma_{(0,0),(1,1)}(h(t)) = (t^2, t^2) = \alpha(t)$이고 $\sigma_{(0,0),(1,1)}(k(t)) = (1 - t^2, 1 - t^2) = \beta(t)$이다. $\alpha_2'(t) = 2t$이므로 벡터장 (3)의 (i)에 의해
$$
\begin{aligned}
\int_\alpha x\,dy &= \int_0^1 t^2 \cdot 2t\,dt \\
&= 2 \cdot \frac{1}{4} = \frac{1}{2}
\end{aligned}
$$
이고, $\beta_2'(t) = -2t$이므로
$$
\begin{aligned}
\int_\beta x\,dy &= \int_0^1 (1 - t^2)(-2t)\,dt \\
&= -2 \cdot \frac{1}{2} + 2 \cdot \frac{1}{4} = -\frac{1}{2}
\end{aligned}
$$
이다. 이것은 (1)의 값 $1/2$과 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (2)의 (i), (ii)가 말하는 값과 같다($h(0) = 0$, $h(1) = 1$, $k(0) = 1$, $k(1) = 0$).

**3의 증명.** [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (ii)와 (5)의 곱의 규칙에 의해 $g$의 $(x, y, z)$에서의 편도함수는 $\partial_1 g = yz$, $\partial_2 g = xz$, $\partial_3 g = xy$이다. $x$에서의 값이 이 셋을 늘어놓은 것인 사상은 $F$이고, 이 세 함수는 좌표 함수의 곱이므로 연속이다(위와 같다). 그래서 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $g$는 연속미분가능하고, [[potential-of-a-vector-field|퍼텐셜]]의 (4)에 의해 $F$는 벡터장이고 $g$는 그 퍼텐셜이다. $\gamma'(t) = (1, 2t, 3t^2)$이므로 벡터장 (1)에 의해 피적분함수는
$$
\begin{aligned}
&t^2 \cdot t^3 \cdot 1 + t \cdot t^3 \cdot 2t + t \cdot t^2 \cdot 3t^2 \\
&\quad = t^5 + 2t^5 + 3t^5 = 6t^5
\end{aligned}
$$
이고 $\int_\gamma F = 6 \cdot (1/6) = 1$이다. 기본정리 (1)로는 $g(1, 1, 1) - g(0, 0, 0) = 1 - 0 = 1$이고, 기본정리 (2)에 의해 $(0, 0, 0)$에서 $(1, 1, 1)$로 가는 모든 곡선열에서 값은 $1$이다.

**4의 증명.** $\delta'(t) = (1, 1, 2t)$이므로 벡터장 (1)에 의해 피적분함수는 $0 \cdot 1 + 0 \cdot 1 + t \cdot 2t = 2t^2$이고, $\int_\delta G = 2 \cdot (1/3) = 2/3$이다. $\Delta$의 첫째 곡선 $\sigma_{(0,0,0),(0,0,1)}(t) = (0, 0, t)$에서는 $G$의 셋째 성분 $x$가 $0$이라서 피적분함수가 $0$이고, 둘째 곡선 $\sigma_{(0,0,1),(1,1,1)}(t) = (t, t, 1)$에서는 셋째 성분의 도함수가 $0$이라서 피적분함수 $0 \cdot 1 + 0 \cdot 1 + t \cdot 0$이 $0$이다. 그래서 $\int_\Delta G = 0 + 0 = 0$이다([[riemann-integral]]의 (5)). $\delta$와 $\Delta$는 모두 $(0, 0, 0)$에서 $(1, 1, 1)$로 가고, $(\delta)$는 곡선열이므로 기본정리 (6)의 (i)에 의해 $G$에는 퍼텐셜이 없다.

**5의 증명.** $P(x, y) = -y$, $Q(x, y) = x$로 두자. $R_{a,b}$의 네 곡선은 $t \in [0, 1]$에서
$$
\begin{aligned}
\sigma_{(0,0),(a,0)}(t) &= (at, 0), \\
\sigma_{(a,0),(a,b)}(t) &= (a, bt), \\
\sigma_{(a,b),(0,b)}(t) &= (a(1 - t), b), \\
\sigma_{(0,b),(0,0)}(t) &= (0, b(1 - t))
\end{aligned}
$$
이고 그 도함수는 차례로 $(a, 0)$, $(0, b)$, $(-a, 0)$, $(0, -b)$이다. 벡터장 (3)의 (i)에 의해 피적분함수 $P(\gamma(t))\gamma_1'(t) + Q(\gamma(t))\gamma_2'(t)$는 차례로
$$
\begin{aligned}
&(-0) \cdot a + at \cdot 0 = 0, \\
&(-bt) \cdot 0 + a \cdot b = ab, \\
&(-b)(-a) + a(1 - t) \cdot 0 = ab, \\
&(-b(1 - t)) \cdot 0 + 0 \cdot (-b) = 0
\end{aligned}
$$
이다. 네 적분은 $0$, $ab$, $ab$, $0$이고([[riemann-integral]]의 (5)), 그 합은 $2ab$이다. $\blacksquare$
:::

## 예시와 반례

:::example[직사각형 둘레의 x dy 와 −y dx]
(5)의 계산에서 $-y\,dx$와 $x\,dy$를 따로 보면, $\int_{R_{a,b}} x\,dy$는 둘째 곡선만 $ab$를 내어 $ab$이고, $\int_{R_{a,b}} -y\,dx$는 셋째 곡선만 $ab$를 내어 $ab$입니다. $a = b = 1$이면 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 반례 '한 닫힌 곡선열에서 0 이어도 퍼텐셜이 없을 수 있다'의 값 $\int_\Sigma x\,dy = 1$과 같습니다. 둘 다 넓이 $ab$와 같아서, 둘을 더한 (5)는 넓이의 두 배입니다.
:::

:::counterexample[퍼텐셜이 없어도 어떤 두 곡선열에서는 값이 같다]
(1)의 벡터장에 퍼텐셜이 없다고 해서 끝점이 같은 모든 두 곡선열의 값이 다른 것은 아닙니다. (2)의 $\alpha$는 $\sigma_{(0,0),(1,1)}$과 끝점이 같고 값도 $1/2$로 같습니다. [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)은 값이 다른 쌍이 하나라도 있으면 된다는 것이고, (1)의 $\Lambda$가 그런 쌍을 줍니다.
:::

## 확인 질문

:::check[(1)의 벡터장 대신 y dx 를 같은 두 곡선열을 따라 적분하면 얼마인가?]
$P(x, y) = y$, $Q = 0$인 벡터장, 곧 $\int y\,dx$입니다.
$\sigma_{(0,0),(1,1)}(t) = (t, t)$에서 $\int_0^1 t \cdot 1\,dt = 1/2$입니다. $\Lambda$의 첫째 곡선 $(t, 0)$에서는 $y = 0$이라서 $0$, 둘째 곡선 $(1, t)$에서는 첫째 성분이 상수라서 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 (ii)에 의해 $0$이므로 $\int_\Lambda y\,dx = 0$입니다. 이 벡터장도 두 값이 달라 $\mathbb{R}^2$에서 퍼텐셜이 없습니다.
:::

:::check[(3)의 $F$를 따라 $(1, 1, 1)$에서 $(0, 0, 0)$으로 가는 곡선열의 선적분은 얼마인가?]
[[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (2)에 의해 $g(0, 0, 0) - g(1, 1, 1) = -1$입니다. 곡선열이 어느 길로 가든 같습니다.
:::
