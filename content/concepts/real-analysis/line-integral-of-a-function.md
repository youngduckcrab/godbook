---
title: 함수의 선적분
title_en: Line Integral of a Function
aliases: [함수의 선적분, 호의 길이에 대한 적분, 곡선을 따른 함수의 적분, line integral of a function, path integral of a function, integral with respect to arc length]
kind: definition
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "닫힌구간 위의 연속미분가능한 곡선 γ 와 그 상 위에서 연속인 실숫값 함수 f 에 대하여 ∫_γ f ds = ∫_a^b f(γ(t))‖γ′(t)‖ dt 를 정하고 곡선열에는 합으로 정한다. ∫_γ 1 ds = ℓ(γ), 선형성, 단조성, |∫_γ f ds| ≤ Mℓ(γ) 를 진술하고, 뒤집기와 도함수의 부호가 한쪽인 다시 매기기에서 값이 그대로라는 것, 쪼개기와 곡선열, 조각마다 연속미분가능한 곡선에서 분할에 무관하다는 것을 증명한다."
requires: [interval, absolute-value, real-number-arithmetic, order-properties-of-reals, mathematical-induction, real-function-space, norm-in-inner-product-space, subspace-topology, subspace-and-continuity, function-composition, continuous-map, composition-of-continuous-maps, continuity-of-maps-into-rn, continuity-agrees-with-analysis, metric-subspace-topology, euclidean-metric-on-rn, curves-and-mean-value-inequality, refinement-of-a-partition, riemann-integral, oriented-integral, continuous-implies-integrable, additivity-of-the-integral, linearity-of-the-integral, monotonicity-of-the-integral, change-of-variables, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, rearranging-a-finite-sum, curve-on-a-closed-interval, chain-of-curves, reparametrization-of-a-curve, piecewise-continuously-differentiable-curve, length-of-a-curve, arc-length-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.3소절 Path integral of a function, Definition 9.2.14, Proposition 9.2.15 와 증명 (pp.78–79), Example 9.2.18 뒤 문단의 끝 문장 (p.80); Exercise 9.2.5, Exercise 9.2.6 (p.81)"
    checked: original
    note: "출처 Definition 9.2.14 는 매끄러운 경로 γ : [a, b] → ℝⁿ 과 상 γ([a, b]) 위에 정의된 연속함수 f 에 대하여 ∫_γ f ds := ∫_a^b f(γ(t))‖γ′(t)‖ dt 로 정하고, 변수를 밝힐 때 ∫_γ f(x) ds(x) 로도 쓴다. 이 항목은 γ′ ≠ 0 을 요구하지 않고, f 를 상을 품는 집합 S 위의 함수로 두며 '상 위에서 연속'을 제한의 연속으로 정한다. 출처는 조각마다 매끄러운 경로의 정의를 독자에게 남긴다(Definition 9.2.14 뒤 문장, Exercise 9.2.6). (7)은 분할마다의 곡선열의 적분으로 정하고 분할에 무관함을 증명한다. 출처 Proposition 9.2.15 는 조각마다 매끄러운 다시 매기기에서 ∫_{γ∘h} f ds = ∫_γ f ds 라고 진술하고, 방향을 지키며 매끄러운 경우를 치환적분으로 증명하며, 방향을 뒤집는 경우는 '적분의 끝이 바뀌지만 h′ 을 노름 안으로 넣으려면 음의 부호를 붙여야 한다'고만 적고 나머지를 Exercise 9.2.5 로 남긴다. (5)의 (ii)는 같은 치환적분이고, 출처의 다시 매기기(Definition 9.2.5, p.73: h′ ≠ 0 인 전단사)보다 넓게 h′ ≥ 0 또는 h′ ≤ 0 만 가정한다. 출처는 9.2.3소절 첫 문단에서 이 적분을 호의 길이 측도(arc-length measure) ds 에 대한 적분이라 부르고 경로 위에 세운 울타리의 넓이로 그린다(Figure 9.7). 출처 Definition 9.2.17 은 길이를 ∫_γ ds 로 적는다. (1)의 ∫_γ 1 ds = ℓ(γ) 는 이것과 같은 식이다. 속력이 늘 1 인 곡선에서 ∫_γ f ds 가 ∫_a^b f(γ(t)) dt 와 같다는 것(둘째 확인 질문)은 출처 9.2.3소절 끝 문장(p.80, 호의 길이 매개화 γ : [0, r] → ℝⁿ 에서 ∫_γ f ds = ∫_0^r f(γ(s)) ds 로 쓰는 것이 흔하다)과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^n$과 그 노름 $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]]의 것이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 연속미분가능한 곡선, 그 상, 뒤집은 곡선 $\gamma^-$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열, 그 상, 이은 곡선열, 뒤집은 곡선열 $\Gamma^-$는 [[chain-of-curves|곡선열]]의 것이다. 다시 매긴 곡선과 "끝점을 지키는", "끝점을 맞바꾸는"은 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이고, 조각마다 연속미분가능한 곡선과 $\gamma_P$는 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 것이며, 길이 $\ell(\gamma)$, $\ell(\Gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이다. 리만 적분과 적분 변수의 약속은 [[riemann-integral]]의 것이고, 유한 합과 범위에서만 정해진 항의 합은 [[finite-sum-of-reals]]의 것이다.

**상 위에서 연속.** $K \subseteq S \subseteq \mathbb{R}^n$이고 $f : S \to \mathbb{R}$라 하자. $f$가 **$K$ 위에서 연속**이라는 것은 정확히 제한 $f|_K : K \to \mathbb{R}$가 연속일 때이다. $f : S \to \mathbb{R}$가 연속이면 $S$의 모든 부분집합 $K$ 위에서 연속이다([[subspace-and-continuity]]의 (2)).

**함수의 선적분.** $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$이 $[a, b]$ 위의 연속미분가능한 곡선이며 $K = \gamma([a, b])$가 그 상이라 하자. $K \subseteq S \subseteq \mathbb{R}^n$이고 $f : S \to \mathbb{R}$가 $K$ 위에서 연속이면, $t$에서의 값이 $f(\gamma(t))\,\lVert \gamma'(t) \rVert$인 함수 $[a, b] \to \mathbb{R}$는 연속이고 리만 적분가능하다(아래 증명). 실수
$$
\int_\gamma f\,ds = \int_a^b f(\gamma(t))\,\lVert \gamma'(t) \rVert\,dt
$$
를 $\gamma$를 따른 $f$의 **선적분**(line integral), 또는 **호의 길이에 대한 적분**이라 하고 $\int_\gamma f(x)\,ds$로도 쓴다. 글자 $x$와 $ds$는 이 기호 안에서만 쓰는 이름이고, "$\int_\gamma (x\text{에 대한 식})\,ds$"는 $S$의 각 $x$에서의 값이 그 식인 함수의 선적분을 뜻한다. $S = K$여도 된다.

**곡선열을 따른 선적분.** $\Gamma = (\gamma_1, \dots, \gamma_k)$가 곡선열이고, $\Gamma$의 상이 $S$의 부분집합이며 $f : S \to \mathbb{R}$가 모든 $j$에서 $\gamma_j$의 상 위에서 연속이면
$$
\int_\Gamma f\,ds = \sum_{j=1}^{k} \int_{\gamma_j} f\,ds
$$
로 정한다(범위에서만 정해진 항의 합).

다음이 성립한다. (1)–(6)에서 $\gamma : [a, b] \to \mathbb{R}^n$은 $[a, b]$ 위의 연속미분가능한 곡선, $K$는 그 상이고, $K \subseteq S \subseteq \mathbb{R}^n$이며, $f, g : S \to \mathbb{R}$는 $K$ 위에서 연속이다.

1. (상수함수와 길이) 실수 $c$에 대하여 $S$ 위의 값이 $c$인 상수함수의 선적분은 $\int_\gamma c\,ds = c\,\ell(\gamma)$이다. 특히 $\int_\gamma 1\,ds = \ell(\gamma)$이다.
2. (선형성) 실수 $\alpha$, $\beta$에 대하여 $x$에서의 값이 $\alpha f(x) + \beta g(x)$인 함수 $S \to \mathbb{R}$는 $K$ 위에서 연속이고
   $$
   \begin{aligned}
   &\int_\gamma (\alpha f(x) + \beta g(x))\,ds \\
   &\quad = \alpha \int_\gamma f\,ds + \beta \int_\gamma g\,ds
   \end{aligned}
   $$
   이다.
3. (단조성과 어림) 모든 $x \in K$에서 $f(x) \le g(x)$이면 $\int_\gamma f\,ds \le \int_\gamma g\,ds$이다. 모든 $x \in K$에서 $0 \le f(x)$이면 $0 \le \int_\gamma f\,ds$이다. 실수 $M$이 모든 $x \in K$에서 $|f(x)| \le M$을 만족하면
   $$
   \left|\int_\gamma f\,ds\right| \le M\,\ell(\gamma)
   $$
   이다.
4. (뒤집기) $\int_{\gamma^-} f\,ds = \int_\gamma f\,ds$이다.
5. (다시 매기기) $c < d$인 실수 $c$, $d$와 함수 $h : [c, d] \to [a, b]$가 있어 $h$를 $[c, d]$ 위의 실함수로 본 것이 연속미분가능하다고 하자.
   - (i) $\gamma \circ h$의 상은 $K$의 부분집합이고 $f$는 그 위에서 연속이며
     $$
     \begin{aligned}
     &\int_{\gamma \circ h} f\,ds \\
     &\quad = \int_c^d f(\gamma(h(s)))\,|h'(s)| \\
     &\qquad\qquad \cdot \lVert \gamma'(h(s)) \rVert\,ds
     \end{aligned}
     $$
     이다. 여기서 오른쪽의 글자 $s$는 적분 변수이다.
   - (ii) $h$가 끝점을 지키고 모든 $s \in [c, d]$에서 $0 \le h'(s)$이거나, $h$가 끝점을 맞바꾸고 모든 $s \in [c, d]$에서 $h'(s) \le 0$이면 $\int_{\gamma \circ h} f\,ds = \int_\gamma f\,ds$이다.
6. (쪼개기) $a < c < b$인 실수 $c$에 대하여 $f$는 $\gamma|_{[a, c]}$와 $\gamma|_{[c, b]}$의 상 위에서 연속이고
   $$
   \int_\gamma f\,ds = \int_{\gamma|_{[a, c]}} f\,ds + \int_{\gamma|_{[c, b]}} f\,ds
   $$
   이다.
7. (곡선열과 조각마다 연속미분가능한 곡선) $\Gamma = (\gamma_1, \dots, \gamma_k)$가 곡선열이고 $f : S \to \mathbb{R}$가 모든 $\gamma_j$의 상 위에서 연속이라 하자.
   - (i) $[a, b]$ 위의 연속미분가능한 곡선 $\gamma$에 대하여 $\int_{(\gamma)} f\,ds = \int_\gamma f\,ds$이다.
   - (ii) $\Delta = (\delta_1, \dots, \delta_l)$이 곡선열이고 $\Gamma$의 끝점이 $\Delta$의 시작점이며 $f$가 모든 $\delta_j$의 상 위에서도 연속이면, $\Gamma$와 $\Delta$를 이은 곡선열을 따른 선적분은 $\int_\Gamma f\,ds + \int_\Delta f\,ds$이다.
   - (iii) $\int_{\Gamma^-} f\,ds = \int_\Gamma f\,ds$이다.
   - (iv) 모든 $j$의 상의 점 $x$에서 $|f(x)| \le M$이면 $\left|\int_\Gamma f\,ds\right| \le M\,\ell(\Gamma)$이고, $f$가 값이 $1$인 상수함수이면 $\int_\Gamma f\,ds = \ell(\Gamma)$이다.
   - (v) $a < b$이고 곡선 $\gamma : [a, b] \to \mathbb{R}^n$이 $[a, b]$의 분할 $P$에 대해서도 $Q$에 대해서도 조각마다 연속미분가능하며, $\gamma([a, b]) \subseteq S$이고 $f$가 $\gamma([a, b])$ 위에서 연속이면 $\int_{\gamma_P} f\,ds = \int_{\gamma_Q} f\,ds$이다. 이 공통값을 $\int_\gamma f\,ds$로 쓴다. $\gamma$가 연속미분가능한 곡선이면 (i)에 의해 앞에서 정한 $\int_\gamma f\,ds$와 같다.

$ds$가 붙은 이 선적분은 복소해석의 경로 적분 $\int_\gamma f$(값이 복소수인 함수와 C¹ 경로, $\gamma'$을 곱한다)와 다른 것이다.
:::

:::english
Let $a < b$, let $\gamma : [a, b] \to \mathbb{R}^n$ be a continuously differentiable curve with image $K$, and let $K \subseteq S \subseteq \mathbb{R}^n$. A function $f : S \to \mathbb{R}$ is **continuous on $K$** if $f|_K$ is continuous. For such $f$, the **line integral** (integral with respect to arc length) of $f$ along $\gamma$ is
$$
\int_\gamma f\,ds = \int_a^b f(\gamma(t))\,\lVert \gamma'(t) \rVert\,dt,
$$
and along a chain of curves $\Gamma = (\gamma_1, \dots, \gamma_k)$ it is $\sum_{j=1}^{k} \int_{\gamma_j} f\,ds$.

1. $\int_\gamma c\,ds = c\,\ell(\gamma)$; in particular $\int_\gamma 1\,ds = \ell(\gamma)$.
2. (Linearity) $\int_\gamma (\alpha f + \beta g)\,ds = \alpha \int_\gamma f\,ds + \beta \int_\gamma g\,ds$.
3. (Monotonicity and estimate) If $f \le g$ on $K$ then $\int_\gamma f\,ds \le \int_\gamma g\,ds$; if $0 \le f$ on $K$ the integral is nonnegative; if $|f| \le M$ on $K$ then $\left|\int_\gamma f\,ds\right| \le M\,\ell(\gamma)$.
4. (Reversal) $\int_{\gamma^-} f\,ds = \int_\gamma f\,ds$.
5. (Reparametrization) For a continuously differentiable $h : [c, d] \to [a, b]$: (i) $\int_{\gamma \circ h} f\,ds = \int_c^d f(\gamma(h(s)))\,|h'(s)|\,\lVert \gamma'(h(s)) \rVert\,ds$; (ii) if $h$ preserves the endpoints with $h' \ge 0$, or swaps them with $h' \le 0$, then $\int_{\gamma \circ h} f\,ds = \int_\gamma f\,ds$.
6. (Splitting) For $a < c < b$, $\int_\gamma f\,ds = \int_{\gamma|_{[a, c]}} f\,ds + \int_{\gamma|_{[c, b]}} f\,ds$.
7. (Chains and piecewise curves) $\int_{(\gamma)} f\,ds = \int_\gamma f\,ds$; the integral along a joined chain is the sum; $\int_{\Gamma^-} f\,ds = \int_\Gamma f\,ds$; $\left|\int_\Gamma f\,ds\right| \le M\,\ell(\Gamma)$ when $|f| \le M$ on the image and $\int_\Gamma 1\,ds = \ell(\Gamma)$; for a curve piecewise continuously differentiable with respect to $P$ and $Q$, $\int_{\gamma_P} f\,ds = \int_{\gamma_Q} f\,ds$, and this common value is written $\int_\gamma f\,ds$.

This line integral, written with $ds$, differs from the path integral $\int_\gamma f$ of complex analysis.
:::

## 직관

곡선 위의 각 점에 높이 $f(x)$를 주고, 곡선을 따라 그 높이만큼의 울타리를 세웠다고 생각해 봅시다. 시각 $t$부터 아주 짧은 시간 동안 점은 거리 $\lVert \gamma'(t) \rVert$만큼씩 움직이므로, 그동안 지나간 울타리 조각의 넓이는 대략 $f(\gamma(t))\lVert \gamma'(t) \rVert$에 시간을 곱한 값입니다. 이것을 모두 더한 것이 선적분이고, $f$가 늘 $1$이면 움직인 거리, 곧 길이가 됩니다.

곡선을 거꾸로 걸어도 지나간 울타리는 같으므로 값이 그대로입니다((4)). 반면 도중에 되돌아가면 같은 울타리 조각을 다시 지나 그 넓이를 한 번 더 셉니다. 그래서 (5)의 (ii)에는 $h'$의 부호가 한쪽이라는 조건이 있습니다.

## 증명

:::idea
피적분함수의 연속은 공역을 상으로 줄인 곡선과 $f|_K$의 합성입니다. 나머지는 곡선의 길이의 증명과 같은 길을 피적분함수에 $f(\gamma(t))$를 곱해 따라갑니다. 선형·단조는 적분의 성질이고, 뒤집기와 다시 매기기는 치환적분, 분할에 무관하다는 것은 점을 하나씩 더하는 세분에 대한 귀납입니다.
:::

:::proof
"닫힌 곡선 (n)", "곡선열 (n)", "다시 매기기 (n)", "조각 (n)", "길이 (n)"은 차례로 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], [[chain-of-curves|곡선열]], [[reparametrization-of-a-curve|곡선의 다시 매기기]], [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]], [[length-of-a-curve|곡선의 길이]]의 번호이다. "단조 (n)", "선형 (n)", "덧셈 (n)"은 차례로 [[monotonicity-of-the-integral|적분의 단조성]], [[linearity-of-the-integral|적분의 선형성]], [[additivity-of-the-integral|적분의 구간 덧셈]]의 번호이다. 곡선의 길이의 증명처럼 $v_\gamma(t) = \lVert \gamma'(t) \rVert$로 쓴다.

