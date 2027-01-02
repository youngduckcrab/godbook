---
title: 상수계수 쌍곡형 연립방정식
title_en: Linear Hyperbolic Systems with Constant Coefficients
aliases: [쌍곡형 연립방정식, 상수계수 쌍곡형 연립, 특성변수, 선형 리만 문제, 음향 방정식, linear hyperbolic system, characteristic variables, acoustics equations, linear Riemann problem]
kind: theorem
field: partial-differential-equations
msc: ["35L45", "35L40", "35L60"]
level: grad
summary: 계수가 상수행렬인 1계 연립방정식은 행렬이 실수 위에서 대각화되면 수송방정식 여럿으로 갈라진다. 이때 매끄러운 해와 약한 해가 모두 하나씩 있고, 계단 모양 자료의 해는 고윳값을 빠르기로 하는 도약들로 이루어진다. 고윳값이 실수가 아니면 작은 자료가 한없이 커지는 해를 낳고, 실수여도 대각화되지 않으면 해가 자료의 도함수에 기댄다.
requires: [matrix, conservation-law, integrable-functions-continuous-in-time, weak-solution-of-a-conservation-law, diagonalizable, diagonalizable-iff-eigenbasis, dalembert-formula, transport-equation, mollification-of-integrable-functions, change-of-variables-on-open-sets, continuous-on-compact-is-uniformly-continuous, mean-value-theorem, fundamental-theorem-of-calculus-first-form, smooth-bump-functions, eigenvalues-of-complexified-real-matrix, spectral-theorem]
proof: full
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Acoustics 노트북, Physical setting 절 (칸 5–8), Solution by characteristics 절 (칸 9–10), The Riemann problem 절 (칸 17–19), Examples 절의 Shock tube (칸 26–27), Introduction 노트북의 칸 21–22"
    checked: original
    note: "출처는 압력과 속도의 연립방정식에서 계수행렬을 대각화하여 수송방정식 둘로 가르고, 도약을 고유벡터의 일차결합으로 나누어 리만 문제를 푼다. (1)의 식과 (3), (4)의 계산이 그 방법이다. 이 항목은 방정식의 개수를 N 으로 하고, 약한 해의 존재와 유일성인 (2)와, 대각화되지 않는 경우인 (5), (6)을 더해 이 사이트에서 증명을 썼다. 예시 '정지한 기체의 한쪽만 눌려 있을 때'는 출처의 Shock tube 와 계수(K = 4, ρ = 1)가 같고 왼쪽 압력만 5 에서 3 으로 바꾼 것이다. Introduction 은 음향 방정식에서 파동방정식을 얻는 것과 도약 둘의 방향과 빠르기를 말로 적으며 (4)의 (ii), (3)과 견줄 수 있다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "2.1 Hyperbolic systems, 식 (2.4), (2.5) (p.2)"
    checked: original
    note: "출처는 야코비 행렬이 점마다 서로 다른 실고윳값 n 개를 가지면 strictly hyperbolic 이라 하고 고유벡터의 기저를 잡는다. 이 항목은 행렬이 상수일 때 고윳값이 겹치는 것도 허락한다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, 순쌍곡형의 가정 (1613–1619행), 특성곡선과 좌우 고유벡터 (2155–2199행)"
    checked: original
    note: "출처는 연립방정식에서 특성곡선의 빠르기가 야코비 행렬의 고윳값이어야 한다는 것을 보이고, 왼쪽과 오른쪽 고유벡터를 서로 짝지어 곱이 1 또는 0 이 되게 잡는다. 이 항목의 ℓ 과 r 이 그 두 벡터이고, 행렬이 상수인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$은 자연수이고 $A$는 $N \times N$ 실[[matrix|행렬]]이다. $\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. 방정식
$$
\partial_2 u + A\,\partial_1 u = 0
$$
은 $s \in \mathbb{R}^N$에서의 값이 $As$인 함수를 유량함수로 하는 [[conservation-law|보존법칙]]이다. 열린집합에서의 해는 그 항목의 고전적 해, 곧 이 식을 만족하는 연속미분가능한 $\mathbb{R}^N$값 함수이다. $E_T$, $G_T$, $\mathfrak{B}_T$, 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고, 약한 해는 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 것이다. 이 유량함수는 연속이므로 유계인 $u$에서는 그 정의의 (나)가 (가)에서 나온다.

