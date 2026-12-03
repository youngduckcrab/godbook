---
title: 해의 이어 붙이기
title_en: Gluing Solutions
aliases: [해를 이어 붙이기, 두 해의 이어 붙이기, 끝점에서 해를 잇기, 해의 국소성, gluing solutions, concatenation of solutions]
kind: proposition
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "연립 1계 미분방정식 x′ = F(t, x) 의 해인지는 점마다 그 가까이에서 정해진다는 것과, 정의역이 겹치는 두 구간 위의 해가 겹치는 곳에서 같으면 두 함수의 합집합이 합집합 구간 위의 해라는 것을 보인다. 한 구간의 가장 큰 원소가 다른 구간의 가장 작은 원소인 경우(끝점에서 잇기)와, F 가 연속이고 국소 립시츠일 때 한 점에서만 같으면 된다는 것을 함께 진술한다."
requires: [set, subset, function, set-operations, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, interval, upper-bound-and-supremum, real-valued-function, derivative, derivative-rules, real-function-space, standard-basis, norm-in-inner-product-space, curves-and-mean-value-inequality, system-of-first-order-equations, lipschitz-in-the-state-variable, uniqueness-on-an-interval]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.6절 Extensibility of solutions, 식 (2.63)과 그 앞 문단 (pp.50–51), Theorem 2.13 뒤의 Remark (p.51), Lemma 2.14 의 증명 끝 문단 (p.52); 2.3절 Some extensions, 식 (2.33) (p.42); 1.3절 식 (1.35) (p.11), 연습문제 1.17 (pp.12–13)"
    checked: original
    note: "출처(pp.50–51)는 국소 해가 있고 하나뿐이라는 가정 아래 같은 초깃값 문제의 두 해 φ₁, φ₂ 가 열린구간 I₁, I₂ 위에 있으면 (2.63)으로 I₁ ∪ I₂ 위의 해를 얻는다고 적고, 이것이 '임의 개수의 해'로 넓혀진다고 덧붙인다. 이 항목의 (2)는 같은 내용을 F 의 연속도 유일성도 가정하지 않고, 정의역이 겹치는 곳에서 같다는 가정만으로 보인다. 출처 Theorem 2.13 뒤의 Remark(p.51)는 유일성이 없어도 두 해를 t₀ 에서 이어 붙일 수 있다고 적는다. 끝점에서 잇는 (3)은 출처 Lemma 2.14 의 증명 끝(p.52)에서 해를 t₊ 에서 이어 붙이고 '왼쪽과 오른쪽 도함수의 극한이 모두 f(t₊, y) 이므로 미분가능하다'고 하는 곳에 해당한다. 이 항목은 도함수의 극한 대신, 각 구간의 끝점에서의 미분계수(한쪽 미분계수)가 둘 다 F(c, φ(c)) 라는 것과 곡선의 미분가능의 ε–δ 꼴로 보인다. 점마다의 꼴 (1)은 출처에 명제로 없다(책 전체에서 검색어 glue 4건, neighborhood of t 5건, locally 33건, 'is a solution if and only if' 1건(연습문제 2.19 의 시각 옮기기)을 읽었고, 2.6절의 연습문제 2.18–2.22 를 처음부터 읽었다). 출처 2.3절의 (2.33)(p.42)은 ẋ = sgn(t)x 에서 exp(|t|) 가 t = 0 에서 미분가능하지 않은데도 해로 볼 수 있다고 적는다. 예시 '오른쪽 변이 시각의 절댓값인 방정식'은 오른쪽 변이 시각에 대해 연속이어서 이어 붙인 해가 0 에서 미분가능한 경우이다. 출처 1.3절의 (1.35)(p.11)는 ẋ = √|x| 의 상수 해 0 과 다른 해를 끝점에서 이어 붙인 해이고, (3)과 같은 이어 붙이기이다. 출처 연습문제 1.17(pp.12–13, 낙하산 문제)도 두 구간의 해를 'match the solutions at t0' 하라고 한다. 출처의 f 의 정의역은 ℝ^{n+1} 의 열린집합이다."
  - ref: lebl-diffyqs
    loc: "1.1절 Example 1.1.4 (pp.23–24)"
    checked: original
    note: "출처 Example 1.1.4(p.24)는 y′ = y² 의 해 1/(C − x) 가 두 구간 (−∞, C), (C, ∞) 에 따로 있고 보통은 초깃값을 품는 구간 하나만 본다고 적는다. 반례 '공통점이 없는 두 열린구간 위의 해'도 공통점이 없는 두 구간 위의 해를 다룬다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(콤팩트 탈출 증명 통독 — 르베그 수, K′, 처음 벗어나는 시각의 하한으로 선택 없이). 자기 검토에서 거짓이거나 근거 없던 설명 문장 7건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, 연립 1계 미분방정식 $x' = F(t, x)$와 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다. 곡선의 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, 구간은 [[interval]]의 것이며, 함수는 [[function]]의 뜻으로 곱집합의 부분집합이다. 아래에서 $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고 $F : D \to \mathbb{R}^n$는 함수이다. (1)–(3)에는 $F$의 연속도, $D$가 열린집합이라는 것도 필요 없다.

