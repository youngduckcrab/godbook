---
title: 유계인 자료의 뉴턴 퍼텐셜
title_en: Newtonian Potentials of Bounded Data
aliases: [유계 함수의 뉴턴 퍼텐셜, 퍼텐셜의 기울기의 로그 립시츠 어림, Newtonian potential of a bounded function, log-Lipschitz gradient estimate]
kind: theorem
field: partial-differential-equations
msc: ["31B10", "35J05", "35B65"]
level: grad
summary: "유계 열린집합에서 유계이고 상자마다 적분가능한 자료의 뉴턴 퍼텐셜은 전체 공간에서 연속미분가능하고, 기울기는 로그 하나를 곱한 만큼만 립시츠 어림에 못 미친다. 자료가 0 인 곳에서는 조화이고 자료가 두 번 연속미분가능한 곳에서는 푸아송 방정식을 만족한다."
requires: [norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, open-ball, convex-set, uniform-convergence, uniform-limit-of-continuous-maps, uniform-convergence-and-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, smooth-bump-functions, vector-fields-and-forms, harmonic-function-in-rn, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, weak-derivatives-of-classical-functions, classical-and-weak-solutions, polar-coordinates-in-rn, parameter-integrals-over-open-sets, fundamental-solution-of-the-laplacian, newtonian-potential]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Fundamental Solutions 절, 기본해와의 합성곱에 관한 정리, laplace.tex:774–857"
    checked: original
    note: "출처는 적분가능한 f 에 대해 합성곱이 초함수의 뜻의 해라는 것을 증명한다. 이 항목의 (6)이 시험함수로 적은 그 진술을 유계인 f 에 대해 말한 것이다. 이 항목의 (1)은 기본해를 원점 둘레에서 잘라낸 매끄러운 핵으로 어림하여 점마다의 미분으로 증명한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.2절 첫머리의 (a), (b), (c) (p.34); Proposition 2.18 (p.38); Remark 2.19 (p.45)"
    checked: original
    note: "출처는 라플라시안이 유계이거나 연속이기만 하면 두 번 미분한 함수가 유계라고 말할 수 없고, 기울기가 1 보다 작은 모든 지수로 횔더 연속이라고 적는다. Proposition 2.18 이 그 어림이다. Remark 2.19 는 기울기가 지그문트 공간에 든다고 적는다. 이 항목의 (2)는 그보다 조금 센 로그 꼴의 어림을 기울기에 대해 상수와 함께 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $B(p, r)$, $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. 기본해 $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], 상자마다 적분가능과 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], $C_c^k$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다.

**유계인 자료의 퍼텐셜.** $\Omega$는 $\mathbb{R}^n$의 유계 열린집합이고 $p \in \mathbb{R}^n$, $R > 0$은 $\Omega \subseteq C(p, R)$를 만족한다. $f : \Omega \to \mathbb{R}$는 상자마다 적분가능하고 실수 $M$이 $|f| \le M$을 만족한다. $x \in \mathbb{R}^n$에 대하여
$$
\operatorname{New} f(x) = \int_{\Omega - \{x\}} \mathfrak{v}(x - y)f(y)\,dy
$$
로 정하고 $f$의 **뉴턴 퍼텐셜**이라 한다. $x \notin \Omega$이면 $\Omega - \{x\} = \Omega$이다. 피적분함수는 절대적분가능하다. $f$가 $C_c(\mathbb{R}^n)$의 원소를 $\Omega$로 제한한 것이고 그 원소가 $\Omega$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이면, 이 함수는 [[newtonian-potential|뉴턴 퍼텐셜]]의 것과 같다. $\operatorname{New} f$는 $f$에 대해 선형이다.

다음이 성립한다.

