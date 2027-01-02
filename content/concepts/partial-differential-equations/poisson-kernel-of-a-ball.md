---
title: 공의 푸아송 핵
title_en: Poisson Kernel of a Ball
aliases: [공의 디리클레 문제, 공의 푸아송 적분, 평균값 성질의 역, Poisson integral formula for a ball, converse of the mean value property]
kind: theorem
field: partial-differential-equations
msc: ["31B05", "31B10", "35J05", "35C15"]
level: grad
summary: "구면 위의 연속함수를 경계값으로 하는 공의 디리클레 문제를, 구면 위의 평균에 푸아송 핵을 무게로 넣은 식으로 푼다. 이 식에서 조화함수의 기울기의 어림, 평균값 성질을 가진 연속함수가 조화함수라는 것, 조화함수의 국소적으로 고른 극한이 조화함수라는 것을 끌어낸다."
requires: [green-function-of-a-ball, representation-by-green-functions, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, surface-integral-on-a-smooth-boundary, fundamental-solution-of-the-laplacian, harmonic-function-in-rn, maximum-principle-on-a-compact-set, interior-estimates-for-harmonic-functions, weyl-lemma, uniform-convergence, uniform-limit-of-continuous-maps, extreme-value-theorem-for-compact-spaces, heine-borel-in-rn, poisson-kernel, dirichlet-problem-on-a-disc, orthogonal-matrix, standard-inner-product, norm-in-inner-product-space, open-ball, compact-space, vector-fields-and-forms, smooth-map-on-a-subset]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem in a Ball 소절, 공의 디리클레 문제(label laplace_exist_ball, laplaceLexistBall) laplace.tex:2700–3031, 핵의 적분이 1 이라는 보조정리 laplace.tex:2777–2821; Harmonic Functions 절, 평균값 성질의 역 laplace.tex:183–307, 조화함수의 고른 극한 laplace.tex:309–343"
    checked: original
    note: "출처는 구면 위의 넓이 적분으로 적는다. 이 항목은 구면 위의 평균으로 적으므로 핵에 들어가는 상수가 다르다. 핵의 적분이 1 이라는 것을 출처는 핵의 대칭과 평균값 성질로 보이고, 이 항목은 회전에 대해 변하지 않는 조화함수가 상수라는 것으로 보인다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 Poisson kernel and fundamental solution, 식 (1.15) (p.13), Corollary 1.12 와 식 (1.16) (p.14)"
    checked: original
    note: "공의 푸아송 적분을 증명 없이 적고, 상수는 차원으로 정해지는 양수 c_n 으로 둔다. 중심의 값으로 평균값 성질을, 핵을 미분하여 안쪽의 도함수 어림을 얻는다. 이 항목의 (3)은 중심에서 일계 편도함수의 상수를 적은 것이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, Theorem 7.2.3 (pp.172–174), Corollary 7.2.4 (p.174); 7.2.2소절, Theorem 7.2.5 (p.177), Theorem 7.2.6 (p.178), Exercise 7.2.18 (p.179)"
    checked: original
    note: "평면의 경우이다. Corollary 7.2.4 가 n = 2 일 때의 (2), Theorem 7.2.5 가 (4), Theorem 7.2.6 이 (5)의 앞부분이다. 평균값 성질의 역은 푸아송 적분과의 차가 최대를 가지는 점 가운데 중심에서 가장 먼 점을 보는 같은 길로 증명한다. Exercise 7.2.18 은 닫힌 원판까지 연속인 함수이면 점마다 반지름 하나의 평균값 성질로도 조화라는 것이고, 반례 '반지름 하나에서만 평균값 성질이 성립하는 함수'는 직선 전체에서 정해진 함수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $R > 0$이다. $\mathbb{S}^{n-1}$은 $\mathbb{R}^n$의 단위구면이고, 구면 위의 평균 $\mathsf{m}$과 $M_{u,p}(r)$는 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이다. $n = 1$이면 $\mathbb{S}^0 = \{e_1, -e_1\}$이다. $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\partial B(p, r)$는 중심이 $p$이고 반지름이 $r$인 구면, 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다.

