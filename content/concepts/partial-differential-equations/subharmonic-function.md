---
title: 버금조화함수
title_en: Subharmonic Functions
aliases: [버금조화, 연속인 버금조화함수, 연속인 초조화함수, 공에서 바꾸기, subharmonic function, superharmonic function, harmonic lifting, Poisson modification]
kind: definition
field: partial-differential-equations
msc: ["31B05", "35B50"]
level: grad
summary: "점마다 작은 구면 위의 평균보다 값이 크지 않은 연속함수를 버금조화함수라 한다. 미분을 쓰지 않는 이 정의에서 최대 원리와 비교 원리, 모든 공에서의 평균값 부등식을 끌어내고, 최댓값을 취하거나 공 안에서 조화함수로 바꾸어도 버금조화라는 것을 증명한다. 두 번 연속미분가능하면 라플라시안이 0 이상이라는 것과 같고, 일차원에서는 볼록함수와 같다."
requires: [open-set-in-metric-space, open-ball, spherical-mean-in-rn, harmonic-function-in-rn, vector-fields-and-forms, interior-and-closure, boundary, zero-derivative-on-connected-open-set, volume-of-the-n-ball, uniform-convergence, convex-function, weighted-means-of-superharmonic-functions, poisson-kernel-of-a-ball, fundamental-solution-of-the-laplacian, divergence-theorem-on-balls-in-rn, heine-borel-in-rn, polar-coordinates-in-rn, uniform-limit-of-continuous-maps, slope-inequalities-for-convex-functions, pasting-lemma]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Maximum Principle 절의 정의 laplace.tex:417–429 와 명제 437–480, 강한 최대 원리와 따름정리 482–547; Perron's Method 절의 바꾸기 정의와 보조정리, laplace.tex:3692–3867"
    checked: original
    note: "출처도 버금조화함수를 연속함수로 정하고 점마다 어떤 반지름 아래의 구면 평균과 견준다. 두 번 연속미분가능한 함수의 판정, 공에서 바꾼 함수가 버금조화라는 것, 모든 공에서의 평균값 부등식, 버금조화이면서 초조화이면 조화라는 것, 유한 개의 최댓값이 출처에 있다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절의 Definition 1.20 과 Proposition 1.21, 1.22, pp.19–20"
    checked: original
    note: "출처의 정의는 점성해의 뜻이다. 두 번 연속미분가능한 v 가 u 이상이고 한 점에서 u 와 같으면 그 점에서 v 의 라플라시안이 0 이상이라는 조건이며, u 가 두 번 연속미분가능하면 아는 정의와 같다고 적는다. 두 번 연속미분가능하지 않은 버금조화함수의 예로 |x| 를 든다. 예시 '절댓값 |x₁| 을 단위공에서 바꾸기'의 함수와 같은 종류이다. Proposition 1.21 은 두 버금조화함수의 최댓값이 버금조화라는 것이며 증명은 독자에게 맡긴다. Proposition 1.22 는 유계인 영역에서 점성해의 뜻으로 −Δu ≥ 0 이고 경계에서 u ≥ 0 이면 안에서 u ≥ 0 이라는 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], 구면 위의 평균 $\mathsf{m}$과 구면 평균 $M_{u,p}(r) = \mathsf{m}(u(p + r\omega))$는 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다.

**버금조화.** 연속함수 $u : U \to \mathbb{R}$가 $U$에서 **버금조화**(subharmonic)라는 것은, $U$의 모든 점 $p$에 대하여 양수 $r_p$가 있어 $C(p, r_p) \subseteq U$이고 $0 < r \le r_p$인 모든 $r$에서
$$
u(p) \le M_{u,p}(r)
$$
라는 것이다. $-u$가 버금조화이면 $u$가 **초조화**(superharmonic)라 한다. 점마다 작은 공만 보는 조건이므로, $U$의 모든 점이 $u$가 버금조화인 열린 부분집합에 들면 $u$는 $U$에서 버금조화이다.

다음이 성립한다.

