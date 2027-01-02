---
title: 무한대에서의 뉴턴 퍼텐셜
title_en: The Newtonian Potential at Infinity
aliases: [전체 공간의 푸아송 방정식의 유일성, 다중극 전개, 다항식으로 커지는 조화함수, multipole expansion, decay of Newtonian potentials, Liouville theorem with polynomial growth]
kind: theorem
field: partial-differential-equations
msc: ["31B10", "35J05", "35B40", "35B53"]
level: grad
summary: "유계인 곳에만 있는 자료의 뉴턴 퍼텐셜은 멀리서 자료의 적분을 기본해에 곱한 것과 비슷하다. 전체 공간에서 푸아송 방정식의 해를 하나로 정하는 무한대의 조건을 차원마다 찾고, 삼차원의 다중극 전개와 다항식보다 빠르지 않게 커지는 조화함수가 다항식이라는 것을 증명한다."
requires: [standard-inner-product, norm-in-inner-product-space, open-ball, natural-logarithm, limits-of-exponential-logarithm-and-powers, floor-function, taylor-theorem, series-indexed-from-zero, geometric-series, real-power, k-times-continuously-differentiable, mean-value-inequality, vector-fields-and-forms, harmonic-function-in-rn, integral-on-an-open-set, legendre-polynomials, legendre-equation-and-generating-function, interior-estimates-for-harmonic-functions, weyl-lemma, fundamental-solution-of-the-laplacian, newtonian-potential-of-bounded-data, hoelder-continuous-data-for-the-poisson-equation]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절의 Theorem 1.18 과 Proposition 1.19, p.18"
    checked: original
    note: "출처의 Proposition 1.19 는 지수 γ > 0 으로 커지는 조화함수가 차수가 γ 를 넘지 않는 다항식이라고 적는다. (4)가 같은 진술이고 지수 0 도 넣었다. 출처와 같이 안쪽 어림을 반지름이 커지는 공에 쓴다."
  - ref: dionne-partial-differential-equations
    loc: "리우빌 정리, laplace.tex:349–409; Fundamental Solutions 절, laplace.tex:770–857; Legendre Polynomials 절, 생성급수, special_functions.tex:1136–1141"
    checked: original
    note: "출처는 유계인 조화함수가 상수라는 정리와, 합성곱이 초함수의 뜻의 해라는 정리를 적는다. (2)는 이 둘을 고전적 해에서 합치고 차원마다 무한대의 조건을 나눈 것이다. 르장드르 다항식의 생성급수는 증명 없이 적혀 있고, (3)의 다중극 전개가 이 급수를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $C(p, r)$는 [[open-ball|닫힌 공]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. 기본해 $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], $\operatorname{New}$는 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]], 국소적으로 횔더 연속은 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. "$\lVert x \rVert \to \infty$에서 $u(x) \to 0$"은 모든 양수 $\varepsilon$마다 $\lVert x \rVert \ge N$이면 $|u(x)| \le \varepsilon$인 $N$이 있다는 뜻이다.

(1)과 (3)에서 $\Omega$는 유계 열린집합이고 $R > 0$, $\Omega \subseteq C(0, R)$이며, $f : \Omega \to \mathbb{R}$는 유계이고 [[integral-on-an-open-set|상자마다 적분가능]]하다.
$$
Q = \int_\Omega f, \qquad \Lambda = \int_\Omega |f|
$$
로 쓴다.

1. (멀리서의 꼴) $\lVert x \rVert \ge 2R$이면
   $$
   \begin{aligned}
   &|\operatorname{New} f(x) - Q\,\mathfrak{v}(x)| \\
   &\quad \le \frac{2^{n-1}R\Lambda}{n\kappa_n}\,\lVert x \rVert^{1-n}, \\
   &\lVert \operatorname{grad}\operatorname{New} f(x) - Q\operatorname{grad}\mathfrak{v}(x) \rVert \\
   &\quad \le \frac{(n-1)2^nR\Lambda}{n\kappa_n}\,\lVert x \rVert^{-n}
   \end{aligned}
   $$
   이다.