**쌍곡형.** $A$가 (실수 위에서) [[diagonalizable|대각화 가능]]하면 이 방정식을 **쌍곡형 연립방정식**(hyperbolic system)이라 한다. 쌍곡기하와는 관계가 없는 이름이다. (1)–(3)에서는 쌍곡형이라 가정하고, $A$의 고유벡터로 된 $\mathbb{R}^N$의 기저 $r_1, \dots, r_N$과 고윳값 $\lambda_1 \le \dots \le \lambda_N$을 $Ar_i = \lambda_ir_i$가 되게 잡아 둔다. 이런 기저는 [[diagonalizable-iff-eigenbasis|대각화와 고유벡터의 기저]]의 (4)가 준다. $r_1, \dots, r_N$을 열로 하는 행렬을 $R$, $R^{-1}$의 $i$번째 행을 $\ell_i$라 하고, $s \in \mathbb{R}^N$에 대하여 $\ell_is$를 $s$의 $i$번째 **특성변수**라 한다. 곧
$$
\begin{aligned}
s &= (\ell_1s)r_1 + \dots + (\ell_Ns)r_N, \\
\ell_i(As) &= \lambda_i(\ell_is)
\end{aligned}
$$
이다. $\Lambda = \max_i |\lambda_i|$로 둔다.

1. (매끄러운 해) $f : \mathbb{R} \to \mathbb{R}^N$가 연속미분가능하면, $\mathbb{R}^2$에서 해이고 모든 $x$에서 $u(x, 0) = f(x)$인 함수는 정확히 하나이며
   $$
   u(x, t) = \sum_{i=1}^{N} \bigl(\ell_if(x - \lambda_it)\bigr)\,r_i
   $$
   이다. $\{t \ge 0\}$에서 연속이고 $\{t > 0\}$에서 해이며 초깃값이 $f$인 함수도 이 식의 제한 하나뿐이다.
2. (약한 해) $f : \mathbb{R} \to \mathbb{R}^N$의 성분이 모두 유계이고 상자마다 적분가능하다고 하자.
   - (i) (1)의 식을 $E_\infty$에서 쓴 함수는 초깃값이 $f$인 약한 해이다.
   - (ii) $0 < T \le \infty$이고 $v$가 $E_T$ 위의 약한 해이며 $v(\cdot, 0)$이 $f$와 거의 같으면, $v$는 $E_T$에서 이 해와 거의 같다.
   - (iii) (ii)의 $v$와 모든 $t \in [0, T)$, $R > 0$에서
     $$
     \begin{aligned}
     &\sum_{i=1}^{N} \int_{-R}^{R} |\ell_iv(x, t)|\,dx \\
     &\quad \le \sum_{i=1}^{N} \int_{-R - \Lambda t}^{R + \Lambda t} |\ell_if(x)|\,dx
     \end{aligned}
     $$
     이다.
3. (리만 문제) $f_l, f_r \in \mathbb{R}^N$이고 $f$가 $x < 0$에서 $f_l$, $x \ge 0$에서 $f_r$이라 하자. $\alpha_i = \ell_i(f_r - f_l)$로 두면 (1)의 식은
   $$
   u(x, t) = f_l + \sum_{i\,:\,\lambda_it \le x} \alpha_ir_i
   $$
   이다. 서로 다른 고윳값을 차례로 $\mu_1 < \dots < \mu_q$라 하면 $t > 0$에서 $u$는 직선 $x = \mu_jt$들로 나뉜 $q + 1$개의 영역에서 각각 상수이고, $x = \mu_jt$에서의 도약은 $\lambda_i = \mu_j$인 $i$에 대한 $\alpha_ir_i$의 합이다. 이 도약은 $0$이거나 $\mu_j$에 속하는 $A$의 고유벡터이다.