1. (연속미분가능) $\operatorname{New} f$는 $\mathbb{R}^n$에서 연속미분가능하고, 모든 $x \in \mathbb{R}^n$과 $j$에서
   $$
   \begin{aligned}
   &\partial_j\operatorname{New} f(x) \\
   &\ = \int_{\Omega - \{x\}} \partial_j\mathfrak{v}(x - y)f(y)\,dy, \\
   &\lVert \operatorname{grad}\operatorname{New} f(x) \rVert \le 2MR
   \end{aligned}
   $$
   이다.
2. (기울기의 로그 립시츠 어림) $x, z \in \mathbb{R}^n$이고 $d = \lVert x - z \rVert$가 $0 < d \le R$이면
   $$
   \begin{aligned}
   &\lVert \operatorname{grad}\operatorname{New} f(x) \\
   &\qquad - \operatorname{grad}\operatorname{New} f(z) \rVert \\
   &\  \le Md\Bigl(5 + (n-1)2^n\ln\frac{3R}{d}\Bigr)
   \end{aligned}
   $$
   이다.
3. (자료가 없는 곳) $G \subseteq \mathbb{R}^n$이 열린집합이고 $G \cap \Omega$의 모든 점에서 $f = 0$이면 $\operatorname{New} f$는 $G$에서 매끄럽고 조화이다. 특히 $\mathbb{R}^n - C(p, R)$에서 그렇다.
4. (자료가 매끄러운 곳) $U \subseteq \Omega$가 열린집합이고 $f$가 $U$에서 $k$번 연속미분가능하면($2 \le k \le \infty$. $k = \infty$는 매끄럽다는 뜻이다), $\operatorname{New} f$도 $U$에서 $k$번 연속미분가능하고 $U$에서 $\operatorname{lap}\operatorname{New} f = f$이다.
5. (두 번 연속미분가능하지 않을 수 있다) $\Omega = B(0, 1)$이고 $f = 1$이면 $\operatorname{New} f$는 $\mathbb{R}^n$에서 두 번 연속미분가능하지 않다.
6. (시험함수로 쓴 방정식) $\varphi \in C_c^2(\mathbb{R}^n)$이면
   $$
   \begin{aligned}
   &-\int_{\mathbb{R}^n}\langle \operatorname{grad}\operatorname{New} f, \operatorname{grad}\varphi \rangle \\
   &\ = \int_{\mathbb{R}^n}\operatorname{New} f\,\operatorname{lap}\varphi \\
   &\ = \int_\Omega f\varphi
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\mathfrak{v}$ be the fundamental solution of the Laplacian. Let $\Omega \subseteq \mathbb{R}^n$ be a bounded open set with $\Omega \subseteq C(p, R)$, $R > 0$, and let $f : \Omega \to \mathbb{R}$ be integrable on every box with $|f| \le M$. The **Newtonian potential** of $f$ is $\operatorname{New} f(x) = \int_{\Omega - \{x\}}\mathfrak{v}(x - y)f(y)\,dy$ for $x \in \mathbb{R}^n$. The integrand is absolutely integrable. If $f$ is the restriction of a function in $C_c(\mathbb{R}^n)$ that vanishes outside a compact subset of $\Omega$, this is the potential of the previous entry. $\operatorname{New} f$ is linear in $f$.

