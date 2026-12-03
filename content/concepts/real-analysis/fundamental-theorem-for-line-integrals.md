---
title: 선적분의 기본정리
title_en: Fundamental Theorem for Line Integrals
aliases: [선적분의 기본정리, 벡터장의 선적분의 기본정리, 경로 독립, gradient theorem, fundamental theorem of line integrals]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "열린집합 U ⊆ ℝⁿ 위의 벡터장 F 에 퍼텐셜 g 가 있으면, U 안의 연속미분가능한 곡선, 곡선열, 조각마다 연속미분가능한 곡선을 따른 F 의 선적분은 g(끝점) − g(시작점)이다. 따라서 닫힌 곡선열을 따른 선적분은 0 이고, 시작점과 끝점이 같은 두 곡선열의 선적분은 같다. 거꾸로 이 둘 가운데 하나가 깨지면 F 에는 퍼텐셜이 없다."
requires: [interval, real-number-arithmetic, finite-sum-of-reals, standard-inner-product, oriented-integral, continuously-differentiable, fundamental-theorem-of-calculus-first-form, total-derivative, chain-rule-along-a-curve, curve-on-a-closed-interval, chain-of-curves, piecewise-continuously-differentiable-curve, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, potential-of-a-vector-field]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3.1소절 Path independent integrals, Example 9.3.1 (p.83), Proposition 9.3.3 과 증명 (pp.84–85), Proposition 9.3.4 와 증명 (pp.85–86); 9.3.2소절 Vector fields, Definition 9.3.8 뒤 문단 (p.88); 9.3.3소절 Exercises, Exercise 9.3.3 (p.89); 10.6.1소절 Exercises, Exercise 10.6.3, Exercise 10.6.4 (p.133)"
    checked: original
    note: "출처 Proposition 9.3.3 은 경로연결인 열린집합 U 위의 일차 미분형식 ω 에 대하여 ω 의 적분이 경로에 무관한 것과 ω = df 인 연속미분가능한 f 가 있는 것이 같다고 진술하고, 그런 f 가 있으면 ∫_x^y ω = f(y) − f(x) 라고 적는다. 증명의 뒤 방향은 매끄러운 경로 γ 에 대하여 ∫_γ df 의 피적분함수가 d/dt f(γ(t)) 라는 것과 미적분의 기본정리로 f(y) − f(x) 를 얻고, 조각마다 매끄러운 경로는 Exercise 9.3.3 으로 남긴다. 이 항목의 (1)–(3)은 이 방향을 벡터장으로 쓰고 조각마다의 경우를 망원 합으로 증명한 것이며, U 가 경로연결이라는 가정을 쓰지 않는다. 출처 Proposition 9.3.4 는 경로연결인 열린집합에서 ω = df 인 f 가 있는 것과 모든 조각마다 매끄러운 닫힌 경로에서 ∫_γ ω = 0 인 것이 같다고 진술한다. (4)는 그 앞 방향이다. 출처 Definition 9.3.8 뒤 문단은 벡터장 v 에 대하여 ∫_x^y v · dγ 가 경로에 무관한 것과 v = ∇f 인 것이 같다고 적는다. 출처 Exercise 10.6.3 은 두 번 연속미분가능한 f 와 경계가 조각마다 매끄러운 type III 의 유계 영역 V 에 대하여 ∫_{∂V} (∂f/∂x) dx + (∂f/∂y) dy = 0 을 그린 정리로 보이게 한다. 이것은 (4)의 n = 2 인 경우에 해당하는 사실이다. 예시 '퍼텐셜로 그래프 곡선 위의 적분 구하기'의 벡터장 (2xy, x²) 와 퍼텐셜 x²y 는 이 사이트의 '퍼텐셜' 항목의 예시 'n = 2 의 다항식 벡터장'의 것이다. 반례 '한 닫힌 곡선열에서 0 이어도 퍼텐셜이 없을 수 있다'가 x dy 에 퍼텐셜이 없다는 것을 보이는 것은 출처 Example 9.3.1(p.83)이 y dx 의 적분이 경로에 무관하지 않다는 것을 같은 두 점을 잇는 두 경로의 값 0 과 1/6 으로 보이는 것과 같은 종류의 예이고, 그 반례의 x dy 는 출처 Exercise 10.6.4 (b)(p.133)가 원판의 경계를 따라 적분하게 하는 일차 미분형식이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 정사각형 둘레의 회오리 적분(한 변이 ∫_{−1}^{1}(1+s²)⁻¹ds, 그 값이 1 과 2 사이)을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장과 그 선적분 $\int_\gamma F$, $\int_\Gamma F$, 그 표기 $\int_\gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 조각마다 연속미분가능한 곡선을 따른 선적분은 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (4)의 것이며, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이다. 연속미분가능한 곡선과 그 시작점, 끝점, 상, 닫힌 곡선, "$S$ 안의" 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열과 그 시작점, 끝점, 닫힌 곡선열, "$S$ 안의", "$x$에서 $y$로 가는" 곡선열은 [[chain-of-curves|곡선열]]의 것이며, 조각마다 연속미분가능한 곡선과 $\gamma_P$는 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 것이다. 구간 위의 실함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. 아래에서 $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $F$는 $U$ 위의 벡터장이다. (1)–(5)에서는 $g : U \to \mathbb{R}$가 $F$의 퍼텐셜이라 한다.

