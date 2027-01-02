---
title: 홀수 차원의 파동방정식
title_en: The Wave Equation in Odd Dimensions
aliases: [홀수 차원의 초깃값 문제의 해, 5차원의 파동방정식, 홀수 차원의 하위헌스 원리, wave equation in odd space dimensions, Huygens' principle in odd dimensions]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15", "35C15"]
level: grad
summary: 공간의 차원이 3 이상인 홀수일 때 파동방정식의 초깃값 문제의 해를 구면 평균과 그 도함수로 적는다. 한 점의 값은 구면 위의 자료와 그 도함수만으로 정해지고, 차원이 커질수록 자료에 더 많은 도함수가 필요하다.
requires: [wave-equation-in-several-dimensions, kirchhoff-formula-for-the-wave-equation, finite-propagation-speed-of-waves, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, symmetry-of-mixed-partial-derivatives, higher-derivative, mathematical-induction, finite-sum-of-reals, interval, norm-in-inner-product-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Higher Odd Dimensional Spaces 절, 항등식의 두 보조정리는 wave_equ_Rn.tex:681–763, 홀수 차원의 정리와 증명은 765–860"
    checked: original
    note: "공식과 자료의 조건 f ∈ C^{(n+3)/2}, g ∈ C^{(n+1)/2} 는 출처의 것이다. 출처는 항등식을 다항식에서 확인하고 테일러 전개로 넓히며, 귀납의 일부를 독자에게 맡긴다. 이 사이트는 두 연산의 교환 관계 하나로 항등식을 증명하고, t = 0 과 t < 0 까지 한꺼번에 다룬다. 출처의 그 부분에는 계수 (n−1)/r 가 (n−1)/2 로 적힌 곳(755행, 808행)이 있어 계산을 따로 했다. (1)의 (iii)의 b_k 는 출처의 첫 계수 1·3···(2k−1) (737–740행)이다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1.3절, Lemma 1.8 의 (i)의 식 (1.15)와 (ii)의 식 (1.18), p.6"
    checked: original
    note: "홀수 차원에서 처음 속도의 몫을 적은 식과, 공 안의 자료가 만드는 파동이 껍질 안에만 있다는 (ii)를 (4)와 견주었다. 출처는 식 (1.15)의 상수 c_d 를 값 없이 기호로만 적고, d = 3 에서는 식 (1.16)에 1/(4π) 을 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k$는 자연수이고 공간의 차원은 $n = 2k + 1$이다. $c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, $\mathsf{m}$은 구면 $\mathbb{S}^{n-1}$ 위의 [[spherical-mean-in-rn|평균]], $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이다.

**계수.** $\beta_{1,0} = 1$로 두고, $0 \le j \le k$에서
$$
\begin{aligned}
&\beta_{k+1,j} \\
&\ = (2k + 1 + j)\,\beta_{k,j} + \beta_{k,j-1}
\end{aligned}
$$
로 정한다($\beta_{k,-1} = \beta_{k,k} = 0$으로 본다). $b_k = 1 \cdot 3 \cdot 5 \cdots (2k - 1)$로 쓴다. 열린 [[interval|구간]] $J$ 위의 $k - 1$번 연속미분가능한 함수 $\varphi : J \to \mathbb{R}$에 대하여
$$
T_k\varphi(t) = \sum_{j=0}^{k-1} \beta_{k,j}\,t^{j+1}\varphi^{(j)}(t)
$$
로 둔다. $T_1\varphi = t\varphi$, $T_2\varphi = 3t\varphi + t^2\varphi'$, $T_3\varphi = 15t\varphi + 9t^2\varphi' + t^3\varphi''$이다. $(x, t)$의 함수에는 $x$를 고정하고 $t$의 함수로 보아 $T_k$를 쓴다. $0$을 품지 않는 $J$에서 미분가능한 $\psi$에 대하여 $\mathsf{D}\psi(t) = t^{-1}\psi'(t)$로 쓰고, $\mathsf{D}^i$는 이것을 $i$번 되풀이한 것이다($\mathsf{D}^0\psi = \psi$).

다음이 성립한다.

1. (**항등식**) $J$는 열린구간이고 $\varphi : J \to \mathbb{R}$라 하자.
   - (i) $\varphi$가 $k - 1$번 연속미분가능하고 $0 \notin J$이면 $T_k\varphi = \mathsf{D}^{k-1}(t^{2k-1}\varphi)$이다.
   - (ii) $\varphi$가 $k + 1$번 연속미분가능하면 $T_k\varphi$는 두 번 연속미분가능하고, $0 \notin J$이면
     $$
     \begin{aligned}
     (T_k\varphi)'' &= T_k\Bigl(\varphi'' + \frac{2k}{t}\,\varphi'\Bigr) \\
     &= \mathsf{D}^k(t^{2k}\varphi')
     \end{aligned}
     $$
     이다.
   - (iii) $\beta_{k,0} = b_k$이다. $0 \in J$이고 $\varphi$가 $k - 1$번 연속미분가능하면 $T_k\varphi(0) = 0$이고 $(T_k\varphi)'(0) = b_k\,\varphi(0)$이다.
2. (**홀수 차원의 공식**) $f : \mathbb{R}^n \to \mathbb{R}$가 [[k-times-continuously-differentiable|k + 2번 연속미분가능]]하고 $g : \mathbb{R}^n \to \mathbb{R}$가 $k + 1$번 연속미분가능하다고 하자.
   $$
   \begin{aligned}
   M_f(x, t) &= \mathsf{m}\bigl(f(x + ct\omega)\bigr), \\
   M_g(x, t) &= \mathsf{m}\bigl(g(x + ct\omega)\bigr)
   \end{aligned}
   $$
   라 하면, $\mathbb{R}^n \times \mathbb{R}$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \frac{1}{b_k}\bigl(\partial_t(T_kM_f) + T_kM_g\bigr)(x, t)
   \end{aligned}
   $$
   로 정한 $u$는 두 번 연속미분가능하고, 초깃값이 $f$, $g$인 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$의 해이다. 이런 해는 하나뿐이다.
3. (낮은 차원) $n = 3$이면 (2)는 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]이다. $n = 5$이면
   $$
   \begin{aligned}
   u &= \partial_t\Bigl(tM_f + \frac{t^2}{3}\,\partial_tM_f\Bigr) \\
   &\quad + tM_g + \frac{t^2}{3}\,\partial_tM_g
   \end{aligned}
   $$
   이다.
4. (**하위헌스 원리**) (2)에서 $R \ge 0$이고 $\lVert x \rVert > R$인 모든 $x$에서 $f(x) = g(x) = 0$이면, $\bigl|c|t| - \lVert x \rVert\bigr| \ge R$인 모든 $(x, t)$에서 $u(x, t) = 0$이다.
5. (**몇 번의 도함수가 쓰이는가**) $\omega \in \mathbb{S}^{n-1}$이고 $\varphi$가 $j$번 연속미분가능할 때, $s$에서의 값이 $\varphi(y + s\omega)$인 함수의 $0$에서의 $j$계 도함수를 $\varphi_{\omega}^{(j)}(y)$로 쓰자. $\alpha_{k,j} = (j + 1)\beta_{k,j} + \beta_{k,j-1}$이라 하면 $y = x + ct\omega$로 써서
   $$
   \begin{aligned}
   &b_k\,u(x, t) \\
   &\ = \sum_{j=0}^{k} \alpha_{k,j}(ct)^j\,\mathsf{m}\bigl(f_{\omega}^{(j)}(y)\bigr) \\
   &\quad + t\sum_{j=0}^{k-1} \beta_{k,j}(ct)^j\,\mathsf{m}\bigl(g_{\omega}^{(j)}(y)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\lVert y - x \rVert = c|t|$인 모든 $y$에서 $f$의 $k$계 이하의 편도함수와 $g$의 $k - 1$계 이하의 편도함수가 모두 $0$이면 $u(x, t) = 0$이다. 여기서 $0$계 편도함수는 함수 자신이다.
:::

:::english
Let $k$ be a natural number, let the space dimension be $n = 2k + 1$, and let $c > 0$. Points $(x, t)$, $\partial_t$, $\operatorname{lap}$, solutions and initial data are those of the entry on the wave equation in several dimensions, and $\mathsf{m}$ is the mean over $\mathbb{S}^{n-1}$. Put $\beta_{1,0} = 1$ and $\beta_{k+1,j} = (2k + 1 + j)\beta_{k,j} + \beta_{k,j-1}$ for $0 \le j \le k$ (reading $\beta_{k,-1} = \beta_{k,k} = 0$), and $b_k = 1 \cdot 3 \cdots (2k - 1)$. For a $k - 1$ times continuously differentiable $\varphi$ on an open interval $J$ let $T_k\varphi(t) = \sum_{j=0}^{k-1} \beta_{k,j}t^{j+1}\varphi^{(j)}(t)$; functions of $(x, t)$ are treated as functions of $t$ with $x$ fixed. If $0 \notin J$ put $\mathsf{D}\psi = t^{-1}\psi'$.

1. (**Identities**) Let $\varphi : J \to \mathbb{R}$. (i) If $\varphi$ is $k - 1$ times continuously differentiable and $0 \notin J$, then $T_k\varphi = \mathsf{D}^{k-1}(t^{2k-1}\varphi)$. (ii) If $\varphi$ is $k + 1$ times continuously differentiable, then $T_k\varphi$ is twice continuously differentiable, and if $0 \notin J$ then $(T_k\varphi)'' = T_k(\varphi'' + \frac{2k}{t}\varphi') = \mathsf{D}^k(t^{2k}\varphi')$. (iii) $\beta_{k,0} = b_k$; if $0 \in J$ and $\varphi$ is $k - 1$ times continuously differentiable, then $T_k\varphi(0) = 0$ and $(T_k\varphi)'(0) = b_k\varphi(0)$.
2. (**The formula in odd dimensions**) Let $f$ be $k + 2$ times and $g$ be $k + 1$ times continuously differentiable on $\mathbb{R}^n$, and let $M_f(x, t) = \mathsf{m}(f(x + ct\omega))$, $M_g(x, t) = \mathsf{m}(g(x + ct\omega))$. Then $u = \frac{1}{b_k}\bigl(\partial_t(T_kM_f) + T_kM_g\bigr)$ is twice continuously differentiable on $\mathbb{R}^n \times \mathbb{R}$ and is the only solution of $\partial_t\partial_tu = c^2\operatorname{lap} u$ with initial data $f$, $g$.
3. (Low dimensions) For $n = 3$ this is Kirchhoff's formula. For $n = 5$, $u = \partial_t\bigl(tM_f + \frac{t^2}{3}\partial_tM_f\bigr) + tM_g + \frac{t^2}{3}\partial_tM_g$.
4. (**Huygens' principle**) In (2), if $R \ge 0$ and $f(x) = g(x) = 0$ for all $x$ with $\lVert x \rVert > R$, then $u(x, t) = 0$ whenever $\bigl|c|t| - \lVert x \rVert\bigr| \ge R$.
5. (**How many derivatives are used**) Write $\varphi_{\omega}^{(j)}(y)$ for the $j$th derivative at $s = 0$ of $\varphi(y + s\omega)$, and $\alpha_{k,j} = (j + 1)\beta_{k,j} + \beta_{k,j-1}$. With $y = x + ct\omega$, $b_ku(x, t) = \sum_{j=0}^{k} \alpha_{k,j}(ct)^j\mathsf{m}(f_{\omega}^{(j)}(y)) + t\sum_{j=0}^{k-1} \beta_{k,j}(ct)^j\mathsf{m}(g_{\omega}^{(j)}(y))$. Hence $u(x, t) = 0$ if the partial derivatives of $f$ of order at most $k$ and those of $g$ of order at most $k - 1$ all vanish at every $y$ with $\lVert y - x \rVert = c|t|$.
:::

## 직관

세 차원에서는 구면 평균 $M(r)$에 $r$를 한 번 곱하니 줄의 파동이 되었습니다. 다섯 차원에서 같은 일을 하려면 무엇을 곱해야 할까요? 거듭제곱을 곱하는 것만으로는 되지 않습니다. 곱한 다음 미분해서 섞어야 합니다. $r^3M$을 미분하고 $r$로 나눈 $3rM + r^2M'$이 줄의 방정식을 만족합니다.

연산 $T_k$는 이 일을 $k - 1$번 되풀이한 것입니다. 차원이 둘 오를 때마다 $(2k + 1)\varphi + t\varphi'$이라는 연산이 하나 더 붙습니다. 이 연산이 $2k + 3$차원의 구면 평균의 방정식을 $2k + 1$차원의 것으로 바꾸어 줍니다. 그래서 다섯 차원의 문제가 세 차원의 문제로, 일곱 차원의 문제가 다섯 차원의 문제로 내려갑니다.

값을 치르는 것은 도함수입니다. 한 번 내려올 때마다 미분이 하나 더 들어오므로, $n$이 크면 처음 자료가 그만큼 더 매끄러워야 합니다. 그 대신 쓰이는 것은 언제나 구면 위의 값과 도함수뿐입니다. 구면의 안쪽은 식에 나오지 않습니다. 세 차원에서 본 "지나간 뒤에는 조용하다"는 성질이 다섯, 일곱 차원에서도 성립하는 까닭입니다.

$n = 1$은 여기에 들지 않습니다. 한 차원에서는 처음 속도의 적분이 구간 전체에 걸치므로 (4)의 결론이 거짓입니다.

## 증명

:::idea
$S_k\varphi = (2k + 1)\varphi + t\varphi'$은 $T_{k+1} = T_k \circ S_k$를 만족하고, 다르부 방정식에 나오는 연산 $\varphi'' + \frac{2k}{t}\varphi'$와 차원을 하나 바꾸며 교환된다. 이것을 귀납으로 쌓으면 구면 평균에 $T_k$를 쓴 것이 파동방정식의 해가 된다.
:::

:::hint
$\mathsf{D}(t^{2k+1}\varphi)$를 계산해 $t^{2k-1}$으로 묶어 보라.
:::

:::hint
$E_k\varphi = \varphi'' + \frac{2k}{t}\varphi'$라 하고 $E_k(S_k\varphi)$와 $S_k(E_{k+1}\varphi)$를 견주어 보라.
:::

:::hint
$f$의 몫은 처음 속도가 $f$인 해를 시각으로 미분한 것이다.
:::

:::proof
**준비.** $\varphi$가 미분가능할 때 $S_k\varphi = (2k + 1)\varphi + t\varphi'$로 두자. $j$에 대한 귀납으로 $(S_k\varphi)^{(j)} = (2k + 1 + j)\varphi^{(j)} + t\varphi^{(j+1)}$이므로, $\varphi$가 $k$번 연속미분가능하면
$$
\begin{aligned}
&T_k(S_k\varphi) \\
&\ = \sum_{j=0}^{k-1} \beta_{k,j}\bigl((2k + 1 + j)t^{j+1}\varphi^{(j)} \\
&\qquad + t^{j+2}\varphi^{(j+1)}\bigr)
\end{aligned}
$$
이고, $t^{j+1}\varphi^{(j)}$의 계수를 모으면 $\beta_{k+1,j}$이다. 곧
$$
T_{k+1}\varphi = T_k(S_k\varphi) \quad (\dagger)
$$
이다. 또 $0 \notin J$이고 $\varphi$가 두 번 미분가능할 때 $E_k\varphi = \varphi'' + \frac{2k}{t}\varphi'$로 두자. $\varphi$가 세 번 미분가능하면
$$
E_k(S_k\varphi) = S_k(E_{k+1}\varphi) \quad (\ddagger)
$$
이다. 실제로 $(S_k\varphi)' = (2k + 2)\varphi' + t\varphi''$, $(S_k\varphi)'' = (2k + 3)\varphi'' + t\varphi'''$이므로 왼쪽은
$$
\begin{aligned}
&t\varphi''' + (4k + 3)\varphi'' \\
&\quad + \frac{2k(2k + 2)}{t}\,\varphi'
\end{aligned}
$$
이다. 오른쪽은 $(2k + 1)\bigl(\varphi'' + \frac{2k+2}{t}\varphi'\bigr) + t\varphi''' + (2k + 2)\varphi'' - \frac{2k+2}{t}\varphi'$이고, $\varphi''$의 계수는 $4k + 3$, $\frac{1}{t}\varphi'$의 계수는 $(2k + 2)(2k + 1 - 1)$이므로 같다.

**1의 증명.** 모두 $k$에 대한 [[mathematical-induction|귀납법]]이다.

(i) $k = 1$이면 양쪽이 $t\varphi$이다. $k$에서 성립한다고 하고 $\varphi$가 $k$번 연속미분가능하다고 하자.
$$
\begin{aligned}
\mathsf{D}(t^{2k+1}\varphi) &= (2k + 1)t^{2k-1}\varphi + t^{2k}\varphi' \\
&= t^{2k-1}S_k\varphi
\end{aligned}
$$
이므로 $\mathsf{D}^k(t^{2k+1}\varphi) = \mathsf{D}^{k-1}(t^{2k-1}S_k\varphi)$이고, $k - 1$번 연속미분가능한 $S_k\varphi$에 귀납 가정을 쓰면 이것은 $T_k(S_k\varphi) = T_{k+1}\varphi$이다.

(ii) $T_k\varphi$의 식에는 $\varphi$의 $k - 1$계까지의 도함수만 나오므로 $\varphi$가 $k + 1$번 연속미분가능하면 $T_k\varphi$는 두 번 연속미분가능하다. $0 \notin J$라 하자. 첫 등식 $(T_k\varphi)'' = T_k(E_k\varphi)$를 보인다. $k = 1$이면 $(t\varphi)'' = t\varphi'' + 2\varphi' = tE_1\varphi$이다. $k$에서 성립한다고 하고 $\varphi$가 $k + 2$번 연속미분가능하다고 하자. $S_k\varphi$는 $k + 1$번 연속미분가능하므로 $(\dagger)$, 귀납 가정, $(\ddagger)$에 의해
$$
\begin{aligned}
(T_{k+1}\varphi)'' &= (T_k(S_k\varphi))'' \\
&= T_k(E_k(S_k\varphi)) \\
&= T_k(S_k(E_{k+1}\varphi)) \\
&= T_{k+1}(E_{k+1}\varphi)
\end{aligned}
$$
이다. 마지막 등식에는 $E_{k+1}\varphi$가 $k$번 연속미분가능하다는 것을 썼다. 둘째 등식은 $\mathsf{D}(t^{2k}\varphi') = t^{2k-1}E_k\varphi$와 (i)에서 나온다.

(iii) 귀납의 식에서 $\beta_{k+1,0} = (2k + 1)\beta_{k,0}$이므로 $\beta_{k,0} = b_k$이다. $T_k\varphi(0) = 0$은 분명하다. $t \ne 0$에서 $t^{-1}T_k\varphi(t) = b_k\varphi(t) + \sum_{j=1}^{k-1}\beta_{k,j}t^j\varphi^{(j)}(t)$이고 $\varphi^{(j)}$는 연속이므로, $t \to 0$일 때 이것은 $b_k\varphi(0)$으로 수렴한다.

**2의 증명.** $\varphi : \mathbb{R}^n \to \mathbb{R}$가 $m$번 연속미분가능하고 $m \ge k + 1$이라 하자. $N(x, r) = \mathsf{m}(\varphi(x + r\omega))$는 $\mathbb{R}^{n+1}$에서 $m$번 연속미분가능하고([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (4)의 (i)), $M(x, t) = N(x, ct)$도 그렇다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (5)). 따라서
$$
V_\varphi = \frac{1}{b_k}\,T_kM
$$
은 $m - k + 1$번 연속미분가능하다(같은 규칙의 (1), (2)). $m - k + 1 \ge 2$이다. $t \ne 0$이면 같은 항목의 (4)의 (ii)를 $r = ct$, $n - 1 = 2k$로 써서
$$
\begin{aligned}
&\partial_t\partial_tM + \frac{2k}{t}\,\partial_tM \\
&\ = c^2\Bigl(\partial_r\partial_rN + \frac{2k}{ct}\,\partial_rN\Bigr) \\
&\ = c^2\operatorname{lap}_xM
\end{aligned}
$$
이다. (1)의 (ii)에 의해 $\partial_t\partial_tV_\varphi = c^2b_k^{-1}T_k(\operatorname{lap}_xM)$이고, $M$은 $k + 1$번 연속미분가능하므로 $x$에 대한 두 번의 미분과 $t$에 대한 $k - 1$번 이하의 미분은 순서를 바꿀 수 있다([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)를 되풀이해 쓴다). 곧 $t \ne 0$에서 $\partial_t\partial_tV_\varphi = c^2\operatorname{lap} V_\varphi$이고, 양쪽이 연속이므로 $t = 0$에서도 그렇다. (1)의 (iii)과 $M(x, 0) = \varphi(x)$에 의해
$$
\begin{aligned}
V_\varphi(x, 0) &= 0, \\
\partial_tV_\varphi(x, 0) &= \varphi(x)
\end{aligned}
$$
이다.

$V_g$는 $m = k + 1$로 쓴 것으로 초깃값이 $0$, $g$인 해이다. $V_f$는 $m = k + 2$로 쓴 것이므로 세 번 연속미분가능한 해이고, [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (5)에 의해 $\partial_tV_f$도 해이다. 그 초깃값은 $\partial_tV_f(x, 0) = f(x)$와
$$
\begin{aligned}
\partial_t\partial_tV_f(x, 0) &= c^2\operatorname{lap} V_f(x, 0) \\
&= 0
\end{aligned}
$$
이다(모든 $x$에서 $V_f(x, 0) = 0$이다). $u = \partial_tV_f + V_g$이므로 같은 항목의 (1)의 (i)에 의해 $u$는 초깃값이 $f$, $g$인 해이다. 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다.

**3의 증명.** $k = 1$이면 $T_1M = tM$, $b_1 = 1$이다. $k = 2$이면 $b_2 = 3$이고 $\frac13T_2M = tM + \frac{t^2}{3}\partial_tM$이다.

**5의 증명.** 평균 안에서 $t$로 되풀이해 미분하면([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (ii)) $\varphi$가 $j$번 연속미분가능할 때 $\partial_t^jM(x, t) = c^j\,\mathsf{m}(\varphi_{\omega}^{(j)}(x + ct\omega))$이다. 이것을 $T_kM_g$의 식에 넣으면 둘째 합이 된다. 또
$$
\begin{aligned}
&\partial_t\bigl(t^{j+1}\partial_t^jM\bigr) \\
&\ = (j + 1)t^j\,\partial_t^jM + t^{j+1}\,\partial_t^{j+1}M
\end{aligned}
$$
이므로 $\partial_t(T_kM_f)$에서 $t^j\,\partial_t^jM_f$의 계수는 $\alpha_{k,j}$이고 첫째 합이 나온다. $\varphi_{\omega}^{(j)}(y)$는 $\varphi$의 $j$계 편도함수의 $y$에서의 값에 $\omega$의 좌표의 곱을 곱해 더한 것이므로 마지막 말이 나온다.

**4의 증명.** $f$의 $k$계 이하의 편도함수와 $g$의 $k - 1$계 이하의 편도함수는 $\lVert y \rVert > R$에서 $0$이고 연속이므로 $\lVert y \rVert \ge R$에서도 $0$이다($R = 0$이면 $f$와 $g$는 연속성에 의해 영함수이다). $\lVert y - x \rVert = c|t|$이면 $\lVert y \rVert \ge \bigl|c|t| - \lVert x \rVert\bigr| \ge R$이다. 따라서 (5)에 의해 $u(x, t) = 0$이다.
:::

## 예시와 반례

:::example[다섯 차원에서 처음 모양이 거리의 제곱일 때]
$n = 5$, $f(x) = \lVert x \rVert^2$, $g = 0$입니다. $M_f = \lVert x \rVert^2 + c^2t^2$이므로
$$
\begin{aligned}
tM_f + \frac{t^2}{3}\,\partial_tM_f &= t\lVert x \rVert^2 + c^2t^3 \\
&\quad + \frac{2c^2t^3}{3}
\end{aligned}
$$
이고, 미분하면 $u(x, t) = \lVert x \rVert^2 + 5c^2t^2$입니다. $\partial_t\partial_tu = 10c^2$이고 $\operatorname{lap} u = 10$이므로 맞습니다.
:::

:::example[다섯 차원에서 처음 속도가 좌표의 제곱일 때]
$n = 5$, $f = 0$, $g(x) = x_1^2$입니다. $\mathsf{m}(\omega_1^2) = \frac15$이므로 $M_g = x_1^2 + \frac15c^2t^2$이고
$$
\begin{aligned}
u(x, t) &= t\,x_1^2 + \frac{c^2t^3}{5} + \frac{2c^2t^3}{15} \\
&= t\,x_1^2 + \frac{c^2t^3}{3}
\end{aligned}
$$
입니다. 세 차원에서 얻는 식과 같습니다. 자료가 $x_1$만의 함수이면 해도 $(x_1, t)$만의 함수이고 차원에 따르지 않기 때문입니다.
:::

:::counterexample[세 차원의 공식을 다섯 차원에 쓰면]
$n = 5$에서 $f(x) = \lVert x \rVert^2$, $g = 0$일 때 키르히호프 공식의 꼴을 흉내 내어 $v = \partial_t(tM_f)$라 해 봅시다. $v = \lVert x \rVert^2 + 3c^2t^2$이고 $\partial_t\partial_tv = 6c^2$인데 $c^2\operatorname{lap} v = 10c^2$입니다. $v$는 해가 아닙니다.
:::

:::counterexample[구면 위에서 값과 기울기가 모두 0인 처음 모양]
$n = 5$, $c = 1$, $g = 0$이고 $f(y) = (\lVert y \rVert^2 - 1)^2$이라 합시다. 단위구면 위에서 $f$와 $\operatorname{grad} f$는 모두 $0$입니다. 세 차원이라면 $u(0, 1) = 0$입니다. 그러나 $n = 5$에서는 $M_f(0, t) = (t^2 - 1)^2$이고, 이 함수의 $t = 1$에서의 값과 도함수는 $0$, 이계도함수는 $8$이므로
$$
u(0, 1) = \frac{1}{3} \cdot 8 = \frac83
$$
입니다. 다섯 차원에서는 구면 위의 이계도함수까지 보아야 합니다.
:::

## 확인 질문

:::check[$n = 7$이면 $f$와 $g$는 몇 번 연속미분가능해야 (2)를 쓸 수 있고, 처음 속도의 몫은 어떤 식입니까?]
$k = 3$이므로 $f$는 다섯 번, $g$는 네 번입니다. $b_3 = 15$이고 처음 속도의 몫은 $\frac{1}{15}\bigl(15tM_g + 9t^2\,\partial_tM_g + t^3\,\partial_t\partial_tM_g\bigr)$입니다.
:::

:::check[$f$가 상수 $1$이고 $g = 0$이면 (5)의 식은 무엇을 말합니까?]
$j \ge 1$인 항은 모두 $0$이고 $\alpha_{k,0} = \beta_{k,0} = b_k$이므로 $u = 1$입니다. 상수는 해이므로 맞습니다.
:::