**정의의 피적분함수.** 닫힌 곡선 (1)에 의해 $\gamma$는 연속이고 모든 $t$에서 $\gamma(t) \in K$이므로, [[subspace-and-continuity]]의 (3)의 (i)에 의해 공역을 $K$로 줄인 $\gamma_K : [a, b] \to K$는 연속이다. [[function-composition|합성]]의 값에 의해 $t$에서의 값이 $f(\gamma(t))$인 함수는 $f|_K \circ \gamma_K$이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. 이 함수를 $F_\gamma$로 쓰자. 닫힌 곡선 (2)에 의해 $v_\gamma$도 연속이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 곱 $F_\gamma v_\gamma$는 연속이다. [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)과 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 $F_\gamma$, $v_\gamma$, $F_\gamma v_\gamma$는 리만 적분가능하다. 곡선열을 따른 선적분은 이것을 $\gamma_j$마다 쓴 실수의 합이다.

**1의 증명.** $F_\gamma$가 값이 $c$인 상수함수이므로 선형 (4)에 의해 $\int_a^b c\,v_\gamma = c\int_a^b v_\gamma = c\,\ell(\gamma)$이다.

**2의 증명.** $x$에서의 값이 $\alpha f(x) + \beta g(x)$인 함수를 $f_1$이라 하면 $f_1|_K$의 $x$에서의 값은 $\alpha f|_K(x) + \beta g|_K(x)$이고, $K$에 $\mathbb{R}^n$의 거리의 부분공간 거리를 주면 그 거리위상은 부분공간 위상이므로([[metric-subspace-topology|거리공간의 부분공간 위상]]의 (2)), ℝᵐ 값 함수의 연속의 (2)를 거리공간 $K$에 쓰면($\alpha$, $\beta$는 상수함수) $f_1|_K$는 연속이다. $F_\gamma$의 자리에서 $f_1(\gamma(t))v_\gamma(t) = \alpha f(\gamma(t))v_\gamma(t) + \beta g(\gamma(t))v_\gamma(t)$이므로 선형 (4)에 의해 등식이 성립한다.

