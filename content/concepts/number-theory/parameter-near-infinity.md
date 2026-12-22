---
title: 무한원점 가까이의 매개수
title_en: The Parameter Near the Point at Infinity
aliases: [무한원점 가까이의 점, 매개수 x/y, p진 여과, parameter x/y at infinity, p-adic filtration on an elliptic curve]
kind: lemma
field: number-theory
msc: ["11G05", "11G07"]
level: undergrad
proof: full
summary: 정수 계수 타원곡선의 유리수점 가운데 x 좌표의 분모가 소수 p 의 2r 제곱으로 나누어떨어지는 점과 무한원점은 부분군을 이룬다. 이 부분군에서 t = x/y 는 점을 구별하고, 합의 t 와 t 의 합의 차이는 p 의 5r 제곱의 배수이다. p 가 2 나 3 이어도 같다.
requires: [mathematical-induction, polynomial-ring, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, subgroup-criteria, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, group-law-examples, denominators-of-rational-points]
sources:
  - ref: mondal-chalil-banerjee-nagell-lutz
    loc: "2절 Proof of the main theorem, Remark 3, p.3, p-adic value g_p 의 정의, p.4, E_r 의 정의와 Lemma 3, 4, p.5–6, Lemma 5, p.6, Lemma 6, p.6–7, Remark 4 의 첫 문장, p.7; 2.1절 Extended Nagell-Lutz for non-ED, Lemma 9–12, p.11–13"
    checked: original
    note: "출처는 류수가 1 인 허이차 수체 위에서 E_r = {(x, y) : g_p(x) ≤ −2r, g_p(y) ≤ −3r} ∪ {∞} 와 s = 1/y, t = x/y 를 두고, (x, y) ∈ E_r 인 것과 p^{3r} ∣ s 가 동치이며 그때 p^r ∣ t 라는 것(Lemma 3), p ∣ k 인 상수 k 에 대하여 세로선 t = k 가 p ∣ s 인 점 (t, s) 를 많아야 하나 지나고 그 점에서 접하지 않는다는 것(Lemma 4), 직선 s = αt + β 의 α 의 식(Lemma 5), E_r 의 상이 부분군이라는 것(Lemma 6)과 t(p₁) + t(p₂) ≡ t(p₃) (mod p^{5r})(Remark 4)를 보인다. Lemma 3 은 (1)의 (iii), (iv)에, Lemma 4 는 (2)에, Lemma 6 과 Remark 4 는 (3)과 (4)에 해당한다. 2.1절의 Lemma 9–12 는 정수환의 아이디얼로 나누어떨어짐을 적어 같은 진술을 되풀이한다. 이 항목은 유리수에서 같은 길을 따른다. 다른 점은 다음과 같다. 출처는 같은 점에서의 α 를 미분으로 구하고, 이 항목은 접선의 기울기의 식에서 직접 계산한다. 출처는 (x, y) 평면의 직선이 (t, s) 평면에서 s = αt + β 꼴이 되는 까닭과 두 평면의 셋째 교점이 대응하는 까닭을 적지 않으며, 이 항목은 이것을 증명의 둘째와 넷째 단계에서 보인다. 출처의 p.7 에서 t² 의 계수는 2Aαβ + 3α²βB 인데 그다음 식의 분자에는 2Aαβ + 2Bα²β 로 적혀 있다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(\mathbb{Q})$, $\mathbf{o}$, 좌표를 갖는 점, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈과 정수배 $k \cdot P$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 것이다. $p$는 소수이고($p = 2$, $p = 3$이어도 된다) $r$은 자연수이다. $0$이 아닌 유리수에서 $p$의 지수와 $R_p$, $p^kR_p$는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이다.

**무한원점에 가까운 점.** $\mathbf{o}$와, $x \ne 0$이고 $x$에서 $p$의 지수가 $-2r$ 이하인 좌표를 갖는 점 $(x, y) \in E_{a,b}(\mathbb{Q})$ 전체로 이루어진 $E_{a,b}(\mathbb{Q})$의 부분집합을
$$
E_{a,b}(\mathbb{Q}; p^r)
$$
로 쓴다. $r = 1$이면 [[denominators-of-rational-points|유리점의 좌표의 분모]]의 (1)에 의해 $E_{a,b}(\mathbb{Q}; p)$는 $\mathbf{o}$와 $x \notin R_p$인 좌표를 갖는 점 $(x, y)$ 전체의 집합이고, 이때 $y \ne 0$이다.