1. (점마다 해와 같으면 해) $I'$이 구간이고 $\varphi : I' \to \mathbb{R}^n$이 함수라 하자. $I'$의 모든 원소 $t$에 대하여 양의 실수 $\delta$, 구간 $I''$, $I''$ 위에서 $x' = F(t, x)$의 해인 $\chi : I'' \to \mathbb{R}^n$이 있어, $|s - t| < \delta$인 $I'$의 모든 원소 $s$가 $s \in I''$이고 $\varphi(s) = \chi(s)$를 만족한다고 하자. 그러면 $\varphi$는 $I'$ 위에서 $x' = F(t, x)$의 해이다.
2. (겹치는 두 해) $I_1$, $I_2$가 구간이고 $I_1 \cap I_2 \ne \emptyset$이며, $\varphi_1 : I_1 \to \mathbb{R}^n$, $\varphi_2 : I_2 \to \mathbb{R}^n$이 각각 $I_1$, $I_2$ 위에서 $x' = F(t, x)$의 해이고, $I_1 \cap I_2$의 모든 원소 $t$에서 $\varphi_1(t) = \varphi_2(t)$라 하자.
   - (i) $I_1 \cup I_2$는 구간이고, 합집합 $\varphi = \varphi_1 \cup \varphi_2$는 $I_1 \cup I_2$에서 $\mathbb{R}^n$으로의 함수이며, $\varphi|_{I_1} = \varphi_1$, $\varphi|_{I_2} = \varphi_2$이다. 곧 $t \in I_1$이면 $\varphi(t) = \varphi_1(t)$이고 $t \in I_2$이면 $\varphi(t) = \varphi_2(t)$이다.
   - (ii) $\varphi$는 $I_1 \cup I_2$ 위에서 $x' = F(t, x)$의 해이다. $t_0$이 실수, $x_0 \in \mathbb{R}^n$이고 $\varphi_1$이 $I_1$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_0) = x_0$의 해이면, $\varphi$는 $I_1 \cup I_2$ 위에서 같은 초깃값 문제의 해이다.
3. (끝점에서 이어 붙이기) $I_1$, $I_2$가 구간이고 $\varphi_1$, $\varphi_2$가 (2)와 같이 각각 $I_1$, $I_2$ 위의 해라 하자. 실수 $c$가 $I_1$의 최댓값이면서 $I_2$의 최솟값이고 $\varphi_1(c) = \varphi_2(c)$이면, $I_1 \cap I_2 = \{c\}$이므로 (2)의 가정이 성립한다. 따라서 $\varphi_1 \cup \varphi_2$는 $I_1 \cup I_2$ 위에서 $x' = F(t, x)$의 해이다.
4. (한 점에서 같으면 된다) $F$가 연속이고 [[lipschitz-in-the-state-variable|상태 변수에 대하여 국소 립시츠]]라 하자. (2)의 $\varphi_1$, $\varphi_2$에서 $I_1 \cap I_2$의 원소 $t_1$ 하나에서 $\varphi_1(t_1) = \varphi_2(t_1)$이면 $I_1 \cap I_2$의 모든 원소에서 $\varphi_1 = \varphi_2$이다. 따라서 (2)의 결론이 성립한다.
:::