1. (곡선) $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$이 $U$ 안의 연속미분가능한 곡선이라 하자. $t$에서의 값이 $g(\gamma(t))$인 실함수 $g \circ \gamma : [a, b] \to \mathbb{R}$는 연속미분가능하고, 모든 $t \in [a, b]$에서 $(g \circ \gamma)'(t) = \langle F(\gamma(t)), \gamma'(t) \rangle$이며
   $$
   \int_\gamma F = g(\gamma(b)) - g(\gamma(a))
   $$
   이다.
2. (곡선열) $\Gamma$가 $x$에서 $y$로 가는 $U$ 안의 곡선열이면 $\int_\Gamma F = g(y) - g(x)$이다.
3. (조각마다 연속미분가능한 곡선) $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$이 조각마다 연속미분가능한 곡선이며 $\gamma([a, b]) \subseteq U$이면 $\int_\gamma F = g(\gamma(b)) - g(\gamma(a))$이다.
4. (닫힌 곡선과 곡선열) $U$ 안의 닫힌 연속미분가능한 곡선 $\gamma$, $U$ 안의 닫힌 곡선열 $\Gamma$, 그리고 $\gamma(a) = \gamma(b)$이고 $\gamma([a, b]) \subseteq U$인 조각마다 연속미분가능한 곡선 $\gamma : [a, b] \to \mathbb{R}^n$을 따른 $F$의 선적분은 모두 $0$이다.
5. (경로 독립) $\Gamma$, $\Delta$가 모두 $x$에서 $y$로 가는 $U$ 안의 곡선열이면 $\int_\Gamma F = \int_\Delta F$이다. 또 $p \in U$이고 $\Gamma$가 $p$에서 $x$로 가는 $U$ 안의 곡선열이면 $g(x) = g(p) + \int_\Gamma F$이다.
6. (퍼텐셜이 없다는 판정) $V \subseteq U$가 열린집합이라 하자. 다음 가운데 하나가 성립하면 $V$ 위의 벡터장 $F|_V$에는 퍼텐셜이 없다. 특히 $V = U$로 두면 $F$에는 퍼텐셜이 없다.
   - (i) 시작점이 같고 끝점이 같은 두 $V$ 안의 곡선열 $\Gamma$, $\Delta$가 있어 $\int_\Gamma F \ne \int_\Delta F$이다.
   - (ii) $V$ 안의 닫힌 곡선열 $\Gamma$가 있어 $\int_\Gamma F \ne 0$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $F$ a vector field on $U$. In (1)–(5), let $g : U \to \mathbb{R}$ be a potential of $F$.

