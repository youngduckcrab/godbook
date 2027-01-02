---
title: 유한 에너지 해의 매끄러움
title_en: Interior Smoothness of Finite Energy Solutions
aliases: [파동방정식의 해의 안쪽 매끄러움, 고유함수의 어림, 계수로 읽는 매끄러움, interior regularity for the wave equation, growth of eigenfunctions]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35B65", "35P10"]
level: grad
summary: "유계 열린집합의 고유함수는 안쪽에서 고윳값의 거듭제곱으로 눌리고, 초깃값의 계수가 그보다 빨리 작아지면 유한 에너지 해는 안쪽에서 매끄러운 함수가 주며 방정식을 점마다 만족한다. 시험함수로 준 초깃값에서는 해가 무한 번 미분가능하고, 꺾인 처음 모양의 꺾인 점은 시간이 흘러도 남는다."
requires: [finite-energy-solutions-of-the-wave-equation, smoothness-of-eigenfunctions, dirichlet-eigenvalues-of-a-bounded-open-set, min-max-and-domain-monotonicity, k-times-continuously-differentiable, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, sobolev-space-h1-zero, change-of-variables-on-open-sets, termwise-partial-differentiation-of-series, integral-on-an-open-set, p-series, orthonormal-basis-of-a-hilbert-space, vibrating-string, sobolev-functions-on-an-interval, wave-equation-examples, bessel-function]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Dirichlet Laplacian, 고유함수의 정칙성에 관한 문단 (p.34)"
    checked: original
    note: "디리클레 고유함수가 안쪽에서 매끄럽다는 것을 타원형 정칙성 이론을 인용하여 적는다. 이 항목은 안쪽의 편도함수의 크기를 고윳값의 거듭제곱으로 어림하고 그것으로 파동방정식의 급수를 미분한다. 진술과 증명은 이 사이트에서 썼다."
  - ref: zuazua-exact-controllability-wave-equation
    loc: "5.2절 The Initial Value Problem, Theorem 5.1 의 iii), 식 (5.12) (p.71)"
    checked: original
    note: "출처는 경계가 C² 인 영역에서 초깃값이 더 좋은 공간에 들면 해도 그에 맞는 공간에 든다고 적는다. 이 항목은 경계에 관한 가정 없이 영역의 안쪽에서 점마다의 미분가능성을 계수의 조건으로 준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$, $\Omega$, $(\lambda_k)$, $(e_k)$, $\omega_k = c\sqrt{\lambda_k}$와 유한 에너지 해는 [[finite-energy-solutions-of-the-wave-equation|유한 에너지 해]]의 것이고 $h = 0$, $I = \mathbb{R}$이다. 곧 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고, 그 경계에 관한 가정은 없다. $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이고, $\mathcal{R}^2(\Omega)$와 $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. $U_k \in \mathcal{R}^2(\Omega)$는 $e_k = J_\Omega U_k$인 매끄러운 함수로, [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (2)의 (ii)에 의해 정확히 하나 있다.

**해를 주는 함수.** $u$가 유한 에너지 해일 때, 연속함수 $U : \Omega \times \mathbb{R} \to \mathbb{R}$가 **$u$를 준다**는 것은 모든 실수 $t$에서 $U(\cdot, t) \in \mathcal{R}^2(\Omega)$이고 $u(t) = J_\Omega(U(\cdot, t))$라는 뜻이다. [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)에 의해 그런 $U$는 많아야 하나이다.

$f \in \mathbf{H}^1_0(\Omega)$, $g \in \mathbf{L}^2(\Omega)$이고 $a_k = \langle f, e_k \rangle$, $b_k = \langle g, e_k \rangle$라 하며, $u$는 초깃값이 $(f, g)$인 유한 에너지 해이다. 다음이 성립한다.

1. (**고유함수의 안쪽 어림**) $d > 0$, $r \ge 0$이고 $j_1, \dots, j_r \in \{1, \dots, n\}$이라 하자. $n$, $d$와 $j_1, \dots, j_r$만으로 정해지는 실수 $C$가 있어, $B(x, d) \subseteq \Omega$인 모든 $x$와 모든 자연수 $k$에서
   $$
   \begin{aligned}
   &|\partial_{j_1}\cdots\partial_{j_r}U_k(x)| \\
   &\quad \le C\,(1 + \lambda_k)^{r/2 + n/4}
   \end{aligned}
   $$
   이다.