**공의 푸아송 핵.** $x \in B(0, R)$와 $\omega \in \mathbb{S}^{n-1}$에 대하여
$$
\operatorname{Poi}_R(x, \omega) = \frac{R^{n-2}(R^2 - \lVert x \rVert^2)}{\lVert x - R\omega \rVert^n}
$$
로 정하고 이것을 반지름 $R$인 공의 **푸아송 핵**(Poisson kernel)이라 한다. 구면의 넓이가 아니라 평균 $\mathsf{m}$에 맞춘 핵이다.

1. (핵의 성질) $\operatorname{Poi}_R(x, \omega) > 0$이다. $\omega$를 고정하면 $x$의 함수로서 $B(0, R)$에서 조화이다. 모든 $x \in B(0, R)$에서 $\mathsf{m}(\operatorname{Poi}_R(x, \cdot)) = 1$이다.
2. (**공의 디리클레 문제**) $p \in \mathbb{R}^n$이고 $g : \partial B(p, R) \to \mathbb{R}$가 연속이라 하자. $\overline{B(p, R)} = C(p, R)$에서 연속이고 $B(p, R)$에서 조화이며 구면에서 $g$와 같은 함수 $u$가 정확히 하나 있고, $x \in B(0, R)$에서
   $$
   \begin{aligned}
   &u(p + x) \\
   &\ = \mathsf{m}\bigl(g(p + R\omega)\operatorname{Poi}_R(x, \omega)\bigr)
   \end{aligned}
   $$
   이다. 오른쪽은 $\omega$의 함수의 평균이다. $u$는 $B(p, R)$에서 [[smooth-map-on-a-subset|매끄럽다]].
3. (**중심에서의 기울기**) (2)의 $u$와 $j \in \{1, \dots, n\}$에 대하여
   $$
   \begin{gathered}
   \partial_ju(p) = \frac{n}{R}\,\mathsf{m}\bigl(g(p + R\omega)\,\omega_j\bigr), \\
   \lVert \operatorname{grad}u(p) \rVert \le \frac{n}{R}\max_{\partial B(p, R)}|g|
   \end{gathered}
   $$
   이다. 특히 $|\partial_ju(p)| \le \frac{n}{R}\max|g|$이다.
4. (**평균값 성질의 역**) $U \subseteq \mathbb{R}^n$이 열린집합이고 $v : U \to \mathbb{R}$가 연속이라 하자. $U$의 모든 점 $q$에 대하여 $C(q, r_q) \subseteq U$이고 $0 < r \le r_q$인 모든 $r$에서 $v(q) = M_{v,q}(r)$인 $r_q > 0$이 있으면, $v$는 $U$에서 조화이다.
5. (**고른 극한**) $U \subseteq \mathbb{R}^n$이 열린집합이고 $(h_k)$가 $U$ 위의 조화함수의 열이며, 함수 $h : U \to \mathbb{R}$가 있어 $U$에 포함되는 모든 콤팩트 집합 위에서 $(h_k)$가 $h$로 [[uniform-convergence|고르게 수렴한다]]고 하자. 그러면 $h$는 조화이고, 몇 번이든 편미분한 $\partial_{j_1}\cdots\partial_{j_m}h_k$도 $U$에 포함되는 모든 콤팩트 집합 위에서 $\partial_{j_1}\cdots\partial_{j_m}h$로 고르게 수렴한다.

$n = 1$이면 $\operatorname{Poi}_R(x, \omega) = 1 + \langle x, \omega \rangle/R$이다. $n = 2$, $R = 1$이고 $x = r(\cos\theta, \sin\theta)$, $\omega = (\cos t, \sin t)$이면 $\operatorname{Poi}_1(x, \omega)$는 [[poisson-kernel|원판의 푸아송 핵]]의 $\mathfrak{p}_r(\theta - t)$와 같다.
:::