1. (Curves) If $\gamma : [a, b] \to \mathbb{R}^n$ is a continuously differentiable curve in $U$, then $g \circ \gamma$ is continuously differentiable with $(g \circ \gamma)'(t) = \langle F(\gamma(t)), \gamma'(t) \rangle$, and $\int_\gamma F = g(\gamma(b)) - g(\gamma(a))$.
2. (Chains) If $\Gamma$ is a chain of curves in $U$ from $x$ to $y$, then $\int_\Gamma F = g(y) - g(x)$.
3. (Piecewise continuously differentiable curves) If $\gamma : [a, b] \to \mathbb{R}^n$ is piecewise continuously differentiable with image in $U$, then $\int_\gamma F = g(\gamma(b)) - g(\gamma(a))$.
4. (Closed curves and chains) The line integral of $F$ along a closed curve, a closed chain, or a closed piecewise continuously differentiable curve in $U$ is $0$.
5. (Path independence) If $\Gamma$ and $\Delta$ are chains in $U$ from $x$ to $y$, then $\int_\Gamma F = \int_\Delta F$. If $\Gamma$ is a chain in $U$ from $p$ to $x$, then $g(x) = g(p) + \int_\Gamma F$.
6. (A test for having no potential) Let $V \subseteq U$ be open. If (i) there are two chains in $V$ with the same initial point and the same terminal point but different line integrals of $F$, or (ii) there is a closed chain in $V$ along which the line integral of $F$ is not $0$, then $F|_V$ has no potential. Taking $V = U$, $F$ has no potential.
:::

## 직관

퍼텐셜 $g$가 있으면 곡선을 따라 $g$의 값이 어떻게 변하는지를 미분으로 알 수 있습니다. 시각 $t$에서 곡선은 $\gamma'(t)$ 쪽으로 움직이고, $g$의 그 방향의 변화율은 $g$의 벡터 $F(\gamma(t))$와 $\gamma'(t)$의 내적입니다. 곧 선적분의 피적분함수는 $g \circ \gamma$의 도함수이고, 미적분의 기본정리에 의해 그 적분은 $g$의 끝값에서 시작값을 뺀 것입니다.

힘이 한 일로 읽으면, 퍼텐셜이 있는 힘이 한 일은 어느 길로 갔는지와 상관없이 출발점과 도착점의 $g$의 차입니다. 출발점으로 되돌아오면 일은 $0$입니다((4)). (6)은 이것을 거꾸로 써서, 끝점이 같은데 값이 다른 두 곡선열이나 값이 $0$이 아닌 닫힌 곡선열 하나를 찾으면 퍼텐셜이 없다는 것을 보입니다.

(1)–(5)에는 $U$가 연결이라는 가정이 없습니다. 연결이 아닌 $U$에서도 퍼텐셜이 있기만 하면 됩니다. 곡선열의 상은 연결이므로 한 곡선열은 $U$의 한 덩어리 안에 머뭅니다.

## 증명

:::idea
(1)은 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)로 $g \circ \gamma$의 도함수가 선적분의 피적분함수임을 보이고 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]을 쓴다. (2)는 곡선마다 (1)을 쓰고 이웃한 항이 지워지는 합(망원 합)을 귀납으로 계산한다. (3)–(6)은 (1), (2)에서 바로 나온다.
:::