2. (전체 공간의 해) $R > 0$이고 $f : \mathbb{R}^n \to \mathbb{R}$가 국소적으로 횔더 연속이고 $C(0, R)$ 밖에서 $0$이라 하자. $\operatorname{New} f$는 $f$를 $B(0, R + 1)$로 제한한 함수의 뉴턴 퍼텐셜이고 $Q = \int_{\mathbb{R}^n}f$이다. $\operatorname{New} f$는 $\mathbb{R}^n$에서 두 번 연속미분가능하고 $\operatorname{lap}\operatorname{New} f = f$이다. 아래에서 해는 $\mathbb{R}^n$에서 두 번 연속미분가능하고 $\operatorname{lap} u = f$인 함수 $u$이다.
   - (i) $n \ge 3$이면 $\lVert x \rVert \to \infty$에서 $u(x) \to 0$인 해는 $\operatorname{New} f$ 하나뿐이다.
   - (ii) $n = 2$이면 유계인 해가 있는 것은 정확히 $Q = 0$일 때이다. 그때 유계인 해는 정확히 $\operatorname{New} f$에 상수를 더한 것이고, 그 가운데 $\lVert x \rVert \to \infty$에서 $0$으로 가는 것은 $\operatorname{New} f$ 하나뿐이다.
   - (iii) $n = 1$이면 유계인 해가 있는 것은 정확히 $Q = 0$일 때이고, 그때 유계인 해는 정확히 $\operatorname{New} f$에 상수를 더한 것이다. $|x| \to \infty$에서 $0$으로 가는 해가 있는 것은 정확히 $Q = 0$이고 $\int_{\mathbb{R}}yf(y)\,dy = 0$일 때이고, 그때 그 해는 $\operatorname{New} f$ 하나뿐이다.
3. ($n = 3$의 다중극 전개) $n = 3$이고 $\operatorname{Leg}_l$은 [[legendre-polynomials|르장드르 다항식]]이라 하자. $\lVert x \rVert > R$일 때 $y \ne 0$이면 $q_l(x, y) = \lVert y \rVert^l\operatorname{Leg}_l\Bigl(\dfrac{\langle x, y \rangle}{\lVert x \rVert\lVert y \rVert}\Bigr)$, $q_0(x, 0) = 1$, $l \ge 1$이면 $q_l(x, 0) = 0$으로 둔다. 그러면
   $$
   \begin{aligned}
   &\operatorname{New} f(x) \\
   &\ = -\frac{1}{4\pi}\sum_{l=0}^\infty\frac{1}{\lVert x \rVert^{l+1}} \\
   &\qquad\qquad \cdot \int_\Omega q_l(x, y)f(y)\,dy
   \end{aligned}
   $$
   이고, $l = N$까지의 합과 $\operatorname{New} f(x)$의 차는
   $$
   \frac{\Lambda}{4\pi}\Bigl(\frac{R}{\lVert x \rVert}\Bigr)^{N+1}\frac{1}{\lVert x \rVert - R}
   $$
   이하이다.
4. (다항식으로 커지는 조화함수) $u$가 $\mathbb{R}^n$ 위의 조화함수이고 실수 $A \ge 0$, $s \ge 0$이 모든 $x$에서 $|u(x)| \le A(1 + \lVert x \rVert^s)$를 만족하면, $u$는 차수가 $s$를 넘지 않는 다항식이 주는 함수이다.
:::

:::english
Let $\mathfrak{v}$ be the fundamental solution of the Laplacian and $\operatorname{New}$ the Newtonian potential of bounded data. In (1) and (3) let $\Omega \subseteq C(0, R)$ be a bounded open set, let $f : \Omega \to \mathbb{R}$ be bounded and integrable on every box, and put $Q = \int_\Omega f$, $\Lambda = \int_\Omega|f|$.