**매개수.** $P \in E_{a,b}(\mathbb{Q}; p)$에 대하여 $P = (x, y)$가 좌표를 갖는 점이면 $t(P) = x/y$, $P = \mathbf{o}$이면 $t(P) = 0$으로 정한다.

다음이 성립한다.

1. (매개수로 읽기)
   - (i) $E_{a,b}(\mathbb{Q}; p^{r+1}) \subseteq E_{a,b}(\mathbb{Q}; p^r)$이다.
   - (ii) $P = (x, y) \in E_{a,b}(\mathbb{Q}; p)$가 좌표를 갖는 점이고 $r_0$이 $x$에서 $p$의 지수가 $-2r_0$인 자연수이면, $t(P) \ne 0$이고 $t(P)$에서 $p$의 지수는 $r_0$이다.
   - (iii) $P \in E_{a,b}(\mathbb{Q}; p)$에 대하여 $P \in E_{a,b}(\mathbb{Q}; p^r)$인 것은 정확히 $t(P) \in p^rR_p$일 때이고, $P = \mathbf{o}$인 것은 정확히 $t(P) = 0$일 때이다.
   - (iv) $(x, y)$가 $E_{a,b}(\mathbb{Q})$의 좌표를 갖는 점일 때, 이것이 $E_{a,b}(\mathbb{Q}; p^r)$의 원소인 것은 정확히 $y \ne 0$이고 $1/y \in p^{3r}R_p$일 때이다.
   - (v) $P \in E_{a,b}(\mathbb{Q}; p^r)$이면 $-P \in E_{a,b}(\mathbb{Q}; p^r)$이고 $t(-P) = -t(P)$이다.
2. (점을 구별한다) $P_1, P_2 \in E_{a,b}(\mathbb{Q}; p)$이고 $t(P_1) = t(P_2)$이면 $P_1 = P_2$이다.
3. (합) $P_1, P_2 \in E_{a,b}(\mathbb{Q}; p^r)$이면 $P_1 + P_2 \in E_{a,b}(\mathbb{Q}; p^r)$이고
   $$
   \begin{aligned}
   &t(P_1 + P_2) - t(P_1) - t(P_2) \\
   &\qquad \in p^{5r}R_p
   \end{aligned}
   $$
   이다.
4. (부분군과 정수배) $E_{a,b}(\mathbb{Q}; p^r)$은 $E_{a,b}(\mathbb{Q})$의 부분군이다. $P \in E_{a,b}(\mathbb{Q}; p^r)$이고 $k$가 정수이면 $t(k \cdot P) - k\,t(P) \in p^{5r}R_p$이다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. The set $E_{a,b}(\mathbb{Q})$, the point $\mathbf{o}$, points with coordinates and $-P$ are as in the entry on the points of an elliptic curve, and addition and integer multiples $k \cdot P$ are as in the entry on the group law. Let $p$ be a prime ($p = 2$ and $p = 3$ are allowed) and $r$ a natural number. The exponent of $p$ in a nonzero rational number and $R_p$, $p^kR_p$ are as in the entry on the exponent of a prime in a rational number.

**Points near infinity.** Write
$$
E_{a,b}(\mathbb{Q}; p^r)
$$
for the subset of $E_{a,b}(\mathbb{Q})$ consisting of $\mathbf{o}$ and all points $(x, y) \in E_{a,b}(\mathbb{Q})$ with coordinates such that $x \ne 0$ and the exponent of $p$ in $x$ is at most $-2r$. For $r = 1$, by (1) of the entry on denominators, $E_{a,b}(\mathbb{Q}; p)$ is the set consisting of $\mathbf{o}$ and all points $(x, y)$ with coordinates and $x \notin R_p$, and then $y \ne 0$.

**The parameter.** For $P \in E_{a,b}(\mathbb{Q}; p)$ let $t(P) = x/y$ if $P = (x, y)$ has coordinates, and $t(P) = 0$ if $P = \mathbf{o}$.

The following hold.

