---
title: 두 4-속도 사이의 신속도
title_en: Rapidity Between Two Four-Velocities
aliases: [신속도 거리, 4-속도의 공간, 속도 공간의 거리, rapidity distance, velocity space, hyperbolic space of four-velocities]
kind: theorem
field: relativity
msc: ["83A05", "51M10"]
level: undergrad
summary: 두 4-속도의 로런츠 인자의 역쌍곡코사인을 둘 사이의 신속도라 한다. 신속도는 4-속도 전체의 집합 위의 거리이고 로런츠 변환으로 바뀌지 않으며, 한 평면 안에서는 그대로 더해진다. 공간이 2차원이면 이 거리는 쌍곡면 모형의 쌍곡 거리이고 속도는 클라인 모형의 점이다.
requires: [minkowski-form, subspaces-of-minkowski-space, inertial-observer, relative-velocity, orthochronous-lorentz-group, hyperbolic-tangent-and-inverses, reversed-cauchy-schwarz-inequality, metric-space, hyperboloid-model, klein-model, hyperbolic-cosine-and-sine, lorentz-boost, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.6절, 식 (80)–(85), p.25–26; 식 (87), p.27"
    checked: original
    note: "출처는 4-속도의 집합 (80)에 형식을 제한해 얻는 리만 계량에서 신속도가 측지 거리라고 하고, p.27 에서 (87)을 쌍곡 삼각형의 코사인 법칙이라 부른다. 출처의 (87)은 첫 항의 첨자가 둘 다 1 로 인쇄되어 있다. 이 항목은 계량을 쓰지 않고 신속도를 역쌍곡코사인으로 정한 뒤 거리의 조건을 직접 확인한다. (87)의 각은 두 부스트의 속도 사이의 각이어서 이 항목의 (3)과 사인 항의 부호가 반대이다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4.2절, 식 (1.18)–(1.19)와 그 다음 문단, p.12"
    checked: original
    note: "출처는 신속도를 속도의 역쌍곡탄젠트로 정하고 같은 방향의 부스트를 합성하면 더해진다고 적는다. 이 항목의 (1)과 (5)에 해당한다. 예시 '신속도를 더해 속도를 합성하기'는 같은 쪽에서 속도의 식을 얻는 계산과 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 $\eta$와 $q$, 표준기저의 $e_0$은 [[minkowski-form|민코프스키 공간]]의 것이며, $u^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 것이다. 4-속도는 [[inertial-observer|관성 관찰자와 4-속도]], 상대속력은 [[relative-velocity|상대속도]], $\operatorname{O}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. $\operatorname{arcosh}$, $\operatorname{artanh}$, $\tanh$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다. 4-속도 전체의 집합을 $\mathcal{U}_n$으로 쓴다.

$u, u' \in \mathcal{U}_n$이면 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (5)에 의해 $-\eta(u, u') \ge 1$이다.
$$
\chi(u, u') = \operatorname{arcosh}\bigl(-\eta(u, u')\bigr) \ge 0
$$
을 $u$와 $u'$ 사이의 **신속도**라 한다.

아래에서 $u, u', u'' \in \mathcal{U}_n$이다.

1. (속도와의 관계) $\chi = \chi(u, u')$, $\gamma = -\eta(u, u')$이고 $v$가 $u$와 $u'$의 상대속력이면
   $$
   \begin{aligned}
   &\cosh \chi = \gamma, \quad \tanh \chi = v, \\
   &\chi = \operatorname{artanh} v, \quad \exp(\chi) = \sqrt{\frac{1 + v}{1 - v}}
   \end{aligned}
   $$
   이다. $s$가 실수이고 $\mathbf{e} \in \mathbb{R}^n$이 단위벡터이면 $e_0$과 $(\cosh s, \sinh s\, \mathbf{e})$ 사이의 신속도는 $|s|$이다.
2. (로런츠 변환) $\Lambda \in \operatorname{O}^{+}(1, n)$이면 $\chi(\Lambda u, \Lambda u') = \chi(u, u')$이다.
3. (코사인 법칙) $a, b \ge 0$이고 $\mathbf{e}$, $\mathbf{f}$가 $\mathbb{R}^n$의 단위벡터이며 $u = (\cosh a, \sinh a\, \mathbf{e})$, $u'' = (\cosh b, \sinh b\, \mathbf{f})$이면 $\chi(u, e_0) = a$, $\chi(e_0, u'') = b$이고
   $$
   \begin{aligned}
   \cosh \chi(u, u'') &= \cosh a \cosh b \\
   &\quad - \langle \mathbf{e}, \mathbf{f} \rangle \sinh a \sinh b
   \end{aligned}
   $$
   이다.
