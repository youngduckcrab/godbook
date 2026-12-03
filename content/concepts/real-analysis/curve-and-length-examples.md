---
title: 곡선과 길이의 예
title_en: Examples of Curves and Lengths
aliases: [곡선의 길이의 예, 정사각형 둘레의 길이, 현수선의 길이, examples of arc length]
kind: proposition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "곡선의 길이를 계산하는 예. 단위 정사각형의 둘레를 도는 조각마다 연속미분가능한 곡선의 길이는 4 이고, 원점에서 도함수가 0 인 곡선 (t², t³) (0 ≤ t ≤ 1) 의 길이는 (13√13 − 8)/27 이며, 현수선 (exp(x) + exp(−x))/2 (0 ≤ x ≤ 1) 의 그래프 곡선의 길이는 (e − e⁻¹)/2 이다. 끝점을 지키지만 되돌아가는 다시 매기기는 선분 곡선의 길이를 31/27 배로 늘린다."
requires: [interval, real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, real-function-space, norm-in-inner-product-space, standard-inner-product, derivative, chain-rule, continuously-differentiable, exponential-function, laws-of-exponential-function, real-power, riemann-integral, oriented-integral, additivity-of-the-integral, linearity-of-the-integral, fundamental-theorem-of-calculus-first-form, linearity-and-order-of-finite-sums, partition-of-an-interval, curves-and-mean-value-inequality, curve-on-a-closed-interval, chain-of-curves, reparametrization-of-a-curve, piecewise-continuously-differentiable-curve, length-of-a-curve]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.1소절 Piecewise smooth paths, Example 9.2.2 (pp.71–72), Example 9.2.3 (p.72), Example 9.2.4 (p.73); Exercise 9.2.7 (p.81); 11.4절 Exercise 11.4.10 (p.168)"
    checked: original
    note: "(1)의 곡선은 출처 Example 9.2.2 의 단위 정사각형을 시계 반대 방향으로 도는 조각마다 매끄러운 경로 γ : [0, 4] → ℝ² 와 같은 함수이다(출처는 [0, 1], (1, 2], (2, 3], (3, 4] 로 나눠 적고, 이 항목은 닫힌구간마다의 식으로 적은 뒤 겹치는 점에서 값이 같음을 확인한다). 그 길이 4 는 출처 Exercise 9.2.7 (a)(Example 9.2.2 의 매개화로 단위 정사각형의 호의 길이를 정의대로 계산하라)의 답이다. (2)의 곡선은 출처 Example 9.2.3(t < 0 이면 (t², 0), t ≥ 0 이면 (0, t²) 인 곡선이 원점에서 γ′(0) = (0, 0) 이고 상에 모서리가 생긴다)과 같은 발상의 곡선이다. (3)은 출처 Example 9.2.4 의 그래프 경로에 함수 하나를 넣어 길이를 계산한 것이고, 계산에 쓰는 cosh² = 1 + sinh² 꼴의 등식은 출처 Exercise 11.4.10 (d)(p.168, cosh, sinh 를 (eᶻ ± e⁻ᶻ)/2 로 정한 뒤 실수 x 에서 cosh(x)² = 1 + sinh(x)² 을 보이라)와 같은 등식이다. 이 항목은 cosh, sinh 라는 이름을 쓰지 않는다. 반례 '모서리에서는 미분가능하지 않다'는 출처 Example 9.2.2 의 문장((γ|[1,2])′(1) = (0, 1), (γ|[0,1])′(1) = (1, 0) 이지만 γ′(1) 은 없고, 모서리에서 γ 는 미분가능하지 않다, p.71)과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(c_1, c_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것이고 노름은 [[norm-in-inner-product-space|표준내적의 노름]]이다. 연속미분가능한 곡선, 선분 곡선 $\sigma_{p,q}$, 그래프 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 다시 매긴 곡선과 "끝점을 지키는"은 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이며, 조각마다 연속미분가능한 곡선은 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 것이다. 길이 $\ell$은 [[length-of-a-curve|곡선의 길이]]의 것이다. $\exp$는 [[exponential-function|지수함수]]의 것이고, $e = \exp(1)$과 실수 지수 $a^r$은 [[real-power|실수 지수의 거듭제곱]]의 것이다.

1. (**단위 정사각형의 둘레**) 함수 $\gamma : [0, 4] \to \mathbb{R}^2$를
   $$
   \gamma(t) = \begin{cases} (t, 0) & (0 \le t \le 1) \\ (1, t - 1) & (1 < t \le 2) \\ (3 - t, 1) & (2 < t \le 3) \\ (0, 4 - t) & (3 < t \le 4) \end{cases}
   $$
   로 정하고 $P = \{0, 1, 2, 3, 4\}$라 하자. $\gamma$는 $P$에 대해 조각마다 연속미분가능하고, $\gamma_P$는 $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$, $(0, 0)$을 차례로 잇는 꺾은선과 길이가 같으며, $\ell(\gamma) = 4$이다.