1. (최대 원리와 비교) $\Omega$는 $\mathbb{R}^n$의 유계 열린집합이다.
   - (i) $\Omega \ne \emptyset$이고 연속함수 $u : \overline{\Omega} \to \mathbb{R}$가 $\Omega$에서 버금조화이면, $b \in \partial\Omega$가 있어 $\overline{\Omega}$의 모든 $x$에서 $u(x) \le u(b)$이다.
   - (ii) $u : \Omega \to \mathbb{R}$가 버금조화이고 $c$가 실수이며, 모든 $y \in \partial\Omega$와 $\varepsilon > 0$마다 $\delta > 0$이 있어 $\Omega \cap B(y, \delta)$에서 $u \le c + \varepsilon$이라 하자. 그러면 $\Omega$에서 $u \le c$이다. $u$의 값은 $\partial\Omega$에서 정해져 있지 않아도 된다.
   - (iii) $u : \Omega \to \mathbb{R}$가 버금조화이고 $v : \Omega \to \mathbb{R}$가 초조화이며, 모든 $y \in \partial\Omega$와 $\varepsilon > 0$마다 $\delta > 0$이 있어 $\Omega \cap B(y, \delta)$에서 $u \le v + \varepsilon$이라 하자. 그러면 $\Omega$에서 $u \le v$이다.
   - (iv) $U$가 [[zero-derivative-on-connected-open-set|연결 열린집합]]이고 $u : U \to \mathbb{R}$가 버금조화이며, $U$의 점 $x_0$이 있어 $U$의 모든 $x$에서 $u(x) \le u(x_0)$이면 $u$는 상수함수이다.
2. (모든 공에서) $u$가 $U$에서 버금조화이고 $R > 0$, $C(p, R) \subseteq U$이면 $M_{u,p}$는 $[0, R]$에서 단조증가이고
   $$
   \begin{gathered}
   u(p) \le M_{u,p}(R), \\
   u(p) \le \frac{1}{\kappa_nR^n}\int_{B(p, R)} u
   \end{gathered}
   $$
   이다. $\kappa_n$은 [[volume-of-the-n-ball|반지름이 1 인 공의 부피]]이다.
3. (만드는 법) $u$, $v$가 $U$에서 버금조화라 하자.
   - (i) $\alpha, \beta \ge 0$이면 $\alpha u + \beta v$는 버금조화이다.
   - (ii) $x$에서의 값이 $\max(u(x), v(x))$인 함수는 버금조화이다.
   - (iii) $U$ 위의 버금조화함수의 열 $(u_k)$가 $U$에 포함되는 모든 콤팩트 집합 위에서 $w : U \to \mathbb{R}$로 [[uniform-convergence|고르게 수렴]]하면 $w$는 버금조화이다.
   - (iv) $I$가 열린구간이고 $\varphi : I \to \mathbb{R}$가 [[convex-function|볼록]]이라 하자. $h$가 $U$ 위의 조화함수이고 값이 모두 $I$에 들면 $\varphi \circ h$는 버금조화이다. $u$의 값이 모두 $I$에 들고 $\varphi$가 단조증가이면 $\varphi \circ u$는 버금조화이다.
4. (버금조화이면서 초조화) $u : U \to \mathbb{R}$가 연속이라 하자. $u$가 조화인 것은 정확히 $u$가 버금조화이면서 초조화일 때이다.
5. (두 번 연속미분가능하면) $u : U \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $u$가 버금조화인 것은 정확히 $U$에서 $\operatorname{lap} u \ge 0$일 때이다. 따라서 [[weighted-means-of-superharmonic-functions|무게를 준 평균과 강한 최소 원리]]의 초조화함수는 정확히 두 번 연속미분가능하고 여기의 뜻으로 초조화인 함수이다.
6. (**공에서 바꾸기**) $R > 0$, $C(p, R) \subseteq U$이고 $B = B(p, R)$라 하자. 연속함수 $u : U \to \mathbb{R}$에 대하여 $u_B : U \to \mathbb{R}$를, $B$에서는 경계값이 $u$인 [[poisson-kernel-of-a-ball|공의 디리클레 문제]]의 해이고 $U - B$에서는 $u$인 함수로 정한다.
   - (i) $u_B$는 $U$에서 연속이고 $B$에서 조화이다. $u$, $v : U \to \mathbb{R}$가 연속이고 $u \le v$이면 $u_B \le v_B$이다.
   - (ii) $u$가 버금조화이면 $u \le u_B$이고 $u_B$는 $U$에서 버금조화이다.
