---
title: 극한의 합성
title_en: Limit of a Composition
aliases: [합성함수의 극한, 합성의 극한, limit of composition]
kind: theorem
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: "안쪽 함수 f 가 자리 α 에서 β 로 가고 바깥 함수 g 가 β 에서 L 로 수렴하면(또는 ±∞ 로 발산하면) g ∘ f 도 α 에서 그렇다. 바깥 함수가 연속일 때, 안쪽 함수가 극한값을 갖지 않을 때, 한쪽에서 다가갈 때, 안쪽 함수가 ±∞ 로 발산할 때를 한 꼴로 진술한다."
requires: [function-composition, interval, real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, upper-bound-and-supremum, power-of-a-real-number, real-valued-function, cluster-point, limit-of-a-function, limit-laws-for-functions, continuous-function, function-diverges-to-infinity]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 3.1.5절 Exercises, Exercise 3.1.9, 3.1.14 (p.120–121); 3.5.3절 Compositions, Proposition 3.5.8, Example 3.5.9 (p.147); 3.5.4절 Exercise 3.5.3 (p.148)
    checked: original
    note: "출처의 Proposition 3.5.8(p.147)은 f : A → B, g : B → ℝ, a, b ∈ ℝ ∪ {−∞, ∞} 가 A, B 의 집적점이고 lim_{x→a} f(x) = b, lim_{y→b} g(y) = c(c ∈ ℝ ∪ {−∞, ∞})이며 b ∈ B 이면 g(b) = c 라고 할 때 lim_{x→a} g(f(x)) = c 라는 것이고, 증명은 Exercise 3.5.3 으로 둔다. 실수일 때는 Exercise 3.1.9(p.120)이고, Exercise 3.1.14(p.121, Challenging)는 g(c₂) = L 의 가정이 필요함을 보이라는 것이다. 이 항목의 (3)은 b, L 이 실수일 때의 Exercise 3.1.9 를 α 가 어느 자리여도 되게 한 꼴이고, (2)는 그 가정 대신 '안쪽 함수가 b 를 값으로 갖지 않는다'를 두어 한쪽·±∞ 의 자리를 한 꼴로 묶은 것이다. 반례 '안쪽 함수가 극한값을 계속 갖는 경우'는 Exercise 3.1.14 의 요구와 같은 발상이다. 출처의 Example 3.5.9 는 e^{−x²+x} → 0 을 −x² + x → −∞ 와 e^y → 0(y → −∞)으로 얻으며, 예시 '$(1 + x^2)^{-1}$의 $\\infty$에서의 극한'은 안쪽이 ±∞ 로 발산하는 꼴을 쓰는 같은 발상이다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Infinite Limits, Example 2.1.12 (trench_real_analysis.tex:3537–3556); 연습문제 2.1.15, 2.1.25 (tex:4067–4078, 4177–4186)"
    checked: original
    note: "출처의 Exercise 2.1.25 는 f, g 가 (a, ∞), (c, ∞) 에서 정의되고 x > c 이면 g(x) > a 이며 lim_{x→∞} f(x) = L(−∞ ≤ L ≤ ∞), lim_{x→∞} g(x) = ∞ 이면 lim_{x→∞} f(g(x)) = L 임을 보이라는 것이다. 이 항목의 (2)를 안쪽 함수가 ∞ 에서 ∞ 로 발산하는 경우(β = ∞)에 쓴 것과 같다(이름은 출처의 f, g 가 이 항목의 g, f 이다). 예시 '$(1 + x^2)^{-1}$의 $\\infty$에서의 극한'의 함수는 Exercise 2.1.15 (a)(tex:4067, 1/(x² + 1) 의 x → ∞ 극한을 정의로 구하라)와 같고, 예시 '$(x^2)^{-1}$의 $0$에서의 발산'의 함수는 Example 2.1.12(tex:3537)의 1/x² 이 0 에서 ∞ 로 간다는 것과 같다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 지휘자 확인에서 '충분히 작은 x' 의 정의 중복을 고쳤고, 수열 판정의 역방향 대신 코시 판정법으로 증명했다"
added: 2026-11-29
---

