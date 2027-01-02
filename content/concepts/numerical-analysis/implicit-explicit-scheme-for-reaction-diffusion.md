---
title: 확산은 음함수로, 반응은 양함수로 푸는 차분법
title_en: The Implicit-Explicit Scheme for Reaction-Diffusion Equations
aliases: [음함수–양함수 차분법, 반응확산 방정식의 차분법, 반응확산 방정식의 θ-방법, 순서 조건, 차분 정상해, 거울 끝, IMEX 방법, 완전 음함수 차분법, IMEX scheme, implicit-explicit scheme, semi-implicit scheme, fully implicit scheme, discrete steady state, mirror boundary condition]
kind: definition
field: numerical-analysis
msc: ["65M06", "65M12", "35K57"]
level: grad
summary: "반응확산 방정식의 확산은 앞 시각과 새 시각의 이계 차분을 섞어 풀고 반응은 앞 시각의 값으로 셈하는 차분법을 정한다. 한 걸음마다 연립일차방정식 하나를 풀면 된다. 시각의 간격이 반응의 빠르기에 견주어 작으면 처음 값의 순서와 범위가 지켜진다는 것을 증명하고, 반응까지 새 시각에서 셈하는 방법과 견준다."
requires: [reaction-diffusion-equation, theta-scheme-for-the-heat-equation, iterative-methods-examples, m-matrix, stochastic-matrix, componentwise-order-on-rn, strictly-diagonally-dominant-matrix, invertible-matrix, leapfrog-scheme, maximum-of-finite-set, mathematical-induction, mean-value-theorem, derivative-and-monotonicity, intermediate-value-theorem, monotone-convergence-theorem, continuous-function, newton-method-in-rn]
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.1.11절의 상자 'Explicit vs implicit treatment of nonlinear terms', p.435; 5.3.1절 p.446; 5.3.2절 식 (5.33)–(5.35), pp.446–447; 5.4.1절 식 (5.53), (5.57), pp.452–453; 5.6.4절 pp.467–468"
    checked: original
    note: "p.435 는 이미 아는 값에서 반응항을 셈하는 것을 양함수로 다룬다고 부르고, 대개 시각의 간격에 더 엄한 조건이 생긴다고 적는다. 5.3.2절은 반응과 확산을 모두 새 시각에서 잰 식을 되풀이 계산으로 푼다. 확산계수가 상수일 때 앞 시각의 값에서 시작한 첫 되풀이(식 (5.34)의 k = 0)가 이 항목의 θ = 1 인 방법이다. 5.6.4절은 확산을 θ-방법으로, 반응을 양함수 방법으로 푸는 것을 두 단계로 나누어 적는다. 5.4.1절은 미분이 주어진 끝에서 격자 밖의 값을 두는 법을 적는다. 출처는 계산과 설명의 꼴이며, (1)–(6)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J \ge 2$는 정수, $\ell$과 $k$는 양의 실수, $\theta$는 $0 \le \theta \le 1$인 실수이고
$$
h = \frac{\ell}{J}, \quad x_j = jh, \quad t_m = mk
$$
로 둔다. $h$는 자리의 간격, $k$는 시각의 간격이다. 격자비 $\frac{k}{h^2}$에는 따로 글자를 주지 않는다. $f : \mathbb{R} \to \mathbb{R}$는 함수이다. 구하려는 것은 $0 < x < \ell$에서 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \partial_x^2u + f(u)
$$
을 만족하고 두 끝의 조건이 아래 둘 가운데 하나인 $u$의 격자점에서의 값이다.

- **끝값이 $0$.** $u(0, t) = u(\ell, t) = 0$. 구하는 값은 $U = (U_1, \dots, U_{J-1})$이고 $U_0 = U_J = 0$으로 둔다.
- **거울 끝.** $\partial_xu(0, t) = \partial_xu(\ell, t) = 0$. 구하는 값은 $U = (U_0, \dots, U_J)$이고 [[leapfrog-scheme|파동방정식의 도약법]]의 (4)처럼 $U_{-1} = U_1$, $U_{J+1} = U_{J-1}$로 둔다.