1. (Continuous differentiability) $\operatorname{New} f$ is $C^1$ on $\mathbb{R}^n$, $\partial_j\operatorname{New} f(x) = \int_{\Omega - \{x\}}\partial_j\mathfrak{v}(x - y)f(y)\,dy$, and $\lVert \operatorname{grad}\operatorname{New} f(x) \rVert \le 2MR$.
2. (Log-Lipschitz estimate) If $0 < d = \lVert x - z \rVert \le R$, then $\lVert \operatorname{grad}\operatorname{New} f(x) - \operatorname{grad}\operatorname{New} f(z) \rVert \le Md\bigl(5 + (n-1)2^n\ln(3R/d)\bigr)$.
3. (Where there is no data) If $G \subseteq \mathbb{R}^n$ is open and $f = 0$ on $G \cap \Omega$, then $\operatorname{New} f$ is smooth and harmonic on $G$. This applies to $\mathbb{R}^n - C(p, R)$.
4. (Where the data are smooth) If $U \subseteq \Omega$ is open and $f$ is $C^k$ on $U$ with $2 \le k \le \infty$, then $\operatorname{New} f$ is $C^k$ on $U$ and $\operatorname{lap}\operatorname{New} f = f$ there.
5. (Not $C^2$ in general) For $\Omega = B(0, 1)$ and $f = 1$ the function $\operatorname{New} f$ is not $C^2$ on $\mathbb{R}^n$.
6. (The equation with test functions) For $\varphi \in C_c^2(\mathbb{R}^n)$ we have $-\int\langle \operatorname{grad}\operatorname{New} f, \operatorname{grad}\varphi \rangle = \int\operatorname{New} f\operatorname{lap}\varphi = \int_\Omega f\varphi$.
:::

## 직관

앞 항목에서는 미분을 $f$가 떠맡았습니다. $f$가 뛰는 함수이면 그럴 수 없으므로 미분을 기본해로 돌려보내야 합니다. 기본해의 기울기의 크기는 원점 둘레에서 $r^{1-n}$이고 적분할 수 있으므로 한 번은 됩니다. 두 번째 미분에서 나오는 $r^{-n}$은 적분이 $\int r^{-1}\,dr$이어서 간신히 안 됩니다.

(2)의 로그가 그 "간신히"의 모습입니다. 두 점 $x$, $z$의 기울기를 비교할 때 두 점에서 거리 $2d$ 안의 자료는 합쳐서 $d$의 상수배만큼 기여합니다. 그보다 먼 자료의 기여는 이계 편도함수의 크기 $r^{-n}$에 $d$를 곱해 더한 것이고, $\int_{2d}^{3R}r^{-1}\,dr$가 로그를 냅니다.

(3)과 (4)는 퍼텐셜의 매끄러움이 그 자리의 자료로만 정해진다는 말입니다. 멀리 있는 자료가 아무리 거칠어도 여기서는 매끄러운 조화함수를 더하는 것일 뿐입니다.

## 증명

:::idea
기본해를 원점 둘레에서 $0$으로 잘라낸 매끄러운 핵 $\mathfrak{v}_\varepsilon$을 쓰면 적분 안에서 몇 번이든 미분할 수 있습니다. $\varepsilon \to 0$일 때 함수와 일계 편도함수가 고르게 수렴하는 것을 확인합니다.
:::

:::hint
잘라내는 함수의 편도함수는 크기가 $1/\varepsilon$의 상수배입니다. 기본해의 (4)의 $V(2\varepsilon)/\varepsilon \to 0$이 이것을 누릅니다.
:::

:::hint
(3)에서 $x$가 $G$의 점이면 $x$에서 가까운 곳의 자료는 $0$이므로 $\varepsilon$이 작을 때 $\mathfrak{v}_\varepsilon$으로 바꾸어도 값이 같습니다.
:::

:::proof
"기본해의 ($m$)"은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 ($m$)이고 $V(r) = \int_{B(0,r)-\{0\}}|\mathfrak{v}|$이다. $\Omega$는 $C(p, R)$에 포함되는 열린집합이므로 $\Omega \subseteq B(p, R)$이다.

**정의.** $L = \lVert x - p \rVert + R$이면 $\Omega \subseteq B(x, L)$이고, $\Omega - \{x\}$에서 $|\mathfrak{v}(x - y)f(y)| \le M|\mathfrak{v}(x - y)|$이다. 오른쪽의 적분은 $V(L)$ 이하이므로 피적분함수는 절대적분가능하다. 선형인 것은 적분의 선형성이다.

