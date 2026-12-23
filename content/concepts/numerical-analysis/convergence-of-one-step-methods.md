---
title: 한 단계 방법의 수렴
title_en: Convergence of One-Step Methods
aliases: [이산 그론월 부등식, 한 단계 방법의 안정과 적합, 대역 오차의 어림, 반올림 오차가 있을 때의 어림, discrete Gronwall inequality, convergence of one-step methods, consistency implies convergence, propagation of rounding errors]
kind: theorem
field: numerical-analysis
msc: ["65L20", "65L70"]
level: undergrad
summary: "증분함수 Φ 가 상태 변수에 대하여 립시츠이면 한 단계 방법의 오차가 국소 절단오차로 눌린다는 것을 이산 그론월 부등식으로 증명한다. 걸음마다 크기 δ 이하의 오차가 섞여도 절단오차 자리에 δ/h 를 더한 어림이 성립하고, 두 초깃값의 수치해가 벌어지는 정도도 눌린다. 립시츠 상수가 등분의 수와 상관없이 하나로 잡히면 적합한 방법은 수렴하고, 차수가 적어도 p 이면 대역 오차가 걸음의 p 제곱의 상수배 이하이다. 걸음을 줄일 때 섞인 오차 때문에 생기는 한계도 계산한다."
requires: [set, subset, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, power-of-a-real-number, mathematical-induction, maximum-of-finite-set, square-root-exists, uniform-partition, exponential-function, laws-of-exponential-function, real-function-space, norm-in-inner-product-space, triangle-inequality-for-norm, rn-identifications-and-concatenation, system-of-first-order-equations, lipschitz-in-the-state-variable, one-step-method]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Forward Euler method, notes/mainmatter/odes.typ:386-431; Stability, notes/mainmatter/odes.typ:559-619; Convergence, notes/mainmatter/odes.typ:621-657"
    checked: original
    note: "출처는 안정(stable)을 섞인 오차 δ_n 에 대한 어림 max|x_n − y_n| ≤ S(T)Δ∑|δ_n| 이 Δ 와 무관한 상수 S(T) 로 성립하는 것으로 정하고, Φ_Δ 가 상태에 대하여 L_Φ-립시츠이면 S(T) = e^{L_ΦT} 로 안정하다는 것, 적합하고 안정하면 수렴한다는 것, 차수 p 이면 오차가 CS(T)Δ^p 이하라는 것을 차례로 적고, 적합하고 안정하면 수렴한다는 것을 Lax equivalence theorem 의 한 경우라고 말한다. 안정의 식의 합 Δ∑|δ_n| 을 최댓값으로 누르면 구간의 길이 T 가 곱해지는데, 끝의 식에는 T 가 적혀 있지 않다. 이 항목은 안정이라는 말을 정의하지 않고 립시츠 조건에서 바로 (3)의 어림을 얻으며, 상수를 𝗀(b − a) 로 적는다. (1)에 의해 이것은 (b − a)exp(L_Φ(b − a)) 이하이다. 이 상수의 꼴은 출처가 오일러 방법의 정리(notes/mainmatter/odes.typ:365-385)에서 쓴다. 출처의 δ_n 은 걸음 Δ 를 곱해 더하는 양이고, 이 항목의 δ_k 는 곱하지 않고 더하는 양이다."
  - ref: dionne-numerical-analysis
    loc: "Euler's Method, init_value_probl.tex:348-461; Exercises, init_value_probl.tex:7460-7585"
    checked: original
    note: "출처는 스칼라 방정식의 오일러 방법에서 반올림 오차 δ_i 가 섞인 점화식의 오차 어림을 증명하고, 이어지는 주의(439-461 행)에서 인수 Mh/2 + δ/h 가 h → 0 일 때 한없이 커진다고 말한다. 이 인수를 가장 작게 하는 h 는 연습문제 둘(7460-7471, 7473-7488 행)이 묻고, 둘째 문제의 풀이는 M = 1, δ = 10⁻⁸ 에서 h = √2/10⁴ 을 얻는다. (3)은 그 어림을 아무 증분함수와 연립 방정식으로 넓힌 것이고 (6)은 그 최솟값이다. 출처의 풀이는 도함수의 부호로 최솟값을 찾고, 이 항목은 제곱의 꼴로 적는다. 예시 '걸음의 크기를 고르는 셈'은 이 어림을 가장 작게 하는 걸음을 구한다는 점에서 출처의 연습문제와 같은 발상이고 수가 다르다."
  - ref: mathlib4-numerical-analysis
    loc: "discrete_gronwall, Mathlib/Analysis/ODE/DiscreteGronwall.lean:80"
    checked: original
    note: "걸음마다 계수 c_n, b_n 이 다른 이산 그론월 부등식 u(n) ≤ (u(n₀) + ∑b_k)exp(∑c_i) 의 형식 증명이다. (2)는 계수가 걸음마다 같은 경우이고, 둘째 항의 상수가 kh·exp(Lkh) 보다 작거나 같은 𝗀_L(kh) 이다."
  - ref: lebl-diffyqs
    loc: "1.7절 Numerical methods: Euler's method (p.60)"
    checked: original
    note: "걸음을 너무 줄이면 반올림 오차 때문에 오차가 다시 커지고, 그 사이에 가장 좋은 걸음이 있다고 말로 설명한다. (6)이 이것을 어림의 식에서 셈한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고, 구간 $I$, 함수 $F : I \times \mathbb{R}^n \to \mathbb{R}^n$, $I$ 위에서 $x' = F(t, x)$의 해 $\varphi$, 걸음 $h$의 증분함수 $\Phi : I^{[h]} \times \mathbb{R}^n \to \mathbb{R}^n$, 격자점 $t_k = t_0 + kh$, 번호의 집합 $\mathcal{K}$, 수치해, 국소 절단오차 $\tau$는 [[one-step-method|한 단계 방법과 국소 절단오차]]의 것이다. 상태 변수에 대한 $L$-립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 것이고, $\exp$는 [[exponential-function|지수함수]]이다. $0 \le L$이고 $0 \le s$인 실수 $L$, $s$에 대하여
