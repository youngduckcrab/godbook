---
title: 최대 해
title_en: Maximal Solution
aliases: [최대 구간, 최대 존재 구간, 해의 최대 연장, maximal solution, maximal interval of existence, maximal interval]
kind: theorem
field: ordinary-differential-equations
msc: ["34A12"]
level: undergrad
summary: "초깃값 문제의 해 가운데 다른 모든 해의 정의역을 품는 것을 최대 해라 하고, F 가 연속이고 상태 변수에 대하여 국소 립시츠이면 해가 하나라도 있을 때 최대 해가 정확히 하나 있으며 모든 해가 그 제한이라는 것을 해 전체의 합집합으로 보인다. 정의역 D 가 열려 있으면 최대 구간에 가장 큰 원소도 가장 작은 원소도 없다는 것, 해 위의 점에서 다시 시작해도 같은 최대 해라는 것, n = 1 에서 한 변수 방정식과의 대응, 시각을 뒤집은 방정식과의 대응을 진술한다."
requires: [set, subset, function, set-operations, family-of-sets, adding-or-removing-an-element, function-composition, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, interval, least-upper-bound-property, upper-bound-and-supremum, infimum-exists, derivative, derivative-rules, real-valued-function, continuous-function, continuity-of-sum-and-product, continuity-agrees-with-analysis, real-function-space, standard-basis, norm-in-inner-product-space, metric-space-examples, open-ball, open-set-in-metric-space, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, lipschitz-map, compact-space, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, continuity-of-maps-into-rn, curves-and-mean-value-inequality, continuous-function-on-a-rectangle, initial-value-problem-and-integral-equation, system-of-first-order-equations, lipschitz-in-the-state-variable, local-existence-for-systems, uniqueness-on-an-interval, gluing-solutions]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.6절 Extensibility of solutions, Theorem 2.13 과 그 증명, 그 뒤 문단 (p.51); 6.2절 The flow of an autonomous equation, 식 (6.11) (p.189); 1.3절 First order autonomous equations, 연습문제 1.13 (p.12); 9.2절 Stable and unstable manifolds, Theorem 9.3 앞 문단 (p.257); 6.2절 f → −f 문단 (p.190)"
    checked: original
    note: "출처 Theorem 2.13(p.51)은 국소 해가 있고 하나뿐이면 최대 해가 최대 구간 I_{(t₀,x₀)} = (T₋, T₊) 위에 하나 있다고 진술하고, 열린구간 위의 해 전체 S 의 정의역의 합집합 I 위에서 φ_max(t) 를 't ∈ I_φ 인 어떤 φ ∈ S 의 φ(t)' 로 정한다. 이 항목은 해를 ℝ × ℝⁿ 의 부분집합(그래프)으로 보아 해 전체의 집합족의 합집합으로 최대 해를 정하고, 해의 정의역을 열린구간으로 제한하지 않는다. 최대 해라는 것을 출처는 '더 큰 구간 위의 해가 있을 수 없다'로 말하고, 이 항목은 '모든 해의 정의역을 품는다'로 정의한다. 출처는 D 가 열려 있다는 것을 처음부터 가정해 최대 구간이 열린구간이라고 적고, 이 항목은 그것을 (3)으로 따로 보인다(최대 구간이 위·아래로 유계가 아닐 수 있다). 출처 증명의 '모든 t₁ > t₀ 에 대하여 (t₀ − ε, t₁ + ε) 에서 φ_max = φ 인 φ ∈ S 가 있다'에는 ε 이 어디서 오는지 적혀 있지 않다. 이 항목은 J 의 두 점을 품는 해를 gluing-solutions (2)로 만들고 그 항목의 (1)로 미분가능을 보인다. 출처는 그 뒤 문단에서 이 해를 maximal solution, 실수 전체에서 정의된 해를 global solution 이라 부른다. 출처 6.2절의 (6.11)(p.189)은 자율 방정식의 흐름에 대해 Φ(t + s, x) = Φ(t, Φ(s, x)) 를 진술한다. (4)는 비자율 방정식의 최대 해에 대한 같은 꼴의 사실이다. 출처는 (6)의 시각 뒤집기를 일반 방정식의 명제로 진술하지 않는다(책 전체에서 검색어 reversing 1건, time reversal 1건, reverse 4건, x(−t) 1건을 읽었다). 연습문제 1.13 의 힌트(p.12)는 그 연습문제의 방정식에서 x(t) 가 해이면 x(−t) 도 해라고 적고, 9.2절(p.257)은 불안정 다양체를 시각을 t → −t 로 뒤집어 얻는다고 적는다. 출처 6.2절(p.190)은 자율 방정식에서 f → −f 로 바꾸면 흐름이 Φ(t, x) → Φ(−t, x) 로 바뀐다고 적으며, (6)의 자율 방정식의 경우이다. (5)는 이 사이트가 ℝ 과 ℝ¹ 을 다른 집합으로 다루기 때문에 둔 번호이다. 출처의 f 의 정의역은 ℝ^{n+1} 의 열린집합이다."
  - ref: lebl-diffyqs
    loc: "1.2절 Example 1.2.3 (p.30); 1.1절 Example 1.1.4 (pp.23–24); 1.5.3소절 Homogeneous equations 와 Example 1.5.2 (pp.48–49); 3.1.5소절 Picard's theorem, Theorem 3.1.1 뒤 문단 (p.125)"
    checked: original
    note: "출처 Example 1.2.3(p.30)은 y′ = y², y(0) = 1 의 해가 구간 (−∞, 1) 에서만 있다고 적고, Example 1.1.4(p.24)는 초깃값 0 을 품는 구간 (−∞, 1) 에서만 해를 본다고 적는다. 3.1.5소절(p.125)은 연립 방정식에서도 해가 모든 시각에 있지는 않을 수 있다고 적는다. 출처에 '최대 해'라는 이름은 나오지 않는다(책 전체에서 검색어 maximal 7건은 모두 다른 뜻이고, maximal interval·largest interval·biggest interval 은 0건, extend 44건은 모두 4장 이후의 주기 연장이다). 예시 '시각이 양수인 곳에서만 정해진 평면의 방정식'의 오른쪽 변 t⁻¹x 는 출처 1.5.3소절(pp.48–49)의 꼴 y′ = F(y/x) 에서 F(v) = v 인 경우이고, 출처도 그 소절에서 x = 0 에서 나눗셈이 안 되므로 초깃값에 따라 x > 0 이나 x < 0 만 본다고 적는다(Example 1.5.2 는 초깃값이 x = 1 이라 x > 0 을 본다)."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(콤팩트 탈출 증명 통독 — 르베그 수, K′, 처음 벗어나는 시각의 하한으로 선택 없이). 자기 검토에서 거짓이거나 근거 없던 설명 문장 7건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $\mathbb{R} \times \mathbb{R}^n$의 거리 $d$, 연립 1계 미분방정식 $x' = F(t, x)$와 그 해, 초깃값 문제와 그 해는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이며, 상태 변수에 대한 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이다. 함수는 [[function]]의 뜻으로 곱집합의 부분집합이고, 집합족과 그 합집합은 [[family-of-sets]]의 것이며, $\mathbb{R}$의 부분집합 $E$에 대한 $-E = \{-t : t \in E\}$는 [[infimum-exists|하한의 존재]]의 것이다. 아래에서 $D \subseteq \mathbb{R} \times \mathbb{R}^n$, $F : D \to \mathbb{R}^n$이고, $t_0$은 실수, $x_0 \in \mathbb{R}^n$이며, "초깃값 문제"는 $x' = F(t, x)$, $x(t_0) = x_0$이다.