구하는 값의 개수를 $n$이라 하면 $n = J - 1$이거나 $n = J + 1$이다. $U$를 $\mathbb{R}^n$의 원소로 보고, 성분의 번호는 위에 적은 대로 매긴다. 두 경우 모두 $n \times n$ 행렬 $A$를 모든 $U$와 모든 번호 $j$에서
$$
(AU)_j = 2U_j - U_{j-1} - U_{j+1}
$$
인 것으로 정한다. 끝값이 $0$이면 $A$는 크기가 $J - 1$인 [[iterative-methods-examples|이산 라플라스 행렬]]이다. 거울 끝이면 첫 행의 둘째 성분과 마지막 행의 끝에서 둘째 성분만 $-2$로 다르다. 곧 $-h^{-2}A$가 $\partial_x^2$의 자리를 맡는다. $I$는 단위행렬이고, $f(U)$는 $j$번째 성분이 $f(U_j)$인 벡터이다. $\mathbb{R}^n$의 $U \le V$는 [[componentwise-order-on-rn|성분별 순서]]이고, 실수 $\alpha \le \beta$에 대하여 모든 성분이 $\alpha$ 이상 $\beta$ 이하인 벡터의 집합을 $[\alpha, \beta]^n$으로 쓴다.

**음함수–양함수 차분법.** $U^0 \in \mathbb{R}^n$에서 시작하여
$$
\begin{aligned}
&\Bigl( I + \frac{\theta k}{h^2}A \Bigr)U^{m+1} \\
&\quad = \Bigl( I - \frac{(1 - \theta)k}{h^2}A \Bigr)U^m \\
&\qquad + kf(U^m) \quad (m \ge 0)
\end{aligned}
$$
로 정한 $U^0, U^1, U^2, \dots$를 반응이 $f$인 **음함수–양함수 차분법**(implicit-explicit scheme)의 값이라 한다. 위첨자는 시각의 번호이다. $\theta = 0$이면 확산도 반응도 양함수로 푸는 방법이고, $\theta = 1$일 때를 IMEX 방법이라 부른다. $U^m = U$일 때의 $U^{m+1}$을 $\Phi(U)$로 쓴다.

**완전 음함수 차분법.** 반응도 새 시각에서 잰 식
$$
\begin{aligned}
&\Bigl( I + \frac{k}{h^2}A \Bigr)U^{m+1} \\
&\quad - kf(U^{m+1}) = U^m
\end{aligned}
$$
을 쓰는 방법이다. 걸음마다 일차가 아닌 연립방정식을 푼다.

**순서 조건.** $\alpha \le \beta$라 하자. $s$에서의 값이
$$
\Bigl( 1 - \frac{2(1 - \theta)k}{h^2} \Bigr)s + kf(s)
$$
인 함수 $g$가 $[\alpha, \beta]$에서 단조증가일 때, $k$, $h$, $\theta$, $f$가 $[\alpha, \beta]$에서 **순서 조건**(monotonicity condition)을 만족한다고 한다.

**차분 정상해.** $AU = h^2f(U)$인 $U \in \mathbb{R}^n$을 **차분 정상해**(discrete steady state)라 한다.

다음이 성립한다.

1. (**한 걸음은 정확히 하나**) $s \ge 0$인 모든 실수 $s$에서 $I + sA$는 [[m-matrix|정칙 M-행렬]]이고, 그 역행렬은 모든 성분이 $0$ 이상이며 각 행의 성분의 합은 $1$ 이하이다. 따라서 $k$, $h$가 무엇이든 음함수–양함수 차분법의 값은 $U^0$에서 정확히 하나 정해진다.
2. (**순서**) $[\alpha, \beta]$에서 순서 조건이 성립하고 $U, V \in [\alpha, \beta]^n$이라 하자.
   - (i) $U \le V$이면 $\Phi(U) \le \Phi(V)$이다.
   - (ii) $U \le V$이고 $V' \in \mathbb{R}^n$이
     $$
     \begin{aligned}
     &\Bigl( I + \frac{\theta k}{h^2}A \Bigr)V' \\
     &\ \ge \Bigl( I - \frac{(1 - \theta)k}{h^2}A \Bigr)V \\
     &\quad + kf(V)
     \end{aligned}
     $$
     를 만족하면 $\Phi(U) \le V'$이다. 세 부등호를 모두 뒤집어도 성립한다.
   - (iii) $\Lambda_0 \ge 0$이고 $\alpha \le s \le t \le \beta$인 모든 $s$, $t$에서 $f(t) - f(s) \ge -\Lambda_0(t - s)$라 하자. $f$가 미분가능하고 $[\alpha, \beta]$에서 $f' \ge -\Lambda_0$이면 그렇다.
     $$
     k\Bigl( \frac{2(1 - \theta)}{h^2} + \Lambda_0 \Bigr) \le 1
     $$
     이면 $[\alpha, \beta]$에서 순서 조건이 성립한다.
