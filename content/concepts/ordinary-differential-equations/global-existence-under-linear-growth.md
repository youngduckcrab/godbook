---
title: 선형 증가 조건과 전역 존재
title_en: Global Existence under Linear Growth
aliases: [선형 증가 조건, 일차 증가 조건, 해가 시각 구간 전체에서 있을 조건, linear growth condition, global existence of solutions, global existence under linear growth]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "I 가 가장 큰 원소도 가장 작은 원소도 없는 구간이고 F : I × ℝⁿ → ℝⁿ 가 연속이며 상태 변수에 대하여 국소 립시츠일 때, I 안의 닫힌구간마다 ‖F(t, x)‖ ≤ M + L‖x‖ 인 상수가 있으면 모든 초깃값 문제의 최대 구간은 I 이다. 그론월 부등식으로 해의 노름을 누르고 최대 해가 콤팩트 집합을 벗어난다는 정리로 보인다. 닫힌구간마다 상태 변수에 대하여 립시츠이면 이 조건이 성립한다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, power-of-a-real-number, real-valued-function, derivative, derivative-rules, chain-rule, real-power, oriented-integral, monotonicity-of-the-integral, exponential-function, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space-examples, lipschitz-map, closed-interval-is-compact, extreme-value-theorem-for-compact-spaces, continuity-of-maps-into-rn, euclidean-metric-on-rn, curves-and-mean-value-inequality, integral-of-vector-valued-function, system-of-first-order-equations, lipschitz-in-the-state-variable, global-existence-under-global-lipschitz, maximal-solution, maximal-solution-leaves-compact-sets, gronwall-inequality]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.6절 Extensibility of solutions, Theorem 2.17 과 그 증명, 그 뒤 문단 (p.53), 연습문제 2.18 (p.53); 3.4절 General linear first-order systems, Theorem 3.9 와 그 증명 (p.81)"
    checked: original
    note: "출처 Theorem 2.17(p.53)은 U = ℝ × ℝⁿ 이고 모든 T > 0 에서 [−T, T] × ℝⁿ 위에 |f(t, x)| ≤ M(T) + L(T)|x| 이면 모든 해가 모든 t 에서 정의된다고 진술한다. 증명은 t₀ = 0 으로 두고 (2.38)의 그론월 부등식으로 |φ| 를 누른 뒤 '앞의 보조정리'(Lemma 2.14)로 끝낸다. Lemma 2.14 의 증명은 수열을 번호마다 고른다. 이 항목은 시각의 정의역을 최댓값·최솟값이 없는 구간 I 로 넓히고, 그론월 부등식의 이 사이트판 (3)의 약한 꼴로 노름을 누른 뒤, 수열 없이 증명한 maximal-solution-leaves-compact-sets (4)의 (ii)로 끝낸다. 출처의 진술은 모든 t ∈ ℝ 를 말하지만 증명은 [0, T] 쪽만 적고, 이 항목은 뒤쪽도 같은 꼴로 보인다. 반례 '세제곱으로 자라는 오른쪽 변'은 어림을 |x|^α (α > 1) 로 바꾸면 정리가 거짓이 된다는 것을 보이라는 출처 연습문제 2.18(p.53)과 같은 발상이고 α = 3 인 경우이다. (2)는 출처 Theorem 3.9(p.81)가 선형 연립 방정식에 Theorem 2.17 이나 Corollary 2.6 을 쓰는 것과 관련된다."
  - ref: lebl-diffyqs
    loc: "3.1.5소절 Picard's theorem, Theorem 3.1.1 뒤 문단 (p.125)"
    checked: original
    note: "출처(p.125)는 연립 방정식의 해가 모든 시각에 있지는 않을 수 있다고 적는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(로지스틱 예의 해와 발산 시각 ln 2, √(1+t) 의 끝 재계산). 독립 검토 없음."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이며, 상태 변수에 대한 립시츠와 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이고, 최대 해와 최대 구간은 [[maximal-solution|최대 해]]의 것이다. 아래에서 $I$는 최댓값도 최솟값도 갖지 않는 구간이고, $D = I \times \mathbb{R}^n$이며, $F : D \to \mathbb{R}^n$는 연속이고 상태 변수에 대하여 국소 립시츠이다. $F$가 다음 조건 (선형 증가)를 만족한다고 하자.