7. (거듭제곱과 기본해) $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]이다.
   - (i) $\lambda > 0$이라 하자. $x$에서의 값이 $\lVert x \rVert^\lambda$인 함수는 $n \ge 2$이면 $\mathbb{R}^n$에서 버금조화이다. $n = 1$이면 정확히 $\lambda \ge 1$일 때 버금조화이다.
   - (ii) $n \ge 2$이고 $a \in \mathbb{R}^n$이며 $c$가 실수이면, $a$에서의 값이 $c$이고 $x \ne a$에서의 값이 $\max(\mathfrak{v}(x - a), c)$인 함수는 $\mathbb{R}^n$에서 버금조화이다.
8. ($n = 1$) $J$가 열린구간이고 $U = \{te_1 : t \in J\}$라 하자. $u : U \to \mathbb{R}$가 버금조화인 것은 정확히 $t$에서의 값이 $u(te_1)$인 함수 $J \to \mathbb{R}$가 볼록일 때이다.
:::

:::english
Let $n$ be a natural number and $U \subseteq \mathbb{R}^n$ open. Write $B(p, r)$, $C(p, r)$ for open and closed balls and $M_{u,p}(r) = \mathsf{m}(u(p + r\omega))$ for the spherical mean.

**Subharmonic.** A continuous $u : U \to \mathbb{R}$ is **subharmonic** in $U$ if for every $p \in U$ there is $r_p > 0$ with $C(p, r_p) \subseteq U$ and $u(p) \le M_{u,p}(r)$ for $0 < r \le r_p$. It is **superharmonic** if $-u$ is subharmonic. The condition is local.

1. (Maximum and comparison principles) Let $\Omega$ be a bounded open set.
   - (i) If $\Omega \ne \emptyset$ and $u \in C(\overline{\Omega})$ is subharmonic in $\Omega$, then $u$ attains its maximum over $\overline{\Omega}$ at a point of $\partial\Omega$.
   - (ii) Let $u : \Omega \to \mathbb{R}$ be subharmonic and $c$ real. If for all $y \in \partial\Omega$ and $\varepsilon > 0$ there is $\delta > 0$ with $u \le c + \varepsilon$ on $\Omega \cap B(y, \delta)$, then $u \le c$ in $\Omega$.
   - (iii) Let $u$ be subharmonic and $v$ superharmonic in $\Omega$. If for all $y \in \partial\Omega$ and $\varepsilon > 0$ there is $\delta > 0$ with $u \le v + \varepsilon$ on $\Omega \cap B(y, \delta)$, then $u \le v$ in $\Omega$.
   - (iv) If $U$ is connected and a subharmonic $u$ attains its maximum at a point of $U$, then $u$ is constant.
2. (All balls) If $u$ is subharmonic and $C(p, R) \subseteq U$, $R > 0$, then $M_{u,p}$ is increasing on $[0, R]$, and $u(p)$ is at most $M_{u,p}(R)$ and at most the mean of $u$ over $B(p, R)$.
3. (Constructions) Let $u$, $v$ be subharmonic in $U$.
   - (i) $\alpha u + \beta v$ is subharmonic for $\alpha, \beta \ge 0$.
   - (ii) $\max(u, v)$ is subharmonic.
   - (iii) A limit of subharmonic functions, uniform on compact subsets of $U$, is subharmonic.
   - (iv) Let $\varphi$ be convex on an open interval $I$. If $h$ is harmonic with values in $I$, then $\varphi \circ h$ is subharmonic. If $u$ has values in $I$ and $\varphi$ is increasing, then $\varphi \circ u$ is subharmonic.