$$
\mathsf{g}_L(s) =
\begin{cases}
\dfrac{\exp(Ls) - 1}{L} & (L > 0) \\
s & (L = 0)
\end{cases}
$$
로 정한다.

1. (함수 $\mathsf{g}_L$) $\mathsf{g}_L(0) = 0$이고 $s \le \mathsf{g}_L(s) \le s\exp(Ls)$이다. $0 \le s \le s'$이면 $\mathsf{g}_L(s) \le \mathsf{g}_L(s')$이다.
2. (**이산 그론월 부등식**, discrete Gronwall inequality) $h > 0$, $L \ge 0$, $c \ge 0$이고 $m$이 $0$ 이상인 정수라 하자. 실수 $r_0, r_1, \dots, r_m$이 $0 \le r_0$이고 $0 \le k < m$인 모든 정수 $k$에서
   $$
   r_{k+1} \le (1 + hL)\,r_k + hc
   $$
   이면, $0 \le k \le m$인 모든 정수 $k$에서
   $$
   r_k \le \exp(Lkh)\,r_0 + c\,\mathsf{g}_L(kh)
   $$
   이다.
3. (걸음마다 오차가 섞일 때) $\Phi$가 상태 변수에 대하여 $L_\Phi$-립시츠이고 $m \in \mathcal{K}$라 하자. $Y_0, \dots, Y_m \in \mathbb{R}^n$이고, $0 \le k < m$에서
   $$
   \delta_k = Y_{k+1} - Y_k - h\,\Phi(t_k, Y_k)
   $$
   로 두자. $0$ 이상인 실수 $\delta$, $T$가 $0 \le k < m$인 모든 $k$에서 $\lVert \delta_k \rVert \le \delta$, $\lVert \tau(t_k) \rVert \le T$를 만족하면, $0 \le k \le m$인 모든 $k$에서
   $$
   \begin{aligned}
   &\lVert Y_k - \varphi(t_k) \rVert \\
   &\quad \le \exp(L_\Phi kh)\,\lVert Y_0 - \varphi(t_0) \rVert \\
   &\qquad + \Bigl( T + \frac{\delta}{h} \Bigr)\,\mathsf{g}_{L_\Phi}(kh)
   \end{aligned}
   $$
   이다. 특히 $Y$가 $\Phi$의 수치해이면 $\delta = 0$으로 성립한다.