:::english
$n$ is a natural number, and systems of first-order differential equations $x' = F(t, x)$ and their solutions, and initial value problems and their solutions, are those of the entry on systems of first-order differential equations. Derivatives of curves are those of the entry on derivatives of curves and the mean value inequality, intervals are those of the entry on intervals, and a function is, as in the entry on functions, a subset of a cartesian product. Throughout, $D \subseteq \mathbb{R} \times \mathbb{R}^n$ and $F : D \to \mathbb{R}^n$ is a function. Items (1)–(3) need neither continuity of $F$ nor openness of $D$.

1. (Agreeing with a solution near every point) Let $I'$ be an interval and $\varphi : I' \to \mathbb{R}^n$ a function. Suppose that for every element $t$ of $I'$ there are a positive real number $\delta$, an interval $I''$, and a solution $\chi : I'' \to \mathbb{R}^n$ of $x' = F(t, x)$ on $I''$ such that every element $s$ of $I'$ with $|s - t| < \delta$ satisfies $s \in I''$ and $\varphi(s) = \chi(s)$. Then $\varphi$ is a solution of $x' = F(t, x)$ on $I'$.
2. (Two overlapping solutions) Let $I_1$, $I_2$ be intervals with $I_1 \cap I_2 \ne \emptyset$, let $\varphi_1 : I_1 \to \mathbb{R}^n$ and $\varphi_2 : I_2 \to \mathbb{R}^n$ be solutions of $x' = F(t, x)$ on $I_1$ and $I_2$ respectively, and suppose $\varphi_1(t) = \varphi_2(t)$ for every element $t$ of $I_1 \cap I_2$.
   - (i) $I_1 \cup I_2$ is an interval, the union $\varphi = \varphi_1 \cup \varphi_2$ is a function from $I_1 \cup I_2$ to $\mathbb{R}^n$, and $\varphi|_{I_1} = \varphi_1$, $\varphi|_{I_2} = \varphi_2$. That is, $\varphi(t) = \varphi_1(t)$ if $t \in I_1$ and $\varphi(t) = \varphi_2(t)$ if $t \in I_2$.
   - (ii) $\varphi$ is a solution of $x' = F(t, x)$ on $I_1 \cup I_2$. If $t_0$ is a real number, $x_0 \in \mathbb{R}^n$, and $\varphi_1$ is a solution on $I_1$ of the initial value problem $x' = F(t, x)$, $x(t_0) = x_0$, then $\varphi$ is a solution of the same initial value problem on $I_1 \cup I_2$.
3. (Gluing at an endpoint) Let $I_1$, $I_2$ be intervals and let $\varphi_1$, $\varphi_2$ be solutions on $I_1$ and $I_2$ as in (2). If a real number $c$ is the maximum of $I_1$ and the minimum of $I_2$ and $\varphi_1(c) = \varphi_2(c)$, then $I_1 \cap I_2 = \{c\}$, so the hypothesis of (2) holds. Hence $\varphi_1 \cup \varphi_2$ is a solution of $x' = F(t, x)$ on $I_1 \cup I_2$.
4. (Agreement at one point suffices) Let $F$ be continuous and locally Lipschitz in the state variable. If $\varphi_1$, $\varphi_2$ are as in (2) and $\varphi_1(t_1) = \varphi_2(t_1)$ for a single element $t_1$ of $I_1 \cap I_2$, then $\varphi_1 = \varphi_2$ at every element of $I_1 \cap I_2$. Hence the conclusion of (2) holds.
:::

## 직관

해인지 아닌지는 점마다 그 가까이만 보고 정해집니다. 해의 조건은 "그래프가 $D$에 든다"와 "각 시각의 미분계수가 $F$의 값과 같다"인데, 미분계수는 그 시각 가까이의 값만으로 정해지기 때문입니다. (1)은 이것을 "점마다 그 가까이에서 어떤 해와 같으면 해"라고 적은 것입니다.