:::english
Let $n$ be a natural number and $R > 0$. $\mathbb{S}^{n-1}$ is the unit sphere of $\mathbb{R}^n$; the mean $\mathsf{m}$ over the sphere and $M_{u,p}(r)$ are those of the entry on spherical means in $\mathbb{R}^n$. For $n = 1$, $\mathbb{S}^0 = \{e_1, -e_1\}$. $B(p, r)$ and $C(p, r)$ are the open and closed balls, $\partial B(p, r)$ is the sphere with centre $p$ and radius $r$, and harmonic functions are those of the entry on harmonic functions on $\mathbb{R}^n$.

**Poisson kernel of a ball.** For $x \in B(0, R)$ and $\omega \in \mathbb{S}^{n-1}$ define $\operatorname{Poi}_R(x, \omega) = \frac{R^{n-2}(R^2 - \lVert x \rVert^2)}{\lVert x - R\omega \rVert^n}$ and call it the **Poisson kernel** of the ball of radius $R$. It is normalised for the mean $\mathsf{m}$, not for the area of the sphere.

1. (Properties of the kernel) $\operatorname{Poi}_R(x, \omega) > 0$. For fixed $\omega$ it is harmonic in $B(0, R)$ as a function of $x$. For every $x \in B(0, R)$, $\mathsf{m}(\operatorname{Poi}_R(x, \cdot)) = 1$.
2. (**Dirichlet problem for a ball**) Let $p \in \mathbb{R}^n$ and let $g : \partial B(p, R) \to \mathbb{R}$ be continuous. There is exactly one function $u$ that is continuous on $\overline{B(p, R)} = C(p, R)$, harmonic in $B(p, R)$, and equal to $g$ on the sphere, and for $x \in B(0, R)$ we have $u(p + x) = \mathsf{m}(g(p + R\omega)\operatorname{Poi}_R(x, \omega))$, the mean being that of a function of $\omega$. The function $u$ is smooth in $B(p, R)$.
3. (**Gradient at the centre**) For $u$ as in (2) and $j \in \{1, \dots, n\}$, $\partial_ju(p) = \frac{n}{R}\mathsf{m}(g(p + R\omega)\omega_j)$ and $\lVert \operatorname{grad}u(p) \rVert \le \frac{n}{R}\max_{\partial B(p, R)}|g|$. In particular $|\partial_ju(p)| \le \frac{n}{R}\max|g|$.
4. (**Converse of the mean value property**) Let $U \subseteq \mathbb{R}^n$ be open and $v : U \to \mathbb{R}$ continuous. If for every point $q$ of $U$ there is an $r_q > 0$ with $C(q, r_q) \subseteq U$ and $v(q) = M_{v,q}(r)$ for all $r$ with $0 < r \le r_q$, then $v$ is harmonic in $U$.
5. (**Uniform limits**) Let $U \subseteq \mathbb{R}^n$ be open, $(h_k)$ a sequence of harmonic functions on $U$, and $h : U \to \mathbb{R}$ a function such that $(h_k)$ converges uniformly to $h$ on every compact set contained in $U$. Then $h$ is harmonic, and for any number of partial derivatives $\partial_{j_1}\cdots\partial_{j_m}h_k$ converges uniformly to $\partial_{j_1}\cdots\partial_{j_m}h$ on every compact set contained in $U$.

For $n = 1$, $\operatorname{Poi}_R(x, \omega) = 1 + \langle x, \omega \rangle/R$. For $n = 2$, $R = 1$, $x = r(\cos\theta, \sin\theta)$ and $\omega = (\cos t, \sin t)$, $\operatorname{Poi}_1(x, \omega)$ equals $\mathfrak{p}_r(\theta - t)$ of the entry on the Poisson kernel of the disc.
:::

## 직관

공의 표면의 온도를 정해 놓으면 안의 점 $x$의 온도는 표면 온도의 평균입니다. 다만 모든 점이 같은 무게를 갖지 않고, $x$에 가까운 표면일수록 무게가 큽니다. 그 무게가 푸아송 핵입니다. $x$가 중심이면 무게가 모두 $1$이라 보통의 평균이 되고, $x$가 표면의 한 점에 다가가면 무게가 그 점 둘레에 몰려 온도가 그 점의 값에 가까워집니다.

