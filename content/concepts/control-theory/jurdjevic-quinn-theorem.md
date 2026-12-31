---
title: 주르제비치–퀸 정리
title_en: Jurdjevic–Quinn Theorem
aliases: [주르제비치-퀸 방법, 감쇠 제어, Jurdjevic-Quinn method, damping control]
kind: theorem
field: control-theory
msc: ["93D15", "93B52", "93D05"]
level: undergrad
summary: 제어하지 않을 때 늘지 않는 랴푸노프 함수가 있으면, 그 함수를 줄이는 쪽으로 제어를 넣는 되먹임을 쓴다. 제어 방향의 미분들이 모두 사라지는 점이 평형점뿐이면 그 되먹임은 평형점을 모든 처음 상태에 대하여 점근 안정하게 만든다.
requires: [lie-bracket-of-vector-fields, equilibrium-and-stability, derivative-along-solutions, lyapunov-stability-theorem, lasalle-invariance-principle, invariant-set-of-an-autonomous-system, smooth-map-on-a-subset, continuously-differentiable-maps-are-locally-lipschitz, local-extremum-and-partial-derivatives]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "3.3.2 소절, Theorem 22 와 그 증명, p.66; Remark 31, p.67; Example 20, p.68"
    checked: original
    note: "출처의 진술과 같은 가정이고 증명의 길도 같다. 출처는 평형점을 일반의 점으로 두고 이 항목은 원점으로 둔다. 이 항목은 불변집합 안에서 되먹임의 값이 0이어서 해가 제어 없는 방정식의 해가 된다는 것을 따로 적는다. 예시 '선형화로는 다룰 수 없는 제어계'의 제어계와 V 는 Example 20 의 것과 같다. 출처는 거기에서 제어의 크기를 1 이하로 묶고 되먹임의 값을 −1 과 1 사이로 자르며, 이런 되먹임도 된다는 것을 Remark 31 에 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$은 자연수이고 $f, g_1, \dots, g_m$은 $\mathbb{R}^n$ 위의 [[lie-bracket-of-vector-fields|매끄러운 벡터장]]이며 $f(0) = 0$이다. 매끄러운 함수 $h : \mathbb{R}^n \to \mathbb{R}$에 대하여 $L_Xh$는 그 항목의 것이고, $L_f^0h = h$, $L_f^{j+1}h = L_f(L_f^jh)$로 쓴다. 제어계
$$
x' = f(x) + u_1g_1(x) + \cdots + u_mg_m(x)
$$
와 매끄러운 함수 $V : \mathbb{R}^n \to \mathbb{R}$가 다음을 만족한다고 하자.

- (a) $V(0) = 0$이고 $x \ne 0$이면 $V(x) > 0$이다.
- (b) 모든 실수 $c$에서 $\{x \in \mathbb{R}^n : V(x) \le c\}$는 유계이다.
- (c) 모든 $x \in \mathbb{R}^n$에서 $L_fV(x) \le 0$이다.
- (d) $L_fV(x) = 0$이고, 모든 $i \in \{1, \dots, m\}$와 $0$ 이상인 모든 정수 $j$에서 $L_f^jL_{g_i}V(x) = 0$인 $x$는 $0$뿐이다.

이때 되먹임
$$
u_i = -L_{g_i}V(x) \qquad (1 \le i \le m)
$$
를 넣은 방정식, 곧
$$
\begin{aligned}
F(x) = f(x) &- L_{g_1}V(x)\,g_1(x) - \cdots \\
&- L_{g_m}V(x)\,g_m(x)
\end{aligned}
$$
로 정한 $x' = F(x)$에 대하여 다음이 성립한다.

1. (줄어드는 빠르기) 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   L_FV(x) &= L_fV(x) \\
   &\quad - (L_{g_1}V(x))^2 - \cdots \\
   &\quad - (L_{g_m}V(x))^2 \le 0
   \end{aligned}
   $$
   이다.
2. (모든 해의 수렴) $0$은 $x' = F(x)$의 [[equilibrium-and-stability|점근 안정]]인 평형점이고, 모든 $x \in \mathbb{R}^n$에서 출발한 최대 해는 $0$ 이상인 모든 시각에서 정의되며 $t$가 $\infty$로 갈 때 $0$으로 수렴한다.
:::

:::english
Let $n$, $m$ be natural numbers and $f, g_1, \dots, g_m$ smooth vector fields on $\mathbb{R}^n$ with $f(0) = 0$. For a smooth function $h : \mathbb{R}^n \to \mathbb{R}$, $L_Xh$ is as in the item on the Lie bracket, and we write $L_f^0h = h$, $L_f^{j+1}h = L_f(L_f^jh)$. Suppose that the control system
$$
x' = f(x) + u_1g_1(x) + \cdots + u_mg_m(x)
$$
and a smooth function $V : \mathbb{R}^n \to \mathbb{R}$ satisfy the following.