1. (Behaviour far away) If $\lVert x \rVert \ge 2R$, then $|\operatorname{New} f(x) - Q\mathfrak{v}(x)| \le \frac{2^{n-1}R\Lambda}{n\kappa_n}\lVert x \rVert^{1-n}$ and $\lVert \operatorname{grad}\operatorname{New} f(x) - Q\operatorname{grad}\mathfrak{v}(x) \rVert \le \frac{(n-1)2^nR\Lambda}{n\kappa_n}\lVert x \rVert^{-n}$.
2. (Solutions on the whole space) Let $R > 0$, let $f : \mathbb{R}^n \to \mathbb{R}$ be locally Hölder continuous and zero outside $C(0, R)$, let $\operatorname{New} f$ be the potential of its restriction to $B(0, R+1)$, and let $Q = \int_{\mathbb{R}^n}f$. Then $\operatorname{New} f$ is $C^2$ on $\mathbb{R}^n$ and $\operatorname{lap}\operatorname{New} f = f$. A solution means a $C^2$ function $u$ on $\mathbb{R}^n$ with $\operatorname{lap} u = f$. (i) If $n \ge 3$, the only solution tending to $0$ at infinity is $\operatorname{New} f$. (ii) If $n = 2$, a bounded solution exists exactly when $Q = 0$. The bounded solutions are then $\operatorname{New} f$ plus constants, and the only one tending to $0$ is $\operatorname{New} f$. (iii) If $n = 1$, a bounded solution exists exactly when $Q = 0$, and the bounded solutions are then $\operatorname{New} f$ plus constants. A solution tending to $0$ exists exactly when $Q = 0$ and $\int yf(y)\,dy = 0$, and then it is $\operatorname{New} f$.
3. (Multipole expansion for $n = 3$) Let $\lVert x \rVert > R$ and put $q_l(x, y) = \lVert y \rVert^l\operatorname{Leg}_l\bigl(\langle x, y \rangle/(\lVert x \rVert\lVert y \rVert)\bigr)$ for $y \ne 0$, $q_0(x, 0) = 1$ and $q_l(x, 0) = 0$ for $l \ge 1$. Then $\operatorname{New} f(x) = -\frac{1}{4\pi}\sum_{l=0}^\infty\lVert x \rVert^{-l-1}\int_\Omega q_l(x, y)f(y)\,dy$. The partial sum up to $l = N$ differs from $\operatorname{New} f(x)$ by at most $\frac{\Lambda}{4\pi}\bigl(\frac{R}{\lVert x \rVert}\bigr)^{N+1}\frac{1}{\lVert x \rVert - R}$.
4. (Harmonic functions of polynomial growth) If $u$ is harmonic on $\mathbb{R}^n$ and $|u(x)| \le A(1 + \lVert x \rVert^s)$ for all $x$, with $A, s \ge 0$, then $u$ is given by a polynomial of degree at most $s$.
:::

## 직관

멀리 있는 사람에게는 물체의 모양이 점으로 보입니다. 퍼텐셜도 그렇습니다. 자료가 $C(0, R)$ 안에 있고 $x$가 멀면 $\mathfrak{v}(x - y)$는 $y$에 거의 따르지 않으므로 $\mathfrak{v}(x)$로 바꾸고 자료의 합 $Q$만 남길 수 있습니다. 바꾼 오차는 $\mathfrak{v}$의 기울기에 $R$를 곱한 크기이고, 기울기는 기본해보다 한 차수 빨리 줄어듭니다.

해를 하나로 정하려면 무한대에서 무엇을 요구해야 할까요? $n \ge 3$이면 기본해가 무한대에서 $0$으로 가므로 "$0$으로 간다"는 조건이 해를 꼭 하나 고릅니다. $n = 2$이면 기본해는 로그이고 무한대에서 커집니다. 자료의 합이 $0$이 아니면 어떤 해도 유계일 수 없습니다. 평면의 한곳에 열을 계속 넣으면, 유계이면서 시간에 따라 변하지 않는 온도는 없다는 말입니다.

