---
title: 횔더 연속인 자료와 푸아송 방정식
title_en: Hölder Continuous Data for the Poisson Equation
aliases: [횔더 연속, 퍼텐셜의 이계 편도함수, 안쪽 샤우더 어림, Hölder continuity, interior Schauder estimate, second derivatives of the Newtonian potential]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "35J05", "31B10"]
level: grad
summary: "자료가 어떤 공에서 횔더 연속이면 뉴턴 퍼텐셜은 그 공에서 두 번 연속미분가능하고 푸아송 방정식을 만족하며, 이계 편도함수도 같은 지수로 횔더 연속이다. 이차원 이상에서는 자료가 연속이기만 하면 두 번 연속미분가능한 해가 없을 수 있다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, convex-set, interior-and-closure, natural-logarithm, limits-of-exponential-logarithm-and-powers, real-power, fundamental-theorem-of-calculus-second-form, uniform-limit-of-continuous-maps, uniform-convergence-and-derivative, k-times-continuously-differentiable, second-order-taylor-theorem-in-rn, smooth-bump-functions, vector-fields-and-forms, harmonic-function-in-rn, integral-on-an-open-set, square-integrable-functions-on-an-open-set, weak-derivatives-of-classical-functions, classical-and-weak-solutions, weyl-lemma, volume-of-the-n-ball, spherical-mean-in-rn, polar-coordinates-in-rn, divergence-theorem-on-balls-in-rn, parameter-integrals-over-open-sets, fundamental-solution-of-the-laplacian, newtonian-potential-of-bounded-data]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.2절의 Two counterexamples (p.34), Proofs of Schauder estimates: some comments (p.36), Theorem 2.14 (p.36), 두 증명 (pp.41–45), Corollary 2.16 (p.37)"
    checked: original
    note: "출처의 Theorem 2.14 는 단위 공에서 라플라시안이 지수 α 로 횔더 연속인 함수의 이계 편도함수의 횔더 노름을 반지름이 절반인 공에서 어림한다. 이 항목의 (2)는 뉴턴 퍼텐셜에 대해 상수를 적은 것이다. 출처는 두 가지로 증명한다. 하나는 반지름이 반씩 줄어드는 공마다 라플라시안이 상수인 해와 견주고, 하나는 줄어드는 공마다 이차다항식으로 어림한다. p.36 은 기본해로 적분해 나타내는 것도 증명의 한 갈래로 든다. 이 항목은 그 갈래로, 기본해의 이계 편도함수를 직접 적분해 증명한다. 출처의 첫 반례는 (x² − y²)log(x² + y²) 이고 반례 '자료가 유계이기만 하면 이계 편도함수가 유계가 아닐 수 있다'의 함수와 같다. 출처는 이것을 (x² − y²)log|log(x² + y²)| 로 고쳐 라플라시안이 연속인 반례를 얻으며, (3)의 증명의 w 는 이 함수를 n 차원에 쓴 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Fundamental Solutions 절, laplace.tex:770–857"
    checked: original
    note: "출처는 합성곱이 초함수의 뜻의 해라는 것까지 다룬다. (1)은 그 합성곱이 언제 고전적 해인지를 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $B(p, r)$, $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\overline{G}$는 [[interior-and-closure|폐포]]이다. 기본해 $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], 상자마다 적분가능과 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$이다.

**횔더 연속.** $S \subseteq \mathbb{R}^n$, $g : S \to \mathbb{R}$이고 $0 < \alpha \le 1$, $H \ge 0$이라 하자. $S$의 모든 점 $x$, $y$에서
$$
|g(x) - g(y)| \le H\lVert x - y \rVert^\alpha
$$
이면 $g$가 $S$에서 지수 $\alpha$, 상수 $H$로 **횔더 연속**(Hölder continuous)이라 한다. $S$가 열린집합이고 $S$의 모든 점마다 그 점을 중심으로 하고 $S$에 포함되는 열린 공이 있어 $g$가 그 공에서 지수 $\alpha$와 어떤 상수로 횔더 연속이면, $g$가 $S$에서 지수 $\alpha$로 **국소적으로 횔더 연속**이라 한다. 지수를 말하지 않으면 지수가 점마다 달라도 된다.

아래에서 $\Omega$는 유계 열린집합이고 $\Omega \subseteq C(p, R)$, $R > 0$이며, $f : \Omega \to \mathbb{R}$는 상자마다 적분가능하고 $|f| \le M$이다. $\operatorname{New} f$는 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]이다.

1. (이계 편도함수) $B \subseteq \Omega$가 열린 공이고 $f$가 $B$에서 지수 $\alpha$, 상수 $H$로 횔더 연속이라 하자($0 < \alpha \le 1$). 그러면 $\operatorname{New} f$는 $B$에서 두 번 연속미분가능하고 $B$에서 $\operatorname{lap}\operatorname{New} f = f$이다. $x \in B$이고 $G$가 $x \in G \subseteq \Omega$인 열린 공이면
   $$
   \begin{aligned}
   &\partial_i\partial_j\operatorname{New} f(x) \\
   &\ = \int_{G - \{x\}}\partial_i\partial_j\mathfrak{v}(x - y) \\
   &\qquad\qquad \cdot (f(y) - f(x))\,dy \\
   &\quad + \int_{\Omega - \overline{G}}\partial_i\partial_j\mathfrak{v}(x - y)f(y)\,dy \\
   &\quad + \frac{\delta_{ij}}{n}f(x)
   \end{aligned}
   $$
   이고 두 적분의 피적분함수는 절대적분가능하다. $G$는 $x$를 중심으로 하지 않아도 되고 $B$에 포함되지 않아도 된다.