4. (두 수치해의 차) (3)의 $\Phi$, $m$, $Y$, $\delta$에 대하여, $X$가 $\Phi$의 $(t_0, X_0)$에서 시작하는 수치해이면 $0 \le k \le m$인 모든 $k$에서
   $$
   \begin{aligned}
   &\lVert Y_k - X_k \rVert \\
   &\quad \le \exp(L_\Phi kh)\,\lVert Y_0 - X_0 \rVert \\
   &\qquad + \frac{\delta}{h}\,\mathsf{g}_{L_\Phi}(kh)
   \end{aligned}
   $$
   이다. 특히 두 수치해 $X$, $Y$에서는 $\lVert Y_k - X_k \rVert \le \exp(L_\Phi kh)\lVert Y_0 - X_0 \rVert$이다.
5. (수렴) $a < b$, $I = [a, b]$이고 $(\Phi_N)$이 $N_0$부터 정해진 $[a, b]$ 위의 한 단계 방법이라 하자. $N$과 상관없는 실수 $L_\Phi \ge 0$이 있어 $N_0$ 이상인 모든 $N$에서 $\Phi_N$이 상태 변수에 대하여 $L_\Phi$-립시츠라 하자. $\operatorname{GE}_N$은 $\xi_N$에서 시작하는 대역 오차이고 $\operatorname{TE}_N$은 $\varphi$에서의 국소 절단오차의 격자점에서의 최댓값이다. 이 방법이 $\varphi$로 **수렴한다**(converges)는 것은 정확히, $\lVert \xi_N - \varphi(a) \rVert$가 $0$으로 가는 모든 $(\xi_N)$에서 $\operatorname{GE}_N$이 $0$으로 갈 때이다.
   - (i) $N_0$ 이상인 모든 $N$에서
     $$
     \begin{aligned}
     &\operatorname{GE}_N \\
     &\le \exp(L_\Phi(b - a)) \\
     &\qquad \cdot \lVert \xi_N - \varphi(a) \rVert \\
     &\quad + \operatorname{TE}_N\,\mathsf{g}_{L_\Phi}(b - a)
     \end{aligned}
     $$
     이다.
   - (ii) 이 방법이 $\varphi$에서 적합하면 $\varphi$로 수렴한다.
   - (iii) $p$가 자연수, $C \ge 0$이고 $N_0$ 이상인 모든 $N$에서 $\operatorname{TE}_N \le Ch_N^p$이며 $\xi_N = \varphi(a)$이면, $\operatorname{GE}_N \le C\,\mathsf{g}_{L_\Phi}(b - a)\,h_N^p$이다.
6. (걸음을 줄이는 것의 한계) $M$, $\delta$가 양수이면 모든 양수 $h$에서
   $$
   \sqrt{2M\delta} \le \frac{Mh}{2} + \frac{\delta}{h}
   $$
   이고, 등호는 정확히 $h = \sqrt{2\delta/M}$일 때 성립한다.
:::

:::english
$n$ is a natural number, and the interval $I$, the function $F : I \times \mathbb{R}^n \to \mathbb{R}^n$, the solution $\varphi$ of $x' = F(t, x)$ on $I$, the increment function $\Phi : I^{[h]} \times \mathbb{R}^n \to \mathbb{R}^n$ with step size $h$, the grid points $t_k = t_0 + kh$, the set $\mathcal{K}$ of indices, numerical solutions and the local truncation error $\tau$ are those of the entry on one-step methods. $L$-Lipschitz in the state variable is that of the entry on the Lipschitz condition in the state variable, and $\exp$ is the exponential function. For real numbers $L$, $s$ with $0 \le L$ and $0 \le s$ define
$$
\mathsf{g}_L(s) =
\begin{cases}
\dfrac{\exp(Ls) - 1}{L} & (L > 0) \\
s & (L = 0).
\end{cases}
$$

1. (The function $\mathsf{g}_L$) $\mathsf{g}_L(0) = 0$ and $s \le \mathsf{g}_L(s) \le s\exp(Ls)$. If $0 \le s \le s'$ then $\mathsf{g}_L(s) \le \mathsf{g}_L(s')$.
2. (**Discrete Gronwall inequality**) Let $h > 0$, $L \ge 0$, $c \ge 0$ and let $m$ be an integer with $m \ge 0$. If real numbers $r_0, r_1, \dots, r_m$ satisfy $0 \le r_0$ and, for all integers $k$ with $0 \le k < m$,
   $$
   r_{k+1} \le (1 + hL)\,r_k + hc,
   $$
   then for all integers $k$ with $0 \le k \le m$
   $$
   r_k \le \exp(Lkh)\,r_0 + c\,\mathsf{g}_L(kh).
   $$
