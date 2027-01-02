---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[중심의 두 배를 넘지 않는 범위]
$p \in \mathbb{R}^3$이고 $u$는 $B(p, 1)$ 위의 $0$ 이상인 조화함수로 $u(p) = 1$이다.

1. 그런 모든 $u$에서 $C(p, r)$의 모든 점의 값이 $2$ 이하인 $r$ 가운데 가장 큰 것을 구하라.
2. 그런 모든 $u$에서 $C(p, r)$의 모든 점의 값이 $\frac12$ 이상인 $r$ 가운데 가장 큰 것을 구하라.
3. $C(p, \frac12)$의 두 점에서의 값의 비는 얼마까지 커질 수 있는가?
:::

:::solution
[[harnack-inequality-in-rn|ℝⁿ 의 하르나크 부등식]]의 (1)을 $n = 3$, $R = 1$로 쓰면 $\lVert x - p \rVert = s < 1$에서
$$
\frac{1 - s}{(1 + s)^2} \le u(x) \le \frac{1 + s}{(1 - s)^2}
$$
이다. $s$가 커지면 왼쪽은 줄고 오른쪽은 커진다. 그리고 (2)에 의해 한 함수 $u$가 모든 $s$에서 $p + se_1$에서는 오른쪽 등식을, $p - se_1$에서는 왼쪽 등식을 만족한다.

**1.** 따라서 조건은 정확히 $\dfrac{1 + r}{(1 - r)^2} \le 2$이다. 정리하면 $2r^2 - 5r + 1 \ge 0$이고, $0 \le r < 1$에서 이것은 $r \le \dfrac{5 - \sqrt{17}}{4}$와 같다. 답은
$$
r = \frac{5 - \sqrt{17}}{4} = 0.219\cdots
$$
이다.

**2.** 조건은 정확히 $\dfrac{1 - r}{(1 + r)^2} \ge \dfrac12$, 곧 $r^2 + 4r - 1 \le 0$이다. 답은 $r = \sqrt5 - 2 = 0.236\cdots$이다. 두 배로 커지는 것이 절반으로 줄어드는 것보다 조금 더 가까이에서 일어날 수 있다.

**3.** ℝⁿ 의 하르나크 부등식의 (1)에서 비는 $3^3 = 27$ 이하이다. 위의 등식을 만족하는 함수에서 $s = \frac12$이면
$$
\begin{aligned}
u\bigl(p + \tfrac12e_1\bigr) &= \frac{3/2}{1/4} = 6, \\
u\bigl(p - \tfrac12e_1\bigr) &= \frac{1/2}{9/4} = \frac29
\end{aligned}
$$
이고 그 비는 $27$이다. 따라서 가장 큰 비는 $27$이다.
:::

:::exercise[공의 바깥에서 경계값이 이차식인 문제]
$n \ge 2$이다. $\lVert x \rVert \ge 1$에서 연속이고 $\lVert x \rVert > 1$에서 조화이며 무한대에서 정칙이고, $\lVert y \rVert = 1$이면
$$
u(y) = 1 + y_1 + y_1y_2
$$
인 함수 $u$를 생각한다.

1. $u$를 구하라.
2. 그런 함수는 하나뿐임을 보여라.
3. "무한대에서 정칙"이라는 조건을 빼면 어떻게 되는가?
:::

:::solution
**1.** $1$, $x_1$, $x_1x_2$는 차수가 $0$, $1$, $2$인 동차다항식이고 조화이다. [[kelvin-transform|켈빈 변환]]의 (5)를 $R = 1$로 쓰면 $\lVert x \rVert^{2-n-2k}P(x)$는 원점 밖에서 조화이고, $\lVert x \rVert = 1$에서는 $P(x)$와 같다. 따라서
$$
\begin{aligned}
u(x) &= \frac{1}{\lVert x \rVert^{n-2}} + \frac{x_1}{\lVert x \rVert^n} \\
&\quad + \frac{x_1x_2}{\lVert x \rVert^{n+2}}
\end{aligned}
$$
로 두면 조화이고 경계값이 맞다. 첫 항의 크기는 $\lVert x \rVert^{2-n}$이고 나머지 두 항은 $\lVert x \rVert \ge 1$에서 그보다 크지 않으므로, 켈빈 변환의 (3)의 (다)에 의해 $u$는 무한대에서 정칙이다. $n = 2$이면 첫 항은 상수 $1$이다.