조건을 조금 늦추면 더해지는 조화함수가 얼마나 느는지는 (4)가 알려 줍니다. 일차로 커지는 것까지 허락하면 일차식만큼, 이차로 커지는 것까지 허락하면 조화인 이차식까지 늘어납니다.

## 증명

:::idea
(1)과 (3)은 $\mathfrak{v}(x - y)$를 $y$에 대해 펼친 것입니다. (1)은 평균값 부등식으로, (3)은 르장드르 다항식의 생성함수로 펼칩니다. (4)는 안쪽 어림을 반지름이 커지는 공에 쓰면 $s$보다 높은 계수의 편도함수가 모두 $0$이 된다는 것이고, (2)의 유일성은 (4)와 (1)에서 나옵니다.
:::

:::hint
$n = 2$에서 유계인 해 $u$가 있다고 하면 $u - \operatorname{New} f$는 조화이고 로그보다 빨리 커지지 않습니다. (4)를 $s = \frac12$로 쓰세요.
:::

:::proof
"기본해의 ($m$)", "유계 자료의 ($m$)"은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]와 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 ($m$)이다.

**1의 증명.** $y \in \Omega$라 하자. $x$와 $x - y$를 잇는 선분의 점은 노름이 $\lVert x \rVert - \lVert y \rVert \ge \lVert x \rVert - R \ge \frac12\lVert x \rVert$ 이상이다. 그래서 선분 위에서 $\lVert \operatorname{grad}\mathfrak{v} \rVert \le \dfrac{2^{n-1}}{n\kappa_n\lVert x \rVert^{n-1}}$이고(기본해의 (1)의 (ii)), [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)에 의해
$$
|\mathfrak{v}(x - y) - \mathfrak{v}(x)| \le \frac{2^{n-1}R}{n\kappa_n\lVert x \rVert^{n-1}}
$$
이다. 기본해의 (1)의 (iv)를 $m = \frac12\lVert x \rVert$로 쓰면
$$
\begin{aligned}
&\lVert \operatorname{grad}\mathfrak{v}(x - y) - \operatorname{grad}\mathfrak{v}(x) \rVert \\
&\quad \le \frac{(n-1)2^nR}{n\kappa_n\lVert x \rVert^n}
\end{aligned}
$$
이다. $f(y)$를 곱해 적분하면 첫 식이 나온다. 둘째 식은 유계 자료의 (1)의 식을 단위벡터와 내적한 뒤 같은 방법으로 얻는다.