3. (When an error enters at every step) Let $\Phi$ be $L_\Phi$-Lipschitz in the state variable and let $m \in \mathcal{K}$. Let $Y_0, \dots, Y_m \in \mathbb{R}^n$ and for $0 \le k < m$ put
   $$
   \delta_k = Y_{k+1} - Y_k - h\,\Phi(t_k, Y_k).
   $$
   If nonnegative real numbers $\delta$, $T$ satisfy $\lVert \delta_k \rVert \le \delta$ and $\lVert \tau(t_k) \rVert \le T$ for all $k$ with $0 \le k < m$, then for all $k$ with $0 \le k \le m$
   $$
   \begin{aligned}
   &\lVert Y_k - \varphi(t_k) \rVert \\
   &\quad \le \exp(L_\Phi kh)\,\lVert Y_0 - \varphi(t_0) \rVert \\
   &\qquad + \Bigl( T + \frac{\delta}{h} \Bigr)\,\mathsf{g}_{L_\Phi}(kh).
   \end{aligned}
   $$
   In particular, if $Y$ is a numerical solution of $\Phi$, this holds with $\delta = 0$.
4. (The difference of two numerical solutions) With $\Phi$, $m$, $Y$, $\delta$ as in (3), if $X$ is the numerical solution of $\Phi$ starting at $(t_0, X_0)$, then for all $k$ with $0 \le k \le m$
   $$
   \begin{aligned}
   &\lVert Y_k - X_k \rVert \\
   &\quad \le \exp(L_\Phi kh)\,\lVert Y_0 - X_0 \rVert \\
   &\qquad + \frac{\delta}{h}\,\mathsf{g}_{L_\Phi}(kh).
   \end{aligned}
   $$
   In particular, for two numerical solutions $X$, $Y$ we have $\lVert Y_k - X_k \rVert \le \exp(L_\Phi kh)\lVert Y_0 - X_0 \rVert$.
5. (Convergence) Let $a < b$, $I = [a, b]$, and let $(\Phi_N)$ be a one-step method on $[a, b]$ defined from $N_0$ on. Suppose there is a real number $L_\Phi \ge 0$, not depending on $N$, such that $\Phi_N$ is $L_\Phi$-Lipschitz in the state variable for all $N \ge N_0$. $\operatorname{GE}_N$ is the global error starting at $\xi_N$, and $\operatorname{TE}_N$ is the maximum over the grid points of the local truncation error at $\varphi$. The method **converges** to $\varphi$ exactly when $\operatorname{GE}_N$ goes to $0$ for all $(\xi_N)$ for which $\lVert \xi_N - \varphi(a) \rVert$ goes to $0$.
   - (i) For all $N \ge N_0$,
     $$
     \begin{aligned}
     &\operatorname{GE}_N \\
     &\le \exp(L_\Phi(b - a)) \\
     &\qquad \cdot \lVert \xi_N - \varphi(a) \rVert \\
     &\quad + \operatorname{TE}_N\,\mathsf{g}_{L_\Phi}(b - a).
     \end{aligned}
     $$
   - (ii) If the method is consistent at $\varphi$, then it converges to $\varphi$.
   - (iii) If $p$ is a natural number, $C \ge 0$, $\operatorname{TE}_N \le Ch_N^p$ for all $N \ge N_0$, and $\xi_N = \varphi(a)$, then $\operatorname{GE}_N \le C\,\mathsf{g}_{L_\Phi}(b - a)\,h_N^p$.
6. (The limit of shrinking the step) If $M$, $\delta$ are positive, then for all positive $h$
   $$
   \sqrt{2M\delta} \le \frac{Mh}{2} + \frac{\delta}{h},
   $$
   with equality exactly when $h = \sqrt{2\delta/M}$.
:::

## 직관