4. A continuous function is harmonic if and only if it is both subharmonic and superharmonic.
5. A twice continuously differentiable $u$ is subharmonic if and only if $\operatorname{lap} u \ge 0$. So the superharmonic functions of the earlier item are exactly the twice continuously differentiable superharmonic functions in the present sense.
6. (Harmonic replacement in a ball) Let $C(p, R) \subseteq U$, $B = B(p, R)$. For continuous $u$ let $u_B$ be the solution of the Dirichlet problem with boundary values $u$ in $B$, and $u$ in $U - B$.
   - (i) $u_B$ is continuous in $U$ and harmonic in $B$, and $u \le v$ implies $u_B \le v_B$ for continuous $u$, $v$.
   - (ii) If $u$ is subharmonic, then $u \le u_B$ and $u_B$ is subharmonic in $U$.
7. (Powers and the fundamental solution)
   - (i) Let $\lambda > 0$. The function $\lVert x \rVert^\lambda$ is subharmonic in $\mathbb{R}^n$ if $n \ge 2$; for $n = 1$ it is so exactly when $\lambda \ge 1$.
   - (ii) For $n \ge 2$, $a \in \mathbb{R}^n$ and real $c$, the function equal to $c$ at $a$ and to $\max(\mathfrak{v}(x - a), c)$ elsewhere is subharmonic in $\mathbb{R}^n$.
8. ($n = 1$) On an open interval, subharmonic means convex.
:::

## 직관

볼록함수의 그래프는 두 점을 잇는 선분 아래에 있습니다. 직선은 일차원의 조화함수이므로 이것은 "양 끝의 값이 같은 조화함수보다 크지 않다"는 말입니다. 버금조화는 구간을 공으로, 직선을 조화함수로 바꾼 것입니다. 공의 경계에서 값이 같은 조화함수를 그 공에 얹으면 버금조화함수는 그 아래에 있습니다.

두 번 연속미분가능한 함수에서는 $\operatorname{lap} u \ge 0$이라는 조건과 같습니다. 그런데도 미분 없이 평균으로 정하는 까닭은 (3)의 (ii)와 (6)에 있습니다. 두 함수 가운데 큰 쪽을 취하면 바뀌는 자리에서 꺾이고, 공 안만 조화함수로 바꾸면 구면에서 꺾입니다. 이 두 조작을 마음대로 하려면 꺾인 함수도 받아들여야 합니다.

두 조작은 모두 함수를 키웁니다. 경계값을 넘지 않는 버금조화함수를 이렇게 계속 키우면 더 키울 수 없는 데까지 갈 것이고, 어느 공에서 바꾸어도 그대로인 함수는 조화함수입니다. 디리클레 문제의 해를 이런 식으로 아래에서 밀어 올려 만들 수 있습니다.

## 증명

:::idea
평균이 최댓값과 같으면 구면 전체에서 값이 최댓값입니다. 최대점 가운데 첫째 좌표가 가장 큰 것을 보면 그 오른쪽에 또 최대점이 생겨 모순이므로 (1)이 나옵니다. 나머지는 공의 디리클레 문제의 해 $h$와 견주는 일입니다. $u - h$에 (1)을 쓰면 $u \le h$이고, 중심에서의 $h$의 값은 $u$의 구면 평균입니다.
:::

:::hint
(1)의 (ii)에서 $u$가 어떤 점에서 $c + s$($s > 0$)라면 집합 $\{x \in \Omega : u(x) \ge c + s\}$는 왜 콤팩트인가요?
:::

:::hint
(2)의 단조성은 반지름 $s < r$인 구면의 평균을, 반지름 $r$인 공에서 만든 조화함수의 평균과 견주어 보세요.
:::

:::hint
(6)에서 $u_B$의 평균값 부등식은 $B$의 점에서는 조화라서 성립합니다. $B$ 밖의 점에서는 $u_B$와 $u$의 값이 같다는 것과 $u \le u_B$를 쓰세요.
:::