4. (음향) $K$, $\rho$가 양수이고 $c = \sqrt{K/\rho}$, $Z = \rho c$라 하자. 압력 $p$와 속도 $v$의 연립방정식
   $$
   \begin{aligned}
   \partial_2p + K\,\partial_1v &= 0, \\
   \partial_2v + \rho^{-1}\,\partial_1p &= 0
   \end{aligned}
   $$
   은 쌍곡형이다. 고윳값은 $-c$, $c$이고 고유벡터는 $(-Z, 1)$, $(Z, 1)$이다.
   - (i) 초깃값이 $(p_0, v_0)$인 (1), (2)의 해는
     $$
     \begin{aligned}
     p &= \tfrac{1}{2}\bigl(p_0(x + ct) \\
     &\qquad + p_0(x - ct)\bigr) \\
     &\quad - \tfrac{Z}{2}\bigl(v_0(x + ct) \\
     &\qquad - v_0(x - ct)\bigr), \\
     v &= \tfrac{1}{2}\bigl(v_0(x + ct) \\
     &\qquad + v_0(x - ct)\bigr) \\
     &\quad - \tfrac{1}{2Z}\bigl(p_0(x + ct) \\
     &\qquad - p_0(x - ct)\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $p_0$, $v_0$이 두 번 연속미분가능하면 $p$는 $\partial_2\partial_2p = c^2\,\partial_1\partial_1p$의 해이고, 이 식은 $p_0$과 $-Kv_0'$의 [[dalembert-formula|달랑베르 식]]이다.
5. (고윳값이 실수가 아닐 때) $a$, $b$가 실수이고 $b > 0$이며, 둘 다 $0$은 아닌 $p, q \in \mathbb{R}^N$이 $Ap = ap - bq$, $Aq = bp + aq$를 만족한다고 하자. $A$의 특성다항식에 실수가 아닌 복소수 근이 있으면 이런 $a$, $b$, $p$, $q$가 있다. 이때 $p \ne 0$이다. 자연수 $m$마다 $\theta = m(x - at)$로 쓰고
   $$
   \begin{aligned}
   &u_m(x, t) \\
   &\quad = e^{bmt - \sqrt{m}}\bigl(\cos\theta\,p - \sin\theta\,q\bigr)
   \end{aligned}
   $$
   로 두면 $u_m$은 $\mathbb{R}^2$에서 매끄러운 해이다. 모든 $k \ge 0$에서 $m \to \infty$일 때 $u_m(x, 0)$의 $x$에 대한 $k$번째 도함수는 $\mathbb{R}$에서 고르게 $0$으로 가지만, 모든 $t > 0$에서 $\sup_x \lVert u_m(x, t) \rVert \to \infty$이다.
6. (실고윳값이지만 대각화되지 않을 때) $\lambda$가 실수이고 $A = \begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix}$라 하자.
   - (i) $f = (f_1, f_2)$가 연속미분가능할 때, $\mathbb{R}^2$에서 해이고 $u(x, 0) = f(x)$인 함수가 있는 것은 정확히 $f_2$가 두 번 연속미분가능할 때이다. 이때 해는 하나뿐이고
     $$
     \begin{aligned}
     u_1(x, t) &= f_1(x - \lambda t) \\
     &\quad - t\,f_2'(x - \lambda t), \\
     u_2(x, t) &= f_2(x - \lambda t)
     \end{aligned}
     $$
     이다.
   - (ii) $f_1 = 0$이고 $f_2$가 $x < 0$에서 $0$, $x \ge 0$에서 $1$이면, 어떤 $T > 0$에서도 초깃값이 $f$인 $E_T$ 위의 약한 해가 없다.
:::

:::english
Let $N$ be a natural number and $A$ a real $N \times N$ matrix. Write points of $\mathbb{R}^2$ as $(x, t)$. The equation
$$
\partial_2 u + A\,\partial_1 u = 0
$$
is the conservation law whose flux function has value $As$ at $s \in \mathbb{R}^N$. A solution in an open set is a classical solution in the sense of that entry, that is, a continuously differentiable $\mathbb{R}^N$-valued function satisfying the equation. $E_T$, $G_T$, $\mathfrak{B}_T$ and "almost equal" are as in the entry on bounded functions continuous in time, and weak solutions are as in their entry. Since this flux function is continuous, condition (b) of that definition follows from (a) when $u$ is bounded.

**Hyperbolicity.** If $A$ is diagonalizable over the reals, the equation is called a **hyperbolic system**. The name has nothing to do with hyperbolic geometry. In (1)–(3) we assume hyperbolicity and fix a basis $r_1, \dots, r_N$ of $\mathbb{R}^N$ consisting of eigenvectors of $A$ and eigenvalues $\lambda_1 \le \dots \le \lambda_N$ with $Ar_i = \lambda_ir_i$. Such a basis is given by (4) of the entry on eigenvector bases. Let $R$ be the matrix with columns $r_1, \dots, r_N$ and $\ell_i$ the $i$-th row of $R^{-1}$; for $s \in \mathbb{R}^N$ we call $\ell_is$ the $i$-th **characteristic variable** of $s$. Thus
$$
\begin{aligned}
s &= (\ell_1s)r_1 + \dots + (\ell_Ns)r_N, \\
\ell_i(As) &= \lambda_i(\ell_is).
\end{aligned}
$$
Put $\Lambda = \max_i |\lambda_i|$.

1. (Smooth solutions) If $f : \mathbb{R} \to \mathbb{R}^N$ is continuously differentiable, there is exactly one function that is a solution in $\mathbb{R}^2$ with $u(x, 0) = f(x)$ for all $x$, namely
   $$
   u(x, t) = \sum_{i=1}^{N} \bigl(\ell_if(x - \lambda_it)\bigr)\,r_i.
   $$
   The restriction of this formula is also the only function that is continuous on $\{t \ge 0\}$, a solution in $\{t > 0\}$, and has initial value $f$.
2. (Weak solutions) Let all components of $f : \mathbb{R} \to \mathbb{R}^N$ be bounded and integrable on every box.
   - (i) The function given by the formula of (1) on $E_\infty$ is a weak solution with initial value $f$.
   - (ii) If $0 < T \le \infty$, $v$ is a weak solution on $E_T$ and $v(\cdot, 0)$ is almost equal to $f$, then $v$ is almost equal to this solution on $E_T$.
   - (iii) For $v$ as in (ii) and all $t \in [0, T)$, $R > 0$,
     $$
     \begin{aligned}
     &\sum_{i=1}^{N} \int_{-R}^{R} |\ell_iv(x, t)|\,dx \\
     &\quad \le \sum_{i=1}^{N} \int_{-R - \Lambda t}^{R + \Lambda t} |\ell_if(x)|\,dx.
     \end{aligned}
     $$
