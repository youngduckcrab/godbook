---
title: 장벽과 정칙인 경계점
title_en: Barriers and Regular Boundary Points
aliases: [정칙인 경계점, 경계점의 장벽, 디리클레 문제의 정칙점, regular boundary point, regular point for the Dirichlet problem, barrier function, irregular boundary point]
kind: definition
field: partial-differential-equations
msc: ["31B20", "31B25", "35J25"]
level: grad
summary: "모든 연속인 경계값에서 페론 해가 경계점 p 에 다가갈 때 그 점의 경계값으로 가면 p 를 정칙인 경계점이라 한다. p 로 갈 때 0 으로 가고 p 에서 떨어진 곳에서는 양수로 남는 초조화함수, 곧 장벽이 p 의 둘레에 있는 것과 정칙인 것이 같다는 것을 증명한다. 그래서 정칙성은 p 근처의 모양만으로 정해진다. 바깥에서 공이 닿는 점은 정칙이고, 이차원 이상에서 고립된 경계점은 정칙이 아니다."
requires: [open-ball, boundary, subharmonic-function, perron-method, boundary-continuity-by-barriers, open-set-in-metric-space, fundamental-solution-of-the-laplacian]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Perron's Method 절의 Barrier Condition, laplace.tex:4054–4063, 바깥 공으로 만든 장벽 4065–4100, 순볼록한 집합의 장벽 4107–4125, 경계값의 보조정리 4139–4233; 없앨 수 있는 특이점의 보조정리 potential.tex:305–405"
    checked: original
    note: "출처의 장벽은 폐포 전체에서 연속이고 안에서 버금조화이며 p 에서 0, 나머지 경계점에서 음수인 함수이다. 이 항목의 장벽은 부호가 반대이고, p 의 둘레에서만 정의되며, 경계의 다른 점에서 극한을 가지지 않아도 된다. 출처는 경계의 모든 점에 장벽이 있을 때 페론 해가 경계값을 맞춘다는 방향을 증명한다. 바깥 공의 장벽은 출처의 것과 같이 기본해의 차이며, 출처는 폐포와 한 점에서만 만나는 공을 쓰고 이 항목은 반지름을 반으로 줄인 공의 중심을 쓴다. (6)에서 쓰는, 한 점의 둘레에서 유계인 조화함수가 그 점까지 조화로 이어진다는 것은 potential.tex 의 보조정리의 특별한 경우이다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "4.3절의 Corollary 4.18 과 그 증명, pp.113–114"
    checked: original
    note: "완전 비선형 방정식의 경계에서 쓰는 비교함수를 만든다. 순볼록한 영역에서는 경계점을 지나는 초평면으로, 경계가 C² 인 영역에서는 바깥에서 닿는 공의 중심에서 잰 거리의 지수함수의 차로 만든다. 뒤의 것은 (4)와 같은 바깥 공을 쓰지만 함수가 기본해가 아니다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $B(p, r)$는 [[open-ball|열린 공]], $\partial O$는 [[boundary|경계]]이고, 버금조화와 초조화는 [[subharmonic-function|버금조화함수]], 페론 해 $\operatorname{Per} g$는 [[perron-method|페론의 방법]], 바깥 공 조건은 [[boundary-continuity-by-barriers|장벽함수와 경계까지의 연속성]]의 것이다.

**정칙인 경계점.** $\Omega \subseteq \mathbb{R}^n$이 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이고 $p \in \partial\Omega$라 하자. 모든 연속함수 $g : \partial\Omega \to \mathbb{R}$에서 $x \in \Omega$, $x \to p$일 때
$$
\operatorname{Per} g(x) \to g(p)
$$
이면 $p$를 $\Omega$의 **정칙인 경계점**(regular boundary point)이라 한다.

**장벽.** $O \subseteq \mathbb{R}^n$이 열린집합(유계가 아니어도 된다)이고 $p \in \partial O$, $r > 0$이라 하자. 초조화함수 $w : O \cap B(p, r) \to \mathbb{R}$가 다음 둘을 만족하면 $w$를 $p$에서의 $O$의 **장벽**(barrier)이라 한다.