:::proof
$h$가 조화이고 $C(q, r)$가 그 정의역에 포함되면 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)의 (i)에 의해 $h(q) = M_{h,q}(r)$이다. 이것을 평균값 성질이라 부른다. 따라서 조화함수는 버금조화이면서 초조화이다.

**(3)의 (i)과 (ii).** $q \in U$이고 $r$가 $u$의 $r_q$와 $v$의 $r_q$ 가운데 작은 것 이하라 하자. 평균은 선형이고 단조이므로([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (1)) $\alpha u + \beta v$의 평균은 $\alpha u(q) + \beta v(q)$ 이상이다. 또 $w = \max(u, v)$이면 $M_{w,q}(r)$는 $M_{u,q}(r) \ge u(q)$ 이상이고 $M_{v,q}(r) \ge v(q)$ 이상이므로 $w(q)$ 이상이다.

**(1)의 (ii).** $u$를 $u - c$로 바꾸어 $c = 0$이라 해도 된다. $x_*\in \Omega$에서 $s = u(x_*) > 0$이라 하고
$$
L = \{x \in \Omega : u(x) \ge s\}
$$
로 두자. $L$의 폐포의 점 $y$는 $\overline{\Omega}$에 든다. $y \in \partial\Omega$라면 $y$의 어떤 근방과 $\Omega$의 공통부분에서 $u \le s/2$이므로 그 근방은 $L$과 만나지 않아 모순이다. 그래서 $y \in \Omega$이고, $u$가 연속이므로 $u(y) \ge s$이다. 곧 $L$은 닫힌집합이고 유계이므로 콤팩트이며 공집합이 아니다.

$u$는 $L$에서 최댓값 $m$을 가진다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)). $L$ 밖에서는 $u < s \le m$이므로 $m$은 $\Omega$에서의 최댓값이다. $A = \{x \in \Omega : u(x) = m\}$은 $L$의 닫힌 부분집합이라 콤팩트이고, $A$의 점 가운데 첫째 좌표가 가장 큰 것 $q$가 있다. $r = r_q$로 두면 $m = u(q) \le M_{u,q}(r)$이므로, $\omega$에서의 값이 $m - u(q + r\omega) \ge 0$인 함수의 평균은 $0$ 이하이고 따라서 $0$이다. 구면 위의 평균의 (2)에 의해 이 함수는 $0$이고, 특히 $q + re_1 \in A$이다. 이 점의 첫째 좌표는 $q$의 것보다 크므로 모순이다.

**(1)의 (i).** $\overline{\Omega}$는 콤팩트이므로 첫째 좌표가 가장 큰 점이 있고, 그 점은 열린집합 $\Omega$에 들 수 없으므로 $\partial\Omega \ne \emptyset$이다. $\partial\Omega$는 콤팩트이므로 $u$는 $\partial\Omega$의 어떤 점 $b$에서 $\partial\Omega$ 위의 최댓값을 가진다. $u$가 $\overline{\Omega}$에서 연속이므로 $c = u(b)$로 (ii)의 가정이 성립하고, $\Omega$에서 $u \le u(b)$이다.

**(1)의 (iii).** $-v$는 버금조화이므로 (3)의 (i)에 의해 $u - v$는 버금조화이다. $u - v$와 $c = 0$에 (ii)를 쓴다.

**(1)의 (iv).** $A = \{x \in U : u(x) = u(x_0)\}$은 $U$에서 닫혀 있고 $x_0 \in A$이다. $q \in A$이면 $0 < r \le r_q$인 모든 $r$에서 (ii)의 증명에서처럼 구면 $\{q + r\omega\}$가 $A$에 포함되므로 $B(q, r_q) \subseteq A$이다. 그래서 $A$는 열려 있고, $U$가 연결이므로 $A = U$이다.

