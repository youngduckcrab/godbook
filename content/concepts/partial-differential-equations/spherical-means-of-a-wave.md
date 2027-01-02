---
title: 파동의 구면 평균
title_en: Spherical Means of a Wave
aliases: [오일러–푸아송–다르부 방정식, 파동방정식의 구면 평균, Euler–Poisson–Darboux equation, spherical means of solutions of the wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35Q05", "35C15"]
level: grad
summary: 파동방정식의 해를 한 점을 중심으로 하는 구면마다 평균하면 반지름과 시각의 함수가 오일러–푸아송–다르부 방정식을 만족한다는 것을 보인다. 공간이 세 차원이면 평균에 반지름을 곱한 것이 줄의 방정식의 해가 되고, 두 차원에서는 반지름의 어떤 거듭제곱을 곱해도 그렇게 되지 않는 예가 있다.
requires: [wave-equation-in-several-dimensions, spherical-mean-in-rn, divergence-theorem-on-balls-in-rn, open-ball, interval, real-power, even-and-odd-functions, finite-sum-of-reals, norm-in-inner-product-space, rn-identifications-and-concatenation]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Higher Odd Dimensional Spaces 절, 구면 평균의 정의와 성질은 wave_equ_Rn.tex:468–485, 명제는 575–625, 따름정리는 627–666, 그 뒤의 메모는 668–679; n = 3 에서 r 을 곱하는 것은 873–901"
    checked: original
    note: "출처의 따름정리는 ℝⁿ × ℝ 에서 두 번 연속미분가능한 u 가 외력이 없는 방정식의 해인 것과 구면 평균이 (1)의 식을 만족하는 것이 같다고 말한다. (1)과 (2)는 이것을 공간의 열린집합과 시각 구간의 끝, 외력이 있는 방정식으로 넓힌 것이다. (1)의 (i)에서 r 에 대한 짝함수라는 것과 r = 0 의 값은 468–485행에, (iii)의 초깃값은 668–679행에 있다. (3)은 출처의 873–901행의 계산이고, (4)의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 열린집합이고 $I$는 점을 둘 이상 갖는 [[interval|구간]]이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, $I^\circ$와 $\Omega \times I$에서의 해, 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], 공 $B(x, r)$와 $C(x, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이다. $C(x, 0) = \{x\}$로 둔다.
$$
\begin{aligned}
O = \{&x \frown r : x \in \mathbb{R}^n,\ r \in \mathbb{R}, \\
&C(x, |r|) \subseteq \Omega\}
\end{aligned}
$$
는 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown r$들의 집합이고 $\mathbb{R}^{n+1}$의 열린집합이다([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (4)). 연속함수 $u : \Omega \times I \to \mathbb{R}$에 대하여 $x \frown r \in O$, $t \in I$에서
$$
M(x, r, t) = \mathsf{m}\bigl(u(x + r\omega, t)\bigr)
$$
로 둔다. $r$는 음수여도 된다. $r$에 대한 편도함수를 $\partial_r$, $x$의 좌표만의 라플라시안을 $\operatorname{lap}_x$로 쓴다.

1. (**오일러–푸아송–다르부 방정식**) $u$가 $\Omega \times I$에서 외력이 $h$인 방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u + h$의 해라 하자.
   - (i) $M$은 $O \times I$에서 연속이고 $O \times I^\circ$에서 두 번 연속미분가능하며, $x$의 좌표와 $r$와 $t$에 대한 일계 편도함수는 모두 $O \times I$의 연속함수로 넓혀진다. 넓힌 것도 같은 기호로 쓴다. $M(x, -r, t) = M(x, r, t)$이고 $M(x, 0, t) = u(x, t)$이다.
   - (ii) $O \times I^\circ$의 모든 점에서
     $$
     \begin{aligned}
     \partial_t\partial_tM &= c^2\operatorname{lap}_xM \\
     &\quad + \mathsf{m}\bigl(h(x + r\omega, t)\bigr)
     \end{aligned}
     $$
     이고, $r \ne 0$이면
     $$
     \begin{aligned}
     &\partial_t\partial_tM \\
     &\ = c^2\Bigl(\partial_r\partial_rM \\
     &\qquad + \frac{n-1}{r}\,\partial_rM\Bigr) \\
     &\quad + \mathsf{m}\bigl(h(x + r\omega, t)\bigr)
     \end{aligned}
     $$
     이다. $h = 0$일 때의 이 식을 **오일러–푸아송–다르부 방정식**(Euler–Poisson–Darboux equation)이라 한다.
   - (iii) $0 \in I$이고 $u$의 초깃값이 $f$, $g$이면 $O$에서
     $$
     \begin{aligned}
     &M(x, r, 0) = \mathsf{m}\bigl(f(x + r\omega)\bigr), \\
     &\partial_tM(x, r, 0) \\
     &\quad = \mathsf{m}\bigl(g(x + r\omega)\bigr)
     \end{aligned}
     $$
     이다.
2. (**평균에서 해로**)
   - (i) $\varphi : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 $N(x, r) = \mathsf{m}(\varphi(x + r\omega))$이면, $r \ne 0$인 $O$의 모든 점에서 $\partial_r\partial_rN + \frac{n-1}{r}\,\partial_rN = \operatorname{lap}_xN$이다.
   - (ii) $u : \Omega \times I^\circ \to \mathbb{R}$가 두 번 연속미분가능하고 $h : \Omega \times I^\circ \to \mathbb{R}$가 연속이라 하자. $\Omega \times I^\circ$의 점 $(x, t)$마다 양수 $\delta$가 있어 $C(x, \delta) \subseteq \Omega$이고 $0 < r \le \delta$인 모든 $r$에서 (1)의 (ii)의 둘째 식이 성립하면, $u$는 $\Omega \times I^\circ$에서 외력이 $h$인 방정식의 해이다.
3. (**세 차원**) $n = 3$이고 $u$가 (1)과 같다고 하자. $x \in \Omega$이고 $R$는 $B(x, R) \subseteq \Omega$인 양수이거나, $\Omega = \mathbb{R}^3$일 때의 $\infty$이다. $|r| < R$, $t \in I$에서
   $$
   N(r, t) = r\,M(x, r, t)
   $$
   로 두면 $N$은 $r$에 대하여 [[even-and-odd-functions|홀함수]]이고, $(-R, R) \times I$에서 공간 변수가 $r$ 하나인 방정식
   $$
   \begin{aligned}
   \partial_t\partial_tN &= c^2\,\partial_r\partial_rN \\
   &\quad + r\,\mathsf{m}\bigl(h(x + r\omega, t)\bigr)
   \end{aligned}
   $$
   의 해이다. 모든 $t \in I$에서 $u(x, t) = \partial_rN(0, t)$이다.
4. (**다른 차원**) $u$가 (1)과 같고 $h = 0$이라 하자. $x$와 $R$는 (3)과 같이 정하되 차원은 $n$이고, $0 < r < R$, $t \in I^\circ$에서 $P(r, t) = r^{(n-1)/2}M(x, r, t)$로 둔다.
   - (i) $P$는 두 번 연속미분가능하고
     $$
     \begin{aligned}
     &\partial_t\partial_tP = c^2\Bigl(\partial_r\partial_rP \\
     &\quad - \frac{(n-1)(n-3)}{4r^2}\,P\Bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $n \ne 1$이고 $n \ne 3$이면, $P$가 $(0, R) \times I^\circ$에서 파동방정식 $\partial_t\partial_tP = c^2\,\partial_r\partial_rP$의 해인 것은 정확히 그곳의 모든 점에서 $M = 0$일 때이다.
   - (iii) $n = 2$일 때 $u(x, t) = \lVert x \rVert^2 + 2c^2t^2$은 $\mathbb{R}^2 \times \mathbb{R}$에서 파동방정식의 해이고 $M(0, r, t) = r^2 + 2c^2t^2$이다. 이 $M$에 대해서는, 실수 $\alpha$가 무엇이든 $r^\alpha M(0, r, t)$는 $(0, \infty) \times \mathbb{R}$의 공집합이 아닌 어떤 열린집합에서도 $\partial_t\partial_tw = c^2\,\partial_r\partial_rw$의 해가 아니다.
:::

:::english
Let $n$ be a natural number and $c$ a positive real number, let $\Omega \subseteq \mathbb{R}^n$ be open and non-empty and let $I$ be an interval with at least two points. Points $(x, t)$, $\partial_t$, $\operatorname{lap}$, $I^\circ$, solutions on $\Omega \times I$ and initial data are those of the entry on the wave equation in several dimensions, $\mathsf{m}$ is the mean over the unit sphere, and $B(x, r)$, $C(x, r)$ are open and closed balls, with $C(x, 0) = \{x\}$. The set $O = \{x \frown r : x \in \mathbb{R}^n,\ r \in \mathbb{R},\ C(x, |r|) \subseteq \Omega\}$ of concatenated vectors is open in $\mathbb{R}^{n+1}$. For continuous $u : \Omega \times I \to \mathbb{R}$ put $M(x, r, t) = \mathsf{m}(u(x + r\omega, t))$ for $x \frown r \in O$, $t \in I$; here $r$ may be negative. Write $\partial_r$ for the partial derivative in $r$ and $\operatorname{lap}_x$ for the Laplacian in the coordinates of $x$ only.

1. (**Euler–Poisson–Darboux equation**) Let $u$ be a solution on $\Omega \times I$ of $\partial_t\partial_tu = c^2\operatorname{lap} u + h$.
   - (i) $M$ is continuous on $O \times I$ and twice continuously differentiable on $O \times I^\circ$, and its first partial derivatives in the coordinates of $x$, in $r$ and in $t$ extend to continuous functions on $O \times I$, denoted by the same symbols. Moreover $M(x, -r, t) = M(x, r, t)$ and $M(x, 0, t) = u(x, t)$.
   - (ii) At every point of $O \times I^\circ$, $\partial_t\partial_tM = c^2\operatorname{lap}_xM + \mathsf{m}(h(x + r\omega, t))$, and if $r \ne 0$ then $\partial_t\partial_tM = c^2\bigl(\partial_r\partial_rM + \frac{n-1}{r}\,\partial_rM\bigr) + \mathsf{m}(h(x + r\omega, t))$. For $h = 0$ this is the **Euler–Poisson–Darboux equation**.
   - (iii) If $0 \in I$ and $u$ has initial data $f$, $g$, then $M(x, r, 0) = \mathsf{m}(f(x + r\omega))$ and $\partial_tM(x, r, 0) = \mathsf{m}(g(x + r\omega))$ on $O$.
2. (**From means to solutions**)
   - (i) If $\varphi : \Omega \to \mathbb{R}$ is twice continuously differentiable and $N(x, r) = \mathsf{m}(\varphi(x + r\omega))$, then $\partial_r\partial_rN + \frac{n-1}{r}\,\partial_rN = \operatorname{lap}_xN$ at all points of $O$ with $r \ne 0$.
   - (ii) Let $u : \Omega \times I^\circ \to \mathbb{R}$ be twice continuously differentiable and $h : \Omega \times I^\circ \to \mathbb{R}$ continuous. If for every point $(x, t)$ of $\Omega \times I^\circ$ there is a positive $\delta$ with $C(x, \delta) \subseteq \Omega$ such that the second equation of (1)(ii) holds for all $r$ with $0 < r \le \delta$, then $u$ is a solution on $\Omega \times I^\circ$ of the equation with forcing term $h$.
3. (**Three dimensions**) Let $n = 3$ and $u$ as in (1). Let $x \in \Omega$ and let $R$ be a positive number with $B(x, R) \subseteq \Omega$, or $R = \infty$ when $\Omega = \mathbb{R}^3$. Put $N(r, t) = r\,M(x, r, t)$ for $|r| < R$, $t \in I$. Then $N$ is odd in $r$ and is a solution on $(-R, R) \times I$ of the equation $\partial_t\partial_tN = c^2\,\partial_r\partial_rN + r\,\mathsf{m}(h(x + r\omega, t))$ in the single space variable $r$. For all $t \in I$, $u(x, t) = \partial_rN(0, t)$.
4. (**Other dimensions**) Let $u$ be as in (1) with $h = 0$. Choose $x$ and $R$ as in (3), now in dimension $n$, and put $P(r, t) = r^{(n-1)/2}M(x, r, t)$ for $0 < r < R$, $t \in I^\circ$.
   - (i) $P$ is twice continuously differentiable and $\partial_t\partial_tP = c^2\bigl(\partial_r\partial_rP - \frac{(n-1)(n-3)}{4r^2}\,P\bigr)$.
   - (ii) If $n \ne 1$ and $n \ne 3$, then $P$ is a solution of $\partial_t\partial_tP = c^2\,\partial_r\partial_rP$ on $(0, R) \times I^\circ$ exactly when $M = 0$ at all points there.
   - (iii) For $n = 2$, $u(x, t) = \lVert x \rVert^2 + 2c^2t^2$ is a solution of the wave equation on $\mathbb{R}^2 \times \mathbb{R}$ with $M(0, r, t) = r^2 + 2c^2t^2$. For this $M$ and every real $\alpha$, $r^\alpha M(0, r, t)$ is not a solution of $\partial_t\partial_tw = c^2\,\partial_r\partial_rw$ on any non-empty open subset of $(0, \infty) \times \mathbb{R}$.
:::

## 직관

여러 차원의 파동이 어려운 까닭은 방향이 너무 많다는 데 있습니다. 그래서 한 점 $x$에 서서, 거리가 $r$인 곳의 높이를 모든 방향에 걸쳐 평균합니다. 방향은 사라지고 거리 $r$와 시각 $t$만 남습니다. 잃는 것이 많아 보이지만 중심의 값은 그대로 남아 있습니다. 반지름을 $0$으로 줄이면 평균은 $u(x, t)$가 되기 때문입니다.

평균한 뒤의 방정식에는 $\frac{n-1}{r}\,\partial_rM$이 더 붙습니다. 구면이 커지면 넓이가 $r^{n-1}$에 비례해 늘므로, 같은 파동이 더 넓은 곳에 나뉘어 실린다는 사정이 이 항에 들어 있습니다.

넓이가 늘어나는 것을 상쇄하려면 $M$에 $r$의 거듭제곱을 곱해 보는 것이 자연스럽습니다. 에너지는 진폭의 제곱에 비례하므로 $r^{(n-1)/2}$을 곱합니다. (4)의 (i)은 그렇게 해도 $r^{-2}$에 비례하는 항이 남는다는 것을 보여 줍니다. 그 계수 $(n-1)(n-3)$이 $0$이 되는 차원은 $1$과 $3$뿐입니다. 우리가 사는 공간이 마침 그 가운데 하나이고, 그래서 3차원의 파동은 줄의 파동으로 바꾸어 풀 수 있습니다.

## 증명

:::idea
미분을 평균 안으로 넣으면 $M$의 시각 미분은 $\partial_t\partial_tu$의 평균이고 $x$ 미분은 $\operatorname{lap} u$의 평균이다. $x$에 대한 라플라시안을 $r$에 대한 미분으로 바꾸는 것은 공 위의 발산 정리에서 나온 다르부 방정식이다.
:::

:::hint
$n = 3$에서 $rM$을 $r$로 두 번 미분해 보라. $r \ne 0$일 때와 $r = 0$일 때를 나누어 확인한다.
:::

:::proof
**1의 증명.** $F((x, r, t), \omega) = u(x + r\omega, t)$로 둔다. $F$는 $(O \times I) \times \mathbb{S}^{n-1}$에서 연속이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (i)에 의해 $M$은 $O \times I$에서 연속이다. $O \times I^\circ$는 $\mathbb{R}^{n+2}$의 열린집합이고, 거기서 연쇄법칙에 의해
$$
\begin{aligned}
\partial_iF &= \partial_iu, \\
\partial_rF &= \sum_{j=1}^{n} \omega_j\,\partial_ju, \\
\partial_tF &= \partial_tu
\end{aligned}
$$
이다. 오른쪽의 값은 모두 $(x + r\omega, t)$에서의 것이다. $\partial_ju$와 $\partial_tu$는 연속미분가능하므로 한 번 더 미분할 수 있고, 이계까지의 편도함수는 모두 $u$의 이계 이하의 편도함수에 $\omega$의 좌표의 다항식을 곱해 더한 것이므로 $(O \times I^\circ) \times \mathbb{S}^{n-1}$에서 연속이다. 따라서 같은 항목의 (5)의 (iii)에 의해 $M$은 $O \times I^\circ$에서 두 번 연속미분가능하고, 그 편도함수는 $F$의 편도함수의 평균이다. 위의 세 식의 오른쪽은 $\partial_ju$, $\partial_tu$를 넓힌 함수를 쓰면 $(O \times I) \times \mathbb{S}^{n-1}$에서 연속이므로, (5)의 (i)에 의해 그 평균은 $O \times I$에서 연속이다. 이것이 일계 편도함수를 넓힌 것이다. 나머지 두 등식은 (5)의 (iv)이다.

위에서 본 대로 $O \times I^\circ$에서
$$
\begin{aligned}
\partial_t\partial_tM &= \mathsf{m}\bigl(\partial_t\partial_tu(x + r\omega, t)\bigr), \\
\operatorname{lap}_xM &= \mathsf{m}\bigl((\operatorname{lap} u)(x + r\omega, t)\bigr)
\end{aligned}
$$
이다. 방정식의 양쪽을 평균하면 (ii)의 첫째 식이다. $t \in I^\circ$를 고정하고 $u(\cdot, t)$에 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (4)의 (ii)를 쓰면 $r \ne 0$에서 $\operatorname{lap}_xM = \partial_r\partial_rM + \frac{n-1}{r}\,\partial_rM$이므로 둘째 식이 나온다.

(iii)의 첫째 식은 $M$의 정의이다. 둘째 식은 넓힌 $\partial_tM$이 넓힌 $\partial_tu$의 평균이라는 것을 $t = 0$에서 쓴 것이다.

**2의 증명.** (i)은 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (4)의 (ii)이다.

(ii) $u$가 두 번 연속미분가능하다는 것만으로 1의 증명에서 얻은 $\partial_t\partial_tM$과 $\operatorname{lap}_xM$의 식이 성립한다. $(x, t) \in \Omega \times I^\circ$와 가정의 $\delta$를 잡고 $e = \partial_t\partial_tu - c^2\operatorname{lap} u - h$로 두면, 가정과 (i)에 의해 $0 < r \le \delta$에서
$$
\mathsf{m}\bigl(e(x + r\omega, t)\bigr) = 0
$$
이다. $e$는 연속이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (iv)에 의해 $r \to 0$일 때 왼쪽은 $e(x, t)$로 수렴한다. 따라서 $e(x, t) = 0$이다.

**3의 증명.** $|r| < R$이면 $C(x, |r|) \subseteq \Omega$이므로 $N$이 정해진다. $M$이 $r$의 짝함수이므로 $N$은 홀함수이다. (1)의 (i)에 의해 $N$은 $(-R, R) \times I$에서 연속이고 $(-R, R) \times I^\circ$에서 두 번 연속미분가능하며, 일계 편도함수 $\partial_rN = M + r\,\partial_rM$과 $\partial_tN = r\,\partial_tM$은 $(-R, R) \times I$의 연속함수로 넓혀진다. 또
$$
\partial_r\partial_rN = 2\,\partial_rM + r\,\partial_r\partial_rM
$$
이다. $r \ne 0$이면 오른쪽은 $r\bigl(\partial_r\partial_rM + \frac{2}{r}\,\partial_rM\bigr)$이므로 (1)의 (ii)에 $r$를 곱한 것이 구하는 식이다. $r = 0$이면 $\partial_rM(x, 0, t) = 0$([[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (4)의 (iii))이므로 $\partial_r\partial_rN = 0$이고, $\partial_t\partial_tN = 0$이며 외력의 항도 $0$이다. 끝으로 $\partial_rN(0, t) = M(x, 0, t) = u(x, t)$이다.

**4의 증명.** (i) $m = \frac{n-1}{2}$로 둔다. $r > 0$에서 $r^m$은 [[real-power|양수의 실수 거듭제곱]]이고 $(r^m)' = mr^{m-1}$이므로 $P$는 두 번 연속미분가능하고
$$
\begin{aligned}
\partial_r\partial_rP &= r^m\,\partial_r\partial_rM \\
&\quad + 2mr^{m-1}\,\partial_rM \\
&\quad + m(m-1)r^{m-2}M
\end{aligned}
$$
이다. $2m = n - 1$이므로 첫째 줄과 둘째 줄의 합은 $r^m\bigl(\partial_r\partial_rM + \frac{n-1}{r}\,\partial_rM\bigr)$이고, (1)의 (ii)에 의해 이것의 $c^2$배는 $r^m\,\partial_t\partial_tM = \partial_t\partial_tP$이다. 남은 항은 $m(m-1)r^{-2}P$이고 $m(m-1) = \frac{(n-1)(n-3)}{4}$이다.

(ii) (i)에 의해 $P$가 파동방정식의 해인 것은 정확히 모든 점에서 $(n-1)(n-3)P = 0$일 때이다. $(n-1)(n-3) \ne 0$이고 $r^m > 0$이므로 이것은 $M = 0$과 같다.

(iii) $\partial_t\partial_tu = 4c^2$이고 $\operatorname{lap} u = 4$이므로 $u$는 해이다. $\lVert r\omega \rVert^2 = r^2$이므로 $M(0, r, t) = r^2 + 2c^2t^2$이다. $w = r^{\alpha+2} + 2c^2t^2r^\alpha$라 하면
$$
\begin{aligned}
&\partial_t\partial_tw - c^2\,\partial_r\partial_rw \\
&\ = c^2r^\alpha\bigl(4 - (\alpha+2)(\alpha+1)\bigr) \\
&\quad - 2c^4\alpha(\alpha-1)\,t^2\,r^{\alpha-2}
\end{aligned}
$$
이다. 이것이 공집합이 아닌 열린집합에서 $0$이라 하자. 그 안에서 $r$를 고정하고 $t$만 움직이면 $t$의 이차식이 어떤 열린구간에서 $0$이므로 두 계수가 모두 $0$이다. $t^2$의 계수에서 $\alpha = 0$이거나 $\alpha = 1$이다. 그러나 $4 - (\alpha+2)(\alpha+1)$은 $\alpha = 0$에서 $2$, $\alpha = 1$에서 $-2$이므로 모순이다.
:::

## 예시와 반례

:::example[평면파를 평균한 것]
$n = 3$, $c = 1$이고 $u(x, t) = \cos(x_1 - t)$라 합시다. $x = 0$에서 평균하면, [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (7)과 $c_3 = \frac12$에 의해 $r \ne 0$에서
$$
\begin{aligned}
&M(0, r, t) \\
&\ = \frac12\int_{-1}^{1} \cos(rs - t)\,ds \\
&\ = \frac{\sin r}{r}\cos t
\end{aligned}
$$
입니다. $N = rM = \sin r\cos t$는 줄의 정상파이고, $\partial_t\partial_tN = -N = \partial_r\partial_rN$입니다. $\partial_rN(0, t) = \cos t$는 $u(0, t) = \cos(-t)$와 같습니다. 한 방향으로 가던 파동이 평균한 뒤에는 오고 가는 두 파동의 합이 됩니다.
:::

:::example[외력이 있는 예]
$n = 3$이고 $h = 1$이면 $u(x, t) = \frac12t^2$이 해입니다. $M = \frac12t^2$이고 $N = \frac12rt^2$이므로 $\partial_t\partial_tN = r$, $\partial_r\partial_rN = 0$입니다. (3)의 외력의 항 $r\,\mathsf{m}(1) = r$와 맞습니다.
:::

:::counterexample[두 차원에서 반지름을 곱한 평균]
$n = 2$, $c = 1$이고 (4)의 (iii)의 $u = \lVert x \rVert^2 + 2t^2$이라 합시다. $w = rM(0, r, t) = r^3 + 2rt^2$이면 $\partial_t\partial_tw = 4r$이고 $\partial_r\partial_rw = 6r$입니다. 3차원에서 통하던 곱하기가 여기서는 통하지 않습니다. $r^{1/2}$을 곱해도 마찬가지입니다. $r = 1$, $t = 0$에서 $\partial_t\partial_tw = 4$이고 $\partial_r\partial_rw = \frac52 \cdot \frac32 = \frac{15}{4}$입니다.
:::

## 확인 질문

:::check[$n = 1$이면 $M(x, r, t)$는 무엇이고 (1)의 (ii)의 둘째 식은 무엇이 됩니까?]
$M(x, r, t) = \frac12\bigl(u(x + r, t) + u(x - r, t)\bigr)$입니다. $n - 1 = 0$이므로 $h = 0$일 때 식은 $\partial_t\partial_tM = c^2\,\partial_r\partial_rM$입니다. 아무것도 곱하지 않아도 이미 줄의 방정식입니다.
:::

:::check[$n = 5$에서 $r^2M$이 만족하는 식은 무엇입니까? $h = 0$입니다.]
(4)의 (i)에서 $\frac{n-1}{2} = 2$이고 $\frac{(n-1)(n-3)}{4} = 2$이므로 $P = r^2M$은 $\partial_t\partial_tP = c^2\bigl(\partial_r\partial_rP - \frac{2}{r^2}P\bigr)$를 만족합니다. 줄의 방정식이 아니므로 5차원에서는 $r^2$을 곱하는 것만으로는 부족합니다.
:::