**최대 해.** $J$가 구간이고 $\varphi : J \to \mathbb{R}^n$이라 하자. $\varphi$가 초깃값 문제의 **최대 해**(maximal solution)라는 것은 정확히 $\varphi$가 $J$ 위에서 초깃값 문제의 해이고, 구간 $I'$ 위에서 초깃값 문제의 해인 모든 $\psi : I' \to \mathbb{R}^n$에서 $I' \subseteq J$일 때이다.

(1)–(5)에서는 $F$가 연속이고 상태 변수에 대하여 국소 립시츠라고 가정한다. $D$가 열린집합이라는 가정은 (3)에서만 쓴다.

1. (존재와 유일) 초깃값 문제가 어느 구간 위에서 해를 가지면 최대 해가 정확히 하나 있다. 구간 $I'$이 있어 $I'$ 위에서 초깃값 문제의 해인 함수 $I' \to \mathbb{R}^n$ 전체의 집합을 $\mathcal{S}$라 하면, $\mathcal{S}$는 $\mathbb{R} \times \mathbb{R}^n$의 집합족이고 최대 해는 집합으로서 $\bigcup \mathcal{S}$이다. 최대 해의 정의역을 이 초깃값 문제의 **최대 구간**(maximal interval)이라 한다.
2. (모든 해는 최대 해의 제한) $\varphi : J \to \mathbb{R}^n$이 초깃값 문제의 최대 해이고, $\psi : I' \to \mathbb{R}^n$이 구간 $I'$ 위에서 초깃값 문제의 해이면 $I' \subseteq J$이고 $\psi = \varphi|_{I'}$이다.
3. (열린 정의역) $D$가 $(\mathbb{R} \times \mathbb{R}^n, d)$에서 열린집합이고 $(t_0, x_0) \in D$라 하자. 그러면 초깃값 문제는 어느 구간 위에서 해를 가지므로 최대 해 $\varphi : J \to \mathbb{R}^n$이 있고, $J$는 최댓값도 최솟값도 갖지 않는다. 또 다음이 성립한다.
   - (i) $J$가 위로 유계이면 $\beta = \sup J$는 $J$의 원소가 아니고, $t_0 \le t < \beta$인 모든 실수 $t$는 $J$에 든다. $J$가 위로 유계가 아니면 $t_0 \le t$인 모든 실수 $t$가 $J$에 든다.
   - (ii) $J$가 아래로 유계이면 $\alpha = \inf J$는 $J$의 원소가 아니고, $\alpha < t \le t_0$인 모든 실수 $t$는 $J$에 든다. $J$가 아래로 유계가 아니면 $t \le t_0$인 모든 실수 $t$가 $J$에 든다.