2. (이계 편도함수의 횔더 어림) $q \in \mathbb{R}^n$, $\rho > 0$이고 $B(q, 2\rho) \subseteq \Omega$이며, $f$가 $B(q, 2\rho)$에서 지수 $\alpha$, 상수 $H$로 횔더 연속이라 하자.
   - (i) $0 < \alpha < 1$이고 $C_n = n(n+5)2^{n+4}$이면 $B(q, \rho)$의 모든 점 $x$, $z$에서
     $$
     \begin{aligned}
     &|\partial_i\partial_j\operatorname{New} f(x) \\
     &\qquad - \partial_i\partial_j\operatorname{New} f(z)| \\
     &\ \le C_n\Bigl(\frac{H}{\alpha(1-\alpha)} + \frac{M}{\rho^\alpha}\Bigr) \\
     &\qquad\quad \cdot \lVert x - z \rVert^\alpha
     \end{aligned}
     $$
     이다.
   - (ii) $0 < \alpha \le 1$이면 $B(q, \rho)$의 모든 점 $x$에서
     $$
     \begin{aligned}
     &|\partial_i\partial_j\operatorname{New} f(x)| \\
     &\ \le \frac{(n-1)H\rho^\alpha}{\alpha} \\
     &\quad + \frac{M}{n} + M(n-1)\ln\frac{2R}{\rho}
     \end{aligned}
     $$
     이다.

   따라서 $0 < \alpha < 1$이고 $f$가 $\Omega$에서 지수 $\alpha$로 국소적으로 횔더 연속이면 모든 $\partial_i\partial_j\operatorname{New} f$도 그렇다. $\alpha = 1$이면 $1$보다 작은 모든 지수에서 그렇다.
3. (연속으로는 모자라다) $n \ge 2$라 하고 $D = B(0, \frac{1}{2}) \subseteq \mathbb{R}^n$에서 $f_0 : D \to \mathbb{R}$를 $f_0(0) = 0$과
   $$
   \begin{aligned}
   &f_0(x) = \frac{x_1^2 - x_2^2}{\lVert x \rVert^2} \\
   &\quad \cdot \Bigl(\frac{n+2}{\ln\lVert x \rVert} - \frac{1}{(\ln\lVert x \rVert)^2}\Bigr) \\
   &\qquad\qquad (x \ne 0)
   \end{aligned}
   $$
   으로 정한다. $f_0$은 연속이다. 그러나 $0 < \delta \le \frac{1}{2}$인 어떤 $\delta$에서도, $B(0, \delta)$에서 두 번 연속미분가능하고 $\operatorname{lap} u = f_0$인 $u$는 없다. $n = 1$이면 $f$가 연속인 것으로 충분하다. 곧 $f$가 $\Omega$에 포함되는 열린구간에서 연속이면 $\operatorname{New} f$는 거기서 두 번 연속미분가능하고 이계도함수가 $f$이다.
4. (고전적 해) $f$가 $\Omega$에서 국소적으로 횔더 연속이면 $\operatorname{New} f$는 $\mathbb{R}^n$에서 연속미분가능하고 $\Omega$에서 두 번 연속미분가능하며 $\Omega$의 모든 점에서 $\operatorname{lap}\operatorname{New} f = f$이다.
5. (공에서의 상쇄) $B(z, s) \subseteq B(c, r)$이고 $s > 0$이면
   $$
   \int_{B(c, r) - C(z, s)}\partial_i\partial_j\mathfrak{v}(z - y)\,dy = 0
   $$
   이다. $z = c$가 아니어도 된다.
6. (한 점을 뺀 조화) $n \ge 2$이고 $g : B(0, \delta) \to \mathbb{R}$가 연속미분가능하며 $B(0, \delta) - \{0\}$에서 조화이면 $g$는 $B(0, \delta)$에서 조화이다.
:::

:::english
A function $g : S \to \mathbb{R}$ on $S \subseteq \mathbb{R}^n$ is **Hölder continuous** with exponent $\alpha$, $0 < \alpha \le 1$, and constant $H$ if $|g(x) - g(y)| \le H\lVert x - y \rVert^\alpha$ for all $x, y \in S$. On an open set $S$ it is **locally Hölder continuous** if every point of $S$ is the centre of an open ball in $S$ on which this holds with some constant. If no exponent is named, the exponent may depend on the point.

Let $\Omega \subseteq C(p, R)$ be a bounded open set and let $f : \Omega \to \mathbb{R}$ be integrable on every box with $|f| \le M$.

1. (Second derivatives) Let $B \subseteq \Omega$ be an open ball on which $f$ is Hölder continuous with exponent $\alpha$. Then $\operatorname{New} f$ is $C^2$ on $B$ and $\operatorname{lap}\operatorname{New} f = f$ there. If $x \in B$ and $G$ is an open ball with $x \in G \subseteq \Omega$, then
   $$
   \begin{aligned}
   &\partial_i\partial_j\operatorname{New} f(x) \\
   &\ = \int_{G - \{x\}}\partial_i\partial_j\mathfrak{v}(x - y) \\
   &\qquad\qquad \cdot (f(y) - f(x))\,dy \\
   &\quad + \int_{\Omega - \overline{G}}\partial_i\partial_j\mathfrak{v}(x - y)f(y)\,dy \\
   &\quad + \frac{\delta_{ij}}{n}f(x),
   \end{aligned}
   $$
   and both integrands are absolutely integrable. The ball $G$ need not be centred at $x$ nor lie in $B$.
