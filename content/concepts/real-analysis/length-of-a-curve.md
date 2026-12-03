---
title: 곡선의 길이
title_en: Length of a Curve
aliases: [곡선의 길이, 곡선열의 길이, 꺾은선의 길이, length of a curve, arc length of a curve]
kind: definition
field: real-analysis
msc: ["26B15", "26A42"]
level: undergrad
summary: "닫힌구간 위의 연속미분가능한 곡선 γ 의 길이 ℓ(γ) = ∫_a^b ‖γ′(t)‖ dt 와 곡선열의 길이(각 곡선의 길이의 합)를 정한다. 길이는 0 이상이고 두 끝점 사이의 거리 이상이며, 0 인 것은 상수 곡선일 때뿐이다. 선분 곡선의 길이는 두 끝점 사이의 거리이고, 뒤집기·쪼개기·끝점을 지키며 도함수가 0 이상인 다시 매기기에서 길이가 그대로이며, 끝점을 지키거나 맞바꾸는 다시 매기기는 길이를 줄이지 않는다. 조각마다 연속미분가능한 곡선의 길이는 분할에 무관하고, 그래프 곡선의 길이는 ∫√(1 + u′²) 이다."
requires: [interval, absolute-value, real-number-arithmetic, order-properties-of-reals, square-root-exists, mathematical-induction, real-function-space, vector-space-basic-properties, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, triangle-inequality-for-norm, continuity-of-maps-into-rn, continuity-agrees-with-analysis, curves-and-mean-value-inequality, partition-of-an-interval, refinement-of-a-partition, riemann-integral, oriented-integral, continuous-implies-integrable, additivity-of-the-integral, linearity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, change-of-variables, continuously-differentiable, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, rearranging-a-finite-sum, curve-on-a-closed-interval, chain-of-curves, reparametrization-of-a-curve, piecewise-continuously-differentiable-curve]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.3소절 Path integral of a function, Proposition 9.2.15 와 증명 (pp.78–79), Definition 9.2.17 과 그 뒤 문단, Example 9.2.18 (pp.79–80); 9.2.2소절 Example 9.2.13 (p.77); 11.4.3소절 The unit circle and polar coordinates 첫 문단 (p.167)"
    checked: original
    note: "출처 Definition 9.2.17 은 단순한 조각마다 매끄러운 경로 γ 로 매개화된 집합 Γ ⊂ ℝⁿ 의 길이를 ℓ(Γ) := ∫_Γ ds = ∫_γ ds 로 정하고, γ 가 매끄러우면 ℓ(Γ) = ∫_a^b ‖γ′(t)‖ dt 라고 적는다. 이 항목의 ℓ(γ) 는 같은 식을 곡선 γ(함수)에 정한 수이고, 상인 집합 Γ 의 길이는 정하지 않는다. 출처는 그 뒤 문단에서 조각마다 매끄러운 경로에도 ∫_a^b ‖γ′(t)‖ dt 로 쓰는 것이 흔하다고 적는다. (7)은 이 사이트에서 분할마다의 곡선열의 길이로 정하고 분할에 무관함을 증명한다. 출처 Example 9.2.18 은 (1 − t)x + ty 로 매개화한 선분 [x, y] 의 길이가 ‖y − x‖ 라고 계산하고 '이름을 정당화한다'고 적는다. (4)의 선분 곡선의 길이는 이 계산과 같다. 출처 Proposition 9.2.15 는 함수의 경로 적분이 조각마다 매끄러운 다시 매기기에 무관하고 방향과도 무관하다고 진술하며, 방향을 지키는 매끄러운 경우만 치환적분으로 증명하고 나머지를 Exercise 9.2.5 로 남긴다(p.79). 출처의 다시 매기기(Definition 9.2.5, p.73)는 h′ ≠ 0 인 전단사 h 이다. (5)의 (ii)는 h′ ≥ 0 또는 h′ ≤ 0 만 가정하고 같은 치환적분을 쓴다. 출처 11.4.3소절 첫 문단은 복소수값 곡선 γ : [a, b] → ℂ 의 호의 길이를 ∫_a^b |γ′(t)| dt 로 적고 단위원의 둘레 2π 를 계산한다. 반례 '상이 같아도 길이가 다를 수 있다'는 출처 Example 9.2.13(p.77)과 같은 발상이다. 출처는 단위원을 한 번 도는 γ 와 두 번 도는 β 의 상이 같지만 −y dx + x dy 의 적분이 2π 와 4π 로 다르다는 것을 보이고, 이 반례는 상이 같은 선분 곡선과 되돌아오는 꺾은선의 길이를 비교한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