이 핵은 어디서 왔을까요? [[representation-by-green-functions|그린 함수로 적은 해]]의 (4)에 따르면 무게는 그린 함수의 법선도함수이고, [[green-function-of-a-ball|공의 그린 함수]]의 (3)이 그 값 $\frac{R^2 - \lVert x \rVert^2}{n\kappa_nR\lVert x - y \rVert^n}$을 줍니다. 구면의 넓이 $n\kappa_nR^{n-1}$을 곱해 평균에 맞추면 $\operatorname{Poi}_R$입니다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (4)). 그 공식은 조화함수가 경계까지 미분가능할 때의 것이므로, 연속이기만 한 $g$에서는 식이 정말 해라는 것을 여기서 따로 확인합니다.

공에서 디리클레 문제가 풀린다는 것은 그 자체보다 도구로서 더 자주 쓰입니다. 조화인지 모르는 함수가 있으면 작은 공마다 같은 경계값을 가진 조화함수를 만들어 견주어 봅니다. (4)와 (5)의 증명이 그렇게 합니다.

:::figure{name="poisson-kernel-of-a-ball" alt="위에는 단위공의 단면과 중심에서 거리 0.5인 점 x가 있고, 핵의 무게의 절반이 실린 표면이 x에 가까운 쪽의 굵은 호로 표시되어 있다. 아래에는 핵의 값이 x 쪽에서 6으로 가장 크고 반대쪽으로 갈수록 작아지는 그래프가 있다."}
$R = 1$일 때 $\operatorname{Poi}_1(x, \omega)$의 값입니다. 아래 그래프의 가로는 $x$에 가까운 점부터 센 구면의 비율이어서, 그래프 아래의 넓이가 (1)의 평균 $\mathsf{m}(\operatorname{Poi}_1(x, \cdot)) = 1$입니다. $x$를 구면으로 밀면 넓이는 그대로인데 그 절반이 실리는 주황 부분이 한 점으로 줄어듭니다. 적분은 어림으로 계산했습니다.
:::

## 증명

:::idea
핵이 조화이고 평균이 $1$이며 양수라는 세 가지만 있으면 (2)가 나옵니다. (4)는 $v$와 푸아송 적분의 차에 최대 원리를 쓰는데, 아직 조화인지 모르므로 평균값 성질만으로 최댓값이 안에서 나올 수 없다는 것을 보입니다.
:::

:::hint
$b = R\omega$로 두고 $R^2 - \lVert x \rVert^2$을 $\lVert x - b \rVert^2$과 $\langle x - b, b \rangle$로 적어 보십시오.
:::

:::hint
핵의 평균은 $x$의 함수로서 조화이고 회전해도 변하지 않습니다. 중심에서의 값은 얼마입니까?
:::

:::proof
**(1).** $\lVert x \rVert < R$이므로 분자와 분모가 양수이다. $b = R\omega$라 하자. $\lVert x \rVert^2 = \lVert x - b \rVert^2 + 2\langle x - b, b \rangle + R^2$이므로
$$
\begin{aligned}
&\operatorname{Poi}_R(x, \omega) = R^{n-2} \\
&\ \cdot \Bigl(-\frac{1}{\lVert x - b \rVert^{n-2}} - \frac{2\langle x - b, b \rangle}{\lVert x - b \rVert^n}\Bigr)
\end{aligned}
$$
이다. $n \ne 2$이면 첫째 항은 $\lVert x - b \rVert^{2-n}$의 상수배이고 $n = 2$이면 상수이므로 $\mathbb{R}^n - \{b\}$에서 조화이다(ℝⁿ 의 조화함수의 (5)와 (3)). [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)에 의해 $(x - b)_j/\lVert x - b \rVert^n$은 $n\kappa_n\partial_j\mathfrak{v}(x - b)$이고, 매끄러운 조화함수의 편도함수는 조화이므로 둘째 항도 조화이다.