- (가) $x \to p$일 때 $w(x) \to 0$이다.
- (나) $0 < \delta < r$인 모든 $\delta$마다 $m > 0$이 있어, $\delta \le \lVert x - p \rVert < r$인 모든 $x \in O$에서 $w(x) \ge m$이다.

예를 들어 $w$가 $\overline{O} \cap C(p, r)$에서 연속이고 $w(p) = 0$이며 그 밖의 점에서 양수이고 $O \cap B(p, r)$에서 초조화이면, 콤팩트 집합에서 최솟값을 가지므로 (나)가 성립하고 $w$는 장벽이다.

다음이 성립한다. (1)–(3)에서 $\Omega$는 공집합이 아닌 유계 열린집합이고 $p \in \partial\Omega$이다.

1. (**장벽이 있으면 정칙이다**) $p$에서의 $\Omega$의 장벽이 있으면 $p$는 정칙이다.
2. (**거꾸로**) $y \in \partial\Omega$에서의 값이 $\lVert y - p \rVert$인 함수를 $d_p$라 하자. 다음 셋은 서로 같다.
   - (i) $p$는 정칙이다.
   - (ii) $x \to p$일 때 $\operatorname{Per} d_p(x) \to 0$이다.
   - (iii) $p$에서의 $\Omega$의 장벽이 있다.

   이때 $\operatorname{Per} d_p$가 장벽이다.
3. (**국소성**) $\Omega'$도 공집합이 아닌 유계 열린집합이고 $p \in \partial\Omega'$이며, $r > 0$이 있어 $\Omega' \cap B(p, r) \subseteq \Omega$라 하자. $p$가 $\Omega$의 정칙인 경계점이면 $\Omega'$의 정칙인 경계점이다. 특히 $\Omega' \cap B(p, r) = \Omega \cap B(p, r)$이면 두 영역에서 $p$의 정칙성은 같다.
4. (바깥 공) $O$가 열린집합이고 $p \in \partial O$에서 바깥 공 조건을 만족하면 $p$에서의 $O$의 장벽이 있다. 따라서 바깥 공 조건을 만족하는 경계점은 정칙이다.
5. ($n = 1$) $n = 1$이면 유계 열린집합의 모든 경계점이 정칙이다.
6. (**고립된 경계점**) $n \ge 2$이고 $r > 0$이 있어 $\partial\Omega \cap B(p, r) = \{p\}$이면 $p$는 정칙이 아니다.

**유계가 아닌 열린집합.** (3)에 의해, 열린집합 $O$의 경계점 $p$가 $O \cap B(p, r)$의 정칙인 경계점인지는 $r > 0$에 따르지 않고, $O$가 유계이면 $p$가 $O$의 정칙인 경계점인 것과 같다. $O$가 유계가 아닐 때도 이것이 성립하면 $p$를 $O$의 정칙인 경계점이라 한다. (1)–(6)의 정칙성과 장벽의 관계는 유계가 아닌 $O$에서도 성립한다. 다만 (2)의 (ii)에서는 $O$ 대신 $O \cap B(p, r)$의 페론 해를 쓴다.
:::

:::english
Let $n$ be a natural number. Let $\operatorname{Per} g$ be the Perron solution.

**Regular boundary points.** Let $\Omega \subseteq \mathbb{R}^n$ be nonempty, bounded and open. A point $p \in \partial\Omega$ is **regular** if $\operatorname{Per} g(x) \to g(p)$ as $x \to p$, $x \in \Omega$, for every continuous $g : \partial\Omega \to \mathbb{R}$.

**Barriers.** Let $O$ be open, possibly unbounded, $p \in \partial O$ and $r > 0$. A superharmonic $w : O \cap B(p, r) \to \mathbb{R}$ is a **barrier** at $p$ for $O$ if (a) $w(x) \to 0$ as $x \to p$, and (b) for every $0 < \delta < r$ there is $m > 0$ with $w \ge m$ at all $x \in O$ with $\delta \le \lVert x - p \rVert < r$. For instance this holds if $w$ is continuous on $\overline{O} \cap C(p, r)$, superharmonic in $O \cap B(p, r)$, zero at $p$ and positive elsewhere.

In (1)–(3) let $\Omega$ be nonempty, bounded and open, and $p \in \partial\Omega$.