3. (**지켜지는 범위**) $[\alpha, \beta]$에서 순서 조건이 성립하고 $f(\alpha) \ge 0 \ge f(\beta)$라 하자. 끝값이 $0$이면 $\alpha \le 0 \le \beta$도 가정한다. $U^0 \in [\alpha, \beta]^n$이면 모든 $m$에서 $U^m \in [\alpha, \beta]^n$이다.
4. (**완전 음함수 차분법**) $\alpha < \beta$이고 $f$가 $[\alpha, \beta]$에서 연속이며 $f(\alpha) \ge 0 \ge f(\beta)$라 하자. 끝값이 $0$이면 $\alpha \le 0 \le \beta$도 가정한다. $L \ge 0$이고 $\alpha \le s \le t \le \beta$이면 $f(t) - f(s) \le L(t - s)$이며 $kL < 1$이라 하자. 그러면 모든 $U \in [\alpha, \beta]^n$에 대하여
   $$
   \Bigl( I + \frac{k}{h^2}A \Bigr)V - kf(V) = U
   $$
   인 $V \in [\alpha, \beta]^n$이 정확히 하나 있다. 또 $U, \widetilde{U} \in [\alpha, \beta]^n$이 $U \le \widetilde{U}$이면 각각의 해는 $V \le \widetilde{V}$이다. $h$에 대한 조건은 없다.
5. (**차분 정상해**) $U \in \mathbb{R}^n$에 대하여 $\Phi(U) = U$인 것은 정확히 $U$가 차분 정상해일 때이다. $V = U$가 (4)의 식을 만족하는 것도 정확히 그때이다. 따라서 걸음마다 바뀌지 않는 값은 $k$와 $\theta$에 따르지 않는다.
6. (**음이 아닌 연립방정식의 값**) $N$은 자연수, $d_1, \dots, d_N \ge 0$이고 $R$은 모든 성분이 $0$ 이상인 벡터들로 된 $\mathbb{R}^N$의 부분집합이며, $f_1, \dots, f_N : R \to \mathbb{R}$와 실수 $C \ge 0$이 모든 $y \in R$와 $i$에서 $f_i(y) \ge -Cy_i$를 만족한다고 하자. $U_1, \dots, U_N \in \mathbb{R}^n$이 모든 번호 $j$에서 $(U_{1,j}, \dots, U_{N,j}) \in R$이면, $j$번째 성분이 $f_i(U_{1,j}, \dots, U_{N,j})$인 벡터를 $f_i(U)$로 쓰고 $U_i'$을
   $$
   \begin{aligned}
   &\Bigl( I + \frac{\theta d_ik}{h^2}A \Bigr)U_i' \\
   &\ = \Bigl( I - \frac{(1 - \theta)d_ik}{h^2}A \Bigr)U_i \\
   &\quad + kf_i(U)
   \end{aligned}
   $$
   로 정한다. 모든 $i$에서 $k\bigl( \frac{2(1 - \theta)d_i}{h^2} + C \bigr) \le 1$이면 $U_1', \dots, U_N'$의 모든 성분은 $0$ 이상이다.
:::

:::english
Let $J \ge 2$ be an integer, $\ell$ and $k$ positive real numbers, $0 \le \theta \le 1$, and put $h = \ell/J$, $x_j = jh$, $t_m = mk$. Here $h$ is the spacing in space and $k$ the time step; the mesh ratio $k/h^2$ gets no letter of its own. Let $f : \mathbb{R} \to \mathbb{R}$ be a function. We want the values at the grid points of $u$ with $\partial_tu = \partial_x^2u + f(u)$ for $0 < x < \ell$ and one of the following two end conditions.

- **Zero ends.** $u(0, t) = u(\ell, t) = 0$. The unknowns are $U = (U_1, \dots, U_{J-1})$, and $U_0 = U_J = 0$.
- **Mirror ends.** $\partial_xu(0, t) = \partial_xu(\ell, t) = 0$. The unknowns are $U = (U_0, \dots, U_J)$, and $U_{-1} = U_1$, $U_{J+1} = U_{J-1}$ as in (4) of the entry on the leapfrog scheme.

Let $n$ be the number of unknowns, so $n = J - 1$ or $n = J + 1$. We regard $U$ as an element of $\mathbb{R}^n$ with the numbering above. In both cases let $A$ be the $n \times n$ matrix with $(AU)_j = 2U_j - U_{j-1} - U_{j+1}$ for all $U$ and all $j$. For zero ends it is the discrete Laplacian matrix of size $J - 1$; for mirror ends only the second entry of the first row and the last but one entry of the last row differ, being $-2$. Thus $-h^{-2}A$ stands for $\partial_x^2$. Let $I$ be the identity matrix and $f(U)$ the vector with $j$th component $f(U_j)$. The order $U \le V$ on $\mathbb{R}^n$ is the componentwise order, and $[\alpha, \beta]^n$ is the set of vectors all of whose components are at least $\alpha$ and at most $\beta$.