1. (Reading off the parameter)
   - (i) $E_{a,b}(\mathbb{Q}; p^{r+1}) \subseteq E_{a,b}(\mathbb{Q}; p^r)$.
   - (ii) If $P = (x, y) \in E_{a,b}(\mathbb{Q}; p)$ has coordinates and $r_0$ is the natural number such that the exponent of $p$ in $x$ is $-2r_0$, then $t(P) \ne 0$ and the exponent of $p$ in $t(P)$ is $r_0$.
   - (iii) For $P \in E_{a,b}(\mathbb{Q}; p)$ we have $P \in E_{a,b}(\mathbb{Q}; p^r)$ exactly when $t(P) \in p^rR_p$, and $P = \mathbf{o}$ exactly when $t(P) = 0$.
   - (iv) A point $(x, y)$ of $E_{a,b}(\mathbb{Q})$ with coordinates is in $E_{a,b}(\mathbb{Q}; p^r)$ exactly when $y \ne 0$ and $1/y \in p^{3r}R_p$.
   - (v) If $P \in E_{a,b}(\mathbb{Q}; p^r)$, then $-P \in E_{a,b}(\mathbb{Q}; p^r)$ and $t(-P) = -t(P)$.
2. (It separates points) If $P_1, P_2 \in E_{a,b}(\mathbb{Q}; p)$ and $t(P_1) = t(P_2)$, then $P_1 = P_2$.
3. (Sums) If $P_1, P_2 \in E_{a,b}(\mathbb{Q}; p^r)$, then $P_1 + P_2 \in E_{a,b}(\mathbb{Q}; p^r)$ and
   $$
   \begin{aligned}
   &t(P_1 + P_2) - t(P_1) - t(P_2) \\
   &\qquad \in p^{5r}R_p.
   \end{aligned}
   $$
4. (Subgroup and multiples) $E_{a,b}(\mathbb{Q}; p^r)$ is a subgroup of $E_{a,b}(\mathbb{Q})$. If $P \in E_{a,b}(\mathbb{Q}; p^r)$ and $k$ is an integer, then $t(k \cdot P) - k\,t(P) \in p^{5r}R_p$.
:::

## 직관

소수 $p$ 하나만 보기로 하고, $p$로 많이 나누어떨어지는 수를 "작은 수"라고 여겨 봅시다. 분모에 $p$가 많은 좌표는 "큰 수"이므로, 좌표의 분모에 $p$가 많은 점은 무한히 먼 점 $\mathbf{o}$에 가까운 점입니다. $E_{a,b}(\mathbb{Q}; p^r)$은 $r$이 커질수록 $\mathbf{o}$ 둘레로 좁아지는 울타리입니다.

$\mathbf{o}$ 가까이에서는 $x$와 $y$가 모두 크기 때문에 좌표로 쓰기에 불편합니다. 대신 $t = x/y$와 $s = 1/y$를 쓰면 $\mathbf{o}$에 가까운 점은 $(0, 0)$에 가까운 $(t, s)$가 되고, 곡선의 식은
$$
s = t^3 + ats^2 + bs^3
$$
이 됩니다. $t$가 작으면 $s$는 $t^3$만큼 작아서, $t$ 하나로 점을 나타낼 수 있습니다. 직선은 여전히 직선이므로 세 점의 $t$의 합은 삼차식의 근의 합입니다. 그 삼차식에서 $T^2$의 계수가 아주 작아서, 점의 덧셈은 $t$의 덧셈과 거의 같습니다.

어긋남의 크기가 $p^{5r}$이라는 것이 중요합니다. $t$ 자체는 $p^r$ 정도의 크기이므로 어긋남은 $t$보다 훨씬 작습니다. 이 여유 덕분에 $2$나 $3$으로 나누는 일 없이 모든 소수를 한꺼번에 다룰 수 있습니다.

## 증명

:::idea
$t_i = x_i/y_i$, $s_i = 1/y_i$로 옮기면 두 점을 지나는 직선은 $s = \alpha t + \beta$가 되고, $\alpha$는 $p^{2r}$으로, $\beta$는 $p^{3r}$으로 나누어떨어진다. 직선을 곡선의 식에 넣은 삼차식의 근이 $t_1$, $t_2$와 셋째 점의 $t_3$이므로 $T^2$의 계수에서 $t_1 + t_2 + t_3$을 읽는다.
:::