닫힌구간은 [[interval]]의 것이고, $\mathbb{R}^n$과 그 원소 $(c_1, \dots, c_n)$은 [[real-function-space|실숫값 함수의 공간]]의 것이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 연속미분가능한 곡선, 그 시작점, 끝점, 상수 곡선, 선분 곡선 $\sigma_{p,q}$, 뒤집은 곡선 $\gamma^-$, 그래프 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열, 이은 곡선열, 뒤집은 곡선열 $\Gamma^-$, 꺾은선은 [[chain-of-curves|곡선열]]의 것이다. 다시 매긴 곡선과 "끝점을 지키는", "끝점을 맞바꾸는"은 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이고, 조각마다 연속미분가능한 곡선과 $\gamma_P$는 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 것이다. 리만 적분 $\int_a^b f$와 적분 변수의 약속은 [[riemann-integral]]의 것이고, 방향 있는 적분은 [[oriented-integral]]의 것이며, 유한 합 $\sum_{j=1}^{k}$와 범위에서만 정해진 항의 합은 [[finite-sum-of-reals]]의 것이다.

**곡선의 길이.** $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$이 $[a, b]$ 위의 연속미분가능한 곡선이라 하자. $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 함수 $[a, b] \to \mathbb{R}$는 연속이고 리만 적분가능하다(아래 증명). 실수
$$
\ell(\gamma) = \int_a^b \lVert \gamma'(t) \rVert\,dt
$$
를 $\gamma$의 **길이**(length)라 한다.

**곡선열의 길이.** $\Gamma = (\gamma_1, \dots, \gamma_k)$가 곡선열이면 $1 \le j \le k$인 $j$마다 실수 $\ell(\gamma_j)$가 정해지므로, 그 범위에서만 정해진 항의 합
$$
\ell(\Gamma) = \sum_{j=1}^{k} \ell(\gamma_j)
$$
를 $\Gamma$의 **길이**라 한다.

다음이 성립한다. (1)–(5), (8)에서 $\gamma : [a, b] \to \mathbb{R}^n$은 $[a, b]$ 위의 연속미분가능한 곡선이다.

1. (두 끝점 사이의 거리) $0 \le \ell(\gamma)$이고 $\lVert \gamma(b) - \gamma(a) \rVert \le \ell(\gamma)$이다.
2. (쪼개기와 제한) $a < c < b$인 실수 $c$에 대하여 $\ell(\gamma) = \ell(\gamma|_{[a, c]}) + \ell(\gamma|_{[c, b]})$이다. $a \le c < d \le b$인 실수 $c$, $d$에 대하여
   $$
   \begin{aligned}
   \ell(\gamma|_{[c, d]}) &= \int_c^d \lVert \gamma'(t) \rVert\,dt \\
   &\le \ell(\gamma), \\
   \lVert \gamma(d) - \gamma(c) \rVert &\le \ell(\gamma|_{[c, d]})
   \end{aligned}
   $$
   이다.
3. (길이가 $0$인 곡선) $\ell(\gamma) = 0$인 것은 정확히 $\gamma$가 상수 곡선일 때이다.
4. (선분과 뒤집기) $p$, $q \in \mathbb{R}^n$이면 $\ell(\sigma_{p,q}) = \lVert q - p \rVert$이다. 또 $\ell(\gamma^-) = \ell(\gamma)$이다.
5. (다시 매기기) $c < d$인 실수 $c$, $d$와 함수 $h : [c, d] \to [a, b]$가 있어 $h$를 $[c, d]$ 위의 실함수로 본 것이 연속미분가능하다고 하자.
   - (i) $\ell(\gamma \circ h) = \int_c^d |h'(s)|\,\lVert \gamma'(h(s)) \rVert\,ds$이다.
   - (ii) $h$가 끝점을 지키고 모든 $s \in [c, d]$에서 $0 \le h'(s)$이거나, $h$가 끝점을 맞바꾸고 모든 $s \in [c, d]$에서 $h'(s) \le 0$이면 $\ell(\gamma \circ h) = \ell(\gamma)$이다. 특히 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 (3)의 일차 다시 매기기 $\lambda$, $\mu$에서 $\ell(\gamma \circ \lambda) = \ell(\gamma \circ \mu) = \ell(\gamma)$이다.
   - (iii) $h$가 끝점을 지키거나 끝점을 맞바꾸면 $\ell(\gamma) \le \ell(\gamma \circ h)$이다.