2. (**시험함수로 준 초깃값**) $f = J_\Omega\varphi$, $g = J_\Omega\psi$이고 $\varphi, \psi \in C_c^\infty(\Omega)$이면, $u$를 주는 매끄러운 함수 $U : \Omega \times \mathbb{R} \to \mathbb{R}$가 있다. $\Omega \times \mathbb{R}$의 모든 점에서 $\partial_t\partial_tU = c^2\operatorname{lap}U$이고, $\Omega$에서 $U(x, 0) = \varphi(x)$, $\partial_tU(x, 0) = \psi(x)$이다.
3. (**유한한 매끄러움**) $m$이 $0$ 이상인 정수이고
   $$
   \sum_{k=1}^{\infty}(1 + \lambda_k)^{n+m}\bigl(\lambda_ka_k^2 + b_k^2\bigr) < \infty
   $$
   라 하자. 그러면 $u$를 주는 $m$번 연속미분가능한 함수 $U : \Omega \times \mathbb{R} \to \mathbb{R}$가 있고, $U$와 그 $m$계 이하의 편도함수는 급수
   $$
   \begin{aligned}
   &U(x, t) = \sum_{k=1}^{\infty}\Bigl(a_k\cos(\omega_kt) \\
   &\qquad + \frac{b_k}{\omega_k}\sin(\omega_kt)\Bigr)U_k(x)
   \end{aligned}
   $$
   를 항별로 편미분한 것이다. $m \ge 2$이면 $\Omega \times \mathbb{R}$의 모든 점에서 $\partial_t\partial_tU = c^2\operatorname{lap}U$이다.
4. (모든 시각에서 유계) (3)의 가정 아래에서, $d > 0$이고 $K = \{x \in \Omega : B(x, d) \subseteq \Omega\}$라 하면 $U$와 그 $m$계 이하의 편도함수는 $K \times \mathbb{R}$에서 유계이다. 이 정리는 $d$가 $0$으로 갈 때, 곧 경계 가까이에서의 크기에 대해서는 아무것도 말하지 않는다.
5. (**꺾인 점은 남는다**) $n = 1$, $\Omega = (0, \ell)$이고 $f$는 $\min\{x, \ell - x\}$가 주는 원소, $g = 0$이라 하자. $0 \le ct \le \frac{\ell}{2}$인 $t$에서 $u(t)$는
   $$
   \min\bigl\{x,\ \ell - x,\ \tfrac{\ell}{2} - ct\bigr\}
   $$
   가 주는 원소이다. $0 < ct < \frac{\ell}{2}$이면 이 함수는 두 점 $x = \frac{\ell}{2} \pm ct$에서 미분가능하지 않고, $u(t)$를 주는 미분가능한 함수는 없다.
:::

:::english
Let $c$, $\Omega$, $(\lambda_k)$, $(e_k)$, $\omega_k = c\sqrt{\lambda_k}$ and finite energy solutions be as in the theorem on finite energy solutions, with $h = 0$ and $I = \mathbb{R}$: $\Omega$ is a non-empty bounded open subset of $\mathbb{R}^n$ and nothing is assumed about its boundary. Let $U_k \in \mathcal{R}^2(\Omega)$ be the smooth function with $e_k = J_\Omega U_k$; by the theorem on smoothness of eigenfunctions there is exactly one.

**The function giving a solution.** If $u$ is a finite energy solution, a continuous $U : \Omega \times \mathbb{R} \to \mathbb{R}$ **gives $u$** when $U(\cdot, t) \in \mathcal{R}^2(\Omega)$ and $u(t) = J_\Omega(U(\cdot, t))$ for every real $t$. There is at most one such $U$.

Let $f \in \mathbf{H}^1_0(\Omega)$, $g \in \mathbf{L}^2(\Omega)$, $a_k = \langle f, e_k \rangle$, $b_k = \langle g, e_k \rangle$, and let $u$ be the finite energy solution with initial value $(f, g)$.