:::hint
곡선의 식을 $y^3$으로 나누어 $s$와 $t$의 식을 얻고, 두 점의 식을 빼서 $s_1 - s_2$와 $t_1 - t_2$로 묶어 보세요.
:::

:::hint
$P_1 = P_2$일 때 $\alpha$는 접선의 기울기 $\lambda$로 $-\lambda/(y_1 - \lambda x_1)$입니다. 분모와 분자에 $2y_1$을 곱하고 $x_1^3$을 곡선의 식으로 없앤 뒤 $y_1^2$으로 나누어 보세요.
:::

:::hint
$X^3 + aX + b - (\lambda X + \nu)^2 = (X - x_1)(X - x_2)(X - x_3)$의 계수를 비교하면 두 문자의 동차 등식을 얻습니다. 거기에 $T$와 $\alpha T + \beta$를 넣습니다.
:::

:::proof
아래에서 "지수"는 모두 $p$의 지수이다. $R_p$와 $p^kR_p$의 계산은 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (7)의 (i), (ii), (iv)로 한다. 그 (iii)에 의해, $u \in p^kR_p$이고 $k \ge 1$이면 $1 + u \ne 0$이고 $1/(1 + u) \in R_p$이다.

**(1)의 증명.** (i)은 $-2(r + 1) \le -2r$이라 분명하다. (ii) [[denominators-of-rational-points|유리점의 좌표의 분모]]의 (1)에 의해 $x$의 지수는 $-2r_0$, $y$의 지수는 $-3r_0$이다. 유리수에서 소수의 지수의 (3)의 (ii)에 의해 $x/y$의 지수는 $r_0$, $1/y$의 지수는 $3r_0$이다.

(iii) $P = \mathbf{o}$이면 $t(P) = 0$은 모든 $p^rR_p$의 원소이다. $P = (x, y)$이면 $t(P) \ne 0$이고, $P \in E_{a,b}(\mathbb{Q}; p^r)$인 것은 $r \le r_0$인 것과 같으며, (ii)에 의해 이것은 $t(P) \in p^rR_p$와 같다.

(iv) $(x, y) \in E_{a,b}(\mathbb{Q}; p^r)$이면 $r \le r_0$이고 $1/y$의 지수는 $3r_0 \ge 3r$이다. 거꾸로 $y \ne 0$이고 $1/y \in p^{3r}R_p$이면 $y$의 지수는 $-3r$ 이하이므로 $y \notin R_p$이다. 유리점의 좌표의 분모의 (1)에 의해 $x$, $y$의 지수는 어떤 자연수 $r_0$에 대하여 $-2r_0$, $-3r_0$이고 $r_0 \ge r$이다. 따라서 $x$의 지수는 $-2r$ 이하이다.

(v) $-\mathbf{o} = \mathbf{o}$이고, $P = (x, y)$이면 $-P = (x, -y)$의 $x$좌표는 $P$와 같으며 $t(-P) = x/(-y) = -t(P)$이다.

**두 점의 $t$와 $s$.** $E_{a,b}(\mathbb{Q}; p^r)$의 좌표를 갖는 점 $P_i = (x_i, y_i)$($i = 1, 2$)에 대하여 $t_i = x_i/y_i$, $s_i = 1/y_i$라 하자. (iii)과 (iv)에 의해 $t_i \in p^rR_p$, $s_i \in p^{3r}R_p$이다. $y_i^2 = x_i^3 + ax_i + b$를 $y_i^3$으로 나누면
$$
s_i = t_i^3 + at_is_i^2 + bs_i^3
$$
이다. $i = 1$의 식에서 $i = 2$의 식을 빼고 $t_1s_1^2 - t_2s_2^2 = t_1(s_1^2 - s_2^2) + (t_1 - t_2)s_2^2$을 쓰면
$$
\begin{aligned}
&(s_1 - s_2)(1 + u) \\
&\ = (t_1 - t_2)w, \\
&u = -at_1(s_1 + s_2) \\
&\quad - b(s_1^2 + s_1s_2 + s_2^2), \\
&w = t_1^2 + t_1t_2 + t_2^2 + as_2^2
\end{aligned}
\qquad (*)
$$
이다. $u \in p^{4r}R_p$이고 $w \in p^{2r}R_p$이다. 특히 $1 + u \ne 0$이다.