**The implicit-explicit scheme.** Starting from $U^0 \in \mathbb{R}^n$, the sequence given by
$$
\begin{aligned}
&\Bigl( I + \frac{\theta k}{h^2}A \Bigr)U^{m+1} \\
&\quad = \Bigl( I - \frac{(1 - \theta)k}{h^2}A \Bigr)U^m \\
&\qquad + kf(U^m) \quad (m \ge 0)
\end{aligned}
$$
is called the values of the **implicit-explicit scheme** with reaction $f$. The superscript is the number of the time level. For $\theta = 0$ both diffusion and reaction are explicit; the case $\theta = 1$ is called the IMEX method. We write $\Phi(U)$ for $U^{m+1}$ when $U^m = U$.

**The fully implicit scheme** also evaluates the reaction at the new time: $\bigl( I + \frac{k}{h^2}A \bigr)U^{m+1} - kf(U^{m+1}) = U^m$. Each step requires solving a nonlinear system.

**Monotonicity condition.** Let $\alpha \le \beta$. If the function $g$ with $g(s) = \bigl( 1 - \frac{2(1 - \theta)k}{h^2} \bigr)s + kf(s)$ is increasing (in the weak sense) on $[\alpha, \beta]$, we say that $k$, $h$, $\theta$, $f$ satisfy the **monotonicity condition** on $[\alpha, \beta]$.

**Discrete steady states.** A vector $U \in \mathbb{R}^n$ with $AU = h^2f(U)$ is called a **discrete steady state**.

The following hold.

1. (**Exactly one step**) For every real $s \ge 0$ the matrix $I + sA$ is a nonsingular M-matrix; all entries of its inverse are nonnegative and each row sum of the inverse is at most $1$. Hence, whatever $k$ and $h$ are, the values of the implicit-explicit scheme are determined uniquely by $U^0$.
2. (**Order**) Let the monotonicity condition hold on $[\alpha, \beta]$ and let $U, V \in [\alpha, \beta]^n$.
   - (i) If $U \le V$, then $\Phi(U) \le \Phi(V)$.
   - (ii) If $U \le V$ and $V' \in \mathbb{R}^n$ satisfies
     $$
     \begin{aligned}
     &\Bigl( I + \frac{\theta k}{h^2}A \Bigr)V' \\
     &\ \ge \Bigl( I - \frac{(1 - \theta)k}{h^2}A \Bigr)V \\
     &\quad + kf(V),
     \end{aligned}
     $$
     then $\Phi(U) \le V'$. The same holds with all three inequalities reversed.
   - (iii) Let $\Lambda_0 \ge 0$ and $f(t) - f(s) \ge -\Lambda_0(t - s)$ whenever $\alpha \le s \le t \le \beta$; this is so if $f$ is differentiable with $f' \ge -\Lambda_0$ on $[\alpha, \beta]$. If $k\bigl( \frac{2(1 - \theta)}{h^2} + \Lambda_0 \bigr) \le 1$, the monotonicity condition holds on $[\alpha, \beta]$.
3. (**Invariant range**) Let the monotonicity condition hold on $[\alpha, \beta]$ and let $f(\alpha) \ge 0 \ge f(\beta)$. For zero ends assume also $\alpha \le 0 \le \beta$. If $U^0 \in [\alpha, \beta]^n$, then $U^m \in [\alpha, \beta]^n$ for all $m$.
4. (**The fully implicit scheme**) Let $\alpha < \beta$, let $f$ be continuous on $[\alpha, \beta]$ and $f(\alpha) \ge 0 \ge f(\beta)$. For zero ends assume also $\alpha \le 0 \le \beta$. Let $L \ge 0$, $f(t) - f(s) \le L(t - s)$ whenever $\alpha \le s \le t \le \beta$, and $kL < 1$. Then for every $U \in [\alpha, \beta]^n$ there is exactly one $V \in [\alpha, \beta]^n$ with $\bigl( I + \frac{k}{h^2}A \bigr)V - kf(V) = U$. If $U, \widetilde{U} \in [\alpha, \beta]^n$ and $U \le \widetilde{U}$, the corresponding solutions satisfy $V \le \widetilde{V}$. There is no condition on $h$.
5. (**Discrete steady states**) For $U \in \mathbb{R}^n$ we have $\Phi(U) = U$ if and only if $U$ is a discrete steady state, and $V = U$ satisfies the equation in (4) if and only if the same holds. Hence the values that do not change from step to step do not depend on $k$ or $\theta$.
6. (**Nonnegative values for systems**) Let $N$ be a natural number, $d_1, \dots, d_N \ge 0$, let $R$ be a subset of $\mathbb{R}^N$ consisting of vectors with nonnegative components, and let $f_1, \dots, f_N : R \to \mathbb{R}$ and a real number $C \ge 0$ satisfy $f_i(y) \ge -Cy_i$ for all $y \in R$ and all $i$. Let $U_1, \dots, U_N \in \mathbb{R}^n$ be such that $(U_{1,j}, \dots, U_{N,j}) \in R$ for every $j$; write $f_i(U)$ for the vector with $j$th component $f_i(U_{1,j}, \dots, U_{N,j})$ and define $U_i'$ by
   $$
   \begin{aligned}
   &\Bigl( I + \frac{\theta d_ik}{h^2}A \Bigr)U_i' \\
   &\ = \Bigl( I - \frac{(1 - \theta)d_ik}{h^2}A \Bigr)U_i \\
   &\quad + kf_i(U).
   \end{aligned}
   $$
   If $k\bigl( \frac{2(1 - \theta)d_i}{h^2} + C \bigr) \le 1$ for all $i$, then all components of $U_1', \dots, U_N'$ are nonnegative.