$F(x) = \mathsf{m}(\operatorname{Poi}_R(x, \cdot))$라 하자. 핵은 $B(0, R) \times \mathbb{S}^{n-1}$에서 $x$에 대한 모든 편도함수와 함께 연속이므로, 구면 위의 평균의 (5)에 의해 $F$는 매끄럽고 $\operatorname{lap}F = \mathsf{m}(\operatorname{lap}_x\operatorname{Poi}_R(x, \cdot)) = 0$이다. $A$가 [[orthogonal-matrix|직교행렬]]이면 $\operatorname{Poi}_R(Ax, A\omega) = \operatorname{Poi}_R(x, \omega)$이므로 구면 위의 평균의 (3)에 의해 $F(Ax) = F(x)$이다. 노름이 같은 두 점은 어떤 직교행렬로 옮겨지므로(다르면 두 점의 차에 수직인 초평면에 대한 반사를 쓴다) $F$의 값은 $\lVert x \rVert$만으로 정해진다. 따라서 $0 < r < R$이면 $\lVert x \rVert = r$에서 $F(x) = M_{F,0}(r)$이고, [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)에 의해 이것은 $F(0)$이다. $\operatorname{Poi}_R(0, \omega) = 1$이므로 $F(0) = 1$이다.

**(2).** 유일성은 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)이다. 평행이동하여 $p = 0$이라 하자. $x \in B(0, R)$에서 $u(x)$를 진술의 식으로, 구면에서 $u = g$로 정한다. (1)과 구면 위의 평균의 (5)에 의해 $u$는 $B(0, R)$에서 매끄럽고 조화이다. 구면의 점 $b_0 = R\omega_0$에서의 연속을 보이면 된다. $|g| \le G$라 하고 $\varepsilon > 0$이라 하자. $\lVert \omega - \omega_0 \rVert < \delta$이면 $|g(R\omega) - g(b_0)| \le \varepsilon$인 $\delta > 0$이 있다. $\lVert x - b_0 \rVert < R\delta/2$이고 $\lVert \omega - \omega_0 \rVert \ge \delta$이면 $\lVert x - R\omega \rVert \ge R\delta/2$이므로
$$
\operatorname{Poi}_R(x, \omega) \le c_\delta(R^2 - \lVert x \rVert^2)
$$
이다. 여기서 $c_\delta = R^{n-2}(2/(R\delta))^n$이다. 두 경우를 합하면 모든 $\omega$에서
$$
\begin{aligned}
&|g(R\omega) - g(b_0)|\operatorname{Poi}_R(x, \omega) \\
&\ \le \varepsilon\operatorname{Poi}_R(x, \omega) \\
&\qquad + 2Gc_\delta(R^2 - \lVert x \rVert^2)
\end{aligned}
$$
이다. 핵의 평균이 $1$이므로 $|u(x) - g(b_0)| \le \varepsilon + 2Gc_\delta(R^2 - \lVert x \rVert^2)$이고, $x \to b_0$일 때 둘째 항은 $0$으로 간다. 구면의 점을 따라 다가갈 때는 $g$가 연속이라는 것을 쓴다.

**(3).** $x = 0$에서 $\partial_j\lVert x - b \rVert^{-n} = nb_j\lVert b \rVert^{-n-2}$이고 $R^2 - \lVert x \rVert^2$의 편도함수는 $0$이므로 $\partial_{x_j}\operatorname{Poi}_R(0, \omega) = R^{n-2}\cdot R^2\cdot nR\omega_jR^{-n-2} = n\omega_j/R$이다. 구면 위의 평균의 (5)에 의해 첫 식을 얻는다. $\xi$가 단위벡터이면 $\langle \operatorname{grad}u(p), \xi \rangle = \frac{n}{R}\mathsf{m}(g(p + R\omega)\langle \omega, \xi \rangle)$이고 $|\langle \omega, \xi \rangle| \le 1$이므로 이 값의 크기는 $\frac{n}{R}\max|g|$ 이하이다. $\operatorname{grad}u(p) \ne 0$이면 $\xi$를 그 방향으로 잡는다.