:::statement
합성은 [[function-composition]]의 것이고, 연속은 [[continuous-function]]의 것이다. 극한의 자리, 자리 가까이에서 성립한다는 것, 자리에서 수렴한다는 것과 $\infty$·$-\infty$로 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다. $A$, $B$를 $\mathbb{R}$의 부분집합, $f : A \to B$, $g : B \to \mathbb{R}$를 함수라 하고, $h = g \circ f : A \to \mathbb{R}$, 곧 $h(x) = g(f(x))$로 두자. $B \subseteq \mathbb{R}$이므로 $f$는 $A$ 위의 실함수이기도 하고, $f$의 수렴과 발산은 이 실함수로서의 것이다. $\alpha$를 $A$의 자리라 하자.

**$\alpha$에서 $\beta$로 간다.** $\beta$를 $B$의 자리라 하자. $f$가 **$\alpha$에서 $\beta$로 간다**는 것은 정확히 다음일 때이다.

- $\beta$가 실수 $b$이면: $f$가 $\alpha$에서 $b$로 수렴하고 "$f(x) \ne b$"가 $\alpha$ 가까이에서 성립한다.
- $\beta = b^-$이면: $f$가 $\alpha$에서 $b$로 수렴하고 "$f(x) < b$"가 $\alpha$ 가까이에서 성립한다.
- $\beta = b^+$이면: $f$가 $\alpha$에서 $b$로 수렴하고 "$b < f(x)$"가 $\alpha$ 가까이에서 성립한다.
- $\beta = \infty$이면: $f$가 $\alpha$에서 $\infty$로 발산한다. $\beta = -\infty$이면: $f$가 $\alpha$에서 $-\infty$로 발산한다.

다음이 성립한다. $L$은 실수이다.

1. (바깥 함수가 연속) $f$가 $\alpha$에서 실수 $b$로 수렴하고 $b \in B$이며 $g$가 $b$에서 연속이면, $h$는 $\alpha$에서 $g(b)$로 수렴한다.
2. (안쪽 함수가 자리로 간다) $\beta$가 $B$의 자리이고 $f$가 $\alpha$에서 $\beta$로 간다고 하자.
   - (i) $Q(y)$가 $B$의 원소 $y$에 관한 열린 문장이고 $\beta$ 가까이에서 성립하면, "$Q(f(x))$"는 $\alpha$ 가까이에서 성립한다.
   - (ii) $g$가 $\beta$에서 $L$로 수렴하면 $h$는 $\alpha$에서 $L$로 수렴한다.
   - (iii) $g$가 $\beta$에서 $\infty$($-\infty$)로 발산하면 $h$는 $\alpha$에서 $\infty$($-\infty$)로 발산한다.
3. (바깥 함수의 값이 극한과 같을 때) $f$가 $\alpha$에서 실수 $b$로 수렴하고, $b$가 $B$의 집적점이며, $g$가 $b$에서 $L$로 수렴한다고 하자. $b \notin B$이거나, $b \in B$이고 $g(b) = L$이면, $h$는 $\alpha$에서 $L$로 수렴한다.
:::

:::english
Composition is as in the entry on composition, and continuity as in the entry on continuous functions. Places of limits, holding near a place, convergence at a place and divergence to $\infty$, $-\infty$ are as in the entry on functions diverging to infinity. Let $A$, $B$ be subsets of $\mathbb{R}$, let $f : A \to B$ and $g : B \to \mathbb{R}$ be functions, and put $h = g \circ f : A \to \mathbb{R}$, that is, $h(x) = g(f(x))$. Since $B \subseteq \mathbb{R}$, $f$ is also a real-valued function on $A$, and convergence and divergence of $f$ are meant for this real-valued function. Let $\alpha$ be a place of $A$.

**Going from $\alpha$ to $\beta$.** Let $\beta$ be a place of $B$. $f$ **goes to $\beta$ at $\alpha$** exactly in the following cases.

- If $\beta$ is a real number $b$: $f$ converges to $b$ at $\alpha$ and "$f(x) \ne b$" holds near $\alpha$.
- If $\beta = b^-$: $f$ converges to $b$ at $\alpha$ and "$f(x) < b$" holds near $\alpha$.
- If $\beta = b^+$: $f$ converges to $b$ at $\alpha$ and "$b < f(x)$" holds near $\alpha$.
- If $\beta = \infty$: $f$ diverges to $\infty$ at $\alpha$. If $\beta = -\infty$: $f$ diverges to $-\infty$ at $\alpha$.

The following hold, where $L$ is a real number.