- (선형 증가) $a < b$이고 $[a, b] \subseteq I$인 모든 실수 $a$, $b$에 대하여 실수 $M \ge 0$, $L \ge 0$이 있어, $t \in [a, b]$이고 $x \in \mathbb{R}^n$이면 $\lVert F(t, x) \rVert \le M + L\lVert x \rVert$이다.

1. (전역 존재) $t_0 \in I$이고 $x_0 \in \mathbb{R}^n$이면 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 최대 해가 있고, 그 최대 구간은 $I$이다. 따라서 $I$ 위에서 이 초깃값 문제의 해가 정확히 하나 있고, $t_0$을 품고 $I$에 포함된 구간 위의 해는 모두 그 제한이다.
2. (립시츠 띠이면 선형 증가) $F : D \to \mathbb{R}^n$가 연속이고 [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 조건 (띠)를 만족하면, $F$는 상태 변수에 대하여 국소 립시츠이고 (선형 증가)를 만족한다.
:::

:::english
$n$ is a natural number, and systems of first-order differential equations and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations; Lipschitz and local Lipschitz continuity in the state variable are those of the entry on the Lipschitz condition in the state variable, and maximal solutions and maximal intervals are those of the entry on maximal solutions. Throughout, $I$ is an interval with neither a maximum nor a minimum, $D = I \times \mathbb{R}^n$, and $F : D \to \mathbb{R}^n$ is continuous and locally Lipschitz in the state variable. Suppose $F$ satisfies the following condition (선형 증가).

- (선형 증가, linear growth) For all real numbers $a$, $b$ with $a < b$ and $[a, b] \subseteq I$ there are real numbers $M \ge 0$, $L \ge 0$ such that $\lVert F(t, x) \rVert \le M + L\lVert x \rVert$ whenever $t \in [a, b]$ and $x \in \mathbb{R}^n$.

1. (Global existence) If $t_0 \in I$ and $x_0 \in \mathbb{R}^n$, the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$ has a maximal solution, and its maximal interval is $I$. Hence this initial value problem has exactly one solution on $I$, and every solution on an interval containing $t_0$ and contained in $I$ is a restriction of it.
2. (A Lipschitz strip condition implies linear growth) If $F : D \to \mathbb{R}^n$ is continuous and satisfies the condition (띠) of the entry on existence on the whole interval under a global Lipschitz condition, then $F$ is locally Lipschitz in the state variable and satisfies (선형 증가).
:::

## 직관

해가 유한한 시각에 멈추는 까닭은 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]에 의해 상태가 한없이 커지는 것뿐입니다($D = I \times \mathbb{R}^n$이고 멈추는 시각이 $I$ 안에 있을 때). 그러니 해의 노름이 유한한 시간 안에 한없이 커지지 못한다는 것만 보이면 됩니다.

(선형 증가)는 속도의 크기가 위치의 크기에 비례하는 정도로만 자란다는 조건입니다. 이자율이 일정한 예금처럼, 이런 양은 지수함수의 빠르기로는 커질 수 있어도 유한한 시각에 무한대가 되지는 않습니다. 이 셈을 [[gronwall-inequality|그론월 부등식]]의 상수 꼴이 정확히 해 줍니다. 아래 반례 '세제곱으로 자라는 오른쪽 변'처럼 오른쪽 변이 노름의 세제곱으로 자라면 해가 유한한 시각에 멈출 수 있습니다.

## 증명

:::idea
최대 구간 $J$가 위로 유계이고 그 상한 $\beta$가 $I$에 든다고 하자. $[t_0, \beta]$의 상수 $M$, $L$로 $[t_0, \beta)$ 위에서 $\lVert \varphi(t) \rVert \le \lVert x_0 \rVert + \bigl|\int_{t_0}^{t} (M + L\lVert \varphi \rVert)\bigr|$이므로 그론월 부등식으로 노름이 유계이고, 최대 해의 콤팩트 탈출 정리와 어긋난다.
:::

:::hint
그론월 부등식을 쓸 구간은 $[t_0, \beta)$입니다. 이 구간의 가장 작은 원소가 $t_0$이므로 "$t \le t_0$인 쪽"의 가정은 $t = t_0$에서만 확인하면 됩니다.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]], "그론월 (n)"은 [[gronwall-inequality|그론월 부등식]], "최대 (n)"은 [[maximal-solution|최대 해]], "탈출 (n)"은 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 번호이다.