1. If there is a barrier at $p$, then $p$ is regular.
2. Let $d_p(y) = \lVert y - p \rVert$ on $\partial\Omega$. The following are equivalent: (i) $p$ is regular; (ii) $\operatorname{Per} d_p(x) \to 0$ as $x \to p$; (iii) there is a barrier at $p$. In that case $\operatorname{Per} d_p$ is a barrier.
3. (Locality) Let $\Omega'$ be another such set with $p \in \partial\Omega'$ and $\Omega' \cap B(p, r) \subseteq \Omega$ for some $r > 0$. If $p$ is regular for $\Omega$, it is regular for $\Omega'$. In particular regularity depends only on $\Omega$ near $p$.
4. An open set satisfying the exterior ball condition at $p$ has a barrier at $p$; such points are regular.
5. If $n = 1$, every boundary point of a bounded open set is regular.
6. If $n \ge 2$ and $\partial\Omega \cap B(p, r) = \{p\}$ for some $r > 0$, then $p$ is not regular.

**Unbounded open sets.** By (3), whether $p$ is regular for $O \cap B(p, r)$ does not depend on $r$, and for bounded $O$ it is equivalent to regularity for $O$. For unbounded $O$ this is the definition of regularity. The relations in (1)–(6) hold for unbounded $O$ too, with the Perron solution of $O \cap B(p, r)$ in (2)(ii).
:::

## 직관

경계값 $g$를 $g(p)$ 근처에 묶어 두려면 $p$에서는 $0$이고 $p$에서 멀어지면 높아지는 벽이 필요합니다. 벽의 높이를 $K$배 하면 $p$에서 떨어진 곳의 경계값이 무엇이든 $g(p) \pm (\varepsilon + Kw)$ 사이에 들어옵니다. 벽이 초조화이면 비교 원리로 이 부등식을 안쪽까지 끌고 갈 수 있고, $p$로 가면서 벽이 $0$이 되므로 해의 값은 $g(p)$로 몰립니다. 이 벽이 장벽입니다.

장벽은 $p$의 둘레에서만 있으면 됩니다. 어느 높이에서 잘라 평평하게 만들면 영역 전체로 늘어나기 때문입니다. 그래서 정칙인지는 먼 곳의 모양이나 경계값과 상관없이 $p$ 근처의 모양만으로 정해집니다.

어떤 모양이 좋은 모양일까요? $p$ 근처에서 영역의 바깥이 충분히 두꺼우면 벽을 세울 발판이 있습니다. 바깥에서 공이 닿으면 그 공 안에 기본해의 극을 놓아 벽을 만들 수 있습니다. 반대로 이차원 이상에서 바깥이 한 점뿐이면 발판이 없습니다. 일차원에서는 한 점도 충분한 발판입니다.

## 증명

:::idea
(1)은 장벽을 어느 높이에서 잘라 영역 전체의 초조화함수로 만들고, $g(p)$에 그 배수를 더하고 뺀 두 함수로 페론 해를 끼웁니다. (2)는 $\lVert x - p \rVert$가 버금조화라서 경계값 $d_p$의 페론 해가 그보다 크다는 것을 씁니다. 나머지는 장벽을 제한하거나 만드는 일입니다.
:::

:::hint
장벽 $w$와 (나)의 $m$으로 $\min(w, m)$을 만들면 $\delta \le \lVert x - p \rVert < r$에서는 어떤 함수인가요?
:::

:::hint
바깥 공의 중심 $z$ 대신 $p$와 $z$의 중점 $z'$을 쓰면 $\lVert x - z' \rVert$은 $x$가 $p$에서 멀어질 때 얼마나 커지나요?
:::