1. (Continuous outer function) If $f$ converges to a real number $b$ at $\alpha$, $b \in B$, and $g$ is continuous at $b$, then $h$ converges to $g(b)$ at $\alpha$.
2. (Inner function going to a place) Suppose $\beta$ is a place of $B$ and $f$ goes to $\beta$ at $\alpha$.
   - (i) If $Q(y)$ is an open sentence about elements $y$ of $B$ that holds near $\beta$, then "$Q(f(x))$" holds near $\alpha$.
   - (ii) If $g$ converges to $L$ at $\beta$, then $h$ converges to $L$ at $\alpha$.
   - (iii) If $g$ diverges to $\infty$ ($-\infty$) at $\beta$, then $h$ diverges to $\infty$ ($-\infty$) at $\alpha$.
3. (Outer value equal to the limit) Suppose $f$ converges to a real number $b$ at $\alpha$, $b$ is a cluster point of $B$, and $g$ converges to $L$ at $b$. If $b \notin B$, or $b \in B$ and $g(b) = L$, then $h$ converges to $L$ at $\alpha$.
:::

## 직관

$x$가 $\alpha$로 갈 때 $f(x)$가 $\beta$로 가고, $y$가 $\beta$로 갈 때 $g(y)$가 $L$로 가면, $g(f(x))$도 $L$로 갈 것입니다. 릴레이 경주에서 첫 주자가 바통을 둘째 주자가 기다리는 구역 안으로 가져다주기만 하면, 둘째 주자가 결승선까지 가져가는 것과 같습니다. 비유의 "기다리는 구역"이 $g$의 $\beta$ 가까이이고, "구역 안으로 가져다준다"가 (2)의 (i)입니다.

조심할 곳은 $\beta$가 실수 $b$일 때입니다. $g$가 $b$에서 $L$로 수렴한다는 것은 $b$ **자신을 뺀** 가까운 점들에 관한 말이므로, $f(x)$가 $b$와 같아지면 $g(f(x)) = g(b)$는 $L$과 다를 수 있습니다(반례 '안쪽 함수가 극한값을 계속 갖는 경우'). 그래서 (2)는 "$f(x) \ne b$"를 요구하고, (1)과 (3)은 대신 $g(b)$가 $L$과 같거나 $b$가 $B$에 없는 경우를 다룹니다.

자리를 한쪽이나 $\pm\infty$로 바꾸어도 증명은 같습니다. 그래서 $\alpha$와 $\beta$를 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 다섯 자리 가운데 어느 것으로 두어도 되게 진술했습니다. 예를 들어 $\alpha = 0^+$, $\beta = \infty$로 두면 $f(x) = x^{-1}$을 안쪽에 넣어 $0^+$에서의 극한을 $\infty$에서의 극한으로 옮길 수 있습니다.

## 증명

:::idea
$g$의 $\beta$ 가까이를 정하는 $\delta_0$이나 $K$를 받아, $f$가 $\alpha$ 가까이에서 그 범위로 들어간다는 것을 $f$의 수렴이나 발산의 정의에서 얻는다. 그것이 (2)의 (i)이고, (ii)와 (iii)은 (i)을 "$|g(y) - L| < \varepsilon$", "$M < g(y)$"에 쓴 것이다.
:::

:::hint
$\beta = b$이면 $g$의 수렴에서 받은 $\delta_0$을 $f$의 수렴의 $\varepsilon$으로 쓴다. "$f(x) \ne b$"가 함께 있어야 $b$ 자신을 피한다.
:::

:::proof
"순서 성질 (n)", "절댓값 (n)"은 [[order-properties-of-reals]], [[absolute-value]]의 번호이고, "자리 (1)"처럼 쓴 것은 [[function-diverges-to-infinity]]의 번호이다. $f(x) \in B$이므로 $Q(f(x))$와 $g(f(x))$는 $A$의 모든 원소 $x$에서 정해진다.

**2의 (i)의 증명.** $\beta$에 따라 나눈다.