2. (**원점에서 멈추는 곡선**) $t \in [0, 1]$에서 값이 $(t^2, t^3)$인 $\gamma : [0, 1] \to \mathbb{R}^2$는 연속미분가능한 곡선이고 $\gamma'(0) = (0, 0)$이며
   $$
   \ell(\gamma) = \frac{13\sqrt{13} - 8}{27}
   $$
   이다.
3. (**현수선**) $x$에서의 값이 $u(x) = (\exp(x) + \exp(-x))/2$인 $u : [0, 1] \to \mathbb{R}$는 연속미분가능하고, 그 그래프 곡선 $\beta$의 길이는
   $$
   \ell(\beta) = \frac{e - e^{-1}}{2}
   $$
   이다.
4. (**되돌아가는 다시 매기기**) $s \in [0, 1]$에서 값이 $s(2s - 1)^2$인 $h : [0, 1] \to [0, 1]$는 끝점을 지키는 다시 매기기이다. $p$, $q \in \mathbb{R}^n$이면
   $$
   \ell(\sigma_{p,q} \circ h) = \frac{31}{27}\lVert q - p \rVert
   $$
   이다. 따라서 $p \ne q$이면 $\ell(\sigma_{p,q}) < \ell(\sigma_{p,q} \circ h)$이다.
:::

:::english
1. (**Perimeter of the unit square**) Let $\gamma : [0, 4] \to \mathbb{R}^2$ be $(t, 0)$ on $[0, 1]$, $(1, t - 1)$ on $(1, 2]$, $(3 - t, 1)$ on $(2, 3]$ and $(0, 4 - t)$ on $(3, 4]$, and $P = \{0, 1, 2, 3, 4\}$. Then $\gamma$ is piecewise continuously differentiable with respect to $P$, $\gamma_P$ has the same length as the polygonal chain through $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$, $(0, 0)$, and $\ell(\gamma) = 4$.
2. (**A curve stopping at the origin**) The curve $\gamma(t) = (t^2, t^3)$ on $[0, 1]$ is continuously differentiable with $\gamma'(0) = (0, 0)$ and $\ell(\gamma) = (13\sqrt{13} - 8)/27$.
3. (**Catenary**) $u(x) = (\exp(x) + \exp(-x))/2$ on $[0, 1]$ is continuously differentiable and its graph curve has length $(e - e^{-1})/2$.
4. (**A reparametrization that turns back**) $h(s) = s(2s - 1)^2$ is an endpoint-preserving reparametrization of $[0, 1]$, and $\ell(\sigma_{p,q} \circ h) = \frac{31}{27}\lVert q - p \rVert$; so if $p \ne q$, $\ell(\sigma_{p,q}) < \ell(\sigma_{p,q} \circ h)$.
:::

## 직관

(1)은 한 함수로 적은 곡선이 모서리에서 미분가능하지 않아도 조각마다 길이를 더하면 된다는 것을 보여 줍니다. 네 변을 각각 속력 $1$로 한 시간씩 걸으니 길이는 $4$입니다.

(2)의 곡선은 출발할 때 속력이 $0$이지만 길이는 아무 문제 없이 정해집니다. 길이 $(13\sqrt{13} - 8)/27$은 약 $1.44$이고, 두 끝점 $(0, 0)$, $(1, 1)$ 사이의 거리 $\sqrt{2}$(약 $1.41$)보다 조금 깁니다.

(4)는 같은 선분을 지나가도 되돌아가는 시간표로 걸으면 움직인 거리가 늘어난다는 것입니다. 앞으로 $2/27$만큼 갔다가 같은 만큼 돌아온 뒤 끝까지 가므로 $1 + 4/27 = 31/27$배가 됩니다.

## 증명

:::proof
"곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], "닫힌 곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], "길이 (n)"은 [[length-of-a-curve|곡선의 길이]]의 번호이다. "기본정리"는 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)이다.