1. (**Interior estimate for eigenfunctions**) Let $d > 0$, $r \ge 0$ and $j_1, \dots, j_r \in \{1, \dots, n\}$. There is a real $C$ determined by $n$, $d$ and $j_1, \dots, j_r$ alone such that, for every $x$ with $B(x, d) \subseteq \Omega$ and every natural number $k$,
   $$
   \begin{aligned}
   &|\partial_{j_1}\cdots\partial_{j_r}U_k(x)| \\
   &\quad \le C\,(1 + \lambda_k)^{r/2 + n/4}.
   \end{aligned}
   $$
2. (**Initial values given by test functions**) If $f = J_\Omega\varphi$ and $g = J_\Omega\psi$ with $\varphi, \psi \in C_c^\infty(\Omega)$, there is a smooth $U : \Omega \times \mathbb{R} \to \mathbb{R}$ giving $u$. At every point of $\Omega \times \mathbb{R}$ we have $\partial_t\partial_tU = c^2\operatorname{lap}U$, and on $\Omega$ we have $U(x, 0) = \varphi(x)$ and $\partial_tU(x, 0) = \psi(x)$.
3. (**Finite smoothness**) Let $m \ge 0$ be an integer and
   $$
   \sum_{k=1}^{\infty}(1 + \lambda_k)^{n+m}\bigl(\lambda_ka_k^2 + b_k^2\bigr) < \infty.
   $$
   Then there is an $m$ times continuously differentiable $U : \Omega \times \mathbb{R} \to \mathbb{R}$ giving $u$, and $U$ and its partial derivatives of order at most $m$ are obtained by differentiating the series
   $$
   \begin{aligned}
   &U(x, t) = \sum_{k=1}^{\infty}\Bigl(a_k\cos(\omega_kt) \\
   &\qquad + \frac{b_k}{\omega_k}\sin(\omega_kt)\Bigr)U_k(x)
   \end{aligned}
   $$
   term by term. If $m \ge 2$, then $\partial_t\partial_tU = c^2\operatorname{lap}U$ at every point of $\Omega \times \mathbb{R}$.
4. (Boundedness for all times) Under the hypothesis of (3), if $d > 0$ and $K = \{x \in \Omega : B(x, d) \subseteq \Omega\}$, then $U$ and its partial derivatives of order at most $m$ are bounded on $K \times \mathbb{R}$. The theorem says nothing about their size as $d$ tends to $0$, that is, near the boundary.
5. (**Corners persist**) Let $n = 1$, $\Omega = (0, \ell)$, let $f$ be the element given by $\min\{x, \ell - x\}$, and $g = 0$. For $0 \le ct \le \frac{\ell}{2}$, $u(t)$ is the element given by
   $$
   \min\bigl\{x,\ \ell - x,\ \tfrac{\ell}{2} - ct\bigr\}.
   $$
   If $0 < ct < \frac{\ell}{2}$, this function is not differentiable at the two points $x = \frac{\ell}{2} \pm ct$, and no differentiable function gives $u(t)$.
:::

## 직관

유한 에너지 해는 시각마다 $\mathbf{H}^1_0(\Omega)$의 원소일 뿐이어서 이계도함수를 바로 말할 수 없고, 공간의 차원이 $2$ 이상이면 한 점에서의 값도 바로 말할 수 없습니다. 언제 보통의 함수로 돌아올 수 있는지를 초깃값의 계수로 읽는 것이 이 정리입니다.

급수를 미분하면 두 가지가 커집니다. 시각으로 미분할 때마다 $\omega_k$, 곧 $\lambda_k^{1/2}$의 상수배가 곱해집니다. 공간으로 미분할 때에도 고유함수는 파장이 $\lambda_k^{-1/2}$쯤인 물결이어서 $\lambda_k^{1/2}$쯤이 곱해집니다. 여기에 고유함수 자체의 봉우리가 높을 수 있으므로 $\lambda_k^{n/4}$쯤을 넉넉히 더 잡습니다. (1)은 고유함수를 그 파장에 맞추어 늘이면 고윳값이 $1$ 이하인 함수가 된다는 것으로 이것을 증명합니다.