4. (해 위의 점에서 다시 시작) $\varphi : J \to \mathbb{R}^n$이 초깃값 문제의 최대 해이고 $t_1 \in J$이면, $\varphi$는 초깃값 문제 $x' = F(t, x)$, $x(t_1) = \varphi(t_1)$의 최대 해이기도 하다.
5. ($n = 1$과 한 변수 방정식) $n = 1$이라 하자. $I_1$, $I_2$가 구간이고 $G : I_1 \times I_2 \to \mathbb{R}$가 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 뜻으로 연속이며, $\check{D}$, $\check{G} : \check{D} \to \mathbb{R}^1$과 실함수 $f$에 대한 $\check{f}$는 연립 1계 미분방정식의 (4)의 것(그 항목의 $I$, $J$, $F$를 $I_1$, $I_2$, $G$로 쓴 것)이라 하자. $\check{G}$가 상태 변수에 대하여 국소 립시츠이고, $c \in I_1$, $y_0$은 실수이며, [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]의 초깃값 문제 $y' = G(x, y)$, $y(c) = y_0$이 어느 구간 위에서 해를 가진다고 하자. 그러면 구간 $J_1$ 위에서 이 초깃값 문제의 해인 실함수 $f : J_1 \to \mathbb{R}$로서, 이 초깃값 문제의 모든 해 $g : I' \to \mathbb{R}$에서 $I' \subseteq J_1$이고 $g = f|_{I'}$인 것이 정확히 하나 있다. 이 $f$에 대하여 $\check{f}$는 초깃값 문제 $x' = \check{G}(t, x)$, $x(c) = y_0e_1$의 최대 해이다. 이 $f$를 한 변수 초깃값 문제의 **최대 해**라고도 부른다.
6. (시각 뒤집기) $\rho(t, x) = (-t, x)$로 정한 $\rho : \mathbb{R} \times \mathbb{R}^n \to \mathbb{R} \times \mathbb{R}^n$과 $D^- = \rho(D) = \{(-t, x) : (t, x) \in D\}$, $F^-(t, x) = -F(-t, x)$로 정한 $F^- : D^- \to \mathbb{R}^n$을 생각한다. 구간 $I'$ 위의 함수 $\varphi : I' \to \mathbb{R}^n$에 대하여 $\varphi^-(t) = \varphi(-t)$로 정한 함수 $\varphi^- : -I' \to \mathbb{R}^n$을 생각한다. 위첨자 $-$는 시각을 뒤집었다는 표시이고 역함수가 아니다.
   - (i) $\rho$는 거리 $d$를 보존하는 전단사이고 $\rho \circ \rho$는 항등사상이다. 따라서 $\rho(D^-) = D$, $(F^-)^- = F$이다. $-I'$은 구간이고 $-(-I') = I'$, $(\varphi^-)^- = \varphi$이다. $A \subseteq \mathbb{R} \times \mathbb{R}^n$이 열린집합이면 $\rho(A)$도 열린집합이고, $A$가 $\mathbb{R} \times \mathbb{R}^n$의 콤팩트 부분집합이면 $\rho(A)$도 그렇다.
   - (ii) $F$가 연속이면 $F^-$도 연속이고, $F$가 상태 변수에 대하여 국소 립시츠이면 $F^-$도 그렇다.
   - (iii) $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 해인 것은 정확히 $\varphi^-$가 $-I'$ 위에서 $x' = F^-(t, x)$의 해일 때이고, 그때 모든 $t \in -I'$에서 $(\varphi^-)'(t) = -\varphi'(-t)$이다. $\varphi$가 $I'$ 위에서 초깃값 문제의 해인 것은 정확히 $\varphi^-$가 $-I'$ 위에서 초깃값 문제 $x' = F^-(t, x)$, $x(-t_0) = x_0$의 해일 때이다.
   - (iv) $\varphi : J \to \mathbb{R}^n$이 초깃값 문제의 최대 해인 것은 정확히 $\varphi^- : -J \to \mathbb{R}^n$이 초깃값 문제 $x' = F^-(t, x)$, $x(-t_0) = x_0$의 최대 해일 때이다.
:::

:::english
$n$ is a natural number, and the metric $d$ on $\mathbb{R} \times \mathbb{R}^n$, systems of first-order differential equations $x' = F(t, x)$ and their solutions, and initial value problems and their solutions are those of the entry on systems of first-order differential equations; local Lipschitz continuity in the state variable is that of the entry on the Lipschitz condition in the state variable. A function is, as in the entry on functions, a subset of a cartesian product, families of sets and their unions are those of the entry on families of sets, and for a subset $E$ of $\mathbb{R}$, $-E = \{-t : t \in E\}$ is as in the entry on the existence of infima. Throughout, $D \subseteq \mathbb{R} \times \mathbb{R}^n$, $F : D \to \mathbb{R}^n$, $t_0$ is a real number, $x_0 \in \mathbb{R}^n$, and "the initial value problem" means $x' = F(t, x)$, $x(t_0) = x_0$.

**Maximal solutions.** Let $J$ be an interval and $\varphi : J \to \mathbb{R}^n$. $\varphi$ is a **maximal solution** of the initial value problem exactly when $\varphi$ is a solution of the initial value problem on $J$ and every $\psi : I' \to \mathbb{R}^n$ that is a solution of the initial value problem on an interval $I'$ satisfies $I' \subseteq J$.

In (1)–(5), $F$ is assumed to be continuous and locally Lipschitz in the state variable. The assumption that $D$ is open is used only in (3).

1. (Existence and uniqueness) If the initial value problem has a solution on some interval, it has exactly one maximal solution. Let $\mathcal{S}$ be the set of all functions $I' \to \mathbb{R}^n$ that are solutions of the initial value problem on some interval $I'$; then $\mathcal{S}$ is a family of subsets of $\mathbb{R} \times \mathbb{R}^n$, and the maximal solution is, as a set, $\bigcup \mathcal{S}$. The domain of the maximal solution is called the **maximal interval** of this initial value problem.
2. (Every solution is a restriction of the maximal solution) If $\varphi : J \to \mathbb{R}^n$ is the maximal solution of the initial value problem and $\psi : I' \to \mathbb{R}^n$ is a solution of the initial value problem on an interval $I'$, then $I' \subseteq J$ and $\psi = \varphi|_{I'}$.
3. (Open domain) Let $D$ be open in $(\mathbb{R} \times \mathbb{R}^n, d)$ and $(t_0, x_0) \in D$. Then the initial value problem has a solution on some interval, so it has a maximal solution $\varphi : J \to \mathbb{R}^n$, and $J$ has neither a maximum nor a minimum. Moreover the following hold.
   - (i) If $J$ is bounded above, then $\beta = \sup J$ is not an element of $J$, and every real number $t$ with $t_0 \le t < \beta$ lies in $J$. If $J$ is not bounded above, every real number $t$ with $t_0 \le t$ lies in $J$.
   - (ii) If $J$ is bounded below, then $\alpha = \inf J$ is not an element of $J$, and every real number $t$ with $\alpha < t \le t_0$ lies in $J$. If $J$ is not bounded below, every real number $t$ with $t \le t_0$ lies in $J$.