**3의 증명.** 모든 $x \in K$에서 $f(x) \le g(x)$이면, 모든 $t$에서 $\gamma(t) \in K$이고 $0 \le v_\gamma(t)$이므로 $f(\gamma(t))v_\gamma(t) \le g(\gamma(t))v_\gamma(t)$이고([[order-properties-of-reals|실수의 순서 성질]]) 단조 (3)에 의해 부등식이 성립한다. $g$ 자리에 값이 $0$인 상수함수를 두면 둘째 문장이다. $|f(x)| \le M$이면 $-M \le f(x) \le M$이므로([[absolute-value|절댓값]]) 첫 문장과 (1)에 의해 $-M\,\ell(\gamma) \le \int_\gamma f\,ds \le M\,\ell(\gamma)$이고, 절댓값의 성질에 의해 마지막 부등식이 성립한다.

**4의 증명.** 닫힌 곡선 (4)에 의해 $\gamma^-$의 상은 $K$이고, $t \in [a, b]$에서 $\gamma^-(t) = \gamma(a + b - t)$이며 길이 (4)의 증명처럼 $v_{\gamma^-}(t) = v_\gamma(a + b - t)$이다. 그래서 $\gamma^-$를 따른 피적분함수의 $t$에서의 값은 $G(a + b - t)$이다. 여기서 $G = F_\gamma v_\gamma$는 연속함수이다. 길이 (4)의 증명에서 $v_\gamma$ 자리에 $G$를 두고 [[change-of-variables|치환적분]]의 (3), [[oriented-integral|방향 있는 적분]]의 (1), 선형 (4)를 그대로 쓰면 $\int_a^b G(a + b - t)\,dt = \int_a^b G$이다.