**1의 증명.** $P$는 $[0, 4]$의 분할이고 그 점은 $x_i = i$($0 \le i \le 4$)이다([[partition-of-an-interval|구간의 분할]]). $t = 1, 2, 3$에서 이웃한 두 식의 값은 $(1, 0)$, $(1, 1)$, $(0, 1)$로 같다. 그래서 $1 \le i \le 4$이면 $[i - 1, i]$의 모든 $t$에서 $\gamma(t) = a_i + t w_i$이다. 여기서
$$
\begin{aligned}
a_1 &= (0, 0), & w_1 &= (1, 0), \\
a_2 &= (1, -1), & w_2 &= (0, 1), \\
a_3 &= (3, 1), & w_3 &= (-1, 0), \\
a_4 &= (0, 4), & w_4 &= (0, -1)
\end{aligned}
$$
이다(예컨대 $(3, 1) + t(-1, 0) = (3 - t, 1)$). 곡선 (4)에 의해 $\gamma|_{[i-1, i]}$는 $[i - 1, i]$ 위의 연속미분가능한 곡선이고 도함수의 값은 늘 $w_i$이므로, $\gamma$는 $P$에 대해 조각마다 연속미분가능하다. [[norm-in-inner-product-space|노름]]의 (8)에 의해 $\lVert w_i \rVert = 1$이므로 [[riemann-integral]]의 (5)에 의해 $\ell(\gamma|_{[i-1, i]}) = 1$이다. 꺾은선의 $i$번째 곡선의 길이도 길이 (4)에 의해 $1$이다(이웃한 두 꼭짓점의 차는 $w_i$이다). 따라서 둘의 길이는 같고, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (2)에 의해 $\ell(\gamma) = \ell(\gamma_P) = 4 \cdot 1 = 4$이다(길이 (7)).

**2의 증명.** 성분 $t^2$, $t^3$은 연속미분가능하므로 곡선의 정의에 의해 $\gamma$는 연속미분가능한 곡선이고 $\gamma'(t) = (2t, 3t^2)$, $\gamma'(0) = (0, 0)$이다. 노름 (8)에 의해 $\lVert \gamma'(t) \rVert = \sqrt{4t^2 + 9t^4} = \sqrt{(tt)(4 + 9t^2)}$이고, $0 \le t$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 이것은 $t\sqrt{4 + 9t^2}$이다. $g(t) = 4 + 9t^2$로 두면 모든 $t \in [0, 1]$에서 $4 \le g(t)$이므로 $g$를 $[0, 1]$에서 $\mathbb{R}_{>0}$으로의 함수로 볼 수 있다. $v(y) = y^{3/2}$인 $v : \mathbb{R}_{>0} \to \mathbb{R}$는 [[real-power|실수 지수의 거듭제곱]]의 (7)의 (ii)에 의해 미분가능하고 $v'(y) = \frac{3}{2}y^{1/2}$이며, 같은 항목의 (3)에 의해 $y^{1/2} = \sqrt{y}$이다. [[chain-rule|연쇄법칙]]의 (2), (3)에 의해 $F(t) = v(g(t))/27$로 정한 $F$는 미분가능하고
$$
\begin{aligned}
F'(t) &= \frac{1}{27} \cdot \frac{3}{2}\sqrt{g(t)} \cdot 18t \\
&= t\sqrt{4 + 9t^2}
\end{aligned}
$$
이다. 기본정리에 의해($F$는 미분가능하므로 연속이다) $\ell(\gamma) = F(1) - F(0) = (13^{3/2} - 4^{3/2})/27$이다. 실수 지수의 거듭제곱의 (3)에 의해 $13^{3/2} = (\sqrt{13})^3 = 13\sqrt{13}$이고 $4^{3/2} = (\sqrt{4})^3 = 2^3 = 8$이다.