4. (Restarting at a point of the solution) If $\varphi : J \to \mathbb{R}^n$ is the maximal solution of the initial value problem and $t_1 \in J$, then $\varphi$ is also the maximal solution of the initial value problem $x' = F(t, x)$, $x(t_1) = \varphi(t_1)$.
5. ($n = 1$ and the single equation) Let $n = 1$. Let $I_1$, $I_2$ be intervals and let $G : I_1 \times I_2 \to \mathbb{R}$ be continuous in the sense of the entry on continuous functions on a closed rectangle, and let $\check{D}$, $\check{G} : \check{D} \to \mathbb{R}^1$, and $\check{f}$ for a real-valued function $f$ be those of item (4) of the entry on systems of first-order differential equations (with that entry's $I$, $J$, $F$ written $I_1$, $I_2$, $G$). Suppose $\check{G}$ is locally Lipschitz in the state variable, $c \in I_1$, $y_0$ is a real number, and the initial value problem $y' = G(x, y)$, $y(c) = y_0$ of the entry on initial value problems and the integral equation has a solution on some interval. Then there is exactly one real-valued function $f : J_1 \to \mathbb{R}$, a solution of this initial value problem on an interval $J_1$, such that every solution $g : I' \to \mathbb{R}$ of this initial value problem satisfies $I' \subseteq J_1$ and $g = f|_{I'}$. For this $f$, $\check{f}$ is the maximal solution of the initial value problem $x' = \check{G}(t, x)$, $x(c) = y_0e_1$. This $f$ is also called the **maximal solution** of the single-variable initial value problem.
6. (Reversing time) Consider $\rho : \mathbb{R} \times \mathbb{R}^n \to \mathbb{R} \times \mathbb{R}^n$ given by $\rho(t, x) = (-t, x)$, the set $D^- = \rho(D) = \{(-t, x) : (t, x) \in D\}$, and $F^- : D^- \to \mathbb{R}^n$ given by $F^-(t, x) = -F(-t, x)$. For a function $\varphi : I' \to \mathbb{R}^n$ on an interval $I'$, consider $\varphi^- : -I' \to \mathbb{R}^n$ given by $\varphi^-(t) = \varphi(-t)$. The superscript $-$ marks the reversal of time and does not denote an inverse function.
   - (i) $\rho$ is a bijection preserving the metric $d$, and $\rho \circ \rho$ is the identity map. Hence $\rho(D^-) = D$ and $(F^-)^- = F$. $-I'$ is an interval, $-(-I') = I'$, and $(\varphi^-)^- = \varphi$. If $A \subseteq \mathbb{R} \times \mathbb{R}^n$ is open, so is $\rho(A)$, and if $A$ is a compact subset of $\mathbb{R} \times \mathbb{R}^n$, so is $\rho(A)$.
   - (ii) If $F$ is continuous, so is $F^-$, and if $F$ is locally Lipschitz in the state variable, so is $F^-$.
   - (iii) $\varphi$ is a solution of $x' = F(t, x)$ on $I'$ exactly when $\varphi^-$ is a solution of $x' = F^-(t, x)$ on $-I'$, and then $(\varphi^-)'(t) = -\varphi'(-t)$ for every $t \in -I'$. $\varphi$ is a solution of the initial value problem on $I'$ exactly when $\varphi^-$ is a solution on $-I'$ of the initial value problem $x' = F^-(t, x)$, $x(-t_0) = x_0$.
   - (iv) $\varphi : J \to \mathbb{R}^n$ is a maximal solution of the initial value problem exactly when $\varphi^- : -J \to \mathbb{R}^n$ is a maximal solution of the initial value problem $x' = F^-(t, x)$, $x(-t_0) = x_0$.
:::

## 직관

해를 늘일 수 있는 데까지 늘이면 어디서 멈출까요? 같은 초깃값의 해들을 모두 모아 그 그래프를 겹쳐 놓으면, $F$가 연속이고 국소 립시츠일 때는 두 해가 겹치는 시각에 늘 같은 자리에 있으므로 겹쳐 놓은 그림이 하나의 곡선의 그래프가 됩니다. 이 곡선이 최대 해이고, 그 정의역은 모든 해의 정의역을 품습니다. 함수가 곧 그래프라는 이 사이트의 약속 덕분에 "모든 해의 그래프의 합집합"은 집합족의 합집합 하나로 정해지고, 해를 하나씩 고를 필요가 없습니다.

최대 해가 정말 해인지는 점마다 그 가까이만 보면 됩니다. 최대 구간의 한 점 $t$의 왼쪽과 오른쪽에서 최대 구간의 점을 하나씩 잡고(한쪽에 없으면 $t$ 자신), 그 둘을 품는 두 해를 이어 붙이면 $t$ 가까이를 통째로 덮는 해가 되기 때문입니다. 정의역 $D$가 열려 있으면 최대 구간이 닫힌 끝을 가질 수 없습니다. 끝점이 있다면 그 점의 그래프 위의 점에서 다시 피카르–린델뢰프 정리로 조금 더 가는 해를 얻어 이어 붙일 수 있기 때문입니다. 아래 반례 '정의역이 닫힌 띠인 방정식'은 $D$가 열려 있지 않으면 최대 구간이 닫힌구간일 수 있다는 것을 보입니다.

시각을 뒤집은 방정식 $x' = F^-(t, x)$는 영상을 거꾸로 돌려 보는 것과 같습니다. 거꾸로 돌리면 속도의 방향이 바뀌므로 오른쪽 변에 $-$가 붙습니다. 위쪽 끝에 대해 보인 사실을 뒤집은 방정식에 쓰면 아래쪽 끝에 대한 사실이 됩니다.

## 증명

:::idea
해 전체의 집합족 $\mathcal{S}$의 합집합 $\Phi$는 유일성에 의해 함수이고, 그 정의역의 두 점을 품는 해를 [[gluing-solutions|해의 이어 붙이기]]로 만들 수 있으므로 $\Phi$는 점마다 한 해와 같아 해이다. 모든 해가 $\mathcal{S}$에 들어 $\Phi$에 포함되므로 $\Phi$가 최대 해이다.
:::

:::hint
$\Phi$가 함수라는 것을 보이려면 $(t, x)$와 $(t, y)$가 둘 다 $\Phi$에 들 때 두 점을 품는 해들이 $t$에서 같다는 것을 쓰세요. 두 해는 같은 초깃값 문제의 해입니다.
:::

:::hint
(3)에서 $J$에 가장 큰 원소 $b$가 있다고 하고, $(b, \Phi(b))$에서 시작하는 짧은 구간 위의 해를 이어 붙인 함수가 $\mathcal{S}$에 든다는 것과 그 정의역이 $b$보다 큰 수를 품는다는 것을 견주어 보세요.
:::

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호, "이어 붙이기 (n)"은 [[gluing-solutions|해의 이어 붙이기]]의 번호, "유일성 (n)"은 [[uniqueness-on-an-interval|구간 전체에서의 유일성]]의 번호이다.

**(1).** *$\mathcal{S}$와 $\Phi$.* 함수 $\psi : I' \to \mathbb{R}^n$은 $I' \times \mathbb{R}^n \subseteq \mathbb{R} \times \mathbb{R}^n$의 부분집합이므로, $\mathcal{S}$는 $\mathscr{P}(\mathbb{R} \times \mathbb{R}^n)$의 원소 가운데 "구간 $I'$이 있어 $I'$에서 $\mathbb{R}^n$으로의 함수이고 $I'$ 위에서 초깃값 문제의 해이다"라는 조건을 만족하는 것 전체로, [[family-of-sets]]의 조건으로 정한 부분집합이다. 따라서 $\mathcal{S}$는 $\mathbb{R} \times \mathbb{R}^n$의 집합족이다. $\psi \in \mathcal{S}$의 정의역은 [[function]]에 의해 $\psi$에서 정해지므로 $I_\psi$로 쓴다. $\Phi = \bigcup \mathcal{S}$로 두고, $J$를 $(t, x) \in \Phi$인 $x \in \mathbb{R}^n$이 있는 실수 $t$ 전체의 집합이라 하자. 가정에 의해 $\mathcal{S} \ne \emptyset$이다.

*(가) $\Phi$는 $J$에서 $\mathbb{R}^n$으로의 함수이고, 모든 $\psi \in \mathcal{S}$에서 $I_\psi \subseteq J$, $\psi = \Phi|_{I_\psi}$이다.* $\Phi \subseteq J \times \mathbb{R}^n$이고, $J$의 정의에 의해 [[function]]의 조건 (존재)가 성립한다. $(t, x)$, $(t, y) \in \Phi$이면 $(t, x) \in \psi_1$, $(t, y) \in \psi_2$인 $\psi_1, \psi_2 \in \mathcal{S}$가 있다. $t \in I_{\psi_1} \cap I_{\psi_2}$이고 둘은 같은 초깃값 문제의 해이므로 유일성 (2)에 의해 $x = \psi_1(t) = \psi_2(t) = y$이다. 따라서 (유일)이 성립한다. $\psi \in \mathcal{S}$이고 $t \in I_\psi$이면 $(t, \psi(t)) \in \psi \subseteq \Phi$([[family-of-sets]]의 (1))이므로 $t \in J$이고 $\Phi(t) = \psi(t)$이다.

*(나) $J$는 $t_0$을 품는 구간이다.* $\psi \in \mathcal{S}$이면 $t_0 \in I_\psi \subseteq J$이다. $I_\psi$는 서로 다른 두 원소를 가지므로 $J$도 그렇다. $t_1$, $t_2 \in J$이고 $t_1 < s < t_2$라 하자. (가)에 의해 $t_1 \in I_{\psi_1}$, $t_2 \in I_{\psi_2}$인 $\psi_1, \psi_2 \in \mathcal{S}$가 있다. $s \le t_0$이면 $s = t_0$이거나 $t_1 < s < t_0$이고 $t_1$, $t_0 \in I_{\psi_1}$이므로 $s \in I_{\psi_1}$이다. $t_0 < s$이면 $t_0 < s < t_2$이므로 $s \in I_{\psi_2}$이다. 어느 경우든 $s \in J$이다.

*(다) $J$의 두 원소 $u$, $v$에 대하여 $u, v \in I_\chi$인 $\chi \in \mathcal{S}$가 있다.* $u \in I_{\psi_1}$, $v \in I_{\psi_2}$인 $\psi_1, \psi_2 \in \mathcal{S}$를 잡는다. $t_0 \in I_{\psi_1} \cap I_{\psi_2}$이고, (가)에 의해 $I_{\psi_1} \cap I_{\psi_2}$의 모든 점에서 $\psi_1 = \Phi = \psi_2$이다. 이어 붙이기 (2)에 의해 $\chi = \psi_1 \cup \psi_2$는 구간 $I_{\psi_1} \cup I_{\psi_2}$ 위에서 초깃값 문제의 해이므로 $\chi \in \mathcal{S}$이고, $u$, $v \in I_\chi$이다.

*(라) $\Phi$는 $J$ 위에서 초깃값 문제의 해이다.* $t \in J$라 하자. $s < t$인 $s \in J$가 있으면 그런 수 하나를 $s'$로, 없으면 $s' = t$로 둔다. $t < s$인 $s \in J$가 있으면 그런 수 하나를 $s''$로, 없으면 $s'' = t$로 둔다. 둘 다 $J$의 원소이므로 (다)에 의해 $s', s'' \in I_\chi$인 $\chi \in \mathcal{S}$가 있다. $s' \le t \le s''$이므로 $t \in I_\chi$이다([[interval]]의 조건 (ii)). $\delta_1$을 $s' < t$이면 $t - s'$, 아니면 $1$로 두고, $\delta_2$를 $t < s''$이면 $s'' - t$, 아니면 $1$로 두며, $\delta = \min\{\delta_1, \delta_2\}$로 두자. $u \in J$이고 $|u - t| < \delta$라 하자. $u < t$이면 $t$보다 작은 $J$의 원소가 있으므로 $s' < t$이고 $u > t - \delta_1 = s'$이어서 $s' < u < t$, 곧 $u \in I_\chi$이다. $t < u$이면 같은 이유로 $t < u < s''$이어서 $u \in I_\chi$이다. $u = t$이면 이미 보았다. (가)에 의해 이 $u$에서 $\Phi(u) = \chi(u)$이다. $\chi$는 $I_\chi$ 위에서 $x' = F(t, x)$의 해이므로 이어 붙이기 (1)의 가정이 $J$의 모든 점에서 성립하고, $\Phi$는 $J$ 위에서 $x' = F(t, x)$의 해이다. $\psi \in \mathcal{S}$ 하나에 대해 $\Phi(t_0) = \psi(t_0) = x_0$이다.

*(마) 최대 해이고 하나뿐이다.* (라)에 의해 $\Phi \in \mathcal{S}$이다. 구간 $I'$ 위에서 초깃값 문제의 해인 $\psi$는 $\mathcal{S}$에 들므로 (가)에 의해 $I' \subseteq J$이다. 따라서 $\Phi$는 최대 해이다. $\varphi_2 : J_2 \to \mathbb{R}^n$도 최대 해라 하자. $\Phi$가 $J$ 위의 해이므로 $\varphi_2$의 최대성에 의해 $J \subseteq J_2$이고, $\varphi_2 \in \mathcal{S}$이므로 (가)에 의해 $J_2 \subseteq J$이고 $\varphi_2 = \Phi|_{J_2}$이다. 따라서 $J_2 = J$이고 $\varphi_2 = \Phi$이다.

**(2).** (1)에 의해 $\varphi = \Phi$이다. $\psi \in \mathcal{S}$이므로 (1)의 (가)에 의해 $I' \subseteq J$이고 $\psi = \varphi|_{I'}$이다.