**(2).** $0 < r \le R$이라 하고, $C(p, r)$에서 연속이고 $B(p, r)$에서 조화이며 구면에서 $u$와 같은 함수를 $h$라 하자. [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (2)에 의해 하나 있고, $\operatorname{Poi}_r(0, \omega) = 1$이므로 $h(p) = M_{u,p}(r)$이다. $u - h$는 $B(p, r)$에서 버금조화이고 구면에서 $0$이므로 (1)의 (i)에 의해 $C(p, r)$에서 $u \le h$이다. 따라서 $u(p) \le M_{u,p}(r)$이고, $0 < s < r$이면
$$
\begin{aligned}
M_{u,p}(s) &\le M_{h,p}(s) = h(p) \\
&= M_{u,p}(r)
\end{aligned}
$$
이다. $M_{u,p}(0) = u(p)$이므로 단조성이 $[0, R]$에서 성립한다.

공 위의 적분은 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해
$$
\begin{aligned}
\int_{B(p, R)} u &= n\kappa_n\int_0^R r^{n-1}M_{u,p}(r)\,dr \\
&\ge n\kappa_nu(p)\int_0^R r^{n-1}\,dr \\
&= \kappa_nR^nu(p)
\end{aligned}
$$
이다. 중심 한 점은 적분에 영향을 주지 않고, $u$는 $C(p, R)$에서 유계이므로 적분은 모두 절대적분가능한 함수의 것이다.

**(3)의 (iii).** $w$는 콤팩트 집합 위에서 연속함수의 고른 극한이므로 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]를 점마다 그 둘레의 닫힌 공에서 쓴다). $C(p, r) \subseteq U$이면 (2)에 의해 모든 $k$에서 $u_k(p) \le M_{u_k,p}(r)$이다. $C(p, r)$에서 $|u_k - w| \le \eta$이면 $w(p) \le M_{w,p}(r) + 2\eta$이고, $\eta$는 얼마든지 작게 잡을 수 있으므로 $w(p) \le M_{w,p}(r)$이다.

**(3)의 (iv).** $\varphi$는 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (4)에 의해 연속이므로 합성한 함수는 연속이다. $q \in U$이고 $c$를 $h(q)$ 또는 $u(q)$라 하자. 같은 항목의 (3)에 의해 실수 $m$이 있어 모든 $t \in I$에서
$$
\varphi(t) \ge \varphi(c) + m(t - c)
$$
이다. $h$의 경우 $t = h(q + r\omega)$로 두고 평균하면 평균값 성질에 의해 $M_{\varphi \circ h,q}(r) \ge \varphi(c)$이다. $u$의 경우 $\varphi$가 단조증가이면 $m \ge 0$이다. $m < 0$이라면 $t < c$인 $t \in I$에서 $\varphi(t) > \varphi(c)$가 되기 때문이다. 그래서 $0 < r \le r_q$에서
$$
\begin{aligned}
M_{\varphi \circ u,q}(r) &\ge \varphi(c) + m\bigl(M_{u,q}(r) - c\bigr) \\
&\ge \varphi(c)
\end{aligned}
$$
이다.

**(4).** 조화함수가 둘 다라는 것은 처음에 보았다. 거꾸로 $u$와 $-u$가 버금조화이면 점 $q$마다 두 $r_q$ 가운데 작은 것 이하의 모든 $r$에서 $u(q) = M_{u,q}(r)$이므로, 공의 푸아송 핵의 (4)에 의해 $u$는 조화이다.

**(5).** $\operatorname{lap} u \ge 0$이면 공 위의 발산 정리와 구면 평균의 도함수의 (3)의 (ii)에 의해 버금조화이다. 거꾸로 $\operatorname{lap} u(p) < 0$인 점 $p$가 있다고 하자. 양수 $\eta$와 $R$가 있어 $C(p, R) \subseteq U$이고 그 위에서 $\operatorname{lap} u \le -\eta$이다. 같은 항목의 (2)에 의해 $0 < r \le R$에서
$$
\begin{aligned}
M_{u,p}'(r) &= \frac{1}{n\kappa_nr^{n-1}}\int_{B(p, r)}\operatorname{lap} u \\
&\le -\frac{\eta r}{n} < 0
\end{aligned}
$$
이므로 $M_{u,p}(R) < M_{u,p}(0) = u(p)$이고, (2)에 의해 $u$는 버금조화가 아니다. 마지막 문장은 이것을 $-u$에 쓴 것이다.