4. (거리) $\chi$는 $\mathcal{U}_n$ 위의 [[metric-space|거리]]이다. 특히
   $$
   \chi(u, u'') \le \chi(u, u') + \chi(u', u'')
   $$
   이다. 등호가 성립하는 것은 정확히 $u' = \alpha u + \beta u''$인 $0$ 이상의 실수 $\alpha$, $\beta$가 있을 때이다.
5. (한 평면의 4-속도) $f \in u^{\perp}$이고 $q(f) = 1$이라 하자. 실수 $s$에 대하여 $u(s) = \cosh s\, u + \sinh s\, f$는 4-속도이고
   $$
   \chi\bigl(u(s), u(s')\bigr) = |s - s'|
   $$
   이다. $u$와 $f$가 생성하는 평면에 있는 4-속도는 모두 어떤 $s$의 $u(s)$이다.
6. (쌍곡면 모형과 클라인 모형) $n = 2$이고 $x = (x_0, x_1, x_2)$에 대하여 $P(x) = (x_1, x_2, x_0)$이라 하자. $\mathcal{Q}$, $\operatorname{Hb}$, $\mathfrak{H}$와 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperboloid-model|쌍곡면 모형]], $\operatorname{Kl}$은 [[klein-model|클라인 모형]]의 것이다. $P$는 $\mathcal{U}_2$에서 $\mathcal{Q}$로 가는 전단사이다. $u, u' \in \mathcal{U}_2$이고 $\operatorname{Hb}(z) = P(u)$, $\operatorname{Hb}(z') = P(u')$인 $z, z' \in \mathfrak{H}$를 잡으면
   $$
   \chi(u, u') = d_{\mathfrak{H}}(z, z')
   $$
   이다. 또 $u = \gamma(1, \mathbf{v})$이면 $\operatorname{Kl}(z) = \mathbf{v}$이다.
:::

:::english
Let $n$ be a natural number, and let $\eta$, $q$, $e_0$ and $u^{\perp}$ be those of Minkowski space $\mathbb{R}^{1+n}$. Four-velocities, relative speeds, the orthochronous Lorentz group $\operatorname{O}^{+}(1, n)$ and the functions $\operatorname{arcosh}$, $\operatorname{artanh}$, $\tanh$ are as in the earlier definitions. Write $\mathcal{U}_n$ for the set of all four-velocities.

If $u, u' \in \mathcal{U}_n$, then $-\eta(u, u') \ge 1$ by the reversed Cauchy–Schwarz inequality. The number
$$
\chi(u, u') = \operatorname{arcosh}\bigl(-\eta(u, u')\bigr) \ge 0
$$
is called the **rapidity** between $u$ and $u'$.

Below, $u, u', u'' \in \mathcal{U}_n$.

1. (Relation to speed) If $\chi = \chi(u, u')$, $\gamma = -\eta(u, u')$ and $v$ is the relative speed of $u$ and $u'$, then
   $$
   \begin{aligned}
   &\cosh \chi = \gamma, \quad \tanh \chi = v, \\
   &\chi = \operatorname{artanh} v, \quad \exp(\chi) = \sqrt{\frac{1 + v}{1 - v}} .
   \end{aligned}
   $$
   If $s$ is a real number and $\mathbf{e} \in \mathbb{R}^n$ is a unit vector, the rapidity between $e_0$ and $(\cosh s, \sinh s\, \mathbf{e})$ is $|s|$.
2. (Lorentz transformations) If $\Lambda \in \operatorname{O}^{+}(1, n)$, then $\chi(\Lambda u, \Lambda u') = \chi(u, u')$.
3. (Law of cosines) If $a, b \ge 0$, if $\mathbf{e}$, $\mathbf{f}$ are unit vectors of $\mathbb{R}^n$, and if $u = (\cosh a, \sinh a\, \mathbf{e})$ and $u'' = (\cosh b, \sinh b\, \mathbf{f})$, then $\chi(u, e_0) = a$, $\chi(e_0, u'') = b$ and
   $$
   \begin{aligned}
   \cosh \chi(u, u'') &= \cosh a \cosh b \\
   &\quad - \langle \mathbf{e}, \mathbf{f} \rangle \sinh a \sinh b .
   \end{aligned}
   $$