**(2)의 증명.** $P_1$이나 $P_2$가 $\mathbf{o}$이면 $t(P_1) = t(P_2) = 0$이고 (1)의 (iii)에 의해 둘 다 $\mathbf{o}$이다. 둘 다 좌표를 가지면 $r = 1$로 $(*)$를 쓴다. $t_1 = t_2$이고 $1 + u \ne 0$이므로 $s_1 = s_2$이다. 따라서 $y_1 = y_2$이고 $x_1 = t_1y_1 = t_2y_2 = x_2$이다.

**(3)의 증명.** $P_1 = \mathbf{o}$이면 $P_1 + P_2 = P_2$이고 $t(P_1) = 0$이므로 분명하다. $P_2 = \mathbf{o}$일 때도 같다. $P_2 = -P_1$이면 $P_1 + P_2 = \mathbf{o}$이고 (1)의 (v)에 의해 $t(P_1) + t(P_2) = 0$이다. 이제 $P_1$, $P_2$가 좌표를 갖고 $P_2 \ne -P_1$이라 하자.

*첫째 단계(직선).* $\lambda = \lambda(P_1, P_2)$를 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]의 기울기라 하고 $\nu = y_1 - \lambda x_1$, $x_3 = \lambda^2 - x_1 - x_2$, $y_3 = \lambda x_3 + \nu$라 하자. 그 항목의 (1)에 의해 $y_2 = \lambda x_2 + \nu$이고 $\mathbb{Q}[X]$에서
$$
\begin{aligned}
&X^3 + aX + b - (\lambda X + \nu)^2 \\
&\ = (X - x_1)(X - x_2)(X - x_3)
\end{aligned}
$$
이다. 그 항목의 (2)와 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)에 의해 $P^* = (x_3, y_3)$은 $E_{a,b}(\mathbb{Q})$의 점이고 $P^* = -(P_1 + P_2)$이다.

*둘째 단계($\nu \ne 0$).* $\nu = 0$이라 하자. $y_i = \lambda x_i$이고 $y_i \ne 0$이므로 $\lambda \ne 0$이고 $t_1 = t_2 = 1/\lambda$이다. (2)에 의해 $P_1 = P_2$이고 $2y_1\lambda = 3x_1^2 + a$이다. 양변에 $x_1$을 곱하면 $2y_1^2 = 3x_1^3 + ax_1$이고, $2y_1^2 = 2x_1^3 + 2ax_1 + 2b$를 빼면
$$
x_1^3 = ax_1 + 2b
$$
이다. $x_1$의 지수를 $-2r_0$이라 하면 왼쪽은 지수가 $-6r_0$인 $0$이 아닌 수이다. 그런데 $p^{2r_0}(ax_1 + 2b) \in R_p$이므로 오른쪽은 $0$이거나 지수가 $-2r_0$ 이상이다. $-6r_0 < -2r_0$이므로 모순이다.

*셋째 단계($\alpha$와 $\beta$).* $\alpha = -\lambda/\nu$, $\beta = 1/\nu$라 하자. $y_i = \lambda x_i + \nu$를 $\nu y_i$로 나누면 $i = 1, 2$에서
$$
s_i = \alpha t_i + \beta
$$
이다. $\alpha \in p^{2r}R_p$임을 보이자. $t_1 \ne t_2$이면 $\alpha(t_1 - t_2) = s_1 - s_2$이고 $(*)$에 의해 $\alpha = w/(1 + u) \in p^{2r}R_p$이다. $t_1 = t_2$이면 (2)에 의해 $P_1 = P_2$이고 $\lambda = (3x_1^2 + a)/(2y_1)$이다. $2y_1\lambda = 3x_1^2 + a$이고, $x_1^3 = y_1^2 - ax_1 - b$를 쓰면
$$
\begin{aligned}
2y_1\nu &= 2y_1^2 - 3x_1^3 - ax_1 \\
&= -y_1^2 + 2ax_1 + 3b
\end{aligned}
$$
이다. 분자와 분모를 $-y_1^2$으로 나누고 $x_1/y_1^2 = t_1s_1$을 쓰면
$$
\begin{aligned}
\alpha &= -\frac{2y_1\lambda}{2y_1\nu} \\
&= \frac{3t_1^2 + as_1^2}{1 - 2at_1s_1 - 3bs_1^2}
\end{aligned}
$$
이다. 분자는 $p^{2r}R_p$의 원소이고 분모는 $1$에 $p^{4r}R_p$의 원소를 더한 것이므로 $\alpha \in p^{2r}R_p$이다. 두 경우 모두 $\beta = s_1 - \alpha t_1 \in p^{3r}R_p$이다.