$f$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$인 $\tilde{f} \in C_c(\mathbb{R}^n)$의 제한이라 하자. $g(y) = |\mathfrak{v}(x - y)\tilde{f}(y)|$를 $U = \mathbb{R}^n - \{x\}$에서 본다. $\Omega$의 정해진 소진열에서 $K \subseteq E_m(\Omega)$인 $m$을 잡으면, $Q \in \mathcal{K}(U)$마다 $Q \cap E_m(\Omega) \in \mathcal{K}(U \cap \Omega)$이고 $g$는 $Q - E_m(\Omega)$에서 $0$이므로 $\int_Qg \le \int_{U \cap \Omega}g$이다. 상한을 잡으면 $\int_Ug \le \int_{U \cap \Omega}g$이고, 반대쪽 부등식은 열린집합 위의 적분의 (5)의 (i)이다. $g$ 대신 $\mathfrak{v}(x - y)\tilde{f}(y)$의 양의 부분과 음의 부분을 넣어 빼면 두 정의가 같다.

**잘라낸 핵.** $\sigma$를 $1$에서 $2$까지의 [[smooth-bump-functions|이음 함수]]라 하고, $S$를 $|\sigma'| \le S$인 실수라 하자. $\varepsilon > 0$에 대하여 $\eta_\varepsilon(z) = \sigma(\lVert z \rVert/\varepsilon)$로 둔다. $\eta_\varepsilon$은 $C(0, \varepsilon)$에서 $0$, $B(0, 2\varepsilon)$ 밖에서 $1$이고 매끄러우며, $|\partial_j\eta_\varepsilon| \le S/\varepsilon$이다. $z \ne 0$에서 $\mathfrak{v}_\varepsilon(z) = \eta_\varepsilon(z)\mathfrak{v}(z)$, $\mathfrak{v}_\varepsilon(0) = 0$으로 두면 $\mathfrak{v}_\varepsilon : \mathbb{R}^n \to \mathbb{R}$는 매끄럽다.
$$
w_\varepsilon(x) = \int_\Omega \mathfrak{v}_\varepsilon(x - y)f(y)\,dy
$$
라 하자. $x$가 $B(q, 1)$의 점이고 $y \in \Omega$이면 $x - y$는 유계인 집합의 점이므로, 번호 열 $\tau$마다 $|(\partial_\tau\mathfrak{v}_\varepsilon)(x - y)f(y)|$는 $x$에 따르지 않는 상수로 눌리고 $\Omega$는 유계이다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 $w_\varepsilon$은 매끄럽고 적분 안에서 편미분할 수 있다.