**(3).** [[local-existence-for-systems|연립 방정식의 피카르–린델뢰프 정리]]의 (5)에 의해 양수 $h$가 있어 $[t_0 - h, t_0 + h]$ 위에서 초깃값 문제의 해가 있다. (1)에 의해 최대 해 $\varphi : J \to \mathbb{R}^n$이 있다.

*최댓값이 없다.* $J$가 최댓값 $b$를 갖는다고 하자. (a)에 의해 $(b, \varphi(b)) \in D$이므로 같은 정리의 (5)에 의해 양수 $h'$이 있어 $P = [b - h', b + h']$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(b) = \varphi(b)$의 해 $\chi$가 있다. $b \in J \cap P$이고 $\varphi(b) = \chi(b)$이므로 이어 붙이기 (4)에 의해 $\varphi \cup \chi$는 $J \cup P$ 위에서 $x' = F(t, x)$의 해이고, 이어 붙이기 (2)의 (ii)에 의해 초깃값 문제의 해이다. (2)에 의해 $J \cup P \subseteq J$인데 $b + h' \in P$이고 $b < b + h'$이므로 $b + h'$은 $J$에 들 수 없다([[upper-bound-and-supremum]]의 최댓값의 정의). 어긋난다.

*최솟값이 없다.* $J$가 최솟값 $a$를 갖는다고 하면, 위와 같이 $[a - h', a + h']$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(a) = \varphi(a)$의 해 $\chi$를 얻고 $\varphi \cup \chi$가 $J \cup [a - h', a + h']$ 위에서 초깃값 문제의 해가 된다. $a - h' < a$인 $a - h'$이 $J$에 들어야 하므로 어긋난다.