수치해의 오차는 두 가지로 자랍니다. 하나는 지금까지의 오차가 다음 걸음에서 커지는 것이고, 다른 하나는 이번 걸음에서 새로 생기는 것입니다. 은행 빚에 비유하면 앞의 것은 이자이고 뒤의 것은 새로 빌리는 돈입니다. 한 걸음의 이율이 $hL_\Phi$이고 한 걸음에 새로 빌리는 돈이 $h$ 곱하기 절단오차입니다. 이산 그론월 부등식은 이 빚이 많아야 얼마인지를 말하고, $\exp(L_\Phi kh)$는 처음 빚이 불어난 비율, $\mathsf{g}_{L_\Phi}(kh)$는 새로 빌린 돈이 쌓이고 불어난 몫입니다. 이 비유에서 이율이 $0$이면 빌린 돈이 그대로 더해지고, 그것이 $\mathsf{g}_0(s) = s$입니다.

한 걸음에 생기는 오차가 $h\tau$이므로, 걸음의 수가 $1/h$에 비례해 늘어도 합은 $\tau$의 크기로 눌립니다. 걸음마다 섞이는 오차 $\delta$에는 $h$가 붙어 있지 않습니다. 그래서 걸음이 많아질수록 $\delta/h$로 커지고, 걸음을 줄이는 것이 언제나 이로운 것은 아닙니다. (6)이 두 몫이 균형을 이루는 걸음입니다.

(5)에서 립시츠 상수가 $N$과 상관없다는 조건은 이율이 걸음의 수와 함께 커지지 않는다는 말입니다. 이 조건이 쓰이는 곳은 $\exp(L_\Phi(b - a))$와 $\mathsf{g}_{L_\Phi}(b - a)$를 $N$과 무관한 수로 두는 자리입니다. 아래 반례는 이 조건이 없으면 적합한 방법도 수렴하지 않을 수 있음을 보여 줍니다.

## 증명

:::idea
$1 + hL \le \exp(hL)$이므로 (2)의 오른쪽이 점화 부등식을 한 걸음씩 견딘다는 것을 귀납으로 확인한다. (3)과 (4)는 두 점화식을 빼고 립시츠 조건을 써서 오차의 노름이 (2)의 부등식을 만족함을 보인 것이고, (5)는 (3)의 최댓값이다.
:::

:::hint
(2)의 귀납 단계에서 $(1 + hL)\,\mathsf{g}_L(kh) + h$를 $L > 0$일 때 한 분수로 모아 보세요.
:::

:::hint
(3)에서는 $\varphi(t_{k+1}) = \varphi(t_k) + h\,\Phi(t_k, \varphi(t_k)) + h\,\tau(t_k)$를 $Y_{k+1}$의 식에서 뺍니다.
:::

:::proof
"지수 (n)"은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 번호이다.

**(1).** $L = 0$이면 $\mathsf{g}_0(s) = s$이고 $\exp(0) = 1$이므로 분명하다. $L > 0$이라 하자. 지수 (4)에 의해 $1 + Ls \le \exp(Ls)$이므로 $s \le \mathsf{g}_L(s)$이다. 또 $1 - Ls \le \exp(-Ls)$의 양변에 양수 $\exp(Ls)$를 곱하고 지수 (2)를 쓰면 $\exp(Ls) - Ls\exp(Ls) \le 1$, 곧 $\mathsf{g}_L(s) \le s\exp(Ls)$이다. $\mathsf{g}_L(0) = 0$은 $\exp(0) = 1$에서, 끝 문장은 [[exponential-function|지수함수]]의 (2)의 순증가에서 나온다.

**(2).** $k$에 대한 [[mathematical-induction|귀납]]이다. $k = 0$이면 오른쪽은 $r_0$이다. $k < m$에서 성립한다고 하자. $1 + hL > 0$이므로
$$
\begin{aligned}
r_{k+1} &\le (1 + hL)\exp(Lkh)\,r_0 \\
&\quad + c\,\bigl((1 + hL)\,\mathsf{g}_L(kh) + h\bigr)
\end{aligned}
$$
이다. 지수 (4)와 (1)에 의해 $(1 + hL)\exp(Lkh) \le \exp(L(k + 1)h)$이고 $0 \le r_0$이므로 첫 항은 $\exp(L(k + 1)h)\,r_0$ 이하이다. $L > 0$이면
$$
\begin{aligned}
&(1 + hL)\,\mathsf{g}_L(kh) + h \\
&\quad = \frac{(1 + hL)\exp(Lkh) - 1}{L} \\
&\quad \le \mathsf{g}_L((k + 1)h)
\end{aligned}
$$
이고, $L = 0$이면 왼쪽은 $kh + h = \mathsf{g}_0((k + 1)h)$이다. $0 \le c$이므로 $k + 1$에서도 성립한다.

