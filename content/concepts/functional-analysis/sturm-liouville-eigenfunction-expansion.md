---
title: 스투름–리우빌 문제의 고유함수 전개
title_en: Eigenfunction Expansion for a Sturm–Liouville Problem
aliases: [스투름–리우빌 문제, 스투름–리우빌 정리, 고유함수 전개, Sturm–Liouville problem, Sturm–Liouville theorem, eigenfunction expansion]
kind: theorem
field: functional-analysis
msc: ["34L10", "34B24", "47A75"]
level: undergrad
summary: 양 끝에서 0 인 함수에 대한 방정식 −f″ + qf = λf 의 고윳값은 한없이 커지는 순증가 수열을 이루고, 고윳값마다 고유함수는 상수배를 빼면 하나이다. 길이를 1 로 맞춘 고유함수들은 적분 내적의 완비화에서 정규직교 기저가 된다. 양 끝에서 0 이고 두 번 연속미분가능한 함수는 고유함수의 급수로 고르게 전개되며, 가장 작은 고윳값은 레일리 몫의 최솟값이다.
requires: [normed-space, normed-space-examples, space-of-bounded-functions-is-banach, extreme-value-theorem, green-function-of-a-dirichlet-problem, square-integral-completion, orthonormal-family, orthonormal-basis-of-a-hilbert-space, integral-operator-with-continuous-kernel, spectral-theorem-for-compact-self-adjoint-operators, compact-operator, self-adjoint-operator, sum-of-nonnegative-terms-over-a-set, fourier-cosine-and-sine-series, fourier-partial-sums, higher-derivative, dimension-over-a-field, eigenvalue-over-a-field, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, fundamental-theorem-of-calculus-first-form, parseval-examples, weierstrass-m-test, p-series, rayleigh-quotient]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "4.5 Intermezzo: Sturm-Liouville theory, 4.5.2.1, Theorem 4.12 (p.115); 4.5.2.2 The solution of the Sturm-Liouville problem in general, Lemma 4.5, Theorem 4.13 (pp.115–116); 7.9.2 Compact self-adjoint operators and their inverses, (iv), (v) (p.231)"
    checked: original
    note: "Theorem 4.12 와 4.13 이 (1)과 (2)에 해당한다. 출처는 α₀y(a) + α₁y′(a) = 0 = β₀y(b) + β₁y′(b) 꼴의 경계조건을 다루고, 이 항목은 α₁ = β₁ = 0 인 경우이다. Theorem 4.12 는 D 가 F 에서 단사라고 가정하고 그린 함수의 적분 작용소에 스펙트럼 정리를 쓴다. 적분 작용소의 핵이 {0} 이라는 것은 F 가 조밀하다는 데서 얻으며, 조밀하다는 것에 대해서는 'see exercise below' 라고 한다. 일반의 경우는 고윳값이 아닌 μ 를 빼서 앞의 경우로 옮기고, 그런 μ 가 있다는 것을 Lemma 4.5 가 가분성으로 보인다. 이 항목은 μ ≤ min q 이면 단사라는 것으로 μ 를 정한다. Theorem 4.13 의 (i)은 'each eigenvalue is real and nonzero' 라고 적는다. 단사를 가정한 Theorem 4.12 에서는 맞지만 가정이 없는 Theorem 4.13 에서는 성립하지 않는 경우가 있다. q = −1 이고 구간이 [0, π] 이면 sin x 가 고윳값 0 에 속하는 고유함수이다(예시 '고윳값이 0이거나 음수인 경우'). 7.9.2 의 (iv)는 자기수반작용소의 역이 콤팩트일 조건을 고윳값의 절댓값이 한없이 커진다는 것과 고유공간이 유한차원이라는 것으로 적고, (v)는 양의 작용소일 때 고윳값을 레일리 몫의 최솟값으로 차례로 구한다. 뒤의 것이 (6)과 같은 꼴이다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.4 Regular Sturm–Liouville problems, Theorem 5.11 (pp.160–161), Lemma 5.12, 식 (5.75)–(5.77) (p.162), Lemma 5.13 (pp.162–163), Example (pp.163–164), Problem 5.22 (pp.165–166); 5.5 Oscillation theory, Theorem 5.17 (p.169)"
    checked: original
    note: "Theorem 5.11 이 (1), (2), (4)의 (ii)와 (5)의 (i)에 해당하고, D(L) 의 함수의 전개가 고르게 수렴한다는 것을 코시–슈바르츠 부등식으로 보인다. (4)의 (iii)의 어림은 그 계산을 부등식으로 적은 것이다. 출처의 H₀ 는 완비화하지 않은 연속함수의 내적공간이고, 이 항목은 완비화 𝐋² 에서 스펙트럼 정리를 쓴다. Lemma 5.12 의 (5.76)이 Rayleigh–Ritz principle 이고 (6)의 m = 1 인 경우이며, (5.77)이 min q ≤ E₀ 이다. 출처는 번호를 0 부터 붙이고 경계조건이 더 일반적이다. Lemma 5.13 은 고른 수렴을 조각마다 연속미분가능한 함수로 넓히며, 반례 '두 번 미분가능하지 않아도 고르게 전개되는 함수'의 함수가 거기에 든다. Example 은 [0, 1] 에서 q = 0 인 경우의 고윳값과 고유함수, 사인 급수를 적고, (7)과 예시 'x(1 - x)의 전개'에서 쓰는 고유함수가 그것이다. Problem 5.22 는 [0, 1] 의 사인 급수의 계수의 급수가 절대수렴할 조건을 부분적분으로 보이게 한다. Theorem 5.17 은 고유함수의 영점의 개수를 정하는 정리이고 이 항목은 다루지 않는다."
  - ref: lebl-diffyqs
    loc: "4.1.2 Eigenvalue problems, Example 4.1.3 (pp.190–191); 4.1.3 Orthogonality of eigenfunctions, Theorem 4.1.1 (p.193); 4.4.2 Sine and cosine series, Theorem 4.4.1 (p.220); 5.1.1 Boundary value problems, Theorem 5.1.1, Example 5.1.2 (p.275); 5.1.2 Orthogonality, Theorem 5.1.2 (p.277); 5.1.4 Eigenfunction series, Theorem 5.1.4 (p.279)"
    checked: original
    note: "version 6.12 의 PDF 로 확인한 쪽수이다. Theorem 5.1.1 은 더 일반적인 방정식에서 고윳값이 λ₁ < λ₂ < ⋯ 로 늘어서고 한없이 커지며 고윳값마다 고유함수가 상수배를 빼면 하나라는 정리이고, Theorem 5.1.4 는 조각마다 매끄러운 연속함수의 전개가 구간의 안쪽에서 성립한다는 정리이다. 두 정리에 증명을 적지 않는다. Theorem 4.1.1 과 5.1.2 는 서로 다른 고윳값의 고유함수가 직교한다는 정리로, (2)에 든다. Example 4.1.3 은 [0, π] 에서 q = 0 인 경우의 고윳값 k² 과 고유함수 sin(kt) 를 구하고, Example 5.1.2 는 [0, L] 에서 같은 일을 한다. (7)이 이것을 포함한다. p.220 이 'The sine series is really the eigenfunction expansion' 이라고 말하며, (8)이 그 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $a < b$는 실수이고, $C([a, b], \mathbb{K})$ 위의 내적 $\langle f, g \rangle = \int_a^b f(t)\,\overline{g(t)}\,dt$와 노름 $\lVert f \rVert$는 [[normed-space-examples|노름공간의 예]]의 것, 고른 노름 $\lVert f \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것이다. $q : [a, b] \to \mathbb{R}$는 연속함수이다. $\min q$, 공간 $C_{\mathrm{Dir}}([a, b], \mathbb{K})$, $\mathsf{A}_q f = -f'' + qf$, 그린 함수 $G_{q - \mu}$는 [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]의 것이다. 힐베르트 공간 $\mathbf{L}^2([a, b])$와 사상 $J$는 [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]]의 것이고, $\mathbf{L}^2([a, b])$의 원소는 함수라고 부르지 않는다. 정규직교 집합과 정규직교 기저는 [[orthonormal-family|정규직교 집합과 순서 없는 합]]과 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 것이고, 적분 작용소 $\mathsf{Op}_k$는 [[integral-operator-with-continuous-kernel|연속인 핵이 주는 적분 작용소]]의 것이다.