:::proof
"벡터장 ($n$)", "선적분의 성질 ($n$)", "다시 매기기 ($n$)", "퍼텐셜 ($n$)", "곡선열 ($n$)", "조각 ($n$)"은 차례로 [[vector-field-and-line-integral|벡터장의 선적분]], [[properties-of-line-integrals|선적분의 성질]], [[reparametrization-and-line-integrals|다시 매기기와 선적분]], [[potential-of-a-vector-field|퍼텐셜]], [[chain-of-curves|곡선열]], [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 번호를 가리킨다.

**1의 증명.** $t \in [a, b]$라 하자. $\gamma$는 $U$ 안의 곡선이므로 모든 $s \in [a, b]$에서 $\gamma(s) \in U$이다. 퍼텐셜 (1)의 (다)에 의해 $g$는 $\gamma(t)$에서 미분가능하고 그 벡터는 $F(\gamma(t))$이다. $[a, b]$는 [[interval|구간]]이고 $\gamma$는 $t$에서 미분가능하므로, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $g \circ \gamma$는 $t$에서 미분가능하고
$$
(g \circ \gamma)'(t) = \langle F(\gamma(t)), \gamma'(t) \rangle
$$
이다. $t$가 $a$나 $b$여도 그 항목의 (1)에 의해 그렇다. 따라서 $g \circ \gamma$는 $[a, b]$ 위의 미분가능한 함수이고, 그 도함수는 $t$에서의 값이 $\langle F(\gamma(t)), \gamma'(t) \rangle$인 함수, 곧 선적분의 피적분함수이다. 벡터장 (1)에 의해 이 함수는 연속이므로 $g \circ \gamma$는 [[continuously-differentiable|연속미분가능한 함수]]이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)를 구간 $[a, b]$, $\alpha = a$, $\beta = b$로 쓰면
$$
\int_a^b (g \circ \gamma)' = g(\gamma(b)) - g(\gamma(a))
$$
이다. $a < b$이므로 왼쪽의 방향 있는 적분은 리만 적분 $\int_a^b \langle F(\gamma(t)), \gamma'(t) \rangle\,dt = \int_\gamma F$이다([[oriented-integral|방향 있는 적분]]의 정의).

**2의 증명.** $\Gamma = (\gamma_1, \dots, \gamma_k)$이고 $\gamma_j$의 정의역이 $[a_j, b_j]$라 하자. $x_0 = \gamma_1(a_1)$로, $1 \le j \le k$에서 $x_j = \gamma_j(b_j)$로 두면 $x_0 = x$, $x_k = y$이고, $2 \le j \le k$이면 곡선열의 정의에 의해 $\gamma_j(a_j) = \gamma_{j-1}(b_{j-1}) = x_{j-1}$이다. 곧 모든 $j$에서 $\gamma_j$의 시작점은 $x_{j-1}$, 끝점은 $x_j$이다. $\gamma_j$의 상은 $\Gamma$의 상의 부분집합이므로 $\gamma_j$는 $U$ 안의 곡선이고, (1)에 의해 $\int_{\gamma_j} F = g(x_j) - g(x_{j-1})$이다.

$1 \le m \le k$인 정수 $m$에 대하여
$$
\begin{aligned}
&\sum_{j=1}^{m} \bigl(g(x_j) - g(x_{j-1})\bigr) \\
&\quad = g(x_m) - g(x_0)
\end{aligned}
$$
임을 $m$에 대한 귀납으로 보인다. $m = 1$이면 [[finite-sum-of-reals]]의 (2)에 의해 왼쪽은 한 항 $g(x_1) - g(x_0)$이다. $m < k$에서 성립하면 같은 항목의 (3)에 의해
$$
\begin{aligned}
&\sum_{j=1}^{m+1} \bigl(g(x_j) - g(x_{j-1})\bigr) \\
&\quad = g(x_m) - g(x_0) \\
&\qquad + g(x_{m+1}) - g(x_m) \\
&\quad = g(x_{m+1}) - g(x_0)
\end{aligned}
$$
이다([[real-number-arithmetic|실수의 계산 법칙]]). $m = k$로 두고 선적분의 정의(벡터장)를 쓰면 $\int_\Gamma F = \sum_{j=1}^{k} \int_{\gamma_j} F = g(y) - g(x)$이다.

**3의 증명.** $\gamma$가 분할 $P$에 대해 조각마다 연속미분가능하다고 하자. 조각 (1)에 의해 $\gamma_P$는 $\gamma(a)$에서 $\gamma(b)$로 가는 곡선열이고 그 상은 $\gamma([a, b]) \subseteq U$이므로 $U$ 안의 곡선열이다. 다시 매기기 (4)에 의해 $\int_\gamma F = \int_{\gamma_P} F$이고, (2)에 의해 이것은 $g(\gamma(b)) - g(\gamma(a))$이다.

**4의 증명.** 닫힌 곡선 $\gamma : [a, b] \to \mathbb{R}^n$이면 $\gamma(a) = \gamma(b)$이므로 (1)에 의해 $\int_\gamma F = g(\gamma(b)) - g(\gamma(a)) = 0$이다. 닫힌 곡선열은 시작점 $x$와 끝점 $y$가 같으므로 (2)에 의해 $0$이고, 조각마다 연속미분가능한 곡선은 (3)에 의해 $0$이다.

**5의 증명.** (2)에 의해 $\int_\Gamma F = g(y) - g(x) = \int_\Delta F$이다. 뒤의 것은 (2)를 $p$에서 $x$로 가는 $\Gamma$에 쓴 $\int_\Gamma F = g(x) - g(p)$를 옮긴 것이다.

**6의 증명.** 선적분의 성질 (2)의 (ii), (iii)에 의해 $F|_V$는 $V$ 위의 벡터장이고, $V$ 안의 곡선열 $\Gamma$에서 $\int_\Gamma F|_V = \int_\Gamma F$이다. $F|_V$에 퍼텐셜이 있다고 하자. 그러면 $F|_V$와 $V$에 (5)를 쓴 것에 의해 (i)의 두 곡선열에서 $\int_\Gamma F = \int_\Delta F$이고, (4)를 쓴 것에 의해 (ii)의 닫힌 곡선열에서 $\int_\Gamma F = 0$이다. 이것은 (i)이나 (ii)의 가정과 어긋나므로 $F|_V$에는 퍼텐셜이 없다. $V = U$이면 $F|_V = F$이다. $\blacksquare$
:::

## 예시와 반례

:::example[퍼텐셜로 그래프 곡선 위의 적분 구하기]
$U = \mathbb{R}^2$에서 $P(x, y) = 2xy$, $Q(x, y) = x^2$인 벡터장의 퍼텐셜은 $g(x, y) = x^2 y$입니다([[potential-of-a-vector-field|퍼텐셜]]의 예시). $u(x) = x^3$인 $u : [0, 2] \to \mathbb{R}$의 그래프 곡선 $\beta(x) = (x, x^3)$을 따라 직접 적분하면 [[vector-field-and-line-integral|벡터장의 선적분]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&\int_\beta P\,dx + Q\,dy \\
&= \int_0^2 \bigl( 2x \cdot x^3 + x^2 \cdot 3x^2 \bigr)\,dx \\
&= \int_0^2 5x^4\,dx = 32
\end{aligned}
$$
입니다. (1)로는 $g(2, 8) - g(0, 0) = 4 \cdot 8 - 0 = 32$로 같은 값이 바로 나옵니다.
:::

:::counterexample[한 닫힌 곡선열에서 0 이어도 퍼텐셜이 없을 수 있다]
(4)의 거꾸로, 곧 "어떤 닫힌 곡선열에서 선적분이 $0$이면 퍼텐셜이 있다"는 성립하지 않습니다. $U = \mathbb{R}^2$에서 $P = 0$, $Q(x, y) = x$인 벡터장, 곧 $\int_\gamma x\,dy$를 봅시다. 아무 곡선 $\gamma$에 대하여 $\gamma$와 $\gamma^-$를 이은 닫힌 곡선열의 선적분은 [[properties-of-line-integrals|선적분의 성질]]의 (4), (5)에 의해 $0$입니다. 그러나 $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$, $(0, 0)$을 차례로 잇는 꺾은선 $\Sigma$에서는 오른쪽 변 $\sigma_{(1,0),(1,1)}(t) = (1, t)$만 $\int_0^1 1 \cdot 1\,dt = 1$을 내고, 아래 변과 위 변은 둘째 성분이 상수라서([[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 (ii)), 왼쪽 변은 그 위에서 $Q$가 $0$이라서 $0$을 냅니다. 그래서 $\int_\Sigma x\,dy = 1 \ne 0$이고, (6)의 (ii)에 의해 이 벡터장에는 퍼텐셜이 없습니다. 퍼텐셜이 있으려면 $U$ 안의 모든 닫힌 곡선열에서 $0$이어야 합니다.
:::

## 확인 질문

:::check[(1)에서 $g$ 대신 $x$에서의 값이 $g(x) + 5$인 퍼텐셜로 계산하면 값이 달라지는가?]
달라지지 않습니다. [[potential-of-a-vector-field|퍼텐셜]]의 (2)의 (i)에 의해 그 함수도 $F$의 퍼텐셜이고, (1)에 의해 선적분은 $(g(\gamma(b)) + 5) - (g(\gamma(a)) + 5) = g(\gamma(b)) - g(\gamma(a))$입니다. 더한 상수는 차에서 지워집니다.
:::

:::check[$U$가 서로 떨어진 두 열린 공의 합집합이고 $x$와 $y$가 서로 다른 공에 있으면 (5)의 앞 문장은 무엇을 말하는가?]
아무것도 말하지 않습니다. [[chain-of-curves|곡선열]]의 (2)에 의해 곡선열의 상은 연결이므로 서로 떨어진 두 열린 공을 모두 만날 수 없고, $x$에서 $y$로 가는 $U$ 안의 곡선열이 없습니다. 그래서 (5)는 공허하게 참입니다. 실제로 [[potential-of-a-vector-field|퍼텐셜]]의 반례처럼 두 공에서 상수를 따로 더한 두 퍼텐셜은 $g(y) - g(x)$의 값이 서로 다를 수 있는데, 이 차를 선적분으로 잴 곡선열이 없으므로 (2)와 어긋나지 않습니다.
:::