길을 두 구간으로 나눠 걸은 기록을 하나로 합치는 일을 생각해 봅시다. 두 기록이 겹치는 시간에 같은 자리를 가리키기만 하면 하나의 기록으로 합칠 수 있습니다. (2)가 이 말이고, 겹치는 시간이 한 순간뿐인 경우가 (3)입니다. 이음매의 시각 $c$에서는 왼쪽 구간의 해가 왼쪽에서 본 미분계수를, 오른쪽 구간의 해가 오른쪽에서 본 미분계수를 주는데, 둘 다 해의 조건에 의해 같은 값 $F(c, \varphi(c))$이므로 이어 붙인 함수가 $c$에서 미분가능합니다.

겹치는 곳 전체에서 같다는 가정은 확인하기 번거롭습니다. $F$가 연속이고 국소 립시츠이면 [[uniqueness-on-an-interval|구간 전체에서의 유일성]]에 의해 한 시각에서 같기만 하면 겹치는 곳 전체에서 같으므로, (4)처럼 한 점만 보면 됩니다. 여러 해를 한꺼번에 이어 붙이는 일은 [[maximal-solution|최대 해]]가 집합족의 합집합으로 합니다.

## 증명

:::idea
곡선의 미분가능을 "$|s - t| < \delta$이면 $\lVert \gamma(s) - \gamma(t) - (s - t)v \rVert \le \varepsilon|s - t|$" 꼴로 쓰면, 가까운 점들이 두 구간에 나뉘어 있어도 두 구간에서 얻은 $\delta$ 가운데 작은 것으로 한꺼번에 누를 수 있다.
:::

:::hint
(2)에서 $t \in I_1$이지만 $t \notin I_2$이면, $I_1 \cap I_2$의 원소 $u$까지의 거리보다 $t$에 가까운 $I_1 \cup I_2$의 원소는 모두 $I_1$에 듭니다. $I_2$의 원소 $s$가 그렇게 가까우면 $t$가 $s$와 $u$ 사이에 있거나 $s$가 $t$와 $u$ 사이에 있다는 것을 따져 보세요.
:::

:::proof
"곡선 (1)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (1)의 (가)와 (다)가 같다는 것이다. 곧 곡선 $\gamma : I \to \mathbb{R}^n$이 $t \in I$에서 미분가능하고 $\gamma'(t) = v$인 것은 정확히 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 $s \in I$, $|s - t| < \delta$인 모든 $s$에서 $\lVert \gamma(s) - \gamma(t) - (s - t)v \rVert \le \varepsilon|s - t|$일 때이다. 해의 조건 (a), (b)는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다.

**(가) 한 점에서.** $t \in I'$이고, 양의 실수 $\delta$, 구간 $I''$, $I''$ 위에서 $x' = F(t, x)$의 해 $\chi$가 있어 $|s - t| < \delta$인 $I'$의 모든 원소 $s$가 $s \in I''$이고 $\varphi(s) = \chi(s)$를 만족한다고 하자. 이때 $(t, \varphi(t)) \in D$이고, $\varphi$는 $t$에서 미분가능하며 $\varphi'(t) = F(t, \varphi(t))$임을 보인다. $s = t$에 가정을 쓰면 $t \in I''$이고 $\varphi(t) = \chi(t)$이다. $\chi$는 해이므로 (a)에 의해 $(t, \varphi(t)) = (t, \chi(t)) \in D$이고, (b)에 의해 $\chi$는 $t$에서 미분가능하며 $v = \chi'(t) = F(t, \chi(t)) = F(t, \varphi(t))$이다. 양수 $\varepsilon$이 주어지면 곡선 (1)에 의해 양수 $\delta_\chi$가 있어 $s \in I''$, $|s - t| < \delta_\chi$이면 $\lVert \chi(s) - \chi(t) - (s - t)v \rVert \le \varepsilon|s - t|$이다. $\delta' = \min\{\delta, \delta_\chi\}$로 두자. $s \in I'$이고 $|s - t| < \delta'$이면 가정에 의해 $s \in I''$, $\varphi(s) = \chi(s)$이므로
$$
\begin{aligned}
&\lVert \varphi(s) - \varphi(t) - (s - t)v \rVert \\
&\quad = \lVert \chi(s) - \chi(t) - (s - t)v \rVert \\
&\quad \le \varepsilon|s - t|
\end{aligned}
$$
이다. 곡선 (1)에 의해 $\varphi$는 $t$에서 미분가능하고 $\varphi'(t) = v = F(t, \varphi(t))$이다.