**(4).** $C(q, R) \subseteq U$라 하고, $h$를 (2)에 의해 $\partial B(q, R)$에서 $v$와 같은 해라 하자. $D = v - h$가 $C(q, R)$에서 $0$임을 보이면 $v$는 $B(q, R)$에서 조화이고, $q$는 $U$의 아무 점이므로 끝난다. $D$는 $C(q, R)$에서 연속이고 구면에서 $0$이며, 공 위의 발산 정리의 (3)에 의해 $B(q, R)$의 점마다 작은 모든 반지름에서 평균값 성질을 가진다.

$D$의 최댓값 $m$이 양수라 하자. $E = \{x \in C(q, R) : D(x) = m\}$은 공집합이 아닌 콤팩트 집합이고 구면과 만나지 않는다. [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]에 의해 $E$에 $q$에서 가장 먼 점 $x_0$이 있다. 충분히 작은 $r > 0$에서 $C(x_0, r) \subseteq B(q, R)$이고 $\mathsf{m}(m - D(x_0 + r\omega)) = m - D(x_0) = 0$이다. $m - D \ge 0$이므로 구면 위의 평균의 (2)에 의해 $\partial B(x_0, r)$의 모든 점이 $E$에 든다. 그 가운데 $x_0 \ne q$이면 $x_0 + r(x_0 - q)/\lVert x_0 - q \rVert$, $x_0 = q$이면 아무 점이 $x_0$보다 $q$에서 멀어 모순이다. 따라서 $D \le 0$이다. $-D$도 같은 성질을 가지므로 $D = 0$이다.