3. (Riemann problem) Let $f_l, f_r \in \mathbb{R}^N$ and let $f$ be $f_l$ for $x < 0$ and $f_r$ for $x \ge 0$. With $\alpha_i = \ell_i(f_r - f_l)$ the formula of (1) reads
   $$
   u(x, t) = f_l + \sum_{i\,:\,\lambda_it \le x} \alpha_ir_i.
   $$
   If $\mu_1 < \dots < \mu_q$ are the distinct eigenvalues in order, then for $t > 0$ the function $u$ is constant in each of the $q + 1$ regions separated by the lines $x = \mu_jt$, and its jump across $x = \mu_jt$ is the sum of $\alpha_ir_i$ over the $i$ with $\lambda_i = \mu_j$. This jump is $0$ or an eigenvector of $A$ belonging to $\mu_j$.
4. (Acoustics) Let $K$, $\rho$ be positive, $c = \sqrt{K/\rho}$ and $Z = \rho c$. The system for the pressure $p$ and the velocity $v$
   $$
   \begin{aligned}
   \partial_2p + K\,\partial_1v &= 0, \\
   \partial_2v + \rho^{-1}\,\partial_1p &= 0
   \end{aligned}
   $$
   is hyperbolic. Its eigenvalues are $-c$, $c$ and its eigenvectors are $(-Z, 1)$, $(Z, 1)$.
   - (i) The solution of (1), (2) with initial value $(p_0, v_0)$ is
     $$
     \begin{aligned}
     p &= \tfrac{1}{2}\bigl(p_0(x + ct) \\
     &\qquad + p_0(x - ct)\bigr) \\
     &\quad - \tfrac{Z}{2}\bigl(v_0(x + ct) \\
     &\qquad - v_0(x - ct)\bigr), \\
     v &= \tfrac{1}{2}\bigl(v_0(x + ct) \\
     &\qquad + v_0(x - ct)\bigr) \\
     &\quad - \tfrac{1}{2Z}\bigl(p_0(x + ct) \\
     &\qquad - p_0(x - ct)\bigr).
     \end{aligned}
     $$
   - (ii) If $p_0$, $v_0$ are twice continuously differentiable, $p$ is a solution of $\partial_2\partial_2p = c^2\,\partial_1\partial_1p$, and this formula is d'Alembert's expression for $p_0$ and $-Kv_0'$.
5. (Nonreal eigenvalues) Let $a$, $b$ be real with $b > 0$ and let $p, q \in \mathbb{R}^N$, not both $0$, satisfy $Ap = ap - bq$ and $Aq = bp + aq$. Such $a$, $b$, $p$, $q$ exist if the characteristic polynomial of $A$ has a nonreal complex root. Then $p \ne 0$. For each natural number $m$ write $\theta = m(x - at)$ and put
   $$
   \begin{aligned}
   &u_m(x, t) \\
   &\quad = e^{bmt - \sqrt{m}}\bigl(\cos\theta\,p - \sin\theta\,q\bigr).
   \end{aligned}
   $$
   Then $u_m$ is a smooth solution in $\mathbb{R}^2$. For every $k \ge 0$ the $k$-th derivative of $u_m(x, 0)$ in $x$ tends to $0$ uniformly on $\mathbb{R}$ as $m \to \infty$, but $\sup_x \lVert u_m(x, t) \rVert \to \infty$ for every $t > 0$.
6. (Real eigenvalues without diagonalizability) Let $\lambda$ be real and $A = \begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix}$.
   - (i) Let $f = (f_1, f_2)$ be continuously differentiable. A function that is a solution in $\mathbb{R}^2$ with $u(x, 0) = f(x)$ exists exactly when $f_2$ is twice continuously differentiable. The solution is then unique and
     $$
     \begin{aligned}
     u_1(x, t) &= f_1(x - \lambda t) \\
     &\quad - t\,f_2'(x - \lambda t), \\
     u_2(x, t) &= f_2(x - \lambda t).
     \end{aligned}
     $$
   - (ii) If $f_1 = 0$ and $f_2$ is $0$ for $x < 0$ and $1$ for $x \ge 0$, there is no $T > 0$ for which a weak solution on $E_T$ with initial value $f$ exists.
:::

## 직관

방정식 하나 $\partial_2u + \lambda\,\partial_1u = 0$은 그래프를 빠르기 $\lambda$로 옮깁니다. 미지함수가 여럿이고 서로 얽혀 있으면 성분 하나하나가 그렇게 옮겨 가지는 않습니다. 그러나 고유벡터의 방향으로 재면 얽힘이 풀립니다. $i$번째 특성변수는 저마다 빠르기 $\lambda_i$로 옮겨 갈 뿐입니다. 그래서 푸는 순서는 셋입니다. 자료를 특성변수로 나누고, 하나씩 옮기고, 다시 더합니다.