**4의 증명.** $m = \lfloor s \rfloor + 1$이라 하자. $m > s$이다. 번호 열 $\tau$의 길이가 $m$이고 $x \in \mathbb{R}^n$, $r > 0$이면 $B(x, r)$에서 $|u| \le A(1 + (\lVert x \rVert + r)^s)$이므로 [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (4)에 의해
$$
|\partial_\tau u(x)| \le \frac{2^{n/2}C_\tau A\,(1 + (\lVert x \rVert + r)^s)}{r^m}
$$
이다. $r \to \infty$로 보내면 $\partial_\tau u(x) = 0$이다. 조화함수는 [[weyl-lemma|바일의 보조정리]]의 (4)에 의해 매끄럽다.

$x$를 고정하고 $g(t) = u(tx)$로 둔다. $g^{(k)}(t)$는 길이가 $k$인 번호 열 $(i_1, \dots, i_k)$마다 $x_{i_1}\cdots x_{i_k}\,\partial_{i_1}\cdots\partial_{i_k}u(tx)$를 만들어 모두 더한 것이다. 그래서 $g^{(m)} = 0$이고, [[taylor-theorem|테일러 정리]]의 (3)을 $0$과 $1$에 쓰면
$$
u(x) = \sum_{k=0}^{m-1}\frac{g^{(k)}(0)}{k!}
$$
이다. $g^{(k)}(0)$은 $x$의 $k$차 동차다항식이므로 $u$는 차수가 $m - 1 = \lfloor s \rfloor$ 이하인 다항식이다.

**2의 증명.** $\Omega = B(0, R + 1)$로 둔다. $f$는 연속이고 콤팩트 집합 밖에서 $0$이므로 유계이다. [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 (4)에 의해 $\operatorname{New} f$는 $\Omega$에서 두 번 연속미분가능하고 라플라시안이 $f$이다. 유계 자료의 (3)을 $G = \mathbb{R}^n - C(0, R)$로 쓰면 거기서 $\operatorname{New} f$는 조화이고 $f = 0$이다. 두 열린집합의 합집합이 $\mathbb{R}^n$이므로 $\operatorname{New} f$는 해이다. $u$가 해인 것은 정확히 $h = u - \operatorname{New} f$가 $\mathbb{R}^n$ 위의 조화함수일 때이다.

(i) $n \ge 3$이면 $\mathfrak{v}(x) \to 0$이고 $\lVert x \rVert^{1-n} \to 0$이므로 (1)에 의해 $\operatorname{New} f(x) \to 0$이다. $u(x) \to 0$인 해이면 $h(x) \to 0$이고 $h$는 연속이므로 유계이다. 안쪽 어림의 (5)에 의해 $h$는 상수이고, 그 상수는 $0$이다.

(ii) $n = 2$이면 (1)에 의해 $\operatorname{New} f(x) - \dfrac{Q}{2\pi}\ln\lVert x \rVert \to 0$이다. $Q = 0$이면 $\operatorname{New} f(x) \to 0$이고 $\operatorname{New} f$는 유계인 해이다. 거꾸로 유계인 해 $u$가 있다고 하자. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $|h(x)| \le A(1 + \lVert x \rVert^{1/2})$인 $A$가 있으므로 (4)에 의해 $h$는 상수이다. 따라서 $\operatorname{New} f$가 유계이고, 그러려면 $Q = 0$이어야 한다. 이 논법은 $Q = 0$일 때 유계인 해가 $\operatorname{New} f$에 상수를 더한 것뿐임도 보인다. 상수를 더한 것이 무한대에서 $0$으로 가는 것은 상수가 $0$일 때뿐이다.

(iii) $n = 1$이면 $\mathfrak{v}(x - y) = \frac12|x - y|$이다. $m_1 = \int_{\mathbb{R}}yf(y)\,dy$라 하면
$$
\begin{aligned}
\operatorname{New} f(x) &= \frac{Qx - m_1}{2} & &(x \ge R), \\
\operatorname{New} f(x) &= \frac{-Qx + m_1}{2} & &(x \le -R)
\end{aligned}
$$
이다. $\mathbb{R}$ 위의 조화함수는 $h(x) = \lambda x + \mu$ 꼴이므로([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (4)), $\operatorname{New} f + h$가 유계인 것은 정확히 $\frac{Q}{2} + \lambda = 0$이고 $-\frac{Q}{2} + \lambda = 0$일 때, 곧 $Q = 0$이고 $\lambda = 0$일 때이다. 이때 이 함수는 $x \ge R$에서 $-\frac{m_1}{2} + \mu$이고 $x \le -R$에서 $\frac{m_1}{2} + \mu$이다. 둘 다 $0$인 것은 정확히 $m_1 = 0$이고 $\mu = 0$일 때이다. 무한대에서 $0$으로 가는 해는 유계이므로 (iii)이 모두 나온다.

**3의 증명.** $\Omega \subseteq C(0, R)$이고 $\lVert x \rVert > R$이다. $y \in \Omega$, $y \ne 0$이면 $t = \lVert y \rVert/\lVert x \rVert < 1$이고 $c = \dfrac{\langle x, y \rangle}{\lVert x \rVert\lVert y \rVert} \in [-1, 1]$이며 $\lVert x - y \rVert^2 = \lVert x \rVert^2(1 - 2ct + t^2)$이다. [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (2)에 의해
$$
\frac{1}{\lVert x - y \rVert} = \sum_{l=0}^\infty\frac{q_l(x, y)}{\lVert x \rVert^{l+1}}
$$
이고, $y = 0$에서도 성립한다. 그 항목의 (3)에 의해 $|q_l(x, y)| \le \lVert y \rVert^l \le R^l$이므로 $l = N$까지의 합의 오차는 [[geometric-series|등비급수]]에 의해
$$
\begin{aligned}
&\sum_{l=N+1}^\infty\frac{R^l}{\lVert x \rVert^{l+1}} \\
&\quad = \Bigl(\frac{R}{\lVert x \rVert}\Bigr)^{N+1}\frac{1}{\lVert x \rVert - R}
\end{aligned}
$$
이하이다. $q_l(x, \cdot)$은 연속이다. 원점 밖에서는 분명하고, $l \ge 1$이면 $|q_l(x, y)| \le \lVert y \rVert^l$이므로 원점에서도 그렇다. $-\frac{1}{4\pi}f(y)$를 곱해 $\Omega$에서 적분하면 차는 진술에 적은 한계 이하이고, $N \to \infty$에서 $0$으로 가므로 급수가 $\operatorname{New} f(x)$로 수렴한다.
:::

## 예시와 반례

:::example[쌍극자]
$n = 3$이고 $Q = 0$이면 전개의 $l = 0$인 항이 사라지고, $\operatorname{Leg}_1(c) = c$이므로 첫 항은
$$
-\frac{1}{4\pi}\cdot\frac{\langle x, P \rangle}{\lVert x \rVert^3}, \qquad P = \int_\Omega yf(y)\,dy
$$
입니다($P$는 성분마다 적분한 벡터입니다). 크기가 $\lVert x \rVert^{-2}$입니다. 예를 들어 $f$가 $B(e_1, \frac12)$에서 $1$, $B(-e_1, \frac12)$에서 $-1$이면 공의 부피가 $\frac{\pi}{6}$이므로 $P = \frac{\pi}{3}e_1$이고 첫 항은 $-\dfrac{x_1}{12\lVert x \rVert^3}$입니다.
:::

:::example[차수가 정확히 s 인 조화다항식]
평면에서 $h(x) = x_1^2 - x_2^2$은 조화이고 $|h(x)| \le \lVert x \rVert^2$입니다. $s < 2$인 어떤 $s$로도 (4)의 가정을 만족하지 않으므로 차수의 한계는 낮출 수 없습니다.
:::

:::counterexample[평면에서 합이 0 이 아닌 자료]
$n = 2$이고 $f \ge 0$이 영함수가 아니며 콤팩트 집합 밖에서 $0$이고 매끄럽다고 합시다. $Q > 0$이므로 $\operatorname{lap} u = f$의 유계인 해는 없습니다. 삼차원에서는 같은 꼴의 자료에 무한대에서 $0$으로 가는 해가 있습니다.
:::

:::counterexample[지수함수처럼 커지는 조화함수]
(4)에서 다항식으로 커진다는 가정을 빼면 $u(x) = e^{x_1}\cos x_2$($n \ge 2$) 같은 조화함수가 있어 결론이 거짓입니다. 이 함수는 $x_1$축을 따라 어떤 거듭제곱보다 빨리 커집니다.
:::

## 확인 질문

:::check[n ≥ 3 에서 u(x) → 0 대신 u 가 유계라고만 하면 해는 몇 개인가?]
$\operatorname{New} f$에 상수를 더한 것이 모두 유계인 해이고 그것뿐입니다. 두 유계인 해의 차는 유계인 조화함수이므로 상수입니다.
:::

:::check[(1)의 x 에 대한 조건 ‖x‖ ≥ 2R 은 어디에 쓰이는가?]
$x$와 $x - y$를 잇는 선분이 원점에서 $\frac12\lVert x \rVert$보다 가까이 가지 않게 하는 데에 쓰입니다. $2$ 대신 $1$보다 큰 다른 수를 써도 상수만 달라집니다.
:::