**(6).** (i) $C(p, R)$와 $U - B$는 $U$의 닫힌집합이고 합집합이 $U$이며, 공통부분인 구면에서 두 식의 값이 같다. 그래서 $u_B$는 연속이다([[pasting-lemma|붙이기 보조정리]]). $u \le v$이면 $B$에서 두 해는 [[poisson-kernel-of-a-ball|푸아송 핵]]과의 평균이고 핵은 양수이므로($\operatorname{Poi}_R > 0$, 그 (1)) $u_B \le v_B$이다.

(ii) $u \le u_B$는 (2)의 증명에서 $B$의 해 $h$가 $u \le h$라는 것을 보인 것이다. $q \in B$이면 $u_B$는 $q$의 둘레에서 조화이므로 작은 $r$에서 평균값 성질이 성립한다. $q \in U - B$이면 $0 < r \le r_q$에서
$$
\begin{aligned}
u_B(q) &= u(q) \le M_{u,q}(r) \\
&\le M_{u_B,q}(r)
\end{aligned}
$$
이다.

**(7).** (i) 원점에서의 값은 $0$이고 다른 값은 양수이므로 원점에서는 부등식이 성립한다. $x \ne 0$에서는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)의 (i)에 의해, $\rho = \lVert x \rVert$로 쓰면
$$
\operatorname{lap}\lVert x \rVert^\lambda = \lambda(\lambda + n - 2)\rho^{\lambda - 2}
$$
이다. $n \ge 2$이면 이 값이 양수이므로 (5)에 의해 원점 밖에서도 버금조화이다. $n = 1$이면 이 값은 $\lambda(\lambda - 1)\rho^{\lambda - 2}$이고 정확히 $\lambda \ge 1$일 때 $0$ 이상이므로 (5)에 의해 결론을 얻는다.

(ii) $n \ge 2$이면 $x \to a$일 때 $\mathfrak{v}(x - a) \to -\infty$이므로 $a$를 중심으로 하는 어떤 공에서 이 함수는 상수 $c$이다. $\mathbb{R}^n - \{a\}$에서는 조화함수와 상수의 최댓값이므로 (3)의 (ii)에 의해 버금조화이다. 버금조화는 점마다 둘레만 보는 조건이므로 $\mathbb{R}^n$에서 버금조화이다.

**(8).** $n = 1$이면 $M_{u,q}(r)$는 $q + re_1$과 $q - re_1$에서의 값의 평균이다(구면 위의 평균의 (4)). $t$에서의 값이 $u(te_1)$인 함수를 $\psi$라 하자. $\psi$가 볼록이면 $u$는 연속이고(볼록함수의 기울기 부등식의 (4)), $\psi(t) \le \frac{1}{2}(\psi(t + r) + \psi(t - r))$이므로 버금조화이다. 거꾸로 $u$가 버금조화이고 $x < y$가 $J$의 점이라 하자. 두 점에서 $\psi$와 값이 같은 일차식은 조화함수이므로, $\psi$에서 그것을 뺀 함수는 $(x, y)$에서 버금조화이고 양 끝에서 $0$이다. (1)의 (i)에 의해 $[x, y]$에서 $0$ 이하이고, 이것이 볼록의 부등식이다.
:::

## 예시와 반례

:::example[절댓값 |x₁| 을 단위공에서 바꾸기]
$u(x) = |x_1|$은 조화함수 $x_1$에 볼록함수 $|t|$를 합성한 것이므로 $\mathbb{R}^n$에서 버금조화입니다. $x_1 = 0$에서는 미분할 수 없어 (5)로는 판정할 수 없습니다.