**(3).** $m \in \mathcal{K}$이므로 [[one-step-method|한 단계 방법과 국소 절단오차]]의 (1)에 의해 $0 \le k \le m$인 모든 $k$는 $\mathcal{K}$에 들고, $k < m$이면 $t_k \in I^{[h]}$이다. $r_k = \lVert Y_k - \varphi(t_k) \rVert$로 두자. $k < m$이면 같은 항목의 (2)에 의해
$$
\begin{aligned}
&Y_{k+1} - \varphi(t_{k+1}) \\
&\quad = Y_k - \varphi(t_k) \\
&\qquad + h\bigl(\Phi(t_k, Y_k) - \Phi(t_k, \varphi(t_k))\bigr) \\
&\qquad + \delta_k - h\,\tau(t_k)
\end{aligned}
$$
이다. [[triangle-inequality-for-norm|노름의 삼각부등식]]과 립시츠 조건에 의해
$$
\begin{aligned}
r_{k+1} &\le r_k + hL_\Phi r_k + \delta + hT \\
&= (1 + hL_\Phi)\,r_k + h\Bigl( T + \frac{\delta}{h} \Bigr)
\end{aligned}
$$
이고, (2)를 $L = L_\Phi$, $c = T + \delta/h$에 쓰면 결론이다. $Y$가 수치해이면 모든 $\delta_k$가 영벡터이다.

**(4).** $r_k = \lVert Y_k - X_k \rVert$로 두면 $Y_{k+1} - X_{k+1} = Y_k - X_k + h(\Phi(t_k, Y_k) - \Phi(t_k, X_k)) + \delta_k$이므로 $r_{k+1} \le (1 + hL_\Phi)r_k + h \cdot \delta/h$이다. (2)를 $c = \delta/h$에 쓴다. 두 수치해에서는 $\delta = 0$이다.

**(5).** (i) $t_0 = a$, $h = h_N$, $m = N$, $T = \operatorname{TE}_N$, $\delta = 0$으로 (3)을 쓴다. $0 \le k \le N$이면 $kh_N \le b - a$이므로 $\exp$의 순증가와 (1)에 의해 (3)의 오른쪽은 (i)의 오른쪽 이하이고, 최댓값 $\operatorname{GE}_N$도 그렇다. (ii) $A = \exp(L_\Phi(b - a))$, $B = \mathsf{g}_{L_\Phi}(b - a)$는 $N$과 상관없는 $0$ 이상인 수이다. 적합하고 $\lVert \xi_N - \varphi(a) \rVert$가 $0$으로 간다고 하자. $\varepsilon > 0$이면 $N_0$ 이상인 자연수 $N_1$, $N_2$가 있어 $N_1$ 이상인 $N$에서 $\lVert \xi_N - \varphi(a) \rVert < \varepsilon/(2A + 2)$, $N_2$ 이상인 $N$에서 $\operatorname{TE}_N < \varepsilon/(2B + 2)$이다. 두 수의 최댓값 이상인 모든 $N$에서 (i)에 의해 $\operatorname{GE}_N < \varepsilon$이다. (iii) (i)의 첫 항이 $0$이다.

**(6).** $\sqrt{Mh/2}$와 $\sqrt{\delta/h}$의 곱의 두 배는 $2\sqrt{M\delta/2} = \sqrt{2M\delta}$이다([[square-root-exists|제곱근의 존재]]의 (2)). 따라서
$$
\begin{aligned}
&\frac{Mh}{2} + \frac{\delta}{h} - \sqrt{2M\delta} \\
&\quad = \Bigl( \sqrt{\tfrac{Mh}{2}} - \sqrt{\tfrac{\delta}{h}} \Bigr)^2
\end{aligned}
$$
이고 이것은 $0$ 이상이다. $0$인 것은 정확히 $Mh/2 = \delta/h$, 곧 $h^2 = 2\delta/M$일 때이다.
:::