:::proof
**(1).** $w$를 $B(p, r)$에서의 장벽, $g$를 $\partial\Omega$의 연속함수, $\varepsilon > 0$이라 하자. (나)에 의해 $w$의 값은 모두 양수이다. $0 < 2\delta < r$이고 $\lVert y - p \rVert < 2\delta$인 모든 $y \in \partial\Omega$에서 $|g(y) - g(p)| \le \varepsilon$인 $\delta$를 잡고, 이 $\delta$에서 (나)의 $m$을 잡는다.
$\lVert x - p \rVert < r$이면 $\tilde{w}(x) = \min(w(x), m)$, $\lVert x - p \rVert \ge r$이면 $\tilde{w}(x) = m$으로 $\tilde{w} : \Omega \to \mathbb{R}$를 정한다. $\delta \le \lVert x - p \rVert < r$이면 $w(x) \ge m$이므로 $\tilde{w}(x) = m$이다. 그래서 $\Omega \cap B(p, r)$에서는 초조화함수 둘의 최솟값이고, $\lVert x - p \rVert > \delta$인 곳에서는 상수이다. 이 두 열린집합이 $\Omega$를 덮고 초조화는 점마다의 둘레로 정해지므로 $\tilde{w}$는 $\Omega$에서 초조화이다. $0 < \tilde{w} \le m$이고 $x \to p$일 때 $\tilde{w}(x) \to 0$이다.

$K = \frac{2}{m}\max_{\partial\Omega}|g|$로 두고
$$
\begin{aligned}
v &= g(p) - \varepsilon - K\tilde{w}, \\
s &= g(p) + \varepsilon + K\tilde{w}
\end{aligned}
$$
라 하자. $v$는 버금조화, $s$는 초조화이다. $y \in \partial\Omega$라 하자. $\lVert y - p \rVert < 2\delta$이면 $\Omega$에서 $v \le g(p) - \varepsilon \le g(y)$이고 $s \ge g(p) + \varepsilon \ge g(y)$이다. $\lVert y - p \rVert \ge 2\delta$이면 $y$의 둘레와 $\Omega$의 공통부분에서 $\tilde{w} = m$이므로
$$
\begin{aligned}
v &= g(p) - \varepsilon - 2\max|g| \le g(y), \\
s &= g(p) + \varepsilon + 2\max|g| \ge g(y)
\end{aligned}
$$
이다. 따라서 $v \in \mathcal{S}_g$이고 $-s \in \mathcal{S}_{-g}$이다. [[perron-method|페론의 방법]]의 (5)에 의해
$$
|\operatorname{Per} g(x) - g(p)| \le \varepsilon + K\tilde{w}(x)
$$
이고, $p$에 가까운 $x$에서 오른쪽은 $2\varepsilon$ 이하이다. $\varepsilon$이 임의이므로 $p$는 정칙이다.

**(2).** (i)이면 $d_p$가 연속이고 $d_p(p) = 0$이므로 (ii)이다. (iii)이면 (1)에 의해 (i)이다. (ii)라 하자. $x$에서의 값이 $\lVert x - p \rVert$인 함수는 [[subharmonic-function|버금조화함수]]의 (7)의 (i)에 의해 $\mathbb{R}^n$에서 버금조화이고 $\partial\Omega$에서 $d_p$와 같으므로 $\mathcal{S}_{d_p}$에 든다. 그래서 $\Omega$의 모든 $x$에서
$$
\operatorname{Per} d_p(x) \ge \lVert x - p \rVert
$$
이다. $\operatorname{Per} d_p$는 조화이므로 초조화이고, 장벽의 (나)는 $m = \delta$로, (가)는 (ii)에 의해 성립한다. 어떤 $r$에서든 $\operatorname{Per} d_p$를 $\Omega \cap B(p, r)$로 제한한 것이 장벽이다.

**(3).** (2)에 의해 $p$에서의 $\Omega$의 장벽 $w$가 있다. $r$를 줄여 $w$의 정의역을 $\Omega \cap B(p, r)$라 해도 된다. 반지름을 줄여도 (가)와 (나)는 남기 때문이다. $\Omega' \cap B(p, r) \subseteq \Omega \cap B(p, r)$이므로 $w$를 $\Omega' \cap B(p, r)$로 제한한 것이 $p$에서의 $\Omega'$의 장벽이고, (1)에 의해 $p$는 $\Omega'$의 정칙인 경계점이다. 둘째 문장은 $\Omega$와 $\Omega'$의 역할을 바꾸어 한 번 더 쓴 것이다.