**(1).** 가정에 의해 $I'$의 모든 원소 $t$에서 (가)의 가정이 성립하므로, (가)에 의해 해의 조건 (a), (b)가 성립한다.

**(2)의 (i).** $I_1 \cap I_2$의 원소 $u$를 하나 잡는다. *구간.* $I_1$은 서로 다른 두 원소를 가지므로 $I_1 \cup I_2$도 그렇다. $x$, $z \in I_1 \cup I_2$이고 $x < y < z$라 하자. $x$, $z$가 둘 다 $I_1$에 들면 [[interval]]의 조건 (ii)에 의해 $y \in I_1$이고, 둘 다 $I_2$에 들어도 같다. $x \in I_1$, $z \in I_2$라 하자. $y \le u$이면 $y = u$이거나 $x < y < u$이고 $x$, $u \in I_1$이므로 $y \in I_1$이다. $u < y$이면 $u < y < z$이고 $u$, $z \in I_2$이므로 $y \in I_2$이다. $x \in I_2$, $z \in I_1$이면 $I_1$과 $I_2$의 자리를 바꿔 같은 논법을 쓴다. 따라서 $I_1 \cup I_2$는 구간이다.

*함수.* $\varphi_1 \subseteq I_1 \times \mathbb{R}^n$이고 $\varphi_2 \subseteq I_2 \times \mathbb{R}^n$이므로 $\varphi \subseteq (I_1 \cup I_2) \times \mathbb{R}^n$이다([[set-operations|합집합]]). $t \in I_1 \cup I_2$이면 $t \in I_1$일 때 $(t, \varphi_1(t)) \in \varphi$, $t \in I_2$일 때 $(t, \varphi_2(t)) \in \varphi$이므로 [[function]]의 조건 (존재)가 성립한다. $(t, y)$, $(t, y') \in \varphi$라 하자. 둘 다 $\varphi_1$에 들면 $\varphi_1$이 함수이므로 $y = y'$이고, 둘 다 $\varphi_2$에 들어도 같다. $(t, y) \in \varphi_1$, $(t, y') \in \varphi_2$이면 $t \in I_1 \cap I_2$이므로 $y = \varphi_1(t) = \varphi_2(t) = y'$이다. 따라서 (유일)이 성립하고 $\varphi$는 함수이다. $t \in I_1$이면 $(t, \varphi_1(t)) \in \varphi$이므로 $\varphi(t) = \varphi_1(t)$이고, $I_2$도 같다.

**(2)의 (ii).** $t \in I_1 \cup I_2$라 하자. (a): $t \in I_1$이면 $(t, \varphi(t)) = (t, \varphi_1(t)) \in D$이고, $t \in I_2$일 때도 같다. (b)를 세 경우로 나눠 보인다.

*$t \in I_1 \cap I_2$인 경우.* $\varphi(t) = \varphi_1(t) = \varphi_2(t)$이고 두 해의 (b)에 의해 $\varphi_1'(t) = \varphi_2'(t) = F(t, \varphi(t))$이다. 이 값을 $v$라 하자. 양수 $\varepsilon$이 주어지면 곡선 (1)에 의해 양수 $\delta_1$, $\delta_2$가 있어, $k = 1, 2$에 대하여 $s \in I_k$, $|s - t| < \delta_k$이면 $\lVert \varphi_k(s) - \varphi_k(t) - (s - t)v \rVert \le \varepsilon|s - t|$이다. $\delta = \min\{\delta_1, \delta_2\}$로 두면, $s \in I_1 \cup I_2$이고 $|s - t| < \delta$일 때 $s$가 드는 $I_k$에서 $\varphi(s) = \varphi_k(s)$, $\varphi(t) = \varphi_k(t)$이므로 같은 부등식이 $\varphi$에 대해 성립한다. 곡선 (1)에 의해 $\varphi$는 $t$에서 미분가능하고 $\varphi'(t) = v = F(t, \varphi(t))$이다.

*$t \in I_1$이고 $t \notin I_2$인 경우.* 위의 $u$는 $I_2$에 들므로 $u \ne t$이고, $\delta_0 = |u - t|$는 양수이다. $s \in I_1 \cup I_2$이고 $|s - t| < \delta_0$이면 $s \in I_1$임을 보이자. $s \in I_2$이고 $s \notin I_1$이라 하자. 그러면 $s \ne t$이다. $t$가 $s$와 $u$ 사이에 있으면(곧 $s < t < u$이거나 $u < t < s$이면) $s$, $u \in I_2$이므로 $t \in I_2$가 되어 어긋난다. 그렇지 않으면 $s$와 $u$는 $t$의 같은 쪽에 있고 $|s - t| < |u - t|$이므로 $s$는 $t$와 $u$ 사이에 있다. $t$, $u \in I_1$이므로 $s \in I_1$이 되어 다시 어긋난다. 따라서 $s \in I_1$이고 $\varphi(s) = \varphi_1(s)$이다. 따라서 (가)의 가정이 이 $t$에서 $\delta_0$, $I'' = I_1$, $\chi = \varphi_1$로 성립하고(이때 $I'$은 $I_1 \cup I_2$이다), (가)에 의해 $\varphi$는 $t$에서 미분가능하며 $\varphi'(t) = F(t, \varphi(t))$이다.

*$t \in I_2$이고 $t \notin I_1$인 경우.* 앞의 경우에서 $I_1$과 $I_2$, $\varphi_1$과 $\varphi_2$의 자리를 바꾼다.

따라서 $\varphi$는 $I_1 \cup I_2$ 위에서 $x' = F(t, x)$의 해이다. 초깃값 문제: $t_0 \in I_1 \subseteq I_1 \cup I_2$이고 $\varphi(t_0) = \varphi_1(t_0) = x_0$이다.

**(3).** $c$는 $I_1$과 $I_2$에 든다. $t \in I_1 \cap I_2$이면 $c$가 $I_1$의 최댓값이므로 $t \le c$이고 $I_2$의 최솟값이므로 $c \le t$이어서 $t = c$이다([[upper-bound-and-supremum]]). 따라서 $I_1 \cap I_2 = \{c\} \ne \emptyset$이고, $\varphi_1(c) = \varphi_2(c)$는 (2)의 가정 "$I_1 \cap I_2$의 모든 원소에서 같다"와 같은 말이다. (2)에 의해 결론이 나온다.

**(4).** [[uniqueness-on-an-interval|구간 전체에서의 유일성]]의 (1)을 $t_0 = t_1$에 쓰면 $I_1 \cap I_2$의 모든 원소에서 $\varphi_1 = \varphi_2$이다. $t_1 \in I_1 \cap I_2$이므로 $I_1 \cap I_2 \ne \emptyset$이고, (2)에 의해 결론이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[오른쪽 변이 시각의 절댓값인 방정식]
$D = \mathbb{R} \times \mathbb{R}^1$이고 $F(t, x) = |t|e_1$이라 합시다. 구간 $I_1 = \{t \in \mathbb{R} : t \le 0\}$, $I_2 = \{t \in \mathbb{R} : 0 \le t\}$([[interval]]의 (2)) 위에 $\varphi_1(t) = -\tfrac{1}{2}t^2 e_1$, $\varphi_2(t) = \tfrac{1}{2}t^2 e_1$을 둡니다. [[derivative]]의 (1)과 [[derivative-rules|미분법]]의 (1), (4)에 의해 $I_1$ 위의 실함수 $-\tfrac{1}{2}tt$는 미분가능하고 도함수의 $t$에서의 값은 $-t$이며, $t \le 0$이면 $-t = |t|$입니다([[absolute-value|절댓값]]). [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (1)로 성분을 보면 $\varphi_1$은 $I_1$ 위의 해이고, 같은 계산으로 $\varphi_2$는 $I_2$ 위의 해입니다.

$0$은 $I_1$의 최댓값이고 $I_2$의 최솟값이며 $\varphi_1(0) = \varphi_2(0) = 0e_1$이므로, (3)에 의해 $\varphi_1 \cup \varphi_2$는 $I_1 \cup I_2 = \mathbb{R}$ 위의 해입니다. 그 $t$에서의 값은 $t \le 0$이면 $-\tfrac{1}{2}t^2 = \tfrac{1}{2}t|t|$, $0 \le t$이면 $\tfrac{1}{2}t^2 = \tfrac{1}{2}t|t|$이므로 $\tfrac{1}{2}t|t|e_1$입니다. 식의 모양이 $0$에서 바뀌고 $|t|$ 자신은 $0$에서 미분가능하지 않지만([[derivative]]의 (3)), 이어 붙인 해는 $0$에서 미분가능하고 그 미분계수는 $F(0, 0e_1) = 0e_1$입니다.
:::

:::counterexample[공통점이 없는 두 열린구간 위의 해]
$D = \mathbb{R} \times \mathbb{R}^1$이고 $F(t, x) = 0e_1$이라 합시다. 상수 곡선의 도함수는 $0$이므로([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)) 열린구간 $(-1, 0)$ 위의 $\varphi_1(t) = 0e_1$과 $(0, 1)$ 위의 $\varphi_2(t) = e_1$은 둘 다 해입니다. 그러나 $(-1, 0) \cap (0, 1) = \emptyset$이어서 (2)를 쓸 수 없고, 실제로 합집합 $(-1, 0) \cup (0, 1)$은 $-\tfrac{1}{2} < 0 < \tfrac{1}{2}$인데 $0$을 원소로 갖지 않으므로 구간이 아닙니다.

$0$에서의 값 $w$를 더해 $(-1, 1)$ 위의 함수 $\psi$를 만들어도 해가 되지 않습니다. $F$는 상수이므로 연속이고 상태 변수에 대하여 $0$-립시츠라 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (3)에 의해 국소 립시츠입니다. $(-1, 1)$ 위의 상수 곡선 $0e_1$도 해이므로, $\psi$가 해라면 둘이 $-\tfrac{1}{2}$에서 같으니 [[uniqueness-on-an-interval|구간 전체에서의 유일성]]의 (1)에 의해 $\psi(\tfrac{1}{2}) = 0e_1$이어야 하는데 $\psi(\tfrac{1}{2}) = \varphi_2(\tfrac{1}{2}) = e_1$입니다.
:::

## 확인 질문

:::check[$D = \mathbb{R} \times \mathbb{R}^1$, $F(t, x) = e_1$일 때 $[0, 1]$ 위의 해 $te_1$과 $[1, 2]$ 위의 해 $(t + c)e_1$을 (3)으로 이어 붙이려면 실수 $c$는 무엇이어야 하는가?]
$(t + c)e_1$의 도함수는 $e_1$이므로 모든 $c$에서 $[1, 2]$ 위의 해입니다. $1$은 $[0, 1]$의 최댓값이고 $[1, 2]$의 최솟값이므로 (3)의 조건은 $1e_1 = (1 + c)e_1$, 곧 $c = 0$입니다. 이때 이어 붙인 해는 $[0, 2]$ 위의 $te_1$입니다.
:::

:::check[(4)의 가정 아래 $[0, 2]$ 위의 해 $\varphi_1$과 $[1, 3]$ 위의 해 $\varphi_2$를 이어 붙이려면 무엇을 확인하면 되는가?]
$I_1 \cap I_2 = [1, 2]$이므로, $1 \le t_1 \le 2$인 $t_1$ 하나에서 $\varphi_1(t_1) = \varphi_2(t_1)$인지만 보면 됩니다. 그러면 (4)에 의해 $[1, 2]$ 전체에서 같고, $\varphi_1 \cup \varphi_2$는 $[0, 3]$ 위의 해입니다.
:::