6. (곡선열) $\Gamma = (\gamma_1, \dots, \gamma_k)$가 곡선열이라 하자.
   - (i) $[a, b]$ 위의 연속미분가능한 곡선 $\gamma$에 대하여 $\ell((\gamma)) = \ell(\gamma)$이다.
   - (ii) $\Delta = (\delta_1, \dots, \delta_l)$이 곡선열이고 $\Gamma$의 끝점이 $\Delta$의 시작점이면, $\Gamma$와 $\Delta$를 이은 곡선열의 길이는 $\ell(\Gamma) + \ell(\Delta)$이다.
   - (iii) $\ell(\Gamma^-) = \ell(\Gamma)$이다.
   - (iv) $\Gamma$의 시작점을 $p$, 끝점을 $q$라 하면 $0 \le \lVert q - p \rVert \le \ell(\Gamma)$이다.
   - (v) $m$이 자연수이고 $q_0, \dots, q_m \in \mathbb{R}^n$이면, $q_0, \dots, q_m$을 차례로 잇는 꺾은선의 길이는 $j$번째 항이 $\lVert q_j - q_{j-1} \rVert$인 합 $\sum_{j=1}^{m} \lVert q_j - q_{j-1} \rVert$이다.
7. (조각마다 연속미분가능한 곡선) $a < b$이고 곡선 $\gamma : [a, b] \to \mathbb{R}^n$이 $[a, b]$의 분할 $P$에 대해서도 분할 $Q$에 대해서도 조각마다 연속미분가능하면 $\ell(\gamma_P) = \ell(\gamma_Q)$이다. 그래서 $[a, b]$ 위의 조각마다 연속미분가능한 곡선 $\gamma$에 대하여, $\gamma$가 조각마다 연속미분가능해지는 분할 $P$ 하나를 잡아 $\ell(\gamma) = \ell(\gamma_P)$로 정하면 이 수는 $P$에 무관하다. 이것을 $\gamma$의 **길이**라 한다. $\gamma$가 $[a, b]$ 위의 연속미분가능한 곡선이면 이 수는 앞에서 정한 $\ell(\gamma)$와 같다.
8. (그래프 곡선) $u : [a, b] \to \mathbb{R}$가 연속미분가능한 실함수이면, $u$의 그래프 곡선 $\beta$와 좌표를 뒤바꾼 그래프 곡선 $\hat{\beta}$([[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 (8))의 길이는 모두
   $$
   \begin{aligned}
   \ell(\beta) &= \ell(\hat{\beta}) \\
   &= \int_a^b \sqrt{1 + u'(x)^2}\,dx
   \end{aligned}
   $$
   이다.

길이 $\ell(\gamma)$는 곡선이라는 함수에 정한 수이고 상인 점의 집합에 정한 수가 아니다. 복소해석의 경로의 길이 $\ell(\gamma)$(값이 복소수인 C¹ 경로)와 같은 글자와 같은 꼴의 식을 쓰지만 다른 대상에 정한 수이다.
:::

:::english
Let $a < b$ and let $\gamma : [a, b] \to \mathbb{R}^n$ be a continuously differentiable curve on $[a, b]$; $\mathbb{R}^n$ carries the standard inner product and its norm. The function with value $\lVert \gamma'(t) \rVert$ at $t$ is continuous and Riemann integrable, and the **length** of $\gamma$ is
$$
\ell(\gamma) = \int_a^b \lVert \gamma'(t) \rVert\,dt.
$$
The **length** of a chain of curves $\Gamma = (\gamma_1, \dots, \gamma_k)$ is $\ell(\Gamma) = \sum_{j=1}^{k} \ell(\gamma_j)$.

The following hold; in (1)–(5) and (8), $\gamma : [a, b] \to \mathbb{R}^n$ is a continuously differentiable curve on $[a, b]$.

1. (Distance between endpoints) $0 \le \ell(\gamma)$ and $\lVert \gamma(b) - \gamma(a) \rVert \le \ell(\gamma)$.
2. (Splitting and restriction) For $a < c < b$, $\ell(\gamma) = \ell(\gamma|_{[a, c]}) + \ell(\gamma|_{[c, b]})$. For $a \le c < d \le b$, $\ell(\gamma|_{[c, d]}) = \int_c^d \lVert \gamma'(t) \rVert\,dt \le \ell(\gamma)$ and $\lVert \gamma(d) - \gamma(c) \rVert \le \ell(\gamma|_{[c, d]})$.
3. (Curves of length zero) $\ell(\gamma) = 0$ exactly when $\gamma$ is a constant curve.
4. (Segments and reversal) $\ell(\sigma_{p,q}) = \lVert q - p \rVert$ for $p$, $q \in \mathbb{R}^n$, and $\ell(\gamma^-) = \ell(\gamma)$.
5. (Reparametrization) Let $c < d$ and let $h : [c, d] \to [a, b]$ be continuously differentiable as a real function on $[c, d]$.
   - (i) $\ell(\gamma \circ h) = \int_c^d |h'(s)|\,\lVert \gamma'(h(s)) \rVert\,ds$.
   - (ii) If $h$ preserves the endpoints and $0 \le h'(s)$ for all $s$, or $h$ swaps the endpoints and $h'(s) \le 0$ for all $s$, then $\ell(\gamma \circ h) = \ell(\gamma)$. In particular the linear reparametrizations $\lambda$, $\mu$ preserve length.
   - (iii) If $h$ preserves or swaps the endpoints, then $\ell(\gamma) \le \ell(\gamma \circ h)$.
6. (Chains) Let $\Gamma = (\gamma_1, \dots, \gamma_k)$ be a chain of curves.
   - (i) $\ell((\gamma)) = \ell(\gamma)$ for a continuously differentiable curve $\gamma$.
   - (ii) If the terminal point of $\Gamma$ is the initial point of a chain $\Delta$, the joined chain has length $\ell(\Gamma) + \ell(\Delta)$.
   - (iii) $\ell(\Gamma^-) = \ell(\Gamma)$.
   - (iv) If $\Gamma$ goes from $p$ to $q$, then $0 \le \lVert q - p \rVert \le \ell(\Gamma)$.
   - (v) The polygonal chain through $q_0, \dots, q_m$ has length $\sum_{j=1}^{m} \lVert q_j - q_{j-1} \rVert$.
7. (Piecewise continuously differentiable curves) If $\gamma : [a, b] \to \mathbb{R}^n$ is piecewise continuously differentiable with respect to partitions $P$ and $Q$, then $\ell(\gamma_P) = \ell(\gamma_Q)$. This common value is called the **length** $\ell(\gamma)$ of a piecewise continuously differentiable curve; for a continuously differentiable curve it agrees with the length defined above.
8. (Graph curves) If $u : [a, b] \to \mathbb{R}$ is continuously differentiable, the graph curve $\beta$ of $u$ and the graph curve $\hat{\beta}$ with swapped coordinates both have length $\int_a^b \sqrt{1 + u'(x)^2}\,dx$.

The length $\ell(\gamma)$ is a number attached to the curve as a function, not to its image. It uses the same letter and the same form of formula as the length of a complex-valued C¹ path in complex analysis, but it is attached to a different kind of object.
:::

## 직관

$\lVert \gamma'(t) \rVert$는 시각 $t$에서 움직이는 점의 속력이고, 길이는 속력을 시간에 대해 적분한 값, 곧 점이 실제로 움직인 거리입니다. 그래서 곡선이 같은 선분을 두 번 지나가면 그 거리도 두 번 셉니다. 길이는 지나간 자리(상)의 크기가 아니라 움직임의 기록에 붙은 수입니다.

(1)의 $\lVert \gamma(b) - \gamma(a) \rVert \le \ell(\gamma)$는 "두 점을 잇는 가장 짧은 길은 선분"이라는 말의 한쪽입니다. 증명에서는 $v = \gamma(b) - \gamma(a)$ 방향의 성분 $\langle \gamma(t), v \rangle$이 늘어나는 빠르기가 속력에 $\lVert v \rVert$를 곱한 것보다 크지 않다는 것(코시–슈바르츠)을 적분합니다. (4)에 의해 선분 곡선에서는 등호가 성립합니다.

다시 매기기는 같은 길을 다른 시간표로 걷는 것입니다. 처음부터 끝까지 앞으로만 가면(끝점을 지키고 $h' \ge 0$) 움직인 거리는 그대로이지만, 도중에 되돌아갔다가 다시 오면 되돌아간 거리만큼 길이가 늘어납니다. (5)의 (iii)은 끝점을 지키는 다시 매기기가 길이를 줄일 수는 없다는 뜻입니다.

## 증명

:::idea
피적분함수 $\lVert \gamma' \rVert$의 연속에서 적분가능성을 얻고, 나머지는 적분의 성질(단조, 선형, 구간 덧셈, 치환적분)을 그대로 옮긴 것입니다. (1)은 실함수 $\langle \gamma(t), v \rangle$에 미적분의 기본정리와 코시–슈바르츠를 쓰고, (7)은 점을 하나씩 더하는 세분에 대한 귀납입니다.
:::

:::hint
(3)의 "길이가 $0$이면 상수"는 (2)의 $\lVert \gamma(t) - \gamma(a) \rVert \le \ell(\gamma|_{[a, t]}) \le \ell(\gamma)$에서 바로 나옵니다. "$0$ 이상인 연속함수의 적분이 $0$이면 함수가 $0$"을 따로 쓰지 않아도 됩니다.
:::

:::proof
"곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], "닫힌 곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], "곡선열 (n)"은 [[chain-of-curves|곡선열]], "다시 매기기 (n)"은 [[reparametrization-of-a-curve|곡선의 다시 매기기]], "조각 (n)"은 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 번호이다. "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]], "단조 (n)", "선형 (n)", "덧셈 (n)"은 차례로 [[monotonicity-of-the-integral|적분의 단조성]], [[linearity-of-the-integral|적분의 선형성]], [[additivity-of-the-integral|적분의 구간 덧셈]]의 번호이다.

**정의의 피적분함수.** 닫힌 곡선 (2)에 의해 $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 함수 $v_\gamma : [a, b] \to \mathbb{R}$는 연속이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 해석학 입문의 뜻의 연속함수이다. [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 $v_\gamma$는 리만 적분가능하다. 아래에서 이 함수를 $v_\gamma$로 쓴다. 노름 (1)에 의해 모든 $t$에서 $0 \le v_\gamma(t)$이다.

**1의 증명.** 단조 (4)에 의해 $0 \le \ell(\gamma)$이다. $w = \gamma(b) - \gamma(a)$로 두자. $w = 0_{\mathbb{R}^n}$이면 노름 (1)에 의해 $\lVert w \rVert = 0 \le \ell(\gamma)$이다. $w \ne 0_{\mathbb{R}^n}$이라 하자. 값이 늘 $w$인 상수 곡선 $\omega : [a, b] \to \mathbb{R}^n$은 곡선 (4)에 의해 모든 점에서 미분가능하고 $\omega' = 0_{\mathbb{R}^n}$이다. 곡선 (5)에 의해 $\gamma$도 모든 점에서 미분가능하므로, 곡선 (3)에 의해 실함수 $\varphi = \langle \gamma, \omega \rangle$, 곧 $\varphi(t) = \langle \gamma(t), w \rangle$은 모든 $t \in [a, b]$에서 미분가능하고
$$
\begin{aligned}
\varphi'(t) &= \langle \gamma'(t), w \rangle + \langle \gamma(t), 0_{\mathbb{R}^n} \rangle \\
&= \langle \gamma'(t), w \rangle
\end{aligned}
$$
이다. 닫힌 곡선 (1)에 의해 $\gamma$와 $\gamma'$은 연속이고 상수함수 $\omega$도 연속이므로, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $\varphi$와 $\varphi'$은 연속이다. 앞 문단과 같이 해석학 입문의 뜻으로 옮기면 $\varphi$는 연속함수이고 $\varphi'$은 리만 적분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (1)에 의해
$$
\begin{aligned}
\int_a^b \varphi' &= \varphi(b) - \varphi(a) \\
&= \langle \gamma(b) - \gamma(a), w \rangle = \lVert w \rVert^2
\end{aligned}
$$
이다(표준내적은 내적이므로([[standard-inner-product|표준내적]]의 (1)) 첫째 자리에 대해 선형이고, 노름 (2)). [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 모든 $t$에서 $\varphi'(t) \le \lVert \gamma'(t) \rVert \lVert w \rVert = \lVert w \rVert v_\gamma(t)$이므로, 단조 (3)과 선형 (4)에 의해 $\lVert w \rVert^2 \le \lVert w \rVert\,\ell(\gamma)$이다. 노름 (1)에 의해 $0 < \lVert w \rVert$이므로 양변에 $\lVert w \rVert^{-1}$을 곱하면 [[order-properties-of-reals|실수의 순서 성질]]에 의해 $\lVert w \rVert \le \ell(\gamma)$이다.

**2의 증명.** $a \le c < d \le b$이면 닫힌 곡선 (5)에 의해 $\gamma|_{[c, d]}$는 $[c, d]$ 위의 연속미분가능한 곡선이고 모든 $t \in [c, d]$에서 $(\gamma|_{[c, d]})'(t) = \gamma'(t)$이다. 그래서 $v_{\gamma|_{[c, d]}} = v_\gamma|_{[c, d]}$이고, [[riemann-integral]]의 (4)에 의해 $\ell(\gamma|_{[c, d]}) = \int_c^d v_\gamma = \int_c^d \lVert \gamma'(t) \rVert\,dt$이다. $a < c < b$이면 덧셈 (1)에 의해 $\ell(\gamma) = \int_a^c v_\gamma + \int_c^b v_\gamma = \ell(\gamma|_{[a, c]}) + \ell(\gamma|_{[c, b]})$이다. 부등식: [[oriented-integral|방향 있는 적분]]의 (2)를 두 번 쓰면 $\ell(\gamma) = \int_a^c v_\gamma + \int_c^d v_\gamma + \int_d^b v_\gamma$이다. $a = c$이면 $\int_a^c v_\gamma = 0$이고 $a < c$이면 단조 (4)에 의해 $0 \le \int_a^c v_\gamma$이며, $\int_d^b v_\gamma$도 같다. 따라서 $\int_c^d v_\gamma \le \ell(\gamma)$이다. 마지막 부등식은 (1)을 곡선 $\gamma|_{[c, d]}$에 쓴 것이다(시작점 $\gamma(c)$, 끝점 $\gamma(d)$).

**3의 증명.** $\gamma$가 상수 곡선이면 곡선 (4)에 의해 모든 $t$에서 $\gamma'(t) = 0_{\mathbb{R}^n}$이고 $v_\gamma$는 값이 $0$인 상수함수이므로 [[riemann-integral]]의 (5)에 의해 $\ell(\gamma) = 0$이다. 거꾸로 $\ell(\gamma) = 0$이라 하고 $t \in [a, b]$라 하자. $t = a$이면 $\gamma(t) = \gamma(a)$이다. $a < t$이면 (2)를 $c = a$, $d = t$에 쓰면 $0 \le \lVert \gamma(t) - \gamma(a) \rVert \le \ell(\gamma|_{[a, t]}) \le \ell(\gamma) = 0$이므로 $\lVert \gamma(t) - \gamma(a) \rVert = 0$이고, 노름 (1)에 의해 $\gamma(t) = \gamma(a)$이다. 따라서 $\gamma$는 상수 곡선이다.

**4의 증명.** 닫힌 곡선 (3)에 의해 모든 $t \in [0, 1]$에서 $\sigma_{p,q}'(t) = q - p$이므로 $v_{\sigma_{p,q}}$는 값이 $\lVert q - p \rVert$인 상수함수이고, [[riemann-integral]]의 (5)에 의해 $\ell(\sigma_{p,q}) = \lVert q - p \rVert(1 - 0) = \lVert q - p \rVert$이다. 뒤집기: 닫힌 곡선 (4)와 노름 (3)에 의해 모든 $t \in [a, b]$에서 $\lVert (\gamma^-)'(t) \rVert = \lVert -\gamma'(a + b - t) \rVert = v_\gamma(a + b - t)$이다. [[change-of-variables|치환적분]]의 (3)을 $I = [a, b]$, $f = v_\gamma$, $m = -1$, $k = a + b$에 쓰면($t \in [a, b]$이면 $-t + a + b \in [a, b]$) $\int_a^b (-1)\,v_\gamma(a + b - t)\,dt = \int_b^a v_\gamma$이고, 방향 있는 적분의 (1)에 의해 오른쪽은 $-\ell(\gamma)$이다. 선형 (4)로 양변에 $-1$을 곱하면 $\ell(\gamma^-) = \int_a^b v_\gamma(a + b - t)\,dt = \ell(\gamma)$이다.

**5의 증명.** 다시 매기기 (1)에 의해 $\gamma \circ h$는 $[c, d]$ 위의 연속미분가능한 곡선이고 $(\gamma \circ h)'(s) = h'(s)\gamma'(h(s))$이므로, 노름 (3)에 의해 $\lVert (\gamma \circ h)'(s) \rVert = |h'(s)|\,v_\gamma(h(s))$이다. 이것이 (i)이다. 치환적분의 (1)을 그 항목의 $[a, b]$ 자리에 $[c, d]$, $g$ 자리에 $h$, $[c, d]$ 자리에 $[a, b]$, $f$ 자리에 $v_\gamma$를 두고 쓰면($h$의 값은 $[a, b]$에 있다) $s$에서의 값이 $v_\gamma(h(s))h'(s)$인 함수는 리만 적분가능하고
$$
\int_c^d v_\gamma(h(s))\,h'(s)\,ds = \int_{h(c)}^{h(d)} v_\gamma
$$
이다. (ii): $h$가 끝점을 지키고 $0 \le h'$이면 $|h'(s)| = h'(s)$이므로 $\ell(\gamma \circ h)$는 위 식의 왼쪽이고 오른쪽은 $\int_a^b v_\gamma = \ell(\gamma)$이다. $h$가 끝점을 맞바꾸고 $h' \le 0$이면 $|h'(s)| = -h'(s)$이므로 선형 (4)에 의해 $\ell(\gamma \circ h) = -\int_b^a v_\gamma = \ell(\gamma)$이다(방향 있는 적분의 (1)). 다시 매기기 (3)에 의해 $\lambda' = r$, $\mu' = -r$이고 $0 < r$이며 $\lambda$는 끝점을 지키고 $\mu$는 맞바꾸므로 $\lambda$, $\mu$에 이것을 쓸 수 있다. (iii): 모든 $s$에서 $0 \le v_\gamma(h(s))$이고 $\pm h'(s) \le |h'(s)|$이므로 $\pm v_\gamma(h(s))h'(s) \le |h'(s)|\,v_\gamma(h(s))$이다. $h$가 끝점을 지키면 부호 $+$로, 맞바꾸면 부호 $-$로 단조 (3)과 선형 (4)를 쓰면, 위 식에 의해 각각 $\ell(\gamma) = \int_a^b v_\gamma \le \ell(\gamma \circ h)$와 $\ell(\gamma) = -\int_b^a v_\gamma \le \ell(\gamma \circ h)$이다.

**6의 증명.** (i): 곡선열 (1)에 의해 $(\gamma)$는 곡선열이고 [[finite-sum-of-reals]]의 (2)에 의해 $\ell((\gamma)) = \ell(\gamma)$이다. (ii): 이은 곡선열의 $j$번째 곡선은 $1 \le j \le k$이면 $\gamma_j$, $1 \le j \le l$이면 $(k + j)$번째가 $\delta_j$이므로(곡선열 (3)), [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (3)에 의해 그 길이는 $\ell(\Gamma) + \ell(\Delta)$이다. (iii): 곡선열 (4)에 의해 $\Gamma^-$의 $j$번째 곡선은 $(\gamma_{k + 1 - j})^-$이고 (4)에 의해 그 길이는 $\ell(\gamma_{k + 1 - j})$이다. $j$를 $k + 1 - j$로 보내는 함수 $\{1, \dots, k\} \to \{1, \dots, k\}$는 자기 자신이 역함수인 전단사이므로 [[rearranging-a-finite-sum|유한 합의 재배열]]의 (2)에 의해 $\ell(\Gamma^-) = \sum_{j=1}^{k} \ell(\gamma_{k + 1 - j}) = \ell(\Gamma)$이다. (iv): $0 \le \lVert q - p \rVert$는 노름 (1)이다. 둘째 부등식을 곡선의 개수 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 1$이면 (i)과 (1)이다. $k$개의 곡선으로 된 모든 곡선열에서 성립한다고 하고 $\Gamma = (\gamma_1, \dots, \gamma_{k+1})$이라 하자. $\Gamma' = (\gamma_1, \dots, \gamma_k)$도 곡선열이고(이웃한 곡선의 조건은 $\Gamma$의 것의 일부이다) 시작점이 $p$, 끝점이 $q' = \gamma_k(b_k) = \gamma_{k+1}(a_{k+1})$이다. [[finite-sum-of-reals]]의 (3), (4)에 의해 $\ell(\Gamma) = \ell(\Gamma') + \ell(\gamma_{k+1})$이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1), 귀납 가정, (1)에 의해
$$
\begin{aligned}
\lVert q - p \rVert &\le \lVert q - q' \rVert + \lVert q' - p \rVert \\
&\le \ell(\gamma_{k+1}) + \ell(\Gamma') = \ell(\Gamma)
\end{aligned}
$$
이다. (v): 꺾은선의 $j$번째 곡선 $\sigma_{q_{j-1}, q_j}$의 길이는 (4)에 의해 $\lVert q_j - q_{j-1} \rVert$이다.

**7의 증명.** 먼저 다음을 보인다. $\gamma$가 $P$에 대해 조각마다 연속미분가능하고 $R$이 $P$의 세분이면, $\gamma$는 $R$에 대해 조각마다 연속미분가능하고 $\ell(\gamma_R) = \ell(\gamma_P)$이다. 앞부분은 조각 (3)의 (ii)이다. 등식을 $R - P$의 원소의 개수 $e$에 대한 수학적 귀납법으로 보인다([[refinement-of-a-partition|분할의 세분]]의 (4)). $e = 0$이면 세분의 (1)에 의해 $R = P$이다. 원소가 $e$개일 때 성립한다고 하고 $R - P$의 원소가 $e + 1$개라 하자. 세분의 (4)에 의해 $R - P$의 원소 $y$가 있고, $R' = R - \{y\}$는 $P$의 세분이며 $R' - P$의 원소는 $e$개이고 $R = R' \cup \{y\}$이다. 귀납 가정에 의해 $\gamma$는 $R'$에 대해 조각마다 연속미분가능하고 $\ell(\gamma_{R'}) = \ell(\gamma_P)$이다. $R'$의 점을 $z_0, \dots, z_m$이라 하고 $z_{k-1} < y < z_k$라 하면, 조각 (3)의 (i)에 의해 $\gamma_R$는 $\gamma_{R'}$의 $k$번째 곡선 $\gamma|_{[z_{k-1}, z_k]}$ 자리에 $\gamma|_{[z_{k-1}, y]}$와 $\gamma|_{[y, z_k]}$를 넣은 곡선열이다. 이 둘은 $\gamma|_{[z_{k-1}, z_k]}$를 $[z_{k-1}, y]$와 $[y, z_k]$로 제한한 것이므로 (2)에 의해 길이의 합이 $\ell(\gamma|_{[z_{k-1}, z_k]})$이다. 그 밖의 곡선은 그대로이므로 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (4)에 의해 $\ell(\gamma_R) - \ell(\gamma_{R'}) = 0$이고 $\ell(\gamma_R) = \ell(\gamma_P)$이다.

이제 $\gamma$가 $P$와 $Q$에 대해 조각마다 연속미분가능하다고 하자. 세분의 (2)에 의해 $P \cup Q$는 $P$와 $Q$의 공통 세분이므로 위의 사실을 두 번 쓰면 $\ell(\gamma_P) = \ell(\gamma_{P \cup Q}) = \ell(\gamma_Q)$이다. 마지막으로 $\gamma$가 연속미분가능한 곡선이면 조각 (2)에 의해 $\gamma$는 $\{a, b\}$에 대해 조각마다 연속미분가능하고 $\gamma_{\{a, b\}} = (\gamma)$이므로, (6)의 (i)에 의해 새로 정한 수는 $\ell((\gamma)) = \ell(\gamma)$이다.

**8의 증명.** 닫힌 곡선 (8)에 의해 모든 $x$에서 $\beta'(x) = (1, u'(x))$이고 $\hat{\beta}'(x) = (u'(x), 1)$이다. 노름 (8)에 의해 두 벡터의 노름은 모두 $\sqrt{1^2 + u'(x)^2} = \sqrt{1 + u'(x)^2}$이므로, 두 곡선의 길이는 정의에 의해 $\int_a^b \sqrt{1 + u'(x)^2}\,dx$이다. $\blacksquare$
:::

## 예시와 반례

:::example[되돌아오는 꺾은선의 길이]
$p \ne q$이면 $p, q, p$를 차례로 잇는 꺾은선 $(\sigma_{p,q}, \sigma_{q,p})$의 길이는 (6)의 (v)에 의해 $\lVert q - p \rVert + \lVert p - q \rVert = 2\lVert q - p \rVert$입니다. 시작점과 끝점이 같으므로 (6)의 (iv)의 왼쪽은 $0$이고, 상은 선분 하나이지만 길이는 그 선분을 두 번 센 값입니다.
:::

:::counterexample[상이 같아도 길이가 다를 수 있다]
$p \ne q$일 때 $\sigma_{p,q}$와 위 예시의 곡선열은 상이 모두 $p$와 $q$를 잇는 선분이지만, 길이는 $\lVert q - p \rVert$와 $2\lVert q - p \rVert$로 다릅니다. 그래서 길이를 상인 점의 집합만으로 정할 수는 없고, 이 항목은 길이를 곡선과 곡선열에 정합니다.
:::

## 확인 질문

:::check[닫힌 곡선의 길이는 $0$인가?]
그렇지 않을 수 있습니다. (3)에 의해 길이가 $0$인 것은 상수 곡선뿐입니다. [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 예시 '끝점이 같은 다시 매기기'의 곡선 $\sigma_{p,q} \circ h$는 닫힌 곡선이고, $p \ne q$이면 값 $\sigma_{p,q}(h(1/2)) = q$가 시작점 $p$와 달라 상수 곡선이 아니므로 길이가 양수입니다.
:::

:::check[(5)의 (ii)에서 $h'$의 부호 조건을 빼면?]
등식이 깨질 수 있고 (iii)의 부등식만 남습니다. [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 예시 '단조가 아닌 다시 매기기'의 $h$는 끝점을 지키지만 $[1/6, 1/2]$에서 $h' \le 0$입니다. 그 곡선 $\sigma_{p,q} \circ h$는 $p$에서 조금 나갔다가 돌아온 뒤 $q$까지 가므로, $p \ne q$이면 되돌아간 만큼 길이가 $\lVert q - p \rVert$보다 깁니다.
:::
