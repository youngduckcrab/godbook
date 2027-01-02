---
title: 유계 영역의 디리클레 문제
title_en: The Dirichlet Problem for the Heat Equation on a Bounded Domain
aliases: [유계 영역의 열방정식, 열방정식의 초기–경계값 문제, 열방정식의 고유함수 전개, 고유함수 급수의 해, initial-boundary value problem for the heat equation, eigenfunction expansion for the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35K20", "35K05", "35C10"]
level: grad
summary: "경계를 온도 0으로 묶어 둔 유계 영역의 온도는 라플라시안의 고유함수로 펼친 급수이다. 경계의 모든 점에 바깥에서 공이 닿으면 처음 온도가 연속이고 경계에서 0일 때 닫힌 영역에서 연속인 해가 정확히 하나 있다. 영역의 모양과 처음 온도의 연속을 가정하지 않아도 급수는 매끄러운 해를 준다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, interior-and-closure, boundary, continuous-map, connected-space, heat-equation-in-n-variables, smooth-map-on-a-subset, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, mollification-in-l2, orthonormal-basis-of-a-hilbert-space, dirichlet-eigenvalues-of-a-bounded-open-set, first-dirichlet-eigenfunction, boundary-continuity-by-barriers, bounds-for-dirichlet-eigenfunctions, maximum-principle-for-parabolic-equations, interior-regularity-for-the-heat-equation, weierstrass-m-test, uniform-limit-of-continuous-maps, classical-solvability-of-the-poisson-problem, laplacian-eigenvalues-on-a-disc, harmonic-function-in-rn, continuous-function-with-divergent-fourier-series]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Maximum Principle 절의 유일성 따름정리 (heat.tex:1040–1060), Separation of Variables 절의 첫 예와 뒤의 Remark (heat.tex:1066–1323), 정사각형의 예 (heat.tex:1526–1627)"
    checked: original
    note: "출처는 유일성을 약한 최대 원리에서 얻고, 구간에서 사인 급수로 해를 만든다. 예시 '정사각형 판의 식는 모양'은 처음 온도가 고유함수 두 개의 합인 출처의 정사각형 예와 같은 발상이다(출처의 경계 조건은 두 변에서만 온도 0 이고 나머지 두 변은 단열이다). 진술의 틀은 이것을 n 차원의 유계 영역으로 옮긴 것이고, 존재와 수렴의 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.2.2 Heat conduction in a finite rod (pp.137–138)"
    checked: original
    note: "출처는 구간에서 사인 급수의 해를 적고, 처음 온도가 유계이면 t > 0 에서 항별로 몇 번이든 미분할 수 있다는 것과 처음 값까지 맞으려면 처음 온도가 끝에서 0 이라는 등의 조건이 더 필요하다는 것을 말한다. 예시 '경계와 맞지 않는 처음 온도'는 이것과 같은 발상이다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 1, Example 1.1 (pp.9–10)"
    checked: original
    note: "출처는 대칭행렬이 주는 연립 상미분방정식에서 긴 시간에는 첫 고유벡터의 성분이 남고 그 빠르기를 둘째 고윳값과의 차가 정한다는 것을 적는다. (4)는 같은 사실을 열방정식에서 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. 연결이 아니어도 된다. $\overline{\Omega}$와 $\partial\Omega$는 [[interior-and-closure|폐포]]와 [[boundary|경계]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다. 디리클레 고윳값 $(\lambda_k)_{k \in \mathbb{N}}$, 정규직교 기저 $(e_k)$, $J_\Omega U_k = e_k$인 매끄러운 함수 $U_k$는 [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 것이고, $\max|f|$는 $|f|$의 최댓값이다. 열방정식 $\partial_tu = \operatorname{lap}u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

(1)–(4)에서는 $\Omega$가 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족하고, $f : \overline{\Omega} \to \mathbb{R}$가 연속이며 $\partial\Omega$에서 $0$이라고 가정한다. $c_k = \langle J_\Omega f, e_k \rangle = \int_\Omega fU_k$이고, $\partial\Omega$에서 $U_k = 0$으로 둔다.

1. (**존재와 유일성**) 다음을 모두 만족하는 연속함수 $u : \overline{\Omega} \times [0, \infty) \to \mathbb{R}$가 정확히 하나 있다. $u$는 $\Omega \times (0, \infty)$에서 열방정식의 해이고, $x \in \partial\Omega$, $t \ge 0$이면 $u(x, t) = 0$이며, $x \in \overline{\Omega}$이면 $u(x, 0) = f(x)$이다. 이 $u$를 $f$의 **열흐름**이라 한다. $T > 0$일 때 $\overline{\Omega} \times [0, T]$에서 연속이고 $\Omega \times (0, T)$에서 해이며 같은 경계값과 초깃값을 갖는 함수도 $u$를 제한한 것뿐이다.
2. (**급수**) $x \in \overline{\Omega}$, $t > 0$이면
   $$
   u(x, t) = \sum_{k=1}^{\infty} c_k\,e^{-\lambda_kt}\,U_k(x)
   $$
   이다. 급수는 모든 $\tau > 0$에서 $\overline{\Omega} \times [\tau, \infty)$ 위에서 절대수렴하고 고르게 수렴한다. $u$는 $\Omega \times (0, \infty)$에서 매끄럽다.
3. (**크기와 비교**) $|u(x, t)| \le \max|f|$이다. $g$가 $f$와 같은 조건을 만족하고 $f \le g$이면 $f$의 열흐름은 $g$의 열흐름을 넘지 않는다. $f$에 대한 열흐름은 선형이다.
4. (**긴 시간**) $m$을 $\lambda_1$의 중복도, 곧 $\lambda_k = \lambda_1$인 $k$의 개수라 하자. $\Omega$만으로 정해지는 실수 $C_\Omega$가 있어 $x \in \overline{\Omega}$, $t \ge 1$에서
   $$
   \begin{aligned}
   &\Bigl|u(x, t) - e^{-\lambda_1t}\sum_{k=1}^{m} c_kU_k(x)\Bigr| \\
   &\quad \le C_\Omega\,\lVert J_\Omega f \rVert\,e^{-\lambda_{m+1}t}
   \end{aligned}
   $$
   이다. $\Omega$가 [[connected-space|연결]]이면 $m = 1$이고 $U_1$은 $\Omega$에서 $0$이 되지 않는다.
5. (**거친 처음 온도**) 여기서는 $\Omega$가 바깥 공 조건을 만족한다고 가정하지 않는다. $h \in \mathbf{L}^2(\Omega)$이고 $c_k = \langle h, e_k \rangle$라 하자. 급수
   $$
   u(x, t) = \sum_{k=1}^{\infty} c_k\,e^{-\lambda_kt}\,U_k(x)
   $$
   는 모든 $\tau > 0$에서 $\Omega \times [\tau, \infty)$ 위에서 절대수렴하고 고르게 수렴한다. 특히 $\Omega \times (0, \infty)$의 콤팩트 집합마다 고르게 수렴하며, $u$는 $\Omega \times (0, \infty)$에서 매끄러운 열방정식의 해이다. 모든 $t > 0$에서 $x$에서의 값이 $u(x, t)$인 함수는 유계이고
   $$
   J_\Omega u(\cdot, t) = \sum_{k=1}^{\infty} c_k\,e^{-\lambda_kt}\,e_k
   $$
   이며, $t \to 0+$일 때 이것은 $\mathbf{L}^2(\Omega)$에서 $h$로 수렴한다. $u$는 고유벡터 $(e_k)$를 어떻게 잡아도 같고, $x \in \Omega$에서 (4)의 부등식이 $f$의 자리에 $h$를 넣어 성립한다. 이 $u$를 $h$의 **열흐름**이라 한다. $h = J_\Omega f$이고 (1)의 가정이 성립하면 (1)의 열흐름과 $\Omega \times (0, \infty)$에서 같다.
:::

:::english
Let $n$ be a natural number and $\Omega$ a nonempty bounded open subset of $\mathbb{R}^n$, not necessarily connected. Let $(\lambda_k)$, $(e_k)$ and $(U_k)$ be the Dirichlet eigenvalues of $\Omega$, an orthonormal basis of eigenvectors and the smooth functions with $J_\Omega U_k = e_k$.

In (1)–(4) assume that $\Omega$ satisfies the exterior ball condition at every point of $\partial\Omega$ and that $f : \overline{\Omega} \to \mathbb{R}$ is continuous with $f = 0$ on $\partial\Omega$. Put $c_k = \langle J_\Omega f, e_k \rangle$ and $U_k = 0$ on $\partial\Omega$.

1. (**Existence and uniqueness**) There is exactly one continuous $u : \overline{\Omega} \times [0, \infty) \to \mathbb{R}$ that solves the heat equation in $\Omega \times (0, \infty)$, vanishes on $\partial\Omega \times [0, \infty)$ and satisfies $u(x, 0) = f(x)$. It is called the heat flow of $f$. On $\overline{\Omega} \times [0, T]$ with $T > 0$ the restriction of $u$ is likewise the only solution.
2. (**Series**) For $x \in \overline{\Omega}$ and $t > 0$ we have $u(x, t) = \sum_k c_ke^{-\lambda_kt}U_k(x)$. The series converges absolutely and uniformly on $\overline{\Omega} \times [\tau, \infty)$ for every $\tau > 0$. The function $u$ is smooth in $\Omega \times (0, \infty)$.
3. (**Size and comparison**) $|u(x, t)| \le \max|f|$. If $g$ satisfies the same conditions as $f$ and $f \le g$, then the heat flow of $f$ does not exceed that of $g$. The heat flow is linear in $f$.
4. (**Large times**) Let $m$ be the multiplicity of $\lambda_1$. There is a constant $C_\Omega$ depending only on $\Omega$ such that for $x \in \overline{\Omega}$ and $t \ge 1$
   $$
   \begin{aligned}
   &\Bigl|u(x, t) - e^{-\lambda_1t}\sum_{k=1}^{m} c_kU_k(x)\Bigr| \\
   &\quad \le C_\Omega\,\lVert J_\Omega f \rVert\,e^{-\lambda_{m+1}t} .
   \end{aligned}
   $$
   If $\Omega$ is connected, then $m = 1$ and $U_1$ has no zero in $\Omega$.
5. (**Rough initial data**) Here the exterior ball condition is not assumed. Let $h \in \mathbf{L}^2(\Omega)$ and $c_k = \langle h, e_k \rangle$. The series $u(x, t) = \sum_k c_ke^{-\lambda_kt}U_k(x)$ converges absolutely and uniformly on $\Omega \times [\tau, \infty)$ for every $\tau > 0$, in particular uniformly on compact subsets of $\Omega \times (0, \infty)$, and $u$ is a smooth solution of the heat equation in $\Omega \times (0, \infty)$. For every $t > 0$ the function $u(\cdot, t)$ is bounded, $J_\Omega u(\cdot, t) = \sum_k c_ke^{-\lambda_kt}e_k$, and this tends to $h$ in $\mathbf{L}^2(\Omega)$ as $t \to 0+$. The function $u$ does not depend on the choice of $(e_k)$, and the inequality of (4) holds for $x \in \Omega$ with $h$ in place of $f$. It is called the heat flow of $h$. If $h = J_\Omega f$ and the assumptions of (1) hold, it agrees with the heat flow of (1) in $\Omega \times (0, \infty)$.
:::

## 직관

경계를 얼음에 대고 있는 물체가 식는 문제입니다. 처음 온도가 고유함수 $U_k$이면 답을 바로 압니다. 모양은 그대로이고 크기만 $e^{-\lambda_kt}$로 줄어듭니다. 방정식이 선형이므로 처음 온도를 고유함수들로 나누고 저마다 식게 한 뒤 다시 더하면 됩니다.

급수가 정말 해인지는 세 곳에서 따로 물어야 합니다. 안쪽에서는 $e^{-\lambda_kt}$이 워낙 빨리 줄어 걱정이 없습니다. 경계에서는 각 항이 $0$으로 가야 하고, 그것이 바깥 공 조건이 하는 일입니다. 처음 시각에서는 $e^{-\lambda_kt}$의 도움이 사라지므로 급수의 수렴만으로는 모자랍니다. 연속함수의 고유함수 급수가 점마다 수렴한다는 보장이 없기 때문입니다. 그래서 급수가 잘 수렴하는 매끄러운 함수에서 먼저 풀고, 최대 원리로 어림의 오차를 모든 시각에 걸쳐 한꺼번에 누릅니다.

(4)는 시간이 지나면 처음의 모양을 잊는다는 말입니다. 높은 고윳값의 부분이 먼저 사라지고, 연결인 영역에서는 첫 고유함수의 모양만 남습니다. 그때 남는 크기는 $c_1$ 하나로 정해집니다.

## 증명

:::idea
(5)를 먼저 보인다. 항의 크기를 $\lVert h \rVert C_n\lambda_k^{n/4}e^{-\lambda_k\tau}$로 누르고 안쪽 매끄러움 정리를 쓴다. (1)은 시험함수 $f$에서 급수가 $t = 0$까지 고르게 수렴하는 것을 쓰고, 일반의 $f$는 시험함수로 고르게 어림한다. 최대 원리가 어림을 해의 어림으로 옮긴다.
:::

:::hint
$e^{-\lambda_kt} \le e^{-\lambda_k\tau}$이고 $|c_k| \le \lVert h \rVert$이다. 어느 급수가 수렴하면 되는가?
:::

:::hint
$f$에서 $[-\varepsilon, \varepsilon]$에 드는 값을 $0$으로 누르면 콤팩트 집합 밖에서 $0$인 함수가 된다. $f$는 얼마나 바뀌는가?
:::

:::hint
(4)에서 $e^{-\lambda_kt} = e^{-\lambda_k/2}e^{-\lambda_k(t - 1/2)}$로 나누어라.
:::

:::proof
$C_n$은 고유함수의 크기 항목의 (1)의 상수이고, $\tau > 0$에 대하여
$$
A_\tau = \sum_{k=1}^{\infty} C_n\lambda_k^{n/4}e^{-\lambda_k\tau}
$$
로 둔다. 그 항목의 (4)에 의해 유한하다.

**(5).** $|c_k| \le \lVert h \rVert$이므로 $x \in \Omega$, $t \ge \tau$에서
$$
\begin{aligned}
&|c_ke^{-\lambda_kt}U_k(x)| \\
&\quad \le \lVert h \rVert\,C_n\lambda_k^{n/4}e^{-\lambda_k\tau}
\end{aligned}
$$
이고, [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 급수는 $\Omega \times [\tau, \infty)$에서 절대수렴하고 고르게 수렴하며 $|u| \le A_\tau\lVert h \rVert$이다. $\Omega \times (0, \infty)$의 콤팩트 집합에서 $t$는 양의 최솟값을 가지므로 수렴은 콤팩트 집합마다 고르다. 각 항은
$$
\begin{aligned}
&\partial_t(e^{-\lambda_kt}U_k) = -\lambda_ke^{-\lambda_kt}U_k \\
&\quad = \operatorname{lap}(e^{-\lambda_kt}U_k)
\end{aligned}
$$
이므로 열방정식의 매끄러운 해이다. 부분합도 해이고, [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (2)에 의해 $u$는 매끄러운 해이다.

$t > 0$을 고정하면 급수는 유계집합 $\Omega$에서 고르게 수렴하므로 $\mathbf{L}^2(\Omega)$에서도 수렴하고, $J_\Omega u(\cdot, t) = \sum_kc_ke^{-\lambda_kt}e_k$이다. [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)에 의해
$$
\begin{aligned}
&\lVert J_\Omega u(\cdot, t) - h \rVert^2 \\
&\quad = \sum_{k=1}^{\infty} (1 - e^{-\lambda_kt})^2c_k^2
\end{aligned}
$$
이다. $\varepsilon > 0$이면 $\sum_{k > N}c_k^2 < \varepsilon$인 $N$을 잡는다. 오른쪽은 $\sum_{k \le N}(1 - e^{-\lambda_kt})^2c_k^2 + \varepsilon$ 이하이고 앞의 유한합은 $t \to 0+$일 때 $0$으로 간다. 그러므로 $J_\Omega u(\cdot, t) \to h$이다.

같은 고윳값 $\lambda$를 갖는 $k$들의 $c_ke_k$의 합은 $h$를 $\lambda$의 고유공간에 정사영한 것이므로 기저에 따르지 않는다. 따라서 원소 $J_\Omega u(\cdot, t)$가 그렇고, $u(\cdot, t)$는 연속이므로 𝐋² 공간 항목의 (2)의 (iii)에 의해 함수도 그렇다.

**(1)의 유일성.** $T > 0$이고 두 함수가 $\overline{\Omega} \times [0, T]$에서 (1)의 조건을 만족하면 둘은 포물 경계에서 같으므로 [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (3)에 의해 같다. $T$는 아무 양수이다.

**(1)의 존재, $f \in C_c^\infty(\Omega)$일 때.** 시험함수의 집합 $C_c^\infty(\Omega)$와 $C_c(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. 고유함수의 크기 항목의 (3)에 의해 $\sum_k|c_k|\sup|U_k| < \infty$이므로 급수 $\sum_kc_ke^{-\lambda_kt}U_k(x)$는 $\overline{\Omega} \times [0, \infty)$에서 고르게 수렴한다. 그 항목의 (2)에 의해 각 항은 $\overline{\Omega} \times [0, \infty)$에서 연속이므로 합 $u$도 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)). $u$는 $\partial\Omega$에서 $0$이고, (3)에 의해 $t = 0$에서 $f$이며, (5)에 의해 $\Omega \times (0, \infty)$에서 해이다.

**(1)의 존재와 (2), 일반의 $f$.** 자연수 $q$에 대하여 $\overline{\Omega}$에서
$$
\begin{aligned}
f_q &= \max\Bigl\{f - \frac{1}{q},\,0\Bigr\} \\
&\quad + \min\Bigl\{f + \frac{1}{q},\,0\Bigr\}
\end{aligned}
$$
으로 둔다. $f_q$는 연속이고 $|f_q - f| \le 1/q$이며, $|f| \le 1/q$인 점에서 $0$이다. $\{x \in \overline{\Omega} : |f(x)| \ge 1/q\}$는 콤팩트 집합이고 $\partial\Omega$와 만나지 않으므로 $\Omega$에 포함된다. 따라서 $f_q \in C_c(\Omega)$이다. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (4)의 (iii)에 의해, 충분히 큰 모든 자연수 $l$에서 $f_q^{[1/l]} \in C_c^\infty(\Omega)$이고 $|f_q^{[1/l]} - f_q| \le 1/q$이다. 가장 작은 그런 $l$을 잡아 $h_q = f_q^{[1/l]}$이라 하면 $|h_q - f| \le 2/q$이다. 고르는 법을 정해 두었으므로 열 $(h_q)$를 얻는 데 선택이 필요 없다.

$u_q$를 $h_q$의 해라 하자. $u_q - u_r$는 초깃값이 $h_q - h_r$이고 경계에서 $0$인 해이므로 최대 원리의 (4)에 의해 $\overline{\Omega} \times [0, \infty)$에서 $|u_q - u_r| \le 2/q + 2/r$이다. 그러므로 $(u_q)$는 연속함수 $u$로 고르게 수렴한다. $u$는 경계에서 $0$이고 $u(x, 0) = f(x)$이며, 안쪽 매끄러움의 (2)에 의해 $\Omega \times (0, \infty)$에서 매끄러운 해이다.

$h_q$의 계수를 $c_k^{(q)}$라 하면 $|c_k^{(q)} - c_k| \le \lVert J_\Omega(h_q - f) \rVert$이다. $x \in \overline{\Omega}$, $t \ge \tau$에서
$$
\begin{aligned}
&\Bigl|u_q(x, t) - \sum_{k=1}^{\infty} c_ke^{-\lambda_kt}U_k(x)\Bigr| \\
&\quad \le A_\tau\,\lVert J_\Omega(h_q - f) \rVert
\end{aligned}
$$
이고 오른쪽은 $q \to \infty$일 때 $0$으로 간다. 따라서 $u$는 (2)의 급수와 같다. 급수의 수렴은 (5)의 어림이 $x \in \partial\Omega$에서도 성립하기 때문이다. 이것으로 (5)의 마지막 문장도 나온다.

**(3).** 첫 부등식은 최대 원리의 (4), 둘째는 (3)이다. 선형인 것은 유일성에서 나온다.

**(4).** $\lambda_k \ge \lambda_{m+1}$($k > m$)이고 $t \ge 1$이므로
$$
\begin{aligned}
&\sum_{k > m} |c_k|e^{-\lambda_kt}|U_k(x)| \\
&\ \le \lVert J_\Omega f \rVert\sum_{k > m} C_n\lambda_k^{n/4}e^{-\lambda_k/2} \\
&\qquad\qquad\quad \cdot e^{-\lambda_k(t - 1/2)} \\
&\ \le \lVert J_\Omega f \rVert\,A_{1/2}\,e^{\lambda_{m+1}/2}\,e^{-\lambda_{m+1}t}
\end{aligned}
$$
이다. $C_\Omega = A_{1/2}e^{\lambda_{m+1}/2}$이면 된다. (5)의 $h$에서도 같은 계산이다. $\Omega$가 연결이면 [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (1)에 의해 $m = 1$이고 $U_1$은 $0$이 되지 않는다.
:::

## 예시와 반례

:::example[정사각형 판의 식는 모양]
$\Omega = (0, \pi) \times (0, \pi)$이고 처음 온도가
$$
\begin{aligned}
f(x) &= \sin x_1\sin x_2 \\
&\quad + 3\sin(2x_1)\sin(3x_2)
\end{aligned}
$$
라 합시다. 볼록하므로 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)에 의해 바깥 공 조건이 성립합니다. 두 항은 고윳값이 $2$와 $13$인 고유함수이므로
$$
\begin{aligned}
u(x, t) &= e^{-2t}\sin x_1\sin x_2 \\
&\quad + 3e^{-13t}\sin(2x_1)\sin(3x_2)
\end{aligned}
$$
입니다. 처음에는 둘째 항이 세 배나 크지만 비는 $3e^{-11t}$으로 줄어 $t = 0.1$에서 이미 거의 같고($3e^{-1.1} = 0.999$), $t = 0.5$에서는 $0.012$입니다. 음수이던 곳도 양수가 됩니다.
:::

:::example[경계와 맞지 않는 처음 온도]
$f = 1$이면 경계에서 $0$이 아니므로 (1)을 쓸 수 없고, $\overline{\Omega} \times [0, \infty)$에서 연속인 해도 없습니다. 경계의 점 $p$에서 $u(p, 0)$은 $1$이면서 $0$이어야 하기 때문입니다. 그래도 $h = J_\Omega1$의 열흐름은 (5)에 의해 있고, $t > 0$에서 매끄러우며, $t \to 0+$에서 제곱평균의 뜻으로 $1$로 돌아갑니다. 바깥 공 조건이 있으면 $t > 0$인 동안은 경계까지 연속이고 경계에서 $0$입니다. 급수가 $\Omega \times [\tau, \infty)$에서 고르게 수렴하고 각 항이 경계에서 $0$으로 가기 때문입니다.
:::

:::counterexample[가운데 한 점을 뺀 원판]
$\Omega = B(0, 1) - \{0\} \subset \mathbb{R}^2$이고 $f(x) = \lVert x \rVert(1 - \lVert x \rVert)$라 합시다. $f$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$, 곧 원과 원점에서 $0$입니다. 그러나 (1)의 해는 없습니다.

그런 $u$가 있다고 합시다. $v$를 원판 $B(0, 1)$에서 $f$의 열흐름이라 하고 $w = u - v$로 둡니다. $|w| \le M$인 $M$이 있습니다. $0 < \varepsilon < 1$이면 $b(x) = M\ln(1/\lVert x \rVert)/\ln(1/\varepsilon)$은 [[harmonic-function-in-rn|조화함수]]의 (5)에 의해 시각에 무관한 해이고, 고리 $\varepsilon < \lVert x \rVert < 1$의 포물 경계에서 $|w| \le b$입니다. 비교 원리에 의해 고리 안에서 $|w| \le b$입니다. $x$를 고정하고 $\varepsilon \to 0$으로 보내면 $w(x, t) = 0$입니다. 곧 $\Omega$에서 $u = v$이고, 연속이므로 모든 $t$에서 $v(0, t) = u(0, t) = 0$이어야 합니다.

그런데 원판에 (4)를 쓰면 $t \to \infty$에서 $e^{\lambda_1t}v(0, t) \to c_1U_1(0)$이고, [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (5)에 의해 $U_1 > 0$으로 잡을 수 있으므로 $c_1 = \int fU_1 > 0$입니다. 모순입니다. 한 점은 열을 빼앗기에 너무 작습니다.
:::

## 확인 질문

:::check[Ω 가 크기가 같은 떨어진 두 공이면 (4)에서 m 은 얼마이고 무엇이 남나요?]
공 하나의 첫 고윳값이 두 번 나오므로 $m = 2$입니다. 두 공은 서로 열을 주고받지 못하므로 공마다 자기 몫의 계수가 남습니다. 한쪽 공에서만 $f$가 양수이고 다른 쪽에서는 $0$이면, 다른 쪽의 온도는 언제까지나 $0$입니다.
:::

:::check[(1)의 증명에서 급수가 t = 0 에서 f 로 수렴한다고 바로 말하지 않은 까닭은 무엇인가요?]
$f$가 연속이라는 것만으로는 $\sum_kc_kU_k(x)$가 점마다 수렴하는지 알 수 없습니다. 한 변수의 푸리에 급수에도 [[continuous-function-with-divergent-fourier-series|푸리에 급수가 한 점에서 발산하는 연속함수]]가 있습니다. 증명은 급수를 $t > 0$에서만 쓰고, $t = 0$에서의 연속은 시험함수의 해의 고른 극한으로 얻습니다.
:::