- $\beta = b$. "$Q(y)$가 $b$ 가까이에서 성립한다"에 의해 양의 실수 $\delta_0$이 있어 $y \in B$, $y \ne b$, $|y - b| < \delta_0$이면 $Q(y)$이다. $f$가 $\alpha$에서 $b$로 수렴하므로 자리 (1)의 (iv)에 의해 "$|f(x) - b| < \delta_0$"이 $\alpha$ 가까이에서 성립하고, 가정에 의해 "$f(x) \ne b$"도 그렇다. 자리 (1)의 (i)에 의해 둘이 함께 $\alpha$ 가까이에서 성립하고, 그런 $x$에서 $y = f(x)$가 위의 조건을 만족하므로 $Q(f(x))$이다.
- $\beta = b^-$. 양의 실수 $\delta_0$이 있어 $y \in B$, $b - \delta_0 < y < b$이면 $Q(y)$이다. "$|f(x) - b| < \delta_0$"과 "$f(x) < b$"가 함께 $\alpha$ 가까이에서 성립하고, 절댓값 (8)에 의해 그런 $x$에서 $b - \delta_0 < f(x) < b$이므로 $Q(f(x))$이다. $\beta = b^+$는 "$b < f(x)$"와 $f(x) < b + \delta_0$으로 같다.
- $\beta = \infty$. 실수 $K$가 있어 $y \in B$, $K < y$이면 $Q(y)$이다. $f$가 $\alpha$에서 $\infty$로 발산하므로 "$K < f(x)$"가 $\alpha$ 가까이에서 성립하고, 그런 $x$에서 $Q(f(x))$이다. $\beta = -\infty$는 "$f(x) < K$"로 같다.

**2의 (ii)의 증명.** 양의 실수 $\varepsilon$을 잡는다. 자리 (1)의 (iv)에 의해 "$|g(y) - L| < \varepsilon$"이 $\beta$ 가까이에서 성립하므로, (i)에 의해 "$|h(x) - L| < \varepsilon$"이 $\alpha$ 가까이에서 성립한다. 자리 (1)의 (iv)에 의해 $h$는 $\alpha$에서 $L$로 수렴한다.

**2의 (iii)의 증명.** 실수 $M$에 대하여 "$M < g(y)$"가 $\beta$ 가까이에서 성립하므로 (i)에 의해 "$M < h(x)$"가 $\alpha$ 가까이에서 성립한다. $-\infty$는 "$g(y) < M$"으로 같다.

**3의 증명.** 양의 실수 $\varepsilon$을 잡는다. $g$가 $b$에서 $L$로 수렴하므로 양의 실수 $\delta'$이 있어 $y \in B$, $y \ne b$, $|y - b| < \delta'$이면 $|g(y) - L| < \varepsilon$이다. 이 결론은 $y \in B$, $|y - b| < \delta'$인 모든 $y$에서 성립한다. $y = b$이면 $b \in B$이므로 가정에 의해 $g(b) = L$이고 $|g(b) - L| = 0 < \varepsilon$이기 때문이다(절댓값 (2), [[real-number-arithmetic]]의 (K12)의 (v)). 자리 (1)의 (iv)에 의해 "$|f(x) - b| < \delta'$"이 $\alpha$ 가까이에서 성립하고, 그런 $x$에서 $|h(x) - L| < \varepsilon$이다. 따라서 $h$는 $\alpha$에서 $L$로 수렴한다.

**1의 증명.** 양의 실수 $\varepsilon$을 잡는다. $g$가 $b$에서 연속이므로 양의 실수 $\delta'$이 있어 $y \in B$, $|y - b| < \delta'$이면 $|g(y) - g(b)| < \varepsilon$이다. "$|f(x) - b| < \delta'$"이 $\alpha$ 가까이에서 성립하므로 "$|h(x) - g(b)| < \varepsilon$"도 그렇고, 자리 (1)의 (iv)에 의해 $h$는 $\alpha$에서 $g(b)$로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[$(1 + x^2)^{-1}$의 $\infty$에서의 극한]
$h(x) = (1 + x^2)^{-1}$로 정한 $h : \mathbb{R} \to \mathbb{R}$는 $f(x) = 1 + x^2$로 정한 $f : \mathbb{R} \to B$와 $g(y) = y^{-1}$로 정한 $g : B \to \mathbb{R}$의 합성입니다. 여기서 $B = \{y \in \mathbb{R} : 0 < y\}$이고, [[order-properties-of-reals|순서 성질]]의 (5)의 (iii)에 의해 $0 \le x^2$이므로 $0 < 1 + x^2$, 곧 $f(x) \in B$입니다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $x^2 = x \cdot x$이고 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (11)의 (i)에 의해 $i_{\mathbb{R}}$이 $\infty$에서 $\infty$로 발산하므로, 그 (9)의 (iii)("특히")에 의해 $x^2$이 $\infty$로 발산하고, (9)의 (i)에 의해 $1 + x^2$도 $\infty$로 발산합니다. $B$는 위로 유계가 아니고([[archimedean-property]]의 (1)로 얻는 자연수는 양수이므로 $B$의 원소이다), (11)의 (i)에 의해 $i_B$는 $\infty$에서 $\infty$로 발산하며 $B$의 모든 원소가 양수이므로 (10)의 (iii)에 의해 $g = 1/i_B$는 $\infty$에서 $0$으로 수렴합니다. (2)의 (ii)를 $\beta = \infty$로 쓰면 $h$는 $\infty$에서 $0$으로 수렴합니다.
:::