계단 모양의 자료에서는 도약 하나가 빠르기가 다른 도약 여럿으로 갈라질 수 있습니다. 갈라진 도약의 방향이 고유벡터라는 것은 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]이 $A(u^+ - u^-) = \lambda(u^+ - u^-)$라는 식이 된 것입니다.

(5)와 (6)은 대각화가 왜 필요한지 보여 줍니다. 고윳값이 실수가 아니면 잔물결이 잘수록 빨리 자랍니다. 눈에 보이지 않을 만큼 작은 잔물결이 금세 커지므로 자료를 재서 미래를 말할 수 없습니다. 고윳값이 실수이지만 고유벡터가 모자라면 덜 나쁩니다. 자라는 빠르기는 시각에 비례하는 정도이지만, 해가 자료의 한 성분의 도함수에 기대므로 그 성분에 도약이 있으면 약한 해조차 없을 수 있습니다.

## 증명

:::idea
$w_i = \ell_iu$로 바꾸면 방정식이 수송방정식 $N$개가 된다. 약한 해의 유일성은 시험함수를 특성직선을 따라 옮겨 가는 모양으로 잡으면 나온다. 그러면 시각 구간 꼴의 오른쪽이 없어진다. (6)의 (ii)도 같은 시험함수를 쓴다.
:::

:::hint
$\chi \in C_c^1(\mathbb{R})$에 대하여 $\varphi(x, t) = \chi(x - \lambda_it)$이면 $\partial_2\varphi + \lambda_i\,\partial_1\varphi = 0$이다.
:::

:::hint
(6)의 (ii)에서 $0 \le \chi \le 1$, $\chi(0) = 1$이고 $[-\delta, \delta]$ 밖에서 $0$인 $\chi$를 넣고 $\delta$를 줄여 본다.
:::

:::proof
"약한 해 (1)"은 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 번호, "이어짐 (1)"은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 번호, "수송 (1)"은 [[transport-equation|수송방정식]]의 번호이다. $RR^{-1}$과 $R^{-1}R$이 단위행렬이므로 $s = \sum_i (\ell_is)r_i$이고, $As = \sum_i \lambda_i(\ell_is)r_i$이므로 $\ell_i(As) = \lambda_i(\ell_is)$이다.

**(1).** 연속미분가능한 $u$에 대하여 $w_i = \ell_iu$로 두면 $u = \sum_i w_ir_i$이고, $\partial_2u + A\,\partial_1u = \sum_i (\partial_2w_i + \lambda_i\,\partial_1w_i)r_i$이다. $r_1, \dots, r_N$이 기저이므로 $u$가 해인 것은 정확히 모든 $i$에서 $w_i$가 $\partial_2w_i + \lambda_i\,\partial_1w_i = 0$의 해일 때이다. $w_i$의 초깃값은 $\ell_if$이다. 수송 (2)에 의해 $w_i(x, t) = \ell_if(x - \lambda_it)$이고, 경계까지 연속인 해는 수송 (4)에 의해 같은 식이다.

**(2)의 (i).** $g_i = \ell_if$는 유계이고 상자마다 적분가능하다. [[mollification-of-integrable-functions|상자마다 적분가능한 함수의 평행이동과 매끄럽게 하기]]의 (4)에 의해 $w_i(x, t) = g_i(x - \lambda_it)$는 $\mathfrak{B}_\infty$의 원소이고, $u = \sum_i w_ir_i$의 성분도 이어짐 (1)에 의해 그렇다. $u(x, 0) = \sum_i g_i(x)r_i = f(x)$이다. $Au = \sum_i \lambda_iw_ir_i$이므로, 모든 $\varphi \in C_c^1(G_\infty)$와 $i$에서
$$
\int_{G_\infty} w_i\,(\partial_2\varphi + \lambda_i\,\partial_1\varphi) = 0
$$
을 보이면 된다. $\psi(y, t) = \varphi(y + \lambda_it, t)$로 두면 $\psi \in C_c^1(G_\infty)$이고 $\partial_2\psi$의 값은 대응하는 점에서의 $\partial_2\varphi + \lambda_i\,\partial_1\varphi$이다. $(y, t)$를 $(y + \lambda_it, t)$로 보내는 선형사상의 행렬식은 $1$이므로 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)과 (5)에 의해 왼쪽은 $\int_{G_\infty} g_i(y)\,\partial_2\psi(y, t)$이다. $0 < a < b$를 $t \notin [a, b]$이면 $\psi = 0$이 되게 잡는다. $(y, t)$에서의 값이 $g_i(y)$인 함수와 $\partial_2\psi$는 이어짐 (2)의 (i)에 의해 $\mathfrak{B}_\infty$의 원소이므로 이어짐 (1)과 (2)의 (iii)에 의해 이 적분은 $\int_a^b P_1(t)\,dt$이다. 여기서 $P_1(t) = \int_{\mathbb{R}} g_i(y)\,\partial_2\psi(y, t)\,dy$이다. $P(t) = \int_{\mathbb{R}} g_i(y)\psi(y, t)\,dy$라 하자. $\partial_2\psi$는 콤팩트 집합 밖에서 $0$인 연속함수이므로 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이고, [[mean-value-theorem|평균값 정리]]에 의해 $k \to 0$일 때 $(\psi(y, t + k) - \psi(y, t))/k$는 $y$에 대하여 고르게 $\partial_2\psi(y, t)$로 간다. $g_i$가 유계이고 $y$가 유계 구간 밖이면 모두 $0$이므로 $P' = P_1$이다. 이어짐 (2)의 (ii)에 의해 $P_1$은 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해 적분은 $P(b) - P(a) = 0$이다.