계수가 이 세 가지를 이길 만큼 빨리 작아지면 급수를 마음껏 미분할 수 있습니다. 파동방정식의 해의 계수는 크기가 시간에 따라 줄지 않으므로, 계수의 조건은 초깃값에서 와야 합니다. 열방정식처럼 시간이 흘러 저절로 좋아지지 않는다는 것이 (5)에서 보입니다.

## 증명

:::idea
고유함수 $U_k$를 $x$ 둘레에서 $(1 + \lambda_k)^{-1/2}$배의 눈금으로 보면 고윳값이 $1$ 이하가 되어, 고윳값에 고른 안쪽 어림을 쓸 수 있습니다. 그다음은 코시–슈바르츠 부등식과 $\lambda_k$가 $k^{2/n}$의 양의 상수배 이상이라는 것으로 급수를 지배합니다. 시험함수의 계수는 라플라시안을 되풀이해 넘기면 $\lambda_k$의 어느 거듭제곱보다도 빨리 작아집니다.
:::

:::hint
$V(y) = U_k(x + sy)$이면 $-\operatorname{lap}V = s^2\lambda_kV$입니다. $s^2\lambda_k \le 1$이 되게 $s$를 고르십시오.
:::

:::hint
$\sum_k(1 + \lambda_k)^{-n/2 - 1}$은 수렴합니다. 이것과 가정의 급수를 코시–슈바르츠 부등식으로 묶으십시오.
:::

:::proof
$y_k(t) = a_k\cos(\omega_kt) + \omega_k^{-1}b_k\sin(\omega_kt)$로 쓴다.

**1의 증명.** $x$와 $k$를 정하고 $s = (1 + \lambda_k)^{-1/2}$으로 두자. $0 < s < 1$이므로 $B(x, sd) \subseteq \Omega$이고, $V(y) = U_k(x + sy)$로 매끄러운 함수 $V : B(0, d) \to \mathbb{R}$가 정해진다. $-\operatorname{lap}U_k = \lambda_kU_k$이므로 $B(0, d)$에서 $-\operatorname{lap}V = \mu V$이고 $\mu = s^2\lambda_k$는 $0 \le \mu \le 1$을 만족한다. [[change-of-variables-on-open-sets|열린집합에서의 변수변환]]에 의해
$$
\begin{aligned}
&\int_{B(0, d)} V^2 = s^{-n}\int_{B(x, sd)} U_k^2 \\
&\quad \le s^{-n}\lVert e_k \rVert^2 = s^{-n}
\end{aligned}
$$
이므로 $V \in \mathcal{R}^2(B(0, d))$이다. 고유함수의 매끄러움의 (1)의 마지막 문장에 의해 $V$는 그 항목의 (3)의 가정을 $\Lambda = 1$, 열린집합 $B(0, d)$와 점 $0$에서 만족한다. 따라서 $n$, $d$와 $j_1, \dots, j_r$만으로 정해지는 $C$가 있어
$$
|\partial_{j_1}\cdots\partial_{j_r}V(0)| \le C\,s^{-n/2}
$$
이다. 왼쪽은 $s^r|\partial_{j_1}\cdots\partial_{j_r}U_k(x)|$이므로 $s^{-1} = (1 + \lambda_k)^{1/2}$을 넣으면 된다.