*넷째 단계(삼차식).* 첫째 단계의 등식에서 계수를 비교하면([[polynomial-ring|다항식환]]의 (5)의 (iii))
$$
\begin{aligned}
x_1 + x_2 + x_3 &= \lambda^2, \\
x_1x_2 + x_1x_3 + x_2x_3 &= a - 2\lambda\nu, \\
x_1x_2x_3 &= \nu^2 - b
\end{aligned}
$$
이다. 따라서 $\mathbb{Q}[T]$의 임의의 두 원소 $g$, $h$에 대하여
$$
\begin{aligned}
&(g - x_1h)(g - x_2h)(g - x_3h) \\
&\ = g^3 - \lambda^2g^2h \\
&\qquad + (a - 2\lambda\nu)gh^2 \\
&\qquad + (b - \nu^2)h^3 \\
&\ = g^3 + agh^2 + bh^3 \\
&\qquad - (\lambda g + \nu h)^2h
\end{aligned}
$$
이다. $g = T$, $h = \alpha T + \beta$로 두자. $\lambda T + \nu(\alpha T + \beta) = \lambda T - \lambda T + 1 = 1$이다. 또 $i = 1, 2, 3$에서 $1 - \alpha x_i = (\nu + \lambda x_i)/\nu = \beta y_i$이므로 $T - x_i(\alpha T + \beta) = \beta(y_iT - x_i)$이다. 그러므로
$$
\begin{aligned}
&T^3 + aT(\alpha T + \beta)^2 \\
&\qquad + b(\alpha T + \beta)^3 - (\alpha T + \beta) \\
&\ = \beta^3(y_1T - x_1) \\
&\qquad \cdot (y_2T - x_2)(y_3T - x_3)
\end{aligned}
$$
이다.

*다섯째 단계(셋째 점의 $t$).* 양변의 $T^3$의 계수를 비교하면
$$
1 + a\alpha^2 + b\alpha^3 = \beta^3y_1y_2y_3
$$
이다. $a\alpha^2 + b\alpha^3 \in p^{4r}R_p$이므로 왼쪽은 $0$이 아니고, 따라서 $y_3 \ne 0$이다. $t_3 = x_3/y_3$이라 하자. $T^2$의 계수를 비교하면
$$
\begin{aligned}
&2a\alpha\beta + 3b\alpha^2\beta \\
&\ = -\beta^3y_1y_2y_3(t_1 + t_2 + t_3)
\end{aligned}
$$
이므로
$$
\begin{aligned}
&t_1 + t_2 + t_3 \\
&\ = -\frac{2a\alpha\beta + 3b\alpha^2\beta}{1 + a\alpha^2 + b\alpha^3}
\end{aligned}
$$
이다. $\alpha\beta \in p^{5r}R_p$이므로 $t_1 + t_2 + t_3 \in p^{5r}R_p$이다. 따라서 $t_3 \in p^rR_p$이고, $y_3 = \lambda x_3 + \nu$를 $\nu y_3$으로 나눈 식에서 $1/y_3 = \alpha t_3 + \beta \in p^{3r}R_p$이다. (1)의 (iv)에 의해 $P^* \in E_{a,b}(\mathbb{Q}; p^r)$이고 $t(P^*) = t_3$이다. $P_1 + P_2 = -P^*$이므로 (1)의 (v)에 의해 $P_1 + P_2 \in E_{a,b}(\mathbb{Q}; p^r)$이고
$$
\begin{aligned}
&t(P_1 + P_2) - t(P_1) - t(P_2) \\
&\ = -(t_1 + t_2 + t_3) \in p^{5r}R_p
\end{aligned}
$$
이다.