*(i).* $J$가 위로 유계이면 $J \ne \emptyset$이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 $\beta = \sup J$가 있다. $\beta \in J$이면 [[upper-bound-and-supremum]]의 (3)에 의해 $\beta$가 $J$의 최댓값이 되어 앞에서 보인 것과 어긋나므로 $\beta \notin J$이다. $t_0 \le t < \beta$이면 같은 항목의 (4)에 의해 $t < u$인 $u \in J$가 있고, $t = t_0$이거나 $t_0 < t < u$이므로 $t \in J$이다. $J$가 위로 유계가 아니고 $t_0 \le t$이면 $t$는 $J$의 상계가 아니므로 $t < u$인 $u \in J$가 있고, 같은 이유로 $t \in J$이다.

*(ii).* $J$가 아래로 유계이면 [[infimum-exists|하한의 존재]]의 (4)에 의해 $\alpha = \inf J$가 있다. $\alpha \in J$이면 [[upper-bound-and-supremum]]의 (3)에 의해 최솟값이 되어 어긋난다. $\alpha < t \le t_0$이면 같은 항목의 (4)에 의해 $u < t$인 $u \in J$가 있고 $t \in J$이다. 아래로 유계가 아니면 $t \le t_0$인 $t$는 하계가 아니므로 $u < t$인 $u \in J$가 있고 $t \in J$이다.

**(4).** $t_1 \in J$이고 $x_1 = \varphi(t_1)$이므로 $\varphi$는 $J$ 위에서 초깃값 문제 $x' = F(t, x)$, $x(t_1) = x_1$의 해이다. $\psi : I' \to \mathbb{R}^n$이 구간 $I'$ 위에서 이 초깃값 문제의 해라 하자. $t_1 \in I' \cap J$이고 $\psi(t_1) = x_1 = \varphi(t_1)$이므로 이어 붙이기 (4)에 의해 $\varphi \cup \psi$는 $J \cup I'$ 위에서 $x' = F(t, x)$의 해이고, 이어 붙이기 (2)의 (ii)를 $\varphi$ 쪽에 쓰면 처음 초깃값 문제 $x(t_0) = x_0$의 해이다. (2)에 의해 $J \cup I' \subseteq J$이므로 $I' \subseteq J$이다. 따라서 $\varphi$는 새 초깃값 문제의 최대 해이다.

**(5).** 연립 (4)의 (i)에 의해 $\check{G}$는 연속이므로 (1)–(4)의 가정이 $\check{G}$에 대해 성립한다. 한 변수 초깃값 문제의 해 $g_0 : I'_0 \to \mathbb{R}$가 있으므로, 연립 (4)의 (ii)에 의해 $\check{g}_0$은 $I'_0$ 위에서 초깃값 문제 $x' = \check{G}(t, x)$, $x(c) = y_0e_1$의 해이다. (1)에 의해 이 연립 초깃값 문제의 최대 해 $\varphi : J_1 \to \mathbb{R}^1$이 있다. 연립 (4)의 (iii)에 의해 $J_1 \subseteq I_1$이고, $t$에서의 값이 $\varphi(t)_1$인 실함수 $f : J_1 \to \mathbb{R}$는 $J_1$ 위에서 한 변수 초깃값 문제의 해이며 $\varphi = \check{f}$이다.