## 예시와 반례

:::example[오차가 걸음의 수만큼 쌓이는 점화식]
$F = 0$, $\varphi = 0$이고 모든 $(t, x)$에서 $\Phi(t, x) = 0$이라 합시다. $L_\Phi = 0$이고 국소 절단오차는 $0$입니다. $\delta > 0$이고 $v$가 단위벡터일 때 걸음마다 $\delta v$가 섞이면, $Y_0 = 0$에서 $Y_k = k\delta v$입니다. 그래서
$$
\lVert Y_k - \varphi(t_k) \rVert = k\delta = \frac{\delta}{h}\,\mathsf{g}_0(kh)
$$
이고 (3)의 부등식이 등호로 성립합니다. 구간의 길이를 $1$로 두고 $N$등분하면 마지막 오차는 $N\delta$여서, 걸음을 줄일수록 커집니다.
:::

:::example[걸음의 크기를 고르는 셈]
국소 절단오차가 $\tfrac{1}{2}Mh$ 이하이고 $M = 2$이며, 걸음마다 섞이는 오차가 $\delta = 10^{-6}$ 이하라고 합시다. (6)에 의해 (3)의 괄호 $\tfrac{1}{2}Mh + \delta/h$는 $h = \sqrt{10^{-6}} = 10^{-3}$에서 가장 작고 그 값은 $\sqrt{4 \cdot 10^{-6}} = 2 \cdot 10^{-3}$입니다. $h = 10^{-5}$로 줄이면 $10^{-5} + 10^{-1}$이 되어 어림이 오히려 나빠집니다. 이것은 위에서 누르는 수의 비교이고, 실제 오차가 꼭 그만큼이라는 뜻은 아닙니다.
:::

:::counterexample[적합하지만 수렴하지 않는 방법]
$I = [0, 1]$, $n = 1$에서 $F = 0$, $\varphi = 0$이라 하고, 증분함수를 $\Phi_N(t, x) = Nx + \tfrac{1}{N}e_1$로 정합시다. $h_N = 1/N$입니다. 국소 절단오차는 모든 $t$에서 $-\tfrac{1}{N}e_1$이므로 $\operatorname{TE}_N = h_N$이고, 이 방법은 적합하며 차수가 적어도 $1$입니다. 그러나 $X_0 = 0$에서 시작하면
$$
\begin{aligned}
X_{k+1} &= X_k + \tfrac{1}{N}\bigl(NX_k + \tfrac{1}{N}e_1\bigr) \\
&= 2X_k + \tfrac{1}{N^2}e_1
\end{aligned}
$$
이고, 귀납으로 $X_k = \dfrac{2^k - 1}{N^2}e_1$입니다. $\operatorname{GE}_N = (2^N - 1)/N^2$은 $N = 20$에서 이미 $2621$보다 큽니다. $N \ge 5$이면 $N^2 \le 2^N - 1$이므로($N$에 대한 귀납) $1 \le \operatorname{GE}_N$이고, $\operatorname{GE}_N$은 $0$으로 가지 않습니다. $\Phi_N$의 가장 작은 립시츠 상수가 $N$이어서, (5)의 "$N$과 상관없는 $L_\Phi$"가 없습니다.
:::

## 확인 질문

:::check[(3)의 어림에서 $L_\Phi$를 필요한 것보다 큰 수로 바꾸면 여전히 참인가?]
참입니다. $\Phi$가 $L_\Phi$-립시츠이고 $L_\Phi \le L'$이면 $L'$-립시츠이기도 하므로([[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]]의 (1)) (3)을 $L'$에 쓸 수 있습니다. 다만 $\exp(L'kh)$가 커지므로 어림은 느슨해집니다.
:::

:::check[(5)의 (iii)에서 $\xi_N = \varphi(a)$ 대신 $\lVert \xi_N - \varphi(a) \rVert \le Dh_N^p$만 알면 무엇을 얻는가?]
(i)에 의해 $\operatorname{GE}_N \le \bigl(D\exp(L_\Phi(b - a)) + C\,\mathsf{g}_{L_\Phi}(b - a)\bigr)h_N^p$입니다. 첫 값의 오차가 같은 크기이면 $h_N$의 지수는 그대로입니다.
:::