2. (Hölder estimate) Let $B(q, 2\rho) \subseteq \Omega$ and let $f$ be Hölder continuous on $B(q, 2\rho)$ with exponent $\alpha$ and constant $H$. (i) If $0 < \alpha < 1$ and $C_n = n(n+5)2^{n+4}$, then for $x, z \in B(q, \rho)$ the difference $|\partial_i\partial_j\operatorname{New} f(x) - \partial_i\partial_j\operatorname{New} f(z)|$ is at most $C_n\bigl(\frac{H}{\alpha(1-\alpha)} + \frac{M}{\rho^\alpha}\bigr)\lVert x - z \rVert^\alpha$. (ii) If $0 < \alpha \le 1$, then $|\partial_i\partial_j\operatorname{New} f(x)| \le \frac{(n-1)H\rho^\alpha}{\alpha} + M\bigl(\frac1n + (n-1)\ln\frac{2R}{\rho}\bigr)$ for $x \in B(q, \rho)$. Hence if $f$ is locally Hölder continuous on $\Omega$ with exponent $\alpha < 1$, so are all $\partial_i\partial_j\operatorname{New} f$. For $\alpha = 1$ this holds with every exponent less than $1$.
3. (Continuity is not enough) Let $n \ge 2$ and define $f_0$ on $B(0, \frac12)$ by $f_0(0) = 0$ and $f_0(x) = \frac{x_1^2 - x_2^2}{\lVert x \rVert^2}\bigl(\frac{n+2}{\ln\lVert x \rVert} - \frac{1}{(\ln\lVert x \rVert)^2}\bigr)$ for $x \ne 0$. Then $f_0$ is continuous, but for no $\delta \in (0, \frac12]$ is there a $C^2$ function $u$ on $B(0, \delta)$ with $\operatorname{lap} u = f_0$. If $n = 1$ continuity suffices: if $f$ is continuous on an open interval in $\Omega$, then $\operatorname{New} f$ is $C^2$ there with second derivative $f$.
4. (Classical solution) If $f$ is locally Hölder continuous on $\Omega$, then $\operatorname{New} f$ is $C^1$ on $\mathbb{R}^n$, $C^2$ on $\Omega$, and $\operatorname{lap}\operatorname{New} f = f$ on $\Omega$.
5. (Cancellation over balls) If $B(z, s) \subseteq B(c, r)$ and $s > 0$, then $\int_{B(c, r) - C(z, s)}\partial_i\partial_j\mathfrak{v}(z - y)\,dy = 0$, even if $z \ne c$.
6. (Harmonic off one point) Let $n \ge 2$. If $g$ is $C^1$ on $B(0, \delta)$ and harmonic on $B(0, \delta) - \{0\}$, then $g$ is harmonic on $B(0, \delta)$.
:::

## 직관

기본해의 이계 편도함수는 크기가 $r^{-n}$이어서 $f(y)$를 곱해 적분하면 발산할 수 있습니다. 그런데 $f(y)$ 대신 $f(y) - f(x)$를 곱하면 $r^{-n}$에 $r^\alpha$가 붙어 $\int r^{\alpha - 1}\,dr$가 되고, $\alpha$가 조금이라도 양수이면 수렴합니다. $f(x)$를 빼도 되는 까닭은 이계 편도함수의 구면 위의 평균이 $0$이어서 상수를 곱한 적분이 상쇄되기 때문입니다.

빼낸 상수가 아무 흔적도 남기지 않는 것은 아닙니다. 적분 안에서 미분을 옮길 때 구면에서 나온 항이 $\frac{\delta_{ij}}{n}f(x)$입니다. 대각선의 항을 모두 더하면 적분 안의 $\operatorname{lap}\mathfrak{v}$는 $0$이고 이 항만 남아 $f(x)$가 됩니다. 푸아송 방정식의 오른쪽은 이 항에서 나옵니다.

(2)에서는 점 $x$가 움직일 때 식의 공 $G$를 함께 움직이지 않는 것이 요령입니다. 두 점에 같은 $G$를 쓰면 적분하는 집합이 같아 차를 바로 비교할 수 있습니다. 대신 한 점은 $G$의 중심이 아니게 되고, 그때도 상쇄가 남는다는 것이 (5)입니다.

지수가 $0$이면 두 적분이 모두 로그로 발산하고, 지수가 $1$이면 먼 쪽의 적분이 로그로 발산합니다. 상수의 분모에 있는 $\alpha$와 $1 - \alpha$가 그 두 끝을 나타냅니다.

## 증명

:::idea
유계인 자료의 경우처럼 잘라낸 핵으로 어림하되 이번에는 편도함수 $\partial_i\mathfrak{v}$를 잘라냅니다. 먼저 $x$를 중심으로 하는 공에서 식을 얻고, 그것을 상수함수에 써서 상쇄 (5)를 얻은 뒤, (5)로 공을 옮깁니다. (3)은 이계 편도함수가 로그의 로그처럼 커지는 함수를 놓고, 해가 있다면 그 함수와 조화함수만큼만 달라야 한다는 데서 모순을 얻습니다.
:::

:::hint
$\eta_\varepsilon\partial_i\mathfrak{v}$의 $j$번째 편도함수를 $B(0, s)$에서 적분하면 발산 정리에 의해 $\varepsilon$에 따르지 않는 값 $\delta_{ij}/n$이 나옵니다.
:::