**(2)의 (ii).** $v$가 가정대로이고 $z_i = \ell_iv$라 하자. $0 < t_1 < T$이고 $\chi \in C_c^1(\mathbb{R})$이다. [[smooth-bump-functions|범프 함수]]의 (4)에 의해 $[0, t_1]$에서 $1$이고 어떤 유계 구간 밖에서 $0$인 매끄러운 $\beta : \mathbb{R} \to \mathbb{R}$가 있다. $\varphi(x, t) = \chi(x - \lambda_it)\beta(t)$는 $C_c^1(\mathbb{R}^2)$의 원소이고, $0 < t < t_1$에서 $\partial_1\varphi = \chi'(x - \lambda_it)$, $\partial_2\varphi = -\lambda_i\,\chi'(x - \lambda_it)$이다. 약한 해 (1)을 $t_0 = 0$과 $t_1$에서 성분마다 쓰고 $\ell_i$의 성분을 곱하여 더한다. $z_i(\cdot, 0)$은 $g_i$와 거의 같고 $\ell_i(Av) = \lambda_iz_i$이므로, 오른쪽의 피적분함수는 $z_i(\partial_2\varphi + \lambda_i\,\partial_1\varphi) = 0$이고,
$$
\begin{aligned}
&\int_{\mathbb{R}} z_i(x, t_1)\,\chi(x - \lambda_it_1)\,dx \\
&\quad = \int_{\mathbb{R}} g_i(x)\chi(x)\,dx
\end{aligned}
$$
이다. 왼쪽에서 $x = y + \lambda_it_1$로 바꾸면 $k(y) = z_i(y + \lambda_it_1, t_1) - g_i(y)$가 모든 $\chi \in C_c^1(\mathbb{R})$에서 $\int k\chi = 0$을 만족한다. $k$가 $y_0$에서 연속이고 $k(y_0) \ne 0$이면 $y_0$의 둘레에서 $k$의 부호가 일정하고 $|k| \ge |k(y_0)|/2$이므로, 그 둘레 밖에서 $0$이고 $y_0$에서 $1$인 범프 함수를 $\chi$로 두어 모순을 얻는다. 그래서 $k$가 연속인 모든 점에서 $k = 0$이다. 특히 $z_i(\cdot, t_1)$과 $w_i(\cdot, t_1)$이 모두 연속인 점에서 두 값이 같다. 시각 $0$에서도 그렇다. $z_i(\cdot, 0)$과 $g_i$가 거의 같으므로, 둘 다 연속인 점에서 값이 다르면 $|z_i(\cdot, 0) - g_i|$의 적분이 양수가 되기 때문이다. 이어짐 (4)에 의해 $z_i$와 $w_i$는 $E_T$에서 거의 같고, $v = \sum_i z_ir_i$와 $u = \sum_i w_ir_i$도 거의 같다.

**(2)의 (iii).** $z_i(\cdot, t)$와 $g_i(\cdot - \lambda_it)$가 거의 같으므로 $\int_{-R}^{R} |z_i(x, t)|\,dx = \int_{-R - \lambda_it}^{R - \lambda_it} |g_i(y)|\,dy$이고, 적분 구간이 $[-R - \Lambda t, R + \Lambda t]$에 포함된다. $i$에 대하여 더한다.

**(3).** $\ell_if(y)$는 $y < 0$이면 $\ell_if_l$, $y \ge 0$이면 $\ell_if_l + \alpha_i$이다. $y = x - \lambda_it$를 넣고 $r_i$를 곱하여 더하면 식이 나온다. $t > 0$일 때 $\lambda_it \le x$인 $i$의 집합은 $x/t$가 $\mu_j$를 지날 때만 바뀌고, 그때 $\lambda_i = \mu_j$인 $i$들이 더해진다. 그 $r_i$들은 $\ker(A - \mu_jI)$의 원소이므로 도약도 그렇다.