**고윳값과 고유함수.** $\lambda \in \mathbb{K}$에 대하여
$$
\begin{aligned}
&E_\lambda = \{f \in C_{\mathrm{Dir}}([a, b], \mathbb{K}) : \\
&\qquad\quad \mathsf{A}_q f = \lambda f\}
\end{aligned}
$$
로 둔다. $E_\lambda \ne \{0\}$인 $\lambda$를 ($q$와 디리클레 조건이 정하는) **스투름–리우빌 문제**(Sturm–Liouville problem)의 **고윳값**(eigenvalue)이라 하고, 이때 $E_\lambda$의 $0$이 아닌 원소를 $\lambda$에 속하는 **고유함수**(eigenfunction)라 한다. $\mathsf{A}_q$는 $C_{\mathrm{Dir}}([a, b], \mathbb{K})$를 자기 자신으로 보내는 사상이 아닐 수 있으므로, [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 말을 그대로 쓰지 않고 여기서 따로 정한다.

1. (고윳값의 수열)
   - (i) 고윳값은 모두 $\min q$보다 큰 실수이고, $\lambda$가 고윳값이면 $\dim_{\mathbb{K}} E_\lambda = 1$이다.
   - (ii) 모든 $n$에서 $\lambda_n < \lambda_{n+1}$이고 항 전체의 집합이 고윳값 전체의 집합인 실수열 $(\lambda_n)$이 정확히 하나 있다. 이 수열은 위로 유계가 아니다. 더 자세히, 모든 실수 $M$에 대하여 $n \ge N$이면 $\lambda_n > M$인 자연수 $N$이 있다.
   - (iii) $(\lambda_n)$은 $\mathbb{K} = \mathbb{R}$에서나 $\mathbb{K} = \mathbb{C}$에서나 같다.
2. (고유함수) 자연수 $n$마다 $\lVert e_n \rVert = 1$이고 $e_n'(a)$가 양의 실수인 $e_n \in E_{\lambda_n}$이 정확히 하나 있다. $e_n$의 값은 모두 실수이고, $e_n$은 $\mathbb{K} = \mathbb{R}$에서나 $\mathbb{K} = \mathbb{C}$에서나 같은 함수이다. $\{e_n : n \in \mathbb{N}\}$은 $C([a, b], \mathbb{K})$의 정규직교 집합이고, $\{Je_n : n \in \mathbb{N}\}$은 $\mathbf{L}^2([a, b])$의 정규직교 기저이다.
3. (적분 작용소와의 관계) $\mu$가 $\mu \le \min q$인 실수라 하고 $T = \mathsf{Op}_{G_{q - \mu}}$로 두자.
   - (i) $T$는 콤팩트 자기수반작용소이고 $\operatorname{Ker} T = \{0\}$이다. $T$의 고윳값은 정확히 양의 실수 $(\lambda_n - \mu)^{-1}$들이고, 그 고유공간은 $\{\alpha Je_n : \alpha \in \mathbb{K}\}$이다. $n$이 커지면 $(\lambda_n - \mu)^{-1}$은 순감소하며 $0$으로 수렴한다.
   - (ii) $x \in [a, b]$에서의 값이 $v_\mu(x) = \int_a^b G_{q - \mu}(x, t)^2\,dt$인 함수 $v_\mu$는 연속이다. 모든 $x \in [a, b]$에서
     $$
     \sum_{n=1}^{\infty} \frac{e_n(x)^2}{(\lambda_n - \mu)^2} = v_\mu(x)
     $$
     이고
     $$
     \begin{aligned}
     &\sum_{n=1}^{\infty} \frac{1}{(\lambda_n - \mu)^2} \\
     &\quad = \int_a^b v_\mu(x)\,dx
     \end{aligned}
     $$
     이다. 두 급수는 수렴한다.

(4)–(6)에서 $f \in C([a, b], \mathbb{K})$에 대하여 $c_n = \langle f, e_n \rangle = \int_a^b f(t)\,e_n(t)\,dt$로 쓴다.

4. ($C_{\mathrm{Dir}}$의 함수의 전개) $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$라 하자.
   - (i) 모든 $n$에서 $\langle \mathsf{A}_q f, e_n \rangle = \lambda_n c_n$이다. 따라서 $\mathbf{L}^2([a, b])$에서
     $$
     J(\mathsf{A}_q f) = \sum_{n=1}^{\infty} \lambda_n c_n\,Je_n
     $$
     이고 $\lVert \mathsf{A}_q f \rVert^2 = \sum_{n=1}^{\infty} \lambda_n^2\,|c_n|^2$이다.
   - (ii) (고른 수렴과 절대수렴) 모든 $x \in [a, b]$에서 $|c_n e_n(x)|$의 급수는 수렴하고
     $$
     f(x) = \sum_{n=1}^{\infty} c_n\,e_n(x)
     $$
     이다. $\sum_{n=1}^{N} c_n e_n$은 $N$이 커질 때 $[a, b]$에서 $f$로 고르게 수렴하고, $f$는 고른 노름을 준 $C([a, b], \mathbb{K})$에서 $c_n e_n$의 순서 없는 합이다.
   - (iii) (나머지의 어림) $\mu \le \min q$이고 $N \ge 0$이 정수이면, (3)의 $v_\mu$에 대하여 모든 $x \in [a, b]$에서
     $$
     \begin{aligned}
     &\Bigl| f(x) - \sum_{n=1}^{N} c_n e_n(x) \Bigr| \\
     &\ \le \sum_{n=N+1}^{\infty} |c_n e_n(x)| \\
     &\ \le v_\mu(x)^{1/2} \\
     &\ \cdot \Bigl( \sum_{n=N+1}^{\infty} (\lambda_n - \mu)^2 |c_n|^2 \Bigr)^{1/2}
     \end{aligned}
     $$
     이다.
5. (연속함수의 전개) $f \in C([a, b], \mathbb{K})$라 하자.
   - (i) $\mathbf{L}^2([a, b])$에서 $Jf = \sum_{n=1}^{\infty} c_n\,Je_n$이다. $\lVert f \rVert^2 = \sum_{n=1}^{\infty} |c_n|^2$이고, 정수 $N \ge 0$에 대하여
     $$
     \begin{aligned}
     &\int_a^b \Bigl| f(x) - \sum_{n=1}^{N} c_n e_n(x) \Bigr|^2 dx \\
     &\quad = \sum_{n=N+1}^{\infty} |c_n|^2
     \end{aligned}
     $$
     이다. 모든 $n$에서 $c_n = 0$이면 $f = 0$이다.
   - (ii) $\sum_{n=1}^{N} c_n e_n$이 어떤 함수 $g : [a, b] \to \mathbb{K}$로 고르게 수렴하면 $g = f$이고 $f(a) = f(b) = 0$이다. 따라서 $f(a) \ne 0$이거나 $f(b) \ne 0$이면 이 합들은 어떤 함수로도 고르게 수렴하지 않는다. 모든 $N$에서 이 합의 $a$와 $b$에서의 값은 $0$이다.
6. (가장 작은 고윳값) $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이면
   $$
   \begin{aligned}
   &\int_a^b \bigl(|f'|^2 + q\,|f|^2\bigr) \\
   &\quad = \langle \mathsf{A}_q f, f \rangle = \sum_{n=1}^{\infty} \lambda_n\,|c_n|^2
   \end{aligned}
   $$
   이다. $m$이 자연수이고, $1 \le n < m$인 모든 $n$에서 $c_n = 0$이면
   $$
   \int_a^b \bigl(|f'|^2 + q\,|f|^2\bigr) \ge \lambda_m \lVert f \rVert^2
   $$
   이고, 이 조건을 만족하는 $f$에서 등호가 성립하는 것은 정확히 $f = \alpha e_m$인 $\alpha \in \mathbb{K}$가 있을 때이다. $m = 1$이면 $c_n$에 대한 조건이 없으므로, $\lambda_1$은 $f \ne 0$인 $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$에 대한 $\lVert f \rVert^{-2} \int_a^b (|f'|^2 + q\,|f|^2)$의 최솟값이고, 최솟값을 주는 $f$는 $\lambda_1$에 속하는 고유함수들이다. $\lVert f \rVert^{-2} \int_a^b (|f'|^2 + q\,|f|^2)$를 $f$의 **레일리 몫**(Rayleigh quotient)이라 한다. 대칭행렬 $A$의 [[rayleigh-quotient|레일리 몫]]에서 $\langle Ax, x \rangle$의 자리에 $\langle \mathsf{A}_q f, f \rangle$를 놓은 것이다.
7. ($q$가 상수일 때) $q$가 값이 실수 $\gamma$인 상수함수이면
   $$
   \begin{aligned}
   &\lambda_n = \gamma + \Bigl( \frac{n\pi}{b - a} \Bigr)^2, \\
   &e_n(x) = \sqrt{\frac{2}{b - a}} \\
   &\qquad \cdot \sin\Bigl( \frac{n\pi(x - a)}{b - a} \Bigr)
   \end{aligned}
   $$
   이다.
8. (사인 급수) $\mathbb{K} = \mathbb{C}$, $[a, b] = [0, \pi]$, $q = 0$이고 $f \in C([0, \pi], \mathbb{C})$라 하자. $F_s$가 [[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]에서 $f$로 만든, $f$의 사인 급수를 정하는 $2\pi$-주기함수이면, 모든 자연수 $N$과 $x \in [0, \pi]$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{N} c_n\,e_n(x) \\
   &\quad = \sum_{n=1}^{N} b_n(F_s) \sin(nx) \\
   &\quad = s_N(F_s; x)
   \end{aligned}
   $$
   이다. 곧 이 경우의 고유함수 전개는 $f$의 사인 급수이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces. Let $a < b$ be real numbers. The inner product $\langle f, g \rangle = \int_a^b f(t)\,\overline{g(t)}\,dt$ on $C([a, b], \mathbb{K})$ and the norm $\lVert f \rVert$ are as in the entry on examples of normed spaces, and the uniform norm $\lVert f \rVert_\infty$ is as in the entry on spaces of bounded functions. Let $q : [a, b] \to \mathbb{R}$ be continuous. The number $\min q$, the space $C_{\mathrm{Dir}}([a, b], \mathbb{K})$, $\mathsf{A}_q f = -f'' + qf$ and the Green functions $G_{q - \mu}$ are as in the entry on the Green function of a Dirichlet boundary value problem. The Hilbert space $\mathbf{L}^2([a, b])$ and the map $J$ are as in the entry on the completion of the space of continuous functions with the integral inner product; elements of $\mathbf{L}^2([a, b])$ are not called functions. Orthonormal sets and orthonormal bases are as in the entries on orthonormal sets and unordered sums and on orthonormal bases of a Hilbert space, and the integral operator $\mathsf{Op}_k$ is as in the entry on integral operators with a continuous kernel.

**Eigenvalues and eigenfunctions.** For $\lambda \in \mathbb{K}$ put $E_\lambda = \{f \in C_{\mathrm{Dir}}([a, b], \mathbb{K}) : \mathsf{A}_q f = \lambda f\}$. A $\lambda$ with $E_\lambda \ne \{0\}$ is called an **eigenvalue** of the **Sturm–Liouville problem** (given by $q$ and the Dirichlet condition), and then the nonzero elements of $E_\lambda$ are called **eigenfunctions** belonging to $\lambda$. Since $\mathsf{A}_q$ need not map $C_{\mathrm{Dir}}([a, b], \mathbb{K})$ into itself, we define these terms here instead of using those of the entry on eigenvalues over a field.

1. (The sequence of eigenvalues) (i) Every eigenvalue is a real number greater than $\min q$, and if $\lambda$ is an eigenvalue, then $\dim_{\mathbb{K}} E_\lambda = 1$. (ii) There is exactly one real sequence $(\lambda_n)$ with $\lambda_n < \lambda_{n+1}$ for every $n$ whose set of terms is the set of all eigenvalues. It is not bounded above. More precisely, for every real number $M$ there is a natural number $N$ such that $\lambda_n > M$ for all $n \ge N$. (iii) The sequence $(\lambda_n)$ is the same for $\mathbb{K} = \mathbb{R}$ and for $\mathbb{K} = \mathbb{C}$.
2. (Eigenfunctions) For every natural number $n$ there is exactly one $e_n \in E_{\lambda_n}$ such that $\lVert e_n \rVert = 1$ and $e_n'(a)$ is a positive real number. All values of $e_n$ are real, and $e_n$ is the same function for $\mathbb{K} = \mathbb{R}$ and for $\mathbb{K} = \mathbb{C}$. The set $\{e_n : n \in \mathbb{N}\}$ is an orthonormal set in $C([a, b], \mathbb{K})$, and $\{Je_n : n \in \mathbb{N}\}$ is an orthonormal basis of $\mathbf{L}^2([a, b])$.
3. (Relation to an integral operator) Let $\mu$ be a real number with $\mu \le \min q$ and put $T = \mathsf{Op}_{G_{q - \mu}}$. (i) $T$ is a compact self-adjoint operator and $\operatorname{Ker} T = \{0\}$. The eigenvalues of $T$ are exactly the positive real numbers $(\lambda_n - \mu)^{-1}$, and the corresponding eigenspaces are $\{\alpha Je_n : \alpha \in \mathbb{K}\}$. As $n$ grows, $(\lambda_n - \mu)^{-1}$ decreases strictly and converges to $0$. (ii) The function $v_\mu$ on $[a, b]$ with $v_\mu(x) = \int_a^b G_{q - \mu}(x, t)^2\,dt$ is continuous. For every $x \in [a, b]$ we have $\sum_{n=1}^{\infty} e_n(x)^2 (\lambda_n - \mu)^{-2} = v_\mu(x)$, and $\sum_{n=1}^{\infty} (\lambda_n - \mu)^{-2} = \int_a^b v_\mu(x)\,dx$. Both series converge.

In (4)–(6), for $f \in C([a, b], \mathbb{K})$ we write $c_n = \langle f, e_n \rangle = \int_a^b f(t)\,e_n(t)\,dt$.

4. (Expansion of functions in $C_{\mathrm{Dir}}$) Let $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$. (i) For every $n$, $\langle \mathsf{A}_q f, e_n \rangle = \lambda_n c_n$. Hence $J(\mathsf{A}_q f) = \sum_{n=1}^{\infty} \lambda_n c_n\,Je_n$ in $\mathbf{L}^2([a, b])$ and $\lVert \mathsf{A}_q f \rVert^2 = \sum_{n=1}^{\infty} \lambda_n^2\,|c_n|^2$. (ii) (Uniform and absolute convergence) For every $x \in [a, b]$ the series of $|c_n e_n(x)|$ converges and $f(x) = \sum_{n=1}^{\infty} c_n\,e_n(x)$. As $N$ grows, $\sum_{n=1}^{N} c_n e_n$ converges to $f$ uniformly on $[a, b]$, and $f$ is the unordered sum of the $c_n e_n$ in $C([a, b], \mathbb{K})$ with the uniform norm. (iii) (Estimate of the remainder) If $\mu \le \min q$ and $N \ge 0$ is an integer, then, with $v_\mu$ as in (3), for every $x \in [a, b]$
   $$
   \begin{aligned}
   &\Bigl| f(x) - \sum_{n=1}^{N} c_n e_n(x) \Bigr| \\
   &\ \le \sum_{n=N+1}^{\infty} |c_n e_n(x)| \\
   &\ \le v_\mu(x)^{1/2} \\
   &\quad \cdot \Bigl( \sum_{n=N+1}^{\infty} (\lambda_n - \mu)^2 |c_n|^2 \Bigr)^{1/2}.
   \end{aligned}
   $$
5. (Expansion of continuous functions) Let $f \in C([a, b], \mathbb{K})$. (i) $Jf = \sum_{n=1}^{\infty} c_n\,Je_n$ in $\mathbf{L}^2([a, b])$. We have $\lVert f \rVert^2 = \sum_{n=1}^{\infty} |c_n|^2$, and $\int_a^b \bigl| f(x) - \sum_{n=1}^{N} c_n e_n(x) \bigr|^2 dx = \sum_{n=N+1}^{\infty} |c_n|^2$ for every integer $N \ge 0$. If $c_n = 0$ for every $n$, then $f = 0$. (ii) If $\sum_{n=1}^{N} c_n e_n$ converges uniformly to some function $g : [a, b] \to \mathbb{K}$, then $g = f$ and $f(a) = f(b) = 0$. Hence, if $f(a) \ne 0$ or $f(b) \ne 0$, these sums do not converge uniformly to any function. For every $N$ the values of this sum at $a$ and $b$ are $0$.
6. (The smallest eigenvalue) If $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$, then $\int_a^b (|f'|^2 + q\,|f|^2) = \langle \mathsf{A}_q f, f \rangle = \sum_{n=1}^{\infty} \lambda_n\,|c_n|^2$. If $m$ is a natural number and $c_n = 0$ for all $n$ with $1 \le n < m$, then $\int_a^b (|f'|^2 + q\,|f|^2) \ge \lambda_m \lVert f \rVert^2$, and for $f$ satisfying this condition equality holds exactly when $f = \alpha e_m$ for some $\alpha \in \mathbb{K}$. For $m = 1$ there is no condition on the $c_n$, so $\lambda_1$ is the minimum of $\lVert f \rVert^{-2} \int_a^b (|f'|^2 + q\,|f|^2)$ over all $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$ with $f \ne 0$, and the $f$ attaining the minimum are the eigenfunctions belonging to $\lambda_1$. The number $\lVert f \rVert^{-2} \int_a^b (|f'|^2 + q\,|f|^2)$ is called the **Rayleigh quotient** of $f$. It is the Rayleigh quotient of a symmetric matrix $A$ with $\langle \mathsf{A}_q f, f \rangle$ in place of $\langle Ax, x \rangle$.
7. (Constant $q$) If $q$ is the constant function with real value $\gamma$, then $\lambda_n = \gamma + \bigl( \frac{n\pi}{b - a} \bigr)^2$ and $e_n(x) = \sqrt{\frac{2}{b - a}}\, \sin\bigl( \frac{n\pi(x - a)}{b - a} \bigr)$.
8. (Sine series) Let $\mathbb{K} = \mathbb{C}$, $[a, b] = [0, \pi]$, $q = 0$ and $f \in C([0, \pi], \mathbb{C})$. If $F_s$ is the $2\pi$-periodic function made from $f$ in the entry on cosine and sine series, which defines the sine series of $f$, then for every natural number $N$ and $x \in [0, \pi]$ we have $\sum_{n=1}^{N} c_n\,e_n(x) = \sum_{n=1}^{N} b_n(F_s) \sin(nx) = s_N(F_s; x)$. That is, in this case the eigenfunction expansion is the sine series of $f$.
:::

## 직관

대칭행렬에는 고유벡터로 된 정규직교 기저가 있고, 벡터를 그 기저로 전개하면 행렬을 곱하는 일이 계수마다 고윳값을 곱하는 일로 바뀝니다. 이 정리는 행렬이 있던 자리에 $\mathsf{A}_q f = -f'' + qf$를 놓습니다. 양 끝에서 $0$이라는 조건 덕분에 $\mathsf{A}_q$는 내적의 한쪽에서 다른 쪽으로 옮길 수 있고, 이것이 대칭행렬의 성질을 대신합니다.

다만 $\mathsf{A}_q$에 스펙트럼 정리를 바로 쓸 수는 없습니다. 고윳값이 한없이 커지므로 $\mathsf{A}_q$는 유계 작용소가 아닙니다. 그래서 거꾸로 푸는 작용소를 봅니다. $q$에서 $\min q$ 이하인 수 $\mu$를 빼면 방정식 $\mathsf{A}_{q - \mu} f = g$는 그린 함수의 적분으로 풀리고, 이 적분은 콤팩트 자기수반작용소입니다. 두 작용소의 고유함수는 같고 고윳값은 $\lambda$와 $(\lambda - \mu)^{-1}$로 짝을 이룹니다. 역수를 취하므로 큰 것과 작은 것의 차례가 뒤집힙니다. 적분 작용소의 고윳값이 큰 것부터 $0$으로 내려가는 동안 $\lambda_n$은 작은 것부터 한없이 올라갑니다. $\mu$는 증명에 쓰는 보조 수이고, 결론의 $\lambda_n$과 $e_n$은 $\mu$를 어떻게 잡아도 같습니다.

급수가 어떤 뜻으로 $f$가 되는지는 $f$에 따라 다릅니다.

- $f$가 연속이기만 하면 (5)의 (i)이 말하는 대로 차의 제곱의 적분이 $0$으로 갑니다. 한 점에서의 값에 대해서는 이것만으로 알 수 없습니다.
- $f$가 양 끝 가운데 한 곳에서라도 $0$이 아니면 고르게 수렴할 수 없습니다. 고유함수가 모두 양 끝에서 $0$이기 때문입니다.
- $f$가 양 끝에서 $0$이고 두 번 연속미분가능하면 고르게 수렴합니다. $f$는 $\mathsf{A}_{q - \mu} f$에 적분 작용소를 쓴 것이고, 그 적분이 항마다 $(\lambda_n - \mu)^{-1}$을 곱해 급수를 빨리 줄어들게 합니다.

고유함수에 상수를 곱해도 고유함수이므로 $e_n$을 정하려면 약속이 필요합니다. 길이를 $1$로 맞추고 왼쪽 끝에서 위로 출발하게 하면 하나로 정해집니다. 고유함수의 $a$에서의 미분계수가 $0$이 아니기 때문에 이 약속이 언제나 통합니다.

(6)은 가장 작은 고윳값을 방정식을 풀지 않고 어림하는 길을 줍니다. 양 끝에서 $0$인 함수를 아무것이나 하나 넣으면 $\lambda_1$ 이상인 수가 나옵니다.

## 증명

:::idea
$\mu \le \min q$인 $\mu$를 잡아 $T = \mathsf{Op}_{G_{q - \mu}}$에 콤팩트 자기수반작용소의 스펙트럼 정리를 쓴다. $\operatorname{Ker} T = \{0\}$은 $C_{\mathrm{Dir}}$의 함수의 상이 모두 $T$의 상에 들고 그 가운데 충분히 많은 것과 직교하는 벡터가 $0$뿐이라는 데서 나온다. $T$의 고유벡터는 연속함수에서 오고, 그린 함수의 항목이 그 함수를 $\mathsf{A}_q$의 고유함수로 바꾼다. 고른 수렴은 $f$가 $J(\mathsf{A}_{q - \mu} f)$에 적분 작용소를 쓴 값이라는 데서 나온다.
:::

:::hint
$\xi \in \mathbf{L}^2([a, b])$이고 $T\xi = 0$이라 하자. $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이면 $Jf = T J(\mathsf{A}_{q - \mu} f)$이다. $\langle \xi, Jf \rangle$를 계산해 보라.
:::

:::hint
$T$의 고윳값은 모두 양수이다. 스펙트럼 정리에서 크기순으로 늘어놓은 고윳값의 절댓값이 같으려면 부호가 달라야 한다는 것을 써라.
:::

:::hint
(4)에서는 $\mathsf{A}_{q - \mu} f$의 계수가 $(\lambda_n - \mu) c_n$임을 먼저 보여라. 적분 작용소를 거치면 $\lambda_n - \mu$가 지워진다.
:::

:::proof
$\mu$를 $\mu \le \min q$인 실수라 하자. 그린 함수 항목의 (3)의 (ii)에 의해 $\mathsf{A}_{q - \mu}$는 디리클레 조건에서 단사이고, $G = G_{q - \mu}$가 정해진다. $T = \mathsf{Op}_G$로 두자.

**$T$의 성질.** 그린 함수 항목의 (6)의 (i)에 의해 $G$는 연속이고 값이 실수이며 $G(x, t) = G(t, x)$이다. 따라서 적분 작용소 항목의 (4)와 (5)의 (i)에 의해 $T$는 [[compact-operator|콤팩트 작용소]]이고 [[self-adjoint-operator|자기수반]]이다.

$f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $g = \mathsf{A}_{q - \mu} f$이면, 그린 함수 항목의 (7)의 (ii)에 의해 모든 $x$에서 $f(x) = \int_a^b G(x, t)\,g(t)\,dt$이다. 적분 작용소 항목의 (1)의 (ii)에 의해
$$
\mathsf{Op}^{C}_G(Jg) = f, \qquad T(Jg) = Jf
$$
이다. 이것을 (가)라 부른다.

$\xi \in \mathbf{L}^2([a, b])$이고 $T\xi = 0$이라 하자. $w(t) = (t - a)(b - t)$이고 $p$가 다항함수이면, $wp$는 다항함수이고 $a$와 $b$에서 값이 $0$이다. $wp$의 실수부와 허수부는 실수 계수의 다항함수여서 [[higher-derivative|고계 도함수]]의 (8)에 의해 무한 번 미분가능하므로 $wp \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이다. $f = wp$에 (가)를 쓰면
$$
\begin{aligned}
\langle \xi, J(wp) \rangle &= \langle \xi, T(Jg) \rangle \\
&= \langle T\xi, Jg \rangle = 0
\end{aligned}
$$
이다. $p$는 아무 다항함수이므로 적분 내적의 완비화의 (6)에 의해 $\xi = 0$이다. 곧 $\operatorname{Ker} T = \{0\}$이다.

**(1).** (i) 그린 함수 항목의 (3)의 (i)에 의해 고윳값은 $\min q$보다 큰 실수이고, (4)의 (ii)에 의해 $E_\lambda$의 [[dimension-over-a-field|차원]]은 $1$ 이하이다. $\lambda$가 고윳값이면 $E_\lambda \ne \{0\}$이므로 차원은 $1$이다.

(ii) $T$의 고윳값 전체의 집합을 $\Lambda$라 하자. $\operatorname{Ker} T = \{0\}$이므로 $0$은 고윳값이 아니고, $\Lambda$는 [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]의 $\Lambda$와 같다. $\kappa \in \Lambda$의 고유공간을 $V_\kappa$로 쓴다.

$\kappa \in \Lambda$이고 $\xi \in V_\kappa$, $\xi \ne 0$이라 하자. $\kappa \ne 0$이므로 적분 작용소 항목의 (6)의 (ii)에 의해 $\xi = Jf$이고 모든 $x$에서 $\int_a^b G(x, t)\,f(t)\,dt = \kappa f(x)$인 연속함수 $f$가 있다. $\xi \ne 0$이므로 $f \ne 0$이고, 그린 함수 항목의 (8)의 (ii)에 의해 $f \in E_\lambda$이다. 여기서 $\lambda = \mu + \kappa^{-1}$이다. 따라서 $\mu + \kappa^{-1}$은 스투름–리우빌 문제의 고윳값이다.

거꾸로 $\lambda$가 고윳값이고 $f \in E_\lambda$, $f \ne 0$이라 하자. (i)에 의해 $\lambda > \min q \ge \mu$이므로 $\kappa = (\lambda - \mu)^{-1}$은 양수이다. 그린 함수 항목의 (8)의 (i)에 의해 모든 $x$에서 $\int_a^b G(x, t)\,f(t)\,dt = \kappa f(x)$이고, 적분 작용소 항목의 (1)의 (ii)에 의해 $T(Jf) = \kappa Jf$이다. $J$는 단사이므로 $Jf \ne 0$이고 $\kappa \in \Lambda$이다.

그러므로 $\kappa$를 $\mu + \kappa^{-1}$로 보내는 사상은 $\Lambda$에서 스투름–리우빌 문제의 고윳값 전체의 집합으로 가는 전단사이고, $\Lambda$의 원소는 모두 양수이며, $\lambda = \mu + \kappa^{-1}$이면
$$
V_\kappa = \{Jf : f \in E_\lambda\}
$$
이다. $J$는 단사인 선형사상이므로 $V_\kappa$는 $1$차원이다. 이 문단의 결론을 (나)라 부른다.

적분 내적의 완비화의 (3)에 의해 $\mathbf{L}^2([a, b])$는 무한차원이다. $\operatorname{Ker} T = \{0\}$이므로 스펙트럼 정리의 (6)의 (v)에 의해 $\Lambda$는 무한집합이다. 스펙트럼 정리의 (5)의 (i)에 의해 $\Lambda$의 원소를 겹치지 않게 모두 늘어놓은 수열 $(\kappa_n)$이 있고, (5)의 (ii)에 의해 $|\kappa_n| \ge |\kappa_{n+1}|$이며 등호이면 $\kappa_{n+1} < 0$이다. $\Lambda$의 원소는 모두 양수이므로 등호일 수 없고
$$
\kappa_1 > \kappa_2 > \cdots > 0
$$
이다. (5)의 (iii)에 의해 $(\kappa_n)$은 $0$으로 수렴한다. $\lambda_n = \mu + \kappa_n^{-1}$로 두면 모든 $n$에서 $\lambda_n < \lambda_{n+1}$이고, (나)에 의해 항 전체의 집합은 고윳값 전체의 집합이다. $M$이 실수이면 $M' > 0$이고 $M' \ge M - \mu$인 실수 $M'$에 대하여 $n \ge N$이면 $\kappa_n < 1/M'$인 $N$이 있고, 이때 $\lambda_n > \mu + M' \ge M$이다.

이런 수열은 하나뿐이다. $(\lambda_n)$이 순증가이고 모든 고윳값을 항으로 가지므로, $\lambda_n$은 그 이하인 고윳값이 정확히 $n$개인 고윳값이다. 이 말은 고윳값 전체의 집합만으로 $\lambda_n$을 정한다. 특히 $(\lambda_n)$은 $\mu$를 어떻게 잡아도 같다.

(iii) $\lambda$가 $\mathbb{K} = \mathbb{R}$일 때의 고윳값이면 그 고유함수는 $\mathbb{K} = \mathbb{C}$일 때의 고유함수이기도 하다. 거꾸로 $\lambda$가 $\mathbb{K} = \mathbb{C}$일 때의 고윳값이면 (i)에 의해 $\lambda$는 실수이고, 그린 함수 항목의 (4)의 (ii)에 의해 값이 모두 실수인 고유함수가 있으므로 $\lambda$는 $\mathbb{K} = \mathbb{R}$일 때의 고윳값이다. 고윳값 전체의 집합이 같으므로 (ii)에 의해 수열도 같다.

**(2).** 그린 함수 항목의 (4)의 (ii)에 의해 $E_{\lambda_n}$에는 $h_n'(a) = 1$인 원소 $h_n$이 정확히 하나 있고 그 값은 모두 실수이다. $E_{\lambda_n}$은 $1$차원이고 $h_n \ne 0$이므로 그 원소는 모두 $\alpha h_n$($\alpha \in \mathbb{K}$) 꼴이다. $\alpha h_n$의 $a$에서의 미분계수는 $\alpha$이고 노름은 $|\alpha|\,\lVert h_n \rVert$이다. 따라서 노름이 $1$이고 $a$에서의 미분계수가 양의 실수인 것은 정확히 $\alpha = \lVert h_n \rVert^{-1}$일 때이다. 곧 $e_n = \lVert h_n \rVert^{-1} h_n$ 하나이고 그 값은 실수이다. $\mathbb{K} = \mathbb{R}$일 때의 $e_n$은 $\mathbb{K} = \mathbb{C}$일 때의 조건도 만족하므로 둘은 같다.

$J$는 내적을 보존하므로 $\lVert Je_n \rVert = 1$이고, (나)에 의해 $Je_n \in V_{\kappa_n}$이다. $V_{\kappa_n}$은 모두 $1$차원이므로 스펙트럼 정리의 (6)의 (v)를 $u_n = Je_n$에 써서 $\{Je_n : n \in \mathbb{N}\}$은 $\mathbf{L}^2([a, b])$의 정규직교 기저이다. $n \ne m$이면 $V_{\kappa_n}$과 $V_{\kappa_m}$은 직교하므로(스펙트럼 정리의 (1)) $\langle e_n, e_m \rangle = \langle Je_n, Je_m \rangle = 0$이고, $\{e_n : n \in \mathbb{N}\}$은 정규직교 집합이다.

아래에서 $S = \{e_n : n \in \mathbb{N}\}$으로 쓴다. $n$을 $e_n$으로 보내는 사상은 $\mathbb{N}$에서 $S$로 가는 전단사이다. 정규직교 집합 항목의 (1)의 (iii)과 (iv)에 의해, $S$ 위나 $\{Je_n\}$ 위의 순서 없는 합은 $n$의 순서로 더한 급수의 합과 같다. 항이 $0$ 이상인 실수이면 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]도 유한할 때 급수의 합과 같다. 앞으로 이것을 따로 적지 않는다.

**(3).** (i) $T$에 대한 말은 위에서 보였다. (나)와 (2)에 의해 $V_{\kappa_n} = \{\alpha Je_n : \alpha \in \mathbb{K}\}$이고 $\kappa_n = (\lambda_n - \mu)^{-1}$이다.

(ii) $v_\mu$가 연속이라는 것은 적분 작용소 항목의 (2)이다. 모든 $x$에서 $\int_a^b G(x, t)\,e_n(t)\,dt = \kappa_n e_n(x)$이므로 적분 작용소 항목의 (7)을 $S$와 $\kappa_n$에 쓸 수 있다. $x \in [a, b]$라 하고 $G_x(t) = G(x, t)$로 두면 (7)의 (i)에 의해 $\kappa_n e_n(x) = \langle Je_n, JG_x \rangle$이다. $\{Je_n\}$은 정규직교 기저이므로 정규직교 기저 항목의 (1)의 (e)에 의해
$$
\begin{aligned}
\sum_{n=1}^{\infty} \kappa_n^2\,e_n(x)^2 &= \lVert JG_x \rVert^2 \\
&= \int_a^b G(x, t)^2\,dt \\
&= v_\mu(x)
\end{aligned}
$$
이다. 둘째 등식은 적분 작용소 항목의 (8)의 (iii)이다.

**(4).** $f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$라 하자.

(i) $\lambda_n$은 실수이므로 그린 함수 항목의 (2)의 (ii)에 의해
$$
\begin{aligned}
\langle \mathsf{A}_q f, e_n \rangle &= \langle f, \mathsf{A}_q e_n \rangle \\
&= \langle f, \lambda_n e_n \rangle = \lambda_n c_n
\end{aligned}
$$
이다. $\langle J(\mathsf{A}_q f), Je_n \rangle = \langle \mathsf{A}_q f, e_n \rangle$이므로 정규직교 기저 항목의 (1)의 (d)와 (e)가 나머지를 준다.

(ii), (iii) $g = \mathsf{A}_{q - \mu} f = \mathsf{A}_q f - \mu f$로 두자. (i)에 의해 $\langle g, e_n \rangle = (\lambda_n - \mu) c_n$이고, 정규직교 기저 항목의 (1)의 (d)와 (e)에 의해 $\sum_{n=1}^{\infty} (\lambda_n - \mu)^2 |c_n|^2 = \lVert g \rVert^2$이고
$$
Jg = \sum_{n=1}^{\infty} (\lambda_n - \mu)\,c_n\,Je_n
$$
이다. 적분 작용소 항목의 (7)의 (iii)을 $\xi = Jg$에 쓰자. $\kappa_n (\lambda_n - \mu) = 1$이므로 $\mathsf{Op}^{C}_G(Jg)$는 고른 노름을 준 $C([a, b], \mathbb{K})$에서 $c_n e_n$의 순서 없는 합이고, (가)에 의해 이것은 $f$이다. 따라서 $\sum_{n=1}^{N} c_n e_n$은 $f$로 고르게 수렴하고, 모든 $x$에서 $f(x)$는 $c_n e_n(x)$의 급수의 합이다.

같은 (7)의 (iii)의 부등식을 유한 부분집합 $\{e_{N+1}, \dots, e_{N+r}\}$에 쓰면, 모든 자연수 $r$에서
$$
\begin{aligned}
&\sum_{n=N+1}^{N+r} |c_n e_n(x)| \le \lVert G_x \rVert \\
&\quad \cdot \Bigl( \sum_{n=N+1}^{N+r} (\lambda_n - \mu)^2 |c_n|^2 \Bigr)^{1/2}
\end{aligned}
$$
이다. $\lVert G_x \rVert = v_\mu(x)^{1/2}$이다. 오른쪽은 $v_\mu(x)^{1/2} \bigl( \sum_{n=N+1}^{\infty} (\lambda_n - \mu)^2 |c_n|^2 \bigr)^{1/2}$ 이하이므로 $|c_n e_n(x)|$의 급수는 수렴하고 (iii)의 둘째 부등식이 성립한다. 첫째 부등식은 $f(x) - \sum_{n=1}^{N} c_n e_n(x) = \sum_{n=N+1}^{\infty} c_n e_n(x)$에서 나온다.

**(5).** (i) $c_n = \langle Jf, Je_n \rangle$이므로 정규직교 기저 항목의 (1)의 (d)와 (e)가 앞의 두 등식을 준다. $J$는 내적을 보존하므로 정규직교 집합 항목의 (3)의 (i)에 의해
$$
\Bigl\lVert f - \sum_{n=1}^{N} c_n e_n \Bigr\rVert^2 = \lVert f \rVert^2 - \sum_{n=1}^{N} |c_n|^2
$$
이고, 이것은 $\sum_{n=N+1}^{\infty} |c_n|^2$이다. 모든 $c_n$이 $0$이면 $\lVert f \rVert = 0$이므로 $f = 0$이다.

(ii) $s_N = \sum_{n=1}^{N} c_n e_n$으로 두자. $e_n \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이므로 $s_N(a) = s_N(b) = 0$이다. $(s_N)$이 $g$로 고르게 수렴한다고 하자. $s_N$은 유계이고 어떤 $N$에서 $s_N - g$가 유계이므로 $g$는 유계이다. 연속함수의 공간은 유계 함수의 공간에서 닫혀 있으므로(유계 함수의 공간 항목의 (4)) $g$는 연속이다. 적분 내적의 완비화의 (1)에 의해 $(Js_N)$은 $Jg$로 수렴하고, (i)에 의해 $Jf$로도 수렴한다. 따라서 $Jg = Jf$이고, $J$는 단사이므로 $g = f$이다. $s_N(a) = s_N(b) = 0$이므로 $f(a) = f(b) = 0$이다.

**(6).** 첫 등호는 그린 함수 항목의 (2)의 (iii)이다. (4)의 (i)과 정규직교 기저 항목의 (2)에 의해
$$
\begin{aligned}
\langle \mathsf{A}_q f, f \rangle &= \langle J(\mathsf{A}_q f), Jf \rangle \\
&= \sum_{n=1}^{\infty} \lambda_n c_n\,\overline{c_n} = \sum_{n=1}^{\infty} \lambda_n |c_n|^2
\end{aligned}
$$
이다. $n < m$이면 $c_n = 0$이라 하자. (5)의 (i)에 의해 $\lVert f \rVert^2 = \sum_{n=1}^{\infty} |c_n|^2$이므로
$$
\begin{aligned}
&\langle \mathsf{A}_q f, f \rangle - \lambda_m \lVert f \rVert^2 \\
&\quad = \sum_{n=1}^{\infty} (\lambda_n - \lambda_m) |c_n|^2
\end{aligned}
$$
이다. $n < m$인 항은 $0$이고 $n = m$인 항도 $0$이며, $n > m$이면 $\lambda_n - \lambda_m > 0$이므로 모든 항이 $0$ 이상이다. 따라서 부등식이 성립하고, 등호는 정확히 $n \ne m$인 모든 $n$에서 $c_n = 0$일 때이다. 이때 (5)의 (i)에 의해 $Jf = c_m Je_m$이고 $f = c_m e_m$이다. 거꾸로 $f = \alpha e_m$이면 $n \ne m$에서 $c_n = 0$이다. $m = 1$이면 $f \ne 0$일 때 $\lVert f \rVert^2 > 0$으로 나누어 마지막 문장을 얻는다.

**(7).** $\ell = b - a$로 두자. $\lambda$가 고윳값이라 하자. (1)의 (i)에 의해 $\lambda > \gamma$이므로 $k = \sqrt{\lambda - \gamma} > 0$이다. $h(x) = k^{-1} \sin(k(x - a))$로 두면 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)에 의해 $h'' = -k^2 h$이고 $\mathsf{A}_q h = \lambda h$, $h(a) = 0$, $h'(a) = 1$이다. $0$이 아닌 $f \in E_\lambda$에 대하여 $f$와 $f'(a) h$는 $\mathsf{A}_{q - \lambda}$에 대한 같은 초깃값 문제의 해이므로, 그린 함수 항목의 (4)의 (i)에 의해 $f = f'(a) h$이다. $f \ne 0$이므로 $f'(a) \ne 0$이고, $f(b) = 0$에서 $\sin(k\ell) = 0$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)와 $k\ell > 0$에 의해 $k\ell = n\pi$인 자연수 $n$이 있고 $\lambda = \gamma + (n\pi/\ell)^2$이다. 거꾸로 $n$이 자연수이고 $k = n\pi/\ell$이면 $h \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$이고 $h \ne 0$이므로 $\gamma + (n\pi/\ell)^2$은 고윳값이다. 이 수들은 $n$에 대하여 순증가하므로 $\lambda_n = \gamma + (n\pi/\ell)^2$이다.

$k = n\pi/\ell$일 때 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\begin{aligned}
&\int_a^b \bigl(\sin(k(x - a))\bigr)^2 dx \\
&= \frac{1}{2} \int_a^b \bigl(1 - \cos(2k(x - a))\bigr)\,dx \\
&= \frac{\ell}{2} - \frac{\sin(2n\pi)}{4k} = \frac{\ell}{2}
\end{aligned}
$$
이다. 따라서 $\sqrt{2/\ell}\,\sin(k(x - a))$는 노름이 $1$이고 $a$에서의 미분계수가 $\sqrt{2/\ell}\,k > 0$인 $E_{\lambda_n}$의 원소, 곧 $e_n$이다.

**(8).** (7)에 의해 $e_n(x) = \sqrt{2/\pi}\,\sin(nx)$이므로
$$
\begin{aligned}
&c_n e_n(x) \\
&= \Bigl( \frac{2}{\pi} \int_0^\pi f(t) \sin(nt)\,dt \Bigr) \sin(nx)
\end{aligned}
$$
이다. 코사인 급수와 사인 급수의 (5)에 의해 괄호 안은 $b_n(F_s)$이고 $\sum_{n=1}^{N} b_n(F_s) \sin(nx) = s_N(F_s; x)$이다. $s_N(F_s; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다.
:::

## 예시와 반례

:::example[고윳값이 $0$이거나 음수인 경우]
$[0, \pi]$에서 $q$가 상수 $\gamma$이면 (7)에 의해 고윳값은 $\gamma + n^2$입니다.

- $\gamma = -1$이면 $0, 3, 8, 15, \dots$입니다. $\sin x$는 $-f'' - f = 0$을 만족하고 양 끝에서 $0$이므로 고윳값 $0$에 속하는 고유함수입니다. 이때 $\mathsf{A}_{-1}$은 디리클레 조건에서 단사가 아닙니다.
- $\gamma = -5$이면 $-4, -1, 4, 11, \dots$입니다. 음수인 고윳값이 두 개 있습니다.

두 경우 모두 고윳값은 $\min q = \gamma$보다 큽니다. $\mu = \gamma$로 두면 $\lambda_n - \mu = n^2$이므로 (3)의 적분 작용소의 고윳값은 $1/n^2$이고 모두 양수입니다. 음수인 고윳값이 있을 때에도 그것은 유한 개입니다. (1)의 (ii)에서 $M = 0$으로 두면 어느 번호부터는 $\lambda_n > 0$이기 때문입니다.
:::

:::example[$x(1 - x)$의 전개]
$[0, 1]$에서 $q = 0$이라 합시다. (7)에 의해 $\lambda_n = n^2 \pi^2$이고 $e_n(x) = \sqrt{2}\,\sin(n\pi x)$입니다. $f(x) = x(1 - x)$는 $C_{\mathrm{Dir}}([0, 1], \mathbb{K})$의 원소이고 $\mathsf{A}_0 f = 2$입니다. 상수함수 $2$의 계수는
$$
\begin{aligned}
&\int_0^1 2\sqrt{2}\,\sin(n\pi x)\,dx \\
&\quad = \frac{2\sqrt{2}\,(1 - (-1)^n)}{n\pi}
\end{aligned}
$$
입니다. (4)의 (i)에 의해 이것이 $n^2\pi^2 c_n$이므로 적분을 새로 하지 않고도 $c_n = 2\sqrt{2}\,(1 - (-1)^n)/(n^3\pi^3)$을 얻습니다. $n$이 짝수이면 $0$이고, $n$이 홀수이면 $4\sqrt{2}/(n^3\pi^3)$입니다. (4)의 (ii)에 의해 모든 $x \in [0, 1]$에서
$$
\begin{aligned}
&x(1 - x) \\
&= \sum_{j=1}^{\infty} \frac{8 \sin((2j - 1)\pi x)}{(2j - 1)^3 \pi^3}
\end{aligned}
$$
이고, 수렴은 $[0, 1]$에서 고릅니다.
:::

:::example[그린 함수의 제곱의 적분으로 구하는 급수의 합]
$[0, 1]$에서 $q = 0$, $\mu = 0$으로 두면 $G_0(x, t) = \min\{x, t\}\,(1 - \max\{x, t\})$입니다. $x$를 고정하면
$$
\begin{aligned}
&\int_0^1 G_0(x, t)^2\,dt \\
&= (1 - x)^2 \int_0^x t^2\,dt \\
&\quad + x^2 \int_x^1 (1 - t)^2\,dt \\
&= \tfrac{1}{3} x^2 (1 - x)^2
\end{aligned}
$$
이고, 이것을 $[0, 1]$에서 적분하면 $\frac{1}{3}\bigl(\frac{1}{3} - \frac{1}{2} + \frac{1}{5}\bigr) = \frac{1}{90}$입니다. $\lambda_n = n^2\pi^2$이므로 (3)의 (ii)는
$$
\sum_{n=1}^{\infty} \frac{1}{n^4 \pi^4} = \frac{1}{90}
$$
입니다. 곧 $1/n^4$의 급수의 합은 $\pi^4/90$이고, [[parseval-examples|파스발 정리(푸리에 급수)의 예]]의 (4)와 같은 값입니다.
:::

:::counterexample[양 끝에서 $0$이 아닌 연속함수]
$[0, \pi]$에서 $q = 0$이라 하고 $f$를 값이 $1$인 상수함수라 합시다. (5)의 (i)에 의해 $\int_0^\pi |1 - \sum_{n=1}^{N} c_n e_n(x)|^2\,dx$는 $0$으로 갑니다. 그러나 $c_n e_n(0) = 0$이므로 $x = 0$에서 급수의 합은 $0$이고 $f(0) = 1$이 아닙니다. 모든 $N$에서 $f$와 부분합의 차의 고른 노름은 $1$ 이상이므로 고르게 수렴하지 않습니다. 이 $f$는 무한 번 미분가능합니다. (4)에서 디리클레 조건을 빼면 $f$가 아무리 여러 번 미분가능해도 (4)의 (ii)가 성립하지 않을 수 있습니다.
:::

:::counterexample[두 번 미분가능하지 않아도 고르게 전개되는 함수]
$[0, 1]$에서 $q = 0$이라 하고 $f(x) = \min\{x, 1 - x\}$라 합시다. $f$는 연속이고 양 끝에서 $0$이지만 $\frac{1}{2}$에서 미분가능하지 않으므로 $C_{\mathrm{Dir}}([0, 1], \mathbb{K})$의 원소가 아닙니다. 구간을 $\frac{1}{2}$에서 나누어 부분적분하면
$$
c_n = \frac{2\sqrt{2}\,\sin(n\pi/2)}{n^2\pi^2}
$$
이고 $|c_n e_n(x)| \le 4/(n^2\pi^2)$입니다. $1/n^2$의 급수는 수렴하므로([[p-series|p-급수]]) [[weierstrass-m-test|바이어슈트라스 M 판정법]]의 (2)에 의해 $\sum_{n=1}^{N} c_n e_n$은 고르게 수렴하고, (5)의 (ii)에 의해 그 극한은 $f$입니다. $f \in C_{\mathrm{Dir}}$라는 것은 고른 수렴의 충분조건이고 필요조건이 아닙니다.
:::

## 확인 질문

:::check[$[0, 1]$에서 $q(x) = x$일 때 가장 작은 고윳값 $\lambda_1$은 어느 범위에 있습니까?]
$f(x) = x(1 - x)$를 (6)에 넣으면 위쪽 어림이 나옵니다.
$$
\begin{aligned}
&\int_0^1 (1 - 2x)^2\,dx = \tfrac{1}{3}, \\
&\int_0^1 x \cdot x^2(1 - x)^2\,dx = \tfrac{1}{60}, \\
&\lVert f \rVert^2 = \tfrac{1}{30}
\end{aligned}
$$
이므로 $\lambda_1 \le 30\,\bigl(\frac{1}{3} + \frac{1}{60}\bigr) = 10.5$입니다. 아래쪽은 $q \ge 0$에서 나옵니다. 모든 $f \in C_{\mathrm{Dir}}([0, 1], \mathbb{K})$에서 $\int_0^1 (|f'|^2 + x|f|^2) \ge \int_0^1 |f'|^2$이고, $q = 0$인 경우의 (6)과 (7)에 의해 오른쪽은 $\pi^2 \lVert f \rVert^2$ 이상입니다. 따라서 $\pi^2 \le \lambda_1 \le 10.5$입니다.
:::

:::check[$f \in C_{\mathrm{Dir}}([a, b], \mathbb{K})$일 때, $f$의 전개의 항마다 $\lambda_n$을 곱한 급수도 $\mathsf{A}_q f$로 고르게 수렴합니까?]
그렇지 않을 수 있습니다. (4)의 (i)은 이 급수가 $\mathbf{L}^2([a, b])$에서 $J(\mathsf{A}_q f)$로 수렴한다고만 말합니다. $\mathsf{A}_q f$는 연속함수이지만 양 끝에서 $0$이라는 보장이 없습니다. 예시 '$x(1 - x)$의 전개'에서 $\mathsf{A}_0 f$는 값이 $2$인 상수함수입니다. $\lambda_n c_n$은 이 상수함수의 계수이고 이 함수는 양 끝에서 $0$이 아니므로, (5)의 (ii)에 의해 이 급수는 고르게 수렴하지 않습니다.
:::

:::check[$q$에 실수 $d$를 더하면 $\lambda_n$과 $e_n$은 어떻게 바뀝니까?]
$\lambda_n$은 $\lambda_n + d$가 되고 $e_n$은 그대로입니다. $\mathsf{A}_{q + d} f = \mathsf{A}_q f + d f$이므로 $\mathsf{A}_q f = \lambda f$와 $\mathsf{A}_{q + d} f = (\lambda + d) f$는 같은 말이고, 두 문제의 고유함수가 같습니다. $d$를 더해도 고윳값의 차례는 바뀌지 않습니다. 예를 들어 $d = -\min q$로 두면 고윳값이 모두 양수가 되지만 고유함수 전개는 그대로입니다.
:::