4. (Metric) $\chi$ is a metric on $\mathcal{U}_n$. In particular
   $$
   \chi(u, u'') \le \chi(u, u') + \chi(u', u'') .
   $$
   Equality holds if and only if $u' = \alpha u + \beta u''$ for some nonnegative real numbers $\alpha$, $\beta$.
5. (Four-velocities in one plane) Let $f \in u^{\perp}$ with $q(f) = 1$. For every real number $s$, $u(s) = \cosh s\, u + \sinh s\, f$ is a four-velocity, and
   $$
   \chi\bigl(u(s), u(s')\bigr) = |s - s'| .
   $$
   Every four-velocity in the plane spanned by $u$ and $f$ is $u(s)$ for some $s$.
6. (Hyperboloid model and Klein model) Let $n = 2$ and $P(x) = (x_1, x_2, x_0)$ for $x = (x_0, x_1, x_2)$. Let $\mathcal{Q}$, $\operatorname{Hb}$, $\mathfrak{H}$ and the hyperbolic distance $d_{\mathfrak{H}}$ be those of the hyperboloid model, and $\operatorname{Kl}$ that of the Klein model. Then $P$ is a bijection from $\mathcal{U}_2$ to $\mathcal{Q}$. If $u, u' \in \mathcal{U}_2$ and $z, z' \in \mathfrak{H}$ satisfy $\operatorname{Hb}(z) = P(u)$ and $\operatorname{Hb}(z') = P(u')$, then
   $$
   \chi(u, u') = d_{\mathfrak{H}}(z, z') .
   $$
   If moreover $u = \gamma(1, \mathbf{v})$, then $\operatorname{Kl}(z) = \mathbf{v}$.
:::

## 직관

속도는 더하기에 좋은 양이 아닙니다. $\frac{1}{2}$과 $\frac{1}{2}$을 합성하면 $\frac{4}{5}$가 됩니다. 평면의 직선을 기울기로 재면 비슷한 일이 생깁니다. 두 직선을 이어서 돌릴 때 기울기는 더해지지 않고 각은 더해집니다. 신속도는 4-속도들 사이의 각과 같은 것입니다. 그래서 한 평면 안에서는 그대로 더해집니다.

4-속도는 모두 $q(u) = -1$인 곡면 위에 있습니다. 단위구면에서 두 점 사이의 각이 구면 위의 거리이듯이, 이 곡면에서는 신속도가 거리입니다. 구면의 거리는 $\pi$를 넘지 못하지만 신속도는 얼마든지 커집니다. 이 곡면의 기하는 쌍곡기하이고, 공간이 2차원이면 이미 아는 쌍곡면 모형과 좌표의 순서만 다릅니다. 속도를 원판의 점으로 그리면 클라인 모형이 됩니다.

## 증명

:::idea
로런츠 변환으로 가운데 점 $u'$을 $e_0$으로 옮긴다. 그러면 삼각부등식은 (3)의 식과 쌍곡코사인의 덧셈 공식을 견주는 일이 된다.
:::

:::hint
$\cosh(a + b) = \cosh a \cosh b + \sinh a \sinh b$와 $-\langle \mathbf{e}, \mathbf{f} \rangle \le 1$을 견주어 봅니다. 쌍곡코사인은 $0$ 이상에서 순증가입니다.
:::

:::hint
등호가 성립하려면 $a = 0$이거나 $b = 0$이거나 $\mathbf{f} = -\mathbf{e}$입니다. 세 경우에 $e_0$을 $u$와 $u''$의 일차결합으로 적어 봅니다.
:::

:::proof
"쌍곡의 ($k$)"는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], "역쌍곡의 ($k$)"는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 번호이다.

**(1)의 증명.** 역쌍곡의 (2)에 의해 $\chi$는 $\cosh \chi = \gamma$인 하나뿐인 $0$ 이상의 실수이다. $\sinh \chi \ge 0$이고 $(\sinh \chi)^2 = \gamma^2 - 1$이므로 $\tanh \chi = \sqrt{1 - \gamma^{-2}}$이고, 상대속도 항목의 (1)에 의해 이것이 $v$이다. 역쌍곡의 (4)에 의해 $\chi = \operatorname{artanh} v = \frac{1}{2}\ln\frac{1 + v}{1 - v}$이므로 마지막 식이 나온다. $(\cosh s, \sinh s\, \mathbf{e})$는 [[lorentz-boost|로런츠 부스트]]의 진술에 의해 4-속도이고, $e_0$과의 $-\eta$의 값이 $\cosh s = \cosh|s|$이다.

**(2)의 증명.** 관성 관찰자 항목의 (6)에 의해 $\Lambda u$, $\Lambda u'$은 4-속도이고, $\Lambda$는 $\eta$를 보존한다.

**(3)의 증명.** 앞의 두 식은 (1)이다. 마지막 식은 $-\eta(u, u'') = \cosh a \cosh b - \langle \sinh a\, \mathbf{e}, \sinh b\, \mathbf{f} \rangle$이다.

**(4)의 증명.** $\eta$가 대칭이므로 $\chi(u, u') = \chi(u', u)$이다. 역쌍곡의 (1)에 의해 $\chi(u, u') = 0$인 것은 $-\eta(u, u') = 1$과 같고, 역 코시–슈바르츠 부등식의 (5)에 의해 이것은 $u = u'$과 같다.

삼각부등식을 보이자. $\Lambda = L_{u'}^{-1}$은 $\operatorname{O}^{+}(1, n)$의 원소이고 $\Lambda u' = e_0$이다. (2)에 의해 세 신속도는 $\Lambda$로 옮겨도 같고, $u' = \alpha u + \beta u''$이라는 조건도 옮겨도 같으므로 $u' = e_0$이라 해도 된다. 로런츠 부스트의 (2)에 의해 $u = L_u e_0$과 $u'' = L_{u''}e_0$은 (3)의 꼴이다. $a, b \ge 0$이고 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $-\langle \mathbf{e}, \mathbf{f} \rangle \le 1$이므로 (3)과 쌍곡의 (5)에서
$$
\begin{aligned}
&\cosh \chi(u, u'') \\
&\quad \le \cosh a \cosh b + \sinh a \sinh b \\
&\quad = \cosh(a + b)
\end{aligned}
$$
이다. 역쌍곡의 (1)에 의해 $\chi(u, u'') \le a + b$이다.

등호가 성립하는 것은 정확히 $(1 + \langle \mathbf{e}, \mathbf{f} \rangle)\sinh a \sinh b = 0$일 때이다. 이것은 $a = 0$이거나 $b = 0$이거나 $\langle \mathbf{e}, \mathbf{f} \rangle = -1$이라는 것이고, 단위벡터에서 $\lVert \mathbf{e} + \mathbf{f} \rVert^2 = 2 + 2\langle \mathbf{e}, \mathbf{f} \rangle$이므로 마지막 조건은 $\mathbf{f} = -\mathbf{e}$이다.

이 조건이 성립한다고 하자. $a = 0$이면 $e_0 = u$이고 $b = 0$이면 $e_0 = u''$이다. $a, b > 0$이고 $\mathbf{f} = -\mathbf{e}$이면
$$
\alpha = \frac{\sinh b}{\sinh(a + b)}, \qquad \beta = \frac{\sinh a}{\sinh(a + b)}
$$
로 둔다. 둘은 양수이고 $\alpha \sinh a\, \mathbf{e} + \beta \sinh b\, \mathbf{f} = \mathbf{0}$이며, 쌍곡의 (5)에 의해 $\alpha \cosh a + \beta \cosh b = 1$이다. 따라서 $e_0 = \alpha u + \beta u''$이다.

거꾸로 $e_0 = \alpha u + \beta u''$이고 $\alpha, \beta \ge 0$이라 하자. $a = 0$이거나 $b = 0$이면 등호 조건이 성립한다. $a, b > 0$이라 하자. 공간 성분에서 $\alpha \sinh a\, \mathbf{e} = -\beta \sinh b\, \mathbf{f}$이고, 두 변의 노름을 견주면 $\alpha \sinh a = \beta \sinh b$이다. 시간 성분이 $1$이므로 $\alpha$, $\beta$가 모두 $0$일 수는 없고, 따라서 이 공통의 값은 양수이며 $\mathbf{e} = -\mathbf{f}$이다.

[[metric-space|거리공간]]의 네 조건 가운데 $\chi \ge 0$은 정의에서 나오므로 $\chi$는 거리이다.

**(5)의 증명.** $q(u(s)) = -(\cosh s)^2 + (\sinh s)^2 = -1$이고 $\eta(u(s), u) = -\cosh s < 0$이므로, 역 코시–슈바르츠 부등식의 (1)의 (ii)에 의해 $u(s)$는 4-속도이다.
$$
\begin{aligned}
&-\eta\bigl(u(s), u(s')\bigr) \\
&\quad = \cosh s \cosh s' - \sinh s \sinh s' \\
&\quad = \cosh(s - s')
\end{aligned}
$$
이므로 신속도는 $|s - s'|$이다. $c u + m f$가 4-속도이면 $c = -\eta(cu + mf, u) \ge 1$이고 $-c^2 + m^2 = -1$이다. 쌍곡의 (6)에 의해 $m = \sinh s$인 실수 $s$가 있고, $c^2 = (\cosh s)^2$, $c > 0$이므로 $c = \cosh s$이다.

**(6)의 증명.** 민코프스키 공간 항목의 (6)에 의해 $\operatorname{lor}(P(x), P(y)) = \eta(x, y)$이다. $P$는 좌표의 순서를 바꾸는 전단사이고 $P(x)$의 셋째 좌표가 $x_0$이므로, $q(x) = -1$이고 $x_0 > 0$인 것은 $P(x) \in \mathcal{Q}$와 같다. 쌍곡면 모형의 (1)에 의해 $z$와 $z'$이 하나씩 있고, 그 (2)에 의해 $\cosh d_{\mathfrak{H}}(z, z') = -\eta(u, u')$이다. $d_{\mathfrak{H}}(z, z') \ge 0$이므로 역쌍곡의 (2)에 의해 이 값은 $\chi(u, u')$이다. 쌍곡면 모형의 (4)에 의해 $\operatorname{Kl}(z) = (u_1/u_0, u_2/u_0) = \mathbf{v}$이다.
:::

## 예시와 반례

:::example[신속도를 더해 속도를 합성하기]
상대속력이 $\frac{3}{5}$이면 $\exp(\chi) = \sqrt{\frac{8/5}{2/5}} = 2$이므로 $\chi = \ln 2$입니다. 한 평면 안에서 $e_0$, $u(\ln 2)$, $u(2\ln 2)$를 차례로 놓으면 이웃한 둘의 상대속력은 $\frac{3}{5}$이고, 처음과 끝의 신속도는 $2\ln 2$이므로 상대속력은 $\tanh(2\ln 2) = \frac{15}{17}$입니다.
:::

:::example[꺾인 길은 짧아지지 않는다]
$n = 2$이고 $u = (\frac{5}{4}, \frac{3}{4}, 0)$, $u'' = (\frac{5}{4}, 0, \frac{3}{4})$이라 합시다. 둘 다 $e_0$과의 신속도가 $\ln 2$입니다. $-\eta(u, u'') = \frac{25}{16}$이므로 둘 사이의 신속도는 $\ln\bigl(\frac{25}{16} + \frac{\sqrt{369}}{16}\bigr)$, 곧 약 $1.016$입니다. $2\ln 2$는 약 $1.386$이므로 삼각부등식이 맞고 등호는 아닙니다.
:::

:::counterexample[상대속력은 더해지지 않는다]
위의 첫 예에서 이웃한 둘의 상대속력의 합은 $\frac{6}{5}$인데 처음과 끝의 상대속력은 $\frac{15}{17}$입니다. 서로 다른 세 4-속도가 한 평면 안에 차례로 놓여도 상대속력의 합은 처음과 끝의 상대속력보다 큽니다. 꼭 더해지는 것은 신속도입니다.
:::

:::counterexample[$q$의 제곱근은 4-속도 사이의 거리가 아니다]
4-속도의 차 $u - u'$에서 $q(u - u') = -2 - 2\eta(u, u') = 2(\gamma - 1)$이므로 $\sqrt{q(u - u')}$을 거리로 쓸 수 있을 듯합니다. 그런데 $n = 1$에서 $s = 0, 2, 4$인 $u(s)$를 보면 $2(\cosh s - 1) = (2\sinh\frac{s}{2})^2$이므로 이웃한 값은 $2\sinh 1$, 약 $2.35$이고 처음과 끝의 값은 $2\sinh 2$, 약 $7.25$입니다. 삼각부등식이 거짓입니다.
:::

## 확인 질문

:::check[$n = 1$이면 $\mathcal{U}_1$은 어떤 거리공간인가?]
(5)에 의해 모든 4-속도는 $(\cosh s, \sinh s)$이고 거리는 $|s - s'|$입니다. 실수 직선과 같습니다.
:::

:::check[두 관찰자의 신속도가 아주 작으면 상대속력과 얼마나 다른가?]
$v = \tanh \chi$이므로 $\chi = 0.1$이면 $v$는 약 $0.0997$입니다. 속도가 작을 때 속도를 그냥 더해도 되는 것처럼 보이는 까닭입니다. $\chi = 2$이면 $v$는 약 $0.964$로 둘이 크게 다릅니다.
:::