**(1).** 탈출 (4)에 의해 $D$는 열린집합이고, $(t_0, x_0) \in D$이므로 최대 (3)에 의해 최대 해 $\varphi : J \to \mathbb{R}^n$이 있으며, 탈출 (4)에 의해 $J \subseteq I$이다.

*(가) 앞쪽.* $t_0 \le u$인 $I$의 모든 원소 $u$가 $J$에 듦을 보인다. $J$가 위로 유계가 아니면 최대 (3)의 (i)에 의해 그렇다. $J$가 위로 유계이고 $\beta = \sup J$라 하자. 최대 (3)의 (i)에 의해 $\beta \notin J$이고 $t_0 < \beta$이며, $t_0 \le t < \beta$인 모든 $t$가 $J$에 든다. $\beta \in I$라 하자. $[t_0, \beta] \subseteq I$이므로 (선형 증가)의 $M$, $L$이 $[t_0, \beta]$에 대하여 있다. $P = \{t \in \mathbb{R} : t_0 \le t < \beta\}$는 구간이고 $g(t) = \lVert \varphi(t) \rVert$로 정한 $g : P \to \mathbb{R}$는 연속이며 $0 \le g$이다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (2), [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)). $k(s) = \lVert F(s, \varphi(s)) \rVert$로 두면, $t \in P$이면 연립 (2)의 (ii)와 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1), [[integral-of-vector-valued-function|벡터값 함수의 적분]]의 (7), [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)에 의해
$$
\begin{aligned}
g(t) &\le \lVert x_0 \rVert \\
&\quad + \int_{t_0}^{t} k(s)\,ds \\
&\le \lVert x_0 \rVert \\
&\quad + \int_{t_0}^{t} (M + Lg(s))\,ds
\end{aligned}
$$
이다. 둘째 부등식은 $s \in [t_0, t]$에서 $s \in [t_0, \beta]$이므로 (선형 증가)를 쓴 것이고, 두 적분은 $0$ 이상이어서 오른쪽의 적분은 그 절댓값과 같다. $t_0$보다 작은 $P$의 원소는 없으므로 그론월 (3)의 (ii)의 가정이 $P$ 위에서 $c = \lVert x_0 \rVert$로 성립하고, $P$의 모든 $t$에서
$$
\begin{aligned}
g(t) &\le (\lVert x_0 \rVert + M(t - t_0)) \\
&\qquad \cdot \exp(L(t - t_0)) \\
&\le (\lVert x_0 \rVert + M(\beta - t_0)) \\
&\qquad \cdot \exp(L(\beta - t_0))
\end{aligned}
$$
이다([[exponential-function]]의 (2)). 오른쪽을 $R$라 하면 $t_0 \le t$인 $J$의 모든 원소 $t$는 $P$에 들므로 $\lVert \varphi(t) \rVert \le R$이고, 탈출 (4)의 (ii)에 의해 $t_0 \le t$인 $I$의 모든 원소가 $J$에 든다. 특히 $\beta \in J$인데, 이것은 $\beta \notin J$와 어긋난다. 따라서 $\beta \notin I$이다. 이제 $u \in I$이고 $t_0 \le u$이면 $u < \beta$이다. $\beta \le u$라면 $u = \beta$이거나 $t_0 < \beta < u$이고 $t_0$, $u \in I$이므로 $\beta \in I$가 되기 때문이다. 따라서 $t_0 \le u < \beta$이고 $u \in J$이다.