:::

## 직관

[[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]에 반응을 더하려면 $f(u)$를 어느 시각에서 잴지 정해야 합니다. 새 시각에서 재면 모르는 값이 $f$ 안에 들어가 걸음마다 일차가 아닌 연립방정식을 풀어야 합니다. 앞 시각에서 재면 $f$는 이미 아는 수이고, 열방정식을 풀던 행렬을 그대로 쓸 수 있습니다.

확산과 반응을 다르게 다루는 까닭은 둘의 빠르기가 다르기 때문입니다. 격자를 잘게 하면 확산 쪽에는 $\frac{1}{h^2}$만큼 큰 수가 나타나므로 음함수로 푸는 값어치가 있습니다. 반응의 빠르기는 $f'$의 크기이고 격자와 상관이 없습니다. 양함수로 풀어도 $k$를 그 빠르기에 맞추면 됩니다. (2)의 (iii)에서 $\theta = 1$로 두면 $h$가 사라지고 $k\Lambda_0 \le 1$만 남는 것이 이 말입니다.

순서 조건은 이웃한 값을 그대로 두고 자기 값만 올렸을 때 다음 값이 내려가지 않는다는 뜻입니다. 두 식당에 견줄 수 있습니다. 어제 붐볐다는 말을 듣고 손님이 조금 줄면 더 붐비던 식당이 오늘도 더 붐빕니다. 한꺼번에 너무 많이 발길을 돌리면 순서가 뒤집힙니다. $k$가 너무 크면 계산에서 그런 일이 생깁니다. 이 뒤집힘이 없으면 (3)처럼 처음의 범위가 지켜집니다.

(4)에는 $h$의 조건이 없지만 $k$의 조건은 남습니다. 그러나 걸리는 쪽이 다릅니다. 양함수로 푸는 반응은 값을 세게 끌어내리는 곳($f' < 0$)에서, 음함수로 푸는 반응은 값을 세게 키우는 곳($f' > 0$)에서 $k$를 제한합니다.

(5)는 이 방법의 좋은 점입니다. 오래 계산해서 멈춘 값은 $k$를 얼마로 잡았든 같은 방정식 $AU = h^2f(U)$의 해입니다.

:::remark[완전 음함수 차분법의 연립방정식을 푸는 법]
$f$가 두 번 연속미분가능하면 [[newton-method-in-rn|여러 변수의 뉴턴 방법]]을 씁니다. (4)의 식의 왼쪽에서 오른쪽을 뺀 것의 $V$에서의 야코비 행렬은 $I + \frac{k}{h^2}A$의 $j$번째 대각성분에서 $kf'(V_j)$를 뺀 것입니다. $f'(V_j) \le L$이고 $kL < 1$이면 대각성분은 나머지 성분의 절댓값의 합보다 $1 - kL$ 이상 크므로 [[strictly-diagonally-dominant-matrix|강한 대각우세]]이고 가역입니다. 그래서 해 가까이에서 시작한 뉴턴 반복열은 그 항목의 (3)과 (4)에 의해 해로 적어도 이차로 수렴합니다. 보통 앞 시각의 값 $U^m$에서 시작합니다. $k$가 작으면 해와 가깝기 때문입니다.
:::

## 성질의 증명

:::proof
$q = \frac{k}{h^2}$으로 쓴다. 모든 성분이 $\alpha$인 벡터를 $\mathbf{a}$, 모든 성분이 $\beta$인 벡터를 $\mathbf{b}$, 모든 성분이 $1$인 벡터를 $\mathbf{1}$이라 하자.

**(1).** $A$의 대각성분은 $2$이고 나머지 성분은 $0$ 이하이다. $(A\mathbf{1})_j = 2 - 1 - 1 = 0$이 기본이고, 끝값이 $0$이면 끝에 이웃한 번호에서 빠지는 이웃이 있으므로 더 커진다. 따라서 두 경우 모두 $A\mathbf{1} \ge 0$이다. $(I + sA)\mathbf{1} \ge \mathbf{1} > 0$이므로 [[m-matrix|정칙 M-행렬]]의 (1)의 (라)에 의해 $I + sA$는 정칙 M-행렬이고, 그 (나)에 의해 가역이며 역행렬 $P$는 모든 성분이 $0$ 이상이다. 위의 부등식에 $P$를 곱하면 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 (3)의 (i)에 의해 $\mathbf{1} \ge P\mathbf{1}$이다. 이것이 행의 합에 관한 주장이다. $s = \theta q$로 두면 $U^{m+1}$이 $U^m$에서 정확히 하나 정해진다.

**(2).** 음함수–양함수 차분법의 식의 오른쪽을 $B(U)$로 쓰면, 두 경우의 끝의 약속 아래에서
$$
\begin{aligned}
B(U)_j &= g(U_j) \\
&\ + (1 - \theta)q(U_{j-1} + U_{j+1})
\end{aligned}
$$
이다. 순서 조건에 의해 $U \le V$이면 $g(U_j) \le g(V_j)$이고, $(1 - \theta)q \ge 0$이므로 $B(U) \le B(V)$이다. 끝값이 $0$일 때의 $U_0 = V_0$, $U_J = V_J$에서도 문제가 없다.

(ii) $B(U) \le B(V) \le (I + \theta qA)V'$이다. 모든 성분이 $0$ 이상인 행렬 $(I + \theta qA)^{-1}$을 곱하면 $\Phi(U) \le V'$이다. 부등호를 모두 뒤집은 것도 같은 계산이다. (i)은 $V' = \Phi(V)$인 경우이다.

(iii) $\alpha \le s \le t \le \beta$이면
$$
\begin{aligned}
&g(t) - g(s) \\
&\ \ge \bigl( 1 - 2(1 - \theta)q - k\Lambda_0 \bigr)(t - s)
\end{aligned}
$$
이고 오른쪽은 $0$ 이상이다. $f$가 미분가능하고 $f' \ge -\Lambda_0$이면 [[mean-value-theorem|평균값 정리]]에 의해 가정의 부등식이 성립한다.

**(3).** 끝값이 $0$이면 $\alpha \le 0$이므로 $A\mathbf{a} = \alpha A\mathbf{1} \le 0$이고, 거울 끝이면 $A\mathbf{a} = 0$이다. 어느 경우든 $f(\alpha) \ge 0$이므로
$$
\begin{aligned}
B(\mathbf{a}) &= \mathbf{a} - (1 - \theta)qA\mathbf{a} + kf(\mathbf{a}) \\
&\ge \mathbf{a} \ge (I + \theta qA)\mathbf{a}
\end{aligned}
$$
이다. $\mathbf{a} \le U^m$이고 $U^m \in [\alpha, \beta]^n$이면 (2)의 (ii)에서 부등호를 뒤집은 것을 $V = V' = \mathbf{a}$로 써서 $\mathbf{a} \le U^{m+1}$을 얻는다. 같은 방법으로 $A\mathbf{b} \ge 0$과 $f(\beta) \le 0$에서 $B(\mathbf{b}) \le \mathbf{b} \le (I + \theta qA)\mathbf{b}$이므로 $U^{m+1} \le \mathbf{b}$이다. $m$에 대한 귀납으로 끝난다.

**(4).** $G(s) = (1 + 2q)s - kf(s)$로 두면 $[\alpha, \beta]$에서 연속이고, $s \le t$이면
$$
\begin{aligned}
&G(t) - G(s) \\
&\quad \ge (1 - kL + 2q)(t - s)
\end{aligned}
$$
이므로 순증가이다. 풀 식은 모든 $j$에서
$$
G(V_j) = U_j + q(V_{j-1} + V_{j+1})
$$
라는 것이다. $W \in [\alpha, \beta]^n$이면 $W_{j-1}$과 $W_{j+1}$은 $[\alpha, \beta]$의 수이거나 $0$이고, $0$이 나오는 것은 끝값이 $0$일 때뿐이므로 모두 $[\alpha, \beta]$에 든다. 따라서
$$
\begin{aligned}
G(\alpha) &\le (1 + 2q)\alpha \\
&\le U_j + q(W_{j-1} + W_{j+1}) \\
&\le (1 + 2q)\beta \le G(\beta)
\end{aligned}
$$
이고, [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $G(W_j') = U_j + q(W_{j-1} + W_{j+1})$인 $W_j' \in [\alpha, \beta]$가 있다. $G$가 순증가이므로 하나뿐이다. $W$를 이 $W'$으로 보내는 사상을 $T_U$라 하자. $G$가 순증가이므로 $W \le \widetilde{W}$이고 $U \le \widetilde{U}$이면 $T_U(W) \le T_{\widetilde{U}}(\widetilde{W})$이다.

**있다.** $W^0 = \mathbf{a}$, $W^{i+1} = T_U(W^i)$로 둔다. $\mathbf{a} \le W^1$이므로 귀납으로 $W^i \le W^{i+1}$이다. 성분마다 위로 유계인 단조증가수열이므로 [[monotone-convergence-theorem|단조수렴정리]]의 (1)에 의해 $W^i$의 성분들은 수렴하고, 그 극한으로 된 $V$는 $[\alpha, \beta]^n$에 든다. $G$가 연속이므로 $G(W^{i+1}_j) = U_j + q(W^i_{j-1} + W^i_{j+1})$에서 극한을 잡으면 $V$가 풀 식을 만족한다.

**하나뿐이다.** $V$, $V^\ast$가 모두 $[\alpha, \beta]^n$의 해이고 $\mu$가 $|V_j - V^\ast_j|$ 가운데 가장 큰 수라 하자. $\mu = |V_j - V_j^\ast|$인 $j$에서
$$
\begin{aligned}
&(1 - kL + 2q)\mu \\
&\quad \le |G(V_j) - G(V^\ast_j)| \le 2q\mu
\end{aligned}
$$
이므로 $(1 - kL)\mu \le 0$이고 $\mu = 0$이다.

**순서.** $U \le \widetilde{U}$이면 $\mathbf{a}$에서 시작한 두 수열은 귀납으로 $W^i \le \widetilde{W}^i$이다. 극한을 잡으면 $V \le \widetilde{V}$이다.

**(5).** $\Phi(U) = U$는 $(I + \theta qA)U = (I - (1 - \theta)qA)U + kf(U)$라는 것이고, 정리하면 $qAU = kf(U)$, 곧 $AU = h^2f(U)$이다. (4)의 식에 $V = U$를 넣어도 $qAU - kf(U) = 0$이다.

**(6).** $U_i'$을 정하는 식의 오른쪽의 $j$번째 성분은
$$
\begin{aligned}
&\bigl( 1 - 2(1 - \theta)d_iq \bigr)U_{i,j} + kf_i(U)_j \\
&\quad + (1 - \theta)d_iq(U_{i,j-1} + U_{i,j+1})
\end{aligned}
$$
이다. $f_i(U)_j \ge -CU_{i,j}$이므로 앞의 두 항의 합은 $\bigl( 1 - 2(1 - \theta)d_iq - kC \bigr)U_{i,j} \ge 0$ 이상이고, 셋째 항도 $0$ 이상이다. (1)에 의해 $I + \theta d_iqA$의 역행렬은 모든 성분이 $0$ 이상이므로 $U_i' \ge 0$이다.
:::

## 예시와 반례

:::example[한 걸음을 세 가지로 풀기]
$f(s) = s(1 - s)$, 끝값이 $0$, $\ell = J = 4$라 합시다. $h = 1$이고 구하는 값은 세 개입니다. $U^0 = (0, \frac{1}{2}, 0)$에서 시작하면 $f(U^0) = (0, \frac{1}{4}, 0)$입니다.

- $\theta = 1$, $k = 1$: $(I + A)U^1 = (0, \frac{3}{4}, 0)$입니다. 좌우가 같으므로 $U^1 = (a, b, a)$로 두면 $3a = b$, $3b - 2a = \frac{3}{4}$이고 $U^1 = (\frac{3}{28}, \frac{9}{28}, \frac{3}{28})$입니다.
- $\theta = 0$, $k = 1$: $U^1 = (\frac{1}{2}, -\frac{1}{4}, \frac{1}{2})$입니다. 가운데가 음수가 되었습니다. $[0, 1]$에서 $f' \ge -1$이므로 $\Lambda_0 = 1$이고, (2)의 (iii)의 조건은 $\theta = 1$이면 $k \le 1$, $\theta = 0$이면 $3k \le 1$입니다.
- 완전 음함수, $k = \frac{1}{2}$: $[0, 1]$에서 $f' \le 1$이므로 $L = 1$이고 $kL < 1$입니다. $U^0$에서 시작한 뉴턴 방법의 값은 차례로 $(0.12500, 0.37500, 0.12500)$, $(0.11771, 0.36695, 0.11771)$, $(0.11769, 0.36692, 0.11769)$이고, 그다음부터는 소수 다섯째 자리까지 바뀌지 않습니다.
:::

:::example[멈춘 값은 시각의 간격에 따르지 않는다]
위의 예시에서 $\theta = 1$로 계속 계산하면 $k = 1$일 때나 $k = 0.1$일 때나 값은 $(0.35321, 0.47797, 0.35321)$에 다가갑니다. 반면 $t = 1$에서의 값은 $k = 1$이면 $(0.10714, 0.32143, 0.10714)$이고 $k = 0.1$이면 $(0.18224, 0.29642, 0.18224)$여서 서로 다릅니다.

멈춘 값은 손으로 구할 수 있습니다. $U = (a, b, a)$가 차분 정상해라는 것은 $2a - b = a(1 - a)$이고 $2b - 2a = b(1 - b)$라는 것입니다. 첫 식에서 $b = a + a^2$이고, $a > 0$일 때 둘째 식에 넣어 정리하면
$$
a^3 + 2a^2 + 2a - 1 = 0
$$
입니다. 양의 근은 $a = 0.35321$ 하나뿐입니다.
:::

:::counterexample[시각의 간격이 반응보다 크면 범위를 벗어난다]
$f(s) = s(1 - s)$, $\theta = 1$, 거울 끝이라 합시다. 모든 성분이 $y$인 벡터에서는 $A$가 $0$을 주므로 한 걸음은 $y$를 $y + ky(1 - y)$로 보냅니다. $k = \frac{3}{2}$이면 $0.9$는 $1.035$가 되고 $1$은 $1$로 남습니다. 범위 $[0, 1]$을 벗어났고 순서도 뒤집혔습니다. 이때 $k\Lambda_0 = \frac{3}{2} > 1$입니다.

$k = \frac{5}{2}$이면 $0.6$은 $0.6 + 2.5 \cdot 0.24 = 1.2$로, $1.2$는 $1.2 - 2.5 \cdot 0.24 = 0.6$으로 갑니다. 계산한 값은 두 수를 끝없이 오갑니다. 확산을 음함수로 풀었어도 막지 못합니다. 이 벡터에는 확산이 할 일이 없기 때문입니다.
:::

:::example[연립방정식에서의 간격]
감염되지 않은 사람 $y_1$과 감염된 사람 $y_2$의 반응이 $f_1 = -\beta y_1y_2$, $f_2 = \beta y_1y_2 - \gamma y_2$이고 $\beta, \gamma > 0$이라 합시다. $R$을 $y_1, y_2 \ge 0$, $y_2 \le B$인 점의 집합이라 하면 $f_1 \ge -\beta By_1$이고 $f_2 \ge -\gamma y_2$입니다. $\theta = 1$일 때 $k\max\{\beta B, \gamma\} \le 1$이면 (6)에 의해 한 걸음 뒤에도 음수가 나오지 않습니다. 다음 걸음에도 (6)을 쓰려면 $y_2 \le B$가 계속 성립하는지 따로 보아야 합니다.
:::

## 확인 질문

:::check[$f(s) = s - s^3$이고 범위를 $[-1, 1]$로 잡으면, $\theta = 1$일 때 (2)의 (iii)은 $k$를 얼마까지 허락합니까? $h = \frac{1}{10}$이고 $\theta = 0$이면 어떻습니까?]
$f'(s) = 1 - 3s^2 \ge -2$이므로 $\Lambda_0 = 2$입니다. $\theta = 1$이면 $k \le \frac{1}{2}$이고 $h$와 상관이 없습니다. $\theta = 0$이면 $k(200 + 2) \le 1$이므로 $k \le \frac{1}{202}$입니다.
:::

:::check[$f = 0$이면 순서 조건은 무엇이 됩니까? 앞에서 배운 어느 조건입니까?]
$g(s) = \bigl( 1 - \frac{2(1 - \theta)k}{h^2} \bigr)s$가 단조증가라는 것이므로, $\alpha < \beta$이면 $\frac{2(1 - \theta)k}{h^2} \le 1$입니다. [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 (2)에서 최댓값으로 재는 안정성의 조건 $2r(1 - \theta) \le 1$과 같습니다.
:::