**(4).** 계수행렬을 $(\mp Z, 1)$에 곱하면 $(K, \mp Z/\rho) = (K, \mp c)$이고, $K = \rho c^2 = Zc$이므로 이것은 $\mp c\,(\mp Z, 1)$이다. 고윳값이 서로 다르므로 두 고유벡터는 기저이다. $(p, v) = w_1(-Z, 1) + w_2(Z, 1)$을 풀면 $w_1 = (Zv - p)/(2Z)$, $w_2 = (Zv + p)/(2Z)$이다. (1)의 식에서 $w_1$은 $x + ct$, $w_2$는 $x - ct$에서의 초깃값이고, $p = Z(w_2 - w_1)$, $v = w_1 + w_2$에 넣으면 (i)이다. (ii)에서 $K/c = Z$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]에 의해
$$
\begin{aligned}
&\frac{1}{2c}\int_{x - ct}^{x + ct} \bigl(-Kv_0'(y)\bigr)\,dy \\
&\quad = -\frac{Z}{2}\bigl(v_0(x + ct) - v_0(x - ct)\bigr)
\end{aligned}
$$
이다. 따라서 (i)의 $p$는 달랑베르 식이고, [[dalembert-formula|달랑베르 공식]]의 (1)에 의해 파동방정식의 해이다.

**(5).** $A$의 특성다항식에 실수가 아닌 복소수 근이 있으면, [[eigenvalues-of-complexified-real-matrix|실행렬을 옮긴 복소 행렬의 고윳값]]의 (2)와 (4)에 의해 허수부가 양수인 근 $a + bi$와 그것에 속하는 복소 고유벡터가 있다. 그 실수부를 $p$, 허수부를 $q$라 하고 $A(p + iq) = (a + bi)(p + iq)$의 실수부와 허수부를 나누면 진술의 두 식이다. 이제 $a$, $b$, $p$, $q$가 진술과 같다고 하자. $p = 0$이면 $0 = Ap = -bq$이므로 $q = 0$이 되어 가정에 어긋난다. $e = e^{bmt - \sqrt{m}}$으로 쓰면
$$
\begin{aligned}
\partial_2u_m &= mb\,e\,(\cos\theta\,p - \sin\theta\,q) \\
&\quad + ma\,e\,(\sin\theta\,p + \cos\theta\,q), \\
A\,\partial_1u_m &= -m\,e\,\sin\theta\,(ap - bq) \\
&\quad - m\,e\,\cos\theta\,(bp + aq)
\end{aligned}
$$
이고 더하면 $p$와 $q$의 계수가 모두 $0$이다. $u_m(x, 0)$의 $k$번째 도함수의 노름은 $m^ke^{-\sqrt{m}}(\lVert p \rVert + \lVert q \rVert)$ 이하이고 이것은 $0$으로 간다. $t > 0$이면 $x = at$에서 $\theta = 0$이므로 $\lVert u_m(at, t) \rVert = e^{bmt - \sqrt{m}}\lVert p \rVert \to \infty$이다.

**(6)의 (i).** $u$가 해이면 $u_2$는 $\partial_2u_2 + \lambda\,\partial_1u_2 = 0$의 해이므로 $u_2(x, t) = f_2(x - \lambda t)$이다. $u_1$은 $\partial_2u_1 + \lambda\,\partial_1u_1 = -\partial_1u_2$의 해이고 오른쪽은 특성직선 $x = \xi + \lambda t$ 위에서 상수 $-f_2'(\xi)$이다. 수송 (1)에 의해 $u_1(\xi + \lambda t, t) = f_1(\xi) - t\,f_2'(\xi)$이고, 이것이 진술의 식이다. $t = 1$에서 $f_2'(x - \lambda) = f_1(x - \lambda) - u_1(x, 1)$은 $x$에 대하여 연속미분가능하므로 $f_2$는 두 번 연속미분가능하다. 거꾸로 $f_2$가 그러면 진술의 함수는 연속미분가능하고, 대입하면 $\partial_2u_1 + \lambda\,\partial_1u_1 = -f_2'(x - \lambda t) = -\partial_1u_2$이다.

**(6)의 (ii).** 그런 약한 해 $u$가 있다고 하자. 둘째 성분의 식은 방정식 $\partial_2u_2 + \lambda\,\partial_1u_2 = 0$의 약한 해의 식이므로 (2)의 (ii)($N = 1$)에 의해 $u_2$는 $x < \lambda t$에서 $0$, $x \ge \lambda t$에서 $1$인 함수와 거의 같다. $0 < t_1 < T$이고 $|u_1| \le M$이라 하자. (2)의 (ii)의 증명에서처럼 $\varphi(x, t) = \chi(x - \lambda t)\beta(t)$로 첫째 성분의 식을 쓴다. 첫째 유량은 $\lambda u_1 + u_2$이고 $f_1 = 0$이므로
$$
\begin{aligned}
&\int_{\mathbb{R}} u_1(x, t_1)\,\chi(x - \lambda t_1)\,dx \\
&\quad = \int_0^{t_1}\!\int_{\mathbb{R}} u_2(x, t)\,\chi'(x - \lambda t)\,dx\,dt \\
&\quad = \int_0^{t_1}\!\int_0^\infty \chi'(y)\,dy\,dt = -t_1\chi(0)
\end{aligned}
$$
이다. $\delta > 0$에 대하여 $0 \le \chi \le 1$, $\chi(0) = 1$이고 $[-\delta, \delta]$ 밖에서 $0$인 범프 함수를 넣으면 왼쪽의 절댓값은 $2\delta M$ 이하이므로 $t_1 \le 2\delta M$이다. $\delta$가 임의의 양수이므로 $t_1 \le 0$이 되어 모순이다.
:::

## 예시와 반례

:::example[정지한 기체의 한쪽만 눌려 있을 때]
음향 방정식에서 $K = 4$, $\rho = 1$이면 $c = 2$, $Z = 2$입니다. 처음에 기체는 멈추어 있고 $x < 0$의 압력이 $3$, $x \ge 0$의 압력이 $1$이라 합시다. 도약은 $f_r - f_l = (-2, 0)$입니다.

먼저 도약을 고유벡터로 나눕니다. $\alpha_1(-2, 1) + \alpha_2(2, 1) = (-2, 0)$을 풀면 $\alpha_1 = \frac{1}{2}$, $\alpha_2 = -\frac{1}{2}$입니다. 다음으로 왼쪽 상태에 차례로 더합니다. 가운데 상태는 $(3, 0) + \frac{1}{2}(-2, 1) = (2, \frac{1}{2})$이고, 여기에 $-\frac{1}{2}(2, 1)$을 더하면 $(1, 0)$으로 오른쪽 상태가 됩니다. 마지막으로 빠르기를 붙입니다.
$$
(p, v) = \begin{cases} (3, 0) & (x < -2t) \\ (2, \tfrac{1}{2}) & (-2t \le x < 2t) \\ (1, 0) & (x \ge 2t) \end{cases}
$$
눌린 쪽의 압력이 풀리면서 가운데 기체가 오른쪽으로 움직이기 시작합니다. (4)의 식에 넣어도 가운데의 압력은 $\frac{1}{2}(1 + 3) = 2$, 속도는 $-\frac{1}{4}(1 - 3) = \frac{1}{2}$입니다.
:::

:::example[방정식이 셋이고 빠르기가 겹칠 때]
$A = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$의 고윳값은 $-1, 1, 1$이고, $r_1 = (1, -1, 0)$, $r_2 = (1, 1, 0)$, $r_3 = (0, 0, 1)$로 잡을 수 있습니다. $f_l = (0, 0, 0)$, $f_r = (2, 0, 5)$이면 $(2, 0, 5) = r_1 + r_2 + 5r_3$입니다. 서로 다른 빠르기는 둘이므로 상태는 셋입니다. $x = -t$에서 $(1, -1, 0)$만큼, $x = t$에서 $(1, 1, 5)$만큼 뜁니다. 빠르기 $1$의 고유벡터를 $r_2 + r_3$과 $r_3$으로 달리 잡아도 도약 $(1, 1, 5)$는 바뀌지 않습니다.
:::

:::counterexample[회전하는 계수행렬]
$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이면 $p = (1, 0)$, $q = (0, -1)$에서 $Ap = (0, 1) = -q$, $Aq = (1, 0) = p$이므로 (5)의 $a = 0$, $b = 1$인 경우입니다. 해는
$$
\begin{aligned}
&u_m(x, t) \\
&\quad = e^{mt - \sqrt{m}}\,(\cos mx,\ \sin mx)
\end{aligned}
$$
입니다. $m = 100$이면 처음 크기는 $e^{-10}$이지만 시각 $1$에는 $e^{90}$입니다. 식을 미분해 합치면 두 성분이 모두 라플라스 방정식을 만족합니다. 시각이 들어 있는 것처럼 적혀 있어도 초깃값 문제로 풀 방정식이 아닙니다.
:::

## 확인 질문

:::check[$A$가 대칭행렬이면 (1)–(3)을 쓸 수 있는가?]
쓸 수 있습니다. 실대칭행렬은 [[spectral-theorem|스펙트럼 정리]]에 의해 실수 위에서 대각화됩니다. 이때 길이가 $1$이고 서로 수직인 고유벡터를 잡으면 $\ell_i$는 $r_i$를 눕힌 것이어서 역행렬을 따로 구할 필요가 없습니다.
:::

:::check[음향의 리만 문제에서 도약이 하나만 생기는 자료는 어떤 것인가?]
$f_r - f_l$이 고유벡터의 $0$이 아닌 실수배인 자료입니다. 곧 속도의 도약이 $0$이 아니고 압력의 도약이 그 $Z$배이면 빠르기 $c$의 도약 하나만, $-Z$배이면 빠르기 $-c$의 도약 하나만 생깁니다.
:::