*(나) 뒤쪽.* $u \le t_0$인 $I$의 모든 원소 $u$가 $J$에 듦을 보인다. $J$가 아래로 유계가 아니면 최대 (3)의 (ii)에 의해 그렇다. $J$가 아래로 유계이고 $\alpha = \inf J$라 하자. 최대 (3)의 (ii)에 의해 $\alpha \notin J$이고 $\alpha < t_0$이며, $\alpha < t \le t_0$인 모든 $t$가 $J$에 든다. $\alpha \in I$라 하고 (선형 증가)의 $M$, $L$을 $[\alpha, t_0]$에 대하여 잡자. $Q = \{t \in \mathbb{R} : \alpha < t \le t_0\}$ 위에서 $g(t) = \lVert \varphi(t) \rVert$로 두면, $t \in Q$에서 [[oriented-integral|방향 있는 적분]]의 (1)과 (가)와 같은 근거로
$$
\begin{aligned}
g(t) &\le \lVert x_0 \rVert \\
&\quad + \int_{t}^{t_0} k(s)\,ds \\
&\le \lVert x_0 \rVert \\
&\quad + \int_{t}^{t_0} (M + Lg(s))\,ds
\end{aligned}
$$
이다. 이 적분은 $\bigl|\int_{t_0}^{t} (M + Lg(s))\,ds\bigr|$와 같다. $t_0$보다 큰 $Q$의 원소는 없으므로 그론월 (3)의 (ii)에 의해 $Q$의 모든 $t$에서 $g(t) \le (\lVert x_0 \rVert + M(t_0 - \alpha))\exp(L(t_0 - \alpha))$이다. 이 수를 $R$라 하면 $t \le t_0$인 $J$의 모든 원소에서 $\lVert \varphi(t) \rVert \le R$이고, 탈출 (4)의 (ii)에 의해 $\alpha \in J$가 되어 어긋난다. 따라서 $\alpha \notin I$이고, (가)와 같은 이유로 $u \in I$, $u \le t_0$이면 $\alpha < u \le t_0$이어서 $u \in J$이다.

*(다) 결론.* (가), (나)에 의해 $I \subseteq J$이고 $J \subseteq I$이므로 $J = I$이다. 나머지는 최대 (2)이다.