$n = 2$에서 단위원판 $B = B(0, 1)$로 바꾸어 봅시다. 단위원 위의 값은 $|\cos\theta|$이고
$$
\begin{aligned}
&|\cos\theta| = \frac{2}{\pi} \\
&\quad + \frac{4}{\pi}\sum_{k=1}^\infty\frac{(-1)^{k+1}}{4k^2 - 1}\cos 2k\theta
\end{aligned}
$$
이므로 $x = \rho(\cos\theta, \sin\theta) \in B$에서
$$
\begin{aligned}
&u_B(x) = \frac{2}{\pi} \\
&\quad + \frac{4}{\pi}\sum_{k=1}^\infty\frac{(-1)^{k+1}\rho^{2k}}{4k^2 - 1}\cos 2k\theta
\end{aligned}
$$
입니다. 중심의 값은 $0$에서 $\frac{2}{\pi} \approx 0.637$로 커졌고, 점 $(\frac{1}{2}, 0)$에서는 $0.5$에서 $0.738$로 커졌습니다. 원 밖의 값은 그대로입니다. $n = 1$이면 $[-1, 1]$에서 $|t|$가 상수 $1$로 바뀌고, $n = 3$이면 중심의 값은 $\mathsf{m}(|\omega_1|) = \frac{1}{2}$입니다.
:::

:::example[라플라시안으로 판정하기]
$\beta$가 실수일 때 평면의 함수 $x_1^2 - \beta x_2^2$의 라플라시안은 $2 - 2\beta$입니다. 따라서 정확히 $\beta \le 1$일 때 버금조화이고 $\beta \ge 1$일 때 초조화이며, $\beta = 1$에서만 조화입니다. $0 < \beta < 1$이면 버금조화이지만 $x_2$ 방향으로는 오목합니다. 버금조화는 모든 방향으로 볼록하다는 뜻이 아니라 방향마다의 휘어짐을 더한 것이 $0$ 이상이라는 뜻입니다.
:::

:::counterexample[버금조화함수의 제곱]
$u(x) = \lVert x \rVert^2 - 1$은 $\operatorname{lap} u = 2n$이므로 버금조화입니다. 그런데
$$
\operatorname{lap}(u^2) = 4(n + 2)\lVert x \rVert^2 - 4n
$$
이고 원점에서 음수이므로 $u^2$은 $\mathbb{R}^n$에서 버금조화가 아닙니다. 제곱은 볼록함수이지만 음수에서 줄어들기 때문에 (3)의 (iv)의 둘째 문장을 쓸 수 없습니다. $u$가 조화이면 첫 문장에 의해 $u^2$은 늘 버금조화입니다.
:::

:::counterexample[유계가 아닌 영역의 최대 원리]
반공간 $\{x : x_1 > 0\}$에서 $u(x) = x_1$은 조화이고 경계에서 $0$이지만 안에서 양수입니다. (1)의 (ii)에서 영역이 유계라는 가정은 뺄 수 없습니다. 증명에서는 집합 $L$이 콤팩트라는 곳이 무너집니다.
:::

## 확인 질문

:::check[조화함수 둘 가운데 작은 쪽을 취한 함수는 버금조화일까요?]
대개 아닙니다. $\min(u, v) = -\max(-u, -v)$이므로 (3)의 (ii)에 의해 초조화입니다. 버금조화이기도 하면 (4)에 의해 조화인데, 예를 들어 $\min(x_1, 0)$은 $x_1 = 0$에서 미분할 수 없으므로 조화가 아닙니다.
:::

:::check[$C(p, R) \subseteq U$ 이고 $u$ 가 버금조화이며 $u(p) = M_{u,p}(R)$ 이면 $u$ 는 $B(p, R)$ 에서 어떤 함수일까요?]
조화함수입니다. $B = B(p, R)$로 두면 $u_B - u \ge 0$이고, $0 < r < R$에서
$$
\begin{aligned}
M_{u_B - u,p}(r) &= u_B(p) - M_{u,p}(r) \\
&\le M_{u,p}(R) - u(p) = 0
\end{aligned}
$$
입니다. $0$ 이상인 연속함수의 평균이 $0$이므로 반지름이 $r$인 구면에서 $u = u_B$이고, $r$가 임의이므로 $B$에서 $u = u_B$입니다.
:::