**5의 증명.** 다시 매기기 (1)에 의해 $\gamma \circ h$는 연속미분가능한 곡선이고 상은 $K$의 부분집합이며, [[subspace-and-continuity]]의 (2)에 의해 $f|_K$를 그 상으로 제한한 것, 곧 $f$를 그 상으로 제한한 것은 연속이다. 길이 (5)의 증명처럼 $v_{\gamma \circ h}(s) = |h'(s)|\,v_\gamma(h(s))$이므로 정의에 의해 (i)이 성립한다. (ii): 치환적분의 (1)을 그 항목의 $[a, b]$ 자리에 $[c, d]$, $g$ 자리에 $h$, $f$ 자리에 연속함수 $G = F_\gamma v_\gamma : [a, b] \to \mathbb{R}$를 두고 쓰면
$$
\int_c^d G(h(s))\,h'(s)\,ds = \int_{h(c)}^{h(d)} G
$$
이다. $G(h(s)) = f(\gamma(h(s)))\,v_\gamma(h(s))$이므로, $h$가 끝점을 지키고 $0 \le h'$이면 $|h'(s)| = h'(s)$이어서 (i)의 오른쪽은 $\int_a^b G = \int_\gamma f\,ds$이다. $h$가 끝점을 맞바꾸고 $h' \le 0$이면 $|h'(s)| = -h'(s)$이어서 선형 (4)와 방향 있는 적분의 (1)에 의해 (i)의 오른쪽은 $-\int_b^a G = \int_a^b G$이다.