**3의 증명.** $E(x) = \exp(x)$로 쓰자. [[laws-of-exponential-function|지수함수의 법칙]]의 (2)에 의해 $\exp(-x) = E(x)^{-1}$이다. [[exponential-function|지수함수]]의 (3)과 연쇄법칙에 의해 $x$에서의 값이 $\exp(-x)$인 함수의 도함수는 $-\exp(-x)$이므로, $u$는 미분가능하고 $u'(x) = (E(x) - E(x)^{-1})/2$이며 $u'$은 연속이다. 곧 $u$는 연속미분가능하다([[continuously-differentiable|연속미분가능한 함수]]). $E(x)E(x)^{-1} = 1$이므로
$$
\begin{aligned}
1 + u'(x)^2 &= \frac{4 + E^2 - 2 + E^{-2}}{4} \\
&= \left(\frac{E + E^{-1}}{2}\right)^2
\end{aligned}
$$
이다(오른쪽의 $E$는 $E(x)$). 지수함수의 (1)에 의해 $0 < E(x)$이므로 $0 < u(x)$이고, 제곱근의 존재의 (2)에 의해 $\sqrt{1 + u'(x)^2} = u(x)$이다. 길이 (8)에 의해 $\ell(\beta) = \int_0^1 u$이다. $U(x) = (E(x) - E(x)^{-1})/2$로 두면 위와 같이 $U' = u$이므로 기본정리에 의해 $\ell(\beta) = U(1) - U(0)$이다. $U(0) = (1 - 1)/2 = 0$이고, 실수 지수의 거듭제곱의 (5)에 의해 $E(1) = e$, $E(1)^{-1} = e^{-1}$이므로 $\ell(\beta) = (e - e^{-1})/2$이다.

**4의 증명.** $h(s) = 4s^3 - 4s^2 + s$이므로 $h$는 연속미분가능하고 $h'(s) = 12s^2 - 8s + 1 = (2s - 1)(6s - 1)$이다. $0 \le s \le 1$이면 $0 \le s \le 1$이고 $0 \le (2s - 1)^2 \le 1$이므로 $0 \le h(s) \le 1$이다. $h(0) = 0$, $h(1) = 1$이므로 $h$는 끝점을 지키는 다시 매기기이다. 닫힌 곡선 (3)에 의해 $\sigma_{p,q}' = q - p$이므로 길이 (5)의 (i)에 의해 $\ell(\sigma_{p,q} \circ h) = \lVert q - p \rVert \int_0^1 |h'|$이다([[linearity-of-the-integral|적분의 선형성]]의 (4)). $h'$의 두 인수의 부호를 보면 $[0, 1/6]$과 $[1/2, 1]$에서 $0 \le h'$이고 $[1/6, 1/2]$에서 $h' \le 0$이다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)을 두 번 쓰고 각 구간에서 $|h'| = h'$ 또는 $|h'| = -h'$에 기본정리를 쓰면
$$
\begin{aligned}
\int_0^1 |h'| &= (h(\tfrac{1}{6}) - h(0)) \\
&\quad + (h(\tfrac{1}{6}) - h(\tfrac{1}{2})) \\
&\quad + (h(1) - h(\tfrac{1}{2})) \\
&= \tfrac{2}{27} + \tfrac{2}{27} + 1 = \tfrac{31}{27}
\end{aligned}
$$
이다($h(1/6) = \frac{1}{6} \cdot \frac{4}{9} = \frac{2}{27}$, $h(1/2) = 0$). 길이 (4)에 의해 $\ell(\sigma_{p,q}) = \lVert q - p \rVert$이고, $p \ne q$이면 노름의 (1)에 의해 $0 < \lVert q - p \rVert$이므로 $\lVert q - p \rVert < \frac{31}{27}\lVert q - p \rVert$이다. $\blacksquare$
:::

## 예시와 반례

:::example[정사각형 둘레의 두 표현]
(1)의 $\gamma$와 [[chain-of-curves|곡선열]]의 예시 '단위 정사각형의 둘레'의 꺾은선은 같은 길을 같은 차례로 지납니다. 앞의 것은 하나의 함수를 분할로 나눈 것이고 뒤의 것은 정의역이 모두 $[0, 1]$인 네 곡선의 열입니다. 둘의 길이는 모두 $4$입니다.
:::

:::counterexample[모서리에서는 미분가능하지 않다]
(1)의 $\gamma$는 $t = 1$에서 미분가능하지 않습니다. $[0, 1]$로 제한한 곡선의 $1$에서의 도함수는 $(1, 0)$이고 $[1, 2]$로 제한한 곡선의 $1$에서의 도함수는 $(0, 1)$이어서 왼쪽과 오른쪽 차분몫이 다른 값에 다가가기 때문입니다. 그래서 $\gamma$는 $[0, 4]$ 위의 연속미분가능한 곡선이 아니고, 길이는 조각마다 연속미분가능한 곡선의 길이로만 정해집니다.
:::

## 확인 질문

:::check[(2)의 길이가 두 끝점 사이의 거리 이상이라는 것은 어디서 보장되는가?]
[[length-of-a-curve|곡선의 길이]]의 (1)에 의해 $\lVert \gamma(1) - \gamma(0) \rVert = \lVert (1, 1) \rVert = \sqrt{2} \le \ell(\gamma)$입니다. 계산한 값과 비교하지 않아도 성립합니다.
:::

:::check[(4)의 $h$를 $[1/2, 1]$로 제한하면 길이는?]
$[1/2, 1]$에서 $h$는 $0$에서 $1$까지 $h' \ge 0$으로 오릅니다. 이 제한을 $[1/2, 1]$에서 $[0, 1]$로 가는 끝점을 지키는 다시 매기기로 보면 [[length-of-a-curve|곡선의 길이]]의 (5)의 (ii)에 의해 길이는 $\ell(\sigma_{p,q}) = \lVert q - p \rVert$입니다.
:::