**2.** 두 함수의 차를 $d$라 하자. $d$는 $\lVert x \rVert > 1$에서 조화이고 무한대에서 정칙이며 $\lVert x \rVert = 1$에서 $0$이다. $R = 1$인 켈빈 변환 $\operatorname{Kel}_1d$는 $0 < \lVert x \rVert < 1$에서 조화이고, $0 < \lVert x \rVert \le 1$에서 $\lVert x \rVert^{2-n}d(x^*)$로 정하면 연속이며 구면에서 $0$이다. 켈빈 변환의 (3)의 (가)에 의해 이것은 $0$까지 조화함수로 넓혀진다. 그래서 $C(0, 1)$에서 연속이고 $B(0, 1)$에서 조화이며 구면에서 $0$인 함수를 얻고, [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 그것은 $0$이다. 따라서 $d = 0$이다.

**3.** 하나뿐이 아니다. $n \ge 3$이면 $1 - \lVert x \rVert^{2-n}$이, $n = 2$이면 $\ln\lVert x \rVert$가 $\lVert x \rVert > 1$에서 조화이고 구면에서 $0$이다. 그 상수배를 $u$에 더해도 경계값은 그대로이다. $n \ge 3$일 때 더한 함수는 유계이다. 그래서 $n \ge 3$에서는 조건을 "유계"로 바꾸어도 모자라고, $n = 2$에서는 "유계"가 바로 무한대에서 정칙이라는 뜻이다.
:::

:::exercise[기울기로 가려내는 제거가능 특이점]
$n \ge 2$이고 $U \subseteq \mathbb{R}^n$은 열린집합이며 $p \in U$이다. $u$는 $U - \{p\}$ 위의 조화함수이다.

1. $x \to p$일 때 $\lVert x - p \rVert^{n-1}\lVert \operatorname{grad} u(x) \rVert \to 0$이면, $U - \{p\}$에서 $u$와 같은 $U$ 위의 조화함수가 있음을 보여라.
2. 1의 가정을 "$\lVert x - p \rVert^{n-1}\lVert \operatorname{grad} u(x) \rVert$이 $p$의 둘레에서 유계이다"로 바꿀 수 있는가?
:::

:::solution
평행이동하여 $p = 0$이라 한다.

**1.** 기울기의 가정을 $u$ 자신의 크기로 옮기고 [[removable-singularity-in-rn|ℝⁿ 의 조화함수의 제거가능 특이점]]의 (1)을 쓴다. $\varepsilon > 0$이라 하자. 가정에 의해 $C(0, \delta) \subseteq U$이고 $0 < \lVert x \rVert \le \delta$에서
$$
\lVert \operatorname{grad} u(x) \rVert \le \varepsilon\lVert x \rVert^{1-n}
$$
인 $0 < \delta < 1$이 있다. $A$를 $\lVert x \rVert = \delta$에서 $|u|$의 최댓값이라 하자. $\omega$가 단위벡터이고 $0 < s \le \delta$이면 반지름을 따라 적분하여
$$
\begin{aligned}
&|u(s\omega)| \\
&\ = \Bigl|u(\delta\omega) - \int_s^\delta \langle \operatorname{grad} u(t\omega), \omega \rangle\,dt\Bigr| \\
&\ \le A + \varepsilon\int_s^\delta t^{1-n}\,dt
\end{aligned}
$$
를 얻는다.

$n \ge 3$이면 마지막 적분은 $\dfrac{s^{2-n}}{n - 2}$ 이하이므로
$$
s^{n-2}|u(s\omega)| \le As^{n-2} + \frac{\varepsilon}{n - 2}
$$
이다. $s$가 충분히 작으면 오른쪽은 $\dfrac{2\varepsilon}{n - 2}$ 이하이다. $\varepsilon$은 아무 양수나 되므로 $\lVert x \rVert^{n-2}u(x) \to 0$이다.

$n = 2$이면 적분은 $\ln\dfrac\delta s \le \ln\dfrac1s$이므로
$$
\frac{|u(s\omega)|}{\ln(1/s)} \le \frac{A}{\ln(1/s)} + \varepsilon
$$
이고, 같은 까닭으로 $u(x)/\ln\lVert x \rVert \to 0$이다.

어느 쪽이든 ℝⁿ 의 조화함수의 제거가능 특이점의 (1)의 가정이 성립하므로 결론이 나온다.

**2.** 바꿀 수 없다. 기본해 $\mathfrak{v}$는 $\mathbb{R}^n - \{0\}$에서 조화이고, [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)의 (ii)에 의해
$$
\lVert x \rVert^{n-1}\lVert \operatorname{grad}\mathfrak{v}(x) \rVert = \frac{1}{n\kappa_n}
$$
로 유계이다. 그러나 $\mathfrak{v}$는 ℝⁿ 의 조화함수의 제거가능 특이점의 (3)에 의해 $0$까지 연속으로 넓혀지지 않는다.

$n = 1$이면 1이 거짓이다. $x > 0$에서 $1$, $x < 0$에서 $0$인 함수는 $\mathbb{R} - \{0\}$에서 조화이고 기울기가 $0$이지만 $0$까지 넓혀지지 않는다. 점 하나를 빼면 직선이 두 조각으로 나뉘기 때문이다.
:::

:::exercise[평평한 경계에서 값과 기울기가 함께 0 이면]
$n$은 자연수이고 $U \subseteq \mathbb{R}^n$은 연결 열린집합이며, $x \in U$이면 $x^\vee = (x', -x_n) \in U$라 하자. $U_+ = \{x \in U : x_n > 0\}$, $U_0 = \{x \in U : x_n = 0\} \ne \emptyset$으로 쓴다. $u : U_+ \cup U_0 \to \mathbb{R}$는 연속이고 $U_+$에서 조화이며 다음 두 조건을 만족한다.

- (가) $U_0$에서 $u = 0$이다.
- (나) $U_0$의 모든 점 $q$에서 $x \in U_+$가 $q$로 갈 때 $\partial_nu(x) \to 0$이다.

1. $u = 0$임을 보여라.
2. (가)만으로나 (나)만으로는 모자람을 보여라.
3. "조화"를 "두 번 연속미분가능하고 $\operatorname{lap} u = 1$"로 바꾸면 1의 결론이 성립하는가?
:::

:::solution
**1.** 두 조건에서 $u$를 $U$ 전체로 늘리는 방법이 하나씩 나온다. [[reflection-principle-in-rn|ℝⁿ 의 반사 원리]]의 (1)과 (가)에 의해, $x_n < 0$에서 $-u(x^\vee)$로 늘인 $\tilde{u}$는 $U$에서 조화이다. 같은 항목의 (2)와 (나)에 의해, $x_n < 0$에서 $u(x^\vee)$로 늘인 $\hat{u}$도 $U$에서 조화이다.

$U_0$의 한 점의 둘레에 $x_n > 0$인 점이 있으므로 $U_+$는 공집합이 아닌 열린집합이고, 거기서 $\tilde{u} = u = \hat{u}$이다. $U$는 연결이므로 [[real-analyticity-of-harmonic-functions|조화함수의 해석성]]의 (3)에 의해 $U$ 전체에서 $\tilde{u} = \hat{u}$이다. $x \in U_+$라 하자. $x^\vee$에서 두 함수의 값을 견주면 $-u(x) = u(x)$이므로 $u(x) = 0$이다. $U_0$에서는 (가)에 의해 $0$이다.

**2.** $U = \mathbb{R}^n$에서 $u(x) = x_n$은 (가)를 만족하지만 (나)를 만족하지 않고, $u = 1$은 (나)를 만족하지만 (가)를 만족하지 않는다. 둘 다 조화이고 $0$이 아니다.

**3.** 성립하지 않는다. $u(x) = \frac12x_n^2$은 $\operatorname{lap} u = 1$이고 $x_n = 0$에서 $u$와 $\partial_nu$가 모두 $0$이지만 $0$이 아니다. 이 방정식에서는 홀함수로 늘인 것의 라플라시안이 아래쪽에서 $-1$이 되어, 두 번 연속미분가능한 해가 나오지 않는다.

디리클레 문제에서는 경계값만, 노이만 문제에서는 법선도함수만 정해 준다. 1은 평평한 경계의 일부분에서라도 둘을 함께 정해 주면 조화함수가 많아야 하나라는 뜻이다. 그 대신 둘을 마음대로 줄 수는 없다. 예를 들어 값을 $0$으로 주면 $\tilde{u}$가 매끄러우므로 법선도함수도 매끄러운 함수여야 한다.
:::

:::exercise[안에서 맞닿은 두 영역의 경계 기울기]
$\Omega_1, \Omega_2 \subseteq \mathbb{R}^n$은 경계가 매끄럽고 연결인 유계 열린집합이고 $\Omega_1 \subseteq \Omega_2$, $\Omega_1 \ne \Omega_2$이며 $p \in \partial\Omega_1 \cap \partial\Omega_2$이다. $i = 1, 2$에 대하여 $u_i \in C^1(\overline{\Omega_i}) \cap C^2(\Omega_i)$는 $\Omega_i$에서 $\operatorname{lap} u_i = 1$, $\partial\Omega_i$에서 $u_i = 0$을 만족한다고 하자.

1. $p$에서 $\Omega_1$과 $\Omega_2$의 바깥쪽 단위법벡터가 같음을 보여라. 이것을 $\nu$로 쓴다.
2. $\partial_\nu u_1(p) < \partial_\nu u_2(p)$임을 보여라.
3. 반지름이 $r < R$인 두 공이 한 점에서 안으로 접할 때 2를 직접 확인하라.
:::

:::solution
**1.** 두 법벡터를 $\nu_1$, $\nu_2$라 하고 $\nu_1 \ne \nu_2$라 하자. $v = \nu_2 - \nu_1$이면 $\langle \nu_1, \nu_2 \rangle < 1$이므로
$$
\begin{aligned}
\langle v, \nu_1 \rangle &= \langle \nu_1, \nu_2 \rangle - 1 < 0, \\
\langle v, \nu_2 \rangle &= 1 - \langle \nu_1, \nu_2 \rangle > 0
\end{aligned}
$$
이다. [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (2)의 (ii)에 의해 충분히 작은 $t > 0$에서 $p + tv \in \Omega_1$이고 $p + tv \notin \overline{\Omega_2}$이다. $\Omega_1 \subseteq \Omega_2$에 어긋난다.

**2.** 먼저 $\Omega_2$에서 $u_2 < 0$이다. $\operatorname{lap} u_2 \ge 0$이므로 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (2)의 (i)에 의해 $u_2 \le 0$이다. $\Omega_2$의 점에서 값이 $0$이면 [[hopf-boundary-point-lemma|호프의 경계점 보조정리와 강한 최대 원리]]의 (2)에 의해 $u_2$는 상수인데, 그러면 $\operatorname{lap} u_2 = 1$일 수 없다.

$\overline{\Omega_1}$에서 $w = u_2 - u_1$로 두자. $w$는 $\Omega_1$에서 조화이고 $\partial\Omega_1$에서는 $w = u_2 \le 0$이다. $\partial\Omega_1$에 $\Omega_2$의 점 $q$가 있다. 없다고 하면 $\Omega_2$는 서로소인 두 열린집합 $\Omega_1$과 $\Omega_2 - \overline{\Omega_1}$의 합집합이고, $\Omega_2$가 연결이고 $\Omega_1 \ne \emptyset$이므로 $\Omega_2 = \Omega_1$이 되어 가정에 어긋난다. 그래서 $w(q) = u_2(q) < 0$이다.

최대 원리에 의해 $\overline{\Omega_1}$에서 $w \le 0$이다. $\Omega_1$의 점에서 $w = 0$이면 $\Omega_1$이 연결이므로 강한 최대 원리에 의해 $w$는 상수 $0$이고, 연속이므로 $w(q) = 0$이 되어 모순이다. 따라서 $\Omega_1$에서 $w < 0$이다.

이제 $p$를 본다. $w(p) = 0$이다. 경계가 매끄러운 유계 열린집합의 (4)에 의해 $B(p - R_0\nu, R_0) \subseteq \Omega_1$인 $R_0 > 0$이 있다. 이 공에서 $w$는 조화이고 $w < 0 = w(p)$이므로 호프의 경계점 보조정리와 강한 최대 원리의 (1)을 $L = \operatorname{lap}$, $\eta = \nu$로 쓸 수 있다((가)의 경우). $w \in C^1(\overline{\Omega_1})$이므로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (5)에 의해
$$
\begin{aligned}
\partial_\nu w(p) &= \lim_{t \to 0+}\frac{w(p) - w(p - t\nu)}{t} \\
&> 0
\end{aligned}
$$
이다. 이것이 $\partial_\nu u_2(p) > \partial_\nu u_1(p)$이다.

**3.** 중심이 $c$이고 반지름이 $r$인 공에서 해는 $\dfrac{\lVert x - c \rVert^2 - r^2}{2n}$이고 그 법선도함수는 $\dfrac rn$이다. 큰 공에서는 $\dfrac Rn$이므로 $\dfrac rn < \dfrac Rn$이다.

최대 원리만 쓰면 $w \le 0$에서 $\partial_\nu w(p) \ge 0$까지만 나온다. 등호를 없애는 것이 호프의 보조정리의 몫이다.
:::

:::exercise[평평한 바닥에 놓인 반구의 바깥]
$n = 3$이고
$$
D = \{x \in \mathbb{R}^3 : \lVert x \rVert > 1,\ x_3 > 0\}
$$
이다. $\overline{D}$에서 연속이고 $D$에서 조화이며 다음을 만족하는 $u$를 모두 구하라.

- $x \in \overline{D}$, $x_3 = 0$이면 $u(x) = 0$이다.
- $\lVert y \rVert = 1$, $y_3 \ge 0$이면 $u(y) = y_1^2y_3$이다.
- $\lVert x \rVert \to \infty$일 때 $u(x) \to 0$이다.

어떤 방법으로 구할지 까닭과 함께 정하고, 다른 방법이 왜 막히거나 품이 더 드는지도 적어라.
:::

:::solution
**방법 고르기.** 영역을 이루는 것은 평면과 구면이고 경계값은 다항식이다. 바닥에서 값이 $0$이므로 홀함수로 늘이면 바닥이 없어지고 공의 바깥 문제가 된다. 공의 바깥은 켈빈 변환으로 공의 안이 된다. 공 안에서 경계값이 다항식인 디리클레 문제는 조화다항식을 찾는 일이다. 그래서 반사, 켈빈 변환, 조화다항식의 차례로 푼다.

- 등각사상으로 푸는 방법은 $n \ge 3$이라 쓸 수 없다.
- 방사형으로 놓는 방법은 경계값이 방향에 따라 다르므로 쓸 수 없다.
- 그린 함수로 적는 방법은 쓸 수 있으나 품이 더 든다. 극을 평면과 구면에 대해 반사한 네 점으로 그린 함수를 만든 뒤, 그 법선도함수와 $y_1^2y_3$의 곱을 반구면에서 적분해야 한다. 영역이 유계가 아니어서 적분으로 적은 식이 해라는 것도 따로 보여야 한다.
- 최대 원리는 해가 하나뿐임을 줄 뿐 해를 만들어 주지 않는다. 아래에서 그 일에만 쓴다.

**해를 찾기.** 해 $u$가 있다면 [[reflection-principle-in-rn|ℝⁿ 의 반사 원리]]의 (1)에 의해 $x_3$에 대한 홀함수로 늘인 것은 $\lVert x \rVert > 1$에서 조화이다. 경계값 $y_1^2y_3$은 이미 $y_3$에 대해 홀함수이므로 늘인 함수의 구면에서의 값은 구면 전체에서 $y_1^2y_3$이다.

먼저 공 안에서 경계값이 $y_1^2y_3$인 조화다항식을 찾는다. $r = \lVert x \rVert$로 쓰면 $\operatorname{lap}(x_1^2x_3) = 2x_3$이고 $\operatorname{lap}(r^2x_3) = 6x_3 + 4x_3 = 10x_3$이므로
$$
P_3(x) = x_1^2x_3 - \frac{r^2x_3}{5}
$$
은 삼차의 조화 동차다항식이다. $r = 1$에서 $y_1^2y_3 = P_3(y) + \frac15y_3$이다. [[kelvin-transform|켈빈 변환]]의 (5)를 $n = 3$, $R = 1$로 쓰면 $P_3$과 일차식 $\frac15x_3$은 바깥에서 각각 $r^{-7}P_3$과 $r^{-3}\cdot\frac15x_3$이 된다. 따라서
$$
\begin{aligned}
u(x) &= \frac{x_1^2x_3}{\lVert x \rVert^7} - \frac{x_3}{5\lVert x \rVert^5} \\
&\quad + \frac{x_3}{5\lVert x \rVert^3}
\end{aligned}
$$
가 후보이다.

**확인.** 켈빈 변환의 (5)에 의해 $u$는 $\mathbb{R}^3 - \{0\}$에서 조화이다. $x_3 = 0$이면 $0$이고, $\lVert y \rVert = 1$이면 $y_1^2y_3 - \frac15y_3 + \frac15y_3 = y_1^2y_3$이다. 세 항의 크기는 차례로 $r^{-4}$, $r^{-4}$, $r^{-2}$ 이하이므로 무한대에서 $0$으로 간다. 곧 $u$는 해이다.

**하나뿐이다.** 두 해의 차를 $d$라 하고 $\varepsilon > 0$이라 하자. $\lVert x \rVert \ge \rho$인 $\overline{D}$의 모든 점에서 $|d(x)| \le \varepsilon$인 $\rho > 1$을 잡는다. 콤팩트 집합 $K = \{x \in \overline{D} : \lVert x \rVert \le \rho\}$의 경계에서는, 바닥과 작은 반구면에서 $d = 0$이고 $\lVert x \rVert = \rho$에서 $|d| \le \varepsilon$이다. $d$는 $K$의 내부에서 조화이므로 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)의 (ii)에 의해 $K$에서 $|d| \le \varepsilon$이고, 따라서 $\overline{D}$에서 $|d| \le \varepsilon$이다. $\varepsilon$은 아무 양수나 되므로 $d = 0$이다. 답은 위의 $u$ 하나이다.

경계값이 $y_3$에 대해 짝함수인 $y_1^2$이었다면 홀함수로 늘인 경계값이 적도에서 끊어진다. 바닥에서의 값 $0$과도 이어지지 않는다. 그때에는 다항식으로 풀 수 없고, 바닥과 반구면이 만나는 곳에서 연속인 해도 없다.
:::