- (a) $V(0) = 0$, and $V(x) > 0$ if $x \ne 0$.
- (b) For every real $c$ the set $\{x \in \mathbb{R}^n : V(x) \le c\}$ is bounded.
- (c) $L_fV(x) \le 0$ for all $x \in \mathbb{R}^n$.
- (d) The only $x$ with $L_fV(x) = 0$ and $L_f^jL_{g_i}V(x) = 0$ for all $i \in \{1, \dots, m\}$ and all integers $j \ge 0$ is $0$.

Consider the equation obtained by inserting the feedback
$$
u_i = -L_{g_i}V(x) \qquad (1 \le i \le m),
$$
that is, $x' = F(x)$ with
$$
\begin{aligned}
F(x) = f(x) &- L_{g_1}V(x)\,g_1(x) - \cdots \\
&- L_{g_m}V(x)\,g_m(x).
\end{aligned}
$$
Then the following hold.

1. (Rate of decrease) For all $x \in \mathbb{R}^n$,
   $$
   \begin{aligned}
   L_FV(x) &= L_fV(x) \\
   &\quad - (L_{g_1}V(x))^2 - \cdots \\
   &\quad - (L_{g_m}V(x))^2 \le 0.
   \end{aligned}
   $$
2. (Convergence of all solutions) $0$ is an asymptotically stable equilibrium of $x' = F(x)$, and for every $x \in \mathbb{R}^n$ the maximal solution starting at $x$ is defined for all times $t \ge 0$ and converges to $0$ as $t \to \infty$.
:::

## 직관

그네를 멈추고 싶을 때 힘을 주는 방법은 하나 더 생각할 것 없이 분명합니다. 그네가 움직이는 방향의 반대로 미는 것입니다. 그러면 그네의 에너지가 줄어듭니다. 이 항목의 되먹임이 바로 이것입니다. $V$를 에너지로 보면, $L_{g_i}V(x)$는 $i$번째 제어를 $1$만큼 넣을 때 에너지가 늘어나는 빠르기이고, $u_i = -L_{g_i}V(x)$는 에너지를 줄이는 쪽으로 넣은 제어입니다.

걱정거리는 하나입니다. 그네가 가장 높이 올라가 잠깐 멈춘 순간에는 밀어도 에너지가 줄지 않습니다. 이런 순간이 이어지면 에너지가 더 줄지 않고 멈출 수 있습니다. 조건 (d)는 그런 일이 없다는 것을 계산으로 확인하게 해 줍니다. 에너지가 줄지 않는 상태로 계속 움직이려면 $L_{g_i}V$가 그 해를 따라 계속 $0$이어야 하고, 그러면 그것을 해를 따라 몇 번이고 미분한 값도 모두 $0$입니다. 이것이 평형점에서만 가능하면 에너지는 끝까지 줄어듭니다.

$0$에서의 선형화를 되먹임으로 안정하게 만들 수 없는 제어계에도 이 방법을 쓸 수 있을 때가 있습니다. 아래의 둘째 예가 그렇습니다.

## 증명

:::idea
$V$는 닫힌 고리의 랴푸노프 함수이다. 라살의 불변 원리를 쓰고, $L_FV = 0$인 곳에 머무는 해를 따라 $L_{g_i}V$를 되풀이해 미분한다.
:::

:::hint
$L_FV(x) = 0$이면 되먹임의 값 $u_i = -L_{g_i}V(x)$는 모두 $0$이다. 그때 $F(x)$는 무엇과 같은가?
:::

:::proof
$F$는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (4)에 의해 매끄러우므로 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]의 (4)에 의해 평형점과 점근 안정의 가정을 만족한다. $V$는 (a)에 의해 $0$에서 최솟값을 가지므로 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (1), (3)에 의해 $\operatorname{grad} V(0) = 0$이고, 모든 $i$에서 $L_{g_i}V(0) = 0$이다. $f(0) = 0$이므로 $F(0) = 0$이고, $0$은 $x' = F(x)$의 평형점이다.

**(1)** $L_XV(x) = \langle \operatorname{grad} V(x), X(x) \rangle$는 $X(x)$에 대하여 선형이므로 $F$의 식을 넣으면 등식이 나온다. (c)와 제곱이 $0$ 이상이라는 것에서 부등식이 나온다.

**(2)** $L_FV$는 $x' = F(x)$의 [[derivative-along-solutions|해를 따른 도함수]] $V_F$이다. (a)와 (1)에 의해 $V$는 $\mathbb{R}^n$에서 $0$의 [[lyapunov-stability-theorem|랴푸노프 함수]]이다. (b)가 있으므로 [[lasalle-invariance-principle|라살의 불변 원리]]의 (5)에 의해, $Z = \{x \in \mathbb{R}^n : L_FV(x) = 0\}$에 포함된 $x' = F(x)$의 [[invariant-set-of-an-autonomous-system|불변집합]]이 $\emptyset$과 $\{0\}$뿐이라는 것을 보이면 된다.