**(4)의 증명.** $\mathbf{o} \in E_{a,b}(\mathbb{Q}; p^r)$이고, 이 집합은 (3)에 의해 덧셈에 닫혀 있으며 (1)의 (v)에 의해 $P$와 함께 $-P$를 갖는다. [[subgroup-criteria|부분군 판정법]]의 (3)에 의해 부분군이다. 둘째 주장은 먼저 $k \ge 0$에서 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $t(\mathbf{o}) = 0$이다. $k$에서 성립하면 $(k + 1) \cdot P = k \cdot P + P$이고
$$
\begin{aligned}
&t((k + 1) \cdot P) - (k + 1)t(P) \\
&\ = \bigl(t(k \cdot P + P) - t(k \cdot P) - t(P)\bigr) \\
&\qquad + \bigl(t(k \cdot P) - k\,t(P)\bigr)
\end{aligned}
$$
인데 오른쪽의 두 항은 (3)과 귀납 가정에 의해 $p^{5r}R_p$의 원소이다. $k < 0$이면 $k \cdot P = -((-k) \cdot P)$이므로 (1)의 (v)에 의해 $t(k \cdot P) - k\,t(P)$는 $t((-k) \cdot P) - (-k)t(P)$에 $-1$을 곱한 것이고 $p^{5r}R_p$의 원소이다.
:::

## 예시와 반례

:::example[y² = x³ − 2 에서 두 배한 점의 매개수]
$Q = 2 \cdot (3, 5) = \left(\frac{129}{100}, -\frac{383}{1000}\right)$입니다([[group-law-examples|타원곡선의 덧셈의 예]]의 (2)). $100 = 2^2 \cdot 5^2$이므로 $Q$는 $p = 2$와 $p = 5$에서 모두 $E_{0,-2}(\mathbb{Q}; p)$의 점이고
$$
t(Q) = -\frac{1290}{383}
$$
입니다. $1290 = 2 \cdot 5 \cdot 129$이므로 $t(Q)$에서 $2$와 $5$의 지수는 (1)의 (ii)대로 모두 $1$입니다. $2 \cdot Q$를 계산하면
$$
\begin{aligned}
&t(2 \cdot Q) - 2\,t(Q) \\
&\ = \frac{299076711480000000}{43378306667177857}
\end{aligned}
$$
이고, 여기에서 $2$의 지수는 $9$, $5$의 지수는 $7$입니다. (4)가 말하는 하한 $5r = 5$보다 큽니다.
:::

:::counterexample[무한원점에서 먼 점에 t = x/y 를 쓸 때]
$y^2 = x^3 - x$의 점 $(0, 0)$, $(1, 0)$, $(-1, 0)$에서는 $y = 0$이라 $x/y$가 정해지지 않습니다. 이 점들은 좌표가 정수이므로 어느 소수 $p$에서도 $E_{-1,0}(\mathbb{Q}; p)$의 원소가 아닙니다. $y \ne 0$이어도 $E_{a,b}(\mathbb{Q}; p)$ 밖에서는 (2)와 같은 결론을 기대할 수 없습니다. $y^2 = x^3 + 1$의 두 점 $(0, 1)$과 $(0, -1)$에서는 $x/y$가 모두 $0$입니다.
:::

## 확인 질문

:::check[증명에서 p = 2 나 p = 3 을 따로 다루지 않아도 되는 까닭은?]
$\alpha$를 구할 때 $2$나 $3$으로 나누지 않기 때문입니다. 두 점이 같을 때 기울기의 분모에 $2y_1$이 있지만, $\alpha = -\lambda/\nu$에서는 분모와 분자에 똑같이 $2y_1$이 곱해져 사라지고 분모가 $1 - 2at_1s_1 - 3bs_1^2$이 됩니다. 이 분모는 $p$가 무엇이든 $1$에 $p$의 배수를 더한 꼴입니다.
:::

:::check[P 가 E(ℚ; p) 의 점이고 2·P = 𝐨 이면 P = 𝐨 임을 (1)과 (4)로 보여라.]
$P \ne \mathbf{o}$라 하고 $t(P)$에서 $p$의 지수를 $r$이라 하면 $P \in E_{a,b}(\mathbb{Q}; p^r)$입니다. (4)에서 $-2t(P) = t(2 \cdot P) - 2t(P) \in p^{5r}R_p$입니다. 그런데 $2t(P)$에서 $p$의 지수는 $r$ 또는 $r + 1$이고 $r + 1 < 5r$이므로 모순입니다.
:::