$g : I' \to \mathbb{R}$가 한 변수 초깃값 문제의 해이면 연립 (4)의 (ii)에 의해 $\check{g}$는 연립 초깃값 문제의 해이므로, (2)에 의해 $I' \subseteq J_1$이고 $\check{g} = \varphi|_{I'}$이다. $t \in I'$이면 $g(t) = (g(t)e_1)_1 = \varphi(t)_1 = f(t)$이므로 $g = f|_{I'}$이다. 이런 성질을 갖는 $f_2 : J_2 \to \mathbb{R}$가 또 있으면, $f_2$가 해이므로 $J_2 \subseteq J_1$이고, $f$가 해이므로 $f_2$의 성질에 의해 $J_1 \subseteq J_2$이다. 따라서 $J_2 = J_1$이고 $f_2 = f|_{J_1} = f$이다.

**(6)의 (i).** $(t, x)$, $(s, y) \in \mathbb{R} \times \mathbb{R}^n$이면 $|(-t) - (-s)| = |t - s|$([[absolute-value|절댓값]])이므로 $d(\rho(t, x), \rho(s, y)) = \max\{|t - s|, \lVert x - y \rVert\} = d((t, x), (s, y))$이다. $\rho(\rho(t, x)) = (t, x)$이므로 $\rho \circ \rho$는 항등사상이고, 따라서 $\rho$는 전단사이다. $\rho(D^-) = \rho(\rho(D)) = D$이다. $(t, x) \in D$이면 $(F^-)^-(t, x) = -F^-(-t, x) = -(-F(t, x)) = F(t, x)$이다. [[infimum-exists|하한의 존재]]의 (2)에 의해 $-(-I') = I'$이고, $(\varphi^-)^-(t) = \varphi^-(-t) = \varphi(t)$이다. $-I'$이 구간인 것: $I'$의 서로 다른 두 원소 $a$, $b$에 대해 $-a \ne -b$이다. $x$, $z \in -I'$이고 $x < y < z$이면 $-z < -y < -x$이고 $-z$, $-x \in I'$이므로 $-y \in I'$, 곧 $y \in -I'$이다.

$A$가 열린집합이고 $q \in \rho(A)$라 하자. $q = \rho(p)$인 $p \in A$가 있고, [[open-set-in-metric-space]]의 정의에 의해 $B(p, r) \subseteq A$인 $r > 0$이 있다. $z \in B(q, r)$이면 $d(\rho(z), p) = d(\rho(z), \rho(q)) = d(z, q) < r$이므로 $\rho(z) \in A$이고 $z = \rho(\rho(z)) \in \rho(A)$이다. 따라서 $B(q, r) \subseteq \rho(A)$이고 $\rho(A)$는 열린집합이다. $\rho$는 거리를 보존하므로 [[lipschitz-map|립시츠 사상]]의 뜻으로 $1$-립시츠이고 같은 항목의 (3)에 의해 연속이다. $A$가 콤팩트 부분집합이면 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 $\rho(A)$도 그렇다.

**(6)의 (ii).** $D$와 $D^-$에 부분공간 거리를 준다. $\rho$의 $D^-$로의 제한 $\rho_D : D^- \to D$는 (i)과 [[lipschitz-map|립시츠 사상]]의 (5)에 의해 $1$-립시츠이므로 연속이다. $F$가 연속이면 [[composition-of-continuous-maps|연속함수의 합성]]에 의해 $F \circ \rho_D$가 연속이고, $F^-$는 값이 $-1$인 상수함수와 $F \circ \rho_D$의 곱이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2), (3)에 의해 연속이다.

$F$가 국소 립시츠이고 $K$가 $D^-$의 콤팩트 부분집합이라 하자. [[compact-space]]의 (4)에 의해 $K$는 $\mathbb{R} \times \mathbb{R}^n$의 콤팩트 부분집합이고, (i)에 의해 $\rho(K)$도 그렇다. $\rho(K) \subseteq \rho(D^-) = D$이므로 다시 [[compact-space]]의 (4)에 의해 $\rho(K)$는 $D$의 콤팩트 부분집합이다. 국소 립시츠의 정의에 의해 $F$가 $\rho(K)$ 위에서 상태 변수에 대하여 $L$-립시츠인 $L$이 있다. $(t, x)$, $(t, y) \in K$이면 $(-t, x)$, $(-t, y)$는 $\rho(K)$의 같은 시각의 두 점이므로 [[norm-in-inner-product-space|노름]]의 (3)에 의해
$$
\begin{aligned}
&\lVert F^-(t, x) - F^-(t, y) \rVert \\
&\quad = \lVert F(-t, x) - F(-t, y) \rVert \\
&\quad \le L\lVert x - y \rVert
\end{aligned}
$$
이다. 따라서 $F^-$는 $K$ 위에서 상태 변수에 대하여 $L$-립시츠이다.

**(6)의 (iii).** $\varphi$가 $I'$ 위에서 $x' = F(t, x)$의 해라 하자. (a): $t \in -I'$이면 $-t \in I'$이고 $(-t, \varphi(-t)) \in D$이므로 $(t, \varphi^-(t)) = \rho(-t, \varphi(-t)) \in D^-$이다. (b): $v = \varphi'(-t) = F(-t, \varphi(-t))$로 두자. 양수 $\varepsilon$이 주어지면 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (1)의 (가)와 (다)에 의해 양수 $\delta$가 있어 $r \in I'$, $|r - (-t)| < \delta$이면 $\lVert \varphi(r) - \varphi(-t) - (r - (-t))v \rVert \le \varepsilon|r - (-t)|$이다. $s \in -I'$이고 $|s - t| < \delta$이면 $r = -s$에 이것을 써서
$$
\begin{aligned}
&\lVert \varphi^-(s) - \varphi^-(t) - (s - t)(-v) \rVert \\
&\quad = \lVert \varphi(-s) - \varphi(-t) \\
&\qquad - ((-s) - (-t))v \rVert \\
&\quad \le \varepsilon|s - t|
\end{aligned}
$$
이다. 같은 항목의 (1)에 의해 $\varphi^-$는 $t$에서 미분가능하고 $(\varphi^-)'(t) = -v = -F(-t, \varphi^-(t)) = F^-(t, \varphi^-(t))$이다. 거꾸로 $\varphi^-$가 $-I'$ 위에서 $x' = F^-(t, x)$의 해이면, 방금 보인 것을 $D^-$, $F^-$, $\varphi^-$에 쓰고 (i)의 $\rho(D^-) = D$, $(F^-)^- = F$, $(\varphi^-)^- = \varphi$, $-(-I') = I'$을 쓰면 $\varphi$는 $I'$ 위에서 $x' = F(t, x)$의 해이다. 초깃값: $t_0 \in I'$인 것은 정확히 $-t_0 \in -I'$일 때이고 $\varphi^-(-t_0) = \varphi(t_0)$이다.

**(6)의 (iv).** $\varphi$가 최대 해라 하자. (iii)에 의해 $\varphi^-$는 $-J$ 위에서 뒤집은 초깃값 문제의 해이다. $\psi : I'' \to \mathbb{R}^n$이 구간 $I''$ 위에서 뒤집은 초깃값 문제의 해이면, (iii)을 $D^-$, $F^-$에 쓰고 (i)을 쓰면 $\psi^-$는 $-I''$ 위에서 처음 초깃값 문제의 해이므로 $-I'' \subseteq J$이고, 따라서 $I'' = -(-I'') \subseteq -J$이다. 그러므로 $\varphi^-$는 최대 해이다. 거꾸로는 같은 논법을 $D^-$, $F^-$, $\varphi^-$에 쓰고 (i)을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[시각이 양수인 곳에서만 정해진 평면의 방정식]
$D = \{(t, x) \in \mathbb{R} \times \mathbb{R}^2 : 0 < t\}$이고 $F(t, x) = t^{-1}x$, 초깃값이 $x(1) = (1, -2)$라 합시다. $(t, x) \in D$이고 $(s, y) \in B((t, x), t)$이면 최대 거리의 정의에 의해 $|s - t| < t$이므로 $0 < s$입니다. 따라서 $B((t, x), t) \subseteq D$이고 $D$는 [[open-set-in-metric-space|열린집합]]입니다. $(t, x)$를 $t^{-1}$로 보내는 함수는 $1$-립시츠인 사영([[lipschitz-map|립시츠 사상]]의 (6)의 (iv))과 $\{t \in \mathbb{R} : 0 < t\}$ 위의 연속함수 $t^{-1}$([[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3), [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3))의 합성이라 연속이고, $F$는 그것과 둘째 사영의 곱이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속입니다. $K$가 $D$의 공집합이 아닌 콤팩트 부분집합이면, $(t, x)$를 $t$로 보내는 $K$ 위의 함수는 연속이므로 최솟값 $m$을 갖고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)) $K \subseteq D$이므로 $0 < m$입니다. 그러면 같은 시각의 두 점에서 $\lVert t^{-1}x - t^{-1}y \rVert = t^{-1}\lVert x - y \rVert \le m^{-1}\lVert x - y \rVert$입니다([[norm-in-inner-product-space|노름]]의 (3)). 따라서 $F$는 국소 립시츠입니다.

