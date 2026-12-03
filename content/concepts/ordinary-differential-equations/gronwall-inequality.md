---
title: 그론월 부등식
title_en: Grönwall's Inequality
aliases: [그론월의 부등식, 그뢴발 부등식, 그론월 보조정리, Gronwall's inequality, Gronwall inequality, Grönwall inequality]
kind: theorem
field: ordinary-differential-equations
msc: ["34A40", "26D10"]
level: undergrad
summary: 구간 위의 연속함수 ψ 가 ψ(t) ≤ α(t) + ∫βψ (β 는 0 이상인 연속함수, α 는 단조) 를 만족하면 ψ(t) ≤ α(t) exp(∫β) 이다. 시각의 앞쪽과 뒤쪽을 따로 진술하고, 상수 c, L, M 으로 쓴 꼴 ψ(t) ≤ (c + M|t − t₀|) exp(L|t − t₀|) 와 적분의 절댓값으로 쓴 가정을 함께 진술한다.
requires: [interval, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, real-valued-function, function-composition, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, riemann-integral, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, exponential-function]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "2.4절 Dependence on the initial condition, Lemma 2.7 (Generalized Gronwall's inequality) 와 식 (2.34)–(2.36) (pp.42–43), 식 (2.37)–(2.38) 과 그 뒤 문단 (p.43), 연습문제 2.11, 2.12, 2.14 (p.48)"
    checked: original
    note: "출처 Lemma 2.7 은 t ∈ [0, T] 에서 ψ(t) ≤ α(t) + ∫₀ᵗ β(s)ψ(s)ds 이면 (2.35) ψ(t) ≤ α(t) + ∫₀ᵗ α(s)β(s)exp(∫ₛᵗ β(r)dr)ds 이고, 여기에 s ≤ t 에서 α(s) ≤ α(t) 이면 (2.36) ψ(t) ≤ α(t)exp(∫₀ᵗ β(s)ds) 라고 진술하며, 가정으로는 'α(t) ∈ R and β(t) ≥ 0' 을 적는다. 증명은 φ(t) = exp(−∫₀ᵗ β(s)ds) 를 곱한 함수의 도함수를 어림하고 적분한 뒤 φ(t) 로 나누어 (2.35) 를 얻고(p.43), (2.36) 은 연습문제 2.11 로 넘긴다. 이 항목의 (1)은 (2.36) 과 같은 결론을 출처의 0 대신 구간 I 의 임의의 점 t₀ 에서 진술한 것이고, (2.35) 의 일반 꼴은 싣지 않았다. 이 항목은 ψ 와 β 를 연속함수로 가정하여 적분 ∫βψ 가 정해지고 미분된다는 것을 미적분의 기본정리로 정당화한다. 증명은 출처와 다르게 적분하지 않고, t 를 고정해 φ 를 곱한 함수에 상수 α(t)φ 를 더한 함수가 [t₀, t] 에서 단조라는 것으로 결론을 바로 얻는다. 그래서 α 에는 단조라는 가정만 두고 연속이나 적분가능을 가정하지 않는다. (2)는 시각의 뒤쪽 꼴로, 같은 방법으로 증명했다. 출처 식 (2.37)–(2.38) 은 상수 α ∈ R, β ≥ 0, γ ∈ R 에 대하여 ψ(t) ≤ α + ∫₀ᵗ(βψ(s) + γ)ds 이면 ψ(t) ≤ α exp(βt) + (γ/β)(exp(βt) − 1) 이라고 적고, β = 0 이면 오른쪽을 그 극한 α + γt 로 바꾼다고 적으며, 증명은 연습문제 2.12(힌트: ψ̃ = ψ + γ/β)로 넘긴다. 이 항목의 (3)은 같은 꼴의 가정에서 상수를 c, L, M 으로 쓰고 M ≥ 0 을 가정하여 그보다 약한 결론 (c + M|t − t₀|)exp(L|t − t₀|) 를 (1)과 (2)에서 얻는다. L 로 나누지 않으므로 L = 0 을 따로 다루지 않는다. 출처는 (2.38) 을 Theorem 2.8 의 증명(p.44)과 Theorem 2.17 의 증명(p.53)에 쓴다. 이름 'Gronwall's inequality' 는 출처 2.4절 첫 문단(p.42)에 있다. 출처 연습문제 2.14(p.48)는 시각에 따라 바뀌는 립시츠 상수 L(t) 로 해의 차를 |x₀ − y₀|exp(|∫_{t₀}^{t} L(s)ds|) 로 누르라고 하며, (1), (2)를 β = L 로 쓰는 경우이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(그론월의 연속 가정과 L = 0 경우, 인수분해의 강한 귀납). 자기 검토에서 경계 경우의 문장과 메모를 고쳤다."
added: 2026-12-02
---

:::statement
구간은 [[interval]]의 것이고, 실함수와 그 합·곱·상수배, 상수함수는 [[real-valued-function]]의 것이며, 연속과 연속함수는 [[continuous-function]]의 것이다. "$\alpha$와 $\beta$ 사이에서 적분가능"과 방향 있는 적분 $\int_\alpha^\beta f$는 [[oriented-integral]]의 것이고, 적분 변수의 약속은 [[riemann-integral]]의 것이다. 지수함수 $\exp$는 [[exponential-function]]의 것이고, 절댓값은 [[absolute-value]]의 것이다.

아래에서 $I$는 구간, $t_0$은 $I$의 원소이고, $\psi : I \to \mathbb{R}$는 연속함수이다. (1)과 (2)에서 $\beta : I \to \mathbb{R}$는 연속함수이고 $I$의 모든 $s$에서 $0 \le \beta(s)$이다. 이때 $\beta\psi$와 $\beta$는 연속함수이므로 $I$의 어느 두 점 사이에서도 적분가능하다([[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3), [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)).

1. (앞쪽) $\alpha : I \to \mathbb{R}$가 함수이고, $t_0 \le s \le t$인 $I$의 모든 원소 $s$, $t$에서 $\alpha(s) \le \alpha(t)$라 하자. $t_0 \le t$인 $I$의 모든 $t$에서
   $$
   \psi(t) \le \alpha(t) + \int_{t_0}^{t} \beta\psi
   $$
   이면, $t_0 \le t$인 $I$의 모든 $t$에서
   $$
   \psi(t) \le \alpha(t) \exp\Bigl(\int_{t_0}^{t} \beta\Bigr)
   $$
   이다.
2. (뒤쪽) $\alpha : I \to \mathbb{R}$가 함수이고, $t \le s \le t_0$인 $I$의 모든 원소 $s$, $t$에서 $\alpha(s) \le \alpha(t)$라 하자. $t \le t_0$인 $I$의 모든 $t$에서
   $$
   \psi(t) \le \alpha(t) + \int_{t}^{t_0} \beta\psi
   $$
   이면, $t \le t_0$인 $I$의 모든 $t$에서
   $$
   \psi(t) \le \alpha(t) \exp\Bigl(\int_{t}^{t_0} \beta\Bigr)
   $$
   이다.
3. (상수 꼴) $c$, $L$, $M$이 실수이고 $0 \le L$, $0 \le M$이라 하자.
   - (i) $t_0 \le t$인 $I$의 모든 $t$에서 $\psi(t) \le c + \int_{t_0}^{t} (L\psi(s) + M)\,ds$이고, $t \le t_0$인 $I$의 모든 $t$에서 $\psi(t) \le c + \int_{t}^{t_0} (L\psi(s) + M)\,ds$이면, $I$의 모든 $t$에서
     $$
     \begin{aligned}
     \psi(t) &\le (c + M|t - t_0|) \\
     &\qquad \exp(L|t - t_0|)
     \end{aligned}
     $$
     이다.
   - (ii) $I$의 모든 $s$에서 $0 \le \psi(s)$이고, $I$의 모든 $t$에서
     $$
     \begin{aligned}
     &\psi(t) \le c \\
     &\quad + \Bigl| \int_{t_0}^{t} (L\psi(s) + M)\,ds \Bigr|
     \end{aligned}
     $$
     이면 (i)의 가정이 성립한다. 따라서 $I$의 모든 $t$에서 $\psi(t) \le (c + M|t - t_0|) \exp(L|t - t_0|)$이다.
:::

:::english
Intervals are as in the entry on intervals; real functions with their sums, products, constant multiples, and constant functions are as in the entry on real-valued functions; continuity and continuous functions are as in the entry on continuous functions. "Integrable between $\alpha$ and $\beta$" and the oriented integral $\int_\alpha^\beta f$ are as in the entry on oriented integrals, and the convention on the variable of integration is that of the Riemann integral. The exponential function $\exp$ and the absolute value are as in their entries.

Below, $I$ is an interval, $t_0$ is an element of $I$, and $\psi : I \to \mathbb{R}$ is a continuous function. In (1) and (2), $\beta : I \to \mathbb{R}$ is a continuous function with $0 \le \beta(s)$ for every $s$ in $I$. Then $\beta\psi$ and $\beta$ are continuous, so they are integrable between any two points of $I$.

1. (Forward) Let $\alpha : I \to \mathbb{R}$ be a function such that $\alpha(s) \le \alpha(t)$ for all elements $s$, $t$ of $I$ with $t_0 \le s \le t$. If for every $t$ in $I$ with $t_0 \le t$
   $$
   \psi(t) \le \alpha(t) + \int_{t_0}^{t} \beta\psi,
   $$
   then for every $t$ in $I$ with $t_0 \le t$
   $$
   \psi(t) \le \alpha(t) \exp\Bigl(\int_{t_0}^{t} \beta\Bigr).
   $$
2. (Backward) Let $\alpha : I \to \mathbb{R}$ be a function such that $\alpha(s) \le \alpha(t)$ for all elements $s$, $t$ of $I$ with $t \le s \le t_0$. If for every $t$ in $I$ with $t \le t_0$
   $$
   \psi(t) \le \alpha(t) + \int_{t}^{t_0} \beta\psi,
   $$
   then for every $t$ in $I$ with $t \le t_0$
   $$
   \psi(t) \le \alpha(t) \exp\Bigl(\int_{t}^{t_0} \beta\Bigr).
   $$
3. (Constant form) Let $c$, $L$, $M$ be real numbers with $0 \le L$ and $0 \le M$.
   - (i) If $\psi(t) \le c + \int_{t_0}^{t} (L\psi(s) + M)\,ds$ for every $t$ in $I$ with $t_0 \le t$, and $\psi(t) \le c + \int_{t}^{t_0} (L\psi(s) + M)\,ds$ for every $t$ in $I$ with $t \le t_0$, then for every $t$ in $I$
     $$
     \begin{aligned}
     \psi(t) &\le (c + M|t - t_0|) \\
     &\qquad \exp(L|t - t_0|).
     \end{aligned}
     $$
   - (ii) If $0 \le \psi(s)$ for every $s$ in $I$ and for every $t$ in $I$
     $$
     \begin{aligned}
     &\psi(t) \le c \\
     &\quad + \Bigl| \int_{t_0}^{t} (L\psi(s) + M)\,ds \Bigr|,
     \end{aligned}
     $$
     then the hypothesis of (i) holds. Hence $\psi(t) \le (c + M|t - t_0|) \exp(L|t - t_0|)$ for every $t$ in $I$.
:::

## 직관

예금을 생각해 봅시다. 잔고 $\psi(t)$가 "지금까지 넣은 돈 $\alpha(t)$"와 "지금까지 잔고에 이율 $\beta$를 곱해 쌓은 이자 $\int_{t_0}^{t} \beta\psi$"의 합을 넘지 않는다면, 잔고는 넣은 돈을 이율 $\beta$로 쉬지 않고 불린 값 $\alpha(t)\exp\bigl(\int_{t_0}^{t} \beta\bigr)$를 넘을 수 없습니다. 넣은 돈은 시간이 갈수록 쌓이기만 하므로 $\alpha$가 단조라는 가정이 이 비유의 "쌓인다"에 해당하고, 이율이 음수가 아니라는 것이 $0 \le \beta$에 해당합니다.

가정은 $\psi$가 자기 자신의 적분으로 눌린다는 부등식이고, 결론은 $\psi$를 적분 없이 누르는 부등식입니다. 미분방정식에서는 두 해의 차이나 한 해의 노름이 이런 적분 부등식을 만족하는 일이 많아서, 그 차이나 노름을 지수함수로 누르는 데 씁니다.

증명에서 $\alpha$의 단조성은 $[t_0, t]$의 모든 $s$에서 $\alpha(s)$를 끝점의 값 $\alpha(t)$로 바꾸는 한 단계에서만 쓰입니다. 아래 반례 'α(t) = 1 − t 와 상수 1 인 ψ'는 그 가정이 없으면 결론이 깨질 수 있다는 것을 보입니다. $0 \le \beta$는 부등식에 $\beta(s)\exp(-B(s))$를 곱할 때 부등호의 방향을 지키는 데 쓰입니다.

## 증명

:::idea
$t$를 고정하고 $R(s) = \int_{t_0}^{s} \beta\psi$, $B(s) = \int_{t_0}^{s} \beta$라 두면, $R(s)\exp(-B(s)) + \alpha(t)\exp(-B(s))$는 $[t_0, t]$에서 도함수가 $0$ 이하라 단조감소한다. 두 끝점의 값을 비교하면 결론이 나온다.
:::

:::hint
$R' = \beta\psi$이고 $\bigl(\exp(-B)\bigr)' = -\beta\exp(-B)$입니다. $H(s) = R(s)\exp(-B(s)) + \alpha(t)\exp(-B(s))$를 미분해 $\beta(s)\exp(-B(s))$로 묶어 보세요.
:::

:::hint
$[t_0, t]$의 점 $s$에서는 가정과 $\alpha(s) \le \alpha(t)$에 의해 $\psi(s) - R(s) - \alpha(t) \le 0$입니다. 그러면 $H(t) \le H(t_0) = \alpha(t)$이고, 양변에 $\exp(B(t))$를 곱합니다.
:::

:::hint
(3)은 $s$에서의 값이 $c + M|s - t_0|$인 함수를 $\alpha$로, 값이 $L$인 상수함수를 $\beta$로 두고 (1)과 (2)를 씁니다.
:::

:::proof
**(1)의 증명.** $t \in I$이고 $t_0 \le t$라 하자. [[order-properties-of-reals]]의 (1)의 (iii)에 의해 $t = t_0$이거나 $t_0 < t$이다.

$t = t_0$이면 [[oriented-integral]]의 정의에 의해 $\int_{t_0}^{t_0} \beta\psi = 0$이고 $\int_{t_0}^{t_0} \beta = 0$이다. 따라서 가정은 $\psi(t_0) \le \alpha(t_0)$이고, [[exponential-function]]의 (1)에 의해 $\exp(0) = 1$이므로 결론 $\psi(t_0) \le \alpha(t_0)\exp(0)$도 성립한다.

이제 $t_0 < t$라 하자. $I$의 원소 $s$에서의 값이
$$
R(s) = \int_{t_0}^{s} \beta\psi, \qquad B(s) = \int_{t_0}^{s} \beta
$$
인 함수 $R, B : I \to \mathbb{R}$를 생각한다([[real-valued-function]]의 (1)). $\beta\psi$와 $\beta$는 연속함수이므로([[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)) [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)와 (6)에 의해 $R$와 $B$는 미분가능한 함수이고, $I$의 모든 $s$에서 $R'(s) = \beta(s)\psi(s)$, $B'(s) = \beta(s)$이며, $R(t_0) = 0$, $B(t_0) = 0$이다.

[[derivative-rules|미분의 계산 규칙]]의 (6)에 의해 $-B = (-1)B$는 미분가능한 함수이고 $(-B)' = -\beta$이다. [[exponential-function]]의 (3)에 의해 $\exp$는 미분가능한 함수이고 $\exp' = \exp$이다. 따라서 [[function-composition|합성]] $E = \exp \circ (-B) : I \to \mathbb{R}$는 [[chain-rule]]의 (2)에 의해 미분가능한 함수이고, $I$의 모든 $s$에서
$$
\begin{aligned}
E'(s) &= \exp(-B(s))\,(-\beta(s)) \\
&= -\beta(s)E(s)
\end{aligned}
$$
이다. [[exponential-function]]의 (1)에 의해 모든 $s$에서 $0 < E(s)$이고, $E(t_0) = \exp(0) = 1$이다.

실수 $k = \alpha(t)$를 두고, $I$의 원소 $s$에서의 값이 $H(s) = R(s)E(s) + kE(s)$인 함수 $H : I \to \mathbb{R}$를 생각한다. [[derivative-rules|미분의 계산 규칙]]의 (6)에 의해 $H$는 미분가능한 함수이고, $I$의 모든 $s$에서
$$
\begin{aligned}
H'(s) &= R'(s)E(s) + R(s)E'(s) \\
&\qquad + kE'(s) \\
&= \beta(s)\psi(s)E(s) \\
&\qquad - \beta(s)R(s)E(s) \\
&\qquad - k\beta(s)E(s) \\
&= \beta(s)E(s)\bigl(\psi(s) - R(s) - k\bigr)
\end{aligned}
$$
이다(마지막 등호는 [[real-number-arithmetic]]의 분배법칙).

$J = [t_0, t]$라 하자. [[interval]]의 (1)과 (4)에 의해 $J$는 구간이고 $J \subseteq I$이다. [[derivative]]의 (2)에 의해 제한 $H|_J$는 미분가능한 함수이고 $J$의 모든 $s$에서 $(H|_J)'(s) = H'(s)$이다. $s \in J$라 하자. $t_0 \le s$이므로 가정에 의해 $\psi(s) \le \alpha(s) + R(s)$이고, $t_0 \le s \le t$이므로 $\alpha$에 대한 가정에 의해 $\alpha(s) \le k$이다. 따라서 [[order-properties-of-reals]]의 (2)의 (i)(양변에 $-R(s)$를 더한다)와 (1)의 (v)에 의해 $\psi(s) - R(s) \le \alpha(s) \le k$이고, 다시 (2)의 (i)(양변에 $-k$를 더한다)에 의해 $\psi(s) - R(s) - k \le 0$이다. 또 $0 \le \beta(s)$이고 $0 < E(s)$이므로 (4)의 (iv)에 의해 $0 \le \beta(s)E(s)$이고, 같은 (4)의 (iv)의 마지막 문장에 의해 $H'(s) = \beta(s)E(s)\bigl(\psi(s) - R(s) - k\bigr) \le 0$이다.

따라서 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $H|_J$는 단조감소이다. $t_0 < t$이므로 $H(t) \le H(t_0)$이고, $H(t_0) = R(t_0)E(t_0) + kE(t_0) = 0 + k \cdot 1 = k$이다. 곧
$$
R(t)E(t) + kE(t) \le k
$$
이다. $0 < \exp(B(t))$이므로 [[order-properties-of-reals]]의 (4)의 (iii)에 의해 양변에 $\exp(B(t))$를 곱해도 부등식이 성립한다. [[exponential-function]]의 (5)에 의해 $E(t)\exp(B(t)) = \exp(-B(t))\exp(B(t)) = 1$이므로
$$
R(t) + k \le k\exp(B(t))
$$
이다. 가정을 $t$에서 쓰면 $\psi(t) \le \alpha(t) + R(t) = k + R(t)$이므로, [[order-properties-of-reals]]의 (1)의 (v)에 의해
$$
\psi(t) \le \alpha(t)\exp\Bigl(\int_{t_0}^{t} \beta\Bigr)
$$
이다.

**(2)의 증명.** $t \in I$이고 $t \le t_0$이라 하자. $t = t_0$이면 (1)의 증명의 첫 경우와 같은 이유로 가정과 결론이 모두 $\psi(t_0) \le \alpha(t_0)$이다. 이제 $t < t_0$이라 하자.

$I$의 원소 $s$에서의 값이
$$
R(s) = \int_{s}^{t_0} \beta\psi, \qquad B(s) = \int_{s}^{t_0} \beta
$$
인 함수 $R, B : I \to \mathbb{R}$를 생각한다. [[oriented-integral]]의 (1)에 의해 $R(s) = -\int_{t_0}^{s} \beta\psi$이고 $B(s) = -\int_{t_0}^{s} \beta$이다. 따라서 (1)의 증명에서처럼 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4), (6)과 [[derivative-rules|미분의 계산 규칙]]의 (6)에 의해 $R$와 $B$는 미분가능한 함수이고, $I$의 모든 $s$에서 $R'(s) = -\beta(s)\psi(s)$, $B'(s) = -\beta(s)$이며, $R(t_0) = 0$, $B(t_0) = 0$이다. $E = \exp \circ (-B)$로 두면 [[chain-rule]]의 (2)에 의해 $E$는 미분가능한 함수이고
$$
\begin{aligned}
E'(s) &= \exp(-B(s))\,\beta(s) \\
&= \beta(s)E(s)
\end{aligned}
$$
이며, $0 < E(s)$이고 $E(t_0) = 1$이다.

$k = \alpha(t)$로 두고 $H(s) = R(s)E(s) + kE(s)$로 정한 함수 $H : I \to \mathbb{R}$는 [[derivative-rules|미분의 계산 규칙]]의 (6)에 의해 미분가능한 함수이고
$$
\begin{aligned}
H'(s) &= -\beta(s)\psi(s)E(s) \\
&\qquad + \beta(s)R(s)E(s) \\
&\qquad + k\beta(s)E(s) \\
&= -\beta(s)E(s) \\
&\qquad \cdot \bigl(\psi(s) - R(s) - k\bigr)
\end{aligned}
$$
이다. $J = [t, t_0]$라 하면 $J$는 구간이고 $J \subseteq I$이다([[interval]]의 (1), (4)). $s \in J$라 하자. $s \le t_0$이므로 가정에 의해 $\psi(s) \le \alpha(s) + R(s)$이고, $t \le s \le t_0$이므로 $\alpha(s) \le k$이다. 따라서 (1)의 증명에서와 같은 이유로 $\beta(s)E(s)\bigl(\psi(s) - R(s) - k\bigr) \le 0$이고, [[order-properties-of-reals]]의 (3)의 (iii)에 의해 $0 \le H'(s)$이다. [[derivative]]의 (2)와 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $H|_J$는 단조증가이다. $t < t_0$이므로 $H(t) \le H(t_0) = k$이고, 이것은 (1)의 증명에서와 같은 부등식 $R(t)E(t) + kE(t) \le k$이다. 그 뒤는 (1)의 증명의 마지막 문단과 같은 계산으로
$$
\begin{aligned}
\psi(t) &\le k + R(t) \le k\exp(B(t)) \\
&= \alpha(t)\exp\Bigl(\int_{t}^{t_0} \beta\Bigr)
\end{aligned}
$$
이다.

**(3)의 (i)의 증명.** $I$의 원소 $s$에서의 값이 $\tilde\alpha(s) = c + M|s - t_0|$인 함수 $\tilde\alpha : I \to \mathbb{R}$와, $I$ 위의 값이 $L$인 상수함수 $\tilde\beta$를 생각한다. $\tilde\beta$는 연속함수이고([[continuous-function]]의 (4)) 모든 점에서 $0 \le \tilde\beta(s) = L$이며, $\tilde\beta\psi = L\psi$이다([[real-valued-function]]의 (4)).

$t_0 \le s \le t$이면 [[absolute-value]]의 (1)에 의해 $|s - t_0| = s - t_0$, $|t - t_0| = t - t_0$이고 $s - t_0 \le t - t_0$이므로, $0 \le M$과 [[order-properties-of-reals]]의 (4)의 (iii), (2)에 의해 $\tilde\alpha(s) \le \tilde\alpha(t)$이다. $t \le s \le t_0$이면 $|s - t_0| = t_0 - s \le t_0 - t = |t - t_0|$이므로 같은 이유로 $\tilde\alpha(s) \le \tilde\alpha(t)$이다. 곧 $\tilde\alpha$는 (1)과 (2)의 $\alpha$에 대한 가정을 모두 만족한다.

$g(s) = L\psi(s) + M$으로 정한 함수 $g : I \to \mathbb{R}$는 연속함수이고([[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)), 따라서 $I$의 어느 두 점 사이에서도 적분가능하다. $t \in I$이고 $t_0 \le t$이면, [[linearity-of-the-integral]]의 (6)과 [[oriented-integral]]의 (4)에 의해
$$
\begin{aligned}
\int_{t_0}^{t} g &= \int_{t_0}^{t} L\psi + M(t - t_0) \\
&= \int_{t_0}^{t} \tilde\beta\psi + M|t - t_0|
\end{aligned}
$$
이므로, 가정은 $\psi(t) \le \tilde\alpha(t) + \int_{t_0}^{t} \tilde\beta\psi$이다. (1)에 의해 $\psi(t) \le \tilde\alpha(t)\exp\bigl(\int_{t_0}^{t} L\bigr)$이고, [[oriented-integral]]의 (4)에 의해 $\int_{t_0}^{t} L = L(t - t_0) = L|t - t_0|$이다. $t \in I$이고 $t \le t_0$이면 같은 이유로 $\int_{t}^{t_0} g = \int_{t}^{t_0} \tilde\beta\psi + M(t_0 - t)$이고 $t_0 - t = |t - t_0|$이므로, 가정은 $\psi(t) \le \tilde\alpha(t) + \int_{t}^{t_0} \tilde\beta\psi$이다. (2)에 의해 $\psi(t) \le \tilde\alpha(t)\exp\bigl(L(t_0 - t)\bigr) = \tilde\alpha(t)\exp(L|t - t_0|)$이다. [[order-properties-of-reals]]의 (1)의 (iv)에 의해 $I$의 모든 $t$는 $t_0 \le t$이거나 $t \le t_0$이므로, 모든 $t \in I$에서 $\psi(t) \le (c + M|t - t_0|)\exp(L|t - t_0|)$이다.

**(3)의 (ii)의 증명.** $g$를 (i)의 증명의 함수라 하자. 모든 $s$에서 $0 \le \psi(s)$, $0 \le L$, $0 \le M$이므로 [[order-properties-of-reals]]의 (4)의 (iv)와 (2)의 (iii)에 의해 $0 \le g(s)$이다. $t \in I$이고 $t_0 \le t$이면, [[monotonicity-of-the-integral]]의 (6)의 (i)을 값이 $0$인 상수함수와 $g$에 쓰고 [[oriented-integral]]의 (4)로 $\int_{t_0}^{t} 0\,ds = 0$이므로 $0 \le \int_{t_0}^{t} g$이다. 따라서 [[absolute-value]]의 (1)에 의해 $\bigl|\int_{t_0}^{t} g\bigr| = \int_{t_0}^{t} g$이고, 가정은 (i)의 첫째 가정이 된다. $t \in I$이고 $t < t_0$이면 같은 이유로 $0 \le \int_{t}^{t_0} g$이고, [[oriented-integral]]의 (1)에 의해 $\int_{t_0}^{t} g = -\int_{t}^{t_0} g$이므로 [[absolute-value]]의 (3)과 (1)에 의해 $\bigl|\int_{t_0}^{t} g\bigr| = \int_{t}^{t_0} g$이다. $t = t_0$이면 두 적분이 모두 $0$이다. 따라서 가정은 (i)의 둘째 가정이 되고, (i)에 의해 결론이 성립한다.
:::

## 예시와 반례

:::example[β(s) = 2s 와 ψ(t) = exp(t²)]
$I = \{s \in \mathbb{R} : 0 \le s\}$, $t_0 = 0$, $\beta(s) = 2s$, $\alpha$를 값이 $1$인 상수함수, $\psi(t) = \exp(t^2)$라 합시다. $I$는 구간이고([[interval]]의 (2)), $\beta$와 $\psi$는 연속함수이며([[continuity-of-sum-and-product|연속함수의 합과 곱]], [[composition-of-continuous-functions]], [[exponential-function]]의 (2)) $I$에서 $0 \le \beta(s)$입니다.

$F(s) = \exp(s^2)$라 하면 [[chain-rule]]과 [[derivative-rules|미분의 계산 규칙]]에 의해 $F'(s) = 2s\exp(s^2) = \beta(s)\psi(s)$이고, 이 도함수는 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\int_0^t \beta\psi = F(t) - F(0) = \exp(t^2) - 1
$$
입니다. 따라서 $I$의 모든 $t$에서 $\psi(t) = 1 + \int_0^t \beta\psi$이고, (1)의 가정이 등호로 성립합니다. 같은 방법으로 $\int_0^t \beta = t^2 - 0 = t^2$이므로 (1)의 결론은 $\psi(t) \le 1 \cdot \exp(t^2)$이고, 이것도 등호입니다. 가정이 등호이면 결론도 등호가 될 수 있어서, (1)의 오른쪽은 이 경우 더 작게 줄일 수 없습니다.
:::

:::counterexample[α(t) = 1 − t 와 상수 1 인 ψ]
$I = [0, 1]$, $t_0 = 0$이라 하고 $\beta$와 $\psi$를 값이 $1$인 상수함수, $\alpha(t) = 1 - t$라 합시다. [[oriented-integral]]의 (4)에 의해 $\int_0^t \beta\psi = t$이므로 $I$의 모든 $t$에서
$$
\begin{aligned}
\alpha(t) + \int_0^t \beta\psi &= (1 - t) + t \\
&= 1 = \psi(t)
\end{aligned}
$$
이고, (1)의 가정의 부등식은 등호로 성립합니다. 그러나 $t = 1$에서 (1)의 결론의 오른쪽은 $\alpha(1)\exp(1) = 0 \cdot \exp(1) = 0$이고 $\psi(1) = 1$은 $0$ 이하가 아닙니다. 이 $\alpha$는 $0 \le s < t \le 1$에서 $\alpha(t) < \alpha(s)$이므로 (1)의 $\alpha$에 대한 가정을 만족하지 않습니다. 그 가정을 빼면 (1)의 결론이 깨질 수 있습니다.
:::

:::counterexample[ψ(t) = 2t − 3 과 절댓값 꼴의 가정]
$I = [0, 2]$, $t_0 = 0$, $c = 0$, $L = 1$, $M = 0$이라 하고 $\psi(t) = 2t - 3$이라 합시다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $\int_0^t \psi(s)\,ds = t^2 - 3t$이고, $0 \le t \le 2$이면 $t^2 - 3t = t(t - 3) \le 0$이므로 $\bigl|\int_0^t \psi(s)\,ds\bigr| = 3t - t^2$입니다. $(3t - t^2) - (2t - 3) = 3 + t - t^2$이고, $0 \le t \le 2$에서 $t^2 \le 2t$이므로 $3 + t - t^2 \ge 3 - t \ge 1 > 0$입니다. 따라서 $I$의 모든 $t$에서
$$
\psi(t) \le 0 + \Bigl| \int_0^t \psi(s)\,ds \Bigr|
$$
입니다. 그러나 (3)의 결론의 오른쪽은 $(0 + 0)\exp(|t|) = 0$이고 $\psi(2) = 1$입니다. 이 $\psi$는 $[0, 3/2)$에서 음수이므로 (3)의 (ii)의 가정 $0 \le \psi$를 만족하지 않습니다. (i)의 꼴로 쓰면 $t = 2$에서 $\psi(2) = 1 \le 0 + \int_0^2 \psi = -2$가 거짓이므로 (i)의 가정도 성립하지 않습니다.
:::

## 확인 질문

:::check[$0 \le s$인 모든 $s$에서 $0 \le \psi(s)$인 연속함수 $\psi$가 $0 \le t$인 모든 $t$에서 $\psi(t) \le \int_0^t \psi$를 만족하면 $\psi$는 어떤 함수인가?]
(1)을 $I = \{s \in \mathbb{R} : 0 \le s\}$, $t_0 = 0$, 값이 $1$인 상수함수 $\beta$, 값이 $0$인 상수함수 $\alpha$에 쓰면 $\psi(t) \le 0 \cdot \exp(t) = 0$입니다. $0 \le \psi(t)$이기도 하므로 $\psi(t) = 0$입니다. 곧 $\psi$는 값이 $0$인 상수함수입니다.
:::

:::check[(3)에서 $L = 0$이면 결론은 무엇이 되는가?]
$\exp(0) = 1$이므로 결론은 $\psi(t) \le c + M|t - t_0|$입니다. $L = 0$이면 $t_0 \le t$에서 가정의 오른쪽은 $c + \int_{t_0}^{t} M\,ds = c + M(t - t_0)$이므로, 결론은 가정과 같은 부등식입니다. 증명은 $L$로 나누지 않으므로 이 경우를 따로 다룰 필요가 없습니다.
:::