**(5).** $U$의 점마다 그것을 중심으로 하는 닫힌 공 위에서 고르게 수렴하므로 [[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]의 (2)에 의해 $h$는 연속이다. $C(q, r) \subseteq U$이면 $h_k(q) = M_{h_k,q}(r)$이고, 구면 위의 평균의 (1)에 의해 오른쪽은 $M_{h,q}(r)$로 수렴하므로 $h(q) = M_{h,q}(r)$이다. (4)에 의해 $h$는 조화이다.

$K \subseteq U$가 공집합이 아닌 콤팩트 집합이라 하자. $d > 0$이 있어 $K$의 점에서 거리 $d$ 이하인 점 전체의 집합 $K'$은 $U$에 포함되고, 유계인 닫힌집합이므로 [[heine-borel-in-rn|콤팩트하다]]. $x \in K$이면 $h_k - h$는 $B(x, d)$ 위의 조화함수이고 그 크기는 $\eta_k = \max_{K'}|h_k - h|$ 이하이다. [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (4)에 의해, 편미분의 목록 $\tau$마다 $n$과 $\tau$와 $d$로만 정해지는 상수 $C$가 있어 $|\partial_\tau(h_k - h)(x)| \le C\eta_k$이다. $\eta_k \to 0$이므로 끝난다.

**낮은 차원.** $n = 1$이면 $\tau = \langle x, \omega \rangle$로 둘 때 $\lVert x - R\omega \rVert = R - \tau$이고 $R^2 - \lVert x \rVert^2 = (R - \tau)(R + \tau)$이므로 $\operatorname{Poi}_R(x, \omega) = R^{-1}(R + \tau)$이다. $n = 2$, $R = 1$이면 핵은 $(1 - r^2)/(1 - 2r\cos(\theta - t) + r^2)$이고 이것이 $\mathfrak{p}_r(\theta - t)$이다.
:::

## 예시와 반례

:::example[좌표의 제곱을 경계값으로]
단위 공에서 경계값이 $g(y) = y_n^2$인 조화함수를 찾아봅시다. $x_n^2$은 라플라시안이 $2$라 조화가 아니지만, $\lVert x \rVert^2$의 라플라시안은 $2n$이므로 $x_n^2 - \frac{1}{n}\lVert x \rVert^2$은 조화이고 구면에서 $y_n^2 - \frac{1}{n}$입니다. 따라서
$$
u(x) = x_n^2 - \frac{\lVert x \rVert^2}{n} + \frac{1}{n}
$$
입니다. 유일성이 있으므로 어떤 길로 찾았든 이것이 답입니다. $n = 3$이고 $x = (0, 0, \frac{1}{2})$이면 $u = \frac{1}{4} - \frac{1}{12} + \frac{1}{3} = \frac{1}{2}$입니다.

같은 값을 핵으로도 계산할 수 있습니다. 경계값과 핵이 모두 $s = \omega_3$만의 함수이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (7)에 의해
$$
\begin{aligned}
&u(0, 0, \tfrac{1}{2}) \\
&\ = \frac{1}{2}\int_{-1}^1\frac{\tfrac{3}{4}\,s^2}{(\tfrac{5}{4} - s)^{3/2}}\,ds
\end{aligned}
$$
이고 그 값도 $\frac{1}{2}$입니다.
:::

:::example[기울기의 어림으로 온도의 변화를 읽기]
반지름 $10$인 공 모양의 방에서 표면의 온도가 모두 $-1$과 $1$ 사이이고 난로가 없으면, (3)에 의해 중심에서 온도의 기울기는 $n = 3$일 때 $\frac{3}{10}$ 이하입니다. 표면에서 온도가 아무리 들쭉날쭉해도 방이 크면 중심에서는 완만합니다.

상수는 얼마나 좋은 것일까요? $g(R\omega) = \omega_1$이면 $u(x) = x_1/R$이고 기울기는 $\frac{1}{R}$입니다. 반대로 $\omega_1$의 부호에 가까운 연속함수를 $g$로 잡으면 (3)의 첫 식의 값은 $\frac{n}{R}\mathsf{m}(|\omega_1|)$에 가까워지고, $n = 3$이면 $\frac{3}{2R}$입니다.
:::

:::counterexample[반지름 하나에서만 평균값 성질이 성립하는 함수]
(4)에서 점마다 작은 모든 반지름을 요구하지 않고 반지름 하나만 요구하면 결론이 거짓일 수 있습니다. $n = 1$이고 $v(x) = \sin(2\pi x)$라 하면 모든 $x$에서
$$
\begin{aligned}
M_{v,x}(1) &= \tfrac{1}{2}\bigl(v(x + 1) + v(x - 1)\bigr) \\
&= v(x)
\end{aligned}
$$
이지만 $v$는 일차함수가 아니므로 조화가 아닙니다.
:::

:::remark[핵의 상수]
문헌의 푸아송 핵은 대개 구면의 넓이 적분에 맞추어 $\frac{R^2 - \lVert x \rVert^2}{n\kappa_nR\lVert x - y \rVert^n}$로 적습니다. 여기의 $\operatorname{Poi}_R$는 평균에 맞춘 것이므로 구면의 넓이 $n\kappa_nR^{n-1}$만큼 큽니다. 원판의 $\mathfrak{p}_r$는 $\frac{1}{2\pi}\int$ 앞에 상수를 두므로 평균에 맞춘 핵이고, $n = 2$에서 두 약속이 맞습니다.
:::

## 확인 질문

:::check[$n = 3$, $R = 1$일 때 $x = (0, 0, \frac{1}{2})$에서 핵의 가장 큰 값과 가장 작은 값은 얼마입니까?]
$\lVert x - \omega \rVert$가 가장 작은 곳은 $\omega = (0, 0, 1)$이고 거리는 $\frac{1}{2}$이므로 가장 큰 값은 $\frac{3}{4} \cdot 8 = 6$입니다. 가장 먼 곳은 $\omega = (0, 0, -1)$이고 거리는 $\frac{3}{2}$이므로 가장 작은 값은 $\frac{3}{4} \cdot \frac{8}{27} = \frac{2}{9}$입니다.
:::

:::check[조화함수의 열이 점마다 수렴하기만 해도 (5)의 증명이 그대로 통합니까?]
통하지 않습니다. 구면 위의 평균의 극한을 극한의 평균으로 바꾸는 걸음이 고른 수렴을 씁니다. 도함수의 수렴도 $K'$ 위에서의 가장 큰 차 $\eta_k$가 $0$으로 가는 것을 씁니다.
:::