$J = \{t \in \mathbb{R} : 0 < t\}$ 위의 $\varphi(t) = (t, -2t) = t(1, -2)$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 $\varphi'(t) = (1, -2) = t^{-1}(t, -2t)$이고 $\varphi(1) = (1, -2)$이므로 해입니다. 어떤 구간 $I'$ 위의 해 $\psi$든 (a)에 의해 $(t, \psi(t)) \in D$, 곧 $0 < t$이므로 $I' \subseteq J$입니다. 따라서 $\varphi$가 최대 해이고 최대 구간은 $J$입니다. $J$는 아래로 유계이고 $\inf J = 0 \notin J$이며, 최댓값도 최솟값도 없어 (3)과 맞습니다. 해는 $0$ 가까이에서 유계인데도 더 늘일 수 없습니다. 정의역 $D$가 거기서 끝나기 때문입니다.
:::

:::counterexample[정의역이 닫힌 띠인 방정식]
$D = [0, 1] \times \mathbb{R}^1$이고 $F(t, x) = 0e_1$, 초깃값이 $x(0) = 0e_1$이라 합시다. $F$는 상수이므로 연속이고 상태 변수에 대하여 $0$-립시츠라 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (3)에 의해 국소 립시츠입니다. $[0, 1]$ 위의 상수 곡선 $0e_1$은 해이고, 어떤 구간 $I'$ 위의 해든 (a)에 의해 $I' \subseteq [0, 1]$이므로 이것이 최대 해입니다. 최대 구간 $[0, 1]$은 최댓값 $1$과 최솟값 $0$을 갖습니다. $D$가 열린집합이 아니면 (3)의 결론이 깨질 수 있다는 것을 이 예가 보입니다.
:::

## 확인 질문

:::check[예시 '시각이 양수인 곳에서만 정해진 평면의 방정식'에서 초깃값을 $x(2) = (2, -4)$로 바꾸면 최대 해는 무엇인가?]
$\varphi(2) = (2, -4)$이므로 (4)에 의해 같은 $\varphi$, 곧 $\{t \in \mathbb{R} : 0 < t\}$ 위의 $(t, -2t)$입니다.
:::

:::check[$D = \mathbb{R} \times \mathbb{R}^1$, $F(t, x) = 2te_1$일 때 (6)의 $F^-$는 무엇이고, $\mathbb{R}$ 위의 해 $\varphi(t) = t^2e_1$의 $\varphi^-$는 무엇인가?]
$F^-(t, x) = -F(-t, x) = -2(-t)e_1 = 2te_1$이므로 $F^- = F$입니다. $-\mathbb{R} = \mathbb{R}$이고 $\varphi^-(t) = (-t)^2e_1 = t^2e_1$이므로 $\varphi^- = \varphi$입니다. [[derivative-rules|미분법]]의 (4)로 $\varphi'(t) = 2te_1$이고, (6)의 (iii)과 맞게 $(\varphi^-)'(t) = 2te_1 = -\varphi'(-t)$입니다.
:::