**(2).** [[global-existence-under-global-lipschitz|전역 립시츠 조건 아래 구간 전체의 존재]]의 (1)에 의해 $F$는 상태 변수에 대하여 국소 립시츠이다. $a < b$이고 $[a, b] \subseteq I$라 하고, (띠)의 $L$을 $[a, b]$에 대하여 잡자. $t$에서의 값이 $(t, 0_{\mathbb{R}^n})$인 함수 $[a, b] \to D$는 연속이므로(연립 (2)의 (i)을 상수 곡선에 쓴 것) $t$에서의 값이 $\lVert F(t, 0_{\mathbb{R}^n}) \rVert$인 함수 $[a, b] \to \mathbb{R}$는 연속이고, [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)과 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)에 의해 최댓값 $M \ge 0$을 갖는다. $t \in [a, b]$, $x \in \mathbb{R}^n$이면 $z = 0_{\mathbb{R}^n}$으로 두고 노름의 삼각부등식의 (1)과 (띠)를 쓰면
$$
\begin{aligned}
\lVert F(t, x) \rVert &\le \lVert F(t, z) \rVert \\
&\quad + \lVert F(t, x) \\
&\qquad - F(t, z) \rVert \\
&\le M + L\lVert x \rVert
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[풀지 않고 전역임을 아는 평면의 방정식]
$D = \mathbb{R} \times \mathbb{R}^2$이고 $F(t, x) = (tx_2,\ \lVert x \rVert)$라 합시다. 두 성분은 사영과 좌표 함수, 노름의 곱이므로 연속입니다([[lipschitz-map|립시츠 사상]]의 (6)의 (iv), [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (3), (4)의 (i)). $a < b$이고 $T = \max\{|a|, |b|\}$이면 $[a, b]$의 시각과 같은 시각의 두 점에서 $|tx_2 - ty_2| \le T\lVert x - y \rVert$이고 $\bigl|\lVert x \rVert - \lVert y \rVert\bigr| \le \lVert x - y \rVert$이므로([[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i), [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (4)), 같은 항목의 (3)의 (ii)에 의해 $F$는 $[a, b] \times \mathbb{R}^2$ 위에서 상태 변수에 대하여 $(T + 1)$-립시츠입니다. 같은 어림에 $y = 0_{\mathbb{R}^2}$를 넣으면 $\lVert F(t, x) \rVert \le (T + 1)\lVert x \rVert$이어서 (선형 증가)가 $M = 0$, $L = T + 1$로 성립합니다.

따라서 (1)에 의해 모든 초깃값 문제의 최대 구간은 $\mathbb{R}$입니다. 둘째 성분 $\lVert x \rVert$는 $0_{\mathbb{R}^2}$에서 미분가능하지 않지만 이 정리는 연속과 국소 립시츠만 씁니다. 해를 식으로 구하지 않고도 해가 모든 시각에서 있다는 것을 압니다.
:::

:::counterexample[세제곱으로 자라는 오른쪽 변]
$D = \mathbb{R} \times \mathbb{R}^1$이고 $F(t, x) = x_1^3e_1$, 초깃값이 $x(0) = e_1$이라 합시다. $F$는 연속이고, 콤팩트 집합 위에서 $|x_1| \le c$이면 $|u^3 - v^3| = |u - v|\,|u^2 + uv + v^2| \le 3c^2|u - v|$이므로 국소 립시츠입니다. 그러나 (선형 증가)는 성립하지 않습니다. $M, L \ge 0$이 주어지면 $u = M + L + 1 \ge 1$에 대하여 $|u^3| \ge u^2 = uM + uL + u > M + Lu$이기 때문입니다.

$\{t \in \mathbb{R} : t < \tfrac{1}{2}\}$ 위에서 $f(t) = (1 - 2t)^{-1/2}$로 두면 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)와 [[chain-rule|연쇄법칙]]에 의해 $f'(t) = -\tfrac{1}{2}(1 - 2t)^{-3/2}(-2) = (1 - 2t)^{-3/2}$이고, 같은 항목의 (4)의 (iii)에 의해 이것은 $f(t)^3$입니다. $f(0) = 1$이므로 $fe_1$은 해입니다. 최대 해를 $\Phi$, 최대 구간을 $J$라 하면 [[maximal-solution|최대 해]]의 (2)에 의해 $\{t : t < \tfrac{1}{2}\} \subseteq J$이고 거기서 $\Phi = fe_1$입니다. $\tfrac{1}{2} \in J$라면 $\Phi$의 $\tfrac{1}{2}$에서의 연속으로 양수 $\eta$와 $B = \lVert \Phi(\tfrac{1}{2}) \rVert + 1$이 있어 $|t - \tfrac{1}{2}| < \eta$인 $J$의 $t$에서 $\lVert \Phi(t) \rVert < B$입니다. $h = \tfrac{1}{2}\min\{\eta, B^{-2}\}$, $t = \tfrac{1}{2} - h$로 두면 $1 - 2t = 2h \le B^{-2}$이고, 같은 항목의 (6)의 (ii)와 (4)의 (iii)에 의해 $f(t) = (2h)^{-1/2} \ge (B^{-2})^{-1/2} = B$이어서 어긋납니다. 따라서 $J = \{t : t < \tfrac{1}{2}\}$이고, (선형 증가)를 빼면 (1)의 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[$D = \mathbb{R} \times \mathbb{R}^2$, $F(t, x) = (x_2,\ -x_1 + t)$일 때 모든 초깃값 문제의 최대 구간은 무엇인가?]
$[a, b]$에서 $T = \max\{|a|, |b|\}$로 두면 $\lVert F(t, x) \rVert \le |x_2| + |x_1| + |t| \le T + 2\lVert x \rVert$이므로([[euclidean-metric-on-rn|유클리드 거리]]의 (3)) (선형 증가)가 $M = T$, $L = 2$로 성립합니다. 같은 시각의 두 점에서는 $\lVert F(t, x) - F(t, y) \rVert \le 2\lVert x - y \rVert$이므로 국소 립시츠입니다. (1)에 의해 최대 구간은 $\mathbb{R}$입니다.
:::

:::check[$I = \{t \in \mathbb{R} : 0 < t\}$, $D = I \times \mathbb{R}^2$, $F(t, x) = t^{-1}x$일 때 (1)은 무엇을 말하는가?]
$F$는 $t^{-1}$과 둘째 사영의 곱이므로 연속입니다. $a < b$이고 $[a, b] \subseteq I$이면 $0 < a$이고, $[a, b]$의 같은 시각의 두 점에서 $\lVert t^{-1}x - t^{-1}y \rVert = t^{-1}\lVert x - y \rVert \le a^{-1}\lVert x - y \rVert$이므로 (띠)가 $L = a^{-1}$로 성립합니다. (2)에 의해 $F$는 국소 립시츠이고 (선형 증가)를 만족하며, $I$는 최댓값도 최솟값도 없는 구간이므로 (1)에 의해 $t_0 \in I$에서 주는 모든 초깃값 문제의 최대 구간은 $I$입니다. 상수 $a^{-1}$이 $a$가 $0$에 가까울수록 커져도 닫힌구간마다 있으면 됩니다.
:::