**1의 증명.** $0 \le 1 - \eta_\varepsilon \le 1$이고 $1 - \eta_\varepsilon$은 $B(0, 2\varepsilon)$ 밖에서 $0$이므로 모든 $x$에서
$$
|w_\varepsilon(x) - \operatorname{New} f(x)| \le M\,V(2\varepsilon)
$$
이다. (1)의 오른쪽의 적분을 $g_j(x)$라 하자. 기본해의 (4)에 의해 이것도 절대적분가능하다. $z \ne 0$에서
$$
\partial_j\mathfrak{v}_\varepsilon - \partial_j\mathfrak{v} = (\eta_\varepsilon - 1)\partial_j\mathfrak{v} + \mathfrak{v}\,\partial_j\eta_\varepsilon
$$
이고 이것은 $B(0, 2\varepsilon)$ 밖에서 $0$이므로
$$
\begin{aligned}
&|\partial_jw_\varepsilon(x) - g_j(x)| \\
&\quad \le M\Bigl(2\varepsilon + \frac{S}{\varepsilon}V(2\varepsilon)\Bigr)
\end{aligned}
$$
이다. 기본해의 (4)에 의해 두 오른쪽은 $\varepsilon \to 0$에서 $0$으로 가고 $x$에 따르지 않는다. 따라서 $\varepsilon = 1/m$으로 두면 $(w_{1/m})$과 $(\partial_jw_{1/m})$은 $\operatorname{New} f$와 $g_j$로 고르게 수렴한다. [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $\operatorname{New} f$와 $g_j$는 연속이다. $x$를 지나고 $j$번째 축에 나란한 선분 위에서 [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (4)를 쓰면 $\partial_j\operatorname{New} f(x) = g_j(x)$이다.

$e$가 단위벡터이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&|\langle \operatorname{grad}\operatorname{New} f(x), e \rangle| \\
&\quad \le M\int_{\Omega - \{x\}}\lVert \operatorname{grad}\mathfrak{v}(x - y) \rVert\,dy
\end{aligned}
$$
이다. $t = \lVert x - p \rVert$라 하자. $t \le R$이면 $\Omega \subseteq B(x, 2R)$이고, $t > R$이면 $\Omega \subseteq \{y : t - R < \lVert x - y \rVert < t + R\}$이다. 두 경우 모두 기본해의 (4)에 의해 오른쪽은 $2MR$ 이하이다. $\operatorname{grad}\operatorname{New} f(x) \ne 0$이면 $e$를 그 방향의 단위벡터로 잡는다.

**2의 증명.** (1)과 같이 단위벡터와의 내적을 생각하면 왼쪽은
$$
\begin{aligned}
M\int_{\Omega - \{x, z\}}\lVert &\operatorname{grad}\mathfrak{v}(x - y) \\
&- \operatorname{grad}\mathfrak{v}(z - y) \rVert\,dy
\end{aligned}
$$
이하이다. 구면 $\lVert x - y \rVert = 2d$는 [[weak-derivatives-of-classical-functions|고전적 도함수와 약한 도함수]]의 (2)의 (ii)에 의해 빼도 되므로 안과 밖으로 나눈다.

*가까운 곳.* $B(x, 2d) \subseteq B(z, 3d)$이므로 $\lVert x - y \rVert < 2d$인 부분의 적분은 $2d + 3d = 5d$ 이하이다.

*먼 곳.* $\lVert x - y \rVert > 2d$라 하자. $x - y$와 $z - y$를 잇는 선분의 점은 노름이 $\lVert x - y \rVert - d \ge \frac{1}{2}\lVert x - y \rVert$ 이상이므로, 기본해의 (1)의 (iv)에 의해 피적분함수는
$$
\frac{(n-1)2^n\,d}{n\kappa_n\lVert x - y \rVert^n}
$$
이하이다. 이것을 $\{y : a < \lVert x - y \rVert < b\}$에서 적분하면 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해 $(n-1)2^nd\ln(b/a)$이다. $t = \lVert x - p \rVert \le 2R$이면 $\Omega \subseteq B(x, 3R)$이므로 $a = 2d$, $b = 3R$로 둔다. $\ln\frac{3R}{2d} \le \ln\frac{3R}{d}$이다. $t > 2R$이면 $\Omega$에서 $t - R < \lVert x - y \rVert < t + R$이고 $(t + R)/(t - R) < 3 \le 3R/d$이다. 먼 곳의 적분은 두 경우 모두 $(n-1)2^nd\ln(3R/d)$ 이하이다. 두 부분을 더하면 (2)이다.

**3의 증명.** $x_0 \in G$라 하고 $B(x_0, 2r) \subseteq G$인 $r > 0$을 잡는다. $x \in B(x_0, r)$이고 $y \in \Omega$, $f(y) \ne 0$이면 $y \notin G$이므로 $\lVert x - y \rVert > r$이다. $2\varepsilon \le r$이면 이런 $y$에서 $\mathfrak{v}_\varepsilon(x - y) = \mathfrak{v}(x - y)$이므로 $B(x_0, r)$에서 $\operatorname{New} f = w_\varepsilon$이고, 이것은 매끄럽다. 또
$$
\begin{aligned}
&\operatorname{lap} w_\varepsilon(x) \\
&\ = \int_\Omega (\operatorname{lap}\mathfrak{v}_\varepsilon)(x - y)f(y)\,dy
\end{aligned}
$$
인데 $f(y) \ne 0$인 $y$에서는 $\lVert x - y \rVert > r \ge 2\varepsilon$이므로 $(\operatorname{lap}\mathfrak{v}_\varepsilon)(x - y) = \operatorname{lap}\mathfrak{v}(x - y) = 0$이다. 따라서 $\operatorname{New} f$는 $B(x_0, r)$에서 조화이다.

**4의 증명.** $x_0 \in U$라 하고 $C(x_0, 2r) \subseteq U$인 $r > 0$을 잡는다. $\beta$를 $C(x_0, r)$와 $B(x_0, 2r)$의 범프 함수라 하자. $\beta f$를 $C(x_0, 2r)$ 밖에서 $0$으로 늘인 함수는 열린집합에서 제곱적분가능한 함수의 (5)에 의해 $C_c^k(\mathbb{R}^n)$에 들고, 정의에서 본 것처럼 그 퍼텐셜은 뉴턴 퍼텐셜의 것과 같다. 그 항목의 (1)과 (2)에 의해 $\operatorname{New}(\beta f)$는 $k$번 연속미분가능하고 라플라시안이 $\beta f$이다. $(1 - \beta)f$는 유계이고 상자마다 적분가능하며 $B(x_0, r)$에서 $0$이므로 (3)에 의해 $\operatorname{New}((1 - \beta)f)$는 $B(x_0, r)$에서 매끄럽고 조화이다. 둘을 더하면 $B(x_0, r)$에서 주장이 성립한다.

**5의 증명.** (4)와 (3)에 의해 $\operatorname{lap}\operatorname{New} f$는 $B(0, 1)$에서 $1$이고 $\lVert x \rVert > 1$에서 $0$이다. $\operatorname{New} f$가 $\mathbb{R}^n$에서 두 번 연속미분가능하면 라플라시안이 $e_1$에서 연속이어야 하는데, $te_1$에서의 값은 $t < 1$이면 $1$, $t > 1$이면 $0$이다. 모순이다.

**6의 증명.** $u = \operatorname{New} f$라 하고 $\varphi$가 콤팩트 집합 $K$ 밖에서 $0$이라 하자. $K$를 품는 열린집합에서 $1$인 $\chi \in C_c^\infty(\mathbb{R}^n)$을 잡으면 $\chi u \in C_c^1(\mathbb{R}^n)$이고, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 시험함수 $\chi u$와 벡터장 $\operatorname{grad}\varphi$에 쓰면 첫 등식이 나온다.

둘째 등식을 보인다. $|\operatorname{lap}\varphi| \le D$라 하자. $x \frown y$에서의 값이 $\mathfrak{v}_\varepsilon(x - y)f(y)\operatorname{lap}\varphi(x)$인 함수는 $\mathbb{R}^n \frown \Omega$에서 상자마다 적분가능하고, $\mathfrak{v}_\varepsilon(x - y)$가 $x \in K$, $y \in \Omega$에서 유계이므로 $|f(y)||\operatorname{lap}\varphi(x)|$의 상수배로 눌린다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)와 (2)의 (iii), [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n}w_\varepsilon\operatorname{lap}\varphi \\
&\ = \int_\Omega f(y)\int_{\mathbb{R}^n}\mathfrak{v}_\varepsilon(x - y) \\
&\qquad\qquad\quad \cdot \operatorname{lap}\varphi(x)\,dx\,dy
\end{aligned}
$$
이다. 안쪽 적분에서 $x = y + z$로 두고 기본해의 (3)의 (ii)를 $z$의 함수 $\varphi(y + z)$에 쓰면, 안쪽 적분과 $\varphi(y)$의 차는 $D\,V(2\varepsilon)$ 이하이다. $\varepsilon \to 0$으로 보내면 오른쪽은 $\int_\Omega f\varphi$로 간다. 왼쪽은 $w_\varepsilon$이 $u$로 고르게 수렴하고 $\operatorname{lap}\varphi$가 콤팩트 집합 밖에서 $0$이므로 $\int u\operatorname{lap}\varphi$로 간다.
:::

## 예시와 반례

:::example[구간에서의 퍼텐셜]
$n = 1$, $\Omega = (-1, 1)$, $f = 1$이면 $\mathfrak{v}(x - y) = \frac{1}{2}|x - y|$이므로
$$
\begin{aligned}
\operatorname{New} f(x) &= \frac{x^2 + 1}{2} & &(|x| \le 1), \\
\operatorname{New} f(x) &= |x| & &(|x| \ge 1)
\end{aligned}
$$
입니다. $x = 1$에서 두 식의 값은 $1$, 도함수는 $1$로 이어지고 이계도함수는 $1$에서 $0$으로 뜁니다. $p = 0$, $R = 1$, $M = 1$이면 (1)의 한계는 $2$이고 실제의 기울기는 $1$ 이하입니다.
:::

:::example[로그가 실제로 나타나는 자료]
$n = 2$, $\Omega = B(0, 1)$이고 $f(y) = y_1y_2/\lVert y \rVert^2$($y \ne 0$), $f(0) = 0$이라 합니다. $|f| \le \frac12$이고 원점 밖에서 연속이므로 이 항목을 쓸 수 있습니다. $w(x) = \frac14x_1x_2\ln\lVert x \rVert$는 원점 밖에서 $\operatorname{lap} w = f$이고 원점까지 연속미분가능합니다. $f$는 원점 밖에서 매끄러우므로 (4)에 의해 $\operatorname{New} f - w$는 구멍 뚫린 원판에서 조화이고 원점까지 연속미분가능합니다. 이런 함수는 원점까지 조화라는 것을 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (6)에서 보입니다. 그래서 $\operatorname{New} f$의 기울기는 원점 둘레에서 $w$의 기울기와 매끄러운 함수만큼만 다릅니다.
$$
\partial_2w(te_1) = \frac{1}{4}\,t\ln t \quad (0 < t < 1)
$$
이므로 (2)의 $d\ln(1/d)$는 $d$의 상수배로 바꿀 수 없습니다.
:::

:::counterexample[기본해를 두 번 미분해 적분 안에 넣을 수 없다]
$n \ge 2$, $\Omega = B(0, 1)$, $f = 1$이고 $i = j = 1$이라 합니다. $x = 0$에서 $\partial_1\partial_1\mathfrak{v}(-y)$는 기본해의 (4)에 의해 $\Omega - \{0\}$에서 절대적분가능하지 않으므로 (1)과 같은 꼴의 이계 편도함수의 식은 쓸 수 없습니다. 적분을 $\varepsilon < \lVert y \rVert < 1$에서 한 뒤 $\varepsilon \to 0$으로 보내면 값은 $0$이 되지만, (4)에 의해 원점에서 $\operatorname{lap}\operatorname{New} f = 1$이고 대칭에 의해 $\partial_1\partial_1\operatorname{New} f(0) = \frac{1}{n}$입니다. 다음 항목의 식에는 이 $\frac1n$이 따로 붙습니다.
:::

## 확인 질문

:::check[Ω 가 연결이 아니면 이 항목에서 달라지는 것이 있는가?]
없습니다. 증명은 $\Omega$가 유계 열린집합이라는 것만 씁니다. 서로소인 두 열린집합의 합집합이면 퍼텐셜은 두 곳의 자료의 퍼텐셜의 합입니다.
:::

:::check[유한 개의 점에서 f 의 값을 바꾸면 퍼텐셜이 달라지는가?]
달라지지 않습니다. 유한집합은 뺄 수 있는 집합이므로 적분이 같습니다. 그래서 (4)의 결론 $\operatorname{lap}\operatorname{New} f = f$는 $f$가 연속인 곳에서만 기대할 수 있습니다.
:::