:::hint
$1$의 퍼텐셜은 공 안에서 이차식입니다. 그 이계 편도함수를 (1)의 식과 비교하면 무엇이 $0$이어야 하나요?
:::

:::hint
(2)에서 두 점의 거리를 $d$라 하고, $x$에서 거리 $2d$ 안, $2d$와 $\rho$ 사이, $\rho$ 밖으로 나누세요.
:::

:::proof
$K = \partial_i\partial_j\mathfrak{v}$로 쓴다. "기본해의 ($m$)"은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 ($m$), "유계 자료의 ($m$)"은 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 ($m$)이다. 기본해의 (1)의 (iii)에 의해 $|K(y)| \le \dfrac{n-1}{n\kappa_n\lVert y \rVert^n}$이다. 그래서 $0 \le a < b$이고 $\gamma$가 실수일 때 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해
$$
\begin{aligned}
&\int_{\{a < \lVert x - y \rVert < b\}}|K(x - y)| \\
&\qquad\qquad\qquad \cdot \lVert x - y \rVert^\gamma\,dy \\
&\quad \le (n-1)\int_a^b t^{\gamma - 1}\,dt \\
&\hspace{12em} (*)
\end{aligned}
$$
이다. 구면은 [[weak-derivatives-of-classical-functions|고전적 도함수와 약한 도함수]]의 (2)의 (ii)에 의해 적분에서 빼도 된다.