**6의 증명.** 닫힌 곡선 (5)에 의해 $\gamma|_{[a, c]}$와 $\gamma|_{[c, b]}$는 연속미분가능한 곡선이고 그 도함수는 $\gamma'$의 제한이다. 그 상은 $K$의 부분집합이므로 $f$는 그 위에서 연속이다([[subspace-and-continuity]]의 (2)). 두 곡선을 따른 피적분함수는 $G = F_\gamma v_\gamma$를 $[a, c]$와 $[c, b]$로 제한한 것이므로, [[riemann-integral]]의 (4)와 덧셈 (1)에 의해 등식이 성립한다.

**7의 증명.** (i)은 [[finite-sum-of-reals]]의 (2)이다. (ii)는 곡선열 (3)과 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (3)이다. (iii): 곡선열 (4)에 의해 $\Gamma^-$의 $j$번째 곡선은 $(\gamma_{k + 1 - j})^-$이고 그 상은 $\gamma_{k + 1 - j}$의 상이므로 $f$는 그 위에서 연속이며, (4)에 의해 그 선적분은 $\int_{\gamma_{k + 1 - j}} f\,ds$이다. 길이 (6)의 (iii)의 증명처럼 [[rearranging-a-finite-sum|유한 합의 재배열]]의 (2)에 의해 $\int_{\Gamma^-} f\,ds = \int_\Gamma f\,ds$이다. (iv): (3)을 각 $\gamma_j$에 쓰면 $-M\ell(\gamma_j) \le \int_{\gamma_j} f\,ds \le M\ell(\gamma_j)$이므로, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (1), (3)에 의해 $-M\ell(\Gamma) \le \int_\Gamma f\,ds \le M\ell(\Gamma)$이다. 둘째 문장은 (1)을 각 $\gamma_j$에 쓴 것이다.