$M \subseteq Z$가 불변이고 $x \in M$이라 하자. $x$에서 출발한 $x' = F(x)$의 최대 해를 $\varphi : I \to \mathbb{R}^n$이라 하면 모든 $t \in I$에서 $\varphi(t) \in M \subseteq Z$이다. (1)의 오른쪽 항들은 모두 $0$ 이하이고 그 합이 $0$이므로, 모든 $t \in I$와 모든 $i$에서
$$
\begin{aligned}
L_fV(\varphi(t)) &= 0, \\
L_{g_i}V(\varphi(t)) &= 0
\end{aligned}
$$
이다. 따라서 $F(\varphi(t)) = f(\varphi(t))$이고, $\varphi$는 $I$ 위에서 $x' = f(x)$의 해이기도 하다. $h : \mathbb{R}^n \to \mathbb{R}$가 매끄럽고 모든 $t \in I$에서 $h(\varphi(t)) = 0$이면, 해를 따른 도함수와 제일적분의 (1)을 $x' = f(x)$에 써서 모든 $t \in I$에서
$$
0 = \frac{d}{dt}h(\varphi(t)) = L_fh(\varphi(t))
$$
이다. $h = L_{g_i}V$에서 시작해 이것을 되풀이하면 $0$ 이상인 모든 정수 $j$에서 $L_f^jL_{g_i}V(\varphi(t)) = 0$이다. $t = 0$으로 두면 $x$는 (d)의 조건을 만족하므로 $x = 0$이다. 곧 $M \subseteq \{0\}$이다. $0$은 평형점이므로 $\{0\}$은 불변이다.
:::

## 예시와 반례

:::example[진동자의 감쇠]
$\mathbb{R}^2$에서 $f(x) = (x_2, -x_1)$, $g_1(x) = (0, 1)$이고 $V(x) = \tfrac{1}{2}(x_1^2 + x_2^2)$이라 합시다. $L_fV = x_1x_2 - x_2x_1 = 0$이고 $L_{g_1}V = x_2$, $L_fL_{g_1}V = -x_1$입니다. 이 둘이 모두 $0$인 점은 원점뿐이므로 (d)가 성립합니다. 되먹임은 $u = -x_2$이고, 닫힌 고리는 속도에 비례하는 마찰을 넣은 진동자 $x_1' = x_2$, $x_2' = -x_1 - x_2$입니다.
:::

:::example[선형화로는 다룰 수 없는 제어계]
위의 $f$와 $V$를 그대로 두고 $g_1(x) = (0, x_1)$이라 합시다. $g_1(0) = 0$이므로 $0$에서의 선형화에는 제어가 들어가지 않고, 그 선형화는 감쇠 없는 진동자입니다. $L_{g_1}V = x_1x_2$이고
$$
L_fL_{g_1}V = x_2^2 - x_1^2
$$
입니다. $x_1x_2 = 0$이고 $x_1^2 = x_2^2$이면 $x = 0$이므로 (d)가 성립합니다. 되먹임 $u = -x_1x_2$를 넣은 $x_2' = -x_1 - x_1^2x_2$에서 모든 해가 $0$으로 갑니다.
:::

:::counterexample[조건 (d)가 없을 때]
$\mathbb{R}^2$에서 $f(x) = 0$, $g_1(x) = (1, 0)$이고 $V(x) = \tfrac{1}{2}(x_1^2 + x_2^2)$이라 합시다. (a), (b), (c)는 성립하지만 $L_{g_1}V = x_1$이고 $L_f^jL_{g_1}V = 0$($j \ge 1$)이므로 $x_1 = 0$인 모든 점이 (d)의 식들을 만족합니다. 되먹임을 넣으면 $x_1' = -x_1$, $x_2' = 0$이라 $x_2$가 줄지 않습니다.
:::

:::counterexample[V 가 먼 곳에서 다시 작아질 때]
$n = m = 1$이고 $f(x) = 0$, $g_1(x) = 1$, $V(x) = \dfrac{x^2}{1 + x^4}$이라 합시다. $V$는 (a)와 (c)를 만족하지만 $x$가 커지면 $0$으로 가므로 (b)가 성립하지 않습니다. $L_{g_1}V = \dfrac{2x(1 - x^4)}{(1 + x^4)^2}$은 $x = 1$에서 $0$이므로 (d)도 성립하지 않습니다. 되먹임을 넣은 방정식에서 $1$은 평형점이고, $x > 1$에서 출발한 해는 $0$에서 더 멀어집니다.
:::

## 확인 질문

:::check[되먹임을 u = −c·L V 꼴로 양의 상수 c 를 곱해 바꾸어도 결론이 성립하는가?]
성립합니다. $c > 0$일 때 (1)의 제곱 항에 $c$가 곱해질 뿐이고, 그 합이 $0$인 것은 여전히 모든 $L_{g_i}V$가 $0$일 때입니다. 나머지 증명은 그대로입니다.
:::

:::check[증명에서 φ 가 제어 없는 방정식의 해라는 것을 왜 확인해야 하는가?]
조건 (d)에는 $F$가 아니라 $f$를 따른 도함수가 나오기 때문입니다. 해를 따라 $L_{g_i}V$를 미분하면 $L_FL_{g_i}V$가 나오는데, $L_{g_i}V = 0$인 곳에 머무는 해에서는 $F$와 $f$의 값이 같아서 이것이 $L_fL_{g_i}V$와 같습니다.
:::