**유계가 아닌 열린집합.** $p \in \partial O$이면 $O \cap B(p, r)$는 공집합이 아닌 유계 열린집합이고 $p$는 그 경계점이다. 두 반지름의 집합은 $p$의 둘레에서 같으므로 (3)에 의해 정칙성이 같다. $O$의 장벽과 $O \cap B(p, r)$의 장벽은 반지름을 줄이면 같은 것이므로 (1)–(3)의 관계가 $O$에서도 성립한다. (4)는 처음부터 아무 열린집합에 대한 것이고, (5)와 (6)의 증명도 $p$의 둘레만 쓴다.

**(4).** $z$와 $R$가 $p$에서의 바깥 공의 중심과 반지름이라 하고 $z' = \frac{1}{2}(p + z)$로 두자. $x \in O$이면 $\lVert x - z \rVert \ge R$이다. 중점에 대한 등식
$$
\begin{aligned}
\lVert x - z' \rVert^2 &= \frac{1}{2}\lVert x - p \rVert^2 + \frac{1}{2}\lVert x - z \rVert^2 \\
&\quad - \frac{1}{4}\lVert p - z \rVert^2
\end{aligned}
$$
에서
$$
\lVert x - z' \rVert^2 \ge \frac{R^2}{4} + \frac{1}{2}\lVert x - p \rVert^2 \quad (\mathrm{A})
$$
이다. $\mathfrak{v}$를 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]라 하고
$$
w(x) = \mathfrak{v}(x - z') - \mathfrak{v}(p - z')
$$
로 두자. $\lVert z' - z \rVert < R$이므로 $z' \notin O$이고 $w$는 $O$에서 조화이다. $w$는 $p$에서 연속이고 값이 $0$이므로 (가)가 성립한다. $\lVert p - z' \rVert = \frac{R}{2}$이고 $\mathfrak{v}$는 노름의 순증가함수이므로, (A)에 의해 $\lVert x - p \rVert \ge \delta$인 $x \in O$에서
$$
w(x) \ge \mathfrak{v}\Bigl(\sqrt{\tfrac{R^2}{4} + \tfrac{\delta^2}{2}}\,e_1\Bigr) - \mathfrak{v}\bigl(\tfrac{R}{2}e_1\bigr) > 0
$$
이다. 이것이 (나)이다. 정칙이라는 것은 (1)에서 나온다.

**(5).** $p \in \partial\Omega$이면 $p \notin \Omega$이고, $n = 1$에서 $x$에서의 값이 $\lVert x - p \rVert$인 함수는 $\mathbb{R}^1 - \{p\}$에서 조화이다. (나)는 $m = \delta$로 성립하므로 이것이 장벽이다.

**(6).** $D = B(p, r) - \{p\}$라 하자. $D$의 두 점 $x$, $y$를 잇는 선분이 $p$를 지나지 않으면 그 선분은 $D$에 포함된다. 지나면, $n \ge 2$이므로 $x$, $y$를 지나는 직선 밖의 점 $z \in D$가 있고 선분 $xz$와 $zy$는 $p$를 지나지 않는다. 그래서 $D$는 연결이다. $D$는 $\partial\Omega$와 만나지 않으므로 $D \cap \Omega$와 $D - \overline{\Omega}$는 $D$를 나누는 서로소인 열린집합이다. $p$는 $\Omega$의 경계점이고 $\Omega$의 점이 아니므로 $D \cap \Omega \ne \emptyset$이고, 따라서 $D \subseteq \Omega$이다. 곧 $\Omega \cap B(p, \frac{r}{2}) = B(p, \frac{r}{2}) - \{p\}$이다.

페론의 방법의 (4)에 의해 오른쪽 집합에서 $p$의 값이 $1$이고 구면의 값이 $0$인 경계값의 페론 해는 $0$이므로 $p$는 그 집합의 정칙인 경계점이 아니다. (3)에 의해 $\Omega$에서도 정칙이 아니다.
:::

## 예시와 반례

:::example[ㄱ자 영역의 오목한 꼭짓점]
$\Omega$를 정사각형 $(-1, 1)^2$에서 $\{x : x_1 \ge 0,\ x_2 \le 0\}$을 뺀 것이라 하고 $p = 0$을 봅시다. 바깥은 벌어진 각이 $\frac{\pi}{2}$인 쐐기라서 $p$에 닿는 바깥 공이 없고 (4)를 쓸 수 없습니다.