(v): 길이 (7)의 증명과 같은 귀납을 쓴다. $\gamma$가 $P$에 대해 조각마다 연속미분가능하고 $R$이 $P$의 세분이면 $\int_{\gamma_R} f\,ds = \int_{\gamma_P} f\,ds$임을 $R - P$의 원소의 개수 $e$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 조각 (1)에 의해 $\gamma_P$, $\gamma_R$의 각 곡선의 상은 $\gamma([a, b])$의 부분집합이므로 $f$는 그 위에서 연속이고 두 선적분이 정해진다. $e = 0$이면 $R = P$이다([[refinement-of-a-partition|분할의 세분]]의 (1)). $e + 1$인 경우 세분의 (4)에 의해 $R - P$의 원소 $y$가 있고 $R' = R - \{y\}$는 $P$의 세분이며 $R' - P$의 원소는 $e$개이다. $R'$의 점을 $z_0, \dots, z_m$, $z_{k-1} < y < z_k$라 하면 조각 (3)의 (i)에 의해 $\gamma_R$는 $\gamma_{R'}$의 $k$번째 곡선 $\gamma|_{[z_{k-1}, z_k]}$ 자리에 그 곡선을 $[z_{k-1}, y]$와 $[y, z_k]$로 제한한 두 곡선을 넣은 것이다. (6)에 의해 그 두 곡선을 따른 선적분의 합은 $\int_{\gamma|_{[z_{k-1}, z_k]}} f\,ds$이고, 그 밖의 곡선은 그대로이므로 유한 합의 쪼개기와 첨자 옮기기의 (4)에 의해 $\int_{\gamma_R} f\,ds = \int_{\gamma_{R'}} f\,ds$이며, 귀납 가정에 의해 이것은 $\int_{\gamma_P} f\,ds$이다. 이제 세분의 (2)에 의해 $P \cup Q$는 $P$와 $Q$의 공통 세분이고 조각 (3)의 (ii)에 의해 $\gamma$는 그에 대해 조각마다 연속미분가능하므로, $\int_{\gamma_P} f\,ds = \int_{\gamma_{P \cup Q}} f\,ds = \int_{\gamma_Q} f\,ds$이다. $\gamma$가 연속미분가능한 곡선이면 조각 (2)에 의해 $\gamma_{\{a, b\}} = (\gamma)$이므로 (i)에 의해 마지막 문장이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[선분 위의 곱 함수]
$p = (0, 0)$, $q = (3, 4)$이고 $f : \mathbb{R}^2 \to \mathbb{R}$를 $f(x) = x_1 x_2$로 정하면 $f$는 연속입니다. $\sigma_{p,q}(t) = (3t, 4t)$, $\lVert \sigma_{p,q}'(t) \rVert = \lVert (3, 4) \rVert = 5$이므로
$$
\begin{aligned}
\int_{\sigma_{p,q}} f\,ds &= \int_0^1 (3t)(4t) \cdot 5\,dt \\
&= 60 \cdot \frac{1}{3} = 20
\end{aligned}
$$
입니다. (4)에 의해 $\sigma_{q,p}$를 따라도 $20$입니다. (3)의 어림으로는 선분 위에서 $|f| \le 12$이고 길이가 $5$이므로 $|20| \le 60$입니다.
:::

:::counterexample[되돌아가면 값이 바뀐다]
$p = (0, 0)$, $q = (1, 0)$, 함수 $f$가 값이 $1$인 상수함수이고 $h$가 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 예시 '단조가 아닌 다시 매기기'의 $h(s) = s(2s - 1)^2$이면, $h$는 끝점을 지키지만 (1)에 의해 $\int_{\sigma_{p,q} \circ h} 1\,ds = \ell(\sigma_{p,q} \circ h)$이고, [[length-of-a-curve|곡선의 길이]]의 (5)의 (i)에 의해 이것은 $\int_0^1 |h'(s)|\,ds$입니다. $h$는 $[0, 1/6]$에서 $0$부터 $2/27$까지 오르고 $[1/6, 1/2]$에서 $0$까지 내려간 뒤 $[1/2, 1]$에서 $1$까지 오르므로 이 적분은 $2/27 + 2/27 + 1 = 31/27$이고, $\int_{\sigma_{p,q}} 1\,ds = 1$과 다릅니다. (5)의 (ii)에서 $h'$의 부호 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$f$가 $\mathbb{R}^n$ 전체에서 연속이 아니어도 선적분이 정해지는가?]
그렇습니다. 상 $K$ 위에서만 연속이면 됩니다. 예를 들어 $f$가 $K$ 위에서 $0$이고 $K$ 밖에서 아무 값이나 가지면 $\int_\gamma f\,ds = 0$입니다.
:::

:::check[$\int_\gamma f\,ds$와 [[riemann-integral|리만 적분]] $\int_a^b f(\gamma(t))\,dt$는 언제 같은가?]
모든 $t$에서 $\lVert \gamma'(t) \rVert = 1$이면 정의에 의해 같습니다. 일반적으로는 속력 $\lVert \gamma'(t) \rVert$를 곱한 것이 다릅니다. [[arc-length-function|호의 길이 함수]]의 (3)에 의해 $\gamma' \ne 0$인 곡선은 속력이 $1$인 곡선으로 다시 매길 수 있고, (5)의 (ii)에 의해 선적분은 그대로입니다.
:::