:::example[$(x^2)^{-1}$의 $0$에서의 발산]
$A = \{x \in \mathbb{R} : x \ne 0\}$ 위에서 $h(x) = (x^2)^{-1}$을 생각합니다. $f(x) = x^2$으로 정한 $f : A \to B$($B = \{y : 0 < y\}$, [[order-properties-of-reals]]의 (5)의 (i))는 [[limit-of-a-function]]의 (4)(항등함수)와 [[limit-laws-for-functions|함수의 극한의 성질]]의 (5)(곱)에 의해 $0$에서 $0 \cdot 0 = 0$으로 수렴하고, $A$의 모든 원소에서 $0 < f(x)$입니다. $B_{>0} = B$이고 $0$은 $B$의 집적점이므로([[cluster-point]]의 (5)를 $(0, 1)$에 쓰고 그 (4)) $0^+$는 $B$의 자리이고, $f$는 $0$에서 $0^+$로 갑니다([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (iii)). 그 항목의 (11)의 (ii)에 의해 $g(y) = y^{-1}$은 $0^+$에서 $\infty$로 발산하므로, (2)의 (iii)에 의해 $h$는 $0$에서 $\infty$로 발산합니다. 반례 '$x^{-1}$의 $0$에서의 두 한쪽'(무한대로 발산하는 함수)과 달리 제곱이 양쪽을 같은 쪽으로 보냅니다.
:::

:::counterexample[안쪽 함수가 극한값을 계속 갖는 경우]
$A = B = \mathbb{R}$, $f$를 값이 $0$인 상수함수, $g(0) = 1$이고 $y \ne 0$이면 $g(y) = 0$인 함수라 합시다. $f$는 $0$에서 $0$으로 수렴하고([[limit-of-a-function]]의 (4)), $g$는 $0$ 가까이에서 값이 $0$인 상수함수와 같으므로 그 (5)에 의해 $0$에서 $0$으로 수렴합니다. 그러나 $h = g \circ f$는 값이 $g(0) = 1$인 상수함수여서 $0$에서 $1$로 수렴합니다. $1 \ne 0$입니다. "$f(x) \ne 0$"이 $0$ 가까이에서 성립하지 않고(모든 점에서 $f(x) = 0$), $0 \in B$이지만 $g(0) = 1 \ne 0$이어서 (2)도 (3)도 쓸 수 없습니다.
:::

## 확인 질문

:::check[$g : \mathbb{R} \to \mathbb{R}$가 $-\infty$에서 $L$로 수렴하면 $x$에서의 값이 $g(-x)$인 함수는 $\infty$에서 어떻게 되는가?]
$L$로 수렴합니다. $f(x) = -x$로 정한 $f : \mathbb{R} \to \mathbb{R}$는 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (11)의 (i)과 (9)의 (ii)($k = -1$)에 의해 $\infty$에서 $-\infty$로 발산하므로, $\infty$에서 자리 $-\infty$로 갑니다. (2)의 (ii)를 $\alpha = \infty$, $\beta = -\infty$로 쓰면 됩니다.
:::

:::check[(1)에서 $b$가 $B$의 집적점이 아니어도 되는가?]
됩니다. (1)의 증명은 $g$의 연속만 쓰고 $b$가 $B$의 집적점인지는 쓰지 않습니다. 예를 들어 $B = \{0\} \cup \{y : 1 \le y\}$이고 $f$가 값이 $0$인 상수함수이면, $g$는 $0$에서 연속이고([[continuous-function]]의 (2)) $h$는 값이 $g(0)$인 상수함수여서 $g(0)$으로 수렴합니다.
:::