$e = \frac{1}{\sqrt{2}}(-1, 1)$은 영역 쪽 이등분선의 방향입니다. $x$와 $e$ 사이의 각을 $\theta$라 하면 $\overline{\Omega}$에서 $|\theta| \le \frac{3\pi}{4}$입니다. $\rho = \lVert x \rVert$로 쓰고
$$
\begin{aligned}
w(x) &= \rho^{1/2}\cos\frac{\theta}{2} \\
&= \sqrt{\frac{\rho + \langle x, e \rangle}{2}}
\end{aligned}
$$
으로 둡니다. 복소수의 제곱근의 실수부이므로 $e$의 반대쪽 반직선 밖에서 조화이고, $\overline{\Omega}$에서
$$
w(x) \ge \rho^{1/2}\cos\frac{3\pi}{8} \ge 0.38\,\rho^{1/2}
$$
입니다. 따라서 $w$는 장벽이고 $p$는 정칙입니다. 장벽은 경계에서 $0$일 필요가 없습니다. 경계의 두 변에서도 양수여야 합니다.
:::

:::example[장벽으로 빠르기 재기]
(1)의 증명은 $|\operatorname{Per} g(x) - g(p)| \le \varepsilon + K\tilde{w}(x)$라는 부등식을 줍니다. 경계값이 $|g(y) - g(p)| \le w(y)$를 만족하고 장벽 $w$가 $\overline{\Omega}$에서 연속이고 $\Omega$ 전체에서 초조화이면 $\varepsilon$과 $K$가 필요 없고, $|\operatorname{Per} g - g(p)| \le w$가 바로 나옵니다.

앞의 예에서 $g(y) = 0.38\lVert y \rVert$라 합시다. 경계에서 $\lVert y \rVert \le \sqrt{2}$이므로 $g(y) \le 0.38 \cdot 2^{1/4}\lVert y \rVert^{1/2}$이고, $\Omega$에서 $0 \le \operatorname{Per} g(x) \le 2^{1/4}w(x) \le 1.2\lVert x \rVert^{1/2}$입니다. $\lVert x \rVert = 0.01$이면 $0.12$ 이하입니다.
:::

:::counterexample[원판의 가운데를 막은 점]
평면에서 $\Omega = B(0, \frac{1}{2}) - \{0\}$의 경계점 $0$은 (6)에 의해 정칙이 아니고, (2)에 의해 장벽도 없습니다. $\rho = \lVert x \rVert$일 때
$$
w(x) = \frac{1}{\ln(1/\rho)}
$$
은 (가)와 (나)를 만족하는 것처럼 보입니다. 그러나 라플라시안을 계산하면
$$
\operatorname{lap} w = \frac{2}{\rho^2(\ln(1/\rho))^3} > 0
$$
이므로 초조화가 아니라 버금조화입니다. 벽이 아래로 휘어 있어서 비교 원리를 쓸 수 없습니다.
:::

## 확인 질문

:::check[정칙인 경계점 $p$ 가 있는 영역에서 $p$ 를 그대로 경계에 두고 영역을 줄이면 $p$ 는 정칙일까요? 넓히면 어떨까요?]
줄이면 정칙입니다. (3)에서 $\Omega' \subseteq \Omega$인 경우이고, 장벽을 제한하면 됩니다. 넓히면 아닐 수 있습니다. 반원판 $\{x \in B(0, 1) : x_1 > 0\}$에서 $0$은 바깥 공 조건을 만족하므로 정칙이지만, 이것을 $B(0, 1) - \{0\}$으로 넓히면 $0$은 고립된 경계점이 되어 정칙이 아닙니다.
:::

:::check[$p$ 가 정칙인지 확인하려면 모든 연속함수 $g$ 를 살펴야 할까요?]
아닙니다. (2)에 의해 경계값이 $\lVert y - p \rVert$인 함수 하나의 페론 해가 $p$에서 $0$으로 가는지만 보면 됩니다. 또 그 하나가 안 되면 그 함수가 바로 페론 해가 경계값을 놓치는 예입니다.
:::