**1의 증명, 첫째 단계: 중심이 $x$인 공.** $x \in B$이고 $s > 0$, $B(x, s) \subseteq \Omega$일 때
$$
\begin{aligned}
&T_s(x) \\
&\ = \int_{B(x,s) - \{x\}}K(x - y) \\
&\qquad\qquad \cdot (f(y) - f(x))\,dy \\
&\quad + \int_{\Omega - C(x,s)}K(x - y)f(y)\,dy \\
&\quad + \frac{\delta_{ij}}{n}f(x)
\end{aligned}
$$
로 둔다. $B(x, t) \subseteq B$인 $t \le s$를 잡으면 $B(x, t) - \{x\}$에서 첫 피적분함수는 $H|K(x - y)|\lVert x - y \rVert^\alpha$로 눌리고, $(*)$에 의해 그 적분은 $(n-1)Ht^\alpha/\alpha$ 이하이다. 나머지 곳에서 $K(x - y)$는 유계이고 집합도 유계이므로 두 피적분함수는 절대적분가능하다. $0 < s' < s$이면 $\{s' < \lVert x - y \rVert < s\}$에서 $K(x - y)$의 적분은 기본해의 (1)의 (iii)에 의해 $0$이므로 $T_{s'}(x) = T_s(x)$이다. 이 공통된 값을 $T(x)$로 쓴다.

$x_0 \in B$라 하고 $B(x_0, 2s) \subseteq B$인 $s > 0$을 잡는다. $B(x_0, s)$에서 $\operatorname{New} f$가 두 번 연속미분가능하고 $\partial_j\partial_i\operatorname{New} f = T$임을 보인다. $\sigma$, $S$, $\eta_\varepsilon$은 유계 자료의 증명의 것이다. 곧 $\sigma$는 $1$에서 $2$까지의 이음 함수이고 $|\sigma'| \le S$, $\eta_\varepsilon(z) = \sigma(\lVert z \rVert/\varepsilon)$이다. $0 < 2\varepsilon < s$라 하고
$$
\begin{gathered}
F_\varepsilon = \eta_\varepsilon\,\partial_i\mathfrak{v}, \qquad L_\varepsilon = \partial_jF_\varepsilon, \\
v_\varepsilon(x) = \int_\Omega F_\varepsilon(x - y)f(y)\,dy
\end{gathered}
$$
로 둔다($F_\varepsilon(0) = 0$). $F_\varepsilon$은 $\mathbb{R}^n$에서 매끄럽다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 $v_\varepsilon$은 매끄럽고 $\partial_jv_\varepsilon(x) = \int_\Omega L_\varepsilon(x - y)f(y)\,dy$이다. 유계 자료의 (1)과 기본해의 (4)에 의해
$$
\begin{aligned}
&|v_\varepsilon(x) - \partial_i\operatorname{New} f(x)| \\
&\quad \le M\int_{B(0,2\varepsilon)-\{0\}}\lVert \operatorname{grad}\mathfrak{v} \rVert = 2\varepsilon M
\end{aligned}
$$
이다.

$x \in B(x_0, s)$라 하자. $B(x, s) \subseteq B$이다. $\lVert z \rVert \ge 2\varepsilon$이면 $L_\varepsilon(z) = K(z)$이므로
$$
\begin{aligned}
&\partial_jv_\varepsilon(x) \\
&\ = \int_{B(x,s)}L_\varepsilon(x - y) \\
&\qquad\qquad \cdot (f(y) - f(x))\,dy \\
&\quad + f(x)\int_{B(x,s)}L_\varepsilon(x - y)\,dy \\
&\quad + \int_{\Omega - C(x,s)}K(x - y)f(y)\,dy
\end{aligned}
$$
이다. 둘째 항의 적분은 $\int_{B(0,s)}\partial_jF_\varepsilon$이고, [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)을 벡터장 $F_\varepsilon e_j$에 쓰면
$$
\begin{aligned}
&n\kappa_ns^{n-1}\,\mathsf{m}(\partial_i\mathfrak{v}(s\omega)\,\omega_j) \\
&\quad = \mathsf{m}(\omega_i\omega_j) = \frac{\delta_{ij}}{n}
\end{aligned}
$$
이다. 마지막 등식은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)이다. 따라서
$$
\begin{aligned}
&\partial_jv_\varepsilon(x) - T(x) \\
&\ = \int_{B(x,2\varepsilon) - \{x\}}(L_\varepsilon - K)(x - y) \\
&\qquad\qquad\quad \cdot (f(y) - f(x))\,dy
\end{aligned}
$$
이다. $z \ne 0$에서 $L_\varepsilon - K = (\eta_\varepsilon - 1)K + \partial_i\mathfrak{v}\,\partial_j\eta_\varepsilon$이다. $\partial_j\eta_\varepsilon$은 크기가 $S/\varepsilon$ 이하이고 $\lVert z \rVert \le 2\varepsilon$에서만 $0$이 아니므로 $|\partial_j\eta_\varepsilon(z)| \le 2S/\lVert z \rVert$이다. 그래서
$$
|L_\varepsilon(z) - K(z)| \le \frac{n - 1 + 2S}{n\kappa_n\lVert z \rVert^n}
$$
이고 극좌표로 적분하면
$$
\begin{aligned}
&|\partial_jv_\varepsilon(x) - T(x)| \\
&\quad \le (n - 1 + 2S)\,H\,\frac{(2\varepsilon)^\alpha}{\alpha}
\end{aligned}
$$
이다. 오른쪽은 $x$에 따르지 않고 $\varepsilon \to 0$에서 $0$으로 간다. $\varepsilon = 1/m$($m$은 충분히 큰 자연수)으로 두면 $B(x_0, s)$에서 $(v_{1/m})$은 $\partial_i\operatorname{New} f$로, $(\partial_jv_{1/m})$은 $T$로 고르게 수렴한다. [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)와 [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (4)에 의해 $T$는 연속이고 $\partial_j\partial_i\operatorname{New} f = T$이다. $i$, $j$는 아무것이나 되므로 $\operatorname{New} f$는 $B$에서 두 번 연속미분가능하다. $i = j$로 두고 더하면 원점 밖에서 $\operatorname{lap}\mathfrak{v} = 0$이므로 적분은 사라지고 $\operatorname{lap}\operatorname{New} f(x) = n \cdot \frac{1}{n}f(x) = f(x)$이다.

**5의 증명.** $\Omega' = B(c, r)$에서 값이 $1$인 상수함수의 뉴턴 퍼텐셜을 $u$라 하자. $v(t) = \mathfrak{v}(te_1)$로 쓴다. 평행이동해 기본해의 (5)의 (ii)를 $a = 0$, $b = r$, $\sigma = 1$로 쓰면 $0 < t = \lVert x - c \rVert < r$에서
$$
\begin{aligned}
u(x) &= \kappa_nt^nv(t) \\
&\quad + n\kappa_n\int_t^r s^{n-1}v(s)\,ds
\end{aligned}
$$
이다. 오른쪽을 $t$로 미분하면 $\kappa_nt^nv'(t) = t/n$이므로 $u(x) = \dfrac{\lVert x - c \rVert^2}{2n} + \beta$인 실수 $\beta$가 있고, $u$가 연속이므로 $x = c$에서도 그렇다. 따라서 $B(c, r)$에서 $\partial_i\partial_ju = \delta_{ij}/n$이다. 한편 상수함수는 횔더 연속이므로 첫째 단계를 $\Omega'$, $B = \Omega'$, $x = z$에 쓰면
$$
\begin{aligned}
\frac{\delta_{ij}}{n} &= \partial_i\partial_ju(z) = 0 \\
&\quad + \int_{B(c,r) - C(z,s)}K(z - y)\,dy \\
&\quad + \frac{\delta_{ij}}{n}
\end{aligned}
$$
이다. 그러므로 가운데 적분은 $0$이다.

**1의 증명, 둘째 단계: 일반의 공.** $G = B(c, r)$라 하고 $B(x, s) \subseteq G$인 $s > 0$을 잡는다. 첫째 단계의 식에서 $\Omega - C(x, s)$ 위의 적분을 $G - C(x, s)$와 $\Omega - \overline{G}$ 위의 적분으로 나눈다. (5)에 의해
$$
\begin{aligned}
&\int_{G - C(x,s)}K(x - y)f(y)\,dy \\
&\ = \int_{G - C(x,s)}K(x - y) \\
&\qquad\qquad \cdot (f(y) - f(x))\,dy
\end{aligned}
$$
이므로 이것을 $B(x, s) - \{x\}$ 위의 적분과 더하면 (1)의 식이다.

**2의 증명.** (ii) $x \in B(q, \rho)$이면 $G = B(x, \rho) \subseteq B(q, 2\rho)$이다. (1)의 첫 적분은 $(*)$에 의해 $(n-1)H\rho^\alpha/\alpha$ 이하이다. $x \in \Omega \subseteq B(p, R)$이므로 $\Omega \subseteq B(x, 2R)$이고, 둘째 적분은 $M(n-1)\ln(2R/\rho)$ 이하이다. $B(q, 2\rho) \subseteq B(p, R)$에서 $2\rho \le R$이므로 이 로그는 양수이다. 셋째 항은 $M/n$ 이하이다.

(i) $d = \lVert x - z \rVert > 0$이라 하자. 먼저 $d \le \rho/4$라 하고 $G = B(x, \rho)$로 둔다. $z \in G \subseteq B(q, 2\rho)$이므로 $x$와 $z$에 같은 $G$로 (1)의 식을 쓴다. $\lVert x - y \rVert \ge 2d$이면 $x - y$와 $z - y$를 잇는 선분의 점은 노름이 $\frac12\lVert x - y \rVert$ 이상이므로, 기본해의 (1)의 (iv)에 의해
$$
\begin{aligned}
&|K(x - y) - K(z - y)| \\
&\quad \le \frac{(n+5)2^{n+1}\,d}{\kappa_n\lVert x - y \rVert^{n+1}} \\
&\hspace{12em} (**)
\end{aligned}
$$
이다. $c_n = n(n+5)2^{n+1}$로 둔다. 차를 다섯 부분으로 나눈다.

*셋째 항.* $\frac1n|f(x) - f(z)| \le \frac1nHd^\alpha$이다.

*$G$의 밖.* $(**)$에 의해 차는
$$
\begin{aligned}
&M\int_\rho^\infty n\kappa_nt^{n-1}\cdot\frac{(n+5)2^{n+1}d}{\kappa_nt^{n+1}}\,dt \\
&\quad = c_nM\,\frac{d}{\rho} \le c_nM\,\frac{d^\alpha}{\rho^\alpha}
\end{aligned}
$$
이하이다. $d < \rho$이기 때문이다.

*$B(x, 2d)$.* $2d < \rho$이므로 이 공은 $G$에 포함되고, $B(x, 2d) \subseteq B(z, 3d)$이다. $x$에 대한 피적분함수의 적분은 $(*)$에 의해 $(n-1)H(2d)^\alpha/\alpha \le 2(n-1)Hd^\alpha/\alpha$ 이하이고, $z$에 대한 것은 $(n-1)H(3d)^\alpha/\alpha \le 3(n-1)Hd^\alpha/\alpha$ 이하이다.

*$A = G - C(x, 2d)$.* 여기서
$$
\begin{aligned}
&K(x - y)(f(y) - f(x)) \\
&\quad - K(z - y)(f(y) - f(z)) \\
&\ = \bigl(K(x - y) - K(z - y)\bigr) \\
&\qquad\quad \cdot (f(y) - f(x)) \\
&\quad + K(z - y)(f(z) - f(x))
\end{aligned}
$$
이다. $B(z, d/2) \subseteq B(x, 2d) \subseteq G$이므로 (5)를 두 번 쓰면
$$
\begin{aligned}
&\int_AK(z - y)\,dy \\
&\ = \int_{G - C(z, d/2)}K(z - y)\,dy \\
&\quad - \int_{B(x, 2d) - C(z, d/2)}K(z - y)\,dy
\end{aligned}
$$
은 $0$이다. 그래서 둘째 항의 적분은 $0$이다. 첫 항의 적분은 $(**)$에 의해
$$
\begin{aligned}
&c_nHd\int_{2d}^\infty t^{\alpha - 2}\,dt \\
&\quad = c_nHd\,\frac{(2d)^{\alpha - 1}}{1 - \alpha} \le \frac{c_nHd^\alpha}{1 - \alpha}
\end{aligned}
$$
이하이다.

모두 더한다. $\frac1n + \frac{5(n-1)}{\alpha} \le \frac{1 + 5(n-1)}{\alpha} \le \frac{c_n}{\alpha}$이고 $\frac1\alpha + \frac{1}{1-\alpha} = \frac{1}{\alpha(1-\alpha)}$이므로 차는
$$
c_n\Bigl(\frac{H}{\alpha(1-\alpha)} + \frac{M}{\rho^\alpha}\Bigr)d^\alpha
$$
이하이다. $d > \rho/4$이면 $d < 2\rho$이므로 $x$와 $z$를 잇는 선분을 길이가 $d/8 < \rho/4$인 여덟 조각으로 나눈다. 공은 [[convex-set|볼록]]하므로 나누는 점은 모두 $B(q, \rho)$에 든다. 조각마다 위의 어림을 쓰고 더하면 $8c_n = C_n$을 곱한 어림을 얻는다.

마지막 주장을 보인다. $f$가 $x_0$을 중심으로 하는 공에서 지수 $\alpha < 1$로 횔더 연속이면 그 공의 반지름을 $2\rho$로 두고 (i)을 쓴다. $\alpha = 1$이고 $0 < \alpha' < 1$이면, 반지름이 $2\rho$인 공의 두 점에서 $H\lVert x - y \rVert \le H(4\rho)^{1 - \alpha'}\lVert x - y \rVert^{\alpha'}$이므로 지수 $\alpha'$의 경우이다.

**4의 증명.** $\Omega$의 점마다 그것을 중심으로 하고 $f$가 횔더 연속인 공이 있으므로 (1)을 쓴다. $\mathbb{R}^n$에서 연속미분가능한 것은 유계 자료의 (1)이다.

**6의 증명.** $\varphi \in C_c^\infty(B(0, \delta))$라 하고, $\varphi$가 $C(0, \delta')$ 밖에서 $0$이며 $0 < \delta' < \delta$라 하자. $C(0, \delta')$에서 $\lVert \operatorname{grad} g \rVert \le D$, $|\varphi| \le D$라 하자. $0 < 2\varepsilon < \delta'$이면 $\eta_\varepsilon\varphi$는 원점 둘레에서 $0$이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 $B(0, \delta) - \{0\}$과 벡터장 $\operatorname{grad} g$에 쓰면 $\int\langle \operatorname{grad} g, \operatorname{grad}(\eta_\varepsilon\varphi) \rangle = 0$이다. 곧
$$
\begin{aligned}
&\int\eta_\varepsilon\langle \operatorname{grad} g, \operatorname{grad}\varphi \rangle \\
&\quad = -\int\varphi\,\langle \operatorname{grad} g, \operatorname{grad}\eta_\varepsilon \rangle
\end{aligned}
$$
이다. $\operatorname{grad}\eta_\varepsilon$은 노름이 $S/\varepsilon$ 이하이고 $C(0, 2\varepsilon)$ 밖에서 $0$이므로 오른쪽의 크기는 $D^2S\kappa_n2^n\varepsilon^{n-1}$ 이하이고, $n \ge 2$이므로 $\varepsilon \to 0$에서 $0$으로 간다. 왼쪽은 $\int\langle \operatorname{grad} g, \operatorname{grad}\varphi \rangle$로 간다. 따라서 이 적분은 $0$이다. $\chi \in C_c^\infty(B(0, \delta))$가 $C(0, \delta')$를 품는 열린집합에서 $1$이면, 같은 항목의 (4)를 시험함수 $\chi g$와 벡터장 $\operatorname{grad}\varphi$에 써서 $\int g\operatorname{lap}\varphi = -\int\langle \operatorname{grad} g, \operatorname{grad}\varphi \rangle = 0$을 얻는다.

$0 < \delta'' < \delta$라 하자. $g$는 $B(0, \delta'')$에서 유계이고 연속이므로 제곱적분가능하고, [[weyl-lemma|바일의 보조정리]]의 (3)의 (i)에 의해 $B(0, \delta'')$ 위의 조화함수 $h$가 있어 $g$와 $h$가 $\mathbf{L}^2$의 같은 원소를 준다. $g - h$는 연속이므로 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (2)에 의해 $g = h$이다. $\delta''$은 $\delta$보다 작은 아무 양수이므로 $g$는 $B(0, \delta)$에서 조화이다.

**3의 증명.** $r = \lVert x \rVert$, $P(x) = x_1^2 - x_2^2$으로 쓴다. $0 < r < \frac12$이면 $\ln r < 0$이다. $|P| \le r^2$이므로
$$
|f_0(x)| \le \frac{n+2}{|\ln r|} + \frac{1}{(\ln r)^2}
$$
이고 오른쪽은 $r \to 0$에서 $0$으로 간다. 그래서 $f_0$은 연속이다.

$w(0) = 0$, $x \ne 0$이면 $w(x) = P(x)\,\theta(r)$, $\theta(r) = \ln(-2\ln r)$로 둔다. $-2\ln r > 2\ln 2 > 1$이므로 $\theta(r) > 0$이다. $\theta'(r) = \dfrac{1}{r\ln r}$이고 $\theta''(r) = -\dfrac{1}{r^2\ln r} - \dfrac{1}{r^2(\ln r)^2}$이다. $P$는 조화이고 $\langle \operatorname{grad} P(x), x \rangle = 2P(x)$이므로 원점 밖에서
$$
\begin{aligned}
&\operatorname{lap} w = 2\,\frac{\theta'(r)}{r}\,2P \\
&\quad + P\Bigl(\theta''(r) + \frac{n-1}{r}\theta'(r)\Bigr) \\
&\ = \frac{P}{r^2}\Bigl(\frac{4 - 1 + n - 1}{\ln r} \\
&\qquad\qquad - \frac{1}{(\ln r)^2}\Bigr) = f_0
\end{aligned}
$$
이다. $|w(x)| \le r^2\theta(r)$이고 $\lVert \operatorname{grad} w(x) \rVert \le 2r\theta(r) + r/|\ln r|$이다. $r \to 0$에서 $r\theta(r) \to 0$이므로 $w$는 원점에서 미분가능하고 그래디언트가 $0$이며, $w$는 $D$에서 연속미분가능하다.

$u$가 $B(0, \delta)$에서 두 번 연속미분가능하고 $\operatorname{lap} u = f_0$이라 하자. $g = w - u$는 $B(0, \delta)$에서 연속미분가능하고 원점 밖에서 조화이므로 (6)에 의해 $B(0, \delta)$에서 조화이다. 그러면 $w = u + g$는 두 번 연속미분가능하다. $w(0) = 0$이고 $\operatorname{grad} w(0) = 0$이므로 [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (2)에 의해 $0 < t$가 작을 때 $|w(te_1)|/t^2$은 유계이다. 그런데 $w(te_1)/t^2 = \ln(-2\ln t)$는 $t \to 0$에서 $\infty$로 발산한다. 모순이다.

$n = 1$이라 하자. $\mathbb{R}^1$을 $\mathbb{R}$로 읽는다. $\mathfrak{v}'(t) = \frac12$($t > 0$), $-\frac12$($t < 0$)이므로 유계 자료의 (1)에 의해
$$
\begin{aligned}
(\operatorname{New} f)'(x) &= \frac12\int_{\Omega \cap (-\infty, x)}f \\
&\quad - \frac12\int_{\Omega \cap (x, \infty)}f
\end{aligned}
$$
이다. $f$가 연속인 열린구간 $I \subseteq \Omega$의 점 $x < x'$에서 두 값의 차는 $\int_x^{x'}f$이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $I$에서 $(\operatorname{New} f)'' = f$이다.
:::

## 예시와 반례

:::example[(2)의 지수 1 을 쓸 수 없는 까닭]
$n = 2$이고 $w(x) = (x_1^3 - 3x_1x_2^2)\ln\lVert x \rVert$라 합니다. $P = x_1^3 - 3x_1x_2^2$은 조화이고 삼차 동차이므로 원점 밖에서
$$
\operatorname{lap} w(x) = \frac{6P(x)}{\lVert x \rVert^2}
$$
입니다. 오른쪽은 일차 동차이고 원점 밖에서 매끄러우므로 원점에서 값을 $0$으로 두면 지수 $1$로 횔더 연속입니다. 그러나 $\partial_1\partial_1w(te_1) = 6t\ln t + 5t$($t > 0$)이므로 이계 편도함수는 원점 둘레에서 지수 $1$로 횔더 연속이 아닙니다. 이 자료를 $B(0, 1)$에서 보면 $\operatorname{New}(\operatorname{lap} w) - w$는 연속미분가능하고 원점 밖에서 조화이므로 (6)에 의해 $B(0, 1)$에서 조화이고 매끄럽습니다. 따라서 퍼텐셜의 이계 편도함수도 지수 $1$로 횔더 연속이 아닙니다.
:::

:::example[원점에서의 이계 편도함수를 식으로 셈하기]
$\Omega = B(0, 1)$, $f(y) = y_1y_2$($n \ge 2$)라 합니다. $G = \Omega$, $x = 0$, $i = 1$, $j = 2$로 (1)을 쓰면 $f(0) = 0$이고 $\partial_1\partial_2\mathfrak{v}(-y) = -\dfrac{y_1y_2}{\kappa_n\lVert y \rVert^{n+2}}$이므로
$$
\begin{aligned}
\partial_1\partial_2\operatorname{New} f(0) &= -\int_0^1 nr\,dr \\
&\qquad \cdot \mathsf{m}(\omega_1^2\omega_2^2) \\
&= -\frac{1}{2(n+2)}
\end{aligned}
$$
입니다. $\mathsf{m}(\omega_1^2\omega_2^2) = \frac{1}{n(n+2)}$을 썼습니다. 이 값은 회전불변에서 나옵니다. 처음 두 좌표를 $45$도 돌리면 $\omega_1\omega_2$가 $\frac12(\omega_1^2 - \omega_2^2)$으로 바뀌므로 $\mathsf{m}(\omega_1^4) = 3\mathsf{m}(\omega_1^2\omega_2^2)$이고, $(\omega_1^2 + \cdots + \omega_n^2)^2 = 1$의 평균을 잡으면 $n\cdot 3\mathsf{m}(\omega_1^2\omega_2^2) + n(n-1)\mathsf{m}(\omega_1^2\omega_2^2) = 1$입니다. $\partial_1\partial_2\operatorname{New} f(0)$의 값은 다음과 같이 확인할 수 있습니다. $B(0,1)$에서 $\dfrac{y_1y_2}{2(n+4)}\lVert y \rVert^2$의 라플라시안이 $y_1y_2$이고, 밖의 조화함수와 기울기까지 이어지도록 $y_1y_2$의 상수배를 더하면 그 계수가 $-\dfrac{1}{2(n+2)}$입니다.
:::

:::counterexample[자료가 유계이기만 하면 이계 편도함수가 유계가 아닐 수 있다]
$n = 2$, $w(x) = (x_1^2 - x_2^2)\ln\lVert x \rVert^2$으로 둡니다. 원점 밖에서 $\operatorname{lap} w(x) = 8\,\dfrac{x_1^2 - x_2^2}{\lVert x \rVert^2}$은 유계이지만 $\partial_1\partial_1w(te_1) = 2\ln t^2 + 6$은 $t \to 0$에서 유계가 아닙니다. 이 자료는 원점에서 연속이 아닙니다. (3)은 로그를 한 번 더 씌워 자료를 연속으로 만든 것입니다.
:::

:::counterexample[원점에서의 가정을 모두 빼면 (6)은 거짓이다]
$n \ge 2$일 때 기본해 $\mathfrak{v}$에 원점에서의 값을 하나 정해 주면 원점 밖에서 조화이지만 원점 둘레에서 유계가 아니므로 $B(0, \delta)$에서 조화가 아닙니다. $n = 1$이면 연속이기만 해서도 모자랍니다. $\frac12|x|$는 연속이고 원점 밖에서 일차식이지만 원점에서 꺾입니다.
:::

## 확인 질문

:::check[(1)의 식에서 i = j 인 것을 모두 더하면 왜 적분이 사라지는가?]
적분 안에 $\operatorname{lap}\mathfrak{v}(x - y)$가 나오는데 $y \ne x$에서 이것이 $0$이기 때문입니다. 남는 것은 $n$번 더한 $\frac1nf(x)$입니다.
:::

:::check[(1)에서 횔더 연속이라는 가정은 f 의 어느 곳에서 쓰이는가?]
점 $x$의 둘레에서만 쓰입니다. 첫 적분이 $x$ 가까이에서 수렴하고 잘라낸 핵의 오차가 $0$으로 가는 것을 그 가정으로 얻습니다. $B$ 밖에서는 $f$가 유계이고 상자마다 적분가능하면 됩니다.
:::

:::check[지수가 1 보다 크면 횔더 연속인 함수는 어떤 함수인가?]
$\mathbb{R}^n$의 공에서 그런 함수는 상수함수뿐입니다. 두 점 사이를 $N$등분하면 차가 $N \cdot H(d/N)^\alpha = HN^{1-\alpha}d^\alpha$ 이하이고 $N$을 키우면 $0$으로 갑니다. 그래서 정의에서 지수를 $1$까지만 둡니다.
:::