**3의 증명.** $P_k = (\lambda_ka_k^2 + b_k^2)^{1/2}$으로 둔다. 모든 $k$에서 $\lambda_k \ge \lambda_1 > 0$이므로 $\lambda_k \ge \frac{\lambda_1}{1 + \lambda_1}(1 + \lambda_k)$이고, 따라서 $c$와 $\lambda_1$만으로 정해지는 실수 $C_1$이 있어
$$
\begin{aligned}
&|a_k| + \frac{|b_k|}{\omega_k} \\
&\quad \le C_1(1 + \lambda_k)^{-1/2}P_k
\end{aligned}
\qquad (\ast)
$$
이다. $d > 0$이라 하고 $B(x, d) \subseteq \Omega$라 하자. $i \ge 0$, $r \ge 0$이고 $i + r \le m$일 때, $t$로 $i$번, 공간 변수 $j_1, \dots, j_r$로 편미분한 $y_k(t)U_k(x)$의 절댓값은 (1)과 $(\ast)$에 의해
$$
\begin{aligned}
&\omega_k^i\Bigl(|a_k| + \frac{|b_k|}{\omega_k}\Bigr) \\
&\qquad \cdot C(1 + \lambda_k)^{r/2 + n/4} \\
&\quad \le C_2(1 + \lambda_k)^{m/2 + n/4 - 1/2}P_k
\end{aligned}
\ \ (\ast\ast)
$$
이하이다. $C_2$는 $k$, $t$, $x$에 따르지 않는다. 오른쪽을
$$
\begin{aligned}
&(1 + \lambda_k)^{-(n/4 + 1/2)} \\
&\quad \cdot (1 + \lambda_k)^{(n + m)/2}P_k
\end{aligned}
$$
로 나누어 쓰면 코시–슈바르츠 부등식에 의해 그 합은
$$
\begin{aligned}
&C_2\Bigl(\sum_k(1 + \lambda_k)^{-n/2 - 1}\Bigr)^{1/2} \\
&\quad \cdot \Bigl(\sum_k(1 + \lambda_k)^{n + m}P_k^2\Bigr)^{1/2}
\end{aligned}
$$
이하이다. [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (5)에 의해 $\lambda_k \ge c_0k^{2/n}$인 $c_0 > 0$이 있으므로 첫 급수의 항은 $c_0^{-n/2 - 1}k^{-1 - 2/n}$ 이하이고, [[p-series|p-급수]]의 (1)에 의해 수렴한다. 둘째 급수는 가정에 의해 수렴한다.

$\Omega$의 점마다 그 점을 가운데로 하는 공과 $d > 0$이 있어 공의 모든 점 $x$에서 $B(x, d) \subseteq \Omega$이다. 그러므로 $m$계 이하의 편도함수마다 항의 열이 $\Omega \times \mathbb{R}$에서 국소적으로 지배되고, [[termwise-partial-differentiation-of-series|함수항 급수의 항별 편미분]]의 (5)에 의해 진술의 급수가 정하는 $U$는 $m$번 연속미분가능하며 항별로 편미분된다. $m \ge 2$이면 항 $y_k(t)U_k(x)$마다 $\partial_t\partial_t = -\omega_k^2 = -c^2\lambda_k$배이고 $c^2\operatorname{lap}$도 $-c^2\lambda_k$배이므로 $U$가 방정식을 만족한다.

$U$가 $u$를 준다는 것을 보인다. $t$를 고정하고 $S_N = \sum_{k \le N}y_k(t)U_k$라 하자. $S_N \in \mathcal{R}^2(\Omega)$이고 $J_\Omega S_N$은 $u(t)$의 부분합이므로 $\mathbf{L}^2(\Omega)$에서 $u(t)$로 수렴한다. $K' \subseteq \Omega$가 콤팩트이면 모든 $x \in K'$에서 $B(x, d) \subseteq \Omega$인 $d > 0$이 있으므로 $(\ast\ast)$에 의해 $S_N$은 $K'$ 위에서 $U(\cdot, t)$로 고르게 수렴한다. 그러므로 $\Omega$에 포함되는 콤팩트인 조르당 가측 집합 $K'$마다
$$
\begin{aligned}
&\int_{K'}U(\cdot, t)^2 = \lim_{N \to \infty}\int_{K'}S_N^2 \\
&\quad \le \lim_{N \to \infty}\lVert J_\Omega S_N \rVert^2 = \lVert u(t) \rVert^2
\end{aligned}
$$
이고, [[integral-on-an-open-set|열린집합 위의 적분]]의 정의에 의해 $U(\cdot, t) \in \mathcal{R}^2(\Omega)$이다. 또 $\eta \in C_c(\Omega)$이면
$$
\begin{aligned}
&\langle u(t), J_\Omega\eta \rangle = \lim_{N \to \infty}\int_\Omega S_N\eta \\
&\quad = \int_\Omega U(\cdot, t)\eta
\end{aligned}
$$
이므로 열린집합의 𝐋² 공간의 (1)에 의해 $u(t) = J_\Omega(U(\cdot, t))$이다.

**2의 증명.** $\eta \in C_c^\infty(\Omega)$이면 모든 $k$에서
$$
\lambda_k\langle J_\Omega\eta, e_k \rangle = -\langle J_\Omega(\operatorname{lap}\eta), e_k \rangle
$$
이다. $e_k$는 고유함수의 매끄러움의 (2)의 (i)에 의해 그 항목의 (1)의 가정을 만족하고, 그 가정이 이 등식이다. $\operatorname{lap}\eta$도 $C_c^\infty(\Omega)$의 원소이므로 되풀이하면 자연수 $q$마다 $\lambda_k^q|\langle J_\Omega\eta, e_k \rangle| \le \lVert J_\Omega(\operatorname{lap}^q\eta) \rVert$이다. 따라서 $\lambda_k \ge \frac{\lambda_1}{1 + \lambda_1}(1 + \lambda_k)$를 쓰면 $k$에 따르지 않는 $C_q$가 있어
$$
|a_k| + |b_k| \le C_q(1 + \lambda_k)^{-q}
$$
이다. $m$이 $0$ 이상인 정수이면 $2q \ge (n + m + 1) + (\frac{n}{2} + 1)$인 $q$를 골라
$$
\begin{aligned}
&(1 + \lambda_k)^{n + m}(\lambda_ka_k^2 + b_k^2) \\
&\quad \le C_q^2(1 + \lambda_k)^{n + m + 1 - 2q} \\
&\quad \le C_q^2(1 + \lambda_k)^{-n/2 - 1}
\end{aligned}
$$
을 얻는다. 오른쪽의 합은 수렴하므로 (3)의 가정이 모든 $m$에서 성립하고, $u$를 주는 함수는 하나뿐이므로 (3)의 $U$는 $m$에 따르지 않으며 매끄럽다. $U(\cdot, 0)$은 연속이고 $f = J_\Omega\varphi$를 주므로 $\varphi$와 같다. $\partial_tU(\cdot, 0) = \sum_kb_kU_k$는 (3)을 초깃값이 $(J_\Omega\psi, 0)$인 해에 쓴 함수의 $t = 0$에서의 값이므로, 같은 까닭으로 $\psi$와 같다. $\psi \in C_c^\infty(\Omega)$이므로 $J_\Omega\psi \in \mathbf{H}^1_0(\Omega)$이고([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]) 이렇게 써도 된다.

**4의 증명.** $K$의 점에서는 $(\ast\ast)$의 어림이 같은 $d$로 성립하고 $t$에 따르지 않는다. 그 합이 구하는 상한이다.

**5의 증명.** $\min\{x, \ell - x\}$는 $[0, \ell]$에서 연속이고 양 끝에서 $0$이며, $0$에서 시작하여 값이 $1$과 $-1$인 함수를 적분한 것이므로 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (3)에 의해 $\mathbf{H}^1(\Omega)$의 원소를 준다. 유한 에너지 해의 항목의 (5)에 의해 $u(t)$는 $\frac{1}{2}(\widetilde{f}(x + ct) + \widetilde{f}(x - ct))$가 주는 원소이다. 여기서 $\widetilde{f}$는 [[vibrating-string|홀인 2ℓ-주기 연장]]이고, $-\frac{\ell}{2} \le y \le \frac{\ell}{2}$에서 $\widetilde{f}(y) = y$, $\frac{\ell}{2} \le y \le \frac{3\ell}{2}$에서 $\widetilde{f}(y) = \ell - y$이다. $0 \le ct \le \frac{\ell}{2}$, $0 \le x \le \frac{\ell}{2}$라 하자. $x - ct$는 첫 구간에 든다. $x + ct \le \frac{\ell}{2}$이면 값은 $x$이고, $x + ct \ge \frac{\ell}{2}$이면
$$
\begin{aligned}
&\frac{1}{2}\bigl((\ell - x - ct) + (x - ct)\bigr) \\
&\quad = \frac{\ell}{2} - ct
\end{aligned}
$$
이다. 곧 값은 $\min\{x, \frac{\ell}{2} - ct\}$이다. $\widetilde{f}(\ell - y) = \widetilde{f}(y)$이므로 값은 $x$를 $\ell - x$로 바꾸어도 같고, 진술의 식을 얻는다.

$0 < ct < \frac{\ell}{2}$이면 이 함수의 $x = \frac{\ell}{2} - ct$에서의 왼쪽 미분계수는 $1$, 오른쪽 미분계수는 $0$이고, $x = \frac{\ell}{2} + ct$에서는 $0$과 $-1$이다. $u(t)$를 주는 미분가능한 함수가 있다면 그것은 연속이므로 열린집합의 𝐋² 공간의 (2)의 (iii)에 의해 이 함수와 같다. 이것은 모순이다.
:::

## 예시와 반례

:::example[사차다항식과 포물선을 계수로 견주기]
$\Omega = (0, \pi)$, $g = 0$이라 합시다. $n = 1$이고 $\lambda_k = k^2$입니다. 처음 모양이 $x^4 - 2\pi x^3 + \pi^3x$이면 $a_k$의 크기는 홀수 $k$에서 $k^{-5}$의 상수배이고 짝수 $k$에서 $0$입니다. $m = 2$일 때 (3)의 급수의 항은 $(1 + k^2)^3k^2k^{-10}$의 상수배이고 이것은 $k^{-2}$쯤이므로 수렴합니다. 처음 모양이 $x(\pi - x)$이면 $a_k$가 $k^{-3}$의 상수배이고 항은 $k^2$쯤이 되어 발산합니다. [[wave-equation-examples|파동방정식의 예]]에서 앞의 것에는 고전적 해가 있고 뒤의 것에는 없었던 것과 맞습니다.
:::

:::example[정사각형 안의 봉우리]
$\Omega = (0, 1) \times (0, 1)$이고 처음 모양이 가운데의 작은 원판 밖에서 $0$인 매끄러운 봉우리, 처음 속도가 $0$이라 합시다. (2)에 의해 해는 정사각형 안에서 모든 시각에 매끄러운 함수입니다. 파동이 변과 모서리에서 되돌아온 뒤에도 그렇습니다. 모서리가 있다는 것은 증명 어디에서도 쓰이지 않았습니다.
:::

:::counterexample[안으로 꺾인 모서리]
(1)의 상수는 $d$가 작아지면 커질 수 있습니다. 반지름이 $1$이고 각이 $\frac{3\pi}{2}$인 평면의 부채꼴에서, 극좌표로 쓴 $\operatorname{J}_{2/3}(\rho r)\sin(\frac{2\theta}{3})$은 고유함수입니다. $\operatorname{J}_{2/3}$은 [[bessel-function|베셀 함수]]이고 $\rho$는 그 양의 영점이며, 고윳값은 $\rho^2$입니다. 이 함수는 모서리 가까이에서 $r^{2/3}\sin(\frac{2\theta}{3})$의 상수배처럼 움직이므로, 모서리로 갈 때 그래디언트가 $r^{-1/3}$의 빠르기로 커집니다. 이 고유함수에 $\cos(c\rho t)$를 곱한 것은 영역 안에서 매끄러운 해이지만, 경계까지 연속미분가능하지는 않습니다.
:::

## 확인 질문

:::check[(3)의 조건이 깨지면 해를 주는 C² 함수가 없습니까?]
그렇게 말할 수 없습니다. (3)은 충분조건입니다. $\Omega = (0, \pi)$에서 $g = 0$이고 $a_k = k^{-7/2}$이면 $m = 2$인 조건의 급수는 $(1 + k^2)^3k^2k^{-7} \ge k$ 꼴의 항을 가져 발산합니다. 그러나 이때 $U_k(x) = \sqrt{2/\pi}\sin(kx)$는 $k$에 대하여 고르게 유계이고 $\sum_kk^2k^{-7/2}$은 수렴하므로, 급수를 직접 두 번 미분할 수 있어 해는 C² 함수가 줍니다.
:::

:::check[(5)에서 $ct = \frac{\ell}{2}$이면 꺾인 점이 사라집니까?]
그 순간의 모양은 $0$이므로 꺾인 점이 없습니다. 그러나 속도에는 남아 있습니다. $\dot{u}(t)$는 $\frac{c}{2}(\widetilde{f}'(x + ct) - \widetilde{f}'(x - ct))$가 주는 원소이고, $ct = \frac{\ell}{2}$이면 $0 < x < \ell$에서 $-c$입니다. 에너지가 모두 속도에 있는 순간이고, 곧 모양이 반대쪽으로 다시 나타납니다.
:::
